#!/usr/bin/env node
// Resume os subagentes de uma sessão, uma linha por agente, do mais caro ao
// mais barato. Lê as transcrições que o Claude Code grava na pasta da sessão.
// Precisa só do Node 18 ou mais novo.
//
// Uso: subagents.mjs [<id da sessão> | <pasta subagents>]
//   Sem argumento, usa a sessão atual (CLAUDE_CODE_SESSION_ID).
//
// Colunas:
//   !          o agente quebrou uma regra que dá para contar (ver "Regras")
//   tipo       worker, reviewer ou o tipo do agente
//   min        minutos de trabalho: modelo mais ferramentas, sem o tempo parado
//              antes de começar ou entre um relatório e a retomada
//   modelo     minutos do modelo pensando e escrevendo
//   teste      minutos rodando testes
//   build      minutos de build, checagem de tipos, lint e instalação
//   espera     minutos em `sleep`, na fila do heavy-check ou esperando outro agente
//
//   saída      tokens que o agente escreveu, em milhares
//   ctx        maior contexto que ele chegou a carregar, em milhares
//   cmd        comandos de shell que rodou
//   falhas     chamadas de ferramenta que voltaram com erro
//   repet      vezes em que repetiu um comando que já tinha rodado
//   commits    comandos com `git commit`, fora o que fecha um merge
//   deslop     chamadas da skill deslop
//   relatório  primeira palavra do último relatório entregue
//   voltas     quantas vezes relatou (mais de 1 quer dizer que foi retomado)
//
// Regras (a coluna ! diz quais). A marca é um indício tirado do texto dos
// comandos: confirme na transcrição antes de concluir.
//   D  worker não passou a skill deslop na fatia pronta: não chamou, chamou
//      antes do primeiro commit ou fez mais de um commit depois dela. Conta de
//      novo a cada relatório
//   P  rodou push, abriu PR ou rodou os testes pesados
//   R  worker cujo relatório não começa com PASS, ISSUES ou BLOCKED
//   F  a transcrição não chegou ao fim
//
// Depois da tabela vêm a divisão do tempo, dos agentes e da thread, e os
// comandos que mais demoraram, somados quando se repetem. No fim vem a linha
// "O que atrapalhou" de cada worker que escreveu algo diferente de "nada".
//
// Saída: 0 com a tabela; 2 se não achou a pasta de subagentes.

import { readdirSync, readFileSync, existsSync, statSync, openSync, readSync, closeSync } from "node:fs";
import { dirname, join } from "node:path";
import { homedir } from "node:os";

function findDir(arg) {
  if (arg && existsSync(arg) && statSync(arg).isDirectory()) return arg;
  const id = arg || process.env.CLAUDE_CODE_SESSION_ID;
  if (!id) return null;
  const projects = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"), "projects");
  if (!existsSync(projects)) return null;
  for (const p of readdirSync(projects)) {
    const d = join(projects, p, id, "subagents");
    if (existsSync(d)) return d;
  }
  return null;
}

const dir = findDir(process.argv[2]);
if (!dir) {
  console.error("ERRO: não achei a pasta de subagentes. Passe o id da sessão ou a pasta.");
  process.exit(2);
}

const FORBIDDEN = /\bgit\s+push\b|\bgh\s+pr\s+(create|merge)\b|heavy-check\.sh\s+run\b/;
// Ferramentas do ambiente que abrem ou mesclam PR sem passar pelo shell.
const FORBIDDEN_TOOL = /(^|_)(pull_request_(create|merge)|(create|merge)_pull_request)$/;
// Tira o que é texto dentro do comando (heredoc e trechos entre aspas), para
// um `git push` escrito em um arquivo de teste não contar como push.
const bare = (c) =>
  c.replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2\b/g, "")
    .replace(/'[^']*'|"(?:[^"\\]|\\.)*"|`[^`]*`/g, "");
const RUNNER = /\s--test\b|\b(npm|pnpm|yarn|bun|make|turbo|nx|deno|cargo|go|dotnet|mvn|gradlew?)\b[^|;&\n]*\btest|\b(vitest|jest|pytest|playwright|cypress|rspec|phpunit)\b|heavy-check\.sh\s+run\b/;
const BUILD = /\b(npm|pnpm|yarn|bun)\b[^|;&\n]*\b(ci|i|install|build|typecheck|type-check|lint|check|generate)\b|\b(tsc|eslint|biome|knip|webpack)\b|\b(vite|next|docker|cargo|go|make|turbo|nx)\b[^|;&\n]*\bbuild\b/;
const WAIT_TOOLS = new Set(["Agent", "Task", "TaskOutput", "Monitor", "Workflow"]);
const KINDS = ["modelo", "teste", "build", "espera", "outros"];
const QUEUED = /^heavy-check: a vez chegou depois de (\d+) s/m;
const CUT = /^heavy-check: na fila, com \d+ na frente/m;

const SHELL = [["teste", RUNNER], ["build", BUILD], ["espera", /\bsleep\s+[\d$]/]];
const noHeredoc = (c) => c.replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2\b/g, "");

function kindOf(name, input) {
  if (WAIT_TOOLS.has(name)) return "espera";
  if (name !== "Bash") return "outros";
  const c = noHeredoc(String(input?.command || ""));
  return SHELL.find(([, re]) => re.test(c))?.[0] || "outros";
}

// O trecho do comando que explica o tipo, com os caminhos reduzidos ao fim.
function labelOf(command, kind) {
  const parts = noHeredoc(command).split(/&&|\|\||[;|\n]/).map((x) => x.trim()).filter((x) => x && !/^(cd\s|export\s|set\s|#|\w+=\S*$)/.test(x));
  const re = SHELL.find(([x]) => x === kind)?.[1];
  const part = (re && parts.find((x) => re.test(x))) || parts[0] || command;
  return part.replace(/(?:~|\$\w+)?(?:\/[^\s/'"]+){2,}(?=\/[^\s/'"]+)/g, "…").replace(/\s+/g, " ").slice(0, 100);
}

// Divide o tempo de uma transcrição, em ms. O tempo coberto por uma ferramenta
// é dela, sem contar duas vezes as que rodam juntas. O resto é do modelo quando
// termina em uma mensagem dele. Se termina em uma mensagem que chegou, o agente
// estava parado, e esse tempo não conta.
function timing(lines, slow) {
  const time = Object.fromEntries(KINDS.map((x) => [x, 0]));
  const open = new Map();
  const spans = [];
  const marks = [];
  for (const x of lines) {
    if (!x.timestamp || (x.type !== "assistant" && x.type !== "user")) continue;
    const at = Date.parse(x.timestamp);
    marks.push([at, x.type === "assistant"]);
    if (!Array.isArray(x.message?.content)) continue;
    for (const b of x.message.content) {
      if (b.type === "tool_use") open.set(b.id, { at, b });
      const call = b.type === "tool_result" && open.get(b.tool_use_id);
      if (!call) continue;
      open.delete(b.tool_use_id);
      // A resposta do usuário a uma pergunta não é tempo de trabalho.
      const kind = call.b.name === "AskUserQuestion" ? null : kindOf(call.b.name, call.b.input);
      // O que o comando passou na fila do heavy-check é espera, não teste nem build.
      // Uma chamada cortada antes da vez é espera inteira.
      const said = textOf(b);
      const queued = QUEUED.exec(said)?.[1] ?? (CUT.test(said) ? Infinity : 0);
      const turn = call.at + Math.min(at - call.at, 1000 * queued);
      if (turn > call.at) spans.push([call.at, turn, "espera"]);
      spans.push([turn, at, kind]);
      if (call.b.name !== "Bash") continue;
      const label = labelOf(String(call.b.input?.command || ""), kind);
      const s = slow.get(label) || { ms: 0, times: 0, kind, label };
      s.ms += at - turn;
      s.times++;
      slow.set(label, s);
    }
  }
  spans.sort((a, b) => a[0] - b[0]);
  const covered = [];
  let end = 0;
  for (const [from, to, kind] of spans) {
    const start = Math.max(from, end);
    if (to <= start) continue;
    if (kind) time[kind] += to - start;
    covered.push([start, to]);
    end = to;
  }
  marks.sort((a, b) => a[0] - b[0]);
  let c = 0;
  for (let i = 1; i < marks.length; i++) {
    const [from] = marks[i - 1];
    const [to, model] = marks[i];
    if (!model) continue;
    let free = to - from;
    while (c < covered.length && covered[c][1] <= from) c++;
    for (let j = c; j < covered.length && covered[j][0] < to; j++) free -= Math.min(to, covered[j][1]) - Math.max(from, covered[j][0]);
    time.modelo += free;
  }
  return time;
}

// O texto do resultado de uma ferramenta.
const textOf = (b) => (Array.isArray(b.content) ? b.content.map((x) => x.text || "").join("\n") : String(b.content || ""));
// A linha "O que atrapalhou" de um relatório, ou nada se nada atrapalhou.
function hindrance(report) {
  const text = report.match(/o que atrapalhou\W*([\s\S]*)/i)?.[1].replace(/\s+/g, " ").trim() || "";
  return /^nada\W*$/i.test(text) ? "" : text;
}
// A fatia pronta passou pela deslop: ela veio depois de um commit, e só o commit
// com o que ela mudou veio em seguida.
function cleaned(steps) {
  const last = steps.lastIndexOf("deslop");
  if (!steps.some((x) => x.commit)) return true;
  return steps.slice(0, last + 1).some((x) => x.commit) && steps.slice(last + 1).filter((x) => x.commit).length <= 1;
}

// Entrega uma linha da transcrição por vez. A de uma sessão longa passa do
// tamanho máximo de uma string do Node e não cabe em uma leitura só.
function* parse(file) {
  const fd = openSync(file, "r");
  const chunk = Buffer.alloc(1 << 20);
  let rest = [];
  const line = (parts) => {
    try { return JSON.parse(Buffer.concat(parts).toString("utf8")); } catch { return null; }
  };
  try {
    for (let n; (n = readSync(fd, chunk, 0, chunk.length, null)) > 0;) {
      let from = 0;
      for (let at; (at = chunk.subarray(0, n).indexOf(10, from)) >= 0; from = at + 1) {
        const x = line([...rest, chunk.subarray(from, at)]);
        rest = [];
        if (x) yield x;
      }
      rest.push(Buffer.from(chunk.subarray(from, n)));
    }
    const x = line(rest);
    if (x) yield x;
  } finally {
    closeSync(fd);
  }
}
const total = (time) => KINDS.reduce((a, x) => a + time[x], 0);
const min = (ms) => (ms / 60000).toFixed(ms < 600000 ? 1 : 0);
const slow = new Map();
const k = (n) => (n / 1000).toFixed(n < 10000 ? 1 : 0);

function summarize(file) {
  const meta = JSON.parse(readFileSync(file.replace(/\.jsonl$/, ".meta.json"), "utf8"));
  const type = String(meta.agentType || "?").replace(/^lugom:/, "");
  const r = { file, type, desc: meta.description || "", out: 0, ctx: 0, cmd: 0, fail: 0, repeat: 0, commits: 0, deslop: 0, forbidden: 0, reports: 0, word: "", hindered: [] };
  const seenMsg = new Set();
  const seenCmd = new Set();
  // Commits e chamadas da deslop, em ordem, separados por relatório.
  const rounds = [[]];
  let merging = false;
  let lastText = "";
  let report = "";
  r.time = timing(parse(file), slow);
  for (const x of parse(file)) {
    const content = x.message?.content;
    if (!Array.isArray(content)) continue;
    if (x.type === "assistant") {
      const u = x.message.usage;
      if (u && !seenMsg.has(x.message.id)) {
        seenMsg.add(x.message.id);
        r.out += u.output_tokens || 0;
        r.ctx = Math.max(r.ctx, (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0));
      }
      for (const b of content) {
        if (b.type === "text" && b.text.trim()) lastText = b.text;
        if (b.type !== "tool_use") continue;
        if (b.name === "Skill" && /(^|:)deslop$/.test(b.input?.skill || "")) { r.deslop++; rounds.at(-1).push("deslop"); }
        if (b.name === "SubagentHandback") {
          r.reports++;
          report = String(b.input?.message || "");
          if (hindrance(report)) r.hindered.push(hindrance(report));
          rounds.push([]);
        }
        if (FORBIDDEN_TOOL.test(b.name)) r.forbidden++;
        if (b.name !== "Bash") continue;
        const c = String(b.input?.command || "");
        r.cmd++;
        if (seenCmd.has(c)) r.repeat++; else seenCmd.add(c);
        const shell = bare(c);
        if (FORBIDDEN.test(shell)) r.forbidden++;
        if (/\bgit\s+merge\s+--abort\b/.test(shell)) merging = false;
        if (/\bgit\s+commit\b/.test(shell)) {
          if (!merging && !/\bgit\s+commit\b.*--no-edit/.test(shell)) rounds.at(-1).push({ commit: b.id });
          merging = false;
        }
      }
    } else if (x.type === "user") {
      for (const b of content) {
        if (b.type !== "tool_result") continue;
        if (b.is_error) r.fail++;
        const text = textOf(b);
        if (/^Automatic merge failed/m.test(text)) merging = true;
        // O git confirma o commit de um merge com "[branch hash] Merge ...".
        if (/^\[\S+ [0-9a-f]{7,}\] Merge /m.test(text)) {
          for (const steps of rounds) {
            const i = steps.findIndex((x) => x.commit === b.tool_use_id);
            if (i >= 0) steps.splice(i, 1);
          }
        }
      }
    }
  }
  r.commits = rounds.flat().filter((x) => x.commit).length;
  r.word = ((report || lastText).replace(/^[\s#*_`>]+/, "").split(/[\s:.,*_`]/)[0] || "-").slice(0, 10);
  const flags = [];
  if (type === "worker" && !rounds.every(cleaned)) flags.push("D");
  if (r.forbidden > 0) flags.push("P");
  if (type === "worker" && !/^(PASS|ISSUES|BLOCKED)$/.test(r.word)) flags.push("R");
  if (meta.finished === false) flags.push("F");
  r.flags = flags.join("") || "-";
  return r;
}

const rows = readdirSync(dir)
  .filter((f) => /^agent-.*\.jsonl$/.test(f) && existsSync(join(dir, f.replace(/\.jsonl$/, ".meta.json"))))
  .map((f) => summarize(join(dir, f)))
  .sort((a, b) => b.out - a.out);

const cols = [
  ["!", (r) => r.flags], ["tipo", (r) => r.type], ["min", (r) => min(total(r.time))],
  ...["modelo", "teste", "build", "espera"].map((x) => [x, (r) => min(r.time[x])]),
  ["saída", (r) => k(r.out)], ["ctx", (r) => k(r.ctx)],
  ["cmd", (r) => r.cmd], ["falhas", (r) => r.fail], ["repet", (r) => r.repeat], ["commits", (r) => r.commits],
  ["deslop", (r) => r.deslop], ["relatório", (r) => r.word], ["voltas", (r) => r.reports],
  ["agente", (r) => r.file.replace(/^.*agent-|\.jsonl$/g, "")], ["descrição", (r) => r.desc],
];
const table = [cols.map((c) => c[0]), ...rows.map((r) => cols.map((c) => String(c[1](r))))];
const width = cols.map((_, i) => Math.max(...table.map((t) => [...t[i]].length)));
for (const t of table) console.log(t.map((v, i) => (i === t.length - 1 ? v : v + " ".repeat(width[i] - [...v].length))).join("  ").trimEnd());

const sum = (f) => rows.reduce((a, r) => a + f(r), 0);
const byType = {};
for (const r of rows) byType[r.type] = (byType[r.type] || 0) + 1;
console.log(`\n${rows.length} agentes (${Object.entries(byType).map(([t, n]) => `${n} ${t}`).join(", ")}), ${k(sum((r) => r.out))} mil tokens de saída, ${min(sum((r) => total(r.time)))} min somados, ${rows.filter((r) => r.flags !== "-").length} com marca.`);

const share = (time) => KINDS.map((x) => `${x} ${Math.round((100 * time[x]) / (total(time) || 1))}%`).join(", ");
console.log(`\nTempo dos agentes: ${share(Object.fromEntries(KINDS.map((x) => [x, sum((r) => r.time[x])])))}.`);
const thread = `${dirname(dir)}.jsonl`;
if (existsSync(thread)) {
  const time = timing(parse(thread), slow);
  console.log(`Tempo da thread: ${min(total(time))} min, ${share(time)}.`);
}
console.log("\nComandos que mais demoraram (soma em segundos, vezes, tipo, comando):");
for (const s of [...slow.values()].sort((a, b) => b.ms - a.ms).slice(0, 10)) {
  console.log(`  ${String(Math.round(s.ms / 1000)).padStart(5)}  ${s.times}x  ${s.kind}  ${s.label}`);
}
const hindered = rows.filter((r) => r.type === "worker" && r.hindered.length);
if (hindered.length) console.log("\nO que atrapalhou os workers:");
for (const r of hindered) for (const t of r.hindered) console.log(`  ${r.desc}: ${t.length > 400 ? `${t.slice(0, 400)}…` : t}`);
console.log(`\nTranscrições: ${dir}/agent-<agente>.jsonl`);

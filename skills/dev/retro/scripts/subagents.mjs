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
//   min        minutos entre a primeira e a última linha da transcrição
//   saída      tokens que o agente escreveu, em milhares
//   ctx        maior contexto que ele chegou a carregar, em milhares
//   cmd        comandos de shell que rodou
//   falhas     chamadas de ferramenta que voltaram com erro
//   repet      vezes em que repetiu um comando que já tinha rodado
//   commits    comandos com `git commit`, fora o commit de um merge
//   deslop     chamadas da skill deslop
//   relatório  primeira palavra do relatório
//   voltas     quantas vezes relatou (mais de 1 quer dizer que foi retomado)
//
// Regras (a coluna ! diz quais). A marca é um indício tirado do texto dos
// comandos: confirme na transcrição antes de concluir.
//   D  worker fez commit sem chamar a skill deslop antes de cada um
//   P  rodou push, abriu PR ou rodou os testes pesados
//   R  worker cujo relatório não começa com PASS, ISSUES ou BLOCKED
//   F  a transcrição não chegou ao fim
//
// Saída: 0 com a tabela; 2 se não achou a pasta de subagentes.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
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
// Tira o que é texto dentro do comando (heredoc e trechos entre aspas), para
// um `git push` escrito em um arquivo de teste não contar como push.
const bare = (c) =>
  c.replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2\b/g, "")
    .replace(/'[^']*'|"(?:[^"\\]|\\.)*"|`[^`]*`/g, "");
const k = (n) => (n / 1000).toFixed(n < 10000 ? 1 : 0);

function summarize(file) {
  const meta = JSON.parse(readFileSync(file.replace(/\.jsonl$/, ".meta.json"), "utf8"));
  const type = String(meta.agentType || "?").replace(/^lugom:/, "");
  const r = { file, type, desc: meta.description || "", out: 0, ctx: 0, cmd: 0, fail: 0, repeat: 0, commits: 0, deslop: 0, bare: 0, forbidden: 0, reports: 0, word: "", first: null, last: null };
  const seenMsg = new Set();
  const seenCmd = new Set();
  let pendingDeslop = 0;
  let lastText = "";
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line) continue;
    let x;
    try { x = JSON.parse(line); } catch { continue; }
    if (x.timestamp) { r.first ??= x.timestamp; r.last = x.timestamp; }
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
        if (b.name === "Skill" && /(^|:)deslop$/.test(b.input?.skill || "")) { r.deslop++; pendingDeslop++; }
        if (b.name === "SubagentHandback") { r.reports++; lastText = b.input?.message || lastText; }
        if (b.name !== "Bash") continue;
        const c = String(b.input?.command || "");
        r.cmd++;
        if (seenCmd.has(c)) r.repeat++; else seenCmd.add(c);
        const shell = bare(c);
        if (FORBIDDEN.test(shell)) r.forbidden++;
        if (/\bgit\s+commit\b(?!.*--no-edit)/.test(shell)) {
          r.commits++;
          if (pendingDeslop > 0) pendingDeslop = 0; else r.bare++;
        }
      }
    } else if (x.type === "user") {
      for (const b of content) if (b.type === "tool_result" && b.is_error) r.fail++;
    }
  }
  r.word = (lastText.trim().split(/[\s:.,]/)[0] || "-").slice(0, 10);
  r.min = r.first ? Math.round((Date.parse(r.last) - Date.parse(r.first)) / 60000) : 0;
  const flags = [];
  if (type === "worker" && r.bare > 0) flags.push("D");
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
  ["!", (r) => r.flags], ["tipo", (r) => r.type], ["min", (r) => r.min], ["saída", (r) => k(r.out)], ["ctx", (r) => k(r.ctx)],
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
console.log(`\n${rows.length} agentes (${Object.entries(byType).map(([t, n]) => `${n} ${t}`).join(", ")}), ${k(sum((r) => r.out))} mil tokens de saída, ${sum((r) => r.min)} min somados, ${rows.filter((r) => r.flags !== "-").length} com marca.`);
console.log(`Transcrições: ${dir}/agent-<agente>.jsonl`);

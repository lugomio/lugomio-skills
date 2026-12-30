#!/usr/bin/env node
// Valida skills, agentes, ligações entre as peças, manifestos e ausência de dados
// pessoais/segredos. Sem dependências.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (file, msg) => errors.push(`${relative(root, file) || '.'}: ${msg}`);

// --- Frontmatter (subconjunto de YAML: chaves de topo, escalares e blocos > / |) ---
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!m) return null;
  const out = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const top = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (top) {
      key = top[1];
      const v = top[2].trim();
      out[key] = /^[>|][+-]?$/.test(v) ? '' : v.replace(/^(["'])(.*)\1$/, '$2');
    } else if (key && /^\s+\S/.test(line)) {
      out[key] = `${out[key]} ${line.trim()}`.trim();
    }
  }
  return out;
}

// --- Skills ---
// skills/<nome>/SKILL.md, sem subpastas: o formato de plugin não procura mais fundo.
// As regras estão em docs/skills.md.
const skillsDir = join(root, 'skills');
const isDir = (path) => statSync(path).isDirectory();
const seen = new Set();
let count = 0;
const skillDirs = [];

for (const dir of existsSync(skillsDir) ? readdirSync(skillsDir).filter((d) => isDir(join(skillsDir, d))) : []) {
  const skillDir = join(skillsDir, dir);
  const file = join(skillDir, 'SKILL.md');
  if (!existsSync(file)) {
    fail(skillDir, 'falta SKILL.md; toda skill fica direto em skills/<nome>/');
    continue;
  }
  count += 1;
  skillDirs.push(skillDir);
  const fm = parseFrontmatter(readFileSync(file, 'utf8'));
  if (!fm) {
    fail(file, 'frontmatter YAML ausente ou malformado');
    continue;
  }
  const { name, description } = fm;
  if (!name) fail(file, 'campo "name" obrigatório');
  else {
    if (name !== dir) fail(file, `"name" (${name}) deve ser igual ao nome da pasta (${dir})`);
    if (name.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name))
      fail(file, '"name" deve ter até 64 caracteres: minúsculas, números e hífens simples');
    seen.add(name);
  }
  if (!description) fail(file, 'campo "description" obrigatório');
  else if (description.length > 1024) fail(file, '"description" passa de 1024 caracteres');
  if (fm.compatibility && fm.compatibility.length > 500)
    fail(file, '"compatibility" passa de 500 caracteres');

  // O Codex e o ChatGPT recebem o plugin inteiro. Skill manual ou só para o Claude Code
  // não pode ser ativada sozinha por eles.
  const openaiYaml = join(skillDir, 'agents', 'openai.yaml');
  const manual = fm['disable-model-invocation'] === 'true';
  const claudeOnly = fm.compatibility === 'Só para o Claude Code.';
  const offInOpenai =
    existsSync(openaiYaml) &&
    /^\s*allow_implicit_invocation:\s*false\s*$/m.test(readFileSync(openaiYaml, 'utf8'));
  if ((manual || claudeOnly) && !offInOpenai)
    fail(file, 'skill manual ou só para o Claude Code sem agents/openai.yaml com "allow_implicit_invocation: false"');
  if (offInOpenai && !manual && !claudeOnly)
    fail(file, 'agents/openai.yaml desliga a ativação automática, mas falta "disable-model-invocation: true" ou \'compatibility: "Só para o Claude Code."\'');
}

// --- Agentes ---
const agentsDir = join(root, 'agents');
const agentNames = new Set();
for (const f of existsSync(agentsDir) ? readdirSync(agentsDir).filter((x) => x.endsWith('.md')) : []) {
  const file = join(agentsDir, f);
  const fm = parseFrontmatter(readFileSync(file, 'utf8'));
  if (!fm) {
    fail(file, 'frontmatter YAML ausente ou malformado');
    continue;
  }
  if (fm.name !== f.slice(0, -3)) fail(file, `"name" (${fm.name}) deve ser igual ao nome do arquivo`);
  if (!fm.description) fail(file, 'campo "description" obrigatório');
  if (seen.has(fm.name)) fail(file, `"name" repetido: já existe a skill ${fm.name}`);
  agentNames.add(fm.name);
}

// --- Ligações entre as peças ---
// Toda menção lugom:<nome> aponta para uma skill ou um agente que existe, todo arquivo
// citado dentro de uma skill existe, e todo script de skill é executável.
function mdFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (isDir(path)) return mdFiles(path);
    return entry.endsWith('.md') ? [path] : [];
  });
}
const known = new Set([...seen, ...agentNames]);
function checkMentions(file) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/lugom:([a-z0-9]+(?:-[a-z0-9]+)*)/g))
    if (!known.has(m[1])) fail(file, `menção a lugom:${m[1]}, que não é skill nem agente`);
  return text;
}
for (const file of [...mdFiles(agentsDir), ...mdFiles(join(root, 'docs')), join(root, 'README.md'), join(root, 'AGENTS.md')])
  if (existsSync(file)) checkMentions(file);
for (const skillDir of skillDirs) {
  for (const file of mdFiles(skillDir)) {
    const text = checkMentions(file);
    const cited = [
      ...text.matchAll(/`((?:scripts|playbooks|references)\/[^`\s<>]+)`/g),
      ...text.matchAll(/\]\(((?:scripts|playbooks|references)\/[^)\s]+)\)/g),
    ];
    for (const m of cited)
      if (!existsSync(join(skillDir, m[1])) && !existsSync(join(dirname(file), m[1])))
        fail(file, `cita ${m[1]}, que não existe na pasta da skill`);
  }
  const scripts = join(skillDir, 'scripts');
  for (const entry of existsSync(scripts) ? readdirSync(scripts) : []) {
    const path = join(scripts, entry);
    if (!isDir(path) && !(statSync(path).mode & 0o111)) fail(path, 'script sem permissão de execução');
  }
}

// --- Manifestos ---
function readJson(path) {
  const file = join(root, path);
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    fail(file, `JSON inválido ou ausente (${e.message})`);
    return null;
  }
}
const portable = readJson('plugin.json');
const claude = readJson('.claude-plugin/plugin.json');
const claudeMkt = readJson('.claude-plugin/marketplace.json');
const agentsMkt = readJson('.agents/plugins/marketplace.json');

if (portable && claude) {
  for (const k of ['name', 'version', 'description']) {
    if (!portable[k]) fail(join(root, 'plugin.json'), `campo "${k}" obrigatório`);
  }
  for (const k of ['name', 'description']) {
    if (portable[k] !== claude[k])
      fail(join(root, '.claude-plugin/plugin.json'), `"${k}" difere do plugin.json da raiz`);
  }
  // Sem "version", o Claude Code usa o commit como versão e todo push vira atualização.
  if (claude.version)
    fail(join(root, '.claude-plugin/plugin.json'), 'não defina "version": a versão é o commit');
  for (const [path, mkt] of [
    ['.claude-plugin/marketplace.json', claudeMkt],
    ['.agents/plugins/marketplace.json', agentsMkt],
  ]) {
    if (mkt && !mkt.plugins?.some((p) => p.name === portable.name))
      fail(join(root, path), `não lista o plugin "${portable.name}"`);
  }
}
// Sem "skills", o Claude Code procura em skills/<nome>/, como as demais ferramentas
if (claude?.skills)
  fail(join(root, '.claude-plugin/plugin.json'), 'não defina "skills": a pasta padrão é skills/<nome>/');

// --- Dados pessoais e segredos ---
const SKIP = new Set(['.git', 'node_modules', 'dist', 'tmp']);
const PATTERNS = [
  [/[A-Za-z0-9._%+-]+@(?!example\.(?:com|org|net)\b)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/, 'endereço de e-mail'],
  [/(?:\/home\/|\/Users\/|C:\\Users\\)[A-Za-z0-9._-]+/, 'caminho de diretório pessoal'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'chave privada'],
  [/\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})/, 'token de API'],
];
const self = fileURLToPath(import.meta.url);

(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    if (path === self) continue;
    const buf = readFileSync(path);
    if (buf.includes(0)) continue; // binário
    buf
      .toString('utf8')
      .split('\n')
      .forEach((line, i) => {
        // "uses: owner/action@v4" em workflows e remotos SSH "git@host" não são e-mail
        const text = line.replace(/\buses:\s*\S+/, '').replace(/\bgit@[\w.-]+/g, '');
        for (const [re, label] of PATTERNS)
          if (re.test(text)) fail(path, `linha ${i + 1}: possível ${label}`);
      });
  }
})(root);

if (errors.length) {
  console.error(errors.map((e) => `✖ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✔ ${count} skill(s), ${agentNames.size} agente(s) e manifestos válidos; nenhum dado pessoal ou segredo encontrado`);

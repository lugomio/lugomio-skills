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
// skills/<grupo>/<nome>/SKILL.md. O grupo define as regras: "resources" segue
// docs/skills.md por inteiro; "dev" é só para o Claude Code.
const GROUPS = ['dev', 'resources'];
const skillsDir = join(root, 'skills');
const isDir = (path) => statSync(path).isDirectory();
const seen = new Map();
let count = 0;
const skillDirs = [];

for (const entry of existsSync(skillsDir) ? readdirSync(skillsDir) : []) {
  if (entry === '.gitkeep' || GROUPS.includes(entry)) continue;
  fail(join(skillsDir, entry), `fora de um grupo; use skills/{${GROUPS.join(',')}}/<nome>/`);
}

for (const group of GROUPS) {
  const groupDir = join(skillsDir, group);
  if (!existsSync(groupDir)) {
    fail(groupDir, 'pasta de grupo ausente');
    continue;
  }
  for (const dir of readdirSync(groupDir).filter((d) => isDir(join(groupDir, d)))) {
    count += 1;
    skillDirs.push(join(groupDir, dir));
    const file = join(groupDir, dir, 'SKILL.md');
    if (!existsSync(file)) {
      fail(join(groupDir, dir), 'falta SKILL.md');
      continue;
    }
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
      // O prefixo do plugin é o único namespace: /lugom:<nome> não distingue grupos
      if (seen.has(name)) fail(file, `"name" repetido em skills/${seen.get(name)}/${name}`);
      else seen.set(name, group);
    }
    if (!description) fail(file, 'campo "description" obrigatório');
    else if (description.length > 1024) fail(file, '"description" passa de 1024 caracteres');
    if (fm.compatibility && fm.compatibility.length > 500)
      fail(file, '"compatibility" passa de 500 caracteres');

    const openaiYaml = join(groupDir, dir, 'agents', 'openai.yaml');
    if (group !== 'resources') {
      if (existsSync(openaiYaml))
        fail(openaiYaml, `skills/${group} é só para o Claude Code; remova agents/openai.yaml`);
      continue;
    }
    // Skill manual: as duas chaves de "sem ativação automática" devem andar juntas
    const manualClaude = fm['disable-model-invocation'] === 'true';
    const manualOpenai =
      existsSync(openaiYaml) &&
      /^\s*allow_implicit_invocation:\s*false\s*$/m.test(readFileSync(openaiYaml, 'utf8'));
    if (manualClaude && !manualOpenai)
      fail(file, 'skill manual sem agents/openai.yaml com "allow_implicit_invocation: false"');
    if (manualOpenai && !manualClaude)
      fail(file, 'agents/openai.yaml desliga a ativação automática, mas falta "disable-model-invocation: true"');
  }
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
const known = new Set([...seen.keys(), ...agentNames]);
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
// O Claude Code só enxerga subpastas de skills/ listadas no manifesto
if (claude) {
  const listed = [...(Array.isArray(claude.skills) ? claude.skills : [])].sort().join(' ');
  const wanted = GROUPS.map((g) => `./skills/${g}`).sort().join(' ');
  if (listed !== wanted)
    fail(join(root, '.claude-plugin/plugin.json'), `"skills" deve listar exatamente: ${wanted}`);
}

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

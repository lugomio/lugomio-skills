#!/usr/bin/env node
// Valida skills, manifestos e ausência de dados pessoais/segredos. Sem dependências.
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
const skillsDir = join(root, 'skills');
const skills = existsSync(skillsDir)
  ? readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory())
  : [];

for (const dir of skills) {
  const file = join(skillsDir, dir, 'SKILL.md');
  if (!existsSync(file)) {
    fail(join(skillsDir, dir), 'falta SKILL.md');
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
  }
  if (!description) fail(file, 'campo "description" obrigatório');
  else if (description.length > 1024) fail(file, '"description" passa de 1024 caracteres');
  if (fm.compatibility && fm.compatibility.length > 500)
    fail(file, '"compatibility" passa de 500 caracteres');

  // Skill manual: as duas chaves de "sem ativação automática" devem andar juntas
  const manualClaude = fm['disable-model-invocation'] === 'true';
  const openaiYaml = join(skillsDir, dir, 'agents', 'openai.yaml');
  const manualOpenai =
    existsSync(openaiYaml) &&
    /^\s*allow_implicit_invocation:\s*false\s*$/m.test(readFileSync(openaiYaml, 'utf8'));
  if (manualClaude && !manualOpenai)
    fail(file, 'skill manual sem agents/openai.yaml com "allow_implicit_invocation: false"');
  if (manualOpenai && !manualClaude)
    fail(file, 'agents/openai.yaml desliga a ativação automática, mas falta "disable-model-invocation: true"');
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
    if (portable[k] !== claude[k])
      fail(join(root, '.claude-plugin/plugin.json'), `"${k}" difere do plugin.json da raiz`);
  }
  for (const [path, mkt] of [
    ['.claude-plugin/marketplace.json', claudeMkt],
    ['.agents/plugins/marketplace.json', agentsMkt],
  ]) {
    if (mkt && !mkt.plugins?.some((p) => p.name === portable.name))
      fail(join(root, path), `não lista o plugin "${portable.name}"`);
  }
}

// --- Dados pessoais e segredos ---
const SKIP = new Set(['.git', 'node_modules', 'dist']);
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
        // "uses: owner/action@v4" em workflows não é e-mail
        const text = line.replace(/\buses:\s*\S+/, '');
        for (const [re, label] of PATTERNS)
          if (re.test(text)) fail(path, `linha ${i + 1}: possível ${label}`);
      });
  }
})(root);

if (errors.length) {
  console.error(errors.map((e) => `✖ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✔ ${skills.length} skill(s) e manifestos válidos; nenhum dado pessoal ou segredo encontrado`);

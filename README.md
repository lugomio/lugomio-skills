# lugomio-skills

Skills para agentes de IA, escritas uma única vez no formato aberto
[Agent Skills](https://agentskills.io) e distribuídas como plugin para várias ferramentas.

## Estrutura

```
skills/<nome>/SKILL.md            fonte única de cada skill
AGENTS.md, docs/                  instruções para agentes de IA
assets/icon.png                   ícone do plugin
plugin.json                       manifesto portátil (Codex / ChatGPT)
.claude-plugin/plugin.json        manifesto do Claude Code
.claude-plugin/marketplace.json   marketplace do Claude Code
.agents/plugins/marketplace.json  marketplace do Codex / ChatGPT
scripts/validate.mjs              valida skills, manifestos e dados pessoais
scripts/package.sh                gera um .zip por skill em dist/
```

As ferramentas leem a mesma pasta `skills/`; os manifestos só apontam para ela.

## Criar uma skill

Crie `skills/minha-skill/SKILL.md`:

```markdown
---
name: minha-skill
description: O que a skill faz e quando usá-la.
---

Instruções em Markdown.
```

O campo `name` deve ser igual ao nome da pasta (minúsculas, números e hífens) e
`description` deve dizer o que a skill faz e quando usá-la. Arquivos de apoio vão em
`scripts/`, `references/` e `assets/` dentro da pasta da skill.

```bash
node scripts/validate.mjs
```

### Skills manuais

Para uma skill que só roda quando chamada pelo nome, desligue a ativação automática:

- no frontmatter do `SKILL.md`, adicione `disable-model-invocation: true` (Claude Code);
- crie `skills/minha-skill/agents/openai.yaml` (Codex/ChatGPT) com:

  ```yaml
  policy:
    allow_implicit_invocation: false
  ```

- termine a `description` com "Use somente quando o usuário pedir explicitamente por
  esta skill.", a única proteção nas demais ferramentas.

O formato completo e as regras estão em [docs/skills.md](docs/skills.md).

## Instalar

Troque `OWNER/REPO` pelo endereço do repositório no GitHub.

**Claude Code**

```bash
claude plugin marketplace add OWNER/REPO
```

```bash
claude plugin install lugom@lugomio-skills
```

**Codex / app desktop do ChatGPT**

```bash
codex plugin marketplace add OWNER/REPO
```

Depois, instale o plugin pelo diretório de plugins do app.

**ChatGPT e Claude (web), por upload**

```bash
./scripts/package.sh
```

Envie o `dist/<skill>.zip` desejado no menu de Skills da ferramenta.

**Outras ferramentas** compatíveis com Agent Skills: copie a pasta da skill para o
diretório de skills da ferramenta.

## Publicar uma versão

Atualize `version` em `plugin.json` e em `.claude-plugin/plugin.json` (o validador exige
que sejam iguais). Quem instalou o plugin só recebe a atualização quando a versão muda.

## Regras do repositório

Este repositório é público por princípio: nenhuma skill pode conter dados pessoais,
caminhos de máquinas específicas, credenciais ou segredos. `scripts/validate.mjs`
verifica isso e roda em todo push e pull request.

## Licença

[MIT](LICENSE)

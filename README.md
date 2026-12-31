# lugomio-skills

Skills para agentes de IA no formato aberto [Agent Skills](https://agentskills.io),
distribuídas como o plugin `lugom`. O plugin é feito primeiro para o Claude Code e
também é instalado no Codex e no ChatGPT.

## Estrutura

```
skills/<nome>/                    uma pasta por skill
skills/thread/                    roteador do fluxo de dev, com playbooks/
skills/subthread/                 condução de uma tarefa, dos workers ao PR
skills/principles/                princípios de engenharia, um arquivo cada
skills/swarm/                     divisão em fatias, workers em paralelo e junção
skills/architect/                 tipos, assinaturas e módulos antes do código
agents/                           agentes do plugin (worker, reviewer)
AGENTS.md, docs/                  instruções para agentes de IA
assets/icon.png                   ícone do plugin
plugin.json                       manifesto portátil (Codex / ChatGPT)
.claude-plugin/plugin.json        manifesto do Claude Code
.claude-plugin/marketplace.json   marketplace do Claude Code
.agents/plugins/marketplace.json  marketplace do Codex / ChatGPT
scripts/validate.mjs              valida skills, manifestos e dados pessoais
scripts/package.sh                gera um .zip por skill em dist/
```

Toda ferramenta encontra as skills em `skills/<nome>/SKILL.md`, sem subpastas de grupo.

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

### Skills só para o Claude Code

Algumas skills dependem de recursos do Claude Code, como subagentes. Elas levam
`compatibility: "Só para o Claude Code."` no frontmatter e o mesmo `agents/openai.yaml`,
para o Codex e o ChatGPT não ativarem a skill sozinhos.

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

Envie o `dist/<skill>.zip` desejado no menu de Skills da ferramenta. O script pula
as skills que são só para o Claude Code.

**Outras ferramentas** compatíveis com Agent Skills: copie a pasta da skill para o
diretório de skills da ferramenta.

## Publicar uma versão

No Claude Code, a versão é o commit: todo push na branch principal vira atualização.
Para o Codex / ChatGPT, atualize `version` no `plugin.json` da raiz.

## Regras do repositório

Este repositório é público por princípio: nenhuma skill pode conter dados pessoais,
caminhos de máquinas específicas, credenciais ou segredos. `scripts/validate.mjs`
verifica isso e roda em todo push e pull request.

## Licença

[MIT](LICENSE)

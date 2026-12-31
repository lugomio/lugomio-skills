# AGENTS.md

Repositório de skills no formato Agent Skills, distribuídas como o plugin `lugom`
(marketplace `lugomio-skills`). O plugin é feito primeiro para o Claude Code. O Codex e o
ChatGPT recebem o mesmo plugin inteiro. Cada skill é escrita uma única vez em
`skills/<nome>/`. A que só funciona no Claude Code leva
`compatibility: "Só para o Claude Code."`.

## Regras

- **Nada pessoal.** O repositório é público: nunca escreva nomes de pessoas, e-mails,
  telefones, dados de clientes, caminhos de máquinas, hostnames, IPs ou credenciais, nem
  em exemplos. Use valores fictícios (`usuario@example.com`, `/caminho/do/projeto`).
  Credenciais são lidas de variáveis de ambiente.
- Pergunte se a skill é automática ou manual quando o pedido não deixar claro.
- Documentação e texto das skills em português, salvo pedido em contrário. Nomes de
  skills, playbooks e agentes em inglês.
- Não renomeie o plugin nem o marketplace, e só altere o `version` do `plugin.json` da raiz quando for pedido
  publicar.
- Não adicione dependências nem `package.json` sem pedido.
- Não faça commit nem push sem pedido.

## Leia antes de agir

| Tarefa | Arquivo |
| - | - |
| Criar ou editar uma skill | [docs/skills.md](docs/skills.md) |
| Criar ou editar uma skill do fluxo de desenvolvimento, um playbook ou um agente | [docs/dev.md](docs/dev.md), além de `docs/skills.md` |
| Mexer em manifestos, versão ou ícone | [docs/plugin.md](docs/plugin.md) |

## Estrutura

```
skills/<nome>/           uma pasta por skill
skills/thread/           roteador do fluxo de dev, com playbooks/
skills/subthread/        condução de uma tarefa, dos workers ao PR
skills/principles/       princípios de engenharia, um arquivo cada
skills/swarm/            divisão em fatias, workers em paralelo e junção
skills/architect/        tipos, assinaturas e módulos antes do código
agents/                  agentes do plugin (worker, reviewer)
docs/                    referência para agentes, lida sob demanda
assets/icon.png          ícone do plugin
scripts/                 validador e empacotador
```

## Comandos

- `node scripts/validate.mjs`: rode depois de qualquer alteração.
- `claude plugin validate .`: valida o plugin no Claude Code.
- `./scripts/package.sh`: gera `dist/<nome>.zip` por skill, menos as só para o Claude Code.

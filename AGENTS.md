# AGENTS.md

Repositório de skills no formato Agent Skills, distribuídas como o plugin `lugom`
(marketplace `lugomio-skills`) para Claude Code, Codex/ChatGPT e outras ferramentas.
Cada skill é escrita uma única vez em `skills/<nome>/`.

## Regras

- **Nada pessoal.** O repositório é público: nunca escreva nomes de pessoas, e-mails,
  telefones, dados de clientes, caminhos de máquinas, hostnames, IPs ou credenciais, nem
  em exemplos. Use valores fictícios (`usuario@example.com`, `/caminho/do/projeto`).
  Credenciais são lidas de variáveis de ambiente.
- Pergunte se a skill é automática ou manual quando o pedido não deixar claro.
- Documentação e skills em português, salvo pedido em contrário.
- Não renomeie o plugin nem o marketplace, e só altere `version` quando for pedido
  publicar.
- Não adicione dependências nem `package.json` sem pedido.
- Não faça commit nem push sem pedido.

## Leia antes de agir

| Tarefa | Arquivo |
| - | - |
| Criar ou editar uma skill | [docs/skills.md](docs/skills.md) |
| Mexer em manifestos, versão ou ícone | [docs/plugin.md](docs/plugin.md) |

## Estrutura

```
skills/<nome>/SKILL.md   fonte única de cada skill
docs/                    referência para agentes, lida sob demanda
assets/icon.png          ícone do plugin
scripts/                 validador e empacotador
```

## Comandos

- `node scripts/validate.mjs`: rode depois de qualquer alteração.
- `claude plugin validate .`: valida o plugin no Claude Code.
- `./scripts/package.sh`: gera `dist/<nome>.zip` por skill.

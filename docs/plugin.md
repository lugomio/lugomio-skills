# Manifestos, versão e ícone

| Arquivo | Para |
| - | - |
| `plugin.json` | Manifesto portátil (Codex / ChatGPT) |
| `.claude-plugin/plugin.json` | Manifesto do Claude Code |
| `.claude-plugin/marketplace.json` | Marketplace do Claude Code |
| `.agents/plugins/marketplace.json` | Marketplace do Codex / ChatGPT |
| `assets/icon.png` | Ícone: PNG quadrado, de 512 a 2048 px, até 2 MB |

- `name` e `description` são iguais nos dois manifestos; o validador falha se
  divergirem.
- Os dois marketplaces listam o plugin `lugom` com origem `./`.
- Nenhum manifesto lista as skills. Toda ferramenta procura em `skills/<nome>/SKILL.md`,
  sem descer mais. Por isso não há subpastas de grupo; o validador falha se aparecer uma.
- A instalação pelo marketplace foi testada na CLI do Codex: ele carrega as skills e esconde
  do modelo as que têm `allow_implicit_invocation: false`. No ChatGPT, só o upload por zip
  foi testado.
- O Claude Code encontra `assets/icon.png` sozinho; o Codex/ChatGPT lê o caminho em
  `extensions.com.openai.interface` do `plugin.json`.
- O manifesto do Claude Code não tem `version`. A versão é o commit, e todo push vira
  atualização para quem instalou. O `version` do manifesto portátil só vale para o
  Codex / ChatGPT.
- `./scripts/package.sh` gera `dist/<skill>.zip`, menos das skills só para o Claude
  Code, para upload no ChatGPT e no Claude; `dist/` não é versionado.

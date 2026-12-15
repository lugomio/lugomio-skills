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
- O manifesto do Claude Code lista os dois grupos em `skills`. Sem essa lista, o Claude
  Code só enxerga skills diretamente em `skills/`; o validador falha se ela divergir.
- O manifesto portátil não tem campo de pastas de skills. A descoberta de
  `skills/resources` pelo marketplace do Codex ainda não foi testada; o upload por zip
  funciona.
- O Claude Code encontra `assets/icon.png` sozinho; o Codex/ChatGPT lê o caminho em
  `extensions.com.openai.interface` do `plugin.json`.
- O manifesto do Claude Code não tem `version`. A versão é o commit, e todo push vira
  atualização para quem instalou. O `version` do manifesto portátil só vale para o
  Codex / ChatGPT.
- `./scripts/package.sh` gera `dist/<skill>.zip`, só de `skills/resources`, para upload
  no ChatGPT e no Claude;
  `dist/` não é versionado.

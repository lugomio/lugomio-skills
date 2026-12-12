# Manifestos, versão e ícone

| Arquivo | Para |
| - | - |
| `plugin.json` | Manifesto portátil (Codex / ChatGPT) |
| `.claude-plugin/plugin.json` | Manifesto do Claude Code |
| `.claude-plugin/marketplace.json` | Marketplace do Claude Code |
| `.agents/plugins/marketplace.json` | Marketplace do Codex / ChatGPT |
| `assets/icon.png` | Ícone: PNG quadrado, de 512 a 2048 px, até 2 MB |

- `name`, `version` e `description` são iguais nos dois manifestos; o validador falha se
  divergirem.
- Os dois marketplaces listam o plugin `lugom` com origem `./`.
- O Claude Code encontra `assets/icon.png` sozinho; o Codex/ChatGPT lê o caminho em
  `extensions.com.openai.interface` do `plugin.json`.
- Usuários só recebem atualização quando `version` muda.
- `./scripts/package.sh` gera `dist/<skill>.zip` para upload no ChatGPT e no Claude;
  `dist/` não é versionado.

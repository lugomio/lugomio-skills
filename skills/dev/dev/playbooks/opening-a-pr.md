### Opening a PR

Chamado no fim de todos os outros playbooks.

Trabalhe em um worktree do git a partir do trunk, e mantenha fora dele o trabalho não relacionado. Faça rebase em commits pequenos e prontos para entrar. Rode a skill **deslop** sobre o diff antes do commit.

Título: `type(scope): subject`, nomeando um símbolo real quando um deles carrega a mudança. Corpo: um resumo de um minuto, com menos de 40 linhas, com estes títulos `##` em ordem, omitindo os vazios: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (só as alternativas rejeitadas sobre as quais um revisor perguntaria), `## Blast Radius`, `## Verification`.

Empilhe os acompanhamentos pela branch de base. Abra os PRs prontos para revisão, com `gh pr create` sem `--draft`, ou com `origin pr create --status open` quando a CLI do Origin resolver o repositório. Abrir um PR não inicia um babysit.

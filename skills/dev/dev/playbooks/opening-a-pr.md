### Opening a PR

Este playbook é chamado no fim de todos os outros.

Os commits em branch de trabalho são livres. O push e a abertura do PR só acontecem se o usuário pediu, conforme a seção Autonomia. Sem o pedido, pare antes do push: organize os commits, escreva o título e o corpo do PR no formato abaixo, e mostre tudo na resposta.

Trabalhe na branch de trabalho, no lugar que a seção Isolamento indicar. Deixe fora dela o trabalho não relacionado. Faça rebase em commits pequenos e prontos para entrar. Rode a skill **deslop** sobre o diff antes do commit.

Com os commits organizados e o PR autorizado, rode a camada pesada uma vez, pelo script da seção Verificação: `scripts/heavy-check.sh run -- <comando>`. Se o script disser que este código já passou, não rode de novo. Se a pesada falhar, siga o que a seção Verificação manda e só faça o push depois do carimbo. Sem pedido de PR, não rode a pesada. Diga na resposta que ela está pendente.

Junte a evidência do que mudou: a saída dos comandos e, para mudança visual, as capturas de tela ou gravações. A evidência vai em um comentário do PR ou em um arquivo, e o corpo aponta para ela.

Título: `type(scope): subject`. Cite um símbolo real quando um símbolo carrega a mudança. Corpo: um resumo que se lê em um minuto, com menos de 40 linhas. Use estes títulos `##` nesta ordem e omita os vazios: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (só as alternativas rejeitadas sobre as quais um revisor perguntaria), `## Blast Radius`, `## Verification`. Em `## Verification`, diga o que a camada rápida rodou, o resultado da pesada com a data do carimbo, o que fica para o CI e onde está a evidência. Se o projeto não tem camada pesada, diga isso.

Empilhe os acompanhamentos pela branch de base. Abra os PRs prontos para revisão, com `gh pr create` sem `--draft`, ou com `origin pr create --status open` quando a CLI do Origin resolver o repositório.

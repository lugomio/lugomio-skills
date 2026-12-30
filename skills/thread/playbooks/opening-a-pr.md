### Opening a PR

Siga este playbook só quando o usuário disser que a tarefa terminou ou pedir o push ou o PR. Antes disso, só a issue da tarefa vai para o GitHub.

Para abrir, consultar e acompanhar o PR e o CI, use as ferramentas de PR do ambiente. Sem elas, use o `gh`.

1. Confira a branch. Deixe fora dela o trabalho não relacionado. Confira também se o autor dos commits e a conta que vai abrir o PR são os que o usuário quer. Chame a ferramenta Skill com `lugom:break-it` e veja pelo carimbo o que mudou depois da última revisão. Um módulo reescrito volta para os revisores.
2. Rode os testes pesados uma vez, chamando a ferramenta Skill com `lugom:checks`. Se eles falharem, só continue depois de passarem. Se o projeto não tem testes pesados, diga isso no PR.
3. Junte a evidência do que mudou: a saída dos comandos e, para mudança visual, as capturas de tela ou gravações.
4. Escreva o título e o corpo.
   - Título: `type(scope): subject`. Cite um símbolo real quando um símbolo carrega a mudança.
   - Corpo: um resumo que se lê em um minuto, com menos de 40 linhas. Use estes títulos `##` nesta ordem e omita os vazios: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (só as alternativas rejeitadas sobre as quais um revisor perguntaria), `## Blast Radius`, `## Verification`.
   - `## Why` abre com o objetivo do usuário e termina com `Closes #<número>`, se a tarefa tem issue.
   - `## Verification` diz quais testes leves rodaram, o resultado dos pesados, o que fica para o CI e onde está a evidência.
   - Logs e tabelas longas vão em um comentário do PR ou em um arquivo. O corpo aponta para eles.
5. Faça o push e abra o PR pronto para revisão, não em rascunho. Com PRs em fila, um ajuste no primeiro refaz o CI de todos: feche os ajustes pendentes de um PR antes de abrir o seguinte e envie uma branch por vez.
6. Cuide do PR depois de aberto. Antes de cada push ou edição em um PR que já existe, confira o estado dele. No `gh`, o comando é `gh api 'repos/{owner}/{repo}/pulls/<número>' --jq .state`. Se ele já foi mesclado ou fechado (`closed`), o trabalho novo vai para uma branch nova, a partir da base, e para outro PR. Uma falha de CI causada pelo diff ganha um commit de correção. Uma falha intermitente ganha uma execução nova. Julgue cada comentário de revisão pelo mérito, venha de um bot ou de uma pessoa. Corrija o que for real. Quando o achado não for real, responda com o motivo.
7. Se o ambiente avisa quando o CI termina, ligue o aviso e encerre o turno. Pare quando o PR estiver verde e o carimbo não mostrar módulo reescrito. O merge é do usuário.

**Relatório:** o link do PR, o resultado dos testes pesados e o que fica para o CI.

---
name: opening-a-pr
description: "Leva uma tarefa pronta para o GitHub: confere a branch, roda os testes pesados, abre o PR e cuida dele até ficar verde. Use quando o usuário disser que a tarefa terminou, ou com 'abre o PR', 'sobe isso'."
compatibility: "Só para o Claude Code."
---

# Opening a PR

Comece só em um destes casos:

- O usuário disse que a tarefa terminou, ou pediu o push ou o PR.
- Você é uma subthread e a tarefa passou pela revisão e pela prova. O ok do usuário na issue já autorizou o PR.

Antes disso, só a issue da tarefa vai para o GitHub.

Para abrir, consultar e acompanhar o PR e o CI, use as ferramentas de PR do ambiente. Sem elas, use o `gh`.

1. Confira se a branch só tem o trabalho da tarefa e se o autor dos commits e a conta do PR são os que o usuário quer.
2. Chame a ferramenta Skill com `lugom:break-it` e veja pelo carimbo o que mudou depois da última revisão. Um módulo reescrito volta para os revisores.
3. Rode os testes pesados uma vez, com `lugom:checks`. Só continue depois de passarem.
4. Abra o PR pronto para revisão, não em rascunho. Título: `type(scope): subject`. Corpo com menos de 40 linhas e estes títulos, sem os vazios: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs`, `## Blast Radius`, `## Verification`. O `## Why` termina com `Closes #<número>`. O `## Verification` traz os testes, a evidência e o que fica para o CI.
5. Cuide do PR até ficar verde. Antes de cada push, confira se ele ainda está aberto. Se já entrou, o trabalho novo vai para outra branch e outro PR. O merge é do usuário.

**Relatório:** o link do PR, o resultado dos testes pesados e o que fica para o CI.

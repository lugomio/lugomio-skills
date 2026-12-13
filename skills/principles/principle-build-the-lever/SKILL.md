---
name: principle-build-the-lever
description: "Aplique a qualquer trabalho não trivial, não só trabalho em massa: edições, migrações, análises, checagens. Construa a ferramenta que faz ou prova o trabalho (codemod, script, gerador ou uma skill que seus subagentes seguem) em vez de trabalhar à mão. A ferramenta é o artefato que um revisor pode rodar de novo."
disable-model-invocation: true
---

# Build the Lever

Quando o trabalho não é trivial, construa a ferramenta que o faz (um codemod, script, gerador ou checagem que roda de novo) em vez de fazê-lo à mão. O critério é a trivialidade, não a repetição. Dispense a ferramenta só para um par de edições óbvias.

- Faça a primeira unidade à mão, depois construa a ferramenta e prove-a rodando de novo sobre essa unidade. Faça com que seja seguro rodá-la de novo.
- Uma ferramenta determinística vence a distribuição entre agentes. Quando você distribuir, escreva a receita, o contrato de verificação e os limites como uma única skill que os delegados leem e não podem editar.
- Aplicar este princípio produz um arquivo. Sem script, codemod, gerador ou skill de delegado no diff, você não o aplicou. Faça commit dele quando o trabalho durar mais que a sessão.
- Construa o menor script que faz ou prova o trabalho, nunca um framework.

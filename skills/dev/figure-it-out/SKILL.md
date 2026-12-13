---
name: figure-it-out
description: "Projete um playbook auditável quando nenhum mais específico couber: uma migração grande, uma mudança ambiciosa de várias partes, ou trabalho que um humano revisa depois de se afastar. Dimensiona o rigor à tarefa, roda um ciclo de hipóteses e registra as decisões. Use com /figure-it-out ou 'se vira'."
disable-model-invocation: true
---

# Figure it out

Quando a tarefa não casa com nenhum playbook, projete um. A entrega antes de qualquer código é o próprio fluxo: uma sequência de fases que dimensiona o rigor à tarefa, roda o método científico e deixa um rastro de decisões que um humano consegue auditar depois de se afastar.

## Início

Abra uma lista de tarefas cujo primeiro item é ler a seção Princípios da skill **dev**. Depois adicione as fases abaixo como tarefas.

## Fase A: Enquadrar

Fundamente primeiro, depois se comprometa. Não comece a execução até conseguir declarar:

- A definição de pronto como um predicado falseável (a skill de princípio **prove-it-works**).
- O escopo, quantificado: unidades e esforço aproximados, mais os bloqueios que a fundamentação revelou.
- O nível de rigor, tendendo para o alto. Portas de mão única e grande raio de impacto ganham mais. Passos reversíveis e de baixo risco ganham menos. Rigor são barreiras e artefatos, não "se esforce mais".

Apresente o enquadramento e os prós e contras antes de se comprometer com uma execução longa. Trabalho reversível prossegue (a skill de princípio **never-block-on-the-human**), mas uma execução de várias horas merece um checkpoint.

## Fase B: Projetar o fluxo

Decomponha em unidades atômicas, que possam entrar de forma independente. Ordene começando pela incógnita mais arriscada. A base e a verificação vêm antes das funcionalidades (a skill de princípio **foundational-thinking**).

- Construa o aparato de verificação antes do trabalho, com a linha de base capturada do estado anterior à mudança, para que a checagem se leia como "valor antigo contra valor novo".
- Para decisões de design de mão única, rode a skill **architect** (ela roda **arena**). Dispense-a para trabalho mecânico cuja forma já é concreta. Uma segunda arena sobre um design assentado é excesso de engenharia (a skill de princípio **laziness-protocol**).
- Decida o que é distribuído. Paralelize só nas costuras, e dê a cada worker o próprio worktree ou branch (a skill de princípio **separate-before-serializing-shared-state**). Não distribua demais. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**.
- Escreva a lista de fases projetada. Essa lista é o que o humano revisa.

Depois execute o design. Adicione os passos dele à lista de tarefas como itens concretos, entre as entradas da Fase C e da Fase D. Rode cada um sob a disciplina de ciclo da Fase C, e entremeie neles o registro da Fase D, uma linha a cada passo que entra, em vez de guardar o rastro inteiro para o fim.

## Fase C: Rodar o ciclo

Cada unidade é um experimento. Declare a hipótese, faça a menor mudança, meça contra o predicado no artefato real, mantenha se avançou, reverta se não avançou. Aplique a skill de princípio **sequence-verifiable-units**, verificando cada unidade antes de começar a seguinte em vez de juntar as checagens no fim.

- Verifique inspecionando o artefato, nunca um autorrelato. Quando algo passar fácil demais, desconfie do método de observação antes do sistema.
- Pareie o trabalho delegado com um juiz. Se um worker burlar a barreira, zere e endureça o contrato. Se a própria barreira estiver errada, conserte a barreira em uma mudança própria em vez de contorná-la.
- Um veredito é VERIFIED, NOT VERIFIED ou INCONCLUSIVE. Inconclusivo não é aprovação. Não esconda um resultado negativo.

## Fase D: Manter o rastro de auditoria

Registre a execução pela skill **show-me-your-work**. O trabalho do figure-it-out costuma ser ambicioso o bastante para valer o commit do rastro, de modo que o revisor possa lê-lo no PR. O rastro mais o diff é o que permite ao humano voltar e confiar no trabalho.

## Fase E: Verificar e devolver

Cheque o todo contra o predicado da Fase A no produto real, não só no aparato. Codifique toda correção recorrente como uma barreira, uma regra de lint, uma checagem ou um script (a skill de princípio **encode-lessons-in-structure**).

**Resposta:** o playbook que você projetou, o nível de rigor e o porquê, o caminho do rastro de decisões, o que está verificado contra o predicado e o que continua em aberto.

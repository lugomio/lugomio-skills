---
name: figure-it-out
description: "Monte um playbook auditável quando nenhum mais específico servir: uma migração grande, uma mudança ambiciosa de várias partes, ou um trabalho que um humano vai revisar depois de se afastar. Ajusta o rigor à tarefa, roda um ciclo de hipóteses e registra as decisões. Use com /figure-it-out ou 'se vira'."
disable-model-invocation: true
---

# Figure it out

Quando a tarefa não casa com nenhum playbook, projete um. Antes de qualquer código, a entrega é o próprio fluxo: uma sequência de fases. Essas fases ajustam o rigor à tarefa, rodam o método científico e deixam um rastro de decisões que um humano consegue auditar depois de se afastar.

## Início

Abra uma lista de tarefas. O primeiro item é ler a seção Princípios da skill **dev**. Depois adicione as fases abaixo como tarefas.

## Fase A: Enquadrar

Primeiro levante os fatos, depois se comprometa. Não comece a execução enquanto você não conseguir dizer:

- A definição de pronto, como um predicado falseável (o princípio **prove-it-works**).
- O escopo, em números: quantas unidades e quanto esforço, aproximadamente, mais os bloqueios que o levantamento dos fatos revelou.
- O nível de rigor, puxando para o alto. Portas de mão única e mudanças com grande raio de impacto pedem mais rigor. Passos reversíveis e de baixo risco pedem menos. Rigor quer dizer barreiras e artefatos, não "se esforce mais".

Apresente o enquadramento e os prós e contras antes de se comprometer com uma execução longa. Trabalho reversível segue em frente (o princípio **never-block-on-the-human**), mas uma execução de várias horas merece um checkpoint.

## Fase B: Projetar o fluxo

Divida o trabalho em unidades atômicas, que possam entrar de forma independente. Comece pela incógnita mais arriscada. A base e a verificação vêm antes das funcionalidades (o princípio **foundational-thinking**).

- Construa o aparato de verificação antes do trabalho. Capture a linha de base no estado anterior à mudança. Assim a checagem é lida como "valor antigo contra valor novo".
- Para decisões de design de mão única, rode a skill **architect** (ela roda **arena**). Pule essa skill em trabalho mecânico cuja forma já é concreta. Rodar uma segunda arena sobre um design já decidido é excesso de engenharia (o princípio **laziness-protocol**).
- Decida o que vai ser distribuído. Paralelize só nas costuras, e decida onde cada worker escreve pela seção Isolamento da skill **dev** (o princípio **separate-before-serializing-shared-state**). Não distribua demais. Escolha o nível de raciocínio de cada subagente de acordo com o trabalho, seguindo a seção Subagentes da skill **dev**.
- Escreva a lista de fases que você projetou. É essa lista que o humano revisa.

Depois execute o design. Adicione os passos do design à lista de tarefas como itens concretos, entre as entradas da Fase C e da Fase D. Rode cada passo seguindo a disciplina de ciclo da Fase C. Faça o registro da Fase D ao longo do caminho, uma linha a cada passo que entra. Não guarde o rastro inteiro para o fim.

## Fase C: Rodar o ciclo

Cada unidade é um experimento. Declare a hipótese. Faça a menor mudança. Meça contra o predicado no artefato real. Se avançou, mantenha. Se não avançou, reverta. Aplique o princípio **sequence-verifiable-units**: verifique cada unidade antes de começar a seguinte. Não junte as checagens no fim.

- Verifique olhando o artefato, nunca um autorrelato. Quando algo passar fácil demais, desconfie primeiro do método de observação, e só depois do sistema.
- Ponha um juiz para cada trabalho delegado. Se um worker burlar a barreira, zere o trabalho e endureça o contrato. Se a própria barreira estiver errada, conserte a barreira em uma mudança própria. Não contorne a barreira.
- Um veredito é VERIFIED, NOT VERIFIED ou INCONCLUSIVE. Inconclusivo não é aprovação. Não esconda um resultado negativo.

## Fase D: Manter o rastro de auditoria

Registre a execução com a skill **work-log**. O trabalho do figure-it-out costuma ser ambicioso o bastante para valer a pena fazer commit do rastro. Assim o revisor consegue ler o rastro no PR. É o rastro junto com o diff que permite ao humano voltar e confiar no trabalho.

## Fase E: Verificar e devolver

Cheque o todo contra o predicado da Fase A no produto real, não só no aparato. Toda correção que se repete deve virar uma barreira, uma regra de lint, uma checagem ou um script (o princípio **encode-lessons-in-structure**).

**Resposta:** o playbook que você projetou, o nível de rigor e o porquê dele, o caminho do rastro de decisões, o que está verificado contra o predicado e o que continua em aberto.

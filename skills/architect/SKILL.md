---
name: architect
description: "Desenha os tipos, as assinaturas e a estrutura de módulos antes de o código ser escrito. Use quando a mudança cria ou altera uma interface que outros arquivos usam, quando mexe em mais de um módulo, ou com 'arquitete isto', 'projete isto'."
---

# Architect

Antes de escrever código, percorra todos os sistemas em que a mudança toca. Depois esboce duas formas diferentes para a mudança: tipos, assinaturas e fronteiras de módulo. Escolha a forma em que cada pedaço de estado tem um dono só, cada tarefa tem um jeito só de ser feita e quem chama precisa saber menos. Se você perceber que está fazendo uma gambiarra atrás da outra, pare de remendar e redesenhe.

Escreva a forma escolhida como código: os tipos e as assinaturas, sem a implementação. Esse é o contrato que a implementação preenche.

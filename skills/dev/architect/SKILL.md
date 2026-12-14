---
name: architect
description: "Desenhe os tipos, as assinaturas e a estrutura de módulos antes de escrever código. Depois acompanhe enquanto a implementação preenche o desenho. Use com /architect, 'arquitete isto', 'projete isto', ou em trabalho não trivial em que ir direto para o código travaria o projeto na forma errada."
disable-model-invocation: true
---

# Architect

Antes de escrever código, percorra todos os sistemas em que a mudança toca. Depois esboce duas formas diferentes para a mudança: tipos, assinaturas e fronteiras de módulo. Escolha a forma em que cada pedaço de estado tem um dono só, cada tarefa tem um jeito só de ser feita e quem chama precisa saber menos. Se você perceber que está fazendo uma gambiarra atrás da outra, pare de remendar e redesenhe.

Se o design for grande ou se houver discordância sobre ele, rode a skill **arena** em vez de esboçar sozinho.

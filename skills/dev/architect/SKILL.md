---
name: architect
description: "Esboce tipos, assinaturas e estrutura de módulos antes do código, depois acompanhe enquanto a implementação preenche. Use com /architect, 'arquitete isto', 'projete isto', ou em trabalho não trivial em que pular para o código fixaria a forma errada."
disable-model-invocation: true
---

# Architect

Antes de escrever código, rastreie todo sistema em que a mudança toca, depois esboce duas formas diferentes para ela (tipos, assinaturas, fronteiras de módulo) e escolha aquela em que cada pedaço de estado tem um dono, cada tarefa tem um jeito de ser feita e os chamadores precisam saber menos. Redesenhe em vez de remendar se as gambiarras se repetirem.

Para um design grande ou contestado, rode a skill **arena** em vez de esboçar sozinho.

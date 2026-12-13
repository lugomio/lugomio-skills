---
name: principle-foundational-thinking
description: "Aplique antes de escrever lógica: ao escolher tipos centrais e estruturas de dados, ao ordenar trabalho de base e de funcionalidade, ao perguntar o que atores concorrentes compartilham. Acerte as estruturas de dados para que o código seguinte fique óbvio."
disable-model-invocation: true
---

# Foundational Thinking

Acerte a forma dos dados antes de escrever lógica. Defina os tipos centrais cedo, rastreie todo padrão de acesso e escolha estruturas que casem com os caminhos dominantes. Elimine repetição na estrutura, não em cada linha.

Antes de compartilhar estado entre atores, pergunte o que acontece se outro ator o modificar ao mesmo tempo. Se a resposta não for "nada", isole.

A base vem primeiro. O que ajuda todas as fases seguintes (CI, testes, tipos compartilhados) vai primeiro, depois de remover código morto. Mantenha os commits pequenos e com um único propósito.

---
name: how
description: "Use para \"como X funciona\", percursos pelo código antes de mudar algo, e perguntas de posicionamento, de quem é dono e de camadas (\"onde isto deveria ficar\", \"qual pacote é dono disto\", \"esta é a camada certa\"). Explica a arquitetura de subsistemas, o fluxo em tempo de execução e modelos mentais para quem está chegando. Use why para motivação."
disable-model-invocation: true
---

# How

Explore a base de código para responder a perguntas do tipo "como X funciona?".

Se o escopo for ambíguo, declare a sua interpretação e explore. O usuário pode redirecionar.

## 1. Explicar

Inicie um subagente com `subagent_type: "Explore"`, que explora e explica em uma só passada. Dê a ele a pergunta do usuário e este briefing:

> Você está escrevendo uma explicação de arquitetura para um engenheiro sênior. Explore a base de código e escreva uma explicação que um engenheiro sênior sem familiaridade com esta área consiga ler e sair com um modelo mental sólido. Ele deve entender a arquitetura bem o bastante para começar a trabalhar nela com confiança. Você tem acesso só de leitura à base de código; não edite arquivos.

## 2. Apresentar

Apresente a saída do subagente. Edições leves, por clareza ou por contexto da conversa, são aceitáveis. Não a reescreva de forma substancial.

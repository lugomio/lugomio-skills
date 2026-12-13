---
name: principle-type-system-discipline
description: "Aplique ao projetar tipos, revisar a assinatura de uma função ou escrever código em qualquer linguagem de tipagem estática. Torne os estados ilegais irrepresentáveis, dê tipo próprio a primitivos com significado, converta dados externos nas fronteiras, esgote as variantes, derive de esquemas autoritativos."
disable-model-invocation: true
---

# Type System Discipline

Faça o compilador rejeitar estados impossíveis, primitivos trocados e variantes não tratadas.

- **Dê tipo próprio a primitivos com significado.** Se dois argumentos têm o mesmo tipo primitivo mas significam coisas diferentes, dê a cada um o seu tipo. Valide uma vez, na criação.
- **Dado externo não tem tipo até ser convertido.** JSON, payloads de RPC, argumentos de CLI, configuração, variáveis de ambiente e linhas de banco de dados passam por uma função de conversão na fronteira, que devolve o modelo tipado.
- **Derive os tipos de esquemas autoritativos.** Quando um arquivo de esquema é o dono de uma forma, derive o tipo dele em vez de escrever um paralelo à mão.

Para a sintaxe de TypeScript, veja a skill **typescript-best-practices**.

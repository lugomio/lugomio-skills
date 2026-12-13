---
name: principle-explain-the-number
description: "Aplique antes de medir, e antes de confiar, relatar ou agir com base em um número que você mediu: um ganho de velocidade, uma regressão, uma vazão, uma latência ou um resultado de eval. Descubra o que o limita, e descarte que ele tenha medido outra coisa que não o trabalho que você pensa."
disable-model-invocation: true
---

# Explain the Number

- **Escreva a decisão antes de rodar.** Nomeie o resultado que a mudaria, e o piso de ruído. Pare quando a variação entre execuções for maior que o efeito.
- **Pergunte "por que não o dobro?"** Nomeie o recurso ou o caminho de código que limita o resultado, a partir de um profile ou de contadores colhidos durante uma execução. Um palpite tirado da leitura do código não é um limitador.
- **Liste o que mais o número poderia estar medindo** (erros, trabalho pulado ou em cache, código que nunca rodou, um lado sem ajuste, ruído, uma parte pequena demais para importar) e descarte cada item com evidência.
- **Mantenha junto do número a quantidade de execuções, a variação e o limitador.**

Para um número de desempenho, rode a skill [benchmark-checklist](../../dev/benchmark-checklist/SKILL.md). Para um resultado de eval, pergunte se toda execução fez a tarefa, se a diferença se mantém entre tentativas e modelos, e se o cenário importa.

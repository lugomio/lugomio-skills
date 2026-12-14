# Explain the Number

**Quando usar:** antes de medir, e antes de confiar, relatar ou agir com base em um número que você mediu: um ganho de velocidade, uma regressão, uma vazão, uma latência ou um resultado de eval. Descubra o que limita o número. Confirme que ele mediu mesmo o trabalho que você pensa, e não outra coisa.

- **Escreva a decisão antes de rodar.** Diga qual resultado mudaria a decisão e qual é o piso de ruído. Pare quando a variação entre execuções for maior que o efeito.
- **Pergunte "por que não o dobro?"** Diga qual recurso ou caminho de código limita o resultado. Tire essa resposta de um profile ou de contadores colhidos durante uma execução. Um palpite tirado da leitura do código não vale como limitador.
- **Liste o que mais o número poderia estar medindo** (erros, trabalho pulado ou em cache, código que nunca rodou, um lado sem ajuste, ruído, uma parte pequena demais para importar). Descarte cada item com evidência.
- **Guarde junto do número a quantidade de execuções, a variação e o limitador.**

Para um número de desempenho, rode a skill [check-benchmark](../../check-benchmark/SKILL.md). Para um resultado de eval, faça três perguntas. Toda execução fez a tarefa? A diferença se mantém entre tentativas e modelos? O cenário importa?

### Multi-phase or multi-PR plan

**O plano é seu, não o código. O plano é uma lista de verificação que um dono executa caixa por caixa e que o operador audita pelas evidências.** O plano é a entrega. Não implemente.

1. Quando a mudança for de um ou dois arquivos, com uma abordagem óbvia, dispense o plano. Diga isso e pare.
2. Resolva as perguntas em aberto por protótipo antes de escrever, conforme `playbooks/prototype.md`. Pergunte ao operador só sobre uma decisão de produto ou de preferência que nenhuma execução resolve.
3. Escreva o arquivo do plano. Abra com o que muda, os ids dos PRs na ordem de entrada e o grafo de dependências, que diz quais PRs são independentes e saem do trunk, quais esperam quais e os arquivos que cada um pode tocar. Depois, uma seção por PR. Um PR é uma mudança com a própria evidência (a skill de princípio **sequence-verifiable-units**). Cada seção tem caixas de seleção para aquilo de que depende, os arquivos que edita, a única mudança que constrói, o resultado que se vê e a verificação.
4. Testes, sozinhos, não são verificação suficiente. Um PR só está verificado quando as caixas de unidade, ao vivo e de desempenho estão todas marcadas. Cada caixa ao vivo conduz a superfície real com um cenário concreto e um predicado de aprovação. A caixa de desempenho nomeia a métrica, a sonda, a linha de base do trunk medida primeiro e o número que reprova. Um PR que muda uma interação espera a revisão do operador antes do merge.
5. Devolva o caminho do plano e pare. A execução começa com o sinal verde explícito do operador.

**Resposta:** o caminho do plano, os ids dos PRs com as dependências e o conjunto que depende de revisão, e o que continua sem prova.

### Multi-phase or multi-PR plan

**O plano é responsabilidade sua, o código não. O plano é uma lista de verificação: um dono executa caixa por caixa e o operador audita pelas evidências.** O plano é a entrega. Não implemente.

1. Se a mudança for de um ou dois arquivos e a abordagem for óbvia, dispense o plano. Diga isso e pare.
2. Antes de escrever, resolva as perguntas em aberto com um protótipo, conforme `playbooks/prototype.md`. Só pergunte ao operador sobre uma decisão de produto ou de preferência que nenhuma execução resolve.
3. Escreva o arquivo do plano. Comece com o que muda, os ids dos PRs na ordem de entrada e o grafo de dependências. O grafo diz quais PRs são independentes e saem do trunk, quais esperam quais e os arquivos que cada um pode tocar. Depois, escreva uma seção por PR. Um PR é uma mudança com a própria evidência (o princípio **sequence-verifiable-units**). Cada seção tem caixas de seleção para aquilo de que o PR depende, os arquivos que ele edita, a única mudança que ele constrói, o resultado que dá para ver e a verificação.
4. Testes sozinhos não bastam como verificação. Um PR só está verificado quando as caixas de unidade, ao vivo e de desempenho estão todas marcadas. Cada caixa ao vivo conduz a superfície real com um cenário concreto e um predicado de aprovação. A caixa de desempenho nomeia a métrica, a sonda, a linha de base do trunk, medida primeiro, e o número que reprova. Um PR que muda uma interação espera a revisão do operador antes do merge.
5. Devolva o caminho do plano e pare. A execução só começa com o sinal verde explícito do operador.

**Resposta:** o caminho do plano, os ids dos PRs com as dependências, o conjunto de PRs que depende de revisão e o que continua sem prova.

---
name: check-benchmark
description: "Confira uma medição de desempenho antes de relatar o número ou de agir com base nele: limitador, ajuste, limites, erros, repetibilidade, relevância e se o trabalho aconteceu de verdade. Use ao rodar um benchmark ou ao relatar um ganho de velocidade ou uma regressão que você mediu."
disable-model-invocation: true
---

# Check benchmark

Use isto sempre que você produzir um número de desempenho: o antes e depois de um PR, uma alegação de regressão, um aparato de otimização de métrica, ou a escolha de uma biblioteca ou configuração. Responda a cada pergunta com evidência de uma execução. Palpite sobre o código não serve como resposta.

Se o usuário pediu só uma estimativa rápida, uma execução basta. Mesmo assim, cheque as perguntas 4 e 7 e diga que foi uma execução só. Pule o resto, a não ser que essa execução pareça errada. Uma escolha entre opções nunca é uma estimativa rápida.

## Antes de rodar qualquer coisa

- Escreva a afirmação que você espera fazer, com as mesmas palavras que você entregaria ("a exportação é 30% mais rápida em p50 no conjunto de 60 mil linhas"). As perguntas testam essa frase.
- Leia o script de medição. Anote o que ele cronometra, o que ele conta e o que ele ignora.
- Cheque a carga média com `uptime` e a quantidade de núcleos com `nproc`. Se a máquina estiver ocupada, descubra o que está rodando. Se você não puder parar o que está rodando, intercale os dois lados para que os dois peguem o mesmo ruído. Diga isso no relatório.

## As perguntas

1. **Por que não o dobro?** Diga qual é o limitador. Faça o profile em uma execução separada, que você não relata, porque profilers e tracers deixam o trabalho mais lento. Use CPU por processo (`top`, `pidstat`), um profiler do runtime (`node --cpu-prof`, `py-spy`, `perf`), espera de I/O e contagens de syscalls (`strace -c` no Linux). Depois ache no código-fonte o ponto quente. Olhe também o gerador de carga: se ele saturar primeiro, o que você mediu foi o gerador de carga. Se uma mudança não mexeu no número, o limitador explica por quê. Então ache o limitador antes de dizer que a mudança é inútil.
2. **Foi ajustado?** Rode cada lado do jeito que a produção roda: builds de release, flags e ambiente de produção, configurações de lote e de transação, pools de conexão, caches tão quentes ou tão frios quanto ficam em produção, e as mesmas versões e os mesmos dados. Se um lado roda com os padrões, você comparou configurações, não implementações. Se o limitador é uma configuração (um commit por linha, um build de debug, um índice faltando), aquele lado está sem ajuste. Ajuste esse lado e meça de novo antes de escolher um vencedor. Se você não puder ajustar, não escolha um vencedor com base nessa execução. Quando o usuário está escolhendo o que adotar, não adianta limitar a afirmação ao código como ele é entregue hoje. O usuário adota a opção, não as configurações de hoje.
3. **Quebrou limites?** Faça a conta. Compare os bytes por segundo com a banda de disco e de rede. Compare as operações por segundo vezes o custo por operação com os núcleos que você tem. Compare o tempo economizado com o tempo que a parte mudada levava. Tirar uma parte que ocupa 10% da execução deixa a execução no máximo uns 11% mais rápida. Se o resultado passa de um limite, você mediu outra coisa que não o trabalho, como um cache, uma operação vazia ou um bug.
4. **Deu erro?** Conte as falhas e as respostas sem sucesso. Cheque se as saídas estão corretas, não só se elas existem. Rejeições costumam ser rápidas. Timeouts e novas tentativas são lentos. Se o script não conta erros, adicione a contagem.
5. **Reproduz?** Rode cada lado pelo menos 5 vezes, alternando (A, B, A, B e assim por diante). Assim aquecimento, inicialização preguiçosa, caches e deriva não favorecem nenhum lado. Relate a mediana e a faixa. Uma diferença menor que a variação entre execuções não é uma diferença mensurável. Quando a decisão for apertada, use um teste de soma de postos ou as estatísticas do próprio aparato.
6. **Importa?** Junto de qualquer resultado micro, meça o caminho de ponta a ponta pelo qual um usuário espera, com tamanhos de dados e concorrência realistas. Relate o resultado micro como uma fração do todo. Um helper que ocupa 1% de uma requisição deixa a requisição no máximo 1% mais rápida, por mais rápido que o helper fique.
7. **Chegou a acontecer?** Confirme que o trabalho rodou dentro do trecho cronometrado: a requisição chegou ao servidor, as linhas foram escritas, os bytes foram lidos e o código usou o resultado. Código preguiçoso (geradores que ninguém itera, promises que ninguém aguarda, resultados que o JIT pode descartar) e timeouts geram números para um trabalho que nunca aconteceu.

## Relatório

- Comece pelo veredito: mais rápido, mais lento, sem diferença mensurável ou inconclusivo.
- Dê o número com a unidade, a quantidade de execuções, a faixa e o limitador. Por exemplo, "p50 41 ms → 33 ms, mediana de 7 execuções por lado, faixa de 32 a 35 ms depois, limitado pelo parsing de JSON em um núcleo."
- Diga que o veredito é inconclusivo em três casos: você alega uma diferença mas não consegue dizer qual é o limitador, um lado rodou sem ajuste, ou você não pôde checar as perguntas 4 e 7. Diga o que ficou faltando.
- No corpo de um PR, deixe um número principal só. Ponha as execuções, a faixa e a evidência do limitador em um artefato ou arquivo de notas, e coloque o link.

## Outro material de desempenho

- Confira a linha de base do playbook **Perf issue** antes que o playbook planeje a partir dela. Confira também cada número que vier depois.
- Confira o aparato do playbook **Optimize metric** antes que ele seja congelado. Depois de congelado, o aparato passa a imprimir as contagens de erros e de trabalho. Assim cada decisão de manter ou reverter já checa as perguntas 4 e 7 de graça.

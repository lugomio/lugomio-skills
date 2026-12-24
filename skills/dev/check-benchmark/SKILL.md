---
name: check-benchmark
description: "Confere uma medição de desempenho antes de você relatar o número ou agir com base nele. Use ao rodar um benchmark ou ao relatar um ganho de velocidade ou uma regressão que você mediu."
---

# Check benchmark

Responda às perguntas abaixo com evidência de uma execução. Palpite sobre o código não serve.

Se o usuário pediu só uma estimativa rápida, uma execução basta: cheque as perguntas 4 e 7 e diga que foi uma só. Uma escolha entre opções nunca é uma estimativa rápida.

## Antes de rodar

- Escreva a frase que você espera entregar ("a exportação é 30% mais rápida em p50 no conjunto de 60 mil linhas"). As perguntas testam essa frase.
- Leia o script de medição: o que ele cronometra, o que conta e o que ignora.
- Veja se a máquina está ocupada. Se estiver e você não puder parar o que roda, intercale os dois lados e diga isso no relatório.

## As perguntas

1. **Por que não o dobro?** Ache o limitador com um profile, em uma execução separada que você não relata. Confira se o limitador não é o gerador de carga. Se a mudança não mexeu no número, ache o limitador antes de dizer que ela é inútil.
2. **Foi ajustado?** Cada lado roda como em produção: build, flags, lote, transação, conexões, cache, versões e dados. Se o que limita um lado é uma configuração, como um commit por linha ou um índice faltando, ajuste e meça de novo antes de escolher um vencedor. Se não der para ajustar, não escolha. Isso vale mesmo que o código de hoje rode sem ajuste: o usuário adota a opção, não a configuração.
3. **Quebrou limites?** Faça a conta contra o disco, a rede, os núcleos e o tempo que a parte mudada levava. Tirar uma parte que ocupa 10% da execução deixa a execução no máximo uns 11% mais rápida. Se passou do limite, você mediu outra coisa.
4. **Deu erro?** Conte as falhas e confira se as saídas estão corretas, não só se existem. Se o script não conta erros, acrescente a contagem.
5. **Reproduz?** Rode cada lado pelo menos 5 vezes, alternando A e B. Relate a mediana e a faixa. Diferença menor que a variação entre execuções não é diferença.
6. **Importa?** Meça também o caminho inteiro que o usuário espera, com dados e concorrência realistas, e diga que fração dele a parte medida ocupa.
7. **Chegou a acontecer?** Confirme que o trabalho rodou dentro do trecho cronometrado: a requisição chegou, as linhas foram escritas, o resultado foi usado.

## Relatório

- Comece pelo veredito: mais rápido, mais lento, sem diferença mensurável ou inconclusivo.
- Dê o número com a unidade, a quantidade de execuções, a faixa e o limitador: "p50 41 ms → 33 ms, mediana de 7 execuções por lado, faixa de 32 a 35 ms depois, limitado pelo parsing de JSON em um núcleo".
- O veredito é inconclusivo se você não sabe dizer o limitador da diferença, se um lado rodou sem ajuste ou se as perguntas 4 e 7 ficaram sem resposta. Diga o que faltou.
- No corpo de um PR, deixe um número só, com link para o resto.

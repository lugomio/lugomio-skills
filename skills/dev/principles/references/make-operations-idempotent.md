# Make Operations Idempotent

**Quando usar:** ao projetar comandos, etapas de ciclo de vida ou laços de processamento que rodam em meio a quedas, reinícios e novas tentativas. A operação deve convergir para o mesmo estado final, não importa o que as execuções parciais anteriores tenham feito.

Projete toda operação que muda estado para convergir ao estado correto, não importa quantas vezes ela rode nem onde a execução anterior parou.

Decida cada passo a partir do estado que existe de verdade, não do que a execução anterior pretendia fazer. Leia o estado atual, compare com o objetivo e aplique só a diferença.

Tudo o que uma execução deixa para trás (uma trava, um arquivo temporário, um registro escrito pela metade, um job reivindicado) precisa ser reconhecível como obsoleto pela execução seguinte. Para isso, a execução seguinte precisa de uma evidência que valha em qualquer ponto em que a anterior possa ter parado. Escreva em um caminho temporário e renomeie para o lugar definitivo.

O teste: o que acontece se isto rodar duas vezes? E se a execução anterior tiver caído em cada ponto possível? Se a resposta depende do que ficou para trás, adicione um passo de reconciliação.

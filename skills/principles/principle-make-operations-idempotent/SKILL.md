---
name: principle-make-operations-idempotent
description: "Aplique ao projetar comandos, etapas de ciclo de vida ou laços de processamento que rodam em meio a quedas, reinícios e novas tentativas. Convirja para o mesmo estado final, quaisquer que sejam as execuções parciais anteriores."
disable-model-invocation: true
---

# Make Operations Idempotent

Projete toda operação que muda estado para convergir ao estado correto, não importa quantas vezes rode nem onde a execução anterior parou.

Derive cada passo do estado que existe, não do que a execução anterior pretendia fazer. Leia o estado atual, compare com o objetivo e aplique só a diferença.

Tudo o que uma execução deixa para trás (uma trava, um arquivo temporário, um registro escrito pela metade, um job reivindicado) precisa ser reconhecível como obsoleto pela execução seguinte, por uma evidência que valha onde quer que a anterior possa ter parado. Escreva em um caminho temporário e renomeie para o lugar definitivo.

O teste: o que acontece se isto rodar duas vezes? E se a execução anterior tiver caído em cada ponto possível? Se a resposta depende do que ficou para trás, adicione um passo de reconciliação.

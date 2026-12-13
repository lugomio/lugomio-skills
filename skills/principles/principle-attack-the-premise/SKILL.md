---
name: principle-attack-the-premise
description: "Aplique quando duas ou mais correções que partem da mesma premissa falharam no mesmo critério. Escreva a premissa e teste-a diretamente antes de escrever outra correção que a assuma."
disable-model-invocation: true
---

# Attack the Premise

Quando duas ou mais correções que partem da mesma premissa falharam no mesmo critério, desconfie da premissa, não das correções.

- Escreva a premissa: a única frase que toda correção que falhou assumiu.
- Teste-a antes da próxima correção. Encontre uma observação que daria um resultado diferente se a premissa fosse falsa, e faça essa observação. Olhe como as falhas se distribuem, não só o tamanho delas.
- Se a evidência contradiz a premissa, procure o que as falhas têm em comum e que ela não previu. Se uma parte sempre cai do lado que perde, mude o que a coloca lá em vez de adicionar um mecanismo que limpa depois.

Não comece a próxima correção antes de a premissa estar escrita e testada.

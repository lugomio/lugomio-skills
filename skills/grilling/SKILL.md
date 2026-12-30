---
name: grilling
description: "Entrevista o usuário sem dó sobre um plano, uma decisão ou uma ideia, até não sobrar nada em aberto. Use antes de construir algo que ainda tem decisões abertas, ou quando o usuário pedir 'me entrevista', 'grill', 'me questiona' ou quiser testar o próprio raciocínio."
---

# Grilling

Entreviste o usuário até vocês dois entenderem a mesma coisa. Monte uma **árvore de decisões**: cada decisão abre as decisões que dependem dela.

## Rodadas

Trabalhe a árvore em **rodadas**. A **fronteira** é toda decisão cujos pré-requisitos já estão fechados: as perguntas que você pode fazer agora sem adivinhar uma resposta que ainda não ouviu.

1. Faça a fronteira inteira em uma rodada.
2. Dê uma resposta recomendada para cada pergunta.
3. Espere as respostas antes da rodada seguinte.

Cada resposta muda a árvore. Decisões fechadas liberam as perguntas que dependiam delas. Recalcule a fronteira e faça a rodada seguinte. Uma pergunta que depende de outra ainda aberta nesta rodada fica para a rodada seguinte.

## Como perguntar

Use a ferramenta AskUserQuestion. Ela aceita até quatro perguntas por chamada.

- Cada pergunta traz de duas a quatro opções. A recomendada vem primeiro, com "(Recomendado)" no fim do rótulo.
- Em cada opção, diga o que acontece se ela for escolhida.
- Se a fronteira tiver mais de quatro perguntas, faça mais de uma chamada na mesma rodada.
- Se a ferramenta não estiver disponível, numere as perguntas no texto. Escreva cada uma de um jeito em que "sim" aceita a sua recomendação.

Quando a decisão é sobre o que o usuário final vai ver ou ler (aparência, layout, o texto de uma mensagem ou de um aviso), mostre as opções em vez de descrever: um esboço no chat, um artefato ou o texto de exemplo, linha por linha.

## Fato não é pergunta

Achar os **fatos** é trabalho seu, nunca do usuário. Quando uma pergunta depende de um fato do ambiente, como o que o código faz hoje ou o que uma ferramenta aceita, procure você mesmo ou mande um subagente de leitura procurar. Não pergunte ao usuário o que você consegue descobrir.

As **decisões** são do usuário. Leve cada uma a ele e espere.

Uma dúvida que se resolve rodando alguma coisa não é pergunta. Proponha um protótipo descartável que responda.

## Quando termina

A entrevista termina quando a fronteira está vazia: todo ramo visitado, todo fato procurado, nada assumido em silêncio.

Feche com a lista das decisões, uma linha cada. Marque em cada linha o comportamento que ela define. Os comportamentos que são regra, cálculo ou estado viram testes. Não escreva um documento com isso. A lista fica na conversa e vai para os briefings.

Não comece a construir antes de o usuário confirmar que vocês chegaram ao mesmo entendimento.

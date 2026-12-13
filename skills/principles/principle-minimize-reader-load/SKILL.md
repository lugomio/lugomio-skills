---
name: principle-minimize-reader-load
description: "Aplique ao revisar ou moldar código difícil de rastrear. Conte as camadas entre a pergunta e a resposta, e o estado oculto que o leitor carrega na cabeça; desfaça wrappers de um só chamador e reduza o escopo do que é mutável."
disable-model-invocation: true
---

# Minimize Reader Load

A carga do leitor é o trabalho que ele precisa fazer para entender o código. Ela tem dois eixos independentes: as camadas a rastrear entre a pergunta e a resposta, e o estado oculto ou mutável a guardar na cabeça. Proteja os dois.

- Desfaça camadas que só repassam: wrappers com um único chamador, adaptadores sem segunda implementação, métodos de passagem. Coloque o conteúdo delas direto no chamador.
- Reduza o escopo do estado: retornos antes de mutações, variáveis locais antes de campos, campos antes de estado de módulo, estado de módulo antes de globais. Derive em vez de sincronizar.
- Nomeie um invariante uma vez, na fronteira, não em cada consumidor.

O teste: um leitor novo consegue responder "de onde vem X?" e "o que pode mudar X?" em menos de 30 segundos? Se não, corte camadas ou corte estado.

# Minimize Reader Load

**Quando usar:** ao revisar ou moldar código difícil de rastrear. Conte as camadas entre a pergunta e a resposta. Conte também o estado oculto que o leitor precisa guardar na cabeça. Desfaça wrappers de um só chamador e reduza o escopo do que é mutável.

A carga do leitor é o trabalho que ele tem para entender o código. Ela tem dois eixos independentes. O primeiro são as camadas que ele precisa rastrear entre a pergunta e a resposta. O segundo é o estado oculto ou mutável que ele precisa guardar na cabeça. Cuide dos dois.

- Desfaça camadas que só repassam: wrappers com um único chamador, adaptadores sem segunda implementação, métodos de passagem. Coloque o conteúdo dessas camadas direto no chamador.
- Reduza o escopo do estado. Prefira retornos a mutações, variáveis locais a campos, campos a estado de módulo, e estado de módulo a globais. Derive um valor em vez de manter dois valores em sincronia.
- Nomeie um invariante uma vez só, na fronteira, e não em cada consumidor.

O teste: um leitor novo consegue responder "de onde vem X?" e "o que pode mudar X?" em menos de 30 segundos? Se não consegue, corte camadas ou corte estado.

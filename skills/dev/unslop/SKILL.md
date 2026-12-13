---
name: unslop
description: Corta de qualquer texto os sinais de escrita por IA.
disable-model-invocation: true
---

# Unslop

Edite o texto para remover padrões de IA. Procure os padrões abaixo, depois reescreva. Preserve o sentido e case com o tom pretendido.

Os números das regras são ids estáveis que outras skills citam. Uma regra removida deixa um buraco.

3. Sem orações de gerúndio no fim da frase que não acrescentam um fato ("destacando...", "garantindo...").
5. Sem atribuições vagas ("especialistas acreditam"). Nomeie a fonte ou apague.
7. Sem vocabulário de IA: além disso, crucial, mergulhar, aprimorar, fomentar, panorama, fundamental, evidenciar, testemunho, ressaltar, vibrante.
8. Diga "é" ou "tem", não "serve como", "se destaca como", "ostenta", "conta com".
9. Sem "não apenas X, mas Y". Declare o ponto.
10. Não force ideias em trios.
11. Um nome por coisa. Repita-o.
12. Sem "de X a Y", a menos que X e Y estejam em uma escala real.
13. Sem travessões, meias-riscas ou hifens usados como travessão, e sem parênteses no lugar deles. Use um ponto ou uma vírgula.
14. Dois-pontos vêm antes de uma lista ou de um exemplo, nunca no meio da frase como conector.
15. Não ponha em negrito todo nome próprio ou sigla.
16. Sem rótulo em negrito com dois-pontos que repete a própria linha ("**Desempenho:** O desempenho melhorou..."). Uma abertura em negrito que termina em ponto e acrescenta um detalhe novo é aceitável.
17. Títulos com maiúscula só na primeira palavra.
18. Sem emojis decorativos.
19. Aspas retas.
20. Sem frases de chatbot ("Espero que isso ajude!", "Me avise se...").
22. Sem aberturas de elogio ou de concordância. Responda direto.
23. Corte o enchimento. "A fim de" vira "para". Apague "é importante notar que".
24. Uma ressalva no máximo: "pode".
25. Sem conclusões genéricas. Declare planos ou fatos específicos.
26. Sem substantivos de metáfora abstrata: substrato, cunha, vetor, nexo, primitivo, arcabouço, superfície, andaime, paradigma, catraca, estrela-guia, volante de inércia. Use a palavra concreta.
27. Diga o que a coisa faz, não como ela parece. Nomeie o mecanismo ou o número. Corte uma frase que poderia aparecer sem mudança na documentação de outro projeto.
28. Uma ideia por frase. Divida uma frase que o leitor precisa reler.
29. Voz ativa. Nomeie o agente, a menos que ele seja desconhecido ou não importe.
30. Corte advérbios ou use um verbo mais forte. Dê o número.
31. Use a palavra simples: "usar", não "utilizar" ou "alavancar".
32. Sem metáfora, aforismo, código personificado ou verbo figurado onde existe uma expressão literal.
33. Escreva frases inteiras, com os artigos e os verbos. Escreva por extenso as setas e as abreviações.

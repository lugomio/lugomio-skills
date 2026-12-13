---
name: ketchup
description: "Atualize o usuário sobre o que mudou nesta conversa desde a última mensagem dele, em palavras simples e pequenos visuais. Liste cada item que espera por ele, com o que ele precisa para decidir só pela resposta. Use com /ketchup."
disable-model-invocation: true
---

# Ketchup

Atualize o usuário sobre o que mudou nesta conversa desde a última mensagem que ele escreveu antes de `/ketchup`, e ajude-o a entender cada mudança, não só em que pé ela está. Depois exponha cada decisão que espera por ele, para que ele a tome só pela sua resposta. Notificações e resultados de subagentes não são mensagens dele. Presuma que o usuário se lembra da última mensagem dele e de nada depois dela.

Use a voz de [`/bro`](../bro/SKILL.md), não a tarefa dela: palavras simples, frases curtas, sem jargão, como uma pessoa atualizando outra. Diga o que mudou para o usuário, não como você fez. Diga "os testes passam", não "o CI está verde". Deixe de fora hashes, caminhos de arquivo, comandos, números de build e contagens de testes, a menos que o usuário precise de um deles para agir. Chame cada PR, branch ou agente por um nome que o usuário reconheceria, não por um rótulo que você inventou. Se um fato precisa de contexto para fazer sentido, dê o contexto ou deixe o fato de fora.

## Reúna o que mudou

Mantenha este turno só de leitura. Faça visuais só com o que você já tem: não mude código, não inicie um app nem um job, e não publique nada. Colete o seu próprio trabalho desde aquela mensagem, os relatórios de subagentes e as mensagens de qualquer outra pessoa nesta conversa. Cheque o estado atual de cada PR, execução de CI ou agente em que esta conversa tocou. Confira cada número que você vai mostrar contra os fatos de onde ele vem, e diga quando corrigir um.

Um item de ação é uma decisão ou um passo que só o usuário pode tomar, como uma escolha de produto, uma aprovação, uma ação irreversível ou um acesso que falta a você. Inclua todo item que ainda espera pelo usuário, mesmo um levantado antes da última mensagem dele. Trabalho que você ainda pode fazer sozinho não é um item de ação. Nunca invente uma decisão para preencher a resposta. Um passo que o usuário não pediu e de que o trabalho não precisa não é um item de ação, a menos que seja irreversível e esteja esperando pelo usuário: dê a ele uma linha e nenhum visual.

Uma decisão pode cobrir muitos itens, como cada PR de um conjunto que aguarda merge. Para cada item, colete o link dele, o que ele muda para os usuários, a evidência por trás da sua escolha, o risco dele e a sua escolha. Escreva "desconhecido" para um fato de que a decisão precisa e que você não sabe. Deixe de fora um link que você não tem.

## Escreva a resposta

Gaste palavras nas decisões, não na história. Mantenha o que aconteceu abaixo de 100 palavras, sem contar imagens, e mais curto quando menos aconteceu. Deixe de fora o trabalho que não mudou nada para o usuário. Dê a cada item cerca de 30 palavras. A resposta cresce com o número de itens: dois itens precisam de bem menos de 150 palavras ao todo, sem contar imagens, e trinta precisam de muito mais. Nunca corte itens nem os encolha para ficar abaixo de uma contagem de palavras: nada de contagem no lugar de uma lista, e nada de link no lugar de um item. Um link pode acrescentar profundidade, mas a resposta sozinha precisa bastar para decidir.

Abra com uma frase curta que nomeia o que espera pelo usuário, ou diz que nada espera. Os itens de ação dão o detalhe. Se nada aconteceu e nada espera pelo usuário, diga isso e pare.

Depois mostre o que aconteceu, imagens primeiro. Incorpore no texto as capturas de tela e os vídeos que o trabalho produziu, depois qualquer diagrama que explique uma mudança. Depois resuma em um marcador curto por coisa que o usuário pediu: o que resultou dela, e se está pronta, ainda rodando, falhou ou não foi checada. Escreva cada linha do jeito que você a diria em voz alta: "A busca estava lenta por causa de um índice faltando", não "Revisão da busca: pronta" nem "Busca lenta: índice faltando". Nomeie todo bug encontrado e corrigido pelo caminho. Cada linha precisa continuar verdadeira quando lida sozinha. Nunca marque como pronto algo que ainda espera pelo usuário, e deixe de fora tudo o que os itens de ação dizem. Abaixo do resumo, dê no máximo três linhas curtas que mudem o que o usuário sabe ou precisa fazer. Depois nomeie em uma linha qualquer trabalho restante que você pode fazer sozinho.

Depois liste os itens de ação. Faça a pergunta da decisão que é do usuário, como fazer merge, aprovar ou escolher, e dê a sua escolha. Um passo que você daria primeiro vai na sua escolha. O mesmo vale para tudo o que precisa acontecer primeiro, e para tudo o que não pode ser desfeito. Dê o número ou o link de cada PR, issue ou agente de que uma decisão trata, também em uma decisão entre opções.

Ajuste a forma à decisão. Uma decisão sobre um item é um marcador: a decisão, a sua escolha, o que ela muda para os usuários, a evidência por trás da sua escolha e o risco dela, com o item nomeado uma vez. Quando itens compartilham uma decisão, escreva a decisão e a sua escolha uma vez, depois dê a cada item o próprio marcador, o mais arriscado primeiro: o link e o nome dele, o que ele muda para os usuários, a evidência por trás da sua escolha e o risco dele. Nomeie a escolha de um item só onde ela difere da escolha da decisão. Dê o risco de cada item mesmo quando for baixo, como "Risco baixo: só as cores mudam." Diga o que a espera custa só quando for mais que um atraso, como um prazo ou dados perdidos.

Para uma decisão entre opções, dê toda opção que o trabalho pesou, cada uma com o que ela dá ao usuário e o que custa, e o estado atual quando houver um. Esses custos são o risco da decisão, então não adicione uma linha de risco separada. Quando as capturas de tela acima mostrarem as opções, escreva o ganho e o custo de cada opção abaixo da captura dela.

## Visuais

Um visual é uma imagem: uma captura de tela, um vídeo, um diagrama Mermaid, um gráfico ou diagrama de `/visualize`, ou uma imagem gerada. Uma tabela Markdown não é um visual, mesmo com colunas de antes e depois.

Quando algo for mais fácil de captar como imagem do que como frases, desenhe: como um design ou sistema funciona, uma pilha de PRs ou cadeia de dependências com o estado de cada PR, o antes e depois de uma correção, ou opções lado a lado. Nunca desenhe uma lista de status, uma lista de itens de ação ou caixas sem nada que as conecte. Nunca dê um fato duas vezes, no texto ou entre visuais.

Mantenha cada visual pequeno o bastante para ser lido de relance: no máximo seis caixas, com no máximo oito palavras em cada. Escreva os rótulos como palavras simples que uma pessoa diria, não como etiquetas do tipo "Testes: passam". Um fato que precisa de uma frase pertence ao texto, ou a lugar nenhum.

Incorpore capturas de tela e vídeos no texto quando a mudança for visível, não só como links. Se uma mudança visível não tiver nenhum, marque a linha de resumo dela com "Ainda sem captura de tela," e diga ali o que mudou na tela. Desenhe diagramas e gráficos a partir de fatos que você tem: um diagrama Mermaid para como as coisas se conectam e um gráfico de `/visualize` para números. Nunca invente um número, e nunca desenhe nem gere a imagem de uma tela que você não capturou. Aponte por link só para artefatos que existem.

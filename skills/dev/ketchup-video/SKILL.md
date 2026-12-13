---
name: ketchup-video
description: "Atualize o usuário como em /ketchup, com um vídeo curto e legendado de slides sobre o que aconteceu e as decisões pendentes em texto abaixo dele. Use com /ketchup-video."
disable-model-invocation: true
---

# Ketchup video

Siga [`/ketchup`](../ketchup/SKILL.md), mas mostre o que aconteceu em um vídeo curto e legendado, em vez do resumo e dos visuais dela. A janela começa na última mensagem que o usuário escreveu antes de `/ketchup-video`, não antes de algum `/ketchup` anterior. Escrever e renderizar o vídeo, fora do repositório, é a única exceção à regra de só leitura dela. A resposta é a frase de abertura da ketchup, o vídeo incorporado, uma linha nomeando qualquer trabalho restante que você pode fazer sozinho, e os itens de ação. Quando o vídeo mostrar as opções de uma decisão, chame cada opção pelo nome que o vídeo dá a ela. Se a renderização falhar, diga isso em uma linha e dê só as decisões.

## Slides

Use as capturas de tela, as gravações, os diffs e os dados que o trabalho produziu, não a prosa da conversa sobre eles. Antes de desenhar, escreva a única frase com que o usuário deve sair e uma linha por slide. Descarte todo slide que não muda o que o usuário sabe. Use no máximo 10 slides, e menos é melhor. Nenhuma dessas duas notas vai na resposta.

Cada slide faz um ponto. Construa os slides sobre uma única imagem e mude-a de slide para slide, em vez de cortar para uma não relacionada. Uma cor ou uma forma significa a mesma coisa em todo slide. Mostre o trabalho em imagens, como o funcionamento de um sistema, uma pilha de PRs com o estado de cada PR, o antes e depois de uma correção, ou opções lado a lado. Aponte o que mudou com setas, destaques e movimento. Um slide nunca é uma lista de marcadores, uma lista de status, uma tabela ou caixas sem nada que as conecte.

Mantenha o texto no mínimo. Ponha cada rótulo na coisa que ele nomeia, em palavras simples que uma pessoa diria, não em etiquetas como "Testes: passam". Nunca legende o que uma imagem mostra, e nunca dê um fato duas vezes, entre slides ou no texto abaixo deles.

Mostre o que resultou de cada coisa que o usuário pediu, e se está pronta, ainda rodando, falhou ou não foi checada. Nunca mostre como pronto algo que ainda espera pelo usuário. Mostre todo bug encontrado e corrigido pelo caminho. Se uma mudança visível não tiver captura de tela, diga isso no slide dela e nomeie o que mudou na tela. Desenhe só a partir de fatos que você tem. Nunca invente um número, e nunca desenhe uma tela que você não capturou.

## Legendas

Dê a cada slide uma linha curta de legenda, de cerca de dez palavras, que diga o ponto dele do jeito que você diria ao usuário, só a partir do que aquele slide mostra. Diga o que a imagem significa em vez de ler os rótulos dela. Ponha a legenda em uma faixa abaixo do slide, da mesma altura em todo slide e vazia exceto pela legenda, para que ela nunca cubra o slide. Faça-a pequena, mas legível quando o vídeo toca no tamanho da conversa.

## Renderização

Renderize um vídeo mudo em paisagem, como um mp4, com movimento entre os slides. Todo quadro é o próprio slide, de borda a borda, acima da faixa de legenda dele. Faça os quadros a partir dos slides, nunca gravando uma tela, e grave cada legenda nos quadros do slide dela, para que fique na tela durante toda a permanência do slide. A permanência é o tempo em que um slide está inteiro na tela, sem contar o movimento de entrada ou de saída. Mantenha cada slide tempo suficiente para ler as palavras que ele acrescenta, pelo menos um segundo para cada três palavras. Um slide acrescenta a legenda dele e cada palavra que não estava no slide anterior, incluindo um rótulo que ele muda. O primeiro slide acrescenta todas as palavras dele. As palavras dentro de uma captura de tela não contam.

Antes de incorporar o vídeo, cheque o arquivo renderizado. Olhe um quadro de cada slide no tamanho da conversa, e cheque se a legenda dele é legível e não cobre nada. Meça cada permanência casando os quadros do arquivo com o slide, não com um detector de quadro parado, que conta as pontas fracas de um fade como paradas. Conte as palavras que cada slide acrescenta contra a permanência medida dele. Conserte todo slide que você não consegue ler nesse tempo, renderize de novo e cheque de novo.

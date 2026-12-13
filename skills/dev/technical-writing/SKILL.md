---
name: technical-writing
description: "Padrão de escrita técnica em camadas: estrutura Diátaxis, frases no estilo de desenvolvedor do Google, regras de instrução do STE, sintaxe do Global English. Use com /technical-writing ou ao escrever ou revisar documentação, RFCs, readmes, descrições de PR ou mensagens de commit."
disable-model-invocation: true
---

# Technical writing

Escreva para que um engenheiro cansado entenda na primeira leitura.

- Corte toda palavra que não trabalha.
- Use a palavra curta e cotidiana: "usar", não "utilizar".
- Quando uma regra piorar uma frase, conserte a frase de outro jeito ou deixe-a como está.
- Escreva o nome real do símbolo, arquivo, flag ou comando, não um sinônimo nem uma descrição dele.
- Não invente jargão. Use as palavras que um desenvolvedor diria em voz alta. Diga o que um padrão com nome significa na primeira vez.

## Varie o ritmo

- Misture os tamanhos das frases. Divida a frase que carrega dois pensamentos. Mantenha a frase longa que carrega um.
- Tenha uma opinião na explicação. Mantenha a referência seca.
- Seja específico. Não "mudanças de esquema podem causar problemas", mas "renomear uma coluna quebra o build".

## Escolha o modo primeiro (Diátaxis)

Um documento, um modo. Não misture modos. Divida e ligue por link.

- **Tutorial: aprender fazendo.** Diga o que o aprendiz vai construir. Todo passo produz um resultado visível, e você diz o que ele deve ver. A explicação ganha uma oração e um link.
- **Guia prático: passos até um objetivo.** Resolva o problema do leitor. Presuma competência. Só ação. Permita bifurcações. Dê ao guia o nome da tarefa.
- **Referência: fatos para consulta.** Só descreva. Seja seco, completo e seguro. Espelhe a estrutura da coisa descrita.
- **Explicação: entendimento e porquê.** Um tópico delimitado. Dê contexto: decisões de design, histórico, restrições, alternativas. Opinião é permitida aqui e em nenhum outro lugar.

## Escreva as frases para o leitor (estilo de desenvolvedor do Google)

- Fale com o leitor como "você", no presente.
- Diga quem faz o quê. A passiva só é aceitável quando o agente é desconhecido ou não vem ao caso.
- Escreva as instruções como comandos. Ponha a condição antes da instrução e o caso comum primeiro.
- Sem palavras da moda, sem linguagem figurada, sem "por favor", e nunca "simplesmente", "fácil" ou "rapidamente" em um procedimento.
- Não anuncie o que vai dizer, e não comece frases consecutivas com a mesma expressão.
- Faça links com palavras que dizem para onde o link vai.
- Os títulos carregam o ponto, com maiúscula só na primeira palavra. Um h1 por página, sem pular níveis.
- Listas numeradas para sequências, marcadores para todo o resto. Introduza uma lista com uma frase completa. Mantenha os itens paralelos.
- Código vai em fonte de código. Elementos de UI vão em negrito. Corte "etc.".

## Faça as afirmações chegarem uma por vez (regras do STE)

- Uma instrução por frase. Um pensamento por frase em todo o resto.
- Divida instruções com mais de cerca de 20 palavras e outras frases com mais de cerca de 25.
- Ponha o aviso ou a condição antes do passo que ele protege.
- Mantenha os artigos.
- Dê a cada palavra um só sentido, e escolha uma palavra por ação.
- Escreva os procedimentos como comandos diretos, nunca como narração e nunca na passiva.
- Evite gerúndios onde puder.

## Não deixe nenhuma frase aberta a duas leituras (Global English)

- Mantenha palavras como "só" e "não" ao lado da palavra que elas modificam.
- Quebre as cadeias longas de substantivos.
- Faça todo "ele", "eles" e "isso" apontar para uma coisa óbvia. Nunca use "isso" ou "o que" para apontar para uma oração inteira.
- Não omita verbos nem as palavras pequenas que mostram a estrutura, como "que".
- Repita o artigo em uma série quando isso evitar uma leitura errada. Diga quais partes o "e" ou o "ou" liga.
- Use pontos, não ponto e vírgula nem travessões. Sem barras, e sem "(s)". Faça do texto entre parênteses uma unidade gramatical completa.
- Chame cada coisa por um nome, em todo lugar.
- Dispense expressões idiomáticas, coloquialismos, abreviações latinas e metáforas.

## Voz e particularidades do repositório

- Aplique a skill **unslop** a todo documento em que esta skill tocar. Aquela skill é dona do catálogo de padrões de enrolação: vocabulário de IA, enchimento, ressalvas, sinais de formatação.
- Descrições de PR e mensagens de commit também são escrita. Toda camada, exceto a Diátaxis, vale para elas. O corpo de um PR é um resumo que um revisor consegue ler em menos de um minuto. Não cole logs de swarm, listas de SHA ou tabelas de métricas. Aponte para eles por link.
- Textos de UI de produto não são documentação. Para eles, use as diretrizes de texto do seu produto.
- Indente os trechos de código com tabs. Escreva caminhos reais. Faça toda afirmação de contagem ou de árvore ser verdadeira no commit que a introduz, e inclua o comando que a gera de novo.

---
name: write-docs
description: "Padrão de escrita técnica em camadas: estrutura Diátaxis, frases no estilo de desenvolvedor do Google, regras de instrução do STE, sintaxe do Global English. Use com /write-docs ou quando for escrever ou revisar documentação, RFCs, readmes, descrições de PR ou mensagens de commit."
disable-model-invocation: true
---

# Write docs

Escreva para que um engenheiro cansado entenda na primeira leitura.

- Corte toda palavra que não está fazendo nada.
- Use a palavra curta e do dia a dia: "usar", não "utilizar".
- Se uma regra piorar uma frase, conserte a frase de outro jeito ou deixe a frase como está.
- Escreva o nome real do símbolo, do arquivo, da flag ou do comando. Não use um sinônimo nem uma descrição no lugar do nome.
- Não invente jargão. Use as palavras que um desenvolvedor diria em voz alta. Na primeira vez que um padrão com nome aparecer, diga o que ele significa.

## Varie o ritmo

- Misture frases de tamanhos diferentes. Divida a frase que carrega dois pensamentos. Mantenha a frase longa que carrega um só.
- Em texto de explicação, tenha uma opinião. Em texto de referência, seja seco.
- Seja específico. Não escreva "mudanças de esquema podem causar problemas". Escreva "renomear uma coluna quebra o build".

## Escolha o modo primeiro (Diátaxis)

Um documento, um modo. Não misture modos. Se precisar de dois, divida em dois documentos e ligue um ao outro por link.

- **Tutorial: aprender fazendo.** Diga o que o aprendiz vai construir. Todo passo produz um resultado visível, e você diz o que ele deve ver. A explicação ganha uma oração e um link.
- **Guia prático: passos até um objetivo.** Resolva o problema do leitor. Presuma que ele é competente. Só ação. Bifurcações são permitidas. Dê ao guia o nome da tarefa.
- **Referência: fatos para consulta.** Só descreva. Seja seco, completo e seguro. Siga a mesma estrutura da coisa que você descreve.
- **Explicação: entendimento e porquê.** Um tópico bem delimitado. Dê contexto: decisões de design, histórico, restrições, alternativas. Opinião é permitida aqui e em nenhum outro lugar.

## Escreva as frases para o leitor (estilo de desenvolvedor do Google)

- Fale com o leitor como "você", no presente.
- Diga quem faz o quê. A voz passiva só é aceitável quando o agente é desconhecido ou não vem ao caso.
- Escreva as instruções como comandos. Ponha a condição antes da instrução, e o caso comum primeiro.
- Sem palavras da moda, sem linguagem figurada, sem "por favor". Em um procedimento, nunca use "simplesmente", "fácil" ou "rapidamente".
- Não anuncie o que você vai dizer. Não comece frases seguidas com a mesma expressão.
- No texto de um link, use palavras que dizem para onde o link leva.
- O título já diz o ponto, com maiúscula só na primeira palavra. Um h1 por página, sem pular níveis.
- Use lista numerada para sequências e marcadores para todo o resto. Introduza uma lista com uma frase completa. Mantenha os itens paralelos.
- Código vai em fonte de código. Elementos de UI vão em negrito. Corte "etc.".

## Faça as afirmações chegarem uma por vez (regras do STE)

- Uma instrução por frase. No resto do texto, um pensamento por frase.
- Divida instruções com mais de cerca de 20 palavras. Divida as outras frases com mais de cerca de 25.
- Ponha o aviso ou a condição antes do passo que ele protege.
- Mantenha os artigos.
- Dê a cada palavra um sentido só, e escolha uma palavra só para cada ação.
- Escreva os procedimentos como comandos diretos. Nunca como narração e nunca na voz passiva.
- Evite gerúndios onde der.

## Não deixe nenhuma frase aberta a duas leituras (Global English)

- Deixe palavras como "só" e "não" ao lado da palavra que elas modificam.
- Quebre as cadeias longas de substantivos.
- Todo "ele", "eles" e "isso" precisa apontar para uma coisa óbvia. Nunca use "isso" ou "o que" para apontar para uma oração inteira.
- Não omita verbos nem as palavras pequenas que mostram a estrutura, como "que".
- Em uma série, repita o artigo quando isso evitar uma leitura errada. Deixe claro quais partes o "e" ou o "ou" liga.
- Use pontos, não ponto e vírgula nem travessões. Sem barras, e sem "(s)". O texto entre parênteses deve ser uma unidade gramatical completa.
- Chame cada coisa por um nome só, em todo lugar.
- Não use expressões idiomáticas, coloquialismos, abreviações latinas nem metáforas.

## Voz e particularidades do repositório

- Aplique a skill **unslop** a todo documento em que esta skill mexer. A unslop é a dona do catálogo de padrões de enrolação: vocabulário de IA, enchimento, ressalvas, sinais de formatação.
- Descrições de PR e mensagens de commit também são escrita. Todas as camadas valem para elas, menos a Diátaxis. O corpo de um PR é um resumo que um revisor consegue ler em menos de um minuto. Não cole logs de swarm, listas de SHA ou tabelas de métricas. Aponte para eles por link.
- Texto de UI de produto não é documentação. Para esse texto, use as diretrizes de texto do seu produto.
- Indente os trechos de código com tabs. Escreva caminhos reais. Toda afirmação de contagem ou de árvore precisa ser verdadeira no commit que a introduz. Inclua o comando que gera essa afirmação de novo.

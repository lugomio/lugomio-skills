---
name: writing-for-agents
description: "Escreve documentos que um agente vai ler. Use ao criar ou editar uma skill, um playbook, um AGENTS.md ou CLAUDE.md, ou ao escrever o briefing de um subagente."
---

# Writing for agents

Use esta referência para escrever qualquer documento que um agente lê: uma skill, um `AGENTS.md` ou `CLAUDE.md`, um briefing. Um bom documento faz o agente seguir o mesmo processo toda vez.

Se o documento for uma skill, leia também `references/skill-mechanics.md`.

## Ponteiros de contexto

Um **ponteiro de contexto** é uma linha que fica sempre carregada. Ela aponta para um material que está fora do contexto e diz quando buscar esse material. A descrição de uma skill é um ponteiro. Uma linha do `AGENTS.md` que cita um arquivo também é.

- É o texto do ponteiro que faz o agente buscar o material. Se o agente não busca um material obrigatório, melhore o ponteiro. Só copie o material para dentro do arquivo se isso não resolver.
- O ponteiro diz o que é o material e lista os **ramos**. Um ramo é um caso em que o agente precisa do material.
- Comece o ponteiro pela palavra-guia.
- Escreva um gatilho para cada ramo. Dois sinônimos contam como um ramo só.
- Não repita no ponteiro o que o corpo do documento já diz.

## As duas cargas

Todo documento novo tem um custo. Ele cai em uma destas duas cargas:

- **Carga de contexto.** Tudo o que fica sempre carregado gasta tokens e atenção em todo turno.
- **Carga cognitiva.** Um material sem ponteiro só é usado se a pessoa lembrar que ele existe.

Um material que fica atrás de um ponteiro custa só a linha do ponteiro.

## Hierarquia de informação

Um documento tem dois tipos de conteúdo. O **passo** é uma ação que o agente faz, em ordem. A **referência** é o que ele consulta quando precisa. Cada pedaço fica em um destes três níveis:

1. Passo, dentro do arquivo.
2. Referência, dentro do arquivo. Uma lista de regras do mesmo nível é um bom formato.
3. Referência em outro arquivo, atrás de um ponteiro.

- **Divulgação progressiva.** Deixe no arquivo o que todo ramo usa. Leve para outro arquivo o que só alguns ramos usam. Com referência demais no arquivo, o agente perde os passos de vista.
- **Agrupamento.** Deixe a definição, as regras e as ressalvas de um conceito debaixo do mesmo título.
- **Inchaço.** Um documento longo demais espalha a atenção do agente, mesmo que toda linha seja útil. Leve a referência para outro arquivo, ou divida o documento por ramo ou por sequência.

## Passos e critérios de conclusão

Termine todo passo com um **critério de conclusão**. Um bom critério é fácil de conferir e cobre o trabalho inteiro.

- **Clareza.** Um critério vago, como "até entender", causa **conclusão prematura**: o agente encerra o passo cedo para chegar aos próximos. Primeiro melhore o critério. Se o critério não tem como ficar claro e você vê o agente com pressa, esconda os próximos passos. Só dá para esconder com uma fronteira real de contexto: outra sessão ou um subagente.
- **Exigência.** O critério define quanto trabalho o agente faz. "Todo modelo modificado foi conferido" faz o agente procurar todos. "Produza uma lista de mudanças" aceita qualquer lista. A referência também aceita um critério, como "toda regra foi aplicada".

## Quando dividir

- **Por sequência.** Divida uma sequência de passos quando os próximos passos fazem o agente apressar o passo atual. Pelo mesmo motivo, tome cuidado ao juntar duas sequências.
- **Por chamada.** Vale só para skills. Veja `references/skill-mechanics.md`.

## Palavras-guia

Uma **palavra-guia** é uma palavra curta, que o modelo já conhece, para um comportamento inteiro. Exemplos: _lição_, _névoa de guerra_. Use sempre a mesma palavra, sem trocar por uma frase.

- Prefira uma palavra que já existe. Uma palavra inventada precisa de definição.
- No corpo do documento, a palavra-guia faz o agente repetir o mesmo comportamento. No ponteiro, ela faz o agente buscar o material. Para isso, ela precisa ser a mesma palavra que o usuário usa nos pedidos e que aparece no código.
- Quando uma ideia aparece escrita por extenso em vários lugares, troque por uma palavra. "Rápido, determinístico e de baixo custo" vira _enxuto_. "Um loop em que você confia" vira _vermelho_: o loop fica vermelho no bug ou não fica.
- **Negação.** Uma proibição coloca no contexto justamente o comportamento que você quer evitar. Diga o que fazer: "escreva comentários de uma linha". Use uma proibição só quando não houver como dizer a regra de outro jeito, e diga junto o que fazer no lugar.

## Poda

- **Fonte única da verdade.** Escreva cada regra em um lugar só.
- **Cache.** Não repita o que o agente descobre olhando o projeto: os scripts, a configuração, a estrutura de pastas, a saída de `--help`. Escreva o que ele não descobre sozinho: a convenção que ninguém anotou, o motivo de uma escolha, a armadilha.
- **Relevância.** Apague a linha que não ajuda na tarefa e a linha que ficou desatualizada. Sem essa limpeza, o documento acumula **sedimento**.
- **Instruções vazias.** Apague a frase que o modelo já segue sem ela. Na dúvida, rode o documento sem a frase e compare. Apague a frase inteira, não só algumas palavras. Uma palavra-guia fraca também é uma instrução vazia: troque _seja cuidadoso_ por _implacável_.

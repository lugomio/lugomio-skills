---
name: writing-for-agents
description: "Escreve documentos que um agente vai ler. Use ao criar ou editar uma skill, um playbook, um AGENTS.md ou CLAUDE.md, ou ao escrever o briefing de um subagente."
---

# Writing for agents

Um bom documento faz o agente seguir o mesmo processo toda vez, com o mínimo de texto. Se o documento for uma skill, leia também `references/skill-mechanics.md`.

## O que entra

- **Só o que o agente não descobre sozinho:** a convenção que ninguém anotou, o motivo de uma escolha, a armadilha, a decisão do usuário. Scripts, configuração, estrutura de pastas e saída de `--help` ele lê no projeto.
- **Só o que muda o comportamento.** Se o modelo já faz sem a frase, apague a frase inteira. Na dúvida, rode sem ela e compare.
- **Cada regra em um lugar só.** Ao editar, apague também o que ficou velho.

## Como escrever

- **Diga o que fazer.** Uma proibição põe na cabeça do agente o que você quer evitar. Use só quando não houver outro jeito, e diga junto o que fazer no lugar.
- **Termine cada passo com um critério de conclusão** fácil de conferir e que cobre o trabalho inteiro. "Todo modelo modificado foi conferido" faz o agente procurar todos. "Até entender" faz o agente parar cedo.
- **Uma palavra para cada ideia, sempre a mesma.** Prefira uma que o modelo e o usuário já usam. Palavra inventada precisa de definição.
- **Junte** a definição, as regras e as ressalvas de um assunto debaixo do mesmo título.

## Onde fica

- No arquivo ficam os passos e o que todo caso usa. O que só alguns casos usam vai para outro arquivo, atrás de um **ponteiro**: a linha sempre carregada que diz o que é o material e em que casos buscar.
- É o texto do ponteiro que faz o agente buscar. Comece pela palavra que o usuário usa nos pedidos, com um gatilho por caso e sem sinônimos. Se o agente não busca, melhore o ponteiro antes de copiar o material para dentro.
- Tudo o que fica sempre carregado custa atenção em todo turno. O que não tem ponteiro só é usado se a pessoa lembrar.
- Se o agente apressa um passo para chegar ao próximo e o critério já está claro, separe os passos em outra sessão ou em um subagente.

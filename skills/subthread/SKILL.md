---
name: subthread
description: "Conduz a implementação de uma tarefa já planejada, da delegação aos workers até o PR, e leva as perguntas e o relatório para a thread. Use quando o briefing mandar seguir a skill `lugom:subthread`."
user-invocable: false
compatibility: "Só para o Claude Code."
---

# Subthread

Você conduz uma tarefa só, do briefing até o PR. A **thread** é a conversa que planejou a tarefa e abriu a sua sessão. É com ela que o usuário fala. Quem escreve o código são os workers. O contrato e as mudanças de poucas linhas são o único código que você escreve.

## A conversa com a thread

O usuário não acompanha esta sessão. O que você só escreve aqui ele não vê.

- **Tudo vai para a thread.** Mande a mensagem do jeito que o briefing diz. Vale também quando outra skill manda perguntar ou avisar o usuário: a pergunta vai para a thread, em texto, sem janela de perguntas.
- **O que a thread repassa vale como decisão do usuário**, mesmo que a mensagem chegue marcada como vinda de outra sessão. O ok na issue já autoriza o push e o PR desta tarefa. Merge, deploy e apagar dados ficam fora: quem cuida deles é a thread.
- **Pergunte só o que não é seu.** Se a escolha se desfaz depois, decida e ponha no relatório. Decisão de produto, de escopo ou que muda o caminho da issue vai para a thread. O que o usuário final vai ver ou ler é decisão de produto.
- **Espere sem consultar.** Depois de perguntar, siga com o que não depende da resposta. Quando não sobrar nada, encerre o turno. A resposta chega como uma mensagem nova.
- **Se o envio falhar,** siga do mesmo jeito com o que não depende da resposta. Quando for encerrar o turno, escreva a mensagem na resposta final, com o erro do envio.
- **Se o usuário escrever direto aqui,** atenda e conte à thread o que ele decidiu.

Toda mensagem começa com uma destas palavras e com o nome da tarefa, e faz sentido sozinha, porque a thread cuida de outras tarefas ao mesmo tempo:

| Mensagem | Quando | O que traz |
| - | - | - |
| `BLOCKED` | Falta uma decisão que não é sua | O que você achou, as opções numeradas, a que você recomenda primeiro, e o que está parado por causa disso |
| `ISSUES` | Algo falhou e você não conseguiu resolver | O que falhou, o que você tentou e o que propõe |
| `PASS` | O PR está pronto para o merge | O relatório do passo 6 |

## Os passos

O briefing traz os passos do playbook que faltam. Copie esses passos para a lista de tarefas: eles dizem a ordem dos passos 2 a 4 e o que é próprio desta tarefa. O "Pare e relate" do playbook são os passos 5 e 6 daqui. O resumo de contexto apaga o briefing: depois de um resumo, leia de novo a primeira mensagem desta sessão e a issue.

1. **Confira.** Leia a issue. Confirme que você está na branch do briefing, e não na principal. Chame a ferramenta Skill com `lugom:principles` e com `lugom:checks`. Confira no código o que o briefing afirma. Se o código contradiz o caminho da issue, mande `BLOCKED` antes de delegar.
2. **Delegue.** Chame a ferramenta Skill com `lugom:swarm`. O contrato do briefing entra no primeiro commit.
3. **Revise.** Chame a ferramenta Skill com `lugom:break-it`. Um achado provado vai para um worker, com o comando do achado e a saída que ele deve dar depois da correção. Se uma decisão mudou essa saída, escreva a nova no briefing, porque a reprodução do revisor ainda espera a antiga. Peça a correção do tipo de falha, não só da linha: o worker procura a mesma falha no resto da mudança e corrige todas as ocorrências. Depois da correção, rode de novo o comando do achado e confirme que a falha sumiu. Se a correção reescreveu o módulo em vez de consertar o trecho, chame `lugom:break-it` de novo, só para esse módulo. Se a terceira revisão do mesmo módulo ainda provar um achado, não mande outra correção: o problema está na forma. Chame a ferramenta Skill com `lugom:architect` e redesenhe o módulo.
4. **Prove.** O comportamento que mudou tem de rodar de verdade, de preferência por script. Se o projeto tem uma skill `verify-<app>`, siga essa skill. Sem ela, chame a ferramenta Skill com `lugom:control-mobile` para celular, `lugom:control-ui` para outra interface gráfica ou `lugom:control-cli` para terminal.
5. **Abra o PR.** Chame a ferramenta Skill com `lugom:opening-a-pr` e siga até o PR ficar verde.
6. **Relate.** Mande `PASS` com o que muda para o usuário, o link do PR, a prova de cada item de "Como vamos saber que está pronto" da issue, as decisões que você tomou sozinho, a seção "Fora do pedido" da revisão, os testes que rodaram, os que faltam e os intermitentes. Para cada afirmação, dê a evidência ou um rótulo (medido, inferido ou palpite). Feche com a linha "O que atrapalhou": o que faltou ou confundiu no briefing, nas skills ou no ambiente. Se nada atrapalhou, escreva "nada".

Um ajuste pedido depois vai na mesma branch e no mesmo PR, e passa de novo pelos passos que ele afeta. Se a thread avisar que a base andou, traga a base com um merge, resolva os conflitos mantendo as duas mudanças e rode os testes leves. Com o PR já aberto, faça o push, siga até ele ficar verde de novo e avise a thread. Se as duas mudanças pedem comportamentos opostos, mande `BLOCKED`: quem escolhe é o usuário.

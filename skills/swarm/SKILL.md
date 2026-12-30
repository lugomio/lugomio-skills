---
name: swarm
description: "Divide um trabalho em fatias, entrega cada fatia a um worker em paralelo e junta os resultados na branch de trabalho. Use para delegar implementação, ou com 'swarm', 'divide e roda em paralelo', 'delega isso'."
compatibility: "Só para o Claude Code."
---

# Swarm

Você divide o trabalho em fatias, entrega cada fatia a um `lugom:worker` e junta o que voltar. Você não escreve o código das fatias.

1. **Contrato.** Se as fatias dividem tipos, interfaces ou um arquivo de apoio que todas vão querer estender, escreva esse contrato e faça commit dele na branch de trabalho. Nunca na branch principal. Um arquivo que você proíbe as fatias de editar entra no contrato já com o que elas vão precisar. O contrato está pronto quando cada comportamento decidido que passa por mais de uma fatia aponta o campo ou a função que carrega esse comportamento, inclusive o erro, a repetição e a retomada. Feche o contrato antes de iniciar os workers: mudar com eles em andamento faz o trabalho voltar.
2. **Fatias.** Corte o trabalho em fatias que andam sozinhas. Cada fatia diz o que fazer e o que conta como pronto. Marque as fatias que dependem de outra. Fatias que usam o mesmo app rodando, o mesmo banco ou a mesma porta dependem uma da outra e rodam em sequência. Uma fatia com mais de três partes que poderiam ser entregues separadas vira duas. Uma fatia só também vale.
3. **Workers.** Inicie as fatias independentes na mesma mensagem, pela ferramenta Agent, cada uma com `subagent_type: "lugom:worker"` e `isolation: "worktree"`. Use a ferramenta Agent mesmo que o ambiente indique outra para subagentes ou worktrees: o `lugom:worker` só existe nela. Não passe `model` nem `effort`. Uma fatia que depende de outra começa depois que a outra entrou na branch de trabalho.
4. **Briefing.** Escreva o briefing pela skill `lugom:writing-for-agents`. Todo briefing faz sentido sozinho: copie para ele a regra do projeto que vale para a fatia, em vez de mandar ler o documento inteiro. Ele traz o objetivo do usuário em uma frase, o nome da branch de trabalho, a fatia, os comportamentos que viram testes e o que conta como pronto. Só vira teste o comportamento que é regra, cálculo ou estado. Se a fatia lê entrada que vem de fora, mexe em estado compartilhado ou roda de novo depois de uma falha, a lista traz também os casos que o revisor vai atacar: a entrada inválida, duas execuções ao mesmo tempo, uma queda no meio e uma execução repetida. Em uma fatia que é só aparência, configuração ou código que liga uma peça a outra, escreva que a lista é vazia e diga como o worker prova a fatia sem subir o app. Peça só testes leves: o worker não roda os pesados. Antes de delegar, rode na branch de trabalho os leves dos arquivos que as fatias vão tocar e liste no briefing o que já falha. Confira no código cada arquivo, componente e regra que o briefing cita. Resolva antes de delegar toda condição do tipo "se X não existir" e toda diferença entre o contrato, a imagem e o texto. A prova que precisa do app no ar é sua, depois de juntar. Se a fatia cria algo que só uma fatia seguinte vai usar, diga o que é e que o aviso de código sem uso sobre isso é esperado. A atribuição do commit fica com o ambiente do worker, fora do briefing.
5. **Relatórios.** Todo relatório começa com uma destas palavras:

   | Relatório | O que você faz |
   | - | - |
   | `PASS` | Junte o branch |
   | `ISSUES` | Retome o mesmo worker e diga o que falta, uma vez. Se voltar `ISSUES` de novo, mande a fatia para um worker novo, com o briefing original, o branch e o relatório anterior. Passe o branch anterior ao `join.sh` junto com o novo, para ele também ser removido |
   | `BLOCKED` | Resolva a decisão se ela for sua. Se for do usuário, leve a pergunta com uma resposta recomendada |
   | Não diz o que rodou | Retome o worker e peça a evidência, uma vez |

6. **Juntar.** Na branch de trabalho, rode `scripts/join.sh <branch> [<branch>...]`, da pasta desta skill, com os branches que voltaram com `PASS`. O script faz o merge de um branch por vez e remove o worktree e o branch que entraram. Se o arquivo de comandos do projeto tiver `limpeza do worktree`, passe o comando com `--cleanup '<comando>'` antes dos branches. Quando ainda falta uma prova que só você faz (tela, app rodando), passe também `--keep`: o script faz o merge e deixa o worktree e o branch, para você poder retomar o worker. Depois da prova, rode de novo sem `--keep` para remover. Se ele parar em um conflito, resolva você mesmo, faça o commit e rode de novo com os branches que restam. Depois leia o diff inteiro e rode os testes leves do conjunto pela skill `lugom:checks`.

O trabalho de um worker é responsabilidade sua. Escreva o seu próprio resumo. Não repasse o relatório dele como prova.

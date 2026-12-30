---
name: break-it
description: "Coloca revisores que não escreveram o código para tentar quebrar uma mudança ou um design, cada um por um ângulo. Só fica o achado que uma execução prova. Use quando uma mudança estiver pronta para revisão, ou com 'revisa isto', 'tenta quebrar', 'revisão adversarial', 'ache pontos cegos'."
compatibility: "Só para o Claude Code."
---

# Break it

Revisores que não escreveram o código tentam quebrar a mudança, cada um por um ângulo. Um achado só fica quando uma execução prova o achado. Relate os achados. Não aplique correções.

## Enquadrar

O escopo é o que o usuário indicar. Se ele não indicar, o escopo é o diff da branch desde a merge base com a branch de base, até a árvore de trabalho.

Escreva a intenção da mudança em uma ou duas frases, a partir da mensagem do usuário, dos commits e das decisões já tomadas na conversa. Se a intenção não estiver clara, pergunte ao usuário.

Se a tarefa tem uma lista de comportamentos decididos, da entrevista ou do briefing, separe essa lista. Ela vai para o revisor do ângulo Comportamento.

## Revisar

Os revisores partem de um commit. Se o escopo tem mudanças sem commit, faça commit delas na branch de trabalho antes, nunca na branch principal. Depois rode `scripts/reviewed.sh mark`, da pasta desta skill: ele guarda o commit que os revisores vão ler. O `scripts/reviewed.sh status <base>` mostra o que mudou depois dele.

Inicie os revisores em uma única mensagem, pela ferramenta Agent. Cada um vai com `subagent_type: "lugom:reviewer"` e `isolation: "worktree"`. Use a ferramenta Agent mesmo que o ambiente indique outra para revisões ou worktrees: o `lugom:reviewer` só existe nela. Não passe `model` nem `effort`.

Cada revisor ataca por um ângulo diferente. Por padrão são dois:

| Ângulo | O que o revisor tenta quebrar |
| - | - |
| Comportamento | O que a mudança promete: os comportamentos da intenção, as entradas inválidas, os limites e os caminhos de erro |
| Estrago | O que já funcionava em volta: os chamadores, os dados que já existem e os fluxos vizinhos que a mudança toca |

Acrescente um terceiro revisor quando a mudança mexe em estado compartilhado, em dados que ficam gravados ou em algo que roda de novo depois de uma falha:

| Ângulo | O que o revisor tenta quebrar |
| - | - |
| Falhas | Duas execuções ao mesmo tempo, uma queda no meio, uma nova tentativa e uma execução repetida |

Se o usuário pedir outro número de revisores, siga o pedido e dê a cada um um ângulo diferente.

O briefing de cada revisor traz o escopo, a intenção, o ângulo dele e o nome da branch de trabalho. O do ângulo Comportamento traz também a lista de comportamentos decididos, com dois pedidos: provar qual comportamento da lista não funciona ou não foi feito, e listar o que a mudança faz e não está na lista. Ele não traz o seu raciocínio nem a sua opinião sobre a mudança.

## Verificar

Verifique cada achado você mesmo: rode de novo o comando do achado, dentro do worktree do revisor que achou. Mantenha um achado quando a saída mostra a falha e a falha quebra a intenção. Descarte o resto. Junte os achados que têm a mesma causa raiz.

Se um revisor montou um aparato que achou o que os testes do projeto não acham, pergunte ao usuário, antes de remover o worktree, se ele vai para o projeto. O que ficar no worktree some.

Depois de verificar, rode `scripts/drop.sh <worktree> [<worktree>...]`, da pasta desta skill, com os worktrees dos revisores. O script remove cada worktree e o branch dele. Se `.claude/rules/lugom-checks.md` tiver `limpeza do worktree`, passe o comando com `--cleanup '<comando>'` antes dos worktrees.

## Saída

- **Intenção**: o que a mudança deveria fazer.
- **Achados**: para cada achado verificado, o comando, a saída do comando, como o achado quebra a intenção e o ângulo que achou. Se a reprodução for um arquivo, inclua o conteúdo dele, porque o worktree do revisor some. Diga "nenhum achado verificado" quando nenhum sobrar.
- **Fora do pedido**: o que a mudança faz e ninguém decidiu, com o arquivo e o trecho. Não é um achado provado. É uma lista para o usuário julgar. Deixe a seção de fora quando não houver lista de comportamentos ou quando nada sobrar.
- **Descartados**: por ângulo, quantos achados foram descartados e o porquê.

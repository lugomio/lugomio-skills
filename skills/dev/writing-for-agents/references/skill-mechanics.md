# Skill mechanics

O que muda quando o documento é uma skill.

## Chamada

| | Chamada pelo modelo | Chamada pelo usuário |
| - | - | - |
| Frontmatter | Sem `disable-model-invocation` | `disable-model-invocation: true` |
| Descrição | Um ponteiro de contexto, com os ramos de gatilho | Um resumo de uma linha, para a pessoa |
| Quem alcança | O agente, outras skills e o usuário | Só o usuário |
| Custo | Carga de contexto permanente | Carga cognitiva |

- Escolha a chamada pelo modelo só quando o agente ou outra skill precisa chamar a skill.
- Uma skill chamada pelo modelo que só tem referência é um bom lugar para a referência que várias skills usam.
- Duas skills chamadas pelo usuário não conseguem chamar uma à outra. Se as duas usam a mesma referência, coloque essa referência em um arquivo comum, fora das skills.

## Divisão por chamada

Crie uma skill separada, chamada pelo modelo, em dois casos: quando ela tem uma palavra-guia própria, que você usa de verdade nos pedidos, ou quando outra skill precisa chamar essa skill. A descrição nova aumenta a carga de contexto.

## Skills de roteador

Quando você tem mais skills chamadas pelo usuário do que consegue lembrar, crie uma **skill de roteador**. É uma skill chamada pelo usuário que lista as outras e diz quando usar cada uma. O roteador só indica as outras skills. Quem chama é o usuário.

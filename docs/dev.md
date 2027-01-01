# Filosofia das skills de dev

Vale para as skills do fluxo de desenvolvimento: a `thread`, a `subthread`, as
skills que elas chamam e as que mantêm o fluxo (`retro`, `create-verification-skill`,
`maintain-verification-skill`).
As outras skills do plugin não seguem este arquivo.

Toda skill, playbook ou princípio de dev respeita as regras abaixo. Se uma mudança contraria
uma delas, pare e pergunte ao usuário antes de escrever.

## Como o trabalho anda

1. **A melhor spec é o código.** Não escrevemos spec, ticket nem documento de plano. O que
   fica registrado é o código, os commits e a descrição do PR. A única exceção é a lista de
   fases do playbook Large change, que guarda só as fases e some no último PR. A issue da
   tarefa não é spec: ela explica o problema, com evidências, e a solução proposta, para o
   usuário revisar antes do código. Nada dela vira arquivo no repositório.
2. **Entrevista primeiro, protótipo depois.** Decisão que é do usuário se resolve com
   perguntas, sempre com uma resposta recomendada. Dúvida que dá para resolver rodando algo
   vira protótipo, não pergunta.
3. **O usuário entra só nos pontos cruciais.** São as decisões da entrevista, o ok na
   issue e o merge. No meio, quem carrega o trabalho é o modelo.
4. **Um roteador na frente.** O fluxo de dev começa em `/lugom:thread`. Toda skill também pode
   ser chamada direto.
5. **O usuário fala só com a thread.** Ela planeja e entrega cada tarefa a uma subthread, uma
   sessão própria que conduz a tarefa até o PR. Pergunta e problema da subthread chegam pela
   thread. Onde o ambiente não abre sessões, a thread conduz a tarefa na própria conversa.

## Quando o usuário é chamado

| Ação | Regra |
| - | - |
| Ler e consultar: código, documentação, web, tickets, PRs, logs | Livre |
| Trabalho local que se desfaz: código, testes, commits em branch de trabalho | Livre |
| Criar, atualizar e fechar a issue da tarefa | Livre |
| Começar a implementar, fora do atalho | Depois do ok do usuário na issue |
| Push e abertura do PR, pela subthread | O ok na issue já autoriza |
| Push e abertura do PR, de tarefa feita na thread | Só quando o usuário disser que a tarefa terminou |
| Commits de correção em um PR já aberto, respostas a revisores, tickets e issues | Livre |
| Encerrar a sessão e remover o worktree e a branch local de uma tarefa cujo PR já entrou, sem nada a perder | Livre |
| Merge, deploy, apagar dados, mensagem para fora do projeto | Sempre esperam o usuário |

Até a tarefa ficar pronta, só a issue vai para o GitHub. Um PR aberto cedo gasta CI à toa,
e PR em rascunho também dispara o CI. O PR abre uma vez, pronto para revisão.

## Como as skills são montadas

6. **Skills modulares.** Cada skill funciona sozinha e é dona das próprias regras. Uma regra
   mora em um lugar só.
7. **Menção é uma ordem.** Uma skill chama outra pela ferramenta Skill ("Chame a ferramenta
   Skill com `lugom:tdd`"). Nunca por link para um arquivo dentro da pasta de outra skill.
8. **Vira skill o que tem um segundo usuário.** Entrevista, revisão, TDD e princípios são skills,
   porque o usuário e os subagentes também usam. Playbooks são arquivos do roteador, porque
   só ele usa.
9. **Feito para o Claude Code, em qualquer app.** Use os recursos nativos sempre que
   ajudarem: perguntas com opções, artefatos, visualização no chat, lista de tarefas,
   subagentes, sessões. Só os subagentes existem em todo app: para os outros, diga a
   alternativa. Não cite a ferramenta de um app pelo nome.
10. **Nada de stack nem de onde roda.** As skills falam só de fluxo. Não citam linguagem,
    framework, plataforma, nuvem nem máquina. As skills `control-*` são a exceção: cada uma é
    dona de uma superfície e pode citar as ferramentas dela.
11. **Estrutura vale mais que regra escrita.** O que um script, um lint ou um teste consegue
    garantir não vira frase em `AGENTS.md` nem em skill.

## Subagentes

12. **Modelo forte pensa, modelo barato implementa.** A thread planeja. A subthread divide,
    revisa e junta. Os subagentes escrevem o código. Não usamos vários modelos disputando a
    mesma tarefa.
13. **Subagente que escreve trabalha em um worktree.** Sempre. Isso inclui o revisor, que
    escreve reproduções. Quem só lê ou mede fica no checkout atual.
14. **A subthread junta.** Ela une os branches dos subagentes, resolve os conflitos e roda os
    testes leves do conjunto.
15. **Contrato antes, dependência em sequência.** A subthread escreve as interfaces, os tipos
    e os arquivos de apoio comuns antes de iniciar os subagentes. Uma fatia que precisa de
    outra começa depois que a outra entrou na branch de trabalho.

## Prova

16. **Provar no artefato real.** Teste passando não é prova. O comportamento que mudou tem de
    rodar de verdade, de preferência por script.
17. **Testes em duas velocidades.** Os leves rodam junto com o desenvolvimento, a cada
    mudança. Os pesados rodam uma vez, quando a tarefa termina, antes do PR. A divisão é pelo
    custo de rodar, não pelo tipo do teste. A tabela fica na skill `checks`.
18. **As decisões da entrevista viram os testes.** Só as que são regra, cálculo ou estado.
    Aparência, configuração e código que só liga uma peça a outra se provam rodando. A tabela
    fica na skill `tdd`.
19. **Testes baratos.** Todo teste novo é leve. Se precisa subir app ou navegador, vai para a
    camada pesada e precisa de justificativa. Teste com banco só é leve quando roda filtrado
    pelos arquivos que mudaram, em até cerca de um minuto, e cada worktree tem o próprio
    banco. Teste pela interface pública, com entrada concreta. Um teste que continua
    passando quando o comportamento quebra é apagado.
20. **Revisão por quem não escreveu.** Revisores novos tentam quebrar a mudança, cada um por
    um ângulo. Só vale o achado que vem com um comando que mostra a falha.

---
name: dev-help
description: Orienta o usuário na configuração do lugom, no /lugom:dev e na escolha da skill, do playbook ou do princípio para uma tarefa. Digite /lugom:dev-help com uma pergunta.
disable-model-invocation: true
---

# Dev help

Responda à pergunta do usuário sobre o lugom, entregue um prompt que ele possa enviar e aponte o arquivo de onde a resposta veio. Para uma pergunta de ajuda, não comece o trabalho. O usuário perguntou como, e uma execução do lugom gasta tokens de verdade; então deixe que ele envie o prompt.

Uma mensagem que pede trabalho, como "use o lugom para corrigir este bug", não é uma pergunta de ajuda. Leia [`dev`](../dev/SKILL.md) e faça o trabalho sob ela.

Este arquivo mapeia perguntas para as skills e as páginas do guia que guardam as respostas. Esses arquivos são donos dos detalhes. Leia o arquivo para o qual você roteia antes de citá-lo, e confie nele quando ele discordar deste mapa. Os links daqui apontam para dentro do plugin instalado, que o usuário pode não conseguir abrir; então dê ao usuário a cópia pública do arquivo: `https://github.com/lugomio/lugomio-skills/blob/main/` seguido do caminho dele.

## Descubra do que ele precisa

Deduza a necessidade pela mensagem e pela conversa. Uma situação nomeada, como "qual skill revisa um PR?", vai direto à seção dela. Se a necessidade ainda não estiver clara, faça uma pergunta de múltipla escolha com estas opções e responda só à seção que ele escolher:

- Configurar
- Começar uma tarefa com `/lugom:dev`
- Escolher uma skill para uma situação
- Consertar uma execução que deu errado
- Deixar o lugom com a minha cara

Cheque o estado que muda a resposta, e mencione-o só quando mudar:

- Sem `~/.claude/rules/lugom-models.md`, o `/lugom:setup` não rodou para este usuário; então todo papel usa o modelo padrão.
- Sem skill `verify-*` nem outro aparato de app no projeto, os agentes não têm um jeito em script de conduzir o app. Mencione `/lugom:create-verification-skill` quando a pergunta for sobre provar que uma mudança funciona.
- Sem skill de verificação formal no projeto, nenhuma propriedade é checada além do que os testes alcançam. Mencione `/lugom:create-formal-verification-skill` quando a pergunta for sobre uma corrida, um invariante ou outro caso que os testes raramente pegam. Quando existir uma e o código que ela cobre tiver mudado depois do commit que ela registra como última sincronia, mencione `/lugom:maintain-formal-verification-skill` se a pergunta tocar nesse código.

Quando a regra de modelos estiver faltando e isso importar, pergunte se o usuário quer escolher agora um modelo para cada papel e um orçamento de raciocínio. Importa quando o usuário é novo, a pergunta é sobre configuração ou custo, ou a resposta depende de quais modelos rodam. Pergunte no máximo uma vez por conversa. Se a necessidade também não estiver clara, faça as duas perguntas juntas. Ofereça duas escolhas:

- Agora: dê a ele `/lugom:setup` para digitar, e responda também à pergunta dele.
- Depois: responda à pergunta dele, e acrescente uma linha dizendo que todo papel mantém o modelo padrão até ele rodar `/lugom:setup`.

## Configurar

1. Instale com `/plugin marketplace add lugomio/lugomio-skills` e depois `/plugin install lugom@lugomio-skills`.
2. Rode [`/lugom:setup`](../setup/SKILL.md). Ela pede um orçamento de raciocínio, mapeia um modelo para cada papel e escreve uma regra. A regra vale para conversas novas. Depois ela oferece, uma vez cada, gerar uma skill de verificação e uma skill de verificação formal para o projeto, a menos que o projeto já tenha uma.
3. Comece uma tarefa real com `/lugom:dev`, um objetivo e uma checagem que possa passar ou falhar.

Instalar não muda nada até o usuário chamar uma skill. Só `/lugom:setup`, `/lugom:deslop`, `control-ui` e `control-cli` carregam a partir das palavras do usuário. O [README](../../../README.md) e a [página 1 do guia](../../../docs/guide/01-setup.md) têm os detalhes. Ofereça-se para redigir com ele o primeiro prompt, conforme [`references/prompting.md`](references/prompting.md).

Se a preocupação for custo, diga para onde vão os tokens e como gastar menos. O lugom gasta tokens extras em subagentes e painéis de revisão. Rode `/lugom:setup` de novo e escolha um orçamento menor ou modelos mais baratos. Um papel definido como `auto` ou `inherit-parent` roda no modelo da conversa, o que economiza tokens quando a conversa roda em um modelo mais barato. Uma lista de painel mais curta roda menos subagentes, um por entrada. Guarde `/lugom:dev` para o trabalho que precisa de rigor.

O lugom é feito para o Claude Code, e cada comando leva o prefixo `lugom:`, como `/lugom:dev`. Um passo que precisa de um recurso que o Claude Code não tem é pulado com uma nota de uma linha.

Outras ferramentas conseguem ler as skills, porque elas usam o formato Agent Skills. Mas a maioria das skills de fluxo, incluindo `/lugom:dev`, `/lugom:how` e `/lugom:teach`, inicia subagentes do Claude Code, alguns com modelo por papel, e `/loop` é um recurso do Claude Code; então essas partes podem não funcionar lá.

## Começar uma tarefa com `/lugom:dev`

`/lugom:dev` casa a tarefa com um playbook, copia os passos do playbook para a lista de tarefas e roda as outras skills conforme os passos precisam. Um bom prompt declara o objetivo e como saber que terminou. Ele não lista skills, porque uma sequência escrita à mão tende a derrubar ou reordenar passos que o playbook manteria. Leia [`references/prompting.md`](references/prompting.md) antes de ajudar a redigir um. A [página 2 do guia](../../../docs/guide/02-dev.md) tem exemplos.

`/lugom:dev` vale para a mensagem em que foi digitado, e some conforme a conversa avança. Comece cada tarefa nova com `/lugom:dev`.

No meio da conversa, "tarefa nova" faz a skill casar um playbook novo. `/lugom:dev` já usa `lugom:dev-agent` nos subagentes que os passos do playbook iniciam. Para ter o mesmo estilo em um subagente seu, inicie-o com `subagent_type: "lugom:dev-agent"`.

## Escolher uma skill

A resposta padrão é `/lugom:dev`, que roda a maioria das outras quando os passos dela precisam. Nomeie uma skill diretamente quando o usuário quiser mais ou menos de alguma coisa do que o playbook dá. Leia a skill antes de recomendá-la, e dê um prompt de exemplo. Todo comando leva o prefixo `/lugom:`.

| O usuário quer | Skill |
|---|---|
| Fazer com rigor qualquer tarefa não trivial | [`/lugom:dev`](../dev/SKILL.md) |
| Checar se o agente entendeu o objetivo e o problema antes de começar | [`/lugom:in-your-own-words`](../in-your-own-words/SKILL.md) |
| Ter um prompt reescrito mais fundo, não maior, antes de enviá-lo: o que um profissional de ponta acrescentaria, a matéria-prima e os métodos dele, e uma checagem de fora. Ela devolve o prompt e não faz a tarefa | [`/lugom:sharpen`](../sharpen/SKILL.md) |
| Aprender as palavras de especialista para o que está construindo, incluindo palavras emprestadas de áreas vizinhas, com toda fonte citada conferida, e ter a descrição reescrita com elas | [`/lugom:reframe`](../reframe/SKILL.md) |
| Saber como o código funciona hoje, ou onde um código novo deve morar | [`/lugom:how`](../how/SKILL.md) |
| Saber por que o código tem esta forma, ou de onde veio um número | [`/lugom:why`](../why/SKILL.md) |
| Entender uma mudança ou um subsistema, explicado com simplicidade | [`/lugom:teach`](../teach/SKILL.md) |
| Retomar o próprio trabalho recente sobre um assunto | [`/lugom:recall`](../recall/SKILL.md) |
| Ficar em dia com o que mudou nesta conversa desde a última mensagem, em palavras simples e visuais pequenos, com todo item que espera por ele listado e decidível só pela resposta | [`/lugom:ketchup`](../ketchup/SKILL.md) |
| Ficar em dia como em `/lugom:ketchup`, em um vídeo curto e legendado de slides, com as decisões pendentes em texto abaixo dele | [`/lugom:ketchup-video`](../ketchup-video/SKILL.md) |
| Saber o que um diff pequeno pode quebrar fora dele | [`/lugom:blast-radius`](../blast-radius/SKILL.md) |
| Definir tipos e forma de módulos antes de um código que cruza uma fronteira de função | [`/lugom:architect`](../architect/SKILL.md) |
| Ter várias tentativas sobre um mesmo briefing, fundidas na melhor | [`/lugom:arena`](../arena/SKILL.md) |
| Rodar checagens paralelas sobre fatias, ou uma corrida de workers, cada um em worktree próprio | [`/lugom:swarm`](../swarm/SKILL.md) |
| Ter modelos diferentes revisando um diff e tentando quebrá-lo | [`/lugom:interrogate`](../interrogate/SKILL.md) |
| Corrigir um bug começando pelo teste, quando existe um teste local barato | [`/lugom:tdd`](../tdd/SKILL.md) |
| Aplicar regras de TypeScript ao trabalho em `.ts` ou `.tsx` | [`/lugom:typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Tirar comentários antes da revisão, usando um revisor que não os escreveu | [`/lugom:no-comments`](../no-comments/SKILL.md) |
| Limpar da prosa as marcas de IA | [`/lugom:unslop`](../unslop/SKILL.md) |
| Limpar do código as marcas de IA de um diff | [`/lugom:deslop`](../deslop/SKILL.md) |
| Escrever documentação, uma RFC, um README, uma descrição de PR ou uma mensagem de commit dentro de um padrão | [`/lugom:technical-writing`](../technical-writing/SKILL.md) |
| Ouvir a última resposta de novo em palavras simples | [`/lugom:bro`](../bro/SKILL.md) |
| Dar aos agentes um jeito em script de conduzir o app e provar o comportamento | [`/lugom:create-verification-skill`](../create-verification-skill/SKILL.md) |
| Trazer uma skill de verificação e o mapa de funcionalidades dela de volta ao passo com o app | [`/lugom:maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Verificar formalmente uma corrida, um invariante ou outra propriedade que os testes raramente alcançam | [`/lugom:create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| Trazer uma verificação formal de volta ao passo depois que o código coberto mudou, e saber se uma falha é deriva ou bug | [`/lugom:maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| Conferir um número de desempenho antes de relatá-lo ou de agir com base nele | [`/lugom:benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Rodar uma mudança grande ou transversal, ou uma que será revisada depois de um tempo longe | [`/lugom:figure-it-out`](../figure-it-out/SKILL.md) |
| Manter um log de decisões durante uma execução, e revisá-lo depois | [`/lugom:show-me-your-work`](../show-me-your-work/SKILL.md) |
| Escolher um modelo para cada papel e um orçamento de raciocínio | [`/lugom:setup`](../setup/SKILL.md) |
| Transformar os próprios hábitos de trabalho em uma skill de modo pessoal | [`/lugom:automate-me`](../automate-me/SKILL.md) |
| Transformar em edições de skill o que uma tarefa terminada ensinou | [`/lugom:reflect`](../reflect/SKILL.md) |
| Impedir que os agentes repitam os mesmos erros neste repositório | [`/lugom:correct`](../correct/SKILL.md) |
| Auditar a prosa voltada a agentes, trocar regras aplicáveis por código e checagens, e podar o resto por ablação cega | [`/lugom:no-prose`](../no-prose/SKILL.md) |
| Conduzir uma UI web ou um app Electron por CDP | [`control-ui`](../control-ui/SKILL.md) |
| Conduzir uma CLI ou TUI por tmux | [`control-cli`](../control-cli/SKILL.md) |
| Achar o caminho dentro do lugom | `/lugom:dev-help` |

Se um diretório de skill ao lado deste faltar na tabela, leia o frontmatter dele e roteie pela descrição. As skills `principle-*` são cobertas em princípios, abaixo.

Casos próximos:

- `/lugom:how` explica o que o código faz. `/lugom:why` explica as razões. `/lugom:teach` roda uma ou as duas e explica o resultado com simplicidade.
- `/lugom:arena` dá a todo worker o mesmo briefing e funde as melhores partes. `/lugom:swarm` divide o trabalho em fatias ou em uma corrida e devolve um relatório.
- `/lugom:interrogate` revisa o diff. `/lugom:blast-radius` procura quebras fora do diff e prova o único fato que torna a mudança segura.
- `/lugom:recall` reconstrói o contexto entre conversas recentes. `/lugom:ketchup` cobre só esta conversa desde a última mensagem do usuário. Retomar uma conversa ou uma branch específica é o playbook Session pickup.
- `/lugom:figure-it-out` desenha uma execução rigorosa. O playbook Autonomous run conduz uma tarefa até uma condição de término.
- `/lugom:correct` parte de erros recorrentes dos agentes e codifica as correções. `/lugom:no-prose` audita de cima para baixo os documentos, as regras e as skills existentes e apaga a prosa que não passa na ablação cega.
- `/lugom:unslop` limpa prosa. `/lugom:deslop` limpa código.

Fora do lugom:

- `/loop` é embutido do Claude Code.
- O lugom não tem as skills `statechart` nem `make-bot-ui` do pstack original.

## Playbooks e princípios

Playbooks são listas de passos dentro de `/lugom:dev`, não skills; então não têm comando próprio. Dentro de `/lugom:dev`, descrever a tarefa escolhe um, e estas frases nomeiam um diretamente:

- "cuide deste pr" ou "veja como está o pr 123" roda Babysit. Ele leva o PR até pronto para merge e para aí. Não faz merge a menos que o usuário peça para fazer merge, aterrissar ou entregar.
- "aterrisse a pilha" roda Shipping.
- "assuma esta branch" roda Session pickup.
- "pause com segurança" roda Pause safely.
- "piloto automático total nesta fila" roda Autopilot-full. "piloto automático, sem merge" roda Autopilot-stack.
- "rode o playbook de eval" roda Eval.

A seção Playbooks de [`dev`](../dev/SKILL.md) lista todos os playbooks. A [página 6 do guia](../../../docs/guide/06-verify-and-ship.md) cobre abrir, cuidar e aterrissar um PR.

O lugom não tem skill de planejamento. O Plan Mode do Claude Code funciona ao lado dele. Para um trabalho que atravessa fases ou PRs empilhados, pedir um plano a `/lugom:dev` roda o [playbook Multi-phase plan](../dev/playbooks/multi-phase-plan.md), que escreve o plano e não o implementa. Para uma questão de design, o playbook Prototype ou `/lugom:architect` a resolve primeiro em código.

Princípios são skills de uma regra só, que `/lugom:dev` lê e cita nas respostas. O usuário raramente chama um. Ele conduz pelos nomes, como em "aplique prove it works. mostre a saída real." Digitar `/lugom:principle-<nome>` ainda carrega um sob demanda. A [página 8 do guia](../../../docs/guide/08-principles.md) os lista.

## Consertar uma execução que deu errado

| Sintoma | Conserto |
|---|---|
| A skill deixou de valer depois de alguns turnos | Ela vale para a mensagem em que foi digitada. Comece cada tarefa com `/lugom:dev`. |
| Uma pergunta foi tratada como o próximo passo da última tarefa | Diga "tarefa nova", ou diga que o turno não precisa da skill. |
| Uma escolha nova de modelo não teve efeito | A regra de `/lugom:setup` vale para conversas novas. Comece uma. |
| As execuções custam mais do que o esperado | Veja o parágrafo de custo em Configurar. |
| Uma skill não carregou sozinha | Quase todas são manuais. Elas carregam quando o usuário as digita ou quando `/lugom:dev` as roda, e ela não roda toda skill. |
| Agentes paralelos sobrescreveram uns aos outros | Dê a cada agente o próprio worktree. |
| Uma execução noturna andou mas não terminou nada | `/loop` precisa de uma checagem que possa passar ou falhar, não de uma duração. Veja a [página 7 do guia](../../../docs/guide/07-overnight.md). |
| A resposta afirma sucesso a partir de um build verde | Peça o comando, o fluxo, o valor armazenado ou o perfil real. Esse é o princípio prove-it-works. |

Para uma execução que desvia, [`references/prompting.md`](references/prompting.md) tem correções de rumo de uma linha. A [página 10 do guia](../../../docs/guide/10-recipes-and-pitfalls.md) tem mais armadilhas e as receitas que vale copiar.

## Deixar o lugom com a minha cara

- [`/lugom:automate-me`](../automate-me/SKILL.md) rascunha uma skill de modo pessoal a partir do histórico do próprio usuário, para usar junto com `/lugom:dev`.
- [`/lugom:reflect`](../reflect/SKILL.md), depois de uma sessão, transforma as lições dela em edições de skill que o usuário aprova.
- `/lugom:dev escreva uma skill para <fluxo>` roda o playbook de autoria. O playbook de eval testa às cegas uma mudança de skill.
- Conserte uma skill que se comporta mal em um PR próprio, não dentro do trabalho de feature em que ela deu errado.

A [página 9 do guia](../../../docs/guide/09-make-it-yours.md) cobre cada um desses.

## Resposta

Comece pela resposta. Dê no máximo um prompt de exemplo em um bloco de código, adaptado de [`references/recipes.md`](references/recipes.md) quando algum couber, e depois o link para esse arquivo. Seja curto, a menos que o usuário tenha pedido o mapa inteiro.

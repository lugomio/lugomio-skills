# Entenda o código antes de mudá-lo

Editar código que você não entende é como regressões sutis chegam à produção, e isso vale tanto para o agente quanto para você. Agentes costumam falhar de um de dois jeitos. Eles leem errado o que você quer, ou não têm o contexto para fazer o trabalho direito. [O que vai em um prompt](./02-dev.md#o-que-vai-em-um-prompt) cuida do primeiro. Esta página cuida do segundo.

O lugom dá a você quatro entradas. `/lugom:how` explica o que o código faz hoje. `/lugom:why` desenterra as razões de ele ter esse formato. `/lugom:teach` mistura os dois em uma só explicação. `/lugom:recall` reconstrói seu próprio contexto recente sobre um assunto. Cada uma também faz o agente se explicar em palavras que você pode conferir. É assim que você supervisiona um agente que talvez conheça o código melhor do que você.

## Comece com uma investigação somente leitura

Quando a causa não está clara, peça achados, não uma correção:

```text
/lugom:dev investigue por que os jobs em segundo plano estouram o tempo a cada poucas horas. me dê o que sabemos, que dados você usou e suas melhores hipóteses. não mude nenhum código ainda.
```

"não mude nenhum código ainda" encaminha isso para o [playbook Investigation](../../skills/dev/dev/playbooks/investigation.md). Ele rastreia o código, acrescenta `/lugom:why` para perguntas sobre motivação e devolve uma explicação com citações. Para uma escolha entre opções, ele devolve uma recomendação com uma tabela de prós e contras. Perguntar "que dados você usou" faz o agente separar suas evidências de seus palpites. Quando os achados apontarem para uma correção, comece a correção como uma tarefa nova.

## Rastreie o comportamento com `/lugom:how`

```text
/lugom:how como a gente deduplica notificações? tem um n+1 quando buscamos os assinantes?
```

Faça a pergunta que você realmente tem. O [`/lugom:how`](../../skills/dev/how/SKILL.md) lê o código e responde no nível de um engenheiro sênior apresentando o subsistema a você, com o fluxo em tempo de execução, os tipos principais e as partes não óbvias. Ele inicia um subagente somente leitura que explora o código e escreve a explicação.

## Desenterre a história com `/lugom:why`

```text
/lugom:why por que o limite de novas tentativas foi definido em cinco? o motivo ainda vale?
```

O [`/lugom:why`](../../skills/dev/why/SKILL.md) responde a partir do registro, não do código. Ele lê os commits e as discussões de PR que introduziram o código e cada mudança posterior, e olha outras fontes quando essa trilha é rala. A resposta cita o que os autores escreveram, marca as inferências do próprio agente como inferências e diz o que o registro não responde, porque "ninguém anotou o porquê" também é uma resposta.

Os dois se compõem naturalmente. `faça o why primeiro, depois o how` é um bom prompt quando você suspeita que a história explica a bagunça.

## Entenda de verdade com `/lugom:teach`

```text
/lugom:teach me ensine como este PR muda as novas tentativas. me convença de que ele corrige a causa e não o sintoma.
```

O [`/lugom:teach`](../../skills/dev/teach/SKILL.md) é para quando um resumo não basta. Ele roda `/lugom:how` e `/lugom:why`, para uma mudança pequena talvez só um deles, e tece os achados em uma explicação simples que se constrói diagrama a diagrama. O enquadramento "me convença" vale ser reaproveitado. Ele transforma a explicação em um argumento que você pode testar, em vez de um passeio.

Funciona também para as escolhas do próprio agente:

```text
/lugom:teach me ensine por que você implementou desse jeito e não com uma fila. do que você abriu mão, e por quê?
```

Ensinar ajuda o agente tanto quanto ajuda você. Um agente que precisa explicar seu trabalho tem de ler o código e sustentar cada afirmação com evidência, em vez de afirmá-la com confiança e seguir em frente.

## Reconstrua seu próprio contexto com `/lugom:recall`

```text
/lugom:recall me atualize sobre o trabalho do export da semana passada
```

O [`/lugom:recall`](../../skills/dev/recall/SKILL.md) garimpa suas próprias conversas recentes mais o registro compartilhado (issues, correções anteriores, erros que ainda disparam) e devolve um resumo de onde as coisas estão e do que vem a seguir. Suas conversas antigas guardam contexto que um agente novo não tem, então comece um trabalho novo sobre um assunto antigo carregando esse contexto primeiro, e depois entregue a informação nova:

```text
/lugom:recall meu trabalho de ontem na lista virtualizada, depois leia este relato de bug.
```

Se você quer retomar uma conversa específica, isso é o playbook Session pickup abaixo, não o `/lugom:recall`.

## Assuma trabalho anterior com Session pickup

Quando outro agente (ou você, na semana passada) deixou um branch pela metade:

```text
/lugom:dev assuma este branch. leia o log de decisões, descubra o que está feito e continue dali. não refaça trabalho terminado.
```

O [playbook Session pickup](../../skills/dev/dev/playbooks/session-pickup.md) trata a trilha anterior como a fonte de autoridade. Ele reconstrói o estado do branch e as decisões, nomeia o ponto de retomada e verifica as afirmações herdadas contra o objetivo original, em vez de rederivar tudo do zero.

**Armadilha:** não pule as skills desta página porque "o agente vai ler o código de qualquer jeito". Um agente que começa a editar sem um modelo rastreado tende a corrigir o sintoma no primeiro ponto plausível. `/lugom:how` primeiro sai mais barato que o segundo bug.

Próximo: [Projete a mudança](./04-design.md).

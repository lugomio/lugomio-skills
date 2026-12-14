### Autonomous run

**A condição de saída é responsabilidade sua. Defina o que é pronto e depois leve o trabalho até lá sem parar.**

1. Antes da primeira iteração, declare a condição de saída como um predicado verificável (testes verdes, reprodução corrigida, todos os N PRs com merge, diferença de pixels zero).
2. Escolha como você vai ser acordado, usando o comando `/loop` do Claude Code (é nativo, não é uma skill do lugom). Se existe um evento para observar (CI, um merge, uma ref avançando), crie um subagente observador que acorda você quando o evento acontecer. Deixe também um batimento longo por tempo como alternativa. Se não existe evento, use um batimento de intervalo fixo. Dimensione o intervalo para o momento em que vale a pena conferir o resultado de novo. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
3. Em cada iteração, faça a menor mudança que a evidência justifica. Verifique a mudança contra o predicado e pela camada rápida. A camada pesada não roda a cada iteração. Ela roda uma vez, quando o predicado for atendido e o PR for abrir. Faça commit se ela avançou. Descarte as mudanças que não ajudaram. Uma precaução extra que "pode ajudar" é revertida, não fica de carona.
   Ordene o trabalho pelo princípio **sequence-verifiable-units**: verifique cada unidade antes de passar para a seguinte, em vez de juntar as checagens no fim.
4. O que você descobrir no meio da execução e que serve ao objetivo é responsabilidade sua. Resolva você mesmo, por `/lugom:dev`: skills quebradas, bugs relacionados, verificadores instáveis, ruído de revisão, falhas de ferramental, acompanhamentos órfãos e deriva que dá para corrigir. Coloque as correções que ficam fora da linha principal em um PR próprio. Não deixe trabalho reversível parado esperando o humano e não use `AskUserQuestion`. Leve ao humano só ações irreversíveis, decisões de verdade sobre produto ou preferência que nenhum experimento resolve, ou um beco sem saída real. O predicado continua sendo a direção principal. Volte a ele depois de cada correção lateral.
5. Faça um checkpoint a cada iteração pela skill **work-log**: uma linha dizendo o que mudou e se o predicado se moveu.
6. Pare quando o predicado for atendido. Um platô não é motivo para parar: continue e mude de abordagem para passar dele. Se for um beco sem saída de verdade, avise em vez de ficar girando em falso. Nunca afrouxe o predicado para declarar vitória.

**Resposta:** a condição de saída, as iterações rodadas, o que entrou, o que foi descartado e o estado final do predicado.

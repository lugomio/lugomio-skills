### Autonomous run

**A condição de saída é sua. Defina o que é pronto, depois conduza até lá sem parar.**

1. Declare a condição de saída como um predicado verificável antes da primeira iteração (testes verdes, reprodução corrigida, todos os N PRs com merge, diferença de pixels zero).
2. Escolha o mecanismo de despertar usando o comando `/loop` do Claude Code (nativo, não uma skill do lugom). Um evento a observar (CI, um merge, uma ref avançando) ganha um subagente observador que acorda você no evento, com um batimento longo por tempo como alternativa. Sem evento, um batimento de intervalo fixo, dimensionado para quando vale a pena conferir o resultado de novo. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
3. Cada iteração faz a menor mudança que a evidência justifica, verifica-a contra o predicado, faz commit se avançou, descarta as mudanças que não ajudaram. Uma precaução extra que "pode ajudar" é revertida, não deixada de carona.
   Ordene o trabalho pela skill de princípio **sequence-verifiable-units**, verificando cada unidade antes da seguinte em vez de juntar as checagens no fim.
4. As descobertas no meio da execução que servem ao objetivo são suas. Trate você mesmo, por `/lugom:dev`, skills quebradas, bugs relacionados, verificadores instáveis, ruído de revisão, falhas de ferramental, acompanhamentos órfãos e deriva corrigível. Coloque as correções fora da linha principal em um PR próprio. Não estacione trabalho reversível para o humano nem use `AskUserQuestion`. Exponha só ações irreversíveis, decisões genuínas de produto ou de preferência que nenhum experimento resolve, ou um beco sem saída real. Mantenha o predicado como a direção principal, e volte a ele depois de cada correção lateral.
5. Faça um checkpoint a cada iteração pela skill **show-me-your-work**: uma linha com o que mudou e se o predicado se moveu.
6. Pare quando o predicado for atendido. Um platô não é parada; então continue e mude de abordagem para passar dele. Exponha um beco sem saída genuíno em vez de girar em falso, e nunca afrouxe o predicado para declarar vitória.

**Resposta:** a condição de saída, as iterações rodadas, o que entrou, o que foi descartado, o estado final do predicado.

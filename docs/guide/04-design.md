# Projete antes de escrever código

Uma única tentativa em um design difícil trava o primeiro formato em que o modelo pensou. `/lugom:architect` define tipos e fronteiras antes da implementação. `/lugom:arena` roda várias tentativas do mesmo briefing e junta as melhores partes. `/lugom:interrogate` põe outros modelos para tentar quebrar o resultado. Quando o trabalho é cobertura e não síntese de design, `/lugom:swarm` distribui fatias ou corridas e agrega os resultados.

Os dois erros de design mais comuns são aceitar o primeiro design do agente e polir um plano que nenhum código testou. Esta página corrige os dois. Você planeja por meio de código. Protótipos respondem às perguntas em aberto, um README ou tutorial define o alvo, e o plano escrito vem por último.

## Defina o formato com `/lugom:architect`

```text
/lugom:architect projete o pipeline de importação antes de escrever qualquer código. o que mais me importa é como os chamadores o usam.
```

O [`/lugom:architect`](../../skills/dev/architect/SKILL.md) primeiro rastreia todo sistema em que a mudança toca. Depois esboça dois formatos diferentes, cada um com tipos, assinaturas e fronteiras de módulo, e escolhe aquele em que cada pedaço de estado tem um dono, cada tarefa tem um só jeito de ser feita e os chamadores precisam saber o mínimo. Para um design grande ou contestado, ele roda `/lugom:arena` em vez de esboçar sozinho. Se você quer ver o design antes de qualquer código, diga isso no prompt.

O design não é sagrado depois que o código começa. Se o mesmo contorno continua voltando, o `/lugom:architect` reprojeta em vez de remendar em volta dele.

## Distribua tentativas com `/lugom:arena`

```text
/lugom:arena leve meu prompt para a arena ao pé da letra. quero comparar as propostas deles com a sua.
```

O [`/lugom:arena`](../../skills/dev/arena/SKILL.md) é a ferramenta geral por baixo. N subagentes tentam o mesmo briefing de design ou de código em paralelo, cada um escrevendo no próprio worktree ou diretório. Um juiz somente leitura de outro modelo pontua cada candidato contra uma rubrica. Quando nenhum outro modelo pode rodar, o coordenador dispensa o juiz e escolhe a base ele mesmo. O coordenador lê cada candidato de ponta a ponta, escolhe uma base, enxerta as melhores ideias dos perdedores e verifica o resultado.

```mermaid
flowchart LR
    A[Uma tarefa] --> B[Painel configurado]
    B --> C[Candidato 1]
    B --> D[Candidato 2]
    B --> E[Candidato N]
    C --> F[Juiz cruzado]
    D --> F
    E --> F
    F --> G[Escolher uma base]
    G --> H[Enxertar as melhores partes]
    H --> I[Verificar]
```

O painel vem da sua configuração do [`/lugom:setup`](../../skills/dev/setup/SKILL.md), e você pode ajustá-lo por tarefa. Peça mais candidatos quando a decisão importa, menos quando não importa:

```text
/lugom:arena isto, 5 candidatos. o formato da chave de cache é caro de mudar depois.
```

## Cubra fatias e corridas com `/lugom:swarm`

```text
/lugom:swarm confira cada pacote em packages/ contra o check.sh dele. um worker por pacote. um relatório.
```

O [`/lugom:swarm`](../../skills/dev/swarm/SKILL.md) distribui N workers por fatias independentes, matrizes de cobertura, raias de bateria de testes, partições de exploração ou braços de corrida declarados. Cada worker recebe seu próprio escopo e sua própria checagem, depois reporta `PASS`, `ISSUES` ou `BLOCKED`. O pai espera os workers e devolve um relatório compacto com as lacunas ou desistências que houver.

Recorra a ele quando o paralelismo compra cobertura ou deixa checagens independentes correrem entre si. `/lugom:arena` dá a todo worker o mesmo briefing de design ou de código, depois escolhe uma base e enxerta as melhores partes. `/lugom:swarm` cobre fatias ou roda uma corrida com uma regra de seleção declarada de antemão. Ele não usa a cerimônia de escolha de base e enxerto.

## Quebre com `/lugom:interrogate`

```text
/lugom:interrogate o branch inteiro, mas com ceticismo. nada de picuinha, a menos que seja um bug ou uma regressão de verdade.
```

O [`/lugom:interrogate`](../../skills/dev/interrogate/SKILL.md) entrega a mudança e a intenção dela a adversários nos modelos configurados, e cada um tenta quebrá-la com uma execução contra o código real. Adversários encontram falhas diferentes. Um achado só sobrevive quando rodar de novo o comando dele mostra uma falha que quebra a intenção. O relatório lista cada achado verificado com os adversários que o encontraram, depois o que cada adversário descartou e por quê, e não aplica nada.

Leia também a lista de descartados. Você pode sobrepor o veredito.

## Prototipe em vez de debater

Nunca aceite o primeiro design. Peça alguns, e escolha a partir de evidência que você consegue ver:

```text
/lugom:dev prototipe algumas opções para o novo menu dropdown. tire capturas de tela ou grave vídeos para eu comparar.
```

O [playbook Prototype](../../skills/dev/dev/playbooks/prototype.md) constrói esboços descartáveis em um diretório de rascunho, coloca as variantes atrás de um único seletor, conduz cada uma e captura telas ou tempos. Ele também serve para comportamento e algoritmos, não só para UI. Protótipos são planejamento com código. Eles deixam o agente responder às próprias perguntas em aberto rodando algo em vez de perguntar a você, e deixam espaço para uma opção em que você não teria pensado.

A mesma ideia cresce até um design de verdade. Combine `/lugom:architect` com protótipos e mantenha uma barreira de revisão:

```text
/lugom:dev precisamos de rate limiting para webhooks externos. /lugom:architect primeiro, e responda às perguntas em aberto com protótipos. me deixe revisar antes de prosseguir.
```

Não gaste adversários em um plano abstrato. O `/lugom:interrogate` descarta todo achado que uma execução não prova, então um plano sem código por trás dá a eles pouco para quebrar. Deixe os protótipos resolverem as perguntas, depois revise o que foi construído.

## Escreva o README primeiro para código compartilhado

Para um pacote ou uma API que outro código vai usar, comece pelo documento que um usuário leria:

```text
/lugom:dev escreva primeiro um tutorial de como eu usaria o novo pacote de configuração. depois /lugom:teach me ensine por que ele é melhor que o atual.
```

Escrever o tutorial primeiro força a visão de quem chama. Você descreve a API a um usuário hipotético e trabalha de volta até a implementação. O documento também vira um alvo concreto contra o qual o agente confere o próprio trabalho. Nomeie [`/lugom:technical-writing`](../../skills/dev/technical-writing/SKILL.md) quando o documento em si importa, para que um tutorial continue sendo um tutorial em vez de escorregar para referência e explicação ao mesmo tempo.

## Planeje depois que o design assentar

O lugom não tem skill de planejamento, de propósito. Quando você quiser mesmo um plano escrito, peça-o depois que o design estiver assentado:

```text
/lugom:dev transforme este design em um plano. PRs pequenos e verificáveis, cada um com seus próprios passos de verificação.
```

O [playbook Multi-phase plan](../../skills/dev/dev/playbooks/multi-phase-plan.md) resolve por protótipo as perguntas que ainda estiverem em aberto, depois escreve uma seção por PR, cada uma terminando em prova de que a mudança funciona. Uma suíte de testes passando, sozinha, não conta como essa prova. O plano é a entrega. O playbook não o implementa, e a execução só começa quando você der o sinal.

Para uma migração, declare o padrão exigido no prompt:

```text
/lugom:dev planeje a migração da nossa biblioteca de ui para o novo sistema de estilos. PRs pequenos e verificáveis, cada um com checagens de regressão visual. o resultado tem que bater exatamente com o original, bugs incluídos.
```

"bugs incluídos" impede a migração de consertar coisas em silêncio pelo caminho, o que tornaria impossível comparar a saída antiga com a nova. Para um projeto que atravessa muitos dias, você pode fazer commit do plano no repositório por um tempo, para que outros agentes vejam o trabalho em andamento. Apague-o quando o trabalho entrar.

## Quanto trabalho de design uma tarefa merece?

Talvez você esteja se perguntando se toda mudança precisa disso. Não. A maioria das mudanças não precisa de nada disso. Uma escada aproximada:

- Uma mudança pequena e terminada sobre a qual você tem dúvida precisa só de `/lugom:interrogate`.
- Uma mudança que cruza fronteiras de função ou move a posse de algo merece `/lugom:architect`, que traz `/lugom:arena` junto quando o design é grande ou contestado.
- Uma decisão isolada em que tentativas independentes ajudariam, como nomes, formatos ou um algoritmo, vai direto para `/lugom:arena`.
- Uma matriz de cobertura, um conjunto de checagens paralelas ou uma corrida com braços declarados é `/lugom:swarm`.
- Uma pergunta em aberto que você poderia responder rodando algo, como um layout, um tempo ou uma abordagem, ganha um protótipo, não um debate.
- Um design contestado que é caro de reverter ganha `/lugom:architect`, depois `/lugom:interrogate` antes de entregar.
- Trabalho que atravessa vários PRs ganha um plano, escrito depois que o design assentar.

O `/lugom:dev` já aplica essa escada. Trabalho que cruza fronteiras dispara o `/lugom:architect` sozinho, então você recorre a essas skills diretamente sobretudo quando quer mais ou menos escrutínio que o padrão.

Próximo: [Construa e limpe a mudança](./05-build-and-clean.md).

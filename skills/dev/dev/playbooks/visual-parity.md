### Visual parity

**A equivalência exata de pixels é sua. A linha de base é a especificação. Você não toca nela.** A equivalência é verificada por comparação de imagens, não a olho.

1. Estabeleça a linha de base primeiro, antes de qualquer migração: um aparato de regressão visual que captura a tela do componente atual em todos os estados dele, mais o alvo quando se trata de igualar duas implementações. Sem linha de base, sem afirmação de paridade. Um pré-requisito bloqueante, não um acompanhamento.
2. Cláusulas contra atalhos, declaradas e mantidas: sem modificações no aparato, sem adulteração da linha de base, sem reestruturar componentes para fazer uma comparação passar. Se a linha de base parecer errada, pare e pergunte, não a edite.
3. Migre um componente por vez. Paralelize entre worktrees, um dono por componente (a skill de princípio **separate-before-serializing-shared-state**). Os primitivos compartilhados migram primeiro, como fase bloqueante.
4. Verifique cada componente contra a linha de base dele por comparação de imagens na superfície correspondente, pela skill de controle. Uma diferença maior que zero é uma falha. Investigue a diferença de pixels. `/loop` por componente até a diferença ser zero.
5. Rode **Opening a PR** por componente ou por lote seguro.

**Resposta:** os componentes migrados, o resultado da comparação de cada um, o local do aparato da linha de base, o que falta.

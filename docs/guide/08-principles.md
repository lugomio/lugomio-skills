# Conduza com nomes de princípios

O lugom traz 24 princípios como skills individuais. `/lugom:dev` lê o índice deles no começo de toda tarefa de vários passos, aplica os que a tarefa aciona e cita cada princípio aplicado na resposta, junto com a decisão que ele mudou.

Você não invoca princípios. Você usa os nomes deles para conduzir. Cada nome aponta para uma regra completa que o agente já leu, então uma frase redireciona o trabalho com mais precisão do que um parágrafo de instruções.

## Conduzindo na prática

Digamos que o agente esteja prestes a encaixar um adaptador novo em cima de três que já existem:

```text
use subtract before you add. apague primeiro os adaptadores obsoletos, depois projete o que sobrar.
```

Digamos que ele declare sucesso porque o build passou:

```text
aplique prove it works. rode o fluxo real de importação e me mostre os registros gravados.
```

Digamos que duas tentativas paralelas estejam prestes a escrever no mesmo branch:

```text
separate before serializing shared state. dê um worktree próprio para cada tentativa, sem locks.
```

Cada frase funciona porque a regra por trás dela é específica. O agente ainda precisa dizer, na resposta, qual decisão a regra mudou. Uma citação de princípio sem decisão por trás significa que o agente nomeou a regra sem aplicá-la.

## Os 24, em resumo

Os princípios centrais decidem quanto construir e quando repensar o design:

- [Laziness Protocol](../../skills/principles/principle-laziness-protocol/SKILL.md) prefere apagar e fazer a menor mudança que resolve o problema.
- [Foundational Thinking](../../skills/principles/principle-foundational-thinking/SKILL.md) escolhe as estruturas de dados centrais antes de escrever a lógica.
- [Redesign from First Principles](../../skills/principles/principle-redesign-from-first-principles/SKILL.md) integra um requisito novo como se ele estivesse ali desde o primeiro dia.
- [Attack the Premise](../../skills/principles/principle-attack-the-premise/SKILL.md) escreve a premissa que duas ou mais correções fracassadas tinham em comum e a testa diretamente antes da próxima correção.
- [Subtract Before You Add](../../skills/principles/principle-subtract-before-you-add/SKILL.md) remove o peso morto antes de construir em cima dele.
- [Minimize Reader Load](../../skills/principles/principle-minimize-reader-load/SKILL.md) elimina camadas e estado oculto que o leitor precisaria guardar na cabeça.
- [Outcome-Oriented Execution](../../skills/principles/principle-outcome-oriented-execution/SKILL.md) faz as reescritas convergirem para o design de destino, em vez de preservar estados de compatibilidade descartáveis.
- [Experience First](../../skills/principles/principle-experience-first/SKILL.md) escolhe o resultado para o usuário, não a conveniência da implementação.
- [Exhaust the Design Space](../../skills/principles/principle-exhaust-the-design-space/SKILL.md) constrói dois ou três protótipos concorrentes quando não há precedente.
- [Build the Lever](../../skills/principles/principle-build-the-lever/SKILL.md) constrói o script que faz ou prova o trabalho, para que um revisor possa rodá-lo de novo. Quando um agente fica repetindo a mesma coisa à mão, mande-o escrever a ferramenta ou a skill que ele gostaria de ter. Se um script consegue fazer um passo do mesmo jeito todas as vezes, use o script e guarde os agentes para as decisões de julgamento.

Os princípios de arquitetura decidem onde ficam o estado, a validação e a compatibilidade:

- [Model the Domain](../../skills/principles/principle-model-the-domain/SKILL.md) codifica regras repetidas em uma única estrutura, não em condicionais espalhadas.
- [Boundary Discipline](../../skills/principles/principle-boundary-discipline/SKILL.md) valida na fronteira e confia nos tipos internos.
- [Type System Discipline](../../skills/principles/principle-type-system-discipline/SKILL.md) torna os estados ilegais irrepresentáveis.
- [Make Operations Idempotent](../../skills/principles/principle-make-operations-idempotent/SKILL.md) faz as novas tentativas convergirem para o mesmo estado final.
- [Migrate Callers Then Delete Legacy APIs](../../skills/principles/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) migra e apaga em uma única leva.
- [Separate Before Serializing Shared State](../../skills/principles/principle-separate-before-serializing-shared-state/SKILL.md) remove o compartilhamento antes de acrescentar coordenação.

Os princípios de verificação definem o que conta como prova:

- [Prove It Works](../../skills/principles/principle-prove-it-works/SKILL.md) verifica o artefato real, não um substituto.
- [Fix Root Causes](../../skills/principles/principle-fix-root-causes/SKILL.md) reproduz e rastreia até a causa antes de mudar o código.
- [Sequence Work into Verifiable Units](../../skills/principles/principle-sequence-verifiable-units/SKILL.md) termina cada unidade pequena em uma checagem antes de começar a próxima.
- [Test Behavior, Not Implementation](../../skills/principles/principle-test-behavior-not-implementation/SKILL.md) afirma o que os usuários do código conseguem observar, de modo que o teste falha quando esse comportamento quebra e sobrevive a uma mudança nos detalhes internos.
- [Explain the Number](../../skills/principles/principle-explain-the-number/SKILL.md) diz o que limita um número medido e descarta a hipótese de que ele mediu outra coisa, antes que alguém confie nele ou o divulgue. [`/lugom:benchmark-checklist`](../../skills/dev/benchmark-checklist/SKILL.md) o transforma em sete perguntas que você responde a partir de execuções reais.

Os princípios de delegação mantêm o trabalho paralelo sob controle:

- [Guard the Context Window](../../skills/principles/principle-guard-the-context-window/SKILL.md) encaminha a leitura em volume para subagentes e mantém as conclusões na conversa principal.
- [Never Block on the Human](../../skills/principles/principle-never-block-on-the-human/SKILL.md) segue em frente no trabalho reversível e apresenta o resultado.

E um metaprincípio:

- [Encode Lessons in Structure](../../skills/principles/principle-encode-lessons-in-structure/SKILL.md) transforma um conselho que você já repetiu duas vezes em um lint, uma checagem ou um script. [`/lugom:correct`](../../skills/dev/correct/SKILL.md) o aplica a um repositório inteiro, como mostra [Deixe com a sua cara](./09-make-it-yours.md#corrija-o-ambiente-com-lugomcorrect).

Não decore a lista. Passe os olhos agora e volte quando pegar o agente fazendo algo que um nome daqui teria evitado. É assim que o vocabulário fixa.

A seguir: [Deixe com a sua cara](./09-make-it-yours.md).

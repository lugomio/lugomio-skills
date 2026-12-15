---
name: principles
description: "Os princípios de engenharia do fluxo de dev, com o índice de quando cada um se aplica. Use ao planejar, escrever, revisar ou verificar código, antes de tomar uma decisão que um princípio cobre."
user-invocable: false
---

# Principles

Cada linha diz quando usar um princípio. O nome do princípio leva ao arquivo dele. Leia o arquivo inteiro antes de aplicar o princípio. Na sua resposta, diga o nome do princípio que você aplicou.

**Núcleo**

| Princípio | Quando usar |
| - | - |
| [Laziness Protocol](references/laziness-protocol.md) | Ao refatorar, ou quando der vontade de adicionar uma abstração ou uma camada |
| [Foundational Thinking](references/foundational-thinking.md) | Antes de escrever lógica nova |
| [Redesign from First Principles](references/redesign-from-first-principles.md) | Ao encaixar um requisito novo em um design que já existe |
| [Attack the Premise](references/attack-the-premise.md) | Duas correções baseadas na mesma premissa falharam |
| [Minimize Reader Load](references/minimize-reader-load.md) | Ao revisar ou moldar código difícil de seguir |
| [Outcome-Oriented Execution](references/outcome-oriented-execution.md) | Em reescritas e migrações por fases |
| [Experience First](references/experience-first.md) | Em escolhas de produto, de UX ou de escopo |
| [Exhaust the Design Space](references/exhaust-the-design-space.md) | Em uma interação nova ou uma decisão de arquitetura sem precedente |
| [Build the Lever](references/build-the-lever.md) | Em trabalho que se repete ou em uma prova que será refeita |

**Arquitetura**

| Princípio | Quando usar |
| - | - |
| [Model the Domain](references/model-the-domain.md) | Ao escrever lógica com estado, projetar tipos ou quando o código se ramificar muito |
| [Boundary Discipline](references/boundary-discipline.md) | Ao montar validação, tratamento de erros ou adaptadores |
| [Make Operations Idempotent](references/make-operations-idempotent.md) | Em comandos e laços que rodam em meio a quedas e novas tentativas |
| [Migrate Callers Then Delete Legacy APIs](references/migrate-callers-then-delete-legacy-apis.md) | Ao criar uma API interna nova com chamadores antigos |
| [Separate Before Serializing Shared State](references/separate-before-serializing-shared-state.md) | Quando vários atores podem escrever no mesmo arquivo, branch ou objeto |

**Verificação**

| Princípio | Quando usar |
| - | - |
| [Prove It Works](references/prove-it-works.md) | Antes de dizer que algo está pronto |
| [Fix Root Causes](references/fix-root-causes.md) | Ao depurar |
| [Sequence Work into Verifiable Units](references/sequence-verifiable-units.md) | Em trabalho de vários passos e ao ordenar commits |
| [Test Behavior, Not Implementation](references/test-behavior-not-implementation.md) | Ao escrever ou mudar um teste |
| [Explain the Number](references/explain-the-number.md) | Antes de confiar em um número que você mediu |

**Delegação**

| Princípio | Quando usar |
| - | - |
| [Guard the Context Window](references/guard-the-context-window.md) | Quando o contexto estiver enchendo |
| [Never Block on the Human](references/never-block-on-the-human.md) | Quando der vontade de perguntar "devo fazer X?" em trabalho local e reversível |

**Meta**

| Princípio | Quando usar |
| - | - |
| [Encode Lessons in Structure](references/encode-lessons-in-structure.md) | Ao escrever a mesma instrução pela segunda vez |

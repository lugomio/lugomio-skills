# Receitas e armadilhas

Prompts que valem a cópia, depois os erros que todo mundo comete uma vez. Troque pelos seus caminhos e pelas suas condições de término. As receitas são informais de propósito. É assim que elas são digitadas na prática, e as skills leem bem a intenção.

## Entenda um subsistema desconhecido

```text
use /lugom:how primeiro para entender como essa inicialização funciona. depois use /lugom:why para descobrir por que ela quebrou recentemente.
```

Primeiro a mecânica, depois o histórico. O relatório de cada skill diz em quais fontes ela buscou, então você sabe em que a resposta se apoia.

## Reformule um relato confuso antes de tocar no código

```text
/lugom:dev leia esta thread. reformule o problema de fundo com as suas palavras, em português claro. não mude nenhum código ainda.
```

Um erro de leitura aparece na reformulação, onde custa uma mensagem para corrigir. Guarde a sua teoria para você até o agente apresentar a dele. `/lugom:in-your-own-words` pede só a reformulação, sem playbook.

## Afie um prompt antes de enviar

```text
/lugom:sharpen escreva o documento de onboarding do novo serviço de cobrança.
```

O agente aponta o que um especialista faria e você não pediu, a matéria-prima de que ele partiria, os métodos e as ferramentas dele e uma checagem externa de que o resultado está certo. Ele devolve o seu prompt reescrito para pedir isso e não faz a tarefa. Envie a versão reescrita quando ela estiver boa.

## Prototipe antes de escolher

```text
/lugom:dev prototipe algumas opções para o layout das configurações. coloque atrás de um alternador e me mande capturas de tela de cada uma.
```

Você escolhe entre coisas que rodam, não entre descrições. O agente responde sozinho, pelo caminho, às próprias dúvidas de layout e de tempo.

## Transforme um design fechado em um plano

```text
/lugom:dev transforme este design em um plano. PRs pequenos e verificáveis, cada um com a própria prova.
```

Peça só depois que o design estiver fechado. O plano é a entrega, e ele cita o playbook que vai executá-lo.

## Peça uma segunda opinião sobre um design

```text
peça ao /lugom:arena uma segunda opinião sobre esta thread e a nossa abordagem
```

O seu design atual vira um candidato entre vários, e a síntese diz se o painel achou algo melhor ou confirmou o que você tinha. Custa pouco perto de um design caro de reverter.

## Cheque fatias independentes em paralelo

```text
/lugom:swarm cheque cada pacote em packages/ com o check.sh dele. um worker por pacote. um relatório.
```

Cada worker é dono de um pacote. O pai espera todas as fatias e devolve um único relatório `PASS`, `ISSUES` ou `BLOCKED` em vez das saídas brutas dos workers.

## Revise um branch com ceticismo

```text
/lugom:interrogate o branch inteiro, mas com ceticismo. não mude nada ainda. sem picuinhas, a menos que seja um bug de verdade ou uma regressão de comportamento.
```

Os qualificadores fazem trabalho de verdade. "não mude nada ainda" mantém tudo em modo somente leitura, e a regra das picuinhas filtra o ruído de antemão, para que os achados verificados valham o seu tempo.

## Corrija um bug por meio de um teste que falha

```text
/lugom:dev reproduza primeiro a escrita duplicada. se houver um caminho de teste barato, use /lugom:tdd. depois corrija e rode de novo.
```

"se houver um caminho de teste barato" importa. Forçar um teste por mocks frágeis prova menos do que rodar o comando real, e o playbook tem permissão para dizer isso.

## Reproduza e corrija um relato com prova

```text
/lugom:dev reproduza isto com /verify-<app>. se reproduzir na main, corrija e me mostre um vídeo como prova.
```

"se reproduzir na main" deixa a execução parar cedo quando o bug já sumiu. O vídeo permite conferir a correção antes de ler o diff.

## Prove uma propriedade que os testes raramente alcançam

```text
/lugom:create-formal-verification-skill a fila de novas tentativas. uma mensagem nunca pode ser entregue duas vezes.
```

Você recebe uma propriedade checada em todos os casos dentro de um escopo declarado, um contraexemplo nos termos do seu código se ele já a viola, e uma skill de projeto que o próximo agente roda a cada mudança naquele código.

## Confira um número antes de publicar

```text
/lugom:benchmark-checklist confira este ganho de 40% de velocidade antes de ele entrar na descrição do pr
```

Você recebe mais rápido, mais lento, sem diferença mensurável ou inconclusivo, com a quantidade de execuções, o intervalo e o que limita o número.

## Pare de corrigir o mesmo erro

```text
/lugom:correct os agentes ficam adicionando flags de configuração novas sem registrá-las no schema
```

A correção entra no repositório como arquitetura, um tipo, um lint ou um teste, então o próximo agente não consegue cometer o erro.

## Pergunte como sem começar o trabalho

```text
/lugom:dev-help como eu faço o /lugom:dev valer em todo turno?
```

Você recebe uma resposta, um prompt para enviar e um link para a fonte. Nada roda até você enviar esse prompt.

## Mantenha uma execução honesta enquanto você está fora

```text
vou dormir, continue de forma autônoma até todas as fixtures passarem. não pare. mantenha um log de decisões que eu possa auditar de manhã.
```

O contrato completo está na [página sobre a madrugada](./07-overnight.md). A forma curta funciona quando a tarefa e a condição de término já estão na conversa.

## Redirecione uma execução que está saindo do rumo

Prompts de condução têm uma linha:

```text
eu disse que o objetivo é reproduzir. ainda não pedi uma correção.
```

```text
aplique prove it works. me mostre a saída real, não o log do build.
```

```text
/lugom:unslop isso, sem travessões
```

Você raramente precisa de mais palavras. Precisa do nome certo, e [a página de princípios](./08-principles.md) é o vocabulário.

## Receba a resposta em palavras simples

```text
/lugom:bro
```

Esse é o prompt inteiro. [`/lugom:bro`](../../skills/dev/bro/SKILL.md) reformula a última mensagem como uma pessoa falando com outra, sem jargão, mais curta. Use quando uma resposta for tecnicamente completa e você ainda não souber o que ela disse.

## Ponha-se em dia com uma conversa que ficou rodando

```text
/lugom:ketchup
```

[`/lugom:ketchup`](../../skills/dev/ketchup/SKILL.md) conta em palavras simples o que mudou desde a sua última mensagem e depois lista cada decisão que espera por você, com a escolha, a evidência e o risco. Ela não muda nada enquanto relata.

Para assistir ao resumo em vez de ler, rode [`/lugom:ketchup-video`](../../skills/dev/ketchup-video/SKILL.md). Ela mostra o que aconteceu em um vídeo curto de slides com legendas e lista, em texto logo abaixo, as decisões que esperam por você.

## As armadilhas

- **Enumerar skills no prompt.** "use /lugom:architect depois /lugom:arena depois /lugom:interrogate" reordena passos que o playbook já coloca em sequência. Diga o objetivo e as restrições. Cite uma skill só para sobrepor um padrão.
- **Uma condição de término vaga.** "deixe melhor" não dá ao `/loop` nada para checar. Dê um comando ou um artefato que possa passar ou falhar.
- **Começar pela sua teoria da causa.** O agente procura para onde você apontou. Peça a ele que reformule o problema primeiro e só depois conte o seu palpite.
- **Ficar com o primeiro design.** Uma única tentativa trava na primeira forma em que o modelo pensou. Peça protótipos ou `/lugom:architect` e escolha a partir de evidência.
- **Polir um plano abstrato.** A revisão adversarial de um plano sem código por trás inventa riscos que nunca vão acontecer. Resolva as questões em aberto com protótipos e depois revise o que foi construído.
- **Agentes paralelos em um único worktree.** Um sobrescreve o outro, e ninguém consegue dizer qual agente mudou o quê. Rode-os como subagentes, cada um em worktree próprio, ou diga "um worktree próprio por tentativa".
- **Rodar em loop antes de confiar no loop.** Um loop que não consegue verificar o próprio trabalho só torna mais rápido o trabalho não checado. Faça a skill de verificação funcionar primeiro.
- **Confiar em um número não conferido.** Um cache quente ou um caminho de código pulado pode simular um ganho de velocidade. Rode `/lugom:benchmark-checklist` antes de o número ir para qualquer lugar.
- **Corrigir o mesmo erro à mão.** Uma correção na conversa ajuda uma execução. `/lugom:correct` conserta o repositório para que nenhuma execução posterior o repita.
- **Usar `/lugom:arena` para cobertura.** `/lugom:arena` repete um mesmo briefing de design ou de código, depois escolhe uma base e enxerta as melhores partes. `/lugom:swarm` particiona fatias ou braços de corrida declarados e agrega um único relatório.
- **Aceitar todo comentário de revisão.** Bots e humanos registram achados reais e ruído na mesma lista. `/lugom:interrogate` mantém só os achados que uma nova execução comprova e lista o que descartou e por quê, e você pode sobrepor a decisão nos dois sentidos.
- **Tratar `auto` como um identificador de modelo.** `auto` e `inherit-parent` significam "omita o campo de modelo para que o subagente herde o modelo da conversa pai". [Configuração](./01-setup.md) cobre os papéis.
- **Declarar sucesso a partir de um build verde.** Um build prova que compila. Peça o comando, o fluxo, o valor armazenado ou o perfil reais, e espere a evidência na resposta.
- **Escrever um `SKILL.md` à mão livre.** Passe pelo [playbook Authoring or modifying a skill](../../skills/dev/dev/playbooks/authoring-a-skill.md) para que a validação e a revisão aconteçam.

Esse é o guia. Se você pulou etapas, volte à [configuração](./01-setup.md) e rode uma tarefa real. Os hábitos fixam pelo uso, não pela leitura.

De volta ao [índice do guia](./README.md).

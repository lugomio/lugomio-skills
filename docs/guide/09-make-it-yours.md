# Deixe com a sua cara

A skill `dev` é o estilo de uma pessoa. Os playbooks, o roteamento e os papéis de modelo que ficam por baixo dela funcionam igualmente bem com o seu. Esta página cobre como gerar um modo pessoal, registrar as lições de uma sessão, corrigir o repositório para que os agentes parem de repetir erros, enxugar a prosa voltada a agentes, escrever uma skill focada e testar uma mudança de skill antes de confiar nela.

Comece menor do que você imagina. Você não precisa de muitas skills no primeiro dia, nem mesmo deste plugin inteiro. Escreva prompts simples, observe onde os agentes falham e acrescente uma skill ou uma checagem quando a mesma falha aparecer duas vezes.

## Gere o seu próprio modo com `/lugom:automate-me`

```text
/lugom:automate-me
```

Você não descreve o seu estilo, porque [`/lugom:automate-me`](../../skills/dev/automate-me/SKILL.md) o extrai do seu histórico. Ela garimpa as suas transcrições recentes no workspace ativo atrás de preferências repetidas, em como você gosta de respostas, delegação, verificação, código, prosa e processo, e depois pergunta quais padrões são mesmo seus. Ela rascunha `.claude/skills/<seu-nome>-mode/SKILL.md` seguindo o formato Agent Skills, passa o rascunho por [`/lugom:unslop`](../../skills/dev/unslop/SKILL.md) e abre um PR a partir de um worktree, para que você o revise como qualquer outra mudança.

Rode de novo sempre que os seus hábitos mudarem:

```text
/lugom:automate-me atualize a minha skill de modo com tudo desde a última edição dela
```

O modo de atualização garimpa só o histórico desde a última mudança da skill. Ele mantém as regras que você não contradisse, revisa as que têm evidência nova e acrescenta seções só para padrões novos.

## Registre as lições de uma sessão com `/lugom:reflect`

Logo depois de uma tarefa que ensinou alguma coisa, rode:

```text
/lugom:reflect isso demorou demais. registre o que aprendemos para a próxima execução não repetir.
```

[`/lugom:reflect`](../../skills/dev/reflect/SKILL.md) lê a transcrição, mantém só as lições que mudariam o trabalho de um agente futuro e separa as propostas em `Accepted`, `Rejected` e `Backlog`. Ela espera a sua aprovação antes de qualquer mudança em skill. Aprove uma proposta só se ela for mudar uma decisão futura. Uma sessão esquisita é um caso isolado, não uma regra.

## Corrija o ambiente com `/lugom:correct`

Quando você corrige os agentes pelo mesmo erro repetidas vezes, a correção pertence ao repositório, não ao seu próximo prompt. Ordene as opções pelo quanto elas seguram:

1. Torne o erro impossível com arquitetura ou com uma estrutura de dados melhor.
2. Bloqueie-o com tipos, ou com um lint ou uma checagem de CI cujo erro diga qual é a correção.
3. Pegue-o com um teste.
4. Escreva-o como um documento ou uma regra para agentes. Nada falha quando um agente pula uma regra, então isso vem por último.

A revisão humana não está na lista. Um revisor que precisa pegar o mesmo erro em todo PR é o problema que isto resolve. [`/lugom:correct`](../../skills/dev/correct/SKILL.md) faz o trabalho:

```text
/lugom:correct os agentes ficam chamando o cliente do banco de dados direto em vez de passar pela camada de repositório
```

Ela lê commits recentes, reverts, comentários de revisão e comentários que explicam gambiarras, e então agrupa os erros em classes. Uma classe conta depois de ter acontecido duas vezes. Ela corrige as classes mais frequentes, um commit para cada, no nível mais alto que funcionar, e prova que cada checagem nova falha em um erro real do passado. Ela também mantém, no arquivo de instruções para agentes, uma tabela que associa cada regra ao que a impõe, de modo que uma regra que nada impõe apareça como reincidência. A resposta lista cada classe com a evidência, o nível escolhido e por que um nível mais alto não funcionou.

Rode sem argumento e ela encontra as classes sozinha, a partir do histórico. `/lugom:reflect` e `/lugom:correct` dividem o trabalho. `/lugom:reflect` melhora skills a partir de uma sessão. `/lugom:correct` muda o repositório para que uma classe de erro não possa voltar. Combine com `/lugom:architect` quando a correção for uma fronteira nova. [Rode vários projetos em paralelo](./07-overnight.md#rode-vários-projetos-em-paralelo) tem um prompt que faz as duas coisas em um repositório inteiro.

## Enxugue a prosa voltada a agentes com `/lugom:no-prose`

```text
/lugom:no-prose
```

[`/lugom:no-prose`](../../skills/dev/no-prose/SKILL.md) audita o markdown não estruturado voltado a agentes dentro do escopo (`AGENTS.md`, `CLAUDE.md`, `.claude/rules/**`, `.claude/skills/**` e documentos de arquitetura), codifica as afirmações que podem ser impostas mecanicamente como código, tipos, lints ou testes, e apaga as afirmações que o código ou as checagens existentes já impõem. Se sobrar prosa, ela roda uma ablação cega de 3 braços seguindo o [playbook Eval](../../skills/dev/dev/playbooks/eval.md) e apaga todo texto que não alcançar o critério de poda registrado de antemão.

`/lugom:correct` e `/lugom:no-prose` dividem o trabalho. `/lugom:correct` parte de erros recorrentes dos agentes e codifica as correções. `/lugom:no-prose` audita documentos, regras e skills existentes de cima para baixo e apaga a prosa que não passa na ablação cega.

## Escreva uma skill focada

Quando você já sabe qual fluxo quer registrar:

```text
/lugom:dev escreva uma skill para verificar migrações de banco de dados neste repositório
```

Escrever uma skill casa com o [playbook Authoring or modifying a skill](../../skills/dev/dev/playbooks/authoring-a-skill.md), que segue o formato Agent Skills, valida o frontmatter e os links e entrega o resultado pelo playbook Opening a PR. A prosa voltada a agentes tem uma régua mais alta do que a prosa para humanos, porque uma frase inútil vira uma instrução que algum agente futuro vai seguir. Deixe o playbook sustentar essa régua em vez de escrever um `SKILL.md` à mão livre.

Dois casos especiais têm geradores próprios. Uma skill que precisa operar o seu app e provar comportamento é uma skill de verificação, então use [`/lugom:create-verification-skill`](../../skills/dev/create-verification-skill/SKILL.md) e [`/lugom:maintain-verification-skill`](../../skills/dev/maintain-verification-skill/SKILL.md). Uma skill que checa uma propriedade do seu código com um verificador de modelos, uma prova ou outro verificador é uma skill de verificação formal, então use [`/lugom:create-formal-verification-skill`](../../skills/dev/create-formal-verification-skill/SKILL.md) e [`/lugom:maintain-formal-verification-skill`](../../skills/dev/maintain-formal-verification-skill/SKILL.md). [Verifique e entregue](./06-verify-and-ship.md#prove-uma-propriedade-com-uma-skill-de-verificação-formal) cobre os dois tipos.

## Escreva documentação dentro de um padrão com `/lugom:technical-writing`

Skills não são a única prosa que você entrega. Para documentação, RFCs, readmes, descrições de PR e mensagens de commit:

```text
/lugom:technical-writing revise as mudanças no readme
```

[`/lugom:technical-writing`](../../skills/dev/technical-writing/SKILL.md) aplica um padrão em camadas. O objetivo é uma prosa que um engenheiro cansado entenda na primeira leitura. Ela escolhe primeiro o modo do documento (tutorial, how-to, referência ou explicação) e depois trabalha frase a frase: quem faz o quê, uma ideia por frase, nada que possa ser lido de dois jeitos. Use para revisar o que você ou um agente acabou de escrever, ou cite-a logo de início quando pedir um documento.

## Teste uma mudança de skill às cegas

Uma edição de skill afeta todas as sessões futuras, então teste-a como o experimento que ela é. O mesmo vale para adotar a skill de outra pessoa. Confira se ela deixa o agente melhor no seu trabalho antes de ficar com ela.

```text
/lugom:dev rode o playbook eval nesta mudança de skill. mesma tarefa para as duas variantes, os candidatos ficam às cegas.
```

Quando uma skill continua errando e você sabe o que ela deveria fazer, mude e teste em uma única tarefa:

```text
/lugom:dev atualize a skill de revisão para ela apontar migrações faltando, e rode o eval da mudança.
```

Pedir o eval logo de início mantém a edição honesta. Uma correção escrita a partir de uma única sessão ruim tende a se ajustar demais àquela sessão, e ao longo de muitas edições a skill sai do rumo. O eval pega o desvio antes que ele seja entregue.

O [playbook Eval](../../skills/dev/dev/playbooks/eval.md) foi construído em torno de um modo de falha, o efeito do observador. Um agente que sabe que está sendo avaliado se comporta de outro jeito. Por isso os agentes candidatos recebem uma tarefa com aparência orgânica em diretórios higienizados, nunca as palavras "eval" ou "candidate", e nunca sabem da existência uns dos outros. Um único juiz pontua todas as saídas sob rótulos neutros, e a obediência à cadeia de instruções é avaliada a partir de quais arquivos cada candidato realmente leu, não do que ele afirma.

Leia você mesmo todas as saídas antes de aceitar o veredito. Se você discordar do juiz, desconfie da rubrica antes de desconfiar do seu julgamento.

**Armadilha:** não edite uma skill no meio de uma tarefa porque ela está se comportando mal. Corrija-a em um PR próprio e mantenha a tarefa andando. Uma edição de skill que é entregue misturada com trabalho de feature fica invisível para a revisão e impossível de avaliar.

A seguir: [Receitas e armadilhas](./10-recipes-and-pitfalls.md).

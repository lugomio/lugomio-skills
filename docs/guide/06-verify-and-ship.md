# Verifique o resultado e abra um PR

"Compila" não é evidência. O [princípio Prove It Works](../../skills/principles/principle-prove-it-works/SKILL.md) faz o agente checar o artefato real antes de relatar sucesso, e o seu trabalho é tornar "o artefato real" checável. Esta página cobre declarar uma condição de término, conferir um número medido, gerar uma skill de verificação para o seu app, verificar formalmente uma propriedade que os testes raramente alcançam, abrir o PR e conduzi-lo até o merge.

A verificação é o passo mais lento na maior parte do trabalho com agentes, porque é o passo que costuma esperar por um humano. Torne o agente capaz de fazê-la, e você deixa de ser o gargalo. Pule-a, e rodar mais agentes só rende mais trabalho não checado para revisar.

## Declare a condição de término logo de início

Coloque no primeiro prompt o que significa estar pronto, com as palavras que couberem:

```text
/lugom:dev adicione saída em json a este comando. a saída em texto continua idêntica byte a byte, o json é parseável, as duas rodam contra o projeto de exemplo. me mostre a evidência.
```

Agora o agente tem três checagens que pode rodar, não um humor a satisfazer. Quando a resposta voltar, ela deve trazer os comandos e as saídas exatos. Se uma checagem não pôde rodar, uma boa resposta diz "inconclusivo". Uma resposta confiante sem evidência é um sinal de alerta.

Case a checagem com a mudança:

- Uma mudança de CLI roda o comando real.
- Uma mudança de UI percorre o fluxo alterado no app em execução. Quando ela precisa bater pixel a pixel com uma referência, o [playbook Visual parity](../../skills/dev/dev/playbooks/visual-parity.md) compara capturas de tela com uma linha de base congelada em vez de julgar no olho.
- Um parser ou uma migração reexecuta uma entrada salva.
- Uma mudança de desempenho compara os perfis de antes e depois.
- Uma mudança de armazenamento lê de volta o valor gravado.

Peça a prova como um artefato que você mesmo pode inspecionar: o teste falhando e depois passando, um vídeo de antes e depois, o trace, a captura de tela. Se a correção já entrou, peça a mesma checagem de novo na main. Um artefato vale mais que uma explicação plausível, porque você pode contestá-lo sem refazer a execução inteira.

Para um diff pequeno em que você não confia de todo, [`/lugom:blast-radius`](../../skills/dev/blast-radius/SKILL.md) encontra o que ele pode quebrar em outro lugar. A skill encontra o único fato que torna a mudança segura e prova esse fato rodando código, não argumentando a favor dele.

## Confira um número medido com `/lugom:benchmark-checklist`

Um número de antes e depois é a evidência mais fácil de errar sem querer. Um cache quente, um build de debug em um dos lados ou um trabalho que nunca rodou dentro da região cronometrada podem, cada um, produzir um ganho convincente. Antes de relatar um número ou agir com base nele, digite:

```text
/lugom:benchmark-checklist confira o ganho de velocidade do export antes de ele ir para o pr
```

[`/lugom:benchmark-checklist`](../../skills/dev/benchmark-checklist/SKILL.md) faz sete perguntas e quer, para cada uma, evidência vinda de uma execução:

1. O que limita o número, e por que ele não é o dobro?
2. Todos os lados rodaram ajustados do jeito que a produção roda?
3. O resultado viola um limite físico, como a banda do disco ou o número de núcleos?
4. Alguma coisa deu erro ou devolveu saída errada?
5. Ele se reproduz em execuções alternadas, com mediana e faixa?
6. Ele importa de ponta a ponta, no caminho em que um usuário espera?
7. O trabalho de fato aconteceu dentro da região cronometrada?

O veredito volta como mais rápido, mais lento, sem diferença mensurável ou inconclusivo, com o número de execuções, a faixa e o limitador. Ele diz inconclusivo quando não consegue nomear o limitador ou quando um dos lados rodou sem ajuste. `/lugom:dev` já roda o checklist dentro dos playbooks Perf issue e Hillclimb, então você o digita quando mediu algo fora deles, ou quando o número de outra pessoa parece bom demais. É a forma prática do [princípio Explain the Number](../../skills/principles/principle-explain-the-number/SKILL.md).

## Crie uma skill de verificação do projeto

O item de UI acima esconde um requisito real. O agente precisa de um jeito em script de conduzir o seu app. Se o seu projeto já tem um, ótimo. Se não, rode:

```text
/lugom:create-verification-skill
```

[`/lugom:create-verification-skill`](../../skills/dev/create-verification-skill/SKILL.md) entrevista o repositório, não você. Ela descobre o que um usuário toca, como o app sobe localmente, o que pode conduzi-lo (primeiro um aparato existente, senão navegador e CDP, um PTY ou HTTP puro), que evidência prova o comportamento e se duas instâncias podem rodar lado a lado. Ela pergunta a você só o que o código não consegue responder.

Ela escreve `.claude/skills/verify-<app>/`, instruções voltadas ao agente com seções exatas de Launch, Doctor, Drive, Evidence e Cleanup, uma seção Helpers para qualquer script que ela entregue, além de um mapa de funcionalidades em `features/` que indexa o que o app faz e que resultado prova que cada funcionalidade funciona. A skill traz um [exemplo completo de mapa de funcionalidades](../../skills/dev/create-verification-skill/references/feature-map-example/), com um README de índice e um arquivo por funcionalidade usando os quatro H2 obrigatórios. Antes de entregar, o gerador prova a skill uma vez de ponta a ponta: sobe o app, roda a checagem de doctor, conduz uma funcionalidade, captura evidência, limpa e então confirma que a evidência sobreviveu à limpeza. Se essa prova falhar, não use a saída.

A partir daí, "verifique no app" é um passo que qualquer agente consegue executar, neste repositório, sem conversa de preparação. Cite a skill no prompt quando quiser a prova em uma forma específica:

```text
/lugom:dev construa a ação de arquivar em lote. use /verify-<app> para verificar suas mudanças e me mostre um vídeo e capturas de tela como prova.
```

```text
/lugom:dev reproduza isso com /verify-<app>. se reproduzir na main, corrija e me mostre um vídeo como prova.
```

Com a skill de verificação funcionando, um [`/lugom:swarm`](../../skills/dev/swarm/SKILL.md) pode dividir uma passada completa por entrada do mapa de funcionalidades e agregar os resultados. Um swarm de verificadores também confirma um ganho de desempenho em uma amostra grande o bastante, ou faz fuzzing do app atrás de regressões antes de um PR ser entregue.

Trate a skill de verificação como infraestrutura, não como algo descartável. Faça o commit dela, para que cada pessoa e cada agente do time conduza o app do mesmo jeito. Depois, [construa a alavanca](../../skills/principles/principle-build-the-lever/SKILL.md). Quando os agentes vivem escrevendo scripts descartáveis para clicar pelo app, peça uma pequena CLI de controle que a skill chame no lugar deles. Os agentes gastam menos tokens, e cada execução se torna repetível. Uma CLI que os agentes usam bem tem estas características:

- Poucos comandos componíveis, cada um fazendo trabalho de verdade, em vez de muitos comandos rasos.
- Uma opção `--dry-run` em tudo que for destrutivo.
- Subcomandos que revelam as funcionalidades aos poucos, em vez de todas de uma vez.
- Mensagens de erro que dizem o que fazer no lugar.
- Texto de `--help` rico.
- Saída legível por máquina, como JSON.

Já que você está aí, torne repetível também o ambiente de desenvolvimento: dados iniciais, usuários de teste e um comando que sobe o ambiente do mesmo jeito toda vez.

## Mantenha a skill de verificação honesta

Os apps mudam, e os mapas de funcionalidades ficam desatualizados. Rode isto pelo menos uma vez por dia, de preferência a partir de uma tarefa agendada, para que ninguém precise lembrar:

```text
/lugom:maintain-verification-skill
```

[`/lugom:maintain-verification-skill`](../../skills/dev/maintain-verification-skill/SKILL.md) audita a skill gerada: um leitor de código somente leitura por funcionalidade, em paralelo, e depois uma passada ao vivo que conduz cada funcionalidade mapeada. Ela termina em exatamente um de três resultados. `clean` significa cobertura completa e nada a entregar. `changed` significa um PR de correções provadas, restrito ao diretório da própria skill de verificação. `blocked` nomeia o bloqueio. Ela nunca edita código de produto. Se a passada ao vivo pegar uma regressão de produto, ela relata a regressão em vez de escondê-la com uma edição de documentação.

## Prove uma propriedade com uma skill de verificação formal

Uma skill de verificação prova os caminhos que você conduz. Alguns bugs vivem em caminhos que ninguém conduz: duas novas tentativas que se sobrepõem, um lock que expira no meio de uma escrita, uma mudança de estado que chega fora de ordem. Os testes raramente alcançam esses casos. Para código em que um bug desses custa caro, rode:

```text
/lugom:create-formal-verification-skill
```

[`/lugom:create-formal-verification-skill`](../../skills/dev/create-formal-verification-skill/SKILL.md) escolhe o alvo a partir do código: uma promessa que o código faz, em que uma quebra prejudica usuários e os testes raramente alcançam o caso que a quebra. Ela escolhe o alvo mais forte, não o mais fácil de verificar. Cite uma área ou um bug para começar por ali:

```text
/lugom:create-formal-verification-skill a lógica de lease e de novas tentativas dos jobs. um job nunca pode rodar duas vezes ao mesmo tempo.
```

A pergunta escolhe a ferramenta. Saber se eventos podem acontecer em uma ordem ruim combina com um model checker sobre um modelo pequeno do design, e TLA+ é o padrão para isso em qualquer linguagem. Saber se o código se comporta para toda entrada combina com um verificador que roda sobre o código. Se nenhum verificador roda na sua linguagem, o agente avisa e testa o código real com entradas geradas, não um modelo da função escrito à mão. Uma propriedade que precisa valer em qualquer tamanho pode exigir uma prova. O agente diz a você qual ferramenta escolheu e por quê.

Ela verifica uma propriedade e mostra essa propriedade falhando em uma variante quebrada do código, porque uma checagem que você nunca viu falhar não prova nada. Quando o código atual já quebra a propriedade, você recebe o contraexemplo como uma sequência curta de passos nos termos do seu código. A propriedade fica como foi enunciada, então o achado continua sendo um achado. O código de produto não muda, a menos que você peça.

Ela escreve uma skill local do projeto que diz ao próximo agente se uma mudança toca o código verificado, como rodar a checagem com um comando e como distinguir um bug real de um erro de modelagem. Antes de entregar, o gerador segue essa skill uma vez em uma mudança de rascunho que quebra a propriedade, e a checagem precisa pegá-la. A entrega diz o que foi verificado, com qual ferramenta e quais limites, o que a checagem encontrou e o que ela não cobre. Um resultado aprovado cobre o modelo ou o limite, não o sistema inteiro.

A skill também registra qual código cada checagem cobre e o commit em que a checagem bateu com ele pela última vez. Merges e refatorações que pulam a skill podem deixar a checagem passando sobre a descrição de um código que não existe mais. Depois deles, rode [`/lugom:maintain-formal-verification-skill`](../../skills/dev/maintain-formal-verification-skill/SKILL.md). Ela atualiza a verificação a partir do código, roda de novo, mostra que cada checagem atualizada ainda consegue falhar e diz a você se cada falha é um desvio da verificação ou um bug no código.

## Abra o PR

```text
/lugom:dev abra o pr. commits pequenos e ordenados, evidência na descrição.
```

O [playbook Opening a PR](../../skills/dev/dev/playbooks/opening-a-pr.md) trabalha a partir de um worktree, faz o rebase do trabalho em commits pequenos que podem entrar sozinhos, limpa o diff, escreve como corpo um resumo de um minuto e abre o PR pronto para revisão. Continuações empilhadas valem mais que uma branch que só cresce.

## Leve o PR até ficar pronto para merge com o Babysit

Um PR aberto começa a juntar bloqueios na hora. Checagens falham, revisores comentam, o trunk anda. Entregue essa agitação ao [playbook Babysit](../../skills/dev/dev/playbooks/babysit.md):

```text
/lugom:dev babysit neste pr. deixe tudo verde.
```

O Babysit observa o PR, com um observador embutido no GitHub ou com a CLI do Origin quando ela está disponível, e trata os bloqueios em ordem: conflitos, depois threads de revisão, depois CI. Ele nunca faz rebase nem force-push. Um conflito ou uma base desatualizada volta para você com a branch que precisa do rebase. A triagem de comentários é cética, porque humanos e bots registram achados reais e ruído na mesma lista. Um achado real ganha uma correção, e o ruído é descartado com a refutação publicada na thread. Quando você só quer o status, peça menos, e o Babysit responde sem iniciar o loop:

```text
/lugom:dev dê uma olhada no pr 123. tem algo pendente?
```

O Babysit para quando o PR está pronto para merge. Ele nunca faz o merge, mesmo com tudo verde, porque fazer o merge é outra decisão.

## Faça a pilha entrar com o Shipping

Verde não é o mesmo que seguro. Quando você estiver pronto para fazer a pilha entrar, diga:

```text
/lugom:dev faça a pilha entrar.
```

O [playbook Shipping](../../skills/dev/dev/playbooks/shipping.md) verifica cada PR de forma independente antes de armar qualquer coisa. Um agente novo por PR prova o comportamento ao vivo, e o agente que julga uma mudança nunca é o que a escreveu. Depois, o Shipping faz entrar só a sequência contígua verificada a partir de baixo, um PR por vez, pelo GitHub por padrão ou pelo Origin quando a CLI dele está disponível, e relata o primeiro PR que quebra a cadeia. Um PR verificado que está acima de um não verificado espera, porque fazer o merge dele puxaria a lacuna para baixo dele.

Próximo: [Rode o trabalho enquanto você dorme](./07-overnight.md).

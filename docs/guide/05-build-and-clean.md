# Construa a mudança e limpe o diff

Os playbooks de construção compartilham uma disciplina. Diga o que você observou e deixe o playbook exigir a evidência. Esta página mostra o que colocar no prompt de cada tarefa comum de construção e, depois, o hábito de limpeza que mantém os diffs revisáveis.

## Passe a cada playbook de construção o que você sabe

Um prompt de bug descreve o sintoma e pede uma reprodução primeiro:

```text
/lugom:dev este comando emite dois registros depois de uma nova tentativa. reproduza primeiro, depois corrija e verifique.
```

Um prompt de feature descreve o comportamento e o que não pode mudar:

```text
/lugom:dev adicione uma flag --json. a saída em texto continua idêntica byte a byte. verifique as duas formas.
```

Um prompt de refatoração fixa o comportamento antes de a estrutura se mover:

```text
/lugom:dev mova o parsing para um módulo só, zero mudança de comportamento. registre a saída atual primeiro e prove que ela não mudou depois.
```

Um prompt de desempenho traz a medição, não uma impressão:

```text
/lugom:dev a inicialização leva 1.8s nesta fixture. faça o trace, corrija a causa medida e me mostre o antes e o depois.
```

Cada um deles é roteado para o seu playbook ([Bug fix](../../skills/dev/dev/playbooks/bug-fix.md), [Feature](../../skills/dev/dev/playbooks/feature.md), [Refactoring](../../skills/dev/dev/playbooks/refactoring.md), [Perf issue](../../skills/dev/dev/playbooks/perf-issue.md)), e o playbook fornece os passos que você não digitou: reproduzir antes de corrigir, nomear o formato dos dados antes de implementar, fixar o comportamento antes de reestruturar, fazer o profiling antes de otimizar.

Para a melhoria contínua de um único número, existe o [playbook Hillclimb](../../skills/dev/dev/playbooks/hillclimb.md). Dê a ele a métrica, uma meta e um piso de tentativas, e ele roda em loop uma hipótese por vez, com um aparato de medição congelado. Ele mantém os ganhos e reverte todo o resto.

Os dois playbooks de desempenho rodam [`/lugom:benchmark-checklist`](../../skills/dev/benchmark-checklist/SKILL.md) nos seus números. O Perf issue confere a linha de base e todo número depois dela, e o Hillclimb confere o aparato antes de congelá-lo. [Verifique e entregue](./06-verify-and-ship.md#confira-um-número-medido-com-lugombenchmark-checklist) mostra quando digitar isso você mesmo.

Às vezes você quer a causa antes de qualquer correção. Para um sintoma ao vivo, como um vazamento, uma CPU girando em ociosidade ou uma falha visual, o [playbook Runtime forensics](../../skills/dev/dev/playbooks/runtime-forensics.md) instrumenta o processo em execução. Para um perfil que você já capturou, o [playbook Trace forensics](../../skills/dev/dev/playbooks/trace-forensics.md) lê o artefato e mapeia o frame quente para o código-fonte. Os dois devolvem um diagnóstico, não uma correção:

```text
/lugom:dev aqui está um cpuprofile da inicialização lenta. me diga para onde vai o tempo e quais linhas do código são responsáveis. sem correção por enquanto.
```

## Escreva primeiro o teste que falha com `/lugom:tdd`

Quando um bug tem um caminho de teste local e barato, o prompt inteiro pode ter duas palavras:

```text
/lugom:tdd implemente
```

Dentro do contexto, isso basta. [`/lugom:tdd`](../../skills/dev/tdd/SKILL.md) escreve o menor teste que falha pelo motivo pretendido, depois a correção, depois roda o teste de novo. Se um teste exigir uma montagem ampla de aparato ou mocks frágeis, a skill avisa e usa a checagem executável mais próxima. Não force um teste onde um comando real é evidência mais forte.

## Carregue as regras de TypeScript pelo nome

[`typescript-best-practices`](../../skills/dev/typescript-best-practices/SKILL.md) transforma os princípios do sistema de tipos em regras concretas: uniões discriminadas, `unknown` nas fronteiras, variantes exaustivas, tipos derivados de schema. Ela não carrega sozinha, então digite `/lugom:typescript-best-practices` quando uma tarefa tocar em arquivos `.ts` ou `.tsx`.

## Limpe antes de fazer o commit

O [playbook Opening a PR](../../skills/dev/dev/playbooks/opening-a-pr.md) roda `/lugom:deslop` no diff antes de cada commit, e a skill dev aplica [`/lugom:unslop`](../../skills/dev/unslop/SKILL.md) à descrição do PR e aos corpos dos commits. `/lugom:deslop` faz parte do lugom. Você também pode pedir o mesmo resultado em palavras simples: remover comentários que narram, guardas sem fundamento, caminhos mortos de compatibilidade e edições não relacionadas.

Para prosa, `/lugom:unslop` recebe um alvo e as regras extras que você tiver:

```text
/lugom:unslop as mudanças do readme, sem travessões
```

Você vai criar a sua própria taquigrafia. A skill entende bem a intenção em prompts secos como `unslop nisso, enxuga`.

## Tire os comentários com `/lugom:no-comments`

Os comentários precisam de uma passada própria, e não do agente que os escreveu. Um autor defende os seus comentários do mesmo jeito que você defenderia os seus. Então, antes da revisão, entregue-os a olhos novos:

```text
/lugom:no-comments o diff
```

[`/lugom:no-comments`](../../skills/dev/no-comments/SKILL.md) inicia o [Comment Sicko](../../agents/comment-sicko.md), um revisor somente leitura com uma lista curta do que fica: cabeçalhos de licença, comentários de documentação em uma API pública, links que explicam o que o código não consegue, comportamento imposto por uma dependência externa que você não pode remodelar. Todo o resto sai. Uma surpresa no seu próprio código não ganha essa passagem. O comentário volta como um sinal de refatoração, e `/lugom:no-comments` corrige na causa raiz os sinais que aceita. Quando um comentário afirma uma restrição, "não remova", a skill oferece codificar a afirmação como um tipo, um teste ou uma regra de lint. De um jeito ou de outro, o comentário sai.

Vale manter clara a divisão de trabalho. `/lugom:deslop` tira a enrolação do código, `/lugom:unslop` tira da prosa, e `/lugom:no-comments` entrega os comentários a um revisor que não os escreveu.

**Armadilha:** limpeza não é acabamento opcional. Um diff com comentários que narram e peso morto defensivo parece inacabado para quem revisa, e o código a mais é onde o próximo bug se esconde. Se o diff parecer inchado, diga `deslop nisso` antes do commit, não depois que a revisão apontar.

Próximo: [Verifique e entregue](./06-verify-and-ship.md).

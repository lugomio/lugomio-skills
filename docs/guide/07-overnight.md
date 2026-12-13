# Rode o trabalho enquanto você dorme

Esta é a recompensa por tudo o que veio antes. Um agente em quem você confia para verificar o próprio trabalho é um agente que você pode deixar sozinho com uma tarefa difícil. O que torna isso seguro não é esperança. É uma condição de término checável, um worktree isolado ou um subagente em worktree próprio, e um log de decisões que você audita de manhã.

## Conquiste a confiança antes do loop

Um loop em que você não confia só produz trabalho não checado mais rápido, e a bagunça se acumula a cada iteração. Antes de deixar um rodando, confira se ele fez por merecer:

- Você já fez a tarefa uma vez à mão, ou viu um agente fazê-la, então sabe como é um bom resultado.
- O agente tem as ferramentas e os sinais que você mesmo usaria: a skill de verificação, o profiler, os logs.
- Cada etapa prova o seu trabalho e pode parar a linha quando o trabalho não atinge o padrão.
- Você leu algumas transcrições e transformou as falhas repetidas em ferramentas, skills ou checagens.

Torne o loop autônomo só depois que os quatro pontos valerem. Até lá, rode-o enquanto você observa.

## O contrato da noite

Uma boa passagem de bastão tem o objetivo, a condição de término, as permissões e uma saída de emergência. Ela não precisa ser longa:

```text
/lugom:dev vou dormir. migre todos os chamadores para o novo parser em um worktree novo a partir de <base>.
pronto significa zero chamadores antigos, todas as fixtures do parser passando, api antiga apagada.
mantenha um log de decisões. não me pergunte antes de fazer commit.
/loop até terminar. se você travar de verdade depois de algumas horas, pare e escreva o motivo.
```

Veja o que cada linha compra para você:

- "vou dormir" é uma sobreposição de sessão. O agente para de perguntar e segue em frente.
- "pronto significa..." transforma o objetivo em checagens que toda iteração pode rodar.
- "worktree novo a partir de `<base>`" impede que a execução colida com qualquer outra coisa que você tenha aberta.
- "não me pergunte antes de fazer commit" responde de antemão à permissão em que o agente travaria.
- `/loop` é o mecanismo embutido de despertar do Claude Code, não uma skill do lugom. O [playbook Autonomous run](../../skills/dev/dev/playbooks/autonomous-run.md) o usa para checar de novo a condição de término em eventos ou em um intervalo fixo.
- A saída de emergência deixa o agente parar em um beco sem saída genuíno e escrever o motivo, o que é melhor que oito horas de reinterpretação criativa do objetivo.

Como você vai revisar esse trabalho depois de se afastar, `/lugom:dev` o roteia por [`/lugom:figure-it-out`](../../skills/dev/figure-it-out/SKILL.md), que desenha as fases da execução antes de qualquer código e já conecta o log de decisões.

Para parar uma execução de propósito, diga ao agente para pausar, ou que você está prestes a ficar offline ou a reiniciar o Claude Code. O [playbook Pause safely](../../skills/dev/dev/playbooks/pause-safely.md) termina o passo atual ou recua dele, faz o commit de um ponto de controle de trabalho em andamento e escreve uma nota de retomada. Uma conversa nova retoma o trabalho a partir dessa nota pelo playbook Session pickup. Dizer "continue" nunca dispara uma pausa.

## O que o loop faz a noite toda

```mermaid
flowchart TD
    A[Checar a condição de término] --> B[Fazer a menor mudança justificada]
    B --> C[Verificar contra o artefato real]
    C --> D{Progresso?}
    D -->|Sim| E[Commit]
    D -->|Não| F[Descartar]
    E --> G[Registrar uma linha de decisão]
    F --> G
    G --> A
```

Uma mudança, uma checagem, uma linha no log, a cada iteração. As mudanças que não ajudaram são descartadas, não ficam de carona. Um platô significa mudar de rumo, não parar, e a condição de término nunca afrouxa em silêncio para declarar vitória.

## A auditoria da manhã

[`/lugom:show-me-your-work`](../../skills/dev/show-me-your-work/SKILL.md) é o que torna a execução revisável. Cada linha registra a hora, a fase, a decisão, o motivo, um ponteiro para a evidência e o resultado, em um TSV em `decisions.tsv` (ou `.audit/<task-slug>.tsv` quando várias execuções compartilham um diretório). Ele fica local por padrão. Faça o commit dele quando o trabalho for ambicioso o bastante para que um revisor precise do rastro para confiar no resultado.

Quando você voltar, peça a execução em forma de revisão:

```text
/lugom:show-me-your-work me atualize sobre o que você fez ontem à noite
```

Antes de devolver o resumo, a skill inicia um revisor em outro modelo para ler o rastro e a transcrição, e a resposta termina com uma seção Atenção que lista o que merece o seu escrutínio. Leia essa seção primeiro, depois as linhas do log para as quais ela aponta. Você está auditando decisões, não relendo a noite inteira.

Para um status rápido em vez de uma auditoria, rode [`/lugom:ketchup`](../../skills/dev/ketchup/SKILL.md) na conversa que executou o trabalho. Ela só lê, e conta em palavras simples o que mudou desde a sua última mensagem, com as capturas de tela e os pequenos diagramas que o trabalho produziu. Depois, lista cada decisão que espera por você, como um merge, uma aprovação ou uma escolha entre opções, com a escolha dela, a evidência e o risco, para que você decida só pela resposta.

## Quando a noite tem uma fila, não uma tarefa

O contrato acima leva uma tarefa a uma condição de término. Algumas noites têm mais: uma fila de mudanças independentes ou um programa inteiro. Dois playbooks e uma skill ampliam a mesma confiança.

O [Autopilot-full](../../skills/dev/dev/playbooks/autopilot-full.md) leva uma fila de PRs independentes até o merge. Cada PR ganha um agente dono que o carrega da construção ao merge, e nenhum dono faz o merge com base no próprio veredito. Um swarm de verificadores novos checa o head que o dono declarou pronto. Um rebase posterior ou uma correção pequena ganha um verificador novo, e só um comportamento novo ou um diff novo e grande chama o swarm completo outra vez. Só um veredito limpo sobre o patch que entra autoriza o merge:

```text
/lugom:dev autopilot completo nesta fila. cada item é independente. quero todos com merge feito até de manhã.
```

O [Autopilot-stack](../../skills/dev/dev/playbooks/autopilot-stack.md) é o Autopilot-full sem o merge. Você acorda com PRs verificados, cada um com o seu veredito, e você mesmo revisa e faz cada um entrar. Um PR só se empilha sobre um PR do qual depende. Escolha-o no lugar do Autopilot-full quando quiser os seus próprios olhos no trabalho antes de qualquer merge:

```text
/lugom:dev autopilot nestas cinco mudanças, mas sem merge. eu faço entrar de manhã.
```

Um programa inteiro, como uma migração por muitos pacotes, não tem playbook próprio. `/lugom:dev` roteia trabalho grande ou transversal para [`/lugom:figure-it-out`](../../skills/dev/figure-it-out/SKILL.md), que desenha uma execução rigorosa para ele:

```text
/lugom:dev migre todos os pacotes para o novo store. cuide disso até cada um estar convertido e com merge feito. eu passo para ver duas vezes por dia.
```

## Rode vários projetos em paralelo

O Claude Code não tem um recurso de Projects com um coordenador persistente. O equivalente é uma sessão que faz o papel de coordenadora. A coordenadora não escreve código. Ela dirige subagentes, cada um em worktree próprio, e o trabalho continua enquanto a sessão seguir rodando. Comece os seus prompts à coordenadora com `/lugom:dev`, e os subagentes que ela inicia seguem os playbooks. Cada agente que ela inicia lê primeiro o [`worker.md`](../../skills/dev/dev/worker.md), então os workers mantêm o padrão definido no início, decidem o que é reversível em vez de perguntar a você e abrem PRs prontos para revisão.

Alguns hábitos ajudam:

- Dê a cada frente de trabalho a sua própria sessão coordenadora, como uma feature, uma migração, um esforço de desempenho ou uma limpeza de dívida técnica. Várias podem rodar lado a lado.
- Traga o contexto das conversas relacionadas, inclusive as já encerradas, com `/lugom:recall`. Ele vira contexto para os agentes daquela frente.
- Dê a cada PR um swarm de verificação antes do merge, e deixe o Autopilot-stack ou o Autopilot-full carregar a fila.
- Peça à coordenadora um plano apoiado em dados, e faça com que ela responda às perguntas em aberto com protótipos antes de perguntar a você.

Um único prompt pode carregar uma frente inteira, da pesquisa à execução:

```text
/lugom:dev refatore este repositório para a arquitetura ficar mais amigável a agentes. use /lugom:correct e /lugom:architect em commits e comentários de revisão antigos para achar os erros que os agentes mais cometem aqui. use /lugom:recall para trazer contexto de conversas passadas. responda às perguntas em aberto com protótipos em vez de me perguntar. volte com um plano apoiado em dados reais. quando eu aprovar, execute com autopilot-stack ou autopilot-full, e me pergunte qual.
```

## Deixe os loops começarem sozinhos

Todo loop acima ainda espera que você o inicie. Uma tarefa agendada ou disparada por evento elimina esse passo. A manutenção de software se divide em etapas que combinam bem com isso: fazer a triagem de um relato, reproduzi-lo, corrigi-lo, verificar a correção. Duas regras mantêm uma linha dessas confiável:

- Toda etapa pode parar a linha. A triagem pode decidir que o relato é comportamento esperado, a reprodução pode não conseguir reproduzi-lo, e quem corrige pode julgar a mudança arriscada demais. Cada um desses resultados é útil, porque impede que trabalho ruim chegue à etapa seguinte, onde custa mais desfazer.
- Toda etapa entrega evidência. A reprodução anexa capturas de tela e vídeo do estado quebrado, e a correção anexa a prova de antes e depois. Um humano pode então conferir que o agente corrigiu a coisa certa antes de ler uma linha de código.

O lugom não traz um pacote de automações pronto para isso. No Claude Code, monte a linha com tarefas agendadas na nuvem, uma por etapa.

**Armadilha:** uma duração não é uma condição de término. "trabalhe nisso por 4 horas" não dá ao agente nada para checar, e você vai acordar com quatro horas de movimento em vez de um resultado. Dê ao `/loop` um predicado que possa passar ou falhar.

Próximo: [Conduza com nomes de princípios](./08-principles.md).

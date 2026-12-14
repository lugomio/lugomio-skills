---
name: swarm
description: "Distribua N workers em paralelo, recolha os resultados e devolva um único relatório. Use com /swarm, 'swarm nisto', ou para cobertura paralela, corridas, baterias de testes e exploração."
disable-model-invocation: true
---

# Swarm

## Início

Antes de iniciar qualquer coisa, abra uma lista de tarefas com uma entrada por fase.

1. Enquadrar
2. Distribuir
3. Agregar
4. Relatar

## Fase A: Enquadrar

1. Declare o predicado de pronto e o artefato ou relatório que o swarm precisa devolver.
2. Escolha a forma. Você pode dividir o trabalho em fatias, pôr N workers em corrida com briefings idênticos, ou misturar as duas coisas. Em uma corrida ou em uma forma mista, declare `first pass`, `rank all` ou `best-of` antes de iniciar.
3. Escolha o modelo dos workers pela linha `swarm workers` de `~/.claude/rules/lugom-models.md`. Se a regra não existir ou essa linha faltar, use `opus high`. Se o valor for `auto` ou `inherit-parent`, omita `model`, para que os workers rodem no modelo do pai. Se a ferramenta Agent rejeitar um modelo, use o padrão e avise que fez isso. Se ela rejeitar o padrão, use o modelo válido mais próximo que a mensagem de erro indicar. Em uma corrida de modelos, diga antes qual é o modelo de cada braço. Escolha o nível de raciocínio de cada subagente de acordo com o trabalho, seguindo a seção Subagentes da skill **dev**.
4. Decida onde cada worker trabalha pela seção Isolamento da skill **dev**. Workers que só leem, verificam ou medem ficam no checkout atual. Workers que escrevem em arquivos diferentes dividem o checkout, e o briefing de cada um lista os arquivos que são dele. Workers que escrevem nos mesmos arquivos, como em uma corrida, ganham `isolation: "worktree"`. Um worker que precisa de um commit diferente do atual também. Quando os workers verificam ou medem commits, cada briefing diz os SHAs exatos. Um briefing de medição também diz o método (quantidade de amostras, o que é uma amostra, a ordem). O worker registra os SHAs e o método no resultado.

## Fase B: Distribuir

Inicie todos os N workers em uma única mensagem, com `subagent_type: "general-purpose"`, o modelo do passo 3 e o isolamento do passo 4. Se o valor do modelo for `auto` ou `inherit-parent`, não defina o modelo.

Quando um worker em worktree precisar partir de uma branch enviada que não é a padrão, mande o worker fazer checkout dessa branch primeiro.

Todo briefing precisa fazer sentido sozinho. Inclua o objetivo, o escopo, a fatia ou o braço de corrida exato, como verificar e o que relatar. Os relatórios usam `PASS`, `ISSUES` ou `BLOCKED`, com evidência. Um worker que consegue provar um defeito relata `ISSUES` e lista todos os problemas que consegue provar, não só o primeiro.

Se um worker desistir, siga com N-1 e anote isso.

## Fase C: Agregar

Leia os resultados finais. Se um resultado não registra os SHAs e o método que o briefing dele pediu, descarte esse resultado e inicie o worker de novo, uma vez. Se falhar pela segunda vez, registre uma lacuna. Uma lacuna não conta como aprovação. Em cobertura, toda fatia exigida precisa de um resultado. Em uma corrida, aplique a regra de seleção que você declarou antes. Use first pass, rank all ou best-of. Não cole a saída bruta dos workers. Se os workers dividiram o checkout, rode a camada rápida do conjunto e faça os commits você mesmo. Apague os worktrees que o swarm criou.

## Fase D: Relatar

Devolva um único relatório consolidado na conversa. Ele tem uma tabela de resultados, os problemas em uma linha cada, as lacunas ou desistências e a regra de corrida, quando houve corrida.

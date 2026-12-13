---
name: swarm
description: "Distribua N workers paralelos, colha os resultados e devolva um único relatório. Use com /swarm, 'swarm nisto', ou para cobertura paralela, corridas, baterias de testes e exploração."
disable-model-invocation: true
---

# Swarm

## Início

Abra uma lista de tarefas com uma entrada por fase antes de iniciar qualquer coisa.

1. Enquadrar
2. Distribuir
3. Agregar
4. Relatar

## Fase A: Enquadrar

1. Declare o predicado de pronto e o artefato ou relatório que o swarm precisa devolver.
2. Escolha a forma. Particione em fatias, ponha N workers em corrida com briefings idênticos, ou misture os dois. Para uma corrida ou forma mista, declare `first pass`, `rank all` ou `best-of` antes de iniciar.
3. Escolha o modelo dos workers pela linha `swarm workers` de `~/.claude/rules/lugom-models.md`. Se a regra ou essa linha faltar, use `opus high`. Para `auto` ou `inherit-parent`, omita `model`, para que os workers rodem no modelo do pai. Se a ferramenta Agent rejeitar um modelo, use o padrão e diga que fez isso. Se ela rejeitar o padrão, use o modelo válido mais próximo que a mensagem de erro indicar. Para uma corrida de modelos, nomeie de antemão o modelo de cada braço. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**.
4. Dê a cada worker a própria saída gravável quando ele escreve. Quando os workers verificam ou medem commits, cada briefing nomeia os SHAs exatos. Um briefing de medição também nomeia o método (quantidade de amostras, o que é uma amostra, a ordem). O worker registra os dois no resultado.

## Fase B: Distribuir

Inicie todos os N workers em uma única mensagem, com `subagent_type: "general-purpose"`, `isolation: "worktree"` e o modelo do passo 3, sem definir para `auto` ou `inherit-parent`. Omita `isolation` só quando o worker precisar de acesso a algo que só existe no checkout atual.

Quando um worker precisar partir de uma branch enviada que não é a padrão, mande-o fazer checkout dela primeiro.

Todo briefing se sustenta sozinho. Inclua o objetivo, o escopo, a fatia ou o braço de corrida exato, como verificar e o que relatar. Os relatórios usam `PASS`, `ISSUES` ou `BLOCKED`, com evidência. Um worker que consegue provar um defeito relata `ISSUES` e lista todo problema que consegue provar, não só o primeiro.

Se um worker desistir, prossiga com N-1 e anote.

## Fase C: Agregar

Leia os resultados finais. Descarte um resultado que não registre os SHAs e o método que o briefing dele nomeia, e inicie esse worker de novo uma vez. Depois de uma segunda falha, registre uma lacuna. Uma lacuna não conta como aprovação. Para cobertura, toda fatia exigida precisa de um resultado. Para uma corrida, aplique a regra de seleção declarada de antemão. Use first pass, rank all ou best-of. Não cole despejos brutos dos workers.

## Fase D: Relatar

Devolva um único relatório consolidado na conversa, com uma tabela de resultados, os problemas em uma linha cada, as lacunas ou desistências e a regra de corrida quando usada.

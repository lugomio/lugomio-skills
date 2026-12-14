---
name: work-log
description: "Mantenha um rastro de decisões que dá para revisar, em trabalho longo ou sem supervisão: um log TSV com uma linha por decisão (o quê, por quê, evidência, resultado). Por padrão o log fica local. Faça commit do log quando um revisor precisar do rastro para confiar no resultado. Use com /work-log, em execuções autônomas ou de várias fases, ou em trabalho que uma pessoa revisa depois de ter se afastado."
disable-model-invocation: true
---

# Work log

Mantenha um único log canônico.

## O formato

Um único arquivo TSV, com uma linha por decisão. Cada célula fica em uma linha só. A evidência é um ponteiro, não prosa.

Para começar um log limpo, copie `references/decision-log-template.tsv` (a linha de cabeçalho). Colunas:

- **ts.** Data e hora em ISO8601.
- **phase.** A fase ou a frente de trabalho.
- **decision.** O que foi escolhido ou feito, em uma linha.
- **why.** A razão, em palavras simples. Se um princípio motivou a decisão, diga isso com clareza, não com uma etiqueta de jargão.
- **evidence.** Um link ou caminho que prova: SHA de commit, número de PR, `file:line`, ou o caminho de um artefato, trace ou captura de tela. Nunca um parágrafo.
- **result.** O resultado ou o estado do predicado: `tests green`, `reverted`, `pixel-diff 0`, `INCONCLUSIVE`, `open`.

Um exemplo, em linguagem direta, para que um revisor consiga ler de relance.

```
ts	phase	decision	why	evidence	result
2026-05-24T09:02:00Z	frame	contei o trabalho primeiro, cerca de 100 componentes e umas 75 horas	queria saber o tamanho antes de começar uma execução longa	commit 3a9f1c2	achei 5 coisas a resolver antes de começar
2026-05-24T09:40:00Z	harness	tirei capturas de tela da versão antiga antes de mudar qualquer coisa	para comparar o antigo com o novo e pegar qualquer mudança visual	scripts/snapshot.sh, baseline/	salvei 120 capturas de referência
2026-05-24T11:15:00Z	widget	movi os estilos do widget sem mudar a aparência dele	manter a mudança pequena e o resultado idêntico	commit 7c21e0a, pixel-diff 0	idêntico na aparência, testes passam
2026-05-24T12:30:00Z	widget	joguei fora o trabalho de um ajudante porque as capturas dele estavam em branco	chequei os arquivos reais em vez de confiar no resumo dele	worktree reset	revertido, apertei as instruções para a próxima vez
```

## Registrando uma linha

Escreva cada entrada do jeito que você contaria a um colega o que fez. Use palavras simples e ações concretas, sem linguagem de IA nem jargão abstrato (a skill **unslop** vale também para o texto do log).

Use o helper `scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>`. Ele carimba o `ts` e escreve o cabeçalho no primeiro uso. Também remove tabs e quebras de linha perdidos e põe uma aspa simples na frente de qualquer célula que comece com `=`, `+`, `-` ou `@`. Um `printf` simples que acrescenta uma linha também funciona. Nesse caso, cuide você desses mesmos bytes se as células vierem de texto gerado ou fornecido por usuário.

Registre pontos de decisão e checkpoints, não toda ação. Vale registrar: uma bifurcação em que você escolheu um caminho, uma unidade concluída com o resultado da verificação, uma mudança de rumo ou reversão com o que a provocou, um bloqueio que apareceu, uma barreira consertada. Em execuções em ciclo, registre uma linha por iteração. Deixe de fora o trivial e o evidente.

Uma execução é uma conversa de agente, incluindo os turnos posteriores dessa conversa e qualquer resumo dela. Uma retomada, um agente substituto ou uma conversa nova começa uma execução nova. Quando uma execução acrescenta linhas a um log que já tem linhas, a primeira linha que ela escreve tem a fase `start`. O mesmo vale para a primeira linha que ela escreve depois de uma linha `start` de outra execução. Por isso, uma execução que volta a um log em um turno posterior lê primeiro as últimas linhas do log, para ver se outra execução escreveu nesse meio-tempo. Uma linha `start` diz a faixa de `ts` das linhas anteriores a ela que esta execução não escreveu. A evidência dessa linha identifica esta execução, por exemplo pelo id do agente. Não use a fase `start` para mais nada.

## Onde ele vive

Por padrão, o log é um artefato de trabalho e não entra em commit. Mantenha o log em `decisions.tsv` no diretório de trabalho, ou em `.audit/<task-slug>.tsv` quando vários esforços rodam ao mesmo tempo. Deixe o log fora do git.

Só faça commit do log quando o trabalho for ambicioso a ponto de um revisor precisar do rastro para confiar no resultado.

## Regras

- Só acréscimo. Se uma decisão estava errada, escreva uma linha nova que substitui a antiga. Nunca edite nem apague o histórico.
- Prefira evidência produzida por scripts commitados a peças avulsas feitas à mão (o princípio **encode-lessons-in-structure**).

## Audite o log contra a transcrição

No fim da execução, antes de devolver, cheque se o log disse a verdade. Leia a transcrição desta execução na pasta de transcrições do workspace ativo (`~/.claude/projects/<slug>/`). Não varra `~/.claude/projects/*/`, porque isso lê conversas privadas que não têm relação com o trabalho. Compare as linhas desta execução com o que aconteceu de verdade. Cada trecho de linhas desta execução começa em uma das linhas `start` dela, ou na primeira linha do log se foi esta execução que criou o log. O trecho termina na próxima linha `start` de outra execução:

- Cheque se toda linha corresponde a uma decisão ou ação real.
- Cheque se a evidência de cada linha resolve e mostra o que a linha afirma.
- Se uma bifurcação, uma mudança de rumo ou uma abordagem abandonada moldou o trabalho mas não está registrada, isso é uma lacuna. Adicione a linha que falta.

Corrija o log, não a história. A auditoria nunca edita nem remove uma linha, nem mesmo uma linha inventada. Se uma linha não registra nem uma decisão real nem uma ação real, ou se a afirmação ou a evidência dela está errada, adicione uma linha que a substitui. A linha nova diz o que aconteceu de verdade e traz um ponteiro que resolve. Esta auditoria não checa linhas fora dos trechos desta execução. Se o próprio trabalho desta execução mostrar que uma dessas linhas de fora está errada, substitua essa linha como você faria com qualquer decisão errada.

## Revisão do rastro por outro modelo

Antes de devolver, inicie um subagente em um modelo diferente do modelo que fez o trabalho. Revisar o próprio trabalho não substitui essa revisão. O subagente lê o rastro de auditoria e a transcrição da execução. Depois ele aponta aquilo a que o usuário deve prestar atenção. O subagente não refaz o trabalho. Ele faz uma varredura atrás do que ficou abaixo do ideal ou é arriscado. Escolha o nível de raciocínio de cada subagente de acordo com o trabalho, seguindo a seção Subagentes da skill **dev**.

- Decisões registradas com evidência fraca ou sem evidência.
- Passos de verificação que foram pulados, ou que foram alegados sem prova na transcrição.
- Escolhas que parecem arriscadas olhando para trás (prematuras, que aumentam o escopo, que encobrem um sintoma).
- Lacunas que o usuário deixaria passar em uma leitura rápida.

Toda resposta de uma execução que produziu um rastro termina com uma seção "Atenção". Comece com o modelo do revisor em uma linha própria (`reviewed by <model>`). Depois liste cada ponto de atenção, apontando para linhas ou momentos específicos. "Sem sinalizações" é um valor válido para a lista. Para o nome do modelo, não é.

## Revisando o rastro

Leia de cima para baixo, siga os ponteiros de evidência e confira por amostragem. O GitHub mostra um TSV commitado como tabela. Em um terminal, `column -s$'\t' -t decisions.tsv` mostra a tabela.

## Compondo esta skill

As outras skills mandam o rastro de auditoria delas para cá, em vez de inventar um formato próprio. Cite esta skill pelo nome e deixe que ela seja a dona do formato. Não repita as colunas.

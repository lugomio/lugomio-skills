---
name: show-me-your-work
description: "Mantenha um rastro de decisões revisável para trabalho longo ou sem supervisão: um log TSV com uma linha por decisão (o quê, por quê, evidência, resultado). Local por padrão; faça commit dele quando um revisor precisar do rastro para confiar no resultado. Use com /show-me-your-work, em execuções autônomas ou de várias fases, ou em trabalho que um humano revisa depois de se afastar."
disable-model-invocation: true
---

# Show me your work

Mantenha um único log canônico.

## O formato

Um único arquivo TSV, uma linha por decisão. As células ficam em uma linha só. A evidência é um ponteiro, não prosa.

Copie `references/decision-log-template.tsv` (a linha de cabeçalho) para começar um log limpo. Colunas:

- **ts.** Data e hora em ISO8601.
- **phase.** A fase ou frente de trabalho.
- **decision.** O que foi escolhido ou feito, em uma linha.
- **why.** A razão em palavras simples. Se um princípio a motivou, diga isso com clareza, não como uma etiqueta de jargão.
- **evidence.** Um link ou caminho que prova: SHA de commit, número de PR, `file:line`, ou o caminho de um artefato, trace ou captura de tela. Nunca um parágrafo.
- **result.** O resultado ou o estado do predicado: `tests green`, `reverted`, `pixel-diff 0`, `INCONCLUSIVE`, `open`.

Um exemplo, em linguagem direta, para que um revisor o leia de relance.

```
ts	phase	decision	why	evidence	result
2026-05-24T09:02:00Z	frame	contei o trabalho primeiro, cerca de 100 componentes e umas 75 horas	queria saber o tamanho antes de começar uma execução longa	commit 3a9f1c2	achei 5 coisas a resolver antes de começar
2026-05-24T09:40:00Z	harness	tirei capturas de tela da versão antiga antes de mudar qualquer coisa	para comparar o antigo com o novo e pegar qualquer mudança visual	scripts/snapshot.sh, baseline/	salvei 120 capturas de referência
2026-05-24T11:15:00Z	widget	movi os estilos do widget sem mudar a aparência dele	manter a mudança pequena e o resultado idêntico	commit 7c21e0a, pixel-diff 0	idêntico na aparência, testes passam
2026-05-24T12:30:00Z	widget	joguei fora o trabalho de um ajudante porque as capturas dele estavam em branco	chequei os arquivos reais em vez de confiar no resumo dele	worktree reset	revertido, apertei as instruções para a próxima vez
```

## Registrando uma linha

Escreva cada entrada do jeito que você contaria a um colega o que fez. Palavras simples, ações concretas, sem linguagem de IA nem jargão abstrato (a skill **unslop** vale também para o texto do log).

Use o helper `scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>`. Ele carimba o `ts`, escreve o cabeçalho no primeiro uso, remove tabs e quebras de linha perdidos e prefixa com uma aspa simples qualquer célula que comece com `=`, `+`, `-` ou `@`. Um `printf` simples que acrescenta uma linha também funciona, mas cuide desses mesmos bytes se as células vierem de texto gerado ou fornecido por usuário.

Registre pontos de decisão e checkpoints, não toda ação: uma bifurcação escolhida, uma unidade concluída com o resultado da verificação, uma mudança de rumo ou reversão com o gatilho dela, um bloqueio exposto, uma barreira consertada. Em execuções em ciclo, uma linha por iteração. Dispense o trivial e o evidente.

Uma execução é uma conversa de agente, incluindo os turnos posteriores dela e qualquer resumo dela. Uma retomada, um agente substituto ou uma conversa nova começa uma execução nova. Quando uma execução acrescenta a um log que já tem linhas, a primeira linha dela tem a fase `start`, e também a primeira linha dela depois de uma linha `start` de outra execução. Assim, uma execução que volta a um log em um turno posterior lê primeiro as últimas linhas do log, para ver se outra execução escreveu desde então. Uma linha `start` nomeia a faixa de `ts` das linhas anteriores a ela que esta execução não escreveu, e a evidência dela nomeia esta execução, por exemplo pelo id do agente. Não use a fase `start` para mais nada.

## Onde ele vive

Por padrão, o log é um artefato de trabalho, sem commit. Mantenha-o em `decisions.tsv` no diretório de trabalho, ou em `.audit/<task-slug>.tsv` quando vários esforços rodam ao mesmo tempo, e deixe-o fora do git.

Faça commit dele só quando o trabalho for ambicioso o bastante para que um revisor precise do rastro para confiar no resultado.

## Regras

- Só acréscimo. Uma decisão errada ganha uma linha nova que a substitui. Nunca edite nem apague o histórico.
- Prefira evidência produzida por scripts commitados a peças avulsas feitas à mão (a skill de princípio **encode-lessons-in-structure**).

## Audite o log contra a transcrição

No fim da execução, antes de devolver, cheque se o log disse a verdade. Leia a transcrição desta execução na pasta de transcrições do workspace ativo (`~/.claude/projects/<slug>/`). Não varra `~/.claude/projects/*/`. Isso lê conversas privadas não relacionadas. Percorra as linhas desta execução contra o que de fato aconteceu. Cada trecho delas começa em uma das linhas `start` desta execução, ou na primeira linha se esta execução criou o log, e termina na próxima linha `start` de outra execução:

- Cheque se toda linha corresponde a uma decisão ou ação real.
- Cheque se a evidência de cada linha resolve e mostra o que a linha afirma.
- Uma bifurcação, mudança de rumo ou abordagem abandonada que moldou o trabalho mas não está registrada é uma lacuna. Adicione-a.

Corrija o log, não a história. A auditoria nunca edita nem remove uma linha, nem mesmo uma inventada. Quando uma linha não registra nem uma decisão real nem uma ação real, ou quando a afirmação ou a evidência dela está errada, adicione uma linha que a substitui, com o que de fato aconteceu e um ponteiro que resolve. Esta auditoria não checa linhas fora dos trechos desta execução. Se o próprio trabalho desta execução mostrar que uma delas está errada, substitua-a como qualquer decisão errada.

## Revisão do rastro por outro modelo

Antes de devolver, inicie um subagente em um modelo diferente do que fez o trabalho. A autorrevisão não é um substituto. O subagente lê o rastro de auditoria e a transcrição da execução, depois sinaliza aquilo a que o usuário deve prestar atenção. Não é refazer o trabalho; é uma varredura atrás do que está abaixo do ideal ou é arriscado. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**.

- Decisões registradas com evidência fraca ou ausente.
- Passos de verificação pulados ou alegados sem prova na transcrição.
- Escolhas que parecem arriscadas em retrospecto (prematuras, que aumentam o escopo, que encobrem um sintoma).
- Lacunas que o usuário deixaria passar em uma leitura rápida.

Toda resposta de uma execução que produziu um rastro termina com uma seção "Atenção". Comece com o modelo do revisor em uma linha própria (`reviewed by <model>`), depois liste cada sinalização, apontando para linhas ou momentos específicos. "Sem sinalizações" é um valor válido. O nome do modelo não é.

## Revisando o rastro

Leia de cima para baixo, siga os ponteiros de evidência, confira por amostragem. O GitHub renderiza um TSV commitado como tabela. `column -s$'\t' -t decisions.tsv` o renderiza em um terminal.

## Compondo esta skill

As outras skills encaminham o rastro de auditoria delas para cá em vez de inventar um. Faça referência a ela pelo nome e deixe que ela seja dona do formato. Não repita as colunas.

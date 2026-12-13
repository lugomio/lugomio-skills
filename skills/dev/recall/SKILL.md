---
name: recall
description: "Reconstrua o seu contexto de trabalho recente a partir do seu próprio histórico de conversas, do estado vivo e do registro compartilhado (relatos de usuários, correções anteriores, incidentes), depois devolva um resumo enxuto do estado atual. Use para 'relembre o meu trabalho em X', 'me atualize', 'no que eu estava trabalhando', 'onde eu parei', antes de começar ou retomar um trabalho."
disable-model-invocation: true
---

# Recall

**Antes de começar ou retomar um trabalho, você reconstrói o contexto de trabalho recente do usuário e devolve uma cápsula enxuta de onde as coisas estão agora e do que fazer em seguida.**

Mantenha enxuto e no assunto. Leia só o que os fios dentro do escopo precisam, depois pare.

O seu contexto vive em dois registros. O seu próprio histórico de conversas guarda o que você fez e decidiu. O registro compartilhado guarda tudo o que aconteceu em volta do mesmo código sob outros nomes: os sintomas que os usuários continuam relatando, as correções que foram entregues e revertidas, os erros que ainda disparam em produção. Esse segundo registro vive no controle de versão, no rastreador de issues, nos canais de chat e de issues, em documentos longos e no rastreamento de erros. Uma funcionalidade com uma cauda longa de bugs guarda a maior parte da história lá; então não a reconstrua só a partir das suas transcrições.

As transcrições ficam em `~/.claude/projects/<slug>/<session>.jsonl`, em que `<slug>` é o caminho do workspace com cada "/" e cada "." trocado por "-" (assim `/caminho/do/proj` vira `-caminho-do-proj`). As dos subagentes ficam em `<session>/subagents/`. Cada linha é uma mensagem da conversa.

1. Classifique, depois roteie. Uma conversa anterior específica a retomar é o playbook `session-pickup`, não isto. Transformar hábitos em uma skill durável é `automate-me`. Um resumo do seu trabalho para leitura humana é outra tarefa. Recall carrega o contexto de trabalho de várias conversas recentes antes de você agir. Se o usuário já deu uma cápsula de estado completa (caminhos, branch, a mudança), use-a e dispense o garimpo.
2. Trave o escopo antes de buscar. Fixe a janela ("recente" é um intervalo real, por padrão os últimos 7 dias), o assunto, se nomeado, e o workspace (por padrão o ativo. Nunca leia as transcrições de outro projeto sem que peçam). Declare o escopo de volta. Nunca transforme em silêncio "tudo" em "os N recentes".
3. Distribua pelo seu histórico de conversas. Inicie subagentes paralelos em um modelo rápido e barato, cada um com uma fatia do conjunto. Diga a todo subagente para ordenar os candidatos pela data real de modificação (`ls -t`) e nunca pelo nome UUID, fazer grep do assunto primeiro e depois ler só as conversas que casam e só as regiões relevantes delas, e pular a conversa atual e o ruído óbvio (conversas de subagentes, de evals e de testes). Cada um devolve o mesmo esquema, um bloco por conversa: assunto, objetivo do usuário, decisões, fios em aberto, dificuldades e correções, e artefatos (PRs, tickets, branches), cada um citando o UUID da conversa. Para uma ou duas conversas, dispense a distribuição e busque diretamente. As transcrições brutas ficam nos subagentes. A conversa principal recebe só os achados deles. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**.
4. Varra o registro compartilhado sempre que o assunto nomear uma funcionalidade, arquivo, subsistema, área ou bug. Este é o padrão, não uma decisão de julgamento, e "o meu trabalho em X" não o dispensa. Inicie um subagente investigador por fonte, como `general-purpose`, porque o tipo só de leitura fica sem as ferramentas MCP, e pergunte a cada um "qual é o estado atual, o que foi tentado e não se sustentou, e o que os usuários ainda relatam". Rode-os em paralelo com o garimpo do histórico de conversas. Resultados nulos são achados. Pule um MCP indisponível e diga isso. Incorpore ao resumo o que voltar. Dispense este passo só para um recall puro de atividade, sem alvo nomeado ("o que eu fiz esta semana"), em que o seu próprio histórico e o estado vivo são a resposta inteira.
5. Verifique contra o estado vivo. Pegue os PRs, as branches e os tickets que o garimpo e a varredura revelaram e cheque-os com `git` e `gh`. Quando a resposta depender do que um agente de fato fez (as ferramentas que rodou, os arquivos que leu, os erros que encontrou), leia a transcrição completa, não só uma cópia local aparada.
6. Escreva o resumo conforme o contrato abaixo. Agrupe por fio. Fique no assunto nomeado.

## Contrato de saída

Comece pela cápsula, depois o status dos fios, depois os problemas, depois o próximo movimento. O detalhe mais fundo vai abaixo ou é cortado.

- **Cápsula.** No máximo 5 marcadores. O que é este trabalho e onde ele está no geral.
- **Fios.** Uma linha cada, prefixada com exatamente uma etiqueta de status: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]` ou `[planned, not started]`. Um fio sem etiqueta ainda não está pronto; então etiquete-o.
- **Problemas.** No máximo 5, os recorrentes. Inclua os sintomas que os usuários continuam relatando e toda correção que foi entregue e revertida, para que a próxima tentativa comece onde a última falhou.
- **Próximo movimento.** A única ação seguinte mais útil, concreta.

Uma funcionalidade ou um ticket vizinho fica de fora, a menos que bloqueie este. Quando a cápsula e as linhas dos fios passarem de uma tela, corte detalhe antes de cortar fios. Escreva o resumo pela skill **unslop**, cite os achados de conversa pelo UUID e os achados do registro compartilhado pela fonte deles (número do PR, ID do ticket, link permanente da conversa, issue do rastreador de erros), e limpe o contexto privado antes de qualquer saída pública.

**Resposta:** o resumo, conforme o contrato acima.

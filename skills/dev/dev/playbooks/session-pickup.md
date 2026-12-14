### Session pickup

**O ponto de retomada é responsabilidade sua. Leia o rastro anterior em vez de refazer o trabalho.**

1. Localize o rastro anterior. Pode ser uma transcrição local na pasta de transcrições do workspace ativo (`~/.claude/projects/<slug>/`. Não varra `~/.claude/projects/*/`, porque isso cruza limites de workspace e lê conversas privadas de projetos não relacionados), a URL de uma sessão na nuvem ou uma branch enviada. Leia primeiro a visão geral dos metadados e as últimas mensagens. Depois volte procurando os pontos de decisão. Processe uma transcrição longa em um subagente e mantenha na conversa principal só a linha do tempo reduzida (o princípio **guard-the-context-window**). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
2. Reconstrua o estado operacional: a branch e o worktree, o que já entrou (`git log`, `git diff` contra a base), as tarefas em aberto e as decisões tomadas. O rastro anterior é uma entrada com autoridade. Resista à vontade de derivar tudo de novo.
3. Compare o feito com o pendente. Confronte o que foi entregue com o que estava planejado e diga qual é o ponto de retomada. Não rode de novo a reprodução anterior nem refaça trabalho concluído. Fazer uma passada de "deixa eu verificar do zero" é tratar o rastro como não confiável, quando ele tem autoridade.
4. Roteie o trabalho que resta para o playbook correspondente e escolha o veredito: continuar a execução, entregar uma recomendação concluída, ratificar ou derrubar uma conclusão anterior, ou fazer o postmortem de uma execução que falhou. O playbook de retomada termina aqui. O resto é do playbook roteado.
5. Verifique as afirmações herdadas contra o objetivo original, no artefato real (o princípio **prove-it-works**). Um autorrelato positivo do agente anterior não é a prova.

**Resposta:** onde o agente anterior parou, o que você herdou e o que refez (o ideal é não refazer nada), o ponto de retomada e o resultado.

### Session pickup

**O ponto de retomada é seu. Leia o rastro anterior, não o refaça.**

1. Localize o rastro anterior. Uma transcrição local na pasta de transcrições do workspace ativo (`~/.claude/projects/<slug>/`. Não varra `~/.claude/projects/*/`; isso cruza limites de workspace e lê conversas privadas de projetos não relacionados), a URL de uma sessão na nuvem ou uma branch enviada. Leia primeiro a visão geral dos metadados e as últimas mensagens, depois volte procurando os pontos de decisão. Processe uma transcrição longa em um subagente e mantenha a linha do tempo reduzida na conversa principal (a skill **principle-guard-the-context-window**). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
2. Reconstrua o estado operacional. A branch e o worktree, o que já entrou (`git log`, `git diff` contra a base), as tarefas em aberto, as decisões tomadas. O rastro anterior é uma entrada com autoridade. Resista à tendência de derivá-lo de novo.
3. Compare o feito com o pendente. Confronte o que foi entregue com o que estava planejado, nomeie o ponto de retomada, não rode de novo a reprodução anterior nem refaça trabalho concluído. Uma passada de "deixa eu verificar do zero" significa tratar o rastro como não confiável quando ele tem autoridade.
4. Roteie o trabalho restante para o playbook correspondente e escolha o veredito: continuar a execução, entregar uma recomendação concluída, ratificar ou derrubar uma conclusão anterior, ou fazer o postmortem de uma execução que falhou. O playbook de retomada termina aqui. O playbook roteado é dono do resto.
5. Verifique as afirmações herdadas contra o objetivo original, no artefato real (a skill **principle-prove-it-works**). Um autorrelato anterior positivo não é a prova.

**Resposta:** onde o agente anterior parou, o que você herdou e o que refez (idealmente nada refeito), o ponto de retomada e o resultado.

### Pause safely

**Uma parada limpa é responsabilidade sua. Deixe um checkpoint que permita a um agente começando do zero retomar o trabalho.** Só pause com pedido explícito. Se o pedido for "continue", "vou dormir, continue" ou "não pare", não pause.

1. Pare em um limite seguro. Termine o passo atômico atual ou desfaça esse passo. Não comece nada novo e cancele os subagentes aninhados.
2. Não faça nada irreversível para pausar. Sem PR e sem push, a não ser que você já tivesse um PR aberto.
3. Deixe o trabalho durável. Faça commit das edições não commitadas em um único commit `wip:` claro, na branch atual, para nada se perder. Se a árvore estiver quebrada, diga isso em uma linha no corpo do commit.
4. Escreva a nota de retomada fora do contexto. Registre a intenção, o que você estava fazendo, o progresso e o que está verificado, o estado atual, os próximos passos, os arquivos principais e as armadilhas. Para o gatilho de compactação, escreva a nota em um arquivo como `/tmp/<slug>-resume.md`. Se existir um rastro de work-log, aponte para o rastro em vez de duplicar o conteúdo.

**Resposta:** onde você está no ciclo, o que está em disco e o que ainda está só na sua cabeça (caminhos, sem despejar diffs), os commits que você fez e se a árvore está limpa, e a primeira ação na retomada. Isto é uma pausa, não um relatório final.

### Pause safely

**Uma parada limpa é sua. Deixe um checkpoint do qual um agente começando do zero consiga retomar.** Só sob pedido explícito. Diante de "continue", "vou dormir, continue" ou "não pare", não pause.

1. Pare em um limite seguro. Conclua o passo atômico atual ou desfaça-o. Não comece nada novo, e cancele os subagentes aninhados.
2. Não tome nenhuma ação irreversível para pausar. Sem PR e sem push, a menos que você já tivesse um aberto.
3. Torne o trabalho durável. Faça commit das edições não commitadas em um único commit `wip:` claro na branch atual, para que nada se perca. Se a árvore estiver quebrada, diga isso em uma linha no corpo do commit.
4. Escreva a nota de retomada fora do contexto. Registre a intenção, o que você estava fazendo, o progresso e o que está verificado, o estado atual, os próximos passos, os arquivos principais e as armadilhas. Para o gatilho de compactação, escreva-a em um arquivo como `/tmp/<slug>-resume.md`. Se existir um rastro de show-me-your-work, aponte para ele em vez de duplicá-lo.

**Resposta:** onde você está no ciclo, o que está em disco e o que ainda está na sua cabeça (caminhos, sem despejar diffs), os commits que fez e se a árvore está limpa, e a primeira ação na retomada. Isto é uma pausa, não um relatório final.

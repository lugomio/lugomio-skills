### Large change

Para o trabalho que não cabe em uma tarefa: uma migração, uma reescrita, um projeto de semanas. Ele vira fases, e cada fase é uma tarefa normal, com o próprio PR.

A lista de fases mora em `.claude/lugom-phases.md`, no repositório. É o único documento de plano que o fluxo aceita. Ele guarda só as fases e o que conta como pronto em cada uma.

Se o arquivo já existe, o trabalho está em andamento: leia o arquivo e vá direto para o passo 5.

1. Rastreie os sistemas em que o trabalho toca.
2. Feche as decisões do todo, uma vez. Chame a ferramenta Skill com `lugom:grilling`.
3. Defina a forma alvo. Chame a ferramenta Skill com `lugom:architect` (o princípio **outcome-oriented-execution**).
4. Corte em fases e escreva o arquivo, com uma linha por fase: o que entra e o que conta como pronto. A primeira fase é a mais fina que atravessa o sistema de ponta a ponta. Cada fase termina em um estado que dá para provar (o princípio **sequence-verifiable-units**). Se o trabalho leva o produto para um lugar novo, como o celular, a primeira fase só fecha com uma tela aberta nesse lugar, e não em um substituto. Mostre as fases ao usuário e confirme. O arquivo entra no primeiro commit da primeira fase.
5. Faça a próxima fase aberta como uma tarefa: escolha Feature ou Refactoring, leia o playbook e copie os passos dele para a lista de tarefas, cada um com o nome da skill que ele chama. Siga esses passos até "Pare e relate". A cada fase, chame de novo `lugom:checks`, `lugom:swarm` e `lugom:break-it` nos passos delas, mesmo que você já tenha chamado em outra fase: cada fase tem a própria revisão, e o resumo de contexto pode cortar o texto das skills mais antigas. Quando o usuário disser que a fase terminou, siga Opening a PR.
6. Ao fechar uma fase, marque a fase como feita no arquivo e reveja as que faltam com o que você aprendeu. Mudança de escopo ou de ordem é do usuário: leve com uma recomendação.
7. Na última fase, apague o arquivo no mesmo PR.

**Relatório:** a fase que fechou, a prova dela, as fases que faltam e o que mudou no plano.

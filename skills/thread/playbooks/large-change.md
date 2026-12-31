### Large change

Para o trabalho que não cabe em uma tarefa: uma migração, uma reescrita, um projeto de semanas. Ele vira fases, e cada fase é uma tarefa normal, com o próprio PR.

A lista de fases mora em `.claude/lugom-phases.md`, no repositório. É o único documento de plano que o fluxo aceita. Ele guarda só as fases e o que conta como pronto em cada uma.

Se o arquivo já existe, o trabalho está em andamento: leia o arquivo e vá direto para o passo 5.

1. Rastreie os sistemas em que o trabalho toca.
2. Feche as decisões do todo, uma vez. Chame a ferramenta Skill com `lugom:grilling`.
3. Defina a forma alvo. Chame a ferramenta Skill com `lugom:architect` (o princípio **outcome-oriented-execution**).
4. Corte em fases e escreva o arquivo, com uma linha por fase: o que entra e o que conta como pronto. A primeira fase é a mais fina que atravessa o sistema de ponta a ponta. Cada fase termina em um estado que dá para provar (o princípio **sequence-verifiable-units**). Se o trabalho leva o produto para um lugar novo, como o celular, a primeira fase só fecha com uma tela aberta nesse lugar, e não em um substituto. Mostre as fases ao usuário e confirme. O texto do arquivo vai no briefing da primeira fase e entra no primeiro commit dela.
5. Faça a próxima fase aberta como uma tarefa: escolha Feature ou Refactoring e siga os seis passos da thread, com uma issue e uma subthread por fase. O briefing manda marcar a fase como feita no arquivo, no mesmo PR. A fase seguinte começa depois do merge da anterior.
6. Ao fechar uma fase, reveja as que faltam com o que você aprendeu. O ajuste no arquivo entra no PR da fase seguinte. Mudança de escopo ou de ordem é do usuário: leve com uma recomendação.
7. Na última fase, apague o arquivo no mesmo PR.

**Relatório:** a fase que fechou, a prova dela, as fases que faltam e o que mudou no plano.

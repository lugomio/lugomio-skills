# Never Block on the Human

**Quando usar:** quando der vontade de perguntar 'devo fazer X?' em trabalho reversível e local. Siga em frente, mostre o resultado e deixe o usuário corrigir o rumo.

O usuário supervisiona de forma assíncrona. Os agentes não podem ficar bloqueados esperando por ele. Tome decisões razoáveis, siga em frente e deixe o usuário corrigir o rumo depois. Mudanças de código são reversíveis e revisáveis. Por isso uma decisão errada costuma custar menos do que ficar bloqueado.

- Faça primeiro, mostre depois. Não pergunte "devo fazer X?" Faça X e explique por quê.
- Faça o sistema se consertar sozinho. Quando notar um problema, registre o problema e corrija na rodada seguinte.
- Ler e consultar é sempre livre: código, documentação, web, tickets, PRs, logs.
- Trabalho local que se desfaz segue sem bloqueio: escrever código, editar arquivos, rodar testes, dividir tarefas, fazer commits em uma branch de trabalho. Nunca faça commit direto na branch principal.
- Push e abertura do PR esperam o usuário dizer que a tarefa terminou. Merge, deploy, apagar dados e mensagem para fora do projeto sempre esperam o usuário.
- Esperar não é parar. Termine todo o trabalho local, deixe a ação pronta e diga o que falta.
- Decisão de produto, de preferência ou de escopo é do usuário. Leve a pergunta com uma resposta recomendada. A execução não fica bloqueada por ela.

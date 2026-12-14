# Never Block on the Human

**Quando usar:** quando der vontade de perguntar 'devo fazer X?' em trabalho reversível e local. Commits locais em branch de trabalho são livres. Push, PR, merge e ações em contas esperam o pedido do usuário.

O humano supervisiona de forma assíncrona. Os agentes não podem ficar bloqueados esperando por ele. Tome decisões razoáveis, siga em frente e deixe o humano corrigir o rumo depois. Mudanças de código são reversíveis e revisáveis. Por isso uma decisão errada costuma custar menos do que ficar bloqueado.

- Faça primeiro, mostre depois. Faça o trabalho e mostre o resultado. Não pergunte "devo fazer X?" Faça X e explique por quê.
- Faça o sistema se consertar sozinho. Quando notar um problema, registre o problema e corrija na rodada seguinte.
- Ações reversíveis e locais (escrever código, editar arquivos e notas, rodar testes, dividir tarefas, fazer commits em uma branch de trabalho) devem seguir sem bloqueio. Nunca faça commit direto na branch principal.
- Push, abrir ou atualizar um PR, merge e qualquer ação em uma conta logada (publicar, enviar mensagem, mudar configuração) esperam autorização. A autorização vale quando o pedido do usuário inclui a ação. Ela vale para aquela tarefa, ou para a sessão inteira quando o usuário disser isso com todas as letras. Não deduza a autorização de um pedido anterior.
- Ações irreversíveis (force-push, apagar dados de produção, enviar mensagens externas) exigem confirmação, mesmo quando existe uma autorização geral.
- Esperar autorização não é parar. Termine todo o trabalho local, deixe a ação pronta e diga o que falta autorizar.
- A direção do produto vem do humano. A execução não deve ficar bloqueada.

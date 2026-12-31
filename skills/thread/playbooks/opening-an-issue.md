### Opening an issue

A issue mostra ao usuário o que você entendeu e o caminho que você vai seguir, para ele revisar antes de existir código. Ela não é spec: nada dela vira arquivo no repositório.

Para criar, ler, editar e fechar a issue, use as ferramentas de issue do ambiente. Sem elas, use o `gh`.

1. Veja se a tarefa já tem uma issue. Se tem, leia o texto e os comentários. Se foi o usuário que abriu, complete com um comentário, sem apagar o que ele escreveu.
2. Escreva para quem não abriu o código: frases curtas, com o que muda na prática. O título é o resultado que o usuário quer. O corpo se lê em dois minutos e usa estes títulos `##`, nesta ordem, sem os vazios:
   - `## O que eu entendi`: o pedido com as suas palavras e a situação de hoje. Em um bug, a causa. Em desempenho, o número medido.
   - `## O que ficou decidido`: uma linha por decisão. Marque as que você tomou sozinho, porque são as que o usuário ainda não viu.
   - `## O caminho`: a forma escolhida e as partes do trabalho, na ordem. Se havia outro caminho razoável, diga qual e por que não.
   - `## Como vamos saber que está pronto`: o que o usuário vai conseguir ver ou fazer.
   - `## Fora desta tarefa`: o que ele poderia esperar e não vem.

   Deixe sempre fora do texto: dados de clientes, nomes de pessoas, credenciais, endereços e o jeito de explorar uma falha de segurança ainda aberta.
3. Crie a issue. Mande no chat o link, o resumo em até cinco linhas e as decisões que você tomou sozinho. Pergunte se é esse o caminho e diga que o ok também autoriza abrir o PR quando a tarefa ficar pronta. Encerre o turno. Se não der para criar a issue, mande o texto inteiro no chat, diga o motivo e espere do mesmo jeito.
4. Se o usuário pedir mudanças, edite a issue, diga o que mudou e espere de novo. Se ele comentou na issue, leia os comentários. O passo termina quando ele disser no chat que o caminho é esse. Se ele pediu para você não parar, crie a issue e siga sem esperar.

**Durante a tarefa:** se uma decisão ou o caminho mudar, edite a issue para ela mostrar o que vale agora. O andamento fica no chat.

**No fim:** a issue fecha como concluída quando o trabalho entra na branch principal. O PR cuida disso com `Closes #<número>`. Se a tarefa terminar sem PR, ou se o PR entrar em outra branch, feche você, como concluída, quando o trabalho terminar. Se o usuário desistir da tarefa, feche como não planejada.

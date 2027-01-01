### Opening an issue

A issue explica um problema e a solução proposta, para o usuário revisar antes de existir código. Ela não é spec: nada dela vira arquivo no repositório.

Para criar, ler, editar e fechar a issue, use as ferramentas de issue do ambiente. Sem elas, use o `gh`.

1. Veja se a tarefa já tem uma issue. Se tem, leia o texto e os comentários. Se foi o usuário que abriu, complete com um comentário, sem apagar o que ele escreveu.
2. Escreva um documento sobre o problema, que faça sentido para qualquer pessoa do projeto, mesmo sem ter visto a conversa nem o código. O assunto das frases é o sistema e quem usa o sistema: "O desconto é aplicado duas vezes", e não "Entendi que o desconto...". A conversa com o usuário fica no chat. O título é o resultado esperado. O corpo usa frases curtas, se lê em dois minutos e tem estes títulos `##`, nesta ordem, sem os vazios:
   - `## Problema`: o que acontece hoje, quem é afetado e por que importa. Em um bug, a causa.
   - `## Solução proposta`: como passa a funcionar, para quem usa. Se há mais de uma situação, uma tabela com uma linha para cada uma, hoje e depois, incluindo os casos de erro.
   - `## Evidências`: os fatos que sustentam o problema e a solução, um por item. Cada um começa com `Reproduzido`, `Medido`, `Confirmado no código` ou `Suposição` e traz a prova: o comando e a saída, o número e como foi medido, ou o link do trecho preso a um commit. De um protótipo, o que rodou e o que saiu. Uma suposição diz como vai ser confirmada. Saída com mais de dez linhas vai em um bloco `<details>`.
   - `## Decisões`: uma linha por decisão, com o motivo e o que se perde com ela.
   - `## Implementação`: a forma escolhida e as partes do trabalho, na ordem. Se havia outro caminho razoável, qual e por que ficou de fora.
   - `## Riscos`: o que a mudança pode quebrar em outro lugar, como isso seria percebido e o que reduz a chance.
   - `## Critérios de aceitação`: uma lista `- [ ]` de resultados que dá para conferir um por um, cada um com a forma de provar: um teste, um comando ou o uso na tela.
   - `## Fora do escopo`: o que alguém poderia esperar e não vem.

   Deixe sempre fora do texto, das saídas coladas e das imagens: dados de clientes, nomes de pessoas, credenciais, endereços e o jeito de explorar uma falha de segurança ainda aberta.
3. Crie a issue. Mande no chat o link, o resumo em até cinco linhas e as decisões que você tomou sozinho. Pergunte se é esse o caminho e diga que o ok também autoriza abrir o PR quando a tarefa ficar pronta. Encerre o turno. Se não der para criar a issue, mande o texto inteiro no chat, diga o motivo e espere do mesmo jeito.
4. Se o usuário pedir mudanças, edite a issue, diga o que mudou e espere de novo. Se ele comentou na issue, leia os comentários. O passo termina quando ele disser no chat que o caminho é esse. Se ele pediu para você não parar, crie a issue e siga sem esperar.

**Durante a tarefa:** se uma decisão ou o caminho mudar, edite a issue para ela mostrar o que vale agora. O andamento fica no chat.

**No fim:** a issue fecha como concluída quando o trabalho entra na branch principal. O PR cuida disso com `Closes #<número>`. Se a tarefa terminar sem PR, ou se o PR entrar em outra branch, feche você, como concluída, quando o trabalho terminar. Se o usuário desistir da tarefa, feche como não planejada.

---
name: brainstorming
description: "Brainstorming em rodadas: gera ideias de mecanismos diferentes, descobre o critério do usuário pelas reações dele e chega a uma direção. Use somente quando o usuário pedir explicitamente por esta skill."
disable-model-invocation: true
---

# Brainstorming

Primeiro **divirja**: abra caminhos que o usuário não teria sozinho. Só depois **convirja**: ajude a escolher um. Serve para qualquer tema: produto, código, nome, conteúdo, negócio.

## 1. Enquadre

Diga em uma ou duas frases o problema por trás do pedido. Se o usuário chegou com uma solução, diga qual problema ela resolve. A solução dele entra na lista como uma ideia entre as outras.

Os fatos você procura: leia o projeto, a documentação ou a web. Pergunte só o que muda as ideias e só o usuário sabe, como um limite real ou o que ele já descartou. Faça no máximo uma rodada, de até três perguntas. Se o pedido já responde, siga direto.

Pronto quando você consegue dizer o problema sem citar nenhuma solução.

## 2. Divirja

Gere pelo menos doze ideias antes de mostrar qualquer uma. Tire as ideias de ângulos diferentes:

- **Remover:** resolver tirando algo, em vez de adicionar.
- **Inverter:** e se a premissa principal do pedido for falsa?
- **Importar:** como outra área já resolveu um problema com a mesma forma?
- **Um dia:** a versão que fica pronta hoje.
- **Sem limite:** a versão sem restrição de tempo, dinheiro ou técnica.
- **Trocar quem faz:** passar o trabalho para outra pessoa, outro momento ou uma máquina.
- **Não fazer:** o que acontece se o problema ficar como está?

O **mecanismo** é o que faz a ideia funcionar. Duas ideias com o mesmo mecanismo contam como uma: fique com a mais forte.

Pronto quando há doze ideias de mecanismos diferentes, vindas de pelo menos cinco ângulos. Se o tema não rende doze, siga com as que existem e diga isso ao usuário.

## 3. Mostre poucas

Mostre de cinco a sete ideias, numeradas. Escolha as mais diferentes entre si, não as mais seguras. Pelo menos uma deve ser **desconfortável**: contraria algo que o usuário disse ou dá como certo.

Cada ideia tem três partes:

- **Nome** curto, para vocês citarem na conversa.
- **O que é**, em uma frase concreta.
- **A aposta**: o que precisa ser verdade para ela funcionar.

Se a ideia é algo que se vê ou se lê, mostre um exemplo em vez de descrever: o nome, a frase, o esboço.

Deixe a sua preferência para o passo 5. Se ela aparece agora, o usuário reage a ela e não às ideias.

Termine perguntando o que atrai e o que incomoda, e em qual ideia. Espere a resposta.

## 4. Reaja

A reação mostra o **critério** do usuário, que quase nunca está claro no começo. Diga em uma frase o critério que você ouviu, para o usuário corrigir. Exemplo: "Você descartou as três que pedem cadastro. O critério parece ser: funcionar no primeiro acesso."

Depois faça outra rodada, com três a cinco ideias novas a partir desse critério. Combinar partes de duas ideias vale. Repetir uma ideia com outro nome, não.

Repita até o usuário apontar uma favorita ou até uma rodada não mudar mais o critério. Se ele gostar de tudo, falta critério: mostre duas ideias opostas e peça para ele escolher uma.

## 5. Convirja

Leve duas ou três finalistas. Para cada uma, diga:

- por que ela atende o critério;
- o ponto fraco mais sério, sem suavizar;
- o teste mais barato que mostraria que a aposta é falsa.

Recomende uma e diga o que faria você mudar de opinião. Se a favorita do usuário é fraca, diga isso e por quê.

A escolha é dele. Termine perguntando qual direção ele escolhe e espere a resposta.

## 6. Passe adiante

Só comece este passo depois que o usuário escolher. Feche na conversa, sem criar documento, com a direção escolhida, o critério que decidiu e as finalistas descartadas, com o motivo em uma linha cada.

Depois liste as **decisões abertas**: o que ainda muda o resultado e o usuário não decidiu, como o prazo, o público, o limite ou o que fica de fora. Uma escolha que você faria por ele também conta. Siga o primeiro caso que servir:

1. Há decisão aberta: chame a skill `lugom:grilling` na mesma resposta, com a direção e a lista.
2. A dúvida que sobrou só se resolve rodando ou mostrando algo: proponha o teste barato do passo 5.
3. Nada ficou em aberto: pergunte se o usuário quer começar.

O brainstorming termina aqui. Produzir o material da ideia é outra tarefa.

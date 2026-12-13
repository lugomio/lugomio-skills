---
name: no-comments
description: "Inicie o Comment Sicko, corrija os achados aceitos e ofereça codificações para as restrições alegadas."
disable-model-invocation: true
---

# No comments

Inicie o Comment Sicko. Aja sobre os achados aceitos.

Dê preferência à perspectiva nova do Comment Sicko.

## Escopo

Use os arquivos ou o diff de quem chamou. Do contrário, use o diff atual contra a branch de base, por padrão `main`, incluindo a árvore de trabalho.

## Passos

1. Chame `Agent` com `subagent_type: "lugom:comment-sicko"`. Passe o escopo. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**. Não repita as regras dele.
2. Inspecione o relatório e o diff dele. Rejeite edições em código de aplicação, fugas de escopo, remoções protegidas por exceção, razões de `MUST KILL` mal declaradas e marcas que tratam como culpado um código intencional mantido. As marcas de remodelagem sobre surpresas do nosso código continuam acionáveis. Não restaure esses comentários. Um comentário mantido só sobrevive com prova de que trata de algo que não podemos mudar. Audite as supressões de lint e de TypeScript do escopo que passaram despercebidas. As supressões de correção ou de segurança continuam sendo `MUST KILL` acionáveis. Restaure remoções só com exceções exatas e prova dentro do escopo. Antes de aceitar remoções ou manutenções fracas de `IMPORTANT` ou `do not remove`, rastreie o símbolo delas ou rode `/why` sobre ele. Se uma remoção for ambígua, não restaure. Se uma manutenção for refutada ou continuar ambígua, apague-a. Reverta e rode de novo, uma vez, um relatório rejeitado, nomeando a falha. Rejeite um segundo, relate-o como em aberto e dê `/no-comments` como falho.
3. Corrija diretamente as marcas aceitas triviais, apagando um caminho morto, retirando um parâmetro ou usando a API real. Se alguma correção precisar de uma forma, rode `/architect` uma vez para o conjunto aceito e o código em volta. Pare no esboço. Architect dá a forma. O passo 4 implementa.
4. Implemente a menor correção de causa raiz dentro do escopo. Remova toda gambiarra nomeada. Se a causa raiz estiver fora do escopo, entregue a menor correção dentro do escopo e relate o resto como em aberto. As skills **principle-fix-root-causes** e **principle-redesign-from-first-principles** orientam só a intenção. Nenhuma delas autoriza alargar a cerca nem corrigir instâncias fora dela. Nunca parafuse guardas de sintoma.
5. Comentários de restrição dizem `do not remove`, `do not change wording` ou `talk to X before changing`. Deixe os que tratam de coisas que não podemos mudar. Ofereça o tipo, a checagem em tempo de execução, o teste ou o lint de CI mais barato dentro do escopo. Espere a aprovação interativa. Execuções sem supervisão e evals exigem aprovação prévia de quem chamou. Se aprovado, codifique e depois apague. Do contrário, apague, relate a restrição como em aberto e esboce o trabalho fora do escopo.
6. Relate a contagem de remoções, os comentários restaurados, as novas execuções, o esboço do architect, as correções, as ofertas de codificação, as codificações, as restrições não impostas e o demais trabalho em aberto.

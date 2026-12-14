---
name: no-comments
description: "Inicie o Comment Sicko, corrija os achados que você aceitar e ofereça transformar em código as restrições que os comentários alegam."
disable-model-invocation: true
---

# No comments

Inicie o Comment Sicko. Depois aja sobre os achados que você aceitar.

Prefira o olhar novo do Comment Sicko.

## Escopo

Use os arquivos ou o diff que quem chamou passou. Se não passou nada, use o diff atual contra a branch de base, que por padrão é `main`. Inclua a árvore de trabalho.

## Passos

1. Chame `Agent` com `subagent_type: "lugom:comment-sicko"`. Passe o escopo. Escolha o nível de raciocínio de cada subagente de acordo com o trabalho, seguindo a seção Subagentes da skill **dev**. Não repita as regras do Comment Sicko.
2. Leia o relatório e o diff do Comment Sicko. Rejeite edições em código de aplicação, mudanças fora do escopo, remoções de comentários que uma exceção protegia, razões de `MUST KILL` mal declaradas e marcas que culpam um código que foi mantido de propósito. As marcas de remodelagem sobre surpresas do nosso código continuam valendo e pedem ação. Não restaure esses comentários. Um comentário mantido só fica se houver prova de que ele trata de algo que não podemos mudar. Audite as supressões de lint e de TypeScript do escopo que passaram despercebidas. As supressões de correção ou de segurança continuam sendo `MUST KILL` e pedem ação. Só restaure uma remoção se ela cair exatamente em uma exceção e houver prova dentro do escopo. Antes de aceitar uma remoção ou uma manutenção fraca de `IMPORTANT` ou `do not remove`, rastreie o símbolo de que o comentário fala ou rode `/why` sobre esse símbolo. Se uma remoção for ambígua, não restaure. Se uma manutenção for refutada ou continuar ambígua, apague o comentário. Se você rejeitar um relatório, reverta, diga qual foi a falha e rode de novo, uma vez só. Se rejeitar também o segundo relatório, relate esse relatório como em aberto e dê o `/no-comments` como falho.
3. Corrija você mesmo as marcas aceitas que forem triviais: apague um caminho morto, tire um parâmetro ou use a API real. Se alguma correção precisar de uma forma, rode `/architect` uma vez para o conjunto aceito e o código em volta. Pare no esboço. O Architect dá a forma. O passo 4 implementa.
4. Implemente a menor correção que resolve a causa raiz dentro do escopo. Remova toda gambiarra que foi apontada pelo nome. Se a causa raiz estiver fora do escopo, entregue a menor correção que cabe no escopo e relate o resto como em aberto. Os princípios **fix-root-causes** e **redesign-from-first-principles** servem só para orientar a intenção. Nenhum dos dois autoriza você a aumentar o escopo nem a corrigir casos que estão fora do escopo. Nunca acrescente guardas que só escondem o sintoma.
5. Comentários de restrição são os que dizem `do not remove`, `do not change wording` ou `talk to X before changing`. Deixe os que tratam de coisas que não podemos mudar. Ofereça o jeito mais barato de impor a restrição dentro do escopo: um tipo, uma checagem em tempo de execução, um teste ou um lint de CI. Espere a aprovação interativa. Em execuções sem supervisão e em evals, quem chamou precisa ter aprovado antes. Se for aprovado, codifique a restrição e depois apague o comentário. Se não for, apague o comentário, relate a restrição como em aberto e esboce o trabalho que ficou fora do escopo.
6. No relatório, diga quantas remoções houve e liste os comentários restaurados, as novas execuções, o esboço do architect, as correções, as ofertas de codificação, as codificações feitas, as restrições que ficaram sem imposição e o resto do trabalho em aberto.

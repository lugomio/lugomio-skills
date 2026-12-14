---
name: arena
description: "Coloque N candidatos para fazer a mesma tarefa em paralelo, escolha um como base e traga para a base as melhores partes dos que perderam. Use com /arena, 'arena nisto', 'joga na arena', ou quando fazer uma tentativa só de um artefato não trivial travaria o trabalho na forma errada."
disable-model-invocation: true
---

# Arena

Antes de iniciar qualquer coisa, abra uma lista de tarefas com uma entrada por fase (Enquadrar, Distribuir, Julgamento cruzado, Escolher, Enxertar, Verificar).

## Fase A: Enquadrar

Todos os candidatos recebem o mesmo prompt. Por isso o prompt é o contrato.

1. Diga qual artefato cada candidato tem que produzir.
2. Monte a rubrica: de 3 a 6 critérios concretos, que dê para avaliar, do que é sucesso *nesta* tarefa. A rubrica é a ferramenta de quem escolhe, na Fase D. Os candidatos só veem a tarefa.
3. Escolha os participantes pela linha `arena runners` de `~/.claude/rules/lugom-models.md`. O padrão é `fable high`, `opus high` e o modelo da sessão. Uma entrada `auto` ou `inherit-parent` quer dizer o modelo do pai. Nesse caso, não passe `model` e inicie um `general-purpose`. Se a ferramenta Agent recusar um modelo, use o modelo válido mais próximo ou tire esse participante. Fique com pelo menos dois participantes e avise que você fez essa troca. Inicie mais participantes quando houver várias direções de design. Repita um modelo quando o trabalho depender de geração, não de julgamento. Escolha o nível de raciocínio de cada subagente pela seção Subagentes da skill **dev**.
4. Dê a cada candidato um lugar só dele para gravar a saída. Se o artefato é código no repositório, é um worktree por candidato, porque todos escrevem nos mesmos arquivos. Se o artefato é um documento, um design ou um plano, é uma pasta `/tmp/arena-<slug>/candidate-<n>/`, e o candidato lê o checkout atual sem escrever nele. Isso segue o princípio **separate-before-serializing-shared-state**.

## Fase B: Distribuir

Inicie todos os N subagentes em uma única mensagem. Cada um recebe a tarefa, o caminho para a fundamentação compartilhada e o próprio caminho de saída. Cada um recebe também a instrução de produzir o artefato e uma justificativa curta, que diga quais alternativas ele considerou e o que ele rejeitou.

Se um candidato não produzir saída, siga com N-1 e anote a desistência.

## Fase C: Julgamento cruzado

Espere todos os candidatos da Fase B terminarem. Depois inicie um juiz só de leitura (`subagent_type: "Explore"`, com "não edite arquivos" no briefing). Escolha o modelo do juiz pela linha `arena cross-judge pool` de `~/.claude/rules/lugom-models.md`. O padrão é `opus high`, `sonnet high`. O juiz nunca roda no mesmo modelo do pai, então use a primeira entrada que seja de outro modelo. Uma entrada `auto` ou `inherit-parent` quer dizer o modelo do pai. Se você não souber qual é o modelo do pai, use a primeira entrada real e avise que a checagem de modelo não rodou. Se a ferramenta Agent recusar um modelo, use o modelo válido mais próximo. Se isso também falhar, use a entrada seguinte. Se nada servir, dispense o juiz. Em qualquer desses casos, avise o que você fez. Enquanto você lê os candidatos na Fase D, o juiz dá nota a cada candidato em cada critério da rubrica, identificando o candidato pelo rótulo do caminho, e recomenda uma base.

## Fase D: Escolher uma base

Leia cada candidato do começo ao fim antes de escolher. Dê nota a cada um pela rubrica, critério por critério, não pela impressão geral. Se a Fase C rodou um juiz, compare as suas notas com o julgamento cruzado. Se você e o juiz concordam sobre a base, a escolha está confirmada. Se discordam, um dos dois está enviesado ou a rubrica era ambígua. Leia as duas justificativas antes de decidir.

Escolha a base que quem for manter o código no futuro consegue estender com mais facilidade sem quebrar invariantes. Quando duas parecerem empatadas, fique com a que tem a fronteira mais limpa ou a API menor, como manda o Laziness Protocol.

## Fase E: Enxertar

Passe mais uma vez por cada candidato que perdeu e procure o que vale levar para a base. Normalmente é uma ou duas coisas por candidato, não a maior parte dele. Incorpore cada enxerto à mão, seguindo o princípio **redesign-from-first-principles**, para que o resultado continue fazendo sentido dentro de um único modelo mental. Não copie e cole sem pensar.

Se os candidatos chegaram todos à mesma forma, isso é um sinal forte de concordância. Anote e entregue a forma de consenso. Nesse caso não precisa de enxerto. Se os candidatos saíram muito diferentes uns dos outros, a Fase A ficou subespecificada. Refaça o enquadramento e rode de novo. Não tente tirar uma média de candidatos tão diferentes.

## Fase F: Verificar

Verifique o artefato sintetizado como você verificaria qualquer outra saída, seguindo o princípio **prove-it-works**. Se a verificação achar um problema que a arena deixou passar, há duas explicações. Ou a Fase A estava errada, e você refaz o enquadramento e roda de novo. Ou um candidato tinha resolvido o problema e você não trouxe o enxerto, e você volta à Fase E. Não esconda o problema. Ao terminar, apague os worktrees dos candidatos.

## Saídas

Um artefato sintetizado, com uma nota curta de síntese. A nota diz qual foi a base e por quê. Diz o veredito do julgamento cruzado, ou que a Fase C dispensou o juiz. Lista cada enxerto com o candidato de onde ele veio. Diz o que foi rejeitado e por quê. Registra qualquer convergência ou desistência e o resultado da verificação.

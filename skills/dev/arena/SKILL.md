---
name: arena
description: "Inicie N candidatos paralelos na mesma tarefa, escolha uma base e enxerte nela as partes mais fortes dos perdedores. Use com /arena, 'arena nisto', 'joga na arena', ou quando uma única tentativa em um artefato não trivial fixaria a forma errada."
disable-model-invocation: true
---

# Arena

Abra uma lista de tarefas com uma entrada por fase (Enquadrar, Distribuir, Julgamento cruzado, Escolher, Enxertar, Verificar) antes de iniciar qualquer coisa.

## Fase A: Enquadrar

Todo candidato recebe o mesmo prompt, então o prompt é o contrato.

1. Declare o artefato que cada candidato produz.
2. Derive a rubrica: de 3 a 6 critérios concretos e avaliáveis do que é sucesso *nesta* tarefa. Ela é a ferramenta de quem escolhe, na Fase D. Os candidatos só veem a tarefa.
3. Escolha os participantes pela linha `arena runners` de `~/.claude/rules/lugom-models.md`; por padrão, `fable high`, `opus high` e o modelo da sessão. Uma entrada `auto` ou `inherit-parent` é o modelo do pai; nesse caso omita `model` e inicie um `general-purpose`. Se a ferramenta Agent rejeitar um modelo, use o modelo válido mais próximo ou retire o assento, mantenha pelo menos dois participantes e diga que fez isso. Inicie mais participantes para várias direções de design, e repita um modelo quando o trabalho depender de geração, não de julgamento. Escolha o nível de raciocínio de cada subagente pela seção Subagentes da skill **dev**.
4. Dê a cada candidato o próprio local de saída (um worktree do git quando possível; do contrário, `/tmp/arena-<slug>/candidate-<n>/`), conforme a skill de princípio **separate-before-serializing-shared-state**.

## Fase B: Distribuir

Inicie todos os N subagentes em uma única mensagem, cada um com a tarefa, o caminho para a fundamentação compartilhada, o próprio caminho de saída e a instrução de produzir o artefato e uma justificativa curta que nomeie as alternativas consideradas e o que foi rejeitado.

Se um candidato não produzir saída, prossiga com N-1 e anote a desistência.

## Fase C: Julgamento cruzado

Depois que todos os candidatos da Fase B terminarem, inicie um juiz só de leitura (`subagent_type: "Explore"`, com "não edite arquivos" no briefing) pela linha `arena cross-judge pool` de `~/.claude/rules/lugom-models.md`; por padrão, `opus high`, `sonnet high`. O juiz nunca roda no mesmo modelo do pai, então use a primeira entrada de outro modelo. Uma entrada `auto` ou `inherit-parent` é o modelo do pai. Se você não souber o modelo do pai, use a primeira entrada real e diga que a checagem de modelo não rodou. Se a ferramenta Agent rejeitar um modelo, use o modelo válido mais próximo, depois a entrada seguinte, ou dispense o juiz, e diga que fez isso. Enquanto você lê na Fase D, o juiz pontua cada candidato, por rótulo de caminho, em cada critério da rubrica e recomenda uma base.

## Fase D: Escolher uma base

Leia cada candidato de ponta a ponta antes de escolher. Pontue cada um contra a rubrica, critério por critério, não pela impressão geral, e compare com o julgamento cruzado quando a Fase C tiver rodado um. Concordância sobre a base confirma a escolha. Discordância significa que um dos dois é enviesado ou que a rubrica era ambígua. Leia as duas justificativas antes de decidir.

Escolha a base que um mantenedor futuro consegue estender com mais facilidade sem quebrar invariantes. Quando duas parecerem empatadas, prefira a fronteira mais limpa ou a API menor, conforme o Laziness Protocol.

## Fase E: Enxertar

Percorra cada candidato perdedor mais uma vez atrás do que vale levar para a base: normalmente uma ou duas coisas por candidato, não a maior parte dele. Incorpore cada enxerto à mão, conforme a skill de princípio **redesign-from-first-principles**, para que o resultado continue coerente sob um único modelo mental. Não cole de forma mecânica.

Se os candidatos convergirem em uma forma, isso é concordância forte. Anote e entregue a forma de consenso. Não é preciso enxerto. Se divergirem muito, a Fase A ficou subespecificada. Reenquadre e rode de novo em vez de tirar a média da divergência.

## Fase F: Verificar

Verifique o artefato sintetizado como qualquer outra saída, conforme a skill de princípio **prove-it-works**. Se a verificação achar um problema que a arena deixou passar, ou a Fase A estava errada (reenquadre e rode de novo) ou um candidato o pegou e você perdeu o enxerto (volte à Fase E). Não encubra.

## Saídas

Um artefato sintetizado, acompanhado de uma nota curta de síntese que nomeia a base e o porquê, o veredito do julgamento cruzado ou o fato de a Fase C ter dispensado o juiz, cada enxerto com o candidato de origem, o que foi rejeitado e por quê, qualquer convergência ou desistência e o resultado da verificação.

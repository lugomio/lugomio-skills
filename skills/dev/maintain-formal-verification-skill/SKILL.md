---
name: maintain-formal-verification-skill
description: "Traga a verificação formal de um projeto de volta ao passo com o código depois que o código muda: encontre os commits que tocaram em código verificado, atualize o modelo, o aparato ou as propriedades para descrever o código como ele é agora, rode de novo e diga se cada falha é deriva na verificação ou um bug no código. Use com /maintain-formal-verification-skill, \"o modelo ainda é fiel ao código\", ou depois de merges e refatorações que tocaram em código verificado sem checá-lo de novo."
disable-model-invocation: true
---

# Maintain a formal verification skill

Uma checagem formal prova uma propriedade daquilo que ela descreve. Quando o código muda e a verificação não, a checagem pode continuar passando enquanto descreve um código que não existe mais. Essa aprovação é o caso perigoso, porque parece uma prova. Esta skill é o ciclo de manutenção de uma skill de verificação que `/create-formal-verification-skill` gerou, ou de qualquer skill local do projeto que roda um model checker, um provador ou um verificador no nível do código contra um código nomeado. A skill local do projeto cuida de uma mudança que um agente faz enquanto usa aquela skill. Esta skill cuida das mudanças que passaram por fora dela: merges, edições feitas sem a skill e a deriva que se acumula ao longo de muitos commits.

## Resultados

Dê a cada checagem um resultado, e diga qual:

- **in sync**: nenhuma mudança desde a última sincronia altera o que a checagem descreve, e a checagem passa.
- **updated**: o código mudou, a verificação agora descreve o código novo, e a checagem passa.
- **bug**: a verificação descreve o código atual, e o código quebra a propriedade. Este é um achado sobre o código. Não é deriva.
- **blocked**: a checagem não pôde ser trazida de volta ao passo ou não pôde rodar. Diga exatamente por quê.

Uma checagem pode ser updated e bug ao mesmo tempo: a atualização faz a verificação descrever o código de novo, e então a propriedade falha nele.

## Escopo de edição

Edite só a verificação: modelos, aparatos, arquivos de propriedades e a própria skill de verificação. Nunca edite código de produto durante uma execução, a menos que o usuário peça. Quando uma propriedade falhar no código atual, não enfraqueça a propriedade nem o modelo para fazê-la passar. Relate a falha.

## Passada

1. **Encontre as checagens.** Uma skill de verificação não tem nome fixo; então encontre-a pelo que ela faz: uma skill do projeto que roda um model checker, um provador ou outro verificador contra um código nomeado. Leia cada uma que encontrar, ou a que o usuário nomeou. Para cada checagem, colete a propriedade, o código que ela cobre, os limites e as suposições, o comando que a roda e o commit em que ela foi confirmada pela última vez como descrição do código. Se não existir skill de verificação, pare e aponte `/create-formal-verification-skill`. Se a skill não registrar um commit de sincronia, use o último commit que mudou os arquivos de verificação, e diga que fez isso.

2. **Rode como está.** Rode cada checagem uma vez antes de mudar qualquer coisa, e registre o resultado. Uma aprovação aqui não diz que o código está correto. Diz que a descrição antiga ainda vale. Uma falha aqui pode ser deriva ou um bug. Não decida qual até o passo 5.

3. **Leia toda mudança no código coberto.** Faça o diff dos arquivos cobertos do commit de sincronia até o commit atual, e leia cada mensagem de commit. Procure também código que se moveu: uma função coberta que foi renomeada, dividida ou movida para outro arquivo ainda é código coberto. Procure também código novo que toca no estado que uma checagem protege, como uma função nova que escreve os mesmos campos. Para cada mudança, decida qual destas ela é:
   - **Sem efeito.** A mudança não altera nada do que a verificação descreve, como formatação, comentários ou caminhos de código que a verificação não cobre. Confira isso contra o modelo ou o aparato, não contra a mensagem de commit.
   - **A verificação não descreve mais o código.** Um passo que era uma ação indivisível agora são dois, um ramo foi adicionado ou removido, uma checagem mudou de lugar, um caminho novo alcança o estado protegido, ou um valor agora tem outra faixa. O modelo ou o aparato precisa mudar.
   - **A promessa mudou de propósito.** A mudança altera o que o código promete, e uma evidência na mudança diz que isso é intencional: o comentário de documentação, os testes, o changelog ou a mensagem de commit. A propriedade precisa mudar, e você precisa citar essa evidência.
   - **A promessa pode estar quebrada.** O código mudou, e nenhuma evidência diz que a promessa mudou. Trate uma falha que se siga como candidata a bug.

4. **Atualize a partir do código, não do resultado.** Mude o modelo ou o aparato para que cada parte alterada volte a apontar para um código que um revisor consegue abrir, e mantenha um passo indivisível do código como um passo na verificação. Escreva a atualização a partir do código antes de rodar de novo, e não a molde pelo que faz a checagem passar. Mude uma propriedade só por uma promessa que mudou de propósito. Anote a redação antiga, a redação nova e a evidência. Mantenha os limites, a menos que a mudança os torne errados. Se precisar reduzir um limite, diga isso no relatório.

5. **Rode de novo e julgue cada resultado.**
   - **Passa:** a checagem pode estar passando sobre uma descrição que perdeu a capacidade de falhar. Quebre o código novo do jeito contra o qual a propriedade protege, como remover uma checagem nova ou reordenar um passo novo, e confirme que a checagem pega. Depois descarte a quebra.
   - **Falha:** reproduza o contraexemplo contra o código real, passo a passo. Se um passo não pode acontecer no código, a verificação está errada. Conserte a verificação, e diga o que estava errado. Se todo passo pode acontecer, é um bug. Nomeie o commit que o introduziu, conte o contraexemplo como uma sequência de passos nas palavras do próprio código, e declare o dano em uma frase. Se um teste ou uma reprodução barata contra o código real mostrar o bug, adicione-o ao relatório como evidência. Não faça commit dele no código de produto.

6. **Atualize a skill de verificação.** Atualize o código que cada checagem cobre, os comandos, os limites, as suposições e o commit de sincronia. Defina o commit de sincronia como o commit que você checou. Não mova o commit de sincronia de uma checagem bloqueada, e diga isso no relatório. Depois siga a skill de verificação uma vez, como o próximo agente faria, para saber que os passos dela ainda rodam.

## Relatório

Diga ao usuário, para cada checagem:

- o resultado, e os commits que você leu;
- o que mudou na verificação e por quê, com uma razão curta para cada mudança: o código mudou de forma, ou a promessa mudou de propósito (com a evidência);
- o resultado da nova execução, e a quebra que você usou para mostrar que a checagem atualizada ainda consegue falhar;
- cada bug, em palavras simples: o contraexemplo como passos nas palavras do código, o dano e o commit que o introduziu;
- o que a verificação ainda não cobre, incluindo código novo que ela deveria cobrir e não cobre.

Diga com todas as letras quais falhas eram deriva na verificação e quais eram bugs no código. Para uma checagem que passava antes de você atualizá-la e falha depois, diga que a aprovação antiga era sobre uma descrição desatualizada.

Ponha as atualizações da verificação em uma mudança própria, separada de qualquer correção de produto.

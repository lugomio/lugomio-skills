---
name: blast-radius
description: "Descubra o que uma mudança pode quebrar em outro lugar antes de ela ser entregue, além do diff, e prove o único fato que a torna segura rodando código real em vez de escrever sobre ele. Use para 'raio de impacto de X', 'o que isto pode quebrar', ou ao revisar um diff pequeno em que você não confia."
disable-model-invocation: true
---

# Blast radius

Descubra o que uma mudança quebra em outro lugar, antes de ela ser entregue. Use para "raio de impacto de X", "o que isto pode quebrar", ou ao revisar um diff pequeno em que você ainda não confia.

Companheira de `how` e `why`. `how` diz o que o código faz. `why` diz por que ele tem essa forma. Blast radius diz o que ele quebra em outro lugar.

Listar os chamadores não é o trabalho. O agente consegue achá-los com grep em um segundo. O trabalho é a quebra que o grep não mostra.

## Não confie no seu próprio texto

Um texto de raio de impacto que soa certo não vale nada. Ele convence seja verdadeiro ou não. Então não devolva o texto. Encontre o fato ou os dois fatos de que tudo depende e prove-os rodando código.

### Quanta certeza você tem

Para cada fato de que a segurança da mudança depende, leve-o o mais longe nesta lista que for barato, e diga onde parou.

1. Você disse. Sozinho, não vale nada.
2. Você apontou a linha. Um `file:line` real, ou o código-fonte da própria biblioteca.
3. Você mostrou que o caso ruim não pode acontecer. Você percorreu a falha passo a passo e ela não chega lá.
4. Você rodou. Um script ou teste que chama o código real e falha com estardalhaço se você estiver errado.
5. Você reproduziu no app em execução.

O passo 4 costuma ser um script pequeno que importa a mesma biblioteca que o app entrega e chama exatamente a função que preocupa você.

## Passos

1. Leia a mudança. O diff, os símbolos que ele adiciona, muda e apaga, e o que ele passa a fazer de diferente, incluindo a parte que o diff não explicita. Puxe o PR e os commits dele.
2. Encontre o único fato que a torna segura. A maioria das mudanças que parecem arriscadas é segura por causa de um único fato, como "esta chamada só descarta entradas de cache já mortas e não faz mais nada". Encontre esse fato. Se ele se sustenta, a maioria dos casos arriscados é liberada de uma vez. Gaste o seu tempo aqui, não em uma lista longa de talvez.
3. Olhe onde o grep para. Leia o código-fonte da biblioteca que você chama, e cheque a versão fixada dela e qualquer patch local. Descubra quando as coisas rodam: microtasks, unmount e teardown, Solid contra React. Siga o que uma busca por símbolo deixa passar: o JSON que uma API devolve, uma coluna de banco, um formato de transmissão, outra linguagem lendo os mesmos bytes, uma feature flag, código três saltos adiante.
4. Seja honesto sobre cada risco. Dê a ele uma chance real de acontecer e um custo real se acontecer. Mantenha os riscos que você confirmou. Liste separadamente os que você checou e liberou. Cite um `file:line` real; uma busca que não acha nada ainda é uma resposta, e nunca invente um chamador ou uma API.
5. Prove o fato único. Escreva um script ou teste que roda o código real, rode-o e cole o que aconteceu.
6. Para uma mudança grande ou ampla, rode-a como uma `arena`. Faça a mesma pergunta a mais de um modelo e junte as respostas. Modelos diferentes pegam bugs reais diferentes.

## O que devolver

- **O que ela faz.** O que mudou, incluindo a parte que não é óbvia.
- **O único fato que a torna segura.** Declare-o, diga até qual passo você o levou e mostre a prova. Se não conseguiu provar, escreva não provado.
- **Riscos.** Cada um nomeia como quebra, o `file:line`, a probabilidade e a gravidade, e como checar. Cole a prova dos que importam.
- **Liberados.** O que você checou e por que está certo.
- **Antes do merge.** O teste ou a reprodução mais barata que pega o bug real, incluindo o script que você escreveu.

Passe o texto pela `unslop`, cite código real e tire tudo o que for privado antes de ele ir a qualquer lugar público.

**Resposta:** o texto acima, com o único fato de segurança provado ou marcado como não provado.

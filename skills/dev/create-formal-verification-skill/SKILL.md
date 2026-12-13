---
name: create-formal-verification-skill
description: "Gere uma skill local do projeto que verifica formalmente o código em que um bug custa mais e os testes alcançam menos, em qualquer linguagem, com a ferramenta de verificação que couber. Use com /create-formal-verification-skill, \"faça model checking desta corrida\", \"prove este invariante\", ou quando concorrência, novas tentativas, máquinas de estado, parsers ou código inseguro precisarem de mais que testes."
disable-model-invocation: true
---

# Create a formal verification skill

Um teste checa os casos que alguém pensou em escrever. A verificação formal checa todo caso dentro de um escopo declarado: toda ordem de passos em um modelo, toda entrada até um limite, ou toda entrada. Esta skill encontra a parte do repositório em que isso mais importa, verifica uma propriedade dela e deixa uma skill local do projeto que permite ao próximo agente checar uma mudança contra essa propriedade. Escreva essa skill para um agente que a lê a frio, no meio de uma mudança, e nunca viu o seu trabalho. O usuário precisa conseguir confiar no resultado e agir com base nele sem aprender a linguagem de verificação.

## Escolha o alvo a partir do código

Responda a partir da base de código, e pergunte ao usuário só o que você não consegue observar. Se o usuário nomeou uma área ou um bug, comece por aí.

Um bom alvo é uma promessa que o código faz, em que uma quebra prejudica usuários e os testes raramente alcançam o caso que a quebra. Escolha o alvo mais forte desse tipo no repositório, não o mais fácil de verificar.

## Deixe a pergunta escolher a ferramenta

Escolha a ferramenta que responde à pergunta pelo menor custo: um model checker, um assistente de provas, um verificador baseado em SMT ou outra ferramenta. Saber se eventos podem acontecer em uma ordem ruim costuma pedir um model checker sobre um modelo pequeno do design, e TLA+ é o padrão para isso em qualquer linguagem. Saber se o próprio código se comporta para toda entrada, como em segurança de memória, overflow ou um invariante de estrutura de dados, costuma pedir um verificador que roda sobre o código. Se nenhum verificador roda nesta linguagem, diga isso, e teste o código real com entradas geradas, não um modelo da função feito à mão. Uma propriedade que precisa valer em todo tamanho, em que um limite não basta, pode precisar de uma prova. Prefira uma ferramenta que os desenvolvedores do repositório consigam instalar e rodar, e diga ao usuário por que a escolheu.

## O que a torna boa

- **Fiel ao código.** Toda parte do modelo ou da prova aponta para um código que um revisor consegue abrir. O que a verificação trata como um passo indivisível é um passo indivisível no código. Os nomes vêm deste repositório.
- **Capaz de falhar.** Uma checagem que você nunca viu falhar não prova nada. Mostre cada propriedade falhando em uma variante quebrada do código que ela protege, como uma checagem removida ou um passo reordenado.
- **Achados continuam achados.** Quando o código atual quebra a propriedade, relate isso com o contraexemplo nos termos do código. Não enfraqueça a propriedade nem o modelo até passar, e não mude código de produto a menos que o usuário peça.
- **Honesta quanto ao escopo.** Diga o que está verificado, sob quais limites e suposições, e o que ficou de fora. Uma aprovação cobre o modelo ou o limite, não o sistema inteiro.
- **Legível sem a ferramenta.** Declare a propriedade e o dano em uma frase simples cada. Conte um contraexemplo como uma sequência curta de passos nas palavras do código.
- **Barata de rodar de novo.** Um comando, uma versão de ferramenta reproduzível e uma execução curta o bastante para que o próximo agente a use em toda mudança relevante.
- **Mantida em passo com o código.** Registre quais arquivos e funções cada checagem cobre, e o commit em que você confirmou pela última vez que a verificação os descreve. Quando o código coberto mudar depois desse commit, o próximo agente consegue ver que a verificação precisa de outro olhar.

## Gere a skill de verificação

Escreva uma skill local do projeto com um frontmatter que nomeia a área e diz quando usá-la. Sem frontmatter, a skill nunca é registrada. Só pela skill, o próximo agente precisa conseguir dizer se uma mudança toca no código verificado, rodar a checagem, distinguir um bug real de um erro de modelagem e atualizar a verificação quando uma mudança é intencional. Ponha na skill o registro de cobertura e o commit de sincronia, e diga ao próximo agente para avançar o commit de sincronia só depois de confirmar que a verificação descreve o código no commit novo. Use os comandos, os caminhos e os substantivos reais deste repositório, e não deixe marcadores de lugar.

Se a checagem for um modelo TLA+, diga ao próximo agente para contar cada violação de invariante que o checker encontrar como o caminho mais curto dela, em palavras simples e nos termos do código, sem exigir que o leitor conheça TLA+.

## Prove antes de entregar

Siga a skill gerada uma vez, como o próximo agente faria, em uma mudança de rascunho que quebra a propriedade no código real. Ela precisa pegar a quebra. Depois descarte a mudança de rascunho e confirme que a checagem voltou ao ponto de partida: passando, ou falhando só nos achados que você vai relatar. Uma skill de verificação que nunca rodou é um rascunho. Se a skill deixar a quebra passar ou um passo não rodar, conserte a skill ou a verificação, não a mudança de rascunho.

## Entregue

Diga ao usuário o que você verificou, qual ferramenta usou e por quê, os limites, o que a checagem encontrou em palavras simples, como rodá-la e o que ela não cobre. Sugira um segundo alvo só se tiver encontrado um próximo. Aponte ao usuário `/maintain-formal-verification-skill` para trazer a verificação de volta ao passo depois de mudanças que não a checaram de novo.

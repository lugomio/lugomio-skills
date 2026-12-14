---
name: create-formal-verification-skill
description: "Gere uma skill local do projeto que verifica formalmente o código em que um bug sai mais caro e em que os testes menos chegam. Vale para qualquer linguagem, com a ferramenta de verificação que servir. Use com /create-formal-verification-skill, 'faça model checking desta corrida', 'prove este invariante', ou quando concorrência, novas tentativas, máquinas de estado, parsers ou código inseguro precisarem de mais do que testes."
disable-model-invocation: true
---

# Create a formal verification skill

Um teste checa os casos que alguém lembrou de escrever. A verificação formal checa todos os casos dentro de um escopo declarado: toda ordem de passos em um modelo, toda entrada até um limite, ou toda entrada. Esta skill acha a parte do repositório em que isso mais importa e verifica uma propriedade dessa parte. Ela deixa uma skill local do projeto, para que o próximo agente consiga checar uma mudança contra essa propriedade. Escreva essa skill para um agente que vai ler sem contexto nenhum, no meio de uma mudança, e que nunca viu o seu trabalho. O usuário tem que conseguir confiar no resultado e agir com base nele sem aprender a linguagem de verificação.

## Escolha o alvo a partir do código

Tire as respostas da base de código. Pergunte ao usuário só o que você não consegue ver sozinho. Se o usuário citou uma área ou um bug, comece por aí.

Um bom alvo é uma promessa que o código faz e que tem duas características: quando a promessa quebra, os usuários saem prejudicados, e os testes raramente chegam no caso que quebra a promessa. Escolha o alvo mais forte desse tipo no repositório, não o mais fácil de verificar.

## Deixe a pergunta escolher a ferramenta

Escolha a ferramenta que responde à pergunta com o menor custo: um model checker, um assistente de provas, um verificador baseado em SMT ou outra ferramenta. Se a pergunta é se eventos podem acontecer em uma ordem ruim, normalmente a resposta é um model checker rodando sobre um modelo pequeno do design. Para isso, TLA+ é o padrão em qualquer linguagem. Se a pergunta é se o próprio código se comporta bem para toda entrada, como em segurança de memória, overflow ou um invariante de estrutura de dados, normalmente a resposta é um verificador que roda sobre o código. Se nenhum verificador roda nesta linguagem, diga isso. Nesse caso, teste o código real com entradas geradas. Não teste um modelo da função feito à mão. Uma propriedade que tem que valer para qualquer tamanho, em que um limite não basta, pode precisar de uma prova. Prefira uma ferramenta que os desenvolvedores do repositório consigam instalar e rodar. Diga ao usuário por que você escolheu essa ferramenta.

## O que a torna boa

- **Fiel ao código.** Cada parte do modelo ou da prova aponta para um código que um revisor consegue abrir. O que a verificação trata como um passo indivisível é um passo indivisível no código. Os nomes vêm deste repositório.
- **Capaz de falhar.** Uma checagem que você nunca viu falhar não prova nada. Mostre cada propriedade falhando em uma versão quebrada do código que ela protege, por exemplo com uma checagem removida ou um passo fora de ordem.
- **Achados continuam achados.** Quando o código atual quebra a propriedade, relate isso, com o contraexemplo descrito nos termos do código. Não enfraqueça a propriedade nem o modelo até a checagem passar. Não mude código de produto, a não ser que o usuário peça.
- **Honesta quanto ao escopo.** Diga o que está verificado, com quais limites e suposições, e o que ficou de fora. Uma aprovação cobre o modelo ou o limite, não o sistema inteiro.
- **Legível sem a ferramenta.** Escreva a propriedade em uma frase simples e o dano em outra frase simples. Conte um contraexemplo como uma sequência curta de passos, com as palavras do código.
- **Barata de rodar de novo.** Um comando, uma versão de ferramenta reproduzível e uma execução curta o bastante para o próximo agente rodar em toda mudança relevante.
- **Mantida em passo com o código.** Registre quais arquivos e funções cada checagem cobre. Registre também o commit em que você confirmou pela última vez que a verificação descreve esses arquivos e funções. Quando o código coberto mudar depois desse commit, o próximo agente consegue ver que a verificação precisa ser olhada de novo.

## Gere a skill de verificação

Escreva uma skill local do projeto com um frontmatter que diz qual é a área e quando usar a skill. Sem frontmatter, a skill nunca é registrada. Só com a skill em mãos, o próximo agente tem que conseguir fazer quatro coisas: dizer se uma mudança toca no código verificado, rodar a checagem, separar um bug real de um erro de modelagem e atualizar a verificação quando uma mudança é intencional. Ponha na skill o registro de cobertura e o commit de sincronia. Diga ao próximo agente para avançar o commit de sincronia só depois de confirmar que a verificação descreve o código no commit novo. Use os comandos, os caminhos e os nomes reais deste repositório. Não deixe marcadores de lugar.

Se a checagem for um modelo TLA+, diga ao próximo agente como relatar cada violação de invariante que o checker achar. Ele deve contar o caminho mais curto até a violação, em palavras simples e nos termos do código. O leitor não pode precisar conhecer TLA+ para entender.

## Prove antes de entregar

Siga a skill gerada uma vez, como o próximo agente faria. Faça isso em uma mudança de rascunho que quebra a propriedade no código real. A skill tem que pegar a quebra. Depois descarte a mudança de rascunho e confirme que a checagem voltou ao ponto de partida: passando, ou falhando só nos achados que você vai relatar. Uma skill de verificação que nunca rodou é um rascunho. Se a skill deixar a quebra passar, ou se um passo não rodar, conserte a skill ou a verificação. Não conserte a mudança de rascunho.

## Entregue

Diga ao usuário o que você verificou, qual ferramenta usou e por quê, e quais são os limites. Diga em palavras simples o que a checagem achou, como rodar a checagem e o que ela não cobre. Só sugira um segundo alvo se você tiver achado um próximo. Indique ao usuário `/maintain-formal-verification-skill`, que serve para pôr a verificação de novo em passo com o código depois de mudanças que não checaram a verificação de novo.

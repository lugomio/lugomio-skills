---
name: principle-test-behavior-not-implementation
description: "Aplique ao escrever, mudar ou manter um teste. Afirme o que os usuários do código conseguem observar, para que o teste falhe quando esse comportamento quebrar e continue passando quando só o interior mudar."
disable-model-invocation: true
---

# Test Behavior, Not Implementation

Um teste é uma afirmação sobre o que os usuários do código conseguem observar pela interface dele: valores de retorno, erros, estado que eles conseguem ler de volta e efeitos em sistemas externos. Helpers privados, ordem interna de chamadas e dados intermediários são implementação.

Julgue cada teste contra duas edições imaginadas:

- **Quebre o comportamento** (um valor errado, um efeito pulado ou duplicado). Se o teste ainda passa, ele não prova nada. As causas usuais são uma asserção frouxa, um valor esperado calculado pelo próprio código sob teste e uma asserção sobre dados que o próprio teste construiu.
- **Mude o interior** e mantenha todo resultado observável. Se o teste falha, ele está preso à implementação.

Mantenha o teste que pega a primeira edição e sobrevive à segunda. Reescreva ou apague o resto. Exercite o código pela interface pública com uma entrada concreta, e derive o valor esperado do requisito. O que um serviço externo recebe é comportamento. Uma chamada a um helper interno não é. Acompanhe todo "isto nunca acontece" de um caso em que acontece. Afirme o tipo de erro sobre o qual os chamadores se ramificam, não a mensagem.

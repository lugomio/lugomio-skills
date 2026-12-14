# Test Behavior, Not Implementation

**Quando usar:** ao escrever, mudar ou manter um teste. Afirme o que os usuários do código conseguem observar. Assim o teste falha quando esse comportamento quebra e continua passando quando só o interior muda.

Um teste é uma afirmação sobre o que os usuários do código conseguem observar pela interface dele: valores de retorno, erros, estado que eles conseguem ler de volta e efeitos em sistemas externos. Helpers privados, ordem interna de chamadas e dados intermediários são implementação.

Não escreva um teste que só prova o que se vê olhando a tela. Para aparência, a prova é uma captura de tela ou uma gravação. Teste a lógica que decide o que a tela mostra.

Avalie cada teste imaginando duas edições no código:

- **Quebre o comportamento** (um valor errado, um efeito pulado ou duplicado). Se o teste ainda passa, ele não prova nada. As causas mais comuns são uma asserção frouxa, um valor esperado calculado pelo próprio código sob teste e uma asserção sobre dados que o próprio teste construiu.
- **Mude o interior** e mantenha todo resultado observável. Se o teste falha, ele está preso à implementação.

Fique com o teste que pega a primeira edição e sobrevive à segunda. Reescreva ou apague o resto. Exercite o código pela interface pública, com uma entrada concreta, e tire o valor esperado do requisito. O que um serviço externo recebe é comportamento. Uma chamada a um helper interno não é. Para todo "isto nunca acontece", escreva junto um caso em que isso acontece. Afirme o tipo de erro que os chamadores usam para decidir o que fazer, não a mensagem.

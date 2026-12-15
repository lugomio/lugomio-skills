# Build the Lever

**Quando usar:** quando o trabalho se repete ou a prova precisa ser refeita: três ou mais edições parecidas, uma migração, uma análise ou checagem que alguém vai rodar de novo. Em vez de fazer à mão, construa a ferramenta que faz ou prova o trabalho (codemod, script, gerador ou uma skill que seus subagentes seguem). A ferramenta é o artefato que um revisor pode rodar de novo.

Quando o trabalho se repete ou a prova precisa ser refeita, não faça o trabalho à mão. Construa a ferramenta que faz o trabalho: um codemod, um script, um gerador ou uma checagem que roda de novo. O critério é repetição ou risco: três ou mais edições parecidas, uma mudança em que um erro silencioso custa caro, ou uma checagem que um revisor vai querer rodar de novo. O que é pequeno e acontece uma vez só, faça à mão.

- Faça a primeira unidade à mão. Depois construa a ferramenta e prove que ela funciona rodando a ferramenta de novo sobre essa mesma unidade. Garanta que rodar a ferramenta de novo seja seguro.
- Uma ferramenta determinística é melhor do que distribuir o trabalho entre agentes. Quando você distribuir, escreva a receita, o contrato de verificação e os limites em uma única skill. Os delegados leem essa skill e não podem editar.
- Aplicar este princípio produz um arquivo. Se o diff não tem script, codemod, gerador ou skill de delegado, você não aplicou o princípio. Faça commit desse arquivo quando o trabalho durar mais que a sessão e o usuário tiver pedido o commit.
- Construa o menor script que faz ou prova o trabalho. Nunca construa um framework.

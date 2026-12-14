# Foundational Thinking

**Quando usar:** antes de escrever lógica: ao escolher os tipos centrais e as estruturas de dados, e ao decidir a ordem entre trabalho de base e de funcionalidade. Acerte as estruturas de dados para que o código que vem depois fique óbvio.

Acerte a forma dos dados antes de escrever lógica. Defina os tipos centrais cedo. Levante todos os padrões de acesso e escolha estruturas que combinem com os caminhos mais usados. Elimine a repetição na estrutura, não linha por linha.

A base vem primeiro. O que ajuda todas as fases seguintes (CI, testes, tipos compartilhados) entra primeiro, logo depois de remover o código morto. Faça commits pequenos, cada um com um único propósito.

Para estado compartilhado por atores concorrentes, veja o princípio **separate-before-serializing-shared-state**.

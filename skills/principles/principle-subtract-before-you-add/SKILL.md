---
name: principle-subtract-before-you-add
description: "Aplique ao ordenar uma adição, refatoração ou reescrita. Remova primeiro código morto, validadores redundantes e referências vazias, depois construa sobre a base mais simples."
disable-model-invocation: true
---

# Subtract Before You Add

Ao evoluir um sistema, remova complexidade primeiro, depois construa. Tenda para a subtração.

Faça da simplificação um investimento contínuo. Deixe o design um pouco mais simples e mais capaz, atrás de uma superfície igual ou menor do que a que você encontrou.

- Ordene a remoção antes da construção
- Corte antes de polir (chegue ao mínimo antes de investir em qualidade)
- Projete para o uso observado, não para casos de borda especulativos
- Nada de validadores, parsers ou guardas especulativos além do que a especificação exige
- Simplifique prompts (remova instruções redundantes e modelos em excesso)
- Quando uma referência não tem conteúdo novo, apague-a em vez de deixar um arquivo vazio no lugar

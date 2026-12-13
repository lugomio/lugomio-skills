---
name: principle-laziness-protocol
description: "Aplique ao refatorar, ao avaliar o tamanho do diff, ou diante da tentação de adicionar abstrações, camadas ou sinais passados de função em função. Tenda para a remoção e para a menor mudança que resolve o problema."
disable-model-invocation: true
---

# Laziness Protocol

- **Consolide decisões.** Não repita a mesma escolha em vários lugares. Coloque-a atrás de uma única fonte de verdade e passe o resultado como uma flag simples.
- **Minimize o diff.** Faça a menor mudança que resolve o problema. Menos linhas vencem código repetitivo "elegante".

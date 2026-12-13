---
name: deslop
description: Remove a enrolação de código gerada por IA e limpa o estilo do código
---

# Remove AI code slop

Confira o diff contra a main e remova a enrolação gerada por IA que a branch introduziu.

## Áreas de foco

- Comentários a mais, desnecessários ou inconsistentes com o estilo local
- Checagens defensivas ou blocos try/catch anormais para caminhos de código confiáveis
- Casts para `any` usados só para contornar problemas de tipo
- Código muito aninhado que deveria ser simplificado com retornos antecipados
- Outros padrões inconsistentes com o arquivo e com a base de código em volta

## Salvaguardas

- Mantenha o comportamento inalterado, a menos que esteja corrigindo um bug claro.
- Prefira edições mínimas e focadas a reescritas amplas.
- Mantenha o resumo final conciso (de 1 a 3 frases).

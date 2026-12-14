---
name: deslop
description: "Tira do código a enrolação gerada por IA e limpa o estilo do código"
---

# Remove AI code slop

Compare o diff com a main. Tire a enrolação gerada por IA que a branch trouxe.

## Áreas de foco

- Comentários sobrando, comentários desnecessários ou comentários que não combinam com o estilo do arquivo
- Checagens defensivas ou blocos try/catch fora do normal em caminhos de código que são confiáveis
- Casts para `any` usados só para escapar de problemas de tipo
- Código com muitos níveis de aninhamento, que ficaria mais simples com retornos antecipados
- Outros padrões que não combinam com o arquivo nem com a base de código em volta

## Salvaguardas

- Não mude o comportamento, a não ser que você esteja corrigindo um bug claro.
- Prefira edições pequenas e focadas a reescritas grandes.
- Deixe o resumo final curto (de 1 a 3 frases).

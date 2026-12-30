---
name: deslop
description: "Tira do código a enrolação gerada por IA e limpa o estilo do código. Use uma vez, sobre o diff inteiro, com o código pronto e antes de entregar, ou com 'deslop', 'limpa este diff'."
---

# Deslop

Olhe o diff inteiro da branch, com `git diff <base>...HEAD`. Se houver mudança sem commit, olhe também essa mudança. O `git diff` não mostra arquivo novo: ache os arquivos novos com `git status --short` e leia cada um. Tire a enrolação gerada por IA que esse diff trouxe.

## Áreas de foco

- Comentários sobrando, comentários desnecessários ou comentários que não combinam com o estilo do arquivo. Se uma regra do projeto pedir outro estilo, a regra vence
- Checagens defensivas ou blocos try/catch fora do normal em caminhos de código que são confiáveis
- Casts ou anotações usados só para desligar a checagem de tipos
- Código com muitos níveis de aninhamento, que ficaria mais simples com retornos antecipados
- Outros padrões que não combinam com o arquivo nem com a base de código em volta

## Comentários que são sintoma

- Um comentário que explica um remendo aponta para uma causa que ninguém corrigiu. Mantenha o comentário e diga no resumo qual é a causa.
- Um comentário de restrição, como "não remova" ou "não mude este texto", é uma regra sem checagem. Proponha no resumo o tipo, o teste ou o lint que substitui o comentário.
- Uma supressão de lint ou de checagem de tipos só fica com o motivo escrito ao lado. Sem motivo, tire a supressão e corrija o que ela escondia.

## Salvaguardas

- Não mude o comportamento, a não ser que você esteja corrigindo um bug claro.
- Prefira edições pequenas e focadas a reescritas grandes.
- Deixe o resumo final curto: de 1 a 3 frases, mais uma linha para cada comentário que é sintoma. Diga quantos arquivos o diff tem e quantos você leu.

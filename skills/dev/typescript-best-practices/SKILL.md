---
name: typescript-best-practices
description: "Boas práticas de TypeScript. Use quando for ler ou editar qualquer arquivo .ts ou .tsx."
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

# TypeScript best practices

Aplique primeiro o princípio **model-the-domain**.

| Regra | Resumo |
|------|---------|
| Uniões discriminadas | Modele as variantes com um discriminante literal `kind`, para que não dê para representar estados impossíveis. Nada de sacolas de campos opcionais. |
| Tipos com marca | Marque os primitivos com `& { readonly __brand: "X" }`, para que ninguém troque um pelo outro. Valide uma vez, na fronteira. Uma marca vem de um type guard que verifica (`input is AgentId`), nunca de `as`. |
| Modelagem construtiva | Monte a forma de um jeito que não dê para construir o valor ilegal. Use `[T, ...T[]]` para não vazio, `[T, T][]` para comprimento par, `start` mais `duration` para um intervalo. Não use uma guarda em tempo de execução, e não fique desejando tipos de refinamento. |
| Tipo total mais simples | Mantenha `T[]` enquanto toda operação sobre ele continuar total. Só fortaleça para `NonEmpty<T>` onde o tipo frouxo obriga a usar `!`, um cast ou um throw de "nunca deveria acontecer". |
| `unknown` em vez de `any` | Dado externo é `unknown`. |
| Esquemas antes de guardas | Antes de escrever à mão um type guard propriedade por propriedade, use a biblioteca de esquemas em tempo de execução do repositório e infira o tipo a partir do esquema, como em `z.infer`. |
| Sem casts `as` | Todo `as` é uma quebra em tempo de execução esperando para acontecer. Só faça cast depois da validação. |
| Hierarquia de estreitamento | Switch no discriminante > operador `in` > `typeof`/`instanceof` > type guard definido pelo usuário > `as`. |
| Type guards | Um type guard precisa verificar o que afirma. Um guard mentiroso é pior que `as`, porque o bug se esconde atrás de um nome que diz que é seguro. Use nomes `isX` ou `hasX`. |
| Exaustividade | Ponha `const _exhaustive: never = x;` nos ramos default, para que o compilador acuse erro quando alguém adicionar uma variante nova. |
| `satisfies` em vez de `as` | Valida o valor sem alargar os tipos literais. |
| Validação na fronteira | Converta onde o dado entra, para um tipo de domínio com nome. `Record<string, unknown>` (escrito do jeito que for) para nessa conversão. Dali para dentro, confie nos tipos. Veja o princípio **boundary-discipline**. |
| Tipos derivados de esquema | Antes de declarar uma interface nova, tente `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof`. |
| Argumentos em objeto | Passe objetos, não argumentos posicionais, para que a ordem dos argumentos fique documentada sozinha. Não faça isso em caminhos quentes (renderização por frame, tokenizadores, parsers). |
| Testes reais | Não faça mock do que você pode rodar. Prefira as primitivas de teste reais do framework, com checagens de vazamento e de descarte, e verifique a UI em um build rodando. Só faça mock do que você não consegue rodar localmente. |
| Telemetria estruturada | Prefira diagnósticos de logger estruturado, com contexto suficiente para depurar a partir de um id. Sem `console.log` em código entregue. |

Exemplos: `references/patterns.md`.

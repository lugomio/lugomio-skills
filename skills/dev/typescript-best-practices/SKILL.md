---
name: typescript-best-practices
description: Boas práticas de TypeScript. Use ao ler ou editar qualquer arquivo .ts ou .tsx.
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

# TypeScript best practices

Aplique primeiro a skill de princípio **type-system-discipline**.

| Regra | Resumo |
|------|---------|
| Uniões discriminadas | Modele as variantes com um discriminante literal `kind`, para que estados impossíveis não possam ser representados. Nada de sacolas de campos opcionais. |
| Tipos com marca | Marque os primitivos com `& { readonly __brand: "X" }`, para que não possam ser trocados. Valide uma vez, na fronteira. Uma marca vem de um type guard que verifica (`input is AgentId`), nunca de `as`. |
| Modelagem construtiva | Monte a forma de modo que o valor ilegal não possa ser construído. `[T, ...T[]]` para não vazio, `[T, T][]` para comprimento par, `start` mais `duration` para um intervalo. Não uma guarda em tempo de execução, não um desejo por tipos de refinamento. |
| Tipo total mais simples | Mantenha `T[]` enquanto toda operação sobre ele continuar total. Fortaleça para `NonEmpty<T>` só onde o tipo frouxo força `!`, um cast ou um throw de "nunca deveria acontecer". |
| `unknown` em vez de `any` | Dado externo é `unknown`. |
| Esquemas antes de guardas | Antes de escrever à mão um type guard propriedade por propriedade, use a biblioteca de esquemas em tempo de execução do repositório e infira o tipo a partir do esquema, como em `z.infer`. |
| Sem casts `as` | Todo `as` é uma quebra em tempo de execução esperando para acontecer. Faça cast só depois da validação. |
| Hierarquia de estreitamento | Switch no discriminante > operador `in` > `typeof`/`instanceof` > type guard definido pelo usuário > `as`. |
| Type guards | Precisam verificar o que afirmam. Um guard mentiroso é pior que `as`, porque o bug se esconde atrás de um nome que diz que é seguro. Dê a eles nomes `isX` ou `hasX`. |
| Exaustividade | `const _exhaustive: never = x;` nos ramos default, para que o compilador acuse erro quando uma variante nova for adicionada. |
| `satisfies` em vez de `as` | Valida o valor sem alargar os tipos literais. |
| Validação na fronteira | Converta onde o dado entra, para um tipo de domínio com nome. `Record<string, unknown>` (escrito como for) para nessa conversão. Dentro, confie nos tipos. Veja a skill de princípio **boundary-discipline**. |
| Tipos derivados de esquema | Recorra a `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof` antes de declarar uma interface nova. |
| Argumentos em objeto | Passe objetos, não argumentos posicionais, para que a ordem dos argumentos se documente sozinha. Dispense em caminhos quentes (renderização por frame, tokenizadores, parsers). |
| Testes reais | Não faça mock do que você pode rodar. Prefira as primitivas de teste reais do framework, com checagens de vazamento e de descarte, e verifique a UI em um build rodando. Faça mock só do que você não consegue rodar localmente. |
| Telemetria estruturada | Prefira diagnósticos de logger estruturado, com contexto suficiente para depurar a partir de um id. Sem `console.log` em código entregue. |

Exemplos: `references/patterns.md`.

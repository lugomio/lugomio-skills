# Padrões de TypeScript

Exemplos de código para cada regra do `SKILL.md`. Os princípios por trás valem para qualquer linguagem. Veja as skills de princípio **type-system-discipline** e **boundary-discipline**.

## Tipos com marca

Marque os primitivos para que não possam ser trocados. Valide uma vez, na fronteira. O código adiante confia no tipo.

```ts
type AgentId = string & { readonly __brand: "AgentId" };

function isAgentId(input: string): input is AgentId {
  return isUUID(input);
}

function parseAgentId(input: string): AgentId {
  if (!isAgentId(input)) throw new Error(`Invalid agent id: ${input}`);
  return input;
}

function focusAgent(id: AgentId): void {
  /* input is trusted */
}
```

Siga a forma `readonly __brand: 'X'`. Não invente uma convenção nova.

## Uniões discriminadas

Modele as variantes com um discriminante literal. Toda variante tem o mesmo nome de campo e o valor de cada variante é único, então combinações impossíveis não podem ser representadas.

```ts
// Don't. Boolean + optionals lets contradictory states exist.
type DiffState = { loading: boolean; diff?: GitDiff; error?: string };

// Do. Only valid states exist.
type DiffState =
  | { kind: "loading" }
  | { kind: "ready"; diff: GitDiff }
  | { kind: "error"; error: string };
```

Escolha um nome de discriminante (`kind`, `type`, `tag`) e mantenha-o.

## Modelagem construtiva

Monte o tipo a partir de partes que são todas legais, em vez de restringir um tipo frouxo com checagens em tempo de execução.

Não vazio, por uma tupla variádica:

```ts
type NonEmpty<T> = [T, ...T[]];

// Don't: T[] plus a length check every caller must repeat
function pickWinner(entries: string[]): string {
  if (entries.length === 0) throw new Error("no entries");
  return entries[Math.floor(Math.random() * entries.length)];
}

// Do: an empty value of the type can't exist
function pickWinner(entries: NonEmpty<string>): string {
  return entries[Math.floor(Math.random() * entries.length)];
}
```

Onde chega um `T[]` comum, estreite uma vez com um guard. O fato passa então a viajar no tipo:

```ts
const isNonEmpty = <T>(arr: T[]): arr is NonEmpty<T> => arr.length > 0;
```

Comprimento par, como pares:

```ts
type Pairs<T> = [T, T][];
```

Um intervalo de tempo, como início mais duração:

```ts
// Don't: a comment holds the invariant
type TimeRange = { start: Date; end: Date }; // start <= end

// Do: a negative range can't be written; derive end when needed
type TimeRange = { start: Date; durationMs: number };
```

Mantenha `durationMs` como um número comum. Marque-o (conforme Tipos com marca) só se um número cru puder ser passado onde se espera uma duração, não por reflexo. Escolha a representação que torna o estado ruim impossível de construir, depois exponha por cima a leitura de que você precisa (`pairs.flat()`, um helper `rangeEnd()`).

## Tipo total mais simples

Não fortaleça tudo. Mantenha `T[]` quando toda operação sobre ele é total:

```ts
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0); // [] is 0, fine
```

Fortaleça quando o tipo frouxo força uma mentira em um ponto de uso. Os sinais são `!`, `arr[0] as T` e um throw de "nunca deveria acontecer":

```ts
// Don't: partiality smuggled past the compiler
function newestSession(sessions: Session[]): Session {
  return sessions.at(0)!;
}

// Do: strengthen the input; the assertion disappears
function newestSession(sessions: NonEmpty<Session>): Session {
  return sessions[0];
}
```

Enfraquecer o resultado para `Session | undefined` é a outra assinatura total.

## `unknown` em vez de `any`

Dado externo é sempre `unknown`. Estreite antes de usar.

```ts
// Don't
function handle(input: any) {
  return input.foo.bar;
}

// Do
function handle(input: unknown) {
  if (typeof input === "object" && input !== null && "foo" in input) {
    // narrowed; compiler verifies access
  }
}
```

As fontes externas incluem payloads de RPC, `JSON.parse`, `postMessage`, IPC, conteúdo de arquivos, variáveis de ambiente e resultados de banco de dados.

## Esquemas antes de guardas feitas à mão

Antes de escrever um type guard propriedade por propriedade para dado externo, procure a biblioteca de esquemas em tempo de execução do repositório e os esquemas existentes. Deixe um único esquema ser dono da validação e derive dele o tipo TypeScript. Não mantenha um esquema, uma interface duplicada e um guard que podem se afastar um do outro.

```ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["admin", "member"]),
});

type User = z.infer<typeof UserSchema>;

function parseUser(input: unknown): User {
  return UserSchema.parse(input);
}
```

Use `safeParse` quando a falha for um ramo esperado. Use o helper de inferência equivalente quando o repositório usar outra biblioteca de esquemas. Não adicione uma dependência nova de esquemas por causa de um guard. Esta regra prefere o sistema de esquemas em que a base de código já confia.

## Sem casts `as`

Todo `as` é uma possível quebra em tempo de execução. Faça cast só depois que o sistema de tipos tiver verificado a afirmação.

```ts
import { z } from "zod";

// Don't
const user = data as User;

// Don't
function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null && "id" in data;
}

// Do
const userSchema = z.object({ id: z.string(), name: z.string() });
type User = z.infer<typeof userSchema>;

function parseUser(data: unknown): User {
  return userSchema.parse(data);
}
```

Quando o tipo vem primeiro, anote o validador com o tipo que ele prova. O compilador passa então a rejeitar um validador que prova menos que o tipo. Remova `name` do objeto abaixo e a atribuição deixa de compilar.

```ts
type User = { id: string; name: string };

const userSchema: z.ZodType<User> = z.object({ id: z.string(), name: z.string() });
```

Ao tirar um `as` de código existente, identifique por que o TypeScript não consegue inferir:

- Falta um discriminante: adicione um, passe para uma união discriminada.
- Tipo de origem largo demais (por exemplo, `Record<string, unknown>`): estreite-o.
- Fronteira sem tipo: converta com o esquema que é dono da forma. Adicione um esquema só onde não existe nenhum.
- Genuinamente inexprimível: use um tipo com marca ou `satisfies`.

## Hierarquia de estreitamento

Do melhor ao último recurso:

1. **Switch ou if em união discriminada.** O compilador estreita automaticamente.
2. **Operador `in`.** `"key" in obj` estreita para as variantes que contêm aquela chave.
3. **`typeof` / `instanceof`.** Para primitivos e instâncias de classe.
4. **Type guard definido pelo usuário.** Quando os anteriores não bastam.
5. **Cast `as`.** Só depois da validação.

```ts
function area(s: Shape): number {
  if ("radius" in s) return Math.PI * s.radius ** 2; // narrowed to circle
  return s.width * s.height; // narrowed to rect
}
```

## Type guards

Um guard precisa de fato verificar o que afirma. Um guard mentiroso é pior que `as`.

```ts
function isCircle(s: Shape): s is Shape & { kind: "circle" } {
  return s.kind === "circle";
}
```

Prefira o estreitamento por discriminante quando possível.

## Exaustividade

Nos ramos default, atribua o discriminante a uma variável local de tipo `never`.

```ts
// Value-returning switch
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.width * s.height;
    default: {
      const _exhaustive: never = s;
      return _exhaustive;
    }
  }
}

// Void switch
function handle(s: Shape): void {
  switch (s.kind) {
    case "circle":
      drawCircle(s);
      break;
    case "rect":
      drawRect(s);
      break;
    default: {
      const _exhaustive: never = s;
      void _exhaustive;
    }
  }
}
```

Estilo com return em switches que devolvem valor, estilo com void em switches de instrução.

## `satisfies` em vez de `as`

`satisfies` valida sem alargar os tipos literais.

```ts
// Don't. Widens, loses literal types.
const config = { theme: "dark", cols: 3 } as Config;

// Do. Validates AND preserves literal types.
const config = { theme: "dark", cols: 3 } satisfies Config;
// config.theme is "dark" (literal), not string
```

## Validação na fronteira

Valide uma vez, onde o dado entra. Dentro, confie nos tipos. Veja a skill de princípio **boundary-discipline**.

- **Formatos de transmissão** (proto, JSON-RPC): converta com `ignoreUnknownFields`, para que mudanças compatíveis com o futuro não quebrem clientes antigos.
- **JSON persistido:** um blob versionado, com um try/catch em volta da conversão.
- **Não revalide** no fundo das cadeias de chamadas.

## Tipos derivados de esquema

Quando um `.proto`, uma especificação OpenAPI, um esquema GraphQL ou uma migração de banco de dados já define uma forma, derive dos tipos gerados em vez de duplicá-los.

```ts
// Don't. Duplicate shape, drifts when the schema changes.
type CheckSummary = {
  totalCount: number;
  checks: { name: string; status: string }[];
};
function renderChecks(s: CheckSummary) {
  /* ... */
}

// Do. Derive from the generated schema type.
import type { ChecksMessage } from "<generated module>";
function renderChecks(s: Pick<ChecksMessage, "totalCount" | "checks">) {
  /* ... */
}
```

Recorra a `Pick`, `Omit`, `Parameters`, `ReturnType`, `Awaited` e `typeof` antes de escrever uma interface nova.

## Argumentos em objeto

```ts
// Don't. Swap two args, still compiles.
openFile(uri, {
  startLineNumber: 10,
  startColumn: 1,
  endLineNumber: 10,
  endColumn: 1,
});

// Do. Order-independent, self-documenting.
openFile({
  uri,
  selection: {
    startLineNumber: 10,
    startColumn: 1,
    endLineNumber: 10,
    endColumn: 1,
  },
});
```

Dispense em caminhos quentes: renderização por frame, tokenizadores, parsers, qualquer coisa em um laço apertado em que o custo de alocação importa.

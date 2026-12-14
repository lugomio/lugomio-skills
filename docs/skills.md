# Criar ou editar uma skill

## Passos

1. Escolha o grupo (ver [Grupos](#grupos)) e crie `skills/<grupo>/<nome>/SKILL.md` com
   frontmatter e instruções.
2. Se for uma skill de recurso manual, aplique [Skill manual](#skill-manual).
3. Rode `node scripts/validate.mjs`.

## Grupos

| Grupo | Para quê | Regras |
| - | - | - |
| `skills/resources` | Uma tarefa específica (editar vídeo, por exemplo) | Todas as deste arquivo |
| `skills/dev` | Fluxo de desenvolvimento | [Skills só para o Claude Code](#skills-só-para-o-claude-code) |

O nome da skill é único no plugin inteiro: a chamada é `/lugom:<nome>`, sem o grupo.
Uma skill criada direto em `skills/`, fora de um grupo, não é carregada.

## Como o agente usa a skill

- Ao iniciar, ele vê só `name` e `description` de cada skill.
- Ao ativar, carrega o corpo inteiro do `SKILL.md`.
- Arquivos de apoio só são lidos quando as instruções mandam.

Logo: a `description` decide a ativação, o corpo deve ser curto e o material longo fica
em arquivos separados.

## Pasta

```
skills/<grupo>/<nome>/
├── SKILL.md       obrigatório
├── scripts/       código que o agente executa
├── references/    documentação lida sob demanda
└── assets/        modelos, imagens e dados
```

Em `skills/resources`, a pasta é autocontida: não cite arquivos de fora dela nem outra
skill.

## Frontmatter

```markdown
---
name: <nome>
description: O que a skill faz e quando usá-la.
---
```

| Campo | Regras |
| - | - |
| `name` | Obrigatório. Igual ao nome da pasta; 1 a 64 caracteres; minúsculas, números e hífens, sem hífen no início, no fim ou duplicado. |
| `description` | Obrigatório. 1 a 1024 caracteres. O que faz e quando usar, com as palavras que o usuário diria. |
| `license` | Nome da licença ou do arquivo de licença na pasta. |
| `compatibility` | Até 500 caracteres. Só se houver requisito de ambiente. |
| `metadata` | Mapa de texto para texto. |
| `allowed-tools` | Ferramentas pré-aprovadas, separadas por espaço. Experimental. |

Em `skills/resources`, não use outros campos, exceto `disable-model-invocation` em skill
manual.

## Corpo

- Markdown livre: passos numerados, exemplos de entrada e saída, casos-limite.
- Menos de 500 linhas.
- Cite arquivos de apoio por caminho relativo à pasta da skill
  (`references/guia.md`). Um arquivo de apoio não manda ler outro.
- Scripts declaram as dependências e dão mensagens de erro claras.
- Descreva a ação ("leia o arquivo", "rode o comando"), não a tool de um produto.
- Não dependa de recursos de uma ferramenta específica (comandos de barra, subagentes).
  Se for inevitável, declare em `compatibility` e descreva a alternativa.

## Tom do texto

Escreva como o dono do repositório falaria com o agente: português do dia a dia, direto,
tratando o agente por "você".

- Uma instrução por frase. Quebre a frase longa em duas.
- Prefira a palavra comum à rebuscada ("jeito" em vez de "critério", "remendo" em vez de
  "mecanismo de correção").
- Não troque um termo quando a troca prejudica a explicação. Termos técnicos e termos que
  carregam o sentido da regra ficam ("premissa", "invariante", "worktree", "diff").
- Evite pronome grudado no verbo ("teste-a", "fazê-lo"). Repita o nome ("teste a premissa").
- Onde a regra for abstrata, diga o caso concreto.
- Simplificar não é cortar: toda condição, exceção, número e passo continua no texto.

## Skills só para o Claude Code

Valem para `skills/dev`. Elas formam um sistema e usam recursos do
Claude Code, então três regras acima mudam:

- Podem citar outras skills e agentes do plugin pelo nome.
- Podem usar campos de frontmatter do Claude Code, como `disable-model-invocation`,
  `user-invocable`, `allowed-tools`, `context` e `agent`.
- Podem depender de subagentes, lista de tarefas e comandos de barra.

Não levam `agents/openai.yaml` nem a frase final de skill manual na `description`: não
são distribuídas para outras ferramentas.

## Skill manual

Vale para `skills/resources`. Skill que só roda quando o usuário a chama pelo nome. Exige os três itens; o validador
falha se só um dos dois primeiros estiver presente.

1. No frontmatter, para o Claude Code (chamada: `/lugom:<nome>`):

   ```yaml
   disable-model-invocation: true
   ```

2. Em `skills/resources/<nome>/agents/openai.yaml`, para Codex (`$<nome>`) e ChatGPT (`@<nome>`):

   ```yaml
   policy:
     allow_implicit_invocation: false
   ```

3. No fim da `description`, para as demais ferramentas: "Use somente quando o usuário
   pedir explicitamente por esta skill."

# Criar ou editar uma skill

## Passos

1. Crie `skills/<nome>/SKILL.md` com frontmatter e instruções.
2. Decida [onde a skill roda](#onde-a-skill-roda).
3. Se for uma skill manual, aplique [Skill manual](#skill-manual).
4. Rode `node scripts/validate.mjs`.

O nome da skill é único no plugin inteiro: a chamada é `/lugom:<nome>`. Toda skill fica
direto em `skills/`, sem subpasta de grupo: o formato de plugin não procura mais fundo.

## Onde a skill roda

O plugin é instalado inteiro em toda ferramenta: Claude Code, Codex e ChatGPT.

| Tipo | Quando | Regras |
| - | - | - |
| Portátil | O padrão | Todas as deste arquivo |
| Só para o Claude Code | A skill não funciona sem um recurso dele, como os agentes do plugin ou a pasta `.claude/` | [Skills só para o Claude Code](#skills-só-para-o-claude-code) |

## Como o agente usa a skill

- Ao iniciar, ele vê só `name` e `description` de cada skill.
- Ao ativar, carrega o corpo inteiro do `SKILL.md`.
- Arquivos de apoio só são lidos quando as instruções mandam.

Logo: a `description` decide a ativação, o corpo deve ser curto e o material longo fica
em arquivos separados.

## Pasta

```
skills/<nome>/
├── SKILL.md       obrigatório
├── scripts/       código que o agente executa
├── references/    documentação lida sob demanda
└── assets/        modelos, imagens e dados
```

Uma skill pode chamar qualquer outra skill do plugin pelo nome (`lugom:<nome>`). Não cite
arquivos de fora da pasta da skill.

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

Além desses, uma skill portátil só usa `disable-model-invocation`, em skill manual, e
`user-invocable`, em skill que só o modelo chama.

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

Marque a skill com os dois itens. O validador falha se faltar o segundo.

1. No frontmatter, exatamente assim:

   ```yaml
   compatibility: "Só para o Claude Code."
   ```

2. Em `skills/<nome>/agents/openai.yaml`, para o Codex e o ChatGPT não ativarem a skill
   sozinhos:

   ```yaml
   policy:
     allow_implicit_invocation: false
   ```

Com a marca, a skill pode:

- Citar os agentes do plugin pelo nome.
- Usar os outros campos de frontmatter do Claude Code, como `context` e `agent`.
- Depender de subagentes e comandos de barra, sem descrever alternativa.

O `package.sh` não gera zip dela.

## Skill manual

Skill que só roda quando o usuário a chama pelo nome. Exige os três itens; o validador
falha se faltar o segundo. Uma skill só para o Claude Code dispensa o terceiro.

1. No frontmatter, para o Claude Code (chamada: `/lugom:<nome>`):

   ```yaml
   disable-model-invocation: true
   ```

2. Em `skills/<nome>/agents/openai.yaml`, para Codex (`$<nome>`) e ChatGPT (`@<nome>`):

   ```yaml
   policy:
     allow_implicit_invocation: false
   ```

3. No fim da `description`, para as demais ferramentas: "Use somente quando o usuário
   pedir explicitamente por esta skill."

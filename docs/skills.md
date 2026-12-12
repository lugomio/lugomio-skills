# Criar ou editar uma skill

## Passos

1. Crie `skills/<nome>/SKILL.md` com frontmatter e instruções.
2. Se for manual, aplique [Skill manual](#skill-manual).
3. Rode `node scripts/validate.mjs`.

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

A pasta é autocontida: não cite arquivos de fora dela nem outra skill.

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

Não use outros campos, exceto `disable-model-invocation` em skill manual.

## Corpo

- Markdown livre: passos numerados, exemplos de entrada e saída, casos-limite.
- Menos de 500 linhas.
- Cite arquivos de apoio por caminho relativo à pasta da skill
  (`references/guia.md`). Um arquivo de apoio não manda ler outro.
- Scripts declaram as dependências e dão mensagens de erro claras.
- Descreva a ação ("leia o arquivo", "rode o comando"), não a tool de um produto.
- Não dependa de recursos de uma ferramenta específica (comandos de barra, subagentes).
  Se for inevitável, declare em `compatibility` e descreva a alternativa.

## Skill manual

Skill que só roda quando o usuário a chama pelo nome. Exige os três itens; o validador
falha se só um dos dois primeiros estiver presente.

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

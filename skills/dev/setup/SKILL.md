---
name: setup
description: Configure quais modelos o lugom usa por papel e com qual orçamento de raciocínio. Detecta os modelos disponíveis e escreve uma regra sempre carregada que se sobrepõe aos padrões das skills. Use com /lugom:setup, "configurar os modelos do lugom", "orçamento do lugom", ou para mudar as escolhas de modelo do lugom.
---

# Setup

Escreva `~/.claude/rules/lugom-models.md`, uma regra que o Claude Code carrega em toda sessão nova e que define o modelo do lugom por papel.

## Passos

### 1. Detecte os modelos disponíveis

Os modelos detectados são os valores de `model` que o esquema da ferramenta `Agent` lista nesta sessão, cada um com um esforço dentre os valores de `effort` dela. Essa é a fonte confiável. Se você não conseguir detectar nenhum, peça ao usuário que diga a quais modelos tem acesso. Nunca escreva um modelo real que você não confirmou estar disponível. Os aliases `inherit-parent` e `auto` são sempre válidos, mesmo não sendo modelos detectados.

### 2. Carregue o estado atual

O mapeamento padrão de papel para modelo é a forma de regra mostrada no passo 5, abaixo. Se `~/.claude/rules/lugom-models.md` já existir, leia-o e trate a linha `# budget` e os valores de papel dele como as escolhas atuais. Do contrário, parta desses padrões. Uma linha cujo papel não está no passo 5 é de um papel aposentado. Descarte-a.

Todo valor que você não descartou é escolha do usuário e fica, incluindo todo valor `inherit-parent` ou `auto`. Diga ao usuário quais linhas você descartou.

### 3. Orçamento, mapeamento e confirmação

**(a) Peça um orçamento.** Prefira AskUserQuestion a texto livre. Ofereça estas três opções com exatamente estes rótulos, e nomeie o orçamento atual quando a regra registrar um. Sem regra, diga que `large` corresponde aos padrões das skills.

- `large — xhigh reasoning`
- `medium — high reasoning`
- `small — medium reasoning`

**(b) Aplique-o.** Monte a tabela de trabalho a partir dos padrões das skills, e em uma nova execução mantenha todo papel que você mudou de modelo, de lista ou para um alias (`inherit-parent`, `auto`). Cada papel tem um esforço alvo, que é o esforço do padrão dele movido pelo orçamento. `large` o mantém, `medium` o desce um degrau e `small` o desce dois degraus, na escada `xhigh` > `high` > `medium` > `low`. Nenhum papel roda acima de `xhigh`, e um alvo no pé da escada fica lá. A maioria dos padrões está em `xhigh`, e cada rótulo de orçamento nomeia onde eles vão parar. Defina o esforço de todo modelo real do papel, entradas de painel incluídas, como o alvo do papel. O esforço é o último token do valor. Se o resultado não for um modelo detectado com esse esforço, use o mesmo modelo com o maior esforço detectado igual ou abaixo do alvo; do contrário, marque o papel como precisando de escolha. `inherit-parent` e `auto` não mudam. Assim, `medium` transforma `opus xhigh` em `opus high` e `opus high` em `opus medium`, e `small` os transforma em `opus medium` e `opus low`.

**(c) Mostre os papéis e confirme.** Mostre todo papel com o modelo dele, marcando como precisando de escolha todo modelo real que não esteja no conjunto detectado. Liste também cada linha que o passo 2 descartou. Pergunte se o usuário aceita como está ou quer mudar papéis específicos, oferecendo como opções os modelos detectados em `xhigh` ou abaixo, mais `inherit-parent` e `auto` (os dois significam: este papel roda no modelo da conversa pai). Prefira AskUserQuestion a texto livre. Para os papéis de painel (arena runners, interrogate reviewers), o valor é uma lista, e um subagente roda por entrada, entradas de alias incluídas; então o tamanho da lista define a quantidade. `arena cross-judge pool` também é uma lista, mas a Arena roda um único juiz. Ela tenta só os valores de um modelo diferente do do pai, na ordem da lista; então ordene-a por preferência. Um valor `inherit-parent` ou `auto` nunca julga. `swarm workers` é o modelo padrão de todo worker, a menos que uma corrida ou comparação atribua outro modelo por braço.

### 4. Valide

Todo modelo real escrito precisa estar no conjunto detectado e em `xhigh` ou abaixo. `inherit-parent` e `auto` sempre passam. Se um modelo real escolhido não estiver disponível, pare e pergunte de novo.

### 5. Escreva a regra

Escreva `~/.claude/rules/lugom-models.md` sem frontmatter, com as linhas de comentário, a linha `# defaults: 3`, uma linha `# budget` com o rótulo escolhido e o esforço que esse rótulo nomeia, e uma linha por papel, usando os mesmos rótulos que a skill dev usa. Sobrescreva o arquivo inteiro, para que as novas execuções sejam idempotentes. Nunca ponha as linhas de papel em `CLAUDE.md` nem em `AGENTS.md`. Forma:

```
# Configuração de modelos do lugom. Uma linha por papel. Apague uma linha para voltar ao padrão da skill.
# `inherit-parent` ou `auto` como valor: o papel roda no modelo da conversa pai (omita `model` na ferramenta Agent e inicie um `general-purpose`). Entradas de alias em uma lista de painel ainda contam para a distribuição dela.
# defaults: 3
# budget: large (xhigh)
feature, refactoring: opus xhigh
bug-fix: opus xhigh
perf-issue: opus xhigh
hillclimb: opus xhigh
judgment and prose: opus xhigh
arena runners: fable high, opus high, inherit-parent
arena cross-judge pool: opus high, sonnet high
swarm workers: opus high
interrogate reviewers: fable high, opus high, inherit-parent
```

### 6. Confirme

Diga ao usuário que a regra foi escrita e que ela vale para sessões novas. Rodar esta skill de novo a atualiza.

### 7. Ofereça uma skill de verificação (opcional)

Cheque se o projeto tem um jeito de conduzir o app real para obter prova (uma skill `verify-*`, ou um aparato existente). Se não, ofereça uma vez: "quer uma skill de verificação local do projeto, para que os agentes conduzam o app do jeito que um usuário conduz e provem que as mudanças funcionam? Posso gerar uma com /lugom:create-verification-skill." Se sim, rode a skill `create-verification-skill`. Se não, siga adiante sem insistir.

### 8. Ofereça uma skill de verificação formal (opcional)

Cheque se o projeto já tem uma skill de verificação formal (uma skill do projeto que roda um model checker, uma prova ou outro verificador contra o código). Se não, ofereça uma vez: "quer uma skill de verificação formal, para que os agentes provem que uma propriedade-chave do seu código vale em todo caso dentro do escopo, não só nos casos que os testes alcançam? Posso gerar uma com /lugom:create-formal-verification-skill." Se sim, rode a skill `create-formal-verification-skill`. Se não, siga adiante sem insistir.

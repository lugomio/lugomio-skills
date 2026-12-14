---
name: setup
description: "Configure quais modelos o lugom usa em cada papel e com qual orçamento de raciocínio, e quais comandos formam a camada rápida e a pesada de verificação do projeto. Detecta os modelos disponíveis e escreve uma regra sempre carregada, que vale mais que os padrões das skills. Use com /lugom:setup, 'configurar os modelos do lugom', 'orçamento do lugom', ou para mudar as escolhas de modelo do lugom."
---

# Setup

Escreva `~/.claude/rules/lugom-models.md`. Esse arquivo é uma regra que o Claude Code carrega em toda sessão nova e que define qual modelo o lugom usa em cada papel. No passo 7, escreva também as camadas de verificação do repositório atual.

## Passos

### 1. Detecte os modelos disponíveis

Os modelos detectados são os valores de `model` que o esquema da ferramenta `Agent` lista nesta sessão. Cada um vem com um esforço, tirado dos valores de `effort` da mesma ferramenta. Essa é a fonte confiável. Se você não conseguir detectar nenhum modelo, peça ao usuário que diga a quais modelos ele tem acesso. Nunca escreva um modelo real sem ter confirmado que ele está disponível. Os aliases `inherit-parent` e `auto` são sempre válidos, mesmo não sendo modelos detectados.

### 2. Carregue o estado atual

O mapeamento padrão de papel para modelo é a forma de regra mostrada no passo 5, abaixo. Se `~/.claude/rules/lugom-models.md` já existir, leia o arquivo e trate a linha `# budget` e os valores de papel que estão nele como as escolhas atuais. Se não existir, parta desses padrões. Se uma linha tem um papel que não aparece no passo 5, esse papel foi aposentado. Descarte a linha.

Todo valor que você não descartou é escolha do usuário e fica como está, incluindo todo valor `inherit-parent` ou `auto`. Diga ao usuário quais linhas você descartou.

### 3. Orçamento, mapeamento e confirmação

**(a) Peça um orçamento.** Prefira AskUserQuestion a texto livre. Ofereça estas três opções, com exatamente estes rótulos. Se a regra registrar um orçamento, diga qual é o atual. Se não houver regra, diga que `large` corresponde aos padrões das skills.

- `large — xhigh reasoning`
- `medium — high reasoning`
- `small — medium reasoning`

**(b) Aplique-o.** Monte a tabela de trabalho a partir dos padrões das skills. Em uma nova execução, mantenha todo papel que você mudou de modelo, de lista ou para um alias (`inherit-parent`, `auto`). Cada papel tem um esforço alvo: é o esforço do padrão do papel, movido pelo orçamento. `large` mantém o esforço, `medium` desce um degrau e `small` desce dois degraus. A escada é `xhigh` > `high` > `medium` > `low`. Nenhum papel roda acima de `xhigh`. Um alvo que já está no pé da escada fica lá. A maioria dos padrões está em `xhigh`, e cada rótulo de orçamento diz onde esses padrões vão parar. Defina o esforço de todo modelo real do papel como o alvo do papel, incluindo as entradas de painel. O esforço é o último token do valor. Se o resultado não for um modelo detectado com esse esforço, use o mesmo modelo com o maior esforço detectado que seja igual ao alvo ou menor. Se não houver nenhum, marque o papel como precisando de escolha. `inherit-parent` e `auto` não mudam. Por exemplo, `medium` transforma `opus xhigh` em `opus high` e `opus high` em `opus medium`. Já `small` transforma os dois em `opus medium` e `opus low`.

**(c) Mostre os papéis e confirme.** Mostre todo papel com o modelo dele. Marque como precisando de escolha todo modelo real que não esteja no conjunto detectado. Liste também cada linha que o passo 2 descartou. Pergunte se o usuário aceita como está ou se quer mudar papéis específicos. Ofereça como opções os modelos detectados em `xhigh` ou abaixo, mais `inherit-parent` e `auto` (os dois significam: este papel roda no modelo da conversa pai). Prefira AskUserQuestion a texto livre. Nos papéis de painel (arena runners, interrogate reviewers), o valor é uma lista. Um subagente roda para cada entrada da lista, incluindo as entradas de alias. Então o tamanho da lista define quantos subagentes rodam. `arena cross-judge pool` também é uma lista, mas a Arena roda um único juiz. A Arena tenta só os valores cujo modelo é diferente do modelo do pai, na ordem da lista. Então ordene a lista por preferência. Um valor `inherit-parent` ou `auto` nunca julga. `swarm workers` é o modelo padrão de todo worker, a menos que uma corrida ou comparação atribua outro modelo a cada braço.

### 4. Valide

Todo modelo real que você escrever precisa estar no conjunto detectado e em `xhigh` ou abaixo. `inherit-parent` e `auto` sempre passam. Se um modelo real escolhido não estiver disponível, pare e pergunte de novo.

### 5. Escreva a regra

Escreva `~/.claude/rules/lugom-models.md` sem frontmatter. O arquivo tem as linhas de comentário, a linha `# defaults: 3`, uma linha `# budget` com o rótulo escolhido e o esforço que esse rótulo nomeia, e uma linha por papel, com os mesmos rótulos que a skill dev usa. Sobrescreva o arquivo inteiro, para que as novas execuções sejam idempotentes. Nunca ponha as linhas de papel em `CLAUDE.md` nem em `AGENTS.md`. Forma:

```
# Configuração de modelos do lugom. Uma linha por papel. Apague uma linha para voltar ao padrão da skill.
# `inherit-parent` ou `auto` como valor: o papel roda no modelo da conversa pai (omita `model` na ferramenta Agent e inicie um `general-purpose`). Entradas de alias em uma lista de painel ainda contam para a distribuição dela.
# defaults: 3
# budget: large (xhigh)
feature, refactoring: opus xhigh
bug-fix: opus xhigh
perf-issue: opus xhigh
optimize-metric: opus xhigh
judgment and prose: opus xhigh
arena runners: fable high, opus high, inherit-parent
arena cross-judge pool: opus high, sonnet high
swarm workers: opus high
interrogate reviewers: fable high, opus high, inherit-parent
```

### 6. Confirme

Diga ao usuário que a regra foi escrita e que ela vale para sessões novas. Para atualizar a regra, basta rodar esta skill de novo.

### 7. Escreva as camadas de verificação do projeto

Este passo vale para o repositório atual. Pule o passo se a sessão não estiver em um repositório.

A seção Verificação da skill **dev** divide os testes em uma camada rápida e uma pesada, e lê os comandos de `.claude/rules/lugom-checks.md`, no repositório. Escreva esse arquivo.

1. Se o arquivo já existir, leia e trate os valores como as escolhas atuais.
2. Levante os comandos pelo repositório: scripts de pacote, Makefile, configuração de CI e documentação. Não pergunte o que você consegue ver.
3. Separe em duas camadas. A rápida é lint, tipos e testes que rodam em segundos e aceitam um filtro de arquivo ou de pasta. A pesada é o que demora: integração, ponta a ponta, a suíte completa. Se você não souber quanto um comando demora, pergunte ao usuário em vez de rodar.
4. Veja como o projeto gera evidência: capturas de tela, gravações, relatórios, e a pasta onde eles ficam.
5. Mostre a proposta ao usuário e confirme antes de escrever. Prefira AskUserQuestion a texto livre.

Escreva o arquivo sem frontmatter, nesta forma. Troque cada valor pelo que você levantou. Use `nenhum` quando a camada não existir:

```
# Camadas de verificação do lugom para este repositório. Escrito por /lugom:setup.
rápida: <comando, com o lugar do filtro de arquivo>
pesada: <comando>
evidência: <como gerar e onde fica>
```

O arquivo fica no repositório e entra no commit junto com o resto. Não ponha nele caminhos da sua máquina nem credenciais.

### 8. Ofereça uma skill de verificação (opcional)

Cheque se o projeto tem um jeito de conduzir o app real para obter prova (uma skill `verify-*`, ou um aparato que já existe). Se não tiver, ofereça uma vez: "quer uma skill de verificação local do projeto, para que os agentes conduzam o app do jeito que um usuário conduz e provem que as mudanças funcionam? Posso gerar uma com /lugom:create-verification-skill." Se o usuário disser sim, rode a skill `create-verification-skill`. Se disser não, siga adiante sem insistir.

### 9. Ofereça uma skill de verificação formal (opcional)

Cheque se o projeto já tem uma skill de verificação formal (uma skill do projeto que roda um model checker, uma prova ou outro verificador contra o código). Se não tiver, ofereça uma vez: "quer uma skill de verificação formal, para que os agentes provem que uma propriedade-chave do seu código vale em todo caso dentro do escopo, não só nos casos que os testes alcançam? Posso gerar uma com /lugom:create-formal-verification-skill." Se o usuário disser sim, rode a skill `create-formal-verification-skill`. Se disser não, siga adiante sem insistir.

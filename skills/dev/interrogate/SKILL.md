---
name: interrogate
description: "Use com 'interrogate', 'revisão adversarial', 'revisão com vários modelos', 'conteste isto', 'faça um teste de estresse neste código', 'ache pontos cegos' ou 'destrua isto'. Adversários tentam quebrar uma mudança ou um design, e só ficam os achados que uma execução provou."
disable-model-invocation: true
---

# Interrogate

Adversários tentam quebrar uma mudança ou um design. Um achado só fica quando uma execução prova o achado. Relate os achados. Não aplique correções.

## Enquadrar

O escopo é o que o usuário indicar. Se ele não indicar, o escopo é o diff da branch desde a merge base com a branch de base, até a árvore de trabalho. Declare a intenção com a skill **in-your-own-words**, a partir da mensagem do usuário, dos commits e da descrição do PR. Se a intenção não estiver clara, pergunte ao usuário.

## Distribuir

Escolha os adversários pela linha `interrogate reviewers` de `~/.claude/rules/lugom-models.md`. O padrão é `fable high`, `opus high` e o modelo da sessão. Uma entrada `auto` ou `inherit-parent` quer dizer o modelo do pai. Nesse caso, não passe `model`. Se a ferramenta Agent recusar um modelo, use o modelo válido mais próximo ou tire esse adversário. Fique com pelo menos dois e avise que você fez essa troca. Escolha o nível de raciocínio de cada um pela seção Subagentes da skill **dev**.

Os adversários trabalham no checkout atual, porque só leem e rodam coisas contra o código. Assim eles já veem as mudanças que ainda não têm commit. Cada um ganha uma pasta própria, `/tmp/interrogate-<slug>/adversary-<n>/`, para os scripts de reprodução e as saídas.

Inicie todos em uma única mensagem, como `general-purpose`. Dê a cada adversário o escopo, a intenção, o caminho da pasta dele e este briefing:

> Quebre esta mudança. Prove cada achado rodando algo contra o código real, como um teste que falha, um script de reprodução ou a saída de um comando que mostra o comportamento errado. Para um design ou plano, rode um protótipo ou sonde a árvore atual. Mantenha as reproduções na sua pasta e não edite nenhum arquivo do repositório. Se uma reprodução só roda de dentro do repositório, como um teste, crie um arquivo novo, guarde uma cópia na sua pasta e apague o arquivo do repositório antes de relatar. Relate cada achado com um título, o comando exato, a saída que ele imprimiu e a saída que a intenção exige. Deixe de fora tudo o que você não rodou. Isso inclui estilo, nomes, estrutura e riscos que só importam depois de uma mudança futura. Não achar nada é um resultado válido.

## Verificar

Se um adversário não produzir saída, siga com os outros e anote a desistência. Verifique cada achado você mesmo: rode de novo o comando do achado. Mantenha um achado quando a saída mostra a falha e a falha quebra a intenção. Descarte o resto. Junte os achados que têm a mesma causa raiz.

Não escolha um vencedor. Adversários encontram falhas diferentes. Por isso o veredito mantém todo achado verificado, e não a lista de um só adversário.

## Saída

- **Intenção**: a reformulação.
- **Achados**: para cada achado verificado, o comando, a saída do comando, como o achado quebra a intenção e quais adversários encontraram o achado. Diga "nenhum achado verificado" quando nenhum sobrar.
- **Descartados**: para cada adversário, quantos achados foram descartados e o porquê.

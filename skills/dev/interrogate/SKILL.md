---
name: interrogate
description: "Use com \"interrogate\", \"revisão adversarial\", \"revisão com vários modelos\", \"conteste isto\", \"faça um teste de estresse neste código\", \"ache pontos cegos\" ou \"destrua isto\". Adversários tentam quebrar uma mudança ou um design, e só sobrevivem os achados provados por uma execução."
disable-model-invocation: true
---

# Interrogate

Adversários tentam quebrar uma mudança ou um design. Um achado só sobrevive quando uma execução o prova. Relate os achados. Não aplique correções.

## Enquadrar

O escopo é o que o usuário nomeia. Do contrário, é o diff da branch desde a merge base com a branch de base, até a árvore de trabalho. Declare a intenção com a skill **in-your-own-words**, a partir da mensagem do usuário, dos commits e da descrição do PR. Pergunte ao usuário quando a intenção não estiver clara.

## Distribuir

Rode os passos 3 e 4 da Fase A e a Fase B da skill **arena**, com quatro mudanças. Leia a linha `interrogate reviewers` no lugar de `arena runners`. Copie as mudanças não commitadas do escopo para cada worktree. Inicie cada adversário como `general-purpose`. No lugar da tarefa e da justificativa da arena, dê a cada adversário o escopo, a intenção e este briefing:

> Quebre esta mudança. Prove cada achado com uma execução contra o código real, como um teste que falha, um script de reprodução ou a saída de um comando que mostra o comportamento errado. Para um design ou plano, rode um protótipo ou sonde a árvore atual. Mantenha as reproduções no seu próprio worktree. Relate cada achado com um título, o comando exato, a saída que ele imprimiu e a saída que a intenção exige. Deixe de fora tudo o que você não rodou. Isso inclui estilo, nomes, estrutura e riscos que precisam de uma mudança futura para importar. Nenhum achado é um resultado válido.

## Verificar

Verifique cada achado conforme a Fase F da arena, rodando de novo o comando dele. Mantenha um achado quando a saída mostra a falha e a falha quebra a intenção. Descarte o resto. Junte os achados que têm a mesma causa raiz.

Pule as Fases C, D e E da arena. Adversários encontram falhas diferentes, então o veredito mantém todo achado verificado, não a lista de um só adversário.

## Saída

- **Intenção**: a reformulação.
- **Achados**: para cada achado verificado, o comando, a saída dele, como ele quebra a intenção e os adversários que o encontraram. Diga "nenhum achado verificado" quando nenhum sobreviver.
- **Descartados**: para cada adversário, a contagem de achados descartados e o porquê.

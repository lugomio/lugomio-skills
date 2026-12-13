---
name: automate-me
description: "Use para \"me automatize\", \"crie/atualize/renove a minha skill -mode\", \"transforme/registre as minhas preferências ou o meu estilo de trabalho em uma skill\", ou quando se quer que os agentes sigam o jeito de trabalhar do usuário. Rascunha ou revisa uma skill -mode pessoal seguindo o formato Agent Skills e a unslop, opcionalmente puxando evidência nova de transcrições recentes."
disable-model-invocation: true
---

# Automate me

Um fluxo guiado para transformar as convenções de trabalho do usuário em uma skill que os agentes vão seguir. A saída é uma skill `-mode` feita sob medida para ele (por exemplo, `jay-mode`, `priya-mode`).

Esta skill orquestra três coisas: uma passada de garimpo embutida (veja o passo 1), a autoria no formato Agent Skills e a skill **unslop** (disciplina de prosa). Ela as ordena. Não as substitui.

## Fluxo

### 0. Cheque se já existe uma skill

Procure recursivamente `.claude/skills/**/*-mode/SKILL.md` e `~/.claude/skills/*-mode/SKILL.md` que casem com o identificador do usuário. Skills de modo podem viver em um diretório de categoria pessoal (`.claude/skills/<handle>/`), não só no nível de cima. Se existir uma, confirme a intenção com `AskUserQuestion` (a menos que ele já tenha dito "atualize a minha skill" ou algo parecido):

- Atualizar a skill existente (o padrão em execuções repetidas)
- Começar do zero (raro; pergunte por quê antes de fazer)

O modo de atualização muda o resto do fluxo:
- O passo 1 garimpa só o histórico desde a última edição da skill (`git log -1 --format=%cI <path>`).
- O passo 2 pergunta o que mudou ou falta, não o que registrar do zero.
- O passo 4 edita o arquivo existente no lugar. Preserve as seções que o usuário não contradisse. Revise as que têm evidência nova. Adicione seções novas só para regras genuinamente novas.

### 1. Garimpe o histórico dele

Localize as transcrições do workspace ativo antes de distribuir. Elas ficam em `~/.claude/projects/<slug>/`, em que `<slug>` é o caminho do workspace com cada "/" e cada "." trocado por "-". Use só esse caminho. Não varra `~/.claude/projects/*/`. Isso cruza limites de workspace e lê conversas privadas de projetos não relacionados.

Examine as conversas recentes de agentes dentro desse escopo atrás de padrões recorrentes. Rode vários subagentes paralelos sobre fatias do histórico (por exemplo, as últimas 2 a 4 semanas, divididas em 3 fatias, para que cada uma tenha material suficiente). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes da skill **dev**. Cada subagente de garimpo lê as transcrições do caminho com escopo de workspace que o pai fornece, procura os sinais abaixo e devolve uma lista curta e estruturada dos padrões que viu, com ponteiros de evidência. Sinais padrão que vale caçar:

- Preferências de resposta (tamanho, tom, formato, correções do tipo "simplifique")
- Hábitos de delegação (subagentes, modelos, fluxos especializados, paralelismo)
- Postura de verificação (o que "pronto" significa, testes unitários ou reprodução ao vivo, revisores)
- Disciplina de código e de prosa (estilo, princípios citados, ferramentas de lint e de formatação)
- Convenções de processo (worktrees, commits, PRs, ferramental de revisão e de merge)
- Metapreferências (consertar skills no meio da tarefa, propor novas)

Cruze as fatias antes de promover um sinal. Padrões vistos em 2 ou mais fatias têm alta confiança. Sinais isolados são fracos e normalmente são descartados.

### 2. Pergunte diretamente ao usuário

O garimpo deixa passar intenções que ainda não apareceram. Use a ferramenta `AskUserQuestion` (múltipla escolha estruturada) em vez de pedir ao usuário que digite do zero.

Forma: uma ou duas perguntas, com 4 opções cada, `multiSelect: true` para perguntas de categoria. Comece amplo ("Quais áreas mais importam?"), depois aprofunde nas áreas selecionadas com opções específicas. Depois das rodadas estruturadas, uma pergunta aberta na conversa pega o que as opções deixaram passar.

Não despeje 20 perguntas.

### 3. Agrupe os achados

Agrupe os sinais combinados em seções. As comuns (use só as que se aplicam):

- **Estilo de resposta**: tamanho, tom, formato.
- **Autonomia**: quanto fazer sem perguntar, uso de ferramentas MCP.
- **Entender primeiro**: a quais skills recorrer ao delimitar ou investigar uma mudança.
- **Subagentes**: padrão, paralelismo, modelo por tarefa, fluxos especializados.
- **Disciplina de prosa e de código**: princípios, ferramentas de lint, guias de estilo.
- **Revisar e verificar**: postura de reprodução, skills de verificação, ferramentas de teste ao vivo.
- **Processo**: worktrees do git, commits, PRs, ferramental de revisão e de merge.
- **Skills**: hábitos de autoria de skills, consertar a skill primeiro, propor skills novas.

A skill **dev** mostra a forma. Leia-a pela granularidade. Não copie o conteúdo dela. As regras do usuário não são as mesmas da skill dev.

### 4. Rascunhe a skill

Escreva a skill no formato Agent Skills, seguindo o guia de skills do repositório, se houver. Posicionamento:

- Caminho: preserve a categoria de uma skill de modo existente. Para um modo novo, use `.claude/skills/<handle>/<handle>-mode/SKILL.md` quando o repositório tiver uma categoria pessoal estabelecida para aquele identificador. Do contrário, use por padrão `.claude/skills/<handle>-mode/SKILL.md` no projeto (ou `~/.claude/skills/<handle>-mode/` se o usuário preferir uma skill pessoal).
- Identificador: o primeiro nome do usuário ou o identificador que ele escolher.
- `description` do frontmatter: dispare pelo nome dele + `/<handle>-mode` + "trabalhe no estilo dele", não por palavras-chave genéricas como "escrever código" ou "revisar PR".
- Formatação do frontmatter: siga as regras de YAML. Mantenha `description` como um único escalar YAML. Ponha entre aspas ou use `description: >-` com linhas de continuação indentadas quando a pontuação ou a quebra de linha exigir.
- `disable-model-invocation: true` no frontmatter, por padrão. Abra mão só se o usuário quiser explicitamente que o modo dele valha em todo turno.

### 5. Itere na prosa

Aplique a skill **unslop** a cada linha.

Mostre o rascunho ao usuário e receba o retorno. Espere várias iterações. Corte sem dó. Uma skill de modo não é um manual.

### 6. Entregue

Trabalhe em um worktree a partir da main. Faça commit e abra um PR. Não faça push direto na main.

## Salvaguardas

- **Não ajuste demais a uma única conversa.** Uma preferência declarada uma vez e contradita em outra é ruído. Exija várias ocorrências antes de codificá-la.
- **Não seja engenhoso.** Repetir o conteúdo de outras skills, inventar metáforas ou escrever prosa "poética" para um leitor agente é custo sem benefício. Mantenha operacional.
- **Faça referência, não cole.** As outras skills em que o usuário se apoia devem aparecer como referências de caminho, não como trechos colados. O mesmo vale para documentos de princípios que ele mantém em outro lugar.
- **Mantenha as seções mínimas.** Só adicione uma seção se o usuário tiver ali uma regra específica e fora do padrão. "Comunique com clareza" não é uma seção. "Parágrafos curtos. Tabelas ao comparar opções. Marcadores só quando os itens forem genuinamente paralelos." é.
- **Nomes genéricos.** Use "o usuário" ou "o humano" nos imperativos, não o primeiro nome do autor.
- **Não force simetria.** Se um usuário não tem regras de processo que valha escrever, pule a seção Processo inteira.

## Avaliação

Uma skill `-mode` é uma saída subjetiva. Um ciclo de benchmark de testar e iterar não é útil aqui. Confira o tom com o usuário: ela soa como ele? Deixou passar alguma coisa? Depois entregue.

Rode um ciclo de otimização da descrição só se a precisão do disparo da skill se mostrar um problema na prática.

## Quando não usar

- O usuário quer uma skill específica de tarefa (não convenções de trabalho): só a autoria de uma skill comum, sem garimpo.
- O usuário quer registrar um fluxo estreito (por exemplo, "como eu escrevo mensagens de commit"). Isso é uma skill comum, não uma skill de modo.

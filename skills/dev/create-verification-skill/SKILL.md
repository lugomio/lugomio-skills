---
name: create-verification-skill
description: "Gere uma skill de verificação local do projeto, que usa o seu app do jeito que um usuário usa, em qualquer linguagem, framework ou plataforma. Use com /create-verification-skill, 'faça uma skill de controle para este repositório', ou quando um projeto não tiver um script para provar o comportamento de UI, CLI ou serviço."
disable-model-invocation: true
---

# Create a verification skill

Todo projeto sério precisa de um jeito de controlar o app real por script e provar o comportamento: iniciar o app, usar uma funcionalidade do jeito que um usuário usaria e capturar evidência. Esta skill gera isso como uma skill local do projeto (`.claude/skills/verify-<app>/`), feita sob medida para o repositório. O que você escreve aqui é para o próximo agente, não para um humano. Esse agente vai ler sem contexto nenhum, no meio de uma tarefa, e nunca viu o app.

## 1. Entreviste o repositório, não o usuário

Tire estas respostas da base de código. Pergunte ao usuário só o que você não consegue ver sozinho:

- **Superfície:** em que o usuário mexe de verdade? Uma UI web, uma CLI/TUI, um app desktop, uma API, um app móvel, uma biblioteca? Um repositório pode ter várias. Escolha a principal e anote as outras.
- **Rodar:** como o app inicia localmente? Prefira o comando de desenvolvimento que está documentado no próprio repositório (scripts de pacote, Makefile, início rápido do README). Anote portas, variáveis de ambiente, dados iniciais, autenticação.
- **Conduzir:** como um agente consegue interagir com o app por programa? Primeiro olhe os aparatos que já existem: specs de Playwright/Cypress, scripts expect, helpers de PTY, endpoints que dá para chamar com curl, uma porta de debug. Só depois escolha uma receita genérica: navegador/CDP para web e Electron, um aparato de tmux/PTY para CLI/TUI, HTTP puro para serviços.
- **Observar:** que evidência dá para capturar? Capturas de tela, transcrições de terminal, corpos de resposta, logs, códigos de saída, estado do banco.
- **Isolar:** duas instâncias conseguem rodar lado a lado (portas, diretórios de dados, perfis)? Se não conseguem, diga isso na skill gerada. É melhor se recusar a controlar uma instância compartilhada que já está em uso do que corromper a sessão do usuário.

Se o checkout não compila ou não inicia do jeito que está, conserte isso primeiro (ou relate o problema com precisão) antes de gerar a skill. Uma skill escrita em cima de uma base quebrada ensina passos errados. Às vezes o que impede a inicialização é um recurso que falta e que não tem importância (um diretório estático que a API nunca serve, uma configuração de exemplo). Nesse caso a skill gerada pode criar esse recurso, marcado claramente como andaime de verificação, e remover esse recurso na limpeza.

## 2. Gere a skill

Escreva `.claude/skills/verify-<app>/SKILL.md` com frontmatter YAML (`name: verify-<app>` e uma `description` que diz qual é o app, qual é a superfície e quando usar a skill; sem frontmatter a skill nunca é registrada). Inclua as seções abaixo. Cada seção tem que se basear no que a entrevista achou de verdade (não deixe marcadores de lugar):

- **Launch:** o comando exato que inicia o app para verificação, e como saber que ele está pronto (uma linha de log, um prompt). A inicialização tem que chegar a um estado em que dá para usar o app partindo de um diretório de dados vazio, incluindo migrações e dados iniciais. Pronto quer dizer que dá para usar, não só que um processo responde. A checagem de saúde de um banco pode passar enquanto os scripts de inicialização do banco ainda estão rodando. Inclua como encerrar. Uma CLI ou TUI de vida curta não tem servidor para manter no ar. Nesse caso, iniciar quer dizer compilar o binário (ou instalar as dependências) uma vez e depois começar cada execução em uma sessão isolada de PTY ou de tmux só dela.
- **Doctor:** uma checagem só de leitura que responde "vale a pena controlar esta instância?": o processo está no ar, a versão ou o build é o certo, a porta é nossa, a autenticação é válida. O agente roda esta checagem primeiro sempre que alguma coisa parecer errada.
- **Drive:** a receita do aparato, com seletores e comandos reais deste repositório, não exemplos. Prefira identificadores estáveis (rótulos ARIA, atributos data, textos de prompt, caminhos de rota) a coordenadas e ordem de tabulação.
- **Evidence:** o que capturar como prova e onde guardar. Escreva os padrões de prova. Use o caminho real do usuário, não setters internos nem endpoints que só existem para teste. Capture a ação e o estado que resultou dela, não só a tela final. Verifique os efeitos colaterais (arquivos escritos, linhas inseridas, mensagens enviadas) junto com o que aparece na tela. Use mocks só onde uma fronteira de produção já isola o sistema externo. Quando o caminho seguro for um dry-run ou um modo de teste, observe o que ele pula de verdade (arquivos, rede, refs do git). Não confie no nome: alguns dry-runs ainda tocam na rede ou abrem um navegador.
- **Cleanup:** como encerrar as instâncias que a execução criou. Nunca mate por nome de processo. Mate só o que você iniciou. A limpeza remove as instâncias e o estado de rascunho, nunca a evidência. Os artefatos de prova continuam existindo depois do encerramento, em um local que a skill diz qual é.
- **Helpers:** todo script que vem com a skill é executável, e o jeito de chamar cada script aparece no corpo da skill. Um helper que o leitor precisa decifrar não é um helper.

## 3. Plante o mapa de funcionalidades

Crie `.claude/skills/verify-<app>/features/README.md` e mais um arquivo para cada funcionalidade voltada ao usuário que você conseguir identificar. Para começar, mire nas 3 a 5 principais, tiradas de rotas, comandos, menus ou documentação. Siga a forma de [`references/feature-map-example/`](references/feature-map-example/), com um README de índice e um arquivo por funcionalidade. Cada arquivo responde, do ponto de vista do usuário: o que é a funcionalidade, como chegar nela, como controlar a funcionalidade com o aparato e qual estado final, que dá para observar, prova que ela funciona. Os quatro H2 são `Sub-features`, `How to get to it (user POV)`, `Driving it with <harness>` e `Gotchas`. Se os dados iniciais não tiverem uma pré-condição que uma jornada exige, a jornada relata uma falha, e o motivo vai nos `Gotchas` daquela funcionalidade. Nunca enfraqueça a jornada só para ela passar. O mapa é a fonte de verificação que o repositório mantém. Uma prova que usa só um ponto de entrada, o mais cômodo, está incompleta quando o mapa lista outros.

## 4. Prove a skill gerada antes de entregá-la

Rode as instruções da skill gerada do começo ao fim uma vez: iniciar, doctor, controlar UMA funcionalidade do mapa, capturar evidência, limpar. Uma funcionalidade basta, porque o mapa existe para que as execuções seguintes cubram o resto. Depois da limpeza, confirme que a evidência ainda existe no local indicado. Uma limpeza que apaga a prova reprova este passo. Conserte o que falhar. Rode a limpeza gerada também depois de cada tentativa que falhou, para que as tentativas quebradas não deixem processos e portas presos. Uma skill gerada que nunca foi executada é um rascunho, não uma entrega. Se você provou a skill em um substituto do alvo real (um contêiner no lugar de uma VM nova, uma pilha local no lugar de uma remota), liste todo passo de montagem que o substituto fez e que o alvo não vai fazer. Esses passos continuam não verificados até que uma execução no alvo real cubra cada um.

## 5. Ofereça o ciclo de manutenção

Indique ao usuário `/maintain-verification-skill` para manter o mapa fiel ao app conforme o app muda. Só sugira uma frequência se ele pedir.

---
name: create-verification-skill
description: "Gere uma skill de verificação local do projeto, que conduz o seu app do jeito que um usuário conduz, em qualquer linguagem, framework ou plataforma. Use com /create-verification-skill, \"faça uma skill de controle para este repositório\", ou quando um projeto não tiver um jeito em script de provar o comportamento de UI, CLI ou serviço."
disable-model-invocation: true
---

# Create a verification skill

Todo projeto sério precisa de um jeito em script de conduzir o app real e provar o comportamento: iniciá-lo, exercitar uma funcionalidade do jeito que um usuário faria e capturar evidência. Esta skill gera isso como uma skill local do projeto (`.claude/skills/verify-<app>/`), feita sob medida para o repositório. Você escreve a saída do gerador para o próximo agente, não para um humano: ela será lida a frio, no meio de uma tarefa, por um agente que nunca viu o app.

## 1. Entreviste o repositório, não o usuário

Responda a isto a partir da base de código e só pergunte ao usuário o que você não consegue observar:

- **Superfície:** em que o usuário de fato toca? Uma UI web, uma CLI/TUI, um app desktop, uma API, um app móvel, uma biblioteca? Um repositório pode ter várias; escolha a principal e anote as demais.
- **Rodar:** como o app inicia localmente? Prefira o comando de desenvolvimento documentado no próprio repositório (scripts de pacote, Makefile, início rápido do README). Anote portas, variáveis de ambiente, dados iniciais, autenticação.
- **Conduzir:** como um agente pode interagir com ele por programa? Os aparatos existentes primeiro: specs de Playwright/Cypress, scripts expect, helpers de PTY, endpoints acessíveis por curl, uma porta de debug. Só depois escolha uma receita genérica: navegador/CDP para web e Electron, um aparato de tmux/PTY para CLI/TUI, HTTP puro para serviços.
- **Observar:** que evidência pode ser capturada? Capturas de tela, transcrições de terminal, corpos de resposta, logs, códigos de saída, estado do banco.
- **Isolar:** duas instâncias conseguem rodar lado a lado (portas, diretórios de dados, perfis)? Se não, diga isso na skill gerada: recusar-se a conduzir em dobro uma instância compartilhada é melhor que corromper a sessão do usuário.

Se o checkout não compila ou não inicia como está, conserte isso primeiro (ou relate com precisão) antes de gerar; uma skill escrita contra uma base quebrada ensina passos errados. Quando um recurso irrelevante que falta bloqueia a inicialização (um diretório estático que a API nunca serve, uma configuração de exemplo), a skill gerada pode criá-lo, claramente marcado como andaime de verificação, e removê-lo na limpeza.

## 2. Gere a skill

Escreva `.claude/skills/verify-<app>/SKILL.md` com frontmatter YAML (`name: verify-<app>` e uma `description` que nomeia o app, a superfície e quando recorrer a ela; sem frontmatter a skill nunca é registrada) e estas seções, cada uma fundamentada no que a entrevista de fato encontrou (sem deixar marcadores de lugar):

- **Launch:** o comando exato que inicia o app para verificação, e como saber que ele está pronto (uma linha de log, um prompt). A inicialização precisa chegar a um estado utilizável a partir de um diretório de dados vazio, incluindo migrações e dados iniciais. Pronto significa utilizável, não só que um processo responde. A checagem de saúde de um banco pode passar enquanto os scripts de inicialização dele ainda rodam. Inclua o encerramento. Para uma CLI ou TUI de vida curta não há servidor a manter vivo: iniciar significa compilar o binário (ou instalar as dependências) uma vez, depois começar cada condução na própria sessão isolada de PTY ou de tmux.
- **Doctor:** uma checagem só de leitura que responde "vale a pena conduzir esta instância?": processo no ar, versão ou build certo, porta em nosso poder, autenticação válida. Um agente roda isto primeiro sempre que algo parecer errado.
- **Drive:** a receita do aparato, com seletores e comandos reais deste repositório, não exemplos. Prefira identificadores estáveis (rótulos ARIA, atributos data, textos de prompt, caminhos de rota) a coordenadas e ordem de tabulação.
- **Evidence:** o que capturar para uma prova e para onde vai. Declare os padrões de prova: exercite o caminho real do usuário, não setters internos nem endpoints só de teste; capture a ação e o estado resultante, não só a tela final; verifique os efeitos colaterais (arquivos escritos, linhas inseridas, mensagens enviadas) junto com o que é visível; mocks só onde uma fronteira de produção já isola o sistema externo. Quando o caminho seguro for um dry-run ou um modo de teste, verifique o que ele de fato pula observando (arquivos, rede, refs do git), em vez de confiar no nome: alguns dry-runs ainda tocam na rede ou abrem um navegador.
- **Cleanup:** como encerrar as instâncias que a execução criou. Nunca mate por nome de processo; mate o que você iniciou. A limpeza remove as instâncias e o estado de rascunho, nunca a evidência: os artefatos de prova sobrevivem ao encerramento, em um local que a skill nomeia.
- **Helpers:** todo script que a skill traz é executável, e a forma de chamá-lo aparece no corpo da skill. Um helper que o leitor precisa decifrar não é um helper.

## 3. Plante o mapa de funcionalidades

Crie `.claude/skills/verify-<app>/features/README.md` mais um arquivo por funcionalidade voltada ao usuário que você conseguir identificar (mire nas 3 a 5 principais para começar, a partir de rotas, comandos, menus ou documentação). Siga a forma de [`references/feature-map-example/`](references/feature-map-example/), com um README de índice e um arquivo por funcionalidade. Cada arquivo responde, do ponto de vista do usuário: o que é a funcionalidade, como chegar a ela, como conduzi-la com o aparato e que estado final observável prova que ela funciona. Os quatro H2 são `Sub-features`, `How to get to it (user POV)`, `Driving it with <harness>` e `Gotchas`. Se os dados iniciais não tiverem uma pré-condição de que uma jornada precisa, a jornada relata uma falha e a razão vai nos `Gotchas` daquela funcionalidade. Nunca enfraqueça a jornada para fazê-la passar. O mapa é a fonte de verificação mantida do repositório; uma prova que conduz um único ponto de entrada conveniente está incompleta quando o mapa lista outros.

## 4. Prove a skill gerada antes de entregá-la

Rode as instruções dela de ponta a ponta uma vez: iniciar, doctor, conduzir UMA funcionalidade mapeada (uma basta; o mapa existe para que as execuções posteriores cubram o resto), capturar evidência, limpar. Depois da limpeza, confirme que a evidência ainda existe no local nomeado: uma limpeza que come a prova reprova este passo. Conserte o que falhar, e rode a limpeza gerada também depois de cada iteração que falhou, para que as tentativas quebradas não deixem processos e portas presos. Uma skill gerada que nunca foi executada é um rascunho, não uma entrega. Se você a provou em um substituto do alvo real (um contêiner no lugar de uma VM nova, uma pilha local no lugar de uma remota), liste todo passo de montagem que o substituto fez e que o alvo não fará. Esses passos continuam não verificados até que uma execução no alvo real os cubra.

## 5. Ofereça o ciclo de manutenção

Aponte ao usuário `/maintain-verification-skill` para manter o mapa honesto conforme o app muda. Sugira uma cadência só se ele pedir.

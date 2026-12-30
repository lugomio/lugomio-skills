---
name: control-cli
description: "Monta ou adapta um aparato local para controlar, inspecionar e fazer profile de uma CLI ou TUI interativa, sem serviços externos. Use para checar a UX de uma CLI, regressões de inicialização, vazamentos de memória, travamentos, fluxos de prompt ou demos de terminal."
---

# Control CLI

Teste a CLI em um terminal de verdade, controlado por script, para a sessão dar para repetir.

Use primeiro o aparato que o repositório já tem: scripts de pacote, testes de ponta a ponta, gravadores de demo, helpers de PTY. Se não tiver, monte um temporário, fora do projeto, com `tmux` ou com um script curto de PTY.

- **Sessão isolada.** Rode o comando em uma sessão só dele, com ambiente fixo e o menor workspace que mostra o problema.
- **Uma ação por vez.** Capture a tela, envie uma ação e espere aparecer um texto concreto antes da próxima. Só use `sleep` quando não houver o que esperar, e diga por quê.
- **O que só aparece em terminal.** Além do texto, teste as setas, o Escape, o Ctrl-C, o redimensionamento e o estado em que o terminal fica depois da saída.
- **Inicialização lenta.** Compare o antes e o depois na mesma máquina, com o mesmo ambiente e o mesmo comando.
- **Operação lenta.** Faça o profile de CPU só em volta da operação e compare as funções com mais tempo próprio.
- **Vazamento de memória.** Force a coleta de lixo e tire um snapshot. Repita a operação várias vezes, force a coleta e tire outro.
- **Travamento.** Antes de interromper, capture a tela, os recursos abertos e uma amostra da pilha.
- **Segurança.** Não envie credenciais nem comandos destrutivos para a sessão.
- **Fim.** Salve a transcrição. Encerre as sessões e os processos que você iniciou e apague os temporários, a não ser que o usuário peça para guardar.

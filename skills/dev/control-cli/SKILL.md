---
name: control-cli
description: Monte ou adapte um aparato local para conduzir, inspecionar e fazer profile de uma CLI ou TUI interativa, sem serviços externos. Use para checagens de UX de CLI, regressões de inicialização, vazamentos de memória, travamentos, fluxos de prompt ou demos de terminal.
---

# Control CLI

Use um aparato local repetível para exercitar uma CLI interativa, em vez de cutucá-la à mão. Primeiro reaproveite o aparato de teste ou de demo do próprio repositório, se existir; do contrário, monte um aparato temporário com ferramentas locais padrão.

## Para que serve

- Reproduzir bugs de CLI/TUI com entrada determinística.
- Verificar fluxos de teclado, prompts, interrupções, comportamento ao redimensionar e layout do terminal.
- Capturar transcrições de antes e depois para correções de bugs.
- Fazer profile de tempo de inicialização, operações lentas, travamentos ou crescimento de memória.
- Gravar uma demo curta de terminal quando a saída é mais fácil de mostrar do que de explicar.

## Ciclo do aparato

1. Identifique o comando sob teste e o menor workspace que reproduz.
2. Descubra os aparatos locais existentes: scripts de pacote, testes e2e, gravadores de demo, scripts expect ou helpers de PTY.
3. Se não existir aparato, inicie a CLI em uma sessão de terminal isolada, com variáveis de ambiente determinísticas.
4. Capture a tela atual antes de interagir.
5. Envie uma ação por vez: texto, Enter, setas, Escape, Ctrl-C, redimensionamento.
6. Espere um padrão de tela ou prompt concreto antes da próxima ação.
7. Salve a transcrição e os artefatos de profile.
8. Encerre a sessão de forma limpa.

## Opções de aparato

- Aparato nativo do repositório: prefira os scripts versionados, porque eles conhecem a inicialização, o ambiente e os prompts do app.
- `tmux`: sessões gerenciadas, `capture-pane`, `send-keys`, attach/detach.
- Sonda de PTY: use um script curto em Python, Node ou Expect quando o tmux não estiver disponível.
- Inspetor do runtime: use o inspetor do Node ou do Bun para profiles de CPU, snapshots de heap e avaliação ao vivo.
- Gravador de terminal: use as ferramentas de demo locais do repositório ou ferramentas compatíveis com asciinema quando o usuário pedir uma demo.

## Aparato mínimo com tmux

```bash
SESSION="cli-harness-$(date +%s)"
tmux new-session -d -s "$SESSION" -- <command-under-test>
tmux capture-pane -pt "$SESSION"
tmux send-keys -t "$SESSION" "help" Enter
tmux capture-pane -pt "$SESSION"
tmux kill-session -t "$SESSION"
```

Para CLIs em Node:

```bash
NODE_OPTIONS="--inspect=127.0.0.1:0" tmux new-session -d -s "$SESSION" -- <node-cli-command>
```

Leia a saída do terminal para achar a URL do inspetor, depois use ferramental compatível com o Chrome DevTools se for preciso fazer profile.

## Aparato mínimo com PTY

Use um script de PTY quando precisar de esperas determinísticas em um repositório que não tem tmux nem aparato de demo. Mantenha-o temporário, a menos que o usuário peça para adicionar um teste reutilizável.

```python
import os
import pty
import select
import subprocess
import time

master_fd, slave_fd = pty.openpty()
proc = subprocess.Popen(
    ["<command>", "<arg>"],
    stdin=slave_fd,
    stdout=slave_fd,
    stderr=slave_fd,
    close_fds=True,
)
os.close(slave_fd)

deadline = time.time() + 30
buffer = b""
while time.time() < deadline:
    ready, _, _ = select.select([master_fd], [], [], 0.25)
    if not ready:
        continue
    chunk = os.read(master_fd, 4096)
    buffer += chunk
    if b"<ready text>" in buffer:
        os.write(master_fd, b"help\n")
        break

print(buffer.decode(errors="replace"))
proc.terminate()
os.close(master_fd)
```

Se a CLI precisar de um controle de terminal mais rico, use `pty.fork()` ou uma biblioteca de PTY existente.

## Receitas de profile

- Regressão de inicialização: capture os tempos de inicialização da linha de base e do tratamento na mesma máquina, com o mesmo ambiente e o mesmo comando.
- Operação lenta: inicie um profile de CPU, faça a operação, pare o profile e compare as funções com mais tempo próprio.
- Vazamento de memória: force o GC se disponível, tire um snapshot de heap, faça a operação repetidas vezes, force o GC de novo e tire outro snapshot.
- Travamento: capture a tela, os handles e recursos ativos e uma amostra de pilha ou de CPU antes de interromper.

## Salvaguardas

- Prefira esperas determinísticas a sleeps. Se precisar de um sleep, explique por quê.
- Não envie credenciais nem comandos destrutivos para uma sessão controlada.
- Mantenha o aparato em `/tmp`, a menos que o repositório já tenha um aparato de teste ou de demo.
- Não fixe no código caminhos de outro repositório. Adapte os comandos aos scripts e ao runtime do repositório atual.
- Limpe sessões de tmux, diretórios temporários, processos de inspetor e artefatos de demo, a menos que o usuário peça para mantê-los.

---
name: checks
description: "Roda os testes do projeto em duas velocidades: os leves a cada mudança e os pesados uma vez, com carimbo, quando a tarefa termina. Use sempre que for rodar lint, checagem de tipos ou testes, e para definir quais comandos de teste o projeto usa."
compatibility: "Só para o Claude Code."
---

# Checks

Os testes rodam em duas velocidades. A divisão é pelo custo de rodar, não pelo tipo do teste.

| | Leve | Pesado |
| - | - | - |
| Precisa subir algo | Nada, ou só o banco do próprio worktree | App, navegador, aparelho ou banco compartilhado |
| Duração | Segundos, até cerca de um minuto | Minutos ou horas |
| Escopo | Só os arquivos que mudaram | O projeto inteiro |
| Quando roda | A cada mudança | Uma vez, com a tarefa pronta, antes do PR |
| Quem roda | Quem escreve código | Só a conversa principal da tarefa: a thread ou a subthread |

Os comandos do projeto ficam em `.claude/rules/lugom-checks.md`. Rode cada um como está escrito. O `heavy-check.sh` que aparece neles é o `scripts/heavy-check.sh` da pasta desta skill.

Se o arquivo não existe, está incompleto ou traz a checagem de tipos, o lint de pasta ou o build fora da fila, a conversa principal segue `references/commands-file.md`. Um subagente não cria nem muda o arquivo: ele descobre o comando leve pelo repositório e diz no relatório qual usou.

## Testes leves

- Rode só para os arquivos que você mudou. Uma unidade de trabalho termina com os leves verdes.
- Depois de juntar o trabalho de vários agentes, rode para todos os arquivos que a branch de trabalho mudou em relação à base.
- Checagem de tipos, lint de pasta e build rodam na fila da máquina, juntos em uma chamada só: `scripts/heavy-check.sh queue -- <comando> --also <comando>`. Todos rodam, mesmo que o primeiro falhe. Comando com `&&`, pipe ou variável na frente vai dentro de `bash -o pipefail -c '<comando>'`. Se o arquivo do projeto traz um deles sem a fila, ponha a fila na frente. Vários agentes rodando isso ao mesmo tempo esgotam a memória. Teste filtrado, de segundos, roda fora da fila.
- O prazo vai dentro de cada comando. Um `timeout` em volta da fila conta a espera e derruba o comando antes da vez dele. Se a ferramenta cortar a espera, rode o mesmo comando de novo: o lugar na fila fica guardado.
- Se cortar a saída com um pipe, como `| tail`, rode antes `set -o pipefail`. Sem isso, a falha some.

## Testes pesados

- Rode pelo script: `scripts/heavy-check.sh run -- <comando>`. Com `&&` ou pipe, passe `bash -o pipefail -c '<comando>'`. O script usa a mesma fila, grava um carimbo do conteúdo que passou e não roda de novo o que já passou. `status` no lugar de `run` só consulta o carimbo.
- No meio do trabalho, pronto quer dizer leves verdes e o comportamento que mudou rodando de verdade. Os pesados não servem para descobrir se está pronto.
- Quando falhar, conserte e rode só os testes que falharam. Quando passarem, rode os pesados inteiros mais uma vez pelo script.
- Uma medição que só sai dos pesados roda a cada vez, pelo mesmo script.
- Diga a duração no relatório.

## Quando um teste falha

- Conserte o código, ou o teste que está errado. Pular teste, desligar regra de lint, suprimir aviso ou baixar limite é decisão do usuário.
- Se a falha não tem relação com a sua mudança, rode o teste mais uma vez. Se ele passar, é intermitente: diga qual é no relatório e siga.

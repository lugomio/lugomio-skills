---
name: checks
description: "Roda os testes do projeto em duas velocidades: os leves a cada mudança e os pesados uma vez, com carimbo, quando a tarefa termina. Use sempre que for rodar lint, checagem de tipos ou testes, e para definir quais comandos de teste o projeto usa."
---

# Checks

Os testes rodam em duas velocidades. A divisão é pelo custo de rodar, não pelo tipo do teste.

| | Leve | Pesado |
| - | - | - |
| Precisa subir algo | Nada, ou só o banco do próprio worktree | App, navegador, aparelho ou banco compartilhado |
| Duração | Segundos, até cerca de um minuto | Minutos ou horas |
| Escopo | Só os arquivos que mudaram | O projeto inteiro |
| Exemplos | Lint, tipos, testes de unidade, integração filtrada | Integração inteira, ponta a ponta, suíte completa |

Um teste de unidade que demora dez minutos é pesado.

Um teste que precisa de banco só é leve quando cumpre as três condições:

- roda filtrado pelos arquivos que mudaram;
- termina em até cerca de um minuto;
- usa um banco que é só daquele worktree. Com um banco compartilhado, os workers em paralelo quebram os testes uns dos outros.

Se faltar uma delas, o teste é pesado.

## Os comandos do projeto

Os comandos ficam em `.claude/rules/lugom-checks.md`, no repositório. O arquivo tem esta forma:

```
# Testes do projeto, usados pela skill checks do lugom.
preparo: <comando>
leve: <comando, com o lugar do filtro de arquivo e a pasta de onde o caminho do filtro é contado>  # <duração>
integração leve: <comando por arquivo, ou nenhum>  # <duração>
pesado: <comando>  # <duração>
evidência: <como gerar e onde fica>
limpeza do worktree: <comando>
```

A linha `preparo` é para o projeto que gera código antes de checar, como um cliente de banco ou tipos gerados. O comando roda antes dos leves e dos pesados, sempre que a base da branch mudar.

A linha `limpeza do worktree` é para o projeto em que cada worktree cria algo fora da própria pasta, como um banco. O comando roda dentro do worktree, antes de ele ser removido.

Se o arquivo não existir, crie:

1. Levante os comandos pelo repositório: scripts de pacote, Makefile, configuração de CI e documentação. Não pergunte o que você consegue ver. Os passos de geração que o CI roda antes das checagens vão para `preparo`.
2. Separe em leve e pesado pela tabela acima. A linha `integração leve` é obrigatória: ela traz a integração que cumpre as três condições, ou `nenhum`. A suíte inteira fica no `pesado`. O `preparo` cria o banco do worktree, e a `limpeza do worktree` apaga.
   - Todo comando leva um prazo total, com um comando de prazo na frente: um teste preso segura a execução inteira, e depois o CI.
   - O `leve` leva também um prazo por teste, na opção do executor de testes. Rode os leves uma vez e parta do teste mais lento que passa, com folga para uma máquina ocupada. O prazo existe para derrubar o teste travado, não o lento.
   - Resolva os prazos sem perguntar ao usuário. Para o `pesado`, use o tempo do histórico do CI, com folga. Sem histórico, comece com um prazo largo e ajuste depois da primeira execução.
   - Anote ao lado de cada comando quanto ele demorou.
3. Escreva o arquivo sem pedir confirmação e diga no relatório o que você escolheu. Use `nenhum` quando o projeto não tiver aquele tipo de teste. Não coloque no arquivo caminhos da máquina nem credenciais.
4. Faça commit do arquivo na branch de trabalho. Um worktree só enxerga o que tem commit, e é assim que os comandos chegam aos subagentes.

Se o arquivo já existe e falta o prazo por teste, a linha `integração leve` ou a duração de um comando, meça, complete e faça commit.

Se você é um subagente, não crie nem mude o arquivo. Se ele não existe, descubra o comando leve pelo repositório e diga no relatório qual você usou.

## Testes leves

Rodam junto com o desenvolvimento, a cada mudança. Qualquer agente que escreve código roda.

- Rode só para os arquivos que você mudou.
- O resultado é o código de saída do comando de teste. Se você cortar a saída com um pipe, como `| tail`, rode antes `set -o pipefail`. Sem isso, o código que aparece é o do `tail`, e a falha some.
- Depois de juntar o trabalho de vários agentes, rode para todos os arquivos que a branch de trabalho mudou em relação à base.
- Uma unidade de trabalho só termina com os leves verdes.
- Checagem de tipos, lint de pasta e build rodam na fila da máquina, juntos em uma chamada só: `scripts/heavy-check.sh queue -- bash -o pipefail -c '<comandos>'`, na pasta desta skill. Vários agentes rodando isso ao mesmo tempo esgotam a memória. O prazo do comando vai dentro da fila, para a espera não contar.
- Teste filtrado, de segundos, roda direto, fora da fila.

## Testes pesados

Rodam uma vez, quando o usuário diz que a tarefa terminou, antes do push.

- Só a conversa principal roda os pesados. Um subagente nunca roda.
- Nunca rode os pesados para ver se o trabalho está pronto. No meio do trabalho, pronto quer dizer leves verdes e o comportamento que mudou rodando de verdade.
- Rode sempre pelo script `scripts/heavy-check.sh run -- <comando>`, na pasta desta skill. Se o comando tiver `&&` ou pipe, passe `bash -o pipefail -c '<comando>'`. Sem o `pipefail`, uma falha antes do pipe grava o carimbo como se tivesse passado.

O script grava um carimbo do conteúdo que passou, com a duração da execução. Diga a duração no relatório. Se o código não mudou desde o último carimbo, ele avisa e não roda de novo. Ele também usa a fila da máquina, a mesma do modo `queue`: só uma execução roda por vez, e as outras esperam. Para só consultar o carimbo, use `scripts/heavy-check.sh status -- <comando>`.

**Quando falha.** Conserte e rode de novo só os testes que falharam. Quando eles passarem, rode os pesados inteiros mais uma vez pelo script. É essa execução que grava o carimbo.

**Medição.** Quando o número que você está medindo só sai dos testes pesados, eles rodam a cada medição. Use o script do mesmo jeito, para as medições não rodarem ao mesmo tempo.

## Teste intermitente

Se um teste falhar sem relação com a sua mudança, rode esse teste mais uma vez. Se ele passar, é intermitente: diga no relatório qual teste é, em uma linha, e siga. Não conserte e não desligue o teste.

## Não afrouxe a barra

Um teste que falha se resolve consertando o código ou consertando o teste que está errado. Nunca pule um teste, desligue uma regra de lint, suprima um aviso nem baixe um limite para fazer passar. Se for preciso, pare e leve a decisão ao usuário.

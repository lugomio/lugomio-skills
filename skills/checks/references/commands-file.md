# O arquivo de comandos do projeto

Só a conversa principal cria ou muda este arquivo. Ele fica em `.claude/rules/lugom-checks.md`, no repositório, e tem esta forma:

```
# Testes do projeto, usados pela skill checks do lugom.
preparo: <comando>
leve: <teste filtrado, com o lugar do filtro de arquivo e a pasta de onde o caminho do filtro é contado>  # <duração>
leve na fila: heavy-check.sh queue -- <checagem de tipos> --also <lint de pasta> --also <build>  # <duração>
integração leve: <comando por arquivo, ou nenhum>  # <duração>
pesado: <comando>  # <duração>
evidência: <como gerar e onde fica>
limpeza do worktree: <comando>
```

- **`preparo`**: o que um worktree novo precisa antes do primeiro teste. Instala as dependências e gera o código que as checagens usam, como um cliente de banco ou tipos gerados. Roda antes dos leves e dos pesados, sempre que a base da branch mudar. Também cria o banco do worktree.
- **`leve na fila`**: a fila vai escrita dentro do comando, porque os agentes copiam o comando do jeito que ele está no arquivo. Escreva `heavy-check.sh` sem o caminho: cada agente acha o script na pasta da skill.
- **`integração leve`**: obrigatória. Traz a integração que cumpre as três condições abaixo, ou `nenhum`.
- **`limpeza do worktree`**: para o projeto em que cada worktree cria algo fora da própria pasta, como um banco. Roda dentro do worktree, antes de ele ser removido.

Um teste que precisa de banco só é leve quando cumpre as três condições:

- roda filtrado pelos arquivos que mudaram;
- termina em até cerca de um minuto;
- usa um banco que é só daquele worktree. Com um banco compartilhado, os workers em paralelo quebram os testes uns dos outros.

## Criar

1. Levante os comandos pelo repositório: scripts de pacote, Makefile, configuração de CI e documentação. Não pergunte o que você consegue ver. Os passos de geração que o CI roda antes das checagens vão para `preparo`.
2. Separe em leve e pesado pela tabela da skill. Um teste de unidade que demora dez minutos é pesado. A suíte inteira de integração também.
3. Ponha os prazos, sem perguntar ao usuário:
   - Todo comando leva um prazo total, com um comando de prazo na frente: um teste preso segura a execução inteira, e depois o CI. No `leve na fila`, o prazo vai na frente de cada comando, depois do `--` e de cada `--also`, para a espera não contar.
   - O `leve` leva também um prazo por teste, na opção do executor de testes. Rode os leves uma vez e parta do teste mais lento que passa, com folga para uma máquina ocupada. O prazo existe para derrubar o teste travado, não o lento.
   - Para o `pesado`, use o tempo do histórico do CI, com folga. Sem histórico, comece com um prazo largo e ajuste depois da primeira execução.
4. Anote ao lado de cada comando quanto ele demorou.
5. Escreva o arquivo sem pedir confirmação e diga no relatório o que você escolheu. Use `nenhum` quando o projeto não tiver aquele tipo de teste. Não coloque no arquivo caminhos da máquina nem credenciais.
6. Faça commit do arquivo na branch de trabalho. Um worktree só enxerga o que tem commit, e é assim que os comandos chegam aos subagentes.

## Completar

Se o arquivo já existe e falta a instalação das dependências no `preparo`, o prazo por teste, a linha `leve na fila`, a linha `integração leve` ou a duração de um comando, meça, complete e faça commit. Se a checagem de tipos, o lint de pasta ou o build estiverem no `leve`, mude para `leve na fila`.

# Mapa de verificação do Notes

Este diretório é a fonte, sempre atualizada, para verificar o comportamento do Notes que o usuário vê. Leia o índice antes de controlar o app. Depois use como receita o arquivo da funcionalidade que você vai verificar.

## Pré-condições de base

- Inicie o Notes em `http://127.0.0.1:4173` com um diretório de dados descartável.
- Defina `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID` para que execuções rodando ao mesmo tempo não dividam estado.
- Crie de antemão notas com os títulos `Quarterly plan` e `Grocery list`.
- Coloque `control-notes` e a CLI `notes` no `PATH`.
- Rode `control-notes doctor` e só siga se a URL, o diretório de dados e a revisão de build forem os esperados.
- Nunca controle uma instância que não foi iniciada por esta execução de verificação.

## Convenções de condução

- Comece toda receita no estado de base, a não ser que as pré-condições da receita digam outra coisa.
- Prefira papéis ARIA e nomes acessíveis a seletores CSS ou à posição no DOM.
- Use todo comando exatamente como está escrito. Não mude os nomes entre aspas nem as flags.
- Rode as ações de navegador por `control-notes browser`.
- Rode as ações de terminal por `control-notes cli -- <command>`.
- Depois de uma mutação, restaure os dados criados de antemão. Não apague artefatos de prova durante a limpeza.

## Prova e relato do que foi pulado

- Capture a ação do usuário e o estado que resultou dela, não só a tela final.
- A prova de UI inclui um snapshot ARIA e uma captura de tela em que dá para ver que o app é o Notes.
- A prova de CLI inclui o comando, o stdout, o stderr e o código de saída.
- A prova de mutação inclui uma segunda visão, só de leitura, do valor armazenado.
- Registre junto de todo artefato o ID da funcionalidade e o ponto de entrada usado.
- Se um caminho for inalcançável, relate com o comando que você tentou e a pré-condição que não foi atendida.
- Se você pulou um ponto de entrada, não diga que ele foi verificado por outro caminho.

## Contrato de uma entrada de funcionalidade

Cada arquivo de funcionalidade começa com um título H1 e um parágrafo que descreve o comportamento que o usuário vê. Depois vêm exatamente quatro seções H2, nesta ordem.

1. `Sub-features` lista IDs curtos, com uma linha para cada comportamento.
2. `How to get to it (user POV)` lista todos os pontos de entrada do usuário.
3. `Driving it with <harness>` começa com `Preconditions:` e usa marcadores com rótulo. Cada marcador liga uma ação do usuário a um comando exato e a um resultado que dá para observar.
4. `Gotchas` lista as armadilhas que podem desperdiçar ou invalidar uma execução de verificação.

Deixe os detalhes de implementação fora do mapa. Cite só caminhos do usuário, identificadores estáveis, estado exigido, comandos e prova que dá para observar.

## Funcionalidades

- [Criar uma nota](./create-note.md) cobre a criação pelo navegador e pela CLI, o cancelamento, a persistência e a limpeza.
- [Buscar notas](./search.md) cobre a busca pela barra de ferramentas, pelo teclado e pela CLI, com os estados de resultado, vazio e limpo.

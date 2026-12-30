# Criar uma nota

Com Criar nota, o usuário salva uma nota com título pelo navegador ou pela CLI. Ele também pode cancelar um rascunho que não terminou e conferir a nota salva por uma segunda visão, também do lado do usuário.

## Sub-features

- `create-open` abre um editor em branco a partir de cada ponto de entrada do navegador.
- `create-save` grava um título e um corpo.
- `create-cancel` joga fora, no navegador, um rascunho que não foi terminado.
- `create-cli` cria uma nota com a mesma forma pelo terminal.

## How to get to it (user POV)

- Clique no botão `New note` na barra de ferramentas do navegador.
- Pressione `n` no navegador com o foco fora de um campo editável.
- Rode `notes create --title <title> --body <body>` em um terminal.

## Driving it with control-notes

Preconditions:

- O Notes está saudável em `http://127.0.0.1:4173`.
- Nenhuma nota tem o título `Release checklist`.
- `control-notes doctor` mostra a URL esperada e o diretório de dados descartável.

- **Abrir o editor.** Clique em `New note`. Rode `control-notes browser click --role button --name "New note"`. Aparece um formulário chamado `Note editor`, com o foco na caixa de texto `Title`.
- **Inserir o conteúdo.** Digite o título e o corpo. Rode `control-notes browser fill --role textbox --name "Title" --value "Release checklist"` e `control-notes browser fill --role textbox --name "Body" --value "Tag and publish"`. O botão `Save note` fica habilitado.
- **Salvar a nota.** Clique em `Save note`. Rode `control-notes browser click --role button --name "Save note"`. Aparece um status chamado `Note saved` e o título da página diz `Release checklist`.
- **Confirmar a persistência.** Volte à lista de notas e abra a nota de novo. Rode `control-notes browser click --role link --name "All notes"` e `control-notes browser click --role link --name "Release checklist"`. O editor mostra os dois valores salvos.
- **Cancelar o rascunho.** Abra uma nota nova, digite `Discard me` e clique em `Cancel`. Rode `control-notes browser click --role button --name "New note"`, `control-notes browser fill --role textbox --name "Title" --value "Discard me"` e `control-notes browser click --role button --name "Cancel"`. A lista de notas volta e não tem um link `Discard me`.
- **Entrada pela CLI.** Crie uma segunda nota. Rode `control-notes cli -- notes create --title "CLI note" --body "Created from terminal" --format json`. O código de saída é `0` e o stdout traz o ID e o título da nota nova.
- **Prova.** Abra de novo as duas notas salvas a partir de `All notes`. Rode `control-notes browser snapshot --aria --path artifacts/create-note/list.aria.txt` e `control-notes browser screenshot --path artifacts/create-note/list.png`. Os artefatos mostram `Release checklist` e `CLI note`.

## Gotchas

- Se você pressionar `n` com o foco em uma caixa de texto, o caractere é digitado e o editor novo não abre.
- Ao salvar, o app tira os espaços do começo e do fim do título. Verifique o título que aparece na tela, não o valor digitado no rascunho.
- Só o status de salvamento não é prova suficiente. Abra a nota de novo a partir da lista.
- Na limpeza dos dados de teste, apague `Release checklist` e `CLI note`, mas guarde os artefatos de prova dessas duas notas.

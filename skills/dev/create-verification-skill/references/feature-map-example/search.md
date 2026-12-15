# Buscar notas

Com a busca, o usuário acha notas pelo texto do título ou do corpo e abre uma nota encontrada para ver. Ele também consegue diferenciar uma busca sem resultados de uma busca que está fora do ar.

## Sub-features

- `search-open` abre a busca a partir de cada ponto de entrada suportado do navegador.
- `search-match` devolve os resultados por título e por corpo sem mudar os dados das notas.
- `search-open-result` abre um resultado no editor de notas.
- `search-empty` mostra um estado vazio completo quando a consulta não tem resultados.
- `search-clear` apaga a consulta e traz de volta a visão de notas recentes.
- `search-cli` devolve as mesmas notas encontradas, pelo terminal.

## How to get to it (user POV)

- Clique no botão `Search` na barra de ferramentas do navegador.
- Pressione `/` no navegador com o foco fora de um campo editável.
- Rode `notes search <query>` em um terminal.

## Driving it with control-notes

Preconditions:

- O Notes está saudável em `http://127.0.0.1:4173`.
- O diretório de dados descartável tem a nota `Quarterly plan` com o texto de corpo `Draft budget`.
- `control-notes doctor` mostra a URL e o diretório de dados esperados.

- **Entrada pela barra de ferramentas.** Clique no botão `Search`. Rode `control-notes browser click --role button --name "Search"`. Aparece um diálogo chamado `Search notes`, com o foco na caixa de busca do diálogo.
- **Entrada pelo teclado.** Feche o diálogo, coloque o foco na página e pressione `/`. Rode `control-notes browser press --key "/"`. O mesmo diálogo aparece e a página não insere uma barra.
- **Resultado por título.** Digite `quarterly`. Rode `control-notes browser fill --role searchbox --name "Search notes" --value "quarterly"`. A lista `Search results` tem `Quarterly plan` e não tem `Grocery list`.
- **Resultado por corpo.** Troque a consulta por `budget`. Rode `control-notes browser fill --role searchbox --name "Search notes" --value "budget"`. O resultado `Quarterly plan` continua na tela, com o trecho do corpo que bateu com a consulta.
- **Abrir o resultado.** Clique em `Quarterly plan`. Rode `control-notes browser click --role link --name "Quarterly plan"`. O diálogo fecha e o título do editor diz `Quarterly plan`.
- **Estado vazio.** Abra a busca de novo e digite `volcano`. Rode `control-notes browser fill --role searchbox --name "Search notes" --value "volcano"`. Depois que a busca termina, aparece um status chamado `No matching notes`.
- **Limpar a consulta.** Clique em `Clear search`. Rode `control-notes browser click --role button --name "Clear search"`. A caixa de busca fica vazia e a região `Recent notes` entra no lugar da lista de resultados.
- **Resultado pela CLI.** Busque pelo terminal. Rode `control-notes cli -- notes search "quarterly" --format json`. O código de saída é `0` e o stdout traz um objeto com o título `Quarterly plan`.
- **Sem resultado pela CLI.** Busque um valor que não existe. Rode `control-notes cli -- notes search "volcano" --format json`. O código de saída é `0` e o stdout é `[]`.
- **Prova.** Capture o estado com resultados. Rode `control-notes browser snapshot --aria --path artifacts/search/results.aria.txt` e `control-notes browser screenshot --path artifacts/search/results.png`. Os dois artefatos identificam o Notes, a consulta e `Quarterly plan`.

## Gotchas

- Se você pressionar `/` com o foco no editor ou na caixa de busca, o texto é inserido e a busca não abre.
- Os resultados atualizam depois de um debounce curto. Espere a lista de resultados ou o status de vazio aparecer. Não use um sleep fixo.
- As notas arquivadas ficam de fora, a não ser que o usuário ligue `Include archived`.
- Por padrão, a CLI devolve uma saída feita para humanos lerem. Use `--format json` para verificações estáveis.
- Abrir um resultado muda o estado do navegador. Abra a busca de novo antes de provar outra consulta.

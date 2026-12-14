# Model the Domain

**Quando usar:** ao escrever lógica com estado, ao projetar tipos ou revisar a assinatura de uma função, ou quando o código se ramifica muito ou repete em vários arquivos a mesma suposição sobre a forma dos dados. Coloque o domínio em uma estrutura que torna os estados ilegais irrepresentáveis: máquina de estados, modelo tipado, primitivos com tipo próprio, tipos derivados de esquemas autoritativos.

Coloque o domínio em uma estrutura de dados, em vez de espalhar o domínio por condicionais. A estrutura certa torna os estados inválidos irrepresentáveis e elimina ramificações.

Use uma máquina de estados em vez de booleanos ou checagens de fase espalhados. Use um modelo tipado em vez de parâmetros soltos. Use um mapa, registro ou união discriminada em vez de ramificações espalhadas por arquivos. Use um reducer em vez de mutações avulsas. Use um índice, fila ou coleção normalizada onde o padrão de acesso pedir.

Em linguagens de tipagem estática, faça o compilador rejeitar estados impossíveis, primitivos trocados e variantes não tratadas.

- **Dê tipo próprio a primitivos com significado.** Se dois argumentos têm o mesmo tipo primitivo mas significam coisas diferentes, dê a cada um o seu tipo. Valide uma vez só, na criação.
- **Esgote as variantes.** Trate cada variante de uma união de forma explícita. Assim uma variante nova quebra a compilação em vez de cair em um caso padrão.
- **Derive os tipos de esquemas autoritativos.** Quando um arquivo de esquema é o dono de uma forma, derive o tipo a partir desse arquivo. Não escreva à mão um tipo paralelo.

Não force. Deixe o código sem graça quando a forma é clara, local e tem pouca chance de crescer. Desconfie de uma abstração que adiciona indireção sem remover ramificações ou estados inválidos.

O sinal de que você pulou este princípio: uma funcionalidade que acrescenta mais um ramo a uma cadeia de if/else, ou um segundo booleano que precisa ficar em sincronia com o primeiro.

Dado externo só ganha tipo quando é convertido na fronteira: veja o princípio **boundary-discipline**. Para a sintaxe de TypeScript, veja a skill **typescript-best-practices**.

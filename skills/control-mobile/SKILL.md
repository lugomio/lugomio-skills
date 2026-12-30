---
name: control-mobile
description: "Abre um aplicativo de celular em um aparelho, real ou virtual, e usa o aplicativo por script. Use para verificar um app de iPhone ou Android, reproduzir um bug que só aparece no celular ou comparar telas."
---

# Control mobile

Prove a **lógica** por linha de comando e a **tela** em um aparelho, real ou virtual. Ver a tela fora do aparelho serve para iterar, mas não prova: esconde defeitos que só o aparelho mostra.

Abra a primeira tela no aparelho antes de construir a segunda. No fim, o mesmo defeito custa uma correção por tela.

## Onde provar

Use o lugar mais barato que responde à dúvida. O `scripts/targets.sh`, da pasta desta skill, lista o que esta máquina consegue abrir.

| O que provar | Onde |
| - | - |
| Regra, estado, navegação e erro | Linha de comando, sem aparelho. Se isso só roda dentro da tela, separe a parte que você vai mudar |
| Tela, no dia a dia | Simulador de iPhone ou Android virtual com aceleração |
| Tela, quando falta macOS, aceleração ou memória | Simulador alugado, de iPhone ou de Android. Leve o preço ao usuário antes |
| Tela de Android, sem aceleração e sem simulador alugado | Android virtual, uma vez por fase. Leia antes `references/no-acceleration.md` |
| Câmera, digital, notificação, compra, desempenho e a prova final | Celular no cabo, com o pacote do próprio app |

`scripts/android-virtual.sh` cria um Android virtual, liga e espera. Peça o OK do usuário antes de usar estas opções:

- `--install` baixa cerca de 1,2 GB e aceita as licenças do Android em nome dele.
- `--patch-image`, só sem aceleração, muda a imagem do SDK, que outros projetos usam.

Se falta um alvo e só o usuário resolve, diga o menor passo e deixe a prova como pendente no relatório. "Compilou" não fecha a tarefa.

## Usar

- **Ferramenta.** Use primeiro o aparato do repositório ou a ferramenta de simulador do ambiente. Se não houver, instale o `agent-device` fora do projeto e rode `agent-device help workflow` antes do primeiro comando.
- **Compile o mínimo.** Se o projeto mostra a mudança sem compilar, use esse caminho para iterar. Quando precisar compilar, compile só para o aparelho que você vai abrir e aproveite a compilação anterior.
- **Alvo certo.** Toque pelo texto ou pelo identificador, e não pela posição. Se o elemento não tem nenhum dos dois, ponha um identificador no código. Leia a tela com a ferramenta e confira que o identificador aparece.
- **Tela certa.** Cada passo do script confere algo que só existe na tela certa, e o script falha quando isso não aparece.
- **Senha.** Mande pela entrada do comando. Como argumento, ela aparece na lista de processos.

## Os casos que só o celular tem

Teste os que a mudança toca:

- o fim de cada tela, rolada até o último item: é lá que a barra do sistema cobre o conteúdo;
- as peças do sistema: teclado, gesto de voltar, permissão, digital, notificação e compartilhamento;
- o servidor que aceita a conexão e nunca responde;
- a sessão que venceu com o aplicativo fechado;
- a troca de conta com uma leitura ainda no ar;
- a volta do segundo plano com uma folha ou o teclado aberto;
- a abertura por um link ou por uma notificação, com o aplicativo fechado e com ele trancado;
- a letra grande, a tela estreita e o tema escuro.

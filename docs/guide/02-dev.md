# Encaminhe o trabalho pelo `/lugom:dev`

O `/lugom:dev` é a porta de entrada. Você dá um objetivo, ele casa com um dos vinte e dois playbooks, copia os passos desse playbook para a lista de tarefas e chama as outras skills conforme os passos precisam delas. Nesta página você aprende como é um bom prompt, e como você precisa de pouco para ter um.

## O que acontece com o seu prompt

```mermaid
flowchart TD
    A[Seu prompt] --> B["lugom:dev"]
    B --> C[Ler a seção Princípios]
    C --> D{Casar a tarefa}
    D -->|Pergunta somente leitura| E[Investigation]
    D -->|Defeito| F[Bug fix]
    D -->|Comportamento novo| G[Feature]
    D -->|Só estrutura| H[Refactoring]
    D -->|Lentidão medida| I[Perf issue]
    D -->|Trabalho grande ou sem correspondência| J[figure-it-out]
    E --> K[Verificar e relatar]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
```

O diagrama mostra as rotas comuns. Há também playbooks para otimizar uma métrica passo a passo, diagnosticar sintomas em tempo de execução e traces capturados, protótipos, paridade visual, escrever e avaliar skills, execuções autônomas, abrir um PR, acompanhar um PR ou uma pilha até ficar pronto para merge, entregar uma pilha verificada, rodar uma fila de PRs ou uma pilha no piloto automático, retomar uma sessão, pausar com segurança, planos em várias fases e limpeza de worktrees. O [diretório de playbooks](../../skills/dev/dev/playbooks/) tem o conjunto completo.

## Diga o objetivo, não a cerimônia

Você não escreve uma especificação. Você diz o que está errado ou o que quer, mais qualquer coisa que já saiba e que poupe tempo ao agente:

```text
/lugom:dev os usuários recebem duas notificações depois de uma nova tentativa. reproduza primeiro, depois corrija e verifique.
```

Esse é um prompt de Bug fix. "reproduza primeiro" é uma restrição de verdade, não gentileza, e o playbook a respeita. Veja a lista de tarefas se encher com os passos do Bug fix.

## O que vai em um prompt

Um prompt útil carrega até cinco coisas, e cada uma cabe em uma frase:

- **O objetivo.** Diga o que está errado, ou o que você quer.
- **A checagem de pronto.** Ela precisa poder passar ou falhar. "Deixe melhor" e "trabalhe nisso por uma hora" não são checagens.
- **A prova que você quer ver.** Peça a saída real do comando, um vídeo do fluxo, o valor armazenado ou um número de antes e depois.
- **O que você já sabe.** Um sintoma, um passo de reprodução, uma linha de log ou um link poupa uma busca ao agente.
- **As restrições reais.** "reproduza primeiro", "não mude nenhum código ainda", "zero mudança de comportamento" e "me deixe revisar antes de prosseguir" mudam, cada uma, o que o agente faz.

Aqui está um prompt com as cinco:

```text
/lugom:dev o export csv perde a última linha desde o deploy de ontem. o id do job que falha é 4812. reproduza primeiro, depois corrija. pronto significa que a fixture de 60 mil linhas exporta todas as linhas. me mostre a contagem de linhas antes e depois.
```

Duas coisas valem ficar de fora:

- **O como.** Diga o que alcançar, e deixe espaço para o agente achar um caminho melhor do que o que você escolheria. O mesmo vale para uma lista de skills, tratada na armadilha abaixo.
- **Sua teoria da causa, no começo.** Um palpite declarado estreita a busca para onde você apontou. Deixe o agente reformular o problema antes de compartilhar sua suspeita.

Para um relato ruidoso, como uma thread longa ou um bug vago, faça da reformulação o primeiro passo:

```text
/lugom:dev leia esta thread. reformule o problema de fundo com as suas palavras, em português simples. não mude nenhum código ainda.
```

Uma leitura errada aparece na reformulação, antes de existir qualquer código. Corrija ali, e isso custa uma mensagem em vez de uma correção errada. Para ter só a reformulação, sem playbook, rode [`/lugom:in-your-own-words`](../../skills/dev/in-your-own-words/SKILL.md). Ela reformula quais o agente acha que são seus objetivos e que problema você está tentando resolver.

Quando você não tem certeza se um prompt está bem mirado, rode [`/lugom:sharpen`](../../skills/dev/sharpen/SKILL.md) nele antes de enviar:

```text
/lugom:sharpen escreva um guia de migração para o formato de configuração v2.
```

O agente diz o que um profissional de ponta faria que você não pediu, o material mais bruto de onde ele partiria, os métodos e ferramentas que usaria e o que, além de você ou do agente, mostraria que o resultado está certo. Depois ele reescreve seu prompt para pedir exatamente isso, mais fundo mas não maior. A reescrita pede ao agente que prototipe toda escolha que um experimento consegue resolver e que recomende uma opção a partir do que observou, e deixa com você as escolhas de produto e de preferência. Ela não faz a tarefa. Leia a reescrita e depois envie, por exemplo com `/lugom:dev`.

Quando você não consegue nomear o que procura, rode antes [`/lugom:reframe`](../../skills/dev/reframe/SKILL.md) na sua própria descrição e nos seus arquivos:

```text
/lugom:reframe a página de configurações salva alguns campos na hora e outros só no envio, e as pessoas perdem edições.
```

O agente dá de 8 a 12 termos de especialista, ordenados por quanto cada um mudaria o que você constrói. Cada um vem com a parte da sua descrição que ele nomeia, um projeto real que o usa, com o link conferido, e o que ele permite pedir a um agente. Ele também toma emprestados termos de 2 ou 3 áreas vizinhas que resolveram o mesmo problema com outros nomes, e diz onde cada analogia quebra. Depois ele reescreve sua descrição com as palavras novas. Envie a reescrita, ou rode `/lugom:sharpen` nela.

## Acompanhe com pouco

Quando a conversa já carrega o contexto, o prompt encolhe para quase nada. Todos estes bastam:

```text
/lugom:dev faça
```

```text
continue
```

```text
siga até terminar
```

O curto funciona porque o playbook guarda a estrutura e a conversa já carrega o contexto. No Claude Code, o `/lugom:dev` vale para a mensagem em que foi digitado, então comece cada tarefa nova com ele. [Configure o lugom](./01-setup.md#rode-sua-primeira-tarefa) explica isso. Suas palavras carregam a intenção, e a skill carrega o rigor.

## Troque de tarefa com "nova tarefa"

Uma conversa longa acumula contexto da última tarefa. Quando você mudar de assunto, diga:

```text
/lugom:dev nova tarefa. descubra por que a entrada do cache sobrevive ao logout. não mude nenhum código ainda.
```

"nova tarefa" diz ao `/lugom:dev` para casar de novo em vez de continuar o playbook anterior. "não mude nenhum código ainda" fixa esta em Investigation. Sem essas duas frases, uma conversa no meio de um Feature tende a tratar sua pergunta como o próximo passo da feature.

## Dê ao trabalho paralelo seu próprio worktree

Se você roda vários agentes no mesmo repositório em um só computador, eles vão disputar a árvore de trabalho, as portas e a saída do build. O isolamento mais limpo é um subagente em worktree próprio. Cada um ganha seu próprio branch e sua própria cópia dos arquivos, então pode instalar dependências e rodar seu app sem tocar nos arquivos dos outros. Peça à conversa pai que entregue o trabalho a subagentes, cada um em worktree próprio.

Quando o trabalho precisa ficar na conversa principal, peça um worktree logo de início:

```text
/lugom:dev nova tarefa. crie um branch a partir de <base> em um worktree novo, depois porte a mudança do parser para lá.
```

Cada tarefa em seu próprio branch e worktree significa que nenhum agente pisa nos arquivos de outro. Worktrees custam disco e recursos da máquina, então um laptop roda só um punhado de uma vez. O [playbook Opening a PR](../../skills/dev/dev/playbooks/opening-a-pr.md) já trabalha a partir de um worktree para mudanças de código, então na maior parte das vezes você só diz isso quando uma base ou um local específico importa.

Worktrees se acumulam. Quando o disco apertar, pergunte:

```text
/lugom:dev o que está comendo meu disco? remova os worktrees que for seguro remover.
```

O [playbook Worktree cleanup](../../skills/dev/dev/playbooks/worktree-cleanup.md) classifica cada worktree por estado de merge, trabalho sem commit e quais conversas ainda mexem nele. Ele apaga só o que essa evidência libera e pausa para você decidir sobre qualquer coisa que guarde trabalho sem commit.

## Deixe rodando

Quando você se afastar, diga o que pronto significa e vá:

```text
/lugom:dev vou me afastar. siga até a checagem da migração reportar zero chamadores antigos. registre suas decisões.
```

O trabalho que você vai revisar depois passa por [`/lugom:figure-it-out`](../../skills/dev/figure-it-out/SKILL.md), que projeta as fases da execução e mantém um log de decisões do [`/lugom:show-me-your-work`](../../skills/dev/show-me-your-work/SKILL.md). [Rode trabalho enquanto você dorme](./07-overnight.md) trata do contrato completo para a noite.

**Armadilha:** não enumere skills no seu prompt ("use /lugom:architect, depois /lugom:arena, depois /lugom:interrogate..."). O playbook já as coloca em sequência, e uma sequência escrita à mão costuma reordenar ou derrubar passos que o playbook teria mantido. Nomeie uma skill só quando quiser sobrepor uma escolha específica.

Leia o próprio [`dev`](../../skills/dev/dev/SKILL.md) para ver as regras completas de roteamento.

Próximo: [Entenda o código](./03-understand.md).

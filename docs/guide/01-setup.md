# Configure o lugom

Nesta página você instala o plugin, escolhe quais modelos o lugom usa e roda sua primeira tarefa. A configuração é a instalação mais uma conversa curta.

## Instale o plugin

Em uma conversa do Claude Code, rode:

```text
/plugin marketplace add lugomio/lugomio-skills
/plugin install lugom@lugomio-skills
```

O Claude Code confirma que o plugin foi instalado.

O Claude Code prefixa os comandos de plugin, então todo comando deste guia leva o prefixo `lugom:`, como `/lugom:setup`.

## Escolha seus modelos

Rode:

```text
/lugom:setup
```

O [`/lugom:setup`](../../skills/dev/setup/SKILL.md) detecta os modelos a que você tem acesso, pede um orçamento de raciocínio, mostra cada papel (delegados de código, julgamento, os painéis de revisão) e pergunta o que você quer. Responda às perguntas. Ele escreve `~/.claude/rules/lugom-models.md`, uma regra pequena que toda skill do lugom lê.

Os padrões são os mesmos do orçamento `large`. Código, prosa e julgamento rodam em `opus` com raciocínio `xhigh`, e os painéis de revisão e os workers do swarm rodam em `high`. Nenhum papel roda acima de `xhigh`. Fora de um painel de revisão, `fable` só roda quando você o nomeia para uma tarefa ou depois que duas execuções em `opus` do mesmo briefing falham na checagem. `medium` desce cada papel um nível e `small` desce dois, e os dois gastam menos tokens.

Você só sobrescreve o que importa para você. Um papel sem linha na regra mantém o padrão da skill. Para restaurar um padrão, apague a linha daquele papel. Uma nova execução do `/lugom:setup` mantém todo papel cujo modelo difere do padrão. Quando um padrão muda, uma regra escrita antes da mudança continua fixando o padrão antigo até você rodar o `/lugom:setup` de novo. Essa execução substitui os padrões antigos que ela reconhece, diz quais foram e mantém suas outras escolhas. Para soltar uma fixação que ela não reconhece, apague antes a linha daquele papel ou o arquivo.

Talvez você esteja se perguntando o que acontece se deixar o modelo por conta da sessão. Defina um papel como `inherit-parent` ou `auto` e o lugom omite o campo `model` do subagente, então o subagente herda o modelo da conversa pai. Os dois valores significam a mesma coisa, e nenhum deles é um identificador de modelo. Para um papel de painel o valor é uma lista, e um subagente roda por entrada, então o tamanho da lista define o tamanho do painel. A configuração também define `swarm workers`, o modelo padrão de todo worker do `/lugom:swarm`, a menos que uma corrida nomeie um modelo para cada braço.

## Aceite as ofertas de verificação, ou não

No fim da configuração, o `/lugom:setup` procura um jeito de provar o comportamento do app no seu projeto, seja uma skill `verify-*`, seja um aparato já existente. Se não encontrar nenhum dos dois, ele oferece uma vez gerar um com [`/lugom:create-verification-skill`](../../skills/dev/create-verification-skill/SKILL.md).

Diga sim e ele escreve `.claude/skills/verify-<app>/`, uma skill local do projeto que ensina os agentes a conduzir seu app do jeito que um usuário faz. Ele prova uma vez que a skill funciona antes de entregá-la. Diga não e a configuração segue em frente. Você pode rodar `/lugom:create-verification-skill` por conta própria a qualquer momento. [Verifique e entregue](./06-verify-and-ship.md#crie-uma-skill-de-verificação-do-projeto) trata disso em profundidade.

Se o lugom é novidade para você, diga sim. Um agente que consegue conferir o próprio trabalho continua até a checagem passar. Um agente que não consegue devolve cada resultado para você conferir na mão. De tudo neste guia, a skill de verificação é o que mais compensa.

Depois a configuração oferece uma vez gerar uma skill de verificação formal com [`/lugom:create-formal-verification-skill`](../../skills/dev/create-formal-verification-skill/SKILL.md), a menos que o projeto já tenha uma. Testes conferem os casos que alguém pensou em escrever. Uma skill de verificação formal confere uma propriedade central do seu código, como "um job nunca roda duas vezes ao mesmo tempo", em todos os casos dentro de um escopo declarado. Diga sim quando seu código tem concorrência, novas tentativas, uma máquina de estados ou um parser, onde um bug custa caro e os testes raramente alcançam o caso que quebra. Do contrário diga não, e rode depois se isso mudar. [Verifique e entregue](./06-verify-and-ship.md#prove-uma-propriedade-com-uma-skill-de-verificação-formal) trata disso.

Depois da configuração, comece uma conversa nova. A regra de modelos vale para sessões novas.

## Mantenha o custo sob controle

O lugom gasta tokens a mais com subagentes e painéis de revisão. Esse é o preço do rigor. Para gastar menos:

- Rode o `/lugom:setup` de novo e escolha um orçamento de raciocínio menor ou modelos mais baratos. Um modelo forte na conversa principal com modelos mais baratos e rápidos nos papéis de código é uma boa divisão.
- Defina um papel como `auto` ou `inherit-parent` para que ele rode no modelo da própria conversa.
- Encurte a lista de um painel. Cada entrada roda um subagente.
- Guarde o `/lugom:dev` para o trabalho que precisa de rigor. Uma edição pequena e óbvia não precisa.

## Rode sua primeira tarefa

Escolha algo real mas pequeno, e descreva do jeito que você descreveria a um colega:

```text
/lugom:dev adicione uma flag --json a este comando. a saída em texto continua idêntica byte a byte. verifique as duas.
```

Observe a lista de tarefas. Os primeiros itens são os passos do playbook casado copiados para ela, o playbook Feature para este prompt.

Daqui em diante você pode digitar mensagens de acompanhamento normais. No Claude Code, o `/lugom:dev` vale para a mensagem em que foi digitado, e o efeito dele se dilui conforme a conversa avança. Comece cada tarefa nova com ele. O Claude Code não tem um modo que mantenha uma skill em contexto a cada turno.

Próximo: [Encaminhe o trabalho pelo `/lugom:dev`](./02-dev.md).

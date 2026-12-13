# Prompts que vale copiar

Troque pelos caminhos, pelas skills e pelas checagens de pronto reais. Redação informal funciona.

## Entender

- `/lugom:dev leia <conversa>. reformule o problema de fundo com as suas palavras, em português simples.`
- `/lugom:in-your-own-words <pedido longo ou bagunçado>`
- `/lugom:sharpen <o prompt que você está prestes a enviar>`
- `/lugom:reframe <o que você está construindo, com as suas palavras>`
- `/lugom:dev investigue por que <sintoma>. me dê o que sabemos, que dados você usou e as suas melhores hipóteses. não mude nenhum código ainda.`
- `use /lugom:how para entender <subsistema>. depois use /lugom:why para descobrir por que quebrou recentemente.`
- `/lugom:recall meu trabalho em <assunto> da semana passada, depois leia <issue>.`
- `/lugom:teach me explique por que você implementou assim e não <outro jeito>. do que você abriu mão?`
- `/lugom:dev assuma esta branch. leia o log de decisões, descubra o que está pronto e continue. não refaça trabalho terminado.`

## Construir

- Bug: `/lugom:dev <sintoma>. reproduza primeiro, depois corrija e verifique.`
- Bug em um app: `/lugom:dev reproduza isto com /verify-<app>. se reproduzir na main, corrija e me mostre um vídeo como prova.`
- Bug com um teste barato: `/lugom:dev reproduza <bug> primeiro. se houver um caminho de teste barato, use /lugom:tdd. depois corrija e rode de novo.`
- Feature: `/lugom:dev adicione <comportamento>. <saída atual> continua idêntica byte a byte. verifique as duas coisas.`
- Refatoração: `/lugom:dev mova <código> para um módulo só, zero mudança de comportamento. registre a saída atual primeiro e prove que não mudou depois.`
- Desempenho: `/lugom:dev <operação> leva <tempo> em <fixture>. faça o trace, corrija a causa medida, me mostre o antes e o depois.`

## Design e plano

- `/lugom:dev prototipe algumas opções para <feature>. tire capturas de tela ou grave vídeos para eu comparar.`
- `/lugom:dev precisamos de <feature>. use /lugom:architect primeiro, e responda às perguntas em aberto com protótipos. deixe eu revisar antes de prosseguir.`
- `/lugom:dev escreva primeiro um tutorial de como eu usaria <pacote novo>. depois use /lugom:teach para me explicar por que ele é melhor que o atual.`
- `peça à /lugom:arena uma segunda opinião sobre esta conversa e a nossa abordagem.`
- `/lugom:dev transforme este design em um plano. PRs pequenos e verificáveis, cada um com os próprios passos de verificação.`
- `/lugom:dev planeje a migração de <biblioteca> para <alvo>. PRs pequenos e verificáveis. o resultado precisa bater exatamente com o original, bugs incluídos.`

## Revisar e entregar

- `/lugom:interrogate a branch inteira, mas com ceticismo. não mude nada ainda. sem picuinhas, a menos que seja um bug ou uma regressão de verdade.` Leia também a lista Dropped.
- `/lugom:no-prose <diretório ou repositório>` audita o markdown voltado a agentes, codifica as regras aplicáveis em código e lints, e poda o resto por ablação cega.
- `/lugom:create-formal-verification-skill prove que <propriedade> vale em <módulo>, mesmo quando <passos> se intercalam ou são tentados de novo.` Depois de merges ou refatorações nesse código: `/lugom:maintain-formal-verification-skill`.
- `/lugom:swarm cheque todo pacote em <diretório> contra o script de checagem dele. um worker por pacote. um relatório.`
- `/lugom:dev abra o pr. commits pequenos e ordenados, evidência na descrição.`
- `/lugom:dev cuide deste pr. deixe verde.` Só para o estado: `/lugom:dev veja como está o pr <número>. algo pendente?`
- `/lugom:dev aterrisse a pilha.`

## Sair e voltar

- `/lugom:dev vou dormir. <objetivo> em um worktree novo a partir de <base>. pronto significa <checagens>. mantenha um log de decisões. não me pergunte antes de fazer commit. /loop até terminar. se você estiver realmente travado depois de algumas horas, pare e escreva por quê.`
- `/lugom:show-me-your-work me atualize sobre o que você fez ontem à noite.` Leia primeiro a seção Attention dela.
- `/lugom:ketchup` atualiza você sobre esta conversa desde a sua última mensagem e lista toda decisão que espera por você.
- `/lugom:dev piloto automático total nesta fila. cada item é independente.`
- `/lugom:dev piloto automático nestas mudanças, mas sem merge. eu aterrisso.`
- `/lugom:reflect registre o que aprendemos para a próxima execução não repetir.` Aprove só as edições que mudam uma decisão futura.
- `/lugom:bro` reformula a última resposta em palavras simples.

---
name: maintain-verification-skill
description: "Revisa a skill de verificação de um projeto e o mapa de funcionalidades dela: confere cada funcionalidade no código e ao vivo, e corrige o que ficou desatualizado. Use com /lugom:maintain-verification-skill."
disable-model-invocation: true
compatibility: "Só para o Claude Code."
---

# Maintain a verification skill

Um mapa de funcionalidades envelhece assim que o app muda. Esta skill é a revisão de uma skill gerada pela `lugom:create-verification-skill`, ou de qualquer skill de verificação do projeto que tenha um mapa de funcionalidades. A unidade de rigor é a funcionalidade, não cada frase: cubra todo arquivo de funcionalidade pelo código e exercite toda funcionalidade ao vivo, sem conferir cada item no terminal.

## Resultados

Escolha um e diga qual:

- **limpo**: toda funcionalidade teve cobertura pelo código e ao vivo, e nada precisou de correção. Não há commit.
- **alterado**: as correções provadas do texto, do aparato ou do mapa estão em commits na branch de trabalho.
- **bloqueado**: a cobertura não terminou, ou uma correção provada não pôde entrar com segurança. Diga exatamente o que bloqueou.

## O que você pode editar

Edite só a pasta da skill de verificação: o `SKILL.md`, a pasta `features/` e os scripts de aparato que são dela. Nunca edite o código do produto durante a revisão. Quando o mapa descreve um comportamento que o app não tem mais, há dois casos. Se o mapa ficou para trás, corrija o mapa. Se o produto regrediu, relate a regressão e não esconda a regressão no texto.

## A passada

0. **Ache o alvo.** Procure a skill de verificação do projeto: a skill local que tem as seções **Launch** e **Drive** e um mapa de funcionalidades. Ela costuma ficar em `.claude/skills/verify-*/`. Se houver várias, pergunte qual. Se não houver nenhuma, pare e sugira ao usuário o comando `/lugom:create-verification-skill`. Não invente um alvo.

1. **Arrume o índice.** Leia o README do mapa e liste os arquivos ao lado dele. Corrija as entradas que faltam, as que sobram, as duplicadas e as mortas. É um passo leve. Não gere um inventário.

2. **Leia o código.** Inicie um subagente só de leitura para cada arquivo de funcionalidade, todos na mesma mensagem. Cada um explica, pelo código, como aquela funcionalidade funciona para o usuário. Ele aponta, com citações, onde o texto do mapa parece desatualizado e devolve uma receita curta para conferir ao vivo. Esses subagentes nunca controlam o app e nunca editam arquivos. O retorno tem quatro partes: o resumo da funcionalidade, os pontos de entrada no código, o que parece desatualizado (ou nada) e uma receita.

3. **Junte.** Todo arquivo de funcionalidade tem um resumo devolvido. Junte as receitas que se sobrepõem no menor número de estados do app que der. Confira por amostra o que foi apontado como desatualizado. Não prove de novo o que está limpo. Olhe as mudanças recentes do repositório à procura de funcionalidades que faltam no mapa. Só diga que uma falta com um caminho concreto no código.

4. **Passe ao vivo.** Este passo é obrigatório mesmo quando o código parece limpo. Quem controla o app é você, e não os subagentes. Siga o modelo de inicialização da própria skill de verificação: uma instância de vida longa, controlada em série, para servidores e interfaces, ou uma sessão isolada nova a cada execução, para CLIs de vida curta. Quem decide é a seção **Launch** da skill, não esta. Exercite cada funcionalidade pelo menos uma vez. Mantenha três regras durante toda a passada, seja qual for a falha:
   - Nunca controle uma instância que você não checou desde a última vez que ela fez algo inesperado. Rode a checagem de saúde antes da primeira execução, em cada sessão nova e de novo depois de qualquer execução que falhou. Quando a checagem não enxerga a falha, como uma tela travada em um processo saudável, volte a um estado conhecido ou reinicie.
   - A evidência capturada sobrevive a toda limpeza. Confira no local indicado, sem presumir.
   - Nada que uma execução iniciou continua vivo depois de deixar de ser útil. Limpe o que uma tentativa falha deixou, com a sessão travada, encerrada ou compartilhada. Em uma instância compartilhada, limpe o resíduo e não a instância.

   Uma checagem de saúde que falha porque a skill ficou desatualizada é um texto desatualizado. Corrija dentro do que você pode editar e tente mais uma vez, reiniciando só o que a correção invalidou. Só depois disso dê a passada como bloqueada.

   Uma funcionalidade que você não consegue alcançar só conta como verificada e inalcançável com o pré-requisito concreto (autenticação, permissão, sistema operacional, estado externo) e o caminho que você tentou. Se o mapa não cita esse pré-requisito, o mapa está desatualizado.

   Toda correção de aparato que sair da triagem roda de novo ao vivo antes de entrar. O encerramento final acontece depois da última execução, incluindo essas repetições. Nada sobrevive à passada, exceto a evidência.

5. **Faça a triagem.** Uma descrição errada ou ausente do ponto de vista do usuário é texto desatualizado: corrija. Um comportamento que funciona e o aparato não consegue controlar é uma lacuna do aparato: corrija, com os scripts executáveis e o jeito de chamar cada um escrito no corpo da skill. Um comportamento do app que está quebrado de verdade é uma falha do produto: anote para o usuário e deixe fora das correções.

6. **Entregue ou pare.** Se o resultado for alterado, releia cada arquivo que mudou e faça commit das correções provadas na branch de trabalho, nunca na principal. Push e PR esperam o pedido do usuário. Se for limpo ou bloqueado, não há commit: relate o resultado e a cobertura com honestidade.

Guarde notas curtas da passada em uma pasta de rascunho: as funcionalidades cobertas, os pré-requisitos das inalcançáveis, o que estava desatualizado e o resultado. Não faça commit dessas notas.

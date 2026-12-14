---
name: maintain-verification-skill
description: "Passada periódica que mantém honestos a skill de verificação e o mapa de funcionalidades de um projeto: leitores de código-fonte em paralelo, um por funcionalidade, uma sessão ao vivo que conduz toda funcionalidade, e no máximo um PR de correções provadas. Use com /maintain-verification-skill ou 'audite a skill de verificação'."
disable-model-invocation: true
---

# Maintain a verification skill

Um mapa de funcionalidades começa a ficar errado no momento em que o app muda. Esta skill é o ciclo de manutenção de uma skill gerada por `/create-verification-skill` (ou de qualquer skill de verificação local do projeto que tenha um mapa de funcionalidades). A unidade de rigor é a funcionalidade, não cada frase. Cubra todo arquivo de funcionalidade a partir do código-fonte e exercite toda funcionalidade ao vivo. Você não precisa levar cada marcador ao terminal.

## Resultados

Escolha um, e diga qual:

- **clean**: toda funcionalidade teve cobertura de código-fonte e ao vivo, e não há nada que valha entregar. Sem branch, sem PR.
- **changed**: um PR entrega correções provadas de documentação, de aparato ou de mapa.
- **blocked**: não deu para terminar a cobertura, ou não deu para entregar com segurança uma correção provada. Diga exatamente o que bloqueou.

## Escopo de edição

Edite só o diretório da própria skill de verificação (o SKILL.md dela, features/ e os scripts de aparato que são dela). Nunca edite código de produto durante uma execução. Quando o mapa descreve um comportamento que o app não tem mais, isso é uma de duas coisas. Ou é deriva de documentação, e você conserta o mapa. Ou é uma regressão de produto, e você relata a regressão. Não esconda a regressão mudando a documentação.

## Passada

0. **Localize o alvo.** Encontre a skill de verificação que você vai manter. É a skill local do projeto cujo corpo tem seções de iniciar e de conduzir e um mapa de funcionalidades (normalmente `.claude/skills/verify-*/`). Se houver vários candidatos, pergunte qual. Se não houver nenhum, pare e indique `/create-verification-skill`. Não invente um alvo.

1. **Higiene do índice.** Leia o README do mapa de funcionalidades e liste os arquivos irmãos dele. Conserte entradas faltando, sobrando, duplicadas ou mortas. Faça isso de um jeito leve, sem gerar inventário.

2. **Onda de código-fonte.** Use um subagente só de leitura para cada arquivo de funcionalidade, e inicie todos ao mesmo tempo. Cada subagente explica "como funciona esta funcionalidade voltada ao usuário?" a partir do código-fonte. Ele aponta, com citações, onde a documentação provavelmente derivou. Ele devolve uma receita curta de verificação ao vivo. Os subagentes filhos nunca conduzem o app e nunca editam arquivos. Forma do retorno: resumo da funcionalidade / pontos de entrada no código-fonte / deriva provável ou nenhuma / uma receita.

3. **Reconcilie.** Confirme que todo arquivo de funcionalidade tem um resumo devolvido. Junte as receitas que se sobrepõem no menor número prático de estados do app. Confira por amostragem a deriva citada. Não prove de novo as afirmações limpas. Olhe as mudanças recentes atrás de superfícies voltadas ao usuário que faltam no mapa. Só diga que uma superfície falta no mapa quando você tiver um caminho concreto no código-fonte.

4. **Passada ao vivo.** Ela é obrigatória mesmo quando o código-fonte parece limpo. O coordenador é dono de toda a condução. Siga o modelo de inicialização da própria skill de verificação: para servidores e UIs, uma instância de vida longa conduzida em série; para CLIs de vida curta, uma sessão nova e isolada por condução. Quem decide isso é a seção Launch da skill, não esta. Exercite toda funcionalidade pelo menos uma vez. Mantenha três invariantes durante a passada inteira, qualquer que seja a falha. (1) Nunca conduza uma instância cuja saúde você não checou desde a última vez em que ela fez algo surpreendente. Rode o doctor antes da primeira condução. Rode o doctor em cada sessão nova, onde as sessões são a unidade. Rode o doctor de novo depois de qualquer condução que falhou. Onde o doctor não enxerga a falha (um estado de UI travado em um processo saudável), volte a um estado conhecido ou reinicie. Não siga em frente torcendo para dar certo. (2) A evidência capturada até aqui sobrevive a toda limpeza. Cheque isso no local nomeado, não presuma. (3) Nada que uma condução iniciou vive além da utilidade dela. Limpe o resíduo de iterações que falharam, esteja a sessão travada, encerrada ou compartilhada. Para uma instância compartilhada, limpe o resíduo, não a instância. Uma falha do doctor causada por deriva da skill é deriva. Conserte essa deriva dentro do escopo de edição e tente de novo uma vez, reiniciando o que o conserto invalidou e nada mais. Só depois disso chame a passada de `blocked`. Uma funcionalidade que não pode ser alcançada só é `verified-unreachable` se você tiver o pré-requisito concreto (autenticação, direito de acesso, sistema operacional, estado externo) e a rota que você tentou. Se o mapa omite esse pré-requisito, isso é deriva. Todo conserto de aparato que vier da triagem é conduzido de novo ao vivo antes de ser entregue. O encerramento final acontece depois da última condução da execução, incluindo essas novas provas. Assim nada vive além da execução (a evidência fica, conforme a skill).

5. **Triagem.** Se a descrição do ponto de vista do usuário está errada ou faltando, é deriva de documentação. Conserte. Se o comportamento funciona mas o aparato não consegue conduzir esse comportamento, é lacuna de aparato. Conserte. Um conserto de aparato segue a mesma regra de helpers da geração (scripts executáveis, forma de chamar documentada no corpo da skill). Se o comportamento do app está quebrado de verdade, é lacuna de produto. Registre a lacuna para o usuário e deixe a lacuna fora deste PR.

6. **Entregue ou pare.** Para changed: um PR de correções provadas, se o usuário pediu o PR. Sem pedido, deixe as correções na árvore de trabalho e diga o que ficou pronto. Antes de abrir o PR ou de relatar, releia todo arquivo alterado. Para clean ou blocked: sem PR. Relate o resultado e a cobertura com honestidade.

Mantenha notas curtas da execução (funcionalidades cobertas, pré-requisitos inalcançáveis, deriva confirmada, resultado) em um local de rascunho. Não faça commit dessas notas.

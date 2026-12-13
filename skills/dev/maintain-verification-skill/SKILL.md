---
name: maintain-verification-skill
description: "Passada periódica que mantém honestos a skill de verificação e o mapa de funcionalidades de um projeto: leitores de código-fonte em paralelo por funcionalidade, uma sessão ao vivo conduzindo toda funcionalidade, no máximo um PR de correções provadas. Use com /maintain-verification-skill ou \"audite a skill de verificação\"."
disable-model-invocation: true
---

# Maintain a verification skill

Um mapa de funcionalidades apodrece no momento em que o app muda. Esta skill é o ciclo de manutenção de uma skill gerada por `/create-verification-skill` (ou de qualquer skill de verificação local do projeto com um mapa de funcionalidades). A unidade de rigor é a funcionalidade, não cada frase: cubra todo arquivo de funcionalidade a partir do código-fonte e exercite toda funcionalidade ao vivo, sem levar cada marcador ao terminal.

## Resultados

Escolha um, e diga qual:

- **clean**: toda funcionalidade teve cobertura de código-fonte e ao vivo; nada que valha entregar. Sem branch, sem PR.
- **changed**: um PR entrega correções provadas de documentação, de aparato ou de mapa.
- **blocked**: a cobertura não pôde terminar ou uma correção provada não pôde ser entregue com segurança. Diga exatamente o que bloqueou.

## Escopo de edição

Edite só o diretório da própria skill de verificação (o SKILL.md dela, features/ e os scripts de aparato que são dela). Nunca edite código de produto durante uma execução: um comportamento que o mapa descreve e que o app não tem mais é ou deriva de documentação (conserte o mapa) ou uma regressão de produto (relate-a, não a encubra na documentação).

## Passada

0. **Localize o alvo.** Encontre a skill de verificação a manter: a skill local do projeto cujo corpo tem seções de iniciar e de conduzir e um mapa de funcionalidades (normalmente `.claude/skills/verify-*/`). Vários candidatos → pergunte qual; nenhum → pare e aponte `/create-verification-skill` em vez de inventar um alvo.

1. **Higiene do índice.** Leia o README do mapa de funcionalidades e liste os arquivos irmãos dele. Conserte entradas faltando, sobrando, duplicadas ou mortas. Leve; sem inventário gerado.

2. **Onda de código-fonte.** Um subagente só de leitura por arquivo de funcionalidade, iniciados ao mesmo tempo. Cada um explica "como funciona esta funcionalidade voltada ao usuário?" a partir do código-fonte, sinaliza a deriva provável de documentação com citações e devolve uma receita concisa de verificação ao vivo. Os filhos nunca conduzem o app e nunca editam arquivos. Forma do retorno: resumo da funcionalidade / pontos de entrada no código-fonte / deriva provável ou nenhuma / uma receita.

3. **Reconcilie.** Todo arquivo de funcionalidade tem um resumo devolvido. Junte as receitas sobrepostas no menor número prático de estados do app. Confira por amostragem a deriva citada; não prove de novo as afirmações limpas. Varra as mudanças recentes atrás de superfícies voltadas ao usuário que faltam no mapa; exija um caminho concreto no código-fonte antes de chamar uma de faltante.

4. **Passada ao vivo.** Obrigatória mesmo quando o código-fonte parece limpo. O coordenador é dono de toda a condução; siga o modelo de inicialização da própria skill de verificação: uma instância de vida longa conduzida em série para servidores e UIs, ou uma sessão nova e isolada por condução para CLIs de vida curta (quem decide é a seção Launch da skill, não esta). Exercite toda funcionalidade pelo menos uma vez, e mantenha três invariantes durante a passada inteira, qualquer que seja a falha: (1) nunca conduza uma instância cuja saúde você não checou desde a última vez em que ela fez algo surpreendente: doctor antes da primeira condução, doctor em cada sessão nova onde as sessões são a unidade, doctor de novo depois de qualquer condução que falhou, e onde o doctor não enxerga a falha (um estado de UI travado em um processo saudável), volte a um estado conhecido ou reinicie em vez de torcer; (2) a evidência capturada até aqui sobrevive a toda limpeza, checada no local nomeado, não presumida; (3) nada que uma condução iniciou vive além da utilidade dela: o resíduo de iterações que falharam é limpo esteja a sessão travada, encerrada ou compartilhada (para uma instância compartilhada, limpe o resíduo, não a instância). Uma falha do doctor causada por deriva da skill é deriva: conserte-a dentro do escopo de edição e tente de novo uma vez, reiniciando o que o conserto invalidou e nada mais, antes de chamar a passada de `blocked`. Uma funcionalidade que não pode ser alcançada só é `verified-unreachable` com o pré-requisito concreto (autenticação, direito de acesso, sistema operacional, estado externo) e a rota tentada; se o mapa omite esse pré-requisito, isso é deriva. Todo conserto de aparato vindo da triagem é conduzido de novo ao vivo antes de ser entregue. O encerramento final acontece depois da última condução da execução, incluindo essas novas provas, para que nada viva além da execução (a evidência fica, conforme a skill).

5. **Triagem.** Descrição do ponto de vista do usuário errada ou faltando → deriva de documentação, conserte. Comportamento que funciona mas que o aparato não consegue conduzir → lacuna de aparato, conserte; um conserto de aparato segue a mesma regra de helpers da geração (scripts executáveis, forma de chamar documentada no corpo da skill). Comportamento do app que está de fato quebrado → lacuna de produto; registre-a para o usuário, mantenha-a fora deste PR.

6. **Entregue ou pare.** Para changed: um PR de correções provadas; releia antes todo arquivo alterado. Para clean ou blocked: sem PR, relate o resultado e a cobertura com honestidade.

Mantenha notas concisas da execução (funcionalidades cobertas, pré-requisitos inalcançáveis, deriva confirmada, resultado) em um local de rascunho; não faça commit delas.

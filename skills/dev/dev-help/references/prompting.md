# Redija o prompt

Um prompt declara a intenção e a checagem de pronto. O playbook fornece os passos; então algumas frases simples valem mais que uma especificação.

## Ponha

- O objetivo. Diga o que está errado ou o que o usuário quer.
- A checagem de pronto. Ela pode passar ou falhar. "Deixe melhor" e uma duração não são checagens.
- A prova a mostrar. Peça a saída real do comando, um vídeo do fluxo, o valor armazenado ou um número de antes e depois.
- O que o usuário já sabe. Um sintoma, um passo de reprodução, um log ou um link poupam uma busca ao agente.
- As restrições reais. "reproduza primeiro", "não mude nenhum código ainda", "zero mudança de comportamento" e "deixe eu revisar antes de prosseguir" mudam, cada uma, o que o agente faz.

## Deixe de fora

- O como. Diga o que alcançar, e deixe ao agente espaço para achar um jeito melhor.
- Uma lista de skills ou de passos. Uma ordem escrita à mão derruba ou reordena passos que o playbook mantém. Nomeie uma skill só para sobrepor uma escolha.
- A teoria do usuário sobre a causa, até o agente reformular o problema. Um palpite declarado estreita a busca.

## Carregue o contexto primeiro

- Para um relato ruidoso, peça ao agente que reformule o problema de fundo com as próprias palavras e em português simples antes de fazer qualquer outra coisa. Uma leitura errada aparece antes de existir código.
- Em uma conversa nova, use `/lugom:recall` no trabalho anterior sobre o assunto. As conversas antigas guardam um contexto que o agente novo não tem.
- Antes de uma mudança em código desconhecido, peça a `/lugom:how` a mecânica e a `/lugom:why` as razões. Um agente sem um modelo rastreado corrige o sintoma no primeiro ponto plausível.
- Peça a `/lugom:teach` que defenda uma escolha, como em "me convença de que corrige a causa e não o sintoma". Uma defesa é mais fácil de conferir que um resumo.

## Design antes do plano

- Nunca aceite o primeiro design. Peça protótipos de algumas opções, com capturas de tela ou vídeos para UI, e escolha pela evidência.
- Deixe os protótipos responderem às perguntas em aberto. Não revise um plano abstrato de forma adversarial, porque os revisores inventam riscos que nunca acontecem.
- Para um pacote ou uma API compartilhada, peça primeiro o README ou um tutorial, depois volte ao código. O documento vira o alvo contra o qual o agente se confere.
- Peça o plano só depois que o design estiver resolvido. Cada passo do plano termina em uma checagem.

## Continue com mensagens curtas

- "faça", "continue" e "siga até terminar" são prompts inteiros quando a conversa já guarda a tarefa.
- Comece com "tarefa nova" quando o assunto mudar. Do contrário, a skill trata a mensagem como o próximo passo.

## Antes de se afastar

- Diga "vou dormir" ou "vou me afastar" para o agente parar de perguntar.
- Escreva o pronto como checagens que toda iteração consegue rodar, e dê esse predicado ao `/loop`.
- Peça um worktree novo a partir de uma base nomeada.
- Responda de antemão ao que faria o agente parar, como "não me pergunte antes de fazer commit".
- Peça um log de decisões para auditar depois.
- Dê uma saída: "se você estiver realmente travado depois de algumas horas, pare e escreva por quê".

## Corrija o rumo em uma linha

- Reafirme o objetivo: "eu disse que o objetivo é reproduzir. ainda não pedi uma correção."
- Nomeie o princípio: "aplique prove it works. mostre a saída real, não o log do build."
- O nome de um princípio funciona porque o agente já leu a regra. A resposta dele nomeia a decisão que a regra mudou.

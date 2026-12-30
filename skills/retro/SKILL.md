---
name: retro
description: "Revê a sessão e propõe ajustes nas skills do plugin a partir do que deu errado. Use com /lugom:retro, no fim de uma sessão de trabalho."
disable-model-invocation: true
compatibility: "Só para o Claude Code."
---

# Retro

Releia esta conversa e ache o que as skills do plugin deveriam ter evitado. A entrega é uma lista de propostas no chat. Você não edita nenhuma skill: o usuário leva a lista para a sessão do repositório do plugin.

## O que procurar

- Uma correção que o usuário fez no seu trabalho ou no de um subagente.
- Uma regra de skill, playbook ou agente que foi ignorada ou entendida errado.
- Uma pergunta ao usuário que dava para decidir sozinho, ou uma decisão tomada que era dele.
- Um passo em que você ou um subagente travou, voltou atrás ou refez o trabalho.
- Um trabalho manual que se repetiu.
- Uma instrução que atrapalhou ou que ninguém usou.
- Tempo perdido em teste travado, comando lento repetido ou espera parada.

Fique com o que tem evidência na conversa. Um problema que apareceu uma vez e não custou nada fica de fora.

## Os subagentes

O relatório de um subagente conta o que ele percebeu. O que ele fez está na transcrição dele. Se a sessão teve subagentes, rode `scripts/subagents.mjs`, da pasta desta skill. Ele imprime uma linha por agente, do mais caro ao mais barato, com uma marca em quem quebrou uma regra que dá para contar. Depois da tabela, ele mostra quanto do tempo foi para o modelo, os testes, o build e a espera, os comandos que mais demoraram e a linha "O que atrapalhou" dos workers.

Abra as transcrições destes agentes, no caminho que o script imprime no fim:

- os três mais caros;
- os que têm marca;
- os que relataram `ISSUES` ou `BLOCKED`, e os que relataram mais de uma vez;
- os que escreveram a fatia em que a revisão provou mais achados.

Mande um subagente de leitura para cada transcrição, todos na mesma mensagem. O briefing traz o caminho do arquivo e três perguntas: onde o agente travou ou refez trabalho, que regra do agente ou do briefing ele não seguiu, e o que no briefing faltou ou confundiu. A resposta cita o trecho da transcrição. A marca do script é um indício: só vira achado depois de confirmada na transcrição.

Leia também as linhas "O que atrapalhou" que o script imprime. Um motivo que se repete em mais de um relatório é um achado.

## Para onde vai cada achado

Para cada achado, escolha o primeiro destino que resolve:

1. **Estrutura.** Um script, uma checagem no validador ou um campo de frontmatter que torna o erro impossível (o princípio **encode-lessons-in-structure**).
2. **Texto.** Uma frase nova, trocada ou apagada em uma skill, um playbook ou um agente. Diga o arquivo e a frase.
3. **Nada.** O erro foi do momento e uma regra a mais só pesaria. Diga isso em uma linha.

Prefira trocar ou apagar uma frase a acrescentar outra.

## A lista

Uma entrada por achado, da mais cara para a mais barata:

- **Onde:** a skill, o playbook ou o agente.
- **O que aconteceu:** uma ou duas frases, com o trecho da conversa que mostra.
- **Proposta:** a mudança exata, e se é estrutura ou texto.

O repositório do plugin é público. Descreva o que aconteceu sem o nome do projeto, de pessoas, de clientes nem caminhos da máquina.

Se a causa está no projeto e não na skill, como um arquivo de teste lento, ponha o achado em uma lista à parte, "Ajustes no projeto", com os segundos que o script mostrou. Essa lista fica no projeto e não vai para o repositório do plugin.

Feche com o que funcionou bem e deve ficar como está, em até três linhas. Se nada merecer mudança, diga isso.

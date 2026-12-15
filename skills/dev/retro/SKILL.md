---
name: retro
description: "Revê a sessão e propõe ajustes nas skills do plugin a partir do que deu errado. Use com /lugom:retro, no fim de uma sessão de trabalho."
disable-model-invocation: true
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

Fique com o que tem evidência na conversa. Um problema que apareceu uma vez e não custou nada fica de fora.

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

Feche com o que funcionou bem e deve ficar como está, em até três linhas. Se nada merecer mudança, diga isso.

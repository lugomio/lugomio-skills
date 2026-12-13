---
name: correct
description: "Encontre os erros que os agentes vivem repetindo neste repositório e torne cada um impossível. Tente arquitetura primeiro, depois tipos, depois um lint cujo erro nomeia a correção, depois um teste, e escreva documentação por último. Prove que cada checagem falha em um erro real do passado. Repita isto cada vez que o operador corrigir você. Use com /correct."
disable-model-invocation: true
---

# Correct

O operador vive corrigindo agentes neste repositório pelos mesmos erros. Mude o repositório para que o próximo agente não consiga cometê-los.

Presuma que todo contribuidor é um agente que vê só os arquivos que abriu, copia o exemplo mais próximo e toma o caminho mais curto que compila. Projete o repositório para que uma mudança que parece certa a partir de um arquivo esteja certa para o repositório inteiro.

## Encontre as classes de erro

Primeiro, leia os commits recentes, as reversões, os comentários de revisão, os arquivos de instruções de agentes e os comentários que explicam gambiarras. Agrupe os erros em classes. Uma classe conta a partir de duas ocorrências.

## Corrija cada classe no nível mais alto que funcionar

1. **Elimine-a com arquitetura.** Dê a cada pedaço de estado um dono e a cada tarefa um único jeito suportado. Esconda o interior, para que o import errado falhe. Troque listas sincronizadas à mão por uma única fonte de verdade. Apague os jeitos antigos e o código morto que um agente copiaria.
2. **Imponha-a com tipos, para que o estado ruim não possa ser escrito.** Se o código ruim ainda compila, adicione um lint ou uma checagem de CI cujo erro nomeia o arquivo, o tipo ou a função a usar no lugar. Se o padrão já for comum, falhe só quando uma mudança adicionar mais.
3. **Teste o comportamento.** Conserte ou apague todo teste que ainda passa quando o comportamento que ele checa quebra, ou que falha quando só o interior muda.
4. **Escreva documentação ou regras de agente por último, só para decisões de julgamento.** Nada falha quando um agente as ignora.

## Corrija e prove

Depois corrija agora as classes mais frequentes, um commit para cada. Prove que cada checagem nova falha em um erro real do passado. Rode o mesmo comando localmente e no CI. As exceções vão na linha infratora, com uma razão, uma data de validade e a aprovação de um humano.

## Mantenha a tabela de regras

Por último, mantenha no arquivo de instruções de agentes uma tabela que pareia cada regra com o que a impõe. Quando o operador corrigir você, corrija o erro e adicione a regra. Se a regra já estava lá e nada a impõe, isso é uma repetição; então corrija no nível mais alto, na mesma mudança. Retire uma regra quando o erro dela não puder mais acontecer.

**Resposta:** cada classe com a evidência dela, o nível que você escolheu e por que um nível mais alto não funcionou.

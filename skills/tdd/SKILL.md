---
name: tdd
description: "Escreve o teste que falha antes do código: um teste por comportamento decidido, sempre leve e pela interface pública. Use ao implementar lógica nova, corrigir um bug ou começar um refactor. Não use para aparência, código que só liga uma peça a outra ou configuração."
---

# TDD

O objetivo são poucos testes, todos rápidos, cada um preso a um comportamento que alguém decidiu.

## Quando escrever um teste

| Situação | O que fazer |
| - | - |
| Lógica nova: regra, cálculo, estado | Um teste por comportamento decidido |
| Bug | A reprodução que falha vem antes da correção. Teste se for barato, script se não for |
| Refactor | Um teste que fixa o comportamento atual, antes de mexer |
| Aparência, código que só liga uma peça a outra, configuração | Sem teste. A prova é rodar e guardar evidência |

Os comportamentos vêm da entrevista, do briefing ou do relato do bug. Se o briefing traz a lista, teste só os da lista. Se a lista vier vazia, prove rodando.

## O que todo teste novo cumpre

- **Falha vista.** Você viu o teste falhar pelo motivo certo: antes do código ou, se o teste veio depois, tirando do código a regra que ele cobre. Um teste que passa sem a regra sai ou é reescrito.
- **Leve.** Roda em segundos, sem app nem navegador, no tipo de teste que o projeto já usa naquele trecho. Se o comportamento só dá para testar subindo algo, use um script de reprodução ou diga por que o teste pesado vale o custo.
- **Pela interface pública**, com entrada concreta.
- **O valor esperado vem de fora do código:** um valor conhecido, um exemplo feito à mão, a decisão do usuário.
- **Mock só na fronteira, e fiel** ao que a dependência real devolve.

Se o teste exige montagem grande, mocks frágeis ou estado que só existe em produção, use a checagem executável mais próxima. É melhor não ter teste novo do que ter um teste ruim.

Não enfraqueça uma asserção que já existe, a menos que o comportamento esperado tenha mudado de verdade.

## Relato

Diga qual teste você viu falhar e como, e qual execução passa depois.

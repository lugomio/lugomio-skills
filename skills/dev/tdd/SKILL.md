---
name: tdd
description: "Escreve o teste que falha antes do código: um teste por comportamento decidido, sempre leve e pela interface pública. Use ao implementar lógica nova, corrigir um bug ou começar um refactor. Não use para aparência, código que só liga uma peça a outra ou configuração."
---

# TDD

O teste vem antes do código. Ele falha, você escreve o código, ele passa. O objetivo são poucos testes, todos rápidos, cada um preso a um comportamento que alguém decidiu.

## Quando escrever um teste

| Situação | O que fazer |
| - | - |
| Lógica nova: regra, cálculo, estado | Um teste por comportamento decidido, escrito antes do código |
| Bug | A reprodução que falha vem antes da correção. Teste se for barato, script se não for |
| Refactor | Um teste que fixa o comportamento atual, antes de mexer |
| Aparência, código que só liga uma peça a outra, configuração | Sem teste. A prova é rodar e guardar evidência |

Os comportamentos vêm das decisões já tomadas: a entrevista, o briefing ou o relato do bug. Não invente casos além deles e não pergunte de novo o que já foi decidido.

Se o briefing traz a lista de comportamentos que viram testes, teste só esses. Se a lista vier vazia, não escreva teste e prove rodando.

## O ciclo

1. **Escolha um comportamento.** Um só por ciclo.
2. **Escreva o teste que falha.** Ele diz o comportamento pretendido, com uma entrada concreta.
3. **Rode o teste antes de escrever o código.** Confirme que ele falha pelo motivo certo. Se ele passar, ou falhar por outro motivo, conserte o teste primeiro.
4. **Escreva só o código que faz o teste passar.** Não adiante o próximo teste nem funcionalidade que ninguém pediu.
5. **Rode de novo.** O teste passa, e os testes leves dos arquivos que você mudou continuam verdes.
6. **Repita** com o próximo comportamento.

Todo teste novo precisa de uma **falha vista**. O ciclo dá essa falha antes do código. Se um teste nasceu junto com o código ou depois dele, tire do código a regra que o teste cobre, veja o teste falhar e ponha a regra de volta. Na correção de um bug não há essa saída: a reprodução falha antes da correção.

Refatorar não faz parte do ciclo. Com os testes verdes, a limpeza do que você escreveu é da skill `lugom:deslop`, com o código pronto.

## Testes baratos

- **Todo teste novo é leve.** Ele roda em segundos e não sobe app nem navegador. Um teste com banco só é leve nas três condições da skill `lugom:checks`. Se o comportamento só dá para testar subindo algo, o teste é pesado: diga por que ele vale o custo, ou use um script de reprodução no lugar.
- **Use o tipo de teste que o projeto já tem naquele trecho.** Não crie uma estrutura de teste nova ao lado de uma que já existe.
- **Teste pela interface pública.** Use o que quem chama o código consegue ver: retorno, erro, estado que dá para ler de volta, efeito em um sistema externo. Não teste funções internas.
- **O valor esperado vem de fora do código.** Um valor conhecido, um exemplo feito à mão, a decisão do usuário. Um teste que recalcula o resultado do mesmo jeito que o código passa sempre e não prova nada.
- **Mock só na fronteira, e fiel.** O mock devolve o que a dependência real devolveria. Tire esse comportamento de uma resposta gravada, da documentação ou dos tipos da dependência.
- **Teste que não pega nada sai.** Se o teste continua passando sem a regra que ele cobre, apague ou reescreva o teste.

## Quando o teste não compensa

Não force um teste quando ele exige uma montagem grande, mocks frágeis, infraestrutura lenta ou estado que só existe em produção. Use a checagem executável mais próxima: um script direcionado, um comando de reprodução, automação de navegador ou uma asserção sobre log.

É melhor não ter teste novo do que ter um teste ruim.

## Salvaguardas

- Não mude um teste só para ele bater com uma implementação errada.
- Não enfraqueça uma asserção que já existe, a menos que o comportamento esperado tenha mudado de verdade.
- Mantenha o teste focado no comportamento. Não mexa em fixtures que não têm relação com ele.
- Se o bug for intermitente, deixe o teste determinístico onde der e diga qual sinal ele trava.
- Se o bug mostrar uma classe maior de falhas, entregue primeiro o teste do caso que você tem. Diga no relato quais casos vizinhos ficaram sem cobertura.

## Relato

Relate a evidência, não só o resultado:

- qual teste você viu falhar, com qual falha, e se foi antes do código ou tirando a regra;
- qual execução passa depois;
- se não deu para ver a falha, o porquê e qual checagem você usou no lugar.

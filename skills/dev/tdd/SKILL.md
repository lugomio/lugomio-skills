---
name: tdd
description: "Use só quando o usuário pedir explicitamente TDD, um teste que falha ou um teste de regressão, OU quando o bug tiver um alvo de teste local óbvio e barato. Dispense quando o caminho de teste for incerto, caro, pesado em integração ou não pedido."
disable-model-invocation: true
---

# TDD Bug Fix

Ao corrigir um bug com um caminho de teste claro e barato, torne o comportamento quebrado executável antes de mudar o código de produção. O objetivo é um teste de regressão focado, que falha antes da correção e passa depois dela.

Não force um teste quando ele for impraticável. Se o teste disponível exigir montagem ampla de aparato, mocks frágeis, infraestrutura lenta de ponta a ponta, estado que só existe em produção, passos de reprodução vagos ou grande revolvimento de fixtures não relacionadas, dispense o teste novo e use a verificação útil mais próxima.

## Fluxo

1. **Entenda o bug.** Identifique o comportamento pretendido, o comportamento atual, o caminho afetado e a menor reprodução observável.
2. **Escolha a checagem executável mais estreita.** Prefira o teste de unidade, de componente, de integração ou de regressão mais próximo já usado para aquele caminho de código. Se não houver um caminho de teste prático e óbvio, não crie um do zero só para cumprir o fluxo.
3. **Escreva primeiro o teste que falha.** Adicione o menor teste focado que teria pegado o bug. O teste deve codificar o comportamento pretendido, não espelhar a implementação atual.
4. **Rode o teste novo antes de corrigir.** Confirme que ele falha pela razão pretendida. Se ele passar ou falhar por uma razão não relacionada, corrija o teste ou a reprodução antes de editar a implementação.
5. **Corrija o bug.** Faça a menor mudança de produção que satisfaça o comportamento pretendido, preservando os contratos vizinhos.
6. **Rode de novo o teste de regressão.** Confirme que o teste agora passa.

## Se um teste que falha for impraticável

Use no lugar a checagem de regressão executável mais próxima: um script direcionado, um comando de reprodução manual, automação de navegador, comparação de snapshot, asserção sobre log ou uma checagem de integração focada.

Prefira nenhum teste novo a um teste ruim. Um teste ruim é o que testa sobretudo mocks, codifica detalhes da implementação atual, depende de tempo ou de estado global não relacionado, precisa de infraestrutura cara para uma correção pequena, ou seria apagado logo depois de provar a correção.

## Salvaguardas

- Não mude testes só para casar com uma implementação errada.
- Não enfraqueça asserções existentes, a menos que o comportamento esperado tenha de fato mudado e a razão esteja clara.
- Mantenha o teste de regressão focado no bug. Evite revolvimento amplo de fixtures ou expansão de cobertura não relacionada.
- Se o bug for intermitente, torne o teste determinístico onde possível e documente o sinal que está sendo travado.
- Se o bug expuser uma classe mais ampla de falhas, entregue primeiro o caminho de regressão focado, depois considere cobertura adicional dos casos irmãos.

## Resposta final

Relate a evidência, não só o resultado:

- Nomeie o teste ou a checagem executável que falhava antes e a falha que produziu.
- Nomeie a execução de teste que passa depois e qualquer validação vizinha feita.
- Se não foi possível demonstrar a evidência de falha anterior, declare por quê e descreva a checagem de regressão mais próxima usada no lugar.

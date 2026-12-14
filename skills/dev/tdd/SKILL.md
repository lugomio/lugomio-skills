---
name: tdd
description: "Use só quando o usuário pedir explicitamente TDD, um teste que falha ou um teste de regressão, OU quando o bug tiver um alvo de teste local que é óbvio e barato. Não use quando o caminho de teste for incerto, caro, pesado em integração ou não tiver sido pedido."
disable-model-invocation: true
---

# TDD Bug Fix

Quando você for corrigir um bug que tem um caminho de teste claro e barato, transforme o comportamento quebrado em algo executável antes de mudar o código de produção. O objetivo é um teste de regressão focado, que falha antes da correção e passa depois dela.

Não force um teste quando ele for impraticável. Não escreva o teste novo se o teste disponível exigir uma montagem grande de aparato, mocks frágeis, infraestrutura lenta de ponta a ponta, estado que só existe em produção, passos de reprodução vagos ou muita mexida em fixtures que não têm relação com o bug. Nesses casos, use a verificação útil mais próxima.

## Fluxo

1. **Entenda o bug.** Identifique o comportamento pretendido, o comportamento atual, o caminho afetado e a menor reprodução que dá para observar.
2. **Escolha a checagem executável mais estreita.** Prefira o teste de unidade, de componente, de integração ou de regressão mais próximo que já é usado para aquele caminho de código. Se não houver um caminho de teste prático e óbvio, não crie um do zero só para cumprir o fluxo.
3. **Escreva primeiro o teste que falha.** Adicione o menor teste focado que teria pegado o bug. O teste deve codificar o comportamento pretendido, não copiar a implementação atual.
4. **Rode o teste novo antes de corrigir.** Confirme que ele falha pela razão pretendida. Se ele passar, ou se falhar por uma razão que não tem relação com o bug, corrija o teste ou a reprodução antes de editar a implementação.
5. **Corrija o bug.** Faça a menor mudança de produção que satisfaz o comportamento pretendido, sem quebrar os contratos vizinhos.
6. **Rode de novo o teste de regressão.** Confirme que o teste agora passa. Rode também a camada rápida. A suíte pesada não faz parte deste ciclo.

## Se um teste que falha for impraticável

Use no lugar a checagem de regressão executável mais próxima: um script direcionado, um comando de reprodução manual, automação de navegador, comparação de snapshot, asserção sobre log ou uma checagem de integração focada.

É melhor não ter teste novo do que ter um teste ruim. Um teste que só prova o que se vê olhando a tela também não vale o custo. Para aparência, use uma captura de tela como evidência. Um teste é ruim quando testa sobretudo mocks, codifica detalhes da implementação atual, depende de tempo ou de estado global que não tem relação com o bug, precisa de infraestrutura cara para uma correção pequena, ou seria apagado logo depois de provar a correção.

## Salvaguardas

- Não mude testes só para que eles batam com uma implementação errada.
- Não enfraqueça asserções que já existem, a menos que o comportamento esperado tenha mudado de verdade e a razão esteja clara.
- Mantenha o teste de regressão focado no bug. Evite mexer muito em fixtures ou aumentar a cobertura de coisas que não têm relação com o bug.
- Se o bug for intermitente, deixe o teste determinístico onde for possível e documente o sinal que o teste está travando.
- Se o bug mostrar uma classe mais ampla de falhas, entregue primeiro o caminho de regressão focado. Depois considere cobertura adicional para os casos irmãos.

## Resposta final

Relate a evidência, não só o resultado:

- Diga qual teste ou checagem executável falhava antes e qual falha ele produziu.
- Diga qual execução de teste passa depois e qual validação vizinha você fez, se fez alguma.
- Se não deu para demonstrar a falha anterior, diga por quê e descreva a checagem de regressão mais próxima que você usou no lugar.

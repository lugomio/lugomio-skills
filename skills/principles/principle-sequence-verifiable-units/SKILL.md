---
name: principle-sequence-verifiable-units
description: "Aplique a trabalho de vários passos (varreduras, migrações, séries de edições parecidas) e à forma de empilhar commits e PRs. Divida o trabalho em unidades pequenas que terminam, cada uma, em um estado verificável, cheque cada uma antes da seguinte, e ordene a entrega para que a sequência se prove sozinha a um revisor."
disable-model-invocation: true
---

# Sequence work into verifiable units

Ordene o trabalho em unidades pequenas que terminam, cada uma, em um estado que você consegue checar, e não avance até a atual estar verde.

Em uma varredura, migração ou série de edições parecidas, cada unidade é um ciclo fechado: estado sabidamente bom, uma mudança, rodar a checagem, prosseguir. Rode a checagem por unidade mesmo quando uma ferramenta faz as edições.

Entregue na ordem que prova o trabalho: o teste que falha primeiro, depois a correção. A remoção antes da remodelagem. A linha de base antes do tratamento. Cada commit se sustenta sozinho.

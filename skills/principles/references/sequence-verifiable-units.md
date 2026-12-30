# Sequence work into verifiable units

**Quando usar:** em trabalho de vários passos (varreduras, migrações, séries de edições parecidas) e ao decidir como empilhar commits e PRs. Divida o trabalho em unidades pequenas. Cada unidade termina em um estado que dá para verificar. Cheque cada unidade antes de começar a seguinte. Ordene a entrega para que a sequência se prove sozinha a um revisor.

Organize o trabalho em unidades pequenas. Cada unidade termina em um estado que você consegue checar. Não avance enquanto a unidade atual não estiver verde. A checagem de cada unidade são os testes leves, não a suíte inteira.

Em uma varredura, migração ou série de edições parecidas, cada unidade é um ciclo fechado: parta de um estado que você sabe que está bom, faça uma mudança, rode a checagem e siga. Rode a checagem a cada unidade, mesmo quando é uma ferramenta que faz as edições.

Entregue na ordem que prova o trabalho. Primeiro o teste que falha, depois a correção. A remoção antes da remodelagem. A linha de base antes do tratamento. Cada commit se sustenta sozinho.

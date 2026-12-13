---
name: principle-model-the-domain
description: "Aplique ao escrever lógica com estado, ou quando o código se ramifica muito ou repete uma suposição de forma em vários arquivos."
disable-model-invocation: true
---

# Model the Domain

Codifique o domínio em uma estrutura de dados em vez de espalhá-lo por condicionais. A estrutura certa torna os estados inválidos irrepresentáveis e apaga ramificações.

Recorra a uma máquina de estados em vez de booleanos ou checagens de fase espalhados, a um modelo tipado em vez de parâmetros soltos, a um mapa, registro ou união discriminada em vez de ramificações espalhadas por arquivos, a um reducer em vez de mutações avulsas, e a um índice, fila ou coleção normalizada onde o padrão de acesso pedir.

Não force. Mantenha o código sem graça quando a forma é clara, local e com pouca chance de crescer, e desconfie de uma abstração que adiciona indireção sem remover ramificações ou estados inválidos.

O sinal de que você pulou isto: uma funcionalidade que aumenta uma cadeia de if/else em mais um ramo, ou um segundo booleano que precisa ficar em sincronia com o primeiro.

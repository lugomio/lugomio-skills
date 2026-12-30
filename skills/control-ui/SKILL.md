---
name: control-ui
description: "Monta ou adapta um aparato local de navegador/CDP para controlar e inspecionar uma UI web, de IDE ou de Electron. Use para verificar a UI localmente, tirar capturas de tela e snapshots de acessibilidade, fazer profiles de desempenho, comparar o visual ou reproduzir bugs de UI."
---

# Control UI

Verifique a UI no app rodando, do jeito que um usuário usa, com evidência.

Use primeiro o aparato que o repositório já tem: testes de ponta a ponta, Storybook, scripts de navegador ou de inicialização. Se não tiver, monte uma sonda temporária, fora do projeto, com a ferramenta de navegador que o ambiente já oferece. Se o ambiente só libera o navegador dele a pedido do usuário, e o usuário não pediu, a sonda é um script que controla um navegador já instalado na máquina. Não adicione dependência ao projeto só para isso.

- **Página certa.** Com várias janelas ou abas, escolha pelo marcador estável do app, como a raiz dele, e não pela ordem. Se nenhuma bater, liste os títulos e as URLs. Não tente adivinhar.
- **Alvo certo.** Use papel de acessibilidade, rótulo ou atributo `data-*`. Coordenada só em último caso, com uma captura feita logo antes. Depois de uma navegação ou de uma mudança na estrutura, procure o elemento de novo.
- **Tela que você não conhece.** Uma ação por vez, com captura ou snapshot antes e depois. Quando o caminho já é conhecido, escreva o caminho inteiro em um script e rode de uma vez. Cada passo do script confere algo que só existe na tela certa, e o script falha quando isso não aparece. Um script que só procura erros passa com a tela em branco.
- **Prova.** Confira o estado que resultou da ação, não só a mensagem na tela. Olhe também o console e a rede. Se o usuário pediu prova, guarde o antes e o depois.
- **Electron ou Chromium já aberto.** Ligue a porta de debug remoto e conecte por CDP. Use CDP bruto só para o que a ferramenta de navegador não faz: profile de CPU, trace, memória, limite de rede.
- **Dados.** Use dados de teste locais e descartáveis. Só guarde captura ou snapshot de memória com dados sensíveis se o usuário concordar.
- **Fim.** Encerre os servidores e as sessões que você iniciou e apague os perfis temporários.

---
name: control-ui
description: "Monte ou adapte um aparato local de navegador/CDP para controlar e inspecionar uma UI web, de IDE ou de Electron. Use para verificar a UI localmente, tirar capturas de tela e snapshots de acessibilidade, fazer profiles de desempenho, comparar o visual ou reproduzir bugs de UI."
---

# Control UI

Use automação local de navegador para verificar o comportamento da UI com evidência. Primeiro veja se o repositório já tem um aparato de Playwright, de navegador ou de Electron e use esse. Se não tiver, monte um aparato local temporário em volta do servidor de desenvolvimento do app ou da porta de debug do Chromium.

## Para que serve

- Reproduzir bugs de UI que dependem de foco real do navegador, entrada de teclado, rolagem, redimensionamento ou renderização.
- Verificar mudanças visuais ou de acessibilidade com capturas de tela e snapshots.
- Checar como o app web, de IDE ou de Electron se comporta localmente antes de entregar.
- Capturar logs de console, logs de rede, profiles de CPU, traces ou snapshots de heap.
- Criar evidência de antes e depois para `verify-this`.

## Padrão de montagem

1. Inicie o app localmente com o comando de desenvolvimento que está documentado no repositório.
2. Procure os aparatos locais que já existem: testes de Playwright, specs de Cypress, Storybook, scripts de navegador, scripts de inicialização do Electron ou ferramentas de snapshot.
3. Se for um app web, conecte na URL local com as ferramentas de navegador que já existem.
4. Se for Electron/Chromium, ligue uma porta de debug remoto quando o app tiver suporte.
5. Escolha a página certa por marcadores estáveis do app, não só pela ordem das abas.
6. Prefira papéis de acessibilidade, rótulos e seletores `data-*` estáveis. Deixe coordenadas por último.

## Aparato web genérico

Quando der, use as ferramentas de navegador que já estão instaladas no repositório. Se o repositório já tiver Playwright, uma sonda mínima avulsa fica assim:

```javascript
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://127.0.0.1:<port>");
await page.getByRole("button", { name: /submit/i }).click();
await page.screenshot({ path: "/tmp/ui-harness-after.png", fullPage: true });
await browser.close();
```

Não adicione o Playwright como dependência do projeto só para esta sonda, a não ser que o usuário peça. Prefira as dependências de desenvolvimento que já existem ou ferramentas de navegador externas que já estão disponíveis no ambiente.

## Aparato CDP genérico

Para Electron ou um app Chromium iniciado com `--remote-debugging-port=<port>`, conecte por CDP:

```javascript
import { chromium } from "playwright";

const browser = await chromium.connectOverCDP("http://127.0.0.1:<debug-port>");
const pages = browser.contexts().flatMap((context) => context.pages());
let page;
for (const candidate of pages) {
  if (await candidate.locator("<app-root-selector>").count()) {
    page = candidate;
    break;
  }
}

if (!page) {
  console.log(await Promise.all(pages.map(async (p) => ({
    title: await p.title(),
    url: p.url(),
  }))));
  throw new Error("No matching app page found");
}

await page.screenshot({ path: "/tmp/ui-harness-cdp.png", fullPage: true });
await browser.close();
```

Troque `<app-root-selector>` por um marcador estável do repositório atual, como um nó raiz do app, um landmark ou um atributo `data-*` específico do produto.

## Ciclo de interação

1. Antes de agir, tire um snapshot ou uma captura de tela da página.
2. Escolha um alvo olhando a estrutura mais recente da página.
3. Faça exatamente uma ação estrutural: clicar, digitar, pressionar tecla, arrastar, rolar, navegar ou redimensionar.
4. Tire um snapshot ou uma captura de tela novos.
5. Confira se o estado mudou do jeito que você esperava.
6. Se o usuário pediu prova, salve os artefatos para comparar o antes e o depois.

Este ciclo, uma ação por vez, serve para explorar uma tela que você ainda não conhece. Quando o caminho já é conhecido, escreva o caminho inteiro em um script e rode de uma vez. É mais rápido e gasta menos.

## Capacidades do CDP

Use CDP bruto só quando as APIs de navegador de nível mais alto não derem conta:

- Desempenho: profiles de CPU, traces, paint flashing, medidor de FPS, inspeção de layout shift.
- Memória: snapshots de heap e GC forçado para investigar vazamentos.
- Rede: bloqueio de requisições, limitação de banda, desativação de cache, logs de requisição e resposta.
- Renderização: mudanças de viewport, emulação de esquema de cores, movimento reduzido, checagens de acessibilidade.
- Depuração: streaming do console, captura de exceções, snapshots de DOM.

## Seleção de página

Quando várias janelas ou abas do app usam a mesma porta de debug:

- Prefira um marcador positivo da superfície que você está testando, como um seletor da raiz do app.
- Quando precisar, use um marcador negativo para não cair na superfície errada.
- Se nenhuma página bater, liste os títulos e as URLs das páginas disponíveis. Não tente adivinhar.

## Salvaguardas

- Depois de uma navegação ou de uma mudança estrutural, não confie em referências de elemento antigas.
- Evite cliques por coordenada, a não ser que você tenha tirado uma captura de tela nova logo antes do clique.
- Use dados de teste locais e descartáveis.
- Não guarde capturas de tela nem snapshots de heap de workspaces com dados sensíveis, a não ser que o usuário concorde de forma explícita.
- Não escreva no código seletores, portas ou caminhos de script fixos de outro repositório. Descubra os marcadores locais do app no repositório atual.
- Ao terminar, encerre servidores de desenvolvimento e sessões de debug e apague os perfis temporários.

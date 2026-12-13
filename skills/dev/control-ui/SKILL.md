---
name: control-ui
description: Monte ou adapte um aparato local de navegador/CDP para conduzir e inspecionar uma UI web, de IDE ou de Electron. Use para verificação local de UI, capturas de tela, snapshots de acessibilidade, profiles de desempenho, comparações visuais ou reprodução de bugs de UI.
---

# Control UI

Use automação local de navegador para verificar o comportamento da UI com evidência. Primeiro reaproveite o aparato de Playwright, de navegador ou de Electron do próprio repositório, se existir; do contrário, monte um aparato local temporário em volta do servidor de desenvolvimento do app ou da porta de debug do Chromium.

## Para que serve

- Reproduzir bugs de UI que dependem de foco real do navegador, entrada de teclado, rolagem, redimensionamento ou renderização.
- Verificar mudanças visuais ou de acessibilidade com capturas de tela e snapshots.
- Checar o comportamento local de web, IDE ou Electron antes de entregar.
- Capturar logs de console, logs de rede, profiles de CPU, traces ou snapshots de heap.
- Criar evidência de antes e depois para `verify-this`.

## Padrão de montagem

1. Inicie o app localmente com o comando de desenvolvimento documentado no repositório.
2. Descubra os aparatos locais existentes: testes de Playwright, specs de Cypress, Storybook, scripts de navegador, scripts de inicialização do Electron ou ferramentas de snapshot.
3. Para um app web, conecte-se à URL local com o ferramental de navegador existente.
4. Para Electron/Chromium, habilite uma porta de debug remoto quando houver suporte.
5. Selecione a página certa por marcadores estáveis do app, não só pela ordem das abas.
6. Prefira papéis de acessibilidade, rótulos e seletores `data-*` estáveis a coordenadas.

## Aparato web genérico

Use o ferramental de navegador instalado no repositório quando possível. Se o repositório já tiver Playwright, uma sonda mínima avulsa é assim:

```javascript
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://127.0.0.1:<port>");
await page.getByRole("button", { name: /submit/i }).click();
await page.screenshot({ path: "/tmp/ui-harness-after.png", fullPage: true });
await browser.close();
```

Não adicione o Playwright como dependência do projeto só para esta sonda, a menos que o usuário peça. Prefira as dependências de desenvolvimento existentes ou ferramentas de navegador externas já disponíveis no ambiente.

## Aparato CDP genérico

Para Electron ou um app Chromium iniciado com `--remote-debugging-port=<port>`, conecte-se por CDP:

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

1. Capture um snapshot ou uma captura de tela da página antes de agir.
2. Escolha um alvo a partir da estrutura mais recente da página.
3. Faça exatamente uma ação estrutural: clicar, digitar, pressionar tecla, arrastar, rolar, navegar ou redimensionar.
4. Capture um snapshot ou uma captura de tela novos.
5. Verifique a mudança de estado esperada.
6. Salve os artefatos para comparações de antes e depois quando o usuário tiver pedido prova.

## Capacidades do CDP

Use CDP bruto só quando as APIs de navegador de nível mais alto não bastarem:

- Desempenho: profiles de CPU, traces, paint flashing, medidor de FPS, inspeção de layout shift.
- Memória: snapshots de heap e GC forçado para investigações de vazamento.
- Rede: bloqueio de requisições, limitação de banda, desativação de cache, logs de requisição e resposta.
- Renderização: mudanças de viewport, emulação de esquema de cores, movimento reduzido, checagens de acessibilidade.
- Depuração: streaming do console, captura de exceções, snapshots de DOM.

## Seleção de página

Quando várias janelas ou abas do app compartilham uma porta de debug:

- Prefira um marcador positivo da superfície sob teste, como um seletor da raiz do app.
- Use um marcador negativo para evitar a superfície errada quando necessário.
- Se nenhuma página casar, liste os títulos e as URLs das páginas disponíveis em vez de adivinhar.

## Salvaguardas

- Não confie em referências de elemento obsoletas depois de navegação ou de mudanças estruturais.
- Evite cliques por coordenada, a menos que uma captura de tela nova tenha sido tirada imediatamente antes do clique.
- Mantenha os dados de teste locais e descartáveis.
- Não guarde capturas de tela nem snapshots de heap de workspaces com dados sensíveis, a menos que o usuário concorde explicitamente.
- Não fixe no código seletores, portas ou caminhos de script de outro repositório. Descubra os marcadores locais do app no repositório atual.
- Limpe servidores de desenvolvimento, sessões de debug e perfis temporários ao terminar.

# Laziness Protocol

**Quando usar:** ao refatorar, ao decidir a ordem de uma adição ou reescrita, ao avaliar o tamanho do diff, ou quando der vontade de adicionar abstrações, camadas ou sinais passados de função em função. Remova primeiro, construa depois, e faça a menor mudança que resolve o problema.

Prefira remover. Ao evoluir um sistema, remova complexidade primeiro. Depois construa sobre a base mais simples. Faça a menor mudança que resolve o problema.

Trate a simplificação como um investimento contínuo. Deixe o design um pouco mais simples e mais capaz do que você encontrou. A superfície dele deve ficar igual ou menor do que era.

- **Remova antes de construir.** Código morto, validadores redundantes e referências órfãs saem antes de a forma nova entrar.
- **Minimize o diff.** Faça a menor mudança que resolve o problema. Menos linhas é melhor do que código repetitivo "elegante".
- **Consolide decisões.** Não repita a mesma escolha em vários lugares. Coloque a escolha atrás de uma única fonte de verdade e passe o resultado adiante como uma flag simples.
- **Corte antes de polir.** Chegue ao mínimo antes de investir em qualidade.
- **Projete para o uso observado**, não para casos de borda que você só imagina. Nada de validadores, parsers ou guardas além do que a especificação exige.
- **Simplifique prompts.** Remova instruções redundantes e modelos em excesso.
- **Apague referências vazias.** Quando uma referência não tem conteúdo novo, apague a referência. Não deixe um arquivo vazio no lugar.

Para a carga de quem lê o código (camadas a rastrear e estado oculto), veja o princípio **minimize-reader-load**.

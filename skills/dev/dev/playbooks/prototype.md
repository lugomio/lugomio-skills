### Prototype

**A decisão de design é responsabilidade sua, o código não. O protótipo é um instrumento descartável. A construção de verdade segue Feature.**

Este é o único playbook em que a "menor mudança" do Laziness Protocol e o critério de verificação se invertem. Velocidade vale mais que polimento, a qualidade do código não importa e não há planejamento. O rigor está em escolher o design certo gastando pouco. Proponha variações que o usuário não pediu. Jogue uma abordagem fora e tente outra.

1. Delimite a decisão que o protótipo existe para tomar: qual layout, qual interação, qual densidade. Para uma bifurcação empírica, a decisão é qual comportamento, tempo ou abordagem. Sem decisão, não há protótipo. Nesse caso, roteie para Feature.
2. Reúna referências quando o espaço de design estiver aberto. Busque trabalhos anteriores, resuma um painel de temas, paletas e layouts e deixe o usuário escolher direções antes de construir. Dispense este passo quando a direção já estiver definida.
3. Construa algo descartável em um diretório de rascunho isolado, separado do código de produção. Para uma decisão visual, use HTML/CSS/JS puro ou a pilha mais leve que renderize a ideia, com dependências por CDN e um servidor de desenvolvimento com hot reload. Para uma decisão de comportamento ou de tempo, use o menor script que exercite a pergunta. Sem framework de produção, sem testes, sem abstrações.
4. Ao comparar alternativas, construa todas atrás de um único seletor (botões ou uma tecla), com cada variante rotulada. Isto é o princípio **exhaust-the-design-space** feita de um jeito barato.
5. Verifique na superfície correspondente. Para uma decisão visual, capture a tela de cada variante pela skill de controle e conduza a interação. Para uma decisão de comportamento ou de tempo, observe aquilo que você está decidindo: registre o tempo, imprima a saída ou assista à renderização. Aqui o teste é a observação, não uma asserção.
6. Apresente as alternativas, os prós e contras e uma recomendação. A saída é a decisão mais o artefato descartável, não código pronto para entrega. Passe a direção escolhida para **Feature** (ou para `architect`, para a forma) fazer a construção de verdade.

**Resposta:** as variantes exploradas, a evidência (capturas de tela para uma decisão visual, a saída ou o tempo observado para uma decisão de comportamento), os prós e contras, a sua recomendação e o caminho do rascunho. Diga com clareza que o protótipo é descartável.

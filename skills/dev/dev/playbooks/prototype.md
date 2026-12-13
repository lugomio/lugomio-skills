### Prototype

**A decisão de design é sua, não o código. O protótipo é um instrumento descartável. A construção de verdade segue Feature.**

O único playbook em que a "menor mudança" do Laziness Protocol e o critério de verificação se invertem. Velocidade acima de polimento, a qualidade do código não importa, sem planejamento. O rigor está em escolher o design certo a baixo custo. Proponha variações que o usuário não pediu, jogue uma abordagem fora e tente outra.

1. Delimite a decisão que o protótipo existe para tomar: qual layout, qual interação, qual densidade, ou, para uma bifurcação empírica, qual comportamento, tempo ou abordagem. Sem decisão, sem protótipo. Roteie para Feature.
2. Reúna referências quando o espaço de design estiver aberto. Busque trabalhos anteriores, resuma um painel de temas, paletas e layouts, deixe o usuário escolher direções antes de construir. Dispense quando a direção já estiver definida.
3. Construa algo descartável em um diretório de rascunho isolado, separado do código de produção. Para uma decisão visual, HTML/CSS/JS puro ou a pilha mais leve que renderize a ideia, dependências por CDN, um servidor de desenvolvimento com hot reload. Para uma decisão de comportamento ou de tempo, o menor script que exercite a pergunta. Sem framework de produção, sem testes, sem abstrações.
4. Ao comparar alternativas, construa-as atrás de um único seletor (botões ou uma tecla), com cada variante rotulada. Esta é a skill de princípio **exhaust-the-design-space** tornada barata.
5. Verifique na superfície correspondente. Para uma decisão visual, capture a tela de cada variante pela skill de controle e conduza a interação. Para uma decisão de comportamento ou de tempo, observe aquilo que você está decidindo, registrando o tempo, imprimindo a saída ou assistindo à renderização. Aqui a observação é o teste, não uma asserção.
6. Apresente as alternativas, os prós e contras e uma recomendação. A saída é a decisão mais o artefato descartável, não código pronto para entrega. Entregue a direção escolhida a **Feature** (ou a `architect`, para a forma) para a construção de verdade.

**Resposta:** as variantes exploradas, a evidência (capturas de tela para uma decisão visual, a saída ou o tempo observado para uma de comportamento), os prós e contras, a sua recomendação e o caminho do rascunho. Diga com clareza que o protótipo é descartável.

### Eval

**O desenho do experimento é seu. Planeje, cegue, rode, sintetize.** Dimensione o desenho à mudança: dispense evals completos para correções mecânicas, e use só os controles que podem mudar a decisão de merge.

**Inegociáveis do cegamento:**

- Nada de `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate` ou `arena` em nenhum diretório, arquivo ou prompt que o candidato veja.
- O prompt do candidato parece um pedido orgânico de usuário. Declare o objetivo, não o que está por trás.
- Sem pistas que induzam a cadeia. Não peça ao candidato que liste quais skills, princípios ou arquivos aplicou. Peça notas de design de forma geral e avalie se a cadeia foi seguida pela forma do código, não pelo autorrelato.
- Higienize os nomes de diretórios e de slugs. Use nomes com cara de projeto, que um usuário escolheria.
- Não diga ao candidato que existem outros candidatos.
- O juiz pode saber que está julgando, mas vê as saídas só por rótulo higienizado, nunca pelo nome do modelo.
- Ao comparar duas variantes: um único juiz pontua os dois conjuntos em uma só passada, em uma só escala, sem saber de qual conjunto veio cada saída. No julgamento em pares, troque a ordem A/B entre duas passadas (conte as inversões por ordem como empates) para anular o viés de posição, e cheque se os vencedores são simplesmente mais longos (viés de verbosidade).

**Passos:**

1. **Enquadre e pré-registre.** Congele as variantes, as tarefas, as checagens de avaliação, a regra de exclusão e o limiar de promoção antes de rodar. Pareie a variante com um braço de controle não modificado, em células `(task, model)` idênticas. Adicione uma tarefa de controle negativo quando a edição puder disparar demais ou inchar trabalho não relacionado. Para edições de várias partes, rode uma ablação (subconjunto mínimo ou deixar uma de fora) para que cláusulas mortas não peguem carona. Defina primeiro as checagens comportamentais determinísticas; escreva uma rubrica de 3 a 6 critérios só para as dimensões subjetivas que um juiz precisa pontuar, e não mostre nenhuma das duas aos candidatos.
2. **Monte ambientes higienizados.** Um diretório de trabalho por candidato, com a variante no lugar. Plante todo contexto que uma tarefa orgânica teria: um esqueleto de projeto, as skills que o candidato leria naturalmente.
3. **Escreva prompts orgânicos.** Use o que um usuário digitaria. Sem vazar o que está sendo medido. Faça um piloto da linha de base uma vez, para descartar efeitos de teto ou de piso antes de escalar.
4. **Inicie N candidatos em paralelo** em modelos diferentes, conforme a Fase B da skill **arena**. Cada um trabalha no próprio diretório higienizado, com o mesmo prompt por célula `(task, model)`. Rode `k >= 2` tentativas independentes por célula quando a variância estocástica puder inverter o veredito (relate a variação ou `pass^k`, e chame de inconclusivas as diferenças dentro do ruído). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes. Um agente que só despacha, consulta ou empacota resultados roda em `opus medium`.
5. **Avalie de forma determinística primeiro, depois inicie um juiz cego** em um modelo diferente do seu, conforme a Fase C da skill **arena** (dispense o juiz quando as checagens determinísticas decidirem o resultado). O juiz vê só as saídas por rótulo higienizado e a rubrica subjetiva. Nunca um nome de modelo.
6. **Verifique a adesão à manipulação e a ausência de contaminação pelas transcrições, não pelo autorrelato.** Leia a transcrição local de cada candidato na pasta de transcrições do workspace ativo (`~/.claude/projects/<slug>/`, com as dos subagentes em `<session>/subagents/`). Não varra `~/.claude/projects/*/`. Isso cruza limites de workspace e lê conversas privadas de projetos não relacionados. Confirme que o tratamento abriu a variante e que o controle nunca leu variantes irmãs, o histórico do git ou outras execuções. Avalie se a cadeia foi seguida pelos arquivos realmente lidos e pela forma da saída, nunca pelo autorrelato. Quando houver desistências ou não adesão, relate os totais por intenção de tratar, sobre todas as execuções atribuídas, antes de qualquer recorte por protocolo.
7. **Leia você mesmo a saída de cada candidato** de ponta a ponta. Compare com o veredito do juiz. Discordância significa que um modelo é enviesado ou que a rubrica é ambígua. Quando a qualidade da saída for prosa lida por humanos ou julgamento, inclua pares cegos de linha de base e variante para que o operador julgue a qualidade diretamente. Sintetize.

**Resposta:** a variante em teste, as checagens e a rubrica, as notas por candidato, o veredito do juiz (se rodou), os pares cegos (quando prosa ou julgamento importam), a sua síntese e uma recomendação de promover, enxugar ou rejeitar a variante.

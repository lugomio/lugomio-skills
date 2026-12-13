### Feature

**O design é seu. Planeje, revise, verifique.** Delegue a implementação. Continue na liderança.

1. Rastreie o subsistema afetado.
2. `architect` para a forma.
3. Escreva o checkpoint de vazão como quatro itens na lista de tarefas. Uma dimensão que de fato não se aplica (arquivo único, sem distribuição) mantém o item com `n/a: <reason>` em vez de ser removida:
   - **Primeiros passos bloqueantes.** As barreiras rodam antes da distribuição.
   - **Frentes independentes.** Arquivos, serviços ou camadas disjuntos se paralelizam. Escritas compartilhadas se serializam.
   - **Estado mutável compartilhado.** Por padrão, divida o alvo (a skill de princípio **separate-before-serializing-shared-state**). Serialize só por invariantes reais.
   - **Menor decomposição segura.** Se um único worker for o melhor, diga por quê.
4. Delegue a escrita do código a um subagente usando o seu modelo configurado de feature (padrão `opus xhigh`), com um escopo específico (caminhos de arquivo, a forma de dados nomeada e a estrutura que a organiza conforme **principle-model-the-domain**, uma máquina de estados em vez de booleanos espalhados, uma tabela ou registro em vez de ramificações, um modelo tipado em vez de suposições de forma repetidas, tudo escolhido antes de o delegado escrever lógica, e os critérios de sucesso). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes. Quando a implementação admitir várias formas válidas (tratamento de erros, camada de abstração, estrutura de testes), delegue pela skill **arena**, para que os participantes exponham as alternativas e o julgamento cruzado proteja a escolha. Obrigatório: não há saída do tipo "pulei, com justificativa", e o Laziness Protocol não se sobrepõe a isto (o ganho é a separação da revisão, não as linhas economizadas). Um subagente proibido de iniciar outros cumpre isto assumindo o diff diretamente, com a mesma separação de revisão. Nada de resposta "aguardando" que espera um agente aninhado. Edições cirúrgicas; para arquivos derivados de um upstream, confira de novo contra a fonte. Leve as melhorias de primitivos compartilhados a todos os consumidores e verifique cada um. Faça commits à vontade.
5. Verifique na superfície correspondente. "Inconclusivo" ou superfície errada não é aprovação. Sinalize.
6. Faça rebase em commits pequenos e ordenados. Empilhe os acompanhamentos.
   Use a skill de princípio **sequence-verifiable-units**, construindo, verificando e commitando cada unidade pequena antes da seguinte.
7. Se o design for contestado, `interrogate` antes de entregar.
8. Rode **Opening a PR**.

Trabalho acoplado pelo código (uma funcionalidade, uma migração) vai para um único dono, com o checkpoint junto. Esse dono distribui internamente depois da fase bloqueante. A distribuição no nível do pai é para fatias que produzem artefatos independentes (auditorias, investigações entre subsistemas, experimentos concorrentes). Reescreva o checkpoint nos limites de fase. Inicie um dono novo em vez de encadear interrupções.

**Resposta:** o que você construiu, o que escolheu e por quê, o checkpoint de vazão, as decisões em aberto. Tabelas para as alternativas de design.

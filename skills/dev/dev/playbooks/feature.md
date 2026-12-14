### Feature

**O design é responsabilidade sua. Planeje, revise, verifique.** Delegue a implementação. Continue na liderança.

1. Rastreie o subsistema afetado.
2. Rode `architect` para definir a forma.
3. Escreva o checkpoint de vazão como quatro itens na lista de tarefas. Se uma dimensão realmente não se aplica (arquivo único, sem distribuição), mantenha o item com `n/a: <reason>` em vez de remover o item:
   - **Primeiros passos bloqueantes.** As barreiras rodam antes da distribuição.
   - **Frentes independentes.** Arquivos, serviços ou camadas que não se cruzam rodam em paralelo, no mesmo checkout (seção Isolamento). Escritas compartilhadas rodam uma depois da outra.
   - **Estado mutável compartilhado.** Por padrão, divida o alvo (o princípio **separate-before-serializing-shared-state**). Só serialize por causa de invariantes reais.
   - **Menor decomposição segura.** Se um único worker for o melhor, diga por quê.
4. Delegue a escrita do código a um subagente usando o seu modelo configurado de feature (padrão `opus xhigh`), com um escopo específico. O escopo traz os caminhos de arquivo, a forma de dados nomeada, a estrutura que organiza essa forma conforme o princípio **model-the-domain** e os critérios de sucesso. Essa estrutura é uma máquina de estados em vez de booleanos espalhados, uma tabela ou registro em vez de ramificações, um modelo tipado em vez de suposições de forma repetidas. Escolha tudo isso antes de o delegado escrever lógica. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes. Quando a implementação admitir várias formas válidas (tratamento de erros, camada de abstração, estrutura de testes), delegue pela skill **arena**. Assim os participantes mostram as alternativas e o julgamento cruzado protege a escolha. Isto é obrigatório: não existe saída do tipo "pulei, com justificativa", e o Laziness Protocol não passa por cima disto (o ganho é a separação da revisão, não as linhas economizadas). Um subagente proibido de iniciar outros cumpre isto assumindo o diff diretamente, com a mesma separação de revisão. Nada de resposta "aguardando", parada à espera de um agente aninhado. Faça edições cirúrgicas. Para arquivos derivados de um upstream, confira de novo contra a fonte. Leve as melhorias de primitivos compartilhados a todos os consumidores e verifique cada um. Faça commits à vontade na branch de trabalho.
5. Verifique na superfície correspondente, na ordem da prova da seção Verificação. Aqui roda a camada rápida. A pesada fica para o passo 8. "Inconclusivo" ou superfície errada não é aprovação. Se acontecer, sinalize.
6. Faça rebase em commits pequenos e ordenados. Empilhe os acompanhamentos.
   Use o princípio **sequence-verifiable-units**: construa, verifique e faça commit de cada unidade pequena antes de passar para a seguinte.
7. Se o design for contestado, rode `interrogate` antes de entregar.
8. Rode **Opening a PR**.

Trabalho acoplado pelo código (uma funcionalidade, uma migração) vai para um único dono, junto com o checkpoint. Esse dono distribui o trabalho internamente depois da fase bloqueante. A distribuição no nível do pai serve para fatias que produzem artefatos independentes (auditorias, investigações entre subsistemas, experimentos concorrentes). Reescreva o checkpoint a cada limite de fase. Inicie um dono novo em vez de encadear interrupções.

**Resposta:** o que você construiu, o que escolheu e por quê, o checkpoint de vazão e as decisões em aberto. Use tabelas para as alternativas de design.

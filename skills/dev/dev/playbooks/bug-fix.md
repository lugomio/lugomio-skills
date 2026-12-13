### Bug fix

**Esta tarefa é sua. Planeje, revise, verifique.** Delegue a investigação e a correção a subagentes, continue na liderança. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.

Seja científico. Toda linha entregue remonta a uma evidência de execução. Uma precaução extra que "pode ajudar" é uma hipótese, não uma correção. Ela não é entregue. Quando a evidência refuta uma hipótese, reverta o que ela motivou. Entrega-se a menor mudança que a evidência justifica, nada mais.

1. Reproduza você mesmo na superfície correspondente, pela skill de controle (Inegociáveis), mesmo quando um protocolo de depuração ou de instrumentação mandar pedir ao usuário que reproduza. Peça ao usuário só com uma razão declarada e específica pela qual a superfície de controle não alcança o alvo, e só depois de levá-la até onde ela vai. Se não reproduzir diretamente, sintetize o gatilho, aperte as condições ou instrumente até disparar.
2. Faça busca binária pela causa. Forme as hipóteses candidatas, depois descarte-as até sobrar uma. Alimente-as com um rastreamento do subsistema afetado e com a skill **why** para o histórico de regressões. A cada passada, escolha a divisão que corta a maior parte do espaço restante, obtenha evidência de execução, elimine. Quando o estado do programa não estiver claro, adicione instrumentação ou logs e leia-os enquanto o código roda. Não adivinhe. Conduza uma caçada longa ou teimosa com o comando `/loop` do Claude Code. Confirme o *mecanismo* sobrevivente com evidência de execução antes do `architect` do passo 3 ou de uma distribuição com `interrogate`.
3. Planeje a correção. Se ela atravessa a fronteira de uma função, `architect` primeiro. Delegue a implementação a um subagente usando o seu modelo configurado de bug-fix (padrão `opus xhigh`), com um escopo específico.
4. Verifique na mesma superfície. A reprodução original agora passa. "Inconclusivo" ou superfície errada não é aprovação. Sinalize. Testes unitários mostram o comportamento de um ramo, não a ausência do bug.
5. Organize os commits para que a reprodução que falha entre antes da correção no histórico do git. Veja a skill **tdd** para a cadência de teste que falha primeiro, quando o bug tiver um caminho de teste local barato. Dispense-a quando o teste for caro, pesado em integração ou incerto.
   Esta é a forma canônica da skill de princípio **sequence-verifiable-units**: o teste que falha primeiro e a correção por cima.
6. Rode **Opening a PR**.

**Resposta:** o que estava quebrado, a causa raiz, a correção, como você verificou. Cole literalmente a saída da reprodução falhando e depois passando.

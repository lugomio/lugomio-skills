### Bug fix

**Esta tarefa é sua. Planeje, revise, verifique.** Delegue a investigação e a correção a subagentes, mas continue na liderança. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.

Trabalhe de forma científica. Toda linha que você entrega precisa vir de uma evidência de execução. Uma precaução extra que "pode ajudar" é uma hipótese, não uma correção. Ela não é entregue. Quando a evidência derrubar uma hipótese, reverta o que essa hipótese motivou. Entregue a menor mudança que a evidência justifica, e nada mais.

1. Reproduza o bug você mesmo, na superfície correspondente, pela skill de controle (Inegociáveis). Faça isso mesmo quando um protocolo de depuração ou de instrumentação mandar pedir ao usuário que reproduza. Só peça ao usuário quando você tiver uma razão declarada e específica para a superfície de controle não alcançar o alvo, e só depois de levar essa superfície até onde ela vai. Se o bug não reproduzir diretamente, sintetize o gatilho, aperte as condições ou instrumente até ele disparar.
2. Faça busca binária pela causa. Monte as hipóteses candidatas e depois descarte uma por uma até sobrar uma só. Para montar as hipóteses, use um rastreamento do subsistema afetado e a skill **why** para o histórico de regressões. A cada passada, escolha a divisão que corta a maior parte do espaço que resta, obtenha evidência de execução e elimine. Quando o estado do programa não estiver claro, adicione instrumentação ou logs e leia a saída enquanto o código roda. Não adivinhe. Se a caçada for longa ou teimosa, conduza com o comando `/loop` do Claude Code. Confirme com evidência de execução o *mecanismo* que sobreviveu, antes do `architect` do passo 3 ou de uma distribuição com `interrogate`.
3. Planeje a correção. Se ela atravessa a fronteira de uma função, rode `architect` primeiro. Delegue a implementação a um subagente usando o seu modelo configurado de bug-fix (padrão `opus xhigh`), com um escopo específico.
4. Verifique na mesma superfície. A reprodução original agora tem que passar. "Inconclusivo" ou superfície errada não é aprovação. Se acontecer, sinalize. Testes unitários mostram o comportamento de um ramo, não que o bug sumiu. Aqui roda a reprodução e a camada rápida. A pesada fica para o passo 6.
5. Organize os commits para a reprodução que falha entrar antes da correção no histórico do git. Veja a skill **tdd** para a cadência de teste que falha primeiro, quando o bug tiver um caminho de teste local e barato. Dispense a skill quando o teste for caro, pesado em integração ou incerto.
   Esta é a forma canônica do princípio **sequence-verifiable-units**: primeiro o teste que falha, depois a correção por cima.
6. Rode **Opening a PR**.

**Resposta:** o que estava quebrado, a causa raiz, a correção e como você verificou. Cole literalmente a saída da reprodução falhando e depois passando.

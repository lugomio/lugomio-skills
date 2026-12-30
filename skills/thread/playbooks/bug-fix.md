### Bug fix

Trabalhe de forma científica. Toda linha que você entrega precisa vir de uma evidência de execução. Uma precaução extra que "pode ajudar" é uma hipótese, não uma correção, e não é entregue. Quando a evidência derrubar uma hipótese, reverta o que essa hipótese motivou.

1. Reproduza o bug você mesmo. O objetivo é um comando só, que você já rodou, que falha por causa deste bug e que roda em segundos. Use o que alcançar o bug: um teste, um script, `lugom:control-ui`, `lugom:control-mobile` ou `lugom:control-cli`. Se o bug não reproduzir direto, sintetize o gatilho, aperte as condições ou instrumente até ele disparar. Só peça ao usuário para reproduzir depois de tentar, e com uma razão específica.
2. Faça busca binária pela causa. Monte as hipóteses e descarte uma por uma até sobrar uma só. A cada passada, escolha a divisão que corta a maior parte do que resta. Quando o estado do programa não estiver claro, adicione logs e leia a saída. Não adivinhe. Para o histórico de uma regressão, chame a ferramenta Skill com `lugom:why`.
3. Planeje a correção no primeiro lugar em que o sistema errou (o princípio **fix-root-causes**). Se a correção muda uma interface que outros arquivos usam, chame a ferramenta Skill com `lugom:architect`.
4. Mostre o caminho. Siga `playbooks/opening-an-issue.md` e espere o ok do usuário.
5. Delegue. Chame a ferramenta Skill com `lugom:swarm`. O briefing traz o comando de reprodução e a causa. A reprodução que falha entra em um commit antes da correção.
6. Confirme. A reprodução original agora tem de passar. Rode também na superfície em que o bug aparecia: um teste de unidade mostra um ramo, não que o bug sumiu.
7. Se a correção for arriscada, chame a ferramenta Skill com `lugom:break-it`.
8. Pare e relate.

**Relatório:** o que estava quebrado, a causa raiz, a correção e como você verificou. Cole a saída da reprodução falhando e depois passando.

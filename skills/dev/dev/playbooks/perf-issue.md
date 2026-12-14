### Perf issue

**A história da medição é responsabilidade sua. Planeje, revise, verifique os números.** Amarre toda correção a uma medição. Ler o código-fonte não substitui medir.

1. Capture um trace de linha de base pela skill de controle correspondente. Avalie a linha de base, e cada número que vier depois, com a skill **check-benchmark**.
2. Rastreie o código para basear as hipóteses. Não afirme um teto de desempenho sem rodar antes.
   Tente os mantras de desempenho em ordem, o mais barato primeiro:
   1. Não faça. Pare o trabalho cujo resultado ninguém usa, em vez de deixar esse trabalho mais barato.
   2. Faça, mas não faça de novo.
   3. Faça menos.
   4. Faça depois.
   5. Faça quando ninguém estiver olhando.
   6. Faça em paralelo.
   7. Faça mais barato.

   Quando um mantra anterior atingir a meta, pare.
3. Planeje a correção a partir do trace. Se ela atravessa a fronteira de uma função, rode `architect` primeiro. Delegue a implementação a um subagente usando o seu modelo configurado de perf-issue (padrão `opus xhigh`). Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes. Revise o diff. Capture um trace depois da correção. Se a medição depende da suíte pesada, vale a exceção da seção Verificação.
   Aplique o princípio **sequence-verifiable-units**: verifique cada tentativa antes de tentar a seguinte.
4. Processe e compare os artefatos (JSON para sqlite, diff). "Inconclusivo" ou superfície errada não é aprovação. Se acontecer, sinalize.
5. Cite a medição no PR.
6. Rode **Opening a PR**.

Para melhoria sustentada contra uma métrica, em vez de uma correção pontual, use o playbook Optimize metric (`playbooks/optimize-metric.md`).

**Resposta:** o número da linha de base, o número depois da correção, a diferença e o caminho do artefato.

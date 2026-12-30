### Perf issue

Amarre toda correção a uma medição. Ler o código-fonte não substitui medir.

1. Capture uma linha de base com um comando que dá para repetir. Avalie a linha de base, e cada número que vier depois, chamando a ferramenta Skill com `lugom:check-benchmark`.
2. Rastreie o código para basear as hipóteses. Não afirme um teto de desempenho sem rodar antes. Tente os mantras de desempenho em ordem, o mais barato primeiro, e pare quando um deles atingir a meta:
   1. Não faça. Pare o trabalho cujo resultado ninguém usa, em vez de deixar esse trabalho mais barato.
   2. Faça, mas não faça de novo.
   3. Faça menos.
   4. Faça depois.
   5. Faça quando ninguém estiver olhando.
   6. Faça em paralelo.
   7. Faça mais barato.
3. Delegue a correção. Chame a ferramenta Skill com `lugom:swarm`. Depois meça de novo com o mesmo comando.
4. Uma mudança por medição. Se o número não se mover além do ruído, reverta a mudança. Uma mudança neutra não fica (o princípio **sequence-verifiable-units**).
5. Se a medição só sai dos testes pesados, vale a regra de medição da skill `lugom:checks`.
6. Pare e relate.

**Relatório:** o número da linha de base, o número depois da correção, a diferença e o comando da medição.

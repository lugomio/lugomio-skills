### Runtime forensics

**O diagnóstico é seu. Instrumente o processo vivo, não teorize a partir do código-fonte.** A entrega é um diagnóstico com citações, não uma correção.

1. Capture o sinal vivo na superfície correspondente, pela skill de controle: um profile de CPU para um processo girando, um snapshot de heap para um vazamento, um trace de CDP para uma falha visual. Um artefato real, não um palpite.
2. Reduza o artefato à prova decisiva: a função no caminho quente, a cadeia de retenção do objeto vazado até uma raiz do GC, o laço disparando sem entrada. Processe artefatos grandes em um subagente (a skill de princípio **guard-the-context-window**), mantenha o achado reduzido na conversa principal. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
3. Prove o mecanismo antes de acreditar nele. Injete instrumentação por eval de CDP no processo em execução, ou aplique um hotfix no código vivo sem recarregar, para confirmar a hipótese a baixo custo.
4. Mapeie o achado de volta ao código-fonte: arquivo, símbolo, a linha que aloca ou agenda.
5. O checkpoint de vazão fica em uma linha: `throughput checkpoint: n/a, read-only forensics`.

**Resposta:** o sinal capturado, o achado reduzido, como você provou o mecanismo, o local no código-fonte, os caminhos dos artefatos. Sem correção, a menos que peçam. Devolva para Bug fix ou Perf quando a causa for conhecida.

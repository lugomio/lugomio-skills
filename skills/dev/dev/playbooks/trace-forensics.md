### Trace forensics

**O diagnóstico a partir do artefato é seu.**

Diferente de **Runtime forensics**, que instrumenta o processo vivo. Aqui a captura já existe. O artefato é um conjunto de dados fixo; leia-o, não o rode de novo. Mantenha o ferramental genérico: um parser de DevTools ou de trace para cpuprofile e `.json.gz`, um editor de texto para um spindump, o seu ferramental de heap para um heapsnapshot.

1. Identifique o formato e carregue-o com a ferramenta certa. Processe artefatos grandes em um subagente (a skill **principle-guard-the-context-window**) e mantenha o achado reduzido na conversa principal. Escolha o nível de raciocínio de cada subagente conforme o trabalho, pela seção Subagentes.
2. Transforme o artefato bruto em uma forma que você consiga consultar. Despeje o trace ou o snapshot de heap em sqlite, uma linha por amostra, frame ou nó. Chegue à forma consultável antes de ler.
3. Estreite até a causa. Consulte os frames que concentram mais tempo e percorra a árvore de chamadas até o caminho quente. Para um vazamento, siga a cadeia de retenção do objeto vazado até uma raiz do GC. Para um spindump, encontre a thread presa na CPU ou bloqueada e o motivo da espera.
4. Atribua ao código-fonte. Mapeie o frame quente para arquivo, símbolo e linha pelos símbolos do próprio artefato. Um frame sem mapeamento para o código-fonte ainda não é um diagnóstico. Resolva os símbolos, ou diga com clareza que o artefato não os traz.
5. Se você tiver uma captura pareada, compare os artefatos de antes e de depois para confirmar. Do contrário, marque o achado como a hipótese mais forte que o artefato sustenta, não como causa confirmada.
6. Devolva um diagnóstico com citações, sem correção, a menos que peçam. Roteie para Bug fix ou Perf issue quando a causa for conhecida. O checkpoint de vazão fica em uma linha: `throughput checkpoint: n/a, read-only forensics`.

**Resposta:** o artefato e o formato, o achado reduzido, o local no código-fonte, os caminhos dos artefatos e se uma captura pareada o confirmou.

# Guard the Context Window

**Quando usar:** quando o contexto estiver enchendo: saídas grandes, arquivos longos, leituras repetidas, planejamento de distribuição entre agentes. Mande o volume para subagentes. Na conversa principal, fique com os resumos, não com os dados brutos.

Quando o contexto estiver enchendo (saídas grandes, arquivos longos, leituras repetidas, planejamento de distribuição entre agentes), mande o volume para subagentes. Na conversa principal, fique com os resumos, não com os dados brutos.

**Por quê:** quando o contexto estoura, o raciocínio piora, a compressão deixa artefatos e o progresso para.

**Padrão:**
- **Dimensione as fases e limite o escopo.** Limite quantos arquivos entram em cada fase, defina orçamentos de turnos e leve em conta o custo dos mecanismos.

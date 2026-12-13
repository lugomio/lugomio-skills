---
name: principle-guard-the-context-window
description: "Aplique quando o contexto estiver enchendo: saídas grandes, arquivos longos, leituras repetidas, planejamento de distribuição entre agentes. Mande o volume para subagentes; mantenha resumos na conversa principal, não os dados brutos."
disable-model-invocation: true
---

# Guard the Context Window

**Por quê:** o estouro de contexto degrada a qualidade do raciocínio, cria artefatos de compressão e para o progresso.

**Padrão:**
- **Dimensione as fases e limite o escopo.** Limite os arquivos por fase, defina orçamentos de turnos, leve em conta os custos dos mecanismos.

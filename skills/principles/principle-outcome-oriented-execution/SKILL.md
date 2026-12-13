---
name: principle-outcome-oriented-execution
description: "Aplique em reescritas e migrações planejadas, com limites de fase explícitos. Convirja para a arquitetura alvo; não preserve estados intermediários suaves com código de compatibilidade descartável."
disable-model-invocation: true
---

# Outcome-Oriented Execution

Otimize para o estado final pretendido e verificável, em vez de preservar estados intermediários suaves.

**Por quê:** manter cada passo intermediário totalmente estável costuma criar código de compatibilidade temporário que vira dívida duradoura. Convirja para a arquitetura alvo e prove a correção em limites de verificação explícitos.

**Regra central:**
- Priorize a integridade do estado final sobre a estabilidade da transição
- Quebra intermediária é aceitável quando é planejada, delimitada e reversível

**Salvaguardas:**
- Use isto em reescritas e migrações planejadas, com limites de fase explícitos
- Declare onde a quebra temporária é aceitável
- Mantenha checagens de alto sinal nas áreas em que está mexendo durante a migração
- Exija verificação estática e em tempo de execução completa ao concluir o plano

# Outcome-Oriented Execution

**Quando usar:** em reescritas e migrações planejadas, com limites de fase explícitos. Convirja para a arquitetura alvo. Não escreva código de compatibilidade descartável só para deixar os estados intermediários suaves.

Otimize para o estado final que você quer e consegue verificar. Não gaste esforço em manter os estados intermediários suaves.

**Por quê:** manter cada passo intermediário totalmente estável costuma gerar código de compatibilidade temporário, e esse código vira dívida que fica. Convirja para a arquitetura alvo e prove que o resultado está correto em limites de verificação explícitos.

**Regra central:**
- A integridade do estado final vem antes da estabilidade da transição
- Uma quebra no meio do caminho é aceitável quando é planejada, delimitada e reversível

**Salvaguardas:**
- Use isto em reescritas e migrações planejadas, com limites de fase explícitos
- Diga onde a quebra temporária é aceitável
- Durante a migração, mantenha checagens de alto sinal nas áreas em que você está mexendo
- Ao concluir o plano, exija verificação completa, estática e em tempo de execução

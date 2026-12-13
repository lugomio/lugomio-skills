---
name: principle-migrate-callers-then-delete-legacy-apis
description: "Aplique ao introduzir uma API interna nova enquanto ainda existem chamadores antigos. Migre os chamadores e apague a API antiga na mesma leva, em vez de preservar camadas de compatibilidade."
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

- Atualize os testes para afirmar o contrato novo, e apague os testes que só protegem detalhes de implementação anteriores à refatoração

**Quando se aplica:**
- Nenhum usuário externo depende de compatibilidade com versões anteriores
- O projeto consegue absorver mudanças incompatíveis coordenadas
- A API nova faz parte de uma iniciativa de simplificação ou refatoração

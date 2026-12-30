# Migrate Callers Then Delete Legacy APIs

Quando você introduzir uma API interna nova e ainda existirem chamadores antigos, migre os chamadores e apague a API antiga na mesma leva. Não mantenha camadas de compatibilidade.

- Atualize os testes para afirmar o contrato novo. Apague os testes que só protegem detalhes de implementação de antes da refatoração

**Quando se aplica:**
- Nenhum usuário externo depende de compatibilidade com versões anteriores
- O projeto aguenta mudanças incompatíveis feitas de forma coordenada
- A API nova faz parte de uma iniciativa de simplificação ou refatoração

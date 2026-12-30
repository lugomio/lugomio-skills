### Feature

1. Rastreie o subsistema afetado.
2. Feche as decisões. O que é do usuário vai para a ferramenta Skill com `lugom:grilling`. O que se resolve rodando segue `prototype.md`. Guarde a lista de comportamentos decididos. Os que são regra, cálculo ou estado viram testes.
3. Defina a forma (o princípio **model-the-domain**). Se a mudança cria ou altera uma interface que outros arquivos usam, ou mexe em mais de um módulo, chame a ferramenta Skill com `lugom:architect`.
4. Mostre o caminho. Siga `playbooks/opening-an-issue.md` e espere o ok do usuário.
5. Delegue. Chame a ferramenta Skill com `lugom:swarm` e passe o contrato e a lista de comportamentos. Leve as melhorias de primitivos compartilhados a todos os consumidores.
6. Revise. Chame a ferramenta Skill com `lugom:break-it`.
7. Prove na superfície em que o usuário vai usar. Para aplicativo de celular, chame a ferramenta Skill com `lugom:control-mobile`. Para outra interface gráfica, com `lugom:control-ui`. Para terminal, com `lugom:control-cli`. "Inconclusivo" ou superfície errada não é aprovação.
8. Pare e relate.

**Relatório:** o que você construiu, o que escolheu e por quê, quais testes rodaram, a evidência da prova e as decisões em aberto. Use tabelas para as alternativas de design.

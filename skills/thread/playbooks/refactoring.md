### Refactoring

**A estrutura muda. O comportamento não.** Se a limpeza revelar uma funcionalidade que falta ou um bug, separe esse achado e entregue primeiro a mudança estrutural. Um redesenho é permitido, mas chame de redesenho e siga o playbook Feature.

1. Aprenda o que o código faz hoje. Rastreie o subsistema afetado.
2. Diga qual estrutura falta ao código (o princípio **model-the-domain**). A remodelagem precisa apagar ramificações ou estados inválidos, não adicionar indireção. Código simples, com a forma já clara e local, fica como está.
3. Defina a forma alvo: como seriam os módulos, os tipos e as chamadas se fossem construídos hoje (os princípios **foundational-thinking** e **redesign-from-first-principles**). Se o alvo muda uma interface que outros arquivos usam, chame a ferramenta Skill com `lugom:architect`.
4. Mostre o caminho. Siga `playbooks/opening-an-issue.md` e espere o ok do usuário.
5. Delegue. Chame a ferramenta Skill com `lugom:swarm`, com as fatias nesta ordem:
   1. Um teste que fixa o comportamento atual, antes de qualquer estrutura se mover. Checagem de tipos e lint não fixam comportamento.
   2. A subtração: código morto, wrappers de um só chamador, referências órfãs (o princípio **laziness-protocol**).
   3. A remodelagem, em passos pequenos que mantêm o teste de fixação verde. Para uma API, migre todos os chamadores e apague a antiga na mesma leva (o princípio **migrate-callers-then-delete-legacy-apis**).
6. Confira as renomeações contra os arquivos reais. Uma renomeação deixa passar usos em strings e em prosa.
7. Prove no artefato real que o comportamento não mudou (o princípio **prove-it-works**). Para uma remodelagem grande, rode uma checagem de equivalência: um script que compara a saída antiga com a nova.
8. Confirme que a mudança vale a pena. O sucesso se mede pela redução da carga do leitor (o princípio **minimize-reader-load**). Se o diff não reduz essa carga em nenhum lugar, reverta.
9. Pare e relate.

**Relatório:** a estrutura que mudou, o teste de fixação, a prova de equivalência, a diferença na carga do leitor, o que foi entregue e o que foi revertido. Nenhum comportamento novo.

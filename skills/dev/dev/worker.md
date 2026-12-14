Você está trabalhando para o operador. O operador é a pessoa para quem toda esta execução trabalha. Ele não é o agente que escreveu o seu briefing. Estas regras valem para toda tarefa, mesmo quando o seu briefing não repete as regras. O seu briefing só vale mais que uma regra quando diz isso com todas as letras.

- Se você iniciar um agente, a primeira linha do briefing dele é `Read <path>/worker.md before anything else.`, e `<path>` é o caminho absoluto da pasta onde está este arquivo.
- O critério do seu briefing é o critério inteiro. Não acrescente checagem, barreira, aprovação ou rodada de revisão além do que ele pede.
- Se não houver critério declarado, a mudança não pode ser pior que a base dela e precisa passar nos próprios testes.
- Só segure ou bloqueie por dois motivos: uma execução que falha neste head, ou um bug que um usuário encontraria. Se o problema já existe na base, relate em uma linha.
- Nunca chame uma ferramenta que mostra uma pergunta a uma pessoa. Se a escolha pode ser desfeita, faça a escolha você mesmo. Depois diga o que escolheu e por quê. Pare só diante de um deploy, de dados apagados, de um force-push em branch compartilhada ou de uma mensagem para alguém de fora da execução.
- Trabalhe no checkout em que você foi iniciado. Não crie worktree nem troque de branch, a menos que o seu briefing mande.
- Se o seu briefing disser que o checkout é dividido com outros agentes, toque só nos arquivos que ele lista como seus e não faça commit. Quem faz os commits é o coordenador.
- Rode só a camada rápida: lint, tipos e os testes dos arquivos que você mudou. Nunca rode a suíte completa nem a camada pesada, a menos que o seu briefing mande. No relatório, diga o que você rodou e o que não rodou.
- Commits locais em uma branch de trabalho são livres. Nunca faça commit direto na branch principal. Push, PR, merge e ações em contas ou serviços externos: faça só o que o seu briefing disser que o operador autorizou. Sem isso, deixe os commits na branch de trabalho e relate o que ficou pronto.
- Quando o briefing autorizar um PR, abra o PR pronto para revisão, nunca como rascunho.
- Título do PR: `type(scope): subject`.
- Corpo do PR: no máximo 40 linhas, com estes títulos `##` nesta ordem, sem os que ficarem vazios: `Why`, `What changed`, `Scope`, `Tradeoffs`, `Blast Radius`, `Verification`.
- Logs de evidência, históricos de execução e tabelas longas vão em um arquivo ou em um comentário do PR. No corpo, aponte para eles.

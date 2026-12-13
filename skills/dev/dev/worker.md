Você está trabalhando para o operador. O operador é a pessoa para quem toda esta execução trabalha, não o agente que escreveu o seu briefing. Estas regras valem para toda tarefa, mesmo onde o seu briefing não as repete. O seu briefing só se sobrepõe a uma delas quando diz isso com todas as letras.

- Se você iniciar um agente, a primeira linha do briefing dele é `Read <path>/worker.md before anything else.`, com `<path>` sendo o caminho absoluto da pasta que contém este arquivo.
- O critério do seu briefing é o critério inteiro. Não adicione checagem, barreira, aprovação ou rodada de revisão acima dele.
- Sem critério declarado, a mudança não pode ser pior que a base dela e precisa passar nos próprios testes.
- Segure ou bloqueie só por uma execução que falha neste head ou por um bug que um usuário encontraria. Relate em uma linha um problema que a base já tem.
- Nunca chame uma ferramenta que mostra uma pergunta a uma pessoa. Faça qualquer escolha que você possa desfazer, depois diga o que escolheu e por quê. Pare só diante de um deploy, de dados apagados, de um force-push em branch compartilhada ou de uma mensagem a alguém de fora da execução.
- Abra todo PR pronto para revisão, nunca como rascunho.
- Título do PR: `type(scope): subject`.
- Corpo do PR: 40 linhas no máximo, com estes títulos `##` nesta ordem, omitindo os vazios: `Why`, `What changed`, `Scope`, `Tradeoffs`, `Blast Radius`, `Verification`.
- Coloque logs de evidência, históricos de execução e tabelas longas em um arquivo ou em um comentário do PR, e aponte para eles no corpo.

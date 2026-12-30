### Worktree cleanup

**Este playbook apaga estado do usuário sem uma revisão para pegar um deslize. As barreiras abaixo são a revisão.**

1. Audite. Anote `df -h /`. Rode `scripts/worktree-audit.sh [-b <ref base>] [repositório]`, da pasta desta skill. O script só lê. Ele classifica cada worktree por tamanho, idade, estado de merge, trabalho não commitado, estado do PR e a conversa mais recente que tocou nele, e sugere um grupo. Sem `-b`, ele compara com `origin/HEAD`. Passe `-b origin/<branch>` quando os PRs miram outra branch.
2. O grupo é um conselho, não uma permissão. Confira cada candidato contra as sessões que o usuário tem abertas ou fixadas. Um worktree de uma sessão em andamento está em uso, mesmo com tudo já em merge.
3. Pare diante de perda. `wip:N` são N edições rastreadas sem commit: mostre o diff e peça uma decisão. `scratch:N` são arquivos não rastreados: diga quais são antes de largar. O que está limpo, com merge e fora de uso segue sem pergunta.
4. Remova o conjunto confirmado por caminho. Se `.claude/rules/lugom-checks.md` tiver `limpeza do worktree`, rode antes esse comando dentro de cada worktree. Se ele falhar, mantenha o worktree e relate. Depois rode `git worktree remove --force <caminho>`. Depois rode `git worktree prune`. As branches sobrevivem, então nenhum commit se perde.
5. Confirme com `df -h /` e liste os worktrees de novo.

**Relatório:** o `df -h /` de antes e de depois, os worktrees removidos e uma linha de motivo para cada worktree mantido.

#!/usr/bin/env bash
# Remove os worktrees dos revisores e os branches deles, depois da verificação.
# Usa --force, porque as reproduções de um revisor ficam sem commit.
#
# Com --cleanup, roda o comando dentro de cada worktree antes de remover.
# Serve para apagar o que o worktree criou fora da pasta. Se o comando
# falhar, o worktree e o branch ficam.
#
# Uso: drop.sh [--cleanup '<comando>'] <worktree> [<worktree>...]
# Saída: 0 se todos saíram, 1 se algum ficou, 2 se não pôde começar.
set -u

usage() { echo "uso: drop.sh [--cleanup '<comando>'] <worktree> [<worktree>...]" >&2; exit 2; }
cleanup=""
if [ "${1:-}" = "--cleanup" ]; then
  [ $# -ge 2 ] || usage
  cleanup=$2; shift 2
fi
[ $# -ge 1 ] || usage
git rev-parse --git-dir >/dev/null 2>&1 || { echo "ERRO: não é um repositório git" >&2; exit 2; }

list=$(git worktree list --porcelain)
main_wt=$(printf '%s\n' "$list" | awk '/^worktree /{print substr($0,10); exit}')
here=$(git rev-parse --show-toplevel)

branch_of() {
  printf '%s\n' "$list" | awk -v w="$1" '
    /^worktree /{p=substr($0,10)} /^branch /{ if (p==w) print substr($0,19) }'
}

left=0
for arg in "$@"; do
  wt=$(cd "$arg" 2>/dev/null && pwd -P) || { echo "FALTA    $arg (pasta não existe)"; left=1; continue; }
  if ! printf '%s\n' "$list" | grep -qxF "worktree $wt"; then
    echo "RECUSADO $wt (não é um worktree deste repositório)"; left=1; continue
  fi
  if [ "$wt" = "$main_wt" ] || [ "$wt" = "$here" ]; then
    echo "RECUSADO $wt (é o checkout principal ou o atual)"; left=1; continue
  fi
  b=$(branch_of "$wt")
  if [ -n "$cleanup" ] && ! (cd "$wt" && bash -c "$cleanup") >/dev/null 2>&1; then
    echo "MANTIDO  $wt (a limpeza falhou)"; left=1; continue
  fi
  if ! git worktree remove --force "$wt" >/dev/null 2>&1; then
    echo "MANTIDO  $wt (o git não removeu)"; left=1; continue
  fi
  [ -n "$b" ] && git branch -D "$b" >/dev/null 2>&1
  echo "REMOVIDO $wt${b:+ (branch $b)}"
done
exit $left

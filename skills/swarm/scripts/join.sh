#!/usr/bin/env bash
# Junta os branches dos workers na branch atual, um por vez, na ordem dada.
# Depois de cada merge, remove o worktree e o branch que entraram.
# Para no primeiro conflito e deixa o merge aberto para ser resolvido.
#
# Com --cleanup, roda o comando dentro de cada worktree antes de remover.
# Serve para apagar o que o worktree criou fora da pasta. Se o comando
# falhar, o worktree e o branch ficam.
#
# Com --keep, faz só o merge e deixa o worktree e o branch, para o worker
# poder ser retomado. Rode de novo sem --keep para remover: o merge de um
# branch que já entrou não muda nada.
#
# Uso: join.sh [--cleanup '<comando>'] [--keep] <branch> [<branch>...]
# Saída: 0 se todos entraram, 1 se parou em conflito, 2 se não pôde começar.
set -u

usage() { echo "uso: join.sh [--cleanup '<comando>'] [--keep] <branch> [<branch>...]" >&2; exit 2; }
cleanup=""
keep=""
while :; do
  case "${1:-}" in
    --cleanup) [ $# -ge 2 ] || usage; cleanup=$2; shift 2 ;;
    --keep) keep=1; shift ;;
    *) break ;;
  esac
done
[ $# -ge 1 ] || usage
git rev-parse --git-dir >/dev/null 2>&1 || { echo "ERRO: não é um repositório git" >&2; exit 2; }

current=$(git symbolic-ref --quiet --short HEAD) || { echo "ERRO: HEAD solto, entre na branch de trabalho" >&2; exit 2; }
default=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')
case "$current" in
  "${default:-main}"|main|master) echo "ERRO: você está em '$current'. Junte na branch de trabalho, nunca na principal" >&2; exit 2 ;;
esac
if git rev-parse --verify --quiet MERGE_HEAD >/dev/null; then
  echo "ERRO: há um merge aberto. Resolva e faça o commit antes de continuar" >&2; exit 2
fi
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "ERRO: há mudanças sem commit em '$current'" >&2; exit 2
fi

worktree_of() {
  git worktree list --porcelain | awk -v b="refs/heads/$1" '
    /^worktree /{p=substr($0,10)} /^branch /{ if (substr($0,8)==b) print p }'
}

start=$(git rev-parse HEAD)
while [ $# -gt 0 ]; do
  b=$1; shift
  if ! git rev-parse --verify --quiet "refs/heads/$b" >/dev/null; then
    echo "FALTA    $b (branch não existe)"; continue
  fi
  if ! git merge --no-edit "refs/heads/$b" >/dev/null 2>&1; then
    echo "CONFLITO $b"
    git diff --name-only --diff-filter=U | sed 's/^/           /'
    [ $# -gt 0 ] && echo "RESTAM   $*"
    echo "Resolva, faça o commit e rode de novo com: $b $*"
    exit 1
  fi
  if [ -n "$keep" ]; then
    echo "ENTROU   $b (worktree e branch mantidos)"; continue
  fi
  note=""
  wt=$(worktree_of "$b")
  if [ -n "$wt" ] && [ -n "$cleanup" ]; then
    (cd "$wt" && bash -c "$cleanup") >/dev/null 2>&1 || note=" (worktree mantido, a limpeza falhou: $wt)"
  fi
  if [ -n "$wt" ] && [ -z "$note" ]; then
    git worktree remove "$wt" >/dev/null 2>&1 || note=" (worktree mantido, tem arquivos sem commit: $wt)"
  fi
  [ -z "$note" ] && { git branch -d "$b" >/dev/null 2>&1 || note=" (branch mantido)"; }
  echo "ENTROU   $b$note"
done
echo "Diff do conjunto: git diff $start..HEAD"

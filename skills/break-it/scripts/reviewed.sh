#!/usr/bin/env bash
# Guarda o commit que os revisores leram e mostra o que a branch mudou depois dele.
#
# Uso:
#   reviewed.sh mark [<commit>]   os revisores vão ler este commit (padrão: HEAD)
#   reviewed.sh status <base>     o que mudou na branch depois da última revisão
#
# Só conta arquivo que a branch mudou em relação à base. O que chegou por um merge da
# base fica de fora. Mudança sem commit também conta: os revisores partem de um commit.
# O carimbo é uma referência local do git, uma por branch.
#
# Saída do status: 0 nada mudou; 1 mudou; 4 a branch nunca foi revisada; 64 uso errado.
set -euo pipefail

usage() { sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'; exit 64; }
branch=$(git symbolic-ref --quiet --short HEAD) || { echo "reviewed: não há uma branch atual." >&2; exit 64; }
# O nome vira hash: com o nome puro, o carimbo de "feat" impede o de "feat/x".
ref="refs/lugom/reviewed/$(printf %s "$branch" | git hash-object --stdin)"

case "${1:-}" in
  mark)
    [ $# -le 2 ] || usage
    git update-ref "$ref" "$(git rev-parse --verify "${2:-HEAD}^{commit}")"
    echo "reviewed: os revisores leem $(git rev-parse --short "$ref")."
    ;;
  status)
    [ $# -eq 2 ] || usage
    base=$(git merge-base "$2" HEAD) || { echo "reviewed: não achei a base $2." >&2; exit 64; }
    if ! git rev-parse --verify --quiet "$ref" >/dev/null; then
      echo "reviewed: esta branch nunca foi revisada."
      exit 4
    fi
    changed=$(awk -F '\t' 'NR == FNR { mine[$0] = 1; next } $3 in mine' \
      <(git -c core.quotePath=false diff --no-renames --name-only "$base" HEAD) \
      <(git -c core.quotePath=false diff --no-renames --numstat "$ref" HEAD))
    read_at=$(git rev-parse --short "$ref")
    dirty=$(git status --porcelain)
    if [ -n "$dirty" ]; then
      echo "reviewed: há mudança sem commit, que nenhum revisor leu:"
      awk 'NR <= 10 { print "  " $0 }' <<<"$dirty"
    fi
    if [ -z "$changed" ]; then
      [ -z "$dirty" ] || exit 1
      echo "reviewed: nada mudou depois da revisão de $read_at."
      exit 0
    fi
    awk -F '\t' -v at="$read_at" '{ n++; a += $1; d += $2 }
      END { printf "reviewed: depois da revisão de %s, %d arquivo(s) mudaram (+%d -%d). Os que mais mudaram:\n", at, n, a, d }' <<<"$changed"
    sort -t "$(printf '\t')" -k1,1nr <<<"$changed" | awk -F '\t' 'NR <= 10 { printf "  +%s -%s  %s\n", $1, $2, $3 }'
    exit 1
    ;;
  *) usage ;;
esac

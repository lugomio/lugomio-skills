#!/usr/bin/env bash
# Roda os testes pesados uma vez por conteúdo de código e põe os comandos que
# pesam na máquina em uma fila só.
#
# Uso:
#   heavy-check.sh status -- <comando>   diz se o código atual já passou neste comando
#   heavy-check.sh run -- <comando>      roda o comando e grava o carimbo se ele passar
#   heavy-check.sh queue -- <comando>    espera a vez e roda o comando, sem carimbo
#
# O carimbo vale para o conteúdo dos arquivos, com ou sem commit. Mudou um
# arquivo, o carimbo deixa de valer. O carimbo guarda quanto a execução demorou.
#
# Só uma execução roda por vez na máquina, de run ou de queue: as outras esperam
# na fila. O run roda na raiz do repositório. O queue roda na pasta atual.
#
# Saída: 0 passou ou já tinha passado; 3 o código mudou durante a execução;
# 4 sem carimbo (status); 64 uso errado; qualquer outro valor é o do comando.

set -euo pipefail

usage() {
  sed -n '2,18p' "$0" | sed 's/^# \{0,1\}//'
  exit 64
}

[ $# -ge 3 ] || usage
mode=$1
[ "$2" = "--" ] || usage
shift 2
case "$mode" in status | run | queue) ;; *) usage ;; esac

# Espera a vez e segura a trava até o script terminar.
take_turn() {
  local lock="${TMPDIR:-/tmp}/lugom-heavy-check.lock" waited=0 owner
  until mkdir "$lock" 2>/dev/null; do
    owner=$(cat "$lock/pid" 2>/dev/null || true)
    if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then
      rm -rf "$lock"
      continue
    fi
    [ "$waited" -eq 0 ] && echo "heavy-check: outra execução está rodando (pid ${owner:-?}). Esperando na fila."
    waited=1
    sleep 5
  done
  echo $$ >"$lock/pid"
  # shellcheck disable=SC2064
  trap "rm -rf '$lock'" EXIT
}

if [ "$mode" = "queue" ]; then
  take_turn
  status=0
  "$@" || status=$?
  exit "$status"
fi

root=$(git rev-parse --show-toplevel)
cd "$root"
common=$(cd "$(git rev-parse --git-common-dir)" && pwd)
stamps="$common/lugom/heavy-check"
mkdir -p "$stamps"

hash_stdin() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum | cut -c1-40; else shasum -a 256 | cut -c1-40; fi
}

# Árvore do conteúdo atual, incluindo o que ainda não tem commit e respeitando o .gitignore.
content_tree() {
  local index
  index=$(mktemp)
  cp "$(git rev-parse --git-path index)" "$index" 2>/dev/null || rm -f "$index"
  GIT_INDEX_FILE="$index" git add -A . >/dev/null 2>&1
  GIT_INDEX_FILE="$index" git write-tree
  rm -f "$index"
}

stamp_path() {
  printf '%s\n%s\n' "$1" "$*" | hash_stdin
}

tree=$(content_tree)
stamp="$stamps/$(stamp_path "$tree" "$@")"

if [ -f "$stamp" ]; then
  echo "heavy-check: este código já passou. Não rode de novo."
  cat "$stamp"
  exit 0
fi

if [ "$mode" = "status" ]; then
  echo "heavy-check: sem carimbo para este código e este comando."
  exit 4
fi

take_turn

echo "heavy-check: rodando: $*"
started=$(date -u +%Y-%m-%dT%H:%M:%SZ)
t0=$(date +%s)
status=0
"$@" || status=$?
secs=$(($(date +%s) - t0))
took=$(printf '%dh%02dm%02ds' $((secs / 3600)) $((secs % 3600 / 60)) $((secs % 60)))

if [ "$status" -ne 0 ]; then
  echo "heavy-check: falhou com código $status depois de $took. Nenhum carimbo gravado."
  exit "$status"
fi

if [ "$(content_tree)" != "$tree" ]; then
  echo "heavy-check: o código mudou durante a execução ($took). Nenhum carimbo gravado."
  exit 3
fi

{
  echo "passou em: $started"
  echo "duração: $took"
  echo "comando: $*"
  echo "árvore: $tree"
  echo "commit: $(git rev-parse --short HEAD 2>/dev/null || echo nenhum)"
} >"$stamp"
echo "heavy-check: passou. Carimbo gravado."
cat "$stamp"

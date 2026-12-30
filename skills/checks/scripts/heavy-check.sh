#!/usr/bin/env bash
# Roda os testes pesados uma vez por conteúdo de código e põe os comandos que
# pesam na máquina em uma fila só.
#
# Uso:
#   heavy-check.sh status -- <comando>   diz se o código atual já passou neste comando
#   heavy-check.sh run -- <comando>      roda o comando e grava o carimbo se ele passar
#   heavy-check.sh queue -- <comando> [--also <comando>...]
#                                        espera a vez e roda os comandos, sem carimbo
#
# O carimbo vale para o conteúdo dos arquivos, com ou sem commit. Mudou um
# arquivo, o carimbo deixa de valer. O carimbo guarda quanto a execução demorou.
#
# Uma execução roda por vez na máquina, de run ou de queue, por ordem de chegada.
# Quem é cortado enquanto espera tem 10 minutos para rodar o mesmo comando, na
# mesma pasta, e voltar ao lugar que tinha. Enquanto não volta, os outros passam.
# O run roda na raiz do repositório. O queue roda na pasta atual.
#
# Saída: 0 passou ou já tinha passado; 3 o código mudou durante a execução;
# 4 sem carimbo (status); 64 uso errado; qualquer outro valor é o do comando.

set -euo pipefail

usage() {
  sed -n '2,21p' "$0" | sed 's/^# \{0,1\}//'
  exit 64
}

[ $# -ge 3 ] || usage
mode=$1
[ "$2" = "--" ] || usage
shift 2
case "$mode" in status | run | queue) ;; *) usage ;; esac

hash_stdin() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum | cut -c1-40; else shasum -a 256 | cut -c1-40; fi
}

# Uma senha é uma pasta numerada. A de quem morreu rodando sai da fila. A de quem
# morreu esperando fica guardada por 10 minutos, sem segurar os outros.
alive() {
  local owner
  owner=$(cat "$1/pid" 2>/dev/null || true)
  if [ -n "$owner" ]; then
    kill -0 "$owner" 2>/dev/null && return 0
  elif [ -z "$(find "$1" -maxdepth 0 -mmin +1 2>/dev/null)" ]; then
    return 0 # acabou de nascer e ainda não escreveu o pid
  fi
  if [ -e "$1/running" ] || [ -n "$(find "$1" -maxdepth 0 -mmin +10 2>/dev/null)" ]; then rm -rf "$1"; fi
  return 1
}

# Quem roda libera a vez ao sair. Quem só esperava deixa o lugar guardado.
leave() {
  if [ -e "$ticket/running" ]; then rm -rf "$ticket"; fi
}

# Espera a vez, por ordem de chegada.
take_turn() {
  local queue="${TMPDIR:-/tmp}/lugom-heavy-check.queue" n=0 other ahead running key t0
  mkdir -p "$queue"
  key=$(printf '%s\n' "$PWD" "$@" | hash_stdin)
  ticket=""
  for other in "$queue"/*/; do
    [ -d "$other" ] || continue
    other=${other%/}
    if [ "$(cat "$other/key" 2>/dev/null)" = "$key" ] && ! alive "$other" &&
      mkdir "$other/back.$(cat "$other/pid" 2>/dev/null)" 2>/dev/null; then
      ticket=$other
      echo "heavy-check: voltou para o lugar que tinha na fila."
      break
    fi
    other=${other##*/}; [ "$((10#$other))" -gt "$n" ] && n=$((10#$other))
  done
  if [ -z "$ticket" ]; then
    until n=$((n + 1)) && ticket="$queue/$(printf '%08d' "$n")" && mkdir "$ticket" 2>/dev/null; do :; done
  fi
  echo $$ >"$ticket/pid"
  echo "$key" >"$ticket/key"
  trap leave EXIT
  t0=$(date +%s)
  while :; do
    ahead=0 running=0
    for other in "$queue"/*/; do
      other=${other%/}
      [ "$other" != "$ticket" ] && [ -d "$other" ] && alive "$other" || continue
      if [ -e "$other/running" ]; then running=$((running + 1)); elif [[ "$other" < "$ticket" ]]; then ahead=$((ahead + 1)); fi
    done
    if [ "$running" -eq 0 ] && [ "$ahead" -eq 0 ]; then
      # Marca e confere de novo: outro pode ter entrado no meio, e os dois rodariam juntos.
      [ -e "$ticket/running" ] && break
      touch "$ticket/running"
      continue
    fi
    rm -f "$ticket/running"
    [ -n "${told:-}" ] || echo "heavy-check: na fila, com $((running + ahead)) na frente. Se a espera for cortada, rode o mesmo comando de novo: o lugar fica guardado."
    told=1
    touch "$ticket" # quem esperou muito também guarda o lugar
    sleep 2
  done
  [ -z "${told:-}" ] || echo "heavy-check: a vez chegou depois de $(($(date +%s) - t0)) s."
  return 0
}

if [ "$mode" = "queue" ]; then
  take_turn "$@"
  status=0
  # Cada comando depois de um --also roda, mesmo que o anterior falhe: o erro de
  # tipo não esconde o de lint. A saída é a do primeiro que falhou.
  cmd=()
  run_one() {
    local code=0
    [ "${#cmd[@]}" -gt 0 ] || return 0
    "${cmd[@]}" || code=$?
    [ "$code" -eq 0 ] || echo "heavy-check: falhou com código $code: ${cmd[*]}"
    [ "$status" -ne 0 ] || status=$code
    cmd=()
  }
  for arg in "$@"; do
    if [ "$arg" = "--also" ]; then run_one; else cmd+=("$arg"); fi
  done
  run_one
  exit "$status"
fi

root=$(git rev-parse --show-toplevel)
cd "$root"
common=$(cd "$(git rev-parse --git-common-dir)" && pwd)
stamps="$common/lugom/heavy-check"
mkdir -p "$stamps"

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

take_turn "$@"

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

#!/usr/bin/env bash
# Espera um Android aceitar comandos. Serve para o virtual com ou sem aceleração e para o do cabo.
# Uso: android-ready.sh [--serial <aparelho>] [--timeout <segundos>]     O prazo padrão é de 900 s.
# Saída: 0 quando está pronto; 1 quando o prazo acaba; 2 quando não pôde começar.
#
# Pronto = o sistema disse que terminou de ligar, os serviços de pacotes e de atividades respondem e o
# processo do sistema é o mesmo em três leituras seguidas. Um sinal só engana em máquina lenta: os
# serviços respondem antes do fim da partida, e o aviso do fim continua lá quando o sistema cai.
set -uo pipefail
serial=""; limite=900
while [ $# -gt 0 ]; do
  case "$1" in
    --serial) [ $# -ge 2 ] || exit 2; serial=$2; shift 2 ;;
    --timeout) [ $# -ge 2 ] || exit 2; limite=$2; shift 2 ;;
    *) echo "uso: android-ready.sh [--serial <aparelho>] [--timeout <segundos>]" >&2; exit 2 ;;
  esac
done
case "$limite" in ''|*[!0-9]*) echo "android-ready: --timeout pede um número de segundos" >&2; exit 2 ;; esac
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
adb=$(command -v adb || { [ -x "$sdk/platform-tools/adb" ] && echo "$sdk/platform-tools/adb"; })
[ -n "$adb" ] || { echo "android-ready: não achei o adb; ponha no PATH ou defina ANDROID_HOME" >&2; exit 2; }
# O macOS não tem o comando timeout. O perl faz o mesmo papel e já vem nos dois sistemas.
prazo() { perl -e 'alarm shift @ARGV; exec @ARGV' 20 "$@"; }
le() {
  prazo "$adb" ${serial:+-s "$serial"} shell \
    'echo "ligou=$(getprop sys.boot_completed)"; service check package; service check activity; echo "sistema=$(pidof system_server)"' \
    2>&1 </dev/null | tr -d '\r'
}

inicio=$SECONDS; anterior=""; iguais=0; ultimo=""
while :; do
  r=$(le); pid=$(sed -n 's/^sistema=//p' <<<"$r")
  if grep -q '^ligou=1' <<<"$r" && grep -q 'package: found' <<<"$r" && grep -q 'activity: found' <<<"$r" && [ -n "$pid" ]; then
    [ "$pid" = "$anterior" ] && iguais=$((iguais + 1)) || iguais=1
    anterior=$pid; estado="respondendo"
  else
    iguais=0
    # A linha do sistema é a última. Sem ela, o prazo cortou a leitura no meio, e nada caiu.
    if grep -q '^ligou=1' <<<"$r" && ! grep -q '^sistema=' <<<"$r"; then estado="ligado, mas demora a responder"
    elif grep -q '^ligou=1' <<<"$r"; then estado="o sistema caiu e está voltando"
    elif grep -q 'package: found' <<<"$r"; then estado="serviços de pé, ainda ligando"
    elif grep -q '^ligou=' <<<"$r"; then estado="ligando"
    elif grep -q 'more than one' <<<"$r"; then echo "android-ready: há mais de um aparelho; passe --serial" >&2; exit 2
    else estado="aparelho ainda fora"; fi
  fi
  t=$((SECONDS - inicio))
  [ "$estado" = "$ultimo" ] || echo "${t}s $estado"; ultimo=$estado
  [ "$iguais" -ge 3 ] && { echo "${t}s pronto"; exit 0; }
  [ "$t" -ge "$limite" ] && { echo "${t}s não ficou pronto: $estado"; exit 1; }
  sleep 3
done

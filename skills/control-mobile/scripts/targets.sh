#!/usr/bin/env bash
# Diz em que esta máquina consegue abrir um aplicativo de celular, do mais real ao menos real.
# Só lê: não instala, não liga nada e não fala com a internet.
# Uso: targets.sh        Saída: 0 quando há pelo menos um alvo pronto; 1 quando não há nenhum.
set -uo pipefail
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
[ -n "$sdk" ] || for d in "$HOME/Library/Android/sdk" "$HOME/Android/Sdk" "${LOCALAPPDATA:-}/Android/Sdk"; do [ -d "$d" ] && sdk="$d" && break; done
tem() { command -v "$1" >/dev/null 2>&1; }
acha() { if tem "$1"; then command -v "$1"; elif [ -n "$sdk" ] && [ -x "$sdk/$2" ]; then echo "$sdk/$2"; fi; }
# O macOS não tem o comando timeout. O perl faz o mesmo papel e já vem nos dois sistemas.
prazo() { perl -e 'alarm shift @ARGV; exec @ARGV' 10 "$@" 2>/dev/null </dev/null; }
conta() { grep -cE "$1" || true; }
prontos=0
diz() { printf '%-22s %-7s %s\n' "$1" "$2" "$3"; [ "$2" = pronto ] && prontos=$((prontos + 1)); return 0; }

if tem xcrun; then
  # O Xcode 27 lista o simulador junto com o celular.
  n=$(prazo xcrun devicectl list devices | grep -v 'simulated' | conta '(^|[^a-z])(connected|available \(paired\))')
  if [ "$n" -gt 0 ]; then diz "iPhone no cabo" pronto "$n pareado(s)"; else diz "iPhone no cabo" falta "nenhum pareado"; fi
  # Pelo tipo, e não pelo nome: o simulador pode ter um nome próprio.
  n=$(prazo xcrun simctl list devices available -j | conta 'SimDeviceType\.iPhone')
  if [ "$n" -gt 0 ]; then diz "simulador de iPhone" pronto "$n modelo(s) instalado(s)"
  elif [ "$(prazo xcrun simctl list runtimes available -j | conta 'SimRuntime\.iOS')" -gt 0 ]; then diz "simulador de iPhone" falta "nenhum aparelho criado, e xcrun simctl create cria um"
  else diz "simulador de iPhone" falta "instale a plataforma iOS no Xcode"; fi
else
  diz "iPhone e simulador" falta "só em macOS com o Xcode; use o computador do usuário ou um simulador remoto"
fi

adb=$(acha adb platform-tools/adb); emulador=$(acha emulator emulator/emulator); lista=""
[ -z "$adb" ] || lista=$(prazo "$adb" devices | tail -n +2)
n=$(grep -v '^emulator-' <<<"$lista" | conta '[[:space:]]device$')
if [ "$n" -gt 0 ]; then diz "Android no cabo" pronto "$n conectado(s)"
elif [ "$(conta 'unauthorized' <<<"$lista")" -gt 0 ]; then diz "Android no cabo" falta "aceite a depuração na tela do celular"
else diz "Android no cabo" falta "nenhum conectado"; fi

if [ -z "$emulador" ]; then
  if [ "$(uname -s)" = Linux ] && [ ! -e /dev/kvm ]; then modo="esta máquina não tem aceleração"; else modo="esta máquina pode ter aceleração"; fi
  diz "Android virtual" falta "sem o SDK do Android, que android-virtual.sh --install baixa; $modo"
else
  if prazo "$emulador" -accel-check >/dev/null; then modo="com aceleração"; else modo="SEM aceleração: leva minutos para ligar, serve para a prova"; fi
  n=$(prazo "$emulador" -list-avds | grep -v '|' | conta '.')
  if [ "$(conta '^emulator-' <<<"$lista")" -gt 0 ]; then diz "Android virtual" pronto "ligado, $modo"
  elif [ "$n" -gt 0 ]; then diz "Android virtual" pronto "$n aparelho(s) criado(s), $modo"
  else diz "Android virtual" falta "nenhum aparelho criado, e android-virtual.sh cria um, $modo"; fi
fi
[ "$prontos" -gt 0 ]

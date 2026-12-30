#!/usr/bin/env bash
# Liga um Android virtual e só termina quando ele aceita comandos. Rode em segundo plano.
#
# Uso: android-virtual.sh [--install] [--patch-image] [--api <nível>] [--full] [--window]
#   --install      baixa o que falta do SDK do Android, cerca de 1,2 GB, e aceita as licenças dele.
#                  Pede 10 GB livres no disco durante a instalação
#   --patch-image  sem aceleração, aumenta os prazos do Android na imagem do SDK, que outros projetos usam
#   --api          nível do Android. O padrão é 34, o Android 14
#   --full         imagem completa, com teclado, barra do sistema e configurações
#   --window       mostra a janela do aparelho
#
# Peça o OK do usuário antes de --install e de --patch-image. Quando falta uma delas, o script para e diz.
#
# Usa o SDK de ANDROID_HOME ou da pasta padrão do Android Studio. Se já houver um Android virtual ligado,
# usa esse, e só mexe nos ajustes de um aparelho que ele mesmo criou. O aparelho continua ligado quando o
# script termina: a última linha diz como desligar.
# Saída: 0 pronto; 1 não ficou pronto; 2 falta algo nesta máquina, e a mensagem diz o quê.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
api=34 kind=aosp_atd install=no patch=no window=no
say() { echo "android-virtual: $*"; }
fail() { echo "android-virtual: $*" >&2; exit 2; }
while [ $# -gt 0 ]; do
  case "$1" in
    --install) install=yes; shift ;;
    --patch-image) patch=yes; shift ;;
    --api) [ $# -ge 2 ] || fail "--api pede um número"; api=$2; shift 2 ;;
    --full) kind=default; shift ;;
    --window) window=yes; shift ;;
    *) sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2 ;;
  esac
done

case "$(uname -s)" in
  Linux) system=linux folder="$HOME/Android/Sdk" ;;
  Darwin) system="mac_$(uname -m)" folder="$HOME/Library/Android/sdk" ;;
  *) fail "este script só conhece Linux e macOS. No Windows, crie e ligue o aparelho pelo Android Studio e rode android-ready.sh" ;;
esac
export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$folder}}"
export ANDROID_AVD_HOME="${ANDROID_AVD_HOME:-$HOME/.android/avd}"
case "$(uname -m)" in arm64 | aarch64) cpu=arm64-v8a ;; *) cpu=x86_64 ;; esac
image="system-images/android-$api/$kind/$cpu" avd="lugom-$api-$kind"
adb="$ANDROID_HOME/platform-tools/adb" emulator="$ANDROID_HOME/emulator/emulator"
tools="$ANDROID_HOME/cmdline-tools/latest/bin" log="${TMPDIR:-/tmp}/$avd.log"

# As ferramentas do Android falam muito. O que elas dizem só aparece quando uma falha.
quiet() { "$@" >>"$log" 2>&1 || { tail -5 "$log" >&2; fail "falhou: $*. O registro está em $log"; }; }

# Baixa as ferramentas do SDK. O nome do arquivo muda a cada versão, e o catálogo do Google diz o de hoje.
get_tools() {
  local site=https://dl.google.com/android/repository name tmp
  command -v java >/dev/null || fail "falta o Java, versão 17 ou mais nova"
  command -v unzip >/dev/null || fail "falta o unzip"
  name=$(curl -fsS "$site/repository2-3.xml" | tr -d '\n' | grep -oE 'path="cmdline-tools;latest".*' |
    grep -oE "commandlinetools-$system-[0-9]+_latest\.zip" | sed -n 1p)
  [ -n "$name" ] || fail "não achei as ferramentas no catálogo do SDK"
  tmp=$(mktemp -d)
  curl -fsS -o "$tmp/tools.zip" "$site/$name"
  unzip -q "$tmp/tools.zip" -d "$tmp"
  mkdir -p "$ANDROID_HOME/cmdline-tools"
  mv "$tmp/cmdline-tools" "$ANDROID_HOME/cmdline-tools/latest"
  rm -rf "$tmp"
}

serial=""
[ ! -x "$adb" ] || serial=$("$adb" devices | awk '/^emulator-/ { print $1; exit }')
if [ -z "$serial" ]; then
  : >"$log"
  missing=()
  [ -x "$tools/avdmanager" ] || missing+=(cmdline-tools)
  [ -x "$adb" ] || missing+=(platform-tools)
  [ -x "$emulator" ] || missing+=(emulator)
  [ -d "$ANDROID_HOME/$image" ] || missing+=("$image")
  if [ "${#missing[@]}" -gt 0 ]; then
    [ "$install" = yes ] || fail "falta em $ANDROID_HOME: ${missing[*]}. Peça o OK do usuário para baixar e aceitar as licenças, e rode de novo com --install."
    say "baixando: ${missing[*]}"
    [ -x "$tools/sdkmanager" ] || get_tools
    # O comando android substitui o sdkmanager. Um SDK mais antigo só tem o segundo, que separa o nome com ";".
    if [ -x "$tools/android" ]; then
      quiet "$tools/android" --no-metrics --sdk="$ANDROID_HOME" sdk install platform-tools emulator "$image" </dev/null
    else
      (yes 2>/dev/null || true) | quiet "$tools/sdkmanager" platform-tools emulator "${image//\//;}"
    fi
    # A imagem chega com vários GB de zeros. No Linux dá para devolver esse espaço ao disco.
    ! command -v fallocate >/dev/null || find "$ANDROID_HOME/system-images" -name system.img -exec fallocate --dig-holes {} \;
    say "instalado em $SECONDS s"
  fi

  if [ ! -d "$ANDROID_AVD_HOME/$avd.avd" ]; then
    mkdir -p "$ANDROID_AVD_HOME"
    echo no | quiet "$tools/avdmanager" --silent create avd --name "$avd" --package "${image//\//;}" --device pixel_4
    # O arquivo aceita a última linha de cada chave. Menos pixels e memória encurtam a partida sem aceleração.
    printf '%s\n' hw.lcd.width=720 hw.lcd.height=1560 hw.lcd.density=320 hw.ramSize=3072 hw.cpu.ncore=2 \
      hw.camera.back=none hw.camera.front=none hw.audioInput=no hw.audioOutput=no >>"$ANDROID_AVD_HOME/$avd.avd/config.ini"
  fi

  options=(-avd "$avd" -no-audio -no-boot-anim -no-metrics -no-snapshot)
  [ "$window" = yes ] || options+=(-no-window -gpu swiftshader_indirect)
  if ! "$emulator" -accel-check >/dev/null 2>&1; then
    export ANDROID_I_WANT_MY_TCG=yes
    options+=(-accel off)
    # Lento assim, o Android estoura os próprios prazos, derruba um serviço e reinicia. Esta propriedade existe
    # para aparelho emulado e multiplica os prazos. Ela só vale se estiver aqui antes da primeira partida.
    prop="$ANDROID_HOME/$image/data/local.prop"
    if [ "${api%%.*}" -lt 31 ]; then
      say "o Android 11 e os mais antigos não aceitam prazo maior e podem não estabilizar"
    elif ! grep -qs ro.hw_timeout_multiplier "$prop"; then
      [ "$patch" = yes ] || fail "sem aceleração, falta aumentar os prazos do Android em $prop. Outros projetos usam essa imagem: peça o OK do usuário e rode de novo com --patch-image."
      printf '\nro.hw_timeout_multiplier=50\n' >>"$prop"
    fi
    say "sem aceleração: ligar leva de 8 a 10 minutos"
  fi
  nohup "$emulator" "${options[@]}" >>"$log" 2>&1 </dev/null &
  pid=$!
  until serial=$("$adb" devices | awk '/^emulator-/ { print $1; exit }') && [ -n "$serial" ]; do
    kill -0 "$pid" 2>/dev/null || { tail -3 "$log" >&2; say "o emulador fechou. O registro está em $log" >&2; exit 1; }
    sleep 2
  done
fi

PATH="$ANDROID_HOME/platform-tools:$PATH" "$here/android-ready.sh" --serial "$serial" --timeout 1200

name=$("$adb" -s "$serial" shell getprop ro.boot.qemu.avd_name | tr -d '\r')
case "$name" in
  lugom-*)
    # Sem animação os toques não se perdem.
    "$adb" -s "$serial" shell 'for k in window_animation_scale transition_animation_scale animator_duration_scale; do
      settings put global $k 0; done; svc bluetooth disable' >/dev/null ;;
  *) say "o aparelho $name já estava ligado e fica com os ajustes dele" ;;
esac
case "$name" in
  lugom-*-aosp_atd)
    # A imagem leve não desenha, para poupar processador, e a foto sairia vazia.
    "$adb" -s "$serial" root >/dev/null
    "$adb" -s "$serial" wait-for-device shell setprop debug.hwui.drawing_enabled 1 ;;
esac
say "pronto em $SECONDS s. Para desligar: $adb -s $serial emu kill"

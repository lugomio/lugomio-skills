#!/usr/bin/env bash
# Gera dist/<skill>.zip para cada skill de skills/resources (formato de upload do
# ChatGPT e do Claude; as skills de dev e principles só funcionam dentro do plugin):
# uma pasta de topo com o nome da skill contendo o SKILL.md.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
node "$root/scripts/validate.mjs"

rm -rf "$root/dist"
mkdir -p "$root/dist"

cd "$root/skills/resources"
count=0
for dir in */; do
  [ -f "${dir}SKILL.md" ] || continue
  name="${dir%/}"
  # -X omite atributos extras do sistema de arquivos (uid/gid) do zip
  zip -qrX "$root/dist/$name.zip" "$name" -x '*.DS_Store'
  echo "dist/$name.zip"
  count=$((count + 1))
done
echo "✔ $count pacote(s) gerado(s)"

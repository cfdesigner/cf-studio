#!/bin/bash
# Instala o programa `tsrct` (Tesseract, Mirage) neste ambiente Linux. Não vai para o Git (165 MB).
# Uso: bash scripts/instalar-tsrct.sh   (leva ~1 min; precisa de github.com e apt liberados)
# Licença proprietária da Mirage: .claude/skills/tesseract-video/references/TERMS-MIRAGE.md
set -euo pipefail
V=$(tr -d '[:space:]' < "$(dirname "$0")/../.claude/skills/tesseract-video/references/cli-version.txt")
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT
U=https://github.com/mirage-hq/tesseract/releases/download/v$V
N=tesseract-$V-linux-x86_64.zip
curl -fL -s -o "$D/$N" "$U/$N"; curl -fL -s -o "$D/$N.sha256" "$U/$N.sha256"
(cd "$D" && echo "$(cut -d' ' -f1 "$N.sha256")  $N" | sha256sum -c -)
unzip -q "$D/$N" -d "$D/ex"; bash "$D"/ex/*/install.sh
T="${XDG_DATA_HOME:-$HOME/.local/share}/Tesseract/bin/tsrct"
"$T" telemetry disable   # privacidade: nunca ligar a telemetria
# Renderização por software (Vulkan lavapipe) e áudio; o FFmpeg do sistema exporta o H.264
if [ ! -f /usr/share/vulkan/icd.d/lvp_icd.json ]; then
  apt-get update -qq && apt-get install -y -qq mesa-vulkan-drivers libasound2t64 ffmpeg
fi
"$T" --version
echo "Exportar MP4: $T export --project X.tsrct --output X.mp4 --encoder-backend external-ffmpeg-command --ffmpeg-path /usr/bin/ffmpeg"

#!/usr/bin/env bash
# Instala o CLI da skill rea-video num venv (fora do Git). Uso: bash scripts/instalar-rea-video.sh
# Depois: /opt/rea-venv/bin/rea-video --lang en decompose video.mp4 -o out/rea
set -e
V=${REA_VENV:-/opt/rea-venv}
python3 -m venv "$V"
"$V/bin/pip" install -q "rea-video @ git+https://github.com/JuneYaooo/rea-video"
"$V/bin/rea-video" --help | head -3

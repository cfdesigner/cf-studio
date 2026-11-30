#!/usr/bin/env bash
# Gera os zips das skills de .claude/skills/ em skills-para-baixar/
# Uso: bash scripts/empacotar-skills.sh
set -e
cd "$(dirname "$0")/.."
OUT=skills-para-baixar
rm -rf "$OUT/individuais" "$OUT/todas-as-skills.zip"
mkdir -p "$OUT/individuais"
(cd .claude/skills && for d in */; do n=${d%/}; [ -f "$n/SKILL.md" ] && zip -qr "../../$OUT/individuais/$n.zip" "$n" -x '*/__pycache__/*' -x '*/node_modules/*'; done)
(cd .claude/skills && zip -qr "../../$OUT/todas-as-skills.zip" . -x '*/__pycache__/*' -x '*/node_modules/*')
echo "Zips gerados em $OUT/"

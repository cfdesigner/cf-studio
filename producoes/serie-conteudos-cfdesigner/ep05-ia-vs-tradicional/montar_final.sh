#!/usr/bin/env bash
# Vídeo final da transformação do ep. 05 (1080x1920, 24 fps, 10,5 s): morph + fecho do CFDesigner + música + efeitos.
# Pré-requisitos: public/entrada/ep05/morph.mp4 (saída de montar_morph.py --deslocamento 0.35 --janela 24) e sfx-transformacao.wav
set -e
cd "$(dirname "$0")/../../.."
npx remotion render Ep05Final out/ep05-final-mudo.mp4 --muted --browser-executable=/opt/pw-browsers/chromium
D=producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional
# música (já cortada do 1o som, 10,5 s) com fade; efeitos a -9 dB por baixo; loudnorm -14 LUFS
ffmpeg -y -i $D/musica-transformacao.mp3 -i $D/sfx-transformacao.wav -filter_complex \
"[0:a]afade=t=in:d=0.3,afade=t=out:st=9.2:d=1.3,volume=-1dB,aformat=channel_layouts=stereo:sample_rates=48000[m];[1:a]volume=-9dB,apad=whole_dur=10.5,aformat=channel_layouts=stereo:sample_rates=48000[s];[m][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
-map "[a]" -c:a pcm_s16le -ar 48000 out/ep05-mix.wav
ffmpeg -y -i out/ep05-final-mudo.mp4 -i out/ep05-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/ep05-transformacao-final.mp4

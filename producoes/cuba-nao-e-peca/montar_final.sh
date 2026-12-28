#!/bin/bash
# Monta o filme inteiro. Uso: bash montar_final.sh <pasta com s2,s5..s10,c1mapa,c4 .mp4> <som.wav> <saida.mp4>
S=$1; E="$(dirname "$0")/../../public/entrada/cuba"; n="setpts=PTS-STARTPTS,setsar=1,format=yuv420p,settb=1/24,fps=24"
f="[0:v]trim=end_frame=60,$n[a];[1:v]$n[b];[2:v]trim=end_frame=63,$n[c];[3:v]trim=end_frame=50,$n[d];"
for i in 4 5 6 7 8 9; do f="$f[$i:v]$n[v$i];"; done
x(){ f="$f[$1][$2]xfade=fade:duration=$(python3 -c "print($3/24)"):offset=$(python3 -c "print($4/24)")[$5];"; }
f="$f[a][b]concat=n=2:v=1:a=0,settb=1/24,fps=24[ab];"
x ab c 10 134 x1; x x1 d 6 191 x2; x x2 v4 6 235 x3; x x3 v5 6 293 x4; x x4 v6 6 347 x5; x x5 v7 8 456 x6; x x6 v8 8 502 x7; x x7 v9 8 575 v
ffmpeg -v error -y -i $S/c1mapa.mp4 -i $S/s2.mp4 -ss 0.992 -i "$E/cena-3-v2.mp4" -ss 0.275 -i $S/c4.mp4 -i $S/s5.mp4 -i $S/s6.mp4 -i $S/s7.mp4 -i $S/s8.mp4 -i $S/s9.mp4 -i $S/s10.mp4 -i "$2" -filter_complex "${f%;}" -map "[v]" -map 10:a -af "${AF:-anull}" -t 25.2917 -c:v libx264 -crf 14 -preset medium -c:a aac -b:a 256k -movflags +faststart "$3"

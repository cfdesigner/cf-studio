#!/bin/bash
# Look "clean + bokeh + névoa verde": uso: lut.sh entrada saida [crf] [ss] [frames]
IN="$1"; OUT="$2"; CRF="${3:-6}"; EXTRA=()
[ -n "$4" ] && EXTRA+=(-ss "$4"); [ -n "$5" ] && OUTX=(-frames:v "$5")
ffmpeg -v error -y "${EXTRA[@]}" -i "$IN" -filter_complex "
[0:v]hqdn3d=2.5:2:4:4,unsharp=5:5:0.6:5:5:0,format=gbrp,curves=r='0/0.035 0.5/0.47 1/0.93':g='0/0.07 0.5/0.52 1/0.99':b='0/0.04 0.5/0.44 1/0.88',eq=saturation=0.88:contrast=0.97,format=yuv444p,split=4[a][b][c][d];
[b]lutyuv=y='clip((val-150)*2.2,0,255)':u=128:v=128,gblur=sigma=30[glow];
[c]gblur=sigma=45[fog];
[d]gblur=sigma=9[bl];
[a][glow]blend=c0_expr='255-(255-A)*(255-B*0.5)/255':c1_expr='A-(B-16)*0.07':c2_expr='A-(B-16)*0.06'[g1];
[g1][fog]blend=c0_expr='255-(255-A)*(255-B*0.14)/255':c1_expr='A-(B-16)*0.025':c2_expr='A-(B-16)*0.02'[g2];
color=c=black:s=1080x1920:r=24,format=gray,geq=lum='clip(255*pow(hypot((X/W-0.5)*1.1,(Y/H-0.5)*0.62)/0.62,2.2),0,255)',format=yuv444p[mask];
[g2][bl][mask]maskedmerge,format=yuv420p[outv]
" -map "[outv]" -map 0:a? -c:v libx264 -crf $CRF -preset slow "${OUTX[@]}" -c:a copy -shortest "$OUT"

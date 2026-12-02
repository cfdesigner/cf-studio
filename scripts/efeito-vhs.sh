#!/bin/bash
# Efeito VHS (pós-processamento): uso: efeito-vhs.sh entrada.mp4 saida.mp4 [crf] [inicio_s] [duracao_s]
# Aberração cromática, croma borrado, scanlines, ruído, ondulação horizontal e faixa de "tracking" que sobe.
IN="$1"; OUT="$2"; CRF="${3:-8}"; A=(); [ -n "$4" ] && A+=(-ss "$4"); [ -n "$5" ] && A+=(-t "$5")
ffmpeg -v error -y "${A[@]}" -i "$IN" -vf "
format=yuv444p,
geq=lum='lum(X+2.2*sin(Y/70+T*5)+if(lt(abs(Y-H*(1-mod(T*0.22,1.4))),38),26*sin(Y*0.9+T*40),0),Y)':cb='cb(X+2.2*sin(Y/70+T*5)+if(lt(abs(Y-H*(1-mod(T*0.22,1.4))),38),26*sin(Y*0.9+T*40),0)+5,Y)':cr='cr(X+2.2*sin(Y/70+T*5)+if(lt(abs(Y-H*(1-mod(T*0.22,1.4))),38),26*sin(Y*0.9+T*40),0)-5,Y)',
gblur=sigma=0.9:planes=1,gblur=sigma=3.5:planes=6,
format=gbrp,rgbashift=rh=-4:bh=4:gv=1,
format=yuv444p,
eq=saturation=1.18:contrast=0.94:brightness=0.015,
geq=lum='lum(X,Y)*(0.80+0.20*lt(mod(Y,4),2))+5':cb='cb(X,Y)':cr='cr(X,Y)',
noise=alls=11:allf=t,
format=yuv420p" -c:v libx264 -crf $CRF -preset slow -c:a copy "$OUT"

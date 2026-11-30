#!/usr/bin/env python3
"""Efeitos sonoros da transformação do ep. 05 (sintetizados, sem API). Saída: WAV estéreo 48 kHz de 8 s.
Três trocas (2 s, 4 s, 6 s): você -> robô -> alienígena -> você. Tudo suave e baixo, sem cliques (todo som tem fade).
Uso: python3 gerar_sfx_transformacao.py <saida.wav> [--pico -24]"""
import sys, wave, numpy as np
saida=sys.argv[1]; pico=-24.0
if "--pico" in sys.argv: pico=float(sys.argv[sys.argv.index("--pico")+1])
SR=48000; D=8.0; n=int(SR*D); t=np.arange(n)/SR
rng=np.random.default_rng(11)
def env(t0,dur,a=0.5,r=0.5):
    x=np.zeros(n); i0=int(t0*SR); m=int(dur*SR); k=np.arange(m)/m
    e=np.where(k<a,np.sin(np.pi*0.5*k/a)**2,np.cos(np.pi*0.5*(k-a)/(1-a)*1)**2*0+np.cos(np.pi*0.5*(k-a)/(1-a))**2)
    x[i0:i0+m]=e[:max(0,n-i0)] if i0+m>n else e; return x
def lp(x,f):   # passa-baixa de 1 polo, frequência variável por amostra
    y=np.zeros_like(x); s=0.0
    for i in range(len(x)):
        a=1-np.exp(-2*np.pi*f[i]/SR); s+=a*(x[i]-s); y[i]=s
    return y
def whoosh(t0,dur,f0,f1,nivel):
    e=env(t0,dur,0.55); i0=int(t0*SR); m=int(dur*SR)
    ruido=rng.standard_normal(n)
    f=np.full(n,f0,float); k=np.clip((np.arange(n)-i0)/m,0,1)
    f=f0+(f1-f0)*np.sin(np.pi*k)       # sobe e desce
    return lp(lp(lp(ruido,f),f),f)*e*nivel*6
def tom(t0,dur,freqs,nivel,tremolo=0):
    e=env(t0,dur,0.5); x=np.zeros(n)
    for f,g in freqs: x+=g*np.sin(2*np.pi*f*t)
    if tremolo: x*=1+0.35*np.sin(2*np.pi*tremolo*t)
    return x*e*nivel
def glis(t0,dur,fa,fb,nivel):
    e=env(t0,dur,0.5); k=np.clip((t-t0)/dur,0,1); f=fa*(fb/fa)**k
    return np.sin(2*np.pi*np.cumsum(f)/SR)*e*nivel
L=np.zeros(n); R=np.zeros(n)
# 1) você -> robô (2 s): sopro filtrado + sub grave + toque metálico sutil (parciais inarmônicos)
w=whoosh(1.5,1.1,500,2600,1.0); L+=w*0.9; R+=w*1.0
s=tom(1.55,1.0,[(55,1.0),(110,0.4)],0.55); L+=s; R+=s
m=tom(1.7,1.0,[(1180,0.5),(1890,0.35),(2740,0.2)],0.05,tremolo=7); L+=m*0.8; R+=m
# 2) robô -> alienígena (4 s): sopro mais aberto + glissando agudo etéreo
w=whoosh(3.5,1.1,700,3600,0.9); L+=w; R+=w*0.9
g=glis(3.55,1.0,420,1250,0.10); L+=g*0.7; R+=g
p=tom(3.6,1.0,[(220,0.6),(330,0.4)],0.10,tremolo=4); L+=p; R+=p*0.8
# 3) alienígena -> você (6 s): sopro quente e grave + acorde suave que "pousa"
w=whoosh(5.5,1.2,300,1500,0.8); L+=w*0.9; R+=w
a=tom(5.65,1.5,[(130.8,0.6),(196,0.45),(261.6,0.4)],0.14); L+=a; R+=a
s=tom(5.55,1.0,[(55,1.0)],0.45); L+=s; R+=s
# fade geral nas pontas (sem corte seco)
fio=np.minimum(1,np.minimum(t/0.15,(D-t)/0.35)); L*=fio; R*=fio
x=np.stack([L,R],1); x/= (np.abs(x).max()+1e-9); x*=10**(pico/20)
pcm=(np.clip(x,-1,1)*32767).astype(np.int16)
with wave.open(saida,"wb") as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pcm.tobytes())
print("ok",saida,"pico",pico,"dBFS")

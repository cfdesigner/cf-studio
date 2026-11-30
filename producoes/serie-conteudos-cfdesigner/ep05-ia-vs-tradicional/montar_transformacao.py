#!/usr/bin/env python3
"""Monta o clipe da transformação do ep. 05: você -> alienígena -> robô -> você, 2 s cada, com glitch nos cortes.
Uso (Python do venv do recorte, com opencv): /opt/recorte-venv/bin/python montar_transformacao.py <eu.mp4> <alien.mp4> <robo.mp4> <saida.mp4> [--estilo a|b]
Os três clipes têm o mesmo movimento (motion control), então o corte cai no mesmo instante de cada um.
Estilo a: cores separadas (RGB) + fatias deslocadas. Estilo b: fatias fortes + piscada branca + 'soco' de zoom."""
import argparse, subprocess, numpy as np, cv2, os, tempfile
ap=argparse.ArgumentParser(); ap.add_argument("eu"); ap.add_argument("alien"); ap.add_argument("robo"); ap.add_argument("saida"); ap.add_argument("--estilo",default="a"); ap.add_argument("--ordem",default="eu,alien,robo,eu")
a=ap.parse_args()
W,H,FPS=1080,1920,24
def frames(path):
    p=subprocess.run(["ffmpeg","-v","error","-i",path,"-vf",f"scale={W}:{H}:flags=lanczos,fps={FPS}","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True)
    return np.frombuffer(p.stdout,np.uint8).reshape(-1,H,W,3)
src=[frames(a.eu),frames(a.alien),frames(a.robo)]
N=min(len(s) for s in src); N=min(N,8*FPS)
seg=2*FPS                       # 48 quadros por trecho
ordem=[{'eu':0,'alien':1,'robo':2}[x] for x in a.ordem.split(',')]   # padrão: eu, alien, robô, eu
cuts=[seg,2*seg,3*seg]
G=4                             # quadros de glitch antes e depois do corte
rng=np.random.default_rng(7)
def base(i):
    k=min(i//seg,3); return src[ordem[k]][i]
def glitch(img,inten,t):
    out=img.copy()
    if a.estilo=="a":
        d=int(34*inten)
        out[...,0]=np.roll(img[...,0],d,axis=1); out[...,2]=np.roll(img[...,2],-d,axis=1)
        for _ in range(int(7*inten)+1):
            y=rng.integers(0,H-60); h=rng.integers(20,150); s=int(rng.integers(-130,130)*inten)
            out[y:y+h]=np.roll(out[y:y+h],s,axis=1)
        sc=(rng.random((H,1,1))<0.04*inten); out=np.where(sc,255-out//3,out).astype(np.uint8)
    else:
        for _ in range(int(11*inten)+2):
            y=rng.integers(0,H-80); h=rng.integers(30,260); s=int(rng.integers(-220,220)*inten)
            out[y:y+h]=np.roll(out[y:y+h],s,axis=1)
        d=int(18*inten); out[...,0]=np.roll(out[...,0],d,axis=0); out[...,1]=np.roll(out[...,1],-d,axis=1)
        z=1+0.07*inten; M=cv2.getRotationMatrix2D((W/2,H/2),0,z); out=cv2.warpAffine(out,M,(W,H),borderMode=cv2.BORDER_REFLECT)
        out=np.clip(out.astype(np.int16)+int(70*inten*(1 if t==0 else 0.3)),0,255).astype(np.uint8)
    return out
tmp=tempfile.mkdtemp(); vid=os.path.join(tmp,"v.mp4")
enc=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-crf","14","-preset","slow","-pix_fmt","yuv420p",vid],stdin=subprocess.PIPE)
for i in range(N):
    img=base(i); near=[abs(i-c) for c in cuts]; m=min(near)
    if m<=G:
        inten=1-m/(G+1); img=glitch(img,inten,m)
    enc.stdin.write(img.tobytes())
enc.stdin.close(); enc.wait()
# áudio: o do clipe do eu (sem pulo) + chiado rosa bem baixo e suave em cada corte (sem cliques)
subprocess.run(["ffmpeg","-v","error","-y","-i",vid,"-i",a.eu,"-filter_complex",
 "[1:a]atrim=0:8,asetpts=PTS-STARTPTS[v];"
 "anoisesrc=color=pink:amplitude=0.02:duration=8:sample_rate=48000,lowpass=f=3500,highpass=f=300,asplit=3[n1][n2][n3];"
 +";".join(f"[n{k+1}]atrim={c-0.12}:{c+0.12},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=0.16:d=0.08,adelay={int((c-0.12)*1000)}:all=1,volume=0.3[g{k}]" for k,c in enumerate([2,4,6]))
 +";[v][g0][g1][g2]amix=inputs=4:normalize=0[a]","-map","0:v","-map","[a]","-c:v","copy","-c:a","aac","-b:a","256k","-shortest",a.saida],check=True)
print("ok",a.saida)

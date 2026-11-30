#!/usr/bin/env python3
"""Transformação orgânica do ep. 05 (sem glitch, sem áudio): você -> robô -> alienígena -> você, 2 s cada.
Como os três clipes têm o mesmo corpo e a mesma pose, a troca é um morph de verdade.
Uso (venv do recorte, com opencv): /opt/recorte-venv/bin/python montar_morph.py <eu> <alien> <robo> <saida.mp4> [--estilo morph|liquido] [--ordem eu,robo,alien,eu]
 morph:   fluxo óptico entre os dois clipes: cada um se deforma na direção do outro enquanto um dissolve no outro.
 liquido: mancha orgânica (ruído suave) que nasce na cabeça e se espalha, com a borda macia e leve ondulação."""
import argparse, subprocess, numpy as np, cv2
ap=argparse.ArgumentParser(); ap.add_argument("eu"); ap.add_argument("alien"); ap.add_argument("robo"); ap.add_argument("saida")
ap.add_argument("--estilo",default="morph"); ap.add_argument("--ordem",default="eu,robo,alien,eu"); ap.add_argument("--janela",type=int,default=20); ap.add_argument("--deslocamento",type=float,default=1.0,help="força da deformação do morph (0 = só dissolve, 1 = completo)")
a=ap.parse_args()
W,H,FPS=1080,1920,24
def frames(p):
    r=subprocess.run(["ffmpeg","-v","error","-i",p,"-vf",f"scale={W}:{H}:flags=lanczos,fps={FPS}","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True)
    return np.frombuffer(r.stdout,np.uint8).reshape(-1,H,W,3)
src={"eu":frames(a.eu),"alien":frames(a.alien),"robo":frames(a.robo)}
ordem=a.ordem.split(","); N=min(min(len(v) for v in src.values()),8*FPS); seg=2*FPS; cuts=[seg,2*seg,3*seg]; J=a.janela//2
ss=lambda x:x*x*(3-2*x)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
sm=(W//4,H//4)
def morph(A,B,t):
    ga=cv2.cvtColor(cv2.resize(A,sm),cv2.COLOR_RGB2GRAY); gb=cv2.cvtColor(cv2.resize(B,sm),cv2.COLOR_RGB2GRAY)
    f=cv2.calcOpticalFlowFarneback(ga,gb,None,0.5,4,25,5,7,1.5,0)
    f=cv2.GaussianBlur(f,(0,0),6); f=cv2.resize(f,(W,H))*4*a.deslocamento
    fx,fy=f[...,0],f[...,1]
    At=cv2.remap(A,xx-t*fx,yy-t*fy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    Bt=cv2.remap(B,xx+(1-t)*fx,yy+(1-t)*fy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    w=t*t*t*(t*(t*6-15)+10); out=(At.astype(np.float32)*(1-w)+Bt.astype(np.float32)*w)
    return out.astype(np.uint8)
rng=np.random.default_rng(3)
def campo():
    n=rng.random((H//40,W//40)).astype(np.float32); n=cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC); n=cv2.GaussianBlur(n,(0,0),40)
    return (n-n.min())/(n.max()-n.min())
NOISE=[campo() for _ in range(3)]; ONDA=[campo() for _ in range(3)]
cx,cy=W*0.5,H*0.27    # a cabeça fica no terço de cima: a mancha nasce dali
dist=np.sqrt(((xx-cx)/W)**2+((yy-cy)/H)**2); dist=dist/dist.max()
def liquido(A,B,t,k):
    d=ss(t)
    lim=(dist*0.55+NOISE[k]*0.45)               # 0..1: onde a mancha chega primeiro
    m=np.clip((d*1.35-lim)/0.22,0,1); m=ss(m)   # borda macia
    amp=np.sin(np.pi*t)*38
    dx=((ONDA[k]-0.5)*2*amp).astype(np.float32); dy=((np.roll(ONDA[k],200,axis=0)-0.5)*2*amp).astype(np.float32)
    Aw=cv2.remap(A,(xx+dx).astype(np.float32),(yy+dy).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    Bw=cv2.remap(B,(xx-dx).astype(np.float32),(yy-dy).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    m3=m[...,None]; out=Aw.astype(np.float32)*(1-m3)+Bw.astype(np.float32)*m3
    return out.astype(np.uint8)
enc=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-an","-c:v","libx264","-crf","14","-preset","slow","-pix_fmt","yuv420p",a.saida],stdin=subprocess.PIPE)
for i in range(N):
    k=min(i//seg,3); atual=src[ordem[k]][i]; img=atual
    for c,(p,q) in zip(range(3),[(0,1),(1,2),(2,3)]):
        if abs(i-cuts[c])<J:
            t=(i-(cuts[c]-J)+0.5)/(2*J); t=min(max(t,0),1)
            A=src[ordem[p]][i]; B=src[ordem[q]][i]
            img=morph(A,B,t) if a.estilo=="morph" else liquido(A,B,t,c)
            break
    enc.stdin.write(img.tobytes())
enc.stdin.close(); enc.wait(); print("ok",a.saida)

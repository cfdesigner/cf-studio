# python montar_ritmo.py <pasta dos trechos> <som.wav> <saida.mp4>
import sys,cv2,subprocess,numpy as np
from multiprocessing import Pool
from ritmo import *
S,som,out=sys.argv[1:4]; W,H=1080,1920; cv2.setNumThreads(1); SUB=7
ini={'s3':24}; arq=lambda c: '../../public/entrada/cuba/cena-3-v2.mp4' if c=='s3' else f'{S}/{"c1mapa" if c=="s1" else "c4" if c=="s4" else c}.mp4'
def ler(c,a,b):
    v=cv2.VideoCapture(arq(c)); r=[]; a+=ini.get(c,0); b+=ini.get(c,0); i=0
    while i<=b:
        ok,f=v.read()
        if not ok: break
        if i>=a: r.append(f)
        i+=1
    return r
rng=np.random.RandomState(4); R=rng.uniform(-1,1,(4000,3)); D={'d':(1,0),'e':(-1,0),'b':(0,1),'c':(0,-1)}
liso=lambda x: np.array([np.interp(x,np.arange(4000),R[:,k]) for k in range(3)])
def cam(j,t): # t em quadros, continuo; estado da camera
    c,q0,v,b0,b1,A,Z,tr,s=P[j]; a,b=Q(b0),Q(b1); u=np.clip((t-a)/(b-a),0,1); e=1-(1-u)**(2.6 if A[2]>Z[2] else 1.5)
    x,y,z=[A[k]+(Z[k]-A[k])*e for k in range(3)]; h=liso(t/9+50); x+=h[0]*7; y+=h[1]*7; rot=h[2]*.35 # camera na mao
    for f0,am in [(a,s)]+[(Q(i),m) for i,m in IMP if b0<i<b1]:
        d=t-f0
        if d>=0: k=am*np.exp(-d/3.2); n=liso(d*1.0+700+f0); x+=n[0]*34*k; y+=n[1]*44*k; rot+=n[2]*1.1*k; z*=1+.05*k
    if tr=='zo': k=max(0,1-(t-a)/7)**2; q=ANC[(P[j-1][0],c)][3:]; x+=(q[0]-x)*k; y+=(q[1]-y)*k; z*=(q[2]/z)**k
    if tr in D: d=t-a; k=max(0,1-d/5)**3; x-=D[tr][0]*k*620/z; y-=D[tr][1]*k*620/z # chega do chicote
    if j+1<len(P) and P[j+1][7]=='zo': k=max(0,1-(b-t)/7)**2; q=ANC[(c,P[j+1][0])][:3]; x+=(q[0]-x)*k; y+=(q[1]-y)*k; z*=(q[2]/z)**k
    if j+1<len(P) and P[j+1][7] in D: d=b-t; k=max(0,1-d/4)**3; q=D[P[j+1][7]]; x+=q[0]*k*620/z; y+=q[1]*k*620/z # sai no chicote
    return x,y,z,rot
def abre(j,ex=0):
    c,q0,v,b0,b1=P[j][:5]; return ler(c,q0,int(q0+(Q(b1)-Q(b0))*v)+3+ex)
def quadro(j,t,fr):
    c,q0,v,b0,b1,A,Z,tr,s=P[j]; a,b=Q(b0),Q(b1); p=(min(t,b)-a)*v+max(0,t-b)*.7; i=min(int(p+1e-6),len(fr)-1); f=fr[i].astype('f4'); prox=P[j+1][7] if j+1<len(P) else ''
    if v>1.4 and t<b: f=(f+fr[min(i+1,len(fr)-1)])/2
    ac=np.zeros((H,W,3),'f4'); lim=b-.01 if t<b else 1e9; e0=np.array(cam(j,t)); e1=np.array(cam(j,min(t+.6,lim))); mov=np.hypot(*(e1-e0)[:2])*e0[2]+abs(e1[2]-e0[2])*500; n=SUB*4 if mov>120 else SUB if mov>6 else 1
    for k in range(n):
        x,y,z,rot=cam(j,min(t+.6*k/n,lim)); sz=W/f.shape[1]; M=cv2.getRotationMatrix2D((x/sz,y/sz),rot,z*sz); M[:,2]+=[W/2-x/sz,H/2-y/sz]
        if not(tr in D and t-a<5) and not(prox in D and b-t<=4): # nao mostra a borda, a nao ser no chicote (espelhada)
            g=M@np.array([[0,f.shape[1],0],[0,0,f.shape[0]],[1,1,1.]]); lx,rx,ty,by=max(g[0,0],g[0,2]),g[0,1],max(g[1,0],g[1,1]),g[1,2]
            M[0,2]+=-max(lx,0) if lx>0 else max(W-rx,0); M[1,2]+=-max(ty,0) if ty>0 else max(H-by,0)
        ac+=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_CUBIC if n==1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    o=ac/n
    if n==1: o=o+.35*(o-cv2.GaussianBlur(o,(0,0),1.6))
    L=sum(m*np.exp(-(t-f0)/1.6) for f0,m in [(a,s if s>=.8 else 0)]+[(Q(i),m) for i,m in IMP if m>1] if t>=f0 and a<=f0<b); return np.clip(o*(1+.22*L),0,255)
suave=lambda x: np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
def plano(j):
    c,q0,v,b0,b1,A,Z,tr,s=P[j]; a,b=Q(b0),Q(b1); fr=abre(j); n=DUR.get(tr,0); ant=abre(j-1,14) if n and tr!='pr' else None; r=[]
    yy,xx=np.mgrid[0:H,0:W].astype('f4')
    for t in range(a,b):
        o=quadro(j,t,fr); d=t-a
        if d<n:
            u=(d+1)/(n+1)
            if tr=='pr': o=o*(d>=3)
            else: x=quadro(j-1,t,ant)
            if tr=='po': l=cv2.GaussianBlur(x@np.float32([.07,.72,.21]),(0,0),24)/150; m=suave(u*2-np.clip(l,0,1))[...,None]; o=x*(1-m)+o*m # a poeira clara some por ultimo
            if tr=='fo': g=lambda f,k: cv2.GaussianBlur(f,(0,0),k) if k>.4 else f; m=suave((u-.25)*2); o=g(x,26*min(1,u*1.8))*(1-m)+g(o,26*min(1,(1-u)*1.8))*m
            if tr=='lu': m=suave(u*2.6-(xx/W*.6+yy/H)/1.6*1.6)[...,None]; o=x*(1-m)+o*m # a luz abre na diagonal, vinda da janela
        r.append(cv2.imencode('.png',np.clip(o,0,255).astype('u1'),[cv2.IMWRITE_PNG_COMPRESSION,1])[1].tobytes())
    return r
if __name__=='__main__':
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','png','-r','24','-i','-','-i',som,'-map','0:v','-map','1:a','-c:v','libx264','-crf','15','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-t',str(Q(P[-1][4])/24),'-movflags','+faststart',out],stdin=subprocess.PIPE)
    with Pool(4) as pool:
        for r in pool.imap(plano,range(len(P))): [ff.stdin.write(x) for x in r]
    ff.stdin.close(); ff.wait()

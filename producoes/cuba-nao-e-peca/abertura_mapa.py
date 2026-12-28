# Prende o mapa e o 2026 na peca do video da cena 1. Uso: python abertura_mapa.py <BebasNeue.ttf> <video> <saida.mp4>
import sys, json, cv2, subprocess, pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFont
A=pathlib.Path(__file__).parent; W,H=1080,1920; K=1080/1125; FPS=24
src=(A/'gerar_quadros.py').read_text(); ns={'__file__':str(A/'gerar_quadros.py')}; exec(src[:src.index("q={}\n")],ns)
fr=[]; c=cv2.VideoCapture(sys.argv[2])
while True:
    ok,f=c.read()
    if not ok: break
    fr.append(cv2.resize(f,(W,H)))
fr=fr[:62]
# camadas de cor e sombra, no espaco do primeiro quadro
w=ns['warp']; P=np.array([p for q in ns['P'] for p in q]); d=P.max(0)-P.min(0); r=d[0]/d[1]
a_,v_=np.radians(-28),np.radians(.5*(-28+90)+.5*97); u=np.array([np.cos(a_),np.sin(a_)])*345/2; t=np.array([np.cos(v_),np.sin(v_)])*345/(r/1.4)/2; o=np.array((556,578.))
L=Image.alpha_composite(w(ns['ilha'](1200,round(1200/r)+8,1190),[tuple(o-u-t),tuple(o+u-t),tuple(o+u+t),tuple(o-u+t)]),w(ns['placa']('2026',ns['MARF'],900,430,260),[(300,985),(785,735),(800,960),(275,1225)]))
L=np.asarray(L.resize((W,H),Image.LANCZOS)).astype(np.float32); L[...,:3]=L[...,2::-1]
pre=L.copy(); pre[...,:3]*=L[...,3:]/255
# rastreio: pontas da ranhura e quinas da peca (nao as sombras, que nao acompanham a pedra)
p0=np.float32([[274,914],[734,680],[706,170],[310,540]]); g=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in fr]
g=[cv2.createCLAHE(3,(8,8)).apply(x) for x in g]
p0=np.float32([min((q.ravel() for q in cv2.goodFeaturesToTrack(g[0],40,.01,4,mask=cv2.circle(np.zeros((H,W),'u1'),tuple(map(int,p)),34,255,-1))),key=lambda q:np.hypot(*(q-p))) for p in p0])
T=[p0]; 
for i in range(1,len(g)):
    n,s,e=cv2.calcOpticalFlowPyrLK(g[i-1],g[i],T[-1].reshape(-1,1,2),None,winSize=(45,45),maxLevel=3); T.append(n.reshape(-1,2))
T=np.array(T); k=np.exp(-np.arange(-4,5)**2/6.); k/=k.sum()
T=np.stack([np.stack([np.convolve(np.pad(T[:,i,j],4,'edge'),k,'valid') for j in (0,1)],-1) for i in range(4)],1)
print('pontos no inicio e no fim',T[0].round().tolist(),T[-1].round().tolist())
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-crf','14','-pix_fmt','yuv420p',sys.argv[3]],stdin=subprocess.PIPE)
for f,p in zip(fr,T):
    M=cv2.getPerspectiveTransform(np.float32(T[0]),np.float32(p)); q=cv2.warpPerspective(pre,M,(W,H),flags=cv2.INTER_LINEAR); a=q[...,3:]/255
    b=f.astype(np.float32); lum=cv2.GaussianBlur(b@np.float32([.0722,.7152,.2126]),(0,0),2)[...,None]/120
    s=np.clip(a-np.roll(a,(-5,-4),(0,1)),0,1); x=b*(1-a*.92)+q[...,:3]*np.clip(lum,.5,1.2)*.92
    ff.stdin.write(np.clip(x*(1-.6*s),0,255).astype('u1').tobytes())
ff.stdin.close(); ff.wait()

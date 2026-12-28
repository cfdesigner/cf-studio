# Cena 5: a sombra da peca cobre a rua e so a lamparina resiste. Uso: python sombra_mesa.py <video> <saida.mp4>
import cv2,sys,subprocess,numpy as np
c=cv2.VideoCapture(sys.argv[1]); H,W=1920,1080; INI,N=14,61 # 0,58 s a 3,1 s (3 quadros de sobra para a fusao)
y,x=np.mgrid[0:H,0:W].astype('f4'); fs=[]
while 1:
    ok,f=c.read()
    if not ok: break
    fs.append(f)
f0=cv2.GaussianBlur(fs[0].astype('f4'),(0,0),1)
z=(np.clip((x-730)/40,0,1)*np.clip((945-x)/40,0,1)*np.clip((y-600)/60,0,1)*np.clip((868-y)/24,0,1))[...,None] # ponto de luz no fim da rua
lamp=np.exp(-(((x-405)/420)**2+((y-1150)/290)**2)); d=(-.45*x+y+480)/2400 # direcao: do alto, a direita, para baixo
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-crf','14','-pix_fmt','yuv420p',sys.argv[2]],stdin=subprocess.PIPE)
for i in range(N):
    f=fs[INI+i].astype('f4'); f=f*(1-z)+np.minimum(f,f0)*z
    t=np.clip((i/24-.325)/1.8,0,1); b=-.15+1.35*t
    s=1/(1+np.exp((d-b)/.05)); v=1-s*(.80-.62*lamp)
    p.stdin.write((f*v[...,None]*np.float32([1.0,1,1])).clip(0,255).astype('u1').tobytes())
p.stdin.close(); p.wait()

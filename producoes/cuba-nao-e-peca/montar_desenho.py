# "Tres segundos": simulacao inteira com as imagens. python montar_desenho.py <Bebas.ttf> <som.wav> <saida.mp4>
import sys,cv2,subprocess,numpy as np
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFont
D='../../out/tres-segundos/'; W,H,FPS=1080,1920,24; cv2.setNumThreads(1)
# imagem, inicio, fim (quadros), camera de, ate (x,y,zoom), tremor na entrada, efeito
P=[('1A-caca',0,29,(470,820,1.22),(560,980,1.03),1.3,'noite'),('1B-sombra',29,50,(420,1120,1.28),(600,800,1.12),.5,'noite'),('1C-lencol',50,71,(620,900,1.05),(560,820,1.32),.9,'noite'),
('2A-relogio',71,107,(520,1150,1.12),(560,1190,1.3),0,''),('2B-quarto',107,143,(560,1000,1.08),(560,1010,1.16),0,''),('2C-cachorro',143,171,(600,1050,1.12),(690,1180,1.36),0,''),
('3A-clarao',171,193,(540,900,1.1),(480,820,1.22),0,'acende'),('3B-parede',193,210,(500,900,1.1),(430,800,1.2),0,'parede'),('4B-olho',210,224,(540,900,1.08),(540,850,1.24),0,''),('4A-telhado',224,243,(540,1000,1.1),(530,960,1.18),0,''),
('5A-cortina',243,257,(560,900,1.45),(520,900,1.1),2.2,''),('5B-copo',257,271,(540,950,1.15),(620,900,1.42),1.4,''),('5C-lencol-solto',271,286,(500,900,1.4),(620,860,1.1),1.4,''),('5D-rua',286,350,(520,1250,1.45),(560,1000,1.08),1.2,'escorre'),
('6A-fumaca',350,400,(560,900,1.1),(560,900,1.05),0,'f1'),('6B-mao',400,440,(560,1050,1.06),(600,960,1.2),0,'entra'),('6A-fumaca',440,515,(540,960,1.05),(540,960,1.0),0,'f2'),('logo',515,545,0,0,0,'')]
R=np.random.RandomState(2).uniform(-1,1,(2000,3)); liso=lambda x:np.array([np.interp(x,np.arange(2000),R[:,k]) for k in range(3)])
suave=lambda x: np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
def quente(f): # onde ha laranja da explosao
    h=cv2.cvtColor(f/255,cv2.COLOR_BGR2HSV); return cv2.GaussianBlur(np.clip((44-abs(h[...,0]-22))/22,0,1)*np.clip((h[...,1]-.45)/.2,0,1)*np.clip((h[...,2]-.35)/.2,0,1),(0,0),5)
def abre(n,ef):
    f=cv2.imread(D+n+'.png').astype('f4'); h,w=f.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4'); v=1-.3*np.clip(np.hypot(xx/w-.5,(yy/h-.45)*1.1)*1.35,0,1)[...,None]**2
    if ef=='noite':
        g=f/255; q=cv2.cvtColor(g,cv2.COLOR_BGR2HSV); a=np.minimum(q[...,0],360-q[...,0]); m=np.clip((16-a)/6,0,1)*np.clip((q[...,1]-.5)/.1,0,1)*np.clip((q[...,2]-.25)/.15,0,1); k=(m>.5).astype('u1')
        nc,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((41,41)))); viva=st[:,4]>9000; viva[0]=False; viva&=np.array([(q[...,1][(lb==i)&(k>0)]>.72).mean()>.5 if z else False for i,z in enumerate(viva)])
        m=cv2.GaussianBlur(viva[lb].astype('f4')*np.clip((q[...,1]-.28)/.12,0,1)*np.clip((24-a)/8,0,1),(0,0),4)[...,None]; return (g**1.35*np.float32([.70,.60,.47])*v*(1-m)+g*np.float32([.80,.80,.98])*m)*255
    return f if n[0]=='6' else f*v
def reveste(f,d,ef): # a luz da explosao chega: antes, o mesmo desenho sem o laranja
    h,w=f.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4')
    if ef=='acende': # so a regiao da explosao: o ceu e refeito a partir do que esta em volta
        reg=((((xx-.40*w)/(.27*w))**2+((yy-.36*h)/(.105*h))**2)<1).astype('u1')*255; p=cv2.resize(np.clip(f,0,255).astype('u1'),(w//4,h//4),interpolation=cv2.INTER_AREA)
        frio=cv2.resize(cv2.inpaint(p,cv2.resize(reg,(w//4,h//4),interpolation=cv2.INTER_NEAREST),9,cv2.INPAINT_TELEA),(w,h)).astype('f4')*.8; m=cv2.GaussianBlur(reg/255.,(0,0),22).astype('f4')[...,None]
    else: m=quente(f)[...,None]; frio=(f@np.float32([.05,.35,.6]))[...,None]*np.float32([.42,.46,.36])
    if ef=='acende': r=np.hypot(xx-.40*w,(yy-.40*h)*1.15)/w; a=suave(((d+2.5)/11)**.6*1.4-r)[...,None]
    else: a=suave((d/6)*1.7-(1-xx/w))[...,None]
    fora=f*(1-m)+frio*m; return (fora+(f-fora)*a)*(1+.10*a*(ef=='acende')*np.exp(-d/8))
def tinta(t,linhas): # texto em RGBA
    i=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(i)
    for s,tam,y,c in linhas: d.text((W/2,y),s,font=ImageFont.truetype(sys.argv[1],tam),fill=c,anchor='mm')
    a=np.asarray(i).astype('f4'); return a[...,[2,1,0]],a[...,3:]/255
GRAF,VERM=(34,38,44,255),(196,32,30,255)
def cam(j,d):
    n,a,b,A,Z,s,e=P[j]; u=np.clip(d/(b-a),0,1); u=1-(1-u)**(1.7 if A[2]>Z[2] else 1.2); x,y,z=[p+(q-p)*u for p,q in zip(A,Z)]; w=s*np.exp(-d/5)+(.1 if n[0] in '15' else .03); v=liso(d+100*j if s else d/8+100*j)
    return x+v[0]*32*w,y+v[1]*40*w,z*(1+.03*w)
def tira(f,j,d):
    esc0=W/f.shape[1]; c0,c1=np.array(cam(j,d)),np.array(cam(j,d+.6)); mov=np.hypot(*(c1-c0)[:2])*c0[2]+abs(c1[2]-c0[2])*500; n=1 if mov<3 or (j==0 and d==0) else 12; ac=0
    for k in range(n):
        x,y,z=cam(j,d+.6*k/n); x=np.clip(x,W/2/z,W-W/2/z); y=np.clip(y,H/2/z,H-H/2/z); ac=ac+cv2.warpAffine(f,np.float32([[esc0*z,0,W/2-x*z],[0,esc0*z,H/2-y*z]]),(W,H),flags=cv2.INTER_AREA if n==1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    return ac/n
def plano(j):
    n,a,b,A,Z,s,e=P[j]; r=[]
    if n=='logo':
        i=Image.new('RGB',(W,H),(11,12,14)); l=Image.open('../../design-systems/cfdesigner/assets/logos/cfdesigner-stacked-white.png').convert('RGBA'); l.thumbnail((300,300)); i.paste(l,((W-l.width)//2,(H-l.height)//2),l); i=np.asarray(i)[...,::-1]
        return [cv2.imencode('.png',(i*min(1,(q+1)/6)).astype('u1'))[1].tobytes() for q in range(b-a)]
    f=abre(n,e); ant=abre(P[j-1][0],P[j-1][6]) if e=='entra' else None; aurora=abre('6A-fumaca','') if e=='escorre' else None
    if e=='escorre':
        rg=np.random.RandomState(9); X=np.arange(W); vel=.55+.5*np.interp(X,np.linspace(0,W,9),rg.rand(9))+.55*np.interp(X,np.linspace(0,W,46),rg.rand(46)**2)+.12*np.interp(X,np.linspace(0,W,190),rg.rand(190))
    T1=tinta(0,[('PRECISÃO',190,400,GRAF),('PARA QUEM?',190,568,GRAF)]) if e=='f1' else None
    T2=[tinta(0,[('CUBA',420,330,VERM)]),tinta(0,[('NÃO ESTÁ SÓ',172,590,GRAF)]),tinta(0,[('O MUNDO OUVIU',92,718,(70,76,84,255))])] if e=='f2' else None
    for t in range(a,b):
        d=t-a; g=f if e not in('acende','parede') else reveste(f,d,e) if d<14 else f; o=tira(g,j,d)
        if s>=1: o=o*(1+.35*np.exp(-d/1.5)*(j>0))
        if e=='escorre' and d>=26: # a tinta escorre e descobre o papel do amanhecer
            q=(d-25)/(b-a-25); off=(vel*q**1.7*H*1.75).astype('f4'); yy,xx=np.mgrid[0:H,0:W].astype('f4'); sy=yy-off[None]; o=cv2.remap(o.astype('f4'),xx,np.clip(sy*(1-.35*q),0,H-1),cv2.INTER_LINEAR)
            m=np.clip((sy+26)/52,0,1)[...,None]; o=tira(aurora,j+1,0)*(1-m)+o*m
        if e=='entra' and d<10: m=suave((d+1)/11); o=tira(ant,j-1,50+d)*(1-m)+o*m
        def cola(o,T,q): c,al=T; al=al*suave(q); return o*(1-al)+c*al
        if T1: o=cola(o,T1,(d-6)/7)
        if T2: o=cola(cola(cola(o,T2[0],(d+1)/3),T2[1],(d-13)/3),T2[2],(d-28)/8)
        r.append(cv2.imencode('.png',np.clip(o,0,255).astype('u1'),[cv2.IMWRITE_PNG_COMPRESSION,1])[1].tobytes())
    return r
if __name__=='__main__':
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','png','-r','24','-i','-','-i',sys.argv[2],'-map','0:v','-map','1:a','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-t',str(P[-1][2]/FPS),'-movflags','+faststart',sys.argv[3]],stdin=subprocess.PIPE)
    with Pool(4) as p:
        for r in p.imap(plano,range(len(P))): [ff.stdin.write(x) for x in r]
    ff.stdin.close(); ff.wait()

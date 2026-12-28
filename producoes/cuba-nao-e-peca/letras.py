# letras com movimento de "Tres segundos". anima(quadro, d, 'f1'|'f2')
import sys,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
W,H=1080,1920; GRAF,VERM,CINZA=(44,38,34),(30,32,196),(78,70,64) # BGR
E3=lambda x:1-(1-np.clip(x,0,1))**3
gr=cv2.resize(np.random.RandomState(4).rand(H//3,W//3).astype('f4'),(W,H)); gr=.90+.10*np.clip((cv2.GaussianBlur(gr,(0,0),2)-.35)/.3,0,1) # grao de papel dentro da letra
def linha(s,tam,base,cor,x0=None):
    ft=ImageFont.truetype(sys.argv[1],tam); x=(W-ft.getlength(s))/2 if x0 is None else x0; r=[]
    for i,ch in enumerate(s):
        if ch!=' ':
            im=Image.new('L',(W,H)); ImageDraw.Draw(im).text((x+ft.getlength(s[:i]),base),ch,font=ft,fill=255,anchor='ls'); a=np.asarray(im); ys,xs=np.nonzero(a); m=12
            X,Y=xs.min()-m,ys.min()-m; r.append(dict(a=a[Y:ys.max()+m,X:xs.max()+m].astype('f4')/255,cx=(X+xs.max()+m)/2,cy=(Y+ys.max()+m)/2,cor=cor,base=base,i=len(r),pal=s[:i].count(' ')))
    for l in r: l['n']=len(r)
    return r
def poe(cam,l,x,y,esc,rot,al):
    h,w=l['a'].shape; M=cv2.getRotationMatrix2D((w/2,h/2),rot,esc); M[0,2]+=l['cx']+x-w/2; M[1,2]+=l['cy']+y-h/2; cam+=cv2.warpAffine(l['a'],M,(W,H))*al
def desenha(o,ls,estado,d):
    grupos={}
    for l in ls:
        p=[estado(l,d+k/5) for k in range(5)]; p=[q for q in p if q]
        if not p: continue
        if len(p)==5 and np.abs(np.array(p[0])-np.array(p[4])).max()<.02: p=p[:1]; q=1
        else: q=5
        c=grupos.setdefault(l['cor'],np.zeros((H,W),'f4'))
        for e in p: poe(c,l,*e[:4],e[4]/q)
    for cor,c in grupos.items(): al=(np.clip(c,0,1)*gr)[...,None]; o=o*(1-al)+np.float32(cor)*al
    return o
def carimbo(t,forca=1.0): # cai grande, bate, assenta
    if t<0: return None
    e=1+1.5*forca*(1-E3(t/3)) if t<3 else 1-.05*np.exp(-(t-3)/2)*np.cos((t-3)*1.3); return e,min(1,.25+t/2)
def f1(l,t):
    q=t-22 # QUEM? bate e tira a palavra PRECISAO do lugar
    if l['g']==0:
        t0=t-2-abs(l['i']-(l['n']-1)/2)*.4
        if t0<0: return None
        u=E3(t0/7); x=(l['i']-(l['n']-1)/2)*150*(1-u); y=rot=0
        if q>0: k=1-np.exp(-q/2.2)*np.cos(q*.9); rot=[-7,4,-3,6,-5,3,-4,8][l['i']]*k; y=[9,-7,5,-10,8,-5,6,12][l['i']]*k
        return x,y,1+.5*(1-u),rot,u
    if l['g']==1:
        t0=t-14-l['i']*.8; return None if t0<0 else (0,46*(1-E3(t0/5)),1,0,E3(t0/4))
    c=carimbo(t-19-l['i']*.6,1.1); return c and ((l['cx']-W/2)*(c[0]-1),0,c[0],0,c[1])
def f2(l,t):
    if l['g']==0:
        c=carimbo(t-l['i']*2,1.0); return c and (0,(c[0]-1)*-60,c[0],[5,-4,4,-5][l['i']]*max(0,c[0]-1),c[1])
    if l['g']==1: # as palavras vem de lados opostos e se juntam
        t0=t-14-abs(l['pal']-1)*1.0
        if t0<0: return None
        u=E3(t0/6); v=8*np.exp(-(t0-6)/2.5)*np.sin((t0-6)*1.2) if t0>6 else 0; s=l['pal']-1
        return s*(620*(1-u)-v),(1-abs(s))*150*(1-u),1,0,min(1,t0/2)
    t0=t-28 # a frase abre do centro, como o som
    if t0<0: return None
    u=E3((t0-l_c(l)*.5)/9); return (W/2-l['cx'])*.55*(1-u),0,.75+.25*u,0,float(u)
l_c=lambda l:abs(l['i']-(l['n']-1)/2)
_c={}
def camadas(e):
    if e not in _c:
        L=[linha('PRECISÃO',212,372,GRAF),linha('PARA',120,478,GRAF),linha('QUEM?',350,744,VERM)] if e=='f1' else [linha('CUBA',420,477,VERM),linha('NÃO ESTÁ SÓ',172,650,GRAF),linha('O MUNDO OUVIU',92,750,CINZA)]
        for g,x in enumerate(L):
            for l in x: l['g']=g
        _c[e]=sum(L,[])
    return _c[e]
def treme(e,d): # empurrao da imagem em cada batida
    a=0
    for t,f in ([(22,1.0)] if e=='f1' else [(3,.35),(5,.35),(7,.35),(9,1.0),(21,.55)]):
        if d>=t: a+=f*np.exp(-(d-t)/2.2)*np.cos((d-t)*2.1)
    return a
def anima(o,d,e):
    k=treme(e,d)
    if abs(k)>.01: o=cv2.warpAffine(o.astype('f4'),np.float32([[1+.012*abs(k),0,-6.5*abs(k)],[0,1+.012*abs(k),15*k-11*abs(k)]]),(W,H),borderMode=cv2.BORDER_REFLECT)
    o=desenha(o,camadas(e),f1 if e=='f1' else f2,d)
    if e=='f2' and d>=28: # onda de som saindo da frase
        yy,xx=np.mgrid[0:H,0:W].astype('f4'); dx,dy=xx-W/2,(yy-718)*1.15; r=np.hypot(dx,dy)+1; s=0
        for t0,f in((28,1),(33,.7),(38,.45)):
            R=(d-t0)*62; s=s+(f*np.exp(-((r-R)/62)**2)*np.sin((r-R)/26)*np.exp(-R/1500) if d>t0 else 0)
        if d<66 and np.ndim(s): o=cv2.remap(o.astype('f4'),(xx-s*17*dx/r).astype('f4'),(yy-s*17*dy/r).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)*(1+.10*s[...,None])
    return o

# Quadros do storyboard: montagens com as imagens do dono (referencias/). Uso: python3 gerar_quadros.py <BebasNeue.ttf>
import sys, json, pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
A=pathlib.Path(__file__).parent; R=A/'referencias'; O=A/'storyboard'; W,H=1125,2000
AMB=(217,164,65); GELO=(242,243,244)
mao,mesa,cafe=[Image.open(R/f'{n}.webp').convert('RGB') for n in ('01-mao-e-peca','02-mesa-na-calcada','03-cafe-e-pedras')]
F=lambda s: ImageFont.truetype(sys.argv[1],s)
def luz(im,g,cx,cy,rx=.46,ry=.34,base=.36,t=(1.03,.98,.91)):
    p=np.asarray(im,float)/255; h,w,_=p.shape; y,x=np.mgrid[0:h,0:w]
    v=base+(1.04-base)*np.exp(-(((x/w-cx)/rx)**2+((y/h-cy)/ry)**2))
    return Image.fromarray((np.clip(p**g*np.array(t)*v[...,None],0,1)*255).astype('uint8'))
def coef(dst,src):
    m=[]
    for (x,y),(u,v) in zip(dst,src): m+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]
    return np.linalg.solve(np.array(m,float),np.array(src,float).reshape(8))
def warp(im,quad):
    w,h=im.size; return im.transform((W,H),Image.PERSPECTIVE,coef(quad,[(0,0),(w,0),(w,h),(0,h)]),Image.BICUBIC)
def placa(t,cor,w=600,h=560,s=330):
    i=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(i).text((w/2,h/2),t,font=F(s),fill=cor+(255,),anchor='mm'); return i
def cobre(im,cx): # recorte 9:16
    return im.crop(cx).resize((W,H),Image.LANCZOS)
def brilho(im,pts):
    g=Image.new('RGB',(W,H)); d=ImageDraw.Draw(g)
    for x,y,r in pts: d.ellipse((x-r,y-r,x+r,y+r),fill=(255,170,80))
    g=g.filter(ImageFilter.GaussianBlur(38)); return Image.fromarray(np.clip(np.asarray(im,int)+np.asarray(g,int),0,255).astype('uint8'))
P=json.load(open(A/'cuba-contorno.json'))
def ilha(w,h,larg,cor=AMB):
    a=np.array([c for p in P for c in p]); x0,y0=a.min(0); x1,y1=a.max(0); k=larg/(x1-x0); i=Image.new('L',(w,h),0); d=ImageDraw.Draw(i)
    for p in P: d.polygon([((x-x0)*k+(w-larg)/2,(y-(y0+y1)/2)*k+h/2) for x,y in p],fill=255)
    o=Image.new('RGBA',(w,h),cor+(0,)); o.putalpha(i); return o
def grava(im,l,quad,mi=.45): # cor na pedra, com sombra de baixo relevo
    w=np.asarray(warp(l,quad),float); a=w[...,3]/255; t=np.asarray(im,float); lum=(t@[.2126,.7152,.0722])/150
    sh=np.clip(a-np.roll(np.roll(a,-5,0),-4,1),0,1); r=t*(1-a*.92)[...,None]+w[...,:3]*(np.clip(lum,mi,1.25)*a*.92)[...,None]
    return Image.fromarray(np.clip(r*(1-.6*sh)[...,None],0,255).astype('uint8'))
def mapa(im,centro,ang,vert,larg,mi=.45,t=.5,obl=1):
    """Grava Cuba com a proporcao real (largura/altura do contorno). ang: inclinacao da ranhura; vert: direcao do lado da peca (graus, y para baixo).
    A altura nunca e achatada: so a direcao acompanha a peca (t: 0 = sem deformar, 1 = todo o angulo da peca)."""
    p=np.array([c for q_ in P for c in q_]); d=p.max(0)-p.min(0); r=d[0]/d[1]; rv=r/obl # obl>1: peca vista de lado, a largura encurta e a altura nao
    a,v=np.radians(ang),np.radians((1-t)*(ang+90)+t*vert)
    u=np.array([np.cos(a),np.sin(a)])*larg/2; w=np.array([np.cos(v),np.sin(v)])*larg/rv/2; c=np.array(centro,float)
    return grava(im,ilha(1200,round(1200/r)+8,1190),[tuple(c-u-w),tuple(c+u-w),tuple(c+u+w),tuple(c-u+w)],mi)
MARF=(255,248,232)
q={}
f1=mao.copy(); f1.paste(f1.crop((135,1385,192,1413)).filter(ImageFilter.GaussianBlur(3)),(135,1349))
f1=luz(f1,1.4,.40,.66); base1=f1.copy()
# partidas/: quadro final de cada cena, com cor e sem mapa, ano ou texto, para gerar os videos
D=A/'partidas'; D.mkdir(exist_ok=True)
def sai(i,n): i.convert('RGB').resize((1080,1920),Image.LANCZOS).save(D/f'{n}.png')
sai(base1.crop((240,930,842,2000)),'cena-6-dedos')
# pedra lisa, tirada da parte de cima da peca
tex=mao.transform((520,1000),Image.PERSPECTIVE,coef([(0,0),(520,0),(520,1000),(0,1000)],[(352,490),(742,205),(790,640),(300,900)]),Image.BICUBIC)
def peca(bg,quad,lado,t,cor,b,il=False):
    d=ImageDraw.Draw(bg); d.polygon(lado,fill=tuple(int(c*b*.42) for c in (190,180,150)))
    s=Image.fromarray(np.clip(np.asarray(tex,float)*b,0,255).astype('uint8')).convert('RGBA'); ImageDraw.Draw(s).rectangle((50,492,470,508),fill=(60,52,38,255))
    if t: s.alpha_composite(placa(t,cor,520,480,250),(0,10))
    if il: s.alpha_composite(ilha(520,480,370).resize((520,225)),(45,130)) # a placa estica 2x na altura
    s=warp(s,quad); bg.paste(s,(0,0),s)
# abertura: fila atras da peca principal (recorta a peca da frente por cima)
f0=f1.copy()
fila=Image.open(R/'05-fila-teste.webp').convert('RGB').crop((729,560,1091,1500)); k=1.62; fila=fila.resize((round(362*k),round(940*k)),Image.LANCZOS) # fila real, da imagem gerada pelo dono
fa=np.asarray(fila,float)/255; fa=np.clip(fa**1.5*np.array([.95,.98,.95])*.62,0,1); fila=Image.fromarray((fa*255).astype('uint8'))
fm=Image.new('L',fila.size,0); ImageDraw.Draw(fm).polygon([(0,55*k),(65*k,54*k),(80*k,72*k),(80*k,122*k),(118*k,122*k),(130*k,140*k),(130*k,176*k),(168*k,180*k),(168*k,215*k),(196*k,218*k),(218*k,250*k),(238*k,275*k),(262*k,310*k),(300*k,350*k),(361*k,420*k),(361*k,560*k),(80*k,900*k),(0,905*k)],fill=255)
f0.paste(fila,(805,560),fm.filter(ImageFilter.GaussianBlur(1.2)))
ms=Image.new('L',(W,H),0); ImageDraw.Draw(ms).polygon([(0,0),(740,176),(808,262),(1112,2000),(0,2000)],fill=255); f0.paste(f1,(0,0),ms.filter(ImageFilter.GaussianBlur(1)))
f0.save(R/'06-abertura-limpa.webp',quality=94) # sem mapa nem ano: base para gerar o video da cena 1
sai(f0,'cena-1-empurrao')
f0=mapa(f0,(556,578),-28,97,345,.45,.6,1.4); q['01']=grava(f0,placa('2026',MARF,900,430,260),[(300,985),(785,735),(800,960),(275,1225)],.92)
v=luz(Image.open(R/'07-fila-caindo.webp').convert('RGB'),1.15,.5,.55,.6,.45,.5)
sai(v,'cena-2-fila')
for t,qd in (('1962',[(338,905),(440,900),(392,1172),(258,1168)]),('1961',[(556,800),(722,818),(652,1118),(503,1108)]),('1898',[(874,790),(1040,845),(955,1150),(784,1116)])): v=grava(v,placa(t,MARF,520,560,290),qd,.9)
q['02']=v
m=np.asarray(mesa,float).copy(); y,x=np.mgrid[0:H,0:W]
z=np.clip((x-730)/40,0,1)*np.clip((y-560)/80,0,1)*np.clip((1030-y)/12,0,1); g=m@[.2126,.7152,.0722]
quente=np.clip((m[...,0]-m[...,2]-8)/20,0,1)*z; m=m*(1-quente[...,None])+(g*.45)[...,None]*np.array([.8,1.05,1.05])*quente[...,None] # apaga o laranja do fim da rua
mesa2=Image.fromarray(m.astype('uint8')); q['03']=luz(mesa2,.86,.42,.63,.6,.5,.75)
sai(q['03'],'cena-3-mesa'); sai(q['03'],'cena-5-eles-percebem')
q['04']=luz(cafe,.95,.4,.65,.6,.5,.7)
sai(q['04'],'cena-4-cafe')
a=np.asarray(mesa2,float); s=1-np.exp(-(((x-530)/230)**2+((y-1195)/150)**2))
q['05']=Image.fromarray(np.clip(a*(1-.8*s)[...,None]*1.15,0,255).astype('uint8'))
q['06']=cobre(base1,(330,1130,330+400,1130+711))
v=Image.open(R/'04-senhora-segura-a-peca.webp').convert('RGB'); b=(1055,1790,1125,1900); p=v.crop((b[0]-110,b[1],b[2]-110,b[3])) # tira o sapato do canto
k=Image.new('L',p.size,0); ImageDraw.Draw(k).rectangle((14,14,90,96),fill=255); v.paste(p,b[:2],k.filter(ImageFilter.GaussianBlur(6)))
v=luz(v,1.08,.45,.5,.6,.55,.6)
sai(v,'cena-7-ela-segura')
q['07']=mapa(v,(567,682),-18,81,198,.6,.8,1.4)
cobre(mao,(300,0,947,1150)).save(R/'09-peca-de-pe-limpa.webp',quality=94) # sem mapa: base do video da cena 8
q['08']=luz(cobre(mapa(mao,(556,578),-28,97,345,.45,.6,1.4),(300,0,947,1150)),1.4,.45,.45,base=.32,t=(.96,1,1))
sai(luz(cobre(mao,(300,0,947,1150)),1.4,.45,.45,base=.32,t=(.96,1,1)),'cena-8-de-pe')
f=luz(Image.open(R/'08-pedra-na-mesa.webp').convert('RGB'),1.02,.42,.66,.6,.4,.5); sai(f,'cena-9-pedra'); d=ImageDraw.Draw(f)
d.text((W/2,425),'CUBA',font=F(490),fill=AMB,anchor='mm'); d.text((W/2,652),'NÃO É PEÇA',font=F(125),fill=GELO,anchor='mm'); q['09']=f
k=Image.new('RGB',(W,H),(11,12,14)); l=Image.open(A.parent.parent/'design-systems/cfdesigner/assets/logos/cfdesigner-stacked-white.png').convert('RGBA'); l.thumbnail((330,330)); k.paste(l,((W-l.width)//2,(H-l.height)//2),l); q['10']=k
for n,i in q.items(): i.resize((720,1280),Image.LANCZOS).save(O/f'{n}.webp',quality=84)
c=Image.new('RGB',(5*290,2*510))
for j,i in enumerate(q.values()): c.paste(i.resize((280,498)),((j%5)*290,(j//5)*510))
c.save(sys.argv[2]) if len(sys.argv)>2 else None

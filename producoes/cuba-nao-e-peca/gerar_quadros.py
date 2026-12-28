# Quadros do storyboard: montagens com as imagens do dono (referencias/). Uso: python3 gerar_quadros.py <BebasNeue.ttf>
import sys, pathlib, numpy as np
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
q={}
f1=mao.copy(); f1.paste(f1.crop((135,1385,192,1413)).filter(ImageFilter.GaussianBlur(3)),(135,1349))
f1=luz(f1,1.4,.40,.66); base1=f1.copy()
p=warp(placa('2026',AMB),[(350,475),(748,190),(782,690),(294,945)]); f1.paste(p,(0,0),p); q['01']=f1
# pedra lisa, tirada da parte de cima da peca
tex=mao.transform((520,1000),Image.PERSPECTIVE,coef([(0,0),(520,0),(520,1000),(0,1000)],[(352,490),(742,205),(790,640),(300,900)]),Image.BICUBIC)
def peca(bg,quad,lado,t,cor,b):
    d=ImageDraw.Draw(bg); d.polygon(lado,fill=tuple(int(c*b*.42) for c in (190,180,150)))
    s=Image.fromarray(np.clip(np.asarray(tex,float)*b,0,255).astype('uint8')).convert('RGBA'); ImageDraw.Draw(s).rectangle((50,492,470,508),fill=(60,52,38,255))
    if t: s.alpha_composite(placa(t,cor,520,480,250),(0,10))
    s=warp(s,quad); bg.paste(s,(0,0),s)
bg=luz(mao.crop((0,0,300,533)).resize((W,H)).filter(ImageFilter.GaussianBlur(26)),1.7,.5,.4,base=.25)
peca(bg,[(800,150),(1050,120),(1075,760),(830,800)],[(1050,120),(1095,150),(1118,770),(1075,760)],'1962',GELO,.42)
peca(bg,[(420,330),(750,265),(850,1150),(525,1225)],[(750,265),(810,310),(910,1165),(850,1150)],'1961',GELO,.6)
peca(bg,[(-20,870),(400,640),(760,1690),(330,1910)],[(400,640),(470,690),(840,1705),(760,1690)],'1898',GELO,.85)
q['02']=luz(bg,1.05,.42,.5,base=.45,rx=.6)
m=np.asarray(mesa,float).copy(); y,x=np.mgrid[0:H,0:W]
z=np.clip((x-730)/40,0,1)*np.clip((y-560)/80,0,1)*np.clip((1030-y)/12,0,1); g=m@[.2126,.7152,.0722]
quente=np.clip((m[...,0]-m[...,2]-8)/20,0,1)*z; m=m*(1-quente[...,None])+(g*.45)[...,None]*np.array([.8,1.05,1.05])*quente[...,None] # apaga o laranja do fim da rua
mesa2=Image.fromarray(m.astype('uint8')); q['03']=luz(mesa2,.86,.42,.63,.6,.5,.75)
q['04']=luz(cafe,.95,.4,.65,.6,.5,.7)
a=np.asarray(mesa2,float); s=1-np.exp(-(((x-530)/230)**2+((y-1195)/150)**2))
q['05']=Image.fromarray(np.clip(a*(1-.8*s)[...,None]*1.15,0,255).astype('uint8'))
q['06']=cobre(base1,(330,1130,330+400,1130+711))
v=cobre(mesa2,(465,1010,465+320,1010+569)).filter(ImageFilter.GaussianBlur(1.5)); v=luz(v,.72,.68,.3,.5,.5,.45)
peca(v,[(-90,-160),(430,-60),(520,2060),(-60,2060)],[(430,-60),(485,-40),(575,2060),(520,2060)],None,GELO,.5); q['07']=brilho(v,[(760,95,12),(960,170,14),(1070,60,10)])
q['08']=luz(cobre(mao,(300,0,947,1150)),1.55,.45,.45,base=.28,t=(.92,1,1.02))
f=luz(cobre(cafe,(452,720,1112,1893)),1.0,.45,.68,.6,.3,.2); f=brilho(f,[(40,560,30)]); d=ImageDraw.Draw(f)
d.text((W/2,470),'CUBA',font=F(560),fill=AMB,anchor='mm'); d.text((W/2,745),'NÃO É PEÇA',font=F(150),fill=GELO,anchor='mm'); q['09']=f
k=Image.new('RGB',(W,H),(11,12,14)); l=Image.open(A.parent.parent/'design-systems/cfdesigner/assets/logos/cfdesigner-stacked-white.png').convert('RGBA'); l.thumbnail((330,330)); k.paste(l,((W-l.width)//2,(H-l.height)//2),l); q['10']=k
for n,i in q.items(): i.resize((720,1280),Image.LANCZOS).save(O/f'{n}.webp',quality=84)
c=Image.new('RGB',(5*290,2*510))
for j,i in enumerate(q.values()): c.paste(i.resize((280,498)),((j%5)*290,(j//5)*510))
c.save(sys.argv[2]) if len(sys.argv)>2 else None

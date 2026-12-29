# python capa.py <Bebas.ttf> <saida.png>. Capa do Reels, 2160x3840; texto e figura dentro do corte 3:4 da grade (y 480 a 3360)
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H=2160,3840; im=Image.open('../../out/tres-segundos/4A-telhado.png').convert('RGB'); print(im.size)
im=im.resize((W,H),Image.LANCZOS); C=210; ceu=im.crop((0,0,W,900)).resize((W,900+C),Image.LANCZOS); im.paste(im.crop((0,900,W,H-C)),(0,900+C)); im.paste(ceu,(0,0)) # ceu esticado: a cidade desce e o titulo fica fora do fogo
yy=np.arange(H)[:,None,None]/H; a=np.asarray(im).astype(float)*(1-.32*np.clip(1-yy/.42,0,1)**.7); im=Image.fromarray(a.clip(0,255).astype('u1'))
grao=np.random.RandomState(3).rand(H//3,W//3); grao=np.asarray(Image.fromarray((grao*255).astype('u1')).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2)))/255.
def linha(t,larg,topo,cor):
    f=ImageFont.truetype(sys.argv[1],400); b=f.getbbox(t); f=ImageFont.truetype(sys.argv[1],int(400*larg/(b[2]-b[0]))); b=f.getbbox(t)
    m=Image.new('L',(W,H)); ImageDraw.Draw(m).text(((W-(b[2]-b[0]))//2-b[0],topo-b[1]),t,font=f,fill=255); s=m.filter(ImageFilter.GaussianBlur(40)).point(lambda v:int(v*.45))
    im.paste((8,14,22),(0,0),s); im.paste(cor,(0,0),Image.fromarray((np.asarray(m)*np.clip(.80+.4*grao,0,1)).astype('u1'))); return topo+b[3]-b[1]
y=linha('PRECISÃO',1000,525,(242,234,218)); y=linha('PARA',250,y+30,(242,234,218)); y=linha('QUEM?',1000,y+32,(222,44,36)); print('fim do texto',y)
im.save(sys.argv[2]); im.resize((1080,1920),Image.LANCZOS).save(sys.argv[2].replace('.png','-1080.png'))

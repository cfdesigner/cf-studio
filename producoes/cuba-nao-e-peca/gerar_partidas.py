# quadros de partida (limpos, sem mapa/ano/texto) para gerar os videos
from PIL import Image, ImageFilter, ImageDraw
import numpy as np, pathlib
A=pathlib.Path(__file__).resolve().parent; R=A/'referencias'; D=A/'partidas'; D.mkdir(exist_ok=True)
o=lambda n: Image.open(R/n).convert('RGB').resize((1125,2000),Image.LANCZOS)
sai=lambda i,n: i.resize((1080,1920),Image.LANCZOS).save(D/f'{n}.png')
sai(o('06-abertura-limpa.webp'),'cena-1-empurrao'); sai(o('07-fila-caindo.webp'),'cena-2-fila')
m=np.asarray(o('02-mesa-na-calcada.webp'),float).copy(); y,x=np.mgrid[0:2000,0:1125]
z=np.clip((x-730)/40,0,1)*np.clip((y-560)/80,0,1)*np.clip((1030-y)/12,0,1); g=m@[.2126,.7152,.0722]
q=(np.clip((m[...,0]-m[...,2]-8)/20,0,1)*z)[...,None]; m=m*(1-q)+(g*.45)[...,None]*np.array([.8,1.05,1.05])*q
sai(Image.fromarray(m.astype('uint8')),'cena-3-e-5-mesa')
sai(o('03-cafe-e-pedras.webp'),'cena-4-cafe')
sai(o('01-mao-e-peca.webp').crop((240,930,842,2000)),'cena-6-dedos')
v=o('04-senhora-segura-a-peca.webp'); b=(1055,1790,1125,1900); p=v.crop((b[0]-110,b[1],b[2]-110,b[3])) # tira o sapato do canto
k=Image.new('L',p.size,0); ImageDraw.Draw(k).rectangle((14,14,90,96),fill=255); v.paste(p,b[:2],k.filter(ImageFilter.GaussianBlur(6))); sai(v,'cena-7-ela-segura')
sai(o('09-peca-de-pe-limpa.webp'),'cena-8-de-pe'); sai(o('08-pedra-na-mesa.webp'),'cena-9-pedra')

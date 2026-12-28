import json,sys,math,numpy as np
S=sys.argv[1]+'/' # pasta com ne/c.json (Natural Earth 10m) e Bebas.ttf
fs=json.load(open(S+'ne/c.json'))['features']; g=[f for f in fs if f['properties']['ADM0_A3']=='CUB'][0]['geometry']
P=[p[0] for p in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']])]
k=math.cos(math.radians(21.5)); P=[[[round(x*k,4),round(-y,4)] for x,y in p] for p in P]
json.dump(P,open('cuba-contorno.json','w')); print(len(P),[len(p) for p in P][:8])
src=open('gerar_quadros.py').read().split("q={}")[0].replace("A=pathlib.Path(__file__).parent","A=pathlib.Path('.')")
sys.argv=['x',S+'Bebas.ttf']; exec(src)
def ilha(w,h,larg,cor):
    a=np.array([c for p in P for c in p]); x0,y0=a.min(0); x1,y1=a.max(0); e=larg/(x1-x0)
    i=Image.new('L',(w,h),0); d=ImageDraw.Draw(i)
    for p in P: d.polygon([((x-x0)*e+(w-larg)/2,(y-(y0+y1)/2)*e+h/2) for x,y in p],fill=255)
    o=Image.new('RGBA',(w,h),cor+(0,)); o.putalpha(i); return o
f=mao.copy(); f.paste(f.crop((135,1385,192,1413)).filter(ImageFilter.GaussianBlur(3)),(135,1349)); b0=luz(f,1.4,.40,.66)
cima=[(350,475),(748,190),(782,690),(294,945)]; baixo=[(290,985),(785,725),(805,1010),(258,1290)]
def grava(im,l,quad,forca=.92):
    w=warp(l,quad); a=np.asarray(w,float)[...,3]/255; cor=np.asarray(w,float)[...,:3]
    t=np.asarray(im,float); lum=(t@[.2126,.7152,.0722])/150; m=cor*np.clip(lum,.45,1.25)[...,None]
    sh=np.roll(np.roll(a,-5,0),-4,1); borda=np.clip(a-sh,0,1); luzb=np.clip(np.roll(np.roll(a,5,0),4,1)-a,0,1)
    r=t*(1-a*forca)[...,None]+m*(a*forca)[...,None]; r*=(1-.6*borda)[...,None]; r+=(22*luzb)[...,None]
    return Image.fromarray(np.clip(r,0,255).astype('uint8'))
A1=grava(grava(b0,ilha(900,820,880,AMB),cima),placa('2026',(226,216,196),900,430,260),[(300,985),(785,735),(800,960),(275,1225)])
B1=grava(grava(b0,ilha(900,820,880,(70,60,44)),cima),placa('2026',AMB,900,430,260),[(300,985),(785,735),(800,960),(275,1225)])
o=Image.new('RGB',(1500,930),(11,12,14))
for i,x in ((A1,0),(B1,500)): o.paste(i.resize((490,871)),(x+5,5))
for i,y in ((A1,5),(B1,360)): o.paste(i.resize((180,320)),(1100,y))
o.save(S+'map.png'); A1.save(S+'cuba-abertura-mapa.png')

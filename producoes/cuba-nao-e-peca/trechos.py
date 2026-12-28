# Trechos das cenas 2, 6, 7, 8, 9 e fecho, com anos, mapa e frase presos na imagem. Uso: python trechos.py <2|6|7|8|9|10> <Bebas.ttf> <saida.mp4>
import sys,cv2,subprocess,pathlib,numpy as np
from PIL import Image,ImageDraw,ImageFont
from rastro import ler,rastro
A=pathlib.Path(__file__).resolve().parent; W,H=1080,1920; k=W/1125; qual=sys.argv[1]
src=(A/'gerar_quadros.py').read_text(); arg=sys.argv; sys.argv=['x',arg[2]]; ns={'__file__':str(A/'gerar_quadros.py')}; exec(src[:src.index("q={}\n")],ns); w=ns['warp']; F=ns['F']
def pre(im): # PIL RGBA -> BGR premultiplicado
    a=np.asarray(im.resize((W,H),Image.LANCZOS) if im.size!=(W,H) else im).astype('f4'); a=a[...,[2,1,0,3]].copy(); a[...,:3]*=a[...,3:]/255; return a
def poe(f,cam,M=None,op=1,masc=None,mi=.5): # cor gravada na pedra, seguindo a luz do quadro
    q=cam if M is None else cv2.warpPerspective(cam,M,(W,H)); q=q*op
    if masc is not None: q=q*masc[...,None]
    a=q[...,3:]/255; b=f.astype('f4'); l=cv2.GaussianBlur(b@np.float32([.0722,.7152,.2126]),(0,0),2)[...,None]/120
    s=np.clip(a-np.roll(a,(-5,-4),(0,1)),0,1); return np.clip((b*(1-a*.92)+q[...,:3]*np.clip(l,mi,1.2)*.92)*(1-.6*s),0,255)
def ilha(centro,ang,vert,larg,t,obl): # mesmo calculo de mapa()
    p=np.array([c for q in ns['P'] for c in q]); d=p.max(0)-p.min(0); r=d[0]/d[1]; a,v=np.radians(ang),np.radians((1-t)*(ang+90)+t*vert)
    u=np.array([np.cos(a),np.sin(a)])*larg/2; x=np.array([np.cos(v),np.sin(v)])*larg/(r/obl)/2; c=np.array(centro,float)
    return w(ns['ilha'](1200,round(1200/r)+8,1190),[tuple(c-u-x),tuple(c+u-x),tuple(c+u+x),tuple(c-u+x)])
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-crf','12','-preset','fast','-pix_fmt','yuv420p',arg[3]],stdin=subprocess.PIPE)
sai=lambda f: ff.stdin.write(np.clip(f,0,255).astype('u1').tobytes())
rampa=lambda i,a,b: float(np.clip((i-a)/(b-a),0,1))
if qual=='2':
    fr=ler('cena-2-v1.mp4',10,94); v=fr[:72]
    faces=[[(338,870),(452,880),(385,1190),(240,1185)],[(560,765),(742,800),(640,1140),(497,1125)],[(890,745),(1055,825),(945,1180),(775,1135)]]
    T=[rastro(v,np.array(t)*k,'a') for t in faces]
    cam=[pre(w(ns['placa'](t,ns['MARF'],520,560,290),q)) for t,q in (('1962',[(338,905),(440,900),(392,1172),(258,1168)]),('1961',[(556,800),(722,818),(652,1118),(503,1108)]),('1898',[(874,790),(1040,845),(955,1150),(784,1116)]))]
    sil=lambda p: np.float32(p)*2.25+[0,500]
    frente=[sil([(208,90),(318,118),(290,300),(200,425),(137,412),(142,365),(188,205)]),sil([(340,82),(378,92),(452,130),(405,285),(275,437),(226,420),(226,380),(246,330),(297,188),(300,162)])]
    some=[(56,68),(29,36),(37,43)]
    for i,f in enumerate(fr):
        o=f
        for n in range(3):
            if i<72 and i<some[n][1]:
                m=None
                if n==1 or (n==0 and i<30):
                    m=np.ones((H,W),'f4'); cv2.fillPoly(m,[cv2.perspectiveTransform(np.float32(frente[n])[None],T[n+1][i])[0].astype('i4')],0); m=cv2.GaussianBlur(m,(0,0),1.5)
                o=poe(o,cam[n],T[n][i],1-rampa(i,*some[n]),m,.45)
        sai(o)
elif qual=='6':
    for f in ler('cena-6-v1.mp4',14,74): sai(255*(f/255.)**1.12)
elif qual=='7':
    fr=ler('cena-7-v1.mp4',0,117); T=rastro(fr,np.float32([(378,486),(655,300),(711,955),(505,1000)])); R=np.linalg.inv(T[113])
    cam=pre(ilha((750/k,700/k),-7,90,290/k,1,1.15)) # desenhado com a peca de frente, na proporcao real
    # o rosto do homem de terno vaza na borda direita: cobre com o fundo do quadro 0 (camera fixa). Ele nunca tem rosto
    m=np.zeros((H,W),'f4'); m[455:765,1012:]=1; m=cv2.GaussianBlur(cv2.copyMakeBorder(m,0,0,0,80,cv2.BORDER_REPLICATE),(0,0),9)[:,:W,None]; z=fr[0].astype('f4'); r=np.s_[470:760,960:1005]
    print('camera, diferenca media do fundo:',[round(float(abs(f[r].astype('f4')-z[r]).mean()),1) for f in fr[::15]])
    for i,(f,h) in enumerate(zip(fr,T)):
        p=m*min(1,max(0,(80-i)/8)); g=(f[r].astype('f4').mean()+1)/(z[r].mean()+1); sai(poe(f*(1-p)+z*g*p,cam,h@R,mi=.6))
elif qual=='8':
    cam=pre(ilha((556,578),-28,97,345,.6,1.4).crop((300,0,947,1150)).resize((W,H),Image.LANCZOS)); fr=ler('cena-8-v1.mp4',44,98)
    for i,f in enumerate(fr):
        z=1+.035*i/len(fr); sai(cv2.warpAffine(poe(f,cam,mi=.6).astype('f4'),np.float32([[z,0,(1-z)*560],[0,z,(1-z)*860]]),(W,H),flags=cv2.INTER_CUBIC))
elif qual=='9':
    fr=ler('cena-9-v1.mp4',11,92); f0=fr[0].astype('f4'); m=np.clip((760-np.arange(H))/160,0,1)[:,None,None].astype('f4')*.8; BAT=int(arg[4])
    def txt(t,s,y,c):
        i=Image.new('RGBA',(1125,2000),(0,0,0,0)); ImageDraw.Draw(i).text((1125/2,y),t,font=F(s),fill=c+(255,),anchor='mm'); return pre(i)
    c1,c2=txt('CUBA',490,425,ns['AMB']),txt('NÃO É PEÇA',125,652,ns['GELO'])
    for i,f in enumerate(fr):
        f=f.astype('f4'); o=f-m*np.clip(f-f0,0,None); j=i-BAT
        for c,a,d in ((c1,0,3),(c2,7,7)):
            if j>=a:
                p=rampa(j,a-1,a+d); z=1+.05*(1-p)**2; q=cv2.warpAffine(c,np.float32([[z,0,(1-z)*540],[0,z,(1-z)*450]]),(W,H))*p; o=o*(1-q[...,3:]/255)+q[...,:3]
        sai(o)
else:
    b=Image.new('RGB',(W,H),(11,12,14)); l=Image.open(A.parent.parent/'design-systems/cfdesigner/assets/logos/cfdesigner-stacked-white.png').convert('RGBA'); l.thumbnail((320,320)); b.paste(l,((W-l.width)//2,(H-l.height)//2),l)
    b=np.asarray(b)[...,::-1]; [sai(b) for _ in range(32)]
ff.stdin.close(); ff.wait()

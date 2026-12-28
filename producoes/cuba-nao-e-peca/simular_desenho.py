# Simulacao da cena 1 de "Tres segundos": noite na cor (o vermelho continua vivo), camera e som. python simular_desenho.py <pasta de saida>
import sys,cv2,subprocess,numpy as np
D='../../out/tres-segundos/'; S=sys.argv[1]; W,H,F=1080,1920,24
def noite(n):
    f=cv2.imread(D+n).astype('f4')/255; h=cv2.cvtColor(f,cv2.COLOR_BGR2HSV); q=np.minimum(h[...,0],360-h[...,0])
    m=np.clip((16-q)/6,0,1)*np.clip((h[...,1]-.5)/.1,0,1)*np.clip((h[...,2]-.25)/.15,0,1); k=(m>.5).astype('u1'); nc,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((41,41)))); viva=st[:,4]>9000; viva[0]=False; viva&=np.array([(h[...,1][(lb==i)&(k>0)]>.72).mean()>.5 if v else False for i,v in enumerate(viva)]); m=viva[lb].astype('f4')*np.clip((h[...,1]-.28)/.12,0,1)*np.clip((24-q)/8,0,1); m=cv2.GaussianBlur(m,(0,0),4)[...,None]
    yy,xx=np.mgrid[0:f.shape[0],0:f.shape[1]].astype('f4'); vin=1-.42*np.clip(np.hypot(xx/f.shape[1]-.5,(yy/f.shape[0]-.45)*1.1)*1.35,0,1)**1.8; g=f**1.35*np.float32([.70,.60,.47])*vin[...,None]; return np.clip(g*(1-m)+f*np.float32([.80,.80,.98])*m,0,1)*255
im=[noite(n) for n in ('1A-caca.png','1B-sombra.png','1C-lencol.png')]
for i,x in zip('ABC',im): cv2.imwrite(f'{S}/1{i}-noite.png',x.astype('u1'))
R=np.random.RandomState(2).uniform(-1,1,(900,3)); liso=lambda x:np.array([np.interp(x,np.arange(900),R[:,k]) for k in range(3)])
# imagem, quadros, camera de, ate (x,y,zoom em 1080x1920), tremor
P=[(0,36,(470,820,1.22),(560,980,1.03),1.3),(1,29,(420,1120,1.28),(600,800,1.12),.5),(2,29,(620,900,1.05),(560,820,1.32),.9)]
sai='%s/cena1-simulacao.mp4'%S; SR=48000; T=sum(p[1] for p in P)/F; N=int(T*SR); rng=np.random.RandomState(1)
def fil(a,lo,hi): X=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(X/np.sqrt(1+(f/hi)**6)[:,None]/np.sqrt(1+(lo/f)**6)[:,None],len(a),axis=0)
t=np.arange(N)/SR; r=rng.randn(N,2); a,b,c=[x/x.std() for x in (fil(r,40,220),fil(r,300,1800),fil(r,1800,6000))]
e=np.where(t<.35,.25+.75*(t/.35)**2,np.exp(-(t-.35)/1.1)); o=(a*.9*e[:,None]+b*.55*(e**1.5)[:,None]+c*.22*(e**2.5)[:,None])*.22 # o caca: chega, passa e vai embora
p=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss','19.08','-i','sons/percussao.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2)[:N]; o[:len(p)]+=p*.55
for s in (0,36/F): k=int(s*SR); u=np.arange(min(SR,N-k))/SR; o[k:k+len(u)]+=(np.sin(2*np.pi*(40*u+65*(1-np.exp(-u*16))/16))*np.exp(-u*4)*.5)[:,None]
o=np.tanh(o*1.4); o*=.8/abs(o).max(); j=int(.12*SR); o[-j:]*=np.linspace(1,0,j)[:,None]; o.astype('f4').tofile(S+'/s.f32')
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','24','-i','-','-f','f32le','-ar','48000','-ac','2','-i',S+'/s.f32','-c:v','libx264','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',sai],stdin=subprocess.PIPE)
for i,n,A,Z,s in P:
    for q in range(n):
        ac=0
        for k in range(8):
            d=q+(.6*k/8 if q else 0); u=1-(1-d/n)**1.7; x,y,z=[a+(b-a)*u for a,b in zip(A,Z)]; w=s*np.exp(-d/5)+.12; v=liso(d+100*i); x+=v[0]*30*w; y+=v[1]*38*w; z*=1+.03*w; esc=W/im[i].shape[1]*z
            x=np.clip(x,W/2/z,W-W/2/z); y=np.clip(y,H/2/z,H-H/2/z); M=np.float32([[esc,0,W/2-x*z],[0,esc,H/2-y*z]]); ac=ac+cv2.warpAffine(im[i],M,(W,H),flags=cv2.INTER_AREA if esc<1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        ff.stdin.write(np.clip(ac/8,0,255).astype('u1').tobytes())
ff.stdin.close(); ff.wait()

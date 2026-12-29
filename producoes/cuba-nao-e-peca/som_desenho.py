# python som_desenho.py <saida.wav> <trilha.wav de trilha_cinema.py> [ganho em dB] [clarao]. Clarao em 7,125 s; o som chega em 10,125 s: tres segundos exatos
# Com 'clarao' no fim, a explosao tambem se ouve no clarao (versao B)
import sys,subprocess,numpy as np
B='clarao' in sys.argv; SR=48000; F=24; N=int(545/F*SR); rng=np.random.RandomState(1); o=np.zeros((N,2)); mus=np.zeros((N,2))
def L(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'sons/{n}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
def fil(a,lo,hi): X=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(X/np.sqrt(1+(f/hi)**6)[:,None]/np.sqrt(1+(lo/f)**6)[:,None],len(a),axis=0)
c=lambda a,x,y:a[int(x*SR):int(y*SR)].copy()
def put(a,q,pk,fi=.004,fo=.05,em=None):
    a=a*10**(pk/20)/abs(a).max(); i,j=int(fi*SR),int(fo*SR); a[:i]*=np.linspace(0,1,i)[:,None]; a[-j:]*=np.linspace(1,0,j)[:,None]**1.5; s=int(q/F*SR); n=min(len(a),N-s); (o if em is None else em)[s:s+n]+=a[:n]
def grave(d,f0=105,f1=38): t=np.arange(int(d*SR))/SR; return (np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*14))/SR))*np.exp(-t*3.6/d))[:,None]*np.ones(2)
def ruido(d,lo,hi): r=fil(rng.randn(int(d*SR),2),lo,hi); return r/r.std()
mus=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)[:N].copy()
def explosao(d=5.5,longe=False):
    # estalo, corpo que escurece, queda de grave, ronco que rola, ecos nos predios e destrocos
    k=int(d*SR); t=np.arange(k)/SR; e=lambda a,q:(np.clip(t/a,0,1)*np.exp(-t*q))[:,None]
    x=ruido(d,300,7000)*e(.0015,16)*1.1+ruido(d,90,1400)*e(.004,4.2)*1.3+ruido(d,45,420)*e(.02,1.5)*1.0
    y=np.cumsum(rng.randn(k)); mod=fil(rng.randn(k,1),.5,7); x+=ruido(d,28,170)*(e(.12,.75)*(1+.9*np.clip(mod/mod.std(),-1,2)))*.9
    x+=np.tanh(3*np.sin(2*np.pi*np.cumsum(30+85*np.exp(-t*7))/SR))[:,None]*e(.003,2.4)*1.7
    for q,g in ((.31,.34),(.62,.24),(1.05,.17)): j=int(q*SR); x[j:]+=fil(x[:-j],40,1500)*g
    for _ in range(60): j=int((.25+rng.rand()**1.4*2.6)*SR); m=int(rng.uniform(.03,.12)*SR); r=ruido(m/SR+.001,250,rng.uniform(900,2600))[:m]; r*=(np.sin(np.pi*np.linspace(0,1,m))**1.5*rng.uniform(.03,.13)*np.exp(-j/SR*.5))[:,None]; x[j:j+m]+=r*[rng.rand(),rng.rand()]
    if longe: x=fil(x,30,900)
    return np.tanh(x*.75)
p=L('pedra-na-mesa-3'); k=abs(p).max(1).argmax(); p=fil(p[max(0,k-240):],40,3500)
# 1: o caca ja entra passando por cima; musica intensa no primeiro tempo do compasso, corta seco no quarto
put(c(L('ts-caca-2'),.55,4.9),0,-4,.004,1.8); put(c(L('ts-lencol'),.08,1.3),50,-9,.004,.2); put(grave(.9),0,-8)
# 2: quarto. Piano e grilos, cortados pelo clarao
put(c(L('noite-na-rua'),1,1+100/F),71,-25,.4,.03); put(c(L('ts-cachorro'),.42,1.75),146,-21,.02,.1)
# 3 e 4: silencio, quase nada de ar
put(ruido(2.95,80,400),171,-52,.3,.02)
# 5: o som chega
put(explosao(),243,0,.001,2.5); put(c(L('ts-estrondo-2'),0,5.2),243,-4,.001,2.2)
if B: put(explosao(2.98,True),171,-5,.002,1.2)
put(c(L('ts-janela'),.02,2.4),244,-8,.002,.6); put(c(L('ts-copo'),.24,1.3),258,-10,.004,.2)
put(c(L('ts-lencol-solto'),.42,1.4),271,-11,.01,.2); put(c(L('ts-rua'),.25,3.6),284,-10,.15,1.0); put(c(L('ts-tinta'),.2,1.75),313,-12,.1,.3)
# 6: amanhecer. A orquestra abre em re maior em CUBA (quadro 449)
put(c(L('ts-amanhecer'),.1,7.9),347,-22,.6,1.2); put(c(L('ts-mao'),.25,1.2),402,-19,.05,.2)
put(p,371,-15,.002,.3); put(grave(1.1),372,-13); [put(p,a,-19,.002,.3) for a in (443,445,447)]; put(p,449,-14,.002,.4); put(grave(1.4),449,-12); put(grave(.8),461,-17)
put(ruido(1.6,60,260)*np.exp(-np.arange(int(1.6*SR))/SR/.5)[:,None],468,-21,.12,.4)
# a musica abre espaco para a explosao
tt=np.arange(N)/SR-243/F; mus*=(1-.6*np.where(tt>=0,np.exp(-np.clip(tt,0,99)/.45),0))[:,None]; x=o+mus*.72; x=np.tanh(x*1.15)/1.15
cmd=['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','volume=%fdB,lowpass=f=15000,aresample=192000,alimiter=limit=0.5:level=disabled:attack=1:release=80,aresample=48000','-c:a','pcm_s24le',sys.argv[1]]
g=float(sys.argv[3]) if len(sys.argv)>3 else 0; cmd=[a%g if '%f' in a else a for a in cmd]
subprocess.run(cmd,input=x.astype('f4').tobytes(),check=True)
r=lambda a:[int(20*np.log10(np.sqrt((a[int(i*SR/2):int((i+1)*SR/2)]**2).mean())+1e-6)) for i in range(45)]
print('musica ',r(mus)); print('efeitos',r(o))

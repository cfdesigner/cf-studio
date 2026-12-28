# python som_desenho.py <saida.wav> [ganho em dB]. Clarao em 7,125 s; o som chega em 10,125 s: tres segundos exatos
# Duas musicas: ts-musica-calma (quarto e amanhecer) e ts-musica-intensa (caca e chegada do som, 100 bpm, compasso em 0,43 + 2,4k s)
import sys,subprocess,numpy as np
SR=48000; F=24; N=int(545/F*SR); rng=np.random.RandomState(1); o=np.zeros((N,2)); mus=np.zeros((N,2))
def L(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'sons/{n}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
def fil(a,lo,hi): X=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(X/np.sqrt(1+(f/hi)**6)[:,None]/np.sqrt(1+(lo/f)**6)[:,None],len(a),axis=0)
c=lambda a,x,y:a[int(x*SR):int(y*SR)].copy()
def put(a,q,pk,fi=.004,fo=.05,em=None):
    a=a*10**(pk/20)/abs(a).max(); i,j=int(fi*SR),int(fo*SR); a[:i]*=np.linspace(0,1,i)[:,None]; a[-j:]*=np.linspace(1,0,j)[:,None]**1.5; s=int(q/F*SR); n=min(len(a),N-s); (o if em is None else em)[s:s+n]+=a[:n]
def grave(d,f0=105,f1=38): t=np.arange(int(d*SR))/SR; return (np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*14))/SR))*np.exp(-t*3.6/d))[:,None]*np.ones(2)
def ruido(d,lo,hi): r=fil(rng.randn(int(d*SR),2),lo,hi); return r/r.std()
calma,forte=L('ts-musica-calma'),L('ts-musica-intensa'); p=L('pedra-na-mesa-3'); k=abs(p).max(1).argmax(); p=fil(p[max(0,k-240):],40,3500)
# 1: o caca ja entra passando por cima; musica intensa no primeiro tempo do compasso, corta seco no quarto
put(c(forte,.42,.42+71/F),0,-2,.002,.05,mus); put(c(L('ts-caca-2'),.55,4.9),0,-4,.004,1.8); put(c(L('ts-lencol'),.08,1.3),50,-9,.004,.2); put(grave(.9),0,-8)
# 2: quarto. Violao e grilos, cortados pelo clarao
put(c(calma,3.12,3.12+100/F),71,-4,.01,.03,mus); put(c(L('noite-na-rua'),1,1+100/F),71,-25,.4,.03); put(c(L('ts-cachorro'),.42,1.75),146,-21,.02,.1)
# 3 e 4: silencio, quase nada de ar
put(ruido(2.95,80,400),171,-52,.3,.02)
# 5: o som chega
put(c(L('ts-estrondo-2'),0,5.2),243,-1,.001,2.2); put(grave(2.2,110,32),243,-6); put(c(L('ts-janela'),.02,2.4),244,-8,.002,.6); put(c(L('ts-copo'),.24,1.3),258,-10,.004,.2)
put(c(L('ts-lencol-solto'),.42,1.4),271,-11,.01,.2); put(c(L('ts-rua'),.25,3.6),284,-10,.15,1.0); put(c(L('ts-tinta'),.2,1.75),313,-12,.1,.3)
m=c(forte,10.02,10.02+110/F); t=np.arange(len(m))/SR; q=np.clip((t-69/F)/(38/F),0,1)[:,None]; m=(m*(1-q)+fil(m,30,260)*q)*(1-q)**.7*(1-.45*np.exp(-t/.35))[:,None]; put(m,243,0,.002,.1,mus) # escorre junto com a tinta
# 6: amanhecer. O ultimo acorde do violao cai em CUBA (quadro 449)
put(c(calma,22.70,30.6),449-(27.0-22.70)*F,-2,.02,.8,mus); put(c(L('ts-amanhecer'),.1,7.9),347,-22,.6,1.2); put(c(L('ts-mao'),.25,1.2),402,-19,.05,.2)
put(p,371,-15,.002,.3); put(grave(1.1),372,-13); [put(p,a,-19,.002,.3) for a in (443,445,447)]; put(p,449,-14,.002,.4); put(grave(1.4),449,-12); put(grave(.8),461,-17)
put(ruido(1.6,60,260)*np.exp(-np.arange(int(1.6*SR))/SR/.5)[:,None],468,-21,.12,.4)
x=o+mus; x=np.tanh(x*1.15)/1.15
cmd=['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','volume=%fdB,aresample=192000,alimiter=limit=0.71:level=disabled:attack=1:release=80,aresample=48000','-c:a','pcm_s24le',sys.argv[1]]
g=float(sys.argv[2]) if len(sys.argv)>2 else 0; cmd=[a%g if '%f' in a else a for a in cmd]
subprocess.run(cmd,input=x.astype('f4').tobytes(),check=True)
r=lambda a:[int(20*np.log10(np.sqrt((a[int(i*SR/2):int((i+1)*SR/2)]**2).mean())+1e-6)) for i in range(45)]
print('musica ',r(mus)); print('efeitos',r(o))

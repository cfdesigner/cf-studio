# python som_ritmo.py <saida.wav>  Percussao do comeco ao fim + impactos, graves, passagens de ar e subidas (sintetizados aqui)
import sys,subprocess,numpy as np
from ritmo import *
SR=48000; N=int((Q(P[-1][4])/FPS+.3)*SR); o=np.zeros((N,2)); rng=np.random.RandomState(1); T=lambda b: Q(b)/FPS
def L(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',n if '/' in n else f'sons/{n}.mp3','-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
def fil(a,lo=0,hi=1e9):
    F=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(F*(1/np.sqrt(1+(f/hi)**6)/np.sqrt(1+(lo/f)**6))[:,None],len(a),axis=0)
c=lambda a,x,y:a[int(x*SR):int(y*SR)]
def put(a,t,pk,fi=.004,fo=.05):
    a=a*10**(pk/20)/abs(a).max(); i,j=int(fi*SR),int(fo*SR); a[:i]*=np.linspace(0,1,i)[:,None]; a[-j:]*=np.linspace(1,0,j)[:,None]
    s=int(t*SR); 
    if s<0: a=a[-s:]; s=0
    n=min(len(a),N-s); o[s:s+n]+=a[:n]
def grave(d=1.1,f0=105,f1=40): # impacto grave
    t=np.arange(int(d*SR))/SR; f=f1+(f0-f1)*np.exp(-t*16); s=np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*4.2/d); n=fil(rng.randn(len(t),2),40,900)*np.exp(-t*22)[:,None]; return s[:,None]+n*1.2
def ar(d=.42,f0=350,f1=2600): # passagem de ar do chicote, pico no corte
    n=int(d*SR); x=np.linspace(0,1,n); r=rng.randn(n,2); a,b=fil(r,f0,f0*3),fil(r,f1*.5,f1); e=np.where(x<.6,(x/.6)**2.2,((1-x)/.4)**1.6); m=np.exp(-((x-.6)/.25)**2); return (a/a.std()*(1-m)[:,None]+b/b.std()*m[:,None])*e[:,None]
def sobe(d): # subida de tensao
    n=int(d*SR); x=np.linspace(0,1,n); f=70*2**(x*1.6); s=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.5)/SR); r=rng.randn(n,2); a,b=fil(r,200,900),fil(r,900,4500)
    return (s[:,None]*.5+(a/a.std()*(1-x)[:,None]+b/b.std()*x[:,None])*.35)*(x**2.3)[:,None]
# percussao: cheia, abafada na mesa (vai abrindo), cheia com tudo, silencio, e volta depois da batida
p=L('percussao'); seg=lambda b,x,y: c(p,b*B+.03+x*B,b*B+.03+y*B)
put(seg(0,0,7),0,-6,.002,.06)
put(seg(32,0,7),T(18),-3,.002,.05); put(seg(16,1,4),T(27),-9,.02,.05)
E='../../public/entrada/cuba/cena-'
# impactos nos cortes
for b,g in ((0,-4),(3.5,-7),(4,-7),(4.5,-7),(6,-2),(12,-12),(13,-9),(18,-2),(21,-7),(23.5,-2),(26,-1),(30,-7)): put(grave(1.6 if g>-3 else .8),T(b),g)
pd=[L(f'pedra-na-mesa-{i}') for i in (1,2,3)]
def bate(i,b,g):
    a=pd[i]; k=abs(a).max(1).argmax(); put(a[max(0,k-240):k+int(.9*SR)],T(b)-.005,g,.002,.4)
bate(0,3.5,-9); bate(1,4,-9); bate(0,4.5,-8); bate(1,18,-7); bate(2,26,-1)
# o silencio: so os grilos, bem baixo. A peca bate na mesa sozinha, com um eco curto
v=c(L('noite-na-rua'),1,1+7.2*B+.5); put(v,T(7)-.1,-27,.9,1.2)
bate(0,10,-5); e=pd[0]; k=abs(e).max(1).argmax(); e=fil(e[k:k+int(.5*SR)],200,2200)
for i,g in ((.16,-19),(.31,-24),(.47,-29)): put(e,T(10)+i,g,.004,.3)
put(c(L(E+'6-v1.mp4'),.583+22/24,.583+22/24+1.5*B),T(16.5),-8,.03,.05) # dedos em sincronia com a imagem
q=L('quedas-2'); put(c(q,.3,3),T(6)-.1,-3,.02,1.4); put(fil(c(q,.3,2.4),0,1500),T(23.5)-.08,-7,.02,.8)
r=L('pedra-rangendo'); put(c(r,0,2.0),.05,-9,.05,.1); put(c(r,.2,1.7),T(21),-10,.1,.2); put(fil(c(r,0,1.75),0,420),T(13.6),-17,.7,.4)
for a in P:
    if a[7] in ('d','e','b','c'): put(ar(),T(a[3])-.25,-11,.02,.05)
    if a[7]=='zo': put(ar(.7,200,1800),T(a[3])-.42,-9,.02,.05)
put(sobe(2*B),T(1.5),-12,.01,.02); put(sobe(4*B),T(14),-8,.01,.012); put(sobe(1.5*B),T(22),-10,.01,.012)
s=c(q,.3,1.3)[::-1]; put(s,T(26)-len(s)/SR,-13,.3,.01) # som invertido puxando para a batida final
o=np.tanh(o*1.5)/1.5; o*=.86/abs(o).max()
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',sys.argv[1]],input=o.astype('f4').tobytes())

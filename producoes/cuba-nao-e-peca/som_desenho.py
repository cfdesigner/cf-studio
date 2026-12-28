# python som_desenho.py <saida.wav>. Clarao em 7,125 s; o som chega em 10,125 s: tres segundos exatos
import sys,subprocess,numpy as np
SR=48000; F=24; N=int(545/F*SR); o=np.zeros((N,2)); rng=np.random.RandomState(1)
def L(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'sons/{n}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
def fil(a,lo,hi): X=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(X/np.sqrt(1+(f/hi)**6)[:,None]/np.sqrt(1+(lo/f)**6)[:,None],len(a),axis=0)
c=lambda a,x,y:a[int(x*SR):int(y*SR)]
def put(a,q,pk,fi=.004,fo=.05):
    a=a*10**(pk/20)/abs(a).max(); i,j=int(fi*SR),int(fo*SR); a[:i]*=np.linspace(0,1,i)[:,None]; a[-j:]*=np.linspace(1,0,j)[:,None]; s=int(q/F*SR); n=min(len(a),N-s); o[s:s+n]+=a[:n]
def ruido(d,lo,hi): r=fil(rng.randn(int(d*SR),2),lo,hi); return r/r.std()
def grave(d,f0=105,f1=38): t=np.arange(int(d*SR))/SR; return (np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*14))/SR))*np.exp(-t*3.6/d))[:,None]*np.ones(2)
p=L('percussao'); q=L('quedas-2')
# 1: o caca
t=np.arange(int(3.6*SR))/SR; e=np.where(t<.35,.25+.75*(t/.35)**2,np.exp(-(t-.35)/1.0))[:,None]; put(ruido(3.6,40,220)*.9*e+ruido(3.6,300,1800)*.5*e**1.5+ruido(3.6,1800,6000)*.2*e**2.5,0,-4,.004,.8)
put(c(p,19.08,19.08+71/F),0,-7,.002,.12); put(grave(1),0,-5); put(grave(.7),29,-9); put(grave(.7),50,-9)
# 2: calma, so os grilos, e eles param no clarao
put(c(L('noite-na-rua'),1,1+104/F),68,-24,.5,.05)
# musica calma (provisoria): violao de nailon sintetizado, la menor. Corta seco no clarao e volta no amanhecer
def corda(f,d,v):
    n=int(d*SR); per=SR/f; P=int(per); b=rng.uniform(-1,1,P); b=np.convolve(np.r_[b,b],np.ones(9)/9,'same')[:P]; y=np.zeros(n+P+1); y[:P]=b-b.mean(); fr=per-P
    for i in range(P,n,P-1): j=min(i+P-1,n); y[i:j]=.9965*(.5*y[i-P:j-P]+.5*np.where(np.arange(i,j)-P-1>=0,y[np.arange(i,j)-P-1],0))
    return y[:n]*v*np.minimum(1,np.arange(n)/60)
def violao(q,notas,dur,pk,fo):
    a=np.zeros(int(dur*SR))
    for t0,f,v in notas:
        i=int(t0*SR); w=corda(f,min(3.2,dur-t0),v); a[i:i+len(w)]+=w
    st=np.stack([a,np.r_[np.zeros(420),a[:-420]]],1); r=fil(st,70,5200); eco=sum(np.r_[np.zeros((int(k*SR),2)),r[:len(r)-int(k*SR)]]*g for k,g in((.09,.22),(.17,.16),(.29,.1),(.43,.06))); put(r+eco,q,pk,.004,fo)
A2,E3,A3,C4,E4,B3,F2,C3,F3,D4,G3,A4,G4=110,164.8,220,261.6,329.6,246.9,87.3,130.8,174.6,293.7,196,440,392
m=.2975
violao(71,[(0,A2,1),(m,E3,.6),(2*m,A3,.6),(3*m,C4,.8),(4*m,E4,.9),(6*m,C4,.6),(7*m,F2,1),(8*m,C3,.6),(9*m,F3,.6),(10*m,A3,.7),(11*m,D4,.8),(12*m,C4,.7)],100/F,-11,.03)
violao(356,[(0,A2,1),(2*m,E3,.6),(3*m,A3,.6),(4*m,C4,.8),(6*m,E4,.9),(8*m,F2,1),(10*m,C3,.6),(11*m,A3,.7),(12*m,D4,.8),(93/F,A2,1.1),(93/F+.03,E3,.9),(93/F+.06,A3,.9),(93/F+.09,E4,1),(93/F+5*m,A4,.6)],7.6,-11,1.8)
# 3 e 4: silencio. Um fio de ar, quase nada
put(ruido(3.0,80,400),171,-52,.3,.02)
# 5: o som chega
put(grave(2.6,120,32),243,-1); put(c(q,.3,3.2),242,-3,.01,1.2); put(ruido(2.2,30,900)*np.exp(-np.arange(int(2.2*SR))/SR/.5)[:,None],243,-4,.002,.4)
g=np.zeros((int(1.1*SR),2)) # vidro
for _ in range(46):
    k=int(rng.exponential(.16)*SR)%len(g); f=rng.uniform(2200,7500); u=np.arange(len(g)-k)/SR; g[k:]+=(np.sin(2*np.pi*f*u)*np.exp(-u*rng.uniform(18,50))*rng.uniform(.2,1))[:,None]*rng.uniform(.4,1,2)
put(g,244,-17,.006,.3)
put(c(p,19.08,19.08+107/F),243,-5,.002,1.6)
for a in (257,271,286): put(grave(.8),a,-7)
put(ruido(1.3,250,1600)*np.sin(np.linspace(0,np.pi,int(1.3*SR)))[:,None]**2,312,-15,.05,.2)
# 6: amanhecer: vento e um acorde baixo que cresce
u=np.arange(int(7.6*SR))/SR; x=sum(np.sin(2*np.pi*h*u+i)*w for i,(h,w) in enumerate(((110,1),(110.4,.8),(164.8,.7),(220,.6),(261.6,.4),(329.6,.3)))); put((x*np.clip(u/3.5,0,1)**1.3)[:,None]*np.ones(2),345,-15,.5,1.6)
put(ruido(7.5,150,700)*(.6+.4*np.sin(u[:int(7.5*SR)]*1.3))[:,None],340,-31,1,1.5)
r=L('pedra-na-mesa-3'); k=abs(r).max(1).argmax(); put(r[max(0,k-240):],446,-8,.002,.4); put(grave(1.6),449,-3); put(grave(1.0),461,-7)
for a_ in (443,445,447): put(grave(.35),a_,-15)
put(grave(1.2),372,-4); put(r[max(0,k-240):],371,-12,.002,.3) # QUEM? bate
put(ruido(1.6,60,260)*np.exp(-np.arange(int(1.6*SR))/SR/.5)[:,None],468,-19,.12,.4) # onda de "o mundo ouviu"
o=np.tanh(o*1.4)/1.4; o*=.84/abs(o).max(); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=0.62:level=0:attack=1:release=60,aresample=48000',sys.argv[1]],input=o.astype('f4').tobytes())
m=o.mean(1); print('dB por segundo',[int(20*np.log10(np.sqrt((m[i*SR:(i+1)*SR]**2).mean())+1e-6)) for i in range(22)])

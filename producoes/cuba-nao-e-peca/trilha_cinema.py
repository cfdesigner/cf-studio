# python trilha_cinema.py <saida.wav>. Trilha orquestral propria (sem IA paga), escrita em cima dos cortes, em quadros de 24 fps.
# Precisa de: apt-get install fluidsynth musescore-general-soundfont ; pip install midiutil
import sys,os,subprocess,tempfile,numpy as np
from concurrent.futures import ThreadPoolExecutor
from midiutil import MIDIFile
SR=48000; F=24; T=545/F+3; N=int(T*SR); SF='/usr/share/sounds/sf3/MuseScore_General_Full.sf3'; rng=np.random.RandomState(4)
G={'baixo':(43,-3,0),'cello':(42,-3,.25),'spic':(48,-4,-.2),'cordas':(48,-2,.1),'lentas':(49,-11,-.1),'trem':(44,-9,-.3),'trompa':(60,-5,-.25),'metal':(61,-7,.2),'trombone':(57,-6,.3),'coro':(52,-5,0),'piano':(0,1,.05),'timp':(47,-3,.1),'taiko':(116,-1,0),'solo':(42,-3,-.1)}
E={k:[] for k in G}; X={k:[] for k in G}
def n(g,p,a,b,v=90):
    for q in (p if isinstance(p,(list,tuple)) else [p]): E[g].append((q,a/F+rng.uniform(0,.006),max(.05,(b-a)/F),int(np.clip(v+rng.randint(-5,6),1,127))))
def exp(g,*pts): # (quadro, 0-127) com rampas
    for (a,x),(b,y) in zip(pts,pts[1:]):
        for t in np.arange(a,b,.75): X[g].append((t/F,int(x+(y-x)*(t-a)/(b-a))))
D,A,Bb,C,Fa,Gm=38,45,46,48,41,43
# 1. caca (0 a 71): ostinato em re menor subindo, tambores nos cortes 29 e 50, corta seco
q=71/20
for i in range(20): n('spic',[[50,62],[50,62],[53,65],[50,62],[57,69],[53,65]][i%6],i*q,(i+.7)*q,72+i*2+(14 if i%3==0 else 0)); n('baixo',38 if i<14 else 34,i*q,(i+.8)*q,95)
for t,v in ((0,120),(14.5,80),(21.5,90),(29,120),(39,88),(43,96),(50,125),(57,96),(60.5,104),(64,112),(67.5,120)): n('taiko',45,t,t+12,v); n('timp',38,t,t+8,v-20)
n('trombone',[38,45],0,28,96); n('trombone',[34,41],29,49,104); n('metal',[46,50,53,58],50,70,110); n('trompa',[57,62],50,70,108); exp('metal',(48,45),(70,127),(71,100)); exp('trompa',(48,50),(70,127),(71,100)); n('trem',[74,77],8,70,80); exp('trem',(0,20),(70,120),(71,110))
# 2. quarto (71 a 171): piano sozinho e um fio de cordas
for p,t,v in ((38,74,50),(69,74,62),(77,86,56),(76,98,60),(72,110,52),(34,110,48),(74,122,58),(70,134,50),(69,146,56),(41,146,46),(65,158,48)): n('piano',p,t,min(t+60,171),v)
n('lentas',[50,57,65],78,112,50); n('lentas',[46,58,65],110,148,50); n('lentas',[41,57,60],146,171,52); exp('lentas',(72,25),(110,70),(146,75),(171,60))
# 5. chegada do som (243 a 350): batida de 14 quadros, igual aos cortes; a orquestra escorre com a tinta
exp('lentas',(172,100),(174,100)); exp('metal',(240,127),(257,95),(271,110),(286,127),(310,120),(345,20)); exp('trompa',(240,127),(300,127),(345,25)); exp('trem',(240,120),(345,30))
for i in range(30):
    t=243+i*3.5; b=[38,38,34,34,31,33,38][min(6,i//4)]; n('spic',[b+12+[0,12,15,12][i%4],b+24+[0,12,15,12][i%4]],t,t+2.6,112 if i%4==0 else 92); n('baixo',b,t,t+3,112)
for i,(ch,a,b) in enumerate((([38,50,57,62,65],243,257),([34,46,58,62,65],257,271),([31,43,58,62,67],271,286),([33,45,57,61,64],286,312),([38,50,57,62,65],312,342))):
    n('trombone',ch[:2],a,b,118); n('metal',ch[1:],a,b,112); n('coro',[x+12 for x in ch[2:]],a,b,105); n('trem',[x+12 for x in ch[3:]],a,b,95); n('trompa',[69,70,74,73,69][i],a,b,118)
for t,v in ((243,127),(250,95),(253.5,100),(257,122),(264,96),(267.5,104),(271,124),(278,98),(281.5,108),(286,127),(293,98),(296.5,100),(300,116),(307,92),(313,112),(326,80)): n('taiko',45,t,t+20,v); n('timp',38,t,t+14,v-12)
exp('coro',(240,115),(300,120),(345,20)); exp('spic',(0,115),(240,115),(300,120),(345,15)); exp('trombone',(0,110),(300,127),(345,20))
# 6. amanhecer: lamento de violoncelo; em CUBA (449) a orquestra abre em re maior
exp('solo',(346,50),(362,110),(400,85),(425,115),(449,90)); [n('solo',p,a,b,88) for p,a,b in ((57,350,372),(65,372,388),(64,388,402),(62,402,424),(61,424,447))]
exp('cordas',(346,30),(400,60),(430,75),(449,118),(475,127),(500,105),(520,60),(544,0)); n('cordas',[38,50,53,57],350,376,62); n('cordas',[34,46,53,58],376,402,62); n('cordas',[31,43,50,58],402,424,66); n('cordas',[33,45,52,57,61],424,448,76)
for p,t in ((50,372),(74,376),(69,390),(70,402),(67,414),(69,424)): n('piano',p,t,t+40,56)
exp('coro',(420,15),(449,100),(475,120),(505,90),(540,10)); exp('trompa',(420,50),(461,100),(480,115),(505,80),(540,15)); exp('trombone',(440,70),(475,95),(510,70),(540,10))
n('cordas',[38,50,57,62,66,69],449,474,98); n('cordas',[31,43,59,62,67,71],474,493,98); n('cordas',[38,45,57,62,66,74],493,540,100); n('baixo',38,449,473,100); n('baixo',31,474,492,96); n('baixo',38,493,540,100)
n('coro',[62,66,69],449,474,92); n('coro',[62,67,71],474,493,92); n('coro',[62,66,69,74],493,538,96); n('trompa',57,449,461,96); n('trompa',62,461,474,104); n('trompa',67,474,484,108); n('trompa',66,484,493,104); n('trompa',69,493,536,108); n('trombone',[38,45],449,473,80); n('trombone',[43,50],474,492,80); n('trombone',[38,45],493,534,80)
for t,v in ((449,112),(461,92),(474,96),(493,112)): n('taiko',45,t,t+24,v); n('timp',38,t,t+24,v-14)
for p,t in ((38,449),(62,449),(66,455),(69,461),(74,467),(38,493),(78,493),(81,505)): n('piano',p,t,t+48,74)
tmp=tempfile.mkdtemp()
def faixa(g):
    pr,vol,pan=G[g]; m=MIDIFile(1); m.addTempo(0,0,60); m.addProgramChange(0,0,0,pr); m.addControllerEvent(0,0,0,11,110)
    for t,v in X[g]: m.addControllerEvent(0,0,t,11,v)
    for p,t,d,v in E[g]: m.addNote(0,0,p,t,d,v)
    a=f'{tmp}/{g}.mid'; m.writeFile(open(a,'wb')); r=subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','.5','-r',str(SR),'-T','raw','-O','float','-F',a+'.raw',SF,a],capture_output=True)
    x=np.fromfile(a+'.raw','f4').reshape(-1,2).astype(float)[:N]; x=np.vstack([x,np.zeros((N-len(x),2))]); print(f'{g}: pico {abs(x).max():.3f}')
    return x/(abs(x).max()+1e-9)*10**(vol/20)*np.array([1-max(0,pan),1+min(0,pan)])
with ThreadPoolExecutor(4) as p: st=dict(zip(G,p.map(faixa,G)))
# sala de concerto: cauda de 2,6 s mais escura que o som direto
def conv(x,ir): k=len(x)+len(ir); return np.fft.irfft(np.fft.rfft(x,k,axis=0)*np.fft.rfft(ir,k,axis=0),k,axis=0)[:len(x)]
def fil(a,lo,hi): Z=np.fft.rfft(a,axis=0); f=np.fft.rfftfreq(len(a),1/SR)+1e-9; return np.fft.irfft(Z/np.sqrt(1+(f/hi)**4)[:,None]/np.sqrt(1+(lo/f)**6)[:,None],len(a),axis=0)
t=np.arange(int(2.6*SR))/SR; ir=fil(rng.randn(len(t),2)*np.exp(-t*2.6)[:,None]*np.clip(t/.02,0,1)[:,None],140,4200); ir/=np.sqrt((ir**2).sum(0))
def corte(x,q,f=.012): i=int(q/F*SR); k=int(f*SR); y=x.copy(); y[i-k:i]*=np.linspace(1,0,k)[:,None]; y[i:]=0; return y
def trecho(a,b): y={k:v.copy() for k,v in st.items()}; i,j=int(a/F*SR),int(b/F*SR); s=np.zeros((N,2)); w=np.zeros((N,2)); [(s.__iadd__(v),w.__iadd__(v*{'taiko':.5,'timp':.5,'baixo':.3}.get(k,1))) for k,v in y.items()]; k=int(.12*SR); e=np.zeros(N); e[i:j]=1; e[j:j+k]=np.linspace(1,0,len(e[j:j+k])); e=e[:,None]; s*=e; w*=e; return s+conv(w,ir)*.42
o=corte(trecho(0,71),74,.1)*.8+corte(trecho(71,171),171,.03)*.62+trecho(242.5,346)*1.0+trecho(346,545)*.85
o=o[:int(545/F*SR)]; k=int(.5*SR); o[-k:]*=np.linspace(1,0,k)[:,None]; o/=abs(o).max(); o=np.tanh(o*1.6)/np.tanh(1.6)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',sys.argv[1]],input=(o*.9).astype('f4').tobytes(),check=True)
print([int(20*np.log10(np.sqrt((o[int(i*SR/2):int((i+1)*SR/2)]**2).mean())+1e-6)) for i in range(45)])

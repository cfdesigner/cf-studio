import sys
import subprocess,numpy as np
BATIDA=21.69-.17; SR=48000; T=26; o=np.zeros((T*SR,2))
def L(n): 
    r=subprocess.run(['ffmpeg','-v','error','-i',f'sons/{n}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(r,'f4').reshape(-1,2).astype(float)
def lp(a,f):
    F=np.fft.rfft(a,axis=0); h=1/np.sqrt(1+(np.fft.rfftfreq(len(a),1/SR)/f)**6); return np.fft.irfft(F*h[:,None],len(a),axis=0)
def put(a,t,pk,fi=.01,fo=.05,env=None):
    a=a.copy(); n=len(a); 
    if env is not None: a*=env[:,None]
    a*=10**(pk/20)/abs(a).max(); i=int(fi*SR); j=int(fo*SR); a[:i]*=np.linspace(0,1,i)[:,None]; a[-j:]*=np.linspace(1,0,j)[:,None]
    s=int(t*SR); n=min(n,len(o)-s); o[s:s+n]+=a[:n]
c=lambda a,x,y:a[int(x*SR):int(y*SR)]
put(c(L('pedra-rangendo'),0,2.5),0,-8,.08,.12)
q=lp(L('quedas-2'),1400)
put(c(q,.3,1.4),2.42,-12,.03,.7); put(c(q,.3,1.6),3.6,-9,.03,.8); put(c(L('quedas-2')*.4+q*.6,.3,3),4.52,-2,.03,.6)
put(c(L('noite-na-rua'),1,5.2),5.4,-25,.9,.5)
f=lp(L('quedas-2'),300); put(c(f,.3,1.6),8.66,-6,.03,.7)
put(c(L('dedos-1'),1.85,2.3),8.90,-20,.005,.1)
g=c(L('pedra-rangendo'),0,2.0); put(lp(g,420),10.0,-15,.7,.25) # a peca inclinando, grave; depois silencio
# cenas 6 a 9 e fecho (6 entra em 12.21, 7 em 14.46, 8 em 19.0, 9 em 20.92, logo em 23.96)
put(c(L('noite-na-rua'),1,6.4),14.3,-27,.8,1.2)
p=c(L('percussao'),16.35,21.5); n=len(p); x=np.linspace(0,1,n); esc=lp(p,500); p=esc*(1-x[:,None]**1.5)+p*x[:,None]**1.5
put(p,14.7,-5,.02,.02,env=10**((-22*(1-x)**1.2)/20)) # cresce ate 19.85, depois silencio
put(c(f,.3,1.8),17.75,-11,.05,.8) # a peca assenta de pe
put(L('pedra-na-mesa-3')[int(.55*SR):],BATIDA,-2,.005,.3)
# audio original dos videos, bem baixo, um entrando por cima do outro. (cena, entra em, inicio, fim, ganho dB, fade in, fade out, corte de agudos)
base=o.copy(); o[:]=0
def OR(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','../../public/entrada/cuba/cena-'+n+'.mp4','-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
for n,t,a,b,g,fi,fo,cg in (('1-v2',0,0,3.6,-22,.1,1.1,6000),('2-v1',2.1,0,5,-25,.4,1.9,6000),('3-v2',4.7,0,4.9,-3,1.3,1.2,7000),('4-v1',7.7,0,3.4,-24,.3,1.4,5000),('5-v1',8.6,0,3.5,-8,1.2,.12,7000),
    ('6-v1',12.21,.583,2.95,3,.1,.15,9000),('7-v1',14.3,0,5,-25,.6,1.5,4000),('8-v1',18.6,1.45,4.4,-20,.6,1.1,3000),('9-v1',20.92,.458,3.6,-20,.2,.8,7000)):
    x=lp(c(OR(n),a,b),cg); x=x-lp(x,1200) if n=='5-v1' else x; x=.07*np.tanh(x/.07) if n=='3-v2' else x; put(x,t,20*np.log10(abs(x).max())+g,fi,fo)
m=o.mean(1); print('originais',' '.join(f'{20*np.log10(np.sqrt((m[int(k*SR/2):int((k+1)*SR/2)]**2).mean())+1e-6):.0f}' for k in range(51)),'pico',round(20*np.log10(abs(o).max()),1)); o+=base
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',''+__import__('sys').argv[1]+''],input=o.astype('f4').tobytes())
m=o.mean(1)
for s in range(T): w=m[s*SR:(s+1)*SR]; print(s,f'{20*np.log10(np.sqrt((w**2).mean())+1e-6):.0f}',end=' | ')
i=abs(m[int(21.4*SR):int(22.3*SR)]).argmax()/SR+21.4; print('\nbatida',round(i,3))

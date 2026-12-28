import subprocess,numpy as np
SR=48000; T=24; o=np.zeros((T*SR,2))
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
put(c(L('pedra-rangendo'),0,2.2),0,-9,.15,.4)
q=lp(L('quedas-2'),1400)
for t,p in ((2.5,-7),(3.7,-6),(4.9,-4)): put(c(q,.3,2.6),t-.1,p,.03,1.2)
put(c(L('noite-na-rua'),1,5.2),5.9,-17,.5,.12)
f=lp(L('quedas-2'),260)
for t,p in ((8.5,-15),(9.4,-10)): put(c(f,.3,1.6),t-.1,p,.05,.6)
put(c(L('dedos-1'),.65,2.65),12.0,-9,.01,.1)
p=c(L('percussao'),16.35,21.5); n=len(p); x=np.linspace(0,1,n); esc=lp(p,500); p=esc*(1-x[:,None]**1.5)+p*x[:,None]**1.5
put(p,14.0,-5,.02,.02,env=10**((-22*(1-x)**1.2)/20))
put(L('pedra-na-mesa-3')[int(.55*SR):],21.25,-2,.005,.3)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',''+__import__('sys').argv[1]+''],input=o.astype('f4').tobytes())
m=o.mean(1)
for s in range(T): w=m[s*SR:(s+1)*SR]; print(s,f'{20*np.log10(np.sqrt((w**2).mean())+1e-6):.0f}',end=' | ')
i=abs(m[int(21.2*SR):int(22*SR)]).argmax()/SR+21.2; print('\nbatida',round(i,3))

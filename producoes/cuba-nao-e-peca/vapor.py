import cv2,sys,subprocess,numpy as np
c=cv2.VideoCapture(sys.argv[1]); f0=None; H,W=1920,1080
m=np.clip((900-np.arange(H))/120,0,1)[:,None,None].astype('f4')*.68
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-crf','14','-pix_fmt','yuv420p',sys.argv[2]],stdin=subprocess.PIPE)
while 1:
    ok,f=c.read()
    if not ok: break
    f=f.astype('f4'); f0=f if f0 is None else f0; p.stdin.write((f-m*np.clip(f-f0,0,None)).clip(0,255).astype('u1').tobytes())
p.stdin.close(); p.wait()

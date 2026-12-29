# 3A sem a explosao: quadro inicial do clarao. python quadro_escuro.py <entrada> <saida>
import sys,cv2,numpy as np
f=cv2.imread(sys.argv[1]).astype('f4'); h,w=f.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4')
hsv=cv2.cvtColor(f/255,cv2.COLOR_BGR2HSV); H,Sa,V=hsv[...,0],hsv[...,1],hsv[...,2]
quente=np.clip((62-H)/10,0,1)*np.clip((H-11)/4,0,1)*np.clip((Sa-.22)/.15,0,1)*np.clip((V-.2)/.12,0,1)*np.clip((1500-yy)/120,0,1)*np.clip((yy-560)/60,0,1)
branco=np.clip((V-.45)/.15,0,1)*(yy>1000)*(yy<1260)*(xx<1000); m=cv2.GaussianBlur(cv2.dilate(np.maximum(quente,branco),np.ones((5,5))),(0,0),4)[...,None]
frio=np.minimum(f@np.float32([.1,.3,.6]),95)[...,None]*np.float32([.50,.42,.34]); g=f*(1-m)+frio*m
# ceu: pedaco de cima espelhado, com o tom que ja existe ao lado da explosao
y0,y1=600,1078; ceu=cv2.flip(f[60:60+y1-y0,:],1); bx=lambda a:cv2.GaussianBlur(a,(0,0),90)
alvo=np.float32(f[700:1000,1000:1120].reshape(-1,3).mean(0)); ceu=np.clip(ceu-bx(ceu)+alvo*np.linspace(.85,1.0,y1-y0)[:,None,None],0,255)
teto=np.interp(np.arange(w),[0,200,290,380,480,590,700,840,900,1040,w],[1062,1062,1052,1050,1052,1056,1052,1052,1048,1030,1030])
a=np.clip((yy-y0)/90,0,1)*np.clip((teto[None]-yy)/7+.5,0,1)*np.clip((1000-xx)/130,0,1); a=a[...,None]; c=np.zeros_like(f); c[y0:y1]=ceu; o=g*(1-a)+c*a
cv2.imwrite(sys.argv[2],np.clip(o,0,255).astype('u1'))

import cv2,sys,numpy as np
import pathlib; E=str(pathlib.Path(__file__).resolve().parents[2]/'public/entrada/cuba')+'/'
def ler(f,a,b):
    c=cv2.VideoCapture(E+f); r=[]
    while 1:
        ok,x=c.read()
        if not ok: break
        r.append(cv2.resize(x,(1080,1920)))
    return r[a:b]
cl=cv2.createCLAHE(3,(8,8)); G=lambda f: cl.apply(cv2.GaussianBlur(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(0,0),1.2))
def rastro(fr,poly,modo='h'):
    """homografia acumulada quadro 0 -> i, por pontos dentro da face"""
    g=[G(f) for f in fr]; H=[np.eye(3)]; p0=np.float32(poly)
    for i in range(1,len(g)):
        cur=cv2.perspectiveTransform(p0[None],H[-1])[0]; m=np.zeros(g[0].shape,'u1'); cv2.fillPoly(m,[cur.astype('i4')],255); m=cv2.dilate(m,np.ones((13,13)))
        q=cv2.goodFeaturesToTrack(g[i-1],300,.006,9,mask=m); n,s,_=cv2.calcOpticalFlowPyrLK(g[i-1],g[i],q,None,winSize=(31,31),maxLevel=3); bk,s2,_=cv2.calcOpticalFlowPyrLK(g[i],g[i-1],n,None,winSize=(31,31),maxLevel=3)
        ok=(s.ravel()>0)&(np.abs(bk-q).reshape(-1,2).max(1)<.6); a,b=q[ok],n[ok]
        if len(a)<6: H.append(H[-1]); continue
        if modo=='h' and len(a)>12: h,_=cv2.findHomography(a,b,cv2.RANSAC,1.5)
        else: h,_=cv2.estimateAffine2D(a,b,ransacReprojThreshold=1.5); h=np.vstack([h,[0,0,1]])
        H.append(h@H[-1])
    return H

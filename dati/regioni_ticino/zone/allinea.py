# Passo 1: allinea la silhouette dell'immagine (carta_zone.png) ai comuni ticinesi dell'app
import json,numpy as np,cv2,os
from scipy import ndimage as ndi
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'..','..','..','app.html'),encoding='utf8').read()
i=s.index('<script id="chdata"');j=s.index('</script>',i)
d=json.loads(s[s.index('>',i)+1:j]);ti=d['K'].index('TI')
rings=[]
for c in d['com']:
    if c['k']!=ti:continue
    for r in c['p'].split('Z'):
        if r:rings.append(np.array([list(map(float,q.split(' '))) for q in r[1:].split('L')]))
allp=np.vstack(rings);x0,y0=allp.min(0);x1,y1=allp.max(0);print('bbox dati',x0,y0,x1,y1)
SC=4  # pixel raster per pixel dati
Wd,Hd=int((x1-x0+20)*SC),int((y1-y0+20)*SC)
m=np.zeros((Hd,Wd),np.uint8)
for r in rings:cv2.fillPoly(m,[np.round((r-[x0-10,y0-10])*SC).astype(np.int32)],255)
im=cv2.imread(os.path.join(D,'carta_zone.png'));g=im.mean(2)
# silhouette immagine: tutto ciò che non è sfondo bianco collegato al bordo (esclude freccia e riquadro a destra: x>490)
white=g>235
lab,n=ndi.label(white);bg=lab==lab[2,2]
sil=~bg;sil[:,495:]=False;sil[:30,:]=False
sil=ndi.binary_fill_holes(ndi.binary_closing(sil,iterations=2))
lab2,n2=ndi.label(sil);sz=ndi.sum(sil,lab2,range(1,n2+1));sil=lab2==(1+int(np.argmax(sz)))
ys,xs=np.nonzero(sil);print('sil bbox img',xs.min(),ys.min(),xs.max(),ys.max(),sil.sum())
cv2.imwrite(os.path.join(D,'sil.png'),sil.astype(np.uint8)*255)
# affine iniziale: bbox immagine -> bbox dati
sx=(x1-x0)/(xs.max()-xs.min());sy=(y1-y0)/(ys.max()-ys.min())
sc0=(sx+sy)/2
# trasformazione img(px) -> dati: x=a*u+b ; y=c*v+d (+ rotazione piccola) ; ottimizzo IoU con Nelder-Mead
from scipy.optimize import minimize
simg=sil.astype(np.uint8)
def warp(p):
    a,b,c,e,th,sh=p  # scala x, off x, scala y, off y, rot, shear
    ct,st=np.cos(th),np.sin(th)
    # dati->raster: raster = (dati-(x0-10))*SC ; img->dati: dx=a*u*ct - c*v*st*... semplificato
    M=np.array([[a*ct,-c*st+sh*a,b],[a*st,c*ct,e]])
    return M
def iou(p):
    M=warp(p)
    # raster coords of image pixels: R=(M*[u,v,1]-[x0-10,y0-10])*SC
    A=np.vstack([M*SC,[0,0,1]]);A[:2,2]=(M[:,2]-[x0-10,y0-10])*SC
    w=cv2.warpAffine(simg,A[:2],(Wd,Hd),flags=cv2.INTER_NEAREST)
    inter=((w>0)&(m>0)).sum();uni=((w>0)|(m>0)).sum();return 1-inter/uni
cx_img,cy_img=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2;cx_d,cy_d=(x0+x1)/2,(y0+y1)/2
p0=[sc0,cx_d-sc0*cx_img,sc0,cy_d-sc0*cy_img,0,0]
print('IoU iniziale',1-iou(p0))
best=p0
for it in range(3):
    r=minimize(iou,best,method='Nelder-Mead',options={'xatol':1e-4,'fatol':1e-6,'maxiter':3000,'initial_simplex':None});best=r.x;print(it,1-r.fun)
M=warp(best);print('M',M.tolist())
json.dump({'M':M.tolist(),'x0':x0,'y0':y0},open(os.path.join(D,'allinea.json'),'w'))
A=np.vstack([M*SC,[0,0,1]]);A[:2,2]=(M[:,2]-[x0-10,y0-10])*SC
w=cv2.warpAffine(simg,A[:2],(Wd,Hd),flags=cv2.INTER_NEAREST)
vis=np.zeros((Hd,Wd,3),np.uint8);vis[...,2]=m;vis[...,1]=w*255
cv2.imwrite(os.path.join(D,'allinea.png'),vis)

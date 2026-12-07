# Passo 2: segmenta l'immagine in 27 zone (watershed da semi posti sui nomi) e le riporta alle coordinate dell'app
import json,numpy as np,cv2,os
from scipy import ndimage as ndi
from skimage.segmentation import watershed
D=os.path.dirname(os.path.abspath(__file__));import sys;sys.path.insert(0,D)
from semi import SEEDS
im=cv2.imread(os.path.join(D,'carta_zone.png'));g=im.mean(2)
H,W=g.shape
# sfondo: bianco collegato agli angoli; freccia e riquadro esclusi dalla silhouette
white=g>235
lab,n=ndi.label(white);bg=lab==lab[2,2]
bg[470:520,:135]=True; bg[345:395,495:]=True      # freccia a sinistra, riquadro a destra
bgmask=bg
names=list(SEEDS)
mk=np.zeros((H,W),np.int32)
for i,nm in enumerate(names):
    for (u,v) in SEEDS[nm]:cv2.circle(mk,(u,v),3,i+1,-1)
lines=(g<200)&~bgmask
BARRIERE=[[(322,482),(305,502),(288,507),(270,516),(264,523)]]  # confini disegnati in grigio chiaro dentro il lago: li aggiungo a mano
bm=np.zeros((H,W),np.uint8)
for pl in BARRIERE:cv2.polylines(bm,[np.array(pl,np.int32)],False,255,2)
lines|=bm>0
lines=ndi.binary_dilation(lines,iterations=1)
free=~lines&~bgmask
dist=ndi.distance_transform_edt(free)
mk[bgmask]=len(names)+1
pass
ws=watershed(-dist,mk,mask=(~lines)|(mk>0))
# le linee prendono l'etichetta del pixel libero più vicino
idx=ndi.distance_transform_edt(ws==0,return_distances=False,return_indices=True)
ws=ws[tuple(idx)]
ws[ws==len(names)+1]=0
# riempie eventuali buchi dello sfondo interni
np.save(os.path.join(D,'ws.npy'),ws)
rng=np.random.RandomState(3);col=rng.randint(60,255,(len(names)+1,3));col[0]=[255,255,255]
vis=col[ws].astype(np.uint8)
for nm in names:
    u,v=SEEDS[nm][0];cv2.putText(vis,nm.replace(' ','')[:7],(u-20,v),cv2.FONT_HERSHEY_SIMPLEX,0.3,(0,0,0),1)
cv2.imwrite(os.path.join(D,'ws.png'),cv2.resize(vis,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST))
print({nm:int((ws==i+1).sum()) for i,nm in enumerate(names)})

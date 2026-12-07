# Passo 3: etichette immagine -> raster nello spazio dati -> poligoni (anelli) -> TI_ZN dentro app.html
import json,numpy as np,cv2,os,sys
from scipy import ndimage as ndi
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
from semi import SEEDS
APP=os.path.join(D,'..','..','..','app.html')
names=list(SEEDS)
REG={'Locarnese e Vallemaggia':0,'Bellinzonese':1,'Tre Valli':2,'Luganese':3,'Mendrisiotto':4}
ZREG={'Alta Blenio':2,'Media Blenio':2,'Bassa Blenio':2,'Riviera':2,'Alta Leventina':2,'Media Leventina':2,'Bassa Leventina':2,
'Lavizzara':0,'Rovana':0,'Fondo Valle Maggia':0,'Onsernone':0,'Terre di Pedemonte':0,'Centovalli':0,'Verzasca Valle':0,'Verzasca Piano':0,'Sponda destra':0,'Piano di Magadino':0,'Gambarogno':0,
'Bellinzona':1,'Vedeggio':3,'Capriasca':3,'Alto Malcantone':3,'Medio Malcantone':3,'Basso Malcantone':3,'Lugano':3,'Mendrisio':4,'Valle di Muggio':4,'Chiasso':4}
assert set(ZREG)==set(names)
# 1) pulizia etichette nell'immagine: tengo solo la componente più grande di ogni zona
ws=np.load(os.path.join(D,'ws.npy')).copy()
ws[ws>len(names)]=0
keep=np.zeros_like(ws)
for i in range(1,len(names)+1):
    lab,n=ndi.label(ws==i)
    if n==0:continue
    sz=ndi.sum(ws==i,lab,range(1,n+1));keep[lab==1+int(np.argmax(sz))]=i
# 2) estende le etichette a tutto (anche sfondo) col più vicino
idx=ndi.distance_transform_edt(keep==0,return_distances=False,return_indices=True)
full=keep[tuple(idx)]
# 3) raster nello spazio dati dentro i comuni ticinesi
A=json.load(open(os.path.join(D,'allinea.json')));M=np.array(A['M']);x0,y0=A['x0'],A['y0']
s=open(APP,encoding='utf8').read()
i=s.index('<script id="chdata"');j=s.index('</script>',i)
d=json.loads(s[s.index('>',i)+1:j]);ti=d['K'].index('TI')
rings=[]
for c in d['com']:
    if c['k']!=ti:continue
    for r in c['p'].split('Z'):
        if r:rings.append(np.array([list(map(float,q.split(' '))) for q in r[1:].split('L')]))
SC=4;ox,oy=x0-10,y0-10
allp=np.vstack(rings);x1,y1=allp.max(0)
Wd,Hd=int((x1-ox+10)*SC),int((y1-oy+10)*SC)
mask=np.zeros((Hd,Wd),np.uint8)
for r in rings:cv2.fillPoly(mask,[np.round((r-[ox,oy])*SC).astype(np.int32)],255)
mask=mask>0
# per ogni pixel raster -> coordinate dati -> pixel immagine (inversa di M)
Mi=np.linalg.inv(np.vstack([M[:,:2].T.T,[0,0]])[:2,:2]) if False else None
A2=M[:,:2];b2=M[:,2];Ai=np.linalg.inv(A2)
yy,xx=np.mgrid[0:Hd,0:Wd];dx=xx/SC+ox;dy=yy/SC+oy
u=Ai[0,0]*(dx-b2[0])+Ai[0,1]*(dy-b2[1]);v=Ai[1,0]*(dx-b2[0])+Ai[1,1]*(dy-b2[1])
ui=np.clip(np.round(u).astype(int),0,full.shape[1]-1);vi=np.clip(np.round(v).astype(int),0,full.shape[0]-1)
lab=full[vi,ui];lab[~mask]=0
# 4) pulizia nello spazio dati: filtro modale leggero e piccole isole
lab=cv2.medianBlur(lab.astype(np.uint8),5).astype(np.int32);lab[~mask]=0
for i in range(1,len(names)+1):
    L,n=ndi.label(lab==i)
    for k in range(1,n+1):
        m=L==k
        if m.sum()<60*SC*SC:   # < 60 px dati^2
            lab[m]=0
idx=ndi.distance_transform_edt(lab==0,return_distances=False,return_indices=True)
lab2=lab[tuple(idx)];lab2[~mask]=0
# 5) vettorizzazione
def rings_of(m,eps=1.5):
    cs,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    out=[]
    for c in cs:
        if cv2.contourArea(c)<8*SC*SC:continue
        a=cv2.approxPolyDP(c,eps,True)[:,0,:]
        if len(a)<3:continue
        out.append('M'+'L'.join('%g %g'%(round(px/SC+ox,1),round(py/SC+oy,1)) for px,py in a)+'Z')
    return ''.join(out)
zones=[]
for i,nm in enumerate(names,1):
    m=lab2==i
    dt=ndi.distance_transform_edt(m);py,px=np.unravel_index(np.argmax(dt),dt.shape)
    zones.append({'n':nm,'r':ZREG[nm],'p':rings_of(m),'lp':[round(px/SC+ox,1),round(py/SC+oy,1)]})
regs=[]
for k in range(5):
    m=np.isin(lab2,[i for i,nm in enumerate(names,1) if ZREG[nm]==k])
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))>0
    regs.append({'p':rings_of(m,2.0)})
out={'zone':zones,'reg':regs}
js='const TI_ZN='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';'
a='/*TI_ZN_START*/';b='/*TI_ZN_END*/'
if a not in s:
    k=s.index('/*TI_GR_END*/')+len('/*TI_GR_END*/');s=s[:k]+'\n'+a+'const TI_ZN=null;'+b+s[k:]
s=s[:s.index(a)+len(a)]+js+s[s.index(b):]
open(APP,'w',encoding='utf8').write(s)
print('zone',len(zones),'byte',len(js),'comune px',mask.sum(),'senza etichetta',int(((lab2==0)&mask).sum()))
# anteprima
cols=np.random.RandomState(5).randint(70,240,(len(names)+1,3));cols[0]=0
vis=cols[lab2].astype(np.uint8)
for z in zones:cv2.putText(vis,z['n'][:9],(int((z['lp'][0]-ox)*SC)-25,int((z['lp'][1]-oy)*SC)),cv2.FONT_HERSHEY_SIMPLEX,0.45,(0,0,0),1)
cv2.imwrite(os.path.join(D,'zone_dati.png'),vis)

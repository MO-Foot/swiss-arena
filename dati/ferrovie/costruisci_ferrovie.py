# Converte Ferrovie.geojson (EPSG:2056, da QGIS) in DB.rail dentro app.html (coordinate = pixel della carta arena)
import json,sys,os
D=os.path.dirname(os.path.abspath(__file__));APP=os.path.join(D,'..','..','app.html')
GEO={'cx':[1759.323222832368,895.8339284145278,0.016159342528644233],'cy':[1252.2332498214953,0.0190945177211006,-897.0730979843017],'E0':2660000,'N0':1185000,'div':100000}
a,b,c=GEO['cx'];d,e,f=GEO['cy'];det=b*f-c*e
def conv(E,N):
    u=(E-GEO['E0'])/GEO['div'];v=(N-GEO['N0'])/GEO['div'];return a+b*u+c*v,d+e*u+f*v
g=json.load(open(os.path.join(D,'Ferrovie.geojson')))
cells={}
for ft in g['features']:
    for ln in ft['geometry']['coordinates']:
        pts=[conv(p[0],p[1]) for p in ln]
        # elimina punti duplicati dopo arrotondamento a 0.1
        q=[];
        for x,y in pts:
            t=(round(x,1),round(y,1))
            if not q or q[-1]!=t:q.append(t)
        if len(q)<2:continue
        key=(int(q[0][0]//150),int(q[0][1]//150))
        cells.setdefault(key,[]).append(q)
rail=[]
for k in sorted(cells):
    p=''.join('M'+'L'.join('%g %g'%t for t in ln)+'Z' for ln in cells[k])
    rail.append({'p':p})
s=open(APP,encoding='utf8').read()
i=s.index('<script id="chdata"');j=s.index('>',i)+1
if '"rail":' in s[j:j+30]:
    k=s.index('"K":',j);s=s[:j]+'{'+s[k:]  # rimuove vecchio rail
assert s[j]=='{'
s=s[:j]+'{"rail": '+json.dumps(rail,separators=(', ',': '))+', '+s[j+1:]
open(APP,'w',encoding='utf8').write(s)
print(len(rail),'blocchi',sum(len(v) for v in cells.values()),'linee')

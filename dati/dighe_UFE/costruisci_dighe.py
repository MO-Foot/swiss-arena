"""Seleziona le dighe principali dai dati UFE (Stauanlagen unter Bundesaufsicht, CSV LV95)
e le inserisce come DB.dam in app.html (blocco chdata). Uso: python3 dati/dighe_UFE/costruisci_dighe.py"""
import csv,json,re,os
D=os.path.dirname(os.path.abspath(__file__));APP=os.path.join(D,'..','..','app.html')
def rd(f):return list(csv.DictReader(open(os.path.join(D,f),encoding='cp1252',newline='')))
GEO={'cx':[1759.323222832368,895.8339284145278,0.016159342528644233],'cy':[1252.2332498214953,0.0190945177211006,-897.0730979843017],'E0':2660000,'N0':1185000,'div':100000}
TIPO={'dt1':'sbarramento mobile (traversa)','dt2':'diga a contrafforti','dt3':'diga in pietrame','dt4':'diga ad archi multipli','dt5':'diga a gravità','dt6':'diga ad arco-gravità','dt7':'diga in terra','dt8':'diga ad arco'}
NOME={'Hongrin Nord':'Hongrin','Marmorera (Castiletto)':'Marmorera','Naret I':'Naret','Spitallamm':'Spitallamm (Grimsel)','Contra':'Contra (Verzasca)','Punt dal Gall':'Punt dal Gall (Livigno)'}
LAGO={'Grande Dixence':'Lac des Dix','Mauvoisin':'Lac de Mauvoisin','Luzzone':'Lago di Luzzone','Contra':'Lago di Vogorno','Emosson':"Lac d'Emosson",'Zeuzier':'Lac du Rawil','Göscheneralp':'Göscheneralpsee','Curnera':'Lai da Curnera','Zervreila':'Zervreilasee','Moiry':'Lac de Moiry','Limmern':'Limmernsee','Valle di Lei':'Lago di Lei','Gigerwald':'Gigerwaldsee','Punt dal Gall':'Lago di Livigno','Sambuco':'Lago del Sambuco','Nalps':'Lai da Nalps','Hongrin Nord':"Lac de l'Hongrin",'Mattmark':'Mattmarksee','Santa Maria':'Lago di Santa Maria','Albigna':"Lago da l'Albigna",'Spitallamm':'Grimselsee','Cavagnoli':'Lago dei Cavagnoli','Schräh':'Wägitalersee','Oberaar':'Oberaarsee','Räterichsboden':'Räterichsbodensee','Marmorera (Castiletto)':'Lai da Marmorera','Cleuson':'Lac de Cleuson','Les Toules':'Lac des Toules','Rossens':'Lac de la Gruyère','Naret I':'Lago del Naret','Vieux Emosson':'Lac du Vieux Emosson','Châtelot':'Lac du Châtelot','Lucendro':'Lago della Lucendro','Palagnedra':'Lago di Palagnedra'}
dam=rd('Dam.csv');fac={r['xtf_id'].strip():r for r in rd('Facility.csv')};res={r['facilityR3'].strip():r for r in rd('Reservoir.csv')}
rows=[]
for d in dam:
    k=d['facilityR2'].strip();r=res.get(k)
    rows.append(dict(n=d['DamName'].strip(),h=float(d['DamHeight']),y=int(d['ConstructionYear']),t=d['DamType'].strip(),E=float(d['x']),N=float(d['y']),v=float(r['ImpoundmentVolume']) if r and r['ImpoundmentVolume'].strip() else 0,fn=fac[k]['FacilityName'].strip()))
by={}
for r in rows:
    if r['fn'] not in by or r['h']>by[r['fn']]['h']:by[r['fn']]=r
sel=[r for r in by.values() if ((r['h']>=100 or r['v']>=10) and (r['h']>=70 or r['v']>=60)) or r['n']=='Palagnedra']
out=[]
for r in sorted(sel,key=lambda r:-r['h']):
    u=(r['E']-GEO['E0'])/GEO['div'];v=(r['N']-GEO['N0'])/GEO['div']
    x=GEO['cx'][0]+GEO['cx'][1]*u+GEO['cx'][2]*v;y=GEO['cy'][0]+GEO['cy'][1]*u+GEO['cy'][2]*v
    e={'n':NOME.get(r['n'],r['n']),'x':round(x,1),'y':round(y,1),'h':int(round(r['h'])),'a':r['y'],'t':TIPO[r['t']],'v':round(r['v'],1)}
    if r['n'] in LAGO:e['l']=LAGO[r['n']]
    out.append(e)
s=open(APP,encoding='utf-8').read()
m=re.search(r'(<script id="chdata" type="application/json">)(.*?)(</script>)',s,re.S)
d=json.loads(m.group(2));d['dam']=out
s=s[:m.start(2)]+json.dumps(d,ensure_ascii=False)+s[m.end(2):]
open(APP,'w',encoding='utf-8').write(s);print(len(out),'dighe inserite')

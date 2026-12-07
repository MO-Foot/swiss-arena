# Raggruppa i comuni ticinesi (nomi attuali in app.html) in 5 regioni e 17 sotto-regioni, come nell'immagine di Mo.
# Fonte delle appartenenze: SUPSI-ISPAT, Allegato 8 (comuni al 31.12.2015), adattata alle fusioni successive e alle sotto-regioni dell'immagine.
import json,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
from sottoregioni_2015 import R
APP=os.path.join(D,'..','..','app.html')
# sotto-regioni dell'immagine: (regione, nome, [(sotto-regione SUPSI, comuni da escludere)] oppure lista di comuni)
def L(r,s):return R[r][s].split(',')
G=[
 ('Locarnese e Vallemaggia','Vallemaggia',L('Locarnese e Vallemaggia','Vallemaggia')),
 ('Locarnese e Vallemaggia','Verzasca',L('Locarnese e Vallemaggia','Verzasca valle')+['Lavertezzo','Verzasca']),
 ('Locarnese e Vallemaggia','Onsernone',['Onsernone','Isorno','Gresso','Mosogno','Vergeletto']),
 ('Locarnese e Vallemaggia','Melezza',['Centovalli','Terre di Pedemonte']),
 ('Locarnese e Vallemaggia','Sponda destra',[c for c in L('Locarnese e Vallemaggia','Sponda destra e Gambarogno') if c!='Gambarogno']),
 ('Locarnese e Vallemaggia','Gambarogno',['Gambarogno']),
 ('Locarnese e Vallemaggia','Piano di Magadino',['Cugnasco-Gerra','Gordola','Tenero-Contra']),
 ('Bellinzonese','Bellinzonese',L('Bellinzonese','Bellinzona centro')+L('Bellinzonese','Bellinzona nord-est')+L('Bellinzonese','Bellinzona sud-ovest')),
 ('Tre Valli','Leventina',L('Tre Valli','Leventina')),
 ('Tre Valli','Blenio',L('Tre Valli','Blenio')),
 ('Tre Valli','Riviera',L('Tre Valli','Riviera')+['Riviera']),
 ('Luganese','Lugano',L('Luganese','Lugano')),
 ('Luganese','Malcantone',L('Luganese','Alto Malcantone')+L('Luganese','Medio Malcantone')+L('Luganese','Basso Malcantone')+['Tresa','Lema']),
 ('Luganese','Valli di Lugano',L('Luganese','Capriasca')+L('Luganese','Vedeggio')+["C'za Cadenazzo/Monteceneri","C'za Capriasca/Lugano"]),
 ('Mendrisiotto','Mendrisio',L('Mendrisiotto','Mendrisio centro')+['Val Mara']),
 ('Mendrisiotto','Valle di Muggio',L('Mendrisiotto','Valle di Muggio')),
 ('Mendrisiotto','Chiasso',L('Mendrisiotto','Chiasso')),
]
s=open(APP,encoding='utf8').read()
i=s.index('<script id="chdata"');j=s.index('</script>',i)
d=json.loads(s[s.index('>',i)+1:j]);ti=d['K'].index('TI')
names=[x['n'] for x in d['com'] if x['k']==ti]
regs=[];subs=[];seen={}
for r,n,cs in G:
    if r not in regs:regs.append(r)
    cs=[c for c in cs if c in names]
    for c in cs:
        assert c not in seen,(c,seen[c],n);seen[c]=n
    subs.append({'n':n,'r':regs.index(r),'c':cs})
miss=[n for n in names if n not in seen];print('non assegnati:',miss)
assert not miss
out={'reg':regs,'sub':subs}
js='const TI_GR='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';'
a='/*TI_GR_START*/';b='/*TI_GR_END*/'
assert a in s and b in s,'marcatori mancanti in app.html'
s=s[:s.index(a)+len(a)]+js+s[s.index(b):]
open(APP,'w',encoding='utf8').write(s);print(len(subs),'sotto-regioni',len(regs),'regioni',len(seen),'comuni')


const REF_B64="<<immagine/dati base64, 1920017 caratteri>>";
const CFG={nRef:40000,nPhoto:6000,maxDim:700};
const REF_TI="<<immagine/dati base64, 1920229 caratteri>>";
const MAPS={
 arena:{id:'arena',name:'Swiss Arena',sub:'Il grande tappeto della Svizzera',b64:REF_B64,n:CFG.nRef,A:null,mods:['esplora','cantoni','luoghi','popolazione','competenze','regioni','fiumi','tiregioni'],intro:'Appoggia il tablet sopra il tappeto e inquadra la carta: si aggancia da solo.',km:100},
 ticino:{id:'ticino',name:'Carta scolastica Ticino',sub:'Cantone Ticino, 1:150 000',b64:REF_TI,n:TIMETA.n,A:TIMETA.A,clipRef:TIMETA.clip,mods:['esplora','luoghi','fiumi','popolazione','competenze','tiregioni'],compOff:['gr','rn','rnf','cant','pop','eco'],kd:'TI',recMs:1500,tilesOff:{popolazione:['mappa_c','dens_c','classifica','piu','stima']},intro:'Appoggia la carta sul banco o sul pavimento e inquadrala dall\'alto: l\'app la riconosce da sola.',km:20},
 sat:{id:'sat',name:'Mappa satellitare',sub:'Senza carta fisica · serve internet',virtual:true,n:0,A:null,mods:['esplora','cantoni','luoghi','popolazione','competenze','regioni','fiumi','tiregioni'],intro:'Nessuna carta: usa la mappa satellitare di swisstopo.',km:100},
 svizzera:{id:'svizzera',name:'Carta scolastica Svizzera',sub:'In preparazione',soon:true}
};
const KN={ZH:'Zurigo',BE:'Berna',LU:'Lucerna',UR:'Uri',SZ:'Svitto',OW:'Obvaldo',NW:'Nidvaldo',GL:'Glarona',ZG:'Zugo',FR:'Friburgo',SO:'Soletta',BS:'Basilea Città',BL:'Basilea Campagna',SH:'Sciaffusa',AR:'Appenzello Esterno',AI:'Appenzello Interno',SG:'San Gallo',GR:'Grigioni',AG:'Argovia',TG:'Turgovia',TI:'Ticino',VD:'Vaud',VS:'Vallese',NE:'Neuchâtel',GE:'Ginevra',JU:'Giura'};
const GEO={cx:[1759.323222832368,895.8339284145278,0.016159342528644233],cy:[1252.2332498214953,0.0190945177211006,-897.0730979843017],E0:2660000,N0:1185000,div:100000};
const $=id=>document.getElementById(id);
const S={cv:null,ready:false,H:null,Hi:null,frame:null,sel:null,layers:{naz:0,cant:1,dist:0,com:0,reg:0,ncant:0,nomi:0,ncity:0,nfiumi:0,nlaghi:0,fiumi:0,strade:0,ferr:0,tireg:0,tisub:0,tizon:0,laghi:0,dighe:0,cime:0,passi:0,citta:0,pop:0},mod:'esplora',mode:'impara',cats:{c:1,v:0,p:0,l:0},ans:'scegli',qz:null,hl:null,marks:[],learnPois:null,stream:null,busy:false,live:false,raw:document.createElement('canvas'),prevGray:null,lastT:0,lastRec:0,facing:'environment',pinM:null,devId:null,devs:[]};

/* ---------- dati ---------- */
const DB=JSON.parse($('chdata').textContent);
function parsePath(p){return p.split('Z').filter(Boolean).map(s=>{const a=s.slice(1).split('L');const f=new Float32Array(a.length*2);a.forEach((q,i)=>{const t=q.split(' ');f[2*i]=+t[0];f[2*i+1]=+t[1]});return f})}
function bboxOf(rs){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const r of rs)for(let i=0;i<r.length;i+=2){if(r[i]<a)a=r[i];if(r[i]>c)c=r[i];if(r[i+1]<b)b=r[i+1];if(r[i+1]>d)d=r[i+1]}return[a,b,c,d]}
DB.poiAll=DB.poi.concat([{"n": "Mendrisio", "t": "c", "x": 2295, "y": 2185, "k": 21, "cap": 0, "s": "Capoluogo del distretto di Mendrisio", "m": "ticino"}, {"n": "Biasca", "t": "c", "x": 2278, "y": 1698, "k": 21, "cap": 0, "s": "Capoluogo del distretto di Riviera", "m": "ticino"}, {"n": "Faido", "t": "c", "x": 2155, "y": 1583, "k": 21, "cap": 0, "s": "Capoluogo del distretto di Leventina", "m": "ticino"}, {"n": "Cevio", "t": "c", "x": 2025, "y": 1742, "k": 21, "cap": 0, "s": "Capoluogo del distretto di Vallemaggia", "m": "ticino"}, {"n": "Acquarossa", "t": "c", "x": 2255, "y": 1599, "k": 21, "cap": 0, "s": "Capoluogo del distretto di Blenio", "m": "ticino"}, {"n": "Airolo", "t": "c", "x": 2026, "y": 1533, "k": 21, "cap": 0, "s": "Comune all'imbocco sud della galleria stradale del Gottardo", "m": "ticino"}, {"n": "Ascona", "t": "c", "x": 2144, "y": 1903, "k": 21, "cap": 0, "s": "Comune sul Lago Maggiore, vicino a Locarno", "m": "ticino"}, {"n": "Brissago", "t": "c", "x": 2104, "y": 1937, "k": 21, "cap": 0, "s": "Comune sul Lago Maggiore, vicino al confine con l'Italia", "m": "ticino"}, {"n": "Monte Tamaro", "t": "v", "x": 2204, "y": 1953, "k": 21, "cap": 0, "s": "1962 m, sopra il Piano di Magadino", "m": "ticino"}, {"n": "Monte San Salvatore", "t": "v", "x": 2270, "y": 2080, "k": 21, "cap": 0, "s": "912 m, sopra Lugano", "m": "ticino"}, {"n": "Monte Brè", "t": "v", "x": 2292, "y": 2055, "k": 21, "cap": 0, "s": "925 m, sopra Lugano", "m": "ticino"}, {"n": "Adula (Rheinwaldhorn)", "t": "v", "x": 2325, "y": 1566, "k": 21, "cap": 0, "s": "3402 m, la cima più alta del Ticino (al confine con i Grigioni)", "m": "ticino"}, {"n": "Monte Ceneri", "t": "p", "x": 2240, "y": 1911, "k": 21, "cap": 0, "s": "554 m, separa il Sopraceneri dal Sottoceneri", "m": "ticino"}]);
for(const c of DB.com){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}
for(const c of DB.cant){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}
for(const c of DB.lake){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}
for(const c of DB.dist){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}
for(const c of DB.reg){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}
DB.nat.r=parsePath(DB.nat.p);DB.nat.b=bboxOf(DB.nat.r);delete DB.nat.p;
function findReg(x,y){for(let j=0;j<DB.reg.length;j++){const c=DB.reg[j],b=c.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of c.r)if(inRing(r,x,y))ins=!ins;if(ins)return j}return -1}
function findDist(x,y){for(let j=0;j<DB.dist.length;j++){const c=DB.dist[j],b=c.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of c.r)if(inRing(r,x,y))ins=!ins;if(ins)return j}return -1}
function inRing(r,x,y){let ins=false;const n=r.length/2;for(let i=0,j=n-1;i<n;j=i++){const xi=r[2*i],yi=r[2*i+1],xj=r[2*j],yj=r[2*j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)ins=!ins}return ins}
function findCom(x,y){for(const c of DB.com){const b=c.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of c.r)if(inRing(r,x,y))ins=!ins;if(ins)return c}return null}
function findLake(x,y){for(const c of DB.lake){const b=c.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of c.r)if(inRing(r,x,y))ins=!ins;if(ins)return c}return null}
function findCant(x,y){for(const c of DB.cant){const b=c.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of c.r)if(inRing(r,x,y))ins=!ins;if(ins)return c}return null}
function segDist(r,x,y){let best=1e9;const n=r.length/2;for(let i=0,j=n-1;i<n;j=i++){const ax=r[2*j],ay=r[2*j+1],bx=r[2*i],by=r[2*i+1],dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((x-ax)*dx+(y-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));const d=Math.hypot(x-(ax+t*dx),y-(ay+t*dy));if(d<best)best=d}return best}
function ringKm2(rs){let a=0;for(const r of rs){let s=0;const n=r.length/2;for(let j=0;j<n;j++){const j2=(j+1)%n;s+=r[2*j]*r[2*j2+1]-r[2*j2]*r[2*j+1]}a+=s/2}const km=Math.abs(a)*0.1116*0.1116;return (km<10?km.toFixed(1):fmtN(Math.round(km)))+' km²'}
function cantKm2(k){const c=DB.cant[k-1];if(c.km2)return c.km2;let a=0;for(const r of c.r){let s=0;const n=r.length/2;for(let j=0;j<n;j++){const j2=(j+1)%n;s+=r[2*j]*r[2*j2+1]-r[2*j2]*r[2*j+1]}a+=s/2}return c.km2=Math.round(Math.abs(a)*0.1116*0.1116)}
function lakeHit(l,x,y,tol){const b=l.b;if(x<b[0]-tol||x>b[2]+tol||y<b[1]-tol||y>b[3]+tol)return false;let ins=false;for(const r of l.r)if(inRing(r,x,y))ins=!ins;if(ins)return true;for(const r of l.r)if(segDist(r,x,y)<=tol)return true;return false}
function toLV95(x,y){const A=GEO.cx[1],B=GEO.cx[2],C=GEO.cy[1],D=GEO.cy[2];const px=x-GEO.cx[0],py=y-GEO.cy[0];const det=A*D-B*C;const u=(px*D-B*py)/det,v=(A*py-C*px)/det;return[GEO.E0+u*GEO.div,GEO.N0+v*GEO.div]}
const fmtK=v=>{const s=Math.round(v/100)/10;return (s).toFixed(1).replace('.',"'")};

/* ---------- geometria omografia ---------- */
function applyH(H,x,y){const w=H[6]*x+H[7]*y+H[8];return[(H[0]*x+H[1]*y+H[2])/w,(H[3]*x+H[4]*y+H[5])/w]}
function inv3(m){const[a,b,c,d,e,f,g,h,i]=m;const A=e*i-f*h,B=-(d*i-f*g),C=d*h-e*g,det=a*A+b*B+c*C;return[A/det,-(b*i-c*h)/det,(b*f-c*e)/det,B/det,(a*i-c*g)/det,-(a*f-c*d)/det,C/det,-(a*h-b*g)/det,(a*e-b*d)/det]}

function mul3(A,B){const R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let t=0;for(let m=0;m<3;m++)t+=A[i*3+m]*B[m*3+j];R.push(t)}return R}
function setH(H){S.H=H;S.Hi=inv3(H);const c=applyH(S.Hi,S.frame.width/2,S.frame.height/2);S.cx=c[0];S.cy=c[1]}

/* ---------- stato e messaggi ---------- */
function setState(t,k){const s=$('state');s.className='state '+(k||'');$('stateTx').textContent=t}
function msg(title,tx,show=true,prog=false){const m=$('msg');m.hidden=!show;if(show){m.querySelector('b').textContent=title;$('msgTx').textContent=tx;m.querySelector('.prog').hidden=!prog}}
function setProg(p){$('prog').style.width=(p*100)+'%'}

/* ---------- OpenCV ---------- */
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('script'));document.head.appendChild(s)})}
async function bootCv(){
  const urls=(window.OPENCV_URLS)||['https://cdn.jsdelivr.net/npm/@techstark/opencv-js@4.10.0-release.1/dist/opencv.js','https://docs.opencv.org/4.10.0/opencv.js'];
  setProg(.1);
  let ok=false;
  for(const u of urls){try{await loadScript(u);ok=true;break}catch(e){}}
  if(!ok)throw new Error('Non riesco a scaricare OpenCV. Controlla la connessione.');
  setProg(.5);
  await new Promise(res=>{const c=window.cv;if(c&&c.Mat){res();return}if(c&&c.then){c.then(r=>{window.cv=r;res()});return}c.onRuntimeInitialized=res});
  const cv=window.cv;S.cv=cv;
  loadMap(initialMapId());
  S.orb=new cv.ORB(CFG.nPhoto);S.orb.setFastThreshold(10);
  S.clahe=new cv.CLAHE(4.0,new cv.Size(8,8));
  S.bf=new cv.BFMatcher(cv.NORM_HAMMING,false);
  setProg(1);
}


/* ---------- carte ---------- */
function mapOK(id){return !!(id&&MAPS[id]&&!MAPS[id].soon)}
function initialMapId(){const t=T&&T.map,l=lsGet('swissarena.map');return mapOK(t)?t:mapOK(l)?l:'arena'}
function mapAllows(m){return !S.map||S.map.mods.includes(m)}
function inBox(M,x,y){const b=M.bbD;return !b||(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3])}
function loadMap(id){
  const cv=S.cv,M=MAPS[id];if(!cv||!M||M.soon)return false;
  if(!M.virtual&&(S.mapId!==id||!S.refDes)){
    if(S.refDes){S.refDes.delete();S.refDes=null}
    const bin=atob(M.b64),n=bin.length,u8=new Uint8Array(n);for(let i=0;i<n;i++)u8[i]=bin.charCodeAt(i);
    const N=M.n;S.refPts=new Uint16Array(u8.buffer,0,N*2);
    S.refDes=new cv.Mat(N,32,cv.CV_8U);S.refDes.data.set(u8.subarray(N*4,N*4+N*32));
    buildLSH(u8.subarray(N*4,N*4+N*32),N);
  }
  S.mapId=id;S.map=M;
  if(M.A&&!M.A3){M.A3=[M.A[0],M.A[1],M.A[2],M.A[3],M.A[4],M.A[5],0,0,1];M.Ai3=inv3(M.A3);
    const c=M.clipRef,q=[[c[0],c[1]],[c[2],c[1]],[c[2],c[3]],[c[0],c[3]]].map(p=>applyH(M.Ai3,p[0],p[1]));
    M.clipD=q;M.bbD=[Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))]}
  if(M.kd&&!M.mini){const ci=DB.K.indexOf(M.kd),b=DB.cant[ci-1].b,pw=(b[2]-b[0])*.05,ph=(b[3]-b[1])*.05;M.mini=[b[0]-pw,b[1]-ph,b[2]+pw,b[3]+ph]}
  DB.poi=DB.poiAll.filter(p=>p.t==='l'?(!M.bbD||(DB.lake[p.li].b[2]>M.bbD[0]&&DB.lake[p.li].b[0]<M.bbD[2]&&DB.lake[p.li].b[3]>M.bbD[1]&&DB.lake[p.li].b[1]<M.bbD[3])):(p.m?p.m===id:inBox(M,p.x,p.y)));
  return true;
}

/* ---------- ricerca veloce dei vicini (LSH sui bit dei descrittori) ---------- */
const LK=12,LL=24;
function buildLSH(bytes,N){
  const d32=new Uint32Array(N*8);const dv=new DataView(bytes.buffer,bytes.byteOffset,N*32);for(let i=0;i<N*8;i++)d32[i]=dv.getUint32(i*4,true);
  S.d32=d32;S.N=N;
  let seed=12345;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  S.bits=[];S.tabs=[];
  for(let t=0;t<LL;t++){
    const b=[];while(b.length<LK){const x=Math.floor(rnd()*256);if(!b.includes(x))b.push(x)}
    S.bits.push(b);
    const keys=new Uint16Array(N);
    for(let i=0;i<N;i++)keys[i]=keyOf(d32,i*8,b);
    const off=new Int32Array((1<<LK)+1);for(let i=0;i<N;i++)off[keys[i]+1]++;for(let k=0;k<(1<<LK);k++)off[k+1]+=off[k];
    const pos=off.slice(0,1<<LK),items=new Int32Array(N);for(let i=0;i<N;i++)items[pos[keys[i]]++]=i;
    S.tabs.push({off,items});
  }
  S.stamp=new Int32Array(N);S.stampN=0;
}
function keyOf(d,o,b){let k=0;for(let j=0;j<LK;j++){const bit=b[j];k|=((d[o+(bit>>5)]>>>(bit&31))&1)<<j}return k}
function pop32(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
function matchLSH(q32,nq){
  const d=S.d32,src=[],idx=[];
  for(let qi=0;qi<nq;qi++){
    const qo=qi*8;S.stampN++;let b1=999,b2=999,bi=-1;
    for(let t=0;t<LL;t++){
      const k=keyOf(q32,qo,S.bits[t]),tb=S.tabs[t];
      for(let p=tb.off[k];p<tb.off[k+1];p++){
        const r=tb.items[p];if(S.stamp[r]===S.stampN)continue;S.stamp[r]=S.stampN;
        const ro=r*8;const dist=pop32(q32[qo]^d[ro])+pop32(q32[qo+1]^d[ro+1])+pop32(q32[qo+2]^d[ro+2])+pop32(q32[qo+3]^d[ro+3])+pop32(q32[qo+4]^d[ro+4])+pop32(q32[qo+5]^d[ro+5])+pop32(q32[qo+6]^d[ro+6])+pop32(q32[qo+7]^d[ro+7]);
        if(dist<b1){b2=b1;b1=dist;bi=r}else if(dist<b2)b2=dist;
      }
    }
    if(bi>=0&&b2<999&&b1<0.8*b2){src.push(bi);idx.push(qi)}
  }
  return{ref:src,q:idx};
}

function recognize(canvas){
  const cv=S.cv,t0=performance.now();
  const s=Math.min(1,CFG.maxDim/Math.max(canvas.width,canvas.height));
  const sm=document.createElement('canvas');sm.width=Math.round(canvas.width*s);sm.height=Math.round(canvas.height*s);sm.getContext('2d').drawImage(canvas,0,0,sm.width,sm.height);
  const rgba=cv.imread(sm),g0=new cv.Mat(),g=new cv.Mat();cv.cvtColor(rgba,g0,cv.COLOR_RGBA2GRAY);S.clahe.apply(g0,g);rgba.delete();g0.delete();
  const kp=new cv.KeyPointVector(),des=new cv.Mat(),none=new cv.Mat();
  S.orb.detectAndCompute(g,none,kp,des);g.delete();none.delete();
  const out={ok:false,matches:0,inliers:0,H:null,ms:0};
  if(des.rows>=20){
    const src=[],dst=[];
    const q32=new Uint32Array(des.rows*8);{const dv=new DataView(des.data.buffer,des.data.byteOffset,des.rows*32);for(let i=0;i<des.rows*8;i++)q32[i]=dv.getUint32(i*4,true)}
    const mm=matchLSH(q32,des.rows);
    for(let i=0;i<mm.q.length;i++){const p=kp.get(mm.q[i]).pt;src.push(S.refPts[2*mm.ref[i]],S.refPts[2*mm.ref[i]+1]);dst.push(p.x,p.y)}
    out.lsh=true;
    out.matches=src.length/2;
    if(out.matches>=12){
      const A=cv.matFromArray(out.matches,1,cv.CV_32FC2,src),B=cv.matFromArray(out.matches,1,cv.CV_32FC2,dst),mask=new cv.Mat();
      const Hm=cv.findHomography(A,B,cv.RANSAC,6,mask);
      let inl=0;for(let i=0;i<mask.rows;i++)inl+=mask.data[i];out.inliers=inl;
      if(!Hm.empty()&&inl>=20){
        /* raffinamento: rifaccio la stima ai minimi quadrati sugli inlier, due volte */
        for(let it=0;it<2;it++){
          const a2=[],b2=[];for(let i=0;i<mask.rows;i++)if(mask.data[i]){a2.push(src[2*i],src[2*i+1]);b2.push(dst[2*i],dst[2*i+1])}
          if(a2.length<40)break;
          const A2=cv.matFromArray(a2.length/2,1,cv.CV_32FC2,a2),B2=cv.matFromArray(b2.length/2,1,cv.CV_32FC2,b2),H2=cv.findHomography(A2,B2,0);
          A2.delete();B2.delete();if(H2.empty()){H2.delete();break}
          const h=H2.data64F,nm=new cv.Mat();let c=0;
          for(let i=0;i<out.matches;i++){const x=src[2*i],y=src[2*i+1],w=h[6]*x+h[7]*y+h[8],ex=(h[0]*x+h[1]*y+h[2])/w-dst[2*i],ey=(h[3]*x+h[4]*y+h[5])/w-dst[2*i+1];const ok=ex*ex+ey*ey<9?1:0;mask.data[i]=ok;c+=ok}
          nm.delete();if(c<0.8*inl){H2.delete();break}
          Hm.data64F.set(h);inl=c;out.inliers=c;H2.delete();
        }
      }
      if(!Hm.empty()){
        const anc=[],Ai=S.map.Ai3;for(let i=0;i<out.matches&&anc.length<260;i++)if(mask.data[i]){const rp=Ai?applyH(Ai,src[2*i],src[2*i+1]):[src[2*i],src[2*i+1]];anc.push([rp[0],rp[1],dst[2*i]/s,dst[2*i+1]/s])}out.anchors=anc;
        const H=Array.from(Hm.data64F);const det=H[0]*H[4]-H[1]*H[3];
        if(det>0&&Math.abs(H[6])<0.01&&Math.abs(H[7])<0.01&&inl>=20&&inl>=0.15*out.matches){out.ok=true;const Hf=[H[0]/s,H[1]/s,H[2]/s,H[3]/s,H[4]/s,H[5]/s,H[6],H[7],H[8]];out.H=S.map.A3?mul3(Hf,S.map.A3):Hf}}
      A.delete();B.delete();mask.delete();Hm.delete();
    }
  }
  kp.delete();des.delete();
  out.ms=performance.now()-t0;return out;
}

/* ---------- disegno ---------- */
let WEPS=0.05;
function wOf(H,x,y){return H[6]*x+H[7]*y+H[8]}
function setEps(H,cx,cy){const w=wOf(H,cx,cy);WEPS=Math.abs(w)*0.05*(w<0?-1:1);}
function clipSeg(H,x0,y0,x1,y1){
  /* taglia il segmento contro il piano w=WEPS (punti dietro l'orizzonte) */
  const s=WEPS>0?1:-1;const e=Math.abs(WEPS);
  let w0=s*wOf(H,x0,y0),w1=s*wOf(H,x1,y1);
  if(w0<e&&w1<e)return null;
  if(w0<e){const t=(e-w0)/(w1-w0);x0=x0+(x1-x0)*t;y0=y0+(y1-y0)*t}
  else if(w1<e){const t=(e-w0)/(w1-w0);x1=x0+(x1-x0)*t;y1=y0+(y1-y0)*t}
  return [x0,y0,x1,y1];
}
function polyPath(ctx,rs,H){
  for(const r of rs){
    const n=r.length/2;let open=false,lx=0,ly=0;
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      const sg=clipSeg(H,r[2*i],r[2*i+1],r[2*j],r[2*j+1]);
      if(!sg){open=false;continue}
      const p=applyH(H,sg[0],sg[1]),q=applyH(H,sg[2],sg[3]);
      if(!open||Math.abs(p[0]-lx)>0.5||Math.abs(p[1]-ly)>0.5)ctx.moveTo(p[0],p[1]);
      ctx.lineTo(q[0],q[1]);lx=q[0];ly=q[1];open=true;
    }
  }
}
function visible(b,H,W,Hh){
  const cs=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];const s=WEPS>0?1:-1;
  for(const p of cs){if(s*wOf(H,p[0],p[1])<Math.abs(WEPS))return true}
  const pts=cs.map(p=>applyH(H,p[0],p[1]));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of pts){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}return !(x1<0||y1<0||x0>W||y0>Hh)}
function updScale(sc){const el=$('scaleBar'),cv=$('view'),r=cv.getBoundingClientRect();if(!sc||!isFinite(sc)||!r.width){el.hidden=true;return}
  const mpp=KM*1000/(sc*(r.width/cv.width)),tg=mpp*110,pw=Math.pow(10,Math.floor(Math.log10(tg)));let v=pw;for(const m of [1,2,5,10])if(m*pw<=tg)v=m*pw;
  el.hidden=false;el.firstChild.textContent=v>=1000?(v/1000)+' km':v+' m';el.lastChild.style.width=Math.round(v/mpp)+'px'}
function draw(){
  const cv=$('view'),ctx=cv.getContext('2d'),f=S.frame;if(!f)return;
  const mf=S.vz<0.98?0.4:0,mx=Math.round(f.width*mf),my=Math.round(f.height*mf),cw=f.width+2*mx,ch=f.height+2*my;S.mx=mx;S.my=my;
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;layoutView()}
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#101211';ctx.fillRect(0,0,cw,ch);ctx.drawImage(f,mx,my);
  if(!S.H)return;
  const H=mul3([1,0,mx,0,1,my,0,0,1],S.H),W=cw,Hh=ch,k=Math.max(f.width,f.height)/1000,L=eff();setEps(H,S.cx||0,S.cy||0);
  const sc=Math.sqrt(Math.abs(H[0]*H[4]-H[1]*H[3]));updScale(sc);
  ctx.lineJoin='round';
  let clipped=false;
  const doClip=()=>{if(S.map&&S.map.clipD){const cc=S.map.clipD,sg=WEPS>0?1:-1;if(cc.every(p=>sg*wOf(H,p[0],p[1])>Math.abs(WEPS))){ctx.save();ctx.beginPath();cc.forEach((p,i)=>{const q=applyH(H,p[0],p[1]);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.clip();return true}}return false};
  clipped=doClip();
  if(L.pop)popFill(ctx,H,W,Hh,k);
  if(S.mod==='competenze')compFill(ctx,H,W,Hh,k);
  if(S.sat&&SAT.layer==='polit')politFill(ctx,H);
  if(L.reg)regFill(ctx,H,W,Hh,k);
  tiFill(ctx,H,W,Hh,k,L);
  if(S.pm&&S.pmAR&&S.pmF)pmDrawAR(ctx,H,W,Hh,k);
  const line=(list,cw,col,dash)=>{
    ctx.beginPath();for(const c of list){if(c.b&&!visible(c.b,H,W,Hh))continue;if(c.b&&cw<1.5&&Math.max(c.b[2]-c.b[0],c.b[3]-c.b[1])*sc<5)continue;polyPath(ctx,c.r,H)}
    ctx.setLineDash(dash||[]);ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=(cw+0.7)*k;ctx.stroke();
    ctx.strokeStyle=col;ctx.lineWidth=cw*k;ctx.stroke();ctx.setLineDash([]);
  };
  if(L.com)line(DB.com,0.5,'rgba(255,255,255,.9)');
  if(L.dist)line(DB.dist,0.7,'#F2B705');
  if(L.cant)line(DB.cant,1.2,'#FF3B2F');
  if(L.naz)line([DB.nat],3.4,'#E10600');
  if(S.sel){ctx.beginPath();polyPath(ctx,S.sel.r,H);ctx.fillStyle='rgba(213,43,30,.28)';ctx.fill('evenodd');ctx.strokeStyle='#D52B1E';ctx.lineWidth=3.2*k;ctx.stroke()}
  if(L.nomi||L.ncant||L.ncity){
    if(clipped){ctx.restore();clipped=false}
    const cq=S.map&&S.map.clipD;const inQ=cq?(x,y)=>{let a=0;for(let i=0;i<4;i++){const p=cq[i],q=cq[(i+1)%4];const cr=(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0]);a+=cr>=0?1:-1}return Math.abs(a)===4}:null;
    const isSat=!!S.sat,fs=isSat?12.5*(f.width/$('view').parentElement.clientWidth):14*k;
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    const placed=[],sg=WEPS>0?1:-1;
    const vq=(x,y)=>{if(inQ&&!inQ(x,y))return null;if(sg*wOf(H,x,y)<Math.abs(WEPS))return null;const q=applyH(H,x,y);return(q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)?null:q};
    const put=(txt,q,size,wt,fill,tw)=>{ctx.font=`${wt} ${size}px Signika,sans-serif`;tw=tw||ctx.measureText(txt).width;const th=size*1.35,pd=isSat?4:3*k;
      const r=[q[0]-tw/2-pd,q[1]-th/2,q[0]+tw/2+pd,q[1]+th/2];if(r[0]<0||r[2]>W||r[1]<0||r[3]>Hh)return false;
      for(const p of placed)if(r[0]<p[2]&&r[2]>p[0]&&r[1]<p[3]&&r[3]>p[1])return false;
      placed.push(r);ctx.lineWidth=size*.26;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.strokeText(txt,q[0],q[1]);ctx.fillStyle=fill;ctx.fillText(txt,q[0],q[1]);return true};
    if(L.ncity)for(const c of cityList()){if(!visible(c.b,H,W,Hh))continue;const q=vq(c.c[0],c.c[1]);if(q)put(c.n,q,fs*1.15,'700','#fff')}
    if(L.ncant)DB.cant.forEach((c,i)=>{const q=vq(c.c[0],c.c[1]);if(q)put(cantName(i+1).toUpperCase(),q,fs*1.3,'700','#FFE9A8')});
    if(L.nomi){
      ctx.font=`600 ${fs}px Signika,sans-serif`;const cand=[];
      for(const c of DB.com){
        if(!visible(c.b,H,W,Hh))continue;const q=vq(c.c[0],c.c[1]);if(!q)continue;
        cand.push({c,q,a:(c.b[2]-c.b[0])*(c.b[3]-c.b[1])*sc*sc,bw:(c.b[2]-c.b[0])*sc});
      }
      if(isSat)cand.sort((x,y)=>(y.c.h||0)-(x.c.h||0));else cand.sort((x,y)=>y.a-x.a);
      for(const o of cand){ctx.font=`600 ${fs}px Signika,sans-serif`;const tw=ctx.measureText(o.c.n).width;if(!isSat&&o.bw<tw*0.6)continue;put(o.c.n,o.q,fs,'600','#fff',tw)}
    }
  }
  if(!clipped)clipped=doClip();
  if(S.mod!=='esplora')drawModule(ctx,H,W,Hh,k);else fiDraw(ctx,H,W,Hh,k);
  drawLakes(ctx,H,W,Hh,k,L);drawRoads(ctx,H,W,Hh,k,L);drawRail(ctx,H,W,Hh,k,L);drawPois(ctx,H,W,Hh,k,L);drawDams(ctx,H,W,Hh,k,L);tiLabels(ctx,H,W,Hh,k,L);drawMeas(ctx,H,k);popLabels(ctx,H,W,Hh,k);
  drawSketch(ctx,H,k);
  if(S.pinM&&(WEPS>0?1:-1)*wOf(H,S.pinM[0],S.pinM[1])>Math.abs(WEPS)){const[x,y]=applyH(H,S.pinM[0],S.pinM[1]),r=9*k;ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);ctx.strokeStyle='rgba(0,0,0,.75)';ctx.lineWidth=3.6*k;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1.6*k;ctx.stroke()}
  if(clipped)ctx.restore();
}

/* ---------- interfaccia ---------- */
function showInfo(c,pt){
  $('info').hidden=false;$('hint').hidden=true;
  $('iName').textContent=c.n;
  const kn=KN[DB.K[c.k]]||DB.K[c.k];
  $('iSub').textContent=(c.d>=0?'Distretto di '+DB.D[c.d]+' · ':'')+'Canton '+kn;
  $('iK').textContent=DB.K[c.k];$('iD').textContent=c.h?fmtN(c.h):'—';$('iN').textContent=ringKm2(c.r);
  const l=toLV95(pt[0],pt[1]);$('iC').textContent="Abitanti: UST "+DB.pop.y+" · superficie approssimativa · Coordinate LV95: "+fmtK(l[0])+" · "+fmtK(l[1])+" km (approssimate)";
}
function enterLocked(res,frame){
  S.frame=frame;setH(res.H);S.sel=null;S.pinM=null;
  $('view').hidden=false;$('chipsWrap').hidden=S.mod==='pm';
  setState('Agganciato · '+res.inliers+' punti','ok');$('sub').textContent='Riconosciuto in '+(res.ms/1000).toFixed(1).replace('.',',')+' s';
  $('bGo').hidden=false;$('bGo').textContent=S.stream?'Riprendi':'Nuova foto';$('bGo').dataset.mode='again';
  draw();
}

/* ---------- mappa satellitare swisstopo (senza carta fisica) ---------- */
const SAT={tiles:new Map(),seq:0,fails:0,loaded:0,raf:0,layer:'sat',url:(z,x,y)=>'https://wmts.geo.admin.ch/1.0.0/'+({sat:'ch.swisstopo.swissimage',grau:'ch.swisstopo.pixelkarte-grau',farbe:'ch.swisstopo.pixelkarte-farbe'}[SAT.layer]||'ch.swisstopo.swissimage')+'/default/current/3857/'+z+'/'+x+'/'+y+'.jpeg'};
const BASES=[['sat','Satellite'],['grau','Mappa grigia'],['farbe','Mappa a colori'],['polit','Mappa politica (cantoni colorati)'],['none','Nessuna (sfondo chiaro)']];
function lv95ToWgs(E,N){const y=(E-2600000)/1e6,x=(N-1200000)/1e6;
  const lo=2.6779094+4.728982*y+0.791484*y*x+0.1306*y*x*x-0.0436*y*y*y,la=16.9023892+3.238272*x-0.270978*y*y-0.002528*x*x-0.0447*y*y*x-0.0140*x*x*x;
  return[lo*100/36,la*100/36]}
function wgsToLv95(lon,lat){const p=(lat*3600-169028.66)/10000,l=(lon*3600-26782.5)/10000;
  return[2600072.37+211455.93*l-10938.51*l*p-0.36*l*p*p-44.54*l*l*l,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p*p*p]}
function lv95ToData(E,N){const u=(E-GEO.E0)/GEO.div,v=(N-GEO.N0)/GEO.div;return[GEO.cx[0]+GEO.cx[1]*u+GEO.cx[2]*v,GEO.cy[0]+GEO.cy[1]*u+GEO.cy[2]*v]}
function dataToTile(x,y,z){const l=toLV95(x,y),w=lv95ToWgs(l[0],l[1]),n=Math.pow(2,z),r=w[1]*Math.PI/180;
  return[(w[0]+180)/360*n,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n]}
function tileToData(z,tx,ty){const n=Math.pow(2,z),lon=tx/n*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*ty/n)))*180/Math.PI,l=wgsToLv95(lon,lat);return lv95ToData(l[0],l[1])}
function satBox(){let b=[1e9,1e9,-1e9,-1e9];for(const c of DB.cant){b[0]=Math.min(b[0],c.b[0]);b[1]=Math.min(b[1],c.b[1]);b[2]=Math.max(b[2],c.b[2]);b[3]=Math.max(b[3],c.b[3])}return b}
function satFit(){const par=$('view').parentElement,b=satBox(),s=S.sat;
  s.cx=(b[0]+b[2])/2;s.cy=(b[1]+b[3])/2;s.k=Math.min(par.clientWidth/((b[2]-b[0])*1.08),par.clientHeight/((b[3]-b[1])*1.08));s.kmin=s.k*0.7;s.kmax=KM*1000/6}
function satClamp(){const s=S.sat,b=satBox();s.k=Math.max(s.kmin,Math.min(s.kmax,s.k));s.cx=Math.max(b[0]-40,Math.min(b[2]+40,s.cx));s.cy=Math.max(b[1]-40,Math.min(b[3]+40,s.cy))}
function satPan(dx,dy){const s=S.sat;if(!s)return;s.cx-=dx/s.k;s.cy-=dy/s.k;satClamp();satSchedule()}
function satZoomAbs(nk,cx,cy){const s=S.sat;if(!s)return;const r=$('view').parentElement.getBoundingClientRect(),px=cx-r.left-r.width/2,py=cy-r.top-r.height/2;
  const x0=s.cx+px/s.k,y0=s.cy+py/s.k;s.k=nk;satClamp();s.cx=x0-px/s.k;s.cy=y0-py/s.k;satClamp();satSchedule()}
function satSchedule(){if(!S.sat||S.sat.raf)return;S.sat.raf=requestAnimationFrame(satRender)}
function satNote(){const m=$('satMsg');
  if(SAT.loaded===0&&SAT.fails>=6){m.textContent='Lo sfondo satellitare non si carica (serve internet). I confini e i quiz funzionano comunque.';m.hidden=false;clearTimeout(SAT.mt);SAT.mt=setTimeout(()=>{m.hidden=true},9000)}
  else m.hidden=true}
function satTile(z,x,y){const k=SAT.layer+'/'+z+'/'+x+'/'+y;let t=SAT.tiles.get(k);if(t){t.u=++SAT.seq;return t}
  const im=new Image();t={im,ok:false,err:false,u:++SAT.seq};
  im.onload=()=>{t.ok=true;SAT.loaded++;satNote();satSchedule()};
  im.onerror=()=>{t.err=true;SAT.fails++;satNote();setTimeout(()=>{if(SAT.tiles.get(k)===t)SAT.tiles.delete(k)},4000)};
  im.src=SAT.url(z,x,y);SAT.tiles.set(k,t);
  if(SAT.tiles.size>450){const a=[...SAT.tiles.entries()].sort((p,q)=>p[1].u-q[1].u).slice(0,120);for(const e of a)SAT.tiles.delete(e[0])}
  return t}
function satFrame(){const par=$('view').parentElement,dpr=Math.min(window.devicePixelRatio||1,1.5),w=Math.max(200,Math.round(par.clientWidth*dpr)),h=Math.max(200,Math.round(par.clientHeight*dpr));
  if(!S.frame||S.frame.width!==w||S.frame.height!==h){const c=document.createElement('canvas');c.width=w;c.height=h;S.frame=c}return S.frame}
function satPatch(ctx,img,iz,ix,iy,z,x,y,P){
  const N=4,q=Math.pow(2,z-iz),cs=256/(N*q),sz=img.naturalWidth||256,sc=sz/256;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    const sx=((x+i/N)/q-ix)*256,sy=((y+j/N)/q-iy)*256;
    const a=P(x+i/N,y+j/N),b=P(x+(i+1)/N,y+j/N),c=P(x+i/N,y+(j+1)/N);
    const m0=(b[0]-a[0])/cs,m1=(b[1]-a[1])/cs,m2=(c[0]-a[0])/cs,m3=(c[1]-a[1])/cs;
    ctx.setTransform(m0,m1,m2,m3,a[0]-m0*sx-m2*sy,a[1]-m1*sx-m3*sy);
    const e=0.5,x0=Math.max(0,sx-e),y0=Math.max(0,sy-e),x1=Math.min(256,sx+cs+e),y1=Math.min(256,sy+cs+e);
    ctx.drawImage(img,x0*sc,y0*sc,(x1-x0)*sc,(y1-y0)*sc,x0,y0,x1-x0,y1-y0)}
  ctx.setTransform(1,0,0,1,0,0)}
function satRender(){const s=S.sat;if(!s)return;s.raf=0;
  const f=satFrame(),par=$('view').parentElement,r=f.width/par.clientWidth,sc=s.k*r,W=f.width,Hh=f.height,ctx=f.getContext('2d');
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=(SAT.layer==='none'||SAT.layer==='polit')?'#e8ebe6':'#1c2a25';ctx.fillRect(0,0,W,Hh);
  const H=[sc,0,W/2-sc*s.cx,0,sc,Hh/2-sc*s.cy,0,0,1];setH(H);
  const mpp=KM*1000/sc;let z=Math.ceil(Math.log2(107000/(mpp*1.3)));z=Math.max(6,Math.min(18,z));
  const rng=zz=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const dd=applyH(S.Hi,W*i/10,Hh*j/10),t=dataToTile(dd[0],dd[1],zz);a=Math.min(a,t[0]);b=Math.min(b,t[1]);c=Math.max(c,t[0]);d=Math.max(d,t[1])}
    const n=Math.pow(2,zz)-1;return[Math.max(0,Math.floor(a)),Math.max(0,Math.floor(b)),Math.min(n,Math.floor(c)),Math.min(n,Math.floor(d))]};
  let R=rng(z);while((R[2]-R[0]+1)*(R[3]-R[1]+1)>140&&z>6){z--;R=rng(z)}
  const P=(zz)=>(tx,ty)=>{const d=tileToData(zz,tx,ty);return[sc*(d[0]-s.cx)+W/2,sc*(d[1]-s.cy)+Hh/2]};
  const Pz=P(z);
  if(SAT.layer!=='none'&&SAT.layer!=='polit')for(let y=R[1];y<=R[3];y++)for(let x=R[0];x<=R[2];x++){
    const t=satTile(z,x,y);
    if(t.ok){satPatch(ctx,t.im,z,x,y,z,x,y,Pz);continue}
    for(let up=1;up<=4&&z-up>=0;up++){const pz=z-up,px=x>>up,py=y>>up,k=SAT.layer+'/'+pz+'/'+px+'/'+py,pt=SAT.tiles.get(k);
      if(pt&&pt.ok){satPatch(ctx,pt.im,pz,px,py,z,x,y,Pz);break}}}
  draw()}
function enterSat(){
  document.body.classList.add('sat');
  pauseLive();stopStream();['bFz','bSw','bRe','camSel','bGo'].forEach(i=>$(i).hidden=true);
  S.sat={k:1,cx:0,cy:0,raf:0};satFit();S.sel=null;S.pinM=null;S.vz=1;S.vx=0;S.vy=0;S.mx=0;S.my=0;S.frame=null;
  $('view').hidden=false;$('info').hidden=true;$('chipsWrap').hidden=S.mod==='pm';$('hint').hidden=true;
  setState('Mappa satellitare','ok');$('sub').textContent='swisstopo SWISSIMAGE';
  satRender()}
function exitSat(){
  document.body.classList.remove('sat');
  if(S.sat&&S.sat.raf)cancelAnimationFrame(S.sat.raf);S.sat=null;S.frame=null;S.H=null;S.Hi=null;S.sel=null;S.pinM=null;
  $('view').hidden=true;$('satMsg').hidden=true;$('hint').hidden=false;$('hint').textContent='Scegli una foto o avvia la fotocamera.';setState('Pronto','ok');$('sub').textContent=''}

/* ---------- zoom e spostamento della vista ---------- */
S.vz=1;S.vx=0;S.vy=0;S.mx=0;S.my=0;
const PTR=new Map();let pinch=null,dragAcc=0;
function layoutView(){
  const cv=$('view'),f=S.frame;if(!f)return;const par=cv.parentElement,vw=par.clientWidth,vh=par.clientHeight;
  const bs=Math.min(vw/f.width,vh/f.height),b=bs*S.vz;
  S.vx=Math.max(-vw/2,Math.min(vw/2,S.vx));S.vy=Math.max(-vh/2,Math.min(vh/2,S.vy));
  const left=vw/2+S.vx-(S.mx+f.width/2)*b,top=vh/2+S.vy-(S.my+f.height/2)*b;
  cv.style.width=cv.width+'px';cv.style.height=cv.height+'px';cv.style.transform='translate('+left+'px,'+top+'px) scale('+b+')';
}
function zoomAt(nz,cx,cy){
  const par=$('view').parentElement,r=par.getBoundingClientRect(),px=cx-r.left-r.width/2,py=cy-r.top-r.height/2;
  nz=Math.max(0.55,Math.min(5,nz));const q=nz/S.vz;S.vx=px-(px-S.vx)*q;S.vy=py-(py-S.vy)*q;S.vz=nz;layoutView();if(S.frame)draw();
}
function zoomCenter(f){const r=$('view').parentElement.getBoundingClientRect();if(S.sat){satZoomAbs(S.sat.k*f,r.left+r.width/2,r.top+r.height/2);return}zoomAt(S.vz*f,r.left+r.width/2,r.top+r.height/2)}
$('zIn').onclick=()=>zoomCenter(1.4);$('zOut').onclick=()=>zoomCenter(1/1.4);$('zReset').onclick=()=>{if(S.sat){satFit();satSchedule();return}S.vz=1;S.vx=0;S.vy=0;layoutView();if(S.frame)draw()};
window.addEventListener('resize',()=>{layoutView();if(S.sat)satSchedule()});
$('view').addEventListener('wheel',e=>{if(!S.frame)return;e.preventDefault();if(S.sat)satZoomAbs(S.sat.k*Math.exp(-e.deltaY*0.0015),e.clientX,e.clientY);else zoomAt(S.vz*Math.exp(-e.deltaY*0.0015),e.clientX,e.clientY)},{passive:false});
$('view').addEventListener('pointerdown',e=>{
  PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});if(PTR.size===1){dragAcc=0;S.noClick=false}
  if(PTR.size===2){S.drawing=null;const [a,b]=[...PTR.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:S.sat?S.sat.k:S.vz};S.noClick=true}
});
$('view').addEventListener('pointermove',e=>{
  const p=PTR.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(PTR.size>=2&&pinch){const [a,b]=[...PTR.values()];const d=Math.hypot(a.x-b.x,a.y-b.y)||1;const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
    const mdx=dx/2,mdy=dy/2;if(S.sat){satPan(mdx,mdy);satZoomAbs(pinch.z*d/pinch.d,cx,cy);return}S.vx+=mdx;S.vy+=mdy;zoomAt(pinch.z*d/pinch.d,cx,cy);return}
  if(PTR.size===1&&!S.sketch){dragAcc+=Math.abs(dx)+Math.abs(dy);if(dragAcc>10){S.noClick=true;if(S.sat)satPan(dx,dy);else{S.vx+=dx;S.vy+=dy;layoutView()}}}
});
const ptrEnd=e=>{PTR.delete(e.pointerId);if(PTR.size<2)pinch=null};
$('view').addEventListener('pointerup',ptrEnd);$('view').addEventListener('pointercancel',ptrEnd);
$('view').addEventListener('click',e=>{if(S.noClick){e.stopImmediatePropagation();S.noClick=false}},true);
$('view').addEventListener('click',e=>{
  if(!S.H||S.sketch)return;const cv=$('view'),r=cv.getBoundingClientRect();
  const sc=r.width/cv.width;
  const x=(e.clientX-r.left)/sc-S.mx,y=(e.clientY-r.top)/sc-S.my;
  const m=applyH(S.Hi,x,y);if(S.meas&&S.meas.mode&&!(S.qz&&!S.qz.over)){measTap(m);return}if(S.mod!=='esplora'){modTap(m);return}const c=findCom(m[0],m[1]);
  S.pinM=m;S.sel=c;if(c)showInfo(c,m);else{const lk=findLake(m[0],m[1]);$('info').hidden=false;$('hint').hidden=true;$('iName').textContent=lk?lk.n:'Fuori dalla Svizzera';$('iSub').textContent=lk?'Lago':'Punto fuori dai confini nazionali';['iK','iD','iN'].forEach(i=>$(i).textContent='—');const l=toLV95(m[0],m[1]);$('iC').textContent='Coordinate LV95: '+fmtK(l[0])+' · '+fmtK(l[1])+' (km, approssimate)'}
  draw();
});
(function(){const b=document.body,h=document.getElementById('lhook');
function set(hide,save){b.classList.toggle('lhide',hide);h.textContent=hide?'›':'‹';if(save){try{localStorage.setItem('sa_lhide',hide?'1':'0')}catch(e){}}}
let st=null;try{st=localStorage.getItem('sa_lhide')}catch(e){}
set(st==='1',false);
h.addEventListener('click',()=>set(!b.classList.contains('lhide'),true));})();

function chipCounts(){for(const h of $('chips').querySelectorAll('.lg')){const g=h.dataset.g;const n=[...$('chips').querySelectorAll('.g-'+g)].filter(b=>S.layers[b.dataset.l]).length;h.querySelector('.cnt').textContent=n||''}}
$('chips').querySelectorAll('.lg').forEach(h=>h.addEventListener('click',()=>{const g=h.dataset.g;const c=$('chips').classList.toggle('gc-'+g);h.setAttribute('aria-expanded',!c);h.querySelector('.ar').textContent=c?'▸':'▾';chipCounts()}));

$('lvlTog').addEventListener('click',()=>{const f=$('chipsWrap').classList.toggle('folded');$('lvlTog').textContent=f?'▴':'▾';$('lvlTog').setAttribute('aria-label',f?'Apri i livelli':'Chiudi i livelli')});
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;if(b.dataset.b){SAT.layer=b.dataset.b;syncBase();satSchedule();return}const l=b.dataset.l;S.layers[l]=S.layers[l]?0:1;b.setAttribute('aria-pressed',!!S.layers[l]);draw()});

async function analyze(canvas){
  if(S.busy)return;S.busy=true;setState('Analizzo…');msg('Analizzo la foto','Cerco il punto della carta, ci vogliono alcuni secondi.');$('bGo').disabled=true;
  await new Promise(r=>setTimeout(r,60));
  let res;try{res=recognize(canvas)}catch(err){res={ok:false,matches:0,inliers:0,ms:0,err:String(err)}}
  msg('','',false);S.busy=false;$('bGo').disabled=false;
  if(res.ok){enterLocked(res,canvas)}
  else{
    setState('Non riconosciuto','bad');$('hint').hidden=false;$('hint').textContent='Non ho trovato il punto ('+res.matches+' corrispondenze). Avvicinati o allontanati un poco, evita ombre e riflessi, e riprova.';
    if(S.frame){$('view').hidden=false}
  }
}
function grab(src,w,h){const max=1600,s=Math.min(1,max/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c}
$('bGo').addEventListener('click',()=>{
  S.H=null;S.frame=null;S.sel=null;S.pinM=null;$('bGo').hidden=true;$('chipsWrap').hidden=true;$('info').hidden=true;$('view').hidden=true;$('hint').hidden=false;$('hint').textContent='Scegli una nuova foto o avvia la fotocamera.';setState('Pronto','ok');
});

/* ---------- modo dal vivo ---------- */
function camRot(v){
  const sel=lsGet('swissarena.rot')||'auto';if(sel!=='auto')return ((+sel)%360+360)%360;
  const a=(screen.orientation&&screen.orientation.angle)||0,portrait=innerHeight>innerWidth,vp=v.videoHeight>v.videoWidth;
  if(portrait===vp)return 0;
  return portrait?(a===270?270:90):(a===270?90:270)}
function capture(){
  const v=$('vid'),rot=camRot(v),s=Math.min(1,960/Math.max(v.videoWidth,v.videoHeight)),w0=Math.round(v.videoWidth*s),h0=Math.round(v.videoHeight*s),sw=rot%180!==0,w=sw?h0:w0,h=sw?w0:h0,r=S.raw;
  if(r.width!==w||r.height!==h){r.width=w;r.height=h}
  if(S.lastRot!==rot){S.lastRot=rot;S.forceRec=true}
  const c=r.getContext('2d');c.setTransform(1,0,0,1,0,0);
  if(rot){c.translate(w/2,h/2);c.rotate(rot*Math.PI/180);c.drawImage(v,-w0/2,-h0/2,w0,h0);c.setTransform(1,0,0,1,0,0)}else c.drawImage(v,0,0,w,h);
  S.frame=r;
}
function grayOf(){
  const cv=S.cv,raw=S.raw,cs=Math.min(1,480/Math.max(raw.width,raw.height)),tw=Math.round(raw.width*cs),th=Math.round(raw.height*cs);
  if(!S.tc)S.tc=document.createElement('canvas');
  S.tc.width=tw;S.tc.height=th;S.tc.getContext('2d').drawImage(raw,0,0,tw,th);
  const rgba=cv.imread(S.tc),gray=new cv.Mat();cv.cvtColor(rgba,gray,cv.COLOR_RGBA2GRAY);rgba.delete();
  S.cs=cs;return gray;
}
/* punti della scena ancorati alle coordinate della carta: [mx,my,x,y] con x,y nel fotogramma intero */
function seedPoints(H,keep){
  const cv=S.cv,cs=S.cs,g=S.prevGray;if(!g)return;
  const Hi=inv3(H),pts=new cv.Mat(),m0=new cv.Mat(),out=keep?S.tp.slice():[];
  try{
    cv.goodFeaturesToTrack(g,pts,300,0.01,7,m0);
    const p=pts.data32F;
    for(let i=0;i<pts.rows&&out.length<300;i++){
      const x=p[2*i]/cs,y=p[2*i+1]/cs;
      if(keep){let near=false;for(const q of S.tp){if(Math.abs(q[2]-x)<8/cs&&Math.abs(q[3]-y)<8/cs){near=true;break}}if(near)continue}
      const m=applyH(Hi,x,y);if(!isFinite(m[0])||!isFinite(m[1]))continue;out.push([m[0],m[1],x,y]);
    }
  }catch(e){}
  pts.delete();m0.delete();S.tp=out;
}
function trackStep(){
  const cv=S.cv,cs=Math.min(1,480/Math.max(S.raw.width,S.raw.height)),gray=grayOf();
  let ok=null;
  if(S.prevGray&&S.tp&&S.tp.length>=12&&S.prevGray.rows===gray.rows&&S.prevGray.cols===gray.cols){
    const n0=S.tp.length,arr=new Float32Array(n0*2);S.tp.forEach((q,i)=>{arr[2*i]=q[2]*cs;arr[2*i+1]=q[3]*cs});
    const pts=cv.matFromArray(n0,1,cv.CV_32FC2,Array.from(arr)),nx=new cv.Mat(),st=new cv.Mat(),er=new cv.Mat();
    try{
      cv.calcOpticalFlowPyrLK(S.prevGray,gray,pts,nx,st,er,new cv.Size(21,21),3,new cv.TermCriteria(cv.TermCriteria_EPS|cv.TermCriteria_COUNT,20,0.03));
      const pb=new cv.Mat(),st2=new cv.Mat(),er2=new cv.Mat();
      cv.calcOpticalFlowPyrLK(gray,S.prevGray,nx,pb,st2,er2,new cv.Size(21,21),3,new cv.TermCriteria(cv.TermCriteria_EPS|cv.TermCriteria_COUNT,20,0.03));
      const q=nx.data32F,bk=pb.data32F,keep=[],a=[],b=[];
      for(let i=0;i<n0;i++)if(st.data[i]&&st2.data[i]&&Math.hypot(bk[2*i]-arr[2*i],bk[2*i+1]-arr[2*i+1])<1.0){const t=S.tp[i];keep.push([t[0],t[1],q[2*i]/cs,q[2*i+1]/cs]);a.push(t[0],t[1]);b.push(q[2*i]/cs,q[2*i+1]/cs)}
      pb.delete();st2.delete();er2.delete();
      const n=keep.length;
      if(n>=12){
        const A=cv.matFromArray(n,1,cv.CV_32FC2,a),B=cv.matFromArray(n,1,cv.CV_32FC2,b),mk=new cv.Mat(),Hm=cv.findHomography(A,B,cv.RANSAC,3,mk);
        let inl=0;for(let i=0;i<mk.rows;i++)inl+=mk.data[i];
        if(!Hm.empty()&&inl>=12){
          let hh=Hm;
          try{const ia=[],ib=[];for(let i=0;i<n;i++)if(mk.data[i]){ia.push(a[2*i],a[2*i+1]);ib.push(b[2*i],b[2*i+1])}
            const Ai=cv.matFromArray(ia.length/2,1,cv.CV_32FC2,ia),Bi=cv.matFromArray(ib.length/2,1,cv.CV_32FC2,ib),Hl=cv.findHomography(Ai,Bi,0);Ai.delete();Bi.delete();
            Hl.delete()}catch(e2){}
          const h=Array.from(hh.data64F);if(hh!==Hm)hh.delete();const det=h[0]*h[4]-h[1]*h[3];
          if(det>0&&Math.abs(h[6]/h[8])<0.01&&Math.abs(h[7]/h[8])<0.01){
            ok=h.map(v=>v/h[8]);S.tp=keep.filter((_,i)=>mk.data[i]);
          }
        }
        A.delete();B.delete();mk.delete();Hm.delete();
      }
    }catch(e){ok=null}
    pts.delete();nx.delete();st.delete();er.delete();
  }
  if(S.prevGray)S.prevGray.delete();S.prevGray=gray;
  if(ok&&S.tp.length<150)seedPoints(ok,true);
  if(!ok)S.tp=null;
  return ok;
}
function consistent(Ha,Hb,w,h){
  const Hi=inv3(Ha),d=Math.hypot(w,h);
  for(const[x,y]of[[w/2,h/2],[w*.1,h*.1],[w*.9,h*.1],[w*.9,h*.9],[w*.1,h*.9]]){
    const m=applyH(Hi,x,y),p=applyH(Hb,m[0],m[1]);if(!isFinite(p[0])||Math.hypot(p[0]-x,p[1]-y)>0.08*d)return false}
  return true}
/* avvicina morbidamente l'omografia mostrata a quella vera (evita salti visibili) */
function easeH(Hd,Ht,w,h,t){
  const cv=S.cv,c=[0,0,w,0,w,h,0,h],Ia=inv3(Hd),Ib=inv3(Ht),m=[],mx=[];
  let maxd=0;
  for(let i=0;i<4;i++){const A=applyH(Ia,c[2*i],c[2*i+1]),B=applyH(Ib,c[2*i],c[2*i+1]);if(!isFinite(A[0])||!isFinite(B[0]))return Ht;m.push(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t);const p=applyH(Hd,B[0],B[1]);maxd=Math.max(maxd,Math.hypot(p[0]-c[2*i],p[1]-c[2*i+1]))}
  if(maxd<0.8)return Hd;if(maxd>0.15*Math.hypot(w,h))return Ht;
  const A=cv.matFromArray(4,1,cv.CV_32FC2,m),B=cv.matFromArray(4,1,cv.CV_32FC2,c),M=cv.getPerspectiveTransform(A,B);
  const r=Array.from(M.data64F);A.delete();B.delete();M.delete();const z=r[8];return r.map(v=>v/z);
}
function applyRec(r){S.Ht=r.H;S.tp=r.anchors?r.anchors.slice():null;S.miss=0}
function liveTick(ts){
  if(!S.live)return;
  S.raf=requestAnimationFrame(liveTick);
  const v=$('vid');if(S.busy||ts-S.lastT<40||v.readyState<2||!v.videoWidth)return;
  S.lastT=ts;capture();
  const w=S.raw.width,h=S.raw.height;
  const Hn=trackStep();
  if(S.Ht){
    if(Hn){S.Ht=Hn;S.miss=0}
    else{S.miss++;seedPoints(S.Ht,false);if(S.miss===1)setState('Ricalibro…')}
    const need=S.forceRec||(S.miss>0&&S.miss%6===1)||ts-S.lastRec>((S.map&&S.map.recMs)||1500)||(S.tp&&S.tp.length<25);
    if(need){
      S.lastRec=ts;const forced=S.forceRec;S.forceRec=false;
      const r=recognize(S.raw);
      if(r.ok&&r.inliers>=(forced||S.miss?20:35)){applyRec(r);setState('Agganciato','ok')}
      else if(forced){$('hint').hidden=false;$('hint').textContent='Non riesco a riallinearmi: avvicinati un po\' alla carta e riprova.'}
    }
    if(S.miss>40){S.Ht=null;S.H=null;S.Hi=null;S.tp=null;setState('Cerco la carta…');$('sub').textContent='Inquadra la carta';S.lastRec=0}
    else if(S.Ht){if(S.miss===0&&$('stateTx').textContent==='Ricalibro…')setState('Agganciato','ok');setH(S.H?easeH(S.H,S.Ht,w,h,0.45):S.Ht)}
  }else if(ts-S.lastRec>300){
    S.lastRec=ts;const r=recognize(S.raw);S.forceRec=false;
    if(r.ok){applyRec(r);setH(S.Ht);setState('Agganciato','ok');$('sub').textContent=S.map?S.map.name:'Carta';$('chipsWrap').hidden=S.mod==='pm'}
  }
  draw();
}
function stopStream(){if(S.stream){S.stream.getTracks().forEach(t=>t.stop());S.stream=null}}
async function listCams(){
  try{
    const all=await navigator.mediaDevices.enumerateDevices();
    S.devs=all.filter(d=>d.kind==='videoinput');
    const sel=$('camSel');sel.innerHTML='';
    S.devs.forEach((d,i)=>{const o=document.createElement('option');o.value=d.deviceId;o.textContent=(i+1)+'/'+S.devs.length+' · '+(d.label||('Telecamera '+(i+1)));sel.appendChild(o)});
    const cur=S.stream&&S.stream.getVideoTracks()[0]&&S.stream.getVideoTracks()[0].getSettings().deviceId;
    if(cur)sel.value=cur;
    sel.hidden=S.devs.length<1;
  }catch(e){}
}
async function startLive(devId){
  if(S.sat)setMap(S.lastPhys||'arena');
  try{
    stopStream();
    const base={width:{ideal:1280},height:{ideal:960}};
    const vc=devId?Object.assign({deviceId:{exact:devId}},base):Object.assign({facingMode:{ideal:S.facing}},base);
    S.stream=await navigator.mediaDevices.getUserMedia({video:vc,audio:false});
    S.devId=S.stream.getVideoTracks()[0].getSettings().deviceId||devId||null;
    try{const tr=S.stream.getVideoTracks()[0],cap=tr.getCapabilities&&tr.getCapabilities();if(cap&&cap.zoom&&cap.zoom.min!=null)await tr.applyConstraints({advanced:[{zoom:cap.zoom.min}]})}catch(e){}
    const v=$('vid');v.srcObject=S.stream;await v.play();
    S.live=true;S.H=null;S.Hi=null;S.Ht=null;S.tp=null;S.sel=null;S.pinM=null;if(S.prevGray){S.prevGray.delete();S.prevGray=null}
    $('view').hidden=false;$('info').hidden=true;$('bGo').hidden=true;$('bFz').hidden=false;$('bFz').textContent='Blocca';$('bSw').hidden=false;$('bRot').hidden=false;$('bRe').hidden=false;
    await listCams();
    const lab=S.stream.getVideoTracks()[0].label||'';
    setState('Cerco la carta…');$('sub').textContent='Inquadra la carta';$('hint').hidden=false;$('hint').textContent='Telecamera: '+(lab||'sconosciuta')+'. Se non è quella giusta, cambiala dal Menu.';
    cancelAnimationFrame(S.raf);S.raf=requestAnimationFrame(liveTick);
  }catch(e){setState('Fotocamera non disponibile','bad');$('hint').hidden=false;$('hint').textContent='Non posso usare la telecamera ('+(e&&e.name||'errore')+'). Se hai scelto una telecamera, prova un\'altra dall\'elenco, oppure usa Scegli foto.';await listCams()}
}
function pauseLive(){S.live=false;cancelAnimationFrame(S.raf)}
$('bCam').addEventListener('click',()=>startLive());
$('bSw').addEventListener('click',async()=>{
  await listCams();
  if(S.devs.length>1){const i=S.devs.findIndex(d=>d.deviceId===S.devId);startLive(S.devs[(i+1)%S.devs.length].deviceId)}
  else{S.facing=S.facing==='environment'?'user':'environment';startLive()}
});
$('rotSel').value=lsGet('swissarena.rot')||'auto';
$('rotSel').addEventListener('change',e=>{lsSet('swissarena.rot',e.target.value);S.forceRec=true});
$('bRot').addEventListener('click',()=>{const cur=camRot($('vid')),n=(cur+90)%360;lsSet('swissarena.rot',String(n));$('rotSel').value=String(n);S.forceRec=true});
$('bRe').addEventListener('click',()=>{if(S.live){S.forceRec=true;setState('Ricalibro…')}});
$('camSel').addEventListener('change',e=>startLive(e.target.value));
if(navigator.mediaDevices&&navigator.mediaDevices.addEventListener)navigator.mediaDevices.addEventListener('devicechange',()=>{if(S.stream)listCams()});
$('bFz').addEventListener('click',()=>{
  if(S.live){pauseLive();$('bFz').textContent='Riprendi';if(S.H)setState('Immagine bloccata','ok')}
  else{S.live=true;S.H=null;S.Hi=null;S.Ht=null;S.tp=null;if(S.prevGray){S.prevGray.delete();S.prevGray=null}S.lastRec=0;$('bFz').textContent='Blocca';setState('Cerco la carta…');S.raf=requestAnimationFrame(liveTick)}
});
$('file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0];if(!f||!S.ready)return;
  let bmp;try{bmp=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(err){bmp=await createImageBitmap(f)}
  const c=grab(bmp,bmp.width,bmp.height);e.target.value='';
  if(S.sat)setMap(S.lastPhys||'arena');
  pauseLive();stopStream();$('bFz').hidden=true;$('bSw').hidden=true;$('bRot').hidden=true;$('bRe').hidden=true;$('camSel').hidden=true;
  $('view').hidden=false;S.frame=c;S.H=null;draw();analyze(c);
});


/* ================= MODULI: Cantoni e Luoghi ================= */
const KM=0.1116; /* km per pixel della carta (scala ~111,6 m/px) */
const CANT_AL={ZH:['zurigo','zurich','zuerich'],BE:['berna','bern'],LU:['lucerna','luzern'],UR:['uri'],SZ:['svitto','schwyz'],OW:['obvaldo','obwalden'],NW:['nidvaldo','nidwalden'],GL:['glarona','glarus'],ZG:['zugo','zug'],FR:['friburgo','fribourg','freiburg'],SO:['soletta','solothurn'],BS:['basilea citta','basel stadt','basilea stadt'],BL:['basilea campagna','basel landschaft','basilea landschaft'],SH:['sciaffusa','schaffhausen'],AR:['appenzello esterno','appenzell ausserrhoden'],AI:['appenzello interno','appenzell innerrhoden'],SG:['san gallo','st gallen','sankt gallen'],GR:['grigioni','graubunden','grischun'],AG:['argovia','aargau'],TG:['turgovia','thurgau'],TI:['ticino','tessin'],VD:['vaud','waadt'],VS:['vallese','valais','wallis'],NE:['neuchatel','neuenburg'],GE:['ginevra','geneve','geneva','genf'],JU:['giura','jura']};
const POI_AL={'Zurigo':['zurich'],'Berna':['bern'],'Lucerna':['luzern'],'Svitto':['schwyz'],'Glarona':['glarus'],'Zugo':['zug'],'Friburgo':['fribourg','freiburg'],'Soletta':['solothurn'],'Basilea':['basel'],'Sciaffusa':['schaffhausen'],'Appenzello':['appenzell'],'San Gallo':['st gallen','sankt gallen'],'Coira':['chur'],'Losanna':['lausanne'],'Neuchâtel':['neuchatel'],'Ginevra':['geneve','geneva'],'Delémont':['delemont'],'Bienne':['biel','biel bienne'],'Briga':['brig','brig glis'],'Sempione':['simplon'],'Passo del San Gottardo':['gottardo','san gottardo','gotthard'],'Gran San Bernardo':['grand saint bernard','great st bernard'],'Lago Lemano (di Ginevra)':['lago di ginevra','lemano','lago lemano'],'Lago di Costanza':['bodensee'],'Lago dei Quattro Cantoni':['lago di lucerna','vierwaldstattersee'],'Lago di Zurigo':['zurichsee'],'Lago Maggiore':['verbano'],'Lago di Lugano (Ceresio)':['ceresio','lago di lugano','lago ceresio'],'Matterhorn (Cervino)':['cervino','matterhorn'],'Dufourspitze (Monte Rosa)':['monte rosa','dufourspitze','punta dufour']};
const STOP=new Set(['lago','lac','passo','del','di','dei','della','piz','monte','canton','cantone','il','la']);
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function core(t){const w=norm(t).split(' ');while(w.length>1&&STOP.has(w[0]))w.shift();return w.join(' ')}
function aliasesOf(it){
  const a=new Set();const add=t=>{if(t){a.add(norm(t));a.add(core(t))}};
  add(it.name.replace(/\(.*?\)/g,''));const m=it.name.match(/\((.*?)\)/);if(m)add(m[1]);
  if(it.t==='k')(CANT_AL[DB.K[it.k]]||[]).forEach(add);else (POI_AL[it.name]||[]).forEach(add);
  if(it.alias)it.alias.forEach(add);
  return a;
}
function cantName(k){return KN[DB.K[k]]||DB.K[k]}
function capOf(k){return DB.poi.find(p=>p.cap&&p.k===k)}
function typeWord(t){return {k:'cantone',c:'città',v:'vetta',p:'passo',l:'lago'}[t]}
let CITIES=null,CITIES_ID=null;
function cityList(){if(CITIES&&CITIES_ID===S.mapId)return CITIES;const set=new Set(),kd=S.map&&S.map.kd;
  for(const c of DB.com){const h=c.h||0;if(h>=25000||(kd&&DB.K[c.k]===kd&&h>=10000))set.add(c)}
  for(const p of DB.poiAll)if(p.cap){const c=findCom(p.x,p.y);if(c)set.add(c)}
  CITIES=[...set].sort((a,b)=>(b.h||0)-(a.h||0));CITIES_ID=S.mapId;return CITIES}
const QZOFF=['dighe','strade','ferr','nomi','ncant','ncity','nfiumi','nlaghi','laghi','cime','passi','citta','pop','reg','tireg','tisub','tizon'];
function eff(){const L=Object.assign({},S.layers);if(S.qz&&!S.qz.over){for(const l of QZOFF)L[l]=0;if(S.qz.game)for(const l of ['com','dist','fiumi','naz'])L[l]=0}return L}
function syncChips(){chipCounts();if(typeof syncBase==='function')syncBase();const qz=!!(S.qz&&!S.qz.over);[...$('chips').children].forEach(b=>{const l=b.dataset.l;if(!l)return;b.setAttribute('aria-pressed',!!S.layers[l]);const nm=QZOFF.includes(l);b.disabled=qz&&nm;b.title=qz&&nm?'Spenti durante il quiz':''})}
function applyLayers(o){for(const l in o)S.layers[l]=o[l]?1:0;syncChips()}
const LAY0={naz:0,cant:1,dist:0,com:0,reg:0,ncant:0,nomi:0,ncity:0,nfiumi:0,nlaghi:0,fiumi:0,strade:0,ferr:0,tireg:0,tisub:0,tizon:0,laghi:0,dighe:0,cime:0,passi:0,citta:0,pop:0};
const LAYPRE={cantoni:LAY0,fiumi:Object.assign({},LAY0,{fiumi:1,nfiumi:1,laghi:1,nlaghi:1,dighe:1}),regioni:Object.assign({},LAY0,{reg:1}),popolazione:LAY0};LAYPRE.luoghi=LAY0;LAYPRE.tiregioni=Object.assign({},LAY0,{tireg:1});
function lugLayers(){applyLayers({citta:S.cats.c,cime:S.cats.v,passi:S.cats.p,laghi:S.cats.l,nlaghi:S.cats.l})}
function modLayers(m){const p=LAYPRE[m];if(!p)return;const o={};for(const l in p)o[l]=(T.lay[l]===0?0:p[l]);applyLayers(o)}

/* elenchi di elementi */
function itemsFor(){
  if(S.mod==='tiregioni')return tiItems();
  if(S.mod==='regioni')return DB.reg.map((r,i)=>({t:'r',r:i,name:r.n,alias:regAlias(r.n)}));
  if(S.mod==='cantoni')return DB.K.map((a,k)=>k?{t:'k',k,name:cantName(k)}:null).filter(Boolean);
  const out=[];
  for(const p of DB.poi){if(!S.cats[p.t])continue;
    if(p.t==='l')out.push({t:'l',name:p.n,li:p.li,lake:DB.lake[p.li]});
    else out.push({t:p.t,name:p.n,p,x:p.x,y:p.y});}
  return out;
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* disegno specifico dei moduli */
function proj(H,x,y){const w=wOf(H,x,y);if((WEPS>0?1:-1)*w<Math.abs(WEPS))return null;const q=applyH(H,x,y);return isFinite(q[0])?q:null}
function drawTag(ctx,x,y,text,k,col,dx,fs){
  ctx.font=`700 ${(fs||11.5)*k}px Signika,sans-serif`;ctx.textAlign=dx?'left':'center';ctx.textBaseline='middle';
  ctx.lineWidth=3*k;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(text,x+(dx||0),y);ctx.fillStyle=col||'#fff';ctx.fillText(text,x+(dx||0),y);
}
function lakeLabelPos(l){if(l.lp)return l.lp;let best=null,bd=1e9;const cx=(l.b[0]+l.b[2])/2,cy=(l.b[1]+l.b[3])/2;for(const r of l.r)for(let i=0;i<r.length;i+=2){const d=Math.hypot(r[i]-cx,r[i+1]-cy);if(d<bd){bd=d;best=[r[i],r[i+1]]}}return l.lp=best}


/* autostrade (swissTLM3D) */
function roadInit(){if(DB.rdOk)return;DB.rdOk=1;for(const c of (DB.road||[])){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}}
function drawRoads(ctx,H,W,Hh,k,L){
  if(!L.strade)return;roadInit();ctx.lineCap='round';ctx.lineJoin='round';
  for(const pass of [0,1])for(const c of DB.road){if(!visible(c.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,c.r,H);
    const w=c.k==='a'?1.3:0.9;if(pass===0){ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=(w+0.8)*k}else{ctx.strokeStyle=c.k==='a'?'#F28C28':'#F6C177';ctx.lineWidth=w*k}ctx.stroke()}
  ctx.lineCap='butt'
}
/* ferrovie (swissTLM3D, semplificate): linea scura con trattini bianchi */
function railInit(){if(DB.rlOk)return;DB.rlOk=1;for(const c of (DB.rail||[])){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p}}
function railPath(ctx,c,H){for(const r of c.r){const n=r.length/2;let open=false,lx=0,ly=0;for(let i=0;i<n-1;i++){const sg=clipSeg(H,r[2*i],r[2*i+1],r[2*i+2],r[2*i+3]);if(!sg){open=false;continue}const p=applyH(H,sg[0],sg[1]),q=applyH(H,sg[2],sg[3]);if(!open||Math.abs(p[0]-lx)>0.5||Math.abs(p[1]-ly)>0.5)ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);lx=q[0];ly=q[1];open=true}}}
function drawRail(ctx,H,W,Hh,k,L){
  if(!L.ferr)return;railInit();const vis=DB.rail.filter(c=>visible(c.b,H,W,Hh));ctx.lineCap='butt';ctx.lineJoin='round';
  for(const pass of [0,1]){if(pass===1)ctx.setLineDash([3.2*k,3.2*k]);
    for(const c of vis){ctx.beginPath();railPath(ctx,c,H);if(pass===0){ctx.strokeStyle='#1b1b1b';ctx.lineWidth=1.5*k}else{ctx.strokeStyle='#fff';ctx.lineWidth=0.8*k}ctx.stroke()}}
  ctx.setLineDash([]);ctx.lineCap='butt'
}
/* laghi precisi (swissTLM3D): contorni + nomi */
function lkInit(){if(DB.lkOk)return;DB.lkOk=1;DB.lk=(DB.lk||[]);for(const c of DB.lk){c.r=parsePath(c.p);c.b=bboxOf(c.r);delete c.p;let br=c.r[0],ba=0;for(const r of c.r){const bb=bboxOf([r]),a=(bb[2]-bb[0])*(bb[3]-bb[1]);if(a>ba){ba=a;br=r}}let sx=0,sy=0,n=br.length/2;for(let i=0;i<br.length;i+=2){sx+=br[i];sy+=br[i+1]}c.lp=[sx/n,sy/n];c.w=Math.max(c.b[2]-c.b[0],c.b[3]-c.b[1])}DB.lk.sort((a,b)=>b.a-a.a)}
function drawLakes(ctx,H,W,Hh,k,L){
  if(!L.laghi&&!L.nlaghi)return;lkInit();const sc=Math.sqrt(Math.abs(H[0]*H[4]-H[1]*H[3]));const vis=[];
  for(const c of DB.lk){if(c.w*sc<2.5||!visible(c.b,H,W,Hh))continue;vis.push(c)}
  if(L.laghi&&vis.length){ctx.beginPath();for(const c of vis)polyPath(ctx,c.r,H);ctx.fillStyle='#8FD3F4';ctx.fill('evenodd');ctx.strokeStyle='#2F7DB8';ctx.lineWidth=1.1*k;ctx.stroke()}
  if(L.nlaghi){const placed=[];ctx.font=`600 ${12*k}px Signika,sans-serif`;ctx.textAlign='center';
    for(const c of vis){if(!c.n||/^(Weiher|Weier|See|Seeli|Seewli|Seeli|Laghetto|Laghet|Lai|Lag|Lajet|Weiher)$/i.test(c.n))continue;const q=proj(H,c.lp[0],c.lp[1]);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;
      if(c.w*sc<(c.a>10?20:c.a>1?45:70))continue;const tw=ctx.measureText(c.n).width,r=[q[0]-tw/2-3*k,q[1]-8*k,q[0]+tw/2+3*k,q[1]+8*k];let hit=false;for(const o of placed){if(r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]){hit=true;break}}if(hit)continue;placed.push(r);
      ctx.lineWidth=3.5*k;ctx.strokeStyle='rgba(0,40,70,.9)';ctx.strokeText(c.n,q[0],q[1]);ctx.fillStyle='#E3F4FF';ctx.fillText(c.n,q[0],q[1])}
    ctx.textAlign='start'}
}
/* punti dei luoghi (città, cime, passi, laghi) come livelli */
/* dighe (UFE, Stauanlagen unter Bundesaufsicht) */
function damTi(d){const c=findCant(d.x,d.y);return !!c&&DB.K[DB.cant.indexOf(c)+1]==='TI'}
function damAct(d){return S.mod!=='fiumi'||S.fiScope==='ch'||damTi(d)}
function damInfo(d){const c=findCant(d.x,d.y);let k=c?DB.cant.indexOf(c)+1:0;if(!k&&/^Punt dal Gall/.test(d.n))k=DB.K.indexOf('GR');
  return (d.t[0].toUpperCase()+d.t.slice(1))+' · alta '+d.h+' m · costruita nel '+d.a+(d.v>=1?' · volume del lago '+String(d.v).replace('.',',')+' milioni di m³':'')+(k?' · cantone '+cantName(k):'')}
function damArt(n){return /^(Contra|Valle di Lei|Punt dal Gall)/.test(n)?'':'di '}
function drawDams(ctx,H,W,Hh,k,L){
  if(!L.dighe||!DB.dam)return;
  const placed=[];ctx.font=`600 ${10.5*k}px Signika,sans-serif`;
  for(const d of DB.dam){if(!damAct(d))continue;
    const q=proj(H,d.x,d.y);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;
    const tw=ctx.measureText(d.n).width,r=[q[0]-8*k,q[1]-9*k,q[0]+tw+16*k,q[1]+21*k];
    if(placed.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))continue;placed.push(r);
    const x=q[0],y=q[1],w=(5+Math.min(3,d.h/100))*k;
    ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x-w*.7,y-4.5*k);ctx.lineTo(x+w*.7,y-4.5*k);ctx.lineTo(x+w,y+4.5*k);ctx.lineTo(x-w,y+4.5*k);ctx.closePath();
    ctx.fillStyle='#0b4f8a';ctx.strokeStyle='#fff';ctx.lineWidth=2*k;ctx.stroke();ctx.fill();
    ctx.beginPath();ctx.moveTo(x-w*.8,y-4.5*k);ctx.lineTo(x+w*.8,y-4.5*k);ctx.strokeStyle='#8FD3F4';ctx.lineWidth=1.6*k;ctx.stroke();
    drawTag(ctx,x,y,d.n.replace(/\s*\(.*\)/,''),k,'#CFEAFF',w+4*k,10.5);
    drawTag(ctx,x,y+10.5*k,d.h+' m',k,'rgba(255,255,255,.8)',w+4*k,9)}
}
/* direzione (gradi da nord, in senso orario) della strada al passo */
const PASS_AX={'Passo del San Gottardo':15,'Sempione':150,'Gran San Bernardo':165,'San Bernardino':10,'Furka':75,'Grimsel':150,'Susten':85,'Nufenen':110,'Lucomagno':170,'Giulia':85,'Bernina':150,'Flüela':100,'Albula':125,'Klausen':55};
function drawPois(ctx,H,W,Hh,k,L){
  const rk=p=>p.n==='Berna'?0:p.cap?1:p.t==='v'?2+(5000-(p.e||0))/5000:p.t==='p'?3:4;
  const list=DB.poi.filter(p=>p.t==='c'?L.citta:p.t==='v'?L.cime:p.t==='p'?L.passi:0).sort((a,b)=>rk(a)-rk(b));
  if(!list.length)return;
  const placed=[];ctx.font=`600 ${11*k}px Signika,sans-serif`;
  for(const p of list){
    let mx,my,name=p.n;if(p.t==='l'){const l=DB.lake[p.li];if(!visible(l.b,H,W,Hh))continue;[mx,my]=lakeLabelPos(l)}else{mx=p.x;my=p.y}
    const q=proj(H,mx,my);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;
    const short=name.replace(/\s*\(.*\)/,'');const tw=ctx.measureText(short).width;
    const r=[q[0]-5*k,q[1]-9*k,q[0]+tw+14*k,q[1]+((p.t==='v'||p.t==='p')&&p.e?21:9)*k];let hit=false;for(const o of placed){if(r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]){hit=true;break}}
    if(hit)continue;placed.push(r);
    const x=q[0],y=q[1],ink='#15110e';ctx.lineJoin='round';ctx.lineWidth=1.8*k;ctx.strokeStyle='#fff';
    let fs=11.5,col='#fff',dxl=9*k;
    if(p.t==='c'){
      if(p.n==='Berna'){ /* città federale: stella */
        ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=(i%2?3.6:8)*k;ctx.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}ctx.closePath();ctx.fillStyle=ink;ctx.stroke();ctx.fill();fs=13;dxl=11*k}
      else if(p.cap){ /* capoluogo cantonale: cerchio con punto */
        ctx.beginPath();ctx.arc(x,y,5.6*k,0,7);ctx.fillStyle='#fff';ctx.strokeStyle=ink;ctx.lineWidth=2*k;ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.arc(x,y,2.4*k,0,7);ctx.fillStyle=ink;ctx.fill();fs=12.5;dxl=9.5*k}
      else{ctx.beginPath();ctx.arc(x,y,3.6*k,0,7);ctx.fillStyle='#fff';ctx.strokeStyle=ink;ctx.lineWidth=1.6*k;ctx.fill();ctx.stroke();fs=10.5;dxl=7*k;col='#f3f3f3'}
    }else if(p.t==='v'){ /* vetta: triangolo pieno */
      ctx.beginPath();ctx.moveTo(x,y-7.5*k);ctx.lineTo(x+6.5*k,y+5*k);ctx.lineTo(x-6.5*k,y+5*k);ctx.closePath();ctx.fillStyle='#7a4a1e';ctx.stroke();ctx.fill();dxl=9.5*k;col='#fff'}
    else{ /* passo: simbolo classico, due barre con estremità svasate, parallele alla strada */
      const bd=(PASS_AX[p.n.replace(/\s*\(.*\)/,'')]??90)*Math.PI/180,q2=proj(H,p.x+Math.sin(bd)*30,p.y-Math.cos(bd)*30);
      let ux=1,uy=0;if(q2){const l=Math.hypot(q2[0]-x,q2[1]-y)||1;ux=(q2[0]-x)/l;uy=(q2[1]-y)/l}
      const nx=-uy,ny=ux,g=4.2*k,L=7.5*k,f=4.5*k,T=(sx,sn)=>[x+ux*sx+nx*sn,y+uy*sx+ny*sn];
      const bar=sg=>{const pts=[T(-L-f,sg*(g+f)),T(-L,sg*g),T(L,sg*g),T(L+f,sg*(g+f))];ctx.beginPath();pts.forEach((c,i)=>i?ctx.lineTo(c[0],c[1]):ctx.moveTo(c[0],c[1]));ctx.stroke()};
      ctx.lineCap='butt';ctx.strokeStyle='#fff';ctx.lineWidth=7.4*k;bar(1);bar(-1);ctx.strokeStyle='#15110e';ctx.lineWidth=4*k;bar(1);bar(-1);
      dxl=14*k;col='#FFD27A'}
    drawTag(ctx,x,y,short,k,col,dxl,fs);
    if((p.t==='v'||p.t==='p')&&p.e)drawTag(ctx,x,y+11*k,p.e+' m',k,'rgba(255,255,255,.85)',dxl,9)
  }
}
let POLIT=null;
function politColors(){if(POLIT)return POLIT;const pal=['#f4d9a8','#cfe3b4','#bfdcea','#ecc3cf','#d9cdea','#f2e6a0'],n=DB.cant.length,vk=new Map();
  DB.cant.forEach((c,i)=>{for(const r of c.r)for(let j=0;j<r.length;j+=2){const key=Math.round(r[j]/2)+','+Math.round(r[j+1]/2);let a=vk.get(key);if(!a)vk.set(key,a=new Set());a.add(i)}});
  const adj=Array.from({length:n},()=>new Map());for(const a of vk.values()){if(a.size<2)continue;for(const i of a)for(const j of a)if(i!==j)adj[i].set(j,(adj[i].get(j)||0)+1)}
  const col=Array(n).fill(-1),ord=[...Array(n).keys()].sort((a,b)=>adj[b].size-adj[a].size);
  for(const i of ord){const used=new Set();for(const [j,w] of adj[i])if(w>=2&&col[j]>=0)used.add(col[j]);let c=0;while(used.has(c))c++;col[i]=c%pal.length}
  return POLIT=col.map(c=>pal[c])}
function politFill(ctx,H){const cl=politColors();DB.cant.forEach((c,i)=>{ctx.beginPath();polyPath(ctx,c.r,H);ctx.fillStyle=cl[i];ctx.fill('evenodd')})}
function fillRings(ctx,rs,H,col,line){ctx.beginPath();polyPath(ctx,rs,H);ctx.fillStyle=col;ctx.fill('evenodd');if(line){ctx.strokeStyle=line.c;ctx.lineWidth=line.w;ctx.stroke()}}
function drawModule(ctx,H,W,Hh,k){
  if(S.qz&&S.qz.game)for(const g of S.qz.green.concat(S.qz.missed||[])){fillRings(ctx,DB.cant[g.k-1].r,H,g.col,{c:'rgba(0,0,0,.7)',w:1.9*k});fillRings(ctx,DB.cant[g.k-1].r,H,'rgba(0,0,0,0)',{c:'#FF3B2F',w:1.2*k})}
  if(S.hl2&&S.hl2.k)fillRings(ctx,DB.cant[S.hl2.k-1].r,H,S.hl2.col,{c:S.hl2.line||S.hl2.col,w:3.6*k});
  const hl=S.hl;
  if(hl){
    if(hl.k)fillRings(ctx,DB.cant[hl.k-1].r,H,hl.col,{c:hl.line||hl.col,w:3.6*k});
    if(hl.di!=null)fillRings(ctx,DB.dist[hl.di].r,H,hl.col,{c:hl.line||hl.col,w:3.6*k});
    if(hl.li!=null)fillRings(ctx,DB.lake[hl.li].r,H,hl.col,{c:hl.line||hl.col,w:3*k});
    if(hl.rg!=null)fillRings(ctx,DB.reg[hl.rg].r,H,hl.col,{c:hl.line||hl.col,w:3.6*k});
    if(hl.tr)fillRings(ctx,hl.tr,H,hl.col,{c:hl.line||hl.col,w:3.6*k});
  }
  fiDraw(ctx,H,W,Hh,k);
  {const z=S.qz;let off=false;
    if(z&&!z.over&&!z.answered&&z.qs[z.i].mode!=='localizza'){const it=z.qs[z.i].it;let vis=false;
      if(it.t==='k'){const qq=z.qs[z.i];vis=visible(DB.cant[it.k-1].b,H,W,Hh)||(qq.b?visible(DB.cant[qq.b-1].b,H,W,Hh):false)}else if(it.t==='l')vis=visible(it.lake.b,H,W,Hh);else if(it.t==='r'||it.t==='f'||it.t==='q'||it.t==='t')vis=true;
      else{const q=proj(H,it.x,it.y);vis=!!q&&q[0]>=0&&q[1]>=0&&q[0]<=W&&q[1]<=Hh}
      off=!vis}
    if($('qNote').hidden===off){$('qNote').textContent="Quello che cerchi è fuori dall'inquadratura: sposta il tablet.";$('qNote').hidden=!off}}
  for(const m of S.marks){
    const q=proj(H,m.x,m.y);if(!q)continue;const r=(m.r||18)*k;
    ctx.lineWidth=4*k;ctx.strokeStyle='#000';ctx.beginPath();ctx.arc(q[0],q[1],r+1.5*k,0,7);ctx.stroke();
    ctx.lineWidth=3*k;ctx.strokeStyle=m.col;ctx.beginPath();ctx.arc(q[0],q[1],r,0,7);ctx.stroke();
    if(m.dot){ctx.fillStyle=m.col;ctx.beginPath();ctx.arc(q[0],q[1],4*k,0,7);ctx.fill()}
    if(m.label)drawTag(ctx,q[0],q[1]-r-12*k,m.label,k,m.col);
  }
}

/* ---------- impostazione moduli ---------- */
const MODES={cantoni:[['impara','Impara'],['localizza','Localizza'],['nomina','Nomina'],['capoluogo','Capoluogo']],luoghi:[['impara','Impara'],['localizza','Localizza'],['nomina','Nomina']]};
const CATS=[['c','Città'],['v','Vette'],['p','Passi']];
function chipHTML(list,sel,attr){return list.map(([v,t])=>`<button class="chip" type="button" data-${attr}="${v}" aria-pressed="${sel(v)}">${t}</button>`).join('')}
function resetModState(){document.body.classList.remove('gioco');$('qBase').hidden=true;S.actOpen=true;S.cmpFill=null;S.cmpL=null;$('lBack').hidden=true;S.hl2=null;S.popMap=null;S.hl=null;S.marks=[];S.pinM=null;S.sel=null;S.learnPois=null;S.qz=null;$('quiz').hidden=true;$('learn').hidden=true;$('info').hidden=true}
const TILES={tiregioni:[['impara','Impara','Tocca una zona: vedi nome e comuni'],['localizza','Dove si trova?','Trova la zona sulla carta'],['nomina','Come si chiama?','Leggi il nome della zona evidenziata']],popolazione:[['mappa_c','Mappa dei cantoni','Colori in base agli abitanti'],['mappa_d','Mappa dei distretti','Colori in base agli abitanti'],['dens_c','Densità dei cantoni','Abitanti per km²: dove si vive più fitti'],['classifica','Classifica','I più e i meno popolati'],['piu','Chi ha più abitanti?','Confronta due cantoni'],['stima','Quanti abitanti?','Indovina la fascia di un cantone']],cantoni:[['impara','Impara','Tocca un cantone: vedi nome e capoluogo'],['localizza','Dove si trova?','Trova il cantone sulla carta'],['nomina','Come si chiama?','Leggi il nome del cantone evidenziato'],['capoluogo','Capoluogo','Qual è il capoluogo di questo cantone?'],['gioco','Sfida: tutti i cantoni','26 cantoni, 3 tentativi ciascuno, punti e tempo']],regioni:[['impara','Impara','Tocca una regione: vedi nome e caratteristiche'],['localizza','Dove si trova?','Trova la regione sulla carta'],['nomina','Come si chiama?','Leggi il nome della regione evidenziata'],['foto','Dalla foto alla regione','Da quale regione viene questa foto?']],fiumi:[['impara','Impara','Tocca un fiume, un lago o una diga: vedi nome e dati'],['localizza','Dove si trova?','Trova il fiume sulla carta'],['nomina','Come si chiama?','Leggi il nome del fiume evidenziato'],['valli','Valli attraversate','In quale valle scorre questo fiume?'],['bacini','Bacini e mari','A quale bacino appartiene? In quale mare finisce?'],['laghi','I laghi','Riconosci e trova i laghi'],['dighe','Le dighe','Trova le dighe e riconoscile dal nome'],['perche','Perché?','Domande per capire i fiumi del Ticino']],luoghi:[['impara','Impara','Tocca un punto e leggi le informazioni'],['localizza','Dove si trova?','Tocca il luogo sulla carta'],['nomina','Come si chiama?','Riconosci il luogo evidenziato']]};
function renderSetup(){
  const m=S.mod;if(m==='pm'){$('comp').hidden=true;$('setup').hidden=true;$('chipsWrap').hidden=true;return}
  $('comp').hidden=m!=='competenze'||!!S.qz||!!S.sketch;
  if(m==='competenze'){$('setup').hidden=true;$('chipsWrap').hidden=!(S.H||S.sat);syncChips();return}
  const cmpM=['cantoni','luoghi','regioni','fiumi','tiregioni'].includes(m);
  $('setup').hidden=m==='esplora'||(cmpM&&!!S.mode&&!S.actOpen&&!S.qz);$('bAct').hidden=!(cmpM&&!!S.mode&&!S.qz);$('bAct').textContent=S.actOpen?'✕ Attività':'☰ Attività';
  $('chipsWrap').hidden=!(S.H||S.sat);syncChips();
  if(!S.teacher)$('ansChips').innerHTML=chipHTML([['scegli','Scegli tra 4 nomi'],['scrivi','Scrivi il nome']],v=>S.ans===v,'ans');
  if(m==='esplora')return;
  $('modeChips').innerHTML=TILES[m].filter(([v])=>(m!=='fiumi'||(S.fiScope==='ch'?v!=='valli':v!=='bacini'))&&(!T.acts[m]||T.acts[m][v]!==0)&&!(S.map&&S.map.tilesOff&&(S.map.tilesOff[m]||[]).includes(v))).map(([v,t,d])=>`<button class="tile" type="button" data-mode="${v}" aria-pressed="${S.mode===v&&(v==='impara'||(m==='popolazione'&&/^(mappa|class)/.test(v)))}"><b>${t}</b><span>${d}</span></button>`).join('');
  $('catWrap').hidden=m!=='luoghi'&&m!=='fiumi'&&m!=='tiregioni';$('catWrap').firstChild.textContent=m==='fiumi'?'Acque di':m==='tiregioni'?'Livello':'Cosa';$('lLegend').hidden=false;if(m!=='popolazione')$('rankBox').hidden=true;if(m==='cantoni'||m==='luoghi'||m==='esplora')$('lLegend').innerHTML='';if(m==='fiumi'){if(!S.fiScope)S.fiScope=(S.map&&S.map.id==='ticino')?'ti':'ch';$('catChips').innerHTML=chipHTML([['ti','Ticino'],['ch','Svizzera']],v=>S.fiScope===v,'fsc')}else if(m==='tiregioni')$('catChips').innerHTML=chipHTML([['reg','Regioni'],['sub','Sotto-regioni'],['zon','Zone di dettaglio']],v=>tiLvl()===v,'tlv');else $('catChips').innerHTML=chipHTML(CATS.filter(([v])=>T.cats[v]),v=>!!S.cats[v],'cat');
  if(S.H)draw();
}
$('mods').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.mod=b.dataset.m;S.mode=(S.mod==='popolazione'||S.mod==='competenze')?'':'impara';endSketch();resetModState();modLayers(S.mod);if(S.mod==='luoghi')lugLayers();
  [...$('mods').children].forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('hint').hidden=true;
  if(S.mod==='esplora'){$('hint').hidden=false;$('hint').textContent='Tocca un punto della carta per sapere che comune è.'}else if(S.mod==='popolazione'){S.mode=''}else if(S.mod==='competenze'){S.mode='';compHome()}else if(S.mod==='regioni'){regIntro()}else if(S.mod==='tiregioni'){tiLayers();tiIntro()}else if(S.mod==='fiumi'){fiIntro()}
  else if(S.mod==='cantoni'){S.mode='impara'}
  renderSetup();if(S.H)draw();
});
$('setup').addEventListener('click',e=>{
  const t=e.target.closest('.tile');
  if(t&&S.mod==='popolazione'){popStart(t.dataset.mode);return}
  if(t){S.mode=t.dataset.mode;resetModState();S.actOpen=false;
    if(S.mode==='impara'){if(S.mod==='luoghi')lugLayers();else if(S.mod==='regioni')applyLayers({reg:1});else if(S.mod==='tiregioni')tiLayers();else if(S.mod==='fiumi')applyLayers({fiumi:1,nfiumi:1,laghi:1,nlaghi:1,dighe:1});renderSetup();$('hint').hidden=false;$('hint').textContent=S.mod==='cantoni'?'Tocca un cantone sulla carta.':S.mod==='regioni'?'Tocca una regione sulla carta.':S.mod==='tiregioni'?'Tocca una zona del Ticino sulla carta.':S.mod==='fiumi'?'Tocca un fiume o un lago sulla carta.':'Tocca un punto segnato sulla carta.';if(S.mod==='regioni')regIntro();if(S.mod==='tiregioni')tiIntro();if(S.mod==='fiumi')fiIntro();return}
    if(S.mod==='cantoni'&&S.mode==='gioco'){gameAsk();return}
    if(S.mod==='fiumi'&&S.mode==='perche'){S.qLen=null;startQuiz();return}
    askLen(startQuiz);return}
  const b=e.target.closest('.chip');if(!b)return;
  if(b.dataset.tlv){S.tiLvl=b.dataset.tlv;S.hl=null;S.marks=[];renderSetup();if(S.mode==='impara'){tiLayers();tiIntro()}draw();return}
  if(b.dataset.fsc){S.fiScope=b.dataset.fsc;S.hl=null;S.marks=[];renderSetup();if(S.mode==='impara')fiIntro();draw();return}
  if(b.dataset.cat){const c=b.dataset.cat;S.cats[c]=S.cats[c]?0:1;if(!Object.values(S.cats).some(Boolean))S.cats[c]=1;if(S.mode==='impara'){S.modeKeep=1;if(S.mod==='luoghi')lugLayers()}renderSetup()}
});
document.addEventListener('click',e=>{const b=e.target.closest('.chip[data-ans]');if(b){S.ans=b.dataset.ans;renderSetup()}});

/* ---------- modo Impara: tocco sulla carta ---------- */
function nearestPoi(mx,my,maxPx){let best=null,bd=maxPx;for(const p of DB.poi){if(p.t==='l'||!S.cats[p.t]&&S.mod==='luoghi')continue;const d=Math.hypot(p.x-mx,p.y-my);if(d<bd){bd=d;best=p}}return best}
function modTap(m){
  if(S.mod==='competenze'){if(S.sketch)return;if(S.qz&&!S.qz.over){quizTap(m);return}if(S.cmpFill)compTap(m);return}
  if(S.mod==='popolazione'){if(S.qz&&!S.qz.over)return;if(S.popMap)popInfo(m);return}
  if(S.qz&&!S.qz.over){quizTap(m);return}
  if(S.mode!=='impara'){draw();return}
  if(S.mod==='regioni'){regTap(m);return}
  if(S.mod==='tiregioni'){tiTap(m);return}
  if(S.mod==='fiumi'){fiTap(m);return}
  $('learn').hidden=false;$('hint').hidden=true;S.hl=null;S.marks=[];S.pinM=m;
  if(S.mod==='cantoni'){
    const c=findCant(m[0],m[1]);
    if(!c){$('lName').textContent='Fuori dai cantoni';$('lSub').textContent='';$('lNote').textContent='Tocca un punto dentro la Svizzera.'}
    else{S.hl={k:DB.cant.indexOf(c)+1,col:'rgba(213,43,30,.28)'};const k=S.hl.k,cp=capOf(k);$('lName').textContent=cantName(k);$('lSub').textContent='Sigla '+DB.K[k]+(cp?' · capoluogo: '+cp.n:'')+' · superficie: '+fmtN(cantKm2(k))+' km²';$('lNote').textContent=''}
  }else{
    let p=nearestPoi(m[0],m[1],54);
    const lk=DB.poi.filter(q=>q.t==='l'&&S.cats.l).find(q=>lakeHit(DB.lake[q.li],m[0],m[1],8));
    if(lk&&!(p&&Math.hypot(p.x-m[0],p.y-m[1])<20))p=lk;
    if(!p){$('lName').textContent='Nessun elemento qui';$('lSub').textContent='';$('lNote').textContent='Tocca vicino a un punto segnato.'}
    else{$('lName').textContent=p.n;
      const tn={c:p.cap?'Capoluogo':'Città',v:'Vetta',p:'Passo',l:'Lago'}[p.t];
      $('lSub').textContent=tn+(p.e?' · '+p.e+' m s.l.m.':'')+(p.t==='c'?' · cantone '+cantName(p.k):'');
      $('lNote').textContent=p.s||'';
      if(p.t==='l'){S.hl={li:p.li,col:'rgba(10,127,194,.35)'}}else S.marks=[{x:p.x,y:p.y,col:'#fff',r:14}];
    }
  }
  draw();
}

/* ---------- quiz ---------- */
function makeQuestions(){
  if(S.mod==='tiregioni'){const all=tiItems(),n=qN()||all.length;let pool=[];while(pool.length<n)pool=pool.concat(shuffle(all));return pool.slice(0,n).map(it=>({it,mode:S.mode,done:false}))}
  if(S.mod==='regioni')return regQuestions();
  if(S.mod==='fiumi')return fiQuestions();
  if(S.mod==='popolazione')return popQuestions();
  const mode=S.mode,all=itemsFor();let n=qN();
  let pool=shuffle(all);if(mode==='gioco')return pool.map(it=>({it,mode,done:false}));if(n&&n<pool.length)pool=pool.slice(0,n);
  return pool.map(it=>({it,mode,done:false}));
}
function qN(){return S.qLen!=null?S.qLen:+$('nSel').value}
function askLen(go){
  const keep=S.mode;resetModState();S.mode=keep;S.learnPois=null;S.hl=null;S.marks=[];
  $('card').classList.remove('folded');$('bFold').textContent='▾';$('setup').hidden=true;$('bAct').hidden=true;$('quiz').hidden=false;$('hint').hidden=true;
  $('qNext').hidden=true;$('qNext').onclick=null;$('qEnd').hidden=false;$('qEnd').textContent='Indietro';$('qFb').hidden=true;$('qAns').hidden=true;$('qProg').textContent='Quanto vuoi giocare?';$('qScore').textContent='';
  $('qText').textContent='Scegli la lunghezza del test';
  $('qOpts').innerHTML=[[5,'Breve','5 domande'],[10,'Media','10 domande'],[20,'Lunga','20 domande']].map(([n,t,d])=>'<button class="tile" type="button" data-len="'+n+'"><b>'+t+'</b><span>'+d+'</span></button>').join('');
  $('qOpts').querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{S.qLen=+b.dataset.len;go()});
  draw();
}
function startQuiz(retry){
  if(!S.H&&S.live===false&&!S.frame){}
  const qs=retry||makeQuestions();if(!qs.length)return;
  resetModState();S.learnPois=null;
  S.qz={qs,i:0,score:0,wrong:[],over:false,answered:false,name:S.gName,kl:S.gKl,tries:0,pts:0,green:[],t0:Date.now(),game:qs[0].mode==='gioco'};
  if(S.qz.game){gameTimer();document.body.classList.add('gioco');$('qBase').hidden=!S.sat;$('qBase').textContent=baseLbl()}
  syncChips();$('card').classList.remove('folded');$('bFold').textContent='▾';$('setup').hidden=true;$('bAct').hidden=true;$('quiz').hidden=false;$('hint').hidden=true;$('qEnd').hidden=false;$('qEnd').textContent='Esci';$('qNext').onclick=null;
  showQ();
}
function fmtT(ms){const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function gEl(z){return (z.tEnd||z.pauseAt||Date.now())-z.t0-(z.pausedMs||0)}
function gPause(z){if(!z.pauseAt)z.pauseAt=Date.now()}
function gResume(z){if(z.pauseAt){z.pausedMs=(z.pausedMs||0)+Date.now()-z.pauseAt;z.pauseAt=0}}
let _gT=null;
const LB_KEY='swissarena_classifica_cantoni';
function lbLoad(){try{return JSON.parse(localStorage.getItem(LB_KEY)||'[]')}catch(e){return[]}}
function lbSave(a){try{localStorage.setItem(LB_KEY,JSON.stringify(a))}catch(e){}}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LB_URL='';/* indirizzo Firebase Realtime Database, es. https://NOME-default-rtdb.europe-west1.firebasedatabase.app */
const LB_PATH='classifica_cantoni';
function lbClean(r){if(!r||typeof r!=='object')return null;const p=+r.p,t=+r.t;if(!isFinite(p)||!isFinite(t)||p<0||p>78||t<0)return null;return{id:String(r.id||''),n:String(r.n||'?').slice(0,20),k:String(r.k||'').slice(0,12),p:Math.round(p),t:Math.round(t),c:+r.c||0,d:String(r.d||'').slice(0,10),sent:r.sent}}
function lbMerge(a,b){const m=new Map();for(const r of a.concat(b)){const c=lbClean(r);if(c&&c.id&&!m.has(c.id))m.set(c.id,c)}return[...m.values()]}
function lbTables(all,me){
  if(!all.length)return '<div class="note">Ancora nessun risultato.</div>';
  const ord=(x,y)=>y.p-x.p||x.t-y.t;
  const cl=new Map();for(const r of all){if(!r.k)continue;const key=r.k.toLowerCase();let c=cl.get(key);if(!c)cl.set(key,c={k:r.k,best:new Map()});const nk=r.n.toLowerCase(),o=c.best.get(nk);if(!o||ord(r,o)<0)c.best.set(nk,r)}
  const classi=[...cl.values()].map(c=>{const v=[...c.best.values()];return{k:c.k,n:v.length,avg:v.reduce((u,x)=>u+x.p,0)/v.length}}).sort((x,y)=>y.avg-x.avg);
  const th='<tr style="text-align:left;opacity:.7">',tb='<table style="width:100%;border-collapse:collapse;font-size:15px;margin-top:4px">';
  let h='';
  if(classi.length)h+='<div style="margin-top:6px"><b>Classi</b> <span class="note">(media dei migliori punteggi degli allievi)</span>'+tb+th+'<th>#</th><th>Classe</th><th>Media</th><th>Allievi</th></tr>'+classi.map((c,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(c.k)+'</td><td>'+c.avg.toFixed(1).replace('.',',')+'</td><td>'+c.n+'</td></tr>').join('')+'</table></div>';
  const top=all.slice().sort(ord).slice(0,10);
  h+='<div style="margin-top:8px"><b>Allievi</b>'+tb+th+'<th>#</th><th>Nome</th><th>Classe</th><th>Punti</th><th>Tempo</th></tr>'+top.map((r,i)=>'<tr'+(me&&r.id===me?' style="font-weight:700;background:rgba(224,162,27,.3)"':'')+'><td>'+(i+1)+'</td><td>'+esc(r.n)+'</td><td>'+esc(r.k)+'</td><td>'+r.p+'</td><td>'+fmtT(r.t)+'</td></tr>').join('')+'</table></div>';
  return h}
async function lbFetch(path,opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{const r=await fetch(LB_URL.replace(/\/$/,'')+'/'+LB_PATH+path,Object.assign({signal:c.signal},opt));if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}}
async function lbView(el,me){
  const loc=lbLoad();el.innerHTML=lbTables(lbMerge(loc,[]),me)+'<div class="note" style="margin-top:4px">'+(LB_URL?'Aggiornamento della classifica online…':'Classifica solo su questo dispositivo.')+'</div>';
  if(!LB_URL)return;
  let note='';
  try{
    for(const r of loc.filter(x=>!x.sent)){const c=lbClean(r);if(!c)continue;await lbFetch('.json',{method:'POST',body:JSON.stringify({id:c.id,n:c.n,k:c.k,p:c.p,t:c.t,c:c.c,d:c.d})});r.sent=1}
    lbSave(loc);
    const rem=await lbFetch('.json')||{};
    const all=lbMerge(Object.values(rem),loc);if(!el.isConnected)return;
    el.innerHTML=lbTables(all,me)+'<div class="note" style="margin-top:4px">Classifica online di tutte le classi.</div>';
  }catch(e){if(el.isConnected)el.innerHTML=lbTables(lbMerge(loc,[]),me)+'<div class="note" style="margin-top:4px">Classifica online non raggiungibile: vedi solo i risultati di questo dispositivo. I tuoi punti saranno inviati appena possibile.</div>'}
}
function gameAsk(){
  resetModState();S.learnPois=null;S.hl=null;S.marks=[];
  $('card').classList.remove('folded');$('bFold').textContent='▾';$('setup').hidden=true;$('bAct').hidden=true;$('quiz').hidden=false;$('hint').hidden=true;
  $('qNext').hidden=true;$('qNext').onclick=null;$('qEnd').hidden=false;$('qEnd').textContent='Esci';$('qFb').hidden=true;$('qAns').hidden=true;
  $('qProg').textContent='Sfida: tutti i cantoni';$('qScore').textContent='';
  $('qText').textContent='Come ti chiami?';
  const names=[...new Set(lbLoad().map(r=>r.n))].slice(-30);
  $('qOpts').innerHTML='<div style="display:flex;gap:8px"><input id="gName" list="gNames" maxlength="20" autocomplete="off" placeholder="Il tuo nome" value="" style="flex:1;min-width:0;min-height:48px;font:16px var(--font);padding:0 10px;border:1.5px solid var(--ink);border-radius:4px"><input id="gKl" list="gKls" maxlength="12" autocomplete="off" placeholder="Classe" value="'+esc(S.gKl||'')+'" style="width:80px;min-height:48px;font:16px var(--font);padding:0 8px;border:1.5px solid var(--ink);border-radius:4px"><button class="btn pri" id="gGo" type="button" style="flex:none;width:110px">Inizia</button></div><datalist id="gNames">'+names.map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist><datalist id="gKls">'+[...new Set(lbLoad().map(r=>r.k).filter(Boolean))].map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist><div id="lbBox" style="margin-top:10px"></div>';
  const go=()=>{const v=$('gName').value.trim(),kl=$('gKl').value.trim();if(!v){$('gName').focus();return}if(!kl){$('gKl').focus();return}S.gName=v.slice(0,20);S.gKl=kl.slice(0,12);startQuiz()};lbView($('lbBox'));
  $('gGo').onclick=go;$('gName').onkeydown=e=>{if(e.key==='Enter')go()};
  setTimeout(()=>$('gName').focus(),50);draw();
}
function baseThumbs(){const T={sat:'ch.swisstopo.swissimage',grau:'ch.swisstopo.pixelkarte-grau',farbe:'ch.swisstopo.pixelkarte-farbe'};document.querySelectorAll('#chips .th[data-th]').forEach(e=>{const l=T[e.dataset.th];if(l&&!e.dataset.ok){e.dataset.ok=1;e.style.backgroundImage='url(https://wmts.geo.admin.ch/1.0.0/'+l+'/default/current/3857/9/266/180.jpeg)'}})}
function syncBase(){baseThumbs();document.querySelectorAll('#chips [data-b]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===SAT.layer));if($('qBase'))$('qBase').textContent=baseLbl()}
function baseLbl(){return 'Fondocarta: '+BASES.find(b=>b[0]===SAT.layer)[1]}
$('qBase').addEventListener('click',()=>{const i=BASES.findIndex(b=>b[0]===SAT.layer);SAT.layer=BASES[(i+1)%BASES.length][0];syncBase();satSchedule()});
function gameTimer(){clearInterval(_gT);const z=S.qz;const tick=()=>{if(!S.qz||S.qz!==z||z.over){clearInterval(_gT);return}$('qScore').textContent='Punti: '+z.pts+' · '+fmtT(gEl(z))};tick();_gT=setInterval(tick,500)}
function gameTap(m,z,q){
  const it=q.it,c=findCant(m[0],m[1]),kk=c?DB.cant.indexOf(c)+1:0;
  if(kk&&kk!==it.k&&(z.green.some(g=>g.k===kk)||(z.missed||[]).some(g=>g.k===kk)))return;
  const fb=$('qFb');fb.hidden=false;
  if(kk===it.k){
    const pt=Math.max(1,3-z.tries);z.pts+=pt;z.score++;z.green.push({k:it.k,col:pt===3?'rgba(47,125,50,.5)':pt===2?'rgba(140,170,40,.5)':'rgba(224,162,27,.5)'});
    z.answered=true;gPause(z);fb.className='fb ok';fb.textContent='Giusto! +'+pt+(pt===1?' punto':' punti');S.marks=[];S.hl=null;
    $('qNext').hidden=true;draw();
    setTimeout(()=>{if(S.qz!==z||z.over)return;z.i++;if(z.i>=z.qs.length)showResult();else showQ()},350);return;
  }
  z.tries++;
  if(z.tries>=3){
    z.answered=true;gPause(z);z.wrong.push(q);fb.className='fb no';fb.textContent='Tentativi finiti. Il cantone '+it.name+' è in verde.';
    fb.textContent='Era qui: il cantone '+it.name+' (in arancione).';z.missed=z.missed||[];z.missed.push({k:it.k,col:'rgba(255,150,0,.6)'});
    S.hl={k:it.k,col:'rgba(255,150,0,.75)',line:'#FF9600'};S.marks=[];$('qNext').hidden=true;draw();
    setTimeout(()=>{if(S.qz!==z||z.over)return;z.i++;if(z.i>=z.qs.length)showResult();else showQ()},2600);return;
  }
  fb.className='fb no';fb.textContent=(kk?'No: quello è il cantone '+cantName(kk)+'.':'No: hai toccato fuori dai cantoni.')+' Riprova ('+(3-z.tries)+(3-z.tries===1?' tentativo rimasto':' tentativi rimasti')+').';
  S.hl=kk?{k:kk,col:'rgba(213,43,30,.3)',line:'#D52B1E'}:null;S.marks=[];draw();
}
function opts4(q){
  const it=q.it;let pool;
  if(q.mode==='capoluogo')pool=DB.K.map((a,k)=>k&&k!==it.k?capOf(k).n:null).filter(Boolean);
  else pool=itemsFor().filter(o=>o.t===it.t&&o.name!==it.name).map(o=>o.name);
  if(pool.length<3)pool=pool.concat((DB.poiAll||DB.poi).filter(p=>p.t===it.t&&p.n!==it.name&&!p.m).map(p=>p.n));
  const correct=q.mode==='capoluogo'?capOf(it.k).n:it.name;
  return shuffle([correct].concat(shuffle([...new Set(pool)]).slice(0,3)));
}
function qTarget(it){
  S.hl=null;S.marks=[];
  return it;
}
function showQ(){
  const z=S.qz,q=z.qs[z.i];z.answered=false;S.hl=null;S.marks=[];S.pinM=null;
  $('qProg').textContent='Domanda '+(z.i+1)+' di '+z.qs.length;$('qScore').textContent='Giuste: '+z.score;
  $('qFb').hidden=true;$('qNote').hidden=true;$('qNext').hidden=true;$('qOpts').innerHTML='';$('qAns').hidden=true;
  const it=q.it,tw=typeWord(it.t);
  if(it.t==='r'){regShowQ(q);draw();return}
  if(it.t==='t'){tiShowQ(q);draw();return}
  if(S.mod==='fiumi'){fiShowQ(q);if(S.ans==='scrivi'&&q.mode==='nomina'){$('qOpts').innerHTML='';answerUI(q)}draw();return}
  if(q.mode==='piu'||q.mode==='stima'){showPopQ(q);draw();return}
  if(q.mode==='gioco'){z.tries=0;gResume(z);$('qText').textContent='Tocca sulla carta: dov\'è il cantone '+it.name+'?';$('qProg').textContent='Cantone '+(z.i+1)+' di '+z.qs.length;$('qScore').textContent='Punti: '+z.pts+' · '+fmtT(gEl(z));draw();return}
  if(q.mode==='localizza'){
    const art=it.t==='k'?'il canton ':'';
    $('qText').textContent='Tocca sulla carta: dov\'è '+(it.t==='k'?'il cantone '+it.name:it.t==='l'?it.name:it.t==='v'||it.t==='p'||it.t==='c'?it.name:it.name)+'?';
  }else if(q.mode==='nomina'){
    $('qText').textContent='Come si chiama '+(it.t==='k'?'questo cantone?':it.t==='l'?'questo lago?':it.t==='v'?'questa vetta?':it.t==='p'?'questo passo?':'questa città?');
    if(it.t==='k')S.hl={k:it.k,col:'rgba(224,162,27,.55)',line:'#E0A21B'};
    else if(it.t==='l')S.hl={li:it.li,col:'rgba(224,162,27,.65)',line:'#E0A21B'};
    else S.marks=[{x:it.x,y:it.y,col:'#E0A21B',dot:1}];
    answerUI(q);
  }else if(q.mode==='capoluogo'){
    $('qText').textContent='Qual è il capoluogo del cantone '+it.name+'?';
    S.hl={k:it.k,col:'rgba(224,162,27,.45)',line:'#E0A21B'};answerUI(q);
  }
  draw();
}
function answerUI(q){
  if(S.ans==='scrivi'){$('qAns').hidden=false;$('qIn').value='';$('qIn').disabled=false;$('qCheck').disabled=false;setTimeout(()=>$('qIn').focus(),50)}
  else{const o=opts4(q);const cor=q.mode==='capoluogo'?capOf(q.it.k).n:q.it.name;
    $('qOpts').innerHTML=o.map(t=>`<button class="opt" type="button" data-v="${t.replace(/"/g,'&quot;')}">${t}</button>`).join('');q.cor=cor}
}
$('qOpts').addEventListener('click',e=>{const b=e.target.closest('.opt');const z=S.qz;if(!b||!z||z.answered)return;
  if(z.qs[z.i].mode==='piu'||z.qs[z.i].mode==='stima'){popAnswer(b,z.qs[z.i]);return}
  const q=z.qs[z.i],cor=(S.mod==='fiumi'&&q.cor!=null)?q.cor:q.mode==='capoluogo'?capOf(q.it.k).n:q.it.name,ok=b.dataset.v===cor;
  [...$('qOpts').children].forEach(x=>{x.disabled=true;if(x.dataset.v===cor)x.classList.add('ok');else if(x===b)x.classList.add('no')});
  finishQ(ok,(ok?'Giusto!':'No. La risposta giusta è: '+cor+'.')+(q.mode==='foto'?' '+DB.ph[q.it.ph].t:'')+(S.mod==='fiumi'?fiEx(q):''));
});
function checkText(){
  const z=S.qz;if(!z||z.answered)return;const q=z.qs[z.i],v=$('qIn').value;if(!norm(v))return;
  let target=q.it;let al;
  if(q.mode==='capoluogo'){const cp=capOf(q.it.k);al=aliasesOf({t:'c',name:cp.n})}else al=aliasesOf(q.it);
  const ok=al.has(norm(v))||al.has(core(v));
  const cor=q.mode==='capoluogo'?capOf(q.it.k).n:q.it.name;
  $('qIn').disabled=true;$('qCheck').disabled=true;
  finishQ(ok,(ok?'Giusto!':'Non è quella. La risposta giusta è: '+cor+'.')+(q.mode==='foto'?' '+DB.ph[q.it.ph].t:'')+(S.mod==='fiumi'?fiEx(q):''));
}
$('qCheck').addEventListener('click',checkText);
$('qIn').addEventListener('keydown',e=>{if(e.key==='Enter')checkText()});
function finishQ(ok,msg,extra){
  const z=S.qz,q=z.qs[z.i];z.answered=true;if(ok)z.score++;else z.wrong.push(q);
  const fb=$('qFb');fb.hidden=false;fb.className='fb '+(ok?'ok':'no');fb.textContent=msg;
  $('qScore').textContent='Giuste: '+z.score;
  const it=q.it;
  /* mostra la soluzione sulla carta */
  if(q.mode!=='localizza'||true){
    const col='#2F7D32';
    if(it.t==='k')S.hl={k:it.k,col:'rgba(47,125,50,.45)',line:'#2F7D32'};
    else if(it.t==='l')S.hl={li:it.li,col:'rgba(47,125,50,.5)',line:'#2F7D32'};
    else if(it.t==='r')S.hl={rg:it.r,col:'rgba(47,125,50,.4)',line:'#2F7D32'};
    else if(it.t==='t')S.hl={tr:tiOf(it).rings,col:'rgba(47,125,50,.45)',line:'#2F7D32'};
    else if(it.t==='f'){S.hl={fi:it.f,col:'',line:'#2F7D32'};S.marks=(extra||[]).slice()}
    else if(it.t==='q'){S.hl=null;S.marks=[]}
    else S.marks=[{x:it.x,y:it.y,col,label:it.name.replace(/\s*\(.*\)/,'')}].concat(extra||[]);
    if(it.t==='k'||it.t==='l'||it.t==='r'||it.t==='t')S.marks=(extra||[]).slice();
  }
  $('qNext').hidden=false;$('qNext').textContent=z.i+1>=z.qs.length?'Vedi il risultato':'Avanti';
  draw();
}
function quizTap(m){
  const z=S.qz;if(z.answered)return;const q=z.qs[z.i];if(q.mode==='gioco'){gameTap(m,z,q);return}if(q.mode!=='localizza'){return}
  const it=q.it;let ok=false,msg='';
  const tap={x:m[0],y:m[1],col:'#D52B1E',dot:1,r:10};
  if(S.mod==='fiumi'&&(it.t==='f'||it.t==='w'||it.t==='d')){fiTapQ(q,m,tap);return}
  if(it.t==='t'){tiTapQ(q,m,tap);return}
  if(it.t==='r'){let j=findReg(m[0],m[1]);ok=j===it.r;if(!ok&&it.name==='Pianura padana'&&lakeHit(DB.reg[it.r],m[0],m[1],60)){ok=true;j=it.r}msg=ok?'Giusto! Quella è la regione: '+it.name+'.':(j>=0?'No: quella è la regione '+DB.reg[j].n+'. Quella cercata è in verde.':'No: hai toccato fuori dalla Svizzera. La regione cercata è in verde.');S.marks=[];finishQ(ok,msg,ok?[]:[tap]);return}
  if(it.t==='k'){
    const c=findCant(m[0],m[1]);const kk=c?DB.cant.indexOf(c)+1:0;ok=kk===it.k;
    msg=ok?'Giusto! Hai toccato il cantone '+it.name+'.':(kk?'No: quello è il cantone '+cantName(kk)+'. Il cantone '+it.name+' è evidenziato in verde.':'No: hai toccato fuori dai cantoni. Il cantone '+it.name+' è in verde.');
    S.marks=[];finishQ(ok,msg,ok?[]:[tap]);return;
  }
  if(it.t==='l'){
    ok=lakeHit(it.lake,m[0],m[1],36);
    const other=ok?null:DB.lake.find(l=>lakeHit(l,m[0],m[1],4));
    msg=ok?'Giusto! Quello è il '+it.name.replace(/\s*\(.*\)/,'')+'.':(other?'No: quello è il '+other.n+'. Il lago cercato è in verde.':'No: lì non c\'è un lago. Il lago cercato è in verde.');
    finishQ(ok,msg,ok?[]:[tap]);return;
  }
  const d=Math.hypot(it.x-m[0],it.y-m[1]),km=d*KM;
  if(it.t==='c'){const cc=findCom(it.x,it.y),tc=findCom(m[0],m[1]);ok=d<=72||(cc&&tc&&cc===tc)}
  else ok=d<=85;
  const kmS=km<10?km.toFixed(1).replace('.',','):Math.round(km);
  msg=ok?'Giusto! Sei a '+kmS+' km dal punto esatto.':'No: sei a '+kmS+' km dal punto giusto, segnato in verde.';
  finishQ(ok,msg,ok?[tap]:[tap]);
}
$('qNext').addEventListener('click',()=>{const z=S.qz;if(!z||z.over)return;z.i++;if(z.i>=z.qs.length)showResult();else showQ()});
$('qEnd').addEventListener('click',()=>{resetModState();renderSetup();draw()});
function showResult(){
  const z=S.qz;z.over=true;syncChips();S.hl=null;S.marks=[];S.pinM=null;
  $('qProg').textContent='Finito';$('qScore').textContent='';$('qOpts').innerHTML='';$('qAns').hidden=true;
  const pct=Math.round(100*z.score/z.qs.length);
  if(z.game){const mx=z.qs.length*3;z.tEnd=z.pauseAt||Date.now();$('qText').innerHTML='<div class="res"><b>'+z.pts+' punti su '+mx+'</b>'+z.score+' cantoni trovati su '+z.qs.length+' · tempo '+fmtT(gEl(z))+'<br>'+(z.pts>=mx*.85?'Ottimo, conosci la Svizzera!':z.pts>=mx*.6?'Buon lavoro, si può ancora migliorare.':'Riprova: con un po\' di allenamento va meglio.')+(z.wrong.length?'<br>Da ripassare:<ul>'+z.wrong.map(q=>'<li>'+q.it.name+'</li>').join('')+'</ul>':'')+'</div>';$('qScore').textContent='';$('qFb').hidden=true;$('qNext').hidden=false;const id=Date.now()+'-'+Math.random().toString(36).slice(2,7);const all=lbLoad();all.push({id,n:z.name||'?',k:z.kl||'',p:z.pts,t:gEl(z),c:z.score,d:new Date().toISOString().slice(0,10)});lbSave(all);
    $('qText').insertAdjacentHTML('beforeend','<div style="margin-top:8px"><b>'+esc(z.name||'')+' ('+esc(z.kl||'')+')</b><div id="lbBox"></div>'+(LB_URL?'':'<button class="btn" id="gReset" type="button" style="margin-top:8px;min-height:36px;font-size:13px">Azzera classifica</button>')+'</div>');
    lbView($('lbBox'),id);
    if($('gReset'))$('gReset').onclick=()=>{if(confirm('Cancellare tutta la classifica di questo dispositivo?')){lbSave([]);$('lbBox').innerHTML='';$('gReset').remove()}};
    $('qNext').textContent='Prossimo allievo';$('qNext').onclick=()=>{$('qNext').onclick=null;gameAsk()};$('qEnd').textContent='Chiudi';draw();return}
  $('qText').innerHTML='<div class="res"><b>'+z.score+' su '+z.qs.length+'</b>'+(pct>=80?'Molto bene!':pct>=50?'Buon lavoro, si può ancora migliorare.':'Riprova: con un po\' di allenamento va meglio.')+(z.wrong.length?'<ul>'+z.wrong.map(q=>'<li>'+(q.mode==='capoluogo'?q.it.name+' → '+capOf(q.it.k).n:q.it.name)+'</li>').join('')+'</ul>':'')+'</div>';
  $('qFb').hidden=true;$('qNext').hidden=false;$('qNext').textContent=z.wrong.length?'Ripassa gli sbagliati':'Nuovo quiz';
  $('qNext').onclick=()=>{$('qNext').onclick=null;if(z.wrong.length)startQuiz(z.wrong.map(q=>({...q})));else{resetModState();renderSetup();draw()}};
  $('qEnd').textContent='Chiudi';draw();
}



/* ================= MODULO POPOLAZIONE ================= */
const fmtN=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"'");
const compact=n=>n>=1e6?(n/1e6).toFixed(2).replace('.',',')+' Mio':Math.round(n/1000)+' mila';
const TOTPOP=DB.com.reduce((a,c)=>a+c.h,0);
const BR={c:[50000,100000,200000,400000,800000],d:[20000,50000,100000,200000,400000],dd:[50,100,250,500,1000]};
const cKm2=c=>{if(c.km2)return c.km2;let a=0;for(const r of c.r){let s=0;const n=r.length/2;for(let j=0;j<n;j++){const j2=(j+1)%n;s+=r[2*j]*r[2*j2+1]-r[2*j2]*r[2*j+1]}a+=s/2}return c.km2=Math.abs(a)*KM*KM};
const cDen=c=>c.h/cKm2(c);
const fmtD=v=>v<10?v.toFixed(1).replace('.',','):fmtN(v);
const PCOL=['#FFF1C9','#FDD582','#F6AC47','#E4772C','#BB3B20','#7B1810'];
function klass(v,br){let i=0;while(i<br.length&&v>=br[i])i++;return i}
function bandLabel(i,br){if(i===0)return 'meno di '+fmtN(br[0]);if(i===br.length)return 'oltre '+fmtN(br[br.length-1]);return fmtN(br[i-1])+' – '+fmtN(br[i])}
function legendHTML(lv){const br=BR[lv];if(lv==='dd')return '<div class="lbl" style="margin-top:6px">Abitanti per km²</div><div class="legend">'+PCOL.map((c,i)=>'<div><i style="background:'+c+'"></i>'+bandLabel(i,br)+'</div>').join('')+'</div><div class="note" style="margin-top:6px">Densità = abitanti (UST, residenti permanenti, anno '+DB.pop.y+') divisi per la superficie totale del cantone, laghi compresi (calcolata dai confini swisstopo). Confini 2026: Moutier nel Giura.</div>';return '<div class="lbl" style="margin-top:6px">Abitanti</div><div class="legend">'+PCOL.map((c,i)=>'<div><i style="background:'+c+'"></i>'+bandLabel(i,br)+'</div>').join('')+'</div><div class="note" style="margin-top:6px">Fonte: UST, popolazione residente permanente, anno '+DB.pop.y+'. Confini comunali 2026 (Moutier conteggiato nel Giura).</div>'}
function popFill(ctx,H,W,Hh,k){
  const lv=S.popMap||'c',dn=lv==='c'&&S.popMet==='d';const list=lv==='c'?DB.cant:DB.dist,br=dn?BR.dd:BR[lv];
  const kdi=(lv==='d'&&S.map&&S.map.kd)?DB.K.indexOf(S.map.kd):-1;
  for(const o of list){if(!o.h)continue;if(kdi>0&&o.k!==kdi)continue;if(o.b&&!visible(o.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,o.r,H);ctx.fillStyle=PCOL[klass(dn?cDen(o):o.h,br)]+'99';ctx.fill('evenodd')}
}
function popLabels(ctx,H,W,Hh,k){
  if(!eff().pop||(S.popMap||'c')!=='c')return;const items=[];
  for(let kk=1;kk<=26;kk++){const cp=capOf(kk);if(!cp)continue;const q=proj(H,cp.x,cp.y);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;const cc=DB.cant[kk-1],dn=S.popMet==='d';items.push({q,t:DB.K[kk]+' '+(dn?fmtD(cDen(cc)):compact(cc.h)),h:dn?cDen(cc):(cc.h||0)})}
  items.sort((a,b)=>b.h-a.h);const placed=[];ctx.font=`700 ${10*k}px Signika,sans-serif`;
  for(const it of items){const tw=ctx.measureText(it.t).width,r=[it.q[0]-tw/2-2*k,it.q[1]-7*k,it.q[0]+tw/2+2*k,it.q[1]+7*k];if(placed.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))continue;placed.push(r);drawTag(ctx,it.q[0],it.q[1],it.t,k*.87,'#fff')}
}
const rankOf=(arr,v)=>1+arr.filter(x=>x>v).length;
function popInfo(m){
  $('learn').hidden=false;$('hint').hidden=true;S.hl=null;S.marks=[];S.pinM=m;
  if(S.popMap==='d'){
    const j=findDist(m[0],m[1]);
    if(j<0||!DB.dist[j].h){$('lName').textContent='Nessun distretto qui';$('lSub').textContent='';$('lNote').textContent='';return}
    const o=DB.dist[j];S.hl={di:j,col:'rgba(29,31,30,.18)',line:'#1D1F1E'};
    $('lName').textContent=(o.n||'Distretto')+' ('+DB.K[o.k]+')';$('lSub').textContent=fmtN(o.h)+' abitanti';
    $('lNote').textContent=(100*o.h/TOTPOP).toFixed(1).replace('.',',')+'% della popolazione svizzera. Fascia: '+bandLabel(klass(o.h,BR.d),BR.d)+'.';
  }else{
    const c=findCant(m[0],m[1]);
    if(!c){$('lName').textContent='Fuori dai cantoni';$('lSub').textContent='';$('lNote').textContent='';return}
    const k=DB.cant.indexOf(c)+1,hs=DB.cant.map(x=>x.h);S.hl={k,col:'rgba(29,31,30,.18)',line:'#1D1F1E'};
    const dens=DB.cant.map(cDen);$('lName').textContent=cantName(k);
    if(S.popMet==='d'){$('lSub').textContent=fmtD(cDen(c))+' abitanti per km²';$('lNote').textContent=fmtN(c.h)+' abitanti su '+fmtN(cKm2(c))+' km² · '+rankOf(dens,cDen(c))+'° posto su 26 per densità (media svizzera: '+fmtD(TOTPOP/DB.cant.reduce((a,x)=>a+cKm2(x),0))+' ab./km²).'}
    else{$('lSub').textContent=fmtN(c.h)+' abitanti';$('lNote').textContent=(100*c.h/TOTPOP).toFixed(1).replace('.',',')+'% della popolazione svizzera · '+rankOf(hs,c.h)+'° posto su 26 · densità '+fmtD(cDen(c))+' ab./km² (superficie '+fmtN(cKm2(c))+' km²).'}
  }
  draw();
}
function popStart(mode){
  resetModState();S.mode=mode;S.learnPois=null;
  if(mode==='mappa_c'||mode==='mappa_d'||mode==='dens_c'){
    S.popMap=mode==='mappa_d'?'d':'c';S.popMet=mode==='dens_c'?'d':'h';applyLayers({dist:S.popMap==='d'?1:0,cant:1,com:0,pop:1});$('learn').hidden=false;$('rankBox').hidden=true;$('lBack').hidden=false;
    $('lName').textContent=S.popMet==='d'?'Densità di popolazione dei cantoni':S.popMap==='c'?'Popolazione dei cantoni':'Popolazione dei distretti';$('lSub').textContent=S.popMet==='d'?'Più scuro = più abitanti per km²':'Più scuro = più abitanti';
    $('lNote').textContent=S.popMet==='d'?'Tocca un cantone per leggere densità, abitanti e superficie.':'Tocca la carta per leggere il numero di abitanti.';$('lLegend').innerHTML=legendHTML(S.popMet==='d'?'dd':S.popMap);
    $('hint').hidden=true;
  }else if(mode==='classifica'){
    $('learn').hidden=false;$('rankBox').hidden=false;$('lBack').hidden=false;$('lLegend').innerHTML='';S.rkLv=S.rkLv||'c';S.rkOrd=S.rkOrd||'top';
    $('lName').textContent='Classifica';$('lSub').textContent='Abitanti, anno '+DB.pop.y+' (UST); densità = abitanti per km² di superficie totale';$('lNote').textContent='Tocca una riga per vederla sulla carta.';
    renderRank();
  }else{askLen(startQuiz);return}
  renderSetup();$('setup').hidden=true;draw();
}
$('lBack').addEventListener('click',()=>{$('lBack').hidden=true;resetModState();renderSetup();draw()});
function rankItems(){
  let arr;
  const dn=S.rkLv==='c'&&S.rkMet==='d';
  if(S.rkLv==='c')arr=DB.cant.map((c,i)=>({n:cantName(i+1),h:dn?cDen(c):c.h,k:i+1,dn}));
  else if(S.rkLv==='d')arr=DB.dist.map((o,j)=>({n:(o.n||'Distretto')+' ('+DB.K[o.k]+')',h:o.h,di:j})).filter(o=>o.h>0);
  else arr=DB.com.filter(c=>c.h>0).map(c=>({n:c.n,h:c.h,com:c}));
  arr.sort((a,b)=>S.rkOrd==='top'?b.h-a.h:a.h-b.h);return arr.slice(0,10);
}
function renderRank(){
  $('rkLv').innerHTML=chipHTML([['c','Cantoni'],['d','Distretti'],['m','Comuni']],v=>S.rkLv===v,'rklv');
  $('rkOrd').innerHTML=chipHTML([['top','Più abitanti'],['bot','Meno abitanti']],v=>S.rkOrd===v,'rkord');
  if(S.rkLv!=='c')S.rkMet='h';$('rkMet').innerHTML=S.rkLv==='c'?chipHTML([['h','Abitanti'],['d','Densità (ab./km²)']],v=>(S.rkMet||'h')===v,'rkmet'):'';
  S.rkItems=rankItems();
  $('rkList').innerHTML=S.rkItems.map((o,i)=>'<button class="rk" type="button" data-i="'+i+'" aria-pressed="false"><span>'+(i+1)+'</span><b>'+o.n.replace(/</g,'&lt;')+'</b><i>'+(o.dn?fmtD(o.h):fmtN(o.h))+'</i></button>').join('');
  S.hl=null;S.marks=[];
}
$('rankBox').addEventListener('click',e=>{
  const c=e.target.closest('.chip');
  if(c){if(c.dataset.rklv)S.rkLv=c.dataset.rklv;if(c.dataset.rkord)S.rkOrd=c.dataset.rkord;if(c.dataset.rkmet)S.rkMet=c.dataset.rkmet;renderRank();draw();return}
  const b=e.target.closest('.rk');if(!b)return;const o=S.rkItems[+b.dataset.i];
  [...$('rkList').children].forEach(x=>x.setAttribute('aria-pressed',x===b));
  S.hl=null;S.marks=[];
  if(o.k)S.hl={k:o.k,col:'rgba(213,43,30,.35)',line:'#D52B1E'};
  else if(o.di!=null)S.hl={di:o.di,col:'rgba(213,43,30,.35)',line:'#D52B1E'};
  else S.marks=[{x:o.com.c[0],y:o.com.c[1],col:'#E0A21B',r:16,label:o.n}];
  draw();
});
/* quiz di popolazione */
function popQuestions(){
  const n0=qN();const ks=shuffle([...Array(26).keys()].map(i=>i+1));const out=[];
  if(S.mode==='piu'){
    const want=n0||13,used=new Set();let guard=0;
    while(out.length<want&&guard++<400){const a=1+Math.floor(Math.random()*26),b=1+Math.floor(Math.random()*26);if(a===b)continue;const key=Math.min(a,b)+'-'+Math.max(a,b);if(used.has(key))continue;
      const ha=DB.cant[a-1].h,hb=DB.cant[b-1].h;if(Math.max(ha,hb)/Math.min(ha,hb)<1.25)continue;used.add(key);
      out.push({mode:'piu',a,b,it:{t:'k',k:a,name:cantName(a)+' – '+cantName(b)}})}
  }else{
    const pool=n0?ks.slice(0,n0):ks;pool.forEach(k=>out.push({mode:'stima',it:{t:'k',k,name:cantName(k)}}));
  }
  return out;
}
function showPopQ(q){
  const a=q.a;S.hl=null;S.hl2=null;S.marks=[];
  if(q.mode==='piu'){
    $('qText').textContent='Quale cantone ha più abitanti?';
    S.hl={k:q.a,col:'rgba(224,162,27,.55)',line:'#E0A21B'};S.hl2={k:q.b,col:'rgba(10,127,194,.45)',line:'#0A7FC2'};
    const items=[[q.a,'#E0A21B'],[q.b,'#0A7FC2']];
    $('qOpts').innerHTML=items.map(([k,c])=>'<button class="opt" type="button" data-v="'+k+'" style="border-left:12px solid '+c+'">'+cantName(k)+'</button>').join('');
  }else{
    const k=q.it.k,ci=klass(DB.cant[k-1].h,BR.c);q.ci=ci;
    $('qText').textContent='Quanti abitanti ha il cantone '+cantName(k)+'?';
    S.hl={k,col:'rgba(224,162,27,.5)',line:'#E0A21B'};
    const others=shuffle([0,1,2,3,4,5].filter(i=>i!==ci)).slice(0,3),all=[ci].concat(others).sort((x,y)=>x-y);
    $('qOpts').innerHTML=all.map(i=>'<button class="opt" type="button" data-v="'+i+'">'+bandLabel(i,BR.c)+'</button>').join('');
  }
}
function popAnswer(b,q){
  const z=S.qz;let ok,msg;
  [...$('qOpts').children].forEach(x=>x.disabled=true);
  if(q.mode==='piu'){
    const ha=DB.cant[q.a-1].h,hb=DB.cant[q.b-1].h,win=ha>hb?q.a:q.b,lose=win===q.a?q.b:q.a,pick=+b.dataset.v;ok=pick===win;
    [...$('qOpts').children].forEach(x=>{if(+x.dataset.v===win)x.classList.add('ok');else if(x===b)x.classList.add('no')});
    msg=(ok?'Giusto! ':'No. ')+cantName(win)+': '+fmtN(DB.cant[win-1].h)+' abitanti. '+cantName(lose)+': '+fmtN(DB.cant[lose-1].h)+'.';
    S.hl={k:win,col:'rgba(47,125,50,.5)',line:'#2F7D32'};S.hl2={k:lose,col:'rgba(213,43,30,.3)',line:'#D52B1E'};
  }else{
    const k=q.it.k,pick=+b.dataset.v;ok=pick===q.ci;
    [...$('qOpts').children].forEach(x=>{if(+x.dataset.v===q.ci)x.classList.add('ok');else if(x===b)x.classList.add('no')});
    msg=(ok?'Giusto! ':'No. ')+cantName(k)+' ha '+fmtN(DB.cant[k-1].h)+' abitanti (fascia: '+bandLabel(q.ci,BR.c)+').';
    S.hl={k,col:'rgba(47,125,50,.5)',line:'#2F7D32'};
  }
  z.answered=true;if(ok)z.score++;else z.wrong.push(q);
  const fb=$('qFb');fb.hidden=false;fb.className='fb '+(ok?'ok':'no');fb.textContent=msg;$('qScore').textContent='Giuste: '+z.score;
  $('qNext').hidden=false;$('qNext').textContent=z.i+1>=z.qs.length?'Vedi il risultato':'Avanti';draw();
}


/* ================= VISTA DOCENTE / ALLIEVO ================= */

/* ---------- modulo Competenze ---------- */
const GR=[['Regione lemanica','VD VS GE','#2C7FB8'],['Espace Mittelland','BE FR SO NE JU','#E0A21B'],['Svizzera nordoccidentale','BS BL AG','#7B5EA7'],['Zurigo','ZH','#D52B1E'],['Svizzera orientale','GL SH AR AI SG GR TG','#2F7D32'],['Svizzera centrale','LU UR SZ OW NW ZG','#E6732E'],['Ticino','TI','#1CA9A0']];
const SOPRA=['Leventina','Blenio','Riviera','Vallemaggia','Locarno','Bellinzona'],SOTTO=['Lugano','Mendrisio'];
const COMP=[
 ['Problematizzare','Formulare domande sul territorio',[['guida','Domanda guida','La domanda della lezione, scelta dal docente',1],['conf','Confronto Svizzera–Europa','Per la seconda media',0]]],
 ['Suddividere','Dividere il territorio in parti',[['gr','Grandi regioni','Le 7 grandi regioni statistiche',1],['ts','Sopra e Sottoceneri','Le due parti del Ticino',1],['rn','Regioni naturali','Alpi, Altopiano e Giura',1],['dist','Distretti','Mostra i distretti sulla carta',1],['com','Comuni','Mostra i comuni sulla carta',1]]],
 ['Organizzare','Mettere in ordine e in relazione',[['cant','Cantoni','Impara e allenati sui 26 cantoni',1],['pop','Popolazione dei cantoni','Mappa con colori in base agli abitanti',1],['eco','Economia','Settori e lavoro',0]]],
 ['Attribuire','Dare nomi e caratteristiche ai luoghi',[['idro','Laghi','Trova e riconosci i laghi',1],['rnf','Dalla foto alla regione','Alpi, Altopiano o Giura?',1],['trans','Passi alpini','Trova e riconosci i passi',1],['citta','Città e capoluoghi','Trova e riconosci le città',1],['cime','Vette','Trova e riconosci le vette',1]]],
 ['Contestualizzare','Collegare fatti e luoghi',[['popd','Popolazione dei distretti','Mappa con colori in base agli abitanti',1],['clima','Clima','Temperature e precipitazioni',0]]],
 ['Codificare','Rappresentare con segni e colori',[['schizzo','Schizzo sulla carta','Disegna sulla carta e salva l\'immagine',1],['tem','Carta tematica','Colori in base agli abitanti',1]]]
];
function compHome(){S.cmp={p:null};S.cmpFill=null;S.cmpL=null;S.mode='';$('cGuide').hidden=true;compRender();draw&&S.H&&draw()}
function compAllowed(id){
  const mods={rn:'regioni',rnf:'regioni',cant:'cantoni',idro:'luoghi',trans:'luoghi',citta:'luoghi',cime:'luoghi',pop:'popolazione',popd:'popolazione',tem:'popolazione'};
  if(mods[id]&&!T.mods[mods[id]])return false;
  if(S.map&&S.map.compOff&&S.map.compOff.includes(id))return false;
  if((id==='dist'||id==='com')&&(!T.mods.esplora||!T.lay[id]))return false;
  return true;
}
function compRender(){
  const c=S.cmp||(S.cmp={p:null});
  $('cProcs').hidden=$('cLbl').hidden=c.p!==null;$('cLayers').hidden=c.p===null;
  $('cProcs').innerHTML=COMP.map((p,i)=>`<button class="tile" type="button" data-p="${i}"><b>${i+1}. ${p[0]}</b><span>${p[1]}</span></button>`).join('');
  if(c.p!==null){const p=COMP[c.p];$('cPName').textContent=p[0];$('cPQ').textContent=p[1];
    $('cLList').innerHTML=p[2].map(([id,t,d,ok])=>{const al=ok&&compAllowed(id);return `<button class="tile" type="button" data-id="${id}" ${al?'':'disabled'}><b>${t}</b><span>${d}</span>${ok?(al?'':'<span class="st">Non attivo</span>'):'<span class="st">In programma</span>'}</button>`}).join('')}
}
function compTabTo(m){const b=[...$('mods').children].find(x=>x.dataset.m===m);if(b)b.click()}
function compLaunch(id){
  endSketch();
  if(id==='guida'){S.cmpFill=null;$('cGuide').hidden=false;$('cGuide').textContent=T.q||'Il docente non ha ancora scritto una domanda guida. Guarda la carta: che cosa ti colpisce? Che domanda ti viene in mente?';return}
  $('cGuide').hidden=true;
  if(id==='gr'||id==='ts'){S.cmpFill=id;S.cmpL={com:0,dist:id==='ts'?1:0,cant:1,nomi:0};applyLayers({com:0,dist:id==='ts'?1:0,cant:1,nomi:0,ncant:0,ncity:0,naz:0});S.hl=null;S.marks=[];S.pinM=null;compInfo(id==='gr'?'Grandi regioni':'Sopra e Sottoceneri',id==='gr'?'Tocca una regione sulla carta.':'Tocca il Ticino: Sopraceneri o Sottoceneri?',true);draw();return}
  if(id==='dist'||id==='com'){compTabTo('esplora');for(const l in S.layers)S.layers[l]=(l===id||l==='cant')?1:0;if(!T.lay.cant)S.layers.cant=0;syncChips();draw();return}
  if(id==='cant'){compTabTo('cantoni');return}
  if(id==='rn'){compTabTo('regioni');return}
  if(id==='rnf'){compTabTo('regioni');S.mode='foto';S.qLen=null;startQuiz();return}
  if(id==='pop'||id==='tem'){compTabTo('popolazione');popStart('mappa_c');return}
  if(id==='popd'){compTabTo('popolazione');popStart('mappa_d');return}
  const cat={idro:'l',trans:'p',citta:'c',cime:'v'}[id];
  if(cat){compTabTo('luoghi');for(const k in S.cats)S.cats[k]=k===cat?1:0;S.mode='impara';lugLayers();renderSetup();$('hint').hidden=false;$('hint').textContent='Tocca un punto segnato sulla carta.';return}
  if(id==='schizzo'){startSketch();return}
}
function compInfo(t,sub,leg){
  $('cGuide').hidden=false;$('cGuide').innerHTML='<b>'+t+'</b><div class="note" style="font-weight:400" id="cNote">'+sub+'</div>'+(leg?compLegend():'');
}
function compLegend(){
  if(S.cmpFill==='gr')return '<div style="margin-top:6px;font-weight:400">'+GR.map(g=>`<div><i class="sw" style="background:${g[2]}"></i>${g[0]}</div>`).join('')+'</div>';
  return '<div style="margin-top:6px;font-weight:400"><div><i class="sw" style="background:#2C7FB8"></i>Sopraceneri</div><div><i class="sw" style="background:#E6732E"></i>Sottoceneri</div></div>';
}
function grOf(sig){return GR.find(g=>g[1].split(' ').includes(sig))}
function compFill(ctx,H,W,Hh,k){
  if(!S.cmpFill)return;
  if(S.cmpFill==='gr'){
    for(let kk=1;kk<=26;kk++){const g=grOf(DB.K[kk]);if(!g)continue;const o=DB.cant[kk-1];if(o.b&&!visible(o.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,o.r,H);ctx.fillStyle=g[2]+'99';ctx.fill('evenodd')}
  }else{
    const ti=DB.K.indexOf('TI');
    for(const o of DB.dist){if(o.k!==ti)continue;if(o.b&&!visible(o.b,H,W,Hh))continue;const col=SOPRA.includes(o.n)?'#2C7FB8':SOTTO.includes(o.n)?'#E6732E':null;if(!col)continue;ctx.beginPath();polyPath(ctx,o.r,H);ctx.fillStyle=col+'99';ctx.fill('evenodd')}
  }
}
function compTap(m){
  S.pinM=m;
  if(S.cmpFill==='gr'){const c=findCant(m[0],m[1]);if(!c){compInfo('Grandi regioni','Tocca un punto dentro la Svizzera.',true)}else{const kk=DB.cant.indexOf(c)+1,g=grOf(DB.K[kk]);compInfo(g?g[0]:'—','Cantone '+cantName(kk)+' · la regione comprende: '+(g?g[1].split(' ').map(x=>KN[x]||x).join(', '):'—'),true)}}
  else if(S.cmpFill==='ts'){const j=findDist(m[0],m[1]);const o=j>=0?DB.dist[j]:null;
    if(!o||o.k!==DB.K.indexOf('TI'))compInfo('Sopra e Sottoceneri','Tocca una zona del Ticino.',true);
    else compInfo(SOPRA.includes(o.n)?'Sopraceneri':'Sottoceneri','Distretto di '+o.n,true)}
  draw();
}
$('cProcs').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b)return;S.cmp.p=+b.dataset.p;compRender()});
$('cBack').addEventListener('click',()=>{S.cmpFill=null;S.cmpL=null;$('cGuide').hidden=true;endSketch();compHome();if(S.H)draw()});
$('cLList').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b||b.disabled)return;compLaunch(b.dataset.id)});
$('tQ').addEventListener('input',()=>{if(S.teacher){T.q=$('tQ').value.slice(0,140);saveCfg();$('tLink').hidden=true}});
/* schizzo */
const SKCOL=['#D52B1E','#0A7FC2','#2F7D32','#1D1F1E','#E0A21B'];
S.strokes=[];S.skCol=SKCOL[0];S.skW=1;
function startSketch(){
  if(!S.H){return}
  S.sketch=true;S.cmpFill=null;S.pinM=null;$('comp').hidden=true;$('skTools').hidden=false;$('view').classList.add('sk');
  $('skCols').innerHTML=SKCOL.map(c=>`<button class="skc" type="button" data-c="${c}" style="background:${c}" aria-label="Colore" aria-pressed="${c===S.skCol}"></button>`).join(' ');
}
function endSketch(){if(!S.sketch)return;S.sketch=false;S.drawing=null;$('skTools').hidden=true;$('view').classList.remove('sk');if(S.mod==='competenze')compRender();renderSetup()}
function drawSketch(ctx,H,k){
  const all=S.drawing?S.strokes.concat([S.drawing]):S.strokes;
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const st of all){ctx.beginPath();let open=false;for(const p of st.pts){const q=proj(H,p[0],p[1]);if(!q){open=false;continue}if(!open){ctx.moveTo(q[0],q[1]);open=true}else ctx.lineTo(q[0],q[1])}
    if(st.pts.length===1){const q=proj(H,st.pts[0][0],st.pts[0][1]);if(q){ctx.beginPath();ctx.arc(q[0],q[1],st.w*2.5*k,0,7);ctx.fillStyle=st.c;ctx.fill()}continue}
    ctx.strokeStyle=st.c;ctx.lineWidth=st.w*4*k;ctx.stroke()}
}
function evMap(e){const cv=$('view'),r=cv.getBoundingClientRect();const sc=r.width/cv.width;const x=(e.clientX-r.left)/sc-S.mx,y=(e.clientY-r.top)/sc-S.my;return S.Hi?applyH(S.Hi,x,y):null}
$('view').addEventListener('pointerdown',e=>{if(!S.sketch||!S.H||PTR.size>1)return;const m=evMap(e);if(!m)return;e.preventDefault();try{$('view').setPointerCapture(e.pointerId)}catch(x){}S.drawing={c:S.skCol,w:S.skW,pts:[m]};draw()});
$('view').addEventListener('pointermove',e=>{if(!S.sketch||!S.drawing||PTR.size>1)return;const m=evMap(e);if(m){S.drawing.pts.push(m);draw()}});
const skUp=()=>{if(S.drawing){S.strokes.push(S.drawing);S.drawing=null;draw()}};
$('view').addEventListener('pointerup',skUp);$('view').addEventListener('pointercancel',skUp);
$('skCols').addEventListener('click',e=>{const b=e.target.closest('.skc');if(!b)return;S.skCol=b.dataset.c;[...$('skCols').children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===S.skCol))});
$('skW').addEventListener('click',()=>{S.skW=S.skW===1?2.5:1;$('skW').textContent=S.skW===1?'Spesso':'Sottile'});
$('skUndo').addEventListener('click',()=>{S.strokes.pop();draw()});
$('skClear').addEventListener('click',()=>{S.strokes=[];draw()});
$('skEnd').addEventListener('click',endSketch);
$('skSave').addEventListener('click',()=>{$('view').toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='schizzo-swiss-arena.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)},'image/png')});

/* ---------- modulo Regioni naturali ---------- */
const REGCOL=['#6B3E1D','#4C9A3B','#E3B912','#C9A06A','#4C9A3B'];
function regAlias(n){return n==='Altopiano'?['Altipiano']:n==='Pianura padana'?['Pianura Padana','Padana','Pianura']:n==='Prealpi'?['Prealpi','Pre-alpi','Pre alpi']:[]}
const REGINFO={Alpi:['Con le Prealpi, circa il 60% del territorio · cime oltre i 4000 m','Catena montagnosa che copre più della metà della Svizzera. Montagne imponenti con valli profonde, freddo in altitudine e ghiacciai (cima più alta: Punta Dufour, 4634 m). Il terreno ha reso difficile lo sviluppo di grandi città. Qui sono indicate le Alpi alte; i bordi più bassi sono le Prealpi.'],Prealpi:['Montagne più basse ai bordi delle Alpi · senza grandi ghiacciai','Fascia di rilievi tra l\'Altopiano e le Alpi alte (a nord) e il Sottoceneri (a sud delle Alpi). Cime di circa 1000-2500 m, versanti più dolci con boschi, prati e alpeggi, laghi alla base. Esempi: Pilatus, Säntis; in Ticino Monte Generoso, Monte Tamaro e Monte Lema.'],'Pianura padana':['Punta meridionale del Mendrisiotto · circa 230-400 m','Estremo lembo svizzero della grande Pianura padana, che continua in Lombardia. Terreno quasi pianeggiante e clima più mite, con molte case, industrie e strade (Chiasso, Stabio, Novazzano, Balerna). È la zona più bassa e più urbanizzata del Ticino, vicina alla frontiera.'],Altopiano:['Circa il 30% del territorio · tra 400 e 700 m','Fascia ricurva dal Lago Lemano al Lago di Costanza, con clima mite. È la regione più popolata: qui ci sono le città più importanti, le vie di comunicazione e le industrie. I ghiacciai hanno scavato le conche dei laghi.'],Giura:['Circa il 10% del territorio · cime tra 800 e 1700 m','Catena calcarea a pieghe parallele, un arco di 300 km a ovest e a nord dell\'Altopiano. Montagne più basse, dolci e ricoperte di vegetazione rispetto alle Alpi.']};
const REGART={Alpi:'le Alpi',Altopiano:"l'Altopiano",Giura:'il Giura',Prealpi:'le Prealpi','Pianura padana':'la Pianura padana'};
function regFill(ctx,H,W,Hh,k){for(let i=0;i<DB.reg.length;i++){const o=DB.reg[i];if(o.b&&!visible(o.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,o.r,H);ctx.fillStyle=REGCOL[i]+'73';ctx.fill('evenodd')}}
function regLegend(){return '<div style="margin-top:6px">'+DB.reg.map((r,i)=>`<div><i class="sw" style="background:${REGCOL[i]}"></i>${r.n}</div>`).join('')+'</div><div class="note" style="margin-top:6px">Confini schematici, tracciati sulla carta in modo semplificato: servono a orientarsi, non sono confini ufficiali.</div>'}
function regIntro(){
  S.hl=null;S.marks=[];S.pinM=null;$('learn').hidden=false;$('rankBox').hidden=true;$('lBack').hidden=true;
  $('lName').textContent='Le regioni naturali';$('lSub').textContent='Tocca una regione sulla carta per leggerne le caratteristiche.';$('lNote').textContent='';$('lLegend').innerHTML=regLegend();
}
function regTap(m){
  $('learn').hidden=false;$('hint').hidden=true;S.marks=[];S.pinM=m;
  const j=findReg(m[0],m[1]);
  if(j<0){S.hl=null;$('lName').textContent='Fuori dalla Svizzera';$('lSub').textContent='';$('lNote').textContent='Tocca un punto dentro la Svizzera.'}
  else{const n=DB.reg[j].n,inf=REGINFO[n];S.hl={rg:j,col:'rgba(255,255,255,.12)',line:'#1D1F1E'};$('lName').textContent=n;$('lSub').textContent=inf[0];$('lNote').textContent=inf[1]}
  $('lLegend').innerHTML=regLegend();draw();
}
function regQuestions(){
  if(S.mode==='foto'){let n=qN();
    let seen=[];try{seen=JSON.parse(lsGet('swissarena.phseen')||'[]')}catch(e){}
    const by={};DB.ph.forEach((p,i)=>{(by[p.r]=by[p.r]||[]).push(i)});
    if(Object.values(by).some(l=>l.every(i=>seen.includes(i))))seen=[];
    const lists=shuffle(Object.keys(by)).map(r=>{const l=shuffle(by[r]);return l.filter(i=>!seen.includes(i)).concat(l.filter(i=>seen.includes(i)))});
    const order=[];for(let k=0;lists.some(l=>k<l.length);k++)for(const l of lists)if(k<l.length)order.push(l[k]);
    let pool=order.map(i=>{const p=DB.ph[i];return{t:'r',r:p.r,name:DB.reg[p.r].n,ph:i,alias:regAlias(DB.reg[p.r].n)}});
    if(n&&n<pool.length)pool=pool.slice(0,n);
    pool=shuffle(pool);
    lsSet('swissarena.phseen',JSON.stringify(seen.concat(pool.map(q=>q.ph)).slice(-200)));
    return pool.map(it=>({it,mode:'foto',done:false}))}
  const all=itemsFor();let n=qN();let pool=shuffle(all).concat(shuffle(all));if(n&&n<pool.length)pool=pool.slice(0,n);
  return pool.map(it=>({it,mode:S.mode,done:false}));
}
function regShowQ(q){
  const it=q.it;
  if(q.mode==='localizza'){$('qText').textContent="Tocca sulla carta: dov'è "+REGART[it.name]+"?"}
  else if(q.mode==='nomina'){$('qText').textContent='Come si chiama questa regione naturale?';S.hl={rg:it.r,col:'rgba(224,162,27,.5)',line:'#E0A21B'};answerUI(q)}
  else{$('qText').innerHTML='<img alt="Fotografia di un paesaggio svizzero" src="'+DB.ph[it.ph].d+'" style="width:100%;max-height:min(21vh,240px);object-fit:cover;border-radius:4px;display:block;margin-bottom:6px">Da quale regione naturale viene questa foto?';answerUI(q)}
}


/* ================= MODULO TICINO: regioni e sotto-regioni ================= */
/*TI_GR_START*/const TI_GR={"reg":["Locarnese e Vallemaggia","Bellinzonese","Tre Valli","Luganese","Mendrisiotto"],"sub":[{"n":"Vallemaggia","r":0,"c":["Avegno Gordevio","Bosco/Gurin","Campo (Vallemaggia)","Cerentino","Cevio","Lavizzara","Linescio","Maggia"]},{"n":"Verzasca","r":0,"c":["Mergoscia","Lavertezzo","Verzasca"]},{"n":"Onsernone","r":0,"c":["Onsernone"]},{"n":"Melezza","r":0,"c":["Centovalli","Terre di Pedemonte"]},{"n":"Sponda destra","r":0,"c":["Ascona","Brione sopra Minusio","Brissago","Locarno","Losone","Minusio","Muralto","Orselina","Ronco sopra Ascona"]},{"n":"Gambarogno","r":0,"c":["Gambarogno"]},{"n":"Piano di Magadino","r":0,"c":["Cugnasco-Gerra","Gordola","Tenero-Contra"]},{"n":"Bellinzonese","r":1,"c":["Bellinzona","Arbedo-Castione","Lumino","Cadenazzo","Sant'Antonino"]},{"n":"Leventina","r":2,"c":["Airolo","Bedretto","Dalpe","Faido","Giornico","Personico","Pollegio","Quinto"]},{"n":"Blenio","r":2,"c":["Acquarossa","Blenio","Serravalle"]},{"n":"Riviera","r":2,"c":["Biasca","Riviera"]},{"n":"Lugano","r":3,"c":["Cadempino","Canobbio","Collina d'Oro","Comano","Cureglia","Grancia","Lamone","Lugano","Massagno","Melide","Morcote","Muzzano","Paradiso","Porza","Savosa","Sorengo","Vezia","Vico Morcote"]},{"n":"Malcantone","r":3,"c":["Alto Malcantone","Aranno","Cademario","Pura","Agno","Bioggio","Caslano","Magliaso","Neggio","Vernate","Tresa","Lema"]},{"n":"Valli di Lugano","r":3,"c":["Capriasca","Origlio","Ponte Capriasca","Bedano","Gravesano","Isone","Manno","Mezzovico-Vira","Monteceneri","Torricella-Taverne","C'za Cadenazzo/Monteceneri","C'za Capriasca/Lugano"]},{"n":"Mendrisio","r":4,"c":["Arogno","Bissone","Brusino Arsizio","Coldrerio","Mendrisio","Novazzano","Riva San Vitale","Stabio","Val Mara"]},{"n":"Valle di Muggio","r":4,"c":["Breggia","Castel San Pietro"]},{"n":"Chiasso","r":4,"c":["Balerna","Chiasso","Morbio Inferiore","Vacallo"]}]};/*TI_GR_END*/
/*TI_ZN_START*/const TI_ZN={"zone":[{"n":"Alta Blenio","r":2,"p":"M2323 1468L2317 1463L2317 1457L2312 1457L2308 1454L2305 1454L2297 1446L2288 1446L2282 1449L2275 1455L2270.5 1454L2268.2 1455L2266 1447.5L2268 1438.8L2264 1428L2260 1426L2259 1434L2253 1439L2240 1435L2229.8 1443.2L2228 1446L2229.8 1451.5L2237 1462L2235 1463L2236 1466L2228 1474L2221 1476L2217 1480L2211 1481L2209 1484L2200 1486L2187 1496L2179.2 1495L2177 1488L2158.2 1496L2146.5 1491.8L2144.5 1495.2L2144.5 1497L2146.8 1499.2L2146.8 1503L2145.5 1504.2L2145.5 1506L2144.5 1507.2L2144.5 1510L2143.5 1511.2L2142.5 1516L2140.5 1519L2141.5 1520.2L2141.5 1522L2138.8 1524.5L2137.2 1527.2L2138.2 1529.2L2138.2 1534L2136.5 1536.2L2144 1543.5L2147 1543.5L2150.5 1540L2153.5 1538.5L2159.5 1538.5L2162.5 1540L2164 1542.8L2165.8 1542.8L2167 1541.5L2171 1541.5L2172.8 1543.2L2175.5 1544.8L2178.5 1544.8L2182.8 1547.8L2183.8 1547.8L2186 1549.8L2187.8 1549.8L2189 1550.8L2190 1550.8L2193.2 1553.8L2197.2 1553.8L2201.8 1557.8L2206.8 1557.8L2210 1555.8L2213 1555.8L2214.2 1554.8L2222.5 1554.8L2223.2 1555.5L2223.2 1559.2L2224.2 1560.5L2224.2 1563.2L2228.2 1567.2L2233.2 1569.8L2240.2 1569.8L2241.5 1568.8L2243.5 1568.8L2245 1566.2L2248.8 1564L2250.2 1561.2L2251 1560.8L2254 1560.8L2256 1559.8L2259 1563.5L2259 1565.2L2257.8 1566.5L2257.8 1568.2L2256.8 1569.5L2256.8 1574.2L2254.8 1576.5L2254.8 1578.2L2253.8 1579.5L2253.8 1581.2L2254.2 1581.8L2259.2 1581.8L2260.5 1582.8L2262.2 1582.8L2265.8 1584.8L2267.5 1584.8L2268.8 1585.8L2270.8 1585.8L2274 1587.8L2281.2 1587.8L2282.5 1586.8L2284.5 1586.8L2285.8 1585.8L2289.5 1585.8L2291.2 1584.2L2292.2 1581.5L2295.2 1578.2L2306 1573.2L2307 1572.2L2308 1569.5L2310 1567.2L2315 1564.8L2322 1565L2323 1563L2320 1556L2315.2 1553.2L2311 1547L2311 1537.5L2309 1529L2306.8 1527.5L2306 1525.2L2310 1523L2310 1518.5L2308 1509.5L2311 1501.2L2310 1499L2313 1495L2313 1490.8L2315.2 1484.5L2318.2 1480.5L2319.8 1474.5L2324 1473Z","lp":[2259.2,1511.2]},{"n":"Media Blenio","r":2,"p":"M2202.8 1558L2203.2 1558.5L2203.2 1563.2L2202.2 1564.5L2202.2 1572.2L2201.2 1573.5L2201.2 1575.2L2205.5 1579.5L2206.5 1581.5L2205.5 1584.2L2203.2 1586.5L2203.2 1590.2L2204.2 1591.5L2204.2 1593.2L2207.5 1596.5L2207.5 1599.2L2209.5 1603.5L2209.5 1606.2L2211.8 1607.2L2213.2 1610L2223.8 1619.8L2225.2 1621.8L2225.2 1626.5L2231 1632L2231.5 1633.5L2233.5 1635.5L2235.8 1636.8L2235.8 1638.5L2238.8 1641.5L2240.2 1642L2244 1638.5L2248.5 1636.5L2250.2 1632.8L2255.2 1629L2259.2 1629L2261.5 1631L2263.5 1631L2266.8 1628L2269.8 1628L2274 1631L2277 1631L2279.2 1633L2283.2 1633L2286.5 1631.2L2288 1628.5L2288 1620.8L2290 1618.5L2293.8 1617L2296.5 1614.5L2296.5 1610.5L2294.2 1607.2L2294.2 1601.5L2292.2 1598.2L2292.2 1594.5L2293.2 1592.5L2291.2 1588.5L2290 1587.2L2290 1585.5L2289.5 1586L2285.8 1586L2284.5 1587L2282.5 1587L2281.2 1588L2274 1588L2270.8 1586L2268.8 1586L2267.5 1585L2265.8 1585L2264.5 1584L2263.5 1584L2262.2 1583L2260.5 1583L2259.2 1582L2254.2 1582L2253.5 1581.2L2253.5 1579.5L2254.5 1578.2L2254.5 1576.5L2256.5 1574.2L2256.5 1569.5L2257.5 1568.2L2257.5 1566.5L2258.8 1565.2L2258.8 1563.5L2256 1560L2254 1561L2251 1561L2250.2 1561.5L2249 1564L2245 1566.5L2243.5 1569L2241.5 1569L2240.2 1570L2233.2 1570L2228.2 1567.5L2224 1563.2L2224 1560.5L2223 1559.2L2223 1555.5L2222.5 1555L2214.2 1555L2213 1556L2210 1556L2206.8 1558Z","lp":[2245.0,1605.8]},{"n":"Bassa Blenio","r":2,"p":"M2315 1565L2310 1567.5L2306 1573.5L2295.2 1578.5L2293 1580.8L2291.5 1584.2L2290.2 1585.5L2290.2 1587.2L2291.5 1588.5L2293.5 1592.5L2292.5 1594.5L2292.5 1598.2L2294.5 1601.5L2294.5 1607.2L2296.8 1610.5L2296.8 1614.5L2293.8 1617.2L2290 1618.8L2288.2 1620.8L2288.2 1628.5L2286.2 1631.8L2283.5 1633L2284 1635.5L2296 1647L2331.5 1647L2339.8 1654.8L2339.8 1660.5L2338.5 1661.8L2339 1663L2340 1663L2342.2 1665L2346.5 1667L2351.5 1667L2352.8 1668L2354.8 1668L2356 1667L2358.5 1667.2L2358 1665.8L2359.8 1659.5L2364 1656L2360 1651L2360 1649L2366.8 1645.2L2368 1642.2L2358 1623L2358 1618.2L2357 1611.8L2360.2 1605.2L2362 1595L2355 1585L2354.8 1579.8L2346 1575L2338.2 1579L2333 1579L2327 1575L2329 1573L2328.2 1570.5L2321.8 1565Z","lp":[2327.0,1616.8]},{"n":"Riviera","r":2,"p":"M2255.2 1629.2L2252.5 1631.8L2250.5 1632.8L2248.5 1636.8L2244.8 1638.2L2241 1641.8L2239.5 1642.2L2240.5 1644.2L2246.2 1649.8L2247.2 1651.8L2247.2 1653.5L2249.5 1655.8L2249.5 1660.5L2252 1663L2252.5 1664.5L2255.5 1667.5L2261 1670.8L2261 1671.5L2263 1673.8L2263 1677.5L2266.2 1679.5L2268.8 1682L2271.8 1682L2273.5 1683.8L2273.5 1685.5L2271.5 1689.8L2271.5 1692.5L2270.5 1693.8L2270.5 1695.5L2267.8 1698L2265.8 1702.5L2259.5 1708.2L2259 1709.8L2254.2 1714.2L2253.8 1715.8L2250.5 1719L2248.2 1720L2245.8 1722.2L2243.2 1727.8L2241 1731L2240 1735.8L2238.2 1737.5L2236.2 1737.5L2233.2 1740.2L2232.8 1741.8L2231.5 1743L2231.5 1745.8L2230.5 1747L2230.5 1749.8L2231 1750.5L2235.8 1752.8L2238 1756L2238 1758.8L2235.8 1761L2235.8 1763.8L2234.8 1765L2234.8 1768.8L2234 1769.8L2234.8 1771.8L2233.8 1773L2233.8 1778.8L2235.8 1782.8L2238.5 1784.2L2240 1787.2L2240 1793L2239 1794.2L2240 1796.2L2240 1799L2243 1802L2245.5 1802.5L2248.5 1805.2L2248.5 1809L2247.2 1810.2L2244.2 1816.2L2244.2 1818L2246.8 1820.5L2248.8 1820.5L2253 1823.5L2257 1823.5L2259 1825.2L2260.5 1828.5L2263.5 1828.5L2264.8 1827.5L2266.5 1827.5L2267.8 1828.5L2269.8 1828.5L2275.5 1824L2277.5 1818.2L2278.2 1817.5L2280.2 1817.5L2282.5 1819.5L2284.2 1819.5L2285.5 1820.5L2289.5 1820.5L2290.8 1821.5L2292.8 1821.5L2294 1822.5L2297 1822.5L2300.2 1824.5L2303.2 1824.5L2306.5 1826.5L2308.5 1826.5L2311.8 1829.5L2318 1829.5L2319 1828.8L2320.5 1826L2320.5 1824.2L2322.8 1823L2322.8 1819.2L2323.5 1818.5L2327.2 1818.5L2332.8 1815.5L2333.8 1815.5L2337.2 1813L2337.2 1808.2L2339.5 1806L2339.5 1804.2L2340.5 1803L2340.5 1799.2L2341.5 1798L2341.5 1795.2L2340.8 1794.2L2341.5 1793L2341.5 1784.2L2343 1783.5L2344 1781.8L2342.5 1778L2340 1774L2337 1761L2340.5 1758.5L2347.8 1748.5L2351 1741.2L2349 1736L2344 1731L2343 1728.2L2347 1723L2345 1719.2L2345.8 1713L2346.2 1711.8L2348 1712L2355 1706L2359 1706L2362 1698.2L2364 1680.8L2358.2 1667.2L2356 1667.2L2354.8 1668.2L2352.8 1668.2L2351.5 1667.2L2346.5 1667.2L2342.2 1665.2L2340.8 1663.8L2338.2 1662.5L2338.2 1661.8L2339.5 1660.5L2339.5 1654.8L2331.5 1647.2L2296 1647.2L2284.2 1636.2L2283.2 1633.2L2279.2 1633.2L2277 1631.2L2274 1631.2L2269.8 1628.2L2266.8 1628.2L2263.5 1631.2L2261.5 1631.2L2259.2 1629.2Z","lp":[2287.2,1767.8]},{"n":"Alta Leventina","r":2,"p":"M1871 1604L1873 1611L1876.2 1611L1879 1612L1881 1609L1885 1609L1889 1605L1894.2 1604.2L1898 1602L1909.8 1599L1910 1600L1910.2 1599L1915 1599L1918 1601L1920 1605L1920 1608L1926 1612L1926 1614.8L1933.2 1607.8L1935 1607.8L1936.2 1606.8L1938.2 1606.8L1941 1605.2L1943 1603.2L1943 1601.5L1946.8 1598.8L1947.8 1598.8L1949 1597.8L1956 1597.8L1957.2 1596.8L1960.2 1596.8L1962.8 1594.2L1965.2 1593.2L1968.8 1589.8L1970.8 1589.8L1974 1592.8L1976 1592.8L1980.2 1595.8L1982.2 1594.8L1984.8 1592.2L1986.5 1591.8L1988.5 1590L1990 1586.5L1992.2 1584.2L1992.2 1574.5L1994 1571.8L1998 1571.8L1999.2 1570.8L2001.2 1570.8L2002.5 1569.8L2005.2 1569.8L2007 1568.2L2008.5 1564.8L2011.8 1562.8L2023.2 1562.8L2025.5 1564.8L2028.5 1564.8L2029.8 1565.8L2032.5 1565.8L2041.2 1570.8L2044.2 1570.8L2048.8 1575.2L2051.2 1576.2L2054.8 1579.8L2057.8 1579.8L2059 1580.8L2063 1580.8L2064.2 1579.8L2067.2 1579.8L2068.5 1580.8L2071.5 1580.8L2078 1585.8L2079.8 1585.8L2081 1586.8L2083 1586.8L2084.2 1585.8L2086 1585.8L2087.2 1586.8L2090.2 1586.8L2091.5 1587.8L2093.2 1591.2L2095.2 1593.5L2095.2 1596.2L2098.5 1600.5L2098.5 1608.2L2099 1608.8L2100.8 1608.8L2102 1609.8L2105 1609.8L2106.2 1610.8L2110.2 1610.8L2111.5 1611.8L2116.5 1611.8L2121 1615.8L2128 1615.8L2131.5 1617.8L2133.2 1617.8L2134 1618.5L2134 1620.2L2136.2 1622.5L2137.2 1624.5L2137.8 1627L2138.8 1628L2142.8 1628L2149 1621L2150.5 1618.2L2150.5 1616.5L2146.8 1612.5L2145 1612L2142.2 1609.2L2142.2 1606.5L2141.5 1605.2L2143.2 1603.2L2143.8 1600.8L2147.2 1597.8L2151.2 1597.8L2152.5 1596.8L2155 1596.2L2155.8 1595.2L2155.8 1591.5L2151.8 1589.2L2151.8 1586.5L2150 1585L2149 1582.8L2148 1582L2145.2 1581.5L2141.8 1578L2140.2 1575.5L2139.5 1575L2135.5 1575L2134.2 1574L2131.5 1574L2130.2 1573L2125.2 1573L2124 1572L2123 1572L2121.8 1571L2120.2 1568.2L2120.2 1565.5L2123.2 1562.2L2123.2 1561.5L2124.5 1560.2L2124.5 1558.5L2125.5 1557.2L2125 1555.8L2123.2 1554.2L2123.2 1543.2L2125.5 1541L2125.5 1539.2L2127.2 1536.5L2136.5 1536.5L2136.5 1535.5L2138 1534L2138 1529.2L2137 1527.2L2138.5 1524.5L2141.2 1522L2141.2 1520.2L2140.2 1519L2142.2 1516L2142.2 1514.2L2144.2 1510L2144.2 1507.2L2145.2 1506L2145.2 1504.2L2146.5 1503L2146.5 1499.2L2144.2 1497L2144.2 1495.2L2146.2 1491.8L2123.2 1484L2118 1488L2114 1488L2107 1483L2099.8 1489L2092.2 1487L2091 1484L2086.8 1480L2083.5 1481L2078 1481L2075 1483L2072.8 1482L2065.5 1484.8L2060 1488L2057.5 1493.2L2046.5 1497L2041 1495.8L2040 1488L2036.5 1484.8L2029 1483L2026.8 1487L2013 1488L2007 1485L2001 1478L1995.2 1481L1984 1480L1977 1476L1975 1478L1972 1478L1969 1481L1968 1484.8L1965 1485L1965 1496L1960 1504L1965 1523.8L1956.2 1526.8L1940 1531L1936 1535L1936 1538L1932.5 1540.5L1924.2 1551.8L1918 1555L1912.8 1567L1905 1566L1896 1571L1893 1569L1890 1571L1884 1571L1882 1569L1878 1569L1879 1579L1874 1588L1878 1595L1873 1598L1874 1601Z","lp":[2077.8,1534.8]},{"n":"Media Leventina","r":2,"p":"M2127.2 1536.8L2125.8 1539.2L2125.8 1541L2123.5 1543.2L2123.5 1554.2L2125.2 1555.8L2125.8 1557.2L2124.8 1558.5L2124.8 1560.2L2123.5 1561.5L2123.5 1562.2L2120.5 1565.5L2120.5 1568.2L2122.2 1571.2L2125.2 1572.8L2130.2 1572.8L2131.5 1573.8L2134.2 1573.8L2135.5 1574.8L2139.5 1574.8L2141.5 1576.5L2142 1578L2145.2 1581.2L2148 1581.8L2149.2 1582.8L2150.2 1585L2152 1586.5L2152 1589.2L2156 1591.5L2156 1595.2L2154.2 1597L2152.5 1597L2151.2 1598L2147.2 1598L2144 1600.8L2143.5 1603.2L2141.8 1605.2L2142.5 1606.5L2142.5 1609.2L2145 1611.8L2146.8 1612.2L2150.8 1616.5L2150.8 1618.2L2149.2 1621L2142.8 1628.2L2138.8 1628.2L2137.5 1627L2137 1624.5L2136 1622.5L2133.8 1620.2L2133.8 1618.5L2133.2 1618L2131.5 1618L2128 1616L2121 1616L2116.5 1612L2111.5 1612L2110.2 1611L2106.2 1611L2105 1610L2102 1610L2100.8 1609L2099 1609L2098.5 1608.5L2096.2 1610.5L2096.2 1618.2L2097.8 1618.8L2103.5 1623.2L2105.8 1624.2L2106.8 1625.5L2106.8 1627.2L2107.8 1629.2L2109.5 1631L2111.5 1632L2114.5 1632L2117.2 1633.8L2117.2 1639.5L2118.2 1640.8L2118.2 1646.5L2119.5 1647.8L2119.5 1651.5L2121 1654.2L2122 1655L2128 1655L2131.5 1658L2133.5 1662L2137.5 1662L2140.8 1664L2143.8 1664L2145 1665L2146 1665L2148.2 1667L2151.2 1666L2152.5 1667L2154.2 1667L2155.5 1668L2158.5 1668L2159.8 1669L2161.8 1669L2163 1670L2167 1670L2169.2 1672L2169.8 1673.5L2171.2 1675L2174.2 1676L2178.5 1679L2182.5 1679L2183.8 1678L2185.8 1678L2188.2 1675.5L2188.2 1671.8L2189.5 1670.5L2189.5 1668.8L2187.2 1667.8L2185.2 1665.5L2185.2 1660.8L2186.8 1658L2190 1655.2L2193.2 1650L2195.2 1650L2197.8 1648.5L2197.8 1645.8L2196.8 1644.5L2196.8 1638.8L2197.5 1638L2200.5 1638L2205.5 1641.8L2206 1643.2L2208.5 1645.8L2209.5 1648.5L2218.5 1657L2219.5 1659.2L2226.5 1665.8L2226.5 1666.5L2229 1669L2235 1669L2238 1667.5L2241.8 1660.5L2241.8 1658.8L2243.5 1657.2L2245 1654.5L2247.5 1654L2247 1653.5L2247 1651.8L2245.5 1649L2240.2 1644.2L2239.2 1642L2236 1639.2L2235.5 1636.8L2233.5 1635.8L2231.2 1633.5L2230.8 1632L2225 1626.5L2225 1621.8L2223.5 1619.8L2213 1610L2211.8 1607.5L2209.2 1606.2L2209.2 1603.5L2207.2 1599.2L2207.2 1596.5L2204 1593.2L2204 1591.5L2203 1590.2L2203 1586.5L2205.2 1584.2L2206.2 1581.5L2205.2 1579.5L2201 1575.2L2201 1573.5L2202 1572.2L2202 1564.5L2203 1563.2L2203 1558.5L2201 1557.5L2197.2 1554L2193.2 1554L2190 1551L2189 1551L2187.8 1550L2186 1550L2184.5 1548.5L2182.8 1548L2178.5 1545L2175.5 1545L2172.8 1543.5L2171 1541.8L2167 1541.8L2165.8 1543L2164 1543L2162.5 1540.2L2159.5 1538.8L2153.5 1538.8L2150.5 1540.2L2147 1543.8L2144 1543.8L2136.5 1536.8Z","lp":[2180.2,1612.8]},{"n":"Bassa Leventina","r":2,"p":"M2197.5 1638.2L2197 1638.8L2197 1644.5L2198 1645.8L2198 1648.5L2195.2 1650.2L2193.2 1650.2L2190.2 1655.2L2187 1658L2185.5 1660.8L2185.5 1665.5L2187.2 1667.5L2189.8 1668.8L2189.8 1670.5L2188.5 1671.8L2188.5 1675.5L2185.8 1678.2L2183.8 1678.2L2182.5 1679.2L2179.8 1679.2L2180.2 1679.8L2180.2 1681.5L2181.2 1682.8L2181.2 1685.5L2182.2 1686.8L2182.2 1691.5L2183.8 1693L2184.8 1693L2186 1694L2187.8 1694L2189.8 1695.5L2193.2 1701.2L2196 1703.8L2196 1705.8L2199.5 1708.2L2201.5 1708.2L2203.2 1710L2203.2 1715.8L2202.2 1717L2201.2 1721.8L2198.5 1724.2L2197.5 1726.5L2195.5 1728.2L2195 1729.8L2193.8 1731L2193.8 1732.8L2198.5 1737.2L2201.5 1737.2L2202.8 1736.2L2207.8 1736.2L2209 1737.2L2210 1737.2L2212.2 1739.2L2212.8 1740.8L2214.5 1742.8L2216.2 1743.2L2218.5 1745.2L2219 1747.8L2220 1749L2220 1751.8L2220.5 1752.2L2223.5 1752.2L2224.8 1751.2L2226.8 1751.2L2228 1750.2L2230.8 1750.2L2230.2 1749.8L2230.2 1747L2231.2 1745.8L2231.2 1743L2235.5 1737.8L2238.2 1737.2L2239.2 1736.5L2239.8 1734L2240.8 1732.8L2240.8 1731L2243 1727.8L2245.5 1722.2L2248.2 1719.8L2250.5 1718.8L2253.5 1715.8L2254 1714.2L2258.8 1709.8L2259.2 1708.2L2265.5 1702.5L2267.5 1698L2270.2 1695.5L2270.2 1693.8L2271.2 1692.5L2271.2 1689.8L2272.2 1688.5L2273.2 1683.8L2271.8 1682.2L2268.8 1682.2L2266.2 1679.8L2264.8 1679.2L2262.8 1677.5L2262.8 1673.8L2261.2 1672.2L2260.8 1670.8L2255.5 1667.8L2249.2 1660.5L2249.2 1655.8L2247.8 1654.2L2245 1654.8L2243.8 1657.2L2242 1658.8L2242 1660.5L2238 1667.8L2235 1669.2L2229 1669.2L2226.8 1667.2L2226.2 1665.8L2219.2 1659.2L2218.2 1657L2209.2 1648.5L2208.2 1645.8L2205.8 1643.2L2204.2 1640.8L2202.8 1640.2L2200.5 1638.2Z","lp":[2229.5,1698.0]},{"n":"Lavizzara","r":0,"p":"M2011.8 1563L2008.8 1564.8L2007.2 1568.2L2005.2 1570L2002.5 1570L2001.2 1571L1999.2 1571L1998 1572L1994 1572L1992.5 1574.5L1992.5 1584.2L1990.2 1586.5L1988.8 1590L1986.5 1592L1984.8 1592.5L1982.2 1595L1980.2 1596L1979.8 1595.5L1978.8 1598.2L1975.8 1601.5L1976.2 1603L1978.8 1605.5L1979.8 1608.2L1982 1609.2L1987.2 1614.5L1987.2 1617.2L1986.2 1618.5L1986.2 1621.2L1985 1622.5L1985 1624.2L1984 1625.5L1984 1630.2L1985 1632.2L1987.2 1634.5L1987.2 1638.2L1989.8 1641L1990.8 1641L1992 1642L1993.8 1642L1996.8 1644.8L1996.8 1645.5L1998.8 1647.8L1998.8 1652.5L2003 1654.5L2005 1656.8L2005 1658.5L2006 1659.8L2006 1670.5L2010.2 1672.5L2016 1678L2022 1678L2027.5 1675L2029.5 1675L2034.5 1679.8L2034.5 1684.5L2032.8 1686L2031.2 1688.8L2031.2 1690.5L2030.2 1691.8L2030.2 1696.5L2029.2 1697.8L2029.2 1699.5L2027 1701.8L2028 1704.5L2032 1708.5L2035 1710L2036.8 1710L2040.2 1708L2044.2 1708L2047.5 1706L2049.5 1706L2050.2 1706.8L2050.2 1708.5L2051.2 1709.8L2051.2 1712.5L2052.2 1713.8L2052.2 1715.5L2055.2 1718.8L2058 1720.2L2059.2 1722.8L2064.2 1726.2L2067.2 1726.2L2069.2 1727.2L2072 1729.8L2074.2 1730.8L2076 1732.8L2079.8 1734.2L2081.2 1731.8L2081.2 1730L2084.5 1726.8L2086.5 1725.8L2086.5 1722L2087.8 1720.8L2087.8 1716L2088.8 1714.8L2089.2 1712L2092 1710.5L2095.8 1707L2097.8 1707L2100.8 1705.2L2101.2 1704.5L2100.2 1702.5L2100.8 1701L2103 1699L2104.8 1698.5L2108.8 1694.5L2108.8 1693.8L2111.8 1689.5L2111.8 1687.8L2116 1682.5L2116 1678.8L2114 1674.8L2112.8 1673.5L2112.8 1668.8L2116 1664.5L2120.2 1655.8L2121.8 1655L2120.8 1654.2L2119.2 1651.5L2119.2 1647.8L2118 1646.5L2118 1640.8L2117 1639.5L2117 1633.8L2114.5 1632.2L2111.5 1632.2L2109.5 1631.2L2107.5 1629.2L2105.8 1624.5L2104.2 1624L2101.5 1621.5L2096 1618.2L2096 1610.5L2098.2 1608.2L2098.2 1600.5L2095 1596.2L2095 1593.5L2093.5 1592L2091 1587.5L2090.2 1587L2087.2 1587L2086 1586L2084.2 1586L2083 1587L2081 1587L2079.8 1586L2078 1586L2071.5 1581L2068.5 1581L2067.2 1580L2064.2 1580L2063 1581L2059 1581L2057.8 1580L2054.8 1580L2051.2 1576.5L2048.8 1575.5L2044.2 1571L2041.2 1571L2032.5 1566L2029.8 1566L2028.5 1565L2025.5 1565L2023.2 1563Z","lp":[2047.5,1629.0]},{"n":"Rovana","r":0,"p":"M1929 1718.8L1929 1726.2L1930 1728.8L1927 1734L1923 1735L1922.2 1740L1921.5 1741.2L1915 1743L1914 1746.5L1914 1752L1912 1755L1912 1757L1913 1757.8L1908 1760L1905 1763L1909 1771L1909 1775L1920 1788L1924 1797.8L1919 1801L1919 1804L1915 1808L1917 1813L1929 1817.5L1930.2 1818.5L1930.2 1819.2L1935.5 1814L1938 1813L1939.2 1810.5L1941.5 1808.2L1942.5 1808.2L1945.5 1810.2L1946.8 1809.5L1949.8 1809.5L1951 1808.2L1955.2 1808.5L1956.5 1807L1956.2 1808.5L1957 1808.5L1958.5 1805L1961.5 1802.2L1972.8 1802.2L1974 1801.2L1976 1801.2L1977.2 1800.2L1982.2 1800.2L1983.5 1799.2L1986.5 1799.2L1987.8 1798.2L1989.5 1798.2L1995 1793.2L1998 1793.2L1999.2 1794.2L2001.2 1794.2L2002.5 1793.2L2004.2 1793.2L2004.8 1792.8L2004.8 1791L2005.8 1789.8L2005.8 1784.8L2003.8 1784.5L2004.2 1784.8L2003 1785L2001.8 1784.2L2001.5 1783.5L2003.2 1784.2L2001.2 1782.5L2000.2 1782.5L1998.5 1779.8L1998.5 1778L1999.5 1776.8L1999.5 1774L2000.5 1772.8L2000.5 1771L2002.5 1769.2L2004.2 1769.2L2005.5 1768.2L2007.5 1768.2L2008.8 1767.2L2012.8 1767.2L2014 1768.2L2015.8 1768.2L2017.2 1766.8L2017.2 1763L2019.5 1760.8L2019.5 1758L2018.5 1756.8L2018.5 1755L2019.5 1753L2017.2 1749.8L2017.2 1748L2016.2 1746.8L2016.2 1742L2010.5 1736.5L2010 1735L2007.5 1732.5L2006.5 1730.5L2002.5 1730.5L2001.2 1731.5L1997 1729.5L1995 1729.5L1987.2 1721.8L1982.2 1719.2L1979.2 1720.2L1972.8 1725.5L1968.8 1725.5L1967.5 1726.2L1964.5 1723.2L1960.5 1723.2L1959.2 1722.2L1958.2 1722.2L1957 1723.2L1949 1723.2L1945.5 1721.2L1938.5 1721.2L1937.2 1720.2L1934.2 1720.2L1933 1719.2L1929.5 1719.2Z","lp":[1945.2,1783.2]},{"n":"Fondo Valle Maggia","r":0,"p":"M1931.2 1609.5L1926 1615L1926 1617L1929 1618.2L1928 1624L1924 1626L1923 1627.8L1926 1634L1923 1637L1923 1640.2L1923.8 1642.5L1927.2 1645.2L1931 1651L1928 1657.8L1928 1660L1933 1667L1926 1676L1930 1682L1931 1694.2L1933 1699.8L1929 1704L1929 1706L1927 1709L1929 1714.8L1929 1718.5L1929.5 1719L1933 1719L1934.2 1720L1937.2 1720L1938.5 1721L1945.5 1721L1949 1723L1957 1723L1958.2 1722L1959.2 1722L1960.5 1723L1964.5 1723L1967.5 1726L1968.8 1725.2L1972.8 1725.2L1979.2 1720L1982.2 1719L1987.2 1721.5L1995 1729.2L1997 1729.2L2001.2 1731.2L2002.5 1730.2L2006.5 1730.2L2007.8 1732.5L2009.8 1734.2L2010.8 1736.5L2016.5 1742L2016.5 1746.8L2017.5 1748L2017.5 1749.8L2019.8 1753L2018.8 1755L2018.8 1756.8L2019.8 1758L2019.8 1760.8L2017.5 1763L2017.5 1766.8L2015.8 1768.5L2014 1768.5L2012.8 1767.5L2008.8 1767.5L2007.5 1768.5L2005.5 1768.5L2004.2 1769.5L2002.5 1769.5L2000.8 1771L2000.8 1772.8L1999.8 1774L1999.8 1776.8L1998.8 1778L1998.8 1779.8L2000.2 1782.2L2001.2 1782.2L2003.5 1784.2L2006.2 1784.8L2006 1789.8L2005 1791L2005 1792.8L2004.5 1793.2L2005.2 1793.2L2007.5 1795.2L2008.5 1795.2L2009.8 1796.2L2011.5 1796.2L2015 1798.2L2018 1798.2L2019.2 1799.2L2026.2 1799.2L2029.8 1801.2L2031.5 1801.2L2032.8 1802.5L2034.8 1802.5L2036 1803.5L2039 1803.5L2041 1804.5L2042.8 1807.2L2042.8 1809L2043.8 1810.2L2043.8 1816L2046.8 1819L2050.2 1821L2056.2 1827L2059 1828.5L2062 1828.5L2063.2 1827.5L2066.2 1827.5L2069.5 1829.5L2073.5 1829.5L2074.8 1828.8L2076.8 1829.5L2079 1832.5L2080.8 1832.5L2082 1833.5L2083 1832.8L2084.2 1833.5L2086 1833.5L2091.5 1837.5L2094.2 1842.2L2094.2 1846L2096 1848L2099 1849.5L2100 1853.5L2101.8 1853.5L2103 1854.5L2106 1854.5L2107 1853.8L2108.2 1854.5L2115.5 1854.5L2116.8 1853.5L2120.8 1853.5L2123.5 1856.2L2123.5 1858L2127.2 1861.5L2129 1861.5L2131 1863.2L2131 1868L2131.5 1868.5L2133.5 1867.5L2143.8 1867.5L2146.8 1866L2148 1863.5L2151.2 1860.5L2152.5 1861.5L2155 1861L2155.8 1860L2155.8 1858.2L2157 1857L2157 1855.2L2158 1854L2158 1849.2L2157 1847.2L2161 1840L2161 1838.2L2162.2 1837L2162.2 1832.2L2161 1831L2161 1829.2L2159 1826L2160 1824L2160 1820.2L2157 1816L2157 1814.2L2156.5 1813.8L2151.2 1813.8L2149.2 1812.8L2144.2 1804L2144.2 1793L2145.2 1791.8L2145.2 1790L2142.8 1787.5L2141.8 1785.2L2140 1783.8L2140 1783L2138.2 1781L2135.5 1780.5L2131.5 1778.5L2129.5 1776.8L2129.5 1772L2126.2 1770.5L2122.5 1767L2119 1765L2117 1762.8L2116 1760.8L2116 1759L2113 1756L2104 1750.5L2099 1750.5L2096.5 1748.5L2094.8 1748.5L2088.5 1745.5L2085.5 1742.8L2085.5 1740L2085 1739.2L2080.8 1736.5L2080.2 1734L2079 1734.5L2077.8 1733.5L2076.8 1733.5L2074.2 1731L2072.8 1730.5L2070 1728L2067.2 1726.5L2064.2 1726.5L2061.5 1725L2058.8 1722.5L2057.8 1720.2L2055.2 1719L2052 1715.5L2052 1713.8L2051 1712.5L2051 1709.8L2050 1708.5L2050 1706.8L2049.5 1706.2L2047.5 1706.2L2044.2 1708.2L2040.2 1708.2L2036.8 1710.2L2035 1710.2L2032 1708.8L2027.8 1704.5L2026.8 1701.8L2029 1699.5L2029 1697.8L2030 1696.5L2030 1691.8L2031 1690.5L2031 1688.8L2032.5 1686L2034.2 1684.5L2034.2 1679.8L2029.5 1675.2L2027.5 1675.2L2022 1678.2L2016 1678.2L2010.2 1672.8L2005.8 1670.5L2005.8 1659.8L2004.8 1658.5L2004.8 1656.8L2003 1654.8L1998.5 1652.5L1998.5 1647.8L1997 1646.2L1996.5 1644.8L1993.8 1642.2L1992 1642.2L1990.8 1641.2L1989.8 1641.2L1987 1638.2L1987 1634.5L1984.8 1632.2L1983.8 1630.2L1983.8 1625.5L1984.8 1624.2L1984.8 1622.5L1986 1621.2L1986 1618.5L1987 1617.2L1987 1614.5L1982 1609.5L1979.5 1608.2L1978.5 1605.5L1975.5 1602.2L1975.5 1601.5L1978 1599L1979.5 1596.2L1979 1594.8L1976 1593L1974 1593L1970.8 1590L1968.8 1590L1965.2 1593.5L1962.8 1594.5L1960.2 1597L1957.2 1597L1956 1598L1949 1598L1943.2 1601.5L1943.2 1603.2L1940.2 1606L1938.2 1607L1936.2 1607L1935 1608L1933.2 1608Z","lp":[2079.5,1787.2]},{"n":"Onsernone","r":0,"p":"M1930.5 1819.2L1932.8 1827.5L1934 1829L1940 1832L1950.2 1833L1957 1836L1963 1841L1968.2 1841L1970.2 1840L1977.5 1842.8L1978.2 1843.8L1981 1857.2L1984 1864L1992.8 1868.8L1994 1873.5L1993 1875L2000 1877L2002.8 1882L2003.2 1880.5L2005.8 1879L2005.8 1877.2L2006.8 1875.2L2008.8 1873.5L2011.5 1873.5L2015 1876.5L2016.8 1876.5L2019.2 1874.5L2020 1874.5L2022.2 1876.5L2026 1878L2028.5 1880.5L2030.5 1880.5L2031.8 1879.5L2033.8 1879.5L2035 1878.5L2039 1878.5L2040.2 1877.5L2044.2 1877.5L2045.5 1878.5L2050.5 1878.5L2051.8 1877.5L2054.5 1877.5L2055.8 1876.5L2061 1875.5L2066.2 1872.5L2070.2 1872.5L2071.5 1871.5L2074.5 1871.5L2079 1867.5L2081 1868.5L2086 1868.5L2087.2 1867.5L2089.2 1867.5L2089.8 1867L2089.8 1863.2L2093.8 1859.5L2096.2 1859L2098.2 1857L2099.8 1853.8L2098.8 1849.5L2096 1848.2L2094 1846L2094 1842.2L2091.2 1837.5L2086 1833.8L2084.2 1833.8L2083.2 1833L2082 1833.8L2080.8 1832.8L2079 1832.8L2077.8 1831.8L2076.8 1829.8L2074.8 1829L2073.5 1829.8L2069.5 1829.8L2066.2 1827.8L2063.2 1827.8L2062 1828.8L2059 1828.8L2056.2 1827.2L2050.2 1821.2L2046.8 1819.2L2043.5 1816L2043.5 1810.2L2042.5 1809L2042.5 1807.2L2041 1804.8L2039 1803.8L2036 1803.8L2034.8 1802.8L2032.8 1802.8L2031.5 1801.5L2029.8 1801.5L2026.2 1799.5L2019.2 1799.5L2018 1798.5L2015 1798.5L2011.5 1796.5L2009.8 1796.5L2008.5 1795.5L2007.5 1795.5L2005.2 1793.5L2002.5 1793.5L2001.2 1794.5L1999.2 1794.5L1998 1793.5L1995 1793.5L1989.5 1798.5L1987.8 1798.5L1986.5 1799.5L1983.5 1799.5L1982.2 1800.5L1977.2 1800.5L1976 1801.5L1974 1801.5L1972.8 1802.5L1961.5 1802.5L1958.8 1805L1957 1808.8L1951 1808.5L1949.8 1809.8L1946.8 1809.8L1945.5 1810.5L1942.5 1808.5L1941.5 1808.5L1939.5 1810.5L1938 1813.2L1935.5 1814.2Z","lp":[2014.0,1837.2]},{"n":"Terre di Pedemonte","r":0,"p":"M2090 1863.2L2090 1867L2089.5 1867.8L2091 1870.2L2091 1876L2093.8 1878.5L2107 1878.5L2108.8 1880.5L2114.5 1880.8L2117.2 1879.2L2118.8 1877.5L2119.8 1877.5L2121 1876.5L2122.8 1876.5L2124 1877.8L2125 1877.8L2126.2 1878.8L2128 1878.8L2129.2 1877.8L2131.2 1877.8L2131.8 1877.2L2131.8 1875.2L2130.8 1874L2130.8 1869.2L2131.2 1868.8L2130.8 1868L2130.8 1863.2L2129 1861.8L2127.2 1861.8L2123.2 1858L2123.2 1856.2L2120.8 1853.8L2116.8 1853.8L2115.5 1854.8L2108.2 1854.8L2107.2 1854L2106 1854.8L2103 1854.8L2101.8 1853.8L2100 1853.8L2098.5 1857L2096.2 1859.2L2093.8 1859.8Z","lp":[2111.5,1867.0]},{"n":"Centovalli","r":0,"p":"M2109 1881L2107.8 1880.5L2108.2 1880.2L2107 1878.8L2093.8 1878.8L2090.8 1876L2090.8 1870.2L2089.2 1867.8L2087.2 1867.8L2086 1868.8L2081 1868.8L2079 1867.8L2074.5 1871.8L2071.5 1871.8L2070.2 1872.8L2066.2 1872.8L2061 1875.8L2059 1875.8L2057.8 1876.8L2055.8 1876.8L2054.5 1877.8L2051.8 1877.8L2050.5 1878.8L2045.5 1878.8L2044.2 1877.8L2040.2 1877.8L2039 1878.8L2035 1878.8L2033.8 1879.8L2031.8 1879.8L2030.5 1880.8L2028.5 1880.8L2026 1878.2L2022.2 1876.8L2020 1874.8L2019.2 1874.8L2016.8 1876.8L2015 1876.8L2011.5 1873.8L2008.8 1873.8L2007 1875.2L2006 1877.2L2006 1879L2003.5 1880.5L2003 1882.2L2004.2 1884.8L2006.8 1895.5L2010 1899L2015.2 1898L2017 1899L2017 1901L2018 1902L2017 1904L2028 1905.2L2027.8 1907L2025 1907L2026 1911L2022 1913L2021 1918L2023 1918L2027.2 1922.2L2028.8 1924.8L2033 1928L2033 1934.5L2034 1939L2054.8 1937L2062.2 1935.8L2063.2 1934.8L2066.2 1934.8L2068.8 1930.2L2068.8 1928.5L2069.8 1927.2L2069.8 1923.5L2070.8 1922.2L2072.5 1921.8L2073.8 1920.5L2073 1919.2L2073 1914.5L2076 1910.2L2076.8 1909.8L2080.8 1909.8L2082 1908.8L2087.2 1908.8L2088.5 1909.8L2093.5 1909.8L2099 1905.8L2100.8 1905.8L2104 1904L2104.5 1903.2L2104.5 1898.5L2106.5 1895.2L2106.5 1893.5L2107.5 1892.2L2107.5 1887.5L2108.5 1886.2L2108.5 1881.5Z","lp":[2052.0,1902.8]},{"n":"Verzasca Valle","r":0,"p":"M2121 1655.2L2119.5 1658.5L2118.2 1659.8L2116.2 1664.5L2113 1668.8L2113 1673.5L2114.2 1674.8L2116.2 1678.8L2116.2 1682.5L2112 1687.8L2112 1689.5L2109 1693.8L2109 1694.5L2104.8 1698.8L2103 1699.2L2100.5 1701.8L2101.5 1703.8L2101 1705.2L2097.8 1707.2L2095.8 1707.2L2092 1710.8L2089.5 1712L2089 1714.8L2088 1716L2088 1720.8L2086.8 1722L2086.8 1725.8L2084.5 1727L2081.5 1730L2081.5 1731.8L2080.5 1733L2080.5 1735.8L2082.5 1737.8L2085.2 1739.2L2085.8 1740L2085.8 1742.8L2088.5 1745.2L2094.8 1748.2L2096.5 1748.2L2099 1750.2L2104 1750.2L2114.2 1756.8L2116.2 1759L2116.2 1760.8L2119 1764.8L2122.5 1766.8L2125.5 1769.8L2129.8 1772L2129.8 1776.8L2135.5 1780.2L2138.2 1780.8L2139.8 1782.2L2140.2 1783.8L2142 1785.2L2143 1787.5L2145 1789.2L2145.5 1791.8L2144.5 1793L2144.5 1804L2146.8 1807.2L2148.8 1812L2151.2 1813.5L2156.5 1813.5L2157.2 1814.2L2157.2 1816L2160.2 1820.2L2160.2 1824L2159.2 1826L2161.2 1829.2L2161.2 1831L2162.5 1832.2L2162.5 1837L2161.2 1838.2L2161.2 1840L2157.2 1847.2L2158.2 1850L2158.8 1849.5L2168 1849.5L2172.2 1851.5L2174.2 1851.5L2177 1853L2179.2 1855.2L2181.2 1859.2L2181.2 1861L2181.8 1861.5L2183.8 1861.5L2186.5 1860L2189 1857.5L2193 1857.5L2194.2 1858.5L2196.2 1857.5L2198.2 1855.8L2199.5 1853.5L2203.5 1853.5L2204.8 1854.5L2210 1855.5L2212.2 1857.5L2214 1857.5L2215.2 1858.5L2218.2 1858.5L2218.8 1858L2218.8 1854.2L2222.8 1850.5L2226.8 1850.5L2228.8 1851.5L2232 1849.5L2237.2 1848.5L2240.5 1846.5L2242.5 1846.5L2247 1844L2247 1841.2L2248.2 1840L2248.2 1838.2L2249.2 1837L2249.2 1834.2L2250.2 1833L2250.2 1830.2L2251.2 1829L2251.2 1827.2L2252.2 1826L2252.8 1823.5L2248.8 1820.8L2246.8 1820.8L2244 1818L2244 1816.2L2247 1810.2L2248.2 1809L2248.2 1805.2L2245.5 1802.8L2243 1802.2L2239.8 1799L2239.8 1796.2L2238.8 1795L2239.8 1793L2239.8 1787.2L2238.2 1784.2L2235.5 1782.8L2233.5 1778.8L2233.5 1773L2234.5 1771.8L2233.8 1770L2234.5 1768.8L2234.5 1765L2235.5 1763.8L2235.5 1761L2237.8 1758.8L2237.8 1756L2236.5 1754.8L2236.5 1754L2235 1752.5L2230.8 1750.5L2228 1750.5L2226.8 1751.5L2224.8 1751.5L2223.5 1752.5L2220.5 1752.5L2219.8 1751.8L2219.8 1749L2218.8 1747.8L2218.2 1745.2L2216.2 1743.5L2214.5 1743L2210.8 1738L2207.8 1736.5L2202.8 1736.5L2201.5 1737.5L2198.5 1737.5L2193.5 1732.8L2193.5 1731L2194.8 1729.8L2195.2 1728.2L2197.2 1726.5L2198.2 1724.2L2201 1721.8L2201 1720L2203 1715.8L2203 1710L2201.5 1708.5L2199.5 1708.5L2195.8 1705.8L2195.8 1703.8L2193 1701.2L2189.8 1695.8L2187.8 1694.2L2186 1694.2L2182.5 1692.2L2182 1691.5L2182 1686.8L2181 1685.5L2181 1682.8L2180 1681.5L2180 1679.8L2179.5 1679.2L2178.5 1679.2L2174.2 1676.2L2170.5 1674.8L2169 1672L2167 1670.2L2163 1670.2L2161.8 1669.2L2159.8 1669.2L2158.5 1668.2L2155.5 1668.2L2151.2 1666.2L2148.2 1667.2L2146.8 1665.8L2143.8 1664.2L2140.8 1664.2L2137.5 1662.2L2133.5 1662.2L2131.2 1658L2128 1655.2Z","lp":[2146.8,1722.8]},{"n":"Verzasca Piano","r":0,"p":"M2257 1823.8L2253 1823.8L2252.5 1824.2L2252.5 1826L2250.5 1830.2L2250.5 1833L2249.5 1834.2L2249.5 1837L2248.5 1838.2L2248.5 1840L2247.2 1841.2L2247.2 1844L2242.5 1846.8L2240.5 1846.8L2237.2 1848.8L2232 1849.8L2228.8 1851.8L2226.8 1850.8L2222.8 1850.8L2219 1854.2L2219 1858L2218.2 1858.8L2215.2 1858.8L2214 1857.8L2212.2 1857.8L2210 1855.8L2208 1855.8L2206.8 1854.8L2204.8 1854.8L2203.5 1853.8L2199.5 1853.8L2197 1857.2L2194.2 1858.8L2193 1857.8L2189 1857.8L2186.5 1860.2L2183.8 1861.8L2181.8 1861.8L2181.2 1861.2L2181.2 1864L2185.2 1868L2186.8 1868.5L2189 1870.5L2191 1870.5L2196 1873.5L2195 1875.5L2195 1881.2L2193.8 1882.5L2193 1882.5L2200 1893L2203.2 1891L2202 1893L2203 1892.5L2203.5 1893L2202.8 1894L2201 1894L2201 1896L2206 1893.8L2206.5 1894L2201 1898L2203 1899L2202 1900L2206.8 1902L2202 1904L2203.5 1906.2L2204.8 1906.8L2211 1906.8L2211.5 1906.2L2211.5 1904.5L2212.5 1903.2L2215 1902.8L2216.2 1901.8L2219.2 1901.8L2220.5 1900.8L2224.5 1900.8L2225.8 1899.8L2227.8 1899.8L2229 1898.8L2236 1898.8L2241.5 1895.8L2242.5 1895.8L2244 1893.2L2245.5 1892.8L2247.8 1890.8L2248.8 1890.8L2250 1889.8L2253 1889.8L2253.5 1889.2L2253.5 1887.5L2252.2 1886.2L2251.2 1883.5L2252.2 1882.2L2252.2 1880.5L2253.5 1879.2L2253.5 1875.5L2252.2 1874.2L2252.2 1873.5L2254.5 1870.2L2254.5 1860.2L2253.8 1859L2254.5 1858L2254.5 1855.2L2255.5 1854L2255.5 1852.2L2256.5 1851L2256.5 1849.2L2257.5 1848L2257.5 1842.2L2258.8 1841L2258.8 1835.2L2260.8 1832L2260.8 1829.2L2261.2 1828.8L2259.8 1828L2258.8 1825.2Z","lp":[2229.8,1877.0]},{"n":"Sponda destra","r":0,"p":"M2195.8 1873.5L2191 1870.8L2189 1870.8L2187.5 1869.2L2185.2 1868.2L2181 1864L2181 1859.2L2179 1855.2L2176.2 1852.8L2174.2 1851.8L2172.2 1851.8L2171 1850.8L2169.2 1850.8L2168 1849.8L2158.8 1849.8L2158.2 1850.2L2158.2 1854L2157.2 1855.2L2157.2 1857L2156 1858.2L2156 1860L2155 1861.2L2152.5 1861.8L2151.2 1860.8L2148.2 1863.5L2146.8 1866.2L2143.8 1867.8L2133.5 1867.8L2131 1869.2L2131 1874L2132 1875.2L2132 1877.2L2131.2 1878L2129.2 1878L2128 1879L2126.2 1879L2125 1878L2124 1878L2122.8 1876.8L2121 1876.8L2119.8 1877.8L2118.8 1877.8L2117.2 1879.5L2114.5 1881L2109.2 1881L2108.8 1881.5L2108.8 1886.2L2107.8 1887.5L2107.8 1892.2L2106.8 1893.5L2106.8 1895.2L2104.8 1898.5L2104.8 1903.2L2104.2 1904L2100.8 1906L2099 1906L2093.5 1910L2088.5 1910L2087.2 1909L2082 1909L2080.8 1910L2076.8 1910L2076 1910.5L2074.8 1913L2073.2 1914.5L2073.2 1919.2L2074 1920.5L2070 1923.5L2070 1927.2L2069 1928.5L2069 1930.2L2067 1934.2L2066.2 1935L2063.2 1935L2062.8 1936L2059.5 1937.5L2065 1944L2066 1947L2074.8 1951L2078 1949L2080.8 1949L2083 1954L2086 1957L2090 1957L2091.2 1958L2093.2 1956.8L2097.8 1949.2L2101 1947L2102 1942L2105 1939L2104 1936.8L2107.8 1926.5L2117 1913L2124 1909.5L2135.8 1905L2139 1906L2141 1904L2146.5 1910.2L2153.8 1913L2159 1912L2161 1909L2166 1908L2167 1906L2167 1904L2165 1903.8L2167 1903L2167 1894.8L2165 1888.2L2171.2 1887L2181.5 1883.2L2187 1878L2191 1879L2192.8 1882L2193.8 1882.2L2194.8 1881.2L2194.8 1875.5Z","lp":[2087.0,1932.5]},{"n":"Piano di Magadino","r":0,"p":"M2257.8 1847.2L2256.8 1849.2L2256.8 1851L2255.8 1852.2L2255.8 1854L2254.8 1855.2L2254.8 1858L2254 1859L2254.8 1860.2L2254.8 1870.2L2252.5 1873.5L2252.5 1874.2L2253.8 1875.5L2253.8 1879.2L2252.5 1880.5L2252.5 1882.2L2251.5 1883.5L2252.5 1886.2L2253.8 1887.5L2253.8 1889.2L2253 1890L2250 1890L2244 1893.5L2242.8 1895.8L2243.2 1897.2L2244.8 1898.8L2253 1898.8L2255 1899.8L2256.2 1902L2259 1904.5L2259 1907.2L2260 1908.5L2260 1911.2L2260.5 1911.8L2264.5 1911.8L2267.8 1913.8L2269.8 1913.8L2271 1914.8L2276 1914.8L2278.8 1916.2L2282.5 1919.8L2284.2 1919.8L2287.8 1917.8L2289.5 1917.8L2293.8 1915.8L2296.5 1913.2L2298.8 1912.2L2301.5 1909.5L2300.5 1908.2L2300.5 1906.5L2299.5 1905.2L2299.5 1903.5L2298.5 1901.5L2296 1899L2290.8 1899L2289 1896.2L2289 1893.5L2287.5 1892L2279.2 1892L2278.5 1891.2L2278.5 1882.5L2277.5 1881.2L2277.5 1877.5L2274.2 1873.2L2274.2 1871.5L2271.2 1866.2L2271.2 1864.2L2270.2 1862.2L2268 1861.2L2266 1859L2266 1857.2L2265 1856L2265 1854.2L2264 1852.2L2260 1848.2Z","lp":[2266.0,1893.0]},{"n":"Gambarogno","r":0,"p":"M2258.8 1904.5L2256 1902L2255 1900L2253 1899L2244.8 1899L2243.5 1898L2242.5 1896L2241.5 1896L2236 1899L2229 1899L2227.8 1900L2225.8 1900L2224.5 1901L2220.5 1901L2219.2 1902L2216.2 1902L2215 1903L2213.2 1903L2211.8 1904.5L2211.8 1906.2L2211 1907L2204.8 1907L2203.8 1906.5L2204 1907L2199 1912L2193 1913L2189.5 1916.2L2174 1920L2163.2 1926.8L2155 1935L2153 1935L2137.8 1952.2L2134 1954L2137 1957L2143 1958L2153 1964L2165 1964L2169 1957L2173.8 1959.8L2179.2 1964.2L2181.8 1968.8L2183 1968L2189 1975L2194 1977L2198 1982L2201 1982L2202 1980.5L2205.2 1978.5L2206.2 1975.8L2209.2 1972.5L2209.2 1964.8L2210.2 1963.5L2210.2 1960.8L2211.5 1959.5L2211.5 1956.8L2215.2 1954L2216.2 1954L2217.5 1951.5L2216.8 1950.2L2216.8 1948.5L2215.5 1947.2L2215.5 1944.5L2216.8 1943.2L2216.8 1941.5L2220.8 1933.5L2223 1930.2L2223 1928.5L2224 1926.5L2227.2 1924.2L2227.2 1921.5L2229.2 1917.2L2229.2 1914.5L2230.2 1913.2L2230.8 1910.8L2232 1909.8L2239.2 1909.8L2240.5 1910.8L2242.5 1910.8L2243.8 1911.8L2260.2 1911.8L2259.8 1911.2L2259.8 1908.5L2258.8 1907.2Z","lp":[2190.8,1941.5]},{"n":"Bellinzona","r":1,"p":"M2343.8 1782.2L2343.8 1783L2341.8 1784.2L2341.8 1793L2341 1794L2341.8 1795.2L2341.8 1798L2340.8 1799.2L2340.8 1803L2339.8 1804.2L2339.8 1806L2337.5 1808.2L2337.5 1813L2333.8 1815.8L2332.8 1815.8L2327.2 1818.8L2323.5 1818.8L2323 1819.2L2323 1823L2320.8 1824.2L2320.8 1826L2318.8 1829.2L2318 1829.8L2311.8 1829.8L2308.5 1826.8L2306.5 1826.8L2303.2 1824.8L2300.2 1824.8L2297 1822.8L2294 1822.8L2292.8 1821.8L2290.8 1821.8L2289.5 1820.8L2285.5 1820.8L2284.2 1819.8L2282.5 1819.8L2280.2 1817.8L2278.2 1817.8L2276.8 1820.2L2276.8 1822L2275.8 1824L2273.5 1826.2L2272 1826.8L2269.8 1828.8L2267.8 1828.8L2266.5 1827.8L2264.8 1827.8L2263.5 1828.8L2261.5 1828.8L2261 1829.2L2261 1832L2259 1835.2L2259 1841L2257.8 1842.2L2257.8 1847L2260 1848L2264.2 1852.2L2265.2 1854.2L2265.2 1856L2266.2 1857.2L2266.2 1859L2268 1861L2269.8 1861.5L2271.5 1864.2L2271.5 1866.2L2274.5 1871.5L2274.5 1873.2L2277.8 1877.5L2277.8 1881.2L2278.8 1882.5L2278.8 1891.2L2279.2 1891.8L2287.5 1891.8L2289.2 1893.5L2289.2 1896.2L2290.8 1898.8L2296 1898.8L2298.2 1900.8L2299.8 1903.5L2300.8 1908.2L2301.8 1909.2L2302.5 1908.8L2305.2 1908.8L2306.5 1907.8L2309.5 1907.8L2310.8 1908.8L2312.8 1908.8L2316 1910.8L2319 1910.8L2321.2 1908.8L2324.2 1907.8L2328.5 1904.8L2339 1904.8L2340.5 1906.2L2342.8 1907.2L2346 1910.5L2349 1916.5L2349 1918.2L2348.2 1919.5L2351.2 1922.5L2351.2 1925.2L2355.5 1929.5L2355.5 1931.2L2356.5 1932.5L2356.5 1933.5L2357.8 1932.8L2362 1932L2365 1929L2372 1928L2374.8 1922.2L2378 1921L2380 1919L2386 1919L2389.5 1910L2394 1904L2394.8 1901.5L2400 1899L2402 1895L2409.8 1891.2L2413 1884L2407.2 1882.5L2398.5 1875.5L2393 1870L2391.8 1865.5L2381.8 1851.8L2363.2 1842.2L2362 1841L2356 1822L2352 1823L2350 1820L2353 1817L2354 1795L2350 1787L2344.8 1782.5Z","lp":[2331.8,1866.0]},{"n":"Vedeggio","r":3,"p":"M2342.8 1907.5L2341.2 1907L2339 1905L2328.5 1905L2324.2 1908L2321.2 1909L2319 1911L2316 1911L2312.8 1909L2310.8 1909L2309.5 1908L2306.5 1908L2305.2 1909L2302.5 1909L2298.8 1912.5L2296.5 1913.5L2293.8 1916L2289.5 1918L2287.8 1918L2284.2 1920L2282.5 1920L2278.8 1916.5L2276 1915L2271 1915L2269.8 1914L2267.8 1914L2264.5 1912L2243.8 1912L2242.5 1911L2240.5 1911L2239.2 1910L2232 1910L2231 1910.8L2230.5 1913.2L2229.5 1914.5L2229.5 1917.2L2227.5 1921.5L2227.5 1924.2L2224.2 1926.5L2223.2 1928.5L2223.2 1930.2L2221 1933.5L2217 1941.5L2217 1943.2L2215.8 1944.5L2215.8 1947.2L2217 1948.5L2217 1950.2L2217.8 1951.5L2216.2 1954.2L2215.2 1954.2L2211.8 1956.8L2211.8 1959.5L2210.5 1960.8L2210.5 1963.5L2209.5 1964.8L2209.5 1972.5L2210 1972L2212 1972L2213.2 1973L2216.2 1973L2218.2 1974L2220.5 1978.2L2225.2 1983.8L2227.5 1988.5L2230 1990L2234 1990L2235.2 1989L2236.8 1989.5L2238 1990.8L2240 1994.8L2240 1997.5L2243.2 2000.8L2243.2 2012.5L2241.2 2014.2L2238.5 2014.2L2238 2015.5L2234.2 2019L2234.5 2019.5L2233.8 2020.2L2234.8 2023.5L2236.8 2025.8L2236.8 2032.5L2238.8 2034.8L2240.2 2035.2L2242.5 2037.2L2243.5 2037.2L2244.8 2038.2L2246.5 2038.2L2249 2036.2L2251.5 2036L2250.2 2035.5L2250.2 2035L2252.5 2035.5L2252.2 2035L2253.5 2033.8L2253.5 2031.8L2254.5 2030.5L2254.5 2025.8L2253.5 2024.5L2253.5 2022.8L2254.5 2021.5L2254.5 2019.8L2252.2 2016.5L2252.2 2010.8L2251.2 2009.5L2251.2 2006.8L2253.5 2004.5L2254.5 2002.5L2254.5 2000.8L2255.2 2000L2257 2000L2258.8 1997.5L2258.8 1989.8L2260.8 1986.5L2260.8 1984.8L2259.2 1982L2257.5 1980.5L2257.5 1975.8L2260.8 1972.5L2260.8 1968.8L2262.8 1965.5L2263.8 1960.8L2264.5 1960L2271.8 1960L2274.5 1958.5L2279 1951L2283.5 1946.8L2286.5 1945.8L2287.5 1943.8L2290 1941.2L2291.8 1940.8L2294.2 1938.2L2294.2 1934.5L2297 1929.8L2299.8 1928.2L2304.5 1923.8L2306.5 1923.8L2310.8 1926.8L2312.8 1926.8L2314 1927.8L2317 1927.8L2318.2 1928.8L2321 1928.8L2324.5 1930.8L2327.2 1930.8L2328.5 1929.8L2330.5 1929.8L2331.8 1930.8L2333.8 1930.8L2335 1931.8L2336.8 1931.8L2338 1930.8L2339 1930.8L2341.5 1926.2L2342 1923.8L2346.5 1919.8L2348.2 1919.8L2348 1919.2L2348.8 1918.2L2348.8 1916.5L2345.8 1910.5Z","lp":[2249.8,1938.2]},{"n":"Capriasca","r":3,"p":"M2348.2 1920L2345.8 1920.5L2341.8 1924.5L2341.8 1926.2L2339.8 1930.2L2336.8 1932L2335 1932L2333.8 1931L2331.8 1931L2330.5 1930L2328.5 1930L2327.2 1931L2324.5 1931L2321 1929L2318.2 1929L2317 1928L2314 1928L2312.8 1927L2310.8 1927L2306.5 1924L2304.5 1924L2299.8 1928.5L2297.2 1929.8L2294.5 1934.5L2294.5 1938.2L2291.8 1941L2290 1941.5L2287.8 1943.8L2286.5 1946L2283.5 1947L2279.2 1951L2278.8 1952.5L2276.8 1954.8L2275.8 1957.5L2274.5 1958.8L2271.8 1960.2L2264.5 1960.2L2264 1960.8L2263 1965.5L2261 1968.8L2261 1972.5L2257.8 1975.8L2257.8 1980.5L2260 1982.8L2261 1984.8L2261 1986.5L2259 1989.8L2259 1997.5L2257.8 1998.8L2257.2 2000.2L2259 2001.8L2259 2003.5L2261 2005.8L2261 2007.5L2262 2008.8L2262 2010.5L2262.8 2011.5L2264.5 2012L2269.8 2009L2271 2009L2272.2 2007.5L2275 2006L2276 2006L2281.5 2009L2283.2 2009L2284.2 2008.2L2284.8 2006.8L2286 2005.5L2286 2002.8L2288 1999.5L2288 1992.8L2289.8 1990L2292.8 1990L2294.8 1989L2296.5 1986.5L2296.5 1982.8L2297.2 1982L2299 1982L2302.5 1980L2304.2 1980L2308.8 1976L2310.8 1975L2312.8 1975L2314.2 1973.5L2314.8 1971L2319.5 1967.5L2319.5 1962.8L2321.5 1959.5L2320.5 1954.8L2322.5 1950.8L2323.8 1949.5L2323.8 1946.8L2325.2 1943.8L2328.5 1941.8L2330.5 1941.8L2331.8 1940.8L2339 1940.8L2344.2 1936.8L2345.2 1936.8L2346.5 1935.8L2348.2 1935.8L2349.5 1934.8L2352.5 1934.8L2353.8 1936.2L2356.2 1933.8L2356.2 1932.5L2355.2 1931.2L2355.2 1929.5L2351 1925.2L2351 1922.5Z","lp":[2300.0,1959.2]},{"n":"Alto Malcantone","r":3,"p":"M2210 1972.2L2207 1975L2205.5 1978.5L2203.5 1980.2L2202 1980.8L2201 1982.2L2203 1996L2196.2 2008.8L2190 2006L2186 2011L2200.8 2017.5L2200 2017.8L2190 2014L2189 2016.8L2187 2016L2185.5 2023.2L2188 2025L2190 2025L2193.2 2027L2194.2 2027L2199.5 2031L2201.2 2031.5L2204.8 2035L2205.2 2036.8L2207 2038.2L2208.2 2040.8L2211.8 2042.8L2215.5 2046.8L2218 2047.8L2220.5 2050.2L2221.5 2050.2L2223 2052.8L2223.8 2053.2L2226.8 2053.2L2228 2054.2L2232 2054.2L2233 2053.5L2234 2051.2L2236 2049.5L2236.5 2048L2241.2 2043.5L2241.8 2042L2243.5 2040.5L2244.5 2038.5L2238.8 2035L2236.5 2032.5L2236.5 2025.8L2233.5 2021.5L2234 2019L2237.8 2015.5L2238.5 2014L2241.2 2014L2243 2012.5L2243 2000.8L2239.8 1997.5L2239.8 1994.8L2236.8 1989.8L2235.2 1989.2L2234 1990.2L2230 1990.2L2228 1989.2L2226 1986.5L2224.5 1983L2219.8 1977.5L2218.2 1974.2L2216.2 1973.2L2213.2 1973.2L2212 1972.2Z","lp":[2219.2,2006.5]},{"n":"Medio Malcantone","r":3,"p":"M2223.5 2053.2L2221.5 2050.5L2220.5 2050.5L2218 2048L2215.5 2047L2211.8 2043L2208.2 2041L2206.8 2038.2L2205 2036.8L2204.5 2035L2201.2 2031.8L2199.5 2031.2L2194.2 2027.2L2193.2 2027.2L2190 2025.2L2188 2025.2L2185.8 2023.2L2184.8 2025.5L2180 2032L2169.8 2036.2L2164 2046L2164.5 2046.8L2161.8 2050.5L2157 2069L2160 2069L2161.2 2066L2173.5 2068L2176 2067L2180 2070L2189 2070L2191 2072L2193.5 2072.8L2194.2 2073.8L2194.8 2072.8L2197 2071.8L2205 2063.8L2206.8 2063.2L2212.2 2059.2L2213.2 2059.5L2214.8 2056.5L2215 2058.5L2216.2 2057.2L2217.2 2057.2L2219.5 2055.2Z","lp":[2189.5,2049.8]},{"n":"Basso Malcantone","r":3,"p":"M2226.8 2053.5L2222.8 2053.5L2217.2 2057.5L2215.5 2058L2214.8 2059.2L2213.2 2060L2212.2 2059.5L2206.8 2063.5L2205.8 2063.5L2197 2072L2194.8 2073L2194.2 2074L2195 2076L2197 2076.2L2197 2080L2199.5 2080.8L2201 2084L2208 2090L2211 2086L2215 2085L2218 2089L2216 2092L2216 2096L2221.8 2098L2227.8 2095.2L2229 2093L2225 2087L2229 2084L2231 2084L2232 2082L2232 2067.8L2234 2064L2236.8 2065L2236.5 2063L2233.5 2059.8L2233.5 2058L2231.5 2055L2231.8 2054.5L2228 2054.5Z","lp":[2211.0,2074.2]},{"n":"Lugano","r":3,"p":"M2322 2054L2314 2057L2310 2061L2295 2068L2290 2073.5L2291.8 2073.2L2296 2076.2L2297 2076.2L2299.2 2078.2L2302.2 2078.2L2303 2079.2L2303.2 2075L2306.8 2076L2311 2075L2313 2072L2314 2067L2315 2066L2317.8 2067L2321 2065L2321.2 2062L2325 2061ZM2352.5 1935L2349.5 1935L2348.2 1936L2346.5 1936L2345.2 1937L2344.2 1937L2339 1941L2331.8 1941L2330.5 1942L2328.5 1942L2325.5 1943.8L2324 1946.8L2324 1949.5L2322.8 1950.8L2320.8 1954.8L2321.8 1959.5L2319.8 1962.8L2319.8 1967.5L2318.8 1968.8L2317 1969.2L2315 1971L2314.5 1973.5L2312.8 1975.2L2310.8 1975.2L2308.8 1976.2L2304.2 1980.2L2302.5 1980.2L2299 1982.2L2297.2 1982.2L2296.8 1982.8L2296.8 1986.5L2294.8 1989.2L2292.8 1990.2L2289.8 1990.2L2288.2 1992.8L2288.2 1999.5L2286.2 2002.8L2286.2 2005.5L2284 2008.8L2281.5 2009.2L2276 2006.2L2275 2006.2L2272.2 2007.8L2271 2009.2L2269.8 2009.2L2264.5 2012.2L2263.5 2012.2L2261.8 2010.5L2260.8 2005.8L2258.8 2003.5L2258.8 2001.8L2257 2000.2L2255.2 2000.2L2254.8 2000.8L2254.8 2002.5L2253.8 2004.5L2251.5 2006.8L2251.5 2009.5L2252.5 2010.8L2252.5 2016.5L2254.8 2019.8L2254.8 2021.5L2253.8 2022.8L2253.8 2024.5L2254.8 2025.8L2254.8 2030.5L2253.8 2031.8L2253.8 2033.8L2252.5 2035.2L2254.8 2036L2255 2036.8L2251.8 2036L2249 2036.5L2246.5 2038.5L2244.8 2038.5L2243.8 2040.5L2242 2042L2241.5 2043.5L2236.8 2048L2236.2 2049.5L2234.2 2051.2L2233.2 2053.5L2231.8 2054.8L2233.8 2058L2233.8 2059.8L2236.8 2063L2237 2065L2241 2062L2244 2066L2235 2087.8L2237 2092L2238 2099L2240 2101L2239 2102.8L2240 2107L2239 2108.8L2236 2122.2L2237 2125L2247 2134L2250 2133L2256.2 2125.8L2261.8 2117.5L2266.8 2105.5L2267.5 2104.8L2277.5 2102L2271 2100L2269 2097L2270 2088L2275 2079L2276 2073.5L2275 2072L2275 2068L2269 2063L2271 2053.2L2276 2052L2279 2054L2279.8 2051.5L2283 2050L2287 2055L2292 2056L2301 2051L2308 2050L2321 2038L2315.8 2031.8L2310.8 2027.8L2310 2026.2L2311 2018L2316 2012L2316 2005L2320 2002L2324.5 2001.8L2332 1996L2335 1996L2339 1992L2346.5 1994L2355 1992L2358 1990L2359 1987.2L2359 1979L2362.2 1975.8L2366 1968.5L2365 1963.8L2353 1937.2L2353.5 1936ZM2253 2084.2L2253.2 2085.2L2252 2090L2249.8 2092.2L2249.5 2091.8Z","lp":[2342.2,1965.8]},{"n":"Mendrisio","r":4,"p":"M2291.8 2073.5L2289.8 2074L2289 2079.2L2290 2084L2292 2085L2289.2 2093.5L2288.8 2094L2285 2094L2284 2093L2282 2101.8L2277.8 2102.2L2280.5 2102.8L2283 2107L2282 2116L2284 2117L2284 2122L2288 2125L2290 2125.2L2290 2131L2296 2137L2294.2 2148L2293.5 2149.2L2291 2150L2287 2147.8L2288 2144L2286 2141L2286 2132L2279 2125.8L2271 2120L2267 2125L2263.8 2125.2L2257.2 2136.8L2249 2142L2255 2152L2255 2155.2L2253 2160L2254 2161L2255 2164L2256.8 2164L2260 2170.8L2262 2185.2L2264 2189L2267.8 2185.2L2270 2189L2260.8 2195.2L2249.2 2213.5L2248 2226L2253 2222L2259 2222L2259 2221L2261 2219L2262 2217L2273 2212L2275.8 2213L2277.8 2213L2278 2214L2281.8 2215.8L2282 2219L2285.8 2220.8L2288 2223L2291 2222L2292.2 2219L2296 2219L2299 2216L2302 2219L2302 2220L2305.2 2221L2304.8 2220.5L2306.8 2218.2L2310 2212.5L2308.5 2209.8L2305.2 2207L2304.8 2205.5L2306.8 2202.2L2306.8 2200.5L2311 2196.2L2311 2192.2L2312 2191L2312 2188.2L2314.5 2187L2317 2184.5L2318 2184.5L2321.2 2182.5L2323.2 2182.5L2326.5 2180.5L2328.5 2181.5L2330.8 2181.2L2326.2 2176.8L2324.8 2173.2L2322.5 2171L2321 2167.5L2319 2165.8L2318 2165.8L2316.5 2164.2L2314.2 2163.2L2313.2 2162L2313.2 2159.2L2315.2 2155L2315.2 2150.2L2314.2 2149L2314.2 2146.2L2312 2143L2312 2139.2L2316.2 2137L2317 2135L2315.2 2132L2315.2 2128.2L2318.5 2125L2321.2 2124L2322 2119.8L2322 2117L2320 2115L2317 2114L2315 2111L2318 2106L2317 2104.2L2316 2094L2302 2089L2298 2085L2298 2083L2299 2084L2300 2084L2301 2083L2302 2084L2303 2083L2302.8 2079L2302.2 2078.5L2299.2 2078.5L2297.8 2077L2296 2076.5Z","lp":[2287.5,2172.8]},{"n":"Valle di Muggio","r":4,"p":"M2319.2 2124.8L2315.5 2128.2L2315.5 2132L2317.2 2135L2316.5 2137L2312.2 2139.2L2312.2 2143L2314.5 2146.2L2314.5 2149L2315.5 2150.2L2315.5 2155L2313.5 2159.2L2313.5 2162L2314.2 2163L2315.8 2163.5L2318 2165.5L2319 2165.5L2321.2 2167.5L2322.8 2171L2325 2173.2L2326.5 2176.8L2330.8 2180.5L2330.8 2181.5L2332.5 2181.5L2333.8 2182.5L2335.8 2182.5L2337 2183.5L2339 2183.5L2340.2 2184.5L2344.2 2184.5L2345 2185.8L2345 2185L2347 2183L2346 2181L2348 2179L2354 2178L2356.8 2172.2L2362 2169L2363 2165L2361 2163L2362 2162L2364 2162L2366.5 2158.5L2369 2157L2368 2155.2L2369 2153L2367.8 2152L2361.2 2155L2360 2148.8L2361 2145L2360 2143L2357.8 2141L2355 2142L2354.8 2143.8L2354 2142.8L2355 2141L2348.5 2138.2L2348 2137.5L2349 2133L2341.2 2134L2341 2132L2337 2127L2328 2128L2325 2126L2321.2 2126L2321.2 2124.2Z","lp":[2340.5,2159.0]},{"n":"Chiasso","r":4,"p":"M2344.2 2184.8L2340.2 2184.8L2339 2183.8L2337 2183.8L2335.8 2182.8L2333.8 2182.8L2332.5 2181.8L2328.5 2181.8L2326.5 2180.8L2323.2 2182.8L2321.2 2182.8L2318 2184.8L2317 2184.8L2314.5 2187.2L2312.2 2188.2L2312.2 2191L2311.2 2192.2L2311.2 2196.2L2307 2200.5L2307 2202.2L2305 2205.5L2305.5 2207L2308.8 2209.8L2310.2 2212.5L2307 2218.2L2305 2220.5L2307 2221L2307 2223.2L2304 2231.8L2305 2233L2308 2232L2312 2235L2319.8 2237L2326 2233L2331.2 2233.8L2333 2231L2330.2 2229.8L2333 2224.2L2333 2222L2335 2219L2333 2215.2L2333 2213.2L2335 2212L2337 2208L2339 2208L2341.8 2202.2L2344 2202L2342.2 2201L2344 2200L2344 2198.8L2342 2191.8L2344 2187L2345 2186Z","lp":[2326.2,2197.5]}],"reg":[{"p":"M1932.5 1608.5L1926 1615L1926 1617L1929 1618.2L1928 1624L1924 1626L1923 1627.8L1925.5 1633L1925.5 1634.5L1923 1637L1923 1640.2L1924 1643L1927.2 1645.2L1930.8 1650.5L1928 1657.8L1928 1660L1932.5 1666.2L1932.5 1667.8L1926 1676L1930 1682L1931 1694.2L1932.8 1700.2L1929 1704L1929 1706L1927 1709L1929 1714.8L1929 1726.2L1929.8 1729.5L1927 1734L1923 1735L1921.5 1741.2L1915 1743L1914 1746.5L1914 1752L1912 1755L1912.2 1758.2L1908 1760L1905 1763L1909 1771L1909 1775L1920 1788L1923.5 1796.5L1923.5 1798.2L1919 1801L1919 1804L1915 1808.2L1917 1813L1930.2 1818.5L1932.8 1827.5L1934 1829L1940 1832L1950.2 1833L1957 1836L1963 1841L1971 1840.2L1978 1843.2L1981 1857.2L1984 1864L1993 1869L1993.8 1874.2L1993 1875L2000.2 1877.2L2004 1884L2007 1896L2010 1899L2013.2 1898.2L2016.8 1898.8L2017.5 1901.5L2017 1904L2028 1905.2L2027.8 1907L2025 1907L2025.8 1911L2022 1913L2021 1918L2023 1918L2028.8 1924.8L2033 1928L2033 1934.5L2034 1939L2058.8 1936.5L2065 1944L2066 1947L2074.8 1951L2078 1949L2080.8 1949L2083 1954L2086 1957L2090 1957L2091.2 1958L2093.2 1956.8L2097.8 1949.2L2101 1947L2102 1942L2105 1939L2104.2 1936L2107.8 1926.5L2117 1913L2133.8 1905.8L2137 1905.2L2139 1906L2140.2 1904.8L2141.5 1904.8L2146 1910L2153.8 1913L2159 1912L2161 1909L2166 1908L2167 1906L2167 1894.8L2165.2 1888.2L2171.2 1887L2181.5 1883.2L2186.8 1878.2L2190.5 1878.8L2199.8 1892.8L2202 1892.8L2202 1893.8L2201 1894L2201 1896L2202 1896.2L2202 1897.2L2201 1898L2202.2 1898.8L2202 1900L2205.5 1901.5L2205.2 1902.8L2202 1904L2203.5 1907.5L2199 1912L2193 1913L2189.5 1916.2L2174 1920L2163.2 1926.8L2155 1935L2153 1935L2137.8 1952.2L2134 1954L2137 1957L2143 1958L2153 1964L2165 1964L2168.5 1957.8L2170 1957.5L2179.2 1964.2L2181.8 1968.8L2183.5 1968.5L2189 1975L2194 1977L2198 1982L2201 1982L2202 1980.5L2205.2 1978.5L2206.2 1975.8L2209.2 1972.5L2209.2 1964.8L2210.2 1963.5L2210.2 1960.8L2211.5 1959.5L2211.5 1956.8L2215.2 1954L2216.2 1954L2217.5 1951.5L2216.8 1948.5L2215.5 1947.2L2215.5 1944.5L2216.8 1943.2L2216.8 1941.5L2223 1930.2L2224 1926.5L2227.2 1924.2L2227.2 1921.5L2228.2 1920.2L2229.2 1914.5L2231.2 1910.2L2239.2 1909.8L2243.8 1911.8L2264.5 1911.8L2271 1914.8L2276 1914.8L2282.5 1919.8L2284.2 1919.8L2293.8 1915.8L2301.5 1909.5L2298 1900.8L2296 1899L2290.8 1899L2289 1896.2L2289 1893.5L2288.2 1892.5L2279.2 1892L2278.5 1891.2L2278.5 1882.5L2277.5 1881.2L2277.5 1877.5L2274.2 1873.2L2274.2 1871.5L2271.2 1866.2L2271.2 1864.2L2270.2 1862.2L2268 1861.2L2266 1859L2264 1852.2L2260 1848.2L2257.5 1847L2257.5 1842.2L2258.8 1841L2258.8 1835.2L2260.8 1832L2261.2 1828.8L2259.8 1828L2258.8 1825.2L2257 1823.8L2253 1823.8L2248.8 1820.8L2246.8 1820.8L2244 1818L2244 1816.2L2248.2 1809L2248.2 1805.2L2245.5 1802.8L2243 1802.2L2239.8 1799L2239.8 1796.2L2239 1795.2L2239.8 1793L2239.8 1787.2L2238.2 1784.2L2235.5 1782.8L2233.5 1778.8L2234.5 1765L2235.5 1763.8L2235.5 1761L2237.8 1758.8L2237.8 1756L2235 1752.5L2230.8 1750.5L2228 1750.5L2223.5 1752.5L2220.5 1752.5L2218.2 1745.2L2214.5 1743L2210.8 1738L2207.8 1736.5L2202.8 1736.5L2201.5 1737.5L2198.5 1737.5L2193.5 1732.8L2193.5 1731L2195.2 1728.2L2201 1721.8L2201 1720L2203 1715.8L2203 1710L2201.5 1708.5L2199.5 1708.5L2195.8 1705.8L2195.8 1703.8L2193 1701.2L2189.8 1695.8L2182.5 1692.2L2182 1686.8L2181 1685.5L2181 1682.8L2179.5 1679.2L2170.5 1674.8L2169 1672L2167 1670.2L2163 1670.2L2161.8 1669.2L2155.5 1668.2L2151.2 1666.2L2148 1667L2143.8 1664.2L2140.8 1664.2L2137.5 1662.2L2133.5 1662.2L2131.2 1658L2128 1655.2L2122 1655.2L2120.8 1654.2L2119.2 1651.5L2119.2 1647.8L2118 1646.5L2117 1633.8L2114.5 1632.2L2111.5 1632.2L2109.5 1631.2L2107.5 1629.2L2105.8 1624.5L2096 1618.2L2096 1610.5L2098.2 1608.2L2098.2 1600.5L2095 1596.2L2095 1593.5L2091 1587.5L2087.2 1587L2086 1586L2081 1587L2079.8 1586L2078 1586L2071.5 1581L2068.5 1581L2067.2 1580L2064.2 1580L2063 1581L2054.8 1580L2044.2 1571L2041.2 1571L2032.5 1566L2025.5 1565L2023.2 1563L2011.8 1563L2008.8 1564.8L2007.2 1568.2L2005.2 1570L2002.5 1570L1998 1572L1993.5 1572.5L1992.5 1574.5L1992.5 1584.2L1990.2 1586.5L1988.8 1590L1982.2 1595L1979.5 1595.5L1976 1593L1974 1593L1970.8 1590L1968.8 1590L1960.2 1597L1957.2 1597L1956 1598L1949 1598L1943.8 1601L1943.2 1603.2L1940.2 1606Z"},{"p":"M2343.8 1782.2L2343.8 1783L2341.8 1784.2L2341.8 1793L2341 1794L2341.8 1795.2L2341.8 1798L2340.8 1799.2L2340.8 1803L2339.8 1804.2L2339.8 1806L2337.5 1808.2L2337.5 1813L2333.8 1815.8L2327.2 1818.8L2323.5 1818.8L2323 1823L2320.8 1824.2L2320.8 1826L2318.8 1829.2L2311.8 1829.8L2308.5 1826.8L2306.5 1826.8L2303.2 1824.8L2300.2 1824.8L2297 1822.8L2294 1822.8L2289.5 1820.8L2285.5 1820.8L2284.2 1819.8L2282.5 1819.8L2280.2 1817.8L2278.2 1817.8L2275.8 1824L2273.5 1826.2L2269.8 1828.8L2264.8 1827.8L2261 1829.2L2261 1832L2259 1835.2L2259 1841L2257.8 1842.2L2257.8 1847L2260 1848L2264.2 1852.2L2266.2 1859L2268 1861L2269.8 1861.5L2271.5 1864.2L2271.5 1866.2L2274.5 1871.5L2274.5 1873.2L2277.8 1877.5L2279.2 1891.8L2288.2 1892.2L2289.2 1893.5L2289.2 1896.2L2290.8 1898.8L2296 1898.8L2298.2 1900.8L2299.8 1903.5L2300.8 1908.2L2301.8 1909.2L2305.2 1908.8L2306.5 1907.8L2309.5 1907.8L2316 1910.8L2319 1910.8L2328.5 1904.8L2339 1904.8L2346 1910.5L2349 1916.5L2348.2 1919.5L2351.2 1922.5L2351.8 1926L2355.5 1929.5L2356.5 1933.5L2362 1932L2365 1929L2372 1928L2374.8 1922.2L2378 1921L2380 1919L2386 1919L2389.5 1910L2394 1904L2394.8 1901.5L2400 1899L2402 1895L2409.8 1891.2L2413 1884L2407.2 1882.5L2398.5 1875.5L2393 1870L2391.8 1865.5L2381.8 1851.8L2363.2 1842.2L2362 1841L2356 1822L2352 1822.8L2350.5 1820.8L2350.5 1819.5L2353 1817L2354 1795L2350 1787Z"},{"p":"M2337.2 1813L2337.2 1808.2L2339.5 1806L2339.5 1804.2L2340.5 1803L2340.5 1799.2L2341.5 1798L2341.5 1784.2L2344 1782L2339.8 1773.2L2337.2 1761L2341.2 1757.8L2347.8 1748.5L2351 1741.2L2349 1736L2344 1731L2343.2 1729L2343.5 1727.2L2347 1723L2345 1719.2L2346.2 1712L2349 1711.2L2355 1706L2359 1706L2362 1698.2L2364 1682L2358.5 1667.5L2358.2 1664.8L2360 1659L2364 1656L2360 1651L2360 1649L2366.8 1645.2L2368 1642L2358 1623L2357 1612.8L2360.2 1605.2L2362 1595L2355 1585L2354.8 1579.8L2346 1575L2338.2 1579L2333 1579L2328 1575.8L2327.8 1574.2L2329 1573L2328.2 1570.5L2322.2 1565.2L2323 1562.8L2320 1556L2315.2 1553.2L2311 1547L2311 1537.5L2309 1529L2306.8 1527.5L2306.2 1526L2306.5 1524.8L2310 1523L2310 1518.5L2308.2 1508L2311 1501.2L2310.2 1498.5L2313 1495L2313 1490.8L2314.8 1485.5L2318.2 1480.5L2319.8 1474.5L2324 1473L2323 1468L2317 1463L2317 1457L2312 1457L2308 1454L2305 1454L2297 1446L2288 1446L2282 1449L2275.2 1454.8L2270.5 1454L2268 1454.5L2266 1447.5L2268 1438.8L2263.8 1427.8L2260 1426L2259 1434L2253.2 1438.8L2240 1435L2230.5 1442.5L2228 1446.2L2230.2 1452.5L2236.5 1461.2L2236.5 1462.2L2235 1463L2235.8 1466.2L2228 1474L2221 1476L2217 1480L2211 1481L2209 1484L2200 1486L2187.2 1495.8L2179.2 1495L2177 1488L2158.8 1495.8L2157 1495.8L2123.2 1484L2118 1488L2114 1488L2107 1483L2101 1488.2L2098.8 1488.8L2092.2 1487L2091 1484L2086.8 1480L2083.5 1481L2078 1481L2075.5 1482.8L2072.8 1482L2065.5 1484.8L2060 1488L2057.5 1493.2L2048 1496.8L2045 1496.8L2041 1495.8L2040 1488L2036.5 1484.8L2029 1483L2026.8 1487L2013 1488L2007 1485L2001 1478L1995.2 1481L1984 1480L1977 1476L1975 1478L1972 1478L1969 1481L1967.8 1485L1965 1485L1965 1496L1960 1504L1964.8 1522.8L1964.5 1524.2L1940 1531L1936 1535L1936 1538L1932.5 1540.5L1924.2 1551.8L1918 1555L1913 1566.8L1905 1566L1896.5 1570.8L1893 1569L1890 1571L1884 1571L1882 1569L1878 1569L1879 1579L1874 1588L1877.5 1594L1877.5 1595.2L1873 1598L1873.8 1601.2L1871 1604.2L1873 1611L1876.2 1611L1878.8 1612L1881 1609L1885 1609L1889 1605L1894.2 1604.2L1898 1602L1905.8 1599.8L1909.8 1599.2L1910 1600L1910.2 1599L1915 1599L1918 1601L1920 1605L1920 1608L1926 1612L1926 1614.8L1933.2 1607.8L1938.2 1606.8L1941 1605.2L1943 1603.2L1943 1601.5L1949 1597.8L1956 1597.8L1957.2 1596.8L1960.2 1596.8L1968.8 1589.8L1970.8 1589.8L1974 1592.8L1976 1592.8L1980.2 1595.8L1985.5 1591.8L1987.2 1591.2L1989 1589.2L1990 1586.5L1992.2 1584.2L1992.2 1574.5L1994 1571.8L1998 1571.8L2002.5 1569.8L2005.2 1569.8L2007 1568.2L2008.5 1564.8L2011.8 1562.8L2023.2 1562.8L2025.5 1564.8L2032.5 1565.8L2041.2 1570.8L2044.2 1570.8L2054.8 1579.8L2057.8 1579.8L2059 1580.8L2067.2 1579.8L2068.5 1580.8L2071.5 1580.8L2078 1585.8L2079.8 1585.8L2081 1586.8L2083 1586.8L2084.2 1585.8L2090.2 1586.8L2095.2 1593.5L2095.2 1596.2L2098.5 1600.5L2098.5 1608.2L2096.2 1610.5L2096.2 1618.2L2105.8 1624.2L2107.8 1629.2L2109.5 1631L2111.5 1632L2114.5 1632L2117.2 1633.8L2118.2 1646.5L2119.5 1647.8L2119.5 1651.5L2121 1654.2L2122 1655L2128 1655L2131.5 1658L2133.5 1662L2137.5 1662L2140.8 1664L2143.8 1664L2148.2 1667L2151.2 1666L2152.5 1667L2158.5 1668L2163 1670L2167 1670L2169.2 1672L2170.5 1674.5L2179.5 1679L2181.2 1682.8L2181.2 1685.5L2182.2 1686.8L2182.8 1692.2L2186 1694L2187.8 1694L2189.8 1695.5L2193.2 1701.2L2196 1703.8L2196 1705.8L2199.5 1708.2L2201.5 1708.2L2203.2 1710L2203.2 1715.8L2202.2 1717L2201.2 1721.8L2195.5 1728.2L2193.8 1731L2193.8 1732.8L2198.5 1737.2L2201.5 1737.2L2202.8 1736.2L2207.8 1736.2L2210.8 1737.8L2214.5 1742.8L2216.2 1743.2L2218.5 1745.2L2220.5 1752.2L2223.5 1752.2L2228 1750.2L2230.8 1750.2L2236.2 1753.2L2238 1756L2238 1758.8L2235.8 1761L2235.8 1763.8L2234.8 1765L2233.8 1778.8L2235.8 1782.8L2238.5 1784.2L2240 1787.2L2240 1793L2239 1794.2L2240 1796.2L2240 1799L2243 1802L2245.5 1802.5L2248.5 1805.2L2248.5 1809L2244.2 1816.2L2244.2 1818L2246 1820L2248.8 1820.5L2253 1823.5L2257 1823.5L2259 1825.2L2260.5 1828.5L2263.5 1828.5L2264.8 1827.5L2269.8 1828.5L2275.5 1824L2277.5 1818.2L2278.2 1817.5L2280.2 1817.5L2282.5 1819.5L2284.2 1819.5L2285.5 1820.5L2289.5 1820.5L2294 1822.5L2297 1822.5L2300.2 1824.5L2303.2 1824.5L2306.5 1826.5L2308.5 1826.5L2311.8 1829.5L2318 1829.5L2320.5 1826L2320.5 1824.2L2322.8 1823L2322.8 1819.2L2323.5 1818.5L2327.2 1818.5L2333.8 1815.5Z"},{"p":"M2322 2054L2314 2057L2310 2061L2295 2068L2290 2073.5L2291.8 2073.2L2299.2 2078.2L2302.2 2078.2L2303 2079.2L2303.2 2075.2L2307.5 2076L2311 2075L2313 2072L2314 2067L2314.8 2066.2L2318.5 2066.8L2321 2065L2321.2 2062L2325 2061ZM2339 1905L2328.5 1905L2319 1911L2316 1911L2309.5 1908L2302.5 1909L2293.8 1916L2284.2 1920L2282.5 1920L2276 1915L2271 1915L2264.5 1912L2243.8 1912L2239.2 1910L2231.2 1910.5L2229.5 1914.5L2228.5 1920.2L2227.5 1921.5L2227.5 1924.2L2224.2 1926.5L2223.2 1930.2L2217 1941.5L2217 1943.2L2215.8 1944.5L2215.8 1947.2L2217 1948.5L2217.5 1952L2216.2 1954.2L2211.8 1956.8L2211.8 1959.5L2210.5 1960.8L2210.5 1963.5L2209.5 1964.8L2209.5 1972.5L2207 1975L2205.5 1978.5L2202 1980.8L2201 1982.2L2202.8 1996.5L2196.2 2008.5L2190 2006L2186 2011L2189.5 2012.5L2190 2014.2L2189 2016.5L2187 2016L2184.8 2025.5L2180 2032L2169.8 2036.2L2161.8 2050.5L2157 2069L2160 2069L2161 2066.2L2173.5 2068L2176.5 2067.2L2180 2070L2189 2070L2191 2072L2193.5 2072.8L2195 2076L2197 2076.2L2197 2080L2199.5 2080.8L2201 2084L2208 2090L2211 2086L2215 2085.2L2217.8 2088.8L2216 2092L2216 2096L2221.8 2098L2227.8 2095.2L2229 2093L2225.8 2088.2L2225.5 2086.8L2229 2084L2231 2084L2232 2082L2232 2067.8L2233.5 2064.8L2235 2064.2L2237 2065L2240.2 2062.5L2241.2 2062.5L2243.5 2065.2L2243.8 2066.8L2235 2087.8L2237 2092L2238 2099L2239.5 2100.5L2239 2103.5L2239.8 2105.8L2236 2122.2L2237 2125L2247 2134L2250 2133L2256.2 2125.8L2261.8 2117.5L2266.8 2105.5L2277.5 2102L2271 2100L2269 2097L2270 2088L2275 2079L2276 2073.5L2275 2072L2275 2068L2269.2 2063.2L2271 2053.2L2276.5 2052.2L2279 2054L2280.5 2050.8L2283.2 2050.2L2287 2055L2292 2056L2301 2051L2308 2050L2321 2038L2310 2026.2L2311 2018L2316 2012L2316 2005L2320 2002L2324.5 2001.8L2332 1996L2335 1996L2338.8 1992.2L2346.5 1994L2355 1992L2358.2 1989.5L2359 1987.2L2359 1979L2362.2 1975.8L2366 1969L2365.2 1964.8L2353.2 1937.8L2353.2 1936.8L2356.2 1933.8L2355.2 1929.5L2351.5 1926L2351 1922.5L2348.2 1920L2348.8 1916.5L2345.8 1910.5Z"},{"p":"M2290.2 2073.5L2289 2080.5L2289.8 2083.5L2291.8 2085L2289.2 2093.5L2285 2094L2284 2093L2282 2101.8L2277.8 2102.2L2280.5 2102.8L2283 2107L2282 2116L2284 2117L2284 2122L2288 2125L2290 2125.2L2290 2131L2295.8 2136.8L2294.2 2148L2293.5 2149.2L2290.5 2149.8L2287.2 2148L2288 2144L2286 2141L2286 2132L2279 2125.8L2271 2120L2267 2125L2263.8 2125.2L2257.2 2136.8L2249 2142L2255 2152L2255 2155.2L2253 2160L2255 2164L2257.2 2164.5L2260 2170.8L2262 2185.2L2264 2189L2267.2 2185.8L2268.2 2185.8L2269.5 2189.2L2260.8 2195.2L2249.2 2213.5L2248 2226L2253 2222L2259 2222L2259 2221L2262 2217L2272.5 2212.2L2277.8 2213L2278 2214L2281.8 2215.8L2282 2219L2285.8 2220.8L2288 2223L2291 2222L2292.2 2219L2296 2219L2298.5 2216.5L2299.5 2216.5L2302 2219L2302 2220L2307 2221L2307 2223.2L2304 2232L2305 2233L2308.5 2232.2L2312 2235L2320 2237L2325.5 2233.2L2331 2234L2333 2231L2331 2230.2L2331 2228.8L2333 2224.2L2333 2222L2335 2219L2333 2215.2L2333 2213.2L2335 2212L2337 2208L2339 2208L2341.8 2202.2L2344 2202L2343.2 2201.5L2344 2198.8L2342.2 2193.5L2342.2 2191.2L2345 2185L2347 2183L2346.2 2180.8L2348 2179L2354 2178L2356.8 2172.2L2362 2169L2363 2165L2361.5 2163.5L2361.5 2162.5L2364 2162L2366.5 2158.5L2369 2157L2368.2 2155.8L2369 2153L2367.8 2152L2361.2 2154.5L2360 2148.8L2361 2145L2360 2143L2358 2141L2355.2 2141.5L2348.5 2138.2L2349 2133L2341.2 2133.8L2341 2132L2337 2127L2328 2128L2325 2126L2321.2 2125.8L2322 2117L2320 2115L2317 2114L2315.5 2111.8L2318 2106L2317 2104.2L2316 2094L2302 2089L2298.2 2085.2L2298.2 2084.2L2300.5 2083.5L2302 2084L2303 2083L2302.8 2079L2299.2 2078.5L2293.8 2074.5Z"}]};/*TI_ZN_END*/
const TI_RC=['#5FA0F0','#C65BE0','#EE9B16','#1F86A6','#7BD24A'];
const TI_AL={'Locarnese e Vallemaggia':['Locarnese','Locarnese Vallemaggia'],'Tre Valli':['Tre valli','3 valli'],'Valli di Lugano':['Valli luganesi'],'Piano di Magadino':['Piano Magadino'],'Valle di Muggio':['Val di Muggio','Muggio'],'Sponda destra':['Sponda destra del Verbano']};
let TIG=null;
function tiMix(hex,f){const n=parseInt(hex.slice(1),16),t=f>=0?255:0,a=Math.abs(f);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(v+(t-v)*a).toString(16).padStart(2,'0')).join('')}
function tiInit(){
  if(TIG)return TIG;
  const ti=DB.K.indexOf('TI'),byName=new Map();for(const c of DB.com)if(c.k===ti)byName.set(c.n,c);
  const subs=TI_GR.sub.map(s=>({n:s.n,r:s.r,coms:s.c.map(n=>byName.get(n)).filter(Boolean)}));
  const regs=TI_GR.reg.map(n=>({n,subs:[],coms:[]}));
  const of=new Map();
  subs.forEach((s,j)=>{s.i=j;regs[s.r].subs.push(j);regs[s.r].coms.push(...s.coms);s.coms.forEach(c=>of.set(c,s))});
  const fin=(g,col)=>{g.rings=[];for(const c of g.coms)for(const r of c.r)g.rings.push(r);g.b=bboxOf(g.rings);g.col=col;
    let sx=0,sy=0;for(const c of g.coms){sx+=c.c[0];sy+=c.c[1]}sx/=g.coms.length;sy/=g.coms.length;let best=g.coms[0],bd=1e9;for(const c of g.coms){const d=Math.hypot(c.c[0]-sx,c.c[1]-sy);if(d<bd){bd=d;best=c}}g.lp=best.c};
  regs.forEach((g,i)=>fin(g,TI_RC[i]));
  subs.forEach(s=>{const n=regs[s.r].subs.length,p=regs[s.r].subs.indexOf(s.i);fin(s,tiMix(TI_RC[s.r],n>1?-0.22+0.62*p/(n-1):0))});
  const zn=TI_ZN.zone.map((z,i)=>{const o={n:z.n,r:z.r,i,rings:parsePath(z.p),lp:z.lp};o.b=bboxOf(o.rings);return o});
  const zr=TI_ZN.reg.map(r=>parsePath(r.p));
  for(let r=0;r<regs.length;r++){const zs=zn.filter(o=>o.r===r),n=zs.length;let st=Math.max(1,Math.round(n/2));while(st>1&&(function g(a,b){return b?g(b,a%b):a})(st,n)!==1)st++;zs.forEach((o,p)=>{o.col=tiMix(TI_RC[r],n>1?-0.25+0.65*((p*st)%n)/(n-1):0)})}
  const seg=new Map();
  for(const c of byName.values())for(const r of c.r){const n=r.length/2;for(let i=0;i<n;i++){const j=(i+1)%n,x0=r[2*i],y0=r[2*i+1],x1=r[2*j],y1=r[2*j+1];if(x0===x1&&y0===y1)continue;const k=(x0<x1||(x0===x1&&y0<y1))?x0+','+y0+','+x1+','+y1:x1+','+y1+','+x0+','+y0;let a=seg.get(k);if(!a)seg.set(k,a=[]);a.push(c)}}
  const bs=[],br=[];
  for(const [k,a] of seg){if(a.length!==2)continue;const sa=of.get(a[0]),sb=of.get(a[1]);if(!sa||!sb||sa===sb)continue;const q=k.split(',').map(Number);bs.push(...q);if(sa.r!==sb.r)br.push(...q)}
  return TIG={regs,subs,zn,zr,of,bs:new Float32Array(bs),br:new Float32Array(br)};
}
function findTz(x,y){const g=tiInit();for(const o of g.zn){const b=o.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;let ins=false;for(const r of o.rings)if(inRing(r,x,y))ins=!ins;if(ins)return o}return null}
function findTi(x,y){const c=findCom(x,y);if(!c)return null;const g=tiInit(),s=g.of.get(c);return s?{s,c}:null}
function tiLines(ctx,H,arr,k,w,col){ctx.beginPath();for(let i=0;i<arr.length;i+=4){const sg=clipSeg(H,arr[i],arr[i+1],arr[i+2],arr[i+3]);if(!sg)continue;const p=applyH(H,sg[0],sg[1]),q=applyH(H,sg[2],sg[3]);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1])}ctx.lineWidth=w*k;ctx.strokeStyle=col;ctx.stroke()}
function tiFill(ctx,H,W,Hh,k,L){
  if(!L.tireg&&!L.tisub&&!L.tizon)return;const g=tiInit(),sub=!!L.tisub;
  if(L.tizon&&!sub){for(const o of g.zn){if(!visible(o.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,o.rings,H);ctx.fillStyle=o.col+'a6';ctx.fill('evenodd');ctx.lineWidth=1*k;ctx.strokeStyle='rgba(25,25,25,.85)';ctx.stroke()}
    ctx.beginPath();for(const r of g.zr)polyPath(ctx,r,H);ctx.lineWidth=2.4*k;ctx.strokeStyle='rgba(25,25,25,.92)';ctx.stroke();return}
  for(const o of sub?g.subs:g.regs){if(!visible(o.b,H,W,Hh))continue;ctx.beginPath();polyPath(ctx,o.rings,H);ctx.fillStyle=o.col+'a6';ctx.fill('evenodd')}
  ctx.lineCap='round';if(sub)tiLines(ctx,H,g.bs,k,1.1,'rgba(25,25,25,.85)');tiLines(ctx,H,g.br,k,2.4,'rgba(25,25,25,.92)');ctx.lineCap='butt';
}
function tiLabels(ctx,H,W,Hh,k,L){
  if(!L.tireg&&!L.tisub&&!L.tizon)return;const g=tiInit(),sub=!!L.tisub,zon=!!L.tizon&&!sub,fs=(zon?12:sub?13:16)*k,placed=[];
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.font=`700 ${fs}px Signika,sans-serif`;
  for(const o of zon?g.zn:sub?g.subs:g.regs){const q=proj(H,o.lp[0],o.lp[1]);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;const t=(sub||zon)?o.n:o.n.toUpperCase(),tw=ctx.measureText(t).width,r=[q[0]-tw/2,q[1]-fs/2,q[0]+tw/2,q[1]+fs/2];
    if(placed.some(p=>r[0]<p[2]&&r[2]>p[0]&&r[1]<p[3]&&r[3]>p[1]))continue;placed.push(r);ctx.lineWidth=fs*.28;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(t,q[0],q[1]);ctx.fillStyle='#fff';ctx.fillText(t,q[0],q[1])}
}
function tiLvl(){return S.tiLvl||'reg'}
function tiLayers(){applyLayers({tireg:tiLvl()==='reg'?1:0,tisub:tiLvl()==='sub'?1:0,tizon:tiLvl()==='zon'?1:0})}
function tiLegend(){const g=tiInit();return '<div style="margin-top:6px">'+g.regs.map(r=>`<div><i class="sw" style="background:${r.col}"></i>${r.n}</div>`).join('')+'</div><div class="note" style="margin-top:6px">Zone formate raggruppando i comuni (secondo l\'elenco SUPSI-ISPAT, adattato alle fusioni successive): servono a orientarsi.</div>'}
function tiIntro(){
  S.hl=null;S.marks=[];S.pinM=null;$('learn').hidden=false;$('rankBox').hidden=true;$('lBack').hidden=true;
  $('lName').textContent=tiLvl()==='reg'?'Le regioni del Ticino':tiLvl()==='sub'?'Le sotto-regioni del Ticino':'Le zone di dettaglio del Ticino';$('lSub').textContent='Tocca una zona sulla carta per leggerne il nome e i comuni.';$('lNote').textContent='';$('lLegend').innerHTML=tiLegend();
}
function tiTap(m){
  $('learn').hidden=false;$('hint').hidden=true;S.marks=[];S.pinM=m;const h=findTi(m[0],m[1]),g=tiInit();
  if(tiLvl()==='zon'){const z=findTz(m[0],m[1]);if(!z){S.hl=null;$('lName').textContent='Fuori dalle zone';$('lSub').textContent='';$('lNote').textContent='Tocca un punto dentro il Ticino (i laghi non fanno parte delle zone).'}else{S.hl={tr:z.rings,col:'rgba(255,255,255,.14)',line:'#1D1F1E'};$('lName').textContent=z.n;$('lSub').textContent='Regione: '+g.regs[z.r].n;$('lNote').textContent=h?'Comune toccato: '+h.c.n:''}$('lLegend').innerHTML=tiLegend();draw();return}
  if(!h){S.hl=null;$('lName').textContent='Fuori dal Ticino';$('lSub').textContent='';$('lNote').textContent='Tocca un punto dentro il Ticino.'}
  else if(tiLvl()==='reg'){const r=g.regs[h.s.r];S.hl={tr:r.rings,col:'rgba(255,255,255,.14)',line:'#1D1F1E'};$('lName').textContent=r.n;$('lSub').textContent='Sotto-regioni: '+r.subs.map(i=>g.subs[i].n).join(', ');$('lNote').textContent='Comune toccato: '+h.c.n}
  else{const s=h.s;S.hl={tr:s.rings,col:'rgba(255,255,255,.14)',line:'#1D1F1E'};$('lName').textContent=s.n;$('lSub').textContent='Regione: '+g.regs[s.r].n;$('lNote').textContent='Comuni: '+s.coms.map(c=>c.n).filter(n=>!/^C'za/.test(n)).join(', ')}
  $('lLegend').innerHTML=tiLegend();draw();
}
function tiItems(){const g=tiInit(),lv=tiLvl();return (lv==='reg'?g.regs:lv==='sub'?g.subs:g.zn).map((o,i)=>({t:'t',lv,g:i,name:o.n,alias:TI_AL[o.n]||[]}))}
function tiOf(it){const g=tiInit();return it.lv==='reg'?g.regs[it.g]:it.lv==='sub'?g.subs[it.g]:g.zn[it.g]}
function tiShowQ(q){const it=q.it;
  if(q.mode==='localizza')$('qText').textContent='Tocca sulla carta '+(it.lv==='reg'?'la regione':it.lv==='sub'?'la sotto-regione':'la zona')+': '+it.name;
  else{$('qText').textContent='Come si chiama '+(it.lv==='reg'?'questa regione?':it.lv==='sub'?'questa sotto-regione?':'questa zona?');S.hl={tr:tiOf(it).rings,col:'rgba(224,162,27,.55)',line:'#E0A21B'};answerUI(q)}}
function tiTapQ(q,m,tap){const it=q.it,g=tiInit();let ok=false,msg;
  if(it.lv==='zon'){const z=findTz(m[0],m[1]);if(!z)msg='No: hai toccato fuori dalle zone. La zona cercata ('+it.name+') è in verde.';else{ok=z.i===it.g;msg=ok?'Giusto! Quella è la zona: '+it.name+'.':'No: quella è '+z.n+'. Quella cercata ('+it.name+') è in verde.'}S.marks=[];finishQ(ok,msg,ok?[]:[tap]);return}
  const h=findTi(m[0],m[1]);
  if(!h)msg='No: hai toccato fuori dal Ticino. La zona cercata ('+it.name+') è in verde.';
  else{const gi=it.lv==='reg'?h.s.r:h.s.i,got=it.lv==='reg'?g.regs[h.s.r].n:h.s.n;ok=gi===it.g;msg=ok?'Giusto! Quella è la zona: '+it.name+'.':'No: quella è '+got+'. Quella cercata ('+it.name+') è in verde.'}
  S.marks=[];finishQ(ok,msg,ok?[]:[tap])}



/* ================= MODULO FIUMI (Ticino) ================= */
for(const c of DB.riv){const ps=parsePath(c.p);let lp=ps[0];for(const q of ps)if(q.length>lp.length)lp=q;c.pts=lp;c.r=ps.map(p=>{const n=p.length/2,r=new Float32Array(p.length*2);r.set(p);for(let i=0;i<n;i++){r[2*(n+i)]=p[2*(n-1-i)];r[2*(n+i)+1]=p[2*(n-1-i)+1]}return r});c.b=bboxOf(c.r);delete c.p}
const FI_ART={Ticino:'il Ticino',Maggia:'la Maggia',Verzasca:'la Verzasca',Brenno:'il Brenno',Bavona:'la Bavona',Isorno:"l'Isorno",Melezza:'la Melezza',Morobbia:'la Morobbia',Vedeggio:'il Vedeggio',Cassarate:'il Cassarate',Magliasina:'la Magliasina',Breggia:'la Breggia',Laveggio:'il Laveggio',Calancasca:'la Calancasca',Moesa:'la Moesa',Tresa:'la Tresa'};
const FI_VAL={Ticino:['Bedretto','Leventina','Riviera','Piano di Magadino'],Maggia:['Lavizzara','Maggia'],Verzasca:['Verzasca'],Brenno:['Blenio'],Bavona:['Bavona'],Isorno:['Onsernone'],Melezza:['Centovalli'],Morobbia:['Morobbia'],Vedeggio:['Piana del Vedeggio'],Cassarate:['Colla'],Magliasina:['Malcantone'],Breggia:['Muggio'],Laveggio:['Mendrisiotto'],Calancasca:['Calanca'],Moesa:['Mesolcina'],Tresa:[]};
const FI_ALLVAL=['Bavona','Bedretto','Blenio','Calanca','Centovalli','Colla','Isone','Lavizzara','Leventina','Maggia','Malcantone','Mendrisiotto','Mesolcina','Morobbia','Muggio','Onsernone','Piana del Vedeggio','Piano di Magadino','Riviera','Verzasca'];
const FI_INFO={Ticino:'È il fiume principale del cantone: nasce in alto, in Val Bedretto, scende per la Leventina e la Riviera, attraversa il Piano di Magadino e sfocia nel Lago Maggiore.',Maggia:'Scende dalla Vallemaggia e sfocia nel Lago Maggiore vicino a Locarno: con il materiale che trasporta ha formato il delta di Locarno.',Verzasca:'Scorre nella Valle Verzasca (con il Lago di Vogorno) e sfocia nel Lago Maggiore a Tenero.',Brenno:'Scende dalla Val Blenio e confluisce nel Ticino a Biasca.',Bavona:'Scorre nella Val Bavona e confluisce nella Maggia a Bignasco.',Isorno:'Scorre nella Valle Onsernone e confluisce nella Melezza vicino a Intragna.',Melezza:'Scorre nelle Centovalli e confluisce nella Maggia a Ponte Brolla.',Morobbia:'Scorre nella Valle Morobbia e confluisce nel Ticino a Giubiasco.',Vedeggio:'Scorre nella Piana del Vedeggio, da Monte Ceneri verso sud, e sfocia nel Lago di Lugano presso Agno.',Cassarate:'Scende dalla Val Colla e sfocia nel Lago di Lugano, a Lugano.',Magliasina:'Scorre nell\'alto Malcantone e sfocia nel Lago di Lugano a Magliaso.',Breggia:'Scorre nella Val di Muggio, attraversa il Mendrisiotto e prosegue in Italia fino al Lago di Como.',Laveggio:'Ha le sorgenti nei prati di Santa Margherita, a sud di Stabio, poco lontano dal confine italiano. Scorre verso nord perché la sorgente è più in alto della foce, nel Lago di Lugano (Ceresio).',Calancasca:'Scorre nella Val Calanca (Grigioni) e confluisce nella Moesa a Grono.',Moesa:'Scorre nella Valle Mesolcina (Grigioni) e confluisce nel Ticino a Castione, vicino a Bellinzona.',Tresa:'Esce dal Lago di Lugano (Ceresio) a Ponte Tresa e sfocia in un altro lago, il Lago Maggiore. In parte funge da confine tra Italia e Svizzera.'};
const FI_LAKE={'Lago Maggiore':'Il lago più grande del Ticino: la parte svizzera misura circa 42 km². Un lago a cavallo tra Svizzera e Italia (si chiama anche Verbano).','Lago di Lugano':'Si chiama anche Ceresio. È diviso tra Svizzera e Italia. Il suo emissario è il fiume Tresa.'};
function fiWaterList(){const out=[];for(const n of ['Lago Maggiore','Lago di Lugano']){const li=DB.lake.findIndex(l=>l.n===n);if(li>=0)out.push({t:'l',name:n==='Lago Maggiore'?'Lago Maggiore (o Verbano)':'Lago di Lugano (o Ceresio)',li,lake:DB.lake[li],s:FI_LAKE[n]})}
  for(const w of DB.wl)out.push({t:'w',name:w.n,x:w.x,y:w.y,s:w.s});return out}
const FI_Q=[{name:'Perché i fiumi seguono le forme del territorio: a nord ci sono le montagne, a sud più pianure, e l\'acqua scende verso il basso',q:'Per quale motivo la maggioranza dei corsi d\'acqua ticinesi scorre in direzione sud?',o:['Perché i fiumi seguono le forme del territorio: a nord ci sono le montagne, a sud più pianure, e l\'acqua scende verso il basso','Perché il vento soffia da nord e spinge l\'acqua verso sud','Perché a sud fa più caldo e il sole attira l\'acqua','Perché i fiumi scorrono sempre verso sud, in tutto il mondo'],ex:''},
{name:'Il Laveggio',q:'Quale fiume del Canton Ticino scorre verso nord?',o:['Il Laveggio','Il Vedeggio','La Breggia','Il Cassarate'],ex:'Ha le sorgenti nei prati di Santa Margherita, a sud di Stabio, a pochi metri dal confine italiano. Quel punto è più alto della foce del Laveggio (Lago Ceresio): per questo scorre verso nord.'},
{name:'Esce da un lago (Ceresio) e sfocia in un altro lago (Lago Maggiore)',q:'Quali sono le caratteristiche principali del fiume Tresa?',o:['Esce da un lago (Ceresio) e sfocia in un altro lago (Lago Maggiore)','Nasce da un ghiacciaio e sfocia nel Po','Nasce in Val Bedretto e sfocia nel Lago Maggiore','Scorre solo in Ticino e confluisce nel Ticino a Bellinzona'],ex:'Inoltre, in parte, funge da confine tra Italia e Svizzera.'}];
const FI_BCOL={'Reno':'#1F78D1','Rodano':'#E0742B','Ticino (Po)':'#2E9E5B','Inn (Danubio)':'#9B4FC8'};
const FI_BAS=['Reno','Rodano','Ticino (Po)','Inn (Danubio)'],FI_MARI=['Mare del Nord','Mar Mediterraneo','Mare Adriatico','Mar Nero'];
Object.assign(FI_ART,{Aare:"l'Aare",Reuss:'la Reuss',Limmat:'la Limmat',Reno:'il Reno',Rodano:'il Rodano',Doubs:'il Doubs',Emme:"l'Emme",Sarine:'la Sarine',Simme:'la Simme',Inn:"l'Inn (Eno)"});
for(const n of ['Aare','Reuss','Limmat','Reno','Rodano','Doubs','Emme','Sarine','Simme','Inn'])FI_VAL[n]=[];
Object.assign(FI_INFO,{Aare:'Nasce dai ghiacciai del Grimsel, attraversa i laghi di Brienz e di Thun, passa per Berna e Soletta e confluisce nel Reno presso Coblenza. È il fiume più lungo tra quelli che scorrono interamente in Svizzera.',Reuss:'Nasce nella zona del San Gottardo, attraversa il Lago dei Quattro Cantoni, esce a Lucerna e confluisce nell\'Aare vicino a Brugg.',Limmat:'Esce dal Lago di Zurigo a Zurigo, passa per Baden e confluisce nell\'Aare vicino a Brugg.',Reno:'Nasce nelle Alpi grigionesi, raggiunge il Lago di Costanza e poi scorre verso ovest, passando per Sciaffusa (Cascate del Reno) fino a Basilea. Lì lascia la Svizzera e continua verso il Mare del Nord.',Rodano:'Nasce dal ghiacciaio del Rodano, in Vallese, attraversa il Lago Lemano e lascia la Svizzera a Ginevra. Prosegue in Francia fino al Mar Mediterraneo.',Doubs:'Scorre nel Giura, in parte lungo il confine con la Francia. In Francia confluisce nella Saona, che porta le sue acque al Rodano.',Emme:'Scorre nell\'Emmental e confluisce nell\'Aare vicino a Soletta.',Sarine:'Nasce nelle Alpi bernesi, scende per Gruyères e Friburgo e confluisce nell\'Aare.',Simme:'Scorre nel Simmental e porta le sue acque al Lago di Thun, quindi all\'Aare.',Inn:'Nasce vicino al Passo del Maloja, attraversa l\'Engadina e lascia la Svizzera verso l\'Austria. Confluisce poi nel Danubio, che sfocia nel Mar Nero.'});
const FI_QCH=[{name:'Reno, Rodano, Ticino (Po) e Inn (Danubio)',q:'Quali sono i quattro grandi bacini idrografici della Svizzera?',o:['Reno, Rodano, Ticino (Po) e Inn (Danubio)','Aare, Reuss, Limmat e Emme','Reno, Aare, Rodano e Doubs','Ticino, Maggia, Moesa e Verzasca'],ex:'L\'acqua svizzera finisce quindi in quattro mari diversi.'},
{name:'Il confine, spesso in montagna, che separa due bacini idrografici',q:'Che cos\'è una linea spartiacque?',o:['Il confine, spesso in montagna, che separa due bacini idrografici','Il punto in cui nasce un fiume','Il punto in cui un fiume entra nel mare','Un fiume più piccolo che entra in un fiume più grande'],ex:'Da una parte l\'acqua va in un fiume, dall\'altra in un altro.'},
{name:'Un fiume più piccolo che entra in un fiume più grande e gli porta la sua acqua',q:'Che cos\'è un affluente?',o:['Un fiume più piccolo che entra in un fiume più grande e gli porta la sua acqua','Il punto dove un fiume finisce','Il confine tra due bacini idrografici','Il territorio da cui l\'acqua finisce in uno stesso fiume'],ex:''},
{name:'Perché qui nascono molti fiumi le cui acque scorrono verso mari diversi',q:'Perché la Svizzera è chiamata il "castello d\'acqua d\'Europa"?',o:['Perché qui nascono molti fiumi le cui acque scorrono verso mari diversi','Perché in Svizzera ci sono più castelli che in altri paesi','Perché tutti i fiumi svizzeri sfociano nello stesso mare','Perché la Svizzera non ha fiumi che escono dai suoi confini'],ex:'La Svizzera è nel cuore delle Alpi: da qui l\'acqua scende verso il Mare del Nord, il Mediterraneo, l\'Adriatico e il Mar Nero.'}];
function fiAct(c){return S.fiScope==='ch'?!!c.ch:!!c.ti}
function fiTol(){return S.fiScope==='ch'?40:26}
function fiNearest(x,y){let bj=-1,bd=1e9;DB.riv.forEach((c,j)=>{if(!fiAct(c))return;const b=c.b;if(x<b[0]-60||x>b[2]+60||y<b[1]-60||y>b[3]+60)return;const d=riDist(c,x,y);if(d<bd){bd=d;bj=j}});return{j:bj,d:bd}}
function riDist(c,x,y){let b=1e9;for(const r of c.r){const d=segDist(r,x,y);if(d<b)b=d}return b}
function fiDist(j,x,y){return riDist(DB.riv[j],x,y)}
function fiLakesCH(){return DB.poi.filter(p=>p.t==='l').map(p=>({t:'l',name:p.n,li:p.li,lake:DB.lake[p.li]}))}
function fiDraw(ctx,H,W,Hh,k){
  const z=S.qz,inFi=S.mod==='fiumi',quiz=!!(z&&!z.over),mode=quiz?z.qs[z.i].mode:S.mode,L=eff(),ch=inFi?S.fiScope==='ch':true;
  if(inFi&&quiz&&mode==='perche')return;
  const lines=L.fiumi||(inFi&&quiz);
  if(!lines&&!L.nfiumi&&!(inFi&&S.hl&&S.hl.fi!=null))return;
  ctx.lineCap='round';ctx.lineJoin='round';
  if(lines)DB.riv.forEach((c,j)=>{if((inFi&&!fiAct(c))||!visible(c.b,H,W,Hh))return;const big=['Ticino','Reno','Rodano','Aare','Inn'].includes(c.n)&&ch;
    ctx.beginPath();polyPath(ctx,c.r,H);const cw=0.9;ctx.strokeStyle='#2F7DB8';ctx.lineWidth=(cw+0.7)*k;ctx.stroke();ctx.strokeStyle='#8FD3F4';ctx.lineWidth=cw*k;ctx.stroke()});
  const hl=S.hl;if(inFi&&hl&&hl.fi!=null){const c=DB.riv[hl.fi];ctx.beginPath();polyPath(ctx,c.r,H);ctx.strokeStyle='rgba(0,0,0,.75)';ctx.lineWidth=7*k;ctx.stroke();ctx.strokeStyle=hl.line||'#E0A21B';ctx.lineWidth=4.2*k;ctx.stroke()}
  ctx.lineCap='butt';
  const names=!!L.nfiumi;
  if(names){
    const placed=[];ctx.font=`700 ${12.5*k}px Signika,sans-serif`;
    DB.riv.forEach((c,j)=>{if((inFi&&!fiAct(c))||!visible(c.b,H,W,Hh))return;const n=c.pts.length/2,m=Math.floor(n/2);const q=proj(H,c.pts[2*m],c.pts[2*m+1]);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)return;
      const tw=ctx.measureText(c.n).width,r=[q[0]-tw/2-4*k,q[1]-11*k,q[0]+tw/2+4*k,q[1]+11*k];if(placed.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))return;placed.push(r);drawTag(ctx,q[0],q[1],c.n,k*.85,'#E3F4FF')});
    if(inFi&&!ch)for(const w of DB.wl){const q=proj(H,w.x,w.y);if(!q||q[0]<0||q[1]<0||q[0]>W||q[1]>Hh)continue;ctx.fillStyle='#0A7FC2';ctx.strokeStyle='#fff';ctx.lineWidth=2.5*k;ctx.beginPath();ctx.arc(q[0],q[1],5.5*k,0,7);ctx.stroke();ctx.fill();drawTag(ctx,q[0],q[1],w.n.replace('Lago ','').replace('di ','').replace('del ',''),k,'#fff',9*k)}
  }
}
function fiLegend(){return false?'<div style="margin-top:6px">'+FI_BAS.map(b=>`<div><i class="sw" style="background:${FI_BCOL[b]}"></i>Bacino: ${b}</div>`).join('')+'</div>':''}
function fiIntro(){
  if(!S.fiScope)S.fiScope=(S.map&&S.map.id==='ticino')?'ti':'ch';
  S.hl=null;S.marks=[];S.pinM=null;$('learn').hidden=false;$('rankBox').hidden=true;$('lBack').hidden=true;$('hint').hidden=true;
  const ch=S.fiScope==='ch';$('lName').textContent=ch?'Le acque della Svizzera':'Le acque del Ticino';$('lSub').textContent='Tocca un fiume, un lago o una diga sulla carta.';
  $('lNote').textContent='I tracciati sono schematici: servono a orientarsi (precisione di circa 1-2 km) e non vanno usati come carta idrografica ufficiale.';$('lLegend').innerHTML=fiLegend();
}
function fiTap(m){
  $('learn').hidden=false;$('hint').hidden=true;S.marks=[];S.pinM=m;$('lLegend').innerHTML=fiLegend();
  const ch=S.fiScope==='ch',near=fiNearest(m[0],m[1]);
  const dm=DB.dam.filter(damAct).map(d=>({d,e:Math.hypot(d.x-m[0],d.y-m[1])})).filter(o=>o.e<20).sort((a,b)=>a.e-b.e)[0];
  const w=!ch&&DB.wl.find(w=>Math.hypot(w.x-m[0],w.y-m[1])<22);
  const lk=DB.poi.filter(p=>p.t==='l'&&(ch||p.n.includes('Maggiore')||p.n.includes('Lugano'))).map(p=>DB.lake[p.li]).find(l=>lakeHit(l,m[0],m[1],0));
  if(dm){const d=dm.d;S.hl=null;$('lName').textContent='Diga '+damArt(d.n)+d.n;$('lSub').textContent=damInfo(d);$('lNote').textContent=(d.l?'Forma il '+d.l.replace(/^Lago /,'lago ').replace(/^Lac /,'lac ')+'. ':'')+'Dati: UFE, dighe sotto sorveglianza federale.';S.marks=[{x:d.x,y:d.y,col:'#fff',r:14}]}
  else if(w){S.hl=null;$('lName').textContent=w.n;$('lSub').textContent='Lago artificiale';$('lNote').textContent=w.s;S.marks=[{x:w.x,y:w.y,col:'#fff',r:14}]}
  else if(near.j>=0&&near.d<=fiTol()){const c=DB.riv[near.j],v=FI_VAL[c.n];S.hl={fi:near.j,col:'',line:'#E0A21B'};$('lName').textContent='Fiume '+c.n;
    $('lSub').textContent=ch?(c.bas?'Bacino: '+c.bas+' · mare: '+c.mare:''):(v.length?'Valli attraversate: '+v.join(', '):'Scorre in Italia, al confine con la Svizzera');$('lNote').textContent=FI_INFO[c.n]}
  else if(lk){const p=DB.poi.find(p=>p.t==='l'&&DB.lake[p.li]===lk);S.hl={li:p.li,col:'rgba(10,127,194,.35)'};$('lName').textContent=p.n;$('lSub').textContent='Lago';$('lNote').textContent=FI_LAKE[lk.n]||p.s||''}
  else{S.hl=null;$('lName').textContent='Nessun fiume qui';$('lSub').textContent='';$('lNote').textContent='Tocca vicino a una linea o a un lago.'}
  draw();
}
function fiQuestions(){
  const mode=S.mode,ch=S.fiScope==='ch';let n=qN();let pool;
  if(mode==='perche'){return (ch?FI_QCH:FI_Q).map(f=>({it:{t:'q',name:f.name,qt:f.q,opts:f.o,ex:f.ex},mode:'perche',done:false}))}
  if(mode==='dighe'){const A=DB.dam.filter(damAct).map(d=>({t:'d',name:d.n.replace(/\s*\(.*\)/,''),x:d.x,y:d.y,dam:d}));pool=shuffle(A).concat(shuffle(A));if(n&&n<pool.length)pool=pool.slice(0,n);return pool.map((it,i)=>({it,mode:i%2?'localizza':'nomina',done:false}))}
  if(mode==='laghi'){const W=ch?fiLakesCH():fiWaterList();pool=shuffle(W).concat(shuffle(W));if(n&&n<pool.length)pool=pool.slice(0,n);return pool.map((it,i)=>({it,mode:i%2?'localizza':'nomina',done:false}))}
  let R=[];DB.riv.forEach((c,j)=>{if(fiAct(c))R.push({t:'f',f:j,name:c.n,val:FI_VAL[c.n],bas:c.bas,mare:c.mare})});
  if(mode==='valli')R=R.filter(r=>r.val.length);
  if(mode==='bacini')R=R.filter(r=>r.bas);
  pool=shuffle(R).concat(shuffle(R));if(n&&n<pool.length)pool=pool.slice(0,n);
  return pool.map((it,i)=>({it,mode:mode==='bacini'?'bacini':mode,sub:i%2?'mare':'bacino',done:false}));
}
function fiOpts(q){
  const it=q.it;
  if(q.mode==='valli'){const cor=it.val[Math.floor(Math.random()*it.val.length)];q.cor=cor;const bad=shuffle(FI_ALLVAL.filter(v=>!it.val.includes(v))).slice(0,3);return shuffle([cor].concat(bad))}
  if(q.mode==='bacini'){q.cor=q.sub==='mare'?it.mare:it.bas;return shuffle((q.sub==='mare'?FI_MARI:FI_BAS).slice())}
  if(it.t==='d'){return shuffle([it.name].concat(shuffle(DB.dam.filter(damAct).map(d=>d.n.replace(/\s*\(.*\)/,'')).filter(n=>n!==it.name)).slice(0,3)))}
  if(it.t==='f'){return shuffle([it.name].concat(shuffle(DB.riv.filter(fiAct).map(c=>c.n).filter(n=>n!==it.name)).slice(0,3)))}
  const W=(S.fiScope==='ch'?fiLakesCH():fiWaterList()).map(o=>o.name).filter(n=>n!==it.name);return shuffle([it.name].concat(shuffle(W).slice(0,3)));
}
function fiShowQ(q){
  const it=q.it;S.hl=null;S.marks=[];
  if(q.mode==='perche'){$('qText').textContent=it.qt;$('qOpts').innerHTML=shuffle(it.opts).map(t=>`<button class="opt" type="button" data-v="${t.replace(/"/g,'&quot;')}">${t}</button>`).join('');q.cor=it.name;return}
  if(q.mode==='valli'){$('qText').textContent='In quale di queste valli scorre '+FI_ART[it.name]+'?';S.hl={fi:it.f,col:'',line:'#E0A21B'}}
  else if(q.mode==='bacini'){$('qText').textContent=q.sub==='mare'?'In quale mare finisce l\'acqua di questo fiume?':'A quale bacino idrografico appartiene questo fiume?';S.hl={fi:it.f,col:'',line:'#E0A21B'}}
  else if(it.t==='f'&&q.mode==='localizza')$('qText').textContent="Tocca sulla carta: dov'è "+FI_ART[it.name]+'?';
  else if(it.t==='f'){$('qText').textContent='Come si chiama questo fiume?';S.hl={fi:it.f,col:'',line:'#E0A21B'}}
  else if(it.t==='d'&&q.mode==='localizza')$('qText').textContent="Tocca sulla carta: dov'è la diga "+damArt(it.name)+it.name+'?';
  else if(it.t==='d'){$('qText').textContent='Come si chiama questa diga?';S.marks=[{x:it.x,y:it.y,col:'#E0A21B',dot:1}]}
  else if(q.mode==='localizza')$('qText').textContent="Tocca sulla carta: dov'è il "+it.name.replace(/\s*\(.*\)/,'')+'?';
  else{$('qText').textContent='Come si chiama questo lago?';if(it.t==='l')S.hl={li:it.li,col:'rgba(224,162,27,.65)',line:'#E0A21B'};else S.marks=[{x:it.x,y:it.y,col:'#E0A21B',dot:1}]}
  if(q.mode==='localizza')return;
  if(q.mode!=='valli'&&q.mode!=='bacini')q.cor=it.name;
  const o=fiOpts(q);if(q.mode!=='valli'&&q.mode!=='bacini')q.cor=it.name;
  $('qOpts').innerHTML=o.map(t=>`<button class="opt" type="button" data-v="${t.replace(/"/g,'&quot;')}">${t}</button>`).join('');
}
function fiTapQ(q,m,tap){
  const it=q.it;let ok,msg;const tol=fiTol();
  if(it.t==='d'){const e=Math.hypot(it.x-m[0],it.y-m[1]);ok=e<=28;const km=e*KM;finishQ(ok,ok?'Giusto! Quella è la diga '+damArt(it.name)+it.name+'.'+fiEx(q):'No: sei a '+(km<10?km.toFixed(1).replace('.',','):Math.round(km))+' km dalla diga, segnata in verde.'+fiEx(q),ok?[]:[tap]);return}
  if(it.t==='f'){const dt=fiDist(it.f,m[0],m[1]),nr=fiNearest(m[0],m[1]);ok=dt<=tol&&dt<=nr.d+10;
    const A=FI_ART[it.name][0].toUpperCase()+FI_ART[it.name].slice(1);
    msg=ok?'Giusto! Quello è '+FI_ART[it.name]+'.':(nr.j>=0&&nr.d<=tol?'No: quello è il fiume '+DB.riv[nr.j].n+'. '+A+' è in verde.':'No: lì non c\'è nessuno dei fiumi. '+A+' è in verde.');
    S.hl={fi:it.f,col:'',line:'#2F7D32'};finishQ(ok,msg,ok?[]:[tap]);return}
  if(it.t==='w'){ok=Math.hypot(it.x-m[0],it.y-m[1])<=26;const km=Math.hypot(it.x-m[0],it.y-m[1])*KM;finishQ(ok,ok?'Giusto! Quello è il '+it.name+'.':'No: sei a '+Math.round(km)+' km dal lago, segnato in verde.',ok?[]:[tap]);return}
}
function fiEx(q){const it=q.it;if(it.t==='d')return ' '+damInfo(it.dam)+'.'+(it.dam.l?' Lago: '+it.dam.l+'.':'');if(q.mode==='perche')return it.ex?' '+it.ex:'';if(q.mode==='bacini')return ' '+FI_ART[it.name][0].toUpperCase()+FI_ART[it.name].slice(1)+': bacino '+it.bas+', mare: '+it.mare+'.';if(q.mode==='valli')return ' '+FI_ART[it.name][0].toUpperCase()+FI_ART[it.name].slice(1)+' attraversa: '+it.val.join(', ')+'.';return ''}
/* ---------- Prima media: missioni ---------- */
const MIS=JSON.parse($('misdata').textContent).missioni,LIN=JSON.parse($('lindata').textContent).linee;
const SV=(b)=>'<svg viewBox="0 0 48 48" fill="none" stroke="#1D1F1E" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+b+'</svg>';
const PM_IC={
 trova:SV('<path d="M24 43C24 43 10 30 10 19.5a14 14 0 0 1 28 0C38 30 24 43 24 43Z"/><circle class="acc" cx="24" cy="19.5" r="5" fill="#D52B1E" stroke="#D52B1E"/>'),
 osserva:SV('<path d="M3.5 24C9 14.5 16 10 24 10s15 4.500 20.500 14C39 33.500 32 38 24 38S9 33.500 3.500 24Z"/><circle cx="24" cy="24" r="7.500"/><circle class="acc" cx="24" cy="24" r="3" fill="#D52B1E" stroke="#D52B1E"/>'),
 dividi:SV('<path d="M7 15 26 6l14 10 3 20-20 6L6 30Z"/><path d="M27 7c-5 9 3 13-2 20s-1 11-1 14" stroke="#D52B1E" stroke-width="2.75" stroke-dasharray="1 5.500"/>'),
 collega:SV('<path d="M11 35 24 13l13 18" stroke="#D52B1E"/><circle cx="11" cy="35" r="5" fill="#fff"/><circle cx="24" cy="13" r="5" fill="#fff"/><circle cx="37" cy="31" r="5" fill="#fff"/><circle class="acc" cx="24" cy="13" r="1.800" fill="#D52B1E" stroke="#D52B1E"/>')
};
const PM_MODES={trova:[PM_IC.trova,'Trova','Localizza sulla carta'],osserva:[PM_IC.osserva,'Osserva','Guarda il territorio'],dividi:[PM_IC.dividi,'Dividi','Scopri le regioni'],collega:[PM_IC.collega,'Collega','Trova le relazioni']};
const PM_HIGH=500,PM_LOW=25;
S.pm=false;S.pmAR=false;S.pmMode=null;S.pmCur=null;S.pmSeen={};S.pmF=null;
function polyArea(rs){let t=0;for(const r of rs){let a=0;const n=r.length/2;for(let i=0,j=n-1;i<n;j=i++)a+=r[2*j]*r[2*i+1]-r[2*i]*r[2*j+1];t+=Math.abs(a)/2}return t*KM*KM}
let _dens=null;function pmDens(){if(!_dens)_dens=DB.com.map(c=>{const A=polyArea(c.r);return A>0?c.h/A:0});return _dens}
function pmFeat(ris){
  const F={fills:[],pts:[],lines:[]};if(!ris)return F;
  for(const f of ris.fill||[]){const col=f.col;
    if(f.k)for(const sg of f.k){const i=DB.K.indexOf(sg);if(i>0)F.fills.push({rs:DB.cant[i-1].r,col})}
    if(f.lake)for(const n of f.lake){const l=DB.lake.find(x=>x.n===n);if(l)F.fills.push({rs:l.r,col})}
    if(f.reg)for(const n of f.reg){for(const nn of (n==='Alpi'?['Alpi','Prealpi','Pianura padana']:[n])){const i=DB.reg.findIndex(x=>x.n===nn),i0=DB.reg.findIndex(x=>x.n===n);if(i>=0)F.fills.push({rs:DB.reg[i].r,col:col||(REGCOL[i0]+'80')})}}
    if(f.dist){const ki=f.kd?DB.K.indexOf(f.kd):-1;for(const o of DB.dist)if(f.dist.includes(o.n)&&(ki<0||o.k===ki))F.fills.push({rs:o.r,col})}
    if(f.dens){const d=pmDens(),lo=f.dens==='low',kd=f.kd||(S.map&&S.map.kd)||'';let rs=[];DB.com.forEach((c,i)=>{if(kd&&DB.K[c.k]!==kd)return;if(lo?d[i]<PM_LOW:d[i]>=PM_HIGH)rs=rs.concat(c.r)});F.fills.push({rs,col})}
  }
  for(const n of ris.pt||[]){const p=DB.poi.find(q=>q.n===n);if(p)F.pts.push({x:p.x,y:p.y,n:n.replace(/\s*\(.*\)/,'')})}
  for(const id of ris.line||[]){if(LIN[id])F.lines.push(LIN[id])}
  if(ris.via){const l=ris.via.map(n=>DB.poi.find(q=>q.n===n)).filter(Boolean).map(p=>[p.x,p.y]);if(l.length>1)F.lines.push(l)}
  return F;
}
function pmDrawAR(ctx,H,W,Hh,k){
  const F=S.pmF;
  for(const f of F.fills){ctx.beginPath();polyPath(ctx,f.rs,H);ctx.fillStyle=f.col;ctx.fill('evenodd')}
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const l of F.lines){
    for(const pass of [0,1]){ctx.beginPath();let open=false;for(const p of l){const q=proj(H,p[0],p[1]);if(!q){open=false;continue}if(!open){ctx.moveTo(q[0],q[1]);open=true}else ctx.lineTo(q[0],q[1])}
      ctx.strokeStyle=pass?'#D52B1E':'rgba(0,0,0,.8)';ctx.lineWidth=(pass?5:8)*k;ctx.stroke()}
  }
  for(const p of F.pts){const q=proj(H,p.x,p.y);if(!q)continue;
    ctx.fillStyle='#fff';ctx.strokeStyle='#000';ctx.lineWidth=3*k;ctx.beginPath();ctx.arc(q[0],q[1],9*k,0,7);ctx.fill();ctx.stroke();
    drawTag(ctx,q[0],q[1]-20*k,p.n,k,'#fff')}
}
function pmReveal(F){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){pmMini(F,1);return}
  const t0=performance.now(),D=700;cancelAnimationFrame(S.pmRaf);
  const step=t=>{const u=Math.min(1,(t-t0)/D),e=1-Math.pow(2,-10*u);pmMini(F,u>=1?1:e);if(u<1)S.pmRaf=requestAnimationFrame(step)};
  S.pmRaf=requestAnimationFrame(step);
}
function pmMini(F,prog){
  if(prog==null)prog=1;
  const cv=$('pmMini'),ctx=cv.getContext('2d'),Wc=cv.width,Hc=cv.height;
  let b=[1e9,1e9,-1e9,-1e9];if(S.map&&S.map.mini)b=S.map.mini.slice();else for(const c of DB.cant){b[0]=Math.min(b[0],c.b[0]);b[1]=Math.min(b[1],c.b[1]);b[2]=Math.max(b[2],c.b[2]);b[3]=Math.max(b[3],c.b[3])}
  const bw=b[2]-b[0],bh=b[3]-b[1],sc=Math.min((Wc-30)/bw,(Hc-30)/bh),ox=(Wc-bw*sc)/2-b[0]*sc,oy=(Hc-bh*sc)/2-b[1]*sc;
  const path=rs=>{ctx.beginPath();for(const r of rs){const n=r.length/2;for(let i=0;i<n;i++){const x=r[2*i]*sc+ox,y=r[2*i+1]*sc+oy;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.closePath()}};
  ctx.clearRect(0,0,Wc,Hc);ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,Wc,Hc);ctx.lineJoin='round';
  for(const c of DB.cant){path(c.r);ctx.fillStyle='#F5F4F0';ctx.fill('evenodd')}
  for(const l of DB.lake){path(l.r);ctx.fillStyle='#CFE6F4';ctx.fill('evenodd')}
  ctx.globalAlpha=prog;for(const f of F.fills){path(f.rs);ctx.fillStyle=f.col;ctx.fill('evenodd')}ctx.globalAlpha=1
  if(S.map&&S.map.bbD){const ti=DB.K.indexOf('TI');for(const c of DB.dist){if(c.k!==ti)continue;path(c.r);ctx.strokeStyle='#B5BCB9';ctx.lineWidth=1;ctx.stroke()}}
  for(const c of DB.cant){path(c.r);ctx.strokeStyle='#6E7673';ctx.lineWidth=1.5;ctx.stroke()}
  ctx.globalAlpha=prog;for(const l of F.lines){for(const pass of [0,1]){ctx.beginPath();l.forEach((p,i)=>{const x=p[0]*sc+ox,y=p[1]*sc+oy;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.strokeStyle=pass?'#D52B1E':'rgba(255,255,255,.95)';ctx.lineWidth=pass?4:8;ctx.stroke()}}
  ctx.globalAlpha=1;ctx.font='700 26px Signika,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const placed=[];const hit=r=>placed.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);
  for(const p of F.pts){const x=p.x*sc+ox,y=p.y*sc+oy;ctx.fillStyle='#fff';ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.stroke();
    const w=ctx.measureText(p.n).width,cands=[[x,y-22],[x,y+24],[x+w/2+16,y],[x-w/2-16,y],[x,y-48],[x,y+50]];let c=cands[0];
    for(const q of cands){const r=[q[0]-w/2-3,q[1]-15,q[0]+w/2+3,q[1]+15];if(!hit(r)){c=q;break}}
    placed.push([c[0]-w/2-3,c[1]-15,c[0]+w/2+3,c[1]+15]);
    ctx.textBaseline='middle';ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.strokeText(p.n,c[0],c[1]);ctx.fillStyle='#1D1F1E';ctx.fillText(p.n,c[0],c[1])}
  /* arredo cartografico: scala e nord */
  const km=(S.map&&S.map.km)||100,len=km/KM*sc,bx=30,by=Hc-34;ctx.strokeStyle='#1D1F1E';ctx.fillStyle='#1D1F1E';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(bx,by-8);ctx.lineTo(bx,by);ctx.lineTo(bx+len,by);ctx.lineTo(bx+len,by-8);ctx.stroke();
  ctx.font='600 22px Signika,sans-serif';ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText(km+' km',bx,by-14);
  const nx=Wc-44,ny=64;ctx.beginPath();ctx.moveTo(nx,ny-34);ctx.lineTo(nx+13,ny+12);ctx.lineTo(nx,ny+4);ctx.lineTo(nx-13,ny+12);ctx.closePath();ctx.fillStyle='#1D1F1E';ctx.fill();
  ctx.font='700 24px Signika,sans-serif';ctx.textAlign='center';ctx.fillText('N',nx,ny+38);
}
function pmFilter(mode){
  const f=T.pm;
  return MIS.filter(m=>m.anno===1&&(!m.carte||m.carte.includes(S.mapId||'arena'))&&(!mode||m.modalita===mode)&&(!f.mod||m.modalita===f.mod)&&(!f.proc||m.processo===f.proc||(m.processo_secondario||[]).includes(f.proc))&&(!f.tema||m.tema===f.tema)&&(!f.dif||m.difficolta===f.dif));
}
function pmSetVis(){document.body.classList.toggle('pmon',S.pm&&!S.pmAR)}
function pmOpen(mode){
  S.pm=true;S.pmAR=false;S.mod='pm';endSketch();resetModState();
  [...$('mods').children].forEach(x=>x.setAttribute('aria-pressed',false));
  $('mods').hidden=true;$('menu').hidden=true;$('bMenu').setAttribute('aria-pressed',false);$('hint').hidden=true;$('pm').hidden=false;$('pmBack').hidden=true;
  $('pmExit').hidden=!!S.lockedLink&&!S.teacher;pmSetVis();renderSetup();
  if(T.pm.id&&MIS.find(m=>m.id===T.pm.id)){S.pmMode='*';pmShow(MIS.find(m=>m.id===T.pm.id));return}
  if(mode==='*'){S.pmMode='*';pmNext();return}
  pmHome();
}
function pmClose(){
  S.pm=false;S.pmAR=false;S.pmF=null;$('pm').hidden=true;$('pmBack').hidden=true;pmSetVis();$('mods').hidden=false;
  S.mod='esplora';const b=[...$('mods').children].find(x=>x.dataset.m==='esplora'&&!x.hidden)||[...$('mods').children].find(x=>!x.hidden);if(b)b.click();applyCfg();
}
function pmHome(){
  S.pmMode=null;S.pmCur=null;S.pmF=null;$('pmHome').hidden=false;$('pmMis').hidden=true;
  const ms=Object.keys(PM_MODES).filter(m=>!T.pm.mod||T.pm.mod===m);
  $('pmCards').innerHTML=ms.map(m=>`<button class="pmq" type="button" data-m="${m}"${pmFilter(m).length?'':' disabled'}>${PM_MODES[m][0]}<div><b>${PM_MODES[m][1]}</b><span>${PM_MODES[m][2]}</span></div></button>`).join('');
  $('pmCards').style.gridTemplateColumns=ms.length===1?'1fr':'';
}
function pmShow(m){
  S.pmCur=m;S.pmSeen[m.id]=1;S.pmF=null;
  $('pmHome').hidden=true;$('pmMis').hidden=false;
  $('pmIc').innerHTML=PM_MODES[m.modalita][0];
  $('pmTitle').textContent=m.titolo;$('pmText').textContent=m.consegna;
  $('pmMat').textContent=m.materiali&&m.materiali.length?'Può servire: '+m.materiali.join(', ')+'.':'';$('pmMat').hidden=!(m.materiali&&m.materiali.length);
  const mt=$('pmMeta');if(S.teacher){mt.hidden=false;mt.textContent=m.id+' · processo: '+m.processo+((m.processo_secondario||[]).length?' (+ '+m.processo_secondario.join(', ')+')':'')+' · tema: '+m.tema+' · difficoltà '+m.difficolta}else mt.hidden=true;
  $('pmOk').hidden=true;$('pmDone').hidden=false;$('pmShow').hidden=true;$('pmNext').hidden=true;$('pmSol').hidden=true;
  $('pmHome2').hidden=!!T.pm.id||!!T.pm.mod&&false;
  $('pm').scrollTop=0;
}
function pmNext(){
  const mode=S.pmMode==='*'?null:S.pmMode;let pool=pmFilter(mode).filter(m=>!S.pmCur||m.id!==S.pmCur.id);
  if(!pool.length){pool=pmFilter(mode)}
  if(!pool.length){pmHome();return}
  let fresh=pool.filter(m=>!S.pmSeen[m.id]);if(!fresh.length){for(const m of pool)delete S.pmSeen[m.id];fresh=pool}
  pmShow(fresh[Math.floor(Math.random()*fresh.length)]);
}
$('pmCards').addEventListener('click',e=>{const b=e.target.closest('.pmq');if(!b||b.disabled)return;S.pmMode=b.dataset.m;pmNext()});
$('pmDone').addEventListener('click',()=>{
  const m=S.pmCur;$('pmDone').hidden=true;$('pmOk').hidden=false;$('pmOk').textContent='Bene! Se vuoi, confronta con il gruppo.';
  $('pmShow').hidden=!(m.soluzione||m.ris);$('pmNext').hidden=!!T.pm.id;
});
$('pmShow').addEventListener('click',()=>{
  const m=S.pmCur;$('pmShow').hidden=true;$('pmSol').hidden=false;$('pmSolText').textContent=m.soluzione||'';
  const F=pmFeat(m.ris);S.pmF=F;const has=!!m.ris;$('pmMini').hidden=!has;$('pmAR').hidden=!has;if(has)pmReveal(F);
  $('pmSol').scrollIntoView({behavior:'smooth',block:'start'});
});
$('pmNext').addEventListener('click',pmNext);
$('pmHome2').addEventListener('click',pmHome);
$('pmExit').addEventListener('click',pmClose);
$('pmAR').addEventListener('click',()=>{
  S.pmAR=true;$('pm').hidden=true;$('pmBack').hidden=false;pmSetVis();
  if(!S.live&&!S.frame&&S.ready)startLive();
  if(S.H)draw();
});
$('pmBack').addEventListener('click',()=>{S.pmAR=false;$('pm').hidden=false;$('pmBack').hidden=true;pmSetVis();if(S.H)draw()});
$('bPm').addEventListener('click',()=>pmOpen());
$('mPm').addEventListener('click',()=>pmOpen());
/* docente */
function pmOptions(id,first,vals){$(id).innerHTML='<option value="">'+first+'</option>'+vals.map(v=>'<option value="'+String(v[0]).replace(/"/g,'&quot;')+'">'+v[1]+'</option>').join('')}
const uniq=a=>[...new Set(a)];
pmOptions('pmFMod','Tutte le modalità',Object.keys(PM_MODES).map(m=>[m,PM_MODES[m][1]]));
pmOptions('pmFProc','Tutti i processi',uniq(MIS.flatMap(m=>[m.processo].concat(m.processo_secondario||[]))).map(v=>[v,v]));
pmOptions('pmFTema','Tutti i temi',uniq(MIS.map(m=>m.tema)).map(v=>[v,v]));
pmOptions('pmFDif','Tutte le difficoltà',[[1,'Difficoltà 1'],[2,'Difficoltà 2'],[3,'Difficoltà 3']]);
pmOptions('pmFId','Missione a scelta dell\'allievo',MIS.map(m=>[m.id,PM_MODES[m.modalita][1].toUpperCase()+' · '+m.titolo]));
function pmSyncTeacher(){const q=T.pm;$('pmFMod').value=q.mod;$('pmFProc').value=q.proc;$('pmFTema').value=q.tema;$('pmFDif').value=q.dif||'';$('pmFId').value=q.id;$('pmOn').checked=!!q.on}
function pmReadTeacher(){if(!S.teacher)return;const q=T.pm;q.mod=$('pmFMod').value;q.proc=$('pmFProc').value;q.tema=$('pmFTema').value;q.dif=+$('pmFDif').value||0;q.id=$('pmFId').value;q.on=$('pmOn').checked?1:0;saveCfg();$('tLink').hidden=true}
['pmFMod','pmFProc','pmFTema','pmFDif','pmFId','pmOn'].forEach(i=>$(i).addEventListener('change',pmReadTeacher));
$('pmGo').addEventListener('click',()=>{pmReadTeacher();$('menu').hidden=true;pmOpen('*')});

const ACT_LIST={tiregioni:[['impara','Impara'],['localizza','Dove si trova?'],['nomina','Come si chiama?']],cantoni:[['impara','Impara'],['localizza','Dove si trova?'],['nomina','Come si chiama?'],['capoluogo','Capoluogo']],luoghi:[['impara','Impara'],['localizza','Dove si trova?'],['nomina','Come si chiama?']],fiumi:[['impara','Impara'],['localizza','Dove si trova?'],['nomina','Come si chiama?'],['valli','Valli attraversate'],['bacini','Bacini e mari'],['laghi','I laghi'],['dighe','Le dighe'],['perche','Perché?']],regioni:[['impara','Impara'],['localizza','Dove si trova?'],['nomina','Come si chiama?'],['foto','Dalla foto alla regione']],popolazione:[['mappa_c','Mappa dei cantoni'],['mappa_d','Mappa dei distretti'],['dens_c','Densità dei cantoni'],['classifica','Classifica'],['piu','Chi ha più abitanti?'],['stima','Quanti abitanti?']]};
const MOD_NAMES={esplora:'Esplora',cantoni:'Cantoni',luoghi:'Luoghi',popolazione:'Popolazione',competenze:'Sfide',regioni:'Regioni naturali',fiumi:'Acque',tiregioni:'Ticino: regioni'};
const CAT_NAMES={c:'Città',v:'Cime',p:'Passi',l:'Laghi'};
const LAY_NAMES={naz:'Nazioni',cant:'Cantoni',dist:'Distretti',com:'Comuni',ncant:'Nomi cantoni',nomi:'Nomi comuni',ncity:'Nomi città (principali)',nfiumi:'Nomi fiumi',nlaghi:'Nomi laghi',dighe:'Dighe',reg:'Regioni naturali',fiumi:'Fiumi',laghi:'Laghi',strade:'Autostrade',ferr:'Ferrovie',tireg:'Regioni del Ticino',tisub:'Sotto-regioni del Ticino',tizon:'Zone di dettaglio del Ticino',cime:'Vette',passi:'Passi',citta:'Città',pop:'Popolazione'};
function defCfg(){const a={};for(const m in ACT_LIST){a[m]={};ACT_LIST[m].forEach(x=>a[m][x[0]]=1)}return{mods:{esplora:1,cantoni:1,luoghi:1,popolazione:1,competenze:1,regioni:1,fiumi:1,tiregioni:1},acts:a,cats:{c:1,v:1,p:1,l:1},lay:Object.fromEntries(Object.keys(LAY_NAMES).map(k=>[k,1])),n:10,ans:'scegli',q:'',pm:{on:0,mod:'',proc:'',tema:'',dif:0,id:''},map:''}}
let T=defCfg();S.teacher=false;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function mergeCfg(o){const d=defCfg();if(!o||typeof o!=='object')return d;for(const g of ['mods','cats','lay'])if(o[g])for(const k in d[g])if(k in o[g])d[g][k]=o[g][k]?1:0;if(o.acts)for(const m in d.acts)if(o.acts[m])for(const k in d.acts[m])if(k in o.acts[m])d.acts[m][k]=o.acts[m][k]?1:0;if([5,10,0].includes(o.n))d.n=o.n;if(o.ans==='scrivi'||o.ans==='scegli')d.ans=o.ans;if(typeof o.q==='string')d.q=o.q.slice(0,140);if(typeof o.map==='string'&&mapOK(o.map))d.map=o.map;if(o.pm&&typeof o.pm==='object'){const q=o.pm,st=v=>typeof v==='string'?v.slice(0,60):'';d.pm={on:q.on?1:0,mod:st(q.mod),proc:st(q.proc),tema:st(q.tema),dif:[1,2,3].includes(+q.dif)?+q.dif:0,id:st(q.id)}}return d}
function saveCfg(){lsSet('swissarena.cfg',JSON.stringify(T))}
function pinHash(p){let h=2166136261;for(const ch of 'sa|'+p){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return String(h>>>0)}
function encCfg(){return btoa(unescape(encodeURIComponent(JSON.stringify(T))))}
function loadCfg(){
  let fromLink=false,docHash=false;
  try{const h=location.hash||'';docHash=/docente/.test(h);const m=h.match(/c=([^&]+)/);if(m){T=mergeCfg(JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1]))))));fromLink=true;saveCfg()}}catch(e){}
  if(!fromLink){const j=lsGet('swissarena.cfg');if(j){try{T=mergeCfg(JSON.parse(j))}catch(e){}}}
  if(fromLink&&!docHash)lsSet('swissarena.locked','1');
  S.lockedLink=!docHash&&(fromLink||lsGet('swissarena.locked')==='1');
}
const MOD_HIDE=['competenze'];
function enabledMods(){return Object.keys(MOD_NAMES).filter(m=>!MOD_HIDE.includes(m)&&T.mods[m]&&mapAllows(m))}
function applyCfg(){
  [...$('mods').children].forEach(b=>{b.hidden=MOD_HIDE.includes(b.dataset.m)||!(T.mods[b.dataset.m]&&mapAllows(b.dataset.m))});
  $('mods').style.gridTemplateColumns='repeat('+Math.max(1,enabledMods().length)+',minmax(0,1fr))';$('mods').classList.toggle('n7',enabledMods().length>=7);
  $('mods').hidden=enabledMods().length<2&&!S.teacher;
  if(S.mod!=='pm'&&!T.mods[S.mod]){const f=enabledMods()[0]||'esplora';const b=[...$('mods').children].find(x=>x.dataset.m===f);if(b)b.click()}
  for(const c in T.cats){if(!T.cats[c])S.cats[c]=0}
  if(!Object.values(S.cats).some(Boolean)){const f=Object.keys(T.cats).find(c=>T.cats[c]);if(f)S.cats[f]=1}
  for(const l of Object.keys(LAY_NAMES))if(T.lay[l]===undefined)T.lay[l]=1;
  for(const l in T.lay){if(!T.lay[l])S.layers[l]=0}
  [...$('chips').children].forEach(b=>{if(!b.dataset.l)return;b.hidden=!T.lay[b.dataset.l];b.setAttribute('aria-pressed',!!S.layers[b.dataset.l])});
  if(!S.teacher){$('nSel').value=String(T.n);S.ans=T.ans}
  $('quizSet').hidden=$('nLbl').hidden=$('nSel').hidden=$('ansLbl').hidden=$('ansChips').hidden=!S.teacher;
  $('roleBadge').hidden=!S.teacher;
  $('tOpen').hidden=!!S.lockedLink&&!S.teacher;$('tSect').hidden=!!S.lockedLink&&!S.teacher;
  renderSetup();if(S.H)draw();
}
function renderTeacherPanel(){pmSyncTeacher();$('tQ').value=T.q||'';
  const chk=(path,label,val)=>'<label class="chk"><input type="checkbox" data-p="'+path+'"'+(val?' checked':'')+'>'+label+'</label>';
  $('tMods').innerHTML=Object.keys(MOD_NAMES).map(m=>chk('mods.'+m,MOD_NAMES[m],T.mods[m])).join('');
  $('tActs').innerHTML=Object.keys(ACT_LIST).map(m=>'<div class="lbl" style="margin-top:6px">'+MOD_NAMES[m]+'</div>'+ACT_LIST[m].map(([k,n])=>chk('acts.'+m+'.'+k,n,T.acts[m][k])).join('')).join('');
  $('tCats').innerHTML=Object.keys(CAT_NAMES).map(c=>chk('cats.'+c,CAT_NAMES[c],T.cats[c])).join('');
  $('tLay').innerHTML=Object.keys(LAY_NAMES).map(l=>chk('lay.'+l,LAY_NAMES[l],T.lay[l])).join('');
  $('nSel').value=String(T.n);
  $('ansChips').innerHTML=chipHTML([['scegli','Scegli tra 4 nomi'],['scrivi','Scrivi il nome']],v=>T.ans===v,'ans');
}
$('tPanel').addEventListener('change',e=>{const c=e.target.closest('input[data-p]');if(!c)return;const p=c.dataset.p.split('.');let o=T;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=c.checked?1:0;
  /* almeno un modulo e un'attività per modulo */
  if(!enabledMods().length){T.mods.esplora=1;renderTeacherPanel()}
  saveCfg();$('tLink').hidden=true;$('tCopyMsg').textContent='';applyCfg()});
$('nSel').addEventListener('change',()=>{if(S.teacher){T.n=+$('nSel').value;saveCfg()}});
document.addEventListener('click',e=>{const b=e.target.closest('.chip[data-ans]');if(b&&S.teacher){T.ans=b.dataset.ans;saveCfg();renderTeacherPanel()}},true);
function openTeacher(){S.teacher=true;$('tPin').hidden=true;$('tPanel').hidden=false;$('tOpen').hidden=true;renderTeacherPanel();applyCfg()}
$('tOpen').addEventListener('click',()=>{
  if(S.teacher)return;const has=lsGet('swissarena.pin');$('tPin').hidden=false;$('tPinIn').value='';$('tPinMsg').textContent='';
  $('tPinLbl').textContent=has?'Inserisci il PIN docente':'Scegli un PIN di 4–8 cifre per proteggere la modalità docente';$('tPinIn').focus();
});
function tryPin(){
  const v=$('tPinIn').value.trim(),has=lsGet('swissarena.pin');
  if(!/^\d{4,8}$/.test(v)){$('tPinMsg').textContent='Il PIN deve avere da 4 a 8 cifre.';return}
  if(!has){lsSet('swissarena.pin',pinHash(v));openTeacher();return}
  if(pinHash(v)===has)openTeacher();else{$('tPinMsg').textContent='PIN errato.';$('tPinIn').value=''}
}
$('tPinOk').addEventListener('click',tryPin);$('tPinIn').addEventListener('keydown',e=>{if(e.key==='Enter')tryPin()});
$('tExit').addEventListener('click',()=>{S.teacher=false;$('tPanel').hidden=true;$('tOpen').hidden=false;$('tLink').hidden=true;applyCfg()});
$('tCopy').addEventListener('click',async()=>{
  const url=location.origin+location.pathname+'#c='+encodeURIComponent(encCfg());
  const li=$('tLink');li.value=url;li.hidden=false;li.select();
  let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(e2){}}
  $('tCopyMsg').textContent=ok?'Link copiato. Aprilo sui tablet degli allievi: troveranno solo quello che hai scelto.':'Copia il link qui sopra (tienilo premuto) e aprilo sui tablet degli allievi.';
});
/* configurazione condivisa online (stesso database della classifica): il docente pubblica, i tablet degli allievi la leggono da soli */
const CFG_REMOTE='config_docente';
async function cfgReq(opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{const r=await fetch(LB_URL.replace(/\/$/,'')+'/'+CFG_REMOTE+'.json',Object.assign({signal:c.signal},opt));if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}}
async function cfgPull(){
  if(!LB_URL||S.teacher||/docente/.test(location.hash||''))return;
  try{const o=await cfgReq();if(!o||!o.cfg)return;const cfg=JSON.parse(o.cfg);T=mergeCfg(cfg);saveCfg();
    if(!lsGet('swissarena.pin')){lsSet('swissarena.locked','1');S.lockedLink=true}
    applyCfg()}catch(e){}
}
$('tPub').addEventListener('click',async()=>{
  const m=$('tPubMsg');if(!LB_URL){m.textContent='Il database online non è ancora collegato: per ora usa il link qui sotto.';return}
  m.textContent='Pubblico…';
  try{const cur=await cfgReq(),my=lsGet('swissarena.pin')||'';
    if(cur&&cur.pin&&cur.pin!==my){m.textContent='Non pubblicato: la configurazione online è protetta da un altro PIN docente.';return}
    await cfgReq({method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({cfg:JSON.stringify(T),pin:my,t:Date.now()})});
    m.textContent='Pubblicato. I tablet degli allievi lo applicano alla prossima apertura dell\'app.'}
  catch(e){m.textContent='Non riesco a pubblicare (connessione?). Riprova.'}
});
loadCfg();cfgPull();document.addEventListener('visibilitychange',()=>{if(!document.hidden)cfgPull()});

/* ---------- scelta della carta ---------- */
function mapUI(){
  const ids=Object.keys(MAPS);
  $('mapSel').innerHTML=ids.map(id=>{const M=MAPS[id];return '<button class="mapb" type="button" role="radio" data-m="'+id+'" aria-checked="'+(S.mapId===id)+'"'+(M.soon?' disabled':'')+'>'+M.name+'<small>'+M.sub+'</small></button>'}).join('');
  $('mapSel2').innerHTML=ids.map(id=>'<option value="'+id+'"'+(MAPS[id].soon?' disabled':'')+'>'+MAPS[id].name+(MAPS[id].soon?' (in preparazione)':'')+'</option>').join('');
  $('mapSel2').value=S.mapId||'arena';
  if(S.map)$('startTx').textContent=S.map.intro;
  const lock=!!S.lockedLink&&!S.teacher&&mapOK(T.map);
  $('mapSel').hidden=lock;$('mapSect').hidden=lock;
}
function setMap(id){
  if(!mapOK(id)||!S.cv)return;
  if(id===S.mapId){mapUI();return}
  const wasSat=!!S.sat;
  loadMap(id);lsSet('swissarena.map',id);T.map=id;saveCfg();if(!MAPS[id].virtual)S.lastPhys=id;
  S.H=null;S.Hi=null;S.Ht=null;S.tp=null;S.sel=null;S.pinM=null;S.lastRec=0;
  if(S.prevGray){S.prevGray.delete();S.prevGray=null}
  resetModState();if(S.pm)pmClose();
  S.vz=1;S.vx=0;S.vy=0;
  mapUI();applyCfg();
  if(wasSat&&!MAPS[id].virtual)exitSat();
  if(MAPS[id].virtual){enterSat();return}
  if(S.live){setState('Cerco la carta…');$('sub').textContent='Inquadra la carta'}
  else if(S.frame){draw();analyze(S.frame)}
}
$('mapSel').addEventListener('click',e=>{const b=e.target.closest('.mapb');if(b&&!b.disabled)setMap(b.dataset.m)});
$('mapSel2').addEventListener('change',e=>{setMap(e.target.value);$('menu').hidden=true;$('bMenu').setAttribute('aria-pressed',false)});

/* ---------- colla dell'interfaccia ---------- */
$('bMenu').addEventListener('click',()=>{const h=$('menu').hidden;$('menu').hidden=!h;$('bMenu').setAttribute('aria-pressed',h)});
$('stage').addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!e.target.closest('#menu')&&!e.target.closest('#bMenu')){$('menu').hidden=true;$('bMenu').setAttribute('aria-pressed',false)}});
$('mCam').addEventListener('click',()=>{if(S.ready){$('menu').hidden=true;$('bMenu').setAttribute('aria-pressed',false);startLive()}});
$('file').addEventListener('change',()=>{$('menu').hidden=true;$('bMenu').setAttribute('aria-pressed',false)});
$('bAct').addEventListener('click',()=>{S.actOpen=!S.actOpen;renderSetup()});
$('bFold').addEventListener('click',()=>{const f=$('card').classList.toggle('folded');$('bFold').textContent=f?'▴':'▾';$('bFold').setAttribute('aria-label',f?'Apri il pannello':'Riduci il pannello')});
const NOLOCK='Inquadra la carta per poter rispondere.';
let hintTimer=null;
new MutationObserver(()=>{const h=$('hint');if(h.hidden){clearTimeout(hintTimer);return}clearTimeout(hintTimer);hintTimer=setTimeout(()=>{h.hidden=true},9000)}).observe($('hint'),{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});

/* ---------- dispositivo ---------- */
const DEVN={phone:'Smartphone',tab:'Tablet',big:'Schermo grande'};
S.devPref=lsGet('swissarena.dev')||'auto';
function detectDev(){const w=innerWidth,h=innerHeight,m=Math.min(w,h);
  if(m<500)return 'phone';
  const coarse=matchMedia('(pointer:coarse)').matches;
  return (coarse||m<=820)?'tab':'big';}
function applyDev(){
  const d=(S.devPref&&S.devPref!=='auto')?S.devPref:detectDev(),land=innerWidth>innerHeight;
  const b=document.body;b.classList.remove('d-phone','d-tab','d-big','land','port');
  b.classList.add('d-'+d,land?'land':'port');S.dev=d;if(!S.lvlInit){S.lvlInit=1;$('chipsWrap').classList.add('folded');$('lvlTog').textContent='▴'}
  const sel=$('devSel');if(sel){sel.options[0].textContent='Automatico (ora: '+DEVN[detectDev()]+')'}
  if(S.frame)layoutView();
}
(function(){const sel=$('devSel');sel.innerHTML='<option value="auto">Automatico</option>'+Object.keys(DEVN).map(k=>'<option value="'+k+'">'+DEVN[k]+'</option>').join('');sel.value=S.devPref;
  sel.addEventListener('change',()=>{S.devPref=sel.value;lsSet('swissarena.dev',S.devPref);applyDev()});
  window.addEventListener('resize',applyDev);window.addEventListener('orientationchange',()=>setTimeout(applyDev,200));applyDev();})();
/* ---- stile geoportale: ricerca, coordinate, interruttore ---- */
function setStyle(on){document.body.classList.toggle('geo',on);$('bStyle').textContent='Stile geoportale: '+(on?'sì':'no (classico)');$('bStyle').setAttribute('aria-pressed',on);lsSet('swissarena.stile',on?'geo':'classico');if(!on){$('gsList').hidden=true;$('coordBox').hidden=true}}
$('bStyle').addEventListener('click',()=>setStyle(!document.body.classList.contains('geo')));
setStyle(lsGet('swissarena.stile')!=='classico');
let GSX=null;
function gsIndex(){if(GSX)return GSX;const a=[];
  for(const c of DB.com)a.push({n:c.n,x:c.c[0],y:c.c[1],t:'Comune',z:5,k:c.k});
  DB.cant.forEach((c,i)=>{const k=i+1;if(c.c)a.push({n:cantName(k),x:c.c[0],y:c.c[1],t:'Cantone',z:1.6})});
  for(const p of DB.poi){if(p.t==='l'){const l=DB.lake[p.li];if(l){const q=lakeLabelPos(l);if(q)a.push({n:p.n,x:q[0],y:q[1],t:'Lago',z:4})}}else a.push({n:p.n.replace(/\s*\(.*\)/,''),x:p.x,y:p.y,t:p.t==='c'?'Città':p.t==='v'?'Vetta':'Passo',z:5})}
  for(const d of (DB.dam||[]))a.push({n:d.n.replace(/\s*\(.*\)/,''),x:d.x,y:d.y,t:'Diga',z:5});
  a.forEach(o=>o.q=norm(o.n));return GSX=a}
function gsGo(o){
  $('gsList').hidden=true;$('gsIn').value=o.n;$('gsIn').blur();
  S.marks=[{x:o.x,y:o.y,col:'#D52B1E',dot:1,r:10,label:o.n}];S.pinM=[o.x,o.y];S.hl=null;
  if(S.sat){const s=S.sat;s.cx=o.x;s.cy=o.y;s.k=Math.min(s.kmax,Math.max(s.k,s.kmin*o.z));satClamp();satSchedule()}
  if(S.H)draw();gsCoord([o.x,o.y])}
function gsCoord(m){if(!document.body.classList.contains('geo')||!m)return;const l=toLV95(m[0],m[1]),w=lv95ToWgs(l[0],l[1]),f=n=>fmtN(n);
  $('coordBox').hidden=false;$('coordBox').innerHTML='LV95: E '+f(l[0])+' · N '+f(l[1])+'<br>WGS84: '+w[1].toFixed(4).replace('.',',')+'° N, '+w[0].toFixed(4).replace('.',',')+'° E'}
$('gsIn').addEventListener('input',()=>{const v=norm($('gsIn').value),L=$('gsList');if(v.length<2){L.hidden=true;return}
  const m=gsIndex().filter(o=>o.q.includes(v)).sort((a,b)=>(b.q.startsWith(v)-a.q.startsWith(v))||(a.t==='Comune')-(b.t==='Comune')||a.n.localeCompare(b.n)).slice(0,8);
  L.innerHTML=m.map((o,i)=>'<button type="button" data-i="'+i+'">'+esc(o.n)+'<small>'+o.t+'</small></button>').join('')||'<button type="button" disabled>Nessun risultato</button>';L.hidden=false;L._m=m});
$('gsList').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)gsGo($('gsList')._m[+b.dataset.i])});
$('gsIn').addEventListener('keydown',e=>{if(e.key==='Enter'){const f=$('gsList').querySelector('button[data-i]');if(f)f.click()}else if(e.key==='Escape')$('gsList').hidden=true});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#gSearch'))$('gsList').hidden=true});
$('view').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')gsCoord(evMap(e))});
$('view').addEventListener('click',e=>{if(!S.noClick)gsCoord(evMap(e))});
/* ---- strumento di misura (distanza / area) ---- */
S.meas={mode:'',pts:[]};
function measKm(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])*KM}
function measFmt(v,u){return (v<10?v.toFixed(2):v<100?v.toFixed(1):Math.round(v)).toString().replace('.',',')+' '+u}
function measUpd(){const m=S.meas,p=m.pts;$('mDist').setAttribute('aria-pressed',m.mode==='dist');$('mArea').setAttribute('aria-pressed',m.mode==='area');
  let t='';if(!m.mode)t='Scegli Distanza o Area, poi tocca i punti sulla carta.';
  else if(m.mode==='dist'){let d=0;for(let i=1;i<p.length;i++)d+=measKm(p[i-1],p[i]);t=p.length<2?'Tocca i punti del percorso sulla carta.':'<b>Lunghezza: '+measFmt(d,'km')+'</b>'+(p.length>2?'<br>'+(p.length-1)+' tratti':'')}
  else{if(p.length<3)t='Tocca almeno 3 punti per delimitare un\'area.';else{let a=0,per=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1];per+=measKm(p[i],q)}a=Math.abs(a)/2*KM*KM;t='<b>Area: '+measFmt(a,'km²')+'</b><br>Perimetro: '+measFmt(per,'km')}}
  $('mRes').innerHTML=t}
function measTap(m){S.meas.pts.push([m[0],m[1]]);measUpd();draw()}
function measSet(mode){S.meas.mode=mode;S.meas.pts=[];measUpd();draw()}
$('zMeas').addEventListener('click',()=>{const b=$('measBox');b.hidden=!b.hidden;if(b.hidden){S.meas.mode='';S.meas.pts=[];draw()}else measUpd()});
$('mDist').addEventListener('click',()=>measSet('dist'));$('mArea').addEventListener('click',()=>measSet('area'));
$('mClr').addEventListener('click',()=>{S.meas.pts=[];measUpd();draw()});
function drawMeas(ctx,H,k){const m=S.meas;if(!m||!m.mode||!m.pts.length)return;
  const q=m.pts.map(p=>proj(H,p[0],p[1]));if(q.some(v=>!v))return;
  ctx.lineJoin='round';ctx.lineCap='round';
  const path=()=>{ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));if(m.mode==='area'&&q.length>2)ctx.closePath()};
  if(m.mode==='area'&&q.length>2){path();ctx.fillStyle='rgba(213,43,30,.2)';ctx.fill()}
  path();ctx.strokeStyle='#fff';ctx.lineWidth=5*k;ctx.stroke();ctx.strokeStyle='#D52B1E';ctx.lineWidth=2.4*k;ctx.stroke();
  if(m.mode==='dist')for(let i=1;i<q.length;i++){const d=measKm(m.pts[i-1],m.pts[i]);drawTag(ctx,(q[i-1][0]+q[i][0])/2,(q[i-1][1]+q[i][1])/2-9*k,measFmt(d,'km'),k*.9,'#fff')}
  q.forEach(v=>{ctx.beginPath();ctx.arc(v[0],v[1],4.5*k,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#D52B1E';ctx.lineWidth=2*k;ctx.stroke()})}
/* barra moduli apribile */
function setBar(off){document.body.classList.toggle('barOff',off);const t=$('barTog');t.textContent=off?'Moduli ▴':'▾';t.setAttribute('aria-label',off?'Mostra la barra dei moduli':'Nascondi la barra dei moduli');lsSet('swissarena.baroff',off?'1':'0')}
$('barTog').addEventListener('click',()=>setBar(!document.body.classList.contains('barOff')));
setBar(false);
/* risposta del quiz sulla carta */
function syncToast(){
  const z=S.qz,qz=$('quiz'),t=$('qToast'),fb=$('qFb'),n=$('qNext');
  const live=!!(z&&!z.over&&!qz.hidden);
  qz.classList.toggle('tt',live);
  const show=live&&!fb.hidden&&fb.textContent;
  t.hidden=!show;
  if(show){t.className='toast '+(fb.classList.contains('ok')?'ok':'no');$('qToastTx').textContent=fb.textContent;const tn=$('qToastNext');tn.hidden=n.hidden;tn.textContent=n.textContent}
}
$('qToastNext').addEventListener('click',()=>{$('qNext').click()});
{const o=new MutationObserver(syncToast);
 o.observe($('qFb'),{attributes:true,childList:true,characterData:true,subtree:true});
 o.observe($('qNext'),{attributes:true,childList:true,characterData:true,subtree:true});
 o.observe($('quiz'),{attributes:true,attributeFilter:['hidden']});}
function refreshUI(){
  $('start').hidden=!(S.ready&&!S.live&&!S.frame&&$('msg').hidden)||S.pm;
  const vis=['info','setup','learn','quiz','comp'].some(id=>!$(id).hidden);
  $('panel').hidden=!vis||(!S.ready)||S.pm;
  $('cardTitle').textContent=!$('quiz').hidden?'Quiz':S.mod==='cantoni'?'Cantoni':S.mod==='luoghi'?'Luoghi':S.mod==='popolazione'?'Popolazione':S.mod==='competenze'?'Sfide':S.mod==='regioni'?'Regioni naturali':S.mod==='fiumi'?'Acque':S.mod==='tiregioni'?'Ticino':'Esplora';
  $('satAttr').hidden=!S.sat;if(!S.H)$('scaleBar').hidden=true;$('bRe').hidden=!S.live;$('zoomCtl').hidden=$('view').hidden||!S.frame;$('lhook').hidden=$('zoomCtl').hidden;
  $('mCam').textContent=S.live?'Riavvia la fotocamera':'Avvia la fotocamera';
  const z=S.qz;if(z&&!z.over&&!z.answered&&!S.H&&z.qs[z.i].mode!=='foto'){$('qNote').textContent=NOLOCK;$('qNote').hidden=false}
  else if(z&&$('qNote').textContent===NOLOCK&&S.H){$('qNote').hidden=true}
}
setInterval(refreshUI,250);

(async()=>{
  try{
    await bootCv();
    mapUI();S.ready=true;msg('','',false);setState('Pronto','ok');applyCfg();if(S.map&&S.map.virtual)enterSat();if(T.pm&&T.pm.on)pmOpen();
    if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)$('bCam').disabled=false;else $('bCam').hidden=true;
  }catch(e){msg('Non parte',String(e.message||e));setState('Errore','bad')}
})();

// Zeichnet die Karte: Boden, Gebäude, Figuren, Licht und Bewegung. Gebäudeformen stehen in grafik.js.
'use strict';
const PX=3.2,CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h01=(x,y,k=0)=>{let n=Math.imul(x*374761+y*668265+k*982451+12345,1274126177);n^=n>>>15;n=Math.imul(n,2246822519);n^=n>>>13;return (n>>>0)/4294967296};
// ===== Bilder als fertige Pixelbilder zwischenspeichern =====
const SPR=new Map();const SR=()=>Math.min(3.4,Math.max(2,DPR*1.35));
function rasterize(rec,url,lights){
  const im=new Image(),l2=lights?new Image():null;let left=lights?2:1;
  const go=()=>{if(--left)return;const c=document.createElement('canvas'),R=SR();c.width=Math.ceil(rec.w*R);c.height=Math.ceil(rec.h*R);const g=c.getContext('2d');
    g.drawImage(im,0,0,c.width,c.height);
    if(rec.night){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(20,34,84,.5)';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';
      if(l2){g.shadowColor='#ffb84d';g.shadowBlur=7*R;g.drawImage(l2,0,0,c.width,c.height);g.shadowBlur=0;g.drawImage(l2,0,0,c.width,c.height)}}
    const a=document.createElement('canvas');a.width=a.height=96;const q=a.getContext('2d',{willReadFrequently:true});q.drawImage(c,0,0,96,96);
    try{rec.a=q.getImageData(0,0,96,96).data;let y=0;for(;y<96;y++){let hit=0;for(let x=30;x<66;x++)if(rec.a[(y*96+x)*4+3]>150)hit++;if(hit>1)break}rec.top=y/96*rec.h}catch(e){rec.a=null}
    rec.c=c;rec.ok=1};
  im.onload=go;im.src=url;if(l2){l2.onload=go;l2.src=lights}}
function spr(t,v=0,k=0,n=NIGHT){const key=t+'|'+v+'|'+k+'|'+(n?1:0);let r=SPR.get(key);if(r)return r;
  const d=sprSvg(t,v,k);r={w:d.w*PX,h:d.h*PX,ox:d.ox*PX,oy:d.oy*PX,top:d.oy*PX*.5,night:n,eav:d.eav,s:d.s,ok:0};SPR.set(key,r);rasterize(r,svgURL(d.svg),n&&d.lights?svgURL(d.lights):null);return r}
const FZ=1.46;// Pixel je Zeichen-Einheit
function fsp(id,teil,m='v',g=''){const key='f|'+id+teil+m+g+(NIGHT?1:0);let r=SPR.get(key);if(r)return r;const [x,y,w,h]=FBOX;r={w:w*FZ,h:h*FZ,night:NIGHT,ok:0};SPR.set(key,r);
  rasterize(r,svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w*12}" height="${h*12}">${figTeil(CHR[id].d,teil,m,g)}</svg>`));return r}
// Figur aus Teilen zeichnen. o: m Ansicht, g Gesicht, fl gespiegelt, hub, dreh, wl/wr Armwinkel, fa/fb Füße, kn Kopfneigung, sq Stauchung
function figur(id,X,Y,o){const T=(t,px,py,w,m='v',g='')=>{const r=fsp(id,t,m,g);if(!r.ok)return;ctx.save();ctx.translate(px,py);if(w)ctx.rotate(w);ctx.drawImage(r.c,(FBOX[0]-10)*FZ,FBOX[1]*FZ,r.w,r.h);ctx.restore()};
  const kid=CHR[id].d.kid?.8:1,m=o.m||'v';ctx.save();ctx.translate(X,Y);ctx.scale((o.fl?-1:1)*kid,kid);
  T('fuss',-2.3*FZ,-28.9*FZ-(o.fa||0),0);T('fuss',1.5*FZ,-28.9*FZ-(o.fb||0),0);
  ctx.translate(0,-(o.hub||0));if(o.dreh)ctx.rotate(o.dreh);if(o.sq)ctx.scale(1/o.sq,o.sq);
  const arm=(i,w)=>{const r=fsp(id,i?'armr':'arm');if(!r.ok)return;ctx.save();ctx.translate((ARMP[i][0]-10)*FZ,(ARMP[i][1]-28.9)*FZ);ctx.rotate(w);ctx.drawImage(r.c,(FBOX[0]-10)*FZ,(FBOX[1]-8)*FZ,r.w,r.h);ctx.restore()};
  const wl=o.wl==null?.26:o.wl,wr=o.wr==null?-.26:o.wr;if(m==='h'){arm(0,wl);arm(1,wr)}
  T('koerper',0,-28.9*FZ,0,m==='h'?'h':'v');if(m!=='h'){arm(0,wl);arm(1,wr)}
  ctx.save();ctx.translate(0,-15*FZ);if(o.kn)ctx.rotate(o.kn);const r=fsp(id,'kopf',m,m==='h'?'':o.g||'');const q=r.ok?r:fsp(id,'kopf',m,'');if(q.ok)ctx.drawImage(q.c,(FBOX[0]-10)*FZ,(FBOX[1]-15)*FZ,q.w,q.h);ctx.restore();
  if(o.vor)o.vor();ctx.restore()}
function kinderwagen(x,y,t,fl){ctx.save();ctx.translate(x,y);if(fl)ctx.scale(-1,1);ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(1,1,13,3.6,0,0,7);ctx.fill();ln([[-9,-19],[-4,-12]],'#33231f',2.6);ln([[-9,-19],[-12,-19.5]],'#33231f',3);
  ctx.beginPath();ctx.moveTo(-9,-14);ctx.lineTo(11,-14);ctx.quadraticCurveTo(10,-4,1,-4);ctx.quadraticCurveTo(-7,-4,-9,-14);ctx.closePath();ctx.fillStyle=nt('#3f8fae');ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=1.4;ctx.stroke();
  circ(1.5,-16.5,3.6,nt('#f6d2b4'),1.1);circ(.6,-17,.6,'#33231f');circ(3,-17,.6,'#33231f');ctx.beginPath();ctx.moveTo(0,-14);ctx.arc(0,-14,11.5,-1.35,0);ctx.closePath();ctx.fillStyle=nt('#58b0cf');ctx.fill();ctx.stroke();ln([[0,-14],[7,-23]],'#33231f88',.9);
  for(const a of [-5,7]){circ(a,-1.2,3.7,nt('#3a3f45'),1.1);const w=t*6;ln([[a-2.4*Math.cos(w),-1.2-2.4*Math.sin(w)],[a+2.4*Math.cos(w),-1.2+2.4*Math.sin(w)]],'#d8dde0',1)}ctx.restore()}
// Trifft der Finger das Bild oder nur die durchsichtige Fläche drumherum?
function opaqueAt(r,u,v){if(u<0||v<0||u>=1||v>=1)return false;if(!r.a)return true;
  for(const [dx,dy] of [[0,0],[2,0],[-2,0],[0,2],[0,-2]]){const x=Math.min(95,Math.max(0,Math.floor(u*96)+dx)),y=Math.min(95,Math.max(0,Math.floor(v*96)+dy));if(r.a[(y*96+x)*4+3]>90)return true}return false}
const corner=b=>iso(b.x-.5,b.y-.5);
const bKey=b=>b.t==='halle'?'halle'+Math.min(2,b.ph):!b.f?(BLD[b.t].s===2?'bau2':'bau1'):b.t;
// Oberkante eines Gebäudes auf der Karte (für Blasen und Pfeile)
function bTop(b){const r=spr(bKey(b),b.v||0),[,Y]=corner(b);return Y-r.oy+r.top}

// ===== Boden: wird einmal gemalt und dann nur noch verschoben =====
let GND=null;const GX0=-790,GY0=-90,GW=1480,GH=850;
function ground(w,A,kalk){
  const snow=SNOWY,key=[kalk,w.un.join(),snow,NIGHT].join('|');if(GND&&GND.key===key)return GND;
  const Q=Math.min(2,Math.max(1.4,DPR)),c=GND?GND.c:document.createElement('canvas');c.width=GW*Q;c.height=GH*Q;const g=c.getContext('2d');g.scale(Q,Q);g.translate(-GX0,-GY0);
  const dia=(X,Y,f,k=1)=>{g.beginPath();g.moveTo(X,Y-16*k);g.lineTo(X+32*k,Y);g.lineTo(X,Y+16*k);g.lineTo(X-32*k,Y);g.closePath();g.fillStyle=f;g.fill()};
  const q4=(a,f)=>{g.beginPath();a.forEach((p,i)=>{const [X,Y]=iso(...p);i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.fillStyle=f;g.fill()};
  // Erdkante unten: die Karte liegt wie ein Modell auf dem Tisch
  const L=iso(-3.5,19.5),B=iso(19.5,19.5),Rr=iso(19.5,-.5);
  const side=(a,b,cs)=>{const n=46;[[0,13],[13,26],[26,40]].forEach(([z0,z1],i)=>{g.beginPath();g.moveTo(a[0],a[1]+z0);g.lineTo(b[0],b[1]+z0);for(let k=n;k>=0;k--){const j=k/n,o=i===2?h01(k,i,7)*9:h01(k,i,5)*4;g.lineTo(a[0]+(b[0]-a[0])*j,a[1]+(b[1]-a[1])*j+z1+o)}g.closePath();g.fillStyle=cs[i];g.fill()});
    for(let k=0;k<34;k++){const j=h01(k,3,9),z=8+h01(k,4,9)*24;g.fillStyle='#ffffff1f';g.beginPath();g.ellipse(a[0]+(b[0]-a[0])*j,a[1]+(b[1]-a[1])*j+z,2+h01(k,5)*4,1.5+h01(k,6)*2,.4,0,7);g.fill()}};
  side(B,Rr,['#6d4a30','#5c3d28','#4a3021'].map(x=>x));side(L,B,['#8d6340','#7a5437','#66442c']);
  const top=(a,b,f)=>{g.beginPath();g.moveTo(a[0],a[1]-1);g.lineTo(b[0],b[1]-1);for(let k=60;k>=0;k--){const j=k/60;g.lineTo(a[0]+(b[0]-a[0])*j,a[1]+(b[1]-a[1])*j+3+h01(k,1,2)*6)}g.closePath();g.fillStyle=f;g.fill()};
  top(L,B,snow?'#f7fbfd':kalk?'#8f9a68':'#79b152');top(B,Rr,snow?'#d5e1ea':kalk?'#78835a':'#639a42');
  // Felder
  for(let y=0;y<N;y++)for(let x=-3;x<N;x++){const [X,Y]=iso(x,y),r=k=>h01(x,y,k);
    if(x<0){dia(X,Y,kalk?(snow?'#d9d5cc':'#a99c86'):(snow?'#e6ecee':x===-1?'#cbbd9c':'#9cc47a'),1.02);
      if(kalk)for(let k=0;k<7;k++){g.fillStyle=k%2?'#00000018':'#ffffff30';g.fillRect(X-22+r(k)*44,Y-6+r(k+9)*12,2.4,1.6)}
      else if(x<-1&&r(1)<.55){const cx=X+r(2)*14-7,cy=Y+r(3)*6-3;g.fillStyle='#00000022';g.beginPath();g.ellipse(cx+3,cy+2,10,4,0,0,7);g.fill();g.fillStyle='#6b4a30';g.fillRect(cx-1.2,cy-9,2.4,10);for(const [a,b,q,f] of [[-5,-13,7,'#4c8f48'],[5,-12,6.6,'#3f7f3f'],[0,-19,7.4,'#5da355']]){g.fillStyle=f;g.beginPath();g.arc(cx+a,cy+b,q,0,7);g.fill()}if(snow){g.fillStyle='#ffffffe6';g.beginPath();g.ellipse(cx,cy-23,6.4,3.4,0,0,7);g.fill();g.beginPath();g.ellipse(cx-6,cy-17,4,2,0,0,7);g.fill()}}
      else if(x===-1&&y%3===0){g.strokeStyle='#6b7a84';g.lineWidth=1.6;const [a1,b1]=iso(-.6,y-.5),[a2,b2]=iso(-.6,y+.5);g.beginPath();g.moveTo(a1,b1);g.lineTo(a1,b1-7);g.moveTo(a2,b2);g.lineTo(a2,b2-7);g.moveTo(a1,b1-6);g.lineTo(a2,b2-6);g.stroke()}
      continue}
    if(isWater(x,A)){dia(X,Y,x===0?'#2f86ad':'#3b97bd',1.02);g.fillStyle='#ffffff10';g.beginPath();g.ellipse(X+r(1)*20-10,Y,14,4,0,0,7);g.fill();
      if(x===0){const a=iso(-.5,y-.5),b=iso(-.5,y+.5);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(b[0]+7,b[1]+3.5);g.lineTo(a[0]+7,a[1]+3.5);g.fillStyle='#1d5f80aa';g.fill()}
      if(x===1)q4([[1.32,y-.5],[1.5,y-.5],[1.5,y+.5],[1.32,y+.5]],snow?'#e9eef0':'#c9bda4');if(x===1)q4([[1.24,y-.5],[1.32,y-.5],[1.32,y+.5],[1.24,y+.5]],'#7d7463');continue}
    if(isRail(x,A)){dia(X,Y,snow?'#dcd8d0':'#988b78',1.02);for(let k=0;k<12;k++){g.fillStyle=k%3?'#0000001f':'#ffffff40';g.fillRect(X-24+r(k)*48,Y-7+r(k+20)*14,2.6,1.8)}
      for(const o of [-.38,-.13,.12,.37]){q4([[x-.32,y+o-.05],[x+.32,y+o-.05],[x+.32,y+o+.05],[x-.32,y+o+.05]],'#6b4a33')}
      for(const o of [-.18,.18]){q4([[x+o-.03,y-.5],[x+o+.03,y-.5],[x+o+.03,y+.5],[x+o-.03,y+.5]],'#5c656e');q4([[x+o-.03,y-.5],[x+o,y-.5],[x+o,y+.5],[x+o-.03,y+.5]],'#dfe5ea')}continue}
    const own=unlocked(x,y,w);
    if(isRoad(x,y,A)){// Straße mit Bürgersteig, Bordstein, Mittellinie, Zebrastreifen
      dia(X,Y,own?(snow?'#7c858f':'#626a75'):(snow?'#8f979f':'#5b6069'),1.02);for(let k=0;k<5;k++){g.fillStyle='#ffffff12';g.fillRect(X-18+r(k)*36,Y-6+r(k+5)*12,3,1.4)}
      const e=(a,b)=>isRoad(x+a,y+b,A)||!inMap(x+a,y+b),W=.2,sw=own?(snow?'#eef3f5':'#d9cfbb'):(snow?'#ccd3d8':'#a79d8b'),cb=own?'#fff9ec':'#c2b9a8';
      const st=(p,p2)=>{q4(p,sw);q4(p2,cb)};
      if(!e(-1,0))st([[x-.5,y-.5],[x-.5+W,y-.5],[x-.5+W,y+.5],[x-.5,y+.5]],[[x-.5+W-.04,y-.5],[x-.5+W,y-.5],[x-.5+W,y+.5],[x-.5+W-.04,y+.5]]);
      if(!e(1,0))st([[x+.5-W,y-.5],[x+.5,y-.5],[x+.5,y+.5],[x+.5-W,y+.5]],[[x+.5-W,y-.5],[x+.5-W+.04,y-.5],[x+.5-W+.04,y+.5],[x+.5-W,y+.5]]);
      if(!e(0,-1))st([[x-.5,y-.5],[x+.5,y-.5],[x+.5,y-.5+W],[x-.5,y-.5+W]],[[x-.5,y-.5+W-.04],[x+.5,y-.5+W-.04],[x+.5,y-.5+W],[x-.5,y-.5+W]]);
      if(!e(0,1))st([[x-.5,y+.5-W],[x+.5,y+.5-W],[x+.5,y+.5],[x-.5,y+.5]],[[x-.5,y+.5-W],[x+.5,y+.5-W],[x+.5,y+.5-W+.04],[x-.5,y+.5-W+.04]]);
      for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])if(e(a,0)&&e(0,b)&&!isRoad(x+a,y+b,A)&&inMap(x+a,y+b)){const u=x+a*.5,v=y+b*.5;q4([[u,v],[u-a*W,v],[u-a*W,v-b*W],[u,v-b*W]],sw)}
      g.strokeStyle='#0000001c';g.lineWidth=.7;g.beginPath();for(const o of [-.25,0,.25]){if(!e(-1,0)){const p=iso(x-.5,y+o),z=iso(x-.5+W-.04,y+o);g.moveTo(...p);g.lineTo(...z)}if(!e(1,0)){const p=iso(x+.5,y+o),z=iso(x+.5-W+.04,y+o);g.moveTo(...p);g.lineTo(...z)}if(!e(0,-1)){const p=iso(x+o,y-.5),z=iso(x+o,y-.5+W-.04);g.moveTo(...p);g.lineTo(...z)}if(!e(0,1)){const p=iso(x+o,y+.5),z=iso(x+o,y+.5-W+.04);g.moveTo(...p);g.lineTo(...z)}}g.stroke();
      const ax=A.rx.includes(x),ay=A.ry.includes(y),wc=own?'#fff8e8dd':'#ffffff55';
      if(ax&&!ay){const z=A.ry.some(k=>Math.abs(k-y)===1);if(z)for(let k=0;k<4;k++)q4([[x-.27+k*.145,y-.16],[x-.19+k*.145,y-.16],[x-.19+k*.145,y+.16],[x-.27+k*.145,y+.16]],wc);else for(const o of [-.3,.2])q4([[x-.022,y+o],[x+.022,y+o],[x+.022,y+o+.24],[x-.022,y+o+.24]],wc)}
      if(ay&&!ax){const z=A.rx.some(k=>Math.abs(k-x)===1);if(z)for(let k=0;k<4;k++)q4([[x-.16,y-.27+k*.145],[x+.16,y-.27+k*.145],[x+.16,y-.19+k*.145],[x-.16,y-.19+k*.145]],wc);else for(const o of [-.3,.2])q4([[x+o,y-.022],[x+o+.24,y-.022],[x+o+.24,y+.022],[x+o,y+.022]],wc)}
      if(ax&&ay){g.fillStyle='#4a515a';g.beginPath();g.ellipse(X,Y,5,2.5,0,0,7);g.fill();g.strokeStyle='#7d8791';g.lineWidth=.8;g.stroke()}continue}
    // Wiese, Brache oder Schnee
    const n=(Math.sin(x*.9+y*.4)+Math.sin(y*.8-x*.3))*.5,mix=(a,b)=>{const p=hx(a),z=hx(b),k=(n+1)/2;return `rgb(${p.map((m,i)=>Math.round(m+(z[i]-m)*k)).join()})`};
    dia(X,Y,own?(snow?mix('#e9f1f5','#f9fcfd'):kalk?mix('#9fb274','#b3c186'):mix('#86bf5d','#9ccf6f')):(snow?mix('#bccad2','#cad5da'):kalk?mix('#978b70','#a3987d'):mix('#6c9a55','#7aa660')),1.02);
    if((x+y)%2){dia(X,Y,own?'#ffffff12':'#0000000a')}
    const at=(k,f)=>{const a=r(k)-.5,b=r(k+40)-.5,p=iso(x+a*.86,y+b*.86);f(p[0],p[1],r(k+80))};
    if(snow){for(let k=0;k<3;k++)at(k,(a,b,z)=>{g.fillStyle=own?'#c4d7e455':'#9fb3c055';g.beginPath();g.ellipse(a,b,5+z*6,1.6+z*1.4,0,0,7);g.fill();g.fillStyle='#ffffffcc';g.beginPath();g.ellipse(a-1,b-1,4+z*5,1.2+z,0,0,7);g.fill()});
      if(r(30)<.35)at(5,(a,b)=>{g.strokeStyle=kalk?'#8a8462':'#7f9a68';g.lineWidth=1;g.beginPath();for(const d of [-2,0,2]){g.moveTo(a+d*.4,b);g.lineTo(a+d,b-5)}g.stroke()})}
    else{const gr=own?(kalk?['#7f9450','#c5cf98']:['#66a343','#b9e08c']):(kalk?['#756b52','#b4a98d']:['#547f42','#8fb873']);
      for(let k=0;k<7;k++)at(k,(a,b,z)=>{g.strokeStyle=gr[k%2];g.lineWidth=1;g.beginPath();g.moveTo(a-1.6,b);g.lineTo(a-2.4,b-2.6-z*1.6);g.moveTo(a,b);g.lineTo(a,b-3.4-z*2);g.moveTo(a+1.6,b);g.lineTo(a+2.6,b-2.6-z*1.6);g.stroke()});
      if(own)for(let k=20;k<23;k++)if(r(k+200)<.4)at(k,(a,b,z)=>{g.strokeStyle='#5a9a3c';g.lineWidth=.9;g.beginPath();g.moveTo(a,b);g.lineTo(a,b-3.6);g.stroke();g.fillStyle=['#fff','#ffe27a','#f6a5c0','#c9a8ee'][(z*4)|0];for(const [d,q] of [[-1.3,-3.8],[1.3,-3.8],[0,-5],[0,-2.7]]){g.beginPath();g.arc(a+d,b+q,1.15,0,7);g.fill()}g.fillStyle='#f0a63c';g.beginPath();g.arc(a,b-3.8,.8,0,7);g.fill()})}
    if(!own&&r(50)<.3)at(9,(a,b,z)=>{g.fillStyle='#0002';g.beginPath();g.ellipse(a+2,b+1,8,3,0,0,7);g.fill();g.fillStyle=kalk?'#a59b8a':'#8f9a90';g.strokeStyle='#33231f';g.lineWidth=.9;g.beginPath();g.moveTo(a-6,b);g.lineTo(a-4,b-5-z*2);g.lineTo(a+2,b-6-z*3);g.lineTo(a+6,b-1);g.closePath();g.fill();g.stroke();g.fillStyle=snow?'#fff':'#ffffff40';g.beginPath();g.moveTo(a-4,b-5-z*2);g.lineTo(a+2,b-6-z*3);g.lineTo(a+1,b-3);g.lineTo(a-3,b-2.4);g.closePath();g.fill()});
    if(!own&&r(51)<.16&&!snow)at(12,(a,b,z)=>{g.fillStyle=kalk?'#7a8b8f':'#5d99ae';g.beginPath();g.ellipse(a,b,9+z*4,3.4+z,0,0,7);g.fill();g.fillStyle='#ffffff55';g.beginPath();g.ellipse(a-2,b-1,4,1,0,0,7);g.fill()})}
  // Bauzaun um noch nicht gekauftes Land
  for(let ci=0;ci<16;ci++){if(!w.un.includes(ci))continue;const cx=ci%4,cy=(ci/4)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>3||ny>3||w.un.includes(ny*4+nx))continue;
    for(let k=0;k<CH;k++){const x=dx?cx*CH+(dx>0?CH-.5:-.5):cx*CH+k,y=dy?cy*CH+(dy>0?CH-.5:-.5):cy*CH+k;const tx=Math.floor(x),ty=Math.floor(y);if(dx?isRoad(dx>0?tx:tx+1,ty,A)&&A.ry.includes(ty):isRoad(tx,dy>0?ty:ty+1,A)&&A.rx.includes(tx))continue;if(x<(A.water||A.rail||0)-.5)continue;
      const a=dx?iso(x,y-.5):iso(x-.5,y),b=dx?iso(x,y+.5):iso(x+.5,y);g.strokeStyle='#33231f';g.lineWidth=3;g.beginPath();for(const z of [4,9]){g.moveTo(a[0],a[1]-z);g.lineTo(b[0],b[1]-z)}g.moveTo(a[0],a[1]);g.lineTo(a[0],a[1]-12);g.stroke();
      g.strokeStyle=snow?'#e9d9bd':'#c98f55';g.lineWidth=1.8;g.stroke()}}}
  if(NIGHT){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(18,34,86,.5)';g.fillRect(GX0,GY0,GW,GH);g.globalCompositeOperation='source-over'}
  return GND={c,key}}

// ===== Kleine Effekte =====
let FX=[];// Partikel: Karte (w=1) oder Bildschirm
const FXMAX=260;const fxAdd=p=>{if(FX.length<FXMAX)FX.push(Object.assign({t:now()},p))};
const toScreen=(x,y)=>[(x-cam.x)*cam.z+VW/2,(y-cam.y)*cam.z+VH/2];
function fxCoins(wx,wy,n){const [x,y]=toScreen(wx,wy),r=$('kkp').getBoundingClientRect(),k=Math.min(8,3+Math.round(Math.log2(n+1)/2));
  for(let i=0;i<k;i++)fxAdd({k:'coin',x,y,cx:x+(Math.random()-.5)*150,cy:y-60-Math.random()*70,ex:r.left+18,ey:r.top+20,d:560+i*70+Math.random()*90});
  setTimeout(()=>{const e=$('kkp');e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')},640)}
function fxPuff(X,Y,n=9,c='#e9dcc3'){for(let i=0;i<n;i++){const a=i/n*6.28+Math.random();fxAdd({k:'puff',w:1,x:X,y:Y,vx:Math.cos(a)*(26+Math.random()*26),vy:Math.sin(a)*(12+Math.random()*12)-10,r:5+Math.random()*6,d:620+Math.random()*250,c})}}
function fxKonf(x,y,n=46,w=0){const cs=['#e2433f','#EFA33A','#58A0B8','#5fa83a','#f3d36b','#f08bb0'];for(let i=0;i<n;i++)fxAdd({k:'konf',w,x,y,vx:(Math.random()-.5)*(w?190:420),vy:-(w?120:240)-Math.random()*(w?130:240),r:2.4+Math.random()*3,d:1300+Math.random()*900,c:cs[i%6],s:Math.random()*6})}
function fxBuilt(b){const s=BLD[b.t].s,[X,Y]=corner(b);fxPuff(X,Y+s*16,10+s*4);fxKonf(X,Y+s*10,22+s*10,1)}
function drawFX(world){const tn=now();for(const p of FX){if(!!p.w!==world)continue;const a=(tn-p.t)/p.d;if(a>=1||a<0)continue;const q=(tn-p.t)/1000;
  if(p.k==='coin'){const e=a*a*(3-2*a),x=(1-e)*(1-e)*p.x+2*(1-e)*e*p.cx+e*e*p.ex,y=(1-e)*(1-e)*p.y+2*(1-e)*e*p.cy+e*e*p.ey,z=26*(1-.3*a);const w=z*Math.max(.25,Math.abs(Math.cos(q*9)));ctx.drawImage(kkImg,x-w/2,y-z/2,w,z)}
  else if(p.k==='puff'){ctx.globalAlpha=.75*(1-a);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x+p.vx*(1-Math.exp(-q*3))/1.6,p.y+p.vy*(1-Math.exp(-q*3))/1.6,p.r*(.7+a),0,7);ctx.fill()}
  else if(p.k==='konf'){ctx.globalAlpha=Math.min(1,(1-a)*3);ctx.save();ctx.translate(p.x+p.vx*q*.8+Math.sin(q*5+p.s)*5,p.y+p.vy*q+(p.w?150:300)*q*q);ctx.rotate(p.s+q*6);ctx.scale(1,Math.cos(q*8+p.s));ctx.fillStyle=p.c;ctx.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);ctx.restore()}
  ctx.globalAlpha=1}
  if(!world)FX=FX.filter(p=>tn-p.t<p.d)}

// ===== Bewegte Details an den Gebäuden =====
const circ=(x,y,r,f,s)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=f;ctx.fill();if(s){ctx.strokeStyle='#33231f';ctx.lineWidth=s;ctx.stroke()}};
const ln=(p,c,w)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.lineCap='butt'};
const nt=c=>NIGHT?sh(c,-.42):c;
function smoke(X,Y,t,k=1,c){for(let i=0;i<5;i++){const a=(t*.22+i/5)%1;ctx.globalAlpha=.5*(1-a)*Math.min(1,a*6);ctx.fillStyle=c||(NIGHT?'#8d9bb5':SNOWY?'#c3cfd8':'#f4f6f7');ctx.beginPath();ctx.arc(X+(a*15+Math.sin(t*1.3+i*2)*2.5*a)*k,Y-a*34*k,(2.4+a*7)*k,0,7);ctx.fill()}ctx.globalAlpha=1}
function steam(X,Y,t,k=1){ctx.lineWidth=1.6*k;ctx.lineCap='round';for(let i=0;i<3;i++){const a=(t*.4+i/3)%1;ctx.globalAlpha=.75*Math.sin(a*3.14);ctx.strokeStyle='#fff';ctx.beginPath();const x=X+(i-1)*4*k,y=Y-a*13*k;ctx.moveTo(x,y);ctx.quadraticCurveTo(x+3*k,y-3*k,x,y-6*k);ctx.stroke()}ctx.globalAlpha=1;ctx.lineCap='butt'}
function flagge(p,t,c,c2,h=34){const [x,y]=p;ln([[x,y],[x,y-h]],nt('#59626b'),2);circ(x,y-h,1.8,nt('#ffd36b'));ctx.beginPath();ctx.moveTo(x+1,y-h+2);const n=8,W=20,wv=i=>Math.sin(t*4.5-i*.8+x)*i*.32;for(let i=0;i<=n;i++)ctx.lineTo(x+1+i*W/n,y-h+2+wv(i));for(let i=n;i>=0;i--)ctx.lineTo(x+1+i*W/n,y-h+14+wv(i));ctx.closePath();ctx.fillStyle=nt(c);ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=1.1;ctx.stroke();
  ctx.beginPath();for(let i=0;i<=n;i++)ctx.lineTo(x+1+i*W/n,y-h+8+wv(i));for(let i=n;i>=0;i--)ctx.lineTo(x+1+i*W/n,y-h+13.4+wv(i));ctx.closePath();ctx.fillStyle=nt(c2);ctx.fill()}
function maennle(x,y,c,k=1,hc='#6b4a2a',lean=0){ctx.save();ctx.translate(x,y);ctx.rotate(lean);ctx.scale(k,k);ctx.fillStyle=nt(c);ctx.strokeStyle='#33231f';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-3,0);ctx.quadraticCurveTo(-3,-7,0,-7.6);ctx.quadraticCurveTo(3,-7,3,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,-9.6,3.1,0,7);ctx.fillStyle=nt('#f3cba6');ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,-10.2,3.1,3.3,6.1);ctx.fillStyle=nt(hc);ctx.fill();ctx.restore()}
function lichter(p,q,t,n,ph=0){for(let i=0;i<=n;i++){const a=i/n,x=p[0]+(q[0]-p[0])*a,y=p[1]+(q[1]-p[1])*a+Math.abs(Math.sin(a*n*1.57))*1.8+1.5,on=Math.sin(t*2.6+i*1.9+ph)>-.35,c=['#ff5a4a','#ffd24a','#5fd06a','#5cc0ff'][i%4];if(on&&NIGHT){ctx.globalAlpha=.35;circ(x,y,4.4,c);ctx.globalAlpha=1}circ(x,y,1.5,on?c:sh(c,-.45))}}
const ANI={
 haus:(p,t)=>{const c=p(1.26,.68,22);smoke(c[0],c[1],t,1);flagge(p(.12,1.6,0),t,'#C82630','#fff',40)},
 buedchen:(p,t)=>{const c=p(.3,.8,6);steam(c[0],c[1]-4,t,.6);lichter(p(.16,.82,10.4),p(.84,.82,10.4),t,8)},
 wohn:(p,t,b)=>{if(b.i%2){const c=p(.68,.36,19);smoke(c[0],c[1],t+b.i,.6)}},
 altbau:(p,t,b)=>{const c=p(.36,.36,24);smoke(c[0],c[1],t+b.i,.65)},
 kalkwohn:(p,t,b)=>{const c=p(.36,.32,20.6);smoke(c[0],c[1],t+b.i,.6)},
 spiel:(p,t)=>{const a=p(.32,.7,9),w=Math.sin(t*2.2)*.6,l=22,x=a[0]+Math.sin(w)*l*.9,y=a[1]+Math.cos(w)*l;ln([[a[0]-3,a[1]],[x-3,y]],nt('#4d565e'),1);ln([[a[0]+3,a[1]],[x+3,y]],nt('#4d565e'),1);ln([[x-5,y+.5],[x+5,y+.5]],nt('#8a5a30'),2.6);maennle(x,y,'#EFA33A',.95,'#d9a93a',-w*.5);
   const s=(t%5)/1.5;if(s<1){const q=p(.77+s*.18,.25,6.4-s*5.4);maennle(q[0],q[1],'#5fa83a',.8,'#3b2a20',.5)}},
 baeck:(p,t)=>{const c=p(.36,.34,19);smoke(c[0],c[1],t,.7)},
 kita:(p,t)=>{const q=Math.abs(Math.sin(t*3)),x=1.62+Math.sin(t*.7)*.14,a=p(x,1.55,0),b=p(x,1.55,1+q*7);ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(a[0],a[1],4,2,0,0,7);ctx.fill();circ(b[0],b[1],3.6,nt('#e2433f'),1);const k=p(1.8,1.42,0);maennle(k[0],k[1]-q*2,'#58A0B8',.95,'#d9a93a');const w=p(.12,1.72,0);ln([w,[w[0],w[1]-20]],nt('#8a5a30'),1.8);for(let i=0;i<4;i++){const f=t*3+i*1.571;ctx.beginPath();ctx.moveTo(w[0],w[1]-20);ctx.arc(w[0],w[1]-20,7,f,f+.8);ctx.closePath();ctx.fillStyle=nt(['#e2433f','#ffd36b','#58A0B8','#5fa83a'][i]);ctx.fill()}},
 cafe:(p,t)=>{const c=p(.43,.4,17);steam(c[0],c[1],t,1.1)},
 brau:(p,t)=>{let c=p(.56,.56,25);smoke(c[0],c[1],t,1);c=p(1.26,.61,24);smoke(c[0],c[1],t+2,.8)},
 treff:(p,t)=>{const c=p(1.76,1.62,2);smoke(c[0],c[1],t,.6);circ(c[0],c[1]+1,1.6+Math.sin(t*11)*.5,'#ffb03a');lichter(p(.25,1.45,11.6),p(1.55,1.45,11.6),t,12);lichter(p(1.58,1.42,11.6),p(1.58,.3,11.6),t,11,2);flagge(p(.36,.8,13),t,'#C82630','#fff',24)},
 kvb:(p,t)=>{const c=p(.86,.5,15.8);if(t%1.6<.8)circ(c[0],c[1],2,'#ffd24a')},
 baumarkt:(p,t)=>{flagge(p(.12,1.88,0),t,'#EFA33A','#fff',38);flagge(p(.42,1.9,0),t+1,'#C82630','#fff',38)},
 bad:(p,t)=>{ctx.lineCap='round';for(let i=0;i<7;i++){const u=.46+h01(i,1)*.74,v=.8+h01(i,2)*.64,a=p(u+Math.sin(t+i)*.03,v,0);ctx.globalAlpha=.4+.4*Math.sin(t*2+i*1.7);ln([[a[0]-5,a[1]],[a[0]-1,a[1]-1.6],[a[0]+4,a[1]]],'#fff',1.3)}ctx.globalAlpha=1;
   const s=(t*.09)%2,u=s<1?.48+s*.72:1.2-(s-1)*.72,a=p(u,1.12,0);ctx.strokeStyle='#ffffffaa';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(a[0],a[1],7+Math.sin(t*4),3.2,0,0,7);ctx.stroke();circ(a[0],a[1]-2,3.2,nt('#f3cba6'),1);circ(a[0],a[1]-4,2.6,nt('#C82630'));const b=p(.62,1.4,0);circ(b[0],b[1]-2+Math.sin(t*2)*1.2,3,nt('#ffd36b'),1)},
 gluehwein:(p,t)=>{const c=p(.9,.86,4);steam(c[0],c[1],t,.8);lichter(p(.12,.82,8),p(.88,.82,8),t,9)},
 brunnen:(p,t)=>{const c=p(.5,.52,8.4),e=p(.5,.52,1.6);for(let i=0;i<22;i++){const a=(t*.75+i*.137)%1,f=i*2.4,x=Math.cos(f)*17*a,y=Math.sin(f)*7*a+(e[1]-c[1])*a*a-13*Math.sin(a*3.14);ctx.globalAlpha=.85*(1-a*.6);circ(c[0]+x,c[1]+y,1.5,NIGHT?'#a9dcff':'#e2f6ff')}ctx.globalAlpha=1;for(let i=0;i<2;i++){const a=(t*.6+i/2)%1;ctx.strokeStyle=`rgba(255,255,255,${.6*(1-a)})`;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(e[0],e[1]-1,6+a*14,2.6+a*6.4,0,0,7);ctx.stroke()}},
 sbahnhof:(p,t)=>flagge(p(.16,1.4,0),t,'#C82630','#fff',44),bahnhof:(p,t)=>flagge(p(.16,1.4,0),t,'#C82630','#fff',44),
 schornstein:(p,t)=>{const c=p(.98,.98,48.6);smoke(c[0],c[1],t,1.9)},
 indoor:(p,t)=>{flagge(p(.2,2.8,21),t,'#58A0B8','#ffd36b',26);flagge(p(1.8,2.8,21),t+2,'#e2433f','#ffd36b',26);const s=(t%4)/1.3;if(s<1){const q=p(2.94+Math.sin(s*3)*.06,1.7+s*.8,9.6-s*8.6);maennle(q[0],q[1],'#EFA33A',.95,'#6b4a2a',.4)}},
 kletter:(p,t)=>{for(const [o,c,q] of [[0,'#EFA33A',1.75],[9,'#e2433f',1.25]]){const s=((t+o)%18)/18,z=s<.8?s/.8*15:15*(1-(s-.8)/.2),a=p(2.97,q+Math.sin(z*1.4)*.05,1+z),d=p(2.97,q,20);ln([d,a],nt('#ffd36b'),1);maennle(a[0],a[1],c,1.05,'#3b2a20',Math.sin(t*3+o)*.12)}},
 markt:(p,t)=>{for(let i=0;i<3;i++){const a=p(.52+i*.92,3.1,0);maennle(a[0]+Math.sin(t*.6+i*2)*7,a[1]+3,['#58A0B8','#9c6aa3','#5fa83a'][i],1,['#dcdcdc','#3b2a20','#C82630'][i])}flagge(p(.75,2.8,21),t,'#5fa83a','#fff',24)},
 schule:(p,t)=>{flagge(p(.2,2.8,21),t,'#C82630','#fff',26);const a=p(2.9,1.5+Math.sin(t*.5)*.7,0),q=Math.abs(Math.sin(t*5));maennle(a[0],a[1]-q*3,'#f6a5b4',.95,'#2b1d16')},
 pommes:(p,t)=>{const c=p(.5,.48,20);steam(c[0],c[1],t,1)},
 werkstatt:(p,t)=>{if(t%3.4<.9){const c=p(.36,.84,2);for(let i=0;i<7;i++){const a=(t*3+i*.3)%1;ctx.globalAlpha=1-a;circ(c[0]+Math.cos(i*2.1)*12*a,c[1]-6*Math.sin(a*3)+a*7,1.1,'#ffd24a')}ctx.globalAlpha=1}},
 bolz:(p,t)=>{const s=(Math.sin(t*1.1)+1)/2,k=p(.62,1.3,0),l=p(1.35,.62,0),a=p(.7+s*.58,1.22-s*.52,0);maennle(k[0],k[1]-Math.max(0,.2-s)*18,'#e2433f',1.05);maennle(l[0],l[1]-Math.max(0,s-.8)*18,'#58A0B8',1.05,'#2b1d16');ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(a[0],a[1],3,1.4,0,0,7);ctx.fill();circ(a[0],a[1]-3-Math.sin(s*3.14)*14,2.8,nt('#ffffff'),1)},
 buehne:(p,t)=>{const o=p(1,.3,14.6);[['#ffd24a',0],['#ff6aa0',2],['#5cc0ff',4]].forEach(([c,k])=>{const q=p(1+Math.sin(t*.9+k)*.6,.9,3.6);ctx.globalAlpha=NIGHT?.34:.2;ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.lineTo(q[0]-11,q[1]);ctx.lineTo(q[0]+11,q[1]);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.globalAlpha=1});
   const m=p(1,1,3.4);maennle(m[0]+5,m[1]-Math.abs(Math.sin(t*4))*2.4,'#EFA33A',1.15);for(let i=0;i<3;i++){const a=(t*.3+i/3)%1,x=m[0]+(i-1)*22+Math.sin(t*2+i)*4,y=m[1]-20-a*36;ctx.globalAlpha=1-a;circ(x,y,2.2,'#143446');ln([[x+2,y],[x+2,y-8],[x+6,y-6]],'#143446',1.4)}ctx.globalAlpha=1;lichter(p(.18,1.34,16),p(1.82,1.34,16),t,14)},
 kran:(p,t)=>{const f=Math.sin(t*.25)*1.1+.5,e=p(.5+Math.cos(f)*1.5,.5+Math.sin(f)*1.5,24),m=p(.5,.5,24),k=p(.5-Math.cos(f)*.5,.5-Math.sin(f)*.5,24),o=p(.5,.5,29);ln([k,e],'#33231f',4.6);ln([k,e],nt('#EFA33A'),3);ln([k,o,e],nt('#EFA33A'),1.2);const h=[e[0]*.86+m[0]*.14,e[1]*.86+m[1]*.14],z=26+Math.sin(t*.6)*8;ln([h,[h[0],h[1]+z]],'#33231f',1);ctx.fillStyle=nt('#c89455');ctx.strokeStyle='#33231f';ctx.lineWidth=1;ctx.fillRect(h[0]-5,h[1]+z,10,7);ctx.strokeRect(h[0]-5,h[1]+z,10,7)},
 bau1:(p,t)=>{const a=p(.86,.94,0),s=Math.sin(t*8);maennle(a[0],a[1],'#EFA33A',1.1,'#ffd24a');ln([[a[0]-3,a[1]-6],[a[0]-8,a[1]-9+s*4]],'#6b4a2a',1.6);circ(a[0]-9,a[1]-10+s*4.4,2,'#8a8f96',.8)},
 bau2:(p,t)=>{const a=p(.3,.7,28),z=30+Math.sin(t*.7)*18;ln([a,[a[0],a[1]+z]],'#33231f',1);ctx.fillStyle=nt('#c4694e');ctx.strokeStyle='#33231f';ctx.lineWidth=1;ctx.fillRect(a[0]-6,a[1]+z,12,8);ctx.strokeRect(a[0]-6,a[1]+z,12,8);ANI.bau1((u,v,q)=>p(u+.95,v+.94,q),t);ANI.bau1((u,v,q)=>p(u-.2,v+.98,q),t+.7)},
 bau3:(p,t)=>{for(const [u,z,o] of [[.6,13.6,0],[1.9,7.1,.8]]){const a=p(u,2.95,z),s=Math.sin(t*8+o);maennle(a[0],a[1],'#EFA33A',1.1,'#ffd24a');ln([[a[0]+3,a[1]-6],[a[0]+8,a[1]-9+s*4]],'#6b4a2a',1.6)}},
 tanne:(p,t,b)=>{const c=p(.5,.55,0);for(let i=0;i<8;i++){const y=-3-i*1.75,w=(5.2-i*.6);const on=Math.sin(t*3+i*2.3+b.i)>0;if(on){const x=c[0]+Math.sin(i*2.7)*w*PX*.8,yy=c[1]+y*PX,k=['#ffd24a','#ff6a5a','#6ad0ff'][i%3];if(NIGHT){ctx.globalAlpha=.4;circ(x,yy,4.5,k);ctx.globalAlpha=1}circ(x,yy,1.5,k)}}},
 blumen:(p,t,b)=>falter(p(.5,.5,6),t+b.i),lore:(p,t,b)=>falter(p(.5,.5,11),t+b.i),baum:(p,t,b)=>{const a=(t*.12+b.i*.37)%1;if(!SNOWY&&a<.6){const c=p(.5,.55,8);ctx.globalAlpha=1-a/.6;ctx.fillStyle='#c9d86a';ctx.beginPath();ctx.ellipse(c[0]+Math.sin(a*20)*7+8,c[1]+a*42,2.4,1.2,a*9,0,7);ctx.fill();ctx.globalAlpha=1}},
};
function falter(c,t){if(SNOWY||NIGHT)return;for(let i=0;i<2;i++){const x=c[0]+Math.sin(t*.9+i*3)*18,y=c[1]+Math.sin(t*1.7+i)*7-5,w=Math.abs(Math.sin(t*12+i))*3+.7;ctx.fillStyle=['#ffb03a','#f08bb0'][i];ctx.beginPath();ctx.ellipse(x-w*.7,y,w,2.7,.4,0,7);ctx.ellipse(x+w*.7,y,w,2.7,-.4,0,7);ctx.fill();ln([[x,y-2],[x,y+2]],'#33231f',1)}}

// ===== Blasen =====
function bubble(X,Y,kind,extra){
  const t=(now()-T0)/1000,b=Math.sin(t*3.2+X*.1),Y0=Y;Y+=b*3;ctx.save();
  if(kind==='coin'||kind==='ok'){const sq=1+b*.04;ctx.translate(X,Y);ctx.scale(2-sq,sq);const ok=kind==='ok';
    if(ok||1){ctx.globalAlpha=.28+.12*b;circ(0,0,20,ok?'#9be06a':'#ffd86a');ctx.globalAlpha=1}
    const g=ctx.createLinearGradient(0,-15,0,16);g.addColorStop(0,ok?'#8fd45c':'#ffffff');g.addColorStop(1,ok?'#4b9430':'#f3e3c0');
    ctx.beginPath();ctx.arc(0,0,14.5,2.0,1.14+6.283);ctx.lineTo(0,21);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.lineWidth=2.2;ctx.strokeStyle='#33231f';ctx.lineJoin='round';ctx.stroke();
    if(ok)ln([[-5.5,0],[-1.5,4.5],[6,-4.5]],'#fff',3.6);else{const w=22*(.72+.28*Math.abs(Math.cos(t*1.6+X*.05)));ctx.drawImage(kkImg,-w/2,-11,w,22)}
    ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(-5,-9,4,1.8,-.6,0,7);ctx.fillStyle='#fff';ctx.fill()
  }else if(kind==='idle'||kind==='hall'){const r=kind==='hall'?14:8.5,g=ctx.createLinearGradient(0,Y-r,0,Y+r);g.addColorStop(0,'#ffd06a');g.addColorStop(1,'#e88f22');circ(X,Y,r,g,2);
    ctx.fillStyle='#33231f';ctx.textAlign='center';ctx.textBaseline='middle';if(kind==='hall'){ctx.save();ctx.translate(X,Y+1);ctx.rotate(Math.sin(t*6)*.25);ctx.font='16px Rubik,sans-serif';ctx.fillText('🔨',0,0);ctx.restore()}else{ctx.font='bold 12px Rubik,sans-serif';ctx.fillText('!',X,Y+.8)}
  }else{ctx.font='bold 10px Rubik,sans-serif';const tw=ctx.measureText(extra).width+14;ctx.beginPath();ctx.roundRect(X-tw/2,Y0-8,tw,16,8);ctx.fillStyle='#fffdf6ee';ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle='#143446';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(extra,X,Y0+.5)}
  ctx.restore()}

// ===== Reihenfolge von hinten nach vorn =====
function sortObjs(o){o.sort((a,b)=>a.d-b.d);const n=o.length,seen=new Uint8Array(n),out=[];
  for(const a of o){a.l=(a.x0-a.y1)*32;a.r=(a.x1-a.y0)*32}
  const go=(i,dep)=>{seen[i]=1;const b=o[i];if(dep<40)for(let j=0;j<n;j++){if(seen[j])continue;const a=o[j];if(a.r<=b.l||a.l>=b.r)continue;const e=.02,back=a.x1<=b.x0+e||a.y1<=b.y0+e,front=b.x1<=a.x0+e||b.y1<=a.y0+e;if(back&&!front)go(j,dep+1)}out.push(b)};
  for(let i=0;i<n;i++)if(!seen[i])go(i,0);return out}
const CLOUD=Array.from({length:4},(_,i)=>({x:i*430,y:120+i*150,s:.8+h01(i,3)*.7}));
const cloudPath=(x,y,s)=>{ctx.beginPath();for(const [a,b,r] of [[-70,6,34],[-28,-10,44],[24,-6,48],[72,8,34]])ctx.ellipse(x+a*s,y+b*s*.5,r*s,r*s*.5,0,0,7)};
let LAMPS=null;
function render(){
  const tnow=now(),t=(tnow-T0)/1000,w=W(),A=AREA(),kalk=A===AREAS.kalk,snow=SNOWY;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const hr=new Date().getHours(),dusk=!NIGHT&&(hr===16||hr===7);
  const g=ctx.createLinearGradient(0,0,0,VH),st=NIGHT?['#0c1c3a','#24416b','#5b6b93']:dusk?['#f6a766','#f8cf9d','#fbe8cf']:snow?['#9cc6dc','#cfe3ec','#f3f6f5']:kalk?['#a7c6cf','#d9e0d6','#f2ead8']:['#79c3e0','#bfe3ec','#f9efd8'];
  g.addColorStop(0,st[0]);g.addColorStop(.55,st[1]);g.addColorStop(1,st[2]);ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  if(NIGHT){for(let i=0;i<46;i++){ctx.globalAlpha=.35+.55*Math.abs(Math.sin(t*.8+i*1.7));ctx.fillStyle='#fff';ctx.fillRect(h01(i,1)*VW,h01(i,2)*VH*.7,1.8,1.8)}ctx.globalAlpha=1;circ(VW*.7,VH*.17,19,'#fff3cf');circ(VW*.7-7,VH*.17-5,17,st[0]==='#0c1c3a'?'#15294d':'#fff')}
  else{ctx.fillStyle='#ffffff88';for(let i=0;i<4;i++){const x=((t*5*(1+i*.25)+i*230)%(VW+320))-160;cloudPath(x,VH*(.1+i*.09),.62+i*.1);ctx.fill()}}
  ctx.translate(VW/2,VH/2);ctx.scale(cam.z,cam.z);ctx.translate(-cam.x,-cam.y);
  const [vx0,vy0]=toWorld(0,0),[vx1,vy1]=toWorld(VW,VH),vis=(X,Y,m=130)=>X>vx0-m&&X<vx1+m&&Y>vy0-m&&Y<vy1+m*1.6;
  {const [X,Y]=iso(kalk?-6:-3.4,kalk?6:7);ctx.globalAlpha=kalk?.1:.17;const sz=kalk?200:290;ctx.drawImage(domImg,X-sz/2,Y-sz*.9+70,sz,sz);ctx.globalAlpha=1}
  // Schatten der ganzen Platte, dann der Boden
  const G=ground(w,A,kalk);ctx.drawImage(G.c,GX0,GY0,GW,GH);
  if(!kalk){// Rhein: Wellen, Enten, Frachtschiff
    ctx.lineCap='round';for(let y=0;y<N;y++)for(let x=0;x<2;x++){const [X,Y]=iso(x-.05,y);if(!vis(X,Y,40))continue;const o=((t*.16+h01(x,y,1))%1),a=Math.sin(o*3.14);ctx.globalAlpha=a*(NIGHT?.35:.75);const px=X-14+o*20-(h01(x,y,2)*10),py=Y+6-o*10;ctx.strokeStyle='#e6f7ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px-6,py);ctx.quadraticCurveTo(px-2,py-3,px+2,py);ctx.quadraticCurveTo(px+5,py+2,px+9,py-1);ctx.stroke()}ctx.globalAlpha=1;ctx.lineCap='butt';
    for(let i=0;i<3;i++){const y=3.5+i*5.6+Math.sin(t*.13+i*2)*1.6,[X,Y]=iso(1.02,y);ctx.fillStyle='#ffffff55';ctx.beginPath();ctx.ellipse(X,Y+2,9,2.6,0,0,7);ctx.fill();ctx.save();ctx.translate(X,Y+Math.sin(t*2+i)*.8);if(Math.cos(t*.13+i*2)>0)ctx.scale(-1,1);ctx.beginPath();ctx.ellipse(0,-1,5.4,3,0,0,7);ctx.fillStyle=nt(['#8a6a4a','#f6f2e8','#8a6a4a'][i]);ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=.9;ctx.stroke();circ(4.6,-5,2.5,nt(['#2f6b4a','#f6f2e8','#2f6b4a'][i]),.9);ctx.fillStyle='#EFA33A';ctx.fillRect(6.6,-5.4,3,1.5);ctx.restore()}
    const sy=((t*.28+6)%38)-8;if(sy>-1.5&&sy<N-2.2){const r=spr('schiff'),[X,Y]=iso(.05,sy);ctx.globalAlpha=Math.min(1,(sy+1.5)/1.4,(N-2.2-sy)/1.4);ctx.fillStyle='#ffffff44';ctx.beginPath();const a=iso(.05,sy-1.6),b=iso(.62,sy),c=iso(-.4,sy);ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.fill();if(r.ok){ctx.save();ctx.translate(X,Y+Math.sin(t*1.4)*.8);ctx.scale(-1,1);ctx.drawImage(r.c,-r.ox+0,-r.oy-8,r.w,r.h);ctx.restore()}ctx.globalAlpha=1}}
  // Wolkenschatten ziehen über die Karte
  if(!NIGHT&&!CALM){ctx.save();ctx.beginPath();[iso(-3.5,-.5),iso(19.5,-.5),iso(19.5,19.5),iso(-3.5,19.5)].forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.clip();ctx.fillStyle='rgba(28,52,84,.075)';for(const c of CLOUD){cloudPath(((c.x+t*9)%1700)-900,c.y,c.s*1.5);ctx.fill()}ctx.restore()}
  // Beim Bauen: Raster auf eigenem Land
  if(PL){ctx.strokeStyle='#ffffff99';ctx.lineWidth=1;ctx.beginPath();for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!unlocked(x,y,w)||isRoad(x,y)||isWater(x)||isRail(x)||OCC[y*N+x])continue;const [X,Y]=iso(x,y);ctx.moveTo(X,Y-15);ctx.lineTo(X+30,Y);ctx.lineTo(X,Y+15);ctx.lineTo(X-30,Y);ctx.closePath()}ctx.stroke()}
  HITS=[];const POS={};let objs=[];
  const add=(k,x0,y0,x1,y1,o)=>objs.push(Object.assign({k,x0,y0,x1,y1,d:x1+y1},o));
  for(const b of w.b){const s=BLD[b.t].s;add('b',b.x-.5,b.y-.5,b.x+s-.5,b.y+s-.5,{o:b})}
  for(const k in w.deb){const i=+k,x=i%N,y=(i/N)|0;add('d',x-.35,y-.35,x+.4,y+.4,{x,y,t:w.deb[k]})}
  // Straßenlaternen am Bürgersteig
  const lk=(kalk?1:0)+w.un.join();if(!LAMPS||LAMPS.key!==lk){LAMPS=[];LAMPS.key=lk;for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!isRoad(x,y,A)||!unlocked(x,y,w))continue;const ax=A.rx.includes(x),ay=A.ry.includes(y);if(ax&&ay)continue;if((ax?y:x)%4===1)LAMPS.push(ax?[x-.4,y]:[x,y-.4])}}
  for(const [x,y] of LAMPS)add('l',x-.05,y-.05,x+.05,y+.05,{x,y});
  if(!VIS){for(const id of Object.keys(S.c)){const p=charPos(id);if(p&&p.ar===S.ar)add('c',p.x-.12,p.y-.12,p.x+.12,p.y+.12,{id,p})}
    if(CARS&&CARS.ar===S.ar)for(const c of CARS)add('car',c.x-.3,c.y-.3,c.x+.3,c.y+.3,{c})}
  if(kalk&&!VIS){const py=((t*.9)%46)-14;for(let i=0;i<3;i++){const y=py+i*1.05;if(y>-.6&&y<N-.4)add('tr',-.4,y-.5,.4,y+.5,{x:0,y,im:'bahn',fr:i===2})}
    if(zugDa())for(let i=0;i<5;i++){const y=6.2-i*1.05;add('tr',.6,y-.5,1.4,y+.5,{x:1,y,im:i?'wagon':'lok',zug:!i,fr:1})}}
  if(PL){const s=BLD[PL.t].s;add('g',PL.x-.5,PL.y-.5,PL.x+s-.5,PL.y+s-.5,{})}
  objs=sortObjs(objs);const bubbles=[],glow=[];
  // Schlagschatten der Häuser auf Wiese und Straße
  ctx.fillStyle=NIGHT?'rgba(4,10,30,.2)':snow?'rgba(60,95,135,.17)':'rgba(30,55,30,.17)';
  for(const o of objs)if(o.k==='b'&&!BLD[o.o.t].deko&&!(PL&&PL.move===o.o)&&!['spiel','bolz','bad'].includes(o.o.t)){const b=o.o,s=BLD[b.t].s,m=.18,h=b.t==='altbau'?.9:s===3?.85:.62,q=[[b.x-.5+m,b.y-.5+m],[b.x-.5+m+h,b.y-.5+m-h*.75],[b.x+s-.5-m+h,b.y-.5+m-h*.75],[b.x+s-.5-m+h,b.y+s-.5-m-h*.75],[b.x+s-.5-m,b.y+s-.5-m],[b.x-.5+m,b.y+s-.5-m]];ctx.beginPath();q.forEach((p,i)=>{const [X,Y]=iso(...p);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.closePath();ctx.fill()}
  for(const o of objs){
    if(o.k==='b'){const b=o.o;if(PL&&PL.move===b)continue;const B=BLD[b.t],s=B.s,[X,Y]=corner(b);if(!vis(X,Y+s*16,s*70))continue;
      const hall=b.t==='halle',hb=hall&&b.pb&&b.pb>tnow,con=!b.f,key=bKey(b),r=spr(key,b.v||0);
      // Einfedern beim Antippen und Bauen
      const el=VIS?tnow-(b.pop||0):tnow-(b.pop||0),q=el<700?Math.exp(-el/170)*Math.cos(el/52):0,sy=1-q*.16,sx=1+q*.1;
      const base=Y+s*32-6,dim=hall&&!VIS&&!hallLandOK(b);ctx.save();ctx.translate(X,base);ctx.scale(sx,sy);
      if(b.t==='baum'&&!con)ctx.transform(1,0,Math.sin(t*1.5+b.x*1.3+b.y)*.03,1,0,0);ctx.translate(-X,-base);if(dim)ctx.globalAlpha=.72;
      if(r.ok)ctx.drawImage(r.c,X-r.ox,Y-r.oy,r.w,r.h);else{const r2=spr(key,b.v||0,0,!NIGHT);if(r2.ok)ctx.drawImage(r2.c,X-r2.ox,Y-r2.oy,r2.w,r2.h)}
      ctx.globalAlpha=1;
      const P=(u,v,z=0)=>[X+(u-v)*32,Y+(u+v)*16-z*PX];
      if(EVENT==='advent'&&!con&&!hall&&['haus','wohn','altbau','baeck','kita','brau','cafe','kalkwohn'].includes(b.t))r.eav.slice(b.t==='haus'?1:0,b.t==='haus'?2:2).forEach((e,i)=>lichter(P(...e[0]),P(...e[1]),t,s*7,b.i+i));
      const an=ANI[hall?'':key];if(an&&!CALM)an(P,t+(b.i%7)*.9,b);
      if(hb){const r3=spr('bau3');if(r3.ok)ctx.drawImage(r3.c,X-r3.ox,Y-r3.oy,r3.w,r3.h);ANI.bau3(P,t)}
      ctx.restore();
      if(NIGHT&&b.t==='laterne')glow.push([X,Y+17,1]);else if(NIGHT&&!con&&!B.deko&&!hall)glow.push([X-s*7,Y+s*32-4,.55+s*.3]);
      HITS.push({k:'b',o:b,im:r,x0:X-r.ox,y0:Y-r.oy,x1:X-r.ox+r.w,y1:Y-r.oy+r.h});
      const top=Y-r.oy+r.top,mx=X;
      if(!VIS){if(con)bubbles.push(['busy',mx,Y+s*32+7,'🔨 '+clock(b.bd-tnow),b]);else if(hb)bubbles.push(['busy',mx,Y+s*32+7,'🔨 '+clock(b.pb-tnow),b]);else if(hall&&hallNext(b))bubbles.push(['hall',mx,top-10,null,b]);else if(ready(b))bubbles.push(['coin',mx,top-20,null,b])}
      else if(VIS.left>0&&!VIS.tapped.includes(b.i)&&!B.deko&&B.t)bubbles.push(['coin',mx,top-20,null,b]);
    }else if(o.k==='d'){const [X,Y]=iso(o.x-.5,o.y-.5);if(!vis(X,Y))continue;const own=unlocked(o.x,o.y,w),r=spr(o.t);if(r.ok){if(!own)ctx.globalAlpha=.8;ctx.drawImage(r.c,X-r.ox,Y-r.oy,r.w,r.h);ctx.globalAlpha=1}
      if(own){const f=(t*.5+h01(o.x,o.y))%3;if(f<.5){const a=Math.sin(f*6.28),x=X+8,y=Y+4;ctx.globalAlpha=a;ln([[x-4*a,y],[x+4*a,y]],'#fff',1.6);ln([[x,y-5*a],[x,y+5*a]],'#fff',1.6);ctx.globalAlpha=1}
        HITS.push({k:'d',x:o.x,y:o.y,x0:X-22,y0:Y-6,x1:X+22,y1:Y+28})}
    }else if(o.k==='l'){const [X,Y]=iso(o.x-.5,o.y-.5);if(!vis(X,Y))continue;const r=spr('laterne');if(r.ok){const z=.62,fx=X,fy=Y+17.6;ctx.drawImage(r.c,fx-r.ox*z,fy-(r.oy+17.6)*z,r.w*z,r.h*z)}if(NIGHT)glow.push([X,Y+17,.62])
    }else if(o.k==='car'){const c=o.c,dx=c.tx!=null?Math.sign(c.tx-c.x):c.hx||0,dy=c.tx!=null?Math.sign(c.ty-c.y):c.hx==null?1:c.hy||0;if(c.tx!=null){c.hx=dx;c.hy=dy}
      // Rechtsverkehr: je nach Richtung versetzt
      const ox=-dy*.14,oy=dx*.14,[X,Y]=iso(c.x+ox-.5,c.y+oy-.5),along=dx!==0,r=spr('auto',c.v,(along?dx:dy)<0?1:0),jig=c.tx!=null?Math.sin(t*22+c.v)*.5:0;
      if(NIGHT&&(dx||dy)){const f=iso(c.x+ox+dx*.75,c.y+oy+dy*.75);glow.push([f[0],f[1],.45])}
      if(r.ok){ctx.save();ctx.translate(X,Y+jig);if(!along)ctx.scale(-1,1);ctx.drawImage(r.c,-r.ox,-r.oy,r.w,r.h);ctx.restore()}
    }else if(o.k==='tr'){const [X,Y]=iso(o.x-.5,o.y-.5),r=spr(o.im,0,o.fr?0:1);if(r.ok){ctx.save();ctx.translate(X,Y+(o.zug?0:Math.sin(t*9+o.y)*.4));ctx.scale(-1,1);ctx.drawImage(r.c,-r.ox,-r.oy,r.w,r.h);ctx.restore()}
      if(o.zug){smoke(X-6,Y-30,t,1.1);bubbles.push(['coin',X,Y-58,null,null,null,'zug']);HITS.push({k:'zug',x0:X-28,y0:Y-36,x1:X+28,y1:Y+30})}
    }else if(o.k==='c'){let [X,Y]=iso(o.p.x,o.p.y);if(!o.p.fixed){const ci=Object.keys(S.c).indexOf(o.id);X+=((ci%3)-1)*7;Y+=((ci%2)?3:-2)}
      const k=CHR[o.id].d.kid,walking=o.p.tx!=null,hs=o.id.charCodeAt(0)+o.id.length*7,c=S.c[o.id],lau=c.task&&now()<c.end,ph=t*8+hs;
      const f={g:(t*1.1+hs)%4.3<.13?'zu':'',kn:Math.sin(t*.9+hs)*.05,sq:1+Math.sin(t*2.2+hs)*.014};let tw=0;
      if(lau){// bei der Arbeit
        const tu=TUN[c.task]||'red',a=Array.isArray(tu)?tu[0]:tu;f.fl=hs%2;
        if(a==='wagen'){const w=Math.sin(t*.55+hs),r=Math.cos(t*.55+hs);X+=w*13;f.fl=r<0;f.m='s';f.wl=f.wr=-1.15;f.hub=Math.abs(Math.sin(ph))*2;f.fa=Math.max(0,Math.sin(ph))*3;f.fb=Math.max(0,-Math.sin(ph))*3;tw=r<0?-1:1}
        else if(a==='schlaf'){f.g='zu';f.kn=.2+Math.sin(t*1.4)*.05;f.sq=1+Math.sin(t*1.4)*.03}
        else if(a==='huepf'){const h=Math.abs(Math.sin(t*4.4+hs));f.g='froh';f.hub=h*8;f.fa=f.fb=h*7;f.wl=1+h*1.4;f.wr=-1-h*1.4;f.dreh=Math.sin(t*4.4+hs)*.06;f.sq=.95+h*.08}
        else if(a==='hammer'){const h=(t*1.5+hs)%1,z=h<.6?h/.6:1-(h-.6)/.4;f.wr=-.5-z*1.9;f.dreh=-.05+(1-z)*.09;f.kn=(1-z)*.1;f.m='s';if(!CHR[o.id].d.tool)f.vor=()=>{ctx.save();ctx.translate((ARMP[1][0]-10)*FZ,(ARMP[1][1]-28.9)*FZ);ctx.rotate(f.wr);ln([[0,10],[0,19]],'#33231f',2.6);ln([[0,10],[0,18]],nt('#c98f55'),1.5);ctx.fillStyle=nt('#a5adb4');ctx.strokeStyle='#33231f';ctx.lineWidth=.9;ctx.fillRect(-4,17,8,4);ctx.strokeRect(-4,17,8,4);ctx.restore()}}
        else if(a==='paket'){f.wl=-.95;f.wr=.95;f.hub=Math.abs(Math.sin(t*2.4+hs))*1.4;f.g=(t+hs)%6<2?'froh':f.g;f.vor=()=>{ctx.fillStyle=nt(tu[1]);ctx.strokeStyle='#33231f';ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-6,-15,12,8.4,1.4);ctx.fill();ctx.stroke();ln([[0,-15],[0,-6.6]],nt('#C82630'),1.6);ln([[-6,-11],[6,-11]],nt('#C82630'),1.6)}}
        else{f.wr=-.7-Math.abs(Math.sin(t*2.1+hs))*.9;f.wl=.3+Math.abs(Math.sin(t*1.7+hs))*.5;f.g=(t*1.6+hs)%1<.5?'froh':'';f.kn=Math.sin(t*2.1+hs)*.09}
      }else if(c.task){const h=Math.abs(Math.sin(t*5+hs));f.g='froh';f.hub=h*6;f.fa=f.fb=h*5;f.wl=2.5+Math.sin(t*9)*.25;f.wr=-2.5-Math.sin(t*9)*.25}// fertig: jubelt
      else if(walking){const s=Math.sin(ph),up=(o.p.tx-o.p.x)+(o.p.ty-o.p.y)<0;f.m=up?'h':'s';f.fl=o.p.dir<0;f.hub=Math.abs(s)*2.6;f.fa=Math.max(0,s)*4;f.fb=Math.max(0,-s)*4;f.wl=.2+s*.62;f.wr=-.2+s*.62;f.dreh=s*.055;f.kn=-s*.05}
      else if((t+hs)%11<1.7){f.g='froh';f.wr=-2.55+Math.sin(t*13)*.38;f.kn=.1;f.hub=Math.abs(Math.sin(t*6))*2;f.fl=o.p.dir<0}// winkt
      else{f.fl=o.p.dir<0;if((t+hs)%7<2.4){f.m='s';if((t+hs)%14<7)f.fl=!f.fl}}
      const bob=f.hub||0;ctx.fillStyle='rgba(20,20,40,.24)';ctx.beginPath();ctx.ellipse(X+2,Y+1,10.5-bob*.45,4-bob*.18,0,0,7);ctx.fill();
      if(tw)kinderwagen(X+tw*17,Y+1,t,tw<0);
      figur(o.id,X,Y,f);
      const top=Y-(k?34:43)-bob*.6;POS[o.id]=[X,top];
      if(lau&&f.g==='zu'&&(TUN[c.task]==='schlaf')){ctx.fillStyle=NIGHT?'#dbe8ff':'#3b5f86';ctx.textAlign='center';ctx.font='bold 9px Rubik,sans-serif';for(let i=0;i<3;i++){const a=(t*.35+i/3)%1;ctx.globalAlpha=Math.sin(a*3.14);ctx.fillText('z',X+9+a*9+Math.sin(a*7)*2,top+12-a*17)}ctx.globalAlpha=1}
      HITS.push({k:'c',id:o.id,x0:X-11,y0:top-6,x1:X+11,y1:Y-4});
      if(c.task){if(now()>=c.end)bubbles.push(['ok',X,top-20,null,null,o.id]);else bubbles.push(['busy',X,top-9,clock(c.end-tnow),null,o.id])}else bubbles.push(['idle',X,top-11,null,null,o.id]);
    }else if(o.k==='g'){const s=BLD[PL.t].s,ok=placeOK(PL);
      for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++){const [gx,gy]=iso(PL.x+dx,PL.y+dy);diamond(gx,gy,ok?'#6fcf47aa':'#e2433faa');ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.stroke()}
      const [X,Y]=corner(PL),r=spr(PL.t,PL.v||0),hop=5+Math.sin(t*4)*2.5;if(r.ok){ctx.globalAlpha=.9;ctx.drawImage(r.c,X-r.ox,Y-r.oy-hop,r.w,r.h);ctx.globalAlpha=1}}
  }
  // Lichtkegel der Laternen und Fenster
  if(glow.length){ctx.globalCompositeOperation='lighter';for(const [x,y,k] of glow){const gr=ctx.createRadialGradient(x,y,1,x,y,52*k);gr.addColorStop(0,'rgba(255,190,90,.42)');gr.addColorStop(1,'rgba(255,170,70,0)');ctx.save();ctx.translate(x,y);ctx.scale(1,.55);ctx.translate(-x,-y);ctx.fillStyle=gr;ctx.fillRect(x-52*k,y-52*k,104*k,104*k);ctx.restore()}ctx.globalCompositeOperation='source-over'}
  // Nebel über noch nicht gekauftem Land
  if(!CALM)for(let ci=0;ci<16;ci++){if(w.un.includes(ci))continue;const [X,Y]=iso((ci%4)*CH+2+Math.sin(t*.12+ci)*.9,((ci/4)|0)*CH+2+Math.cos(t*.1+ci)*.7);if(!vis(X,Y,220))continue;const gr=ctx.createRadialGradient(X,Y,10,X,Y,150);const c=NIGHT?'120,140,180':'255,255,255';gr.addColorStop(0,`rgba(${c},.26)`);gr.addColorStop(1,`rgba(${c},0)`);ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.translate(-X,-Y);ctx.fillStyle=gr;ctx.fillRect(X-150,Y-150,300,300);ctx.restore()}
  // Vögel
  if(!CALM&&!NIGHT){const bt=(t*.045)%1.4;if(bt<1){const [ax,ay]=iso(-6+bt*32,14-bt*20);for(const [i,j] of [[0,0],[-14,7],[-15,-8],[-29,13],[-31,-15]]){const f=Math.sin(t*9+i)*3.6,x=ax+i,y=ay+j-90;ln([[x-6,y-f],[x-2,y-1.4],[x,y],[x+2,y-1.4],[x+6,y-f]],'#33434f',1.7)}}}
  // Schilder für Gebiete
  if(!VIS)for(let ci=0;ci<16;ci++){if(!canBuy(ci))continue;const cx=ci%4,cy=(ci/4)|0,[X,Y]=iso(cx*CH+2,cy*CH+2),can=S.kk>=expandCost();
    ctx.font='15px "Lilita One",Rubik,sans-serif';const tx=num(expandCost()),tw=ctx.measureText(tx).width,sw=tw+36;ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(X+3,Y,11,4,0,0,7);ctx.fill();ln([[X,Y],[X,Y-28]],'#33231f',6);ln([[X,Y],[X,Y-28]],'#a0683a',3.6);
    ctx.save();ctx.translate(X,Y-38);ctx.rotate(Math.sin(t*1.8+ci)*.035);const gr=ctx.createLinearGradient(0,-15,0,15);gr.addColorStop(0,can?'#fff6d6':'#f7efdf');gr.addColorStop(1,can?'#ffc95c':'#dccaa8');ctx.beginPath();ctx.roundRect(-sw/2,-14,sw,28,7);ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=2;ctx.stroke();ctx.drawImage(kkImg,-sw/2+6,-9,18,18);ctx.fillStyle='#33231f';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(tx,-sw/2+28,1);ctx.restore();
    HITS.push({k:'s',ci,x0:X-sw/2-2,y0:Y-54,x1:X+sw/2+2,y1:Y-20})}
  // Hinweispfeil
  if(!VIS&&!PL){const tg=hintTarget(hintGoal());if(tg){const p=(Math.sin(t*5)+1)/2;ctx.globalAlpha=.9;ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(tg[0],tg[1],24+p*7,12+p*3.5,0,0,7);ctx.stroke();ctx.strokeStyle='#EFA33A';ctx.lineWidth=2.8;ctx.stroke();ctx.globalAlpha=1;
    const ay=tg[2]-24-p*9,x=tg[0],gr=ctx.createLinearGradient(0,ay-10,0,ay+16);gr.addColorStop(0,'#ffd873');gr.addColorStop(1,'#ee8a1e');ctx.beginPath();ctx.moveTo(x,ay+17);ctx.lineTo(x-12,ay+3);ctx.lineTo(x-5,ay+3);ctx.lineTo(x-5,ay-10);ctx.lineTo(x+5,ay-10);ctx.lineTo(x+5,ay+3);ctx.lineTo(x+12,ay+3);ctx.closePath();ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='#33231f';ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.stroke()}}
  const PR={busy:0,idle:1,hall:2,coin:3,ok:3};bubbles.sort((a,b)=>PR[a[0]]-PR[b[0]]);
  for(const bb of bubbles){bubble(bb[1],bb[2],bb[0],bb[3]);if(bb[0]!=='busy'){const r=bb[0]==='idle'?11:21;HITS.push({k:bb[6]||(bb[4]?'b':'c'),o:bb[4],id:bb[5],x0:bb[1]-r,y0:bb[2]-r,x1:bb[1]+r,y1:bb[2]+r})}}
  if(!VIS&&SPK.id&&POS[SPK.id]&&tnow-SPK.t<2800){const [X,top]=POS[SPK.id],e=tnow-SPK.t,a=Math.min(1,e/130,(2800-e)/220),pp=e<320?1+Math.sin(e/320*3.14)*.13:1;ctx.globalAlpha=a;ctx.save();ctx.translate(X,top-18);ctx.scale(pp*Math.min(1,.5+e/220),pp*Math.min(1,.5+e/220));
    ctx.font='bold 11px Rubik,sans-serif';const tw=ctx.measureText(SPK.txt).width+18;ctx.beginPath();ctx.roundRect(-tw/2,-30,tw,23,11);ctx.fillStyle='#fff';ctx.strokeStyle='#33231f';ctx.lineWidth=1.7;ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-5,-7.8);ctx.lineTo(1,0);ctx.lineTo(5,-7.8);ctx.fill();ctx.stroke();ctx.fillRect(-4.4,-10,8.8,3);ctx.fillStyle='#33231f';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SPK.txt,0,-18);ctx.restore();ctx.globalAlpha=1}
  drawFX(true);
  FL=FL.filter(f=>tnow-f.t<1300);
  for(const f of FL){const a=(tnow-f.t)/1300,y=f.y-30-(1-(1-a)*(1-a))*44,z=a<.16?.6+a*3:1.08-Math.min(.08,(a-.16));ctx.globalAlpha=1-a*a*a;ctx.save();ctx.translate(f.x,y);ctx.scale(z,z);ctx.font='20px "Lilita One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='#33231f';ctx.strokeText(f.txt,f.coin?10:0,0);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.coin?10:0,0);if(f.coin)ctx.drawImage(kkImg,-ctx.measureText(f.txt).width/2-14,-10,20,20);ctx.restore();ctx.globalAlpha=1}
  ctx.setTransform(DPR,0,0,DPR,0,0);
  if(dusk){ctx.fillStyle='rgba(255,140,50,.10)';ctx.fillRect(0,0,VW,VH)}
  if(SNOW.length){ctx.fillStyle='#fff';for(const s of SNOW){s.y+=s.s*.0016;s.x+=Math.sin(t+s.r*3)*.0005+.0002;if(s.y>1){s.y=-.02;s.x=Math.random()}ctx.globalAlpha=.45+s.s*.35;ctx.beginPath();ctx.arc(s.x*VW,s.y*VH,s.r*1.1,0,7);ctx.fill()}ctx.globalAlpha=1}
  drawFX(false);
}

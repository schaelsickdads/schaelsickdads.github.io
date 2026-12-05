'use strict';
// ===== Grundlagen =====
const $=id=>document.getElementById(id);
const N=20,CH=5,HW=32,HH=16,KEY='papa-baut-op-v1';
const EVENT=new Date().getMonth()===11?'advent':null;
const now=()=>Date.now();
const today=()=>new Date().toLocaleDateString('sv');
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
document.head.insertAdjacentHTML('beforeend',`<style>.kk{background-image:url("${svgURL(KK_SVG)}")}</style>`);
const GOLD_SVG=KK_SVG.replace('#EFA33A','#e0ad1f').replace('#f7c65a','#fff3a6').replace('#cd6a2a','#b8860b');
document.head.insertAdjacentHTML('beforeend',`<style>.kk.gold{background-image:url("${svgURL(GOLD_SVG)}")}</style>`);
const KKI='<i class="kk"></i>',GKI='<i class="kk gold"></i>';
const KAFFEE=3600*1000,KSKIP=15*60*1000;
const speedCost=ms=>Math.round(4*Math.pow(Math.max(1,ms/60000),.75))+5;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>{s=Math.max(0,Math.round(s));if(s<60)return s+' Sek';if(s<3600)return Math.round(s/60)+' Min';const h=Math.floor(s/3600),m=Math.round(s%3600/60);return m?`${h} Std ${m} Min`:`${h} Std`};
const clock=ms=>{let s=Math.max(0,Math.ceil(ms/1000));if(s>=3600){const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return `${h}:${String(m).padStart(2,'0')} Std`}return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const num=n=>Math.round(n).toLocaleString('de-DE');
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}

// ===== Bilder =====
const IMG={};
function img(key,svg){let i=IMG[key];if(!i){i=new Image();i.src=svgURL(svg.startsWith('<svg')?svg:svg);IMG[key]=i}return i}
function bSvg(t,v=0){
  const B=BLD[t],s=(t==='haus'||t.startsWith('bau2')?2:B?B.s:1);let a=ART[t];
  if(a.includes('$W')){const c=HOUSE_COLS[v%HOUSE_COLS.length];a=a.replaceAll('$W',c[0]).replaceAll('$R',c[1])}
  if(a.includes('$T'))a=a.replaceAll('$T',TREE_COLS[v%TREE_COLS.length]);
  const w=s*20;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${w}" width="${w*8}" height="${w*8}">${a}</svg>`;
}
const bImg=(t,v=0)=>img('b_'+t+'_'+v,bSvg(t,v));
const bURL=(t,v=0)=>svgURL(bSvg(t,v));
const cImg=id=>img('c_'+id,charSvg(CHR[id].d).replace('<svg ','<svg width="160" height="240" '));
const cURL=id=>svgURL(charSvg(CHR[id].d,1));
const cFull=id=>svgURL(charSvg(CHR[id].d));
const kkImg=img('kk',KK_SVG.replace('<svg ','<svg width="80" height="80" '));
const DEB=['schlamm','holz','kiste'];
const DOM_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480"><g fill="#143446"><path d="M18 120V52l3-6V34l5-22 5 22v12l3 6v68zM70 120V52l3-6V34l5-22 5 22v12l3 6v68z"/><path d="M34 120V74l6-10h30v56zM86 120V84h22v36zM0 120V90h18v30z"/><path d="M40 64l15-14 15 14z"/></g></svg>`;
const domImg=img('dom',DOM_SVG);

// ===== Spielstand =====
let S=null;
function fresh(name,papa){
  const seed=(Math.random()*1e9)|0,r=rng(seed);
  const st={v:1,name,papa,kk:120,xp:0,lvl:1,seed,id:Math.random().toString(36).slice(2,10),un:[4,5,8,9],bought:0,deb:{},nid:1,
    b:[{i:0,t:'haus',x:5,y:9,ts:now(),bd:0,f:1}],c:{papa:{},oma:{}},q:{a:[],d:[]},fr:{},snd:1,gold:2,kf:0,last:now(),stat:{clear:0,col:0,task:0}};
  const free=(x,y)=>!(x>=5&&x<=6&&y>=9&&y<=10)&&x>=2&&!isRoad(x,y);
  for(let cy=0;cy<4;cy++)for(let cx=0;cx<4;cx++){
    const ci=cy*4+cx,own=st.un.includes(ci);let n=own?4:5;
    // im Startgebiet mehr Treibgut
    n=own?(ci===5||ci===9?5:3):3;
    let tries=0;
    while(n>0&&tries++<60){const x=cx*CH+((r()*CH)|0),y=cy*CH+((r()*CH)|0);const k=y*N+x;
      if(free(x,y)&&!st.deb[k]&&!(x>=3&&x<=8&&y>=7&&y<=12)){st.deb[k]=DEB[(r()*3)|0];n--}}
  }
  return st;
}
function save(){if(!S||VIS)return;S.last=now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}return null}

// ===== Hilfen zum Spielstand =====
const chunkOf=(x,y)=>((y/CH)|0)*4+((x/CH)|0);
const inMap=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
const isWater=x=>x<2;
const ROADX=[2,8,14],ROADY=[7,12,17];
const isRoad=(x,y)=>x>=2&&inMap(x,y)&&(ROADX.includes(x)||ROADY.includes(y));
const nearRoad=(x,y,s=1)=>{for(let i=-1;i<=s;i++)for(const [a,b] of [[x+i,y-1],[x+i,y+s],[x-1,y+i],[x+s,y+i]])if(isRoad(a,b))return true;return false};
const W=()=>VIS?VIS.w:S;
const unlocked=(x,y,w=W())=>inMap(x,y)&&w.un.includes(chunkOf(x,y));
let OCC={};
function buildOcc(w=W()){OCC={};for(const b of w.b){const s=BLD[b.t].s;for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++)OCC[(b.y+dy)*N+b.x+dx]=b}}
const bonus=()=>Math.min(50,S.b.reduce((a,b)=>a+(b.f&&BLD[b.t].bonus||0),0));
const incOf=t=>Math.round(BLD[t].inc*(1+bonus()/100));
const built=t=>S.b.filter(b=>b.t===t&&b.f).length;
const owned=t=>S.b.filter(b=>b.t===t).length;
const dekoN=()=>S.b.filter(b=>b.f&&BLD[b.t].deko).length;
const xpNeed=l=>Math.round(30*Math.pow(l,1.55));
const ready=b=>b.f&&!BLD[b.t].deko&&now()>=b.ts+BLD[b.t].t*1000;
const taskOf=(id,tid)=>CHR[id].tasks.find(t=>t[0]===tid);
const cDone=id=>S.c[id].task&&now()>=S.c[id].end;
const cIdle=id=>!S.c[id].task;
const expandCost=()=>Math.round(150*Math.pow(1.9,S.bought)/10)*10;
function canBuy(ci){if(S.un.includes(ci))return false;const cx=ci%4,cy=(ci/4)|0;return [[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const x=cx+a,y=cy+b;return x>=0&&y>=0&&x<4&&y<4&&S.un.includes(y*4+x)})}
const pname=id=>id==='papa'?S.papa:CHR[id].n;

// ===== Ton =====
let AC=null;
function snd(kind){if(!S||!S.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);
  const f={coin:[880,1320,.12],build:[220,440,.18],clear:[300,160,.12],lvl:[523,1046,.45],task:[660,990,.14],tap:[500,520,.05]}[kind]||[600,600,.08];
  o.type=kind==='clear'?'triangle':'square';o.frequency.setValueAtTime(f[0],t);o.frequency.exponentialRampToValueAtTime(f[1],t+f[2]);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+f[2]+.05);o.start(t);o.stop(t+f[2]+.06)}catch(e){}
  if(kind==='coin'||kind==='lvl')try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}

// ===== Anzeige oben =====
function toast(msg,ms=2600){const T=$('toast');if([...T.children].some(c=>c.innerHTML===msg))return;while(T.children.length>=3)T.firstChild.remove();const d=document.createElement('div');d.innerHTML=msg;T.appendChild(d);setTimeout(()=>d.remove(),ms)}
function hud(){
  $('vn').textContent=S.name;$('lvn').textContent=S.lvl;$('kkn').textContent=num(S.kk);
  const need=xpNeed(S.lvl);$('xpt').textContent=`${num(S.xp)} / ${num(need)} XP`;
  $('ring').style.background=`conic-gradient(#58A0B8 ${S.xp/need*360}deg,#ffffff33 0)`;
  $('gn').textContent=S.gold;const kl=S.kf+KAFFEE-now();$('kfL').textContent=kl>0?clock(kl):'Kaffee!';$('bKaffee').classList.toggle('pulse',kl<=0&&Object.values(S.c).some(c=>c.task&&now()<c.end));
  const bo=bonus();$('bon').hidden=!bo;$('bon').textContent=`+${bo} % Deko-Bonus`;
  const idle=Object.keys(S.c).filter(id=>cIdle(id)||cDone(id)).length;$('idleN').hidden=!idle;$('idleN').textContent=idle;
  qbar();
}
function addKK(n,wx,wy){S.kk+=n;if(wx!=null)float(wx,wy,'+'+num(n),'#EFA33A',true)}
function addXP(n,wx,wy){S.xp+=n;if(wx!=null&&n)float(wx,wy-18,'+'+n+' XP','#58A0B8');
  while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;const L=S.lvl,bon=25*L;S.kk+=bon;S.gold++;queue(done=>levelUp(L,bon,done))}
}
function levelUp(L,bon,done){
  snd('lvl');const nw=Object.entries(BLD).filter(([k,b])=>b.lvl===L&&(!b.ev||b.ev===EVENT));
  $('lvup').innerHTML=`<div class="bx"><div class="ll" style="font-size:20px;color:#143446">Level</div><div class="big">${L}</div>
  <p style="margin:10px 0 0">Bonus: <b>${KKI} ${bon}</b> und <b>${GKI} 1 goldener Kronkorken</b></p>${nw.length?`<div class="nw">${nw.map(([k,b])=>`<div><img src="${bURL(k)}" alt="">${esc(b.n)}</div>`).join('')}</div><p class="sub" style="margin:0">Neu im Bauen-Menü</p>`:''}
  <div class="btns" style="justify-content:center"><button class="btn" id="lvOk">Weiter</button></div></div>`;
  $('lvup').hidden=false;$('lvOk').onclick=()=>{$('lvup').hidden=true;hud();done()};
}

// ===== Fenster-Warteschlange (Dialoge nacheinander) =====
const MQ=[];let mBusy=false;
function queue(fn){MQ.push(fn);if(!mBusy)nextM()}
function nextM(){const f=MQ.shift();if(!f){mBusy=false;hud();return}mBusy=true;f(()=>setTimeout(nextM,60))}
function say(by,lines,done){
  let i=0;$('dPt').src=cFull(by);$('dWho').textContent=pname(by);
  const show=()=>{$('dTx').textContent=lines[i];$('dNx').textContent=i<lines.length-1?'Weiter ▸':'OK ▸'};
  show();$('dlg').hidden=false;const t0=now();
  $('dlg').onclick=()=>{if(now()-t0<400)return;snd('tap');i++;if(i<lines.length)show();else{$('dlg').hidden=true;$('dlg').onclick=null;done&&done()}};
}

// ===== Aufgaben (Quests) =====
const QBY=Object.fromEntries([...QUESTS,...Object.values(EVENTQ)].map(q=>[q.id,q]));
function gVal(g,a,i){switch(g.t){case'build':return built(g.id);case'deko':return dekoN();case'expand':return S.bought;case'level':return S.lvl;default:return a.p[i]||0}}
function emit(type,o={}){
  for(const a of S.q.a){const q=QBY[a.id];q.goals.forEach((g,i)=>{if(g.t!==type)return;
    if(g.id&&g.id!==o.id)return;if(g.c&&g.c!==o.c)return;if(g.task&&g.task!==o.task)return;a.p[i]=(a.p[i]||0)+1})}
  qCheck();
}
function qActivate(id,silent){if(S.q.d.includes(id)||S.q.a.some(a=>a.id===id))return;S.q.a.push({id,p:[]});const q=QBY[id];
  if(!silent)queue(done=>say(q.by,q.lines,done))}
function qCheck(){
  let changed=false;
  // Event-Aufgaben außerhalb ihrer Zeit beiseitelegen
  const off=S.q.a.filter(a=>QBY[a.id].ev&&a.id!==EVENT);if(off.length){S.q.a=S.q.a.filter(a=>!off.includes(a));changed=true}
  for(const a of [...S.q.a]){const q=QBY[a.id];if(q.goals.every((g,i)=>gVal(g,a,i)>=g.n)){
    S.q.a=S.q.a.filter(x=>x!==a);S.q.d.push(q.id);changed=true;
    queue(done=>{snd('lvl');S.kk+=q.rew.kk;hud();toast(`Aufgabe erledigt: <b>${esc(q.t)}</b><br>${KKI} +${q.rew.kk} · +${q.rew.xp} XP`,3400);
      if(q.end)say(q.by,[q.end],()=>{addXP(q.rew.xp);done()});else{addXP(q.rew.xp);done()}});
  }}
  // nächste Hauptaufgabe
  if(!S.q.a.some(a=>!QBY[a.id].ev)){const nx=QUESTS.find(q=>!S.q.d.includes(q.id));if(nx){qActivate(nx.id);changed=true}}
  if(EVENT&&EVENTQ[EVENT]&&S.q.d.includes('kalle')&&!S.q.d.includes(EVENT)&&!S.q.a.some(a=>a.id===EVENT)){qActivate(EVENT);changed=true}
  if(changed){hud();save()}
}
function hintGoal(){
  const main=S.q.a.find(a=>!QBY[a.id].ev)||S.q.a[0];if(!main)return null;const q=QBY[main.id];
  const i=q.goals.findIndex((g,i)=>gVal(g,main,i)<g.n);return i<0?null:q.goals[i];
}
function qbar(){
  const el=$('qbar');const html=S.q.a.map(a=>{const q=QBY[a.id];const ok=q.goals.filter((g,i)=>gVal(g,a,i)>=g.n).length;
    return `<button class="qi${q.ev?' ev':''}" data-q="${a.id}"><img src="${cURL(q.by)}" alt=""><i>${q.ev?'🎄':q.goals.length>1?ok+'/'+q.goals.length:'!'}</i></button>`}).join('');
  if(el._h!==html){el._h=html;el.innerHTML=html;el.querySelectorAll('.qi').forEach(b=>b.onclick=()=>openQuests(b.dataset.q))}
  const g=hintGoal();
  $('bBau').classList.toggle('pulse',!!g&&(g.t==='build'&&owned(g.id)<g.n||g.t==='deko'&&S.b.filter(b=>BLD[b.t].deko).length<g.n));
  $('bNach').classList.toggle('pulse',!!g&&g.t==='share');
}

// ===== Kamera und Zeichnen =====
const cv=$('cv'),ctx=cv.getContext('2d');
let VW=0,VH=0,DPR=1,cam={x:0,y:200,z:1};
function resize(){DPR=Math.min(2.5,window.devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=VW*DPR;cv.height=VH*DPR}
addEventListener('resize',resize);resize();
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault());
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const iso=(x,y)=>[(x-y)*HW,(x+y)*HH];
const toWorld=(sx,sy)=>[(sx-VW/2)/cam.z+cam.x,(sy-VH/2)/cam.z+cam.y];
const toTile=(wx,wy)=>[Math.round((wx/HW+wy/HH)/2),Math.round((wy/HH-wx/HW)/2)];
function clampCam(){cam.z=Math.max(.45,Math.min(2.2,cam.z));cam.x=Math.max(-N*HW,Math.min(N*HW,cam.x));cam.y=Math.max(0,Math.min(2*N*HH,cam.y))}
function diamond(X,Y,c,s=1){ctx.beginPath();ctx.moveTo(X,Y-HH*s);ctx.lineTo(X+HW*s,Y);ctx.lineTo(X,Y+HH*s);ctx.lineTo(X-HW*s,Y);ctx.closePath();if(c){ctx.fillStyle=c;ctx.fill()}}
function bAnchor(b){const s=BLD[b.t].s,cx=b.x+(s-1)/2,cy=b.y+(s-1)/2,[X,Y]=iso(cx,cy);return [X,Y+s*HH*.55,s]}
let HITS=[],FL=[],SNOW=[],T0=now(),PL=null,VIS=null,CPOS={};
function float(wx,wy,txt,col,coin){FL.push({x:wx,y:wy,txt,col,coin,t:now()})}
if(EVENT==='advent')for(let i=0;i<70;i++)SNOW.push({x:Math.random(),y:Math.random(),s:.4+Math.random()*.9,r:1+Math.random()*2});

function charPos(id){
  // Wo steht die Figur? Bei Aufgabe am Gebäude, sonst wandert sie.
  const c=S.c[id],w=S;let p=CPOS[id];
  const homeB=t=>w.b.find(b=>b.t===t&&b.f)||w.b.find(b=>b.t==='haus');
  if(c.task){const tk=taskOf(id,c.task),b=homeB(tk&&tk[5]||CHR[id].home);const s=BLD[b.t].s;const k=Object.keys(S.c).indexOf(id);
    const pos={x:b.x+s-.15+(k%3)*.28,y:b.y+s-.3-(k%2)*.3,fixed:1};CPOS[id]={...pos};return pos}
  if(!p||p.fixed){const b=homeB(CHR[id].home);const s=BLD[b.t].s,fx=b.x+s-.5,fy=b.y+s-.5;let best=[b.x+s,b.y+s],bd=1e9;
    for(let x=0;x<N;x++)for(let y=0;y<N;y++){if(!isRoad(x,y)||!unlocked(x,y))continue;const d=Math.hypot(x-fx,y-fy)+Math.random()*.5;if(d<bd){bd=d;best=[x,y]}}
    p=CPOS[id]={x:best[0],y:best[1],tx:null,wait:Math.random()*2000}}
  return p;
}
function wander(dt){
  if(VIS)return;
  for(const id of Object.keys(S.c)){if(S.c[id].task)continue;const p=charPos(id);
    if(p.tx==null){p.wait-=dt;if(p.wait>0)continue;
      const dirs=[[1,0],[-1,0],[0,1],[0,-1]].sort(()=>Math.random()-.5);
      for(const [ddx,ddy] of dirs){let n=1+((Math.random()*4)|0),x=p.x,y=p.y,st=0;
        while(st<n&&isRoad(x+ddx,y+ddy)&&unlocked(x+ddx,y+ddy)){x+=ddx;y+=ddy;st++}
        if(st){p.tx=x;p.ty=y;break}}
      if(p.tx==null)p.wait=800;continue}
    const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),sp=.00055*dt;
    if(d<=sp){p.x=p.tx;p.y=p.ty;p.tx=null;p.wait=1500+Math.random()*4000}else{p.x+=dx/d*sp;p.y+=dy/d*sp;p.dir=Math.sign(dx-dy)||p.dir}}
}

function bubble(X,Y,kind,extra){
  // kind: coin | ok | idle | busy | sign
  const t=(now()-T0)/1000,bob=Math.sin(t*4+X*.1)*2.5;Y+=bob;
  ctx.save();
  if(kind==='coin'||kind==='ok'){
    ctx.beginPath();ctx.arc(X,Y,14,0,7);ctx.fillStyle=kind==='ok'?'#5fa83a':'#fff';ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle='#12121a';ctx.stroke();
    ctx.beginPath();ctx.moveTo(X-5,Y+12);ctx.lineTo(X,Y+20);ctx.lineTo(X+5,Y+12);ctx.fillStyle=kind==='ok'?'#5fa83a':'#fff';ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.arc(X,Y,12.6,0,7);ctx.fill();
    if(kind==='coin')ctx.drawImage(kkImg,X-11,Y-11,22,22);else{ctx.strokeStyle='#fff';ctx.lineWidth=3.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X-5.5,Y);ctx.lineTo(X-1.5,Y+4.5);ctx.lineTo(X+6,Y-4.5);ctx.stroke()}
  }else if(kind==='idle'){
    ctx.beginPath();ctx.arc(X,Y,9,0,7);ctx.fillStyle='#EFA33A';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#12121a';ctx.stroke();
    ctx.fillStyle='#12121a';ctx.font='bold 13px Rubik,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',X,Y+1);
  }else if(kind==='busy'){
    ctx.fillStyle='#ffffffdd';ctx.strokeStyle='#12121a';ctx.lineWidth=1.6;const w=ctx.measureText?40:40;
    ctx.font='bold 10px Rubik,sans-serif';const tw=ctx.measureText(extra).width+14;
    ctx.beginPath();ctx.roundRect(X-tw/2,Y-8,tw,16,8);ctx.fill();ctx.stroke();ctx.fillStyle='#143446';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(extra,X,Y+.5);
  }
  ctx.restore();
}

function render(){
  const tnow=now(),t=(tnow-T0)/1000,w=W();
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const g=ctx.createLinearGradient(0,0,0,VH);
  if(EVENT==='advent'){g.addColorStop(0,'#b9d3df');g.addColorStop(1,'#eaf1f3')}else{g.addColorStop(0,'#bfe0ea');g.addColorStop(1,'#F5EBD7')}
  ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  ctx.translate(VW/2,VH/2);ctx.scale(cam.z,cam.z);ctx.translate(-cam.x,-cam.y);
  const [vx0,vy0]=toWorld(0,0),[vx1,vy1]=toWorld(VW,VH);
  const vis=(X,Y,m=80)=>X>vx0-m&&X<vx1+m&&Y>vy0-m&&Y<vy1+m*2;
  // Dom auf der anderen Rheinseite
  {const [X,Y]=iso(-3.2,7);ctx.globalAlpha=.16;ctx.drawImage(domImg,X-140,Y-250,280,280);ctx.globalAlpha=1}
  // Boden
  const snow=EVENT==='advent';
  for(let y=-1;y<N+1;y++)for(let x=-3;x<N+1;x++){
    const [X,Y]=iso(x,y);if(!vis(X,Y))continue;
    if(x<0){if(y<0||y>=N)continue;diamond(X,Y,x===-1?'#b9ab90':'#cdbfa6');continue}
    if(!inMap(x,y))continue;
    if(isWater(x)){diamond(X,Y,'#3f86a6');ctx.strokeStyle='#d7ecf2aa';ctx.lineWidth=1.2;ctx.beginPath();const o=Math.sin(t*1.5+y*.9+x)*5;ctx.moveTo(X-12+o,Y-2);ctx.quadraticCurveTo(X-6+o,Y-6,X+o,Y-2);ctx.moveTo(X+2-o,Y+5);ctx.quadraticCurveTo(X+8-o,Y+1,X+14-o,Y+5);ctx.stroke();continue}
    const own=unlocked(x,y,w),alt=(x+y)%2;
    let c=snow?(alt?'#eef3f4':'#e3ecee'):(alt?'#8fc46a':'#86bd61');
    if(!own)c=snow?(alt?'#b9c6cb':'#b1bec4'):(alt?'#6f9a55':'#68924f');
    diamond(X,Y,c);
    if(isRoad(x,y)){diamond(X,Y,own?(snow?'#8f969d':'#5d636c'):(snow?'#848b92':'#4f555d'));
      ctx.strokeStyle=snow?'#f4f7f8':'#e3dccb';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();
      if(!isRoad(x-1,y)){ctx.moveTo(X-HW,Y);ctx.lineTo(X,Y-HH)}if(!isRoad(x+1,y)){ctx.moveTo(X+HW,Y);ctx.lineTo(X,Y+HH)}
      if(!isRoad(x,y-1)){ctx.moveTo(X,Y-HH);ctx.lineTo(X+HW,Y)}if(!isRoad(x,y+1)){ctx.moveTo(X-HW,Y);ctx.lineTo(X,Y+HH)}ctx.stroke();
      const ax=ROADX.includes(x),ay=ROADY.includes(y);ctx.strokeStyle=snow?'#ffffffaa':'#f3ede2bb';ctx.lineWidth=1.4;ctx.setLineDash([5,5]);ctx.beginPath();
      if(ay&&!ax){ctx.moveTo(X-HW/2,Y-HH/2);ctx.lineTo(X+HW/2,Y+HH/2)}if(ax&&!ay){ctx.moveTo(X+HW/2,Y-HH/2);ctx.lineTo(X-HW/2,Y+HH/2)}ctx.stroke();ctx.setLineDash([]);ctx.lineCap='butt';continue}
    if(own&&!snow&&(x*7+y*13)%9===0){ctx.strokeStyle='#5f9a3c';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X-4,Y+2);ctx.lineTo(X-3,Y-2);ctx.lineTo(X-2,Y+2);ctx.stroke()}
  }
  // Grenzen der Gebiete
  ctx.lineWidth=1.5;ctx.setLineDash([5,4]);ctx.strokeStyle=snow?'#7d8e96':'#3d6a2c';
  for(let ci=0;ci<16;ci++){if(w.un.includes(ci))continue;const cx=ci%4,cy=(ci/4)|0;const x0=cx*CH-.5,y0=cy*CH-.5,x1=x0+CH,y1=y0+CH;
    const p=[iso(x0,y0),iso(x1,y0),iso(x1,y1),iso(x0,y1)];ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(q=>ctx.lineTo(...q));ctx.closePath();ctx.stroke()}
  ctx.setLineDash([]);
  HITS=[];
  // Objekte sammeln
  const objs=[];
  for(const b of w.b){const s=BLD[b.t].s;objs.push({d:b.x+b.y+2*s-2+.5,k:'b',o:b})}
  for(const k in w.deb){const i=+k,x=i%N,y=(i/N)|0;objs.push({d:x+y,k:'d',x,y,t:w.deb[k]})}
  if(!VIS)for(const id of Object.keys(S.c)){const p=charPos(id);objs.push({d:p.x+p.y+.7,k:'c',id,p})}
  if(PL){const s=BLD[PL.t].s;objs.push({d:PL.x+PL.y+2*s-2+.6,k:'g'})}
  objs.sort((a,b)=>a.d-b.d);
  const bubbles=[];
  for(const o of objs){
    if(o.k==='b'){const b=o.o;if(PL&&PL.move===b)continue;const [X,base,s]=bAnchor(b);const wpx=s*64;
      // Grundstück
      for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++){const [gx,gy]=iso(b.x+dx,b.y+dy);if(!BLD[b.t].deko&&b.t!=='spiel')diamond(gx,gy,snow?'#d5dde0':'#7fae58')}
      const con=!b.f;const im=con?bImg(s===2?'bau2':'bau1'):bImg(b.t,b.v||0);
      const sq=VIS?0:Math.max(0,1-(tnow-(b.pop||0))/350);const sc=1+Math.sin(sq*Math.PI)*.12;
      const ww=wpx*sc,hh=wpx*sc;
      if(im.complete)ctx.drawImage(im,X-ww/2,base-hh*.92,ww,hh);
      HITS.push({k:'b',o:b,x0:X-wpx/2,y0:base-wpx*.92,x1:X+wpx/2,y1:base+4});
      if(!VIS){if(con){bubbles.push(['busy',X,base-wpx*.92-6,'🔨 '+clock(b.bd-tnow),b])}else if(ready(b))bubbles.push(['coin',X,base-wpx*.92-14,null,b])}
      else if(VIS.left>0&&!VIS.tapped.includes(b.i)&&!BLD[b.t].deko)bubbles.push(['coin',X,base-wpx*.92-14,null,b]);
    }else if(o.k==='d'){const [X,Y]=iso(o.x,o.y);const im=bImg(o.t);if(im.complete)ctx.drawImage(im,X-25,Y+HH*.55-46,50,50);
      if(unlocked(o.x,o.y,w))HITS.push({k:'d',x:o.x,y:o.y,x0:X-22,y0:Y-22,x1:X+22,y1:Y+12});
    }else if(o.k==='c'){let [X,Y]=iso(o.p.x,o.p.y);if(!o.p.fixed){const ci=Object.keys(S.c).indexOf(o.id);X+=((ci%3)-1)*7;Y+=((ci%2)?3:-2)}const im=cImg(o.id),k=CHR[o.id].d.kid,h=54,wd=h*2/3;
      const walking=o.p.tx!=null,bob=walking?Math.abs(Math.sin(t*9))*2:0;
      ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(X,Y+1,11,4,0,0,7);ctx.fill();
      ctx.save();if(o.p.dir<0){ctx.translate(X,0);ctx.scale(-1,1);ctx.translate(-X,0)}
      if(im.complete)ctx.drawImage(im,X-wd/2,Y-h*.96-bob,wd,h);ctx.restore();
      const top=Y-(k?36:52)-bob;
      HITS.push({k:'c',id:o.id,x0:X-11,y0:top-6,x1:X+11,y1:Y-6});
      const c=S.c[o.id];if(c.task){if(now()>=c.end)bubbles.push(['ok',X,top-18,null,null,o.id]);else bubbles.push(['busy',X,top-9,clock(c.end-tnow),null,o.id])}else bubbles.push(['idle',X,top-10,null,null,o.id]);
    }else if(o.k==='g'){const s=BLD[PL.t].s,ok=placeOK(PL);
      for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++){const [gx,gy]=iso(PL.x+dx,PL.y+dy);diamond(gx,gy,ok?'#5fa83a99':'#C8263099');ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke()}
      const [X,base]=bAnchor(PL);const im=bImg(PL.t,PL.v||0);ctx.globalAlpha=.85;const hop=Math.sin(t*5)*2;if(im.complete)ctx.drawImage(im,X-s*32,base-s*64*.92-6+hop,s*64,s*64);ctx.globalAlpha=1}
  }
  // Schilder für Gebiete
  if(!VIS)for(let ci=0;ci<16;ci++){if(!canBuy(ci))continue;const cx=ci%4,cy=(ci/4)|0;const [X,Y]=iso(cx*CH+2,cy*CH+2);
    ctx.font='15px "Lilita One",Rubik,sans-serif';const tx=num(expandCost()),tw=ctx.measureText(tx).width,sw=tw+34;
    ctx.fillStyle='#6b4423';ctx.fillRect(X-2,Y-26,4,26);ctx.fillStyle='#f3ede2';ctx.strokeStyle='#12121a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(X-sw/2,Y-50,sw,26,6);ctx.fill();ctx.stroke();
    ctx.drawImage(kkImg,X-sw/2+5,Y-46,17,17);ctx.fillStyle='#12121a';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(tx,X-sw/2+26,Y-36.5);
    HITS.push({k:'s',ci,x0:X-sw/2-2,y0:Y-52,x1:X+sw/2+2,y1:Y-22})}
  // Hinweisring
  if(!VIS&&!PL){const hg=hintGoal(),tg=hintTarget(hg);if(tg){const p=(Math.sin(t*5)+1)/2;ctx.strokeStyle='#EFA33A';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(tg[0],tg[1],24+p*6,12+p*3,0,0,7);ctx.stroke();
    ctx.fillStyle='#EFA33A';ctx.strokeStyle='#12121a';ctx.lineWidth=2;const ay=tg[2]-26-p*8;ctx.beginPath();ctx.moveTo(tg[0],ay+16);ctx.lineTo(tg[0]-10,ay+4);ctx.lineTo(tg[0]-4,ay+4);ctx.lineTo(tg[0]-4,ay-8);ctx.lineTo(tg[0]+4,ay-8);ctx.lineTo(tg[0]+4,ay+4);ctx.lineTo(tg[0]+10,ay+4);ctx.closePath();ctx.fill();ctx.stroke()}}
  const PR={busy:0,idle:1,coin:2,ok:2};bubbles.sort((a,b)=>PR[a[0]]-PR[b[0]]);
  for(const bb of bubbles){bubble(bb[1],bb[2],bb[0],bb[3]);if(bb[0]!=='busy'){const r=bb[0]==='idle'?11:20;HITS.push({k:bb[4]?'b':'c',o:bb[4],id:bb[5],x0:bb[1]-r,y0:bb[2]-r,x1:bb[1]+r,y1:bb[2]+r})}}
  // Zahlen, die hochschweben
  FL=FL.filter(f=>tnow-f.t<1300);
  for(const f of FL){const a=(tnow-f.t)/1300,y=f.y-30-a*40;ctx.globalAlpha=1-a*a;ctx.font='20px "Lilita One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.lineWidth=4;ctx.strokeStyle='#12121a';ctx.strokeText(f.txt,f.x+(f.coin?10:0),y);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x+(f.coin?10:0),y);if(f.coin)ctx.drawImage(kkImg,f.x-ctx.measureText(f.txt).width/2-14,y-10,20,20);ctx.globalAlpha=1}
  // Schnee
  if(SNOW.length){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#fff';for(const s of SNOW){s.y+=s.s*.0016;s.x+=Math.sin(t+s.r*3)*.0004;if(s.y>1){s.y=-.02;s.x=Math.random()}ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(s.x*VW,s.y*VH,s.r,0,7);ctx.fill()}ctx.globalAlpha=1}
}
function hintTarget(g){
  if(!g)return null;
  if(g.t==='clear'){let best=null,bd=1e9;const [hx,hy]=[6,10];for(const k in S.deb){const i=+k,x=i%N,y=(i/N)|0;if(!unlocked(x,y))continue;const d=Math.hypot(x-hx,y-hy);if(d<bd){bd=d;best=[x,y]}}
    if(best){const [X,Y]=iso(...best);return [X,Y+4,Y-20]}}
  if(g.t==='collect'){const b=S.b.find(b=>b.t===g.id&&b.f);if(b&&ready(b)){const [X,base,s]=bAnchor(b);return [X,base,base-s*64*.92-14]}}
  if(g.t==='task'){const c=S.c[g.c];if(c&&(!c.task||cDone(g.c))){const p=charPos(g.c);const [X,Y]=iso(p.x,p.y);return [X,Y,Y-76]}}
  if(g.t==='expand'){for(let ci=0;ci<16;ci++)if(canBuy(ci)){const [X,Y]=iso((ci%4)*CH+2,((ci/4)|0)*CH+2);return [X,Y,Y-56]}}
  return null;
}

// ===== Eingabe: wischen, zoomen, tippen =====
const PTR=new Map();let drag=null,pinch=null;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(PTR.size===1)drag={sx:e.clientX,sy:e.clientY,cx:cam.x,cy:cam.y,moved:false,t:now()};
  if(PTR.size===2){const [a,b]=[...PTR.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:cam.z,m:toWorld((a.x+b.x)/2,(a.y+b.y)/2)};drag&&(drag.moved=true)}});
cv.addEventListener('pointermove',e=>{if(!PTR.has(e.pointerId))return;PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(PTR.size>=2&&pinch){const [a,b]=[...PTR.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);cam.z=pinch.z*d/pinch.d;clampCam();const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;cam.x=pinch.m[0]-(mx-VW/2)/cam.z;cam.y=pinch.m[1]-(my-VH/2)/cam.z;clampCam();return}
  if(drag){const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/cam.z;clampCam()}}});
const up=e=>{if(!PTR.has(e.pointerId))return;PTR.delete(e.pointerId);if(PTR.size<2)pinch=null;
  if(PTR.size===0&&drag){if(!drag.moved)tap(e.clientX,e.clientY);drag=null}else if(PTR.size===1){const p=[...PTR.values()][0];drag={sx:p.x,sy:p.y,cx:cam.x,cy:cam.y,moved:true}}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const m=toWorld(e.clientX,e.clientY);cam.z*=e.deltaY<0?1.1:.9;clampCam();cam.x=m[0]-(e.clientX-VW/2)/cam.z;cam.y=m[1]-(e.clientY-VH/2)/cam.z;clampCam()},{passive:false});

function tap(sx,sy){
  if(!S)return;const [wx,wy]=toWorld(sx,sy);
  if(PL){const [tx,ty]=toTile(wx,wy);const s=BLD[PL.t].s;PL.x=tx-(s-1);PL.y=ty-(s-1);placeUI();snd('tap');return}
  for(let i=HITS.length-1;i>=0;i--){const h=HITS[i];if(wx>=h.x0&&wx<=h.x1&&wy>=h.y0&&wy<=h.y1){
    if(VIS){if(h.k==='b')visitTap(h.o);return}
    if(h.k==='b')return tapB(h.o);if(h.k==='c')return tapC(h.id);if(h.k==='s')return openChunk(h.ci);if(h.k==='d')return clearDeb(h.x,h.y)}}
  if(VIS)return;
  const [tx,ty]=toTile(wx,wy);if(!inMap(tx,ty)||isWater(tx))return;
  if(!unlocked(tx,ty)){const ci=chunkOf(tx,ty);if(canBuy(ci))openChunk(ci);else toast('Dieses Land liegt noch zu weit weg. Kauf erst das Land daneben frei.');}
}
function tapB(b){
  const B=BLD[b.t];
  if(b.f&&ready(b)){collect(b);return}
  openBuilding(b);
}
function collect(b){const B=BLD[b.t],[X,base,s]=bAnchor(b);const n=incOf(b.t);b.ts=now();b.pop=now();addKK(n,X,base-s*50);addXP(B.xp,X,base-s*50);S.stat.col++;snd('coin');emit('collect',{id:b.t});hud();save()}
function tapC(id){const c=S.c[id];if(c.task&&now()>=c.end){const tk=taskOf(id,c.task),p=charPos(id);const [X,Y]=iso(p.x,p.y);addKK(tk[3],X,Y-40);addXP(tk[4],X,Y-40);S.c[id]={};CPOS[id]=null;S.stat.task++;snd('task');emit('task',{c:id,task:tk[0]});hud();save();return}openChar(id)}
function clearDeb(x,y){if(!unlocked(x,y)){const ci=chunkOf(x,y);canBuy(ci)?openChunk(ci):toast('Das Land gehört dir noch nicht.');return}
  const cost=5;if(S.kk<cost){toast('Dir fehlen Kronkorken. Sammel erst bei deinen Gebäuden.');return}
  const [X,Y]=iso(x,y);S.kk-=cost;delete S.deb[y*N+x];float(X,Y,'−5','#fff',true);snd('clear');
  if(Math.random()<.05){S.gold++;setTimeout(()=>{float(X,Y-10,'+1 Gold','#e0ad1f');toast(`${GKI} Ein goldener Kronkorken im Treibgut!`);hud()},250)}
  else if(Math.random()<.3){setTimeout(()=>{addKK(15,X,Y-10);toast('Fundstück im Schlamm: 15 Kronkorken!');hud()},250)}
  addXP(3,X,Y);S.stat.clear++;emit('clear');hud();save()}

// ===== Bauen =====
function placeOK(p){const s=BLD[p.t].s;for(let dx=0;dx<s;dx++)for(let dy=0;dy<s;dy++){const x=p.x+dx,y=p.y+dy,k=y*N+x;
  if(!unlocked(x,y)||isWater(x)||isRoad(x,y)||S.deb[k])return false;const o=OCC[k];if(o&&o!==p.move)return false}return true}
function startPlace(t,move){
  closeSheet();const s=BLD[t].s;
  let x,y;if(move){x=move.x;y=move.y}else{const [wx,wy]=[cam.x,cam.y];[x,y]=toTile(wx,wy);x+=2;y+=2;
    // freien Platz in der Nähe suchen
    if(!(placeOK({t,x,y})&&nearRoad(x,y,s))){let best=null,bd=1e9;for(let dx=-10;dx<=10;dx++)for(let dy=-10;dy<=10;dy++){const c={t,x:x+dx,y:y+dy};if(!placeOK(c))continue;const d=Math.hypot(dx,dy)+(nearRoad(c.x,c.y,s)?0:6);if(d<bd){bd=d;best=c}}if(best){x=best.x;y=best.y}}}
  PL={t,x,y,move,v:move?move.v:(BLD[t].var?(Math.random()*5)|0:0)};
  $('bar').hidden=true;$('qbar').hidden=true;$('place').hidden=false;placeUI();
}
function placeUI(){const ok=placeOK(PL);$('pOk').disabled=!ok;$('pTx').innerHTML=ok?`<b>${esc(BLD[PL.t].n)}</b><br>Hier hin? Sonst woanders hintippen.`:`<b>${esc(BLD[PL.t].n)}</b><br>Da ist kein Platz. Tipp auf eine freie Stelle.`}
function endPlace(){PL=null;$('place').hidden=true;$('bar').hidden=false;$('qbar').hidden=false}
$('pNo').onclick=()=>{endPlace()};
$('pOk').onclick=()=>{if(!PL||!placeOK(PL))return;const B=BLD[PL.t];
  if(PL.move){PL.move.x=PL.x;PL.move.y=PL.y;PL.move.pop=now();snd('build');endPlace();buildOcc();save();return}
  if(S.kk<B.cost){toast('Nicht genug Kronkorken.');return}
  if(B.max&&owned(PL.t)>=B.max){toast('Davon kannst du nur '+B.max+' bauen.');endPlace();return}
  S.kk-=B.cost;const bt=(B.bt||0)*1000,b={i:S.nid++,t:PL.t,x:PL.x,y:PL.y,v:PL.v,bd:now()+bt,ts:now()+bt,f:bt?0:1,pop:now()};S.b.push(b);
  const [X,base]=bAnchor(b);float(X,base-40,'−'+num(B.cost),'#fff',true);addXP(Math.max(1,Math.round(B.cost/10)),X,base-40);
  snd('build');const t=PL.t,again=B.deko||t==='wohn'||t==='altbau';endPlace();buildOcc();if(b.f)onBuilt(b);hud();save();
  if(again&&S.kk>=B.cost&&!(B.max&&owned(t)>=B.max))toast(`Noch eins? <u id="again">Nochmal ${esc(B.n)} setzen</u>`,3500),setTimeout(()=>{const a=$('again');if(a){a.style.pointerEvents='auto';a.parentElement.style.pointerEvents='auto';a.onclick=()=>startPlace(t)}},10);
};
function onBuilt(b){b.f=1;b.pop=now();const B=BLD[b.t];
  if(B.who&&!S.c[B.who]){S.c[B.who]={};toast(`<b>${esc(CHR[B.who].n)}</b> ist eingezogen!`,3200)}
  else if(!B.deko&&b.bd)toast(`${esc(B.n)} ist fertig!`);
  qCheck();hud()}

// ===== Fenster unten =====
let shOpen=0;
function sheet(html,onOpen){shOpen=now();$('shc').innerHTML=html;$('sheet').hidden=false;$('sheet').querySelector('.in').scrollTop=0;onOpen&&onOpen($('shc'))}
function closeSheet(){$('sheet').hidden=true;SHT=null}
let SHT=null;// Funktion zum Auffrischen (Timer)
$('shX').onclick=closeSheet;$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'&&now()-shOpen>450)closeSheet()});

let shopTab='geb';
function openShop(tab){
  const g=hintGoal();const want=g&&(g.t==='build'?g.id:g.t==='deko'?'_deko':null);
  // Reiter nur beim Öffnen automatisch wählen, nicht beim Antippen eines Reiters
  if(tab)shopTab=tab;else if(want==='_deko'||want&&BLD[want]&&BLD[want].deko&&!BLD[want].ev)shopTab='deko';else if(want&&BLD[want]&&BLD[want].ev)shopTab='ev';else if(want)shopTab='geb';
  const list=Object.entries(BLD).filter(([k,b])=>!b.fix&&(!b.ev||b.ev===EVENT)&&(shopTab==='ev'?b.ev:shopTab==='deko'?b.deko&&!b.ev:!b.deko&&!b.ev));
  const tabs=[['geb','Gebäude'],['deko','Deko'],...(EVENT?[['ev','🎄 Advent']]:[])];
  sheet(`<h2>Bauen</h2><p class="sub">Du hast ${KKI} <b>${num(S.kk)}</b>${bonus()?` · Deko-Bonus +${bonus()} %`:''}</p>
  <div class="tabs">${tabs.map(([k,n])=>`<button data-tab="${k}" class="${k===shopTab?'on':''}">${n}</button>`).join('')}</div>
  <div class="grid">${list.map(([k,b])=>{const lock=S.lvl<b.lvl,full=b.max&&owned(k)>=b.max,poor=S.kk<b.cost;
    const info=b.deko?`+${b.bonus} % auf alle Einnahmen`:`${KKI} ${incOf(k)} alle ${fmt(b.t)}${b.bt?`<br>Bauzeit ${fmt(b.bt)}`:''}`;
    return `<button class="card${lock||full||poor?' off':''}${want===k||want==='_deko'&&!lock&&!poor?' pulse':''}" data-b="${k}"><img src="${bURL(k)}" alt=""><b>${esc(b.n)}</b><span class="pr">${KKI}${num(b.cost)}</span><span class="in2">${info}${b.who&&!S.c[b.who]?`<br>Bringt <b>${esc(CHR[b.who].n)}</b> mit`:''}</span>${lock?`<div class="lock">🔒 Level ${b.lvl}</div>`:full?`<div class="lock">✓ Gebaut</div>`:''}</button>`}).join('')}</div>`,el=>{
    el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>openShop(b.dataset.tab));
    el.querySelectorAll('[data-b]').forEach(c=>c.onclick=()=>{const k=c.dataset.b,b=BLD[k];
      if(S.lvl<b.lvl)return toast(`${esc(b.n)} gibt's ab Level ${b.lvl}.`);if(b.max&&owned(k)>=b.max)return toast('Davon hast du schon genug.');
      if(S.kk<b.cost)return toast(`Dir fehlen noch ${num(b.cost-S.kk)} Kronkorken.`);startPlace(k)})});
}
function speedHTML(){return `<div class="btns"><button class="btn" id="spK">⚡ Jetzt fertig: ${KKI}<span id="spC"></span></button><button class="btn s" id="spG">${GKI} Gold einsetzen (<span id="spN"></span>)</button></div><p class="sub" style="margin-top:8px">Goldene Kronkorken machen alles sofort fertig. Es gibt sie beim Level-Aufstieg, für Nachbarn-Besuche und manchmal im Treibgut.</p>`}
function speedBind(left,finish){
  const upd=()=>{const c=$('spC');if(!c)return;c.textContent=num(speedCost(left()));$('spN').textContent=S.gold;$('spG').classList.toggle('off',!S.gold);$('spG').style.opacity=S.gold?1:.5};
  upd();
  $('spK').onclick=()=>{const c=speedCost(left());if(S.kk<c)return toast(`Dir fehlen ${num(c-S.kk)} Kronkorken.`);S.kk-=c;snd('coin');finish()};
  $('spG').onclick=()=>{if(!S.gold)return toast('Du hast gerade keinen goldenen Kronkorken.');S.gold--;snd('lvl');finish()};
  return upd}
function openBuilding(b){
  const B=BLD[b.t];
  const draw=()=>{const tn=now();let st='';
    if(!b.f)st=`<p><b>Wird gebaut</b>, fertig in <b>${clock(b.bd-tn)}</b></p><div class="bar2"><i style="width:${Math.min(100,100-(b.bd-tn)/(B.bt*10))}%"></i></div>`;
    else if(B.deko)st=`<p>Bringt <b>+${B.bonus} %</b> auf alle Einnahmen. Dein Deko-Bonus: <b>+${bonus()} %</b> (höchstens 50 %).</p>`;
    else if(ready(b))st=`<p><b>Fertig!</b> ${KKI} ${incOf(b.t)} warten auf dich.</p>`;
    else{const left=b.ts+B.t*1000-tn;st=`<p>Nächste Einnahme in <b>${clock(left)}</b>: ${KKI} ${incOf(b.t)}</p><div class="bar2"><i style="width:${100-left/(B.t*10)}%"></i></div>`}
    return st};
  const canSell=!B.fix&&!B.who;
  sheet(`<div class="hd"><img src="${bURL(b.t,b.v||0)}" alt=""><div><h2>${esc(B.n)}</h2><p class="sub" style="margin:0">${esc(B.txt)}</p></div></div><div id="bst">${draw()}</div>
  ${!b.f?speedHTML():''}<div class="btns">${b.f&&ready(b)?`<button class="btn g" id="bCol">Einsammeln</button>`:''}${b.f&&!B.fix?`<button class="btn s" id="bMove">↔ Verschieben</button>`:''}${b.t==='haus'?`<button class="btn s" id="bMove">↔ Verschieben</button>`:''}${canSell&&b.f?`<button class="btn s" id="bSell">Abreißen (${KKI} ${Math.floor(B.cost/2)} zurück)</button>`:''}</div>`,el=>{
    let su=null;if(!b.f)su=speedBind(()=>b.bd-now(),()=>{b.bd=now()-1;closeSheet();onBuilt(b);save();hud()});
    SHT=()=>{const e=$('bst');if(e)e.innerHTML=draw();su&&su()};
    $('bCol')&&($('bCol').onclick=()=>{collect(b);closeSheet()});$('bMove')&&($('bMove').onclick=()=>startPlace(b.t,b));
    $('bSell')&&($('bSell').onclick=e=>{const t=e.currentTarget;if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Sicher? Nochmal tippen';t.classList.add('r');return}S.b=S.b.filter(x=>x!==b);S.kk+=Math.floor(B.cost/2);buildOcc();closeSheet();hud();save()})});
}
function openChar(id){
  const C=CHR[id];
  const draw=()=>{const c=S.c[id],tn=now();
    if(c.task){const tk=taskOf(id,c.task);if(tn>=c.end)return `<p><b>${esc(tk[1])}</b> ist erledigt!</p><div class="btns"><button class="btn g" id="cCol">Einsammeln: ${KKI} ${tk[3]} · ${tk[4]} XP</button></div>`;
      return `<p>Gerade bei: <b>${esc(tk[1])}</b><br>Fertig in <b id="cLeft">${clock(c.end-tn)}</b>. Danach gibt es ${KKI} ${tk[3]} und ${tk[4]} XP.</p><div class="bar2"><i id="cBar" style="width:${100-(c.end-tn)/(tk[2]*10)}%"></i></div>`+speedHTML()}
    const g=hintGoal();
    return `<p class="sub">Schick ${id==='papa'?'dich':esc(C.n)} los. Die Zeit läuft echt weiter, auch wenn das Spiel zu ist.</p>`+C.tasks.map(tk=>{const need=tk[5]&&!built(tk[5]);const hl=g&&g.t==='task'&&g.c===id&&g.task===tk[0];
      return `<button class="row${need?' off':''}${hl?' pulse':''}" data-t="${tk[0]}"><div class="tx"><b>${esc(tk[1])}</b><small>${need?`braucht: ${esc(BLD[tk[5]].n)}`:'⏱ '+fmt(tk[2])}</small></div><div class="go">${KKI}${tk[3]}<small style="font-family:Rubik;font-size:12px;color:#58A0B8">&nbsp;+${tk[4]} XP</small></div></button>`}).join('')};
  let su=null,lastKey='';
  sheet(`<div class="hd"><img class="pt" src="${cURL(id)}" alt=""><div><h2>${esc(pname(id))}</h2><p class="sub" style="margin:0">${{papa:'Das bist du. Papa, Bauherr, Windel-Profi.',oma:'Hat schon drei Hochwasser erlebt. Weiß alles.',kalle:'Betreibt das Büdchen. Kennt jeden.',kruemel:'Ein Jahr alt. Chef im Haus.',jule:'Erzieherin in der Kita Rabauken.',mia:'Postet alles. Wirklich alles.',ben:'Läuft mit dem Kinderwagen am Rhein. Jeden Tag.',uwe:'Schwimmpapa. Hat immer eine Trillerpfeife dabei.'}[id]}</p></div></div><div id="cst">${draw()}</div>`,bind);
  function bind(){const e=$('cst');e.querySelectorAll('[data-t]').forEach(r=>r.onclick=()=>{const tk=taskOf(id,r.dataset.t);if(tk[5]&&!built(tk[5]))return toast(`Dafür brauchst du erst: ${esc(BLD[tk[5]].n)}`);
      S.c[id]={task:tk[0],end:now()+tk[2]*1000};CPOS[id]=null;snd('task');hud();save();closeSheet();toast(`${esc(pname(id))}: ${esc(tk[1])} (${fmt(tk[2])})`)});
    $('cCol')&&($('cCol').onclick=()=>{closeSheet();tapC(id)});
    su=$('spK')?speedBind(()=>S.c[id].end-now(),()=>{S.c[id].end=now()-1;closeSheet();tapC(id)}):null}
  lastKey=S.c[id].task?(cDone(id)?'d':'b'):'i';SHT=()=>{const c=S.c[id],k=c.task?(now()>=c.end?'d':'b'):'i';const e=$('cst');if(!e)return;
    if(k!==lastKey){lastKey=k;e.innerHTML=draw();bind();return}
    if(k==='b'){const tk=taskOf(id,c.task);$('cLeft').textContent=clock(c.end-now());$('cBar').style.width=(100-(c.end-now())/(tk[2]*10))+'%';su&&su()}};
}
function openPeople(){
  const ids=Object.keys(S.c);const locked=Object.keys(CHR).filter(id=>!S.c[id]);
  const draw=()=>ids.map(id=>{const c=S.c[id],tn=now();let st,go='';
    if(!c.task){st='Hat nichts zu tun';go='Losschicken ▸'}else if(tn>=c.end){st='Fertig!';go=`<span style="color:#5fa83a">Einsammeln ✓</span>`}else{const tk=taskOf(id,c.task);st=`${tk[1]} · noch ${clock(c.end-tn)}`}
    return `<button class="row" data-c="${id}"><img class="pt" src="${cURL(id)}" alt=""><div class="tx"><b>${esc(pname(id))}</b><small data-s="${id}">${esc(st)}</small></div><div class="go">${go}</div></button>`}).join('')+
    locked.map(id=>{const b=Object.entries(BLD).find(([k,v])=>v.who===id);return `<div class="row off"><img class="pt" src="${cURL(id)}" alt="" style="filter:grayscale(1) brightness(.5)"><div class="tx"><b>???</b><small>Kommt mit: ${esc(b[1].n)} (ab Level ${b[1].lvl})</small></div></div>`}).join('');
  sheet(`<h2>Deine Leute</h2><p class="sub">Wer nichts zu tun hat, hat ein <b style="color:#CD6A2A">!</b> über dem Kopf. Lange Aufgaben bringen mehr, kurze sind gut, solange du spielst.</p><div id="pl">${draw()}</div>`,bind);
  function bind(){$('pl').querySelectorAll('[data-c]').forEach(r=>r.onclick=()=>{const id=r.dataset.c;if(cDone(id)){tapC(id);openPeople()}else openChar(id)})}
  const kind=()=>ids.map(id=>S.c[id].task?(cDone(id)?'d':'b'):'i').join('');let lk=kind();
  SHT=()=>{const e=$('pl');if(!e)return;const k=kind();if(k!==lk){lk=k;e.innerHTML=draw();bind();return}
    ids.forEach(id=>{const c=S.c[id];if(c.task&&!cDone(id)){const el=e.querySelector(`[data-s="${id}"]`);if(el)el.textContent=`${taskOf(id,c.task)[1]} · noch ${clock(c.end-now())}`}})};
}
function openQuests(focus){
  const draw=()=>S.q.a.map(a=>{const q=QBY[a.id];return `<div class="row" style="display:block"><div style="display:flex;gap:10px;align-items:center"><img class="pt" src="${cURL(q.by)}" alt=""><div class="tx"><b>${esc(q.t)}</b><small>von ${esc(pname(q.by))} · Belohnung ${KKI} ${q.rew.kk} · ${q.rew.xp} XP</small></div></div>
   <div style="margin-top:6px">${q.goals.map((g,i)=>{const v=Math.min(g.n,gVal(g,a,i)),ok=v>=g.n;const lv=g.t==='build'&&BLD[g.id].lvl>S.lvl?` <small>ab Level ${BLD[g.id].lvl}</small>`:'';return `<div class="goal${ok?' ok':''}"><i>${ok?'✓':''}</i><span>${esc(g.l)}${lv}</span><em>${g.t==='level'?`Lvl ${S.lvl}`:`${v}/${g.n}`}</em></div>`}).join('')}</div>
   <div class="btns" style="margin-top:6px"><button class="btn s" data-r="${a.id}" style="padding:7px 12px;font-size:13.5px">💬 Nochmal lesen</button></div></div>`}).join('')||'<p>Gerade keine Aufgaben. Fortsetzung folgt!</p>';
  sheet(`<h2>Aufgaben</h2><p class="sub">Erledigte Aufgaben bringen Kronkorken, XP und neue Leute.</p><div id="ql">${draw()}</div>`,el=>{
    el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const q=QBY[b.dataset.r];closeSheet();queue(done=>say(q.by,q.lines,done))});
    if(focus){const r=el.querySelector(`[data-r="${focus}"]`);r&&r.closest('.row').scrollIntoView({block:'nearest'})}});
}
function openChunk(ci){
  const c=expandCost();
  sheet(`<h2>Land freikaufen</h2><p class="sub">Mehr Platz für Häuser, Deko und neue Leute. Auf dem Land liegt noch Treibgut vom Hochwasser.</p>
  <p style="font-size:18px">Kostet ${KKI} <b>${num(c)}</b>. Du hast ${KKI} ${num(S.kk)}.</p>
  <div class="btns"><button class="btn${S.kk<c?' s':' g'}" id="chBuy">${S.kk<c?`Dir fehlen noch ${num(c-S.kk)}`:'Freikaufen'}</button></div>`,()=>{
    $('chBuy').onclick=()=>{if(S.kk<c)return;S.kk-=c;S.un.push(ci);S.bought++;snd('lvl');addXP(Math.round(c/20));closeSheet();
      const cx=ci%4,cy=(ci/4)|0;const [X,Y]=iso(cx*CH+2,cy*CH+2);cam.x=X;cam.y=Y;toast('Neues Land! Räum das Treibgut weg.');emit('expand');hud();save()}});
}

// ===== Nachbarn =====
const b64u=u8=>{let s='';u8.forEach(c=>s+=String.fromCharCode(c));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');const b=atob(s);return Uint8Array.from(b,c=>c.charCodeAt(0))};
async function pack(o){const s=new TextEncoder().encode(JSON.stringify(o));
  if(window.CompressionStream){try{const buf=await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();return 'z'+b64u(new Uint8Array(buf))}catch(e){}}
  return 'j'+b64u(s)}
async function unpack(code){code=code.trim();const k=code[0],u=ub64(code.slice(1));let bytes=u;
  if(k==='z'){bytes=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}
  return JSON.parse(new TextDecoder().decode(bytes))}
const BASE=location.origin+location.pathname;
async function myLink(){const code=await pack({k:S.id,n:S.name,p:S.papa,l:S.lvl,u:S.un,b:S.b.filter(b=>b.f).map(b=>[b.t,b.x,b.y,b.v||0])});return BASE+'#nachbar='+code}
async function openNeighbors(){
  const link=await myLink();
  const fr=Object.entries(S.fr).sort((a,b)=>(b[1].seen||0)-(a[1].seen||0));
  const txt=`Komm mich op d'r Schäl Sick besuchen! Mein Veedel „${S.name}“ ist Level ${S.lvl}. Bei mir kannst du jeden Tag 3 Gebäude anstupsen, das bringt dir Kronkorken. 🏗️🍻\n${link}`;
  sheet(`<h2>Nachbarn</h2><p class="sub">Schick deinen Link in die WhatsApp-Gruppe. Wer ihn öffnet, besucht dein Veedel und kann bei dir jeden Tag 3 Gebäude anstupsen. Du machst es bei den anderen genauso.</p>
  <div class="btns"><a class="btn g" id="nWa" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">💬 In WhatsApp teilen</a><button class="btn s" id="nCp">Link kopieren</button></div>
  <h3 style="margin:18px 0 8px;color:#143446">Deine Nachbarn</h3>
  ${fr.length?fr.map(([k,f])=>{const left=f.day===today()?f.left:3;return `<button class="row" data-f="${k}"><div class="tx"><b>${esc(f.n)}</b><small>${esc(f.p||'')} · Level ${f.l} · heute noch ${left}× anstupsen</small></div><div class="go">Besuchen ▸</div></button>`}).join(''):'<p class="sub">Noch keine. Sobald du den Link eines anderen Papas öffnest, steht er hier.</p>'}
  <label for="nIn">Link von einem anderen Papa einfügen</label><input type="text" id="nIn" placeholder="https://schaelsickdads.github.io/papa-baut-op/#nachbar=…"><div class="btns"><button class="btn s" id="nGo">Besuchen</button></div>`,()=>{
    const shared=()=>{emit('share');hud();save()};
    $('nWa').onclick=shared;
    $('nCp').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Kopiert! Jetzt in die Gruppe einfügen.')}catch(e){$('nIn').value=link;$('nIn').select();toast('Kopieren ging nicht automatisch. Der Link steht jetzt im Feld unten.')}shared()};
    document.querySelectorAll('[data-f]').forEach(r=>r.onclick=()=>visit(S.fr[r.dataset.f].code));
    $('nGo').onclick=()=>{const v=$('nIn').value,m=v.match(/nachbar=([^\s&]+)/);if(!m)return toast('Das ist kein Nachbarn-Link.');visit(m[1])}});
}
async function visit(code){
  let d;try{d=await unpack(code)}catch(e){toast('Der Link ist kaputt. Lass ihn dir nochmal schicken.');return}
  if(!d||!d.b||!d.u){toast('Der Link ist kaputt.');return}
  if(d.k===S.id){toast('Das ist dein eigenes Veedel 😄');return}
  closeSheet();
  const f=S.fr[d.k]=Object.assign(S.fr[d.k]||{},{n:d.n,p:d.p,l:d.l,code,seen:now()});if(f.day!==today()){f.day=today();f.left=3;f.tapped=[]}
  const w={un:d.u,b:d.b.map((x,i)=>({i,t:x[0],x:x[1],y:x[2],v:x[3],f:1,ts:0})),deb:{}};
  VIS={w,key:d.k,get left(){return f.left},get tapped(){return f.tapped}};
  buildOcc(w);const h=w.b.find(b=>b.t==='haus')||w.b[0];if(h){const [X,Y]=bAnchor(h);cam.x=X;cam.y=Y-30}
  $('hud').hidden=true;$('qbar').hidden=true;$('bar').hidden=true;$('visit').hidden=false;visitUI();save();
}
function visitUI(){const f=S.fr[VIS.key];$('vTitle').textContent=`Zu Besuch: ${f.n}`;$('vSub').textContent=f.left>0?`${f.p?f.p+' · ':''}Level ${f.l} · Tipp auf ${f.left} Gebäude mit Kronkorken`:`Heute alles angestupst. Morgen wieder!`}
function visitTap(b){const f=S.fr[VIS.key],B=BLD[b.t];if(B.deko)return;
  if(f.left<=0){toast('Für heute hast du hier genug geholfen. Morgen wieder!');return}
  if(f.tapped.includes(b.i)){toast('Hier warst du heute schon.');return}
  const first=f.left===3;f.left--;f.tapped.push(b.i);const n=Math.max(5,Math.round(B.inc*.15));const [X,base,s]=bAnchor(b);b.pop=now();
  S.kk+=n;S.xp+=2;float(X,base-s*50,'+'+n,'#EFA33A',true);snd('coin');
  if(first)emit('visit');visitUI();save();
  if(f.left===0){S.gold++;save();setTimeout(()=>toast(`Danke fürs Helfen! Dafür gibt's ${GKI} 1 goldenen Kronkorken.`,3400),400)}}
$('vBack').onclick=()=>{VIS=null;$('visit').hidden=true;$('hud').hidden=false;$('qbar').hidden=false;$('bar').hidden=false;buildOcc();centerHome();
  let lvl=false;while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;const L=S.lvl,bon=25*L;S.kk+=bon;S.gold++;queue(done=>levelUp(L,bon,done))}hud();save()};

// ===== Menü =====
function openMenu(){
  sheet(`<h2>Menü</h2>
  <label for="mName">Name deines Veedels</label><input type="text" id="mName" maxlength="24" value="${esc(S.name)}">
  <label for="mPapa">Dein Name im Spiel</label><input type="text" id="mPapa" maxlength="16" value="${esc(S.papa)}">
  <div class="btns"><button class="btn s" id="mSave">Namen speichern</button><button class="btn s" id="mSnd">${S.snd?'🔊 Ton aus':'🔇 Ton an'}</button></div>
  <h3 style="margin:18px 0 4px;color:#143446">Spielstand sichern</h3><p class="sub">Der Spielstand liegt nur auf diesem Handy. Mit dem Sicherungscode nimmst du ihn auf ein neues Handy mit.</p>
  <div class="btns"><button class="btn s" id="mExp">Sicherungscode erstellen</button><button class="btn s" id="mImp">Code laden</button></div><div id="mBox"></div>
  <p class="sub" style="margin-top:18px">Erledigt: ${S.stat.clear}× Treibgut, ${S.stat.col}× eingesammelt, ${S.stat.task} Aufgaben.</p>
  <div class="btns"><a class="btn n" href="../">Zur Startseite der Schälsick Dads</a><button class="btn r" id="mNew">Neu anfangen</button></div>`,()=>{
    $('mSave').onclick=()=>{const n=$('mName').value.trim(),p=$('mPapa').value.trim();if(n)S.name=n;if(p)S.papa=p;hud();save();toast('Gespeichert.')};
    $('mSnd').onclick=()=>{S.snd=S.snd?0:1;save();openMenu()};
    $('mExp').onclick=async()=>{const c=await pack(S);$('mBox').innerHTML=`<label>Dein Sicherungscode</label><textarea readonly id="mCode">${c}</textarea><div class="btns"><button class="btn s" id="mCp">Kopieren</button></div>`;
      $('mCp').onclick=async()=>{try{await navigator.clipboard.writeText(c);toast('Kopiert. Schick ihn dir selbst, z. B. per WhatsApp.')}catch(e){$('mCode').select()}}};
    $('mImp').onclick=()=>{$('mBox').innerHTML=`<label for="mIn">Sicherungscode einfügen</label><textarea id="mIn"></textarea><div class="btns"><button class="btn" id="mLoad">Laden (ersetzt diesen Spielstand)</button></div>`;
      $('mLoad').onclick=async()=>{try{const s=await unpack($('mIn').value);if(!s||s.v!==1||!s.b)throw 0;localStorage.setItem(KEY,JSON.stringify(s));location.reload()}catch(e){toast('Der Code passt nicht.')}}};
    $('mNew').onclick=e=>{const t=e.currentTarget;if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Wirklich alles löschen? Nochmal tippen';return}localStorage.removeItem(KEY);S=null;location.reload()}});
}
function kaffee(){const kl=S.kf+KAFFEE-now();
  if(kl>0)return toast(`Die nächste Kaffeepause gibt's in ${clock(kl)}.`);
  const run=Object.values(S.c).filter(c=>c.task&&now()<c.end),bau=S.b.filter(b=>!b.f);
  if(!run.length&&!bau.length)return toast('Gerade läuft nichts. Schick erst jemanden los, dann lohnt sich der Kaffee.');
  run.forEach(c=>c.end-=KSKIP);bau.forEach(b=>{b.bd-=KSKIP;b.ts-=KSKIP});S.kf=now();snd('lvl');
  toast(`☕ Kaffeepause! ${run.length?run.length+(run.length>1?' Aufgaben':' Aufgabe'):''}${run.length&&bau.length?' und ':''}${bau.length?bau.length+(bau.length>1?' Baustellen':' Baustelle'):''} 15 Minuten weiter.`,3400);hud();save()}
$('bKaffee').onclick=kaffee;
$('bBau').onclick=()=>openShop();$('bLeute').onclick=openPeople;$('bNach').onclick=openNeighbors;$('bMenu').onclick=openMenu;

// ===== Ablauf =====
function centerHome(){const h=S.b.find(b=>b.t==='haus');const [X,Y]=bAnchor(h);cam.x=X+20;cam.y=Y-20;cam.z=VW<500?1:1.2}
let lastT=now();
function loop(){const t=now(),dt=Math.min(100,t-lastT);lastT=t;if(S){wander(dt);render()}requestAnimationFrame(loop)}
setInterval(()=>{if(!S||VIS)return;let ch=false;for(const b of S.b)if(!b.f&&now()>=b.bd){onBuilt(b);ch=true}if(ch)save();SHT&&!$('sheet').hidden&&SHT();hud()},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
addEventListener('pagehide',save);

function begin(){
  buildOcc();centerHome();$('hud').hidden=false;$('qbar').hidden=false;$('bar').hidden=false;hud();
  if(!S.q.a.length&&!S.q.d.length){qActivate(QUESTS[0].id)}else qCheck();
  if(PENDING){const c=PENDING;PENDING=null;queue(done=>{visit(c);done()})}
}
let PENDING=null;
(function init(){
  const m=location.hash.match(/nachbar=([^&]+)/);if(m){PENDING=m[1];history.replaceState(null,'',location.pathname)}
  S=load();
  if(S){if(S.gold==null)S.gold=2;if(S.kf==null)S.kf=0;for(const k in S.deb){const i=+k;if(isRoad(i%N,(i/N)|0))delete S.deb[k]}
    // Willkommen zurück
    const away=now()-(S.last||now());
    let fin=0;for(const b of S.b)if(!b.f&&now()>=b.bd)fin++;
    const rb=S.b.filter(b=>b.f&&ready(b)).length,rc=Object.keys(S.c).filter(cDone).length;
    begin();
    if(away>60000&&(rb||rc||fin))setTimeout(()=>toast(`Willkommen zurück! ${[rb&&`${rb} Gebäude`,rc&&`${rc} ${rc>1?'Leute sind':'Person ist'} fertig`,fin&&`${fin} Neubau fertig`].filter(Boolean).join(', ')}.`,4000),600);
  }else{
    $('start').hidden=false;if(PENDING){$('sNote').hidden=false;$('sNote').textContent='Ein Papa hat dich zu sich eingeladen! Leg erst kurz dein eigenes Veedel an, dann geht es direkt zu ihm.'}
    $('sGo').onclick=()=>{const n=$('sName').value.trim()||'Mein Veedel',p=$('sPapa').value.trim()||'Papa';S=fresh(n,p);save();$('start').hidden=true;begin()};
  }
  loop();
})();

// Grafiken für „Papa baut op“ (alle als SVG-Text, werden im Spiel zu Bildern)
const KK_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10 .8l1.5 1.1 1.8-.4.8 1.7 1.8.7-.2 1.8 1.2 1.4-.9 1.6.5 1.8-1.7.8-.5 1.8-1.8-.1-1.3 1.3-1.6-.9-1.6.9-1.3-1.3-1.8.1-.5-1.8-1.7-.8.5-1.8-.9-1.6 1.2-1.4-.2-1.8 1.8-.7.8-1.7 1.8.4z" fill="#EFA33A" stroke="#12121a" stroke-width=".9" stroke-linejoin="round"/><circle cx="10" cy="10" r="5" fill="#f7c65a" stroke="#cd6a2a" stroke-width=".8"/><path d="M7.6 8.4a3.2 3.2 0 0 1 3.4-1.8" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>`;

// Figuren im Stil „Holzfigur“: bemalte Holzpüppchen
// pose: '' | 'blink' | 'w1' | 'w2' (Laufen: wackeln) | 'wave' (freut sich)
function hairOn(d,cx,cy,r,st=''){ // Haare passend zu Kopf (Mittelpunkt, Radius)
  const hc=d.hc,t=(x,y)=>`${(cx+(x-10)*r/6.2).toFixed(2)} ${(cy+(y-9)*r/6.2).toFixed(2)}`,P=(path)=>path.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g,(m,a,b)=>t(+a,+b));
  switch(d.hair){
    case 'short':return `<path d="M${t(3.8,9)}Q${t(3.6,2.4)} ${t(10,2.5)}Q${t(16.4,2.4)} ${t(16.2,9)}Q${t(13,5.6)} ${t(10,6.4)}Q${t(7,5.6)} ${t(3.8,9)}z" fill="${hc}"${st}/>`;
    case 'bun':return `<circle cx="${cx}" cy="${cy-r*1.05}" r="${r*.33}" fill="${hc}"${st}/><path d="M${t(3.8,8.6)}Q${t(4,2.6)} ${t(10,2.6)}Q${t(16,2.6)} ${t(16.2,8.6)}Q${t(10,5)} ${t(3.8,8.6)}z" fill="${hc}"${st}/>`;
    case 'long':case 'pony':case 'braids':return `<path d="M${t(3.8,9)}Q${t(3.8,2.4)} ${t(10,2.5)}Q${t(16.2,2.4)} ${t(16.2,8.4)}Q${t(11,7.6)} ${t(9,5.4)}Q${t(7.4,8)} ${t(3.8,9)}z" fill="${hc}"${st}/>`;
    case 'tuft':return `<path d="M${t(9.4,3.1)}Q${t(9.4,0.6)} ${t(11.4,1.4)}" stroke="${hc}" stroke-width="${r*.18}" fill="none" stroke-linecap="round"/>`;
    case 'cap':return `<path d="M${t(3.8,7.4)}Q${t(4,2.2)} ${t(10,2.3)}Q${t(16,2.2)} ${t(16.2,7.4)}z" fill="${hc}"${st}/><path d="M${t(14,6.8)}L${t(18,6.8)}L${t(18,8)}L${t(14,8)}z" fill="${hc}"${st}/>`;
    case 'flatcap':return `<path d="M${t(3.4,7.4)}Q${t(4,2)} ${t(10.4,2.3)}Q${t(16.6,2.4)} ${t(16.8,6.6)}L${t(17.4,7.8)}Q${t(10,9)} ${t(3.2,7.8)}z" fill="${hc}"${st}/>`;
    case 'bald':return `<path d="M${t(4.1,10)}Q${t(3.9,8)} ${t(4.9,7.2)}M${t(15.9,10)}Q${t(16.1,8)} ${t(15.1,7.2)}" stroke="${hc}" stroke-width="${r*.22}" fill="none" stroke-linecap="round"/>`;
  }return ''}
function backHair(d,cx,cy,r){const hc=d.hc;
  if(d.hair==='long')return `<rect x="${cx-r}" y="${cy-r*.2}" width="${r*2}" height="${r*1.2}" rx="${r*.4}" fill="${hc}"/>`;
  if(d.hair==='pony')return `<ellipse cx="${cx+r*.95}" cy="${cy-r*.1}" rx="${r*.3}" ry="${r*.55}" fill="${hc}"/>`;
  if(d.hair==='braids')return `<rect x="${cx-r*1.08}" y="${cy}" width="${r*.3}" height="${r*1.1}" rx="${r*.15}" fill="${hc}"/><rect x="${cx+r*.78}" y="${cy}" width="${r*.3}" height="${r*1.1}" rx="${r*.15}" fill="${hc}"/>`;
  return ''}
function face(d,cx,cy,r,o={}){ // Gesicht für alle Stile
  const ex=r*.34,ey=cy+r*.08,er=o.eye||r*.13;let s='';
  if(d.beard)s+=`<path d="M${cx-r*.95} ${cy+r*.15}Q${cx-r*.9} ${cy+r*1.05} ${cx} ${cy+r*1.02}Q${cx+r*.9} ${cy+r*1.05} ${cx+r*.95} ${cy+r*.15}Q${cx+r*.5} ${cy+r*.55} ${cx} ${cy+r*.5}Q${cx-r*.5} ${cy+r*.55} ${cx-r*.95} ${cy+r*.15}z" fill="${d.beard}"/>`;
  s+=`<circle cx="${cx-r*.55}" cy="${cy+r*.38}" r="${r*.17}" fill="#ff8f8f77"/><circle cx="${cx+r*.55}" cy="${cy+r*.38}" r="${r*.17}" fill="#ff8f8f77"/>`;
  if(o.blink)s+=`<path d="M${cx-ex-r*.13} ${ey}q${r*.13} ${r*.12} ${r*.26} 0M${cx+ex-r*.13} ${ey}q${r*.13} ${r*.12} ${r*.26} 0" stroke="#2a1d18" stroke-width="${r*.07}" fill="none" stroke-linecap="round"/>`;
  else if(o.anime){s+=`<ellipse cx="${cx-ex}" cy="${ey}" rx="${r*.2}" ry="${r*.27}" fill="#2a1d18"/><ellipse cx="${cx+ex}" cy="${ey}" rx="${r*.2}" ry="${r*.27}" fill="#2a1d18"/>`+
    `<ellipse cx="${cx-ex}" cy="${ey+r*.12}" rx="${r*.14}" ry="${r*.1}" fill="${o.iris||'#6b4a2f'}"/><ellipse cx="${cx+ex}" cy="${ey+r*.12}" rx="${r*.14}" ry="${r*.1}" fill="${o.iris||'#6b4a2f'}"/>`+
    `<circle cx="${cx-ex+r*.07}" cy="${ey-r*.1}" r="${r*.08}" fill="#fff"/><circle cx="${cx+ex+r*.07}" cy="${ey-r*.1}" r="${r*.08}" fill="#fff"/><circle cx="${cx-ex-r*.07}" cy="${ey+r*.08}" r="${r*.04}" fill="#fff"/><circle cx="${cx+ex-r*.07}" cy="${ey+r*.08}" r="${r*.04}" fill="#fff"/>`}
  else s+=`<circle cx="${cx-ex}" cy="${ey}" r="${er}" fill="#2a1d18"/><circle cx="${cx+ex}" cy="${ey}" r="${er}" fill="#2a1d18"/><circle cx="${cx-ex+er*.35}" cy="${ey-er*.35}" r="${er*.35}" fill="#fff"/><circle cx="${cx+ex+er*.35}" cy="${ey-er*.35}" r="${er*.35}" fill="#fff"/>`;
  if(d.moustache)s+=`<path d="M${cx-r*.36} ${cy+r*.5}Q${cx-r*.18} ${cy+r*.34} ${cx} ${cy+r*.5}Q${cx+r*.18} ${cy+r*.34} ${cx+r*.36} ${cy+r*.5}Q${cx} ${cy+r*.66} ${cx-r*.36} ${cy+r*.5}z" fill="${d.moustache}"/>`;
  s+=o.happy?`<path d="M${cx-r*.22} ${cy+r*.56}Q${cx} ${cy+r*.92} ${cx+r*.22} ${cy+r*.56}z" fill="#8a3a30"/>`:`<path d="M${cx-r*.17} ${cy+r*.58}Q${cx} ${cy+r*.78} ${cx+r*.17} ${cy+r*.58}" stroke="#8a3a30" stroke-width="${r*.08}" fill="none" stroke-linecap="round"/>`;
  if(d.glasses)s+=`<circle cx="${cx-ex}" cy="${ey}" r="${r*.28}" fill="none" stroke="#4a3a32" stroke-width="${r*.06}"/><circle cx="${cx+ex}" cy="${ey}" r="${r*.28}" fill="none" stroke="#4a3a32" stroke-width="${r*.06}"/>`;
  return s}
const kidWrap=(d,s)=>d.kid?`<g transform="translate(10 28.4) scale(.72) translate(-10 -28.4)">${s}</g>`:s;

function charSvg(d,crop,pose=''){
  let s=`<ellipse cx="10" cy="28.4" rx="5.4" ry="1.2" fill="#00000022"/>`;
  let b=backHair(d,10,8.2,5.2);
  b+=`<path d="M5 28q-.4-9 3-14h4q3.4 5 3 14z" fill="${d.shirt}"/>`;
  b+=`<path d="M5 28q-.2-3.4.6-6h8.8q.8 2.6.6 6z" fill="${d.pants}"/>`;
  if(d.belly)b+=`<ellipse cx="10" cy="20.6" rx="5.2" ry="3.6" fill="${d.shirt}"/>`;
  if(d.overall)b+=`<path d="M6.6 17.4h6.8l1 10.4H5.6z" fill="${d.overall}"/><circle cx="7.6" cy="18.4" r=".5" fill="#f3d36b"/><circle cx="12.4" cy="18.4" r=".5" fill="#f3d36b"/>`;
  if(d.apron)b+=`<path d="M7.2 16.6h5.6l.8 7H6.4z" fill="#fff"/><circle cx="10" cy="19.4" r=".7" fill="#f3d36b"/>`;
  if(d.stripe)b+=`<path d="M5.6 19h8.8" stroke="${d.stripe}" stroke-width="1"/>`;
  if(d.satchel)b+=`<rect x="7" y="17.6" width="6" height="4" rx="1" fill="${d.satchel}"/><path d="M7 19h6" stroke="#00000033" stroke-width=".4"/>`;
  if(d.harness)b+=`<path d="M6.4 20.4h7.2" stroke="${d.harness}" stroke-width="1"/><circle cx="10" cy="20.4" r=".7" fill="#ccc"/>`;
  if(d.whistle)b+=`<path d="M8.2 14.6l1.8 2.6 1.8-2.6" stroke="#EFA33A" stroke-width=".5" fill="none"/><rect x="9.3" y="17" width="1.5" height="1" rx=".3" fill="#d8d8d8"/>`;
  if(d.cup)b+=`<rect x="13.4" y="18.6" width="2.4" height="2.8" rx=".5" fill="#fff"/><rect x="13.4" y="19.1" width="2.4" height=".8" fill="#58A0B8"/>`;
  if(d.tool)b+=`<path d="M13.6 23.4l1.8-2.2" stroke="#8a8f96" stroke-width=".9" stroke-linecap="round"/><rect x="14.6" y="20" width="2.2" height="1.3" rx=".3" fill="#C82630" transform="rotate(-40 15.7 20.6)"/>`;
  b+=`<path d="M13 14.4q2.6 5 2 13.6h-1.6q.4-8-2-13.6z" fill="#ffffff30"/><path d="M5 28h10" stroke="#00000022" stroke-width=".6"/>`;
  b+=`<path d="M12 14q3.4 4.6 3 14h-3.6q1.6-7-1.4-14z" fill="#2a1a3020"/><path d="M5 28q-.4-9 3-14h4q3.4 5 3 14z" fill="none" stroke="#33231f" stroke-width=".55" stroke-linejoin="round"/>`;
  b+=`<circle cx="10" cy="8.4" r="5.4" fill="${d.skin}" stroke="#33231f" stroke-width=".55"/><path d="M12.6 3.7a5.4 5.4 0 0 1-1.4 9.9q3.6-4.6 1.4-9.9z" fill="#7a2a1a1c"/><circle cx="8" cy="6.4" r="1.6" fill="#ffffff55"/>`;
  b+=face(d,10,8.6,5.2,{eye:.55,blink:pose==='blink',happy:pose==='wave'});
  b+=hairOn(d,10,8.2,5.6,' stroke="#33231f" stroke-width=".45" stroke-linejoin="round"');
  const tilt=pose==='w1'?-7:pose==='w2'?7:pose==='wave'?-5:0;
  if(tilt)b=`<g transform="rotate(${tilt} 10 28)">${b}</g>`;
  s+=b;
  s=kidWrap(d,s);
  const vb=crop?(d.kid?'5.4 9.4 9.2 9.2':'3.6 2 12.8 12.8'):'-3 -3 26 33';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`;
}

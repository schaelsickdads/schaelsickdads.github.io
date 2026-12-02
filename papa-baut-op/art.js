// Grafiken für „Papa baut op“ (alle als SVG-Text, werden im Spiel zu Bildern)
const O='stroke="#12121a" stroke-width=".55" stroke-linejoin="round"';
const O2='stroke="#12121a" stroke-width=".8" stroke-linejoin="round"';
const SH1='<ellipse cx="10" cy="18.4" rx="8.4" ry="1.5" fill="#0003"/>';
const SH2='<ellipse cx="20" cy="37" rx="17.5" ry="2.8" fill="#0003"/>';
const win=(x,y,w=2.6,h=2.6,c='#a8d8e8')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${O}/>`;
const HOUSE_COLS=[['#e9c46a','#a8202a'],['#f3ede2','#C82630'],['#9fc7d6','#143446'],['#f2b8a2','#7a3a2a'],['#cfe0b4','#2f6b4a']];

const ART={
haus:SH2+`<rect x="5" y="15" width="30" height="22" fill="#f3ede2" ${O2}/><path d="M2.5 16L20 3.5 37.5 16z" fill="#C82630" ${O2}/><rect x="27" y="5" width="4" height="7" fill="#8a3f28" ${O}/>
<rect x="16" y="8.5" width="8" height="5.5" fill="#f3ede2" ${O}/>`+win(18,9.8,4,3)+win(8,19,6,5)+win(26,19,6,5)+`<rect x="7.5" y="24" width="7" height="1.6" fill="#5fa83a" ${O}/><rect x="25.5" y="24" width="7" height="1.6" fill="#5fa83a" ${O}/>
<circle cx="9" cy="23.8" r=".9" fill="#C82630"/><circle cx="12" cy="23.8" r=".9" fill="#EFA33A"/><circle cx="28" cy="23.8" r=".9" fill="#EFA33A"/><circle cx="31" cy="23.8" r=".9" fill="#C82630"/>
<rect x="17" y="25" width="6" height="12" fill="#143446" ${O}/><circle cx="21.6" cy="31" r=".6" fill="#EFA33A"/><rect x="15.5" y="20.5" width="9" height="3" rx=".6" fill="#EFA33A" ${O}/><text x="20" y="22.8" font-size="2.4" text-anchor="middle" font-family="sans-serif" font-weight="900" fill="#143446">PAPA</text>
<path d="M30 33h5l-1 3h-4z" fill="#58A0B8" ${O}/><path d="M30 33a3 3 0 0 1 3-3" stroke="#12121a" stroke-width=".7" fill="none"/><circle cx="31" cy="36.4" r=".8" fill="#12121a"/><circle cx="34" cy="36.4" r=".8" fill="#12121a"/>`,
buedchen:SH1+`<rect x="3" y="8.5" width="14" height="9.8" fill="#f2efe8" ${O}/><path d="M2 8.5h16l-1.2 3H3.2z" fill="#C82630" ${O}/><path d="M5.4 8.5l-.3 3M8.2 8.5v3M11.8 8.5v3M14.6 8.5l.3 3" stroke="#fff" stroke-width=".9"/>`+win(4.4,12.4,7,4)+`<path d="M5 15.2h6" stroke="#EFA33A" stroke-width=".9"/><rect x="12.6" y="12.4" width="3.2" height="5.9" fill="#7a4a24" ${O}/>
<rect x="3.6" y="4.4" width="12.8" height="3.6" rx=".7" fill="#143446" ${O}/><text x="10" y="7.1" font-size="2.5" text-anchor="middle" font-family="sans-serif" font-weight="900" fill="#EFA33A">BÜDCHEN</text>`,
spiel:`<ellipse cx="10" cy="17" rx="9" ry="2.6" fill="#e8d9a8" ${O}/><path d="M2.5 17L8 8.5h2.6" stroke="#C82630" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M8.6 8.5v8.4M10.6 8.5v8.4" stroke="#555" stroke-width=".7"/><path d="M8.6 10.5h2M8.6 12.5h2M8.6 14.5h2" stroke="#555" stroke-width=".5"/>
<path d="M12.5 17V6.5h5V17" stroke="#6b4423" stroke-width="1" fill="none"/><path d="M12 6.5h6" stroke="#6b4423" stroke-width="1.2"/><path d="M14 6.5v6.5M16 6.5v6.5" stroke="#333" stroke-width=".35"/><rect x="13.5" y="12.8" width="3" height=".9" fill="#EFA33A" ${O}/><circle cx="5" cy="16.4" r="1" fill="#58A0B8" ${O}/>`,
baeck:SH1+`<rect x="3" y="7" width="14" height="11.3" fill="#f6e3bd" ${O}/><path d="M2.2 7.4L10 2.6l7.8 4.8z" fill="#8a3f28" ${O}/>`+win(4.3,10.5,4.5,3.4)+`<rect x="11" y="11" width="4" height="7.3" fill="#7a4a24" ${O}/><path d="M4.3 15h4.5" stroke="#f3d36b" stroke-width="1.4"/>
<path d="M10 3.6l-.1 2" stroke="#555" stroke-width=".4"/><path d="M8 7.5c-2.2-2.4 1-4 2-1.6 1-2.4 4.2-.8 2 1.6-1 .9-3 .9-4 0z" fill="#c98a3c" ${O}/>`,
kita:SH2+`<rect x="4" y="15" width="32" height="22" fill="#f6c945" ${O2}/><path d="M2 15.8L20 5l18 10.8z" fill="#e6563a" ${O2}/><circle cx="20" cy="11.5" r="3" fill="#ffe27a" ${O}/>`+win(7,19,6,5)+win(27,19,6,5)+win(7,28,6,5)+`<rect x="16.5" y="25" width="7" height="12" fill="#4f93ad" ${O}/><path d="M16 20.5h8" stroke="#C82630" stroke-width="2.4"/>
<text x="20" y="21.5" font-size="2.3" text-anchor="middle" font-family="sans-serif" font-weight="900" fill="#fff">KITA</text><rect x="26" y="28" width="7" height="5" fill="#8fbf5f" ${O}/><circle cx="29.5" cy="30.5" r="1.4" fill="#C82630"/>
<path d="M1 37h38" stroke="#7a5a3a" stroke-width=".7"/>`+[2,5,8,11,29,32,35,38].map(x=>`<path d="M${x} 37v-3.2" stroke="#7a5a3a" stroke-width=".9"/>`).join(''),
cafe:SH1+`<rect x="3" y="7.5" width="14" height="10.8" fill="#f6d6c8" ${O}/><path d="M2.4 7.5h15.2l-1 2.8H3.4z" fill="#58A0B8" ${O}/><path d="M5 7.5v2.8M8.2 7.5v2.8M11.6 7.5v2.8M14.8 7.5v2.8" stroke="#fff" stroke-width=".9"/>`+win(4.4,11.5,5.6,4)+`<rect x="11.4" y="11.6" width="4" height="6.7" fill="#7a4a24" ${O}/>
<path d="M7 2.4h5v2.7a2.5 2.5 0 0 1-5 0z" fill="#fff" ${O}/><path d="M12 3.2h.9a1 1 0 0 1 0 2H12" stroke="#12121a" stroke-width=".5" fill="none"/><path d="M8.6 1.5q.6-.7 0-1.4M10.4 1.5q.6-.7 0-1.4" stroke="#999" stroke-width=".35" fill="none"/>`,
altbau:SH1+`<rect x="4" y="2.5" width="12" height="15.8" fill="$W" ${O}/><path d="M3.4 3h13.2v-1.4H3.4z" fill="$R" ${O}/>`+[4.5,8.5,12.5].map(y=>[5.3,8.7,12.1].map(x=>win(x,y,2.6,2.8)).join('')).join('')+`<rect x="8.6" y="15.2" width="2.8" height="3.1" fill="#6b4a2f" ${O}/><path d="M4 7.9h12M4 11.9h12" stroke="#12121a" stroke-width=".3" opacity=".5"/>`,
wohn:SH1+`<rect x="5" y="7" width="10" height="11.3" fill="$W" ${O}/><path d="M4.2 7.4L10 2.4l5.8 5z" fill="$R" ${O}/>`+win(6.2,9,2.6,2.6)+win(11.2,9,2.6,2.6)+win(6.2,13,2.6,2.6)+`<rect x="11" y="13.4" width="2.8" height="4.9" fill="#6b4a2f" ${O}/><rect x="9" y="3.8" width="2" height="2" fill="#a8d8e8" ${O}/>`,
brau:SH2+`<rect x="4" y="13" width="32" height="24" fill="#f4efe4" ${O2}/><path d="M4 13h32M4 21h32M4 29h32M12 13v24M28 13v24M4 13l8 8M28 21l8-8M12 29l-8 8M28 29l8 8" stroke="#4a2f1e" stroke-width="1"/><path d="M2 13.6L20 3l18 10.6z" fill="#a8202a" ${O2}/>
<rect x="16" y="26" width="8" height="11" fill="#4a2f1e" ${O}/><path d="M16 26a4 4 0 0 1 8 0" fill="#4a2f1e" ${O}/>`+win(14,15,4,4,'#ffd27a')+win(22,15,4,4,'#ffd27a')+`<ellipse cx="33" cy="33" rx="3.4" ry="4" fill="#a0612f" ${O}/><path d="M29.8 31h6.4M29.8 35h6.4" stroke="#555" stroke-width=".8"/>
<rect x="3" y="24" width="3.4" height="6" rx=".5" fill="#f5c542" ${O}/><rect x="3" y="24" width="3.4" height="1.6" fill="#fff" ${O}/>`,
treff:SH2+`<rect x="4" y="14" width="32" height="23" fill="#1f5e5b" ${O2}/><rect x="3" y="12.5" width="34" height="3" fill="#C82630" ${O2}/>`+win(8,19,7,5,'#ffd27a')+win(25,19,7,5,'#ffd27a')+`<rect x="17" y="24" width="6" height="13" fill="#f3ede2" ${O}/>
<g transform="rotate(-16 14 8)"><path d="M12.6 12V7.4l-.8-1.4V3h2.4v3l-.8 1.4V12z" fill="#6b3e1f" ${O}/><rect x="12" y="2.4" width="2.4" height="1" fill="#EFA33A"/></g><g transform="rotate(16 26 8)"><path d="M24.6 12V7.4l-.8-1.4V3h2.4v3l-.8 1.4V12z" fill="#6b3e1f" ${O}/><rect x="24" y="2.4" width="2.4" height="1" fill="#EFA33A"/></g>
<path d="M18.4 4.6l1.6-1.6 1.6 1.6M17 6.4h6" stroke="#EFA33A" stroke-width=".8" fill="none"/><text x="20" y="31" font-size="2.2" text-anchor="middle" font-family="sans-serif" font-weight="900" fill="#12121a">DADS</text>`,
kvb:`<rect x="1" y="14.4" width="18" height="3.6" fill="#b9b2a2" ${O}/><path d="M0 18.4h20" stroke="#3d4c58" stroke-width="1"/><rect x="2.5" y="6" width="15" height="8.6" rx="2" fill="#C82630" ${O}/>`+win(4,7.6,3,3)+win(8.5,7.6,3,3)+win(13,7.6,3,3)+`<rect x="2.5" y="11.6" width="15" height="1" fill="#fff"/><path d="M10 6V3M7 3h6" stroke="#333" stroke-width=".6"/><circle cx="5" cy="15" r=".9" fill="#333"/><circle cx="15" cy="15" r=".9" fill="#333"/>`,
baumarkt:SH2+`<rect x="2" y="13" width="36" height="24" fill="#EFA33A" ${O2}/><rect x="2" y="10" width="36" height="4" fill="#cd6a2a" ${O2}/><rect x="8" y="22" width="24" height="15" fill="#a8d8e8" ${O}/><path d="M14 22v15M20 22v15M26 22v15" stroke="#12121a" stroke-width=".4"/>
<rect x="8" y="15" width="24" height="5" rx="1" fill="#fff" ${O}/><text x="20" y="18.9" font-size="3.2" text-anchor="middle" font-family="sans-serif" font-weight="900" fill="#cd6a2a">BAUMARKT</text>
<g transform="rotate(-30 33 6)"><rect x="32.4" y="2" width="1.6" height="9" fill="#a0612f" ${O}/><rect x="30" y="1" width="6.4" height="2.8" rx=".5" fill="#555" ${O}/></g>`,
bad:`<rect x="1" y="9" width="38" height="29" rx="3" fill="#5fae45" ${O2}/><rect x="5" y="14" width="25" height="19" rx="2" fill="#4fb3e8" stroke="#fff" stroke-width="1.3"/><path d="M5 20.5h25M5 27h25" stroke="#fff" stroke-width=".6" stroke-dasharray="1.2 1"/>
<path d="M7 24q3-1.5 6 0t6 0" stroke="#d7f1ff" stroke-width=".7" fill="none"/><path d="M33 5v13q0 8-7 11" stroke="#C82630" stroke-width="2.4" fill="none"/><path d="M31 5h4M31 8h4M31 11h4" stroke="#555" stroke-width=".6"/>
<circle cx="9" cy="35" r="2.2" fill="#f6c945" ${O}/><circle cx="16" cy="35.4" r="2.2" fill="#C82630" ${O}/><circle cx="23" cy="35" r="2.2" fill="#4f93ad" ${O}/><circle cx="13" cy="18" r="1.4" fill="#EFA33A" ${O}/>`,
gluehwein:SH1+`<rect x="3" y="8.5" width="14" height="9.8" fill="#a0612f" ${O}/><path d="M3 11h14M3 13.6h14M3 16.2h14" stroke="#7a4a24" stroke-width=".5"/><path d="M1.8 9L10 3.2 18.2 9z" fill="#C82630" ${O}/><path d="M3.4 8L10 3.4 16.6 8" stroke="#fff" stroke-width="1.1" fill="none"/>
<rect x="4" y="10.4" width="12" height="2.6" fill="#ffd27a" ${O}/><path d="M3.6 9.6q3.2 1.6 6.4 0t6.4 0" stroke="#333" stroke-width=".3" fill="none"/>`+[5,8,11,14].map((x,i)=>`<circle cx="${x}" cy="${10.2+(i%2)*.5}" r=".5" fill="${['#EFA33A','#C82630','#58A0B8','#f3d36b'][i]}"/>`).join('')+`<rect x="7.5" y="14.6" width="2" height="2.4" rx=".4" fill="#C82630" ${O}/>`,
baum:`<ellipse cx="10" cy="18" rx="5" ry="1.3" fill="#0003"/><rect x="9.2" y="11" width="1.6" height="7" fill="#6b4423" ${O}/><circle cx="10" cy="9" r="5.8" fill="$T" ${O}/><circle cx="8.2" cy="7.2" r="2.2" fill="#ffffff2a"/>`,
tanne:`<ellipse cx="10" cy="18" rx="4.5" ry="1.2" fill="#0003"/><rect x="9.2" y="15" width="1.6" height="3" fill="#6b4423"/><path d="M10 2l5.6 13.4H4.4z" fill="#2f6b4a" ${O}/><path d="M7 7.6l6 2M6 11.6l8 1.6" stroke="#C82630" stroke-width=".6"/><circle cx="8" cy="9.6" r=".7" fill="#f3d36b"/><circle cx="12.4" cy="12" r=".7" fill="#58A0B8"/><path d="M10 .6l.6 1.2 1.3.1-1 .8.4 1.3-1.3-.7-1.3.7.4-1.3-1-.8 1.3-.1z" fill="#f3d36b" ${O}/>`,
bank:`<ellipse cx="10" cy="17.6" rx="7" ry="1.2" fill="#0003"/><rect x="3.5" y="10" width="13" height="2" rx=".4" fill="#a0612f" ${O}/><rect x="3.5" y="13" width="13" height="1.8" rx=".4" fill="#a0612f" ${O}/><path d="M5 14.8v3M15 14.8v3M5 12v1M15 12v1" stroke="#333" stroke-width=".8"/>`,
blumen:`<ellipse cx="10" cy="16" rx="7.5" ry="2.6" fill="#7a4a24" ${O}/>`+[[5,14,'#C82630'],[8,12.6,'#f3d36b'],[11,14.4,'#EFA33A'],[14,12.8,'#e48bb0'],[7,15.6,'#58A0B8'],[12.6,16,'#C82630'],[10,13,'#fff']].map(([x,y,c])=>`<path d="M${x} ${y+1.6}v-1.6" stroke="#2f7d3a" stroke-width=".5"/><circle cx="${x}" cy="${y}" r="1.2" fill="${c}" ${O}/>`).join(''),
laterne:`<ellipse cx="10" cy="18" rx="2.6" ry=".8" fill="#0003"/><rect x="9.3" y="6" width="1.4" height="12" fill="#2b3440" ${O}/><path d="M7.4 6h5.2l-1-3.6H8.4z" fill="#ffe27a" ${O}/><path d="M7 2.4h6" stroke="#2b3440" stroke-width="1"/><circle cx="10" cy="4.2" r="3.4" fill="#ffe27a33"/>`,
brunnen:`<ellipse cx="10" cy="17.2" rx="8.8" ry="2.4" fill="#0003"/><ellipse cx="10" cy="15" rx="8.4" ry="3" fill="#b9b2a2" ${O}/><ellipse cx="10" cy="14.4" rx="6.8" ry="2.1" fill="#4fb3e8"/><rect x="9" y="8" width="2" height="6.4" fill="#b9b2a2" ${O}/>
<path d="M10 2.4l1 .6 1.1-.3.4 1 1.1.4-.3 1.1.6 1-.6 1 .3 1.1-1.1.4-.4 1-1.1-.3-1 .6-1-.6-1.1.3-.4-1-1.1-.4.3-1.1-.6-1 .6-1-.3-1.1 1.1-.4.4-1 1.1.3z" fill="#EFA33A" ${O}/><circle cx="10" cy="6" r="2" fill="#f3d36b" ${O}/><path d="M7 9.4q-2 2-2.6 4.6M13 9.4q2 2 2.6 4.6" stroke="#bfe6ff" stroke-width=".7" fill="none"/>`,
bau1:`<ellipse cx="10" cy="18" rx="8" ry="1.4" fill="#0003"/><rect x="4" y="9" width="12" height="9" fill="#d7c9ad" ${O}/><path d="M4 9v9M16 9v9M4 12h12M4 15h12M4 9l12 9" stroke="#8a6f3c" stroke-width=".7"/><path d="M14 18V2M10 2h9M17 2v4" stroke="#EFA33A" stroke-width="1"/><rect x="16.2" y="6" width="1.8" height="1.6" fill="#555"/>`,
bau2:`<ellipse cx="20" cy="37" rx="17" ry="2.6" fill="#0003"/><rect x="5" y="17" width="30" height="20" fill="#d7c9ad" ${O}/><path d="M5 17v20M15 17v20M25 17v20M35 17v20M5 23h30M5 30h30M5 17l10 6M25 30l10 7" stroke="#8a6f3c" stroke-width=".9"/><path d="M30 37V3M18 3h17M33 3v8" stroke="#EFA33A" stroke-width="1.4"/><rect x="32" y="11" width="2.4" height="2" fill="#555"/><path d="M29 6l3-3M29 10l3-3" stroke="#EFA33A" stroke-width=".6"/>`,
schlamm:`<ellipse cx="10" cy="15" rx="8" ry="3.2" fill="#7a5a3a" ${O}/><ellipse cx="8" cy="14.4" rx="3" ry="1" fill="#9a7a52"/><circle cx="13" cy="14" r=".9" fill="#5a3f28"/><path d="M4 14q1-2 2.4-.6M14 16q1.4-1 2.4 0" stroke="#5a3f28" stroke-width=".5" fill="none"/><path d="M6 13l1-3 1.2 3" fill="#6b8f3a" ${O}/>`,
holz:`<ellipse cx="10" cy="16" rx="8" ry="1.6" fill="#0003"/><path d="M3 15l13-5 1.4 2.4L4.4 17.4z" fill="#a0784f" ${O}/><ellipse cx="16.7" cy="11.2" rx="1.3" ry="1.6" fill="#d7b98a" ${O}/><path d="M7 12.6l-2-2.6M11 11.6l1-3" stroke="#7a5a3a" stroke-width=".8"/><path d="M5 17l9-4" stroke="#7a5a3a" stroke-width=".4"/>`,
kiste:`<ellipse cx="10" cy="17" rx="7" ry="1.4" fill="#0003"/><path d="M4 10l6-2 6 2v6.4l-6 2-6-2z" fill="#b5884f" ${O}/><path d="M4 10l6 2 6-2M10 12v6.4" stroke="#12121a" stroke-width=".5" fill="none"/><path d="M5.4 12.4l3.4 1.2M11.4 13.4l3.2-1.1" stroke="#7a5a3a" stroke-width=".5"/><ellipse cx="13" cy="17.2" rx="2.4" ry=".7" fill="#7a5a3a88"/>`,
};
const KK_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10 .8l1.5 1.1 1.8-.4.8 1.7 1.8.7-.2 1.8 1.2 1.4-.9 1.6.5 1.8-1.7.8-.5 1.8-1.8-.1-1.3 1.3-1.6-.9-1.6.9-1.3-1.3-1.8.1-.5-1.8-1.7-.8.5-1.8-.9-1.6 1.2-1.4-.2-1.8 1.8-.7.8-1.7 1.8.4z" fill="#EFA33A" stroke="#12121a" stroke-width=".9" stroke-linejoin="round"/><circle cx="10" cy="10" r="5" fill="#f7c65a" stroke="#cd6a2a" stroke-width=".8"/><path d="M7.6 8.4a3.2 3.2 0 0 1 3.4-1.8" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>`;

// Figuren im Chibi-Stil: großer runder Kopf, große Augen mit Glanzpunkt, kurzer Körper
function charSvg(d,crop){
  const L='stroke="#3a2a22" stroke-width=".6" stroke-linejoin="round" stroke-linecap="round"';
  const k=d.kid,hc=d.hc;
  let back='';
  if(d.hair==='long')back=`<path d="M3.8 9c0-4.4 2.6-6.6 6.2-6.6s6.2 2.2 6.2 6.6v6.6h-2.8V10H6.6v5.6H3.8z" fill="${hc}" ${L}/>`;
  if(d.hair==='pony')back=`<path d="M15 6.4c3.4.2 3.8 4.6 1.8 7.4-.3-2.4-1-4-2.6-5z" fill="${hc}" ${L}/><circle cx="15.6" cy="6.6" r=".9" fill="#C82630"/>`;
  const body=`<rect x="7" y="22.2" width="2.7" height="4.6" rx="1.2" fill="${d.pants}" ${L}/><rect x="10.3" y="22.2" width="2.7" height="4.6" rx="1.2" fill="${d.pants}" ${L}/>
<ellipse cx="8.2" cy="27.5" rx="1.9" ry="1" fill="#4a3a32"/><ellipse cx="11.8" cy="27.5" rx="1.9" ry="1" fill="#4a3a32"/>
<ellipse cx="5.2" cy="18.6" rx="1.25" ry="2.9" transform="rotate(16 5.2 18.6)" fill="${d.shirt}" ${L}/><ellipse cx="14.8" cy="18.6" rx="1.25" ry="2.9" transform="rotate(-16 14.8 18.6)" fill="${d.shirt}" ${L}/>
<circle cx="4.5" cy="21.2" r="1.05" fill="${d.skin}" ${L}/>`+(d.cup?'':`<circle cx="15.5" cy="21.2" r="1.05" fill="${d.skin}" ${L}/>`)+
`<path d="M6.2 15.4q3.8-1.4 7.6 0l1 7.4q-4.8 1.3-9.6 0z" fill="${d.shirt}" ${L}/>`+
(d.belly?`<ellipse cx="10" cy="19.4" rx="4.4" ry="3.6" fill="${d.shirt}" ${L}/>`:'')+
(d.stripe?`<path d="M6.3 18.2h7.4" stroke="${d.stripe}" stroke-width="1"/>`:'')+
(d.apron?`<path d="M7.4 17.4h5.2l.4 5.4H7z" fill="#fff" ${L}/><circle cx="10" cy="19.6" r=".7" fill="#f3d36b"/>`:'')+
(d.whistle?`<path d="M8.2 15.2l1.8 2.6 1.8-2.6" stroke="#EFA33A" stroke-width=".5" fill="none"/><rect x="9.3" y="17.6" width="1.6" height="1.1" rx=".3" fill="#d8d8d8" ${L}/>`:'')+
(d.cup?`<rect x="14.4" y="19.4" width="2.4" height="2.8" rx=".4" fill="#fff" ${L}/><rect x="14.4" y="19.9" width="2.4" height=".8" fill="#58A0B8"/><circle cx="15.2" cy="22.3" r="1.05" fill="${d.skin}" ${L}/>`:'');
  let head=`<circle cx="10" cy="9" r="6.2" fill="${d.skin}" ${L}/><ellipse cx="3.9" cy="9.6" rx=".9" ry="1.2" fill="${d.skin}" ${L}/><ellipse cx="16.1" cy="9.6" rx=".9" ry="1.2" fill="${d.skin}" ${L}/>`;
  if(d.beard)head+=`<path d="M4.3 10.2c.3 3.9 2.8 5.3 5.7 5.3s5.4-1.4 5.7-5.3c-.9 1.3-2.2 1.7-3.2 1.7-.6-.8-1.5-1.1-2.5-1.1s-1.9.3-2.5 1.1c-1 0-2.3-.4-3.2-1.7z" fill="${d.beard}" ${L}/>`;
  head+=`<circle cx="6.9" cy="11.4" r="1.05" fill="#f2949488"/><circle cx="13.1" cy="11.4" r="1.05" fill="#f2949488"/>`;
  head+=`<ellipse cx="7.9" cy="9.5" rx=".95" ry="1.15" fill="#2a1d18"/><ellipse cx="12.1" cy="9.5" rx=".95" ry="1.15" fill="#2a1d18"/><circle cx="8.25" cy="9.05" r=".36" fill="#fff"/><circle cx="12.45" cy="9.05" r=".36" fill="#fff"/>`;
  if(d.moustache)head+=`<path d="M8 11.6q1-.9 2 0q1-.9 2 0q-.6.9-2 .5-1.4.4-2-.5z" fill="${d.moustache}" ${L}/>`;
  head+=d.moustache?`<path d="M9.2 12.8q.8.5 1.6 0" stroke="#7a3a2a" stroke-width=".5" fill="none" stroke-linecap="round"/>`:`<path d="M8.9 12q1.1.9 2.2 0" stroke="#7a3a2a" stroke-width=".55" fill="none" stroke-linecap="round"/>`;
  if(d.glasses)head+=`<circle cx="7.9" cy="9.5" r="1.9" fill="#ffffff22" stroke="#3a2a22" stroke-width=".45"/><circle cx="12.1" cy="9.5" r="1.9" fill="#ffffff22" stroke="#3a2a22" stroke-width=".45"/><path d="M9.8 9.4h.4" stroke="#3a2a22" stroke-width=".45"/>`;
  let hair='';
  switch(d.hair){
    case 'short':hair=`<path d="M3.9 8.8c-.5-4.2 2.4-6.4 6.1-6.4s6.6 2.2 6.1 6.4c-1-1.8-2.6-2.6-4-2.6-.4.8-1.4 1.2-2.4 1-1.6-.4-3.2.1-5.8 1.6z" fill="${hc}" ${L}/>`;break;
    case 'bun':hair=`<circle cx="10" cy="2.6" r="2" fill="${hc}" ${L}/><path d="M3.9 8.6c0-3.8 2.6-5.8 6.1-5.8s6.1 2 6.1 5.8c-1.6-1.6-3.6-2.2-6.1-2.2s-4.5.6-6.1 2.2z" fill="${hc}" ${L}/>`;break;
    case 'long':case 'pony':hair=`<path d="M3.9 8.8c0-4 2.6-6.2 6.1-6.2s6.1 2.2 6.1 5.8c-3-.1-5.6-1.3-7-3.1-.8 1.6-2.6 3-5.2 3.5z" fill="${hc}" ${L}/>`;break;
    case 'tuft':hair=`<path d="M9.4 3.1c-.6-1.6.8-2.6 1.8-1.8.8.6.2 1.8-.6 1.4" stroke="${hc}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;break;
    case 'cap':hair=`<path d="M3.9 7.4c0-3.4 2.6-5 6.1-5s6.1 1.6 6.1 5z" fill="${hc}" ${L}/><path d="M14 6.8h3.6c.6 0 .6 1.2 0 1.2H14z" fill="${hc}" ${L}/><circle cx="10" cy="2.6" r=".6" fill="${hc}" ${L}/>`;break;
    case 'bald':hair=`<path d="M4.1 10q-.2-2 .8-2.8M15.9 10q.2-2-.8-2.8" stroke="${hc}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M7.4 4.6q1.2-.6 2.2-.4" stroke="#fff8" stroke-width=".7" fill="none" stroke-linecap="round"/>`;break;
  }
  let s=back+body+head+hair;
  if(k)s=`<g transform="translate(10 28.4) scale(.72) translate(-10 -28.4)">${s}</g>`;
  const vb=crop?(k?'4.6 9 10.8 10.8':'2.4 1 15.2 15.2'):'0 0 20 30';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`;
}

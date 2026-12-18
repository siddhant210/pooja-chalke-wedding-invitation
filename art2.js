// ===== v2 art: peacocks, chhatris, doors, crests, event scenes, elephants, coin =====
const A2={};
const GOLD=`<linearGradient id="__ID" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C2"/><stop offset=".35" stop-color="#E2B44A"/><stop offset=".7" stop-color="#9C6B12"/><stop offset="1" stop-color="#F3D27A"/></linearGradient>`;
const gold=id=>GOLD.replace('__ID',id);

// ---------- peacock (perched, tail hanging down-left) ----------
A2.peacock=function(id){let s=`<svg viewBox="0 0 220 260" style="overflow:visible"><defs><linearGradient id="pb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F7BD0"/><stop offset="1" stop-color="#14467F"/></linearGradient><linearGradient id="pt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E7D4F"/><stop offset="1" stop-color="#1B5A3A"/></linearGradient></defs>`;
 // tail feathers
 const fs=[[-34,250],[-18,256],[-2,258],[14,256],[30,250],[-48,238],[44,240]];
 fs.forEach(([dx,len],i)=>{const x0=118,y0=118,x1=x0+dx*1.4-30,y1=y0+len*.62;const mx=x0+dx*.6-24;
  s+=`<path d="M${x0} ${y0} Q${mx-10} ${(y0+y1)/2} ${x1} ${y1} Q${mx+12} ${(y0+y1)/2} ${x0+6} ${y0}Z" fill="url(#pt${id})" stroke="#174A30" stroke-width="1"/>`;
  for(let k=1;k<=3;k++){const t=k/3.6,ex=x0+(x1-x0)*t-6*(1-t),ey=y0+(y1-y0)*t;s+=`<path d="M${ex-6} ${ey} q6 -4 12 0" stroke="#7CC28A" stroke-width="1.3" fill="none"/>`;}
  s+=`<ellipse cx="${x1+2}" cy="${y1-10}" rx="7.5" ry="10" fill="#E2B44A"/><ellipse cx="${x1+2}" cy="${y1-9}" rx="5" ry="7" fill="#2E8B57"/><ellipse cx="${x1+2}" cy="${y1-8}" rx="3" ry="4.4" fill="#173E8C"/>`;});
 // body + neck + head
 s+=`<path d="M100 120 Q96 84 128 74 Q156 70 160 98 Q162 130 132 140 Q108 144 100 120Z" fill="url(#pb${id})"/>`;
 s+=`<path d="M108 112 Q118 92 146 96 Q140 122 116 128Z" fill="#B97A3A" opacity=".85"/><path d="M112 114 q12 -10 28 -12" stroke="#E2B44A" stroke-width="1.4" fill="none"/>`;
 s+=`<path d="M140 80 Q150 50 160 34 Q168 24 176 30 Q172 40 164 52 Q156 70 152 86Z" fill="url(#pb${id})"/>`;
 s+=`<circle cx="170" cy="30" r="9" fill="#2F7BD0"/><path d="M178 30 l10 3 l-10 3Z" fill="#C9A24B"/><circle cx="172" cy="28" r="2" fill="#fff"/><circle cx="172.5" cy="28" r="1" fill="#111"/>`;
 s+=`<path d="M168 22 l-6 -14 M170 21 l-1 -16 M172 22 l5 -14" stroke="#1F5FA8" stroke-width="1.2"/><circle cx="162" cy="8" r="2.6" fill="#2F7BD0"/><circle cx="169" cy="5" r="2.6" fill="#2F7BD0"/><circle cx="177" cy="8" r="2.6" fill="#2F7BD0"/>`;
 s+=`<path d="M124 140 l-4 16 M136 138 l2 16" stroke="#8a5a14" stroke-width="3" stroke-linecap="round"/>`;
 return s+`</svg>`};

// ---------- chhatri (domed pavilion) ----------
A2.chhatri=function(id){return `<svg viewBox="0 0 160 230"><defs><linearGradient id="ch${id}" x1="0" x2="1"><stop offset="0" stop-color="#E9A774"/><stop offset=".5" stop-color="#F8D3AE"/><stop offset="1" stop-color="#D9895A"/></linearGradient><linearGradient id="cd${id}" x1="0" x2="1"><stop offset="0" stop-color="#C96A3E"/><stop offset=".5" stop-color="#F0A672"/><stop offset="1" stop-color="#B85A30"/></linearGradient></defs>
<path d="M80 6 v12" stroke="#C9A24B" stroke-width="3"/><circle cx="80" cy="6" r="4" fill="#E2B44A"/>
<path d="M30 76 Q30 30 80 18 Q130 30 130 76Z" fill="url(#cd${id})" stroke="#9C4A22" stroke-width="1.5"/><path d="M50 72 Q52 40 80 28 M110 72 Q108 40 80 28 M80 22 V74" stroke="#9C4A22" stroke-width="1" fill="none" opacity=".6"/>
<rect x="18" y="74" width="124" height="14" rx="3" fill="url(#ch${id})" stroke="#9C4A22"/>
${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${22+i*15.5} 88 q7.7 10 15.5 0" fill="#F8D3AE" stroke="#9C4A22" stroke-width="1"/>`).join('')}
<rect x="24" y="96" width="14" height="96" fill="url(#ch${id})" stroke="#9C4A22"/><rect x="122" y="96" width="14" height="96" fill="url(#ch${id})" stroke="#9C4A22"/><rect x="73" y="96" width="14" height="96" fill="url(#ch${id})" stroke="#9C4A22" opacity=".85"/>
<path d="M38 192 V130 Q38 104 55 104 Q73 104 73 130 V192Z M87 192 V130 Q87 104 104 104 Q122 104 122 130 V192Z" fill="#7A2E2A" opacity=".35"/>
<path d="M38 130 Q38 104 55 104 Q73 104 73 130 M87 130 Q87 104 104 104 Q122 104 122 130" stroke="#C9A24B" stroke-width="2" fill="none"/>
<rect x="10" y="192" width="140" height="16" rx="2" fill="url(#ch${id})" stroke="#9C4A22"/><rect x="2" y="208" width="156" height="18" fill="#E9A774" stroke="#9C4A22"/>
${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${8+i*15}" y="212" width="8" height="10" fill="#C96A3E" opacity=".5"/>`).join('')}</svg>`};

// ---------- greenery band (leaves + red/pink flowers) ----------
A2.greenery=function(seed,w,h){const R=rng(seed);w=w||600;h=h||170;let s=`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice">`;
 for(let i=0;i<70;i++){const x=R()*w,y=h*.25+R()*h*.8,a=-90+(R()-.5)*120,l=30+R()*46,c=['#2E6B3F','#3F8A4F','#5DA35F','#24563A'][R()*4|0];
  s+=`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 Q${l*.28} ${-l*.18} ${l} 0 Q${l*.28} ${l*.18} 0 0Z" fill="${c}"/>`;}
 for(let i=0;i<16;i++){const x=R()*w,y=h*.3+R()*h*.6,r=7+R()*7,c=['#E53950','#F06292','#FFFFFF','#FF8A3D'][R()*4|0];
  for(let k=0;k<5;k++)s+=`<circle cx="${x+Math.cos(k*1.256)*r*.6}" cy="${y+Math.sin(k*1.256)*r*.6}" r="${r*.55}" fill="${c}"/>`;s+=`<circle cx="${x}" cy="${y}" r="${r*.3}" fill="#F7C948"/>`;}
 return s+`</svg>`};

// ---------- carved wooden door leaf ----------
A2.door=function(id,name){return `<svg viewBox="0 0 300 640" preserveAspectRatio="none"><defs><linearGradient id="dw${id}" x1="0" x2="1"><stop offset="0" stop-color="#4A1E0C"/><stop offset=".5" stop-color="#7A3A16"/><stop offset="1" stop-color="#4A1E0C"/></linearGradient>${gold('dg'+id)}</defs>
<rect width="300" height="640" fill="url(#dw${id})"/>
<rect x="10" y="10" width="280" height="620" fill="none" stroke="url(#dg${id})" stroke-width="5"/>
<rect x="22" y="22" width="256" height="596" fill="none" stroke="#C9962E" stroke-width="1.5" stroke-dasharray="2 5"/>
${[0,1,2].map(r=>{const y=48+r*196;return `<rect x="44" y="${y}" width="212" height="170" rx="${r==0?0:8}" fill="#5A260F" stroke="url(#dg${id})" stroke-width="3"/>
<g transform="translate(150 ${y+85})" fill="none" stroke="#D9A84A" stroke-width="2"><circle r="52"/><circle r="34"/>${[...Array(12)].map((_,k)=>`<path transform="rotate(${k*30})" d="M0 -50 Q9 -42 0 -34 Q-9 -42 0 -50Z" fill="#C9962E"/>`).join('')}<circle r="10" fill="#E2B44A"/></g>
${[0,1,2,3].map(k=>`<circle cx="${k<2?58:242}" cy="${k%2?y+156:y+14}" r="6" fill="#E2B44A" stroke="#7a4e12"/>`).join('')}`}).join('')}
</svg>`};

// ---------- gold crest for event cards ----------
A2.crest=function(id){return `<svg viewBox="0 0 360 120"><defs>${gold('cr'+id)}</defs>
<path d="M180 4 C200 20 214 32 216 56 L144 56 C146 32 160 20 180 4Z" fill="url(#cr${id})" stroke="#7a4e12" stroke-width="1.2"/>
<circle cx="180" cy="2" r="5" fill="url(#cr${id})"/>
<path d="M60 110 Q60 64 120 56 H240 Q300 64 300 110Z" fill="url(#cr${id})" stroke="#7a4e12" stroke-width="1.2"/>
${[...Array(11)].map((_,i)=>`<path d="M${82+i*18} 110 v-28 q9 -12 18 0 v28" fill="#5A1219" stroke="#E2B44A" stroke-width="1.4"/>`).join('')}
<path d="M60 110 Q20 100 6 76 Q30 84 50 78 Q40 96 66 98Z M300 110 Q340 100 354 76 Q330 84 310 78 Q320 96 294 98Z" fill="url(#cr${id})" stroke="#7a4e12"/>
<path d="M120 56 Q150 38 180 46 Q210 38 240 56" stroke="#FFF1C2" stroke-width="2" fill="none"/>
<circle cx="180" cy="30" r="7" fill="#B3134D" stroke="#FFF1C2" stroke-width="2"/></svg>`};

// ---------- event scenes ----------
A2.scene=function(kind){
 const lights=(c)=>[...Array(9)].map((_,i)=>`<g transform="translate(${30+i*30} ${34+Math.sin(i/8*Math.PI)*30})"><line y1="-30" y2="0" stroke="#E2B44A" stroke-width=".8"/><circle r="5" fill="${c}"/><circle r="9" fill="${c}" opacity=".25"/></g>`).join('');
 let bg,mid;
 if(kind==='eng'){bg=`<linearGradient id="sbE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B1B4A"/><stop offset=".6" stop-color="#7A2E5E"/><stop offset="1" stop-color="#E58A7A"/></linearGradient>`;
  mid=`<rect width="300" height="300" fill="url(#sbE)"/>${[...Array(26)].map((_,i)=>`<circle cx="${(i*67)%300}" cy="${(i*41)%140}" r="${i%3?1:1.8}" fill="#FFF6D0"/>`).join('')}${lights('#FFD36B')}
  <path d="M0 300 V220 Q150 170 300 220 V300Z" fill="#3E1E3E"/>
  <g transform="translate(150 200)">${[...Array(14)].map((_,k)=>`<circle cx="${Math.cos(k/14*6.28)*88}" cy="${Math.sin(k/14*6.28)*60-30}" r="10" fill="${k%2?'#F48FB1':'#FFFFFF'}" opacity=".95"/>`).join('')}</g>
  <g transform="translate(90 112) scale(.48)">${ART.rings().replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`;}
 else if(kind==='hal'){bg=`<linearGradient id="sbH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE38A"/><stop offset=".7" stop-color="#F7B733"/><stop offset="1" stop-color="#E8891C"/></linearGradient>`;
  mid=`<rect width="300" height="300" fill="url(#sbH)"/>
  ${[...Array(6)].map((_,i)=>`<path d="M${i*60} 0 Q${i*60+30} 70 ${i*60+60} 0" fill="${i%2?'#FFF3B0':'#F9A825'}" opacity=".8"/>`).join('')}
  ${[30,90,150,210,270].map(x=>`<g>${[...Array(8)].map((_,k)=>`<circle cx="${x}" cy="${60+k*16}" r="7" fill="${k%2?'#FF8F1C':'#FFC21A'}" stroke="#B84A06" stroke-width="1" stroke-dasharray="2 2"/>`).join('')}</g>`).join('')}
  <path d="M0 300 V236 Q150 206 300 236 V300Z" fill="#2E7D32"/>
  <g transform="translate(78 150) scale(.6)">${ART.haldi().replace(/<svg[^>]*>|<\/svg>/g,'').replace(/id="hb"/,'id="hb2"').replace(/url\(#hb\)/g,'url(#hb2)').replace(/id="hp"/,'id="hp2"').replace(/url\(#hp\)/g,'url(#hp2)')}</g>`;}
 else{bg=`<linearGradient id="sbW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A1219"/><stop offset=".6" stop-color="#A3302B"/><stop offset="1" stop-color="#F08A3C"/></linearGradient>`;
  mid=`<rect width="300" height="300" fill="url(#sbW)"/>${lights('#FFE7A0')}
  <g transform="translate(28 70) scale(.47)">${ART.mandap().replace(/<svg[^>]*>|<\/svg>/g,'').replace(/id="md"/,'id="md2"').replace(/url\(#md\)/g,'url(#md2)').replace(/id="my"/,'id="my2"').replace(/url\(#my\)/g,'url(#my2)').replace(/id="fire"/,'id="fire2"').replace(/url\(#fire\)/g,'url(#fire2)')}</g>
  <g transform="translate(118 18) scale(.55)">${ART.kalash(120).replace(/<svg[^>]*>|<\/svg>/g,'').replace(/id="kg"/,'id="kg3"').replace(/url\(#kg\)/g,'url(#kg3)')}</g>`;}
 return `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><defs>${bg}</defs>${mid}</svg>`;
};

// ---------- decorated elephants pair ----------
A2.elephants=function(){
 const el=`<g>
 <path d="M60 210 Q50 140 120 124 Q200 112 250 140 Q290 160 286 210 Z" fill="url(#eg)"/>
 <rect x="80" y="196" width="34" height="74" rx="12" fill="url(#eg)"/><rect x="128" y="200" width="32" height="70" rx="12" fill="#857F8C"/>
 <rect x="206" y="196" width="34" height="74" rx="12" fill="url(#eg)"/><rect x="246" y="190" width="32" height="80" rx="12" fill="#8E8996"/>
 ${[97,144,223,262].map(x=>`<path d="M${x-14} 262 h28" stroke="#E2B44A" stroke-width="4"/><path d="M${x-12} 268 q4 4 8 0 q4 4 8 0 q4 4 8 0" stroke="#fff" stroke-width="2" fill="none"/>`).join('')}
 <path d="M100 132 Q150 118 214 128 L222 196 Q160 214 96 198Z" fill="#8E1B3A"/><path d="M100 132 Q150 118 214 128 L222 196 Q160 214 96 198Z" fill="none" stroke="#E2B44A" stroke-width="4"/>
 <path d="M110 150 Q158 138 206 146 M106 180 Q160 194 214 182" stroke="#E2B44A" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
 ${[...Array(8)].map((_,i)=>`<path d="M${104+i*16} ${200+Math.sin(i/7*3.14)*8} v12" stroke="#E2B44A" stroke-width="2"/><circle cx="${104+i*16}" cy="${215+Math.sin(i/7*3.14)*8}" r="3.5" fill="#C2185B"/>`).join('')}
 <circle cx="294" cy="136" r="56" fill="url(#eg)"/>
 <path d="M262 104 Q214 90 212 150 Q212 196 262 184 Q284 170 276 130Z" fill="#9A94A2" stroke="#6E6878" stroke-width="2"/><path d="M256 114 Q226 110 226 150 Q228 180 258 174" fill="#E9A3B3" opacity=".7"/>
 <path d="M330 150 Q356 170 352 120 Q350 80 372 52 Q384 40 394 50 Q384 58 378 74 Q368 104 372 140 Q376 196 332 182Z" fill="url(#eg)" stroke="#6E6878" stroke-width="1.5"/>
 <path d="M346 168 q-4 14 18 12" stroke="#FFFFF0" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M282 82 L304 82 L314 120 L294 134 L274 120Z" fill="#8E1B3A" stroke="#E2B44A" stroke-width="3"/><circle cx="294" cy="106" r="7" fill="#E2B44A"/>
 <circle cx="316" cy="132" r="5" fill="#2A2530"/><circle cx="317.5" cy="130.5" r="1.6" fill="#fff"/>
 <path d="M300 150 q14 10 26 2" stroke="#E2B44A" stroke-width="3" fill="none" stroke-dasharray="3 3"/></g>`;
 return `<svg viewBox="0 0 800 300"><defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3AEBB"/><stop offset="1" stop-color="#7C7686"/></linearGradient><linearGradient id="lpE" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#F8BBD0"/><stop offset="1" stop-color="#E5467F"/></linearGradient></defs>
 <g transform="translate(-6 0)">${el}</g><g transform="translate(806 0) scale(-1 1)">${el}</g>
 <g transform="translate(400 46)"><path d="M-14 14 Q0 -30 14 14Z" fill="url(#lpE)" stroke="#D8447A"/><path d="M0 16 Q-30 6 -34 -14 Q-10 -8 0 16 M0 16 Q30 6 34 -14 Q10 -8 0 16" fill="url(#lpE)" stroke="#D8447A"/></g>
 <path d="M372 56 Q400 90 428 56" stroke="#FF9F1C" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/></svg>`;
};

// ---------- gold coin ----------
A2.coin=function(){return `<svg viewBox="0 0 200 200"><defs><radialGradient id="cn" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="#E8BC55"/><stop offset=".85" stop-color="#A87414"/><stop offset="1" stop-color="#7A520C"/></radialGradient></defs>
<circle cx="100" cy="100" r="96" fill="url(#cn)"/><circle cx="100" cy="100" r="92" fill="none" stroke="#7A520C" stroke-width="4" stroke-dasharray="2 3"/><circle cx="100" cy="100" r="76" fill="none" stroke="#FFF1C2" stroke-width="1.5" opacity=".8"/>
<g transform="translate(46 40) scale(.54)" opacity=".85">${ART.ganesh().replace(/<svg[^>]*>|<\/svg>/g,'').replace(/#B0124F/g,'#7A520C').replace(/#C2185B/g,'#8a5a14').replace(/id="gg"/,'id="gg2"').replace(/url\(#gg\)/g,'url(#gg2)')}</g>
<ellipse cx="74" cy="64" rx="30" ry="14" fill="#fff" opacity=".22" transform="rotate(-30 74 64)"/></svg>`};

// ---------- small icons ----------
A2.ic={
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 1 0-13 0c0 5.2 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c.8 4.6 3.4 7.2 8 8-4.6.8-7.2 3.4-8 8-.8-4.6-3.4-7.2-8-8 4.6-.8 7.2-3.4 8-8z"/></svg>',
 yes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 maybe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5M12 16.5v.1"/></svg>',
 no:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1.8-1.6 5.2-1.6 7 0M9 9.5h.01M15 9.5h.01"/></svg>',
 link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.2-.8-2.7-1.1-4.4-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 7 8.5-7"/></svg>',
 sms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/></svg>',
 qr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="6" height="6"/><rect x="14.5" y="3.5" width="6" height="6"/><rect x="3.5" y="14.5" width="6" height="6"/><path d="M14.5 14.5h2v2h-2zM18.5 18.5h2v2h-2zM14.5 18.5v2M18.5 14.5h2"/></svg>',
 music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>'
};

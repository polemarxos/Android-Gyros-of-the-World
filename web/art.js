/* Every picture in the game, drawn as SVG text. N = 1 while drawing the night version. */
'use strict';
let N=0; const INK='#2b1a2e';
const hx=c=>(c=c.length==4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c,[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const S=c=>N?mix(c,'#1f2464',.56):c;           // ambient shading at night
const st=(w=2.2)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* SHD: 1 = darken landscapes at night (house windows light up), 2 = darken houses but keep lit shop fronts. */
let SHD=0;const LITC=new Set(['#ffe09a','#ffdf94','#ffe9c4','#ff8a2a','#ffe06a','#ffe9a0','#ffcf73','#fff6e2']);
const q=c=>!SHD||c[0]!='#'||c.length>7?c:SHD==1&&c=='#5b4a60'?'#ffcf73':SHD==2&&LITC.has(c)?c:mix(c,'#1f2464',SHD==1?.6:.5);
const R=(x,y,w,h,f,r=0,s=2.2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${q(f)}" ${s?st(s):''}/>`;
const P=(d,f,s=2.2)=>`<path d="${d}" fill="${q(f)}" ${s?st(s):''}/>`;
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${q(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f,s=2.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q(f)}" ${s?st(s):''}/>`;
// neon signs glow with wide see-through strokes; blur filters and blend modes are too slow on phones
const T=(x,y,t,sz,f='#fff',o={})=>(o.fl?[[13,.13],[8.5,.2],[4.5,.34]].map(([w,a])=>`<text x="${x}" y="${y}" font-family="Num" font-weight="900" font-size="${sz}" text-anchor="middle" fill="none" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" opacity="${a}" aria-hidden="true">${t}</text>`).join(''):'')+`<text x="${x}" y="${y}" font-family="${o.ff||'Num'}" font-weight="${o.w||(o.ff=='Oi'||o.ff=='Man'?400:900)}" font-size="${sz}" text-anchor="${o.a||'middle'}" fill="${f}" ${o.s?`stroke="${o.sc||INK}" stroke-width="${o.s}" paint-order="stroke" stroke-linejoin="round"`:''} ${o.ls?`letter-spacing="${o.ls}"`:''}>${t}</text>`;
const G_=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const glow=(x,y,rx,ry,c='gw',o=1)=>N?`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${c})" opacity="${o}"/>`:'';
/* How the player has decorated a shop: [name on the sign, awning colour (0 = its own), ornament (0 = none)]. DCO is the one being drawn. */
let DCO=null;const NOSIGN=new Set(['live','rent','taxi']),DCOL=['','#e8443a','#2fa86a','#3477c6','#ffcf3f','#8a4fb0','#ff8a2a','#ff5fa2','#2f8f9d'];
const dcName=s=>typeof s=='string'?s.replace(/[^\p{L}\p{N} &'’.\-!]/gu,'').replace(/\s+/g,' ').trim().slice(0,16).trim():'',dcOut=()=>DCO[0].replace(/&/g,'&amp;');
const dcOk=l=>(Array.isArray(l)?l:[]).slice(0,8).map(d=>{if(!Array.isArray(d))return null;const n=dcName(d[0]),c=Number.isInteger(d[1])&&d[1]>0&&d[1]<DCOL.length?d[1]:0,o=Number.isInteger(d[2])&&d[2]>0&&d[2]<ORN.length?d[2]:0;return n||c||o?[n,c,o]:null});
/* a name of any length in a sign w wide */
const fit=(sz,w)=>DCO&&DCO[0]?Math.min(sz,w/DCO[0].length*1.7):sz,signW=(w,max)=>DCO&&DCO[0]?Math.max(w,Math.min(max,DCO[0].length*11+16)):w;
/* Where an ornament goes, for each shop of Papingo and for the houses: l = the points the string is tied to (on the wall, the eaves or the edge of the awning), s = how much it hangs, p = where pots stand, clear of people and doors, f = where anything else stands, n and w = a sign and a thing on the wall (ornaments.js). */
const SPOT=[{l:[[27,-91],[149,-91]],s:3,p:[80,122],f:100,n:[107,-29],w:[107,-29]},{l:[[9,-89],[203,-89]],s:2,p:[139,196],f:31,n:[171,-48],w:[171,-48]},{l:[[8,-94],[106,-125],[204,-94]],s:0,p:[12,93],f:20,n:[50,-86],w:[50,-86]},{l:[[10,-106],[122,-106]],s:7,p:[28,60],f:40,n:[97,-82],w:[97,-82]},{l:[[72,-102],[203,-102]],s:4,p:[134,157],f:146,n:[104,-81],w:[104,-81]},{l:[[10,-105],[202,-105]],s:7,p:[12,197],f:25,n:[168,-34],w:[168,-34]},{l:[[18,-119],[194,-119]],s:3,p:[25,44],f:27,n:[35,-29,.72],w:[30,-27]},{l:[[10,-102],[202,-102]],s:2,p:[143,199],f:66,z:.76,n:[170,-42],w:[170,-42]}];
const spotOf=(a,i)=>{if(!a)return SPOT[i];const A=AREAS[a],x=i%2?3:17,cave=A.st[i%A.st.length]=='cave',y=cave?-92:-101,m=cave?10:3;return{l:[[x+m,y],[x+170-m,y]],s:cave?3:6,p:{room:[x+60,x+164],club:[x+7,x+164],cafe:[x+6,x+164]}[A.shops[i].f]||[x+112,x+164],f:x+182,n:[x+139,-78],w:[x+139,-80]}};
/* the string from point to point and what hangs on it, evenly spaced */
const hang=(sp,step,put)=>{let o='',k=0;for(let j=1;j<sp.l.length;j++){const[x0,y0]=sp.l[j-1],[x1,y1]=sp.l[j],n=Math.max(2,Math.round((x1-x0)/step));o+=L(`M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sp.s*2} ${x1} ${y1}`,INK,1.6);for(let i=0;i<n;i++){const t=(i+.5)/n;o+=put(x0+(x1-x0)*t,y0+(y1-y0)*t+sp.s*4*t*(1-t),k++)}}return o};
const ONAME=[['Κανένα','None'],['Λαμπάκια','Lights'],['Σημαιάκια','Flags'],['Γλάστρες','Flower pots']],ORN=[,sp=>hang(sp,19,(x,y,i)=>glow(x,y+3,11,11)+C(x,y+3,3.1,['#ffd34d','#e8443a','#4fb865','#5b8bd0'][i%4],1.2)),
 sp=>hang(sp,17,(x,y,i)=>P(`M${x-5.500} ${y}h11l-5.500 9.500z`,S(i%2?'#3477c6':'#ffffff'),1.3)),
 sp=>sp.p.map(x=>G_(x,0,P('M-8 0l-2-13h20l-2 13z',S('#c4553a'),1.6)+C(-5,-18,5,S('#4fa845'),1.3)+C(5,-18,5,S('#4fa845'),1.3)+C(0,-23,5.5,S('#67b556'),1.3)+C(-4,-21,2,S('#ff5fa2'),.8)+C(5,-20,2,S('#ff5fa2'),.8)+C(1,-26,2,S('#ff5fa2'),.8),.85)).join('')];
const shopArt=(a,i,d)=>{if(!d)return placeShop(a,i);DCO=d;try{return placeShop(a,i)+(d[2]?ORN[d[2]](spotOf(a,i)):'')}finally{DCO=null}},hasAwn=(a,i)=>a?!['club','room'].includes(AREAS[a].shops[i].f):[0,1,6].includes(i);
const awn=(x,y,w,a,b,n=9,h=20)=>{if(DCO&&DCO[1]){a=DCOL[DCO[1]];b='#fff6e2'}let o='',s=w/n;for(let i=0;i<n;i++)o+=P(`M${x+i*s} ${y}h${s}v${h-6}a${s/2} 6 0 0 1 ${-s} 0z`,S(i%2?b:a),1.8);return o};
// people --------------------------------------------------
function man(x,y,o={}){const sv=SHD;SHD=0;try{return man_(x,y,o)}finally{SHD=sv}}
function man_(x,y,o={}){const S=c=>N?mix(c,'#1f2464',.2):c;const sk=S(o.skin||'#eeb58a'),sh=S(o.shirt||'#e2574c'),h=S(o.hair||'#3a2430');let g='';
 const mv=o.go!=null||o.rest!=null||o.pose,pn=S(o.pants||'#3c4a78'),sn=Math.sin,rt=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a.toFixed(1)})">${s}</g>`;
 const limb=(x,y,X,Y,h)=>{const k=1/Math.max(1,Math.hypot(X-x,Y-y)),mx=x+(X-x)*.45,my=y+(Y-y)*.45;return L(`M${x} ${y}L${X.toFixed(1)} ${Y.toFixed(1)}`,INK,7)+L(`M${x} ${y}L${X.toFixed(1)} ${Y.toFixed(1)}`,sk,3.6)+L(`M${x} ${y}L${mx.toFixed(1)} ${my.toFixed(1)}`,sh,3.8)+C(X.toFixed(1),Y.toFixed(1),2.5,sk,1.2)+(h?G_(X.toFixed(1),Y.toFixed(1),h):'')};
 let near='',hx_=0,tilt=0;
 if(!mv)g+=P('M-6 -14 l-1 14h5l2-10 2 10h5l-1-14z',pn,1.8);
 else{const z=o.gait||{leg:0,arm:0,lean:0,up:0},w=o.go||0,A=o.go!=null,p=o.pose;
  const leg=(x,a,lift,c)=>rt(x,-14-lift,a,P('M-3.300 -1h6.600l.4 12.500h-7.200z',c,1.7)+P('M-3.800 11h7q3.600 .4 3.600 3.200h-10.600z',S('#33232f'),1.4));
  if(A)g+=leg(1.6,z.leg*sn(w+Math.PI),2.6*Math.max(0,Math.cos(w)),mix(pn,'#000000',.2))+leg(-1.4,z.leg*sn(w),2.6*Math.max(0,-Math.cos(w)),pn);
  else g+=leg(-3.300,0,0,pn)+leg(3,0,0,pn);
  const up=A?z.up*Math.abs(Math.cos(w)):p?p.up||0:.5+.5*sn(o.rest);tilt=p?p.tilt||0:0;hx_=A?1.6:p?p.x||0:0;
  g+=`<g transform="translate(0 ${(-up).toFixed(2)}) rotate(${A?z.lean:0})">`;
  const busy=o.arm&&o.arm!='tune'||o.it,ar=(s,a)=>{const r=a*Math.PI/180;return[s*7+13*Math.sin(r),-26+12.500*Math.cos(r)]};
  if(p){g+=limb(-7,-25,...p.l,p.hl);near=limb(7,-25,...p.r,p.hr)}
  else if(A){const f=ar(1,z.arm*sn(w+Math.PI)+4),n=ar(-1,z.arm*sn(w)-2);if(!busy)g+=limb(6,-26,...f);if(!(o.arm&&o.it))near=limb(-6.500,-26,...n)}
  else{if(!busy)g+=limb(7.500,-26,10.500,-14.500);if(!(o.arm&&o.it))near=limb(-7.500,-26,-10.500,-14.500)}}
 g+=P('M-9 -14 q-1-16 9-17 q10 1 9 17z',sh,1.8);if(o.top&&TOPS[o.top-1])g+=TOPS[o.top-1].d()+(N?P('M-9 -14 q-1-16 9-17 q10 1 9 17z','#1f246433',0):'')+P('M-9 -14 q-1-16 9-17 q10 1 9 17z','none',1.8);
 if(o.apron)g+=P('M-6 -13v-9h12v9z',S('#fff6e2'),1.4);
 g+=near+(o.pose&&o.pose.over||'')+HAND(o,sk,INK);if(mv)g+=`<g transform="translate(${hx_.toFixed(1)} 0) rotate(${tilt.toFixed(1)} 0 -30)">`;
 g+=C(0,-39,10,sk,1.8);
 g+=o.blink?L('M-4.800 -39h2.800M2.800 -39h2.800',INK,1.3):C(-3.4+hx_*.5,-39,1.2,INK,0)+C(4.2+hx_*.5,-39,1.2,INK,0);
 if(o.k=='yia')g+=P('M-11 -36 q-2-15 11-15 q13 0 11 15 q-3-9-11-9 q-8 0-11 9z',S('#4b3f66'),1.8)+P('M-3 -29 l3 2 3-2 -1 5h-4z',S('#4b3f66'),1.2);
 else if(o.k=='bun')g+=P('M-10 -38 q-1-13 10-13 q11 0 10 13 q-4-7-10-7 q-7 0-10 7z',h,1.8)+C(0,-53,5,h,1.8)+L('M-7 -39a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M1 -39a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0',INK,1.1);
 else if(o.k=='curl')g+=[[-10,-38],[-10,-46],[-4,-51],[4,-51],[10,-46],[11,-38]].map(p=>C(p[0],p[1],5.5,h,1.8)).join('')+C(0,-46,7,h,0);
 else if(o.k=='cap')g+=P('M-10 -42 q1-9 10-9 q9 0 10 8 h7 q0 3-4 3 h-22z',S(o.capc||'#1f8a8c'),1.8);
 else if(o.k=='long')g+=P('M-10 -30 q-4-21 10-21 q14 0 11 21 q-1-13-7-15 q-9 1-14 15z',h,1.8);
 else if(o.k=='bald')g+=L('M-10 -40 q-1 4 1 6 M10 -40 q1 4 -1 6',h,3);
 else g+=P('M-10 -40 q-1-11 10-11 q11 0 10 10 q-4-5-9-5 q-7 1-11 6z',h,1.8);
 if(o.mou)g+=P('M-5 -34 q5-4 10 0 q-5 2-10 0z',h,.8); else g+=L('M-2 -34 q2.5 2 5 0',INK,1.3);
 if(o.hat=='mask')g+=P('M-11 -44q11-5 22 0 0 9-7 9-3-3-4-3-1 0-4 3-7 0-7-9z','#8a4fb0',1.6)+C(-4,-40,2.2,'#fff',1)+C(5,-40,2.2,'#fff',1)+L('M10 -44q7-9 4-14','#ffd34d',2.6);
 if(o.hat=='witch')g+=P('M-16 -46q16 6 32 0l-8-4L4 -70l-10 20z','#3b2a4a',1.8)+L('M-7 -50q7 3 14 0','#ff8a2a',3);
 if(o.hat=='fez')g+=P('M-9 -46l2-12h14l3 12q-9 4-19 0z','#c7202a',1.8)+L('M0 -58q12-2 13 10',INK,2.4);
 if(o.hat=='wreath')g+=[-10,-5,0,5,10].map((x,i)=>C(x,-48-(2-Math.abs(i-2))*1.6,3.6,['#ff8cc3','#ffd34d','#fff','#e8443a','#ffd34d'][i],1.3)).join('');
 if(o.hat=='santa')g+=P('M-11 -44q1-15 13-14 10 1 13 13l-6-3q2 3 0 5z','#e8443a',1.8)+R(-13,-47,24,6.500,'#fff',3,1.6)+C(15,-44,3.4,'#fff',1.4);
 if(o.beard)g+=P('M-9 -36q-1 12 9 13 10-1 9-13-4 4-9 3-5 1-9-3z','#fff',1.6)+L('M-3 -34q3 2 6 0','#c7566b',1.6);
 if(o.ears)g+=P('M-9 -42l-9-6 4 11zM9 -42l9-6-4 11z',o.skin||'#7fb55a',1.6);
 if(o.hd)g+=(o.hat&&!/^(ghost|net|monk|knight)$/.test(o.hd)?'':HD[o.hd](S(o.capc||'#ff8a2a')));if(o.sg)g+=HD.sg();if(o.it=='phones')g+=L('M-11 -40q0-14 11-14t11 14',INK,3)+R(-14,-43,6,9,'#e8443a',2.5,1.5)+R(8,-43,6,9,'#e8443a',2.5,1.5);
 if(o.acc=='w')g+=P('M-9 -30q9 5 18 0l1 5q-10 5-20 0z','#c7304a',1.6)+P('M3 -27l7 1 0 11-6 0z','#c7304a',1.6);
 if(o.acc=='s')g+=R(-8,-43,8,6,'#2b1a2e',2,0)+R(1,-43,8,6,'#2b1a2e',2,0)+L('M-1 -41h3','#2b1a2e',1.6)+(o.k=='cap'||o.k=='yia'?'':P('M-16 -47q16 6 32 0l-7-3q-1-9-9-9t-9 9z','#f0d69a',1.6)+L('M-8 -50q8 3 16 0','#e8443a',2.4));
 if(mv)g+='</g></g>';
 return G_(x,y,g,o.z||1)}
const pita=()=>P('M-13 -9 q13-13 26 0 L4 22 q-4 4-8 0z','#f0c077',2.4)+P('M-11 -8 q3-9 9-4 q3-8 8-2 q6-2 5 5 q-11 5-22 1z','#9a4a22',1.8)+C(-5,-9,3,'#e04334',1.2)+C(6,-9,2.6,'#6fae3d',1.2)+P('M-9 3 L10 1 4 22 q-4 4-8 0z','#fff6e2',1.8)+L('M-5 9l10-1M-3 15l7-1','#3a7bd0',1.6);
const spit=(h=46)=>{let o='<g class="spit">'+L(`M0 ${-h-8}V4`,'#c8ccd6',3);o+=P(`M-14 ${-h} q14-5 28 0 L7 -2 q-7 3-14 0z`,'#a9552a',2);for(let i=1;i<5;i++){let y=-h+i*h/5,w=14-i*1.5;o+=L(`M${-w} ${y} q${w} 5 ${2*w} 0`,i%2?'#d9864a':'#7c3517',2.4)}return o+C(0,-h-7,4,'#e04334',1.6)+'</g>'};
/* Whoever or whatever moves in a shop: drawn still in every picture, but while ACTS is a list it is only noted there and motion.js draws it moving. cut = the counter that hides the rest. live = only where it can move. */
let ACTS=null;const who=(k,x,y,z,o,cut)=>{if(ACTS){ACTS.push({k,x,y,z,o,cut});return''}return k=='meat'?G_(x,y,spit(o),z):k=='smoke'?smoke(x,y):man(x,y,{...o,z})},live=(...a)=>{ACTS&&who(...a);return''};
const smoke=(x,y)=>[0,1,2].map(i=>`<circle class="smk" style="animation-delay:${i*-.8}s" cx="${x+[0,7,-1][i]}" cy="${y-i*13}" r="${5+i*3}" fill="#fff" opacity="${.5-i*.13}"/>`).join('');
const coin=(x,y,r=9)=>C(x,y,r,'#ffcf3f',2)+C(x,y,r*.66,'#ffe38a',0)+T(x,y+r*.52,'€',r*1.45,'#a8640c');
const bulbs=(x,y,w,d=14,n=7)=>{let o=L(`M${x} ${y} q${w/2} ${d*2} ${w} 0`,INK,1.6);for(let i=1;i<n;i++){let t=i/n;o+=glow(x+w*t,y+4*d*t*(1-t)+4,13,13)+C(x+w*t,y+4*d*t*(1-t)+4,3.4,['#ffd84d','#ff6a4d','#5fd0c5'][i%3],1.2)}return o};
const cat=(x,y,c='#e8954a')=>G_(x,y,P('M-9 0 q-2-13 6-14 l0-7 4 3 4 0 4-3 1 9 q2 9 -3 12z',S(c),1.8)+L('M-9 -1 q-9-2-6-10',INK,5)+L('M-9 -1 q-9-2-6-10',S(c),2.4)+C(1,-13,1,INK,0)+C(6,-13,1,INK,0));
const pot=(x,y)=>G_(x,y,C(-5,-17,6,S('#3f9a55'),1.6)+C(5,-18,6,S('#56b45f'),1.6)+C(0,-23,6,S('#3f9a55'),1.6)+C(-4,-20,2,S('#ff5d7a'),0)+C(4,-23,2,S('#ff5d7a'),0)+P('M-8 -12h16l-2 12h-12z',S('#d2683c'),1.8));
// shops: origin ground-left, width 214 --------------------
const shop={
kantina(){return glow(100,-55,130,85)+C(44,-6,11,S('#444'),2.2)+C(44,-6,4,S('#ccc'),1.4)+C(158,-6,11,S('#444'),2.2)+C(158,-6,4,S('#ccc'),1.4)
 +P('M14 -14 v-74 q0-12 12-12 h132 q12 0 20 18 l18 34 q4 6 4 12 v22z',S('#ffd34d'))+P('M14 -14v-20h186v20z',S('#e8443a'))
 +P('M160 -88 q8 0 13 10 l12 25h-25z','#bfe8ee')+R(32,-80,112,42,'#ffe9a8',3)
 +who('meat',56,-42,.95,30,-42)+who('grill',94,-24,.95,{shirt:'#ffffff',k:'cap',capc:'#e8443a',mou:1},-42)+R(28,-34,120,20,S('#e8443a'),0,0)+L('M28 -34h120',INK,2.2)+R(28,-42,120,8,S('#fff6e2'),2)
 +G_(124,-52,pita(),.45)+G_(136,-52,pita(),.45)
 +awn(26,-90,124,'#e8443a','#fff6e2',9,18)+(w=>R(91-w/2,-124,w,26,'#fff6e2',4)+T(91,-104.5+(fit(21,w-12)-21)*.3,sign('kantina'),fit(21,w-12),'#e8443a'))(signW(90,154))+who('smoke',56,-112)},
souvlaki(){return R(8,-112,196,112,S('#fdf0dc'))+glow(106,-40,120,70)+R(20,-70,108,56,'#ffdf94',3)+who('meat',48,-20,1,38,-22)+who('meat',82,-20,.8,38,-22)
 +who('grill',108,-14,.95,{shirt:'#fff',apron:1,hair:'#777',k:'bald',mou:1},-22)+R(16,-22,116,22,S('#2f8f9d'),2)+L('M24 -11h100',S('#bfe8ee'),2)
 +R(146,-66,42,66,'#ffcf73',3)+L('M167 -66V0',INK,2)+awn(8,-90,196,'#2f8f9d','#fff6e2',12,20)
 +R(18,-128,176,34,N?'#38131f':'#e8443a',6)+T(106,-103.5,sign('souvlaki'),fit(25,164),N?'#ffdf5a':'#fff6e2',N?{fl:'neon'}:{})+who('smoke',182,-134)},
fournos(){return P('M8 0V-104 L106 -134 L204 -104V0z',S('#f2b277'))+P('M0 -100 L106 -134 L212 -100 L206 -92 L106 -123 L6 -92z',S('#c4553a'))+glow(106,-40,120,70)
 +P('M22 -12 v-34 q0-26 32-26 q32 0 32 26 v34z',S('#a5553b'))+P('M32 -12v-28 q0-20 22-20 q22 0 22 20v28z','#ff8a2a')+(ACTS?live('fire',54,-12,1):'<g class="fire">'+P('M42 -12 q-2-14 6-20 q2 8 6 10 q2-10 8-14 q10 14 4 24z','#ffe06a',0)+'</g>')
 +R(100,-66,62,54,'#ffe5a6',3)+[-50,-32,-14].map(y=>L(`M102 ${y}h58`,INK,2)+[110,125,140,153].map(x=>P(`M${x-6} ${y-1}q6-11 12 0z`,'#d98a3d',1.4)).join('')).join('')
 +R(170,-58,26,58,S('#7b4a35'),2)+C(190,-28,2,'#ffd34d',0)+(w=>R(134-w/2,-100,w,24,'#fff6e2',12)+T(134,-82+(fit(19,w-14)-19)*.3,sign('fournos'),fit(19,w-14),'#a5432b'))(signW(72,138))+who('wave',182,0,.9,{k:'yia',shirt:'#6a5a90',pants:'#4b3f66'})},
kafe(){return R(8,-108,196,108,S('#fbfaf3'))+P('M2 -108h208v-10h-208z',S('#3477c6'))+glow(106,-45,120,70)
 +R(24,-74,34,42,'#ffe09a',2)+L('M41 -74v42M24 -53h34',INK,1.8)+R(14,-74,10,42,S('#3477c6'),1)+R(58,-74,10,42,S('#3477c6'),1)
 +R(84,-70,34,70,S('#3477c6'),2)+R(90,-63,22,24,'#ffe09a',1)
 +L('M126 -96 L204 -82',S('#6b4632'),4)+[130,144,158,172,186,199].map((x,i)=>C(x,-94+(i*2.6),9,S(i%2?'#4d9a4b':'#67b556'),1.4)).join('')+G_(150,-78,[[0,0],[5,0],[2.5,5]].map(p=>C(p[0],p[1],3,S('#7b4bb0'),1)).join(''))+G_(182,-72,[[0,0],[5,0],[2.5,5]].map(p=>C(p[0],p[1],3,S('#7b4bb0'),1)).join(''))
 +who('dice',140,0,.95,{hair:'#ddd',mou:1,shirt:'#7a8a55'})+who('think',196,0,.95,{k:'bald',hair:'#ddd',mou:1,shirt:'#a4574b',fl:1})+R(150,-24,34,5,S('#c98a4d'),1,1.8)+L('M167 -19V0',INK,3)+R(157,-30,20,6,S('#8a4b28'),1,1.4)
 +R(22,-138,150,26,S('#fff6e2'),3)+T(97,-118,sign('kafe'),fit(18.5,138),N?'#1d3a78':'#3477c6')},
bouz(){return R(8,-114,196,114,S('#5b2a6e'))+glow(106,-50,140,95,'gp')+P('M30 0v-50 q0-26 46-26 q46 0 46 26v50z','#ff5fa2')+P('M30 0v-50q0-22 22-26q-4 40-10 76z',S('#a3215b'),1.8)+P('M122 0v-50q0-22-22-26q4 40 10 76z',S('#a3215b'),1.8)
 +who('play',76,-4,.95,{hair:'#20151f',shirt:'#fff',pants:'#20151f'})+(ACTS?'':G_(78,-22,BOUZ()))
 +C(166,-62,15,'#dfe6ff')+L('M166 -92v14M152 -62h28M166 -76v28M155 -71q11 5 22 0M155 -53q11 -5 22 0',INK,1.2)
 +[142,160,178].map((x,i)=>`<g transform="rotate(${i*50-30} ${x} -9)">`+P(`M${x-8} -8 a8 5 0 0 1 16 0z`,'#fff',1.5)+'</g>').join('')
 +R(16,-142,180,34,'#25103a',6)+T(106,-117,sign('bouz'),fit(27,164),'#ff8cc3',{fl:'neon'})}
,
taverna(){return R(8,-106,196,106,S('#e9f1f4'))+P('M2 -104 L22 -128 H190 L210 -104z',S('#c4553a'))+L('M30 -116h152M22 -108h168',S('#9c3f2a'),1.6)+glow(106,-45,120,72)
 +R(20,-78,58,40,'#ffe09a',3)+R(134,-78,58,40,'#ffe09a',3)+L('M49 -78v40M163 -78v40',INK,2)+R(88,-70,36,70,S('#2f8f9d'),2)+R(94,-63,24,26,'#ffe09a',1)
 +L('M14 -92h184',INK,2)+[34,56].map(x=>G_(x,-90,C(0,6,5,S('#c7566b'),1.5)+[-5,-2,2,5].map(k=>L(`M${k*.7} 9 q${k} 8 ${k*1.2} 16`,INK,3.4)+L(`M${k*.7} 9 q${k} 8 ${k*1.2} 16`,S('#c7566b'),1.7)).join(''))).join('')
 +G_(180,0,R(-14,-28,28,28,S('#8a5532'),6)+L('M-14 -20h28M-14 -8h28',INK,2.2))
 +who('toast',30,0,.92,{shirt:'#ff8a2a'})+who('toast2',80,0,.92,{k:'long',hair:'#7b3f22',shirt:'#5b8bd0',fl:1})+P('M38 -25h36l4 14h-44z',S('#fff'),1.8)+L('M46 -25l-2 14M56 -25v14M66 -25l2 14M36 -18h40',S('#3a7bd0'),2)+L('M44 -11V0M68 -11V0',INK,3)+R(50,-33,6,8,S('#5fae6a'),1,1.3)+P('M58 -28h12q0 4-6 4t-6-4z',S('#fff'),1.3)
 +R(44,-146,124,30,S('#2f8f9d'),4)+T(106,-123,sign('taverna'),fit(24,110),N?'#ffe9a8':'#fff6e2')},
hotel(){let o=R(16,-132,180,132,S('#ffd9c9'))+glow(106,-60,130,85)+R(10,-138,192,10,S('#e07b67'),2);
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=28+c*56,y=-108+r*40,l=(r*3+c)%4!=1;o+=R(x,y,34,28,l||!N?'#ffe09a':'#2a2a5e',2)+L(`M${x+17} ${y}v28`,INK,1.6)+R(x-4,y+22,42,9,S('#fff'),1,1.6)+(c==r?P(`M${x+4} ${y+20}h14v13q-7 3-14 0z`,S(['#4fb865','#e8443a'][r]),1.5)+L(`M${x+4} ${y+25}h14`,'#fff',2):'')}
 return o+R(86,-32,40,32,'#ffcf73',2)+L('M106 -32V0',INK,2)+awn(78,-40,56,'#e07b67','#fff6e2',5,13)+pot(66,0)+pot(148,0)+live('sweep',106,0,.9,{k:'cap',capc:'#e07b67',shirt:'#e07b67'})
 +G_(180,0,R(-9,-20,18,20,S('#3477c6'),3)+R(-5,-26,10,7,'none',2,2)+L('M-4 -20V0M4 -20V0','#fff',1.4))+R(28,-146,156,26,N?'#0f3b46':'#1f8a8c',5)+T(106,-126.5,sign('hotel'),fit(19,144),N?'#8ff5e6':'#fff6e2',N?{fl:'neon'}:{})},
tv(){return R(8,-104,196,104,S('#6f7fb5'))+glow(106,-50,130,80)+L('M176 -104V-146M160 -140h32M164 -130h24',INK,3)+C(176,-147,3.5,'#ff3b3b',1.4)
 +G_(34,-104,L('M0 0V-12',INK,4)+P('M-18 -30 a22 22 0 0 0 34 14z',S('#e6e9f2'))+L('M-1 -22 L10 -34',INK,2)+C(11,-35,3,'#e8443a',1.4))
 +R(24,-92,112,66,'#1b1b2e',7)+R(31,-85,98,52,'#58bcd6',3)+'<svg x="31" y="-85" width="98" height="52" viewBox="31 -85 98 52">'+P('M31 -50h98v20h-98z','#2f93b8',0)+who('talk',66,-28,1.05,{k:'curl',hair:'#8a3a1c',shirt:'#e8443a'},-43)+G_(100,-58,pita(),.8)+R(31,-43,98,11,'#e8443a',0,0)+T(80,-34.6,sign('live'),9,'#fff')+'</svg>'+C(37,-79,2.6,'#ff3b3b',0)
 +R(150,-62,42,62,'#ffcf73',2)+L('M171 -62V0',INK,2)+[0,1,2].map(i=>R(28+i*36,-18,28,10,S('#4d5b8e'),2,1.6)).join('')+R(54,-132,102,28,'#ffd34d',5)+T(105,-110.5,sign('tv'),fit(24,90),'#e8443a')}
};
function rent(){return R(8,-104,196,104,S('#b9ab9d'))+P('M8 -84l30-20M204 -40l-50 40M8 -20l20 20',S('#9c8d82'),1.6)+R(24,-72,108,50,S('#8d8086'),2)+L('M24 -62h108M24 -52h108M24 -42h108M24 -32h108',S('#6f6470'),2)+R(150,-66,38,66,S('#76655f'),2)+L('M150 -50l38 26M150 -24l38-26',S('#cfa56a'),6)
 +`<g transform="rotate(-4 106 -66)">`+R(30,-92,150,48,'#ffe135',3)+R(35,-87,140,38,'#e02d2d',2,0)+T(105,-60,sign('rent'),28,'#ffe135')+'</g>'+cat(118,-104,'#4a4250')}

const DEFS=`<defs><radialGradient id="gw"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffc063" stop-opacity="0"/></radialGradient><radialGradient id="gp"><stop offset="0" stop-color="#ff62ae" stop-opacity=".6"/><stop offset="1" stop-color="#ff3f9a" stop-opacity="0"/></radialGradient>
<linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb6d9"/><stop offset=".55" stop-color="#ffd9a0"/><stop offset="1" stop-color="#ffb27a"/></linearGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151640"/><stop offset="1" stop-color="#4b2f77"/></linearGradient></defs>`;
const G2=G_;
function ground(k,left,gr='#c9a27c'){const g2=mix(gr,'#2b1a2e',.09),g3=mix(gr,'#ffffff',.18);let o=P(`M-4 0h420v46h-420z`,S(gr)),sd=(k+3)*777;
 for(let r=0;r<3;r++)for(let i=-1;i<9;i++){sd=(sd*9301+49297)%233280;o+=R(i*52+(r%2)*26,13+r*11,52,11,S([gr,g2,g3][Math.floor(sd/233280*3)]),4,1.3)}
 o+=P('M-4 -4h420v15h-420z',S('#efe2cd'));
 return o+[0,1,2,3].map(i=>R(left?326+i*7:16+(3-i)*7,11+i*9,48,9,S('#f7eede'),1,1.6)).join('')}
const BOUZ=()=>C(0,0,8,'#d98a3d',1.6)+L('M6 -4L26 -16',INK,4)+C(0,0,2.5,INK,0);
const terrace=(k,left,own,n,gr,art)=>{N=n;const o=ground(k,left,gr)+G_(left?4:194,-2,own?art():rent())+(SEA&&SEA.id!='xmas'?garland(SEA):'')+((SEA&&(SEA.snow||SEA.lights))||(N&&own&&k%2==0&&!SEA)?bulbs(-6,SEA?(SEA.lights?24:12):20,424,14,SEA?16:12):'')+(SEA&&SEA.snow?P('M-4 -6h420v7'+[24,16,30,20,26,14,32,22,18,28,20,34,16,26,22,30,18,24].map((w,k)=>`q${-w/2} ${7+(k*5)%8} ${-w} 0`).join('')+'z',S('#ffffff'),1.6):'');N=0;return o};
/* The holiday now (seasons.js), or null. */
let SEA=null;
/* A string of small things hung along the wall. */
const garland=s=>L('M-6 13q106 26 212 0t212 0',INK,1.6)+[...Array(17)].map((_,i)=>{const x=6+i*25,u=((x+6)%212)/212;return G_(x,14+52*u*(1-u)*1+3,s.item(i)||'')}).join('');
/* Christmas: tree and the Greek Christmas boat, both lit. */
const xtree=()=>R(-6,-12,12,12,S('#8a5532'),1)+[[-38,-12,46],[-31,-38,38],[-22,-62,30]].map(([x,y,h])=>P(`M${x} ${y}L0 ${y-h}L${-x} ${y}q${x*-.5} 7 ${x} 3t${x} -3z`,S('#2f8a48'),2.2)).join('')+[[-20,-18],[2,-22],[22,-17],[-12,-44],[12,-42],[-5,-66],[8,-68],[0,-82]].map((p,i)=>glow(p[0],p[1],12,12)+C(p[0],p[1],4,['#e8443a','#ffd34d','#58bcd6','#ff8cc3'][i%4],1.4)).join('')+G_(0,-94,star(10))+[[-30,'#e8443a','#ffd34d',18],[14,'#3477c6','#fff',20],[-8,'#ffd34d','#e8443a',15]].map(([x,a,b,w])=>R(x,-w*.8,w,w*.8,a,1,1.8)+R(x+w/2-2,-w*.8,4,w*.8,b,0,0)+L(`M${x+w/2} ${-w*.8}q-6-7-1-1q7-6 1 1`,b,2)).join('');
const xboat=()=>P('M-34 -14h68q-4 14-14 14h-40q-10 0-14-14z',S('#8a5532'))+L('M0 -14V-66',S('#8a5532'),4)+L('M-32 -15L0 -64L33 -15','#ffd34d',1.8)+[...Array(5)].map((_,i)=>[-1,1].map(s=>{const x=s*(6+i*6.200),y=-60+i*10;return glow(x,y,11,11)+C(x,y,3.2,['#ffd34d','#e8443a','#58bcd6'][(i+(s>0?1:0))%3],1.2)}).join('')).join('')+P('M0 -66h14l-4 4 4 5H0z','#3477c6',1.4);
const taxi=()=>C(-32,0,11,S('#444'))+C(32,0,11,S('#444'))+P('M-54 -4q0-16 16-18l12-16h34l16 17q24 2 24 17z',S('#ffd34d'))+P('M-20 -23l8-10h12v10zM5 -33h11l10 10h-21z',N?'#ffe09a':'#bfe8ee',1.8)+R(-14,-46,24,9,'#fff6e2',3,1.8)+T(-2,-38.5,sign('taxi'),9,INK)+(N?C(54,-9,3.5,'#fff3b0',1.2)+glow(78,-8,34,14):'');
const street=n=>{N=n;const hyd=G.area==17;let o=P('M-4 0h420v130h-420z',S(hyd?'#a99f93':'#6d6b7d'))+R(-4,-2,420,24,S('#dccbb0'),0,0)+L([...Array(8)].map((_,i)=>'M'+(24+i*56)+' 0v20').join(''),S('#c4b093'),1.8)+R(-4,20,420,7,S('#f3e8d2'),0,2);        // no cars on Hydra: stones instead of a road
 if(hyd)for(let y=33,k=0;y<100;y+=19,k++)for(let x=(k%2?-14:0);x<420;x+=34)o+=R(x+((k*7+x)%5),y,27,13,S(['#bdb3a5','#b3a899','#c6bcae'][(k+x/34|0)%3]||'#bdb3a5'),5,0);
 else o+=L('M10 71h50M95 71h50M180 71h50M265 71h50M350 71h50',S('#fff6e2'),5);
 o+=P('M-4 118h420v500h-420z',S('#dccbb0'),2.2)+R(-4,114,420,10,S('#f3e8d2'),0,2.2);const c=S('#c4b093');for(let y=148,k=0;y<400;y+=30,k++){o+=L('M-4 '+y+'h420',c,1.8);for(let x=k%2?-10:20;x<420;x+=60)o+=L('M'+x+' '+(y-(k?30:24))+'v'+(k?30:24),c,1.8)}
 N=0;return o};
/* small pictures for the awards and the goat */
const goat=()=>P('M-16 0v-12q-3-14 8-15h14q8 1 8 12v15h-5v-9h-20v9z',S('#eef0f2'),1.8)+P('M10 -24q-2-14 8-15q9 0 9 9q1 8-6 9h-5z',S('#eef0f2'),1.8)+P('M14 -38q-6-3-7-10q7 2 10 9z',S('#b9a58c'),1.5)+P('M20 -39q-1-6 3-11q4 6 1 12z',S('#b9a58c'),1.5)+C(20,-31,1.4,INK,0)+P('M22 -21l2 8 3-8z',S('#cfd3d6'),1.3)+L('M-15 -24l-5-4',INK,3);
const star=(r=12)=>P([...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;return(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}).join('')+'z','#ffd34d',2);
const badge={coin:()=>coin(0,0,12),pita:()=>G_(0,-5,pita(),.72),spit:()=>G_(0,14,spit(30),.8),man:()=>icons.man,up:()=>icons.up,map:()=>icons.map,cat:()=>G_(-1,11,cat(0,0),1),star,
 hand:()=>P('M-5 12v-8l-5-5q2-4 6-1v-9q0-3 3-3t3 3v5q9 0 9 6v12z','#eeb58a',2),pen:()=>P('M-11 11l2-8L5 -11l6 6L-3 9z','#ffd34d',2)+L('M1 -7l6 6',INK,2),
 book:()=>P('M-10 -11h17q4 0 4 4v18h-17q-4 0-4-4z','#8a4fb0',2)+L('M-5 -4h10M-5 1h10','#fff',2),bell:()=>P('M-11 7q4-3 4-10q0-8 7-8t7 8q0 7 4 10z','#ff8a2a',2)+C(0,10,3,'#ff8a2a',2),
 cloud:()=>P('M-12 4q-1-7 6-7q2-7 9-5q6 1 5 7q5 0 4 5z','#cfd6e6',2)+L('M-6 8l-2 5M1 8l-2 5M8 8l-2 5','#3477c6',2.4),moon:()=>P('M5 -12a12 12 0 1 0 7 17a10 10 0 0 1 -7 -17z','#fff1c4',2)};
const trophy=P('M-10 -11h20q0 14-10 16q-10-2-10-16z','#ffd34d',2)+L('M-10 -8q-6 0-4 5t6 4M10 -8q6 0 4 5t-6 4',INK,2)+P('M-2 5h4v4h5v4h-14v-4h5z','#ffd34d',2);
const icons={hill:P('M-13 9L-3 -11 5 2 8 -3 14 9z','#ff8a2a',2),man:C(0,-5,6,'#eeb58a',2)+P('M-10 11q0-11 10-11t10 11z','#2f8f9d',2),up:P('M0 -12L11 0H5V10H-5V0H-11z','#4fb865',2),map:C(0,0,11,'#5fc3e4',2)+P('M-8 -4q5-5 8-1t7 0q0 6-6 6t-9-5z','#6fbf5c',1.4)};

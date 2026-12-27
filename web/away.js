/* What happened while the player was away: one story out of mishaps.js, the oldest ones again only when all are told. Loaded before game.js, which opens the window at once.
   G.mi: the numbers (place*100+line) already told. */
'use strict';
const MISPIC={clock:()=>C(0,0,11,'#fff',2)+L('M0 -7V0L5 3',INK,2.4),cat:()=>G_(1,11,cat(0,0),1),goat:()=>G_(-3,13,goat(),.56),phone:()=>R(-7,-12,14,24,'#3b3338',3,1.8)+R(-5,-9,10,16,'#8fd0e0',1,0)+C(0,9.4,1.2,'#fff',0),
 cloud:()=>P('M-9 7a5 5 0 0 1-1-9.800 7 7 0 0 1 13-3 6 6 0 0 1 6 12.800z','#eaf3f8',1.8)+L('M-13 -9q5-4 10-1M-12 11h16M8 11h4','#7fa6bb',1.8),coin:()=>coin(0,0,11),moon:()=>P('M4 -11A11 11 0 1 0 10 6 9 9 0 0 1 4 -11z','#ffe27a',1.8)+C(8,-6,1.4,'#fff',1),bell:()=>badge.bell(),
 rope:()=>[6,1,-4].map(y=>`<ellipse cx="-1" cy="${y}" rx="10.500" ry="4.600" fill="none" stroke="${INK}" stroke-width="5.600"/><ellipse cx="-1" cy="${y}" rx="10.500" ry="4.600" fill="none" stroke="#e0b26a" stroke-width="3"/>`).join('')+L('M9 5q5 1 5 7',INK,5.6)+L('M9 5q5 1 5 7','#e0b26a',3)};
const mishapArt=k=>`<svg viewBox="-17 -17 34 34" aria-hidden="true">${(MISPIC[k]||GLYPH[k])()}</svg>`;
const mishapOk=need=>[...need].every(k=>k=='L'?G.area>7:k>7?fam()&&G.met:G.s[k].m);
/* First one from this place. When they are all told, one from a place we left. */
function mishapPick(){const told=new Set(G.mi),from=a=>{const l=[];MISHAPS[a].split('\n').forEach((x,n)=>{if(!told.has(a*100+n)&&mishapOk(x.slice(0,x.indexOf('|'))))l.push(a*100+n)});return l};
 let l=from(G.area);if(!l.length)for(const a of [...Array(G.area).keys()].sort(()=>Math.random()-.5))if((l=from(a)).length)break;if(l.length)return l[Math.floor(Math.random()*l.length)];
 const i=G.mi.findIndex((id,i)=>i<G.mi.length-20&&Math.floor(id/100)<=G.area&&mishapOk(MISHAPS[Math.floor(id/100)].split('\n')[id%100].split('|')[0]));return i<0?-1:G.mi.splice(i,1)[0]}
function mishap(){const id=mishapPick();if(id<0)return '';G.mi.push(id);const a=Math.floor(id/100),p=MISHAPS[a].split('\n')[id%100].split('|'),s=p[G.lang=='el'?2:3],m=/^.*?[.!;?…]+[»”]?(?=\s)/.exec(s),e=GAME_ESC;
 return `<div class="mis">${mishapArt(p[1])}<span>${a!=G.area?`<small>${G.lang=='el'?'Κάποτε, ':'Once, '}${e(AREAS[a][G.lang])}</small>`:''}<b>${e(m?m[0]:s)}</b>${m?e(s.slice(m[0].length)):''}</span></div>`}
const GAME_ESC=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

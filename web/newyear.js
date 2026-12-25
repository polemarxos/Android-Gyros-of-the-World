/* The change of the year: from ten to twelve on 31 December a clock counts down over the street, at midnight there are fireworks and the family wishes us well,
   then the New Year's cake with the lucky coin. Whoever was away sees it on opening the game, until 7 January. G.ny = the last year that was welcomed. */
'use strict';
(()=>{
const {modal,shut,mbtn,on,TL,esc,eur,LOOK}=GAME.ui,$=q=>document.querySelector(q),app=$('#app'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* window.NYNOW (milliseconds) moves the clock, for the tests */
let shift=0;const now=()=>new Date((window.NYNOW?(shift=window.NYNOW-Date.now(),window.NYNOW=0):0,Date.now()+shift));
const ready=()=>G.area>0||G.sold>0||G.s.some(s=>s.m),calm=()=>GAME.free();
const box=document.createElement('div');box.id='nyo';box.setAttribute('aria-hidden','true');app.append(box);
let on_=0,was='';const set=h=>{if(was!==h){was=h;box.innerHTML=h}};
const COL=[['#ffd34d','#fff'],['#ff5fa2','#ffd34d'],['#58e0d0','#fff'],['#ff8a2a','#ffe9a0'],['#9ad84f','#fff'],['#8fb8ff','#fff']];
const burst=(x,y,r,[c,d])=>`<g transform="translate(${x} ${y})"><g class="fw">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,X=Math.cos(a),Y=Math.sin(a);return`<path d="M${(X*r*.35).toFixed(1)} ${(Y*r*.35).toFixed(1)}L${(X*r*.85).toFixed(1)} ${(Y*r*.85).toFixed(1)}" stroke="${i%2?c:d}" stroke-width="3.400" stroke-linecap="round"/><circle cx="${(X*r).toFixed(1)}" cy="${(Y*r).toFixed(1)}" r="2.800" fill="${i%2?d:c}"/>`}).join('')}</g></g>`;
/* the family on the road with their best wishes */
const WISH=[['Χρόνια πολλά!','Happy New Year!'],['Και του χρόνου!','Many more to come!'],['Υγεία και κρεμμύδι!','Health and onions!'],['Φέτος θα πλουτίσουμε!','This year we get rich!'],['Ποιος έκαψε τις πίτες;','Who burnt the pitas?'],['Καλή χρονιά, παιδιά!','A good year, everyone!']];
function family(){const g=$('#goal'),road=g&&g.parentElement;if(!road)return null;const l=G.s.map((s,i)=>s.m?i:-1).filter(i=>i>=0).slice(0,6);if(G.met&&(G.sold||G.area))l.push(9);while(l.length<3)l.push([2,0,1].find(i=>!l.includes(i)));
 const e=document.createElement('div');e.className='nyf';const st=Math.min(56,330/l.length);e.innerHTML=`<svg viewBox="0 -66 412 70" aria-hidden="true">${l.map((n,i)=>`<g class="jmp" style="animation-delay:${-i*.17}s">${man(206+(i-(l.length-1)/2)*st,0,{...LOOK[n],hat:'santa',arm:i%2?'wave':0})}</g>`).join('')}</svg><b></b>`;road.append(e);return e}
const wait=s=>new Promise(f=>setTimeout(f,s*1000));
async function party(y){if(on_)return;on_=1;G.ny=y;GAME.keep();try{G.tod=CYCLE+1;GAME.paint();$('#hillwrap').scrollTo({top:1e6,behavior:reduce?'auto':'smooth'});GAME.SND.mile();
  const f=family();set(`<div class="nyb"><i>${TL('Χρόνια πολλά!','Happy New Year!')}</i><b>${y}</b></div><svg viewBox="0 0 412 560"></svg>`);const v=box.querySelector('svg');
  for(let k=0;k<(reduce?4:18);k++){if(GAME.st().tab!='hill')break;const x=40+Math.random()*332,yy=130+Math.random()*330;v.insertAdjacentHTML('beforeend',burst(x,yy,34+Math.random()*34,COL[k%6]));while(v.children.length>5)v.firstChild.remove();if(!document.hidden)GAME.SND.tap();if(k%6==2)GAME.SND.bell();
   if(f&&k%4==0){const w=WISH[k/4%6];f.querySelector('b').textContent=w[TL(0,1)]}await wait(.62)}
  set('');f&&f.remove();cake(y)}finally{set('');document.querySelectorAll('.nyf').forEach(e=>e.remove());on_=0}}
function cake(y){const own=G.s.map((s,i)=>s.n?i:-1).filter(i=>i>=0),i=own[Math.floor(Math.random()*own.length)],n=y%100,x=Math.max(rate(true)*7200,G.run*.2,200),sn=G.area?AREAS[G.area].shops[i][G.lang]:TX[G.lang].shops[i];earn(x);G.rec+=n;stat('rec',n);G.boost.push({m:2,left:3600,y:1});GAME.keep();GAME.SND.hire();
 const go=()=>modal(`<div class="pic wide"><svg viewBox="-60 -62 120 72">${G_(0,4,P('M-44 -18q0-14 44-14t44 14v8q0 12-44 12t-44-12z','#d9964a')+`<ellipse cy="-19" rx="44" ry="13" fill="#f3c77c" stroke="#2b1a2e" stroke-width="2.200"/>`+T(0,-13,y,18,'#8a4a1c')+C(33,-37,8,'#ffcf3f',2)+T(33,-33,'€',11,'#a8640c'))}</svg></div><h2>${TL('Καλή χρονιά','Happy New Year')}!</h2><p>${TL('Η γιαγιά Τασούλα έκοψε τη βασιλόπιτα. Το φλουρί έπεσε εδώ: ','Grandma Tasoula cut the New Year’s cake. The lucky coin went to: ')}<b>${esc(sn)}</b></p><div class="big">+${eur(x)}</div><p>${TL(`Μαζί με ${n} συνταγές, και όλα τα μαγαζιά βγάζουν ×2 για μία ώρα.`,`Plus ${n} recipes, and all the shops earn ×2 for an hour.`)}</p>${mbtn('x',TL('Στην υγειά μας!','Cheers!'))}`,b=>on(b,{x:shut}));
 /* never over another window */
 const t=()=>$('#modal').hidden?go():setTimeout(t,700);t()}
function tick(){if(on_||document.hidden||!ready())return;const d=now(),m=d.getMonth(),y=d.getFullYear();
 if(m==0&&d.getDate()<8&&G.ny<y){set('');if(calm()&&G.sto>G.area)party(y);return}
 const left=m==11&&d.getDate()==31?Math.ceil((new Date(y+1,0,1)-d)/1000):9e9;if(left>600||GAME.st().tab!='hill'||!$('#modal').hidden)return set('');
 if(left>60)return set(`<div class="nyc">${TL('Αλλάζει ο χρόνος σε ','The new year comes in ')}<b>${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</b></div>`);
 set(`<div class="nyb"><span>${TL('Αλλάζει ο χρόνος σε','The new year comes in')}</span><b class="n">${left}</b></div>`);if(left<=10)GAME.SND.tap()}
setInterval(tick,1000);window.NEWYEAR={tick,party,cake};
})();

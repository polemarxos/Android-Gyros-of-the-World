/* The figure of a player: seven digits, one for each part, then w<number> when it wears a hat from wear.js and s<number> for a shirt from shirts.js. Friends who never chose one get theirs from their id. */
'use strict';
const FIG=(()=>{
const HATS=['','cap','beanie','strw','beret','chef','cretan','sailor','pirate','bear'].filter(h=>!h||h=='cap'||HD[h]);
const PARTS=[
 {el:'Μαλλιά',en:'Hair',v:['','long','curl','bun','bald']},
 {el:'Χρώμα μαλλιών',en:'Hair colour',v:['#3a2430','#7b3f22','#e0b040','#c9622e','#8d8a96','#20151f']},
 {el:'Καπέλο',en:'Hat',v:HATS,own:1},
 {el:'Πρόσωπο',en:'Face',v:['','m','sg','msg']},
 {el:'Δέρμα',en:'Skin',v:['#eeb58a','#f3c6a0','#d99a6c','#b97a50','#8a5a3c']},
 {el:'Μπλούζα',en:'Shirt',own:1,v:['#e8443a','#4fb865','#5b8bd0','#ffd34d','#8a4fb0','#ff8a2a','#ff5fa2','#2fc0b0','#fff6e2']},
 {el:'Καπέλο: χρώμα',en:'Hat colour',own:1,v:['#e8443a','#1f8a8c','#ffd34d','#7a8a55','#8a4fb0']}];
const hat=f=>+(/w(\d+)/.exec(f)||[0,0])[1],top=f=>+(/s(\d+)/.exec(f)||[0,0])[1];
const ok=f=>typeof f=='string'&&/^\d{7}(w([1-9]|1\d|2[0-8]))?(s([1-9]|1\d|2[0-8]))?$/.test(f)&&PARTS.every((p,i)=>+f[i]<p.v.length);
const of=id=>{let n=7;for(const c of id)n=(n*31+c.charCodeAt(0))>>>0;return PARTS.map(p=>{n=(n*1103515245+12345)>>>0;return(n>>>12)%[5,6,5,1,5,9,5][PARTS.indexOf(p)]}).join('')};     // no moustache and no fancy dress unless they pick it
const rnd=()=>PARTS.map(p=>Math.floor(Math.random()*p.v.length)).join('');
/* the words man() knows */
const look=f=>{const v=PARTS.map((p,i)=>p.v[+f[i]]),o={k:v[0],hair:v[1],skin:v[4],shirt:v[5],capc:v[6]};const t=top(f);if(t){o.top=t;o.shirt=TOPS[t-1].b}if(hat(f))o.hd='w'+hat(f);else if(v[2]=='cap')o.k='cap';else if(v[2])o.hd=v[2];if(v[3].startsWith('m'))o.mou=1;if(v[3].endsWith('sg'))o.sg=1;return o};
const step=(f,i,d)=>{const n=PARTS[i].v.length;return f.slice(0,i)+(+f[i]+d+n)%n+f.slice(i+1)};
/* the same figure with another hat or shirt: n plain (0–9) or, as w or s, one that was won */
const put=(d,h,t)=>d+(h?'w'+h:'')+(t?'s'+t:''),dig=(f,i,n)=>f.slice(0,i)+n+f.slice(i+1,7);
const wear=(f,won,n)=>won?put(f.slice(0,7),n,top(f)):put(dig(f,2,n),0,top(f)),dressIn=(f,won,n)=>won?put(f.slice(0,7),hat(f),n):put(dig(f,5,n),hat(f),0);
/* head in a circle of radius r, around 0,0 */
const head=(f,r,bg,id)=>`<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${bg}"/><g clip-path="url(#${id})">${hat(f)?G2(0,r*2.2,man(0,0,look(f)),r/22):G2(0,r*1.72,man(0,0,look(f)),r/18)}</g>`;
/* the frame for a whole figure: taller with a hat from wear.js */
const box=f=>hat(f)?'-40 -78 80 82':'-34 -62 68 66';
/* Something new in the figure window: raise VER and give the new part (or {id:'voice'}) that number as `nw`. It blinks for whoever has not opened the window since. */
const VER=1,isNew=(p,seen)=>(p.nw||0)>1&&p.nw>seen;
return{VER,isNew,PARTS,HATS,ok,of,rnd,look,step,head,box,hat,top,put,wear,dressIn}})();

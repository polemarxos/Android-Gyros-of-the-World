/* The big chances: when they come and their windows (stories and numbers in bigs.js). At most BIGN a day (one more with the bougatsa), BIGGAP seconds apart; one that was not opened comes again later. */
'use strict';
const CHANCE=(()=>{
const {modal,shut,mbtn,on,TL,esc,eur}=GAME.ui,day=()=>dayNo(new Date(window.GDATE||Date.now()));
const most=()=>BIGN+(sv(8)?1:0);
const due=()=>{const b=G.bg;return G.s.some(s=>s.m)&&(b.d!=day()||b.n<most())&&(Date.now()-b.t>=BIGGAP*1000)};
/* one not seen lately; when all were seen, the oldest come again */
const next=()=>{const l=BIGS.map((_,i)=>i).filter(i=>!G.bg.s.includes(i)),old=G.bg.s.slice(0,8),p=l.length?l:old,i=p[Math.floor(Math.random()*p.length)];return make(i)};
const make=i=>({big:i,id:'big'+i,w:BIGS[i].w,c:BIGS[i].c,el:BIGS[i].el,en:BIGS[i].en});
const span=s=>s<3600?TL(s/60+' λεπτά',s/60+' minutes'):TL(s/3600+' ώρες',s/3600+' hours'),pay=k=>Math.max(evRate()*BIGK[k][1],20);
const odds=k=>BIGK[k][0]+(BIGK[k][0]<1&&sv(4)?.15:0);
const hint=k=>{const [,w,l]=BIGK[k],p=odds(k),a=`${span(w)}${TL(' κέρδη',' of earnings')} (+${eur(pay(k))})`;return p==1?`<i>${TL('Σίγουρα: ','For sure: ')}${a}</i>`:`<i>${Math.round(p*100)}%: ${a}</i><i>${Math.round(100-p*100)}%: ${TL('μισά κέρδη για ','half earnings for ')}${span(l)}</i>`};
function open(e){const b=BIGS[e.big];
 modal(`<div class="bgt">${TL('Μεγάλη ευκαιρία','Big chance')}</div><div class="pic gold_">${GAME.evFace(e)}</div><h2>${esc(TL(...[b.el[0],b.en[0]]))}</h2><p>${esc(TL(b.el[1],b.en[1]))}</p>${b.a.map((a,k)=>`<button class="btn c ev k${k}" data-b="${k}"><span>${esc(TL(...a))}</span><small>${hint(k)}</small></button>`).join('')}`,x=>on(x,{0:()=>go(e,0),1:()=>go(e,1),2:()=>go(e,2)}))}
let busy=0;
function go(e,k){if(busy)return;busy=1;const b=BIGS[e.big],[,,l]=BIGK[k],win=Math.random()<odds(k),r=b.r[k?k*2-(win?1:0):0],x=win?pay(k):0,B=G.bg;
 if(B.d!=day()){B.d=day();B.n=0}B.n++;B.t=Date.now();B.s=[...B.s.filter(i=>i!=e.big),e.big];G.ev++;
 if(win){earn(x);if(k==2)stat('bw')}else{G.hu=Math.min(Math.max(Date.now(),G.hu)+l*1000,Date.now()+144e5);stat('bl');stat('bad')}
 GAME.SND[win?(k==2?'mile':'hire'):'no']();GAME.award();GAME.keep();busy=0;
 modal(`<div class="pic gold_">${GAME.evFace(e)}</div><h2>${win?(k?TL('Τα κατάφερες!','You did it!'):TL('Ωραία!','Nice!')):TL('Δεν πέτυχε','It didn’t work')}</h2><p>${esc(TL(...r))}</p>${win?`<div class="big">+${eur(x)}</div>`:`<p><b>${TL('Μισά κέρδη για ','Half earnings for ')}${span(l)}.</b></p>`}<p>${B.n<most()?TL(`Σήμερα μένουν άλλες ${most()-B.n}.`,`${most()-B.n} more today.`).replace('μένουν άλλες 1','μένει άλλη μία'):TL('Ήταν η τελευταία για σήμερα.','That was the last one for today.')}</p>${mbtn('x','OK')}`,q=>on(q,{x:shut}))}
return{due,next,make,open,go,hint}})();

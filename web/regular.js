/* The regulars on the street and their windows (who they are: regulars.js). One visit a day, from the first sale on.
   G.rg: v how far each of the 24 is (see regNow), d the day of the last visit. A regular is +2% earnings for good (logic.js). No heart is ever lost. */
'use strict';
{
const {modal,shut,mbtn,on,toast,TL,esc,pn}=GAME.ui,$=q=>document.querySelector(q),tl=a=>a[TL(0,1)],q_=s=>TL('«','“')+esc(s)+TL('»','”');
const day=()=>dayNo(new Date(window.GDATE||Date.now())),due=()=>(fam()||G.area>0)&&G.rg.d!=day()&&regNow()>=0,hearts=i=>Math.max(0,G.rg.v[i]-1);
const heart=f=>`<svg viewBox="-13 -12 26 24" aria-hidden="true">${P('M0 10Q-12 1 -11 -5 -9 -10 -4 -9 -1 -8 0 -5 1 -8 4 -9 9 -10 11 -5 12 1 0 10z',f?'#e8443a':'#e8dcc8',1.8)}</svg>`,row=n=>`<div class="rgh" role="img" aria-label="${n}/5">${[0,1,2,3,4].map(i=>heart(i<n)).join('')}</div>`;
/* the regular and the animal, standing at 0,0 */
const duo=(i,o={},z=1.35)=>{const r=REGS[i],was=N;N=0;const s=r.sd?G_(34*z/1.35,0,r.sd(),z*.85)+man(-24*z/1.35,0,{...r.o,...o,rest:0,z}):man(0,0,{...r.o,...o,rest:0,z});N=was;return s};
const scene=(i,o)=>{const A=AREAS[i];return`<div class="rgs" style="background:${A.sky[1]}"><svg viewBox="-100 -88 200 98" aria-hidden="true">${P('M-110 -6Q-70 -52 -30 -22T40 -30 110 -14V20H-110z','#9fcf8f',0)}${R(-200,-7,400,40,'#dccbb0',0,2)}${duo(i,o)}</svg></div>`};
const frame=i=>`<div class="rgf" style="background:${AREAS[i].sky[1]}"><svg viewBox="-70 -86 140 96" aria-hidden="true">${R(-200,-7,400,40,'#dccbb0',0,2)}${duo(i,{it:null,arm:1})}</svg></div>`;
const vb=s=>`<svg viewBox="-18 -16 36 32" aria-hidden="true">${s}</svg>`,parts=w=>[['p',w.p],['m',w.m],['s',w.s],...w.x.map(k=>['x',k])],nm=([k,i])=>SPI[k][i][TL(0,1)],cross=L('M-11 -11L11 11M11 -11L-11 11',INK,5)+L('M-11 -11L11 11M11 -11L-11 11','#e8443a',2.8);
const list=(i,n)=>`<div class="rgi">${parts(regW(i,n)).map(a=>`<div>${vb(SPD[a[0]][a[1]]())}${esc(nm(a))}</div>`).join('')}<div class="no_">${vb(SPD.x[REGS[i].no]()+cross)}${TL('Όχι ','No ')+esc(nm(['x',REGS[i].no]).toLowerCase())}</div></div>`;
const wrapPic=w=>`<svg class="w" viewBox="-17 -23 34 48" aria-hidden="true">${spWrap(w)}</svg>`,said=s=>`<div class="rgt">${q_(s)}</div>`;
/* the right wrap and two that look like it: one with what he cannot stand, and the order as it was before the change or one with another meat or sauce */
const key=w=>[w.p,w.m,w.s,...w.x].join();
function three(i,n){const r=REGS[i],w=regW(i,n),o=[w,{...w,x:[...w.x,r.no]}];let h=day()*7919+i*104729+n*31;const rnd=k=>{h=(h*1103515245+12345)%2147483648;return Math.floor(h/7)%k};
 if(n>=3&&rnd(3))o.push(regW(i,0));for(let g=0;o.length<3&&g<99;g++){const k=rnd(2)?'m':'s',c={...w,[k]:rnd(SPI[k].length)};if(!o.some(x=>key(x)==key(c)))o.push(c)}
 for(let a=2;a>0;a--){const b=rnd(a+1);[o[a],o[b]]=[o[b],o[a]]}return o}
const done_=()=>{G.rg.d=day();GAME.award();GAME.keep();place()};
function open(){const i=regNow();if(i<0||!due())return;GAME.SND.tap();G.rg.v[i]?ask(i):first(i)}
/* the first day he only says what he wants */
function first(i){const r=REGS[i];modal(`<h2>${esc(tl(r.n))}</h2>${scene(i,{arm:r.o.it?0:'wave'})}${said(tl(r.a))}${list(i,0)}<p>${TL('Αύριο θα πει μόνο «Το γνωστό». Αν το θυμάσαι, κερδίζεις μία καρδιά.','Tomorrow all you’ll hear is “The usual”. Remember it and you win a heart.')}</p>${mbtn('y',TL('Θα το θυμάμαι','I’ll remember'))}`,b=>on(b,{y:()=>{G.rg.v[i]=1;done_();shut()}}))}
function ask(i){const r=REGS[i],n=hearts(i),o=three(i,n),right=key(regW(i,n));modal(`<h2>${esc(tl(r.n))}</h2>${row(n)}${scene(i)}${said(tl(r.l[0]))}${o.map((w,k)=>`<button class="rgo" data-o="${k}" aria-label="${esc(parts(w).map(nm).join(', '))}">${wrapPic(w)}<span>${parts(w).map(a=>vb(SPD[a[0]][a[1]]())).join('')}</span></button>`).join('')}`,b=>{GAME.voice(`r${i}_1`);b.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{if(G.rg.d==day())return;key(o[+e.dataset.o])==right?good(i):bad(i)})})}
function good(i){const r=REGS[i],n=hearts(i)+1;G.rg.v[i]++;done_();GAME.SND[n==5?'mile':'hire']();
 if(n==5)modal(`<h2>${TL('Νέος θαμώνας!','A new regular!')}</h2>${row(5)}${frame(i)}${said(tl(r.f))}<div class="big">${TL('+2% για πάντα','+2% for good')}</div><p>${esc(tl(r.n))}: ${TL('η φωτογραφία μπήκε στον τοίχο. Θαμώνες:','the photo is on the wall. Regulars:')} ${rgN()} ${TL('από','of')} ${REGS.length}.</p>${mbtn('x',TL('Στην υγειά μας!','Cheers!'))}`,b=>{GAME.voice(`r${i}_2`);on(b,{x:shut})});
 else modal(`<h2>${TL('Το θυμήθηκες!','You remembered!')}</h2>${row(n)}${scene(i,{it:null,arm:1})}${said(tl(r.l[1]))}${n==3?`<p><b>${TL('Αλλά κάτι αλλάζει:','But something changes:')}</b></p>${said(tl(r.c))}${list(i,3)}`:`<p>${n==4?TL('Μία καρδιά ακόμα, για το +2%.','One more heart, for the +2%.'):TL('Στις 5 καρδιές: +2% κέρδη για πάντα.','At 5 hearts: +2% earnings for good.')}</p>`}${mbtn('x',TL('Τα λέμε αύριο','See you tomorrow'))}`,b=>{GAME.voice(`r${i}_2`);on(b,{x:shut})})}
function bad(i){const r=REGS[i],n=hearts(i);done_();GAME.SND.no();modal(`<h2>${TL('Λάθος τυλιχτό','Wrong wrap')}</h2>${row(n)}${scene(i)}${said(tl(r.l[2]))}<p>${TL('Οι καρδιές μένουν. Αύριο πάλι. Η παραγγελία είναι:','The hearts stay. Tomorrow, again. The order is:')}</p>${list(i,n)}${mbtn('x',TL('Τώρα το θυμάμαι','Now I’ll remember'))}`,b=>{GAME.voice(`r${i}_3`);on(b,{x:shut})})}
/* ---- on the far pavement, until served ---- */
let was='';
function place(){const st=$('#goal')&&$('#goal').parentNode;if(!st)return;const i=due()?regNow():-1,k=i+'|'+G.lang+(G.rg.v[i]?1:0)+$('#app')?.classList.contains('night');let e=$('#reg');if(e&&e.dataset.k==k)return;if(e)e.remove();if(i<0)return;
 e=document.createElement('button');e.id='reg';if(REGS[i].sd)e.className='two_';e.dataset.k=k;const t=G.rg.v[i]?TL('Το γνωστό.','The usual.'):TL('Πεινάω!','I’m hungry!');e.setAttribute('aria-label',tl(REGS[i].n)+': '+t);e.innerHTML=`<svg viewBox="-34 -62 68 66" aria-hidden="true">${duo(i,{},1)}</svg><b>${t}</b>`;e.onclick=()=>{if(!GAME.wasDrag||!GAME.wasDrag())open()};st.insertBefore(e,$('#goal'))}
setInterval(()=>{if(!document.hidden)place()},900);
/* now and then one of the regulars walks by and says something */
let next=Date.now()+15e4;setInterval(()=>{if(Date.now()<next||!GAME.free()||GAME.talk(x=>x.talking))return;const l=REGS.map((_,i)=>i).filter(i=>G.rg.v[i]==6);if(!l.length)return;next=Date.now()+(240+Math.random()*180)*1000;const i=l[Math.floor(Math.random()*l.length)];GAME.hold(()=>GAME.passer('r'+i,`r${i}_${Math.random()<.5?1:2}`))},3000);
/* ---- on the wall ---- */
function wall(e){const v=G.rg.v,m=v.reduce((a,x,i)=>x||i<=G.area?i+1:a,0),d=document.createElement('div');d.innerHTML=`<h3 class="rgw">${TL('Οι θαμώνες','The regulars')}: ${rgN()} ${TL('από','of')} ${REGS.length}</h3><p>${TL(`Ένας από κάθε τόπο. Κάθε θαμώνας: +2% κέρδη για πάντα. Τώρα: +${rgN()*2}%.`,`One from each place. Each regular: +2% earnings for good. Now: +${rgN()*2}%.`)}</p><div class="rgg">${REGS.map((r,i)=>v[i]==6?`<button data-r="${i}" aria-label="${esc(tl(r.n))}">${frame(i)}<small>${esc(tl(r.n))}</small></button>`:`<div class="no">${v[i]?row(v[i]-1):'<i>?</i>'}<small>${esc(v[i]?tl(r.n):pn(i))}</small></div>`).join('')}</div>`;e.append(d);d.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{GAME.SND.tap();show(+b.dataset.r)})}
function show(i){const r=REGS[i];modal(`<h2>${esc(tl(r.n))}</h2>${frame(i)}${said(tl(r.f))}<p>${esc(pn(i))} · ${TL('+2% για πάντα','+2% for good')}</p>${list(i,5)}${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>{GAME.voice(`r${i}_2`);on(b,{x:shut})})}
window.REG={open,place,wall,show,due,three,key};
}

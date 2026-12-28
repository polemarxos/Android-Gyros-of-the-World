/* Customer reviews on the screen: the clipboard next to the recipes, the card that pops up on the street, the list and the answers. Texts in reviews.js.
   About seven come every day, so the 2,500 last a year. After that the oldest ones come again, as new.
   G.rv: l = what came, oldest first, each one number (see `box`), d the day of the last one, n how many came that day, w new ones not looked at yet. */
'use strict';
{
const {modal,shut,mbtn,on,TL,esc,pn,eur}=GAME.ui,$=q=>document.querySelector(q),pick=a=>a[Math.floor(Math.random()*a.length)];
const DAILY=7,PLACE=100,GENERAL=AREAS_N*PLACE,LINES_=RVT.split('\n');
/* review id, shop (place*8+number), stars now, answer: 0 none, 1 kind, 2 cheeky and it went well, 3 cheeky and it did not */
const box=(id,k,s,a)=>((id*192+k)*6+s)*4+a,open=v=>({id:Math.floor(v/4608),k:Math.floor(v/24)%192,s:Math.floor(v/4)%6,a:v%4});
const line=id=>{const p=LINES_[id].split('|'),two=x=>x.split('~');return{w:p[0],s:+p[1],g:p[2],x:two(p[3]),r:two(p[4]),n:p[5]&&two(p[5])}};
/* ---- who wrote it: always the same face and name for the same review ---- */
const MEN='Γιώργος Giorgos,Νίκος Nikos,Κώστας Kostas,Δημήτρης Dimitris,Γιάννης Giannis,Παναγιώτης Panagiotis,Βασίλης Vasilis,Θανάσης Thanasis,Μιχάλης Michalis,Στέλιος Stelios,Χρήστος Christos,Σπύρος Spyros,Αντώνης Antonis,Μανώλης Manolis,Θοδωρής Thodoris,Πέτρος Petros,Λευτέρης Lefteris,Τάσος Tasos,Στράτος Stratos,Αλέκος Alekos,Ηλίας Ilias,Σωτήρης Sotiris,Φώτης Fotis,Ανδρέας Andreas,Παύλος Pavlos,Άρης Aris,Μάκης Makis,Σάκης Sakis,Γρηγόρης Grigoris,Μάρκος Markos,Στάθης Stathis,Λάμπρος Lampros,Νεκτάριος Nektarios,Ορέστης Orestis,Άγγελος Angelos,Ζήσης Zisis,Προκόπης Prokopis,Μηνάς Minas,Κοσμάς Kosmas,Τρύφωνας Tryfonas'.split(',').map(x=>x.split(' ')),
WOMEN='Μαρία Maria,Ελένη Eleni,Κατερίνα Katerina,Βασιλική Vasiliki,Σοφία Sofia,Αγγελική Angeliki,Γεωργία Georgia,Δήμητρα Dimitra,Άννα Anna,Ιωάννα Ioanna,Ευαγγελία Evangelia,Παρασκευή Paraskevi,Κωνσταντίνα Konstantina,Φωτεινή Fotini,Χριστίνα Christina,Αναστασία Anastasia,Ειρήνη Irini,Δέσποινα Despina,Στέλλα Stella,Ρένα Rena,Σταυρούλα Stavroula,Ουρανία Ourania,Λίτσα Litsa,Νίκη Niki,Βάσω Vaso,Μαρίνα Marina,Αθηνά Athina,Ευτυχία Eftychia,Ζωή Zoi,Θεοδώρα Theodora,Καλλιόπη Kalliopi,Όλγα Olga,Πόπη Popi,Ρούλα Roula,Τασία Tasia,Φανή Fani,Χαρά Chara,Μυρτώ Myrto,Λένα Lena,Αρετή Areti'.split(',').map(x=>x.split(' ')),
LAST='Α Β Γ Δ Κ Λ Μ Ν Π Ρ Σ Τ Φ Χ'.split(' '),LASTE='A V G D K L M N P R S T F H'.split(' ');
const mixN=id=>{let n=(id+11)*2654435761>>>0;return m=>{n=(n*1103515245+12345)>>>0;return(n>>>9)%m}};
const who=(id,x)=>{const r=mixN(id),L=TL(0,1),f=x.g=='f',a=pick0(f?WOMEN:MEN,r),t=r(10),h=[r(6),r(5)];const fig=(f?[1,2,3,1,2,3][r(6)]:[0,0,0,2,4,4][r(6)])+''+r(6)+(r(6)==0?1:0)+(f?[0,0,2][r(3)]:r(4))+r(4)+r(9)+r(5);
 return{fig,n:x.n?x.n[L]:t<5?a[L]+' '+(L?LASTE:LAST)[r(14)]+'.':t<7?(f?TL('Κυρία ','Mrs '):TL('Κύριος ','Mr '))+(L||f?a[L]:a[0].replace(/ς$/,'ς')):a[L]}};
const pick0=(l,r)=>l[r(l.length)];
/* ---- which one comes next ---- */
const kinds=['food','food','oven','cafe','food','club','room','tv'],kind=(a,i)=>a?AREAS[a].shops[i].f:kinds[i],mine=()=>G.s.map((s,i)=>s.n?i:-1).filter(i=>i>=0);
let had=null,hadL=null;const seen=()=>{if(hadL!==G.rv.l||had.size!=G.rv.l.length){hadL=G.rv.l;had=new Set(G.rv.l.map(v=>open(v).id))}return had};
/* the shop a review is about now, or -1 when it does not fit what we have */
const shopFor=(id,x,own)=>{if(id<GENERAL)return x.w=='*'?pick(own):own.includes(+x.w)?+x.w:-1;if(x.w=='*')return pick(own);const l=own.filter(i=>{const k=kind(G.area,i);return k==x.w||x.w=='food'&&k=='fish'});return l.length?pick(l):-1};
function from(a,b,own){const S=seen(),l=[];for(let id=a;id<b;id++)if(!S.has(id))l.push(id);
 for(let n=l.length;n;n--){const j=Math.floor(Math.random()*n),id=l[j],x=line(id);let k;if(own){k=shopFor(id,x,own);if(k>=0)return box(id,G.area*8+k,x.s,0)}else return box(id,Math.floor(id/PLACE)*8+(x.w=='*'?0:+x.w),x.s,0);l[j]=l[n-1]}return null}
/* First those of this place, with an old customer or a passer-by now and then. When they run out: the old ones, then the general ones. */
function next(){const own=mine();if(!own.length)return null;const A=G.area*PLACE,here=()=>from(A,A+PLACE,own),old=()=>G.area?from(0,A):null,any=()=>from(GENERAL,LINES_.length,own),u=Math.random();
 return(u<.12?old():u<.2?any():null)??here()??old()??any()??again(A,own)}
/* All told: the oldest one that fits leaves the list and comes again without an answer. Never one of the last 50. */
function again(A,own){const l=G.rv.l;for(let i=0;i<l.length-50;i++){const o=open(l[i]),x=line(o.id),here=o.id>=GENERAL||o.id>=A&&o.id<A+PLACE,k=here?shopFor(o.id,x,own):0;if(here&&k<0)continue;l.splice(i,1);had&&had.delete(o.id);return box(o.id,here?G.area*8+k:o.k,x.s,0)}return null}
const today=()=>new Date().toDateString(),ready=()=>G.area>0||G.sold>0||G.s[1].n>0;
function come(quiet){const v=next();if(v==null)return 0;const R=G.rv;R.l.push(v);had&&had.add(open(v).id);R.n++;R.w++;rvSum();if(!quiet)card(v);btn();GAME.keep();return 1}
/* ---- time: the first of a session after half a minute, then further and further apart ---- */
let left=25;
function days(){const R=G.rv,d=today();if(R.d==d)return;if(!ready())return;
 /* the ones that did not come while the game was closed, three days at most */
 if(R.d){const gone=Math.min(3,Math.round((new Date(d)-new Date(R.d))/864e5));let k=gone>0?Math.max(0,DAILY-R.n)+DAILY*(gone-1):0,c=0;while(k-->0&&come(1))c++;if(c)GAME.also(c==1?TL('Ήρθε και μία κριτική.','One review came in too.'):TL(`Ήρθαν και ${c} κριτικές.`,`${c} reviews came in too.`))}
 R.d=d;R.n=0;btn()}
let last=Date.now();
setInterval(()=>{const n=Date.now(),dt=Math.min(3,(n-last)/1000);last=n;if(document.hidden)return;days();btn();if(G.rv.d!=today()||G.rv.n>=DAILY||!ready())return;if((left-=dt)>0)return;
 const calm=GAME.free()&&!GAME.talk(x=>x.talking);if(!calm&&left>-20)return;left=70+Math.random()*60+100*G.rv.n;come(!calm)},1000);
/* ---- pictures ---- */
const star=on=>`<svg viewBox="-11 -11 22 22" aria-hidden="true"><path d="M0 -9.500L2.800 -3 9.500 -2.500 4.400 2 6 9 0 5.200 -6 9 -4.400 2 -9.500 -2.500 -2.800 -3z" fill="${on?'#ffcf3f':'#e4d3bd'}" stroke="#2b1a2e" stroke-width="1.700" stroke-linejoin="round"/></svg>`;
const stars=n=>`<span class="st" role="img" aria-label="${n} ${TL('από 5 αστέρια','of 5 stars')}">${[1,2,3,4,5].map(i=>star(i<=n)).join('')}</span>`;
const small=(x,y)=>`<path transform="translate(${x} ${y}) scale(.38)" d="M0 -9.500L2.800 -3 9.500 -2.500 4.400 2 6 9 0 5.200 -6 9 -4.400 2 -9.500 -2.500 -2.800 -3z" fill="#ffcf3f" stroke="#2b1a2e" stroke-width="2.900" stroke-linejoin="round"/>`;
const PAD=`<svg viewBox="-15 -15 30 30" aria-hidden="true"><rect x="-9.500" y="-12" width="19" height="24" rx="2.500" fill="#fff" stroke="#2b1a2e" stroke-width="2"/><rect x="-5" y="-14" width="10" height="5" rx="1.500" fill="#ff8a2a" stroke="#2b1a2e" stroke-width="1.700"/>${small(-3.8,-3)}${small(4,-3)}<path d="M-5.500 3.500h11M-5.500 7.500h7" stroke="#2b1a2e" stroke-width="1.800" stroke-linecap="round"/></svg>`;
const shopN=k=>{const a=Math.floor(k/8);return(a?AREAS[a].shops[k%8][TL('el','en')]:TX[G.lang].shops[k%8])+(a!=G.area?', '+pn(a):'')},dec=n=>{const s=n.toFixed(1);return TL(s.replace('.',','),s)};
let uid=0;
const view=(v,b='')=>{const r=open(v),x=line(r.id),w=who(r.id,x),L=TL(0,1),old=Math.floor(r.k/8)!=G.area,said=r.a==1?RVK[x.s<4?0:1][r.id%6][L]:r.a?x.r[L]:'';
 return`<div class="rv"><svg class="hd" viewBox="-20 -20 40 40" aria-hidden="true">${FIG.head(w.fig,18,['#8fd0ea','#ffd34d','#bfe3a8','#f7a8b8','#d3a6ee','#ffc79a'][r.id%6],'rv'+uid++)}<circle r="18" fill="none" stroke="#2b1a2e" stroke-width="2.200"/></svg><div><b>${esc(w.n)}</b> ${stars(r.s)}<small>${old?TL('Από: ','From: '):''}${esc(shopN(r.k))}</small><p>${esc(x.x[L])}</p>${said?`<div class="ans"><b>${TL('Εσύ:','You:')}</b> ${esc(said)}</div>`:''}${b}</div></div>`};
/* ---- the button ---- */
const B=$('#rvbtn');B.innerHTML=PAD+'<b></b><i class="dot" hidden>!</i>';
function btn(){const n=G.rv.l.length;B.hidden=!n;$('#hud').classList.toggle('rvs',!!n);if(!n)return;const s=dec(RVA),b=B.querySelector('b');if(b.textContent!=s)b.textContent=s;B.querySelector('.dot').hidden=!G.rv.w;B.setAttribute('aria-label',TL('Κριτικές πελατών','Customer reviews')+': '+s)}
/* ---- one has just come: a card at the bottom of the street for a few seconds ---- */
let pop=null;
function card(v){hide();const e=pop=document.createElement('button');e.className='rvp';e.innerHTML=view(v);e.onclick=()=>{hide();G.rv.w=Math.max(0,G.rv.w-1);ask(v,shut)};$('#app').append(e);$('#app').style.setProperty('--rvp',82+e.offsetHeight+'px');$('#app').classList.add('rvon');GAME.SND.bell();GAME.talk(x=>x.talkT=Math.max(x.talkT,10));setTimeout(()=>{if(pop==e)hide()},8000)}
function hide(){if(pop){pop.remove();pop=null;$('#app').classList.remove('rvon')}}
setInterval(()=>{if(pop&&(!$('#modal').hidden||GAME.st().tab!='hill'))hide()},300);
/* ---- the list ---- */
let shown=20,only=0;
function list(){const R=G.rv,all=R.l,wait=all.filter(v=>v%4==0).length,l=(only?all.filter(v=>v%4==0):all).slice().reverse();R.w=0;btn();
 modal(`<h2>${TL('Κριτικές πελατών','Customer reviews')}</h2><div class="avg">${dec(RVA)} ${stars(Math.round(RVA))}</div><p>${TL('Από '+(all.length==1?'μία κριτική':GAME.num(all.length)+' κριτικές')+'. Κέρδη +'+dec(rvBonus()*100)+'%. Απάντησε και μάζεψε αστέρια!','From '+(all.length==1?'one review':GAME.num(all.length)+' reviews')+'. Earnings +'+dec(rvBonus()*100)+'%. Answer and collect stars!')}</p><div class="seg">${[[0,TL('Όλες','All')],[1,TL('Χωρίς απάντηση','No answer yet')+' ('+wait+')']].map(([k,s])=>`<button data-o="${k}" class="${k==only?'on':''}" aria-pressed="${k==only}">${s}</button>`).join('')}</div><div class="rvl" tabindex="0">${l.slice(0,shown).map(v=>view(v,v%4==0?`<button class="btn c" data-r="${v}">${TL('Απάντησε','Answer')}</button>`:'')).join('')||`<p>${all.length?TL('Τις απάντησες όλες!','You have answered them all!'):TL('Καμία κριτική ακόμα. Οι πελάτες το σκέφτονται.','No reviews yet. The customers are thinking it over.')}</p>`}${l.length>shown?mbtn('mo',TL('Δείξε κι άλλες','Show more'),'w'):''}</div>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>{const w=b.querySelector('.rvl');
  on(b,{x:shut,mo:()=>{const y=w.scrollTop;shown+=20;list();$('.rvl').scrollTop=y}});b.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{only=+e.dataset.o;shown=20;list()});
  b.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>{const y=w.scrollTop;ask(+e.dataset.r,()=>{list();$('.rvl').scrollTop=y})})})}
/* ---- the answer ---- */
const price=()=>Math.min(G.cash,Math.max(rate(true)*60,10)),tipOf=()=>Math.max(rate(true)*300,G.run*.01,50);
function ask(v,back){const r=open(v),x=line(r.id),L=TL(0,1);if(r.a||!G.rv.l.includes(v))return back();const sad=r.s<4,c=price(),kindT=RVK[sad?0:1][r.id%6][L],B2=(k,s,h,w)=>`<button class="btn c ev ${w}" data-b="${k}"><span>${esc(s)}</span><small>${h}</small></button>`;
 modal(`<h2>${TL('Τι θα του πεις;','What will you say?').replace('του',x.g=='f'?'της':'του')}</h2>${view(v)}${B2('a',kindT,sad?TL('Κοστίζει ','Costs ')+eur(c)+TL(', γίνεται 4 ή 5 αστέρια',', becomes 4 or 5 stars'):TL('Δωρεάν, γίνεται 5 αστέρια','Free, becomes 5 stars'),'')}${B2('c',x.r[L],sad?TL('Ή θα γελάσει (5 αστέρια) ή θα θυμώσει (ένα λιγότερο)','Either a laugh (5 stars) or a sulk (one fewer)'):TL('Ίσως αφήσει φιλοδώρημα, ίσως τίποτα','Maybe a tip, maybe nothing'),'w')}${mbtn('x',TL('Άσ’ το για μετά','Leave it for later'),'w')}`,b=>{
  const end=(s,a,msg,ok,gain)=>{const i=G.rv.l.indexOf(v);if(i<0)return back();const n=G.rv.l[i]=box(r.id,r.k,s,a);rvSum();stat('rva');if(gain)earn(gain);GAME.SND[ok?'hire':'no']();btn();GAME.keep();modal(`<h2>${msg}</h2>${view(n)}${gain?`<div class="big">+${eur(gain)}</div>`:''}${mbtn('x','OK')}`,b=>on(b,{x:back}))};
  on(b,{x:back,a:()=>{if(sad){G.cash=Math.max(0,G.cash-c);const s=Math.random()<.5?4:5;end(s,1,TL('Μαλάκωσε!','All is forgiven!'),1)}else end(5,1,TL('Χάρηκε πολύ!','Delighted!'),1)},
   c:()=>{const good=Math.random()<.5;if(sad)good?end(5,2,TL('Έβαλε τα γέλια!','A good laugh!'),1):end(Math.max(1,r.s-1),3,TL('Δεν το βρήκε αστείο','Not amused'),0);else end(5,2,good?TL('Άφησε φιλοδώρημα!','Left a tip!'):TL('Χαμογέλασε','A smile'),1,good?tipOf():0)}})})}
B.onclick=()=>{hide();shown=20;only=0;list()};
rvSum();btn();
window.RVTEST={open,line,come:q=>come(q),next,list,ask,card,seen,who,set left(v){left=v}};
}

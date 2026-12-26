/* The player's own wrap: the blackboard on the pavement, the window where it is made and what everybody thinks of it. Ingredients and words are in special.js. */
'use strict';
(()=>{
const {modal,shut,mbtn,on,toast,TL,esc,name,LOOK,face}=GAME.ui,$=q=>document.querySelector(q);
const ready=()=>G.area>0||G.sold>0||G.s[1].n>0,NM=o=>o.n||TL('Η σπεσιαλιτέ','The special'),PT=[['απλή πίτα','plain pita'],['πίτα ολικής','brown pita'],['λαδόπιτα','oily pita'],['κυπριακή πίτα','Cypriot pita']],low=k=>i=>SPI[k][i][TL(0,1)].toLowerCase();
/* ---- the board: stands on 0,0, about 46 wide and 60 high ---- */
function board(o){const up=s=>s.normalize('NFD').replace(/[\u0300\u0301]/g,'').normalize('NFC').toUpperCase(),w=o?up(NM(o)).split(' '):TL(['ΦΤΙΑΞΕ','ΤΗ ΔΙΚΗ','ΣΟΥ'],['MAKE','YOUR','OWN']),l=[];
 for(const x of w){const p=l[l.length-1];if(p&&(p+' '+x).length<=9&&w.length>2)l[l.length-1]+=' '+x;else l.push(x)}const L3=l.slice(0,3),z=Math.min(L3.length>2?9.5:11.5,...L3.map(x=>76/Math.max(1,x.length)));
 return L('M-14 0L-9 -46M14 0L9 -46','#7a4a30',4)+R(-22,-60,44,48,'#2f4a40',2,2.4)+(o?T(0,-49,TL('ΣΗΜΕΡΑ','TODAY'),8,'#ffd34d'):'')+L3.map((x,i)=>T(0,(o?-36.5:-40)+(L3.length==1?4:L3.length==2?0:-2)+i*(o?9.5:10.5),x.replace(/&/g,'&amp;'),z,o?'#fff':'#ffd34d')).join('')}
function btn(){let b=$('#brd');const st=$('#fam')&&$('#fam').parentElement;if(!st)return;const show=ready();if(!show){b&&b.remove();return}if(!b){b=document.createElement('button');b.id='brd';b.onclick=()=>G.sp?look():make();st.append(b)}
 const nw=!G.sp,key=[G.lang,G.sp&&G.sp.n,SEA?1:0,nw].join('|');if(b.dataset.k==key)return;b.dataset.k=key;b.classList.toggle('sea',!!SEA);b.setAttribute('aria-label',TL('Η σπεσιαλιτέ σου','Your speciality'));const was=N;b.innerHTML=[0,1].map(n=>{N=n;return`<svg class="${n?'n':'d'}" viewBox="-24 -63 48 65" aria-hidden="true">${board(G.sp)}</svg>`}).join('')+(nw?'<b>!</b>':'');N=was}
const pic=o=>`<div class="spw"><svg viewBox="-100 -52 200 124" aria-hidden="true"><g transform="translate(0 6) scale(2.500)">${spWrap(o)}</g></svg></div>`;
function look(){const o=G.sp,c=Math.floor(o.c);
 modal(`<h2>${esc(NM(o))}</h2>${pic(o)}<p class="spi">${esc((s=>s[0].toUpperCase()+s.slice(1))([PT[o.p][TL(0,1)],low('m')(o.m),low('s')(o.s),...o.x.map(low('x'))].join(', ')+'.'))}</p>${spSays(o).map(l=>`<div class="say9"><div class="face">${face(l[0]>7?l[0]+1:l[0])}</div><span><b>${esc(name(l[0]>7?l[0]+1:l[0]))}</b>${esc(l[TL(2,3)])}</span></div>`).join('')}<p>${c?TL(c==1?'Τη ζήτησαν μία φορά.':`Τη ζήτησαν ${GAME.num(c)} φορές.`,c==1?'Asked for once.':`Asked for ${GAME.num(c)} times.`):TL('Μόλις μπήκε στο μενού.','Just added to the menu.')}</p><div class="two">${mbtn('y',TL('Άλλαξέ την','Change it'))}${mbtn('x',TL('Κλείσιμο','Close'),'w')}</div>`,b=>on(b,{y:make,x:shut}))}
/* ---- making it ---- */
let tab='m';
function make(){const o=G.sp?{...G.sp,x:[...G.sp.x]}:{n:'',p:0,m:0,s:0,x:[],c:0};tab='p';const TAB=[['p',TL('Πίτα','Pita')],['m',TL('Κρέας','Meat')],['s',TL('Σάλτσα','Sauce')],['x',TL('Έξτρα','Extras')]];
 modal(`<h2>${TL('Η σπεσιαλιτέ σου','Your speciality')}</h2><div id="spv"></div><label class="dl" for="spn">${TL('Πώς τη λένε;','What’s it called?')}</label><input id="spn" type="text" maxlength="16" autocomplete="off" spellcheck="false" placeholder="${TL('Η σπεσιαλιτέ','The special')}"><div class="seg" id="spt">${TAB.map(([k,s])=>`<button data-t="${k}">${s}</button>`).join('')}</div><div class="igs" tabindex="0"></div><p class="hint">${TL('Οι φίλοι σου τη βλέπουν όταν σε επισκέπτονται.','Your friends see it when they visit you.')}</p>${mbtn('y',TL('Στο μενού!','On the menu!'))}${mbtn('x',TL('Άκυρο','Cancel'),'w')}`,b=>{b.classList.add('spx');const I=b.querySelector('#spn'),V=b.querySelector('#spv'),W=b.querySelector('.igs');I.value=o.n;
  const sel=(k,i)=>k=='x'?o.x.includes(i):o[k]==i,mark=()=>W.querySelectorAll('button').forEach((e,i)=>e.setAttribute('aria-pressed',sel(tab,i))),
  grid=()=>{b.querySelectorAll('[data-t]').forEach(e=>{const y=e.dataset.t==tab;e.classList.toggle('on',y);e.setAttribute('aria-pressed',y)});W.innerHTML=SPI[tab].map((n,i)=>`<button data-i="${i}"><svg viewBox="-14 -14 28 27" aria-hidden="true">${SPD[tab][i]()}</svg>${n[TL(0,1)]}</button>`).join('');W.scrollTop=0;mark();
   W.querySelectorAll('button').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(tab=='x'){if(o.x.includes(i))o.x=o.x.filter(k=>k!=i);else if(o.x.length>2){GAME.SND.no();return toast(TL('Χωράνε ως τρία έξτρα','Up to three extras fit'))}else o.x.push(i)}else o[tab]=i;GAME.SND.tap();V.innerHTML=pic(o);mark()})};
  V.innerHTML=pic(o);grid();b.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{tab=e.dataset.t;GAME.SND.tap();grid()});I.oninput=()=>o.n=I.value;
  on(b,{x:()=>G.sp?look():shut(),y:()=>{G.sp=spOk({...o,c:G.sp?G.sp.c:0});GAME.keep();btn();GAME.SND.hire();look()}})})}
window.SPEC={btn,make,look,board};btn();setInterval(()=>{if(GAME.st().tab=='hill')btn()},1000);
})();

/* The street cat is yours: a tap opens her window. The first tap of a day strokes her: a new thought, and something she found (cats.js).
   Each different find is +1% earnings for good (logic.js); one we already have is sold for an hour of earnings.
   G.ct: n name, c collar, p days stroked, i finds so far, l diary [thought, time, find or -1, 1 when it was a double], oldest first. The day of the last stroke is G.st.cd. */
'use strict';
{
const {modal,shut,mbtn,on,toast,TL,esc,eur}=GAME.ui,$=q=>document.querySelector(q),two=s=>s.split('|')[TL(0,1)],any=a=>a[Math.floor(Math.random()*a.length)];
const COL=['#e8443a','#3477c6','#4fb865','#8a5fc0','#ff8a2a','#ff8cc3','#ffd34d','#2b1a2e'],DAYS=[2,7,25,75,200],KEEP=400,FLOOR=.1;
const MOOD=[['Σε αγνοεί.','She ignores you.'],['Σε έχει προσέξει. Δυστυχώς.','She has noticed you. Unfortunately.'],['Σε ανέχεται.','She puts up with you.'],['Σε θεωρεί έπιπλο. Χρήσιμο.','She sees you as furniture. Useful furniture.'],['Σε συμπαθεί. Θα το αρνηθεί.','She likes you. She will deny it.'],['Της ανήκεις.','You belong to her.']];
const hearts=()=>DAYS.filter(d=>G.ct.p>=d).length,nm=()=>G.ct.n||TL('Η γάτα του δρόμου','The street cat'),no=()=>dayNo(new Date(window.GDATE||Date.now())),due=()=>G.st.cd!=no()||!G.ct.p;   // stroked in 1.8 on the day of the update: she still brings the first find
const strokedToday=()=>G.st.cd==no();
const when=t=>new Date(t).toLocaleDateString(TL('el-GR','en-GB'),{day:'numeric',month:'short',year:'numeric'}),pic=(i,s='')=>`<svg viewBox="-18 -16 36 32" ${s} aria-hidden="true">${FINDS[i][4]()}</svg>`;
/* ---- the drawing: the cat, her collar and the cloud over her head ---- */
const collar=(k,f=1)=>L('M-5.200 -6.600q6.500 2.800 13.600 .4',INK,3.8)+L('M-5.200 -6.600q6.500 2.800 13.600 .4',COL[k]||COL[0],2.1)+C(2.5,-3.900,1.7,k==6?'#fff':'#ffd34d',.9);
const big=(x,y,z,mad)=>G_(x,y,cat(0,0)+collar(G.ct.c)+L('M2.300 -10.300h2.600',INK,1.1)+(mad?L('M-1 -15.600l3.200 1.200M8.200 -15.600l-3.200 1.200',INK,1.1):''),z);
/* gives [drawing, height] for a width of 330 */
function scene(txt,find,live){const [lines,y]=SHARE.text(txt,165,34,268,{z:17,f:'Txt',b:700,a:'middle',lh:22}),h=y+20,W=330,k=live&&innerHeight>=640?4:3,H=h+(k==4?138:112),n=9;let o='';
 const pts=[];for(let i=0;i<=n;i++)pts.push([20+i*(W-40)/n,12],[20+i*(W-40)/n,h]);for(let Y=26;Y<h;Y+=17)pts.push([14,Y],[W-14,Y]);
 for(const[r,c]of[[16,INK],[13.6,'#fff']]){o+=pts.map(([a,b])=>`<circle cx="${a.toFixed(1)}" cy="${b}" r="${r}" fill="${c}"/>`).join('');o+=`<rect x="14" y="10" width="${W-28}" height="${h-8}" rx="14" fill="${c}"/>`}
 o+=C(find!=null?112:176,h+27,7,'#fff',2.4)+C(find!=null?106:170,h+42,4.500,'#fff',2.2);
 const g=H-12;return[`<rect x="-200" y="${g-6}" width="800" height="60" fill="#dccbb0"/><path d="M-200 ${g-6}h800" stroke="${INK}" stroke-width="2.4"/>`+(live?(find!=null?G_(222,g-32,FINDS[find][4](),2.3):'')+`<g class="lc" data-x="${find!=null?96:160}" data-y="${g+2}" data-k="${k}" data-g="${live==2?1:0}"></g>`:find!=null?big(96,g+2,3,1)+G_(222,g-32,FINDS[find][4](),2.3):big(160,g+2,3,1))+o+lines,H]}
/* the same drawing with the cat alive (pussmove.js): she starts as soon as the window stands, and a tap on her is answered */
let LIVE=null;const wake=()=>{const e=document.querySelector('#modal .cwin svg');if(!e)return;LIVE=CATMOVE.live(e,COL[G.ct.c]||COL[0],MOTION.still);if(LIVE)e.onclick=()=>{GAME.SND.no();LIVE.tap()}};
const stage=(txt,find,id='')=>{const[d,h]=scene(txt,find,find!=null?1:2);queueMicrotask(wake);return`<div class="cwin"><svg viewBox="0 -8 330 ${h+8}" ${id} role="img" aria-label="${esc(txt)}">${d}</svg></div>`};
/* ---- sharing ---- */
function share(txt,find){const[d,h]=scene(txt,find),H=h+112,t=(s,y,z,c,f='Num')=>`<text x="165" y="${y}" font-family="${f}" font-weight="900" font-size="${z}" fill="${c}" text-anchor="middle">${esc(s)}</text>`;
 SHARE.send(`<svg viewBox="0 0 362 ${H}"><rect width="362" height="${H}" fill="#bfe3ee"/><g transform="translate(16 54)">${t(nm(),-16,25,'#e8443a')}${d}<rect x="-200" y="${h+2}" width="800" height="90" fill="#e8443a"/><path d="M-200 ${h+2}h800" stroke="${INK}" stroke-width="2.4"/>${t(TL('Ο Γύρος του Κόσμου','Gyros of the World'),h+36,20,'#fff')}</g></svg>`,362,H,TL('i-gata-mou','my-cat'),TL(`Τι σκέφτεται η γάτα μου για μένα: «${txt}»`,`What my cat thinks of me: “${txt}”`))}
/* ---- a new day: a thought she has not had yet (or the oldest one again), and a find ---- */
function thought(){const s=new Set(G.ct.l.map(x=>x[0])),l=CATT.map((_,i)=>i).filter(i=>!s.has(i));return l.length?any(l):G.ct.l[0][0]}
function find(){const have=new Set(G.ct.i),l=FINDS.map((_,i)=>i).filter(i=>!have.has(i));return l.length&&(!have.size||Math.random()<Math.max(FLOOR,l.length/FINDS.length))?any(l):any(G.ct.i)}
function stroke(){const T=G.ct,q=thought(),f=find(),dbl=T.i.includes(f)?1:0;let won=0;if(!strokedToday())stat('cat');G.st.cd=no();T.p++;if(dbl)won=GAME.paySec(3600);else T.i.push(f);T.l.push([q,Date.now(),f,dbl]);T.l=T.l.slice(-KEEP);GAME.SND[dbl?'buy':'hire']();GAME.award();GAME.keep();return{q,f,dbl,won}}
const last=()=>G.ct.l[G.ct.l.length-1];
/* ---- her window ---- */
let said='';
function open(){if(due()){const r=stroke();said='';sign();return gift(r)}said=two(any(CATA));home()}
function gift(r){const f=FINDS[r.f],th=two(CATT[r.q]);
 modal(`<h2>${esc(nm())}</h2>${stage(th)}<div class="gft">${pic(r.f)}<span><b>${esc(TL(f[0],f[1]))}</b>${esc(r.dbl?two(CATD[G.ct.p%CATD.length]):TL(f[2],f[3]))}</span></div><div class="big">${r.dbl?'+'+eur(r.won):TL('+1% για πάντα','+1% for good')}</div><p>${r.dbl?TL('Το είχες ήδη. Κάποιος το αγόρασε με μία ώρα κέρδη.','You already had it. Someone bought it for an hour of earnings.'):TL(`Στο ράφι: ${G.ct.i.length} από ${FINDS.length}. Η γάτα σου: +${G.ct.i.length}% στα κέρδη.`,`On the shelf: ${G.ct.i.length} of ${FINDS.length}. Your cat: +${G.ct.i.length}% earnings.`)}</p>${mbtn('s',TL('Στείλε τη σκέψη της','Send her thought'),'w')}${mbtn('x',r.dbl?TL('Εντάξει','OK'):TL('Στο ράφι!','On the shelf!'))}`,b=>on(b,{s:()=>share(th),x:()=>{said=th;home()}}))}
function home(){const q=last(),n=hearts(),t=said||(q?two(CATT[q[0]]):two(CATA[0]));
 modal(`<h2>${esc(nm())}</h2>${stage(t)}<div class="hrt" role="img" aria-label="${n}/5">${DAYS.map((_,i)=>`<svg viewBox="-13 -12 26 24" aria-hidden="true">${P('M0 10Q-12 1 -11 -5 -9 -10 -4 -9 -1 -8 0 -5 1 -8 4 -9 9 -10 11 -5 12 1 0 10z',i<n?'#e8443a':'#e8dcc8',1.8)}</svg>`).join('')}</div><p><b>${TL(...MOOD[n])}</b><br>${TL(`Κέρδη από τη γάτα: +${G.ct.i.length}%.`,`Earnings from the cat: +${G.ct.i.length}%.`)} ${TL('Αύριο θα σου φέρει κάτι.','She will bring you something tomorrow.')}</p>${mbtn('f',TL(`Το ράφι της: ${G.ct.i.length} από ${FINDS.length}`,`Her shelf: ${G.ct.i.length} of ${FINDS.length}`))}<div class="two">${mbtn('d',TL('Ημερολόγιο','Diary'),'w')}${mbtn('s',TL('Κοινοποίηση','Share'),'w')}</div><div class="two">${mbtn('n',TL('Όνομα, κολάρο','Name, collar'),'w')}${mbtn('x',TL('Κλείσιμο','Close'),'w')}</div>`,b=>on(b,{f:shelf,d:()=>diary(30),s:()=>share(t),n:dress,x:shut}))}
/* ---- the shelf ---- */
function shelf(sel){const s=new Set(G.ct.i),k=Number.isInteger(sel)?sel:-1;
 modal(`<h2>${TL('Το ράφι της','Her shelf')}</h2><p class="shs">${k>=0?`<b>${esc(TL(FINDS[k][0],FINDS[k][1]))}</b><br>${esc(TL(FINDS[k][2],FINDS[k][3]))}`:`<b>${G.ct.i.length} ${TL('από','of')} ${FINDS.length} · +${G.ct.i.length}%</b><br>${TL('Πάτα κάτι, για να δεις τι σκέφτηκε.','Tap something to see what she thought.')}`}</p><div class="shf">${FINDS.map((f,i)=>s.has(i)?`<button data-i="${i}"${i==k?' class="on"':''} aria-label="${esc(TL(f[0],f[1]))}">${pic(i)}</button>`:'<i>?</i>').join('')}</div>${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>{on(b,{x:home});const G_=b.querySelector('.shf');b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>{const i=+e.dataset.i,f=FINDS[i];GAME.SND.tap();b.querySelectorAll('.shf .on').forEach(x=>x.classList.remove('on'));e.classList.add('on');b.querySelector('.shs').innerHTML=`<b>${esc(TL(f[0],f[1]))}</b><br>${esc(TL(f[2],f[3]))}`})})}
/* ---- the diary: everything she thought about us, newest first; a tap makes a picture of it ---- */
function diary(n){const l=G.ct.l.slice().reverse();
 modal(`<h2>${TL('Τι σκέφτηκε για σένα','What she thought of you')}</h2><div class="dry">${l.slice(0,n).map((x,i)=>`<button data-i="${i}"><small>${when(x[1])}</small>${esc(two(CATT[x[0]]))}${x[2]>=0?pic(x[2]):''}</button>`).join('')}${l.length>n?mbtn('m',TL('Παλιότερες','Older ones'),'w'):''}</div>${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>{on(b,{x:home,m:()=>{const y=b.querySelector('.dry').scrollTop;diary(n+60);const d=$('#modal .dry');if(d)d.scrollTop=y}});b.querySelectorAll('.dry [data-i]').forEach(e=>e.onclick=()=>{GAME.SND.tap();page(l[+e.dataset.i],n)})})}
function page(x,n){const t=two(CATT[x[0]]),f=FINDS[x[2]];modal(`<h2>${when(x[1])}</h2>${stage(t,f?x[2]:null)}${f?`<p>${TL('Εκείνη τη μέρα έφερε: ','That day she brought: ')}<b>${esc(TL(f[0],f[1]))}</b></p>`:''}${mbtn('s',TL('Κοινοποίηση','Share'))}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>on(b,{s:()=>share(t,f?x[2]:null),x:()=>diary(n)}))}
/* ---- name and collar ---- */
function dress(){let c=G.ct.c;modal(`<h2>${TL('Όνομα και κολάρο','Name and collar')}</h2><label class="ctl">${TL('Όνομα','Name')}<input id="ctn" maxlength="14" autocomplete="off" value="${esc(G.ct.n)}" placeholder="${TL('Μπιφτέκι','Meatball')}"></label><span class="ctl">${TL('Κολάρο','Collar')}</span><div class="cls">${COL.map((k,i)=>`<button data-c="${i}" style="background:${k}"${i==c?' class="on"':''} aria-label="${TL('Κολάρο','Collar')} ${i+1}"></button>`).join('')}</div>${mbtn('y',TL('Έτοιμο','Done'))}${mbtn('x',TL('Άκυρο','Cancel'),'w')}`,b=>{b.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{c=+e.dataset.c;GAME.SND.tap();b.querySelectorAll('.cls .on').forEach(x=>x.classList.remove('on'));e.classList.add('on')});
 on(b,{x:home,y:()=>{G.ct.n=catName($('#ctn').value);G.ct.c=c;GAME.keep();GAME.rebuild();home()}})})}
/* ---- on the street: her name, and a red dot when she has something today ---- */
function sign(){const b=$('#puss');if(!b)return;const k=(due()?1:0)+G.ct.n+G.lang;if(b.dataset.k==k)return;b.dataset.k=k;b.innerHTML=(due()?'<b>!</b>':'')+(G.ct.n?`<i>${esc(G.ct.n)}</i>`:'');b.setAttribute('aria-label',nm())}
window.CAT={live:()=>LIVE,open,sign,col:()=>COL[G.ct.c]||COL[0],state:()=>({due:due(),hearts:hearts()})};
sign();GAME.rebuild();setInterval(()=>{if(!document.hidden)sign()},3000);
}

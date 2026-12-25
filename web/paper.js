/* The Sunday paper: one front page a week with a made-up story and the player's own numbers, and a special edition after every trip. The words are in papers.js.
   G.np: n issues so far, w the Sunday of the last one (day number), a the place it was printed in, u 1 while the newest is unread, l the last eight,
   b what was true at the last issue: [earned, recipes, locals, place in the crew, earned the week before, reviews]. */
'use strict';
(()=>{
const {modal,shut,mbtn,on,toast,TL,esc,eur,pn,to}=GAME.ui,$=q=>document.querySelector(q),B=$('#press'),T=SHARE.text,W=340;
const two=s=>s.split('~')[TL(0,1)],num=n=>GAME.num(n,1),clock=()=>today();
const sunday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-x.getDay());return x};
const ready=()=>G.area>0||G.sold>0||G.s[1].n>0,locals=()=>G.al.reduce((s,_,i)=>s+alN(i),0),standing=()=>window.PALS&&PALS.rank()||null;
const base=(was)=>{const r=standing();return[G.life,allRec(),locals(),r?r.r:0,was,G.rv.l.length]};
const season=t=>{const m=new Date(t).getMonth();return m<2||m==11?0:m<5?1:m<8?2:3};
/* ---- printing ---- */
function print(x){let P=G.np;const day=x?clock():sunday(clock());const old=P.b,gain=Math.max(0,G.life-old[0]),n=P.n+1,mine=G.s.map((s,i)=>s.n?i:-1).filter(i=>i>=0),S=PAPER.st.length,r=standing();
 let k=0,b=7,v=0,p='';if(!x&&P.n&&old[4]>0)k=gain>old[4]*1.15?1:gain<old[4]*.85?2:3;
 if(r&&(r.up||r.dn)){b=r.r==1?0:old[3]&&r.r<old[3]?1:old[3]&&r.r>old[3]?2:3;v=r.r;p=b==0||b==1?r.dn||r.up:r.up}
 else if(P.n&&locals()>old[2]){b=4;v=locals()-old[2]}else if(P.n&&allRec()>old[1]){b=5;v=allRec()-old[1]}else if(allRec()>0){b=6;v=allRec()}
 /* the worst review since the last issue */
 const rv=G.rv.l.slice(P.n?Math.min(old[5],G.rv.l.length):0).filter(z=>Math.floor(Math.floor(z/24)%192/8)==G.area||!x),low=rv.length?rv.reduce((a,z)=>Math.floor(z/4)%6<Math.floor(a/4)%6?z:a):-1;
 const i=x?0:mine[(n*5)%Math.max(1,mine.length)]||0,a=x?G.area-1:G.area,ph=x&&G.ph[a];
 P.l=[...P.l,{n,t:day.getTime(),x:x?1:0,h:(n*37+G.t0%S)%S|0,a,i,d:x?ph&&ph.d||null:G.dc[i]||null,e:x?ph?ph.e:0:P.n?gain:G.life,k,b,v,p,r:x?-1:low,w:season(day)*6+n%6,q:(n*7+3)%PAPER.ad.length,m:x&&ph?Math.min(99,ph.n):0}].slice(-8);
 P.n=n;P.u=1;P.a=G.area;if(!x){P.w=dayNo(day);P.b=base(P.n>1?gain:0)}else P.b[0]=Math.max(P.b[0],0);GAME.keep();btn()}
/* ---- the page as one drawing ---- */
const MONEY=()=>[[TL('Ταμείο','The till'),TL('Από την πρώτη μέρα μπήκαν #. Η Χαρά τα μέτρησε δύο φορές.','Since day one, # has come in. Hara counted it twice.')],[TL('Ρεκόρ στο ταμείο','Record takings'),TL('Από το προηγούμενο φύλλο μπήκαν #. Η Χαρά ζήτησε μεγαλύτερο συρτάρι.','Since the last issue, # has come in. Hara wants a bigger drawer.')],[TL('Ήσυχο ταμείο','A quiet till'),TL('Μπήκαν #, λιγότερα από πριν. Ο Στέλιος κατηγορεί τον καιρό.','# came in, less than before. Stelios blames the weather.')],[TL('Σταθερό ταμείο','A steady till'),TL('Μπήκαν #, όπως και πριν. Η Χαρά βαριέται να τα μετράει.','# came in, same as before. Hara is bored of counting.')]];
const SIDE=(b,v,p)=>[[TL('Πρώτη θέση!','First place!'),TL(`Είμαστε μπροστά στην παρέα. Πίσω μας, με κιάλια: ${p}.`,`We lead the crew. Behind us, with binoculars: ${p}.`)],[TL('Ανεβαίνουμε','On the way up'),TL(`Φτάσαμε στη θέση ${v} της παρέας. Μας κοιτάει την πλάτη: ${p}.`,`We reached place ${v} in the crew. Now looking at our backs: ${p}.`)],[TL('Μας πέρασαν','Overtaken'),TL(`Πέσαμε στη θέση ${v} της παρέας. Μπροστά μας χορεύει: ${p}.`,`We slipped to place ${v} in the crew. Dancing in front of us: ${p}.`)],[TL('Η παρέα','The crew'),TL(`Θέση ${v}. Αμέσως μπροστά μας: ${p}. Για πόσο ακόμα;`,`Place ${v}. Right in front of us: ${p}. For how long?`)],
 [TL('Γνωριμίες','New faces'),v==1?TL('Γνωρίσαμε έναν ντόπιο. Μας είπε τη ζωή του. Όλη.','We met one local, who told us his life story. All of it.'):TL(`Γνωρίσαμε ${num(v)} ντόπιους. Όλοι έχουν άποψη για το τζατζίκι.`,`We met ${num(v)} locals. They all have views on the tzatziki.`)],[TL('Η κουζίνα','The kitchen'),v==1?TL('Μία καινούρια συνταγή. Η Τασούλα την κρύβει κάτω από το στρώμα.','One new recipe. Tasoula hides it under the mattress.'):TL(`${num(v)} καινούριες συνταγές. Η Τασούλα τις κρύβει κάτω από το στρώμα.`,`${num(v)} new recipes. Tasoula hides them under the mattress.`)],[TL('Η κουζίνα','The kitchen'),TL(`Το τετράδιο της Τασούλας έχει φτάσει τις ${num(v)} συνταγές.`,`Tasoula’s notebook has reached ${num(v)} recipes.`)],[TL('Ήσυχη γειτονιά','A quiet street'),TL('Δεν έγινε τίποτα. Η κυρα-Βάσω το αρνείται.','Nothing happened. Kyra-Vaso denies it.')]][b];
function page(o){const s=[],add=([d,y])=>{s.push(d);return y},line=(y,w=1.4)=>s.push(`<path d="M12 ${y}H${W-12}" stroke="${INK}" stroke-width="${w}"/>`),I=W-24;let y;
 const st=PAPER.st[o.h],[h,l]=o.x?[TL('Φύγαμε για ','Off to ')+to(Math.min(AREAS_N-1,o.a+1))+TL('! Η καντίνα πήρε μπρος','! The food truck is on the move'),o.m?TL(o.m==1?'Μετά από μία μέρα η οικογένεια μαζεύει τις σούβλες. Όλη η γειτονιά κουνάει μαντίλια.':`Μετά από ${o.m} μέρες η οικογένεια μαζεύει τις σούβλες. Όλη η γειτονιά κουνάει μαντίλια.`,`After ${o.m} day${o.m==1?'':'s'} the family is packing the skewers. The whole neighbourhood is waving.`):TL('Η οικογένεια μαζεύει τις σούβλες. Όλη η γειτονιά κουνάει μαντίλια.','The family is packing the skewers. The whole neighbourhood is waving.')]:two(st).split('|');
 s.push(T(o.x?TL('ΕΚΤΑΚΤΟ','SPECIAL'):TL('Φύλλο ','Issue ')+o.n,12,25,100,{z:12,b:700,c:o.x?'#d0202a':INK})[0],T(pn(o.a),12,40,96,{z:11.5})[0],`<text x="${W/2}" y="39" text-anchor="middle" font-family="Num" font-weight="900" font-size="35" fill="${INK}">${TL('Ο ΓΥΡΟΣ','THE GYROS')}</text>`);
 const D=new Date(o.t);s.push(T(D.toLocaleDateString(TL('el-GR','en-GB'),{weekday:'long'}),W-12,25,110,{z:12,b:700,a:'end'})[0],T(D.toLocaleDateString(TL('el-GR','en-GB'),{day:'numeric',month:'numeric',year:'numeric'}),W-12,40,110,{z:11.5,a:'end'})[0]);line(48,2.4);line(51.5,1);
 y=add(T(h,12,76,I,{f:'Num',z:24,lh:25}))+11;
 /* the picture: one of the player's shops and somebody passing by */
 const A=AREAS[o.a],n=o.n*7+o.h,P2=[{k:'bun',hair:'#ccc',shirt:'#c7304a'},{k:'cap',capc:'#3477c6',shirt:'#ffd34d'},{k:'long',hair:'#7b3f22',shirt:'#4fb865'},{k:'bald',mou:1,hair:'#8d8a96',shirt:'#7a8a55'},{hair:'#20151f',shirt:'#e8443a'},{k:'curl',hair:'#8a3a1c',shirt:'#5b8bd0'},{k:'yia',shirt:'#6a5a90'}],was=N,sh=SHD;N=0;SHD=0;
 s.push(`<rect x="12" y="${y}" width="${I}" height="136" fill="${mix(A.sky[1],'#e8dcc0',.45)}"/><svg x="13" y="${y+1}" width="${I-2}" height="134" viewBox="-80 -158 376 161" preserveAspectRatio="xMidYMax slice"><rect x="-90" y="-6" width="420" height="20" fill="${A.gr}"/>${shopArt(o.a,o.i,o.d).replace(/<circle class="smk".*?\/>/g,'')}${man(-34,2,P2[n%7])}${man(250,2,{...P2[(n+3)%7],arm:o.x?'wave':0})}</svg><rect x="12" y="${y}" width="${I}" height="136" fill="none" stroke="${INK}" stroke-width="2"/>`);N=was;SHD=sh;
 y=add(T(l,12,y+154,I,{z:14}))+11;line(y);const c=(I-14)/2,y0=y+19;
 const m=o.x?[TL('Τι αφήνουμε','What we leave'),o.e?TL(`Μαγαζιά που έβγαλαν ${eur(o.e)}, και έναν γείτονα που επιτέλους θα κοιμηθεί.`,`Shops that made ${eur(o.e)}, and a neighbour who will finally sleep.`):TL('Οκτώ μαγαζιά και έναν γείτονα που επιτέλους θα κοιμηθεί.','Eight shops and a neighbour who will finally sleep.')]:MONEY()[o.k],q=o.x?[TL('Τι μας περιμένει','What awaits us'),pn(Math.min(AREAS_N-1,o.a+1))+': '+AREAS[Math.min(AREAS_N-1,o.a+1)].sub[G.lang]+TL('. Ο Μπάμπης ξέρει ήδη κάποιον εκεί.','. Babis already knows a guy there.')]:SIDE(o.b,o.v,o.p);
 const col=(t,x)=>{const e=add(T(t[0],x,y0,c,{f:'Num',z:16.5,lh:17}));return add(T(t[1].replace('#',()=>eur(o.e)),x,e+17,c,{z:13}))};y=Math.max(col(m,12),col(q,26+c))+10;s.push(`<path d="M${W/2} ${y0-10}V${y-4}" stroke="${INK}" stroke-width="1"/>`);
 if(o.r>=0){const R=RVTEST,z=R.open(o.r),x=R.line(z.id),w=R.who(z.id,x);line(y);y=add(T(TL('Η κριτική της εβδομάδας','Review of the week'),12,y+19,I,{f:'Num',z:16.5}));y=add(T(/[«“]/.test(x.x[TL(0,1)])?x.x[TL(0,1)]:TL('«','“')+x.x[TL(0,1)]+TL('»','”'),12,y+17,I,{z:13}));y=add(T(w.n+', '+(z.s==1?TL('1 αστέρι','1 star'):z.s+TL(' αστέρια',' stars')),12,y+16,I,{z:12,b:700}))+10}
 const by=y;y=add(T(two(PAPER.we[o.w]),76,y+18,I-74,{z:13}));s.push(T(TL('ΚΑΙΡΟΣ','WEATHER'),20,by+18,60,{f:'Num',z:13})[0]);y=add(T(two(PAPER.ad[o.q]),76,y+19,I-74,{z:13}));const ay=y-(SHARE.wrap(two(PAPER.ad[o.q]),I-74,'500 13px Txt').length-1)*13*1.26;s.push(T(TL('ΑΓΓΕΛΙΑ','SMALL AD'),20,ay,60,{f:'Num',z:13})[0]);
 s.push(`<rect x="12" y="${by+3}" width="${I}" height="${y-by+6}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);const H=Math.ceil(y+20);
 return{H,svg:`<svg viewBox="0 0 ${W} ${H}" class="npg" role="img" aria-label="${esc([h,l,m.join(': '),q.join(': ')].join('. ').replace('#',eur(o.e)))}"><rect width="${W}" height="${H}" fill="#f6efdc"/>${s.join('')}</svg>`}}
/* ---- on the screen ---- */
let at=0;
function open(i){const P=G.np;if(!P||!P.l.length)return;at=i==null?P.l.length-1:i;if(at==P.l.length-1&&P.u){P.u=0;GAME.keep()}btn();const g=page(P.l[at]);
 modal(`<div class="npw" tabindex="0">${g.svg}</div><div class="npn">${P.l.length>1?`<button class="ar" data-g="-1" aria-label="${TL('Προηγούμενο φύλλο','Previous issue')}" ${at?'':'disabled'}>‹</button>`:''}${mbtn('sh',TL('Μοιράσου το','Share it'))}${P.l.length>1?`<button class="ar" data-g="1" aria-label="${TL('Επόμενο φύλλο','Next issue')}" ${at<P.l.length-1?'':'disabled'}>›</button>`:''}</div>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>{on(b,{x:shut,sh:()=>SHARE.send(g.svg.replace(' class="npg"',''),W,g.H,'gyros-news-'+P.l[at].n,TL('Εφημερίδα «Ο Γύρος»','“The Gyros” newspaper'))});b.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{GAME.SND.tap();open(at+ +e.dataset.g)})})}
B.innerHTML=`<svg viewBox="-13 -13 26 26" aria-hidden="true"><path d="M-10 -9h16v18h-14q-2 0-2-2z" fill="#fff" stroke="#2b1a2e" stroke-width="2" stroke-linejoin="round"/><path d="M6 -4h4v11q0 2-2 2t-2-2z" fill="#e4d3bd" stroke="#2b1a2e" stroke-width="2" stroke-linejoin="round"/><path d="M-7 -5.500h10" stroke="#e8443a" stroke-width="2.600"/><path d="M-7 -1h4M-7 2.500h4M-7 6h10M0 -1h3M0 2.500h3" stroke="#2b1a2e" stroke-width="1.500"/></svg><i class="dot" hidden>!</i>`;
function btn(){B.hidden=GAME.st().tab!='hill'||!G.np||!G.np.l.length;if(B.hidden)return;B.querySelector('.dot').hidden=!G.np.u;B.setAttribute('aria-label',TL('Η εφημερίδα της Κυριακής','The Sunday paper'))}
B.onclick=()=>open();
/* ---- when it comes out: on Sunday, or on opening the game after one; the special edition a little after the trip ---- */
let calm=0;
function tick(){btn();if(document.hidden)return;if(!ready())return;if(!G.np){const s=sunday(clock());if(dayNo(s)==dayNo(clock()))s.setDate(s.getDate()-7);G.np={n:0,w:dayNo(s),a:G.area,u:0,l:[],b:base(0)};GAME.keep()}
 calm=GAME.free()&&!document.querySelector('#nyo>*')&&!GAME.talk(x=>x.talking)?calm+1:0;if(calm<12)return;
 if(dayNo(sunday(clock()))>G.np.w)print(0);else if(G.np.a<G.area&&G.sto>G.area&&calm>40)print(1);else{G.np.a=Math.max(G.np.a,0);return}
 calm=0;GAME.SND.bell();open()}
setInterval(tick,1000);btn();
window.PAPERS={btn,open,page,print,tick,sunday,set calm(v){calm=v}};
})();

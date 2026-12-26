/* Screens, taps, saving and the clock. Rules are in logic.js, words in text.js, pictures in art.js. */
'use strict';
{
const $=q=>document.querySelector(q),KEY='gyros1',app=$('#app'),wrap=$('#hillwrap'),side=$('#hillside');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LOOK=[{k:'cap',capc:'#e8443a',shirt:'#4fb865',bg:'#bfe3a8'},{k:'cap',shirt:'#e8443a',bg:'#9fd8d2'},{k:'yia',shirt:'#6a5a90',bg:'#f7a8b8'},{k:'bald',mou:1,hair:'#6b5560',shirt:'#7a8a55',bg:'#ffd34d'},{k:'bun',hair:'#8d8a96',shirt:'#3477c6',bg:'#ffc79a'},{k:'long',hair:'#e0b040',shirt:'#ff5fa2',bg:'#d3a6ee'},{hair:'#20151f',shirt:'#fff',bg:'#8fd0ea'},{k:'curl',hair:'#8a3a1c',shirt:'#e8443a',bg:'#ffe08a'},,{k:'long',hair:'#4a2618',shirt:'#c7566b',apron:1,bg:'#ffd0c0'},{k:'',mou:1,hair:'#5a4030',shirt:'#3477c6',hd:'helm2',capc:'#ffd34d',bg:'#cfe3f5'}];
const face=(o,bg,look)=>`<svg viewBox="0 0 82 92" aria-hidden="true"><rect width="82" height="92" fill="${bg}"/>${G2(41,118,man(0,0,{...o,acc:look||'',hat:o.nox?o.hat:SEA?SEA.hat:''}),1.95)}</svg>`;
const sn=i=>G.area?AREAS[G.area].shops[i][G.lang]:t('shops')[i],pn=a=>AREAS[a][G.lang];
const name=i=>t('names')[i];
/* the name after «για»: ο Βόλος, για Βόλο */
const to=a=>G.lang=='el'?pn(a).replace(/ος$/,'ο'):pn(a);
const eye=window.IntersectionObserver&&new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('off',!x.isIntersecting)));   // floors off the screen stand still
const STEP=188,TOP=392,ROAD=276;let awNew=0,tab='hill',isN=null,els=[],last=performance.now(),evAt=70,ev=null,evLeft=0,popAt=[],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- saving ---- */
const pack=()=>{G.at=Date.now();return JSON.stringify(G)};
/* what we treated friends to: [friend, when, place*8+shop] */
const palGifts=l=>(Array.isArray(l)?l:[]).filter(x=>Array.isArray(x)&&/^[A-Z2-9]{8}$/.test(x[0])&&x[1]>0&&x[1]<9e15&&Number.isInteger(x[1])&&Number.isInteger(x[2])&&x[2]>=0&&x[2]<AREAS_N*8).slice(-7).map(x=>[x[0],x[1],x[2]]);
const newsOk=l=>(Array.isArray(l)?l:[]).filter(x=>Array.isArray(x)&&x[2]>0&&isFinite(x[2])&&(x[0]=='w'?AWARDS.some(a=>a.id===x[1]):Number.isInteger(x[1])&&x[1]>=0&&(x[0]=='a'||x[0]=='m'?x[1]<AREAS_N:x[0]=='l'&&x[1]<1100&&x[1]%100<=LVMAX))).slice(0,5).map(x=>[x[0],x[1],x[2]]);
let wiped=0;const save=()=>{if(!wiped)try{localStorage.setItem(KEY,pack())}catch(e){}};
function read(txt){const o=JSON.parse(txt),f=fresh();if(!o||o.v!==1||!Array.isArray(o.s)||o.s.length!=SHOPS.length)throw 0;
 const nn=(x,d)=>typeof x=='number'&&isFinite(x)&&x>=0?Math.min(x,BIG):d;
 for(const k of['cash','run','life','rec','sold','all','tod','at','play','ev','tut','taps','alife','arec'])f[k]=nn(o[k],f[k]);
 f.all=Math.min(f.all,ALLUP.length);f.s=o.s.map(s=>({n:Math.min(5e3,Math.floor(nn(s.n,0))),p:Math.min(nn(s.p,0),1),on:s.on?1:0,m:s.m?1:0,u:Math.min(nn(s.u,0),TIERS.length)}));
 f.boost=(Array.isArray(o.boost)?o.boost:[]).filter(b=>nn(b.m,0)&&nn(b.left,0)).map(b=>({m:b.m,left:Math.min(b.left,b.y?3600:300),...(b.r?{r:1}:{}),...(b.y?{y:1}:{})}));
 f.lv=SHOPS.map((_,i)=>Math.min(LVMAX,Math.floor(nn((o.lv||[])[i],0))));f.ach=(Array.isArray(o.ach)?o.ach:[]).filter((a,i,l)=>AWARDS.some(x=>x.id===a)&&l.indexOf(a)==i);
 f.seen=(Array.isArray(o.seen)?o.seen:[]).filter((a,i,l)=>EVENTS.some(x=>x.id===a)&&l.indexOf(a)==i);f.nx=(Array.isArray(o.nx)?o.nx:[]).filter(x=>x&&EVENTS.some(e=>e.id===x.id)).map(x=>({id:x.id,at:nn(x.at,0)}));f.rc=(Array.isArray(o.rc)?o.rc:[]).filter(x=>typeof x=='string').slice(-6);
 for(const k of['up','party','cat','hide','bad','night','away','rec','gift','crew','tr','tg','vis','rva','dec',...SEASONS.map(s=>'g_'+s.id)])if(o.st&&nn(o.st[k],0))f.st[k]=o.st[k];if(!o.st)f.st.rec=f.rec;f.area=Math.min(AREAS_N-1,Math.floor(nn(o.area,0)));if(o.alife===undefined){f.alife=f.life;f.arec=f.st.rec||0}
 if(o.pal&&/^[A-Z2-9]{12}$/.test(o.pal.c)&&/^[A-Z2-9]{8}$/.test(o.pal.i)&&typeof o.pal.n=='string'&&o.pal.n.trim())f.pal={c:o.pal.c,i:o.pal.i,n:o.pal.n.slice(0,14),h:o.pal.h?1:0,f:FIG.ok(o.pal.f)?o.pal.f:FIG.of(o.pal.i),v:o.pal.v==1||o.pal.v==2?o.pal.v:0,fs:nn(o.pal.fs,0),s:palGifts(o.pal.s),gd:nn(o.pal.gd,0),gn:nn(o.pal.gn,0),got:(Array.isArray(o.pal.got)?o.pal.got:[]).filter(x=>typeof x=='string'&&/^[A-Z2-9]{8}\d{1,16}$/.test(x)).slice(-80),hs:nn(o.pal.hs,0)%2**28};if(f.pal&&f.pal.s.length>(f.st.tr||0))f.st.tr=f.pal.s.length;     // until 1.1.8 the count of treats was lost when the game closed
 f.ny=Math.floor(nn(o.ny,0));f.ta=nn(o.ta,0);f.ph=photosOk(o.ph,f.area);f.np=paperOk(o.np);f.dc=dcOk(o.dc);if(o.rv&&Array.isArray(o.rv.l)){const N=RVT.split('\n').length,was=new Set;f.rv={l:o.rv.l.filter(v=>{if(!Number.isInteger(v)||v<0)return 0;const id=Math.floor(v/4608),s=Math.floor(v/4)%6;if(id>=N||!s||was.has(id))return 0;was.add(id);return 1}),d:typeof o.rv.d=='string'?o.rv.d.slice(0,20):'',n:Math.floor(nn(o.rv.n,0)),w:Math.floor(nn(o.rv.w,0))}}
 if(!o.rk&&f.area)f.rec+=300+110*f.area;     // before 0.9.8 recipes were lost on the way; places now count on them
 if(o.rs&&typeof o.rs=='object')for(const k of['c','w','f','k','p','v'])if(nn(o.rs[k],0))f.rs[k]=o.rs[k];if(o.rs&&typeof o.rs.day=='string')f.rs.day=o.rs.day.slice(0,20);f.sto=Math.min(25,Math.floor(nn(o.sto,0)));for(const k of['day','sun','gift'])if(typeof o[k]=='string')f[k]=o[k].slice(0,20);
 f.lx=[0,1].map(i=>Math.min(LVMAX,Math.floor(nn((o.lx||[])[i],0))));f.ab=o.ab===0?0:1;f.met=o.met?1:0;f.hi=(Array.isArray(o.hi)?o.hi:[]).filter(x=>/^(\d_\d+|f_[a-z]+_[a-z]{2}\d)$/.test(x)).slice(-160);f.sa=nn(o.sa,0);
 f.el=(Array.isArray(o.el)?o.el:[]).filter((x,j,l)=>x&&SHOPS[x.i]&&f.s[x.i].n&&l.findIndex(y=>y&&y.i==x.i)==j).slice(0,2).map(x=>({i:x.i,w:Math.min(ELW,nn(x.w,0)),b:Math.min(32400,nn(x.b,0))}));
 {const g=G;G=f;f.tip=Array.isArray(o.tip)?o.tip.filter((x,j,l)=>TIPS.some(y=>y.id===x)&&l.indexOf(x)==j):TIPS.filter(y=>y.did()).map(y=>y.id);G=g}
 f.t0=nn(o.t0,0)||Date.UTC(2026,11,22);f.nw=newsOk(o.nw);     // saves from before 1.1.4: the day the game first came out
 f.al=Array.isArray(o.al)?o.al.slice(0,f.area+1).map(x=>nn(x,0)&AL10):Array(f.area).fill(AL10);     // saves from before the album: the places already left count as met
 f.lang=o.lang=='en'?'en':'el';f.snd=o.snd?1:0;f.amb=o.amb===0?0:1;f.vo=o.vo===0?0:1;if([1,10,100,'next','max'].includes(o.buy))f.buy=o.buy;return f}

/* ---- sound ---- */
let ac;const tone=(f,d=.09,ty='triangle',v=.09,at=0)=>{if(!G.snd||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)};
const SND={tap:()=>tone(240+Math.random()*50,.06),buy:()=>{tone(520,.08);tone(780,.12,'triangle',.09,.06)},hire:()=>[392,494,587,784].forEach((f,i)=>tone(f,.16,'triangle',.1,i*.08)),mile:()=>[587,740,880].forEach((f,i)=>tone(f,.14,'square',.035,i*.07)),bell:()=>{tone(880,.3,'sine',.12);tone(1174,.4,'sine',.1,.16)},no:()=>tone(150,.1,'sawtooth',.04)};
/* sound starts with the game where the phone allows it (the Android app does); a browser waits for the first touch */
const wake=()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();ac.onstatechange=()=>{try{ambTick()}catch(e){}}}if(ac.state!='running'&&!document.hidden)ac.resume().catch(()=>{})}catch(e){}};
addEventListener('pointerdown',wake);

/* ---- small helpers ---- */
const zoom=()=>{const w=Math.min(innerWidth,480,innerHeight*.66),z=Math.max(.7,w/412);app.style.zoom=z;app.style.height=innerHeight/z+'px';app.dataset.z=z;if(w<innerWidth-1){app.style.left='50%'}};
const lift=()=>{$('#toast').style.bottom=document.querySelector('.say3:not(.out)')?'216px':''};let tt;const toast=s=>{lift();$('#toast').innerHTML='<span></span>';$('#toast span').textContent=s;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',2600)};
const pop=(i,txt,big)=>{if(tab!='hill'||!$('#modal').hidden)return;const y=side.offsetHeight-ROAD-STEP*(i+1)+56-wrap.scrollTop;if(y<96||y>wrap.clientHeight)return;const e=document.createElement('div');e.className='pop'+(big?' big':'');e.textContent=txt;e.style.left=(i%2?300:110)+(Math.random()*50-25)+'px';e.style.top=y+'px';$('#fx').append(e);setTimeout(()=>e.remove(),1100)};
let focusBack;
function modal(html,bind){const m=$('#modal');focusBack=focusBack||document.activeElement;m.innerHTML=`<div class="box" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;m.hidden=false;for(const h of m.querySelectorAll('h2'))for(let z=24;z>13&&h.scrollWidth>h.clientWidth;)h.style.fontSize=--z+'px';m.firstChild.focus();bind&&bind(m.firstChild)}
const shut=()=>{stoHush();$('#modal').hidden=true;$('#modal').innerHTML='';focusBack&&focusBack.isConnected&&focusBack.focus();focusBack=null};
const mbtn=(id,s,c='')=>`<button class="btn c ${c}" data-b="${id}">${esc(s)}</button>`;
const on=(box,o)=>{for(const k in o){const b=box.querySelector(`[data-b="${k}"]`);if(b)b.onclick=o[k]}};

/* ---- the hill ---- */
const thumb=i=>`<svg viewBox="0 -150 214 156" aria-hidden="true">${i<0?G2(107,-64,pita(),2.4):shopArt(G.area,i,G.dc[i])}</svg>`;
function drawTer(i){const d=SHOPS[i],s=G.s[i],e=els[i],left=i%2==0,own=s.n>0;e.own=own;e.mv=null;
 e.el.innerHTML=[0,1].map(n=>`<svg class="${n?'n':'d'}" viewBox="0 -144 412 190" aria-hidden="true">${terrace(i,left,own,n,AREAS[G.area].gr,()=>shopArt(G.area,i,G.dc[i]))}</svg>`).join('')
  +(own?`<button class="hit" style="left:${left?4:194}px" aria-label="${esc(sn(i))}"></button>`+(G.el.some(x=>x.i==i&&x.w>0)?`<div class="fixer" style="left:${left?196:388}px">${fixer(1)}</div>`:''):'')
  +`<div class="board ${own?'':'lock'}" style="left:${left?234:28}px">${own?`<div class="h ${sn(i).length>13?'ll':sn(i).length>10?'l':''}"><span>${esc(sn(i))}</span><span class="q"></span></div><div class="bar"><i></i><b></b></div><div class="sub"></div><b class="volt" hidden></b>`:`<div>${esc(sn(i))}</div><div class="sub"></div>`}<button class="btn ${own?'':'c'}"><span class="k"></span><span class="c"></span></button></div>`;
 for(const [k,q] of [['q','.q'],['bar','.bar'],['fill','.bar i'],['inc','.bar b'],['sub','.sub'],['btn','.btn'],['k','.k'],['c','.c'],['volt','.volt']])e[k]=e.el.querySelector(q);
 if(own){const h=e.el.querySelector('.hit');h.onpointerdown=()=>tapShop(i);h.onclick=x=>{if(x.detail===0)tapShop(i)}}
 e.btn.onclick=()=>{const was=G.s[i].n,r=buy(i);if(!r)return SND.no();if(!was){drawTer(i);SND.hire();if(i)react('shop');G.tut=Math.max(G.tut,0)}else if(r.mile){SND.mile();toast(sn(i)+': '+t('mile'))}else SND.buy();paint();save()}}
function tapShop(i){const s=G.s[i];G.taps++;RULE.tap&&RULE.tap();SND.tap();if(!s.m){if(!s.on)s.on=1;else s.p=Math.min(1,s.p+.06*tapPow()/time(i))}else s.p+=Math.min(.25,time(i)*.05)*tapPow()/time(i);if(sv(15)&&G.taps%100==0){const x=rate()*60;earn(x);toast(SOUV[15][G.lang]+': +'+eur(x))}}
/* Ilias at work on his ladder, or waiting on the street with his tools */
const fixer=up=>[0,1].map(n=>{N=n;const o=`<svg class="${n?'n':'d'}" viewBox="-30 -92 60 94" aria-hidden="true">${up?L('M-15 0L-7 -46M15 0L7 -46M-13 -10h26M-11 -22h22M-9 -34h18',INK,5.400)+L('M-15 0L-7 -46M15 0L7 -46M-13 -10h26M-11 -22h22M-9 -34h18','#d9a35a',2.800):R(13,-13,16,13,'#e8443a',2,1.8)+L('M17 -13v-4h8v4',INK,2)}<g class="b">${man(0,up?-22:0,{...LOOK[10],it:'wrench'})}</g></svg>`;N=0;return o}).join('');
/* Hara behind the till, at the left end of the street */
const till=()=>[0,1].map(n=>{N=n;const wall=N?mix('#e2574c','#1f2464',.3):'#e2574c',o=`<svg class="${n?'n':'d'}" viewBox="-62 -108 124 112" aria-hidden="true">${glow(0,-52,60,44)}${P('M-50 0v-84h100v84z',wall,2.6)}${R(-41,-76,82,42,'#ffe9a8',3,2.2)}${G_(0,-22,man(0,0,{...LOOK[9],z:1}))}${P('M-50 0v-34h100v34z',wall,2.6)}${R(-54,-39,108,7,'#fff6e2',2,2)}${R(16,-54,22,15,'#5b8bd0',2,2)}${R(19,-51,16,5,'#dff3df',1,1.1)}${P('M-36 -39l3-8h12l3 8z','#fff',1.5)}${awn(-58,-94,116,'#fff6e2','#4fb865',9,18)}${R(-34,-107,68,18,'#ffd34d',4,2.4)}${T(0,-93.5,TL('ΤΑΜΕΙΟ','TILL'),14,'#2b1a2e')}${L('M-38 -8h76',N?'#8a3444':'#b8423a',2)}${R(-14,-29,28,17,N?'#8d8aa8':'#fff6e2',2,1.6)}${L('M-9 -24h18M-9 -20h18M-9 -16h11',N?'#5d5a80':'#8a7b88',1.6)}${G_(57,1,pot(0,0),.8)}</svg>`;N=0;return o}).join('');
const famOut=()=>fam()&&!G.el.length;
function drawFam(){const h=$('#fam');if(!h)return;h.hidden=!fam();if(h.hidden)return;h.innerHTML=`<button id="till" aria-label="${esc(name(9))}">${till()}</button><button id="ilias" aria-label="${esc(name(10))}" ${G.el.length>=elMax()?'hidden':''}>${fixer(0)}<b>!</b></button>`;$('#till').onclick=()=>go('kin');$('#ilias').onclick=fixAsk}
function build(){document.documentElement.lang=G.lang;document.title=t('title');$('#defs').innerHTML=`<svg width="0" height="0">${DEFS}</svg>`;
 setArea();rvSum();RULE=RULES[G.area];SEA=seasonNow();app.dataset.fx='';$('#weather').innerHTML='';const A=AREAS[G.area];$('#sky').style.background=A.sky[1];
 [['.d',0],['.n',1]].forEach(([c,n])=>{const e=$('#sky '+c);e.style.background=n?`linear-gradient(${mix(A.sky[0],'#0d0f38',.84)},${mix(A.sky[1],'#3a2a68',.74)} 62%,${mix(A.gr,'#1f2464',.7)} 62.2%)`:`linear-gradient(${A.sky[0]},${A.sky[1]} 62%,${mix(A.gr,A.sky[1],.55)} 62.2%)`;e.innerHTML=`<img alt="" src="${landImg(G.area,n,0)}">`});
 const H=TOP+SHOPS.length*STEP+ROAD;side.style.height=H+'px';side.innerHTML='';els=[];eye&&eye.disconnect();
 const st=document.createElement('div');st.className='ter';st.style.cssText=`bottom:0;height:${ROAD}px`;st.innerHTML=[0,1].map(n=>`<svg class="${n?'n':'d'}" style="height:${ROAD}px" viewBox="0 0 412 ${ROAD}" aria-hidden="true">${street(n)}</svg>`).join('')+(SEA?`<button id="tree" aria-label="${esc(SEA[G.lang])}">${[0,1].map(n=>{N=n;const o=`<svg class="${n?'n':'d'}" viewBox="-46 -112 178 116" aria-hidden="true">${SEA.obj()+G_(92,0,SEA.side())}</svg>`;N=0;return o}).join('')}<b>!</b></button>`:'')+`<div id="goal" style="top:124px"></div><div id="fam" hidden></div>`;
 for(let i=SHOPS.length-1;i>=0;i--){const el=document.createElement('div');el.className='ter';el.style.bottom=ROAD+i*STEP-2+'px';side.append(el);els[i]={el};drawTer(i);eye&&eye.observe(el)}side.append(st);street_={el:st};eye&&eye.observe(st);
 const tp=document.createElement('div');tp.className='vista';tp.innerHTML=[0,1].map(n=>`<img alt="" class="${n?'n':'d'}" src="${landImg(G.area,n)}">`).join('')+`<b>${G.area+1}. ${pn(G.area)}</b>`;side.append(tp);
 const tx=document.createElement('div');tx.className='walk';tx.id='taxi';tx.style.top='101px';tx.style.transform='translateX(-90px)';tx.innerHTML=[0,1].map(n=>{N=n;const o=`<svg class="${n?'n':'d'}" viewBox="-26 -62 52 64">${taxi()}</svg>`;N=0;return o}).join('');st.append(tx);
 if(SEA)$('#tree').onclick=present;drawFam();
 $('#gear').innerHTML=`<svg viewBox="-13 -13 26 26"><path d="${[...Array(32)].map((_,i)=>{const a=(i-.5)*Math.PI/16,r=i%4<2?12.5:9;return (i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}).join('')}z" fill="#8a7b88" stroke="#2b1a2e" stroke-width="2" stroke-linejoin="round"/><circle r="3.6" fill="#fff6e2" stroke="#2b1a2e" stroke-width="2"/></svg>`;$('#gear').setAttribute('aria-label',t('set'));
 $('#recbtn').innerHTML=`<svg viewBox="-13 -13 26 26">${P('M-10 -11h17q4 0 4 4v18h-17q-4 0-4-4z','#8a4fb0',2)+L('M-5 -4h10M-5 1h10','#fff',2)}</svg><b></b><i class="dot" hidden>!</i>`;$('#recbtn').setAttribute('aria-label',t('recs'));
 $('#nav').innerHTML=[['hill','hill'],['man','kin'],['up','ups'],['cup','aw'],['map','world']].map(([ic,k])=>`<button data-t="${k}"><svg viewBox="-16 -14 32 28" aria-hidden="true">${ic=='cup'?trophy:icons[ic]}</svg>${t(k)}<span class="dot" hidden>!</span></button>`).join('');
 document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.t));isN=null;go(tab,1)}
function go(k,keep){tab=k;app.dataset.tab=k;if(k=='aw')awNew=0;document.querySelectorAll('#nav button').forEach(b=>{b.classList.toggle('on',b.dataset.t==k);b.setAttribute('aria-current',b.dataset.t==k?'page':'false')});const p=$('#page');p.hidden=k=='hill';p.className=k=='world'?'map':'';$('#amt').hidden=k!='hill';window.DECO&&DECO.btn();window.PAPERS&&PAPERS.btn();
 if(k=='hill')p.innerHTML='';else{({kin:pKin,ups:pUps,aw:pAw,world:pWorld})[k](p);if(!keep)p.scrollTop=0}if(!keep)$('#toast').textContent='';paint()}

/* ---- pages ---- */
const skTxt=(i,L)=>{const v=SK_[i](L),n=i==3||i==4||i==7?Math.round(v*100):i==6?Math.round((1/v-1)*100):v;return t('fx')[i].replace('#',G.lang=='el'?String(n).replace('.',','):n)};
const famHrs=L=>Math.round(offCap()/3600)-G.lx[0]+L,elLong=L=>{const h=4+L/2;return (G.lang=='el'?String(h).replace('.',','):h)+(G.lang=='el'?' ώρες':' hours')},famFx=(i,L)=>t('fam').fx[i-9].replace('#',i==9?famHrs(L):elLong(L));
const elTxt=()=>G.el.length?G.el.map(x=>sn(x.i)+': '+t('fam')[x.w>0?'work':'gives']+dur(x.w>0?x.w:x.b>60?Math.ceil(x.b/60)*60:x.b)).join(' · '):t('fam').idle;
function famCard(i){const F=t('fam'),k=i-9,L=G.lx[k];return `<div class="card fam"><div class="face">${face(LOOK[i],LOOK[i].bg,AREAS[G.area].look)}</div><div><div class="top"><h3>${esc(name(i))}</h3></div><div class="job">${F.job[k]}<span class="lv">${t('lvl')}${L}</span></div><div class="say">${F.say[k]}</div><div class="fx">${famFx(i,L)}</div>${L<LVMAX?`<div class="nx">${t('lvl')}${L+1}: ${famFx(i,L+1)}</div>`:''}</div><div class="pw">${[5,10].map((n,j)=>`<span class="${L>=n?'ok':''}"><b>${n}</b>${F.pw[k][j]}</span>`).join('')}</div>${k?`<div class="els" id="els">${esc(elTxt())}</div>`:''}<div class="two">${k?`<button class="btn c" id="elsend">${F.send}</button>`:L>=5?`<button class="btn c ${G.ab?'':'w'}" id="abuy" aria-pressed="${!!G.ab}">${F.ab[G.ab]}</button>`:`<div class="pill">${F.till}</div>`}${L<LVMAX?lvBtn(i):`<div class="pill">${t('top')}</div>`}</div></div>`}
const lvBtn=i=>`<button class="btn vio" data-l="${i}"><span>${t('lvl')}${LV(i)+1}</span><span>${num(lvPrice(i),1)} ${t('recs')}</span><i class="fair" hidden>${t('fair')}</i></button>`;
/* Where should Ilias go? */
function fixAsk(){const F=t('fam'),l=G.s.map((s,i)=>i).filter(i=>G.s[i].n).sort((a,b)=>one(b)/(elOn(b)?2:1)-one(a)/(elOn(a)?2:1)),full=G.el.length>=elMax();
 modal(`<h2>${F.ask}</h2><p>${F.askB.replace('#',elLong(G.lx[1]))}</p>${full?`<p><b>${F.full+esc(sn(G.el[0].i))}</b></p>`:''}${l.map(i=>{const b=G.el.some(x=>x.i==i);return `<button class="btn elb ${b?'off':''}" data-e="${i}" ${b?'disabled':''}><span>${esc(sn(i))}</span><span>${b?F.busy:eur(one(i))+'/'+t('s')}</span></button>`}).join('')}${mbtn('x',t('close'),'w')}`,b=>{on(b,{x:shut});b.querySelectorAll('[data-e]').forEach(e=>e.onclick=()=>{const i=+e.dataset.e;if(!elGo(i))return SND.no();SND.hire();shut();queue=['il2'];elDraw();save()})})}
const elDraw=()=>{els.forEach((e,i)=>{const w=G.el.some(x=>x.i==i&&x.w>0);if(w!=!!e.fix){e.fix=w;drawTer(i)}});drawFam();if(tab=='kin')go('kin',1)};
/* What the two did by themselves. */
let buyT=0,backS=-1;const soon=id=>setTimeout(()=>{if(!queue.length)queue=[id]},2700);
function onFam([k,x]){if(k=='done'){toast(t('fam').done+sn(x));elDraw();SND.mile();if(G.lx[1]<10||Math.random()<.15)soon('il3')}else if(k=='end'){elDraw();if(G.lx[1]<10)queue=['il4']}else if(k=='auto')elDraw();
 else if(k=='hire'){toast(t('fam').hired+name(x));SND.hire();if(backS!=G.sold){backS=G.sold;soon('xa5')}if(tab=='kin')go('kin',1)}
 else if(k=='up'){toast(t('fam').bought+upName(x));SND.buy();const n=Date.now();if(n-buyT>9e5){buyT=n;soon('xa6')}}}
/* ---- lessons ---- */
let tipT=4,guide='',ptEl=null;
const TIPF=(x,L)=>`<div class="say2"><div class="face">${face(LOOK[2],LOOK[2].bg,AREAS[G.area].look)}</div><div><b>${esc(name(2))}</b><p><strong>${x[L][0]}</strong><br>${x[L][1]}</p></div></div>`;
const tipGo={kin:()=>go('kin'),ups:()=>go('ups'),world:()=>go('world'),rec:()=>recInfo(),ev:()=>openEv(),amt:()=>{},gift:()=>wrap.scrollTo({top:1e6,behavior:reduce?'auto':'smooth'})};
function tipDue(){if(tab!='hill'||!$('#modal').hidden||tripping||talking)return;const x=TIPS.find(x=>!G.tip.includes(x.id)&&x.when({ev,sea:SEA&&G.gift!=today().toDateString()}));if(!x)return;tip(x)}
function tip(x){const L=G.lang,first=!G.tip.length;G.tip.push(x.id);tipT=45;save();if(!G.vo)SND.bell();modal(`${TIPF(x,L)}${mbtn('go',x[L][2]||t('tipOk'))}${first?mbtn('no',t('tipNo'),'w'):''}`,b=>{stoSay('t_'+x.id);on(b,{go:()=>{shut();if(!x.go)return;guide=x.id;tipGo[x.go]()},no:()=>{G.tip=TIPS.map(y=>y.id);save();shut()}})})}
function howTo(){modal(`<h2>${t('how')}</h2><div class="how">${TIPS.map(x=>`<h3>${G.vo?`<button data-v="${x.id}" aria-label="${TL('Άκουσέ το','Listen')}"><svg viewBox="0 0 24 24"><path d="M4 9h4l6-5v16l-6-5H4z"/><path d="M17 8q4 4 0 8" fill="none"/></svg></button>`:''}${x[G.lang][0]}</h3><p>${x[G.lang][1]}</p>`).join('')}${MORE.map(x=>`<h3>${x[G.lang][0]}</h3><p>${x[G.lang][1]}</p>`).join('')}</div>${mbtn('x',t('close'),'w')}`,b=>{b.querySelectorAll('[data-v]').forEach(e=>e.onclick=()=>stoSay('t_'+e.dataset.v));on(b,{x:()=>{stoHush();settings()}})})}
/* The bouncing arrow: over the next thing to tap while the first steps last, and after a lesson. */
function pointAt(){if(!$('#modal').hidden)return null;const nav=k=>tab==k?null:$(`#nav [data-t=${k}]`),q=s=>document.querySelector('#page '+s);
 if(guide=='kin'){if(G.s.some(s=>s.m))guide='';else return nav('kin')||q('[data-h]:not(.off)')}
 if(guide=='ups'){if(G.all||G.s.some(s=>s.u))guide='';else return nav('ups')||q('[data-u]:not(.off)')}
 if(guide=='lv'){if([...G.lv,...G.lx].some(x=>x))guide='';else{const f=[...document.querySelectorAll('#page .fair:not([hidden])')][0];return nav('kin')||f&&f.parentElement}}
 if(guide=='map'){if(!canMove())guide='';else return nav('world')||$('#trv')}
 if(guide=='amt'){if(G.buy!=1)guide='';else return tab=='hill'?$('#amt'):null}
 if(guide=='gift'){if(!SEA||G.gift==today().toDateString())guide='';else return tab=='hill'?$('#tree'):null}
 if(tab!='hill'||!goal())return null;const s=G.s;
 if(!s[0].on&&!G.alife)return els[0].el.querySelector('.hit');if(s[0].n<4)return G.cash>=cost(0,1)?els[0].btn:null;if(!s[1].n)return G.cash>=cost(1,1)?els[1].btn:null;return null}
function pointer(){const e=pointAt();if(e==ptEl&&(!e||e.classList.contains('pt')))return;ptEl&&ptEl.classList.remove('pt');ptEl=e;e&&e.classList.add('pt')}
/* They come with the first sale. */
function meet(){let k=0;const show=()=>{const i=9+k,c=CAST(i),id=k?'il1':'xa1';modal(`<div class="say2"><div class="face">${face(c.o,c.bg,AREAS[G.area].look)}</div><div><b>${esc(c.n)}</b><p>${esc(LINES[id][G.lang=='el'?0:1])}</p></div></div><p class="meet">${t('fam').meet[k]}</p><div class="dots">${[0,1].map(j=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div>${mbtn('go',t(k?'letsgo':'stoN'))}`,b=>{stoSay(id);on(b,{go:()=>{SND.tap();if(k++)return shut();show()}})})};G.met=1;save();show()}
const ownTxt=(i,L)=>{const x=1.3**L;return t([2,4,5,7].includes(i)?'ownF':'own')+'×'+(G.lang=='el'?x.toFixed(x<10?2:1).replace('.',','):x.toFixed(x<10?2:1))};
function pKin(p){const lvOn=G.st.rec>0;p.innerHTML=`<h2>${t('kinT')}</h2><p>${t(lvOn?'lvS':'kinS').replace('+2%','+'+Math.round(recP()*100)+'%')}</p>`+(fam()?famCard(9)+famCard(10):'')+SHOPS.map((d,i)=>`<div class="card"><div class="face">${face(LOOK[i],LOOK[i].bg,AREAS[G.area].look)}</div><div><div class="top"><h3>${esc(name(i))}</h3></div><div class="job">${sn(i)}${lvOn?`<span class="lv">${t('lvl')}${G.lv[i]}</span>`:''}</div><div class="say">${t('says')[i]}</div><div class="fx">${skTxt(i,G.lv[i])}</div>${G.lv[i]?`<div class="fx">${ownTxt(i,G.lv[i])}</div>`:''}${lvOn&&G.lv[i]<LVMAX?`<div class="nx"><b>${t('lvl')}${G.lv[i]+1}</b><br>${skTxt(i,G.lv[i]+1)}<br>${ownTxt(i,G.lv[i]+1)}</div>`:''}</div>${lvOn?`<div class="pw">${[5,10].map((n,k)=>`<span class="${G.lv[i]>=n?'ok':''}"><b>${n}</b>${LVP[i][k][G.lang]}</span>`).join('')}</div>`:''}${lvOn?'<div class="two">':''}${has(i)?`<div class="pill">${t('job')}</div>`:`<button class="btn c" data-h="${i}"></button>`}${lvOn?(G.lv[i]<LVMAX?lvBtn(i):`<div class="pill">${t('top')}</div>`)+'</div>':''}</div>`).join('');
 if($('#elsend'))$('#elsend').onclick=fixAsk;if($('#abuy'))$('#abuy').onclick=()=>{G.ab=1-G.ab;SND.tap();save();go('kin',1)};
 p.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const i=+b.dataset.h;if(!hire(i))return SND.no();SND.hire();toast(name(i)+t('works'));moment('hire',i);save();go('kin',1)});p.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l,c=lvPrice(i);if(G.rec<c)return SND.no();const up=()=>{if(!levelUp(i))return SND.no();SND.mile();toast(name(i)+': '+t('lvl')+LV(i));moment('lvl',i);if(i>8){const L=LV(i),x=i==9?(L==5?'xa4':''):L==5?'il6':L==10?'il7':'';if(x)queue=[x];drawFam()}save();go('kin',1)};
  if(lossOf(c)<=FAIR)return up();
  modal(`<h2>${t('exT')}</h2><p>${t('exA')}<b>${num(c,1)}${t('of')}${num(G.rec,1)} ${t('recs')}</b>.</p><p>${t('exB').replace('#',Math.max(1,Math.round(lossOf(c)*100)))}</p>${mbtn('n',t('exN'))}${mbtn('y',t('exY'),'w')}`,b=>on(b,{n:shut,y:()=>{shut();up()}}))})}
const bdg=a=>`<svg viewBox="-26 -26 52 52" aria-hidden="true">${C(0,0,23.5,'#9fd8d2',2.4)+badge[a.ic]()}</svg>`,prog=(a,v)=>a.m?num(v):a.h?Math.floor(v/3600):num(Math.floor(v),1);
let awTab=0;
const vial=i=>i==21&&sv(21);
function souCard(i){const S=SOUV[i],own=sv(i),can=vial(i)&&G.sun!=new Date().toDateString();modal(`<div class="pic sou ${own?'':'no'}"><svg viewBox="-16 -16 32 32">${GLYPH[S.g]()}</svg></div><h2>${S[G.lang]}</h2><p><b>${S.d[G.lang]}</b></p><p>${t('from')}${i+1}. ${pn(i)}</p>${vial(i)?mbtn('u',t(can?'use':'used'),can?'':'off'):''}${mbtn('x',t('close'),'w')}`,b=>on(b,{x:shut,u:()=>{if(!can)return SND.no();G.sun=new Date().toDateString();G.boost.push({m:10,left:30});SND.mile();save();shut();go('hill')}}))}
function pSou(p){const n=SOUV.filter((_,i)=>sv(i)).length;p.innerHTML=`${awSeg()}<p>${t('souS')}</p><div class="bar cnt"><i style="transform:scaleX(${n/24})"></i><b>${n}${t('of')}24</b></div><div class="shelf">${SOUV.map((S,i)=>`<button class="${sv(i)?'':'no'}" data-s="${i}"><svg viewBox="-16 -16 32 32" aria-hidden="true">${GLYPH[S.g]()}</svg><span>${pn(i)}</span></button>`).join('')}</div>`;segOn(p);p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>souCard(+b.dataset.s))}
const awSeg=()=>`<div class="seg tabs">${['awT','souT','albT','phoT'].map((k,i)=>`<button data-k="${i}" class="${i==awTab?'on':''}" aria-pressed="${i==awTab}">${t(k)}</button>`).join('')}</div>`,segOn=p=>p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{awTab=+b.dataset.k;go('aw')});
/* The album: one place at a time, ten faces */
let albA=-1;
const locF=(i,q)=>`<svg viewBox="0 0 82 92" aria-hidden="true">${q?'':`<rect width="82" height="92" fill="${WHO['p'+i].bg}"/>`}${G2(41,WHO['p'+i].s?112:118,man(0,0,WHO['p'+i].o),WHO['p'+i].s?1.6:1.95)}</svg>`;
function pAlb(p){if(albA<0||albA>=AREAS_N)albA=G.area;let all=0;for(let a=0;a<AREAS_N;a++)all+=alN(a);const a=albA,n=alN(a),far=a>G.area;
 p.innerHTML=`${awSeg()}<p>${t('albS')}</p><div class="bar cnt"><i style="transform:scaleX(${all/240})"></i><b>${all}${t('of')}240: ${t('profit')}+${5*alDone()}%</b></div><div class="albh"><button data-w="-1" aria-label="${TL('Προηγούμενο','Previous')}" ${a?'':'disabled'}>‹</button><h3>${a+1}. ${esc(pn(a))}<small>${far?t('albL'):n+t('of')+'10'+(n==10?', +5%':'')}</small></h3><button data-w="1" aria-label="${TL('Επόμενο','Next')}" ${a<AREAS_N-1?'':'disabled'}>›</button></div><div class="alb">${[...Array(10)].map((_,k)=>{const i=a*10+k,h=alHas(i);return `<button data-i="${i}" class="${h?'':'no'}"><i>${locF(i,!h)}</i><span>${h?esc(whoN(WHO['p'+i])):'?'}</span></button>`}).join('')}</div>`;
 segOn(p);p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{albA+=+b.dataset.w;SND.tap();go('aw',1)});p.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!alHas(i)){SND.no();return toast(t(far?'albL':'albQ'))}albCard(i)})}
function albCard(i){const id='p'+i,w=WHO[id];modal(`<div class="pic">${locF(i)}</div><h2>${esc(whoN(w))}</h2><p>${esc(LINES[id][G.lang=='el'?0:1])}</p>${G.vo?mbtn('v',t('albB')):''}${mbtn('x',t('close'),'w')}`,b=>{stoSay(id);on(b,{x:shut,v:()=>stoSay(id)})})}
/* Someone has just spoken on the street */
function albMeet(id){if(!/^p\d/.test(id))return;const r=alAdd(+id.slice(1));if(!r)return;save();if(r==2){SND.mile();awNew=1;toast(t('albAll'))}else toast(t('albNew')+whoN(WHO[id])+' ('+alN(Math.floor(id.slice(1)/10))+t('of')+'10)');if(tab=='aw'&&awTab==2)go('aw',1)}
function pAw(p){if(awTab==3){p.innerHTML=awSeg()+'<div id="wall"></div>';segOn(p);return WALL.draw(p.querySelector('#wall'))}if(awTab==2)return pAlb(p);if(awTab)return pSou(p);const l=[...AWARDS].sort((a,b)=>G.ach.includes(a.id)-G.ach.includes(b.id)||b.v()/b.n-a.v()/a.n),k=G.ach.length;p.innerHTML=`${awSeg()}<p>${t('awS').replace('+1%','+'+Math.round(awP()*100)+'%')}</p><div class="bar cnt"><i style="transform:scaleX(${k/AWARDS.length})"></i><b>${k}${t('of')}${AWARDS.length}: ${t('profit')}+${Math.round(k*awP()*100)}%</b></div>`+l.map(a=>{const ok=G.ach.includes(a.id),v=Math.min(a.v(),a.n);return `<div class="aw ${ok?'':'no'}">${bdg(a)}<div><h3>${a[G.lang][0]}</h3><small>${a[G.lang][1]}</small>${ok?'':`<div class="pr"><i><b style="width:${v/a.n*100}%"></b></i>${prog(a,v)} / ${prog(a,a.n)}</div>`}</div></div>`}).join('');segOn(p)}
const upName=u=>u.i<0?t('upAll')[u.t]:(G.area?u.t<3?UPT[AREAS[G.area].shops[u.i].f][u.t][G.lang=='el'?0:1]:0:t('up')[u.i][u.t])||t('upN')+(u.t+1);
let upKey='';const upK=()=>G.lang+has(3)+G.all+G.s.map(s=>s.u+(s.n?'a':'b')).join();
function pUps(p){upKey=upK();const l=upgrades();p.innerHTML=`<h2>${t('upsT')}</h2><p>${t(has(3)?'upsD':'upsS').replace('#',Math.round(sk(3)*100))}</p>`+(l.length?l.map(u=>`<div class="up">${thumb(u.i)}<div><h3>${upName(u)}</h3><small>${u.i<0?t('all'):sn(u.i)}: ${t('x3')}</small></div><button class="btn" data-u="${u.i}" data-c="${u.c}">${eur(u.c)}</button></div>`).join(''):`<p>${t('none')}</p>`);
 p.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;if(!upgrade(i))return SND.no();SND.hire();toast((i<0?t('all'):sn(i))+': '+t('x3'));save();go('ups',1)})}
let mapW=1000;
/* The map: greece.jpg with the route and stops drawn on top. Drag to move. */
function mapSvg(){const big=mapW>600,k=1000/mapW*.98,pk=big?k:k*.62;return `<svg viewBox="0 0 2000 1992">`+ROUTE.legs.map((l,i)=>{const dn=i<G.area;return l.sea?`<path d="${l.d}" fill="none" stroke="#123a5a" stroke-width="${12*pk}" opacity=".35" stroke-linecap="round"/><path id="leg${i}" d="${l.d}" fill="none" stroke="${dn?'#ffd34d':'#fff'}" stroke-width="${7*pk}" stroke-dasharray="${2*pk} ${16*pk}" stroke-linecap="round"/>`:`<path d="${l.d}" fill="none" stroke="#2b1a2e" stroke-width="${13*pk}" stroke-linecap="round" stroke-linejoin="round"/><path id="leg${i}" d="${l.d}" fill="none" stroke="${dn?'#ff8a2a':'#fff6e2'}" stroke-width="${8*pk}" stroke-linecap="round" stroke-linejoin="round"/>`}).join('')
 +ROUTE.stops.map(([x,y],i)=>{const cur=i==G.area,on=i<=G.area,nm=pn(i),[a,b]=TAG[i],X=x+a*k,Y=y+b*k,w=(nm.length*17.5+58)*k,lab=big;return `<g data-p="${i}" tabindex="0" role="button" aria-label="${i+1}. ${esc(nm)}" style="cursor:pointer">`+(lab?`<path d="M${x} ${y}L${X} ${Y}" stroke="#2b1a2e" stroke-width="${3.5*k}"/>`:`<circle cx="${x}" cy="${y}" r="${30*pk}" fill="transparent"/>`)+`<circle cx="${x}" cy="${y}" r="${(cur?18:12)*pk}" fill="${on?'#e8443a':'#fff6e2'}" stroke="#2b1a2e" stroke-width="${5*pk}"/>`+(lab?`<rect x="${X-w/2}" y="${Y-25*k}" width="${w}" height="${50*k}" rx="${16*k}" fill="${cur?'#ffd34d':on?'#ffe9b0':'#fff6e2'}" stroke="#2b1a2e" stroke-width="${4.5*k}"/><circle cx="${X-w/2+25*k}" cy="${Y}" r="${17*k}" fill="${on?'#e8443a':'#5b4a60'}"/><text x="${X-w/2+25*k}" y="${Y+9*k}" font-family="Num" font-weight="900" font-size="${26*k}" fill="#fff" text-anchor="middle">${i+1}</text><text x="${X+19*k}" y="${Y+11.5*k}" font-family="Num" font-weight="900" font-size="${35*k}" fill="#2b1a2e" text-anchor="middle">${esc(nm)}</text>`:'')+'</g>'}).join('')+`<g id="van"></g></svg>`}
function vanAt(x,y){const v=$('#van');if(v)v.innerHTML=`<g transform="translate(${x} ${y-30*1000/mapW}) scale(${1.9*1000/mapW})">${pita()}</g>`}
function drawMap(cx,cy){const b=$('#mapin');b.style.width=mapW+'px';b.innerHTML=`<img alt="" draggable="false" src="greece.jpg">`+mapSvg().replace(/<\/svg>$/,`<g id="palpins">${window.PALS?PALS.pins():''}</g></svg>`);window.PALS&&PALS.pinOn();const [x,y]=ROUTE.stops[G.area];vanAt(x,y);const m=$('#mapbox'),z=mapW/2000;m.scrollLeft=(cx??x)*z-m.clientWidth/2;m.scrollTop=(cy??y)*z-m.clientHeight*.55;
 b.querySelectorAll('[data-p]').forEach(e=>{const f=()=>{if(!dragged)placeCard(+e.dataset.p)};e.onclick=f;e.onkeydown=k=>{if(k.key=='Enter')f()}});$('#mz').textContent=t(mapW>600?'whole':'near')}
let dragged=0;
const souRow=(i,h)=>`<div class="sr"><svg viewBox="-16 -16 32 32" aria-hidden="true">${GLYPH[SOUV[i].g]()}</svg><span><b>${h}${SOUV[i][G.lang]}</b>${SOUV[i].d[G.lang]}</span></div>`;
function placeCard(i){const A=AREAS[i],R=RULES[i];modal(`<img class="land" alt="" src="${landImg(i,0)}"><h2>${i+1}. ${pn(i)}</h2><p>${esc(A.sub[G.lang])}</p><div class="rl"><b>${R.n[G.lang]}</b>${R.d[G.lang]}</div>${souRow(i,sv(i)?'✓ ':t('win'))}${i?`<p class="sl">${A.shops.map(s=>`<span><svg viewBox="-14 -14 28 28" aria-hidden="true">${GLYPH[s.g]()}</svg>${esc(s[G.lang])}</span>`).join('')}</p>`:''}${(G.sto>i?mbtn('st',t('stoB'),'w'):'')}${mbtn('x',i==G.area?t('letsgo'):t('close'))}`,b=>on(b,{x:()=>{shut();if(tab=='hill')storyDue()},st:()=>{shut();story(i)}}))}
function pWorld(p){p.innerHTML=`<div id="mapbox"><div id="mapin"></div></div><button id="mpal" hidden></button><button id="mz"></button><div class="sell"><h3 id="art"></h3><div class="bar cnt" style="margin:0 0 10px"><i id="arf"></i><b id="arc"></b></div><p id="kb"></p><button class="btn c" id="trv"></button></div>`;
 paint();const mb=$('#mapbox'),cd=p.querySelector('.sell'),sp=p.clientHeight-cd.offsetTop-cd.offsetHeight-24;if(sp>0){const h=mb.offsetHeight+sp;mb.style.height=h+'px';$('#mz').style.top=$('#mpal').style.top=mb.offsetTop+h-54+'px'} drawMap();window.PALS&&(PALS.tog(),PALS.look());$('#mz').onclick=()=>{mapW=mapW>600?412:1000;drawMap()};
 const m=$('#mapbox');let d=null;m.onpointerdown=e=>{dragged=0;if(e.pointerType=='mouse')d=[e.clientX,e.clientY,m.scrollLeft,m.scrollTop]};m.onpointermove=e=>{if(!d)return;const z=+app.dataset.z,x=(e.clientX-d[0])/z,y=(e.clientY-d[1])/z;if(Math.abs(x)+Math.abs(y)>6)dragged=1;m.scrollLeft=d[2]-x;m.scrollTop=d[3]-y};m.onpointerup=m.onpointerleave=()=>d=null;
 $('#trv').onclick=()=>{if(!canMove())return SND.no();modal(`<img class="land" alt="" src="${landImg(G.area+1,0)}"><h2>${t('trav2')}${to(G.area+1)}${G.lang=='el'?';':'?'}</h2><p>${t('travB')}</p>${souRow(G.area,t('win'))}${mbtn('y',t('travY'))}${mbtn('n',t('cancel'),'w')}`,b=>on(b,{n:shut,y:()=>WALL.smile(travel)}))};}
/* The trip: the pita follows the road on the map, then the new place opens. */
function travel(){shut();const a=G.area;if(!move())return;save();drop();SND.mile();const done=()=>{tab='hill';build();wrap.scrollTop=0;modal(`<h2>${t('won')}</h2><div class="pic sou"><svg viewBox="-16 -16 32 32">${GLYPH[SOUV[a].g]()}</svg></div><h2>${SOUV[a][G.lang]}</h2><p><b>${SOUV[a].d[G.lang]}</b></p><p>${TL('Και στολίδι για τα μαγαζιά: ','And an ornament for your shops: ')}<b>${ONAME[8+a][TL(0,1)]}</b></p>${mbtn('x',t('letsgo'))}`,b=>on(b,{x:()=>{shut();queue=[pick(['xa7','il9'])];react('came');placeCard(G.area)}}));SND.hire();wrap.scrollTo({top:0});setTimeout(()=>wrap.scrollTo({top:1e6,behavior:reduce?'auto':'smooth'}),900)};
 const l=$('#leg'+a);if(reduce||!l)return done();$('#page').scrollTop=0;mapW=1000;tripping=1;G.area=a;drawMap();G.area=a+1;const q=$('#leg'+a),L=q.getTotalLength(),s=performance.now(),D=3200,m=$('#mapbox');(function f(n){const k=Math.min(1,(n-s)/D),e=k*k*(3-2*k),p=q.getPointAtLength(L*e);vanAt(p.x,p.y);m.scrollLeft=p.x/2-m.clientWidth/2;m.scrollTop=p.y/2-m.clientHeight*.55;if(k<1)requestAnimationFrame(f);else setTimeout(()=>{tripping=0;done()},500)})(s)}
let tripping=0;
/* ---- story, recipes, Christmas ---- */
const CAST=i=>i==8?{o:{k:'long',hair:'#c9622e',shirt:'#4fb865',apron:1},bg:'#ffc79a',n:t('lena')}:{o:LOOK[i],bg:LOOK[i].bg,n:name(i)};
function story(i,end){const S=STORY[i];if(!S)return end&&end();let k=0;const pl=Math.min(i,AREAS_N-1),show=()=>{const [w,el,en]=S[k],c=w==9?null:CAST(w);modal(`<img class="land" alt="" src="${landImg(pl,0)}"><div class="say2 ${c?'':'note'}">${c?`<div class="face">${face(c.o,c.bg,AREAS[pl].look)}</div>`:`<div class="face bk"><svg viewBox="-16 -16 32 32">${badge.book()}</svg></div>`}<div><b>${esc(c?c.n:t('granp'))}</b><p>${G.lang=='el'?el:en}</p></div></div><div class="dots">${S.map((_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div>${mbtn('go',k<S.length-1?t('stoN'):t('letsgo'))}${k<S.length-1?mbtn('no',t('stoS'),'w'):''}`,b=>{stoSay('s'+i+'_'+k);if(k)b.style.animation='none';on(b,{go:()=>{SND.tap();if(++k<S.length)show();else fin()},no:()=>fin()})})},fin=()=>{shut();if(i>=G.sto)G.sto=i+1;save();end&&end()};show()}
const storyDue=()=>{if(G.sto<=G.area&&$('#modal').hidden&&tab=='hill'){G.sto=G.area;story(G.area)}else if(G.area==AREAS_N-1&&G.arec>=AREA&&G.sto==AREAS_N&&$('#modal').hidden)story(AREAS_N)};
function recInfo(){const pc='+'+Math.round(recP()*100)+'%';modal(`<h2>${t('recT')}</h2><div class="recs"><div class="g"><span id="ha"></span><span id="hb"></span></div><div class="g" id="gr"><span id="ga"></span><span id="gb"></span></div><div class="nxr" id="gn"><span id="gl"></span><div class="bar cnt" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div></div></div>${mbtn('sell',t('sellBtn'))}<ul class="info">${t('recI').map(s=>`<li>${s.replace('+2%',pc).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</li>`).join('')}</ul>${mbtn('x',t('close'),'w')}`,b=>{on(b,{x:shut,sell:sellAsk});recLive()})}
/* the numbers of the recipes window, while it is open */
function recLive(){if(!$('#ha'))return;const r=recipes(),ok=steps()>0,w=n=>' '+t(n==1?'rec1':'recs'),e=n=>t('profit')+'+'+num(n*recP()*100,1)+'%';
 set($('#ha'),t('have')+num(G.rec,1)+w(G.rec));set($('#hb'),e(G.rec));set($('#ga'),ok?t('getR')+num(G.rec+r,1)+(G.rec?' (+'+num(r,1)+')':w(r)):allFound()?t('recA'):t('getR')+TL('καμία ακόμα','none yet'));$('#gr').classList.toggle('say',!ok);set($('#gb'),ok?e(G.rec+r):'');$('#modal [data-b=sell]').classList.toggle('off',!ok);
 const W=recWay();$('#gn').hidden=!W;if(W){const v=rate(),b=$('#gn .bar'),s=v>0?W.left/v:0;set($('#gl'),TL('Επόμενη συνταγή','Next recipe')+(v>0&&s<864e3?TL(' σε ',' in ')+dur(s):''));set($('#gn b'),TL('θέλεις ακόμα ','you need ')+eur(W.left)+TL('',' more'));$('#gn i').style.transform=`scaleX(${W.p})`;b.setAttribute('aria-valuenow',Math.round(W.p*100))}}
/* Hara says so when a sale gives few recipes (the same measure as the red dot on the book). She never says when it is time to sell. */
let xsOld=0;const early=()=>fam()&&G.met&&steps()<Math.max(20,G.arec*.6);
function xsLine(){const hr=new Date().getHours(),l=Date.now()-G.sa<36e5&&G.sa<=Date.now()?[7]:hr>=23||hr<5?[8,1,2]:[1,2,3,4,5,6];let n=pick(l);if(l.length>1)while(n==xsOld)n=pick(l);xsOld=n;return 'xs'+n}
function sellAsk(){const r=recipes();if(steps()<1)return SND.no();const w=early()?xsLine():'';modal(`${w?`<div class="say2"><div class="face">${whoF(WHO.xa)}</div><div><b>${esc(whoN(WHO.xa))}</b><p>${esc(LINES[w][G.lang=='el'?0:1])}</p></div></div>`:''}<h2>${t('sure')}</h2><p>${t('sureB')}<b>${num(r,1)} ${t(r==1?'rec1':'recs')}</b>.</p>${mbtn('y',t('yes'),'red')}${mbtn('n',t('cancel'),'w')}`,b=>{if(w)stoSay(w);on(b,{n:()=>{stoHush();recInfo();if(w)stoSay(pick(['xs11','xs12']))},y:()=>{sell();G.sa=Date.now();shut();save();SND.hire();tab='hill';build();wrap.scrollTop=1e6;toast(t('sold'));if(G.met)queue=[pick(w?['xs9','xs10']:['xa2','il8'])];react('sold');talkT=Math.max(talkT,12)}})})}
/* One present a day. Christmas opens a box, the other holidays let you pick one of three. */
function present(){if(!SEA)return;const d=today().toDateString();if(SEA.id=='xmas')return boxDay(d);const art=`<div class="pic wide"><svg viewBox="-60 -116 120 122">${SEA.obj()}</svg></div>`,T=`<h2>${SEA[G.lang]}</h2>`,L=G.lang=='el'?0:1;
 if(G.gift==d)return modal(`${art}${T}<p>${t('xN')}</p>${mbtn('x','OK')}`,b=>on(b,{x:shut}));
 modal(`${art}${T}<p>${SEA.ask[L]}</p>${(L?SEA.pickE:SEA.pick).map((s,i)=>mbtn('g'+i,s)).join('')}${mbtn('no',t('cancel'),'w')}`,b=>{const go=()=>{G.gift=d;stat('g_'+SEA.id);const u=Math.random(),k=u<.45?0:u<.85?1:2,x=Math.max(rate(true)*[2700,5400,14400][k],G.run*.2,200);earn(x);if(k==2){G.rec+=5;stat('rec',5)}save();SND[k==2?'mile':'hire']();modal(`${art}<h2>${t('sW')[k]}</h2><div class="big">+${eur(x)}</div>${k==2?`<p><b>+5 ${t('recs')}</b></p>`:''}${mbtn('x',t('col'))}`,b=>on(b,{x:shut}))};on(b,{no:shut,g0:go,g1:go,g2:go})})}
function boxDay(d){if(G.gift==d)return modal(`<h2>${t('xT')}</h2><p>${t('xN')}</p>${mbtn('x','OK')}`,b=>on(b,{x:shut}));G.gift=d;stat('gift');const x=Math.max(rate(true)*3600,G.run*.2,200),big=[25,1].includes(today().getDate());earn(x);if(big){G.rec+=10;stat('rec',10)}save();SND.hire();
 modal(`<div class="pic" style="width:150px;height:124px"><svg viewBox="-46 -112 92 116">${xtree()}</svg></div><h2>${t('xT')}</h2><p>${t('xB')}</p><div class="big">+${eur(x)}</div>${big?`<p><b>${t('xR')}</b></p>`:''}${mbtn('x',t('col'))}`,b=>on(b,{x:shut}))}
function settings(){const seg=(id,opts,cur)=>`<div class="seg">${opts.map(([v,s])=>`<button data-s="${id}" data-v="${v}" class="${v==cur?'on':''}" aria-pressed="${v==cur}">${s}</button>`).join('')}</div>`;
 modal(`<h2>${t('set')}</h2><div class="row"><b>${t('lang')}</b>${seg('lang',[['el','Ελληνικά'],['en','English']],G.lang)}</div>${[['amb',TL('Ήχοι του τόπου','Sounds of the place')],['vo',TL('Φωνές','Voices')],['snd',TL('Ήχοι κουμπιών','Button sounds')]].map(([k,n])=>`<div class="row two"><b>${n}</b>${seg(k,[[1,t('on')],[0,t('off')]],G[k])}</div>`).join('')}<div class="row"><div class="stat"><span>${t('total')}</span><span>${eur(G.life)}</span></div><div class="stat"><span>${t('sales')}</span><span>${G.sold}</span></div></div>${window.CLOUDROW?CLOUDROW():''}${window.UPDROW?UPDROW():''}${window.TESTAPP?TESTAPP.row():''}${mbtn('how',t('how'),'w')}${mbtn('x',t('close'))}${window.TESTAPP?mbtn('rs',t('reset'),'w'):''}`,b=>{
  b.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{G[e.dataset.s]=['snd','amb','vo'].includes(e.dataset.s)?+e.dataset.v:e.dataset.v;if(!G.vo)hush();ambTick();save();const y=wrap.scrollTop;build();wrap.scrollTop=y;settings()});
  window.CLOUDBIND&&CLOUDBIND(b);window.UPDBIND&&UPDBIND(b);on(b,{x:shut,how:howTo,rs:()=>modal(`<h2>${t('reset')}</h2><p>${t('resetB')}</p>${mbtn('y',t('resetY'),'red')}${mbtn('n',t('cancel'),'w')}`,b=>on(b,{n:shut,y:()=>{const l=G.lang;G=fresh();G.lang=l;save();shut();tab='hill';build();wrap.scrollTop=1e6}}))})})}

/* ---- random events ---- */
const evFace=e=>e.w=='santa'?face({hair:'#fff',beard:1,shirt:'#e8443a',nox:1,hat:'santa'},'#9fd8d2'):e.w=='goblin'?face({skin:'#7fb55a',ears:1,hair:'#3a5a2a',shirt:'#8a5532',nox:1},'#ffd34d'):e.w=='goat'?`<svg viewBox="0 0 82 92" aria-hidden="true"><rect width="82" height="92" fill="#bfe3a8"/>${G2(35,84,goat(),1.45)}</svg>`:e.w=='cat'?`<svg viewBox="0 0 82 92" aria-hidden="true"><rect width="82" height="92" fill="#9fd8d2"/>${G2(38,84,cat(0,0),2.9)}</svg>`:face({k:e.w,hair:'#5a4030',shirt:e.c,capc:e.c,mou:e.w=='cap'||e.w=='bald'},'#ffd34d',AREAS[G.area].look);
function offer(k){let e=k!=null&&EVENTS[k];if(!e){const i=G.nx.findIndex(x=>x.at<=G.ev);if(i>=0){const n=G.nx.splice(i,1)[0].id;e=EVENTS.find(x=>x.id==n)}else{const l=EVENTS.filter(x=>!x.next&&!G.rc.includes(x.id)&&(!x.area||x.area==G.area)&&(!x.s||SEA&&x.s==SEA.id)&&(!x.ny||[2,3,4,5,6,7].includes(today().getDate()))),loc=pick(l.filter(x=>x.area||x.s));e=loc&&Math.random()<.3?loc:pick(l)}}ev=e;evLeft=45;const b=$('#event');b.innerHTML=evFace(ev);b.setAttribute('aria-label',ev[G.lang][0]);b.hidden=false;SND.bell()}
const drop=()=>{ev=null;$('#event').hidden=true;evAt=(110+Math.random()*110)*(has(6)?sk(6):1)*(sv(11)?.75:1)};
/* What each answer does, worked out by trying it on a pretend player with bad and good luck. */
function hint(a){const L=G.lang=='el',long=s=>{s=Math.round(s);return s<60?s+(L?' δευτερόλεπτα':' seconds'):(s%60?dur(s):s/60)+(s==60?(L?' λεπτό':' minute'):(L?' λεπτά':' minutes'))},loc=x=>G.lang=='el'?String(x).replace('.',','):String(x),one=r=>{const st=JSON.stringify(G.st),o=[],later=[];
  a.f({r,fee:x=>o.push(t('hFee').replace('#',loc(+(x*100*(sv(4)?.5:1)).toFixed(1)))),later:()=>later.push(1),boost:(m,l)=>o.push(t('hBoost').replace('#',loc(m))+long(l*(sv(8)&&m>1?2:1))),pay:s=>{o.push(t('hPay').replace('#',long(s*evPay())));return 1}});G.st=JSON.parse(st);return o.length?o.join(', '):t(later.length?'hLater':'hNone')};
 const x=one(.1),y=one(.9);return x==y?x:t('hRisk')+x+t('hOr')+y}
const evBtn=(k,a)=>`<button class="btn c ev" data-b="${k}"><span>${a[G.lang]}</span><small>${hint(a)}</small></button>`;
function openEv(){const e=ev;if(!e)return;drop();const L=G.lang;
 modal(`<div class="pic">${evFace(e)}</div><h2>${e[L][0]}</h2><p>${e[L][1]}</p>${evBtn('0',e.a[0])}${evBtn('1',e.a[1])}`,b=>{const ans=k=>()=>{G.ev++;if(!G.seen.includes(e.id))G.seen.push(e.id);G.rc=[...G.rc.filter(x=>x!=e.id),e.id].slice(-6);if(e.w=='cat')stat('cat');
  const o=e.a[k].f({r:Math.random(),fee:x=>G.cash*=1-x*(sv(4)?.5:1),later:(id,n)=>{if(!G.nx.some(x=>x.id==id))G.nx.push({id,at:G.ev+n})},boost:(m,left)=>G.boost.push({m,left:left*(sv(8)&&m>1?2:1)}),pay:s=>{const x=Math.max(rate()*s,G.cash*.03,20)*evPay();earn(x);return x}});if(o.bad)stat('bad');SND[o.x?'hire':o.bad?'no':'buy']();save();
  modal(`<div class="pic">${evFace(e)}</div><p>${o[L]}</p>${o.x?`<div class="big">+${eur(o.x)}</div>`:''}${mbtn('x','OK')}`,b=>on(b,{x:shut}))};on(b,{0:ans(0),1:ans(1)})})}

/* ---- people in the street ---- */
const SK=['#eeb58a','#d99a6c','#f3c6a0','#b97a50'],SHC=['#4fb865','#ff8a2a','#5b8bd0','#ffd34d','#c7566b','#7a8a55','#8a4fb0'],HR=['#3a2430','#7b3f22','#e0b040','#20151f','#8d8a96'],pick=a=>a[Math.floor(Math.random()*a.length)];let walkers=0;
const roadSeen=()=>side.offsetHeight-wrap.scrollTop-ROAD+150<wrap.clientHeight;
/* Where to stop: somewhere in front of the shop, from its outer edge to the middle of the screen, away from who is already there. */
const spotAt=(i,f)=>{const L=i%2==0,busy=[...document.querySelectorAll('.walk')].filter(e=>e.at&&e.at[0]==i).map(e=>e.at[1]),a=f?55:30,b=f?150:200;let x,n=0;do{const d=a+Math.random()*(b-a);x=L?d:412-d}while(busy.some(y=>Math.abs(y-x)<34)&&++n<12);return x};
function walker(f){const pal=f&&f.pal;if(reduce||!f&&walkers>5||tab!='hill'||document.hidden)return;const y0=side.offsetHeight-wrap.scrollTop-ROAD,vis=[-1];G.s.forEach((s,i)=>{const y=y0-STEP*i;if(s.n&&y>110&&y<wrap.clientHeight+60)vis.push(i,i)});
 if(f){const a=app.getBoundingClientRect(),k=412/a.width;for(let j=vis.length;j--;)if(vis[j]<0?!roadSeen():(els[vis[j]].el.getBoundingClientRect().top-a.top)*k+143<262)vis.splice(j,1)}if(!vis.length)return;const i=pick(vis),host=i<0?$('#goal').parentElement:els[i].el,e=document.createElement('div');e.className='walk';e.style.top=(i<0?34:143)+'px';const o={k:pick(['','','long','cap','bald','bun','curl']),skin:pick(SK),shirt:pick(SHC),hair:pick(HR),capc:pick(SHC),mou:Math.random()<.2,hat:SEA&&Math.random()<.7?SEA.hat:''};if(o.k)o.mou=o.k=='bald';if(f&&!pal){const h=o.hat;for(const k in o)delete o[k];Object.assign(o,{skin:SK[0]},f.o,f.o.own?{}:{hat:h})}
 if(pal){for(const k in o)if(k!='hat')delete o[k];Object.assign(o,FIG.look(pal.f));if(o.hd||o.k=='cap')o.hat=''}
 const draw=a=>{N=isN?1:0;e.innerHTML=`<svg viewBox="-26 -62 52 64"><g class="b"${f&&f.s?` transform="scale(${f.s})"`:''}>${man(0,0,{...o,arm:a||o.arm})}</g></svg>${pal?`<b class="nm">${esc(pal.n)}</b>`:''}`;N=0};draw(0);host.append(e);walkers++;
 const L=i<0?null:i%2==0,from=i<0?(Math.random()<.5?-30:442):L?-30:442,to=i<0?412-from:spotAt(i,f),sp=1000/(f&&i>=0?58:42),flip=(a,b)=>b<a?' scaleX(-1)':'';
 const mv=(a,b,cb)=>{e.classList.toggle('fl',b<a);e.style.transform=`translateX(${b}px)`;e.animate([{transform:`translateX(${a}px)${flip(a,b)}`},{transform:`translateX(${b}px)${flip(a,b)}`}],{duration:Math.abs(b-a)*sp}).onfinish=()=>{e.classList.remove('fl');cb()}},end=()=>{e.remove();walkers--};
 if(i<0){draw(pal?'wave':!f&&Math.random()<.5?carry(G.area,pick(G.s.map((s,j)=>s.n?j:-1).filter(j=>j>=0))):0);mv(from,to,end)}else mv(from,to,()=>{if(pal)draw('wave');setTimeout(()=>{if(!e.isConnected)return walkers--;e.at=null;draw(carry(G.area,i));mv(to,from,end)},f?f.stay:900)});e.at=i<0?null:[i,to];if(f)e.wait=i<0?2.6:Math.max(1.5,Math.abs(to-from)*sp/1000+.15);return e}
function taxiGo(ms){const e=$('#taxi');if(!e||reduce)return;e.animate([{transform:'translateX(-80px)'},{transform:'translateX(500px)'}],{duration:ms>0?ms:5200})}

/* ---- repaint ---- */
const set=(e,s)=>{if(e&&e.textContent!==s)e.textContent=s};
/* The sign on the road only teaches the first steps: tap, buy, rent, hire. After the first relative it goes away for good. */
function goal(){const g=t('goals'),s=G.s;if(G.area||G.sold||s.some(x=>x.m))return'';return!s[0].on&&!G.alife?g[0]:s[1].n?g[3]:s[0].n<4?g[1]:g[2]}
const SKY=n=>`<svg viewBox="-17 -17 34 34" aria-hidden="true">${n?P('M5 -13A13.500 13.500 0 1 0 13 6A11 11 0 0 1 5 -13z','#ffe9a0',2.4):L([...Array(8)].map((_,i)=>{const a=i*Math.PI/4,c=Math.cos(a),d=Math.sin(a);return`M${c*11.5} ${d*11.5}L${c*14.5} ${d*14.5}`}).join(''),INK,4.4)+C(0,0,8.500,'#ffd34d',2.4)}</svg>`;
function paint(){const n=night();if(n!==isN){if(isN===false&&n)stat('night');dawnT=isN===true&&!n?1:0;isN=n;app.classList.toggle('night',n)}
 set($('#cash'),eur(G.cash));$('#cash').classList.toggle('sm',$('#cash').textContent.length>11);set($('#rate'),(app.dataset.fx=='fog'?'? ? ?':eur(rate()))+' '+t('persec'));set($('#recbtn b'),num(G.rec,1));
 const gt=goal();set($('#goal'),gt);$('#goal').hidden=!gt;
 const rs=RULE.st(),ru=$('#rule'),rh=G.area?`<small>${esc(RULE.n[G.lang])}</small><b>${esc(rs.s)}</b>`:SKY(n);if(ru.dataset.was!=rh){ru.innerHTML=rh;ru.dataset.was=rh;ru.classList.toggle('sky',!G.area);G.area?ru.removeAttribute('aria-label'):ru.setAttribute('aria-label',RULE.n[G.lang]+': '+rs.s)}ru.classList.toggle('live',!!rs.live);ru.classList.toggle('ready',!!rs.ready);ru.hidden=tab!='hill';
 const fx=RULE.fx&&RULE.on()?RULE.fx:SEA&&SEA.sky?'flake':'';if(SEA)$('#tree').classList.toggle('new',G.gift!=today().toDateString());if(app.dataset.fx!=fx){app.dataset.fx=fx;$('#weather').innerHTML=fx=='snow'||fx=='confetti'||fx=='flake'?[...Array(fx=='flake'?13:26)].map((_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${-(i*.43)%5}s;animation-duration:${3.4+(i%5)*.6}s;${fx=='confetti'?'background:'+['#e8443a','#ffd34d','#4fb865','#ff5fa2','#3477c6'][i%5]:fx=='flake'?'background:'+SEA.sky[i%SEA.sky.length]+(SEA.up?';animation-direction:reverse':'')+(SEA.conf?';border-radius:1px;height:10px':''):''}"></i>`).join(''):''}const fog=fx=='fog';
 const am=$('#amt'),al={max:t('max'),next:t('nxt')}[G.buy]||'×'+G.buy,ah=t('amt')+': <b>'+al+'</b>';if(am.dataset.was!=ah){am.innerHTML=ah;am.dataset.was=ah}
 const bh=G.boost.map(b=>`<span class="${b.m<1?'bad':''}">×${G.lang=='el'?String(b.m).replace('.',','):b.m} ${dur(b.left)}</span>`).join('');if($('#boosts').dataset.was!=bh){$('#boosts').innerHTML=bh;$('#boosts').dataset.was=bh}
 els.forEach((e,i)=>{if(e.own!=G.s[i].n>0)drawTer(i);const s=G.s[i],k=amount(i),c=cost(i,k),z=G.el.find(x=>x.i==i);if(e.volt){e.volt.hidden=!z;if(z)set(e.volt,z.w>0?dur(z.w):'×2  '+dur(z.b>60?Math.ceil(z.b/60)*60:z.b));e.volt.classList.toggle('w',!!z&&z.w>0)}e.btn.classList.toggle('off',G.cash<c);set(e.c,eur(c));
  if(!s.n){set(e.k,'');set(e.sub,t(i==0||G.s[i-1].n?'free':'soon'));return}
  const T=time(i),fast=s.m&&T<.4;set(e.q,'×'+s.n);set(e.k,'×'+k);set(e.inc,fog?'? ? ?':fast?eur(pay(i)*avg(i)/T)+'/'+t('s'):'+'+eur(pay(i)));e.bar.classList.toggle('full',!!fast);
  const nm=mileList().find(m=>m>s.n),w=SHOPS[i].when,now=w&&w==(night()?'night':'day');
  set(e.sub,!s.m&&!s.on?t('tap'):T>5&&(s.m||s.on)&&Math.floor(G.play/4)%2?t('in')+dur(Math.max(1,(1-s.p)*T)):now&&Math.floor(G.play/4)%3==0?t(w=='day'?'day':'nig'):nm?t('nextx')+nm:t('every')+dur(T))});
 const dots={kin:SHOPS.some((d,i)=>G.s[i].n&&!G.s[i].m&&G.cash>=mgOf(i)),ups:upgrades().some(u=>u.c<=G.cash),aw:awNew&&tab!='aw',world:canMove()};
 const pd=$('#palbtn .dot');if(pd)pd.hidden=!PALS.needs();
 $('#recbtn .dot').hidden=!(steps()>=Math.max(20,G.arec*.6)||(G.arec<AREA&&G.arec+steps()>=AREA));
 document.querySelectorAll('#nav button').forEach(b=>b.querySelector('.dot').hidden=!dots[b.dataset.t]);
 if(tab=='kin')document.querySelectorAll('#page [data-h]').forEach(b=>{const i=+b.dataset.h,o=G.s[i].n;set(b,o?eur(mgOf(i)):t('need')+sn(i));b.classList.toggle('off',!o||G.cash<mgOf(i))});if(tab=='kin')document.querySelectorAll('#page [data-l]').forEach(b=>{const c=lvPrice(+b.dataset.l),y=G.rec>=c;b.classList.toggle('off',!y);b.querySelector('.fair').hidden=!y||lossOf(c)>FAIR});
 if(tab=='kin'&&fam())set($('#els'),elTxt());
 if(tab=='ups'){if(upKey!=upK())pUps($('#page'));document.querySelectorAll('#page [data-u]').forEach(b=>b.classList.toggle('off',G.cash<+b.dataset.c))}
 if(tab=='world'){const mu=RMUL(G.area),ar=Math.min(AREA,G.arec),nxt=G.area<AREAS_N-1;set($('#art'),nxt?pn(G.area)+' → '+pn(G.area+1):ar<AREA?pn(G.area):t('allG'));set($('#kb'),t('keyb')+'×'+num(KEY5**G.area,1));$('#trv').hidden=!nxt;set($('#trv'),nxt?t('travel')+pn(G.area+1):'');$('#trv').classList.toggle('off',!canMove());$('#arf').style.transform=`scaleX(${ar/AREA})`;set($('#arc'),num(Math.round(ar*mu),1)+t('of')+num(AREA*mu,1)+' '+t('recs'));}
 recLive();pointer()}

/* ---- grills, smoke and fire: moved here, five times a second, because each step paints the floor again; they rest while a finger scrolls (see style.css) ---- */
let street_=null,scrollT=0,lifeT=0,barT=0,lifeN=0;for(const k of['scroll','touchstart','touchmove','wheel'])wrap.addEventListener(k,()=>scrollT=performance.now(),{passive:true});
const scrolling=(ms=160)=>performance.now()-scrollT<ms,tri=x=>{x%=2;return x>1?2-x:x};
function life(){lifeN+=.2;for(const e of[...els,street_]){if(!e||e.el.classList.contains('off'))continue;const k=isN?'n':'d';if(!e.mv||e.mvN!=k){e.mvN=k;e.mv=[...e.el.querySelectorAll(`svg.${k} .spit,svg.${k} .smk,svg.${k} .fire`)].map((x,j)=>[x,x.classList[0],j])}
  for(const[x,c,j]of e.mv){if(c=='spit')x.style.transform=`scaleX(${(1-.1*tri(lifeN/1.2)).toFixed(3)})`;else if(c=='fire'){const q=tri(lifeN/.4+j*.5);x.style.transform=`scale(${(1-.08*q).toFixed(3)},${(1+.12*q).toFixed(3)})`}else{const q=(lifeN/2.4+j/3)%1;x.style.transform=`translateY(${(8-22*q).toFixed(1)}px)`;x.style.opacity=(+x.getAttribute('opacity')*(1-q)).toFixed(2)}}}}

/* ---- clock ---- */
let awT=0;const daily=()=>{const d=new Date().toDateString();if(!sv(7)||G.day==d)return;G.day=d;const x=rate(true)*1800;if(x>0){earn(x);toast(t('gift')+eur(x));SND.hire()}};
const award=()=>{const l=newAwards();if(!l.length)return;awNew=1;SND.mile();toast(l.length>2?t('gotN').replace('#',l.length):t('got')+l.map(a=>a[G.lang][0]).join(', '));save();if(tab=='aw')go('aw',1)};
let amT=0,slow=0,wk=0,svT=0,tx=6;
function onPay(i,x,party){const T=time(i),now=performance.now();if(party){pop(i,t('party')+num(party),1);SND.mile();return}if(T<.4||now-(popAt[i]||0)<700)return;popAt[i]=now;pop(i,'+'+eur(x))}
/* Who says hello: anyone who works here. Each has ten greetings and repeats none until the others that fit were said. */
function hello(sec,hr=new Date().getHours()){const w=[...G.s.map((s,i)=>s.m?i:-1).filter(i=>i>=0),...(fam()&&G.met?[8,9]:[])];if(!w.length)return null;const h=pick(w),fe=SEA?feastIds(SEA.id,HK[h]):[],said=n=>G.hi.includes(h+'_'+n),sp=helloFit(h,sec,hr,sec>=offCap());
 G.hi=G.hi.filter(x=>x[0]!='f'||SEA&&x.startsWith('f_'+SEA.id+'_'));const fl=fe.filter(x=>!G.hi.includes(x));if(fl.length&&Math.random()<.75){const x=pick(fl);G.hi.push(x);mark(x);save();return x}
 let l=sp.filter(n=>!said(n));if(!l.length||Math.random()<.25)l=[1,2,3,4,5].filter(n=>!said(n));if(!l.length){G.hi=G.hi.filter(x=>!x.startsWith(h+'_'));l=[...sp,1,2,3,4,5]}const n=pick(l);G.hi.push(h+'_'+n);save();return helloId(h,n)}
function back(sec){if(sec<60)return;const x=away(sec);if(x>0){stat('away');save();modal(`<h2>${t('back')}</h2><p>${t('backB')}</p><div class="big">${eur(x)}</div><p>${t('backT')+dur(Math.round(sec/60)*60)}${sec>offCap()?t('cap').replace('12',Math.round(offCap()/3600)):''}</p>${mbtn('x',t('col'))}`,b=>on(b,{x:()=>{SND.hire();shut();const h=hello(sec);if(h)queue=[h]}}))}}
function frame(now){requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(dt>60){back(dt);dt=0}
 if(tripping)return;if(dt>0){tick(dt,onPay,onFam);RULE.tick(dt);slow+=dt;wk+=dt;svT+=dt;if(!talking)tx-=dt;talkTick(dt);
  if($('#modal').hidden){if(ev){if((evLeft-=dt)<0)drop()}else if(G.s[1].n&&(evAt-=dt)<0)offer()}
  if(tab=='hill'){const sc=scrolling();if(now-barT>(sc?90:30)){barT=now;els.forEach((e,i)=>{if(e.fill&&!e.el.classList.contains('off')){const v=Math.min(1,G.s[i].p).toFixed(3);if(v!==e.was){e.was=v;e.fill.style.transform=`scaleX(${v})`}}})}if(!reduce&&now-lifeT>200&&!scrolling(700)){lifeT=now;life()}}
  talkFrame();if(slow>(tab=='hill'&&scrolling()?.25:.1)){slow=0;paint();if((amT+=1)>6){amT=0;ambTick()}}if((awT+=dt)>1&&$('#modal').hidden){awT=0;if((seasonNow()||{}).id!=(SEA||{}).id&&$('#modal').hidden){const y=wrap.scrollTop;build();wrap.scrollTop=y}daily();award();if(fam()&&!G.met&&tab=='hill'&&G.sto>G.area&&$('#modal').hidden)meet();storyDue();if((tipT-=1)<=0||ev&&!G.tip.includes('ev'))tipDue()}if(wk>1.3){wk=0;const q=!talking&&!queue.length&&free()&&tab=='hill'&&walkers<6&&!reduce&&window.PALS&&PALS.pass();if(q)hold(()=>friend(q));else walker()}if(svT>5){svT=0;save()}if(tx<0){tx=14+Math.random()*12;if(car())taxiGo()}}
}

/* Street sound and voices. The words are in lines.js, the recordings in snd_*.js, loaded only when needed.
   Each place has snd_amb<number>.js: a loop, then short sounds (a bell, a horn, a gull) that come at random. AMB in ambidx.js says where they are. */
const BUF={},WAIT={},KEEP=[];
const TL=(el,en)=>G.lang=='el'?el:en;
/* ---- recordings ---- */
window.SNDPACK=(k,b)=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);const end=x=>{if(x){BUF[k]=x;if(k[0]!='a'){KEEP.push(k);if(KEEP.length>6)delete BUF[KEEP.shift()]}}const w=WAIT[k]||[];delete WAIT[k];w.forEach(f=>f(x))};
 try{ac.decodeAudioData(a.buffer,end,()=>end(null))}catch(e){end(null)}};
function sndLoad(k){return new Promise(ok=>{if(BUF[k]||!ac)return ok(BUF[k]||null);if(WAIT[k])return WAIT[k].push(ok);WAIT[k]=[ok];const e=document.createElement('script');e.src='snd_'+k+'.js';e.onload=()=>e.remove();e.onerror=()=>{e.remove();const w=WAIT[k]||[];delete WAIT[k];w.forEach(f=>f(null))};document.head.append(e)})}
async function clip(id){const c=VCLIP[id];if(!c||!G.vo||!ac||ac.state!='running')return null;const b=await sndLoad(packOf(id));return b&&{b,s:c[0],d:c[1]}}
/* ---- background sound ---- */
let amb=null,talking=0;
function ambTick(){const k=G.amb&&ac&&ac.state=='running'&&AMB[G.area]?'amb'+G.area:'';
 if(amb&&amb.k!=k){const o=amb;amb=null;try{o.g.gain.setTargetAtTime(0,ac.currentTime,.4);o.src&&o.src.stop(ac.currentTime+2);o.ev&&o.ev.stop(ac.currentTime+2)}catch(e){}if(o.k!='amb'+G.area)delete BUF[o.k]}
 if(k&&!amb){const a=amb={k,g:ac.createGain(),f:ac.createBiquadFilter()};a.g.gain.value=0;a.f.type='lowpass';a.f.frequency.value=16000;a.f.connect(a.g).connect(ac.destination);
  sndLoad(k).then(b=>{if(!b||amb!=a)return;const s=a.src=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.25;s.loopEnd=.25+AMB[k.slice(3)][0];s.connect(a.f);s.start(0,.25);a.b=b;a.t=ac.currentTime+4+Math.random()*5})}
 if(amb&&amb.b&&ac.currentTime>amb.t){const l=AMB[G.area];if(talking||l.length<2)amb.t=ac.currentTime+2;else{let i;do i=1+Math.floor(Math.random()*(l.length-1));while(i==amb.i&&l.length>2);amb.i=i;const s=amb.ev=ac.createBufferSource(),g=ac.createGain();s.buffer=amb.b;g.gain.value=.7+Math.random()*.4;s.connect(g).connect(amb.f);s.start(0,l[i][0],l[i][1]);amb.t=ac.currentTime+l[i][1]+7+Math.random()*14}}
 if(amb){const n=ac.currentTime;amb.g.gain.setTargetAtTime((isN?.5:.95)*(talking?.45:1)*(tab=='hill'?1:.45),n,.35);amb.f.frequency.setTargetAtTime(isN?2600:16000,n,.8)}}
/* ---- the story read aloud: s<scene>_<line>, one pack for each scene ---- */
let stoN=0,stoS=null;
function stoHush(){stoN++;if(stoS){try{stoS.stop()}catch(e){}stoS=null;talking=0;ambTick()}}
async function stoSay(id){stoHush();const n=stoN,c=await clip(id);if(!c||n!=stoN)return;const s=stoS=ac.createBufferSource(),g=ac.createGain();s.buffer=c.b;g.gain.value=.95;s.connect(g).connect(ac.destination);talking=1;ambTick();s.onended=()=>{if(stoS==s){stoS=null;talking=0;ambTick()}};s.start(ac.currentTime+.05,c.s,c.d)}
/* ---- one line ---- */
const whoN=c=>c.kin!=null?CAST(c.kin).n:c.n[G.lang=='el'?0:1],whoF=c=>{const k=c.kin!=null?CAST(c.kin):c;return face(k.o,k.bg,AREAS[G.area].look)};
let bub=null,srcs=[];
const hush=()=>{srcs.forEach(s=>{try{s.stop()}catch(e){}});srcs=[]};
function bubble(id,e,n){const f=id.split('+')[0],c=n||WHO[chOf(f)],two=id.includes('+'),x=document.createElement('div');x.className=e?'bub':'say3 '+(bubble.side=1-(bubble.side||0)?'r':'');
 x.innerHTML=(e?'':`<div class="f">${whoF(c)}</div>`)+`<p><b>${esc(two?id.split('+').map(i=>whoN(WHO[chOf(i)])).join(' + '):n||whoN(c))}</b>${esc(LINES[f][G.lang=='el'?0:1])}</p>`;$('#fx').append(x);lift();bub={x,e};talkFrame();return x}
function talkFrame(){if(!bub||!bub.e)return;bub.x.style.visibility=tab=='hill'?'':'hidden';const e=bub.e.firstChild||bub.e,a=app.getBoundingClientRect(),r=e.getBoundingClientRect(),k=412/a.width,w=bub.x.offsetWidth/2||90,h=bub.x.offsetHeight||40;if(!bub.e.isConnected||!r.width){bub.x.style.opacity=0;return}
 const px=(r.left+r.width/2-a.left)*k,py=(r.top-a.top)*k,x=Math.max(w+8,Math.min(404-w,px)),y=Math.max(104+h,py+2);bub.x.style.left=x-w+'px';bub.x.style.top=y-h-9+'px';bub.x.style.setProperty('--t',Math.max(14,Math.min(2*w-14,px-x+w))+'px')}
const nap=s=>new Promise(f=>setTimeout(f,s*1000));
async function say(id,e,n,quiet){const cs=quiet?[]:await Promise.all(id.split('+').map(clip)),txt=LINES[id.split('+')[0]][G.lang=='el'?0:1];let d=1.1+txt.length*.058;const got=cs.filter(Boolean),x=bubble(id,e,n);
 if(got.length){d=Math.max(...got.map(c=>c.d));got.forEach(c=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=c.b;g.gain.value=.95/got.length**.5;s.connect(g).connect(ac.destination);s.start(ac.currentTime+.05,c.s,c.d);srcs.push(s)})}
 await nap(d+.12);if(G.lang!='el'&&got.length)await nap(.5);srcs=[];if(bub&&bub.x==x)bub=null;x.classList.add('out');setTimeout(()=>x.remove(),220)}
/* ---- who talks, and when ---- */
let talkT=9,sceneT=75,old=[],oldS=[],queue=[];
const free=()=>$('#modal').hidden&&!document.hidden&&!tripping,car=()=>G.area!=17,lenaHere=()=>G.area>=8;
const here=c=>{const w=WHO[c];return w.kin==8?lenaHere():w.kin>8?fam()&&G.met:w.kin!=null?!!G.s[w.kin].m:c=='tx'?car():true};
const okLine=id=>!old.includes(id),mark=id=>{old.push(id);if(old.length>30)old.shift()};
/* the locals: ten of the place, and others when something happens */
let dawnT=0,richA=-1;
function react(k){const l=locIds(k).filter(okLine);if(l.length&&!queue.some(q=>/^p\d/.test(q)))queue.push(pick(l))}
function localLine(){const r=Math.random(),h=SEA?[...(LOC[SEA.id]?locIds(SEA.id):[]),...feastIds(SEA.id)]:[],own=locIds(G.area),l=a=>a.filter(okLine);
 if(dawnT>0&&!isN){dawnT=0;const d=l(locIds('dawn'));if(d.length)return pick(d)}
 if(richA!=G.area&&G.s.every(s=>s.n&&s.m)&&r<.12){richA=G.area;const d=l(locIds('rich'));if(d.length)return pick(d)}
 if(h.length&&Math.random()<.35){const d=l(h);if(d.length)return pick(d)}
 const far=[];for(let a=0;a<G.area;a++)if(alN(a)<10)far.push(...locIds(a).filter(x=>!alHas(+x.slice(1))));if(far.length&&Math.random()<.2){const d=l(far);if(d.length)return pick(d)}
 const nu=l(own.filter(x=>!alHas(+x.slice(1))));if(nu.length&&Math.random()<.7)return pick(nu);
 const a=r<.1&&l(h).length?l(h):isN&&r<.4?l(locIds('night')):l(own);return a.length?pick(a):null}
function moment(k,i){const id=MOMENT[k][i];if(id)queue=[id]}
async function hold(f){talking=1;ambTick();try{await f()}catch(e){hush();if(bub){bub.x.remove();bub=null}}talking=0;ambTick()}
const spot=id=>{if(id.includes('+')||tab!='hill'||!roadSeen())return null;const c=chOf(id),e=c=='xa'?$('#till'):c=='il'?$('#ilias'):null;return e&&!e.hidden&&!e.parentElement.hidden?e.querySelector(isN?'svg.n g':'svg.d g')&&{firstChild:e.querySelector((isN?'svg.n ':'svg.d ')+'g'),get isConnected(){return e.isConnected}}:null};
async function passer(c,id){const w=WHO[c];if(w.kin!=null||reduce){albMeet(id);return say(id,spot(id))}clip(id);
 if(w.taxi){if(!roadSeen())return say(id);taxiGo(9500);await nap(1.3);return say(id,$('#taxi'))}
 const c0=VCLIP[id],e=walker({o:w.o,s:w.s,stay:((G.vo&&c0?c0[1]:1.1+LINES[id][0].length*.058)+.6)*1000});if(!e){albMeet(id);return say(id)}await nap(e.wait);albMeet(id);return say(id,e)}
/* A friend from the crew comes to the shop, waves and says hello. Without a chosen voice only the words show. */
async function friend(q){const id=`g${q.v||1}_${q.say}`,quiet=!q.v;if(!quiet)clip(id);const c0=!quiet&&VCLIP[id],e=walker({pal:q,stay:((G.vo&&c0?c0[1]:1.1+LINES[id][0].length*.058)+.7)*1000});if(!e)return PALS.missed(q);await nap(e.wait);talkT=Math.max(talkT,8);return say(id,e,q.n,quiet)}
/* The driver who asks the way: the taxi stops in front of us, talks and drives off. */
async function taxiAsk(l){const e=$('#taxi');const go=(a,b,ms,ez)=>e.animate([{transform:`translateX(${a}px)`},{transform:`translateX(${b}px)`}],{duration:ms,easing:ez,fill:'forwards'});const m=go(-80,200,1700,'ease-out');clip(l[0]);await nap(1.8);
 try{for(const id of l){if(!free())return;mark(id);await say(id,chOf(id)=='tx'?e:null);await nap(.12)}}finally{m.cancel();if(e.isConnected){const n=go(200,500,1500,'ease-in');n.onfinish=()=>n.cancel()}}}
async function scene(s){if(s.cars&&!reduce&&$('#taxi')&&roadSeen())return taxiAsk(s.l);for(const id of s.l){if(!free())return;mark(id);await say(id,spot(id));await nap(.12)}}
function talkTick(dt){if(talking||!free())return;if(queue.length&&(!/^p\d/.test(queue[0])||tab=='hill')){const id=queue.shift();mark(id);talkT=Math.max(talkT,8);return void hold(()=>/^p\d/.test(id)?passer(id,id):say(id,spot(id)))}
 if(tab!='hill')return;talkT-=dt;sceneT-=dt;if(talkT>0)return;
 if(sceneT<0){const l=SCENES.map((s,i)=>i).filter(i=>{const s=SCENES[i];return !oldS.includes(i)&&(s.from||0)<=G.area&&(!s.cars||car()&&roadSeen())&&s.l.every(x=>x.split('+').every(y=>here(chOf(y))))});
  if(l.length){const i=pick(l);oldS.push(i);if(oldS.length>Math.max(2,l.length-2))oldS.shift();sceneT=150+Math.random()*120;talkT=22+Math.random()*16;return void hold(()=>scene(SCENES[i]))}sceneT=60}
 if(Math.random()<.6){const id=localLine();if(id){mark(id);talkT=20+Math.random()*18;return void hold(()=>passer(chOf(id),id))}}
 const kin=Math.random()<.4,cs=Object.keys(SOLO).filter(c=>(WHO[c].kin!=null)==kin&&here(c)&&SOLO[c].some(okLine));if(!cs.length){talkT=kin?.5:12;return}
 const c=pick(cs),fe=kin&&SEA?feastIds(SEA.id,c).filter(okLine):[],id=pick(fe.length&&Math.random()<.5?fe:SOLO[c].filter(okLine));mark(id);talkT=20+Math.random()*18;hold(()=>passer(c,id))}
document.addEventListener('visibilitychange',()=>{if(!ac)return;try{(document.hidden?ac.suspend():ac.resume()).catch(()=>{})}catch(e){}});

/* ---- start ---- */
$('#gear').onclick=settings;$('#recbtn').onclick=recInfo;$('#event').onclick=openEv;
$('#rule').onclick=()=>{const s=RULE.st();if(s.ready&&RULE.go){SND.buy();RULE.go();paint();save()}else modal(`<h2>${RULE.n[G.lang]}</h2><p>${RULE.d[G.lang]}</p>${mbtn('x','OK')}`,b=>on(b,{x:shut}))};
RT={toast,pop:s=>{const e=document.createElement('div');e.className='pop';e.textContent=s;e.style.left='110px';e.style.top=wrap.clientHeight-40+'px';$('#fx').append(e);setTimeout(()=>e.remove(),1100)},ask:(r,opts,say)=>modal(`<h2>${r.n[G.lang]}</h2><p>${say||r.d[G.lang]}</p>${opts.map((o,i)=>mbtn('o'+i,o[0])).join('')}${mbtn('no',t('cancel'),'w')}`,b=>on(b,{no:shut,...Object.fromEntries(opts.map((o,i)=>['o'+i,()=>{o[1]();SND.mile();shut();paint();save()}]))}))};
$('#amt').onclick=()=>{const o=[1,10,100,'next','max'];G.buy=o[(o.indexOf(G.buy)+1)%o.length];SND.tap();paint()};
$('#modal').onclick=e=>{if(e.target.id=='modal'&&e.target.querySelector('[data-b=x],[data-b=n],[data-b=no]'))shut()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#modal').hidden&&$('#modal [data-b=x],#modal [data-b=n],#modal [data-b=no]'))shut()});
addEventListener('resize',zoom);addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){}
try{G=raw?read(raw):fresh()}catch(e){G=fresh()}
if(!raw&&!/^el/i.test(navigator.language||'el'))G.lang='en';
zoom();build();wrap.scrollTop=1e6;back((Date.now()-G.at)/1000);requestAnimationFrame(x=>{last=x;frame(x)});wake();ambTick();
const loadSave=x=>{const g=read(x),at=+JSON.parse(x).at||Date.now();G=g;isN=null;ev=null;$('#event').hidden=true;G.at=Date.now();save();shut();tab='hill';build();wrap.scrollTop=1e6;back((Date.now()-at)/1000)};
window.GAME={num,wasDrag:()=>dragged,free:()=>free()&&tab=='hill',palGifts,SND,walker,mapW:()=>mapW,keep:save,ui:{modal,shut,mbtn,on,toast,TL,esc,eur,pn,name,settings,dur,newsOk,to,LOOK,face:i=>face(LOOK[i],LOOK[i].bg)},pack,load:loadSave,lang:()=>G.lang,st:()=>({tab,area:G.area,made:G.life,auto:G.s.some(x=>x.m),cap:offCap(),fix:fam()&&G.lx[1]<10&&G.el.length?Math.min(...G.el.map(x=>Math.max(0,x.w)+x.b)):0}),passer,scene,hold,say,react,localLine,mark,talk:f=>f({get ac(){return ac},get amb(){return amb},get bub(){return bub},get srcs(){return srcs},get talking(){return talking},set talkT(v){talkT=v},get talkT(){return talkT},set sceneT(v){sceneT=v},old,BUF,passer,hold}),story,present,albCard,tip,tipNow:()=>{tipT=0},howTo,fixAsk,meet,hello,recInfo,souCard,travel,placeCard,offer,openEv,go,build,save,paint,drawTer};
}

/* How many people play and how many are online. Once a day the app tells the game's own server on which day it last said so, and every two minutes
   that it is still open. Nothing about the player or the phone goes out. The server adds it up (server/gyros_count.py). Only inside the Android app, never in test builds.
   The numbers: hold the version number in the settings and type the owner's code. */
(()=>{
const D=window.Droid;if(!D||!D.version||!window.GNET||window.TESTAPP)return;
const {modal,shut,mbtn,on,TL}=GAME.ui,te=new TextEncoder,hex=a=>Array.from(new Uint8Array(a),x=>x.toString(16).padStart(2,'0')).join(''),word=()=>hex(crypto.getRandomValues(new Uint8Array(10)));
/* c = {p: the server's day of the last count, d: this phone's date then, n: the word of a message still without an answer, k: the owner's code} */
let c={};for(const f of[()=>localStorage.gyros_count,()=>GAME.heldF('count')[0]])if(!c.n&&!c.d)try{const o=JSON.parse(f()||'null');if(o&&typeof o=='object')c=o}catch(e){}
const keep=()=>{const s=JSON.stringify(c);try{localStorage.gyros_count=s}catch(e){}try{GAME.holdF('count',s)}catch(e){}};
const date=()=>new Date().toDateString();
let busy=0;
async function tell(){if(busy||document.hidden||c.d==date())return;busy=1;const now=date();
 try{if(!c.n){c.n=word();keep()}
  const r=await GNET(n=>n.talk('cnt/in',{n:c.n,p:Number.isInteger(c.p)?c.p:null},'cnt/ok/'+c.n));
  if(Number.isInteger(r.d)){c.p=r.d;c.d=now;delete c.n;keep()}}catch(e){}finally{busy=0}}
setTimeout(tell,20000);setInterval(tell,15*6e4);
/* online: a word that is new every time the game opens and is kept nowhere */
const me=word();let on1=0;const still=()=>{if(document.hidden)return;on1=1;GNET(n=>n.say('cnt/on',{n:me})).catch(()=>{})};
setTimeout(still,4000);setInterval(still,12e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)still();else if(on1){on1=0;GNET(n=>n.say('cnt/on',{n:me,x:1})).catch(()=>{})}});
/* ---- the owner's window ---- */
const mac=async(k,s)=>new Uint8Array(await crypto.subtle.sign('HMAC',await crypto.subtle.importKey('raw',te.encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign']),te.encode(s)));
const norm=s=>(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function ask(k){const n=word(),t=Date.now(),r=await GNET(async x=>x.talk('cnt/ask',{n,t,m:hex(await mac(k,`ask:${n}:${t}`))},'cnt/ans/'+n));
 if(r.no||typeof r.c!='string'||hex(await mac(k,`ans:${n}:${r.c}`))!=r.s)throw Error('code');
 const b=Uint8Array.from(r.c.match(/../g)||[],h=>parseInt(h,16));for(let i=0;i*32<b.length;i++){const p=await mac(k,`pad:${n}:${i}`);for(let j=0;j<32&&i*32+j<b.length;j++)b[i*32+j]^=p[j]}
 return JSON.parse(new TextDecoder().decode(b))}
const num=x=>(+x||0).toLocaleString(TL('el-GR','en-GB'));
function show(r){const top=Math.max(1,...r.days.map(x=>x[0])),W=300/r.days.length,box=(n,s)=>`<div><b>${num(n)}</b><span>${s}</span></div>`;
 modal(`<h2>${TL('Παίκτες','Players')}</h2><div class="cnton"><b>${num(r.on)}</b> ${TL('online τώρα','online now')}</div><div class="cnts">${box(r.today,TL('σήμερα','today'))}${box(r.week,TL('7 μέρες','7 days'))}${box(r.month,TL('30 μέρες','30 days'))}${box(r.total,TL('συνολικά','in all'))}</div>
 <div class="row"><div class="stat"><span>${TL('Νέοι σήμερα','New today')}</span><span>${num(r.new)}</span></div><div class="stat"><span>${TL('Χθες','Yesterday')}</span><span>${num(r.yesterday)}</span></div><div class="stat"><span>${TL('Μαζί online, το πιο πολύ σήμερα','Most online at once today')}</span><span>${num(r.top)}</span></div></div>
 <div class="row"><b>${TL('Οι τελευταίες 30 μέρες','The last 30 days')} (${TL('έως','up to')} ${num(top)})</b><svg class="cntg" viewBox="0 0 300 70" role="img" aria-label="${TL('Παίκτες ανά μέρα','Players a day')}">${r.days.map(([n,w],i)=>`<rect x="${(i*W+1).toFixed(1)}" y="${70-68*n/top}" width="${(W-2).toFixed(1)}" height="${68*n/top}" rx="1.5" fill="#ff8a2a"/><rect x="${(i*W+1).toFixed(1)}" y="${70-68*w/top}" width="${(W-2).toFixed(1)}" height="${68*w/top}" rx="1.5" fill="#4fb865"/>`).join('')}<path d="M0 69.5h300" stroke="#2b1b33"/></svg><small>${TL('Πράσινο: όσοι μπήκαν πρώτη φορά','Green: first time')}</small></div>
 
 <p>${TL('Μετράει κινητά που άνοιξαν το παιχνίδι με ίντερνετ, από τις ','Counts phones that opened the game online, since ')}${new Date(r.since+'T12:00').toLocaleDateString(TL('el-GR','en-GB'))}.</p>${mbtn('r',TL('Ανανέωση','Refresh'))}${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{x:shut,r:look}))}
function form(msg){modal(`<h2>${TL('Παίκτες','Players')}</h2><label class="row"><b>${TL('Κωδικός','Code')}</b><input id="cntk" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20"></label><p class="cerr" role="alert">${msg||''}</p>${mbtn('go',TL('Άνοιγμα','Open'))}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>on(b,{x:GAME.ui.settings,go:()=>{const k=norm(b.querySelector('#cntk').value);if(k.length<8)return b.querySelector('.cerr').textContent=TL('Ο κωδικός έχει 12 χαρακτήρες.','The code has 12 characters.');c.k=k;look()}}))}
async function look(){if(!c.k)return form();modal(`<h2>${TL('Παίκτες','Players')}</h2><p>${TL('Ένα λεπτάκι…','One moment…')}</p>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{x:()=>{go=0;shut()}}));let go=1;
 try{const r=await ask(c.k);keep();if(go)show(r)}catch(e){if(!go)return;if(e.message=='code'){delete c.k;keep();return form(TL('Λάθος κωδικός.','Wrong code.'))}form(TL('Ο μετρητής δεν απαντάει. Έλεγξε το ίντερνετ και ξαναπροσπάθησε.','The counter does not answer. Check your internet and try again.'));const i=document.querySelector('#cntk');if(i)i.value=c.k||''}}
window.COUNTBIND=b=>{const v=b.querySelector('.ver');if(!v)return;let T;const stop=()=>clearTimeout(T);v.style.touchAction='manipulation';v.style.userSelect=v.style.webkitUserSelect='none';v.oncontextmenu=e=>e.preventDefault();v.onpointerdown=()=>{stop();T=setTimeout(look,900)};v.onpointerup=v.onpointerleave=v.onpointercancel=stop};
window.COUNT={tell,still,look,ask,show};
})();

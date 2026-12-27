/* The family's group chat: a phone on the street (#chb), one conversation a day. A new one comes only after the last one was answered, so none is lost. Texts are in chats.js.
   G.ch: l every conversation so far [its number, when it came, the answer 0–2 or -1], s 1 when the newest was read. No earnings, only fun. */
'use strict';
(()=>{
const {modal,shut,mbtn,on,TL,esc,name,face}=GAME.ui,$=q=>document.querySelector(q),QUIET=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LINE=/^(>|\d+) (?:(=) |@(\w+) )?(.+)\|(.+)$/;let ALL=null;
/* [{open:[line…], ask:[{t, after:[line…]}…]}…]; a line is {w who, n 1 for a new name, p photo, t [Greek, English]} */
const all=()=>ALL||(ALL=CHATS.split('\n#\n').map(c=>{const o={open:[],ask:[]};for(const l of c.split('\n')){const m=LINE.exec(l);if(!m)continue;const x={w:m[1]=='>'?-1:+m[1],n:m[2]?1:0,p:m[3]||'',t:[m[4],m[5]]};if(x.w<0)o.ask.push({t:x.t,after:[]});else(o.ask.length?o.ask[o.ask.length-1].after:o.open).push(x)}return o}));
const ready=()=>G.area>0||G.sold>0||G.s[1].n>0,now=()=>+today(),day=t=>new Date(t).toDateString(),last=()=>G.ch.l[G.ch.l.length-1];
/* the next conversation: the first one not read yet, or the one read longest ago when there is none */
const nextId=()=>{const at=new Map();G.ch.l.forEach((x,i)=>at.set(x[0],i));let b=0,m=1e9;for(let i=0;i<all().length;i++){if(!at.has(i))return i;if(at.get(i)<m){m=at.get(i);b=i}}return b};
/* ---- photos, 204 by 124 ---- */
const sit=(d,bg='#8fb7b0',fl='#a9825a')=>`<rect width="204" height="124" fill="${bg}"/><rect y="96" width="204" height="28" fill="${fl}"/>`+d,big=(d,z=3,y=66)=>G_(102,y,d,z),soft=d=>`<g style="filter:blur(2.2px)">${d}</g>`;
const PHOTO={
thumb:()=>sit(soft('<ellipse cx="70" cy="70" rx="58" ry="34" fill="#fff" stroke="#8a7a70" stroke-width="3"/><ellipse cx="62" cy="66" rx="30" ry="15" fill="#9a5a2c"/><circle cx="92" cy="74" r="9" fill="#d8432f"/><path d="M204 130V22Q150 6 128 44T140 130z" fill="#eeb08a" stroke="#a8704e" stroke-width="3"/><path d="M146 34q16-12 32-6l-6 20q-16-2-26-14z" fill="#f8d8c4"/>'),'#c9a87a','#c9a87a'),
tv:()=>sit(R(46,22,112,76,'#5a4a3c',7,3)+R(56,31,74,57,'#a9d6c8',9,2.4)+L('M62 40l26 20-9 5 28 18',INK,2)+C(144,44,6,'#d9c7a0',2)+C(144,62,6,'#d9c7a0',2)+L('M96 22L76 4M104 22L132 6',INK,3)),
black:()=>'<rect width="204" height="124" fill="#17121c"/>',
forehead:()=>'<rect width="204" height="124" fill="#eeb58a"/>'+P('M-4 -4H208V26Q104 62 -4 26z','#8d8a96',3)+L('M40 74q62-12 124 0M52 90q50-9 100 0','#c98f6a',3)+P('M30 124q18-20 44-6M130 118q26-14 44 6','none',4),
blur:()=>`<g style="filter:blur(6px)">${sit(big(man(0,0,{k:'yia',shirt:'#6a5a90'}),2.2,122))}</g>`,
cat:()=>sit(big(cat(0,0),3.2,106)),goat:()=>sit(big(goat(),2.1,104),'#a9cfe0','#8fb56a'),clock:()=>sit(big(MISPIC.clock(),3.6,60),'#e8d2b0'),phone:()=>sit(big(MISPIC.phone(),3.6,62),'#d9c4e0'),coin:()=>sit(big(coin(0,0,12),3,62),'#5a4a60'),moon:()=>sit(big(MISPIC.moon(),3.4,58),'#1f2650','#2b3350'),rope:()=>sit(big(MISPIC.rope(),3.2,64)),
flamingo:()=>sit(big(PK(1),1.6,108),'#a9cfe0','#dcc9a0'),sign:()=>sit(big(PK(2),1.6,106),'#a9cfe0','#8fb56a'),toilet:()=>sit(big(PK(3),1.6,108),'#dfe9ee','#b9cbd3'),hens:()=>sit(big(PK(5),1.7,108),'#a9cfe0','#8fb56a'),laundry:()=>sit(big(PK(6),1.7,108),'#a9cfe0','#dcc9a0'),mascot:()=>sit(big(PK(7),1.55,106),'#a9cfe0','#8d879b'),
food:()=>sit('<ellipse cx="102" cy="82" rx="74" ry="26" fill="#fff" stroke="#2b1a2e" stroke-width="3"/><ellipse cx="102" cy="76" rx="50" ry="16" fill="#9a5a2c" stroke="#2b1a2e" stroke-width="2.4"/>'+C(84,72,7,'#e04334',2)+C(116,74,8,'#7cc04a',2)+C(102,66,6,'#ffd34d',2)+L('M80 46q-6-10 0-18M102 42q-6-10 0-18M124 46q-6-10 0-18','#fff',4),'#e8c98f','#b5713c'),
cake:()=>sit(P('M44 92V62q58-22 116 0v30q-58 20-116 0z','#f6dfb0',3)+P('M44 62q58-22 116 0-58 22-116 0z','#fff',3)+L('M82 56V34M102 54V30M122 56V34','#e8443a',5)+C(82,29,4,'#ffd34d',1.6)+C(102,25,4,'#ffd34d',1.6)+C(122,29,4,'#ffd34d',1.6),'#e0a8b8'),
chair:()=>sit(L('M76 104V22M128 104V62M76 62H128M80 104V62',INK,9)+L('M76 104V22M128 104V62M76 62H128M80 104V62','#4aa3df',5)+L('M78 30H92V56H78',"#4aa3df",4),'#f0e2c4'),
shoe:()=>sit(P('M48 100q-6-30 8-46l24-4q6 24 36 26 40 4 42 24z','#e8443a',3)+P('M44 98H160v9H44z','#fff',3)+L('M76 60l14-6M82 72l14-7M92 82l12-8','#fff',4),'#cbb8d8'),
fish:()=>sit(P('M40 66q50-44 104 0l28-22v44l-28-22q-54 44-104 0z','#7fb7d6',3)+C(64,60,5,'#fff',2)+C(65,60,2,INK,0)+L('M84 48q12 18 0 36','#2b6a8c',3),'#e9dcc2'),
sweater:()=>sit(P('M66 30h20q16 12 32 0h20l34 28-18 20-14-10v36H64V68L50 78 32 58z','#4fb865',3)+L('M68 62l12 10 12-10 12 10 12-10 12 10 10-8','#fff',4)+L('M68 82H138','#e8443a',5),'#e8d2b0'),
bill:()=>sit(P('M66 10H140V108l-9-7-9 7-9-7-10 7-9-7-10 7-9-7-9 7z','#fff',3)+L('M78 28H128M78 42H112M78 56H120M78 70H104',INK,3)+L('M78 88H128','#e8443a',5),'#5b8bd0'),
plant:()=>sit(P('M76 72H128l-7 34H83z','#c4553a',3)+L('M102 72V40M102 56L78 34M102 50L128 26','#4f8a3a',5)+C(78,30,11,'#67b556',2.4)+C(128,22,12,'#67b556',2.4)+C(102,34,13,'#7cc04a',2.4),'#cfe3e0'),
car:()=>sit(G_(102,96,taxi(),1.25),'#a9cfe0','#6d6b7d'),
key:()=>sit(L('M84 62H158M142 62V80M156 62V76',INK,13)+L('M84 62H158M142 62V80M156 62V76','#ffd34d',8)+C(66,62,22,'#ffd34d',3)+C(66,62,9,'#8fb7b0',3)),
map:()=>sit(P('M30 26l48-10 48 12 48-12v84l-48 12-48-12-48 10z','#f1e2b8',3)+L('M78 16V100M126 28V112','#c9b27c',2.4)+L('M46 84q20-30 44-20t60-30','#e8443a',4)+L('M144 26l14 14M158 26l-14 14','#e8443a',5),'#7a5a42'),
screen:()=>'<rect width="204" height="124" fill="#3b3338"/>'+R(16,10,172,104,'#8fb7b0',4,2)+R(34,20,136,84,'#c9b8a0',4,2)+R(54,31,96,62,'#e8d2b0',4,2)+R(74,42,56,40,'#fff',3,2)+T(102,68,'?',26,'#e8443a'),
egg:()=>sit(P('M36 78q-8-34 30-40 22-20 46 0 42-2 50 30-4 32-44 30-22 14-44 2-34 6-38-22z','#fff',3)+C(100,66,18,'#ffb52a',3)+C(94,60,4,'#ffe08a',0),'#4a4650','#4a4650'),
box:()=>sit(P('M50 52H154V104H50z','#c99a5e',3)+P('M50 52l-16-20 52 0 16 20M154 52l16-20-52 0-16 20','#dcb27a',3)+T(102,86,'!',30,'#e8443a'),'#d9c4e0')};
const PK=i=>window.CREW&&CREW.PRK?CREW.PRK[i].d('0100023'):big(goat(),1,0);
const pic=k=>{const w=N,s=SHD;N=0;SHD=0;try{return`<span class="ph"><svg viewBox="0 0 204 124" aria-hidden="true">${PHOTO[k]()}</svg></span>`}finally{N=w;SHD=s}};
/* ---- the screen ---- */
const COL=['#b8571b','#1f6f8b','#7a3a8c','#a5342c','#36506e','#b03a6e','#2e7a42','#7d5a00','','#0f7a6c','#c0562a'],nm=w=>name(w),L1=()=>TL(0,1);
const line=x=>x.n?`<div class="sys">${TL('Νέο όνομα ομάδας: ','New group name: ')}<b>${esc(x.t[L1()])}</b></div>`:`<div class="ms"><div class="fc">${face(x.w)}</div><div class="bb"><b style="color:${COL[x.w]}">${esc(nm(x.w))}</b>${x.p?pic(x.p):''}${esc(x.t[L1()])}</div></div>`,mine=t=>`<div class="ms me"><div class="bb">${esc(t[L1()])}</div></div>`;
const stamp=t=>{const a=day(t),n=now();return a==day(n)?TL('Σήμερα','Today'):a==day(n-864e5)?TL('Χθες','Yesterday'):new Date(t).toLocaleDateString(TL('el-GR','en-GB'),{day:'numeric',month:'long',...(new Date(t).getFullYear()!=new Date(n).getFullYear()?{year:'numeric'}:{})})};
/* the name the group has now: the last new one in what was said */
const title=()=>{for(let i=G.ch.l.length;i--;){const [id,,a]=G.ch.l[i],c=all()[id];if(!c)continue;if(i==G.ch.l.length-1&&!G.ch.s)continue;const s=[...c.open,...(a>=0&&c.ask[a]?c.ask[a].after:[])].filter(x=>x.n);if(s.length)return s[s.length-1].t[L1()]}return TL('Οικογένεια (κλειστή ομάδα)','Family (private group)')};
const talk=([id,t,a],open=1)=>{const c=all()[id];return c?`<div class="day">${stamp(t)}</div>`+(open?c.open.map(line).join('')+(a>=0?mine(c.ask[a].t)+c.ask[a].after.map(line).join(''):''):''):''};
let from=0,run=0;
function show(){const l=G.ch.l,q=last(),c=all()[q[0]],fresh=!G.ch.s,id=++run;from=Math.max(0,l.length-8);
 modal(`<div class="chh"><div class="av">${face(2)}</div><span><b id="cht">${esc(title())}</b><small>${TL('11 μέλη. Ο Στέλιος είναι σε σίγαση.','11 members. Stelios is on mute.')}</small></span></div><div class="cht" tabindex="0">${from?`<button class="old">${TL('Παλιότερα μηνύματα','Older messages')}</button>`:''}${l.slice(from,-1).map(x=>talk(x)).join('')}${talk(q,!fresh)}</div><div class="rs"></div>`,b=>{const B=b.querySelector('.cht'),F=b.querySelector('.rs'),down=()=>{B.scrollTop=B.scrollHeight},alive=()=>b.isConnected&&run==id,old=b.querySelector('.old');
  const older=()=>{const to=from;from=Math.max(0,from-8);const h=B.scrollHeight-B.scrollTop;old.insertAdjacentHTML('afterend',l.slice(from,to).map(x=>talk(x)).join(''));if(!from)old.remove();B.scrollTop=B.scrollHeight-h};if(old)old.onclick=()=>{GAME.SND.tap();older()};
  const end=()=>{F.innerHTML=`<p class="c">${TL('Αύριο θα έχουν πάλι κάτι να πουν.','They’ll have something to say again tomorrow.')}</p>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`;on(b,{x:shut});down()};
  const ask=()=>{F.innerHTML=`<p>${TL('Τι απαντάς;','What do you say?')}</p>${c.ask.map((x,i)=>`<button data-a="${i}">${esc(x.t[L1()])}</button>`).join('')}<button class="cx">${TL('Θα απαντήσω μετά','I’ll answer later')}</button>`;F.querySelector('.cx').onclick=shut;F.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{const a=+e.dataset.a;if(q[2]>=0)return;q[2]=a;GAME.keep();GAME.SND.tap();B.insertAdjacentHTML('beforeend',mine(c.ask[a].t));F.innerHTML='';down();btn();play(c.ask[a].after,end)});down()};
  /* the messages come one by one; a tap brings the rest at once */
  const play=(m,then)=>{let i=0,h=0,dots=null;const put=()=>{dots&&dots.remove();dots=null;const x=m[i++];B.insertAdjacentHTML('beforeend',line(x));if(x.n)$('#cht').textContent=x.t[L1()]},fin=()=>{clearTimeout(h);B.onclick=null;while(i<m.length)put();then()},step=()=>{if(!alive())return;if(i>=m.length)return fin();const x=m[i];if(!x.n){dots=document.createElement('div');dots.className='ms dt';dots.innerHTML=`<div class="fc">${face(x.w)}</div><div class="bb"><i></i><i></i><i></i></div>`;B.append(dots)}down();h=setTimeout(()=>{if(!alive())return;put();GAME.SND.tap();down();h=setTimeout(step,350)},x.n?300:Math.min(2100,520+x.t[L1()].length*17))};if(QUIET)return fin();B.onclick=e=>{if(!e.target.closest('.old'))fin()};step()};
  if(fresh){G.ch.s=1;GAME.keep();btn();play(c.open,ask)}else q[2]<0?ask():end();down()})}
/* ---- the phone on the street ---- */
const B=document.createElement('button');B.id='chb';B.className=$('#press').className;B.hidden=true;$('#press').after(B);B.innerHTML=`<svg viewBox="-13 -13 26 26" aria-hidden="true"><rect x="-6" y="-9.500" width="12" height="19" rx="2.500" fill="#3b3338" stroke="#2b1a2e" stroke-width="1.600"/><rect x="-4.300" y="-6.800" width="8.600" height="12" fill="#a9e0b4"/><path d="M-3 -4.500h5M-3 -1.800h6M-1 1h4" stroke="#2e7d46" stroke-width="1.500"/><circle cy="7.300" r="1" fill="#fff"/></svg><b hidden></b>`;
function btn(){const go=!!G.ch&&G.ch.l.length>0;B.hidden=GAME.st().tab!='hill'||!go;if(B.hidden)return;const q=last(),c=all()[q[0]],n=q[2]>=0||!c?0:G.ch.s?1:c.open.filter(x=>!x.n).length,b=B.querySelector('b');b.hidden=!n;b.textContent=n;B.setAttribute('aria-label',TL('Η ομαδική της οικογένειας','The family group chat')+(n?': '+n:''))}
B.onclick=()=>{GAME.SND.tap();show()};
/* one conversation a day, the next in line */
function tick(){if(document.hidden)return;if(ready()){if(!G.ch)G.ch={l:[],s:0};const q=last();if(!q||q[2]>=0&&day(q[1])!=day(now())&&now()>q[1]){G.ch.l.push([nextId(),now(),-1]);G.ch.s=0;GAME.keep()}}btn()}
/* what the phone says about the chat when the game is closed: tomorrow evening (a holiday speaks at 11:30, and there are always six hours between two), the first words of the next conversation, or of the one still not read; or what they are waiting an answer to */
const note=t=>{if(!G.ch||!G.ch.l.length)return null;const q=last(),i=q[2]>=0?nextId():q[0],c=all()[i];if(!c)return null;
 const d=new Date(t+864e5);d.setHours(18+i%3,i*17%60,0,0);const a=c.open.filter(x=>!x.n),x=q[2]<0&&G.ch.s?a[a.length-1]:a[0];return[d.getTime(),nm(x.w)+' · '+title(),(x.p?TL('Φωτογραφία. ','Photo. '):'')+x.t[L1()]]};
/* a tap on that notification opens the chat, once nothing else is on the screen */
let want=0;const asked=()=>{const D=window.Droid;if(D&&D.wants&&D.wants()=='chat')want=1;if(want&&G.ch&&G.ch.l.length&&$('#modal').hidden&&!document.hidden){want=0;show()}};
setInterval(()=>{tick();asked()},1000);tick();
window.CHAT={all,show,tick,btn,note,PHOTO,title,get last(){return last()}};
})();

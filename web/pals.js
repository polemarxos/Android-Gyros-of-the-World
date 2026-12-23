/* A crew of friends: who has got how far. Only inside the Android app (or a local test), like the cloud save.
   One friend makes a crew and gives its code to the others. Everything is sealed with a key made from the code, so the server sees only sealed text.
   On the server: save/<crew> holds the list of members, save/<crew + member> the card of one member. */
(()=>{
const K=window.CLOUDKIT;window.PALS={look(){},pins:()=>''};if(!K)return;
const U=GAME.ui,{modal,shut,mbtn,on,toast,TL,esc,pn}=U,AZ='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',MAX=20,te=new TextEncoder,td=new TextDecoder;
const code=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>AZ[x%32]).join(''),nice=c=>c.replace(/(.{4})(?=.)/g,'$1-'),clean=s=>(s||'').toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,'');
const err=k=>Error(k),MSG={net:()=>TL('Δεν βρίσκω τον server. Έλεγξε το ίντερνετ.','Can’t reach the server. Check your internet.'),nocode:()=>TL('Δεν υπάρχει παρέα με αυτόν τον κωδικό.','There is no crew with this code.'),full:()=>TL('Η παρέα γέμισε. Χωράει 20.','The crew is full. It holds 20.'),name:()=>TL('Γράψε ένα όνομα, 2 ως 14 γράμματα.','Write a name, 2 to 14 letters.')};
const say=e=>(MSG[e.message]||MSG.net)();
const gid=c=>K.hash('gyros-pals:'+c),cid=(c,i)=>K.hash('gyros-pals:'+c+':'+i),key=async c=>K.raw(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode('gyros-pals-key:'+c))));
const pack=async(k,o)=>({v:1,t:Date.now(),dev:'pals',d:await K.seal(k,te.encode(JSON.stringify(o)))}),read=async(k,r)=>{try{return JSON.parse(td.decode(await K.open(k,r.d)))}catch(e){return null}};
const num=(x,m)=>typeof x=='number'&&isFinite(x)?Math.max(0,Math.min(m,Math.floor(x))):0;
const card=()=>({n:G.pal.n,a:G.area,q:G.arec,l:G.lv.reduce((a,b)=>a+b,0),w:G.ach.length,t:Date.now()});
const tidy=(o,i)=>o&&!o.x&&typeof o.n=='string'?{i,n:o.n.slice(0,14),a:num(o.a,AREAS_N-1),q:num(o.q,1e9),l:num(o.l,80),w:num(o.w,99),t:num(o.t,9e15)}:null;
const list=o=>o&&Array.isArray(o.m)?o.m.filter(x=>typeof x=='string'&&/^[A-Z2-9]{8}$/.test(x)).slice(0,MAX):[];
const far=(x,y)=>y.a-x.a||y.q-x.q||y.l-x.l||x.t-y.t;
let L=[],at=0,busy=0,last='';
try{const o=JSON.parse(localStorage.gyros_pals||'{}');if(G.pal&&o.c==G.pal.c)L=o.l.map(x=>tidy(x,x.i)).filter(Boolean)}catch(e){}
/* Sends my card and brings everybody's. */
async function sync(join){const P=G.pal;if(!P||busy)return;busy=1;try{const k=await key(P.c),g=await gid(P.c),mine=card(),put=await pack(k,mine);
 const l=await K.net(async n=>{const r=await n.get('save/'+g);if(!r&&join=='in')throw err('nocode');const m=list(r&&await read(k,r));
  if(!m.includes(P.i)){if(m.length>=MAX)throw err('full');m.push(P.i);await n.put('save/'+g,await pack(k,{m}))}
  await n.put('save/'+await cid(P.c,P.i),put);
  return Promise.all(m.filter(i=>i!=P.i).map(async i=>{const r=await n.get('save/'+await cid(P.c,i));return r&&tidy(await read(k,r),i)}))});
 if(G.pal!==P&&!(G.pal&&G.pal.c==P.c))return;
 const was=L.length?new Set(L.filter(x=>x.i!=P.i&&far(x,L.find(y=>y.i==P.i)||x)<0).map(x=>x.i)):null,known=new Set(L.map(x=>x.i));
 L=[...l.filter(Boolean),tidy(mine,P.i)].sort(far);at=Date.now();last=JSON.stringify([mine.a,mine.q,mine.l]);
 if(was){const me=L.findIndex(x=>x.i==P.i),up=L.slice(0,me).filter(x=>known.has(x.i)&&!was.has(x.i)),dn=L.slice(me+1).filter(x=>was.has(x.i));
  if(up.length)toast(TL('Σε πέρασε: ','Passed you: ')+up[0].n+'!');else if(dn.length)toast(TL('Πέρασες: ','You passed: ')+dn[0].n+'!')}
 try{localStorage.gyros_pals=JSON.stringify({c:P.c,l:L})}catch(e){}draw()}finally{busy=0}}
async function leave(){const P=G.pal,k=await key(P.c),g=await gid(P.c);await K.net(async n=>{const r=await n.get('save/'+g),m=list(r&&await read(k,r)).filter(i=>i!=P.i);await n.put('save/'+await cid(P.c,P.i),await pack(k,{x:1}));await n.put('save/'+g,await pack(k,{m}))});G.pal=null;GAME.keep();L=[];try{localStorage.removeItem('gyros_pals')}catch(e){}draw()}
/* ---- what the player sees ---- */
const COL=['#e8443a','#3477c6','#3f9b56','#8a4fb0','#d9822b','#2f9e96','#c2417c','#6b5560'],hue=i=>COL[[...i].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7)%8],let1=n=>esc([...n][0].toUpperCase());
const ago=t=>{const h=Math.floor((Date.now()-t)/36e5),d=Math.floor(h/24);return h<1?TL('τώρα','now'):h<24?TL(`πριν ${h} ${h==1?'ώρα':'ώρες'}`,`${h} h ago`):d<2?TL('χθες','yesterday'):TL(`πριν ${d} μέρες`,`${d} days ago`)};
function html(){const P=G.pal;if(!P)return`<p>${TL('Δες ποιος φίλος σου έχει φτάσει πιο μακριά. Θα τους βλέπεις και πάνω στον χάρτη.','See which friend has got the farthest. You’ll see them on the map too.')}</p>${mbtn('pn',TL('Φτιάξε παρέα','Start a crew'))}${mbtn('pi',TL('Έχω κωδικό','I have a code'),'w')}`;
 return`<ol class="pals">${(L.length?L:[tidy(card(),P.i)]).map((x,k)=>`<li class="${x.i==P.i?'me':''}"><b class="pk">${k+1}</b><i style="background:${hue(x.i)}">${let1(x.n)}</i><span><b>${esc(x.n)}${x.i==P.i?TL(' (εσύ)',' (you)'):''}</b><small>${x.a+1}. ${pn(x.a)} · ${GAME.num(Math.round(x.q*RMUL(x.a)))} ${TL('συνταγές','recipes')}${x.i==P.i?'':' · '+ago(x.t)}</small></span></li>`).join('')}</ol>${L.length<2?`<p>${TL('Είσαι μόνος προς το παρόν. Κάλεσε κάποιον!','You are alone for now. Invite someone!')}</p>`:''}${mbtn('pc',TL('Κάλεσε φίλο','Invite a friend'))}${mbtn('pl',TL('Φύγε από την παρέα','Leave the crew'),'w')}`}
function draw(){const e=document.querySelector('#pals');if(e){e.innerHTML=html();bind(e)}const m=document.querySelector('#palpins');if(m)m.innerHTML=pins()}
const fld=(id,l,m)=>`<label class="row"><b>${l}</b><input id="${id}" type="text" autocomplete="off" spellcheck="false" maxlength="${m}"></label>`;
function form(join){modal(`<h2>${join?TL('Μπες στην παρέα','Join a crew'):TL('Νέα παρέα','New crew')}</h2>${fld('pnm',TL('Πώς σε λένε;','What’s your name?'),14)}${join?fld('pcd',TL('Κωδικός παρέας','Crew code'),20):''}<p>${TL('Όποιος έχει τον κωδικό βλέπει το όνομά σου, πού έφτασες, τις συνταγές σου και πότε έπαιξες.','Whoever has the code sees your name, how far you got, your recipes and when you played.')}</p><p class="cerr" role="alert"></p>${mbtn('go',join?TL('Μπες','Join'):TL('Φτιάξ’ την','Create it'))}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>{const E=b.querySelector('.cerr'),go=b.querySelector('[data-b=go]');on(b,{x:show,go:async()=>{
 const n=b.querySelector('#pnm').value.trim().replace(/\s+/g,' '),c=join?clean(b.querySelector('#pcd').value):code(12);if([...n].length<2)return E.textContent=MSG.name();if(c.length!=12)return E.textContent=MSG.nocode();
 go.disabled=true;E.textContent=TL('Ένα λεπτάκι…','One moment…');G.pal={c,i:code(8),n};L=[];try{await sync(join?'in':'new');GAME.keep();join?show():invite()}catch(e){G.pal=null;if(b.isConnected){go.disabled=false;E.textContent=say(e)}else toast(say(e))}draw()}})})}
function invite(){const c=nice(G.pal.c);modal(`<h2>${TL('Κάλεσε φίλο','Invite a friend')}</h2><p>${TL('Στείλε του αυτόν τον κωδικό. Πατάει το εικονίδιο της παρέας, δίπλα στις ρυθμίσεις, και μετά «Έχω κωδικό».','Send them this code. They tap the crew icon, next to the settings, then “I have a code”.')}</p><div class="rkey">${c}</div>${mbtn('c',TL('Αντιγραφή μηνύματος','Copy a message'))}${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{x:show,c:()=>navigator.clipboard&&navigator.clipboard.writeText(TL('Παίζω «Ο Γύρος του Κόσμου». Έλα στην παρέα μου! Κωδικός: ','I’m playing Gyros of the World. Join my crew! Code: ')+c+'\nhttps://polemarxos.github.io/app/gyros/').then(()=>toast(TL('Αντιγράφηκε','Copied')),()=>toast(TL('Δεν αντιγράφηκε. Γράψε τον κωδικό.','Not copied. Write the code down.')))}))}
function bind(e){on(e,{pn:()=>form(0),pi:()=>form(1),pc:invite,pl:()=>modal(`<h2>${TL('Να φύγεις από την παρέα;','Leave the crew?')}</h2><p>${TL('Οι άλλοι δεν θα σε βλέπουν πια. Με τον κωδικό ξαναμπαίνεις όποτε θέλεις.','The others won’t see you any more. The code lets you back in whenever you like.')}</p>${mbtn('y',TL('Ναι, φεύγω','Yes, leave'),'red')}${mbtn('n',TL('Άκυρο','Cancel'),'w')}`,b=>on(b,{n:show,y:()=>{shut();leave().then(show,x=>toast(say(x)))}}))})}
/* friends on the map: a round pin with the first letter, side by side when they are in the same place */
function pins(){if(!G.pal)return'';const s=1500/GAME.mapW(),by={};return L.filter(x=>x.i!=G.pal.i).map(x=>{const k=by[x.a]=(by[x.a]||0)+1;if(k>4)return'';const[X,Y]=ROUTE.stops[x.a],r=20*s,cx=X+(k-1)*30*s+(x.a==G.area?34*s:0),cy=Y+40*s;return`<g transform="translate(${cx} ${cy})"><path d="M${-7*s} ${-15*s}L0 ${-32*s}L${7*s} ${-15*s}z" fill="#2b1a2e"/><circle r="${r}" fill="${hue(x.i)}" stroke="#fff6e2" stroke-width="${4*s}"/><text y="${8.500*s}" text-anchor="middle" font-family="Num" font-weight="900" font-size="${24*s}" fill="#fff">${let1(x.n)}</text></g>`}).join('')}
const look=()=>{if(G.pal&&Date.now()-at>60000)sync().catch(()=>{})};
const show=()=>{modal(`<h2>${TL('Η παρέα','Your crew')}</h2><div id="pals"></div>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{x:shut}));draw();look()};
window.PALS={look,pins};
const B=document.querySelector('#palbtn'),man=(x,c)=>`<circle cx="${x}" cy="-4.500" r="4.200" fill="#e9b48a" stroke="#2b1a2e" stroke-width="1.800"/><path d="M${x-6.5} 10q0-8.500 6.500-8.500t6.500 8.500z" fill="${c}" stroke="#2b1a2e" stroke-width="1.800" stroke-linejoin="round"/>`;
B.innerHTML=`<svg viewBox="-13 -13 26 26">${man(-5.5,'#3477c6')}${man(5.5,'#e8443a')}</svg>`;B.setAttribute('aria-label',TL('Η παρέα','Your crew'));B.hidden=false;B.onclick=show;
setInterval(()=>{if(G.pal&&!document.hidden&&JSON.stringify([G.area,G.arec,G.lv.reduce((a,b)=>a+b,0)])!=last)sync().catch(()=>{})},600000);setTimeout(look,9000);
window.PALTEST={sync,leave,get L(){return L},gid,cid};
})();

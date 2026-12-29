/* Cloud save and phone notifications. Both work only inside the Android app (or a local test), so the page shows nothing about them elsewhere.
   Server: the broker on the user's own Oracle machine. Account: a random data key, sealed once with the password and once with the recovery key.
   The save is sealed with the data key on the phone; the server only ever sees sealed text. */
(()=>{
const D=window.Droid,ON=!!D||/[?&]cloud\b/.test(location.search);window.CLOUDROW=()=>'';window.CLOUDBIND=()=>{};if(!ON)return;
const U=GAME.ui,{modal,shut,mbtn,on,toast,TL,esc}=U,URLB='wss://boardgamesagk.duckdns.org/mqtt',ROOT='bg/gyros/v1/',ITER=210000,AZ='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const te=new TextEncoder,td=new TextDecoder,b64=a=>{let s='';for(const x of new Uint8Array(a))s+=String.fromCharCode(x);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let C=null;for(const f of[()=>localStorage.gyros_cloud,()=>GAME.heldF('cloud')[0]])if(!C||!C.dev)try{C=JSON.parse(f()||'null')}catch(e){}if(!C||typeof C!='object')C={};if(!C.dev)C.dev=b64(rnd(6));
const keep=()=>{const s=JSON.stringify(C);try{localStorage.gyros_cloud=s}catch(e){}GAME.holdF('cloud',s)};keep();
/* ---- a very small MQTT client: open, do the work, close ---- */
const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{const o=[h];let l=b.length;do{const d=l%128;l=l>>7;o.push(d|(l?128:0))}while(l);return new Uint8Array([...o,...b])};
function net(work){return new Promise((ok,no)=>{let ws,buf=[],msgs={},wait=[],id=1,done=0;const end=(f,v)=>{if(done)return;done=1;clearTimeout(T);try{ws.send(new Uint8Array([0xe0,0]));ws.close()}catch(e){}f(v)},T=setTimeout(()=>end(no,Error('net')),15000);
 const need=k=>new Promise(r=>wait.push([k,r])),hit=k=>{const i=wait.findIndex(w=>w[0]==k);if(i>=0)wait.splice(i,1)[0][1]()};
 try{ws=new WebSocket(URLB,'mqtt')}catch(e){return end(no,Error('net'))}ws.binaryType='arraybuffer';ws.onerror=ws.onclose=()=>end(no,Error('net'));
 ws.onopen=()=>ws.send(pkt(0x10,[...str('MQTT'),4,2,0,60,...str('gy'+Array.from(rnd(8),x=>x.toString(16).padStart(2,'0')).join(''))]));
 ws.onmessage=e=>{buf.push(...new Uint8Array(e.data));for(;;){let l=0,m=1,i=1;for(;;){if(i>=buf.length)return;const d=buf[i++];l+=(d&127)*m;m*=128;if(d<128)break}if(buf.length<i+l)return;const h=buf[0],b=buf.slice(i,i+l);buf=buf.slice(i+l);
  if(h==0x20){if(b[1])return end(no,Error('net'));api().then(v=>end(ok,v),x=>end(no,x))}else if(h>>4==3){const n=b[0]*256+b[1];msgs[td.decode(new Uint8Array(b.slice(2,2+n)))]=td.decode(new Uint8Array(b.slice(2+n)))}else if(h==0xd0)hit('pong');else if(h==0x40)hit('ack'+(b[0]*256+b[1]))}};
 const api=()=>work({get:async t=>{const n=id++;ws.send(pkt(0x82,[n>>8,n&255,...str(ROOT+t),0]));ws.send(new Uint8Array([0xc0,0]));await need('pong');const m=msgs[ROOT+t];return m?JSON.parse(m):null},
  put:async(t,o)=>{const n=id++;ws.send(pkt(0x33,[...str(ROOT+t),n>>8,n&255,...te.encode(JSON.stringify(o))]));await need('ack'+n)},
  /* say o and make sure that it left */
  say:async(to,o)=>{ws.send(pkt(0x30,[...str(ROOT+to),...te.encode(JSON.stringify(o))]));ws.send(new Uint8Array([0xc0,0]));await need('pong')},
  /* say o at one topic and wait for the answer at another (count.js) */
  talk:async(to,o,from)=>{const n=id++;ws.send(pkt(0x82,[n>>8,n&255,...str(ROOT+from),0]));ws.send(pkt(0x30,[...str(ROOT+to),...te.encode(JSON.stringify(o))]));for(;;){if(done)throw Error('net');const m=msgs[ROOT+from];if(m)return JSON.parse(m);await new Promise(r=>setTimeout(r,100))}}})})}
window.GNET=net;
/* ---- keys ---- */
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s))).slice(0,12),x=>x.toString(16).padStart(2,'0')).join('');
const clean=s=>(s||'').trim().toLowerCase().replace(/[^a-z0-9_]/g,''),cleanR=s=>(s||'').toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,'');
const derive=async(p,salt,iter)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:iter},await crypto.subtle.importKey('raw',te.encode(p),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const raw=k=>crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt','decrypt']);
const seal=async(k,d)=>{const iv=rnd(12);return b64(iv)+'.'+b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,d))},open=async(k,s)=>{const[a,b]=s.split('.');return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(a)},k,un(b)))};
const newR=()=>Array.from(rnd(16),x=>AZ[x%32]).join('').replace(/(.{4})(?=.)/g,'$1-');
const err=k=>Error(k);
async function create(user,pw){const id=await hash('gyros-user:'+user),key=rnd(32),R=newR(),salt=rnd(16),rsalt=rnd(16),wrapP=await seal(await derive(pw,salt,ITER),key),wrapR=await seal(await derive(cleanR(R),rsalt,ITER),key),A={v:1,iter:ITER,salt:b64(salt),wrapP,rsalt:b64(rsalt),wrapR,t:Date.now()};
 await net(async n=>{if(await n.get('acct/'+id))throw err('taken');await n.put('acct/'+id,A)});C={dev:C.dev,user,id,key:b64(key),acct:A};keep();await up();return R}
async function enter(user,secret,rec,npw){const id=await hash('gyros-user:'+user),a=await net(n=>n.get('acct/'+id));if(!a)throw err('nouser');let key;
 if(!(a.iter>=1e4&&a.iter<=2e6))throw err('net');
 try{key=await open(await derive(rec?cleanR(secret):secret,un(rec?a.rsalt:a.salt),a.iter),rec?a.wrapR:a.wrapP)}catch(e){throw err(rec?'badr':'badp')}
 if(rec){const salt=rnd(16);a.salt=b64(salt);a.iter==ITER||(a.iter=a.iter);a.wrapP=await seal(await derive(npw,salt,a.iter),key);a.t=Date.now();await net(n=>n.put('acct/'+id,a))}
 C={dev:C.dev,user,id,key:b64(key),acct:a};keep();return down()}
/* ---- the save itself ---- */
let lastTxt='',busy=0;
const core=s=>s.replace(/"at":\d+/,'');
/* all the money ever made: it only grows, so a smaller number means that progress was lost, and then nothing is sent without asking */
const made=s=>{try{return+JSON.parse(s).life||0}catch(e){return 0}},less=n=>(n||0)>made(GAME.pack())*1.0001+1;
async function up(){if(!C.key||busy)return;busy=1;try{const s=GAME.pack(),t=Date.now(),d=await seal(await raw(un(C.key)),te.encode(s));await net(async n=>{const a=await n.get('acct/'+C.id);if(a)C.acct=a;else if(C.acct)await n.put('acct/'+C.id,C.acct);await n.put('save/'+C.id,{v:1,t,dev:C.dev,d})});lastTxt=core(s);C.t=t;C.l=made(s);keep()}finally{busy=0}}
async function down(){const r=await net(n=>n.get('save/'+C.id));if(!r)return null;try{return{t:r.t,dev:r.dev,s:td.decode(await open(await raw(un(C.key)),r.d))}}catch(e){throw err('broken')}}
const info=s=>{try{const o=JSON.parse(s);return`${o.area+1}. ${U.pn(o.area)} · ${U.eur(o.cash)}`}catch(e){return'?'}},when=t=>new Date(t).toLocaleString(TL('el-GR','en-GB'),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
let asking=0;
function choose(r,after){asking=1;modal(`<h2>${TL('Ποια πρόοδο κρατάμε;','Which progress do we keep?')}</h2><p>${TL('Στο cloud υπάρχει διαφορετική πρόοδος από αυτή του κινητού.','The cloud has a different one from this phone.')}</p><div class="row"><b>${TL('Στο cloud','In the cloud')}</b>${esc(info(r.s))}<br><small>${when(r.t)}</small></div><div class="row"><b>${TL('Σε αυτό το κινητό','On this phone')}</b>${esc(info(GAME.pack()))}</div>${mbtn('c',TL('Κράτα αυτή του cloud','Keep the cloud’s'))}${mbtn('p',TL('Κράτα αυτή του κινητού','Keep the phone’s'),'w')}`,b=>on(b,{
 c:()=>{asking=0;shut();try{GAME.load(r.s);C.t=r.t;C.l=made(r.s);keep();lastTxt=core(r.s)}catch(e){toast(MSG.broken())}after&&after()},p:()=>{asking=0;shut();up().then(()=>toast(TL('Αποθηκεύτηκε στο cloud','Saved to the cloud')),fail);after&&after()}}))}
const MSG={net:()=>TL('Δεν βρίσκω τον server. Έλεγξε το ίντερνετ.','Can’t reach the server. Check your internet.'),taken:()=>TL('Το όνομα υπάρχει ήδη. Διάλεξε άλλο.','That name is taken. Pick another.'),nouser:()=>TL('Δεν υπάρχει τέτοιο όνομα.','There is no such name.'),badp:()=>TL('Λάθος κωδικός.','Wrong password.'),badr:()=>TL('Λάθος κλειδί ανάκτησης.','Wrong recovery key.'),broken:()=>TL('Η αποθήκευση στο cloud δεν διαβάζεται. Η πρόοδος στο κινητό είναι εντάξει.','The cloud save can’t be read. Your phone’s progress is fine.'),
 u:()=>TL('Το όνομα θέλει 3 ως 16 λατινικά γράμματα ή αριθμούς.','The name needs 3 to 16 letters or digits.'),p:()=>TL('Ο κωδικός θέλει τουλάχιστον 8 χαρακτήρες.','The password needs at least 8 characters.'),same:()=>TL('Οι δύο κωδικοί δεν είναι ίδιοι.','The two passwords are not the same.')};
const say=e=>(MSG[e.message]||MSG.net)(),fail=e=>toast(say(e));
const fld=(id,l,ty='text',ac='off')=>`<label class="row"><b>${l}</b><input id="${id}" type="${ty}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" maxlength="64"></label>`;
function form(k){const rec=k=='rec',neu=k=='new';modal(`<h2>${neu?TL('Νέος λογαριασμός','New account'):rec?TL('Νέος κωδικός','New password'):TL('Σύνδεση','Sign in')}</h2>${fld('cu',TL('Όνομα χρήστη','User name'),'text','username')}${rec?fld('cr',TL('Κλειδί ανάκτησης','Recovery key')):''}${fld('cp',rec?TL('Ο νέος κωδικός','The new password'):TL('Κωδικός','Password'),'password',neu||rec?'new-password':'current-password')}${neu||rec?fld('c2',TL('Ξανά ο κωδικός','The password again'),'password','new-password'):''}<p class="cerr" role="alert"></p>${mbtn('go',neu?TL('Δημιουργία','Create'):rec?TL('Αλλαγή κωδικού','Change password'):TL('Σύνδεση','Sign in'))}${k=='in'?mbtn('f',TL('Ξέχασα τον κωδικό','I forgot my password'),'w'):''}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>{const v=i=>(b.querySelector('#'+i)||{value:''}).value,E=b.querySelector('.cerr'),go=b.querySelector('[data-b=go]');
 on(b,{x:panel,f:()=>form('rec'),go:async()=>{const u=v('cu').trim().toLowerCase(),p=v('cp');if(u!=clean(u)||u.length<3||u.length>16)return E.textContent=MSG.u();if((neu||rec)&&p.length<8)return E.textContent=MSG.p();if((neu||rec)&&p!=v('c2'))return E.textContent=MSG.same();
  go.disabled=true;E.textContent=TL('Ένα λεπτάκι…','One moment…');try{if(neu){const R=await create(u,p);key(R)}else{const r=await enter(u,rec?v('cr'):p,rec,p);if(!r){await up();panel()}else if(core(r.s)==core(GAME.pack()))panel();else choose(r)}}catch(e){if(b.isConnected){go.disabled=false;E.textContent=say(e)}else fail(e)}}})})}
function key(R){modal(`<h2>${TL('Κλειδί ανάκτησης','Recovery key')}</h2><p>${TL('Γράψ’ το κάπου. Αν ξεχάσεις τον κωδικό, μόνο με αυτό παίρνεις πίσω την πρόοδό σου. Δεν θα το ξαναδείς.','Write it down. If you forget your password, only this brings your progress back. You won’t see it again.')}</p><div class="rkey">${R}</div>${mbtn('c',TL('Αντιγραφή','Copy'),'w')}${mbtn('ok',TL('Το έγραψα','I wrote it down'))}`,b=>on(b,{c:()=>navigator.clipboard&&navigator.clipboard.writeText(R).then(()=>toast(TL('Αντιγράφηκε','Copied')),()=>{}),ok:panel}))}
function panel(){if(!C.key)return modal(`<h2>Cloud save</h2><p>${TL('Κράτα την πρόοδό σου ασφαλή και συνέχισε σε άλλο κινητό. Κλειδώνεται με τον κωδικό σου πριν φύγει από το κινητό.','Keep your progress safe and go on with another phone. It is locked with your password before it leaves the phone.')}</p>${mbtn('n',TL('Νέος λογαριασμός','New account'))}${mbtn('i',TL('Έχω λογαριασμό','I have an account'),'w')}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>on(b,{n:()=>form('new'),i:()=>form('in'),x:U.settings}));
 modal(`<h2>Cloud save</h2><p>${TL('Συνδεδεμένος ως','Signed in as')} <b>${esc(C.user)}</b></p><p>${C.t?TL('Τελευταία αποθήκευση: ','Last saved: ')+when(C.t):''}</p>${mbtn('s',TL('Αποθήκευση τώρα','Save now'))}${mbtn('d',TL('Πάρε την πρόοδο του cloud','Get the cloud’s progress'),'w')}${mbtn('o',TL('Αποσύνδεση','Sign out'),'w')}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>on(b,{s:()=>up().then(()=>{toast(TL('Αποθηκεύτηκε στο cloud','Saved to the cloud'));b.isConnected&&panel()},fail),d:()=>down().then(r=>r?choose(r):toast(TL('Δεν υπάρχει κάτι στο cloud ακόμα.','Nothing in the cloud yet.')),fail),o:()=>{C={dev:C.dev};keep();panel()},x:U.settings}))}
/* saves by itself: every 2 minutes if something changed, and when the game goes to the back */
let ready=0;const auto=()=>{if(!ready||!C.key||asking)return;if(less(C.l)){ready=0;return first()}if(core(GAME.pack())!=lastTxt)up().catch(()=>{})};setInterval(auto,120000);
async function first(){if(!C.key){ready=1;return}try{const r=await down();if(r&&(r.dev!=C.dev&&r.t>(C.t||0)||less(made(r.s)))){const ask=()=>{if(document.querySelector('#modal').hidden)choose(r,()=>ready=1);else setTimeout(ask,1500)};return ask()}ready=1}catch(e){if(e.message=='net')setTimeout(first,60000);else if(!less(C.l)&&GAME.st().made>0)ready=1}}
setTimeout(first,1500);
/* ---- notifications of the phone ---- */
let N;try{N=localStorage.gyros_note}catch(e){}
const setN=v=>{N=v;try{localStorage.gyros_note=v}catch(e){}};
/* the family chat has a switch of its own */
let NC;try{NC=localStorage.gyros_notechat}catch(e){}
const setNC=v=>{NC=v;try{localStorage.gyros_notechat=v}catch(e){}};
const hm=t=>{const d=new Date(t),h=d.getHours();if(h>=22||h<10){if(h>=22)d.setDate(d.getDate()+1);d.setHours(10,15,0,0)}return d.getTime()};
/* What the phone says: [who, Greek, English]. The line changes every day, so the same one does not come back soon. {p} = the place. */
const SAY={till:[
 ['ta','Το ταμείο γέμισε. Έρχομαι να σε βοηθήσω, σε πέντε λεπτά.','The till is full. I’m coming to help, in five minutes.'],
 ['ts','Γέμισε το ταμείο, πουλάκι μου. Έλα, κι έχω και φαΐ.','The till is full, my little bird. Come, there’s food too.'],
 ['ba','Το ταμείο γέμισε. Ξέρω εγώ κάποιον να το αδειάσει.','The till is full. I know a guy who can empty it.'],
 ['gi','Δεν κλείνει το ταμείο. Κάθομαι πάνω του. Βιάσου.','The till won’t close. I’m sitting on it. Hurry.'],
 ['ef','Το ταμείο γέμισε. Εγώ στη θέση σου θα είχα έρθει ήδη.','The till is full. In your place I’d be here already.'],
 ['va','Όλη η γειτονιά ξέρει ότι γέμισε το ταμείο. Δεν ξέρω ποιος το είπε.','The whole neighbourhood knows the till is full. I don’t know who told them.'],
 ['mn','Γεμάτο ταμείο στο μέρος «{p}». Με τέσσερα ευρώ τον γύρο, πώς να μη γεμίσει;','A full till in {p}. At four euros a gyros, no wonder.']],
day:[
 ['ts','Έφαγες; Τα μαγαζιά σε ρωτάνε.','Have you eaten? The shops are asking for you.'],
 ['ta','Εγώ άργησα πέντε λεπτά. Εσύ άργησες μια μέρα.','I was five minutes late. You are a day late.'],
 ['gi','Έκαψα μόνο μία πίτα σήμερα. Έλα να το γιορτάσουμε.','I only burnt one pita today. Come and celebrate.'],
 ['ba','Όσο έλειπες, έκλεισα μια δουλειά. Μη ρωτήσεις λεπτομέρειες.','While you were away I closed a deal. Don’t ask for details.'],
 ['va','Σε είδαν χθες να τρως μπέργκερ. Εγώ δεν το πίστεψα.','They saw you eating a burger yesterday. I didn’t believe it.'],
 ['ef','Εγώ δεν λέω τίποτα. Απλώς κοιτάω το ρολόι.','I’m not saying anything. I’m just looking at the clock.']],
long:[
 ['ef','Τρεις μέρες, καμία είδηση. Εγώ δεν λέω τίποτα.','Three days without a sign. I’m not saying anything.'],
 ['ts','Τρεις μέρες! Σου κράτησα ένα πιάτο. Κρύωσε, αλλά σε περιμένει.','Three days! I kept you a plate. It’s cold, but it’s waiting.'],
 ['ba','Τρεις μέρες λείπεις. Έβαλα έναν δικό μου στη θέση σου. Έλα γρήγορα.','Three days away. I put a guy of mine in your place. Come quickly.'],
 ['ta','Τρεις μέρες; Ούτε εγώ δεν αργώ τόσο.','Three days? Not even I am that late.']],
fix:[
 ['il','Κουμπάρε, τελείωσα εκεί. Πού με στέλνεις τώρα;','I’m done there, my friend. Where to next?'],
 ['il','Το μαγαζί γύρισε στα κανονικά του. Κι εγώ κάθομαι. Κρίμα δεν είναι;','The shop is back to normal. And I’m sitting around. Such a waste.'],
 ['il','Έχω κατσαβίδι και ελεύθερο χρόνο. Στείλε με κάπου πριν ανοίξω την τηλεόραση.','I have a screwdriver and free time. Send me somewhere before I open up the TV.'],
 ['ri','Ο Ηλίας κάθεται. Στείλ’ τον κάπου, αλλιώς θα μου φτιάξει τη λάμπα. Αστειεύομαι, δεν θα τη φτιάξει.','Ilias is idle. Send him somewhere, or he’ll fix my light bulb. Just kidding, he won’t.'],
 ['xa','Ο Ηλίας τελείωσε. Εγώ το σημείωσα. Εσύ απλώς στείλ’ τον.','Ilias is done. I wrote it down. You just send him.']],
gift:[
 ['ts','Έχεις ένα δώρο σήμερα και δεν το άνοιξες. Εγώ το κούνησα λίγο.','You have a present today and you haven’t opened it. I shook it a little.'],
 ['gi','Αν δεν ανοίξεις το σημερινό δώρο, να το ανοίξω εγώ;','If you don’t open today’s present, may I?'],
 ['va','Σου άφησαν δώρο στον δρόμο. Το προσέχω εγώ. Και το κοιτάω.','Someone left you a present in the street. I’m guarding it. And looking at it.']]};
const whoS=c=>{const w=WHO[c];return w.kin!=null?U.name(w.kin):TL(w.n[0],w.n[1])};
const saysN=(k,at)=>{const l=SAY[k],x=l[dayNo(new Date(at))%l.length];return[whoS(x[0]),TL(x[1],x[2]).replace('{p}',U.pn(GAME.st().area))]};
const noon=(t,h=11,m=30)=>{const d=new Date(t);d.setHours(h,m,0,0);return d.getTime()};
/* The plan the phone keeps while the game is closed: a full till, Ilias done with a shop, absence of 30 and 78 hours, tomorrow's holiday present, the family chat, and the first day of the next holiday. */
window.GAMENOTES=()=>{if(N=='0'||GAME.st().made<1)return[];const now=today().getTime(),s=GAME.st(),l=[],on=t=>SEASONS.find(x=>x.on(new Date(t)));
 const add=(t,k,p=1)=>{t=hm(t);l.push([t,...saysN(k,t),p])};
 if(s.auto)add(now+s.cap*1e3,'till');if(s.fix)add(now+s.fix*1e3,'fix',2);add(now+30*36e5,'day');add(now+78*36e5,'long');
 {const y=new Date(now).getFullYear()+1,j=noon(new Date(y,0,1).getTime());if(G.ny<y&&j-now<30*864e5)l.push([j,TL('Καλή χρονιά!','Happy New Year!'),TL('Η Τασούλα έκοψε τη βασιλόπιτα και το φλουρί έπεσε στα μαγαζιά σου. Έλα να το πάρεις.','Tasoula cut the New Year’s cake and the lucky coin went to your shops. Come and get it.'),0])}
 const d1=noon(now+864e5),cur=on(now);if(cur&&on(d1)==cur)l.push([d1,...saysN('gift',d1),0]);
 for(let i=1,was=cur;i<=60;i++){const t=noon(now+i*864e5),x=on(t);if(x&&x!=was){l.push([t,x[TL('el','en')],TL('Ο δρόμος στολίστηκε και σε περιμένει ένα δώρο κάθε μέρα.','The street is decorated and a present is waiting for you every day.'),0]);break}was=x}
 if(window.CHAT&&NC!='0'){const c=CHAT.note(now);if(c)l.push([hm(c[0]),c[1],c[2],.5,'chat'])}
 const ok=[];for(const x of l.sort((a,b)=>a[3]-b[3]||a[0]-b[0]))if(!ok.some(y=>Math.abs(y[0]-x[0])<=6*36e5))ok.push(x);       // holidays first, Ilias last; never two within six hours
 return ok.sort((a,b)=>a[0]-b[0]).map(x=>x[4]?[x[0],x[1],x[2],0,x[4]]:[x[0],x[1],x[2]])};
/* The owner's test build (its version name ends in "test"): a button that sends one notification after a minute, and the one that deletes the progress. */
const tryRow=()=>{const c=window.CHAT&&CHAT.note(Date.now());return c?[tryN,c[1],c[2],1,'chat']:[tryN,...saysN('till',tryN),1]};
let tryN=0;                                                  // when the test notification is due
if(D&&D.version&&/test/.test(D.version()))window.TESTAPP={row:()=>mbtn('nt',TL('Δοκιμή ειδοποίησης','Test notification'),'w'),go(){tryN=Date.now()+6e4;D.askNotify&&D.askNotify();plan();modal(`<h2>${TL('Δοκιμή ειδοποίησης','Test notification')}</h2><p>${TL('Σε ένα λεπτό θα έρθει μία ειδοποίηση. Κλείσε το παιχνίδι, και από τις πρόσφατες εφαρμογές.','A notification comes in one minute. Close the game, from the recent apps too.')}</p>${mbtn('x','OK')}`,b=>on(b,{x:shut}))}};
/* The phone gets the plan every minute, not only when the game closes: the game may be swiped away without a word. */
const plan=()=>{if(D&&D.plan)try{const l=GAMENOTES();D.plan(JSON.stringify(tryN>Date.now()?[tryRow(),...l]:l))}catch(e){}};
/* Notifications are on unless the player turns them off. After the first relative the phone asks for its permission, once.
   Then, on makes that stop closed apps, one window with the two switches that keep the notifications coming. noteState: 1 allowed, 2 no battery limits, 4 has an autostart screen. */
const mem=(k,v)=>{try{if(v)localStorage[k]=v;return localStorage[k]}catch(e){return 1}},ns=()=>D&&D.noteState?D.noteState():3,weak=()=>N!='0'&&(!(ns()&2)||ns()&4);
const sure=()=>{mem('gyros_sure','1');const s=ns(),a=mem('gyros_auto');modal(`<h2>${TL('Να έρχονται σίγουρα','Make sure they come')}</h2><p id="surebox">${s&4?TL('Το κινητό σου σταματάει τις εφαρμογές που κλείνεις, μαζί με τις ειδοποιήσεις τους. Άλλαξέ το μία φορά:','Your phone stops the apps you close, and their notifications too. Change this once:'):TL('Το κινητό μπορεί να καθυστερεί τις ειδοποιήσεις για να κρατάει μπαταρία. Άλλαξέ το μία φορά:','The phone may hold notifications back to save battery. Change this once:')}</p>${s&2?`<p><b>${TL('Μπαταρία: εντάξει','Battery: done')}</b></p>`:mbtn('ba',TL('Μπαταρία χωρίς περιορισμούς','No battery limits'))}${s&4?mbtn('au',TL('Αυτόματη εκκίνηση','Autostart'),a?'w':'')+`<p>${TL('Στη λίστα που ανοίγει, άναψε το «Ο Γύρος του Κόσμου».','In the list that opens, switch on “Gyros of the World”.')}</p>`:''}${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{ba:()=>D.openBattery(),au:()=>{mem('gyros_auto','1');D.openStarter()},x:shut}))};
const quiet=()=>document.querySelector('#modal').hidden&&!document.hidden;
setInterval(()=>{if(!D||N=='0'||!quiet()||!GAME.st().auto||GAME.st().made<=2e4)return;if(!mem('gyros_asked')){mem('gyros_asked','1');D.askNotify&&D.askNotify()}else if(ns()&4&&ns()&1&&!mem('gyros_sure'))sure()},20000);
if(D){setInterval(()=>{if(!document.hidden)plan()},60000);setTimeout(plan,4000)}
document.addEventListener('visibilitychange',()=>{plan();if(document.hidden)auto();else{if(!document.querySelector('#modal').hidden&&document.querySelector('#surebox'))sure();if(C.key&&ready){ready=0;first()}}});
/* ---- older copies of the progress on this phone (files of the app, Kept.java): any of them can come back, and so can what was there before ---- */
const ago=t=>{const m=Math.max(1,Math.round((Date.now()-t)/6e4)),h=Math.round(m/60),d=Math.round(h/24);return m<60?TL(m==1?'Πριν από 1 λεπτό':`Πριν από ${m} λεπτά`,`${m} minute${m==1?'':'s'} ago`):h<24?TL(h==1?'Πριν από 1 ώρα':`Πριν από ${h} ώρες`,`${h} hour${h==1?'':'s'} ago`):TL(d==1?'Πριν από 1 μέρα':`Πριν από ${d} μέρες`,`${d} day${d==1?'':'s'} ago`)};
const copies=()=>{const l=[],seen=new Set,now=core(GAME.pack());for(const[k,x]of[...GAME.heldF('save').map(x=>[0,x]),...GAME.heldF('undo').slice(0,1).map(x=>[1,x])])try{const o=JSON.parse(x);if(o.v!==1||!Array.isArray(o.s)||!(o.at>0)||seen.has(o.at)||core(x)==now||!k&&Date.now()-o.at<12e4)continue;seen.add(o.at);l.push({k,x,t:o.at})}catch(e){}return l.sort((a,b)=>b.t-a.t)};
const olds=()=>{const l=copies();modal(`<h2>${TL('Παλιότερα αντίγραφα','Older copies')}</h2><p>${l.length?TL('Το κινητό τα κρατάει μόνο του. Διάλεξε ένα για να γυρίσει το παιχνίδι όπως ήταν τότε.','The phone keeps them by itself. Pick one to bring the game back as it was then.'):TL('Δεν υπάρχει ακόμα παλιότερο. Το πρώτο γίνεται αφού παίξεις για λίγη ώρα.','There is no older one yet. The first is made after you have played for a while.')}</p><div class="row"><b>${TL('Τώρα','Now')}</b>${esc(info(GAME.pack()))}</div>${l.map((c,i)=>`<div class="row"${i?' style="margin-top:16px"':''}><b>${c.k?TL('Πριν από την τελευταία επαναφορά','Before you last went back'):ago(c.t)}</b>${esc(info(c.x))}<br><small>${when(c.t)}</small></div>${mbtn('o'+i,TL('Γύρνα σε αυτό','Go back to this'))}`).join('')}${mbtn('x',TL('Πίσω','Back'),'w')}`,b=>on(b,{x:U.settings,...Object.fromEntries(l.map((c,i)=>['o'+i,()=>sureOld(c)]))}))};
const sureOld=c=>modal(`<h2>${TL('Να γυρίσω εκεί;','Go back there?')}</h2><div class="row"><b>${TL('Θα γίνει','It becomes')}</b>${esc(info(c.x))}<br><small>${when(c.t)}</small></div><div class="row"><b>${TL('Τώρα είναι','It is now')}</b>${esc(info(GAME.pack()))}</div><p>${TL('Η τωρινή πρόοδος μένει στη λίστα, αν αλλάξεις γνώμη.','Your progress of now stays in the list, in case you change your mind.')}</p>${mbtn('y',TL('Ναι, γύρνα','Yes, go back'))}${mbtn('x',TL('Άκυρο','Cancel'),'w')}`,b=>on(b,{x:olds,y:()=>{const was=GAME.pack();shut();try{GAME.load(c.x);GAME.holdF('undo',was);toast(TL('Το παιχνίδι γύρισε πίσω','The game went back'))}catch(e){toast(TL('Αυτό το αντίγραφο δεν διαβάζεται','This copy can’t be read'))}}}));
/* ---- rows in the settings ---- */
window.CLOUDROW=()=>`<div class="row two"><b>${TL('Ειδοποιήσεις','Notifications')}</b><div class="seg">${[['1',TL('Ναι','On')],['0',TL('Όχι','Off')]].map(([v,s])=>`<button data-n="${v}" class="${(N||'1')==v?'on':''}" aria-pressed="${(N||'1')==v}">${s}</button>`).join('')}</div></div>${N=='0'?'':`<div class="row two"><b>${TL('Από την ομαδική','From the family chat')}</b><div class="seg">${[['1',TL('Ναι','On')],['0',TL('Όχι','Off')]].map(([v,s])=>`<button data-nc="${v}" class="${(NC||'1')==v?'on':''}" aria-pressed="${(NC||'1')==v}">${s}</button>`).join('')}</div></div>`}${weak()?mbtn('su',TL('Να έρχονται σίγουρα οι ειδοποιήσεις','Make sure notifications come'),'w'):''}${mbtn('cl','Cloud save'+(C.key?': '+C.user:''),'w')}${D&&D.hold?mbtn('ol',TL('Παλιότερα αντίγραφα','Older copies'),'w'):''}`;
window.CLOUDBIND=b=>{on(b,{cl:panel,ol:olds,su:sure,...(window.TESTAPP?{nt:TESTAPP.go}:{})});b.querySelectorAll('[data-nc]').forEach(e=>e.onclick=()=>{setNC(e.dataset.nc);plan();U.settings()});b.querySelectorAll('[data-n]').forEach(e=>e.onclick=()=>{setN(e.dataset.n);plan();if(N=='1'&&D&&D.askNotify)D.askNotify();U.settings()})};
/* the back button of the phone: closes a window, then goes to the shops, then leaves */
window.BACKKEY=()=>{const m=document.querySelector('#modal');if(!m.hidden){const b=m.querySelector('[data-b=x],[data-b=no],[data-b=n]');b&&b.click();return true}if(GAME.st().tab!='hill'){GAME.go('hill');return true}return false};
window.CLOUDKIT={net,hash,seal,open,raw};
window.CLOUDTEST={create,enter,up,down,get C(){return C},hm};
})();

/* New versions: the Android app looks at hub/feed.json of its own GitHub repo at the start and every few hours, or when the player asks in the settings.
   Updater.java downloads the APK and opens Android's installer. On a web page none of this shows. */
(()=>{
const D=window.Droid;window.UPDROW=()=>'';window.UPDBIND=()=>{};if(!D||!D.update||!D.code)return;
const {modal,shut,mbtn,on,toast,TL,esc}=GAME.ui,RAW='https://raw.githubusercontent.com/polemarxos/Android-Gyros-of-the-World/main/',K='gyros_later';
const get=async(f,tag)=>{const c=new AbortController,t=setTimeout(()=>c.abort(),30000);try{const r=await fetch((tag?RAW.replace('/main/','/'+tag+'/'):RAW)+f+'?t='+Math.floor(Date.now()/6e4),{cache:'no-store',signal:c.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
/* What changed since the version on this phone, newest first: [[version, [lines]]]. Read from the release's own tag, because the copy on main can be some minutes old. */
const vn=v=>String(v).split('-')[0].split('.').map(Number),newer=(a,b)=>{const x=vn(a),y=vn(b);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
async function changes(to){for(const tag of['v'+encodeURIComponent(to),'','v'+encodeURIComponent(to)])try{const l=await get('changelog.json',tag);if(!l.some(v=>v.version==to))continue;const n=l.filter(v=>newer(v.version,D.version())&&!newer(v.version,to));return(n.length?n:l.filter(v=>v.version==to)).map(v=>[v.version,(GAME.lang()=='el'&&v.changes_el)||v.changes||[]])}catch(e){}return[]}
const list=()=>`<h3 class="nwh">${TL('Τι νέο έχει','What’s new')}</h3>${news.length?`<div class="nwl" tabindex="0">${news.map(([v,l])=>`${news.length>1?`<b>${esc(v)}</b>`:''}<ul class="news">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div>`:`<p>${TL('Η λίστα με τις αλλαγές δεν φορτώθηκε.','The list of changes did not load.')}</p>`}`;
let last=0,at=0,open=0,news=[];
async function check(asked){let f;try{f=await get('hub/feed.json');last=Date.now()}catch(e){if(asked)toast(TL('Δεν βρίσκω το GitHub. Έλεγξε το ίντερνετ.','Can’t reach GitHub. Check your internet.'));return}
 if(!(+f.versionCode>D.code())||!/^https:/.test(f.apk||'')){if(asked)toast(TL('Έχεις την πιο νέα έκδοση','You have the newest version'));return}
 if(!asked){let l={};try{l=JSON.parse(localStorage[K]||'{}')}catch(e){}if(l.c==f.versionCode&&Date.now()-l.t<20*36e5)return}
 const w=await changes(f.versionName);
 const show=()=>offer(f,w);if(asked)show();else calm(show)}
/* by itself it never covers another window or the story */
const calm=f=>{if(document.querySelector('#modal').hidden&&!document.hidden)f();else setTimeout(()=>calm(f),3000)};
function offer(f,w){open=1;news=w;modal(`<h2>${TL('Νέα έκδοση','New version')} ${esc(f.versionName)}</h2>${list()}<p>${TL('Η πρόοδός σου μένει όπως είναι.','Your progress stays as it is.')}</p>${mbtn('up',TL('Ενημέρωση','Update'))}${mbtn('no',TL('Αργότερα','Later'),'w')}`,b=>on(b,{no:()=>{open=0;try{localStorage[K]=JSON.stringify({c:f.versionCode,t:Date.now()})}catch(e){}shut()},up:()=>go(f)}))}
let cur=null;
function go(f){cur=f;GAME.save();box(TL('Κατεβαίνει…','Downloading…'),0);D.update(f.apk)}
function box(t,pc,btn){open=1;modal(`<h2>${TL('Ενημέρωση','Update')}</h2><p class="upt">${t}</p>${pc==null?'':`<div class="bar cnt"><i style="transform:scaleX(${pc/100})"></i><b>${pc}%</b></div>`}${news.length?list():''}${btn?mbtn('up',btn):''}${mbtn('no',TL('Κλείσιμο','Close'),'w')}`,b=>on(b,{no:()=>{open=0;shut()},up:()=>go(cur)}))}
window.UPDATED=(s,n)=>{if(s=='get'){const b=document.querySelector('#modal .bar.cnt'),u=document.querySelector('.upt');if(open&&b&&u){b.firstChild.style.transform=`scaleX(${n/100})`;b.lastChild.textContent=n+'%'}return}
 if(s=='allow')return box(TL('Το Android θέλει μία φορά την άδειά σου. Άναψε το «Να επιτρέπεται από αυτή την πηγή», γύρνα πίσω και πάτα Συνέχεια.','Android needs your permission once. Turn on “Allow from this source”, come back and tap Continue.'),null,TL('Συνέχεια','Continue'));
 if(s=='install')return box(TL('Πάτα «Ενημέρωση» ή «Εγκατάσταση» στο παράθυρο του Android. Μετά ξανάνοιξε το παιχνίδι.','Tap “Update” or “Install” in Android’s window. Then open the game again.'),null);
 if(s=='no')return box(TL('Η εγκατάσταση σταμάτησε. Μπορείς να την κάνεις όποτε θέλεις.','The installation was stopped. You can do it any time.'),null,TL('Ξανά','Again'));
 if(s=='err')box(TL('Κάτι δεν πήγε καλά. Δοκίμασε ξανά με καλό ίντερνετ.','Something went wrong. Try again with a good connection.'),null,TL('Ξανά','Again'))};
window.UPDROW=()=>mbtn('ud',TL('Έλεγχος για νέα έκδοση','Check for a new version'),'w')+`<p class="ver">${TL('Έκδοση','Version')} ${esc(D.version())}</p>`;
window.UPDBIND=b=>{window.COUNTBIND&&COUNTBIND(b);on(b,{ud:()=>{const e=b.querySelector('[data-b=ud]');e.disabled=true;e.textContent=TL('Ψάχνω…','Looking…');check(1).finally(()=>{if(e.isConnected){e.disabled=false;e.textContent=TL('Έλεγχος για νέα έκδοση','Check for a new version')}})}})};
setTimeout(()=>check(),5000);setInterval(()=>{if(!open&&Date.now()-last>6*36e5)check()},6e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!open&&Date.now()-last>36e5)check()});
})();

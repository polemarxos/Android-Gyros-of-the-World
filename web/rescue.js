/* Versions 1.2.0 to 1.6.2 could start from the beginning and save over the real progress. The phone's storage (LevelDB) keeps older texts in its files for a while.
   The app copies those files once, before the page opens; here they are read, and if one of them holds more progress than the game has now, the player gets it back. */
(()=>{
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
/* a number of 7-bit groups at p: [value, next place] */
const vi=(b,p)=>{let r=0,m=1,x;do{if(p>=b.length)throw 0;x=b[p++];r+=(x&127)*m;m*=128}while(x>127);return[r,p]};
const snappy=b=>{let[n,p]=vi(b,0);if(n>5e7)throw 0;const o=new Uint8Array(n);let q=0;while(p<b.length){const t=b[p++],k=t&3;let l,d;
 if(!k){l=t>>2;if(l>59){const c=l-59;l=0;for(let i=0;i<c;i++)l+=b[p+i]*2**(8*i);p+=c}l++;o.set(b.subarray(p,p+l),q);p+=l;q+=l;continue}
 if(k==1){l=(t>>2&7)+4;d=(t>>5)*256+b[p++]}else{l=(t>>2)+1;d=b[p]+b[p+1]*256;p+=2;if(k==3){d+=b[p]*65536+b[p+1]*16777216;p+=2}}
 if(!d||d>q)throw 0;for(let i=0;i<l;i++,q++)o[q]=o[q-d]}return o};
/* the pairs of one block */
const pairs=(b,f)=>{const n=b.length,r=new DataView(b.buffer,b.byteOffset,n).getUint32(n-4,true),end=n-4-r*4;let p=0,key=new Uint8Array(0);while(p<end){let s,a,v;[s,p]=vi(b,p);[a,p]=vi(b,p);[v,p]=vi(b,p);const k=new Uint8Array(s+a);k.set(key.subarray(0,s));k.set(b.subarray(p,p+a),s);p+=a;key=k;f(k,b.subarray(p,p+v));p+=v}};
const block=(b,at,n)=>{const r=b.subarray(at,at+n);return b[at+n]==1?snappy(r):r};
function table(b,f){const e=b.length-48;let p=e,x;[x,p]=vi(b,p);[x,p]=vi(b,p);let at,n;[at,p]=vi(b,p);[n,p]=vi(b,p);pairs(block(b,at,n),(_,v)=>{try{const[a,q]=vi(v,0),[m]=vi(v,q);pairs(block(b,a,m),(k,w)=>f(k.subarray(0,k.length-8),w))}catch(e){}})}
function log(b,f){let p=0,parts=[];const batch=r=>{let q=12;while(q<r.length){const t=r[q++];let l;[l,q]=vi(r,q);const k=r.subarray(q,q+l);q+=l;if(t==1){[l,q]=vi(r,q);f(k,r.subarray(q,q+l));q+=l}else if(t)return}};
 while(p+7<=b.length){const left=32768-p%32768;if(left<7){p+=left;continue}const l=b[p+4]+b[p+5]*256,t=b[p+6];if(!t&&!l){p+=left;continue}const r=b.subarray(p+7,p+7+l);p+=7+l;if(t==1||t==2)parts=[];parts.push(r);if(t==1||t==4){const n=parts.reduce((s,x)=>s+x.length,0),o=new Uint8Array(n);let q=0;for(const x of parts){o.set(x,q);q+=x.length}parts=[];try{batch(o)}catch(e){}}}}
const text=v=>new TextDecoder(v[0]?'windows-1252':'utf-16le').decode(v.subarray(1));
/* every text of the save in the files: [[name, base64]] */
function all(files){const l=new Set;for(const[n,s]of files)try{(/\.log$/.test(n)?log:table)(u8(s),(k,v)=>{let t='';for(const c of k.subarray(-7))t+=String.fromCharCode(c);if(t=='\x01gyros1'&&v.length>20)l.add(text(v))})}catch(e){}return[...l]}
const life=s=>{try{const o=JSON.parse(s);return o&&o.v===1&&isFinite(o.life)?+o.life||0:-1}catch(e){return-1}};
const best=l=>l.map(s=>[life(s),s]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0])[0];
window.RESCUE={all,best,life};
const D=window.Droid;if(!D||!D.lost)return;
let b=null;try{b=best(all(JSON.parse(D.lost()||'[]')))}catch(e){}
const done=()=>{try{D.lostDone()}catch(e){}};
const{modal,shut,mbtn,on,toast,TL,esc,eur,pn}=GAME.ui,now=()=>GAME.st().made;
if(!b||b[0]<=now()*1.01+1000)return done();
const row=(h,a,c)=>`<div class="row"><b>${h}</b>${a+1}. ${esc(pn(a))} · ${eur(c)}</div>`,o=JSON.parse(b[1]),area=Math.min(AREAS_N-1,Math.max(0,o.area|0));
modal(`<h2>${TL('Βρήκα την πρόοδό σου!','Your progress is back!')}</h2><p>${TL('Ένα σφάλμα έκανε το παιχνίδι να ξεκινήσει από την αρχή. Το κινητό είχε κρατήσει την παλιά πρόοδο.','A bug made the game start from the beginning. The phone had kept your old progress.')}</p>${row(TL('Η παλιά','The old one'),area,+o.cash||0)}${row(TL('Η τωρινή','The one now'),G.area,G.cash)}${mbtn('c',TL('Φέρε πίσω την παλιά','Bring the old one back'))}${mbtn('p',TL('Κράτα την τωρινή','Keep the one now'),'w')}`,m=>on(m,{
 c:()=>{shut();try{GAME.load(b[1]);done();toast(TL('Η πρόοδός σου γύρισε','Your progress is back'))}catch(e){toast(TL('Δεν διαβάζεται, συγγνώμη','It can’t be read, sorry'))}},p:()=>{shut();done()}}));
})();

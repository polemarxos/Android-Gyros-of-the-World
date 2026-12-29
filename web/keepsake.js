/* Reads the photographs and the newspapers of a save, and leaves out whatever is not right. */
'use strict';
const kInt=(x,m)=>Number.isInteger(x)&&x>=0&&x<=m?x:0,kNum=(x,m)=>typeof x=='number'&&isFinite(x)&&x>=0?Math.min(x,m):0;
/* the most newspapers a save keeps: about four years */
const PMAX=300;
const photosOk=(l,n)=>(Array.isArray(l)?l:[]).slice(0,n).map(x=>x&&typeof x=='object'?{d:dcOk([x.d])[0],t:kNum(x.t,9e15),n:kInt(x.n,99999),e:kNum(x.e,BIG),m:kInt(x.m,LOCN),r:kInt(x.r,9999),q:kInt(x.q,99999)}:null);
const paperOk=o=>{if(!o||typeof o!='object'||!Array.isArray(o.l)||!Array.isArray(o.b))return null;const s=x=>typeof x=='string'?x.slice(0,14):'';
 return{n:kInt(o.n,99999),w:kInt(o.w,99999),a:kInt(o.a,AREAS_N-1),u:o.u?1:0,b:[0,1,2,3,4,5].map(i=>kNum(o.b[i],BIG)),
  l:o.l.filter(x=>x&&typeof x=='object'&&x.t>0).slice(-PMAX).map(x=>({n:kInt(x.n,99999),t:kNum(x.t,9e15),x:x.x?1:0,h:kInt(x.h,PAPER.st.length-1),a:kInt(x.a,AREAS_N-1),i:kInt(x.i,7),d:dcOk([x.d])[0],e:kNum(x.e,BIG),k:kInt(x.k,3),b:kInt(x.b,7),v:kNum(x.v,1e9),p:s(x.p),r:Number.isInteger(x.r)&&x.r>=0&&x.r<RVT.split('\n').length*4608&&Math.floor(x.r/4)%6?x.r:-1,w:kInt(x.w,PAPER.we.length-1),q:kInt(x.q,PAPER.ad.length-1),m:kInt(x.m,99),...(Array.isArray(x.g)&&Number.isInteger(x.g[0])&&x.g[0]>=0&&x.g[0]<CATP.length?{g:[x.g[0],catName(x.g[1]),kInt(x.g[2],7),kInt(x.g[3],4)]}:{}),...(Array.isArray(x.c)&&x.c.length?{c:x.c.slice(0,2).filter(z=>Array.isArray(z)&&z.length==5).map(z=>[kInt(z[0],2),s(z[1]),s(z[2]),kInt(z[3],1e5),typeof z[4]=='string'?z[4].slice(0,13):''])}:{})})),c:kNum(o.c,9e15)}};
/* the cat (puss.js): name, collar, days, finds, diary */
const catName=s=>String(s||'').replace(/[<>&"`\n\r]/g,'').trim().slice(0,14);
const bgOk=o=>{const f={d:0,n:0,t:0,s:[]};if(!o||typeof o!='object')return f;f.d=kInt(o.d,1e6);f.n=kInt(o.n,99);f.t=Math.min(kInt(o.t,1e14),Date.now());if(Array.isArray(o.s))f.s=o.s.filter((x,i,l)=>Number.isInteger(x)&&x>=0&&x<999&&l.indexOf(x)==i).slice(-99);return f};
const rgOk=o=>{const f={v:Array(24).fill(0),d:0};if(!o||typeof o!='object')return f;f.d=kInt(o.d,1e6);if(Array.isArray(o.v))f.v=f.v.map((_,i)=>kInt(o.v[i],6));return f};
const catOk=o=>{const f={n:'',c:0,f:0,v:0,p:0,x:0,i:[],l:[]};if(!o||typeof o!='object')return f;f.f=kInt(o.f,4);f.v=kInt(o.v,99999);f.n=typeof o.n=='string'?catName(o.n):'';f.c=kInt(o.c,7);f.p=kInt(o.p,1e6);f.x=kInt(o.x,1e4);f.i=(Array.isArray(o.i)?o.i:[]).filter((x,i,l)=>Number.isInteger(x)&&x>=0&&x<FINDS.length&&l.indexOf(x)==i);f.l=(Array.isArray(o.l)?o.l:[]).filter(x=>Array.isArray(x)&&Number.isInteger(x[0])&&x[0]>=0&&x[0]<CATT.length&&x[1]>0&&isFinite(x[1])).slice(-400).map(x=>[x[0],x[1],Number.isInteger(x[2])&&x[2]>=0&&x[2]<FINDS.length?x[2]:-1,x[3]?1:0]);return f};
/* the family chat: [number of the conversation, when, answer]; only the last one may be without an answer */
const chatOk=o=>{if(!o||typeof o!='object'||!Array.isArray(o.l))return null;const l=[];for(const x of o.l){if(!Array.isArray(x)||!(x[1]>0)||!Number.isInteger(x[0])||x[0]<0||x[0]>9999)break;l.push([x[0],kNum(x[1],9e15),Number.isInteger(x[2])&&x[2]>=0&&x[2]<3?x[2]:-1])}l.forEach((x,i)=>{if(x[2]<0&&i<l.length-1)x[2]=0});return{l,s:o.s?1:0}};

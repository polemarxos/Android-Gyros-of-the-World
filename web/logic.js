/* Rules and numbers of the game. No drawing here, so it can be tested on its own. */
'use strict';
const BASE=[ // c0 first price, g price growth, t seconds per round, r pay per round per unit, mg price of the relative
 {id:'kantina', c0:4,     g:1.07,t:1.5, r:1,      mg:600,   when:null},
 {id:'souvlaki',c0:90,    g:1.15,t:4,   r:24,     mg:9000,  when:null},
 {id:'fournos', c0:3000,  g:1.14,t:9,   r:360,    mg:24e4,  when:'day'},
 {id:'kafe',    c0:96e3,  g:1.13,t:20,  r:5500,   mg:6e6,   when:'day'},
 {id:'taverna', c0:32e5,  g:1.12,t:45,  r:9e4,    mg:16e7,  when:'night'},
 {id:'bouz',    c0:112e6, g:1.11,t:120, r:21e5,   mg:48e8,  when:'night'},
 {id:'hotel',   c0:416e7, g:1.10,t:300, r:5e7,    mg:16e10, when:null},
 {id:'tv',      c0:16e10, g:1.09,t:900, r:15e8,   mg:576e10, when:null}];
const SHOPS=BASE.map(d=>({...d}));                           // the shops of the place we are in; setArea fills them
const AREAS_N=24,SCALE=50,KEY5=5;                          // prices grow ×50 per place; every finished place gives ×5 for good
/* How much each place slows earnings, so that it lasts about 15 days (24 places = one year). Found with sim_areas.js. */
const SLOW=[1,43,520,6500,120000,940000,8500000,48000000,360000000,2100000000,16000000000,110000000000,620000000000,5600000000000,34000000000000,210000000000000,1000000000000000,7300000000000000,40000000000000000,300000000000000000,1400000000000000000,15000000000000000000,84000000000000000000,690000000000000000000];
/* Rhythm: how long a round takes in each place, against the usual. Pay follows, so only the feel changes. */
const BEAT=[[1,1,1,1,1,1,1,1],[1,2,.6,1.5,.7,1.4,.8,1.2],[1.3,.7,1.6,.6,1.5,.7,1.3,.8],[.8,1.4,.8,1.6,.6,1,1.4,.7]];
let LIFE0=5e13;
function setArea(){const a=G.area,f=SCALE**a,b=BEAT[a%4];BASE.forEach((d,i)=>{const k=a?b[i]:1;Object.assign(SHOPS[i],{c0:d.c0*f,mg:d.mg*f,t:d.t*k,r:d.r*k*f/(SLOW[a]||1),when:a?null:d.when})});LIFE0=5e13*f}
const MILE=[25,50,100,200,300,400,500,600,700,800,900,1000];
const TIERS=[4e4,2e6,2e8,2e11,2e15,2e20,2e25,2e30];      // times c0 → price of a ×3 upgrade
const ALLUP=[2e10,1e13,1e17,1e22,1e27,1e32,1e37];                // ×3 to every shop
const OFFCAP=12*3600, CYCLE=240;                            // longest absence paid, seconds of one day or night
const REXP=.3,AREA=500;                          // recipe steps of a place = 100·(earned there/LIFE0)^REXP; AREA of them are all it has (Mykonos has no end)
const RMUL=a=>1;                                 // what one step is worth in recipes: the same everywhere
let G;
const fresh=()=>({v:1,od:0,cash:0,run:0,life:0,rec:0,sold:0,s:SHOPS.map((_,i)=>({n:i?0:1,p:0,on:0,m:0,u:0})),all:0,boost:[],lang:'el',snd:1,amb:1,vo:1,ps:0,tod:0,buy:1,at:Date.now(),play:0,ev:0,tut:0,taps:0,lv:SHOPS.map(()=>0),ach:[],rk:1,pal:null,st:{},seen:[],nx:[],rc:[],area:0,alife:0,arec:0,rs:{},day:'',sun:'',gift:'',sto:0,lx:[0,0],ab:1,el:[],met:0,hi:[],tip:[],al:[],t0:Date.now(),nw:[],dc:[],rv:{l:[],d:'',n:0,w:0},ny:0,np:null,ch:null,ph:[],ta:0,mi:[],tu:[],ru:[],sp:null,ct:{n:"",c:0,f:0,v:0,p:0,x:0,i:[],l:[]},rg:{v:Array(24).fill(0),d:0},hu:0,bg:{d:0,n:0,t:0,s:[]}});
/* What is kept of a place on leaving it, for the wall of photographs (wall.js): d how the first shop was decorated, t when, n days there, e earned there, m locals met, r reviews from there, q their stars in all. */
const photoOf=()=>{const a=G.area,l=G.rv.l.filter(v=>Math.floor(Math.floor(v/24)%192/8)==a),t=Date.now(),from=G.ta||(a?0:G.t0);return{d:G.dc[0]||null,t,n:from&&from<=t?Math.max(1,Math.round((t-from)/864e5)):0,e:G.alife,m:alN(a),r:l.length,q:l.reduce((s,v)=>s+Math.floor(v/4)%6,0)}};
/* Customer reviews (critics.js): the average of the stars, kept here because a good name brings customers: +1% for each star. */
let RVA=0;const rvSum=()=>{let s=0;for(const v of G.rv.l)s+=Math.floor(v/4)%6;RVA=G.rv.l.length?s/G.rv.l.length:0},rvBonus=()=>RVA*.01;
/* The last five pieces of news, for the friends: a arrived at place x, m met all ten locals of place x, l relative and level (relative*100+level), w award x. */
const news=(k,x)=>{let w=k=='w';G.nw=[[k,x,Date.now()],...G.nw.filter(y=>y[0]!='w'||k!='w'||(w&&!(w=0)))].slice(0,5)};     // at most two awards, they come in bunches
/* The rule of the place: rules.js sets these. mul = earnings of shop i, spd = speed, prc = prices. */
let RULE={mul:()=>1,spd:()=>1,prc:()=>1};
/* The album of the locals: G.al[place] has one bit for each of its 25 people. Each of them gives ALP% earnings for good, from the first one. */
const AL10=1023,ALL25=2**25-1,alN=a=>{let n=0;for(let b=G.al[a]||0;b;b>>=1)n+=b&1;return n},ALP=.6,alP=()=>{let n=0;for(let a=0;a<G.al.length;a++)n+=alN(a);return n*ALP/100},alHas=i=>{const p=locAt(i);return p?(G.al[p[0]]||0)>>p[1]&1:0};
/* what a meeting gives: 0 nothing new, 1 one more, 4 all 25 of the place */
function alAdd(i){const p=locAt(i);if(!p||alHas(i))return 0;const [a,k]=p;while(G.al.length<=a)G.al.push(0);G.al[a]|=1<<k;if(G.al[a]==ALL25){news('m',a);return 4}return 1}
const night=()=>G.tod>=CYCLE;
const has=i=>G.s[i].m;
/* Souvenirs: one from each finished place, in order (see souvenirs.js). sv(a): do we own the one from place a. */
const sv=a=>G.area>a||(a==AREAS_N-1&&G.area==a&&G.arec>=AREA);
/* Second and third skill of a relative, at level 5 and 10. */
const lvp=(i,n)=>has(i)&&G.lv[i]>=n,two=(i,a,b)=>lvp(i,10)?b:lvp(i,5)?a:0;
/* The wife (9) and the best man (10) come with the first sale, cost no money and never leave. Their levels cost half. */
const fam=()=>G.sold>0||G.area>0,LV=i=>i>8?G.lx[i-9]:G.lv[i],famLv=(i,n)=>fam()&&G.lx[i-9]>=n;
const lvPrice=i=>i>8?Math.ceil(lvCost(LV(i))/2):lvCost(LV(i));
const LVMAX=10,LVC=[5,10,20,40,65,105,155,215,285,370],lvCost=L=>Math.ceil(LVC[Math.min(L,9)]*(sv(14)?.8:1));   // recipes for the next level of a relative
/* Spent recipes stop giving their bonus: the part of all earnings that c recipes hold now. Under a tenth is a fair price. */
const lossOf=c=>c*recP()/(1+recP()*G.rec),FAIR=.1,fairLv=()=>G.st.rec>0&&[...G.lv.keys(),...(fam()?[9,10]:[])].some(i=>LV(i)<LVMAX&&lvPrice(i)<=G.rec&&lossOf(lvPrice(i))<=FAIR);
/* What each relative's skill is worth at level L. */
const SK_=[L=>2+.5*L,L=>3+.5*L,L=>2+L,L=>.15+.03*L,L=>1+.2*L,L=>10+2*L,L=>.6*.93**L,L=>.25+.1*L];
const sk=i=>SK_[i](G.lv[i]);
/* The four whose trick is for their own shop help every shop a little too: Yannakis and Takis with speed, Tasoula and Ritsa with earnings. */
const ALLP=L=>.05+.02*L,allp=i=>has(i)?ALLP(G.lv[i]):0;
const stat=(k,n=1)=>G.st[k]=(G.st[k]||0)+n;
const mgOf=i=>SHOPS[i].mg*(sv(2)?.5:1),recP=()=>sv(22)?.03:.02,awP=()=>.01+(sv(19)?.01:0)+two(7,.01,.02);
const cheap=i=>RULE.prc(i)*(sv(6)?.9:1)*(1-two(3,.1,.25)),pace=()=>1+(sv(5)?.15:0)+(sv(17)?.2:0)+two(1,.2,.5)+allp(0)+allp(1);
/* Yannakis from level 5: every full hundred of his shop gives all shops 5% more */
const crowd=()=>lvp(0,5)?1+.05*Math.floor(G.s[0].n/100):1,evPay=()=>1+two(6,.5,1)+(sv(18)?.5:0),offCap=()=>OFFCAP+3600*((sv(1)?4:0)+two(4,6,12)+(fam()?G.lx[0]:0)),partyP=()=>lvp(5,5)?.2:.1;
/* Every recipe ever collected, spent ones too. The counter came later than the first saves, so what is here now is the least. */
const allRec=()=>{const p=sv(14)?.8:1,paid=n=>LVC.slice(0,n).reduce((a,c)=>a+Math.ceil(c*p),0);return Math.max(G.st.rec||0,Math.round(G.rec+G.lv.reduce((a,n)=>a+paid(n),0)+G.lx.reduce((a,n)=>a+paid(n)/2,0)))};
function levelUp(i){const c=lvPrice(i);if(LV(i)>=LVMAX||G.rec<c||(i>8&&!fam()))return 0;G.rec-=c;i>8?G.lx[i-9]++:G.lv[i]++;if(LV(i)%5==0)news('l',i*100+LV(i));return 1}
/* Ilias the electrician: G.el holds the shops he looks after: i shop, w seconds of work left, b seconds of double earnings left. */
const ELW=15,elB=()=>14400+1800*G.lx[1],elMax=()=>G.lx[1]>=5?2:1,elX=()=>sv(21)?4:2,elOn=i=>G.el.some(x=>x.i==i&&x.w<=0&&x.b>0);
/* 1 sent to a new shop, 2 his double earnings there start again in full, without a break */
function elGo(i){if(!fam()||!G.s[i].n)return 0;const z=G.el.find(x=>x.i==i);if(z){if(z.w>0)return 0;G.el=G.el.filter(x=>x!=z);G.el.push({i,w:0,b:elB()});return 2}while(G.el.length>=elMax())G.el.shift();G.el.push({i,w:ELW,b:elB()});return 1}
const elBest=()=>{let b=-1,v=0;G.s.forEach((s,i)=>{if(!s.n||!s.m||G.el.some(x=>x.i==i))return;const x=one(i);if(x>v){v=x;b=i}});return b};
/* Time passes for him; tells what happened: ['done'|'end'|'auto', shop]. */
function elTick(dt){const o=[];G.el=G.el.filter(x=>{if(x.w>0){x.w-=dt;if(x.w>0)return 1;x.b+=x.w;x.w=0;o.push(['done',x.i])}else x.b-=dt;if(x.b>0)return 1;o.push(['end',x.i]);return 0});
 if(famLv(10,10))while(G.el.length<elMax()){const b=elBest();if(b<0)break;elGo(b);o.push(['auto',b])}return o}
/* Hara: from level 5 she buys upgrades that cost up to a tenth of the cash, at level 10 she brings the relatives back. */
function wife(){if(famLv(9,10)){const l=G.s.map((s,i)=>i).filter(i=>G.s[i].n&&!G.s[i].m).sort((a,b)=>mgOf(a)-mgOf(b))[0];if(l!=null&&hire(l))return ['hire',l]}
 if(famLv(9,5)&&G.ab){const u=upgrades()[0];if(u&&u.c<=G.cash*.1&&upgrade(u.i))return ['up',u]}return null}
const mileList=()=>sv(3)?[10,...MILE]:MILE,miles=n=>mileList().filter(m=>n>=m).length;
const time=i=>SHOPS[i].t/2**miles(G.s[i].n)/(has(i)&&i<2?sk(i):1)/pace()/(OFF?1:RULE.spd(i));
let OFF=0;                                                 // 1 while away earnings are counted: no local rule then
/* bonuses of the events (e) do not multiply one another: the best one counts. The bad ones and the rest do. */
const boostM=()=>{let e=1,o=1;for(const b of G.boost)if(b.e&&b.m>1)e=Math.max(e,b.m);else o*=b.m;return o*e};
/* half earnings after a big chance that went wrong: until G.hu, also while the game is closed */
const halfOn=()=>Date.now()<G.hu,halfCut=(sec,all)=>1-.5*Math.min(sec,Math.max(0,all-(Date.now()-G.hu)/1000))/sec;
/* what the shops make a second without anything that lasts a moment: the measure for what the events pay */
const evRate=()=>rate(true)||(()=>{const b=G.boost,h=G.hu;G.boost=[];G.hu=0;const x=rate();G.boost=b;G.hu=h;return x})();
/* Every place already finished gives a recipe a day, into the ones we hold. Up to OLDMAX days wait for a player who is away. G.od: the last day paid. */
const OLDMAX=7,oldN=()=>G.area+(sv(23)?1:0),oldDayN=()=>oldN()*(sv(15)?2:1);
/* the pelican feather: fifteen more chances in a hundred in every risk */
const luck=r=>Math.max(0,Math.round((r-(sv(4)?.15:0))*1e9)/1e9);
function oldRec(d){if(!oldN()){G.od=d;return 0}if(!G.od||G.od>d+1)G.od=d-1;const n=oldDayN()*Math.min(OLDMAX,Math.max(0,d-G.od));if(!n)return 0;G.od=d;G.rec+=n;stat('rec',n);return n}
const rgN=()=>G.rg.v.filter(x=>x==6).length;     // regulars (regular.js)
/* Ritsa at level 10: a party gives everyone ×2 for GLENTI seconds. While the game is closed it counts as its average. */
const GLENTI=30,feastAvg=()=>lvp(5,10)&&G.s[5].n&&G.s[5].m?1+GLENTI/(GLENTI+time(5)/partyP()):1;
const mult=(i,off)=>(OFF?feastAvg():1)*3**(G.s[i].u+G.all)*KEY5**G.area*(off?1:RULE.mul(i))*(OFF||!elOn(i)?1:elX())*(1+recP()*G.rec)*(1+awP()*G.ach.length)*(1+alP())*(1+rvBonus())*(1+.01*G.ct.i.length)*(1+.02*rgN())*1.3**G.lv[i]*(sv(23)?10:1)*(i==0&&lvp(0,10)?10:1)*(i==2&&has(2)?sk(2):1)*(has(7)?1+sk(7):1)*(1+allp(2))*(1+allp(5))*crowd()*(sv(9)?1.15:1)*(off?1:(halfOn()?.5:1)*boostM()*(SHOPS[i].when==(night()?'night':'day')?2:1));
const pay=(i,off)=>SHOPS[i].r*G.s[i].n*mult(i,off);
const avg=i=>(i==5&&has(5)?1+partyP()*(sk(5)-1):1)*(sv(12)?1.36:1);   // parties and carnival rounds, on average
const one=(i,off)=>pay(i,off)*avg(i)/time(i),rate=off=>G.s.reduce((a,s,i)=>a+(s.n&&(s.m||(!off&&s.on))?one(i,off):0),0);
const cost=(i,k)=>cheap(i)*SHOPS[i].c0*SHOPS[i].g**G.s[i].n*(SHOPS[i].g**k-1)/(SHOPS[i].g-1);
const maxBuy=i=>Math.max(0,Math.floor(Math.log(G.cash/cheap(i)*(SHOPS[i].g-1)/(SHOPS[i].c0*SHOPS[i].g**G.s[i].n)+1)/Math.log(SHOPS[i].g)+1e-9));
const amount=i=>{const n=G.s[i].n;if(G.buy=='max')return Math.max(1,maxBuy(i));if(G.buy=='next')return (mileList().find(m=>m>n)||n+1)-n;return n?G.buy:1};
const BIG=1e250,earn=x=>{if(!(x>0))return;for(const k of['cash','run','life','alife'])G[k]=Math.min(BIG,G[k]+x)};
function buy(i){const k=amount(i),c=cost(i,k);if(G.cash<c)return 0;const a=miles(G.s[i].n);G.cash-=c;G.s[i].n+=k;return {k,mile:miles(G.s[i].n)>a}}
function hire(i){if(!G.s[i].n||G.s[i].m||G.cash<mgOf(i))return 0;G.cash-=mgOf(i);G.s[i].m=1;return 1}
const nextRec=()=>LIFE0*((G.arec+1)/100)**(1/REXP)-G.alife;   // still to earn for the next recipe
const upCost=c=>c*(sv(13)?.85:1)*(has(3)?1-sk(3):1);
const upgrades=()=>[...SHOPS.map((d,i)=>({i,t:G.s[i].u,c:upCost(d.c0*TIERS[G.s[i].u])})).filter(u=>u.t<TIERS.length&&G.s[u.i].n),
 ...(G.all<ALLUP.length?[{i:-1,t:G.all,c:upCost(ALLUP[G.all]*SCALE**G.area)}]:[])].sort((a,b)=>a.c-b.c);
function upgrade(i){const u=upgrades().find(u=>u.i==i);if(!u||G.cash<u.c)return 0;G.cash-=u.c;stat('up');if(i<0)G.all++;else G.s[i].u++;return 1}
const last=()=>G.area==AREAS_N-1,allFound=()=>G.arec>=AREA&&!last();
const steps=()=>Math.max(0,Math.min(last()?1e15:AREA,Math.floor(100*(G.alife/LIFE0)**REXP+1e-9))-G.arec);
const recipes=()=>{const r=Math.round((G.arec+steps())*RMUL(G.area))-Math.round(G.arec*RMUL(G.area));return r+Math.floor(r*two(2,.1,.25))};      // what selling the chain gives now
/* What a fresh start brings along. */
function kit(){if(sv(16))for(let i=0;i<3;i++)G.s[i].m=1;if(sv(10))G.boost.push({m:3,left:300})}
function sell(){const r=recipes(),q=steps();if(q<1)return 0;const o=G,f=fresh();G=Object.assign(f,{rec:o.rec+r,life:o.life,sold:o.sold+1,lang:o.lang,snd:o.snd,amb:o.amb,vo:o.vo,ps:o.ps,tod:o.tod,buy:o.buy,play:o.play,ev:o.ev,tut:9,taps:o.taps,lv:o.lv,ach:o.ach,st:o.st,seen:o.seen,nx:o.nx,rc:o.rc,area:o.area,alife:o.alife,arec:o.arec+q,pal:o.pal,rs:o.rs,day:o.day,sun:o.sun,gift:o.gift,sto:o.sto,lx:o.lx,ab:o.ab,met:o.met,hi:o.hi,tip:o.tip,al:o.al,t0:o.t0,nw:o.nw,rv:o.rv,dc:o.dc,ny:o.ny,np:o.np,ch:o.ch,ph:o.ph,ta:o.ta,mi:o.mi,tu:o.tu,ru:o.ru,sp:o.sp,ct:o.ct,rg:o.rg,hu:o.hu,bg:o.bg,od:o.od});if(sv(0))o.s.forEach((s,i)=>G.s[i].n=Math.max(G.s[i].n,Math.floor(s.n/10)));kit();stat('rec',r);return r}
/* the way to the next recipe, over the ones a sale already gives: how much is still to earn, and how far along (0–1); null when the place has none left */
const recWay=()=>{const n=G.arec+steps(),T=k=>LIFE0*(k/100)**(1/REXP);if(!last()&&n>=AREA)return null;const a=T(n),b=T(n+1);return{left:Math.max(0,b-G.alife),p:Math.max(0,Math.min(1,(G.alife-a)/(b-a)))}};
const canMove=()=>G.arec>=AREA&&G.area<AREAS_N-1;
/* On to the next place: money, shops and upgrades start over; recipes, levels and awards stay. */
function move(){if(!canMove())return 0;const o=G,ph=o.ph.slice();while(ph.length<o.area)ph.push(null);ph[o.area]=photoOf();G=Object.assign(fresh(),{rec:o.rec,life:o.life,sold:o.sold,lang:o.lang,snd:o.snd,amb:o.amb,vo:o.vo,ps:o.ps,tod:o.tod,buy:o.buy,play:o.play,ev:o.ev,tut:9,taps:o.taps,lv:o.lv,ach:o.ach,st:o.st,seen:o.seen,nx:o.nx,rc:o.rc,area:o.area+1,pal:o.pal,day:o.day,sun:o.sun,gift:o.gift,sto:o.sto,lx:o.lx,ab:o.ab,met:o.met,hi:o.hi,tip:o.tip,al:o.al,t0:o.t0,nw:o.nw,rv:o.rv,ny:o.ny,np:o.np,ch:o.ch,ph,ta:Date.now(),mi:o.mi,tu:o.tu,ru:o.ru,sp:o.sp,ct:o.ct,rg:o.rg,hu:o.hu,bg:o.bg,od:o.od});setArea();kit();news('a',G.area);return 1}
let wt=0;
function tick(dt,onPay,onFam){G.play+=dt;if(G.sp)G.sp.c+=dt*.05;if(fam()){const l=elTick(dt);if((wt+=dt)>=1){wt=0;const w=wife();if(w)l.push(w)}onFam&&l.forEach(onFam)}G.tod=(G.tod+dt)%(CYCLE*2);
 G.boost=G.boost.filter(b=>(b.left-=dt)>0);
 G.s.forEach((s,i)=>{if(!s.n||!(s.m||s.on))return;s.p+=dt/time(i);if(s.p<1)return;
  let k=Math.floor(s.p),x=pay(i)*k,party=0;if(!s.m){k=1;x=pay(i);s.p=0;s.on=0}else s.p-=k;
  if(sv(12)){if(k>3)x*=1.36;else if(Math.random()<1-.96**k){x+=pay(i)*9;party=10}}
  if(i==5&&s.m){if(k>3)x*=1+partyP()*(sk(5)-1);else if(Math.random()<1-(1-partyP())**k){x+=pay(i)*(sk(5)-1);party=sk(5);stat('party');if(lvp(5,10)&&!G.boost.some(b=>b.r))G.boost.push({m:2,left:GLENTI,r:1})}}
  earn(x);onPay&&onPay(i,x,party)})}
/* What the double earnings of Ilias add in so many seconds away. At level 10 he goes on by himself. */
function elAway(sec,by){const auto=famLv(10,10),B=elB(),part=B/(B+ELW),l=G.el.map(x=>[x.i,x.w,x.w+x.b]);if(auto)while(l.length<elMax()){let b=-1,v=0;G.s.forEach((s,i)=>{if(!s.n||!s.m||l.some(x=>x[0]==i))return;const x=one(i,1);if(x>v){v=x;b=i}});if(b<0)break;l.push([b,0,0])}
 return l.reduce((a,[i,w,e])=>{const x=(G.s[i].n&&G.s[i].m?one(i,1):0)*(Math.max(0,Math.min(sec,e)-w)+(auto?Math.max(0,sec-e)*part:0))*(elX()-1);if(by)by[i]+=x;return a+x},0)}
let awayBy=[];      // what each shop made the last time
function away(sec){const all=sec;sec=Math.min(sec,offCap());OFF=1;const k=(has(4)?sk(4):.5)*(sv(20)?1.5:1),by=G.s.map((s,i)=>s.n&&s.m?one(i,true)*sec:0),hc=G.hu&&sec>0?halfCut(sec,all):1,x=(rate(true)*sec+elAway(sec,by))*k*hc;OFF=0;awayBy=by.map(v=>v*k*hc);if(fam())elTick(all);if(G.sp&&x>0)G.sp.c+=sec*.05;if(x>0)earn(x);return x}

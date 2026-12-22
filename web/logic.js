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
const SLOW=[1,23,240,2000,24000,140000,810000,4300000,24000000,120000000,630000000,4200000000,20000000000,140000000000,810000000000,4000000000000,18000000000000,93000000000000,590000000000000,3000000000000000,16000000000000000,140000000000000000,730000000000000000,4700000000000000000];
/* Rhythm: how long a round takes in each place, against the usual. Pay follows, so only the feel changes. */
const BEAT=[[1,1,1,1,1,1,1,1],[1,2,.6,1.5,.7,1.4,.8,1.2],[1.3,.7,1.6,.6,1.5,.7,1.3,.8],[.8,1.4,.8,1.6,.6,1,1.4,.7]];
let LIFE0=5e13;
function setArea(){const a=G.area,f=SCALE**a,b=BEAT[a%4];BASE.forEach((d,i)=>{const k=a?b[i]:1;Object.assign(SHOPS[i],{c0:d.c0*f,mg:d.mg*f,t:d.t*k,r:d.r*k*f/(SLOW[a]||1),when:a?null:d.when})});LIFE0=5e13*f}
const MILE=[25,50,100,200,300,400,500,600,700,800,900,1000];
const TIERS=[4e4,2e6,2e8,2e11,2e15,2e20,2e25,2e30];      // times c0 → price of a ×3 upgrade
const ALLUP=[2e10,1e13,1e17,1e22,1e27,1e32,1e37];                // ×3 to every shop
const OFFCAP=12*3600, CYCLE=240;                            // longest absence paid, seconds of one day or night
const REXP=.3,AREA=500;                          // recipes ever earned = 100·(all earnings/LIFE0)^REXP; AREA of them finish the first place
let G;
const fresh=()=>({v:1,cash:0,run:0,life:0,rec:0,sold:0,s:SHOPS.map((_,i)=>({n:i?0:1,p:0,on:0,m:0,u:0})),all:0,boost:[],lang:'el',snd:1,amb:1,vo:1,clock:'fast',tod:0,buy:1,at:Date.now(),play:0,ev:0,tut:0,taps:0,lv:SHOPS.map(()=>0),ach:[],st:{},seen:[],nx:[],rc:[],area:0,alife:0,arec:0,rs:{},day:'',sun:'',gift:'',sto:0});
/* The rule of the place: rules.js sets these. mul = earnings of shop i, spd = speed, prc = prices. */
let RULE={mul:()=>1,spd:()=>1,prc:()=>1};
const night=()=>G.clock=='real'?(h=>h<7||h>=19)(new Date().getHours()):G.clock=='day'?false:G.clock=='night'?true:G.tod>=CYCLE;
const has=i=>G.s[i].m;
/* Souvenirs: one from each finished place, in order (see souvenirs.js). sv(a): do we own the one from place a. */
const sv=a=>G.area>a||(a==AREAS_N-1&&G.area==a&&G.arec>=AREA);
/* Second and third skill of a relative, at level 5 and 10. */
const lvp=(i,n)=>has(i)&&G.lv[i]>=n,two=(i,a,b)=>lvp(i,10)?b:lvp(i,5)?a:0;
const LVMAX=10,lvCost=L=>Math.ceil(5*2**L*(sv(14)?.8:1));                             // recipes for the next level of a relative
/* What each relative's skill is worth at level L. */
const SK_=[L=>2+.5*L,L=>3+.5*L,L=>2+L,L=>.15+.03*L,L=>1+.2*L,L=>10+2*L,L=>.6*.93**L,L=>.25+.1*L];
const sk=i=>SK_[i](G.lv[i]);
const stat=(k,n=1)=>G.st[k]=(G.st[k]||0)+n;
const mgOf=i=>SHOPS[i].mg*(sv(2)?.5:1),recP=()=>sv(22)?.03:.02,awP=()=>.01+(sv(19)?.01:0)+two(7,.01,.02);
const cheap=i=>RULE.prc(i)*(sv(6)?.9:1)*(1-two(3,.1,.25)),pace=()=>1+(sv(5)?.15:0)+(sv(17)?.2:0)+two(1,.2,.5);
const tapPow=()=>(sv(9)?3:1)*(lvp(0,5)?3:1),evPay=()=>1+two(6,.5,1)+(sv(18)?.5:0),offCap=()=>OFFCAP+3600*((sv(1)?4:0)+two(4,6,12)),partyP=()=>lvp(5,5)?.2:.1;
function levelUp(i){const c=lvCost(G.lv[i]);if(G.lv[i]>=LVMAX||G.rec<c)return 0;G.rec-=c;G.lv[i]++;return 1}
const mileList=()=>sv(3)?[10,...MILE]:MILE,miles=n=>mileList().filter(m=>n>=m).length;
const time=i=>SHOPS[i].t/2**miles(G.s[i].n)/(has(i)&&i<2?sk(i):1)/pace()/(OFF?1:RULE.spd(i));
let OFF=0;                                                 // 1 while away earnings are counted: no local rule then
const boostM=()=>G.boost.reduce((a,b)=>a*b.m,1);
const mult=(i,off)=>3**(G.s[i].u+G.all)*KEY5**G.area*(off?1:RULE.mul(i))*(1+recP()*G.rec)*(1+awP()*G.ach.length)*1.3**G.lv[i]*(sv(23)?10:1)*(i==0&&lvp(0,10)?10:1)*(i==2&&has(2)?sk(2):1)*(has(7)?1+sk(7):1)*(off?1:boostM()*(SHOPS[i].when==(night()?'night':'day')?2:1));
const pay=(i,off)=>SHOPS[i].r*G.s[i].n*mult(i,off);
const avg=i=>(i==5&&has(5)?1+partyP()*(sk(5)-1):1)*(sv(12)?1.36:1);   // parties and carnival rounds, on average
const rate=off=>G.s.reduce((a,s,i)=>a+(s.n&&(s.m||(!off&&s.on))?pay(i,off)*avg(i)/time(i):0),0);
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
const recipes=()=>Math.max(0,Math.floor(100*(G.alife/LIFE0)**REXP+1e-9)-G.arec);      // what selling the chain gives now
/* What a fresh start brings along. */
function kit(){if(sv(0))G.s[0].n=10;if(sv(16))for(let i=0;i<3;i++)G.s[i].m=1;if(sv(10))G.boost.push({m:3,left:300})}
function sell(){const r=recipes();if(r<1)return 0;const extra=Math.floor(r*two(2,.1,.25)),o=G,f=fresh();G=Object.assign(f,{rec:o.rec+r+extra,life:o.life,sold:o.sold+1,lang:o.lang,snd:o.snd,amb:o.amb,vo:o.vo,clock:o.clock,tod:o.tod,buy:o.buy,play:o.play,ev:o.ev,tut:9,taps:o.taps,lv:o.lv,ach:o.ach,st:o.st,seen:o.seen,nx:o.nx,rc:o.rc,area:o.area,alife:o.alife,arec:o.arec+r,rs:o.rs,day:o.day,sun:o.sun,gift:o.gift,sto:o.sto});kit();stat('rec',r+extra);return r}
const canMove=()=>G.arec>=AREA&&G.area<AREAS_N-1;
/* On to the next place: money, shops, upgrades and recipes start over; levels and awards stay. */
function move(){if(!canMove())return 0;const o=G;G=Object.assign(fresh(),{life:o.life,sold:o.sold,lang:o.lang,snd:o.snd,amb:o.amb,vo:o.vo,clock:o.clock,tod:o.tod,buy:o.buy,play:o.play,ev:o.ev,tut:9,taps:o.taps,lv:o.lv,ach:o.ach,st:o.st,seen:o.seen,nx:o.nx,rc:o.rc,area:o.area+1,day:o.day,sun:o.sun,gift:o.gift,sto:o.sto});setArea();kit();return 1}
function tick(dt,onPay){G.play+=dt;G.tod=(G.tod+dt)%(CYCLE*2);
 G.boost=G.boost.filter(b=>(b.left-=dt)>0);
 G.s.forEach((s,i)=>{if(!s.n||!(s.m||s.on))return;s.p+=dt/time(i);if(s.p<1)return;
  let k=Math.floor(s.p),x=pay(i)*k,party=0;if(!s.m){k=1;x=pay(i);s.p=0;s.on=0}else s.p-=k;
  if(sv(12)){if(k>3)x*=1.36;else if(Math.random()<1-.96**k){x+=pay(i)*9;party=10}}
  if(i==5&&s.m){if(k>3)x*=1+partyP()*(sk(5)-1);else if(Math.random()<1-(1-partyP())**k){x+=pay(i)*(sk(5)-1);party=sk(5);stat('party');if(lvp(5,10)&&!G.boost.some(b=>b.r))G.boost.push({m:2,left:10,r:1})}}
  earn(x);onPay&&onPay(i,x,party)})}
function away(sec){sec=Math.min(sec,offCap());OFF=1;const x=rate(true)*sec*(has(4)?sk(4):.5)*(sv(20)?1.5:1);OFF=0;if(x>0)earn(x);return x}

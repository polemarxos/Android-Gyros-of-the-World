/* The cat in her window moves: tail, breathing, licking and washing, the evil eye, a yawn, a look aside, a glass pushed off the ledge, and a scratch for whoever taps her.
   One small group of the drawing is written again about 24 times a second, only while her window is open. Units and place as in cat() of art.js. */
'use strict';
const CATMOVE=(()=>{
const TAU=Math.PI*2,sin=Math.sin,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},hump=(t,a,b,c,d)=>seg(t,a,b)-seg(t,c,d),mix=(a,b,k)=>a+(b-a)*k,F='#e8954a',n=x=>x.toFixed(2);
/* ---- fur and what she wears in a holiday, unwillingly; head units, the same for the little cat on the street ---- */
const FUR=[['#e8954a'],['#a9b0ba'],['#655e70'],['#f7f1e6'],['#f7f1e6',1]],BASE='#e8954a';
const skin=(s,f)=>f?s.split(BASE).join(FUR[f][0]):s;
const TRI='#e8954b';
const tricol=(l,r)=>P(`M-3.200 -11.500L${l[0].toFixed(2)} ${l[1].toFixed(2)}L1 -18q1.800 4-1 6.500z`,TRI,0)+P(`M10 -13L${r[0].toFixed(2)} ${r[1].toFixed(2)}L5 -18q-.6 3.200 2 4.500z`,'#655e70',0),spot=()=>P('M-8.700 -3q-.6-7 3.500-9.300q3.200 2.300 2 6.300q-2 4-5.500 3z',TRI,0);
const gr=(x,y)=>C(x,y,1.9,'#8a4fb0',1);
const HATS={
 xmas:()=>P('M-3 -18.600Q0 -27.600 9 -28.600Q8.500 -23 9.700 -18.600z','#e8443a',1.4)+L('M-3.300 -18.300H10.200',INK,4.400)+L('M-3.300 -18.300H10.200','#fff',2.400)+C(9.7,-28.2,1.9,'#fff',1.2),
 love:()=>L('M-3 -17.500L10 -17.500',INK,2.600)+L('M-3 -17.500L10 -17.500','#e8443a',1.200)+L('M0 -18v-5M7 -18v-5',INK,1.200)+[0,7].map(x=>P(`M${x} -21.500q-3.600-2.600-2.600-4.700 1.400-1.600 2.600.3 1.200-1.900 2.600-.3 1 2.100-2.600 4.700z`,'#ff5f7a',1)).join(''),
 carn:()=>P('M-3 -15.600q3.400-1.800 7 .4q3.400-2.200 7-.4l-.6 4.200q-3.400 2-6.400-1q-3 3-6.400 1z','#8a5fc0',1.200)+C(1.2,-13.1,1.25,'#ffe14d',.7)+C(6.4,-13.1,1.25,'#ffe14d',.7)+C(1.2,-13.1,.5,INK,0)+C(6.4,-13.1,.5,INK,0)+L('M10.500 -15q4-5 2.500-9',INK,2.800)+L('M10.500 -15q4-5 2.500-9','#4fb865',1.400),
 mar:()=>P('M-.8 -18.200l1.200-6h6l1.200 6z','#c22f27',1.400)+L('M3.400 -24.200q5 0 5.600 5',INK,1)+C(9,-18.8,1,'#2b1a2e',0),
 easter:()=>L('M-1.500 -19q-3-9 0-11q3 1 3 11M5.500 -19q0-10 3-11q3 2 0 11',INK,3)+L('M-1.500 -19q-3-9 0-11q3 1 3 11M5.500 -19q0-10 3-11q3 2 0 11','#fff',1.400),
 may:()=>L('M-3.500 -17.500q7 3.600 13.500 0',INK,3)+L('M-3.500 -17.500q7 3.600 13.500 0','#4f8a4a',1.500)+[[-3,-18,'#ff8cc3'],[.7,-16.4,'#fff'],[5,-16.2,'#ffd34d'],[9.2,-17.8,'#e8443a']].map(([x,y,c])=>C(x,y,1.7,c,.9)).join(''),
 aug:()=>R(-2.2,-15.3,5.2,4,'#2b1a2e',1.4,1)+R(4.2,-15.3,5.2,4,'#2b1a2e',1.4,1)+L('M2.500 -13.900h2.200',INK,1.200)+L('M-1 -14.200l1.600-.5M5.500 -14.200l1.600-.5','#fff',.6),
 wine:()=>[[-1.5,-18.6],[2,-19],[5.5,-19],[8.6,-18.6],[.4,-21.6],[3.8,-22],[7,-21.6]].map(([x,y])=>gr(x,y)).join('')+P('M3.500 -23.500q-1-3.600 3.400-4 .8 3-3.400 4z','#67b556',1),
 oxi:()=>L('M12.500 -1V-20',INK,2)+P('M12.500 -20.500h9.500v7h-9.500z','#fff',1.100)+P('M13 -20h8.500v1.300h-8.500zM13 -17.500h8.500v1.300h-8.500zM13 -15.200h8.500v1.200h-8.500z','#2f6fc4',0),
 hall:()=>P('M-1 -18.200Q3 -22 4.500 -30Q7.500 -23 8.200 -18.200z','#3b2a4a',1.400)+P('M-6 -17.400q9.500-3 19 0q-9.500 2.600-19 0z','#3b2a4a',1.300)+L('M-.3 -19.200q4 1.200 8.200 0','#ff8a2a',1.500)};HATS.fire=HATS.may;
const REST=()=>({tail:0,tip:0,down:0,hx:0,hy:0,rot:0,hs:1,open:1,evil:0,look:0,mouth:0,ears:0,ear1:0,tongue:0,arm:0,ax:0,ay:0,pad:0,brow:0,breath:0,glass:0,scr:0});
/* ---- one pose as a drawing ---- */
function draw(p,col,fur=0,hat=''){return skin(draw_(p,col,FUR[fur][1],hat),fur)}
function draw_(p,col,tri,hat){
 const ex=-15-4.5*p.tail-2*p.down,ey=mix(-11+1.5*Math.abs(p.tail),-1.5,p.down),tail=`M-9 -1q${n(-8-2*p.tail)} -1.500 ${n(ex+9)} ${n(ey+1)}q${n(-.4-p.tip)} ${n(mix(-2.5,-.4,p.down))} ${n(mix(1.4-4*p.tip,-5,p.down))} ${n(mix(-4.5,-1.6+2*p.tip,p.down))}`;
 const e=p.ears,l=[-3-3.6*e,-21+2.6*e],r=[9+3.6*e+1.2*p.ear1,-21+2.6*e+2*p.ear1],up=`M-3.300 -10.500L${n(l[0])} ${n(l[1])}L${n(1-.6*e)} ${n(-18+2*e)}L${n(5+.6*e)} ${n(-18+2*e)}L${n(r[0])} ${n(r[1])}L10 -11.500`;
 const eye=(x,s)=>{const o=p.open;if(o<.18)return L(`M${x-1.5} -13q1.500 1.200 3 0`,INK,1.2);const g=p.evil;if(g<.25)return`<ellipse cx="${n(x+p.look*.9)}" cy="-13" rx="1" ry="${n(Math.max(.3,o))}" fill="${INK}"/>`;
  const w=1+.95*g,h=(1+.75*g)*o;return`<ellipse cx="${x}" cy="-13" rx="${n(w)}" ry="${n(h)}" fill="#ffe14d" stroke="${INK}" stroke-width=".8"/><ellipse cx="${n(x+p.look*.8)}" cy="-13" rx="${n(.75-.33*g)}" ry="${n(h*.86)}" fill="${INK}"/>`+P(`M${n(x-w-.7)} ${n(-13-h-.8)}h${n(2*w+1.4)}v${n(s>0?1:h*.9+.7)}L${n(x-w-.7)} ${n(-13-(s>0?-0.1:h)+(s>0?-.3:.2))}z`,F,0)};
 const b=p.brow+1.1*p.evil,brow=L(`M-1.300 ${n(-15.7+.5*b-.6*p.evil)}l3.400 ${n(1.2+.35*p.evil)}M8.500 ${n(-15.7+.5*b-.6*p.evil)}l-3.400 ${n(1.2+.35*p.evil)}`,INK,1.1+.35*p.evil);
 const m=p.mouth,mouth=m>.08?`<ellipse cx="3.600" cy="${n(-10.3+1.1*m)}" rx="${n(1+1.3*m)}" ry="${n(2.5*m)}" fill="#8a2f2f" stroke="${INK}" stroke-width=".9"/>`+(m>.4?`<ellipse cx="3.600" cy="${n(-9.6+2.2*m)}" rx="${n(1.2*m)}" ry="${n(.8*m)}" fill="#f28b9b"/>`+P(`M2.100 ${n(-12+.6*m)}l.5 1.500.6-1.500zM4 ${n(-12+.6*m)}l.6 1.500.5-1.500z`,'#fff',0):''):L('M2.300 -10.300h2.600',INK,1.1);
 const tongue=p.tongue>.05?`<ellipse cx="5.200" cy="${n(-9.6+.5*p.tongue)}" rx="1" ry="${n(1.7*p.tongue)}" fill="#f28b9b" stroke="${INK}" stroke-width=".6" transform="rotate(-28 5.200 -10)"/>`:'';
 const head=`<g transform="translate(${n(p.hx)} ${n(p.hy)}) rotate(${n(p.rot)} 3.500 -9) translate(3.500 -9) scale(${n(p.hs)}) translate(-3.500 9)"><path d="${up}q-.4 4.600-6.600 4.600t-6.700-3.600z" fill="${F}"/>${tri?tricol(l,r):''}<path d="${up}" fill="none" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"/>${p.hs>1.03||Math.abs(p.rot)>4?`<path d="M10 -11.500q-.4 4.600-6.600 4.600t-6.700-3.600" fill="none" stroke="${INK}" stroke-width="1.500" stroke-linecap="round" opacity="${n(Math.max(cl((p.hs-1.03)*9),cl((Math.abs(p.rot)-4)/2)))}"/>`:''}${eye(1,-1)+eye(6,1)+brow+mouth+tongue+(HATS[hat]&&hat!='oxi'?HATS[hat]():'')}</g>`;
 let arm='';if(p.arm>.02){const x=mix(6,p.ax,p.arm),y=mix(-1.5,p.ay,p.arm),q=`M6 -4Q${n((6+x)/2+2)} ${n(Math.max(-3,(y-4)/2+2))} ${n(x)} ${n(y)}`,s=2+3.4*p.pad;arm=L(q,INK,5.2)+L(q,F,2.8)+C(x,y,s,F,1.2);if(p.pad>.3)arm+=[[-.5,-.35],[0,-.55],[.5,-.35]].map(([u,v])=>C(x+u*s,y+v*s,.22*s,'#f28b9b',0)).join('')+`<ellipse cx="${n(x)}" cy="${n(y+.28*s)}" rx="${n(.42*s)}" ry="${n(.32*s)}" fill="#f28b9b"/>`}
 const body=`<g transform="scale(${n(1-.012*p.breath)} ${n(1+.025*p.breath)})">${P('M-9 0q-2-13 6-14q5-1.500 10 1q3 2 3.200 5q1 5-3.200 8z',F,1.8)+(tri?spot():'')}</g>`+(hat=='oxi'?HATS.oxi():'');
 return L(tail,INK,5)+L(tail,F,2.4)+body+(p.pad>.3?'':'')+head+L('M-5.200 -6.600q6.500 2.800 13.600 .4',INK,3.8)+L('M-5.200 -6.600q6.500 2.800 13.600 .4',col,2.1)+C(2.5,-3.9,1.7,col=='#ffd34d'?'#fff':'#ffd34d',.9)+arm}
/* ---- what she does; t in seconds, p is the resting pose to change ---- */
const ACT={
 sit:{s:3.2,f(){}},
 lick:{s:5.6,f(t,p){const a=hump(t,.1,.6,5,5.5),w=hump(t,2.7,3,4.6,4.9),k=sin((t-.6)*TAU*1.9);p.arm=a;p.ax=mix(8.2,9+1.2*sin(t*TAU*1.3),w);p.ay=mix(-9.2+.7*k,-15.5+3.6*sin(t*TAU*1.3),w);p.open=1-a;p.rot=mix(7*a+2*k*a,-9*a,w);p.hy=.9*a+.3*k*a;p.tongue=a*(1-w)*(.55+.45*k);p.ear1=w*(.5+.5*sin(t*TAU*1.3));p.brow=-1.2*a}},
 evil:{s:5.4,f(t,p){const g=hump(t,.2,1.5,4.7,5.1);p.evil=g;p.hs=1+.3*g;p.hy=1.2*g;p.hx=.6*g;p.open=1-.42*hump(t,1.8,2.3,3.6,4)*1;p.ears=.35*g;p.tail*=1-g;p.tip=g*sin(t*TAU*2.2)*.9+(1-g)*p.tip}},
 thump:{s:3.6,f(t,p){const d=hump(t,.1,.4,3.1,3.5);const u=Math.max(0,sin((t-.4)*TAU*1.25));p.down=d*(1-.75*u);p.tip=d*u;p.evil=.45*d;p.open=1-.25*d;p.hy=.25*d*(1-u)}},
 yawn:{s:3.4,f(t,p){const m=hump(t,.4,1.2,2,2.5);p.mouth=m;p.open=1-1.2*m;p.rot=-9*m;p.hy=-.8*m;p.ears=.5*m;p.brow=-1.5*m}},
 aside:{s:4.2,f(t,p){const a=hump(t,.2,.5,2.6,3.4);p.look=-1*a;p.rot=-5*a;p.hx=-.9*a;p.open=1-.35*a;p.brow=.6*a}},
 push:{s:6.4,f(t,p){const a=hump(t,.4,.9,4.1,4.5),k1=seg(t,1.2,1.4),k2=seg(t,2,2.2),k3=seg(t,3.2,3.42),x=6*k1+7*k2;p.arm=a;p.ax=14.6+(x+12*k3)/3.4;p.ay=-6;p.look=hump(t,.2,.4,1,1.1)+hump(t,3,3.1,3.6,3.7)*1;p.evil=.5*hump(t,1.4,1.7,5,5.4);p.open=1-.25*p.evil;p.hx=.7*a;p.glass=x+(t>3.2?150*Math.pow(cl((t-3.2)/.75),1.15):0)}},
 swipe:{s:3.2,f(t,p){const g=hump(t,0,.12,2.4,2.9),a=hump(t,.12,.3,.62,.95);p.evil=g;p.ears=g;p.mouth=.95*hump(t,.05,.2,1.2,1.5);p.hs=1+.16*g;p.arm=a;p.ax=11;p.ay=-15;p.pad=a;p.scr=t<.42?0:1-seg(t,1.5,2.7);p.tail*=1-g;p.tip=g*sin(t*TAU*3)}}};
const ORDER=['lick','evil','thump','push','aside','yawn'];
const blink=t=>{const q=t%3.7;return q<.16?Math.abs(q-.08)/.08:1};
function pose(name,t,all){const p=REST();p.tail=sin(all*TAU/3.4)*.8;p.tip=sin(all*TAU/3.4-1)*.8;p.breath=sin(all*TAU/2.6);p.open=blink(all);ACT[name].f(t,p);if(name!='lick'&&name!='yawn')p.open=Math.min(p.open,name=='evil'?1:blink(all));p.open=cl(p.open);return p}
const glass=x=>x>140?'':`<g transform="translate(${n(222+x)} 0)">${P('M-11 -34h22l-3 34h-16z','#eaf6fb',2.4)+P('M-9.200 -21h18.400l-1.900 19.500h-14.600z','#8fd0e8',0)}</g>`;
const scratch=o=>o<.02?'':`<g opacity="${n(o)}">${[0,1,2].map(i=>P(`M${206+i*20} -92q-18 34 -30 74q22 -30 30 -74z`,'#fff',2)).join('')}</g>`;
/* host: the svg with <g class="lc" data-x data-y data-g> inside */
function live(svg,col,still,fur=0,hat='',sel='.lc',fl=0){const g=svg.querySelector(sel);if(!g)return null;const K=+g.dataset.k||3,X=+g.dataset.x,Y=+g.dataset.y,cup=g.dataset.g=='1',put=p=>{g.innerHTML=(cup?`<g transform="translate(${K==4?15:0} ${Y})">${glass(p.glass)}</g>`:'')+`<g transform="translate(${X} ${Y}) scale(${fl?-K:K} ${K})">${draw(p,col,fur,hat)}</g>`+(p.scr&&sel=='.lc'?`<g transform="translate(${X-160} ${Y}) scale(${K/3}) translate(${K==4?-40:0} 0)">${scratch(p.scr)}</g>`:'')};
 if(still){const p=REST();p.brow=.3;put(p);return null}
 let name='sit',t0=0,from=null,lastN='',bag=[],gone=0;const all0=performance.now();
 const pickAct=()=>{if(!bag.length){bag=ORDER.filter(x=>x!='push'||cup).sort(()=>Math.random()-.5);if(bag[0]==lastN)bag.push(bag.shift())}return bag.shift()};
 const at=ms=>{const all=ms/1000;let t=all-t0;if(t>=ACT[name].s){if(name=='push')gone=all;const rest=name!='sit';if(!rest)lastN=name=pickAct();else name='sit';t0=all;t=0}const p=pose(name,t,all);if(name!='push'&&gone){const k=seg(all-gone,.6,1.4);p.glass=150*(1-k);if(k>=1)gone=0}put(p)};
 let prev=0;const tick=now=>{if(!svg.isConnected||svg.dataset.off)return;requestAnimationFrame(tick);if(now-prev<40)return;prev=now;at(performance.now()-all0)};
 const api={at,go(x){name=x;t0=(performance.now()-all0)/1000},set(x,t){name=x;t0=t},tap(){if(name=='push')gone=0;if(name!='swipe')api.go('swipe')},queue(l){bag=l.slice()},stop(){svg.dataset.off=1}};requestAnimationFrame(tick);return api}
/* ---- a fight, the way of old cartoons: a ball of dust with paws, tails and heads sticking out. About 230 wide and 130 high, ground at 0; t in seconds, a round is 1.5 ---- */
const rnd=n=>{const x=sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function fight(t,A,B,words){const q=Math.floor(t*8),wob=sin(t*TAU*2),f=i=>FUR[(i%2?B:A).f][0],out=[];
 for(let i=0;i<7;i++){const s=q+i*13-(i%3),k=Math.floor((q+i*2)/3)*31+i*17,a=-Math.PI*(.06+.88*rnd(k)),kind=Math.floor(rnd(k+5)*3.2),jx=(rnd(s)-.5)*9,cx=78*Math.cos(a),cy=-58+46*sin(a),r=1.36+.1*sin(t*TAU*4+i),x=cx*r+jx,y=-58+(cy+58)*r*1.12+(rnd(s+3)-.5)*8,c=f(i);
  if(kind<2){out.push(L(`M${n(cx*.5)} ${n(-58+(cy+58)*.5)}L${n(x)} ${n(y)}`,INK,17)+L(`M${n(cx*.5)} ${n(-58+(cy+58)*.5)}L${n(x)} ${n(y)}`,c,11)+C(x,y,10.5,c,3)+[-1,0,1].map(j=>L(`M${n(x+8*Math.cos(a+j*.5))} ${n(y+8*sin(a+j*.5))}l${n(8*Math.cos(a+j*.4))} ${n(8*sin(a+j*.4))}`,INK,2.4)).join(''))}
  else if(kind==2){const d=`M${n(cx*.6)} ${n(-58+(cy+58)*.6)}Q${n(x+14*sin(s))} ${n((cy+y)/2)} ${n(x)} ${n(y)}q${n(8*Math.cos(s))} -10 ${n(14*Math.cos(s))} -6`;out.push(L(d,INK,15)+L(d,c,8.5))}
  else out.push(`<path d="M${n(x)} ${n(y)}q5-7 11-3t10-4" fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round"/>`)}
 const head=(o,s,dx)=>{const u=hump(((t/1.5+dx)%1),.02,.14,.62,.76);if(u<.05)return'';const p=REST();p.evil=1;p.ears=.8;p.mouth=.9;p.hs=1.1;return`<g transform="translate(${n(s*34-(s<0?14:-14))} ${n(-58+48*(1-u))}) rotate(${n(s*(16+6*wob))}) scale(${s<0?3:-3} 3)">${draw(p,o.col,o.f)}</g>`};
 const puff=[];for(let i=0;i<11;i++){const a=i/11*TAU+t*1.9,r=25+6*sin(t*TAU*1.6+i*2.3);puff.push([72*Math.cos(a)+4*wob*(i%2?1:-1),-55+34*sin(a),r])}const ball=(g,c)=>puff.map(([x,y,r])=>`<circle cx="${n(x)}" cy="${n(Math.min(y,2-r))}" r="${n(r+g)}" fill="${c}"/>`).join('');
 const curl=[0,1,2,3].map(i=>{const a=i/4*TAU-t*4,x=44*Math.cos(a),y=-54+22*sin(a);return`<path d="M${n(x-12)} ${n(y+4)}q2-14 14-12 11 3 7 12-5 7-11 1" fill="none" stroke="#c9b698" stroke-width="3.500" stroke-linecap="round"/>`}).join('');
 const w=words?words[Math.floor(t/.75)%words.length]:'',k=.8+.25*Math.min(1,(t%.75)/.12),say=w?`<g transform="translate(${n(rnd(Math.floor(t/.75))*70-35)} -146) rotate(${n(rnd(Math.floor(t/.75)+9)*20-10)}) scale(${n(k)})"><text text-anchor="middle" font-family="Num" font-weight="900" font-size="30" fill="#ffd34d" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${w}</text></g>`:'';
 return out.join('')+head(A,-1,0)+head(B,1,.5)+ball(3.2,INK)+ball(0,'#fff6e2')+`<ellipse cx="0" cy="-54" rx="66" ry="32" fill="#fff6e2"/>`+curl+say}
return{fight,FUR,HATS,skin,tricol,spot,REST,live,pose,draw,ACT,glass,scratch}})();

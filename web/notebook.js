/* Two things: grandpa's notebook (a page with a real recipe for every place reached; the words are in recipes.js)
   and what happened while the player was away (one story out of mishaps.js, never the same one twice). */
'use strict';
(()=>{
const {modal,shut,mbtn,on,TL,esc,pn}=GAME.ui,$=q=>document.querySelector(q),L=()=>TL('el','en');
/* ---- the notebook ---- */
/* dishes that no shop sells */
const DISH={
 boug:()=>P('M-13 3L-3 -9 13 -4 4 9z','#f0c070',1.8)+P('M-13 3L4 9v4L-13 7z','#fff1b8',1.5)+P('M13 -4L4 9v4l9-13z','#e0a850',1.5)+L('M-8 -3l16 6M-2 -8l-9 11M5 -6l-9 12','#c98a4d',1.4)+[[-5,1],[1,-4],[6,-2],[1,4],[-1,-1]].map(([x,y])=>C(x,y,1,'#fff',0)).join(''),
 kour:()=>[[-6,5],[6,5],[0,-4]].map(([x,y])=>P(`M${x-7} ${y+4}q0-10 7-10t7 10q-7 3-14 0z`,'#fff',1.7)+C(x-2,y-1,.8,'#d9c9b0',0)+C(x+3,y+1,.8,'#d9c9b0',0)).join('')+L('M-13 12H13','#d9c9b0',1.6),
 keft:()=>P('M-13 3h26q-2 9-13 9T-13 3z','#fff',1.8)+[[-7,1],[7,1],[0,2],[-3.5,-5],[4,-5]].map(([x,y])=>C(x,y,4.6,'#8a4a22',1.6)+C(x-1.4,y-1.4,1,'#c98a4d',0)).join(''),
 lal:()=>[[-4,-5,-20],[4,0,25],[-3,6,-8]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="8.500" ry="4" fill="none" stroke="${INK}" stroke-width="5"/><ellipse rx="8.500" ry="4" fill="none" stroke="#e0a03a" stroke-width="2.600"/></g>`).join(''),
 sai:()=>P('M-11 -8H11V9H-11z','#f0c070',1.8)+P('M-11 -8L0 2 11 -8z','#e0a850',1.5)+C(-5,5,1.3,'#5f9a45',0)+C(1,6,1.5,'#5f9a45',0)+C(7,4,1.2,'#5f9a45',0)+C(-8,0,1,'#5f9a45',0),
 wedge:()=>P('M-12 5L-3 -9 12 1 2 11z','#e8b83a',1.8)+P('M-12 5l14 6v4l-14-6z','#7a9a4a',1.4)+P('M12 1L2 11v4L12 5z','#6b8a3f',1.4)+L('M-5 -2l9 6M-1 -6l8 6','#c98a4d',1.4)};
const own=()=>G.area+(G.sto>G.area?1:0),pic=(g,s=1.15)=>`<svg viewBox="-17 -17 34 34" aria-hidden="true">${G_(0,0,(DISH[g]||GLYPH[g])(),s)}</svg>`;
const BOOK='<svg viewBox="-14 -14 28 28" aria-hidden="true"><path d="M-9 -11h16q3 0 3 3v19h-19q-2-1-2-4V-9q0-2 2-2z" fill="#8a5a34" stroke="#2b1a2e" stroke-width="2"/><path d="M-6 -8h13v13h-13z" fill="#fbf1d6" stroke="#2b1a2e" stroke-width="1.500"/><path d="M-3 -4.500h7M-3 -1h7M-3 2.300h4" stroke="#8a3a1c" stroke-width="1.700" stroke-linecap="round"/><path d="M-9 7q0-2 2-2h17" fill="none" stroke="#2b1a2e" stroke-width="1.600"/></svg>';
/* a small red dot until every page has been looked at */
const unread=()=>own()>(G.st.nb||0),dot=()=>{const b=$('#nbb');if(b)b.classList.toggle('new',unread())};
const read=i=>{if(i+1>(G.st.nb||0)){G.st.nb=i+1;GAME.keep();dot()}};
function button(box){const b=document.createElement('button');b.id='nbb';b.innerHTML=BOOK+`<span>${TL('Τετράδιο','Notebook')}</span><i class="dot">!</i>`;b.setAttribute('aria-label',TL('Το τετράδιο του παππού','Grandpa’s notebook'));b.onclick=()=>{GAME.SND.tap();unread()&&own()-(G.st.nb||0)==1?open(own()-1):index()};box.append(b);dot()}
function index(){const n=own();if(n>(G.st.nb||0)){G.st.nb=n;GAME.keep();dot()}
 modal(`<div class="nb"><h3>${TL('Το τετράδιο του παππού','Grandpa’s notebook')}</h3><small>${TL(`${n} από ${AREAS_N} σελίδες. Αληθινές συνταγές, μία από κάθε τόπο.`,`${n} of ${AREAS_N} pages. Real recipes, one from each place.`)}</small><div class="idx">${AREAS.map((_,i)=>i<n?`<button data-p="${i}">${pic(NOTEBOOK[i].g,1)}${esc(pn(i))}</button>`:`<span><svg viewBox="-17 -17 34 34" aria-hidden="true"><text y="9" text-anchor="middle" font-family="Num" font-weight="900" font-size="26" fill="#c9b48a">?</text></svg>${esc(pn(i))}</span>`).join('')}</div></div>${mbtn('x',TL('Κλείσιμο','Close'),'w')}`,b=>{b.classList.add('nbx');on(b,{x:shut});b.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{GAME.SND.tap();open(+e.dataset.p)})})}
function open(i,fresh){const n=own();if(i<0||i>=n)return;read(i);const [name,much,time,ing,how,note]=NOTEBOOK[i][L()];
 modal(`<div class="nbs"><div class="nb"><div class="stn"></div><div class="ph1">${pic(NOTEBOOK[i].g)}</div><h3>${esc(name)}</h3><small>${esc(pn(i))}, 1962<br>${esc(much)}, ${esc(time)}</small><h4>${TL('Υλικά','Ingredients')}</h4><ul>${ing.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>${TL('Πώς γίνεται','Method')}</h4><p>${esc(how)}</p><div class="gp"><b>${TL('Στο περιθώριο','In the margin')}</b>${esc(note)}</div></div></div><div class="npn"><button class="ar" data-b="l" ${i?'':'disabled'} aria-label="${TL('Προηγούμενη σελίδα','Previous page')}">‹</button>${mbtn('s',TL('Μοιράσου τη','Share it'))}<button class="ar" data-b="r" ${i<n-1?'':'disabled'} aria-label="${TL('Επόμενη σελίδα','Next page')}">›</button></div><div class="two">${mbtn('i',TL('Όλες οι σελίδες','All pages'),'w')}${mbtn('x',TL('Κλείσιμο','Close'),'w')}</div>`,b=>{b.classList.add('nbx');if(fresh!==1)b.style.animation='none';const go=k=>()=>{GAME.SND.tap();open(k)};on(b,{l:go(i-1),r:go(i+1),i:()=>{GAME.SND.tap();index()},x:shut,s:()=>share(i)})})}
/* the page as a picture */
function draw(i){const [name,much,time,ing,how,note]=NOTEBOOK[i][L()],T=SHARE.text,W=380,X=44,R_=W-24-X,s=[],add=([d,y])=>{s.push(d);return y};
 let y=add(T(name,X,56,R_-104,{f:'Num',z:27,lh:27,c:'#8a3a1c'}));y=add(T(pn(i)+', 1962',X,y+21,R_-104,{z:14,c:'#7a6250',b:700}));y=add(T(much+', '+time,X,y+18,R_-104,{z:14,c:'#7a6250',b:700}));
 y=Math.max(y,122);y=add(T(TL('Υλικά','Ingredients'),X,y+32,R_,{f:'Num',z:18}));for(const x of ing){s.push(C(X+3,y+16.5,2,'#8a3a1c',0));y=add(T(x,X+13,y+21,R_-13,{z:15.5}))}
 y=add(T(TL('Πώς γίνεται','Method'),X,y+32,R_,{f:'Num',z:18}));y=add(T(how,X,y+22,R_,{z:15.5}))+20;
 const n=T(note,X+12,y+44,R_-24,{z:15.5}),h=n[1]-y+16;s.push(`<g transform="rotate(-1.200 ${W/2} ${y+h/2})">${R(X,y,R_,h,'#ffe9a0',4,1.8)}${T(TL('Στο περιθώριο','In the margin'),X+12,y+23,R_-24,{f:'Num',z:15})[0]}${n[0]}</g>`);y+=h+34;
 s.push(T(TL('Ο Γύρος του Κόσμου','Gyros of the World'),W-24,y,R_,{f:'Num',z:14,c:'#8a5a34',a:'end'})[0]);const H=Math.round(y+22);
 let bg=R(6,6,W-12,H-12,'#fbf1d6',8,2.6);for(let k=34;k<H-12;k+=26)bg+=`<path d="M8 ${k}H${W-8}" stroke="#c9b48a" stroke-opacity=".3"/>`;
 bg+=`<path d="M30 8V${H-8}" stroke="#e8443a" stroke-opacity=".45" stroke-width="1.600"/><g transform="translate(${W-70} 66) rotate(4)">${R(-44,-40,88,80,'#fff',2,2)}${R(-38,-34,76,68,'#cfe6ee',0,0)}${G_(0,1,(DISH[NOTEBOOK[i].g]||GLYPH[NOTEBOOK[i].g])(),2.1)}</g>`;
 return [`<svg viewBox="0 0 ${W} ${H}">${bg}${s.join('')}</svg>`,W,H]}
const share=i=>SHARE.send(...draw(i),'gyros-notebook-'+AREAS[i].id,NOTEBOOK[i][L()][0]+', '+pn(i)+'. '+TL('Ο Γύρος του Κόσμου','Gyros of the World'));
window.NOTE={open,index,button,own,draw,dot,BOOK};
})();

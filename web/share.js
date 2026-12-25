/* A drawing as a picture file that can be sent: on the phone through Android's own window, in a browser as a share or a download. */
'use strict';
(()=>{
const {toast,TL,esc}=GAME.ui;let css='';
/* the letters of the game have to travel inside the picture */
const fonts=()=>{if(!css)for(const s of document.styleSheets)try{for(const r of s.cssRules)if(r.type==5)css+=r.cssText}catch(e){}return css};
async function png(svg,w,h,k=3){const x=svg.replace(/^<svg /,`<svg xmlns="http://www.w3.org/2000/svg" width="${w*k}" height="${h*k}" `).replace(/>/,`><style>${fonts()}</style>`),i=new Image;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x);await i.decode();
 const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');for(let n=0;n<2;n++){g.fillStyle='#fff6e2';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);if(!n)await new Promise(f=>setTimeout(f,250))}return c}
let busy=0;
async function send(svg,w,h,name,text){if(busy)return;busy=1;try{const c=await png(svg,w,h),D=window.Droid;
 if(D&&D.share)return void D.share(c.toDataURL('image/png').split(',')[1],name+'.png',text);
 const b=await new Promise(f=>c.toBlob(f,'image/png')),f=new File([b],name+'.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]}))return void await navigator.share({files:[f],text}).catch(()=>{});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
 catch(e){toast(TL('Η εικόνα δεν βγήκε. Δοκίμασε ξανά.','The picture didn’t work. Try again.'))}finally{busy=0}}
/* Text in lines of a given width. Gives [drawing, y of the last line]. */
const M=document.createElement('canvas').getContext('2d');
const wrap=(s,w,font)=>{M.font=font;const o=[];let l='';for(const x of String(s).split(' ')){const n=l?l+' '+x:x;if(l&&M.measureText(n).width>w){o.push(l);l=x}else l=n}if(l)o.push(l);return o};
const text=(s,x,y,w,o={})=>{const f=o.f||'Txt',z=o.z||13.5,b=o.b||(f=='Num'?900:500),lh=o.lh||z*1.26,l=wrap(s,w,`${b} ${z}px ${f}`);return[l.map((t,i)=>`<text x="${x}" y="${(y+i*lh).toFixed(1)}" font-family="${f}" font-weight="${b}" font-size="${z}" fill="${o.c||'#2b1a2e'}"${o.a?` text-anchor="${o.a}"`:''}>${esc(t)}</text>`).join(''),y+(l.length-1)*lh]};
window.SHARE={send,png,text,wrap};
})();

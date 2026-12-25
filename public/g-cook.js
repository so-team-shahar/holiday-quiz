// משחקון מטבח: מרכיבים המבורגר לפי תמונה, שכבה אחרי שכבה. אותו רכיב מריץ גם את ההדגמה
(()=>{
css(`.gk{position:absolute;inset:0;container-type:size;border-radius:1em;overflow:hidden;background:#14424a;touch-action:none;user-select:none;-webkit-user-select:none}
.gkw{height:100%;display:grid;grid-template:minmax(0,1fr) auto/minmax(0,1fr) minmax(0,1fr);gap:.5em;padding:.5em}
.gk section{min-width:0;min-height:0;border-radius:.8em;display:flex;flex-direction:column;align-items:center;padding:.3em .4em .5em;background:var(--cream);color:var(--ink)}.gk section+section{background:#a4602f;color:#fff}.gk h3{font-size:1.9em;line-height:1.1;white-space:nowrap}.gk h3 b{color:var(--gold)}.gk section>svg{flex:1;min-height:0;width:100%;display:block}
.gkb{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.4em}.gkb button{background:#ffffff1f;color:#fff;border-radius:.7em;padding:.35em .2em .3em;font-weight:700;font-size:.95em;line-height:1.15;display:grid;justify-items:center;align-content:center;gap:.25em;min-height:5.2em;touch-action:none}.gkb svg{width:86%;max-height:2.7em;display:block}.gkb button.on{background:var(--gold);color:var(--ink);transform:scale(.95)}.gkb.no button{opacity:.45}
@container(min-aspect-ratio:1.25){.gkw{grid-template:minmax(0,1fr)/minmax(0,1fr) minmax(0,1fr) minmax(0,1.15fr);gap:1em;padding:1em}.gkb{grid-column:auto;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr);gap:.6em}.gkb button{min-height:0;font-size:1.15em}.gkb svg{max-height:9cqh}.gk h3{font-size:2.3em}}
.gk .dr{animation:gkd .22s cubic-bezier(.3,1.5,.5,1)}@keyframes gkd{from{transform:translateY(-70px);opacity:0}}.gk .ok{animation:gko .4s}@keyframes gko{40%{transform:scale(1.07)}}.gk .bad{animation:sh .3s 2;outline:.3em solid var(--red)}`);
const wave=(y,h,f)=>{let d=`M28 ${y+3}`;for(let i=0;i<8;i++)d+=`q10.25 ${i%2?-6:-2} 20.50 0`;d+=`v4`;for(let i=0;i<8;i++)d+=`q-10.25 ${i%2?h+3:h-3} -20.50 0`;return p(d+'z',f)},
L_={bot:[24,y=>r(36,y,148,24,'#c97f35','rx="10"')+r(38,y,144,9,'#eab066','rx="4.50"')],
patty:[21,y=>r(31,y,158,21,'#4f2a19','rx="10"')+r(35,y+2,150,8,'#7d4a30','rx="4"')+[56,92,128,160].map(x=>r(x,y+12,14,4,'#7d4a30','rx="2"')).join('')],
cheese:[8,y=>p(`M26 ${y}H194V${y+8}H168L150 ${y+22}L134 ${y+8}H92L72 ${y+20}L56 ${y+8}H26Z`,'#ffc931')+r(26,y,168,3,'#ffe28a')],
lettuce:[12,y=>wave(y,10,'#4fae4e')+L(`M34 ${y+5}q18-5 38 0t38 0 38 0 38 0`,'#a6dd7f',3)],
tomato:[13,y=>[34,112].map(x=>r(x,y,74,13,'#d92b2b','rx="6.50"')+r(x+8,y+3,58,4,'#ff8a7a','rx="2"')).join('')],
onion:[10,y=>[32,72,112,152].map(x=>r(x,y,36,10,'#8b4bb0','rx="5"')+r(x+5,y+3,26,4,'#f3e3fb','rx="2"')).join('')],
pickle:[11,y=>[38,76,114,150].map(x=>r(x,y,32,11,'#5f8f2c','rx="5.50"')+[8,15,22].map(k=>c(x+k,y+5.5,1.7,'#d7eda0')).join('')).join('')],
egg:[13,y=>p(`M28 ${y+9}q4-9 24-7 14-6 30-1 16-5 34 0 18-5 34 1 22-3 42 7 0 7-16 7-12 7-26 1-30 6-52 0-26 6-44 0-22 4-26-8z`,'#fff')+p(`M88 ${y+3}q22-19 44 0z`,'#ffb31a')],
sauce:[9,y=>p(`M30 ${y}H190V${y+7}q-6 10-12 0-8-3-16 0-4 16-12 0H104q-6 13-13 0H62q-5 9-11 0H30Z`,'#ff7f96')+r(34,y+1,152,2.5,'#ffc2cd','rx="1"')],
top:[46,y=>p(`M36 ${y+46}Q30 ${y} 110 ${y}T184 ${y+46}Z`,'#d9913f')+p(`M46 ${y+34}Q50 ${y+6} 110 ${y+5} 74 ${y+14} 60 ${y+36}Z`,'#f0bd7c')+[[84,14],[112,10],[140,16],[98,26],[126,27],[156,30],[72,29]].map(([x,k])=>`<ellipse cx="${x}" cy="${y+k}" rx="4" ry="2.60" fill="#fff3dc"/>`).join('')]},
NM={patty:'קציצה',cheese:'גבינה',lettuce:'חסה',tomato:'עגבנייה',onion:'בצל סגול',pickle:'מלפפון חמוץ',egg:'ביצת עין',sauce:'רוטב'},ID=Object.keys(NM),
pile=(l,drop)=>{let y=212;return svg('20 26 180 196',r(14,212,192,9,'#0b252330','rx="4.50"')+l.map((k,i)=>{y-=L_[k][0];const h=L_[k][1](y);return drop&&i===l.length-1?`<g class="dr">${h}</g>`:h}).join(''))},
// אותן הזמנות אצל כולם: 3 שכבות, ואז יותר ויותר
menu=seed=>{const R=rng(seed),a=[];return i=>{while(a.length<=i){const n=[3,4,4,5,5][a.length]||6,o=[];const at=R()<.6?0:1;while(o.length<n){if(o.length===at){o.push('patty');continue}const k=ID[R()*8|0];if(k!=='patty'&&k!==o.at(-1)&&o.filter(x=>x===k).length<2&&(o.length||k!=='sauce'))o.push(k)}a.push(o)}return a[i]}},
game=(el,q,ctx)=>{const M=menu(q.seed||3);let b=0,i=0,n=0,lock=0,dead=0;const T=new Set(),later=(f,t)=>{const z=setTimeout(()=>{T.delete(z);if(!dead)f()},t);T.add(z)};
 el.innerHTML=`<div class="gk"><div class="gkw"><section><h3>ההזמנה</h3><div></div></section><section><h3>אצלך: <b>0</b></h3><div></div></section><div class="gkb">${ID.map(k=>`<button type="button" data-k="${k}" ${ctx?'':'tabindex="-1"'}>${svg((k==='egg'?64:26)+' -7 88 34',L_[k][1](4))}<span>${NM[k]}</span></button>`).join('')}</div></div></div>`;
 const[A,B]=$$('section',el),N=$('h3 b',el),P=$('.gkb',el),set=(s,h)=>s.lastElementChild.outerHTML=h,cl=(e,k,t)=>{e.classList.remove(k);void e.offsetWidth;e.classList.add(k);later(()=>e.classList.remove(k),t)},
 order=()=>{i=0;lock=0;set(A,pile(['bot',...M(b),'top']));set(B,pile(['bot']));cl(A,'ok',400)},
 tap=k=>{if(lock||dead)return;const o=M(b);if(k!==o[i]){lock=1;P.classList.add('no');cl(B,'bad',600);ctx?.vib([50,40,50]);later(()=>{lock=0;P.classList.remove('no')},700);return}
  i++;n++;N.textContent=n;ctx?.vib(12);if(i<o.length)return set(B,pile(['bot',...o.slice(0,i)],1));lock=1;set(B,pile(['bot',...o,'top'],1));cl(B,'ok',400);later(()=>{b++;order()},420)};
 order();const down=e=>{const t=e.target.closest('[data-k]');if(!t)return;e.preventDefault();cl(t,'on',130);tap(t.dataset.k)};
 let auto;if(ctx)P.addEventListener('pointerdown',down);else{const go=()=>{if(!lock){const k=M(b)[i];cl($(`[data-k=${k}]`,P),'on',260);tap(k)}};auto=setInterval(go,850)}
 return{value:()=>n,stop(){dead=1;clearInterval(auto);T.forEach(clearTimeout);el.innerHTML=''}}};
KIND.burger={name:'מרכיבים המבורגר',how:'מסתכלים על התמונה ומניחים את השכבות לפי הסדר, מלמטה למעלה. כל שכבה נכונה היא נקודה',unit:v=>v===1?'שכבה אחת':`${v} שכבות`,sample:{type:'burger',t:40,seed:4,par:34},demo:el=>game(el,{seed:9}).stop,tv:(el,q)=>game(el,{seed:q.seed}).stop,play:game};
})();

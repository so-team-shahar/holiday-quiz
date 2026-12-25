// גרביים, מה משותף, דגלים ומפה
(()=>{
css(`.ge-b{position:absolute;inset:0;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:1em;overflow:hidden;background:#14424a}.ge-b>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.ge-n{position:absolute;top:6px;left:8px;min-width:1.6em;padding:.06em .3em 0;border-radius:.35em;background:var(--gold);color:var(--ink);font-size:42px;line-height:1;text-align:center;z-index:2}.ge-up{animation:ge-up .3s}@keyframes ge-up{40%{transform:scale(1.45)}}
.ge-s{transition:transform .28s,opacity .28s;cursor:pointer}.ge-s.in{animation:ge-in .45s backwards}@keyframes ge-in{from{transform:translate(50%,-20%) rotate(200deg)}}.ge-s .o{stroke:#fff;stroke-width:7;stroke-linejoin:round}.ge-s.on .o{stroke:var(--gold);stroke-width:18}.ge-s.go{pointer-events:none;opacity:0;transition:transform .45s cubic-bezier(.5,-.3,.7,1),opacity .15s .35s}
.ge-sh>:not(.ge-x){animation:ge-sh .35s}@keyframes ge-sh{25%{translate:-9px}50%{translate:8px}75%{translate:-6px}}.ge-x{position:absolute;inset:0;z-index:4;background:#0b252399;display:grid;place-items:center}.ge-x svg{width:min(42%,9em);animation:ge-pop .25s}@keyframes ge-pop{from{transform:scale(.2)}}
.ge-c{position:absolute;border-radius:50%;background:var(--cream);box-shadow:0 0 0 5px #fff,0 9px 0 4px #0b252355;animation:ge-pop .25s}.ge-y{position:absolute;display:grid;place-items:center;transition:scale .15s}.ge-y svg,.ge-y .ic{width:100%;height:100%;display:block}.ge-y.on{scale:1.3;z-index:2;border-radius:50%;background:#ffd76e;box-shadow:0 0 0 7px #ffd76e,0 0 0 11px var(--ink)}
.ge-f{display:inline-block;width:min(7em,100%);aspect-ratio:4/3;border-radius:.35em;border:.22em solid #fff;box-shadow:0 0 0 2px #0b252340,0 .25em 0 2px #0b252340;overflow:hidden;background:#fff;line-height:0;flex:none}.ge-f img{width:100%;height:100%;object-fit:cover;display:block;outline:2px solid #0b252338;outline-offset:-1px}.ge-F{width:min(17em,72vw);border-width:.4em;border-radius:.6em}.tv .op .ge-f{width:min(7.5em,30vh)}.tv .ge-F{width:min(54vh,40vw)}
.ge-m{background:#3f93b8}.ge-m path{fill:#fbe9c6;stroke:#b98d55;stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round}.ge-m .hv{fill:#f7a08f}.ge-m .gd{fill:var(--gold);stroke:var(--ink);stroke-width:2;animation:ge-gl .6s 4 alternate}@keyframes ge-gl{to{fill:#fff3a8}}
.ge-w{bottom:74px}.ge-ok{position:absolute;inset:auto 0 4px;height:62px;font-size:1.35em;padding:0}.ge-ok:disabled{opacity:1;background:var(--ink);color:#fff;box-shadow:none}.ge-pn{position:absolute;width:44px;height:58px;margin:-57px 0 0 -22px;pointer-events:none;z-index:2;filter:drop-shadow(0 3px 0 #0b252366)}.ge-pn svg{display:block;animation:ge-dr .3s}@keyframes ge-dr{from{transform:translateY(-90px);opacity:0}}
.ge-t{position:absolute;display:flex;align-items:center;gap:.3em;padding:.12em .6em;border-radius:2em;background:var(--cream);color:var(--ink);font-weight:700;font-size:1.25em;white-space:nowrap;direction:rtl;z-index:2;box-shadow:0 0 0 2px var(--ink)}.ge-t b{max-width:8em;overflow:hidden;text-overflow:ellipsis}.ge-t.ok{background:var(--gold)}.ge-r .ge-t,.ge-r .ge-l>*{animation:ge-dr .45s backwards;animation-delay:calc(var(--i)*110ms + .7s)}.ge-r .ge-l line{animation-name:ge-fa}@keyframes ge-fa{from{opacity:0}}.ge-t.nm{font:700 2.9em/1 Karantina,Rubik,sans-serif;background:var(--ink);color:var(--gold);padding:.1em .5em;animation-delay:.2s}
.ge-st{position:absolute;left:50%;top:50%;direction:ltr;font-size:20px}.ge-st .ge-b{border-radius:24px}.ge-h{position:absolute;left:-28px;top:-2px;width:84px;z-index:9;pointer-events:none}.ge-h svg{display:block;transform-origin:33% 2%;transition:transform .12s;filter:drop-shadow(0 5px 0 #0b252355)}.ge-h.dn svg{transform:scale(.82)}.ge-h.dn::before{content:"";position:absolute;left:-2px;top:-28px;width:60px;height:60px;border-radius:50%;border:6px solid var(--gold);animation:ge-pop .2s}
.ge-q{position:absolute;inset:0 0 auto;text-align:center;font-weight:700;font-size:30px;color:#fff;direction:rtl}.ge-o{position:absolute;border-radius:16px;display:grid;place-items:center;font-weight:700;font-size:25px;color:var(--ink);transition:transform .2s}.ge-o.on{outline:6px solid #fff;transform:scale(1.06)}.ge-o svg{position:absolute;right:-14px;top:-16px;width:46px;animation:ge-pop .25s}`);
const tick=(s=1)=>svg('0 0 40 40',c(20,20,19*s,'#1f8f5f','stroke="#fff" stroke-width="3"')+L('M11 21l7 7 12-14','#fff',5)),
 box=(e,x='')=>{e.innerHTML=`<div class="ge-b ${x}"></div>`;return e.firstChild},
 tm=()=>{const s=new Set;return{to(f,ms){const t=setTimeout(()=>{s.delete(t);f()},ms);s.add(t)},off(){s.forEach(clearTimeout)}}},
 mix=(a,R)=>{for(let i=a.length;i>1;){const j=R()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},
 pt=(b,e)=>{const q=b.getBoundingClientRect();return[e.clientX-q.left,e.clientY-q.top]},
 up=(b,n)=>{const e=$('.ge-n',b);e.textContent=n;e.classList.remove('ge-up');e.offsetWidth;e.classList.add('ge-up')},
 // טעות: רעידה וקיפאון של שנייה
 bad=(b,T,ctx)=>{ctx.vib(90);b.classList.add('ge-sh');const x=document.createElement('div');x.className='ge-x';x.innerHTML=svg('0 0 100 100',L('M22 22L78 78M78 22L22 78','#fff',26)+L('M22 22L78 78M78 22L22 78',C.red,16));b.append(x);T.to(()=>{x.remove();b.classList.remove('ge-sh')},1000)};
// במה להדגמות: יד מצוירת שזזה ומקישה, בלולאה
const demo=(el,wide,tall,go)=>{const w=el.clientWidth,h=el.clientHeight,[W,H]=w>h*1.15?wide:tall,T=tm();let on=1;
 el.innerHTML=`<div class="ge-st" style="width:${W}px;height:${H}px;transform:translate(-50%,-50%) scale(${Math.min(w/W,h/H)*.97})"><div></div><div class="ge-h">${svg('-30 -3 70 98',r(-9,74,30,19,C.red,`rx="5" stroke="${C.ink}" stroke-width="3"`)+p('M-8 8a8 8 0 0116 0V32q5-5 10 0 6-3 10 2 7-1 7 7V56Q33 76 18 76H2Q-8 76-13 66L-25 46Q-28 38-21 37-15 36-8 46Z','#fff',`stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"`))}</div></div>`;
 const s=el.firstChild.firstChild,d=s.nextSibling,A={s,W,H,w:ms=>new Promise(f=>T.to(f,ms)),mv(x,y,ms=520){d.style.transition=`transform ${ms}ms ease-in-out`;d.style.transform=`translate(${x}px,${y}px)`;return A.w(ms+60)},async tap(){d.classList.add('dn');await A.w(170);d.classList.remove('dn')}};
 d.style.transform=`translate(${W*.6}px,${H*.8}px)`;(async()=>{while(on)await go(A)})();return()=>{on=0;T.off();el.innerHTML=''}};

// גרביים: [בסיס, דוגמה, כמות, צבע הדוגמה, עקב, אצבעות, גומי]
const BC=['#d8333f','#f2b134','#2f9e6e','#f59aa8','#3a8fd0','#7d4fb0','#9a5a2c','#22405c'],DC=['#d8333f','#f2b134','#fff3dc','#0b2523','#3a8fd0'],SK='M-24-46H16V2Q17 13 28 15L36 16Q50 20 50 34T34 48H0Q-24 48-24 24Z',LO=[1,2,1,1,1],NN=[4,4,3,3,3],
 defs=`<defs><clipPath id="ge-k"><path d="${SK}"/></clipPath></defs>`,
 sock=([b,t,n,k,h,e,u])=>{const f=DC[k],y=[...Array(n).keys()];return`<g transform="translate(-12 0)"><path class="o" d="${SK}" fill="${BC[b]}"/><g clip-path="url(#ge-k)">${p(SK,BC[b])+y.map(i=>t===0?r(-30,-25+i*13,60,7,f):t===1?c(...[[-13,-20],[6,-10],[-13,2],[6,12],[22,31]][i],6,f):t===2?L(`M-31 ${-22+i*16}l9 9 9-9 9 9 9-9 9 9 9-9`,f,5.5):t===3?star(-4,-18+i*20,10,f):r(-7.5+(i-(n-1)/2)*13,-40,7,99,f)).join('')+c(-22,46,22,DC[h])+c(52,36,20,DC[e])+r(-30,-50,60,17,DC[u])}</g></g>`},
 sg=(d,x,y,a,k,q='')=>`<g class="ge-s ${q}" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a|0}deg) scale(${k.toFixed(3)})">${sock(d)}</g>`,
 // גל חדש של זוגות. lv=0 שונים לגמרי, אחר כך משפחות שנבדלות בפרט אחד
 waves=seed=>{const R=rng(seed),I=n=>R()*n|0,used=new Set,col=b=>{let k;do k=I(5);while(DC[k]===BC[b]);return k},
  fresh=()=>{const b=I(8),t=I(5);return[b,t,LO[t]+I(NN[t]),col(b),col(b),col(b),col(b)]},
  tw=d=>{const e=[...d],i=2+I(5);e[i]=i>2?col(e[0]):LO[e[1]]+I(NN[e[1]]);return e};
  return(lv,cnt)=>{const o=[],F=lv<1?1:lv<3?lv+1:4;while(o.length<cnt){const j=o.length%F;let d=j?tw(o[o.length-j]):fresh();if(j&&lv<2)d=tw(d);if(used.has(d+'')||!lv&&o.some(x=>x[0]===d[0]&&(o.length<8||x[1]===d[1])))continue;used.add(d+'');o.push(d)}
   return mix([...o,...o],R).map(d=>({d,a:(R()*2-1)*(lv?180:100)}))}},
 cells=seed=>{const R=rng(seed+99);return mix([...Array(20).keys()],R).map(i=>[60+i%4*80+(R()-.5)*12+((i/4|0)%2?5:-5),52+(i/4|0)*81+(R()-.5)*14])};
KIND.socks={name:'ערימת הגרביים',how:'הקישו על 2 גרביים זהים לגמרי. טעות עוצרת אתכם לשנייה',unit:v=>v===1?'זוג 1':`${v} זוגות`,sample:{type:'socks',q:'מצאו זוגות זהים',t:45,seed:7,par:12},waves,sock,
 demo:el=>demo(el,[760,420],[330,400],async({s,W,H,w,mv,tap})=>{const z=W>400,A=[0,0,2,2,3,3,1],B=[4,3,2,1,0,0,2],D=[0,0,2,2,3,1,1],P=(z?[[110,150,-20],[520,280,30],[270,290,15],[640,130,-35],[390,130,10],[240,110,60]]:[[65,120,-20],[250,300,30],[75,290,15],[265,120,-35],[160,205,10],[165,330,60]]);
  s.innerHTML=`<div class="ge-b"><div class="ge-n d">0</div><svg viewBox="0 0 ${W} ${H}">${defs+[A,A,B,B,D,D].map((d,i)=>sg(d,...P[i],z?1.35:1)).join('')}</svg></div>`;const g=$$('.ge-s',s),fly=(a,b,n)=>{[a,b].forEach((e,i)=>{e.classList.remove('on');e.classList.add('go');e.style.transform=`translate(${50+i*24}px,34px) scale(.4)`});up(s,n)};
  await w(450);for(const i of[0,2])for(const j of[0,1]){await mv(P[i+j][0],P[i+j][1]);await tap();g[i+j].classList.add('on');if(j){await w(260);fly(g[i],g[i+1],i/2+1)}}await w(1000)}),
 play(el,q,ctx){const b=box(el),w=el.clientWidth,h=el.clientHeight,sy=(h-50)/430,k=Math.min(w/360,sy)*.98,ce=cells(q.seed),nx=waves(q.seed),T=tm();let n=0,lv=0,sel=null,fz=0,rf=0,S=[];
  b.innerHTML=`<div class="ge-n d">0</div><svg viewBox="0 0 ${w} ${h}">${defs}</svg>`;const V=$('svg',b),G=document.createElementNS(V.namespaceURI,'g');V.append(G);
  const add=()=>{rf=0;const fr=ce.filter(z=>!S.some(o=>o.z===z));G.insertAdjacentHTML('beforeend',nx(lv,lv?7:10).map((o,i)=>{const z=fr[i];S.push({...o,z,x:z[0]*w/360,y:50+z[1]*sy});const l=S.at(-1);return sg(l.d,l.x,l.y,l.a,k,'in')}).join(''));lv++;const e=G.querySelectorAll('.ge-s:not(.go)'),m=S.filter(o=>!o.g);m.forEach((o,i)=>{o.g=e[e.length-m.length+i];o.g.style.animationDelay=i*14+'ms'})};
  add();b.onpointerdown=e=>{e.preventDefault();const t=performance.now();if(t<fz)return;const[x,y]=pt(b,e),g=e.target.closest?.('.ge-s');let o=S.find(o=>o.g===g);if(!o){o=S.reduce((a,z)=>!a||Math.hypot(z.x-x,z.y-y)<Math.hypot(a.x-x,a.y-y)?z:a,null);if(!o||Math.hypot(o.x-x,o.y-y)>46*k)return}
   if(!sel){sel=o;o.g.classList.remove('in');o.g.classList.add('on');G.append(o.g);return}const a=sel;sel=null;a.g.classList.remove('on');if(a===o)return;
   if(a.d+''!==o.d+''){fz=t+1000;return bad(b,T,ctx)}
   ctx.vib(20);up(b,++n);S=S.filter(z=>z!==a&&z!==o);[a,o].forEach((z,i)=>{z.g.classList.remove('in');z.g.classList.add('go');G.append(z.g);z.g.style.transform=`translate(${34+i*22}px,30px) rotate(0deg) scale(${k*.45})`;T.to(()=>z.g.remove(),520)});if(S.length<7&&!rf){rf=1;T.to(add,260)}};
  return{value:()=>n,stop(){T.off();b.onpointerdown=null}}}};

// מה משותף: בכל שני קלפים סמל אחד בדיוק שחוזר
const SY=[...'🎁🎄🔔⭐⛄❄🦌🧦🕎🍩🪙🍕🍉🍌🍓🥑🍦🥕🍇🍄🐸🦊🐼🦉🐙🦋🦩🐳🐝🚀','~'],DR=svg('0 0 100 100',r(44,2,12,30,C.brown,'rx="5"')+p('M20 28H80V62L50 97 20 62Z',C.blue)+r(20,28,60,10,C.gold)+L('M50 45H58V74H40',C.cream,7)),
 icon=s=>s==='~'?DR:E(s),
 pairs=seed=>{const R=rng(seed);let i=0,last;return()=>{const m=i<2?4:i<5?5:i<9?6:7,o=i<4?.12:1;i++;let s;do s=mix([...SY],R);while(s[0]===last);last=s[0];const z=[72,54,52,50][m-4],
  lay=a=>{const t=R()*6.3,g=m>4?m-1:4,Q=[56,62,64,65][m-4];return mix(a,R).map((e,j)=>{const u=m>4&&!j,A=t+j*6.2832/g;return{s:e,x:u?0:Math.cos(A)*Q,y:u?0:Math.sin(A)*Q,d:z*(1+(R()-.5)*(i<4?.15:.38)),a:(R()*2-1)*180*o}})};
  return{s:s[0],c:[lay(s.slice(0,m)),lay([s[0],...s.slice(m,2*m-1)])]}}},
 card=(a,x,y,D)=>{const k=D/200;return`<div class="ge-c" style="width:${D}px;height:${D}px;left:${x}px;top:${y}px">${a.map(o=>`<div class="ge-y" style="width:${o.d*k}px;height:${o.d*k}px;left:${D/2+(o.x-o.d/2)*k}px;top:${D/2+(o.y-o.d/2)*k}px;rotate:${o.a|0}deg">${icon(o.s)}</div>`).join('')}</div>`};
KIND.dobble={name:'מה משותף',how:'סמל אחד מופיע בשני הקלפים. הקישו עליו מהר',unit:v=>v===1?'התאמה 1':`${v} התאמות`,sample:{type:'dobble',q:'מה משותף לשני הקלפים?',t:40,seed:7,par:14},pairs,
 demo(el){let nx=pairs(5),n=0;return demo(el,[760,420],[330,440],async({s,W,H,w,mv,tap})=>{if(n>3){n=0;nx=pairs(5)}const z=W>400,D=z?330:213,P=z?[[40,45],[390,45]]:[[110,7],[7,220]],q=nx();s.innerHTML=`<div class="ge-b"><div class="ge-n d">${n}</div>${q.c.map((a,i)=>card(a,...P[i],D)).join('')}</div>`;
  const j=n%2,o=q.c[j].find(o=>o.s===q.s);await w(750);await mv(P[j][0]+D/2+o.x*D/200,P[j][1]+D/2+o.y*D/200,650);await tap();q.c.forEach((a,i)=>$$('.ge-c',s)[i].children[a.findIndex(o=>o.s===q.s)].classList.add('on'));up(s,++n);await w(1000)})},
 play(el,q,ctx){const b=box(el),w=el.clientWidth-14,h=el.clientHeight-20,nx=pairs(q.seed),T=tm();let D=Math.min(w,h),n=0,no=0,Q;while(Math.hypot(w-D,h-D)<D+12)D--;const P=[[w-D+7,7],[7,h-D+7]];
  b.innerHTML='<div class="ge-n d">0</div><div></div>';const B=b.lastChild,nw=()=>{Q=nx();no=0;B.innerHTML=Q.c.map((a,i)=>card(a,...P[i],D)).join('')};nw();
  b.onpointerdown=e=>{e.preventDefault();const t=performance.now();if(t<no)return;const[x,y]=pt(b,e),k=D/200;let m=null,md=1e9;Q.c.forEach((a,i)=>a.forEach(o=>{const d=Math.hypot(x-P[i][0]-D/2-o.x*k,y-P[i][1]-D/2-o.y*k)/k-o.d/2;if(d<md){md=d;m=o}}));if(md>12)return;
   if(m.s!==Q.s){no=t+1000;return bad(b,T,ctx)}no=1e15;ctx.vib(20);up(b,++n);Q.c.forEach((a,i)=>B.children[i].children[a.findIndex(o=>o.s===Q.s)].classList.add('on'));T.to(nw,330)};
  return{value:()=>n,stop(){T.off();b.onpointerdown=null}}}};

// דגלים. flagArt(קוד, גדול) משמש גם כציור וגם בתוך כפתור
window.flagArt=(k,big)=>`<span class="ge-f${big?' ge-F':''}"><img src="/fl/${k}.svg" alt=""></span>`;
KIND.flag={name:'דגלים',how:'זהו את הדגל ובחרו את התשובה הנכונה',sample:{type:'choice',q:'של איזו מדינה הדגל?',t:15,art:{k:'flag',c:'br'},opts:['פורטוגל','ברזיל','מקסיקו','ארגנטינה'],ans:1},
 demo:el=>demo(el,[760,420],[330,420],async({s,W,w,mv,tap})=>{const z=W>400,O=['יוון','ארגנטינה','ישראל','פינלנד'],P=z?[[400,120],[580,120],[400,230],[580,230]]:[[5,235],[170,235],[5,325],[170,325]],o=z?170:155;
  s.innerHTML=`<div style="position:absolute;left:${z?20:45}px;top:${z?90:15}px;font-size:${z?20:14}px"><span class="ge-f" style="width:${z?330:240}px;border-width:9px">${flagArt('il').match(/<img[^>]*>/)[0]}</span></div>`+O.map((t,i)=>`<div class="ge-o" style="left:${P[i][0]}px;top:${P[i][1]}px;width:${o}px;height:${z?90:74}px;background:${[C.pink,C.gold,C.mint,'#a9cfe0'][i]}">${t}</div>`).join('');
  await w(900);await mv(P[2][0]+o*.5,P[2][1]+48,800);await tap();const e=$$('.ge-o',s)[2];e.classList.add('on');e.insertAdjacentHTML('beforeend',tick());await w(1500);await mv(W*.62,z?370:215,500)})};

// מפה: map.json נטען פעם אחת, קואורדינטות בעשיריות של לוח 2000x1000
let M;const geo=()=>M||(M=fetch('/map.json').then(r=>r.json()).catch(e=>{M=0;throw e})),
 pin=svg('0 0 44 58',p('M22 57Q4 33 4 21a18 18 0 0136 0Q40 33 22 57Z',C.red,'stroke="#fff" stroke-width="3"')+c(22,21,7,'#fff')),
 map=(b,v,f)=>{let on=1,t;const go=()=>geo().then(m=>{if(!on)return;b.insertAdjacentHTML('afterbegin',svg(v.map(x=>x*10).join(' '),Object.keys(m).map(k=>`<path data-c="${k}" d="${m[k]}"/>`).join(''),'ge-m'));f?.(b.firstChild)},()=>{t=setTimeout(go,700)});go();return()=>{on=0;clearTimeout(t)}},
 // בין יחידות מפה לפיקסלים בתוך הלוח
 fit=(v,w,h)=>{const k=Math.min(w/v[2],h/v[3]),x=(w-v[2]*k)/2-v[0]*k,y=(h-v[3]*k)/2-v[1]*k;return{k,x,y,px:(a,b)=>[a*k+x,b*k+y]}},PV=[1480,440,520,510];
KIND.map={name:'איפה בעולם',how:'הקישו על המקום במפה, ואז על הכפתור ״זה כאן״',sample:{type:'map',q:'איפה נמצאת פורטוגל?',t:20,view:[868,150,310,310],ans:{iso:'pt',n:'פורטוגל',x:888,y:411,r:17}},
 demo(el){let e;const z=demo(el,[760,440],[330,420],async({s,W,H,w,mv,tap})=>{const h=H-46-70;s.innerHTML=`<div class="ge-q">איפה אוסטרליה?</div><div class="ge-b" style="inset:46px 0 70px"></div><div class="ge-o" style="left:${W/2-130}px;top:${H-60}px;width:260px;height:58px;background:var(--gold);font-size:28px">זה כאן</div>`;const b=$('.ge-b',s),f=fit(PV,W,h),[x,y]=f.px(1690,800);e?.();e=map(b,PV);
   await w(700);await mv(x,y,750);await tap();b.insertAdjacentHTML('beforeend',`<div class="ge-pn" style="left:${x}px;top:${y}px">${pin}</div>`);$('[data-c=au]',b)?.classList.add('hv');await w(500);await mv(W/2+20,H-28,600);await tap();$('.ge-o',s).classList.add('on');$('[data-c=au]',b)?.classList.replace('hv','gd');$('.ge-o',s).insertAdjacentHTML('beforeend',tick());await w(1500)});return()=>{e?.();z()}},
 tv:(el,q)=>map(box(el),q.view),
 play(el,q,ctx){el.innerHTML='<div class="ge-b ge-w"></div><button class="btn g w ge-ok" disabled>הקישו על המפה</button>';const b=el.firstChild,k=el.lastChild,f=fit(q.view,b.clientWidth,b.clientHeight),off=map(b,q.view);let v=null,dn=0,P,hv;
  const put=e=>{let[x,y]=pt(b,e);x=Math.max(0,Math.min(b.clientWidth,x));y=Math.max(0,Math.min(b.clientHeight,y));v={x:Math.round((x-f.x)/f.k),y:Math.round((y-f.y)/f.k)};if(!P){P=document.createElement('div');P.className='ge-pn';P.innerHTML=pin;b.append(P);k.disabled=false;k.textContent='זה כאן'}P.style.left=x+'px';P.style.top=y+'px';hv?.classList.remove('hv');hv=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.ge-m path');hv?.classList.add('hv')};
  b.onpointerdown=e=>{e.preventDefault();dn=1;b.setPointerCapture(e.pointerId);put(e)};b.onpointermove=e=>dn&&put(e);b.onpointerup=b.onpointercancel=()=>{dn=0};k.onclick=()=>v&&ctx.end(v);
  return{value:()=>v,stop(){off();b.onpointerdown=b.onpointermove=k.onclick=null}}},
 // חשיפה: המדינה בזהב וכל הסיכות עם שמות, בלי חפיפות
 rev(el,q,res,pl){const b=box(el,'ge-r'),w=b.clientWidth,h=b.clientHeight,f=fit(q.view,w,h),a=q.ans,[X,Y]=f.px(a.x,a.y),R=Math.max(26,a.r*f.k*.8);
  const I=(res?.pins||[]).filter(z=>pl[z.id]).map((z,i)=>{const[x,y]=f.px(z.x,z.y);return{z,i,X:Math.max(9,Math.min(w-9,x)),Y:Math.max(9,Math.min(h-9,y))}});
  b.insertAdjacentHTML('beforeend',`<svg class="ge-l"></svg><div class="ge-t nm">${esc(a.n||'')}</div>`+I.map(o=>`<div class="ge-t ${o.z.ok?'ok':''}" style="--i:${o.i}">${av(pl[o.z.id].emoji)}<b>${esc(pl[o.z.id].nick)}</b></div>`).join(''));
  const e=$$('.ge-t',b),O=[{x:X,y:Y,w:R*2,h:R*2},...I.map(o=>({x:o.X,y:o.Y,w:20,h:20}))],N={X,Y},
   // המקום הפנוי הקרוב ביותר לנקודה
   put=(o,i,d)=>{o.w=e[i].offsetWidth;o.h=e[i].offsetHeight;const t=i?Math.atan2(o.Y-Y,o.X-X):0;o.x=o.X;o.y=o.Y;for(;d<w;d+=9)for(let j=0;j<24;j++){const A=t+(j%2?1:-1)*Math.ceil(j/2)*.2618,x=o.X+Math.cos(A)*(d+o.w/2-o.h/2),y=o.Y+Math.sin(A)*d;if(x<o.w/2+5||x>w-o.w/2-5||y<o.h/2+5||y>h-o.h/2-5||O.some(u=>Math.abs(x-u.x)<(o.w+u.w)/2+4&&Math.abs(y-u.y)<(o.h+u.h)/2+4))continue;o.x=x;o.y=y;O.push(o);return}};
  put(N,0,R+20);[...I].sort((p,q)=>Math.hypot(p.X-X,p.Y-Y)-Math.hypot(q.X-X,q.Y-Y)).forEach(o=>put(o,o.i+1,34));
  [N,...I].forEach((o,i)=>{e[i].style.left=o.x-o.w/2+'px';e[i].style.top=o.y-o.h/2+'px'});
  $('.ge-l',b).innerHTML=I.map(o=>`<line style="--i:${o.i}" x1="${o.X}" y1="${o.Y}" x2="${o.x}" y2="${o.y}" stroke="${C.ink}" stroke-width="3"/>`).join('')+I.map(o=>`<circle style="--i:${o.i}" cx="${o.X}" cy="${o.Y}" r="7" fill="${o.z.ok?C.gold:C.red}" stroke="#fff" stroke-width="3"/>`).join('');
  return map(b,q.view,s=>{const g=$(`[data-c="${a.iso}"]`,s);if(g){g.classList.add('gd');g.parentNode.append(g)}})}};
})();

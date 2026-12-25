// מוזיקה: זיהוי מנגינה, זיהוי כלי נגינה, שחזור קצב
(()=>{
// מנגינות נחלת הכלל: [אלפיות שנייה ליחידה, 'midi/אורך']. - חצי, 0 הפסקה, + יחד, ~ גלישה
const T={
jingle:[270,'76 76 76/2 76 76 76/2 76 79 72/1.5 74- 76/4 77 77 77/1.5 77- 77 76 76 76- 76- 79 79 77 74 72/4'],
silent:[300,'67/1.5 69- 67 64/3 67/1.5 69- 67 64/3 74/2 74 71/3 72/2 72 67/3'],
wewish:[300,'67 72 72- 74- 72- 71- 69 69 69 74 74- 76- 74- 72- 71 67 67 76 76- 77- 76- 74- 72 69 67- 67- 69 74 71 72/2'],
tannen:[450,'60 65/.75 65/.25 65 67 69/.75 69/.25 69/1.5 69- 67- 69- 70 64 67 65/2'],
sugar:[180,'79 76 79/2 78/2 75/2 76/2 74 74 74/2 73 73 73/2 72 72 72/2 71 76 72 76 71/2'],
maoz:[430,'65 60 65 70 69 67 65/2 72 74 67 70 69 67 65/2'],
sevivon:[240,'64 64 66/2 67 67 66/2 71 71 69- 67- 66- 64- 67 67 66/2 64 64 66/2 67 67 69/2 71 71 71 59 64 64 64/2'],
dayenu:[230,'64/2 64/2 67 65/3 65/2 65/2 69 67/3 67/2 67/2 72 71/3 71 67 69 71 72/4'],
hava:[200,'64/2 64/3 68 65 64 68/2 68/3 71 69 68 69/2 69/3 72 71 69 68/2 65- 64- 65 64/4'],
hatikva:[260,'62 64 65 67 69/2 69/2 70 69 70 74 69/4 67/2 67 64 65/2 65/2 64 62 64 65 62/4'],
birthday:[360,'67/.75 67/.25 69 67 72 71/2 67/.75 67/.25 69 67 74 72/2 67/.75 67/.25 79 76 72 71 69 77/.75 77/.25 76 72 74 72/2'],
twinkle:[400,'72 72 79 79 81 81 79/2 77 77 76 76 74 74 72/2'],
frere:[330,'72 74 76 72 72 74 76 72 76 77 79/2 76 77 79/2 79- 81- 79- 77- 76 72 72 67 72/2'],
cuca:[180,'60 60 60 65/2 69 60 60 60 65/2 69/4 65 65 64 64 62 62 60/3'],
elise:[150,'76 75 76 75 76 71 74 72 69/3 60 64 69 71/3 64 68 71 72/3 64 76 75 76 75 76 71 74 72 69/3 60 64 69 71/3 64 72 71 69/3'],
beet5:[180,'67 67 67 63/5 65 65 65 62/6 67 67 67 63 68 68 68 67 75 75 75 72/4'],
ode:[270,'76 76 77 79 79 77 76 74 72 72 74 76 76/1.5 74- 74/2 76 76 77 79 79 77 76 74 72 72 74 76 74/1.5 72- 72/2'],
eine:[200,'67/2 0 62 67/2 0 62 67 62 67 71 74/2 0/2 72/2 0 69 72/2 0 69 72 69 66 69 62/2'],
turca:[120,'71 69 68 69 72/4 74 72 71 72 76/4 77 76 75 76 83 81 80 81 83 81 80 81 84/4 81/2 84/2 83/2 81/2 79/2 81/2 83/2 81/2 79/2 81/2 83/2 81/2 79/2 78/2 76/4'],
tell:[205,'71- 71- 71 71- 71- 71 71- 71- 76 78 80 71- 71- 71 71- 71- 71 71- 71- 76 78 80 76- 80- 83/2.5 81- 80- 78- 76 80 76/2'],
cancan:[150,'74/4 76 79 78 76 81/2 81/2 81 83 78 79 76/2 76/2 76 79 78 76 74 86 85 83 81 79 78 76 74/4'],
swan:[270,'76/4 69 71 72 74 76/3 72 76/3 72 76/3 69 72 69 65 72 69/6'],
king:[195,'59 61 62 64 66 62 66/2 65 61 65/2 64 60 64/2 59 61 62 64 66 62 66 71 69 66 62 66 69/4'],
carmen:[260,'74 73 72/1.5 72- 71 70 69/1.5 69- 68 67 65 64- 65- 67 65 64/2 74 73 72/1.5 72- 71 70 69/1.5 69- 67 65 64 62- 64- 65 64 62/2'],
toreador:[430,'72 74/.75 72/.25 69 69 69/.75 67/.25 69/.75 70/.25 69/2 70 67/.75 72/.25 69/2 65 62/.75 67/.25 60/2']},
// כלים: [דוגמיות, צלצול מינימלי בשניות, יחידה, משפט אופייני]
I={
violin:[[76,81],0,215,'76 80 80 80 78- 76- 83/3 83- 81- 80 80 80 78- 76- 83/3 83- 81- 80/3'],
cello:[[45,50,59],0,175,'43 50 59 57 59 50 59 50 43 50 59 57 59 50 59 50 43 52 60 59 60 52 60 52 43/6'],
flute:[[76,81,84],0,250,'83 80 78 76 78 80 83 80 78 76 78- 80- 78- 80- 83 80 83 85 80 85 83 80 78 76/3'],
clarinet:[[62,65,70],0,200,'62 63 66/2~ 66 67 69/2~ 69 70 72 70 69 67 66/2 67 66 63 62/4'],
saxophone:[[59,64,70],0,440,'60/.67 63/.33 65/.67 66/.33 67 70/.67~ 67/.33 65/.67 63/.33 60 58/.67 60/.33 63~ 60/2'],
trumpet:[[67,74,77],0,220,'67 72- 76- 79 79- 79- 76 76- 76- 72 76- 72- 67/2 67 72- 76- 79 79- 79- 76 76- 76- 67 67- 67- 72/3'],
trombone:[[46,53,60],0,330,'46 50 53/1.5~ 50- 53 58/2.5~ 0- 53 52 51 50/4~'],
tuba:[[41,46,50],0,230,'46 0 41 0 46 0 41 0 46 46 50 48 46 41 43 45 46/3'],
harp:[[55,62,69,76],1.4,120,'55 60 64 67 72 76 79 76 72 67 64 60 57 60 65 69 72 77 72 69 65 60 60- 62- 64- 65- 67- 69- 71- 72- 74- 76- 77- 79/10'],
guitar:[[40,57,66,71],1,165,'40+71 59 55 71 59 55 71 59 55 40+71 59 55 69 59 55 67 59 55 40+67 59 55 66 59 55 64 59 55 40+64/8'],
contrabass:[[38,42,45],0,430,'38 40 41 38 38 40 41 38 41 43 45/2 41 43 45/2 45- 46- 45- 43- 41 38 45- 46- 45- 43- 41 38/2'],
horn:[[50,53,57,60],0,340,'60/2.5 58- 56/2 51/4 0- 60/2.5 58- 56/2 51/2 53- 55- 56 58 60 63/2 60 58/2 56/4'],
piano:[[61,67,73,79,85],.45,190,'60+72 67 64 67 60+76 67 64+79 67 62+71 67 65 67+72- 74- 60+72 67 64 67 60+81 69 65 69 60+79 67 64+84 67 59+79 67 62+77 67+76- 77- 60+76 67 64 67 60+76/4'],
organ:[[63,69,75,81],0,110,'69+81 67+79 69+81/14 0/3 67+79 65+77 64+76 62+74 61+73/6 62+74/14'],
xylophone:[[79,84,91],.5,125,'79 84 88 84 79 84 88 84 81 84 88 84 91/2 88/2 86 88 86 84 81 84 79/2 84 86 88 91 88/2 91/2 84/4'],
bassoon:[[48,55,57],0,190,'47 49 50 52 54 50 54/2 53 49 53/2 52 48 52/2 47 49 50 52 54 50 54 59 57 54 50 54 57/4']};
// שורת תווים למערך {m,t,d,g} ולאורך כולל. n מגביל את מספר הצלילים
const parse=(u,s,n)=>{let t=0,k=0,N=[];for(const w of s.split(' ')){if(n&&k>=n)break;const[,a,h,x=1,g]=/^([\d+]+)(?:(-)|\/([\d.]+))?(~?)$/.exec(w),d=h?.5:x;if(+a!==0){k++;for(const m of a.split('+'))N.push({m:+m,t,d:d*u/1e3,g})}t+=d*u/1e3}return{N,L:t}},
inf=(q,full)=>{const i=q.k==='instr',a=I[i?q.id:'piano'],[u,s]=i?a.slice(2):T[q.id];return{id:i?q.id:'piano',a,i,...parse(u,s,full?0:q.n)}};
const W={},D={};let G=null,tok=0,A=0,Z=0;
// טעינה: מוצאים את רגע הנגיעה ומאזנים עוצמה
const get=f=>W[f]||=fetch('/ins/'+f+'.mp3').then(r=>r.arrayBuffer()).then(b=>new OfflineAudioContext(1,1,44100).decodeAudioData(b)).then(b=>{const d=b.getChannelData(0);let p=0,i=0,e=0;for(const x of d)p=Math.max(p,Math.abs(x));while(Math.abs(d[i])<p*.22)i++;for(let j=i;j<i+22050;j++)e+=d[j]**2;D[f]={b,o:Math.max(0,i/44100-.012),v:Math.min(.13/Math.sqrt(e/22050),.5/p)};return 1}).catch(()=>{delete W[f]}),
load=q=>{const x=inf(q);return Promise.all(x.a[0].map(m=>get(x.id+'-'+m))).then(l=>l.every(Boolean))};
function go(x){const c=Snd.ctx,g=G=c.createGain(),b=c.currentTime+.06,hold=x.a[1]*(x.i?1:0),struck=x.a[1]>0;g.S=[];g.gain.value=hold?.55:struck?.88:.9;g.connect(Snd.bus);A=Date.now();Z=A+x.L*1e3;
 for(const n of x.N){const m=x.a[0].reduce((p,s)=>Math.abs(s-n.m)<Math.abs(p-n.m)?s:p),z=D[x.id+'-'+m],t=b+n.t;if(!z||Math.abs(m-n.m)>3){Snd.tone(Snd.hz(n.m),n.t+.06,Math.max(.35,n.d*1.2),.2,'triangle',g);continue}
  const s=c.createBufferSource(),e=c.createGain(),r=2**((n.m-m)/12),R=struck?.22:.08,h=t+Math.min(Math.max(n.d*(struck?1:.95),hold),(z.b.duration-z.o)/r-R-.05);s.buffer=z.b;
  if(n.g){s.playbackRate.setValueAtTime(r*.84,t);s.playbackRate.exponentialRampToValueAtTime(r,t+Math.min(.24,n.d*.5))}else s.playbackRate.value=r;
  e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(z.v,t+.012);e.gain.setValueAtTime(z.v,h);e.gain.linearRampToValueAtTime(0,h+R);s.connect(e).connect(g);s.start(t,z.o);s.stop(h+R+.02);g.S.push(s)}}
const Mus=window.Mus={preload:load,get on(){const n=Date.now();return n>=A&&n<Z},
 play(q,o={}){Mus.stop();
 // הקלטה שהמארח טען מחליפה את הדוגמיות
 const rec=q.k==='instr'&&Snd.clip?.({contrabass:'bass'}[q.id]||q.id);if(rec&&Snd.ready()){const c=Snd.ctx,g=G=c.createGain(),s=c.createBufferSource(),d=Math.min(rec.duration,12),t=c.currentTime+.05;s.buffer=rec;g.gain.setValueAtTime(.7,t);g.gain.setValueAtTime(.7,t+Math.max(.1,d-.5));g.gain.linearRampToValueAtTime(0,t+d);s.connect(g).connect(Snd.bus);s.start(t);s.stop(t+d+.05);g.S=[s];A=Date.now();Z=A+d*1e3;return Math.round(d*1e3)}
 const x=inf(q,o.full),k=++tok;if(Snd.ready())Promise.race([load(q),new Promise(r=>setTimeout(r,1500))]).then(()=>{if(k===tok)go(x)});return Math.round(x.L*1e3)},
 stop(){tok++;Z=0;if(!G)return;const g=G,t=Snd.ctx.currentTime;G=null;g.gain.setTargetAtTime(0,t,.025);g.S.forEach(s=>{try{s.stop(t+.2)}catch{}});setTimeout(()=>g.disconnect(),260)}};

/* ציורים */
const loop=f=>{let a;const z=performance.now(),g=t=>{f(Math.max(0,t-z)/1e3);a=requestAnimationFrame(g)};a=requestAnimationFrame(g);return()=>cancelAnimationFrame(a)},
cl=x=>Math.max(0,Math.min(1,x)),ez=x=>(x=cl(x),x*x*(3-2*x)),
g=(k,b,tr='')=>`<g ${k?`data-k="${k}"`:''} ${tr?`transform="${tr}"`:''}>${b}</g>`,
nt=(f,two)=>two?p('M-14-38L22-46V-36L-14-28Z',f)+r(-16,-38,4,38,f)+r(18,-46,4,38,f)+c(-20,1,9,f)+c(14,-7,9,f):c(-1,0,10,f)+r(6,-42,4,42,f)+p('M6-42q4 12 14 16 6 6 0 16-2-10-14-14z',f),
NC=[C.gold,C.mint,C.pink,C.cream,'#a9cfe0'],
notes=n=>[...Array(n)].map((_,i)=>g('n'+i,nt(NC[i%5],i%2))).join(''),
// תווים שעולים מ-(x,y) לגובה H ולרוחב w
fly=(set,n,t,x,y,w,H,s,on=1)=>{for(let i=0;i<n;i++){const u=(t*.38+i/n)%1,k=i%2?1:-1;set('n'+i,`translate(${x+k*(w*(.25+.75*((i*37)%10)/10))*u} ${y-H*u}) rotate(${Math.sin(t*4+i)*16}) scale(${s*(.5+u*.7)})`,on*Math.sin(Math.PI*u)**.6)}},
hand=(()=>{const h=r(-11,0,22,76,'#ffe0bd','rx="11"')+r(-11,44,70,58,'#ffe0bd','rx="18"'),v=r(-6,96,60,60,C.red,'rx="6"');return g('h',`<g transform="rotate(-18)"><g stroke="${C.ink}" stroke-width="8">${h+v}</g>${h}${L('M13 52v16M29 54v16M44 58v12','#d9a679',3)+v+r(-6,96,60,12,'#fff','rx="5"')}</g>`)})(),
drum=(k,s=1)=>`<g transform="scale(${s})">${g(k+'r',c(0,0,100,'none',`stroke="${C.gold}" stroke-width="12"`))+g(k,c(0,0,100,C.ink)+c(0,0,94,C.red)+[...Array(8)].map((_,i)=>c(84*Math.cos(i*.785+.39),84*Math.sin(i*.785+.39),7,C.gold)).join('')+c(0,0,72,'#c9a978')+c(0,-3,70,C.cream)+g(k+'f',c(0,-3,70,C.gold))+star(0,0,30,C.red))}</g>`,
// הכאה: u שניות מאז המכה
hit=(set,k,u)=>{const v=u<0?0:Math.max(0,1-u/.22);set(k,`scale(${1-v*.08})`);set(k+'f','',v);set(k+'r',`scale(${1+cl(u/.4)*.32})`,u<0||u>.4?0:1-u/.4)},
SIL=[f=>c(0,20,21,f)+c(0,-6,15,f)+r(-4,-48,8,44,f)+r(-8,-56,16,14,f,'rx="3"')+c(0,8,8,C.cream)+r(-9,26,18,4,C.cream),
f=>p('M58-32V20Q34 4 4 4H-50V-8H4Q34-8 58-32Z',f)+r(-60,-10,9,16,f,'rx="3"')+[-26,-10,6].map(x=>r(x,-26,8,22,f)+r(x-2,-32,12,7,f,'rx="3"')).join('')+L('M-30 6v12q0 12 12 12h16q12 0 12-12V6',f,7),
f=>r(-52,-30,104,60,f,'rx="6"')+[-44,-26,-8,10,28].map(x=>r(x,-22,16,44,C.cream)).join('')+[-32,-14,22].map(x=>r(x,-22,10,26,f)).join(''),
f=>[52,44,37,30,24].map((h,i)=>r(-54+i*23,-h/2,17,h,f,'rx="5"')+c(-45.5+i*23,-h/2+7,2.5,C.cream)+c(-45.5+i*23,h/2-7,2.5,C.cream)).join('')+L('M40 56L2 6',f,6)+c(0,2,11,C.red)],
eq=(n,x,w,y,h,k='e')=>[...Array(n)].map((_,i)=>g(k+i,r(x+i*w/n,-h,w/n*.68,h,NC[i%5],'rx="3"'),`translate(0 ${y})`)).join(''),
eqm=(set,n,t,y,on,k='e')=>{for(let i=0;i<n;i++)set(k+i,`translate(0 ${y}) scale(1 ${.08+on*.9*Math.abs(Math.sin(t*(2.6+i*7%5*.7)+i*1.9)*Math.cos(t*1.3+i))})`)},
// מסך: רמקול ופסי קול, או וילון שמסתיר את הכלי
scene=i=>i?r(60,60,380,250,'#8f1c27')+[0,1].map(k=>g('w'+k,`<g transform="translate(${k*500}) scale(${k?-1:1} 1)">${p('M60 60H250Q238 200 196 310H60Z',C.red)+L('M80 66q-4 130-8 240M120 66q-4 130-8 240M160 66q-4 130-8 240','#a82531',9)}</g>`)).join('')+p('M44 40H456V66Q430 96 404 66 378 96 352 66 326 96 300 66 275 96 250 66 225 96 200 66 174 96 148 66 122 96 96 66 70 96 44 66Z',C.gold)+r(36,308,428,22,C.brown,'rx="6"')
:g('sp',r(110,96,280,214,C.cream,'rx="26"')+r(122,108,256,190,C.pine,'rx="18"')+r(222,124,56,70,C.ink,'rx="8"')+eq(4,226,50,190,56,'v')+c(250,238,20,C.gold))+[172,328].map((x,k)=>c(x,204,48,C.ink)+g('c'+k,c(0,0,40,'#3b5a56')+c(0,0,26,C.ink)+c(0,0,13,C.gold))).join(''),
sceneM=(set,i,t,on)=>{fly(set,8,t,250,i?120:130,230,100,1.15,on?1:.15);const b=on*Math.abs(Math.sin(t*7));if(i){set('w0',`translate(${-b*5})`);set('w1',`translate(${b*5})`)}else{set('c0',`translate(172 204) scale(${1+b*.09})`);set('c1',`translate(328 204) scale(${1+b*.09})`);set('sp',`translate(0 ${-b*3})`);eqm(set,4,t,190,on,'v')}},
seter=el=>{const M={};$$('[data-k]',el).forEach(e=>M[e.dataset.k]=e);return(k,tr,o)=>{if(tr)M[k].setAttribute('transform',tr);if(o!=null)M[k].setAttribute('opacity',o)}},
mount=(el,vb,h)=>{el.innerHTML=`<div class="gm-p">${svg(vb,h)}</div>`;return seter(el)},
stage=i=>el=>{const set=mount(el,'-60 -30 620 430',eq(24,-52,608,392,70)+scene(i)+notes(8)),f=loop(t=>{const on=Mus.on?1:0;sceneM(set,i,t,on);eqm(set,24,t,392,on||.12)});return()=>{f();el.innerHTML=''}};
// הדגמה: k 0 מנגינה, 1 כלי, 2 קצב. טלוויזיה, ואז טלפון שבוחרים או מתופפים בו
const OC=[C.pink,C.gold,C.mint,'#a9cfe0'],RT=[0,.45,.7,.95,1.4],
beads=(k,w)=>r(-w/2-16,-15,w+32,30,C.ink,'rx="15"')+RT.map((t,i)=>c(-w/2+w*t/1.4,0,8,'#ffffff40')+g(k+i,c(-w/2+w*t/1.4,0,10,k==='a'?C.gold:C.mint))).join(''),
demo=k=>el=>{const P=el.clientHeight>el.clientWidth,tv=P?[30,0,.7]:[262,40,1],ph=P?[92,262,.84]:[24,8,1.02],
 set=mount(el,P?'0 0 340 580':'0 0 680 400',`<g transform="translate(${tv[0]} ${tv[1]}) scale(${tv[2]})">${r(0,0,400,268,C.ink,'rx="22"')+r(14,14,372,240,'#1d3f7a','rx="12"')+r(150,268,100,18,C.ink)+r(110,284,180,14,C.ink,'rx="7"')}${k<2?`<g transform="translate(25 32) scale(.7)">${scene(k)+notes(8)}</g>`:`<g transform="translate(200 104)">${drum('d',.82)}</g><g transform="translate(200 222)">${beads('a',230)}</g>`}</g>
 <g transform="translate(${ph[0]} ${ph[1]}) scale(${ph[2]})">${r(0,0,200,372,C.ink,'rx="28"')+r(10,14,180,344,'#5b2a9d','rx="18"')}${k<2?L('M36 42H164M62 65H138','#ffffffcc',14)+[0,1,2,3].map(j=>g('t'+j,g('u'+j,r(-44,-60,88,120,'#fff','rx="16"'))+r(-38,-54,76,108,OC[j],'rx="12"')+(k?`<g transform="scale(.63)">${SIL[j](C.ink)}</g>`:`<g transform="translate(0 -2) scale(.9)">${nt(C.ink,j%2)}</g>`+L('M-20 20H20M-12 35H12',C.ink,9)),`translate(${54+j%2*92} ${144+(j>>1)*132})`)).join('')+g('ok',c(0,0,30,'#1f9d5a','stroke="#fff" stroke-width="6"')+L('M-13 1l9 10 18-20','#fff',7)):`<g transform="translate(100 180)">${drum('b',.86)}</g>`+RT.map((_,i)=>g('m'+i,'')).join('')}${hand}</g>`),
 f=loop(T0=>{const D=k<2?4.4:4.8,t=T0%D;if(k<2){const j=k?0:3,tx=54+j%2*92,ty=150+(j>>1)*132,a=ez((t-1.6)/.6),b=ez((t-3.6)/.5),q=cl((t-2.3)/.15);sceneM(set,k,T0,1);for(let z=0;z<4;z++){set('t'+z,`translate(${54+z%2*92} ${144+(z>>1)*132}) scale(${z===j&&t>2.3&&t<4.1?1.06-.12*Math.max(0,1-(t-2.3)/.2):1})`,t>2.5&&t<4.1&&z!==j?.35:1);set('u'+z,'',z===j&&t>2.3&&t<4.1?1:0)}set('ok',`translate(${tx+30} ${ty-52}) scale(${t<4.1?ez(t*4-10):0})`);set('h',`translate(${150+(tx-150)*(a-b)} ${330+(ty-330)*(a-b)}) scale(${1-.12*(q-cl((t-2.5)/.2))})`,ez((t-.9)/.4)*(1-ez((t-3.9)/.4)))}
  else{const go=(s,d,z)=>{const u=t-s;let l=-1;RT.forEach((x,i)=>{if(u>=x)l=u-x;set(z+i,'',u>=x&&t<4.6?1:0)});hit(set,d,l);return l};go(.3,'d','a');const l=go(2.5,'b','m'),u=t-2.5,nx=RT.find(x=>x>u),dn=Math.max(l<0?0:1-l/.14,nx!=null?1-(nx-u)/.12:0,0);set('h',`translate(122 ${188-16*dn}) scale(${1.05-.13*dn})`,ez((t-1.9)/.3)*(1-ez((t-4.3)/.3)))}});return()=>{f();el.innerHTML=''}};
KIND.tune={name:'איזו מנגינה?',how:'הקשיבו לטלוויזיה ובחרו את המנגינה. באמצע הזמן מתנגן קטע ארוך יותר',sample:{type:'choice',q:'איזו מנגינה זאת?',t:20,snd:{k:'tune',id:'jingle',n:5},opts:['פעמוני השלג','לילה חרישי','מעוז צור','יום הולדת שמח'],ans:0},demo:demo(0),tv:stage(0)};
KIND.instr={name:'איזה כלי מנגן?',how:'הקשיבו לטלוויזיה ובחרו את הכלי שמנגן',sample:{type:'choice',q:'איזה כלי מנגן?',t:20,snd:{k:'instr',id:'cello'},opts:['כינור','צ׳לו','בסון','טרומבון'],ans:1},demo:demo(1),tv:stage(1)};

/* קצב */
const LEAD=1800,gaps=a=>a.slice(1).map((x,i)=>x-a[i]),sum=a=>a.reduce((x,y)=>x+y,0),
// דיוק 0-100: מרווחים מנורמלים לקצב הכללי. כל הקשה חסרה או עודפת מורידה 40%
acc=(p,u)=>{const d=p.length-u.length;if(u.length<2)return 0;if(Math.abs(d)>2)return 5;
 if(d)return Math.round(.6*Math.max(...(d>0?p:u).map((_,i,a)=>{const z=a.filter((_,j)=>j!==i);return d>0?acc(z,u):acc(p,z)})));
 const a=gaps(p),b=gaps(u),s=sum(a.map((x,i)=>x*b[i]))/sum(a.map(x=>x*x)),m=sum(a)/a.length,e=sum(a.map((x,i)=>Math.abs(b[i]/s-x)/(x+m)*2))/a.length;return Math.round(100*cl(1-(e-.04)/.5)*(s>1.9||s<.52?.7:1))},
rp=window.rhythmPre=p=>2500+p.at(-1);
css(`.gm-p{position:absolute;inset:0;display:grid;place-items:center;direction:ltr}.gm-p>svg{width:100%;height:100%;min-height:0;display:block}
.gm-r{position:absolute;inset:0;background:#0f3b36;border-radius:1.2em;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:.5em;padding:.8em;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;text-align:center}.gm-r h3{font-size:2.6em;color:var(--gold);min-height:1em}.tv .gm-r h3{font-size:3.4em}
.gm-r>svg{flex:1;min-height:0;width:100%;overflow:visible}.gm-l{position:relative;direction:ltr;width:100%;height:2.3em;background:#0b2523;border-radius:2em;flex:none}.gm-l i{position:absolute;top:50%;border-radius:50%;aspect-ratio:1;transform:translate(-50%,-50%);background:#ffffff45}.gm-l i.o{background:var(--gold);transform:translate(-50%,-50%) scale(1.25)}.gm-l.u i{background:var(--mint)}.tv .gm-l{height:2.7em}
.gm-b{display:flex;gap:.6em;width:100%;font-size:1.15em}.gm-b button{flex:1;padding:.8em .3em}`);
const dots=(a,L,w)=>a.map(x=>`<i style="left:${7+86*cl(x/L)}%;width:min(${w}%,1.9em)"></i>`).join(''),
board=(el,p,tx,x='',m)=>{const L=p.at(-1),w=Math.min(7,Math.min(...gaps(p))/L*86*.72);el.innerHTML=`<div class="gm-r"><h3 class="d">${tx}</h3>${m?'':`<div class="gm-l">${dots(p,L,w)}</div>`}${x}${svg('-122 -122 244 244',drum('d'))}</div>`;return{w,set:seter(el),h:$('h3',el),I:$$('.gm-l i',el)}};
KIND.rhythm={name:'חוזרים על הקצב',how:'הקצב מתנגן פעם אחת. הקשיבו, ואז הקישו אותו על התוף בטלפון',unit:v=>`דיוק ${v}%`,acc,
sample:{type:'rhythm',q:'הקשיבו לקצב וחזרו עליו',pat:[0,440,660,880,1320,2200,2640],pre:rp([2640]),t:16,par:70},demo:demo(2),
show(el,q,t0){const p=q.pat,B=board(el,p,'מקשיבים לקצב'),H=p.map(x=>t0+LEAD+x),tv=document.body.classList.contains('tv');let k=0,l='';
 const f=loop(()=>{const n=Date.now();
  while(tv&&k<H.length&&H[k]-n<120){const d=H[k++]-n;if(d>-60&&Snd.ready()){const s=Math.max(0,d/1e3);Snd.tone(190,s,.26,.7,'sine',Snd.bus,52);Snd.tone(420,s,.06,.3,'triangle',Snd.bus,160);Snd.tone(1700,s,.03,.08,'square')}}
  let c=-1;H.forEach((h,i)=>{if(n>=h)c=i});hit(B.set,'d',c<0?-1:(n-H[c])/1e3);B.I.forEach((e,i)=>e.classList.toggle('o',c>=i&&n<H.at(-1)+450));
  const s=n<H[0]-500?'מקשיבים לקצב':n>H.at(-1)+350?'תורכם!':'פעם אחת בלבד';if(s!==l)B.h.textContent=l=s});return()=>{f();el.innerHTML=''}},
tv(el,q){const B=board(el,q.pat,'מתופפים בטלפון, מהזיכרון','',1),f=loop(t=>{hit(B.set,'d',-1);B.set('d',`scale(${1+.03*Math.sin(t*4)})`)});return()=>{f();el.innerHTML=''}},
play(el,q,ctx){const p=q.pat,m=p.length,mx=Math.max(...gaps(p));let u=[],best=0,tries=0,st=0,B,last=-9e9,to,done=0;
 const start=()=>{u=[];st=1;B=board(el,p,`הקישו ${m} הקשות`,'',1)},
 fin=()=>{done=1;ctx.end(best)},
 close=()=>{clearTimeout(to);if(u.length<2){start();return}const v=acc(p,u),L=u.at(-1)-u[0];st=2;tries++;best=Math.max(best,v);const again=tries<2&&ctx.left()>p.at(-1)+2600;
  B=board(el,p,`דיוק ${v}%`,again?'<b>אפשר לנסות שוב. הציון הגבוה קובע</b>':`<div class="gm-l u">${dots(u.map(x=>x-u[0]),L,B.w)}</div><b>למעלה המקור, למטה אתם</b>`,again);B.I.forEach((e,i)=>i<m&&e.classList.add('o'));hit(B.set,'d',-1);$('.gm-r>svg',el).style.opacity=.25;
  if(again){const b=document.createElement('div');b.className='gm-b';b.innerHTML='<button class="btn g">עוד ניסיון</button><button class="btn">לשלוח</button>';$('.gm-r',el).append(b);b.children[0].onclick=()=>{if(!done)start()};b.children[1].onclick=()=>{if(!done)fin()}}else to=setTimeout(fin,1400)},
 down=e=>{if(st!==1)return;e.preventDefault();const t=e.timeStamp;if(t-last<45)return;last=t;u.push(t);ctx.vib(15);const k=u.length;B.h.textContent=`${k} מתוך ${m}`;if(B.I[k-1])B.I[k-1].classList.add('o');clearTimeout(to);to=setTimeout(close,k<m?Math.max(1700,mx*2.2):600)};
 start();el.addEventListener('pointerdown',down);const f=loop(()=>{if(st===1)hit(B.set,'d',(performance.now()-last)/1e3)});
 return{value:()=>Math.max(best,st===1&&u.length>1?acc(p,u):0),stop(){done=1;f();clearTimeout(to);el.removeEventListener('pointerdown',down)}}}};
})();

(()=>{
const W=360,H=540,TK=1000/60,K=C,sin=Math.sin,rnd=Math.random,min=Math.min,max=Math.max,cl=(v,a,b)=>v<a?a:v>b?b:v,mod=(a,n)=>(a%n+n)%n,sm=u=>u*u*(3-2*u);
css('.ga-c{position:absolute;inset:0;width:100%;height:100%;display:block;direction:ltr;border-radius:1em;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}');
let g;
const fl=f=>{g.fillStyle=f;g.fill()},ci=(x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,7);fl(f)},ov=(x,y,a,b,f,t=0)=>{g.beginPath();g.ellipse(x,y,a,b,t,0,7);fl(f)},bx=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const rr=(x,y,w,h,r,f)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();fl(f)};
const ln=(s,w,...a)=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.lineWidth=w;g.strokeStyle=s;g.stroke()};
const at=(x,y,s,a,f)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);f();g.restore()};
const tx=(s,x,y,z,f,d)=>{g.font=`700 ${z}px ${d?'Karantina,':''}Rubik,Arial,sans-serif`;g.fillStyle=f;g.fillText(s,x,y)};
// חלקיקים: מאגר קבוע
const Q=[...Array(64)].map(()=>({l:0}));let qi=0;
const pt=(x,y,vx,vy,l,c,r,s)=>{const q=Q[qi=(qi+1)%64];q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.l=q.m=l;q.c=c;q.r=r;q.s=s||''};
const boom=(x,y,n,c,v)=>{while(n--){const a=rnd()*7,b=v*(.3+rnd());pt(x,y,sin(a)*b,Math.cos(a)*b-1.5,24+rnd()*22,c,3+rnd()*5)}};
const pst=()=>{for(let i=0;i<64;i++){const q=Q[i];if(q.l>0){q.l--;q.x+=q.vx;q.y+=q.vy;if(!q.s)q.vy+=.16}}};
const pdr=()=>{for(let i=0;i<64;i++){const q=Q[i];if(q.l>0){g.globalAlpha=min(1,q.l/q.m*2);if(q.s){g.lineWidth=6;g.strokeStyle=K.ink;g.font=`700 ${q.r}px Karantina,Rubik,Arial`;g.strokeText(q.s,q.x,q.y);tx(q.s,q.x,q.y,q.r,q.c,1)}else ci(q.x,q.y,q.r,q.c)}}g.globalAlpha=1};
// יד מצביעה, הקצה ב-(x,y). u: כמה לחוץ
const hand=(x,y,s,u=0,f)=>at(x,y,s*(1.06-.12*u),f?.3:-.3,()=>{if(f)g.scale(-1,1);for(let i=0;i<2;i++){const o=i?0:3.5,c=i?'#ffd9b0':K.ink;rr(-15-o,72-o,48+2*o,40+2*o,8,i?K.red:c);rr(-26-o,36-o,30+2*o,18+2*o,9,c);rr(-10-o,34-o,44+2*o,42+2*o,14,c);rr(-10-o,-4-o,20+2*o,60+2*o,10,c)}ln('#d99a6a',3,12,40,12,54);ln('#d99a6a',3,23,42,23,54);rr(-15,72,48,10,4,K.cream)});
const ring=(x,y,u)=>{if(u>0){g.beginPath();g.arc(x,y,16+(1-u)*44,0,7);g.globalAlpha=u;g.lineWidth=8;g.strokeStyle='#fff';g.stroke();g.globalAlpha=1}};
const bad=(x,y)=>{ci(x,y,38,'#fff');ci(x,y,32,K.red);ln('#fff',10,x-13,y-13,x+13,y+13);ln('#fff',10,x+13,y-13,x-13,y+13)};
const arrows=(x,y)=>{for(const d of[-1,1]){const a=x+d*52+d*4*sin(Date.now()/130);ln(K.ink,17,a,y,a+d*24,y);ln(K.ink,17,a+d*14,y-14,a+d*28,y,a+d*14,y+14);ln(K.gold,9,a,y,a+d*24,y);ln(K.gold,9,a+d*14,y-14,a+d*28,y,a+d*14,y+14)}};
// במה: עולם קבוע של 360x540 לכולם, צעד זמן קבוע. בהדגמה רואים רחב יותר
const mk=(el,o)=>{const c=document.createElement('canvas'),x=c.getContext('2d'),V={},D=o.demo,A=D||o.full;let k,X,Y,w,h,d,id,la=0,ac=0,on=1,pid,B,sc=0,pop=0;
 c.className='ga-c';el.append(c);for(const q of Q)q.l=0;
 const fit=()=>{d=min(devicePixelRatio||1,2);w=el.clientWidth;h=el.clientHeight;c.width=w*d;c.height=h*d;if(D){k=min(h/o.vh,w/310);X=w/2-W/2*k;Y=h/2-o.cy*k}else{k=min(w/W,h/H);X=(w-W*k)/2;Y=(h-H*k)*(o.lab?1:.5)}V.l=A?-X/k:0;V.r=W-V.l;V.t=A?-Y/k:0;V.b=A?(h-Y)/k:H};
 const fr=t=>{id=requestAnimationFrame(fr);ac+=min(t-(la||t),250);la=t;while(on&&ac>=TK){ac-=TK;pst();o.step();pop*=.88}if(!on)return;
  g=x;g.setTransform(d,0,0,d,0,0);bx(0,0,w,h,o.bg);g.lineCap=g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
  g.save();g.translate(X,Y);g.scale(k,k);if(!A){g.beginPath();g.rect(0,0,W,H);g.clip()}o.draw(ac/TK,V);g.restore();
  if(o.lab){const n=o.val();if(n!==sc){pop=n>sc?1:n||!D?-1:0;sc=n}const z=D?max(1,k):cl(Y/64,1,1.7);at(w/2,D?33*z:max(33,Y/2),z*(1+.16*Math.abs(pop)),0,()=>{rr(-83,-25,166,50,25,pop<-.1?K.red:K.ink);tx(num(sc),38,2,46,K.gold,1);tx(o.lab,-34,1,17,K.cream)})}};
 const px=e=>(e.clientX-B.left-X)/k;
 if(!D){c.onpointerdown=e=>{pid=e.pointerId;B=c.getBoundingClientRect();o.down(px(e),(e.clientY-B.top-Y)/k)};if(o.move)c.onpointermove=e=>{if(e.pointerId===pid)o.move(px(e))};c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});c.oncontextmenu=()=>false}
 const ro=new ResizeObserver(fit);fit();ro.observe(el);id=requestAnimationFrame(fr);
 return()=>{on=0;cancelAnimationFrame(id);ro.disconnect();c.remove()}};
// רישום: אותו משחק רץ גם כהדגמה עם שחקן אוטומטי
const reg=(k,o,mkG)=>{KIND[k]={...o,demo:el=>mkG(el,{seed:o.ds||3}).stop,play:(el,q,ctx)=>mkG(el,q,ctx)}};

/* צפרדע */
const RH=64,LIME='#a6e34f';
const river=seed=>{const R=rng(seed),a=[];let dir=R()<.5?1:-1,isl=7;return i=>{while(a.length<=i){const n=a.length,d=min(1,n/45);if(!n||n===isl){if(n)isl+=8+(R()*4|0);a.push({g:1});continue}
 const z=n<4?0:R(),y=z<.5?0:z<.75?1:2,w=y?y<2?58:R()<.6-d*.4?120:80:165-78*d+R()*30,p=w+(y===1?38+26*d:58+44*d+R()*24),m=Math.ceil((W+w+40)/p);dir=-dir;
 a.push({y,w,P:m*p,v:dir*((y===1?20:32)+(y===1?36:66)*d+R()*20)/60,x:[...Array(m)].map((_,j)=>j*p+R()*(p-w)*.3),s:y===2&&n>12?1+R()*360:0})}return a[i]}};
const ox=(r,j,t)=>mod(r.x[j]+r.v*t,r.P)-r.w-20,dive=(r,j,t)=>r.s&&j%2?(t+r.s)%400:0;
const sits=(r,x,t,e=9)=>{if(r.g)return-2;for(let j=0;j<r.x.length;j++){const a=ox(r,j,t);if(x>a-e&&x<a+r.w+e&&dive(r,j,t)<352)return j}return-1};
const frog=(x,y,s,u)=>at(x,y,s,0,()=>{for(let i=0;i<2;i++){const o=i?0:3,f=i?LIME:K.ink;for(const d of[-1,1]){ov(d*16,11+u*11,6+o,10+o,f,-d*.5);ov(d*15,-7-u*8,5+o,8+o,f,d*.6);ci(d*9,-14,7+o,f)}ov(0,0,15+o,18+o,f)}for(const d of[-1,1]){ci(d*9,-15,5,'#fff');ci(d*9,-16.5,2.6,K.ink);ci(d*9,-4,3,K.pink)}ov(0,7,7,6,'#d6f59a')});
const drawRow=(r,n,y,t,V)=>{
 if(!r||r.g){bx(V.l,y-RH/2,V.r-V.l,RH+1,'#6fc06a');bx(V.l,y+RH/2-7,V.r-V.l,8,'#4c9c55');for(let x=Math.floor(V.l/60)*60+mod(n*37,50);x<V.r;x+=60){ov(x,y-6,3,8,'#4c9c55',.4);ov(x+7,y-6,3,8,'#4c9c55',-.4);if(mod(x/60|0,3)===1)ci(x+26,y+8,5,K.cream)}return}
 for(let x=V.l+mod(n*71+r.v*t*.6,120)-60;x<V.r;x+=120)rr(x,y+(n%2?20:-24),34,5,2.5,'#6cc3d6');
 for(let j=0;j<r.x.length;j++)for(let q=-1;q<2;q++){const x=ox(r,j,t)+q*r.P,w=r.w;if(x>V.r||x+w<V.l)continue;
  if(!r.y){rr(x,y-20,w,46,20,'#6d3a1b');rr(x,y-23,w,42,20,'#b06a35');rr(x+22,y-13,w-52,5,2.5,'#8a4a22');rr(x+34,y+3,w-76,5,2.5,'#8a4a22');ov(x+w-14,y-2,11,17,'#e3a860');ov(x+w-14,y-2,5,9,'#b06a35')}
  else if(r.y<2){const cx=x+w/2;g.beginPath();g.moveTo(cx,y);g.arc(cx,y+2,30,j*2,j*2+5.6);fl('#1f7048');g.beginPath();g.moveTo(cx,y);g.arc(cx,y-1,28,j*2,j*2+5.6);fl('#3fa565');if(j%3===1){for(let a=0;a<5;a++)ci(cx+12+6*sin(a*1.257),y-13+6*Math.cos(a*1.257),5,K.pink);ci(cx+12,y-13,4,K.gold)}}
  else{const u=dive(r,j,t),dn=u>=352,wr=u>270&&!dn;g.globalAlpha=dn?.22:wr&&u%16<8?.55:1;const d=r.v>0?1:-1;for(let i=0;i<w/40;i++){const cx=x+20+i*40,cy=y+(wr?2*sin(u):0),s=dn?.8:1;ov(cx+d*19*s,cy,8,7,K.gold);for(const a of[-1,1])for(const b of[-1,1])ov(cx+a*11*s,cy+b*15*s,6,5,K.gold);ci(cx,cy+2,19*s,'#7c2f1c');ci(cx,cy-1,18*s,'#d9643a');ci(cx,cy-1,8*s,'#f09a5c')}g.globalAlpha=1}}};
reg('frog',{name:'צפרדע בנהר',how:'הקישו כדי לקפוץ קדימה על מה שצף. נפלתם למים? נגמר',unit:v=>v===1?'קפיצה אחת':`${v} קפיצות`,sample:{type:'frog',t:45,seed:7,par:20},ds:5},(el,q,ctx)=>{
 const S={},init=()=>Object.assign(S,{t:0,n:0,j:-2,x:180,off:180,f:0,cam:-138,dead:0,q:0,hp:0,w:12});let row=river(q.seed);init();S.row=i=>row(i);
 const hop=()=>{const r=row(S.n+1);let a=S.t;S.j2=sits(r,S.x,a);if(S.j2===-1)S.j2=sits(r,S.x,a+=10);S.x0=S.x;S.o2=S.j2<0?cl(S.x,18,W-18):cl(S.x-ox(r,S.j2,a),14,r.w-14);S.f=10;S.hp=1;ctx?.vib(10)};
 const tap=()=>{if(S.dead)return;if(!S.f)hop();else if(S.f<5)S.q=1};
 const die=(x,y)=>{S.dead=1;S.dx=cl(x,14,W-14);S.dy=y;boom(S.dx,y,16,'#d9f4fa',4);boom(S.dx,y,8,'#8fd6e6',3);ctx?.vib([40,40,120])};
 const sy=n=>H-(n*RH+32-S.cam),tgt=t=>S.j2===-1?S.x0:S.j2<0?S.o2:ox(row(S.n+1),S.j2,t)+S.o2;
 const step=()=>{S.t++;const t=S.t;S.hp=max(0,S.hp-.05);if(S.dead){if(++S.dead>(ctx?50:62))ctx?ctx.end(S.n):init();return}
  if(S.f){if(!--S.f){S.x=tgt(t);if(S.j2===-1)return die(S.x,sy(S.n+1));S.n++;S.j=S.j2;S.off=S.o2;S.w=0;if(S.q){S.q=0;hop()}}}
  else{const r=row(S.n);S.w++;if(S.j>=0){const a=ox(r,S.j,t);S.off=cl(S.off,14-a,W-14-a);S.x=a+S.off;if(dive(r,S.j,t)>=352||S.off<0||S.off>r.w)return die(S.x,sy(S.n))}
   if(!ctx&&S.w>22){const u=row(S.n+1),ok=sits(u,S.x,t,-16)!==-1;if(S.n<3?ok:sits(u,S.x,t,14)===-1&&sits(u,S.x,t+10,14)===-1)hop()}}
  const y=(S.n+(S.f?1-S.f/10:0))*RH+32;S.cam=max(S.cam+(t>200&&ctx?(15+min(27,t/90))/60:0),S.cam+(y-170-S.cam)*.1);if(y-S.cam<8)die(S.x,H-20)};
 const draw=(a,V)=>{const t=S.t+(S.dead?0:a);bx(V.l,V.t,V.r-V.l,V.b-V.t,'#3796b0');const n0=Math.floor((S.cam+H-V.b)/RH);for(let n=n0;sy(n)>V.t-RH;n++)drawRow(n<0?0:row(n),n,sy(n),t,V);
  if(!S.dead){const u=S.f?1-(S.f-a)/10:0,r=row(S.n);let x=S.f?S.x0+(tgt(t)-S.x0)*u:S.j<0?S.x:cl(ox(r,S.j,t)+S.off,14,W-14);const z=S.f?sin(u*3.14):0,y=sy(S.n+u);
   if(!S.f){const y2=sy(S.n+1);g.globalAlpha=.75;g.beginPath();g.arc(x,y2,17,0,7);g.lineWidth=4;g.strokeStyle='#fff';g.stroke();g.globalAlpha=1}
   for(const e of[[x,0],[W-x,W]])if(e[0]<46&&ctx){g.globalAlpha=.5+.4*sin(t*.3);bx(e[1]?W-12:0,0,12,H,K.red);g.globalAlpha=1}
   ov(x+2,y+8+z*14,17,15,'#0b252344');frog(x,y-z*12,1.12+z*.3,z)}
  else{const u=min(1,S.dead/40);for(let i=0;i<3;i++){const v=u*1.3-i*.2;if(v>0&&v<1){g.beginPath();g.ellipse(S.dx,S.dy,60*v,44*v,0,0,7);g.globalAlpha=1-v;g.lineWidth=7;g.strokeStyle='#fff';g.stroke()}}g.globalAlpha=1}
  if(ctx){for(let x=-10;x<W+20;x+=26)ci(x+6*sin(t*.05+x),H+4,20,'#ffffffcc');if(!S.n&&!S.f&&!S.dead){const u=max(0,sin(t*.13));ring(255,440,u);hand(255,440,1,u);rr(38,428,150,52,26,K.ink);tx('הקישו',113,455,28,K.gold)}}
  pdr();if(!ctx){const hx=W/2+92,hy=446;ring(hx,hy,S.hp);hand(hx,hy,1.25,S.hp>.5?1:S.w>18&&!S.f?.4:0);if(S.dead>8)bad(S.dx,S.dy-64)}};
 return{S,value:()=>S.n,stop:mk(el,{demo:!ctx,vh:410,cy:330,bg:K.ink,lab:'קפיצות',val:()=>S.n,step,draw,down:tap})}});

/* מכונית */
const CY=372,SG=240;
const track=seed=>{const R=rng(seed),c=[180,180,180,180],O=[];const hw=d=>52+70*Math.exp(-max(0,d)/5000),gen=i=>{while(c.length<=i+1){const n=c.length,d=n*SG,h=hw(d),A=66+min(95,d/80),lo=h+16,hi=W-lo;let s=R()<.5?-1:1;const m=A*(.4+.6*R()),p=c[n-1];if(p+s*m<lo||p+s*m>hi)s=-s;c.push(cl(p+s*m,lo,hi))}};
 const cx=d=>{d=max(0,d);const i=d/SG|0;gen(i);return c[i]+(c[i+1]-c[i])*sm(d/SG-i)};
 const ob=i=>{while(O.length<=i){const n=O.length,a=R2(),b=R2(),e=R2(),f=R2(),d=(n-.1+.2*a)*SG,h=hw(d);O.push(n<4||n<12&&n%2?null:{d,y:f*3|0,x:n<5?170+e*20:cx(d)+(h>90&&b<.35?(e-.5)*.5*h:(b<.67?-1:1)*(h-20-e*.32*h))})}return O[i]},R2=rng(seed^0x5bd1);
 return{hw,cx,ob}};
const car=(x,y,s,a)=>at(x,y,s,a,()=>{rr(-15,-25,38,60,12,'#0b252344');for(const d of[-1,1])for(const e of[-19,9])rr(d*17-4,e,8,15,3,K.ink);rr(-17,-30,34,60,11,K.red);rr(-13,-15,26,15,5,'#bfe6f2');rr(-13,17,26,8,4,'#bfe6f2');rr(-4,-29,8,14,0,K.cream);rr(-11,1,22,15,3,'#f0565f');ci(-11,-26,3.5,K.gold);ci(11,-26,3.5,K.gold)});
const spot=(o,x,y)=>{if(!o.y){rr(x-17,y+7,34,10,4,'#7a2a10');g.beginPath();g.moveTo(x-12,y+10);g.lineTo(x,y-20);g.lineTo(x+12,y+10);g.closePath();fl('#ff8a2b');rr(x-8,y-5,16,6,2,'#fff')}else if(o.y<2){ov(x+2,y+4,19,16,'#0b252355');ov(x,y,18,16,'#c9b79c');ov(x-5,y-5,7,5,K.cream)}else{rr(x-15,y-13,34,34,5,'#0b252355');rr(x-17,y-17,34,34,5,'#7a4522');rr(x-13,y-13,26,26,2,'#d08a48');ln('#7a4522',5,x-11,y-11,x+11,y+11);ln('#7a4522',5,x+11,y-11,x-11,y+11)}};
reg('car',{name:'נהיגה במסלול',how:'גררו אצבע ימינה ושמאלה כדי לנהוג. התנגשתם? נגמר',unit:v=>`${num(v)} מטר`,sample:{type:'car',t:50,seed:7,par:250},ds:9},(el,q,ctx)=>{
 const T=track(q.seed),S={T},init=()=>Object.assign(S,{t:0,s:ctx?0:800,x:180,to:180,vx:0,v:170,dead:0,go:0});init();
 const val=()=>Math.floor((S.s-(ctx?0:800))/20);
 const auto=()=>{let x=T.cx(S.s+50);for(let i=max(0,(S.s/SG|0)-1),e=i+4;i<e;i++){const o=T.ob(i);if(o&&o.d>S.s-50&&o.d<S.s+190){if(S.t>300)x=o.x;else{const c=T.cx(o.d),h=T.hw(o.d);x=o.x>c?(c-h+o.x-16)/2:(c+h+o.x+16)/2}break}}S.to+=cl(x-S.to,-4,4)};
 const crash=()=>{S.dead=1;boom(S.x,CY-24,14,K.gold,5);boom(S.x,CY-24,10,K.cream,4);ctx?.vib([60,30,140])};
 const step=()=>{S.t++;if(S.dead){if(++S.dead>(ctx?52:75))ctx?ctx.end(val()):init();return}if(!ctx)auto();const u=S.t/60;S.v=ctx?170+4.2*u+.14*u*u:215;S.s+=S.v/60;const d=cl(S.to-S.x,-11,11);S.x+=d;S.vx+=(d-S.vx)*.25;
  for(const e of[24,-24])if(Math.abs(S.x-T.cx(S.s+e))>T.hw(S.s+e)-12)return crash();
  for(let i=max(0,(S.s/SG|0)-1),e=i+3;i<e;i++){const o=T.ob(i);if(o&&Math.abs(o.d-S.s)<40&&Math.abs(o.x-S.x)<28)return crash()}};
 const edge=(d0,d1,s,m,odd)=>{g.beginPath();for(let i=Math.floor(d0/26);i*26<d1;i++)if(mod(i,2)===odd){const a=i*26,b=a+26,y=S.y0,p=T.cx(a)+s*T.hw(a),q=T.cx(b)+s*T.hw(b);g.moveTo(p-s*2,y-a);g.lineTo(q-s*2,y-b);g.lineTo(q+s*m,y-b);g.lineTo(p+s*m,y-a)}};
 const draw=(a,V)=>{const s=S.s+(S.dead?0:S.v/60*a),d0=s+CY-V.b,d1=s+CY-V.t;S.y0=CY+s;const Y=S.y0;bx(V.l,V.t,V.r-V.l,V.b-V.t,'#62b565');
  for(let i=Math.floor(d0/90);i*90<d1+40;i++)bx(V.l,Y-i*90-45,V.r-V.l,45,'#58a95c');
  g.beginPath();for(let d=d0;d<=d1+12;d+=12)g.lineTo(T.cx(d)-T.hw(d),Y-d);for(let d=d1+12;d>=d0-12;d-=12)g.lineTo(T.cx(d)+T.hw(d),Y-d);fl('#33474f');
  for(const e of[-1,1]){edge(d0,d1,e,9,0);fl(K.red);edge(d0,d1,e,9,1);fl(K.cream)}
  g.beginPath();for(let i=Math.floor(d0/60);i*60<d1;i++){const x=T.cx(i*60),x2=T.cx(i*60+28);g.moveTo(x,Y-i*60);g.lineTo(x2,Y-i*60-28)}g.lineWidth=5;g.strokeStyle='#ffffff88';g.stroke();
  if(d0<120&&ctx)for(let i=0;i<20;i++)bx(48+i*13.2,Y-70-(i%2)*10,13.2,10,'#fff');
  for(let i=Math.floor(d0/70);i*70<d1+40;i++)for(let e=-1;e<2;e+=2){const h=mod(i*97+e*31,83),d=i*70,x=T.cx(d)+e*(T.hw(d)+44+h);if(x>V.l-20&&x<V.r+20){ci(x+3,Y-d+4,20,'#3f8348');ci(x,Y-d,19,h%2?K.pine:'#2c7d55');ci(x-5,Y-d-5,7,'#4fa873')}}
  for(let i=max(0,Math.floor(d0/SG)-1);i*SG<d1+40;i++){const o=T.ob(i);if(o)spot(o,o.x,Y-o.d)}
  const D=S.dead,x=S.x;car(x,CY,1,D?min(D,30)*.13:cl(S.vx*.07,-.45,.45));
  if(D&&D<16){ci(x,CY-20,D*5,'#fff3dc88');star5(x,CY-20,18+D*2,K.gold)}pdr();
  if(ctx){if(!S.go&&!D){const h=180+60*sin(S.t*.06);arrows(180,462);hand(h,462,1,1);rr(105,205,150,52,26,K.ink);tx('גררו',180,232,30,K.gold)}}
  else{arrows(x,470);hand(x,466,1.2,1);if(D>8)bad(x,CY-76)}};
 const to=x=>{S.go=1;S.to=cl(180+(x-180)*1.12,10,350)};
 return{S,value:val,stop:mk(el,{demo:!ctx,vh:430,cy:345,bg:K.ink,lab:'מטר',val,step,draw,down:to,move:to})}});
const star5=(x,y,r,f)=>{g.beginPath();for(let i=0;i<16;i++){const a=i*.3927,q=i%2?r*.55:r;g.lineTo(x+q*sin(a),y+q*Math.cos(a))}g.closePath();fl(f)};

/* פירות */
const RIM=432;
const orchard=(seed,t)=>{const R=rng(seed),a=[];let L=108,x=180,n=0;while(L<t*60+90){const u=min(1,L/(t*60)),I=54-35*u,D=108-46*u,z=R();
 if(n){const m=I*(4.4+8.5*u)+30;x+=(R()<.5?-1:1)*m*(.35+.65*R());if(x<34)x=68-x;if(x>326)x=652-x;x=cl(x,34,326)}
 const gold=n%9===6;a.push({L:L|0,D:gold?D*.85:D,x,k:gold?9:z*5|0});if(n>4&&R()<.3+.14*u){const b=x>180?x-115-R()*(x-150):x+115+R()*(210-x);a.push({L:(L|0)+2,D:D*1.05,x:cl(b,30,330),k:8})}n++;L+=I*(.85+.3*R())}return a};
const show=[[78,130,0],[126,250,1],[176,170,9],[226,90,2],[228,270,8],[264,300,3]].map(([L,x,k])=>({L,x,k,D:92}));
const leaf=(x,y)=>{ln('#7a4522',4,x,y+3,x+2,y-7);ov(x+9,y-6,8,4,'#3fa565',-.4)};
const fruit=(k,x,y,s=1,a=0)=>at(x,y,s,a,()=>{
 if(k===8){ci(0,0,31,'#fff');ci(0,0,28,'#ff5a4a');rr(-16,-22,20,36,6,'#4a3527');rr(-16,2,36,18,9,'#4a3527');rr(-17,17,38,7,3,K.ink);rr(-18,-24,24,9,4,'#7d5a42');ln(K.cream,2.5,-4,-8,3,-10);ln(K.cream,2.5,-4,-1,4,-3);return}
 if(k===9){star5(0,0,29,'#fff6c9');ci(0,1,20,'#c98a12');ci(0,-1,19,'#ffc931');ci(-6,-8,6,'#fff6c9');leaf(0,-19);return}
 if(!k){ci(-7,-3,12,K.red);ci(7,-3,12,K.red);ov(0,3,18,16,K.red);ci(-9,-4,4.5,K.pink);leaf(0,-13)}
 else if(k<2){ci(0,0,19,'#f58a1f');ci(-6,-7,5,'#ffbe73');leaf(0,-18)}
 else if(k<3){ci(0,6,16,'#b8d432');ov(0,-6,10,14,'#b8d432');ci(-6,3,4,'#e6f29a');leaf(0,-19)}
 else if(k<4){for(let i=0;i<6;i++)ci([-11,0,11,-6,6,0][i],[-7,-8,-7,4,4,14][i],8.5,i%2?'#8b4bb0':'#7a3a9e');leaf(0,-16)}
 else{g.beginPath();g.moveTo(-17,-9);g.quadraticCurveTo(0,-20,17,-9);g.quadraticCurveTo(16,12,0,21);g.quadraticCurveTo(-16,12,-17,-9);fl('#f0405c');for(let i=0;i<5;i++)ci([-8,8,0,-5,6][i],[-3,-3,3,9,9][i],2,K.cream);ov(0,-13,13,5,'#3fa565')}});
reg('fruit',{name:'קטיף פירות',how:'גררו את הסל ותפסו פירות. פספוס מוריד 1, מגף מוריד 3',unit:v=>v===1?'פרי אחד':`${v} פירות`,sample:{type:'fruit',t:30,seed:7,par:40}},(el,q,ctx)=>{
 const A=ctx?orchard(q.seed,q.t||30):show,S={A},init=()=>{Object.assign(S,{t:0,n:0,x:180,to:180,sq:0,go:0,i:0});for(const i of A)i.z=0};init();
 const add=(v,x,y)=>{S.n=max(0,S.n+v);pt(x,y,0,-1.1,46,v>0?v>1?K.gold:'#fff':'#ff8f86',v===1?34:46,(v>0?'+':'−')+Math.abs(v))};
 const step=()=>{S.t++;const t=S.t;S.sq*=.86;if(!ctx){if(t>325)return init();const i=A.find(i=>i.L>=t&&i.k!==8);S.to+=cl((i&&t<240?i.x:120)-S.to,-5,5)}
  S.x+=cl(S.to-S.x,-20,20);
  for(let j=S.i;j<A.length;j++){const i=A[j],e=t-i.L;if(e<-i.D)continue;if(i.z){if(j===S.i&&e>40)S.i++;continue}const d=Math.abs(i.x-S.x);
   if(i.k===8){if(e>=0){i.z=d<40?1:2;if(i.z<2){add(-3,S.x,RIM-46);S.sq=-1;boom(S.x,RIM,9,'#7d5a42',4);ctx?.vib([50,40,50])}}}
   else if(e>=-2&&d<54){i.z=1;S.sq=1;add(i.k===9?3:1,i.x,RIM-40);boom(i.x,RIM-6,i.k===9?14:5,i.k===9?K.gold:K.cream,3.4);ctx?.vib(i.k===9?30:10)}
   else if(e>5){i.z=2;add(-1,i.x,470)}}};
 const draw=(a,V)=>{const t=S.t+a,w=V.r-V.l;bx(V.l,V.t,w,V.b-V.t,'#8fd6ea');for(let i=0;i<6;i++){const x=mod(i*170+S.t*.15,w+160)+V.l-80,y=165+i%3*62;rr(x-34,y,68,20,10,'#c4ebf5');ci(x-6,y,17,'#c4ebf5')}
  for(let x=Math.floor(V.l/120)*120;x<V.r+90;x+=120)ci(x+40,540,88,'#7cc873');bx(V.l,488,w,V.b-488,'#58a95c');bx(V.l,488,w,7,'#8fdc80');
  for(let j=S.i;j<A.length;j++){const i=A[j],u=(t-i.L)/i.D+1;if(u<0||i.z===1)continue;const y=52+(RIM-52)*u*(.5+.5*u);if(y<492)fruit(i.k,i.x,y,1.12,(i.k===8?.5:.16)*sin(t*.07+j));else if(t-i.L<60&&i.k!==8){g.globalAlpha=1-(t-i.L)/60;ov(i.x,496,26,8,['#d8333f','#f58a1f','#b8d432','#7a3a9e','#f0405c'][i.k]||K.gold);g.globalAlpha=1}}
  const c=max(0,V.t);bx(V.l,V.t,w,c+40-V.t,'#2c7d55');for(let x=Math.floor(V.l/44)*44;x<V.r+30;x+=44){ci(x,c+42+7*sin(x),30,'#2c7d55');ci(x+20,c+28+5*sin(x*2),24,'#3f9c66')}
  const q=S.sq,x=S.x,b=q>0?q*5:0;at(x,RIM+b,1,q<0?.12*sin(t):0,()=>{g.scale(1+max(0,q)*.08,1-max(0,q)*.08);g.beginPath();g.moveTo(-46,0);g.lineTo(46,0);g.lineTo(35,50);g.quadraticCurveTo(0,60,-35,50);g.closePath();g.lineWidth=6;g.strokeStyle=K.ink;g.stroke();fl('#c07a3a');for(let i=0;i<3;i++)ln('#8f5423',4,-41+i*3,14+i*13,41-i*3,14+i*13);for(let i=-2;i<3;i++)ln('#8f5423',4,i*17,4,i*13,50);rr(-51,-8,102,15,7,K.ink);rr(-48,-6,96,11,5,'#e3a860')});
  pdr();if(!ctx){arrows(x,474);hand(x,470,1.05,1)}else if(!S.go&&t<400){arrows(180,474);hand(180+60*sin(t*.06),474,1,1);rr(105,285,150,52,26,K.ink);tx('גררו',180,312,30,K.gold)}};
 const to=x=>{S.go=1;S.to=cl(180+(x-180)*1.1,30,330)};
 return{S,value:()=>S.n,stop:mk(el,{demo:!ctx,full:1,vh:440,cy:310,bg:'#2c7d55',lab:'פירות',val:()=>S.n,step,draw,down:to,move:to})}});

/* לחיצות */
reg('tap',{name:'מכת לחיצות',how:'הקישו על הכפתור הכי מהר שאפשר. מותר בשתי ידיים',unit:v=>v===1?'לחיצה אחת':`${v} לחיצות`,sample:{type:'tap',t:10,seed:1,par:75}},(el,q,ctx)=>{
 let n=0,seen=0,e=0,p=0,t=0,pop=0;const X=new Float32Array(16),Y=new Float32Array(16),S={};
 const hit=(x,y)=>{X[n&15]=x;Y[n&15]=y;n++};
 const step=()=>{t++;e*=.985;p*=.8;pop*=.85;if(!ctx){if(t>215){t=n=seen=e=0}else if(t>24&&t%(t<70?12:7)===0)hit(n%2?250:110,350)}
  if(n>seen){const d=min(n-seen,8);e=min(1,e+(n-seen)*.09);p=pop=1;for(let i=n-d;i<n;i++){const x=X[i&15],y=Y[i&15];pt(x,y-14,(rnd()-.5)*3,-3.4,30,e>.75?K.gold:'#fff',40,'+1');boom(x,y,2,K.gold,5)}seen=n;ctx?.vib(8)}};
 const draw=(a,V)=>{const hot=e>.72,sh=hot?3*sin(t*1.9):0,y=352+p*16,c=hot?'#ff5a3c':K.red;
  bx(V.l,V.t,V.r-V.l,V.b-V.t,K.deep);g.globalAlpha=.16+.3*e;for(let i=0;i<12;i++){const b=i*.5236+t*.006;g.beginPath();g.moveTo(180,352);g.lineTo(180+700*sin(b),352+700*Math.cos(b));g.lineTo(180+700*sin(b+.26),352+700*Math.cos(b+.26));fl(hot?K.gold:K.pine)}g.globalAlpha=1;
  at(180+sh,66,1+pop*.14,0,()=>tx(n,0,4,112,K.gold,1));
  rr(28,126,304,34,17,K.ink);if(e>.03)rr(33,131,max(24,294*e),24,12,e>.72?K.red:e>.4?K.gold:K.mint);for(let i=1;i<4;i++)bx(28+i*76,131,4,24,K.ink);
  ov(180,384,150,146,K.ink);ov(180,380,142,138,'#8f1c27');ci(180+sh,y,138-p*3,c);ci(180+sh,y,116-p*4,p>.4?'#ff8a7d':'#ee5560');
  g.beginPath();for(const[i,j]of[[22,-78],[-44,12],[-6,12],[-22,78],[44,-16],[6,-16]])g.lineTo(180+sh+i,y+j);g.closePath();g.lineWidth=10;g.strokeStyle='#fff';g.stroke();fl('#fff');pdr();
  if(!ctx){const u=t<25?0:p,l=n%2;ring(110,350,l?u:0);ring(250,350,l?0:u);hand(92,350+(l?0:-26)+20,1.35,l?u:0,1);hand(268,350+(l?-26:0)+20,1.35,l?0:u)}};
 return{S,value:()=>n,stop:mk(el,{demo:!ctx,full:1,vh:540,cy:270,bg:K.deep,step,draw,down:hit})}});
})();

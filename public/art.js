// ציורי SVG
const C={red:'#d8333f',gold:'#f2b134',mint:'#8fd0b5',pink:'#f7a9a0',cream:'#fff3dc',ink:'#0b2523',pine:'#17655a',deep:'#0f3b36',brown:'#a4602f',blue:'#5fa8c4'};
const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,c=(x,y,a,f,e='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${e}/>`,p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,L=(d,s,w=3,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const svg=(vb,b,cl='')=>`<svg viewBox="${vb}" class="${cl}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const star=(x,y,R,f,n=5,k=.45)=>p('M'+[...Array(n*2)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/n,q=i%2?R*k:R;return(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('L')+'Z',f);
const tree=(x,y,s,f,tr=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${tr?r(-5,0,10,14,C.brown):''}${p('M0-90L24-52H-24Z M0-66L33-24H-33Z M0-40L42 0H-42Z',f)}</g>`;
const DIFF={kitchen:[[85,44],[292,42],[179,103],[78,160],[360,163]],shop:[[26,53],[268,53],[120,98],[282,95],[146,137],[313,205],[212,223],[300,24]]};
const donut=(x,y,k=1,j=C.red)=>`<g transform="translate(${x} ${y}) scale(${k})">${c(0,0,17,'#c98645')+c(0,-1,14,'#e3a860')+p('M-13-3Q-10-14 0-14T13-3Q8 1 4-2T-4-1 -13-3Z','#fff')+c(0,-7,4.5,j)}</g>`;
function kitchen(d){const J=(x,f,h=28)=>r(x,62-h,22,h,f,'rx="4"')+r(x+3,58-h,16,6,C.brown);
 return r(0,0,400,180,'#2f6f7a')+[...Array(7)].map((_,i)=>r(0,i*28+20,400,1.5,'#3b7f8a')).join('')+r(0,180,400,14,C.cream)+r(0,194,400,66,'#8a4a2f')+[16,146,276].map(x=>r(x,204,108,46,'#a4602f','rx="4"')+r(x+44,222,20,5,C.gold,'rx="2"')).join('')+
 r(20,62,160,7,C.brown)+J(34,C.red)+J(74,d?C.mint:C.gold,36)+J(112,C.pink)+r(148,34,10,28,C.pine)+r(150,24,6,11,C.pine)+
 r(222,16,104,84,C.cream,'rx="4"')+r(229,23,90,70,C.deep)+c(252,46,11,C.cream)+c(258,42,10,C.deep)+(d?'':star(292,42,8,C.gold))+star(300,74,4,C.gold)+star(246,78,3,C.gold)+r(272,23,4,70,C.cream)+
 r(171,172,58,8,C.gold,'rx="3"')+r(197,118,6,56,C.gold)+[15,30,45,60].map(a=>L(`M${200-a} 128Q${200-a} ${128+a*.62} 200 ${128+a*.62}T${200+a} 128`,C.gold,4)).join('')+
 [...Array(9)].map((_,i)=>{const x=140+i*15,t=i===4?98:112,off=d&&i===3;return r(x-3,t,6,i===4?22:18,i%2?C.cream:C.blue)+(off?'':p(`M${x} ${t-14}q6 8 0 13-6-5 0-13z`,C.gold))}).join('')+
 r(26,172,106,8,C.cream,'rx="4"')+donut(48,160)+donut(108,160,1,C.red)+donut(78,160,1,d?C.gold:C.red)+
 r(318,146,36,34,C.red,'rx="4"')+r(318,156,36,6,C.cream)+(d?'':L('M354 152q15 0 15 11t-15 11',C.red,6))+L('M328 138q-5-7 0-13M342 138q-5-7 0-13',C.cream,3,'opacity=".7"')+p('M256 180l6-26h26l6 26z',C.mint)+L('M264 154q11-16 22 0',C.mint,4)}
// חנות עמוסה: 5 מדפים, 8 הבדלים
function shop(d){const it=(e,x,y,z=29,f)=>`<image href="/ic/u${e.codePointAt(0).toString(16)}.svg" width="${z}" height="${z}" transform="translate(${f?x+z:x} ${y})${f?' scale(-1 1)':''}"/>`,
 row=(y,l)=>r(8,y,384,5,C.brown)+r(8,y+5,384,2.5,'#7c4520')+l.map(([x,e,f,z=29])=>it(e,x,y-z,z,f)).join(''),
 books=(x,y,a)=>a.map((f,i)=>r(x+i*6.5,y-[26,22,28,24,27,21][i%6],6,[26,22,28,24,27,21][i%6],f,'rx="1"')+r(x+i*6.5+1,y-16,4,2.5,'#ffffff90')).join(''),
 tag=(x,y,t)=>r(x-2,y-1,32,16,C.cream,'rx="3"')+`<text x="${x+14}" y="${y+11.6}" font-size="13" font-weight="700" text-anchor="middle" fill="${C.ink}" font-family="Rubik,Arial,sans-serif">${t}</text>`;
 return r(0,0,400,260,'#123c4a')+r(8,24,384,216,'#1c5566')+[60,130,200,270,340].map(x=>r(x,24,1.5,216,'#246476')).join('')+
 row(68,[[12,'🚀',d],[41,'🧸'],[72,'🎩'],[102,'🪆'],[161,'🎺'],[191,'🤖'],[222,'🎈'],[287,'🦖'],[318,'🪀'],[348,'🎸']])+books(134,68,['#d8333f','#f2b134','#8fd0b5','#5fa8c4'])+
 c(268,53,14,C.gold)+c(268,53,11,C.cream)+L(d?'M268 53V45M268 53L261 57':'M268 53V45M268 53L275 57',C.ink,2.2)+c(268,53,1.5,C.red)+
 row(110,[[12,'🧦'],[42,'☕'],[71,'🐧'],[143,'🥁'],[173,'🧁'],[204,'🕎',0,31],[238,'🪴'],[268,'🎲'],[298,'🦄'],[329,'🍭'],[359,'🧤']].filter(x=>!d||x[1]!=='🎲'))+books(104,110,['#17655a','#d8333f',d?'#f2b134':'#5fa8c4','#fff3dc','#7a2aa8'])+
 row(152,[[12,'🎨'],[42,'🍩'],[72,'🚂'],[103,'🔔'],[132,d?'🍅':'🍎'],[162,'🎠',0,31],[196,'🐙'],[227,'📻'],[287,'🍪'],[317,'🧩'],[347,'👑']])+r(258,125,27,27,C.gold,'rx="2"')+r(261,128,21,21,'#8fd3e0')+p('M261 149l7-10 5 6 4-4 5 8z',C.pine)+c(276,134,3.5,'#fff')+
 row(194,[[12,'🎷'],[42,'🍫'],[73,'🦉'],[134,'🎁'],[165,'⛄',0,31],[199,'🍯'],[228,'🎻'],[259,'🛸'],[290,'🍬'],[321,'🧣'],[352,'📷',0,31]])+books(105,194,['#5fa8c4','#f7a9a0','#f2b134','#d8333f'])+tag(60,199,'₪20')+tag(182,199,'₪35')+tag(300,199,d?'₪60':'₪50')+
 row(238,[[11,'🎄',0,34],[46,'🎳'],[76,'🛹'],[107,'🐢'],[138,'🥨'],[168,'🎃'],[198,'🚗',d],[230,'🧊',0,26],[258,'🦆'],[288,'🔮'],[318,'🛷',0,31],[352,'🐘',0,32]])+
 r(0,241,400,19,'#e9f4f2')+[30,95,160,240,310,375].map((x,i)=>c(x,246,8+i%3*3,'#fff')).join('')+
 [...Array(10)].map((_,i)=>r(i*40,0,40,18,i%2?C.cream:C.red)+c(i*40+20,18,20,d&&i===7?C.mint:i%2?C.cream:C.red)).join('')+r(0,0,400,5,C.ink,'opacity=".25"')}
const ginger=o=>c(20,36,11,'#fff','stroke="#b9d4d0"')+c(20,18,8.5,'#fff','stroke="#b9d4d0"')+c(17,16,1.3,C.ink)+c(23,16,1.3,C.ink)+(o?p('M20 18l-9 2.5 9 .8z','#ee8a2a'):p('M20 18l9 2.5-9 .8z','#ee8a2a'))+r(12,9,16,2.6,C.ink)+r(15,1,10,9,C.ink)+r(12,25,16,3.4,C.red,'rx="1.7"')+c(20,33,1.3,C.ink)+c(20,39,1.3,C.ink);
const xtree=o=>r(18,1,4,11,C.brown,'rx="1.5"')+r(6,11,28,22,C.blue,'rx="3"')+p('M6 31H34L20 47Z',C.blue)+r(6,11,28,4,C.gold,'rx="2"')+`<text x="20" y="30.5" font-size="16" font-weight="700" text-anchor="middle" fill="${C.cream}" font-family="Rubik,Arial,sans-serif">${o?'ג':'נ'}</text>`;
const santa=()=>r(0,0,300,300,'#1b4f5c')+r(0,232,300,68,'#e9f4f2')+[[28,30],[72,64],[30,104],[268,36],[236,84],[276,128],[70,18]].map(a=>star(a[0],a[1],8,C.gold,4,.3)).join('')+tree(42,244,1,C.pine)+tree(262,250,.8,'#1f7a6c')+c(150,250,66,'#fff')+c(150,136,54,'#fff')+r(96,84,108,12,C.ink,'rx="4"')+r(112,22,76,66,C.ink,'rx="5"')+r(112,66,76,14,C.red)+c(172,60,7,C.gold)+c(130,126,6,C.ink)+c(170,126,6,C.ink)+c(112,146,9,C.pink)+c(188,146,9,C.pink)+p('M148 138l54 10-54 8z','#ee8a2a')+L('M126 160q22 18 46 2',C.ink,4)+r(98,184,104,20,C.red,'rx="10"')+r(166,196,22,56,C.red,'rx="5"')+r(166,236,22,6,C.gold)+c(140,222,6,C.ink)+c(140,250,6,C.ink)+L('M88 226L34 190M34 190l-12-2M34 190l0-14',C.brown,8)+L('M212 226L254 200',C.brown,8)+donut(262,190,1.5);
const orn=([s,k])=>{const f=[C.red,C.gold,C.mint][k];return svg('0 0 60 60',s===0?r(26,5,8,8,C.ink)+c(30,34,21,f)+L('M12 30q18 10 36 0',C.cream,4):s===1?star(30,33,26,f):r(26,46,8,9,C.brown)+p('M30 4L46 26H38L52 47H8L22 26H14Z',f))};
const wreath=a=>svg('0 0 60 60',`<circle cx="30" cy="30" r="19" fill="none" stroke="${C.pine}" stroke-width="11"/>`+[[30,11],[49,30],[30,49],[11,30]].map((q,i)=>c(q[0],q[1],6.5,a.includes(i)?C.gold:'#0b2f2b',a.includes(i)?`stroke="${C.red}" stroke-width="2"`:'')).join(''));
// חידות הציור של מבחן ה-IQ
const hands=(h,m)=>[[h*30+m/2,19,6],[m*6,31,4.5]].map(([a,l,w])=>`<g transform="rotate(${a} 50 50)">${L(`M50 50V${50-l}`,C.ink,w)}</g>`).join('')+c(50,50,4.5,C.red),
 clock=(t,f=C.gold)=>c(50,50,47,f)+c(50,50,40,'#fff')+[...Array(12)].map((_,i)=>`<g transform="rotate(${i*30} 50 50)">${r(i%3?49:48,13,i%3?2:4,i%3?5:8,C.ink,'rx="1"')}</g>`).join('')+(t?hands(...t):`<text x="50" y="69" font-size="54" font-weight="700" text-anchor="middle" fill="${C.red}" font-family="Rubik,Arial,sans-serif">?</text>`),
 PLY=[[1,0],[2,0],[0,1],[1,1],[1,2]],ply=([m,k])=>svg('-4 -4 68 68',`<g transform="rotate(${k*90} 30 30)${m?' translate(60 0) scale(-1 1)':''}">${PLY.map(([x,y])=>r(x*20,y*20,20,20,C.blue)+r(x*20+1.5,y*20+1.5,17,17,'#2f6fb0','rx="3"')).join('')}</g>`),
 im=(e,x,y,z)=>`<image href="/ic/u${e.codePointAt(0).toString(16)}.svg" x="${x-z/2}" y="${y-z}" width="${z}" height="${z}"/>`,
 // מאזניים: מה בצד ימין ומה בצד שמאל
 scale=(a,b)=>p('M72 118h56l-8-10H80z',C.gold)+r(96,52,8,58,C.gold)+r(18,46,164,8,C.gold,'rx="4"')+c(100,50,8,C.red)+[[42,b],[158,a]].map(([x,l])=>L(`M${x} 52L${x-32} 88M${x} 52L${x+32} 88`,'#ffffff90',2)+p(`M${x-38} 88H${x+38}Q${x+30} 104 ${x} 104T${x-38} 88Z`,C.cream)+(l==='?'?`<text x="${x}" y="84" font-size="40" font-weight="700" text-anchor="middle" fill="${C.gold}" font-family="Rubik,Arial,sans-serif">?</text>`:l.map((e,i)=>im(e,x+(i-(l.length-1)/2)*(l.length>2?22:27),89,l.length>2?25:29)).join(''))).join(''),
 BAL=[[['🎁'],['🔔','🔔','🔔']],[['🎄'],['🎁','🔔']],[['🎄','🎁'],'?']],
 cubes=a=>{const w=26,k=15,h=30,o=[];a.forEach((R,y)=>R.forEach((n,x)=>{for(let z=0;z<n;z++)o.push([x,y,z])}));return o.sort((q,s)=>q[0]+q[1]-s[0]-s[1]||q[2]-s[2]).map(([x,y,z])=>{const X=100+(x-y)*w,Y=78+(x+y)*k-z*h,e=`stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"`;return p(`M${X} ${Y}l${w} ${k}-${w} ${k}-${w}-${k}z`,'#ffe28a',e)+p(`M${X-w} ${Y+k}l${w} ${k}v${h}l-${w}-${k}z`,'#f2b134',e)+p(`M${X+w} ${Y+k}l-${w} ${k}v${h}l${w}-${k}z`,'#c98a12',e)}).join('')};
const optArt={orn,wreath,ply,flag:c=>flagArt(c)};
const grid3=(a,f)=>`<div class="g3">${a.map(x=>`<div>${x?f(x):'<b>?</b>'}</div>`).join('')}</div>`;
const cane=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${L('M0 22V-8q0-12 11-12t11 12',C.cream,8)}${L('M0 22V-8q0-12 11-12t11 12',C.red,8,'stroke-dasharray="6 9" stroke-linecap="butt"')}</g>`;
const bell=(x,y)=>p(`M${x-13} ${y+9}q4-4 4-14 1-11 9-11t9 11q0 10 4 14z`,C.gold)+c(x,y+12,4,C.red);
function qArt(a){const k=a?.k;
 if(k==='big')return`<div class="big" dir="${/[א-ת]/.test(a.v)?'rtl':'ltr'}">${a.v}</div>`;
 if(k==='count'){const P=[[40,40,10],[118,30,-20],[196,48,35],[300,34,-10],[360,90,20],[70,118,-35],[160,122,8],[250,110,60],[318,160,-25],[110,205,25],[214,208,-8]];const D2=[[38,38],[112,26],[190,52],[262,28],[352,44],[66,104],[150,116],[232,112],[318,112],[34,180],[128,196],[214,186],[300,204]];return svg('0 0 400 240',r(0,0,400,240,C.pine,'rx="12"')+D2.map(q=>donut(q[0],q[1],1.05)).join('')+[[76,62],[306,68],[190,160],[84,164],[372,180],[264,160],[170,220]].map(q=>c(q[0],q[1],13,'#c98645')+c(q[0]-4,q[1]-4,4,'#e3a860')).join('')+[[226,76],[20,140],[372,102],[254,222],[90,222]].map(q=>star(q[0],q[1],11,C.pink)).join(''),'pic');return svg('0 0 400 240',r(0,0,400,240,C.pine,'rx="12"')+[[80,70],[270,60],[210,160],[40,190],[365,200],[158,72]].map(q=>bell(...q)).join('')+[[230,20],[340,120],[120,160],[280,210],[20,90],[160,215]].map(q=>star(q[0],q[1],11,C.pink)).join('')+P.map(q=>cane(...q)).join(''),'pic')}
 if(k==='m1')return grid3([0,1,2,3,4,5,6,7].map(i=>{const y=i/3|0,x=i%3;return[(2*y+x)%3,(y+x)%3]}).concat([0]),orn);
 if(k==='m2')return grid3([[0,1,2],[1,2,3],[1,2],[0,3],[0,1],[0],[0,1,3],[1,2,3],0],wreath);
 if(k==='eq')return`<div class="eq" dir="ltr">${a.l.map(x=>`<div>${x}</div>`).join('')}</div>`;
 if(k==='clk'){const n=a.a.length+1,m=TV?n:3,w=m*114-14,x=i=>w-100-i%m*114-(i>=m?(m-(n-m))*57:0),y=i=>(i/m|0)*112;return svg(`0 0 ${w} ${y(n-1)+100}`,[...a.a,0].map((t,i)=>`<g transform="translate(${x(i)} ${y(i)})">${clock(t,t?C.gold:C.red)}</g>`+(i%m?p(`M${x(i)+103} 50l8-7v14z`,'#fff',`transform="translate(0 ${y(i)})"`):'')).join(''),'pic')}
 if(k==='mir')return svg('0 0 140 140',r(4,4,132,132,'#7a4522','rx="16"')+r(12,12,116,116,'#cfeaf0','rx="10"')+p('M20 84L84 20H104L20 104Z','#ffffff80')+`<g transform="translate(20 20)">${clock(a.a)}</g>`,'pic');
 if(k==='ply')return`<div class="tl">${ply(a.v)}</div>`;
 if(k==='bal')return svg(TV?'0 38 640 84':'0 38 410 226',BAL.map((b,i)=>`<g transform="translate(${TV?(2-i)*220:[210,0,105][i]} ${TV?0:[0,0,142][i]})">${scale(...b)}</g>`).join(''),'pic');
 if(k==='cub')return svg('16 10 168 178',cubes(a.a),'pic');
 if(k==='flag')return flagArt(a.c,1);
 if(k==='mem')return`<div class="shelf">${a.a.map((x,i)=>`<span class="${i===a.x?S.phase==='q'&&qSub()!=='pre'?'gone':S.phase==='reveal'?'back':'':''}">${x}</span>`).join('')}</div>`;
 if(k==='flash')return S.phase==='q'&&qSub()==='pre'||S.phase==='reveal'?scene('kitchen',0):'<div class="big ico">🙈</div>';
 if(k==='tri')return svg('0 0 200 170',L('M100 8L12 160H188ZM100 8L70 160M100 8L130 160M56 84H144',C.cream,3.5),'pic');
 if(k==='who')return`<div class="who"><i>${av(a.e)}</i><b>${esc(a.n)}</b></div>`;return''}
const scene=(n,d)=>svg('0 0 400 260',n==='kitchen'?kitchen(d):shop(d),'pic');
const marks=(n,s)=>s.map(i=>c(...DIFF[n][i],17,'none',`stroke="#fff" stroke-width="6"`)+c(...DIFF[n][i],17,'none',`stroke="${C.red}" stroke-width="3"`)).join('');
const tile=i=>svg(`${i%3*100} ${(i/3|0)*100} 100 100`,santa());

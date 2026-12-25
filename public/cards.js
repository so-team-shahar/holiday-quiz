// קלפים ואירועים: שם, אייקון, הסבר והדגמה מונפשת. המנוע מגיע מ-how.js
(()=>{
const{cl,at,pop,on,hop,n,T,pic,run,face,mood}=KIND.gh,K='stroke="'+C.ink+'" stroke-width="5" stroke-linejoin="round"',GR='#1f9d5a',
 NM=['דנה','יוסי','רותם','אבי'],CO=['#c2387a','#2f6fc4','#1f8a5a','#d9661a'],
 SH=p('M20 2l16 6v11c0 10-7 16-16 19C11 35 4 29 4 19V8Z','#3f8fe0')+p('M20 2l16 6v11c0 10-7 16-16 19Z','#2f6fc4')+star(20,20,10,C.gold),
 bx=(x,y,f)=>r(x,y+7,18,13,f,'rx="2"')+r(x-2,y+2,22,6,f,'rx="2"')+r(x+7,y+2,4,18,C.cream)+L(`M${x+9} ${y+2}q-7-8-7-2t7 2q7-8 7-2t-7 2`,C.gold,2.6),
 LK=o=>L(o?'M11 19V12a8 8 0 0116-3':'M12 19V13a8 8 0 0116 0V19',C.ink,5)+r(6,18,28,20,C.gold,'rx="5"')+c(20,26,3.6,C.ink)+r(18.5,27,3,7,C.ink),
 arr=(d,h,f)=>L(d,f,5)+p(h,f),
 IC2={shield:SH,double:bx(1,3,C.red)+bx(20,17,'#3f8fe0'),
  mess:c(17,25,13,C.ink)+c(13,21,3.5,'#fff')+L('M25 15q3-7 8-5',C.brown,4)+star(34,9,7,C.red,7)+star(34,9,4,C.gold,7),
  unlock:LK(1)+star(33,8,6,C.red,4),
  regret:c(20,20,17,C.gold)+c(14,16,2.4,C.ink)+c(26,16,2.4,C.ink)+L('M13 29q7-8 14 0',C.ink,3)+p('M9 19q-4 7 0 8 5-1 0-8Z','#3f8fe0'),
  force:bx(10,10,'#3f8fe0')+`<circle cx="20" cy="20" r="16.5" fill="none" stroke="${C.red}" stroke-width="5"/>`+L('M9 9L31 31',C.red,5),
  giveback:bx(17,17,C.red)+arr('M12 33Q3 14 18 9','M15 2L27 8 17 17Z','#3f8fe0'),
  revenge:p('M7 15L3 2l12 6ZM33 15L37 2 25 8Z',C.red)+c(20,22,16,'#8a4fd0')+L('M10 15l7 4M30 15l-7 4',C.ink,3)+c(14,21,2.2,C.ink)+c(26,21,2.2,C.ink)+p('M9 26q11 5 22 0-3 10-11 10T9 26Z','#fff'),
  last:p('M4 32L2 11l10 8 8-14 8 14 10-8-2 21Z',C.gold)+r(4,31,32,6,C.red,'rx="2"')+c(20,24,3.5,C.red)},
 // דמות, מתנה, מנעול, שולחן, זרוע
 man=(k,i,x,s=1,e='',y=120)=>n(k,x,y,`<g transform="scale(${s})">${p('M-62 132Q-62 50 0 50T62 132Z',CO[i],K)+T(0,100,36,NM[i],'#fff')+face(k,i)+e}</g>`),
 MASK=r(-44,-15,88,24,C.ink,'rx="10"')+c(-15,-3,7,'#fff')+c(15,-3,7,'#fff')+c(-15,-3,3,C.ink)+c(15,-3,3,C.ink),
 gift=(k,x,y,f,it,e='')=>n(k,x,y,n(k+'i',0,0,pic(it,0,0,78))+r(-42,-24,84,62,f,K+' rx="6"')+r(-9,-24,18,62,C.cream)+n(k+'l',0,-32,L('M0-10q-30-28-30-8t30 8q30-28 30-8t-30 8',C.cream,9)+r(-49,-12,98,24,f,K+' rx="6"')+r(-9,-10,18,20,C.cream))+e),
 lock=k=>n(k,0,10,L('M-42-28L42 26M42-28L-42 26','#53605e',9,'stroke-dasharray="3 12"')+n(k+'b',0,0,`<g transform="scale(1.5) translate(-20 -22)">${LK(0)}</g>`)+n(k+'o',0,0,`<g transform="scale(1.5) translate(-20 -22)">${LK(1)}</g>`)),
 tbl=(x,w)=>r(x-w/2,398,w,22,C.brown,K+' rx="8"')+r(x-w/2+14,420,16,50,C.brown,K)+r(x+w/2-30,420,16,50,C.brown,K),
 arm=(k,i)=>n(k,0,0,L('',C.ink,32)+L('',CO[i],22)+c(0,0,22,'#f6c9a8',K)),
 // הזרוע נשלחת מ-(x0) אל (x,y), e מ-0 עד 1
 reach=(A,set,k,x0,x,y,e)=>{set(k,1,e>.02?1:0);x0+=x>x0?46:-46;const X=x0+(x-x0)*e,Y=205+(y-205)*e,d=`M${x0} 205Q${(x0+X)/2} ${Y+34} ${X.toFixed(1)} ${Y.toFixed(1)}`,[a,b,f]=A[k].e.children;a.setAttribute('d',d);b.setAttribute('d',d);f.setAttribute('cx',X);f.setAttribute('cy',Y)},
 // פתיחת המתנה בזמן a וסגירה בזמן b
 open=(t,set,k,a=-9,b=99)=>{const e=at(t,a,a+.3)-at(t,b,b+.25);set(k+'l',1,1-e,46*e,-60*e,50*e);set(k+'i',.5+.5*e,on(e,.03),0,-52*e)},
 fly=(t,a,x,y=0,h=70)=>{const e=at(t,a,a+.65);return[x*e,y*e-h*Math.sin(Math.PI*e)]},
 card=(k,s=1.5)=>n('cd',0,0,r(-46,-58,92,116,'#fff',K+' rx="14"')+r(-37,-49,74,98,'#ffe3a0','rx="9"')+`<g transform="translate(-32 -32) scale(1.6)">${IC2[k]}</g>`),
 play=(t,set,a,x,y=115,x0=x)=>set('cd',pop(t,a,.4)*(1-at(t,a+.95,a+1.2))*1.1,1,x0+(x-x0)*at(t,a+.1,a+.5),y-14*hop(t,a,.6),-10+10*pop(t,a,.4)),
 V=n('ok',0,0,c(0,0,34,GR,'stroke="#fff" stroke-width="6"')+L('M-15 1l11 12 20-23','#fff',9)),
 boom=(k,f=C.gold)=>n(k,0,0,star(0,0,100,f,11,.6)+star(0,0,58,'#fff',11,.6)),
 bang=(t,set,k,a,x,y,s=1)=>set(k,s*(.3+.9*at(t,a,a+.2)),on(t,a)*(1-at(t,a+.2,a+.5)),x,y,t*60),
 X=(W,N)=>i=>264+((N-1)/2-i)*Math.min(330,Math.max(528,406*W)/N),
 add=(k,name,short,long,D,N,build,draw,bg='#fff3dc')=>CARD[k]={name,icon:svg('0 0 40 40',r(0,0,40,40,'#fff','rx="10"')+`<g transform="translate(3.4 3.4) scale(.83)">${IC2[k]}</g>`,'ic'),short,long,demo:run(D,'0 34 528 406',W=>r(-2e3,-2e3,5e3,5e3,bg)+n('all',0,0,build(X(W,N),W)),(t,set,W,A)=>draw(t,set,X(W,N),A,W),a=>Math.round(a*20)/20)};

add('shield','קלף מגן','חטפו לכם? החטיפה מתבטלת','ברגע שחוטפים לכם מתנה, מפעילים את המגן והיא נשארת אצלכם. מי שניסה לחטוף חייב לבחור משהו אחר.',5,3,
 x=>man('a',0,x(0))+man('b',1,x(1),1,MASK)+man('d',3,x(2))+gift('g',x(0),365,C.red,'joystick')+gift('h',x(2),365,C.gold,'drum')+arm('m',1)+boom('bo')+n('sh',x(0)-64,352,`<g transform="scale(3.7) translate(-20 -20)">${SH}</g>`),
 (t,set,x,A)=>{open(t,set,'g');open(t,set,'h');const w=x(1)-x(0),v=x(1)-x(2),e=at(t,.35,.8)-at(t,.85,1.25)*.35,q=t<1.35?e:e*(1-at(t,1.35,1.55)),s=at(t,2.35,2.8)-at(t,2.9,3.5);
  set('g',1,1,.35*w*at(t,.85,1.25)*(1-at(t,1.35,1.55)));set('sh',pop(t,1.3)*(1-at(t,4.7,4.9)));bang(t,set,'bo',1.35,x(0)-110,350,.9);
  set('h',1,1,v*at(t,2.9,3.5));reach(A,set,'m',x(1),t<2?x(0)-30:x(2)+30,350,t<2?q:s);mood(set,'a',t>1.4||t<.85);mood(set,'b',!on(t,1.4,3));mood(set,'d',t<2.9);set('b',1,1,t>1.35&&t<1.9?-10*Math.sin(t*50)*(1.9-t):0)});

add('double','קלף שתי מתנות','פותחים שתי מתנות ושומרים את הטובה','בתור שלכם פותחים שתי מתנות עטופות. משאירים את זו שאהבתם, והשנייה עוברת לשולחן.',5,2,
 x=>tbl(x(1),230)+gift('z',x(1),355,C.gold,'drum')+man('a',2,x(0))+gift('g',x(1)+74,355,C.red,'joystick')+gift('h',x(1)-74,355,'#3f8fe0','u1f9c5')+V+card('double'),
 (t,set,x)=>{play(t,set,.25,x(0)-115);const d=x(0)-x(1),[a,b]=fly(t,.95,d-16,32),[q,w]=fly(t,1.15,d+16,32),[u,v]=fly(t,3.1,-d-16,-32);open(t,set,'z',9);open(t,set,'g',2);open(t,set,'h',2);set('g',1+.12*at(t,2.7,3),1,a,b);set('h',1,1,q+u,w+v);set('ok',pop(t,2.7),1,x(0)+92,296);mood(set,'a',1)});

add('mess','קלף הבלגן','מחליפים בין המתנות של שניים אחרים','בכל רגע במשחק, גם לא בתור שלכם, בוחרים שני שחקנים אחרים והמתנות שלהם מתחלפות. מתנות נעולות לא משתתפות.',4.8,3,
 x=>man('a',0,x(0))+man('b',1,x(1))+man('d',3,x(2))+boom('bo',C.red)+gift('g',x(0),365,C.red,'joystick')+gift('h',x(2),365,'#3f8fe0','u1f9c5')+card('mess'),
 (t,set,x)=>{open(t,set,'g');open(t,set,'h');play(t,set,.4,x(1),338);bang(t,set,'bo',1.45,x(1),320,1.6);const d=x(2)-x(0),e=at(t,1.6,2.6),y=Math.sin(Math.PI*e);set('g',1,1,d*e,-70*y,-20*y);set('h',1,1,-d*e,55*y,20*y);mood(set,'a',t<2.4);mood(set,'d',t>2.4);mood(set,'b',1);set('b',1,1,0,t>1.5?-12*Math.abs(Math.sin(t*8)):0)});

add('unlock','קלף הפורץ','משחררים שתי מתנות נעולות בבת אחת','בתור שלכם משחררים 2 מתנות נעולות, כאלה שנחטפו 3 פעמים. שוב אפשר לחטוף אותן, אבל לא אתם באותו תור.',4.3,3,
 x=>man('a',0,x(0))+man('b',2,x(1))+man('d',3,x(2))+[0,2].map(i=>gift('g'+i,x(i),365,i?'#3f8fe0':C.red,i?'drum':'joystick',lock('l'+i))+boom('bo'+i)+n('k'+i,x(1),330,L('M0 0H46M34 0v14M46 0v14',C.ink,17)+L('M0 0H46M34 0v14M46 0v14',C.gold,8)+c(-14,0,18,C.gold,K)+c(-14,0,6,C.ink))).join('')+card('unlock'),
 (t,set,x)=>{play(t,set,.3,x(1),310);mood(set,'b',1);[0,2].forEach(i=>{const w=x(i)-x(1),e=at(t,1.35,1.9),f=at(t,2.3,2.9);open(t,set,'g'+i);mood(set,i?'d':'a',1);set('k'+i,pop(t,1.25,.2)*(1-at(t,2.1,2.3)),1,w*e,45*e);set('l'+i+'b',1,1-on(t,2.05));set('l'+i+'o',1,on(t,2.05));set('l'+i,1,1-f,0,150*f*f,(i?-50:50)*f);bang(t,set,'bo'+i,2.05,x(i),375,1.1);set('g'+i,1+.12*hop(t,2.9,.4)+.08*hop(t,3.5,.4))})});

add('regret','קלף החרטה','לא אהבתם? מחזירים ופותחים אחרת','רגע אחרי שפתחתם מתנה, אפשר להחזיר אותה לשולחן ולפתוח אחרת. עם השנייה כבר נשארים.',5.6,2,
 x=>tbl(x(1),230)+man('a',0,x(0))+gift('g',x(1)+68,355,C.red,'joystick')+gift('h',x(0),390,'#3f8fe0','u1f9c5')+V+card('regret'),
 (t,set,x)=>{const d=x(1)-x(0);open(t,set,'h',.4);open(t,set,'g',3.6);play(t,set,1,x(0)-120,250);const[a,b]=fly(t,2.15,d-68,-35),[q,w]=fly(t,2.8,-d-68,35);set('h',1,1,a,b);set('g',1+.15*at(t,4.1,4.4),1,q,w);set('ok',pop(t,4.2),1,x(0)+66,335);mood(set,'a',!on(t,.7,3.7))});

add('force','קלף איסור חידוש','הבאים בתור לא פותחים, רק חוטפים','מפעילים בתור שלכם. מי שמשחק מיד אחריכם לא יכול לפתוח מתנה חדשה, וחייב לחטוף מתנה פתוחה.',5.4,4,
 x=>tbl(x(1),124)+man('a',0,x(0),.86)+man('b',3,x(2),.86)+man('d',2,x(3),.86)+gift('z',x(1),355,C.gold,'drum')+gift('g',x(3),365,C.red,'joystick')+arm('m',3)+n('no',x(1),352,`<circle r="62" fill="none" stroke="#fff" stroke-width="24"/>`+L('M-42-42L42 42','#fff',24)+`<circle r="62" fill="none" stroke="${C.red}" stroke-width="15"/>`+L('M-42-42L42 42',C.red,15))+card('force'),
 (t,set,x,A)=>{open(t,set,'z',9);open(t,set,'g');play(t,set,.3,x(1),150,x(.4));const d=x(2)-x(3),e=t<2.4?at(t,1.3,1.75)*(1-at(t,1.85,2.1)):at(t,2.8,3.2)-at(t,3.3,3.9);set('no',pop(t,1.75));reach(A,set,'m',x(2),t<2.4?x(1)-20:x(3)+25,345,e);set('g',1,1,d*at(t,3.3,3.9));mood(set,'a',1);mood(set,'b',!on(t,1.85,3.4));mood(set,'d',t<3.4)});

add('giveback','קלף ההחזרה','מישהו מחזיר מתנה ומקבל עטופה שבחרתם','בתור שלכם בוחרים שחקן שמחזיר את המתנה שלו לשולחן. אתם בוחרים בשבילו מתנה עטופה במקומה.',6,3,
 x=>tbl(x(1),190)+gift('z',x(1),355,C.gold,'drum')+man('a',1,x(0))+man('d',0,x(2))+gift('h',x(1)+52,355,'#3f8fe0','u1f9c5')+gift('g',x(2),365,C.red,'joystick')+arm('m',1)+card('giveback'),
 (t,set,x,A)=>{play(t,set,.3,x(1),150,x(.4));const d=x(1)-x(2);open(t,set,'z',9);open(t,set,'g');open(t,set,'h',4.3);const[a,b]=fly(t,1.7,d-52,-10),[q,w]=fly(t,3.3,-d-52,10,60);set('g',1,1,a,b);set('h',1,1,q,w);const e=at(t,2.6,3.1)-at(t,4,4.4);reach(A,set,'m',x(0),x(1)+52+q,350+w,e);mood(set,'a',1);mood(set,'d',t<1.5);set('a',1,1,0,t>4.4?-10*Math.abs(Math.sin(t*9)):0)});

add('revenge','נקמת המפסיד','המקום האחרון עושה 2 החלפות בין חברים','2 תורות לפני הסוף, המקום האחרון בחידון עושה עד 2 החלפות בין מתנות של אחרים. כן, זה אישי.',5.8,4,
 x=>r(x(0)-60,316,120,96,C.red,'rx="16"')+T(x(0),344,36,'מקום','#fff')+T(x(0),382,36,'אחרון','#fff')+man('b',2,x(0),.92,p('M-36-34L-50-82-8-52ZM36-34L50-82 8-52Z',C.red,K)+L('M-32-22l24 12M32-22l-24 12',C.ink,8)+p('M-28 10q28 12 56 0-6 28-28 28T-28 10Z','#fff',K),158)+[[0,1,'joystick',C.red],[1,2,'drum',C.gold],[3,3,'u1f9c5','#3f8fe0']].map(([i,j,it,f])=>man('p'+j,i,x(j),.86)+gift('g'+j,x(j),365,f,it)).join('')+[1,2].map(i=>n('n'+i,x(i+.5),265,c(0,0,36,C.red,'stroke="#fff" stroke-width="6"')+T(0,0,50,i,'#fff'))).join(''),
 (t,set,x)=>{const d=x(2)-x(1),e=at(t,1.1,1.9),f=at(t,2.9,3.7),y=Math.sin(Math.PI*e),z=Math.sin(Math.PI*f);[1,2,3].forEach(i=>open(t,set,'g'+i));set('g1',1,1,d*e+d*f,-80*y-80*z);set('g2',1,1,-d*e,45*y);set('g3',1,1,-d*f,45*z);set('n1',pop(t,.8)*(1-at(t,2.1,2.3)));set('n2',pop(t,2.6)*(1-at(t,3.9,4.1)));set('bh',0);set('bs',0);
  set('b',1+.05*Math.sin(t*22),1,0,-12*Math.abs(Math.sin(t*9)),5*Math.sin(t*11));mood(set,'p1',t<1.6);mood(set,'p2',t<1.6||t>1.6&&t<3.4);mood(set,'p3',t>3.4)},'#d9c2f5');

add('last','המילה האחרונה','מנצחי החידון מחליפים בסוף, אפילו מתנה נעולה','אחרי התור האחרון, מי שניצח בחידון יכול להחליף את המתנה שלו בכל מתנה אחרת. גם אם היא נעולה.',5,2,
 x=>man('a',0,x(0),1,n('cr',0,-44,`<g transform="scale(1.9) translate(-20 -36)">${IC2.last}</g>`),152)+man('d',3,x(1),1,'',152)+gift('g',x(0),385,'#3f8fe0','u1f9c5')+gift('h',x(1),385,C.red,'joystick',lock('l')),
 (t,set,x)=>{const d=x(1)-x(0),e=at(t,1.5,2.5),y=Math.sin(Math.PI*e);open(t,set,'g');open(t,set,'h');set('lo',0);set('l',1,1,0,0,12*Math.sin(t*40)*on(t,.9,1.4));set('cr',1+.15*hop(t,.5,.4)+.15*hop(t,2.8,.4));set('g',1,1,d*e,30*y);set('h',1+.12*at(t,2.6,2.9),1,-d*e,-80*y);mood(set,'a',on(t,2.3)||t<.3);mood(set,'d',t<2.3)});
})();

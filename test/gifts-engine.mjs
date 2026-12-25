// node test/gifts-engine.mjs [מספר משחקים]
import assert from 'node:assert/strict';
import * as E from '../lib/gifts.js';
import * as O from './gifts-old.mjs';
const N=+process.argv[2]||6000,{setup,act,may,viewGift,IDS,LOCK}=E;
let seed=1;const R=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=a=>a[R()*a.length|0];
const mk=(n,cards={},M=E)=>{const ids=[...Array(n)].map((_,i)=>'p'+(i+1)),pl={},re={};ids.forEach(i=>{pl[i]={nick:'n'+i,emoji:'santa'};re[i]='שם '+i});return M.setup(ids,pl,re,cards)};// p1 מנצח, pn אחרון
const wire=g=>JSON.parse(JSON.stringify(g)),core=g=>{const{hist,seq,...r}=wire(g);return r};
const inv=g=>{const own=g.gifts.filter(x=>x.owner).map(x=>x.owner);assert.equal(new Set(own).size,own.length,'שתי מתנות לאדם אחד');assert.equal(g.order.length-g.gifts.length+g.gifts.filter(x=>!x.owner).length,g.order.length-own.length);assert(g.gifts.length<=g.order.length);g.gifts.forEach(x=>assert(x.steals>=0&&x.steals<=LOCK));assert.equal(new Set(g.gifts.map(x=>x.n)).size,g.gifts.length)};
// כל המהלכים החוקיים לפי מה שהלקוח רואה
function moves(v){const m=[],A=v.actor,two=(l,d)=>l.forEach(n=>l.forEach(k=>n<k&&m.push([A,{do:d,n,m:k}])));
 if(v.stage==='revenge'){two(v.sw,'swap');m.push([A,{do:'pass'}])}
 if(v.stage==='last'){v.sw.forEach(n=>m.push([A,{do:'swap',n}]));m.push([A,{do:'pass'}])}
 if(v.stage==='play'){if(v.sub)v.sub.n.forEach(n=>m.push([A,{do:'keep',n}]));else{if(v.wrapped&&!v.must)m.push([A,{do:'open',desc:'x'}]);if(!v.must)v.table.forEach(n=>m.push([A,{do:'take',n}]));v.can.forEach(n=>m.push([A,{do:'steal',n}]))}}
 const prog=m.length;
 for(const u of v.usable){const b=u.by;if(u.id==='mess')m.push([b,{do:'mess',n:u.pick[0],m:u.pick[u.pick.length-1]}]);else if(u.id==='unlock'){m.push([b,{do:'unlock',n:pick(u.pick)}]);if(u.pick[1])m.push([b,{do:'unlock',n:u.pick[0],m:u.pick[1]}])}else if(u.id==='giveback')m.push([b,{do:'giveback',n:pick(u.pick)}]);else m.push([b,{do:u.id}])}
 return{m,prog}}
const T=(name,f)=>{f();console.log('ok  '+name)};
const go=(g,me,a)=>act(g,a,false,me),play=(g,...l)=>l.forEach(([me,a,b])=>assert.equal(go(g,me,typeof a==='string'?{do:a,n:b}:a),true,JSON.stringify([me,a,b,g.actor,g.stage])));
const begin=g=>{assert(act(g,{do:'begin'},true));return g},giftOf=(g,p)=>g.gifts.find(x=>x.owner===p);
const only=(k,by)=>({[k]:by});
const fix=(n,c={})=>{const g=mk(n,c);g.cards={...c};return begin(g)};
// עוזר: כולם פותחים עד תור i
const upto=(g,i)=>{while(g.turn<i&&g.stage==='play'||g.stage==='revenge')play(g,[g.actor,g.stage==='play'?'open':'pass']);return g};

T('הבאג הישן: בתור של המנצח אי אפשר היה לחטוף נעולה, ועכשיו אפשר',()=>{
 const o=mk(4,{},O);O.act(o,{do:'begin'},true);for(let i=0;i<3;i++)O.act(o,{do:'open'},true);o.gifts[0].steals=3;assert.equal(o.actor,'p1');assert.equal(O.canSteal(o,o.gifts[0]),false);assert.equal(O.act(o,{do:'steal',n:1},true),false,'הישן חסם');
 const g=upto(fix(4),3);g.gifts[0].steals=3;assert.equal(g.actor,'p1');assert(viewGift(g).can.includes(1));const v=g.gifts[0].owner;assert(may(g,{do:'steal',n:1},'p1',false));play(g,['p1','steal',1]);assert.equal(g.gifts[0].owner,'p1');assert.equal(g.gifts[0].steals,3);assert.equal(g.actor,v,'מי שנחטף ממשיך את השרשרת');assert(!viewGift(g).can.includes(1));play(g,[v,'steal',2]);assert.equal(g.actor,'p3')});
T('רק המנצח חוטף נעולה',()=>{const g=upto(fix(5),3);g.gifts[0].steals=3;assert.equal(g.actor,'p2');assert(!viewGift(g).can.includes(1));assert.equal(go(g,'p2',{do:'steal',n:1}),false)});
T('שרשרת: מי שנחטף חוטף מתנה אחרת, לא את שלו, בלי הגבלת אורך',()=>{const g=upto(fix(6),4);// p6:1 p5:2 p4:3 p3:4, תור p2
 play(g,['p2','steal',1]);assert.equal(g.actor,'p6');assert.equal(go(g,'p6',{do:'steal',n:1}),false);play(g,['p6','steal',2],['p5','steal',3],['p4','steal',4],['p3','steal',1],['p2','steal',2]);assert.equal(g.chain,6);assert.equal(g.actor,'p6');assert.deepEqual(viewGift(g).can,[3,4]);play(g,['p6','open']);assert.equal(g.turn,5);assert.equal(g.chain,0);assert.deepEqual(g.ban,{})});
T('נעילה אחרי 3 חטיפות',()=>{const g=upto(fix(8),3);for(let i=0;i<3;i++){play(g,[g.actor,'steal',1]);if(i<2){play(g,[g.actor,'open'])}}assert.equal(g.gifts[0].steals,3);assert.equal(g.event.k,'lock');play(g,[g.actor,'open']);assert(!viewGift(g).can.includes(1))});
T('שולחן: מותר לקחת, מסיים שרשרת, ובלי עטופות אין פתיחה',()=>{const g=upto(fix(5,only('double','p2')),3);play(g,['p2',{do:'double',desc:'א',desc2:'ב'}]);assert.equal(g.stage,'play');assert.equal(g.gifts.length,5);assert.equal(go(g,'p2',{do:'open'}),false);assert.equal(go(g,'p2',{do:'steal',n:1}),false);play(g,['p2','keep',5]);let v=viewGift(g);assert.deepEqual(v.table,[4]);assert.equal(v.wrapped,0);assert.equal(go(g,'p1',{do:'open'}),false);play(g,['p1','steal',1],['p5','take',4]);assert.equal(g.stage,'last');inv(g)});
T('מגן: המתנה חוזרת, החוטף בוחר משהו אחר',()=>{const g=upto(fix(5,only('shield','p5')),2);play(g,['p3','steal',1]);assert.equal(viewGift(g).usable[0].id,'shield');assert.equal(go(g,'p4',{do:'shield'}),false);play(g,['p5',{do:'shield'}]);assert.equal(giftOf(g,'p5').n,1);assert.equal(g.gifts[0].steals,0);assert.equal(g.actor,'p3');assert.deepEqual(viewGift(g).can,[2]);assert.equal(g.chain,0);play(g,['p3','steal',2]);assert.equal(viewGift(g).usable.length,0)});
T('מגן מול חטיפה של נעולה בידי המנצח משאיר אותה נעולה',()=>{const g=upto(fix(4,only('shield','p4')),3);g.gifts[0].steals=3;play(g,['p1','steal',1],['p4',{do:'shield'}]);assert.equal(g.gifts[0].steals,3);assert.equal(giftOf(g,'p4').n,1);assert(!viewGift(g).can.includes(1))});
T('מגן לא זמין אחרי שכבר פעלו, ולא כשהמתנה כבר עברה הלאה',()=>{const g=upto(fix(6,only('shield','p6')),2);play(g,['p4','steal',1],['p6','steal',2]);assert.equal(viewGift(g).usable.length,0)});
T('שתי מתנות: דורש 2 עטופות',()=>{const g=upto(fix(5,only('double','p1')),4);assert.equal(viewGift(g).wrapped,1);assert.equal(viewGift(g).usable.length,0);assert.equal(go(g,'p1',{do:'double'}),false)});
T('חרטה: פותחים, מחזירים, פותחים אחרת ונשארים',()=>{const g=fix(4,only('regret','p4'));play(g,['p4',{do:'open',desc:'גרב'}]);assert.equal(g.turn,0);assert.equal(viewGift(g).usable[0].id,'regret');assert.equal(go(g,'p4',{do:'steal',n:1}),false);play(g,['p4',{do:'regret',desc:'ספר'}]);assert.equal(giftOf(g,'p4').desc,'ספר');assert.deepEqual(viewGift(g).table,[1]);assert.equal(g.turn,1);inv(g);
 const h=fix(4,only('regret','p4'));play(h,['p4','open'],['p4','keep']);assert.equal(h.turn,1);assert.equal(giftOf(h,'p4').n,1);assert(!h.used.regret);
 const k=upto(fix(3,only('regret','p1')),2);play(k,['p1','open']);assert.equal(k.stage,'last','בלי עוד עטופה אין שלב החלטה')});
T('איסור חידוש: בתור שלי, והבא חייב לחטוף',()=>{const g=upto(fix(6,only('force','p5')),1);play(g,['p5',{do:'force'}],['p5','open']);assert.equal(g.actor,'p4');assert(viewGift(g).must);assert.equal(go(g,'p4',{do:'open'}),false);play(g,['p4','steal',1]);assert.equal(viewGift(g).must,false);play(g,['p6','open']);assert.equal(viewGift(g).must,false)});
T('איסור חידוש: מיד אחרי התור שלי, כל עוד הבא לא פעל, ולא על השולחן',()=>{const g=upto(fix(7,only('force','p5')),3);g.gifts[0].owner=null;g.gifts[0].owner='p7';play(g);assert.equal(viewGift(g).usable.some(u=>u.id==='force'),true);assert.equal(go(g,'p4',{do:'force'}),false);play(g,['p5',{do:'force'}]);assert(viewGift(g).must);assert.equal(go(g,'p4',{do:'open'}),false);
 const h=upto(fix(7,only('force','p5')),3);play(h,['p4','steal',1]);assert.equal(viewGift(h).usable.length,0)});
T('איסור חידוש: אין מה לחטוף, האיסור יורד',()=>{const g=upto(fix(6,only('force','p5')),2);g.gifts.forEach(x=>x.steals=3);assert.equal(viewGift(g).usable.length,0);g.force=2;assert.equal(viewGift(g).must,false);play(g,['p4','open'])});
T('איסור חידוש ומגן: אחרי ביטול החטיפה עדיין חייבים לחטוף',()=>{const g=upto(fix(6,{force:'p5',shield:'p6'}),1);play(g,['p5',{do:'force'}],['p5','open'],['p4','steal',1],['p6',{do:'shield'}]);assert(viewGift(g).must);assert.deepEqual(viewGift(g).can,[2]);play(g,['p4','steal',2],['p5','open'])});
T('איסור חידוש שהופעל בין חטיפה למגן לא הולך לאיבוד',()=>{const g=upto(fix(6,{force:'p5',shield:'p6'}),1);play(g,['p5','steal',1],['p5',{do:'force'}],['p6',{do:'shield'}],['p5','open']);assert.equal(g.actor,'p4');assert(viewGift(g).must)});
T('פורץ: עד 2 נעולות, הפורץ לא חוטף אותן בתור הזה',()=>{const g=upto(fix(7,only('unlock','p3')),4);g.gifts.slice(0,3).forEach(x=>x.steals=3);assert.equal(go(g,'p3',{do:'unlock'}),false);assert.equal(go(g,'p3',{do:'unlock',n:4}),false);play(g,['p3',{do:'unlock',n:1,m:2}]);assert.deepEqual(g.gifts.map(x=>x.steals),[0,0,3,0]);assert.deepEqual(viewGift(g).can,[4]);play(g,['p3','steal',4]);assert(viewGift(g).can.includes(1));
 const h=upto(fix(7,only('unlock','p3')),4);h.gifts[0].steals=3;play(h,['p3',{do:'unlock',n:1}])});
T('החזרה: המתנה לשולחן, עטופה חדשה לשחקן, והתור ממשיך',()=>{const g=upto(fix(6,only('giveback','p4')),2);g.gifts[1].steals=3;assert.deepEqual(viewGift(g).usable[0].pick,[1]);assert.equal(go(g,'p4',{do:'giveback',n:2}),false);play(g,['p4',{do:'giveback',n:1,desc:'כובע'}]);assert.equal(giftOf(g,'p6').desc,'כובע');assert.equal(g.actor,'p4');assert.deepEqual(viewGift(g).table,[1]);inv(g);play(g,['p4','take',1]);inv(g)});
T('בלגן: בכל רגע, רק מתנות פתוחות של אחרים, לא באמצע החלטה',()=>{const g=upto(fix(6,only('mess','p6')),3);assert.equal(g.actor,'p3');assert.deepEqual(viewGift(g).usable[0].pick,[2,3]);assert.equal(go(g,'p6',{do:'mess',n:1,m:2}),false);assert.equal(go(g,'p6',{do:'mess',n:2,m:2}),false);assert.equal(go(g,'p3',{do:'mess',n:2,m:3}),false);play(g,['p6',{do:'mess',n:2,m:3}]);assert.equal(giftOf(g,'p5').n,3);assert.equal(g.actor,'p3');
 const h=upto(fix(6,{mess:'p6',shield:'p5'}),3);play(h,['p3','steal',2]);assert.deepEqual(viewGift(h).usable.map(u=>u.id),['shield'],'לא מזיזים מתנה שהמגן עוד יכול להחזיר')});
T('בלגן גם בשלב האחרון',()=>{const g=upto(fix(4,only('mess','p4')),4);assert.equal(g.stage,'last');play(g,['p4',{do:'mess',n:2,m:3}]);assert.equal(g.stage,'last')});
T('נקמת המפסיד: 2 תורות לפני הסוף, עד 2 החלפות',()=>{const g=fix(6);while(g.stage==='play')play(g,[g.actor,'open']);assert.equal(g.stage,'revenge');assert.equal(g.turn,4);assert.equal(g.actor,'p6');assert.deepEqual(viewGift(g).sw,[2,3,4]);assert.equal(go(g,'p6',{do:'swap',n:1,m:2}),false);assert.equal(go(g,'p6',{do:'open'}),false);assert.equal(go(g,'p2',{do:'pass'}),false);play(g,['p6',{do:'swap',n:2,m:3}]);assert.equal(g.stage,'revenge');play(g,['p6',{do:'swap',n:3,m:4}]);assert.equal(g.stage,'play');assert.equal(g.actor,'p2');
 const h=fix(5);while(h.stage==='play')play(h,[h.actor,'open']);assert.equal(h.stage,'revenge');play(h,['p5','pass']);assert.equal(h.actor,'p2');
 const k=fix(4);while(k.stage==='play')play(k,[k.actor,'open']);assert.equal(k.stage,'last','פחות מ-5 אין נקמה');
 const l=upto(fix(6),3);l.gifts.forEach(x=>x.steals=3);play(l,[l.actor,'open']);assert.equal(l.stage,'play','אין מה להחליף')});
T('איסור חידוש בזמן הנקמה חל על הבא',()=>{const g=fix(6,only('force','p3'));while(g.stage==='play')play(g,[g.actor,'open']);play(g,['p3',{do:'force'}],['p6','pass']);assert.equal(g.actor,'p2');assert(viewGift(g).must)});
T('המילה האחרונה: גם נעולה, או להישאר',()=>{const g=upto(fix(4),4);g.gifts[0].steals=3;assert.equal(g.stage,'last');assert.equal(go(g,'p1',{do:'swap',n:4}),false);play(g,['p1','swap',1]);assert.equal(g.stage,'done');assert.equal(giftOf(g,'p1').n,1);assert.equal(giftOf(g,'p4').n,4);const h=upto(fix(2),2);play(h,['p1','pass']);assert.equal(h.stage,'done')});
T('חלוקת קלפים שנשארו: ממקום 2 ומטה, לא למנצח ולא לאחרון, עד קלף נוסף אחד',()=>{let g=mk(5,{});assert.deepEqual(new Set(Object.values(g.cards)),new Set(['p2','p3','p4']));assert.equal(Object.keys(g.cards).length,3);g=mk(12,{});assert.equal(Object.keys(g.cards).length,7);assert.deepEqual(Object.values(g.cards).sort(),['p2','p3','p4','p5','p6','p7','p8']);
 g=mk(5,{shield:'p1',mess:'p2',double:'x9'});assert.equal(g.cards.shield,'p1');const c=Object.values(g.cards);assert.equal(c.filter(x=>x==='p2').length,2);assert.equal(c.filter(x=>x==='p3').length,1);assert.equal(c.length,5);assert.equal(g.cards.unlock,'p3','קודם מי שאין לו');assert.deepEqual(mk(2,{}).cards,{});
 g=mk(5,{shield:'p3'});act(g,{do:'remove',id:'p3'},true);assert(g.cards.shield!=='p3');act(g,{do:'undo'},true);assert.equal(g.cards.shield,'p3')});
T('הכנה: רק מארח, הוספה, הסרה וביטול',()=>{const g=mk(3);assert.equal(go(g,'p1',{do:'begin'}),false);assert.equal(go(g,'p1',{do:'remove',id:'p2'}),false);assert(act(g,{do:'add',name:' אבא '},true));assert.equal(g.order.length,4);assert.equal(g.names[g.order[0]].name,'אבא');assert.equal(act(g,{do:'add',name:' '},true),false);assert.equal(go(g,'p1',{do:'undo'}),false);assert(act(g,{do:'undo'},true));assert.deepEqual(g.order,['p3','p2','p1']);assert.equal(Object.keys(g.names).length,3)});
T('הרשאות: רק מי שבתור או בעל הקלף, המארח בשם כולם, ומסך ישן נדחה',()=>{const g=upto(fix(5,only('shield','p5')),1);assert.equal(go(g,'p3',{do:'open'}),false);assert.equal(go(g,null,{do:'open'}),false);assert.equal(act(g,{do:'open',gv:g.seq-1},true),false);assert(act(g,{do:'steal',n:1,gv:g.seq},true));assert(act(g,{do:'shield'},true));assert.equal(g.actor,'p4')});

// סימולציה
let steals=0,st5=0,maxChain=0,acts=0,players=0,used={},dealt={},rev=0,winLocked=0,undos=0,byN={};
for(let k=0;k<N;k++){const n=2+k%19,cards={};for(const c of IDS)if(R()<.7)cards[c]=R()<.1?'gone':'p'+(1+(R()*n|0));let g=wire(mk(n,cards));act(g,{do:'begin'},true);g=wire(g);const pS=[.2,.5,.8,1][k%4];Object.keys(g.cards).forEach(c=>dealt[c]=(dealt[c]||0)+1);
 let i=0,s=0;while(g.stage!=='done'){assert(++i<n*12+60,'לא נגמר');const v=viewGift(g);inv(g);assert(!('hist'in v));
  const{m,prog}=moves(v);assert(prog>0,'מבוי סתום '+JSON.stringify(v));
  // כל מהלך חוקי מתקבל, ומה שלא ברשימה נדחה בלי לשנות דבר
  if(k%41===0){const b=core(g);for(const[me,a]of m){const t=wire(g);assert(go(t,me,a),JSON.stringify([me,a]));inv(t);assert(act(t,{do:'undo'},true));assert.deepEqual(core(t),b);undos++}
   const L=new Set(m.map(x=>JSON.stringify([x[1].do,x[1].n])));for(const x of g.gifts)for(const d of['steal','take'])if(!L.has(JSON.stringify([d,x.n]))){assert.equal(go(g,g.actor,{do:d,n:x.n}),false);if(v.stage==='play'&&d==='steal'&&x.owner&&!v.sub)assert(x.owner===v.actor||v.ban[v.actor]?.includes(x.n)||x.steals>=LOCK&&v.actor!==v.win)}
   for(const c of IDS)if(!v.usable.some(u=>u.id===c))assert.equal(act(g,{do:c,n:1,m:2},true),false);for(const a of[{do:'open',n:99},{do:'swap',n:99,m:99},{do:'keep',n:99},{do:'nope'},{}]){const t=wire(g),c=core(t),q=t.hist.length;if(!act(t,a,true)){assert.deepEqual(core(t),c);assert.equal(t.hist.length,q)}}
   assert.deepEqual(core(g),b)}
  const S=m.filter(x=>x[1].do==='steal'),C=m.slice(prog);let mv=C.length&&R()<.35?pick(C):S.length&&R()<pS?pick(S):pick(m.slice(0,prog).filter(x=>x[1].do!=='steal'));mv||=pick(m);
  const[me,a]=mv,x=g.gifts.find(y=>y.n===a.n),wasLocked=x&&x.steals>=LOCK,b4=core(g);
  assert(may(g,a,me,false));assert(act(g,{...a,gv:g.seq},false,me),JSON.stringify(a));if(a.do==='steal'){s++;if(wasLocked){winLocked++;assert.equal(me,g.order[n-1])}maxChain=Math.max(maxChain,g.chain)}
  if(g.event.k==='revenge'&&a.do!=='swap')rev++;if(IDS.includes(a.do))used[a.do]=(used[a.do]||0)+1;
  if(R()<.08){const h=g.seq;assert(act(g,{do:'undo'},true));assert.deepEqual(core(g),b4);assert.equal(g.seq,h+1);undos++;if(a.do==='steal')s--;if(IDS.includes(a.do))used[a.do]--}
  g=wire(g);acts++}
 inv(g);const own=g.gifts.map(x=>x.owner);assert.equal(g.gifts.length,n);assert.deepEqual([...own].sort(),[...g.order].sort(),'לכל אחד מתנה אחת');
 // ביטול רצוף עד סוף ההיסטוריה
 if(k%25===0){while(g.hist.length){assert(act(g,{do:'undo'},true));inv(g)}undos++}
 steals+=s;players+=n;(byN[n]||=[]).push([pS,s])}
// השוואה למנוע הישן באותה נטייה לחטוף
const sim=(M,n,p)=>{let t=0;for(let k=0;k<120;k++){const g=mk(n,{},M);M.act(g,{do:'begin'},true);let i=0;while(g.stage!=='done'&&i++<999){if(M===E){const v=viewGift(g),{m,prog}=moves(v),S=m.filter(x=>x[1].do==='steal');const mv=m.length>prog&&R()<.35?pick(m.slice(prog)):S.length&&R()<p?pick(S):pick(m.slice(0,prog).filter(x=>x[1].do!=='steal'))||pick(m);act(g,mv[1],true);if(mv[1].do==='steal')t++}
  else{const S=g.gifts.filter(x=>O.canSteal(g,x));if(g.stage!=='play')O.act(g,{do:'pass'},true);else if(S.length&&R()<p){O.act(g,{do:'steal',n:pick(S).n},true);t++}else O.act(g,{do:'open'},true)}}}return(t/120).toFixed(1)};
console.log(`\n${N} משחקים, ${acts} פעולות, ${undos} ביטולים נבדקו. נקמות: ${rev}. חטיפות נעולה בידי המנצח: ${winLocked}. שרשרת הכי ארוכה: ${maxChain}`);
console.log(`ממוצע חטיפות למשחק: ${(steals/N).toFixed(1)}, לשחקן: ${(steals/players).toFixed(2)}`);
console.log('שימוש בקלפים מתוך אלה שחולקו:',Object.fromEntries(IDS.map(c=>[c,Math.round(100*(used[c]||0)/dealt[c])+'%'])));
console.log('חטיפות ישן ← חדש לפי סיכוי לחטוף:');for(const n of[7,12,20])console.log(`  ${n} שחקנים:`,[.3,.5,.7].map(p=>`${p}: ${sim(O,n,p)} ← ${sim(E,n,p)}`).join('  |  '));

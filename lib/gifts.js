// משחק המתנות: פונקציות טהורות על אובייקט g
export const LOCK=3;
// סדר החלוקה של קלפים שאיש לא זכה בהם, ממקום 2 ומטה. קלף שהמנצח לא יכול להפעיל בתור האחרון עובר לאחרים
export const IDS=['unlock','force','giveback','shield','mess','regret','double'];
const nm=(g,i)=>g.names[i]?.name||'?',G=(g,n)=>g.gifts.find(x=>x.n===n),win=g=>g.order[g.order.length-1];
const wrapped=g=>g.order.length-g.gifts.length,pend=(g,x)=>!!g.sub?.n.includes(x.n),holder=(g,k)=>!g.used[k]&&g.cards[k]||null;
const table=g=>g.gifts.filter(x=>!x.owner&&!pend(g,x));
// מתנות של אחרים שמותר להזיז: פתוחות (או נעולות, לפי lk)
const pool=(g,by,lk)=>g.gifts.filter(x=>x.owner&&x.owner!==by&&x.steals>=LOCK===!!lk&&!pend(g,x));
const can=(g,x)=>g.stage==='play'&&!g.sub&&!!x.owner&&x.owner!==g.actor&&!g.ban[g.actor]?.includes(x.n)&&(x.steals<LOCK||g.actor===win(g));
const must=g=>g.force===g.turn&&g.actor===g.order[g.turn]&&g.gifts.some(x=>can(g,x));
function fire(g,k,t,x){const id=Math.max(Date.now(),(g.event?.id||0)+1);g.event={id,k,t,...x};g.evs=[...g.evs.slice(-3),g.event];g.log=[t,...g.log].slice(0,8)}
function deal(g){const c={},o=g.order,P=o.slice(1,-1).reverse();for(const k of IDS)if(o.includes(g.won[k])&&!(o.length>2&&g.won[k]===win(g)&&['force','double','regret'].includes(k)))c[k]=g.won[k];
 const h=Object.values(c),q=[...P.filter(i=>!h.includes(i)),...P.filter(i=>h.includes(i))];for(const k of IDS)if(!c[k]&&q.length)c[k]=q.shift();g.cards=c}
export function setup(rank,players,real,cards){const g={won:{...cards},cards:{},used:{},stage:'setup',order:[...rank].reverse(),names:{},gifts:[],turn:-1,actor:null,chain:0,ban:{},prev:null,sub:null,force:null,acted:false,left:0,log:[],event:null,evs:[],hist:[],seq:0};
 rank.forEach(id=>g.names[id]={name:real[id],nick:players[id].nick,emoji:players[id].emoji});deal(g);return g}
const resume=g=>{g.stage='play';g.actor=g.order[g.turn]};
function next(g){Object.assign(g,{turn:g.turn+1,chain:0,ban:{},prev:null,sub:null,acted:false});const n=g.order.length,z=g.order[0];
 if(g.turn>=n){g.stage='last';g.actor=win(g);return fire(g,'last',`לכולם יש מתנה. ${nm(g,g.actor)}: עוד החלפה אחת, עם כל מתנה, גם נעולה`,{by:g.actor})}
 resume(g);
 if(g.turn===n-2&&n>4&&pool(g,z).length>1){g.stage='revenge';g.actor=z;g.left=2;fire(g,'revenge',`${nm(g,z)}: עד 2 החלפות בין מתנות של אחרים`,{by:z})}}
// אילו קלפים אפשר להפעיל ברגע זה, על ידי מי ועל אילו מתנות
export function usable(g){const o=[],n=g.order.length,P=g.stage==='play',A=g.actor,W=wrapped(g),add=(id,x)=>o.push({id,by:g.cards[id],...x}),mine=k=>P&&!g.sub&&holder(g,k)===A,ns=l=>l.map(x=>x.n);
 const sh=mine('shield')&&g.prev&&G(g,g.prev.n).owner===g.prev.thief;if(sh)add('shield');
 if(mine('double')&&W>1&&!must(g))add('double');
 if(g.sub?.k==='regret')add('regret');
 const f=holder(g,'force'),t=P&&g.order[g.turn]===f?g.turn+1:g.order[g.turn-1]===f&&!g.acted?g.turn:n;
 if(f&&t<n&&(g.stage==='revenge'||P&&(t>g.turn||g.gifts.some(x=>can(g,x)))))add('force',{to:g.order[t]});
 const L=ns(pool(g,null,1));if(mine('unlock')&&L.length)add('unlock',{pick:L});
 const B=ns(pool(g,A));if(mine('giveback')&&W&&B.length)add('giveback',{pick:B});
 const m=holder(g,'mess'),M=ns(pool(g,m)).filter(x=>!sh||x!==g.prev.n);if(m&&(P||g.stage==='last')&&M.length>1)add('mess',{pick:M});
 return o}
const put=(g,owner,d)=>{const n=g.gifts.length+1,x={n,desc:String(d||'').replace(/\s+/g,' ').trim().slice(0,40)||'מתנה '+n,owner,steals:0};g.gifts.push(x);return x};
const ab=(g,x,y)=>`${x.desc} של ${nm(g,x.owner)} עם ${y.desc} של ${nm(g,y.owner)}`,swap=(x,y)=>{[x.owner,y.owner]=[y.owner,x.owner]};
function run(g,a){const d=a.do,A=g.actor,N=nm(g,A),x=G(g,a.n),y=G(g,a.m),st=g.stage;
 if(st==='setup'){
  if(d==='remove'&&g.order.includes(a.id)){g.order=g.order.filter(i=>i!==a.id);deal(g);return true}
  const s=String(a.name||'').trim().slice(0,30);if(d==='add'&&s){const id='g'+g.seq;g.names={...g.names,[id]:{name:s,nick:'',emoji:'🎁'}};g.order=[id,...g.order];deal(g);return true}
  if(d==='begin'&&g.order.length>1){next(g);return true}
  return false}
 if(IDS.includes(d)){const c=usable(g).find(u=>u.id===d);if(!c)return false;const p=n=>c.pick.includes(n),B=nm(g,c.by),card=(t,e)=>{g.used={...g.used,[d]:1};fire(g,'card',t,{card:d,by:c.by,...e})};
  if(d==='shield'){const q=g.prev,z=G(g,q.n);z.owner=A;if(!q.lk)z.steals=Math.max(0,z.steals-1);g.chain--;g.ban[q.thief]=[...g.ban[q.thief]||[],q.n];if(q.force===g.turn)g.force=q.force;g.actor=q.thief;g.prev=null;card(`החטיפה בוטלה: ${z.desc} עדיין אצל ${B}. ${nm(g,q.thief)}, בוחרים משהו אחר`,{to:q.thief})}
  if(d==='double'){const z=[put(g,null,a.desc),put(g,null,a.desc2)];Object.assign(g,{sub:{k:d,n:z.map(i=>i.n)},prev:null,acted:true});card(`נפתחו שתי מתנות: ${z[0].desc} וגם ${z[1].desc}. אחת נשארת אצל ${B}, השנייה עוברת לשולחן`)}
  if(d==='regret'){const z=G(g,g.sub.n[0]);z.owner=null;g.sub=null;const w=put(g,A,a.desc);card(`המתנה הראשונה (${z.desc}) חזרה לשולחן. נפתחה אחרת: ${w.desc}, ואיתה כבר נשארים`);next(g)}
  if(d==='force'){g.force=g.order.indexOf(c.to);card(`${nm(g,c.to)}: אסור לפתוח מתנה. הפעם חייבים לחטוף`,{to:c.to})}
  if(d==='unlock'){const z=[...new Set([a.n,a.m].filter(i=>i!=null))];if(!z.length||!z.every(p))return false;g.ban[A]=[...g.ban[A]||[],...z];card(`נפתח המנעול של ${z.map(n=>{const w=G(g,n);w.steals=0;return w.desc}).join(' וגם של ')}. שוב אפשר לחטוף`)}
  if(d==='giveback'){if(!p(a.n))return false;const v=x.owner;x.owner=null;const w=put(g,v,a.desc);card(`המתנה של ${nm(g,v)} (${x.desc}) עוברת לשולחן, ובמקומה נפתחה: ${w.desc}`,{to:v})}
  if(d==='mess'){if(!p(a.n)||!p(a.m)||x===y)return false;const s=`התחלפו: ${ab(g,x,y)}`;swap(x,y);card(s)}
  return true}
 if(st==='revenge'){if(d==='pass'){resume(g);return true}const l=pool(g,A);if(d!=='swap'||x===y||!l.includes(x)||!l.includes(y))return false;
  fire(g,'swap',`הנקמה של ${N}. התחלפו: ${ab(g,x,y)}`,{by:A,a:x.owner,b:y.owner,n:x.n,m:y.n});swap(x,y);if(!--g.left)resume(g);return true}
 if(st==='last'){const w=g.gifts.find(z=>z.owner===A);if(d==='swap'){if(!x||x===w)return false;fire(g,'swap',`המילה האחרונה של ${N}: ${w.desc} תמורת ${x.desc} של ${nm(g,x.owner)}`,{by:A,a:x.owner,b:A,n:x.n,m:w.n});swap(x,w)}else if(d!=='pass')return false;else fire(g,'keep',`${N}: נשארים עם ${w.desc}`,{by:A});
  g.stage='done';g.actor=null;return true}
 if(st!=='play')return false;
 if(g.sub){if(d!=='keep')return false;if(g.sub.k==='double'){if(!x||!pend(g,x))return false;x.owner=A;fire(g,'keep',`${N}: נשארים עם ${x.desc}`,{by:A,n:x.n})}next(g);return true}
 if(d==='open'){if(must(g)||wrapped(g)<1)return false;const z=put(g,A,a.desc);g.prev=null;g.acted=true;fire(g,'open',`${N}: נפתחה מתנה, ${z.desc}`,{by:A,n:z.n});
  if(holder(g,'regret')===A&&wrapped(g))g.sub={k:'regret',n:[z.n]};else next(g);return true}
 if(d==='take'){if(must(g)||!x||x.owner)return false;x.owner=A;fire(g,'take',`מהשולחן אל ${N}: ${x.desc}`,{by:A,n:x.n});next(g);return true}
 if(d==='steal'&&x&&can(g,x)){const v=x.owner,lk=x.steals>=LOCK;x.owner=A;if(!lk)x.steals++;g.chain++;g.ban[v]=[...g.ban[v]||[],x.n];g.prev={thief:A,n:x.n,lk,force:g.force};g.force=g.force===g.turn?null:g.force;g.actor=v;g.acted=true;const z=!lk&&x.steals>=LOCK;
  fire(g,z?'lock':'steal',`חטיפה! ${x.desc}: מ${nm(g,v)} אל ${N}${z?'. המתנה ננעלה':''}`,{from:v,to:A,n:x.n,s:x.steals,chain:g.chain});return true}
 return false}
// מי רשאי לבקש: המארח הכול, בעל קלף את הקלף שלו, ומי שבתור את השאר
export const may=(g,a,me,isHost)=>!!isHost||!!me&&!['setup','done'].includes(g.stage)&&a.do!=='undo'&&me===(IDS.includes(a.do)?g.cards[a.do]:g.actor);
// בהיסטוריה נשמרים רק השדות שהשתנו. gv מונע לחיצה על מסך ישן
export function act(g,a,isHost,me){if(!may(g,a,me,isHost)||a.gv!=null&&a.gv!==g.seq)return false;
 if(a.do==='undo'){if(!g.hist.length)return false;Object.assign(g,g.hist.pop());g.seq++;return true}
 const b={};for(const k in g)if(k!=='hist'&&k!=='seq')b[k]=JSON.stringify(g[k]);
 if(!run(g,a))return false;const h={};for(const k in b)if(JSON.stringify(g[k])!==b[k])h[k]=JSON.parse(b[k]);
 g.hist.push(h);if(g.hist.length>20)g.hist.shift();g.seq++;return true}
export function viewGift(g){const{hist,won,...r}=g;return{...r,undo:hist.length,win:win(g),wrapped:wrapped(g),table:table(g).map(x=>x.n),can:g.gifts.filter(x=>can(g,x)).map(x=>x.n),must:must(g),usable:usable(g),sw:g.stage==='revenge'?pool(g,g.actor).map(x=>x.n):g.stage==='last'?g.gifts.filter(x=>x.owner!==g.actor).map(x=>x.n):[]}}

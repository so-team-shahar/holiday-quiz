// משחק המתנות: פונקציות טהורות על אובייקט g
const say=(g,t)=>{g.log.unshift(t);g.log.length=Math.min(g.log.length,8)};
const nm=(g,id)=>g.names[id]?.name||'?';
export const LOCK=3,CHAIN=3;
export function setup(rank,players,real,cards={}){const g={cards,stage:'setup',order:[...rank].reverse(),names:{},gifts:[],turn:0,actor:null,chain:0,ban:[],log:[],hist:[]};
 rank.forEach(id=>g.names[id]={name:real[id],nick:players[id].nick,emoji:players[id].emoji});return g}
// קלף שאיש לא זכה בו, או שבעליו לא משתתף, עובר למקום 2 (מגן) או 3 (שתי מתנות)
export const perks=g=>{const o=g.order,n=o.length,p={},c=g.cards||{},add=(i,k)=>i&&(p[i]||=[]).push(k),who=(k,b)=>o.includes(c[k])?c[k]:b;if(n>1){add(o[n-1],'last')}if(!g.messUsed)add(who('mess',n>3&&o[0]),'mess');if(!g.shieldUsed)add(who('shield',n>3&&o[n-2]),'shield');if(!g.doubleUsed)add(who('double',n>4&&o[n-3]),'double');return p};
export const messOf=g=>Object.entries(perks(g)).find(([,v])=>v.includes('mess'))?.[0];
const has=(g,k)=>!!perks(g)[g.actor]?.includes(k);
function begin(g){g.actor=g.order[g.turn];g.chain=0;g.ban=[];g.prev=null;g.freeze=false}
function endTurn(g){g.turn++;if(g.turn>=g.order.length){g.stage='last';g.actor=g.order[g.order.length-1];g.chain=0;g.ban=[];g.prev=null;g.freeze=false}else begin(g)}
export const canSteal=(g,x)=>g.stage==='play'&&!g.freeze&&g.chain<CHAIN&&x.owner!==g.actor&&x.steals<LOCK&&!g.ban.includes(x.n);
export function act(g,a,isHost){
 const snap=()=>{const{hist,...r}=g;g.hist.push(JSON.stringify(r));if(g.hist.length>12)g.hist.shift()};
 const x=g.gifts.find(y=>y.n===a.n),me=nm(g,g.actor);
 if(a.do==='undo'){if(!isHost||!g.hist.length)return false;const h=g.hist,p=JSON.parse(h.pop());Object.keys(g).forEach(k=>delete g[k]);Object.assign(g,p,{hist:h});return true}
 if(g.stage==='setup'){if(!isHost)return false;
  if(a.do==='remove'){g.order=g.order.filter(i=>i!==a.id);return true}
  if(a.do==='add'&&a.name){const id='g'+Date.now().toString(36);g.names[id]={name:String(a.name).slice(0,30),nick:'',emoji:'🎁'};g.order.unshift(id);return true}
  if(a.do==='begin'&&g.order.length>1){g.stage='play';g.turn=0;begin(g);return true}
  return false}
 if(a.do==='mess'&&(g.stage==='play'||g.stage==='last')){const p=messOf(g),y=g.gifts.find(z=>z.n===a.m);if(!p||!x||!y||x===y||[x,y].some(z=>z.owner===p||z.steals>=LOCK||z.n===g.prev?.n))return false;snap();const A=nm(g,x.owner),B=nm(g,y.owner);[x.owner,y.owner]=[y.owner,x.owner];g.messUsed=true;g.event={t:`${nm(g,p)} עושה בלגן: ${A} ו${B} מחליפים מתנות`,id:Date.now()};say(g,`בלגן! ${x.desc} ו${y.desc} החליפו ידיים, באדיבות ${nm(g,p)}`);return true}
 if(a.do==='open'&&g.stage==='play'){snap();const n=g.gifts.length+1,d=String(a.desc||'').trim().slice(0,40)||'מתנה '+n;g.gifts.push({n,desc:d,owner:g.actor,steals:0});if(has(g,'double'))g.doubleUsed=true;say(g,`${me}: נפתחה מתנה, ${d}`);endTurn(g);return true}
 if(a.do==='steal'&&x&&canSteal(g,x)){snap();const v=x.owner,th=g.actor;x.owner=th;x.steals++;g.chain++;g.ban.push(x.n);g.prev={thief:th,n:x.n};g.actor=v;say(g,`גניבה! ${x.desc} עוברת מ${nm(g,v)} אל ${me}${x.steals>=LOCK?'. המתנה ננעלה!':''}`);return true}
 if(a.do==='shield'&&g.prev&&has(g,'shield')){snap();const y=g.gifts.find(z=>z.n===g.prev.n);y.owner=g.actor;y.steals--;g.shieldUsed=true;g.actor=g.prev.thief;g.prev=null;say(g,`מגן! ${y.desc} חוזרת אל ${me}`);return true}
 if((g.stage==='revenge'||g.stage==='last')&&(a.do==='swap'||a.do==='pass')){
  if(a.do==='swap'){if(!x||x.owner===g.actor||(g.stage==='revenge'&&x.steals>=LOCK))return false;snap();const mine=g.gifts.find(y=>y.owner===g.actor),v=x.owner;x.owner=g.actor;mine.owner=v;say(g,`החלפה בין ${me} ל${nm(g,v)}: ${mine.desc} תמורת ${x.desc}`)}
  else{snap();say(g,`${me}: נשארים עם מה שיש`)}
  if(g.stage==='revenge'){g.stage='last';g.actor=g.order[g.order.length-1]}else{g.stage='done';g.actor=null}
  return true}
 return false}

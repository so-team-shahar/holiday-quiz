import crypto from 'node:crypto';
import QR from 'qrcode';
import * as blob from '@vercel/blob';
import {ROUNDS,Q,FLOW,RAW,pub,points} from '../lib/questions.js';
import {setup,act,may,viewGift} from '../lib/gifts.js';
const PIN='1289',LEAD=+process.env.LEAD||0,A={access:'private'};
const mem=globalThis.__mem||(process.env.LOCAL?(globalThis.__mem=new Map()):null);
let cache=null,lists={},etagN=0;
const enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),dec=s=>JSON.parse(Buffer.from(s,'base64url').toString());
async function read(fresh){
 if(!fresh&&cache&&Date.now()-cache.at<500)return cache;
 let s=null,etag=null;
 if(mem){const m=mem.get('state');if(m){s=JSON.parse(m.b);etag=m.e}}
 else{if(fresh)etag=await blob.head('state.json').then(h=>h.etag,()=>null);const r=await blob.get('state.json',{...A,useCache:false});if(r&&r.statusCode===200)s=JSON.parse(await new Response(r.stream).text())}
 return cache={s,etag,at:Date.now()}}
async function write(s,etag){const b=JSON.stringify(s);
 if(mem){const m=mem.get('state');if((m?.e||null)!==etag)throw Object.assign(new Error('x'),{conflict:1});etag='e'+(++etagN);mem.set('state',{b,e:etag})}
 else{const r=await blob.put('state.json',b,{...A,allowOverwrite:true,contentType:'application/json',...(etag?{ifMatch:etag}:{})});etag=r.etag}
 cache={s,etag,at:Date.now()}}
async function mark(p){if(mem)mem.set(p,{b:'1'});else await blob.put(p,'1',{...A,allowOverwrite:true,ttlDays:3})}
async function ls(prefix,age=0){const c=lists[prefix];if(c&&Date.now()-c.at<age)return c.v;let v;
 if(mem)v=[...mem.keys()].filter(k=>k.startsWith(prefix)).sort();else v=(await blob.list({prefix,limit:1000})).blobs.map(b=>b.pathname);
 v=v.map(p=>p.slice(prefix.length));if(Object.keys(lists).length>60)lists={};lists[prefix]={at:Date.now(),v};return v}
let icC=null;async function icons(){if(icC)return icC;if(mem)return mem.get('icons');const r=await blob.get('assets/av.json',{...A}).catch(()=>null);return icC=r?.statusCode===200?JSON.parse(await new Response(r.stream).text()):null}
const fresh=()=>({sid:crypto.randomBytes(4).toString('hex'),v:0,phase:'lobby',step:-1,players:{},real:{},kicked:[],auto:true,flow:FLOW,dyn:{},phaseAt:Date.now()});
// טיימר לבחירת מתנה: שייך למי שבתור עכשיו, ונעלם ברגע שנבחרה מתנה
const gk=g=>[g.stage,g.turn,g.actor,g.chain,g.left].join();
async function update(fn){for(let i=0;i<6;i++){const c=await read(true);const s=c.s?structuredClone(c.s):fresh();const r=await fn(s);if(r===false)return s;s.v++;
  try{await write(s,c.etag);return s}catch(e){if(!e.conflict&&!(e instanceof blob.BlobPreconditionFailedError))throw e;await new Promise(r=>setTimeout(r,60+Math.random()*150))}}
 throw new Error('busy')}
async function joined(s,age){const o={};for(const f of await ls(s.sid+'/p/',age)){const[id,ts,d]=f.split('.');if(s.kicked.includes(id))continue;if(!o[id]||+ts>o[id].ts)o[id]={ts:+ts,...dec(d)}}return o}
async function merge(s){const j=await joined(s);for(const id in j){s.real[id]=j[id].name;s.players[id]={score:0,streak:0,ms:0,...s.players[id],nick:j[id].nick,emoji:j[id].emoji}}}
const rank=s=>Object.keys(s.players).sort((a,b)=>s.players[b].score-s.players[a].score||s.players[a].ms-s.players[b].ms);
const def=(s,k)=>Q[k]||s.dyn[k];
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// הסבר לפני כל משימה: ארוך בפעם הראשונה, קצר בחזרות
function startQ(s){const d=def(s,s.flow[s.step].k),n=(s.seen||={})[d.kind]=(s.seen[d.kind]||0)+1;s.phase='q';s.phaseAt=Date.now();s.startAt=Date.now()+(LEAD||(n<2?(RAW.includes(d.type)?10000:8000):d.kind==='choice'||d.kind==='tf'?3200:4500)+(s.onCard?.length?1500:0))}
const pod=(s,l,n)=>l.forEach(i=>(s.pod||={})[i]=(s.pod[i]||0)+n);
async function enter(s,i){s.step=i;s.phaseAt=Date.now();const f=s.flow[i];await merge(s);delete s.res;
 if(f.t==='intro'){const r=ROUNDS[f.r];
  if(r.who){const ids=Object.keys(s.players);if(ids.length<4)return enter(s,i+1);
   const rk=rank(s),pd=s.pod||{},g=id=>pd[id]&&rk.indexOf(id)>2?0:rk.indexOf(id)<3?1:2,add=shuf(rk.slice(1)).sort((a,b)=>g(a)-g(b)||(pd[b]||0)-(pd[a]||0)).slice(0,ids.length<6?2:3).map((id,n)=>{const k='who'+n,o=shuf([id,...shuf(ids.filter(x=>x!==id)).slice(0,3)]);s.dyn[k]={type:'choice',kind:'who',pre:0,mult:1,k,r:f.r,t:20,who:id,q:'מי מסתתר מאחורי הכינוי?',art:{k:'who',e:s.players[id].emoji,n:s.players[id].nick},opts:o.map(x=>s.real[x]),ans:o.indexOf(id),info:s.real[id]+', נחשפת.'};return{t:'q',k}});
   s.flow=[...s.flow.slice(0,i+1),...add,...s.flow.slice(i+1).filter(x=>!/^who/.test(x.k||''))]}
  s.phase='intro'}
 else if(f.t==='q'){const c=def(s,f.k).card;s.onCard=[...(s.carry||[]),...(c?[c]:[])];if(c)s.phase='card';else startQ(s)}
 else if(f.t==='board'){s.prevRank=s.curRank;s.curRank=rank(s);pod(s,s.curRank.slice(0,3),3);s.phase='board'}
 else if(f.t==='unmask'){s.phase='unmask';s.open=0;s.final=rank(s)}
 else{s.phase='gifts';s.final||=rank(s);s.gift||=setup(s.final,s.players,s.real,s.cards)}}
async function reveal(s){const k=s.flow[s.step].k,d=def(s,k);await merge(s);const got={};
 for(const f of await ls(`${s.sid}/a/${k}/`)){const[id,x]=f.split('.');if(s.players[id]&&!got[id])got[id]=dec(x)}
 const dist=d.opts?d.opts.map(()=>0):null,top=[],raw=RAW.includes(d.type),best=raw?Math.max(0,...Object.values(got).map(g=>+g.v||0)):0;let wrong=0,ok=0;
 for(const id in s.players){const p=s.players[id],g=got[id];p.was=p.score;
  if(d.who===id)continue;
  if(!g){p.streak=0;p.last={p:0,miss:1};continue}
  const ms=Math.max(0,Math.min(d.t*1000,+g.ms||0)),r=points(d,g.v,ms,best);if(dist&&dist[g.v]!=null)dist[g.v]++;
  p.streak=r.ok?p.streak+1:0;let pt=r.p;const bonus=r.ok?Math.min(4,p.streak-1)*50:0;pt=(pt+bonus)*d.mult;
  p.score+=pt;p.ms+=ms;p.last={p:pt,ok:r.ok,f:r.f,ms,bonus,v:d.type==='slider'||raw?+g.v||0:undefined};r.ok?ok++:wrong++;if(pt)top.push([id,pt])}
 if(d.who&&s.players[d.who]){const p=s.players[d.who],pt=Math.min(1000,wrong*150);p.score+=pt;p.last={p:pt,fool:wrong};if(pt)top.push([d.who,pt])}
 // קלף הולך לתשובה הטובה והמהירה ביותר, קלף אחד לאדם. בלי זוכה הוא עובר לשאלה הבאה
 s.cards||={};const won=[];s.carry=[];for(const c of s.onCard||[]){const w=Object.keys(got).filter(id=>id!==d.who&&s.players[id].last?.f>0&&!Object.values(s.cards).includes(id)).sort((a,b)=>s.players[b].last.f-s.players[a].last.f||s.players[a].last.ms-s.players[b].last.ms)[0];if(w)s.cards[c]=w;else s.carry.push(c);won.push([c,w||null])}
 s.res={won,dist,...(d.type==='map'?{pins:Object.keys(got).filter(i=>got[i].v&&s.players[i]).map(i=>({id:i,x:+got[i].v.x||0,y:+got[i].v.y||0,ok:!!s.players[i].last.ok}))}:{}),ok,n:Object.keys(got).length,top:top.sort((a,b)=>b[1]-a[1]).slice(0,3)};pod(s,s.res.top.map(t=>t[0]),1);s.phase='reveal';s.phaseAt=Date.now()}
async function view(s,host,me,ctl){const now=Date.now();if(!s)s=fresh();
 const j=s.phase==='lobby'?await joined(s,700):null;
 const P={};for(const id in(j||s.players)){const p=(j||s.players)[id];P[id]={nick:p.nick,emoji:p.emoji,score:p.score||0,was:p.was,streak:p.streak||0,last:p.last}}
 const f=s.flow[s.step],o={cards:s.cards||{},now,sid:s.sid,v:s.v,phase:s.phase,step:s.step,players:P,auto:s.auto,host,...(host?{vol:s.vol??100,mas:s.mas??100}:{}),av:s.av,phaseAt:s.phaseAt};
 const wh=x=>/^who/.test(x.k||''),qs=s.flow.filter(x=>x.t==='q'&&!wh(x));if(s.step>=0){o.qof=qs.length;o.qn=s.flow.slice(0,s.step+1).filter(x=>qs.includes(x)).length;if(f&&wh(f)){const w=s.flow.filter(wh);o.bonus=[w.indexOf(f)+1,w.length]}}
 if(host&&!ctl)o.emo=await emos(s);
 if(f?.r!=null)o.round={...ROUNDS[f.r],q:undefined,i:f.r,of:ROUNDS.length};
 o.rof=ROUNDS.filter(r=>!r.who).length;if(f?.t==='q'){const d=def(s,f.k),open=s.phase==='reveal';o.q=pub(d,open);if(o.q.who&&o.q.who!==me&&!open&&!host)delete o.q.who;o.rname=ROUNDS[d.r].name;o.ri=d.r;o.startAt=s.startAt;o.onCard=s.onCard||[];o.res=s.res;
  if(host&&s.phase==='q')o.answered=[...new Set((await ls(`${s.sid}/a/${f.k}/`,600)).map(x=>x.split('.')[0]))]}
 if(s.phase!=='lobby')o.rank=rank(s);if(s.phase==='board')o.prev=s.prevRank;if(s.phase==='q'&&s.nudge?.step===s.step)o.nudge=s.nudge;
 if(ctl&&s.step>=0){if(f?.t==='q')o.key=keyT(def(s,f.k));const x=s.flow.slice(s.step+1).find(x=>x.t!=='board');if(x)o.next=x.t==='intro'?{t:'intro',r:ROUNDS[x.r].name,sub:ROUNDS[x.r].sub}:x.t==='q'?(d=>({t:'q',kind:d.kind,q:d.q,q2:d.q2,card:d.card,sec:d.t,key:keyT(d)}))(def(s,x.k)):{t:x.t}}
 if(s.phase==='unmask'){const n=s.final.length;o.open=s.open;o.gf=s.flow.at(-1).t==='gifts';o.final=s.final.map((id,i)=>i>=n-s.open?{id,i,name:s.real[id],nick:P[id]?.nick,emoji:P[id]?.emoji,score:P[id]?.score}:{i})
  ;delete o.players;delete o.rank}
 if(s.phase==='gifts'&&s.gift){o.gift=viewGift(s.gift);if(s.gt?.k===gk(s.gift))o.gt=s.gt.end}
 if(me){const p=(j||s.players)[me]||(j?null:(await joined(s,1500))[me]);if(p){o.me={id:me,nick:p.nick,emoji:p.emoji};if(s.phase==='unmask'){o.me.pos=s.final.indexOf(me);o.me.score=s.players[me]?.score}}}
 return o}
const keyT=d=>d.who?'השם ייחשף על המסך הגדול':d.optk?'אפשרות '+(d.ans+1):d.opts?d.opts[d.ans]:d.type==='order'?d.ans.map(i=>d.items[i]).join(' ← '):d.type==='slider'?String(d.ans):RAW.includes(d.type)?'אין תשובה. התוצאה הגבוהה מנצחת':d.type==='map'?'מסומן על המפה בחשיפה':d.word||d.info;
// אימוג׳ים שהשחקנים שולחים למסך הגדול
const emoM=[];async function emos(s){const t=Date.now(),B=t/2e4|0,o={};for(const b of t%2e4<3500?[B-1,B]:[B])for(const x of await ls(`${s.sid}/e/${b}/`,800)){const[a,id,e]=x.split('.');o[a+id]={t:+a,id,x:+e}}for(const e of emoM)o[e.t+e.id]=e;return Object.values(o).filter(e=>t-e.t<6000)}
// מזהה שחקן מהמכשיר, או מאסימון חתום שניתן בחיבור מחדש ממכשיר אחר
const sign=id=>crypto.createHmac('sha256','xmas-'+(process.env.BLOB_STORE_ID||'dev')).update(id).digest('hex').slice(0,24);
const who=t=>{const[a,id,g]=t.split('~');return a==='R'&&g&&g===sign(id)?id:crypto.createHash('sha256').update(t).digest('hex').slice(0,10)};
const norm=x=>T(x,30).toLowerCase().replace(/["'׳״.-]/g,'');
const T=(x,n)=>String(x||'').replace(/\s+/g,' ').trim().slice(0,n);
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 try{const u=new URL(req.url,'http://x');
  if(u.searchParams.has('qr')){res.setHeader('Content-Type','image/svg+xml');return res.end(await QR.toString(u.searchParams.get('qr').slice(0,200),{type:'svg',margin:1,color:{dark:'#0b2523',light:'#fff3dc'}}))}
  if(u.searchParams.has('snds')||u.searchParams.has('snd')){const P='assets/snd/',n=u.searchParams.get('snd'),J=(o,c=200)=>{res.statusCode=c;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))};if(u.searchParams.get('h')!==PIN)return J({err:'pin'},403);
   const all=async()=>mem?[...mem.keys()].filter(k=>k.startsWith(P)):(await blob.list({prefix:P,limit:300})).blobs.map(b=>b.pathname);
   if(!n){if(req.method==='DELETE'){const l=await all();if(mem)l.forEach(k=>mem.delete(k));else if(l.length)await blob.del(l);return J({ok:1})}return J({l:(await all()).map(k=>Buffer.from(k.slice(P.length),'base64url').toString())})}
   const key=P+Buffer.from(n).toString('base64url');
   if(req.method==='POST'){let d=mem?null:req.body;if(!Buffer.isBuffer(d)){const c=[];for await(const x of req)c.push(x);d=Buffer.concat(c)}if(d.length<300||n.length>120||!/\.(mp3|wav|m4a|ogg|aac)$/i.test(n))return J({err:'קובץ לא תקין'},400);if(mem)mem.set(key,{b:d});else await blob.put(key,d,{...A,allowOverwrite:true,contentType:'audio/mpeg'});return J({ok:d.length})}
   let d;if(mem)d=mem.get(key)?.b;else{const r=await blob.get(key,{...A});if(r?.statusCode===200)d=Buffer.from(await new Response(r.stream).arrayBuffer())}if(!d)return J({err:'אין'},404);res.setHeader('Content-Type','audio/mpeg');return res.end(d)}
  if(u.searchParams.has('ic')){const x=(await icons())?.[u.searchParams.get('ic')];if(!x){res.statusCode=404;return res.end()}res.setHeader('Cache-Control','public, max-age=86400, s-maxage=86400');res.setHeader('Content-Type','image/svg+xml');res.setHeader('Content-Security-Policy',"script-src 'none'");return res.end(x)}
  let b={};if(req.method==='POST'){let t='';if(req.body!==undefined)b=typeof req.body==='string'?JSON.parse(req.body):req.body;else{for await(const c of req)t+=c;b=JSON.parse(t||'{}')}}
  const tok=b.me||u.searchParams.get('me'),pin=b.h||u.searchParams.get('h'),host=pin===PIN,me=tok?who(String(tok)):null;
  const send=(o,c=200)=>{res.statusCode=c;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))};
  let s=(await read()).s;
  if(pin&&!host)return send({err:'pin'},403);
  if(!s)s=await update(()=>true);
  if(b.a){
   if(b.a==='join'){const d={name:T(b.name,30),nick:T(b.nick,16),emoji:T(b.emoji,20)};if(!me||!d.name||!d.nick)return send({err:'חסר שם או כינוי'},400);
    s=(await read(true)).s;if(s.kicked.includes(me))return send({err:'המארח הסיר אותך מהמשחק'},403);await mark(`${s.sid}/p/${me}.${Date.now()}.${enc(d)}`);lists={}}
   else if(b.a==='recover'){const j=await joined((await read(true)).s),n=norm(b.name);let m=n?Object.keys(j).filter(i=>norm(j[i].name)===n):[];const many=m.length>1;if(many)m=m.filter(i=>norm(j[i].nick)===norm(b.nick));if(m.length!==1)return send({err:many?'יש כמה שחקנים בשם הזה, כתבו גם את הכינוי':'לא מצאנו שחקן בשם הזה. כתבו אותו בדיוק כמו בהצטרפות'},404);return send({tok:'R~'+m[0]+'~'+sign(m[0])})}
   else if(b.a==='ans'){const f=s.flow[s.step];if(f?.k!==b.k||s.phase!=='q')s=(await read(true)).s;if(s.flow[s.step]?.k!==b.k||s.phase!=='q')return send({err:'late'},409);await mark(`${s.sid}/a/${b.k}/${me}.${enc({v:b.v,ms:Math.round(+b.ms||0)})}`)}
   else if(b.a==='gift'){s=await update(s=>{if(s.phase!=='gifts'||!s.gift||!may(s.gift,b,me,host))return false;return act(s.gift,b,host,me)})}
   else if(b.a==='emo'){const x=b.x|0;if(!me||!s.players[me]&&!(await joined(s,1500))[me]||x<0||x>11)return send({err:'x'},400);const t=Date.now();emoM.push({t,id:me,x});if(emoM.length>80)emoM.splice(0,40);await mark(`${s.sid}/e/${t/2e4|0}/${t}.${me}.${x}`)}
   else if(!host)return send({err:'pin'},403);
   else if(b.a==='more')s=await update(s=>{if(s.phase!=='q'||Date.now()>s.startAt)return false;s.startAt=Math.max(s.startAt,Date.now())+8000});
   else if(b.a==='next')s=await update(async s=>{if(b.step!==s.step||b.phase!==s.phase||(b.open!=null&&b.open!==s.open))return false;
     if(s.phase==='card')return startQ(s);if(s.phase==='q'){if(Date.now()<s.startAt-600&&!b.end){s.startAt=Date.now()+500;return}const d=def(s,s.flow[s.step].k),e=s.startAt+d.pre+d.t*1000-Date.now();if(!b.end&&d.type!=='choice'&&e>3200&&(await ls(`${s.sid}/a/${d.k}/`)).length<Object.keys(s.players).length){s.startAt-=e-2600;return}return reveal(s)}if(s.phase==='unmask'&&s.open<s.final.length){s.open=Math.max(s.open+1,s.final.length-3);s.phaseAt=Date.now();return}
     if(s.phase==='gifts'||!s.flow[s.step+1]&&s.step>=0)return false;if(s.phase==='lobby'){await merge(s);if(!Object.keys(s.players).length)return false;Object.assign(s,{flow:FLOW,dyn:{},seen:{},cards:{},carry:[],pod:{}})}return enter(s,s.step+1)});
   else if(b.a==='nudge')s=await update(s=>{if(s.phase!=='q')return false;s.nudge={at:Date.now(),step:s.step,id:b.id||null}});
   else if(b.a==='vol')s=await update(s=>{const k=b.k==='mas'?'mas':'vol';s[k]=Math.max(0,Math.min(k==='mas'?100:150,Math.round(+b.x)||0))});
   else if(b.a==='gt')s=await update(s=>{if(s.phase!=='gifts'||!s.gift?.actor)return false;s.gt=b.on?{end:Date.now()+6e4,k:gk(s.gift)}:null});
   else if(b.a==='auto')s=await update(s=>{s.auto=!!b.on});
   else if(b.a==='icons'){const o={};(Array.isArray(b.l)?b.l:[]).slice(0,80).forEach((x,i)=>{if(typeof x==='string'&&x.length<8e4&&/<svg/i.test(x))o['e'+i]=x.replace(/<script[\s\S]*?<\/script>/gi,'')});if(Object.keys(o).length<10)return send({err:'לא נמצאו מספיק דמויות בקובץ'},400);if(mem)mem.set('icons',o);else{await blob.put('assets/av.json',JSON.stringify(o),{...A,allowOverwrite:true,contentType:'application/json'});icC=o}s=await update(s=>{s.av=Object.keys(o)})}
   else if(b.a==='kick')s=await update(s=>{s.kicked.push(b.id);delete s.players[b.id];delete s.real[b.id]});
   else if(b.a==='reset'){s=await update(s=>{const f=fresh();f.v=s.v;f.av=s.av;f.vol=s.vol;f.mas=s.mas;Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,f)});lists={}}
  }
  return send(await view(s,host,me,host&&(b.c||u.searchParams.get('c'))))
 }catch(e){console.error(e);res.statusCode=500;res.end(JSON.stringify({err:'server'}))}}

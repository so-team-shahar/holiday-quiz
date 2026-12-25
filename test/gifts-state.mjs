// node test/gifts-state.mjs <מצב> <מספר שחקנים>  מדפיס מצב משחק שלם ל-/dev/state
import crypto from 'node:crypto';import{setup,act,viewGift}from'../lib/gifts.js';
const[,,sc='turn',nn='7']=process.argv,n=+nn,id=t=>crypto.createHash('sha256').update(t).digest('hex').slice(0,10);
const NM=['דנה לוי','יוסי כהן','נועה ברק','איתי שגיא','מיכל אבני','רון פרידמן','תמר גולן','עומר הראל','שירה מזרחי','גיא רוזן','ליאור אלקיים','הילה בן דוד','אורי נחמיאס','יעל קפלן','אסף דיין','קרן שמש','אלכסנדרה וייסברג','ניר טל','מאיה זוהר','בועז אשכנזי','רוני אדלר','סבתא מרים','David Goldman','Sarah Williams','עידו פרץ','נטע שלום','יובל ביטון','מאי אוחיון','תום אזולאי','ליבי חדד','אורי כץ','שחף וולך'],AV=["santa","reindeer","christmas-tree","astronaut","robot","butterfly","crab","ladybug","chicken","ufo","castle","donut","cocktail","popcorn","strawberry","rapper","fireman-2","soldier","hat-2","drum","harp","bomb","joystick","rainbow","skate","motorbike","vespa","space-shuttle","light-bulb","drakkar","love-smiley","tease-smiley"],D0=['קומקום חשמלי','נר ריחני ענק','גרביים עם אבוקדו','משחק קופסה','רמקול קטן לאמבטיה','ספר בישול','כוס שמשנה צבע','שמיכה עם שרוולים','מגש אירוח מעץ','סט פיג׳מות זוגי','פאזל 1,000 חלקים','מנורת לילה בצורת ירח','כרית צוואר לטיסה','ערכה להכנת סושי ביתי עם מקלות','אגרטל','שוקולד','מטרייה','כובע צמר','עציץ','תיק גב'],D=[...D0,...D0,...D0];
const ids=NM.slice(0,n).map((_,i)=>id('tok'+String(i).padStart(2,'0'))),players={},real={};ids.forEach((x,i)=>{players[x]={nick:['פתית סורר','גרב שמאל','יין חם','דודה פנטונה'][i%4]+' '+(i+1),emoji:AV[i],score:(n-i)*730,streak:0,ms:0};real[x]=NM[i]});
const cards={shield:ids[n-2],force:ids[2],mess:ids[1]};if(n>9)Object.assign(cards,{unlock:ids[5],giveback:ids[4],double:ids[3]});
const g=setup(ids,players,real,cards),ok=a=>{if(!act(g,a,true))throw new Error('נדחה '+JSON.stringify([a,g.stage,g.turn]))},v=()=>viewGift(g);let k=0;
const open=()=>{ok({do:'open',desc:D[k++]});if(g.sub)ok({do:'keep'})},upto=t=>{while(g.stage==='revenge'||g.stage==='play'&&g.turn<t)g.stage==='play'?open():ok({do:'pass'})},give=(c,i)=>{g.cards[c]=i;g.used[c]&&delete g.used[c]},steal=x=>ok({do:'steal',n:x||v().can[0]});
if(sc!=='setup')ok({do:'begin'});
const half=n>>1;
if(sc==='turn'){upto(half);steal();open();g.gifts[1].steals=2;if(n>9)g.gifts[2].steals=3}
if(sc==='robbed'){upto(half);steal(2);steal(1);give('shield',g.actor);give('giveback',g.actor)}
if(sc==='chain'){upto(half+1);for(let i=0;i<4;i++)steal()}
if(sc==='winner'){g.cards.shield=null;upto(n-1);g.gifts[0].steals=3;g.gifts[2].steals=3;g.gifts[1].steals=1;give('unlock',g.actor)}
if(sc==='must'){upto(half);give('force',g.order[half-1]);ok({do:'force'})}
if(sc==='double'){upto(half);give('double',g.actor)}
if(sc==='double2'){upto(half);give('double',g.actor);ok({do:'double',desc:D[k++],desc2:D[k++]})}
if(sc==='regret'){upto(half);give('regret',g.actor);ok({do:'open',desc:D[k++]})}
if(sc==='table'){upto(half);give('double',g.actor);ok({do:'double',desc:D[k++],desc2:D[k++]});ok({do:'keep',n:g.gifts.length})}
if(sc==='revenge'){while(g.stage!=='revenge')open()}
if(sc==='last'){upto(n);g.gifts[3].steals=3}
if(sc==='done'){upto(n);g.gifts[3].steals=3;ok({do:'swap',n:4})}
process.stdout.write(JSON.stringify({sid:'gft'+sc+n,v:5,phase:'gifts',step:0,players,real,kicked:[],auto:false,flow:[{t:'gifts'}],dyn:{},phaseAt:Date.now(),gift:g,final:ids,cards,ids}));

// עזרים משותפים לכל הקבצים, ורישום סוגי המשימות
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';'),$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const img=(n,c)=>`<img class="${c}" src="/ic/${n}.svg" alt="">`;
// E(html): מחליף אימוג׳ים באייקונים שטוחים. av(id): דמות של שחקן או אייקון לפי שם
const E=h=>String(h).replace(/<[^>]*>|\p{Extended_Pictographic}(?:\uFE0F|\u200D[\p{Extended_Pictographic}♀♂]\uFE0F?)*/gu,m=>{if(m[0]==='<')return m;const k='u'+[...m].map(x=>x.codePointAt(0).toString(16)).filter(x=>x!=='fe0f').join('-');return IC.has(k)?img(k,'ic'):m});
const av=e=>/^e\d+$/.test(e||'')?`<img class="av" src="/api/game?ic=${e}" alt="">`:/^[a-z][a-z0-9-]+$/.test(e||'')?img(e,'av'):E(esc(e||''));
const num=n=>Number(n).toLocaleString('en-US');
// אקראיות זהה אצל כולם לפי seed
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const css=t=>{const s=document.createElement('style');s.textContent=t;document.head.append(s)};
const KIND={},CARD={};
// איזה הסבר מתאים לשאלה
const kindOf=q=>q.snd?q.snd.k:q.who!=null||q.art?.k==='who'?'who':q.type!=='choice'?q.type:q.tf?'tf':q.art?.k==='flag'||q.optk==='flag'?'flag':['mem','flash','count'].includes(q.art?.k)?q.art.k:q.art&&q.art.k!=='big'?'iq':'choice';

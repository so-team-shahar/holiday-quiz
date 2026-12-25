# בדיקת נראות: כל מסך, בכמה גדלים. מדווח על גלילה, חריגה, חיתוך וחפיפה.  N=שחקנים ONLY=ביטוי OUT=תיקייה SIZES=tv,ph,ct
import json,os,re,subprocess,sys,time,urllib.request,hashlib
from playwright.sync_api import sync_playwright
P=int(os.environ.get('PORT','8140'));U=f'http://localhost:{P}';ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));N=int(os.environ.get('N','8'));ONLY=re.compile(os.environ.get('ONLY','.'));OUT=os.environ.get('OUT','/tmp/look');SHOT=os.environ.get('SHOT','1')
TV=[tuple(map(int,x.split('x'))) for x in os.environ.get('TV','1280x720,1920x1080,1440x900').split(',') if x];PH=[tuple(map(int,x.split('x'))) for x in os.environ.get('PH','360x640,390x844').split(',') if x];CT=[tuple(map(int,x.split('x'))) for x in os.environ.get('CT','390x844').split(',') if x]
os.makedirs(OUT,exist_ok=True)
def post(path,o): return urllib.request.urlopen(urllib.request.Request(U+path,data=json.dumps(o).encode(),headers={'Content-Type':'application/json'})).read().decode()
def get(): return json.loads(urllib.request.urlopen(U+'/dev/state').read())
AUD=r"""()=>{const W=innerWidth,H=innerHeight,out=[],tv=document.body.classList.contains('tv'),A=document.getElementById('app');
const vis=e=>{const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.05)return 0;for(let p=e;p&&p!==document.body;p=p.parentElement){if(p.hidden||+getComputedStyle(p).opacity<.05)return 0}return 1};
const nm=e=>{const t=(e.innerText||e.getAttribute('src')||'').trim().replace(/\s+/g,' ').slice(0,26);return e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+(t?`"${t}"`:'')};
const sc=document.documentElement;if(sc.scrollHeight>H+1)out.push(`SCROLL page ${sc.scrollHeight-H}px`);if(sc.scrollWidth>W+1)out.push(`SCROLLX ${sc.scrollWidth-W}px`);
$$('#app *').forEach(e=>{const s=getComputedStyle(e);if(/auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+2&&vis(e))out.push(`INNER ${nm(e)} ${e.scrollHeight-e.clientHeight}px`)});
const leaf=$$('#app *').filter(e=>{if(e.closest('details:not([open])')&&!e.closest('summary'))return 0;if(e.closest('svg')&&e.tagName!=='svg')return 0;if(e.closest('.fl,.emf,.wipe,.fly,.tmr,.cir'))return 0;const own=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());return(own||/^(svg|IMG|BUTTON|INPUT)$/i.test(e.tagName))&&vis(e)});
const box=e=>{const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.data.trim());if(own.length&&!/^(BUTTON|INPUT)$/.test(e.tagName)){const r=document.createRange();let b=null;for(const n of own){r.selectNodeContents(n);for(const q of r.getClientRects()){b=b?{left:Math.min(b.left,q.left),top:Math.min(b.top,q.top),right:Math.max(b.right,q.right),bottom:Math.max(b.bottom,q.bottom)}:{left:q.left,top:q.top,right:q.right,bottom:q.bottom}}}return b||e.getBoundingClientRect()}return e.getBoundingClientRect()};
const B=leaf.map(e=>[e,box(e)]).filter(([e,b])=>b.right-b.left>3&&b.bottom-b.top>3);
const scr=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight+2)return 1;return sc.scrollHeight>H+1};
for(const[e,b]of B){if(scr(e)&&!e.closest('.foot,.top,.emb'))continue;if(!scr(e)&&(b.left<-2||b.right>W+2||b.top<-2||b.bottom>H+2))out.push(`OUT ${nm(e)} ${[b.left,b.top,b.right-W,b.bottom-H].map(Math.round)}`);
 if(e.closest('svg,.gmt,#gm,.ge-b'))continue;for(let p=e.parentElement;p&&p!==A.parentElement;p=p.parentElement){const s=getComputedStyle(p);if(s.overflowY==='hidden'||s.overflowX==='hidden'){const q=p.getBoundingClientRect(),o=Math.max(q.left-b.left,b.right-q.right,q.top-b.top,b.bottom-q.bottom);if(o>3&&s.textOverflow!=='ellipsis'){out.push(`CLIP ${nm(e)} in ${nm(p).slice(0,22)} ${Math.round(o)}px`);break}if(s.textOverflow==='ellipsis'&&p.scrollWidth>p.clientWidth+1){out.push(`CUT ${nm(p)}`);break}}}
 const s=getComputedStyle(e);if(s.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)out.push(`CUT ${nm(e)} ${e.scrollWidth-e.clientWidth}px`);
 if(s.webkitLineClamp!=='none'&&e.scrollHeight>e.clientHeight+3)out.push(`CLAMP ${nm(e)}`)}
for(const[e]of B){for(const t of e.childNodes)if(t.nodeType===3){const re=/\S+/g;let m;while(m=re.exec(t.data)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const c=[...g.getClientRects()];if(c.length>1&&c.some(q=>Math.abs(q.top-c[0].top)>c[0].height*.6)&&!/[-־\/]/.test(m[0]))out.push(`BREAK ${m[0]} ${nm(e)}`)}}}
let n=0;const X=B.filter(([e])=>!e.closest('svg,.gmt,#gm,.ge-b,#mnt')||e.matches('.gmt>svg'));
for(let i=0;i<X.length&&n<14;i++)for(let j=i+1;j<X.length&&n<14;j++){const[a,p]=X[i],[b,q]=X[j];if(a.contains(b)||b.contains(a))continue;const w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w<4||h<4)continue;const m=Math.min((p.right-p.left)*(p.bottom-p.top),(q.right-q.left)*(q.bottom-q.top));if(w*h>m*.12){if(scr(a)&&(a.closest('.foot,.rf,.emb')||b.closest('.foot,.rf,.emb,.rh')||a.closest('.rh')))continue;n++;out.push(`OVER ${nm(a)} × ${nm(b)} ${Math.round(100*w*h/m)}%`)}}
if(tv){const f=B.filter(([e])=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&!e.closest('.foot,#fsb')).map(([e])=>[parseFloat(getComputedStyle(e).fontSize)/H*1080,e]).sort((a,b)=>a[0]-b[0])[0];if(f&&f[0]<21)out.push(`SMALL ${nm(f[1])} ${f[0].toFixed(0)}px@1080`)}
return[...new Set(out)]}"""
srv=subprocess.Popen(['node','dev.mjs'],cwd=ROOT,env={**os.environ,'PORT':str(P)});time.sleep(1.2);bad=0;tot={}
FCSS=os.environ.get('FCSS') or os.devnull;FNT=lambda r:r.fulfill(content_type='text/css',body=open(FCSS).read(),headers={'Access-Control-Allow-Origin':'*'}) if 'css2' in r.request.url and os.path.exists(FCSS) else r.abort()
HE={}
NK=['פתית סורר','מזחלת בחניה','גרב שמאל','סנטה בחוזה','יין חם','דודה פנטונה','זנגוויל עצבני','סביבון מסוחרר','לביבה שרופה','שף הקוטב']
def base(sc='setup'):
    s=json.loads(subprocess.run(['node','test/gifts-state.mjs',sc,str(N)],cwd=ROOT,capture_output=True,check=True,text=True).stdout)
    for i,x in enumerate(s['ids']):s['players'][x].update(nick=NK[i%10]+(' '+str(i//10+1) if i>9 else ''),streak=[4,0,3,0,0][i%5],was=0)
    return s
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);pages=[];errs=[]
    def pg(path,vp,tok=None):
        c=b.new_context(viewport=dict(width=vp[0],height=vp[1]),has_touch=path!='/host');c.route('**/fonts.g*/**',FNT);c.add_init_script("localStorage.setItem('pin','1289')" if path!='/' else f"localStorage.setItem('tok','{tok}');"+("localStorage.setItem('lang','en')" if os.environ.get('EN') else ''));g=c.new_page();g.on('pageerror',lambda e:errs.append(path+' '+str(e)[:200]));g.goto(U+path);return g
    for v in TV:pages.append((f'tv{v[0]}',pg('/host',v)))
    for i,v in enumerate(PH):pages.append((f'ph{v[0]}',pg('/',v,'tok%02d'%(1+i))))
    for v in CT:pages.append((f'ct{v[0]}',pg('/control',v)))
    k=[0]
    def put(s):
        k[0]+=1;s['sid']='%08x'%(0xabc000+k[0]);s['v']=k[0]*50;s['auto']=False;s.setdefault('kicked',[]);post('/dev/state',s);time.sleep(.55)
    def snap(name,wait=1.5):
        global bad
        if not ONLY.search(name):return
        time.sleep(wait)
        for t,g in pages:
            try:r=g.evaluate(AUD)
            except Exception as e:r=['EVAL '+str(e)[:80]]
            if SHOT=='1' or r and SHOT=='bad':g.screenshot(path=f'{OUT}/{name}_{t}.jpg',type='jpeg',quality=72)
            if os.environ.get('EN') and t[:2]=='ph':
                for x in g.evaluate("()=>{const o=[];const w=document.createTreeWalker(document.body,5);for(let n;n=w.nextNode();){if(n.nodeType===3){if(/[א-ת]/.test(n.data)&&!n.parentElement.closest('[data-nt],style,script'))o.push(n.data.trim())}else for(const a of['placeholder','aria-label']){const v=n.getAttribute(a);if(v&&/[א-ת]/.test(v)&&!n.hasAttribute('data-nt'))o.push('@'+v)}}return o}"):HE.setdefault(x,name)
            for x in r[:9]:print(f'{name:22} {t:7} {x}');bad+=1;q=x.split()[0];tot[q]=tot.get(q,0)+1
    flow=json.loads(subprocess.run(['node','-e',"import('./lib/questions.js').then(m=>console.log(JSON.stringify({f:m.FLOW,q:m.Q,r:m.ROUNDS.length})))"],cwd=ROOT,capture_output=True,text=True).stdout);F,Q=flow['f'],flow['q']
    def st(step,phase,**x):s=base();s.pop('gift',None);s.pop('final',None);s.update(flow=F,step=step,phase=phase,cards={},phaseAt=int(time.time()*1000)-9000,curRank=s['ids'],prevRank=s['ids'][::-1],**x);return s
    now=lambda:int(time.time()*1000)
    # לובי
    if ONLY.search('lobby'):
        s=st(-1,'lobby');put({**s,'players':{},'real':{}});sid=get()['sid'];snap('lobby0')
        for i in range(N):post('/api/game',dict(a='join',me='tok%02d'%i if 0 else 'lk%022d'%i,name='שם '+str(i),nick=NK[i%10]+(' '+str(i//10+1) if i>9 else ''),emoji=s['players'][s['ids'][i]]['emoji']))
        snap('lobby1',2)
    seen=set()
    for i,f in enumerate(F):
        if f['t']=='intro':put(st(i,'intro'));snap(f'r{f["r"]}_intro',2)
        if f['t']!='q':continue
        q=Q[f['k']];kd=q['kind'];sig=(kd,(q.get('art') or {}).get('k'),q.get('optk'),bool(q.get('info') and len(q['info'])>75),q.get('scene'),q.get('id'))if os.environ.get('ALL')!='1' else i;nm=f'{f["k"]}_{kd}'
        if not ONLY.search(nm) and not any(ONLY.search(nm+x) for x in('_card','_cd','_pre','_go','_rev','_won')):continue
        if sig in seen:continue
        first=kd not in seen;seen.add(sig);seen.add(kd);on=[q['card']] if q.get('card') else []
        if on:put(st(i,'card',onCard=on));snap(nm+'_card',1.3)
        if first or on:put(st(i,'q',startAt=now()+9000,onCard=on));snap(nm+'_cd',1.2)
        if q['pre']:put(st(i,'q',startAt=now()-900,onCard=on));snap(nm+'_pre',.7)
        put(st(i,'q',startAt=now()-q['pre']-1200,onCard=on));snap(nm+'_go',1.1)
        s=get();raw=q['type'] in('frog','car','fruit','tap','socks','dobble','rhythm','burger')
        ph=set();
        for j in range(N):
            v=(j*7%len(q['opts']) if j%3 else q['ans']) if q.get('opts') else 3+j*4 if raw else {'x':q['ans']['x']+j*9-20,'y':q['ans']['y']+j*5} if q['type']=='map' else min(q['max'],max(q['min'],q['ans']+(j-3)*6)) if q['type']=='slider' else 1 if j%2 else .4
            if j%6!=5:post('/api/game',dict(a='ans',me='tok%02d'%j,k=f['k'],v=v,ms=2000+j*300))
        s=get();s['startAt']=now()-q['pre']-q['t']*1000-500;s['v']+=1;post('/dev/state',s);time.sleep(.55);post('/api/game',dict(a='next',h='1289',end=True,step=i,phase='q'));snap(nm+('_won' if on else '_rev'),4.6)
    bd=[i for i,f in enumerate(F) if f['t']=='board'][3]
    if ONLY.search('board'):
        put(st(bd,'board',));s=get();s['phaseAt']=now()-1500;s['v']+=1;post('/dev/state',s);snap('board1',.6);s=get();s['phaseAt']=now()-90000;s['v']+=1;post('/dev/state',s);snap('board2',2)
    um=[i for i,f in enumerate(F) if f['t']=='unmask'][0]
    for o,dt,n in((0,9000,'unmask0'),(max(1,N-4),9000,'unmask1'),(N,2000,'unmask_spotA'),(N,8500,'unmask_spotB'),(N,60000,'unmask_end')):
        if ONLY.search(n):s=st(um,'unmask',open=o);s['final']=s['ids'];s['phaseAt']=now()-dt+700;s['cards']={'shield':s['ids'][2],'mess':s['ids'][0]};put(s);snap(n,.5)
    for sc in('setup','start','turn','chain','robbed','must','double','double2','regret','table','revenge','last','winner','done'):
        if ONLY.search('gift_'+sc):
            try:s=base(sc)
            except Exception:print('skip',sc);continue
            put(s);snap('gift_'+sc,6.2)
    print('HEB',json.dumps(HE,ensure_ascii=False,indent=0)) if HE else None;print('errors',errs[:6]);print('TOTAL',bad,tot);b.close()
finally:srv.kill()

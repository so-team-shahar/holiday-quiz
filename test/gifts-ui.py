# python3 test/gifts-ui.py [זרעים]  בדיקות לחיצה אמיתיות: טלפון, שלט וטלוויזיה (PORT=8110)
import json,hashlib,subprocess,time,os,sys,random,urllib.request
from playwright.sync_api import sync_playwright
P=8110;U=f'http://localhost:{P}';ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));errs=[]
tok=lambda i:'tok%02d'%i
def post(path,o): return urllib.request.urlopen(urllib.request.Request(U+path,data=json.dumps(o).encode(),headers={'Content-Type':'application/json'})).read().decode()
def raw(): return json.loads(urllib.request.urlopen(U+'/dev/state').read())['gift']
def state(sc,n,**x):
    s=json.loads(subprocess.run(['node','test/gifts-state.mjs',sc,str(n)],cwd=ROOT,capture_output=True,check=True,text=True).stdout);s['sid']+=str(random.random())[2:7];s.update(x);post('/dev/state',s);time.sleep(.6);return s # מטמון השרת חי חצי שנייה
def do(**a): return json.loads(post('/api/game',dict(a='gift',h='1289',**a)))
own=lambda g,n:[x['owner'] for x in g['gifts'] if x['n']==n][0]
srv=subprocess.Popen(['node','dev.mjs'],cwd=ROOT,env={**os.environ,'PORT':str(P)});time.sleep(1.2)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-background-networking'])
    def page(path,me=None,vp=None):
        v=vp or ((1600,900) if path=='/host' else (360,640));c=b.new_context(viewport=dict(width=v[0],height=v[1]),has_touch=path!='/host');c.route('**/fonts.g*/**',lambda r:r.abort())
        c.add_init_script(f"localStorage.setItem('tok','{tok(me)}')" if me is not None else "localStorage.setItem('pin','1289')")
        g=c.new_page();g.on('pageerror',lambda e:errs.append((path,str(e))));g.goto(U+path);g.wait_for_selector('.gz',timeout=9000);path=='/host' and g.mouse.click(800,3);return g
    def twice(g,sel):
        l=g.locator(sel).first;assert l.is_visible(),sel;l.click();g.wait_for_timeout(60);g.locator(sel).first.click()
    def settle(g,seq):
        for _ in range(60):
            if raw()['seq']!=seq: break
            time.sleep(.05)
        else: raise AssertionError('הפעולה לא נקלטה')
        g.wait_for_function('q=>S.gift.seq>=q',arg=raw()['seq'],timeout=5000)
    # 1. המנצח חוטף מתנה נעולה מכל מכשיר
    for path,me in(('/',0),('/host',None),('/control',None)):
        s=state('winner',7);g=page(path,me);q=raw()['seq'];assert raw()['gifts'][0]['steals']==3
        if path!='/host': g.click('[data-m="steal"]')
        g.wait_for_selector('[data-x="1"][data-d="steal"]');g.screenshot(path=f'/tmp/gifts/win-lock{path.replace("/","-")}.png');twice(g,'[data-x="1"][data-d="steal"]');settle(g,q);r=raw();assert own(r,1)==s['ids'][0] and r['gifts'][0]['steals']==3;print('ok winner steals locked gift from',path);g.context.close()
    # 2. שחקן אחר לא רואה כפתור למתנה נעולה
    s=state('turn',20);act=s['gift']['actor'];g=page('/',s['ids'].index(act));g.click('[data-m="steal"]');assert g.locator('[data-x="3"]').count()==0 and g.locator('[data-x="1"]').count()==1;print('ok locked gift hidden for others')
    g.click('[data-m=""]');g.click('[data-m="open"]')
    # 3. הקלדה שורדת רענון שמגיע באמצע, כולל פוקוס וסמן
    g.fill('[data-tx=desc]','קומקום');g.evaluate("document.querySelector('[data-tx=desc]').setSelectionRange(3,3)");o=[x for x in s['gift']['gifts'] if x['steals']<3 and x['owner']!=s['gift']['cards']['mess']];q=raw()['seq'];r=do(do='mess',n=o[0]['n'],m=o[1]['n']);assert r['gift']['seq']==q+1
    g.wait_for_function('q=>S.gift.seq>q',arg=q,timeout=5000);assert g.input_value('[data-tx=desc]')=='קומקום' and g.evaluate("[document.activeElement.dataset.tx,document.activeElement.selectionStart].join()")=='desc,3';q=raw()['seq'];g.keyboard.type('X');g.keyboard.press('Enter');settle(g,q);assert raw()['gifts'][-1]['desc']=='קומXקום';print('ok typed text, focus and caret survive a refresh');g.context.close()
    # 4. אנימציה בטלוויזיה לא חוסמת, לא חוזרת ברענון, ונעלמת בביטול
    s=state('turn',7);t=page('/host');t.wait_for_timeout(200);do(do='steal',n=1);t.wait_for_selector('.gx',timeout=4000);a=raw()['actor'];g=page('/',s['ids'].index(a));q=raw()['seq'];g.click('[data-m="steal"]');twice(g,'[data-d="steal"]');settle(g,q);assert t.locator('.gx').count()>0;print('ok actor plays while the animation runs')
    q=raw()['seq'];t.wait_for_function('q=>S.gift.seq===q',arg=q);twice(t,'.zt[data-d="steal"]');settle(t,q);print('ok TV host clicks through the animation');do(do='undo');do(do='undo');do(do='undo');t.wait_for_function('()=>!document.querySelector(".gx:not(.out)")',timeout=4000);print('ok undo removes the animation')
    t.reload();t.wait_for_selector('.gz');t.wait_for_timeout(2500);assert t.locator('.gx').count()==0;print('ok nothing replays after refresh');do(do='open');t.wait_for_selector('.xopen',timeout=4000);t.context.close();g.context.close()
    # 5. לחיצה על מסך ישן לא פועלת בשם השחקן הבא
    s=state('turn',7);q=s['gift']['seq'];do(do='open',gv=q);r=do(do='open',gv=q);assert r['gift']['seq']==q+1;print('ok stale double click is ignored')
    # 6. משחקים שלמים בלחיצות אקראיות בלבד
    def bot(g,n,seed,tv):
        R=random.Random(seed);k=0
        while raw()['stage']!='done':
            k+=1;assert k<n*14+80,'לא נגמר';q=raw()['seq'];sc='.gz' if not tv else 'body';B=[]
            for e in g.query_selector_all('#app button:not([disabled]),#app form[data-f] .btn.g'):
                d=e.evaluate("e=>[e.dataset.go||'',e.dataset.m??null,e.dataset.x||'',e.dataset.d||'',e.dataset.p||'',e.dataset.c||'',e.closest('form[data-f]')?.dataset.f||'',e.disabled,e.type,'reset'in e.dataset||'mute'in e.dataset||'vk'in e.dataset||e.id=='fsb'||'rm'in e.dataset]")
                if d[7] or d[9] or d[0]=='undo' or d[6]=='add': continue
                if d[6] and not d[0] and d[1] is None and not d[2] and d[8]=='submit': B.append((e,'form',d))
                elif d[0] or d[2] or d[5]: B.append((e,'sure',d))
                elif d[1] is not None or d[4]: B.append((e,'one',d))
            assert B,'מבוי סתום במסך '+json.dumps(raw(),ensure_ascii=False)[:600]
            W=[4 if x[2][3]=='steal' or x[1]=='form' else 1.5 if x[2][4] else .3 if x[2][1]=='' else 1 for x in B];e,t,d=R.choices(B,W)[0]
            try:
                e.click(timeout=3000)
                if t=='sure' and d[0]!='begin': e.click(timeout=3000)
            except Exception as x: g.screenshot(path='/tmp/gifts/stuck.png');raise
            if t!='one':
                try: settle(g,q)
                except AssertionError: g.screenshot(path='/tmp/gifts/stuck.png');print('נתקע',t,d,k,g.evaluate('[S.gift.seq,S.gift.stage,busy]'));raise
        return k,raw()
    seeds=int(sys.argv[1]) if len(sys.argv)>1 else 2
    for path in('/control','/host'):
        for sd in range(int(os.environ.get('S0',0)),seeds):
            n=[7,20,5,12][sd%4];state('setup',n);g=page(path);k,r=bot(g,n,sd,path=='/host');assert sorted(x['owner'] for x in r['gifts'])==sorted(r['order']);print(f'ok full game by clicks {path} n={n}: {k} clicks, cards used: {",".join(r["used"]) or "-"}');g.context.close()
    # 7. הטלפון: כל שחקן בתורו, ממכשיר אחד שמחליף זהות
    s=state('setup',6);do(do='begin');g=page('/',0);R=random.Random(5);k=0
    while raw()['stage']!='done':
        k+=1;assert k<120;r=raw();me=s['ids'].index(r['actor']);g.evaluate("t=>{tok=t;LS.set('tok',t);key='';return api().then(()=>draw(1))}",tok(me));q=r['seq'];g.wait_for_selector('.znow.me')
        for _ in range(4):
            if raw()['seq']!=q: break
            L=g.query_selector_all('.gz [data-x]');F=g.query_selector('.gz form[data-f=open] .btn.g,.gz form[data-f=double] .btn.g,.gz form[data-f=regret] .btn.g')
            if L: e=R.choice(L);e.click();e.click();settle(g,q);break
            if F: F.click();settle(g,q);break
            M=g.query_selector_all('.gz .zw[data-m]')
            if M: R.choice(M).click();continue
            e=g.query_selector('.gz [data-go=pass],.gz [data-go=keep]');e.click();e.click();settle(g,q);break
        else: raise AssertionError('תקוע בטלפון')
    r=raw();assert sorted(x['owner'] for x in r['gifts'])==sorted(r['order']);print(f'ok full game on phones: {k} actions');b.close()
    assert not errs,errs;print('ALL OK')
finally: srv.kill()

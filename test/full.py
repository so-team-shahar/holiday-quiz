import asyncio,sys,time,json,os
from playwright.async_api import async_playwright
PORT=int(os.environ.get('PORT','8099'));B=f'http://localhost:{PORT}';N=int(os.environ.get('N','7'));OUT=os.environ.get('OUT','/tmp/main');FAST=os.environ.get('FAST');MAX=int(os.environ.get('MAX','560'))
FROM=int(os.environ.get('FROM','0'))
os.makedirs(OUT,exist_ok=True)
FCSS=os.environ.get('FCSS','');FONTS=open(FCSS).read() if FCSS else ''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);errs=[]
    async def ctx(w,h,mob,n):
        c=await b.new_context(viewport={'width':w,'height':h},has_touch=bool(mob));await c.route('**/fonts.g*/**',lambda r:r.fulfill(content_type='text/css',body=FONTS,headers={'Access-Control-Allow-Origin':'*'}) if 'css2' in r.request.url else r.abort())
        g=await c.new_page();g.on('pageerror',lambda e:errs.append(n+str(e)[:300]));g.on('console',lambda m:m.type=='error' and 'fonts' not in m.text and 'ERR_FAILED' not in m.text and errs.append(n+m.text[:200]));return g
    tv=await ctx(1600,900,0,'tv ');await tv.goto(B+'/host');await tv.fill('input','1289');await tv.click('button')
    ct=await ctx(390,800,1,'ctl ');await ct.goto(B+'/control');await ct.fill('input','1289');await ct.click('button')
    ph=[]
    for i in range(N):
        g=await ctx(*[(390,780),(360,640)][i%2],1,f'ph{i} ');ph.append(g);await g.goto(B);await g.fill('[name=n]',['דנה כהן','יוסי לוי','רותם אברהמי','אבי מזרחי','מיכל פרץ','נועם שגיא','תמר ביטון','עידו גל','ליאור חן'][i%9]+(str(i) if i>8 else ''));await g.fill('[name=k]',['מלפפון חג','שף הקוטב','סנטה בחוזה','סביבון מסוחרר','גרב שמאל','פתית סורר','שמש מובטל'][i%7]+(str(i) if i>6 else ''));await g.click(f'[data-e]:nth-child({i*2+2})');await g.click('.btn.w:not([data-lg])');await g.wait_for_function('S&&S.me',timeout=8000) if True else 0
    async def sh(n,ps=(0,1),ctl=1):
        await tv.screenshot(path=f'{OUT}/{n}_tv.jpg',type='jpeg',quality=70)
        for i in ps:await ph[i].screenshot(path=f'{OUT}/{n}_p{i}.jpg',type='jpeg',quality=70)
        if ctl:await ct.screenshot(path=f'{OUT}/{n}_ct.jpg',type='jpeg',quality=70)
    await tv.wait_for_timeout(2000);await sh('00_lobby')
    if FROM:
        st=json.loads(await tv.evaluate("fetch('/dev/state').then(r=>r.text())"));st['v']+=1
        await ct.click('[data-nx]');await ct.wait_for_timeout(1200);st=json.loads(await tv.evaluate("fetch('/dev/state').then(r=>r.text())"));st['step']=FROM-1;st['phase']='board';st['curRank']=list(st['players']);st['v']+=5
        await tv.evaluate("s=>fetch('/dev/state',{method:'POST',body:s})",json.dumps(st));await tv.wait_for_timeout(1500)
    else:await ct.click('[data-nx]')
    seen=set();kinds=set();t0=time.time();log=[]
    while time.time()-t0<MAX:
        st=await tv.evaluate('({p:S.phase,s:S.step,o:S.open,n:S.final&&S.final.length,sub:S.phase==="q"?qSub():S.phase==="reveal"?(susp()?"x":"r"):"",q:S.q})');k=(st['p'],st['s'],st['sub'],st['o'])
        if k in seen:await tv.wait_for_timeout(80);continue
        seen.add(k);t=st['p'];s=f"{st['s']:02d}";q=st['q'] or {};kd=q.get('kind','')
        if t=='gifts' or t=='unmask' and st['o']==st['n'] and not await tv.evaluate('S.gf'):break
        if t=='intro':await tv.wait_for_timeout(700);await sh(s+'_intro',(0,));await ct.click('[data-nx]')
        elif t=='card':
            await tv.wait_for_timeout(1600);await sh(s+'_card');await ct.click('[data-nx]')
        elif t=='q' and st['sub']=='cd':
            new=kd not in kinds;kinds.add(kd);await tv.wait_for_timeout(900 if new else 200)
            if new:await sh(f'{s}_a_{kd}')
            if FAST and await tv.evaluate('S.startAt-now()>1500'):
                try:await ct.click('[data-nx]',timeout=800)
                except Exception:pass
        elif t=='q' and st['sub']=='pre':await tv.wait_for_timeout(700);await sh(f'{s}_b_{kd}',(0,1),0)
        elif t=='q' and st['sub']=='go':
            await tv.wait_for_timeout(700);await sh(f'{s}_c_{kd}')
            for i,g in enumerate(ph):
                if i==N-1:continue
                try:
                    if q['type']=='choice':await g.click(f'[data-o="{(i*3+st["s"])%len(q["opts"])}"]',timeout=700)
                    elif q['type']=='slider':await g.click('#ok',timeout=700)
                    elif q['type']=='find':await g.click(f'[data-g="{q["odd"]}"]',timeout=700)
                    elif q['type']=='simon':
                        for l in q['seq']:await g.click(f'[data-l="{l}"]',timeout=700)
                    elif q['type']=='order':
                        for j in range(len(q['items'])):await g.click(f'[data-i="{j}"]',timeout=700)
                        await g.click('#ok',timeout=700)
                    else:
                        bx=await g.locator('#gm').bounding_box(timeout=700)
                        for j in range(3+i*2):await g.touchscreen.tap(bx['x']+bx['width']*(.2+.6*((j*7)%10)/10),bx['y']+bx['height']*(.3+.4*((j*3)%10)/10))
                except Exception as e:log.append(f'{s} {kd} ph{i} {str(e)[:90]}')
            await tv.wait_for_timeout(1300);await sh(f'{s}_d_{kd}')
            try:await ct.click('[data-nx]',timeout=900)
            except Exception:pass
        elif t=='reveal' and st['sub']=='r':
            await tv.wait_for_timeout(1300);await sh(f'{s}_e_{kd}');await ct.click('[data-nx]',timeout=900)
        elif t=='board':await tv.wait_for_timeout(400);await ct.click('[data-nx]',timeout=900)
        elif t=='unmask':
            await tv.wait_for_timeout(300);await ct.click('[data-nx]')
    await tv.wait_for_timeout(13000);await sh('zz_gifts');print('t',round(time.time()-t0),'last',st['p'],st['s']);print('errs',len(errs),errs[:12]);print('log',log[:14]);await b.close()
asyncio.run(main())

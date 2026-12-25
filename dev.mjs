// שרת מקומי: PORT=81xx node dev.mjs . POST /dev/state מחליף את מצב המשחק
import http from 'node:http';import fs from 'node:fs';process.env.LOCAL='1';const h=(await import('./api/game.js')).default;let n=0;
const T={svg:'image/svg+xml',css:'text/css',js:'text/javascript',json:'application/json',mp3:'audio/mpeg',png:'image/png'};
http.createServer(async(q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]);if(p==='/api/game')return h(q,r);
 if(p==='/dev/state'){if(q.method==='POST'){let b='';for await(const c of q)b+=c;globalThis.__mem.set('state',{b,e:'dev'+ ++n});return r.end('ok')}return r.end(globalThis.__mem.get('state')?.b||'null')}
 const f='public'+(p==='/'||p==='/host'||p==='/control'?'/index.html':p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('Content-Type',T[f.split('.').pop()]||'text/html; charset=utf-8');r.setHeader('Cache-Control','no-store');r.end(fs.readFileSync(f))}).listen(+process.env.PORT||8099);

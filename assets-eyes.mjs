// מפת העולם (world-atlas, ISC) ודגלים (flag-icons, MIT)
import fs from 'node:fs';import {geoProjection,geoPath} from 'd3-geo';import {feature} from 'topojson-client';
const J=f=>JSON.parse(fs.readFileSync('node_modules/'+f)),F='node_modules/flag-icons/';
// הטלת מילר על לוח 2000x1000, קו האורך 11 במרכז
const raw=(l,p)=>[l,1.25*Math.log(Math.tan(Math.PI/4+.4*p))];raw.invert=(x,y)=>[x,2.5*Math.atan(Math.exp(.8*y))-.625*Math.PI];
export const proj=geoProjection(raw).rotate([-11,0]).scale(1e3/Math.PI).translate([1000,640]).precision(0);
export const names=Object.fromEntries(J('flag-icons/country.json').map(x=>[x.name,x.code]));names.Turkey='tr';
// פישוט הקווים לפני החיבור, כדי שגבול משותף יישאר זהה בשני הצדדים
const slim=(a,e)=>{if(a.length<3)return a;const[p,q]=[a[0],a.at(-1)],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);let m=0,k=0;a.forEach((c,i)=>{const d=l?Math.abs(dx*(c[1]-p[1])-dy*(c[0]-p[0]))/l:Math.hypot(c[0]-p[0],c[1]-p[1]);if(d>m&&i&&i<a.length-1){m=d;k=i}});return m>e?[...slim(a.slice(0,k+1),e),...slim(a.slice(k),e).slice(1)]:[p,q]};
export function world(eps=.4,min=4){const t=J('world-atlas/countries-50m.json'),{scale:s,translate:o}=t.transform;
 t.arcs=t.arcs.map(a=>{let x=0,y=0;return slim(a.map(d=>{const g=[(x+=d[0])*s[0]+o[0],(y+=d[1])*s[1]+o[1]],k=[(g[0]-11)*5.5556,-397.9*Math.log(Math.tan(Math.PI/4+g[1]*Math.PI/450))];return Object.assign(k,{g})}),eps).map(k=>k.g)});delete t.transform;
 const P=geoPath(proj);
 return feature(t,t.objects.countries).features.filter(f=>f.id!=='010').map((f,i)=>{const g=f.geometry,ps=(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(p=>p.filter(r=>r.length>3)).filter(p=>p.length&&P.area({type:'Polygon',coordinates:p})>min);
  return[names[f.properties.name]||'x'+i,{type:'MultiPolygon',coordinates:ps}]}).filter(x=>x[1].coordinates.length)}
// קו קצר: מספרים שלמים בעשירית יחידה, יחסיים לנקודה הקודמת
const rel=d=>d.replace(/M[^Z]+/g,s=>{let x=0,y=0;return s.slice(1).split('L').map((c,i)=>{const[a,b]=c.split(',').map(v=>Math.round(v*10)),u=a-x,v=b-y;x=a;y=b;return i?(u||v)&&(i>1?' ':'l')+u+' '+v:`M${a} ${b}`}).filter(Boolean).join('').replace(/ -/g,'-')});
const P=geoPath(proj).digits(1),m={};
for(const[c,g]of world())m[c]=rel(P(g)||'');fs.writeFileSync('public/map.json',JSON.stringify(m));
const C=new Set(['il']),walk=o=>{if(!o||typeof o!=='object')return;if(o.k==='flag'&&o.c)C.add(o.c);if(o.optk==='flag')o.opts.forEach(c=>C.add(c));Object.values(o).forEach(walk)};
walk({...await import('./lib/questions.js')});Object.keys((await import('./lib/places.js')).PLACES).forEach(c=>C.add(c));
fs.mkdirSync('public/fl',{recursive:true});for(const c of C)fs.copyFileSync(F+`flags/4x3/${c}.svg`,`public/fl/${c}.svg`);

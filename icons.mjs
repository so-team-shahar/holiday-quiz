// אייקונים: Kameleon (Streamline, CC BY 4.0) לממשק ולדמויות, Fluent Flat (MIT) לציורים קטנים
import fs from 'node:fs';import {createRequire} from 'node:module';const R=createRequire(import.meta.url),D='public/ic/';
export const AV='santa reindeer christmas-tree astronaut robot butterfly crab ladybug chicken ufo castle donut cocktail popcorn strawberry rapper fireman-2 soldier hat-2 drum harp bomb joystick rainbow skate motorbike vespa beach-2 space-shuttle light-bulb drakkar tease-smiley love-smiley frightened-smiley man-18 woman-15 urban-woman microphone-2 dices magic-wand tea-cup dartboard'.split(' ');
const UI='eyeglasses meteor education-globe headset-2 theater podium party-poppers smartphone-forbiden bullhorn heart-watch oven-glove map cable-car movie-film coffee-paper-glass basket-2 cart postcard harp shopping-4 grinder'.split(' ');
fs.mkdirSync(D,{recursive:true});
const out=(j,n,f)=>{const i=j.icons[n];if(!i)throw new Error('icon '+n);const w=i.width||j.width||16,h=i.height||j.height||16;fs.writeFileSync(D+f+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 ${w} ${h}">${i.body}</svg>`)};
const K=R('@iconify-json/streamline-kameleon-color/icons.json');for(const n of new Set([...AV,...UI]))out(K,n,n);
const F=R('@iconify-json/fluent-emoji-flat/icons.json'),ch=R('@iconify-json/fluent-emoji-flat/chars.json');
const src=['lib/questions.js','lib/gifts.js',...'app art gifts how cards g-action g-eyes g-music'.split(' ').map(f=>'public/'+f+'.js')].map(f=>fs.readFileSync(f,'utf8')).join(' ');
const E=new Set(src.match(/\p{Extended_Pictographic}(?:\uFE0F|\u200D[\p{Extended_Pictographic}♀♂]\uFE0F?)*/gu)),ok=[];
for(const e of E){const c=[...e].map(x=>x.codePointAt(0).toString(16)).filter(x=>x!=='fe0f').join('-'),n=ch[c];if(n&&F.icons[n]){out(F,n,'u'+c);ok.push('u'+c)}else console.log('no icon',e,c)}
fs.writeFileSync('public/ic.js','const IC=new Set('+JSON.stringify(ok)+'),AV='+JSON.stringify(AV)+';');
fs.copyFileSync('node_modules/fflate/umd/index.js','public/fflate.js');

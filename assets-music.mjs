// דוגמיות כלי נגינה: tonejs-instruments (nbrosowsky), CC-BY 3.0. חותכים כל קובץ ל-2 שניות על גבול פריים
import fs from 'node:fs';
const I={violin:[76,81],cello:[45,50,59],flute:[76,81,84],clarinet:[62,65,70],saxophone:[59,64,70],trumpet:[67,74,77],trombone:[46,53,60],tuba:[41,46,50],harp:[55,62,69,76],guitar:[40,57,66,71],piano:[61,67,73,79,85],organ:[63,69,75,81],xylophone:[79,84,91],bassoon:[48,55,57],contrabass:[38,42,45],horn:[50,53,57,60]};
const N='C Cs D Ds E F Fs G Gs A As B'.split(' ');
fs.mkdirSync('public/ins',{recursive:true});
for(const k in I)for(const m of I[k]){const b=fs.readFileSync(`node_modules/tonejs-instrument-${{guitar:'guitar-nylon',horn:'french-horn'}[k]||k}-mp3/${N[m%12]}${m/12-1|0}.mp3`);let i=b.toString('latin1',0,3)==='ID3'?10+b[8]*128+b[9]:0;const s=i;while(i+627<=Math.min(b.length,5e4))i+=626+(b[i+2]>>1&1);fs.writeFileSync(`public/ins/${k}-${m}.mp3`,b.subarray(s,i))}

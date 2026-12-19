// 20 Dec 2026. Offline transcript review, same method as work/release-dec18/rules.cjs.
// Each correction is backed by two stronger recognisers (Parakeet TDT 0.6b v2 and Whisper small.en), run on the raw take.
import fs from 'node:fs';import {createHash} from 'node:crypto';
const d='work/release-dec20/',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const R=read(d+'inspect.json'),E={
 'ef713ea9':[{57:[' angle',' angled']},'Right-angled triangle in connected speech. Parakeet hears angled. Same ruling as 18 Dec.'],
 '5c880dd6':[{57:[' angle',' angled']},'Right-angled triangle in connected speech. Parakeet hears angled.'],
 '137944df':[{67:[' match',' matched']},'Both recognisers hear matched. Final consonant joins next word.'],
 '0b0df6ff':[{9:[" Milliken's"," Millikan's"]},'Name spelling only. Both recognisers hear Millikan.'],
 '8739aef1':[{9:[" Milliken's"," Millikan's"]},'Name spelling only.'],
 'b2bf0cc9':[{22:[' of',' a']},'Both recognisers hear time a vibrating spring.'],
 '3ffe60af':[{22:[' of',' a']},'Both recognisers hear time a vibrating spring.'],
 '35087366':[{12:[' ether',' aether'],43:[' ether',' aether'],87:[' ether.',' aether.']},'Spelling variant of the same word.'],
 'e08a4aee':[{46:[' The','']},'No extra The before Physicists in either recogniser.'],
 '57ba5c5a':[{},'Transcript already matches.'],
 '88213d10':[{52:[' till',' to']},'Both recognisers hear to within.'],
 '5aa62769':[{52:[' So',' to'],58:[' 10',' ten'],59:[',000.',' thousand.']},'Both recognisers hear to within. Ten thousand was written as digits.'],
 '845df03c':[{12:[' ether',' aether']},'Spelling variant of the same word.'],
 'e9f8fea4':[{7:['-Mourley',' Morley'],12:[' ether',' aether']},'Parakeet hears Morley. Spelling variant of aether.'],
 '523b42ea':[{7:['-Mourley',' Morley'],12:[' ether',' aether']},'Parakeet hears Morley. Spelling variant of aether.'],
 '1e5a93eb':[{11:[' cesium',' caesium']},'US spelling of the same word.'],
 '3d04742c':[{67:[' 7,','']},'One point six seven said once. The second 7 is the same sound counted twice. Both recognisers agree.'],
 '8d0fd761':[{0:[' But','']},'Starts on Here is. Both recognisers agree and the onset has no room for another word.'],
 'f0f338df':[{72:[' seconds.','']},'Microseconds said once, then 0.4 s of silence. Both recognisers agree.'],
 '31cc5b04':[{37:[' the','']},'Adds momentum. Both recognisers agree.'],
 '54ae540d':[{52:[' The',' fail'],53:[' momentum',''],54:[' failed','']},'Both recognisers hear ever more momentum fail to push, once.'],
 '6e4c1fbb':[{77:[" It's",'']},'Gets huge. Both recognisers agree.'],
 '0201b93f':[{},'Transcript already matches.'],
 '0844c85f':[{16:['-10',' ten']},'One ten billionth. The hyphen was read as minus. Both recognisers agree.'],
 '238dcb4b':[{50:[" That's",''],51:[' it.','']},'Ends on answer. Both recognisers agree.'],
 '74515c30':[{50:[" It's",''],51:[' up.','']},'Ends on answer. Both recognisers agree.'],
 '6788a599':[{65:[' 3',''],66:[' 3','']},'Ends on squared. Both recognisers agree.'],
};
const rulings={};
for(const [k,[map,why]] of Object.entries(E)){const r=R.find(r=>r.sha.startsWith(k));if(!r||sha(r.file)!==r.sha)throw Error(k);
 const words=structuredClone(r.words),changes=[];
 for(const [n,[was,now]] of Object.entries(map)){if(words[n]?.word!==was)throw Error(k+' '+n+' expected '+was+' got '+words[n]?.word);changes.push({n:+n,start:words[n].start,before:was,after:now});words[n].word=now;}
 fs.writeFileSync(d+'reviewed/'+r.sha+'.json',JSON.stringify({[r.file]:words}));
 rulings[r.sha]={file:r.file,lesson:r.lesson,scene:r.scene,textSha256:r.textSha256,recognition:r.recognition,alignment:r.alignment,why,changes};}
fs.writeFileSync(d+'rulings.json',JSON.stringify(rulings,null,2)+'\n');console.log(Object.keys(rulings).length);

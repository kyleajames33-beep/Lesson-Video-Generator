// Trial only: runs the production take checks with the reviewed transcripts. Writes only under work/release-dec20/trial.
import fs from 'node:fs';
import {heldPhysicsLessons} from '../../scripts/lib/google-finish-first.mjs';
import {recheckSavedGoogleTake} from '../../scripts/lib/google-batch-voice.mjs';
import {pronunciationText} from '../../scripts/lib/google-pronunciation.mjs';
import {googleSceneHasLongPause} from '../../scripts/lib/google-batch-checks.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),d='work/release-dec20/',held=heldPhysicsLessons(),out=[],only=process.argv[2]?.split(',');
for(const [sha,r] of Object.entries(read(d+'rulings.json'))){if(only&&!only.some(o=>sha.startsWith(o)))continue;const row=held.find(h=>h.lesson===r.lesson),m=read(row.manifest),s=m.scenes.find(s=>s.id===r.scene),audit=read(row.sourceAudit),input=read(row.lessonInput);
 try{const p=recheckSavedGoogleTake({scene:s,spokenText:pronunciationText(s.text,{math:!!m.mathPronunciation}).spokenText,file:r.file,stem:d+'trial/'+sha.slice(0,16),aligned:read(r.alignment),recognised:read(d+'reviewed/'+sha+'.json')[r.file],cues:audit.scenes.find(x=>x.id===s.id).boldCues,deliberateLongPauses:googleSceneHasLongPause(input.scenes.find(x=>x.id===s.id))});
 const x=p.result;out.push({sha,lesson:r.lesson,scene:r.scene,pass:x.pass,result:x});console.log(r.lesson.slice(-3),r.scene,sha.slice(0,8),x.pass?'PASS':'fail',x.pass?(x.edgeCleanup?.description??''):JSON.stringify({c:x.comparison.mismatches,e:x.edge,r:x.runOn.failures}));}
 catch(e){console.log(r.lesson.slice(-3),r.scene,sha.slice(0,8),'ERR',e.message.slice(0,200));}}
fs.writeFileSync(d+(only?'trial-2.json':'trial.json'),JSON.stringify(out,null,2));

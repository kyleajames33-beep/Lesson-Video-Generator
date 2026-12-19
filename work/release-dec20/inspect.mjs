// 20 Dec. Read-only: dump the original transcript, alignment path and expected words of each failed take.
import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
import {heldPhysicsLessons,voiceTextHash} from '../../scripts/lib/google-finish-first.mjs';
import {pronunciationText} from '../../scripts/lib/google-pronunciation.mjs';
import {compareGoogleWords} from '../../scripts/lib/google-batch-checks.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),d='work/release-dec20/',T=read(d+'takes.json').rows,held=heldPhysicsLessons(),out=[];
for(const t of T){const row=held.find(r=>r.lesson===t.lesson),m=read(row.manifest),s=m.scenes.find(s=>s.id===t.scene),spoken=pronunciationText(s.text,{math:!!m.mathPronunciation}).spokenText;
 let al,rc;const dir=path.posix.dirname(t.file);
 if(t.file.includes('/fresh-')){const f=t.file.slice(0,t.file.indexOf('/cache/'));al=f+'/checked-alignment.json';rc=f+'/checked-recognition.json';}
 else{al=t.file.replace(/\.wav$/,'.json');rc=fs.readdirSync(dir).filter(n=>n.endsWith('.recognition.json')).map(n=>dir+'/'+n).find(p=>Array.isArray(read(p)[t.file]));}
 const x=rc&&fs.existsSync(rc)?read(rc):null,words=x?(Array.isArray(x)?x:x[t.file]??Object.values(x)[0]):null;
 out.push({...t,textSha256:voiceTextHash(s.text),spoken,alignment:fs.existsSync(al)?al:null,recognition:rc??null,words,comparison:words?compareGoogleWords(spoken,words.map(w=>w.word).join('')):null});}
fs.writeFileSync(d+'inspect.json',JSON.stringify(out));console.log(out.length,out.filter(o=>!o.alignment||!o.words).map(o=>o.file),held.map(h=>h.lesson+':'+h.sceneIds));

// root ruling, brief 298
// root ruling, brief 297. Apply only approved prepared-narration joins. No speech or design edits.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';
import {prevoicingRevisions,prevoicingSourceNarration} from './lib/google-prevoicing-revisions.mjs';
import {designCues} from './lib/google-batch-voice.mjs';import {checkProductionBrief} from './lib/production-brief.mjs';
const W='work/brief297',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const save=(p,x)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n');};
for(const [version,scene] of [['v09','turning'],['v06','rejected-speeds']]){
if(fs.existsSync(W+'/'+version+'-plan.json'))continue;
const prep='work/brief259/physics/P6-preparation.json',rows=read(prep),row=rows.find(r=>r.lesson==='phys-y12-m6-'+version+'');assert(row);
const sourceBefore=sha(row.source),rules=prevoicingRevisions.filter(r=>r.brief===297&&r.lesson===row.lesson),ids=[scene];
const backup=p=>{const q=W+'/before/'+p;fs.mkdirSync(path.dirname(q),{recursive:true});if(!fs.existsSync(q))fs.copyFileSync(p,q,fs.constants.COPYFILE_EXCL);};
const inputs=[row.lessonInput,row.manifest,row.recordingBrief,row.sourceAudit,'work/brief259/physics/candidates/phys-y12-m6-'+version+'/source-audit.json','work/physics-prebuild/p-y12-m6-'+version+'/lesson.json',prep];
for(const p of inputs)backup(p);
const original=p=>read(W+'/before/'+p);
const lesson=original(row.lessonInput),beforeLesson=structuredClone(lesson),manifest=original(row.manifest),brief=original(row.recordingBrief),audit=original(row.sourceAudit);
const baseline=manifest.scenes.filter(s=>!ids.includes(s.id)).map(s=>{const hash=createHash('sha256').update(s.text).digest('hex'),p='work/google-tts-cache/'+s.id+'-'+hash+'/whole-scene.wav';return fs.existsSync(p)?{path:p,sha256:sha(p)}:null;}).filter(Boolean);
const rewrite=text=>{for(const r of rules)if(text.includes(r.oldText))text=text.replace(r.oldText,r.newText);return text;};
const deep=x=>typeof x==='string'?rewrite(x):Array.isArray(x)?x.map(deep):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,deep(v)])):x;
const updatedLesson=deep(lesson),updatedManifest=deep(manifest),updatedBrief=deep(brief),updatedAudit=deep(audit);
for(const id of ids){const old=lesson.scenes.find(s=>s.id===id).voiceover.text,next=updatedLesson.scenes.find(s=>s.id===id).voiceover.text;assert.notEqual(next,old);assert.equal(prevoicingSourceNarration(row.lesson,id,old),next);assert(!next.includes('\u2014'));for(const r of rules.filter(r=>r.scene===id)){assert(old.includes(r.oldText));assert(next.includes(r.newText));assert(!next.includes(r.oldText));}}
for(const scene of updatedLesson.scenes)if(!ids.includes(scene.id))assert.deepEqual(scene,beforeLesson.scenes.find(s=>s.id===scene.id),'Unchanged scene was modified');
save(row.lessonInput,updatedLesson);
updatedBrief.source.lessonSha256=sha(row.lessonInput);updatedBrief.rootRuling297={path:'docs/production/claude-pm/codex-prompts/297-physics-m6-v06-v09-rewordings.md',sha256:sha('docs/production/claude-pm/codex-prompts/297-physics-m6-v06-v09-rewordings.md'),changedScenes:ids,humanListening:'pending',speechRequested:false};save(row.recordingBrief,updatedBrief);
save(row.manifest,updatedManifest);
updatedAudit.characters=updatedLesson.scenes.reduce((n,s)=>n+s.voiceover.text.length,0);
for(const s of updatedAudit.scenes){s.characters=s.text.length;assert.equal(s.text,updatedLesson.scenes.find(x=>x.id===s.id).voiceover.text);}
updatedAudit.brief297={authority:updatedBrief.rootRuling297,oldCharacters:original(prep).find(r=>r.lesson===row.lesson).characters,newCharacters:updatedAudit.characters};save(row.sourceAudit,updatedAudit);
const candidate='work/brief259/physics/candidates/phys-y12-m6-'+version+'/source-audit.json';const candidateAudit=deep(original(candidate));candidateAudit.characters=candidateAudit.scenes.reduce((n,s)=>n+s.text.length,0);for(const s of candidateAudit.scenes)s.characters=s.text.length;candidateAudit.brief297=updatedAudit.brief297;save(candidate,candidateAudit);
row.characters=updatedAudit.characters;row.brief297={changedScenes:ids,notBeforeQuotaDay:'2026-12-14',maximumRequests:3};save(prep,rows);
const p=spawnSync('python',['-I','work/physics-prebuild/make-provisional.py',row.lesson],{encoding:'utf8',windowsHide:true});assert.equal(p.status,0,p.stderr);
const provisional=read('work/physics-prebuild/p-y12-m6-'+version+'/lesson.json'),oldProvisional=read(W+'/before/work/physics-prebuild/p-y12-m6-'+version+'/lesson.json');
// root ruling, brief 298. Retain provisional timing for every unrelated scene.
const merged=structuredClone(oldProvisional);
merged.scenes=merged.scenes.map(s=>ids.includes(s.id)?provisional.scenes.find(x=>x.id===s.id):s);
save('work/physics-prebuild/p-y12-m6-'+version+'/lesson.json',merged);
for(const s of merged.scenes){if(ids.includes(s.id))assert.equal(s.voiceover.text,updatedLesson.scenes.find(x=>x.id===s.id).voiceover.text);if(!ids.includes(s.id))assert.deepEqual(s,oldProvisional.scenes.find(x=>x.id===s.id));}
designCues(updatedManifest,updatedLesson);const gate=checkProductionBrief(process.cwd(),row.recordingBrief,{stage:'recording',expectedLessonPath:row.lessonInput});save(W+'/'+version+'-recording-gate.json',gate);assert(gate.ready,JSON.stringify(gate.blockers));
assert.equal(sha(row.source),sourceBefore,'Written design must remain unchanged');for(const b of baseline)assert.equal(sha(b.path),b.sha256);
const plan={brief:297,lesson:row.lesson,changedScenes:ids,oldCharacters:lesson.scenes.reduce((n,s)=>n+s.voiceover.text.length,0),newCharacters:updatedAudit.characters,maximumRequests:3,maximumFreshTakesPerScene:3,notBeforeQuotaDay:'2026-12-14',priority:'After brief 296, v09 then v06',designUnchanged:true,unchangedCacheBaseline:baseline,inputs:[row.source,row.lessonInput,row.manifest,row.recordingBrief,row.sourceAudit,'scripts/lib/google-prevoicing-revisions.mjs'].map(path=>({path,sha256:sha(path)})),newSceneText:ids.map(id=>({scene:id,text:updatedLesson.scenes.find(s=>s.id===id).voiceover.text})),speechRequestsNow:0,humanListening:'pending'};
save(W+'/'+version+'-plan.json',plan);console.log(JSON.stringify({oldCharacters:plan.oldCharacters,newCharacters:plan.newCharacters,recordingGate:gate.ready,maximumRequests:3,speechRequestsNow:0}));

}

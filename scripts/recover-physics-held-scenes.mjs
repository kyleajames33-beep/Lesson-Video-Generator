// 1 December 2026, root ruling, brief 291. Saved takes first, then at most three fresh takes per held scene.
// No narration edits, rendering or publication. Existing passing caches and historical reports stay intact.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {createHash,randomUUID} from 'node:crypto';import {spawnSync} from 'node:child_process';
import {freshTakeRoot,repairPriority,heldPhysicsLessons,finishFirstPlan,voiceTextHash} from './lib/google-finish-first.mjs';
import {recheckSavedGoogleTake,designCues,cutGoogleBatch} from './lib/google-batch-voice.mjs';
import {pronunciationText} from './lib/google-pronunciation.mjs';
import {googleSceneHasLongPause} from './lib/google-batch-checks.mjs';
import {googleQuotaDay,requestsInGoogleQuotaDay,isGoogleSpeechLimit,isGoogleSpeechSpendCap} from './lib/google-request-budget.mjs';
import {pcmWav,decodePcm} from './lib/media-tools.mjs';
import {checkProductionBrief} from './lib/production-brief.mjs';
// root ruling, brief 293: preserve the earlier recovery reports when rechecking under new rules.
const W=process.argv.find(a=>a.startsWith('--work-root='))?.slice(12)??'work/brief291',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
// root ruling, brief 298
if(W==='work/brief298')assert(process.argv.includes('--offline'));
assert(['work/brief298','work/brief297/v09','work/brief297/v06','work/brief291','work/brief293','work/brief296/v11'].includes(W),'Unsupported recovery work folder'); // root ruling, brief 296
const onlyLessons=process.argv.find(a=>a.startsWith('--lessons='))?.slice(10).split(','); // root ruling, brief 296
if(W==='work/brief296/v11')assert.deepEqual(onlyLessons,['phys-y12-m6-v11'],'Brief 296 fresh speech is limited to v11'); // root ruling, brief 296
if(W.startsWith('work/brief297/')){
 const id=W.split('/').at(-1);
 assert.deepEqual(onlyLessons,['phys-y12-m6-'+id]);
 assert.equal(process.env.GOOGLE_TTS_SCHEDULED_DISPATCH,googleQuotaDay());
 assert(googleQuotaDay()>='2026-12-14');
}
if(W==='work/brief293')assert(process.argv.includes('--offline'),'Brief 293 only rechecks saved takes');
const save=(p,x)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n');};
const files=d=>fs.existsSync(d)?fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(d+'/'+e.name):[d+'/'+e.name]):[];
const ledger=()=>fs.readFileSync('work/google-tts-requests.jsonl','utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const cacheOf=s=>'work/google-tts-cache/'+s.id+'-'+voiceTextHash(s.text);
if(!process.argv.includes('--execute')){console.log(JSON.stringify(finishFirstPlan(),null,2));process.exit(0);}
const offline=process.argv.includes('--offline'),day=googleQuotaDay(),started=ledger().length,locks=['work/brief245/root/stills.lock','out/explainer/.stills-lock'];
// root ruling, brief 296: the approved rewordings wait for tomorrow's scheduled quota window.
if(W==='work/brief296/v11'){assert(day>='2026-12-06','Brief 296 v11 waits until tomorrow');assert.equal(process.env.GOOGLE_TTS_SCHEDULED_DISPATCH,day,'Scheduled dispatch required');}
let token=process.env.GOOGLE_TTS_LOCK_TOKEN,own=false;
if(process.argv.includes('--parent-lock')){for(const l of locks)assert.equal(read(l+'/owner.json').token,token,'Parent audio lock required');}
else{for(const l of locks)assert(!fs.existsSync(l),'Tonight or another production run is still active');token=randomUUID();own=true;for(const l of locks){fs.mkdirSync(l);save(l+'/owner.json',{brief:291,pid:process.pid,token,task:'Saved Physics take recovery and finish-first voice'});}}
function run(args,log,env={}){fs.mkdirSync(path.dirname(log),{recursive:true});const fd=fs.openSync(log,'a');const p=spawnSync(process.execPath,args,{windowsHide:true,env:{...process.env,...env},stdio:['ignore',fd,fd]});fs.closeSync(fd);if(p.error)throw p.error;return p.status;}
async function resources(){
 while(true){const p=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"$m=Get-CimInstance Win32_OperatingSystem;[Console]::Write(($m.FreePhysicalMemory.ToString()+','+$m.FreeVirtualMemory.ToString()))"],{windowsHide:true,encoding:'utf8'});const [ram,virtual]=p.stdout.trim().split(',').map(Number);if(p.status===0&&ram>=.8*1024*1024&&virtual>=2.5*1024*1024)return;
  save(W+'/resource-wait.json',{at:new Date().toISOString(),thresholdsUnchanged:true});await new Promise(r=>setTimeout(r,30000));assert.equal(googleQuotaDay(),day,'Quota day changed while waiting for resources');
 }
}
async function python(args,log){await resources();const fd=fs.openSync(log,'a');const p=spawnSync('work/brief124/venv/Scripts/python.exe',args,{windowsHide:true,stdio:['ignore',fd,fd]});fs.closeSync(fd);assert.equal(p.status,0,'Local check failed: '+log);}
const receipts=[],preflights=new Map();let rows,baseline,providerExitCode=0;
async function check(row,s,c,stem){
 const m=read(row.manifest),input=read(row.lessonInput),audit=read(row.sourceAudit);
 const spokenText=pronunciationText(s.text,{math:!!m.mathPronunciation}).spokenText;
 if(c.uncutBatch){
  // root ruling, brief 291: a saved batch with a failed boundary check is tried locally before fresh speech.
  const group=c.group.map(id=>m.scenes.find(s=>s.id===id));assert(group.every((x,i)=>x&&voiceTextHash(x.text)===c.textHashes[i]),'Saved batch contains older neighbouring narration');
  const root=W+'/batch-recuts/'+sha(c.file).slice(0,16);fs.mkdirSync(root,{recursive:true});
  const texts=group.map(s=>pronunciationText(s.text,{math:!!m.mathPronunciation}).spokenText),guide=root+'/guide.json';
  if(!fs.existsSync(guide)){fs.writeFileSync(root+'/guide.txt',texts.join('\n\n'));await python(['scripts/align-google-scene.py',c.file,root+'/guide.txt',guide],root+'/guide.log');}
  const chunks=cutGoogleBatch(decodePcm(c.file),read(guide),texts),index=c.group.indexOf(s.id),file=root+'/'+s.id+'.wav';
  if(!fs.existsSync(file))fs.writeFileSync(file,pcmWav(chunks[index]),{flag:'wx'});c={...c,file,originalBatch:c.file,alignment:null,recognition:null};
 }
 fs.mkdirSync(path.dirname(stem),{recursive:true});let alignment=c.alignment,recognition=c.recognition;
 if(!alignment||!fs.existsSync(alignment)){alignment=stem+'-alignment.json';fs.writeFileSync(stem+'.txt',spokenText);await python(['scripts/align-google-scene.py',c.file,stem+'.txt',alignment],stem+'-alignment.log');}
 if(!recognition||!fs.existsSync(recognition)){recognition=stem+'-recognition.json';await python(['scripts/recognise-google-scenes.py',recognition,c.file],stem+'-recognition.log');}
 const data=read(recognition),recognised=Array.isArray(data)?data:data[c.file]??(Object.keys(data).length===1?Object.values(data)[0]:null);assert(Array.isArray(recognised)&&recognised.length,'No transcript for '+c.file);
 return recheckSavedGoogleTake({scene:s,spokenText,file:c.file,stem,aligned:read(alignment),recognised,cues:audit.scenes.find(x=>x.id===s.id).boldCues,deliberateLongPauses:googleSceneHasLongPause(input.scenes.find(x=>x.id===s.id))});
}
function accept(s,proof,receipt,original,manifest,usage={total_input_tokens:0,total_output_tokens:0}){
 const cache=cacheOf(s);assert(!fs.existsSync(cache+'/whole-scene.wav'),'Passing audio must never be overwritten');fs.mkdirSync(cache,{recursive:true});
 const bytes=pcmWav(proof.pcm),quality={...proof.result,originalAudioSha256:proof.result.audioSha256,audioSha256:createHash('sha256').update(bytes).digest('hex')};
 fs.writeFileSync(cache+'/whole-scene.wav',bytes,{flag:'wx'});save(cache+'/whole-scene.alignment.json',proof.aligned);
 save(cache+'/whole-scene.generation.json',{model:'gemini-3.8-flash-tts',voice:'voice_shdbjsxcrr0a',text:pronunciationText(s.text,{math:!!manifest.mathPronunciation}).spokenText,usage,batch:{kind:'saved or fresh recovery, brief 291',size:1,quality,receipt},original,accounting:'Original request is preserved in the ledger and source report. Saved-take recovery adds no billed usage; fresh recovery retains its provider usage.'});
}
function candidates(row,s,recoveryFiles,metadataFiles){
 const out=[],textHash=voiceTextHash(s.text);
 for(const rp of files('work/google-batch-voice/'+row.lesson).filter(p=>p.endsWith('/report.json'))){
  const report=read(rp),dir=path.dirname(rp).replaceAll('\\','/'),names=fs.readdirSync(dir),wavs=names.filter(n=>n.endsWith('.wav')&&!n.includes('edge-cleaned')).map(n=>dir+'/'+n),hashes=new Map(wavs.map(p=>[sha(p),p]));
  for(const c of report.checks??[])if(c.scene===s.id&&c.textSha256===textHash){const wav=hashes.get(c.audioSha256);if(wav)out.push({file:wav,alignment:wav.replace(/\.wav$/,'.json'),report:rp});}
  for(const [i,a]of(report.attempts??[]).entries()){
   const ids=a.scenes??[a.scene],hs=a.textHashes??[a.textHash],at=ids.indexOf(s.id);if(at<0||hs[at]!==textHash)continue;
   const stem=dir+'/'+String(i+1).padStart(2,'0')+'-request',wav=ids.length===1?stem+'.wav':stem+'-'+s.id+'.wav';
   if(fs.existsSync(wav))out.push({file:wav,alignment:wav.replace(/\.wav$/,'.json'),report:rp});
   else if(ids.length>1&&fs.existsSync(stem+'.wav'))out.push({file:stem+'.wav',uncutBatch:true,group:ids,textHashes:hs,report:rp});
  }
  const recognition=names.filter(n=>n.endsWith('.recognition.json')).map(n=>dir+'/'+n);
  for(const c of out.filter(x=>x.report===rp))c.recognition=recognition.find(p=>Array.isArray(read(p)[c.file]));
 }
 for(const rp of recoveryFiles){
  let data;try{data=read(rp);}catch{continue;}if(!Array.isArray(data))continue;
  for(const r of data.filter(r=>r.lesson===row.lesson&&r.scene===s.id)){
   for(const c of r.candidates??[])if(c.result?.textSha256===textHash&&fs.existsSync(c.file))out.push(c);
   for(const a of r.freshAttempts??[]){if((a.result?.textSha256??a.accepted?.result?.textSha256)!==textHash||!fs.existsSync(a.file))continue;
    const root=path.dirname(rp).replaceAll('\\','/'),dirs=[root+'/'+row.lesson+'/'+s.id+'/fresh-'+a.attempt,root+'/'+row.lesson+'/fresh-'+a.attempt];
    const dir=dirs.find(d=>fs.existsSync(d+'/alignment.json'));if(dir)out.push({file:a.file,alignment:dir+'/alignment.json',recognition:dir+'/recognition.json',report:rp});
   }
  }
 }
 // root ruling, brief 291: later nights also recheck this brief's own previous fresh takes.
 for(const rp of [...new Set([W,'work/brief291','work/brief296/v11','work/brief297/v09','work/brief297/v06'])].flatMap(root=>files(root+'/'+row.lesson+'/'+s.id)).filter(p=>p.endsWith('/result.json'))){
  const a=read(rp);if(a.result?.textSha256!==textHash||!a.file||!fs.existsSync(a.file))continue;
  const dir=path.dirname(rp).replaceAll('\\','/');out.push({file:a.file,alignment:dir+'/checked-alignment.json',recognition:dir+'/checked-recognition.json',report:rp});
 }
 // root ruling, brief 291: include paid audio saved before an older recovery process could write its result.
 for(const metaPath of metadataFiles.filter(p=>p.includes('/'+row.lesson+'/')&&p.includes('/'+s.id+'-'+textHash+'/'))){
  const meta=read(metaPath),file=metaPath.replace(/\.generation.json$/,'.wav');if(!fs.existsSync(file))continue;
  const manifest=read(row.manifest),spoken=pronunciationText(s.text,{math:!!manifest.mathPronunciation}).spokenText;
  if((meta.text??meta.pronunciationText)!==spoken)continue;
  const at=metaPath.lastIndexOf('/cache/'),root=at>=0?metaPath.slice(0,at):path.dirname(metaPath).replaceAll('\\','/');
  const alignment=[file.replace(/\.wav$/,'.alignment.json'),root+'/alignment.json',root+'/checked-alignment.json'].find(p=>fs.existsSync(p));
  const recognition=[root+'/recognition.json',root+'/checked-recognition.json',file.replace(/\.wav$/,'.recognition.json')].find(p=>fs.existsSync(p));
  out.push({file,alignment,recognition,report:metaPath});
 }
 // root ruling, brief 298
 const order=c=>Number(c.file.match(/\/fresh-(\d+)\//)?.[1]??0);
 out.sort((a,b)=>order(a)-order(b));
 const seen=new Set();return out.filter(c=>{const h=sha(c.file);if(seen.has(h))return false;seen.add(h);return true;});
}
function rebind(row){
 const outstanding=receipts.filter(r=>r.lesson===row.lesson&&!r.accepted).map(r=>({scene:r.scene,reason:r.blocked??'Still held after brief 291 checks',lastCheck:r.freshAttempts?.at(-1)?.result??r.candidates?.at(-1)?.result??null,previousHolds:r.previousHolds}));
 const archive=W+'/hold-history/'+row.lesson+'/'+new Date().toISOString().replace(/[:.]/g,'-');
 for(const h of row.holds){const dest=archive+'/'+path.basename(h.path);fs.mkdirSync(path.dirname(dest),{recursive:true});assert(path.resolve(h.path).startsWith(path.resolve('work/brief259/physics')+path.sep));assert(path.resolve(dest).startsWith(path.resolve(W)+path.sep));fs.renameSync(h.path,dest);}
 row.holds=[];
 if(outstanding.length){const report=W+'/'+row.lesson+'/held-report.json';save(report,{state:'stopped',error:'GOOGLE_TTS_SCENE_HOLDS: '+outstanding.map(s=>s.scene).join(', '),heldScenes:outstanding});const p=row.dir+'/quality-stop-brief291.json';save(p,{lesson:row.lesson,sourceSha256:row.sourceSha256,report,reportSha256:sha(report),heldScenes:outstanding,humanListening:'pending'});row.holds=[{path:p}];}
}
function assemble(){
 for(const wave of [...new Set(rows.map(r=>r.wave))]){
  const ids=rows.filter(r=>r.wave===wave&&!receipts.some(x=>x.lesson===r.lesson&&x.blocked)).map(r=>r.lesson);if(!ids.length)continue;
  const log=W+'/assembly-'+wave+'-'+day+'.log',code=run(['scripts/voice-physics-recording-wave.mjs',wave,'--execute'],log,{GOOGLE_TTS_LOCK_TOKEN:token,GOOGLE_TTS_SCHEDULED_DISPATCH:day,GOOGLE_TTS_REPAIR_LESSONS:ids.join(','),GOOGLE_TTS_ASSEMBLY_ONLY:'1'});assert([0,7].includes(code),'Cache-only assembly stopped: '+log);
 }
}
try{
 rows=heldPhysicsLessons().filter(r=>!onlyLessons||onlyLessons.includes(r.lesson));if(W.startsWith('work/brief297/'))assert.deepEqual(rows.map(r=>r.sceneIds),[[W.endsWith('v09')?'turning':'rejected-speeds']]);
 save(W+'/finish-first-before.json',finishFirstPlan()); // root ruling, brief 296
 baseline=rows.flatMap(r=>read(r.manifest).scenes).map(s=>cacheOf(s)+'/whole-scene.wav').filter(p=>fs.existsSync(p));baseline=[...new Set(baseline)].map(file=>({file,sha256:sha(file)}));save(W+'/passing-cache-baseline-'+day+'.json',baseline);
 const oldFiles=[...new Set(['work/brief297','work/brief282','work/brief283','work/brief284','work/brief286','work/brief287','work/brief291','work/brief296',W])].flatMap(files),recoveryFiles=oldFiles.filter(p=>/\/(?:recheck|recovery)-results.json$/.test(p)),metadataFiles=oldFiles.filter(p=>p.endsWith('/whole-scene.generation.json')); // root ruling, brief 296
 // root ruling, brief 291: complete every saved-take recheck before any new request.
 for(const row of rows)for(const id of row.sceneIds){
  const s=read(row.manifest).scenes.find(s=>s.id===id);assert(s);
  // root ruling, brief 291: keep the earlier exact difference when a revised wording has no matching saved take.
  const previousHolds=row.holds.flatMap(h=>(h.data.heldScenes??read(h.data.report).heldScenes??[]).filter(x=>x.scene===id).map(x=>({report:h.data.report,reason:x.reason,lastCheck:x.lastCheck,previousHolds:x.previousHolds})));
  const r={lesson:row.lesson,wave:row.wave,scene:id,candidates:[],accepted:null,freshAttempts:[],previousHolds};receipts.push(r);
  try{
   assert.equal(sha(row.source),row.sourceSha256,'Prepared design hash changed');for(const h of row.holds){assert.equal(h.data.sourceSha256,row.sourceSha256);assert.equal(sha(h.data.report),h.data.reportSha256);}designCues(read(row.manifest),read(row.lessonInput));
   if(!preflights.has(row.lesson)){const gate=checkProductionBrief(process.cwd(),row.recordingBrief,{stage:'recording',expectedLessonPath:row.lessonInput});save(W+'/'+row.lesson+'/recording-gate.json',gate);assert(gate.ready,'Recording-stage brief is not ready: '+JSON.stringify(gate.blockers));preflights.set(row.lesson,[row.source,row.manifest,row.lessonInput,row.recordingBrief,row.sourceAudit].map(file=>({file,sha256:sha(file)})));}
   if(fs.existsSync(cacheOf(s)+'/whole-scene.wav')){r.accepted={kind:'Previously accepted cache retained',file:cacheOf(s)+'/whole-scene.wav'};continue;}
   const passes=[];
   for(const [i,c]of candidates(row,s,recoveryFiles,metadataFiles).entries()){
    const stem=W+'/'+row.lesson+'/'+id+'/saved-'+sha(c.file).slice(0,16),receipt=stem+'-result.json';let proof;
    try{proof=await check(row,s,c,stem);r.candidates.push({...c,originalSha256:sha(c.file),pass:proof.result.pass,result:proof.result});save(receipt,r.candidates.at(-1));if(proof.result.pass)passes.push({proof,receipt,c});}
    catch(error){r.candidates.push({...c,pass:false,unavailable:error.message});}
   }
   // root ruling, brief 298. Keep original take order even when cleanup was needed.
   const best=passes[0];if(best){accept(s,best.proof,best.receipt,best.c,read(row.manifest));r.accepted={kind:'Saved take cleared under rules through brief 298',file:best.proof.audioFile,result:best.proof.result};}
  }catch(error){r.blocked=error.message;}
  save(W+'/recheck-results.json',receipts);console.log(row.lesson+' '+id+': '+(r.accepted?'cleared':'held')+' ('+r.candidates.length+' saved takes)');
 }
 save(W+'/recheck-results.json',receipts);for(const row of rows)if(!receipts.some(r=>r.lesson===row.lesson&&r.blocked))rebind(row);
 assemble();
 if(!offline){
  const ordered=[...rows].sort((a,b)=>repairPriority(a)-repairPriority(b)||receipts.filter(r=>r.lesson===a.lesson&&!r.accepted).length-receipts.filter(r=>r.lesson===b.lesson&&!r.accepted).length||a.lesson.localeCompare(b.lesson));
  let stopped=false;
  for(const row of ordered){
   for(const r of receipts.filter(r=>r.lesson===row.lesson&&!r.accepted&&!r.blocked)){
    const m=read(row.manifest),s=m.scenes.find(s=>s.id===r.scene),scene=read(row.lessonInput).scenes.find(s=>s.id===r.scene);
    for(let n=1;n<=3;n++){
     if(googleQuotaDay()!==day||requestsInGoogleQuotaDay(ledger()).length>=99){stopped=true;providerExitCode=4;break;} // root ruling, brief 296: propagate quota stop to the priority scheduler.
     // root ruling, brief 291: a repair uses the exact inputs that passed the recording gate.
     for(const f of preflights.get(row.lesson))assert.equal(sha(f.file),f.sha256,'Recording inputs changed before fresh speech: '+f.file);
     // root ruling, brief 291: preserve the three-take allowance across quota nights and restarts.
     const base=freshTakeRoot(row,r.scene,W);
     if(base.endsWith('/dec15')||base.endsWith('/dec16')){
      assert.equal(process.env.GOOGLE_TTS_SCHEDULED_DISPATCH,day,'Scheduled dispatch required');
      assert(day>=row.dec15Repair.notBeforeQuotaDay);
     }
     const dir=base+'/fresh-'+n,receipt=dir+'/result.json';
     // root ruling, brief 298. Never reuse earlier wording as a fresh result.
     if(fs.existsSync(receipt)){const a=read(receipt);
      if(a.result?.textSha256&&a.result.textSha256!==voiceTextHash(s.text)){
       r.blocked='Previous wording exhausted. See brief 297 priority results for the revised wording.';break;
      }
      r.freshAttempts.push(a);if(a.pass){r.accepted=a.accepted;break;}continue;}
     assert(!fs.existsSync(dir),'Partial paid attempt requires inspection before retry: '+dir);fs.mkdirSync(dir,{recursive:true});
     save(dir+'/input.json',{id:row.lesson,fps:30,scenes:[scene]});save(dir+'/manifest.json',{...m,scenes:[{...s,audioFile:dir+'/take.wav'}]});
     await resources();const before=ledger().length,log=dir+'/generation.log',code=run(['scripts/generate-google-audio.mjs',dir+'/manifest.json',dir+'/input.json',dir+'/unused-measured.json'],log,{GOOGLE_TTS_BATCH_MODE:'0',GOOGLE_TTS_CAPTURE_ONLY:'1',GOOGLE_TTS_REQUEST_BUDGET:'1',GOOGLE_TTS_CACHE_ROOT:dir+'/cache'});
     if(code!==0){const message=fs.readFileSync(log,'utf8');r.blocked='Fresh request stopped; inspect '+log;stopped=true;providerExitCode=isGoogleSpeechSpendCap(message)?5:isGoogleSpeechLimit(message)?4:1;save(W+'/provider-stop.json',{lesson:row.lesson,scene:r.scene,log,quotaOrSpendStop:isGoogleSpeechLimit(message),exitCode:providerExitCode,requests:ledger().length-before});break;}
     const raw=dir+'/cache/'+s.id+'-'+voiceTextHash(s.text)+'/whole-scene.wav';assert.equal(ledger().length-before,1);
     let a={attempt:n,quotaDay:day,requests:1,file:raw,pass:false};
     try{const proof=await check(row,s,{file:raw},dir+'/checked');a.result=proof.result;a.pass=proof.result.pass;if(a.pass){const generation=read(raw.replace(/\.wav$/,'.generation.json'));accept(s,proof,receipt,{file:raw},m,generation.usage);a.accepted={kind:'Fresh take, brief 291',file:proof.audioFile,result:proof.result};r.accepted=a.accepted;}}
     catch(error){a.error=error.message;}
     save(receipt,a);r.freshAttempts.push(a);save(W+'/recovery-results.json',receipts);console.log(row.lesson+' '+s.id+' fresh '+n+': '+(a.pass?'pass':'held'));if(a.pass)break;
    }
    if(!r.accepted&&r.freshAttempts.length>=3)r.blocked='Three fresh takes under brief 291 still fail. Root listening or rewording is required before another request.';
    if(stopped)break;
   }
   rebind(row);assemble();if(stopped)break;
  }
 }
 for(const b of baseline)assert.equal(sha(b.file),b.sha256,'Previously passing cache changed');
 save(W+'/recovery-results.json',receipts);
 const report={quotaDay:day,requestsUsed:ledger().length-started,dailyUsed:requestsInGoogleQuotaDay(ledger()).length,offline,lessons:rows.map(r=>({lesson:r.lesson,held:receipts.filter(x=>x.lesson===r.lesson&&!x.accepted),cleared:receipts.filter(x=>x.lesson===r.lesson&&x.accepted),measuredPath:fs.existsSync(r.dir+'/hand-in.json')?r.measuredOutput:null,measuredSha256:fs.existsSync(r.dir+'/hand-in.json')?sha(r.measuredOutput):null})),humanListening:'pending'};
 save(W+'/hand-in.json',report);save(W+'/runs/'+new Date().toISOString().replace(/[:.]/g,'-')+'.json',report);save(W+'/next-run-plan.json',finishFirstPlan());
 // root ruling, brief 291: every nightly repair pass updates the per-lesson hand-in and actual board state.
 if(W==='work/brief291')assert.equal(run(['scripts/report-physics-held-scenes.mjs'],W+'/hand-in.log'),0,'Brief 291 hand-in stopped');
 console.log(JSON.stringify({requests:report.requestsUsed,completed:report.lessons.filter(r=>r.measuredPath).length,held:report.lessons.reduce((n,r)=>n+r.held.length,0)}));if(providerExitCode)process.exitCode=providerExitCode;
}finally{if(own)for(const l of [...locks].reverse()){assert.equal(read(l+'/owner.json').token,token);fs.unlinkSync(l+'/owner.json');fs.rmdirSync(l);}}

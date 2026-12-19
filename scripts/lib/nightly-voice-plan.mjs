import {finishFirstPlan} from './google-finish-first.mjs'; // root ruling, brief 291
// Pure planning and filesystem inspection only. Never requests speech.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {planGoogleBatches} from './google-batch-checks.mjs';
export const readVoiceJson=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
export const voiceModule=(row,stage)=>stage.moduleId??'C-M'+(row.lesson.match(/-m(\d)-/)?.[1]??stage.skillsModule??'unknown');
export function missingVoiceTakes(manifest){
  return manifest.scenes.filter(s=>s.text?.trim()).map(s=>{
    const hash=createHash('sha256').update(s.text).digest('hex');let audio=s.audioFile;
    const meta=audio.replace(/\.wav$/,'.generation.json');
    if(fs.existsSync(meta)&&readVoiceJson(meta).textSha256!==hash)audio=audio.replace(/\.wav$/,`-${hash.slice(0,12)}.wav`);
    const cache=`work/google-tts-cache/${s.id}-${hash}/whole-scene.wav`;
    return {id:s.id,textHash:hash,audio,cache,needsRequest:!fs.existsSync(audio)&&!fs.existsSync(cache)};
  });
}
export function estimateVoiceRow(row,{heldSceneIds=[]}={}){
  // 29 November 2026, root ruling, brief 284: held scenes do not consume the remaining-scene request estimate.
  const manifest=readVoiceJson(row.manifest),takes=missingVoiceTakes(manifest).map(t=>({...t,held:heldSceneIds.includes(t.id)})),missing=new Set(takes.filter(t=>t.needsRequest&&!t.held).map(t=>t.id));
  const plannedRequests=planGoogleBatches(manifest.scenes,missing).length;
  return {lesson:row.lesson,characters:row.characters,missingScenes:missing.size,plannedRequests,
    maximumWithOneQualityRetry:plannedRequests+missing.size,takes};
}
export function selectNightModule(rows,stage,isDelivered){
  const remaining=rows.filter(r=>!isDelivered(r));if(!remaining.length)return {moduleId:null,rows:[]};
  const moduleId=voiceModule(remaining[0],stage);
  return {moduleId,rows:remaining.filter(r=>voiceModule(r,stage)===moduleId)};
}
export function fitVoiceRows(estimates,cap=99){
  let used=0;const selected=[];
  for(const row of estimates){if(used+row.plannedRequests>cap)break;selected.push(row);used+=row.plannedRequests;}
  return {rows:selected,plannedRequests:used,unusedPlannedRequests:cap-used};
}
export function threeNightVoicePlan(config,{startDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}={}){
  const wave2=readVoiceJson('work/brief236/wave2-preparation.json');
  const delivered=new Set(wave2.filter(r=>fs.existsSync(`work/brief236/wave2/${r.lesson}/hand-in.json`)).map(r=>r.lesson));
  const nights=[];
  const stages=config.stages.map(stage=>({...stage,rows:readVoiceJson(stage.preparation),readiness:stage.status?readVoiceJson(stage.status):null}));
  const projected=new Set(),completed=new Set();
  for(const stage of stages)for(const row of stage.rows)if(fs.existsSync(`${stage.workRoot}/${row.lesson}/hand-in.json`))projected.add(stage.id+'/'+row.lesson);
  for(let n=0;n<3;n++){
    const date=new Date(Date.parse(startDate+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
    const c2=wave2.filter(r=>!delivered.has(r.lesson));
    if(c2.length||date<config.newOrderNotBeforeQuotaDay){const fit=fitVoiceRows(c2.map(estimateVoiceRow),config.dailyRequestCap);nights.push({date,start:'19:00 Australia/Sydney',stage:'C2 preserved remainder',lessons:fit.rows.map(({takes,...r})=>r),plannedRequests:fit.plannedRequests});for(const r of fit.rows)delivered.add(r.lesson);continue;}
    const stage=stages.find(s=>!fs.existsSync(s.aggregate)&&!completed.has(s.id));
    if(!stage){nights.push({date,state:'configured queue complete'});continue;}
    const rows=stage.rows,status=stage.readiness;
    // 29 November 2026, root ruling, brief 284: Physics quality holds leave remaining scenes eligible.
    const physics=/^P[5-8]$/.test(stage.id),sceneHolds=new Map(),held=rows.filter(r=>{const dir=stage.workRoot+'/'+r.lesson;if(!fs.existsSync(dir))return false;const files=fs.readdirSync(dir);if(physics){const ids=[...new Set(files.filter(n=>/^quality-stop-.*[.]json$/.test(n)).flatMap(n=>{const h=readVoiceJson(dir+'/'+n);return(h.heldScenes??[{scene:h.scene}]).map(s=>s.scene);}))];if(ids.length)sceneHolds.set(r.lesson,ids);}return files.some(n=>(physics?/^(?:timeout|local-check)-stop-.*[.]json$/:/^(?:timeout|quality|local-check)-stop-.*[.]json$/).test(n));});
    const estimates=new Map(rows.filter(r=>!held.includes(r)&&sceneHolds.has(r.lesson)).map(r=>[r.lesson,estimateVoiceRow(r,{heldSceneIds:sceneHolds.get(r.lesson)})]));
    const group=selectNightModule(rows.filter(r=>!held.includes(r)&&(!sceneHolds.has(r.lesson)||estimates.get(r.lesson).missingScenes>0)),stage,r=>projected.has(stage.id+'/'+r.lesson));
    if(!group.rows.length&&sceneHolds.size){nights.push({date,stage:stage.id,state:'scene quality holds',held:[...sceneHolds.keys()],heldScenes:Object.fromEntries(sceneHolds),plannedRequests:0});continue;}
    if(!group.rows.length&&held.length){nights.push({date,stage:stage.id,state:'repeated-timeout hold',held:held.map(r=>r.lesson),plannedRequests:0});continue;}
    if(!rows.length||!group.rows.length&&status?.pendingReadiness?.length){nights.push({date,stage:stage.id,state:'readiness hold',unreviewed:status?.pendingReadiness??[],
      note:'No unreviewed design enters a wave. Root must supply current source readiness, then re-run Physics preparation. Any actual C2 remainder takes precedence.'});continue;}
    if(!group.rows.length){nights.push({date,stage:stage.id,state:'complete wave hand-in pending',plannedRequests:0});completed.add(stage.id);continue;}
    const fit=fitVoiceRows(group.rows.map(r=>estimates.get(r.lesson)??estimateVoiceRow(r)),config.dailyRequestCap);nights.push({date,stage:stage.id,moduleId:group.moduleId,lessons:fit.rows.map(({takes,...r})=>({...r,heldScenes:sceneHolds.get(r.lesson)??[]})),plannedRequests:fit.plannedRequests});
    for(const row of fit.rows)projected.add(stage.id+'/'+row.lesson);
    if(rows.every(r=>projected.has(stage.id+'/'+r.lesson))&&!status?.pendingReadiness?.length&&!held.length&&!sceneHolds.size)completed.add(stage.id);
  }
  // 1 December 2026, root ruling, brief 291: new-lesson estimates are conditional on repairing started Physics first.
  const repairs=config.finishFirstPhysics?finishFirstPlan():[];
  if(repairs.length){
    const reserve=Math.min(config.dailyRequestCap,repairs.reduce((n,r)=>n+r.maximumFreshRequests,0));
    const first=nights[0];first.finishFirstRepairs=repairs;first.repairRequestsReserved=reserve;first.newLessonsOnlyAfterRepairs=true;
    const remaining=config.dailyRequestCap-reserve;let used=0;
    first.lessons=(first.lessons??[]).filter(r=>{if(used+r.plannedRequests>remaining)return false;used+=r.plannedRequests;return true;});
    if(reserve && first.state==='scene quality holds')first.state='scheduled scene repairs';
    first.plannedRequests=reserve+used;first.repairEstimate='Up to three fresh takes per currently held scene, after saved-take rechecks. Later nights depend on actual repair results.';
    for(const later of nights.slice(1)){delete later.lessons;delete later.held;delete later.heldScenes;later.stage='Physics finish-first';later.state='Rebuild the plan after the previous repair pass';later.plannedRequests=0;later.planPending=true;}
  }
  // root ruling, brief 296: reserve the first eligible night's priority requests before all other speech.
  for(const priority of config.priorityRepairs??[]){
    // root ruling, brief 298
    if(!['brief296','brief297'].includes(priority.id)||fs.existsSync(priority.handIn))continue;
    const first=nights.find(n=>n.date>=priority.notBeforeQuotaDay);if(!first)continue;
    const reserve=(first.priorityRequestsReserved??0)+priority.maximumRequests;
    (first.priorityRepairs??=[]).push({...priority,state:'queued before finish-first'});first.priorityRequestsReserved=reserve;
    const repairs=Math.min(first.repairRequestsReserved??0,Math.max(0,config.dailyRequestCap-reserve));
    let used=0;first.lessons=(first.lessons??[]).filter(r=>{if(used+r.plannedRequests>config.dailyRequestCap-reserve-repairs)return false;used+=r.plannedRequests;return true;});
    first.plannedRequests=reserve+repairs+used;
  }
  return {generatedAt:new Date().toISOString(),speechRequests:0,cap:config.dailyRequestCap,assumptions:'No-failure estimates from current prepared inputs and hand-ins. No future review approvals assumed; fallback retries are not reserved. Inspected v11 timeout gets one remaining retry; a second timeout holds that lesson and later P5 lessons continue.',nights};
}

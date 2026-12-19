// Brief 259 queue. Default/dry-run mode cannot invoke the speech generator.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {googleQuotaDay,requestsInGoogleQuotaDay} from './lib/google-request-budget.mjs';
import {readVoiceJson,selectNightModule,threeNightVoicePlan} from './lib/nightly-voice-plan.mjs';
// 30 November 2026, root ruling, brief 286: preserve the actual first-P6-night recognition report, including quota stops.
import {writeBrief286RecognitionReview} from './lib/google-brief286-review.mjs';
import {googleStageFailureCode} from './lib/google-stage-failure.mjs';

const config=readVoiceJson('docs/production/claude-pm/nightly-voice-order.json'),day=googleQuotaDay();
const W='work/brief259',LOCK='work/brief245/root/stills.lock',OTHER='out/explainer/.stills-lock';fs.mkdirSync(W,{recursive:true});
// Owner, 18 December. Use the normal scoped worker and its gates, one prerequisite at a time.
const firstLessons=(date,stage)=>date==='2026-12-18'&&stage==='P7'?['phys-y12-m7-v02','phys-y12-m7-v03']:[];
if(process.argv[2]!=='--execute'){
  const result=threeNightVoicePlan(config);
  result.beforePhysicsRepairs=firstLessons(process.argv[2]==='--preview-tomorrow'
    ?googleQuotaDay(Date.now()+86400000):day,config.stages.find(s=>!fs.existsSync(s.aggregate))?.id);
  result.priorityRepairs=(config.priorityRepairs??[]).map(r=>({...r,state:fs.existsSync(r.handIn)?'handed in':'pending before all lessons'}));
  fs.writeFileSync(W+'/next-three-nights.json',JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result,null,2));process.exit(0);
}
assert.equal(process.env.GOOGLE_TTS_SCHEDULED_DISPATCH,day,'Only the scheduled nightly parent can execute this queue');
if(day<config.newOrderNotBeforeQuotaDay){console.log('Preserved wave2 quota window: new order starts after tonight.');process.exit(0);}
let chosen;
for(const stage of config.stages){if(!fs.existsSync(stage.aggregate)){chosen=stage;break;}}
if(!chosen){console.log('Configured science queue complete. Return to the existing later-Maths tail.');process.exit(6);}
const rows=readVoiceJson(chosen.preparation),status=chosen.status&&readVoiceJson(chosen.status);
if(!rows.length){console.log(`Readiness hold: ${chosen.id}; ${status?.pendingReadiness?.length??0} designs await root review.`);process.exit(3);}
const group=selectNightModule(rows,chosen,r=>fs.existsSync(`${chosen.workRoot}/${r.lesson}/hand-in.json`));
if(!group.rows.length&&status?.pendingReadiness?.length){console.log('Readiness hold: remaining designs excluded from '+chosen.id);process.exit(3);}
function resourcesReady(){
  // 29 November 2026, brief 282: voice work must also respect the explainer stills reservation.
  if(fs.existsSync(LOCK)||fs.existsSync('out/explainer/.stills-lock'))return false;
  const p=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"$vm=Get-CimInstance Win32_OperatingSystem;$jobs=@(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object {$_.CommandLine -match 'generate-google-audio[.]mjs|render-explainer[.]mjs|render-isolated[.]mjs|pre-render-nov09[.]mjs'});[Console]::Write(($vm.FreePhysicalMemory.ToString()+','+$vm.FreeVirtualMemory.ToString()+','+$jobs.Count.ToString()))"],{encoding:'utf8',windowsHide:true});
  const [physical,virtual,jobs]=p.stdout.trim().split(',').map(Number);return p.status===0&&physical>=.8*1024*1024&&virtual>=2.5*1024*1024&&jobs===0;
}
while(!resourcesReady()){if(googleQuotaDay()!==day)process.exit(4);await new Promise(r=>setTimeout(r,30000));}
const token=randomUUID();fs.mkdirSync(LOCK);fs.writeFileSync(LOCK+'/owner.json',JSON.stringify({brief:259,task:chosen.id,pid:process.pid,token}));
// 29 November 2026, root ruling, brief 283: voicing runs alone; stills callers also need to see its reservation.
try{fs.mkdirSync(OTHER);fs.writeFileSync(OTHER+'/owner.json',JSON.stringify({brief:283,task:chosen.id,pid:process.pid,token}));}
catch(error){fs.unlinkSync(LOCK+'/owner.json');fs.rmdirSync(LOCK);throw error;}
try{
  const file=W+'/'+day+'-'+chosen.id+'.log',fd=fs.openSync(file,'a');
  const args=['physics','hms'].includes(chosen.type)?['scripts/voice-physics-recording-wave.mjs',chosen.wave,'--execute']:
    ['work/brief236/voice-wave-status.mjs',String(chosen.wave)];
  for(const lesson of firstLessons(day,chosen.id)){
    if(fs.existsSync(chosen.workRoot+'/'+lesson+'/hand-in.json'))continue;
    assert(group.rows.some(r=>r.lesson===lesson),'Prerequisite missing from selected module: '+lesson);
    assert.equal(googleQuotaDay(),day);
    const began=Date.now();
    fs.writeSync(fd,'Owner priority before repairs: '+lesson+'\n');
    const p=spawnSync(process.execPath,args,{windowsHide:true,env:{...process.env,GOOGLE_TTS_BATCH_MODE:'1',GOOGLE_TTS_NIGHT_MODULE:group.moduleId,GOOGLE_TTS_LOCK_TOKEN:token,GOOGLE_TTS_REPAIR_LESSONS:lesson},stdio:['ignore',fd,fd]});
    if(p.error)throw p.error;
    if(p.status!==0&&p.status!==7){
      const code=googleStageFailureCode({stageLog:fs.readFileSync(file,'utf8').slice(-6000),voiceLogs:[chosen.workRoot+'/'+lesson+'/voice.log'],began,status:p.status});
      if(code===null)throw Error('Priority lesson stopped. Inspect '+file+' before retry.');
      process.exitCode=code;break;
    }
    const ledger=fs.readFileSync('work/google-tts-requests.jsonl','utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
    if(requestsInGoogleQuotaDay(ledger).length>=config.dailyRequestCap){process.exitCode=4;break;}
  }
  if(config.finishFirstPhysics&&!process.exitCode){
    const repair=spawnSync(process.execPath,['scripts/recover-physics-held-scenes.mjs','--execute','--parent-lock'],{windowsHide:true,env:{...process.env,GOOGLE_TTS_LOCK_TOKEN:token},stdio:['ignore',fd,fd]});
    if(repair.error||![0,4,5].includes(repair.status))throw Error('Brief 291 recovery stopped; inspect '+file);
    if(repair.status)process.exitCode=repair.status;
    const ledger=fs.readFileSync('work/google-tts-requests.jsonl','utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
    if(process.exitCode!==5&&requestsInGoogleQuotaDay(ledger).length>=config.dailyRequestCap){process.exitCode=4;console.log('Brief 291 repairs used the remaining nightly requests.');}
  }
  const began=Date.now();
  const p=[3,4,5].includes(process.exitCode)?{status:0}:spawnSync(process.execPath,args,{windowsHide:true,env:{...process.env,GOOGLE_TTS_BATCH_MODE:'1',GOOGLE_TTS_NIGHT_MODULE:group.moduleId??'',GOOGLE_TTS_LOCK_TOKEN:token},stdio:['ignore',fd,fd]});fs.closeSync(fd);
  if(p.error||p.status!==0){
    const code=googleStageFailureCode({stageLog:fs.readFileSync(file,'utf8').slice(-6000),
      voiceLogs:rows.map(r=>`${chosen.workRoot}/${r.lesson}/voice.log`),began,status:p.status});
    if(code!==null)process.exitCode=code;
    else throw Error('Voice stage '+chosen.id+' stopped. Inspect '+file+' before retry.');
  }else if([3,4,5].includes(process.exitCode))console.log('Voice queue stopped at a readiness, request or spend gate.');
  else if(chosen.type==='physics'&&readVoiceJson(chosen.status).pendingReadiness.length)process.exitCode=3;
  else console.log('Night module completed: '+group.moduleId+'. Next module waits for the next quota night.');
}finally{
  // 30 November 2026, root ruling, brief 286: no listening approval is inferred from these substitutions.
  writeBrief286RecognitionReview({stage:chosen.id,quotaDay:day});
  assert.equal(readVoiceJson(OTHER+'/owner.json').token,token);fs.unlinkSync(OTHER+'/owner.json');fs.rmdirSync(OTHER);
  assert.equal(readVoiceJson(LOCK+'/owner.json').token,token);fs.unlinkSync(LOCK+'/owner.json');fs.rmdirSync(LOCK);
}

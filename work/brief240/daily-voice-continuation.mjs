// Owner order, 17 November: Year 12 Maths, Chemistry wave 1, Year 11 Maths.
// Whole-lesson quota gates and exact-text caches remain in the existing workers.
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {googleQuotaDay,isGoogleSpeechLimit,isGoogleSpeechSpendCap} from '../../scripts/lib/google-request-budget.mjs';
const B='work/brief240', path=B+'/daily-voice-state.json';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const configuration=read('docs/production/claude-pm/nightly-voice-order.json');
if(process.argv[2]==='--dry-run'){
 const result=spawnSync(process.execPath,['scripts/nightly-voice-dispatch.mjs','--dry-run'],{windowsHide:true,stdio:'inherit'});
 process.exit(result.status??1);
}
const day=googleQuotaDay(), old=fs.existsSync(path)?read(path):null;
const billingFile='work/brief262/billing-test/result.json';
const billingEvidence=process.argv[2]==='--resume-p5-billing-test'&&fs.existsSync(billingFile)?read(billingFile):null;
const sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const billingResume=!!billingEvidence&&billingEvidence.quotaDay===day&&billingEvidence.requestsUsed===1
 && billingEvidence.gate?.pass===true&&billingEvidence.provider?.status===200
 && old?.quotaDay===day&&old.phase==='hold; inspect without retry'
 && old.error==='Science queue stopped; inspect its voice log before retry'
 && billingEvidence.heldStateSha256===sha(path)
 && fs.existsSync(billingEvidence.canonicalAudio)&&sha(billingEvidence.canonicalAudio)===billingEvidence.audioSha256;
const recoveryPath='work/brief280/science-resume-2026-11-27.json';
const recovery=process.argv[2]==='--resume-inspected-science-hold'&&fs.existsSync(recoveryPath)?read(recoveryPath):null;
const scienceResume=!!recovery&&recovery.quotaDay===day&&recovery.heldStateSha256===sha(path)
 &&old?.phase==='hold; inspect without retry'&&old.error==='Science queue stopped; inspect its voice log before retry'
 &&sha(recovery.qualityHold)===recovery.qualityHoldSha256;
const brief282Path='work/brief282/nightly-resume.json';
const brief282=process.argv[2]==='--resume-brief282'&&fs.existsSync(brief282Path)?read(brief282Path):null;
// 28 November 2026, root ruling, brief 282: resume after all original held takes passed the new checks.
const brief282Resume=!!brief282&&brief282.quotaDay===day&&brief282.heldStateSha256===sha(path)
 &&brief282.recoverySha256===sha(brief282.recovery)&&read(brief282.recovery).every(r=>r.accepted&&!r.needsFresh);
// root ruling, 14 December 2026: the 9 December brief 296 stop was a DNS failure (no request reached the provider,
// no audio). Resume only that exact hold, only after root's inspection record exists and the partial attempt was set aside.
const networkInspection='work/brief296/v11/network-failure-2026-12-09/root-inspection.json';
const networkResume=process.argv[2]==='--resume-network-failure'&&fs.existsSync(networkInspection)
 &&old?.quotaDay==='2026-12-09'&&old.phase==='hold; inspect without retry'
 &&old.error==='Brief296 priority repair stopped; inspect its log before retry'
 &&!fs.existsSync('work/brief296/v11/provider-stop.json')
 &&!fs.existsSync('work/brief296/v11/phys-y12-m6-v11/stop-and-pull/fresh-1')
 // root ruling, 14 December 2026: the resumed run then stopped only because report-physics-held-scenes.mjs saw this
 // launcher's new fingerprint. Root re-pinned it (work/brief293/code-files.json) and resumes the same quota window.
 ||process.argv[2]==='--resume-network-failure'&&fs.existsSync(networkInspection)
 &&old?.quotaDay==='2026-12-13'&&old.phase==='hold; inspect without retry'
 &&old.error==='Science queue stopped; inspect its voice log before retry'
 &&fs.existsSync('work/brief296/v11/network-failure-2026-12-09/fingerprint-repin.json');
const inspectedResume=networkResume||billingResume||scienceResume||brief282Resume||(process.argv[2]==='--resume-inspected-hold'
 && old?.quotaDay===day && old.phase==='hold; inspect without retry'
 && old.error?.includes('Year 12 worker: stopped; inspect without retry'));
if(process.argv[2]&&!inspectedResume)throw Error('No matching inspected hold to resume');
if(inspectedResume)fs.copyFileSync(path,B+'/daily-voice-state-'+day+(billingResume?'-before-billing-test-resume.json':scienceResume?'-before-science-resume.json':brief282Resume?'-before-brief282-resume.json':'-before-inspected-resume.json'),fs.constants.COPYFILE_EXCL);
if(!inspectedResume&&old && !['quota stop','waiting for next recording preparation','complete'].includes(old.phase))throw Error('Previous continuation needs inspection; no automatic retry');
if(!inspectedResume&&old?.quotaDay===day)throw Error('This quota window was already processed; no automatic retry');
const state={quotaDay:day,startedAt:new Date().toISOString(),phase:'starting',speechOrder:['Preserved existing Maths hand-ins and Chemistry waves1/2 remainder',...configuration.stages.map(s=>s.id)],configuration:'docs/production/claude-pm/nightly-voice-order.json'};
const save=()=>fs.writeFileSync(path,JSON.stringify({...state,updatedAt:new Date().toISOString()},null,2)+'\n');
const log=text=>fs.appendFileSync('docs/production/claude-pm/status.md','\nVoice continuation, '+day+': '+text+'\n');
const run=(args,label)=>{const fd=fs.openSync(B+'/'+day+'-'+label+'.log','a');try{return spawnSync(process.execPath,args,{windowsHide:true,env:{...process.env,GOOGLE_TTS_BATCH_MODE:'1',GOOGLE_TTS_INSPECTED_RESUME:inspectedResume?day:'',GOOGLE_TTS_SCHEDULED_DISPATCH:day},stdio:['ignore',fd,fd]});}finally{fs.closeSync(fd);}};
function resourcesReady(){
 const check=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"$vm=Get-CimInstance Win32_OperatingSystem;$jobs=@(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object {$_.CommandLine -match 'generate-google-audio[.]mjs|render-explainer[.]mjs|render-isolated[.]mjs|pre-render-nov09[.]mjs'});[Console]::Write(($vm.FreePhysicalMemory.ToString()+','+$vm.FreeVirtualMemory.ToString()+','+$jobs.Count.ToString()))"],{encoding:'utf8',windowsHide:true});
 const [physical,virtual,jobs]=check.stdout.trim().split(',').map(Number);
 return check.status===0&&physical>=.8*1024*1024&&virtual>=2.5*1024*1024&&jobs===0;
}
save();
try {
 const localParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 if(!inspectedResume&&Number(localParts.hour)<19)throw Error('Scheduled continuation starts only after 19:00 Sydney');
 // root ruling, brief 296: tomorrow's v11 repairs precede every other speech worker.
 // root ruling, brief 298
 for(const priority of configuration.priorityRepairs.filter(r=>['brief296','brief297'].includes(r.id))){
 if(priority&&day>=priority.notBeforeQuotaDay&&!fs.existsSync(priority.handIn)){
  state.phase=priority.id==='brief296'?'Brief296 priority scene repairs':'Brief297 priority scene repairs';save();
  while(!resourcesReady()){
   if(googleQuotaDay()!==day){state.phase='quota stop';save();log('Quota window ended while waiting for Brief296 resources.');process.exit(0);}
   await new Promise(resolve=>setTimeout(resolve,30000));
  }
  const repair=run([priority.worker,'--execute'],priority.id+'-priority-repairs');
  if(repair.status===5){state.phase='spend cap hold';save();log(priority.id+' stopped at the Google spend cap.');process.exit(0);}
  if(repair.status===4){state.phase='quota stop';save();log(priority.id+' stopped at the Google quota limit.');process.exit(0);}
  if(repair.error||repair.status!==0||!fs.existsSync(priority.handIn))throw Error((priority.id==='brief296'?'Brief296':'Brief297')+' priority repair stopped; inspect its log before retry');
 }
 }
 // Brief261 owns the first requests in the22November window, before any lesson.
 if(day>='2026-11-22'&&!fs.existsSync('work/brief261/hand-in.json')){
  state.phase='Brief261 priority scene repairs';save();
  const repair=run(['scripts/revoice-runon-brief261.mjs','--execute'],'brief261-priority-repairs');
  if(repair.status===5){state.phase='spend cap hold';save();log('Brief261 stopped at the Google spend cap. No automatic retry.');process.exit(0);}
  if(repair.status===4){state.phase='quota stop';save();log('Brief261 stopped at the Google quota limit. No automatic retry.');process.exit(0);}
  if(repair.error||repair.status!==0||!fs.existsSync('work/brief261/hand-in.json'))throw Error('Brief261 priority repairs stopped; inspect work/brief261/stop.json before retry');
 }
 const maths=['s10','s11','s12','t01','t02','t03','t04','g01','g02','g03'];
 if(!maths.every(d=>fs.existsSync(B+'/voice-results/'+d+'/hand-in.json'))){
  state.phase='Year 12 Maths';save();
  const result=run([B+'/resume-16-nov.mjs',day],'maths');
  if(result.error||result.status!==0)throw Error('Year 12 worker failed; inspect log');
  const tag=day==='2026-11-17'?'resume-17-nov':'resume-'+day;
  const resultState=read(B+'/'+tag+'-state.json');
  if(resultState.phase==='spend cap hold'){state.phase='spend cap hold';save();log('Year 12 Maths stopped at the Google spend cap. No automatic retry.');process.exit(0);}
  if(resultState.phase.startsWith('quota stop')){state.phase='quota stop';save();log('Year 12 Maths stopped at a local quota gate or a Google request or spending limit. Cached takes retained; resume after the next reset.');process.exit(0);}
  if(resultState.phase!=='all requested Maths lessons handed in')throw Error('Year 12 worker: '+resultState.phase+' '+(resultState.error??''));
 }
 for(let wave=1;wave<=2;wave++){
  const chemistry='work/brief236';
  if(fs.existsSync(chemistry+'/wave'+wave+'-hand-in.json'))continue;
  state.phase='waiting for Chemistry voice resources';save();
  while(!resourcesReady()){
   if(googleQuotaDay()!==day){state.phase='quota stop';save();log('Quota window ended while waiting for Chemistry resources; resume after the next reset.');process.exit(0);}
   await new Promise(resolve=>setTimeout(resolve,30000));
  }
  state.phase='Chemistry wave '+wave;save();
  // The Chemistry worker also checks that no render or other speech job runs.
  const result=run([chemistry+'/voice-wave-status.mjs',String(wave)],'chemistry-wave'+wave);
  if(result.error||result.status!==0){
   const row=read(chemistry+'/wave'+wave+'-preparation.json').find(r=>!fs.existsSync(chemistry+'/wave'+wave+'/'+r.lesson+'/hand-in.json'));
   const gatePath=row&&chemistry+'/wave'+wave+'/'+row.lesson+'/prevoice-file-gate.json';
   const gate=gatePath&&fs.existsSync(gatePath)?read(gatePath):null;
   if(gate?.quotaDay===day&&gate?.quotaFits===false){state.phase='quota stop';save();log('Chemistry wave '+wave+' stopped at the whole-lesson quota gate. Resume after the next reset.');process.exit(0);}
   const voiceLog=row&&chemistry+'/wave'+wave+'/'+row.lesson+'/voice.log';
   const latest=voiceLog&&fs.existsSync(voiceLog)&&fs.statSync(voiceLog).mtimeMs>=Date.parse(state.startedAt)?fs.readFileSync(voiceLog,'utf8').slice(-4500):'';
   if(isGoogleSpeechSpendCap(latest)){state.phase='spend cap hold';save();log('Chemistry wave '+wave+' stopped at the Google spend cap. No automatic retry.');process.exit(0);}
   if(isGoogleSpeechLimit(latest)){
    state.phase='quota stop';save();log('Chemistry wave '+wave+' reached a Google request or spending limit. Cached takes retained; no retry until the next reset.');process.exit(0);
   }
   throw Error('Chemistry wave '+wave+' stopped; inspect log and fresh source gate before retry');
  }
 }
 state.phase='Brief259 science queue';save();
 let later=run(['scripts/nightly-voice-dispatch.mjs','--execute'],'science-queue');
 // Owner, 20 December 2026: Module 7 finishes tonight from saved takes. For this quota day only, carry on into the next
 // configured stage (P8) instead of leaving the allowance unused. Any hold, quota stop or error still ends the night.
 if(day==='2026-12-20'&&!later.error&&later.status===0){log('Module 7 pass finished. Owner approved carrying on into the next stage for this quota day only.');later=run(['scripts/nightly-voice-dispatch.mjs','--execute'],'science-queue-second-stage');}
 if(later.status===6){
  state.phase='Year 11 Maths then Maths Standard';save();
  const tail=run([configuration.existingLaterMathsWorker,day],'later-maths');
  if(tail.status===5){state.phase='spend cap hold';save();log('Later Maths stopped at the Google spend cap. No automatic retry.');}
  else if(tail.status===4){state.phase='quota stop';save();log('Later Maths stopped at the request or spending limit. No retry.');}
  else if(tail.status===3){state.phase='waiting for next recording preparation';save();log('Later Maths recording preparation is pending.');}
  else if(tail.error||tail.status!==0)throw Error('Later Maths stopped; inspect its voice log before retry');
  else {state.phase='complete';save();log('Configured science queue and existing later-Maths queue complete.');}
  process.exit(0);
 }
 if(later.status===5){state.phase='spend cap hold';save();log('Science queue stopped at the Google spend cap. No automatic retry.');}
 else if(later.status===4){state.phase='quota stop';save();log('Science queue stopped at the request or spending limit. No retry.');}
 else if(later.status===7){state.phase='waiting for next recording preparation';save();log('P5 processed later lessons after exhausted quality checks or repeated timeouts. Failed lessons remain held with caches intact.');}
 else if(later.status===3){
  state.phase='waiting for next recording preparation';save();
  log('Recording readiness hold in the Brief259 science queue. See the science-queue log; no unreviewed design is voiced.');
 }else if(later.error||later.status!==0)throw Error('Science queue stopped; inspect its voice log before retry');
 else {state.phase='waiting for next recording preparation';save();log('Night module finished, or preserved wave2 quota window finished. Next module waits for its next scheduled quota night.');}
} catch(e){state.phase='hold; inspect without retry';state.error=e.message;save();log(state.error+'. Cached takes retained.');process.exitCode=1;}

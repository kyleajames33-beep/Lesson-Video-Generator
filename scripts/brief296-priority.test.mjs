// root ruling, brief 296: offline preparation and tomorrow-first dispatch checks.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {threeNightVoicePlan} from './lib/nightly-voice-plan.mjs';
import {prevoicingSourceNarration} from './lib/google-prevoicing-revisions.mjs';
import {designCues} from './lib/google-batch-voice.mjs';
import {checkProductionBrief} from './lib/production-brief.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const plan=read('work/brief296/v11-plan.json'),base='docs/production/claude-pm/lessons/p-y12-m6-v11/';
test('only approved v11 scenes changed, all other scenes and passing audio preserved',()=>{
 const before=read('work/brief296/before/'+base+'lesson.json'),after=read(base+'lesson.json'),manifest=read(base+'voice-manifest.json');
 for(const scene of before.scenes){const current=after.scenes.find(s=>s.id===scene.id);
  assert.equal(current.voiceover.text,prevoicingSourceNarration(plan.lesson,scene.id,scene.voiceover.text));
  if(!plan.changedScenes.includes(scene.id))assert.deepEqual(current,scene);
  assert.equal(current.voiceover.text,manifest.scenes.find(s=>s.id===scene.id).text);
 }
 for(const f of [...plan.inputs,...plan.unchangedCacheBaseline])assert.equal(sha(f.path),f.sha256);
 designCues(manifest,after);
 assert(checkProductionBrief(process.cwd(),base+'lesson.production-brief.json',{stage:'recording',expectedLessonPath:base+'lesson.json'}).ready);
});
test('v11 dry-run makes zero requests and does not change scheduler state',()=>{
 const files=['work/google-tts-requests.jsonl','work/brief240/daily-voice-state.json'],before=files.map(sha);
 const p=spawnSync(process.execPath,['scripts/voice-brief296-v11.mjs','--plan'],{encoding:'utf8',windowsHide:true});
 assert.equal(p.status,0,p.stderr);assert.equal(JSON.parse(p.stdout).speechRequests,0);assert.deepEqual(files.map(sha),before);
});
test('six v11 requests reserved first tomorrow within the daily cap',()=>{
 const config=read('docs/production/claude-pm/nightly-voice-order.json');assert.equal(config.priorityRepairs[0].id,'brief296');
 // root ruling, brief 298. Simulate the historical pending priority even after hand-in.
 config.priorityRepairs[0].handIn='work/brief298/test-pending-296.json';
 for(const startDate of ['2026-12-05','2026-12-06']){
  const result=threeNightVoicePlan(config,{startDate}),night=result.nights.find(n=>n.date==='2026-12-06');
  assert.equal(night.priorityRepairs[0].id,'brief296');assert.equal(night.priorityRequestsReserved,6);
  assert(result.nights.every(n=>(n.plannedRequests??0)<=99));
  assert(!result.nights.find(n=>n.date==='2026-12-05')?.priorityRepairs);
 }
 const source=fs.readFileSync('work/brief240/daily-voice-continuation.mjs','utf8');
 assert(source.indexOf("state.phase='Brief296 priority scene repairs'")<source.indexOf("state.phase='Brief261 priority scene repairs'"));
 assert(source.indexOf("state.phase='Brief296 priority scene repairs'")<source.indexOf("state.phase='Year 12 Maths'"));
});

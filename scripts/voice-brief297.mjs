// root ruling, brief 298
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {googleQuotaDay} from './lib/google-request-budget.mjs';
import {heldPhysicsLessons} from './lib/google-finish-first.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const root='work/brief297/',done=root+'priority-hand-in.json';
const day=googleQuotaDay(),execute=process.argv.includes('--execute');
const results=[];
if(execute){
 assert(day>='2026-12-14'&&process.env.GOOGLE_TTS_SCHEDULED_DISPATCH===day);
 assert(fs.existsSync('work/brief296/v11-priority-hand-in.json')&&!fs.existsSync(done));
}
for(const [version,scene] of [['v09','turning'],['v06','rejected-speeds']]){
 const plan=read(root+version+'-plan.json'),dir=root+version;
 assert.equal(plan.lesson,'phys-y12-m6-'+version);
 assert.deepEqual(plan.changedScenes,[scene]);
 assert(read(root+version+'-recording-gate.json').ready);
 for(const f of [...plan.inputs,...plan.unchangedCacheBaseline])
  assert.equal(createHash('sha256').update(fs.readFileSync(f.path)).digest('hex'),f.sha256,f.path);
 const complete='work/brief259/physics/P6/'+plan.lesson+'/hand-in.json';
 if(!fs.existsSync(complete)){
  assert.deepEqual(heldPhysicsLessons().find(r=>r.lesson===plan.lesson)?.sceneIds,[scene]);
  if(execute){
   const p=spawnSync(process.execPath,['scripts/recover-physics-held-scenes.mjs','--execute','--work-root='+dir,'--lessons='+plan.lesson],{stdio:'inherit',windowsHide:true});
   if(p.status!==0)process.exit(p.status??1);
  }
 }
 if(!execute)continue;
 const result=read(dir+'/hand-in.json').lessons[0];
 assert.equal(result.lesson,plan.lesson);
 const takes=[1,2,3].map(n=>dir+'/'+plan.lesson+'/'+scene+'/fresh-'+n+'/result.json').filter(p=>fs.existsSync(p)).map(read);
 assert(result.measuredPath||result.held.length===1&&takes.length===3);
 results.push({...result,takes});
}
if(!execute)console.log('v09 turning then v06 rejected-speeds. Gates and hashes verified. Zero requests.');
else{
 const requests=results.flatMap(r=>r.takes).reduce((sum,t)=>sum+t.requests,0);
 assert(requests<=6);
 fs.writeFileSync(done,JSON.stringify({day,requests,results,humanListening:'pending'},null,2)+'\n',{flag:'wx'});
 const lines=results.map(r=>r.lesson+' '+(r.measuredPath?r.measuredPath+' SHA-256 '+r.measuredSha256:'held')+'. '+r.takes.map(t=>'fresh-'+t.attempt+' '+(t.pass?'chosen':JSON.stringify(t.result??t.error))).join(' '));
 fs.appendFileSync('docs/production/claude-pm/status.md','\n### Brief 297 priority results '+day+'\n\n'+lines.join('\n\n')+'\n\n'+requests+' requests. Human listening pending. Evidence in '+done+'\n');
}

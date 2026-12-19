// 1 December 2026, root ruling, brief 291: repair started Physics lessons, fewest holds first.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
export const voiceTextHash=text=>createHash('sha256').update(text).digest('hex');

export function freshTakeRoot(row,id,root='work/brief291'){
 const base=root+'/'+row.lesson+'/'+id;
 if(root!=='work/brief291'||!row.dec15Repair?.textHashes?.[id])return base;
 const scene=read(row.manifest).scenes.find(s=>s.id===id);
 if(!scene||voiceTextHash(scene.text)!==row.dec15Repair.textHashes[id])throw Error('Revised narration mismatch for '+row.lesson+'/'+id);
 return row.dec15Repair.revision==='2026-12-16' ? base+'/dec16' : base+'/dec15';
}
export function repairPriority(row){
 return row.dec15Repair && row.lesson==='phys-y12-m6-v16' ? 0 : 1;
}
export function heldPhysicsLessons({root='work/brief259/physics',waves=['P5','P6','P7','P8']}={}){
 const result=[];
 for(const wave of waves){const prep=root+'/'+wave+'-preparation.json';if(!fs.existsSync(prep))continue;
  for(const row of read(prep)){
   const dir=root+'/'+wave+'/'+row.lesson;if(!fs.existsSync(dir)||fs.existsSync(dir+'/hand-in.json'))continue;
   const holds=fs.readdirSync(dir).filter(n=>/^quality-stop-.*\.json$/.test(n)).map(n=>({path:dir+'/'+n,data:read(dir+'/'+n)}));
   const sceneIds=[...new Set(holds.flatMap(h=>(h.data.heldScenes??[{scene:h.data.scene}]).map(s=>s.scene).filter(Boolean)))];
   if(sceneIds.length)result.push({...row,wave,dir,holds,sceneIds,holdCount:sceneIds.length});
  }
 }
 return result.sort((a,b)=>repairPriority(a)-repairPriority(b)||a.holdCount-b.holdCount||a.lesson.localeCompare(b.lesson));
}
export function finishFirstPlan(options){return heldPhysicsLessons(options).map(r=>{
 const remainingFreshTakes=Object.fromEntries(r.sceneIds.map(id=>{const root=freshTakeRoot(r,id,options?.recoveryRoot);let used=0;for(let n=1;n<=3;n++)if(fs.existsSync(root+'/fresh-'+n))used++;return[id,Math.max(0,3-used)];}));
 return{lesson:r.lesson,wave:r.wave,heldScenes:r.sceneIds,holdCount:r.holdCount,remainingFreshTakes,maximumFreshRequests:Object.values(remainingFreshTakes).reduce((n,x)=>n+x,0),rootReviewRequired:r.sceneIds.filter(id=>remainingFreshTakes[id]===0)};
});}

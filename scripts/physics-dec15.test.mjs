import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {freshTakeRoot,voiceTextHash,finishFirstPlan} from './lib/google-finish-first.mjs';
import {repairs,revisedNarration} from './lib/physics-dec15-repairs.mjs';
test('Revisions apply to exact scripts only',()=>{
 assert.equal(repairs.length,17);
 for(const r of repairs){
  assert.equal(revisedNarration(r.lesson,r.scene,r.oldText),r.newText);
  assert.equal(revisedNarration(r.lesson,r.scene,r.oldText+'!'),r.oldText+'!');
  assert.notEqual(r.oldText,r.newText);
 }
});
test('Revised scenes retain their own three attempts on restart and reject changed text',()=>{
 const root=fs.mkdtempSync('work/brief291/revision-');
 const row={lesson:root.split('/').at(-1),manifest:root+'/manifest.json',dec15Repair:{textHashes:{sample:voiceTextHash('new')}}};
 const save=(p,x)=>fs.writeFileSync(p,JSON.stringify(x));
 try{
  fs.mkdirSync(root+'/P6/'+row.lesson,{recursive:true});
  save(root+'/P6/'+row.lesson+'/quality-stop-test.json',{scene:'sample'});
  save(root+'/P6-preparation.json',[row]);
  save(row.manifest,{scenes:[{id:'sample',text:'new'}]});
  const base=freshTakeRoot(row,'sample');
  assert.equal(base,root+'/sample/dec15');
  fs.mkdirSync(root+'/sample/fresh-1',{recursive:true});
  const left=()=>finishFirstPlan({root})[0].maximumFreshRequests;
  assert.equal(left(),3);
  for(let n=1;n<=3;n++){fs.mkdirSync(base+'/fresh-'+n,{recursive:true});assert.equal(left(),3-n);}
  save(row.manifest,{scenes:[{id:'sample',text:'old'}]});
  assert.throws(left,/mismatch/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

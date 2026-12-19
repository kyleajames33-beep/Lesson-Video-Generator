import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {designCues} from './lib/google-batch-voice.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const row=read('work/brief259/physics/P8-preparation.json').find(r=>r.lesson==='phys-y12-m8-v22');
test('Physics course end keeps the three-second silent hold without a speech cue',()=>{
  const l=read(row.lessonInput),m=read(row.manifest);
  const cues=designCues(m,l);
  assert.equal(cues.size,21);
  assert.deepEqual(cues.get('end-hold'),[]);
  assert.equal(l.scenes.at(-1).durationInFrames,90);
  assert.equal(l.scenes.filter(s=>s.voiceover.text).length,20);
});
test('Silent hold cannot hide missing or extra narration',()=>{
  for(const change of [
    (l,m)=>{m.scenes.at(-1).text='extra';},
    l=>{l.scenes.at(-1).voiceover.text='extra';},
    l=>{l.scenes.at(-1).durationInFrames=0;},
    l=>{l.scenes[0].voiceover.text='';},
    l=>{l.scenes[0].holdKind='silent';},
    l=>{l.scenes.at(-1).holdKind='visual';},
  ]){
    const l=read(row.lessonInput),m=read(row.manifest);
    change(l,m);
    assert.throws(()=>designCues(m,l));
  }
});

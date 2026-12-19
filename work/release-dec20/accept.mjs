// 20 Dec 2026. Saves the reviewed takes to the voice cache with the same record as recover-physics-held-scenes.mjs accept().
// No speech requests. The 19:00 run then clears the holds and assembles the lessons itself.
import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {heldPhysicsLessons,voiceTextHash} from '../../scripts/lib/google-finish-first.mjs';
import {recheckSavedGoogleTake} from '../../scripts/lib/google-batch-voice.mjs';
import {pronunciationText} from '../../scripts/lib/google-pronunciation.mjs';
import {googleSceneHasLongPause} from '../../scripts/lib/google-batch-checks.mjs';
import {pcmWav} from '../../scripts/lib/media-tools.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),save=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n',{flag:'wx'}),d='work/release-dec20/',R=read(d+'rulings.json'),held=heldPhysicsLessons();
for(const l of ['work/brief245/root/stills.lock','out/explainer/.stills-lock'])assert(!fs.existsSync(l),'A production run is active');
const pick=['ef713ea9','137944df','8739aef1','3ffe60af','35087366','5aa62769','e9f8fea4','1e5a93eb','3d04742c','8d0fd761','f0f338df','31cc5b04','6e4c1fbb','0844c85f','74515c30','6788a599'];
const jobs=pick.map(k=>{const [sha,r]=Object.entries(R).find(([s])=>s.startsWith(k)),row=held.find(h=>h.lesson===r.lesson),m=read(row.manifest),s=m.scenes.find(s=>s.id===r.scene);assert.equal(createHash('sha256').update(fs.readFileSync(row.source)).digest('hex'),row.sourceSha256);assert.equal(voiceTextHash(s.text),r.textSha256);
 const audit=read(row.sourceAudit),input=read(row.lessonInput),spokenText=pronunciationText(s.text,{math:!!m.mathPronunciation}).spokenText;
 const proof=recheckSavedGoogleTake({scene:s,spokenText,file:r.file,stem:d+'approved/'+sha.slice(0,16),aligned:read(r.alignment),recognised:read(d+'reviewed/'+sha+'.json')[r.file],cues:audit.scenes.find(x=>x.id===s.id).boldCues,deliberateLongPauses:googleSceneHasLongPause(input.scenes.find(x=>x.id===s.id))});
 assert(proof.result.pass,k);const cache='work/google-tts-cache/'+s.id+'-'+voiceTextHash(s.text);assert(!fs.existsSync(cache+'/whole-scene.wav'),'Never overwrite '+cache);return {sha,r,s,proof,cache,spokenText};});
assert.equal(new Set(jobs.map(j=>j.cache)).size,16);assert.equal(held.flatMap(h=>h.sceneIds).length,16);
const out=[];for(const {sha,r,s,proof,cache,spokenText} of jobs){
 const receipt=d+'approved/'+sha.slice(0,16)+'-result.json',bytes=pcmWav(proof.pcm),quality={...proof.result,originalAudioSha256:proof.result.audioSha256,audioSha256:createHash('sha256').update(bytes).digest('hex')};
 const original={file:r.file,alignment:r.alignment,recognition:d+'reviewed/'+sha+'.json',kind:'reviewed',originalSha256:sha};
 save(receipt,{...original,pass:true,result:proof.result,why:r.why,changes:r.changes});fs.mkdirSync(cache,{recursive:true});
 save(cache+'/whole-scene.alignment.json',proof.aligned);
 save(cache+'/whole-scene.generation.json',{model:'gemini-3.8-flash-tts',voice:'voice_shdbjsxcrr0a',text:spokenText,usage:{total_input_tokens:0,total_output_tokens:0},batch:{kind:'saved or fresh recovery, brief 291',size:1,quality,receipt},original,accounting:'Original request is preserved in the ledger and source report. Saved-take recovery adds no billed usage; fresh recovery retains its provider usage.'});
 fs.writeFileSync(cache+'/whole-scene.wav',bytes,{flag:'wx'});
 out.push({lesson:r.lesson,scene:r.scene,cache,seconds:+(proof.pcm.length/96000).toFixed(2),audioSha256:quality.audioSha256,rawSha256:sha,why:r.why,listen:proof.result.edgeCleanup?.description??''});console.log(r.lesson.slice(-3),r.scene,'saved');}
save(d+'accepted.json',{at:new Date().toISOString(),speechRequests:0,humanListening:'pending',review:'Transcript review with Parakeet TDT 0.6b v2 and Whisper small.en plus the production checks',accepted:out});

// 1 December 2026, root ruling, brief 291: report actual repairs, remaining takes and listening gates.
import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const W='work/brief291',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
// root ruling, brief 293: the next nightly report binds the installed checker without rewriting brief 291's old fingerprint.
const latestCode=fs.existsSync('work/brief293/code-files.json')?'work/brief293/code-files.json':W+'/code-files.json';
const h=read(W+'/hand-in.json'),plan=read(W+'/next-run-plan.json'),code=read(latestCode),test=fs.readFileSync(W+'/production-tests.txt','utf8');
const count=key=>Number(test.match(new RegExp('^# '+key+' (\\d+)','m'))?.[1]??0);
for(const f of code)assert.equal(sha(f.file),f.sha256,'Code changed before hand-in: '+f.file);
if(process.argv.includes('--check-code-only')){console.log('Installed reporting code fingerprint passes: '+latestCode);process.exit(0);}
let text='### Brief 291: Physics saved takes and finish-first repairs (quota day '+h.quotaDay+')\n\nApplied the lead-under-80-ms rule, listed spoken equivalences and one adjacent echo per expected word. Every accepted echo is marked "echo, brief 291". Short leads retain the first-word guard and are marked "short-lead clean-up, brief 291, listen to onset". Wrong numbers, unrelated additions and a second echo still fail. The existing 1 December 2026 P6 run finished before these changes were installed.\n\n';
text+='Source finding: the previous checker already allowed ordinary edge cleanup from 40 ms under brief 283. Brief 291 now applies its required first-word guard, 150 ms padding and onset listening label to every lead below 80 ms. Recovery counts below are measured results, rather than the estimate in the brief. The previous code is preserved in `work/brief291/before/scripts/lib/google-edge-cleanup.mjs`.\n\n';
text+='Tests: '+count('pass')+' passed, '+count('fail')+' failed. Full output: `'+W+'/production-tests.txt`. Isolated tests before installation: 124 passed.\n\n';
if(latestCode.includes('brief293'))text+='Root ruling, brief 293 is installed as well. Its 54 targeted tests are recorded separately in `work/brief293-tests.txt`; installed-code hashes are in `work/brief293/code-files.json`. Historical brief 291 test counts above are preserved.\n\n';
text+='Requests used by this recovery: '+h.requestsUsed+'. Total in quota day '+h.quotaDay+': '+h.dailyUsed+' of 99. Saved takes were rechecked before any fresh request. Existing passing cache hashes remain unchanged. No design edits, commits, renders or publication. Human listening and exact voiced preview remain pending.\n\n';
for(const r of h.lessons){
 text+='**'+r.lesson+'**\n\n';
 const saved=r.cleared.filter(c=>c.accepted.kind.includes('Saved take')),fresh=r.cleared.filter(c=>c.accepted.kind.includes('Fresh take'));
 text+='Cleared from saved takes: '+(saved.map(c=>c.scene).join(', ')||'none')+'. Fresh takes passed: '+(fresh.map(c=>c.scene).join(', ')||'none')+'.\n\n';
 // root ruling, brief 298
 const listening=r.cleared.filter(c=>c.accepted.result&&(c.accepted.result.edgeCleanup?.endingListeningRequired||c.accepted.result.edgeCleanup?.onsetListeningRequired||c.accepted.result.comparison.allowed.length));
 text+='Human listening list for rulings 1 to 3: '+(listening.map(c=>c.scene+' ('+[c.accepted.result.edgeCleanup?.description,...c.accepted.result.comparison.allowed.map(a=>a.echo??a.recognitionClass??a.rule)].filter(Boolean).filter((s,i,a)=>a.indexOf(s)===i).join('; ')+')').join(', ')||'none added')+'.\n\n';
 if(r.measuredPath)text+='Complete measured lesson: `'+r.measuredPath+'`, SHA256 `'+r.measuredSha256+'`.\n\n';
 for(const c of r.held){
  const best=c.freshAttempts?.at(-1)?.result??c.candidates.filter(x=>x.result).sort((a,b)=>a.result.comparison.mismatches.length-b.result.comparison.mismatches.length)[0]?.result;
  const diff=best?.comparison.mismatches.map(m=>'expected '+JSON.stringify(m.expected)+', recognised '+JSON.stringify(m.recognised)).join('; ');
  const edge=best&&!best.edge.pass?'lead '+best.edge.lead.toFixed(3)+' s, tail '+best.edge.tail.toFixed(3)+' s':'';
  const numeric=best&&!best.comparison.numbersMatch?'number sequence mismatch: '+JSON.stringify({expected:best.comparison.expectedNumbers,recognised:best.comparison.heardNumbers}):'';
  // root ruling, brief 291: distinguish unvoiced revised text from a current take that failed recognition.
  const previous=c.previousHolds?.find(x=>x.lastCheck)?.lastCheck,previousDifference=previous?.comparison.mismatches.map(m=>'expected '+JSON.stringify(m.expected)+', recognised '+JSON.stringify(m.recognised)).join('; ');
  const noCurrentTake=!c.candidates.length?'No saved take matches the current narration. The current wording still needs speech. '+(previousDifference?'Earlier wording hold: '+previousDifference:(c.previousHolds?.[0]?.reason??'')):'';
  text+='Held `'+c.scene+'`: '+([c.blocked,diff,edge,numeric].filter(Boolean).join('; ')||c.freshAttempts?.at(-1)?.error||c.candidates.at(-1)?.unavailable||noCurrentTake||'No saved transcript passed')+'. Exact saved-take and fresh-take results: `'+W+'/recovery-results.json`.\n\n';
 }
}
text+='Next nightly run: recheck held saved takes again, then spend requests on these started lessons from fewest holds to most (up to the remaining part of the 3 fresh takes per held scene): '+(plan.map(r=>r.lesson+' ['+r.heldScenes.map(id=>id+': '+r.remainingFreshTakes[id]+' takes left').join(', ')+']').join('; ')||'no remaining Physics quality holds')+'. Scenes that fail all 3 fresh takes stay held for root listening or rewording. New lessons use only the requests left after repairs. The existing nightly dispatcher now enforces this order across started Physics waves.\n\nCode files and SHA256:\n\n'+code.map(f=>'- `'+f.file+'`: `'+f.sha256+'`').join('\n')+'\n';
assert(!text.includes('\u2014'));fs.writeFileSync(W+'/hand-in.md',text);fs.appendFileSync('docs/production/claude-pm/status.md','\n\n'+text);
const p='docs/production/parallel-production-board-2026-10-10.json',b=read(p),complete=new Map((b.brief291?.completedLessons??[]).map(r=>[r.lesson,r]));for(const r of h.lessons.filter(r=>r.measuredPath))complete.set(r.lesson,{lesson:r.lesson,path:r.measuredPath,sha256:r.measuredSha256});b.brief291={status:'Checker rulings applied; saved takes rechecked; complete lessons assembled; remaining holds reported',owner:'Codex',handIn:W+'/hand-in.md',verification:W+'/hand-in.json',tests:{pass:count('pass'),fail:count('fail'),path:W+'/production-tests.txt'},requestsUsed:h.requestsUsed,quotaDay:h.quotaDay,completedLessons:[...complete.values()],remainingHolds:plan,nextRunPlan:W+'/next-run-plan.json',unresolvedGates:['Human listening to cleared scenes, including onset cleanup and recogniser echoes','Exact voiced preview',...(plan.some(r=>r.maximumFreshRequests>0)?['Fresh takes for remaining held scenes within the daily cap']:[]),...(plan.some(r=>r.rootReviewRequired.length)?['Root listening or rewording for scenes that exhausted three fresh takes']:[])]};fs.writeFileSync(p,JSON.stringify(b,null,2)+'\n');
console.log(JSON.stringify({completed:b.brief291.completedLessons.length,remainingHeldScenes:plan.reduce((n,r)=>n+r.holdCount,0),requestsUsed:h.requestsUsed}));

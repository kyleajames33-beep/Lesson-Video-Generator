// root ruling, brief 298
import test from 'node:test';
import assert from 'node:assert/strict';
import {compareGoogleWords} from './lib/google-batch-checks.mjs';
import {cleanGoogleEdges,googleSpeechEdges} from './lib/google-edge-cleanup.mjs';
for(const [expected,forms] of Object.entries({
  "lenz's": [
    "lens's",
    "lenses"
  ],
  "demagnetise": [
    "demagnetize"
  ],
  "supply's": [
    "supplies"
  ],
  "sent": [
    "cent"
  ],
  "sea": [
    "c"
  ],
  "peaking": [
    "peeking"
  ],
  "whole": [
    "hole"
  ],
  "stator's": [
    "status",
    "stators"
  ],
  "rheostat": [
    "rear stat",
    "real stat"
  ],
  "confine": [
    "can fine",
    "can find"
  ],
  "polarization": [
    "polarisation"
  ]
})){
 test(expected,()=>{for(const heard of forms)assert(compareGoogleWords(expected,heard).pass,heard);});
}
for(const [want,heard] of [['turn','now turn'],['pole.','pole. hole.'],['escape.','escape. shape.'],['forces','force'],['changing','change'],['sides','side'],['it','at'],['two','three']])
 test('reject '+heard,()=>assert(!compareGoogleWords(want,heard).pass));
for(const level of [0,164])test('20 ms tail level '+level,()=>{
 const pcm=Buffer.alloc(96000),words=[{start:.06,end:.98}];
 for(let i=47040;i<48000;i++)pcm.writeInt16LE(level,2*i);
 const opts={otherChecksPass:true,shortLeadFirstWordMatches:true};
 assert(!cleanGoogleEdges(pcm,words,opts));
 const c=cleanGoogleEdges(pcm,words,{...opts,lastWordMatches:true});
 if(level)return assert(!c);
 assert(c.shortTail&&c.shortLead);
 assert.match(c.description,/listen to ending/);
 assert(Math.abs(googleSpeechEdges(c.pcm,[{start:.21,end:1.13}]).tail-.12)<1e-9);
});

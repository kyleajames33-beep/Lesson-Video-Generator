// root ruling, brief 296: recognition equivalents, not listening approval.
// root ruling, brief 298
const equivalents={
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
  ]
};
const spelling=w=>w?.replace(/iz(e|ation)$/,'is$1');
export function brief296Moves(want,got,i,j){
 const out=[],starts=(a,n,b)=>b.every((w,k)=>a[n+k]===w);
 const meta=recognitionClass=>({rule:'root ruling, brief 296',recognitionClass,listeningRequired:true,numberCheckExclusion:true});
 // root ruling, brief 298
 const ruling={rule:'root ruling, brief 298',recognitionClass:'spoken equivalence',listeningRequired:true};
 if(want[i]!==got[j] && spelling(want[i])===spelling(got[j]))out.push([1,1,0,true,ruling]);
 for(const form of equivalents[want[i]]??[]){
  const words=form.split(' ');
  if(starts(got,j,words))out.push([1,words.length,0,true,ruling]);
 }
 for(const pair of [['wire','y'],['cos','caused'],['brakes','breaks']])if(pair.includes(want[i])&&pair.includes(got[j])&&want[i]!==got[j])out.push([1,1,0,true,meta('listed spoken equivalence')]);
 for(const symbols of [['q','e'],['q','v','b']])if(starts(want,i,symbols)){
  for(let mask=1;mask<2**(symbols.length-1);mask++){
   const spoken=[];symbols.forEach((s,k)=>{if(k&&(mask&(1<<(k-1))))spoken.push('times');spoken.push(s);});
   if(starts(got,j,spoken))out.push([symbols.length,spoken.length,0,true,meta('spoken symbol multiplication')]);
  }
 }
 return out;
}

// root ruling, brief 296: echoes across a sentence stop are never excused.
export function brief296SentenceEnds(text,tokenize){
 const ends=new Set();
 for(const m of text.matchAll(/[.!?](?=\s|$)/g))ends.add(tokenize(text.slice(0,m.index+1)).length-1);
 return ends;
}

// root ruling, brief 296: retain the existing fade/padding, with both boundary
// words checked against the same authorised recognition rules as the whole take.
export function brief296BoundaryMatch(expected,recognised,compare,{last=false}={}){
 const a=expected.trim().split(/\s+/),b=recognised.map(w=>String(w.word).trim()).filter(Boolean);
 for(let n=1;n<=Math.min(6,a.length);n++)for(let m=1;m<=Math.min(6,b.length);m++){
  const want=(last?a.slice(-n):a.slice(0,n)).join(' '),heard=(last?b.slice(-m):b.slice(0,m)).join(' ');
  const r=compare(want,heard);if(r.pass)return {pass:true,allowed:r.allowed,expected:want,recognised:heard};
 }
 return {pass:false};
}

// root ruling, brief 296: zero-request assembly is permitted after quota is used.
export const brief296CacheOnly=({assemblyOnly,missingScenes,plannedRequests})=>assemblyOnly===true&&missingScenes===0&&plannedRequests===0;

// 28 November 2026, root ruling, brief 282: only clean silence outside aligned words.
export function googleSpeechEdges(pcm,words,sampleRate=48000){
 const samples=pcm.length/2,seconds=samples/sampleRate;
 const rms=(a,b)=>{let total=0;for(let i=a;i<b;i++)total+=(pcm.readInt16LE(i*2)/32768)**2;return Math.sqrt(total/Math.max(1,b-a));};
 const n=Math.min(Math.round(.02*sampleRate),samples);
 const lead=words[0]?.start??-1,tail=seconds-(words.at(-1)?.end??seconds+1);
 const edges=[rms(0,n),rms(samples-n,samples)];
 return {lead,tail,edges,pass:lead>=.1&&tail>=.1&&edges.every(x=>x<=.005)};
}
export function cleanGoogleEdges(pcm,words,{otherChecksPass,lastWordMatches=false,shortLeadFirstWordMatches=false,sampleRate=48000}={}){
 const edge=googleSpeechEdges(pcm,words,sampleRate);
 // root ruling, brief 298. Pad only quiet endings and preserve the existing onset guards.
 if(edge.tail<.08-1e-9){
  if(!otherChecksPass||!lastWordMatches||edge.tail<.02-1e-9||edge.edges[1]>.005)return null;
  const extra=Math.round((.12-edge.tail)*sampleRate);
  const cleaned=cleanGoogleEdges(Buffer.concat([pcm,Buffer.alloc(extra*2)]),words,{otherChecksPass,shortLeadFirstWordMatches,sampleRate});
  if(!cleaned)return null;
  cleaned.pcm=cleaned.pcm.subarray(0,cleaned.pcm.length-2*Math.round(.12*sampleRate));
  return {...cleaned,originalEdge:edge,shortTail:true,description:cleaned.description+', short-tail clean-up, brief 298, listen to ending'};
 }
 // 1 December 2026, root ruling, brief 291: every lead under 80 ms requires the correct first recognised word.
 if(otherChecksPass&&edge.lead>=0&&edge.lead<.08-1e-9&&edge.tail>=.08-1e-9&&shortLeadFirstWordMatches){
  const samples=pcm.length/2,n=Math.round(.01*sampleRate),end=Math.ceil((words.at(-1).end+.03)*sampleRate),faded=Buffer.from(pcm);
  if(samples<n||end>=samples)return null;
  for(let i=0;i<n;i++)faded.writeInt16LE(Math.round(pcm.readInt16LE(i*2)*i/(n-1)),i*2);
  for(let i=end;i<samples;i++)faded.writeInt16LE(Math.round(pcm.readInt16LE(i*2)*(samples-1-i)/Math.max(1,samples-1-end)),i*2);
  if(!faded.subarray(n*2,end*2).equals(pcm.subarray(n*2,end*2)))throw Error('Short-lead cleanup touched samples outside authorised fades');
  const leadPadding=Math.round(.15*sampleRate),tailPadding=Math.round(.12*sampleRate);
  return {pcm:Buffer.concat([Buffer.alloc(leadPadding*2),faded,Buffer.alloc(tailPadding*2)]),shiftSeconds:.15,paddingSamples:leadPadding,fadeInEnds:.01,fadeOutStarts:end/sampleRate,originalEdge:edge,shortLead:true,description:'short-lead clean-up, brief 291, listen to onset'};
 }
 // 1 December 2026, root ruling, brief 291: leads below 80 ms cannot bypass the onset-word guard.
 if(!otherChecksPass||edge.lead<.08-1e-9||edge.tail<.08-1e-9)return null;
 const samples=pcm.length/2,start=Math.floor((words[0].start-.03)*sampleRate),end=Math.ceil((words.at(-1).end+.03)*sampleRate);
 if(start<=0||end>=samples)return null;
 const faded=Buffer.from(pcm);
 for(let i=0;i<start;i++)faded.writeInt16LE(Math.round(pcm.readInt16LE(i*2)*i/Math.max(1,start-1)),i*2);
 for(let i=end;i<samples;i++)faded.writeInt16LE(Math.round(pcm.readInt16LE(i*2)*(samples-1-i)/Math.max(1,samples-1-end)),i*2);
 const padding=Math.round(.12*sampleRate),output=Buffer.concat([Buffer.alloc(padding*2),faded,Buffer.alloc(padding*2)]);
 const first=Math.floor(words[0].start*sampleRate)*2,last=Math.ceil(words.at(-1).end*sampleRate)*2;
 if(!output.subarray(padding*2+first,padding*2+last).equals(pcm.subarray(first,last)))throw Error('Edge cleanup touched a word');
 return {pcm:output,shiftSeconds:.12,paddingSamples:padding,fadeInEnds:start/sampleRate,fadeOutStarts:end/sampleRate,originalEdge:edge,description:'edge clean-up, brief 282'};
}
export function shiftGoogleAlignment(alignment,seconds){
 const out=structuredClone(alignment);
 for(const s of out.segments??[]){if(Number.isFinite(s.start))s.start+=seconds;if(Number.isFinite(s.end))s.end+=seconds;for(const w of s.words??[]){w.start+=seconds;w.end+=seconds;}}
 for(const w of out.word_segments??[]){w.start+=seconds;w.end+=seconds;}
 return out;
}

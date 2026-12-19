// Exact owner revisions from briefs 287, 288 and 290. Source hashes and equality remain mandatory.
export const prevoicingRevisions = [
  // root ruling, brief 298
  [297,"phys-y12-m6-v09","turning","and the flux is the biggest it can be, B A.","and the flux is the biggest it can be, B times A."],
  [297,"phys-y12-m6-v09","turning","Turned right round, it's minus B A.","Turned right round, it's minus B times A."],
  [297,"phys-y12-m6-v06","rejected-speeds","Double the speed, to four times ten to the five.","Double the speed, making it four times ten to the five."],
  // root ruling, brief 296: exact approved joins; preserve the written design and historical takes.
  [296,'phys-y12-m6-v11','stop-and-pull',"the coil's near end becomes a south pole. It attracts the magnet, pulling against its escape. Pushing in, the coil repels. Pulling out, it attracts. Either way, it fights the change.","the coil's near end becomes a south pole, which attracts the magnet, pulling against its escape. Pushing in, the coil repels, and pulling out, it attracts. Either way, it fights the change."],
  [296,'phys-y12-m6-v11','evidence','pushing up on the falling north pole. As it leaves, the flux is falling,','pushing up on the falling north pole, and as it leaves, the flux is falling,'],
  [296,'phys-y12-m6-v11','evidence','becomes heat in the coil instead. Later on, the same idea brakes moving metal without touching it.','becomes heat in the coil instead, and later on, the same idea brakes moving metal without touching it.'],
  [287,'phys-y12-m6-v19','feedback-1','The classic slip is saying friction causes the lag.','The classic mistake is saying friction causes the lag.'],
  [287,'phys-y12-m6-v19','feedback-2','The slip here is saying the rotor speeds back up to its old speed.','The mistake here is saying the rotor speeds back up to its old speed.'],
  [287,'phys-y12-m6-v04','angle',"At sixty degrees, it's about two point oh eight.","At sixty degrees, it's about two point oh eight times ten to the minus fourteen newtons."],
  [287,'phys-y12-m7-v02','fizeau','travels to a mirror eight point six kilometres away','travels to a mirror eight point six three kilometres away'],
  [287,'phys-y12-m8-v13','memory-aid','The extra a l is for all the places it might be.','The extra letters at the end, A and L, are for all the places it might be.'],
  [287,'phys-y12-m7-v14','derivation',"The station's length for the ship is v times t zero.","The station's length for the ship, the ship's length as the station measures it, is v times t zero."],
  [288,'chem-y11-m2-v07','attempt-2','C u plus two A g N O three makes C u N O three twice, plus two A g.','C u plus two A g N O three makes copper nitrate plus two A g.'],
  [288,'chem-y11-m2-v15','feedback-2','silver nitrate and sodium nitrate','silver nitrate and other dissolved salts'],
  [290,'chem-y11-m2-v19','conclusion-handoff','So P V equals n R T combines the simple laws, because each one describes how the volume depends on one quantity, and those effects multiply.','So P V equals n R T combines the simple laws, because each simple law links two quantities, and those effects multiply.'],
].map(([brief,lesson,scene,oldText,newText])=>({brief,lesson,scene,oldText,newText}));

export function prevoicingSourceNarration(lesson,scene,text) {
  for (const r of prevoicingRevisions) if(r.lesson===lesson&&r.scene===scene&&text.includes(r.oldText)) text=text.replace(r.oldText,r.newText);
  return text;
}

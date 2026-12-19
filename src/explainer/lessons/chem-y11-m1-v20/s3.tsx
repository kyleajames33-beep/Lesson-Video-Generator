// Y11 Chem M1 V20 scenes 13 to 18: two HSC-style attempts (whole card with its picture; ring from "Pause here", 10 s
// countdown), brief feedback (navy givens strip, working rows, framed names, one red crossed slip), the handoff (it ends
// on exactly chem-y11-m1-v21's opening frame `V20Final`: same geometry `V20`, same chip text, drawn here with each part
// arriving on cue) and the key notes with the memory card, which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {V20, V20_NEXT} from '../chem-y11-m1-v21/opening';
import {AMB_T as V21_AMB_T, E_BL, E_BL_T, NAVY_C, NUC, NUC_T, TEAL_C} from '../chem-y11-m1-v21/parts';
import {CUCL2, HEAD, ION, PBO2, cuesOf, dur, hold, il} from './common';
import {
	AMB_T, COV_C, Card, Chip, Fade, Framed, Heading, INK, Mol, NAVY, PAPER, POS, PauseHoldR, RED_T, Rich, Sx, Write, fseg, prog, richW,
} from './parts';
import type {Seg} from './parts';
import {PB, nm} from './s1';

const GREEN = '#2f8a5b';
const QL: React.FC<{y: number; t: string; x?: number}> = ({y, t, x = 140}) => <Rich x={x} y={y} segs={fseg(t)} size={38} weight={700} />;

// ---------- 13. attempt 1 ----------
const K13 = cuesOf('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={580} />
		<QL y={290} t="Give the IUPAC name of each compound." />
		<Rich x={180} y={420} segs={[{t: '(a)  '}, ...fseg('PbO_2')]} size={64} />
		<Rich x={180} y={530} segs={[{t: '(b)  '}, ...fseg('SF_6')]} size={64} />
		<Rich x={180} y={640} segs={[{t: '(c)  '}, ...fseg('Fe_2(SO_4)_3')]} size={64} />
		<QL x={900} y={700} t="(3 marks)" />
		<PB p={PBO2} cx={1460} bottom={600} h={260} />
		<Rich x={1460} y={650} segs={[...fseg('PbO_2'), {t: ' (a dark brown powder)'}]} size={32} anchor="middle" />
		<PauseHoldR h={hold('attempt-1')} at={K13.pause} x={140} y={880} cx={1180} cy={800} />
		{void K13.turn}
	</svg>
);

// ---------- 14. feedback 1 ----------
const K14 = cuesOf('feedback-1', {lead: 'Lead can form', four: 'lead four oxide', sf6: 's f six is', hexa: 'sulfur hexafluoride', last: 'In the last', iii: 'iron three sulfate', writing: 'Writing iron two', slip: 'the slip'});
const LeadBalance: React.FC = () => {
 const f = useCurrentFrame();
 return <g opacity={1 - prog(f, K14.sf6 - 10, 10)}>
  <Rich x={150} y={530} segs={fseg('PbO_2')} size={64} />
  {['Pb', 'O', 'O'].map((sym, i) => <g key={i} transform={'translate(' + (320 + i * 390) + ' 715)'}>
   <circle r={106} fill={i ? '#e1f2ef' : '#f7e2b5'} stroke={i ? '#166a66' : '#955011'} strokeWidth={5} />
   <Rich x={0} y={16} segs={fseg(i ? 'O^{2−}' : f >= K14.four ? 'Pb^{4+}' : 'Pb^{?}')} size={54} anchor="middle" />
  </g>)}
  <Rich x={710} y={915} segs={[{t:'The three charges must add to zero.'}]} size={42} anchor="middle" />
 </g>;
};
export const SceneFeedback1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={-1000} />
		<Givens segs={[...fseg(il(ION.O)), {t: ' = −2    |    '}, ...fseg(il(ION.SO4)), {t: ' = −2    |    S, F non-metals'}] as Seg[]} />
		<PB p={PBO2} cx={1640} bottom={450} h={170} />
		<LeadBalance />
		<Rich x={1640} y={494} segs={fseg('PbO_2')} size={40} anchor="middle" />
		<Mol cx={1660} cy={640} centre="S" partner="F" k={6} r={28} at={K14.sf6} />
		<Rich x={1660} y={770} segs={fseg('SF_6')} size={40} anchor="middle" at={K14.sf6} />
		<Rich x={96} y={350} segs={[{t: '(a)  2 × (−2) = −4, so '}, ...fseg('Pb^{4+}')]} size={44} at={K14.lead} />
		<Framed x={900} y={350} segs={nm('lead[IV] ox{ide}')} at={K14.four} size={52} stroke={GREEN} />
		<Rich x={96} y={480} segs={[{t: '(b)  non-metals: '}, {t: '1 S, 6 F', c: COV_C}]} size={44} at={K14.sf6} />
		<Framed x={900} y={480} segs={nm('sulfur <hexa>fluor{ide}')} at={K14.hexa} size={52} stroke={GREEN} />
		<Rich x={96} y={610} segs={[{t: '(c)  3 × (−2) = −6 over 2 Fe, so '}, ...fseg(il(ION.Fe3))]} size={44} at={K14.last} />
		<Framed x={1060} y={610} segs={nm('iron[III] sulf{ate}')} at={K14.iii} size={52} stroke={GREEN} />
		<Chip x={96} y={720} segs={nm('iron[II] sulfate').map(s => ({...s, c: RED_T}))} at={K14.writing} size={48} color={RED_T} strike={K14.slip} />
		<Write x={96} y={880} text="the subscript isn't the charge" at={K14.slip + 8} size={44} color={RED_T} />
	</svg>
);

// ---------- 15. attempt 2 ----------
const K15 = cuesOf('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={580} />
		<QL y={290} t="A student names CuCl_2 as 'copper chloride' and SO_3 as" />
		<QL y={356} t="'sulfur oxide'. Explain why each name does not identify" />
		<QL y={422} t="a single compound, and give a correct IUPAC name for" />
		<QL y={488} t="each compound.   (3 marks)" />
		<PB p={CUCL2} cx={1520} bottom={660} h={180} />
		<Rich x={1520} y={710} segs={[...fseg('CuCl_2'), {t: ' crystals'}]} size={32} anchor="middle" />
		<PauseHoldR h={hold('attempt-2')} at={K15.pause} x={140} y={880} cx={1180} cy={800} />
		{void K15.last}
	</svg>
);

// ---------- 16. feedback 2 ----------
const K16 = cuesOf('feedback-2', {copper: 'Copper can form', mean: 'could mean c u', here: 'Here two chlorides', cu2: 'copper two chloride', sulfur: 'Sulfur oxide has', so: 'could mean s o', tri: 'sulfur trioxide', leaving: 'Leaving out', trap: 'the trap'});
export const SceneFeedback2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[...fseg(il(ION.Cl)), {t: ' = −1    |    copper: '}, ...fseg(il(ION.Cu1)), {t: ' or '}, ...fseg(il(ION.Cu2)), {t: '    |    S, O non-metals'}] as Seg[]} />
		<PB p={CUCL2} cx={1690} bottom={420} h={110} />
		<Rich x={96} y={350} segs={[{t: "'copper chloride':  "}, ...fseg('CuCl'), {t: ' or '}, ...fseg('CuCl_2'), {t: '?'}]} size={44} at={K16.mean} />
		<Rich x={96} y={440} segs={[...fseg('CuCl_2'), {t: ':  2 × (−1) = −2, so '}, ...fseg(il(ION.Cu2))]} size={44} at={K16.here} />
		<Framed x={1060} y={440} segs={nm('copper[II] chlor{ide}')} at={K16.cu2} size={52} stroke={GREEN} />
		<Sx x={1060} y={520} text="also valid: copper dichloride" size={34} color="#4f5862" weight={800} at={K16.cu2 + 14} />
		<Rich x={96} y={610} segs={[{t: "'sulfur oxide':  "}, ...fseg('SO_2'), {t: ' or '}, ...fseg('SO_3'), {t: '?'}]} size={44} at={K16.so} />
		<Framed x={1060} y={610} segs={nm('sulfur <tri>oxide')} at={K16.tri} size={52} stroke={GREEN} />
		<Chip x={96} y={720} segs={[{t: 'copper chloride', c: RED_T}]} at={K16.leaving} size={48} color={RED_T} strike={K16.trap} />
		<Write x={96} y={880} text="which copper ion?" at={K16.trap + 8} size={46} color={RED_T} />
		{void K16.copper}{void K16.sulfur}
	</svg>
);

// ---------- 17. handoff: why two systems? (ends on chem-y11-m1-v21's opening frame V20Final) ----------
const K17 = cuesOf('handoff', {notice: 'Notice why', nacl: 'Sodium chloride is', co2: 'carbon dioxide is', why: 'So why do', pulls: 'pulls on electrons', next: "That's next time"});
/** V20Final's drawing (chem-y11-m1-v21/opening.tsx), same geometry and text, with each part arriving on cue. */
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const {cardL: L, cardR: R, rope, q} = V20;
	const cw = richW([{t: V20_NEXT}], 44) + 64;
	const pen = (cx: number, cy: number, rx: number, ry: number, color: string) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={color} strokeWidth={5} transform={`rotate(-4,${cx},${cy})`} />;
	const ins = (at: number) => prog(f, at, 14);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<g opacity={ins(K17.next)}>
				<rect x={96} y={190} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={4} />
				<Sx x={128} y={246} text={V20_NEXT} size={44} color={NAVY_C} weight={800} at={-1000} />
			</g>
			{/* NaCl card */}
			<g opacity={ins(0)}>
				<rect x={L.x} y={L.y} width={L.w} height={L.h} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
				<Sx x={L.x + 30} y={L.y + 84} text="NaCl" size={72} color={INK} weight={800} at={-1000} />
				<Sx x={L.x + 30} y={L.y + 140} text="sodium chloride" size={38} color={INK} weight={800} at={-1000} />
				<Sx x={L.x + 60} y={L.y + 200} text="Na^{+}" size={40} color={TEAL_C} weight={800} at={-1000} />
				<Sx x={L.x + 200} y={L.y + 200} text="Cl^{−}" size={40} color={TEAL_C} weight={800} at={-1000} />
			</g>
			<g opacity={ins(K17.nacl + 20)}>
				{pen(L.x + 170, L.y + 186, 150, 34, TEAL_C)}
				<Sx x={L.x + 360} y={L.y + 210} text="ions" size={46} color={TEAL_C} hand weight={700} at={-1000} />
			</g>
			{/* CO2 card */}
			<g opacity={ins(4)}>
				<rect x={R.x} y={R.y} width={R.w} height={R.h} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
				<Sx x={R.x + 30} y={R.y + 84} text="CO_2" size={72} color={INK} weight={800} at={-1000} />
				<Sx x={R.x + 30} y={R.y + 140} text="carbon dioxide" size={38} color={INK} weight={800} at={-1000} />
				<circle cx={R.x + 330} cy={R.y + 70} r={30} fill={NUC} stroke={NUC_T} strokeWidth={3} />
				<circle cx={R.x + 430} cy={R.y + 70} r={30} fill={NUC} stroke={NUC_T} strokeWidth={3} />
				<Sx x={R.x + 330} y={R.y + 81} text="C" size={32} color="#ffffff" anchor="middle" weight={800} at={-1000} />
				<Sx x={R.x + 430} y={R.y + 81} text="O" size={32} color="#ffffff" anchor="middle" weight={800} at={-1000} />
				<circle cx={R.x + 380} cy={R.y + 62} r={9} fill={E_BL} stroke={E_BL_T} strokeWidth={2} />
				<circle cx={R.x + 380} cy={R.y + 82} r={9} fill={E_BL} stroke={E_BL_T} strokeWidth={2} />
				<Sx x={R.x + 30} y={R.y + 200} text="shared electrons" size={34} color={V21_AMB_T} weight={800} at={-1000} />
			</g>
			<g opacity={ins(K17.co2 + 20)}>
				<Sx x={R.x - 20} y={R.y - 26} text="shared pair" size={46} color={V21_AMB_T} hand weight={700} at={-1000} />
				<path d={`M${R.x + 200},${R.y - 30} Q${R.x + 330},${R.y - 40} ${R.x + 372},${R.y + 44}`} fill="none" stroke={V21_AMB_T} strokeWidth={4.5} strokeLinecap="round" />
				<path d={`M${R.x + 358},${R.y + 30} L${R.x + 372},${R.y + 46} L${R.x + 384},${R.y + 28}`} fill="none" stroke={V21_AMB_T} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
			</g>
			{/* between: "?" and the rope */}
			<g opacity={ins(K17.why)}><Sx x={q.x} y={q.y} text="?" size={80} color={INK} anchor="middle" weight={800} at={-1000} /></g>
			<g opacity={ins(K17.pulls)}>
				<line x1={rope.x0} y1={rope.y} x2={rope.x1} y2={rope.y} stroke={INK} strokeWidth={7} strokeLinecap="round" />
				<circle cx={(rope.x0 + rope.x1) / 2 - 13} cy={rope.y} r={12} fill={E_BL} stroke={E_BL_T} strokeWidth={2.5} />
				<circle cx={(rope.x0 + rope.x1) / 2 + 13} cy={rope.y} r={12} fill={E_BL} stroke={E_BL_T} strokeWidth={2.5} />
				<Sx x={(rope.x0 + rope.x1) / 2} y={rope.y + 66} text="pull on electrons: electronegativity" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			{void K17.notice}
		</svg>
	);
};

// ---------- 18. key notes ----------
const NOTE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Metal (or '}, ...fseg(il(ION.NH4)), {t: ') present: '}, {t: 'ionic', c: TEAL_C}, {t: '. Non-metals only: '}, {t: 'covalent', c: COV_C}, {t: '.'}],
	[{t: 'Ionic: metal, then anion: '}, ...fseg('NaCl'), {t: ' sodium chloride.'}],
	[{t: 'Charge can vary (Fe, Cu, Pb, Sn): numeral = charge. '}, ...fseg('Cu_2O'), {t: ' '}, ...nm('copper[I] oxide'), {t: '.'}],
	[{t: 'Polyatomic ions keep their names: '}, ...fseg('Na_2SO_4'), {t: ' sodium sulfate.'}],
	[{t: 'Covalent: '}, {t: 'mono, di, tri, tetra, penta, hexa', c: COV_C}, {t: '. '}, ...fseg('CO_2'), {t: ' carbon dioxide.'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Rich x={96} y={150} segs={[{t: 'Key notes: what to write in your book'}]} size={60} hand weight={700} />
				<Sx x={96} y={214} text="Pause the video if you need more time to copy." size={38} color={AMB_T} hand weight={700} at={-1000} />
				{NOTES.map((l, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={310 + i * 80 - 12} r={8} fill={INK} />
						<Rich x={140} y={310 + i * 80} segs={l} size={NOTE} weight={700} />
					</Fade>
				))}
				<Fade at={6}>
					<rect x={96} y={720} width={1300} height={170} rx={22} fill={PAPER} stroke={NAVY} strokeWidth={5} />
					<Sx x={126} y={760} text="memory aid" size={30} color={INK} hand at={-1000} />
					<Sx x={140} y={818} text="Ionic: name the charge if it can change." size={48} color={TEAL_C} hand at={-1000} />
					<Sx x={140} y={872} text="Covalent: count the atoms." size={48} color={COV_C} hand at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
			{void POS}
		</svg>
	);
};

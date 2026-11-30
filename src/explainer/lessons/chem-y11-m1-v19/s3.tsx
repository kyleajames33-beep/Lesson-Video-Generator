// Y11 Chem M1 V19 scenes 14 to 19: two HSC-style attempts (whole card with its picture; ring from "Pause here", 10 s
// countdown), brief feedback (navy givens strip, working rows, framed answers, one red crossed slip), the handoff
// (four formula cards and "name?"; chem-y11-m1-v20 opens on its final frame) and the key notes with the memory card,
// which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {CU2O, CUO, HEAD, ION, MGRIB, NEXT18, cuesOf, dur, hold, il} from './common';
import {
	AMB_SUB, AMB_T, Card, Chip, Counter, Fade, Framed, Heading, INK, NAVY, NEG, PAPER, POS, PauseHoldR, PenArrow, RED_T, Rich, Sx, TEAL_Q, Write, fmW, fseg, prog,
} from './parts';
import type {CS, Seg} from './parts';
import {PB} from './s1';

const GREEN = '#2f8a5b';
/** A card line with formula markup (subscripts and charges) at 38 px. */
const QL: React.FC<{y: number; t: string; x?: number}> = ({y, t, x = 140}) => <Rich x={x} y={y} segs={fseg(t)} size={38} weight={700} />;
/** A red slip chip with formula markup, struck from `strike`. */
const Slip: React.FC<{x: number; y: number; f: string; at: number; strike: number}> = ({x, y, f, at, strike}) => <Chip x={x} y={y} segs={fseg(f, RED_T)} at={at} size={48} color={RED_T} strike={strike} />;

// ---------- 14. attempt 1 ----------
const K14 = cuesOf('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={580} />
		<QL y={270} t="Write the chemical formula of:" />
		<QL y={330} t="(a) magnesium nitride, the compound formed from" />
		<QL y={384} t="      magnesium and nitrogen;" />
		<QL y={444} t="(b) aluminium sulfate." />
		<QL y={520} t="Data: Mg is in group 2, N in group 15 and Al in group 13;" />
		<QL y={576} t={`the sulfate ion is ${il(ION.SO4)}.        (2 marks)`} />
		<PB p={MGRIB} cx={1580} bottom={480} h={230} />
		<Sx x={1580} y={515} text="magnesium ribbon" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K14.pause} x={140} y={880} cx={1180} cy={800} />
		{void K14.turn}
	</svg>
);

// ---------- 15. feedback 1 ----------
const K15 = cuesOf('feedback-1', {mg: 'Magnesium is plus', target: 'Six is the target', n2: 'm g three n two', al: 'Aluminium is plus', six: 'six again', three: 'close bracket three', leaving: 'Leaving out', slip: 'the slip'});
const ST15: CS[] = [
	{at: -1000, c: ION.Mg, nc: 1, a: ION.N, na: 1},
	{at: K15.target + 20, c: ION.Mg, nc: 3, a: ION.N, na: 1},
	{at: K15.target + 60, c: ION.Mg, nc: 3, a: ION.N, na: 2},
	{at: K15.al, c: ION.Al, nc: 1, a: ION.SO4, na: 1},
	{at: K15.six, c: ION.Al, nc: 2, a: ION.SO4, na: 1},
	{at: K15.six + 30, c: ION.Al, nc: 2, a: ION.SO4, na: 3},
];
export const SceneFeedback1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={-1000} />
		<Givens segs={[{t: '(a) '}, ...fseg(il(ION.Mg)), {t: ' (group 2), '}, ...fseg(il(ION.N)), {t: ' (group 15)    |    (b) '}, ...fseg(il(ION.Al)), {t: ' (group 13), '}, ...fseg(il(ION.SO4))] as Seg[]} />
		{/* the ion counter re-levels for each answer: (a) Mg3N2, then (b) Al2(SO4)3 */}
		<Counter g={{cx: 1470, cy: 560, L: 280, hang: 230}} st={ST15} readY={320} tick={K15.n2} />
		<Rich x={96} y={350} segs={[{t: '(a)  '}, {t: '3 × (+2) = +6', c: POS}, {t: ',   '}, {t: '2 × (−3) = −6', c: NEG}]} size={44} at={K15.target} />
		<Framed x={130} y={460} segs={fseg('Mg_3N_2')} at={K15.n2} size={64} stroke={GREEN} />
		<Rich x={96} y={590} segs={[{t: '(b)  '}, {t: '2 × (+3) = +6', c: POS}, {t: ',   '}, {t: '3 × (−2) = −6', c: NEG}]} size={44} at={K15.six} />
		<Framed x={130} y={700} segs={fseg('Al_2(SO_4)_3')} at={K15.three} size={64} stroke={GREEN} />
		<Write x={130 + fmW('Al_2(SO_4)_3', 64) + 90} y={700} text="3 of the whole ion" at={K15.three + 10} size={42} color={AMB_SUB} />
		<Slip x={130} y={790} f="Al_2SO_4_3" at={K15.leaving} strike={K15.slip} />
		<Write x={130} y={910} text="brackets around the whole ion" at={K15.slip + 8} size={44} color={RED_T} />
		{void K15.mg}{void K15.al}
	</svg>
);

// ---------- 16. attempt 2 ----------
const K16 = cuesOf('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={580} />
		<QL y={270} t={`Copper forms two oxides, CuO and Cu_2O. The oxide ion is ${il(ION.O)}.`} />
		<QL y={336} t="(a) Determine the charge on the copper ion in each oxide." />
		<QL y={402} t="(b) Explain why copper can form two different compounds" />
		<QL y={456} t="      with the oxide ion, while sodium forms only one, Na_2O." />
		<QL y={530} t="(3 marks)" />
		<PB p={CUO} cx={1090} bottom={705} h={180} />
		<PB p={CU2O} cx={1580} bottom={705} h={180} />
		<Rich x={1090} y={748} segs={[...fseg('CuO'), {t: ' (black)'}]} size={36} anchor="middle" />
		<Rich x={1580} y={748} segs={[...fseg('Cu_2O'), {t: ' (red)'}]} size={36} anchor="middle" />
		<PauseHoldR h={hold('attempt-2')} at={K16.pause} x={140} y={880} cx={900} cy={800} />
		{void K16.last}
	</svg>
);

// ---------- 17. feedback 2 ----------
const K17 = cuesOf('feedback-2', {cuo: 'In c u o', two: 'copper is plus two', cu2o: 'In c u two o', one: 'copper is plus one', transition: 'is a transition', sodium: 'Sodium always', reading: 'Reading the two', trap: 'the trap'});
export const SceneFeedback2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[...fseg(il(ION.O)), {t: ' = −2    |    '}, ...fseg('CuO'), {t: ',  '}, ...fseg('Cu_2O'), {t: '    |    '}, ...fseg('Na_2O')] as Seg[]} />
		<PB p={CUO} cx={1350} bottom={430} h={124} />
		<PB p={CU2O} cx={1700} bottom={430} h={124} />
		<Rich x={1350} y={490} segs={[...fseg('CuO'), {t: ' (black)'}]} size={34} anchor="middle" />
		<Rich x={1700} y={490} segs={[...fseg('Cu_2O'), {t: ' (red)'}]} size={34} anchor="middle" />
		<Rich x={96} y={350} segs={[...fseg('CuO'), {t: ':  −2 from one O, so'}]} size={44} at={K17.cuo} />
		<Framed x={760} y={350} segs={fseg(il(ION.Cu2))} at={K17.two} size={56} stroke={GREEN} />
		<Rich x={96} y={470} segs={[...fseg('Cu_2O'), {t: ':  −2 shared by 2 Cu, so each'}]} size={44} at={K17.cu2o} />
		<Framed x={1000} y={470} segs={fseg(il(ION.Cu1))} at={K17.one} size={56} stroke={GREEN} />
		<Sx x={96} y={580} text="copper: transition metal, can lose 1 or 2 electrons" size={40} color={INK} weight={800} at={K17.transition} />
		<Rich x={96} y={650} segs={[{t: 'sodium: loses only its 1 outer electron, '}, ...fseg(il(ION.Na)), {t: ' only'}]} size={40} at={K17.sodium} />
		<Chip x={96} y={720} segs={fseg('Cu_2O: copper is 2+', RED_T)} at={K17.reading} size={44} color={RED_T} strike={K17.trap} />
		<Write x={96} y={880} text="the subscript counts ions; it isn't the charge" at={K17.trap + 8} size={42} color={RED_T} />
	</svg>
);

// ---------- 18. handoff: from formula to name (final frame; chem-y11-m1-v20 opens on it) ----------
const K18 = cuesOf('handoff', {so: 'So charges decide', flip: 'flip it around', handed: "If you're handed", mean: 'you mean', roman: 'Roman numeral', next: "That's next time"});
/** Final-frame geometry (exported for chem-y11-m1-v20's opening). */
export const CARDS18 = {y: 420, w: 380, h: 230, xs: [96, 540, 984, 1428], fs: ['FeCl_3', 'Cu_2O', 'Ca(NO_3)_2', 'CO_2']};
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const tags = [il(ION.Fe3), il(ION.Cu1), `${il(ION.Ca)} with ${il(ION.NO3)}`, ''];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Fade at={K18.next}>
				<Chip x={96} y={188} segs={[{t: NEXT18}]} at={-1000} size={40} color={NAVY} />
			</Fade>
			{CARDS18.fs.map((fm, i) => {
				const x = CARDS18.xs[i], y = CARDS18.y;
				return (
					<g key={fm} opacity={prog(f, i * 6, 12)}>
						<rect x={x} y={y} width={CARDS18.w} height={CARDS18.h} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
						<Rich x={x + CARDS18.w / 2} y={y + 132} segs={fseg(fm)} size={72} anchor="middle" />
						<Sx x={x + CARDS18.w / 2} y={y + CARDS18.h + 56} text="name?" size={44} color={INK} anchor="middle" weight={800} at={K18.handed + i * 10} />
						{i < 3 ? <Rich x={x + CARDS18.w / 2} y={y - 30} segs={fseg(tags[i], TEAL_Q)} size={i === 2 ? 34 : 40} anchor="middle" at={K18.mean + i * 8} /> : <Sx x={x + CARDS18.w / 2} y={y - 30} text="no ions?" size={40} color={INK} anchor="middle" weight={800} at={K18.mean + 24} />}
					</g>
				);
			})}
			<Sx x={CARDS18.xs[0] + CARDS18.w / 2} y={CARDS18.y - 100} text="( III ) ?" size={48} color={AMB_T} anchor="middle" weight={800} at={K18.roman} />
			<PenArrow a={[CARDS18.xs[0] + CARDS18.w / 2 + 110, CARDS18.y - 116]} b={[CARDS18.xs[0] + CARDS18.w / 2 + 60, CARDS18.y - 70]} at={K18.roman + 8} color={AMB_T} bend={0.3} />
			<Write x={96} y={860} text="formula → name: what does each part tell you?" at={K18.flip} size={44} color={INK} />
			{void K18.so}
		</svg>
	);
};

// ---------- 19. key notes ----------
const NOTE = 34;
export const NOTES: Seg[][][] = [
	[[{t: 'Ions take the nearest noble gas arrangement.'}]],
	[[{t: 'Groups 1, 2, 13: '}, {t: '+1, +2, +3', c: POS}, {t: '. Groups 15, 16, 17: '}, {t: '−3, −2, −1', c: NEG}, {t: '.'}]],
	[[{t: 'Total charge = 0; simplest ratio ('}, ...fseg('Al_2O_3'), {t: ', '}, ...fseg('MgO'), {t: ').'}]],
	[[{t: 'Transition metals vary: '}, ...fseg('FeCl_3'), {t: ' is 3 × (−1), so '}, ...fseg(il(ION.Fe3)), {t: '.'}]],
	[[...fseg(`${il(ION.OH)}, ${il(ION.NO3)}, ${il(ION.CO3)}, ${il(ION.SO4)}, ${il(ION.PO4)}, ${il(ION.NH4)}`)], [{t: 'brackets: '}, ...fseg('Ca(NO_3)_2')]],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	let y = 310;
	const rows = NOTES.map((lines, i) => {
		const y0 = y;
		y += lines.length * 56 + 30;
		return (
			<Fade key={i} at={i * 3}>
				<circle cx={112} cy={y0 - 12} r={8} fill={INK} />
				{lines.map((l, k) => <Rich key={k} x={140} y={y0 + k * 56} segs={l} size={NOTE} weight={700} />)}
			</Fade>
		);
	});
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color={AMB_T} />
				{rows}
				<Fade at={6}>
					<rect x={96} y={760} width={1240} height={140} rx={22} fill={PAPER} stroke={NAVY} strokeWidth={5} />
					<Sx x={126} y={800} text="memory aid" size={30} color={INK} hand at={-1000} />
					<Sx x={140} y={870} text="Cross over, cancel down, check for zero." size={52} color={INK} hand at={-1000} />
					<Rich x={1600} y={420} segs={[...fseg(il(ION.Al)), {t: '  '}, ...fseg(il(ION.O))]} size={60} anchor="middle" />
					<Rich x={1600} y={560} segs={fseg('Al_2O_3')} size={80} anchor="middle" />
					<Sx x={1600} y={640} text="+6 − 6 = 0" size={44} color={GREEN} anchor="middle" weight={800} at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</svg>
	);
};

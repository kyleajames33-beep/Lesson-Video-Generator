// Y11 Chem M2 V11 scenes 9 to 14: two HSC-style attempts (the whole card and its picture from the first frame, ring
// from "Pause here", no ladder during the countdown), brief feedback (navy givens strip, framed answers with a green
// tick, one red crossed slip, the ladder card back beside the rows), the conclusion and handoff (memory card, the
// ladder; then the volumetric flask, label, balance with "?.??? g" and "exactly?"; it ends on V11Final, the frame
// chem-y11-m2-v12 opens on) and the key notes with the memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {BK_CLEAR, BOTTLE, GLASS, K, dur, hold} from './common';
import {V11Final} from './final';
import {
	AMB_T, Card, Chip, CONC_T, Fade, Framed, GOLD_T, GUIDE_T, Givens, INK, LabelCard, LadderCard, Line, Link, PB, PCT_T, PauseHoldR, QTag, RED_T, Rich, RungBox, Sx, SVG, Tag, Write, prog,
	richW,
} from './parts';
import type {Rung, Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 42}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};

// ---------- 9. attempt 1 ----------
const K9 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'An antiseptic solution is labelled',
			'"3.0% (w/v) hydrogen peroxide, H_2O_2".',
			'Calculate the concentration of hydrogen peroxide',
			'in (a) g L^{−1} and (b) mol L^{−1}.',
			'(H = 1.008, O = 16.00)   (3 marks)',
		]} y0={320} lh={84} max={44} />
		<PB p={BOTTLE} cx={1600} bottom={600} h={360} />
		{/* the bottle's label, as the question quotes it */}
		<LabelCard x={1380} y={630} w={440} lines={[[{t: 'antiseptic', c: INK}], [{t: '3.0% (w/v) H_2O_2', c: PCT_T}]]} size={40} />
		<PauseHoldR h={hold('attempt-1')} at={K9.pause} x={140} y={870} cx={1000} cy={740} />
		{void K9.turn}
	</SVG>
);

// ---------- 10. feedback 1 ----------
const K10 = K('feedback-1', {three: 'Three point zero percent', thirty: 'so thirty grams', mm: "peroxide's molar mass", is: 'is zero point eight eight', skip: 'Skipping the times ten', small: 'ten times too small'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '3.0% (w/v) H_2O_2   |   H = 1.008, O = 16.00'}]} y={186} />
		<LadderCard y={290} x={1180} lit="ten" />
		<PB p={BOTTLE} cx={1500} bottom={880} h={380} />
		<Line x={96} y={360} t="3.0% (w/v) = 3.0 g per 100 mL" at={K10.three} size={44} color={PCT_T} />
		<Framed x={86} y={460} segs={[{t: '3.0 g per 100 mL × 10 = '}, {t: '30 g L^{−1}', c: AMB_T}]} at={K10.thirty} size={44} />
		<Rich x={96} y={560} segs={[{t: 'MM(H_2O_2) = 2(1.008) + 2(16.00) = 34.02 g mol^{−1}'}]} size={42} at={K10.mm} />
		<Framed x={86} y={670} segs={[{t: 'c = 30 ÷ 34.02 = '}, {t: '0.88 mol L^{−1}', c: CONC_T}]} at={K10.is} size={44} />
		<Chip x={96} y={740} segs={[{t: '0.088 mol L^{−1} (used 3.0 g L^{−1})'}]} at={K10.skip} size={40} color={RED_T} strike={K10.small} />
		<Tag x={120} y={880} t="forgot × 10" at={K10.small + 10} color={RED_T} size={46} />
	</SVG>
);

// ---------- 11. attempt 2 ----------
const K11 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A sample of tap water contains copper(II) ions at a',
			'concentration of 3.2 mg L^{−1}. The Australian Drinking',
			'Water Guidelines health value for copper is 2 mg L^{−1}.',
			'(a) Express the copper concentration in ppm, stating any',
			'assumption. (b) Calculate the copper concentration in',
			'mol L^{−1}. (c) State whether the water meets the guideline.',
			'(Cu = 63.55)   (4 marks)',
		]} y0={290} lh={70} max={40} />
		<PB p={GLASS} cx={1600} bottom={600} h={320} />
		<PauseHoldR h={hold('attempt-2')} at={K11.pause} x={140} y={870} cx={1600} cy={740} />
		{void K11.last}
	</SVG>
);

// ---------- 12. feedback 2 ----------
const K12 = K('feedback-2', {dilute: 'In dilute water', as: 'As grams per litre', div: 'Divided by sixty-three', its: "it's five point zero", above: "That's above two", forget: 'Forgetting to change', thousand: 'a thousand times too'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: 'copper(II) 3.2 mg L^{−1}   |   guideline 2 mg L^{−1}   |   Cu = 63.55'}]} y={186} />
		<LadderCard y={290} x={1180} lit="k" />
		<PB p={GLASS} cx={1540} bottom={880} h={360} />
		{/* the two givens side by side: the sample's copper against the guideline value (both in mg L^-1) */}
		<Fade at={K12.dilute}>
			<line x1={1690} x2={1880} y1={880} y2={880} stroke={INK} strokeWidth={4} />
			<rect x={1704} y={880 - 3.2 * 100} width={64} height={3.2 * 100} rx={6} fill="#bfe3df" stroke="#0b625d" strokeWidth={4} />
			<rect x={1800} y={880 - 2 * 100} width={64} height={2 * 100} rx={6} fill="#fbf3d9" stroke={GUIDE_T} strokeWidth={4} strokeDasharray="12 8" />
			<Sx x={1736} y={880 - 3.2 * 100 - 14} text="3.2" size={32} color="#0b625d" anchor="middle" weight={800} at={-1000} />
			<Sx x={1832} y={880 - 2 * 100 - 14} text="2" size={32} color={GUIDE_T} anchor="middle" weight={800} at={-1000} />
			<Sx x={1736} y={918} text="sample" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1832} y={918} text="limit" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1784} y={956} text="mg per litre" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
		</Fade>
		<Rich x={96} y={360} segs={[{t: '3.2 mg L^{−1} ≈ '}, {t: '3.2 ppm', c: GOLD_T}, {t: ' (dilute, density ≈ 1 g mL^{−1})'}]} size={40} at={K12.dilute} />
		<Rich x={96} y={450} segs={[{t: '3.2 mg L^{−1} ÷ 1000 = '}, {t: '3.2 × 10^{−3} g L^{−1}', c: AMB_T}]} size={42} at={K12.as} />
		<Framed x={86} y={560} segs={[{t: 'c = 3.2 × 10^{−3} ÷ 63.55 = '}, {t: '5.0 × 10^{−5} mol L^{−1}', c: CONC_T}]} at={K12.its} size={42} />
		<Framed x={86} y={660} segs={[{t: '3.2 > 2 mg L^{−1}: does not meet the guideline', c: GUIDE_T}]} at={K12.above} size={40} />
		<Chip x={96} y={730} segs={[{t: '0.050 mol L^{−1} (mg used as g)'}]} at={K12.forget} size={40} color={RED_T} strike={K12.thousand} />
		<Tag x={120} y={870} t="mg → g first" at={K12.thousand + 10} color={RED_T} size={46} />
		{void K12.div}
	</SVG>
);

// ---------- 13. conclusion and handoff ----------
const K13 = K('conclusion-handoff', {every: 'every volume-based unit', now: 'Now we can describe', known: 'known accurately', two50: 'two hundred and fifty point zero', exactly: 'exactly zero point one', what: 'What would we weigh', reach: 'reach exactly that', how: 'How do we prepare'});
export const AID11: Seg[][] = [
	[{t: 'Percent (w/v) times ten', c: PCT_T}, {t: ' is grams per litre;', c: AMB_T}],
	[{t: 'grams per litre over molar mass is moles per litre.', c: '#0b625d'}],
];
const RUNGS13: Rung[] = [
	{key: 'mol', title: [{t: 'mol L^{−1}', c: CONC_T}], value: '0.154', x: 560, y: 360, color: CONC_T},
	{key: 'g', title: [{t: 'g L^{−1}', c: AMB_T}], value: '9.0', x: 560, y: 560, color: AMB_T},
	{key: 'pct', title: [{t: '% (w/v)', c: PCT_T}], value: '0.9%', x: 560, y: 760, color: PCT_T},
	{key: 'mg', title: [{t: 'mg L^{−1} ≈ ppm', c: GOLD_T}], value: '9000', x: 1100, y: 560, color: GOLD_T},
];
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V11Final /></SVG>;
	const o1 = 1 - prog(f, K13.known, 16);
	const lit = prog(f, K13.every + 30, 12) * (1 - prog(f, K13.now + 20, 14));
	return (
		<SVG>
			<g opacity={o1}>
				<rect x={96} y={186} width={1728} height={150} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={5} />
				{AID11.map((l, i) => <Rich key={i} x={960} y={250 + i * 60} segs={l} size={44} anchor="middle" hand weight={700} />)}
				<g transform="translate(0,-10) scale(1)">
					{RUNGS13.map(r => <RungBox key={r.key} r={r} w={380} h={120} />)}
					<Link a={[750, 760]} b={[750, 686]} label="× 10" lx={770} ly={735} lit={lit} />
					<Link a={[940, 620]} b={[1092, 620]} label="× 1000" lx={960} ly={604} lit={lit} />
					<Link a={[750, 560]} b={[750, 486]} label="÷ MM" lx={770} ly={535} lit={lit} />
				</g>
				<PB p={BK_CLEAR} cx={300} bottom={880} h={380} />
				<Sx x={1100} y={740} text="ppm is by mass:" size={30} color={INK} weight={700} at={K13.every} />
				<Sx x={1100} y={778} text="the dilute-water shortcut links it" size={30} color={INK} weight={700} at={K13.every} />
			</g>
			<V11Final at={{ladder: K13.known, flask: K13.known + 10, tag: K13.two50, label: K13.exactly, balance: K13.what, ask: K13.reach, next: K13.how}} />
		</SVG>
	);
};

// ---------- 14. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('g L^{−1}', AMB_T), {t: ' ÷ MM = '}, c('mol L^{−1}', CONC_T), {t: '; mol L^{−1} × MM = g L^{−1}.'}],
	[c('% (w/v)', PCT_T), {t: ' = g per 100 mL of solution; × 10 = g L^{−1}. w/w and v/v differ.'}],
	[c('mg L^{−1}', GOLD_T), {t: ' ÷ 1000 = g L^{−1}. ppm ≈ mg L^{−1} only for dilute water.'}],
	[{t: 'Evaporate a measured volume to dry, constant mass: g ÷ L = g L^{−1}.'}],
	[{t: 'Size check: g L^{−1} is usually the bigger number.'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<SVG>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color="#9c5a00" />
				{NOTES.map((n, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={306 + i * 74 - 12} r={8} fill={INK} />
						<Rich x={140} y={306 + i * 74} segs={n} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<Sx x={130} y={688} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}>
					<rect x={100} y={706} width={1720} height={190} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
					{AID11.map((l, i) => <Rich key={i} x={960} y={786 + i * 70} segs={l} size={50} anchor="middle" hand weight={700} />)}
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

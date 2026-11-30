// Y11 Chem M2 V10 scenes 10 to 15: two HSC-style attempts (the whole card and its pictures arrive at once and stay
// through the 10 s countdown, ring from "Pause here"), brief feedback (navy givens strip, framed answers with a green
// tick, one red crossed slip), the conclusion and handoff (memory card, the three forms; then the saline label against
// 0.154 mol L^-1; it ends on V10Final, the frame chem-y11-m2-v11 opens on) and the key notes with the memory card and
// the optional formula triangle, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {BK_CLEAR, BOTTLE, CACL2, K, VFLASK, dur, hold} from './common';
import {V10Final} from './final';
import {FG5} from './s1';
import {
	AMB_T, C_EQ, CONC_T, Card, EqStrip, Chip, Fade, FlaskStates, Framed, Givens, INK, Line, MOL_T, PB, PauseHoldR, QTag, RED_T, Rich, Sx, SVG, Tag, VOL_T, Window, Write, prog, richW,
} from './parts';
import type {Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 290, lh = 62, max = 38}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], 38, false, 700) / 38))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};

// ---------- 10. attempt 1 ----------
const K10 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'3.70 g of calcium chloride, CaCl_2, is dissolved in water',
			'and the solution is made up to 250.0 mL.',
			'Calculate the concentration of the calcium chloride',
			'solution in mol L^{−1}.',
			'(Ca = 40.08, Cl = 35.45)   (3 marks)',
		]} y0={320} lh={84} max={44} />
		<PB p={VFLASK} cx={1590} bottom={590} h={380} />
		<PB p={CACL2} cx={1590} bottom={760} h={140} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={870} cx={1000} cy={740} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {mm: 'molar mass is', thats: "so that's zero point zero three", vol: 'The volume is', over: 'is zero point one three three', using: 'Using two hundred', small: 'a thousand times too'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '3.70 g CaCl_2   |   made up to 250.0 mL   |   Ca = 40.08, Cl = 35.45'}]} />
		{/* the sample and the flask it is made up in, larger, each labelled with its given */}
		<PB p={VFLASK} cx={1650} bottom={800} h={520} />
		<Sx x={1650} y={850} text="made up to 250.0 mL" size={32} color={VOL_T} anchor="middle" weight={800} at={-1000} />
		<PB p={CACL2} cx={1300} bottom={770} h={150} />
		<Sx x={1300} y={820} text="3.70 g CaCl_2" size={32} color={AMB_T} anchor="middle" weight={800} at={-1000} />
		<EqStrip x={1140} y={470} segs={C_EQ} size={56} anchor="middle" />
		<Rich x={96} y={350} segs={[{t: 'MM(CaCl_2) = 40.08 + 2(35.45) = 110.98 g mol^{−1}'}]} size={44} at={K11.mm} />
		<Rich x={96} y={440} segs={[{t: 'n = 3.70 ÷ 110.98 = '}, {t: '0.03334 mol', c: MOL_T}]} size={44} at={K11.thats} />
		<Rich x={96} y={530} segs={[{t: 'V = 250.0 ÷ 1000 = '}, {t: '0.2500 L', c: VOL_T}]} size={44} at={K11.vol} />
		<Framed x={96} y={640} segs={[{t: 'c = 0.03334 ÷ 0.2500 = '}, {t: '0.133 mol L^{−1}', c: CONC_T}]} at={K11.over} size={44} />
		<Sx x={96} y={700} text="spoken rounded; 0.03334 carried" size={30} color={INK} weight={700} at={K11.over + 10} />
		<Chip x={96} y={750} segs={[{t: '1.33 × 10^{−4} mol L^{−1} (used 250 mL)'}]} at={K11.using} size={40} color={RED_T} strike={K11.small} />
		<Tag x={120} y={880} t="mL, not L" at={K11.small + 10} color={RED_T} size={46} />
	</SVG>
);

// ---------- 12. attempt 2 ----------
const K12 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A bottle contains sodium hydroxide solution with a',
			'concentration of 0.150 mol L^{−1}.',
			'(a) Calculate the volume of this solution, in mL, that',
			'contains 0.0120 mol of sodium hydroxide.',
			'(b) A 20.0 mL portion is poured from the bottle into a',
			'beaker. State the concentration of sodium hydroxide in',
			'the portion, and explain your answer.   (3 marks)',
		]} y0={300} lh={72} max={42} />
		<PB p={BOTTLE} cx={1600} bottom={600} h={360} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={870} cx={1560} cy={740} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {veq: 'V equals n over', zero: 'Zero point zero one two', or: 'or eighty point', portion: 'The portion is still', mult: 'Multiplying instead', slip: 'the classic slip'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: 'c = 0.150 mol L^{−1}   |   n wanted = 0.0120 mol   |   a 20.0 mL portion'}]} />
		<PB p={BOTTLE} cx={1500} bottom={720} h={360} />
		<PB p={BK_CLEAR} cx={1730} bottom={720} h={170} />
		<Sx x={1500} y={770} text="0.150 mol L^{−1}" size={32} color={CONC_T} anchor="middle" weight={800} at={-1000} />
		<Sx x={1730} y={770} text="20.0 mL portion" size={30} color={VOL_T} anchor="middle" weight={800} at={-1000} />
		<Line x={96} y={380} t="V = n ÷ c = 0.0120 ÷ 0.150" at={K13.zero} size={44} out={K13.or} />
		<Framed x={96} y={380} segs={[{t: 'V = n ÷ c = 0.0120 ÷ 0.150 = 0.0800 L = '}, {t: '80.0 mL', c: VOL_T}]} at={K13.or} size={44} />
		<Framed x={96} y={500} segs={[{t: '(b) '}, {t: '0.150 mol L^{−1}', c: CONC_T}, {t: ': a portion has the same c'}]} at={K13.portion} size={44} />
		<Sx x={120} y={570} text="pouring some out changes the moles, not the moles in each litre" size={32} color={INK} weight={700} at={K13.portion + 30} />
		<Chip x={96} y={640} segs={[{t: 'V = 0.0120 × 0.150 = 0.0018 L'}]} at={K13.mult} size={40} color={RED_T} strike={K13.slip} />
		<Tag x={120} y={790} t="divide, don't multiply" at={K13.slip + 10} color={RED_T} size={46} />
		{void K13.veq}
	</SVG>
);

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {links: 'concentration links them', mult: 'Multiply by the volume', div: 'or divide moles', labels: 'But labels', saline: 'zero point nine percent', more: 'more concentrated, less', mol: 'zero point one five four', compare: 'compare molarity'});
export const AID10: Seg[] = [{t: 'Moles per litre:', c: CONC_T}, {t: ' n over V, with V in litres.', c: VOL_T}];
const FORMS: Seg[][] = [
	[{t: 'c', c: CONC_T}, {t: ' = '}, {t: 'n', c: MOL_T}, {t: ' ÷ '}, {t: 'V', c: VOL_T}],
	[{t: 'n', c: MOL_T}, {t: ' = '}, {t: 'c', c: CONC_T}, {t: ' × '}, {t: 'V', c: VOL_T}],
	[{t: 'V', c: VOL_T}, {t: ' = '}, {t: 'n', c: MOL_T}, {t: ' ÷ '}, {t: 'c', c: CONC_T}],
];
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V10Final /></SVG>;
	const clr = K14.labels;
	const o1 = 1 - prog(f, clr, 16);
	return (
		<SVG>
			<g opacity={o1}>
				<rect x={96} y={186} width={1728} height={94} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={5} />
				<Rich x={960} y={250} segs={AID10} size={52} anchor="middle" hand weight={700} />
				{FORMS.map((s, i) => <Rich key={i} x={160} y={420 + i * 130} segs={s} size={72} at={[0, K14.mult, K14.div][i]} />)}
				<FlaskStates fx={FG5.fx + 900} fy={FG5.fy} fh={FG5.fh} s={{spent: 1}} />
				<Window x={1380} y={420} s={220} n={8} label="1 mL" />
				<Rich x={1380} y={720} segs={[{t: '0.0200 mol ÷ 0.0500 L'}]} size={38} />
				<Rich x={1380} y={772} segs={[{t: '= 0.400 mol L^{−1}', c: CONC_T}]} size={38} />
			</g>
			<V10Final at={{head: -1000, next: K14.compare, beaker: clr + 10, card1: K14.saline, card2: K14.mol, ask: K14.more}} />
			{void K14.links}{void Fade}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('Concentration', CONC_T), {t: ': moles of solute per litre of solution. c = n ÷ V, in mol L^{−1} (M).'}],
	[c('V in litres', VOL_T), {t: ' (mL ÷ 1000). V is the final solution\'s volume, not the water added.'}],
	[{t: 'n = c × V and V = n ÷ c.'}],
	[{t: 'A sample has the '}, c('same c', CONC_T), {t: ' but '}, c('fewer moles', MOL_T), {t: '.'}],
	[{t: 'From a mass: '}, c('n = m ÷ MM', AMB_T), {t: ' first, then c = n ÷ V.'}],
];
const Triangle: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g>
		<path d={`M${x},${y - s * 0.55} L${x + s * 0.6},${y + s * 0.45} L${x - s * 0.6},${y + s * 0.45} Z`} fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
		<line x1={x - s * 0.36} x2={x + s * 0.36} y1={y + s * 0.02} y2={y + s * 0.02} stroke={INK} strokeWidth={4} />
		<line x1={x} x2={x} y1={y + s * 0.02} y2={y + s * 0.45} stroke={INK} strokeWidth={4} />
		<Sx x={x} y={y - s * 0.06} text="n" size={s * 0.26} color={MOL_T} anchor="middle" weight={800} at={-1000} />
		<Sx x={x - s * 0.22} y={y + s * 0.34} text="c" size={s * 0.24} color={CONC_T} anchor="middle" weight={800} at={-1000} />
		<Sx x={x + s * 0.22} y={y + s * 0.34} text="V" size={s * 0.24} color={VOL_T} anchor="middle" weight={800} at={-1000} />
	</g>
);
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
						<circle cx={112} cy={316 + i * 78 - 12} r={8} fill={INK} />
						<Rich x={140} y={316 + i * 78} segs={n} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<Fade at={8}>
					<Triangle x={1600} y={560} s={220} />
					<Sx x={1600} y={720} text="optional recall aid" size={28} color={INK} anchor="middle" weight={700} at={-1000} />
				</Fade>
				<Sx x={130} y={722} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}>
					<rect x={100} y={740} width={1720} height={150} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
					<Rich x={960} y={836} segs={AID10} size={58} anchor="middle" hand weight={700} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

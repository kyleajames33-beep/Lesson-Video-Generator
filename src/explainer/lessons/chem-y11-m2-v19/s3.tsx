// Y11 Chem M2 V19 scenes 11 to 16: two HSC-style attempts (whole card and its picture from the first frame, ring from
// "Pause here"), brief feedback (navy givens strip, framed answer with a green tick, one red crossed slip), the
// conclusion and handoff (it ends on V19Final, the frame chem-y11-m2-v20 opens on) and the key notes, which cross-fade
// back to it.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {K, RFLASK, dur, hold} from './common';
import {V19Final} from './final';
import {HEAD, HeadS, MemoryCard19, PVNRT} from './s1';
import {
	Card, Chip, Fade, Framed, Givens, INK, MiniCard, M_T, N_T, P_T, PauseHoldR, Plate, QTag, RED_T, R_T, Rich, Sx, SVG, Syringe, T_T, TEAL_T, Tag, V_T, Write, eq, prog, richW, syrBox, syrGeo,
} from './parts';
import type {Seg} from './parts';

const QW = 1180;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 42}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A 2.00 L flask contains nitrogen gas, N₂, at 22.0 °C and',
			'105 kPa. Calculate the mass of nitrogen in the flask.',
			'(N = 14.01; R = 8.314 J mol⁻¹ K⁻¹)   (3 marks)',
		]} y0={330} lh={84} />
		<Plate p={RFLASK} x={1500} y={260} h={420} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={850} cx={1100} cy={800} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {n: 'n equals P', t295: 'two ninety-five point', mol: 'zero point zero eight', times: 'Times twenty-eight', g: 'two point four zero', leaving: 'Leaving the temperature', slip: 'classic slip'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: 'V = 2.00 L   |   22.0 °C   |   105 kPa   |   N = 14.01, R = 8.314 J mol⁻¹ K⁻¹'}]} y={186} />
		<Rich x={96} y={340} segs={[{t: 'T = 22.0 + 273.15 = 295.15 K', c: T_T}]} size={42} at={K12.n} />
		<Rich x={96} y={430} segs={[...eq('n = PV ÷ RT'), {t: ' = 105 × 2.00 ÷ (8.314 × 295.15)', c: INK, at: K12.t295 - 30}]} size={42} at={K12.n} />
		<Rich x={96} y={510} segs={[{t: '= '}, {t: '0.0856 mol', c: N_T}]} size={46} at={K12.mol} />
		<Framed x={86} y={630} segs={[{t: 'm = 0.0856 × 28.02 = '}, {t: '2.40 g', c: M_T}]} at={K12.g} size={50} />
		<Sx x={760} y={500} text="M(N₂) = 2 × 14.01 = 28.02 g mol⁻¹" size={32} color={M_T} weight={800} at={K12.times} />
		<Chip x={96} y={710} segs={[{t: '32.2 g (T in °C)'}]} at={K12.leaving} size={42} color={RED_T} strike={K12.slip} />
		<Tag x={520} y={760} t="T must be in K" at={K12.slip + 8} color={RED_T} size={44} />
		<Plate p={RFLASK} x={1520} y={420} h={480} />
	</SVG>
);

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A 500 mL sample of gas at 25 °C and 100 kPa',
			'is compressed to 250 mL and heated to 75 °C.',
			'No gas escapes. Calculate the final pressure',
			'of the gas. (2 marks)',
		]} y0={330} lh={86} max={48} />
		{/* Before and after pictures of the question's two states (no answer shown; P stays "?"). */}
		<Sx x={1300} y={622} text="500 mL, 25 °C, 100 kPa" size={30} color={INK} weight={800} at={-1000} />
		<Syringe g={syrGeo(1300, 640, 100)} wall={1.8 * syrBox(syrGeo(1300, 640, 100)).w} id="sa2" />
		<Sx x={1300} y={782} text="250 mL, 75 °C, P = ?" size={30} color={INK} weight={800} at={-1000} />
		<Syringe g={syrGeo(1300, 800, 100)} wall={0.9 * syrBox(syrGeo(1300, 800, 100)).w} id="sa2b" />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={850} cx={1000} cy={800} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {no: 'No gas escapes', p2: 'P two is', that: "That's a hundred", t348: 'three forty-eight point', t298: 'two ninety-eight point', ans: 'two hundred and thirty-four', halving: 'Halving the volume', slip: 'classic slip'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '500 mL at 25 °C, 100 kPa   |   then 250 mL at 75 °C   |   no gas escapes'}]} y={186} />
		<Rich x={96} y={340} segs={[{t: 'n fixed: ', c: TEAL_T}, ...eq('P_1V_1/T_1 = P_2V_2/T_2')]} size={44} at={K14.no} />
		<Rich x={96} y={420} segs={[{t: 'T_1 = 25 + 273.15 = 298.15 K', c: T_T}, {t: ',   T_2 = 75 + 273.15 = 348.15 K', c: T_T, at: K14.t348}]} size={40} at={K14.p2} />
		<Rich x={96} y={500} segs={eq('P_2 = P_1V_1T_2 ÷ (V_2T_1)')} size={44} at={K14.p2} />
		<Rich x={96} y={580} segs={[{t: '= 100 × 500 × 348.15', at: K14.that}, {t: ' ÷ (250 × 298.15)', at: K14.t298}]} size={44} at={K14.that} />
		<Framed x={86} y={690} segs={[{t: '= '}, {t: '234 kPa', c: P_T}]} at={K14.ans} size={52} />
		<Chip x={520} y={642} segs={[{t: 'V ÷ 2 → P × 2;  T ↑ → P ↑ a bit more'}]} at={K14.ans + 20} size={34} color={TEAL_T} />
		<Chip x={96} y={760} segs={[{t: '200 kPa (heating ignored)'}]} at={K14.halving} size={42} color={RED_T} strike={K14.slip} />
		<Tag x={720} y={810} t="heating ignored" at={K14.slip + 8} color={RED_T} size={44} />
		<Syringe g={syrGeo(1180, 340, 130)} id="sf2a" />
		<Sx x={1180} y={325} text="state 1: 500 mL, 25 °C" size={34} color={INK} weight={800} at={-1000} />
		<Syringe g={syrGeo(1180, 560, 130)} wall={syrBox(syrGeo(1180, 560, 130)).w / 2} id="sf2b" />
		<Sx x={1180} y={545} text="state 2: 250 mL, 75 °C" size={34} color={INK} weight={800} at={-1000} />
	</SVG>
);

// ---------- 15. conclusion and handoff ----------
const K15 = K('conclusion-handoff', {so: 'So P V', fix: 'Fix any two', moles: 'tells you the moles', connect: 'moles connect to', drop: 'Drop some marble', catch: 'catch the carbon', how: 'How can a', reaction: 'or quantity of'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	const o1 = 1 - prog(f, K15.drop, 14);
	const mL = 3 * Math.min(1, Math.max(0, (f - K15.catch) / Math.max(30, D - 20 - K15.catch)));
	return (
		<SVG>
			{o1 > 0.01 ? <g opacity={o1}>
				<HeadS />
				{[0, 1, 2, 3].map(i => <MiniCard key={i} i={i} tick={-1000} />)}
				<Framed x={960} y={470} segs={eq(PVNRT)} at={-1000} size={96} anchor="middle" tick={false} />
				<Sx x={960} y={580} text="the effects multiply; fix any two and a simple law is left" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
				<Framed x={960} y={710} segs={eq('n = PV ÷ RT')} at={K15.moles} size={60} anchor="middle" />
			</g> : null}
			<g opacity={prog(f, K15.drop, 14)}>
				<V19Final at={{flask: K15.drop, syr: K15.drop + 10, cond: K15.drop + 6, eq: K15.drop, wisps: K15.catch, ask: K15.catch + 30, next: K15.reaction}} mL={mL} />
			</g>
			{void K15.so}{void K15.connect}{void K15.how}{void R_T}{void P_T}{void V_T}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[...eq('PV = nRT'), {t: ', '}, c('R = 8.314 J mol⁻¹ K⁻¹', R_T), {t: '.'}],
	[{t: 'Units: '}, c('P in kPa', P_T), {t: ', '}, c('V in L', V_T), {t: ', '}, c('n in mol', N_T), {t: ', '}, c('T in K', T_T), {t: '.'}],
	[{t: 'Fix two quantities and a simple law is left.'}],
	[{t: 'Same sample (fixed n): '}, ...eq('P_1V_1/T_1 = P_2V_2/T_2'), {t: '.'}],
	[{t: 'Real gases deviate at high P and low T.'}],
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
						<Rich x={140} y={306 + i * 74} segs={n} size={36} weight={700} />
					</Fade>
				))}
				<MemoryCard19 x={100} y={690} w={1720} h={210} size={60} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void HEAD}
		</SVG>
	);
};

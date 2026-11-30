// Y11 Chem M2 V17 scenes 11 to 16: two HSC-style attempts (whole card and its picture from the first frame, ring
// from "Pause here"), brief feedback (navy givens strip, framed answer with a green tick, one red crossed slip), the
// conclusion and handoff (memory card and Boyle card; then the upright syringe in water on a hotplate, 10 °C to
// 20 °C; it ends on V17Final, the frame chem-y11-m2-v18 opens on) and the key notes, which cross-fade back to it.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {K, SENSOR, dur, hold} from './common';
import {V17Final, finalCfg17} from './final';
import {HEAD} from './s1';
import {AID17, MemoryCard17} from './s2';
import {
	Axes, Cable, Card, Chip, Logger, Sensor, Tube, logSocket, sensorGeo, Fade, Fn, Framed, Givens, INK, NAVY_T, P_T, PV_T, PauseHoldR, Pts, QTag, RED_T, Rich, Sx, SVG, Syringe, TEAL_T, Tag, V_T, Write, prog, richW, syrGeo, useRun,
} from './parts';
import type {GraphG, Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 46}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};
const GA1 = syrGeo(1390, 560, 100);

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A sample of gas occupies 4.00 L at 120 kPa.',
			'The pressure is lowered to 80.0 kPa at constant',
			'temperature. Calculate the new volume of the gas.',
			'(2 marks)',
		]} y0={330} lh={90} />
		<Syringe g={GA1} id="sa1" />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={850} cx={1100} cy={820} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {v2: 'V two is', six: 'six point zero', lower: 'Lower pressure means', two: 'Two point six', grown: 'should have grown'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: 'V_1 = 4.00 L   |   P_1 = 120 kPa   |   P_2 = 80.0 kPa   |   constant temperature'}]} y={186} />
		<Rich x={96} y={380} segs={[{t: 'V_2 = P_1V_1 ÷ P_2', c: PV_T}]} size={50} at={K12.v2} />
		<Framed x={86} y={500} segs={[{t: 'V_2 = 120 × 4.00 ÷ 80.0 = '}, {t: '6.00 L', c: V_T}]} at={K12.six} size={50} />
		<Chip x={96} y={570} segs={[{t: 'P ↓ so V ↑'}]} at={K12.lower} size={42} color={TEAL_T} />
		<Chip x={96} y={680} segs={[{t: '2.67 L (ratio flipped)'}]} at={K12.two} size={44} color={RED_T} strike={K12.grown} />
		<Tag x={120} y={840} t="V shrank: wrong way" at={K12.grown + 8} color={RED_T} size={48} />
		<Syringe g={syrGeo(1000, 500, 150)} id="sf1" />
		{void SENSOR}
	</SVG>
);

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
const GA2 = syrGeo(1190, 600, 80);
const NZ13: [number, number] = [GA2.X(1833), GA2.Y(505)];
const PORT13: [number, number] = [NZ13[0] + 44, NZ13[1]];
const LOG13 = {x: 1470, y: 712, h: 165};
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A student measures the pressure and volume of air trapped',
			'in a sealed syringe at constant temperature. Describe the',
			'graph the student should draw to show that the data',
			"support Boyle's law, and the shape the graph should have.",
			'(2 marks)',
		]} y0={310} lh={84} />
		{/* the set-up the question describes (untagged; no graph, nothing answer-bearing) */}
		<Tube a={NZ13} b={PORT13} />
		<Cable a={sensorGeo(PORT13, 86).cable} b={logSocket(LOG13)} />
		<Syringe g={GA2} id="sa2" />
		<Sensor port={PORT13} h={86} />
		<Logger g={LOG13} text="100.0 kPa" />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={850} cx={1100} cy={820} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {plot: 'Plot pressure against', if: "If Boyle's law", because: 'because pressure is', pv: 'Pressure against volume', slip: 'classic slip'});
const GF: GraphG = {x: 180, y: 360, w: 620, h: 400, xMin: 0, xMax: 0.022, yMax: 220};
const GC: GraphG = {x: 1100, y: 420, w: 520, h: 300, xMin: 40, xMax: 110, yMax: 220};
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<Givens segs={[{t: 'pressure and volume of trapped air   |   sealed syringe   |   constant temperature'}]} y={186} />
			<Axes g={GF} xLabel="1/V" yLabel="P" xTicks={[0, 0.01, 0.02]} yTicks={[0, 100, 200]} xFmt={v => v.toFixed(2)} at={K14.plot} />
			<Pts g={GF} pts={[0.01, 0.0125, 0.0143, 0.0167, 0.02].map(x => [x, 10000 * x] as [number, number])} at={K14.if} every={5} />
			<Fn g={GF} fn={x => 10000 * x} a={0} b={0.021} at={K14.if + 20} color={NAVY_T} />
			<g opacity={prog(f, K14.because, 12)}>
				<rect x={GF.x - 90} y={GF.y - 70} width={GF.w + 140} height={GF.h + 180} rx={16} fill="none" stroke={INK} strokeWidth={5} />
			</g>
			<Framed x={880} y={360} segs={[{t: 'P against 1/V: '}, {t: 'straight line through the origin', c: NAVY_T}]} at={K14.because} size={36} />
			<Axes g={GC} xLabel="V" yLabel="P" xTicks={[50, 80, 110]} yTicks={[0, 200]} at={K14.pv} />
			<Fn g={GC} fn={x => 10200 / (x + 2)} a={45} b={108} at={K14.pv + 10} color={P_T} />
			<Tag x={GC.x + 300} y={GC.y + 80} t="P against V: a curve" at={K14.pv + 16} color={P_T} size={34} />
			<Chip x={880} y={850} segs={[{t: 'P against V: a straight line sloping down'}]} at={K14.pv + 40} size={36} color={RED_T} strike={K14.slip} />
			<Tag x={1600} y={940} t="that one curves" at={K14.slip + 6} color={RED_T} size={40} />
		</SVG>
	);
};

// ---------- 15. conclusion and handoff ----------
const K15 = K('conclusion-handoff', {so: 'So squeezing a gas', at: 'At constant temperature', what: 'But what if', stand: 'Stand the syringe', free: 'plunger free to', reads: 'It reads fifty', warm: 'Warm the water', double: 'double the Celsius', creeps: 'creeps up to', kelvin: 'require kelvin'});
const CFG15 = finalCfg17(dur('conclusion-handoff'), K15.warm + 30, 173);
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	const run = useRun(CFG15);
	if (f >= D - 20) return <SVG><V17Final run={run} /></SVG>;
	const o1 = 1 - prog(f, K15.what + 20, 16);
	return (
		<SVG>
			<g opacity={o1}>
				<MemoryCard17 x={160} y={200} w={1600} h={180} size={56} />
				<rect x={160} y={440} width={1600} height={110} rx={18} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={190} y={512} segs={[{t: "Boyle's law: ", c: NAVY_T}, {t: 'fixed n and constant T, P ∝ 1/V', w: 700}]} size={44} />
				<Rich x={190} y={660} segs={[{t: 'same particles, less space → more hits on each part of the wall'}]} size={40} weight={700} at={K15.so} />
				<Rich x={190} y={750} segs={[{t: 'P_1V_1 = P_2V_2', c: PV_T}, {t: ' at constant temperature'}]} size={44} at={K15.at} />
			</g>
			{/* the earlier result kept small at the right while the new set-up builds, then the new condition; it leaves
			    before the final frame so V17Final is unchanged */}
			<g opacity={prog(f, K15.what + 24, 14) * (1 - prog(f, D - 56, 30))}>
				<rect x={900} y={738} width={924} height={112} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={924} y={784} segs={[{t: "Boyle's law: ", c: NAVY_T}, {t: 'T fixed, so P × V stays the same', w: 700}]} size={34} />
				<Rich x={924} y={830} segs={[{t: 'Now: ', c: TEAL_T}, {t: 'P fixed, T changes. What happens to V?', w: 700}]} size={34} at={K15.free} />
			</g>
			<V17Final run={run} at={{rig: K15.what + 16, head: K15.what + 24, cond: K15.what + 20, tag: K15.stand, row1: K15.reads, warm: K15.warm + 30, row2: K15.creeps, ask: K15.double, next: K15.kelvin}} />
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c("Boyle's law:", NAVY_T), {t: ' fixed n and T, P ∝ 1/V.'}],
	[c('P_1V_1 = P_2V_2', PV_T), {t: ', with the same units on both sides.'}],
	[{t: 'Why: each hit is as hard, but more often in less space.'}],
	[{t: 'Test: plot P against 1/V for a straight line through the origin.'}],
	[{t: 'Limitation: gas hidden in the tube, so use a short tube.'}],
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
				<MemoryCard17 x={100} y={690} w={1720} h={210} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void AID17}{void HEAD}{void Sx}
		</SVG>
	);
};

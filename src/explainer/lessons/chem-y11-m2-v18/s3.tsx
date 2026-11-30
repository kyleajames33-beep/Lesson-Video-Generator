// Y11 Chem M2 V18 scenes 12 to 17: two HSC-style attempts (whole card and its picture from the first frame, ring from
// "Pause here"), brief feedback (navy givens strip, framed answer with a green tick, one red crossed slip), the
// conclusion and handoff (it ends on V18Final, the frame chem-y11-m2-v19 opens on) and the key notes, which cross-fade
// back to it.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {HOTB, K, THERMO, VESSEL, dur, hold} from './common';
import {V18Final} from './final';
import {HEAD, HeadS} from './s1';
import {
	AZ_T, BathRig, C_T, Card, Chip, Fade, Framed, Givens, INK, K_T, MemoryCard18, NAVY_T, P_T, PB, PauseHoldR, Plate, QTag, RED_T, RIG_BOX, Rich, Sx, SVG,
	Tag, V_T, Write, richW, useRun,
} from './parts';
import type {Seg} from './parts';

const QW = 1180;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 42}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};

// ---------- 12. attempt 1 ----------
const K12 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A sealed, rigid steel cylinder contains a gas',
			'at 150 kPa and 20 °C. The cylinder is left in',
			'the sun and the gas warms to 50 °C. Calculate',
			'the new pressure of the gas. (2 marks)',
		]} y0={330} lh={86} max={48} />
		<Plate p={VESSEL} x={1440} y={230} h={540} />
		<PauseHoldR h={hold('attempt-1')} at={K12.pause} x={140} y={850} cx={1100} cy={800} />
		{void K12.turn}
	</SVG>
);

// ---------- 13. feedback 1 ----------
const K13 = K('feedback-1', {fixed: 'volume is fixed', p2: 'P two is', h150: 'fifty times three', t323: 'three twenty-three', t293: 'over two ninety-three', ans: 'hundred and sixty-five', using: 'Using Celsius gives', slip: 'classic slip'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: 'rigid, sealed cylinder   |   150 kPa at 20 °C   |   warms to 50 °C'}]} y={186} />
		<Rich x={96} y={360} segs={[{t: 'rigid: V fixed  →  ', c: NAVY_T}, {t: 'P_1/T_1 = P_2/T_2', c: P_T}]} size={46} at={K13.fixed} />
		<Rich x={96} y={440} segs={[{t: 'T_1 = 20 + 273.15 = 293.15 K', c: K_T}]} size={42} at={K13.p2} />
		<Rich x={760} y={440} segs={[{t: 'T_2 = 50 + 273.15 = 323.15 K', c: K_T}]} size={42} at={K13.t323} />
		<Rich x={96} y={550} segs={[{t: 'P_2 = ', c: P_T}, {t: '150', c: P_T, at: K13.h150}, {t: ' × 323.15', at: K13.t323}, {t: ' ÷ 293.15', at: K13.t293}]} size={48} at={K13.p2} />
		<Framed x={86} y={660} segs={[{t: 'P_2 = '}, {t: '165 kPa', c: P_T}]} at={K13.ans} size={52} />
		<Chip x={96} y={740} segs={[{t: '375 kPa (°C used)'}]} at={K13.using} size={42} color={RED_T} strike={K13.slip} />
		<Tag x={560} y={790} t="Celsius: more than doubled" at={K13.slip + 8} color={RED_T} size={42} />
		<Plate p={VESSEL} x={1480} y={480} h={440} />
	</SVG>
);

// ---------- 14. attempt 2 ----------
const K14 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			"A student claims: 'Heating a gas from",
			"20 °C to 40 °C at constant pressure",
			"doubles its volume.'",
			"Evaluate the student's claim. (2 marks)",
		]} y0={330} lh={86} max={48} />
		<PB p={HOTB} cx={1540} bottom={780} h={440} />
		<Plate p={THERMO} x={1630} y={400} h={340} />
		<PauseHoldR h={hold('attempt-2')} at={K14.pause} x={140} y={850} cx={1100} cy={800} />
		{void K14.last}
	</SVG>
);

// ---------- 15. feedback 2 ----------
const K15 = K('feedback-2', {wrong: 'claim is wrong', doubling: 'Doubling the Celsius', kel: 'In kelvin', t293: 'two ninety-three to', t313: 'three thirteen', seven: 'about seven percent', saying: 'Saying the volume', slip: 'the slip'});
const CFG15: BoxConfig = {seed: 195, frames: dur('feedback-2'), w: RIG_BOX.w, h: RIG_BOX.h, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 26, volume: 1.0};
export const SceneFeedback2: React.FC = () => {
	const run = useRun(CFG15);
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<Givens segs={[{t: 'claim: heating from 20 °C to 40 °C doubles the volume   |   constant pressure'}]} y={186} />
			<Rich x={96} y={360} segs={[{t: 'The claim is incorrect.', c: RED_T}]} size={48} at={K15.wrong} />
			<Rich x={96} y={440} segs={[{t: 'the Celsius number doubles; the temperature does not', c: C_T}]} size={38} at={K15.doubling} />
			<Rich x={96} y={540} segs={[{t: '20 °C = '}, {t: '293.15 K', c: K_T}]} size={46} at={K15.t293} />
			<Rich x={520} y={540} segs={[{t: '→  40 °C = '}, {t: '313.15 K', c: K_T}]} size={46} at={K15.t313} />
			<Framed x={86} y={650} segs={[{t: '313.15 ÷ 293.15 = 1.07  →  ', c: K_T}, {t: 'V rises about 7%', c: V_T}]} at={K15.seven} size={46} />
			<Chip x={96} y={730} segs={[{t: 'the volume doubles'}]} at={K15.saying} size={42} color={RED_T} strike={K15.slip} />
			<Tag x={560} y={780} t="only 7% warmer" at={K15.slip + 8} color={RED_T} size={44} />
			<BathRig t={{x: 1560, y: 930, s: 0.62}} run={run} id="r15" therm="20 → 40 °C" />
		</SVG>
	);
};

// ---------- 16. conclusion and handoff ----------
const K16 = K('conclusion-handoff', {so: 'So gas laws', celsius: 'Celsius starts where', four: 'four gas laws', boyle: 'Boyle, Charles', charles: 'Charles, Gay-Lussac', gl: 'Gay-Lussac and', avo: 'and Avogadro', fixes: 'fixes two quantities', one: 'one equation', laws: 'simple gas laws'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const o1 = 1 - Math.min(1, Math.max(0, (f - K16.four) / 14));
	return (
		<SVG>
			{o1 > 0.01 ? <g opacity={o1}>
				<HeadS />
				<MemoryCard18 x={160} y={200} w={1600} h={170} size={56} />
				<Rich x={160} y={480} segs={[{t: 'V and P are proportional to T measured from ', c: INK}, {t: 'absolute zero', c: AZ_T}]} size={44} at={K16.so} />
				<Rich x={160} y={560} segs={[{t: 'Celsius starts where water freezes: ', c: C_T}, {t: 'its ratios mislead', c: INK}]} size={44} at={K16.celsius} />
				<BathRig t={{x: 1500, y: 930, s: 0.52}} id="r16" />
				<Sx x={160} y={660} text="0 K: least particle motion" size={40} color={AZ_T} weight={800} at={K16.so + 20} />
			</g> : null}
			{f >= K16.four ? <V18Final at={{cards: [K16.boyle, K16.charles, K16.gl, K16.avo], glow: K16.fixes, ask: K16.one, next: K16.laws, base: K16.four}} /> : null}
		</SVG>
	);
};

// ---------- 17. key notes ----------
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('T(K) = T(°C) + 273.15', K_T), {t: '.'}],
	[c('Absolute zero, 0 K:', AZ_T), {t: ' the least particle motion.'}],
	[c('Charles:', V_T), {t: ' fixed P, n: '}, c('V_1/T_1 = V_2/T_2', V_T), {t: '.'}],
	[c('Gay-Lussac:', P_T), {t: ' fixed V, n: '}, c('P_1/T_1 = P_2/T_2', P_T), {t: '.'}],
	[{t: 'Doubling '}, c('°C', C_T), {t: ' does not double V or P.'}],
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
				<MemoryCard18 x={100} y={690} w={1720} h={210} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void HEAD}
		</SVG>
	);
};

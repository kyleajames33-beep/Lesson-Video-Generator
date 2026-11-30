// Y11 Chem M2 V12 scenes 13 to 18: two HSC-style attempts (the whole card and its untagged picture from the first
// frame, the ring from "Pause here", no gauge or board during the countdown), brief feedback (navy givens strip,
// framed answers with a green tick, one red crossed slip with its red tag), the conclusion and handoff (the four steps,
// then the board clears into V12Final, the frame chem-y11-m2-v13 opens on) and the key notes with the memory card,
// which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {K, VFLASK, WGBAL, dur, hold} from './common';
import {OPT12, STD12, V12Final} from './final';
import {
	AMB_T, BalanceLCD, CONC_C, PAPER, TickMark, Card, Chip, Fade, Flask, Framed, INK, LOW_C, MASS_C, MOL_C, MemCard, PB, PauseHoldR, QTag, RED_T, Readout, Rich, SVG, Sx, Tag, VOL_C, Write,
	balMap, prog, richW, smooth, vfLevel,
} from './parts';
import type {Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 38}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};
/** A givens strip at 32 px (the long attempt 2 conditions fit one line). */
const GivensS: React.FC<{segs: Seg[]; y?: number; size?: number}> = ({segs, y = 186, size = 34}) => (
	<g>
		<rect x={96} y={y} width={1728} height={74} rx={14} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
		<Rich x={124} y={y + 50} segs={segs.map(s => ({...s, c: s.c ?? '#24407a'}))} size={size} weight={700} />
	</g>
);

// ---------- 13. attempt 1 ----------
const K13 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A student prepares 250.0 mL of a 0.0500 mol L^{−1}',
			'standard solution of potassium hydrogen phthalate',
			'(KHC_8H_4O_4, MM = 204.22 g mol^{−1}). Calculate the mass',
			'of potassium hydrogen phthalate that must be weighed.',
			'(2 marks)',
		]} y0={320} lh={84} max={40} />
		<PB p={VFLASK} cx={1610} bottom={820} h={580} />
		<PauseHoldR h={hold('attempt-1')} at={K13.pause} x={140} y={850} cx={1300} cy={780} />
		{void K13.turn}
	</SVG>
);

// ---------- 14. feedback 1 ----------
const K14 = K('feedback-1', {n: 'n equals c', zero: 'is zero point zero', times: 'Times two hundred', thats: "that's two point", leave: 'Leave the volume', kg: 'two and a half', right: "can't be right"});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<GivensS segs={[{t: 'V = 250.0 mL   |   c = 0.0500 mol L^{−1}   |   MM = 204.22 g mol^{−1}'}]} size={36} />
		<PB p={VFLASK} cx={1600} bottom={880} h={500} />
		<Tag x={1380} y={430} t="0.2500 L" at={K14.n + 20} color={VOL_C} size={44} />
		<Rich x={96} y={340} segs={[{t: 'V = 250.0 mL ÷ 1000 = '}, {t: '0.2500 L', c: VOL_C}]} size={40} at={0} />
		<Rich x={96} y={450} segs={[{t: 'n = c × V = 0.0500 × 0.2500 = '}, {t: '0.01250 mol', c: MOL_C, at: K14.zero}]} size={48} at={K14.n} />
		<Framed x={86} y={590} segs={[{t: 'm = n × MM = 0.01250 × 204.22 = '}, {t: '2.553 g', c: MASS_C}]} at={K14.thats - 6} size={48} />
		<Rich x={96} y={590} segs={[{t: 'm = n × MM = 0.01250 × 204.22'}]} size={48} at={K14.times} out={K14.thats - 6} />
		<Chip x={96} y={690} segs={[{t: '2553 g (V left in mL)'}]} at={K14.leave} size={42} color={RED_T} strike={K14.right} />
		<Tag x={120} y={850} t="2.5 kg? litres!" at={K14.right + 6} color={RED_T} size={48} />
		<Tag x={640} y={850} t="mL ÷ 1000 = L first" at={K14.kg} color={VOL_C} size={44} />
	</SVG>
);

// ---------- 15. attempt 2 ----------
const K15 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'A student prepared a standard solution from sodium',
			'carbonate that had not been dried and had absorbed water',
			'from the air. The rest of the method was correct, and the',
			'concentration was calculated from the mass weighed.',
			'Explain whether the true concentration of the solution',
			'is higher or lower than the calculated value. (2 marks)',
		]} y0={300} lh={74} max={38} />
		<PB p={WGBAL} cx={1640} bottom={680} h={340} />
		<PauseHoldR h={hold('attempt-2')} at={K15.pause} x={140} y={850} cx={1600} cy={790} />
		{void K15.last}
	</SVG>
);

// ---------- 16. feedback 2 ----------
const K16 = K('feedback-2', {lower: 'Lower', part: 'Part of the', less: "there's less sodium", fewer: ['fewer moles', 1], same: 'Same volume', saying: 'Saying higher', confuses: 'confuses the mass', flask: 'in the flask'});
const WG16 = balMap(WGBAL, 1500, 900, 560);
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const split = smooth(prog(f, K16.part, 24));
	const bx = 96, bw = 760, wf = 0.16;
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<GivensS segs={[{t: 'sodium carbonate not dried: it had absorbed water   |   c calculated from the mass weighed'}]} size={32} />
			<BalanceLCD p={WGBAL} m={WG16} text="2.657 g" />
			<Framed x={86} y={370} segs={[{t: 'true c is '}, {t: 'lower', c: LOW_C}, {t: ' than calculated'}]} at={K16.lower} size={48} />
			<Readout x={96} y={450} w={300} text="2.657 g" color={MASS_C} at={K16.part - 10} size={52} />
			<g opacity={prog(f, K16.part, 12)}>
				<rect x={bx} y={590} width={bw * (1 - wf * split)} height={96} rx={10} fill="#fbefd9" stroke={AMB_T} strokeWidth={4} />
				<Sx x={bx + 24} y={652} text="Na₂CO₃" size={40} color={AMB_T} weight={800} at={-1000} />
				<g opacity={split}>
					<rect x={bx + bw * (1 - wf) + 12} y={590} width={bw * wf} height={96} rx={10} fill="#dceefb" stroke="#2d6f9c" strokeWidth={4} />
					<Sx x={bx + bw * (1 - wf) + 18} y={652} text="water" size={34} color="#2d6f9c" weight={800} at={-1000} />
				</g>
			</g>
			<Rich x={96} y={770} segs={[{t: 'fewer moles: n lower → c lower', c: LOW_C}]} size={44} at={K16.fewer} />
			<Sx x={900} y={770} text="(same volume)" size={36} color={VOL_C} weight={800} at={K16.same} />
			<Chip x={96} y={830} segs={[{t: 'higher: the mass was bigger'}]} at={K16.saying} size={40} color={RED_T} strike={K16.confuses} />
			<Tag x={720} y={880} t="mass ≠ moles" at={K16.confuses + 6} color={RED_T} size={48} />
			{void K16.less}{void K16.flask}{void CONC_C}
		</SVG>
	);
};

// ---------- 17. conclusion and handoff ----------
const K17 = K('conclusion-handoff', {so: 'So an accurate', pure: 'a pure, stable', actual: 'the actual mass', every: 'every grain transferred', mark: 'made up exactly', ten: 'ten times weaker', quarter: 'a quarter of', take: 'take some of', dilute: 'When you dilute', what: 'what happens to'});
const STEPS: string[] = ['pure, stable solid', 'actual mass recorded', 'every grain in', 'exactly to the mark'];
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V12Final /></SVG>;
	const lits = [K17.pure, K17.actual, K17.every, K17.mark];
	const o1 = 1 - prog(f, K17.ten, 16);
	const cols = [MASS_C, MASS_C, MOL_C, VOL_C];
	return (
		<SVG>
			<g opacity={o1}>
				<Sx x={640} y={250} text="An accurate standard needs:" size={44} color={INK} weight={800} at={-1000} />
				{STEPS.map((t, i) => {
					const lit = prog(f, lits[i], 12);
					return (
						<g key={i}>
							<rect x={640} y={290 + i * 104} width={760} height={84} rx={16} fill={lit > 0.5 ? '#fff4dc' : PAPER} stroke={cols[i]} strokeWidth={4 + 2 * lit} />
							<Sx x={668} y={346 + i * 104} text={(i + 1) + '. ' + t} size={44} color={cols[i]} weight={800} at={-1000} />
							<TickMark x={1440} y={330 + i * 104} at={lits[i] + 6} s={1.1} />
						</g>
					);
				})}
				<MemCard x={640} y={730} w={1180} h={140} size={50} />
			</g>
			<V12Final head at={{std: -1000, label: K17.so, gauge: K17.ten, pip: K17.take, empty: K17.ten + 12, need: K17.ten + 24, weigh: K17.quarter, take: K17.take + 12, next: K17.what}} />
			{void K17.dilute}{void OPT12}{void Flask}{void STD12}{void vfLevel}
		</SVG>
	);
};

// ---------- 18. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('Standard solution', CONC_C), {t: ': c accurately known, so n and V must both be accurate.'}],
	[c('Primary standard', MOL_C), {t: ': pure, stable in air, high MM, fully soluble. NaOH fails.'}],
	[{t: 'Weigh into a beaker; record the '}, c('actual mass', MASS_C), {t: '; dissolve in distilled water.'}],
	[{t: 'Rinse all into the flask; cool; fill to the '}, c('mark', VOL_C), {t: ' at eye level; invert.'}],
	[c('Solute lost or over the mark → c lower', LOW_C), {t: '; short → higher; wet flask: no effect.'}],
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
				<Sx x={130} y={700} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}><MemCard x={100} y={720} w={1720} h={170} size={60} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

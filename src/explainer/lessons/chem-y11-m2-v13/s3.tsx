// Y11 Chem M2 V13 scenes 10 to 15: two HSC-style attempts (the whole card and its untagged pictures from the first
// frame, the ring from "Pause here", no checks or gauge during the countdown), brief feedback (navy givens strip, the
// framed answer with a green tick, one red crossed slip with its red tag), the conclusion and handoff (the ten dots
// replay small beside the memory card and c1V1 = c2V2, then the board clears into V13Final, the frame chem-y11-m2-v14
// opens on) and the key notes with the memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {BK_CLEAR, BOTTLE, K, VFLASK, dur, hold} from './common';
import {V13Final} from './final';
import {
	CONC_C, Card, Chip, DOT10, Dot, Fade, Flask, Framed, INK, LOW_C, MOL_C, MemCard13, PAPER, PB, PauseHoldR, Pip, QTag, RED_T, Rich, SVG, Sx, Tag, VOL_C, Write, lerp,
	pipBulb, prog, richW, smooth, vfLevel, vfm,
} from './parts';
import type {Seg} from './parts';
import {flaskDot} from './s1';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 38}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
	return <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={size} weight={700} />)}</>;
};
const GivensS: React.FC<{segs: Seg[]; size?: number}> = ({segs, size = 34}) => (
	<g>
		<rect x={96} y={186} width={1728} height={74} rx={14} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
		<Rich x={124} y={236} segs={segs.map(s => ({...s, c: s.c ?? '#24407a'}))} size={size} weight={700} />
	</g>
);

// ---------- 10. attempt 1 ----------
const K10 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'20.0 mL of 0.500 mol L^{−1} sodium chloride solution is',
			'diluted by adding 80.0 mL of distilled water. Assume the',
			'volumes add. Calculate the concentration of the diluted',
			'solution. (2 marks)',
		]} y0={330} lh={84} max={40} />
		<PB p={BK_CLEAR} cx={1600} bottom={700} h={420} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={850} cx={1300} cy={780} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {taking: 'Taking the volumes', final: 'the final volume', hundred: 'one hundred point', c2: 'c two equals', which: 'which is zero', using: 'Using eighty', classic: 'the classic slip'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<GivensS segs={[{t: '20.0 mL of 0.500 mol L^{−1} NaCl   |   80.0 mL of water added   |   volumes add'}]} />
		<PB p={BK_CLEAR} cx={1600} bottom={880} h={460} />
		<Rich x={96} y={400} segs={[{t: 'V_2 ≈ 20.0 + 80.0 = '}, {t: '100.0 mL', c: VOL_C, at: K11.hundred}]} size={48} at={K11.final} />
		<Sx x={96} y={456} text="(volumes assumed to add)" size={32} color={INK} weight={700} at={K11.final + 10} />
		<Rich x={96} y={590} segs={[{t: 'c_2 = 0.500 × 20.0 ÷ 100.0'}]} size={48} at={K11.c2} out={K11.which} />
		<Framed x={86} y={590} segs={[{t: 'c_2 = 0.500 × 20.0 ÷ 100.0 = '}, {t: '0.100 mol L^{−1}', c: CONC_C}]} at={K11.which} size={48} />
		<Chip x={96} y={700} segs={[{t: '0.125 mol L^{−1} (V_2 = 80.0 mL)'}]} at={K11.using} size={42} color={RED_T} strike={K11.classic} />
		<Tag x={120} y={860} t="V₂ is the total" at={K11.classic + 6} color={RED_T} size={48} />
		{void K11.taking}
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
			'Calculate the volume of a 2.00 mol L^{−1} stock solution',
			'needed to prepare 500.0 mL of a 0.150 mol L^{−1}',
			'solution by dilution. (2 marks)',
		]} y0={330} lh={84} max={40} />
		<PB p={BOTTLE} cx={1480} bottom={680} h={380} />
		<PB p={VFLASK} cx={1690} bottom={680} h={480} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={850} cx={1300} cy={780} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {v1: 'V one equals', zero: 'Zero point one', is: 'is thirty-seven', flip: 'Flip the concentrations', far: 'far more than', right: "can't be right"});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
		<GivensS segs={[{t: 'c_1 = 2.00 mol L^{−1}   |   c_2 = 0.150 mol L^{−1}   |   V_2 = 500.0 mL'}]} size={36} />
		<PB p={BOTTLE} cx={1480} bottom={880} h={320} />
		<PB p={VFLASK} cx={1680} bottom={880} h={500} />
		<Rich x={96} y={400} segs={[{t: 'V_1', c: VOL_C}, {t: ' = '}, {t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}, {t: ' ÷ '}, {t: 'c_1', c: CONC_C}]} size={56} at={K13.v1} />
		<Rich x={96} y={540} segs={[{t: 'V_1 = 0.150 × 500.0 ÷ 2.00'}]} size={48} at={K13.zero} out={K13.is} />
		<Framed x={86} y={540} segs={[{t: 'V_1 = 0.150 × 500.0 ÷ 2.00 = '}, {t: '37.5 mL', c: VOL_C}]} at={K13.is} size={48} />
		<Sx x={96} y={620} text="then made up to 500.0 mL" size={36} color={VOL_C} weight={800} at={K13.is + 20} />
		<Chip x={96} y={690} segs={[{t: '6670 mL (c_1 and c_2 flipped)'}]} at={K13.flip} size={42} color={RED_T} strike={K13.right} />
		<Tag x={120} y={850} t="more than V₂!" at={K13.right + 6} color={RED_T} size={48} />
		{void K13.far}
	</SVG>
);

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {so: 'So dilution moves', moles: 'The moles in', c1: 'so c one', now: 'Now our standard', tech: 'The technician has', hcl: 'hydrochloric acid for', but: 'but its exact', sodium: 'Sodium carbonate reacts', ifm: 'If a measured', conc: "acid's concentration"});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V13Final /></SVG>;
	const o1 = 1 - prog(f, K14.hcl, 16);
	const fm = vfm(640, 780, 420);
	const bulb = pipBulb(260, 780, 400);
	const cyc = ((f % 120) + 120) % 120;
	const t = smooth(Math.min(1, cyc / 60));
	return (
		<SVG>
			<g opacity={o1}>
				<Pip tx={260} ty={780} len={400} fill={0.68} dots={0} />
				<Flask m={fm} lv={vfLevel(1)} stopper="off" />
				{DOT10.map((_, i) => { const [x, y] = flaskDot(fm, i, 1); return <Dot key={i} x={lerp(bulb[0], x, t)} y={lerp(bulb[1], y, t)} r={9} />; })}
				<Sx x={96} y={850} text="drawn dots: 10 before, 10 after" size={36} color={MOL_C} weight={800} at={-1000} />
				<MemCard13 x={760} y={380} w={1060} h={140} size={56} />
				<rect x={960} y={560} width={760} height={150} rx={20} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Rich x={1340} y={666} segs={[{t: 'c_1', c: CONC_C}, {t: 'V_1', c: VOL_C}, {t: ' = '}, {t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}]} size={80} anchor="middle" />
				<Rich x={960} y={800} segs={[{t: 'n before = n after', c: MOL_C}]} size={48} at={K14.moles} />
				<Tag x={960} y={890} t="now the standard has a job to do" at={K14.now} color={INK} size={44} />
			</g>
			<V13Final at={{std: K14.hcl, label: K14.hcl + 6, pip: K14.hcl + 10, hcl: K14.hcl + 16, hclLabel: K14.but, exact: K14.but + 14, eq: K14.sodium, next: K14.conc}} />
			{void K14.so}{void K14.tech}{void K14.ifm}{void Fade}{void LOW_C}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('Dilution', CONC_C), {t: ' lowers c; the moles of solute transferred stay the same.'}],
	[c('Stock c_1', CONC_C), {t: '; aliquot '}, c('V_1', VOL_C), {t: ' (measured portion); final volume '}, c('V_2', VOL_C), {t: ' (total at the mark).'}],
	[c('n before = n after', MOL_C), {t: ', so c_1V_1 = c_2V_2 (V_1, V_2 in the same units).'}],
	[{t: 'Checks: c_2 < c_1. "Water added": V_2 ≈ V_1 + water (dilute).'}],
	[{t: 'Rinse the pipette with stock; wet flask is fine; leave the last drop. Acid into water.'}],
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
				<Fade at={6}><MemCard13 x={100} y={720} w={1720} h={170} size={60} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

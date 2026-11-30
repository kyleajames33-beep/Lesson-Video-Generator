// Y11 Chem M2 V14 scenes 10 to 15: two HSC-style attempts (the whole card and its untagged picture from the first
// frame, the ring from "Pause here", no bridge strip or cards during the countdown), brief feedback (navy givens strip,
// the framed answer with a green tick, one red crossed slip with its red tag), the conclusion and handoff (the bridge
// strip over the endpoint flask, then the board clears into V14Final, the frame chem-y11-m2-v15 opens on) and the key
// notes with the memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {K, WASH, dur, hold} from './common';
import {V14Final} from './final';
import {
	AMB_T, Bridge, Burette, Card, Chip, CONC_C, Fade, FlaskSt, Framed, INK, LOW_C, MOL_C, MemCard14, PB, PauseHoldR, QTag, RED_T, Rich, SVG, Sx, Tag, VOL_C, Write, prog, richW,
} from './parts';
import type {Seg} from './parts';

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
			'A 20.00 mL aliquot of standardised 0.1500 mol L^{−1} sodium',
			'hydroxide solution was titrated with sulfuric acid. The average',
			'of the concordant titres was 18.75 mL.',
			'H_2SO_4(aq) + 2NaOH(aq) → Na_2SO_4(aq) + 2H_2O(l)',
			'Calculate the concentration of the sulfuric acid. (3 marks)',
		]} y0={310} lh={80} max={38} />
		<Burette tx={1690} ty={700} bh={460} reading={0.5} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={850} cx={1300} cy={780} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {known: 'Known to moles', is: 'is three point', ratio: 'The ratio is', halve: 'so halve it', divide: 'Divide by the', zero: 'zero point zero eight', one: 'One to one', double: 'double the right'});
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const lit = f < K11.ratio ? 2 : f < K11.divide ? 3 : 4;
	return (
		<SVG>
			<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
			<GivensS segs={[{t: '20.00 mL of 0.1500 mol L^{−1} NaOH   |   titre 18.75 mL   |   H_2SO_4 + 2NaOH → Na_2SO_4 + 2H_2O'}]} size={32} />
			<Bridge x={96} y={290} w={1340} size={32} lit={lit} />
			<Rich x={96} y={470} segs={[{t: 'n(NaOH) = 0.1500 × 0.02000 = '}, {t: '3.000 × 10^{−3} mol', c: MOL_C, at: K11.is}]} size={44} at={K11.known} />
			<Rich x={96} y={570} segs={[{t: 'H_2SO_4 : NaOH = 1 : 2 → n(H_2SO_4) = 3.000 × 10^{−3} ÷ 2 = '}, {t: '1.500 × 10^{−3} mol', c: MOL_C, at: K11.halve + 20}]} size={40} at={K11.ratio} />
			<Rich x={96} y={690} segs={[{t: 'c(H_2SO_4) = 1.500 × 10^{−3} ÷ 0.01875'}]} size={44} at={K11.divide} out={K11.zero} />
			<Framed x={86} y={690} segs={[{t: 'c(H_2SO_4) = 1.500 × 10^{−3} ÷ 0.01875 = '}, {t: '0.08000 mol L^{−1}', c: CONC_C}]} at={K11.zero} size={44} />
			<Chip x={96} y={780} segs={[{t: '0.1600 mol L^{−1} (1 : 1 used)'}]} at={K11.one} size={40} color={RED_T} strike={K11.double} />
			<Tag x={760} y={830} t="ratio is 1 : 2 here too" at={K11.double + 6} color={RED_T} size={44} />
			<Burette tx={1690} ty={760} bh={440} reading={19.25} />
		</SVG>
	);
};

// ---------- 12. attempt 2 ----------
const K12 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={720} />
		<Q lines={[
			'In the titration of a standard sodium carbonate solution with',
			'hydrochloric acid, a student rinsed the burette only with',
			'distilled water before filling it with the acid. Explain the',
			'effect of this on the calculated concentration of the',
			'hydrochloric acid. (2 marks)',
		]} y0={310} lh={80} max={38} />
		<PB p={WASH} cx={1620} bottom={700} h={420} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={850} cx={1300} cy={780} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {low: 'Too low', water: 'Water left in', bigger: 'The titre is', smaller: 'gives a smaller', why: "That's why the", saying: 'Saying no effect', mixes: 'mixes up the'});
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const grow = prog(f, K13.bigger, 20);
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<GivensS segs={[{t: 'burette rinsed with distilled water only   |   standard sodium carbonate in the flask'}]} size={34} />
			<Framed x={86} y={380} segs={[{t: 'calculated c(HCl) is '}, {t: 'too low', c: LOW_C}]} at={K13.low} size={48} />
			<Sx x={96} y={480} text="titre" size={34} color={VOL_C} weight={800} at={-1000} />
			<g opacity={1}>
				<rect x={96} y={500} width={560} height={50} rx={8} fill="#cfe0f6" stroke={VOL_C} strokeWidth={3} />
				<Sx x={108} y={538} text="rinsed with acid" size={32} color={VOL_C} weight={800} at={-1000} />
				<rect x={96} y={570} width={560 + 140 * grow} height={50} rx={8} fill="#f7dcd8" stroke={LOW_C} strokeWidth={3} />
				<Sx x={108} y={608} text="water left inside: bigger" size={32} color={LOW_C} weight={800} at={-1000} />
			</g>
			<Rich x={96} y={700} segs={[{t: 'acid diluted → titre ↑ → c(HCl) ↓', c: LOW_C}]} size={44} at={K13.water} />
			<Chip x={96} y={740} segs={[{t: 'rinse the burette with the solution it will hold'}]} at={K13.why} size={34} color={MOL_C} />
			<Chip x={96} y={830} segs={[{t: 'no effect: water is added anyway'}]} at={K13.saying} size={38} color={RED_T} strike={K13.mixes} />
			<Tag x={820} y={880} t="true for the conical flask only" at={K13.mixes + 6} color={RED_T} size={40} />
			<Burette tx={1560} ty={700} bh={440} reading={0.5} bench={926} />
			<FlaskSt cx={1560} bottom={926} h={210} s={{yellow: 1}} />
		</SVG>
	);
};

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {so: 'So a titration', ratio: 'the mole ratio', but: 'But some ions', add: 'Add silver nitrate', chloride: 'the chloride ions', white: 'white solid', weigh: 'dry and weigh', how: 'How does precipitate'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V14Final /></SVG>;
	const o1 = 1 - prog(f, K14.add, 16);
	return (
		<SVG>
			<g opacity={o1}>
				<Bridge x={96} y={300} w={1728} size={48} lit={Math.min(4, 1 + Math.floor(Math.max(0, f - K14.so) / 30))} sub={[null, 'n = cV', '× ratio', 'c = n ÷ V']} />
				<FlaskSt cx={330} bottom={900} h={300} s={{orange: 1}} />
				<MemCard14 x={600} y={620} w={1220} h={150} size={56} atA={-1000} />
				<Tag x={600} y={860} t="the ratio links the two" at={K14.ratio} color={AMB_T} size={44} />
			</g>
			<V14Final at={{bridge: K14.add, bottle: K14.add + 6, beaker: K14.add + 14, drops: K14.chloride, strip: K14.white, bal: K14.weigh, next: K14.how}} />
			{void K14.but}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('Titration', INK), {t: ': volume of one solution that reacts with a known amount of another.'}],
	[{t: 'Aliquot in the flask, other solution in the burette. '}, c('Titre = final − initial.', VOL_C)],
	[c('Endpoint', AMB_T), {t: ': first lasting colour change. Average titres within 0.10 mL.'}],
	[c('Known to moles (n = cV), ratio, unknown', MOL_C), {t: ' (c = n ÷ V, its own volume).'}],
	[{t: 'Rinse burette and pipette with their own solutions; wet flask is fine.'}],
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
				<Fade at={6}><MemCard14 x={100} y={720} w={1720} h={170} size={60} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

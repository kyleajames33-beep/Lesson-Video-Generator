// Y11 Chem M2 V16 scenes 10 to 15: two HSC-style attempts (whole card and its picture from the first frame, ring
// from "Pause here"), brief feedback (navy givens strip, framed answers with a green tick, one red crossed slip), the
// conclusion and handoff (memory card and molar volumes; then the sealed syringe pushed from 100 mL to 50 mL; it ends
// on V16Final, the frame chem-y11-m2-v17 opens on) and the key notes, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {BUNSEN, JAR2, K, dur, hold} from './common';
import {V16Final, finalCfg} from './final';
import {HEAD} from './s1';
import {AID16, MemoryCard16} from './s2';
import {
	AMB_T, Block, Card, Chip, CondStrip, Fade, Framed, GREY_T, Givens, INK, PB, PauseHoldR, QTag, RED_T, Rich, SLATE_T2, Sx, SVG, TEAL_T, Tag, TickMark, Write, prog, richW, useRun,
} from './parts';
import type {Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 46}) => {
	const size = Math.min(max, ...lines.map(t => Math.floor(QW / (richW([{t}], max, false, 700) / max))));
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
			'Calculate the volume occupied by 0.640 g of',
			'oxygen gas, O_2, at 0 °C and 100 kPa.',
			'(O = 16.00; molar volume of an ideal gas at 100 kPa:',
			'22.71 L mol^{−1} at 0 °C, 24.79 L mol^{−1} at 25 °C)',
			'(2 marks)',
		]} y0={320} lh={84} />
		<PB p={JAR2} cx={1660} bottom={760} h={400} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={850} cx={1100} cy={820} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {mm: 'The molar mass', so: "so that's zero", at: 'At zero degrees', vol: 'so the volume is', using: 'Using twenty-four', wrong: 'wrong temperature'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<CondStrip text="0 °C, 100 kPa" at={K11.at} />
		<Givens segs={[{t: '0.640 g O_2   |   0 °C, 100 kPa   |   V_m: 22.71 L mol^{−1} (0 °C), 24.79 L mol^{−1} (25 °C)'}]} y={186} />
		<Rich x={96} y={380} segs={[{t: 'n(O_2) = 0.640 ÷ 32.00 = '}]} size={50} at={K11.mm} />
		<Rich x={96 + richW([{t: 'n(O_2) = 0.640 ÷ 32.00 = '}], 50)} y={380} segs={[{t: '0.02000 mol', c: TEAL_T}]} size={50} at={K11.so} />
		{/* which molar volume: both data-sheet values from the first frame; the 0 °C one is ticked when it is chosen */}
		<g>
			<rect x={1040} y={300} width={420} height={190} rx={18} fill="#eef3fa" stroke={SLATE_T2} strokeWidth={3} />
			<Rich x={1064} y={370} segs={[{t: '0 °C: '}, {t: '22.71', c: SLATE_T2}]} size={44} />
			<Rich x={1064} y={450} segs={[{t: '25 °C: 24.79', c: GREY_T}]} size={40} weight={700} />
			<TickMark x={1410} y={356} at={K11.at + 8} />
		</g>
		<Framed x={86} y={560} segs={[{t: 'V = n × V_m = 0.02000 × 22.71 = '}, {t: '0.454 L', c: SLATE_T2}]} at={K11.vol} size={50} />
		<Chip x={96} y={660} segs={[{t: '0.496 L (24.79 at 0 °C)'}]} at={K11.using} size={44} color={RED_T} strike={K11.wrong} />
		<Tag x={120} y={820} t="wrong Vm for 0 °C" at={K11.wrong + 8} color={RED_T} size={48} />
		<PB p={JAR2} cx={1650} bottom={930} h={600} />
		{/* the current case on the jar: 0.640 g of O2 at 0 °C; its volume is found, then written in */}
		<Rich x={1650} y={300} segs={[{t: '0.640 g O_2', c: INK}]} size={44} anchor="middle" />
		<Fade at={-1000} out={K11.vol}><Rich x={1650} y={660} segs={[{t: 'V = ?', c: SLATE_T2}]} size={56} anchor="middle" /></Fade>
		<Fade at={K11.vol}><Rich x={1650} y={660} segs={[{t: '0.454 L', c: SLATE_T2}]} size={56} anchor="middle" /></Fade>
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
			'Methane burns completely in oxygen:',
			'CH_4(g) + 2O_2(g) → CO_2(g) + 2H_2O(l)',
			'At 25 °C and 100 kPa, 40 mL of methane is burnt.',
			'Calculate the volume of oxygen that reacts and the volume',
			'of carbon dioxide formed, both measured at 25 °C and',
			'100 kPa.   (2 marks)',
		]} y0={300} lh={78} />
		<PB p={BUNSEN} cx={1660} bottom={760} h={400} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={850} cx={1100} cy={820} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {all: 'are all gases', follow: 'their volumes follow', eighty: 'Eighty millilitres of', forty: 'and forty millilitres', water: 'The water is', counting: 'Counting a liquid', slip: 'classic slip'});
export const SceneFeedback2: React.FC = () => {
	const BW = 190, BH = 110, by = 470;
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<Givens segs={[{t: '40 mL CH_4   |   CH_4(g) + 2O_2(g) → CO_2(g) + 2H_2O(l)   |   all at 25 °C, 100 kPa'}]} y={186} />
			<Rich x={96} y={360} segs={[{t: 'CH_4 : O_2 : CO_2 = 1 : 2 : 1', c: TEAL_T}, {t: '   (all gases, same T and P)'}]} size={44} at={K13.follow} />
			<Block x={96} y={by} w={BW} h={BH} fill="#e4e1da" label="40 mL CH₄" size={30} />
			<Sx x={318} y={by + 72} text="+" size={60} color={INK} anchor="middle" weight={800} at={-1000} />
			<Fade at={K13.eighty}>
				<Block x={350} y={by} w={BW} h={BH} fill="#f6c9c4" label="40 mL O₂" size={30} />
				<Block x={556} y={by} w={BW} h={BH} fill="#f6c9c4" label="40 mL O₂" size={30} />
			</Fade>
			<Sx x={790} y={by + 72} text="→" size={60} color={INK} anchor="middle" weight={800} at={-1000} />
			<Fade at={K13.forty}><Block x={830} y={by} w={BW} h={BH} fill="#d9d5cf" label="40 mL CO₂" size={30} /></Fade>
			<Sx x={1060} y={by + 72} text="+" size={60} color={INK} anchor="middle" weight={800} at={-1000} />
			<Chip x={1100} y={by + 26} segs={[{t: '2H_2O(l)', c: GREY_T}]} at={-1000} size={40} color={GREY_T} />
			<Tag x={1100} y={by + 150} t="liquid: no gas volume" at={K13.water} color={GREY_T} size={40} />
			<Framed x={96} y={720} segs={[{t: 'O_2 reacting: '}, {t: '80 mL', c: SLATE_T2}]} at={K13.eighty} size={46} />
			<Framed x={760} y={720} segs={[{t: 'CO_2 formed: '}, {t: '40 mL', c: SLATE_T2}]} at={K13.forty} size={46} />
			<Chip x={96} y={790} segs={[{t: '80 mL of water vapour'}]} at={K13.counting} size={40} color={RED_T} strike={K13.slip} />
			<Tag x={640} y={840} t="liquid water" at={K13.slip + 6} color={RED_T} size={48} />
			<PB p={BUNSEN} cx={1660} bottom={930} h={380} />
			{void K13.all}{void TickMark}
		</SVG>
	);
};

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {so: 'So equal volumes', because: 'because size hardly', one: 'at one temperature', why: "That's why one", but: 'But what if', seal: 'Seal some gas', keep: 'keep the temperature', push: 'push the plunger', how: 'How does changing', temp: 'constant temperature'});
const CFG14 = finalCfg(dur('conclusion-handoff'), K14.push + 6, 107);
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	const run = useRun(CFG14);
	if (f >= D - 20) return <SVG><V16Final run={run} f0={0} /></SVG>;
	const o1 = 1 - prog(f, K14.but + 20, 16);
	return (
		<SVG>
			<g opacity={o1}>
				<MemoryCard16 x={160} y={200} w={1600} h={170} size={52} />
				<Rich x={160} y={470} segs={[{t: 'size hardly matters', c: INK}]} size={44} at={K14.because} />
				<Rich x={160} y={540} segs={[{t: 'same T: every particle pushes equally', c: INK}]} size={44} at={K14.one} />
				<rect x={160} y={600} width={760} height={180} rx={18} fill="#eef3fa" stroke={SLATE_T2} strokeWidth={3} />
				<Rich x={190} y={670} segs={[{t: '0 °C, 100 kPa: '}, {t: '22.71 L mol^{−1}', c: SLATE_T2}]} size={42} />
				<Rich x={190} y={740} segs={[{t: '25 °C, 100 kPa: '}, {t: '24.79 L mol^{−1}', c: SLATE_T2}]} size={42} />
				<Tag x={980} y={700} t="T and P stated" at={K14.why} color={INK} size={44} />
			</g>
			<V16Final run={run} f0={0} at={{syr: K14.seal, cond: K14.keep, push: K14.push + 6, strip: K14.push + 40, ask: K14.how, next: K14.temp}} />
			{void K14.so}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c("Avogadro's law:", TEAL_T), {t: ' same T and P, equal gas volumes hold equal numbers of particles. V ∝ n.'}],
	[{t: 'Why: particles fill under 1% of the space; lighter ones move faster, so each pushes equally.'}],
	[c('V_m at 100 kPa: 22.71 L mol^{−1} (0 °C), 24.79 L mol^{−1} (25 °C).', SLATE_T2), {t: ' n = V ÷ V_m (L).'}],
	[{t: 'Gases only, same T and P: volume ratio = mole ratio.'}],
	[c('Equal particles, not equal atoms.', AMB_T)],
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
				<MemoryCard16 x={100} y={690} w={1720} h={210} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void AID16}{void HEAD}
		</SVG>
	);
};

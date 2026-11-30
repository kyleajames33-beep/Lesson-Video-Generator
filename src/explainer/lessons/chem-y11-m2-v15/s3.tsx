// Y11 Chem M2 V15 scenes 10 to 15: two HSC-style attempts (the whole card and its picture from the first frame, ring
// from "Pause here", no bridge strip during the countdown), brief feedback (navy givens strip, framed answers with a
// green tick, one red crossed slip), the conclusion and handoff (the bridge strip and the AgCl link shrink into the
// method chips; three gas jars; it ends on V15Final, the frame chem-y11-m2-v16 opens on) and the key notes with the
// memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {AGCL_TUBE, FUNNEL, K, SETTLED, dur, hold} from './common';
import {V15Final} from './final';
import {HEAD} from './s1';
import {AID15, MemoryCard15, WashLens} from './s2';
import {
	AMB_T, BridgeStrip, Card, Chip, CONC_T, Fade, Framed, GREY_T, Givens, HIGH_T, INK, PB, PauseHoldR, QTag, RED_T, Rich, Sx, SVG, TEAL_T, Tag, Write, prog, richW,
} from './parts';
import type {Seg} from './parts';

const QW = 1240;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 40}) => {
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
			'Excess silver nitrate solution was added to a 25.00 mL',
			'sample of magnesium chloride solution. The precipitate',
			'of silver chloride was filtered, washed and dried to',
			'constant mass: 0.7168 g. Calculate the concentration of',
			'the magnesium chloride solution in mol L^{−1}.',
			'(Ag = 107.9, Cl = 35.45)   (3 marks)',
		]} y0={310} lh={82} max={46} />
		<PB p={AGCL_TUBE} cx={1640} bottom={790} h={420} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={850} cx={1100} cy={820} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {zero: 'Zero point seven', same: 'so the same moles', but: 'But each magnesium', halve: 'so halve it', div: 'Divided by zero', thats: "that's zero point one", skip: 'Skip the ratio', double: 'double', five: 'five point zero zero zero'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '25.00 mL of MgCl_2 solution   |   AgCl 0.7168 g   |   Ag = 107.9, Cl = 35.45'}]} y={186} />
		<BridgeStrip x={96} y={284} w={1728} h={54} size={32} lit={[K11.zero, K11.zero, K11.but, K11.thats]} />
		<Rich x={96} y={420} segs={[{t: 'n(AgCl) = 0.7168 ÷ 143.35 = '}, {t: '5.000 × 10^{−3} mol', c: TEAL_T, at: K11.five}, {t: ' = n(Cl^{−})', at: K11.same}]} size={42} at={K11.zero} />
		<Chip x={1330} y={460} segs={[{t: 'MgCl_2 → Mg^{2+} + 2Cl^{−}'}]} at={K11.but} size={34} color={INK} />
		<Rich x={96} y={530} segs={[{t: 'MgCl_2 : Cl^{−} = 1 : 2 → n(MgCl_2) = '}, {t: '2.500 × 10^{−3} mol', c: TEAL_T}]} size={42} at={K11.halve} />
		<Framed x={86} y={650} segs={[{t: 'c = 2.500 × 10^{−3} ÷ 0.02500 = '}, {t: '0.1000 mol L^{−1}', c: CONC_T}]} at={K11.thats} size={44} />
		<Chip x={96} y={720} segs={[{t: '0.2000 mol L^{−1} (ratio skipped)'}]} at={K11.skip} size={40} color={RED_T} strike={K11.double} />
		<Tag x={120} y={860} t="2 Cl⁻ per MgCl₂" at={K11.double + 8} color={RED_T} size={46} />
		<PB p={AGCL_TUBE} cx={1660} bottom={930} h={300} />
		{void K11.div}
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
			'In a gravimetric analysis of chloride using excess silver',
			'nitrate, a student filtered the precipitate but did not',
			'wash it before drying it to constant mass and weighing it.',
			'Explain the effect on the calculated chloride',
			'concentration.   (2 marks)',
		]} y0={320} lh={86} max={46} />
		<PB p={FUNNEL} cx={1640} bottom={800} h={440} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={850} cx={1100} cy={820} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {too: 'Too high', without: 'Without washing', dries: 'When it dries', stay: 'stay behind', more: 'More mass means', no: 'No effect', which: 'is which'});
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const grow = prog(f, K13.stay, 30);
	const bx = 900, by = 860, aH = 300, eH = 80 * grow;
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<Givens segs={[{t: 'precipitate filtered but not washed   |   then dried to constant mass and weighed'}]} y={186} />
			<Framed x={96} y={360} segs={[{t: 'calculated c(Cl^{−}): '}, {t: 'too high ↑', c: HIGH_T}]} at={K13.too} size={48} />
			<WashLens cx={470} cy={640} r={200} dryAt={K13.dries} id="wl13" />
			<Tag x={96} y={890} t="dissolved salts left in the solid" at={K13.without} color={GREY_T} size={36} />
			{/* the mass on the balance: AgCl plus the dried-on salts */}
			<Fade at={K13.dries}>
				<rect x={bx} y={by - aH} width={90} height={aH} fill="#f4f1ea" stroke={INK} strokeWidth={3} />
				<rect x={bx} y={by - aH - eH} width={90} height={eH} fill="#e9e4da" stroke={HIGH_T} strokeWidth={3} />
				<Sx x={bx + 110} y={by - aH / 2} text="AgCl" size={34} color={INK} weight={800} at={-1000} />
				<Sx x={bx + 110} y={by - aH - eH / 2 + 12} text="+ salts" size={34} color={HIGH_T} weight={800} at={K13.stay} />
				<Sx x={bx - 10} y={by + 40} text="mass weighed" size={30} color={INK} weight={700} at={-1000} />
			</Fade>
			<Rich x={1160} y={470} segs={[{t: 'extra salts → mass ↑ → n ↑ → c ↑', c: HIGH_T}]} size={42} at={K13.more} />
			<Chip x={1160} y={560} segs={[{t: "no effect: those salts aren't AgCl"}]} at={K13.no} size={36} color={RED_T} strike={K13.which} />
			<Tag x={1170} y={690} t="the balance weighs" at={K13.which + 8} color={RED_T} size={42} />
			<Tag x={1170} y={740} t="everything on the paper" at={K13.which + 14} color={RED_T} size={42} />
		</SVG>
	);
};

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {so: 'So a precipitate', formula: 'the formula of', now: 'We can now get', mass: 'from a mass', solution: 'from a solution', ppt: 'through a precipitate', gases: 'Gases are harder', light: "They're light", three: 'three jars', each: 'each one litre', masses: 'very different masses', same: 'same number of', why: 'Why do equal'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V15Final /></SVG>;
	const o1 = 1 - prog(f, K14.three - 10, 16);
	return (
		<SVG>
			<g opacity={o1 * (1 - prog(f, K14.now, 16))}><BridgeStrip x={96} y={190} w={1728} h={58} size={36} lit={[-1000, -1000, -1000, -1000]} /></g>
			<g opacity={o1}>
				<PB p={SETTLED} cx={330} bottom={860} h={440} />
				<Rich x={640} y={420} segs={[{t: 'dissolved Cl^{−}'}, {t: ' → ', c: INK}, {t: 'AgCl(s)'}, {t: ' → ', c: INK}, {t: 'a mass you can weigh', c: AMB_T}]} size={44} at={K14.so} />
				<Rich x={640} y={530} segs={[{t: 'formula AgCl: '}, {t: '1 AgCl ↔ 1 Cl^{−}', c: TEAL_T}]} size={44} at={K14.formula} />
				<Rich x={640} y={640} segs={[{t: 'n(Cl^{−}) = n(AgCl) = m ÷ MM(AgCl)', c: TEAL_T}]} size={44} at={K14.formula + 20} />
				<Tag x={640} y={760} t="light, and spreads to fill any container" at={K14.light} color={AMB_T} size={42} />
			</g>
			<V15Final at={{m0: K14.mass, m1: K14.solution, m2: K14.ppt, gas: K14.gases, jars: K14.three, cond: K14.each, mass: K14.masses, ask: K14.same, next: K14.why}} />
			{void K14.now}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[{t: 'Gravimetric analysis: turn the ion into a precipitate of known formula; weigh it.'}],
	[c('Add reagent in excess', AMB_T), {t: '; one more drop gives no new cloudiness.'}],
	[{t: 'Pre-weighed paper; every speck; wash as the method says; dry to constant mass.'}],
	[c('m ÷ MM(precipitate) → n', TEAL_T), {t: '; × ratio → n(ion); '}, c('÷ V → c', CONC_T), {t: '.'}],
	[c('Losses → too low.', '#b8322a'), {t: ' '}, c('Extra mass (unwashed, damp, paper) → too high.', HIGH_T)],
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
				<MemoryCard15 x={100} y={690} w={1720} h={210} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void AID15}{void HEAD}
		</SVG>
	);
};

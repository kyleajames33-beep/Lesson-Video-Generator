// Y11 Chem M2 V09 scenes 10 to 15: two HSC-style attempts (the whole card and its picture arrive at once and stay
// through the 10 s countdown, ring from "Pause here"), brief feedback (navy givens strip, framed answers with a green
// tick, one red crossed slip), the conclusion and handoff (memory card, the spent flask on the balance, the summary
// table, the gold prediction, the small graph, the empty conclusion card; it ends on V09Final, the frame
// chem-y11-ws-v07 opens on) and the key notes with the memory card, which cross-fade back to that final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {FL_N, FL_START, K, SODA, dur, hold} from './common';
import {ConclusionCard, NextChip09, R09, SummaryTable, TAB09, V09Final, V09_HEAD} from './final';
import {
	AMB_S, Card, Chip, Fade, Framed, GAS_T, GOLD_T, Givens, INK, MiniGraph, PAPER, PB, PauseHoldR, PenRing, QTag, RED_T, Rich, RigView, Sx, SVG, TEAL_S, TEAL_T, Tag, Write,
	graphG, prog, richW,
} from './parts';
import type {Seg} from './parts';
import {M, g2} from './common';
import {G09} from './final';

const QW = 1250;
/** Question lines at the largest size up to 36 px that fits the text column. */
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 58}) => {
	const size = Math.min(36, ...lines.map(t => Math.floor(QW / (richW([{t}], 36, false, 700) / 36))));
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
			'A student adds 2.10 g of sodium hydrogen carbonate to excess',
			'vinegar in an open beaker on a balance.',
			'NaHCO_3(s) + CH_3COOH(aq) → CH_3COONa(aq) + H_2O(l) + CO_2(g)',
			'The reaction fizzes strongly and the total mass decreases by 1.18 g.',
			'(a) Calculate the expected mass of carbon dioxide released.',
			'(b) Explain why the measured decrease differs from your answer',
			'to (a), and suggest ONE improvement to the method.',
			'(H = 1.008, C = 12.01, O = 16.00, Na = 22.99)   (4 marks)',
		]} y0={270} lh={62} />
		<PB p={SODA} cx={1610} bottom={520} h={290} />
		<Sx x={1610} y={566} text="fizzing in an open beaker" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={870} cx={1610} cy={730} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {over: 'Two point one zero over', one: 'One to one', thats: "that's one point one zero", lost: 'The beaker lost more', mostly: 'mostly liquid spray', conical: 'A conical flask', saying: 'Saying the extra', classic: 'the classic mistake'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '2.10 g NaHCO_3   |   excess vinegar, open beaker   |   mass fell by 1.18 g'}]} />
		<PB p={SODA} cx={1640} bottom={520} h={240} />
		<Sx x={1640} y={566} text="open beaker" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
		<Rich x={96} y={350} segs={[{t: 'n(NaHCO_3) = 2.10 ÷ 84.01 = 0.0250 mol'}]} size={44} at={K11.over} />
		<Rich x={96} y={430} segs={[{t: 'n(CO_2) = 0.0250 mol   (1 : 1)'}]} size={44} at={K11.one} />
		<Framed x={96} y={530} segs={[{t: 'm(CO_2) = 0.0250 × 44.01 = 1.10 g', c: GOLD_T}]} at={K11.thats} size={44} />
		<Rich x={96} y={620} segs={[{t: 'measured 1.18 g > 1.10 g → '}, {t: 'liquid spray also left', c: '#2a6590'}]} size={42} at={K11.lost} />
		<Write x={120} y={674} text="plus a little evaporated water" at={K11.mostly + 10} size={36} color={GAS_T} />
		<Rich x={96} y={756} segs={[{t: 'fix: ', c: TEAL_T}, {t: 'conical flask + cotton wool plug (catches spray)', c: TEAL_T}]} size={42} at={K11.conical} />
		<Chip x={96} y={800} segs={[{t: 'the extra 0.08 g was destroyed'}]} at={K11.saying} size={40} color={RED_T} strike={K11.classic} />
		<Tag x={800} y={846} t="mass isn't destroyed" at={K11.classic + 10} color={RED_T} size={44} />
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
			'5.00 g of marble chips (calcium carbonate) is added to',
			'hydrochloric acid in a conical flask with a cotton wool plug on a balance.',
			'CaCO_3(s) + 2HCl(aq) → CaCl_2(aq) + H_2O(l) + CO_2(g)',
			'The total mass decreases from 156.40 g to a constant 155.52 g.',
			'Some marble chips remain in the flask at the end.',
			'(a) Calculate the mass of carbon dioxide released.',
			'(b) Identify the limiting reagent, with a reason.',
			'(c) Explain why the mass of carbon dioxide cannot be predicted',
			'from 5.00 g of calcium carbonate.   (4 marks)',
		]} y0={262} lh={60} />
		<PB p={FL_START} cx={1610} bottom={560} h={330} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={870} cx={1610} cy={740} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {lost: 'The carbon dioxide lost', chips: 'Chips are left', means: 'That means only', predicting: 'Predicting from all', much: 'far too much'});
export const SceneFeedback2: React.FC = () => {
	const fh = 380, fx = 1600 - (fh / FL_START.box[3]) * FL_START.box[2] / 2, fy = 880 - fh;
	const k = fh / FL_START.box[3];
	const chipsY = fy + (1150 - FL_START.box[1]) * k, chipsX = fx + (FL_N.cx - FL_START.box[0]) * k;
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
			<Givens segs={[{t: '5.00 g of chips   |   156.40 g to a constant 155.52 g   |   some chips remain'}]} />
			<PB p={FL_START} cx={1600} bottom={880} h={fh} />
			<PenRing cx={chipsX} cy={chipsY} rx={130} ry={40} at={K13.chips} color={TEAL_S} />
			<Tag x={1600} y={470} t="chips left" at={K13.chips + 10} color={TEAL_T} size={40} anchor="middle" />
			<Framed x={96} y={370} segs={[{t: 'm(CO_2) = 156.40 − 155.52 = 0.88 g'}]} at={K13.lost} size={44} />
			<Framed x={96} y={480} segs={[{t: 'chips left → acid limiting', c: TEAL_T}]} at={K13.chips} size={44} />
			<Rich x={96} y={590} segs={[{t: 'CaCO_3 reacted = 0.88 ÷ 44.01 × 100.09 ≈ 2.00 g'}]} size={42} at={K13.means} />
			<Chip x={96} y={660} segs={[{t: 'predicted from 5.00 g: 2.20 g'}]} at={K13.predicting} size={40} color={RED_T} strike={K13.much} />
			<Tag x={120} y={800} t="not all 5.00 g reacted" at={K13.much + 10} color={RED_T} size={44} />
		</SVG>
	);
};

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {draw: 'draw the boundary', predict: 'Predict it', until: 'until the mass is constant', gap: 'explain any gap', support: 'results support', write: 'write that conclusion', supports: 'evidence supports'});
export const AID09: Seg[] = [{t: 'Draw the boundary,', c: TEAL_T}, {t: ' then follow the gas.', c: GAS_T}];
const MemoryCard: React.FC<{x?: number; y?: number; w?: number; size?: number; out?: number}> = ({x = 96, y = 186, w = 1728, size = 52, out}) => {
	const f = useCurrentFrame();
	const o = out === undefined ? 1 : 1 - prog(f, out, 14);
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={94} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<Rich x={x + w / 2} y={y + 64} segs={AID09} size={size} anchor="middle" hand weight={700} />
		</g>
	);
};
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('conclusion-handoff');
	if (f >= D - 20) return <SVG><V09Final /></SVG>;
	return (
		<SVG>
			<Sx x={96} y={150} text={V09_HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<MemoryCard out={K14.supports - 10} />
			<NextChip09 at={K14.supports} />
			<RigView r={R09} text={g2(M.end)} s={{spent: 1}} />
			<PenRing cx={R09.g.disp[0]} cy={R09.g.disp[1] + 4} rx={R09.g.w * 0.3} ry={40} at={K14.until} color={TEAL_S} />
			<Chip x={1250} y={318} segs={[{t: 'predicted CO_2: 0.88 g'}]} at={K14.predict} size={38} color={GOLD_T} fill="#fbf3d9" dashed />
			{/* the results are on the board from the first frame; "explain any gap" rings the mean against the prediction */}
			<SummaryTable />
			<MiniGraph g={G09} size={26} />
			<PenRing cx={TAB09.x + 210} cy={TAB09.y + TAB09.rh * 4.5} rx={230} ry={36} at={K14.gap} color={AMB_S} />
			<ConclusionCard at={K14.write} />
			{void K14.draw}{void K14.support}{void graphG}{void PAPER}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const NOTE_SIZE = 34;
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[c('System:', TEAL_T), {t: ' everything on the balance. Gas escaping lowers the reading.'}],
	[{t: 'Predict from the limiting reagent: 2.00 g CaCO_3 → 0.0200 mol → '}, c('0.88 g CO_2', GOLD_T)],
	[{t: 'Start = separate weighings added. Weigh to '}, c('constant mass', TEAL_T), {t: '.'}],
	[{t: 'Too small: CO_2 likely kept inside. Too big: spray out (plug it). Both '}, c('systematic', '#b8322a'), {t: '.'}],
	[{t: 'A loss matching the predicted gas '}, c('supports', TEAL_T), {t: ' conservation of mass.'}],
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
						<circle cx={112} cy={316 + i * 78 - 12} r={8} fill={INK} />
						<Rich x={140} y={316 + i * 78} segs={n} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<Sx x={130} y={722} text="memory aid" size={30} color={INK} hand at={-1000} />
				<Fade at={6}>
					<rect x={100} y={740} width={1720} height={150} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
					<Rich x={960} y={836} segs={AID09} size={60} anchor="middle" hand weight={700} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

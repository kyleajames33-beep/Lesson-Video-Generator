// Y11 Chem M2 V20 scenes 10 to 15: two HSC-style attempts (whole card and its picture from the first frame, ring
// from "Pause here"), brief feedback (navy givens strip, framed answer with a green tick, one red crossed slip), the
// conclusion and handoff (it ends on V20Final, the frame chem-y11-m3-v01 opens on) and the key notes, which
// cross-fade back to it.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {ALU, K, PEROX, RT, RV, dur, hold, vAtT} from './common';
import {V20Final} from './final';
import {HEAD, HeadS} from './s1';
import {MemoryCard20} from './s2';
import {
	Axes, Card, Chip, Fade, Fn, Framed, Givens, INK, MASS_T, MOL_T, PauseHoldR, Plate, Pts, QTag, RED_T, Rich, Sx, SVG, T_T, Tag, V_T, Write, prog, richW,
} from './parts';
import type {GraphG, Seg} from './parts';

const Hold: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
	const f = useCurrentFrame();
	const o = 1 - prog(f, at, 12);
	return o > 0.01 ? <g opacity={o}>{children}</g> : null;
};
const QW = 1180;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number; max?: number}> = ({lines, y0 = 300, lh = 72, max = 42}) => {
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
			'Aluminium reacts with excess hydrochloric acid:',
			'2Al(s) + 6HCl(aq) → 2AlCl_3(aq) + 3H_2(g).',
			'0.0540 g of aluminium reacts completely. Calculate',
			'the volume of hydrogen gas produced, measured at',
			'25 °C and 100 kPa. (Al = 26.98; molar volume of an',
			'ideal gas at 100 kPa and 25 °C: 24.79 L mol⁻¹) (3 marks)',
		]} y0={300} lh={70} max={40} />
		<Plate p={ALU} x={1400} y={260} h={480} />
		<PauseHoldR h={hold('attempt-1')} at={K10.pause} x={140} y={850} cx={1100} cy={810} />
		{void K10.turn}
	</SVG>
);

// ---------- 11. feedback 1 ----------
const K11 = K('feedback-1', {al: 'Aluminium is zero', nal: 'two point zero zero', ratio: 'The ratio is', nh2: 'three point zero zero', at: 'At the data-sheet', v: 'seventy-four point four', forty: 'Forty-nine point six', slip: 'ratio was skipped'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '0.0540 g Al   |   2Al + 6HCl → 2AlCl_3 + 3H_2   |   25 °C, 100 kPa: 24.79 L mol⁻¹'}]} y={186} />
		<Rich x={96} y={350} segs={[{t: 'n(Al) = 0.0540 ÷ 26.98 = '}, {t: '2.00 × 10⁻³ mol', c: MOL_T, at: K11.nal}]} size={44} at={K11.al} />
		<Rich x={96} y={440} segs={[{t: 'n(H_2) = 2.00 × 10⁻³ × 3/2 = '}, {t: '3.00 × 10⁻³ mol', c: MOL_T, at: K11.nh2}]} size={44} at={K11.ratio} />
		<Chip x={1220} y={398} segs={[{t: 'Al : H_2 = 2 : 3'}]} at={K11.ratio} size={36} color={MOL_T} />
		<Framed x={86} y={560} segs={[{t: 'V = 3.00 × 10⁻³ × 24.79 = 0.0744 L = '}, {t: '74.4 mL', c: V_T}]} at={K11.v} size={46} />
		<Chip x={96} y={620} segs={[{t: '25 °C, 100 kPa: data-sheet value fits'}]} at={K11.at} size={34} color={T_T} />
		<Chip x={96} y={720} segs={[{t: '49.6 mL (ratio skipped)'}]} at={K11.forty} size={42} color={RED_T} strike={K11.slip} />
		<Tag x={620} y={770} t="2 : 3 missed" at={K11.slip + 8} color={RED_T} size={44} />
		<Plate p={ALU} x={1400} y={470} h={440} />
		<Hold at={K11.v - 10}><Rich x={860} y={790} segs={[{t: 'V(H_2) = ?', c: V_T}]} size={90} /></Hold>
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
			'With a catalyst, hydrogen peroxide decomposes:',
			'2H_2O_2(aq) → 2H_2O(l) + O_2(g).',
			'48.0 mL of oxygen is collected in a gas syringe',
			'at 20.0 °C and 101.0 kPa. Calculate the amount,',
			'in moles, of hydrogen peroxide that decomposed.',
			'(R = 8.314 J mol⁻¹ K⁻¹) (3 marks)',
		]} y0={300} lh={74} max={44} />
		<Plate p={PEROX} x={1440} y={250} h={520} />
		<PauseHoldR h={hold('attempt-2')} at={K12.pause} x={140} y={850} cx={1100} cy={810} />
		{void K12.last}
	</SVG>
);

// ---------- 13. feedback 2 ----------
const K13 = K('feedback-2', {use: 'Use n equals', gives: 'That gives one', two: 'Two peroxide give', double: 'three point nine', using: 'Using twenty-four point', wrong: 'three point eight', slip: 'classic slip'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} />
		<Givens segs={[{t: '48.0 mL O_2   |   20.0 °C, 101.0 kPa   |   2H_2O_2 → 2H_2O + O_2   |   R = 8.314'}]} y={186} />
		<Rich x={96} y={340} segs={[{t: 'T = 293.15 K', c: T_T}, {t: ',   '}, {t: 'V = 0.0480 L', c: V_T}]} size={42} at={K13.use} />
		<Rich x={96} y={430} segs={[{t: 'n(O_2) = 101.0 × 0.0480 ÷ (8.314 × 293.15) = '}, {t: '1.99 × 10⁻³ mol', c: MOL_T, at: K13.gives}]} size={40} at={K13.use + 30} />
		<Chip x={96} y={470} segs={[{t: 'H_2O_2 : O_2 = 2 : 1'}]} at={K13.two} size={36} color={MOL_T} />
		<Framed x={86} y={630} segs={[{t: 'n(H_2O_2) = 2 × 1.99 × 10⁻³ = '}, {t: '3.98 × 10⁻³ mol', c: MOL_T}]} at={K13.double} size={46} />
		<Chip x={96} y={710} segs={[{t: '3.87 × 10⁻³ mol (24.79 used at 20 °C)'}]} at={K13.wrong} size={40} color={RED_T} strike={K13.slip} />
		<Tag x={96} y={850} t="conditions don't match" at={K13.slip + 8} color={RED_T} size={44} />
		<Plate p={PEROX} x={1520} y={480} h={400} />
		<Hold at={K13.double - 10}><Rich x={600} y={700} segs={[{t: 'n(H_2O_2) = ?', c: MOL_T}]} size={90} /></Hold>
	</SVG>
);

// ---------- 14. conclusion and handoff ----------
const K14 = K('conclusion-handoff', {so: 'So a gas', growth: 'Its growth over', final: 'its final value', but: 'But how did', anew: 'new substance at', open: 'Open a bottle', sparkling: 'of sparkling water', which: 'Which observations are', formed: 'new substances formed'});
const G14: GraphG = {x: 220, y: 440, w: 760, h: 330, xMin: 0, xMax: 330, yMax: 80};
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const o1 = 1 - prog(f, K14.anew, 14);
	return (
		<SVG>
			{o1 > 0.01 ? <g opacity={o1}>
				<HeadS />
				<MemoryCard20 x={96} y={190} w={1728} h={140} size={50} />
				<Axes g={G14} xLabel="t (s)" yLabel="V (mL)" xTicks={[0, 120, 240]} yTicks={[0, 40, 80]} />
				<Pts g={G14} pts={RT.map((x, i) => [x, RV[i]] as [number, number])} at={-1000} color={V_T} r={7} />
				<Fn g={G14} fn={vAtT} a={0} b={330} at={-1000} color={V_T} width={4} />
				<Rich x={1080} y={480} segs={[{t: 'gas volume counts moles of gas made', c: MOL_T}]} size={40} at={K14.so} />
				<Rich x={1080} y={560} segs={[{t: 'growth: how far it has gone', c: '#6b4fa0'}]} size={40} at={K14.growth} />
				<Rich x={1080} y={640} segs={[{t: 'final V + T, P + ratio: how much', c: MASS_T}]} size={40} at={K14.final} />
				<Rich x={1080} y={760} segs={[{t: 'But was the CO₂ a new substance?', c: INK}]} size={40} at={K14.but} />
			</g> : null}
			{f >= K14.anew ? <g opacity={prog(f, K14.anew, 14)}><V20Final at={{left: K14.anew, right: K14.sparkling, ask: K14.which, next: K14.formed}} /></g> : null}
			{void K14.open}
		</SVG>
	);
};

// ---------- 15. key notes ----------
const c = (t: string, col: string): Seg => ({t, c: col});
export const NOTES: Seg[][] = [
	[{t: 'Collect CO₂ in a gas syringe, not over water.'}],
	[c('Progress', '#6b4fa0'), {t: ' ≈ volume so far ÷ final volume.'}],
	[{t: 'Finished: flat line, no chips left, acid in excess.'}],
	[{t: 'Record T and P; '}, c('n = PV ÷ RT', MOL_T), {t: ' unless they match the data sheet.'}],
	[{t: 'Then '}, c('ratio', MOL_T), {t: ', then the '}, c('unknown', MASS_T), {t: '.'}],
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
				<MemoryCard20 x={100} y={690} w={1720} h={210} size={52} at={6} />
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
			{void HEAD}{void Sx}
		</SVG>
	);
};

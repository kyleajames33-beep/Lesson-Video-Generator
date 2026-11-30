// Y11 Chem M2 V08 scenes 11 to 16: two HSC-style attempts (the whole card with its pictures from the first frame:
// aluminium and sulfur; the lit Bunsen burner; ring full from "Pause here", 10 s countdown), brief feedback (navy
// givens strip, rows with guard digits, the runs meter, a framed answer, one red crossed slip each), the conclusion
// and handoff (memory card and runs meter, then the final frame: the balance with the marble-chip flask, the CO2 wisp,
// the equation, limiting and excess chips, "the gas escapes: how much?" and the "Next" chip; chem-y11-m2-v09 opens on
// it) and the key notes with the memory card, which cross-fade back to the final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Wisps} from '../chem-y11-m2-v01/parts';
import {AL, BALANCE, BAL_DISP, BUNSEN, FLASK, FLASK_FIZZ, K, SULFUR, dur, hold, ph, pw} from './common';
import {
	AMB_S, AMB_T, BridgeIcon, Card, Chip, Fade, Framed, Givens, INK, NAVY_T, PAPER, PauseHoldR, Plate, QTag, RED_T, Rich, RunsMeter, SVG, Sx, TEAL_T, VIO, Write, plateMap, prog,
} from './parts';
import type {Seg} from './parts';

const Q: React.FC<{lines: Seg[][]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 66}) => <>{lines.map((l, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={l} size={38} weight={700} />)}</>;

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={[[{t: '5.00 g of aluminium is heated with 5.00 g of sulfur:'}], [{t: '2Al(s) + 3S(s) → Al_2S_3(s)'}], [{t: '(a) Identify the limiting reagent. Show your working.'}], [{t: '(b) Calculate the theoretical yield of aluminium'}], [{t: '      sulfide.   (Al = 26.98, S = 32.07)'}], [{t: '(4 marks)'}]]} />
		<Plate p={AL} x={1300} y={250} h={ph(AL, 420)} />
		<Plate p={SULFUR} x={1300} y={500} h={ph(SULFUR, 420)} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1640} cy={790} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {al: 'Aluminium is zero', sulfur: 'Sulfur is zero', so: 'So sulfur is limiting', makes: 'That makes', seven: 'seven point eight zero', working: 'Working from aluminium', in: 'went in'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} cps={40} />
		<BridgeIcon lit={[0, 1, 2]} />
		<Givens segs={[{t: '5.00 g Al   |   5.00 g S   |   2Al + 3S → Al_2S_3   |   Al = 26.98, S = 32.07'}]} />
		<Sx x={96} y={310} text="(a) which reagent limits?   (b) theoretical yield of Al₂S₃" size={38} color={INK} weight={800} at={-1000} />
		<Rich x={96} y={380} segs={[{t: 'n(Al) = 5.00 ÷ 26.98 = '}, {t: '0.1853 mol', c: TEAL_T}, {t: ';  ÷ 2 = '}, {t: '0.09266', c: VIO}]} size={44} at={K12.al} />
		<Rich x={96} y={445} segs={[{t: 'n(S) = 5.00 ÷ 32.07 = '}, {t: '0.1559 mol', c: TEAL_T}, {t: ';  ÷ 3 = '}, {t: '0.05197', c: VIO}]} size={44} at={K12.sulfur} />
		<RunsMeter x={96} y={505} k={2800} lw={100} size={32} gap={46} at={K12.so - 10} tagAt={K12.so} rows={[
			{label: [{t: 'Al'}], runs: 0.09266, value: '0.0927', tag: 'excess'},
			{label: [{t: 'S'}], runs: 0.05197, value: '0.0520', tag: 'limiting'},
		]} />
		<Rich x={96} y={630} segs={[{t: 'n(Al_2S_3) = 0.1559 ÷ 3 = '}, {t: '0.05197 mol', c: TEAL_T}]} size={44} at={K12.makes} />
		<Rich x={96} y={695} segs={[{t: 'MM(Al_2S_3) = 2(26.98) + 3(32.07) = 150.17 g mol^{−1}'}]} size={44} at={K12.makes + 20} />
		<Rich x={96} y={760} segs={[{t: 'm = 0.05197 × 150.17 = '}, {t: '7.80 g', c: AMB_T}]} size={44} at={K12.seven - 10} />
		<Framed x={760} y={760} segs={[{t: 'theoretical yield: '}, {t: '7.80 g', c: AMB_T}]} at={K12.seven} size={48} />
		<Sx x={96} y={806} text="spoken values rounded; unrounded values carried" size={28} color={INK} weight={700} at={K12.seven} />
		<Chip x={96} y={830} segs={[{t: '13.9 g (from Al)'}]} at={K12.working} size={40} color={RED_T} strike={K12.in - 10} />
		<Write x={520} y={900} text="more than the 10.0 g that went in" at={K12.in - 4} size={46} color={RED_T} />
		<Plate p={SULFUR} x={1440} y={320} h={ph(SULFUR, 380)} />
		<Plate p={AL} x={1440} y={520} h={ph(AL, 380)} />
	</SVG>
);

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={[[{t: '8.00 g of methane is burned with 24.0 g of oxygen:'}], [{t: 'CH_4(g) + 2O_2(g) → CO_2(g) + 2H_2O(l)'}], [{t: '(a) Identify the limiting reagent. Show your working.'}], [{t: '(b) Calculate the mass of the excess reagent'}], [{t: '      remaining after the reaction.'}], [{t: '(C = 12.01, H = 1.008, O = 16.00)   (4 marks)'}]]} />
		<Plate p={BUNSEN} x={1500} y={230} h={440} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1660} cy={800} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {methane: 'Methane is zero', oxygen: 'Oxygen is zero', so: 'So oxygen is limiting', react: 'moles of methane react', six: 'six point zero two', leaving: 'leaving one point', calling: 'Calling methane', slip: 'classic slip'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} cps={40} />
		<BridgeIcon lit={[0, 1, 2]} />
		<Givens segs={[{t: '8.00 g CH_4   |   24.0 g O_2   |   CH_4 + 2O_2 → CO_2 + 2H_2O   |   C 12.01, H 1.008, O 16.00'}]} />
		<Sx x={96} y={300} text="(a) which reagent limits?   (b) mass of the excess reagent left" size={38} color={INK} weight={800} at={-1000} />
		<Rich x={96} y={360} segs={[{t: 'MM(CH_4) = 12.01 + 4(1.008) = 16.042 g mol^{−1}'}]} size={40} at={-1000} />
		<Rich x={96} y={425} segs={[{t: 'n(CH_4) = 8.00 ÷ 16.042 = '}, {t: '0.4987 mol', c: TEAL_T}, {t: ';  ÷ 1 = '}, {t: '0.4987', c: VIO}]} size={44} at={K14.methane} />
		<Rich x={96} y={490} segs={[{t: 'n(O_2) = 24.0 ÷ 32.00 = '}, {t: '0.750 mol', c: TEAL_T}, {t: ';  ÷ 2 = '}, {t: '0.375', c: VIO}]} size={44} at={K14.oxygen} />
		<RunsMeter x={96} y={555} k={900} lw={130} size={32} gap={46} at={K14.so - 10} tagAt={K14.so} rows={[
			{label: [{t: 'CH_4'}], runs: 0.4987, value: '0.499', tag: 'excess'},
			{label: [{t: 'O_2'}], runs: 0.375, value: '0.375', tag: 'limiting'},
		]} />
		<Rich x={96} y={690} segs={[{t: 'n(CH_4 used) = 0.750 × 1 ÷ 2 = '}, {t: '0.375 mol', c: TEAL_T}, {t: ' → × 16.042 = '}, {t: '6.016 g', c: AMB_T}]} size={44} at={K14.react} />
		<Framed x={96} y={800} segs={[{t: 'm(CH_4 left) = 8.00 − 6.016 = '}, {t: '1.98 g', c: AMB_T}]} at={K14.leaving} size={48} />
		<Sx x={96} y={846} text="16.042 carried; 16.04 throughout would give 1.99 g" size={28} color={INK} weight={700} at={K14.leaving} />
		<Chip x={1000} y={740} segs={[{t: 'CH₄ limits (fewer moles)'}]} at={K14.calling} size={40} color={RED_T} strike={K14.slip - 6} />
		<Write x={1000} y={900} text="more moles can still limit" at={K14.slip} size={48} color={RED_T} />
		<Plate p={BUNSEN} x={1560} y={280} h={440} />
		{void K14.six}
	</SVG>
);

// ---------- 15. conclusion and handoff (final frame; chem-y11-m2-v09 opens on it) ----------
export const NEXT8 = 'Next: How can we measure mass changes while keeping track of escaping gas?';
/** Final-frame geometry (balance, flask on its pan), exported for chem-y11-m2-v09's opening. */
export const HF8 = {bal: {x: 96, y: 470, h: 400}, flaskH: 330, eq: {x: 760, y: 330, size: 40}};
export const flaskBox = () => {
	const m = plateMap(BALANCE, HF8.bal.x, HF8.bal.y, HF8.bal.h);
	const cx = m.X(635), top = m.Y(290) + 14 - HF8.flaskH;
	return {x: cx - pw(FLASK, HF8.flaskH) / 2, y: top, h: HF8.flaskH, cx};
};
export const READING8 = '150.62 g';
/** The final board. fizz: 0 still flask, 1 fizzing flask with the CO2 wisp. */
export const FinalBoard8: React.FC<{bal?: number; eq?: number; info?: number; chips?: number; fizz?: number; gas?: number; next?: number}> = ({bal = 1, eq = 1, info = 1, chips = 1, fizz = 1, gas = 1, next = 1}) => {
	const m = plateMap(BALANCE, HF8.bal.x, HF8.bal.y, HF8.bal.h);
	const [d0, d1, d2, d3] = BAL_DISP;
	const fb = flaskBox();
	return (
		<>
			<g opacity={bal}>
				<Plate p={BALANCE} x={HF8.bal.x} y={HF8.bal.y} h={HF8.bal.h} />
				<Sx x={(m.X(d0) + m.X(d2)) / 2} y={(m.Y(d1) + m.Y(d3)) / 2 + 17} text={READING8} size={46} color="#ffc35a" anchor="middle" weight={800} at={-1000} />
				<Plate p={FLASK} x={fb.x} y={fb.y} h={fb.h} o={1 - fizz} />
				<Plate p={FLASK_FIZZ} x={fb.x} y={fb.y} h={fb.h} o={fizz} />
				<g opacity={fizz}>
					<Wisps a={[fb.cx, fb.y + 6]} b={[fb.cx + 40, fb.y - 110]} at={-1000} n={3} spread={24} color="#8a8f96" />
					<Sx x={fb.cx + 70} y={fb.y - 40} text="CO₂(g)" size={36} color={INK} weight={800} at={-1000} />
				</g>
			</g>
			<g opacity={eq}><Rich x={HF8.eq.x} y={HF8.eq.y} segs={[{t: 'CaCO_3(s) + 2HCl(aq) → CaCl_2(aq) + H_2O(l) + CO_2(g)'}]} size={HF8.eq.size} weight={800} /></g>
			<g opacity={chips}>
				<Chip x={760} y={400} segs={[{t: '2.00 g CaCO₃: limiting'}]} at={-1000} size={42} color={TEAL_T} fill="#eef7f6" />
				<Chip x={1330} y={400} segs={[{t: 'HCl: excess'}]} at={-1000} size={42} color={AMB_T} fill="#fdf1dc" />
			</g>
			<g opacity={info}>
				<Sx x={760} y={570} text="marble chips: calcium carbonate" size={38} color={INK} weight={800} at={-1000} />
				<Sx x={760} y={630} text="the CO₂ they make can be predicted" size={38} color={INK} weight={800} at={-1000} />
			</g>
			<g opacity={gas}><Chip x={760} y={680} segs={[{t: 'the gas escapes: how much?'}]} at={-1000} size={52} color={AMB_T} hand fill="#fdf1dc" /></g>
			<BridgeIcon lit={[0, 1, 2]} />
			<g opacity={next}><Chip x={960} y={866} segs={[{t: NEXT8}]} at={-1000} size={36} color={NAVY_T} anchor="middle" /></g>
		</>
	);
};
const MEM8: Seg[] = [{t: 'Moles over coefficient: ', c: VIO}, {t: 'fewest runs, runs out first.', c: TEAL_T}];
export const MemCard8: React.FC<{x: number; y: number; w: number; size?: number}> = ({x, y, w, size = 52}) => (
	<g>
		<rect x={x} y={y} width={w} height={size * 1.3 + 80} rx={24} fill={PAPER} stroke={INK} strokeWidth={4} />
		<rect x={x + 10} y={y + 10} width={w - 20} height={size * 1.3 + 60} rx={18} fill="none" stroke={INK} strokeWidth={2} />
		<Sx x={x + 34} y={y + 48} text="memory aid" size={30} color={INK} hand weight={700} at={-1000} />
		<Rich x={x + 40} y={y + 50 + size * 1.15} segs={MEM8} size={size} hand weight={700} />
	</g>
);
const K15 = K('conclusion-handoff', {so: 'So compare moles', smaller: 'The smaller one', sets: 'It sets the theoretical', now: 'Now take this', marble: 'Marble chips', put: 'Put two point', excess: 'an excess of dilute', limiting: 'chips are limiting', bubbles: 'gas bubbles out', how: 'How can we measure', gas: 'escaping gas'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const clear = K15.marble - 8;
	return (
		<SVG>
			<Fade at={-1000} out={clear} d={14}>
				<Write x={96} y={150} text="Which reactant limits?" at={-1000} size={60} color={INK} cps={40} />
				<MemCard8 x={96} y={200} w={1728} size={64} />
				<RunsMeter x={96} y={480} k={2400} lw={300} size={44} gap={84} at={-1000} tagAt={K15.smaller} rows={[
					{label: [{t: 'reactant A'}], runs: 0.3, value: 'n ÷ coeff', tag: 'excess'},
					{label: [{t: 'reactant B'}], runs: 0.18, value: 'n ÷ coeff', tag: 'limiting'},
				]} />
				<Rich x={96} y={720} segs={[{t: 'limiting → ', c: TEAL_T}, {t: 'theoretical yield', c: AMB_T}]} size={52} at={K15.sets} />
				<Rich x={96} y={810} segs={[{t: 'excess → ', c: AMB_T}, {t: 'start − used stays behind', c: INK}]} size={52} at={K15.sets + 60} />
			</Fade>
			<FinalBoard8 bal={prog(f, clear, 14)} info={prog(f, clear + 10, 14)} eq={prog(f, K15.put, 14)} chips={prog(f, K15.limiting - 10, 14)} fizz={prog(f, K15.bubbles, 20)} gas={prog(f, K15.bubbles + 20, 12)} next={prog(f, K15.gas - 10, 12)} />
			{void K15.so}{void K15.now}{void K15.put}{void K15.how}{void AMB_S}
		</SVG>
	);
};

// ---------- 16. key notes ----------
export const NOTES: Seg[][] = [
	[{t: 'Limiting reagent: ', c: TEAL_T}, {t: 'runs out first, sets the product. '}, {t: 'Excess: ', c: AMB_T}, {t: 'some is left over.'}],
	[{t: 'Find '}, {t: 'n ÷ coefficient', c: VIO}, {t: ' for each reactant: the smaller limits. Never compare grams.'}],
	[{t: 'Theoretical yield: ', c: AMB_T}, {t: "the most product, from the limiting reagent's moles."}],
	[{t: 'Excess left = n(start) − n(used); n(used) from the limiting reagent.'}],
	[{t: 'Check: mass in = product + excess left.'}],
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
						<Rich x={140} y={306 + i * 74} segs={n} size={34} weight={700} />
					</Fade>
				))}
				<Fade at={6}><MemCard8 x={96} y={700} w={1500} size={54} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

// Y11 Chem M2 V05 scenes 11 to 16: two HSC-style attempts (the whole card with its picture from the first frame: the
// balance with a blank display; the open crucible over a burner; ring full from "Pause here", 10 s countdown), brief
// feedback (navy givens strip, the method strip, green-ticked framed answers, one red crossed slip each, and a model
// that follows the working: 1 Fe : 1.5 O doubling to 2 : 3; seven waters round a magnesium sulfate unit), the
// conclusion and handoff (memory card, then the final frame: chem-y11-m2-v06's rendered opening, built from copies of
// its FePanel and Eq without its "last video" tag) and the key notes with the memory card, which cross-fade back to
// the final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Atom, Chip as Chip6, O_FILL, Rich as Rich6, Sx as Sx6, AMB_INK as AMB6, NAVY as NAVY6, TEAL_INK as TEAL6, tw as tw6} from '../chem-y11-m2-v06/parts';
import type {Seg as Seg6} from '../chem-y11-m2-v06/parts';
import {BALANCE, K, OPEN_CRU, dur, hold, pw} from './common';
import {
	AMB_S, AMB_T, BalanceRead, Card, Chip, ETile, Fade, Framed, GOLD, Givens, HydrateUnit, INK, NAVY_T, PAPER, PauseHoldR, Plate, QTag, RED_T, Rich, SVG, Sx, TEAL_S, TEAL_T,
	ThinStrip, WAT_T, Write, prog, smooth,
} from './parts';
import type {Seg} from './parts';

const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 300, lh = 64}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={['An oxide of iron contains 69.9% iron by mass;', 'the rest is oxygen.', 'Determine the empirical formula of the oxide.', '(Fe = 55.85, O = 16.00)', '(3 marks)']} y0={300} lh={70} />
		<BalanceRead x={1250} y={240} h={300} reading="" />
		<Sx x={1250 + pw(BALANCE, 300) / 2} y={590} text="weighed sample" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1500} cy={740} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {rest: 'Oxygen is the rest', gives: 'That gives', divide: 'Divide by the smaller', whole: 'Atoms come whole', mult: 'multiply both by two', three: 'F e two O three', rounding: 'Rounding one point five', slip: 'classic slip'});
const T12 = 84;
/** 1 Fe : 1.5 O, doubling to 2 Fe : 3 O on "multiply". */
const FeTiles: React.FC<{dup: number}> = ({dup}) => {
	const xo = (i: number) => 1380 + i * (T12 + 12);
	return (
		<g>
			<ETile el="Fe" x={1260} y={430} s={T12} />
			<ETile el="O" x={xo(0)} y={430} s={T12} />
			<ETile el="O" x={xo(1)} y={430} s={T12} half o={1 - dup} />
			<g opacity={dup}>
				<ETile el="Fe" x={1260} y={430 + T12 + 12} s={T12} />
				<ETile el="O" x={xo(1)} y={430} s={T12} />
				<ETile el="O" x={xo(2)} y={430} s={T12} />
			</g>
		</g>
	);
};
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const dup = smooth(prog(f, K12.mult, 30));
	return (
		<SVG>
			<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} cps={40} />
			<Givens segs={[{t: '69.9% iron, the rest oxygen   |   Fe = 55.85, O = 16.00   |   empirical formula?'}]} />
			<ThinStrip lit={[0, 1, 2]} cur={f >= K12.mult ? 3 : -1} y={286} />
			<Rich x={96} y={430} segs={[{t: 'O = 100 − 69.9 = '}, {t: '30.1%', c: NAVY_T}]} size={48} at={K12.rest - 6} />
			<Rich x={96} y={520} segs={[{t: 'n(Fe) = 69.9 ÷ 55.85 = '}, {t: '1.252 mol', c: GOLD}]} size={48} at={K12.gives} />
			<Rich x={96} y={600} segs={[{t: 'n(O) = 30.1 ÷ 16.00 = '}, {t: '1.881 mol', c: TEAL_T}]} size={48} at={K12.gives + 20} />
			<Rich x={96} y={700} segs={[{t: '÷ 1.252:  ', c: GOLD}, {t: 'Fe 1 : O 1.50', c: AMB_T}]} size={48} at={K12.divide} />
			<Rich x={720} y={700} segs={[{t: '→ × 2 →  ', c: AMB_T}, {t: '2 : 3', c: AMB_T}]} size={48} at={K12.mult} />
			<Framed x={96} y={850} segs={[{t: 'Fe_2O_3'}]} at={K12.three} size={60} />
			<Write x={400} y={840} text="× 2: atoms come whole" at={K12.three + 10} size={46} color={AMB_T} />
			<Fade at={K12.divide}>
				<Sx x={1260} y={400} text="the atom ratio" size={34} color={INK} weight={800} at={-1000} />
				<FeTiles dup={dup} />
				<Rich x={1260} y={680} segs={[{t: 'Fe 1 : O 1.5', c: AMB_T}]} size={44} opacity={1 - dup} />
			</Fade>
			<Rich x={1260} y={680} segs={[{t: 'Fe 2 : O 3', c: AMB_T}]} size={44} opacity={dup} />
			<Chip x={1260} y={740} segs={[{t: 'FeO_2'}]} at={K12.rounding} size={48} color={RED_T} strike={K12.slip - 4} />
			<Write x={1260} y={900} text="1.5 rounded up" at={K12.slip} size={48} color={RED_T} />
			{void K12.whole}
		</SVG>
	);
};

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={['A 5.00 g sample of hydrated magnesium sulfate,', 'MgSO_4·xH_2O, was heated to constant mass. The', 'anhydrous MgSO_4 remaining had a mass of 2.44 g.', 'Calculate the value of x.', '(Mg = 24.31, S = 32.07, O = 16.00, H = 1.008)', '(3 marks)']} y0={290} lh={66} />
		<Plate p={OPEN_CRU} x={1600 - pw(OPEN_CRU, 340) / 2} y={220} h={340} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1560} cy={740} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {water: 'The water lost', which: 'which is zero point one four two', mg: 'The magnesium sulfate', divide: 'Divide, and', seven: 'x is seven', saying: 'Saying x is one', slip: 'classic slip', compare: 'Compare moles'});
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const w = 7 * smooth(prog(f, K14.seven - 20, 40));
	return (
		<SVG>
			<Write x={96} y={150} text="Last one" at={-1000} size={60} color={INK} cps={40} />
			<Givens segs={[{t: '5.00 g of hydrate   |   2.44 g of MgSO_4 left   |   Mg 24.31, S 32.07, O 16.00, H 1.008'}]} />
			<Rich x={96} y={320} segs={[{t: 'Find x in '}, {t: 'MgSO_4·xH_2O', c: AMB_T}, {t: ': compare the two amounts in moles'}]} size={40} weight={800} />
			<Rich x={96} y={410} segs={[{t: 'm(H_2O) = 5.00 − 2.44 = '}, {t: '2.56 g', c: NAVY_T}]} size={46} at={K14.water} />
			<Rich x={96} y={480} segs={[{t: 'n(H_2O) = 2.56 ÷ 18.02 = '}, {t: '0.142 mol', c: TEAL_T}]} size={46} at={K14.which} />
			<Rich x={96} y={570} segs={[{t: 'MM(MgSO_4) = 120.38 g mol^{−1}'}]} size={46} at={K14.mg} />
			<Rich x={96} y={640} segs={[{t: 'n(MgSO_4) = 2.44 ÷ 120.38 = '}, {t: '0.0203 mol', c: GOLD}]} size={46} at={K14.mg + 30} />
			<Rich x={96} y={740} segs={[{t: 'x = 0.142 ÷ 0.0203 = '}, {t: '7.0', c: AMB_T}]} size={48} at={K14.divide} />
			<Framed x={96} y={870} segs={[{t: 'x = 7', c: AMB_T}, {t: '   (MgSO_4·7H_2O)'}]} at={K14.seven} size={56} />
			{/* the model: seven waters gather round one magnesium sulfate unit */}
			<Plate p={OPEN_CRU} x={1824 - pw(OPEN_CRU, 330)} y={280} h={330} />
			<HydrateUnit cx={1330} cy={480} s={160} n={7} w={w} R={180} mg />
			<Sx x={1330} y={730} text="7 waters per MgSO₄" size={36} color={WAT_T} anchor="middle" weight={800} at={K14.seven} />
			<Chip x={1140} y={760} segs={[{t: 'x = 1: 2.56 g ≈ 2.44 g'}]} at={K14.saying} size={42} color={RED_T} strike={K14.slip} />
			<Write x={1140} y={915} text="compare moles, not masses" at={K14.compare - 8} size={48} color={RED_T} />
			{void AMB_S}
		</SVG>
	);
};

// ---------- 15. conclusion and handoff (final frame = chem-y11-m2-v06's rendered first frame) ----------
// Copies of chem-y11-m2-v06/s1.tsx's FePanel and Eq (not exported there), drawn with v06's own text parts so the seam is
// pixel-identical. v06's "last video" hand tag is left out (it belongs to v06).
const FE = '#8a5a3a';
const FePanel: React.FC<{x: number; y: number; bar?: number}> = ({x, y, bar = 1}) => (
	<g>
		<rect x={x} y={y} width={470} height={350} rx={20} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={3} />
		<Rich6 x={x + 28} y={y + 62} segs={[{t: 'Fe_2O_3', c: INK}]} size={46} weight={800} />
		{[0, 1].map(i => <Atom key={'f' + i} x={x + 80 + i * 92} y={y + 140} r={36} fill={FE} />)}
		{[0, 1, 2].map(i => <Atom key={'o' + i} x={x + 262 + i * 66} y={y + 144} r={27} fill={O_FILL} />)}
		<Sx6 x={x + 28} y={y + 222} text="2 Fe : 3 O by count" size={34} color={TEAL6} weight={700} at={-1000} />
		<rect x={x + 28} y={y + 250} width={414 * 0.699 * bar} height={34} rx={6} fill={FE} />
		{bar > 0.99 ? <rect x={x + 28 + 414 * 0.699} y={y + 250} width={414 * 0.301} height={34} rx={6} fill={O_FILL} /> : null}
		<Sx6 x={x + 28} y={y + 326} text="by mass: Fe 69.9%, O 30.1%" size={30} color={AMB6} weight={700} at={-1000} opacity={bar > 0.99 ? 1 : 0} />
	</g>
);
const EQ_T = ['2', 'H_2', ' + ', 'O_2', ' → ', '2', 'H_2O'];
const eqX0 = (size: number, cx: number) => cx - EQ_T.map(t => tw6(t, size)).reduce((a, b) => a + b, 0) / 2;
const Eq: React.FC<{cx: number; y: number; size: number; coef: string}> = ({cx, y, size, coef}) => {
	const segs: Seg6[] = EQ_T.map((t, i) => ({t, c: i === 0 || i === 5 ? coef : INK}));
	return <Rich6 x={eqX0(size, cx)} y={y} segs={segs} size={size} weight={800} />;
};
/** v06's coefficient colour at its frame 0 (hexMix('#b86e0a', TEAL, 0)). */
const COEF0 = '#b86e0a';
export const NEXT_V06 = 'Next: why coefficients give mole ratios';
/** The final frame (and v06's opening): FePanel at (96, 420) x 1.18, the equation, the two chips and the "Next" chip. */
export const FinalBoard: React.FC<{eqClip?: number; c1?: number; c2?: number; next?: number}> = ({eqClip = 1, c1 = 1, c2 = 1, next = 1}) => (
	<>
		<g style={eqClip >= 1 ? undefined : {clipPath: `inset(-40% ${100 - eqClip * 100}% -40% -5%)`}} opacity={eqClip > 0 ? 1 : 0}>
			<Eq cx={1000} y={300} size={84} coef={COEF0} />
		</g>
		<g opacity={c1}><Chip6 x={1350} y={244} segs={[{t: '2 : 1 : 2'}]} at={-1000} color={TEAL6} size={40} /></g>
		<g opacity={c2}><Chip6 x={1590} y={244} segs={[{t: 'mass ratio?'}]} at={-1000} color={AMB6} size={40} hand /></g>
		<g opacity={next}><Chip6 x={1824} y={880} segs={[{t: NEXT_V06}]} at={-1000} color={NAVY6} size={34} anchor="end" /></g>
	</>
);
const MEM: Seg[] = [{t: 'Percent to grams, ', c: NAVY_T}, {t: 'grams to moles,', c: TEAL_T}];
const MEM2: Seg[] = [{t: 'divide by the smallest, ', c: GOLD}, {t: 'multiply till whole.', c: AMB_T}];
export const MemoryCard: React.FC<{x: number; y: number; w: number; size?: number; at?: [number, number, number, number]}> = ({x, y, w, size = 48, at}) => {
	const f = useCurrentFrame();
	const a = (i: number) => (at ? prog(f, at[i], 14) : 1);
	const lh = size * 1.2;
	return (
		<g>
			<rect x={x} y={y} width={w} height={lh * 2 + 90} rx={24} fill={PAPER} stroke={INK} strokeWidth={4} />
			<rect x={x + 10} y={y + 10} width={w - 20} height={lh * 2 + 70} rx={18} fill="none" stroke={INK} strokeWidth={2} />
			<Sx x={x + 34} y={y + 50} text="memory aid" size={32} color={INK} hand weight={700} at={-1000} />
			<Rich x={x + 40} y={y + 50 + lh} segs={MEM.map((s, i) => ({...s, at: at ? at[i] : undefined}))} size={size} hand weight={700} />
			<Rich x={x + 40} y={y + 50 + lh * 2} segs={MEM2.map((s, i) => ({...s, at: at ? at[i + 2] : undefined}))} size={size} hand weight={700} />
			{void a}
		</g>
	);
};
const K15 = K('conclusion-handoff', {so: 'So mass percentages', masses: 'masses become moles', dividing: 'dividing by the smallest', look: 'Look back at', fe: 'iron oxide', seventy: 'seventy percent', combine: 'combine two to three', join: 'Atoms join by count', react: 'substances react', eq: "the equation's numbers", why: 'Why do reaction', ratios: ['ratios', 2]});
const BIG = [['1. assume 100 g', '% → g'], ['2. g → mol', 'n = m ÷ MM'], ['3. ÷ smallest', 'gives the ratio'], ['4. × 2, 3 or 4', 'until whole']];
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const memOut = K15.fe;
	const ats = [K15.so, K15.masses, K15.dividing, K15.dividing + 30];
	const feIn = smooth(prog(f, K15.fe, 20));
	const bar = smooth(prog(f, K15.seventy, 30));
	const eqClip = prog(f, K15.react, 24);
	return (
		<SVG>
			<Fade at={-1000} out={memOut} d={16}>
				<Write x={96} y={150} text="Percentages to a formula" at={-1000} size={60} color={INK} cps={40} />
				<MemoryCard x={96} y={186} w={1728} size={56} at={[0, 10, 20, 30]} />
				{BIG.map((ls, i) => {
					const x = 96 + i * 439;
					return (
						<g key={i} opacity={prog(f, ats[i] - 6, 12)}>
							<rect x={x} y={520} width={410} height={190} rx={22} fill="#eef7f6" stroke={TEAL_S} strokeWidth={5} />
							<Sx x={x + 28} y={598} text={ls[0]} size={44} color={TEAL_T} weight={800} at={-1000} />
							<Sx x={x + 28} y={666} text={ls[1]} size={40} color={INK} weight={800} at={-1000} />
						</g>
					);
				})}
				<Sx x={96} y={800} text="masses given? start at step 2" size={40} color={AMB_T} weight={800} at={K15.masses} />
			</Fade>
			<g opacity={feIn} transform={`translate(${(1 - feIn) * -60},0)`}>
				<g transform="translate(96,420) scale(1.18) translate(-96,-420)"><FePanel x={96} y={420} bar={f >= K15.seventy ? bar : 0} /></g>
			</g>
			{/* between "iron oxide" and "react": the count against the mass (gone before the final frame) */}
			<Fade at={K15.seventy} out={K15.ratios - 10} d={14}>
				<Rich x={760} y={500} segs={[{t: 'iron: ', c: INK}, {t: '70% of the mass', c: AMB_T}]} size={52} />
				<Rich x={760} y={590} segs={[{t: 'atoms: ', c: INK}, {t: '2 Fe : 3 O', c: TEAL_T}]} size={52} at={K15.combine} />
			</Fade>
			<Fade at={K15.join} out={K15.ratios - 10} d={14}>
				<Write x={760} y={720} text="atoms join by count, not by mass" at={K15.join} size={60} color={TEAL_T} />
			</Fade>
			<Fade at={K15.combine} out={K15.ratios - 10} d={14}>
				{(['Fe', 'Fe', 'O', 'O', 'O'] as const).map((el, i) => <ETile key={i} el={el} x={760 + i * 124} y={770} s={110} />)}
				<Sx x={1400} y={845} text="2 : 3 by count" size={48} color={TEAL_T} weight={800} at={-1000} />
			</Fade>
			<FinalBoard eqClip={eqClip} c1={prog(f, K15.eq, 12)} c2={prog(f, K15.why, 12)} next={prog(f, K15.ratios, 12)} />
			{void K15.look}{void K15.combine}{void K15.join}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Empirical: ', c: AMB_T}, {t: 'simplest whole-number ratio. '}, {t: 'Molecular: ', c: TEAL_T}, {t: 'actual atoms per molecule.'}],
	[{t: "Equal masses aren't equal counts: compare "}, {t: 'moles', c: TEAL_T}, {t: ' (n = m ÷ MM).'}],
	[{t: 'Assume 100 g; g → mol; ÷ smallest; '}, {t: '.5, .33, .25 → × 2, 3, 4', c: AMB_T}, {t: '.'}],
	[{t: 'Round only when within 0.05 of a whole number.'}],
	[{t: 'Molecular MM ÷ empirical MM = whole-number multiplier for each subscript.'}],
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
				<Fade at={6}><MemoryCard x={96} y={690} w={1728} size={54} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

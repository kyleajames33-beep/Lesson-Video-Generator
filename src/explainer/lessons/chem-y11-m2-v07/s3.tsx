// Y11 Chem M2 V07 scenes 11 to 16: two HSC-style attempts (the whole card with its picture from the first frame: the
// aluminium sample; the copper foil; ring full from "Pause here", 10 s countdown), brief feedback (navy givens strip,
// the bridge icon above the rows, green-ticked framed answers, one red crossed slip each), the conclusion and handoff
// (memory card, the "in plenty" chip that cracks, then the final frame: ribbon 10.0 g Mg, gas jar 4.0 g O2, oxide dish
// ? g MgO, the equation, the bridge icon, "which runs out first?" and the "Next" chip; chem-y11-m2-v08 opens on it)
// and the key notes with the memory card, which cross-fade back to the final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {AL, CU_FOIL, DISH, GASJAR, K, RIBBON, dur, hold, ph, pw} from './common';
import {
	AMB_S, AMB_T, Bridge, BridgeIcon, Card, Chip, Fade, Framed, Givens, INK, NAVY_T, PauseHoldR, Plate, QTag, RED_T, Rich, SVG, StrikeLine, Sx, TEAL_T, Write, prog,
} from './parts';
import type {Seg} from './parts';
import {EqMg, MemCard} from './s1';

const Q: React.FC<{lines: Seg[][]; y0?: number; lh?: number}> = ({lines, y0 = 300, lh = 70}) => <>{lines.map((l, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={l} size={38} weight={700} />)}</>;

// ---------- 11. attempt 1 ----------
const K11 = K('attempt-1', {turn: 'Your turn', pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={[[{t: 'Aluminium burns in excess oxygen:'}], [{t: '4Al(s) + 3O_2(g) → 2Al_2O_3(s)'}], [{t: 'Calculate the mass of aluminium oxide formed'}], [{t: 'when 8.10 g of aluminium burns completely.'}], [{t: '(Al = 26.98, O = 16.00)'}], [{t: '(3 marks)'}]]} />
		<Plate p={AL} x={1290} y={300} h={ph(AL, 460)} />
		<PauseHoldR h={hold('attempt-1')} at={K11.pause} x={140} y={936} cx={1520} cy={720} />
		{void K11.turn}
	</SVG>
);

// ---------- 12. feedback 1 ----------
const K12 = K('feedback-1', {eight: 'Eight point one zero', al: 'Aluminium to aluminium', halve: 'so halve it', times: 'Times one hundred', fifteen: 'fifteen point three', skip: 'Skipping the ratio', answer: 'right answer'});
export const SceneFeedback1: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Your turn" at={-1000} size={60} color={INK} cps={40} />
		<BridgeIcon lit={[0, 1, 2]} />
		<Givens segs={[{t: '8.10 g Al   |   4Al + 3O_2 → 2Al_2O_3   |   Al = 26.98, O = 16.00   |   oxygen in excess'}]} />
		<Rich x={96} y={350} segs={[{t: 'n(Al) = 8.10 ÷ 26.98 = '}, {t: '0.300 mol', c: TEAL_T}]} size={46} at={K12.eight} />
		<Rich x={96} y={440} segs={[{t: 'Al : Al_2O_3 = 4 : 2 → n(Al_2O_3) = 0.300 '}, {t: '× 2 ÷ 4', c: TEAL_T}, {t: ' = '}, {t: '0.150 mol', c: TEAL_T}]} size={46} at={K12.al} />
		<Write x={1300} y={350} text="4 : 2, so halve" at={K12.halve} size={50} color={TEAL_T} />
		<Rich x={96} y={530} segs={[{t: 'MM(Al_2O_3) = 2(26.98) + 3(16.00) = 101.96 g mol^{−1}'}]} size={46} at={K12.times - 30} />
		<Rich x={96} y={620} segs={[{t: 'm = 0.150 × 101.96 = '}, {t: '15.3 g', c: AMB_T}]} size={46} at={K12.times} />
		<Framed x={96} y={750} segs={[{t: 'm(Al_2O_3) = '}, {t: '15.3 g', c: AMB_T}]} at={K12.fifteen} size={56} />
		<Chip x={96} y={800} segs={[{t: '30.6 g (ratio skipped)'}]} at={K12.skip} size={40} color={RED_T} strike={K12.answer - 10} />
		<Write x={640} y={850} text="double: ratio skipped" at={K12.answer - 4} size={48} color={RED_T} />
		<Plate p={AL} x={1380} y={560} h={ph(AL, 420)} />
	</SVG>
);

// ---------- 13. attempt 2 ----------
const K13 = K('attempt-2', {last: 'Last one', pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one, backwards" at={0} size={60} color={INK} cps={40} />
		<QTag />
		<Card h={700} />
		<Q lines={[[{t: 'Copper reacts with excess silver nitrate solution:'}], [{t: 'Cu(s) + 2AgNO_3(aq) → Cu(NO_3)_2(aq) + 2Ag(s)'}], [{t: 'Calculate the mass of copper needed to'}], [{t: 'deposit 10.8 g of silver.'}], [{t: '(Cu = 63.55, Ag = 107.9)'}], [{t: '(3 marks)'}]]} />
		<Plate p={CU_FOIL} x={1340} y={330} h={ph(CU_FOIL, 440)} />
		<PauseHoldR h={hold('attempt-2')} at={K13.pause} x={140} y={936} cx={1520} cy={760} />
		{void K13.last}
	</SVG>
);

// ---------- 14. feedback 2 ----------
const K14 = K('feedback-2', {ten: 'Ten point eight', copper: 'Copper to silver', half: 'half of that', times: 'Times sixty-three', three: 'three point one eight', doubling: 'Doubling instead', down: 'upside down'});
export const SceneFeedback2: React.FC = () => (
	<SVG>
		<Write x={96} y={150} text="Last one, backwards" at={-1000} size={60} color={INK} cps={40} />
		<BridgeIcon lit={[0, 1, 2]} />
		<Givens segs={[{t: '10.8 g Ag to deposit   |   Cu + 2AgNO_3 → Cu(NO_3)_2 + 2Ag   |   Cu = 63.55, Ag = 107.9'}]} />
		<Rich x={96} y={350} segs={[{t: 'n(Ag) = 10.8 ÷ 107.9 = '}, {t: '0.100 mol', c: TEAL_T}]} size={46} at={K14.ten} />
		<Rich x={96} y={440} segs={[{t: 'Cu : Ag = 1 : 2 → n(Cu) = 0.100 '}, {t: '× 1 ÷ 2', c: TEAL_T}, {t: ' = '}, {t: '0.0500 mol', c: TEAL_T}]} size={46} at={K14.copper} />
		<Write x={1300} y={350} text="1 : 2, so halve" at={K14.half} size={50} color={TEAL_T} />
		<Rich x={96} y={530} segs={[{t: 'm(Cu) = 0.0500 × 63.55 = '}, {t: '3.18 g', c: AMB_T}]} size={46} at={K14.times} />
		<Framed x={96} y={660} segs={[{t: 'm(Cu) = '}, {t: '3.18 g', c: AMB_T}]} at={K14.three} size={56} />
		<Chip x={96} y={720} segs={[{t: '12.7 g (× 2, ratio upside down)'}]} at={K14.doubling} size={40} color={RED_T} strike={K14.down - 10} />
		<Write x={820} y={770} text="upside down" at={K14.down - 4} size={50} color={RED_T} />
		<Chip x={96} y={830} segs={[{t: 'n(wanted) = n(given) × coeff(wanted) ÷ coeff(given)'}]} at={K14.down} size={38} color={TEAL_T} fill="#eef7f6" />
		<Plate p={CU_FOIL} x={1380} y={480} h={ph(CU_FOIL, 420)} />
	</SVG>
);

// ---------- 15. conclusion and handoff (final frame; chem-y11-m2-v08 opens on it) ----------
export const NEXT7 = 'Next: Which reactant limits how much product can form?';
/** Final-frame geometry, exported for chem-y11-m2-v08's opening. */
export const HF7 = {rib: {x: 96, y: 430, w: 500}, jar: {x: 640, y: 360, h: 420}, dish: {x: 990, y: 390, w: 560}, eq: {cx: 760, y: 290, size: 72}};
export const jarCx = () => HF7.jar.x + pw(GASJAR, HF7.jar.h) / 2;
/** The final board; each part takes its own opacity (all 1 in the final frame). */
export const FinalBoard7: React.FC<{rib?: number; jar?: number; jarChip?: number; dish?: number; eq?: number; which?: number; next?: number; icon?: boolean}> = ({rib = 1, jar = 1, jarChip = 1, dish = 1, eq = 1, which = 1, next = 1, icon = true}) => (
	<>
		<g opacity={eq}><EqMg x={HF7.eq.cx} y={HF7.eq.y} size={HF7.eq.size} anchor="middle" /></g>
		<g opacity={rib}>
			<Plate p={RIBBON} x={HF7.rib.x} y={HF7.rib.y} h={ph(RIBBON, HF7.rib.w)} />
			<Chip x={HF7.rib.x + HF7.rib.w / 2} y={750} segs={[{t: '10.0 g Mg'}]} at={-1000} size={44} color={AMB_T} anchor="middle" />
		</g>
		<g opacity={jar}>
			<Plate p={GASJAR} x={HF7.jar.x} y={HF7.jar.y} h={HF7.jar.h} />
			<g opacity={jarChip}><Chip x={jarCx()} y={790} segs={[{t: '4.0 g O_2'}]} at={-1000} size={44} color={AMB_T} anchor="middle" /></g>
		</g>
		<g opacity={dish}>
			<path d="M860,580 L970,580 M946,560 L972,580 L946,600" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
			<Plate p={DISH} x={HF7.dish.x} y={HF7.dish.y} h={ph(DISH, HF7.dish.w)} />
			<Chip x={HF7.dish.x + HF7.dish.w / 2} y={780} segs={[{t: '? g MgO'}]} at={-1000} size={44} color={AMB_T} anchor="middle" />
		</g>
		{icon ? <BridgeIcon lit={[0, 1, 2]} /> : null}
		<g opacity={which}>
			<Sx x={1600} y={470} text="uses" size={40} color={TEAL_T} weight={800} at={-1000} />
			<Sx x={1600} y={530} text="2 Mg : 1 O₂" size={48} color={TEAL_T} weight={800} at={-1000} />
			<Sx x={1600} y={585} text="by moles" size={40} color={TEAL_T} weight={800} at={-1000} />
		</g>
		<g opacity={which}><Chip x={1824} y={240} segs={[{t: 'which runs out first?'}]} at={-1000} size={48} color={AMB_T} anchor="end" hand fill="#fdf1dc" /></g>
		<g opacity={next}><Chip x={960} y={860} segs={[{t: NEXT7}]} at={-1000} size={38} color={NAVY_T} anchor="middle" /></g>
	</>
);
const K15 = K('conclusion-handoff', {cross: 'cross through moles', mass: 'mass to moles', ratio: 'the mole ratio', back: 'then moles to mass', each: 'each answer assumed', plenty: 'came in plenty', doesnt: "if it doesn't", ten: 'Ten point zero grams', four: 'four point zero grams', run: 'run out first', which: 'Which reactant limits', form: 'product can form'});
export const SceneConclusion: React.FC = () => {
	const f = useCurrentFrame();
	const clear = K15.ten - 6;
	const crack = prog(f, K15.doesnt, 10);
	return (
		<SVG>
			<Fade at={-1000} out={clear} d={14}>
				<Write x={96} y={150} text="Through moles, every time" at={-1000} size={60} color={INK} cps={40} />
				<MemCard x={96} y={200} w={1728} size={72} at={[K15.mass, K15.mass + 20, K15.mass + 40]} />
				<Rich x={96} y={560} segs={[{t: 'g ÷ g mol^{−1} = mol', c: TEAL_T}, {t: '        '}, {t: 'mol × g mol^{−1} = g', c: AMB_T}]} size={52} at={K15.cross + 20} />
				<Fade at={K15.mass - 6} out={K15.each - 14}>
					<Bridge g={{x: 240, y: 820, w: 1400, s: 0.74}} banks={[[{t: 'mass of given (g)'}], [{t: 'mass of wanted (g)'}]]} spans={[K15.mass, K15.ratio, K15.back]} lit={f >= K15.back ? 2 : f >= K15.ratio ? 1 : f >= K15.mass ? 0 : -1} />
				</Fade>
				<Chip x={96} y={620} segs={[{t: 'assumes: the other reactant is in plenty'}]} at={K15.each} size={56} color={NAVY_T} fill="#eef2fa" />
				<path d="M820,618 L800,664 L832,688 L806,736" fill="none" stroke={RED_T} strokeWidth={7} strokeLinecap="round" opacity={crack} />
				<Write x={96} y={850} text="but what if it doesn't?" at={K15.doesnt} size={72} color={RED_T} />
			</Fade>
			<FinalBoard7 rib={prog(f, clear, 14)} jar={prog(f, clear, 14)} jarChip={prog(f, K15.four, 14)} dish={prog(f, clear, 14)} eq={prog(f, clear, 14)} which={prog(f, K15.run - 6, 12)} next={prog(f, K15.form, 12)} />
			{void K15.plenty}{void K15.which}{void StrikeLine}{void AMB_S}
		</SVG>
	);
};

// ---------- 16. key notes ----------
const NOTE_SIZE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Never mass to mass: '}, {t: 'coefficients are mole ratios', c: TEAL_T}, {t: '.'}],
	[{t: 'n(given) = m ÷ MM; '}, {t: 'n(wanted) = n(given) × coeff(wanted) ÷ coeff(given)', c: TEAL_T}, {t: '; m = n × MM'}],
	[{t: 'Use the formula in the equation ('}, {t: 'O_2 = 32.00', c: AMB_T}, {t: ', not 16.00).'}],
	[{t: 'Check: mass of reactants used = mass of products.'}],
	[{t: 'Theoretical mass assumes the other reactant is in plenty.', c: NAVY_T}],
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
				<Fade at={6}><MemCard x={96} y={690} w={1100} size={54} /></Fade>
				<Fade at={6}><BridgeIcon x={1310} y={800} lit={[0, 1, 2]} /></Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('conclusion-handoff') - 1}><SceneConclusion /></Freeze></Fade> : null}
		</SVG>
	);
};

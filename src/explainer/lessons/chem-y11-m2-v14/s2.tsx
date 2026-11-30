// Y11 Chem M2 V14 scenes 6 to 9: known to moles, then the ratio (the bridge strip, the equation, grouped givens, three
// rows); the unknown's own volume (the burette with its titre, the crossed aliquot volume, the framed 0.2134, the label);
// the classic slip and the pattern (the bridge strip as hero, the crossed half answer, the memory card); rinse rules
// (the pipette lens losing a token, the titre bars, the arrow chain, the cards; the wet conical flask keeps ten tokens).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {EqBox} from '../chem-y11-m2-v13/final';
import {CASE, CFLASK, K} from './common';
import type {PDef} from './common';
import {
	AMB_T, Bridge, Burette, Chip, CONC_C, ErrCard, Fade, FlaskSt, Framed, GaugeTR, HEAD14, INK, LOW_C, LabelCard, Lens, MOL_C, MemCard14, NAVY_T, PB, PenArrow, PenRing, RED_T, Rich,
	Sx, SVG, Tag, TickMark, TokenMatch, VOL_C, Write, Beaker, bkm, prog, smooth,
} from './parts';

// ---------- 6. known to moles, then the ratio ----------
const K6 = K('known-ratio', {now: 'Now four steps', one: 'One, the balanced', onetwo: 'is one to', two: 'Two, the moles', neq: 'n equals c', which: 'which is two', three: 'Three, the ratio', twice: 'Twice that is'});
export const SceneKnown: React.FC = () => {
	const f = useCurrentFrame();
	const lit = f < K6.two ? 1 : f < K6.which ? 2 : f < K6.twice ? 2 : 3;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Bridge x={96} y={196} w={1340} size={34} lit={f < K6.one ? 0 : lit} at={K6.now} />
			<EqBox />
			<Chip x={1480} y={370} segs={[{t: 'find c(HCl)', c: CONC_C}]} at={0} size={40} color={CONC_C} />
			<rect x={96} y={380} width={1340} height={130} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
			<Rich x={118} y={432} segs={[{t: 'Na_2CO_3: c = 0.1003 mol L^{−1}, V = 20.00 mL = 0.02000 L (pipette)', c: NAVY_T}]} size={32} weight={700} />
			<Rich x={118} y={484} segs={[{t: 'HCl: V = 18.80 mL = 0.01880 L (titre)', c: NAVY_T}]} size={32} weight={700} />
			<Rich x={96} y={610} segs={[{t: 'Na_2CO_3 : HCl = 1 : 2'}]} size={f < K6.two ? 48 : 36} at={K6.onetwo} />
			<PenRing cx={f < K6.two ? 548 : 418} cy={f < K6.two ? 594 : 598} rx={30} ry={34} at={K6.onetwo + 8} color={LOW_C} />
			<Rich x={96} y={720} segs={[{t: 'n(Na_2CO_3) = 0.1003 × 0.02000 = '}, {t: '2.006 × 10^{−3} mol', c: MOL_C, at: K6.which}]} size={f < K6.twice ? 48 : 36} at={K6.neq} />
			<Tag x={1060} y={780} t="the solution we know" at={K6.neq + 10} color={MOL_C} size={40} />
			<Framed x={86} y={850} segs={[{t: 'n(HCl) = 2.006 × 10^{−3} × 2 = '}, {t: '4.012 × 10^{−3} mol', c: MOL_C}]} at={K6.twice} size={48} />
			<Tag x={1060} y={930} t="× 2 (the ratio)" at={K6.twice + 10} color={LOW_C} size={40} />
			<Burette tx={1650} ty={880} bh={420} reading={19.3} />
			{void K6.three}{void CASE}
		</SVG>
	);
};

// ---------- 7. the unknown's own volume ----------
const K7 = K('unknown-volume', {four: 'Four, that acid', titre: 'the titre', not: "Not the aliquot's", c: 'c equals n', is: 'is zero point two', about: 'About zero point', figures: 'four significant figures'});
export const SceneUnknown: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Bridge x={96} y={196} w={1340} size={34} lit={f < K7.is ? 3 : 4} at={-1000} />
			<Burette tx={300} ty={640} bh={400} reading={19.3} bench={890} />
			<FlaskSt cx={300} bottom={890} h={230} s={{orange: 1}} />
			<Rich x={560} y={400} segs={[{t: 'V(HCl) = 18.80 mL = '}, {t: '0.01880 L', c: VOL_C}]} size={48} at={K7.four} />
			<PenArrow a={[312, 600]} b={[550, 400]} at={K7.four + 6} color={VOL_C} bend={-0.25} />
			<Tag x={560} y={470} t="from the burette: the titre" at={K7.titre} color={VOL_C} size={40} />
			<Rich x={560} y={570} segs={[{t: 'c = 4.012 × 10^{−3} ÷ 0.02000 L'}]} size={40} at={K7.not} />
			<line x1={552} y1={578} x2={1180} y2={546} stroke={RED_T} strokeWidth={7} strokeLinecap="round" opacity={prog(f, K7.not + 14, 8)} />
			<Tag x={1200} y={570} t="that volume is the carbonate's" at={K7.not + 16} color={RED_T} size={38} />
			<Rich x={560} y={690} segs={[{t: 'c(HCl) = n ÷ V = 4.012 × 10^{−3} ÷ 0.01880'}]} size={48} at={K7.c} out={K7.is} />
			<Framed x={550} y={690} segs={[{t: 'c(HCl) = 4.012 × 10^{−3} ÷ 0.01880 = '}, {t: '0.2134 mol L^{−1}', c: CONC_C}]} at={K7.is} size={48} />
			<LabelCard x={560} y={770} w={480} lines={[[{t: 'HCl(aq) '}, {t: '0.2134 mol L^{−1}', c: CONC_C}]]} at={K7.about} size={36} />
			<TickMark x={1070} y={810} at={K7.about + 10} s={1.1} />
			<Tag x={1120} y={830} t="4 significant figures" at={K7.figures} color={CONC_C} size={44} />
			<Beaker m={bkm(1660, 900, 330)} lv={1100} />
		</SVG>
	);
};

// ---------- 8. the classic slip, and the pattern ----------
const K8 = K('slip-pattern', {skip: 'Skip the ratio', half: 'exactly half', classic: "That's the classic", pattern: 'So the pattern', known: 'known to moles', ratio: 'ratio, unknown', start: 'Start with n', use: 'use the balanced', divide: 'then divide by'});
export const ScenePattern: React.FC = () => {
	const f = useCurrentFrame();
	const lit = f < K8.known ? 0 : f < K8.ratio ? 2 : f < K8.ratio + 12 ? 3 : 4;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Chip x={96} y={210} segs={[{t: 'skip the ratio: 2.006 × 10^{−3} ÷ 0.01880 = 0.1067'}]} at={0} size={40} color={RED_T} strike={K8.half} />
			<Tag x={96} y={350} t="exactly half: ratio skipped" at={K8.half + 6} color={RED_T} size={44} />
			<Rich x={760} y={350} segs={[{t: '0.1067 × 2 = '}, {t: '0.2134 mol L^{−1}', c: CONC_C}]} size={44} at={K8.half + 10} />
			<Bridge x={96} y={420} w={1728} size={52} lit={lit} at={0} sub={[null, 'n = cV', '× 2', 'c = n ÷ V']} subAt={[0, K8.start, K8.use, K8.divide]} />
			<MemCard14 x={96} y={740} w={1728} h={160} size={64} at={K8.pattern} atA={K8.known} />
			{void K8.classic}
		</SVG>
	);
};

// ---------- 9. rinse rules, and which way errors push ----------
const K9 = K('rinse-errors', {rules: 'The rinsing rules', pip: 'The pipette is', water: 'water left inside', fewer: 'fewer moles of', then: 'Then less acid', smaller: 'titre is smaller', high: 'too high', but: 'But the conical', wet: 'wet with distilled', fixed: 'already fixed the', no: 'No effect'});
export const SceneRinse: React.FC = () => {
	const f = useCurrentFrame();
	const lose = prog(f, K9.fewer, 20);
	const short = smooth(prog(f, K9.smaller, 20));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD14} size={56} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Sx x={140} y={250} text="aliquot from a water-rinsed pipette" size={32} color={INK} weight={800} at={0} />
			<Write x={700} y={300} text="rinse rules, as for dilution" at={0} size={44} color={INK} />
			<Lens cx={380} cy={510} r={220} o={1} fill="#eef6fc">
				<rect x={160} y={600} width={440} height={140} fill="#f6fbff" opacity={prog(f, K9.water, 14)} />
				<TokenMatch x={200} y={380} w={360} h={200} n={lose > 0.5 ? 9 : 10} paired={0} r={26} />
			</Lens>
			<Tag x={140} y={780} t="water inside: 9 tokens, not 10" at={K9.fewer} color={LOW_C} size={40} />
			<Sx x={700} y={380} text="titre" size={34} color={VOL_C} weight={800} at={K9.then} />
			<g opacity={prog(f, K9.then, 12)}>
				<rect x={700} y={400} width={560} height={50} rx={8} fill="#cfe0f6" stroke={VOL_C} strokeWidth={3} />
				<Sx x={712} y={438} text="correct: 18.80 mL" size={32} color={VOL_C} weight={800} at={-1000} />
				<rect x={700} y={470} width={560 - 70 * short} height={50} rx={8} fill="#fbefd9" stroke={AMB_T} strokeWidth={3} />
				<Sx x={712} y={508} text="water-rinsed pipette: smaller" size={32} color={AMB_T} weight={800} at={-1000} />
			</g>
			<Rich x={700} y={600} segs={[{t: 'n(carbonate) ↓ → titre ↓ → c(HCl) ↑', c: AMB_T}]} size={40} at={K9.smaller} />
			<ErrCard x={700} y={640} w={620} text="pipette rinsed with water → c(HCl) too high" color={AMB_T} at={K9.high} size={30} />
			<Tag x={700} y={760} t="fewer moles in, smaller titre" at={K9.high + 8} color={AMB_T} size={38} />
			<g>
				<PB p={CFLASK as unknown as PDef} cx={1560} bottom={700} h={300} />
				<rect x={1470} y={640} width={180} height={40} rx={10} fill="#dcecf8" opacity={0.7 * prog(f, K9.wet, 14)} />
				<TokenMatch x={1440} y={560} w={240} h={70} n={10} paired={0} r={12} />
				<Sx x={1560} y={745} text="wet conical flask" size={32} color={INK} anchor="middle" weight={800} at={K9.but} />
			</g>
			<Tag x={1380} y={800} t="moles already fixed" at={K9.fixed} color={INK} size={38} />
			<ErrCard x={1360} y={830} w={460} text="flask wet: no effect" color={INK} at={K9.fixed + 30} size={30} />
			<Sx x={700} y={900} text="burette: see the next question" size={28} color={INK} weight={700} at={K9.no} />
			{void K9.rules}{void Fade}{void MOL_C}{void CASE}
		</SVG>
	);
};

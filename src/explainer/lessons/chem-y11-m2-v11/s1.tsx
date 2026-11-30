// Y11 Chem M2 V11 scenes 1 to 5: three labels (opens on chem-y11-m2-v10's real final frame, imported read-only: the
// saline and 0.154 mol L^-1 cards; a third, 9.0 g L^-1, joins); one solution, three descriptions (the cards become
// rungs joined by "=", each with what it is for); grams per litre to moles per litre (a 1 L box of Na+ and Cl- ions
// over the beaker; 9.0 g through a "divide by 58.44" gate becomes 0.154 mol; the units cancel); percent (w/v) (ten
// 100 mL tiles of 0.9 g fill the litre; the w/v basis ringed, w/w and v/v named); milligrams and ppm (the litre as a
// fine grid of about a million milligrams, one lit; the dilute-water condition).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ASK10, BEAK10, CARD1, CARD2, NextChip10, V10Final, V10_HEAD} from '../chem-y11-m2-v10/final';
import {BAL, BK_CLEAR, K, NACL, SALT, hold, pw} from './common';
import {
	AMB_S, AMB_T, Chip, CONC_T, Countdown, Fade, Framed, GOLD_T, GUIDE_T, INK, Ion, LabelCard, MOL_T, PAPER, PB, PCT_S, PCT_T, PenArrow, PenRing, Plate, RED_T, Rich, Sx,
	SVG, TEAL_S, Tag, TickMark, UnitsRow, VOL_T, Write, lerp, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';

export const HEAD11 = 'Comparing concentration units';
export const CARD3: {x: number; y: number; w: number; lines: Seg[][]} = {x: 640, y: 640, w: 640, lines: [[{t: 'sodium chloride solution:'}], [{t: '9.0 g L^{−1}', c: AMB_T}]]};
/** Scene 1's enlarged layout (the v10 cards move here in the first second). */
export const C1N = {...CARD1, x: 640, y: 240, w: 640};
export const C2N = {...CARD2, x: 640, y: 440, w: 640};
const CS = 44;

// ---------- 1. three labels ----------
const K1 = K('three-labels', {saline: 'saline at zero point', mol: 'zero point one five four', third: "Let's add a third", nine: 'nine point zero grams', three: 'Three different numbers', units: 'three different units', conc: 'most concentrated'});
/** A pen underline under part of a label card's second line. */
const UnderL: React.FC<{card: typeof CARD1; pre: string; seg: string; at: number; color: string}> = ({card, pre, seg, at, color}) => {
	const size = CS;
	const f = useCurrentFrame();
	const p = prog(f, at, 14);
	if (p <= 0.01) return null;
	const x0 = card.x + 24 + richW([{t: pre}], size), w = richW([{t: seg}], size);
	const y = card.y + size * 1.25 + size * 1.35 + 12;
	return <path d={`M${x0},${y} q${w / 2},${8} ${w * p},0`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />;
};
export const SceneThreeLabels: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('three-labels');
	const pulse = (at: number) => 1 + 0.05 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - at) / 20)));
	const u = smooth(prog(f, 6, 30));
	const c1 = {...CARD1, x: lerp(CARD1.x, C1N.x, u), y: lerp(CARD1.y, C1N.y, u), w: lerp(CARD1.w, C1N.w, u)};
	const c2 = {...CARD2, x: lerp(CARD2.x, C2N.x, u), y: lerp(CARD2.y, C2N.y, u), w: lerp(CARD2.w, C2N.w, u)};
	const cs = lerp(40, CS, u);
	return (
		<SVG>
			{/* chem-y11-m2-v10's final frame: the Next chip and the amber question leave; the heading changes */}
			<g opacity={1 - prog(f, 0, 18)}><NextChip10 /></g>
			<g opacity={1 - prog(f, 0, 18)}><Chip x={1190} y={660} segs={ASK10} at={-1000} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" /></g>
			<g opacity={1 - prog(f, K1.three, 14)}><Sx x={96} y={150} text={V10_HEAD} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD11} at={K1.three + 14} size={60} color={INK} cps={40} />
			<PB p={BK_CLEAR} cx={lerp(BEAK10.cx, 330, u)} bottom={lerp(BEAK10.bottom, 900, u)} h={lerp(BEAK10.h, 540, u)} />
			<g transform={`translate(${CARD1.x + CARD1.w / 2},${CARD1.y + 70}) scale(${pulse(K1.saline)}) translate(${-(CARD1.x + CARD1.w / 2)},${-(CARD1.y + 70)})`}>
				<LabelCard x={c1.x} y={c1.y} w={c1.w} lines={CARD1.lines} size={cs} />
			</g>
			<g transform={`translate(${CARD2.x + CARD2.w / 2},${CARD2.y + 70}) scale(${pulse(K1.mol)}) translate(${-(CARD2.x + CARD2.w / 2)},${-(CARD2.y + 70)})`}>
				<LabelCard x={c2.x} y={c2.y} w={c2.w} lines={CARD2.lines} size={cs} />
			</g>
			<LabelCard x={CARD3.x} y={CARD3.y} w={CARD3.w} lines={CARD3.lines} at={K1.nine} size={CS} />
			<UnderL card={C1N} pre="sodium chloride " seg="0.9% (w/v)" at={K1.units} color={PCT_S} />
			<UnderL card={C2N} pre="" seg="0.154 mol L^{−1}" at={K1.units + 8} color={TEAL_S} />
			<UnderL card={CARD3} pre="" seg="9.0 g L^{−1}" at={K1.units + 16} color={AMB_S} />
			<Chip x={1380} y={260} segs={[{t: '0.9%', c: PCT_T}]} at={K1.conc} size={44} />
			<Chip x={1380} y={460} segs={[{t: '0.154 mol L^{−1}', c: MOL_T}]} at={K1.conc + 4} size={44} />
			<Chip x={1380} y={660} segs={[{t: '9.0 g L^{−1}', c: AMB_T}]} at={K1.conc + 8} size={44} />
			<Tag x={1380} y={820} t="which is strongest?" at={K1.conc + 12} color={INK} size={44} />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1520} y={900} r={56} /> : null}
			{void K1.third}{void V10Final}
		</SVG>
	);
};

// ---------- 2. one solution, three descriptions ----------
const K2 = K('same-solution', {same: 'all the same solution', each: 'Each unit answers', counts: 'counts particles', weigh: 'how much solid to weigh', labels: 'handy on labels', ppm: 'parts per million', skill: 'So the skill', reason: 'has a reason'});
const ROWS2: {segs: Seg[]; y: number}[] = [
	{segs: [{t: '0.9% (w/v)', c: PCT_T}], y: 230},
	{segs: [{t: '9.0 g L^{−1}', c: AMB_T}], y: 380},
	{segs: [{t: '0.154 mol L^{−1}', c: CONC_T}], y: 530},
	{segs: [{t: '9000 mg L^{−1} ≈ 9000 ppm', c: GOLD_T}], y: 680},
];
export const SceneSame: React.FC = () => {
	const f = useCurrentFrame();
	const m = smooth(prog(f, K2.same, 24));
	const bw = pw(BAL, 130) * 0.0 + 186;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD11} size={60} color={INK} hand weight={700} at={-1000} />
			<PB p={BK_CLEAR} cx={lerp(330, 280, m)} bottom={lerp(900, 880, m)} h={lerp(540, 420, m)} />
			<g opacity={1 - m}>
				<LabelCard x={C1N.x} y={C1N.y} w={C1N.w} lines={CARD1.lines} size={CS} />
				<LabelCard x={C2N.x} y={C2N.y} w={C2N.w} lines={CARD2.lines} size={CS} />
				<LabelCard x={CARD3.x} y={CARD3.y} w={CARD3.w} lines={CARD3.lines} size={CS} />
			</g>
			{/* one solution, its descriptions stacked as rungs, joined by "=" */}
			{ROWS2.map((r, i) => (
				<g key={i} opacity={i < 3 ? m : prog(f, K2.ppm, 14)}>
					<rect x={600} y={r.y} width={560} height={96} rx={18} fill={PAPER} stroke={INK} strokeWidth={4} />
					<Rich x={630} y={r.y + 64} segs={r.segs} size={44} />
					{i > 0 ? <Sx x={880} y={r.y - 14} text="=" size={56} color={INK} anchor="middle" weight={800} at={-1000} /> : null}
				</g>
			))}
			<Fade at={K2.labels}>
				<rect x={1200} y={244} width={110} height={70} rx={8} fill="#fffaf0" stroke={PCT_S} strokeWidth={4} />
				<line x1={1214} x2={1294} y1={268} y2={268} stroke={PCT_S} strokeWidth={4} />
				<line x1={1214} x2={1270} y1={290} y2={290} stroke={PCT_S} strokeWidth={4} />
				<Tag x={1340} y={292} t="handy on labels" at={K2.labels + 4} color={PCT_T} size={40} />
			</Fade>
			<Fade at={K2.weigh}>
				<Plate p={BAL} x={1196} y={372} h={110 * BAL.box[3] / BAL.box[2] * 1.7} />
				<Tag x={1400} y={442} t="for weighing" at={K2.weigh + 4} color={AMB_T} size={40} />
			</Fade>
			<Fade at={K2.counts}>
				<Ion x={1220} y={560} kind="Na" r={24} /><Ion x={1272} y={590} kind="Cl" r={24} /><Ion x={1320} y={548} kind="Na" r={24} />
				<Tag x={1370} y={592} t="counts particles:" at={K2.counts + 4} color={CONC_T} size={40} />
				<Tag x={1370} y={636} t="for reactions" at={K2.counts + 10} color={CONC_T} size={40} />
			</Fade>
			<Tag x={1200} y={742} t="trace amounts" at={K2.ppm + 10} color={GUIDE_T} size={40} />
			<path d={`M570,${230} q-30,0 -30,30 L540,${746} q0,30 30,30`} fill="none" stroke={CONC_T} strokeWidth={5} opacity={prog(f, K2.reason - 30, 12)} />
			<Tag x={600} y={860} t="same solution, four descriptions" at={K2.reason - 24} color={CONC_T} size={44} />
			{void K2.each}{void K2.skill}{void bw}
		</SVG>
	);
};

// ---------- 3. grams per litre to moles per litre ----------
const K3 = K('grams-to-moles', {mass: 'mass concentration', nine: 'nine point zero grams of sodium', how: 'How many moles', is: 'is zero point one five four moles', litre: 'zero point one five four moles per litre', divide: 'divide by the molar', mult: 'multiply', units: 'The units check'});
const IONS: [number, number, 'Na' | 'Cl'][] = [[150, 560, 'Na'], [205, 600, 'Cl'], [300, 540, 'Cl'], [350, 590, 'Na'], [180, 700, 'Cl'], [240, 740, 'Na'], [330, 690, 'Na'], [390, 730, 'Cl'], [160, 800, 'Na'], [280, 810, 'Cl'], [400, 640, 'Na'], [430, 800, 'Cl']];
export const SceneGramsToMoles: React.FC = () => {
	const f = useCurrentFrame();
	const gate = prog(f, K3.is, 20);
	return (
		<SVG>
			<Write x={96} y={150} text="Grams per litre to moles per litre" at={0} size={60} color={INK} cps={40} />
			<PB p={BK_CLEAR} cx={290} bottom={890} h={470} />
			<rect x={110} y={500} width={360} height={360} rx={10} fill="none" stroke={VOL_T} strokeWidth={5} strokeDasharray="16 10" />
			<Sx x={120} y={488} text="1 L" size={38} color={VOL_T} weight={800} at={-1000} />
			{IONS.map(([x, y, k], i) => <Ion key={i} x={x + Math.sin(f / 30 + i) * 4} y={y + Math.cos(f / 34 + i) * 4} kind={k} r={22} />)}
			<Sx x={110} y={930} text="0.154 mol of NaCl = 0.154 mol of each ion" size={28} color={INK} weight={700} at={-1000} />
			{/* the 9.0 g of sodium chloride each litre holds */}
			<Fade at={K3.nine}>
				<PB p={SALT} cx={1660} bottom={520} h={130} />
				<Sx x={1660} y={556} text="9.0 g NaCl per litre" size={30} color={AMB_T} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<Chip x={600} y={196} segs={[{t: 'mass concentration', c: AMB_T}, {t: ': grams of solute per litre of solution'}]} at={K3.mass} size={36} color={INK} />
			{/* the gate */}
			<Chip x={600} y={300} segs={[{t: '9.0 g NaCl in 1 L'}]} at={K3.nine} size={40} color={AMB_T} fill="#fbefd9" out={K3.is + 10} />
			<Fade at={K3.how}>
				<rect x={1060} y={290} width={300} height={84} rx={14} fill={PAPER} stroke={INK} strokeWidth={4} />
				<Rich x={1210} y={346} segs={[{t: '÷ 58.44 g mol^{−1}'}]} size={36} anchor="middle" />
				<PenArrow a={[1000, 332]} b={[1052, 332]} at={K3.how} color={INK} bend={0} />
				<PenArrow a={[1368, 332]} b={[1420, 332]} at={K3.how + 4} color={INK} bend={0} />
			</Fade>
			<Chip x={lerp(600, 1440, smooth(gate))} y={300} segs={[{t: lerp(0, 1, gate) > 0.5 ? '0.154 mol' : '9.0 g'}]} at={K3.is} size={40} color={gate > 0.5 ? MOL_T : AMB_T} fill={gate > 0.5 ? '#d6eeee' : '#fbefd9'} />
			<Rich x={600} y={470} segs={[{t: 'n = 9.0 ÷ 58.44 = '}, {t: '0.154 mol', c: MOL_T}]} size={46} at={K3.is + 10} />
			<Framed x={590} y={580} segs={[{t: 'c = 0.154 mol ÷ 1.00 L = '}, {t: '0.154 mol L^{−1}', c: CONC_T}]} at={K3.litre} size={46} />
			<Chip x={600} y={640} segs={[{t: 'g L^{−1} → mol L^{−1}: ÷ MM;   back: × MM'}]} at={K3.mult} size={38} color={INK} fill="#fffaf0" />
			<Tag x={1080} y={420} t="÷ 58.44" at={K3.divide} color={AMB_T} size={44} />
			<UnitsRow x={600} y={800} at={K3.units} strike={K3.units + 30} />
			<Tag x={1320} y={800} t="units check" at={K3.units + 40} color={MOL_T} size={44} />
			{void RED_T}{void TickMark}{void PenRing}{void NACL}
		</SVG>
	);
};

// ---------- 4. percent weight per volume ----------
const K4 = K('percent-wv', {so: 'So zero point nine percent', means: 'Percent weight per volume', nine: 'zero point nine grams in each', lots: 'ten lots', thats: "so that's nine point zero", mult: 'multiply by ten', check: "check the label's basis", mass: 'Percent by mass', swap: "can't swap them"});
const BOX4 = {x: 740, y: 220, w: 460, h: 670};
export const ScenePercent: React.FC = () => {
	const f = useCurrentFrame();
	const th = BOX4.h / 10;
	return (
		<SVG>
			<Write x={96} y={150} text="Percent (w/v)" at={0} size={60} color={INK} cps={40} />
			<PB p={BK_CLEAR} cx={1520} bottom={900} h={320} />
			<Sx x={1520} y={940} text="saline: 0.9% (w/v)" size={30} color={PCT_T} anchor="middle" weight={800} at={-1000} />
			<Rich x={96} y={260} segs={[{t: '% (w/v)', c: PCT_T}, {t: ': grams of solute'}]} size={40} at={K4.means} />
			<Rich x={96} y={312} segs={[{t: 'per 100 mL of solution'}]} size={40} at={K4.means + 10} />
			{/* the litre, in ten 100 mL tiles */}
			<rect x={BOX4.x} y={BOX4.y} width={BOX4.w} height={BOX4.h} rx={10} fill="#eef6fc" stroke={VOL_T} strokeWidth={5} />
			<Sx x={BOX4.x + BOX4.w / 2} y={BOX4.y - 16} text="1 L = 1000 mL" size={36} color={VOL_T} anchor="middle" weight={800} at={-1000} />
			{Array.from({length: 10}, (_, i) => {
				const at = i === 0 ? K4.so : K4.lots + (i - 1) * 7;
				const y = BOX4.y + BOX4.h - (i + 1) * th;
				const v = prog(f, at, 10);
				return (
					<g key={i}>
						<line x1={BOX4.x} x2={BOX4.x + BOX4.w} y1={y} y2={y} stroke={VOL_T} strokeWidth={2} strokeDasharray="8 6" />
						{v > 0.01 ? <g opacity={v}>
							<rect x={BOX4.x + 6} y={y + 4} width={BOX4.w - 12} height={th - 8} rx={6} fill="#f6dceb" stroke={PCT_S} strokeWidth={3} />
							<Sx x={BOX4.x + 24} y={y + th * 0.68} text="100 mL" size={28} color={VOL_T} weight={800} at={-1000} />
							<Sx x={BOX4.x + BOX4.w - 24} y={y + th * 0.68} text="0.9 g" size={32} color={AMB_T} anchor="end" weight={800} at={-1000} />
							<Sx x={BOX4.x + BOX4.w + 30} y={y + th * 0.7} text={`${i + 1}`} size={36} color={PCT_T} hand weight={700} at={-1000} />
						</g> : null}
					</g>
				);
			})}
			<Framed x={1260} y={420} segs={[{t: '10 × 0.9 g = '}, {t: '9.0 g in 1 L', c: AMB_T}]} at={K4.thats} size={44} />
			<Chip x={1260} y={500} segs={[{t: '% (w/v) × 10 = g L^{−1}', c: PCT_T}]} at={K4.mult} size={40} color={PCT_S} fill="#fbe9f2" />
			{/* the basis */}
			<LabelCard x={96} y={400} w={600} lines={[[{t: 'saline:'}], [{t: 'sodium chloride 0.9% '}, {t: '(w/v)', c: PCT_T}]]} size={40} />
			<PenRing cx={96 + 24 + richW([{t: 'sodium chloride 0.9% '}], 40) + richW([{t: '(w/v)'}], 40) / 2} cy={400 + 50 + 54 - 14} rx={78} ry={34} at={K4.check} color={PCT_S} />
			<Tag x={96} y={620} t="per 100 mL of solution" at={K4.check + 8} color={PCT_T} size={40} />
			<Chip x={96} y={660} segs={[{t: '% (w/w): g per 100 g of solution'}]} at={K4.mass} size={32} color={INK} />
			<Chip x={96} y={740} segs={[{t: '% (v/v): mL per 100 mL'}]} at={K4.mass + 10} size={32} color={INK} />
			<Tag x={96} y={870} t="different basis: not interchangeable" at={K4.swap} color={RED_T} size={36} />
			{void NACL}{void K4.nine}
		</SVG>
	);
};

// ---------- 5. milligrams and parts per million ----------
const K5 = K('mg-ppm', {mg: 'we use milligrams', thousand: 'A thousand milligrams', litre: ['grams per litre', 2], ppm: 'Parts per million means', kg: 'a thousand grams', million: 'a million milligrams', one: 'one part per million', about: 'about one milligram', shortcut: 'That shortcut', density: 'with a density'});
const G5 = {x: 760, y: 220, w: 480, h: 660, cell: 12};
export const ScenePpm: React.FC = () => {
	const f = useCurrentFrame();
	const lines: React.ReactNode[] = [];
	for (let x = G5.x; x <= G5.x + G5.w; x += G5.cell) lines.push(<line key={'x' + x} x1={x} x2={x} y1={G5.y} y2={G5.y + G5.h} stroke="#9fc3dd" strokeWidth={1} />);
	for (let y = G5.y; y <= G5.y + G5.h; y += G5.cell) lines.push(<line key={'y' + y} x1={G5.x} x2={G5.x + G5.w} y1={y} y2={y} stroke="#9fc3dd" strokeWidth={1} />);
	const cx = G5.x + G5.cell * 23, cy = G5.y + G5.cell * 31;
	return (
		<SVG>
			<Write x={96} y={150} text="Milligrams and parts per million" at={0} size={60} color={INK} cps={40} />
			<rect x={G5.x} y={G5.y} width={G5.w} height={G5.h} fill="#eef6fc" />
			{lines}
			<rect x={G5.x} y={G5.y} width={G5.w} height={G5.h} fill="none" stroke={VOL_T} strokeWidth={5} />
			<Sx x={G5.x + G5.w / 2} y={G5.y - 16} text="1 L of dilute solution" size={36} color={VOL_T} anchor="middle" weight={800} at={-1000} />
			<rect x={cx} y={cy} width={G5.cell} height={G5.cell} fill={AMB_S} opacity={prog(f, K5.million + 10, 10)} />
			<PenRing cx={cx + 6} cy={cy + 6} rx={30} ry={30} at={K5.million + 10} color={AMB_S} />
			<Tag x={cx + 44} y={cy + 16} t="1 mg" at={K5.million + 16} color={AMB_T} size={44} />
			<Sx x={G5.x + G5.w + 30} y={G5.y + 80} text="about 1000 g" size={40} color={AMB_T} weight={800} at={K5.kg} />
			<Sx x={G5.x + G5.w + 30} y={G5.y + 136} text="= 1 000 000 mg" size={40} color={AMB_T} weight={800} at={K5.million} />
			<Sx x={G5.x + G5.w / 2} y={G5.y + G5.h + 40} text="not to scale: a real grid would need 1 000 000 cells" size={28} color={INK} anchor="middle" weight={700} at={K5.million + 20} />
			<PB p={BK_CLEAR} cx={1560} bottom={900} h={300} />
			<Sx x={1560} y={940} text="dilute, mostly water" size={30} color={VOL_T} anchor="middle" weight={800} at={-1000} />
			<Chip x={96} y={240} segs={[{t: '1 g = 1000 mg'}]} at={-1000} size={44} color={AMB_T} fill="#fbefd9" />
			{/* a gram of salt, to picture a milligram as a thousandth of it (leaves before the ppm rows) */}
			<Fade at={K5.mg} out={K5.ppm - 6}>
				<PB p={SALT} cx={290} bottom={600} h={140} />
				<Sx x={290} y={640} text="1 g of salt = 1000 mg" size={32} color={AMB_T} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<Chip x={96} y={340} segs={[{t: 'mg L^{−1} ÷ 1000 = g L^{−1}'}]} at={K5.litre} size={38} color={INK} fill="#fffaf0" />
			<Rich x={96} y={480} segs={[{t: 'ppm', c: GOLD_T}, {t: ' (by mass): g of solute'}]} size={38} at={K5.ppm} />
			<Rich x={96} y={528} segs={[{t: 'per 1 000 000 g of solution'}]} size={38} at={K5.ppm + 10} />
			<Framed x={1300} y={440} segs={[{t: 'mg L^{−1} ≈ ppm', c: GOLD_T}]} at={K5.about} size={50} />
			<Chip x={96} y={640} segs={[{t: 'only for dilute aqueous solutions'}]} at={K5.shortcut} size={36} color={GOLD_T} fill="#fbf3d9" />
			<Chip x={96} y={720} segs={[{t: '(density ≈ 1 g mL^{−1})'}]} at={K5.shortcut + 8} size={36} color={GOLD_T} fill="#fbf3d9" />
			<Tag x={96} y={860} t="≈ only when dilute" at={K5.density} color={GOLD_T} size={44} />
			{void K5.mg}{void K5.one}{void K5.thousand}
		</SVG>
	);
};

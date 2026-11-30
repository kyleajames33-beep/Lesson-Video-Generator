// Y11 Chem M2 V13 scenes 6 to 9: at the bench (a little stock in a clean beaker, the pipette rinsed with stock and
// emptied to waste, drawn up past the line with the filler and let down to it, the line magnifier with the sight line,
// drained into the open flask with the drain-time tag, tip touched to the glass, the tip drop left behind, "blow it
// out" crossed); two rinse rules (the pipette lens: a water film leaves nine drawn dots, not ten; the cards file to
// "lower" and "no effect"; the flask made up with a dropper, stoppered, inverted and labelled); working backwards with
// acid (the rearranged strip, 20.8 mL framed, the safety strip, acid into water); two checks and the memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BK_CLEAR, BOTTLE, GOGGLES, K, VFLASK} from './common';
import {
	AMB_T, Chip, CONC_C, DOT10, DOT_C, Dot, DropFall, Dropper, ErrCard, Fade, Flask, Framed, GaugeTR, Gloss, HEAD13, INK, LOW_C, LabelCard, Lens, MOL_C, MemCard13, NAVY_T, PAPER,
	PB, PenRing, Pip, RED_T, Rich, Stream, Sx, SVG, Tag, TaskW, TickMark, Tray, VOL_C, Beaker, WashBottle, bkm, kf, lerp, prog, rotP, smooth, vfLevel, vfm, washm,
} from './parts';
import {flaskDot} from './s1';

// ---------- 6. doing it at the bench ----------
const K6 = K('bench-pipette', {bench: 'At the bench', rinse: 'Rinse the pipette', notw: 'not water', then: 'Then use a', filler: 'pipette filler', draw: 'draw the stock', fall: 'let it fall', men: 'the meniscus sits', line: 'on the line', drain: 'Let it drain', touch: 'touch the tip', little: 'A little liquid', calib: 'calibrated to deliver', dont: "don't blow it"});
export const SF6 = vfm(200, 900, 500), NF6 = vfm(1420, 900, 520);
export const B6 = bkm(470, 900, 200), W6 = bkm(720, 900, 170);
const LEN6 = 400;
export const SceneBench: React.FC = () => {
	const f = useCurrentFrame();
	const r = K6.rinse, n = K6.notw, d = K6.drain;
	const tipB: [number, number] = [470, 884], tipW: [number, number] = [720, 880], tipN: [number, number] = [1420, NF6.Y(640)];
	const tx = kf(f, [[0, tipB[0]], [r + 90, tipB[0]], [n + 2, tipW[0]], [K6.then, tipW[0]], [K6.then + 22, tipB[0]], [d, tipB[0]], [d + 34, tipN[0]]]);
	const ty = kf(f, [[0, tipB[1]], [r + 90, tipB[1] - 40], [n + 2, tipW[1] - 30], [K6.then, tipW[1]], [K6.then + 22, tipB[1]], [d, tipB[1]], [d + 14, 360], [d + 34, tipN[1]]]);
	const swirl = f > r + 40 && f < r + 86 ? Math.sin((f - r - 40) / 5) * 8 : 0;
	const touch = kf(f, [[K6.touch, 0], [K6.touch + 12, 3], [K6.touch + 40, 3], [K6.touch + 52, 0]]);
	const fill = kf(f, [[0, 0], [r + 10, 0], [r + 40, 0.3], [n + 4, 0.3], [n + 24, 0], [K6.draw, 0], [K6.draw + 50, 0.76], [K6.fall, 0.76], [K6.fall + 44, PIP_AT_LINE], [d + 40, PIP_AT_LINE], [K6.touch - 4, 0.015]]);
	const dots = f > K6.draw + 40 && f < d + 40 ? 10 : 0;
	const lvN = f > d + 40 ? vfLevel(kf(f, [[d + 40, 0], [K6.touch - 4, 0.1]])) : undefined;
	const lens = prog(f, K6.men - 10, 14) * (1 - prog(f, d - 6, 12));
	const lineY = tipB[1] - LEN6 * PIP_AT_LINE;
	const drainT = prog(f, d + 40, 10) * (1 - prog(f, K6.little + 30, 12));
	const sweep = Math.min(1, Math.max(0, (f - d - 40) / Math.max(10, K6.touch - 4 - d - 40)));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Flask m={SF6} lv={vfLevel(1)} stopper="off" />
			<Beaker m={B6} lv={1500} />
			<Beaker m={W6} lv={f > n + 10 ? kf(f, [[n + 10, 1820], [n + 24, 1720]]) : undefined} />
			<Sx x={W6.X(1024)} y={W6.y - 14} text="waste" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={96} y={370} text="a little stock in a clean, dry beaker" size={32} color={INK} weight={700} at={K6.bench} out={K6.notw} />
			<Flask m={NF6} lv={lvN} stopper="off" />
			{f > d + 40 ? DOT10.map((_, i) => {
				const t = smooth(prog(f, d + 44 + i * 4, 14));
				const [fx, fy] = flaskDot(NF6, i, 0);
				return <Dot key={i} x={lerp(tipN[0], fx, t)} y={lerp(tipN[1] - 80, fy, t)} r={9} />;
			}) : null}
			<Pip tx={tx} ty={ty} len={LEN6} fill={fill} dots={dots} drop={f > K6.touch - 6 ? 1 : 0} tilt={swirl + touch} />
			<Gloss x={96} y={196} term="pipette" lines={['calibrated to deliver one volume', '(within a small tolerance)']} at={K6.rinse} color={VOL_C} size={32} />
			<Gloss x={860} y={196} term="pipette filler" lines={['draws the liquid up']} at={K6.filler} color={INK} size={30} />
			<Tag x={96} y={380} t="rinse with stock, not water" at={K6.notw} color={MOL_C} size={44} />
			<Lens cx={1000} cy={470} r={170} to={[tipB[0], lineY]} o={lens} fill="#f6fbff">
				<rect x={960} y={290} width={80} height={360} fill="#bfe0f6" />
				<rect x={960} y={290} width={80} height={180} fill="#f6fbff" />
				<path d="M960,456 Q1000,486 1040,456" fill="none" stroke="#2d6f9c" strokeWidth={5} />
				<line x1={946} x2={1054} y1={470} y2={470} stroke={INK} strokeWidth={6} />
				<rect x={944} y={290} width={16} height={360} fill="#dbe9f2" stroke={INK} strokeWidth={3} />
				<rect x={1040} y={290} width={16} height={360} fill="#dbe9f2" stroke={INK} strokeWidth={3} />
			</Lens>
			<line x1={800} x2={1200} y1={470} y2={470} stroke={VOL_C} strokeWidth={4} strokeDasharray="14 10" opacity={prog(f, K6.line, 10) * lens} />
			<Tag x={1190} y={500} t="bottom of the curve" at={K6.line} out={d} color={VOL_C} size={40} />
			<g opacity={drainT}>
				<circle cx={1640} cy={470} r={44} fill={PAPER} stroke={INK} strokeWidth={4} />
				<line x1={1640} y1={470} x2={1640 + 34 * Math.sin(sweep * 2 * Math.PI)} y2={470 - 34 * Math.cos(sweep * 2 * Math.PI)} stroke={INK} strokeWidth={4} strokeLinecap="round" />
				<Sx x={1196} y={600} text="allow the pipette's stated drain time" size={28} color={INK} weight={700} at={-1000} />
			</g>
			<PenRing cx={tipN[0]} cy={tipN[1] + 10} rx={30} ry={30} at={K6.little} color={MOL_C} />
			<Tag x={1000} y={700} t="left behind: the pipette" at={K6.little + 6} color={MOL_C} size={40} />
			<Tag x={1000} y={750} t="is calibrated for it" at={K6.little + 12} color={MOL_C} size={40} />
			<Chip x={1000} y={790} segs={[{t: 'blow it out'}]} at={K6.calib} size={40} color={INK} strike={K6.dont} />
			<Tag x={1280} y={840} t="don't" at={K6.dont + 6} color={RED_T} size={48} />
			{void K6.then}{void rotP}
		</SVG>
	);
};
const PIP_AT_LINE = 0.68;

// ---------- 7. two rinses, two different rules ----------
const K7 = K('rinse-rules', {why: 'Why rinse the', water: 'If water were', dilute: 'would dilute the', fewer: 'carry fewer moles', lower: 'come out lower', flask: 'The flask is', wet: 'Water left in', anyway: 'mark anyway', then: 'Then make up', dropper: 'with a dropper', stopper: 'stopper the flask', turn: 'turn it over', standard: 'for the standard'});
export const N7 = vfm(1450, 900, 560);
const WB7 = {cx: 1230, bottom: 760, h: 300};
/** Nine dot slots for the water-rinsed aliquot (the top of the bulb holds the water film's share). */
const BULB = {cx: 450, top: 300, bot: 740, rx: 120};
export const SceneRinse: React.FC = () => {
	const f = useCurrentFrame();
	const rise = smooth(prog(f, K7.dilute, K7.fewer - K7.dilute));
	const nDots = rise > 0.05 ? Math.min(9, Math.ceil(rise * 9)) : 0;
	const fileA = smooth(prog(f, K7.lower + 30, 24)), fileB = smooth(prog(f, K7.anyway + 6, 24));
	// scene 6 ends with the aliquot only (0.1); the wash bottle fills to just below the mark, the dropper finishes it
	const fillU = kf(f, [[0, 0], [K7.then - 10, 0], [K7.dropper - 4, 1]]);
	const lv = vfLevel(kf(f, [[0, 0.1], [K7.then - 10, 0.1], [K7.dropper - 4, 0.95], [K7.dropper + 6, 0.95], [K7.stopper - 4, 1]]));
	const wbO = prog(f, K7.then - 28, 12) * (1 - prog(f, K7.dropper, 10));
	const wm7 = washm(WB7.cx, WB7.bottom, WB7.h);
	const jet = f >= K7.then - 10 && f < K7.dropper - 4 ? 1 : 0;
	const sIn = smooth(prog(f, K7.stopper, 20));
	const t = Math.min(1, Math.max(0, (f - K7.turn) / Math.max(20, K7.standard - 6 - K7.turn)));
	const rot = f < K7.turn ? 0 : 90 * (1 - Math.cos(2 * Math.PI * 3 * t));
	const tipY = N7.Y(352) - 12;
	const surfY = lerp(BULB.bot, BULB.top + 40, rise);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Lens cx={450} cy={520} r={260} o={1} fill="#f6fbff">
				<rect x={BULB.cx - 16} y={200} width={32} height={100} fill="#eef6fc" stroke={INK} strokeWidth={3} />
				<rect x={BULB.cx - 16} y={740} width={32} height={100} fill="#eef6fc" stroke={INK} strokeWidth={3} />
				<ellipse cx={BULB.cx} cy={(BULB.top + BULB.bot) / 2} rx={BULB.rx} ry={(BULB.bot - BULB.top) / 2} fill="#eef6fc" stroke={INK} strokeWidth={5} />
				<clipPath id="v13bulb"><ellipse cx={BULB.cx} cy={(BULB.top + BULB.bot) / 2} rx={BULB.rx - 4} ry={(BULB.bot - BULB.top) / 2 - 4} /></clipPath>
				<g clipPath="url(#v13bulb)">
					<rect x={BULB.cx - 130} y={surfY} width={260} height={500} fill="#bfe0f6" />
					<rect x={BULB.cx - 130} y={lerp(BULB.bot - 70, surfY, Math.min(1, rise * 1.2))} width={260} height={70} fill="#f2f9ff" />
					<ellipse cx={BULB.cx} cy={(BULB.top + BULB.bot) / 2} rx={BULB.rx - 10} ry={(BULB.bot - BULB.top) / 2 - 10} fill="none" stroke="#9ccbe9" strokeWidth={12} opacity={1 - rise} />
					{DOT10.slice(0, nDots).map(([u, v], i) => <Dot key={i} x={BULB.cx - 80 + 160 * u} y={lerp(BULB.bot - 30, BULB.top + 60 + (BULB.bot - BULB.top - 120) * v, rise)} r={12} />)}
				</g>
			</Lens>
			<Sx x={190} y={236} text="inside the pipette" size={34} color={INK} weight={800} at={-1000} />
			<Tag x={100} y={830} t="water inside dilutes the stock" at={K7.water} color={LOW_C} size={40} />
			<Rich x={100} y={890} segs={[{t: 'drawn dots: 9, not 10 → n lower → c_2 lower', c: LOW_C}]} size={30} at={K7.fewer} />
			<Tray x={760} y={560} w={380} h={124} label="lower" color={LOW_C} at={0} />
			<Tray x={760} y={700} w={380} h={124} label="no effect" color={INK} at={0} />
			<g transform={`translate(${lerp(0, 16, fileA)},${lerp(300 - 622, 0, fileA)})`} opacity={prog(f, K7.lower, 12)}>
				{fileA < 0.5 ? <ErrCard x={760} y={622} w={640} text="pipette rinsed with water → c₂ lower" color={LOW_C} at={-1000} size={30} /> : <ErrCard x={760} y={622} w={340} text="pipette water-rinsed" color={LOW_C} at={-1000} size={30} />}
			</g>
			<g transform={`translate(${lerp(0, 16, fileB)},${lerp(300 - 762, 0, fileB)})`} opacity={prog(f, K7.wet, 12)}>
				{fileB < 0.5 ? <ErrCard x={760} y={762} w={640} text="flask wet with distilled water" color={INK} at={-1000} size={30} /> : <ErrCard x={760} y={762} w={340} text="flask wet: fine" color={INK} at={-1000} size={30} />}
			</g>
			<Tag x={870} y={910} t="water is added to the mark anyway" at={K7.anyway} color={INK} size={34} />
			<Flask m={N7} lv={lv} stopper={sIn >= 0.999 ? 'on' : [lerp(160, 0, sIn), lerp(520, 0, sIn) - Math.sin(Math.PI * sIn) * 60]} rot={rot} />
			{rot === 0 ? DOT10.map((_, i) => { const [x, y] = flaskDot(N7, i, fillU); return <Dot key={i} x={x} y={y} r={10} />; }) : null}
			<WashBottle {...WB7} o={wbO} />
			<Stream a={wm7.tip} b={[N7.X(1024), N7.Y(352) + 30]} v={jet} bend={0.3} />
			<Chip x={760} y={440} segs={[{t: 'invert 10+ times'}]} at={K7.turn} size={40} color={INK} />
			<Dropper tip={[N7.X(1024), tipY]} k={0.15} col={0.5} o={prog(f, K7.dropper - 10, 12) * (1 - prog(f, K7.stopper - 6, 10))} />
			<DropFall x={N7.X(1024)} y0={tipY + 4} y1={N7.Y(lv)} at={K7.dropper + 4} n={3} every={10} />
			<LabelCard x={1270} y={720} w={420} lines={[[{t: 'Na_2CO_3(aq)'}], [{t: '0.01003 mol L^{−1}', c: CONC_C}]]} at={K7.standard - 6} size={34} />
			{void K7.why}{void K7.flask}{void K7.then}{void DOT_C}{void TickMark}
		</SVG>
	);
};

// ---------- 8. working backwards, with acid ----------
const K8 = K('backwards-acid', {formula: 'The formula works', tech: 'A technician needs', rearr: 'Rearranged', thats: "That's zero point", which: 'which is twenty', made: 'made up to', conc: 'Concentrated acid is', work: 'technician work', acid: 'The acid always', never: 'never water into', because: 'because mixing', heat: 'releases a lot'});
export const SceneAcid: React.FC = () => {
	const f = useCurrentFrame();
	const mo = smooth(prog(f, K8.rearr, 24));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<TaskW text="Find the volume of 6.00 mol L^{−1} H_2SO_4 needed for 250 mL of 0.500 mol L^{−1}" w={1350} at={0} size={33} />
			<rect x={96} y={300} width={560} height={276} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
			<Sx x={118} y={338} text="givens" size={28} color={NAVY_T} weight={800} at={-1000} />
			<Rich x={118} y={392} segs={[{t: 'c_1 = 6.00 mol L^{−1}', c: CONC_C}]} size={36} weight={700} />
			<Rich x={118} y={446} segs={[{t: 'c_2 = 0.500 mol L^{−1}', c: CONC_C}]} size={36} weight={700} />
			<Rich x={118} y={500} segs={[{t: 'V_2 = 250 mL', c: VOL_C}]} size={36} weight={700} />
			<Rich x={118} y={554} segs={[{t: 'V_1 = ?', c: AMB_T}]} size={36} weight={700} />
			<g opacity={1 - mo}><Rich x={700} y={390} segs={[{t: 'c_1', c: CONC_C}, {t: 'V_1', c: VOL_C}, {t: ' = '}, {t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}]} size={64} /></g>
			<g opacity={mo}><Rich x={700} y={390} segs={[{t: 'V_1', c: VOL_C}, {t: ' = '}, {t: 'c_2', c: CONC_C}, {t: 'V_2', c: VOL_C}, {t: ' ÷ '}, {t: 'c_1', c: CONC_C}]} size={64} /></g>
			<Rich x={700} y={520} segs={[{t: 'V_1 = 0.500 × 250 ÷ 6.00'}]} size={48} at={K8.thats} out={K8.which} />
			<Framed x={690} y={520} segs={[{t: 'V_1 = 0.500 × 250 ÷ 6.00 = '}, {t: '20.8 mL', c: VOL_C}]} at={K8.which} size={48} />
			<Tag x={700} y={610} t="20.8 mL by burette, then made up to 250 mL" at={K8.made} color={VOL_C} size={36} />
			<Fade at={K8.work}>
				<rect x={96} y={660} width={1340} height={96} rx={16} fill="#fffaf0" stroke={AMB_T} strokeWidth={5} />
				<PB p={GOGGLES} cx={190} bottom={735} h={56} />
				<Sx x={300} y={722} text="technician or teacher only; fume cupboard; glasses, gloves, coat" size={32} color={INK} weight={800} at={-1000} />
			</Fade>
			<Rich x={96} y={840} segs={[{t: 'acid → into water', c: '#23704a'}]} size={44} at={K8.acid} />
			<TickMark x={520} y={826} at={K8.acid + 10} s={1.1} />
			<Rich x={720} y={840} segs={[{t: 'water → into acid', c: RED_T}]} size={44} at={K8.never} />
			<line x1={712} y1={850} x2={1110} y2={810} stroke={RED_T} strokeWidth={7} strokeLinecap="round" opacity={prog(f, K8.never + 16, 8)} />
			<g opacity={prog(f, K8.because, 12)}>
				{[0, 1, 2].map(i => <path key={i} d={`M${880 + i * 50},${790} q10,-14 0,-28 q-10,-14 0,-28`} fill="none" stroke={RED_T} strokeWidth={4} strokeLinecap="round" transform={`translate(0,${Math.sin(f / 6 + i) * 4})`} />)}
				<Tag x={1140} y={840} t="heat!" at={K8.because} color={RED_T} size={44} />
			</g>
			<PB p={BK_CLEAR} cx={1640} bottom={900} h={380} />
			<Tag x={1490} y={385} t="water first," at={K8.acid} color={VOL_C} size={40} />
			<Tag x={1490} y={430} t="acid in slowly" at={K8.acid + 8} color={VOL_C} size={40} />
			{void K8.formula}{void K8.tech}{void K8.conc}{void K8.heat}{void BOTTLE}
		</SVG>
	);
};

// ---------- 9. two checks ----------
const K9 = K('two-checks', {two: 'Two quick checks', after: 'After a dilution', smaller: 'must be smaller', ifb: 'If yours comes', swapped: 'swapped the volumes', read: 'read the wording', says: 'If a question', take: 'take V two', alone: 'water alone', dilute: 'For dilute solutions', closely: 'closely enough', wam: 'Water adds volume', notm: 'not moles'});
export const SceneChecks: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD13} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} vLock={1} />
			<Fade at={K9.two}><rect x={96} y={196} width={1340} height={290} rx={18} fill={PAPER} stroke={CONC_C} strokeWidth={4} /></Fade>
			<Rich x={124} y={256} segs={[{t: 'Check 1: '}, {t: 'c_2 < c_1', c: CONC_C}]} size={48} at={K9.two} />
			<Rich x={124} y={330} segs={[{t: 'worked example: 0.500 < 6.00'}]} size={40} at={K9.smaller} />
			<TickMark x={720} y={316} at={K9.smaller + 10} s={1.1} />
			<Rich x={124} y={410} segs={[{t: 'c_2 = 0.1003 × 250.0 ÷ 25.00 = 1.003 mol L^{−1}'}]} size={38} at={K9.ifb} />
			<line x1={118} y1={414} x2={1020} y2={386} stroke={RED_T} strokeWidth={7} strokeLinecap="round" opacity={prog(f, K9.swapped, 8)} />
			<Tag x={1040} y={420} t="volumes swapped" at={K9.swapped + 6} color={RED_T} size={44} />
			<Sx x={124} y={464} text="bigger than c₁ = 0.1003: can't be a dilution" size={30} color={RED_T} weight={800} at={K9.swapped + 10} />
			<Fade at={K9.says}><rect x={96} y={506} width={1340} height={226} rx={18} fill={PAPER} stroke={VOL_C} strokeWidth={4} /></Fade>
			<Rich x={124} y={566} segs={[{t: 'Check 2: '}, {t: 'V_2 ≈ V_1 + water added', c: VOL_C}]} size={48} at={K9.says} />
			<Rich x={124} y={640} segs={[{t: 'for example 10.0 mL + 40.0 mL ≈ 50.0 mL', c: VOL_C}]} size={40} at={K9.take} />
			<Tag x={980} y={640} t="the total, not the water" at={K9.alone} color={VOL_C} size={40} />
			<Sx x={124} y={706} text="assumes the volumes add (good for dilute solutions; not exact in general)" size={26} color={INK} weight={700} at={K9.closely} />
			<MemCard13 x={96} y={760} w={1340} h={150} size={56} at={K9.wam} atA={K9.wam} atB={K9.notm} />
			<PB p={BOTTLE} cx={1560} bottom={860} h={260} />
			<PB p={VFLASK} cx={1730} bottom={860} h={420} />
			<Sx x={1560} y={900} text="c₁" size={40} color={CONC_C} anchor="middle" weight={800} at={K9.after} />
			<Sx x={1730} y={900} text="c₂ smaller" size={34} color={CONC_C} anchor="middle" weight={800} at={K9.after} />
			{void K9.read}{void K9.dilute}{void lerp}{void Chip}{void PenRing}
		</SVG>
	);
};

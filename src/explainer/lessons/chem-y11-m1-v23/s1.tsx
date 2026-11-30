// Y11 Chem M1 V23 scenes 1 to 6: v22's final frame (frozen) with the flat water and CO2 moving to the centre, polar
// bonds glowing, the two verdicts, the dry-ice and water plates and the lift into turning 3D models; one C=O bond with
// its shared pair, δ labels and the bond-dipole arrow; the dipole adder (ropes on a knot, tip to tail, the angle
// closing and the red resultant growing, readouts from 2 cos(angle / 2)); the group stepper (2, 3, 4 groups, angle
// readout) and the CO2 Lewis panel; CO2 and BCl3 with arcs and the shape table; CH4, NH3 and H2O with lobes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {BEAKER, DIRS, DRYICE, EN, GROUP_ANGLE, HEAD, MOL, deg, en1, f2, ph, pull, pw, sc} from './common';
import type {PDef} from './common';
import {
	ANG, AN_S, Adder, AngleArc, Balloons, CAT_S, Chip, DArrow, DIP, DIP_T, ELC, Edges, Fade, GREY_T, Heading, INK, LONE, LONE_SOFT, LewisCO2, Mol3D, PenArrow, PenRing, Plate, RED_C, RES,
	Read, ShapeTable, Slider, Sx, TipToTail, Write, clamp01, kf, lerp, molPts, prog, smooth,
} from './parts';
import type {V2, View} from './parts';
import {Pair2D, V22Frame} from './opening';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={top} h={h} at={at} o={o} />;
const sway = (f: number, base = 0, amp = 0.45, period = 420) => base + amp * Math.sin((f * 2 * Math.PI) / period);

// ---------- 1. hook ----------
const K1 = cues(sc('hook'), {common: 'in common', oxygen: 'bonds to oxygen', yet: 'Yet water', not: 'are not', that: 'That one difference', bonds: "isn't in the", shape: 'in the shape'});
const MOVE = {dW: [560 - 980, 380 - 510] as V2, dC: [1360 - 1540, 400 - 540] as V2};
/** Hook model centres after the move and the x1.3 growth (560 and 1360 scaled about x 960). */
const XW = 960 + (560 - 960) * 1.3, XC = 960 + (1360 - 960) * 1.3;
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const m = smooth(prog(f, 20, 40));
	const lift = prog(f, K1.shape, 16);
	// grade fix 1 Dec 2026: the pair grows (x1.3 about the centre) as it moves, the plates and the lines are larger
	const g = 1 + 0.3 * m;
	const wV: View = {cx: XW, cy: 380, unit: 190, yaw: sway(f - K1.shape, 0, 0.5), pitch: 0.12};
	const cV: View = {cx: XC, cy: 400, unit: 205, yaw: sway(f - K1.shape, 0, 0.5), pitch: 0.12};
	const bh = 300, dh = ph(DRYICE, 440);
	return (
		<>
			<V22Frame out={6} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text={HEAD} at={K1.shape} />
				<g transform={`translate(${960 * (1 - g)},${390 * (1 - g)}) scale(${g})`}>
				<Pair2D dW={[MOVE.dW[0] * m, MOVE.dW[1] * m]} dC={[MOVE.dC[0] * m, MOVE.dC[1] * m]} glow={1 - prog(f, 20, 20)} delta={1 - prog(f, K1.not, 12)} arrows={1 - prog(f, K1.not, 12)} q={1 - prog(f, K1.not, 12)} names={1 - prog(f, K1.not, 12)} bondGlow={prog(f, K1.oxygen, 12) * (1 - prog(f, K1.not + 20, 16))} o={1 - lift} />
				</g>
				<Mol3D m={MOL.H2O} v={wV} o={lift} ar={2.5} />
				<Mol3D m={MOL.CO2} v={cV} o={lift} ar={2.5} />
				{/* polish 30 Nov 2026: the shared fact stays as the puzzle's premise (top row was bare until the heading) */}
				<Write x={960} y={228} text="each has two polar bonds to oxygen" at={K1.oxygen + 6} size={46} color={DIP_T} anchor="middle" />
				<Chip x={XW} y={545} segs={[{t: 'water: polar molecule'}]} at={K1.not} size={44} color={RED_C} anchor="middle" />
				<Chip x={XC} y={545} segs={[{t: 'CO_2: non-polar molecule'}]} at={K1.not + 8} size={44} color={GREY_T} anchor="middle" />
				<Sx x={960} y={430} text="?" size={80} color={INK} anchor="middle" weight={800} at={K1.not + 14} />
				<PB p={BEAKER} cx={XW} top={600} h={bh} at={K1.that} />
				<Plate p={DRYICE} x={XC - 220} y={630} h={dh} at={K1.that + 6} />
				<Write x={XW} y={942} text="water: liquid at room temperature" at={K1.that + 18} size={44} color={INK} anchor="middle" />
				<Write x={XC} y={942} text="solid CO_2: a gas above −78 °C" at={K1.that + 24} size={44} color={DIP_T} anchor="middle" />
				<PenArrow a={[620, 770]} b={[1240, 770]} at={K1.that + 30} color={RED_C} bend={-0.12} />
				<Write x={930} y={715} text="why so different?" at={K1.that + 36} size={44} color={RED_C} anchor="middle" />
				{void K1.common}{void K1.yet}{void K1.bonds}{void bh}
			</svg>
		</>
	);
};

// ---------- 2. bond dipoles ----------
const K2 = cues(sc('bond-dipoles'), {share: 'share a pair', closer: 'sits closer', more: 'more electronegative atom', minus: 'delta minus,', plus: 'gets delta plus', draw: 'We can draw', dipole: 'called a bond', end: 'minus end', oxygen: 'Oxygen is more', both: 'both arrows'});
export const SceneBondDipoles: React.FC = () => {
	const f = useCurrentFrame();
	const C: V2 = [300, 440], O: V2 = [1000, 440]; // polish 30 Nov 2026: longer bond
	const slide = smooth(prog(f, K2.closer, 30));
	const px = lerp((C[0] + O[0]) / 2, C[0] + (O[0] - C[0]) * 0.68, slide);
	const cV: View = {cx: 1560, cy: 560, unit: 175, yaw: sway(f, 0, 0.4), pitch: 0.12};
	const both = prog(f, K2.both, 14);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Bond dipoles" at={0} />
			{[-11, 11].map(d => <line key={d} x1={C[0]} y1={C[1] + d} x2={O[0]} y2={O[1] + d} stroke={INK} strokeWidth={8} />)}
			<circle cx={C[0]} cy={C[1]} r={84} fill={ELC.C.fill} stroke={INK} strokeWidth={5} />
			<Sx x={C[0]} y={C[1] + 26} text="C" size={72} color="#ffffff" anchor="middle" weight={800} at={-1000} />
			<circle cx={O[0]} cy={O[1]} r={92} fill={ELC.O.fill} stroke={INK} strokeWidth={5} />
			<Sx x={O[0]} y={O[1] + 26} text="O" size={72} color="#ffffff" anchor="middle" weight={800} at={-1000} />
			{/* the shared pair */}
			<circle cx={px - 14} cy={C[1] - 40} r={13} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={3} opacity={prog(f, K2.share, 10)} />
			<circle cx={px + 14} cy={C[1] - 40} r={13} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={3} opacity={prog(f, K2.share, 10)} />
			<Write x={px} y={C[1] - 76} text="shared pair" at={K2.share + 4} size={36} color="#1f4f9e" anchor="middle" out={K2.minus} />
			<Sx x={C[0]} y={C[1] - 104} text="δ+" size={56} color={CAT_S} anchor="middle" weight={800} at={K2.plus} />
			<Sx x={O[0]} y={O[1] - 110} text="δ−" size={56} color={AN_S} anchor="middle" weight={800} at={K2.minus} />
			<Sx x={C[0]} y={C[1] + 128} text={`C ${en1('C')}`} size={40} color={INK} anchor="middle" weight={800} at={K2.more} />
			<Sx x={O[0]} y={O[1] + 128} text={`O ${en1('O')}`} size={40} color={INK} anchor="middle" weight={800} at={K2.more} />
			<Write x={650} y={O[1] + 128} text="pulls harder →" at={K2.more + 8} size={36} color={INK} anchor="middle" />
			{/* the bond dipole */}
			<g opacity={prog(f, K2.dipole, 10)}>
				<DArrow a={[C[0] + 40, 660]} b={[lerp(C[0] + 40, O[0] - 40, clamp01((f - K2.dipole) / 20)), 660]} w={10} head={30} />
			</g>
			<Write x={96} y={780} text="bond dipole: an arrow from δ+ to δ−" at={K2.end} size={46} color={DIP_T} />
			<Sx x={C[0] + 40} y={720} text="crossed tail at δ+" size={30} color={INK} anchor="middle" weight={800} at={K2.end + 10} />
			{/* the CO2 model and its plate stay on screen from the first frame (grade fix 1 Dec 2026: the frame was 77% bare);
			    its two bond dipoles draw on "both arrows" */}
			<Mol3D m={MOL.CO2} v={cV} dip={both} />
			{/* polish 30 Nov 2026: the dry-ice plate large above the model (it carries the frame), the tag below */}
			<Sx x={1560} y={730} text="carbon dioxide" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<PB p={DRYICE} cx={1560} top={110} h={280} />
			<Write x={1560} y={810} text="electrons pulled toward O" at={K2.both} size={38} color={AN_S} anchor="middle" />
			<PenRing cx={C[0]} cy={C[1] - 120} rx={50} ry={36} at={K2.both + 6} color={CAT_S} seed={4} />
			{void K2.draw}{void EN}
		</svg>
	);
};

// ---------- 3. adding the pulls (the dipole adder) ----------
const K3 = cues(sc('adding-pulls'), {whole: 'whole molecule', treat: 'Treat each', ropes: 'two ropes', opposite: 'opposite directions', knot: "knot doesn't", cancel: 'dipoles cancel', nonpolar: 'molecule is non-polar', ifp: 'If the pulls', overall: 'overall dipole', positive: 'slightly positive', polarm: "That's a polar", shape: 'know the shape'});
const AC: V2 = [620, 380];
/** Where the tip-to-tail chain is drawn (polish 30 Nov 2026). */
const TT3: V2 = [1150, 400];
export const SceneAddingPulls: React.FC = () => {
	const f = useCurrentFrame();
	const a = kf(f, [[K3.ifp, 180], [K3.ifp + 50, 150], [K3.overall + 10, 120], [K3.positive - 20, 90]]);
	const p = pull(a);
	const tt = smooth(prog(f, K3.cancel - 10, 24));
	// polish 30 Nov 2026: the tip-to-tail chain stays on screen and follows the angle (the red resultant grows from
	// the same two arrows as the adder); the readouts moved to the right column
	const hA = ((a / 2) * Math.PI) / 180;
	const ropeO = 1 - prog(f, K3.shape, 14);
	const tug = Math.sin(f * 0.5) * 6 * prog(f, K3.opposite, 8) * (1 - prog(f, K3.knot + 30, 10));
	const L = 210;
	const arrows: [V2, V2][] = [[[AC[0], AC[1]], [AC[0] + L * Math.sin(hA), AC[1] + L * Math.cos(hA)]], [[AC[0], AC[1]], [AC[0] - L * Math.sin(hA), AC[1] + L * Math.cos(hA)]]];
	const st = -26 * clamp01(1 - (180 - a) / 12);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Adding the pulls" at={0} />
			<Adder c={AC} L={L} a={a} res={prog(f, K3.ifp + 20, 20)} o={1} />
			<Sx x={AC[0]} y={AC[1] - 70} text="one central atom, two equal bond dipoles" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			{/* tip to tail for the 180° case */}
			<TipToTail arrows={arrows} at={TT3} t={tt} res={prog(f, K3.nonpolar, 12)} stagger={st} />
			<Sx x={TT3[0]} y={TT3[1] - 70} text="tip to tail" size={34} color={INK} anchor="middle" weight={800} at={K3.cancel - 10} />
			<Write x={1150} y={510} text="no overall dipole: non-polar molecule" at={K3.nonpolar} size={40} color={GREY_T} anchor="middle" out={K3.ifp} />
			<Write x={AC[0]} y={760} text="overall dipole: polar molecule" at={K3.positive} size={42} color={RES} anchor="middle" />
			<Write x={AC[0]} y={815} text="angle closes, pull grows" at={K3.positive + 20} size={40} color={RES} anchor="middle" />
			{/* the slider and readouts */}
			<Slider x0={300} x1={940} y={885} u={(180 - a) / 90} color={ANG} left="180°" right="90°" />
			<Read x={1520} y={540} w={300} label="bond angle" text={deg(a)} color={ANG} frame={ANG} anchor="middle" />
			<Read x={1520} y={710} w={300} label="overall pull" text={f2(p)} anchor="middle" />
			<Sx x={1520} y={822} text="× one bond dipole" size={30} color={INK} weight={800} at={-1000} />
			<PenRing cx={1670} cy={748} rx={175} ry={56} at={K3.nonpolar + 10} color={GREY_T} seed={3} out={K3.ifp} />
			<Write x={1400} y={790} text="cancel" at={K3.nonpolar + 14} size={40} color={GREY_T} anchor="end" out={K3.ifp} />
			{/* two ropes on one knot */}
			<g opacity={ropeO * prog(f, K3.ropes, 12)}>
				<path d={`M${1420 + tug},${300} L${1560},${300}`} stroke={DIP} strokeWidth={8} strokeLinecap="round" />
				<path d={`M${1600},${300} L${1740 - tug},${300}`} stroke={DIP} strokeWidth={8} strokeLinecap="round" />
				<circle cx={1580} cy={300} r={22} fill="#fffdf8" stroke={INK} strokeWidth={6} />
				<Sx x={1580} y={380} text="two ropes, one knot" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<Write x={1580} y={250} text="knot stays still" at={K3.knot} size={38} color={INK} anchor="middle" />
			</g>
			<Chip x={1090} y={880} segs={[{t: 'polar molecule? need the shape'}]} at={K3.shape} size={44} color={INK} />
			{void K3.whole}{void K3.treat}{void K3.polarm}
		</svg>
	);
};

// ---------- 4. VSEPR: the group stepper ----------
const K4 = cues(sc('vsepr'), {rule: 'the rule that', groups: 'groups of electrons', repel: 'repel each other', spread: 'spread out as', agroup: 'A group can', lone: 'a lone pair', vsepr: 'called VSEPR', lewis: 'the Lewis diagram', count: 'count the electron'});
const SV: View = {cx: 520, cy: 600, unit: 250, yaw: 0, pitch: 0}; // enlarged (polish 30 Nov 2026)
export const SceneVsepr: React.FC = () => {
	const f = useCurrentFrame();
	const STEPS: [number, number][] = [[2, K4.groups], [3, K4.repel], [4, K4.spread]];
	let k = 0;
	for (let i = 0; i < STEPS.length; i++) if (f >= STEPS[i][1]) k = i;
	const n = STEPS[k][0];
	const sp = smooth(prog(f, STEPS[k][1], 34));
	const dirs = n === 2 ? DIRS.linear : n === 3 ? DIRS.planar : DIRS.tetra;
	const prev = k > 0 ? GROUP_ANGLE[STEPS[k - 1][0]] : 180;
	const ang = lerp(k > 0 ? prev : 180, GROUP_ANGLE[n], sp);
	const v: View = {...SV, yaw: n === 4 ? 0.5 + f * 0.004 : 0, pitch: n === 4 ? 0.3 : 0};
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Electron groups spread out (VSEPR)" at={0} />
			<Balloons v={v} dirs={dirs} spread={f < K4.groups ? 1 : sp} />
			<Write x={SV.cx} y={290} text="push apart" at={K4.repel} size={46} color={INK} anchor="middle" />
			<PenArrow a={[SV.cx - 60, 330]} b={[SV.cx - 220, 380]} at={K4.repel + 6} color={INK} bend={0.2} />
			<PenArrow a={[SV.cx + 60, 330]} b={[SV.cx + 220, 380]} at={K4.repel + 6} color={INK} bend={-0.2} />
			{/* polish 30 Nov 2026: readouts in the top row; under them each step's spread is kept as a small record (2, 3, 4
			    groups with their angle) once the stepper has reached it */}
			<Read x={1000} y={170} w={380} label="angle between groups" text={deg(Math.round(ang * 2) / 2)} color={ANG} frame={ANG} anchor="middle" />
			<Read x={1420} y={170} w={180} label="groups" text={`${f < K4.groups ? 2 : n}`} anchor="middle" />
			{STEPS.map(([g, at], i) => {
				const o = prog(f, at + 34, 14);
				const tv: View = {cx: 1100 + i * 290, cy: 345, unit: 78, yaw: g === 4 ? 0.5 : 0, pitch: g === 4 ? 0.3 : 0};
				return o > 0.005 ? (
					<g key={g} opacity={o}>
						<Balloons v={tv} dirs={g === 2 ? DIRS.linear : g === 3 ? DIRS.planar : DIRS.tetra} spread={1} />
						<Sx x={tv.cx} y={460} text={`${g}: ${deg(GROUP_ANGLE[g])}`} size={36} color={ANG} anchor="middle" weight={800} at={-1000} />
					</g>
				) : null;
			})}
			<Write x={1000} y={540} text="group = single bond, double bond" at={K4.agroup} size={40} color={INK} />
			<Write x={1000} y={590} text="or lone pair" at={K4.agroup + 24} size={40} color={INK} />
			<Write x={1000} y={642} text="lone pair: a pair not shared" at={K4.lone + 10} size={38} color={LONE} />
			<Write x={96} y={930} text="VSEPR: valence shell electron pair repulsion" at={K4.vsepr} size={38} color={INK} />
			<LewisCO2 x={1400} y={800} ring={prog(f, K4.count, 12)} o={prog(f, K4.lewis, 12)} />
			<Write x={1110} y={930} text="a double bond counts as one group" at={K4.count + 16} size={36} color={ANG} />
			{void K4.rule}
		</svg>
	);
};

// ---------- 5. two and three groups ----------
const K5 = cues(sc('two-three-groups'), {two: 'has two groups', none: 'no lone pairs', get: 'Two groups get', opposite: 'opposite sides', linear: 'molecule is linear', degrees: 'eighty degrees', boron: 'Boron trichloride', three: 'three single bonds', spread: 'Three groups spread', planar: 'trigonal planar'});
export const TAB_XY = {x: 1074, y: 220};
export const SceneTwoThree: React.FC = () => {
	const f = useCurrentFrame();
	const aside = smooth(prog(f, K5.boron, 30));
	const cV: View = {cx: lerp(560, 300, aside), cy: lerp(520, 800, aside), unit: lerp(170, 80, aside), yaw: sway(f, 0, 0.3), pitch: 0.1};
	const tilt = smooth(prog(f, K5.three, 50));
	const bV: View = {cx: 620, cy: 500, unit: 165, yaw: sway(f, 0, 0.25), pitch: lerp(1.45, 0.1, tilt)};
	const cp = molPts(MOL.CO2, cV), bp = molPts(MOL.BCl3, bV);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Two and three groups" at={0} />
			<ShapeTable x={TAB_XY.x} y={TAB_XY.y} rows={[K5.degrees, K5.planar]} hi={f >= K5.planar ? 1 : f >= K5.degrees ? 0 : -1} />
			<Mol3D m={MOL.CO2} v={cV} />
			<AngleArc c={cp[0]} a={cp[1]} b={cp[2]} r={70} text={deg(180)} at={K5.degrees} out={K5.boron} size={40} lab={1.9} />
			<Write x={560} y={760} text="opposite sides" at={K5.opposite} size={42} color={INK} anchor="middle" out={K5.boron} />
			<Write x={430} y={905} text="opposite sides: linear" at={K5.boron + 30} size={36} color={INK} />
			<Fade at={K5.boron}>
				<Mol3D m={MOL.BCl3} v={bV} />
			</Fade>
			<AngleArc c={bp[0]} a={bp[2]} b={bp[3]} r={64} text={deg(120)} at={K5.planar} size={40} lab={2.1} />
			<Write x={860} y={300} text="flat" at={K5.spread + 10} size={48} color={ANG} />
			{f >= K5.spread + 14 ? <line x1={380} x2={380 + 480 * smooth(prog(f, K5.spread + 14, 16))} y1={bp[0][1] + 185} y2={bp[0][1] + 185} stroke={ANG} strokeWidth={5} strokeDasharray="14 9" /> : null}
			<Sx x={TAB_XY.x} y={TAB_XY.y + 58 * 6 + 60} text="the electron groups set the shape" size={30} color={INK} weight={800} at={K5.two} />
			{void K5.none}{void K5.get}{void K5.linear}
		</svg>
	);
};

// ---------- 6. four groups and lone pairs ----------
const K6 = cues(sc('four-groups'), {three: 'three dimensions', methane: "Methane's carbon", corners: 'corners of a', apart: 'degrees apart', ammonia: "Ammonia's nitrogen", lone: 'is a lone', name: 'name the shape', pyramidal: 'trigonal pyramidal', water: "Water's oxygen", bent: 'a bent shape', push: 'Lone pairs push', seven: 'hundred and seven', four: 'hundred and four'});
export const SceneFourGroups: React.FC = () => {
	const f = useCurrentFrame();
	const sw = 1 - prog(f, K6.ammonia, 16), sn = prog(f, K6.ammonia, 16) * (1 - prog(f, K6.water, 16)), so = prog(f, K6.water, 16);
	const v: View = {cx: 560, cy: 580, unit: 245, yaw: 0.5 + f * 0.005, pitch: 0.25}; // enlarged (grade fix 1 Dec 2026)
	const vN: View = {...v, yaw: sway(f, 0.4, 0.5), pitch: 0.2};
	const vW: View = {...v, yaw: sway(f, 0.0, 0.45), pitch: 0.15};
	const hp = molPts(MOL.CH4, v), np = molPts(MOL.NH3, vN), wp = molPts(MOL.H2O, vW);
	const dashN = prog(f, K6.pyramidal, 14);
	const dashW = prog(f, K6.bent, 14) * (1 - prog(f, K6.push, 12));
	const pulse = prog(f, K6.push, 8) * (0.5 + 0.5 * Math.sin((f - K6.push) * 0.25));
	const thumb: View = {cx: 190, cy: 820, unit: 80, yaw: 0.4, pitch: 0.2};
	const tp = molPts(MOL.NH3, thumb);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Four groups: in three dimensions" at={0} />
			<ShapeTable x={TAB_XY.x} y={TAB_XY.y} rows={[-1000, -1000, K6.apart, K6.pyramidal, K6.bent]} hi={f >= K6.bent ? 4 : f >= K6.pyramidal ? 3 : f >= K6.apart ? 2 : -1} />
			<g opacity={sw}>
				<Edges pts={hp.slice(1)} at={K6.corners} color={INK} width={3.5} />
				<Mol3D m={MOL.CH4} v={v} />
				<AngleArc c={hp[0]} a={hp[1]} b={hp[2]} r={80} text={deg(109.5)} at={K6.apart} size={40} lab={2} />
				<Write x={150} y={320} text="3D, not flat" at={K6.three} size={44} color={INK} />
				<Write x={150} y={880} text="tetrahedron" at={K6.corners + 8} size={42} color={INK} />
			</g>
			<g opacity={sn}>
				<Mol3D m={MOL.NH3} v={vN} lone={1} loneDash={dashN} />
				<Write x={150} y={880} text="shape named from the atoms" at={K6.name} size={42} color={LONE} />
				<Write x={150} y={320} text="lone pair" at={K6.lone + 6} size={44} color={LONE} />
				<AngleArc c={np[0]} a={np[1]} b={np[2]} r={76} text={deg(107)} at={K6.pyramidal + 10} size={40} lab={2.1} />
			</g>
			<g opacity={so}>
				<Mol3D m={MOL.H2O} v={vW} lone={1} loneDash={dashW} lonePulse={pulse} />
				<AngleArc c={wp[0]} a={wp[1]} b={wp[2]} r={80} text={deg(104.5)} at={K6.four} size={40} lab={2.2} />
				<Write x={150} y={320} text="lone pairs push harder" at={K6.push} size={44} color={LONE} />
				<PenArrow a={[400, 340]} b={[wp[0][0] - 20, wp[0][1] - 90]} at={K6.push + 8} color={LONE} bend={-0.2} />
				<Mol3D m={MOL.NH3} v={thumb} lone={prog(f, K6.seven - 30, 12)} o={prog(f, K6.seven - 30, 12)} />
				<AngleArc c={tp[0]} a={tp[1]} b={tp[2]} r={34} text={deg(107)} at={K6.seven} size={36} lab={2.6} />
			</g>
			{/* polish 30 Nov 2026: the current molecule's electron groups, counted under the table (bonding groups grey, lone
			    pairs violet), so the row being read has its count on screen */}
			<GroupCount x={1450} y={690} lone={0} o={sw * prog(f, K6.methane, 14)} />
			<GroupCount x={1450} y={690} lone={1} o={sn} />
			<GroupCount x={1450} y={690} lone={2} o={so} />
			{void Read}{void RED_C}{void ELC}{void Chip}
		</svg>
	);
};

/** Four electron groups around a centre, as pills: (4 - lone) bonding groups (grey) then lone pairs (violet), with the
 *  count line under them (polish 30 Nov 2026). */
const GroupCount: React.FC<{x: number; y: number; lone: number; o: number}> = ({x, y, lone, o}) => {
	if (o <= 0.005) return null;
	const nb = 4 - lone;
	const line = lone === 0 ? '4 bonding groups, no lone pair' : `${nb} bonding groups + ${lone} lone pair${lone > 1 ? 's' : ''}`;
	return (
		<g opacity={o}>
			{[0, 1, 2, 3].map(i => {
				const lp = i >= nb;
				return <ellipse key={i} cx={x - 225 + i * 150} cy={y} rx={62} ry={32} fill={lp ? LONE_SOFT : '#e9e4dc'} stroke={lp ? LONE : INK} strokeWidth={4} />;
			})}
			<Sx x={x} y={y + 100} text={line} size={40} color={lone ? LONE : INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x} y={y + 152} text="4 electron groups" size={36} color={ANG} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// Y11 Chem M1 V26 scenes 1 to 5: v25's final frame (its handoff frozen on its last frame) with the beaker of water and
// the Bunsen burner joining the strip marks and H2S's mark dropping; the boiling lens (heat slider, molecules leave
// whole, "O-H bonds broken" stays 0); dispersion (clouds slosh, the electron slider steps F2 to I2 and each mark
// drops); the 18-electron comparison card; dipole-dipole between two CH3F molecules.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {SceneHandoff as V25Handoff, H25} from '../chem-y11-m1-v25/s3';
import {dur as v25dur} from '../chem-y11-m1-v25/common';
import {BEAKER, BUNSEN, K, SRC_BP, SUB, degC, gap10, pw} from './common';
import type {PDef, SubKey} from './common';
import {
	BoilStrip, CARD_F, Chip, Cloud, DD_S, DD_T, DISP_S, DISP_T, DM, DP, DipoleArrow, ETag, FLine, Fade, HAL_D, HB_S, HB_T, Heading, INK, Lens, Net3, PenArrow, PenRing, Plate,
	RED_T, Readout, STRIP25, STRIP26, StripMark, Sx, TERRA_T, TICKS26, WeakLine, Write, atomXY, ch3x, clamp01, diatomic, h2s26, lerp, methaneNet, methanolNet, prog, smooth, sty, waterNet,
} from './parts';
import type {El3, StripG} from './parts';

const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} dy={30} />;
const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const WATER = waterNet(), METHANE = methaneNet();

/** The strip at the right with the marks given (each [key, at]); g defaults to STRIP26. */
export const Marks: React.FC<{marks: [SubKey, number][]; g?: StripG; at?: number; size?: number}> = ({marks, g = STRIP26, at = -1000, size = 34}) => (
	<g>
		<BoilStrip g={g} at={at} ticks={g.tmax === 200 ? TICKS26 : undefined} roomRight={g.tmax === 200} />
		{marks.map(([k, t]) => <StripMark key={k} g={g} t={SUB[k].bp} label={`${SUB[k].f} ${String(SUB[k].bp).replace('-', '−')}`} at={t} size={size} />)}
	</g>
);
/** A vertical bracket beside the strip between two temperatures, with a label to its left. */
export const Gap: React.FC<{a: number; b: number; label: string; at: number; out?: number; g?: StripG; x?: number; color?: string; hand?: boolean}> = ({a, b, label, at, out, g = STRIP26, x = g.x - 150, color = TERRA_T, hand = true}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 12) * (out === undefined ? 1 : 1 - prog(f, out, 12));
	if (o <= 0.005) return null;
	const y1 = sty(g, a), y2 = sty(g, b);
	return (
		<g opacity={o}>
			<path d={`M${x + 14},${y1} L${x},${y1} L${x},${y2} L${x + 14},${y2}`} fill="none" stroke={color} strokeWidth={4} />
			<Sx x={x - 14} y={(y1 + y2) / 2 + 12} text={label} size={36} color={color} anchor="end" hand={hand} weight={700} at={-1000} />
		</g>
	);
};

// ---------- 1. hook ----------
const K1 = K('hook', {both: 'Water and methane', ten: 'ten electrons', water: 'Water boils at', methane: 'Methane boils at', apart: 'degrees apart', h2s: 'And hydrogen sulfide', sixty: 'minus sixty', boils: 'a molecular substance boils'});
const H2S_Y = sty(STRIP25, SUB.H2S.bp);
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const fz = K1.water - 16;
	const wy = sty(STRIP25, SUB.H2O.bp), my = sty(STRIP25, SUB.CH4.bp);
	const H2S = h2sNetLocal;
	return (
		<SVG>
			{f < fz + 18 ? <g opacity={1 - prog(f, fz, 16)}><Freeze frame={v25dur('handoff') - 1}><V25Handoff /></Freeze></g> : null}
			{/* the persistent part of v25's final frame, redrawn identically */}
			<BoilStrip g={STRIP25} />
			<StripMark g={STRIP25} t={SUB.H2O.bp} label={`water ${degC(SUB.H2O.bp)}`} at={-1000} />
			<StripMark g={STRIP25} t={SUB.CH4.bp} label={`methane ${degC(SUB.CH4.bp)}`} at={-1000} />
			<Net3 net={WATER} v={{cx: H25.water.x, cy: wy + 4, u: 66, yaw: (f + v25dur('handoff')) * 0.03, pitch: 0.2}} rScale={0.8} />
			<Net3 net={METHANE} v={{cx: H25.methane.x, cy: my - 6, u: 62, yaw: (f + v25dur('handoff')) * 0.03, pitch: 0.3}} rScale={0.8} />
			<ETag x={1650} y={wy + 14} n={SUB.H2O.e} at={K1.ten} />
			<ETag x={1690} y={my + 14} n={SUB.CH4.e} at={K1.ten + 6} />
			<Heading text="Boiling points of molecular substances" at={K1.boils} />
			{/* the real substances */}
			<PB p={BEAKER} cx={660} bottom={540} h={250} at={K1.water} />
			<Write x={150} y={430} text="liquid at 25 °C" at={K1.water + 14} size={44} color={TERRA_T} />
			<PB p={BUNSEN} cx={660} bottom={930} h={350} at={K1.methane} />
			<Write x={140} y={740} text="Bunsen gas:" at={K1.methane + 14} size={42} color={TERRA_T} />
			<Write x={140} y={790} text="mostly methane" at={K1.methane + 20} size={42} color={TERRA_T} />
			<Gap g={STRIP25} a={SUB.H2O.bp} b={SUB.CH4.bp} x={1430} label="" at={K1.apart} />
			<Write x={1450} y={600} text="about 260 °C" at={K1.apart + 6} size={40} color={TERRA_T} />
			<PenRing cx={1430} cy={(wy + my) / 2} rx={60} ry={(my - wy) / 2 + 30} at={K1.boils + 10} color={RED_T} />
			{/* hydrogen sulfide */}
			<StripMark g={STRIP25} t={SUB.H2S.bp} label={`H_2S ${degC(SUB.H2S.bp)}`} at={K1.sixty} />
			<Fade at={K1.h2s}><Net3 net={H2S} v={{cx: 1580, cy: H2S_Y + 10, u: 62, yaw: f * 0.03, pitch: 0.2}} rScale={0.8} /></Fade>
			<ETag x={1660} y={H2S_Y + 22} n={SUB.H2S.e} at={K1.h2s + 10} />
			<Sx x={1330} y={H2S_Y + 14} text="?" size={48} color={INK} weight={800} at={K1.sixty + 16} />
			{void K1.both}
		</SVG>
	);
};
const h2sNetLocal = h2s26();

// ---------- 2. what boiling breaks ----------
const K2 = K('what-boils', {when: 'When water boils', whole: 'stays whole', still: 'is still H', so: "So boiling doesn't", forces: 'called intermolecular forces', inter: 'Inter means', stronger: 'Stronger intermolecular', higher: 'is higher', intact: 'stay intact'});
const LB = {cx: 500, cy: 540, r: 320};
const SURF = 600;
/** Liquid molecules: grid positions below the surface; the top two rows can leave. */
const LIQ: {x: number; y: number; a: number; leave: number}[] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) LIQ.push({x: LB.cx - 250 + c * 100 + (r % 2) * 50, y: SURF + 50 + r * 82, a: (r * 1.7 + c * 2.3) % 6.28, leave: r === 0 ? [0.1, 0.5, 0.25, 0.8, 0.4, 0.65][c] : r === 1 ? [1.2, 0.9, 1.4, 1.1, 1.6, 1.3][c] : 9});
/** Polish (30 Nov): where each leaving molecule ends up in the gas above the surface (spread out, still whole), so the
 *  lens shows steam molecules far apart instead of an empty space. Index matches LIQ (top two rows leave). */
const GAS: [number, number][] = LIQ.map((_, i) => [LB.cx - 165 + (i % 4) * 110 + ((i >> 2) % 2) * 30, 330 + Math.floor(i / 4) * 90]);
export const SceneWhatBoils: React.FC = () => {
	const f = useCurrentFrame();
	const heat = smooth(clamp01((f - 10) / Math.max(40, K2.still - 10)));
	const tC = Math.round(25 + heat * 75);
	const boilT = (f - K2.whole + 20) / 90; // in "leave units"
	const pos = LIQ.map(m => {
		const u = clamp01(boilT - m.leave);
		const [gx, gy] = GAS[LIQ.indexOf(m)];
		const w = smooth(u);
		return {x: lerp(m.x, gx, w) + Math.sin(f / 23 + m.a * 3) * 14 * w, y: lerp(m.y, gy, w) + Math.cos(f / 29 + m.a) * 10 * w, u, a: m.a};
	});
	return (
		<SVG>
			<Heading text="What boiling breaks" at={0} />
			<Lens id="v26l2" cx={LB.cx} cy={LB.cy} r={LB.r}>
				<rect x={LB.cx - LB.r} y={SURF} width={LB.r * 2} height={LB.r} fill="#dcecf8" />
				<line x1={LB.cx - LB.r} x2={LB.cx + LB.r} y1={SURF} y2={SURF} stroke="#5a8aa0" strokeWidth={4} />
				{pos.map((p, i) => pos.map((q, j) => (j > i && Math.hypot(p.x - q.x, p.y - q.y) < 125 && p.u < 0.05 && q.u < 0.05 ? <FLine key={i + '-' + j} a={[p.x + (q.x - p.x) * 0.3, p.y + (q.y - p.y) * 0.3]} b={[p.x + (q.x - p.x) * 0.7, p.y + (q.y - p.y) * 0.7]} color={HB_S} width={4} /> : null)))}
				{pos.map((p, i) => (
					<g key={i}>
						<Net3 net={WATER} v={{cx: p.x, cy: p.y, u: 46, yaw: p.a + f * 0.01, pitch: 0.2}} rScale={0.55} />
						{p.u > 0.02 ? <circle cx={p.x} cy={p.y + 6} r={40} fill="none" stroke={INK} strokeWidth={3.5} /> : null}
					</g>
				))}
			</Lens>
			<Write x={850} y={470} text="still H_2O" at={K2.still} size={46} color={INK} />
			{/* controls */}
			<Sx x={900} y={256} text="heat" size={30} color={TERRA_T} weight={800} at={-1000} />
			<rect x={900} y={273} width={560} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			<circle cx={900 + 560 * heat} cy={280} r={17} fill={CARD_F} stroke={TERRA_T} strokeWidth={5} />
			<Readout x={900} y={350} w={360} text={`${tC} °C`} label="temperature" size={52} color={TERRA_T} frame={TERRA_T} />
			<Readout x={1300} y={350} w={420} text="0" label="O–H bonds broken" size={52} />
			<PenRing cx={1346} cy={389} rx={44} ry={44} at={K2.intact + 8} color={RED_T} />
			<Sx x={900} y={540} text="intermolecular: between molecules" size={36} color={HB_T} weight={800} at={K2.forces} />
			<Sx x={900} y={582} text="(overcome on boiling)" size={34} color={HB_T} weight={700} at={K2.forces} />
			<Sx x={900} y={652} text="intramolecular: within a molecule" size={36} color={INK} weight={800} at={K2.forces} />
			<Sx x={900} y={694} text="(covalent bonds, unchanged)" size={34} color={INK} weight={700} at={K2.forces} />
			<PenArrow a={[890, 530]} b={[700, 650]} at={K2.forces + 4} color={HB_T} bend={0.2} />
			<Write x={1440} y={496} text="inter = between" at={K2.inter} size={40} color={HB_T} />
			<Chip x={900} y={730} segs={[{t: 'stronger intermolecular forces → higher boiling point'}]} at={K2.higher} size={32} />
			<Chip x={900} y={812} segs={[{t: 'boiling breaks O–H bonds'}]} at={K2.intact - 30} size={34} color={RED_T} strike={K2.intact + 4} />
			<Write x={1380} y={858} text="molecules stay whole" at={K2.intact + 14} size={42} color={RED_T} />
			{void K2.when}{void K2.so}{void K2.stronger}
		</SVG>
	);
};

// ---------- 3. dispersion ----------
const K3 = K('dispersion', {three: 'three kinds of', first: 'The first acts', moving: 'Electrons are always', dipole: 'temporary dipole', pushes: 'It pushes on', moment: 'for a moment', more: 'More electrons make', bigger: 'a bigger, more', f2: 'Fluorine boils', cl2: 'chlorine at', br2: 'bromine at', i2: 'and iodine', four: 'eighty-four'});
const HALS: [SubKey, El3][] = [['F2', 'F'], ['Cl2', 'Cl'], ['Br2', 'Br'], ['I2', 'I']];
const DIAS = HALS.map(([, el]) => diatomic(el, HAL_D[el]));
export const SceneDispersion: React.FC = () => {
	const f = useCurrentFrame();
	const steps = [K3.f2, K3.cl2, K3.br2, K3.i2];
	const k = steps.filter(t => f >= t).length - 1; // -1 before fluorine is named
	const ki = Math.max(0, k);
	const [key] = HALS[ki];
	const e = SUB[key].e;
	const grow = k <= 0 ? 0 : smooth(prog(f, steps[k], 18));
	const ePrev = k <= 0 ? e : SUB[HALS[ki - 1][0]].e;
	const eNow = lerp(ePrev, e, grow);
	const rx = 96 + eNow * 0.85, ry = 62 + eNow * 0.42;
	const sL = f < K3.dipole ? 0 : f < K3.moment ? 0.8 * smooth(prog(f, K3.dipole, 14)) : 0.8 * Math.sin((f - K3.moment) / 9 + Math.PI / 2);
	const sR = f < K3.pushes + 10 ? 0 : sL * smooth(prog(f, K3.pushes + 10, 16));
	const dl = prog(f, K3.moment, 12) * (0.5 + 0.5 * Math.abs(sL));
	const xs = [430, 1010], cy = 440;
	const sliderV = k < 0 ? 0 : (ki + grow - (k > 0 ? 1 : 0)) / 3;
	return (
		<SVG>
			<Heading text="Dispersion forces" at={0} />
			<Chip x={96} y={196} segs={[{t: '1 dispersion', c: DISP_T}, {t: '   2 dipole–dipole', c: DD_T}, {t: '   3 hydrogen bonding', c: HB_T}]} at={K3.three} size={32} />
			{xs.map((x, i) => (
				<g key={i}>
					<Cloud cx={x} cy={cy} rx={rx} ry={ry} s={i === 0 ? sL : sR} deltas={prog(f, i === 0 ? K3.dipole : K3.pushes + 10, 10)} />
					<Net3 net={DIAS[ki]} v={{cx: x, cy, u: 76, yaw: 0, pitch: 0}} rScale={0.85} />
				</g>
			))}
			<FLine a={[xs[0] + rx + 4, cy]} b={[xs[1] - rx - 4, cy]} color={DISP_S} o={dl} width={6} />
			<Sx x={720} y={640} text="dispersion: temporary dipoles, in all molecules" size={38} color={DISP_T} anchor="middle" weight={800} at={K3.moment + 10} />
			<Write x={1180} y={270} text="bigger cloud" at={K3.bigger} size={42} color={DISP_T} />
			<PenArrow a={[1190, 290]} b={[xs[1] + rx * 0.6, cy - ry + 8]} at={K3.bigger + 6} color={DISP_T} bend={0.25} />
			{/* the electron slider */}
			<Sx x={96} y={700} text="molecule" size={30} color={INK} weight={800} at={-1000} />
			<rect x={96} y={723} width={460} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			{HALS.map(([kk], i) => (
				<g key={kk}>
					<line x1={96 + (460 * i) / 3} x2={96 + (460 * i) / 3} y1={740} y2={752} stroke={INK} strokeWidth={3} />
					<Sx x={96 + (460 * i) / 3} y={790} text={SUB[kk].f} size={32} color={INK} anchor="middle" weight={800} at={-1000} />
				</g>
			))}
			<circle cx={96 + 460 * clamp01(sliderV)} cy={730} r={17} fill={CARD_F} stroke={DISP_S} strokeWidth={5} />
			<Readout x={640} y={690} w={280} text={`${Math.round(eNow)}`} label="electrons" size={52} color={DISP_T} frame={DISP_S} />
			<Readout x={960} y={690} w={360} text={k < 0 ? '?' : degC(SUB[key].bp)} label="boiling point" size={52} color={TERRA_T} frame={TERRA_T} />
			<Marks marks={HALS.map(([kk], i) => [kk, steps[i]] as [SubKey, number])} />
			<Write x={96} y={892} text="more electrons → stronger dispersion → higher boiling point" at={K3.four + 10} size={40} color={INK} />
			<Sx x={1820} y={936} text={SRC_BP} size={26} color={INK} anchor="end" weight={700} at={K3.four + 10} />
			{void K3.first}{void K3.moving}{void K3.more}{void DM}{void DP}
		</SVG>
	);
};

// ---------- the comparison card (scenes 4 to 6) ----------
export const CMP: SubKey[] = ['F2', 'CH3F', 'CH3OH'];
export const CMP_X = [330, 750, 1170];
/** Column centres of the compact card (narrower, so the gap labels fit beside the strip). */
export const CC_X = [300, 680, 1060];
const NETS_CMP = [diatomic('F', HAL_D.F), ch3x('F'), methanolNet()];
export const CmpNets = NETS_CMP;
/** Forces present per column (the chips fill as each scene explains them). */
export const FORCES: {t: string; c: string}[][] = [
	[{t: 'dispersion', c: DISP_T}],
	[{t: 'dispersion', c: DISP_T}, {t: '+ dipole–dipole', c: DD_T}],
	[{t: 'dispersion', c: DISP_T}, {t: '+ dipole–dipole', c: DD_T}, {t: '+ hydrogen bonding', c: HB_T}],
];
/** The compact card along the bottom (scenes 5 and 6): names, boiling points and the forces present. */
export const CompactCard: React.FC<{fill: number[]}> = ({fill}) => {
	const f = useCurrentFrame();
	return (
		<g>
			<rect x={96} y={706} width={1160} height={234} rx={18} fill={CARD_F} stroke="rgba(60,45,20,0.28)" strokeWidth={3} />
			<Sx x={120} y={748} text={`18 e^{−} each`} size={30} color={DISP_T} weight={800} at={-1000} />
			{CMP.map((k, i) => (
				<g key={k}>
					<Sx x={CC_X[i]} y={790} text={`${SUB[k].f}  ${degC(SUB[k].bp)}`} size={36} color={INK} anchor="middle" weight={800} at={-1000} />
					{f < fill[i] ? <Sx x={CC_X[i]} y={840} text="forces?" size={32} color={INK} anchor="middle" weight={700} at={-1000} /> : FORCES[i].map((s, j) => <Sx key={j} x={CC_X[i]} y={836 + j * 36} text={s.t} size={30} color={s.c} anchor="middle" weight={800} at={fill[i]} />)}
				</g>
			))}
		</g>
	);
};

// ---------- 4. an 18-electron comparison ----------
const K4 = K('fair-test', {see: 'To see the', eighteen: 'eighteen each', f2: 'Fluorine, F two', ch3f: 'Fluoromethane, C H', seventy: 'seventy-eight', ch3oh: 'And methanol', five: 'sixty-five', same: 'Same electron count', attraction: 'adding attraction'});
export const SceneFairTest: React.FC = () => {
	const f = useCurrentFrame();
	const yaw = 0.3 + f * 0.012;
	const at = [K4.f2, K4.ch3f, K4.ch3oh];
	const bpAt = [K4.f2 + 30, K4.seventy, K4.five];
	return (
		<SVG>
			<Heading text="An 18-electron comparison" at={0} />
			<rect x={96} y={200} width={1300} height={720} rx={20} fill={CARD_F} stroke="rgba(60,45,20,0.28)" strokeWidth={3} />
			<Sx x={130} y={268} text={`18 e^{−} each: a comparison`} size={44} color={INK} weight={800} at={-1000} />
			<Sx x={130} y={314} text="electron clouds and shapes still differ" size={30} color={INK} weight={700} at={-1000} />
			{CMP.map((k, i) => (
				<g key={k}>
					<Net3 net={NETS_CMP[i]} v={{cx: CMP_X[i], cy: 490, u: 116, yaw: yaw + i, pitch: 0.25}} rScale={1} />
					<Sx x={CMP_X[i]} y={690} text={SUB[k].f} size={44} color={INK} anchor="middle" weight={800} at={-1000} />
					<Sx x={CMP_X[i]} y={738} text={SUB[k].name} size={32} color={INK} anchor="middle" weight={700} at={-1000} />
					<ETag x={CMP_X[i]} y={790} n={SUB[k].e} anchor="middle" />
					<Sx x={CMP_X[i]} y={866} text={degC(SUB[k].bp)} size={44} color={TERRA_T} anchor="middle" weight={800} at={bpAt[i]} />
					<PenRing cx={CMP_X[i]} cy={490} rx={180} ry={150} at={at[i]} out={at[i] + 50} color={INK} />
				</g>
			))}
			<Marks marks={[['F2', K4.f2 + 30], ['CH3F', K4.seventy], ['CH3OH', K4.five]]} />
			<Gap a={SUB.F2.bp} b={SUB.CH3F.bp} label="?" at={K4.attraction} hand={false} />
			<Gap a={SUB.CH3F.bp} b={SUB.CH3OH.bp} label="?" at={K4.attraction + 8} hand={false} />
			<Write x={1414} y={sty(STRIP26, (SUB.F2.bp + SUB.CH3F.bp) / 2) - 40} text={`+${gap10(SUB.CH3F.bp, SUB.F2.bp)}`} at={K4.attraction + 16} size={40} color={TERRA_T} />
			<Write x={1414} y={sty(STRIP26, (SUB.CH3F.bp + SUB.CH3OH.bp) / 2) - 40} text={`+${gap10(SUB.CH3OH.bp, SUB.CH3F.bp)}`} at={K4.attraction + 22} size={40} color={TERRA_T} />
			{void K4.see}{void K4.eighteen}{void K4.same}
		</SVG>
	);
};

// ---------- 5. dipole-dipole ----------
const K5 = K('dipole-dipole', {polar: 'is a polar molecule', shapes: 'molecular shapes video', end: 'fluorine end', negative: 'The negative end', next: 'of the next', dd: "That's a dipole", adds: 'It adds to', fluorine: 'higher than fluorine'});
const CH3F = ch3x('F');
export const SceneDipole: React.FC = () => {
	const f = useCurrentFrame();
	const turn = smooth(prog(f, K5.next - 10, 30));
	// polish (30 Nov): the two molecules larger (u 100 to 136) and further apart; every offset below scales with k
	const k = 1.36;
	const A = {cx: 350, cy: 430}, B = {cx: 990, cy: 430};
	const vA = {cx: A.cx, cy: A.cy, u: 100 * k, yaw: 0, pitch: 0.2};
	const vB = {cx: B.cx, cy: B.cy, u: 100 * k, yaw: lerp(-1.4, 0, turn), pitch: 0.2};
	const aF = atomXY(CH3F, 1, vA), aC = atomXY(CH3F, 0, vA), bF = atomXY(CH3F, 1, vB), bC = atomXY(CH3F, 0, vB);
	const arr = prog(f, K5.end - 10, 14);
	return (
		<SVG>
			<Heading text="Dipole–dipole forces" at={0} />
			{/* polish (30 Nov): each molecule's electron cloud, permanently heavier at the fluorine end (a permanent dipole) */}
			<Cloud cx={(aC[0] + aF[0]) / 2} cy={A.cy} rx={190} ry={118} s={0.55} />
			<Cloud cx={(bC[0] + bF[0]) / 2} cy={B.cy} rx={lerp(130, 190, turn)} ry={118} s={0.55 * turn} />
			<Net3 net={CH3F} v={vA} rScale={1} />
			<Net3 net={CH3F} v={vB} rScale={1} />
			<DipoleArrow a={[aC[0] - 70 * k, aC[1] + 110 * k]} b={[aF[0] + 20 * k, aF[1] + 110 * k]} o={arr} />
			<DipoleArrow a={[bC[0] - 70 * k, bC[1] + 110 * k]} b={[bF[0] + 20 * k, bF[1] + 110 * k]} o={arr * (0.3 + 0.7 * turn)} />
			<Sx x={aF[0]} y={aF[1] - 52 * k} text="δ−" size={48} color={DM} anchor="middle" weight={800} at={K5.end} />
			<Sx x={aC[0] - 120 * k} y={aC[1] + 16} text="δ+" size={48} color={DP} anchor="middle" weight={800} at={K5.end} />
			<Sx x={bF[0]} y={bF[1] - 52 * k} text="δ−" size={48} color={DM} anchor="middle" weight={800} at={K5.next + 20} />
			<Sx x={bC[0] - 120 * k} y={bC[1] + 16} text="δ+" size={48} color={DP} anchor="middle" weight={800} at={K5.next + 20} />
			<FLine a={[aF[0] + 34 * k, aF[1] - 8 * k]} b={[bC[0] - 96 * k, bC[1] - 8 * k]} color={DD_S} o={prog(f, K5.negative, 12)} width={7} />
			<FLine a={[aF[0] + 34 * k, aF[1] + 24 * k]} b={[bC[0] - 96 * k, bC[1] + 24 * k]} color={DISP_S} o={prog(f, K5.adds, 12)} width={5} />
			<Write x={96} y={660} text="dipole–dipole: permanent dipoles, polar molecules only" at={K5.dd} size={38} color={DD_T} />
			<Write x={1200} y={520} text="dispersion too" at={K5.adds + 6} size={40} color={DISP_T} />
			<Write x={560} y={262} text="δ− to δ+" at={K5.negative + 10} size={44} color={DD_T} />
			<PenArrow a={[640, 282]} b={[(aF[0] + bC[0]) / 2 - 30, aF[1] - 40]} at={K5.negative + 16} color={DD_T} bend={0.2} />
			<CompactCard fill={[-1000, K5.fluorine, 1e9]} />
			<Marks marks={[['F2', -1000], ['CH3F', -1000], ['CH3OH', -1000]]} />
			<Gap a={SUB.F2.bp} b={SUB.CH3F.bp} label="?" at={-1000} out={K5.fluorine} hand={false} x={STRIP26.x - 120} />
			<Gap a={SUB.F2.bp} b={SUB.CH3F.bp} label={`about ${gap10(SUB.CH3F.bp, SUB.F2.bp)} °C`} at={K5.fluorine} x={STRIP26.x - 120} />
			<Gap a={SUB.CH3F.bp} b={SUB.CH3OH.bp} label="?" at={-1000} hand={false} />
			{void K5.polar}{void K5.shapes}{void WeakLine}{void HB_T}{void Lens}
		</SVG>
	);
};

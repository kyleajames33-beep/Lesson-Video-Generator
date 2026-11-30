// Y11 Chem M1 V25 scenes 1 to 5: v24's final frame (stand-in, opening.tsx) with the pencil line, two carbon lenses
// and the breath of CO2; molecular against network (two lenses); diamond with the bond switch (bonds per carbon 4,
// free electrons 0), the scratch that fails and the Mohs bar; graphite with the bond switch flipped (3 and 1), the
// delocalised drift along each sheet and the sheet tester (slide: covalent bonds broken stays 0); the heat test
// (bonds broken climbs only in the very-strong-heating zone). The property table builds from scene 3.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BONDS, DIAMOND, DRYICE, K, MOHS, PENCIL, T, pw} from './common';
import type {PDef} from './common';
import {
	BLUE, BLUE_T, CARD_F, Chip, DrawPath, EDot, Fade, Framed, Heading, INK, Lens, MohsBar, MohsMark, Net3, PenArrow, PenRing, Plate, PropTable, RED_T, Readout, Scratch, Sx,
	TERRA, TERRA_T, WEAK, WeakLine, Write, centreOf, clamp01, co2Net, diamondNet, graphiteNet, hops, lerp, methaneNet, nbrs, prog, projP, smooth,
} from './parts';
import type {MohsG, Net, NetView, TRow, Vec3} from './parts';
import {OPEN, V24Final, pencilTip} from './opening';

const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} />;
const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;

// ---------- shared structures ----------
export const DIA = diamondNet();
export const DIA_C = centreOf(DIA);
export const DIA_HOPS = hops(DIA, DIA_C);
/** The yaw that spreads the centre carbon's four bonds furthest apart on screen (pitch 0.3). */
export const DIA_YAW = 1.3;
export const GR3 = graphiteNet(3);
export const GR1_C = GR3.centre;
export const CO2 = co2Net();

// ---------- the property table rows (scenes 3, 4, 5 and 8) ----------
export const ROW_D: Omit<TRow, 'at'> = {name: 'diamond', cells: ['hardest (Mohs 10)', 'no', 'no melting; turns to graphite']};
export const ROW_G: Omit<TRow, 'at'> = {name: 'graphite', cells: ['soft, slippery', 'yes, along layers', 'no melting; sublimes above 3500 °C'], colors: [undefined, BLUE_T, TERRA_T]};
export const ROW_S: Omit<TRow, 'at'> = {name: 'SiO_2', cells: ['very hard (Mohs 7)', 'no', `melts at ${T.sio2Melt} °C`], colors: [undefined, undefined, TERRA_T]};
export const TABLE_Y = 790;

/** The pencil line (coded graphite trace). */
const PencilLine: React.FC<{x0: number; x1: number; y: number; at: number; w?: number}> = ({x0, x1, y, at, w = 7}) => {
	const pts = Array.from({length: 9}, (_, i) => `${lerp(x0, x1, i / 8)},${y + (i % 2 ? -10 : 10)}`).join(' L');
	return <DrawPath d={`M${pts}`} at={at} dur={30} color="#5a5650" width={w} />;
};

// ---------- 1. hook ----------
const K1 = K('hook', {puzzle: 'a puzzle', paper: 'onto paper', diamond: 'A diamond is', atoms: 'carbon atoms', sand: 'And sand', out: 'breathe out', joined: 'how the atoms'});
const L1P = {cx: 376, cy: 410, r: 80}, L1D = {cx: OPEN.diamond.cx, cy: 290, r: 76};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const tip = pencilTip();
	const yaw = 0.6 + f * 0.008;
	const lens = prog(f, K1.atoms, 16);
	const lab = K1.puzzle + 30;
	return (
		<SVG>
			<V24Final out={lab} />
			<Heading text="Same atoms, different structures" at={K1.joined} />
			{/* the three objects, labelled where v24's tags were */}
			<Sx x={OPEN.pencil.x + OPEN.pencil.w / 2} y={640} text="pencil: graphite" size={36} color={INK} anchor="middle" weight={800} at={lab + 6} />
			<Sx x={OPEN.diamond.cx} y={750} text="diamond" size={36} color={INK} anchor="middle" weight={800} at={lab + 6} />
			<Sx x={OPEN.quartz.cx} y={820} text="sand: quartz (SiO_2)" size={36} color={INK} anchor="middle" weight={800} at={lab + 6} />
			{/* soft: the pencil line */}
			<PencilLine x0={130} x1={600} y={720} at={K1.paper} />
			<Write x={130} y={800} text="soft: rubs off" at={K1.paper + 20} size={44} color={WEAK} />
			<PenArrow a={[tip[0] - 20, tip[1] + 34]} b={[590, 700]} at={K1.paper + 6} color={WEAK} bend={-0.3} />
			{/* hard */}
			<Write x={OPEN.diamond.cx} y={830} text="hard: scratches glass" at={K1.diamond + 10} size={44} color={INK} anchor="middle" />
			{/* both pure carbon: two small lenses */}
			<Lens id="v25l1p" cx={L1P.cx} cy={L1P.cy} r={L1P.r} o={lens}>
				<Net3 net={GR3} v={{cx: L1P.cx, cy: L1P.cy, u: 30, yaw: 0.2, pitch: 1.45}} atomO={i => (GR3.sheetOf[i] === 0 ? 1 : 0)} rScale={0.55} />
			</Lens>
			<Lens id="v25l1d" cx={L1D.cx} cy={L1D.cy} r={L1D.r} o={lens}>
				<Net3 net={DIA} v={{cx: L1D.cx, cy: L1D.cy, u: 36, yaw, pitch: 0.35}} rScale={0.4} />
			</Lens>
			<Fade at={K1.atoms + 10}>
				<line x1={L1P.cx} y1={L1P.cy + L1P.r} x2={L1P.cx} y2={OPEN.pencil.y + 4} stroke={INK} strokeWidth={3} strokeDasharray="6 6" />
				<line x1={L1D.cx} y1={L1D.cy + L1D.r} x2={L1D.cx} y2={OPEN.diamond.bottom - OPEN.diamond.h + 24} stroke={INK} strokeWidth={3} strokeDasharray="6 6" />
			</Fade>
			<Write x={(L1P.cx + L1D.cx) / 2} y={330} text="both pure carbon" at={K1.atoms + 20} size={46} color={INK} anchor="middle" />
			<PenArrow a={[(L1P.cx + L1D.cx) / 2 - 170, 340]} b={[L1P.cx + 86, L1P.cy - 20]} at={K1.atoms + 26} color={INK} bend={0.2} />
			<PenArrow a={[(L1P.cx + L1D.cx) / 2 + 170, 316]} b={[L1D.cx - 84, L1D.cy + 6]} at={K1.atoms + 26} color={INK} bend={-0.2} />
			{/* sand and the breath of CO2 */}
			<CO2Wisp x={1790} y0={740} y1={300} at={K1.out - 30} />
			<Chip x={1820} y={196} segs={[{t: 'CO_2: a gas'}]} at={K1.out} size={36} anchor="end" />
			<Write x={1600} y={292} text="same group: C and Si" at={K1.out + 10} size={40} color={INK} anchor="middle" />
			{void K1.sand}
		</SVG>
	);
};
/** Small CO2 molecules rising from y0 to y1 at x, looping, from frame `at`. */
export const CO2Wisp: React.FC<{x: number; y0: number; y1: number; at: number; n?: number; u?: number}> = ({x, y0, y1, at, n = 4, u = 22}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const o = prog(f, at, 14);
	return (
		<g opacity={o}>
			{Array.from({length: n}, (_, i) => {
				const t = (((f - at) * 0.6 + i * (100 / n)) % 100) / 100;
				const y = lerp(y0, y1, t);
				return <Net3 key={i} net={CO2} v={{cx: x + Math.sin(t * 6 + i) * 18, cy: y, u, yaw: 0.4 + i + f * 0.02, pitch: 0.3}} o={Math.min(1, (1 - t) * 4)} rScale={0.4} />;
			})}
		</g>
	);
};

// ---------- 2. molecular or network ----------
const K2 = K('molecular-or-network', {like: 'like carbon dioxide', most: 'Most covalent', separate: 'separate molecules,', inside: 'inside each molecule', molecules: 'between the molecules', network: 'A covalent network', join: 'Covalent bonds join', layers: 'in layers or', crystal: 'through the crystal', no: 'There are no', melt: 'So to melt', energy: 'of energy', three: 'A 3D network'});
const LM = {cx: 470, cy: 500, r: 230}, LN = {cx: 1430, cy: 500, r: 230};
/** Polish (30 Nov): the real substance each lens zooms into, in the middle band: dry ice (CO2 molecules) and diamond. */
const P2D = {cx: 850, bottom: 690, h: 150}, P2N = {cx: 1080, bottom: 690, h: 170};
const MOLS2: [number, number, number][] = [[-120, -110, 0.3], [90, -130, 1.9], [-150, 60, 2.6], [50, 30, 0.9], [150, 130, 2.2], [-40, 170, 1.4]];
export const MoleculeLens: React.FC<{c: {cx: number; cy: number; r: number}; id: string; dotsAt: number; glowAt?: number; spread?: number; leave?: number}> = ({c, id, dotsAt, glowAt, spread = 1, leave = 0}) => {
	const f = useCurrentFrame();
	const k = c.r / 210;
	const pos = MOLS2.map(([x, y], i) => [c.cx + x * k * spread, c.cy + y * k * spread - (i % 2 ? leave * 260 : 0)] as [number, number]);
	const dots = prog(f, dotsAt, 14) * (1 - leave);
	const glow = glowAt === undefined ? 0 : prog(f, glowAt, 12);
	const pairs: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 3], [3, 4], [2, 5], [3, 5], [1, 4]];
	return (
		<Lens id={id} cx={c.cx} cy={c.cy} r={c.r}>
			{pairs.map(([a, b], i) => {
				const A = pos[a], B = pos[b], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
				const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
				const fl = 0.75 + 0.25 * Math.sin(f / 5 + i);
				return <WeakLine key={i} a={[A[0] + ux * 52 * k, A[1] + uy * 52 * k]} b={[B[0] - ux * 52 * k, B[1] - uy * 52 * k]} o={dots * fl} />;
			})}
			{pos.map((p, i) => <Net3 key={i} net={CO2} v={{cx: p[0], cy: p[1], u: 40 * k, yaw: MOLS2[i][2] + f * 0.01, pitch: 0.25}} bondColor={() => (glow > 0.5 ? '#1c1916' : undefined)} bondW={() => 7 + glow * 3} rScale={0.62 * k} />)}
		</Lens>
	);
};
export const SceneMolNet: React.FC = () => {
	const f = useCurrentFrame();
	const grow = lerp(1.5, 5, smooth(clamp01((f - K2.join) / Math.max(30, K2.crystal + 20 - K2.join))));
	const yaw = 0.5 + f * 0.006;
	return (
		<SVG>
			<Heading text="Molecular or network?" at={0} />
			<Sx x={LM.cx} y={248} text="covalent molecular" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={LN.cx} y={248} text="covalent network" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			{/* the real substances the lenses zoom into */}
			<PB p={DRYICE} cx={P2D.cx} bottom={P2D.bottom} h={P2D.h} at={K2.like} />
			<Sx x={P2D.cx} y={P2D.bottom + 40} text="dry ice" size={32} color={INK} anchor="middle" weight={800} at={K2.like + 6} />
			<Sx x={P2D.cx} y={P2D.bottom + 76} text="(solid CO_2)" size={30} color={INK} anchor="middle" weight={800} at={K2.like + 6} />
			<Fade at={K2.like + 8}><line x1={P2D.cx - 112} y1={P2D.bottom - P2D.h / 2} x2={LM.cx + LM.r - 4} y2={LM.cy - 30} stroke={INK} strokeWidth={3} strokeDasharray="6 6" /></Fade>
			<PB p={DIAMOND} cx={P2N.cx} bottom={P2N.bottom} h={P2N.h} at={K2.network} />
			<Sx x={P2N.cx} y={P2N.bottom + 40} text="diamond" size={32} color={INK} anchor="middle" weight={800} at={K2.network + 6} />
			<Sx x={P2N.cx} y={P2N.bottom + 76} text="(pure carbon)" size={30} color={INK} anchor="middle" weight={800} at={K2.network + 6} />
			<Fade at={K2.network + 8}><line x1={P2N.cx + 96} y1={P2N.bottom - P2N.h / 2} x2={LN.cx - LN.r + 4} y2={LN.cy - 30} stroke={INK} strokeWidth={3} strokeDasharray="6 6" /></Fade>
			<MoleculeLens c={LM} id="v25l2m" dotsAt={K2.molecules} glowAt={K2.inside} />
			<Write x={LM.cx} y={762} text="weak attractions between molecules" at={K2.molecules + 6} size={40} color={WEAK} anchor="middle" />
			<Write x={96} y={330} text="strong bonds" at={K2.inside} size={40} color={INK} />
			<Write x={96} y={372} text="inside" at={K2.inside + 6} size={40} color={INK} />
			<PenArrow a={[180, 390]} b={[LM.cx - 150, LM.cy - 100]} at={K2.inside + 10} color={INK} bend={0.25} />
			<Lens id="v25l2n" cx={LN.cx} cy={LN.cy} r={LN.r}>
				<Net3 net={DIA} v={{cx: LN.cx, cy: LN.cy, u: 92, yaw, pitch: 0.35}} atomO={i => clamp01(grow - DIA_HOPS[i] + 0.5)} rScale={0.8} />
			</Lens>
			{/* in layers or in 3D */}
			<Fade at={K2.layers}>
				<Lens id="v25l2s" cx={1760} cy={330} r={64}>
					<Net3 net={GR3} v={{cx: 1760, cy: 330, u: 22, yaw: 0.2, pitch: 1.45}} atomO={i => (GR3.sheetOf[i] === 0 ? 1 : 0)} rScale={0.4} />
				</Lens>
				<Sx x={1760} y={428} text="layers" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
				<Lens id="v25l2t" cx={1760} cy={540} r={64}>
					<Net3 net={DIA} v={{cx: 1760, cy: 540, u: 20, yaw, pitch: 0.35}} rScale={0.36} />
				</Lens>
				<Sx x={1760} y={638} text="3D" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<Write x={LN.cx} y={762} text="bonded throughout" at={K2.crystal} size={40} color={INK} anchor="middle" />
			<Chip x={1820} y={800} segs={[{t: 'network: melting breaks covalent bonds'}]} at={K2.energy} size={38} anchor="end" />
			<Chip x={96} y={800} segs={[{t: 'all covalent substances melt easily'}]} at={K2.melt} size={36} color={RED_T} strike={K2.energy + 10} />
			<Write x={140} y={918} text="only molecular ones" at={K2.energy + 20} size={42} color={RED_T} />
			<Write x={1140} y={918} text="3D network: scratching breaks bonds too" at={K2.three} size={38} color={INK} />
			<PenRing cx={1240} cy={906} rx={70} ry={30} at={K2.three + 30} color={INK} />
			{void K2.most}{void K2.separate}{void K2.no}
		</SVG>
	);
};

// ---------- the bond switch readouts (scenes 3 and 4) ----------
export const BondReads: React.FC<{x: number; y: number; w: number; bonds: number; free: number; freeAt?: number; o?: number}> = ({x, y, w, bonds, free, o = 1}) => (
	<g opacity={o}>
		<Readout x={x} y={y} w={w} text={String(bonds)} label="bonds per carbon" size={52} />
		<Readout x={x} y={y + 130} w={w} text={String(free)} label="free electrons per carbon" size={52} color={BLUE_T} frame={BLUE_T} />
	</g>
);
/** Numbers 1..n at the midpoints of the centre atom's bonds (pushed out a little). */
const BondNums: React.FC<{net: Net; c: number; v: NetView; ks: number[]; at: number; step?: number; out?: number; size?: number}> = ({net, c, v, ks, at, step = 10, out, size = 32}) => {
	const f = useCurrentFrame();
	const pc = projP(net.atoms[c].p, v);
	return (
		<g>
			{ks.map((k, i) => {
				const [a, b] = net.bonds[k];
				const o = a === c ? b : a;
				const po = projP(net.atoms[o].p, v);
				const mx = (pc.x + po.x) / 2, my = (pc.y + po.y) / 2;
				const nx = -(po.y - pc.y), ny = po.x - pc.x, L = Math.hypot(nx, ny) || 1;
				const vv = prog(f, at + i * step, 10) * (out === undefined ? 1 : 1 - prog(f, out, 10));
				if (vv <= 0.01) return null;
				return (
					<g key={k} opacity={vv}>
						<circle cx={mx + (nx / L) * 30} cy={my + (ny / L) * 30} r={size * 0.62} fill={CARD_F} stroke={INK} strokeWidth={3} />
						<Sx x={mx + (nx / L) * 30} y={my + (ny / L) * 30 + size * 0.36} text={String(i + 1)} size={size} color={INK} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- 3. diamond ----------
const K3 = K('diamond', {start: 'Start with diamond', four: 'forms four covalent', tetra: 'a tetrahedron', methane: 'we saw for methane', repeats: 'That pattern repeats', network: '3D network', scratch: 'To scratch it', hardest: 'the hardest natural', ten: 'a ten on', ranks: 'which ranks minerals', all: 'And all four', none: 'none are free', elec: 'conduct electricity'});
const L3 = {cx: 1440, cy: 430, r: 250};
const METH = methaneNet();
const MG3: MohsG = {x0: 520, x1: 1110, y: 600};
export const SceneDiamond: React.FC = () => {
	const f = useCurrentFrame();
	const v: NetView = {cx: L3.cx, cy: L3.cy, u: 70, yaw: DIA_YAW + Math.max(0, f - K3.network) * 0.004, pitch: 0.3};
	// polish (30 Nov): a close-up of one carbon's four bonds that pulls back as the network grows
	const vBig: NetView = {...v, u: lerp(136, 92, smooth(prog(f, K3.network, 40)))};
	const cb = nbrs(DIA, DIA_C);
	const grow = f < K3.network ? 1 : lerp(1, 5, smooth(prog(f, K3.network, 40)));
	const bondIn = (k: number) => {
		const i = cb.findIndex(q => q.k === k);
		return i < 0 ? 1 : prog(f, K3.four + 8 + i * 12, 10);
	};
	const glow = prog(f, K3.all, 12);
	const tet = prog(f, K3.tetra, 14) * (1 - prog(f, K3.network, 14));
	const pn = cb.map(q => projP(DIA.atoms[q.j].p, vBig));
	return (
		<SVG>
			<Heading text="Diamond: four bonds, locked" at={0} />
			<PB p={DIAMOND} cx={270} bottom={720} h={330} />
			<Sx x={270} y={772} text="diamond" size={36} color={INK} anchor="middle" weight={800} at={-1000} out={K3.elec - 16} />
			<Scratch a={[120, 400]} b={[440, 530]} at={K3.scratch} stop={0.32} />
			<Write x={110} y={330} text="scratch stops" at={K3.scratch + 34} size={40} color={RED_T} />
			{/* the methane it echoes, while the tetrahedron is drawn */}
			<Fade at={K3.methane} out={K3.ten - 20}>
				<Net3 net={METH} v={{cx: 1010, cy: 550, u: 104, yaw: 0.5 + f * 0.01, pitch: 0.3}} rScale={0.9} />
				<Sx x={1010} y={712} text="methane, CH_4" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<BondReads x={520} y={240} w={300} bonds={BONDS.diamond.bonds} free={BONDS.diamond.free} />
			<PenRing cx={556} cy={409} rx={50} ry={46} at={K3.none} color={BLUE_T} />
			<Write x={840} y={426} text="0 free" at={K3.none + 8} size={46} color={BLUE_T} />
			<Lens id="v25l3" cx={L3.cx} cy={L3.cy} r={L3.r}>
				<Net3 net={DIA} v={vBig} atomO={i => clamp01(grow - DIA_HOPS[i] + 0.5)} bondO={k => bondIn(k)} bondColor={k => (glow > 0.5 && cb.some(q => q.k === k) ? '#d18f1f' : undefined)} bondW={k => (cb.some(q => q.k === k) ? 7 + glow * 4 : 7)} ring={i => (i === DIA_C ? BLUE_T : undefined)} />
				{tet > 0.01 ? <g opacity={tet}>{[[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b], i) => <line key={i} x1={pn[a].x} y1={pn[a].y} x2={pn[b].x} y2={pn[b].y} stroke={INK} strokeWidth={3} strokeDasharray="10 7" />)}</g> : null}
				<BondNums net={DIA} c={DIA_C} v={vBig} ks={cb.map(q => q.k)} at={K3.four + 10} step={12} out={K3.network} />
			</Lens>
			<Write x={L3.cx + 60} y={772} text="109.5° (like methane)" at={K3.tetra + 10} size={38} color={INK} anchor="middle" out={K3.network + 20} />
			<Write x={L3.cx} y={772} text="one giant 3D network" at={K3.network + 20} size={40} color={INK} anchor="middle" out={K3.all} />
			<Write x={L3.cx} y={772} text="all 4 outer electrons in bonds: none free" at={K3.all + 10} size={34} color={BLUE_T} anchor="middle" out={K3.elec - 16} />
			<MohsBar g={MG3} at={K3.ten} />
			<MohsMark g={MG3} v={MOHS.diamond} label="diamond 10" at={K3.ten + 10} />
			<PropTable y={TABLE_Y} rows={[{...ROW_D, at: K3.elec}]} o={prog(f, K3.elec - 10, 14)} />
			{void K3.start}{void K3.methane}{void K3.repeats}{void K3.ranks}{void Framed}
		</SVG>
	);
};

// ---------- 4. graphite ----------
const K4 = K('graphite', {uses: 'Graphite uses', three: 'only three others', hex: 'sheets of hexagons', leaves: 'That leaves one', deloc: 'are delocalised', sheet: 'the whole sheet', conducts: 'So graphite conducts', layers: 'along its layers', between: 'Between the sheets', slide: 'the sheets slide', slippery: 'feels slippery', write: 'as you write'});
export const L4 = {cx: 1340, cy: 410, r: 250};
/** Graphite stack view in the lens: pitch from flat-on (sheet seen from above) to the side view. */
export const grView = (f: number, side: number): NetView => ({cx: L4.cx, cy: L4.cy, u: lerp(72, 62, side), yaw: 0.25 + f * 0.003, pitch: lerp(1.42, 0.42, side)});
/** Drift dots in a sheet plane: s = sheet index, k = lane, t = time. */
export const driftPts = (s: number, n: number, f: number, speed = 0.012): Vec3[] => {
	const y = (1 - s) * 2.36;
	return Array.from({length: n}, (_, i) => {
		const lane = (i % 3) - 1;
		const u = ((f * speed + i * 0.37) % 1) * 5.2 - 2.6;
		return [u, y, lane * 1.1 + (s % 2 ? 0.5 : -0.5)] as Vec3;
	});
};
export const GraphiteLens: React.FC<{f: number; side: number; others: number; drift: number; slide?: number; strong?: number; weak?: number; broken?: number; breakOrder?: number[]}> = ({f, side, others, drift, slide = 0, strong = 0, weak = 0, broken = 0, breakOrder = []}) => {
	const v = grView(f, side);
	const cb = nbrs(GR3, GR1_C);
	const brokenSet = new Set(breakOrder.slice(0, broken));
	const centreFree = projP([GR3.atoms[GR1_C].p[0] + 0.32, GR3.atoms[GR1_C].p[1] + 0.35, GR3.atoms[GR1_C].p[2]], v);
	// weak attraction lines between sheets (from a few top-sheet atoms straight down)
	const tops = GR3.atoms.map((a, i) => ({a, i})).filter(q => GR3.sheetOf[q.i] === 0 && Math.abs(q.a.p[2]) < 1.6 && Math.abs(q.a.p[0]) < 2).slice(0, 6);
	return (
		<Lens id="v25l4" cx={L4.cx} cy={L4.cy} r={L4.r}>
			<Net3 net={GR3} v={v} atomO={i => (GR3.sheetOf[i] === 0 ? 1 : others)} shift={i => (GR3.sheetOf[i] === 0 ? [slide, 0, 0] : [0, 0, 0])}
				bondO={k => (brokenSet.has(k) ? 0 : 1)} bondColor={() => (strong > 0.5 ? '#141210' : undefined)} bondW={() => 7 + strong * 3}
				ring={i => (i === GR1_C && others < 0.5 ? BLUE_T : undefined)} />
			{weak > 0.01 ? tops.map((q, j) => [0, 1].map(s => {
				const pa = projP([q.a.p[0] + (s === 0 ? slide : 0), q.a.p[1] - s * 2.36 - 0.3, q.a.p[2]], v), pb = projP([q.a.p[0], q.a.p[1] - (s + 1) * 2.36 + 0.3, q.a.p[2]], v);
				return <WeakLine key={j + '-' + s} a={[pa.x, pa.y]} b={[pb.x, pb.y]} o={weak * (0.8 + 0.2 * Math.sin(f / 6 + j))} width={4} />;
			})) : null}
			{drift > 0.01 ? [0, 1, 2].map(s => (s === 0 || others > 0.5 ? driftPts(s, 9, f).map((p, i) => {
				const q = projP([p[0] + (s === 0 ? slide : 0), p[1] + 0.32, p[2]], v);
				return <EDot key={s + '-' + i} x={q.x} y={q.y} r={8} o={drift} />;
			}) : null)) : null}
			{others < 0.5 ? <EDot x={centreFree.x} y={centreFree.y} r={10} o={1 - others * 2} /> : null}
			{void cb}
		</Lens>
	);
};
export const SceneGraphite: React.FC = () => {
	const f = useCurrentFrame();
	const side = smooth(prog(f, K4.layers - 10, 30));
	const others = prog(f, K4.layers, 20);
	const drift = prog(f, K4.sheet, 14);
	const weak = prog(f, K4.between, 14);
	const slide = lerp(0, 1.3, smooth(clamp01((f - K4.slide) / 50))) * (1 - smooth(clamp01((f - K4.slide - 80) / 50)));
	const v = grView(f, side);
	const cb = nbrs(GR3, GR1_C);
	const sv = clamp01((f - K4.slide) / 50) * (1 - clamp01((f - K4.slide - 80) / 50));
	return (
		<SVG>
			<Heading text="Graphite: three bonds and one free" at={0} />
			<Plate p={PENCIL} x={96} y={206} h={(460 / PENCIL.box[2]) * PENCIL.box[3]} />
			<PencilLine x0={110} x1={540} y={300} at={-1000} w={f >= K4.write ? 7 + 6 * prog(f, K4.write, 20) : 7} />
			<BondReads x={96} y={384} w={300} bonds={BONDS.graphite.bonds} free={BONDS.graphite.free} />
			<PenRing cx={132} cy={553} rx={50} ry={46} at={K4.leaves} color={BLUE_T} />
			<Write x={410} y={570} text="1 free" at={K4.leaves + 8} size={46} color={BLUE_T} />
			<GraphiteLens f={f} side={side} others={others} drift={drift} slide={slide} weak={weak} />
			{others < 0.5 ? <BondNums net={GR3} c={GR1_C} v={v} ks={cb.map(q => q.k)} at={K4.three} step={12} out={K4.layers - 10} /> : null}
			<Write x={L4.cx} y={714} text="like chicken wire: hexagons" at={K4.hex} size={38} color={INK} anchor="middle" out={K4.conducts} />
			<Write x={L4.cx} y={714} text="conducts along the layers" at={K4.layers + 10} size={40} color={BLUE_T} anchor="middle" />
			{/* the sheet tester */}
			<Fade at={K4.between}>
				<Sx x={600} y={262} text="weak attractions between" size={32} color={WEAK} weight={800} at={-1000} />
				<Sx x={600} y={302} text="layers (dispersion forces)" size={32} color={WEAK} weight={800} at={-1000} />
			</Fade>
			<Fade at={-1000}>
				<HTester x={600} y={430} v={sv} label="slide the top sheet" />
				<Readout x={600} y={500} w={420} text="0" label="covalent bonds broken" size={52} />
			</Fade>
			<PenArrow a={[1000, 290]} b={[L4.cx - 110, L4.cy - 20]} at={K4.between + 6} color={WEAK} bend={-0.2} />
			<Write x={600} y={670} text="slides, nothing breaks" at={K4.slide + 40} size={42} color={WEAK} />
			<PropTable y={TABLE_Y} rows={[{...ROW_D, at: -1000}, {...ROW_G, at: K4.write, cellAt: [K4.write, K4.write + 8, 1e9]}]} />
			{void K4.uses}{void K4.deloc}{void K4.slippery}{void BLUE}
		</SVG>
	);
};
/** The slide control of the sheet tester. */
const HTester: React.FC<{x: number; y: number; v: number; label: string}> = ({x, y, v, label}) => {
	const x1 = x + 400;
	const kx = lerp(x, x1, clamp01(v));
	return (
		<g>
			<Sx x={x} y={y - 30} text={label} size={30} color={INK} weight={800} at={-1000} />
			<rect x={x} y={y - 7} width={x1 - x} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			<rect x={kx - 26} y={y - 18} width={52} height={36} rx={10} fill={CARD_F} stroke={INK} strokeWidth={4} />
			<path d={`M${kx - 12},${y} l8,-7 l0,14 z M${kx + 12},${y} l-8,-7 l0,14 z`} fill={INK} />
		</g>
	);
};

// ---------- 5. soft, but not easy to melt ----------
const K5 = K('soft-not-weak', {soft: 'Graphite is soft', liquid: 'into a liquid', sheet: 'inside every sheet', stays: 'So graphite stays', celsius: 'degrees Celsius', describes: 'Soft and slippery', weak: 'bonds are weak'});
/** In-sheet bonds in a fixed shuffled order (for the heat test). */
const BREAK_ORDER = GR3.bonds.map((_, k) => k).sort((a, b) => ((a * 7919) % 97) - ((b * 7919) % 97));
const MAX_BROKEN = 40;
export const SceneSoftNotWeak: React.FC = () => {
	const f = useCurrentFrame();
	const strong = prog(f, K5.sheet, 12);
	const heat = smooth(clamp01((f - K5.stays + 10) / Math.max(40, K5.celsius + 40 - K5.stays)));
	const tC = 25 + heat * (4000 - 25);
	const zone = (T.graphiteZone - 25) / (4000 - 25);
	const broken = Math.round(MAX_BROKEN * smooth(clamp01((heat - zone) / (1 - zone))) ** 1.5);
	const tText = tC >= T.graphiteZone ? `above ${T.graphiteZone} °C` : `${Math.round(tC / 100) * 100} °C`;
	return (
		<SVG>
			<Heading text="Soft, but not easy to melt" at={0} />
			<GraphiteLens f={f + 999} side={1} others={1} drift={0} strong={strong} weak={1} broken={broken} breakOrder={BREAK_ORDER} />
			<Write x={1610} y={300} text="strong:" at={K5.sheet + 6} size={40} color={INK} />
			<Write x={1610} y={344} text="inside sheets" at={K5.sheet + 12} size={40} color={INK} />
			<Write x={1610} y={500} text="weak:" at={-1000} size={40} color={WEAK} />
			<Write x={1610} y={544} text="between sheets" at={-1000} size={40} color={WEAK} />
			<PenArrow a={[1600, 330]} b={[L4.cx + 150, L4.cy - 40]} at={K5.sheet + 16} color={INK} bend={0.2} />
			<PenArrow a={[1600, 520]} b={[L4.cx + 170, L4.cy + 60]} at={-1000} color={WEAK} bend={-0.2} />
			{/* the heat test */}
			<Sx x={96} y={350} text="heat" size={30} color={TERRA_T} weight={800} at={-1000} />
			<rect x={96} y={373} width={460} height={14} rx={7} fill="#e9e1d1" stroke={INK} strokeWidth={2.5} />
			<rect x={96 + 460 * zone} y={373} width={460 * (1 - zone)} height={14} rx={7} fill={TERRA} />
			<circle cx={96 + 460 * heat} cy={380} r={17} fill={CARD_F} stroke={TERRA_T} strokeWidth={5} />
			<Sx x={96} y={432} text="very strong heating (above about 3500 °C)" size={30} color={TERRA_T} weight={800} at={-1000} />
			<Readout x={96} y={490} w={460} text={tText} label="temperature" size={52} color={TERRA_T} frame={TERRA_T} />
			<Readout x={600} y={490} w={420} text={String(broken)} label="covalent bonds broken (model)" size={52} />
			<Write x={600} y={636} text="only with very strong heating" at={K5.celsius} size={38} color={TERRA_T} />
			<Sx x={600} y={262} text="model: how fast it sublimes depends" size={28} color={INK} weight={700} at={K5.stays} />
			<Sx x={600} y={298} text="on temperature and pressure" size={28} color={INK} weight={700} at={K5.stays} />
			<Chip x={96} y={664} segs={[{t: 'graphite is soft, so its bonds are weak'}]} at={K5.describes + 20} size={34} color={RED_T} strike={K5.weak + 10} />
			<Write x={900} y={712} text="weak between layers only" at={K5.weak + 20} size={42} color={RED_T} />
			<PropTable y={TABLE_Y} rows={[{...ROW_D, at: -1000}, {...ROW_G, at: -1000, cellAt: [-1000, -1000, K5.celsius]}]} />
			{void K5.soft}{void K5.liquid}{void PenArrow}{void EDot}
		</SVG>
	);
};

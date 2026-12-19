// Y11 Chem M1 V26 scenes 6 to 10: hydrogen bonds between two methanol molecules (the very positive H, violet lone
// pairs, the two-condition box); the water or hydrogen sulfide prediction (3 s countdown); water against H2S and
// methane (a hydrogen-bonded water cluster, the summary rows); iodine above water (total attraction); the method
// checklist and the H-FON memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {K, SUB, degC, gap10, hold} from './common';
import {
	CARD_F, Chip, Cloud, Countdown, Lens, DD_S, DD_T, DISP_S, DISP_T, DM, DP, E_BL, E_BL_T, ETag, FLine, Fade, Framed, HAL_D, HB_S, HB_T, Heading, INK, Lobes, Net3, OX_F, OX_T, PenArrow, PenRing, RED_T, Sx,
	TERRA_T, Write, atomXY, diatomic, h2s26, lerp, methaneNet, methanolNet, prog, smooth, water26,
} from './parts';
import type {NetView} from './parts';
import {CMP, CmpNets, CompactCard, FORCES, Gap, Marks} from './s1';

const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const MEOH = methanolNet(), WAT = water26(), H2S = h2s26(), CH4 = methaneNet(), I2 = diatomic('I', HAL_D.I);
/** Screen direction (unit) from a to b. */
const dir = (a: [number, number], b: [number, number]): [number, number] => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
const rot = (d: [number, number], a: number): [number, number] => [d[0] * Math.cos(a) - d[1] * Math.sin(a), d[0] * Math.sin(a) + d[1] * Math.cos(a)];
/** Lone-pair directions on an O (or S) bonded to the given neighbours: away from the bonds, splayed. */
export const lpDirs = (o: [number, number], nb: [number, number][]): [number, number][] => {
	const s = nb.reduce((acc, p) => { const d = dir(o, p); return [acc[0] + d[0], acc[1] + d[1]] as [number, number]; }, [0, 0] as [number, number]);
	const away = dir([0, 0], [-s[0], -s[1]]);
	return [rot(away, -0.55), rot(away, 0.55)];
};

// ---------- 6. hydrogen bonds ----------
const K6 = K('hydrogen-bonds', {pulls: 'pulls the shared', further: 'Methanol goes further', oxygen: 'bonded directly to', positive: 'very positive', attracted: 'That hydrogen is', molecule: 'in the next molecule', hb: "That's a hydrogen", only: 'It forms only', atoms: 'of those atoms', despite: 'Despite its name', strongest: 'strongest of the three', fluoro: 'higher than fluoromethane'});
export const SceneHBonds: React.FC = () => {
	const f = useCurrentFrame();
	// polish (30 Nov): both methanol molecules larger (u 110 to 136); offsets scale with k
	const k = 1.24;
	const vA: NetView = {cx: 320, cy: 352, u: 110 * k, yaw: 0, pitch: 0.15};
	const aH = atomXY(MEOH, 2, vA), aO = atomXY(MEOH, 1, vA), aC = atomXY(MEOH, 0, vA);
	// B is turned (yaw pi) and placed so its oxygen sits below right of A's O-H hydrogen
	const vB0: NetView = {cx: 0, cy: 0, u: 110 * k, yaw: Math.PI, pitch: 0.15};
	const bO0 = atomXY(MEOH, 1, vB0);
	const vB: NetView = {...vB0, cx: aH[0] + 70 * k - bO0[0], cy: aH[1] + 120 * k - bO0[1]};
	const bO = atomXY(MEOH, 1, vB), bC = atomXY(MEOH, 0, vB), bH = atomXY(MEOH, 2, vB);
	const lpA = lpDirs(aO, [aC, aH]), lpB = lpDirs(bO, [bC, bH]);
	const lobeB: [number, number] = [bO[0] + lpB[0][0] * 36 * k, bO[1] + lpB[0][1] * 36 * k];
	const lobeB2: [number, number] = [bO[0] + lpB[1][0] * 36 * k, bO[1] + lpB[1][1] * 36 * k];
	const tgt = Math.hypot(lobeB[0] - aH[0], lobeB[1] - aH[1]) < Math.hypot(lobeB2[0] - aH[0], lobeB2[1] - aH[1]) ? lobeB : lobeB2;
	const hb = prog(f, K6.molecule, 14);
	// the O-H bond close-up (until the two-condition box takes its place): O 3.4 pulls the shared pair from H 2.2
	const pull = smooth(prog(f, K6.pulls, 30));
	const ohO = prog(f, K6.oxygen, 12) * (1 - prog(f, K6.only - 16, 12));
	const OH = {h: 1000, o: 1330, y: 290};
	const pairX = lerp((OH.h + OH.o) / 2, OH.o - 78, pull);
	return (
		<SVG>
			<Heading text="Hydrogen bonds" at={0} />
			{ohO > 0.005 ? (
				<g opacity={ohO}>
					<line x1={OH.h + 36} y1={OH.y} x2={OH.o - 54} y2={OH.y} stroke={INK} strokeWidth={6} />
					<circle cx={OH.h} cy={OH.y} r={36} fill="#ffffff" stroke={INK} strokeWidth={4} />
					<Sx x={OH.h} y={OH.y + 13} text="H" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
					<circle cx={OH.o} cy={OH.y} r={54} fill={OX_F} stroke={OX_T} strokeWidth={4} />
					<Sx x={OH.o} y={OH.y + 14} text="O" size={40} color="#ffffff" anchor="middle" weight={800} at={-1000} />
					<circle cx={pairX} cy={OH.y - 11} r={9} fill={E_BL} stroke={E_BL_T} strokeWidth={2} />
					<circle cx={pairX} cy={OH.y + 11} r={9} fill={E_BL} stroke={E_BL_T} strokeWidth={2} />
					<Sx x={OH.h} y={OH.y + 84} text="H 2.2" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
					<Sx x={OH.o} y={OH.y + 100} text="O 3.4" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
					<Sx x={(OH.h + OH.o) / 2} y={OH.y - 64} text="electronegativity: O pulls the shared pair" size={30} color={INK} anchor="middle" weight={700} at={K6.pulls} />
					<Sx x={OH.h - 92} y={OH.y + 15} text="δ+" size={44} color={DP} anchor="middle" weight={800} at={K6.positive} />
				</g>
			) : null}
			<Net3 net={MEOH} v={vA} ring={i => (i === 2 && f >= K6.positive ? DP : undefined)} rScale={1.05} />
			<Net3 net={MEOH} v={vB} rScale={1.05} />
			<Lobes p={aO} dirs={lpA} o={prog(f, K6.oxygen, 12)} />
			<Lobes p={bO} dirs={lpB} o={prog(f, K6.oxygen, 12)} />
			<Sx x={aH[0] - 40 * k} y={aH[1] + 52 * k} text="δ+" size={44} color={DP} anchor="middle" weight={800} at={K6.positive} />
			<Sx x={aO[0] - 6} y={aO[1] - 60 * k} text="δ−" size={44} color={DM} anchor="middle" weight={800} at={K6.oxygen + 10} />
			<FLine a={[aH[0] + 12, aH[1] + 10]} b={[tgt[0] - 6, tgt[1] - 6]} color={HB_S} o={hb} width={7} />
			<Write x={560} y={300} text="hydrogen bond" at={K6.hb} size={46} color={HB_T} />
			<PenArrow a={[640, 320]} b={[(aH[0] + tgt[0]) / 2 + 14, (aH[1] + tgt[1]) / 2 - 6]} at={K6.hb + 6} color={HB_T} bend={-0.25} />
			<PenRing cx={(aH[0] + tgt[0]) / 2} cy={(aH[1] + tgt[1]) / 2} rx={80} ry={66} at={K6.strongest} color={HB_T} />
			<Write x={96} y={668} text="H to lone pair" at={K6.strongest + 6} size={42} color={HB_T} />
			{/* the two conditions */}
			<Fade at={K6.only}>
				<rect x={820} y={196} width={660} height={190} rx={16} fill={CARD_F} stroke={HB_T} strokeWidth={4} />
				<Sx x={846} y={250} text="1  H bonded to N, O or F" size={34} color={HB_T} weight={800} at={-1000} />
				<Sx x={846} y={306} text="2  a lone pair on N, O or F" size={34} color={HB_T} weight={800} at={K6.atoms - 20} />
				<Sx x={890} y={352} text="in the next molecule" size={34} color={HB_T} weight={800} at={K6.atoms - 20} />
			</Fade>
			<Sx x={820} y={440} text="an attraction between molecules," size={34} color={INK} weight={800} at={K6.despite} />
			<Sx x={820} y={482} text="not a covalent bond" size={34} color={INK} weight={800} at={K6.despite} />
			<CompactCard fill={[-1000, -1000, K6.fluoro]} />
			<Marks marks={[['F2', -1000], ['CH3F', -1000], ['CH3OH', -1000]]} />
			<Gap a={SUB.F2.bp} b={SUB.CH3F.bp} label={`about ${gap10(SUB.CH3F.bp, SUB.F2.bp)} °C`} at={-1000} />
			<Gap a={SUB.CH3F.bp} b={SUB.CH3OH.bp} label="?" at={-1000} out={K6.fluoro} hand={false} />
			<Gap a={SUB.CH3F.bp} b={SUB.CH3OH.bp} label={`about ${gap10(SUB.CH3OH.bp, SUB.CH3F.bp)} °C`} at={K6.fluoro} />
			{void K6.further}{void K6.attracted}{void Chip}
		</SVG>
	);
};

// ---------- 7. prediction ----------
const K7 = K('prediction', {quick: 'Quick prediction', bent: 'both bent molecules', oxygen: 'Oxygen is much', which: 'Which one', think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('prediction');
	const vW: NetView = {cx: 470, cy: 540, u: 150, yaw: 0, pitch: 0.1}, vS: NetView = {cx: 1060, cy: 550, u: 140, yaw: 0, pitch: 0.1};
	const wO = atomXY(WAT, 0, vW), sS = atomXY(H2S, 0, vS);
	return (
		<SVG>
			<Heading text="Quick prediction" at={0} />
			<Chip x={560} y={196} segs={[{t: 'H_2O or H_2S: hydrogen bonds?'}]} at={K7.quick} size={44} />
			<Lens id="v26l7w" cx={470} cy={520} r={215}><Net3 net={WAT} v={vW} rScale={1.3} /><Lobes p={wO} dirs={lpDirs(wO, [atomXY(WAT, 1, vW), atomXY(WAT, 2, vW)])} r={56} /></Lens>
			<Lens id="v26l7s" cx={1060} cy={520} r={215}><Net3 net={H2S} v={vS} rScale={1.3} /><Lobes p={sS} dirs={lpDirs(sS, [atomXY(H2S, 1, vS), atomXY(H2S, 2, vS)])} r={66} /></Lens>
			<Sx x={470} y={790} text="water, H_2O" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1060} y={790} text="hydrogen sulfide, H_2S" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			<Write x={470} y={856} text="O: very electronegative" at={K7.oxygen} size={40} color={DM} anchor="middle" />
			<Write x={1060} y={856} text="S: much less" at={K7.oxygen + 10} size={40} color={INK} anchor="middle" />
			<Fade at={-1000}>
				<rect x={1380} y={300} width={440} height={150} rx={14} fill={CARD_F} stroke={HB_T} strokeWidth={3} />
				<Sx x={1400} y={350} text="1  H on N, O or F" size={30} color={HB_T} weight={800} at={-1000} />
				<Sx x={1400} y={400} text="2  a lone pair on N, O or F" size={30} color={HB_T} weight={800} at={-1000} />
			</Fade>
			<Countdown start={h.startFrame} end={h.endFrame} x={1600} y={640} r={64} ringFrom={K7.think} />
			{void K7.bent}{void K7.which}{void f}
		</SVG>
	);
};

// ---------- 8. water against hydrogen sulfide and methane ----------
const K8 = K('water-h2s', {water: 'Water. Its', each: 'each oxygen has', bond: 'hydrogen bond to', sulfur: "Sulfur isn't", only: 'only dispersion and', why: "That's why water", electrons: 'has more electrons', methane: 'And methane is', three: 'lowest of the three'});
const WCL: [number, number, number][] = [[0, 0, 0], [-120, -70, 2.4], [115, -80, 4.1], [-100, 95, 1.1], [110, 90, 5.3]];
export const SceneWaterH2S: React.FC = () => {
	const f = useCurrentFrame();
	// polish (30 Nov): all three groups larger (spacing and molecule size times 1.25)
	const k = 1.25;
	const W = {cx: 340, cy: 430}, S = {cx: 830, cy: 430}, M = {cx: 1200, cy: 430};
	const hbo = prog(f, K8.bond, 14);
	const so = prog(f, K8.sulfur, 14);
	return (
		<SVG>
			<Heading text="Water against H_2S and CH_4" at={0} />
			{/* water cluster */}
			{WCL.map(([x, y], i) => WCL.map(([x2, y2], j) => (j > i && Math.hypot(x - x2, y - y2) < 190 ? <FLine key={i + '-' + j} a={[W.cx + (x + (x2 - x) * 0.28) * k, W.cy + (y + (y2 - y) * 0.28) * k]} b={[W.cx + (x + (x2 - x) * 0.72) * k, W.cy + (y + (y2 - y) * 0.72) * k]} color={HB_S} o={hbo} width={6} /> : null)))}
			{WCL.map(([x, y], i) => <Net3 key={i} net={WAT} v={{cx: W.cx + x * k, cy: W.cy + y * k, u: 58 * k, yaw: 0, pitch: 0.1}} shift={() => [0, 0, 0]} rScale={0.62} scaleR={1} bondW={() => 7} atomO={() => 1} ring={() => undefined} o={1} />)}
			<ETag x={W.cx} y={236} n={SUB.H2O.e} anchor="middle" />
			<Write x={W.cx} y={660} text="H on O: hydrogen bonds" at={K8.bond + 10} size={40} color={HB_T} anchor="middle" />
			{/* H2S */}
			{[[-90, -40], [90, 50]].map(([x, y], i) => <Net3 key={i} net={H2S} v={{cx: S.cx + x * k, cy: S.cy + y * k, u: 62 * k, yaw: 0, pitch: 0.1}} rScale={0.7} />)}
			<FLine a={[S.cx - 40 * k, S.cy - 30 * k]} b={[S.cx + 50 * k, S.cy + 20 * k]} color={DISP_S} o={so} width={6} />
			<FLine a={[S.cx - 60 * k, S.cy - 5 * k]} b={[S.cx + 30 * k, S.cy + 45 * k]} color={DD_S} o={so} width={6} />
			<ETag x={S.cx} y={236} n={SUB.H2S.e} anchor="middle" at={K8.electrons - 20} />
			<Write x={S.cx} y={660} text="dispersion + weak dipole–dipole" at={K8.only + 6} size={36} color={INK} anchor="middle" />
			{/* methane */}
			<Fade at={-1000}>
				{[[-60, -40], [70, 50]].map(([x, y], i) => <Net3 key={i} net={CH4} v={{cx: M.cx + x * k, cy: M.cy + y * k, u: 62 * k, yaw: 0.4 + i, pitch: 0.3}} rScale={0.7} />)}
				<FLine a={[M.cx - 20 * k, M.cy - 10 * k]} b={[M.cx + 30 * k, M.cy + 20 * k]} color={DISP_S} width={6} />
				<ETag x={M.cx} y={236} n={SUB.CH4.e} anchor="middle" />
			</Fade>
			<Write x={M.cx} y={706} text="non-polar: C–H dipoles cancel" at={K8.methane + 10} size={36} color={INK} anchor="middle" />
			{/* summary */}
			<Sx x={96} y={912} text="CH_4: dispersion" size={42} color={INK} weight={800} at={K8.methane + 20} />
			<Sx x={96} y={836} text="H_2S: dispersion + dipole–dipole" size={42} color={INK} weight={800} at={K8.only + 10} />
			<Sx x={96} y={760} text="H_2O: dispersion + hydrogen bonding" size={42} color={INK} weight={800} at={K8.bond + 16} out={K8.three} />
			<Framed x={96} y={760} segs={[{t: 'H_2O: dispersion + hydrogen bonding', c: '#2f8a5b'}]} at={K8.three} size={42} stroke="#2f8a5b" />
			<Sx x={1000} y={760} text="(+ dipole–dipole)" size={30} color={INK} weight={700} at={K8.bond + 30} />
			<Marks marks={[['H2O', K8.why], ['H2S', K8.why + 10], ['CH4', K8.three - 10]]} />
			<Gap a={SUB.H2S.bp} b={SUB.H2O.bp} label={`about ${gap10(SUB.H2O.bp, SUB.H2S.bp)} °C`} at={K8.electrons} />
			{void K8.water}{void K8.each}{void smooth}{void Cloud}{void DD_T}{void DISP_T}{void TERRA_T}{void degC}
		</SVG>
	);
};

// ---------- 9. total attraction decides ----------
const K9 = K('total-attraction', {but: "But don't rank", only: 'only dispersion forces', water: 'higher than water', each: 'Each iodine molecule', add: 'add up to', total: 'the total attraction', force: 'type of force'});
export const SceneTotal: React.FC = () => {
	const f = useCurrentFrame();
	const lines = prog(f, K9.each, 16);
	// polish (30 Nov): iodine molecules and clouds larger; water shown as two molecules with their hydrogen bond
	const I = [{cx: 300, cy: 510}, {cx: 800, cy: 510}];
	const wv = (cx: number, cy: number, yaw: number): NetView => ({cx, cy, u: 100, yaw, pitch: 0.1});
	const wA = wv(1150, 480, 0), wB = wv(1330, 580, Math.PI);
	const hA = atomXY(WAT, 2, wA), oB = atomXY(WAT, 0, wB);
	const mix = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
	return (
		<SVG>
			<Heading text="Total attraction decides" at={0} />
			{I.map((p, i) => (
				<g key={i}>
					<Cloud cx={p.cx} cy={p.cy} rx={212} ry={126} s={0.3 * Math.sin(f / 10 + i)} />
					<Net3 net={I2} v={{cx: p.cx, cy: p.cy, u: 88, yaw: 0, pitch: 0}} rScale={0.95} />
				</g>
			))}
			{[-90, -45, 0, 45, 90].map((dy, i) => <FLine key={i} a={[I[0].cx + 170, I[0].cy + dy]} b={[I[1].cx - 170, I[1].cy + dy]} color={DISP_S} o={lines} width={5} />)}
			<ETag x={300} y={346} n={SUB.I2.e} anchor="middle" size={40} />
			<Write x={530} y={686} text="many weak contacts add up" at={K9.add} size={42} color={DISP_T} anchor="middle" />
			<path d={`M${I[0].cx + 150},${I[0].cy - 140} Q${(I[0].cx + I[1].cx) / 2},${I[0].cy - 185} ${I[1].cx - 150},${I[1].cy - 140}`} fill="none" stroke={DISP_T} strokeWidth={4} opacity={prog(f, K9.add + 8, 12)} />
			{/* water beside it: two molecules and the hydrogen bond between them */}
			<Net3 net={WAT} v={wA} rScale={0.9} />
			<Net3 net={WAT} v={wB} rScale={0.9} />
			<FLine a={mix(hA, oB, 0.3)} b={mix(hA, oB, 0.7)} color={HB_S} width={6} />
			<ETag x={1240} y={346} n={SUB.H2O.e} anchor="middle" size={40} />
			<Sx x={300} y={296} text="iodine, I_2" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1240} y={296} text="water" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Chip x={96} y={746} segs={[{t: 'hydrogen bonding always gives the highest boiling point'}]} at={K9.total} size={32} color={RED_T} strike={K9.force + 6} />
			<Write x={140} y={864} text="total attraction decides" at={K9.force + 14} size={46} color={RED_T} />
			<Sx x={96} y={930} text="shape matters too: long chains touch more than compact ones" size={30} color={INK} weight={700} at={K9.force + 20} />
			<Marks marks={[['H2O', -1000], ['I2', K9.only]]} />
			<PenRing cx={1700} cy={300} rx={90} ry={34} at={K9.water} color={TERRA_T} />
			{void K9.but}{void DD_S}{void HB_S}{void PenArrow}
		</SVG>
	);
};

// ---------- 10. the method and a line to remember ----------
const K10 = K('method', {here: "here's the method", list: 'List every force', polar: 'Polar molecule', hyd: 'Hydrogen on nitrogen', compare: 'Then compare', overcome: 'to overcome', remember: 'To remember', n: 'O or N'});
export const HFON = 'H-FON: hydrogen bonds need H on F, O or N.';
const Icon: React.FC<{x: number; y: number; color: string}> = ({x, y, color}) => (
	<g>
		<circle cx={x} cy={y} r={14} fill={CARD_F} stroke={INK} strokeWidth={3} />
		<circle cx={x + 78} cy={y} r={14} fill={CARD_F} stroke={INK} strokeWidth={3} />
		<FLine a={[x + 18, y]} b={[x + 60, y]} color={color} width={6} />
	</g>
);
const M10_X = [230, 820, 1410];
export const SceneMethod: React.FC = () => {
	const f = useCurrentFrame();
	const items: {t: string; c: string; at: number; icon?: string}[] = [
		{t: '1   dispersion (always)', c: DISP_T, at: K10.list, icon: DISP_S},
		{t: '2   polar?  + dipole–dipole', c: DD_T, at: K10.polar, icon: DD_S},
		{t: '3   H on N, O or F?  + hydrogen bonding', c: HB_T, at: K10.hyd, icon: HB_S},
		{t: '4   compare electrons; stronger total attraction', c: INK, at: K10.compare},
	];
	const glow = prog(f, K10.overcome, 12);
	return (
		<SVG>
			<Heading text="The method" at={0} />
			<rect x={96} y={210} width={1728} height={430} rx={18} fill={CARD_F} stroke="rgba(60,45,20,0.28)" strokeWidth={3} />
			{glow > 0.01 ? <rect x={110} y={506} width={1700} height={128} rx={12} fill="#f8e8c8" opacity={glow} /> : null}
			{items.map((it, i) => (
				<g key={i}>
					{it.icon ? <Fade at={it.at}><Icon x={140} y={i * 88 + 266} color={it.icon} /></Fade> : null}
					<Write x={270} y={i * 88 + 282} text={it.t} at={it.at} size={46} color={it.c} cps={36} />
				</g>
			))}
			<Write x={270} y={616} text="→ more energy to overcome → higher boiling point" at={K10.compare + 30} size={46} color={INK} cps={36} />
			{/* the method applied to the 18-electron trio, solid from the first frame (grade fix 1 Dec 2026: the frame was 71%
			    bare); each force line ticks on as its step is named, the boiling points on "compare"; gives way to H-FON */}
			<Fade at={-1000} out={K10.n - 14}>
				{CMP.map((k, i) => {
					const x = M10_X[i];
					const ats = [K10.list + 10, K10.polar + 10, K10.hyd + 10];
					return (
						<g key={k}>
							<Net3 net={CmpNets[i]} v={{cx: x, cy: 770, u: 70, yaw: 0.3 + f * 0.01 + i, pitch: 0.25}} rScale={0.85} />
							<Sx x={x} y={905} text={SUB[k].f} size={40} color={INK} anchor="middle" weight={800} at={-1000} />
							{FORCES[i].map((s2, j) => <Sx key={j} x={x + 128} y={712 + j * 44} text={s2.t} size={32} color={s2.c} weight={800} at={ats[j]} />)}
							<Sx x={x + 128} y={712 + 3 * 44 + 8} text={degC(SUB[k].bp)} size={44} color={TERRA_T} weight={800} at={K10.compare + 40 + i * 8} />
						</g>
					);
				})}
			</Fade>
			<Fade at={K10.n}>
				<rect x={240} y={690} width={1440} height={150} rx={22} fill={CARD_F} stroke={HB_T} strokeWidth={5} />
				<Write x={290} y={786} text={HFON} at={K10.n} size={52} color={HB_T} />
			</Fade>
			{void K10.here}{void K10.remember}{void Framed}
		</SVG>
	);
};

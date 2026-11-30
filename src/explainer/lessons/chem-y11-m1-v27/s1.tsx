// Y11 Chem M1 V27 scenes 1 to 5: v26's final frame (its handoff frozen on its last frame) with the three mixtures'
// results and the salt-hexane tube; the trade (three steps and the ledger); salt in water (the hydration lens: water
// turns oxygen-first to Na+ and hydrogen-first to Cl-, ions lift off in shells, "ions in solution" counts); salt in
// hexane (nothing lifts, the counter stays 0); oil and water (they attract weakly, the water keeps its hydrogen bonds
// and the oil gathers into its own layer).
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {P26, SceneHandoff as V26Handoff} from '../chem-y11-m1-v26/s3';
import {dur as v26dur} from '../chem-y11-m1-v26/common';
import {I2TUBE, K, OILTUBE, SALTHEX, SALTSOL, pw} from './common';
import type {PDef} from './common';
import {
	CARD_F, Chain2, Chip, Cloud, DISP_S, DISP_T, DM, DP, FLine, FORM_T, Fade, GIVE_T, HB_S, HB_T, Heading, ID_S, ID_T, INK, Ion2, Ledger, Lens, PenArrow, PenRing, Plate, RED_T,
	Readout, Sx, TERRA_T, TickMark, Water2, Write, chainPts, clamp01, clearOf, faceAngle, lerp, lerpAngle, prog, smooth,
} from './parts';
import type {LedgerRow} from './parts';

const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number; dx?: number}> = ({p, cx, bottom, h, at = -1000, o = 1, dx = 0}) => <Plate p={p} x={cx - pw(p, h) / 2 + dx} y={bottom - h} h={h} at={at} o={o} />;

// ---------- 1. hook ----------
const K1 = K('hook', {np: 'made of non-polar', stir: 'Stir salt into water', disappears: 'it disappears', pour: 'Pour oil into', layer: 'own layer', hexane: 'Stir salt into hexane', bottom: 'on the bottom', why: 'So why does', answer: 'The answer comes'});
const HX1 = {cx: 1745, cy: 470, r: 118};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const fz = K1.disappears - 12;
	const swap = smooth(prog(f, K1.bottom - 14, 22));
	return (
		<SVG>
			<PB p={SALTSOL} cx={P26.salt.cx} bottom={P26.salt.bottom} h={P26.salt.h} />
			<PB p={OILTUBE} cx={P26.oil.cx} bottom={P26.oil.bottom} h={P26.oil.h} />
			<PB p={I2TUBE} cx={P26.iod.cx} bottom={P26.iod.bottom} h={P26.iod.h} o={1 - swap} dx={swap * 260} />
			<PB p={SALTHEX} cx={P26.iod.cx} bottom={P26.iod.bottom} h={P26.iod.h} o={swap} dx={(1 - swap) * -260} />
			{f < fz + 18 ? <g opacity={1 - prog(f, fz, 16)}><Freeze frame={v26dur('handoff') - 1}><V26Handoff /></Freeze></g> : null}
			<Sx x={P26.salt.cx} y={P26.tagY} text="salt + water" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={P26.oil.cx} y={P26.tagY} text="oil + water" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={P26.iod.cx} y={P26.tagY} text="iodine + hexane + water" size={40} color={INK} anchor="middle" weight={800} at={-1000} out={K1.bottom - 14} />
			<Sx x={P26.iod.cx} y={P26.tagY} text="salt + hexane: does not dissolve" size={36} color={RED_T} anchor="middle" weight={800} at={K1.bottom + 8} />
			{/* polish (30 Nov): the heading writes on as v26's frame leaves (the top band was empty until "So why") */}
			<Heading text="Why some things dissolve" at={fz + 10} />
			{/* hexane up close: non-polar chain molecules, on "made of non-polar molecules" */}
			<Lens id="v27l1h" cx={HX1.cx} cy={HX1.cy} r={HX1.r} fill="#fbf7ee" o={prog(f, K1.np, 14)}>
				{[[-80, -62, 0.15], [-64, -8, -0.12], [-84, 46, 0.1], [-40, 92, -0.2]].map(([x, y, a], i) => <Chain2 key={i} x={HX1.cx + x} y={HX1.cy + y} n={6} ang={a} step={27} r={8} />)}
			</Lens>
			<Sx x={HX1.cx} y={HX1.cy + HX1.r + 44} text="hexane: non-polar" size={32} color={INK} anchor="middle" weight={800} at={K1.np + 6} />
			<Fade at={K1.bottom + 8}><line x1={P26.iod.cx + 60} y1={P26.iod.bottom - 120} x2={HX1.cx - HX1.r * 0.7} y2={HX1.cy + HX1.r * 0.7} stroke={INK} strokeWidth={3} strokeDasharray="6 6" /></Fade>
			<Write x={P26.salt.cx} y={330} text="dissolves" at={K1.disappears} size={48} color="#2f8a5b" anchor="middle" />
			<TickMark x={P26.salt.cx + 130} y={316} at={K1.disappears + 10} s={1.3} color="#2f8a5b" />
			<Write x={P26.oil.cx} y={300} text="separate layer" at={K1.layer} size={48} color={INK} anchor="middle" />
			<path d={`M${P26.oil.cx + 110},${P26.oil.bottom - P26.oil.h * 0.78} l16,0 l0,${P26.oil.h * 0.22} l-16,0 M${P26.oil.cx + 126},${P26.oil.bottom - P26.oil.h * 0.67} l18,0`} fill="none" stroke={INK} strokeWidth={4} opacity={prog(f, K1.layer + 6, 12)} />
			<PenRing cx={P26.iod.cx} cy={P26.iod.bottom - 60} rx={90} ry={50} at={K1.bottom + 14} color={RED_T} />
			{void K1.stir}{void K1.pour}{void K1.hexane}{void K1.answer}
		</SVG>
	);
};

// ---------- 2. dissolving is a trade ----------
const K2 = K('trade', {trade: 'a trade of', solute: 'The solute is', first: 'First, solute', second: 'Second, solvent', both: 'Both steps', energy1: ['take energy', 1], third: 'Third, new', energy2: 'releases energy', first2: 'As a first', weaker: "If they're much", dissolves: 'barely dissolves'});
export const TRADE_ROWS = (a: number, b: number): LedgerRow[] => [
	{give: 'solute–solute, solvent–solvent', form: 'solute–solvent', tilt: 0, verdict: 'about equal: dissolves', verdictColor: FORM_T, at: a, out: b},
	{give: 'solute–solute, solvent–solvent', form: 'much weaker', tilt: -1, verdict: 'much weaker: barely', verdictColor: RED_T, at: b},
];
const PX = [380, 960, 1540];
export const SceneTrade: React.FC = () => {
	const f = useCurrentFrame();
	const s1 = smooth(prog(f, K2.first + 10, 40)), s2 = smooth(prog(f, K2.second + 10, 40)), s3 = smooth(prog(f, K2.third + 10, 40));
	const cy = 560;
	const sol: [number, number][] = [[-34, -30], [34, -30], [-34, 30], [34, 30]];
	const wat: [number, number, number][] = [[-70, -50, 0.4], [60, -60, 2.2], [-60, 60, 4.1], [70, 50, 5.4]];
	const mixS: [number, number][] = [[-90, -40], [80, 50]], mixW: [number, number, number][] = [[-10, -60, 1.1], [100, -50, 3.0], [-110, 60, 5.0], [10, 70, 2.0]];
	return (
		<SVG>
			<Heading text="Dissolving is a trade" at={0} />
			<Ledger rows={[{give: 'old attractions', form: 'new attractions', tilt: 0, at: -1000, out: K2.first2}, ...TRADE_ROWS(K2.first2, K2.weaker)]} />
			{/* step 1: solute pulled apart */}
			<Sx x={PX[0]} y={390} text="1  solute pulled apart" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			{sol.map(([x, y], i) => sol.map(([x2, y2], j) => (j > i && Math.hypot(x - x2, y - y2) < 70 ? <FLine key={i + '-' + j} a={[PX[0] + x, cy + y]} b={[PX[0] + x2, cy + y2]} color={GIVE_T} o={1 - s1} width={4} /> : null)))}
			{sol.map(([x, y], i) => <circle key={i} cx={PX[0] + x * (1 + s1 * 2.2)} cy={cy + y * (1 + s1 * 2.2)} r={22} fill={ID_S} stroke={INK} strokeWidth={2.5} />)}
			{/* step 2: solvent moves apart */}
			<Sx x={PX[1]} y={390} text="2  solvent moves apart" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			{[[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, b], i) => <FLine key={i} a={[PX[1] + wat[a][0] * 0.8, cy + wat[a][1] * 0.8]} b={[PX[1] + wat[b][0] * 0.8, cy + wat[b][1] * 0.8]} color={HB_S} o={1 - s2} width={4} />)}
			{wat.map(([x, y, a], i) => <Water2 key={i} x={PX[1] + x * (1 + s2 * 0.9)} y={cy + y * (1 + s2 * 0.9)} a={a} />)}
			{/* step 3: new attractions */}
			<Sx x={PX[2]} y={390} text="3  new attractions form" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			{mixW.map(([x, y, a], i) => <Water2 key={i} x={PX[2] + x} y={cy + y} a={a} />)}
			{mixS.map(([x, y], i) => <circle key={i} cx={PX[2] + x} cy={cy + y} r={22} fill={ID_S} stroke={INK} strokeWidth={2.5} />)}
			{[[0, 0], [0, 2], [1, 1], [1, 3]].map(([s, w], i) => <FLine key={i} a={[PX[2] + mixS[s][0], cy + mixS[s][1]]} b={[PX[2] + mixW[w][0], cy + mixW[w][1]]} color={FORM_T} o={s3} width={5} />)}
			<Write x={PX[0]} y={740} text="energy in" at={K2.energy1} size={44} color={TERRA_T} anchor="middle" />
			<Write x={PX[1]} y={740} text="energy in" at={K2.energy1 + 6} size={44} color={TERRA_T} anchor="middle" />
			<Write x={PX[2]} y={740} text="energy out" at={K2.energy2} size={44} color={FORM_T} anchor="middle" />
			<Sx x={96} y={830} text="solute: the substance that dissolves" size={36} color={INK} weight={800} at={K2.solute} />
			<Sx x={96} y={880} text="solvent: the liquid it dissolves in" size={36} color={INK} weight={800} at={K2.solute + 30} />
			<Write x={1180} y={836} text="a first prediction" at={K2.first2 + 10} size={44} color={FORM_T} />
			<Sx x={1180} y={890} text="mixing itself helps" size={32} color={INK} weight={700} at={K2.first2 + 30} />
			{void K2.trade}{void K2.both}{void K2.dissolves}{void CARD_F}
		</SVG>
	);
};

// ---------- the hydration lens (scenes 3 and 4) ----------
export const LH = {cx: 1000, cy: 600, r: 280};
/** The crystal edge: 4 x 3 ions, Na where (i + j) is even. */
export const CRYS = Array.from({length: 12}, (_, n) => ({i: n % 4, j: Math.floor(n / 4)})).map(({i, j}) => ({k: ((i + j) % 2 === 0 ? 'Na' : 'Cl') as 'Na' | 'Cl', x: 860 + i * 64, y: 700 + j * 62, i, j}));
export const Crystal: React.FC<{skip?: number[]; lines?: number}> = ({skip = [], lines = 1}) => (
	<g>
		{CRYS.map((c, n) => CRYS.map((d, m) => (m > n && Math.abs(c.x - d.x) + Math.abs(c.y - d.y) < 70 && !skip.includes(n) && !skip.includes(m) ? <line key={n + '-' + m} x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={GIVE_T} strokeWidth={3} opacity={lines} /> : null)))}
		{CRYS.map((c, n) => (skip.includes(n) ? null : <Ion2 key={n} k={c.k} x={c.x} y={c.y} s={0.9} />))}
	</g>
);
const NA_I = 0, CL_I = 3; // top row: Na at i 0, Cl at i 3
const SHELL = 5;
/** Water positions around an ion: before lift, an arc on the open side (from angle a0 over span); after, a full ring. */
const shellPos = (ix: number, iy: number, k: number, ring: number, a0: number, span = 2.6): [number, number] => {
	const before = a0 + (k / (SHELL - 1)) * span;
	const after = (k / SHELL) * 2 * Math.PI - Math.PI / 2;
	const a = lerpAngle(before, after, ring);
	const R = lerp(105, 92, ring);
	return [ix + Math.cos(a) * R, iy + Math.sin(a) * R];
};
/** Free waters scattered in the lens (start positions for the two shells, then extras). */
const FREE: [number, number, number][] = [[860, 470, 0.4], [930, 400, 2.4], [1010, 470, 4.0], [1080, 400, 5.1], [1160, 470, 1.2], [1230, 560, 3.3], [800, 560, 2.8], [1220, 680, 0.2], [880, 560, 4.6], [1150, 380, 2.0], [960, 560, 1.7], [1060, 560, 5.6]];
export const SceneSaltWater: React.FC = () => {
	const f = useCurrentFrame();
	const K3 = KS3;
	const turnNa = smooth(prog(f, K3.na, 26)), turnCl = smooth(prog(f, K3.cl, 26));
	const liftNa = smooth(prog(f, K3.pull + 10, 60)), liftCl = smooth(prog(f, K3.pull + 80, 60));
	const ring = (lift: number) => smooth(clamp01(lift * 1.4));
	const na = CRYS[NA_I], cl = CRYS[CL_I];
	const naP: [number, number] = [lerp(na.x, 900, liftNa), lerp(na.y, 450, liftNa)];
	const clP: [number, number] = [lerp(cl.x, 1130, liftCl), lerp(cl.y, 520, liftCl)];
	const count = (liftNa >= 0.98 ? 1 : 0) + (liftCl >= 0.98 ? 1 : 0);
	const shells: {ion: [number, number]; k: 'Na' | 'Cl'; turn: number; lift: number; src: number}[] = [
		{ion: naP, k: 'Na', turn: turnNa, lift: liftNa, src: 0}, {ion: clP, k: 'Cl', turn: turnCl, lift: liftCl, src: 5},
	];
	return (
		<SVG>
			<Heading text="Salt in water" at={0} />
			<PB p={SALTSOL} cx={260} bottom={780} h={400} />
			<Sx x={260} y={840} text="salt dissolved in water" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Ledger rows={[{give: 'ion–ion, some hydrogen bonds', form: 'ion–dipole (strong)', tilt: 0, verdict: 'about equal: dissolves', verdictColor: FORM_T, at: K3.shell}]} />
			<Lens id="v27l3" cx={LH.cx} cy={LH.cy} r={LH.r} fill="#eef5fb">
				<Crystal skip={[...(liftNa > 0.02 ? [NA_I] : []), ...(liftCl > 0.02 ? [CL_I] : [])]} />
				{shells.map((s, si) => Array.from({length: SHELL}, (_, k) => {
					const [fx, fy, fa] = FREE[s.src + k];
					const [sx, sy] = shellPos(s.ion[0], s.ion[1], k, ring(s.lift), s.k === 'Na' ? Math.PI - 0.25 : 1.5 * Math.PI - 0.6);
					const t = s.turn;
					const x = lerp(fx, sx, t), y = lerp(fy, sy, t);
					const a = lerpAngle(fa, faceAngle(x, y, s.ion[0], s.ion[1], s.k === 'Cl'), t);
					const tip: [number, number] = s.k === 'Cl' ? [x + Math.cos(a) * 30, y + Math.sin(a) * 30] : [x, y];
					return (
						<g key={si + '-' + k}>
							<FLine a={tip} b={[s.ion[0] + (tip[0] - s.ion[0]) * 0.42, s.ion[1] + (tip[1] - s.ion[1]) * 0.42]} color={ID_S} o={prog(f, s.k === 'Na' ? K3.na + 20 : K3.cl + 20, 12)} width={5} />
							<Water2 x={x} y={y} a={a} s={0.9} />
						</g>
					);
				}))}
				{liftNa > 0.02 ? <Ion2 k="Na" x={naP[0]} y={naP[1]} s={0.9} /> : null}
				{liftCl > 0.02 ? <Ion2 k="Cl" x={clP[0]} y={clP[1]} s={0.9} /> : null}
			</Lens>
			<Sx x={LH.cx} y={LH.cy + LH.r + 52} text="water: δ− O end, δ+ H ends" size={34} color={INK} anchor="middle" weight={800} at={K3.polar} />
			<Readout x={1340} y={380} w={440} text={String(count)} label="ions in solution" size={52} color={FORM_T} frame={FORM_T} />
			<Write x={1340} y={560} text="ion–dipole attraction" at={K3.these} size={42} color={ID_T} />
			<Write x={1340} y={630} text="hydration shell" at={K3.shell} size={42} color={INK} />
			<PenRing cx={naP[0]} cy={naP[1]} rx={136} ry={136} at={K3.shell + 6} color={INK} />
			<Write x={1340} y={730} text="δ− O to Na^{+}" at={K3.na + 20} size={42} color={DM} />
			<Write x={1340} y={800} text="δ+ H to Cl^{−}" at={K3.cl + 20} size={42} color={DP} />
			<PenArrow a={[1330, 712]} b={[na.x + 70, na.y - 70]} at={K3.na + 26} color={DM} bend={0.25} out={K3.pull} />
			<PenArrow a={[1330, 790]} b={[cl.x + 70, cl.y - 30]} at={K3.cl + 26} color={DP} bend={-0.2} out={K3.pull} />
		</SVG>
	);
};
const KS3 = K('salt-water', {take: 'Take salt in water', crystal: 'In the crystal', polar: 'water is polar', na: 'toward the sodium', cl: 'toward the chloride', these: 'These ion dipole', pull: 'pull ions off', shell: 'hydration shell'});

// ---------- 4. salt in hexane ----------
const K4 = K('salt-hexane', {now: 'Now try hexane', nonpolar: 'are non-polar', distort: 'can distort', apart: 'pull the ions apart', so: "So salt doesn't"});
const HEX: [number, number, number][] = [[800, 420, 0.3], [1000, 380, -0.2], [1130, 480, 0.6], [860, 560, -0.4], [1080, 600, 0.1], [1150, 720, -0.5]];
export const SceneSaltHexane: React.FC = () => {
	const f = useCurrentFrame();
	const d = prog(f, K4.distort, 16);
	return (
		<SVG>
			<Heading text="Salt in hexane" at={0} />
			<PB p={SALTHEX} cx={260} bottom={820} h={500} />
			<Sx x={260} y={870} text="salt + hexane" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Ledger rows={[{give: 'ion–ion (strong)', form: 'weak attractions', tilt: -1, verdict: 'does not dissolve', verdictColor: RED_T, at: K4.so}]} />
			<Lens id="v27l4" cx={LH.cx} cy={LH.cy} r={LH.r} fill="#fbf7ee">
				<Crystal />
				{HEX.map(([x, y, a], i) => <Chain2 key={i} x={x - 80} y={y} n={6} ang={a} step={30} r={8} />)}
				<Cloud cx={1000 + 40 * d} cy={600 + 30 * d} rx={70 + 12 * d} ry={30} o={d} />
				<FLine a={[CRYS[NA_I].x + 20, CRYS[NA_I].y - 20]} b={[1000 + 10 * d, 640]} color={ID_S} o={d} width={4} />
			</Lens>
			<Readout x={1340} y={380} w={440} text="0" label="ions in solution" size={52} color={FORM_T} frame={FORM_T} />
			<PenRing cx={1386} cy={419} rx={46} ry={44} at={K4.so + 8} color={RED_T} />
			<Write x={1340} y={560} text="no charged ends" at={K4.nonpolar} size={44} color={INK} />
			<Write x={1340} y={640} text="cloud distorted, but weak" at={K4.apart} size={40} color={DISP_T} />
			<Write x={1340} y={720} text="salt stays as a solid" at={K4.so + 6} size={40} color={RED_T} />
			<Sx x={96} y={930} text="hexane is flammable: teacher demonstration, fume cupboard, no flames" size={28} color={INK} weight={700} at={-1000} />
			{void K4.now}
		</SVG>
	);
};

// ---------- 5. oil and water ----------
const K5 = K('oil-water', {oil: 'Oil is made', surprise: "Here's the surprise", attract: 'do attract each', repel: "They don't repel", problem: 'The problem is', spread: 'For oil to spread', bad: "That's a bad trade", layer: 'its own layer', floats: 'It floats on top', attractions: 'because of the attractions'});
const WGRID: [number, number, number][] = Array.from({length: 20}, (_, n) => [770 + (n % 5) * 110 + (Math.floor(n / 5) % 2) * 50, 430 + Math.floor(n / 5) * 100, (n * 1.7) % 6.28]);
export const SceneOilWater: React.FC = () => {
	const f = useCurrentFrame();
	const sep = smooth(prog(f, K5.layer - 20, 50));
	const hb = prog(f, K5.problem, 14);
	// oil chains: mixed through the water at first, then gathered at the top
	const chains: [number, number, number][] = [[800, 520, 0.15], [960, 640, -0.1], [870, 760, 0.2]];
	const top: [number, number, number][] = [[790, 380, 0.05], [960, 340, 0], [870, 430, -0.05]];
	const cpts = chains.flatMap(([x, y, a], i) => chainPts(lerp(x, top[i][0], sep) - 40, lerp(y, top[i][1], sep), 9, lerp(a, top[i][2], sep), 30));
	const W = WGRID.map(([x, y, a], i) => [x, lerp(y, Math.min(y + 90, 840) - (i % 5 === 4 ? 20 : 0), sep), a] as [number, number, number]);
	return (
		<SVG>
			<Heading text="Oil and water: a bad trade" at={0} />
			<PB p={OILTUBE} cx={260} bottom={840} h={520} />
			<Sx x={260} y={890} text="oil + water" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Ledger rows={[{give: 'hydrogen bonds (strong)', form: 'dispersion (weak)', tilt: -1, verdict: 'a bad trade', verdictColor: RED_T, at: K5.spread}]} />
			<Lens id="v27l5" cx={LH.cx} cy={LH.cy} r={LH.r} fill="#eef5fb">
				{W.map((p, i) => W.map((q, j) => (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 125 ? <FLine key={i + '-' + j} a={[p[0] + (q[0] - p[0]) * 0.3, p[1] + (q[1] - p[1]) * 0.3]} b={[p[0] + (q[0] - p[0]) * 0.7, p[1] + (q[1] - p[1]) * 0.7]} color={HB_S} width={4 + hb * 2} o={Math.min(clearOf([p[0], p[1]], cpts, 46), clearOf([q[0], q[1]], cpts, 46))} /> : null)))}
				{W.map(([x, y, a], i) => <Water2 key={i} x={x} y={y} a={a} s={0.85} o={clearOf([x, y], cpts, 46)} />)}
				{chains.map(([x, y, a], i) => {
					const X = lerp(x, top[i][0], sep), Y = lerp(y, top[i][1], sep);
					return <Chain2 key={i} x={X - 40} y={Y} n={9} ang={lerp(a, top[i][2], sep)} step={30} r={8} />;
				})}
				{chains.map(([x, y], i) => <FLine key={'d' + i} a={[x + 60, y + 24]} b={[x + 70, y + 66]} color={DISP_S} o={prog(f, K5.attract, 12) * (1 - sep)} width={5} />)}
			</Lens>
			<Chip x={1340} y={380} segs={[{t: 'oil and water repel'}]} at={K5.repel - 10} size={36} color={RED_T} strike={K5.repel + 10} />
			<Write x={1340} y={500} text="they attract, weakly" at={K5.repel + 20} size={42} color={RED_T} />
			<Write x={1340} y={590} text="water keeps its H-bonds" at={K5.bad} size={42} color={HB_T} />
			<Write x={430} y={420} text="on top: less dense" at={K5.floats} size={40} color={INK} />
			<Write x={430} y={560} text="separate layer:" at={K5.attractions} size={40} color={INK} />
			<Write x={430} y={604} text="attractions" at={K5.attractions + 6} size={40} color={INK} />
			<PenArrow a={[425, 410]} b={[300, 470]} at={K5.floats + 8} color={INK} bend={0.2} />
			<PenArrow a={[425, 570]} b={[330, 560]} at={K5.attractions + 10} color={INK} bend={-0.2} />
			{void K5.oil}{void K5.surprise}{void K5.problem}{void DISP_T}{void Fade}
		</SVG>
	);
};

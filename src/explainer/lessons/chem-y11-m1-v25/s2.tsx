// Y11 Chem M1 V25 scenes 6 to 10: the three carbon allotropes turning side by side (C60 drawing from the top, then
// balls drifting apart in a solvent); the SiO2 prediction (quartz and one Si with its four O, 3 s countdown); SiO2 as a
// diamond-like 3D network (scratch on a coded glass pane, Mohs markers, the table's third row, the oxygen lone pairs,
// the 1 : 2 patch count); why CO2 is a gas (dry ice, separate molecules leaving, against the Si network); the memory
// line with the two ringed carbons.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {DIAMOND, DRYICE, K, MOHS, PATCH, QUARTZ, T, hold, pw, ratioOf} from './common';
import type {PDef} from './common';
import {
	BLUE_T, CARD_F, CHAR, Chip, Countdown, EDot, Fade, Framed, GREEN_T, Heading, INK, Lens, MohsBar, MohsMark, Net3, OX_T, PenArrow, PenRing, Plate, PropTable, RED_T, Scratch,
	SI_T, Sx, TERRA_T, VIOL_F, VIOL_T, WEAK, Write, c60Net, centreOf, clamp01, hops, lerp, nbrs, prog, projP, sio2Net, smooth,
} from './parts';
import type {MohsG, Net, NetView} from './parts';
import {DIA, DIA_C, DIA_YAW, GR1_C, GR3, MoleculeLens, ROW_D, ROW_G, ROW_S} from './s1';

const PB: React.FC<{p: PDef; cx: number; bottom: number; h: number; at?: number; o?: number}> = ({p, cx, bottom, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={bottom - h} h={h} at={at} o={o} />;
const SVG: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;

export const C60 = c60Net();
export const SIO2 = sio2Net();
export const SIO2_C = centreOf(SIO2);
export const SIO2_HOPS = hops(SIO2, SIO2_C);

/** Numbers 1..n beside the centre atom's bonds (exported for scene 10). */
export const RingNums: React.FC<{net: Net; c: number; v: NetView; o?: number; size?: number}> = ({net, c, v, o = 1, size = 30}) => {
	if (o <= 0.01) return null;
	const pc = projP(net.atoms[c].p, v);
	return (
		<g opacity={o}>
			{nbrs(net, c).map(({j}, i) => {
				const po = projP(net.atoms[j].p, v);
				const mx = (pc.x + po.x) / 2, my = (pc.y + po.y) / 2;
				const nx = -(po.y - pc.y), ny = po.x - pc.x, L = Math.hypot(nx, ny) || 1;
				const x = mx + (nx / L) * 28, y = my + (ny / L) * 28;
				return (
					<g key={j}>
						<circle cx={x} cy={y} r={size * 0.62} fill={CARD_F} stroke={INK} strokeWidth={3} />
						<Sx x={x} y={y + size * 0.36} text={String(i + 1)} size={size} color={INK} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
		</g>
	);
};

// ---------- 6. allotropes ----------
const K6 = K('allotropes', {are: 'are allotropes of', def: 'Allotropes are different', others: 'has others too', bucky: 'In buckminsterfullerene', ball: 'like a soccer', separate: 'a separate molecule', soft: 'is soft', solvents: 'some solvents', same: 'Same element, different'});
const X6 = [380, 960, 1540], Y6 = 530, R6 = 185;
export const SceneAllotropes: React.FC = () => {
	const f = useCurrentFrame();
	const yaw = 0.3 + f * 0.006;
	const sol = prog(f, K6.solvents, 20);
	const spread = smooth(prog(f, K6.solvents + 10, 60));
	return (
		<SVG>
			<Heading text="Allotropes of carbon" at={0} />
			<Write x={96} y={252} text="allotropes: different structural forms of the same element, same state" at={K6.def} size={40} color={INK} cps={44} />
			{['diamond', 'graphite', 'C_60 (buckminsterfullerene)'].map((t, i) => <Sx key={t} x={X6[i]} y={Y6 - R6 - 20} text={t} size={34} color={INK} anchor="middle" weight={800} at={-1000} />)}
			<Lens id="v25l6a" cx={X6[0]} cy={Y6} r={R6}>
				<Net3 net={DIA} v={{cx: X6[0], cy: Y6, u: 70, yaw, pitch: 0.35}} rScale={0.66} />
			</Lens>
			<Lens id="v25l6b" cx={X6[1]} cy={Y6} r={R6}>
				<Net3 net={GR3} v={{cx: X6[1], cy: Y6, u: 52, yaw: yaw * 0.7, pitch: 0.42}} rScale={0.52} />
			</Lens>
			<Lens id="v25l6c" cx={X6[2]} cy={Y6} r={R6} fill={sol > 0.01 ? '#eef3fa' : CARD_F}>
				<Net3 net={C60} v={{cx: X6[2], cy: Y6, u: 58, yaw: yaw * 1.2, pitch: 0.4}} atomO={() => 1 - sol} ring={() => undefined} rScale={0.36} />
				{sol > 0.01 ? [[-1, -1], [1, -0.8], [-0.9, 1], [1, 1.1], [0.1, 0.05]].map(([dx, dy], i) => (
					<Net3 key={i} net={C60} v={{cx: X6[2] + dx * lerp(25, 105, spread), cy: Y6 + dy * lerp(25, 100, spread), u: 15, yaw: yaw * 1.2 + i, pitch: 0.4 + i * 0.3}} o={sol} rScale={0.16} />
				)) : null}
			</Lens>
			{['3D', 'layers', 'balls'].map((t, i) => <Write key={t} x={X6[i]} y={Y6 + R6 + 56} text={t} at={K6.same + i * 8} size={46} color={CHAR} anchor="middle" />)}
			<Write x={1820} y={Y6 + R6 + 56 + 60} text="60 carbons: a hollow ball" at={K6.ball} size={40} color={INK} anchor="end" out={K6.separate} />
			<Write x={1820} y={Y6 + R6 + 56 + 60} text="separate molecules" at={K6.separate} size={40} color={INK} anchor="end" out={K6.solvents} />
			<Write x={1820} y={Y6 + R6 + 56 + 60} text="dissolves in some solvents (e.g. toluene)" at={K6.solvents + 10} size={36} color={INK} anchor="end" />
			<PenRing cx={X6[2]} cy={Y6} rx={R6 - 20} ry={R6 - 20} at={K6.separate + 8} color={INK} />
			<Framed x={960} y={900} segs={[{t: 'same element + different arrangement = different properties'}]} at={K6.same} size={44} anchor="middle" />
			{void K6.are}{void K6.others}{void K6.ball}{void K6.soft}
		</SVG>
	);
};

// ---------- 7. prediction ----------
const K7 = K('prediction', {quick: 'Quick prediction', each: 'each silicon atom', oxygen: 'each oxygen bonds', hard: 'hard or soft', think: 'Have a think'});
const L7 = {cx: 1000, cy: 560, r: 250};
export const ScenePrediction: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('prediction');
	const v: NetView = {cx: L7.cx, cy: L7.cy, u: 72, yaw: 0.4 + f * 0.004, pitch: 0.3};
	const step2 = prog(f, K7.oxygen, 16);
	return (
		<SVG>
			<Heading text="Quick prediction" at={0} />
			<PB p={QUARTZ} cx={290} bottom={840} h={460} />
			<Sx x={290} y={900} text="quartz (SiO_2)" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Chip x={560} y={196} segs={[{t: 'SiO_2: hard or soft? conducts?'}]} at={K7.quick} size={44} />
			<Lens id="v25l7" cx={L7.cx} cy={L7.cy} r={L7.r}>
				<Net3 net={SIO2} v={v} atomO={i => (SIO2_HOPS[i] <= 1 ? 1 : SIO2_HOPS[i] === 2 ? step2 : 0)} ring={i => (i === SIO2_C ? SI_T : undefined)} rScale={0.85} />
			</Lens>
			<Write x={1290} y={420} text="each Si: 4 O" at={K7.each + 10} size={46} color={SI_T} />
			<Write x={1290} y={500} text="each O: 2 Si" at={K7.oxygen + 10} size={46} color={OX_T} />
			<Countdown start={h.startFrame} end={h.endFrame} x={1600} y={700} r={64} ringFrom={K7.think} />
			{void K7.hard}
		</SVG>
	);
};

// ---------- 8. silicon dioxide ----------
const K8 = K('silicon-dioxide', {hard: 'Hard, and', every: 'every direction', diamond: 'much like diamond', quartz: 'Quartz, a crystal', seven: 'a seven on', glass: 'scratch glass', melts: 'It melts at', celsius: 'degrees Celsius', outer: 'outer electrons', current: 'carry a current', formula: 'The formula', ratio: "It's the ratio", crystal: 'the whole crystal'});
const L8 = {cx: 1000, cy: 400, r: 230};
const MG8: MohsG = {x0: 580, x1: 1380, y: 840};
export const SceneSiO2: React.FC = () => {
	const f = useCurrentFrame();
	const grow = lerp(1.5, 6, smooth(prog(f, K8.every, 40)));
	const box = prog(f, K8.ratio, 14);
	// from "It's the ratio" the turn holds and the lens zooms in on the centre Si and its four O (the sharing count)
	const v: NetView = {cx: L8.cx, cy: L8.cy, u: lerp(70, 52, smooth(prog(f, K8.every, 40))) + 30 * smooth(prog(f, K8.ratio, 24)), yaw: 0.4 + Math.min(f, K8.ratio) * 0.003, pitch: 0.3};
	const lp = prog(f, K8.outer, 14) * (1 - box);
	const tbl = prog(f, K8.celsius - 6, 14);
	const [a, b] = ratioOf(PATCH.si, PATCH.o);
	const pc8 = projP(SIO2.atoms[SIO2_C].p, v);
	const o8 = nbrs(SIO2, SIO2_C).map(({j}) => projP(SIO2.atoms[j].p, v));
	// the lone pairs: violet lobes on a few front oxygens
	const front = SIO2.atoms.map((at, i) => ({at, i, q: projP(at.p, v)})).filter(x => x.at.el === 'O' && SIO2_HOPS[x.i] <= 3).sort((p, q) => q.q.z - p.q.z).slice(0, 5);
	return (
		<SVG>
			<Heading text="Silicon dioxide: a network like diamond" at={0} />
			<PB p={QUARTZ} cx={230} bottom={560} h={340} />
			<Sx x={230} y={608} text="quartz" size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			{/* the glass pane and the scratch */}
			<Fade at={K8.quartz} out={K8.celsius - 6}>
				<path d="M110,640 L400,640 L430,700 L140,700 Z" fill="#dcecf3" stroke="#5a8aa0" strokeWidth={3} />
				<Sx x={445} y={690} text="glass" size={32} color={INK} weight={800} at={-1000} />
			</Fade>
			<Scratch a={[150, 670]} b={[390, 668]} at={K8.glass} color="#3f6f86" out={K8.celsius - 6} />
			<Write x={110} y={760} text="quartz scratches glass" at={K8.glass + 26} size={40} color={INK} out={K8.celsius - 6} />
			<Lens id="v25l8" cx={L8.cx} cy={L8.cy} r={L8.r}>
				<Net3 net={SIO2} v={v} atomO={i => clamp01(grow - SIO2_HOPS[i] + 0.5)} rScale={0.62} />
				{lp > 0.01 ? front.map(({q, i}) => (
					<g key={i} opacity={lp}>
						<ellipse cx={q.x - 15} cy={q.y - 18} rx={9} ry={14} fill={VIOL_F} stroke={VIOL_T} strokeWidth={2.5} transform={`rotate(-30,${q.x - 15},${q.y - 18})`} />
						<ellipse cx={q.x + 15} cy={q.y - 18} rx={9} ry={14} fill={VIOL_F} stroke={VIOL_T} strokeWidth={2.5} transform={`rotate(30,${q.x + 15},${q.y - 18})`} />
					</g>
				)) : null}
				{box > 0.01 ? (
					<g opacity={box}>
						<circle cx={pc8.x} cy={pc8.y} r={34} fill="none" stroke={GREEN_T} strokeWidth={6} />
						{o8.map((q, i) => {
							const dx = q.x - pc8.x, dy = q.y - pc8.y, L = Math.hypot(dx, dy) || 1;
							const hx = q.x + (dx / L) * 58, hy = q.y + (dy / L) * 58;
							return (
								<g key={i}>
									<circle cx={q.x} cy={q.y} r={26} fill="none" stroke={GREEN_T} strokeWidth={5} strokeDasharray="10 6" />
									<circle cx={hx} cy={hy} r={22} fill={CARD_F} stroke={GREEN_T} strokeWidth={3} />
									<Sx x={hx} y={hy + 11} text="½" size={30} color={GREEN_T} anchor="middle" weight={800} at={-1000} />
								</g>
							);
						})}
					</g>
				) : null}
			</Lens>
			{/* the diamond beside it */}
			<Lens id="v25l8d" cx={1590} cy={330} r={120}>
				<Net3 net={DIA} v={{cx: 1590, cy: 330, u: 48, yaw: 0.4 + f * 0.003, pitch: 0.35}} rScale={0.46} />
			</Lens>
			<Sx x={1590} y={492} text="diamond" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Write x={1590} y={556} text="same idea: 3D network" at={K8.diamond + 10} size={42} color={INK} anchor="middle" />
			<PenArrow a={[1460, 380]} b={[L8.cx + 200, L8.cy - 30]} at={K8.diamond + 16} color={INK} bend={0.2} />
			{/* Mohs markers */}
			<MohsBar g={MG8} at={K8.seven} out={K8.celsius - 6} title={false} />
			<MohsMark g={MG8} v={MOHS.glass} label="glass about 5.5" at={K8.glass} out={K8.celsius - 6} dy={-36} />
			<MohsMark g={MG8} v={MOHS.quartz} label="quartz 7" at={K8.seven + 6} out={K8.celsius - 6} />
			<MohsMark g={MG8} v={MOHS.diamond} label="diamond 10" at={K8.seven + 12} out={K8.celsius - 6} />
			{/* the table's third row and the lone pairs */}
			<PropTable y={760} rows={[{...ROW_D, at: -1000}, {...ROW_G, at: -1000}, {...ROW_S, at: K8.celsius}]} o={tbl} hi={2} />
			<Sx x={1820} y={690} text="CRC via PubChem" size={26} color={INK} anchor="end" weight={700} at={K8.celsius + 20} />
			<Write x={L8.cx} y={686} text="outer electrons in bonds and lone pairs: none free to move" at={K8.outer + 6} size={34} color={VIOL_T} anchor="middle" out={K8.ratio - 6} />
			<Sx x={1250} y={610} text="1 Si : 4 × ½ O = 1 : 2" size={44} color={GREEN_T} weight={800} at={K8.ratio + 6} />
			<Sx x={1250} y={652} text="(each O shared by 2 Si)" size={32} color={GREEN_T} weight={800} at={K8.ratio + 12} />
			<Framed x={L8.cx} y={698} segs={[{t: `${a} : ${b}, so SiO_2 (a ratio, not a molecule)`, c: GREEN_T}]} at={K8.crystal - 10} size={42} anchor="middle" stroke={GREEN_T} />
			{void K8.hard}{void K8.melts}{void K8.current}{void K8.formula}{void T}{void TERRA_T}
		</SVG>
	);
};

// ---------- 9. carbon dioxide ----------
const K9 = K('carbon-dioxide', {why: 'So why is', double: 'double bonds to two', finished: "it's finished", unit: 'Each O C O', weakly: 'only weakly', dry: 'dry ice', degrees: 'seventy-eight degrees', silicon: 'Silicon makes four', closes: 'never closes off', same: 'Same group', network: 'other is a network'});
const LC = {cx: 760, cy: 440, r: 220}, LS = {cx: 1440, cy: 440, r: 250};
export const SceneCO2: React.FC = () => {
	const f = useCurrentFrame();
	const leave = smooth(prog(f, K9.degrees, 50)) * 0.8;
	const si = prog(f, K9.silicon, 14);
	const reach = lerp(1, 4, smooth(prog(f, K9.closes - 20, 40)));
	return (
		<SVG>
			<Heading text="Why is carbon dioxide a gas?" at={0} />
			<PB p={DRYICE} cx={290} bottom={600} h={200} />
			<Sx x={290} y={650} text="dry ice (solid CO_2)" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Write x={290} y={722} text={`sublimes at ${String(T.co2Sub).replace('-', '−')} °C`} at={K9.degrees + 10} size={42} color={TERRA_T} anchor="middle" />
			<MoleculeLens c={LC} id="v25l9c" dotsAt={K9.weakly} glowAt={K9.double} leave={leave} />
			<PB p={QUARTZ} cx={LS.cx} bottom={LS.cy + 200} h={400} o={1 - si} />
			<Sx x={LS.cx} y={LS.cy + LS.r + 56} text="quartz (SiO_2)" size={44} color={INK} anchor="middle" weight={800} at={-1000} out={K9.silicon} />
			<Lens id="v25l9s" cx={LS.cx} cy={LS.cy} r={LS.r} o={si}>
				<Net3 net={SIO2} v={{cx: LS.cx, cy: LS.cy, u: 52, yaw: 0.4 + f * 0.004, pitch: 0.3}} atomO={i => clamp01(reach - SIO2_HOPS[i] + 0.5)} ring={i => (i === SIO2_C ? SI_T : undefined)} rScale={0.7} />
			</Lens>
			<Sx x={LC.cx} y={LC.cy + LC.r + 56} text="CO_2: molecular" size={44} color={INK} anchor="middle" weight={800} at={K9.unit} />
			<Sx x={LS.cx} y={LS.cy + LS.r + 56} text="SiO_2: covalent network" size={44} color={INK} anchor="middle" weight={800} at={K9.network} />
			<Write x={LC.cx} y={850} text="2 double bonds: done" at={K9.finished} size={44} color={OX_T} anchor="middle" />
			<Write x={LS.cx} y={850} text="4 single bonds: keeps going" at={K9.silicon + 20} size={44} color={SI_T} anchor="middle" />
			<PenArrow a={[LS.cx - 160, LS.cy + 170]} b={[LS.cx + 170, LS.cy - 150]} at={K9.closes} color={SI_T} bend={-0.15} width={6} />
			{void K9.why}{void K9.unit}{void K9.dry}{void K9.same}
		</SVG>
	);
};

// ---------- 10. one line to remember ----------
const K10 = K('memory-line', {count: 'count the bonds', four: 'Four bonds lock', three: 'Three bonds leave', conducts: 'it conducts', ask: 'ask first'});
const LD = {cx: 520, cy: 410, r: 200}, LG = {cx: 1400, cy: 410, r: 200};
export const MemoryCard25: React.FC<{x: number; y: number; w: number; at: number; size?: number}> = ({x, y, w, at, size = 48}) => (
	<Fade at={at}>
		<rect x={x} y={y} width={w} height={size * 3.1} rx={22} fill={CARD_F} stroke={INK} strokeWidth={5} />
		<Write x={x + 36} y={y + size * 1.25} text="Four bonds lock it;" at={at} size={size} color={CHAR} />
		<Write x={x + 36} y={y + size * 2.5} text="three bonds and one free: slides and conducts." at={at + 20} size={size} color={BLUE_T} />
	</Fade>
);
export const SceneMemory: React.FC = () => {
	const f = useCurrentFrame();
	const vd: NetView = {cx: LD.cx, cy: LD.cy, u: 80, yaw: DIA_YAW + 0.1 * Math.sin(f / 90), pitch: 0.3};
	const vg: NetView = {cx: LG.cx, cy: LG.cy, u: 56, yaw: 0.25, pitch: 1.42};
	const free = projP([GR3.atoms[GR1_C].p[0] + 0.32, GR3.atoms[GR1_C].p[1] + 0.35, GR3.atoms[GR1_C].p[2]], vg);
	return (
		<SVG>
			<Heading text="For carbon, count the bonds" at={0} />
			<Lens id="v25l10d" cx={LD.cx} cy={LD.cy} r={LD.r}>
				<Net3 net={DIA} v={vd} atomO={() => 1} ring={i => (i === DIA_C ? BLUE_T : undefined)} rScale={0.7} />
				<RingNums net={DIA} c={DIA_C} v={vd} o={prog(f, K10.four, 12)} />
			</Lens>
			<Lens id="v25l10g" cx={LG.cx} cy={LG.cy} r={LG.r}>
				<Net3 net={GR3} v={vg} atomO={i => (GR3.sheetOf[i] === 0 ? 1 : 0)} ring={i => (i === GR1_C ? BLUE_T : undefined)} rScale={0.7} />
				<RingNums net={GR3} c={GR1_C} v={vg} o={prog(f, K10.three, 12)} />
				<EDot x={free.x} y={free.y} r={11} o={prog(f, K10.three + 10, 12)} />
			</Lens>
			<Sx x={LD.cx} y={666} text="diamond: 4 bonds" size={40} color={CHAR} anchor="middle" weight={800} at={K10.four} />
			<Sx x={LG.cx} y={666} text="graphite: 3 bonds + 1 free" size={40} color={BLUE_T} anchor="middle" weight={800} at={K10.three} />
			<MemoryCard25 x={300} y={700} w={1320} at={K10.conducts} />
			<Chip x={960} y={866} segs={[{t: 'first ask: molecules or network?'}]} at={K10.ask} size={38} anchor="middle" />
			{void K10.count}{void RED_T}{void WEAK}{void DIAMOND}{void T}
		</SVG>
	);
};

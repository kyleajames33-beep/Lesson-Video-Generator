// Y11 Chem M1 V22 scenes 6 to 13: the cross-section (press, dent, held in place), the 3 s prediction with the dashed
// shifted rows, the layer slider (like-charge pairs counted from the shift, repulsion arrows, the split along the
// plane); what conducting needs (drifting electrons in a wire, the two ions); the conductivity stage with the painted
// battery holder, lamp (unlit or lit) and beakers, the coded crucible, the tester panel (state, temperature, ions
// reaching the electrodes) and the zoom bubble (fixed ions; melting and drift; water pulling ions off the lattice);
// the three-column table with the memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {BATT, CLEAVED, DRY, HALITE, LAMP, LAMP_LIT, MP, NATIVE, SEC, SOLN, arrivalsAt, at as nat, driftAt, DRIFTERS, halitePlace, hash, hold, likePairs, sc} from './common';
import type {PDef} from './common';
import {
	AMB_T, AN_S, Bubble, BubLattice, CAT_S, Chip, Countdown, Crucible, Fade, GREEN_C, Heading, INK, Ion, Lead, MemoryCard, NAVY_C, PAPER, PenArrow, PenRing, Plate, PropRow,
	RED_C, Read, Section, Slider, Sx, TEAL_C, TesterPanel, WaterMol, WaterRing, Write, bubXY, clamp01, ionR, kf, lerp, prog, secXY, smooth,
} from './parts';
import type {BubG, SecG} from './parts';
import {HEAD} from './common';
import {PROPS} from './s1';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - ((h / p.box[3]) * p.box[2]) / 2} y={top} h={h} at={at} o={o} />;
const bump = (f: number, a: number, d = 60) => prog(f, a, 10) * (1 - prog(f, a + d, 16));

// ---------- 6 to 8: the cross-section ----------
export const GS: SecG = {x0: 760, y0: 420, sp: 120};
/** The halite pair at the left of the cross-section (box height 280). */
const HK = 280 / HALITE.box[3];
const HX0 = 330 - (HALITE.box[0] + HALITE.box[2] / 2) * HK, HY0 = 450 - HALITE.box[1] * HK;
const hp = halitePlace(HALITE, HX0, HY0, HK), cp = halitePlace(CLEAVED, HX0, HY0, HK);

const K6 = cues(sc('hardness'), {second: 'Second, hardness', dent: 'To dent', push: 'push ions', against: 'against all', so: 'So ionic solids', hard: 'very hard', salt: 'Salt is softer'});
export const SceneHardness: React.FC = () => {
	const f = useCurrentFrame();
	const press = kf(f, [[K6.dent, 0], [K6.push, 1], [K6.against + 30, 1], [K6.so, 0]]);
	const dentD = kf(f, [[K6.push, 0], [K6.push + 14, 16], [K6.against, 16], [K6.against + 20, 0]]);
	const [px, py] = secXY(GS, 3, 0, 0, 0);
	const tipY = py - 50 + 16 * press;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: -1000}, {t: PROPS.dent, at: K6.hard}]} />
			<Section G={GS} dent={{col: 3, d: dentD}} pulse={bump(f, K6.against, 70)} />
			{/* the coded press point (no hand, no tool held) */}
			<g opacity={prog(f, K6.dent, 12) * (1 - prog(f, K6.so + 20, 14))}>
				<path d={`M${px - 34},${tipY - 70} L${px + 34},${tipY - 70} L${px},${tipY} Z`} fill="#8a8378" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
				<line x1={px} y1={tipY - 150} x2={px} y2={tipY - 80} stroke={INK} strokeWidth={8} strokeLinecap="round" />
				<path d={`M${px - 16},${tipY - 98} L${px},${tipY - 78} L${px + 16},${tipY - 98}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
			</g>
			<Write x={px + 60} y={330} text="held in place" at={K6.against + 6} size={44} color={AMB_T} />
			<Write x={96} y={320} text="to dent it: push ions" at={K6.dent} size={44} color={INK} />
			<Write x={96} y={376} text="out of their places" at={K6.dent + 18} size={44} color={INK} />
			<Write x={96} y={432} text="strong attractions resist" at={K6.against} size={44} color={INK} />
			<Plate p={HALITE} x={hp.x} y={hp.y + 40} h={hp.h} at={K6.salt} />
			<Sx x={330} y={800} text="salt: softer, still brittle" size={34} color={INK} anchor="middle" weight={800} at={K6.salt + 6} />
			{void K6.second}
		</svg>
	);
};

const K7 = cues(sc('prediction'), {quick: 'Quick prediction', shifts: 'shifts one layer', what: 'What happens', think: 'Have a think'});
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	const ghost: React.ReactNode[] = [];
	for (let j = 0; j < 2; j++) for (let i = 0; i < SEC.cols; i++) {
		const [x, y] = secXY(GS, i + 1, j, 0, 0);
		const cat = (i + j) % 2 === 0;
		ghost.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={ionR(cat) + 8} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="10 8" />);
	}
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<PropRow items={[{t: PROPS.melt, at: -1000}, {t: PROPS.dent, at: -1000}]} />
			<Section G={GS} />
			<g opacity={prog(f, K7.shifts, 12)}>{ghost}</g>
			<PenArrow a={[GS.x0 + 60, GS.y0 - 90]} b={[GS.x0 + 200, GS.y0 - 90]} at={K7.shifts + 6} color={INK} bend={0} width={6} />
			<Write x={GS.x0 + 230} y={GS.y0 - 76} text="shift one position" at={K7.shifts + 10} size={40} color={INK} />
			<Plate p={HALITE} x={hp.x} y={hp.y + 40} h={hp.h} />
			<Chip x={96} y={850} segs={[{t: 'shift one layer: which charges meet?'}]} at={K7.what} size={44} color={INK} />
			<Countdown start={h.startFrame} end={h.endFrame} x={330} y={330} r={64} ringFrom={K7.think} />
			{void K7.quick}
		</svg>
	);
};

const K8 = cues(sc('brittleness'), {before: 'Before the shift', every: 'every positive', after: 'After the shift', line: 'line up next', negative: 'negative next to', like: 'Like charges repel', so: 'So instead', plane: 'flat plane', why: "That's why", faces: 'smooth faces'});
export const SceneBrittleness: React.FC = () => {
	const f = useCurrentFrame();
	const g = kf(f, [[K8.after, 0], [K8.negative + 10, 1]]);
	const n = likePairs(g);
	const lift = kf(f, [[K8.so + 10, 0], [K8.so + 30, 64]]);
	const swap = prog(f, K8.faces, 14);
	const py = GS.y0 + 1.5 * GS.sp - lift / 2;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: -1000}, {t: PROPS.dent, at: -1000}, {t: PROPS.brittle, at: K8.faces}]} />
			<Section G={GS} g={g} lift={lift} unlike={prog(f, K8.every, 12)} like={prog(f, K8.negative, 12)} repel={clamp01((f - K8.like) / 40) * (n / 7)} />
			{f >= K8.plane ? <path d={`M${GS.x0 - 70},${py} L${GS.x0 - 70 + 1000 * smooth(prog(f, K8.plane, 18))},${py}`} stroke={INK} strokeWidth={5} strokeDasharray="18 10" fill="none" /> : null}
			<Write x={GS.x0 - 80} y={py + 14} anchor="end" text="splits here" at={K8.plane + 12} size={40} color={INK} />
			<Write x={96} y={330} text="+ next to +" at={K8.negative - 30} size={46} color={CAT_S} />
			<Write x={96} y={392} text="− next to −" at={K8.negative} size={46} color={AN_S} />
			<Write x={96} y={454} text="like charges repel" at={K8.like} size={44} color={INK} />
			<Plate p={HALITE} x={hp.x} y={hp.y + 40} h={hp.h} o={1 - swap} />
			<Plate p={CLEAVED} x={cp.x} y={cp.y + 40} h={cp.h} at={K8.faces} />
			<Slider x0={GS.x0} x1={GS.x0 + 7 * GS.sp} y={900} u={g} color={INK} />
			<Read x={96} y={850} w={220} label="like-charge pairs" label2="across the plane" text={`${n}`} anchor="middle" />
			{void K8.before}{void K8.line}{void K8.why}
		</svg>
	);
};

// ---------- 9. what conducting needs ----------
const K9 = cues(sc('conducting-needs'), {now: 'Now electricity', current: 'electric current', needs: 'it needs charged', carriers: 'charge carriers', metal: 'metal wire', ionic: 'In an ionic', themselves: 'ions themselves'});
export const SceneConducting: React.FC = () => {
	const f = useCurrentFrame();
	const wy = 380, wx0 = 120, wx1 = 1000;
	const flow = prog(f, K9.current, 12);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="What does conducting need?" at={0} />
			<rect x={wx0} y={wy - 34} width={wx1 - wx0} height={68} rx={34} fill="#e8b27a" stroke="#9c5a2a" strokeWidth={5} />
			<g opacity={flow}>
				{Array.from({length: 16}, (_, i) => {
					const x = wx0 + 30 + (((i * 49 + Math.max(0, f - K9.current) * 2.2) % (wx1 - wx0 - 60)) + (wx1 - wx0 - 60)) % (wx1 - wx0 - 60);
					return <circle key={i} cx={x} cy={wy + (i % 2 ? 11 : -11)} r={12} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={2} />;
				})}
			</g>
			<PenArrow a={[wx0 + 300, wy - 74]} b={[wx0 + 600, wy - 74]} at={K9.current + 10} color={INK} bend={0} width={6} />
			<Write x={(wx0 + wx1) / 2} y={wy + 90} text="current: charge flowing" at={K9.current + 14} size={44} color={INK} anchor="middle" />
			<Write x={(wx0 + wx1) / 2} y={wy + 154} text="metal wire: electrons (a later video)" at={K9.metal} size={40} color="#1f4f9e" anchor="middle" />
			<Chip x={96} y={640} segs={[{t: 'charge carrier: a charged particle free to move'}]} at={K9.carriers} size={44} color={TEAL_C} />
			<Write x={96} y={800} text="needed: charges that can move" at={K9.needs} size={44} color={INK} />
			{/* the ionic case */}
			<Fade at={K9.ionic}>
				<Ion x={1350} y={wy} cat s={1.3} />
				<Ion x={1610} y={wy} cat={false} s={1.3} />
				<Sx x={1480} y={wy + 110} text="ionic compound: the ions must move" size={38} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			<PenArrow a={[1300, wy - 70]} b={[1200, wy - 70]} at={K9.themselves} color={CAT_S} bend={0} width={6} />
			<Sx x={1170} y={wy - 54} text="−" size={56} color={AN_S} anchor="middle" weight={800} at={K9.themselves + 10} />
			<PenArrow a={[1660, wy - 70]} b={[1760, wy - 70]} at={K9.themselves} color={AN_S} bend={0} width={6} />
			<Sx x={1792} y={wy - 54} text="+" size={56} color={CAT_S} anchor="middle" weight={800} at={K9.themselves + 10} />
			{/* the salt crystal this scene is about, solid from the first frame */}
			<PB p={HALITE} cx={1480} top={520} h={380} />
			<Sx x={1480} y={950} text="salt crystal: full of ions" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			{void K9.now}
		</svg>
	);
};

// ---------- 10 to 12: the conductivity stage ----------
const BK = {cx: 520, top: 480, h: 420};
const BKX = BK.cx - ((BK.h / DRY.box[3]) * DRY.box[2]) / 2;
const ROD: [number, number][] = NATIVE.rods.map(u => nat(DRY, BKX, BK.top, BK.h, u, NATIVE.rodTop));
const LP = {top: 300, h: 240, x: 200 - ((240 / LAMP.box[3]) * LAMP.box[2]) / 2};
const LEND = nat(LAMP, LP.x, LP.top, LP.h, NATIVE.lead[0], NATIVE.lead[1]);
const BT = {x: 650, top: 330, h: 140};
const TERM = NATIVE.batt.map(([u, v]) => nat(BATT, BT.x, BT.top, BT.h, u, v));
const BUB: BubG = {cx: 1250, cy: 560, r: 230};
const SRC: [number, number] = [(ROD[0][0] + ROD[1][0]) / 2, 790];
/** The apparatus: lamp (unlit or lit), battery holder, the vessel (dry beaker, crucible or solution) and three leads. */
const Rig: React.FC<{lit: number; dry: number; melt: number; soln: number}> = ({lit, dry, melt, soln}) => (
	<g>
		<Plate p={LAMP} x={LP.x} y={LP.top} h={LP.h} o={1 - lit} />
		<Plate p={LAMP_LIT} x={LP.x} y={LP.top} h={LP.h} o={lit} />
		<Plate p={BATT} x={BT.x} y={BT.top} h={BT.h} />
		<Plate p={DRY} x={BKX} y={BK.top} h={BK.h} o={dry} />
		<Plate p={SOLN} x={BKX} y={BK.top} h={BK.h} o={soln} />
		<Crucible cx={BK.cx} top={620} w={320} h={220} rods={[ROD[0][0], ROD[1][0]]} rodTop={ROD[0][1]} o={melt} />
		<Lead d={`M${LEND[0]},${LEND[1]} C${LEND[0] + 90},${LEND[1]} ${ROD[0][0]},${ROD[0][1] - 80} ${ROD[0][0]},${ROD[0][1]}`} end={ROD[0]} />
		<Lead d={`M${LEND[0]},${LEND[1] - 6} C${LEND[0] + 40},${LEND[1] - 140} ${TERM[0][0] - 60},${TERM[0][1] - 140} ${TERM[0][0]},${TERM[0][1]}`} end={TERM[0]} />
		<Lead d={`M${TERM[1][0]},${TERM[1][1]} C${TERM[1][0] + 40},${TERM[1][1] + 90} ${ROD[1][0] + 60},${ROD[1][1] - 90} ${ROD[1][0]},${ROD[1][1]}`} end={ROD[1]} />
		<Sx x={ROD[0][0] - 30} y={ROD[0][1] - 10} text="+" size={48} color={CAT_S} anchor="middle" weight={800} at={-1000} />
		<Sx x={ROD[1][0] + 34} y={ROD[1][1] - 10} text="−" size={48} color={AN_S} anchor="middle" weight={800} at={-1000} />
	</g>
);
const DemoTag: React.FC<{lines: string[]; at?: number; out?: number}> = ({lines, at = -1000, out}) => (
	<Fade at={at} out={out}>
		{lines.map((t, i) => <Sx key={i} x={96} y={226 + i * 36} text={t} size={30} color={INK} weight={700} at={-1000} />)}
	</Fade>
);
const LampTag: React.FC<{lines: string[]; at: number; out?: number; color?: string}> = ({lines, at, out, color = INK}) => (
	<>{lines.map((t, i) => <Write key={i} x={110} y={620 + i * 54} text={t} at={at + i * 8} size={44} color={color} out={out} />)}</>
);
/** Lattice slots in the bubble (4 x 4, sp 84) for the drifters: the k-th cation drifter takes the k-th cation slot. */
const SLOT = (() => {
	const cols = 4, rows = 4, sp = 84;
	const x0 = BUB.cx - ((cols - 1) * sp) / 2, y0 = BUB.cy - ((rows - 1) * sp) / 2;
	const cat: [number, number][] = [], an: [number, number][] = [];
	for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) ((i + j) % 2 === 0 ? cat : an).push([x0 + i * sp, y0 + j * sp]);
	let kc = 0, ka = 0;
	return DRIFTERS.map(d => (d.cat ? cat[kc++] : an[ka++]));
})();
const S_ION = 0.78;
/** Drifters moving from their lattice slots (m = 0) to the free, drifting run (m = 1); wrap = water molecules round each. */
const Freed: React.FC<{m: number; t: number; wrap?: number; vib?: number}> = ({m, t, wrap = 0, vib = 3}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{DRIFTERS.map((d, n) => {
				const p = driftAt(d, t);
				const [fx, fy] = bubXY(BUB, p.x, p.y);
				const e = m < 1 ? 1 : clamp01(p.edge / 0.12);
				const jx = (vib + 5 * m) * Math.sin(f * 0.5 + d.ph), jy = (vib + 5 * m) * Math.cos(f * 0.43 + d.ph);
				const x = lerp(SLOT[n][0], fx, m) + jx, y = lerp(SLOT[n][1], fy, m) + jy;
				return (
					<g key={n}>
						{wrap > 0.005 ? <WaterRing x={x} y={y} cat={d.cat} s={S_ION} o={wrap * e} rot={f * 0.5 + n * 37} /> : null}
						<Ion x={x} y={y} cat={d.cat} s={S_ION} o={e} />
					</g>
				);
			})}
		</g>
	);
};

const K10 = cues(sc('solid'), {here: "Here's a teacher", two: 'Two carbon', wired: 'wired to', off: 'stays off', charged: 'are charged', locked: 'locked in', vibrate: 'can vibrate', travel: "can't travel", not: 'not free to', current: 'no current'});
export const SceneSolid: React.FC = () => {
	const f = useCurrentFrame();
	const bub = prog(f, K10.locked, 16);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Testing salt: does it conduct?" at={0} />
			<DemoTag lines={['teacher demonstration or approved video;', "low-voltage tester; follow your school's risk assessment"]} />
			<Rig lit={0} dry={1} melt={0} soln={0} />
			<PenRing cx={(ROD[0][0] + ROD[1][0]) / 2} cy={ROD[0][1] + 10} rx={90} ry={40} at={K10.two + 10} color={INK} seed={2} out={K10.off} />
			<Write x={ROD[1][0] + 70} y={ROD[0][1] + 70} text="carbon electrodes" at={K10.two + 14} size={38} color={INK} out={K10.locked} />
			<LampTag lines={['lamp off:', 'no current']} at={K10.off} />
			<TesterPanel state="solid" temp="25 °C" count="0" />
			<Bubble g={BUB} id="v22b10" src={SRC} o={bub} glowPoles={bump(f, K10.travel, 90)}>
				<BubLattice g={BUB} cols={4} rows={4} sp={84} s={S_ION} vib={4} />
			</Bubble>
			<Write x={1060} y={312} text="ions vibrate in place" at={K10.vibrate} size={42} color={INK} />
			<Chip x={700} y={820} segs={[{t: 'solid ionic compounds contain ions, so they conduct'}]} at={K10.charged} size={34} color={INK} strike={K10.not} />
			<Write x={700} y={930} text="ions present, but fixed" at={K10.not + 8} size={44} color={RED_C} />
			{void K10.here}{void K10.wired}{void K10.current}
		</svg>
	);
};

const K11 = cues(sc('molten'), {melt: 'Now melt', eight: 'eight hundred and one', breaks: 'breaks down', connect: 'Connect the', up: 'lights up', positive: 'The positive sodium', negative: 'negative chloride', moving: 'The moving ions', needs: 'needs a furnace'});
export const SceneMolten: React.FC = () => {
	const f = useCurrentFrame();
	const T = kf(f, [[K11.melt, 25], [K11.eight + 30, MP.NaCl]]);
	const melt = prog(f, K11.melt, 20);
	const m = smooth(prog(f, K11.breaks, 40));
	const t0 = K11.positive;
	const count = arrivalsAt(f - t0);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Testing salt: does it conduct?" at={-1000} />
			<DemoTag lines={['teacher demonstration or approved video;', "low-voltage tester; follow your school's risk assessment"]} out={K11.needs} />
			<DemoTag lines={['secondary source: teacher demonstration', 'or footage only (it needs a furnace)']} at={K11.needs + 10} />
			<Rig lit={prog(f, K11.up, 12)} dry={1 - melt} melt={melt} soln={0} />
			<LampTag lines={['lamp off:', 'no current']} at={-1000} out={K11.up} />
			<LampTag lines={['lamp on:', 'current']} at={K11.up + 8} color={GREEN_C} />
			<TesterPanel state="molten" flip={prog(f, K11.melt, 6)} temp={`${Math.round(T)} °C`} heat={(T - 25) / (MP.NaCl - 25)} count={`${count}`} />
			<Bubble g={BUB} id="v22b11" src={SRC} warm={0.6 * melt}>
				<Freed m={m} t={f - t0} vib={2 + 5 * melt} />
			</Bubble>
			<Write x={1060} y={312} text="Cl^{−} → +" at={K11.negative} size={42} color={AN_S} />
			<Write x={1300} y={312} text="Na^{+} → −" at={K11.positive + 10} size={42} color={CAT_S} />
			<Chip x={700} y={820} segs={[{t: 'molten: ions free to move, current flows'}]} at={K11.moving} size={34} color={GREEN_C} />
			<Write x={700} y={930} text={`molten (melted): ${MP.NaCl} °C`} at={K11.eight} size={42} color="#a8421c" />
			{void K11.connect}
		</svg>
	);
};

const K12 = cues(sc('aqueous'), {dissolving: 'Dissolving does', water: 'Water molecules have', crowd: 'crowd around', pull: 'pull it away', spread: 'spread out', aqueous: 'called aqueous', now: 'Now the ions', again: 'lights again', your: 'Your teacher'});
/** Free water molecules in the bubble before they gather round the ions. */
const WATERS = Array.from({length: 12}, (_, n) => ({x: -0.75 + 1.5 * hash(n + 200), y: -0.8 + 1.6 * hash(n + 230), a: hash(n + 260) * 6.28}));
export const SceneAqueous: React.FC = () => {
	const f = useCurrentFrame();
	const soln = prog(f, 0, 20);
	const w = prog(f, K12.water, 14);
	const gather = smooth(prog(f, K12.crowd, 30));
	const m = smooth(prog(f, K12.pull, 50));
	const t0 = K12.again;
	const count = f < t0 ? 0 : arrivalsAt(f - t0);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Testing salt: does it conduct?" at={-1000} />
			<DemoTag lines={['teacher demonstration or approved video:', 'low-voltage tester, carbon electrodes, dilute salt solution']} at={K12.your} />
			<Rig lit={prog(f, K12.again, 12)} dry={0} melt={1 - soln} soln={soln} />
			<LampTag lines={['lamp on:', 'current']} at={K12.again + 8} color={GREEN_C} />
			<TesterPanel state="aqueous" flip={prog(f, 6, 6)} temp="25 °C" count={`${count}`} />
			<Bubble g={BUB} id="v22b12" src={[SRC[0], 760]}>
				<g opacity={w * (1 - gather)}>
					{WATERS.map((q, n) => {
						const [x, y] = bubXY(BUB, q.x, q.y);
						return <WaterMol key={n} x={x + 6 * Math.sin(f * 0.07 + n)} y={y + 6 * Math.cos(f * 0.06 + n)} ang={q.a + f * 0.02} s={1.2} />;
					})}
				</g>
				<Freed m={m} t={f - t0} wrap={gather} vib={2} />
			</Bubble>
			{/* one water molecule, enlarged, with its charged ends */}
			<Fade at={K12.water} out={K12.aqueous}>
				<WaterMol x={1060} y={300} ang={-Math.PI / 2} s={2.6} />
				<Sx x={1106} y={262} text="δ−" size={40} color={AN_S} weight={800} at={-1000} />
				<Sx x={990} y={366} text="δ+" size={40} color={CAT_S} anchor="end" weight={800} at={-1000} />
				<Sx x={1130} y={366} text="δ+" size={40} color={CAT_S} weight={800} at={-1000} />
			</Fade>
			<Write x={1200} y={312} text="water pulls ions out" at={K12.pull} size={42} color={AN_S} />
			<Chip x={700} y={820} segs={[{t: 'aqueous: ions free to move, current flows'}]} at={K12.again} size={34} color={GREEN_C} />
			<Write x={700} y={930} text="aqueous: dissolved in water" at={K12.aqueous} size={42} color={AN_S} />
			{void K12.dissolving}{void K12.spread}{void K12.now}
		</svg>
	);
};

// ---------- 13. the whole answer ----------
const K13 = cues(sc('whole-answer'), {so: "So here's", strong: 'Strong attractions', resist: 'resist ions', shifting: 'Shifting a layer', conduct: 'conduct only when', melting: 'by melting', dissolving: 'or dissolving', move: 'can the ions move', no: 'No moving charges'});
const TB = {x: 96, lw: 360, cw: 280, y0: 440};
const colX = (c: number) => TB.x + TB.lw + c * TB.cw + TB.cw / 2;
export const SceneWhole: React.FC = () => {
	const f = useCurrentFrame();
	const vals: [string, string, string][] = [['no', 'yes', 'yes'], ['no', 'yes', 'yes']];
	const atC = [K13.conduct, K13.melting, K13.dissolving];
	const x1 = TB.x + TB.lw + 3 * TB.cw;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="The whole answer" at={0} />
			{/* thumbnails */}
			<PB p={DRY} cx={colX(0)} top={200} h={180} />
			<g transform={`translate(${colX(1)},0) scale(0.55) translate(${-BK.cx},${-260})`}>
				<Crucible cx={BK.cx} top={620} w={320} h={220} rods={[ROD[0][0], ROD[1][0]]} rodTop={560} />
			</g>
			<PB p={SOLN} cx={colX(2)} top={200} h={180} />
			{/* the table */}
			<rect x={TB.x} y={TB.y0 - 50} width={x1 - TB.x} height={260} rx={14} fill={PAPER} stroke={INK} strokeWidth={4} />
			{[TB.y0 + 20, TB.y0 + 110].map((y, i) => <line key={i} x1={TB.x} x2={x1} y1={y} y2={y} stroke={INK} strokeWidth={3} />)}
			{[0, 1, 2].map(c => <line key={c} x1={TB.x + TB.lw + c * TB.cw} x2={TB.x + TB.lw + c * TB.cw} y1={TB.y0 - 50} y2={TB.y0 + 210} stroke={INK} strokeWidth={3} />)}
			{['solid', 'molten', 'aqueous'].map((t, c) => <Sx key={t} x={colX(c)} y={TB.y0} text={t} size={38} color={NAVY_C} anchor="middle" weight={800} at={-1000} />)}
			<Sx x={TB.x + 20} y={TB.y0 + 80} text="ions free to move?" size={36} color={INK} weight={800} at={-1000} />
			<Sx x={TB.x + 20} y={TB.y0 + 172} text="conducts?" size={36} color={INK} weight={800} at={-1000} />
			{vals.map((row, r) => row.map((v, c) => <Sx key={`${r}${c}`} x={colX(c)} y={TB.y0 + 82 + r * 92} text={v} size={44} color={v === 'no' ? RED_C : GREEN_C} anchor="middle" weight={800} at={atC[c] + r * 8} />))}
			<Write x={colX(0)} y={TB.y0 + 270} text="fixed" at={K13.move} size={44} color={RED_C} anchor="middle" />
			<Write x={(colX(1) + colX(2)) / 2} y={TB.y0 + 270} text="free" at={K13.move + 8} size={44} color={GREEN_C} anchor="middle" />
			<MemoryCard x={96} y={770} w={1000} at={K13.no} />
			{/* the properties */}
			<Sx x={1340} y={270} text="properties" size={30} color={INK} weight={800} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: -1000}]} x={1340} y={290} size={34} pulse={bump(f, K13.strong, 60)} />
			<PropRow items={[{t: 'resists denting', at: -1000}]} x={1340} y={370} size={34} pulse={bump(f, K13.resist, 60)} />
			<PropRow items={[{t: PROPS.brittle, at: -1000}]} x={1340} y={450} size={34} pulse={bump(f, K13.shifting, 60)} />
			<PB p={CLEAVED} cx={1580} top={560} h={240} />
			<Sx x={1580} y={850} text="breaks, not bends" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			{void K13.so}
		</svg>
	);
};

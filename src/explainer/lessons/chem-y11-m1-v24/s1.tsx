// Y11 Chem M1 V24 scenes 1 to 6: v23's final frame (frozen) with the bent wire moving into a lamp circuit (the lamp
// stays lit) and the salt cross-section splitting; the electron-sea lens (electrons lift off neutral atoms, cations,
// the sea, the definition); the covalent bond against the ringed cation's attraction lines; the conduction stage (the
// switch, electrons drifting toward "+", crossings counted, cations moved 0, the salt inset); metal against salt on
// the slide sliders; the bend slider with the count still climbing and the answer.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {likePairs} from '../chem-y11-m1-v22/common';
import {LAMP, LAMP_LIT, BATT, CLEAVED, NATIVE} from '../chem-y11-m1-v22/common';
import {HEAD, LOOP_LOW, RING_LINES, WIRE, WIRE_ENDS, at as nat, ph, pw, sc} from './common';
import type {PDef} from './common';
import {
	AN_S, CAT_S, CU_T, EL_T, FORCE, Fade, FramedLines, Glow2, Heading, INK, Lead, Lens, PenArrow, PenRing, Plate, RED_C, Read, Section, Sea, Slider, Sx, Switch, Write, clamp01, kf,
	lerp, prog, smooth, crossings,
} from './parts';
import type {LensG, SeaG, SecG} from './parts';
import {HF23, V23Frame} from './opening';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={top} h={h} at={at} o={o} />;
const bump = (f: number, a: number, d = 60) => prog(f, a, 10) * (1 - prog(f, a + d, 16));
/** The salt cross-section inset (v22's model): slides one position, like charges meet, it splits. */
export const SaltInset: React.FC<{G: SecG; g: number; lift: number; o?: number; frame?: [number, number, number, number]}> = ({G, g, lift, o = 1, frame}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{frame ? <rect x={frame[0]} y={frame[1]} width={frame[2]} height={frame[3]} rx={18} fill="#fffdf8" stroke={INK} strokeWidth={4} /> : null}
		<Section G={G} g={g} lift={lift} like={clamp01(g * 2 - 1)} repel={clamp01(g * 2 - 1)} />
		{lift > 1 ? <line x1={G.x0 - 30} x2={G.x0 + 8 * G.sp} y1={G.y0 + 1.5 * G.sp - lift / 2} y2={G.y0 + 1.5 * G.sp - lift / 2} stroke={RED_C} strokeWidth={5} strokeDasharray="14 8" /> : null}
	</g>
));

// ---------- 1. hook ----------
const K1 = cues(sc('hook'), {bent: 'bent into', snap: "didn't snap", lit: 'stays lit', remember: 'Now remember', shatters: 'it shatters', both: 'Both solids', why: 'So why', answer: 'The answer', electrons: 'outer electrons'});
const WT = {x: 100, y: 560, w: 640};
const LP1 = {x: 820, top: 280, h: 300};
const BT1 = {x: 300, top: 300, h: 180};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const m = smooth(prog(f, 12, 36));
	const wx = lerp(HF23.wire.x, WT.x, m), wy = lerp(HF23.wire.y, WT.y, m), ww = lerp(HF23.wire.w, WT.w, m);
	const wh = ph(WIRE, ww);
	const e0 = nat(WIRE, wx, wy, wh, ...WIRE_ENDS[0]), e1 = nat(WIRE, wx, wy, wh, ...WIRE_ENDS[1]);
	const low = nat(WIRE, WT.x, WT.y, ph(WIRE, WT.w), ...LOOP_LOW);
	const rig = prog(f, 40, 16);
	const lend = nat(LAMP, LP1.x, LP1.top, LP1.h, ...NATIVE.lead);
	const bulb = nat(LAMP, LP1.x, LP1.top, LP1.h, 761, 300);
	const term = NATIVE.batt.map(([u, v]) => nat(BATT, BT1.x, BT1.top, BT1.h, u, v));
	const G: SecG = {x0: 1310, y0: 340, sp: 60, s: 0.6}; // larger ions so the charge signs read (grade fix 1 Dec 2026)
	const sg = kf(f, [[K1.shatters - 10, 0], [K1.shatters + 14, 1]]);
	const lift = kf(f, [[K1.shatters + 14, 0], [K1.shatters + 30, 36]]);
	const lens = prog(f, K1.electrons, 16);
	return (
		<>
			<V23Frame out={6} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text={HEAD} at={K1.electrons} />
				<g opacity={rig}>
					<Lead d={`M${e0[0]},${e0[1]} C${e0[0] - 40},${e0[1] - 120} ${term[0][0] - 60},${term[0][1] + 60} ${term[0][0]},${term[0][1]}`} end={term[0]} />
					<Lead d={`M${term[1][0]},${term[1][1]} C${term[1][0] + 160},${term[1][1] - 60} ${lend[0] + 60},${lend[1] - 160} ${lend[0]},${lend[1] - 4}`} end={[lend[0], lend[1] - 4]} />
					<Lead d={`M${e1[0]},${e1[1]} C${e1[0] + 120},${e1[1]} ${lend[0] + 90},${lend[1] + 60} ${lend[0]},${lend[1] + 4}`} end={e1} />
					<Plate p={BATT} x={BT1.x} y={BT1.top} h={BT1.h} />
					<Plate p={LAMP_LIT} x={LP1.x} y={LP1.top} h={LP1.h} />
				</g>
				<Plate p={WIRE} x={wx} y={wy} h={wh} />
				<PenRing cx={low[0]} cy={low[1] - 60} rx={120} ry={80} at={K1.bent} color={CU_T} seed={3} />
				<Write x={low[0]} y={low[1] + 80} text="bent, not broken" at={K1.snap} size={44} color={CU_T} anchor="middle" />
				<Glow2 x={bulb[0]} y={bulb[1]} r={80} at={K1.lit} />
				<Write x={950} y={650} text="still conducts" at={K1.lit + 6} size={44} color={INK} anchor="middle" />
				<PenArrow a={[low[0] + 130, low[1] - 40]} b={[LP1.x + 40, LP1.top + LP1.h - 30]} at={K1.lit + 10} color={INK} bend={-0.15} />
				{/* the salt crystal from an earlier video */}
				<Fade at={K1.remember}>
					<SaltInset G={G} g={sg} lift={lift} frame={[1255, 265, 560, 305]} />
					<PB p={CLEAVED} cx={1540} top={590} h={150} />
				</Fade>
				<Write x={1540} y={800} text="salt: shatters" at={K1.shatters + 16} size={44} color={RED_C} anchor="middle" />
				<Write x={960} y={900} text="both: attractions between charges" at={K1.both} size={40} color={INK} anchor="middle" />
				<Lens g={{cx: low[0], cy: low[1] - 70, r: 90}} id="v24l1" grow={lens} o={lens}>
					<Sea g={{x0: low[0] - 56, y0: low[1] - 126, sp: 56, cols: 3, rows: 3}} s={0.62} />
				</Lens>
				{void K1.why}{void K1.answer}
			</svg>
		</>
	);
};

// ---------- 2. the electron sea model ----------
const K2 = cues(sc('electron-sea'), {outer: 'outer electrons', valence: 'valence electrons', spread: 'spread out', deloc: "they're delocalised", tied: "aren't tied", cations: 'called cations', lattice: 'regular lattice', moving: 'moving electrons', bond: 'The metallic bond', sea: 'electron sea'});
export const L2: LensG = {cx: 1080, cy: 580, r: 330};
export const S2: SeaG = {x0: 1080 - 2.5 * 110, y0: 580 - 2 * 110, sp: 110, cols: 6, rows: 5};
const WIRE_SMALL = {x: 96, y: 560, w: 400};
export const SceneElectronSea: React.FC = () => {
	const f = useCurrentFrame();
	const free = kf(f, [[K2.outer, 0], [K2.spread + 30, 1]]);
	const wh = ph(WIRE, WIRE_SMALL.w);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Plate p={WIRE} x={WIRE_SMALL.x} y={WIRE_SMALL.y} h={wh} />
			<Sx x={296} y={720} text="copper wire" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<Lens g={L2} id="v24l2" src={[296, 610]}>
				<Sea g={S2} free={free} cation={prog(f, K2.lattice, 14)} wash={prog(f, K2.moving, 20) * 0.9} />
			</Lens>
			<Write x={96} y={330} text="copper atoms" at={0} size={44} color={CU_T} />
			<Write x={96} y={386} text="each gives up" at={K2.outer} size={40} color={INK} />
			{/* polish 30 Nov 2026: the first step stays on screen (the left side went bare after "lattice") */}
			<Write x={96} y={436} text="its outer electrons" at={K2.outer + 14} size={40} color={EL_T} />
			<Write x={1460} y={330} text="delocalised: not tied" at={K2.deloc} size={38} color={EL_T} />
			<Write x={1460} y={374} text="to any one atom" at={K2.tied} size={38} color={EL_T} />
			<Write x={1460} y={470} text="cations in a" at={K2.lattice} size={38} color={CU_T} />
			<Write x={1460} y={514} text="regular lattice" at={K2.lattice + 10} size={38} color={CU_T} />
			<Write x={1460} y={620} text="electron sea" at={K2.moving} size={44} color={EL_T} />
			<PenRing cx={S2.x0 + 2 * S2.sp} cy={S2.y0 + 2 * S2.sp} rx={44} ry={42} at={K2.lattice + 20} color={CU_T} seed={5} />
			<PenRing cx={S2.x0 + 4.5 * S2.sp} cy={S2.y0 + 3 * S2.sp} rx={80} ry={60} at={K2.moving + 10} color={EL_T} seed={2} />
			<Write x={1460} y={760} text="free electrons" at={K2.moving + 14} size={42} color={EL_T} />
			<FramedLines x={96} y={810} lines={[[{t: 'metallic bond: attraction'}], [{t: 'between cations and the'}], [{t: 'delocalised electron sea'}]]} at={K2.bond} size={40} lh={52} />
			{void K2.valence}{void K2.cations}{void K2.sea}
		</svg>
	);
};

// ---------- 3. no fixed direction ----------
const K3 = cues(sc('non-directional'), {covalent: 'In a covalent', shared: 'shared electrons', one: 'one direction', metal: 'In a metal', every: 'every cation', around: 'all around', direction: 'every direction', nofixed: 'no fixed direction', non: 'call it non-directional', bend: 'metal bend'});
const L3: LensG = {cx: 1200, cy: 540, r: 320};
const S3: SeaG = {x0: 1200 - 2.5 * 110, y0: 540 - 2 * 110, sp: 110, cols: 6, rows: 5};
export const SceneNonDirectional: React.FC = () => {
	const f = useCurrentFrame();
	const pulse = bump(f, K3.nofixed, 50);
	const ci: [number, number] = [S3.x0 + 2 * S3.sp, S3.y0 + 2 * S3.sp];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="No fixed direction" at={0} />
			{/* covalent: one pair between two particular atoms */}
			<line x1={250} y1={520} x2={530} y2={520} stroke={INK} strokeWidth={8} />
			<circle cx={250} cy={520} r={56} fill="#d9d4cb" stroke={INK} strokeWidth={4} />
			<circle cx={530} cy={520} r={56} fill="#d9d4cb" stroke={INK} strokeWidth={4} />
			<circle cx={378} cy={490} r={11} fill="#2f6fd0" stroke={EL_T} strokeWidth={2.5} opacity={prog(f, K3.shared, 10)} />
			<circle cx={402} cy={490} r={11} fill="#2f6fd0" stroke={EL_T} strokeWidth={2.5} opacity={prog(f, K3.shared, 10)} />
			<PenArrow a={[260, 420]} b={[520, 420]} at={K3.one} color={INK} bend={0} width={6} />
			<Write x={390} y={390} text="one way" at={K3.one + 6} size={42} color={INK} anchor="middle" />
			<Sx x={390} y={650} text="covalent: one direction" size={40} color={INK} anchor="middle" weight={800} at={K3.covalent} />
			<Sx x={390} y={700} text="(the pair sits between two atoms)" size={30} color={INK} anchor="middle" weight={800} at={K3.shared} />
			{/* metal: one ringed cation, attraction all round */}
			<Lens g={L3} id="v24l3">
				<Sea g={S3} wash={0.9} ring={{i: 2 * S3.cols + 2, o: prog(f, K3.around, 14), thick: 3 + 4 * pulse}} />
			</Lens>
			{[0, 1, 2, 3, 4, 5, 6, 7].map(k => {
				const a = (k * Math.PI) / 4 + 0.3, r0 = 72, r1 = 104;
				return <line key={k} x1={ci[0] + Math.cos(a) * r0} y1={ci[1] + Math.sin(a) * r0} x2={ci[0] + Math.cos(a) * r1} y2={ci[1] + Math.sin(a) * r1} stroke={EL_T} strokeWidth={5} strokeLinecap="round" opacity={prog(f, K3.direction, 12)} />;
			})}
			<Write x={1560} y={250} text="every way" at={K3.direction + 4} size={44} color={EL_T} />
			<Sx x={L3.cx} y={910} text="attraction in every direction (a sketch, not a count)" size={30} color={INK} anchor="middle" weight={800} at={K3.around} />
			<FramedLines x={96} y={860} lines={[[{t: 'metallic bond: non-directional'}]]} at={K3.non} size={44} />
			{void K3.metal}{void K3.every}{void K3.bend}{void RING_LINES}
		</svg>
	);
};

// ---------- 4. electrons carry the current ----------
const K4 = cues(sc('conduction'), {first: 'First, conductivity', needs: 'conductor needs', connect: 'Connect a battery', drift: 'electrons drift', terminal: 'positive terminal', fresh: 'new electrons', stay: 'cations stay', vibrate: 'only vibrate', so: 'So metals', salt: 'the salt crystal', dissolves: 'or dissolves'});
const L4: LensG = {cx: 760, cy: 640, r: 250};
export const S4: SeaG = {x0: 760 - 3 * 95, y0: 640 - 2 * 95, sp: 95, cols: 7, rows: 5};
export const SPEED = 0.02;
export const SceneConduction: React.FC = () => {
	const f = useCurrentFrame();
	const on = prog(f, K4.connect, 8);
	const t = f - K4.drift;
	const n = crossings(S4, 1, SPEED, t);
	const B = {x: 150, top: 205, h: 110}, Wr = {x: 470, y: 228, w: 380}, Lp = {x: 980, top: 190, h: 150};
	const term = NATIVE.batt.map(([u, v]) => nat(BATT, B.x, B.top, B.h, u, v));
	const wh = ph(WIRE, Wr.w);
	const e0 = nat(WIRE, Wr.x, Wr.y, wh, ...WIRE_ENDS[0]), e1 = nat(WIRE, Wr.x, Wr.y, wh, ...WIRE_ENDS[1]);
	const lend = nat(LAMP, Lp.x, Lp.top, Lp.h, ...NATIVE.lead);
	const G: SecG = {x0: 132, y0: 760, sp: 44, s: 0.55}; // below the readouts, larger ions (grade fix 1 Dec 2026)
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Electrons carry the current" at={0} />
			{/* the circuit, small along the top */}
			<Lead d={`M${term[1][0]},${term[1][1]} C${term[1][0] + 60},${term[1][1]} ${e0[0] - 60},${e0[1]} ${e0[0]},${e0[1]}`} end={e0} />
			<Lead d={`M${e1[0]},${e1[1]} C${e1[0] + 60},${e1[1]} ${lend[0] + 60},${lend[1] - 40} ${lend[0]},${lend[1]}`} end={e1} />
			<Lead d={`M${lend[0]},${lend[1] + 4} C${lend[0] + 80},${lend[1] + 90} ${term[0][0] + 40},${term[0][1] + 110} ${term[0][0]},${term[0][1]}`} end={term[0]} />
			<Plate p={BATT} x={B.x} y={B.top} h={B.h} />
			<Plate p={WIRE} x={Wr.x} y={Wr.y} h={wh} />
			<Plate p={LAMP} x={Lp.x} y={Lp.top} h={Lp.h} o={1 - on} />
			<Plate p={LAMP_LIT} x={Lp.x} y={Lp.top} h={Lp.h} o={on} />
			<Lens g={L4} id="v24l4" src={[(e0[0] + e1[0]) / 2, Wr.y + wh]} poles={1} mark={prog(f, K4.drift, 12)}>
				<Sea g={S4} wash={0.8} drift={t} speed={SPEED} />
			</Lens>
			<Switch x={260} y={640} on={on} />
			<Read x={1120} y={430} w={300} label="electrons through the wire" text={`${n}`} color={EL_T} frame={EL_T} anchor="middle" />
			<Read x={1120} y={600} w={300} label="cations moved" text="0" color={CU_T} frame={CU_T} anchor="middle" />
			<Write x={1090} y={350} text="toward +" at={K4.terminal} size={42} color={EL_T} />
			<Write x={1120} y={760} text="electrons drift: current" at={K4.terminal + 10} size={42} color={EL_T} />
			<Write x={1120} y={830} text="cations stay put" at={K4.vibrate} size={42} color={CU_T} />
			<PenRing cx={1270} cy={639} rx={170} ry={58} at={K4.vibrate + 6} color={CU_T} seed={4} />
			<Sx x={1120} y={900} text="(metals also conduct heat: a later topic)" size={28} color={INK} weight={700} at={K4.so} />
			<Fade at={K4.salt}>
				<SaltInset G={G} g={0} lift={0} frame={[96, 718, 380, 198]} />
				<Sx x={286} y={946} text="ionic solid: ions can't move" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			{void K4.first}{void K4.needs}{void K4.fresh}{void K4.stay}{void K4.dissolves}{void AN_S}{void CAT_S}
		</svg>
	);
};

// ---------- 5. layers slide, attraction stays ----------
const K5 = cues(sc('layers-slide'), {hit: 'Now hit', force: 'The force pushes', layer: 'the next layer', after: 'After the slide', side: 'every side', nothing: 'Nothing has', salt: 'In a salt', positive: 'positive ions next', split: 'would split', metal: 'In the metal', breaking: 'instead of breaking'});
export const L5a: LensG = {cx: 500, cy: 560, r: 250}, L5b: LensG = {cx: 1420, cy: 560, r: 250};
export const S5: SeaG = {x0: 500 - 2.5 * 90, y0: 560 - 2 * 90, sp: 90, cols: 6, rows: 5};
export const G5: SecG = {x0: 1420 - 3.5 * 58, y0: 560 - 1.5 * 58, sp: 58, s: 0.48};
export const SceneLayersSlide: React.FC = () => {
	const f = useCurrentFrame();
	const s = kf(f, [[K5.layer - 30, 0], [K5.layer + 10, 1]]);
	const g = kf(f, [[K5.positive - 10, 0], [K5.positive + 40, 1]]);
	const lift = kf(f, [[K5.split - 6, 0], [K5.split + 16, 34]]);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Metal against salt: slide a layer" at={0} />
			<Lens g={L5a} id="v24l5a">
				<Sea g={S5} wash={0.85} slide={{s, rows: 2}} ring={{i: 1 * S5.cols + 2, o: prog(f, K5.after, 12)}} />
			</Lens>
			<Lens g={L5b} id="v24l5b">
				<SaltInset G={G5} g={g} lift={lift} />
			</Lens>
			{/* force arrows (no hand, no tool) */}
			<g opacity={prog(f, K5.force, 10)} stroke={FORCE} strokeWidth={10} strokeLinecap="round" fill="none">
				<line x1={140} y1={S5.y0 + 0.5 * S5.sp} x2={235} y2={S5.y0 + 0.5 * S5.sp} />
				<path d={`M${215},${S5.y0 + 0.5 * S5.sp - 22} L${242},${S5.y0 + 0.5 * S5.sp} L${215},${S5.y0 + 0.5 * S5.sp + 22}`} />
			</g>
			<g opacity={prog(f, K5.salt, 10)} stroke={FORCE} strokeWidth={10} strokeLinecap="round" fill="none">
				<line x1={1060} y1={G5.y0 + 0.5 * G5.sp} x2={1160} y2={G5.y0 + 0.5 * G5.sp} />
				<path d={`M${1140},${G5.y0 + 0.5 * G5.sp - 22} L${1167},${G5.y0 + 0.5 * G5.sp} L${1140},${G5.y0 + 0.5 * G5.sp + 22}`} />
			</g>
			<Slider x0={300} x1={700} y={850} u={s} color={FORCE} />
			<Slider x0={1220} x1={1620} y={850} u={g} color={FORCE} />
			<Read x={96} y={250} w={170} label="attraction lines" label2="(ringed cation)" text={`${f >= K5.after ? RING_LINES : '–'}`} color={EL_T} frame={EL_T} anchor="middle" />
			<Read x={1650} y={250} w={170} label="like-charge" label2="pairs" text={`${likePairs(g)}`} color={RED_C} frame={RED_C} anchor="middle" />
			<Write x={290} y={300} text="still 8" at={K5.side} size={42} color={EL_T} />
			<Write x={960} y={430} text="still attracted" at={K5.side + 6} size={40} color={EL_T} anchor="middle" />
			<Write x={960} y={476} text="all round" at={K5.side + 16} size={40} color={EL_T} anchor="middle" />
			<Write x={1420} y={290} text="+ meets +" at={K5.positive + 30} size={44} color={RED_C} anchor="middle" />
			<FramedLines x={580} y={930} lines={[[{t: 'metal: changes shape, bonding kept'}]]} at={K5.breaking - 30} size={44} />
			{void K5.hit}{void K5.nothing}{void K5.metal}
		</svg>
	);
};

// ---------- 6. the answer (the bend slider) ----------
const K6 = cues(sc('answer'), {malleable: 'are malleable', sheets: 'into sheets', ductile: 'and ductile', wires: 'into wires', answer: 'the answer to', bending: 'Bending moves', trap: "doesn't trap", continuous: 'still continuous', conducts: 'still conducts'});
const L6: LensG = {cx: 560, cy: 520, r: 290};
const S6: SeaG = {x0: 560 - 4 * 70, y0: 520 - 70, sp: 70, cols: 9, rows: 3};
export const SceneAnswer: React.FC = () => {
	const f = useCurrentFrame();
	const th = kf(f, [[K6.bending, 0], [K6.continuous, 120]]);
	const n = crossings(S6, 1, SPEED, f + 200);
	const Lp = {x: 96, top: 600, h: 220};
	const bulb = nat(LAMP, Lp.x, Lp.top, Lp.h, 761, 300);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Lens g={L6} id="v24l6" mark={1}>
				<Sea g={S6} drift={f + 200} speed={SPEED} bend={(th * Math.PI) / 180} s={0.75} />
			</Lens>
			<Slider x0={330} x1={790} y={870} u={th / 120} color={FORCE} left="0°" right="120°" />
			<Plate p={LAMP_LIT} x={Lp.x} y={Lp.top} h={Lp.h} />
			<Glow2 x={bulb[0]} y={bulb[1]} r={60} at={K6.conducts - 10} />
			<Write x={960} y={300} text="malleable: hammered or rolled into sheets" at={K6.malleable} size={40} color={INK} />
			<Write x={960} y={360} text="ductile: drawn into wires" at={K6.ductile} size={40} color={INK} />
			<Read x={960} y={470} w={220} label="bend angle" text={`${Math.round(th)}°`} color={FORCE} frame={FORCE} anchor="middle" />
			<Read x={1220} y={470} w={300} label="electrons through the wire" text={`${n}`} color={EL_T} frame={EL_T} anchor="middle" />
			<Write x={960} y={620} text="answer" at={K6.answer} size={42} color={INK} />
			<FramedLines x={960} y={700} lines={[[{t: 'bending moves cations; the electron sea'}], [{t: 'stays continuous: still conducts'}]]} at={K6.continuous} size={40} lh={54} />
			{void K6.sheets}{void K6.wires}{void K6.trap}{void PB}{void clamp01}
		</svg>
	);
};

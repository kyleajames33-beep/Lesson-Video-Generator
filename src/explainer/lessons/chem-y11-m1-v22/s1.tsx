// Y11 Chem M1 V22 scenes 1 to 5: v21's final frame (frozen) with its ion layer sliding aside for the halite crystal,
// the impact and the cleaved plate, and three small circuit sketches; the layer extruding into the 3 x 3 x 3 rock-salt
// cube (six neighbours lit, the attraction web, the ratio card); the lattice heater (temperature readout, vibration, a
// tried escape pulled back, the cube loosening at 801 °C) and the thermometer; the charge stage (thermometer hero
// between the NaCl and MgO cubes); the Celsius-ratio trap.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {CLEAVED, CUBE_IDX, HALITE, MP, RATIO_SPOKEN, dur, f2, halitePlace, sc} from './common';
import type {PDef} from './common';
import {
	AMB_T, Bracket, Chip, Cube, Fade, FramedLines, Heading, INK, Impact, MiniCircuit, PenArrow, PenRing, Plate, PropRow, RED_C, Read, Rich, Slider, Sx, TEAL_C, TEAL_T, TERRA_S,
	TERRA_T, Thermo, Write, kf, lerp, prog, smooth,
} from './parts';
import type {CubeG, ThermoG} from './parts';
import {Layer, V21Frame} from './opening';
import {HEAD} from './common';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - ((h / p.box[3]) * p.box[2]) / 2} y={top} h={h} at={at} o={o} />;
const bump = (f: number, a: number, d = 60) => prog(f, a, 10) * (1 - prog(f, a + d, 16));
/** Property chips (teal), joining the row on their cues in scenes 3 to 8. */
export const PROPS = {melt: 'high melting point', dent: 'resists denting (MgO: very hard)', brittle: 'brittle'};

// ---------- 1. hook ----------
const K1 = cues(sc('hook'), {neighbour: 'every neighbour', crystal: 'a single salt', blow: 'sharp blow', faces: 'flat faces', full: "it's full of", all: 'electricity at all', does: 'suddenly it does', one: 'One structure'});
/** Halite pair through the shared canvas (box height 460). */
const HK = 530 / HALITE.box[3];
const HX0 = 380 - (HALITE.box[0] + HALITE.box[2] / 2) * HK, HY0 = 300 - HALITE.box[1] * HK;
const LAYER_TO = {dx: 1290 - 640, dy: 290 - 380, s: 0.85};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const m = smooth(prog(f, K1.crystal, 30));
	const hp = halitePlace(HALITE, HX0, HY0, HK), cp = halitePlace(CLEAVED, HX0, HY0, HK);
	const swap = prog(f, K1.faces, 14);
	return (
		<>
			<V21Frame out={K1.crystal - 8} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Heading text={HEAD} at={K1.crystal} />
				<Layer dx={LAYER_TO.dx * m} dy={LAYER_TO.dy * m} s={lerp(1, LAYER_TO.s, m)} pulse={bump(f, K1.neighbour, 40)} />
				<Plate p={HALITE} x={hp.x} y={hp.y} h={hp.h} at={K1.crystal} o={1 - swap} dy={20} />
				<Plate p={CLEAVED} x={cp.x} y={cp.y} h={cp.h} at={K1.faces} />
				<Write x={680} y={320} text="one salt crystal" at={K1.crystal + 14} size={50} color={INK} out={K1.faces} />
				<PenArrow a={[700, 338]} b={[600, 410]} at={K1.crystal + 20} color={INK} bend={0.25} out={K1.faces} />
				<Impact x={564} y={381} at={K1.blow + 8} out={K1.faces} />
				<Write x={380} y={910} text="brittle: breaks along flat faces" at={K1.faces + 8} size={50} color={RED_C} anchor="middle" />
				<PenRing cx={385} cy={571} rx={270} ry={248} at={K1.faces + 10} color={RED_C} seed={5} />
				{/* zoom lead: inside the broken pieces is the ion layer at the right */}
				<g opacity={prog(f, K1.faces + 20, 14) * (1 - prog(f, K1.all, 14))} stroke={INK} strokeWidth={4} strokeDasharray="14 8" fill="none">
					<line x1={452} y1={488} x2={1232} y2={250} />
					<line x1={452} y1={552} x2={1232} y2={630} />
					<circle cx={440} cy={520} r={36} strokeDasharray="none" />
				</g>
				<PenRing cx={1540} cy={440} rx={300} ry={180} at={K1.full} color={TEAL_C} seed={2} />
				<Write x={1540} y={238} text="charged ions" at={K1.full + 6} size={50} color={TEAL_C} anchor="middle" out={K1.does} />
				<MiniCircuit x={700} y={620} kind="solid" lit={0} label="solid: no current" o={prog(f, K1.all, 12)} />
				<MiniCircuit x={1060} y={620} kind="molten" lit={prog(f, K1.does + 10, 10)} label="molten: lamp on" o={prog(f, K1.does, 12)} />
				<MiniCircuit x={1420} y={620} kind="aqueous" lit={prog(f, K1.does + 16, 10)} label="dissolved: lamp on" o={prog(f, K1.does + 6, 12)} />
			</svg>
		</>
	);
};

// ---------- 2. the ionic lattice ----------
const K2 = cues(sc('lattice'), {called: 'called an ionic', giant: 'a giant', three: 'three-dimensional pattern', each: 'each sodium ion', six: 'six chloride', sodium6: 'six sodium ions', no: 'no separate', every: 'every direction at', formula: 'the formula', one: 'one to one'});
export const G_CUBE: CubeG = {cx: 1180, cy: 580, sp: 160};
/** The cube's turn: flat (th 0, ph 0) until it extrudes, then a slow turn that carries on into scene 3. */
const TURN = 0.0012;
const view2 = (f: number) => {
	const e = smooth(prog(f, K2.three, 40));
	return {th: 0.55 * e + Math.max(0, f - K2.three - 40) * TURN, ph: 0.36 * e, ext: e};
};
export const TH2_END = 0.55 + Math.max(0, dur('lattice') - K2.three - 40) * TURN;
export const SceneLattice: React.FC = () => {
	const f = useCurrentFrame();
	const v = view2(f);
	const lit = prog(f, K2.each, 14);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Cube g={G_CUBE} v={v} lit={lit} web={bump(f, K2.every, 70)} />
			<Write x={96} y={300} text="ionic lattice (ionic network):" at={K2.called + 10} size={46} color={INK} />
			<Write x={96} y={362} text="giant, regular, 3D" at={K2.giant} size={46} color={INK} />
			{/* the real crystal it describes */}
			<PB p={HALITE} cx={250} top={420} h={210} />
			<Sx x={250} y={672} text="one salt crystal" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			<PenArrow a={[380, 520]} b={[880, 600]} at={K2.three} color={INK} bend={-0.12} />
			<Write x={470} y={510} text="inside" at={K2.three + 8} size={40} color={INK} out={K2.no - 10} />
			{/* six neighbours */}
			<Sx x={1560} y={340} text={`${6} : ${6}`} size={64} color={AMB_T} weight={800} at={K2.sodium6} />
			<Write x={1560} y={410} text="6 neighbours" at={K2.six + 10} size={42} color={AMB_T} />
			<PenRing cx={G_CUBE.cx} cy={G_CUBE.cy} rx={215} ry={200} at={K2.six + 16} color={AMB_T} seed={4} out={K2.every} />
			<Chip x={96} y={730} segs={[{t: 'NaCl molecule?'}]} at={K2.no} size={40} color={INK} strike={K2.no + 34} />
			<Write x={470} y={782} text="no molecules" at={K2.no + 40} size={44} color={RED_C} />
			<FramedLines x={96} y={900} lines={[[{t: 'NaCl = 1 Na^{+} : 1 Cl^{−}  (a ratio)'}]]} at={K2.formula} size={44} />
			<Sx x={G_CUBE.cx} y={900} text={`model: ${CUBE_IDX.length} ions shown; the real lattice repeats`} size={28} color={INK} anchor="middle" weight={700} at={K2.three + 40} />
			{void K2.one}
		</svg>
	);
};

// ---------- 3. why it melts so high (the lattice heater) ----------
const K3 = cues(sc('melting'), {tomelt: 'To melt', moving: 'moving past', but: 'But every ion', strong: 'strong attractions', energy: 'a lot of energy', why: "That's why", eight: 'eight hundred and one', celsius: 'degrees Celsius'});
const LEAVE = CUBE_IDX.findIndex(([i, j, k]) => i === 2 && j === 0 && k === 0);
export const TG3: ThermoG = {x: 230, top: 330, bottom: 830};
export const SceneMelting: React.FC = () => {
	const f = useCurrentFrame();
	const T = kf(f, [[0, 25], [K3.tomelt + 6, 25], [K3.but, 560], [K3.why, 690], [K3.eight, 760], [K3.celsius, 801]]);
	const loosen = kf(f, [[K3.celsius - 4, 0], [K3.celsius + 18, 0.7]]);
	const d = kf(f, [[K3.but, 0], [K3.but + 22, 52], [K3.strong + 4, 52], [K3.strong + 26, 0]]);
	const amber = prog(f, K3.but + 10, 8) * (1 - prog(f, K3.strong + 30, 12));
	const left = 1 - prog(f, K3.eight - 20, 14);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: K3.celsius}]} />
			<Cube g={G_CUBE} v={{th: TH2_END + f * TURN, ph: 0.36}} vib={2 + (T / MP.NaCl) * 7} loosen={loosen} leave={{idx: LEAVE, d, amber}} web={bump(f, K3.strong + 20, 60)} />
			<Write x={1440} y={400} text="pulled back" at={K3.but + 26} size={42} color={AMB_T} out={K3.energy + 20} />
			<PenArrow a={[1430, 390]} b={[1300, 450]} at={K3.but + 30} color={AMB_T} bend={0.2} out={K3.energy + 20} />
			<Slider x0={930} x1={1430} y={885} u={(T - 25) / (MP.NaCl - 25)} left="25 °C" right={`${MP.NaCl} °C`} />
			<Read x={1500} y={845} w={300} label="temperature" text={`${Math.round(T)} °C`} color={TERRA_T} frame={TERRA_S} anchor="middle" />
			<g opacity={left}>
				<Write x={96} y={340} text="to melt: ions must leave" at={K3.tomelt} size={44} color={INK} />
				<Write x={96} y={396} text="their fixed places" at={K3.tomelt + 20} size={44} color={INK} />
				<Write x={96} y={480} text="each ion held by strong" at={K3.strong} size={44} color={INK} />
				<Write x={96} y={536} text="attractions all round" at={K3.strong + 18} size={44} color={INK} />
				<Write x={96} y={620} text="so: a lot of energy" at={K3.energy} size={44} color={TERRA_T} />
			</g>
			<Fade at={K3.eight - 12}>
				<Thermo g={TG3} level={kf(f, [[K3.eight - 12, 0], [K3.celsius, MP.NaCl]])} marks={[{v: MP.NaCl, label: `NaCl: ${MP.NaCl} °C`, at: K3.celsius - 6}]} />
			</Fade>
			<PenRing cx={TG3.x + 150} cy={TG3.bottom - (MP.NaCl / 3000) * (TG3.bottom - TG3.top) + 2} rx={150} ry={40} at={K3.celsius} color={TERRA_T} seed={6} />
			{void K3.moving}
		</svg>
	);
};

// ---------- 4. bigger charges, stronger hold ----------
const K4 = cues(sc('charge'), {charges: 'The charges', made: 'magnesium two plus', double: 'double the charges', bigger: 'Bigger charges', melts: 'melts at about', salt: 'far higher than', furnaces: 'line furnaces', smaller: 'Smaller ions'});
export const TG4: ThermoG = {x: 960, top: 300, bottom: 830};
const GN: CubeG = {cx: 430, cy: 540, sp: 115, s: 0.8};
const GM: CubeG = {cx: 1540, cy: 600, sp: 108, s: 0.75};
const V4 = {th: 0.6, ph: 0.36};
export const SceneCharge: React.FC = () => {
	const f = useCurrentFrame();
	const thick = lerp(3, 9, prog(f, K4.bigger, 16));
	const yN = TG4.bottom - (MP.NaCl / 3000) * (TG4.bottom - TG4.top), yM = TG4.bottom - (MP.MgOSpoken / 3000) * (TG4.bottom - TG4.top);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: -1000}]} />
			<Thermo g={TG4} level={kf(f, [[K4.melts, MP.NaCl], [K4.salt, MP.MgOSpoken]])} marks={[{v: MP.NaCl, label: `NaCl: ${MP.NaCl} °C`, at: -1000, side: 'l'}, {v: MP.MgOSpoken, label: `MgO: about ${MP.MgOSpoken} °C`, at: K4.salt}]} />
			<Cube g={GN} v={{...V4, th: V4.th + f * 0.001}} />
			<Sx x={GN.cx} y={830} text="NaCl: Na^{+} and Cl^{−}" size={40} color={INK} anchor="middle" weight={800} at={-1000} />
			{/* the second lattice arrives with "The charges" (the question); its name and ions write on "magnesium two plus" */}
			<Fade at={K4.charges}>
				<Cube g={GM} v={{...V4, th: V4.th + f * 0.001}} thick={thick} qCat="2+" qAn="2−" qColor={TEAL_T} />
			</Fade>
			<Sx x={GM.cx} y={862} text="MgO: Mg^{2+} and O^{2−}" size={40} color={TEAL_T} anchor="middle" weight={800} at={K4.made} />
			<Write x={GM.cx} y={920} text="×2 charges" at={K4.double} size={46} color={TEAL_C} anchor="middle" />
			<PenArrow a={[GN.cx + 150, 380]} b={[GM.cx - 120, 420]} at={K4.double + 6} color={TEAL_C} bend={-0.32} />
			<Write x={1080} y={yM + 64} text="used to line furnaces" at={K4.furnaces} size={36} color={INK} />
			<Bracket a={[TG4.x + 30, yN]} b={[TG4.x + 30, yM + 20]} at={K4.salt + 10} color={TERRA_T} depth={26} />
			<Write x={1040} y={(yN + yM) / 2 + 40} text="far higher" at={K4.salt + 20} size={46} color={TERRA_T} />
			<Write x={1040} y={(yN + yM) / 2 + 100} text="stronger hold" at={K4.bigger + 20} size={40} color={TEAL_C} out={K4.salt + 10} />
			<Fade at={K4.smaller}>
				<Sx x={96} y={862} text="same charges, smaller ions: LiF 848 °C" size={34} color={INK} weight={800} at={-1000} />
				<Sx x={96} y={906} text={`larger ions: CsI ${MP.CsI} °C`} size={34} color={INK} weight={800} at={K4.smaller + 20} />
			</Fade>
			{void K4.charges}
		</svg>
	);
};

// ---------- 5. the trap: don't divide the temperatures ----------
const K5 = cues(sc('ratio-trap'), {dont: "Don't divide", two: 'Two thousand', about: 'about three and', but: 'But that', zero: 'Zero on the', ratio: 'the ratio means', just: 'Just say', higher: 'Higher charges', point: 'higher melting point'});
const TG5: ThermoG = {x: 260, top: 300, bottom: 830};
export const SceneRatioTrap: React.FC = () => {
	const f = useCurrentFrame();
	const slide = smooth(prog(f, 0, 30));
	const g: ThermoG = {...TG5, x: lerp(TG4.x, TG5.x, slide)};
	const zeroY = g.bottom;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<PropRow items={[{t: PROPS.melt, at: -1000}]} />
			<Thermo g={g} level={MP.MgOSpoken} marks={[{v: MP.NaCl, label: `NaCl: ${MP.NaCl} °C`, at: -1000}, {v: MP.MgOSpoken, label: `MgO: about ${MP.MgOSpoken} °C`, at: -1000}]} />
			<Write x={720} y={330} text="A trap with Celsius readings" at={K5.dont} size={64} color={RED_C} />
			<Rich x={720} y={450} segs={[{t: `${MP.MgOSpoken} °C ÷ ${MP.NaCl} °C ≈ ${f >= K5.about ? f2(RATIO_SPOKEN) : '?'}`}]} size={80} at={-1000} />
			<Chip x={760} y={500} segs={[{t: 'about 3.5 times stronger attraction'}]} at={K5.but} size={40} color={INK} strike={K5.but + 40} />
			<Write x={780} y={610} text="Celsius ratio: means nothing" at={K5.but + 46} size={42} color={RED_C} />
			<PenRing cx={g.x} cy={zeroY} rx={70} ry={34} at={K5.zero} color={RED_C} seed={3} />
			<Write x={780} y={690} text="0 °C is not zero energy" at={K5.zero + 6} size={44} color={RED_C} />
			<PenArrow a={[770, 680]} b={[g.x + 80, zeroY - 6]} at={K5.zero + 12} color={RED_C} bend={-0.15} />
			<FramedLines x={760} y={820} lines={[[{t: 'higher charges → stronger attraction', c: TEAL_T}], [{t: '→ higher melting point', c: TEAL_T}]]} at={K5.higher} size={44} lh={60} />
			{void K5.about}{void K5.ratio}{void K5.just}{void K5.point}
		</svg>
	);
};

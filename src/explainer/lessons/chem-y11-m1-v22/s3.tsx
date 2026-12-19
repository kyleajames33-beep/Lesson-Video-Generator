// Y11 Chem M1 V22 scenes 14 to 19: two HSC-style attempts (whole card with its picture: calcium chloride on a watch
// glass; the halite crystal; ring from "Pause here", 10 s countdown), brief feedback (navy givens strip, green framed
// answers, one red crossed slip, small fixed-and-free ion bubbles or the thermometer), the handoff (the final frame:
// the small NaCl cube, a bent water molecule and a straight CO2 molecule with δ labels, crossed-tail bond-dipole
// arrows, "net?" and the "Next" chip; chem-y11-m1-v23 opens on it) and the key notes with the memory card, which
// cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {CACL2, CLEAVED, HALITE, HEAD, MP, NEXT22, RATIO_CARD, dur, f1, hold, sc} from './common';
import type {PDef} from './common';
import {
	AMB_T, AN_S, BOND, BallAtom, Bubble, BubLattice, CAT_S, Card, Chip, Cube, DipoleArrow, Drift, Fade, FramedLines, GREEN_C, Heading, INK, Ion, MemoryCard, NAVY_C, PAPER, PauseHoldR, Plate,
	RED_C, Rich, Sx, TEAL_T, Thermo, Write, prog, richW,
} from './parts';
import type {BubG, Seg} from './parts';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number}> = ({p, cx, top, h, at = -1000}) => <Plate p={p} x={cx - ((h / p.box[3]) * p.box[2]) / 2} y={top} h={h} at={at} />;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 62}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
const pwOf = (p: PDef, w: number) => (w / p.box[2]) * p.box[3];

// ---------- 14. attempt 1 ----------
const K14 = cues(sc('attempt-1'), {pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['Calcium chloride, CaCl_2, is an ionic compound.', 'Explain why solid calcium chloride does not', 'conduct electricity, but an aqueous solution', 'of calcium chloride does.   (3 marks)']} />
		<Plate p={CACL2} x={1240} y={330} h={pwOf(CACL2, 480)} />
		<Sx x={1480} y={560} text="solid calcium chloride" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K14.pause} x={140} y={820} cx={1480} cy={700} />
	</svg>
);

// ---------- 15. feedback 1 ----------
const K15 = cues(sc('feedback-1'), {solid: 'In the solid', fixed: 'are fixed', solution: 'In solution', current: 'carry the current', saying: 'Saying the solution', trap: 'the trap', ionic: 'In an ionic'});
const B15a: BubG = {cx: 1620, cy: 480, r: 120}, B15b: BubG = {cx: 1620, cy: 770, r: 120};
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Your turn" at={-1000} />
			<Givens segs={[{t: 'CaCl_2: Ca^{2+} and Cl^{−}     |     solid against aqueous'}]} />
			<Rich x={96} y={340} segs={[{t: 'solid: '}, {t: 'Ca^{2+}', c: CAT_S}, {t: ' and '}, {t: 'Cl^{−}', c: AN_S}, {t: ' fixed in the lattice,'}]} size={44} at={K15.solid} />
			<Rich x={96} y={400} segs={[{t: 'no mobile charge carriers'}]} size={44} at={K15.fixed} />
			<FramedLines x={96} y={530} lines={[[{t: 'aqueous: water separates the ions;', c: GREEN_C}], [{t: 'Ca^{2+}', c: CAT_S}, {t: ' and ', c: GREEN_C}, {t: 'Cl^{−}', c: AN_S}, {t: ' free to move, so they carry the current', c: GREEN_C}]]} at={K15.current} size={44} lh={60} />
			<Chip x={96} y={720} segs={[{t: 'electrons flow through the solution'}]} at={K15.saying} size={42} color={INK} strike={K15.trap} />
			<Write x={96} y={870} text="the ions are the charge carriers" at={K15.trap + 8} size={44} color={RED_C} />
			{/* small pictures: fixed ions (solid), free ions in water (aqueous) */}
			<Plate p={CACL2} x={1510} y={276} h={pwOf(CACL2, 220)} />
			<Bubble g={B15a} id="v22f1a" poles={0}>
				<BubLattice g={B15a} cols={3} rows={3} sp={62} s={0.6} vib={3} />
			</Bubble>
			<Sx x={B15a.cx - 140} y={B15a.cy + 12} text="solid" size={34} color={INK} anchor="end" weight={800} at={-1000} />
			<Fade at={K15.solution}>
				<Bubble g={B15b} id="v22f1b" poles={0.9}>
					<Drift g={B15b} t={Math.max(0, f - K15.solution)} s={0.5} wrap={1} jig={3} />
				</Bubble>
				<Sx x={B15b.cx - 140} y={B15b.cy + 12} text="aqueous" size={34} color={INK} anchor="end" weight={800} at={-1000} />
			</Fade>
			{void K15.ionic}
		</svg>
	);
};

// ---------- 16. attempt 2 ----------
const K16 = cues(sc('attempt-2'), {pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={[`Sodium chloride, NaCl, melts at ${MP.NaCl} °C.`, `Magnesium oxide, MgO, melts at ${MP.MgO} °C.`, 'Both are ionic compounds with the same type', 'of lattice. Explain the difference in their', 'melting points.   (3 marks)']} />
		<PB p={HALITE} cx={1480} top={290} h={230} />
		<Sx x={1480} y={566} text="sodium chloride" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K16.pause} x={140} y={820} cx={1480} cy={710} />
	</svg>
);

// ---------- 17. feedback 2 ----------
const K17 = cues(sc('feedback-2'), {melting: 'Melting means', mgo: "Magnesium oxide's ions", higher: 'Higher charges attract', claiming: 'Claiming the bonds', slip: 'the slip'});
export const SceneFeedback2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={-1000} />
		<Givens segs={[{t: `NaCl ${MP.NaCl} °C: Na^{+}, Cl^{−}     |     MgO ${MP.MgO} °C: Mg^{2+}, O^{2−}`}]} />
		<Rich x={96} y={340} segs={[{t: 'melting: overcome attractions between ions in the lattice'}]} size={44} at={K17.melting} />
		<Rich x={96} y={420} segs={[{t: 'MgO: ', c: TEAL_T}, {t: 'Mg^{2+}', c: CAT_S}, {t: ', ', c: TEAL_T}, {t: 'O^{2−}', c: AN_S}, {t: '      NaCl: '}, {t: 'Na^{+}', c: CAT_S}, {t: ', '}, {t: 'Cl^{−}', c: AN_S}]} size={44} at={K17.mgo} />
		<FramedLines x={96} y={550} lines={[[{t: 'higher charges → stronger attraction', c: GREEN_C}], [{t: '→ more energy → higher melting point', c: GREEN_C}]]} at={K17.higher} size={44} lh={60} />
		<Chip x={96} y={720} segs={[{t: `${MP.MgO} ÷ ${MP.NaCl} ≈ ${f1(RATIO_CARD)}, so ${f1(RATIO_CARD)} times stronger`}]} at={K17.claiming} size={42} color={INK} strike={K17.slip} />
		<Write x={96} y={870} text="Celsius ratios mean nothing" at={K17.slip + 8} size={44} color={RED_C} />
		{/* the attraction being overcome: one ion pair each, the MgO line drawn thicker (as in the charge scene) */}
		<Fade at={K17.melting}>
			<line x1={1110} y1={520} x2={1246} y2={520} stroke={BOND} strokeWidth={4} />
			<Ion x={1090} y={520} cat s={0.9} />
			<Ion x={1290} y={520} cat={false} s={0.9} />
			<Sx x={1190} y={600} text="NaCl" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		</Fade>
		<Fade at={K17.mgo}>
			<line x1={1110} y1={680} x2={1246} y2={680} stroke={BOND} strokeWidth={12} />
			<Ion x={1090} y={680} cat s={0.9} q="2+" qColor={TEAL_T} />
			<Ion x={1290} y={680} cat={false} s={0.9} q="2−" qColor={TEAL_T} />
			<Sx x={1190} y={760} text="MgO" size={34} color={TEAL_T} anchor="middle" weight={800} at={-1000} />
		</Fade>
		<Thermo g={{x: 1660, top: 320, bottom: 790}} level={MP.MgO} ticks={false} marks={[{v: MP.NaCl, label: `NaCl: ${MP.NaCl} °C`, at: -1000, side: 'l', size: 34}, {v: MP.MgO, label: `MgO: ${MP.MgO} °C`, at: -1000, side: 'l', size: 34}]} />
	</svg>
);

// ---------- 18. handoff: molecules and their shape (final frame; chem-y11-m1-v23 opens on it) ----------
const K18 = cues(sc('handoff'), {notice: 'Notice that', but: 'But many', last: 'Last time', polar: 'A polar bond', dipole: 'bond dipole', yet: 'Yet water', shape: 'is their shape', next: 'Next time', cancel: 'dipoles cancel'});
/** Final-frame geometry, exported for chem-y11-m1-v23's opening. */
export const HF = {
	cube: {cx: 360, cy: 520, sp: 135, s: 0.95},
	water: {O: [980, 510] as [number, number], H1: [872, 596] as [number, number], H2: [1088, 596] as [number, number], rO: 54, rH: 36},
	co2: {C: [1540, 540] as [number, number], O1: [1356, 540] as [number, number], O2: [1724, 540] as [number, number], rC: 46, rO: 54},
	q: {water: [980, 790] as [number, number], co2: [1540, 790] as [number, number]},
	chip: {x: 96, y: 190, size: 40},
};
const shorten = (a: [number, number], b: [number, number], k: number): [[number, number], [number, number]] => {
	const dx = b[0] - a[0], dy = b[1] - a[1];
	return [[a[0] + dx * k, a[1] + dy * k], [b[0] - dx * k, b[1] - dy * k]];
};
const offset = (a: [number, number], b: [number, number], d: number): [[number, number], [number, number]] => {
	const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
	return [[a[0] + nx * d, a[1] + ny * d], [b[0] + nx * d, b[1] + ny * d]];
};
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const {water: W, co2: C2} = HF;
	const mol = prog(f, K18.but, 14);
	const dl = prog(f, K18.polar, 12);
	const arr = prog(f, K18.dipole, 12);
	const glow = prog(f, K18.shape, 14);
	const cw = richW([{t: NEXT22}], HF.chip.size, false, 700) + 64;
	// dipole arrows: from the δ+ atom toward the δ− atom, beside each bond
	const wA = [offset(...shorten(W.H1, W.O, 0.2), -44), offset(...shorten(W.H2, W.O, 0.2), 44)];
	const cA = [shorten([C2.C[0], 624], [C2.O1[0], 624], 0.12), shorten([C2.C[0], 624], [C2.O2[0], 624], 0.12)];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			{/* salt: ions, no molecules */}
			<Cube g={HF.cube} v={{th: 0.6, ph: 0.36}} />
			<g opacity={1 - prog(f, K18.but - 12, 12)}><Sx x={730} y={440} text="Sodium chloride" size={64} color={INK} weight={800} at={-1000} /><Sx x={730} y={545} text="The ions form a repeating lattice." size={48} color={INK} weight={700} at={-1000} /><Sx x={730} y={650} text="NaCl gives the ratio of ions." size={48} color={INK} weight={700} at={-1000} /></g>
			<Sx x={HF.cube.cx} y={850} text="ions: no molecules" size={44} color={INK} anchor="middle" weight={800} at={K18.notice + 10} />
			{/* water, bent */}
			<g opacity={mol}>
				<line x1={W.O[0]} y1={W.O[1]} x2={W.H1[0]} y2={W.H1[1]} stroke={INK} strokeWidth={7} />
				<line x1={W.O[0]} y1={W.O[1]} x2={W.H2[0]} y2={W.H2[1]} stroke={INK} strokeWidth={7} />
				<BallAtom x={W.H1[0]} y={W.H1[1]} r={W.rH} sym="H" glow={glow} />
				<BallAtom x={W.H2[0]} y={W.H2[1]} r={W.rH} sym="H" glow={glow} />
				<BallAtom x={W.O[0]} y={W.O[1]} r={W.rO} sym="O" glow={glow} />
				<Sx x={W.O[0]} y={W.O[1] + 150} text="water" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			{/* carbon dioxide, straight */}
			<g opacity={prog(f, K18.but + 10, 14)}>
				{[-9, 9].map(d => <line key={d} x1={C2.O1[0]} y1={C2.O1[1] + d} x2={C2.O2[0]} y2={C2.O2[1] + d} stroke={INK} strokeWidth={6} />)}
				<BallAtom x={C2.O1[0]} y={C2.O1[1]} r={C2.rO} sym="O" glow={glow} />
				<BallAtom x={C2.C[0]} y={C2.C[1]} r={C2.rC} sym="C" glow={glow} />
				<BallAtom x={C2.O2[0]} y={C2.O2[1]} r={C2.rO} sym="O" glow={glow} />
				<Sx x={C2.C[0]} y={C2.C[1] + 150} text="carbon dioxide" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			{/* δ labels */}
			<g opacity={dl}>
				<Sx x={W.O[0]} y={W.O[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={W.H1[0] - 10} y={W.H1[1] + 82} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={W.H2[0] + 10} y={W.H2[1] + 82} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.O1[0]} y={C2.O1[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.C[0]} y={C2.C[1] - 66} text="δ+" size={44} color={CAT_S} anchor="middle" weight={800} at={-1000} />
				<Sx x={C2.O2[0]} y={C2.O2[1] - 72} text="δ−" size={44} color={AN_S} anchor="middle" weight={800} at={-1000} />
			</g>
			{wA.map(([a, b], i) => <DipoleArrow key={'w' + i} a={a} b={b} o={arr} />)}
			{cA.map(([a, b], i) => <DipoleArrow key={'c' + i} a={a} b={b} o={arr} />)}
			<Sx x={1260} y={890} text="bond dipole: a polar bond with δ+ and δ− ends" size={30} color={INK} anchor="middle" weight={800} at={K18.dipole + 10} />
			{/* "?" and "net?" */}
			<Fade at={K18.yet}>
				{[HF.q.water, HF.q.co2].map(([x, y], i) => (
					<g key={i}>
						<Sx x={x - 20} y={y} text="?" size={72} color={INK} anchor="middle" weight={800} at={-1000} />
						<Sx x={x + 20} y={y - 6} text="net?" size={36} color={INK} weight={800} at={-1000} />
					</g>
				))}
			</Fade>
			<Fade at={K18.cancel}>
				<rect x={HF.chip.x} y={HF.chip.y} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={4} />
				<Sx x={HF.chip.x + 32} y={HF.chip.y + 56} text={NEXT22} size={HF.chip.size} color={NAVY_C} weight={700} at={-1000} />
			</Fade>
			{void K18.but}{void K18.next}
		</svg>
	);
};

// ---------- 19. key notes ----------
const NOTE_SIZE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Ionic lattice: a giant 3D network of ions; no molecules.'}],
	[{t: 'Strong attractions in all directions: high melting point.'}],
	[{t: 'Bigger charges, higher melting point ('}, {t: `MgO ${MP.MgO} °C`, c: '#a8421c'}, {t: ', '}, {t: `NaCl ${MP.NaCl} °C`, c: '#a8421c'}, {t: ').'}],
	[{t: 'Brittle: a shifted layer puts '}, {t: 'like charges', c: CAT_S}, {t: ' together; they repel.'}],
	[{t: 'Conducts only when molten or aqueous: the ions can move.'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color={AMB_T} />
				{NOTES.map((l, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={300 + i * 70 - 12} r={8} fill={INK} />
						<Rich x={140} y={300 + i * 70} segs={l} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<MemoryCard x={96} y={690} w={1000} at={6} />
				<Fade at={6}>
					<PB p={CLEAVED} cx={1560} top={270} h={200} />
					<Sx x={1560} y={506} text="breaks, not bends" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
					<Cube g={{cx: 1560, cy: 765, sp: 112, s: 0.92}} v={{th: 0.6 + f * 0.001, ph: 0.36}} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</svg>
	);
};

// Y11 Chem M2 V05 scenes 1 to 5: the hook on ws-v05's final frame (the white-powder crucible, the two-segment mass
// bar and "CuSO4 · ? H2O"), masses are not counts (particle counters under each mass segment, n = m ÷ MM, the two
// amounts), the count slider (live readouts from the water added; the waters gather round the copper sulfate tile and
// settle at 4.99), empirical against molecular formula (glucose tiles split into six CH2O stacks; the NaCl lattice)
// and the four-step method from percentages (the 100 g balance; % chips become grams).
// chem-y11-ws-v05 is not built yet, so the opening frame is drawn here from its design's "Final frame" line.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Wisps} from '../chem-y11-m2-v01/parts';
import {CRUCIBLE, CS_N, K, perCu, pw, waterN} from './common';
import {
	AMB_S, AMB_T, BalanceRead, Bracket, BoxCard, CuTile, CU_T, Chip, ELC, ETile, Fade, Framed, GOLD, GOLD_F, GREY_F, HydrateUnit, INK, MassBar, NAVY_T, PAPER, PenArrow,
	PenRing, Plate, RED_T, Rich, STEPS, SVG, Sx, TEAL_S, TEAL_T, ThinStrip, WAT_S, WAT_T, WaterIcon, WaterSlider, Write, Ball, clamp01, kf, lerp, lerpG, prog, segX, smooth, tw,
} from './parts';
import type {BarG, Seg} from './parts';

// ---------- the opening board (ws-v05's final frame) ----------
const AMB_Q = '#d18f1f';
export const G1: BarG = {x: 560, y: 520, h: 120, k: 504};
export const CRU1 = {x: 110, y: 300, h: 520};
const FORM_SEGS = (q: string, qc = AMB_Q): Seg[] => [{t: 'CuSO_4 · '}, {t: q, c: qc}, {t: 'H_2O'}];
/** "CuSO4 · ? H2O" centred at cx (baseline y); returns the x of the "?" centre too. */
export const formQX = (cx: number, size: number, q = '?') => {
	const segs = FORM_SEGS(q);
	const W = segs.reduce((a, s) => a + tw(s.t, size), 0);
	const x0 = cx - W / 2;
	return x0 + tw('CuSO_4 · ', size) + tw(q, size) / 2;
};
export const Formula: React.FC<{cx: number; y: number; size: number; q?: string; qc?: string; o?: number}> = ({cx, y, size, q = '?', qc, o = 1}) => <Rich x={cx} y={y} segs={FORM_SEGS(q, qc)} size={size} anchor="middle" weight={800} opacity={o} />;
const NEXT_WS = 'Next: How do mass percentages reveal an empirical formula?';
/** ws-v05's final frame: crucible, steam wisp, mass bar, formula and the "Next" chip. */
export const OpeningBoard: React.FC<{chipOut?: number}> = ({chipOut}) => (
	<>
		<Plate p={CRUCIBLE} x={CRU1.x} y={CRU1.y} h={CRU1.h} />
		<Wisps a={[CRU1.x + 170, CRU1.y + 20]} b={[CRU1.x + 230, CRU1.y - 110]} at={-1000} n={3} spread={30} color="#9fb2c2" />
		<MassBar g={G1} />
		<Formula cx={1190} y={410} size={84} />
		<Fade at={-1000} out={chipOut}>
			<Chip x={960} y={850} segs={[{t: NEXT_WS}]} at={-1000} color={NAVY_T} size={38} anchor="middle" />
		</Fade>
	</>
);

// ---------- 1. hook ----------
const K1 = K('hook', {six: 'one point six', nine: 'zero point nine', pct: 'percentage composition video', other: 'the other way', five: 'five waters', less: 'less water', give: 'give us five'});
export const SceneHook: React.FC = () => {
	const s = segX(G1);
	const qx = formQX(1190, 84);
	return (
		<SVG>
			<OpeningBoard chipOut={8} />
			<PenRing cx={(s.cu[0] + s.cu[1]) / 2} cy={G1.y + G1.h / 2} rx={(s.cu[1] - s.cu[0]) / 2 + 26} ry={G1.h / 2 + 26} at={K1.six} out={K1.nine} color={INK} seed={3} />
			<PenRing cx={(s.w[0] + s.w[1]) / 2} cy={G1.y + G1.h / 2} rx={(s.w[1] - s.w[0]) / 2 + 22} ry={G1.h / 2 + 26} at={K1.nine} out={K1.pct} color={WAT_S} seed={5} />
			<Chip x={560} y={730} segs={[{t: 'earlier: formula → % (36.1%)'}]} at={K1.pct} out={K1.other} color={INK} size={40} />
			<Chip x={560} y={730} segs={[{t: 'today: masses → formula'}]} at={K1.other} color={TEAL_T} size={40} fill="#eef7f6" />
			<PenRing cx={qx} cy={410 - 28} rx={46} ry={58} at={K1.five} color={AMB_S} seed={7} />
			<Rich x={1270} y={790} segs={[{t: '0.90 g', c: WAT_T}, {t: ' < '}, {t: '1.60 g'}]} size={56} at={K1.less} />
			<Write x={1310} y={290} text="five? from less water?" at={K1.give} size={50} color={AMB_T} />
			<PenArrow a={[1700, 310]} b={[1640, 505]} at={K1.give + 10} color={AMB_S} bend={-0.15} />
			<Heading1 at={K1.give} />
		</SVG>
	);
};
const Heading1: React.FC<{at: number}> = ({at}) => <Write x={96} y={150} text="From masses to a formula" at={at} size={60} color={INK} cps={40} />;

// ---------- 2. masses aren't counts ----------
const K2 = K('masses-not-counts', {catch: 'The catch', unit: 'copper sulfate unit', nine: 'nine times heavier', smaller: 'smaller mass of water', compare: 'To compare counts', that: 'does exactly that', molar: "Copper sulfate's molar", m1: ['moles', 2], water: "Water's is", m2: ['moles', 3]});
const G2: BarG = {x: 470, y: 210, h: 96, k: 540};
const CRU2 = {x: 96, y: 360, h: 380};
const TILE_X = [560, 700, 840], TILE_Y = 430;
const WGRID = (i: number): [number, number] => [1380 + (i % 5) * 64, 380 + Math.floor(i / 5) * 62];
export const SceneMasses: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth(prog(f, 0, 26));
	const g = lerpG(G1, G2, t);
	const cru = {x: lerp(CRU1.x, CRU2.x, t), y: lerp(CRU1.y, CRU2.y, t), h: lerp(CRU1.h, CRU2.h, t)};
	const nTiles = 1 + 2 * smooth(prog(f, K2.m1 - 6, 24));
	const nW = 1 + 14 * smooth(prog(f, K2.m2 - 6, 40));
	return (
		<SVG>
			<Heading1 at={-1000} />
			<Plate p={CRUCIBLE} x={cru.x} y={cru.y} h={cru.h} />
			<MassBar g={g} labels={false} valSize={lerp(56, 48, t)} />
			<Formula cx={lerp(1190, 1500, t)} y={lerp(410, 150, t)} size={lerp(84, 60, t)} />
			{/* particle counters under each segment */}
			{TILE_X.map((x, i) => <CuTile key={i} cx={x} cy={TILE_Y} s={120} o={clamp01(nTiles - i)} />)}
			{Array.from({length: 15}, (_, i) => <WaterIcon key={i} cx={WGRID(i)[0]} cy={WGRID(i)[1]} r={26} o={clamp01(nW - i)} />)}
			<Rich x={500} y={565} segs={[{t: 'CuSO_4: 159.6 g mol^{−1}', c: CU_T}]} size={36} weight={800} at={K2.unit - 10} />
			<Rich x={1350} y={565} segs={[{t: 'H_2O: 18.0 g mol^{−1}', c: WAT_T}]} size={36} weight={800} at={K2.unit + 20} />
			<PenRing cx={560} cy={TILE_Y} rx={92} ry={90} at={K2.nine} out={K2.m1 - 10} color={INK} seed={4} />
			<Write x={960} y={450} text="≈ 9 × heavier" at={K2.nine + 6} size={50} color={INK} />
			<Write x={960} y={510} text="each unit" at={K2.nine + 16} size={40} color={INK} />
			{/* equation strip and rows */}
			<Rich x={470} y={680} segs={[{t: 'n', c: TEAL_T}, {t: ' = m ÷ MM'}]} size={52} at={K2.that} />
			<Sx x={800} y={676} text="(from the molar mass video)" size={30} color={INK} weight={700} at={K2.that + 8} />
			<Rich x={470} y={780} segs={[{t: 'n(CuSO_4) = 1.60 ÷ 159.6 = '}, {t: '0.010025 mol', c: TEAL_T}]} size={48} at={K2.molar + 20} />
			<Sx x={470} y={830} text="≈ 0.0100 mol: keep the unrounded value" size={32} color={INK} weight={700} at={K2.m1 + 10} />
			<Rich x={470} y={920} segs={[{t: 'n(H_2O) = 0.90 ÷ 18.0 = '}, {t: '0.0500 mol', c: TEAL_T}]} size={48} at={K2.water + 10} />
			<Write x={1480} y={920} text="now we can compare" at={K2.m2 + 14} size={48} color={TEAL_T} />
			{void K2.catch}{void K2.smaller}{void K2.compare}
		</SVG>
	);
};

// ---------- 3. the ratio appears (the count slider) ----------
const K3 = K('ratio', {now: 'Now compare', moles: 'Moles count particles', ratio: 'ratio of particles', divide: 'Divide both', cu: 'Copper sulfate gives', nine: 'four point nine nine', five: 'which is five', fiveW: 'Five waters', masses: 'The masses really', into: 'into moles'});
const U3 = {cx: 830, cy: 470, s: 150};
const RB = {x: 1140, w: 684};
const ValBox: React.FC<{y: number; title: Seg[]; value: string; color: string; stroke: string; fill?: string}> = ({y, title, value, color, stroke, fill = PAPER}) => (
	<g>
		<rect x={RB.x} y={y} width={RB.w} height={128} rx={16} fill={fill} stroke={stroke} strokeWidth={4} />
		<Rich x={RB.x + 24} y={y + 44} segs={title} size={34} weight={800} />
		<Sx x={RB.x + RB.w - 28} y={y + 108} text={value} size={58} color={color} anchor="end" weight={800} at={-1000} />
	</g>
);
export const SceneRatio: React.FC = () => {
	const f = useCurrentFrame();
	const g = kf(f, [[K3.divide, 0], [K3.nine - 4, 0.9]]);
	const per = perCu(g);
	const regroup = smooth(prog(f, K3.into - 6, 30));
	const flip = prog(f, K3.five, 12);
	return (
		<SVG>
			<Write x={96} y={150} text="Count the particles" at={0} size={60} color={INK} cps={40} />
			<Plate p={CRUCIBLE} x={96} y={210} h={330} />
			<Sx x={96 + pw(CRUCIBLE, 330) / 2} y={590} text="1.60 g CuSO₄ + 0.90 g water" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			<Formula cx={300} y={700} size={60} o={1 - flip} />
			<Formula cx={300} y={700} size={60} q="5" o={flip * (1 - prog(f, K3.fiveW, 10))} />
			<Framed x={300} y={710} segs={[{t: 'CuSO_4 · 5H_2O'}]} at={K3.fiveW} size={56} anchor="middle" />
			{/* the unit and its waters; on "into moles" it regroups as two units of five */}
			<g opacity={1 - regroup}>
				<HydrateUnit cx={U3.cx} cy={U3.cy} s={U3.s} n={5} w={per + 0.02} R={165} />
			</g>
			{[700, 960].map((x, i) => <HydrateUnit key={i} cx={x} cy={U3.cy} s={92} n={5} w={5} R={104} o={regroup} />)}
			<Write x={830} y={690} text="5 waters for every CuSO₄" at={K3.into + 20} size={44} color={WAT_T} anchor="middle" />
			<Rich x={560} y={760} segs={[{t: 'water added: '}, {t: `${g.toFixed(2)} g`, c: AMB_T}]} size={48} weight={800} />
			<WaterSlider x0={600} x1={1060} y={820} g={g} />
			{/* live readouts */}
			<ValBox y={190} title={[{t: 'n(CuSO_4)', c: GOLD}, {t: '  fixed', c: INK}]} value={`${CS_N.cu.toFixed(6)} mol`} color={GOLD} stroke={GOLD} fill={GOLD_F} />
			<ValBox y={338} title={[{t: 'n(H_2O)', c: TEAL_T}, {t: ' = mass ÷ 18.0', c: INK}]} value={`${waterN(g).toFixed(4)} mol`} color={TEAL_T} stroke={TEAL_S} />
			<ValBox y={486} title={[{t: 'waters per CuSO_4', c: AMB_T}]} value={per.toFixed(2)} color={AMB_T} stroke={AMB_S} />
			<Write x={RB.x} y={668} text="mol ratio = particle ratio" at={K3.ratio} size={46} color={TEAL_T} />
			<Rich x={RB.x} y={750} segs={[{t: '0.010025 ÷ 0.010025 = '}, {t: '1', c: AMB_T}]} size={44} at={K3.cu} />
			<Rich x={RB.x} y={820} segs={[{t: '0.0500 ÷ 0.010025 = '}, {t: '4.99', c: AMB_T}]} size={44} at={K3.nine} />
			<Sx x={RB.x} y={880} text="≈ 5 within our measurement" size={34} color={INK} weight={700} at={K3.five} />
			<Write x={RB.x + 470} y={880} text="4.99 ≈ 5" at={K3.five + 8} size={50} color={AMB_T} />
			{void K3.now}{void K3.moles}{void K3.masses}
		</SVG>
	);
};

// ---------- 4. empirical and molecular formula ----------
const K4 = K('empirical-molecular', {called: 'called an empirical', glucose: 'Compare glucose', each: 'Each molecule', mol: "That's its molecular", divide: 'Divide by six', o: 'C H two O', salts: 'Salts like', write: 'formula we write', exp: 'And experiments'});
const TS = 66;
type TPos = {el: string; a: [number, number]; b: [number, number]; stack: number};
const GLU: TPos[] = [
	...Array.from({length: 6}, (_, i): TPos => ({el: 'C', a: [140 + i * 74, 420], b: [140 + i * 136, 400], stack: i})),
	...Array.from({length: 12}, (_, i): TPos => ({el: 'H', a: [140 + i * 74, 500], b: [140 + Math.floor(i / 2) * 136, 472 + (i % 2) * 72], stack: Math.floor(i / 2)})),
	...Array.from({length: 6}, (_, i): TPos => ({el: 'O', a: [140 + i * 74, 580], b: [140 + i * 136, 616], stack: i})),
];
const LIFT: [number, number] = [1040, -20];
/** Glucose tiles: rows (molecular), then six CH2O stacks; the last stack lifts out. */
export const GlucoseTiles: React.FC<{show: number; group: number; lift: number; dx?: number; dy?: number; k?: number}> = ({show, group, lift, dx = 0, dy = 0, k = 1}) => (
	<g transform={`translate(${dx},${dy}) scale(${k})`}>
		{GLU.map((t, i) => {
			const o = clamp01(show * GLU.length - i * 0.6);
			const L = t.stack === 5 ? lift : 0;
			const x = lerp(t.a[0], t.b[0], group) + L * (LIFT[0] - (140 + 5 * 136)), y = lerp(t.a[1], t.b[1], group) + L * LIFT[1];
			return <ETile key={i} el={t.el} x={x} y={y} s={TS} o={o} />;
		})}
	</g>
);
/** A small NaCl lattice fragment (4 x 4, alternating). */
export const NaClLattice: React.FC<{x: number; y: number; r: number; n?: number}> = ({x, y, r, n = 4}) => (
	<g>
		{Array.from({length: n * n}, (_, i) => {
			const c = i % n, rr = Math.floor(i / n);
			const na = (c + rr) % 2 === 0;
			return <Ball key={i} el={na ? 'Na' : 'Cl'} x={x + c * r * 2.1} y={y + rr * r * 2.1} r={na ? r * 0.72 : r} />;
		})}
	</g>
);
export const SceneEmpMol: React.FC = () => {
	const f = useCurrentFrame();
	const show = prog(f, K4.glucose, 50);
	const group = smooth(prog(f, K4.divide, 40));
	const lift = smooth(prog(f, K4.o - 10, 24));
	const salts = prog(f, K4.salts, 14);
	const mv = smooth(prog(f, K4.glucose - 30, 30));
	return (
		<SVG>
			<Write x={96} y={150} text="Empirical and molecular formulae" at={0} size={60} color={INK} cps={40} />
			<Chip x={96} y={186} segs={[{t: 'empirical formula: ', c: AMB_T}, {t: 'simplest whole-number ratio of atoms'}]} at={K4.called} size={36} color={INK} />
			<Chip x={96} y={258} segs={[{t: 'molecular formula: ', c: TEAL_T}, {t: 'actual number of each atom in one molecule'}]} at={K4.mol} size={36} color={INK} />
			{/* what we just found: the hydrate's 1 : 5 (right column until "Salts") */}
			<g opacity={1 - salts} transform={`translate(${lerp(-690, 0, mv)},${lerp(30, 0, mv)})`}>
				<g transform={`translate(1590,500) scale(${lerp(1.45, 1, mv)}) translate(-1590,-500)`}>
					<HydrateUnit cx={1590} cy={500} s={140} n={5} w={5} R={150} />
				</g>
				<Rich x={1590} y={lerp(860, 740, mv)} segs={[{t: 'CuSO_4 · 5H_2O'}]} size={lerp(64, 52, mv)} anchor="middle" />
				<Sx x={1590} y={lerp(920, 790, mv)} text="1 : 5, simplest whole numbers" size={lerp(40, 32, mv)} color={INK} anchor="middle" weight={700} at={-1000} />
			</g>
			<Fade at={-1000} out={K4.glucose - 40} d={16}>
				<Sx x={1200} y={430} text="what we just found:" size={44} color={INK} weight={800} at={-1000} />
				<Sx x={1200} y={500} text="a ratio of particles" size={52} color={AMB_T} weight={800} at={-1000} />
				<Sx x={1200} y={570} text="in simplest whole numbers" size={52} color={AMB_T} weight={800} at={-1000} />
			</Fade>
			{/* glucose */}
			<Rich x={140} y={386} segs={[{t: 'glucose  ', c: INK, w: 700}, {t: 'C_6H_12O_6', c: TEAL_T}]} size={52} at={K4.glucose} out={K4.divide} />
			<GlucoseTiles show={show} group={group} lift={lift} />
			<Bracket a={[130, 704]} b={[896, 704]} at={K4.divide + 30} color={AMB_S} />
			<Write x={500} y={784} text="÷ 6" at={K4.divide + 36} size={56} color={AMB_T} anchor="middle" />
			<Rich x={480} y={386} segs={[{t: 'six identical stacks', c: INK}]} size={40} at={K4.divide + 30} />
			<Rich x={1140} y={470} segs={[{t: 'CH_2O', c: AMB_T}]} size={64} at={K4.o} />
			<Sx x={1140} y={520} text="(empirical)" size={36} color={AMB_T} weight={800} at={K4.o + 6} />
			{/* salts: no molecules */}
			<Fade at={K4.salts}>
				<NaClLattice x={1470} y={360} r={30} />
				<Rich x={1580} y={640} segs={[{t: 'NaCl'}]} size={56} anchor="middle" />
				<Sx x={1580} y={690} text="no molecules:" size={34} color={INK} anchor="middle" weight={800} at={K4.write} />
				<Sx x={1580} y={732} text="empirical formula is the formula" size={30} color={INK} anchor="middle" weight={800} at={K4.write} />
			</Fade>
			{/* the order things are found in */}
			<Fade at={K4.exp}>
				<rect x={96} y={838} width={1728} height={80} rx={18} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
				<Rich x={124} y={892} segs={[{t: 'experiment → '}, {t: 'empirical formula', c: AMB_T}, {t: ' → (molar mass) → '}, {t: 'molecular formula', c: TEAL_T}]} size={40} weight={800} />
				<Sx x={1800} y={892} text="later in this video" size={30} color={INK} anchor="end" hand at={-1000} />
			</Fade>
			{void K4.each}{void ELC}
		</SVG>
	);
};

// ---------- 5. the method from percentages ----------
const K5 = K('method', {often: 'Often a question', imagine: 'imagine exactly', grams: ['grams', 2], any: 'Any sample', easy: 'arithmetic easy', three: 'three more steps', convert: 'Convert each', divide: 'Divide every', multiply: 'multiply them all', number: 'small number', skip: 'skip the first'});
const CARD = {y: 200, w: 410, h: 190, gap: 29};
const STEP_LINES: string[][] = [['1. assume 100 g', '% → g'], ['2. g → mol', 'n = m ÷ MM'], ['3. ÷ smallest', 'every amount'], ['4. × 2, 3 or 4', 'until whole']];
const PCT: [string, string, string][] = [['C', '40.00%', '40.00 g'], ['H', '6.72%', '6.72 g'], ['O', '53.28%', '53.28 g']];
export const SceneMethod: React.FC = () => {
	const f = useCurrentFrame();
	const D = 1085;
	const shrink = smooth(prog(f, D - 26, 22));
	const ats = [K5.imagine, K5.convert, K5.divide, K5.multiply];
	const toG = smooth(prog(f, K5.grams, 24));
	const dim = prog(f, K5.skip, 14);
	return (
		<SVG>
			<Write x={96} y={150} text="The method from percentages" at={0} size={60} color={INK} cps={40} out={D - 26} />
			<g opacity={1 - shrink}>
				{STEP_LINES.map((ls, i) => {
					const x = 96 + i * (CARD.w + CARD.gap);
					const o = prog(f, ats[i], 12);
					const sk = i === 0 ? 1 - 0.08 * dim : 1;
					return (
						<g key={i} transform={`translate(${x + CARD.w / 2},${CARD.y + CARD.h / 2}) scale(${sk}) translate(${-(x + CARD.w / 2)},${-(CARD.y + CARD.h / 2)})`}>
							<rect x={x} y={CARD.y} width={CARD.w} height={CARD.h} rx={22} fill={o < 0.5 ? PAPER : i === 0 && dim > 0.5 ? '#f3efe6' : '#eef7f6'} stroke={o < 0.5 ? INK : TEAL_S} strokeWidth={o < 0.5 ? 3 : 5} strokeDasharray={i === 0 && dim > 0.5 ? '14 9' : undefined} />
							<Sx x={x + CARD.w / 2} y={CARD.y + 128} text={`step ${i + 1}`} size={64} color={INK} anchor="middle" weight={800} at={-1000} opacity={1 - o} />
							<g opacity={o}>
								<Sx x={x + 28} y={CARD.y + 78} text={ls[0]} size={44} color={TEAL_T} weight={800} at={-1000} />
								<Sx x={x + 28} y={CARD.y + 146} text={ls[1]} size={40} color={INK} weight={800} at={-1000} />
							</g>
						</g>
					);
				})}
			</g>
			<ThinStrip o={shrink} />
			{/* the percentages given, then the same numbers in grams */}
			<BoxCard x={96} y={440} w={600} h={460} stroke={NAVY_T} fill="#eef2fa">
				<Sx x={124} y={494} text="a question gives percentages" size={34} color={NAVY_T} weight={800} at={-1000} />
				{PCT.map(([el, p, g], i) => (
					<g key={el}>
						<ETile el={el} x={130} y={530 + i * 120} s={90} />
						<Sx x={250} y={598 + i * 120} text={p} size={64} color={NAVY_T} weight={800} at={-1000} opacity={1 - toG} />
						<g transform={`translate(${(1 - toG) * -40},0)`}><Sx x={250} y={598 + i * 120} text={g} size={64} color={NAVY_T} weight={800} at={-1000} opacity={toG} /></g>
					</g>
				))}
			</BoxCard>
			<BalanceRead x={730} y={450} h={420} reading={f >= K5.imagine + 20 ? '100.00 g' : '0.00 g'} size={52} />
			<PenArrow a={[560, 860]} b={[800, 620]} at={K5.grams + 6} color={NAVY_T} bend={-0.2} />
			<Write x={1360} y={540} text="any sample: same ratio" at={K5.any} size={46} color={INK} />
			<Write x={1360} y={630} text="100 g makes it easy" at={K5.easy} size={48} color={NAVY_T} />
			<Write x={1360} y={760} text="masses given?" at={K5.skip} size={46} color={AMB_T} />
			<Write x={1360} y={820} text="start at step 2" at={K5.skip + 14} size={46} color={AMB_T} />
			<PenArrow a={[1350, 750]} b={[440, 400]} at={K5.skip + 20} color={AMB_S} bend={0.15} />
			{void K5.often}{void K5.three}{void K5.number}{void STEPS}{void GREY_F}{void RED_T}{void ELC}{void GOLD}
		</SVG>
	);
};

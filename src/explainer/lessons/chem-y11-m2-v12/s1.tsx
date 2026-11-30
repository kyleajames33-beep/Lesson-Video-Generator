// Y11 Chem M2 V12 scenes 1 to 4: the hook (opens on chem-y11-m2-v11's real final frame, imported read-only: the
// empty flask, the 0.100 label, the top-pan balance "?.??? g", the "exactly?" chip; the label becomes 0.1000 and moves
// onto the flask, the balance becomes the analytical balance, the gauge c = n / V writes with two open padlocks);
// not just any solid (NaOH pellets on the balance, the creeping readout with water and CO2 drifting in, the first two
// criteria cards); two more tests (share bars, cards 3 and 4, anhydrous sodium carbonate, the oven then the
// desiccator); how much to weigh (task strip, givens, three rows, the framed 2.650 g target).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {G11, LABEL11, V11_NEXT, VF11} from '../chem-y11-m2-v11/final';
import {HEAD11} from '../chem-y11-m2-v11/s1';
import {ABAL, AR, BAL, DES_N, DESIC, K, NAOH, OVEN, SHARE, STD, VFLASK, VF_N, WGBAL} from './common';
import {
	AMB_T, BalanceLCD, Balance, CONC_C, Chip, Crit, Fade, Flask, Framed, GAUGE_W, Gauge, GaugeTR, Gloss, HEAD12, INK, LOW_C, LabelCard, LadderCard, Lens, MASS_C, MOL_C, NAVY_T,
	PAPER, PB, Pellets, PenArrow, PenRing, RED_T, RedX, Readout, Rich, ROSE_S, ShareBar, Sx, SVG, TaskW, Tag, TickMark, VIO_S, VOL_C, Write, balMap, lerp, prog, richW,
	smooth, vfm,
} from './parts';
import type {Seg} from './parts';

/** The hook's end layout, reused by scene 2's first frames. */
export const G1 = {gx: 1400, gy: 420};
export const LAB1 = {x: 150, y: 650, w: 560, size: 44};
export const LAB1_LINES: Seg[][] = [[{t: 'Na_2CO_3(aq)'}], [{t: '0.1000 mol L^{−1}', c: CONC_C}]];
export const AB1 = balMap(ABAL, 1180, 900, 520);

// ---------- 1. hook: a label you can trust ----------
const K1 = K('hook-label', {label: "Here's a bottle label", four: 'Four significant figures', acc: 'that accurately', std: 'standard solution', known: 'known accurately', c: 'because c equals', moles: 'the moles of solute', vol: 'the volume of the'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, K1.label, 26));
	const wF = (VF11.h / VFLASK.box[3]) * VFLASK.box[2];
	const gr = smooth(prog(f, 4, 30));
	const m11 = vfm(VF11.cx, lerp(VF11.bottom, 920, gr), lerp(VF11.h, 700, gr));
	const markY = m11.Y(VF_N.mark);
	const nw = richW([{t: V11_NEXT}], 38) + 64;
	const bx = prog(f, K1.acc, 22);
	const lx = LAB1.x + 24, ly = LAB1.y + LAB1.size * 1.25 + LAB1.size * 1.35;
	const dW = (s: string) => richW([{t: s}], LAB1.size);
	const askW = richW([{t: 'accurately known (tiny uncertainty)'}], 44, true, 700) + 50;
	const rew = prog(f, K1.known, 16);
	void wF;
	return (
		<SVG>
			{/* chem-y11-m2-v11's final frame, piece by piece */}
			<g opacity={1 - prog(f, K1.std, 14)}><Sx x={96} y={150} text={HEAD11} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD12} at={K1.std + 14} size={60} color={INK} cps={40} />
			<g opacity={1 - prog(f, 0, 18)}><LadderCard at={-1000} /></g>
			<Flask m={m11} />
			<PenArrow a={[m11.X(VF_N.neckR) + 120, markY - 50]} b={[m11.X(VF_N.neckR) + 12, markY]} at={-1000} color={NAVY_T} bend={0.2} />
			<Sx x={m11.X(VF_N.neckR) + 128} y={markY - 46} text="250.0 mL" size={44} color={NAVY_T} weight={800} at={-1000} />
			<g opacity={1 - u}><LabelCard x={lerp(120, LAB1.x, u)} y={lerp(VF11.bottom - 4, LAB1.y, u)} w={lerp(500, LAB1.w, u)} lines={LABEL11} size={lerp(32, 40, u)} /></g>
			<g opacity={u}><LabelCard x={LAB1.x} y={LAB1.y} w={LAB1.w} lines={LAB1_LINES} size={LAB1.size} /></g>
			{/* the four significant figures, one after another */}
			{[0, 1, 2, 3].map(i => {
				const x0 = lx + dW('0.' + '1000'.slice(0, i)), w = dW('1000'[i]);
				const p = prog(f, K1.four + 8 + i * 7, 8);
				return p > 0.01 ? <line key={i} x1={x0 + 2} x2={x0 + 2 + (w - 4) * p} y1={ly + 12} y2={ly + 12} stroke={VIO_S} strokeWidth={6} strokeLinecap="round" /> : null;
			})}
			<PenRing cx={lx + dW('0.') + dW('1000') / 2} cy={ly - 15} rx={dW('1000') / 2 + 26} ry={38} at={K1.acc} color={VIO_S} />
			<Tag x={LAB1.x + LAB1.w + 14} y={680} t="4 figures!" at={K1.four + 36} color={CONC_C} size={44} />
			{/* the top-pan balance becomes the analytical balance */}
			<g opacity={1 - bx}>
				<Balance g={G11} text="" />
				<Sx x={G11.disp[0]} y={G11.disp[1] + 34 * G11.k * 1.05} text="?.??? g" size={Math.round(98 * G11.k)} color="#ffc24a" anchor="middle" weight={800} at={-1000} />
			</g>
			<g opacity={bx}><BalanceLCD p={ABAL} m={AB1} text="?.??? g" /></g>
			<Tag x={AB1.x + AB1.k * 1021 + 16} y={AB1.y + AB1.h * 0.92} t="reads 0.001 g" at={K1.acc + 20} color={MASS_C} size={38} />
			<g opacity={1 - rew}><Chip x={1000 + G11.w / 2} y={330} segs={[{t: 'exactly?'}]} at={-1000} size={48} color={AMB_T} fill="#fbefd9" anchor="middle" /></g>
			<g opacity={rew}>
				<rect x={1270 - askW / 2} y={300} width={askW} height={76} rx={38} fill="#fbefd9" stroke={AMB_T} strokeWidth={4} />
				<Sx x={1270} y={352} text="accurately known (tiny uncertainty)" size={44} color={AMB_T} hand weight={700} anchor="middle" at={-1000} />
			</g>
			<Gloss x={540} y={190} term="standard solution" lines={['a solution whose concentration is accurately known']} at={K1.std + 6} color={CONC_C} size={34} />
			<g opacity={1 - prog(f, 0, 18)}>
				<rect x={700} y={884} width={nw} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={732} y={928} text={V11_NEXT} size={38} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<Gauge x={G1.gx} y={G1.gy} at={K1.c} />
			<PenRing cx={G1.gx + 120} cy={G1.gy + 140} rx={112} ry={36} at={K1.moles} color={MOL_C} />
			<PenRing cx={G1.gx + 328} cy={G1.gy + 140} rx={112} ry={36} at={K1.vol} color={VOL_C} />
			<Tag x={G1.gx + 10} y={G1.gy + 250} t="both must be known" at={K1.moles + 10} color={INK} size={40} />
			{void BAL}
		</SVG>
	);
};

// ---------- 2. not just any solid ----------
const K2 = K('not-any-solid', {start: 'So we start', notany: 'not just any', naoh: 'Sodium hydroxide pellets', soak: 'soak up water', up: 'creeping up', part: 'part of that mass', isnt: "isn't sodium hydroxide", pure: 'very pure', stable: 'stable in air', tells: 'its mass tells', primary: 'primary standard'});
export const WG2 = balMap(WGBAL, 345, 900, 640);
const naohText = (f: number) => (NAOH.r0 + (NAOH.r2 - NAOH.r0) * Math.min(1, Math.max(0, (f - K2.up) / 110))).toFixed(3) + ' g';
/** Small water (blue) and CO2 (slate) dots drifting from the air onto the pellets. */
const AirDots: React.FC<{at: number; to: [number, number]}> = ({at, to}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	return (
		<g>
			{Array.from({length: 10}, (_, i) => {
				const t = ((((f - at) / 70 + i / 10) % 1) + 1) % 1;
				const sx = 640 + (i % 5) * 70, sy = 260 + (i % 3) * 50;
				const x = lerp(sx, to[0] + ((i % 4) - 1.5) * 26, t), y = lerp(sy, to[1], t) - Math.sin(t * Math.PI) * 30;
				const o = Math.min(1, t * 4) * Math.min(1, (1 - t) * 6);
				return <circle key={i} cx={x} cy={y} r={9} fill={i % 3 === 0 ? '#5a6470' : '#4d9ad8'} stroke={INK} strokeWidth={1.6} opacity={o} />;
			})}
		</g>
	);
};
export const CARD2X = 1080, CARD2W = 744;
const PEL_LENS = {cx: 800, cy: 580, r: 150};
/** The pellet lens: big NaOH pellets, water (blue) and CO2 (slate) dots landing and staying on them. */
const PelletLens: React.FC<{soak: number; to: [number, number]}> = ({soak, to}) => {
	const f = useCurrentFrame();
	const {cx, cy, r} = PEL_LENS;
	const pel: [number, number][] = [[-80, 60], [-20, 70], [40, 64], [96, 50], [-52, 18], [10, 24], [68, 14], [-16, -22], [44, -26]];
	const n = f < soak ? 0 : Math.min(14, Math.floor((f - soak) / 14));
	return (
		<Lens cx={cx} cy={cy} r={r} to={to} o={1}>
			<rect x={cx - r} y={cy + 76} width={2 * r} height={r} fill="#e9ecef" />
			{pel.map(([dx, dy], i) => <ellipse key={i} cx={cx + dx} cy={cy + dy} rx={34} ry={22} fill="#fbfaf6" stroke="#6f6a60" strokeWidth={2.4} />)}
			{Array.from({length: n}, (_, i) => {
				const p = pel[i % pel.length];
				const t = Math.min(1, (f - soak - i * 14) / 14);
				const ex = cx + p[0] + ((i * 7) % 3 - 1) * 14, ey = cy + p[1] - 18;
				const sx = cx - r + ((i * 53) % (2 * r)), sy = cy - r;
				return <circle key={i} cx={lerp(sx, ex, t)} cy={lerp(sy, ey, t)} r={9} fill={i % 3 === 0 ? '#5a6470' : '#4d9ad8'} stroke={INK} strokeWidth={1.6} />;
			})}
		</Lens>
	);
};
export const SceneNotAny: React.FC = () => {
	const f = useCurrentFrame();
	const g = smooth(prog(f, 0, 24));
	const pan: [number, number] = [WG2.X(1110), WG2.Y(1060)];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<Gauge x={lerp(G1.gx, 1824 - GAUGE_W * 0.8, g)} y={lerp(G1.gy, 182, g)} s={lerp(1, 0.8, g)} />
			<BalanceLCD p={WGBAL} m={WG2} text={f < K2.up ? '1.000 g' : naohText(f)}><Pellets m={WG2} /></BalanceLCD>
			<PenRing cx={WG2.X(930)} cy={WG2.Y(1375)} rx={110} ry={44} at={K2.up} color={AMB_T} />
			<PelletLens soak={K2.soak} to={pan} />
			<Readout x={640} y={250} w={300} text={f < K2.up ? '1.000 g' : naohText(f)} color={MASS_C} at={0} size={52} />
			<Tag x={960} y={300} t="creeping up!" at={K2.up + 6} color={LOW_C} size={44} />
			<Tag x={960} y={370} t="mass ≠ moles" at={K2.isnt} color={LOW_C} size={44} />
			<Fade at={K2.soak}>
				<circle cx={980} cy={430} r={9} fill="#4d9ad8" stroke={INK} strokeWidth={1.6} />
				<Sx x={996} y={440} text="H_2O" size={30} color={INK} weight={800} at={-1000} />
				<circle cx={1080} cy={430} r={9} fill="#5a6470" stroke={INK} strokeWidth={1.6} />
				<Sx x={1096} y={440} text="CO_2 from the air" size={30} color={INK} weight={800} at={-1000} />
			</Fade>
			<Chip x={640} y={770} segs={[{t: 'NaOH pellets'}]} at={0} size={40} color={INK} />
			<RedX x={640 + 136} y={770 + 31} at={K2.isnt + 14} s={36} />
			<Tag x={640} y={890} t="absorbs water and CO₂" at={K2.isnt + 20} color={RED_T} size={40} />
			<Tag x={CARD2X} y={560} t="not just any solid" at={K2.notany} out={K2.pure - 6} color={INK} size={48} />
			<Crit x={CARD2X} y={490} w={CARD2W} title="1. very pure" why="so the mass gives the moles" at={K2.pure} whyAt={K2.tells} />
			<Crit x={CARD2X} y={600} w={CARD2W} title="2. stable in air" why="so the mass gives the moles" at={K2.stable} whyAt={K2.tells + 6} />
			<Gloss x={CARD2X} y={740} term="primary standard" lines={['a solid pure and stable', 'enough that its mass gives its moles']} at={K2.primary} color={MOL_C} size={34} />
			{void K2.start}{void K2.part}{void K2.naoh}{void AirDots}{void PenArrow}
		</SVG>
	);
};

// ---------- 3. two more tests, and our choice ----------
const K3 = K('primary-standard', {two: 'Two more tests', high: 'high molar mass', more: 'more grams for', share: 'smaller share', diss: 'dissolve completely', anhyd: 'Anhydrous sodium carbonate', passes: 'passes all four', oven: 'dried in an oven', desic: 'in a desiccator', before: 'before you weigh'});
const CX3 = 760, CW3 = 640, CY3 = [196, 305, 414, 523];
export const SceneTests: React.FC = () => {
	const f = useCurrentFrame();
	const g = smooth(prog(f, 0, 26));
	const des = prog(f, K3.desic, 20);
	const ov = prog(f, K3.oven, 16);
	const dm = balMap(DESIC, 330, 880, 380), om = balMap(OVEN, 330, 880, 340);
	const bR = DES_N.beads;
	const card = (i: number, title: string, why: string, at: number) => <Crit x={CX3} y={CY3[i]} w={CW3} title={title} why={why} at={at} />;
	const thumbO = 1 - prog(f, K3.more, 14);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR />
			<g opacity={thumbO}>
				<BalanceLCD p={WGBAL} m={balMap(WGBAL, lerp(345, 330, g), lerp(900, 880, g), lerp(640, 520, g))} text="1.007 g"><Pellets m={balMap(WGBAL, lerp(345, 330, g), lerp(900, 880, g), lerp(640, 520, g))} /></BalanceLCD>
			</g>
			<g transform={`translate(${lerp(CARD2X - CX3, 0, g)},0)`}>
				<Crit x={CX3} y={lerp(490, CY3[0], g)} w={lerp(CARD2W, CW3, g)} title="1. very pure" why="so the mass gives the moles" at={-1000} />
				<Crit x={CX3} y={lerp(600, CY3[1], g)} w={lerp(CARD2W, CW3, g)} title="2. stable in air" why="so the mass gives the moles" at={-1000} />
			</g>
			{card(2, '3. high molar mass', 'so balance error is a smaller share', K3.high)}
			{card(3, '4. dissolves completely', 'so all of it is in solution', K3.diss)}
			<ShareBar x={96} y={250} w={560} frac={1} label="0.001 g of 1.000 g = 0.1%" at={K3.more} color={ROSE_S} />
			<ShareBar x={96} y={360} w={560} frac={SHARE.pBig / SHARE.pSmall} label="0.001 g of 2.657 g = 0.04%" at={K3.more + 16} color={ROSE_S} />
			<Tag x={96} y={480} t="bigger mass, smaller share" at={K3.share} color={AMB_T} size={44} />
			<Chip x={CX3} y={636} segs={[{t: 'Na_2CO_3 (anhydrous), MM 105.99 g mol^{−1}'}]} at={K3.anhyd} size={36} color={INK} />
			{CY3.map((y, i) => <TickMark key={i} x={CX3 + CW3 + 34} y={y + 50} at={K3.passes + i * 6} s={1.1} />)}
			<Gloss x={CX3} y={718} term="anhydrous" lines={['no water in the crystals']} at={K3.anhyd + 10} color={MASS_C} size={34} />
			<g opacity={prog(f, K3.more + 12, 14) * (1 - ov)}>
				<Chip x={96} y={560} segs={[{t: 'NaOH: MM 40.00 g mol^{−1}'}]} at={-1000} size={36} color={INK} />
				<Chip x={96} y={650} segs={[{t: 'Na_2CO_3: MM 105.99 g mol^{−1}', c: MASS_C}]} at={-1000} size={36} color={MASS_C} />
				<Sx x={96} y={790} text="for 0.025 mol: 1.000 g against 2.650 g" size={34} color={INK} weight={800} at={-1000} />
			</g>
			<g opacity={ov * (1 - des)}><PB p={OVEN} cx={330} bottom={880} h={340} /></g>
			<Tag x={om.x + om.k * OVEN.box[2] + 4} y={600} t="dry" at={K3.oven + 10} out={K3.desic} color={MASS_C} size={40} />
			<g opacity={des}><PB p={DESIC} cx={330} bottom={880} h={380} /></g>
			<PenRing cx={dm.X(bR[0])} cy={dm.Y(bR[1])} rx={bR[2] * dm.k + 20} ry={bR[3] * dm.k + 16} at={K3.desic + 8} color={MOL_C} />
			<Gloss x={CX3} y={810} term="desiccator" lines={['a sealed jar with a drying agent, so the', 'solid cools without picking up water']} at={K3.desic} color={MOL_C} size={30} />
			<Sx x={96} y={934} text="teacher-approved drying method; weigh promptly" size={28} color={INK} weight={700} at={K3.before} />
			{void K3.two}{void STD}{void AR}
		</SVG>
	);
};

// ---------- 4. how much to weigh ----------
const K4 = K('mass-calc', {want: 'We want two', first: 'First the moles', neq: 'n equals c', litres: 'volume in litres', so: 'so zero point one', is: ['is zero point zero', 1], mm: 'molar mass is', mass: 'the mass to weigh', two: 'is two point six'});
const RY4 = [600, 712, 836];
export const FL4 = vfm(1580, 900, 480);
export const SceneMass: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR />
			<TaskW text="Find the mass of Na_2CO_3 for 250.0 mL of 0.1000 mol L^{−1}" w={1340} at={0} />
			<g>
				<rect x={96} y={300} width={660} height={222} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
				<Sx x={118} y={338} text="givens" size={28} color={NAVY_T} weight={800} at={-1000} />
				<Rich x={118} y={392} segs={[{t: 'V = 250.0 mL = ', c: NAVY_T}, {t: '0.2500 L', c: VOL_C}]} size={36} weight={700} />
				<Rich x={118} y={446} segs={[{t: 'c = 0.1000 mol L^{−1}', c: NAVY_T}]} size={36} weight={700} />
				<Rich x={118} y={500} segs={[{t: 'Na 22.99, C 12.01, O 16.00 g mol^{−1}', c: NAVY_T}]} size={36} weight={700} />
			</g>
			<PenArrow a={[880, 360]} b={[640, 384]} at={K4.litres} color={MOL_C} bend={0.25} />
			<Tag x={890} y={372} t="litres" at={K4.litres + 6} color={VOL_C} size={44} />
			<Flask m={FL4} />
			<Sx x={FL4.X(VF_N.neckR) + 26} y={FL4.Y(VF_N.mark) + 12} text="250.0 mL" size={38} color={VOL_C} weight={800} at={-1000} />
			<Chip x={1580} y={350} segs={[{t: '0.1000 mol L^{−1}', c: CONC_C}]} at={K4.want} size={38} color={CONC_C} anchor="middle" />
			<Rich x={96} y={RY4[0]} segs={[{t: 'n = c × V', c: MOL_C, at: K4.neq}, {t: ' = 0.1000 × 0.2500', at: K4.so}, {t: ' = 0.02500 mol', c: MOL_C, at: K4.is}]} size={48} at={K4.neq} />
			<Rich x={96} y={RY4[1]} segs={[{t: 'MM(Na_2CO_3) = 2(22.99) + 12.01 + 3(16.00) = '}, {t: '105.99 g mol^{−1}', c: INK}]} size={42} at={K4.mm} />
			<Rich x={96} y={RY4[2]} segs={[{t: 'm = n × MM = 0.02500 × 105.99'}]} size={48} at={K4.mass} out={K4.two - 4} />
			<Framed x={86} y={RY4[2]} segs={[{t: 'm = n × MM = 0.02500 × 105.99 = '}, {t: '2.650 g', c: MASS_C}]} at={K4.two - 4} size={48} />
			<Tag x={1230} y={RY4[2] - 60} t="target" at={K4.two + 10} color={MASS_C} size={44} />
			{void K4.first}{void f}
		</SVG>
	);
};

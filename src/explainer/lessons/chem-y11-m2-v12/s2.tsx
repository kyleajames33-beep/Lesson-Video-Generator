// Y11 Chem M2 V12 scenes 5 to 8: weigh and record (the analytical balance with the weighing beaker on its pan, the
// display stepping up as a coded spatula adds grains, the recorded 2.657 g, the crossed "re-weigh"); dissolve (the
// beaker, the wash bottle's stream, the glass rod, crystals vanishing, the ion lens with two Na+ for each CO3 2-);
// every bit into the flask (stopper lifted aside, funnel in the open neck, the pour, the rinse film in the lens, three
// rinses into the funnel, the n padlock shuts, the "rinses skipped" card files to "lower"); make it up to the mark
// (wash bottle to near the line, the dropper drop by drop, the neck magnifier with the sight line, narrow against
// wide, the two tolerances).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ABAL, BK_N, K, MCYL, STD, VF_N} from './common';
import {
	AMB_T, Beaker, BalanceLCD, CONC_C, Chip, DropFall, Dropper, Fade, Flask, Funnel, GaugeTR, Gloss, HEAD12, INK, IonField, Ion, LOW_C, Lens, MASS_C, MOL_C, NeckClose,
	PAPER, PB, PenRing, RED_T, Readout, Rich, ROSE_S, Stream, Sx, SVG, Tag, TickMark, Tray, VOL_C, WashBottle, balMap, bkm, kf, lerp, prog, rotP, smooth, vfLevel, vfm,
	washm,
} from './parts';

// ---------- 5. weigh it, and record what you have ----------
const K5 = K('weigh-record', {weigh: 'Now weigh it', thou: 'a thousandth of', straight: 'straight into', beaker: 'small clean beaker', dont: "You don't need", close: 'Close is fine', reads: 'The balance reads', use: 'record and use', conc: 'The concentration comes', actually: 'you actually have', aiming: 'you were aiming'});
export const AB5 = balMap(ABAL, 400, 900, 640);
const STEPS5 = [2.402, 2.481, 2.553, 2.611, 2.638, 2.651, 2.657];
const reading5 = (f: number) => {
	const t = (f - K5.straight) / Math.max(1, K5.reads - K5.straight);
	const i = Math.max(0, Math.min(STEPS5.length - 1, Math.floor(t * (STEPS5.length - 1) + 0.0001)));
	return STEPS5[i];
};
/** A coded steel spatula tipping grains into the weighing beaker (no hand). */
const Spatula: React.FC<{tip: [number, number]; at: number; end: number}> = ({tip, at, end}) => {
	const f = useCurrentFrame();
	const v = prog(f, at - 10, 10) * (1 - prog(f, end, 12));
	if (v <= 0.01) return null;
	const wob = Math.sin((f - at) / 6) * 3;
	return (
		<g opacity={v}>
			<line x1={tip[0] + 170} y1={tip[1] - 120} x2={tip[0] + 10} y2={tip[1] - 6 + wob} stroke="#8b939b" strokeWidth={9} strokeLinecap="round" />
			<ellipse cx={tip[0] + 6} cy={tip[1] - 4 + wob} rx={20} ry={9} fill="#c9ced3" stroke={INK} strokeWidth={2} />
			{Array.from({length: 5}, (_, i) => {
				const t = ((((f - at) / 24 + i / 5) % 1) + 1) % 1;
				return f < end ? <rect key={i} x={tip[0] - 4 + (i % 3) * 5} y={tip[1] + t * 56} width={6} height={6} fill="#ffffff" stroke="#6f6a60" strokeWidth={1.2} /> : null;
			})}
		</g>
	);
};
export const SceneWeigh: React.FC = () => {
	const f = useCurrentFrame();
	const r = reading5(f).toFixed(3) + ' g';
	const bk: [number, number] = [AB5.X(1080), AB5.Y(950)];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR />
			<BalanceLCD p={ABAL} m={AB5} text={r} />
			<Spatula tip={bk} at={K5.straight} end={K5.reads} />
			<Readout x={760} y={250} w={300} text={r} color={MASS_C} at={0} size={52} />
			<Tag x={760} y={400} t="reads to 0.001 g" at={K5.thou} color={MASS_C} size={40} />
			<Tag x={760} y={460} t="beaker zeroed (tared) first" at={K5.beaker} color={INK} size={40} />
			<Chip x={1100} y={350} segs={[{t: 're-weigh until it reads 2.650 g?'}]} at={K5.dont} size={36} color={INK} strike={K5.close} />
			<Tag x={1100} y={540} t="not needed: record what you have" at={K5.close + 10} color={RED_T} size={40} />
			<rect x={760} y={580} width={760} height={230} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={3} />
			{[0, 1, 2].map(i => <line key={i} x1={770} x2={1510} y1={632 + i * 64} y2={632 + i * 64} stroke="#bcd3e6" strokeWidth={2} />)}
			<line x1={826} x2={826} y1={584} y2={806} stroke="#e4a0a0" strokeWidth={2.5} />
			<Sx x={846} y={624} text="results" size={34} color={INK} hand weight={700} at={-1000} />
			<Rich x={846} y={688} segs={[{t: 'target: 2.650 g', c: MASS_C}]} size={36} weight={700} />
			<Tag x={1160} y={690} t="target only" at={K5.aiming} color={MASS_C} size={40} />
			<Rich x={846} y={770} segs={[{t: 'm(Na_2CO_3) = '}, {t: '2.657 g', c: MASS_C}]} size={48} at={K5.use - 4} />
			<TickMark x={1440} y={754} at={K5.use + 10} s={1.2} />
			<PenRing cx={1240} cy={754} rx={130} ry={42} at={K5.use + 14} color={AMB_T} />
			<Tag x={760} y={890} t="c comes from 2.657 g, the mass you actually have" at={K5.actually} color={CONC_C} size={40} />
			{void K5.weigh}{void K5.reads}{void K5.conc}{void STD}
		</SVG>
	);
};

// ---------- 6. dissolve it first ----------
const K6 = K('dissolve', {add: 'add about fifty', stir: 'stir with a', dissolved: 'has dissolved', distilled: 'Distilled water, because', first: 'a beaker first', easy: "it's easy to", nothing: 'nothing is left'});
export const BK6 = bkm(800, 900, 440);
export const WB6 = {cx: 200, bottom: 900, h: 380};
export const lv6 = (f: number) => lerp(BK_N.floor, 1440, smooth(prog(f, K6.add + 10, Math.max(30, K6.stir - K6.add - 10))));
/** The glass rod in the scene 6 beaker (stirring when `stir`). */
export const rod6 = (f: number, stir: boolean): [[number, number], [number, number]] => {
	const sw = stir ? Math.sin(f / 7) * 46 : 0;
	return [[900 + sw * 0.3, 400], [790 + sw, 850]];
};
export const SceneDissolve: React.FC = () => {
	const f = useCurrentFrame();
	const wm = washm(WB6.cx, WB6.bottom, WB6.h);
	const water = prog(f, K6.add, 8) * (1 - prog(f, K6.stir - 6, 10));
	const stirring = f >= K6.stir && f < K6.nothing + 20;
	const xs = 1 - smooth(prog(f, K6.dissolved, 30));
	const rod = rod6(f, stirring);
	const spread = smooth(prog(f, K6.dissolved + 10, 50));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR />
			<WashBottle {...WB6} />
			<Stream a={wm.tip} b={[700, 560]} v={water} bend={0.3} />
			<Beaker m={BK6} lv={lv6(f)} crystals={xs} ions={1 - xs} />
			<line x1={rod[0][0]} y1={rod[0][1]} x2={rod[1][0]} y2={rod[1][1]} stroke="#cfe3ee" strokeWidth={12} strokeLinecap="round" />
			<line x1={rod[0][0]} y1={rod[0][1]} x2={rod[1][0]} y2={rod[1][1]} stroke={INK} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
			<Tag x={560} y={330} t="about 50 mL distilled water" at={K6.add + 6} color={VOL_C} size={40} />
			<Tag x={560} y={392} t="glass rod: stir" at={K6.stir + 6} color={INK} size={40} />
			<Tag x={96} y={300} t="distilled: no extra ions" at={K6.distilled} color={INK} size={40} />
			<Tag x={96} y={360} t="(tap water carries other ions)" at={K6.distilled + 20} color={INK} size={36} />
			<Lens cx={1420} cy={620} r={220} to={[800, 850]} o={1}>
				<IonField x={1220} y={420} w={400} h={400} spread={spread} r={18} />
			</Lens>
			<Tag x={1230} y={902} t="crystal: ions packed together" at={0} out={K6.dissolved + 30} color={INK} size={36} />
			<Fade at={0}>
				<Ion x={1214} y={376} kind="Na" r={18} />
				<Sx x={1240} y={386} text="Na⁺" size={32} color={INK} weight={800} at={-1000} />
				<Ion x={1330} y={376} kind="CO3" r={18} />
				<Sx x={1362} y={386} text="CO₃²⁻" size={32} color={INK} weight={800} at={-1000} />
			</Fade>
			<Tag x={1130} y={902} t="2 Na⁺ for every CO₃²⁻" at={K6.dissolved + 40} color={INK} size={36} />
			<Tag x={96} y={460} t="beaker: easy to stir," at={K6.easy} color={INK} size={40} />
			<Tag x={96} y={510} t="easy to see" at={K6.easy + 10} color={INK} size={40} />
			<PenRing cx={800} cy={BK6.Y(BK_N.floor) - 30} rx={170} ry={40} at={K6.nothing} color={MOL_C} />
			<TickMark x={1000} y={890} at={K6.nothing + 10} s={1.1} />
			<Tag x={1030} y={846} t="all dissolved" at={K6.nothing + 12} color={MOL_C} size={40} />
			{void K6.first}
		</SVG>
	);
};

// ---------- 7. every bit into the flask ----------
const K7 = K('quantitative-transfer', {pour: 'pour the solution', funnel: 'through a funnel', flask: ['volumetric flask', 1], made: 'a flask made', look: 'look at the beaker', cling: 'still cling', glass: 'the glass, the', rod: 'the rod and', fun2: 'and the funnel', rinse: 'So rinse each', every: 'let every rinse', into: 'run into the', moving: 'Moving every bit', quant: 'quantitative transfer', skip: 'Skip it', stay: 'stay behind', lower: 'ends up lower'});
export const FL7 = vfm(520, 900, 500);
export const FUN_TIP: [number, number] = [524, 555];
export const FUN_K = 0.145;
const POUR = {cx: 712.7, bottom: 526, h: 260, tilt: -35, spout: [600, 300] as [number, number]};
const REST = {cx: 1040, bottom: 900, h: 300};
export const WB7 = {cx: 200, bottom: 900, h: 380};
export const STOP7: [number, number] = [-190, 440];
/** Stopper offset (lifted and set on the bench at the left). */
export const stop7 = (f: number): [number, number] => {
	const u = smooth(prog(f, 6, 34));
	return [STOP7[0] * smooth(prog(f, 16, 24)), lerp(0, STOP7[1], u) - Math.sin(Math.PI * u) * 70];
};
export const SceneTransfer: React.FC = () => {
	const f = useCurrentFrame();
	const a = K7.rinse, b = K7.every;
	// first pour keyed to its cues (on provisional timing these equal the old fixed frames 24, 64, 84, 200, 220, 262)
	const go = K7.pour + 4, at = Math.max(go + 20, K7.funnel - 5), tl = at + 20, stop = Math.max(tl + 40, K7.made - 14), up = stop + 20, rest = Math.max(up + 30, K7.look - 70);
	// beaker keyframes: scene 6 place, pour pose, rest, pour pose again for the rinse, rest
	const pts: [number, number, number, number, number][] = [
		[0, 800, 900, 440, 0], [go, 800, 900, 440, 0], [at, POUR.cx, POUR.bottom, POUR.h, 0], [tl, POUR.cx, POUR.bottom, POUR.h, POUR.tilt],
		[stop, POUR.cx, POUR.bottom, POUR.h, POUR.tilt], [up, POUR.cx, POUR.bottom, POUR.h, 0], [rest, REST.cx, REST.bottom, REST.h, 0],
		[a, REST.cx, REST.bottom, REST.h, 0], [a + 30, POUR.cx, POUR.bottom, POUR.h, 0], [a + 44, POUR.cx, POUR.bottom, POUR.h, POUR.tilt],
		[b - 20, POUR.cx, POUR.bottom, POUR.h, POUR.tilt], [b - 4, POUR.cx, POUR.bottom, POUR.h, 0], [b + 30, REST.cx, REST.bottom, REST.h, 0],
	];
	const col = (i: number) => kf(f, pts.map(p => [p[0], p[i]] as [number, number]));
	const bm = bkm(col(1), col(2), col(3));
	const tilt = col(4);
	const pour1 = prog(f, tl, 6) * (1 - prog(f, stop - 4, 8));
	const rinse1 = prog(f, a + 2, 6) * (1 - prog(f, a + 30, 6));
	const pour2 = prog(f, a + 44, 6) * (1 - prog(f, b - 22, 6));
	const rinse2 = prog(f, b - 18, 6) * (1 - prog(f, b + 10, 6));
	const rinse3 = prog(f, b + 12, 6) * (1 - prog(f, b + 40, 6));
	const lvBk = f < up + 10 ? kf(f, [[0, 1440], [tl, 1440], [stop, BK_N.floor - 20]]) : f < a ? BK_N.floor : kf(f, [[a, BK_N.floor], [a + 30, 1700], [b - 20, BK_N.floor - 10]]);
	const fill = kf(f, [[0, 0], [tl + 2, 0], [stop, 0.36], [a + 44, 0.36], [b - 20, 0.42], [b + 40, 0.48]]);
	const film = f < up ? 0 : 1 - prog(f, b + 10, 20);
	const spout = rotP([bm.X(BK_N.spout[0]), bm.Y(BK_N.spout[1])], [bm.X(BK_N.spout[0]), bm.Y(BK_N.spout[1])], tilt);
	const wm = washm(WB7.cx, WB7.bottom, WB7.h);
	const funIn = smooth(prog(f, 30, 30));
	// glass rod: in the beaker, then guiding the pours, then held over the funnel for its rinse
	const rodPour: [[number, number], [number, number]] = [[612, 266], [540, 410]];
	const rodRest: [[number, number], [number, number]] = [[REST.cx + 70, REST.bottom - 330], [REST.cx - 30, REST.bottom - 40]];
	const rodScene6: [[number, number], [number, number]] = [[900, 400], [790, 850]];
	const rp = (u: number, A: [[number, number], [number, number]], B: [[number, number], [number, number]]): [[number, number], [number, number]] => [[lerp(A[0][0], B[0][0], u), lerp(A[0][1], B[0][1], u)], [lerp(A[1][0], B[1][0], u), lerp(A[1][1], B[1][1], u)]];
	const rod = f < at ? rp(smooth(prog(f, go, at - go)), rodScene6, rodPour) : f < up ? rodPour : f < a ? rp(smooth(prog(f, up, 40)), rodPour, rodRest) : f < b - 22 ? rp(smooth(prog(f, a, 30)), rodRest, rodPour) : f < b + 12 ? rodPour : rp(smooth(prog(f, b + 12, 30)), rodPour, rodRest);
	// the film lens hides while the beaker is away at the funnel for its rinse, and returns with it to show the film empty
	const lens = prog(f, K7.cling, 16) * (1 - smooth(prog(f, a, 16)) * (1 - prog(f, b + 30, 14)));
	const filmIons = 1 - prog(f, K7.into + 10, 24);
	const nl = prog(f, K7.quant + 24, 10);
	const fileU = smooth(prog(f, K7.lower, 30));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={nl} />
			<WashBottle {...WB7} />
			<g opacity={funIn}><Funnel tip={[FUN_TIP[0], FUN_TIP[1] - (1 - funIn) * 160]} k={FUN_K} /></g>
			<Flask m={FL7} lv={vfLevel(fill)} stopper={stop7(f)} ions={fill > 0.02 ? 1 : 0} />
			<Stream a={spout} b={[552, 390]} v={pour1 + pour2} bend={0.05} w={9} />
			<Stream a={wm.tip} b={[spout[0] + 70, spout[1] + 10]} v={rinse1} bend={0.35} />
			<Stream a={wm.tip} b={[604, 282]} v={rinse2} bend={0.35} />
			<Stream a={wm.tip} b={[486, 330]} v={rinse3} bend={0.35} />
			<Beaker m={bm} lv={lvBk} film={film} tilt={tilt} ions={0} />
			<line x1={rod[0][0]} y1={rod[0][1]} x2={rod[1][0]} y2={rod[1][1]} stroke="#cfe3ee" strokeWidth={10} strokeLinecap="round" />
			<line x1={rod[0][0]} y1={rod[0][1]} x2={rod[1][0]} y2={rod[1][1]} stroke={INK} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
			<Gloss x={660} y={190} term="volumetric flask" lines={['holds one accurately known', 'volume at its mark']} at={K7.made} out={K7.cling - 10} color={VOL_C} size={34} />
			<Tag x={FL7.X(VF_N.neckR) + 30} y={FL7.Y(VF_N.mark) + 14} t="mark" at={K7.made + 10} color={VOL_C} size={38} />
			<Lens cx={1560} cy={600} r={190} to={[REST.cx - 92, REST.bottom - 170]} o={lens} fill="#f6fbff">
				<rect x={1380} y={400} width={64} height={420} fill="#dbe9f2" stroke={INK} strokeWidth={4} />
				<path d="M1444,400 C1480,480 1470,560 1490,620 C1500,690 1470,760 1488,820 L1444,820 Z" fill="#bfe0f6" opacity={0.9} />
				{[[1470, 470], [1478, 560], [1474, 650], [1470, 740]].map(([x, y], i) => <Ion key={i} x={x} y={y} kind={i % 3 === 1 ? 'CO3' : 'Na'} r={15} o={filmIons} />)}
			</Lens>
			<Tag x={1230} y={858} t="solute left here" at={K7.cling + 12} out={K7.into + 20} color={LOW_C} size={40} />
			<Tag x={1230} y={858} t="film rinsed: empty" at={K7.into + 30} out={K7.skip} color={MOL_C} size={40} />
			<PenRing cx={REST.cx} cy={REST.bottom - 150} rx={170} ry={170} at={K7.glass} out={a - 10} color={ROSE_S} />
			<PenRing cx={(rodRest[0][0] + rodRest[1][0]) / 2} cy={(rodRest[0][1] + rodRest[1][1]) / 2 - 60} rx={44} ry={130} at={K7.rod} out={a - 10} color={ROSE_S} />
			<PenRing cx={FUN_TIP[0] - 4} cy={360} rx={100} ry={70} at={K7.fun2} out={a - 10} color={ROSE_S} />
			<Tag x={900} y={300} t="rinse 2 to 3 times," at={K7.rinse + 10} out={K7.quant - 10} color={MOL_C} size={40} />
			<Tag x={900} y={352} t="every rinse into the flask" at={K7.every} out={K7.quant - 10} color={MOL_C} size={40} />
			<Gloss x={660} y={404} term="quantitative transfer" lines={['every bit of solute into the flask']} at={K7.quant} out={K7.skip - 6} color={MOL_C} size={34} />
			<Tag x={1440} y={372} t="every grain in" at={K7.quant + 30} color={MOL_C} size={40} />
			<g opacity={1 - fileU}>
				<rect x={660} y={410} width={640} height={60} rx={12} fill="#fffaf0" stroke={LOW_C} strokeWidth={4} opacity={prog(f, K7.skip, 12)} />
				<Rich x={680} y={452} segs={[{t: 'rinses skipped → n lower → c lower', c: LOW_C}]} size={32} at={K7.skip} />
			</g>
			<Tray x={1560} y={830} w={264} h={112} label="lower" color={LOW_C} at={K7.skip} />
			<g opacity={fileU}>
				<rect x={1576} y={880} width={232} height={48} rx={10} fill="#fffaf0" stroke={LOW_C} strokeWidth={3} />
				<Sx x={1590} y={914} text="rinses skipped" size={30} color={LOW_C} weight={800} at={-1000} />
			</g>
			{void K7.pour}{void K7.funnel}{void K7.flask}{void K7.look}{void K7.moving}{void K7.stay}{void STD}{void PAPER}{void CONC_C}
		</SVG>
	);
};

// ---------- 8. make it up to the mark ----------
const K8 = K('make-to-mark', {add: 'Now add distilled', close: 'close to the line', dropper: 'switch to a', drop: 'drop by drop', bottom: 'the bottom of', meniscus: 'called the meniscus', mark: 'on the mark', eye: 'at eye level', narrow: 'The neck is', tiny: 'a tiny volume', accurate: 'so accurate', cyl: 'A measuring cylinder', good: 'This flask is'});
export const MARK8 = 600;
/** The neck magnifier used in scenes 8 and 9 (meniscus bottom offset `dy` px above the mark). */
export const NeckLens: React.FC<{o: number; dy?: number; children?: React.ReactNode}> = ({o, dy = 0, children}) => (
	<Lens cx={1000} cy={600} r={230} to={[FL7.X(1024), FL7.Y(VF_N.mark)]} o={o} fill="#f6fbff">
		<NeckClose x0={920} x1={1080} top={360} bottom={840} markY={MARK8} mY={MARK8 - dy} ions={1} />
		{children}
	</Lens>
);
const TolCard: React.FC<{x: number; y: number; w: number; a: string; b: string; at: number; color: string}> = ({x, y, w, a, b, at, color}) => (
	<Fade at={at}>
		<rect x={x} y={y} width={w} height={110} rx={14} fill="#fffaf0" stroke={color} strokeWidth={4} />
		<Sx x={x + 20} y={y + 44} text={a} size={32} color={INK} weight={800} at={-1000} />
		<Sx x={x + 20} y={y + 92} text={b} size={36} color={color} weight={800} at={-1000} />
	</Fade>
);
export const SceneToMark: React.FC = () => {
	const f = useCurrentFrame();
	const funOut = smooth(prog(f, 0, 28));
	const wm = washm(WB7.cx, WB7.bottom, WB7.h);
	const water = prog(f, K8.add, 8) * (1 - prog(f, K8.close + 10, 10));
	const nDrops = 6, every = Math.max(16, Math.floor((K8.mark - K8.drop) / nDrops));
	const fill = kf(f, [[0, 0.48], [K8.add + 6, 0.48], [K8.close + 14, 0.96], [K8.drop, 0.96], [K8.drop + every * nDrops, 1.0]]);
	const lv = vfLevel(fill);
	const drop = prog(f, K8.dropper, 16) * (1 - prog(f, K8.narrow, 16));
	const lens = 1;
	const lensDy = Math.max(0, (lv - VF_N.mark) * 1.0);
	const cmp = prog(f, K8.narrow, 14) * (1 - prog(f, K8.cyl - 6, 12));
	const tipY = FL7.Y(352) - 12;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD12} size={60} color={INK} hand weight={700} at={-1000} />
			<GaugeTR nLock={1} />
			<WashBottle {...WB7} />
			<g opacity={1 - funOut}><Funnel tip={[FUN_TIP[0], FUN_TIP[1] - funOut * 200]} k={FUN_K} /></g>
			<Flask m={FL7} lv={lv} stopper={STOP7} ions={1} />
			<Stream a={wm.tip} b={[FL7.X(1024) - 6, tipY + 4]} v={water} bend={0.35} />
			<Dropper tip={[FL7.X(1024), tipY]} k={0.15} o={drop} col={0.5} />
			<DropFall x={FL7.X(1024)} y0={tipY + 4} y1={FL7.Y(lv)} at={K8.drop} n={nDrops} every={every} />
			<Tag x={FL7.X(VF_N.neckR) + 30} y={FL7.Y(VF_N.mark) + 14} t="mark" at={-1000} color={VOL_C} size={38} />
			<Sx x={96} y={934} text="let the solution reach room temperature before the final fill to the mark" size={26} color={INK} weight={700} at={K8.add} />
			<Tag x={620} y={300} t="close to the line, then a dropper" at={K8.dropper} out={K8.mark - 10} color={VOL_C} size={40} />
			<NeckLens o={lens} dy={-lensDy} />
			<line x1={700} x2={1300} y1={MARK8} y2={MARK8} stroke={VOL_C} strokeWidth={4} strokeDasharray="14 10" opacity={prog(f, K8.eye, 12)} />
			<Tag x={1250} y={650} t="sight line at eye level" at={K8.eye} color={VOL_C} size={36} />
			<Gloss x={1250} y={380} term="meniscus" lines={['the curved surface', 'of the liquid']} at={K8.meniscus} color={VOL_C} size={34} />
			<Tag x={1250} y={560} t="bottom of the curve on the line" at={K8.mark + 10} color={VOL_C} size={38} />
			<g opacity={cmp}>
				<rect x={1290} y={700} width={40} height={180} fill="#f6fbff" stroke={INK} strokeWidth={4} />
				<rect x={1292} y={800} width={36} height={78} fill="#bfe0f6" />
				<rect x={1292} y={760} width={36} height={40} fill="#7fc0ea" opacity={prog(f, K8.tiny, 12)} />
				<Sx x={1350} y={760} text="narrow neck:" size={30} color={INK} weight={800} at={-1000} />
				<Sx x={1350} y={800} text="one drop, big rise" size={30} color={VOL_C} weight={800} at={-1000} />
				<rect x={1610} y={760} width={200} height={120} fill="#f6fbff" stroke={INK} strokeWidth={4} />
				<rect x={1612} y={820} width={196} height={58} fill="#bfe0f6" />
				<rect x={1612} y={816} width={196} height={4} fill="#7fc0ea" opacity={prog(f, K8.tiny, 12)} />
				<Sx x={1600} y={740} text="wide: barely moves" size={30} color={INK} weight={800} at={-1000} />
			</g>
			<g opacity={prog(f, K8.cyl - 4, 14)}><PB p={MCYL} cx={1330} bottom={920} h={230} /></g>
			<TolCard x={1400} y={700} w={420} a="measuring cylinder" b="± 1 to 2 mL" at={K8.cyl} color={LOW_C} />
			<TolCard x={1400} y={826} w={420} a="250 mL volumetric flask" b="about ± 0.2 mL" at={K8.good} color={VOL_C} />
			{void K8.bottom}{void K8.accurate}{void Chip}{void PenRing}{void AMB_T}{void MASS_C}{void Readout}{void RED_T}{void IonField}{void balMap}{void TickMark}
		</SVG>
	);
};

// Y11 Chem M2 V08 scenes 1 to 5: the hook on chem-y11-m2-v07's real final frame (imported read-only: ribbon, gas jar,
// oxide dish, equation, bridge icon, "which runs out first?") with the magnesium / oxygen prediction; counting runs with
// ball molecules (6 H2 and 4 O2 grouped into runs, three runs snap into six waters, one O2 left); limiting and excess
// named (the crossed fewer-particles chip, the first runs meter); the method (two banks, two piers, the violet compare
// gate, product from the limiting pier only, the excess side span); magnesium and oxygen compared in the g01 layout.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FinalBoard7, HF7, jarCx} from '../chem-y11-m2-v07/s3';
import {GASJAR, K, RIBBON, hold, ph, pw} from './common';
import {
	AMB_S, AMB_T, BridgeIcon, Chip, Countdown, DrawPath, Di6, Fade, Framed, H_FILL, INK, MASS_F, MOLE_F, NAVY_T, O_FILL, PAPER, PenArrow, PenRing, Plate, RED_T, Rich, RunBox, RunsMeter,
	SVG, Sx, TEAL_S, TEAL_T, TaskStrip, VIO, VIO_F, Water6, Write, clamp01, lerp, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';

export const HEAD8 = 'Limiting and excess reagents';

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's where", ten: 'Ten point zero grams', four: 'four point zero grams', last: 'Last time', run: 'run out first', stops: 'reaction stops', make: 'Make a prediction', mg: 'the magnesium or', oxygen: 'oxygen'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const jx = jarCx();
	return (
		<SVG>
			<FinalBoard7 next={1 - prog(f, 0, 10)} />
			<Write x={HF7.rib.x + 40} y={HF7.rib.y - 10} text="10.0 g" at={K1.ten} size={52} color={AMB_T} />
			<PenRing cx={jx} cy={HF7.jar.y + HF7.jar.h / 2} rx={140} ry={240} at={K1.four} color={AMB_S} seed={5} />
			<Write x={jx + 60} y={HF7.jar.y - 10} text="only 4.0 g" at={K1.four + 8} size={52} color={AMB_T} />
			<PenRing cx={1640} cy={274} rx={210} ry={52} at={K1.run} color={AMB_S} seed={3} />
			<Fade at={K1.stops}>
				<line x1={860} x2={970} y1={620} y2={620} stroke={INK} strokeWidth={10} strokeLinecap="round" />
				<Sx x={915} y={665} text="stops" size={40} color={INK} anchor="middle" hand at={-1000} />
			</Fade>
			<Chip x={1580} y={640} segs={[{t: 'magnesium'}]} at={K1.mg} size={44} color="#3f7a2f" fill="#eef7e6" />
			<Chip x={1580} y={730} segs={[{t: 'oxygen'}]} at={K1.mg + 10} size={44} color={RED_T} fill="#fbeceb" />
			<g transform="translate(0,0)"><RingPred start={hold('hook-prediction').startFrame} end={hold('hook-prediction').endFrame} from={K1.make} /></g>
			<Write x={96} y={150} text={HEAD8} at={K1.mg} size={60} color={INK} cps={40} />
			{void K1.here}{void K1.last}{void K1.oxygen}
		</SVG>
	);
};
const RingPred: React.FC<{start: number; end: number; from: number}> = ({start, end, from}) => <Countdown start={start} end={end} x={1700} y={870} r={44} ringFrom={from} />;

// ---------- 2. counting runs with molecules ----------
const K2 = K('counting-runs', {lets: "Let's count", burns: 'Hydrogen burns', each: 'each time the equation', six: 'six hydrogen molecules', three: 'three runs, because', four: 'four runs', after: 'So after three', gone: 'all gone', water: 'Six water molecules', over: 'left over'});
const RH = 26, RO = 30;
/** H2 group i (0..2), member j (0..1); O2 k (0..3). */
const hPos = (i: number, j: number): [number, number] => [190 + i * 190, 500 + j * 100];
const oPos = (k: number): [number, number] => [760 + k * 140, 550];
const wPos = (i: number): [number, number] => [1400 + (i % 3) * 150, 490 + Math.floor(i / 3) * 120];
/** The particle tray state: show (fill-in 0..1), runs done (0..3 continuous), the leftover glow. */
export const Tray: React.FC<{show: number; runs: number; groupH: number; groupO: number; left: number}> = ({show, runs, groupH, groupO, left}) => (
	<g>
		{[0, 1, 2].map(i => [0, 1].map(j => {
			const a = clamp01(show * 10 - (i * 2 + j)) * (1 - clamp01(runs - i));
			const [x, y] = hPos(i, j);
			return <Di6 key={i + '-' + j} x={x} y={y} r={RH} fill={H_FILL} o={a} />;
		}))}
		{[0, 1, 2].map(i => <RunBox key={'hb' + i} x={hPos(i, 0)[0] - 80} y={440} w={160} h={220} o={groupH * (1 - clamp01(runs - i))} />)}
		{[0, 1, 2, 3].map(k => {
			const a = clamp01(show * 10 - 6 - k) * (k < 3 ? 1 - clamp01(runs - k) : 1);
			const [x, y] = oPos(k);
			return <Di6 key={'o' + k} x={x} y={y} r={RO} fill={O_FILL} o={a} />;
		})}
		{[0, 1, 2, 3].map(k => <RunBox key={'ob' + k} x={oPos(k)[0] - 56} y={480} w={112} h={140} o={groupO * (k < 3 ? 1 - clamp01(runs - k) : 1)} />)}
		<path d="M1240,550 L1320,550 M1300,534 L1322,550 L1300,566" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={clamp01(show * 3)} />
		{Array.from({length: 6}, (_, i) => {
			const a = clamp01(runs * 2 - i);
			const [x, y] = wPos(i);
			return <Water6 key={'w' + i} x={x} y={y} r={RO} o={a} />;
		})}
		{left > 0.01 ? <PenRing cx={oPos(3)[0]} cy={oPos(3)[1]} rx={70} ry={60} at={-1000} color={AMB_S} seed={7} /> : null}
	</g>
);
export const SceneRuns: React.FC = () => {
	const f = useCurrentFrame();
	const show = prog(f, K2.six, 50);
	const big = smooth(prog(f, K2.six - 30, 30));
	const groupH = prog(f, K2.three, 14), groupO = prog(f, K2.four, 14);
	const runs = 3 * smooth(prog(f, K2.gone - 10, 70));
	const left = prog(f, K2.over, 10);
	const runN = Math.min(3, Math.floor(runs + 0.02));
	return (
		<SVG>
			<Write x={96} y={150} text="Counting runs with molecules" at={0} size={60} color={INK} cps={40} />
			<BridgeIcon />
			<Rich x={96} y={270} segs={[{t: '2', c: VIO}, {t: 'H_2 + O_2 → 2H_2O'}]} size={60} />
			{/* one run, as ball models */}
			<g transform={`translate(${lerp(960 - 2.3 * 1160, 0, big)},${lerp(560 - 2.3 * 250, 0, big)}) scale(${lerp(2.3, 1, big)})`}>
				<Di6 x={940} y={250} r={20} fill={H_FILL} /><Di6 x={1010} y={250} r={20} fill={H_FILL} />
				<Di6 x={1110} y={250} r={22} fill={O_FILL} />
				<path d="M1180,250 L1240,250 M1224,238 L1242,250 L1224,262" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
				<Water6 x={1300} y={240} r={22} /><Water6 x={1380} y={240} r={22} />
				<RunBox x={895} y={208} w={265} h={86} label="1 run" o={prog(f, K2.each, 12)} />
			</g>
			<Write x={96} y={760} text="each run: 2 H₂ + 1 O₂ → 2 H₂O" at={K2.each + 10} out={K2.six - 30} size={52} color={VIO} />
			<Tray show={show} runs={runs} groupH={groupH} groupO={groupO} left={left} />
			<Sx x={190} y={420} text="6 H₂" size={44} color={INK} weight={800} at={K2.six} />
			<Sx x={780} y={460} text="4 O₂" size={44} color={INK} weight={800} at={K2.six + 20} />
			<Write x={190} y={740} text="6 ÷ 2 = 3 runs" at={K2.three} size={48} color={VIO} />
			<Write x={720} y={740} text="4 ÷ 1 = 4 runs" at={K2.four} size={48} color={VIO} />
			<Rich x={1400} y={740} segs={[{t: 'run '}, {t: `${runN} of 3`, c: VIO}]} size={48} at={K2.gone - 10} />
			<Write x={1400} y={830} text="6 H₂O formed" at={K2.water} size={48} color={INK} />
			<Write x={720} y={830} text="1 O₂ left over" at={K2.over} size={52} color={AMB_T} />
			<Write x={190} y={830} text="H₂ all gone" at={K2.gone + 30} size={52} color={TEAL_T} />
			{void K2.lets}{void K2.burns}{void K2.after}
		</SVG>
	);
};

// ---------- 3. limiting and excess ----------
const K3 = K('limiting-excess', {called: 'called the limiting', product: 'how much product', excess: 'the excess reagent', surprise: "here's the surprise", fewer: 'fewer oxygen molecules', doesnt: "doesn't mean limiting", what: 'What matters', amount: 'amount divided by'});
export const SceneLimEx: React.FC = () => {
	return (
		<SVG>
			<Write x={96} y={150} text={HEAD8} at={-1000} size={60} color={INK} cps={40} />
			<BridgeIcon />
			<Chip x={96} y={190} segs={[{t: 'limiting reagent: ', c: TEAL_T}, {t: 'runs out first, so it limits the product'}]} at={K3.called} size={36} color={TEAL_T} fill="#eef7f6" />
			<Chip x={96} y={262} segs={[{t: 'excess reagent: ', c: AMB_T}, {t: 'some is left over'}]} at={K3.excess} size={36} color={AMB_T} fill="#fdf1dc" />
			<Chip x={980} y={262} segs={[{t: 'fewer particles → limiting?   4 O₂ < 6 H₂'}]} at={K3.fewer} size={36} color={RED_T} strike={K3.doesnt} />
			<Write x={1180} y={380} text="fewer is not limiting" at={K3.doesnt + 8} size={48} color={RED_T} />
			<g transform="translate(0,20)"><Tray show={1} runs={3} groupH={0} groupO={0} left={1} /></g>
			<Chip x={110} y={690} segs={[{t: 'H₂: limiting'}]} at={K3.called + 10} size={40} color={TEAL_T} fill="#eef7f6" />
			<Chip x={700} y={690} segs={[{t: 'O₂: excess'}]} at={K3.excess + 6} size={40} color={AMB_T} fill="#fdf1dc" />
			<RunsMeter x={96} y={820} k={110} lw={290} size={38} gap={62} at={K3.what} tagAt={K3.what + 30} rows={[
				{label: [{t: 'H_2: 6 ÷ 2'}], runs: 3, value: '3', tag: 'limiting'},
				{label: [{t: 'O_2: 4 ÷ 1'}], runs: 4, value: '4', tag: 'excess'},
			]} />
			<Fade at={K3.amount}>
				<rect x={1180} y={780} width={640} height={86} rx={16} fill={VIO_F} stroke={VIO} strokeWidth={4} />
				<Sx x={1500} y={838} text="runs = amount ÷ coefficient" size={42} color={VIO} anchor="middle" weight={800} at={-1000} />
				<Sx x={1180} y={906} text="runs: how many times the equation's amounts fit" size={28} color={INK} weight={700} at={-1000} />
				<Sx x={1180} y={940} text="(a measure, not real batches)" size={28} color={INK} weight={700} at={-1000} />
			</Fade>
			{void K3.product}{void K3.surprise}
		</SVG>
	);
};

// ---------- 4. the method ----------
const K4 = K('method', {real: 'In real problems', write: 'Write the balanced', turn: "Turn each reactant's", divide: 'Divide each', reagent: 'limiting reagent', then: 'Then calculate', only: "reagent's moles only", over: 'left over'});
const NodeB: React.FC<{x: number; y: number; w?: number; h?: number; t: string; kind: 'mass' | 'mole' | 'dim'; size?: number; o?: number}> = ({x, y, w = 270, h = 96, t, kind, size = 34, o = 1}) => (
	<g opacity={o}>
		<rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={16} fill={kind === 'mass' ? MASS_F : kind === 'mole' ? MOLE_F : '#ece8e0'} stroke={kind === 'mass' ? AMB_S : kind === 'mole' ? TEAL_S : INK} strokeWidth={4} />
		<Sx x={x} y={y + size * 0.36} text={t} size={size} color={kind === 'mass' ? AMB_T : kind === 'mole' ? TEAL_T : INK} anchor="middle" weight={800} at={-1000} />
	</g>
);
const Span: React.FC<{a: [number, number]; b: [number, number]; at: number; label: string; color?: string; ly?: number}> = ({a, b, at, label, color = INK, ly}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
	return (
		<g>
			<DrawPath d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} at={at} dur={14} color={color} width={5} />
			<path d={`M${b[0] - 18 * Math.cos(ang - 0.5)},${b[1] - 18 * Math.sin(ang - 0.5)} L${b[0]},${b[1]} L${b[0] - 18 * Math.cos(ang + 0.5)},${b[1] - 18 * Math.sin(ang + 0.5)}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" opacity={prog(f, at + 12, 6)} />
			<Sx x={(a[0] + b[0]) / 2} y={ly ?? (a[1] + b[1]) / 2 - 16} text={label} size={34} color={color} anchor="middle" weight={800} at={at} />
		</g>
	);
};
export const SceneMethod: React.FC = () => {
	const f = useCurrentFrame();
	const lim = prog(f, K4.reagent, 14);
	return (
		<SVG>
			<Write x={96} y={150} text="The method: one new step" at={0} size={60} color={INK} cps={40} />
			<BridgeIcon />
			<rect x={96} y={200} width={1728} height={64} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} opacity={prog(f, K4.write, 12)} />
			<Sx x={960} y={244} text="1. balanced equation" size={38} color={NAVY_T} anchor="middle" weight={800} at={K4.write} />
			<NodeB x={240} y={420} t="mass of A (g)" kind="mass" />
			<NodeB x={240} y={660} t="mass of B (g)" kind="mass" />
			<NodeB x={700} y={420} t="moles of A" kind="mole" o={1} />
			<NodeB x={700} y={660} t="moles of B" kind={lim > 0.5 ? 'dim' : 'mole'} />
			<Span a={[380, 420]} b={[560, 420]} at={K4.turn} label="2. ÷ MM" />
			<Span a={[380, 660]} b={[560, 660]} at={K4.turn + 8} label="2. ÷ MM" />
			{/* the compare gate */}
			<Fade at={K4.divide}>
				<rect x={880} y={330} width={300} height={420} rx={20} fill={VIO_F} stroke={VIO} strokeWidth={5} />
				<Sx x={1030} y={420} text="3. ÷ coefficient" size={36} color={VIO} anchor="middle" weight={800} at={-1000} />
				<Sx x={1030} y={480} text="compare:" size={34} color={VIO} anchor="middle" weight={800} at={-1000} />
				<Sx x={1030} y={530} text="smaller limits" size={36} color={VIO} anchor="middle" weight={800} at={-1000} />
				<path d="M840,420 L878,420 M840,660 L878,660" stroke={VIO} strokeWidth={5} />
			</Fade>
			<PenRing cx={1030} cy={540} rx={190} ry={240} at={K4.reagent} color={VIO} seed={4} />
			<Write x={890} y={810} text="the new step" at={K4.reagent + 10} size={48} color={VIO} />
			<Sx x={700} y={360} text="limiting" size={32} color={TEAL_T} anchor="middle" weight={800} at={K4.reagent} />
			<Span a={[1185, 420]} b={[1330, 420]} at={K4.then} label="4. × ratio" color={TEAL_T} />
			<NodeB x={1470} y={420} t="moles of product" kind="mole" w={260} size={30} o={prog(f, K4.then, 12)} />
			<Span a={[1470, 470]} b={[1470, 590]} at={K4.only} label="× MM" color={TEAL_T} ly={545} />
			<NodeB x={1470} y={650} t="mass of product" kind="mass" w={260} size={30} o={prog(f, K4.only, 12)} />
			<Write x={1300} y={300} text="from the limiting reagent only" at={K4.only} size={40} color={TEAL_T} />
			<Span a={[700, 710]} b={[700, 820]} at={K4.over} label="" color={AMB_T} />
			<Chip x={420} y={840} segs={[{t: '5. excess left = start − used'}]} at={K4.over + 6} size={40} color={AMB_T} fill="#fdf1dc" />
			{void K4.real}{void lerp}
		</SVG>
	);
};

// ---------- 5. magnesium and oxygen: which limits? ----------
const K5 = K('mg-compare', {back: 'Back to the magnesium', mg: 'four one one moles', o2: 'one two five moles', now: 'Now divide', mgs: "Magnesium's is two", stays: 'it stays at', smaller: "Oxygen's number is smaller", reagent: 'limiting reagent', predicted: 'If you predicted', luck: 'only by luck'});
export const TASK5 = 'Which reactant limits? 10.0 g Mg with 4.0 g O₂.';
export const GivensMgO: React.FC<{y?: number}> = ({y = 330}) => (
	<g>
		<rect x={96} y={y} width={640} height={250} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={120} y={y + 40} text="givens" size={30} color={NAVY_T} weight={800} at={-1000} />
		{['m(Mg) = 10.0 g', 'm(O₂) = 4.0 g', 'Mg 24.31, O 16.00 g mol⁻¹'].map((t, i) => <Sx key={t} x={120} y={y + 100 + i * 56} text={t} size={40} color={NAVY_T} weight={800} at={-1000} />)}
	</g>
);
const RX = 800;
export const MG_ROWS = {
	nMg: [{t: 'n(Mg) = 10.0 ÷ 24.31 = '}, {t: '0.411 mol', c: TEAL_T}] as Seg[],
	nO2: [{t: 'n(O_2) = 4.0 ÷ 32.00 = '}, {t: '0.125 mol', c: TEAL_T}] as Seg[],
	rMg: [{t: 'Mg: 0.411 ÷ 2 = ', c: VIO}, {t: '0.206', c: VIO}] as Seg[],
	rO2: [{t: 'O_2: 0.125 ÷ 1 = ', c: VIO}, {t: '0.125', c: VIO}] as Seg[],
};
export const MgMeter: React.FC<{x: number; y: number; at?: number; tagAt?: number; size?: number; k?: number}> = ({x, y, at = -1000, tagAt = -1000, size = 38, k = 1300}) => (
	<RunsMeter x={x} y={y} k={k} lw={130} size={size} gap={62} at={at} tagAt={tagAt} rows={[
		{label: [{t: 'Mg'}], runs: 0.206, value: '0.206', tag: 'excess'},
		{label: [{t: 'O_2'}], runs: 0.125, value: '0.125', tag: 'limiting'},
	]} />
);
export const SceneMgCompare: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<BridgeIcon cur={f >= K5.now ? 0 : -1} />
			<TaskStrip text={TASK5} />
			<Rich x={96} y={310} segs={[{t: '2', c: VIO}, {t: 'Mg + O_2 → 2MgO'}]} size={56} />
			<GivensMgO y={340} />
			<Plate p={RIBBON} x={96} y={640} h={ph(RIBBON, 300)} />
			<Plate p={GASJAR} x={440} y={610} h={270} />
			<Rich x={RX} y={330} segs={MG_ROWS.nMg} size={48} at={K5.mg - 20} />
			<Rich x={RX} y={420} segs={MG_ROWS.nO2} size={48} at={K5.o2 - 20} />
			<Rich x={RX} y={530} segs={MG_ROWS.rMg} size={48} at={K5.mgs} />
			<Rich x={RX} y={610} segs={MG_ROWS.rO2} size={48} at={K5.stays} />
			<Write x={RX + 640} y={570} text="÷ coefficient = runs" at={K5.mgs + 20} size={44} color={VIO} />
			<PenRing cx={RX + richW([{t: 'O_2: 0.125 ÷ 1 = '}], 48) + richW([{t: '0.125'}], 48) / 2} cy={594} rx={86} ry={38} at={K5.smaller} color={TEAL_S} seed={5} />
			<MgMeter x={RX} y={690} at={K5.smaller - 10} tagAt={K5.reagent} />
			<Framed x={RX} y={890} segs={[{t: 'O_2', c: TEAL_T}, {t: ' is the limiting reagent'}]} at={K5.reagent} size={52} />
			<Fade at={K5.luck - 30}>
				<Chip x={96} y={880} segs={[{t: 'oxygen'}]} at={-1000} size={36} color={RED_T} fill="#fbeceb" />
			</Fade>
			<Write x={260} y={915} text="right answer, wrong reason: grams can't decide" at={K5.luck - 20} size={36} color={RED_T} />
			{void K5.back}{void K5.predicted}{void pw}{void PAPER}{void PenArrow}{void Framed}
		</SVG>
	);
};

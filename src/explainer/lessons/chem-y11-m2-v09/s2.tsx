// Y11 Chem M2 V09 scenes 6 to 9: three runs on the comparison bars (gold dashed prediction, teal runs and mean, the
// amber 0.06 g gap, the three possible explanations); inside the flask (the spent flask large, with coded CO2 molecules
// dissolved in the acid and mixed among the air molecules above it, a mini beam for "denser than air", the boundary,
// "likely, not measured", "systematic", and the measured bar pushed short); the opposite error (an open beaker of
// fizzing chips in a dashed "no plug" inset with droplets crossing its rim, the problem and fix card, then chem-y11-m2-v01's
// closed precipitate check on its balance at a steady 98.42 g); what the evidence says (bars beside the spent flask,
// the gap labelled, the destroyed-mass chip crossed again, the supported judgement framed).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BK_CLEAR, BK_EMPTY, BK_PPT, FL_N, K, M, MARBLE, hold, pw} from './common';
import {
	AMB_S, AMB_T, At, Balance, Countdown, Boundary, CO2, Chip, DROP_T, Droplets, Fade, FlaskStates, Framed, GAS, GAS_T, GOLD_T, GapBox, Illus, INK, MiniBeam, PAPER, PB,
	PenArrow, PenRing, Plate, PredLine, RED_T, ROSE_S, ROSE_T, Readout, RigView, Rich, Sx, SVG, TEAL_S, TEAL_T, Tag, TickMark, VBar, Wisps, Write, balGeo, bx, chipW, flaskBox,
	flaskGeo, kf, lerp, prog, rigGeo, smooth,
} from './parts';
import type {BarG} from './parts';

const HEAD6 = 'Three runs and the prediction';
const g2s = (v: number) => `${v.toFixed(2)} g`;

// ---------- 6. three runs, and a prediction ----------
const K6 = K('runs-prediction', {measured: 'and measured', two: 'Two more runs', e3: 'zero point eight three', e1: 'zero point eight one', mean: 'the mean is', seven: 'seven percent', agree: 'agree closely', where: "where's the difference", vanish: 'some mass vanish', stay: 'did gas stay', extra: 'something extra'});
const B6: BarG = {x: 470, w: 1000, max: 1.0};
const OPTS = [{t: 'mass vanished', w: 0}, {t: 'gas stayed inside', w: 0}, {t: 'something got in', w: 0}];
const optX = (i: number, size = 40, x0 = 420) => x0 + OPTS.slice(0, i).reduce((a, o) => a + chipW([{t: o.t}], size, false) + 30, 0);
export const OptChips: React.FC<{y: number; at: number[]; size?: number; strike?: number; tick?: number; fade?: number; x0?: number}> = ({y, at, size = 40, strike, tick, fade, x0 = 420}) => {
	const f = useCurrentFrame();
	return (
		<>
			{OPTS.map((o, i) => (
				<Chip key={o.t} x={optX(i, size, x0)} y={y} segs={[{t: o.t}]} at={at[i]} size={size} color={i === 1 && tick !== undefined && f >= tick ? TEAL_T : INK} fill={i === 1 && tick !== undefined && f >= tick ? '#d6eeee' : PAPER} strike={i === 0 ? strike : undefined} o={i === 2 && fade !== undefined ? 1 - prog(f, fade, 14) : 1} />
			))}
		</>
	);
};
const R6 = rigGeo(40, 700, 210);
export const SceneRuns: React.FC = () => {
	const f = useCurrentFrame();
	const h = hold('runs-prediction');
	const hasHold = h.endFrame - h.startFrame > 6;
	const ys = {pred: 230, r1: 330, r2: 400, r3: 470, mean: 570};
	return (
		<SVG>
			<Write x={96} y={150} text={HEAD6} at={0} size={60} color={INK} cps={40} />
			<PredLine b={B6} y0={210} y1={650} />
			<VBar b={B6} y={ys.pred} v={M.predicted} at={-1000} kind="pred" label="predicted" value="0.88 g" />
			<VBar b={B6} y={ys.r1} v={M.runs[0]} at={-1000} kind="meas" h={50} label="run 1" value="0.82 g" size={34} />
			<VBar b={B6} y={ys.r2} v={M.runs[1]} at={K6.e3} kind="meas" h={50} label="run 2" value="0.83 g" size={34} />
			<VBar b={B6} y={ys.r3} v={M.runs[2]} at={K6.e1} kind="meas" h={50} label="run 3" value="0.81 g" size={34} />
			<VBar b={B6} y={ys.mean} v={M.mean} at={K6.mean} kind="meas" label="mean" value="" />
			<Framed x={bx(B6, M.predicted) + 30} y={ys.mean + 44} segs={[{t: 'mean 0.82 g', c: TEAL_T}]} at={K6.mean + 20} size={40} />
			<GapBox b={B6} y={ys.mean} h={56} from={M.mean} to={M.predicted} at={K6.seven} />
			<PenRing cx={(bx(B6, M.mean) + bx(B6, M.predicted)) / 2} cy={ys.mean + 28} rx={56} ry={48} at={K6.seven + 6} color={AMB_S} />
			<Sx x={bx(B6, 0.85)} y={ys.mean + 110} text="0.06 g, about 7% low" size={40} color={AMB_T} anchor="middle" weight={800} at={K6.seven} />
			<Illus x={B6.x} y={ys.r1 - 14} />
			{/* the runs agree: a bracket and its tag */}
			<path d={`M${bx(B6, 0.985)},${ys.r1} q24,0 24,24 L${bx(B6, 0.985) + 24},${ys.r3 + 26} q0,24 -24,24`} fill="none" stroke={TEAL_S} strokeWidth={5} opacity={prog(f, K6.agree, 12)} />
			<Tag x={bx(B6, 0.985) + 44} y={ys.r2 + 10} t="close together:" at={K6.agree + 6} color={TEAL_T} size={36} />
			<Tag x={bx(B6, 0.985) + 44} y={ys.r2 + 56} t="not random scatter" at={K6.agree + 16} color={TEAL_T} size={36} />
			{/* the apparatus, spent, as a thumbnail */}
			<RigView r={R6} text="" s={{spent: 1}} />
			<Sx x={420} y={760} text="So where's the difference?" size={44} color={INK} weight={800} at={K6.where} />
			<OptChips y={790} at={[K6.vanish, K6.stay, K6.extra]} />
			{hasHold ? <Countdown start={h.startFrame} end={h.endFrame} x={1730} y={830} r={64} /> : null}
		</SVG>
	);
};

// ---------- 7. gas stayed inside ----------
const K7 = K('gas-inside', {likely: 'Most likely', dissolves: 'dissolves a little', solution: 'in the solution', end: 'at the end', place: 'carbon dioxide in place of air', denser: 'denser than air', more: 'a little more', either: 'Either way', inside: 'inside the boundary', never: 'never counted', didnt: "didn't measure", cause: 'a likely cause', same: 'same way in every run', systematic: 'systematic error', making: 'making the measured loss'});
const FG7 = flaskGeo(150, 200, 700);
/** Native positions inside the flask: air space (above the acid) and the acid. */
const AIR: [number, number][] = [[520, 610], [590, 660], [480, 720], [560, 760], [640, 740], [420, 820], [520, 850], [610, 830], [700, 880], [370, 920], [460, 950], [560, 930], [660, 950], [740, 960]];
const CO2AIR: [number, number][] = [[540, 700], [450, 880], [640, 900], [520, 960], [700, 930]];
const CO2LIQ: [number, number][] = [[400, 1080], [560, 1120], [700, 1070], [470, 1150], [640, 1160]];
export const SceneGasInside: React.FC = () => {
	const f = useCurrentFrame();
	const F = FG7.F;
	const B = flaskBox(FG7, 24);
	const liqO = prog(f, K7.dissolves, 16);
	const airCO2 = prog(f, K7.place, 18);
	const tilt = kf(f, [[K7.more, 0], [K7.more + 16, -0.22]]);
	const B7: BarG = {x: 1300, w: 500, max: 1.0};
	const push = smooth(prog(f, K7.making, 20));
	const wob = (i: number) => [Math.sin(f / 23 + i) * 6, Math.cos(f / 29 + i * 2) * 5];
	return (
		<SVG>
			<Write x={96} y={150} text="Did gas stay inside?" at={0} size={60} color={INK} cps={40} />
			<OptChips y={190} at={[-1000, -1000, -1000]} size={36} strike={K7.likely + 10} tick={K7.likely} fade={K7.likely + 20} x0={660} />
			<Tag x={optX(1, 36, 660) + 30} y={300} t="likely" at={K7.likely + 6} color={GAS_T} size={38} />
			{/* the spent flask, large, with molecules drawn inside it */}
			<FlaskStates fx={FG7.fx} fy={FG7.fy} fh={FG7.fh} s={{spent: 1}} />
			<Wisps a={F(FL_N.cx, FL_N.plugTop + 10)} b={[F(FL_N.cx, FL_N.plugTop)[0] + 30, F(FL_N.cx, FL_N.plugTop)[1] - 90]} at={-1000} n={2} spread={20} color={GAS} />
			{AIR.map(([u, v], i) => {
				const swap = i % 3 === 1 ? airCO2 : 0;
				const [x, y] = F(u, v), [dx, dy] = wob(i);
				return (
					<g key={'a' + i} opacity={1 - swap} transform={`rotate(${(i * 47) % 180},${x + dx},${y + dy})`}>
						<At x={x + dx - 9} y={y + dy} r={11} fill={i % 4 === 0 ? '#d8483b' : '#3f6fb5'} />
						<At x={x + dx + 9} y={y + dy} r={11} fill={i % 4 === 0 ? '#d8483b' : '#3f6fb5'} />
					</g>
				);
			})}
			{CO2AIR.map(([u, v], i) => {
				const [x, y] = F(u, v), [dx, dy] = wob(i + 5);
				return <CO2 key={'c' + i} x={x + dx} y={y + dy} r={11} o={airCO2} />;
			})}
			{CO2LIQ.map(([u, v], i) => {
				const [x, y] = F(u, v), [dx, dy] = wob(i + 9);
				return <CO2 key={'l' + i} x={x + dx} y={y + dy * 0.5} r={10} o={liqO} />;
			})}
			{/* tags to the right of the flask */}
			<PenArrow a={[640, F(0, 1110)[1] - 16]} b={[F(700, 1100)[0] + 10, F(700, 1100)[1]]} at={K7.dissolves + 8} color={GAS_T} bend={-0.15} />
			<Tag x={660} y={F(0, 1110)[1]} t="some dissolved CO_2?" at={K7.dissolves + 4} color={GAS_T} size={40} />
			<PenArrow a={[640, 530]} b={[F(640, 900)[0] + 10, F(640, 900)[1] - 20]} at={K7.place + 8} color={GAS_T} bend={0.15} />
			<Tag x={660} y={540} t="some CO_2 in the air space?" at={K7.place + 4} color={GAS_T} size={40} />
			<MiniBeam cx={760} cy={360} tilt={tilt} o={prog(f, K7.denser, 12)} />
			<Sx x={670} y={330} text="CO_2" size={30} color={GAS_T} weight={800} anchor="middle" at={K7.denser} />
			<Sx x={850} y={330} text="air" size={30} color={INK} weight={800} anchor="middle" at={K7.denser} />
			<Tag x={880} y={420} t="denser than air" at={K7.denser + 10} color={GAS_T} size={40} />
			<Boundary x={B.x} y={B.y} w={B.w} h={B.h} at={K7.inside} />
			<Tag x={660} y={460} t="inside: never counted as lost" at={K7.never} color={TEAL_T} size={34} />
			<Chip x={660} y={600} segs={[{t: 'possible mechanism: amounts not measured'}]} at={K7.didnt} size={30} color={GAS_T} />
			<Chip x={660} y={680} segs={[{t: 'systematic: same direction every run'}]} at={K7.systematic} size={36} color={ROSE_T} fill="#f7dcd8" />
			{/* the comparison bars: the measured loss pushed short of the prediction */}
			<Fade at={K7.same}>
				<VBar b={B7} y={780} v={M.predicted} at={-1000} kind="pred" h={44} label="predicted" size={30} />
				<VBar b={B7} y={840} v={lerp(M.predicted, M.mean, push)} at={-1000} kind="meas" h={44} label="measured" size={30} />
			</Fade>
			<PenArrow a={[bx(B7, 0.88) + 20, 920]} b={[bx(B7, 0.7), 920]} at={K7.making + 4} color={ROSE_S} bend={0} />
			<Tag x={1060} y={930} t="loss too small" at={K7.making + 10} color={ROSE_T} size={40} />
			{void K7.solution}{void K7.end}{void K7.more}{void K7.either}{void K7.cause}{void PAPER}
		</SVG>
	);
};

// ---------- 8. the opposite error, and matched fixes ----------
const K8 = K('opposite-error', {without: 'without the plug', bubbles: 'Bubbles throw droplets', evap: 'water evaporates', big: 'too big', each: 'each improvement', catches: 'catches the spray', swirl: 'Gently swirling', nogas: 'no gas forms', first: 'first video', nothing: 'nothing crosses', same: 'stays the same'});
const R8 = rigGeo(1180, 660, 250);
const G8 = balGeo(1180, 660, 250);
export const SceneOppositeError: React.FC = () => {
	const f = useCurrentFrame();
	const B8: BarG = {x: 300, w: 440, max: 1.0};
	const stage = prog(f, K8.nogas, 20);
	// the closed check: pour the left beaker into the right, by code
	const bh = 130, bw = pw(BK_CLEAR, bh);
	const pan = G8.pan;
	const lift = kf(f, [[K8.nogas + 24, 0], [K8.nogas + 40, 1], [K8.nogas + 80, 1], [K8.nogas + 96, 0]]);
	const tilt = kf(f, [[K8.nogas + 40, 0], [K8.nogas + 56, 62], [K8.nogas + 70, 62], [K8.nogas + 84, 0]]);
	const mixed = prog(f, K8.nogas + 60, 12);
	const lx = pan[0] - bw - 6 + lift * 30, ly = pan[1] + 8 - bh - lift * 40;
	const rx = pan[0] + 6, ry = pan[1] + 8 - bh;
	const bb = {x: pan[0] - bw - 30, y: pan[1] - bh - 60, w: 2 * bw + 60, h: bh + 90};
	const [mx, my] = [300, 620 - 300 * 0.62];
	return (
		<SVG>
			<Write x={96} y={150} text="Without the plug" at={0} size={60} color={INK} cps={40} />
			{/* the no-plug case: an open beaker of fizzing chips in a dashed inset card */}
			<rect x={96} y={186} width={664} height={470} rx={22} fill={PAPER} stroke={INK} strokeWidth={4} strokeDasharray="16 10" />
			<Sx x={124} y={240} text="no plug" size={40} color={INK} weight={800} at={-1000} />
			<PB p={MARBLE} cx={300} bottom={630} h={330} />
			<Droplets x0={mx - 70} x1={mx + 70} y0={my + 40} y1={280} at={K8.bubbles} n={8} escape r={9} period={40} />
			<Wisps a={[mx + 30, my + 20]} b={[mx + 50, 250]} at={K8.evap} n={2} spread={20} color={GAS} speed={90} />
			<Tag x={460} y={330} t="spray:" at={K8.bubbles + 6} color={DROP_T} size={38} />
			<Tag x={460} y={374} t="liquid droplets" at={K8.bubbles + 14} color={DROP_T} size={38} />
			<Tag x={460} y={470} t="a little" at={K8.evap + 6} color={GAS_T} size={38} />
			<Tag x={460} y={514} t="evaporation" at={K8.evap + 12} color={GAS_T} size={38} />
			{/* the bars: the no-plug loss runs past the prediction */}
			<PredLine b={B8} y0={690} y1={920} />
			<VBar b={B8} y={700} v={M.predicted} at={-1000} kind="pred" h={46} label="predicted" size={30} />
			<VBar b={B8} y={770} v={M.mean} at={-1000} kind="meas" h={46} label="plug" size={30} />
			<VBar b={B8} y={840} v={0.97} at={K8.big - 30} kind="ghost" h={46} label="no plug" size={30} />
			<Tag x={B8.x + 20} y={936} t="loss too big" at={K8.big} color={ROSE_T} size={40} />
			<Illus x={760} y={936} anchor="end" />
			{/* the problem and fix card */}
			<Fade at={K8.each}>
				<rect x={820} y={186} width={1004} height={290} rx={20} fill={PAPER} stroke={INK} strokeWidth={4} />
				<line x1={1300} x2={1300} y1={200} y2={462} stroke={INK} strokeWidth={3} />
				<Sx x={850} y={250} text="problem" size={40} color={INK} weight={800} at={-1000} />
				<Sx x={1330} y={250} text="fix" size={40} color={INK} weight={800} at={-1000} />
				<line x1={836} x2={1808} y1={274} y2={274} stroke={INK} strokeWidth={3} />
			</Fade>
			<Sx x={850} y={350} text="liquid spray out" size={40} color={DROP_T} weight={800} at={K8.catches} />
			<Sx x={1330} y={350} text="cotton wool plug" size={40} color={TEAL_T} weight={800} at={K8.catches + 12} />
			<PenRing cx={1060} cy={336} rx={110} ry={34} at={K8.catches + 20} color={TEAL_S} />
			<Rich x={850} y={420} segs={[{t: 'CO_2 dissolved', c: GAS_T}]} size={40} at={K8.swirl} />
			<Sx x={1330} y={410} text="swirl gently" size={40} color={TEAL_T} weight={800} at={K8.swirl + 12} />
			<Sx x={1330} y={456} text="at the end" size={40} color={TEAL_T} weight={800} at={K8.swirl + 12} />
			{/* with the plug (before the stage change) */}
			<g opacity={1 - stage}>
				<RigView r={R8} text={stage > 0.01 ? "" : g2s(M.end)} s={{spent: 1}} />
				<Sx x={1560} y={780} text="with the plug:" size={36} color={TEAL_T} weight={800} at={-1000} />
				<Sx x={1560} y={826} text="spray caught" size={36} color={TEAL_T} weight={800} at={-1000} />
			</g>
			{/* the closed check from the first video of this module: two solutions, no gas, a steady reading */}
			<g opacity={stage}>
				<Balance g={G8} text={g2s(M.closed)} />
				<g transform={`rotate(${tilt},${lx + bw},${ly + 10})`}>
					<Plate p={BK_CLEAR} x={lx} y={ly} h={bh} o={1 - mixed} />
					<Plate p={BK_EMPTY} x={lx} y={ly} h={bh} o={mixed} />
				</g>
				<Plate p={BK_CLEAR} x={rx} y={ry} h={bh} o={1 - mixed} />
				<Plate p={BK_PPT} x={rx} y={ry} h={bh} o={mixed} />
				<Boundary x={bb.x} y={bb.y} w={bb.w} h={bb.h} at={K8.nogas + 10} />
				<Sx x={1180} y={pan[1] - bh - 74} text="first video of this module" size={30} color={INK} weight={700} at={K8.first} />
				<Tag x={1560} y={720} t="no gas made" at={K8.nogas + 16} color={GAS_T} size={38} />
				<Readout x={1520} y={760} w={280} text={g2s(M.closed)} color={TEAL_T} frame={TEAL_S} at={K8.nothing} size={52} />
				<TickMark x={1790} y={740} at={K8.nothing + 10} s={1.2} color={TEAL_S} />
				<Tag x={1500} y={906} t="closed: nothing crosses" at={K8.nothing + 14} color={TEAL_T} size={34} />
			</g>
			{void K8.without}{void K8.same}{void Illus}
		</SVG>
	);
};

// ---------- 9. what the evidence says ----------
const K9 = K('evidence', {what: 'what does the evidence', nearly: 'nearly all', shortfall: 'small shortfall', nothing: 'Nothing suggests', destroyed: 'was destroyed', gas: 'gas crossed its boundary', matches: 'closely matches', thats: "That's evidence that supports", stoich: 'stoichiometry predicts'});
const R9 = rigGeo(60, 520, 390);
export const SceneEvidence: React.FC = () => {
	const B9: BarG = {x: 900, w: 820, max: 1.0};
	const Bx = flaskBox(R9, 22);
	const [px, py] = R9.F(FL_N.cx, FL_N.plugTop);
	return (
		<SVG>
			<Write x={96} y={150} text="What the evidence says" at={0} size={60} color={INK} cps={40} />
			<RigView r={R9} text={g2s(M.end)} s={{spent: 1}} />
			<Boundary x={Bx.x} y={Bx.y} w={Bx.w} h={Bx.h + 20} at={K9.gas} out={K9.gas + 120} />
			<Wisps a={[px, py + 10]} b={[px + 40, py - 140]} at={K9.gas} out={K9.gas + 120} n={3} spread={30} color={GAS} />
			<Tag x={px + 70} y={py + 40} t="gas out" at={K9.gas + 8} out={K9.gas + 130} color={GAS_T} size={40} />
			<PredLine b={B9} y0={200} y1={380} />
			<VBar b={B9} y={220} v={M.predicted} at={-1000} kind="pred" label="predicted" value="0.88 g" size={34} />
			<VBar b={B9} y={300} v={M.mean} at={-1000} kind="meas" label="measured mean" value="" size={34} />
			<GapBox b={B9} y={300} h={56} from={M.mean} to={M.predicted} at={-1000} />
			<Sx x={bx(B9, M.predicted) + 20} y={340} text="0.82 g" size={34} color={TEAL_T} weight={800} at={-1000} />
			<Rich x={B9.x} y={430} segs={[{t: '0.06 g: ', c: AMB_T}, {t: 'likely CO_2 still inside (not measured)', c: AMB_T}]} size={36} at={K9.nearly} />
			<PenArrow a={[bx(B9, 0.62), 400]} b={[bx(B9, 0.84), 366]} at={K9.nearly + 10} color={AMB_S} bend={-0.2} />
			<Chip x={B9.x} y={470} segs={[{t: 'mass destroyed?'}]} at={K9.nothing} out={K9.gas} size={40} color={RED_T} strike={K9.destroyed + 6} />
			<Tag x={B9.x + 400} y={516} t="no" at={K9.destroyed + 14} out={K9.gas} color={RED_T} size={48} />
			<Rich x={B9.x} y={600} segs={[{t: 'from the equation: ', c: INK}, {t: '0.88 g', c: GOLD_T}, {t: '   measured: ', c: INK}, {t: '0.82 g', c: TEAL_T}]} size={40} at={K9.matches} />
			<Framed x={B9.x} y={730} segs={[{t: 'evidence supports conservation of mass', c: TEAL_T}]} at={K9.thats} size={44} />
			<Tag x={B9.x} y={820} t="supports, not proves" at={K9.thats + 16} color={TEAL_T} size={42} />
			{void K9.what}{void K9.shortfall}{void K9.stoich}{void Readout}{void PB}{void Illus}
		</SVG>
	);
};

// Y11 Chem M2 V10 scenes 1 to 5: which is more concentrated (opens on chem-y11-ws-v07's final frame, a stand-in until
// it is built: the balance fades and the spent flask stands alone; the big beaker slides in; the teal moles bars);
// amount isn't concentration (equal "1 mL" windows lift out of each container: 8 units against 4; violet crowding
// bars; the solute, solvent and solution gloss); moles per litre (a 1 L box of solution, c = n / V, the unit splitting
// into the formula); litres first (the 1000 mL = 1 L bar, the two worked rows, the windows again, the 1000-times slip);
// moles in a sample (the pipette draws 25.0 mL from the flask; its window matches the flask's; the sample slider
// sweeps the volume while n climbs and c stays locked).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {R09} from '../chem-y11-m2-v09/final';
import {BEAKER, BK_CLEAR, FLASK, K, SAMPLE, WIN, dur, hold, pw} from './common';
import {CHIPS10, WS7Rest} from './opening';
import {
	AMB_T, C_EQ, CONC_S, CONC_T, Chip, Countdown, EqStrip, Fade, FlaskStates, Framed, GAS_T, GivensCard, INK, LitreBar, Line, MOL_T, OpenFlask, PAPER, PIP_MARK, PB, PenArrow, PenRing, Pipette,
	RED_T, Readout, Rich, RigView, Sx, SVG, TEAL_S, Tag, TickMark, Unit, VOL_T, Window, Write, clamp01, flaskGeo, kf, textW, lerp, prog, smooth,
} from './parts';
import type {Seg} from './parts';

const HEAD = 'Concentration: c = n ÷ V';
const L4 = (v: number) => v.toFixed(4);
/** Flask geometry for scenes 1 and 2: from the ws-v07 rig to standing alone, large. */
const FL_BIG: [number, number, number] = [120, 320, 540];
const BEAK = {cx: 1250, bottom: 860, h: 420};

// ---------- 1. which is more concentrated? ----------
const K1 = K('which-concentrated', {here: "Here's our flask", now: 'Now compare', beaker: 'big beaker', five: 'five times as many', which: 'which solution', conc: 'more concentrated'});
const BAR = {x: 480, y: 600, w: 500};
export const MolesBars: React.FC<{at: number; out?: number}> = ({at, out}) => {
	const f = useCurrentFrame();
	const p = smooth(prog(f, at, 20));
	const o = out === undefined ? 1 : 1 - prog(f, out, 14);
	if (p <= 0.005 || o <= 0.005) return null;
	const wF = (FLASK.n / BEAKER.n) * BAR.w * p, wB = BAR.w * p;
	return (
		<g opacity={o}>
			<rect x={BAR.x} y={BAR.y} width={wF} height={40} rx={6} fill="#bfe3df" stroke={TEAL_S} strokeWidth={4} />
			<Sx x={BAR.x + wF + 14} y={BAR.y + 32} text="flask 0.0200 mol" size={30} color={MOL_T} weight={800} at={-1000} />
			<rect x={BAR.x} y={BAR.y + 56} width={wB} height={40} rx={6} fill="#bfe3df" stroke={TEAL_S} strokeWidth={4} />
			<Sx x={BAR.x + wB + 14} y={BAR.y + 88} text="beaker 0.100 mol" size={30} color={MOL_T} weight={800} at={-1000} />
		</g>
	);
};
export const SceneWhich: React.FC = () => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, 6, 30));
	const fx = lerp(R09.fx, FL_BIG[0], u), fy = lerp(R09.fy, FL_BIG[1], u), fh = lerp(R09.fh, FL_BIG[2], u);
	const slide = smooth(prog(f, K1.beaker, 24));
	const h = hold('which-concentrated');
	const bw = pw(BK_CLEAR, BEAK.h);
	return (
		<SVG>
			<WS7Rest outs={{heading: 0, next: 0, card: K1.beaker}} />
			<g opacity={1 - prog(f, 0, 20)}><RigView r={R09} text="149.80 g" s={{}} /></g>
			<FlaskStates fx={fx} fy={fy} fh={fh} s={{spent: 1}} />
			<Chip x={CHIPS10.x} y={CHIPS10.molY} segs={CHIPS10.mol} at={-1000} size={36} color={MOL_T} fill="#d6eeee" />
			<Chip x={CHIPS10.x} y={CHIPS10.volY} segs={CHIPS10.vol} at={-1000} size={36} color={VOL_T} fill="#e7ecf6" />
			<Chip x={CHIPS10.x} y={CHIPS10.askY} segs={CHIPS10.ask} at={-1000} size={44} color={AMB_T} fill="#fbefd9" />
			<g opacity={slide} transform={`translate(${(1 - slide) * 300},0)`}>
				<PB p={BK_CLEAR} cx={BEAK.cx} bottom={BEAK.bottom} h={BEAK.h} />
				<Chip x={BEAK.cx + bw / 2 + 24} y={480} segs={[{t: 'CaCl_2: 0.100 mol'}]} at={-1000} size={36} color={MOL_T} fill="#d6eeee" />
				<Chip x={BEAK.cx + bw / 2 + 24} y={550} segs={[{t: 'volume: 500 mL'}]} at={-1000} size={36} color={VOL_T} fill="#e7ecf6" />
			</g>
			<MolesBars at={K1.five} />
			<Tag x={BAR.x + BAR.w + 40} y={BAR.y + 170} t="× 5 moles" at={K1.five + 12} color={MOL_T} size={42} />
			<PenArrow a={[BAR.x + BAR.w + 210, BAR.y + 150]} b={[BEAK.cx - bw / 2 - 10, BEAK.bottom - 160]} at={K1.five + 20} color={MOL_T} bend={0.2} />
			<Chip x={480} y={770} segs={[{t: 'flask'}]} at={K1.conc} size={44} />
			<Chip x={680} y={770} segs={[{t: 'beaker'}]} at={K1.conc + 6} size={44} />
			<Write x={96} y={150} text={HEAD} at={K1.beaker} size={60} color={INK} cps={40} />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={260} r={64} /> : null}
			{void K1.here}{void K1.which}{void K1.now}
		</SVG>
	);
};

// ---------- 2. amount isn't concentration ----------
const K2 = K('amount-not-concentration', {flask: "It's the flask", each: 'each part of the solution', one: 'one millilitre', twice: 'twice as many', total: 'more solute in total', conc: 'is more concentrated', solute: 'The solute is', solvent: 'the solvent is', solution: 'and the solution'});
const W2 = {fx: 340, bx: 980, y: 210, s: 320};
export const SceneAmount: React.FC = () => {
	const f = useCurrentFrame();
	const st = smooth(prog(f, K2.one, 26));
	const ffx = lerp(FL_BIG[0], 60, st), ffy = lerp(FL_BIG[1], 560, st), ffh = lerp(FL_BIG[2], 330, st);
	const bcx = lerp(BEAK.cx, 1690, st), bh = lerp(BEAK.h, 260, st);
	const wO = prog(f, K2.one + 10, 18);
	const ws = W2.s * (0.4 + 0.6 * smooth(prog(f, K2.one + 10, 24)));
	const F = flaskGeo(ffx, ffy, ffh).F;
	const [lqx, lqy] = F(553, 1090);
	const bw = pw(BK_CLEAR, bh);
	const grid = prog(f, K2.each, 14) * (1 - st);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<FlaskStates fx={ffx} fy={ffy} fh={ffh} s={{spent: 1}} />
			<PB p={BK_CLEAR} cx={bcx} bottom={BEAK.bottom + (890 - BEAK.bottom) * st} h={bh} />
			{/* a grid over each solution: every part of it */}
			{grid > 0.01 ? <g opacity={grid} stroke={INK} strokeWidth={2.5} strokeDasharray="8 6">
				{[-1, 0, 1].map(i => <line key={'f' + i} x1={lqx + i * 50} x2={lqx + i * 50} y1={lqy - 40} y2={lqy + 60} />)}
				<line x1={lqx - 110} x2={lqx + 110} y1={lqy + 10} y2={lqy + 10} />
				{[-2, -1, 0, 1, 2].map(i => <line key={'b' + i} x1={bcx + i * 60} x2={bcx + i * 60} y1={BEAK.bottom - BEAK.h * 0.55} y2={BEAK.bottom - 30} />)}
				<line x1={bcx - 150} x2={bcx + 150} y1={BEAK.bottom - BEAK.h * 0.3} y2={BEAK.bottom - BEAK.h * 0.3} />
			</g> : null}
			<Chip x={CHIPS10.x} y={CHIPS10.molY} segs={CHIPS10.mol} at={-1000} out={K2.one} size={36} color={MOL_T} fill="#d6eeee" />
			<Chip x={CHIPS10.x} y={CHIPS10.volY} segs={CHIPS10.vol} at={-1000} out={K2.one} size={36} color={VOL_T} fill="#e7ecf6" />
			<g opacity={1 - st}>
				<Chip x={480} y={770} segs={[{t: 'flask'}]} at={-1000} size={44} color={TEAL_S} fill="#d6eeee" />
				<TickMark x={650} y={800} at={K2.flask} s={1.3} />
			</g>
			<MolesBars at={-1000} out={K2.one} />
			{/* the two "1 mL" windows */}
			<g opacity={wO}>
				<line x1={ffx + ffh * 0.36} y1={lqy} x2={W2.fx} y2={W2.y + ws} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
				<line x1={bcx - bw / 2} y1={890 - bh * 0.4} x2={W2.bx + ws} y2={W2.y + ws} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
				<Window x={W2.fx} y={W2.y} s={ws} n={8} label="flask: 1 mL" />
				<Window x={W2.bx} y={W2.y} s={ws} n={4} label="beaker: 1 mL" />
			</g>
			<Sx x={W2.fx + W2.s / 2} y={590} text={`${WIN.flask} units`} size={44} color={CONC_T} anchor="middle" weight={800} at={K2.twice} />
			<Sx x={W2.bx + W2.s / 2} y={590} text={`${WIN.beaker} units`} size={44} color={CONC_T} anchor="middle" weight={800} at={K2.twice} />
			<PenRing cx={W2.fx + W2.s / 2} cy={W2.y + W2.s / 2} rx={W2.s * 0.62} ry={W2.s * 0.6} at={K2.twice + 8} color={CONC_S} />
			<Tag x={W2.fx + W2.s + 60} y={360} t="2 × as" at={K2.twice + 14} color={CONC_T} size={44} />
			<Tag x={W2.fx + W2.s + 60} y={410} t="crowded" at={K2.twice + 20} color={CONC_T} size={44} />
			<Sx x={W2.bx + W2.s + 40} y={W2.y + 60} text="drawn as" size={30} color={INK} weight={700} at={K2.one + 20} />
			<Sx x={W2.bx + W2.s + 40} y={W2.y + 96} text="formula units" size={30} color={INK} weight={700} at={K2.one + 20} />
			{/* crowding bars replace the moles bars */}
			<Fade at={K2.conc}>
				<rect x={W2.fx} y={630} width={400} height={36} rx={6} fill="#e6dcf5" stroke={CONC_S} strokeWidth={4} />
				<rect x={W2.fx} y={676} width={200} height={36} rx={6} fill="#e6dcf5" stroke={CONC_S} strokeWidth={4} />
				<Sx x={W2.fx + 414} y={660} text="flask: more crowded" size={30} color={CONC_T} weight={800} at={-1000} />
				<Sx x={W2.fx + 214} y={706} text="beaker" size={30} color={CONC_T} weight={800} at={-1000} />
			</Fade>
			<Chip x={W2.bx + 80} y={630} segs={[{t: 'beaker'}]} at={K2.total} size={40} color={RED_T} strike={K2.conc + 10} />
			<Tag x={W2.bx + 80} y={750} t="more moles ≠ more concentrated" at={K2.conc + 18} color={RED_T} size={38} />
			{/* the words */}
			<Rich x={W2.fx} y={800} segs={[{t: 'solute: ', c: CONC_T}, {t: 'what dissolves (CaCl_2)'}]} size={36} at={K2.solute} />
			<Rich x={W2.fx} y={852} segs={[{t: 'solvent: ', c: VOL_T}, {t: 'what it dissolves in (water)'}]} size={36} at={K2.solvent} />
			<Rich x={W2.fx} y={904} segs={[{t: 'solution: ', c: MOL_T}, {t: 'the mixture'}]} size={36} at={K2.solution} />
		</SVG>
	);
};

// ---------- 3. moles per litre ----------
const K3 = K('moles-per-litre', {measure: 'measure concentration', litre: 'each litre of solution', formula: 'c equals n over V', unit: 'The unit tells you', divided: 'means moles divided', M: 'capital M'});
const BOX = {x: 110, y: 300, w: 480, h: 480};
const BOXU: [number, number, number][] = Array.from({length: 18}, (_, i) => [0.12 + ((i * 0.618) % 1) * 0.76, 0.12 + ((i * 0.382 + i * 0.05) % 1) * 0.76, (i * 37) % 180]);
export const SceneMolesPerLitre: React.FC = () => {
	const f = useCurrentFrame();
	const split = smooth(prog(f, K3.divided, 18));
	const big = prog(f, K3.unit, 14);
	const UX = 1080, UY = 760;
	return (
		<SVG>
			<Write x={96} y={150} text="Moles per litre" at={0} size={60} color={INK} cps={40} />
			{/* a litre of solution with its formula units */}
			<rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={12} fill="#dcecf8" stroke={VOL_T} strokeWidth={5} />
			<path d={`M${BOX.x},${BOX.y} l60,-60 h${BOX.w} v${BOX.h} l-60,60`} fill="none" stroke={VOL_T} strokeWidth={4} />
			<line x1={BOX.x + BOX.w} y1={BOX.y} x2={BOX.x + BOX.w + 60} y2={BOX.y - 60} stroke={VOL_T} strokeWidth={4} />
			{BOXU.map(([u, v, a], i) => <Unit key={i} x={BOX.x + BOX.w * u + Math.sin(f / 30 + i) * 4} y={BOX.y + BOX.h * v} r={15} rot={a} />)}
			<Sx x={BOX.x + BOX.w / 2} y={BOX.y + BOX.h + 60} text="1 L of solution" size={40} color={VOL_T} anchor="middle" weight={800} at={K3.litre} />
			<Rich x={720} y={290} segs={[{t: 'concentration', c: CONC_T}, {t: ': moles of solute'}]} size={42} at={K3.measure} />
			<Rich x={720} y={346} segs={[{t: 'in each '}, {t: 'litre', c: VOL_T}, {t: ' of solution'}]} size={42} at={K3.measure + 20} />
			<EqStrip x={1100} y={500} segs={C_EQ} size={84} at={K3.litre} anchor="middle" />
			<Chip x={760} y={560} segs={[{t: 'c (mol L^{−1})'}]} at={K3.formula + 10} size={34} color={CONC_T} fill="#efe8f8" />
			<Chip x={1130} y={560} segs={[{t: 'n (mol)'}]} at={K3.formula + 16} size={34} color={MOL_T} fill="#d6eeee" />
			<Chip x={1400} y={560} segs={[{t: 'V (L)'}]} at={K3.formula + 22} size={34} color={VOL_T} fill="#e7ecf6" />
			{/* the unit splits into the formula */}
			<g opacity={big * (1 - split)}><Rich x={UX} y={UY + 30} segs={[{t: 'mol', c: MOL_T}, {t: ' L^{−1}', c: VOL_T}]} size={110} anchor="middle" /></g>
			<g opacity={split}>
				<Sx x={UX} y={UY - 20} text="mol" size={84} color={MOL_T} anchor="middle" weight={800} at={-1000} />
				<line x1={UX - 110} x2={UX + 110} y1={UY + 4} y2={UY + 4} stroke={INK} strokeWidth={6} />
				<Sx x={UX} y={UY + 90} text="L" size={84} color={VOL_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<Tag x={UX + 170} y={UY + 20} t="per = divided by" at={K3.divided + 16} color={CONC_T} size={44} />
			<PenArrow a={[UX + 40, UY - 80]} b={[1190, 640]} at={K3.divided + 22} color={MOL_T} bend={-0.2} />
			<PenArrow a={[UX - 60, UY + 60]} b={[1420, 640]} at={K3.divided + 30} color={VOL_T} bend={0.35} />
			<Chip x={720} y={870} segs={[{t: 'mol L^{−1} = M (molar)'}]} at={K3.M} size={36} color={GAS_T} />
		</SVG>
	);
};

// ---------- 4. litres first ----------
const K4 = K('litres-first', {convert: 'convert first', thousand: 'divide by a thousand', fifty: 'Fifty millilitres is', flask: 'So our flask is', perL: ['moles per litre', 1], beaker: 'The beaker is', two: 'which is zero point two', twice: 'twice as concentrated', picture: 'like the picture', instead: 'fifty instead of', small: 'times too small'});
export const SceneLitres: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<Write x={96} y={150} text="Litres first" at={0} size={60} color={INK} cps={40} />
			<LitreBar x={110} y={196} w={760} />
			<EqStrip x={1460} y={260} segs={C_EQ} size={64} anchor="middle" />
			<rect x={96} y={326} width={1728} height={64} rx={14} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
			<Rich x={120} y={370} segs={[{t: 'Task: ', c: AMB_T}, {t: 'Find the concentration of CaCl_2 in each container'}]} size={36} />
			<GivensCard x={96} y={420} w={590} lines={[[{t: 'flask: n = 0.0200 mol, V = 50.0 mL'}], [{t: 'beaker: n = 0.100 mol, V = 500 mL'}]]} size={32} lh={52} />
			<Line x={740} y={480} t="V = 50.0 mL ÷ 1000" at={K4.thousand} size={46} color={VOL_T} />
			<Line x={740 + textW('V = 50.0 mL ÷ 1000', 46)} y={480} t=" = 0.0500 L" at={K4.fifty} size={46} color={VOL_T} />
			<Sx x={740} y={530} text="taking the volume as 50.0 mL" size={30} color={INK} weight={700} at={K4.thousand + 20} />
			<PenRing cx={740 + textW('V = 50.0 mL ÷ 1000 = ', 46) + textW('0.0500 L', 46) / 2 + 6} cy={465} rx={textW('0.0500 L', 46) / 2 + 18} ry={38} at={K4.fifty + 16} color={VOL_T} />
			<Tag x={740 + textW('V = 50.0 mL ÷ 1000 = 0.0500 L', 46) + 50} y={480} t="litres!" at={K4.fifty + 20} color={VOL_T} size={46} />
			<Line x={740} y={630} t="c(flask) = 0.0200 ÷ 0.0500" at={K4.flask} size={46} out={K4.perL} />
			<Framed x={730} y={630} segs={[{t: 'c(flask) = 0.0200 ÷ 0.0500 = '}, {t: '0.400 mol L^{−1}', c: CONC_T}]} at={K4.perL} size={46} />
			<Line x={740} y={740} t="c(beaker) = 0.100 ÷ 0.500" at={K4.beaker} size={46} out={K4.two} />
			<Framed x={730} y={740} segs={[{t: 'c(beaker) = 0.100 ÷ 0.500 = '}, {t: '0.200 mol L^{−1}', c: CONC_T}]} at={K4.two} size={46} />
			{/* the windows again, small */}
			<g opacity={1 - prog(f, K4.twice, 14)}>
				<FlaskStates fx={110} fy={900 - 230} fh={230} s={{spent: 1}} />
				<Sx x={180} y={940} text="flask" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
				<PB p={BK_CLEAR} cx={430} bottom={900} h={190} />
				<Sx x={430} y={940} text="beaker" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<Fade at={K4.twice}>
				<Window x={110} y={640} s={150} n={8} label="" />
				<Window x={300} y={640} s={150} n={4} label="" />
				<Rich x={110} y={850} segs={[{t: '8 : 4 = 0.400 : 0.200', c: CONC_T}]} size={36} />
			</Fade>
			<Tag x={470} y={720} t="same 2 : 1" at={K4.picture} color={CONC_T} size={40} />
			<Chip x={740} y={800} segs={[{t: '0.0200 ÷ 50 = 0.000400 mol L^{−1}'}]} at={K4.instead} size={36} color={RED_T} strike={K4.small} />
			<Tag x={1420} y={846} t="used mL: 1000 × too small" at={K4.small + 8} color={RED_T} size={36} />
			{void L4}
		</SVG>
	);
};

// ---------- 5. moles in a sample ----------
const K5 = K('sample-moles', {rearr: 'The formula rearranges', mult: 'n equals c times', pip: 'we pipette', twenty: 'twenty-five point zero', still: 'is still zero point four', same: 'every part of a solution', holds: 'it holds only', which: 'which is zero point zero one', taking: 'Taking a sample', conc: 'but not the concentration'});
export const FG5 = flaskGeo(90, 320, 560);
export const PIP = {len: 560, x: 640, tipY: 900};
export const N_EQ: Seg[] = [{t: 'n', c: AMB_T}, {t: ' = '}, {t: 'c', c: CONC_T}, {t: ' × '}, {t: 'V', c: VOL_T}];
/** The pipette's path: above the flask, down into it, up, across to stand at PIP.x. */
export const pipPose = (f: number, at: number) => {
	const [nx] = FG5.F(553, 300);
	const [, ly] = FG5.F(553, 1120);
	const x = kf(f, [[at - 30, PIP.x], [at - 20, nx], [at + 60, nx], [at + 80, PIP.x]]);
	const ty = kf(f, [[at - 30, PIP.tipY], [at - 20, 300], [at, ly - 30], [at + 40, ly - 30], [at + 60, 300], [at + 80, PIP.tipY]]);
	const fill = kf(f, [[at + 12, 0], [at + 40, PIP_MARK]]);
	const o = 1;
	return {x, ty, fill, o};
};
export const SceneSample: React.FC = () => {
	const f = useCurrentFrame();
	const p = pipPose(f, K5.pip + 10);
	// the cotton wool plug comes out before the pipette enters the neck and goes back once it has left
	const plugOut = kf(f, [[K5.pip - 48, 0], [K5.pip - 24, 1], [K5.pip + 92, 1], [K5.pip + 110, 0]]);
	// the sample slider rests at 25.0 mL (the pipetted sample), then sweeps 25 -> 10 -> 25 -> 50 -> 25 mL
	const vml = f < K5.taking ? 25 : kf(f, [[K5.taking, 25], [K5.taking + 20, 10], [K5.taking + 46, 25], [K5.taking + 76, 50], [K5.conc + 4, 25]]);
	const sliding = f >= K5.taking;
	const shown = f >= K5.which;
	const pulse = sliding ? 1 + 0.06 * Math.max(0, Math.sin(((f - K5.taking) / 28) * Math.PI)) : 1;
	const x0 = 980, x1 = 1660;
	const hx = x0 + ((vml - 10) / 40) * (x1 - x0);
	return (
		<SVG>
			<Write x={96} y={150} text="Moles in a sample" at={0} size={60} color={INK} cps={40} />
			<EqStrip x={1460} y={270} segs={N_EQ} size={64} anchor="middle" />
			<Pipette tx={p.x} ty={p.ty} len={PIP.len} fill={p.fill} o={p.o} />
			<OpenFlask fx={FG5.fx} fy={FG5.fy} fh={FG5.fh} s={{spent: 1}} out={plugOut} rest={[975, 1120]} />
			<Sx x={FG5.fx + 20} y={FG5.fy + FG5.fh + 46} text="0.400 mol L^{−1}" size={36} color={CONC_T} weight={800} at={-1000} />
			<Chip x={PIP.x + 40} y={760} segs={[{t: '25.0 mL'}]} at={K5.twenty + 10} size={38} color={VOL_T} fill="#e7ecf6" />
			{/* windows: the flask's from the start, the pipette's from "still" */}
			<Window x={720} y={440} s={190} n={8} label="flask: 1 mL" />
			<Window x={720} y={200} s={190} n={8} label="pipette: 1 mL" o={prog(f, K5.still, 14)} />
			<Tag x={720} y={690} t="same crowding" at={K5.still + 10} color={CONC_T} size={38} />
			{/* the rows */}
			<Line x={980} y={430} t="V = 25.0 ÷ 1000 = 0.0250 L" at={K5.holds} size={44} color={VOL_T} />
			<Line x={980} y={520} t="n = 0.400 × 0.0250" at={K5.holds + 30} size={46} out={K5.which} />
			<Framed x={970} y={520} segs={[{t: 'n = 0.400 × 0.0250 = '}, {t: '0.0100 mol', c: MOL_T}]} at={K5.which} size={46} />
			{/* the sample slider and its readouts */}
			<Fade at={-1000}>
				<rect x={x0 - 12} y={610} width={x1 - x0 + 24} height={20} rx={10} fill="#ede4d3" />
				<rect x={x0 - 12} y={610} width={hx - x0 + 12} height={20} rx={10} fill={VOL_T} />
				{[10, 20, 30, 40, 50].map(t => <Sx key={t} x={x0 + ((t - 10) / 40) * (x1 - x0)} y={672} text={`${t} mL`} size={28} color={INK} anchor="middle" weight={700} at={-1000} />)}
				<circle cx={hx} cy={620} r={22} fill={PAPER} stroke={INK} strokeWidth={5} />
				<Readout x={980} y={700} w={430} text={f < K5.twenty ? 'V = ? mL' : `V = ${(sliding ? vml : SAMPLE.mL).toFixed(1)} mL`} color={VOL_T} size={44} />
				<Readout x={980} y={780} w={430} text={shown ? `n = ${(FLASK.c * (sliding ? vml : SAMPLE.mL) / 1000).toFixed(sliding && vml < 25 ? 5 : 4)} mol` : 'n = ? mol'} color={MOL_T} size={44} />
				<g transform={`translate(${1195},${893}) scale(${pulse}) translate(${-1195},${-893})`}>
					<Readout x={980} y={860} w={430} text="c = 0.400 mol L^{−1}" color={CONC_T} size={44} />
				</g>
			</Fade>
			<Tag x={1440} y={830} t="amount changes" at={K5.conc} color={MOL_T} size={36} />
			<Tag x={1440} y={906} t="concentration doesn't" at={K5.conc + 10} color={CONC_T} size={36} />
			{void K5.rearr}{void K5.same}{void dur}{void clamp01}{void GAS_T}{void Countdown}
		</SVG>
	);
};

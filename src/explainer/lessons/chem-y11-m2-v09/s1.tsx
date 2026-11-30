// Y11 Chem M2 V09 scenes 1 to 5: the falling reading (opens on chem-y11-m2-v08's final frame, a stand-in until v08
// exports its own); the system and the plug (dashed teal boundary round the flask on the pan, and a coded neck close-up
// with CO2 wisps passing through the plug while acid droplets bounce back off it); the prediction in the g01 layout
// (task, navy givens, equation, rows built one at a time, framed 0.88 g, the hypothesis with its two conditions); the
// method at the balance (separate weighings summed, the crossed "read after adding" reading, the chips tipped in by
// code, the results table started); the graph stage with the time scrubber driving the balance reading, the table row,
// the graph points and the "CO2 lost" readout towards the gold 0.88 g mark.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CRU_G, FL_N, GLASSES, GLASS_R, K, M, MR, RUN1, dur, g2, massAt} from './common';
import {EQ8, V08Board, V08R} from './opening';
import {
	AMB_S, AMB_T, Boundary, CAxes, CPts, CSeg, Chip, ChipBit, DROP_T, Droplets, Fade, Framed, GAS, GAS_T, GOLD_S, GOLD_T, GivensCard, Illus, INK, Line, NAVY_T, OpenFlask,
	NeckView, PAPER, PB, PenArrow, PenRing, Plate, RED_T, Readout, ResultsTable, Rich, RigView, RunCurve, Scrubber, Sx, SVG, TEAL_S, TEAL_T, Tag, TickMark, Wisps, Write,
	balGeo, clamp01, flaskBox, graphG, gx, gy, kf, lerp, neckPts, prog, richW, rigGeo, run1Rows, smooth, smoothMass,
} from './parts';
import type {Rig, Seg} from './parts';

const HEAD = 'Keeping track of escaping gas';
/** Screen point of the top of the plug. */
const plugTop = (r: Rig) => r.F(FL_N.cx, FL_N.plugTop);
/** Readout text with two decimals and the unit. */
const rd = (v: number) => g2(Math.round(v * 100) / 100);

// ---------- 1. the reading falls ----------
const K1 = K('reading-falls', {fifty: 'fifty millilitres', reading: 'watch the reading', falls: 'It falls', mass: "Mass isn't being", destroyed: 'being destroyed', leaving: 'is leaving the flask', copper: 'copper carbonate', left: 'how much gas left', plan: "Let's plan"});
const R1: [number, number, number, number] = [96, 520, 390, 0.92];
const rigLerp4 = (a: [number, number, number, number], b: [number, number, number, number], u: number): Rig => rigGeo(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u));
export const SceneReadingFalls: React.FC = () => {
	const f = useCurrentFrame();
	// frame 0 is chem-y11-m2-v08's final frame; its balance and flask hand over to this lesson's rig at the same
	// geometry (frames 2 to 14), then the rig grows into place
	const u = smooth(prog(f, 12, 30));
	const r = rigLerp4(V08R, R1, u);
	const rigO = prog(f, 2, 12);
	// the reading ticks down in compressed time from "reading": 2 s of run time per 6 frames, to 60 s (150.10 g)
	const t = clamp01((f - K1.reading) / 180) * 60;
	const reading = f < K1.reading ? M.start : massAt(Math.floor(t / 2) * 2);
	const [px, py] = plugTop(r);
	const D = r.g.disp;
	return (
		<SVG>
			{/* chem-y11-m2-v08's final frame: bridge icon, Next chip and info lines fade; equation and chips stay */}
			<V08Board fade={{bal: 2, info: 0, next: 0, bridge: 0}} />
			<Write x={96} y={150} text={HEAD} at={K1.left} size={60} color={INK} cps={40} />
			<RigView r={r} text={rd(reading)} s={{fizz: 1}} o={rigO} />
			<g opacity={rigO}>
				<Wisps a={[px, py + 10]} b={[px + 40, py - 150]} at={-1000} n={3} spread={30} color={GAS} />
				<Sx x={px + 66} y={py + 30} text="CO_2(g)" size={40} color={GAS_T} weight={800} at={-1000} />
			</g>
			<Write x={px + 226} y={py + 34} text="?" at={K1.left} size={64} color={GAS_T} />
			<Sx x={EQ8.excX} y={EQ8.chipsY + 112} text="50 mL dilute HCl (excess)" size={36} color={GAS_T} weight={800} at={K1.fifty} />
			{/* the falling reading: a large live readout beside the apparatus, ringed on the plate's display */}
			<Readout x={EQ8.x} y={796} w={330} text={rd(reading)} color={AMB_T} frame={AMB_S} at={K1.reading} size={56} />
			<Illus x={EQ8.x + 350} y={868} at={K1.reading} />
			<PenRing cx={D[0]} cy={D[1] + 4} rx={r.g.w * 0.3} ry={52 * r.g.k * 1.6} at={K1.reading + 6} color={AMB_S} />
			<Tag x={EQ8.x + 350} y={826} t="falling!" at={K1.falls} color={AMB_T} size={44} />
			<Chip x={EQ8.x} y={916} segs={[{t: 'mass destroyed?'}]} at={K1.mass} size={40} color={RED_T} strike={K1.destroyed + 8} />
			<Tag x={EQ8.x + 400} y={962} t="no" at={K1.destroyed + 16} color={RED_T} size={48} />
			{/* the earlier gas-loss case: copper carbonate heated in a crucible */}
			<Fade at={K1.copper}>
				<PB p={CRU_G} cx={1660} bottom={900} h={230} />
				<Sx x={1660} y={946} text="gas out: mass falls" size={32} color={INK} anchor="middle" weight={800} at={-1000} />
			</Fade>
			{void K1.leaving}{void K1.plan}
		</SVG>
	);
};

// ---------- 2. defining the system ----------
const K2 = K('system', {define: 'define the system', everything: 'everything on the balance', flask: 'the flask', acid: 'the acid', chips: 'the chips', wool: 'cotton wool', matters: 'The plug matters', passes: 'passes through it', droplets: 'tiny droplets', system: ['system', 2], open: 'open only to', any: 'any mass the balance', else: 'nothing else'});
const R2 = rigGeo(60, 520, 390);
const NV = {x: 1190, y: 190, w: 600, h: 640};
export const SceneSystem: React.FC = () => {
	const f = useCurrentFrame();
	const B = flaskBox(R2, 22);
	const lab = (v: number) => R2.F(FL_N.wallR, v);
	const [plx, ply] = R2.F(FL_N.neckR, 420);
	const N = neckPts(NV.x, NV.y, NV.w, NV.h);
	const LX = 680;
	const L: [string, number, number, number][] = [
		['cotton wool plug', ply, K2.wool, 1],
		['flask', lab(720)[1], K2.flask, 0],
		['acid', lab(1040)[1], K2.acid, 0],
		['chips', lab(1040)[1] + 70, K2.chips, 0],
	];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<RigView r={R2} text={rd(150.1)} s={{fizz: 1}} />
			<Boundary x={B.x} y={B.y} w={B.w} h={B.h + 20} at={K2.everything} />
			<Tag x={LX} y={780} t="the system: everything we weigh" at={K2.everything + 14} color={TEAL_T} size={40} />
			{L.map(([t, y, at, plug], i) => {
				const tx = plug ? plx : lab(i === 1 ? 720 : 1040)[0] - (i === 3 ? 90 : 0);
				const ty = plug ? ply : i === 3 ? lab(1150)[1] : y;
				return (
					<Fade key={t} at={at}>
						<line x1={tx + 6} y1={ty} x2={LX - 12} y2={y - 12} stroke={INK} strokeWidth={3} />
						<Sx x={LX} y={y} text={t} size={38} color={plug ? TEAL_T : INK} weight={800} at={-1000} />
					</Fade>
				);
			})}
			<PenRing cx={R2.F(FL_N.cx, 400)[0]} cy={R2.F(FL_N.cx, 400)[1]} rx={58} ry={74} at={K2.wool} color={TEAL_S} />
			{/* the neck close-up, from the first frame, joined to the plug by a dashed cone */}
			<line x1={plx + 10} y1={R2.F(FL_N.cx, FL_N.plugTop)[1]} x2={NV.x} y2={NV.y + 20} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
			<line x1={plx + 10} y1={R2.F(FL_N.cx, FL_N.plugBot)[1]} x2={NV.x} y2={NV.y + NV.h * 0.4} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
			<NeckView x={NV.x} y={NV.y} w={NV.w} h={NV.h} />
			<Sx x={NV.x + NV.w} y={NV.y - 14} text="the neck, close up" size={32} color={INK} anchor="end" weight={800} at={-1000} />
			<Sx x={NV.x + 24} y={N.plugTop + 70} text="plug" size={34} color={INK} weight={800} at={-1000} />
			<Sx x={NV.x + NV.w - 24} y={N.surf + 56} text="acid" size={34} color={INK} anchor="end" weight={800} at={-1000} />
			{/* the boundary across the top of the neck; gas crosses it outward */}
			<line x1={N.cx - N.nw / 2 - 40} x2={N.cx + N.nw / 2 + 40} y1={N.plugTop - 22} y2={N.plugTop - 22} stroke={TEAL_S} strokeWidth={6} strokeDasharray="18 12" opacity={prog(f, K2.everything, 14)} />
			<Wisps a={[N.cx - 30, N.surf - 20]} b={[N.cx - 10, NV.y - 40]} at={K2.passes} n={3} spread={40} color={GAS} speed={80} />
			<Tag x={N.cx + N.nw / 2 + 24} y={NV.y + 70} t="gas out" at={K2.passes + 10} color={GAS_T} size={40} />
			<Sx x={N.cx + N.nw / 2 + 24} y={NV.y + 120} text="CO_2(g)" size={36} color={GAS_T} weight={800} at={K2.passes + 20} />
			<Droplets x0={N.cx - N.nw * 0.35} x1={N.cx + N.nw * 0.35} y0={N.surf - 6} y1={N.plugBot + 12} at={K2.droplets} n={7} r={10} />
			<Tag x={NV.x + 24} y={N.surf - 120} t="acid droplets" at={K2.droplets + 6} color={DROP_T} size={36} />
			<TickMark x={N.cx + N.nw / 2 + 60} y={N.plugBot + 40} at={K2.system} s={1.3} color={TEAL_S} />
			<Tag x={N.cx + N.nw / 2 + 20} y={N.plugBot + 110} t="spray kept in" at={K2.system + 6} color={TEAL_T} size={34} />
			<Chip x={LX} y={850} segs={[{t: 'mass lost = mass of CO_2', c: TEAL_T}, {t: ' (if nothing else leaves)', c: INK}]} at={K2.any} size={40} color={TEAL_S} />
			{void K2.define}{void K2.matters}{void K2.open}{void K2.else}
		</SVG>
	);
};

// ---------- 3. a prediction from the equation ----------
const K3 = K('prediction', {next: 'a prediction from', limiting: 'limiting reagent', over: 'Two point zero zero grams over', mol: 'zero point zero two zero zero moles of calcium', one: 'one to one', times: 'Times forty-four', grams: "that's zero point eight eight grams", hyp: 'hypothesis', esc: 'carbon dioxide escapes', nothing: 'nothing else leaves', fall: 'the reading will fall'});
const R3 = rigGeo(1620, 238, 130);
const EQ3: Seg[] = [{t: 'CaCO_3(s)'}, {t: ' + 2HCl(aq) → CaCl_2(aq) + H_2O(l) + '}, {t: 'CO_2(g)', c: GOLD_T}];
export const ScenePrediction: React.FC = () => {
	const f = useCurrentFrame();
	const eqSize = Math.min(44, Math.floor(1040 / (richW(EQ3, 44) / 44)));
	const caW = richW([EQ3[0]], eqSize);
	const gm = {k: 250 / (GLASS_R - GLASSES.box[0])};
	const gh = GLASSES.box[3] * gm.k;
	const glO = 1 - prog(f, K3.hyp - 10, 16);
	return (
		<SVG>
			<Write x={96} y={150} text="A prediction from the equation" at={0} size={60} color={INK} cps={40} />
			{/* the apparatus as a thumbnail */}
			<RigView r={R3} text="" s={{fizz: 1}} />
			{/* plan row 1 and the task */}
			<rect x={96} y={186} width={1470} height={64} rx={14} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
			<Rich x={120} y={230} segs={[{t: '1  question: ', c: NAVY_T}, {t: 'does the mass lost match the CO_2 predicted?'}]} size={34} weight={800} />
			<rect x={96} y={268} width={1470} height={64} rx={14} fill={PAPER} stroke="rgba(60,45,20,0.3)" strokeWidth={3} />
			<Rich x={120} y={312} segs={[{t: 'Task: ', c: AMB_T}, {t: 'Predict the CO_2 from 2.00 g of chips'}]} size={36} weight={800} />
			<GivensCard x={96} y={360} w={620} lines={[[{t: 'm(CaCO_3) = 2.00 g'}], [{t: 'HCl in excess'}], [{t: 'Ca 40.08, C 12.01, O 16.00 g mol^{−1}'}]]} size={34} lh={56} />
			{/* the chips on their watch glass until the hypothesis (left glass only, uniform scale) */}
			<g opacity={glO}>
				<defs><clipPath id="v09g3"><rect x={96} y={640} width={250} height={gh + 10} /></clipPath></defs>
				<g clipPath="url(#v09g3)"><Plate p={GLASSES} x={96} y={645} h={gh} /></g>
				<Sx x={370} y={700} text="2.00 g marble chips" size={36} color={INK} weight={800} at={-1000} />
				<Sx x={370} y={746} text="(calcium carbonate)" size={34} color={INK} weight={700} at={-1000} />
			</g>
			{/* equation and rows */}
			<Rich x={780} y={420} segs={EQ3} size={eqSize} />
			<Chip x={780 + caW / 2} y={442} segs={[{t: 'limiting'}]} at={K3.limiting} size={34} color={TEAL_T} fill="#d6eeee" anchor="middle" />
			<Rich x={780} y={580} segs={[{t: 'n(CaCO_3) = 2.00 ÷ 100.09'}, {t: ' = 0.0200 mol', at: K3.mol}]} size={46} at={K3.over} />
			<Rich x={780} y={670} segs={[{t: 'CaCO_3 : CO_2 = 1 : 1 → '}, {t: 'n(CO_2) = 0.0200 mol', at: K3.one + 20}]} size={46} at={K3.one} />
			<Tag x={1640} y={630} t="1 : 1" at={K3.one} color={TEAL_T} size={44} />
			<Line x={780} y={762} t={`m(CO_2) = 0.0200 × ${MR.CO2}`} at={K3.times} size={46} color={GOLD_T} out={K3.grams} />
			<Framed x={760} y={762} segs={[{t: `m(CO_2) = 0.0200 × ${MR.CO2} = 0.88 g`, c: GOLD_T}]} at={K3.grams} size={46} />
			{/* the hypothesis: plan row 2 with its two conditions */}
			<Write x={96} y={690} text="2  hypothesis" at={K3.hyp} size={44} color={GOLD_T} />
			<Write x={120} y={760} text="1. all the CO_2 leaves" at={K3.esc} size={38} color={GOLD_T} />
			<TickMark x={560} y={746} at={K3.esc + 18} s={1} color={GOLD_S} />
			<Write x={120} y={820} text="2. nothing else leaves" at={K3.nothing} size={38} color={GOLD_T} />
			<TickMark x={560} y={806} at={K3.nothing + 18} s={1} color={GOLD_S} />
			<Chip x={780} y={840} segs={[{t: 'prediction: mass falls by 0.88 g'}]} at={K3.fall} size={44} color={GOLD_T} fill="#fbf3d9" dashed />
			{void K3.next}{void M}{void dur}
		</SVG>
	);
};

// ---------- 4. the method ----------
const K4 = K('method', {weigh: 'Weigh the flask', chips: 'weigh the chips separately', total: 'starting total', why: 'Why not just', moment: 'the moment they land', first: 'first reading would already', tip: 'tip in the chips', plug: 'replace the plug', record: 'record the mass', headings: 'in the headings', keep: 'Keep going', constant: "That's constant mass", detect: "can't detect"});
const R4 = rigGeo(60, 530, 380);
/** The bench to the right of the balance, where the flask waits; its line is the balance's foot level. */
const BENCH = {fx: 610, y: 905};
export const SceneMethod: React.FC = () => {
	const f = useCurrentFrame();
	// The chips go in with the plug out: the flask goes onto the pan, the plug is lifted out and held aside, the chips are
	// tipped into the open neck, the plug goes back, and only then is the (already falling) reading recorded.
	const tip = K4.tip;
	const chipsEnd = tip + 56;
	const back0 = Math.max(K4.plug + 8, chipsEnd + 2), back1 = back0 + 16;
	// flask position: bench -> pan (weigh) -> bench (chips weighed) -> pan (chips added)
	const onPan = kf(f, [[K4.weigh, 0], [K4.weigh + 20, 1], [K4.chips, 1], [K4.chips + 20, 0], [tip - 14, 0], [tip + 6, 1]]);
	const fx = lerp(BENCH.fx, R4.fx, onPan), fy = lerp(BENCH.y - R4.fh, R4.fy, onPan);
	const lift = Math.sin(Math.PI * onPan) * 60;
	// the plug: lifted out and held aside once the flask is on the pan, back in on "replace the plug"
	const plugOut = kf(f, [[tip + 6, 0], [tip + 24, 1], [back0, 1], [back1, 0]]);
	// watch glass of chips: slides in onto the pan, then rises over the open neck, tilts and empties
	const gK = 240 / (GLASS_R - GLASSES.box[0]);
	const gh = GLASSES.box[3] * gK, gw = 240;
	const gIn = kf(f, [[K4.chips + 14, 0], [K4.chips + 34, 1]]);
	const gPour = kf(f, [[tip + 18, 0], [tip + 34, 1]]);
	const [mx, my] = R4.F(FL_N.cx, FL_N.rim);
	const pan = R4.g.pan;
	let gxp = lerp(pan[0] + 260, pan[0] - gw / 2, gIn), gyp = pan[1] + 10 - gh;
	gxp = lerp(gxp, mx + 34, gPour); gyp = lerp(gyp, my - gh + 4, gPour);
	const tilt = kf(f, [[tip + 30, 0], [tip + 42, -30]]);
	const glassO = prog(f, K4.chips + 10, 10) * (1 - prog(f, tip + 48, 12));
	const chipsIn = prog(f, tip + 38, 18);
	const fizz = prog(f, tip + 52, 14);
	// the display: empty, the flask, empty, the chips; blank while the plug is out (the plug is off the pan); then the
	// plugged flask with chips, whose reading has already fallen (first value 150.58 g at 4 s, the crossed reading)
	const tRun = Math.max(0, (f - back1) / ((K4.headings - back1) / 30));
	const blank = f >= tip + 4 && f < back1;
	const disp = f < K4.weigh + 16 ? 0 : f < K4.chips + 8 ? M.flask : f < K4.chips + 30 ? 0 : f < tip + 4 ? M.chips : massAt(Math.min(30, 4 + Math.floor(tRun / 2) * 2));
	const rowsAt = (i: number) => (i === 0 ? K4.headings + 10 : K4.headings + 24);
	const PX = 860;
	const WY = 540;
	return (
		<SVG>
			<Write x={96} y={150} text="The method" at={0} size={60} color={INK} cps={40} />
			<RigView r={R4} text={blank ? '' : rd(disp)} s={{}} />
			<line x1={590} x2={850} y1={BENCH.y} y2={BENCH.y} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={1 - prog(f, tip + 6, 12)} />
			<g transform={`translate(0,${-lift})`}><OpenFlask fx={fx} fy={fy} fh={R4.fh} s={{spent: 1 - fizz, fizz}} out={plugOut} /></g>
			{/* the chips falling into the flask, by code */}
			{chipsIn > 0.01 && chipsIn < 0.99 ? [0, 1, 2, 3, 4].map(i => <ChipBit key={i} x={lerp(mx - 22 + i * 7, mx - 20 + i * 10, chipsIn)} y={lerp(my - 10, R4.F(FL_N.cx, 1150)[1], Math.min(1, chipsIn * (1 + i * 0.12)))} s={1} rot={i * 50 + f * 3} />) : null}
			<g opacity={glassO}>
				<defs><clipPath id="v09g4"><rect x={gxp - 4} y={gyp - 20} width={gw + 8} height={gh + 30} /></clipPath></defs>
				<g transform={`rotate(${tilt},${gxp},${gyp + gh / 2})`}>
					<g clipPath="url(#v09g4)"><Plate p={GLASSES} x={gxp} y={gyp} h={gh} /></g>
				</g>
			</g>
			{/* the plan board */}
			<rect x={PX} y={186} width={964} height={250} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
			<Rich x={PX + 24} y={236} segs={[{t: '1  question: ', c: NAVY_T}, {t: 'mass lost = CO_2 predicted?'}]} size={34} />
			<Rich x={PX + 24} y={290} segs={[{t: '2  prediction: ', c: GOLD_T}, {t: 'mass falls by 0.88 g', c: GOLD_T}]} size={34} />
			<rect x={PX + 10} y={306} width={944} height={56} rx={10} fill="#fbefd9" />
			<Rich x={PX + 24} y={346} segs={[{t: '3  method: ', c: AMB_T}, {t: 'weigh separately, add, weigh every 30 s'}]} size={34} />
			<Rich x={PX + 24} y={404} segs={[{t: '4  record: ', c: TEAL_T}, {t: 'a table of time and mass, units in headings'}]} size={34} at={K4.headings} />
			<Sx x={PX + 4} y={474} text="safety: eye protection; dilute acid; small amounts;" size={28} color={INK} weight={700} at={-1000} />
			<Sx x={PX + 4} y={508} text="plug stops spray; teacher-approved method" size={28} color={INK} weight={700} at={-1000} />
			{/* the weighings, filled as each is read; the start is their sum */}
			<Rich x={PX} y={WY + 40} segs={[{t: 'flask + acid + plug: '}, {t: f < K4.weigh + 16 ? '? g' : `${M.flask.toFixed(2)} g`, c: AMB_T}]} size={38} />
			<Rich x={PX} y={WY + 92} segs={[{t: 'chips: '}, {t: f < K4.chips + 34 ? '? g' : `${M.chips.toFixed(2)} g`, c: AMB_T}]} size={38} />
			<Rich x={PX} y={WY + 160} segs={[{t: 'start: ? g'}]} size={38} out={K4.total} />
			<Framed x={PX} y={WY + 160} segs={[{t: `${M.flask.toFixed(2)} + ${M.chips.toFixed(2)} = ${M.start.toFixed(2)} g`, c: AMB_T}]} at={K4.total} size={40} />
			<Tag x={PX + 300} y={WY + 92} t="add, don't read after" at={K4.total + 16} color={AMB_T} size={34} />
			<Readout x={1500} y={WY - 6} w={290} text="150.58 g?" color={INK} frame={INK} at={K4.first} size={48} label="" />
			<g opacity={prog(f, K4.first + 20, 1)}><path d={`M1508,${WY + 50} L1782,${WY + 42}`} stroke={RED_T} strokeWidth={7} strokeLinecap="round" /></g>
			<Tag x={1500} y={WY + 110} t="read after adding:" at={K4.first + 10} color={RED_T} size={32} />
			<Tag x={1500} y={WY + 148} t="gas already gone" at={K4.first + 24} color={RED_T} size={36} />
			{/* the results table */}
			<ResultsTable x={PX} y={736} rows={run1Rows(rowsAt).slice(0, 2)} colW={[150, 200, 250]} size={34} rh={54} at={K4.headings} lit={f > K4.headings + 24 ? 1 : 0} />
			<PenRing cx={PX + 300} cy={769} rx={290} ry={30} at={K4.headings + 30} color={NAVY_T} />
			<Fade at={K4.constant}>
				<Sx x={1490} y={790} text="constant mass:" size={36} color={TEAL_T} weight={800} at={-1000} />
				<Sx x={1490} y={834} text="3 equal readings" size={34} color={TEAL_T} weight={800} at={-1000} />
				<Sx x={1490} y={874} text="in a row" size={34} color={TEAL_T} weight={800} at={-1000} />
			</Fade>
			<Tag x={1490} y={922} t="no more loss we can detect" at={K4.detect} color={TEAL_T} size={30} />
			{void K4.why}{void K4.moment}{void K4.record}{void K4.keep}{void balGeo}{void PenArrow}{void Droplets}{void GAS}{void Illus}
		</SVG>
	);
};

// ---------- 5. the graph levels off ----------
const K5 = K('graph', {plot: 'Plot mass', fast: 'falls fast at first', slowly: 'more slowly', levels: 'levels off', grams: ['grams', 1], nochips: 'No chips are left', confirms: 'which confirms', reagent: 'limiting reagent', lost: 'So the mass lost', minus: 'minus one hundred', which: 'which is zero point eight two'});
const R5 = rigGeo(40, 680, 240);
const G5 = graphG(600, 250, 720, 380);
export const SceneGraph: React.FC = () => {
	const f = useCurrentFrame();
	const t0 = 24, t1 = K5.grams;
	const t = 270 * clamp01((f - t0) / (t1 - t0));
	const reading = massAt(Math.floor(t / 2) * 2);
	const loss = M.start - reading;
	const step = Math.min(9, Math.floor(t / 30));
	const ptAt = (i: number) => Math.round(t0 + ((i * 30) / 270) * (t1 - t0));
	const spent = prog(f, K5.nochips, 20);
	const floor = R5.F(FL_N.cx, 1150);
	const barX0 = 40, barW = 360, barY = 330;
	const lossW = (loss / 1.0) * barW;
	return (
		<SVG>
			<Write x={96} y={150} text="Plot mass against time" at={0} size={60} color={INK} cps={40} />
			{/* the live "CO2 lost" readout and its bar towards the gold predicted mark */}
			<Readout x={barX0} y={190} w={barW} text={`${loss.toFixed(2)} g`} color={TEAL_T} frame={TEAL_S} size={54} label="" />
			<Sx x={barX0 + barW - 20} y={250} text="CO_2 lost" size={34} color={TEAL_T} anchor="end" weight={800} at={-1000} />
			<rect x={barX0} y={barY} width={barW} height={34} rx={8} fill={PAPER} stroke={INK} strokeWidth={3} />
			<rect x={barX0} y={barY} width={Math.max(2, lossW)} height={34} rx={8} fill="#bfe3df" stroke={TEAL_S} strokeWidth={3} />
			<line x1={barX0 + 0.88 * barW} x2={barX0 + 0.88 * barW} y1={barY - 14} y2={barY + 48} stroke={GOLD_S} strokeWidth={5} strokeDasharray="10 6" />
			<Sx x={barX0} y={barY + 84} text="predicted 0.88 g" size={30} color={GOLD_T} weight={800} at={-1000} />
			<RigView r={R5} text={rd(reading)} s={{fizz: 1 - spent, spent}} />
			<PenRing cx={floor[0]} cy={floor[1]} rx={120} ry={34} at={K5.nochips + 10} color={TEAL_S} />
			<PenRing cx={floor[0]} cy={floor[1]} rx={132} ry={40} at={K5.reagent} color={TEAL_S} seed={7} />
			<TickMark x={58} y={434} at={K5.nochips + 20} s={1.1} color={TEAL_S} />
			<Sx x={86} y={446} text="no chips left:" size={32} color={TEAL_T} weight={800} at={K5.nochips + 20} />
			<Sx x={40} y={484} text="limiting reagent used up" size={32} color={TEAL_T} weight={800} at={K5.nochips + 30} />
			{/* the graph, its points from the table, the curve through them */}
			<Sx x={G5.x - 16} y={G5.y - 22} text="mass (g)" size={32} color={INK} weight={800} anchor="middle" at={-1000} />
			<CAxes g={G5} at={-1000} xLabel="time (s)" yLabel="" xTicks={[0, 60, 120, 180, 240]} yTicks={[149.8, 150.0, 150.2, 150.4, 150.6]} fy={n => n.toFixed(1)} grid={{dx: 30, dy: 0.1}} size={30} />
			<CPts g={G5} pts={RUN1.map(([x, y], i) => ({x, y, at: ptAt(i), color: INK}))} r={10} />
			<RunCurve g={G5} tUp={t} />
			<CSeg g={G5} a={[0, M.end]} b={[270, M.end]} at={K5.levels} color={TEAL_T} width={4} dash="12 8" />
			<Sx x={gx(G5, 270)} y={gy(G5, M.end) - 16} text="constant mass" size={32} color={TEAL_T} anchor="end" weight={800} at={K5.levels + 10} />
			<Tag x={gx(G5, 200)} y={gy(G5, M.end) - 64} t="flat" at={K5.levels + 16} color={TEAL_T} size={40} />
			<Tag x={gx(G5, 60)} y={gy(G5, 150.55)} t="steep: fizzing hard" at={K5.fast} color={TEAL_T} size={38} />
			<PenArrow a={[gx(G5, 58), gy(G5, 150.5)]} b={[gx(G5, 34), gy(G5, 150.36)]} at={K5.fast + 10} color={TEAL_T} bend={0.3} />
			<Scrubber x0={G5.x} x1={G5.x + G5.w} y={770} t={t} />
			<Sx x={G5.x + G5.w + 40} y={782} text={`${Math.round(t)} s`} size={36} color={INK} weight={800} at={-1000} />
			<Illus x={G5.x + G5.w} y={232} anchor="end" />
			{/* the table, its live row lit */}
			<ResultsTable x={1384} y={190} rows={run1Rows(ptAt)} colW={[116, 140, 190]} size={30} rh={46} lit={f >= t0 && f < t1 + 30 ? step : -1} />
			{/* mass lost */}
			<Line x={600} y={900} t="mass lost = 150.62 − 149.80" at={K5.lost} size={46} color={TEAL_T} out={K5.which} />
			<Framed x={580} y={900} segs={[{t: 'mass lost = 150.62 − 149.80 = 0.82 g', c: TEAL_T}]} at={K5.which} size={46} />
			<Tag x={1490} y={900} t="predicted 0.88" at={K5.which + 16} color={GOLD_T} size={38} />
			{void K5.plot}{void K5.slowly}{void K5.confirms}{void K5.minus}{void smoothMass}{void balGeo}
		</SVG>
	);
};

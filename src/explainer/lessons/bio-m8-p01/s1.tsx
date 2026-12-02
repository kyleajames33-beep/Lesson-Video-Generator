// P8-01 Biology scenes 1 to 6: the hook (opens on bio-m8-b02's real final frame, the notes board; fur and blubber, then
// the wrapped and bare flasks cooling with live readouts), how fur insulates and the model map, aim and variables, set-up
// and the control (a coded cylinder pour, the wrap wiping on, the lid and probe dropping into place), the same-start
// prediction and its answer (60 and 45 °C, each flask timed from its own 45.0 reading) and taking readings into the table.
import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame} from 'remotion';
import {SceneNotes as B02Notes} from '../bio-m8-b02/s3';
import {
	AMBER, AMBER_INK, BLUE, Bench, CARD, Chip, Clock, Countdown, DrawPath, EDGE, Flask, GREENC, GTag, INK, INK_SOFT, ItemCard, ON, PenLink, Pic, PicH, PlateAt, Readout, Ring, SideHeat, StepRail, StillAir, Svg, Sx, T, TEAL, Title, VIOLET,
	WATER, Watch, connectorAt, flaskPt, flaskTop, lerp, mw, prog, pulse, readoutAt, scribbleEllipse, smooth, vis,
} from './parts';
import type {P2} from './parts';
import {CYL, FL, PL} from './assets';
import {BARE, K, KB, KW, TIMES, WRAP, cue, hold, t1, temp} from './common';

const PAPER = '#f6f1e7';
const ramp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));

// ---------- 1. hook ----------
const K1 = K('hook', {fur: 'Fur and blubber', live: 'live animals', wrap: 'wrap a flask', bare: 'another bare', after: 'After twenty', twice: 'twice as', tell: 'tell you'});
const HK = {k: 0.34, base: 820, xb: 860, xw: 1260};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const mv = smooth(prog(f, K1.wrap - 10, 26));
	const dim = 1 - 0.55 * prog(f, K1.live, 14);
	const kh = lerp(560, 300, mv), kcx = lerp(560, 250, mv), kcy = lerp(560, 380, mv);
	const sw = lerp(700, 330, mv), scx = lerp(1300, 250, mv), scy = lerp(600, 720, mv);
	const sh = (sw * (PL.seal.box[3] - PL.seal.box[1])) / (PL.seal.box[2] - PL.seal.box[0]);
	const t = 20 * smooth(ramp(f, K1.after, K1.twice - 4));
	const run = f >= K1.after;
	const wIn = prog(f, K1.wrap, 16), bIn = prog(f, K1.bare, 16);
	const [rbx, rby] = readoutAt(HK.xb, HK.base, HK.k), [rwx, rwy] = readoutAt(HK.xw, HK.base, HK.k);
	return (
		<>
			<Svg>
				<g opacity={prog(f, 2, 14)}>
					<Title text="What can a flask tell you about an animal?" at={K1.tell} />
					<Chip x={96} y={150} text="claim: insulation slows heat loss" size={44} color="#8d857a" fill="#f1eee7" ink={INK} at={K1.fur} />
					<g opacity={dim}>
						<PicH p={PL.koala} cx={kcx} cy={kcy} h={kh} />
						<Pic p={PL.seal} cx={scx} cy={scy} w={sw} />
					</g>
					<GTag x={kcx} y={kcy + kh / 2 + 6} text="fur" size={44} anchor="middle" />
					<GTag x={scx} y={scy + sh / 2 + 6} text="blubber" size={44} anchor="middle" />
					<GTag x={960} y={866} text="not on animals" size={44} anchor="middle" at={K1.live} out={K1.wrap} />
					<Bench x={620} w={880} y={HK.base} />
					<g opacity={wIn} transform={`translate(0,${(1 - smooth(wIn)) * 40})`}>
						<Flask x={HK.xw} base={HK.base} k={HK.k} id="p01-h-w" wrap={1} />
						<Readout x={rwx} y={rwy} text={`${t1(run ? temp(KW, t) : 45)} °C`} lead={connectorAt(HK.xw, HK.base, HK.k)} />
					</g>
					<g opacity={bIn} transform={`translate(0,${(1 - smooth(bIn)) * 40})`}>
						<Flask x={HK.xb} base={HK.base} k={HK.k} id="p01-h-b" />
						<Readout x={rbx} y={rby} text={`${t1(run ? temp(KB, t) : 45)} °C`} lead={connectorAt(HK.xb, HK.base, HK.k)} glow={pulse(f, K1.twice, 30)} />
					</g>
					<SideHeat x={HK.xb} base={HK.base} k={HK.k} at={K1.after} n={3} len={90} />
					<SideHeat x={HK.xw} base={HK.base} k={HK.k} at={K1.after} n={2} len={46} />
					<Clock x={1560} y={480} t={t} at={K1.after - 6} label="sped up" labelSize={44} />
					<Chip x={HK.xb} y={846} text="cooled about twice as much" size={44} color={AMBER_INK} ink={INK} anchor="middle" at={K1.twice} />
					<GTag x={1824} y={160} text="example data" size={44} anchor="end" at={K1.after} />
				</g>
			</Svg>
			{/* bio-m8-b02's real last frame (its key-notes board), held and dissolved into this board */}
			{f < 24 ? <AbsoluteFill style={{background: PAPER, opacity: 1 - prog(f, 4, 18)}}><Freeze frame={1500}><B02Notes /></Freeze></AbsoluteFill> : null}
		</>
	);
};

// ---------- 2. how fur insulates, and the model ----------
const K2 = K('insulation-model', {recall: 'Recall that', still: ['still air', 1], passes: 'passes heat', leaves: 'heat leaves', model: 'A model', flask: 'flask of warm', wool: 'cotton wool', traps: 'traps still air'});
const M2 = {kcx: 330, kcy: 560, kh: 520, mx: 790, my: 600, mr: 160, k: 0.2, base: 930, xb: 1240, xw: 1560};
export const SceneModel: React.FC = () => {
	const f = useCurrentFrame();
	const kk = M2.kh / (PL.koala.box[3] - PL.koala.box[1]);
	const kx = (u: number) => M2.kcx + (u - (PL.koala.box[0] + PL.koala.box[2]) / 2) * kk, ky = (v: number) => M2.kcy + (v - (PL.koala.box[1] + PL.koala.box[3]) / 2) * kk;
	const fur: P2 = [kx(FL.fur[0]), ky(FL.fur[1])];
	const Pb = flaskPt(M2.xb, M2.base, M2.k), Pw = flaskPt(M2.xw, M2.base, M2.k);
	const wool = Pw(FL.woolPt[0], FL.woolPt[1]);
	const lidB = Pb(1000, 560);
	const row = (y: number, a: string, b: string, at: number) => (
		<g opacity={prog(f, at, 12)}>
			<T x={1134} y={y} w={300} text={a} size={40} color={INK} />
			<Sx x={1452} y={y} text="→" size={40} color={INK_SOFT} weight={800} at={ON} />
			<T x={1500} y={y} w={310} text={b} size={40} color={BLUE} />
		</g>
	);
	return (
		<Svg>
			<Title text="How fur insulates, and the model" />
			<GTag x={1824} y={66} text="How do endotherms regulate body temperature?" size={30} anchor="end" />
			<PicH p={PL.koala} cx={M2.kcx} cy={M2.kcy} h={M2.kh} />
			<DrawPath d={`M${fur[0]},${fur[1]} L${M2.mx - M2.mr * 0.8},${M2.my + M2.mr * 0.6}`} at={ON} dur={1} color={INK_SOFT} width={3} dash="8 6" />
			<circle cx={fur[0]} cy={fur[1]} r={22} fill="none" stroke={INK_SOFT} strokeWidth={4} />
			<StillAir cx={M2.mx} cy={M2.my} r={M2.mr} id="p01-s2-mag" crop={{p: PL.koala, u: FL.fur[0], v: FL.fur[1], k: 1.3}} dots={ON} dotPulse={K2.still} arrows={K2.recall} slow={K2.passes} />
			<Sx x={M2.mx} y={M2.my - M2.mr - 22} text="fur, magnified" size={34} color={INK_SOFT} anchor="middle" hand at={ON} />
			<T x={640} y={826} w={560} text="still air: passes heat slowly" size={42} color={WATER} at={K2.still} />
			<T x={640} y={880} w={560} text="so heat leaves more slowly" size={38} color={INK} at={K2.leaves} />
			<rect x={1110} y={170} width={714} height={f >= K2.wool ? 440 : f >= K2.flask ? 330 : f >= K2.model ? 200 : 100} rx={20} fill={CARD} stroke={BLUE} strokeWidth={3.5} />
			<Sx x={1134} y={226} text="real" size={40} color={INK} hand weight={700} at={ON} />
			<Sx x={1500} y={226} text="model" size={40} color={BLUE} hand weight={700} at={ON} />
			<line x1={1130} x2={1804} y1={248} y2={248} stroke={EDGE} strokeWidth={2.5} />
			{row(420, 'body (makes heat)', 'flask of warm water', K2.flask)}
			{row(540, 'fur', 'cotton wool layer', K2.wool)}
			<T x={1134} y={300} w={670} text="model: a simpler object that stands in for the real thing" size={34} color={INK} at={K2.model} />
			<Bench x={1100} w={724} y={M2.base} />
			<Flask x={M2.xb} base={M2.base} k={M2.k} id="p01-s2-b" />
			<Flask x={M2.xw} base={M2.base} k={M2.k} id="p01-s2-w" wrap={1} />
			<PenLink a={[kx(1060), ky(430)]} b={[1126, 404]} at={K2.flask} bow={-40} />
			<PenLink a={[1560, 444]} b={[lidB[0] - 30, lidB[1] - 10]} at={K2.flask + 14} bow={40} color={BLUE} />
			<PenLink a={[M2.mx + M2.mr, M2.my + 40]} b={[1126, 526]} at={K2.wool} bow={20} />
			<PenLink a={[1640, 556]} b={[wool[0], wool[1]]} at={K2.wool + 14} bow={30} color={BLUE} />
			<StillAir cx={1752} cy={800} r={64} id="p01-s2-wool" mode="wool" o={prog(f, K2.traps, 14)} crop={{p: PL.wrap, u: FL.woolPt[0], v: FL.woolPt[1], k: 0.9}} dots={K2.traps} />
			<StepRail cur={0} />
			{void VIOLET}{void TEAL}
		</Svg>
	);
};

// ---------- 3. aim and variables ----------
const K3 = K('aim-variables', {aim: 'The aim', iv: 'independent variable', ins: 'is insulation', dv: 'dependent variable', drop: 'temperature drop', keep: 'Keep everything', type: 'flask type', vol: 'volume of water', start: 'starting temperature', place: 'place in'});
export const B3 = {k: 0.36, base: 880, xb: 330, xw: 760};
/** The bench pair with 45.0 readouts (scene 3 layout, reused). */
export const PairBench: React.FC<{id: string; bt?: string; wt?: string; geo?: {k: number; base: number; xb: number; xw: number}; glowB?: number; glowW?: number}> = ({id, bt = '45.0 °C', wt = '45.0 °C', geo = B3, glowB = 0, glowW = 0}) => {
	const [rbx, rby] = readoutAt(geo.xb, geo.base, geo.k), [rwx, rwy] = readoutAt(geo.xw, geo.base, geo.k);
	return (
		<g>
			<Bench x={geo.xb - 230} w={geo.xw - geo.xb + 460} y={geo.base} />
			<Flask x={geo.xb} base={geo.base} k={geo.k} id={id + '-b'} />
			<Flask x={geo.xw} base={geo.base} k={geo.k} id={id + '-w'} wrap={1} />
			<Readout x={rbx} y={rby} text={bt} lead={connectorAt(geo.xb, geo.base, geo.k)} glow={glowB} />
			<Readout x={rwx} y={rwy} text={wt} lead={connectorAt(geo.xw, geo.base, geo.k)} glow={glowW} />
		</g>
	);
};
export const SceneAim: React.FC = () => {
	const f = useCurrentFrame();
	const row = (y: number, h: number, head: string, color: string, at: number) => {
		const L = prog(f, at, 12);
		return <g><rect x={1110} y={y} width={714} height={h} rx={16} fill={CARD} stroke={L > 0.5 ? color : EDGE} strokeWidth={L > 0.5 ? 4 : 3} strokeDasharray={L > 0.5 ? undefined : '10 8'} /><Sx x={1132} y={y + 42} text={head} size={34} color={L > 0.5 ? color : INK_SOFT} hand at={ON} /></g>;
	};
	const Pw = flaskPt(B3.xw, B3.base, B3.k);
	const [rbx, rby] = readoutAt(B3.xb, B3.base, B3.k);
	const dropV = prog(f, K3.drop, 12);
	return (
		<Svg>
			<Title text="Plan: aim and variables" />
			<PairBench id="p01-s3" />
			<rect x={1110} y={170} width={714} height={176} rx={16} fill="#fffaf0" stroke={BLUE} strokeWidth={3} />
			<Sx x={1132} y={214} text="Aim" size={36} color={BLUE} hand at={ON} />
			<T x={1132} y={262} w={670} text="how does an insulating layer affect the rate of heat loss from a model body?" size={38} at={K3.aim} />
			{row(358, 120, 'independent', VIOLET, K3.iv)}
			<T x={1132} y={452} w={670} text="insulation (wrapped / bare)" size={42} color={VIOLET} at={K3.ins} />
			{row(490, 120, 'dependent', AMBER_INK, K3.dv)}
			<T x={1132} y={584} w={670} text="temperature drop in 20 min (°C)" size={42} color={AMBER_INK} at={K3.drop} />
			{row(622, 112 + 44 * Math.max(0, [K3.type, K3.vol, K3.start, K3.place, K3.place + 30].filter(a => f >= a).length), 'controlled', GREENC, K3.keep)}
			{/* the list card sits below the row's "controlled" heading and arrives with "Keep everything" (it was an empty box covering the heading) */}
			<g opacity={prog(f, K3.keep, 12)}><ItemCard x={1112} y={672} w={700} size={36} gap={4} faint={0} titleColor={GREENC} items={[
				{t: 'same flask type (250 mL conical)', at: K3.type},
				{t: 'same volume (150 mL)', at: K3.vol},
				{t: 'same starting temperature (45.0 °C)', at: K3.start},
				{t: 'same place in the room', at: K3.place},
				{t: 'same lid, same day', at: K3.place + 30},
			]} /></g>
			<PenLink a={[1110, 430]} b={Pw(700, 1250)} at={K3.ins} bow={-90} color={VIOLET} />
			{dropV > 0.01 ? <g opacity={dropV}><path d={`M${rbx + 150},${rby - 30} L${rbx + 150},${rby + 34} M${rbx + 136},${rby + 18} L${rbx + 150},${rby + 36} L${rbx + 164},${rby + 18}`} fill="none" stroke={AMBER_INK} strokeWidth={6} strokeLinecap="round" /></g> : null}
			<StepRail cur={1} />
		</Svg>
	);
};

// ---------- 4. set-up and the control ----------
const K4 = K('setup-control', {control: 'is the control', comparison: 'the comparison', measure: 'Measure a', wrap: 'Wrap one', lid: 'card lid', evap: 'evaporation', probe: 'temperature probe', through: 'goes through', into: 'into the water'});
const S4 = {k: 0.4, base: 880, xb: 600, xw: 950, ck: 0.26, cx: 200};
/** Pour schedule (frames), stretched to fit between "Measure a" and "Wrap one". */
const pourPlan = (m: number, w: number) => {
	const s = Math.max(0.6, (w - m) / 227);
	const at = (d: number) => m + Math.round(d * s);
	return {fill: [at(0), at(34)], tilt1: [at(34), at(66)], pour1: [at(66), at(96)], back1: [at(96), at(120)], refill: [at(120), at(142)], tilt2: [at(142), at(172)], pour2: [at(172), at(200)], back2: [at(200), at(222)]};
};
export const SceneSetup: React.FC = () => {
	const f = useCurrentFrame();
	const pp = pourPlan(K4.measure, K4.wrap);
	const R = (a: number[]) => smooth(ramp(f, a[0], a[1]));
	const C = flaskPt(S4.cx, S4.base, S4.ck);
	// cylinder plate drawn at home (base centre at (cx, base)); the group moves its lip to the target and tilts about it
	const lipHome = C(...CYL.lip);
	const nb = flaskPt(S4.xb, S4.base, S4.k)(1000, FL.neck.top), nw = flaskPt(S4.xw, S4.base, S4.k)(1000, FL.neck.top);
	const tB: P2 = [nb[0] - 34, nb[1] - 46], tW: P2 = [nw[0] - 34, nw[1] - 46];
	const out1 = R(pp.tilt1) - R(pp.back1), out2 = R(pp.tilt2) - R(pp.back2);
	const tgt = f < pp.refill[0] ? tB : tW;
	const u = f < pp.refill[0] ? out1 : out2;
	const lx = lerp(lipHome[0], tgt[0], u), ly = lerp(lipHome[1], tgt[1], u), ang = 112 * u;
	const level = R(pp.fill) - R(pp.pour1) + R(pp.refill) - R(pp.pour2);
	const lv = CYL.floor - (CYL.floor - 700) * Math.max(0, level);
	const streamOn = (f >= pp.pour1[0] && f < pp.pour1[1]) || (f >= pp.pour2[0] && f < pp.pour2[1]);
	const sTarget = f < pp.refill[0] ? nb : nw;
	const tintB = R(pp.pour1);
	const tintW = R(pp.pour2);
	const lidV = prog(f, K4.lid, 18), probeV = prog(f, K4.probe, 20);
	const [rbx, rby] = readoutAt(S4.xb, S4.base, S4.k), [rwx, rwy] = readoutAt(S4.xw, S4.base, S4.k);
	const lidB = flaskPt(S4.xb, S4.base, S4.k)(1000, 556), lidW = flaskPt(S4.xw, S4.base, S4.k)(1000, 556);
	const tipB = flaskPt(S4.xb, S4.base, S4.k)(1000, 1300);
	const thumbs = prog(f, K4.through, 14);
	return (
		<Svg>
			<Title text="Set up, and the control" />
			<Bench x={96} w={1000} y={S4.base} />
			<Flask x={S4.xb} base={S4.base} k={S4.k} id="p01-s4-b" open lid={lidV} probe={probeV} tint={tintB} />
			<Flask x={S4.xw} base={S4.base} k={S4.k} id="p01-s4-w" open lid={lidV} probe={probeV} tint={tintW} wrap={prog(f, K4.wrap, 40)} />
			{/* the measuring cylinder: fill, then a coded tilt over each flask (no hands) */}
			<g transform={`translate(${lx},${ly}) rotate(${ang}) translate(${-lipHome[0]},${-lipHome[1]})`}>
				<PlateAt p={PL.cyl} x={S4.cx} y={S4.base} k={S4.ck} u0={CYL.base[0]} v0={CYL.base[1]} />
				{level > 0.01 ? <rect x={C(CYL.bore[0], 0)[0]} y={C(0, lv)[1]} width={(CYL.bore[1] - CYL.bore[0]) * S4.ck} height={(CYL.floor - lv) * S4.ck} fill="#9fcbe6" opacity={0.6} /> : null}
			</g>
			{streamOn ? <path d={`M${lx},${ly} Q${lx + 30},${ly + 10} ${sTarget[0]},${sTarget[1] + 50}`} fill="none" stroke={WATER} strokeWidth={9} strokeDasharray="16 8" strokeDashoffset={-f * 3} strokeLinecap="round" opacity={0.8} /> : null}
			<Chip x={280} y={560} text="150 mL" size={40} color={WATER} ink={INK} at={pp.fill[0] + 20} out={pp.back2[1] + 20} />
			<GTag x={96} y={170} text="same volume each (sped up)" size={30} at={pp.refill[0]} out={K4.lid} />
			<Chip x={S4.xb} y={300} text="control: the comparison" size={36} color={GREENC} ink={INK} anchor="middle" at={K4.comparison} out={K4.measure + 10} />
			<GTag x={S4.xw} y={300} text="even layer, kept dry" size={30} anchor="middle" at={K4.wrap + 30} out={K4.lid} />
			<Ring cx={lidB[0]} cy={lidB[1]} rx={110} ry={30} at={K4.lid + 14} out={K4.probe} color={TEAL} />
			<Ring cx={lidW[0]} cy={lidW[1]} rx={110} ry={30} at={K4.lid + 20} out={K4.probe} color={TEAL} seed={5} />
			<Readout x={rbx} y={rby} text="45.0 °C" lead={connectorAt(S4.xb, S4.base, S4.k)} at={K4.probe + 24} />
			<Readout x={rwx} y={rwy} text="45.0 °C" lead={connectorAt(S4.xw, S4.base, S4.k)} at={K4.probe + 30} />
			<g opacity={vis(f, K4.probe + 10, K4.through + 50, 10)}>
				<circle cx={tipB[0]} cy={tipB[1] + 30} r={22} fill="none" stroke={AMBER_INK} strokeWidth={5} />
			</g>
			<ItemCard x={1130} y={170} w={694} title="set up" size={38} gap={12} faint={0} items={[
				{t: 'control: bare flask (no insulation)', at: K4.control, color: GREENC},
				{t: '150 mL in each, by measuring cylinder', at: K4.measure},
				{t: 'even layer of cotton wool on one', at: K4.wrap, color: VIOLET},
				{t: 'same card lid: similar evaporation', at: K4.lid},
				{t: "probe: measures the water's temperature", at: K4.probe, sub: 'or a spirit thermometer, read at eye level'},
			]} />
			<g opacity={thumbs}>
				<PicH p={PL.sun} cx={1240} cy={830} h={96} />
				<PicH p={PL.heater} cx={1380} cy={830} h={96} />
				<rect x={1470} y={784} width={92} height={92} rx={6} fill="#eaf3f8" stroke={INK_SOFT} strokeWidth={4} />
				<line x1={1516} x2={1516} y1={784} y2={876} stroke={INK_SOFT} strokeWidth={3} /><line x1={1470} x2={1562} y1={830} y2={830} stroke={INK_SOFT} strokeWidth={3} />
				{[1240, 1380, 1516].map((x, i) => <DrawPath key={i} d={`M${x - 46},${788} L${x + 46},${874} M${x + 46},${788} L${x - 46},${874}`} at={K4.through + 10 + i * 6} dur={10} color="#8d857a" width={6} />)}
				<Sx x={1192} y={922} text="away from draughts and heat" size={30} color={INK} hand at={ON} />
			</g>
			<StepRail cur={2} />
			{void AMBER}{void scribbleEllipse}
		</Svg>
	);
};

// ---------- 5a and 5b. why the same start (the prediction, then the answer, on one continuous board) ----------
const K5P = K('same-start-prediction', {room: 'In a room', ask: 'or at forty five'});
const K5 = K('same-start', {hotter: 'The hotter', diff: 'difference', start: 'start timing', reads: 'reads forty five', oh: 'point oh'});
const S5 = {k: 0.3, base: 840, xa: 430, xb: 860};
/** The board both halves draw. `answer` false: question, Predict chip and the countdown only (nothing answer-bearing).
 *  `answer` true: the question shows from the first frame (as the prediction scene ended), then the answer on its cues. */
const SameStartBoard: React.FC<{answer: boolean}> = ({answer}) => {
	const f = useCurrentFrame();
	const A = answer ? K5 : {hotter: 1e9, diff: 1e9, start: 1e9, reads: 1e9, oh: 1e9};
	const h = hold('same-start-prediction');
	const swap = prog(f, A.start, 40);
	const [rax, ray] = readoutAt(S5.xa, S5.base, S5.k), [rbx, rby] = readoutAt(S5.xb, S5.base, S5.k);
	// after "start timing": left becomes the wrapped flask, each readout falls to 45.0 on its own spoken cue
	const aT = f < A.start ? '60 °C' : `${t1(lerp(47.6, 45.0, smooth(ramp(f, A.start + 10, A.oh))))} °C`;
	const bT = f < A.start ? '45 °C' : `${t1(lerp(46.4, 45.0, smooth(ramp(f, A.start + 10, A.reads + 10))))} °C`;
	const outBr = A.start;
	return (
		<Svg>
			<Title text="Why the same start? A quick prediction" at={answer ? ON : 2} />
			<GTag x={S5.xa / 2 + S5.xb / 2} y={170} text="room 21 °C" size={40} anchor="middle" />
			<Bench x={180} w={930} y={S5.base} />
			<Flask x={S5.xa} base={S5.base} k={S5.k} id={'p01-s5-a' + (answer ? 'x' : 'p')} wrap={swap} />
			<Flask x={S5.xb} base={S5.base} k={S5.k} id={'p01-s5-b' + (answer ? 'x' : 'p')} />
			<Readout x={rax} y={ray} text={aT} lead={connectorAt(S5.xa, S5.base, S5.k)} glow={pulse(f, A.oh, 30)} />
			<Readout x={rbx} y={rby} text={bT} lead={connectorAt(S5.xb, S5.base, S5.k)} glow={pulse(f, A.reads + 10, 30)} />
			<SideHeat x={S5.xa} base={S5.base} k={S5.k} at={A.hotter} out={outBr} n={3} len={120} />
			<SideHeat x={S5.xb} base={S5.base} k={S5.k} at={A.hotter} out={outBr} n={2} len={60} />
			<Chip x={S5.xa} y={866} text="39 °C above the room" size={40} color={AMBER_INK} ink={INK} anchor="middle" at={A.diff} out={outBr} />
			<Chip x={S5.xb} y={866} text="24 °C above the room" size={40} color={AMBER_INK} ink={INK} anchor="middle" at={A.diff + 8} out={outBr} />
			<Chip x={S5.xa} y={866} text="t = 0 at 45.0 °C" size={40} color={GREENC} ink={INK} anchor="middle" at={A.oh + 4} />
			<Chip x={S5.xb} y={866} text="t = 0 at 45.0 °C" size={40} color={GREENC} ink={INK} anchor="middle" at={A.reads + 14} />
			<rect x={1160} y={170} width={664} height={300} rx={20} fill={CARD} stroke={AMBER_INK} strokeWidth={3.5} />
			<Chip x={1186} y={190} text="Predict" size={40} color={AMBER_INK} ink={INK} glow={answer ? 0 : pulse(f, K5P.ask + 20, 30)} />
			<T x={1186} y={316} w={610} text="In a 21 °C room, which loses heat faster: water at 60 °C or at 45 °C?" size={44} at={answer ? ON : Math.min(20, K5P.room)} />
			{answer ? null : <Countdown start={h.startFrame} end={h.endFrame} x={1490} y={620} r={56} ringFrom={K5P.ask + 24} />}
			<T x={1186} y={540} w={630} text="the hotter water: a bigger difference from the air, so heat flows out faster" size={42} color={AMBER_INK} at={A.hotter} />
			{/* the card frame arrives with its line (it was an empty box from frame 0 of the answer scene) */}
			{answer ? <g opacity={prog(f, A.oh, 12)}><ItemCard x={1160} y={720} w={664} size={38} faint={0} titleColor={GREENC} items={[
				{t: 'start timing each flask when its probe reads 45.0 °C', at: A.oh + 6, color: GREENC},
			]} /></g> : null}
			<StepRail cur={1} />
			{void BLUE}{void cue}
		</Svg>
	);
};
export const SceneSamePredict: React.FC = () => <SameStartBoard answer={false} />;
export const SceneSameStart: React.FC = () => <SameStartBoard answer />;

// ---------- 6. taking readings ----------
const K6 = K('readings', {every: 'every four', from45: 'from forty five', b329: 'two point nine', w388: 'eight point eight', table: 'in a table', unit: 'unit in'});
const S6 = {k: 0.3, base: 880, xb: 260, xw: 620};
const TB = {x: 1040, y: 170, cols: [230, 250, 300], head: 84, rowH: 104};
export const tableCellX = (c: number) => TB.x + TB.cols.slice(0, c).reduce((a, b) => a + b, 0) + TB.cols[c] / 2;
export const tableRowY = (r: number) => TB.y + TB.head + r * TB.rowH + TB.rowH / 2;
/** The cooling table; cells show from their frames; `glow` rings cells. */
export const CoolTable: React.FC<{shown: (r: number, c: number) => boolean; glow?: {r: number; c: number; at: number}[]; units?: number; o?: number}> = ({shown, glow = [], units, o = 1}) => {
	const f = useCurrentFrame();
	const W = TB.cols.reduce((a, b) => a + b, 0), H = TB.head + 6 * TB.rowH;
	const heads = [['Time', '(min)'], ['Bare', '(°C)'], ['Wrapped', '(°C)']];
	return (
		<g opacity={o}>
			<rect x={TB.x} y={TB.y} width={W} height={H} rx={14} fill={CARD} stroke="rgba(60,45,20,0.45)" strokeWidth={3} />
			<rect x={TB.x} y={TB.y} width={W} height={TB.head} rx={14} fill="#f1ebdf" />
			{heads.map(([a, b], c) => {
				const cx = tableCellX(c);
				const w = mw(`${a} ${b}`, 38, false, 800);
				return <g key={c}><Sx x={cx} y={TB.y + 56} text={`${a} ${b}`} size={38} color={c === 0 ? INK : c === 1 ? AMBER_INK : VIOLET} anchor="middle" weight={800} at={ON} />
					{units !== undefined ? <DrawPath d={scribbleEllipse(cx + w / 2 - mw(b, 38, false, 800) / 2, TB.y + 44, mw(b, 38, false, 800) / 2 + 12, 28, 3 + c, 1.1)} at={units + c * 6} dur={14} color={AMBER} width={5} /> : null}</g>;
			})}
			{[1, 2].map(c => <line key={c} x1={TB.x + TB.cols.slice(0, c).reduce((a, b) => a + b, 0)} x2={TB.x + TB.cols.slice(0, c).reduce((a, b) => a + b, 0)} y1={TB.y} y2={TB.y + H} stroke="rgba(60,45,20,0.3)" strokeWidth={2} />)}
			{TIMES.map((tm, r) => (
				<g key={r}>
					<line x1={TB.x} x2={TB.x + W} y1={TB.y + TB.head + r * TB.rowH} y2={TB.y + TB.head + r * TB.rowH} stroke="rgba(60,45,20,0.22)" strokeWidth={2} />
					<Sx x={tableCellX(0)} y={tableRowY(r) + 17} text={`${tm}`} size={48} color={INK} anchor="middle" weight={700} at={ON} />
					{shown(r, 1) ? <Sx x={tableCellX(1)} y={tableRowY(r) + 17} text={t1(BARE[r])} size={48} color={INK} anchor="middle" weight={700} at={ON} /> : null}
					{shown(r, 2) ? <Sx x={tableCellX(2)} y={tableRowY(r) + 17} text={t1(WRAP[r])} size={48} color={INK} anchor="middle" weight={700} at={ON} /> : null}
				</g>
			))}
			{glow.map((g, i) => { const v = prog(f, g.at, 10); return v > 0.01 ? <rect key={i} x={tableCellX(g.c) - 92} y={tableRowY(g.r) - 40} width={184} height={80} rx={14} fill="none" stroke={AMBER} strokeWidth={6} opacity={v} /> : null; })}
		</g>
	);
};
export const SceneReadings: React.FC = () => {
	const f = useCurrentFrame();
	const t = 20 * smooth(ramp(f, K6.every, K6.b329));
	const rowAt = (r: number) => (r === 0 ? K6.every : K6.every + ((K6.b329 - K6.every) * TIMES[r]) / 20);
	const shown = (r: number, c: number) => (r === 5 ? f >= (c === 1 ? K6.b329 : K6.w388) : f >= rowAt(r) - (r ? 6 : 0) && f >= K6.every);
	return (
		<Svg>
			<Title text="Taking readings" />
			<GTag x={1824} y={68} text="example data" size={30} anchor="end" />
			<PairBench id="p01-s6" geo={S6} bt={`${t1(temp(KB, t))} °C`} wt={`${t1(temp(KW, t))} °C`} glowB={pulse(f, K6.b329, 30)} glowW={pulse(f, K6.w388, 30)} />
			<SideHeat x={S6.xb} base={S6.base} k={S6.k} at={K6.every} n={3} len={90} />
			<SideHeat x={S6.xw} base={S6.base} k={S6.k} at={K6.every} n={2} len={40} />
			<Watch cx={880} cy={360} h={200} at={K6.every} dur={Math.max(30, K6.b329 - K6.every)} />
			<Clock x={800} y={600} t={t} label="sped up" />
			<GTag x={880} y={474} text="every 4 min" size={30} anchor="middle" />
			<CoolTable shown={shown} units={K6.unit} glow={[{r: 0, c: 1, at: K6.from45}, {r: 5, c: 1, at: K6.b329}, {r: 5, c: 2, at: K6.w388}]} />
			<rect x={1032} y={162} width={796} height={TB.head + 6 * TB.rowH + 16} rx={18} fill="none" stroke={AMBER} strokeWidth={5} opacity={pulse(f, K6.table, 36)} />
			<GTag x={1040} y={876} text="units in the heading, not in every cell" size={30} at={K6.unit + 10} />
			<StepRail cur={3} />
			{void FL}{void flaskTop}{void CARD}
		</Svg>
	);
};

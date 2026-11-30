// Y11 Chem M2 V18 scenes 1 to 6: the hook (opens on chem-y11-m2-v17's real final frame, imported read-only; the rig
// grows, the beaker's cover is gone; prediction with a 3 s countdown on the hold), the line that misses zero (the rig
// thumbnail heats step by step while each point plots; line of best fit; dashed extrapolation to −273 °C), absolute
// zero (the cooling slider drives one particle-box run's temperature and piston, live T and V readouts, the grey
// liquefy zone), the kelvin scale (two scales side by side), Charles's law (a box heated to twice the kelvin
// temperature, the lid slides out until the push is steady again; the graph gains a kelvin row) and why Celsius fails.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {V17Final} from '../chem-y11-m2-v17/final';
import {CH_T, CH_V, K, THERMO, dur, hold, toK, vOf} from './common';
import {
	AMB_T, AZ_T, BathRig, C_T, Chip, CondStrip, Countdown, Fade, Framed, GLine, GPts, GREY_T, Gloss, INK, K_T, NAVY_T, P_T, PAPER, PenArrow, PenRing,
	PistonBox, Plate, RED_T, RIG_BOX, Rich, Sx, SVG, TAxes, Tag, V_T, Write, lerp, prog, rigSealY, rp, smooth, tx, ty, useRun,
} from './parts';
import type {RigT, TG} from './parts';

export const HEAD = 'Charles, Gay-Lussac and kelvin';
export const HeadS: React.FC = () => <Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />;
const LINE_A: [number, number] = [-273.15, 0];
const ptsAll: [number, number][] = CH_T.map(t => [t, vOf(t)]);
const rigCfg = (seed: number, frames: number, volume: BoxConfig['volume']): BoxConfig => ({seed, frames, w: RIG_BOX.w, h: RIG_BOX.h, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 26, volume});

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's the syringe", free: 'plunger free to', ten: 'At ten degrees', fifty: 'fifty millilitres', twenty: 'At twenty degrees', doubled: 'Celsius number has', crept: 'crept up to', quick: 'quick prediction', eighty: 'to eighty degrees', eight: 'eight times as', twice: 'about twice as', little: 'only a little'});
const CFG1 = rigCfg(181, dur('hook-prediction'), 51.8 / 50.0);
export const T1: RigT = {x: 470, y: 935, s: 1.04};
const Row: React.FC<{y: number; t: string; v: string; at?: number; glow?: number; glowOut?: number}> = ({y, t, v, at = -1000, glow, glowOut}) => {
	const f = useCurrentFrame();
	const g = glow === undefined ? 0 : prog(f, glow, 10) * (glowOut === undefined ? 1 : 1 - prog(f, glowOut, 10));
	return (
		<g>
			{g > 0.01 ? <rect x={940} y={y - 44} width={520} height={60} rx={12} fill="#fbefd9" opacity={g} /> : null}
			<Sx x={960} y={y} text={t} size={48} color={C_T} weight={800} at={at} />
			<Sx x={1220} y={y} text={v} size={48} color={V_T} weight={800} at={at} />
		</g>
	);
};
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG1);
	const u = smooth(prog(f, 4, 30));
	const t: RigT = {x: lerp(430, T1.x, u), y: lerp(920, T1.y, u), s: lerp(1, T1.s, u)};
	const h = hold('hook-prediction');
	const a = prog(f, 0, 18);
	return (
		<SVG>
			{f < 18 ? <g opacity={1 - a}><V17Final run={run} /></g> : null}
			<g opacity={a}>
				<Write x={96} y={150} text={HEAD} at={18} size={60} color={INK} cps={40} />
				<CondStrip text="P steady" />
				<BathRig t={t} run={run} id="r1" therm={f < K1.eighty ? '20 °C' : '80 °C?'} tC={20} />
				<Sx x={rp(t, 760, 300)[0]} y={300} text="plunger free: P steady" size={36} color={NAVY_T} weight={800} at={-1000} />
				<Tag x={rp(t, 760, 300)[0]} y={350} t="free to move" at={K1.free} color={V_T} size={38} />
				<PenRing cx={rp(t, 430, rigSealY(51.8 / 50))[0]} cy={rp(t, 430, rigSealY(51.8 / 50) - 60)[1]} rx={50} ry={80} at={K1.free} color={V_T} />
				<Sx x={960} y={430} text="T (°C)" size={44} color={C_T} weight={800} at={-1000} />
				<Sx x={1220} y={430} text="V (mL)" size={44} color={V_T} weight={800} at={-1000} />
				<line x1={940} x2={1480} y1={450} y2={450} stroke={INK} strokeWidth={3} />
				<Row y={510} t="10" v="50.0" glow={K1.ten} glowOut={K1.twenty} />
				<Row y={580} t="20" v="51.8" glow={K1.twenty} glowOut={K1.quick} />
				<Row y={650} t="80" v="?" at={K1.eighty} />
				<PenArrow a={[930, 490]} b={[930, 570]} at={K1.doubled} color={C_T} bend={0.5} />
				<Tag x={850} y={545} t="× 2" at={K1.doubled + 6} color={C_T} size={40} />
				<PenArrow a={[1350, 490]} b={[1350, 570]} at={K1.crept} color={V_T} bend={-0.5} />
				<Tag x={1390} y={545} t="only +1.8" at={K1.crept + 6} color={V_T} size={40} />
				<Chip x={900} y={690} segs={[{t: "20 °C is double 10 °C. Why isn't V doubled?"}]} at={-1000} size={40} color={AMB_T} fill="#fbefd9" />
				<PenRing cx={1310} cy={721} rx={430} ry={52} at={K1.crept + 10} color={AMB_T} />
				<Chip x={900} y={800} segs={[{t: '× 8 as big'}]} at={K1.eight} size={40} color={INK} />
				<Chip x={1170} y={800} segs={[{t: 'about × 2'}]} at={K1.twice} size={40} color={INK} />
				<Chip x={1420} y={800} segs={[{t: 'a little bigger'}]} at={K1.little} size={40} color={INK} />
				<Sx x={1500} y={650} text="illustrative data" size={30} color={GREY_T} weight={700} at={-1000} />
				{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={300} r={56} /> : null}
			</g>
			{void K1.here}{void K1.fifty}{void K1.quick}
		</SVG>
	);
};

// ---------- 2. the line that misses zero ----------
const K2 = K('line-misses-zero', {only: 'Only a little', full: 'the full set', heat: 'Heat the water', wait: 'wait for the', every: 'Every ten degrees', straight: 'straight line', zero: 'through zero degrees', where: 'So where would', extrap: 'Extrapolate, which means', deg: 'seventy-three degrees'});
const G2: TG = {x: 560, y: 300, w: 1120, h: 480, xMin: -300, xMax: 100, yMax: 70};
const T2: RigT = {x: 250, y: 650, s: 0.55};
/** Step i (0 to 5 for 30 to 80 °C) is read at this frame. */
const step2 = (i: number) => Math.round(K2.heat + ((K2.every - K2.heat) * (i + 1)) / 7);
const tempAt2 = (f: number) => { let T = 20; for (let i = 0; i < 6; i++) if (f >= step2(i)) T = 30 + 10 * i; return T; };
/** Smooth temperature for the plunger: each 10 °C step eases in over 20 frames. */
const tempC2 = (f: number) => 20 + [0, 1, 2, 3, 4, 5].reduce((a, i) => a + 10 * smooth((f - step2(i) + 20) / 20), 0);
const CFG2 = rigCfg(182, dur('line-misses-zero'), Array.from({length: Math.ceil(dur('line-misses-zero') / 5) + 1}, (_, i) => [i * 5, vOf(tempC2(i * 5)) / 50.0] as const));
export const SceneLine: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG2);
	const T = tempAt2(f), i = CH_T.indexOf(T);
	const heating = prog(f, K2.heat, 12) * (1 - prog(f, K2.every + 20, 20));
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<BathRig t={T2} run={run} id="r2" therm={T + ' °C'} tC={tempC2(f)} glow={heating} />
			<Rich x={100} y={740} segs={[{t: 'T = ', c: INK}, {t: T + ' °C', c: C_T}]} size={52} />
			<Rich x={100} y={810} segs={[{t: 'V = ', c: INK}, {t: CH_V[i] + ' mL', c: V_T}]} size={52} />
			<Chip x={100} y={850} segs={[{t: 'wait until V stops changing'}]} at={K2.wait} size={30} color={INK} />
			<TAxes g={G2} yLabel="V (mL)" yColor={V_T} xTicks={[-300, -200, -100, 0, 100]} yTicks={[0, 20, 40, 60]} />
			<GPts g={G2} pts={ptsAll} ats={CH_T.map((_, k) => (k < 2 ? -1000 : step2(k - 2)))} color={V_T} />
			<Framed x={760} y={252} segs={[{t: 'only a little bigger: '}, {t: '62.4 mL', c: V_T}]} at={K2.only} size={44} />
			<Sx x={1660} y={760} text="illustrative data" size={30} color={GREY_T} anchor="end" weight={700} at={-1000} />
			<GLine g={G2} a={[10, vOf(10)]} b={[80, vOf(80)]} at={K2.straight} color={V_T} />
			<Tag x={1350} y={322} t="about +1.8 mL every 10 °C" at={K2.straight + 10} color={V_T} size={38} />
			<PenRing cx={tx(G2, 0)} cy={ty(G2, vOf(0))} rx={30} ry={30} at={K2.zero} color={RED_T} />
			<Tag x={1410} y={570} t="V ≠ 0 at 0 °C" at={K2.zero + 6} color={RED_T} size={40} />
			<Gloss x={590} y={320} term="extrapolate" lines={['extend the line beyond the data']} at={K2.extrap} size={34} color={NAVY_T} />
			<GLine g={G2} a={[10, vOf(10)]} b={LINE_A} at={K2.extrap + 10} d={Math.max(20, K2.deg - K2.extrap)} color={NAVY_T} dash="16 10" />
			<PenRing cx={tx(G2, -273.15)} cy={ty(G2, 0)} rx={36} ry={30} at={K2.deg} color={AZ_T} />
			<PenArrow a={[640, 664]} b={[640, 748]} at={K2.deg + 4} color={AZ_T} bend={0} />
			<Sx x={600} y={648} text="−273 °C" size={48} color={AZ_T} weight={800} at={K2.deg + 8} />
			{void K2.full}{void K2.where}
		</SVG>
	);
};

// ---------- 3. absolute zero ----------
const K3 = K('absolute-zero', {no: 'no accident', cool: 'Cooling a gas', slows: 'slows its particles', least: 'least motion possible', abs: "That's absolute zero", liquid: 'turns into a', measured: 'not measured'});
const G3: TG = {x: 1040, y: 300, w: 640, h: 400, xMin: -300, xMax: 100, yMax: 70};
const tempAt3 = (f: number) => lerp(80, -273.15, smooth((f - K3.cool) / Math.max(1, K3.least - K3.cool)));
const CFG3: BoxConfig = {
	seed: 183, frames: dur('absolute-zero'), w: 700, h: 340, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 14}], speed: 26,
	temperature: Array.from({length: Math.ceil(dur('absolute-zero') / 5) + 1}, (_, i) => [i * 5, Math.max(0.01, toK(tempAt3(i * 5)) / toK(80))] as const),
	volume: Array.from({length: Math.ceil(dur('absolute-zero') / 5) + 1}, (_, i) => [i * 5, Math.max(0.04, vOf(tempAt3(i * 5)) / vOf(80))] as const),
	thermostat: 0.5,
};
export const SceneAbsZero: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG3);
	const T = tempAt3(f), V = Math.max(0, vOf(T));
	const zone = prog(f, K3.liquid, 14);
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<rect x={100} y={320} width={700} height={340} fill="none" stroke={V_T} strokeWidth={3} strokeDasharray="12 9" />
			<Sx x={790} y={306} text="at 80 °C: 62.4 mL" size={30} color={V_T} anchor="end" weight={800} at={-1000} />
			<PistonBox run={run} x={100} y={320} id="b3" u={7} trails />
			<Rich x={100} y={760} segs={[{t: 'T = ', c: INK}, {t: (T > -273.1 ? T.toFixed(0) : '−273.15').replace('-', '−') + ' °C', c: C_T}]} size={52} />
			<Rich x={520} y={760} segs={[{t: 'V = ', c: INK}, {t: V.toFixed(1) + ' mL', c: V_T}]} size={52} />
			<Tag x={100} y={280} t="colder: slower" at={K3.slows} color={C_T} size={40} />
			<Tag x={460} y={280} t="least motion" at={K3.least} color={AZ_T} size={40} />
			<Sx x={100} y={830} text="illustrative model: V = 50.0 × T(K) ÷ 283.15" size={30} color={GREY_T} weight={700} at={K3.cool} />
			<TAxes g={G3} yLabel="V (mL)" yColor={V_T} xTicks={[-300, -200, -100, 0, 100]} yTicks={[0, 20, 40, 60]} />
			{zone > 0.01 ? <g opacity={zone}>
				<rect x={tx(G3, -273.15)} y={G3.y} width={tx(G3, -200) - tx(G3, -273.15)} height={G3.h} fill="#ddd5c6" />
				<Sx x={tx(G3, -273.15) + 8} y={G3.y + 40} text="real gases liquefy" size={30} color={GREY_T} weight={800} at={-1000} />
				<Sx x={tx(G3, -273.15) + 8} y={G3.y + 76} text="before this" size={30} color={GREY_T} weight={800} at={-1000} />
			</g> : null}
			<GPts g={G3} pts={ptsAll} ats={CH_T.map(() => -1000)} color={V_T} r={8} />
			<GLine g={G3} a={[10, vOf(10)]} b={[80, vOf(80)]} at={-1000} color={V_T} />
			<GLine g={G3} a={[10, vOf(10)]} b={LINE_A} at={-1000} color={NAVY_T} dash="16 10" />
			{/* the slider handle on the T axis and the marker riding the line */}
			<line x1={tx(G3, T)} x2={tx(G3, T)} y1={ty(G3, V)} y2={G3.y + G3.h} stroke={C_T} strokeWidth={3} strokeDasharray="6 6" />
			<circle cx={tx(G3, T)} cy={G3.y + G3.h} r={18} fill={PAPER} stroke={C_T} strokeWidth={6} />
			<circle cx={tx(G3, T)} cy={ty(G3, V)} r={13} fill={C_T} stroke={INK} strokeWidth={3} />
			<PenRing cx={tx(G3, -273.15)} cy={ty(G3, 0)} rx={34} ry={28} at={K3.least} color={AZ_T} />
			<Rich x={260} y={500} segs={[{t: 'particles: least motion', c: AZ_T}]} size={40} at={K3.least + 20} />
			<Rich x={260} y={560} segs={[{t: 'V → 0 (on paper)', c: V_T}]} size={40} at={K3.least + 30} />
			<Framed x={1040} y={880} segs={[{t: 'absolute zero: ', c: AZ_T}, {t: '−273.15 °C', c: AZ_T}]} at={K3.abs} size={44} />
			<Sx x={1690} y={328} text="data range (illustrative)" size={28} color={V_T} anchor="end" weight={800} at={K3.measured} />
			<Sx x={1200} y={650} text="extended on paper: not measured" size={28} color={NAVY_T} anchor="middle" weight={800} at={K3.measured} />
			{void K3.no}
		</SVG>
	);
};

// ---------- 4. the kelvin scale ----------
const K4 = K('kelvin-scale', {starts: 'scale starts at', same: 'same size step', add: 'add two hundred', zero: 'Zero degrees Celsius', tf: 'twenty-five degrees', no: 'no negative kelvin', min: 'than the minimum'});
const yT = (c: number) => 880 - (c + 300) * 1.5;
const XC = 560, XK = 760;
export const SceneKelvin: React.FC = () => {
	const f = useCurrentFrame();
	const grey = prog(f, K4.min, 12);
	const lit = (at: number) => prog(f, at, 10);
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<Plate p={THERMO} x={150} y={300} h={560} />
			<Sx x={XC} y={250} text="°C" size={48} color={C_T} anchor="middle" weight={800} at={-1000} />
			<Sx x={XK} y={250} text="K" size={48} color={K_T} anchor="middle" weight={800} at={-1000} />
			<rect x={XC - 24} y={yT(100) - 10} width={48} height={yT(-300) - yT(100) + 10} rx={14} fill="#f6dccd" stroke={C_T} strokeWidth={4} />
			<rect x={XK - 24} y={yT(100) - 10} width={48} height={yT(-300) - yT(100) + 10} rx={14} fill="#f1d3c4" stroke={K_T} strokeWidth={4} />
			{grey > 0.01 ? <rect x={XC - 40} y={yT(-273.15)} width={XK - XC + 80} height={yT(-300) - yT(-273.15)} fill="#bdb5a7" opacity={grey} /> : null}
			{[[-273.15, '−273.15'], [-200, '−200'], [-100, '−100'], [0, '0'], [25, '25'], [100, '100']].map(([c, s]) => (
				<g key={String(c)}><line x1={XC - 30} x2={XC} y1={yT(Number(c))} y2={yT(Number(c))} stroke={INK} strokeWidth={3} /><Sx x={XC - 40} y={yT(Number(c)) + (Number(c) < -270 ? -10 : 10)} text={String(s)} size={30} color={C_T} anchor="end" weight={800} at={-1000} /></g>
			))}
			{[[0, '0'], [100, '100'], [200, '200'], [273.15, '273.15'], [298.15, '298.15'], [373.15, '373.15']].map(([k, s]) => (
				<g key={String(k)}><line x1={XK} x2={XK + 30} y1={yT(Number(k) - 273.15)} y2={yT(Number(k) - 273.15)} stroke={INK} strokeWidth={3} /><Sx x={XK + 40} y={yT(Number(k) - 273.15) + (Number(k) === 0 ? -10 : 10)} text={String(s)} size={30} color={K_T} weight={800} at={-1000} /></g>
			))}
			{/* zero of kelvin level with −273.15 °C */}
			<PenArrow a={[XC - 150, yT(-273.15)]} b={[XK + 150, yT(-273.15)]} at={K4.starts} color={AZ_T} bend={0} head={0} width={5} />
			<Tag x={235} y={yT(-273.15) + 46} t="absolute zero" at={K4.starts + 10} color={AZ_T} size={36} />
			{/* the same-size step: 0 to 50 °C and 273.15 to 323.15 K */}
			<g opacity={lit(K4.same)}>
				<rect x={XC - 24} y={yT(50)} width={48} height={yT(0) - yT(50)} fill={C_T} opacity={0.8} />
				<rect x={XK - 24} y={yT(50)} width={48} height={yT(0) - yT(50)} fill={K_T} opacity={0.8} />
			</g>
			<Tag x={XC + 40} y={yT(25) - 70} t="same size" at={K4.same + 6} color={INK} size={40} />
			<Sx x={XC + 40} y={yT(25) + 10} text="50" size={28} color={C_T} weight={800} at={K4.same} />
			<Sx x={XK - 40} y={yT(25) + 10} text="50" size={28} color={K_T} anchor="end" weight={800} at={K4.same} />
			<Rich x={1010} y={280} segs={[{t: 'absolute zero = −273.15 °C', c: AZ_T}]} size={44} />
			<Framed x={1010} y={420} segs={[{t: 'T(K) = ', c: K_T}, {t: 'T(°C)', c: C_T}, {t: ' + 273.15', c: K_T}]} at={K4.add} size={56} />
			<Rich x={1010} y={560} segs={[{t: '0 °C', c: C_T}, {t: ' = '}, {t: '273.15 K', c: K_T}]} size={52} at={K4.zero} />
			<Rich x={1010} y={640} segs={[{t: '25 °C', c: C_T}, {t: ' = '}, {t: '298.15 K', c: K_T}]} size={52} at={K4.tf} />
			<Sx x={1010} y={690} text="the data sheet's two molar-volume temperatures" size={30} color={INK} weight={700} at={K4.tf + 10} />
			<Tag x={1010} y={800} t="no negative kelvin" at={K4.min} color={RED_T} size={44} />
			<PenArrow a={[1000, 800]} b={[XK + 60, yT(-285)]} at={K4.min + 6} color={RED_T} bend={-0.2} />
			<Chip x={1400} y={760} segs={[{t: 'write K, not °K'}]} at={K4.min + 14} size={36} color={INK} />
			{void K4.no}
		</SVG>
	);
};

// ---------- 5. Charles's law ----------
const K5 = K('charles-law', {sense: 'data make sense', measured: 'Measured from absolute', prop: 'is proportional to', tracks: 'tracks how much', double: 'double the kelvin', twice: 'push twice as', slides: 'free plunger slides', takes: 'takes twice the', charles: "That's Charles's law", two: 'T two with'});
const G5: TG = {x: 1060, y: 300, w: 620, h: 380, xMin: -300, xMax: 100, yMax: 70};
const trel5 = (f: number) => lerp(1, 2, smooth((f - K5.double) / 30));
const vrel5 = (f: number) => lerp(1, 2, smooth((f - K5.slides) / Math.max(30, K5.takes - K5.slides)));
const CFG5: BoxConfig = {
	seed: 185, frames: dur('charles-law'), w: 330, h: 360, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 14}], speed: 26,
	temperature: [[0, 1], [K5.double, 1], [K5.double + 30, 2]], thermostat: 0.5,
	volume: Array.from({length: Math.ceil(dur('charles-law') / 5) + 1}, (_, i) => [i * 5, vrel5(i * 5)] as const),
};
const Arrows: React.FC<{x: number; y: number; h: number; len: number; dir: 1 | -1; color: string}> = ({x, y, h, len, dir, color}) => (
	<g>
		{[0.2, 0.5, 0.8].map(k => {
			const yy = y + h * k, x1 = x + dir * len;
			return <g key={k}><line x1={x} y1={yy} x2={x1} y2={yy} stroke={color} strokeWidth={7} strokeLinecap="round" /><path d={`M${x1 - dir * 16},${yy - 12} L${x1},${yy} L${x1 - dir * 16},${yy + 12}`} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>;
		})}
	</g>
);
export const SceneCharles: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG5);
	const tr = trel5(f), vr = vrel5(f), push = tr / vr;
	const lid = 100 + run.wallX[Math.min(run.frames - 1, f)];
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<Sx x={100} y={246} text="kelvin temperature: proportional to" size={30} color={GREY_T} weight={700} at={K5.tracks} />
			<Sx x={100} y={282} text="the average energy of motion" size={30} color={GREY_T} weight={700} at={K5.tracks} />
			<PistonBox run={run} x={100} y={330} id="b5" u={7} trails wallC={V_T} />
			<Arrows x={lid - 10} y={330} h={360} len={36 + 40 * push} dir={-1} color={P_T} />
			<Arrows x={lid + 110} y={330} h={360} len={76} dir={-1} color={V_T} />
			<Sx x={lid + 30} y={316} text="P steady" size={32} color={V_T} weight={800} at={-1000} />
			<Rich x={100} y={760} segs={[{t: 'T (K) × ', c: INK}, {t: tr.toFixed(1), c: K_T}, {t: '    push × ', c: INK}, {t: push.toFixed(1), c: P_T}, {t: '    V × ', c: INK}, {t: vr.toFixed(1), c: V_T}]} size={44} />
			<Tag x={100} y={318} t="push × 2" at={K5.twice} out={K5.slides + 10} color={P_T} size={40} />
			<Tag x={lid + 130} y={560} t="V × 2" at={K5.takes} color={V_T} size={44} />
			<TAxes g={G5} yLabel="V (mL)" yColor={V_T} xTicks={[-300, -200, -100, 0, 100]} yTicks={[0, 20, 40, 60]} kTicks={[0, 100, 200, 300]} kAt={K5.measured} />
			<GPts g={G5} pts={ptsAll} ats={CH_T.map(() => -1000)} color={V_T} r={8} />
			<GLine g={G5} a={[10, vOf(10)]} b={[80, vOf(80)]} at={-1000} color={V_T} />
			<GLine g={G5} a={[10, vOf(10)]} b={LINE_A} at={-1000} out={K5.measured} color={NAVY_T} dash="16 10" />
			<GLine g={G5} a={LINE_A} b={[80, vOf(80)]} at={K5.measured} d={30} color={NAVY_T} />
			<PenRing cx={tx(G5, -273.15)} cy={ty(G5, 0)} rx={30} ry={26} at={K5.measured} color={AZ_T} />
			<Tag x={1100} y={380} t="V ∝ T (K)" at={K5.prop} color={K_T} size={48} />
			<Fade at={K5.charles}>
				<rect x={96} y={800} width={900} height={140} rx={18} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={124} y={856} segs={[{t: "Charles's law: ", c: NAVY_T}, {t: 'for a fixed amount of gas', w: 700}]} size={38} />
				<Rich x={124} y={914} segs={[{t: 'at constant pressure, V ∝ T (in K)', w: 700}]} size={38} />
			</Fade>
			<Framed x={1060} y={900} segs={[{t: 'V_1/T_1 = V_2/T_2', c: V_T}, {t: ' (T in K)', c: K_T}]} at={K5.two} size={48} />
			{void K5.sense}
		</SVG>
	);
};

// ---------- 6. why Celsius fails ----------
const K6 = K('celsius-fails', {check: 'Check it with', ten: 'Ten degrees is', twenty: 'and twenty degrees', three: 'three and a half', exactly: 'exactly how much', ratios: 'Celsius ratios mean', freezes: 'where water freezes', divide: 'dividing by zero', minus: 'minus ten would', volume: 'negative volume'});
const CFG6 = rigCfg(186, dur('celsius-fails'), 51.8 / 50.0);
export const SceneCelsius: React.FC = () => {
	const f = useCurrentFrame();
	const run6 = useRun(CFG6);
	const th = {x: 1620, y: 250, h: 520};
	const y0 = th.y + th.h * 0.62;
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<Rich x={96} y={290} segs={[{t: 'readings: '}, {t: '10 °C', c: C_T}, {t: ' → '}, {t: '50.0 mL', c: V_T}, {t: ',   '}, {t: '20 °C', c: C_T}, {t: ' → '}, {t: '51.8 mL', c: V_T}]} size={44} />
			<Rich x={96} y={390} segs={[{t: '10 °C', c: C_T}, {t: ' = '}, {t: '283.15 K', c: K_T, at: K6.ten}]} size={54} />
			<Rich x={96} y={470} segs={[{t: '20 °C', c: C_T}, {t: ' = '}, {t: '293.15 K', c: K_T, at: K6.twenty}]} size={54} />
			<Sx x={800} y={350} text="Celsius ratio" size={32} color={C_T} weight={800} at={-1000} />
			<Chip x={800} y={372} segs={[{t: '20 ÷ 10 = 2', c: C_T}]} at={-1000} size={48} color={RED_T} strike={K6.ratios} />
			<Tag x={800} y={500} t="Celsius ratio: meaningless" at={K6.ratios + 8} color={RED_T} size={40} />
			<Rich x={96} y={610} segs={[{t: '293.15 ÷ 283.15 = 1.035', c: K_T}]} size={48} at={K6.three} out={K6.exactly} />
			<Framed x={86} y={610} segs={[{t: '293.15 ÷ 283.15 = 1.035', c: K_T}, {t: '  ≈  '}, {t: '51.8 ÷ 50.0 = 1.036', c: V_T}]} at={K6.exactly} size={48} />
			<Sx x={760} y={684} text="51.8 is rounded" size={30} color={GREY_T} weight={700} at={K6.exactly + 12} />
			<Tag x={96} y={694} t="3.5% warmer, 3.5% more gas volume" at={K6.exactly + 6} color={K_T} size={38} />
			<Plate p={THERMO} x={th.x} y={th.y} h={th.h} />
			<line x1={th.x - 30} x2={th.x + 70} y1={y0} y2={y0} stroke={C_T} strokeWidth={4} />
			<Sx x={th.x - 40} y={y0 + 10} text="0 °C" size={36} color={C_T} anchor="end" weight={800} at={-1000} />
			<PenRing cx={th.x + 20} cy={y0} rx={70} ry={30} at={K6.freezes} color={C_T} />
			<Tag x={th.x - 40} y={y0 + 70} t="water freezes" at={K6.freezes + 6} color={C_T} size={36} anchor="end" />
			<Chip x={96} y={760} segs={[{t: 'V ÷ 0 ?'}]} at={K6.divide} size={44} color={RED_T} strike={K6.divide + 14} />
			<Chip x={360} y={760} segs={[{t: '−10 °C → negative V?'}]} at={K6.minus} size={44} color={RED_T} strike={K6.volume} />
			<Tag x={940} y={800} t="impossible" at={K6.volume + 8} color={RED_T} size={42} />
			<BathRig t={{x: 1300, y: 930, s: 0.46}} id="r6" run={run6} therm="20 °C" />
			{void K6.check}{void f}
		</SVG>
	);
};

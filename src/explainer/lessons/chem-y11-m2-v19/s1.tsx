// Y11 Chem M2 V19 scenes 1 to 5: the hook (opens on chem-y11-m2-v18's real final frame, imported read-only; each
// card's fixed-quantity chip is ringed as it is named; the cards go to the corners and the syringe takes the centre;
// prediction with a 3 s countdown on the hold), the effects multiply (one particle-box run: n by injection, T by its
// temperature timeline, P by the piston; three factor sliders and the V factor), the equation build, the simple laws
// inside PV = nRT (cover what's fixed) and units that match R.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {V18_CARDS, V18Final} from '../chem-y11-m2-v18/final';
import {BARREL, K, THERMO, dur, hold} from './common';
import {
	AMB_T, CORNER, Chip, CondStrip, Countdown, Fade, Framed, GREY_T, INK, MiniCard, NAVY_T, N_T, PAPER, P_T, PenArrow, PenRing, Plate, RED_T, R_T, Rich, Slider3, Sx, SVG,
	Syringe, T_T, TEAL_T, Tag, V_T, Write, eq, lerp, prog, richW, sealAt, smooth, syrBox, syrGeo, useRun,
} from './parts';
import type {Seg, SyrG} from './parts';

export const HEAD = 'The ideal gas law';
export const HeadS: React.FC = () => <Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />;
export const AID19: Seg[] = [{t: "Cover what's fixed", c: '#3f5f8a'}, {t: ': ', c: INK}, {t: "what's left is the law.", c: NAVY_T}];
export const MemoryCard19: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 56, at = -1000}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 14);
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<Sx x={x + 26} y={y + 38} text="memory aid" size={28} color={INK} hand at={-1000} />
			<Rich x={x + w / 2} y={y + h / 2 + size * 0.45} segs={AID19} size={size} anchor="middle" hand weight={700} />
		</g>
	);
};
/** "PV = nRT" in its role colours, as one line (size, centre x, baseline y); returns the x centre of each symbol. */
export const PVNRT = 'PV = nRT';
export const symX = (s: string, size: number, cx: number, i: number) => {
	const W = richW([{t: s}], size);
	const x0 = cx - W / 2;
	return x0 + richW([{t: s.slice(0, i)}], size) + richW([{t: s[i]}], size) / 2;
};
export const SmallEq: React.FC<{at?: number}> = ({at = -1000}) => (
	<Fade at={at}>
		<rect x={1500} y={186} width={324} height={74} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
		<Rich x={1662} y={240} segs={eq(PVNRT)} size={44} anchor="middle" />
	</Fade>
);

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: 'Here are the', boyle: 'Boyle fixes', charles: 'Charles fixes', gl: 'Gay-Lussac fixes', avo: 'Avogadro fixes', real: "don't always keep", try: 'So try this', moles: 'double the moles', kelvin: 'kelvin temperature too', dbl: 'volume double,', quad: 'quadruple,', same: 'stay the same'});
export const G1: SyrG = syrGeo(560, 420, 190);
const B1 = syrBox(G1);
const CFG1: BoxConfig = {seed: 191, frames: dur('hook-prediction'), w: B1.w, h: B1.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 26, volume: 1, inject: [{at: K1.moles + 10, species: 'g', count: 10}], temperature: [[0, 1], [K1.kelvin, 1], [K1.kelvin + 30, 2]], thermostat: 0.5};
const NAMES = ['boyle', 'charles', 'gl', 'avo'] as const;
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG1);
	const out = prog(f, K1.try, 20);
	const h = hold('hook-prediction');
	return (
		<SVG>
			{out < 0.99 ? <g opacity={1 - out}>
				<V18Final at={{next: 1000000, cards: [-1000, -1000, -1000, -1000]}} />
				{/* the Next chip leaves over the first frames */}
				<g opacity={1 - prog(f, 0, 20)}><V18Final at={{base: 1000000, ask: 1000000}} /></g>
				{NAMES.map((n, i) => <PenRing key={n} cx={V18_CARDS[i].x + 210} cy={V18_CARDS[i].y + 51} rx={220} ry={46} at={K1[n]} color="#3f5f8a" />)}
				<PenRing cx={960} cy={510} rx={300} ry={52} at={K1.real} color={AMB_T} />
			</g> : null}
			{out > 0.01 ? <g opacity={out}>
				<Write x={96} y={150} text={HEAD} at={K1.try} size={60} color={INK} cps={40} />
				<CondStrip text="same P" />
				{[0, 1, 2, 3].map(i => <MiniCard key={i} i={i} />)}
				<Syringe g={G1} run={run} k="O2" u={6} id="s1" />
				<rect x={G1.x - 40} y={G1.y - 30} width={sealAt(G1, B1.w) - G1.x + 30} height={G1.h + 60} rx={18} fill="#fbefd9" stroke={AMB_T} strokeWidth={4} />
				<Sx x={(G1.x + sealAt(G1, B1.w)) / 2 - 10} y={G1.y + G1.h / 2 + 22} text="V × ?" size={60} color={V_T} anchor="middle" weight={800} at={-1000} />
				<Tag x={1060} y={400} t="n × 2" at={K1.moles} color={N_T} size={44} />
				<Tag x={1260} y={400} t="T × 2" at={K1.kelvin} color={T_T} size={44} />
				<Chip x={620} y={680} segs={[{t: '× 2'}]} at={K1.dbl} size={44} color={INK} />
				<Chip x={820} y={680} segs={[{t: '× 4'}]} at={K1.quad} size={44} color={INK} />
				<Chip x={1020} y={680} segs={[{t: 'same'}]} at={K1.same} size={44} color={INK} />
				{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1250} y={700} r={56} /> : null}
			</g> : null}
			{void K1.here}
		</SVG>
	);
};

// ---------- 2. the effects multiply ----------
const K2 = K('effects-multiply', {quad: 'It quadruples', moles: 'Doubling the moles', avo: "that's Avogadro", again: 'doubles it again', charles: "that's Charles", mult: 'effects multiply', tt: 'two times two', boyle: 'And Boyle says', halve: 'halve the volume', together: 'Put those together', press: 'by the pressure'});
const G2: SyrG = syrGeo(560, 230, 200);
const B2 = syrBox(G2);
const V0 = 0.7;
const fac = (f: number, a: number, b = a + 40) => smooth((f - a) / (b - a));
const nF = (f: number) => 1 + fac(f, K2.moles);
const tF = (f: number) => 1 + fac(f, K2.again);
const pF = (f: number) => 1 + fac(f, K2.halve);
const vF = (f: number) => (nF(f) * tF(f)) / pF(f);
const CFG2: BoxConfig = {
	seed: 192, frames: dur('effects-multiply'), w: B2.w, h: B2.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 10}], speed: 26, thermostat: 0.5,
	inject: [{at: K2.moles + 4, species: 'g', count: 10}],
	temperature: [[0, 1], [K2.again, 1], [K2.again + 40, 2]],
	volume: Array.from({length: Math.ceil(dur('effects-multiply') / 5) + 1}, (_, i) => [i * 5, V0 * vF(i * 5)] as const),
};
const STRIP: {segs: Seg[]; law: string; at: number}[] = [
	{segs: eq('V ∝ n'), law: 'Avogadro', at: K2.avo},
	{segs: eq('V ∝ T'), law: 'Charles', at: K2.charles},
	{segs: [...eq('V ∝ 1/P')], law: 'Boyle', at: K2.boyle + 20},
];
export const SceneMultiply: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG2);
	const v = vF(f);
	const merged = prog(f, K2.press, 14);
	return (
		<SVG>
			<HeadS />
			<Syringe g={G2} run={run} k="O2" u={6} id="s2" />
			<Sx x={sealAt(G2, run.wallX[Math.min(run.frames - 1, f)])} y={G2.Y(366) - 24} text={'V × ' + (Math.round(v * 10) / 10)} size={44} color={V_T} anchor="middle" weight={800} at={-1000} />
			<Slider3 x={300} y={600} w={560} label="n" color={N_T} v={nF(f)} />
			<Slider3 x={300} y={720} w={560} label="T (K)" color={T_T} v={tF(f)} />
			<Slider3 x={300} y={840} w={560} label="P" color={P_T} v={pF(f)} />
			<Rich x={1120} y={650} segs={[{t: 'V × ', c: INK}, {t: String(Math.round(v * 10) / 10), c: V_T}]} size={64} />
			<g opacity={1 - merged}>
				{STRIP.map((s, i) => (
					<Fade key={i} at={s.at}>
						<rect x={1100} y={680 + i * 76} width={560} height={64} rx={14} fill={PAPER} stroke={INK} strokeWidth={3} />
						<Rich x={1124} y={726 + i * 76} segs={s.segs} size={42} />
						<Sx x={1400} y={726 + i * 76} text={s.law} size={36} color={NAVY_T} weight={800} at={-1000} />
					</Fade>
				))}
			</g>
			<Framed x={1460} y={330} segs={[{t: 'quadruples: V × 4', c: V_T}]} at={K2.quad} size={40} />
			<Framed x={1100} y={545} segs={[{t: '× 2 × 2 = × 4'}]} at={K2.tt} out={K2.boyle} size={48} />
			<Tag x={1500} y={640} t="÷ 2" at={K2.halve + 20} out={K2.press} color={RED_T} size={48} />
			<Framed x={1100} y={790} segs={eq('V ∝ nT/P')} at={K2.press} size={64} />
			{void K2.quad}{void K2.mult}{void K2.together}{void BARREL}
		</SVG>
	);
};

// ---------- 3. P V equals n R T ----------
const K3 = K('pv-nrt', {now: 'Now turn that', mult: 'Multiply both sides', constant: 'put in a constant', pv: 'P V equals', ideal: 'ideal gas law', gas: 'gas constant', one: 'one fixed number', eight: 'eight point three', links: 'links all four', temp: 'amount and temperature'});
export const SceneEquation: React.FC = () => {
	const f = useCurrentFrame();
	const a = prog(f, K3.mult, 14), b = prog(f, K3.constant, 14);
	return (
		<SVG>
			<HeadS />
			{[0, 1, 2, 3].map(i => <MiniCard key={i} i={i} />)}
			<g opacity={1 - a}><Rich x={960} y={470} segs={eq('V ∝ nT/P')} size={96} anchor="middle" /></g>
			<g opacity={a * (1 - b)}><Rich x={960} y={470} segs={eq('PV ∝ nT')} size={96} anchor="middle" /></g>
			<PenArrow a={[1130, 500]} b={[860, 500]} at={K3.mult} out={K3.constant} color={P_T} bend={-0.35} />
			<Framed x={960} y={470} segs={eq(PVNRT)} at={K3.constant} size={96} anchor="middle" tick={false} />
			<Sx x={960} y={330} text="the ideal gas law" size={48} color={NAVY_T} anchor="middle" hand weight={700} at={K3.ideal} />
			<Chip x={560} y={560} segs={[{t: 'R: the gas constant, the same for every gas', c: R_T}]} at={K3.gas} size={38} color={R_T} />
			<Tag x={620} y={700} t="one number, every gas" at={K3.one} color={R_T} size={40} />
			<Chip x={1060} y={650} segs={[{t: 'R = 8.314 J mol⁻¹ K⁻¹ (data sheet)', c: R_T}]} at={K3.eight} size={34} color={R_T} />
			{['P', 'V', 'n', 'T'].map((s, i) => <PenRing key={s} cx={symX(PVNRT, 96, 960, PVNRT.indexOf(s))} cy={440} rx={40} ry={56} at={K3.links + 20 + i * 12} color={[P_T, V_T, N_T, T_T][i]} />)}
			{void K3.now}{void K3.pv}{void K3.temp}
		</SVG>
	);
};

// ---------- 4. the simple laws inside ----------
const K4 = K('laws-inside', {every: 'every simple law', cover: "Cover what's fixed", nT: 'Fix n and T', boyle: "That's Boyle", nP: 'Fix n and P', charles: "that's Charles", nV: 'Fix n and V', gl: "that's Gay-Lussac", PT: 'fix P and T', avo: "That's Avogadro"});
const SZ4 = 120, Y4 = 500;
const COVERS: {syms: string; at: number; out: number; res: string; card: number}[] = [
	{syms: 'nT', at: K4.nT, out: K4.nP, res: 'PV = constant', card: 0},
	{syms: 'nP', at: K4.nP, out: K4.nV, res: 'V/T = constant', card: 1},
	{syms: 'nV', at: K4.nV, out: K4.PT, res: 'P/T = constant', card: 2},
	{syms: 'PT', at: K4.PT, out: 1000000, res: 'V/n = constant', card: 3},
];
const CARD_AT = [K4.boyle, K4.charles, K4.gl, K4.avo];
export const SceneInside: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<HeadS />
			{[0, 1, 2, 3].map(i => <MiniCard key={i} i={i} tick={CARD_AT[i]} lit={prog(f, COVERS[i].at, 10) * (1 - prog(f, COVERS[i].out, 10))} />)}
			<Rich x={960} y={Y4} segs={eq(PVNRT)} size={SZ4} anchor="middle" />
			<Sx x={960} y={Y4 - 140} text="R is always fixed" size={34} color={R_T} anchor="middle" weight={800} at={K4.nT} />
			{COVERS.map((c, i) => {
				const o = prog(f, c.at, 10) * (1 - prog(f, c.out, 10));
				if (o <= 0.01) return null;
				return (
					<g key={i} opacity={o}>
						{[...c.syms, 'R'].map(s => {
							const x = symX(PVNRT, SZ4, 960, PVNRT.indexOf(s));
							return <rect key={s} x={x - 42} y={Y4 - 100} width={84} height={120} rx={12} fill="#8a96a8" stroke="#3f5f8a" strokeWidth={3} />;
						})}
						<Rich x={960} y={Y4 + 110} segs={[{t: '→ ', c: INK}, ...eq(c.res)]} size={56} anchor="middle" />
					</g>
				);
			})}
			<MemoryCard19 x={460} y={640} w={1000} h={120} size={46} at={K4.cover} />
			{void K4.every}{void CORNER}
		</SVG>
	);
};

// ---------- 5. units that match R ----------
const K5 = K('units', {units: 'units need care', joules: 'in joules per', kpa: 'a kilopascal times', so: 'So put pressure', stays: 'R stays eight', usual: 'The usual slips', ml: 'millilitres instead of', kel: 'Celsius instead of'});
const UNITS: {segs: Seg[]; at: number}[] = [
	{segs: [{t: 'P: ', c: P_T}, {t: 'kPa'}], at: 0},
	{segs: [{t: 'V: ', c: V_T}, {t: 'L'}], at: 6},
	{segs: [{t: 'n: ', c: N_T}, {t: 'mol'}], at: 12},
	{segs: [{t: 'T: ', c: T_T}, {t: 'K'}], at: 18},
	{segs: [{t: 'R = 8.314', c: R_T}], at: 24},
];
export const SceneUnits: React.FC = () => {
	const f = useCurrentFrame();
	const lock = prog(f, K5.stays, 12);
	return (
		<SVG>
			<HeadS />
			<SmallEq />
			<Rich x={96} y={300} segs={[{t: 'R = 8.314 ', c: R_T}, {t: 'J mol⁻¹ K⁻¹', c: R_T, at: K5.joules}, {t: '  (data sheet)', c: INK, w: 700}]} size={44} />
			{UNITS.map((u, i) => (
				<g key={i}>
					<rect x={96 + i * 346} y={360} width={320} height={96} rx={16} fill={PAPER} stroke={lock > 0.5 ? TEAL_T : INK} strokeWidth={3 + 3 * lock} />
					<Rich x={256 + i * 346} y={424} segs={u.segs} size={48} anchor="middle" />
					<PenRing cx={256 + i * 346} cy={408} rx={150} ry={56} at={K5.so + u.at * 6} color={INK} />
				</g>
			))}
			<Tag x={1200} y={510} t="units match R" at={K5.stays + 6} color={R_T} size={40} />
			<Framed x={96} y={570} segs={[{t: '1 kPa × 1 L = 1 J'}]} at={K5.kpa} size={52} />
			<Sx x={600} y={556} text="(1000 Pa × 0.001 m³ = 1 J)" size={30} color={GREY_T} weight={700} at={K5.kpa + 10} />
			<Sx x={1824} y={556} text="Pa with m³ also works" size={30} color={GREY_T} anchor="end" weight={700} at={K5.kpa + 20} />
			<Chip x={96} y={680} segs={[{t: 'mL'}]} at={K5.ml} size={48} color={RED_T} strike={K5.ml + 14} />
			<Tag x={96} y={880} t="÷ 1000 first" at={K5.ml + 20} color={RED_T} size={42} />
			<Syringe g={syrGeo(260, 680, 110)} id="s5" />
			<Chip x={1000} y={680} segs={[{t: '°C'}]} at={K5.kel} size={48} color={RED_T} strike={K5.kel + 14} />
			<Tag x={1000} y={880} t="+ 273.15 first" at={K5.kel + 12} color={RED_T} size={42} />
			<Plate p={THERMO} x={1220} y={600} h={320} />
			{void K5.units}{void K5.usual}{void TEAL_T}{void lerp}
		</SVG>
	);
};

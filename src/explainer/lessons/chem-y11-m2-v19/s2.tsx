// Y11 Chem M2 V19 scenes 6 to 10: the molar volumes recovered from PV = nRT (rows with the earlier molar-volume cards),
// an ideal gas calculation (g01 layout), the combined gas law (cover n and R), the weather balloon (it rises up an
// altitude strip and grows uniformly as its volume resolves, beside the calculation) and why "ideal" (three particle
// windows: ideal, crowded at high pressure, cold with particles pairing and settling as a liquid).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {BAL, BALLOON, K, VM, WE, dur} from './common';
import {HeadS, PVNRT, SmallEq, symX} from './s1';
import {
	AMB_T, Chip, Fade, Framed, GREY_T, GasWin, INK, K_T, Mol, NAVY_T, N_T, PAPER, P_T, PenArrow, Plate, RED_T, R_T, Rich, Sx, SVG, Syringe, T_T, TEAL_T, Tag, TaskStrip,
	TickMark, V_T, eq, lerp, prog, smooth, syrGeo, chipW, tw, useRun,
} from './parts';
import type {BoxRun, Seg} from './parts';

// ---------- 6. the molar volumes were here all along ----------
const K6 = K('molar-volume-check', {here: "Here's a nice", take: 'Take one mole', v: 'V equals n', so: 'so one times', ans: 'twenty-four point seven', from: 'molar volume from', zero: 'At zero degrees', ans2: 'twenty-two point seven', along: 'all along'});
const CardT: React.FC<{y: number; t: Seg[]; at: number}> = ({y, t, at}) => (
	<g>
		<rect x={1200} y={y} width={560} height={100} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={1222} y={y + 34} text="data sheet (an earlier video)" size={26} color={NAVY_T} weight={800} at={-1000} />
		<Rich x={1222} y={y + 80} segs={t} size={36} />
		<TickMark x={1730} y={y + 64} at={at + 10} />
	</g>
);
export const SceneMolar: React.FC = () => (
	<SVG>
		<HeadS />
		<SmallEq />
		<Rich x={96} y={300} segs={[{t: 'n = ', c: N_T}, {t: '1 mol', c: N_T}, {t: ',   T = 25 °C = ', c: T_T}, {t: '298.15 K', c: T_T}, {t: ',   P = 100 kPa', c: P_T}]} size={40} at={K6.take} />
		<Rich x={96} y={400} segs={eq('V = nRT ÷ P')} size={48} at={K6.v} />
		<Rich x={96} y={480} segs={[{t: '= 1 × 8.314 × 298.15 ÷ 100'}]} size={48} at={K6.so} />
		<Framed x={86} y={590} segs={[{t: '= '}, {t: '24.79 L', c: V_T}]} at={K6.ans} size={52} />
		<CardT y={440} t={[{t: '25 °C, 100 kPa: ', c: INK}, {t: '24.79 L mol⁻¹', c: V_T}]} at={K6.from} />
		<Tag x={1200} y={600} t="same number!" at={K6.from + 12} color={V_T} size={40} />
		<Rich x={96} y={720} segs={[{t: '1 × 8.314 × 273.15 ÷ 100 = '}, {t: '22.71 L', c: V_T, at: K6.ans2}]} size={44} at={K6.zero} />
		<CardT y={660} t={[{t: '0 °C, 100 kPa: ', c: INK}, {t: '22.71 L mol⁻¹', c: V_T}]} at={K6.ans2 + 10} />
		<PenArrow a={[1480, 430]} b={[1640, 270]} at={K6.along} color={NAVY_T} bend={0.2} />
		<PenArrow a={[1780, 680]} b={[1790, 270]} at={K6.along + 8} color={NAVY_T} bend={0.25} />
		<Syringe g={syrGeo(620, 820, 70)} id="s6" />
		<Sx x={96} y={870} text="1 mol of gas" size={36} color={N_T} weight={800} at={K6.take} />
		{void K6.here}{void VM}
	</SVG>
);

// ---------- 7. an ideal gas calculation ----------
const K7 = K('ideal-gas-calc', {now: 'Now a worked', what: 'What volume does', list: 'list the values', n: 'n is zero', t: 'T is thirty', t303: 'so three oh', p: 'P is ninety-five', re: 'Rearranged, V equals', that: "That's zero point", ans: 'six point six'});
const G7 = syrGeo(140, 740, 160);
const CFG7: BoxConfig = {seed: 197, frames: dur('ideal-gas-calc'), w: (1600 - 1262) * G7.k, h: (592 - 428) * G7.k, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 10}], speed: 26};
export const SceneCalc: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG7);
	const giv: {segs: Seg[]; at: number}[] = [
		{segs: [{t: 'n = 0.250 mol', c: N_T}], at: K7.n},
		{segs: [{t: 'T = 30 + 273.15 = ', c: T_T}, {t: '303.15 K', c: T_T, at: K7.t303}], at: K7.t},
		{segs: [{t: 'P = 95.0 kPa', c: P_T}], at: K7.p},
		{segs: [{t: 'R = 8.314', c: R_T}], at: K7.list},
	];
	return (
		<SVG>
			<HeadS />
			<TaskStrip text="Find V of 0.250 mol O_2 at 30 °C, 95.0 kPa" y={184} at={-1000} />
			<Rich x={96} y={330} segs={eq(PVNRT)} size={52} />
			<rect x={96} y={360} width={780} height={330} rx={16} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
			<Sx x={118} y={398} text="givens (R's units)" size={28} color="#24407a" weight={800} at={-1000} />
			{giv.map((g, i) => <Rich key={i} x={118} y={460 + i * 66} segs={g.segs} size={42} at={g.at} />)}
			<Tag x={400} y={736} t="kelvin first" at={K7.t303 + 6} color={T_T} size={36} />
			<Syringe g={G7} run={run} k="O2" u={5} id="s7" />
			<Sx x={860} y={850} text="O₂(g)" size={36} color={P_T} weight={800} at={-1000} />
			<g opacity={1 - prog(f, K7.re - 10, 12)}><Rich x={1000} y={470} segs={[{t: 'V = ?', c: V_T}]} size={110} /><Sx x={1000} y={560} text="0.250 mol O₂, 30 °C, 95.0 kPa" size={40} color={INK} weight={800} at={-1000} /></g>
			<Rich x={960} y={420} segs={eq('V = nRT ÷ P')} size={52} at={K7.re} />
			<Rich x={960} y={510} segs={[{t: '= 0.250 × 8.314 × 303.15 ÷ 95.0'}]} size={44} at={K7.that} />
			<Framed x={950} y={630} segs={[{t: '= '}, {t: '6.63 L', c: V_T}]} at={K7.ans} size={56} />
			<Tag x={1300} y={620} t="kPa and L: answer in L" at={K7.ans + 12} color={V_T} size={38} />
			{/* Review 5, V19-3: the unspoken Celsius slip is gone; the units R = 8.314 needs (scene 5) stay in view instead. */}
			<rect x={960} y={736} width={860} height={150} rx={16} fill="#fffdf8" stroke={R_T} strokeWidth={3} />
			<Rich x={986} y={796} segs={[{t: 'R = 8.314', c: R_T}, {t: ' works with', c: INK}]} size={38} />
			<Rich x={986} y={856} segs={[{t: 'P in kPa', c: P_T}, {t: ',  '}, {t: 'V in L', c: V_T}, {t: ',  '}, {t: 'T in K', c: T_T}, {t: ',  '}, {t: 'n in mol', c: N_T}]} size={38} />
			{void K7.now}{void K7.what}{void WE}
		</SVG>
	);
};

// ---------- 8. one sample: the combined gas law ----------
const K8 = K('combined-law', {often: 'Often the same', fixed: 'amount stays fixed', pv: 'P V over', comb: 'combined gas law', p1: 'P one V', any: 'Any pressure and', match: 'match on both', kel: 'must be in'});
const CFG8: BoxConfig = {seed: 198, frames: dur('combined-law'), w: 400, h: 220, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 26};
const CFG8b: BoxConfig = {seed: 199, frames: dur('combined-law'), w: 280, h: 220, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 30};
export const SceneCombined: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG8), run2 = useRun(CFG8b);
	const cov = prog(f, K8.fixed, 12);
	const SZ = 110, Y = 430;
	return (
		<SVG>
			<HeadS />
			<Rich x={960} y={Y} segs={eq(PVNRT)} size={SZ} anchor="middle" />
			{cov > 0.01 ? <g opacity={cov}>{['n', 'R'].map(s => { const x = symX(PVNRT, SZ, 960, PVNRT.indexOf(s)); return <rect key={s} x={x - 40} y={Y - 92} width={80} height={110} rx={12} fill="#8a96a8" stroke="#3f5f8a" strokeWidth={3} />; })}</g> : null}
			<Rich x={960} y={Y + 110} segs={[...eq('PV/T'), {t: ' = nR = constant', c: INK}]} size={56} anchor="middle" at={K8.pv} />
			<Tag x={100} y={520} t="same sample: n fixed" at={K8.fixed + 8} color={TEAL_T} size={40} />
			<Fade at={K8.comb}>
				<rect x={360} y={600} width={1200} height={150} rx={18} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Sx x={390} y={650} text="Combined gas law (fixed n):" size={38} color={NAVY_T} weight={800} at={-1000} />
			</Fade>
			<Framed x={390} y={726} segs={eq('P_1V_1/T_1 = P_2V_2/T_2')} at={K8.p1} size={52} />
			<Chip x={360} y={790} segs={[{t: 'kPa with kPa', c: P_T}]} at={K8.match} size={40} color={P_T} />
			<Chip x={700} y={790} segs={[{t: 'mL with mL', c: V_T}]} at={K8.match + 8} size={40} color={V_T} />
			<Tag x={1040} y={840} t="T in K" at={K8.kel} color={K_T} size={48} />
			<GasWin run={run} x={100} y={200} k="O2" u={5} id="w8" fill="#dfeaf6" frame scale={1} />
			<Sx x={100} y={460} text="state 1" size={32} color={INK} weight={800} at={-1000} />
			<GasWin run={run2} x={1530} y={200} k="O2" u={5} id="w8b" fill="#f8e0d2" frame scale={1} />
			<Sx x={1810} y={460} text="state 2: less V, hotter" size={32} color={INK} anchor="end" weight={800} at={-1000} />
			<PenArrow a={[520, 260]} b={[1500, 260]} at={-1000} color={INK} bend={-0.06} />
			<Sx x={960} y={316} text="same particles: n fixed" size={32} color={N_T} anchor="middle" weight={800} at={-1000} />
			{void K8.often}{void K8.any}{void smooth}
		</SVG>
	);
};

// ---------- 9. the weather balloon ----------
const K9 = K('weather-balloon', {here: "Here's the classic", holds: 'balloon holds fifteen', rises: 'It rises until', kel: 'In kelvin, those', t1: 'three hundred point', t2: 'two fifty point', v2: 'V two is', ans: 'thirty-one point three', lower: 'lower pressure lets', two: 'two and a half', shrinks: 'shrinks it a', wins: 'expansion wins'});
const rise9 = (f: number) => smooth((f - K9.rises) / Math.max(60, K9.ans - K9.rises));
const grow9 = (f: number) => smooth((f - K9.ans) / 40);
export const SceneBalloon: React.FC = () => {
	const f = useCurrentFrame();
	const r = rise9(f), g = grow9(f);
	const h = lerp(170, 170 * Math.cbrt(31.3 / 15.0), g);
	const by = lerp(900, 470, r);
	const w = (h / BALLOON.box[3]) * BALLOON.box[2];
	const lab: Seg[] = f < K9.rises ? [{t: '100 kPa, 27 °C, ', c: INK}, {t: '15.0 L', c: V_T}] : f < K9.ans ? [{t: '40.0 kPa, −23 °C, ', c: INK}, {t: 'V = ?', c: V_T}] : [{t: '40.0 kPa, −23 °C, ', c: INK}, {t: '31.3 L', c: V_T}];
	return (
		<SVG>
			<HeadS />
			<TaskStrip text="Find V_2 of the balloon" y={184} at={-1000} />
			<line x1={120} x2={120} y1={280} y2={920} stroke={INK} strokeWidth={4} />
			{[0, 1, 2, 3, 4].map(i => <line key={i} x1={108} x2={132} y1={920 - i * 160} y2={920 - i * 160} stroke={INK} strokeWidth={3} />)}
			<Sx x={140} y={300} text="altitude" size={30} color={INK} weight={800} at={-1000} />
			<Plate p={BALLOON} x={330 - w / 2} y={by - h} h={h} />
			<Rich x={140} y={Math.min(930, by + 36)} segs={lab} size={32} />
			<Sx x={440} y={300} text="not to scale" size={28} color={GREY_T} weight={700} at={-1000} />
			<rect x={620} y={260} width={1200} height={170} rx={16} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
			<Sx x={642} y={296} text="givens" size={28} color="#24407a" weight={800} at={-1000} />
			<Rich x={642} y={352} segs={[{t: 'P_1 = 100 kPa', c: P_T}, {t: ',  '}, {t: 'V_1 = 15.0 L', c: V_T}, {t: ',  '}, {t: 'T_1 = 27 °C', c: T_T}]} size={38} at={K9.holds} />
			<Rich x={642} y={408} segs={[{t: 'P_2 = 40.0 kPa', c: P_T}, {t: ',  '}, {t: 'T_2 = −23 °C', c: T_T}, {t: ',  '}, {t: 'V_2 = ?', c: V_T}]} size={38} at={K9.rises} />
			<g opacity={1 - prog(f, K9.kel - 10, 12)}><Rich x={900} y={620} segs={[{t: 'V_2 = ?', c: V_T}]} size={110} /></g>
			<Rich x={640} y={500} segs={[{t: 'T_1 = ', c: T_T}, {t: '300.15 K', c: T_T, at: K9.t1}, {t: ',   T_2 = ', c: T_T}, {t: '250.15 K', c: T_T, at: K9.t2}]} size={44} at={K9.kel} />
			<Rich x={640} y={580} segs={eq('V_2 = P_1V_1T_2 ÷ (P_2T_1)')} size={46} at={K9.v2} />
			<Rich x={640} y={650} segs={[{t: '= 100 × 15.0 × 250.15 ÷ (40.0 × 300.15)'}]} size={40} at={K9.v2 + 30} />
			<Framed x={630} y={750} segs={[{t: '= '}, {t: '31.3 L', c: V_T}]} at={K9.ans} size={52} />
			<Chip x={1060} y={706} segs={[{t: 'P: × 2.5 in V', c: P_T}]} at={K9.two} size={38} color={P_T} />
			<Chip x={1420} y={706} segs={[{t: 'T: × 0.83', c: T_T}]} at={K9.shrinks} size={38} color={T_T} />
			<Tag x={1060} y={830} t="lower P: bigger" at={K9.two + 8} color={RED_T} size={36} />
			<Tag x={1420} y={830} t="colder: a bit smaller" at={K9.shrinks + 8} color={T_T} size={36} />
			<Tag x={1200} y={900} t="expansion wins" at={K9.wins} color={V_T} size={44} />
			{void K9.here}{void K9.lower}{void BAL}{void AMB_T}
		</SVG>
	);
};

// ---------- 10. why "ideal" ----------
const K10 = K('why-ideal', {so: 'So why is', assumes: 'assumes three things', space: 'take up no', attract: "don't attract each", energy: 'lose any energy', close: 'very close at', far: 'far apart and', high: 'at high pressure', crowded: 'particles are crowded', low: 'at low temperature', stick: 'start to stick', liquid: 'into a liquid'});
const WX = [96, 690, 1284], WY = 290, WW = 540, WH = 400;
const CFG10: BoxConfig[] = [
	{seed: 201, frames: dur('why-ideal'), w: WW, h: WH, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 14}], speed: 26},
	{seed: 202, frames: dur('why-ideal'), w: WW, h: WH, species: [{id: 'g', r: 14, mass: 32}], initial: [{species: 'g', count: 26}], speed: 26, volume: [[0, 1], [K10.high, 1], [K10.high + 50, 0.42]]},
	{
		seed: 203, frames: dur('why-ideal'), w: WW, h: WH, species: [{id: 'g', r: 4, mass: 32}, {id: 'd', r: 6, mass: 64}], initial: [{species: 'g', count: 16}], speed: 26,
		temperature: [[0, 1], [K10.low, 1], [K10.low + 40, 0.08]], thermostat: 0.4,
		reactions: [{from: ['g', 'g'], to: ['d'], ea: 0, p: 1, activeFrom: K10.stick}],
		remove: [0, 1, 2, 3].map(i => ({at: K10.liquid + 6 + i * 10, species: 'd', count: 2})),
	},
];
const TITLES = ['everyday conditions', 'high pressure', 'low temperature'];
const Win: React.FC<{run: BoxRun; i: number; id: string}> = ({run, i, id}) => {
	const f = useCurrentFrame();
	const x = WX[i], sf = Math.min(run.frames - 1, f);
	const W = run.wallX[sf];
	const out: React.ReactNode[] = [];
	for (let s = 0; s < run.slots; s++) {
		const q = sf * run.slots + s, sp = run.sp[q];
		if (sp < 0) continue;
		const px = x + run.x[q], py = WY + run.y[q];
		if (i === 1) out.push(<circle key={s} cx={px} cy={py} r={14} fill="#f2b4ae" stroke={P_T} strokeWidth={3} />);
		else if (sp === 1) out.push(<g key={s}><circle cx={px - 5} cy={py} r={6} fill="#d8483b" stroke={INK} strokeWidth={1.5} /><circle cx={px + 5} cy={py} r={6} fill="#d8483b" stroke={INK} strokeWidth={1.5} /></g>);
		else out.push(<Mol key={s} k="O2" x={px} y={py} u={5} rot={(s * 53 + sf) % 360} />);
	}
	const liq = i === 2 ? smooth((f - K10.liquid) / 40) : 0;
	return (
		<g>
			<rect x={x} y={WY} width={WW} height={WH} fill="#dfeaf6" />
			<defs><clipPath id={id}><rect x={x} y={WY} width={W} height={WH} /></clipPath></defs>
			<g clipPath={`url(#${id})`}>{out}</g>
			{liq > 0.01 ? <rect x={x} y={WY + WH - 70 * liq} width={WW} height={70 * liq} fill="#7fa8cf" /> : null}
			{i === 1 && W < WW - 2 ? <rect x={x + W} y={WY} width={WW - W} height={WH} fill="#c9c2b4" /> : null}
			{i === 1 ? <rect x={x + W - 6} y={WY - 10} width={14} height={WH + 20} rx={4} fill={INK} /> : null}
			<rect x={x} y={WY} width={WW} height={WH} fill="none" stroke={INK} strokeWidth={4} />
			<Sx x={x} y={WY - 20} text={TITLES[i]} size={36} color={INK} weight={800} at={-1000} />
		</g>
	);
};
export const SceneIdeal: React.FC = () => {
	const runs = CFG10.map(c => useRun(c));
	return (
		<SVG>
			<HeadS />
			
			{runs.map((r, i) => <Win key={i} run={r} i={i} id={'w10' + i} />)}
			<Chip x={96} y={764} segs={[{t: 'own volume: negligible'}]} at={K10.space} size={32} color={INK} />
			<Chip x={96} y={822} segs={[{t: 'no attractions'}]} at={K10.attract} size={32} color={INK} />
			<Chip x={96} y={880} segs={[{t: 'collisions lose no energy'}]} at={K10.energy} size={32} color={INK} />
			<Sx x={96 + chipW([{t: 'collisions lose no energy'}], 32, false) + 16} y={916} text="(elastic)" size={30} color={GREY_T} weight={700} at={K10.energy + 10} />
			<Tag x={690} y={750} t="own size matters" at={K10.crowded} color={RED_T} size={42} />
			<Tag x={1284} y={750} t="slow particles stick" at={K10.stick} color={T_T} size={40} />
			<Tag x={1284} y={820} t="ideal gas law fails" at={K10.liquid} color={RED_T} size={42} />
			{/* Review 5, V19-1: "very close" belongs to the everyday window (the chips below moved down one row). */}
			<Tag x={96} y={742} t="real gases: very close" at={K10.close} color="#3f5f8a" size={38} />
			<TickMark x={96 + tw('real gases: very close', 38, true, 700) + 34} y={728} at={K10.close + 10} />
			{void K10.so}{void K10.assumes}{void K10.far}{void K10.high}{void K10.low}{void PAPER}{void GasWin}
		</SVG>
	);
};

// Y11 Chem M2 V18 scenes 7 to 11: method points and limitations (the bath rig with its safety strip, a stirring rod,
// a crossed rig with gas above the water, the sticky-plunger lag), a Charles's law calculation (g01 layout with the
// rig thumbnail warming 20 °C to 60 °C), Gay-Lussac's law (stoppered flask in the bath, tube to the pressure sensor,
// logger reading the run's model pressure as the bath warms), the secondary data (OpenStax table unchanged, its line
// and the volume line meeting at one zero) and the partner card with the memory line.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {CALC, GL, K, OS_ICPT, OS_P, OS_SLOPE, OS_T, OS_ZERO, dur, pGL, vOf, CH_T} from './common';
import {HeadS} from './s1';
import {
	AMB_T, AZ_T, BathRig, C_T, Chip, CondStrip, Fade, FlaskRig, FLR_G, Flask, Framed, GLine, GPts, GREEN_T, GREY_T, Gloss, GivensCard, INK, K_T, MemoryCard18, NAVY_T,
	P_T, PenArrow, PenRing, RED_T, RIG_BOX, RedX, Rich, Sx, SVG, Syringe, TAxes, TEAL_T, Tag, TaskStrip, TickMark, V_T, flBox, flGeo, lerp, prog, rigSealY, rp, smooth, syrGeo, tx, ty, useRun,
} from './parts';
import type {RigT, Seg, TG} from './parts';

const rigCfg = (seed: number, frames: number, volume: BoxConfig['volume']): BoxConfig => ({seed, frames, w: RIG_BOX.w, h: RIG_BOX.h, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 12}], speed: 26, volume});

// ---------- 7. method points and limitations ----------
const K7 = K('method-limits', {few: 'A few method', whole: 'whole barrel under', heat: 'Heat slowly and', stir: 'and stir', stops: 'stops changing', slides: 'slides freely', sticky: 'A sticky plunger', lags: 'lags behind', low: 'reads low', constant: 'quite constant'});
const T7: RigT = {x: 450, y: 940, s: 0.98};
const V7 = vOf(60) / 50.0;
const CFG7 = rigCfg(187, dur('method-limits'), V7);
const CFG7b = rigCfg(188, dur('method-limits'), V7);
const CHECK7: {t: string; at: number}[] = [
	{t: 'whole barrel under the water', at: K7.whole},
	{t: 'heat slowly and stir', at: K7.heat},
	{t: 'wait until V stops changing', at: K7.stops},
	{t: 'plunger slides freely', at: K7.slides},
];
export const SceneMethod: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG7), runB = useRun(CFG7b);
	const seal = rp(T7, 430, rigSealY(V7));
	const ghost = rp(T7, 430, rigSealY(V7 * 0.93));
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<rect x={96} y={184} width={1728} height={60} rx={14} fill="#eef2fa" stroke="#3f5f8a" strokeWidth={3} />
			<Sx x={122} y={226} text="Safety: gas syringe rated for 80 °C water (check the maker's rating); school hot-water method." size={30} color="#3f5f8a" weight={800} at={-1000} />
			<BathRig t={T7} run={run} id="r7" therm="60 °C" glow={prog(f, K7.heat, 12)} stir={prog(f, K7.stir, 12)} />
			<PenRing cx={seal[0]} cy={seal[1] - 40} rx={44} ry={90} at={K7.slides} color={TEAL_T} />
			{f >= K7.lags ? <rect x={ghost[0] - 30} y={ghost[1] - 8} width={60} height={16} rx={4} fill="none" stroke={AMB_T} strokeWidth={4} strokeDasharray="8 6" opacity={prog(f, K7.lags, 10)} /> : null}
			<PenArrow a={[seal[0] - 70, seal[1]]} b={[ghost[0] - 40, ghost[1]]} at={K7.lags + 6} color={AMB_T} bend={0.4} />
			<Tag x={seal[0] - 250} y={ghost[1] + 20} t="reads low" at={K7.low} color={AMB_T} size={40} />
			<Tag x={seal[0] + 70} y={seal[1] - 150} t="slides freely?" at={K7.slides + 6} color={TEAL_T} size={38} />
			{CHECK7.map((c, i) => (
				<g key={i}>
					<Rich x={1000} y={320 + i * 64} segs={[{t: c.t}]} size={40} weight={700} at={c.at} />
					<TickMark x={966} y={308 + i * 64} at={c.at + 8} />
				</g>
			))}
			<Chip x={1000} y={540} segs={[{t: 'friction: P not quite constant'}]} at={K7.constant} size={36} color={AMB_T} fill="#fbefd9" />
			<BathRig t={{x: 1280, y: 935, s: 0.5}} run={runB} id="r7b" lift={90} />
			<RedX x={1280} y={790} at={K7.whole + 16} s={46} />
			<PenRing cx={1280} cy={rp({x: 1280, y: 935, s: 0.5}, 430, 470)[1]} rx={40} ry={34} at={K7.whole + 10} color={RED_T} />
			<Tag x={1460} y={760} t="gas above the water:" at={K7.whole + 10} color={RED_T} size={38} />
			<Tag x={1460} y={808} t="wrong T" at={K7.whole + 14} color={RED_T} size={38} />
			{void K7.few}{void K7.sticky}
		</SVG>
	);
};

// ---------- 8. a Charles's law calculation ----------
const K8 = K('charles-calc', {here: "Here's a calculation", holds: 'syringe holds forty-five', warmed: 'warmed to sixty', what: "What's the new", convert: 'convert both temperatures', t1: 'two ninety-three point', t2: 'three thirty-three point', then: 'Then V two', so: 'so forty-five times', ans: 'fifty-one point one', using: 'Using Celsius would', warm: 'gentle warm-up'});
const T8: RigT = {x: 420, y: 940, s: 0.52};
const vol8 = (f: number) => lerp(CALC.V1, Number(CALC.V2), smooth((f - K8.warmed) / 60)) / 50.0;
const CFG8 = rigCfg(189, dur('charles-calc'), Array.from({length: Math.ceil(dur('charles-calc') / 5) + 1}, (_, i) => [i * 5, vol8(i * 5)] as const));
const GIV8: Seg[][] = [[{t: 'V_1 = 45.0 mL', c: V_T}, {t: ',  ', c: INK}, {t: 'T_1 = 20 °C', c: C_T}], [{t: 'T_2 = 60 °C', c: C_T}, {t: ',  ', c: INK}, {t: 'V_2 = ?', c: V_T}]];
export const SceneCalc: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG8);
	const seal = rp(T8, 430, rigSealY(vol8(f)));
	const lab = f < K8.warmed ? '45.0 mL' : f < K8.ans ? 'V₂ = ?' : '51.1 mL';
	return (
		<SVG>
			<HeadS />
			<CondStrip text="P steady" />
			<TaskStrip text="Find V_2 (constant P, n)" y={184} at={-1000} />
			<Rich x={96} y={330} segs={[{t: 'V_1/T_1 = V_2/T_2', c: V_T}, {t: '   (T in K)', c: K_T}]} size={48} />
			<GivensCard x={96} y={370} w={720} lines={GIV8} size={40} lh={62} />
			<BathRig t={T8} run={run} id="r8" therm={f < K8.warmed + 30 ? '20 °C' : '60 °C'} tC={lerp(20, 60, smooth((f - K8.warmed) / 60))} glow={prog(f, K8.warmed, 12) * (1 - prog(f, K8.warmed + 80, 20))} />
			<Sx x={rp(T8, 160, 0)[0]} y={seal[1] + 12} text={lab} size={36} color={V_T} anchor="end" weight={800} at={-1000} />
			<g opacity={1 - prog(f, K8.convert - 10, 12)}><Rich x={1100} y={560} segs={[{t: 'V_2 = ?', c: V_T}]} size={96} /><Sx x={1100} y={640} text="T: 20 °C → 60 °C at constant P" size={36} color={C_T} weight={800} at={-1000} /></g>
			<Rich x={940} y={340} segs={[{t: 'T_1 = 20 + 273.15 = ', c: C_T}, {t: '293.15 K', c: K_T, at: K8.t1}]} size={44} at={K8.convert} />
			<Rich x={940} y={420} segs={[{t: 'T_2 = 60 + 273.15 = ', c: C_T}, {t: '333.15 K', c: K_T, at: K8.t2}]} size={44} at={K8.convert + 10} />
			<Tag x={1600} y={300} t="kelvin first" at={K8.convert + 6} color={K_T} size={38} />
			<Rich x={940} y={530} segs={[{t: 'V_2 = V_1 × T_2 ÷ T_1'}]} size={48} at={K8.then} />
			<Rich x={940} y={610} segs={[{t: '= 45.0 × 333.15 ÷ 293.15'}]} size={48} at={K8.so} />
			<Framed x={930} y={720} segs={[{t: '= '}, {t: '51.1 mL', c: V_T}]} at={K8.ans} size={52} />
			<Chip x={1330} y={672} segs={[{t: 'T ↑ a little, V ↑ a little'}]} at={K8.ans + 20} size={34} color={TEAL_T} />
			<Chip x={940} y={790} segs={[{t: '135 mL (°C used)'}]} at={K8.using} size={40} color={RED_T} strike={K8.warm} />
			<Tag x={1360} y={840} t="tripled? no" at={K8.warm + 8} color={RED_T} size={44} />
			{void K8.here}{void K8.holds}{void K8.what}{void GREEN_T}
		</SVG>
	);
};

// ---------- 9. Gay-Lussac's law ----------
const K9 = K('gay-lussac-law', {fix: 'fix the volume', seal: 'Seal some air', connect: 'connect the pressure', warm: 'warm the flask', walls: "walls can't move", expand: "can't expand", faster: 'Its faster particles', harder: 'harder and more', rises: 'pressure rises', gl: "That's Gay-Lussac's law", prop: 'pressure is proportional', two: 'over T two'});
/** The bath starts warming the flask on "warm the flask" (review 5, V18-6: T and P no longer sit still while it heats). */
const temp9 = (f: number) => lerp(GL.T1, GL.T2, smooth((f - K9.warm - 20) / Math.max(30, K9.rises - K9.warm + 10)));
const FB = flBox(FLR_G);
const CFG9: BoxConfig = {
	seed: 189, frames: dur('gay-lussac-law'), w: FB.w, h: FB.h, species: [{id: 'g', r: 3, mass: 32}], initial: [{species: 'g', count: 14}], speed: 26, thermostat: 0.5,
	temperature: Array.from({length: Math.ceil(dur('gay-lussac-law') / 5) + 1}, (_, i) => [i * 5, (temp9(i * 5) + 273.15) / (GL.T1 + 273.15)] as const),
};
const LOG9 = {x: 1150, y: 330, h: 220};
export const SceneGL: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG9);
	const T = temp9(f);
	const flash = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - K9.walls) / 40))));
	return (
		<SVG>
			<HeadS />
			<CondStrip text="V fixed" />
			<FlaskRig id="fr9" run={run} reading={pGL(T).toFixed(1) + ' kPa'} therm={T.toFixed(0) + ' °C'} tC={T} log={LOG9} port={[860, 250]} flash={flash} trails={f >= K9.faster} glow={prog(f, K9.warm, 12)} />
			<Tag x={830} y={610} t="rigid: V fixed" at={K9.walls} color={NAVY_T} size={40} />
			<Tag x={1150} y={610} t="harder and more often" at={K9.harder} color={P_T} size={40} />
			<PenRing cx={LOG9.x + 180} cy={LOG9.y + 85} rx={160} ry={56} at={K9.rises} color={P_T} />
			<Sx x={1540} y={420} text="pressure" size={32} color={P_T} weight={800} at={K9.connect} />
			<Sx x={1540} y={456} text="sensor reading" size={32} color={P_T} weight={800} at={K9.connect} />
			<Fade at={K9.gl}>
				<rect x={900} y={650} width={924} height={150} rx={18} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Rich x={928} y={708} segs={[{t: "Gay-Lussac's law: ", c: NAVY_T}, {t: 'for a fixed amount of gas', w: 700}]} size={36} />
				<Rich x={928} y={766} segs={[{t: 'at constant volume, P ∝ T (in K)', w: 700}]} size={36} />
			</Fade>
			<Framed x={900} y={900} segs={[{t: 'P_1/T_1 = P_2/T_2', c: P_T}, {t: ' (T in K)', c: K_T}]} at={K9.two} size={48} />
			{void K9.fix}{void K9.seal}{void K9.expand}{void K9.prop}
		</SVG>
	);
};

// ---------- 10. secondary data: the same zero ----------
const K10 = K('secondary-data', {here: "Here's some secondary", meaning: 'meaning data someone', fixed: 'at a fixed', from: 'From minus a', climbs: 'pressure climbs from', straight: 'in a straight', ext: 'Extended backwards', same: 'the same point', zero: 'same absolute zero'});
const GP: TG = {x: 200, y: 450, w: 1000, h: 360, xMin: -300, xMax: 200, yMax: 100};
const GV: TG = {x: 200, y: 230, w: 1000, h: 130, xMin: -300, xMax: 200, yMax: 70};
/** Least-squares line of the published table (zero at OS_ZERO, about −273.08 °C). */
const osFit = (t: number) => OS_ICPT + OS_SLOPE * t;
export const SceneSecondary: React.FC = () => {
	const f = useCurrentFrame();
	const sv = prog(f, K10.same, 16);
	const at = (i: number) => Math.round(K10.from + ((K10.straight - K10.from) * i) / 6);
	return (
		<SVG>
			<HeadS />
			<CondStrip text="V fixed" />
			<Gloss x={200} y={240} term="secondary data" lines={['collected by someone else']} at={K10.here + 10} out={K10.same - 10} size={34} color={NAVY_T} />
			<TAxes g={GP} yLabel="P (kPa)" yColor={P_T} xTicks={[-300, -200, -100, 0, 100, 200]} yTicks={[0, 50, 100]} />
			<GPts g={GP} pts={OS_T.map((t, i) => [t, OS_P[i]] as [number, number])} ats={OS_T.map((_, i) => at(i))} color={P_T} />
			<GLine g={GP} a={[-100, osFit(-100)]} b={[150, osFit(150)]} at={K10.straight} color={P_T} />
			<Tag x={760} y={540} t="straight" at={K10.straight + 8} color={P_T} size={40} />
			<GLine g={GP} a={[-100, osFit(-100)]} b={[OS_ZERO, 0]} at={K10.ext} d={40} color={NAVY_T} dash="16 10" />
			<PenRing cx={tx(GP, -273.15)} cy={ty(GP, 0)} rx={34} ry={28} at={K10.same} color={AZ_T} />
			{sv > 0.01 ? <g opacity={sv} transform={`translate(${(1 - sv) * -120},0)`}>
				<TAxes g={GV} yLabel="V (mL)" yColor={V_T} xTicks={[]} yTicks={[0, 60]} xLabel={false} />
				<GPts g={GV} pts={CH_T.map(t => [t, vOf(t)] as [number, number])} ats={CH_T.map(() => -1000)} color={V_T} r={7} />
				<GLine g={GV} a={[10, vOf(10)]} b={[-273.15, 0]} at={-1000} color={NAVY_T} dash="16 10" />
				<GLine g={GV} a={[10, vOf(10)]} b={[80, vOf(80)]} at={-1000} color={V_T} />
				<Sx x={260} y={262} text="volume line (illustrative data)" size={30} color={V_T} weight={800} at={-1000} />
				<PenRing cx={tx(GV, -273.15)} cy={ty(GV, 0)} rx={30} ry={24} at={K10.same + 8} color={AZ_T} />
			</g> : null}
			<line x1={tx(GP, -273.15)} x2={tx(GP, -273.15)} y1={ty(GV, 0)} y2={ty(GP, 0)} stroke={AZ_T} strokeWidth={4} strokeDasharray="10 8" opacity={prog(f, K10.same + 16, 12)} />
			<Tag x={tx(GP, -273.15) + 50} y={420} t="the same −273 °C" at={K10.same + 16} color={AZ_T} size={38} />
			<Framed x={300} y={710} segs={[{t: '0 K', c: AZ_T}]} at={K10.zero} size={48} />
			<PenArrow a={[300, 720]} b={[tx(GP, -273.15) + 6, ty(GP, 0) - 30]} at={K10.zero + 6} color={AZ_T} bend={0.3} />
			<Sx x={1380} y={330} text="T (°C)" size={40} color={C_T} weight={800} at={-1000} />
			<Sx x={1600} y={330} text="P (kPa)" size={40} color={P_T} weight={800} at={-1000} />
			<line x1={1370} x2={1820} y1={350} y2={350} stroke={INK} strokeWidth={3} />
			{OS_T.map((t, i) => (
				<g key={t}>
					<Sx x={1380} y={402 + i * 54} text={String(t).replace('-', '−')} size={40} color={C_T} weight={800} at={-1000} />
					<Sx x={1600} y={402 + i * 54} text={OS_P[i].toFixed(1)} size={40} color={P_T} weight={800} at={-1000} />
				</g>
			))}
			{['secondary data: OpenStax,', 'Chemistry: Atoms First 2e,', 'Fig. 8.11 (°C and kPa', 'columns, unchanged)'].map((t, i) => <Sx key={i} x={1370} y={750 + i * 36} text={t} size={28} color="#3f5f8a" weight={800} at={-1000} />)}
			{void K10.meaning}{void K10.fixed}{void K10.climbs}
		</SVG>
	);
};

// ---------- 11. partners, and the memory line ----------
const K11 = K('partners-memory', {partners: 'two laws are', charles: "Charles's law fixes", free: 'the free plunger', gl: "Gay-Lussac's law fixes", rigid: 'the rigid flask', both: 'Both fix the', kelvin1: 'both need kelvin', remember: 'Remember: ratios', kelvin: 'always use kelvin'});
const COL: {x: number; title: string; rows: {t: Seg[]; at: number}[]; c: string}[] = [
	{x: 96, title: "Charles's law", c: V_T, rows: [
		{t: [{t: 'fixed: P, n', c: NAVY_T}], at: K11.charles},
		{t: [{t: 'V changes', c: V_T}], at: K11.charles + 20},
		{t: [{t: 'free plunger', c: INK}], at: K11.free},
		{t: [{t: 'V_1/T_1 = V_2/T_2', c: V_T}], at: K11.free + 20},
	]},
	{x: 990, title: "Gay-Lussac's law", c: P_T, rows: [
		{t: [{t: 'fixed: V, n', c: NAVY_T}], at: K11.gl},
		{t: [{t: 'P changes', c: P_T}], at: K11.gl + 20},
		{t: [{t: 'rigid flask', c: INK}], at: K11.rigid},
		{t: [{t: 'P_1/T_1 = P_2/T_2', c: P_T}], at: K11.rigid + 20},
	]},
];
export const ScenePartners: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<SVG>
			<HeadS />
			{COL.map((c, i) => (
				<g key={i}>
					<rect x={c.x} y={190} width={834} height={450} rx={20} fill="#fffdf8" stroke={c.c} strokeWidth={4} />
					<Sx x={c.x + 30} y={252} text={c.title} size={48} color={c.c} weight={800} at={-1000} />
					{c.rows.map((r, j) => <Rich key={j} x={c.x + 30} y={340 + j * 84} segs={r.t} size={j === 3 ? 52 : 46} at={r.at} />)}
				</g>
			))}
			<Syringe g={syrGeo(470, 360, 84)} id="sp11" />
			<Flask g={flGeo(1640, 625, 380)} id="fp11" />
			<g opacity={prog(f, K11.both, 12)}>
				<rect x={96} y={660} width={1728} height={58} rx={14} fill="#d6eeee" stroke={TEAL_T} strokeWidth={3} />
				<Sx x={960} y={702} text="both: fixed n" size={36} color={TEAL_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<g opacity={prog(f, K11.kelvin1, 12)}>
				<rect x={96} y={730} width={1728} height={58} rx={14} fill="#f8e0d2" stroke={K_T} strokeWidth={3} />
				<Sx x={960} y={772} text="both: T in K" size={36} color={K_T} anchor="middle" weight={800} at={-1000} />
			</g>
			<Tag x={1240} y={776} t="both!" at={K11.kelvin1 + 8} color={K_T} size={40} />
			<MemoryCard18 x={260} y={806} w={1400} h={140} size={52} at={K11.kelvin} />
			{void K11.partners}{void K11.remember}{void GREY_T}
		</SVG>
	);
};

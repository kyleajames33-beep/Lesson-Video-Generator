// Y11 Chem M2 V16 scenes 1 to 5: the hook and prediction (opens on chem-y11-m2-v15's real final frame, imported
// read-only: the method chips and Next chip leave, "gas: ?" stays small, the jars grow), the same number and mostly
// empty space (particle-box windows in the jars; the liquid nitrogen cube grows about 700 times), what sets a gas's
// volume (the free syringe: its plunger is the run's piston; hits on it are counted from the run), lighter particles
// move faster (two wall windows; the mass slider), and Avogadro's law (the law card; the syringe doubles its moles).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {HEAD as HEAD15} from '../chem-y11-m2-v15/s1';
import {JAR15, METHODS, METHOD_X, METHOD_Y, V15_NEXT} from '../chem-y11-m2-v15/final';
import {JAR, K, dur, hold} from './common';
import {
	AMB_T, Block, CONC_T, Chip, chipW, CondStrip, Countdown, Cube, Fade, Framed, GREY_T, GasWin, INK, JarGas, LOW_T, MolK, NAVY_T, PAPER, PB, PenArrow, PenRing, Rich, SLATE_T2, Sx, SVG, Syringe, TEAL_T, Tag,
	TickMark, Write, hitsAt, jarWin, lerp, prog, richW, smooth, syrBox, syrGeo, useRun,
} from './parts';

export const HEAD = "Avogadro's law";
export const COND = 'T = 25 °C, P = 100 kPa';
export const JAR1 = {cxs: [380, 760, 1140], bottom: 880, h: 560};
export const KINDS: MolK[] = ['H2', 'O2', 'CO2'];
export const MASSES = ['0.0813 g', '1.29 g', '1.78 g'];
const FORM = ['H_2', 'O_2', 'CO_2'];
export const MASS_N = [2.016, 32.0, 44.01];
/** One run per jar: the same eight particles, heavier ones slower. */
export const jarCfg = (i: number, frames: number, seed = 11): BoxConfig => ({seed: seed + i * 7, frames, w: 200, h: 418, species: [{id: 'g', r: 6, mass: MASS_N[i]}], initial: [{species: 'g', count: 8}], speed: 14});
const GasChip: React.FC = () => <Chip x={96} y={186} segs={METHODS[3]} at={-1000} size={32} color={AMB_T} fill="#fbefd9" />;

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: 'Here are those', twentyfive: 'at twenty-five degrees', hydrogen: 'The hydrogen has', tenth: 'less than a tenth', co2: 'The carbon dioxide is', twenty: 'more than twenty', quick: 'quick prediction', fewer: 'fewer particles', more: 'more, or', same: 'the same?'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, 8, 34));
	const out = 1 - prog(f, 0, 16);
	const h = hold('hook-prediction');
	const jh = lerp(JAR15.h, JAR1.h, u), jb = lerp(JAR15.bottom, JAR1.bottom, u);
	return (
		<SVG>
			<g opacity={out}><Sx x={96} y={150} text={HEAD15} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD} at={K1.here + 10} size={60} color={INK} cps={40} />
			<CondStrip text={COND} at={K1.twentyfive} />
			{/* v15's method chips leave; "gas: ?" stays small at the top left */}
			<g opacity={out}>
				{METHODS.slice(0, 3).map((s, i) => <Chip key={i} x={METHOD_X[i]} y={METHOD_Y} segs={s} at={-1000} size={32} color={INK} />)}
				<rect x={960 - (richW([{t: V15_NEXT}], 36) + 64) / 2} y={858} width={richW([{t: V15_NEXT}], 36) + 64} height={62} rx={20} fill={PAPER} stroke={NAVY_T} strokeWidth={4} />
				<Sx x={960 - (richW([{t: V15_NEXT}], 36) + 64) / 2 + 32} y={901} text={V15_NEXT} size={36} color={NAVY_T} weight={800} at={-1000} />
			</g>
			<g transform={`translate(${lerp(METHOD_X[3] - 96, 0, u)},${lerp(METHOD_Y - 186, 0, u)})`}><GasChip /></g>
			<Chip x={lerp(960, 760, u)} y={lerp(278, 250, u)} segs={[{t: 'same number of particles?'}]} at={-1000} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" w={880} />
			{JAR1.cxs.map((cx1, i) => {
				const cx = lerp(JAR15.cxs[i], cx1, u);
				return (
					<g key={i}>
						<PB p={JAR} cx={cx} bottom={jb} h={jh} />
						<Rich x={cx} y={jb - 0.5 * jh} segs={[{t: FORM[i]}]} size={lerp(56, 64, u)} anchor="middle" />
						<g opacity={1 - prog(f, K1.twentyfive, 14)}><Sx x={JAR15.cxs[i]} y={812} text="1.00 L, 25 °C, 100 kPa" size={30} color={INK} anchor="middle" weight={700} at={-1000} /></g>
						<Chip x={cx} y={jb - 0.35 * jh} segs={[{t: MASSES[i]}]} at={-1000} size={lerp(40, 44, u)} color={AMB_T} fill="#fbefd9" anchor="middle" />
					</g>
				);
			})}
			<PenRing cx={JAR1.cxs[0]} cy={JAR1.bottom - 0.35 * JAR1.h + 34} rx={120} ry={48} at={K1.tenth} color={AMB_T} />
			<PenRing cx={JAR1.cxs[2]} cy={JAR1.bottom - 0.35 * JAR1.h + 34} rx={100} ry={48} at={K1.twenty} color={AMB_T} />
			<Tag x={JAR1.cxs[2] + 110} y={JAR1.bottom - 0.35 * JAR1.h - 30} t="× 22" at={K1.twenty + 8} color={AMB_T} size={48} />
			{/* the masses side by side, until the prediction */}
			<Fade at={K1.hydrogen} out={K1.quick - 14}>
				<Sx x={1420} y={300} text="mass of 1.00 L" size={32} color={INK} weight={800} at={-1000} />
				{[0.0813, 1.29, 1.78].map((m, i) => (
					<g key={i}>
						<rect x={1440 + i * 130} y={620 - Math.max(4, m * 160)} width={90} height={Math.max(4, m * 160)} fill="#f6d9a3" stroke={AMB_T} strokeWidth={3} />
						<Rich x={1485 + i * 130} y={664} segs={[{t: FORM[i]}]} size={34} anchor="middle" />
					</g>
				))}
			</Fade>
			<Chip x={1440} y={580} segs={[{t: 'fewer'}]} at={K1.fewer} size={44} color={INK} />
			<Chip x={1440} y={670} segs={[{t: 'more'}]} at={K1.more} size={44} color={INK} />
			<Chip x={1440} y={760} segs={[{t: 'same'}]} at={K1.same} size={44} color={INK} />
			<Sx x={1440} y={890} text="particles in the CO₂ jar?" size={32} color={INK} weight={700} at={K1.quick} />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1720} y={720} r={60} /> : null}
			{void K1.hydrogen}{void K1.co2}
		</SVG>
	);
};

// ---------- 2. the same, and mostly empty space ----------
const K2 = K('empty-space', {same: 'The same', two: 'about two point', practical: 'molar mass practical', promised: 'promised to explain', see: 'To see why', liquid: 'liquid nitrogen', fills: 'fills about thirty-five', boil: 'Let it boil', twentyfive: 'about twenty-five litres', seven: 'around seven hundred', empty: 'almost all empty', under: 'well under one', size: 'their size hardly'});
export const JAR2S = {cxs: [150, 370, 590], bottom: 880, h: 400};
const CFG2 = [0, 1, 2].map(i => jarCfg(i, dur('empty-space')));
export const SceneSpace: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG2.map(c => useRun(c));
	const m = smooth(prog(f, K2.liquid - 10, 30));
	const wo = prog(f, K2.see, 16);
	const flip = prog(f, K2.promised, 12);
	const grow = smooth(prog(f, K2.boil + 6, 70));
	const s0 = 47, s1 = 420;
	const cs = lerp(s0, s1, grow);
	const pulse = 1 + 1.2 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - K2.size) / 26))));
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<GasChip />
			<Chip x={760} y={250} segs={[{t: 'same number of particles?'}]} at={-1000} out={K2.same + 4} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" w={880} />
			<Framed x={300} y={292} segs={[{t: 'each jar: '}, {t: '0.0403 mol = 2.43 × 10^{22} particles', c: TEAL_T}]} at={K2.two} size={42} />
			{JAR1.cxs.map((cx1, i) => {
				const cx = lerp(cx1, JAR2S.cxs[i], m), h = lerp(JAR1.h, JAR2S.h, m);
				const w = jarWin(cx, JAR1.bottom, h);
				return (
					<g key={i}>
						<JarGas cx={cx} bottom={JAR1.bottom} h={h} k={KINDS[i]} u={lerp(9, 7, m) * (i === 2 ? pulse : 1)} id={'j2' + i} run={wo > 0.01 ? runs[i] : undefined} />
						<Rich x={cx} y={lerp(w.y + 0.45 * w.h, JAR1.bottom + 50, Math.max(wo, m))} segs={[{t: FORM[i]}]} size={lerp(64, 48, m)} anchor="middle" />
						<g opacity={1 - wo}><Chip x={cx} y={JAR1.bottom - 0.35 * h} segs={[{t: MASSES[i]}]} at={-1000} size={44} color={AMB_T} fill="#fbefd9" anchor="middle" /></g>
						<TickMark x={cx + lerp(130, 90, m)} y={JAR1.bottom - 0.35 * h + 30} at={K2.same + 4} color="#2f8a5b" />
					</g>
				);
			})}
			{/* the volume cubes, to scale (side ratio about 8.9) */}
			<Fade at={K2.liquid}>
				<Cube x={1180} y={880} s={cs} fill={grow < 0.02 ? '#5f8fd0' : '#dfe9f6'} stroke={SLATE_T2} />
				{grow > 0.02 ? <Cube x={1180} y={880} s={s0} fill="#5f8fd0" stroke={SLATE_T2} /> : null}
				<Rich x={760} y={800} segs={[{t: '1 mol N_2 (liquid): '}, {t: '35 mL', c: SLATE_T2}]} size={34} at={K2.fills} />
				<PenArrow a={[1060, 812]} b={[1172, 852]} at={K2.fills + 4} color={SLATE_T2} bend={-0.2} />
			</Fade>
			<Fade at={K2.twentyfive}>
				<Rich x={1180 + s1 / 2} y={640} segs={[{t: '1 mol N_2 gas', c: SLATE_T2}]} size={40} anchor="middle" />
				<Rich x={1180 + s1 / 2} y={690} segs={[{t: '25 °C, 100 kPa: '}, {t: '24.8 L', c: SLATE_T2}]} size={36} anchor="middle" />
			</Fade>
			<Tag x={1300} y={780} t="× 700" at={K2.seven} color={SLATE_T2} size={52} />
			{/* the molar mass practical's card: the rule it used is the one just shown */}
			<Fade at={K2.practical} out={K2.liquid - 14}>
				<rect x={1400} y={340} width={424} height={170} rx={16} fill={PAPER} stroke={INK} strokeWidth={3} />
				<Sx x={1424} y={386} text="last time:" size={30} color={INK} weight={700} at={-1000} />
				<Rich x={1424} y={440} segs={[{t: '24.79 L mol^{−1}', c: SLATE_T2}]} size={44} />
				<Sx x={1424} y={486} text="at 25 °C and 100 kPa" size={30} color={INK} weight={700} at={-1000} />
				<g opacity={1 - flip}><Sx x={1410} y={552} text="explained in a later video" size={34} color={GREY_T} hand weight={700} at={-1000} /></g>
				<g opacity={flip}><Sx x={1410} y={552} text="explained now" size={40} color={TEAL_T} hand weight={700} at={-1000} /></g>
			</Fade>
			<Tag x={60} y={455} t="size: well under 1% of the space" at={K2.under} color={INK} size={38} />
			<Tag x={760} y={920} t="mostly empty space" at={K2.empty} color={GREY_T} size={40} />
			{void Block}{void CONC_T}{void LOW_T}
		</SVG>
	);
};

// ---------- 3. what sets a gas's volume ----------
const K3 = K('what-sets-volume', {what: 'So what does', never: 'never stop moving', hits: 'hits a wall', pushes: 'All those pushes', pressure: "gas's pressure", spreads: 'A gas spreads', matches: 'matches the push', hundred: 'here a hundred', often: 'how often the', hard: 'how hard each'});
export const G3 = syrGeo(130, 470, 340);
const B3 = syrBox(G3);
const CFG3: BoxConfig = {seed: 23, frames: dur('what-sets-volume'), w: B3.w, h: B3.h, species: [{id: 'g', r: 5, mass: 32}], initial: [{species: 'g', count: 12}], speed: 26, volume: [[0, 1.3], [K3.matches, 1.3], [K3.matches + 50, 1.55]]};
const CH3 = [{t: 'particles never stop moving', at: K3.never, c: INK}, {t: 'each hit: a push', at: K3.hits, c: TEAL_T}, {t: 'all the pushes: pressure', at: K3.pushes, c: LOW_T}];
const CH3X = CH3.reduce<number[]>((xs, c, i) => [...xs, i ? xs[i - 1] + chipW([{t: CH3[i - 1].t}], 34, false) + 72 : 150], []);
export const SceneVolume: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG3);
	const hits = hitsAt(run, f) - hitsAt(run, K3.hits);
	const seal = G3.X(1600) - run.wallX[Math.min(run.frames - 1, f)];
	const cy = G3.Y(510);
	const arr = prog(f, K3.matches, 12);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<GasChip />
			<Syringe g={G3} run={run} k="O2" u={7} id="s3" />
			<Rich x={96} y={330} segs={[{t: "What sets a gas's volume?", c: INK}]} size={48} />
			<Sx x={G3.X(1000)} y={G3.Y(330)} text="O₂ sealed in a syringe; the plunger is free to slide" size={32} color={INK} anchor="middle" weight={700} at={-1000} />
			{/* the pushes on the plunger */}
			<g opacity={arr}>
				{[-46, 0, 46].map((d, i) => (
					<g key={i}>
						<PenArrow a={[seal + 120, cy + d]} b={[seal + 14, cy + d]} at={K3.matches + i * 3} color={LOW_T} bend={0} width={6} />
						<PenArrow a={[seal - 130, cy + d]} b={[seal - 16, cy + d]} at={K3.matches + 6 + i * 3} color={GREY_T} bend={0} width={6} />
					</g>
				))}
			</g>
			{/* the cause in steps, written as each is said: moving particles hit the wall, each hit pushes, the pushes add up */}
			{CH3.map((c, i) => (
				<g key={i}>
					{i ? <PenArrow a={[CH3X[i] - 62, 876]} b={[CH3X[i] - 10, 876]} at={c.at} color={INK} bend={0} width={5} /> : null}
					<Chip x={CH3X[i]} y={850} segs={[{t: c.t}]} at={c.at} size={34} color={c.c} />
				</g>
			))}
			<Tag x={160} y={950} t="100 kPa = 100 kPa" at={K3.hundred} color={LOW_T} size={46} />
			<Tag x={160} y={1010} t="movable boundary: it moves until the pushes match" at={K3.hundred + 10} color={GREY_T} size={38} />
			<Chip x={260} y={186} segs={[{t: 'pressure: ', c: INK}, {t: 'the push on each square metre of wall (kPa)', w: 700}]} at={K3.pressure} size={32} color={INK} fill="#fffaf0" />
			{/* the hit counter, read from the run */}
			<Fade at={K3.hits}>
				<rect x={1330} y={200} width={494} height={150} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
				<Sx x={1352} y={246} text="hits on the plunger" size={32} color={INK} weight={700} at={-1000} />
				<Sx x={1352} y={320} text={String(Math.max(0, hits))} size={56} color={TEAL_T} weight={800} at={-1000} />
				<PenArrow a={[1330, 320]} b={[seal + 30, cy - 60]} at={K3.hits} color={TEAL_T} bend={0.15} />
			</Fade>
			<Tag x={1580} y={330} t="how often" at={K3.often} color={TEAL_T} size={40} />
			<Fade at={K3.hard}>
				<rect x={1330} y={850} width={494} height={130} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
				<Sx x={1352} y={892} text="push per hit" size={32} color={INK} weight={700} at={-1000} />
				<rect x={1352} y={910} width={300 * prog(f, K3.hard, 16)} height={50} rx={8} fill="#f2b4ae" stroke={LOW_T} strokeWidth={3} />
				<Tag x={1670} y={950} t="how hard" at={K3.hard + 4} color={LOW_T} size={36} />
			</Fade>
			<PB p={JAR} cx={1180} bottom={440} h={170} at={K3.spreads} />
			<Sx x={1262} y={424} text="rigid jar: the gas just fills it" size={28} color={INK} weight={700} at={K3.spreads} />
			{void K3.what}{void K3.never}{void K3.pushes}
		</SVG>
	);
};

// ---------- 4. lighter particles move faster ----------
const K4 = K('mass-cancels', {surprise: 'Now the surprise', sixteen: 'sixteen times lighter', expect: 'you might expect', faster: 'four times faster', quarter: 'a quarter as', many: 'four times as many', cancel: 'two effects cancel', every: 'every gas particle', average: 'on average'});
const WIN = {w: 560, h: 250, y: 330, xs: [100, 1160]};
const winCfg = (mass: number, seed: number, frames: number): BoxConfig => ({seed, frames, w: WIN.w, h: WIN.h, species: [{id: 'g', r: 5, mass}], initial: [{species: 'g', count: 10}], speed: 24});
const CFG4 = [winCfg(32, 31, dur('mass-cancels')), winCfg(2.016, 37, dur('mass-cancels')), winCfg(44.01, 41, dur('mass-cancels'))];
export const SceneMass: React.FC = () => {
	const f = useCurrentFrame();
	const rO = useRun(CFG4[0]), rH = useRun(CFG4[1]), rC = useRun(CFG4[2]);
	// the mass slider in the right window: 2.016 -> 44.01 -> 32.00
	const a = K4.cancel + 20;
	const M = f < a ? 2.016 : f < a + 60 ? lerp(2.016, 44.01, smooth((f - a) / 60)) : f < a + 120 ? 44.01 : lerp(44.01, 32.0, smooth((f - a - 120) / 60));
	const speed = Math.sqrt(32 / M), push = Math.sqrt(M / 32);
	const rightRun = M < 17 ? rH : M > 38 ? rC : rO;
	const rk: MolK = M < 17 ? 'H2' : M > 38 ? 'CO2' : 'O2';
	const shown = (v: number) => '× ' + v.toFixed(2);
	const bars = prog(f, K4.cancel, 16);
	const Panel: React.FC<{x: number; label: string; sp: string; hits: string; ph: number; phTxt: string}> = ({x, label, sp, hits, ph, phTxt}) => (
		<g>
			<Rich x={x} y={WIN.y + WIN.h + 60} segs={[{t: 'speed ', c: INK, w: 700}, {t: sp, c: SLATE_T2, at: K4.faster}]} size={40} />
			<Rich x={x} y={WIN.y + WIN.h + 116} segs={[{t: 'hits per second ', c: INK, w: 700}, {t: hits, c: TEAL_T, at: K4.many}]} size={40} />
			<Rich x={x} y={WIN.y + WIN.h + 172} segs={[{t: 'push per hit ', c: INK, w: 700}, {t: phTxt, c: LOW_T, at: K4.quarter}]} size={40} />
			<g opacity={prog(f, K4.quarter, 12)}><rect x={x + 420} y={WIN.y + WIN.h + 140} width={120 * ph} height={36} rx={6} fill="#f2b4ae" stroke={LOW_T} strokeWidth={3} /></g>
			<g opacity={bars}>
				<Rich x={x} y={WIN.y + WIN.h + 236} segs={[{t: 'average push per particle ', c: INK, w: 700}, {t: '× 1.00', c: NAVY_T}]} size={38} />
				<rect x={x} y={WIN.y + WIN.h + 256} width={540} height={34} rx={6} fill="#cfd9ee" stroke={NAVY_T} strokeWidth={3} />
			</g>
			<Sx x={x} y={WIN.y - 20} text={label} size={40} color={INK} weight={800} at={-1000} />
		</g>
	);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			{[0, 1].map(i => (
				<g key={i}>
					<GasWin run={i === 0 ? rO : rightRun} x={WIN.xs[i]} y={WIN.y} k={i === 0 ? 'O2' : rk} u={11} id={'w4' + i} fill="#dfeaf6" frame />
					<rect x={WIN.xs[i] + WIN.w - 6} y={WIN.y} width={12} height={WIN.h} fill={LOW_T} />
				</g>
			))}
			<Panel x={WIN.xs[0]} label="O₂: 32.00" sp="× 1.00" hits="× 1.00" ph={1} phTxt="× 1.00" />
			<Panel x={WIN.xs[1]} label={M < 2.1 ? 'H₂: 2.016' : 'molar mass ' + M.toFixed(2)} sp={shown(speed)} hits={shown(speed)} ph={push} phTxt={shown(push)} />
			<Tag x={760} y={420} t="÷ 16 mass" at={K4.sixteen} color={AMB_T} size={44} />
			<Tag x={760} y={680} t="× 4 speed" at={K4.faster + 6} color={SLATE_T2} size={40} />
			<Tag x={760} y={790} t="¼ push per hit" at={K4.quarter + 6} color={LOW_T} size={40} />
			<Tag x={760} y={735} t="× 4 hits" at={K4.many + 6} color={TEAL_T} size={40} />
			<TickMark x={1730} y={WIN.y + WIN.h + 228} at={K4.cancel + 10} />
			<Sx x={760} y={936} text="same temperature: same average energy of motion" size={30} color={INK} weight={700} at={K4.every} />
			{/* the mass slider */}
			<Fade at={a}>
				<Sx x={1160} y={230} text="molar mass of the gas" size={30} color={INK} weight={700} at={-1000} />
				<line x1={1160} x2={1720} y1={262} y2={262} stroke={INK} strokeWidth={5} strokeLinecap="round" />
				<circle cx={1160 + (M / 46) * 560} cy={262} r={15} fill="#f6c46a" stroke={AMB_T} strokeWidth={4} />
			</Fade>
			{void K4.surprise}{void K4.expect}{void K4.average}{void CONC_T}
		</SVG>
	);
};

// ---------- 5. Avogadro's law ----------
const K5 = K('avogadro-law', {put: 'Put it together', sameT: 'Same temperature,', sameP: 'same pressure and', sameV: 'same volume means', total: 'same total push', every: 'since every particle', number: 'the same number', law: "That's Avogadro's law", equal: 'Equal volumes of', real: 'Real gases follow', other: 'It works the', double: 'Double the moles', volume: 'double the volume'});
export const JAR5 = {cxs: [150, 420, 690], bottom: 760, h: 540};
export const G5 = syrGeo(1080, 760, 170);
const CFG5J = [0, 1, 2].map(i => jarCfg(i, dur('avogadro-law'), 51));
const B5 = syrBox(G5);
/** The syringe nozzle (screen), where the extra gas goes in. */
const NZ5: [number, number] = [G5.X(1812), G5.Y(505)];
const CFG5: BoxConfig = {seed: 61, frames: dur('avogadro-law'), w: B5.w, h: B5.h, species: [{id: 'g', r: 4, mass: 32}], initial: [{species: 'g', count: 6}], speed: 24, volume: [[0, 1], [K5.double, 1], [K5.double + 70, 2]], inject: [{at: K5.double, species: 'g', count: 6, region: 'left'}]};
export const SceneLaw: React.FC = () => {
	const f = useCurrentFrame();
	const runs = CFG5J.map(c => useRun(c));
	const run = useRun(CFG5);
	const big = prog(f, K5.double + 40, 20);
	const card = prog(f, K5.law, 14);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<CondStrip text={COND} />
			<GasChip />
			{JAR5.cxs.map((cx, i) => (
				<g key={i}>
					<JarGas cx={cx} bottom={JAR5.bottom} h={JAR5.h} run={runs[i]} k={KINDS[i]} u={8} id={'j5' + i} />
					<Rich x={cx} y={JAR5.bottom + 52} segs={[{t: FORM[i]}]} size={48} anchor="middle" />
					{i < 2 ? <Sx x={cx + 135} y={JAR5.bottom - 250} text="=" size={64} color={TEAL_T} anchor="middle" weight={800} at={K5.number} /> : null}
				</g>
			))}
			{/* the reasoning chain, then the law card */}
			<g opacity={1 - card}>
				<Chip x={880} y={220} segs={[{t: 'same T'}]} at={K5.sameT} size={60} color={NAVY_T} />
				<Chip x={1190} y={220} segs={[{t: 'same P'}]} at={K5.sameP} size={60} color={NAVY_T} />
				<Chip x={1500} y={220} segs={[{t: 'same V', c: SLATE_T2}]} at={K5.sameV} size={60} color={SLATE_T2} />
				<Rich x={880} y={420} segs={[{t: '→ same total push'}]} size={62} at={K5.total} />
				<Rich x={880} y={520} segs={[{t: 'every particle pushes equally'}]} size={52} weight={700} at={K5.every} />
				<Rich x={880} y={630} segs={[{t: '→ same number of particles', c: TEAL_T}]} size={60} at={K5.number} />
			</g>
			<g opacity={card}>
				<rect x={800} y={210} width={1024} height={290} rx={20} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
				<Sx x={830} y={262} text="Avogadro's law" size={40} color={NAVY_T} weight={800} at={-1000} />
				<Rich x={830} y={330} segs={[{t: 'Equal volumes of gases, at the same'}]} size={42} weight={700} />
				<Rich x={830} y={392} segs={[{t: 'temperature and pressure, contain'}]} size={42} weight={700} />
				<Rich x={830} y={454} segs={[{t: 'equal numbers of particles.', c: TEAL_T}]} size={42} weight={800} />
				<PenRing cx={1110} cy={440} rx={290} ry={40} at={K5.equal + 40} color={TEAL_T} />
			</g>
			<Sx x={810} y={548} text="ideal-gas behaviour: very close at everyday conditions" size={30} color={INK} weight={700} at={K5.real} />
			<Fade at={K5.other}>
				{/* the cap comes off while the extra 2.00 x 10^-3 mol goes in through the nozzle, then goes back on */}
				<Syringe g={G5} run={run} k="O2" u={6} id="s5" cap={!(f >= K5.double - 8 && f < K5.double + 46)} />
				<Fade at={K5.double - 6} out={K5.double + 46}>
					<PenArrow a={[NZ5[0] + 10, NZ5[1] - 120]} b={[NZ5[0] + 4, NZ5[1] - 26]} at={K5.double - 6} color={SLATE_T2} bend={0} width={6} />
					<Sx x={NZ5[0] - 10} y={NZ5[1] - 136} text="+ more O₂" size={32} color={SLATE_T2} anchor="end" weight={800} at={-1000} />
				</Fade>
				<g opacity={1 - big}><Chip x={1100} y={686} segs={[{t: '2.00 × 10^{−3} mol: 49.6 mL', c: SLATE_T2}]} at={-1000} size={34} color={SLATE_T2} /></g>
				<g opacity={big}><Chip x={1100} y={686} segs={[{t: '4.00 × 10^{−3} mol: 99.2 mL', c: SLATE_T2}]} at={-1000} size={34} color={SLATE_T2} /></g>
			</Fade>
			<Rich x={96} y={910} segs={[{t: 'V ∝ n', c: SLATE_T2}, {t: ' (same T and P): '}, {t: 'V_1 ÷ n_1 = V_2 ÷ n_2'}]} size={44} at={K5.volume - 20} />
			<Tag x={96} y={866} t="× 2 moles, × 2 volume" at={K5.double + 50} color={SLATE_T2} size={44} />
			{void K5.put}
		</SVG>
	);
};

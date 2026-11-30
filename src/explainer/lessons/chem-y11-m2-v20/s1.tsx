// Y11 Chem M2 V20 scenes 1 to 5: the hook (opens on chem-y11-m2-v19's real final frame, imported read-only; the
// earlier mass-balance practical as a thumbnail; givens; prediction with a 3 s countdown on the hold), volume counts
// the gas made (two coded volume bars), the set-up (the flask states swap, the bung seats, the timer starts; the
// upturned burette crossed; the displacement window), progress (the time scrubber drives the plunger, the curve, the
// table, the readouts and the progress bar; the flask goes spent at the plateau) and the final reading (rates in one
// sentence with a particle-box inset; warm gas, then the room's temperature and pressure).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BoxConfig} from '../../sims/particle-box';
import {V19Final} from '../chem-y11-m2-v19/final';
import {BURETTE, FIZZ, FL_ACID, FL_CHIPS, FL_FIZZ, FL_SPENT, K, ROOM, RT, RV, THERMO, cue, dur, hold, vAtT} from './common';
import {
	AMB_T, Axes, Bubbles, CO2_C, Chip, CondStrip, Countdown, Fade, Fn, Framed, GREY_T, GS19, GasWin, Gloss, INK, MASS_T, MOL_T, NAVY_T, PAPER, PROG_T, PenArrow, PenRing, Plate, Pts, Queue, RED_T, Rich,
	RedX, Rig20, Sx, SVG, T_T, TEAL_T, Tag, TickMark, V_T, Write, eq, fzPt, gX, gY, lerp, prog, smooth, useRun,
} from './parts';
import type {GraphG} from './parts';

export const HEAD = 'Gas volumes in reactions';
export const HeadS: React.FC = () => <Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />;
export const PVCard: React.FC = () => (
	<g>
		<rect x={96} y={186} width={324} height={74} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={4} />
		<Rich x={258} y={240} segs={eq('PV = nRT')} size={44} anchor="middle" />
	</g>
);
export const COND_M = `T = ${ROOM.T.toFixed(1)} °C, P = ${ROOM.P} kPa (measured)`;

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's the flask", mass: 'mass-balance practical', catch: 'we catch it', holds: 'flask holds zero', taken: 'taken as calcium', twenty: 'in twenty millilitres', plenty: 'plenty of acid', quick: 'quick prediction', twice: 'twice the mass', same: 'be the same', double: 'double,', half: 'or half'});
const ml1 = (f: number) => 3 + 5 * Math.min(1, f / Math.max(1, dur('hook-prediction')));
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const a = prog(f, 0, 20);
	const h = hold('hook-prediction');
	return (
		<SVG>
			{f < 22 ? <g opacity={1 - a}><V19Final /></g> : null}
			<g opacity={a}>
				<Write x={96} y={150} text={HEAD} at={20} size={60} color={INK} cps={40} />
				<CondStrip text={`room: ${ROOM.T.toFixed(1)} °C, ${ROOM.P} kPa`} />
				<PVCard />
				<Rig20 plates={[{p: FIZZ, o: 1}]} mL={ml1(f)} wisps={-1000} ring={K1.catch} />
				<Sx x={fzPt(700, 131)[0] + 30} y={fzPt(700, 131)[1] - 30} text="CO₂(g)" size={34} color={INK} weight={800} at={-1000} />
				<Fade at={K1.mass} out={K1.catch + 20}>
					<rect x={1180} y={186} width={600} height={250} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={3} />
					<Sx x={1200} y={226} text="mass-balance practical (earlier)" size={30} color={INK} weight={800} at={-1000} />
					<Plate p={FL_FIZZ} x={1210} y={246} h={170} />
					<line x1={1420} x2={1420} y1={260} y2={410} stroke={INK} strokeWidth={3} /><line x1={1420} x2={1750} y1={410} y2={410} stroke={INK} strokeWidth={3} />
					<path d="M1420,280 Q1500,360 1740,380" fill="none" stroke={MASS_T} strokeWidth={5} />
					<Sx x={1600} y={300} text="149.80 g" size={34} color={MASS_T} weight={800} at={-1000} />
					<Sx x={1440} y={400} text="mass lost = gas escaped" size={26} color={INK} weight={700} at={-1000} />
				</Fade>
				<rect x={560} y={700} width={1264} height={150} rx={16} fill="#eef2fa" stroke="#24407a" strokeWidth={3} />
				<Sx x={582} y={736} text="givens" size={28} color="#24407a" weight={800} at={-1000} />
				<Rich x={582} y={788} segs={[{t: 'CaCO_3 (marble chips): 0.300 g', c: MASS_T}]} size={38} at={K1.holds} />
				<Rich x={582} y={834} segs={[{t: 'HCl: 20.0 mL, 1.00 mol L⁻¹ (excess)', c: INK}]} size={34} at={K1.twenty} />
				<Chip x={1360} y={752} segs={[{t: 'chips: limiting'}]} at={K1.plenty} size={36} color={TEAL_T} />
				<Chip x={560} y={868} segs={[{t: 'same'}]} at={K1.same} size={40} color={INK} />
				<Chip x={760} y={868} segs={[{t: 'double'}]} at={K1.double} size={40} color={INK} />
				<Chip x={1000} y={868} segs={[{t: 'half'}]} at={K1.half} size={40} color={INK} />
				<Sx x={1180} y={910} text="twice the chips: final gas volume?" size={34} color={INK} weight={700} at={K1.twice} />
				{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1700} y={310} r={56} /> : null}
			</g>
			{void K1.here}{void K1.taken}{void K1.quick}
		</SVG>
	);
};

// ---------- 2. volume counts the gas made ----------
const K2 = K('volume-counts-gas', {double: 'Double.', chips: 'The chips run', twice: 'Twice the chips', moles: 'twice the moles', same: 'same temperature and', why: "That's why a", made: 'reaction made'});
export const SceneCounts: React.FC = () => {
	const f = useCurrentFrame();
	const g1 = 1, g2 = prog(f, K2.twice, 24);
	const B = 860, U = 4.2;
	return (
		<SVG>
			<HeadS />
			<CondStrip text={`same T and P`} />
			<Framed x={96} y={260} segs={[{t: 'double'}]} at={K2.double} size={48} />
			<rect x={200} y={B - 71 * U * g1} width={260} height={71 * U * g1} rx={10} fill="#bcd3ee" stroke={V_T} strokeWidth={4} />
			<rect x={580} y={B - 142 * U * g2} width={260} height={142 * U * g2} rx={10} fill="#bcd3ee" stroke={V_T} strokeWidth={4} />
			<Rich x={330} y={B + 50} segs={[{t: '0.300 g', c: MASS_T}, {t: ' → ≈ 71 mL', c: V_T}]} size={38} anchor="middle" />
			<Rich x={710} y={B + 50} segs={[{t: '0.600 g', c: MASS_T}, {t: ' → ≈ 142 mL', c: V_T}]} size={38} anchor="middle" at={K2.twice} />
			<Sx x={850} y={560} text="theoretical: would need a bigger syringe" size={30} color={GREY_T} weight={700} at={K2.twice + 10} />
			<Chip x={330} y={640} segs={[{t: 'n'}]} at={K2.moles} size={44} color={MOL_T} anchor="middle" />
			<Chip x={710} y={380} segs={[{t: '2n'}]} at={K2.moles + 8} size={44} color={MOL_T} anchor="middle" />
			<Tag x={480} y={560} t="× 2" at={K2.moles + 14} color={MOL_T} size={48} />
			<PenArrow a={[465, 600]} b={[575, 460]} at={K2.moles + 10} color={MOL_T} bend={-0.2} />
			<Fade at={K2.same}>
				<rect x={1080} y={220} width={740} height={110} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={3} />
				<Sx x={1100} y={254} text="memory aid (an earlier video)" size={26} color={INK} hand at={-1000} />
				<Rich x={1450} y={306} segs={[{t: 'Same T, same P, same V: same number', c: INK}]} size={36} anchor="middle" hand weight={700} />
			</Fade>
			<Tag x={1100} y={440} t="chips limiting: they set n(CO₂)" at={K2.chips} color={MOL_T} size={40} />
			<Framed x={1090} y={680} segs={[{t: 'gas volume', c: V_T}, {t: ' → '}, {t: 'moles of gas', c: MOL_T}]} at={K2.made} size={52} />
			{void K2.why}
		</SVG>
	);
};

// ---------- 3. the set-up ----------
const K3 = K('set-up', {here: "Here's the set-up", pour: 'Pour the acid', chips: 'add the chips', bung: 'push the bung', timer: 'start the timer', syr: 'A gas syringe', over: 'collecting over water', dissolves: 'dioxide dissolves in', even: 'And even though', air: 'air from the', every: 'every millilitre of', pushes: 'pushes one millilitre', made: 'volume of gas'});
export const SceneSetup: React.FC = () => {
	const f = useCurrentFrame();
	const c = prog(f, K3.chips, 14), z = prog(f, K3.bung + 20, 14);
	const seat = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - K3.bung) / 18)));
	// Review 5, V20-2: the bung waits above the neck while the acid and chips go in, slides in on "push the bung".
	const bung = {lift: 60 * (1 - smooth(prog(f, K3.bung, 18))), off: 1 - prog(f, K3.bung + 18, 8)};
	const ts = f < K3.timer ? 0 : (f - K3.timer) / 30;
	const t = Math.floor(ts);
	const mL = vAtT(ts);
	const [bx, by] = fzPt(560, 345);
	return (
		<SVG>
			<HeadS />
			<rect x={96} y={184} width={1728} height={60} rx={14} fill="#eef2fa" stroke="#3f5f8a" strokeWidth={3} />
			<Sx x={122} y={226} text="Safety: approved school method; syringe free to move, never a capped vessel; clamps; eye protection." size={30} color="#3f5f8a" weight={800} at={-1000} />
			<Rig20 plates={[{p: FL_ACID, o: 1 - c}, {p: FL_CHIPS, o: c * (1 - z)}, {p: FIZZ, o: z}]} bung={bung} mL={mL} wisps={f >= K3.timer ? K3.timer : undefined} />
			{seat > 0.01 ? <rect x={bx - 60} y={by - 40 + seat * 10} width={120} height={70} rx={10} fill="none" stroke={TEAL_T} strokeWidth={5} opacity={seat} /> : null}
			<Rich x={560} y={760} segs={[{t: 't = ', c: INK}, {t: t + ' s', c: V_T}]} size={52} at={K3.timer} />
			<Plate p={BURETTE} x={1660} y={270} h={330} />
			{/* Review 5, V20-1 (root ruling 1 Dec 2026): the method is struck, never the true reason. */}
			<Chip x={1180} y={300} segs={[{t: 'collect over water'}]} at={K3.over} size={34} color={RED_T} strike={K3.dissolves + 10} />
			<RedX x={1710} y={436} at={K3.dissolves + 10} s={30} />
			<Tag x={1180} y={420} t="CO₂ dissolves: reads low" at={K3.dissolves + 16} color={RED_T} size={40} />
			<Queue x={1060} y={730} w={760} h={130} at={K3.every} every={36} n={6} />
			<Sx x={1060} y={712} text="cut-away: air (light) and CO₂ (dark)" size={30} color={INK} weight={800} at={K3.air} />
			<Tag x={500} y={880} t="1 mL made → 1 mL in the syringe" at={K3.made} color={V_T} size={40} />
			{void K3.here}{void K3.pour}{void K3.syr}{void K3.even}{void K3.pushes}{void GS19}{void CO2_C}
		</SVG>
	);
};

// ---------- 4. progress: the volume-time curve ----------
const K4 = K('progress-curve', {now: 'Now read the', fast: 'plunger moves fast', stops: 'it stops, at', flat: 'That flat line', progress: 'also shows progress', meaning: 'meaning how much', one: 'One carbonate gives', sixty: 'at sixty seconds', reacted: 'carbonate has reacted'});
const G4: GraphG = {x: 200, y: 260, w: 900, h: 420, xMin: 0, xMax: 330, yMax: 80};
/** The set-up's timer carries on: scene 4 starts where scene 3's clock stopped. */
export const T3END = (dur('set-up') - cue('set-up', 'start the timer')) / 30;
const tAt4 = (f: number) => {
	if (f < K4.now) return T3END + (f / Math.max(1, K4.now)) * 3;
	if (f < K4.stops + 10) return lerp(T3END + 3, 330, smooth((f - K4.now) / Math.max(1, K4.stops + 10 - K4.now)));
	// Review 5, V20-4: the scrub back to t = 60 s starts on "at sixty seconds", so 45.0 mL shows as it is spoken.
	if (f < K4.sixty) return 330;
	return lerp(330, 60, smooth((f - K4.sixty) / 24));
};
export const SceneProgress: React.FC = () => {
	const f = useCurrentFrame();
	const t = tAt4(f), V = vAtT(t);
	const tMax = f < K4.stops + 10 ? t : 330;
	// The thumbnail follows the scrubbed clock: chips remain while t < 270 s (the reaction is still going).
	const spent = smooth((t - 255) / 15);
	const pr = V / 71.0;
	return (
		<SVG>
			<HeadS />
			<CondStrip text={`room: ${ROOM.T.toFixed(1)} °C, ${ROOM.P} kPa`} />
			<Axes g={G4} xLabel="t (s)" yLabel="V (mL)" xTicks={[0, 60, 120, 180, 240, 300]} yTicks={[0, 20, 40, 60, 80]} />
			<Pts g={G4} pts={RT.filter(x => x <= tMax).map((x, i) => [x, RV[i]] as [number, number])} at={-1000} color={V_T} />
			<Fn g={G4} fn={vAtT} a={0} b={Math.max(1, tMax)} at={-1000} color={V_T} width={4} />
			<circle cx={gX(G4, t)} cy={gY(G4, V)} r={14} fill={AMB_T} stroke={INK} strokeWidth={3} />
			<line x1={G4.x} x2={G4.x + G4.w} y1={gY(G4, 71)} y2={gY(G4, 71)} stroke={V_T} strokeWidth={3} strokeDasharray="12 9" opacity={prog(f, K4.stops, 12)} />
			<Framed x={760} y={gY(G4, 71) - 20} segs={[{t: '71.0 mL', c: V_T}]} at={K4.stops} size={40} />
			<Sx x={1100} y={G4.y - 20} text="illustrative data" size={28} color={GREY_T} anchor="end" weight={700} at={-1000} />
			{/* the table strip along the bottom */}
			<Sx x={96} y={850} text="t (s)" size={30} color={INK} weight={800} at={-1000} />
			<Sx x={96} y={900} text="V (mL)" size={30} color={V_T} weight={800} at={-1000} />
			{RT.map((x, i) => (x <= tMax ? <g key={x}><Sx x={236 + i * 78} y={850} text={String(x)} size={30} color={INK} weight={800} at={-1000} /><Sx x={236 + i * 78} y={900} text={RV[i].toFixed(i ? 1 : 0)} size={30} color={V_T} weight={800} at={-1000} /></g> : null))}
			{/* readouts and the progress bar */}
			<Plate p={FIZZ} x={1640} y={260} h={230} o={1 - spent} />
			<Plate p={FL_SPENT} x={1640} y={260} h={230} o={spent} />
			<Rich x={1200} y={300} segs={[{t: 't = ', c: INK}, {t: t.toFixed(0) + ' s', c: V_T}]} size={52} />
			<Rich x={1200} y={370} segs={[{t: 'V = ', c: INK}, {t: V.toFixed(1) + ' mL', c: V_T}]} size={52} />
			<rect x={1200} y={410} width={400} height={36} rx={10} fill={PAPER} stroke={PROG_T} strokeWidth={3} />
			<rect x={1200} y={410} width={400 * pr} height={36} rx={10} fill={PROG_T} opacity={0.75} />
			<Sx x={1610} y={440} text={(pr * 100).toFixed(0) + '%'} size={36} color={PROG_T} weight={800} at={-1000} />
			<Sx x={1200} y={480} text="fraction of final collected volume" size={28} color={PROG_T} weight={800} at={-1000} />
			{/* The finished-state checklist steps back while the clock is scrubbed to t = 60 s. */}
			<g opacity={1 - 0.7 * prog(f, K4.sixty, 16)}>
			{['flat line', 'no chips left', 'acid in excess'].map((s, i) => (
				<g key={s}><Rich x={1240} y={560 + i * 52} segs={[{t: s}]} size={36} weight={700} at={K4.flat + i * 12} /><TickMark x={1214} y={548 + i * 52} at={K4.flat + i * 12 + 6} /></g>
			))}
			<Tag x={1520} y={612} t="all three: finished" at={K4.flat + 46} color="#3f5f8a" size={36} />
			</g>
			<Gloss x={1180} y={700} term="progress" lines={['how much has reacted so far']} at={K4.progress} size={30} color={PROG_T} />
			<Chip x={1180} y={780} segs={[{t: 'CaCO_3 : CO_2 = 1 : 1'}]} at={K4.one} size={34} color={MOL_T} />
			<Framed x={1190} y={900} segs={[{t: '45.0 ÷ 71.0 ≈ 63%', c: PROG_T}]} at={K4.reacted} size={40} />
			<PenRing cx={gX(G4, 60)} cy={gY(G4, 45)} rx={34} ry={30} at={K4.reacted} color={PROG_T} />
			{void K4.fast}{void K4.meaning}{void Bubbles}{void T_T}{void GasWin}
		</SVG>
	);
};

// ---------- 5. slowing down, and the final reading ----------
const K5 = K('final-reading', {why: 'Why does it', chips: 'chips get smaller', fewer: 'fewer reacting collisions', rates: 'reaction rates later', before: 'Before the final', warms: 'warms the gas', room: 'back at room', record: "record the room's", kpa: 'one point three'});
const CFG5: BoxConfig = {seed: 205, frames: dur('final-reading'), w: 560, h: 290, species: [{id: 'a', r: 5, mass: 1}], initial: [{species: 'a', count: 18}], speed: 5, remove: [0, 1, 2, 3, 4, 5].map(i => ({at: K5.chips + 20 + i * 24, species: 'a', count: 1}))};
const mL5 = (f: number) => 71.0 + 1.5 * prog(f, K5.warms, 30) * (1 - prog(f, K5.room + 10, 40));
export const SceneFinal: React.FC = () => {
	const f = useCurrentFrame();
	const run = useRun(CFG5);
	const chip = lerp(170, 90, smooth((f - K5.chips) / 150));
	const warm = prog(f, K5.warms, 20) * (1 - prog(f, K5.room + 10, 40));
	return (
		<SVG>
			<HeadS />
			<CondStrip text={f < K5.kpa ? `room: ${ROOM.T.toFixed(1)} °C, ${ROOM.P} kPa` : COND_M} flash={K5.kpa} x={1150} w={674} />
			<g transform="translate(-40,40) scale(0.66)">
				<Rig20 plates={[{p: FL_SPENT, o: 1}]} mL={mL5(f)} glow={warm} label={false} ticks={false} />
			</g>
			<Rich x={560} y={500} segs={[{t: 'V = ', c: INK}, {t: mL5(f).toFixed(1) + ' mL', c: V_T}]} size={48} />
			<Tag x={560} y={570} t="warm gas: bigger" at={K5.warms + 10} out={K5.room + 30} color={T_T} size={38} />
			{/* the rates inset */}
			<rect x={1220} y={200} width={600} height={360} rx={16} fill={PAPER} stroke={INK} strokeWidth={3} />
			<GasWin run={run} x={1240} y={250} k="He" u={10} id="g5" />
			<rect x={1290} y={400 - chip / 2} width={chip} height={chip} rx={12} fill="#efece4" stroke={INK} strokeWidth={3} />
			<Sx x={1240} y={590} text="rates: a later video" size={28} color={GREY_T} weight={700} at={K5.rates} />
			<Tag x={1240} y={640} t="smaller chips, fewer acid particles: fewer hits per second" at={K5.fewer} color={PROG_T} size={30} />
			<Sx x={1240} y={230} text="chip in acid (close up)" size={28} color={INK} weight={800} at={-1000} />
			<Plate p={THERMO} x={120} y={680} h={240} />
			<Rich x={170} y={820} segs={[{t: ROOM.T.toFixed(1) + ' °C', c: T_T}]} size={52} />
			<Sx x={190} y={740} text="room thermometer" size={30} color={INK} weight={800} at={-1000} />
			<PenRing cx={250} cy={800} rx={150} ry={70} at={K5.record} color={T_T} />
			<PenRing cx={750} cy={805} rx={240} ry={70} at={K5.record + 10} color={RED_T} />
			<g>
				<rect x={540} y={760} width={420} height={90} rx={14} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
				<Sx x={750} y={822} text={`${ROOM.P} kPa`} size={52} color="#ff8a7a" anchor="middle" weight={800} at={-1000} />
				<Sx x={540} y={746} text="barometer" size={30} color={INK} weight={800} at={-1000} />
			</g>
			<Sx x={1000} y={790} text="school barometer: local station pressure," size={28} color={GREY_T} weight={700} at={K5.record + 20} />
			<Sx x={1000} y={826} text="not the sea-level value" size={28} color={GREY_T} weight={700} at={K5.record + 20} />
			{void K5.why}{void K5.before}{void RED_T}{void CO2_C}
		</SVG>
	);
};

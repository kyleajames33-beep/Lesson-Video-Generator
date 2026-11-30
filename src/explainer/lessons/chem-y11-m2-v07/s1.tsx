// Y11 Chem M2 V07 scenes 1 to 5: the hook on ws-v06's final frame (ribbon, oxide dish, equation, model panel) with the
// more / less / same prediction and its ring; why more (Mg and O2 particles combine; the crucible and the balance
// reading rises; the copper sulfate contrast); the mole bridge (banks, piers, three spans, the step-1 banner and the
// memory card), then the magnesium example in the g01 layout (ratio, tiles, n(Mg); n(MgO), MM, the framed 16.6 g and
// the units).
// chem-y11-ws-v06 is not built yet, so the opening frame is drawn here from its design's "Final frame" line.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CRU_WHITE, DISH, K, OPEN_CRU, RIBBON, dur, hold, ph, pw} from './common';
import {
	AMB_S, AMB_T, BalanceRead, Bridge, BridgeIcon, Chip, Countdown, ELC, ETile, Fade, Framed, INK, NAVY_T, PAPER, PenArrow, PenRing, Plate, Rich, SVG, Sx, TEAL_S, TEAL_T,
	TaskStrip, TickMark, Write, lerp, prog, richW, smooth,
} from './parts';
import type {Seg} from './parts';

const SVGC: React.FC<{children: React.ReactNode}> = ({children}) => <SVG>{children}</SVG>;
export const HEAD = 'From reactant mass to product mass';
export const Head: React.FC<{at?: number}> = ({at = -1000}) => <Write x={96} y={150} text={HEAD} at={at} size={60} color={INK} cps={40} />;
/** "2Mg + O2 → 2MgO" with the two coefficients optionally outlined amber. */
export const EQ1: Seg[] = [{t: '2', c: TEAL_T}, {t: 'Mg + O_2 → '}, {t: '2', c: TEAL_T}, {t: 'MgO'}];
export const EqMg: React.FC<{x: number; y: number; size: number; ring?: number; anchor?: 'start' | 'middle'}> = ({x, y, size, ring, anchor = 'start'}) => {
	const W = richW(EQ1, size);
	const x0 = anchor === 'middle' ? x - W / 2 : x;
	const c1 = x0 + richW([{t: '2'}], size) / 2, c2 = x0 + richW([{t: '2Mg + O_2 → '}], size) + richW([{t: '2'}], size) / 2;
	return (
		<g>
			<Rich x={x0} y={y} segs={EQ1} size={size} weight={800} />
			{ring !== undefined ? <><PenRing cx={c1} cy={y - size * 0.34} rx={size * 0.42} ry={size * 0.55} at={ring} color={AMB_S} seed={3} /><PenRing cx={c2} cy={y - size * 0.34} rx={size * 0.42} ry={size * 0.55} at={ring + 6} color={AMB_S} seed={5} /></> : null}
		</g>
	);
};

// ---------- the opening board (ws-v06's final frame) ----------
export const RIB1 = {x: 96, y: 420, w: 480}, DISH1 = {x: 780, y: 400, w: 500};
const NEXT_WS6 = 'Next: How do we calculate product mass from a reactant mass?';
const MODEL = ['moles count particles', 'n = m ÷ MM', 'ratios come from moles'];
export const ModelPanel: React.FC = () => (
	<g>
		<rect x={1440} y={186} width={384} height={232} rx={18} fill="#eef7f6" stroke={TEAL_S} strokeWidth={3} />
		<Sx x={1462} y={226} text="the model" size={32} color={TEAL_T} hand at={-1000} />
		{MODEL.map((t, i) => <Sx key={t} x={1462} y={282 + i * 52} text={t} size={32} color={TEAL_T} weight={800} at={-1000} />)}
	</g>
);
export const OpeningBoard: React.FC<{chipOut?: number; dishLabel?: React.ReactNode}> = ({chipOut, dishLabel}) => (
	<>
		<EqMg x={690} y={300} size={72} anchor="middle" />
		<Plate p={RIBBON} x={RIB1.x} y={RIB1.y} h={ph(RIBBON, RIB1.w)} />
		<Chip x={RIB1.x + RIB1.w / 2} y={730} segs={[{t: '10.0 g Mg'}]} at={-1000} size={44} color={AMB_T} anchor="middle" />
		<path d="M600,560 L740,560 M716,540 L742,560 L716,580" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
		<Plate p={DISH} x={DISH1.x} y={DISH1.y} h={ph(DISH, DISH1.w)} />
		{dishLabel ?? <Chip x={DISH1.x + DISH1.w / 2} y={750} segs={[{t: '? g MgO'}]} at={-1000} size={44} color={AMB_T} anchor="middle" />}
		<ModelPanel />
		<Fade at={-1000} out={chipOut}><Chip x={960} y={860} segs={[{t: NEXT_WS6}]} at={-1000} color={NAVY_T} size={38} anchor="middle" /></Fade>
	</>
);

// ---------- 1. hook and prediction ----------
const K1 = K('hook-prediction', {here: "Here's the question", burns: 'burns in oxygen', make: 'Make a quick', more: 'more than ten', less: 'less', same: 'same'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const glare = prog(f, K1.burns, 8) * (1 - prog(f, K1.burns + 40, 20));
	return (
		<SVGC>
			<OpeningBoard chipOut={8} />
			{glare > 0.01 ? <g opacity={glare}><circle cx={420} cy={520} r={46} fill="#ffffff" /><circle cx={420} cy={520} r={80} fill="#ffffff" opacity={0.45} /></g> : null}
			<Chip x={1460} y={470} segs={[{t: 'more'}]} at={K1.more} size={48} color={INK} hand />
			<Chip x={1460} y={570} segs={[{t: 'less'}]} at={K1.less} size={48} color={INK} hand />
			<Chip x={1460} y={670} segs={[{t: 'same'}]} at={K1.same - 4} size={48} color={INK} hand />
			<Countdown start={hold('hook-prediction').startFrame} end={hold('hook-prediction').endFrame} x={1720} y={800} r={56} ringFrom={K1.make} />
			<Write x={780} y={900} text="10.0 g in → ?" at={K1.make + 20} size={50} color={AMB_T} />
			<PenArrow a={[400, 790]} b={[770, 880]} at={K1.make + 30} color={AMB_S} bend={0.15} />
			<Head at={K1.same - 30} />
			{void K1.here}
		</SVGC>
	);
};

// ---------- 2. more, and why ----------
const K2 = K('why-more', {more: 'More', joins: 'Burning joins', lab: 'see it in the lab', crucible: 'in a crucible', up: 'goes up', cuso4: 'copper sulfate', here: 'Here, something joins', much: 'by how much', cant: "We can't read", count: 'count moles'});
const MG_R = 40, O_R = 34;
export const SceneWhyMore: React.FC = () => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, K2.joins + 10, 50));
	const mg: [number, number][] = [[1080, 280], [1080, 380]];
	const oFrom: [number, number][] = [[1250 - O_R * 0.75, 330], [1250 + O_R * 0.75, 330]];
	const oTo: [number, number][] = [[1600 + MG_R + O_R - 6, 280], [1600 + MG_R + O_R - 6, 380]];
	const mgTo: [number, number][] = [[1600, 280], [1600, 380]];
	const read = f >= K2.up ? '25.523 g' : '25.363 g';
	const crH = 440;
	return (
		<SVGC>
			<Head />
			<Chip x={96} y={186} segs={[{t: 'more'}]} at={-1000} size={44} color={INK} hand />
			<TickMark x={250} y={220} at={K2.more} s={1.3} />
			{/* the crucible on the burner and the balance */}
			<Plate p={OPEN_CRU} x={96} y={290} h={crH} />
			<BalanceRead x={420} y={420} h={330} reading={read} size={46} />
			<PenRing cx={420 + pw(OPEN_CRU, 0) + 235} cy={590} rx={150} ry={60} at={K2.up} color={AMB_S} seed={4} />
			<Write x={420} y={820} text="oxygen joined: mass up" at={K2.up + 6} size={52} color={AMB_T} />
			<Sx x={420} y={880} text="illustrative: 0.243 g ribbon, read to 0.001 g" size={30} color={INK} weight={700} at={K2.up + 10} />
			{/* particles: 2 Mg + O2 → 2 MgO */}
			{mg.map((p, i) => <circle key={'m' + i} cx={lerp(p[0], mgTo[i][0], u)} cy={lerp(p[1], mgTo[i][1], u)} r={MG_R} fill={ELC.Mg.f} stroke="rgba(35,28,20,0.65)" strokeWidth={3} />)}
			{oFrom.map((p, i) => <circle key={'o' + i} cx={lerp(p[0], oTo[i][0], u)} cy={lerp(p[1], oTo[i][1], u) - Math.sin(u * Math.PI) * 60} r={O_R} fill={ELC.O.f} stroke="rgba(35,28,20,0.65)" strokeWidth={3} />)}
			<path d="M1340,330 L1440,330 M1418,312 L1442,330 L1418,348" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<Rich x={1080} y={480} segs={[{t: '2Mg'}]} size={40} anchor="middle" />
			<Rich x={1250} y={480} segs={[{t: 'O_2'}]} size={40} anchor="middle" />
			<Rich x={1640} y={480} segs={[{t: '2MgO'}]} size={40} anchor="middle" />
			<Write x={1310} y={250} text="oxygen atoms join" at={K2.joins + 30} size={42} color={AMB_T} anchor="middle" />
			{/* the copper sulfate contrast */}
			<Fade at={K2.cuso4 - 10}>
				<Plate p={CRU_WHITE} x={1010} y={530} h={200} />
				<path d="M1170,560 L1170,640 M1152,620 L1170,644 L1188,620" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
				<Sx x={1210} y={600} text="copper sulfate: water left," size={36} color={INK} weight={800} at={-1000} />
				<Sx x={1210} y={644} text="mass down" size={36} color={INK} weight={800} at={-1000} />
			</Fade>
			<Fade at={K2.here}>
				<path d="M1170,740 L1170,680 M1152,700 L1170,676 L1188,700" fill="none" stroke={AMB_T} strokeWidth={5} strokeLinecap="round" />
				<Sx x={1210} y={716} text="magnesium: oxygen joins, mass up" size={36} color={AMB_T} weight={800} at={-1000} />
			</Fade>
			<Chip x={1010} y={780} segs={[{t: 'Coefficients count; masses weigh.'}]} at={K2.cant} size={40} color={TEAL_T} hand />
			<Write x={1010} y={920} text="go through moles" at={K2.count} size={52} color={TEAL_T} />
			{void K2.lab}{void K2.crucible}{void K2.much}
		</SVGC>
	);
};

// ---------- 3. the mole bridge ----------
const K3 = K('mole-bridge', {every: 'every mass problem', s1: 'Step one', s2: 'Step two', s3: 'Step three', s4: 'Step four', mm: 'times M M', mass: 'Mass to moles', across: 'moles across', back: 'moles to mass'});
export const BR3 = {x: 260, y: 560, w: 1400, s: 1};
export const BANKS: [Seg[], Seg[]] = [[{t: 'mass of given (g)'}], [{t: 'mass of wanted (g)'}]];
export const MemCard: React.FC<{x: number; y: number; w: number; size?: number; at?: [number, number, number]}> = ({x, y, w, size = 52, at}) => (
	<g>
		<rect x={x} y={y} width={w} height={size * 2.4 + 70} rx={24} fill={PAPER} stroke={INK} strokeWidth={4} />
		<rect x={x + 10} y={y + 10} width={w - 20} height={size * 2.4 + 50} rx={18} fill="none" stroke={INK} strokeWidth={2} />
		<Sx x={x + 34} y={y + 48} text="memory aid" size={30} color={INK} hand weight={700} at={-1000} />
		<Rich x={x + 40} y={y + 50 + size * 1.1} segs={[{t: 'Mass to moles, ', c: AMB_T, at: at?.[0]}, {t: 'moles across,', c: TEAL_T, at: at?.[1]}]} size={size} hand weight={700} />
		<Rich x={x + 40} y={y + 50 + size * 2.2} segs={[{t: 'moles to mass.', c: AMB_T, at: at?.[2]}]} size={size} hand weight={700} />
	</g>
);
export const SceneBridge: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('mole-bridge');
	const out = prog(f, D - 28, 22);
	const pW = 300;
	return (
		<SVGC>
			<g opacity={1 - out}>
				<Write x={96} y={150} text="The mole bridge" at={0} size={60} color={INK} cps={40} />
				<Bridge g={BR3} banks={BANKS} spans={[K3.s2, K3.s3, K3.s4]} banner={K3.s1} lit={f >= K3.s4 ? 2 : f >= K3.s3 ? 1 : f >= K3.s2 ? 0 : -1} />
				<Plate p={RIBBON} x={BR3.x - pW / 2} y={650} h={ph(RIBBON, pW)} />
				<Plate p={DISH} x={BR3.x + BR3.w - pW / 2} y={640} h={ph(DISH, pW)} />
				<Sx x={BR3.x} y={880} text="given: its mass is known" size={32} color={INK} anchor="middle" weight={800} at={K3.s2} />
				<Sx x={1824} y={880} text="wanted: the one asked about" size={32} color={INK} anchor="end" weight={800} at={K3.s3} />
				<Rich x={960} y={690} segs={[{t: 'n = m ÷ MM', c: TEAL_T}, {t: '      '}, {t: 'm = n × MM', c: AMB_T, at: K3.mm}]} size={44} anchor="middle" at={K3.s2 + 60} />
				<Fade at={K3.mass}><MemCard x={560} y={720} w={800} size={48} at={[K3.mass, K3.across, K3.back]} /></Fade>
			</g>
			<BridgeIcon o={out} />
			{void K3.every}
		</SVGC>
	);
};

// ---------- 4. magnesium: equation and moles ----------
const K4 = K('we1-moles', {lets: "Let's do the", eq: 'The equation is', one: 'which is one to one', sense: 'That makes sense', every: 'every magnesium atom', molar: "Magnesium's molar mass", moles: 'one one moles'});
export const TASK1 = 'Find the mass of MgO formed from 10.0 g of Mg.';
export const GivensMg: React.FC = () => (
	<g>
		<rect x={96} y={380} width={660} height={230} rx={16} fill="#eef2fa" stroke={NAVY_T} strokeWidth={3} />
		<Sx x={120} y={420} text="givens" size={30} color={NAVY_T} weight={800} at={-1000} />
		<Rich x={120} y={480} segs={[{t: 'm(Mg) = 10.0 g', c: NAVY_T}]} size={40} />
		<Rich x={120} y={540} segs={[{t: 'Mg 24.31, O 16.00 g mol^{−1}', c: NAVY_T}]} size={40} />
		<Sx x={120} y={590} text="oxygen in plenty" size={32} color={NAVY_T} weight={800} at={-1000} />
	</g>
);
const RX = 820;
export const NMG: Seg[] = [{t: 'n(Mg) = '}, {t: '10.0', c: AMB_T}, {t: ' ÷ '}, {t: '24.31', c: NAVY_T}, {t: ' = '}, {t: '0.4114 mol', c: TEAL_T}];
export const SceneWe1Moles: React.FC = () => {
	const f = useCurrentFrame();
	const pair = smooth(prog(f, K4.every, 30));
	const T = 72;
	return (
		<SVGC>
			<BridgeIcon lit={[]} cur={f >= K4.moles - 30 ? 0 : -1} />
			<TaskStrip text={TASK1} />
			<EqMg x={96} y={330} size={60} ring={K4.one} />
			<GivensMg />
			<Plate p={RIBBON} x={96} y={650} h={ph(RIBBON, 400)} />
			<Chip x={520} y={760} segs={[{t: '10.0 g Mg'}]} at={-1000} size={40} color={AMB_T} />
			<Rich x={RX} y={330} segs={[{t: 'Mg : MgO = 2 : 2 = '}, {t: '1 : 1', c: TEAL_T}]} size={48} at={K4.one} />
			{/* every Mg atom ends up in one unit of MgO */}
			<g opacity={prog(f, K4.sense, 14)}>
				{[0, 1].map(i => (
					<g key={i}>
						<ETile el="Mg" x={RX} y={380 + i * (T + 14)} s={T} />
						<path d={`M${RX + T + 20},${380 + i * (T + 14) + T / 2} l70,0 m-18,-14 l18,14 l-18,14`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
						<ETile el="Mg" x={RX + T + 110} y={380 + i * (T + 14)} s={T} />
						<ETile el="O" x={RX + 2 * T + 110 + 6 * pair} y={380 + i * (T + 14)} s={T} o={pair} />
					</g>
				))}
				<Write x={RX + 3 * T + 160} y={460} text="1 Mg → 1 MgO" at={K4.every + 20} size={48} color={TEAL_T} />
			</g>
			<Rich x={RX} y={660} segs={NMG} size={48} at={K4.molar + 40} />
			<Sx x={RX} y={712} text="≈ 0.411 mol (unrounded value carried)" size={32} color={INK} weight={700} at={K4.moles} />
			<Write x={RX + richW([{t: 'n(Mg) = 10.0 ÷ '}], 48)} y={600} text="÷ MM" at={K4.moles - 20} size={46} color={TEAL_T} />
			{void K4.lets}{void K4.eq}
		</SVGC>
	);
};

// ---------- 5. magnesium: across and back to mass ----------
const K5 = K('we1-mass', {one: 'One to one means', molar: 'Its molar mass', so: 'So the mass is', grams: 'sixteen point six grams', predicted: 'just as we predicted', units: 'watch the units', gdiv: 'Grams divided by', mt: 'and moles times', back: 'grams back'});
export const SceneWe1Mass: React.FC = () => {
	const f = useCurrentFrame();
	const t = smooth(prog(f, 0, 24));
	const done = prog(f, K5.predicted, 12);
	return (
		<SVGC>
			<BridgeIcon lit={[0]} cur={f >= K5.so ? 2 : 1} />
			<TaskStrip text={TASK1} />
			<EqMg x={96} y={330} size={60} />
			<GivensMg />
			<Plate p={RIBBON} x={96} y={690} h={ph(RIBBON, 260)} />
			<path d="M372,770 L440,770 M424,756 L442,770 L424,784" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<Plate p={DISH} x={460} y={650} h={ph(DISH, 300)} />
			<Chip x={610} y={860} segs={[{t: '? g MgO'}]} at={-1000} out={K5.predicted} size={40} color={AMB_T} anchor="middle" />
			<Chip x={610} y={860} segs={[{t: '16.6 g MgO'}]} at={K5.predicted} size={40} color={AMB_T} anchor="middle" />
			<Write x={96} y={660} text="more ✓" at={K5.predicted + 6} size={46} color={TEAL_T} />
			<Rich x={RX} y={lerp(330, 300, t)} segs={[{t: 'Mg : MgO = '}, {t: '1 : 1', c: TEAL_T}]} size={lerp(48, 34, t)} />
			<Rich x={RX} y={lerp(660, 370, t)} segs={NMG} size={lerp(48, 40, t)} />
			<Rich x={RX} y={450} segs={[{t: 'n(MgO) = 0.4114 '}, {t: '× 1', c: TEAL_T}, {t: ' = '}, {t: '0.4114 mol', c: TEAL_T}]} size={48} at={K5.one} />
			<Write x={1640} y={450} text="1 : 1" at={K5.one + 16} size={46} color={TEAL_T} />
			<Rich x={RX} y={540} segs={[{t: 'MM(MgO) = 24.31 + 16.00 = '}, {t: '40.31 g mol^{−1}', c: NAVY_T}]} size={48} at={K5.molar} />
			<Rich x={RX} y={630} segs={[{t: 'm(MgO) = 0.4114 × 40.31 = '}, {t: '16.58 g', c: AMB_T}]} size={48} at={K5.so} />
			<Framed x={RX} y={750} segs={[{t: 'm(MgO) = '}, {t: '16.6 g', c: AMB_T}]} at={K5.grams} size={56} />
			<Rich x={RX} y={850} segs={[{t: 'g ÷ g mol^{−1} = mol', c: TEAL_T}]} size={40} at={K5.gdiv} />
			<Rich x={RX + 470} y={850} segs={[{t: 'mol × g mol^{−1} = g', c: AMB_T}]} size={40} at={K5.mt} />
			<PenRing cx={RX + 200} cy={836} rx={220} ry={40} at={K5.gdiv + 6} color={TEAL_S} seed={2} out={K5.mt} />
			<PenRing cx={RX + 680} cy={836} rx={220} ry={40} at={K5.mt + 6} color={AMB_S} seed={6} />
			{void K5.units}{void K5.back}{void done}{void pw}
		</SVGC>
	);
};

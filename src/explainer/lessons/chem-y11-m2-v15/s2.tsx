// Y11 Chem M2 V15 scenes 5 to 9: filter, rinse and wash (the beaker tips its solid onto the pre-weighed paper, the
// wash bottle rinses every speck across, then the wash film lens shows dissolved salts carried down through the paper;
// error cards file into the "too low" and "too high" trays), drying to constant mass (oven, desiccator and balance in a
// loop with the readings falling then agreeing), mass to moles (calculation layout, the crossed chloride molar mass),
// the ratio and the concentration two ways (the bore water bottle's chip becomes 710 mg L^-1), and the two-way error
// board with the memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ABAL, BEAKER, BK_N, BOTTLE, CLOUDY, DESIC, FUNNEL, FUN_N, K, OVEN, SETTLED, WASH, WASH_N, natB, pw} from './common';
import {HEAD} from './s1';
import {
	AMB_T, BalDisp, BridgeStrip, CLI_S, Chip, CONC_T, Fade, Fleck, Framed, GivensCard, GREY_T, HIGH_T, INK, IonDot, LIQ, LOW_T, LabelCard, PAPER, PB, PenArrow, PenRing, Plate, RED_T, Rich, Sx, SVG,
	TEAL_T, TRAY, Tag, TaskStrip, TickMark, Trays, VIO_T, Write, lerp, prog, smooth, trayXY,
} from './parts';
import type {Seg, TCard} from './parts';

// ---------- 5. filter, rinse, wash ----------
const K5 = K('filter-wash', {filter: 'filter it through', weighed: 'already weighed', rinse: 'Rinse every speck', low: 'too low', wash: 'Then wash the', liquid: 'wash liquid your', soaked: 'The liquid soaked', silver: 'dissolved silver nitrate', leave: 'Leave them there', mass: 'add mass', high: 'too high'});
export const FN5 = {cx: 640, bottom: 940, h: 560};
export const LENS5 = {cx: 1270, cy: 545, r: 180};
/** Cards already filed before scene 5 (scene 4's lesson). */
export const CARD_CL: TCard = {t: 'Cl⁻ left dissolved', side: 'low', at: -1000};
const BK5H = 260;
/** The settled beaker tipped over the funnel so its spout sits at `spout` (rotation -50 degrees). */
const tipped = (spout: [number, number], ang: number) => {
	const k = BK5H / SETTLED.box[3];
	const c: [number, number] = [spout[0] + (1023 - 286) * k, spout[1] + (1024 - 394) * k];
	const a = (ang * Math.PI) / 180;
	const v = [(286 - 1023) * k, (394 - 1024) * k];
	const r = [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
	const d: [number, number] = [spout[0] - (c[0] + r[0]), spout[1] - (c[1] + r[1])];
	const mouthV = [(1023 - 1023) * k, (200 - 1024) * k];
	const mouth: [number, number] = [c[0] + d[0] + mouthV[0] * Math.cos(a) - mouthV[1] * Math.sin(a), c[1] + d[1] + mouthV[0] * Math.sin(a) + mouthV[1] * Math.cos(a)];
	return {c, d, k, mouth};
};
/** Salt dots soaked into the solid (lens units): they leave down through the paper as the wash drops pass. */
const SALT: {u: number; v: number; kind: 'Na' | 'NO3' | 'Ag'}[] = [
	{u: -0.55, v: 0.2, kind: 'NO3'}, {u: -0.15, v: 0.05, kind: 'Na'}, {u: 0.3, v: 0.18, kind: 'NO3'}, {u: 0.62, v: 0.05, kind: 'Ag'}, {u: -0.35, v: 0.42, kind: 'Na'}, {u: 0.12, v: 0.4, kind: 'NO3'}, {u: 0.5, v: 0.38, kind: 'Na'},
];
const FLECKS: [number, number][] = [[-0.7, 0.3], [-0.45, 0.05], [-0.2, 0.28], [0.05, 0.15], [0.3, 0.42], [0.45, 0.12], [0.72, 0.28], [-0.6, 0.5], [-0.05, 0.5], [0.6, 0.55], [-0.3, 0.6], [0.2, 0.62]];
/** The wash film lens: white solid on the paper with salt dots; washAt..washAt+span drops carry salts out (or not). */
export const WashLens: React.FC<{cx: number; cy: number; r: number; washAt?: number; span?: number; dryAt?: number; id: string; from?: [number, number]; o?: number}> = ({cx, cy, r, washAt, span = 200, dryAt, id, from, o = 1}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const P = (u: number, v: number): [number, number] => [cx + u * r * 0.86, cy + v * r * 0.86];
	const paperY = cy + 0.74 * r;
	const dry = dryAt === undefined ? 0 : smooth(prog(f, dryAt, 60));
	return (
		<g opacity={o}>
			{from ? <path d={`M${from[0] - 24},${from[1]} L${cx - r * 0.55},${cy + r * 0.83} L${cx + r * 0.55},${cy + r * 0.83} L${from[0] + 24},${from[1]} Z`} fill="#dfe9f2" opacity={0.55} /> : null}
			<defs><clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
			<circle cx={cx} cy={cy} r={r} fill={dry > 0.5 ? '#f4f1ea' : LIQ} />
			<g clipPath={`url(#${id})`}>
				<rect x={cx - r} y={paperY} width={2 * r} height={r} fill="#f7f4ee" stroke={INK} strokeWidth={3} />
				{Array.from({length: 9}, (_, i) => <line key={i} x1={cx - r + i * r * 0.25} x2={cx - r + i * r * 0.25 + 30} y1={paperY + 18} y2={paperY + 38} stroke="#cfc8b8" strokeWidth={3} />)}
				{FLECKS.map(([u, v], i) => { const p = P(u, v); return <Fleck key={i} x={p[0]} y={p[1]} r={20} />; })}
				{SALT.map((s, i) => {
					const t0 = washAt === undefined ? Infinity : washAt + (i * span) / SALT.length;
					const q = Number.isFinite(t0) ? smooth(prog(f, t0, 40)) : 0;
					const p = P(s.u + 0.05 * Math.sin(f * 0.05 + i), lerp(s.v, 1.5, q));
					if (dry > 0.02) {
						const pp = P(s.u, s.v);
						return (
							<g key={i}>
								<IonDot x={pp[0]} y={pp[1]} kind={s.kind} r={19} o={1 - dry} />
								<rect x={pp[0] - 18} y={pp[1] - 14} width={36} height={28} rx={4} fill="#e9e4da" stroke={GREY_T} strokeWidth={2.5} transform={`rotate(${i * 23},${pp[0]},${pp[1]})`} opacity={dry} />
							</g>
						);
					}
					return <IonDot key={i} x={p[0]} y={p[1]} kind={s.kind} r={19} />;
				})}
				{washAt !== undefined ? Array.from({length: 10}, (_, i) => {
					const t = washAt + i * (span / 10);
					const q = prog(f, t, 50);
					if (q <= 0 || q >= 1) return null;
					const p = P(-0.6 + (i % 5) * 0.3, lerp(-1.2, 1.4, q));
					return <ellipse key={'w' + i} cx={p[0]} cy={p[1]} rx={10} ry={14} fill="#8cc2e8" stroke="#2d6f9c" strokeWidth={2} />;
				}) : null}
			</g>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={5} />
		</g>
	);
};
/** Funnel plate native outlines (read off a gridded crop, 1 Dec 2026): the painted mound above the glass rim, the rim
 *  band in front of it, and the front paper fold below the rim. Covered with coded clean paper until the pour. */
const MOUND_BACK: [number, number][] = [[852, 513], [893, 487], [938, 470], [1008, 438], [1076, 458], [1146, 490], [1188, 512], [1160, 517], [1020, 521], [880, 515]];
const MOUND_BAND: [number, number][] = [[880, 515], [1020, 521], [1160, 517], [1150, 546], [1020, 551], [895, 544]];
const MOUND_FRONT: [number, number][] = [[903, 547], [1020, 552], [1142, 548], [1030, 591]];
export const SceneFilter: React.FC = () => {
	const f = useCurrentFrame();
	const k = FN5.h / FUNNEL.box[3];
	const NB = (u: number, v: number) => natB(FUNNEL, FN5.cx, FN5.bottom, FN5.h, u, v);
	const NP = (pts: [number, number][]) => 'M' + pts.map(([u, v]) => NB(u, v).map(n => n.toFixed(1)).join(',')).join(' L') + ' Z';
	// the liquid pours first; the solid follows once the empty paper has been tagged "pre-weighed"
	const cover = 1 - smooth(prog(f, K5.weighed + 22, 36));
	const rim = natB(FUNNEL, FN5.cx, FN5.bottom, FN5.h, FUN_N.rim[0], FUN_N.rim[1]);
	const mound = natB(FUNNEL, FN5.cx, FN5.bottom, FN5.h, FUN_N.mound[0], FUN_N.mound[1]);
	const spout: [number, number] = [rim[0] + 40, rim[1] - 20];
	const tilt = -50 * smooth(prog(f, K5.filter, 24));
	const bkO = 1 - prog(f, K5.wash - 6, 16);
	const T0 = tipped(spout, tilt);
	const slideIn = 1 - smooth(prog(f, K5.filter, 24));
	const T = {...T0, d: [T0.d[0] + 200 * slideIn, T0.d[1] + 140 * slideIn] as [number, number]};
	const k0 = BK5H / SETTLED.box[3];
	const BL = (u: number, v: number) => `${(T.c[0] + (u - 1023) * k0).toFixed(1)},${(T.c[1] + (v - 1024) * k0).toFixed(1)}`;
	const swap = smooth(prog(f, K5.filter, 8));
	const tq = smooth(prog(f, K5.filter, 24));
	// world-level surface: starts at the painted surface, sits at the spout while pouring, then drains a little lower
	const level = lerp(T.c[1] + (BK_N.surf - 1024) * k0 + T.d[1], spout[1] + 6, tq) + 30 * smooth(prog(f, K5.filter + 24, 70));
	const solidO = 1 - smooth(prog(f, K5.weighed + 18, 50));
	// wash bottle: first aimed into the tipped beaker (mirrored, from the right), then over the paper
	const wk = 290 / WASH.box[3];
	const rinse = prog(f, K5.rinse - 8, 14) * (1 - prog(f, K5.wash - 8, 12));
	const onPaper = prog(f, K5.wash, 14);
	const tipR: [number, number] = [T.mouth[0] + 210, T.mouth[1] - 60];
	const tipP: [number, number] = [mound[0] + 120, mound[1] - 70];
	const bottleAt = (tip: [number, number], mirror: boolean) => {
		const dx = (WASH_N.nozzle[0] - WASH.box[0]) * wk, dy = (WASH_N.nozzle[1] - WASH.box[1]) * wk;
		return mirror ? `translate(${tip[0] + dx},${tip[1] - dy}) scale(-1,1)` : `translate(${tip[0] - dx},${tip[1] - dy})`;
	};
	const pour = prog(f, K5.filter + 20, 8) * (1 - prog(f, K5.rinse - 4, 8));
	const rinseStream = rinse;
	const cards: TCard[] = [CARD_CL, {t: 'solid left behind', side: 'low', at: K5.low, from: [mound[0] - 100, mound[1] + 60]}, {t: 'not washed: salts dry on', side: 'high', at: K5.high, from: [LENS5.cx - 160, LENS5.cy + 120]}];
	const specks = (from: [number, number], to: [number, number], at: number, o: number) => o > 0.02 ? Array.from({length: 6}, (_, i) => {
		const q = ((f - at + i * 7) % 42) / 42;
		if (f < at) return null;
		return <circle key={i} cx={lerp(from[0], to[0], q)} cy={lerp(from[1], to[1], q) + Math.sin(q * 3) * 4} r={5} fill="#ffffff" stroke={INK} strokeWidth={1.5} opacity={o} />;
	}) : null;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<PB p={FUNNEL} cx={FN5.cx} bottom={FN5.bottom} h={FN5.h} />
			{/* the plate paints the solid on the paper: a coded clean paper patch hides it until the pour brings it */}
			<defs>
				<linearGradient id="v15paper" gradientUnits="userSpaceOnUse" x1={NB(850, 0)[0]} y1={0} x2={NB(1180, 0)[0]} y2={0}>
					<stop offset="0" stopColor="#d7d2cf" />
					<stop offset="1" stopColor="#e8e5e2" />
				</linearGradient>
			</defs>
			<g opacity={cover}>
				<path d={NP(MOUND_BACK)} fill="url(#v15paper)" />
				<path d={NP(MOUND_BAND)} fill="url(#v15paper)" opacity={0.7} />
				<path d={NP(MOUND_FRONT)} fill="#e2dcd7" />
			</g>
			{/* coded readout tag on the paper */}
			<PenArrow a={[330, 480]} b={[rim[0] - 70, rim[1] + 40]} at={K5.weighed} color={AMB_T} bend={-0.2} />
			<Rich x={100} y={470} segs={[{t: 'pre-weighed:', c: INK, w: 700}]} size={34} at={K5.weighed} />
			<Rich x={100} y={526} segs={[{t: '0.9125 g', c: AMB_T}]} size={52} at={K5.weighed} />
			{/* the settled beaker tips its solid and liquid onto the paper */}
			{/* as it tips, the painted settled plate gives way to the empty glass (same canvas) with coded contents, so the
			    liquid surface stays level in the world instead of tilting with the glass */}
			<g opacity={bkO} transform={`translate(${T.d[0]},${T.d[1]}) rotate(${tilt},${T.c[0]},${T.c[1]})`}>
				<defs><clipPath id="v15bk"><path d={`M${BL(BK_N.wallL + 10, BK_N.rimY)} L${BL(BK_N.wallR - 10, BK_N.rimY)} L${BL(BK_N.wallR - 10, BK_N.floor - 60)} Q${BL(BK_N.wallR - 10, BK_N.floor)} ${BL(BK_N.wallR - 70, BK_N.floor)} L${BL(BK_N.wallL + 70, BK_N.floor)} Q${BL(BK_N.wallL + 10, BK_N.floor)} ${BL(BK_N.wallL + 10, BK_N.floor - 60)} Z`} /></clipPath></defs>
				{swap < 0.995 ? <g opacity={1 - swap}><Plate p={SETTLED} x={T.c[0] - (1023 - SETTLED.box[0]) * k0} y={T.c[1] - (1024 - SETTLED.box[1]) * k0} h={BK5H} /></g> : null}
				{swap > 0.005 ? (
					<g opacity={swap}>
						<g clipPath="url(#v15bk)">
							<g transform={`rotate(${-tilt},${T.c[0]},${T.c[1]})`}>
								<rect x={T.c[0] - 400} y={level - T.d[1]} width={800} height={800} fill="#a9cde6" opacity={0.78} />
								<line x1={T.c[0] - 400} x2={T.c[0] + 400} y1={level - T.d[1]} y2={level - T.d[1]} stroke="#4f8fbf" strokeWidth={4} />
							</g>
							<rect x={T.c[0] - 400} y={T.c[1] + (BK_N.solid - 1024) * k0} width={800} height={200} fill="#f4f1ea" opacity={solidO} />
						</g>
						<Plate p={BEAKER} x={T.c[0] - (1023 - BEAKER.box[0]) * k0} y={T.c[1] - (1024 - BEAKER.box[1]) * k0} h={BK5H} />
					</g>
				) : null}
			</g>
			{pour > 0.02 ? <path d={`M${spout[0]},${spout[1]} Q${spout[0] - 10},${spout[1] + 40} ${mound[0] + 10},${mound[1] - 6}`} fill="none" stroke="#a9cde6" strokeWidth={9} strokeLinecap="round" opacity={pour} /> : null}
			{specks(spout, [mound[0] + 10, mound[1] - 6], K5.weighed + 18, pour)}
			{specks(spout, [mound[0] + 10, mound[1] - 6], K5.rinse, rinseStream)}
			<g opacity={Math.max(rinse, onPaper)}>
				<g transform={rinse > onPaper ? bottleAt(tipR, true) : bottleAt(tipP, true)}>
					<Plate p={WASH} x={0} y={0} h={290} />
				</g>
			</g>
			{rinse > 0.05 ? <path d={`M${tipR[0]},${tipR[1]} Q${(tipR[0] + T.mouth[0]) / 2},${tipR[1] - 40} ${T.mouth[0] + 10},${T.mouth[1] + 10}`} fill="none" stroke="#8cc2e8" strokeWidth={6} strokeLinecap="round" opacity={rinse} /> : null}
			{onPaper > 0.05 && f < K5.leave ? <path d={`M${tipP[0]},${tipP[1]} Q${tipP[0] - 40},${tipP[1] - 20} ${mound[0] + 20},${mound[1] - 10}`} fill="none" stroke="#8cc2e8" strokeWidth={6} strokeLinecap="round" opacity={onPaper} /> : null}
			<Tag x={120} y={640} t="every speck" at={K5.rinse + 6} color={AMB_T} size={44} />
			{/* the wash film lens */}
			<WashLens cx={LENS5.cx} cy={LENS5.cy} r={LENS5.r} washAt={K5.liquid} span={K5.mass - K5.liquid} id="wl5" from={mound} o={prog(f, K5.wash, 16)} />
			<Chip x={1010} y={196} segs={[{t: 'wash liquid: as your approved method specifies'}]} at={K5.liquid} size={28} color={INK} w={812} />
			<Sx x={1020} y={296} text="(often very dilute nitric acid; pure water can break up" size={28} color={INK} weight={700} at={K5.liquid + 8} />
			<Sx x={1020} y={330} text="the fine solid so it slips through the paper)" size={28} color={INK} weight={700} at={K5.liquid + 8} />
			<Tag x={1500} y={430} t="dissolved AgNO₃" at={K5.silver} color={GREY_T} size={34} />
			<Tag x={1500} y={470} t="and NaNO₃" at={K5.silver + 6} color={GREY_T} size={34} />
			<PenRing cx={LENS5.cx} cy={LENS5.cy + 40} rx={LENS5.r * 0.95} ry={LENS5.r * 0.6} at={K5.mass} color={AMB_T} />
			<Trays cards={cards} />
			{void k}{void pw}
		</SVG>
	);
};

// ---------- 6. dry, then dry again ----------
const K6 = K('constant-mass', {dry: 'Now dry it', oven: 'an oven', desic: 'in a desiccator', sealed: 'a sealed container', weigh: 'Then weigh', but: 'But one weighing', prove: "prove it's dry", heat: 'you heat', cool: 'cool and weigh', again: 'weigh again', two: 'two readings', agree: 'in a row agree', called: "That's called drying", fall: 'the readings fall', settle: 'then settle at', grams: 'seven five grams'});
const OV6 = {cx: 260, bottom: 640, h: 400}, DS6 = {cx: 720, bottom: 640, h: 400}, BL6 = {cx: 1170, bottom: 640, h: 400};
export const CARDS_TO6: TCard[] = [CARD_CL, {t: 'solid left behind', side: 'low', at: -1000}, {t: 'not washed: salts dry on', side: 'high', at: -1000}];
export const SceneDry: React.FC = () => {
	const f = useCurrentFrame();
	const seq: [number, number][] = [[K6.oven, 0], [K6.desic, 1], [K6.weigh, 2], [K6.heat, 0], [K6.cool - 4, 1], [K6.again - 6, 2], [K6.again + 10, 0], [K6.again + 18, 1], [K6.two, 2], [K6.two + 10, 0], [K6.two + 18, 1], [K6.agree - 4, 2]];
	let st = -1;
	for (const [t, i] of seq) if (f >= t) st = i;
	const reads: [number, string][] = [[K6.weigh + 6, '2.3521 g'], [K6.again, '2.3483 g'], [K6.two + 2, '2.3475 g'], [K6.agree, '2.3475 g']];
	const shown = reads.filter(r => f >= r[0]);
	const disp = shown.length ? shown[shown.length - 1][1] : '0.0000 g';
	const S = [OV6, DS6, BL6];
	const ring = st >= 0 ? S[st] : null;
	const graph = {x: 1440, y: 560, w: 360, h: 150};
	const gy = (m: number) => graph.y + graph.h - ((m - 2.347) / (2.3525 - 2.347)) * graph.h * 0.85;
	const gpts = [2.3521, 2.3483, 2.3475, 2.3475].map((m, i) => [graph.x + 30 + i * 100, gy(m)] as [number, number]);
	const gp = prog(f, K6.fall, 30);
	const cards: TCard[] = [...CARDS_TO6, {t: 'damp: water weighed', side: 'high', at: K6.prove, from: [BL6.cx, 700]}];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<PB p={OVEN} cx={OV6.cx} bottom={OV6.bottom} h={OV6.h} />
			<PB p={DESIC} cx={DS6.cx} bottom={DS6.bottom} h={DS6.h} />
			<PB p={ABAL} cx={BL6.cx} bottom={BL6.bottom} h={BL6.h} />
			<BalDisp cx={BL6.cx} bottom={BL6.bottom} h={BL6.h} text={disp} />
			<Sx x={OV6.cx} y={226} text="oven" size={36} color={INK} anchor="middle" weight={800} at={K6.oven} />
			<Sx x={DS6.cx} y={226} text="desiccator" size={36} color={INK} anchor="middle" weight={800} at={K6.desic} />
			<Sx x={BL6.cx} y={226} text="balance" size={36} color={INK} anchor="middle" weight={800} at={K6.weigh} />
			<PenArrow a={[470, 430]} b={[548, 430]} at={K6.desic} color={INK} bend={0} width={6} />
			<PenArrow a={[905, 430]} b={[1010, 430]} at={K6.weigh} color={INK} bend={0} width={6} />
			<PenArrow a={[BL6.cx, 660]} b={[OV6.cx + 40, 660]} at={K6.again} color={AMB_T} bend={-0.08} width={6} />
			<Tag x={560} y={736} t="heat, cool, weigh again" at={K6.again + 4} color={AMB_T} size={36} />
			{ring ? <rect x={ring.cx - 230} y={ring.bottom - ring.h + 4} width={460} height={ring.h + 12} rx={24} fill="none" stroke={AMB_T} strokeWidth={6} /> : null}
			{/* readout list */}
			<Sx x={1420} y={250} text="readings (paper + AgCl)" size={30} color={INK} weight={700} at={K6.weigh} />
			{reads.map(([t, s], i) => <Sx key={i} x={1440} y={312 + i * 64} text={s} size={52} color={AMB_T} weight={800} at={t} />)}
			<TickMark x={1720} y={426} at={K6.agree + 4} />
			<TickMark x={1720} y={490} at={K6.agree + 10} />
			<Fade at={K6.fall}>
				<line x1={graph.x} x2={graph.x} y1={graph.y} y2={graph.y + graph.h} stroke={INK} strokeWidth={3} />
				<line x1={graph.x} x2={graph.x + graph.w} y1={graph.y + graph.h} y2={graph.y + graph.h} stroke={INK} strokeWidth={3} />
				<path d={'M' + gpts.slice(0, 1 + Math.floor(gp * 3)).map(p => p.join(',')).join(' L')} fill="none" stroke={AMB_T} strokeWidth={5} />
				{gpts.map((p, i) => (gp * 3 >= i ? <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={AMB_T} /> : null))}
			</Fade>
			<Tag x={1600} y={606} t="constant: dry" at={K6.settle} color={AMB_T} size={36} />
			<Sx x={96} y={776} text="balance tared with the clean, dry watch glass:" size={28} color={INK} weight={700} at={K6.weigh + 8} />
			<Sx x={96} y={810} text="readings are paper + AgCl" size={28} color={INK} weight={700} at={K6.weigh + 8} />
			<Sx x={96} y={928} text="keep the solid out of bright light" size={28} color={INK} weight={700} at={K6.dry} />
			<Gloss2 at={K6.sealed} out={K6.called} term="desiccator" text="a sealed container with a drying agent" />
			<Gloss2 at={K6.called} term="constant mass" text="two weighings in a row that agree" />
			<Trays cards={cards} />
		</SVG>
	);
};
const Gloss2: React.FC<{at: number; out?: number; term: string; text: string}> = ({at, out, term, text}) => (
	<Chip x={96} y={834} segs={[{t: term + ': ', c: INK}, {t: text, c: INK, w: 700}]} at={at} out={out} size={30} color={INK} fill="#fffaf0" />
);

// ---------- 7. mass to moles ----------
const K7 = K('mass-to-moles', {calc: 'Now the calculation', paper: 'The paper alone', so: 'so the silver chloride', turn: 'Turn that into', because: "because that's what's", not: 'not chloride alone', one07: 'One hundred and seven', so2: "So that's one", chl: 'moles of silver chloride'});
export const CARDS_TO7: TCard[] = [...CARDS_TO6, {t: 'damp: water weighed', side: 'high', at: -1000}];
export const GIVENS7: Seg[][] = [
	[{t: 'V = 500.0 mL = 0.5000 L'}],
	[{t: 'paper 0.9125 g', c: AMB_T}],
	[{t: 'paper + AgCl 2.3475 g', c: AMB_T}],
	[{t: 'Ag 107.9, Cl 35.45 g mol^{−1}'}],
];
export const SceneMoles: React.FC = () => {
	const f = useCurrentFrame();
	const cards: TCard[] = [...CARDS_TO7, {t: 'forgot the paper', side: 'high', at: K7.so + 30, from: [1200, 470]}];
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<BridgeStrip x={96} y={190} w={1728} h={58} size={36} at={K7.calc} lit={[K7.so2, K7.so2]} />
			<TaskStrip text="Find c(Cl⁻) in the bore water" y={266} at={K7.calc + 6} />
			<GivensCard x={96} y={350} w={560} lines={GIVENS7} size={34} lh={52} />
			<PB p={ABAL} cx={330} bottom={930} h={260} />
			<BalDisp cx={330} bottom={930} h={260} text="2.3475 g" />
			<Framed x={690} y={440} segs={[{t: 'm(AgCl) = 2.3475 − 0.9125 = '}, {t: '1.4350 g', c: AMB_T}]} at={K7.so} size={44} />
			<Tag x={1610} y={430} t="minus the paper" at={K7.so + 8} color={AMB_T} size={36} />
			<Chip x={690} y={490} segs={[{t: '1.4350 ÷ 35.45'}]} at={K7.not - 4} size={40} color={INK} strike={K7.not + 12} />
			<Tag x={1040} y={536} t="the balance weighed AgCl" at={K7.not + 16} color={RED_T} size={40} />
			<Rich x={690} y={650} segs={[{t: 'MM(AgCl) = 107.9 + 35.45 = '}, {t: '143.35 g mol^{−1}', c: TEAL_T}]} size={44} at={K7.one07} />
			<Framed x={690} y={770} segs={[{t: 'n(AgCl) = 1.4350 ÷ 143.35 = '}, {t: '1.001 × 10^{−2} mol', c: TEAL_T}]} at={K7.so2} size={44} />
			<Sx x={700} y={850} text="(0.0100105 carried)" size={30} color={INK} weight={700} at={K7.so2 + 12} />
			<g opacity={1 - prog(f, K7.not - 20, 16)}><Trays cards={cards} /></g>
			{void K7.paper}{void K7.turn}{void K7.because}{void K7.chl}{void TRAY}{void trayXY}
		</SVG>
	);
};

// ---------- 8. ratio, then concentration two ways ----------
const K8 = K('ratio-concentration', {one: 'One to one', sample: 'so the sample held', was: 'That was in', so: 'so the concentration', litre: ['per litre', 1], mass: 'As a mass', div: 'dividing by half', gives: 'gives about seven', litre2: ['per litre', 2], same: 'Same pattern as', unknown: 'ratio, unknown', c02: 'zero point zero two', m35: 'zero point three five'});
export const SceneConc: React.FC = () => {
	const f = useCurrentFrame();
	const upd = prog(f, K8.litre2, 12);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<BridgeStrip x={96} y={190} w={1728} h={58} size={36} lit={[-1000, -1000, K8.one, K8.unknown]} />
			<PB p={BOTTLE} cx={250} bottom={880} h={520} />
			<LabelCard x={120} y={620} w={260} lines={[[{t: 'bore water,'}], [{t: '500.0 mL'}]]} size={30} />
			<g opacity={1 - upd}><Chip x={250} y={290} segs={[{t: 'Cl^{−}: ? mg L^{−1}'}]} at={-1000} size={40} color={VIO_T} anchor="middle" /></g>
			<g opacity={upd}><Chip x={250} y={290} segs={[{t: 'Cl^{−}: 710 mg L^{−1}'}]} at={-1000} size={40} color={VIO_T} anchor="middle" /></g>
			<PenRing cx={250} cy={321} rx={190} ry={48} at={K8.litre2 + 6} color={VIO_T} />
			<Rich x={500} y={330} segs={[{t: 'Ag^{+} : Cl^{−} : AgCl = 1 : 1 : 1'}]} size={44} at={K8.one} />
			<Tag x={1260} y={326} t="1 : 1" at={K8.one + 8} color={TEAL_T} size={44} />
			<Rich x={500} y={404} segs={[{t: 'n(Cl^{−}) = n(AgCl) = '}, {t: '1.001 × 10^{−2} mol', c: TEAL_T}]} size={44} at={K8.sample} />
			{/* the working writes on its cue; the result and its frame wait for the spoken number */}
			<Rich x={490 + 42 * 0.45} y={520} segs={[{t: 'c(Cl^{−}) = 1.001 × 10^{−2} ÷ 0.5000 = '}, {t: '0.02002 mol L^{−1}', c: CONC_T, at: K8.c02}]} size={42} at={K8.so} out={K8.c02 + 14} />
			<Framed x={490} y={520} segs={[{t: 'c(Cl^{−}) = 1.001 × 10^{−2} ÷ 0.5000 = '}, {t: '0.02002 mol L^{−1}', c: CONC_T}]} at={K8.c02} size={42} />
			<Rich x={500} y={630} segs={[{t: 'm(Cl^{−}) = 1.001 × 10^{−2} × 35.45 = '}, {t: '0.3549 g = 354.9 mg', c: AMB_T, at: K8.m35}]} size={42} at={K8.mass} />
			<Framed x={490} y={760} segs={[{t: 'c = 354.9 mg ÷ 0.5000 L ≈ '}, {t: '710 mg L^{−1}', c: CONC_T}]} at={K8.gives} size={52} />
			<Sx x={500} y={860} text="(709.7 rounds to 710)" size={30} color={INK} weight={700} at={K8.gives + 10} />
			<Chip x={1100} y={826} segs={[{t: 'last time: known → moles, ratio, unknown'}]} at={K8.same} size={30} color={INK} />
			{void K8.was}{void K8.div}{void K8.litre}{void CLI_S}{void PAPER}
		</SVG>
	);
};

// ---------- 9. every ion caught, nothing else weighed ----------
const K9 = K('error-pattern', {every: 'every step protects', first: 'First, catch every', excess: 'excess silver nitrate', speck: 'every speck transferred', careful: 'careful filtering', lost: 'Anything lost', second: 'Second, weigh nothing', wash: 'wash out the', dry: 'dry to constant', sub: 'subtract the paper', extra: 'Anything extra', mem: 'Every ion caught', weighed: 'nothing else weighed'});
type BCard = {t: string; side: 'low' | 'high'; k: number; at: number; tray?: number};
const BOARD: BCard[] = [
	{t: 'not enough AgNO₃: Cl⁻ left dissolved', side: 'low', k: 0, at: K9.excess, tray: 0},
	{t: 'solid left in the beaker', side: 'low', k: 1, at: K9.speck, tray: 1},
	{t: 'solid through the paper', side: 'low', k: 2, at: K9.careful},
	{t: 'not washed: salts dry on', side: 'high', k: 0, at: K9.wash, tray: 0},
	{t: 'damp: water weighed', side: 'high', k: 1, at: K9.dry, tray: 1},
	{t: 'paper not subtracted', side: 'high', k: 2, at: K9.sub, tray: 2},
];
export const AID15: Seg[] = [{t: 'Every ion caught, ', c: LOW_T}, {t: 'nothing else weighed.', c: HIGH_T}];
export const MemoryCard15: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 52, at = -1000}) => (
	<Fade at={at}>
		<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
		<Sx x={x + 26} y={y + 40} text="memory aid" size={30} color={INK} hand at={-1000} />
		<Rich x={x + w / 2} y={y + h / 2 + size * 0.55} segs={AID15} size={size} anchor="middle" hand weight={700} />
	</Fade>
);
export const SceneErrors: React.FC = () => {
	const f = useCurrentFrame();
	const gather = smooth(prog(f, 0, 26));
	const colX = (s: 'low' | 'high') => (s === 'low' ? 96 : 984);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			{(['low', 'high'] as const).map(s => {
				const x = colX(s), c = s === 'low' ? LOW_T : HIGH_T;
				return (
					<g key={s} opacity={gather}>
						<rect x={x} y={196} width={840} height={560} rx={20} fill={s === 'low' ? '#fdf1ef' : '#fdf6ea'} stroke={c} strokeWidth={4} />
						<Sx x={x + 30} y={252} text={s === 'low' ? 'too low ↓' : 'too high ↑'} size={48} color={c} weight={800} at={-1000} />
						<Tag x={x + 330} y={252} t={s === 'low' ? 'catch every Cl⁻' : 'weigh nothing else'} at={s === 'low' ? K9.first : K9.second} color={c} size={40} />
						<Tag x={x + 30} y={730} t={s === 'low' ? 'Anything lost → answer too low' : 'Anything extra → answer too high'} at={s === 'low' ? K9.lost : K9.extra} color={c} size={42} />
					</g>
				);
			})}
			{BOARD.map((b, i) => {
				const bx = colX(b.side) + 30, by = 296 + b.k * 124;
				const [tx, ty] = b.tray !== undefined ? trayXY(b.side, b.tray) : [bx, by];
				const q = b.tray !== undefined ? gather : 1;
				const o = b.tray !== undefined ? 1 : prog(f, b.at, 12);
				const x = lerp(tx, bx, q), y = lerp(ty, by, q);
				const c = b.side === 'low' ? LOW_T : HIGH_T;
				const w = b.k === 2 && b.side === 'low' ? 560 : 780;
				return (
					<g key={i} opacity={o}>
						<rect x={x} y={y} width={lerp(336, w, q)} height={lerp(40, 84, q)} rx={12} fill={b.side === 'low' ? '#f7dcd8' : '#fbefd9'} stroke={c} strokeWidth={3} />
						<Sx x={x + 18} y={y + lerp(29, 56, q)} text={b.t} size={lerp(28, 40, q)} color={INK} weight={700} at={-1000} />
						{f >= b.at ? <PenRing cx={x + w / 2} cy={y + 42} rx={w / 2 + 18} ry={52} at={b.at} out={b.at + 60} color={c} width={4} /> : null}
					</g>
				);
			})}
			<PB p={CLOUDY} cx={800} bottom={700} h={240} at={K9.careful} />
			<MemoryCard15 x={160} y={776} w={1600} h={170} at={K9.mem} />
			{void K9.every}{void K9.weighed}{void IonDot}{void Write}
		</SVG>
	);
};

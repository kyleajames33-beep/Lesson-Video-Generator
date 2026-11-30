// Y11 Chem M2 V15 scenes 1 to 4: the hook (opens on chem-y11-m2-v14's final frame; the ion lens shows chloride
// ions that a balance can't pick out, then each arriving silver ion locks one chloride into a white fleck that sinks),
// the precipitate and the one-to-one ratio (the lens at full height; sodium and nitrate stay dissolved), the 3 s
// prediction on the settled beaker (three chloride ions still dissolved), and excess with the one-more-drop test
// (the excess slider simulation beside the beaker and lens, the test drop that stays clear, and the safety card).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ABAL, BOTTLE, FUNNEL, GOGGLES, K, SETTLED, WASTE, dur, hold, natB, pw} from './common';
import {AGNO3_DROP, BAL14, BK14, BOT14, DB14, NextChip14, V14_HEAD, overBeaker} from './v14standin';
import {V14Final} from '../chem-y11-m2-v14/final';
import {
	AMB_T, AgEv, BalDisp, BeakerLC, BridgeStrip, CLI_S, Chip, Countdown, DBottle, Fade, Gloss, GREY_T, HIGH_T, INK, IonKey, IonLens, LOW_T, LabelCard, PAPER, PB, PenArrow, PenRing, Plate, Rich, Sx,
	SVG, TEAL_T, Tag, TickMark, VIO_T, Write, beakerPt, clamp01, lerp, prog, richW, smooth,
} from './parts';

export const HEAD1 = 'Bore water: how much chloride?';
export const HEAD = 'Gravimetric analysis';
/** Scene 1 layout after the camera move (the v14 objects slide to make room for the lens). */
export const BOT1 = {cx: 200, bottom: 840, h: 380};
export const BK1 = {cx: 560, bottom: 840, h: 360};
export const BAL1 = {cx: 1700, bottom: 820, h: 330};
export const LENS1 = {cx: 1180, cy: 520, r: 260};
/** The five silver ions of scene 1, each locking one chloride ion (cl 0 to 4). */
export const evScene1 = (at: number, step = 24): AgEv[] => [0, 1, 2, 3, 4].map(i => ({at: at + i * step, cl: i}));
export const EV_DONE5: AgEv[] = evScene1(-1000);
export const ALL_KEY = ['Cl', 'Ag', 'Na', 'NO3'] as const;

// ---------- 1. hook ----------
const K1 = K('hook-ions', {bore: 'bore water', much: 'Too much chloride', invisible: 'invisible in solution', weigh: "can't weigh them", dissolved: 'while they\'re dissolved', add: 'Add silver nitrate', forms: 'white solid forms', every: 'Every chloride ion', collect: 'if we collect', weighit: 'and weigh it', count: 'count the chloride'});
export const SceneHook: React.FC = () => {
	const f = useCurrentFrame();
	const u = smooth(prog(f, 4, 30));
	const bot = {cx: lerp(BOT14.cx, BOT1.cx, u), bottom: lerp(BOT14.bottom, BOT1.bottom, u), h: lerp(BOT14.h, BOT1.h, u)};
	const bk = {cx: lerp(BK14.cx, BK1.cx, u), bottom: lerp(BK14.bottom, BK1.bottom, u), h: lerp(BK14.h, BK1.h, u)};
	const bal = {cx: lerp(BAL14.cx, BAL1.cx, u), bottom: lerp(BAL14.bottom, BAL1.bottom, u), h: lerp(BAL14.h, BAL1.h, u)};
	const dbH = lerp(DB14.h, 220, u);
	const db = {x: lerp(DB14.x, 770, u), y: lerp(DB14.y, 840 - 220, u), h: dbH};
	const tip = overBeaker(bk);
	const surf = beakerPt(bk.cx, bk.bottom, bk.h, 1000, 760)[1];
	const drops = [...Array.from({length: 3}, (_, i) => -1000 + i), ...Array.from({length: 11}, (_, i) => K1.add + 8 + i * 24)].map(at => ({x: tip[0], y0: tip[1] + 8, y1: surf, at, color: AGNO3_DROP}));
	const cloud = 0.5 + 0.4 * smooth(prog(f, K1.forms - 10, 200));
	const lensO = smooth(prog(f, K1.invisible, 18));
	const g = {cx: LENS1.cx, cy: LENS1.cy, r: LENS1.r * (0.6 + 0.4 * lensO)};
	const pulse = 1 + 0.12 * Math.sin(Math.PI * clamp01((f - K1.count) / 18));
	const solid = beakerPt(bk.cx, bk.bottom, bk.h, 1000, 1560);
	const pan = natB(ABAL, bal.cx, bal.bottom, bal.h, 1080, 1000);
	const xf = prog(f, 0, 20);
	return (
		<SVG>
			{/* chem-y11-m2-v14's real final frame, cross-fading into this scene's matching layout (same geometry) */}
			{xf < 0.995 ? <g opacity={1 - xf}><V14Final /></g> : null}
			<g opacity={xf}>
			<g opacity={1 - prog(f, 0, 16)}><Sx x={96} y={150} text={V14_HEAD} size={60} color={INK} hand weight={700} at={-1000} /></g>
			<Write x={96} y={150} text={HEAD1} at={18} size={60} color={INK} cps={40} />
			<g opacity={1 - prog(f, 0, 16)}><BridgeStrip x={96} y={190} w={900} h={50} size={28} labels={['known', 'moles', 'ratio', 'unknown']} /></g>
			<g opacity={1 - prog(f, 0, 18)}><NextChip14 /></g>
			<g opacity={1 - prog(f, 6, 16)}><Rich x={1000} y={330} segs={[{t: 'Ag^{+} + Cl^{−} → AgCl(s)'}, {t: ', white solid', w: 700}]} size={40} /></g>
			<Gloss x={96} y={190} term="bore water" lines={['water pumped from underground']} at={K1.bore} />
			<Chip x={940} y={190} segs={[{t: 'too much Cl^{−}: salty taste, harms crops and stock'}]} at={K1.much} size={34} color={INK} />
			<PB p={BOTTLE} cx={bot.cx} bottom={bot.bottom} h={bot.h} />
			<Chip x={bot.cx} y={300} segs={[{t: 'Cl^{−}: ? mg L^{−1}'}]} at={-1000} size={40} color={VIO_T} anchor="middle" />
			<LabelCard x={bot.cx - 150} y={bot.bottom + 10} w={300} lines={[[{t: 'bore water,'}], [{t: '500.0 mL'}]]} size={30} />
			<BeakerLC cx={bk.cx} bottom={bk.bottom} h={bk.h} cloud={cloud} />
			<DBottle x={db.x} y={db.y} h={db.h} lines={['AgNO₃']} tab="#9aa0a8" at={-1000} size={26} tip={() => tip} drops={drops} />
			<Tag x={db.x - 10} y={db.y + db.h + 44} t="silver nitrate" at={K1.add} color={INK} size={34} />
			<g transform={`translate(${bal.cx},${bal.bottom - bal.h * 0.2}) scale(${pulse}) translate(${-bal.cx},${-(bal.bottom - bal.h * 0.2)})`}>
				<PB p={ABAL} cx={bal.cx} bottom={bal.bottom} h={bal.h} />
				<BalDisp cx={bal.cx} bottom={bal.bottom} h={bal.h} text="?" />
			</g>
			{/* the ion lock lens on the sample in the beaker */}
			<IonLens g={g} ev={evScene1(K1.every)} id="l1" o={lensO} from={beakerPt(bk.cx, bk.bottom, bk.h, 1080, 900)} />
			<IonKey x={940} y={834} kinds={[...ALL_KEY]} at={K1.invisible + 10} gap={124} />
			<Chip x={1460} y={250} segs={[{t: 'weigh the water?'}]} at={K1.weigh} size={34} color={INK} strike={K1.dissolved} />
			<Tag x={1462} y={360} t="the balance can't pick" at={K1.dissolved + 6} color={LOW_T} size={32} />
			<Tag x={1462} y={396} t="out the chloride" at={K1.dissolved + 12} color={LOW_T} size={32} />
			<PenArrow a={[solid[0] + 60, solid[1] + 10]} b={[pan[0] - 40, pan[1] + 120]} at={K1.weighit} color={AMB_T} bend={0.12} width={6} />
			<Tag x={1180} y={930} t="weigh the solid" at={K1.weighit + 10} color={AMB_T} size={40} />
			{void K1.collect}{void dur}
			</g>
		</SVG>
	);
};

// ---------- 2. a precipitate, one for one ----------
const K2 = K('precipitate-ratio', {ppt: 'called a precipitate', agcl: 'This one is silver', slip: 'slip through the filter', never: 'never be weighed', one: 'One silver ion', ratio: 'one to one ratio', other: 'The other ions', stay: 'They stay dissolved', finding: 'Finding an amount', grav: 'gravimetric analysis'});
export const LENS2 = {cx: 500, cy: 590, r: 330};
const EQ2 = 'Ag^{+}(aq) + Cl^{−}(aq) → AgCl(s)';
export const SceneRatio: React.FC = () => {
	const f = useCurrentFrame();
	const ex = 920, ey = 420, es = 48;
	const xs = [ex, ex + richW([{t: 'Ag^{+}(aq) + '}], es), ex + richW([{t: 'Ag^{+}(aq) + Cl^{−}(aq) → '}], es)];
	const pileY = LENS2.cy + 0.8 * 0.86 * LENS2.r;
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD1} size={60} color={INK} hand weight={700} at={-1000} out={K2.grav} />
			<Write x={96} y={150} text={HEAD} at={K2.grav + 8} size={60} color={INK} cps={40} />
			<IonLens g={LENS2} ev={EV_DONE5} id="l2" ionR={23} />
			<g opacity={1 - prog(f, K2.slip - 16, 14)}>
				<BeakerLC cx={1560} bottom={760} h={300} cloud={0.9} />
				<Tag x={1300} y={860} t="the lens: inside this beaker" at={-1000} color={INK} size={36} />
				<PenArrow a={[1420, 600]} b={[LENS2.cx + LENS2.r + 10, LENS2.cy]} at={-1000} color={INK} bend={-0.15} />
			</g>
			<Gloss x={900} y={196} term="precipitate" lines={['a solid that forms when two', "solutions react, and doesn't dissolve"]} at={K2.ppt} color={INK} />
			<PenArrow a={[900, pileY + 40]} b={[LENS2.cx + 150, pileY - 4]} at={K2.agcl} out={K2.finding - 10} color={INK} bend={0.2} />
			<Tag x={910} y={pileY + 54} t="silver chloride, AgCl(s)" at={K2.agcl + 6} out={K2.finding - 10} color={INK} size={38} />
			<Rich x={ex} y={ey} segs={[{t: EQ2}]} size={es} at={K2.one - 6} />
			{xs.map((x, i) => (
				<g key={i}>
					<Sx x={x + 4} y={ey - 58} text="1" size={40} color={AMB_T} hand weight={700} at={K2.one + i * 10} />
					<PenRing cx={x + 14} cy={ey - 70} rx={24} ry={26} at={K2.one + i * 10} color={AMB_T} />
				</g>
			))}
			<Tag x={ex} y={490} t="1 Ag⁺ : 1 Cl⁻ : 1 AgCl" at={K2.ratio} color={TEAL_T} size={42} />
			<PB p={FUNNEL} cx={1720} bottom={760} h={230} at={K2.slip - 4} />
			<Tag x={ex} y={600} t="dissolved AgCl would pass through" at={K2.slip} color={LOW_T} size={34} />
			<Tag x={ex} y={642} t="the filter paper: never weighed" at={K2.never} color={LOW_T} size={34} />
			<Rich x={ex} y={724} segs={[{t: 'Na^{+}', c: GREY_T}, {t: ' and ', c: INK, w: 700}, {t: 'NO_3^{−}', c: GREY_T}, {t: ': stay dissolved', c: GREY_T}]} size={38} at={K2.stay} />
			<PenArrow a={[ex - 10, 712]} b={[LENS2.cx + 230, LENS2.cy - 80]} at={K2.stay + 6} color={GREY_T} bend={0.2} />
			<IonKey x={ex} y={796} kinds={[...ALL_KEY]} at={K2.other} gap={124} />
			<Gloss x={900} y={826} term="gravimetric analysis" lines={['finding an amount by turning it', 'into a solid and weighing it']} at={K2.finding} color={INK} />
		</SVG>
	);
};

// ---------- 3. prediction ----------
const K3 = K('prediction', {quick: 'Quick prediction', still: 'still dissolved', filter: 'filter the solid', think: 'Think about where', high: 'too high', low: 'or too low'});
export const SB3 = {cx: 360, bottom: 900, h: 560};
export const LENS3 = {cx: 920, cy: 470, r: 210};
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	const solid = natB(SETTLED, SB3.cx, SB3.bottom, SB3.h, 1400, 1580);
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<Write x={1180} y={150} text="Quick prediction" at={K3.quick} size={50} color={AMB_T} cps={40} />
			<PB p={SETTLED} cx={SB3.cx} bottom={SB3.bottom} h={SB3.h} />
			<IonLens g={LENS3} ev={EV_DONE5} id="l3" from={natB(SETTLED, SB3.cx, SB3.bottom, SB3.h, 1100, 1000)} />
			<PenArrow a={[680, 860]} b={[solid[0] - 20, solid[1] + 6]} at={-1000} color={INK} bend={0.2} />
			<Sx x={690} y={880} text="AgCl(s)" size={40} color={INK} weight={800} at={-1000} />
			<Tag x={1150} y={310} t="still dissolved" at={K3.still} color={LOW_T} size={40} />
			<PenArrow a={[1150, 330]} b={[LENS3.cx + 40, LENS3.cy - 120]} at={K3.still + 6} color={LOW_T} bend={-0.2} />
			<Rich x={720} y={760} segs={[{t: 'Some '}, {t: 'Cl^{−}', c: CLI_S}, {t: ' is still dissolved when you filter.'}]} size={42} weight={700} at={K3.still - 10} />
			<Rich x={720} y={820} segs={[{t: 'Is the answer too high or too low?'}]} size={42} weight={700} at={K3.think} />
			<Chip x={1260} y={390} segs={[{t: 'too high ↑'}]} at={K3.high} size={48} color={HIGH_T} fill="#fbefd9" />
			<Chip x={1260} y={500} segs={[{t: 'too low ↓'}]} at={K3.low} size={48} color={LOW_T} fill="#f7dcd8" />
			{h.endFrame - h.startFrame > 6 ? <Countdown start={h.startFrame} end={h.endFrame} x={1680} y={500} r={64} /> : null}
			{void K3.filter}
		</SVG>
	);
};

// ---------- 4. excess and the one-more-drop test ----------
const K4 = K('excess-test', {toolow: 'Too low', left: 'Chloride left in', excess: 'in excess', more: 'more than enough', pull: 'pull out every', check: 'To check', settle: 'let the solid settle', drop: 'one more drop', none: 'no new cloudiness', out: 'is all out', corrosive: 'Silver nitrate is corrosive', gloves: 'wear gloves', waste: 'silver waste'});
export const SB4 = {cx: 380, bottom: 880, h: 400};
export const LENS4 = {cx: 800, cy: 545, r: 190};
/** Scene 4's new arrivals: three chloride ions caught, then two spare silver ions. */
export const evScene4 = (at: number): AgEv[] => [...EV_DONE5, {at, cl: 5}, {at: at + 14, cl: 6}, {at: at + 28, cl: 7}, {at: at + 42, cl: -1, slot: 0}, {at: at + 56, cl: -1, slot: 1}];
const sAt = (f: number) => {
	const a = K4.excess + 10;
	const pts: [number, number][] = [[a, 0], [a + 40, 0.5], [a + 85, 1.0], [a + 120, 1.2]];
	if (f <= pts[0][0]) return 0;
	for (let i = 0; i + 1 < pts.length; i++) if (f < pts[i + 1][0]) return lerp(pts[i][1], pts[i + 1][1], smooth((f - pts[i][0]) / (pts[i + 1][0] - pts[i][0])));
	return 1.2;
};
export const SceneExcess: React.FC = () => {
	const f = useCurrentFrame();
	const tip = overBeaker(SB4);
	const surf = natB(SETTLED, SB4.cx, SB4.bottom, SB4.h, 1000, 760)[1];
	const lensEv = evScene4(K4.pull - 10);
	const addDrops = Array.from({length: 7}, (_, i) => ({x: tip[0], y0: tip[1] + 8, y1: surf, at: K4.excess + 30 + i * 18, color: '#cfe3f2'}));
	const testDrop = [{x: tip[0], y0: tip[1] + 8, y1: surf, at: K4.drop + 6, color: '#cfe3f2'}];
	const cloud = 0.45 * prog(f, K4.excess + 50, 30) * (1 - prog(f, K4.settle, 40));
	const s = sAt(f);
	const x0 = 1110, x1 = 1680, sx = (v: number) => x0 + (v / 1.2) * (x1 - x0);
	const clLeftV = 1.001 * (1 - Math.min(1, s));
	const agcl = 1.435 * Math.min(1, s);
	const spare = Math.max(0, s - 1) * 1.001;
	const shown = prog(f, K4.excess, 12);
	// v is in units of 10^-2 mol; below 1 it is shown normalised as x.xx × 10^-3 mol
	const fmt = (v: number) => (v < 0.0005 ? '0 mol' : v >= 0.9995 ? v.toFixed(3) + ' × 10^{−2} mol' : (v * 10).toFixed(2) + ' × 10^{−3} mol');
	return (
		<SVG>
			<Sx x={96} y={150} text={HEAD} size={60} color={INK} hand weight={700} at={-1000} />
			<Chip x={96} y={190} segs={[{t: 'too low ↓'}]} at={-1000} size={36} color={LOW_T} fill="#f7dcd8" />
			<TickMark x={300} y={218} at={K4.toolow} color="#2f8a5b" />
			<Rich x={350} y={234} segs={[{t: 'Cl^{−} left in solution → not weighed → answer too low'}]} size={36} at={K4.left} weight={800} opacity={1} />
			<BeakerLC cx={SB4.cx} bottom={SB4.bottom} h={SB4.h} plate={SETTLED} liquid={false} cloud={cloud} />
			<DBottle x={80} y={SB4.bottom - 260} h={260} lines={['AgNO₃']} tab="#9aa0a8" at={-1000} size={26} tip={(fr, rest) => (fr >= K4.excess + 10 && fr < K4.excess + 170) || (fr >= K4.drop - 14 && fr < K4.drop + 40) ? tip : rest} drops={[...addDrops, ...testDrop]} />
			<IonLens g={LENS4} ev={lensEv} id="l4" from={natB(SETTLED, SB4.cx, SB4.bottom, SB4.h, 1100, 1000)} ionR={19} />
			<Gloss x={600} y={270} term="excess" lines={['more than enough']} at={K4.more} color={AMB_T} />
			{/* the excess slider simulation */}
			<g opacity={shown}>
				<rect x={1060} y={300} width={764} height={486} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
				<Rich x={1084} y={348} segs={[{t: 'AgNO_3 added (× amount needed)'}]} size={34} />
				<line x1={x0} x2={x1} y1={420} y2={420} stroke={INK} strokeWidth={5} strokeLinecap="round" />
				{[0, 0.5, 1.0, 1.2].map(v => (
					<g key={v}>
						<line x1={sx(v)} x2={sx(v)} y1={406} y2={434} stroke={INK} strokeWidth={3} />
						<Sx x={sx(v)} y={466} text={v.toFixed(v === 0 ? 0 : v === 0.5 ? 2 : 2)} size={28} color={INK} anchor="middle" weight={700} at={-1000} />
					</g>
				))}
				<circle cx={sx(s)} cy={420} r={17} fill="#f6c46a" stroke={AMB_T} strokeWidth={4} />
				<Sx x={1702} y={438} text={s.toFixed(2)} size={52} color={AMB_T} weight={800} at={-1000} />
				<rect x={1084} y={490} width={716} height={70} rx={14} fill={PAPER} stroke={TEAL_T} strokeWidth={4} />
				<Rich x={1104} y={540} segs={[{t: 'Cl^{−} left: ', c: INK}, {t: fmt(clLeftV), c: TEAL_T}]} size={44} />
				<rect x={1084} y={574} width={716} height={70} rx={14} fill={PAPER} stroke={AMB_T} strokeWidth={4} />
				<Rich x={1104} y={624} segs={[{t: 'AgCl formed: ', c: INK}, {t: agcl.toFixed(4) + ' g', c: AMB_T}]} size={44} />
				<Tag x={1090} y={690} t="stops rising: every Cl⁻ caught" at={K4.excess + 10 + 85} color={AMB_T} size={36} />
				<g opacity={prog(f, K4.excess + 100, 10)}><Rich x={1090} y={734} segs={[{t: 'spare Ag^{+}: ' + (spare < 0.0005 ? '0' : spare.toFixed(3) + ' × 10^{−2}') + ' mol (that\'s fine)', c: GREY_T}]} size={30} weight={700} /></g>
				<Sx x={1090} y={772} text="ideal values for this illustrative 500.0 mL sample" size={28} color={INK} weight={700} at={-1000} />
			</g>
			<Sx x={610} y={850} text="let the solid settle and clump before filtering" size={28} color={INK} weight={700} at={K4.settle} />
			<Sx x={610} y={886} text="keep it out of bright light" size={28} color={INK} weight={700} at={K4.settle + 8} />
			<Sx x={610} y={930} text="illustrative 500.0 mL: follow an approved method; a smaller sample suits school scale" size={28} color={INK} weight={700} at={K4.check} out={K4.corrosive} />
			<PenRing cx={SB4.cx} cy={surf + 50} rx={150} ry={56} at={K4.out} color={TEAL_T} />
			<TickMark x={SB4.cx + 170} y={surf - 30} at={K4.out + 6} color={TEAL_T} s={1.3} />
			<Tag x={620} y={800} t="test: no new cloudiness" at={K4.none} color={TEAL_T} size={38} />
			{/* safety */}
			<Fade at={K4.corrosive}>
				<rect x={1060} y={804} width={764} height={136} rx={16} fill="#fff6f4" stroke={LOW_T} strokeWidth={3} />
				<Plate p={GOGGLES} x={1074} y={836} h={70} />
				<PB p={WASTE} cx={1262} bottom={930} h={112} />
				<Rich x={1306} y={846} segs={[{t: 'AgNO_3', c: LOW_T}, {t: ': corrosive, stains skin'}]} size={28} weight={700} />
				<Rich x={1306} y={882} segs={[{t: 'gloves and glasses'}]} size={28} weight={700} at={K4.gloves} />
				<Rich x={1306} y={918} segs={[{t: 'silver waste to a recovery bottle'}]} size={28} weight={700} at={K4.waste} />
			</Fade>
			{void pw}{void FUNNEL}
		</SVG>
	);
};

// Y11 Chem M1 V23 scenes 12 to 17: two HSC-style attempts (whole card with its pictures: sulfur; silicon and red
// phosphorus; ring from "Pause here", 10 s countdown), brief feedback (navy givens strip, the model with its dipoles
// summed, green framed answers, one red crossed slip), the handoff (the final frame: the turning water model with
// every outer electron held, the bent copper wire with a "?" spark and the "Next" chip; chem-y11-m1-v24 opens on it)
// and the key notes with the memory card, which cross-fade back to the handoff's final frame.
import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {Givens, QTag} from '../chem-y11-m1-v01/s3';
import {HEAD, MOL, NEXT23, PHOS, SILICON, SULFUR, WIRE, arrowLen, dur, hold, outerPos, ph, pw, sc} from './common';
import type {Mol, PDef} from './common';
import {
	AMB_T, ANG, Card, Chip, DIP_T, Fade, FramedLines, GREEN_C, GREY_T, Heading, INK, LONE, MemCard, Mol3D, NAVY_C, PAPER, PauseHoldR, Plate, RED_C, RES, Rich, Sx, TipToTail,
	Write, dipPts, p2, prog, richW, smooth,
} from './parts';
import type {Seg, V2, View} from './parts';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number}> = ({p, cx, top, h, at = -1000}) => <Plate p={p} x={cx - pw(p, h) / 2} y={top} h={h} at={at} />;
const Q: React.FC<{lines: string[]; y0?: number; lh?: number}> = ({lines, y0 = 290, lh = 62}) => <>{lines.map((t, i) => <Rich key={i} x={140} y={y0 + i * lh} segs={[{t}]} size={38} weight={700} />)}</>;
const sway = (f: number, base = 0, amp = 0.4, period = 420) => base + amp * Math.sin((f * 2 * Math.PI) / period);
const arrowsOf = (m: Mol, v: View, k = 1): [V2, V2][] => m.outer.map((_, i) => dipPts(m, v, i, arrowLen(m.centre, m.outer[i]) * k));

// ---------- 12. attempt 1 ----------
const K12 = cues(sc('attempt-1'), {pause: 'Pause here'});
export const SceneAttempt1: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Your turn" at={0} />
		<QTag />
		<Card h={700} />
		<Q lines={['In a molecule of hydrogen sulfide, H_2S, the sulfur', 'atom has two bonding pairs and two lone pairs of', 'electrons. Electronegativities: H 2.2, S 2.6.', '(a) Identify the shape of the molecule.', '(b) Explain whether H_2S is a polar molecule.   (3 marks)']} />
		<Plate p={SULFUR} x={1280} y={320} h={ph(SULFUR, 400)} />
		<Sx x={1480} y={580} text="sulfur, the S in H_2S" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-1')} at={K12.pause} x={140} y={820} cx={1480} cy={720} />
	</svg>
);

// ---------- 13. feedback 1 ----------
const K13 = cues(sc('feedback-1'), {bent: 'Bent, like', four: 'four electron groups', shape: 'a bent shape', slightly: 'slightly polar', dont: "don't cancel", polar: 'a polar molecule', calling: 'Calling it', slip: 'classic slip'});
export const SceneFeedback1: React.FC = () => {
	const f = useCurrentFrame();
	const v: View = {cx: 1420, cy: 560, unit: 165, yaw: sway(f, 0, 0.35), pitch: 0.12};
	const A = arrowsOf(MOL.H2S, v, 3);
	const t = smooth(prog(f, K13.dont - 20, 26));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Your turn" at={-1000} />
			<Givens segs={[{t: 'S: 2 bonding pairs, 2 lone pairs     |     H 2.2, S 2.6'}]} />
			<Plate p={SULFUR} x={1600} y={272} h={ph(SULFUR, 240)} /> {/* enlarged from 190 wide (polish 30 Nov 2026) */}
			<Mol3D m={MOL.H2S} v={v} lone={1} dip={prog(f, K13.slightly, 14)} dipLen={i => arrowLen('S', MOL.H2S.outer[i]) * 3} dipHide={t > 0.01 ? 1 : 0} />
			{t > 0.01 ? <TipToTail arrows={A} at={[v.cx, 860]} t={t} res={prog(f, K13.dont, 16)} /> : null}
			<FramedLines x={96} y={370} lines={[[{t: '(a) bent  (4 groups, 2 lone pairs)', c: GREEN_C}]]} at={K13.shape} size={44} />
			<FramedLines x={96} y={510} lines={[[{t: '(b) S–H slightly polar; bent, so the', c: GREEN_C}], [{t: "dipoles don't cancel: polar", c: GREEN_C}]]} at={K13.polar} size={44} lh={60} />
			<Chip x={96} y={720} segs={[{t: 'linear, because it has three atoms'}]} at={K13.calling} size={42} color={INK} strike={K13.slip} />
			<Write x={96} y={870} text="lone pairs bend it" at={K13.slip + 6} size={44} color={RED_C} />
			{void K13.bent}{void K13.four}
		</svg>
	);
};

// ---------- 14. attempt 2 ----------
const K14 = cues(sc('attempt-2'), {pause: 'Pause here'});
export const SceneAttempt2: React.FC = () => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		<Heading text="Last one" at={0} />
		<QTag />
		<Card h={700} />
		<Q y0={280} lh={58} lines={['Silicon tetrachloride (SiCl_4) and phosphorus trichloride', '(PCl_3) both contain polar bonds to chlorine. In SiCl_4 the', 'silicon atom has four bonding pairs and no lone pairs; in', 'PCl_3 the phosphorus atom has three bonding pairs and one', 'lone pair. With reference to molecular shape, explain why', 'one molecule is polar and the other is non-polar.   (4 marks)']} />
		<PB p={SILICON} cx={1380} top={330} h={170} />
		<PB p={PHOS} cx={1660} top={300} h={210} />
		<Sx x={1380} y={560} text="silicon" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<Sx x={1660} y={560} text="phosphorus" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
		<PauseHoldR h={hold('attempt-2')} at={K14.pause} x={140} y={820} cx={1500} cy={720} />
	</svg>
);

// ---------- 15. feedback 2 ----------
const K15 = cues(sc('feedback-2'), {si: 'Si Cl four', tetra: "it's tetrahedral", cancel: 'dipoles cancel', nonpolar: "so it's non-polar", p: 'P Cl three', pyr: "it's trigonal pyramidal", dont: "don't cancel", polar: "so it's polar", saying: 'Saying both', trap: 'the trap'});
export const SceneFeedback2: React.FC = () => {
	const f = useCurrentFrame();
	const sV: View = {cx: 330, cy: 670, unit: 112, yaw: 0.5 + f * 0.004, pitch: 0.28};
	const pV: View = {cx: 1060, cy: 660, unit: 130, yaw: sway(f, 0.35, 0.35), pitch: 0.28};
	const sA = arrowsOf(MOL.SiCl4, sV, 1.4), pA = arrowsOf(MOL.PCl3, pV, 1.6);
	const tS = smooth(prog(f, K15.tetra + 10, 24)), tP = smooth(prog(f, K15.dont - 16, 24));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Last one" at={-1000} />
			<Givens segs={[{t: 'SiCl_4: 4 bonding pairs, 0 lone pairs     |     PCl_3: 3 bonding pairs, 1 lone pair'}]} />
			<FramedLines x={96} y={340} lines={[[{t: 'SiCl_4: tetrahedral, symmetrical: non-polar', c: GREEN_C}]]} at={K15.nonpolar} size={44} />
			<FramedLines x={96} y={440} lines={[[{t: 'PCl_3: trigonal pyramidal, lone pair: polar', c: GREEN_C}]]} at={K15.polar} size={44} />
			<Mol3D m={MOL.SiCl4} v={sV} dip={prog(f, K15.si, 14)} dipLen={i => arrowLen('Si', MOL.SiCl4.outer[i]) * 1.4} dipHide={tS > 0.01 ? 1 : 0} />
			{tS > 0.01 ? <TipToTail arrows={sA} at={[650, 660]} t={tS} res={prog(f, K15.cancel, 12)} /> : null}
			<Mol3D m={MOL.PCl3} v={pV} lone={1} dip={prog(f, K15.p, 14)} dipLen={i => arrowLen('P', MOL.PCl3.outer[i]) * 1.6} dipHide={tP > 0.01 ? 1 : 0} />
			{tP > 0.01 ? <TipToTail arrows={pA} at={[1330, 800]} t={tP} res={prog(f, K15.dont, 16)} /> : null}
			<Plate p={SILICON} x={1500} y={290} h={100} />
			<Plate p={PHOS} x={1700} y={280} h={120} />
			<Chip x={1200} y={500} segs={[{t: 'both non-polar: same outer atoms'}]} at={K15.saying} size={36} color={INK} strike={K15.trap} />
			<Write x={1450} y={890} text="shape decides" at={K15.trap + 6} size={46} color={RED_C} />
			{void K15.pyr}
		</svg>
	);
};

// ---------- 16. handoff: electrons held, electrons free (final frame; chem-y11-m1-v24 opens on it) ----------
const K16 = cues(sc('handoff'), {notice: 'Notice where', held: 'held in a', lone: 'or a lone', so: 'So substances', pure: 'pure water', metals: 'Metals are', arent: "aren't held", copper: 'a copper wire', conduct: 'still conduct', next: 'Next time', electricity: 'conduct electricity'});
/** Final-frame geometry, exported for chem-y11-m1-v24's opening. */
export const HF23 = {water: {cx: 480, cy: 520, unit: 200}, wire: {x: 1150, y: 470, w: 600}, spark: [1780, 420] as V2, chip: {x: 96, y: 190, size: 40}};
export const SceneHandoff: React.FC = () => {
	const f = useCurrentFrame();
	const v: View = {...HF23.water, yaw: sway(f, 0, 0.45), pitch: 0.15};
	const bondG = prog(f, K16.held, 10) * (1 - prog(f, K16.lone + 10, 12));
	const loneP = prog(f, K16.lone, 8) * (1 - prog(f, K16.so, 12));
	// polish 30 Nov 2026: the wire slides in on "aren't held" (was "still conduct"), as the molecules leave, so the
	// right side is not bare for 8 s; it is in place well before the final frame, which is unchanged
	const slide = smooth(prog(f, K16.arent, 24));
	const cw = richW([{t: NEXT23}], HF23.chip.size, false, 700) + 64;
	const [sx, sy] = HF23.spark;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text={HEAD} at={-1000} />
			<Mol3D m={MOL.H2O} v={v} lone={1} lonePulse={loneP} bondGlow={bondG} />
			{/* polish 30 Nov 2026: water's outer electrons as pairs (two per bond on "held in a bond", two per lone pair on
			    "lone pair"), gone by "So substances" so the final frame is unchanged */}
			<PairDots v={v} bond={prog(f, K16.held, 10) * (1 - prog(f, K16.so, 12))} lone={prog(f, K16.lone, 10) * (1 - prog(f, K16.so, 12))} />
			{/* "these molecules" (enlarged and spread, polish 30 Nov 2026): CO2 and NH3 from the lesson beside water, their bonds and lone pairs lit with water's, until
			    the metal arrives (grade fix 1 Dec 2026: the frame was 77% bare before the wire) */}
			<g opacity={1 - prog(f, K16.arent - 14, 14)}>
				<Mol3D m={MOL.CO2} v={{cx: 1110, cy: 610, unit: 250, yaw: sway(f, 0.2, 0.35), pitch: 0.12}} bondGlow={bondG} />
				<Sx x={1110} y={775} text="carbon dioxide" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
				<Mol3D m={MOL.NH3} v={{cx: 1660, cy: 400, unit: 235, yaw: sway(f, 0.4, 0.35), pitch: 0.25}} lone={1} lonePulse={loneP} bondGlow={bondG} />
				<Sx x={1660} y={640} text="ammonia" size={34} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<Write x={480} y={830} text="every outer electron held in a bond or lone pair" at={K16.held + 10} size={38} color={INK} anchor="middle" />
			<Write x={480} y={890} text="pure water: a poor conductor" at={K16.pure} size={38} color={GREY_T} anchor="middle" out={K16.metals + 20} />
			<Write x={1450} y={760} text="metal: outer electrons not held by one atom" at={K16.arent} size={36} color={AMB_T} anchor="middle" out={K16.electricity} />
			<g transform={`translate(${(1 - slide) * 400},0)`} opacity={slide}>
				<Plate p={WIRE} x={HF23.wire.x} y={HF23.wire.y} h={ph(WIRE, HF23.wire.w)} />
				<polygon points={Array.from({length: 12}, (_, i) => { const a = (i * Math.PI) / 6, r = i % 2 ? 22 : 46; return `${sx + Math.cos(a) * r},${sy + Math.sin(a) * r}`; }).join(' ')} fill="#ffd968" stroke={AMB_T} strokeWidth={4} />
				<Sx x={sx} y={sy + 18} text="?" size={52} color={INK} anchor="middle" weight={800} at={-1000} />
			</g>
			<Fade at={K16.electricity}>
				<rect x={HF23.chip.x} y={HF23.chip.y} width={cw} height={84} rx={22} fill={PAPER} stroke={NAVY_C} strokeWidth={4} />
				<Sx x={HF23.chip.x + 32} y={HF23.chip.y + 56} text={NEXT23} size={HF23.chip.size} color={NAVY_C} weight={700} at={-1000} />
			</Fade>
			{void K16.notice}{void K16.copper}{void K16.metals}{void K16.conduct}
		</svg>
	);
};

/** Water's valence electron pairs on the model: two dots beside each O–H bond and two in each lone-pair lobe. */
const PairDots: React.FC<{v: View; bond: number; lone: number}> = ({v, bond, lone}) => {
	const c = p2(v, [0, 0, 0]);
	/** Two dots: beside a bond (along it, offset to one side) or across a lone-pair lobe. */
	const pair = (q: V2, key: string, o: number, across = false) => {
		const dx = q[0] - c[0], dy = q[1] - c[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
		return [-1, 1].map(k => {
			const x = across ? q[0] - uy * 12 * k : q[0] + ux * 13 * k - uy * 22, y = across ? q[1] + ux * 12 * k : q[1] + uy * 13 * k + ux * 22;
			return <circle key={key + k} cx={x} cy={y} r={9} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={3} opacity={o} />;
		});
	};
	return (
		<g>
			{bond > 0.005 ? MOL.H2O.outer.map((_, i) => { const h = p2(v, outerPos(MOL.H2O, i)); return pair([(c[0] + h[0]) / 2, (c[1] + h[1]) / 2], 'b' + i, bond); }) : null}
			{lone > 0.005 ? MOL.H2O.lone.map((d, i) => pair(p2(v, [d[0] * 0.62, d[1] * 0.62, d[2] * 0.62]), 'l' + i, lone, true)) : null}
		</g>
	);
};

// ---------- 17. key notes ----------
const NOTE_SIZE = 34;
export const NOTES: Seg[][] = [
	[{t: 'Bond dipole: ', c: DIP_T}, {t: 'an arrow from δ+ to δ−.'}],
	[{t: 'VSEPR: electron groups repel and spread out.'}],
	[{t: '2 groups linear '}, {t: '180°', c: ANG}, {t: '; 3 trigonal planar '}, {t: '120°', c: ANG}, {t: '; 4 tetrahedral '}, {t: '109.5°', c: ANG}, {t: '.'}],
	[{t: 'Lone pairs: ', c: LONE}, {t: 'NH_3 pyramidal '}, {t: '107°', c: ANG}, {t: '; H_2O bent '}, {t: '104.5°', c: ANG}, {t: '.'}],
	[{t: 'Symmetrical, same outer atoms: dipoles cancel (CO_2, CCl_4).'}],
];
export const SceneNotes: React.FC = () => {
	const f = useCurrentFrame();
	const D = dur('key-notes');
	const outA = D - 46;
	const cV: View = {cx: 1560, cy: 360, unit: 110, yaw: sway(f, 0, 0.3), pitch: 0.1};
	const wV: View = {cx: 1560, cy: 560, unit: 120, yaw: sway(f, 0, 0.35), pitch: 0.1};
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Fade at={-1000} out={outA} d={18}>
				<Write x={96} y={150} text="Key notes: what to write in your book" at={2} size={60} color={INK} cps={40} />
				<Write x={96} y={214} text="Pause the video if you need more time to copy." at={4} size={38} color={AMB_T} />
				{NOTES.map((l, i) => (
					<Fade key={i} at={i * 3}>
						<circle cx={112} cy={300 + i * 70 - 12} r={8} fill={INK} />
						<Rich x={140} y={300 + i * 70} segs={l} size={NOTE_SIZE} weight={700} />
					</Fade>
				))}
				<MemCard x={96} y={690} w={1300} at={6} text="Polar bonds + perfect symmetry = non-polar molecule." />
				<Fade at={6}>
					<Mol3D m={MOL.CO2} v={cV} dip={1} />
					<Sx x={1560} y={450} text="cancel: non-polar" size={32} color={GREY_T} anchor="middle" weight={800} at={-1000} />
					<Mol3D m={MOL.H2O} v={wV} dip={1} lone={1} />
					<Sx x={1560} y={700} text="add: polar" size={32} color={RES} anchor="middle" weight={800} at={-1000} />
				</Fade>
			</Fade>
			{f >= outA ? <Fade at={outA + 4} d={18}><Freeze frame={dur('handoff') - 1}><SceneHandoff /></Freeze></Fade> : null}
		</svg>
	);
};

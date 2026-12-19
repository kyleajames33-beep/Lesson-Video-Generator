// Y11 Chem M1 V23 scenes 7 to 11: the prediction (CO2 and H2O with their bond dipoles, 3 s countdown); cancel or add
// (each model's drawn dipoles sliding tip to tail: the grey "0" ring for CO2, the red resultant for H2O, adder
// readouts, the plates as thumbnails); BCl3 against NH3 (a closed triangle, a gap and the lone pair); CCl4 morphing to
// CH3Cl (three Cl to H, their dipoles shrinking and reversing, the red resultant toward Cl); the method strip, the
// shrunken shape table and the memory card.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {cues} from '../../cues';
import {ANGLE, BEAKER, DRYICE, EN, MOL, arrowLen, deg, f2, hold, outerPos, pull, pw, sc} from './common';
import type {Mol, PDef} from './common';
import {
	AN_S, CAT_S, Chip, Countdown, DArrow, DIP, DIP_T, Fade, FramedLines, GREY_T, Heading, INK, LONE, MemCard, Mol3D, PenRing, Plate, RED_C, RES, Read, Rich, ShapeTable, Sx, TickMark,
	TipToTail, Write, dipPts, kf, lerp, molPts, p2, prog, smooth, sumV,
} from './parts';
import type {V2, View} from './parts';
import {HEAD} from './common';

const PB: React.FC<{p: PDef; cx: number; top: number; h: number; at?: number; o?: number}> = ({p, cx, top, h, at = -1000, o = 1}) => <Plate p={p} x={cx - pw(p, h) / 2} y={top} h={h} at={at} o={o} />;
const sway = (f: number, base = 0, amp = 0.4, period = 420) => base + amp * Math.sin((f * 2 * Math.PI) / period);
const arrowsOf = (m: Mol, v: View, k = 1): [V2, V2][] => m.outer.map((_, i) => dipPts(m, v, i, arrowLen(m.centre, m.outer[i]) * k));

// ---------- 7. prediction ----------
const K7 = cues(sc('prediction'), {linear: 'dioxide is linear', bent: 'water is bent', which: 'In which', think: 'Have a think'});
// enlarged for scenes 7 and 8 (grade fix 1 Dec 2026: cancel-or-add opened 75% bare)
const CV7: View = {cx: 700, cy: 400, unit: 190, yaw: 0, pitch: 0.1};
const WV7: View = {cx: 1340, cy: 380, unit: 210, yaw: 0, pitch: 0.1};
export const ScenePrediction: React.FC = () => {
	const h = hold('prediction');
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Quick prediction" at={0} />
			<Mol3D m={MOL.CO2} v={CV7} dip={1} />
			<Mol3D m={MOL.H2O} v={WV7} dip={1} />
			<Sx x={CV7.cx} y={600} text="carbon dioxide: linear" size={40} color={INK} anchor="middle" weight={800} at={K7.linear} />
			<Sx x={WV7.cx} y={600} text="water: bent" size={40} color={INK} anchor="middle" weight={800} at={K7.bent} />
			<Chip x={960} y={720} segs={[{t: 'CO_2 or H_2O: do the dipoles cancel?'}]} at={K7.which} size={44} color={INK} anchor="middle" />
			<Countdown start={h.startFrame} end={h.endFrame} x={1680} y={330} r={64} ringFrom={K7.think} />
		</svg>
	);
};

// ---------- 8. cancel or add ----------
const K8 = cues(sc('cancel-or-add'), {same: 'same size', opposite: 'exactly opposite', cancel: 'so they cancel', nonpolar: 'dioxide is non-polar', water: 'In water', lean: 'both lean', add: 'They add', oend: 'oxygen end', hend: 'hydrogen end', polar: 'Water is polar', kind: 'Same kind'});
export const SceneCancelAdd: React.FC = () => {
	const f = useCurrentFrame();
	const cA = arrowsOf(MOL.CO2, CV7), wA = arrowsOf(MOL.H2O, WV7);
	const tC = smooth(prog(f, K8.opposite, 30)), tW = smooth(prog(f, K8.lean, 30));
	const wO: V2 = [WV7.cx, 700];
	const wR = sumV(wA);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Cancel or add?" at={0} />
			{/* polish 30 Nov 2026: the prediction's names and question carry over the cut and leave as each answer arrives
			    (the scene opened 56% bare) */}
			<Sx x={CV7.cx} y={600} text="carbon dioxide: linear" size={40} color={INK} anchor="middle" weight={800} at={-1000} out={K8.opposite - 14} />
			<Sx x={WV7.cx} y={600} text="water: bent" size={40} color={INK} anchor="middle" weight={800} at={-1000} out={K8.lean - 14} />
			<g opacity={1 - prog(f, K8.opposite - 14, 12)}><Chip x={960} y={720} segs={[{t: 'CO_2 or H_2O: do the dipoles cancel?'}]} at={-1000} size={44} color={INK} anchor="middle" /></g>
			<Mol3D m={MOL.CO2} v={CV7} dip={1} dipHide={tC > 0.01 ? 1 : 0} />
			<Mol3D m={MOL.H2O} v={WV7} dip={1} dipHide={tW > 0.01 ? 1 : 0} />
			{tC > 0.01 ? <TipToTail arrows={cA} at={[CV7.cx - 40, 590]} t={tC} res={prog(f, K8.cancel, 12)} stagger={-24} /> : null}
			<Write x={CV7.cx - 120} y={670} text="non-polar molecule" at={K8.nonpolar} size={40} color={GREY_T} />
			{tW > 0.01 ? <TipToTail arrows={wA} at={wO} t={tW} res={prog(f, K8.add, 20)} /> : null}
			<Write x={wO[0] + 120} y={wO[1] + wR[1] / 2 + 10} text="polar molecule" at={K8.polar} size={40} color={RES} />
			<Sx x={WV7.cx} y={WV7.cy - 110} text="δ−" size={52} color={AN_S} anchor="middle" weight={800} at={K8.oend} />
			<Sx x={WV7.cx} y={WV7.cy + 178} text="δ+" size={52} color={CAT_S} anchor="middle" weight={800} at={K8.hend} />
			<Read x={CV7.cx - 180} y={744} w={360} label="angle, overall pull" text={`${deg(ANGLE.linear)}, ${f2(pull(ANGLE.linear))}`} anchor="middle" o={prog(f, K8.cancel, 12)} />
			<Read x={WV7.cx - 200} y={744} w={400} label="angle, overall pull" text={`${deg(ANGLE.bent)}, ${f2(pull(ANGLE.bent))}`} anchor="middle" o={prog(f, K8.add, 12)} />
			<Write x={CV7.cx + 210} y={800} text="cancel" at={K8.cancel + 8} size={44} color={GREY_T} />
			<Write x={WV7.cx + 230} y={800} text="add" at={K8.add + 20} size={44} color={RES} />
			<Sx x={960} y={862} text="overall pull in units of one bond dipole" size={30} color={INK} anchor="middle" weight={800} at={K8.cancel} />
			<Plate p={DRYICE} x={40} y={580} h={250} />
			<TickMark x={40 + pw(DRYICE, 250) - 30} y={560} at={K8.nonpolar} color={GREY_T} />
			<PB p={BEAKER} cx={1710} top={200} h={260} />
			<TickMark x={1710 + 110} y={200} at={K8.polar} color={RES} />
			<FramedLines x={410} y={930} lines={[[{t: 'Same kind of bond, different shape, different result.'}]]} at={K8.kind} size={44} />
			{void K8.same}{void K8.water}
		</svg>
	);
};

// ---------- 9. lone pairs break symmetry ----------
const K9 = cues(sc('lone-pairs'), {boron: 'Boron trichloride', three: 'Three equal', spread: 'spread evenly', cancel: 'so they cancel', ammonia: "Ammonia's three", lean: 'all lean', dont: "they don't cancel", polar: 'Ammonia is polar', clue: 'the clue', lone: 'A lone pair', symmetry: 'the symmetry'});
const BV9: View = {cx: 430, cy: 620, unit: 225, yaw: 0, pitch: 0.1}; // enlarged (grade fix 1 Dec 2026; polish 30 Nov 2026)
export const SceneLonePairs: React.FC = () => {
	const f = useCurrentFrame();
	const nV: View = {cx: 1480, cy: 600, unit: 290, yaw: sway(f, 0.35, 0.35), pitch: 0.28};
	const bA = arrowsOf(MOL.BCl3, BV9), nA = arrowsOf(MOL.NH3, nV);
	const tB = smooth(prog(f, K9.spread, 30)), tN = smooth(prog(f, K9.lean, 30));
	// polish 30 Nov 2026: both tip-to-tail sums sit in the middle column, beside their molecules
	const bO: V2 = [760, 870], nO: V2 = [1250, 900];
	const pulse = prog(f, K9.symmetry, 8) * (0.5 + 0.5 * Math.sin((f - K9.symmetry) * 0.3));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Lone pairs break symmetry" at={0} />
			<Mol3D m={MOL.BCl3} v={BV9} dip={prog(f, K9.three, 16)} dipHide={tB > 0.01 ? 1 : 0} />
			<Mol3D m={MOL.NH3} v={nV} lone={1} lonePulse={pulse} dip={prog(f, K9.ammonia, 16)} dipHide={tN > 0.01 ? 1 : 0} />
			{tB > 0.01 ? <TipToTail arrows={bA} at={bO} t={tB} res={prog(f, K9.cancel, 12)} /> : null}
			{tN > 0.01 ? <TipToTail arrows={nA} at={nO} t={tN} res={prog(f, K9.dont, 20)} /> : null}
			<Sx x={BV9.cx} y={206} text="BCl_3: trigonal planar" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={nV.cx} y={206} text="NH_3: trigonal pyramidal" size={44} color={INK} anchor="middle" weight={800} at={-1000} />
			<Write x={bO[0] + 170} y={bO[1] - 90} text="non-polar" at={K9.cancel} size={44} color={GREY_T} />
			<Write x={120} y={890} text="even spread" at={K9.cancel + 10} size={40} color={GREY_T} />
			<Write x={nO[0] - 40} y={nO[1] - 10} text="polar" at={K9.polar} size={44} color={RES} anchor="end" />
			<PenRing cx={nV.cx} cy={nV.cy - 150} rx={84} ry={72} at={K9.symmetry} color={LONE} seed={5} />
			<Sx x={BV9.cx} y={250} text="3 bonding groups, no lone pair" size={34} color={INK} anchor="middle" weight={700} at={-1000} />
			<Sx x={nV.cx} y={250} text="3 bonding groups + 1 lone pair" size={34} color={LONE} anchor="middle" weight={700} at={-1000} />
			<Chip x={960} y={330} segs={[{t: 'lone pair on the centre: usually polar'}]} at={K9.lone} size={40} color={LONE} anchor="middle" />
			{void K9.boron}{void K9.clue}
		</svg>
	);
};

// ---------- 10. identical outer atoms ----------
const K10 = cues(sc('outer-atoms'), {needs: 'Symmetry also', tetra: 'Tetrachloromethane', identical: 'four identical', pull: 'pull equally', cancel: 'so they cancel', nonpolar: 'is non-polar', swap: 'swap three', chloro: 'to make chloromethane', still: 'still roughly', ch: 'but C H', strong: 'strong C Cl', balanced: "isn't balanced", polar: 'Chloromethane is polar'});
const K10D = 2;
export const SceneOuterAtoms: React.FC = () => {
	const f = useCurrentFrame();
	const v: View = {cx: 600, cy: 590, unit: 262, yaw: 0.5 + f * 0.003, pitch: 0.28}; // enlarged (grade fix 1 Dec 2026; polish 30 Nov 2026)
	const mt = smooth(prog(f, K10.swap, 40));
	const m = MOL.CCl4;
	const lCl = arrowLen('C', 'Cl') * K10D, lH = arrowLen('C', 'H') * K10D;
	// signed length along each bond's outward direction (C–Cl points out; C–H points in, toward carbon)
	const sl = (i: number) => (i === 0 ? lCl : lerp(lCl, -lH, mt));
	const arrows: [V2, V2][] = m.outer.map((_, i) => {
		const o = outerPos(m, i), d = m.dirs[i], L = sl(i) / 2;
		const mid: [number, number, number] = [o[0] / 2, o[1] / 2, o[2] / 2];
		const a = p2(v, [mid[0] - d[0] * L, mid[1] - d[1] * L, mid[2] - d[2] * L]), b = p2(v, [mid[0] + d[0] * L, mid[1] + d[1] * L, mid[2] + d[2] * L]);
		const dx = b[0] - a[0], dy = b[1] - a[1], LL = Math.hypot(dx, dy) || 1;
		return [[a[0] - (dy / LL) * 22, a[1] + (dx / LL) * 22], [b[0] - (dy / LL) * 22, b[1] + (dx / LL) * 22]];
	});
	const t = kf(f, [[K10.pull, 0], [K10.pull + 34, 1], [K10.swap - 6, 1], [K10.swap + 20, 0], [K10.strong, 0], [K10.strong + 30, 1]]);
	const res = f < K10.swap ? prog(f, K10.cancel, 12) : prog(f, K10.balanced, 16);
	const pts = molPts(m, v);
	const chain: V2 = [1330, 800]; // polish 30 Nov 2026: the EN block moved up, the chain into the middle
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="Symmetry needs matching outer atoms" at={0} />
			<Mol3D m={m} v={v} morph={{i: [1, 2, 3], to: 'H', t: mt}} />
			{t < 0.99 ? arrows.map(([a, b], i) => <DArrow key={i} a={a} b={b} o={prog(f, K10.identical, 14) * (1 - t)} />) : null}
			{t > 0.01 ? <TipToTail arrows={arrows} at={chain} t={t} res={res} /> : null}
			<Sx x={v.cx} y={922} text={mt < 0.5 ? 'tetrachloromethane, CCl_4' : 'chloromethane, CH_3Cl'} size={38} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={1100} y={215} text={`C ${EN.C.toFixed(2)}   Cl ${EN.Cl.toFixed(2)}`} size={44} color={INK} weight={800} at={K10.identical} />
			{/* electronegativity differences as bars (the bond-dipole lengths): C–Cl from the start, C–H on "but C H" */}
			<Fade at={K10.identical}>
				<rect x={1100} y={260} width={(EN.Cl - EN.C) * 500} height={34} rx={8} fill={DIP} stroke={INK} strokeWidth={3} />
				<Sx x={1100 + (EN.Cl - EN.C) * 500 + 20} y={290} text={`C–Cl difference ${(EN.Cl - EN.C).toFixed(2)}`} size={36} color={DIP_T} weight={800} at={-1000} />
			</Fade>
			<Fade at={K10.ch}>
				<rect x={1100} y={410} width={(EN.C - EN.H) * 500} height={34} rx={8} fill={DIP} stroke={INK} strokeWidth={3} />
				<Sx x={1100 + (EN.C - EN.H) * 500 + 20} y={440} text={`C–H difference ${(EN.C - EN.H).toFixed(2)}`} size={36} color={DIP_T} weight={800} at={-1000} />
			</Fade>
			<Sx x={1100} y={385} text={`C ${EN.C.toFixed(2)}   H ${EN.H.toFixed(2)}`} size={44} color={INK} weight={800} at={K10.ch} />
			<Write x={chain[0] + 205} y={chain[1] - 60} text="non-polar" at={K10.nonpolar} size={44} color={GREY_T} out={K10.swap} />
			<Write x={1100} y={900} text="different outer atoms: polar" at={K10.balanced + 10} size={44} color={RES} />
			<Fade at={K10.ch}>
				<Write x={pts[1][0] + 70} y={pts[1][1] + 10} text="big" at={K10.ch} size={42} color={DIP_T} />
				<Write x={1470} y={600} text="tiny: the C–H arrows" at={K10.ch + 10} size={42} color={INK} />
			</Fade>
			<PenRing cx={pts[1][0]} cy={pts[1][1]} rx={70} ry={64} at={K10.strong} color={RED_C} seed={2} />
			{void K10.needs}{void K10.tetra}{void K10.chloro}{void K10.still}{void K10.polar}
		</svg>
	);
};

// ---------- 11. the method and a line to remember ----------
const K11 = cues(sc('method'), {so: "So here's", one: 'One, check', none: 'With none', two: 'Two, find', three: 'Three, ask', lone: 'no lone pair', identical: 'identical outer', ifis: 'If it is', not: 'If not', polar: 'molecule is polar', short: 'A short way', molecule: 'non-polar molecule'});
export const SceneMethod: React.FC = () => {
	// grade fix 1 Dec 2026: the shape table at full size (its 0.72 scale gave 15 to 23 px text), the steps moved right,
	// the two worked models larger
	const sx = 900;
	// polish 30 Nov 2026: the steps start in the top row (it was bare), the worked models a little larger
	const cV: View = {cx: 270, cy: 660, unit: 135, yaw: 0, pitch: 0.1}, wV: View = {cx: 690, cy: 630, unit: 150, yaw: 0, pitch: 0.1};
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			<Heading text="The method" at={0} />
			<ShapeTable x={96} y={200} rows={[-1000, -1000, -1000, -1000, -1000]} />
			<Mol3D m={MOL.CO2} v={cV} dip={1} />
			<Mol3D m={MOL.H2O} v={wV} dip={1} />
			<Sx x={cV.cx} y={775} text="cancel" size={34} color={GREY_T} anchor="middle" weight={800} at={-1000} />
			<Sx x={wV.cx} y={775} text="add" size={34} color={RES} anchor="middle" weight={800} at={-1000} />
			<Rich1 x={sx} y={210} at={K11.one} segs={[{t: '1  polar bonds?'}, {t: '   no: non-polar', c: GREY_T, at: K11.none}]} />
			<Rich1 x={sx} y={300} at={K11.two} segs={[{t: '2  shape from the electron groups'}]} />
			<Rich1 x={sx} y={390} at={K11.three} segs={[{t: '3  symmetrical? '}, {t: 'no lone pair on the centre,', c: INK, at: K11.lone}]} />
			<Rich1 x={sx} y={450} at={K11.identical} segs={[{t: '    identical outer atoms: dipoles cancel'}]} />
			<Rich1 x={sx} y={530} at={K11.not} segs={[{t: '    no: ', c: RES}, {t: 'polar', c: RES, at: K11.polar}]} />
			<TickMark x={sx + 860} y={436} at={K11.ifis} color={GREY_T} />
			{/* polish 30 Nov 2026: the hook's two samples return beside step 3, so the method ends on the behaviour it explains */}
			<Plate p={DRYICE} x={960} y={568} h={215} />
			<Sx x={1340} y={700} text="CO_2: non-polar" size={36} color={GREY_T} weight={800} at={-1000} />
			<PB p={BEAKER} cx={1750} top={565} h={175} />
			<Sx x={1750} y={790} text="H_2O: polar" size={36} color={RES} anchor="middle" weight={800} at={-1000} />
			<MemCard x={96} y={800} w={1300} at={K11.short} text="Polar bonds + perfect symmetry = non-polar molecule." />
			{void K11.so}{void K11.molecule}{void HEAD}
		</svg>
	);
};
/** One step line of the method (44 px); a segment with its own `at` writes later. */
const Rich1: React.FC<{x: number; y: number; at: number; segs: {t: string; c?: string; at?: number}[]}> = ({x, y, at, segs}) => <Rich x={x} y={y} at={at} segs={segs.map(s => ({...s, c: s.c ?? INK}))} size={44} weight={800} />;

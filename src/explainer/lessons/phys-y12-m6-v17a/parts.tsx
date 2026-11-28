// Lesson parts for phys-y12-m6-v17a: the current balance bench (the painted top-pan balance with a coded readout over
// its blank display, the painted magnet cradle standing on its pan, the retort stand and boss holding a coded stiff
// copper wire through the cradle's gap, and along the right of the bench the low-voltage supply, the knife switch, the
// rheostat with a coded slider pointer and the multimeter as an ammeter, joined by coded leads whose current dots are
// spaced by the current), the end-on section of the wire between the pole faces with B and the paired forces, the
// coded hand-rule axes, the three-quarter motor schematic with a field that can be reversed, the DC motor model plate
// with its two magnet layers (brief 277 cut, same canvas, never mirrored or stretched), and v17's parts re-exported.
// Colour roles (design, fixed for the whole video): current I orange; field B slate; force F amber; balance readings
// and the change in reading navy; sample data navy dots; illustrative values grey; zero drift red-brown (#9a4a2a); back
// emf rose; resistance and IR ink; controlled variables navy; answers in dark-ink frames; mistakes slate (R1).
import React from 'react';
import {FONT_DISPLAY} from '../../kit';
import {CARD, INK, TONES} from '../../shared/tokens';
import {BALANCE, DMM, Display, KnifeSwitch, LVS, Plate, Stand, Boss, balancePts, dmmPts, lvsPts, placeOf, switchPts} from '../../physics/electromagnetism/bench';
import type {Place} from '../../physics/electromagnetism/bench';
import {FlowDots} from '../../physics/electromagnetism/induction';
import {Arrow2} from '../../physics/electromagnetism/magnetic';
import {Lead} from '../../physics/electromagnetism/plates';
import {EndOnWire} from '../../physics/electromagnetism/wires';
import {NEO} from '../../physics/electromagnetism/eddy';
import {DC_MOTOR} from '../../physics/electromagnetism/transformer';
import {MANCHOR, MODEL, MotorModel, RHEOSTAT, m3} from '../../physics/electromagnetism/motor';
import type {MCam} from '../../physics/electromagnetism/motor';
import {AMBER, B1, Bench, CardRect, FLUX, Givens, HEAT, JamBlock, Lbl, NAVY, ORANGE, ROSE, Ring, SCOPE_AT, ScopeFlat, Shrunk, Strip, T, TorqueArc, V17_PLATES, benchGeom, fx, gapFor, turned} from '../phys-y12-m6-v17/parts';

export {AMBER, B1, Bench, CardRect, FLUX, Givens, HEAT, JamBlock, Lbl, NAVY, ORANGE, ROSE, Ring, SCOPE_AT, ScopeFlat, Shrunk, Strip, T, TorqueArc, benchGeom, fx, gapFor, turned};
export const GREY = TONES.grey;
export const DRIFT = '#9a4a2a';
export const SLATE = '#55606b';
type Pt = [number, number];
type Spec = {src: string; W: number; H: number; box: readonly [number, number, number, number]};
const P = (name: string) => `assets/physics/${name}.png`;

// Plate anchors (native pixels): magnet cradle (brief 280 manifest; 1600 x 1000): alpha box (179, 229) to (1408, 806),
// base bottom centre (734, 801), gap left and right at mid-height (262, 504) and (1317, 504). DC motor model layers
// (brief 277 manifest; 1536 x 1024, one canvas with the plate): red magnet centre (438.5, 443), blue (1094, 440.5).
export const CRADLE: Spec = {src: P('y12p-magnet-cradle-v1'), W: 1600, H: 1000, box: [179, 229, 1408, 806]};
export const CRADLE_ANCHOR = {base: [734, 801] as Pt, gapL: [262, 504] as Pt, gapR: [1317, 504] as Pt};
export const DCM_BASE: Spec = {...DC_MOTOR, src: P('y12p-dc-motor-model-nomagnets-v1')};
export const DCM_RED: Spec = {...DC_MOTOR, src: P('y12p-dc-motor-model-magnet-red-v1')};
export const DCM_BLUE: Spec = {...DC_MOTOR, src: P('y12p-dc-motor-model-magnet-blue-v1')};
export const DCM_SHIFT = 1094 - 438.5;
export const V17A_PLATES = [...V17_PLATES, CRADLE.src, DCM_BASE.src, DCM_RED.src, DCM_BLUE.src, NEO.src, BALANCE.src, 'assets/physics/phys-y11-retort-stand-v1.png', 'assets/physics/phys-y11-boss-crossbar-v1.png', DC_MOTOR.src];

export const svgText = (size: number, color: string, weight = 800): React.CSSProperties => ({fontFamily: FONT_DISPLAY, fontWeight: weight, fontSize: size, fill: color, paintOrder: 'stroke', stroke: CARD, strokeWidth: 7, strokeLinejoin: 'round'} as React.CSSProperties);

// ---------------------------------------------------------------- the current balance rig
/** The balance with the cradle standing on its pan: screen points of the pan, display and the cradle's gap. */
export const rigGeom = (bal: Place, cradleW: number) => {
	const b = balancePts(bal);
	const cx = b.at(700, 290)[0];
	const s = cradleW / (CRADLE.box[2] - CRADLE.box[0]);
	const cp: Place = {x: cx - (CRADLE_ANCHOR.base[0] - CRADLE.box[0]) * s, y: b.panY - (CRADLE_ANCHOR.base[1] - CRADLE.box[1]) * s, w: cradleW};
	const g = placeOf(CRADLE, cp);
	const gapL = g.at(...CRADLE_ANCHOR.gapL), gapR = g.at(...CRADLE_ANCHOR.gapR);
	return {b, cx, cp, s, gapL, gapR, wy: gapL[1], top: cp.y, feet: [cp.x, b.panY] as Pt, cradleH: g.h, display: b.display};
};
/** A coded readout over the balance's blank display: a pale window with navy figures. */
export const BalReadout: React.FC<{box: readonly [readonly [number, number], readonly [number, number]]; text: string; size?: number; color?: string; opacity?: number}> = ({box, text, size = 52, color = NAVY.ink, opacity = 1}) => {
	if (opacity <= 0.001) return null;
	const [[x1, y1], [x2, y2]] = box;
	const pad = 6, h = y2 - y1 + 2 * pad, w = x2 - x1 + 2 * pad;
	const fs = Math.min(size, h * 0.86, (w * 0.92) / (Math.max(5, text.length) * 0.58));
	return (
		<g opacity={opacity}>
			<rect x={x1 - pad} y={y1 - pad} width={w} height={h} rx={8} fill="#e9f0e4" stroke={NAVY.stroke} strokeWidth={3} />
			<text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + fs * 0.36} textAnchor="middle" style={{fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: fs, fill: color, fontVariantNumeric: 'tabular-nums'} as React.CSSProperties}>{text}</text>
		</g>
	);
};
/** The stiff copper wire (coded: the copper rod plate cannot be both long and thin at a uniform scale). */
export const CopperWire: React.FC<{x1: number; x2: number; y: number; w?: number; heat?: number; opacity?: number; sag?: number; twist?: number; color?: string}> = ({x1, x2, y, w = 11, heat = 0, opacity = 1, sag = 0, twist = 0, color}) => {
	if (opacity <= 0.001) return null;
	const mid = (x1 + x2) / 2;
	const d = sag || twist ? `M${x1},${y} Q${mid},${y + 2 * sag} ${x2},${y + twist}` : `M${x1},${y} L${x2},${y}`;
	return (
		<g opacity={opacity}>
			<path d={d} fill="none" stroke={color ?? '#7a4317'} strokeWidth={w + 4} strokeLinecap="round" />
			<path d={d} fill="none" stroke={color ?? '#c9783a'} strokeWidth={w} strokeLinecap="round" />
			<path d={d} fill="none" stroke={color ? CARD : '#f1c59a'} strokeWidth={w * 0.25} strokeLinecap="round" transform={`translate(0 ${-w * 0.2})`} opacity={color ? 0.5 : 1} />
			{heat > 0.001 ? <path d={d} fill="none" stroke={DRIFT} strokeWidth={w + 2} strokeLinecap="round" opacity={0.6 * heat} /> : null}
		</g>
	);
};
/** The balance, the cradle on its pan and the wire through the gap (the wire runs from x1 to x2). */
export const Rig: React.FC<{bal: Place; cradleW: number; x1: number; x2: number; reading: string; heat?: number; readSize?: number; wireO?: number; cradleO?: number; readO?: number}> = ({bal, cradleW, x1, x2, reading, heat = 0, readSize = 52, wireO = 1, cradleO = 1, readO = 1}) => {
	const r = rigGeom(bal, cradleW);
	return (
		<g>
			<Plate spec={BALANCE} p={bal} />
			<BalReadout box={r.display} text={reading} size={readSize} opacity={readO} />
			<g opacity={cradleO}><Plate spec={CRADLE} p={r.cp} /></g>
			<CopperWire x1={x1} x2={x2} y={r.wy} heat={heat} opacity={wireO} />
		</g>
	);
};

// ---------------------------------------------------------------- the bench (scenes 1, 2, 3, 5)
export const BAL: Place = {x: 380, y: 718, w: 640};
export const CR_W = 420;
export const RIG = rigGeom(BAL, CR_W);
export const WIRE = {x1: 350, x2: 1020, y: RIG.wy};
export const STAND = {x: 300, base: 900, h: 600};
export const RH: Place = {x: 1100, y: 560, w: 300}, DM: Place = {x: 1700, y: 560, w: 150}, LV: Place = {x: 1100, y: 790, w: 250}, SW: Place = {x: 1430, y: 790, w: 220};
export const rheoPts = (p: Place) => { const g = placeOf(RHEOSTAT, p); return {...g, tL: g.at(...MANCHOR.rheostat.tL), tR: g.at(...MANCHOR.rheostat.tR), r0: g.at(...MANCHOR.rheostat.rail0), r1: g.at(...MANCHOR.rheostat.rail1)}; };
export const BG = (() => {
	const l = lvsPts(LV), s = switchPts(SW), d = dmmPts(DM), r = rheoPts(RH), y = WIRE.y;
	const red: Pt[] = [l.pos, [l.pos[0], 935], [WIRE.x1 + 15, 935], [WIRE.x1 + 15, y]];
	const wire: Pt[] = [[WIRE.x1 + 15, y], [WIRE.x2, y]];
	const r1: Pt[] = [[WIRE.x2, y], [1060, y], [1060, r.tL[1]], r.tL];
	const r2: Pt[] = [r.tR, [1670, r.tR[1]], [1670, d.amp[1]], d.amp];
	const r3: Pt[] = [d.com, [d.com[0], 905], [s.right[0] + 22, 905], [s.right[0] + 22, s.right[1]], s.right];
	const r4: Pt[] = [s.left, [1460, s.left[1]], [1460, 905], [l.neg[0], 905], l.neg];
	return {l, s, d, r, red, wire, r1, r2, r3, r4};
})();
/** The rheostat plate with a navy slider pointer on its rail (`slide` 0 to 1) and an optional warm tint on its coil. */
export const Rheostat: React.FC<{p: Place; slide?: number; heat?: number; opacity?: number}> = ({p, slide = 0.5, heat = 0, opacity = 1}) => {
	if (opacity <= 0.001) return null;
	const r = rheoPts(p);
	const sp: Pt = [r.r0[0] + (r.r1[0] - r.r0[0]) * slide, r.r0[1] + (r.r1[1] - r.r0[1]) * slide];
	return (
		<g opacity={opacity}>
			<Plate spec={RHEOSTAT} p={p} />
			{heat > 0.001 ? <ellipse cx={p.x + p.w * 0.5} cy={p.y + r.h * 0.52} rx={p.w * 0.42} ry={r.h * 0.2} fill={DRIFT} opacity={0.35 * heat} /> : null}
			<path d={`M${sp[0]},${sp[1] - 12} l-16,-26 l32,0 Z`} fill={NAVY.stroke} stroke={CARD} strokeWidth={2} />
		</g>
	);
};
/** The whole current balance bench. `I` spaces the dots; `open` lifts the switch blade; `hl` highlights parts. */
export const BalanceBench: React.FC<{reading: string; amps: string; I: number; open?: number; slide?: number; phase?: number; heat?: number; rheoHeat?: number; dim?: number; readSize?: number}> = ({reading, amps, I, open = 0, slide = 0.5, phase = 0, heat = 0, rheoHeat = 0, dim = 1, readSize = 52}) => {
	const g = BG;
	const gap = gapFor(Math.max(0.3, I * 1.4));
	const on = I > 0.01;
	return (
		<g>
			<line x1={60} y1={STAND.base} x2={1060} y2={STAND.base} stroke={INK} strokeWidth={4} />
			<g opacity={dim}>
				<Lead pts={g.red} width={5} color="#c0392b" />
				<Lead pts={g.r1} width={5} color={INK} /><Lead pts={g.r2} width={5} color={INK} /><Lead pts={g.r3} width={5} color={INK} /><Lead pts={g.r4} width={5} color={INK} />
				{on ? <>{[g.red, g.wire, g.r1, g.r2, g.r3, g.r4].map((pts, i) => <FlowDots key={i} pts={pts} phase={phase} gap={gap} r={7} color={ORANGE.stroke} />)}</> : null}
				<Plate spec={LVS} p={LV} />
				<KnifeSwitch p={SW} open={open} />
				<Rheostat p={RH} slide={slide} heat={rheoHeat} />
				<Plate spec={DMM} p={DM} /><Display box={g.d.display} text={amps} />
			</g>
			<Stand rodX={STAND.x} baseY={STAND.base} height={STAND.h} />
			<Rig bal={BAL} cradleW={CR_W} x1={WIRE.x1} x2={WIRE.x2} reading={reading} heat={heat} readSize={readSize} />
			<Boss x={STAND.x} y={WIRE.y} w={90} />
		</g>
	);
};

// ---------------------------------------------------------------- the end-on section (scenes 2, 4, 12)
/**
 * Looking back along the wire from its right end: the front arm's N face (left) and the back arm's S face (right) as
 * grey blocks, slate B arrows from N to S, the wire as an orange dot (towards you) or cross (away), and the amber
 * forces: on the wire (up for a dot) and on the magnet (the opposite way, drawn on the pole blocks' base).
 */
export const EndOnSection: React.FC<{cx: number; cy: number; s?: number; dir: 'out' | 'in'; fWire?: number; fMag?: number; field?: number; labels?: boolean; opacity?: number; size?: number}> = ({cx, cy, s = 1, dir, fWire = 0, fMag = 0, field = 1, labels = true, opacity = 1, size = 30}) => {
	if (opacity <= 0.001) return null;
	const bw = 70 * s, bh = 220 * s, gx = 150 * s;
	const up = dir === 'out' ? -1 : 1;
	const fl = 120 * s;
	return (
		<g opacity={opacity}>
			<rect x={cx - gx - bw} y={cy - bh / 2} width={bw} height={bh} rx={6} fill="#bfbab2" stroke={INK} strokeWidth={3.5} />
			<rect x={cx + gx} y={cy - bh / 2} width={bw} height={bh} rx={6} fill="#bfbab2" stroke={INK} strokeWidth={3.5} />
			<rect x={cx - gx - bw} y={cy + bh / 2} width={2 * gx + 2 * bw} height={28 * s} rx={5} fill="#d4cfc6" stroke={INK} strokeWidth={3} />
			<text x={cx - gx - bw / 2} y={cy + 14 * s} textAnchor="middle" style={svgText(46 * s, INK)}>N</text>
			<text x={cx + gx + bw / 2} y={cy + 14 * s} textAnchor="middle" style={svgText(46 * s, INK)}>S</text>
			<g opacity={field}>{[-70, 70].map(dy => <Arrow2 key={dy} from={[cx - gx + 6, cy + dy * s]} to={[cx + gx - 8, cy + dy * s]} color={FLUX} width={4} head={16} />)}</g>
			<EndOnWire cx={cx} cy={cy} r={30 * s} dir={dir} color={ORANGE.stroke} />
			{fWire > 0.001 ? <Arrow2 from={[cx, cy + up * 36 * s]} to={[cx, cy + up * (36 * s + fl * fWire)]} color={AMBER.stroke} width={9} head={26} /> : null}
			{fMag > 0.001 ? <Arrow2 from={[cx, cy + bh / 2 + 14 * s - up * 4]} to={[cx, cy + bh / 2 + 14 * s - up * (4 + fl * fMag)]} color={AMBER.stroke} width={9} head={26} /> : null}
			{labels ? <>
				<text x={cx - gx + 8} y={cy - 92 * s} style={svgText(size, FLUX)}>B</text>
			</> : null}
		</g>
	);
};
/** The coded hand-rule axes (no hand): thumb I right, fingers B into the screen, palm F up. */
export const HandAxes: React.FC<{x: number; y: number; L?: number; opacity?: number; size?: number}> = ({x, y, L = 120, opacity = 1, size = 28}) => {
	if (opacity <= 0.001) return null;
	return (
		<g opacity={opacity}>
			<Arrow2 from={[x, y]} to={[x + L, y]} color={ORANGE.stroke} width={7} head={22} />
			<Arrow2 from={[x, y]} to={[x, y - L]} color={AMBER.stroke} width={7} head={22} />
			<circle cx={x} cy={y} r={20} fill={CARD} stroke={FLUX} strokeWidth={4} />
			<path d={`M${x - 13},${y - 13} L${x + 13},${y + 13} M${x + 13},${y - 13} L${x - 13},${y + 13}`} stroke={FLUX} strokeWidth={4} />
			<text x={x + L + 10} y={y + 10} style={svgText(size, ORANGE.ink)}>thumb: I</text>
			<text x={x - 10} y={y - L - 16} style={svgText(size, AMBER.ink)}>palm: F</text>
			<text x={x - 30} y={y + 54} style={svgText(size, FLUX)}>fingers: B (into screen)</text>
		</g>
	);
};

// ---------------------------------------------------------------- the DC motor model plate with its magnet layers
/** The painted model (magnet-free base plus the two cut magnet layers, one canvas). `swap` 0 to 1 trades the magnets' places on short arcs. */
export const MotorPlate: React.FC<{p: Place; swap?: number; opacity?: number}> = ({p, swap = 0, opacity = 1}) => {
	if (opacity <= 0.001) return null;
	const s = p.w / (DC_MOTOR.box[2] - DC_MOTOR.box[0]);
	const dx = DCM_SHIFT * s * swap, lift = Math.sin(Math.PI * swap);
	return (
		<g opacity={opacity}>
			<Plate spec={DCM_BASE} p={p} />
			<g transform={`translate(${-dx} ${44 * lift})`}><Plate spec={DCM_BLUE} p={p} /></g>
			<g transform={`translate(${dx} ${-70 * lift})`}><Plate spec={DCM_RED} p={p} /></g>
		</g>
	);
};
/** Screen point of a native pixel of the motor model plate placed at p. */
export const dcAt = (p: Place, nx: number, ny: number): Pt => { const s = p.w / (DC_MOTOR.box[2] - DC_MOTOR.box[0]); return [p.x + (nx - DC_MOTOR.box[0]) * s, p.y + (ny - DC_MOTOR.box[1]) * s]; };

// ---------------------------------------------------------------- the three-quarter schematic with a reversible field
/**
 * The kit model with its own field arrows and pole letters, so the field can reverse. `nLeft` puts N on the left (the
 * field runs left to right); the pole fills follow the painted magnets (N red, S blue); `letterO` fades the letters and
 * field arrows while the magnets trade places.
 */
export const Schem: React.FC<{c: MCam; alpha: number; ring?: 'split' | 'slip' | 'none'; ringO?: number; nLeft?: boolean; letterO?: number; opacity?: number}> = ({c, alpha, ring = 'split', ringO = 1, nLeft = true, letterO = 1, opacity = 1}) => {
	if (opacity <= 0.001) return null;
	const {poleX, poleW, poleH, poleD} = MODEL;
	const red = '#f2d3cd', blue = '#d2dbee';
	const fill: [string, string] = nLeft ? [red, blue] : [blue, red];
	const lc = (x0: number, x1: number) => m3(c, [(x0 + x1) / 2, 0, -poleD]);
	const L = lc(-poleX - poleW, -poleX), R = lc(poleX, poleX + poleW);
	const field = [-0.9, -0.3, 0.3, 0.9].flatMap(y => [-0.9, 0.9].map(z => [y, z] as const));
	// The kit writes "N" and "S" on the front faces; redraw both faces (same rectangles, same ink) to carry our own letters.
	const face = (x0: number, x1: number, f: string) => { const a = m3(c, [x0, poleH, -poleD]), b = m3(c, [x1, -poleH, -poleD]); return <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} fill={f} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />; };
	return (
		<g opacity={opacity}>
			<MotorModel c={c} alpha={alpha} ring={ring} ringO={ringO} fieldColor={FLUX} coilColor={ORANGE.stroke} fieldO={0} poleFill={fill} />
			{face(-poleX - poleW, -poleX, fill[0])}
			{face(poleX, poleX + poleW, fill[1])}
			<g opacity={letterO}>{field.map(([y, z], i) => { const a = m3(c, [-poleX + 0.05, y, z]), b = m3(c, [poleX - 0.08, y, z]); return <Arrow2 key={i} from={nLeft ? a : b} to={nLeft ? b : a} color={FLUX} width={3} head={14} />; })}</g>
			<text x={L[0]} y={L[1] + c.k * 0.22} textAnchor="middle" opacity={letterO} style={svgText(c.k * 0.62, INK)}>{nLeft ? 'N' : 'S'}</text>
			<text x={R[0]} y={R[1] + c.k * 0.22} textAnchor="middle" opacity={letterO} style={svgText(c.k * 0.62, INK)}>{nLeft ? 'S' : 'N'}</text>
		</g>
	);
};

// ---------------------------------------------------------------- spare magnets (scene 5)
export const SpareMagnet: React.FC<{cx: number; cy: number; w: number; opacity?: number}> = ({cx, cy, w, opacity = 1}) => {
	const h = (w * (NEO.box[3] - NEO.box[1])) / (NEO.box[2] - NEO.box[0]);
	return <Plate spec={NEO} p={{x: cx - w / 2, y: cy - h / 2, w}} opacity={opacity} />;
};

// ---------------------------------------------------------------- small graph helpers (scenes 7, 8, 17)
export type GBox = {x: number; y: number; w: number; h: number; xmax: number; ymax: number};
export const gMap = (b: GBox) => ({X: (u: number) => b.x + (u / b.xmax) * b.w, Y: (v: number) => b.y + b.h - (v / b.ymax) * b.h});
/** F against I axes with ticks. */
export const FIAxes: React.FC<{b: GBox; xt?: readonly number[]; yt?: readonly number[]; size?: number; labels?: boolean}> = ({b, xt = [1, 2, 3, 4, 5], yt = [0.004, 0.008, 0.012], size = 30, labels = true}) => {
	const m = gMap(b);
	return (
		<g>
			<line x1={b.x} y1={b.y + b.h} x2={b.x + b.w + 20} y2={b.y + b.h} stroke={INK} strokeWidth={4} />
			<line x1={b.x} y1={b.y + b.h} x2={b.x} y2={b.y - 20} stroke={INK} strokeWidth={4} />
			{xt.map(t => <g key={t}><line x1={m.X(t)} y1={b.y + b.h - 8} x2={m.X(t)} y2={b.y + b.h + 8} stroke={INK} strokeWidth={3} />{labels ? <text x={m.X(t)} y={b.y + b.h + size + 10} textAnchor="middle" style={svgText(size, INK, 700)}>{t}</text> : null}</g>)}
			{yt.map(t => <g key={t}><line x1={b.x - 8} y1={m.Y(t)} x2={b.x + 8} y2={m.Y(t)} stroke={INK} strokeWidth={3} />{labels ? <text x={b.x - 14} y={m.Y(t) + 10} textAnchor="end" style={svgText(size - 2, INK, 700)}>{t.toFixed(3)}</text> : null}</g>)}
			{labels ? <>
				<text x={b.x + b.w + 30} y={b.y + b.h + 10} style={svgText(size, ORANGE.ink)}>I (A)</text>
				<text x={b.x - 10} y={b.y - 34} style={svgText(size, AMBER.ink)}>F (N)</text>
			</> : null}
		</g>
	);
};
/** A dashed hobby-motor flywheel spin rate (degrees per frame) for an engine speed (rad/s). */
export const degPerFrame = (w: number) => (14 * w) / 220;
export {BALANCE, DMM, Display, LVS, Plate, dmmPts, placeOf};

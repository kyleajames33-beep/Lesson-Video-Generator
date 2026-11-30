// Drawing parts for Y11 Chem M2 V18 (Charles's law, Gay-Lussac's law and kelvin). Reuses the M2 V17 parts (and through
// them V16's to V02's text, chips, framed answers, pen marks, plates, the syringe whose plunger follows a particle-box
// run, the conditions strip, the logger, the pressure sensor, tube and cable, the coded graph pieces), read-only. New:
// - BathRig: M2 V17's final-frame rig (beaker of water on a hotplate, upright capped syringe held by a coded clamp,
//   thermometer) drawn in V17's own coordinates and placed by a uniform scale. The beaker plate's painted watch-glass
//   cover is clipped away (brief 242: the syringe must not pass through it) and the beaker's front rim is redrawn over
//   the barrel; a coded water tint covers the barrel below the water line; optional coded stirring rod;
// - ThermoCol: a coded liquid column drawn over the painted thermometer's bore (the plate is painted "hot"), so the
//   column height follows the temperature label (review 5, V18-4);
// - PistonBox: a particle-box run drawn in a box whose right wall is the run's piston (scenes 3 and 5);
// - TAxes, GLine: a temperature graph (°C ticks, optional kelvin row) and a line drawn between two frames;
// - Flask: the empty conical flask with the rubber stopper (brief 242 fit, front neck redrawn over the stopper) and an
//   optional particle run clipped to the glass; FlaskRig: the flask in the water bath, tube to the pressure sensor,
//   cable to the logger;
// - MemoryCard18: "Ratios need a true zero: always kelvin."
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FLASK, HOTB, STOPPER, THERMO} from './common';
import {
	Cable, INK, Logger, Mol, NAVY_T, PAPER, PB, Plate, Rich, Sensor, Sx, Syringe, logSocket, prog, sensorGeo, syrBox, syrGeo,
} from '../chem-y11-m2-v17/parts';
import type {BoxRun, LogG, MolK, Seg, SyrG} from '../chem-y11-m2-v17/parts';

export * from '../chem-y11-m2-v17/parts';

/** Temperature roles: °C orange, kelvin deep orange; absolute zero navy (NAVY_T). */
export const C_T = '#c4582f', K_T = '#8f3510', AZ_T = NAVY_T;
export const WATER = '#9cc6e6';

// ---------- the bath rig (M2 V17 coordinates) ----------
/** V17's rig: beaker plate (cx 430, bottom 920, h 600), nozzle at (430, 700), syringe scale 0.269. */
export const RIG_NZ: [number, number] = [430, 700];
const SK = 0.269;
export const GR: SyrG = syrGeo(RIG_NZ[0] - (1833 - 562) * SK, RIG_NZ[1] - (505 - 366) * SK, 297 * SK);
/** Run box of the rig syringe (volume 1 = 50.0 mL). */
export const RIG_BOX = syrBox(GR);
const HB = {cx: 430, bottom: 920, h: 600};
const hbY = (v: number) => HB.bottom - HB.h + (v - 200) * (HB.h / 1600);
/** Screen y (V17 coords) of the painted water line; the beaker mouth after the cover is clipped. */
export const RIG_WATER = 489;
const MOUTH = hbY(398);
/** Seal y (V17 coords) for a run volume (1 = 50.0 mL). */
export const rigSealY = (vol: number) => RIG_NZ[1] - (1833 - 1600) * SK - vol * RIG_BOX.w;
export type RigT = {x: number; y: number; s: number};
/** A point of the rig in V17 coordinates, placed on screen. */
export const rp = (t: RigT, x: number, y: number): [number, number] => [t.x + (x - 430) * t.s, t.y + (y - 920) * t.s];
// ---------- the thermometer column ----------
/** Native bore of THERMO (216 x 1988): glass x 87 to 131, the bulb starts at y 1628. Column top for a temperature:
 *  native y 1400 - 12.5 T (20 °C at y 1150, 60 °C at y 650, 80 °C at y 400, the painted top of the column). */
const thTop = (c: number) => Math.max(260, Math.min(1600, 1400 - 12.5 * c));
/** Covers the painted column and draws a coded one whose top follows tC (°C); placed like Plate (x, y, h). */
export const ThermoCol: React.FC<{x: number; y: number; h: number; tC: number}> = ({x, y, h, tC}) => {
	const k = h / THERMO.box[3];
	const top = thTop(tC);
	return (
		<g transform={`translate(${x - THERMO.box[0] * k},${y - THERMO.box[1] * k}) scale(${k})`}>
			<rect x={87} y={380} width={44} height={1250} fill="#dcdfdc" />
			<rect x={90} y={380} width={6} height={1250} fill="#fbfbf8" />
			<rect x={97} y={top} width={30} height={1632 - top} rx={8} fill="#c8120b" />
			<rect x={99} y={top + 6} width={5} height={1626 - top} fill="#f0563e" />
		</g>
	);
};
/** First number in a label such as "60 °C" (20 when there is none). */
const labelC = (s?: string) => { const m = s?.match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : 20; };
export const BathRig: React.FC<{t: RigT; run?: BoxRun; wall?: number; id: string; therm?: string; thermC?: string; tC?: number; glow?: number; lift?: number; stir?: number; o?: number; u?: number; children?: React.ReactNode}> = ({t, run, wall, id, therm, thermC = '#c4582f', tC, glow = 0, lift = 0, stir, o = 1, u = 4, children}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const nz: [number, number] = [RIG_NZ[0], RIG_NZ[1] - lift];
	const sx = 320 + 40 * Math.sin((f / 30) * Math.PI * 1.4);
	return (
		<g opacity={o} transform={`translate(${t.x - 430 * t.s},${t.y - 920 * t.s}) scale(${t.s})`}>
			<rect x={712} y={230} width={16} height={690} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
			<rect x={440} y={392 - lift} width={286} height={18} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
			<defs>
				<clipPath id={id + 'b'}><rect x={0} y={MOUTH} width={1000} height={700} /></clipPath>
				<clipPath id={id + 'r'}><rect x={0} y={MOUTH} width={1000} height={hbY(470) - MOUTH} /></clipPath>
			</defs>
			<g clipPath={`url(#${id}b)`}><PB p={HOTB} cx={HB.cx} bottom={HB.bottom} h={HB.h} /></g>
			<path d={`M262,${MOUTH + 8} Q430,${MOUTH - 18} 594,${MOUTH + 8}`} fill="none" stroke="#b9a98a" strokeWidth={3} />
			{glow > 0.01 ? <ellipse cx={430} cy={742} rx={190} ry={26} fill="none" stroke="#e0662f" strokeWidth={6} opacity={glow} /> : null}
			{stir !== undefined && stir > 0.01 ? <g opacity={stir}><rect x={sx - 6} y={MOUTH - 70} width={12} height={720 - MOUTH + 60} rx={6} fill="#c9d6e0" stroke="#4f5b66" strokeWidth={4} /></g> : null}
			<g transform={`rotate(90,${nz[0]},${nz[1]})`}>
				<Syringe g={lift ? syrGeo(GR.x, GR.y - lift, GR.h) : GR} run={run} wall={wall} k="O2" u={u} id={id + 's'} />
			</g>
			<rect x={nz[0] - 26} y={RIG_WATER} width={52} height={Math.max(0, nz[1] - RIG_WATER + 10)} rx={6} fill={WATER} opacity={0.35} />
			<g clipPath={`url(#${id}r)`} opacity={0.85}><PB p={HOTB} cx={HB.cx} bottom={HB.bottom} h={HB.h} /></g>
			<Plate p={THERMO} x={560} y={330} h={400} />
			<ThermoCol x={560} y={330} h={400} tC={tC ?? labelC(therm)} />
			{therm ? <Sx x={474} y={300} text={therm} size={40 / Math.max(0.7, t.s)} color={thermC} weight={800} at={-1000} /> : null}
			{children}
		</g>
	);
};

// ---------- a particle box with a piston (right wall) ----------
export const PistonBox: React.FC<{run: BoxRun; x: number; y: number; id: string; k?: MolK; u?: number; scale?: number; trails?: boolean; wallC?: string}> = ({run, x, y, id, k = 'O2', u = 7, scale = 1, trails = false, wallC = INK}) => {
	const f = useCurrentFrame();
	const sf = Math.min(run.frames - 1, Math.max(0, f));
	const pf = Math.max(0, sf - 3);
	const W = run.wallX[sf] * scale, H = run.config.h * scale;
	const out: React.ReactNode[] = [];
	for (let i = 0; i < run.slots; i++) {
		const q = sf * run.slots + i;
		if (run.sp[q] < 0) continue;
		const px = x + run.x[q] * scale, py = y + run.y[q] * scale;
		if (trails) {
			const qp = pf * run.slots + i;
			const ox = x + run.x[qp] * scale, oy = y + run.y[qp] * scale;
			if (run.sp[qp] >= 0 && Math.hypot(px - ox, py - oy) < 60 * scale) out.push(<line key={'t' + i} x1={ox} y1={oy} x2={px} y2={py} stroke="#d8483b" strokeOpacity={0.35} strokeWidth={u * 0.9} strokeLinecap="round" />);
		}
		out.push(<Mol key={i} k={k} x={px} y={py} u={u} rot={(i * 53 + sf * 1.1) % 360} />);
	}
	return (
		<g>
			<defs><clipPath id={id}><rect x={x} y={y - 2} width={W} height={H + 4} /></clipPath></defs>
			<rect x={x} y={y} width={W} height={H} fill="#dfeaf6" />
			<g clipPath={`url(#${id})`}>{out}</g>
			<path d={`M${x + W + 8},${y} L${x},${y} L${x},${y + H} L${x + W + 8},${y + H}`} fill="none" stroke={INK} strokeWidth={5} />
			<rect x={x + W - 4} y={y - 14} width={18} height={H + 28} rx={5} fill={wallC} />
		</g>
	);
};

// ---------- temperature graphs ----------
export type TG = {x: number; y: number; w: number; h: number; xMin: number; xMax: number; yMax: number};
export const tx = (g: TG, v: number) => g.x + ((v - g.xMin) / (g.xMax - g.xMin)) * g.w;
export const ty = (g: TG, v: number) => g.y + g.h - (v / g.yMax) * g.h;
/** Axes with °C ticks under the axis; `kRow` adds kelvin labels (deep orange) under them; a thin 0 °C gridline. */
export const TAxes: React.FC<{g: TG; yLabel: string; yColor: string; xTicks: number[]; yTicks: number[]; kTicks?: number[]; kAt?: number; zeroLine?: boolean; xLabel?: boolean}> = ({g, yLabel, yColor, xTicks, yTicks, kTicks, kAt = -1000, zeroLine = true, xLabel = true}) => {
	const f = useCurrentFrame();
	const ko = prog(f, kAt, 14);
	return (
		<g>
			<rect x={g.x} y={g.y} width={g.w} height={g.h} fill={PAPER} />
			{zeroLine ? <line x1={tx(g, 0)} x2={tx(g, 0)} y1={g.y} y2={g.y + g.h} stroke="#b9ad98" strokeWidth={2} /> : null}
			<line x1={g.x} x2={g.x} y1={g.y - 10} y2={g.y + g.h} stroke={INK} strokeWidth={4} />
			<line x1={g.x} x2={g.x + g.w + 10} y1={g.y + g.h} y2={g.y + g.h} stroke={INK} strokeWidth={4} />
			{xTicks.map(t => <g key={'x' + t}><line x1={tx(g, t)} x2={tx(g, t)} y1={g.y + g.h} y2={g.y + g.h + 10} stroke={INK} strokeWidth={3} /><Sx x={tx(g, t)} y={g.y + g.h + 42} text={String(t).replace('-', '−')} size={30} color={C_T} anchor="middle" weight={800} at={-1000} /></g>)}
			{xLabel ? <Sx x={g.x + g.w + 48} y={g.y + g.h + 42} text="T (°C)" size={32} color={C_T} weight={800} at={-1000} /> : null}
			{kTicks && ko > 0.01 ? <g opacity={ko}>
				{kTicks.map(t => <Sx key={'k' + t} x={tx(g, t - 273.15)} y={g.y + g.h + 86} text={String(t)} size={30} color={K_T} anchor="middle" weight={800} at={-1000} />)}
				<Sx x={g.x + g.w + 48} y={g.y + g.h + 86} text="T (K)" size={32} color={K_T} weight={800} at={-1000} />
			</g> : null}
			{yTicks.map(t => <g key={'y' + t}><line x1={g.x - 10} x2={g.x} y1={ty(g, t)} y2={ty(g, t)} stroke={INK} strokeWidth={3} /><Sx x={g.x - 16} y={ty(g, t) + 10} text={String(t)} size={30} color={INK} anchor="end" weight={700} at={-1000} /></g>)}
			<Sx x={g.x} y={g.y - 24} text={yLabel} size={34} color={yColor} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};
/** A straight graph line from a to b (data coordinates) drawn over frames [at, at + d]. */
export const GLine: React.FC<{g: TG; a: [number, number]; b: [number, number]; at: number; d?: number; color?: string; dash?: string; width?: number; out?: number}> = ({g, a, b, at, d = 24, color = INK, dash, width = 5, out}) => {
	const f = useCurrentFrame();
	const p = prog(f, at, Math.max(1, d));
	const o = out === undefined ? 1 : 1 - prog(f, out, 12);
	if (p <= 0.01 || o <= 0.01) return null;
	const x0 = tx(g, a[0]), y0 = ty(g, a[1]);
	const x1 = x0 + (tx(g, b[0]) - x0) * p, y1 = y0 + (ty(g, b[1]) - y0) * p;
	return <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" opacity={o} />;
};
export const GPts: React.FC<{g: TG; pts: [number, number][]; ats: number[]; color: string; r?: number}> = ({g, pts, ats, color, r = 10}) => {
	const f = useCurrentFrame();
	return <g>{pts.map((p, i) => { const o = prog(f, ats[i], 8); return o > 0.01 ? <circle key={i} cx={tx(g, p[0])} cy={ty(g, p[1])} r={r} fill={color} stroke={INK} strokeWidth={2} opacity={o} /> : null; })}</g>;
};

// ---------- the stoppered flask ----------
/** Flask interior (native flask pixels): neck and body, for clipping the gas. */
const FL_IN: [number, number][] = [[885, 215], [1165, 215], [1170, 760], [1490, 1640], [1470, 1790], [1380, 1835], [670, 1835], [575, 1790], [555, 1640], [875, 760]];
export type FlG = {x: number; y: number; h: number; k: number; X: (u: number) => number; Y: (v: number) => number};
/** Flask placed by its alpha-box bottom centre. */
export const flGeo = (cx: number, bottom: number, h: number): FlG => {
	const k = h / FLASK.box[3];
	const x = cx - (FLASK.box[2] * k) / 2, y = bottom - h;
	return {x, y, h, k, X: u => x + (u - FLASK.box[0]) * k, Y: v => y + (v - FLASK.box[1]) * k};
};
/** Run box for the flask gas (screen px): the interior's bounding box. */
export const flBox = (g: FlG) => ({x: g.X(555), y: g.Y(215), w: (1490 - 555) * g.k, h: (1835 - 215) * g.k});
/** Top centre of the stopper (where the coded port tube leaves). */
export const flPort = (g: FlG): [number, number] => [g.X(1025), g.Y(36)];
export const Flask: React.FC<{g: FlG; id: string; run?: BoxRun; u?: number; stopper?: boolean; o?: number; trails?: boolean; flash?: number}> = ({g, id, run, u = 4, stopper = true, o = 1, trails = false, flash = 0}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const b = flBox(g);
	const poly = FL_IN.map(([a, c]) => `${g.X(a)},${g.Y(c)}`).join(' ');
	const out: React.ReactNode[] = [];
	if (run) {
		const sf = Math.min(run.frames - 1, Math.max(0, f)), pf = Math.max(0, sf - 3);
		const sc = b.w / run.config.w;
		for (let i = 0; i < run.slots; i++) {
			const q = sf * run.slots + i;
			if (run.sp[q] < 0) continue;
			const px = b.x + run.x[q] * sc, py = b.y + run.y[q] * sc;
			if (trails) {
				const qp = pf * run.slots + i;
				const ox = b.x + run.x[qp] * sc, oy = b.y + run.y[qp] * sc;
				if (Math.hypot(px - ox, py - oy) < 50 * g.k / 0.21) out.push(<line key={'t' + i} x1={ox} y1={oy} x2={px} y2={py} stroke="#d8483b" strokeOpacity={0.35} strokeWidth={u * 0.9} strokeLinecap="round" />);
			}
			out.push(<Mol key={i} k="O2" x={px} y={py} u={u} rot={(i * 53 + sf * 1.1) % 360} />);
		}
	}
	const sk = g.k * 0.5;
	return (
		<g opacity={o}>
			<defs>
				<clipPath id={id + 'g'}><polygon points={poly} /></clipPath>
				<clipPath id={id + 'n'}><rect x={g.x - 20} y={g.Y(235)} width={FLASK.box[2] * g.k + 40} height={g.h} /></clipPath>
			</defs>
			<Plate p={FLASK} x={g.x} y={g.y} h={g.h} />
			<g clipPath={`url(#${id}g)`}>{out}</g>
			{stopper ? <Plate p={STOPPER} x={g.X(0) + (STOPPER.box[0] * 0.5 + 524) * g.k} y={g.Y(0) + (STOPPER.box[1] * 0.5 - 280) * g.k} h={STOPPER.box[3] * sk} /> : null}
			{stopper ? <g clipPath={`url(#${id}n)`}><Plate p={FLASK} x={g.x} y={g.y} h={g.h} /></g> : null}
			{flash > 0.01 ? <polygon points={poly} fill="none" stroke={NAVY_T} strokeWidth={6} opacity={flash} /> : null}
		</g>
	);
};
/** A coded port tube through the stopper, rising and turning towards `to`. */
export const PortTube: React.FC<{a: [number, number]; to: [number, number]; o?: number}> = ({a, to, o = 1}) => {
	if (o <= 0.005) return null;
	const top = to[1];
	const d = `M${a[0]},${a[1] + 30} L${a[0]},${top + 24} Q${a[0]},${top} ${a[0] + 24},${top} L${to[0]},${top}`;
	return (
		<g opacity={o}>
			<path d={d} fill="none" stroke="#7d8a96" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
			<path d={d} fill="none" stroke="#e6eef5" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</g>
	);
};
/** Gay-Lussac rig: beaker (cover clipped) with the stoppered flask standing in the water, a thermometer, a clamp on the
 *  neck, the port tube to the pressure sensor and the sensor cable to the logger. */
export const FLR = {cx: 470, bottom: 930, h: 640};
export const FLR_G = flGeo(FLR.cx - 30, FLR.bottom - FLR.h + (1290 - 200) * (FLR.h / 1600), 361);
export const FlaskRig: React.FC<{id: string; run?: BoxRun; reading: string; therm: string; tC: number; log: LogG; port: [number, number]; flash?: number; trails?: boolean; glow?: number}> = ({id, run, reading, therm, tC, log, port, flash = 0, trails = false, glow = 0}) => {
	const k = FLR.h / 1600, top = FLR.bottom - FLR.h;
	const Y = (v: number) => top + (v - 200) * k, X = (u: number) => FLR.cx - (HOTB.box[2] * k) / 2 + (u - 298) * k;
	const g = FLR_G;
	const s = sensorGeo(port, 80);
	const water = Y(660);
	return (
		<g>
			<rect x={X(1701) + 18} y={230} width={16} height={FLR.bottom - 230} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
			<rect x={g.X(1180)} y={g.Y(420)} width={X(1701) + 26 - g.X(1180)} height={16} rx={6} fill="#8a8478" stroke={INK} strokeWidth={2} />
			<defs>
				<clipPath id={id + 'b'}><rect x={0} y={Y(398)} width={1920} height={800} /></clipPath>
				<clipPath id={id + 'r'}><rect x={0} y={Y(398)} width={1920} height={Y(470) - Y(398)} /></clipPath>
				<clipPath id={id + 'w'}><rect x={X(650)} y={water} width={X(1395) - X(650)} height={Y(1300) - water} /></clipPath>
			</defs>
			<g clipPath={`url(#${id}b)`}><PB p={HOTB} cx={FLR.cx} bottom={FLR.bottom} h={FLR.h} /></g>
			<path d={`M${X(545)},${Y(398) + 8} Q${FLR.cx},${Y(398) - 18} ${X(1430)},${Y(398) + 8}`} fill="none" stroke="#b9a98a" strokeWidth={3} />
			{glow > 0.01 ? <ellipse cx={FLR.cx} cy={Y(1330)} rx={210} ry={28} fill="none" stroke="#e0662f" strokeWidth={6} opacity={glow} /> : null}
			<Flask g={g} id={id + 'f'} run={run} trails={trails} flash={flash} u={6} />
			<g clipPath={`url(#${id}w)`}><rect x={0} y={water} width={1920} height={600} fill={WATER} opacity={0.3} /></g>
			<g clipPath={`url(#${id}r)`} opacity={0.85}><PB p={HOTB} cx={FLR.cx} bottom={FLR.bottom} h={FLR.h} /></g>
			<Plate p={THERMO} x={X(1250)} y={Y(520)} h={330} />
			<ThermoCol x={X(1250)} y={Y(520)} h={330} tC={tC} />
			<Sx x={X(1250) + (THERMO.box[2] * 330) / THERMO.box[3] / 2} y={Y(398) - 22} text={therm} size={44} color={C_T} anchor="middle" weight={800} at={-1000} />
			<PortTube a={flPort(g)} to={port} />
			<Sensor port={port} h={80} />
			<Cable a={s.cable} b={logSocket(log)} />
			<Logger g={log} text={reading} />
		</g>
	);
};

// ---------- the memory card ----------
export const AID18: Seg[] = [{t: 'Ratios need a ', c: INK}, {t: 'true zero', c: AZ_T}, {t: ': always ', c: INK}, {t: 'kelvin', c: K_T}, {t: '.', c: INK}];
export const MemoryCard18: React.FC<{x: number; y: number; w: number; h: number; size?: number; at?: number}> = ({x, y, w, h, size = 60, at = -1000}) => {
	const f = useCurrentFrame();
	const o = prog(f, at, 14);
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			<rect x={x} y={y} width={w} height={h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
			<Sx x={x + 26} y={y + 40} text="memory aid" size={30} color={INK} hand at={-1000} />
			<Rich x={x + w / 2} y={y + h / 2 + size * 0.45} segs={AID18} size={size} anchor="middle" hand weight={700} />
		</g>
	);
};

// Lesson parts for phys-y12-m5-v14: the banked cross-section (kit road-cone.tsx: the painted rear-view car on a
// coded road tilted about the tyre-contact midpoint, at last time's final-frame geometry), the force set on the
// car on one scale (N at right angles to the road, mg, the blue up part and teal inward part head to tail, and
// friction along the road), the three steady-trip panels with "would slip" arrows and inward-force bars, the
// friction-magnitude graph, the coded ramp with the painted box plate as the block, and the answer-free exam
// picture. Friction arrows are drawn F_DRAW times the N and mg scale (polish 30 Nov) so they read at 70 px or more.
// The top view of the handoff reuses next time's bend parts (phys-y12-m5-v15 parts.tsx), so v14's final frame
// and v15's opening frame are drawn by the same code.
// Colour key (v11 to v13): forces amber (N, mg, f), vertical parts blue, inward parts teal, acceleration violet,
// givens navy, "would slip" arrows red dashed (a subject colour here, not a mistake mark), mistakes slate.
import React from 'react';
import {staticFile, useCurrentFrame} from 'remotion';
import {FONT_HAND, prog} from '../../kit';
import {MARGIN, MarkSpan} from '../../math/studio';
import {CARD, CARD_SHADOW, INK, INK_SOFT, TONES, TYPE} from '../../shared/tokens';
import {DISPLAY, ROLE, VecArrow} from '../../physics/projectile/board';
import {IntoScreen, RearCar, RoadSection, rearCarGeom} from '../../physics/circular/road-cone';
import {Lbl} from '../phys-y12-m5-v02/parts';
import {Ring} from '../phys-y12-m5-v03/parts';
import {fx, sci} from '../phys-y12-m5-v15/parts';
import {BANK, MASS, MG, TRIPS, V_CROSS, rad, trip} from './common';

export {Lbl, Ring, fx, sci};
export const AMBER = ROLE.w, UP = ROLE.y, IN = ROLE.x, ACC = ROLE.a, NAVY = ROLE.given, SLATE = ROLE.slate;
export const SLIP = TONES.red;
export const ICE = '#bfe0f5';
/** The block on the ramp: the painted box plate (side view, alpha box 984 x 450 in a 1200 x 1000 canvas). The old
 * wooden-block plate is a 9:1 beam and read as a plank. */
export const BOX_SRC = 'assets/physics/phys-y11-box-v1.png';
/** Friction arrows are drawn at this multiple of the N and mg scale, so the small friction forces (1506 to 2500 N
 * beside 11 760 N weights) read on screen. Their ratios to each other stay true. */
export const F_DRAW = 2.6;

export const card: React.CSSProperties = {background: CARD, borderRadius: 18, boxShadow: CARD_SHADOW, padding: '12px 24px 16px'};
export const Title: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = INK_SOFT}) => <div style={{...DISPLAY(TYPE.label, color, 800), textTransform: 'uppercase', letterSpacing: 1.5}}>{children}</div>;
/** Pulse 0..1..0 over 24 frames from `at` (0 when `at` is undefined). */
export const pulse = (f: number, at?: number) => (at === undefined ? 0 : Math.sin(Math.PI * Math.max(0, Math.min(1, (f - at) / 24))));

/**
 * A hand underline under one phrase of the scene heading, drawn on at `at`. It lays out an invisible copy of the
 * heading in the SceneHeading font and position, so the mark sits exactly under `mark` (no text is redrawn).
 */
export const HeadingMark: React.FC<{text: string; mark: string; size: number; at: number; color?: string}> = ({text, mark, size, at, color = INK}) => {
	const i = text.indexOf(mark);
	if (i < 0) throw new Error('HeadingMark: phrase not in heading: ' + mark);
	const hide: React.CSSProperties = {visibility: 'hidden'};
	return (
		<div style={{position: 'absolute', left: MARGIN, top: 92, pointerEvents: 'none'}}>
			<span style={{display: 'inline-block', fontFamily: FONT_HAND, fontWeight: 700, fontSize: size, lineHeight: 1.05, whiteSpace: 'pre', paddingRight: '0.12em'}}>
				<span style={hide}>{text.slice(0, i)}</span>
				<MarkSpan kind="underline" at={at} color={color} width={5}><span style={hide}>{mark}</span></MarkSpan>
				<span style={hide}>{text.slice(i + mark.length)}</span>
			</span>
		</div>
	);
};

// ---------------------------------------------------------------- the banked cross-section
/** Last time's final-frame stage: road centre, half length, car width, bank angle. Force scale: mg = 254 px. */
export const RD = {cx: 640, cy: 800, half: 520, w: 440, tilt: BANK};
export const K_MAIN = 254 / MG;
export type Stage = {cx: number; cy: number; half: number; w: number};
/** Geometry of the car on a road tilted `tilt` degrees: centre of mass and unit vectors (screen). */
export const bankGeo = (s: Stage, tilt: number) => {
	const g = rearCarGeom(s.cx, s.cy, s.w, tilt);
	const a = rad(tilt);
	return {
		com: g.com,
		up: [Math.cos(a), -Math.sin(a)] as [number, number], // along the road, up the slope (to the right)
		down: [-Math.cos(a), Math.sin(a)] as [number, number], // down the slope (towards the centre, on the left)
		norm: [-Math.sin(a), -Math.cos(a)] as [number, number], // at right angles to the road, away from it
		a,
	};
};
/** The road, the car, the "into the screen" marker and the navy centre pointer. */
export const BankRoad: React.FC<{s?: Stage; tilt: number; pointer?: boolean; into?: boolean; ice?: number; carOpacity?: number; pointerY?: number}> = ({s = RD, tilt, pointer = true, into = true, ice = 0, carOpacity = 1, pointerY}) => {
	const a = rad(-tilt);
	const p = (d: number): [number, number] => [s.cx + d * Math.cos(a), s.cy + d * Math.sin(a)];
	const [lx, ly] = p(-s.half), [rx, ry] = p(-s.half + 2 * s.half * ice);
	const py = pointerY ?? s.cy - s.w * 0.91;
	return (
		<g>
			<RoadSection cx={s.cx} cy={s.cy} half={s.half} tilt={tilt} />
			{ice > 0.001 ? <line x1={lx} y1={ly - 4} x2={rx} y2={ry - 4} stroke={ICE} strokeWidth={10} strokeLinecap="round" opacity={0.9} /> : null}
			<RearCar cx={s.cx} cy={s.cy} w={s.w} tilt={tilt} opacity={carOpacity} />
			{into ? <IntoScreen x={s.cx + s.w * 0.68} y={s.cy - s.w * 0.73} /> : null}
			{pointer ? <g><line x1={s.cx - s.half + 150} x2={s.cx - s.half + 10} y1={py} y2={py} stroke={NAVY.stroke} strokeWidth={5} /><path d={`M${s.cx - s.half + 10},${py} l22,-14 l0,28 Z`} fill={NAVY.stroke} /></g> : null}
		</g>
	);
};
/** The force set on the car (one scale `k` px per newton). `N` and `f` in newtons; f is positive DOWN the slope. */
export const CarForces: React.FC<{s?: Stage; tilt: number; nTilt?: number; k?: number; N: number; f?: number; nAt?: number; wAt?: number; upAt?: number; inAt?: number; fAt?: number; fOut?: number; partsOut?: number; pN?: number; pW?: number; pUp?: number; pIn?: number; showN?: boolean; showW?: boolean; width?: number; head?: number}> = ({s = RD, tilt, nTilt, k = K_MAIN, N, f = 0, nAt = -30, wAt = -30, upAt, inAt, fAt, fOut, partsOut, pN, pW, pUp, pIn, showN = true, showW = true, width = 8, head = 26}) => {
	const fr = useCurrentFrame();
	const g = bankGeo(s, tilt);
	const [x, y] = g.com;
	const nt = rad(nTilt ?? tilt);
	const nx = -Math.sin(nt) * N * k, ny = -Math.cos(nt) * N * k;
	return (
		<g>
			{showN ? <VecArrow x={x} y={y} dx={nx} dy={ny} color={AMBER.stroke} width={width + 4 * pulse(fr, pN)} head={head} at={nAt} /> : null}
			{showW ? <VecArrow x={x} y={y} dx={0} dy={MG * k} color={AMBER.stroke} width={width + 4 * pulse(fr, pW)} head={head} at={wAt} /> : null}
			{upAt !== undefined ? <VecArrow x={x} y={y} dx={0} dy={ny} color={UP.stroke} width={width - 1 + 5 * pulse(fr, pUp)} head={head - 4} dash="14 8" at={upAt} out={partsOut} /> : null}
			{inAt !== undefined ? <VecArrow x={x} y={y + ny} dx={nx} dy={0} color={IN.stroke} width={width - 1 + 5 * pulse(fr, pIn)} head={head - 4} dash="14 8" at={inAt} out={partsOut} /> : null}
			{fAt !== undefined && Math.abs(f) > 1 ? <VecArrow x={x} y={y} dx={g.down[0] * f * k * F_DRAW} dy={g.down[1] * f * k * F_DRAW} color={AMBER.stroke} width={width} head={Math.min(head, Math.abs(f * k * F_DRAW) * 0.6)} at={fAt} out={fOut} /> : null}
		</g>
	);
};
/** The right-angle mark between the road and N at the tyre-contact midpoint. */
export const RoadRightAngle: React.FC<{s?: Stage; tilt: number; size?: number; width?: number; opacity?: number}> = ({s = RD, tilt, size = 26, width = 3, opacity = 1}) => {
	const g = bankGeo(s, tilt);
	const [ux, uy] = g.up, [px, py] = g.norm;
	return <path d={`M${s.cx + ux * size},${s.cy + uy * size} L${s.cx + ux * size + px * size},${s.cy + uy * size + py * size} L${s.cx + px * size},${s.cy + py * size}`} fill="none" stroke={INK} strokeWidth={width} opacity={opacity} />;
};
/** An angle arc at (px, py) from direction angle a0 to a1 (screen degrees, 0 = right, positive anticlockwise). */
export const Arc: React.FC<{px: number; py: number; r: number; a0: number; a1: number; color?: string; width?: number; opacity?: number}> = ({px, py, r, a0, a1, color = NAVY.stroke, width = 4, opacity = 1}) => {
	const p = (d: number): [number, number] => [px + r * Math.cos(rad(d)), py - r * Math.sin(rad(d))];
	const [sx, sy] = p(a0), [ex, ey] = p(a1);
	const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
	return <path d={`M${sx},${sy} A ${r} ${r} 0 ${large} ${a1 > a0 ? 0 : 1} ${ex},${ey}`} fill="none" stroke={color} strokeWidth={width} opacity={opacity} />;
};

// ---------------------------------------------------------------- the three steady-trip panels
export const PANEL = {w: 560, top: 186, h: 700, xs: [96, 680, 1264] as const};
const K_PANEL = 0.018; // px per newton (mg = 212 px)
const K_BAR = 0.058; // px per newton for the inward-force bars (4860 N = 282 px)
export const panelStage = (i: number): Stage => ({cx: PANEL.xs[i] + 330, cy: 610, half: 210, w: 190});
export const PANEL_TITLES = ['slower: 8', 'design: 12.9', 'faster: 18'] as const;
/**
 * One steady trip: the road at 12 degrees, the car, its own steady speed, and on cue: N and mg (`forcesAt`), the
 * red dashed "would slip" arrow (`slipAt`, fading at `slipOut`), friction along the road from the model
 * (`fAt`), and the inward-force bars (`barsAt`): a dashed outline for mv^2/r needed over a teal bar for the
 * bank's push without friction, which becomes N sin theta with f's teal inward part joined on (`joinAt`).
 */
export const TripPanel: React.FC<{i: 0 | 1 | 2; lit?: number; forcesAt?: number; slipAt?: number; slipOut?: number; fAt?: number; barsAt?: number; joinAt?: number; flipAt?: number; ringSlip?: number; ringJoin?: number; tagAt?: number; box?: boolean}> = ({i, lit = -30, forcesAt, slipAt, slipOut, fAt, barsAt, joinAt, flipAt, ringSlip, ringJoin, box = true}) => {
	const fr = useCurrentFrame();
	const st = TRIPS[i];
	const s = panelStage(i);
	const g = bankGeo(s, BANK);
	const [x, y] = g.com;
	const L = prog(fr, lit, 14);
	const px = PANEL.xs[i];
	// slip direction: down the slope when slower, up when faster
	const sd = i === 0 ? g.down : g.up;
	const slipLen = 120;
	const flip = flipAt === undefined ? 0 : prog(fr, flipAt, 16);
	const s0: [number, number] = [x + sd[0] * 30, y + sd[1] * 30 - 40];
	const bx0 = px + PANEL.w - 30, by = 812;
	const join = joinAt === undefined ? 0 : prog(fr, joinAt, 18);
	const nInNow = st.bankOnly + (st.nIn - st.bankOnly) * join;
	return (
		<g>
			{box ? <rect x={px} y={PANEL.top} width={PANEL.w} height={PANEL.h} rx={18} fill={CARD} stroke={L > 0.5 ? INK : 'rgba(60,45,20,0.16)'} strokeWidth={L > 0.5 ? 3 : 2.5} /> : null}
			<BankRoad s={s} tilt={BANK} into={false} pointerY={PANEL.top + 110} />
			{forcesAt !== undefined ? <CarForces s={s} tilt={BANK} k={K_PANEL} N={st.N} f={st.f} nAt={forcesAt} wAt={forcesAt} fAt={fAt} width={6} head={20} /> : null}
			{slipAt !== undefined && fr >= slipAt ? <g opacity={prog(fr, slipAt, 12) * (slipOut === undefined ? 1 : 1 - prog(fr, slipOut, 14)) * (1 - flip)}>
				<VecArrow x={s0[0]} y={s0[1]} dx={sd[0] * slipLen} dy={sd[1] * slipLen} color={SLIP.stroke} width={6} head={22} dash="12 8" at={slipAt} />
			</g> : null}
			{flipAt !== undefined && fr >= flipAt ? <g opacity={flip}>
				<VecArrow x={s0[0] + sd[0] * slipLen} y={s0[1] + sd[1] * slipLen} dx={-sd[0] * slipLen} dy={-sd[1] * slipLen} color={AMBER.stroke} width={7} head={22} at={flipAt} dur={16} />
			</g> : null}
			{ringSlip !== undefined ? <Ring cx={s0[0] + sd[0] * slipLen * 0.5} cy={s0[1] + sd[1] * slipLen * 0.5} rx={86} ry={36} at={ringSlip} color={SLIP.stroke} /> : null}
			{barsAt !== undefined && fr >= barsAt ? <g opacity={prog(fr, barsAt, 14)}>
				<line x1={bx0} x2={bx0} y1={by - 34} y2={by + 34} stroke={INK} strokeWidth={3} />
				<rect x={bx0 - nInNow * K_BAR} y={by - 16} width={nInNow * K_BAR} height={32} fill={IN.soft} stroke={IN.stroke} strokeWidth={3} />
				{joinAt !== undefined && join > 0 ? <rect x={bx0 - (nInNow + st.fIn * join) * K_BAR} y={by - 16} width={st.fIn * join * K_BAR} height={32} fill="none" stroke={IN.stroke} strokeWidth={3} strokeDasharray="10 6" /> : null}
				<rect x={bx0 - st.need * K_BAR} y={by - 24} width={st.need * K_BAR} height={48} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="8 7" />
				<path d={`M${px + 26},${by} l18,-10 l0,20 Z`} fill={NAVY.stroke} />
			</g> : null}
			{ringJoin !== undefined ? <Ring cx={bx0 - st.need * K_BAR * 0.5} cy={by} rx={st.need * K_BAR * 0.5 + 24} ry={40} at={ringJoin} color={IN.stroke} /> : null}
		</g>
	);
};
/** HTML labels for a trip panel (title with its own steady speed, legend for the bars, friction label). */
export const TripLabels: React.FC<{i: 0 | 1 | 2; forcesAt?: number; barsAt?: number; fAt?: number; fOut?: number; slipAt?: number; slipOut?: number; slipText?: string; steady?: number; f0At?: number}> = ({i, forcesAt, barsAt, fAt, fOut, slipAt, slipOut, slipText, steady, f0At}) => {
	const px = PANEL.xs[i];
	const s = panelStage(i);
	const g = bankGeo(s, BANK);
	const st = TRIPS[i];
	const [x, y] = g.com;
	const fEnd: [number, number] = [x + g.down[0] * st.f * K_PANEL * F_DRAW, y + g.down[1] * st.f * K_PANEL * F_DRAW];
	const nTip: [number, number] = [x - Math.sin(g.a) * st.N * K_PANEL, y - Math.cos(g.a) * st.N * K_PANEL];
	return (
		<>
			{forcesAt !== undefined ? <>
				<Lbl x={nTip[0] + 18} y={nTip[1] + 4} at={forcesAt} color={AMBER.ink} size={30}>N</Lbl>
				<Lbl x={x + 16} y={y + MG * K_PANEL - 12} at={forcesAt} color={AMBER.ink} size={30}>mg</Lbl>
			</> : null}
			<div style={{position: 'absolute', left: px + 22, top: PANEL.top + 12, ...DISPLAY(36, INK, 800)}}>{PANEL_TITLES[i]}<span style={{fontWeight: 600, fontSize: 30}}> m s<span style={{fontSize: '0.62em', position: 'relative', top: '-0.72em'}}>−1</span></span></div>
			<Lbl x={px + 22} y={PANEL.top + 100} color={NAVY.ink} size={26}>centre</Lbl>
			{steady !== undefined ? <Lbl x={px + PANEL.w - 22} y={PANEL.top + 30} at={steady} color={NAVY.ink} anchor="end" size={26}>steady speed</Lbl> : null}
			{barsAt !== undefined ? <>
				<Lbl x={px + 60} y={866} at={barsAt} color={IN.ink} size={26}>bank's push</Lbl>
				<Lbl x={px + PANEL.w - 30} y={866} at={barsAt} color={INK} anchor="end" size={26}>dashed: needed mv²/r</Lbl>
			</> : null}
			{fAt !== undefined ? <Lbl x={fEnd[0] + (i === 0 ? 18 : -18)} y={fEnd[1] + (i === 0 ? -14 : 30)} at={fAt} out={fOut} color={AMBER.ink} anchor={i === 0 ? 'start' : 'end'} size={34}>f</Lbl> : null}
			{f0At !== undefined ? <Lbl x={x + 20} y={y - 150} at={f0At} color={AMBER.ink} size={34}>f = 0</Lbl> : null}
			{slipAt !== undefined && slipText ? <Lbl x={px + PANEL.w / 2} y={PANEL.top + 66} at={slipAt} out={slipOut} color={SLIP.ink} anchor="middle" size={28}>{slipText}</Lbl> : null}
		</>
	);
};
/** Where a panel's slip and friction tags sit (screen). */
export const panelCom = (i: 0 | 1 | 2) => bankGeo(panelStage(i), BANK).com;

// ---------------------------------------------------------------- the friction graph
export const GR = {x0: 250, y0: 860, w: 1100, h: 400, vMin: 6, vMax: 20, fMax: 6000};
export const gx = (v: number) => GR.x0 + ((v - GR.vMin) / (GR.vMax - GR.vMin)) * GR.w;
export const gy = (F: number) => GR.y0 - (F / GR.fMax) * GR.h;
const curve = (fn: (v: number) => number, v0 = GR.vMin, v1 = GR.vMax, n = 140) => {
	const pts: string[] = [];
	for (let k = 0; k <= n; k++) {
		const v = v0 + ((v1 - v0) * k) / n;
		pts.push(`${k ? 'L' : 'M'}${gx(v).toFixed(1)},${gy(Math.min(GR.fMax * 1.02, fn(v))).toFixed(1)}`);
	}
	return pts.join(' ');
};
const bankAbs = (v: number) => Math.abs(trip(v).f);
const flatF = (v: number) => trip(v).flat;
/** The size of the friction needed against speed: banked (amber, touching zero at the design speed) and flat (navy dashed). */
export const FrictionGraph: React.FC<{at?: number; flatAt?: number; shadeAt?: number; glowAt?: number; glowV?: number}> = ({at = -30, flatAt, shadeAt, glowAt, glowV = TRIPS[1].v}) => {
	const fr = useCurrentFrame();
	const o = prog(fr, at, 16);
	if (o <= 0.001) return null;
	const draw = prog(fr, at + 6, 40);
	const flatDraw = flatAt === undefined ? 0 : prog(fr, flatAt, 30);
	const shade = shadeAt === undefined ? 0 : prog(fr, shadeAt, 16);
	const glow = glowAt === undefined ? 0 : prog(fr, glowAt, 16);
	// shaded region between the curves, right of the crossing (the bank needs less grip than a flat road)
	const vEnd = Math.min(GR.vMax, Math.sqrt((GR.fMax * 80) / MASS));
	const upper: string[] = [], lower: string[] = [];
	for (let k = 0; k <= 60; k++) {
		const v = V_CROSS + ((vEnd - V_CROSS) * k) / 60;
		upper.push(`${gx(v)},${gy(flatF(v))}`);
		lower.unshift(`${gx(v)},${gy(bankAbs(v))}`);
	}
	return (
		<g opacity={o}>
			{shade > 0 ? <path d={`M${upper.join(' L')} L${lower.join(' L')} Z`} fill={NAVY.soft} opacity={0.75 * shade} /> : null}
			{glow > 0 ? <rect x={gx(glowV - 1.6)} y={GR.y0 - GR.h} width={gx(glowV + 1.6) - gx(glowV - 1.6)} height={GR.h} rx={12} fill={AMBER.soft} opacity={0.8 * glow} /> : null}
			<line x1={GR.x0} y1={GR.y0} x2={GR.x0 + GR.w + 20} y2={GR.y0} stroke={INK} strokeWidth={4} />
			<line x1={GR.x0} y1={GR.y0} x2={GR.x0} y2={GR.y0 - GR.h - 20} stroke={INK} strokeWidth={4} />
			{[6, 8, 10, 12, 14, 16, 18, 20].map(v => <g key={v}><line x1={gx(v)} x2={gx(v)} y1={GR.y0} y2={GR.y0 + 10} stroke={INK} strokeWidth={3} /><text x={gx(v)} y={GR.y0 + 42} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 700, fontSize: 28}} fill={INK}>{v}</text></g>)}
			{[0, 2000, 4000, 6000].map(F => <g key={F}><line x1={GR.x0 - 10} x2={GR.x0} y1={gy(F)} y2={gy(F)} stroke={INK} strokeWidth={3} /><text x={GR.x0 - 16} y={gy(F) + 10} textAnchor="end" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 700, fontSize: 28}} fill={INK}>{F}</text></g>)}
			<line x1={gx(TRIPS[1].v)} x2={gx(TRIPS[1].v)} y1={GR.y0} y2={GR.y0 - GR.h} stroke={INK_SOFT} strokeWidth={2} strokeDasharray="6 7" />
			{flatDraw > 0.001 ? <path d={curve(flatF, GR.vMin, GR.vMin + (GR.vMax - GR.vMin) * flatDraw)} fill="none" stroke={NAVY.stroke} strokeWidth={5} strokeDasharray="14 10" /> : null}
			{draw > 0.001 ? <path d={curve(bankAbs, GR.vMin, GR.vMin + (GR.vMax - GR.vMin) * draw)} fill="none" stroke={AMBER.stroke} strokeWidth={7} /> : null}
		</g>
	);
};

// ---------------------------------------------------------------- the ramp (Year 11 recall)
/** A coded ramp (right-angled wedge) rising to the right at `deg`, with the box plate (the block) at rest on it. */
export const RAMP = {x0: 130, y0: 820, len: 640, deg: BANK, blockW: 210};
export const rampGeo = () => {
	const a = rad(RAMP.deg);
	const up: [number, number] = [Math.cos(a), -Math.sin(a)];
	const norm: [number, number] = [-Math.sin(a), -Math.cos(a)];
	const d = RAMP.len * 0.55; // block centre along the slope
	const s = RAMP.blockW / 984; // box plate alpha box 984 x 450 (x 108 to 1092, y 275 to 725)
	const hgt = 450 * s;
	const base: [number, number] = [RAMP.x0 + up[0] * d, RAMP.y0 + up[1] * d];
	const com: [number, number] = [base[0] + norm[0] * hgt / 2, base[1] + norm[1] * hgt / 2];
	return {a, up, norm, base, com, s, hgt};
};
export const Ramp: React.FC = () => {
	const r = rampGeo();
	const top: [number, number] = [RAMP.x0 + r.up[0] * RAMP.len, RAMP.y0 + r.up[1] * RAMP.len];
	return (
		<g>
			<path d={`M${RAMP.x0},${RAMP.y0} L${top[0]},${top[1]} L${top[0]},${RAMP.y0} Z`} fill="#e7dfcf" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
			<g transform={`rotate(${-RAMP.deg} ${r.base[0]} ${r.base[1]})`}>
				<image href={staticFile(BOX_SRC)} x={r.base[0] - 600 * r.s} y={r.base[1] - 725 * r.s} width={1200 * r.s} height={1000 * r.s} />
			</g>
			<Arc px={RAMP.x0} py={RAMP.y0} r={110} a0={0} a1={RAMP.deg} color={NAVY.stroke} />
		</g>
	);
};

// ---------------------------------------------------------------- the exam picture (answer-free)
/** A road cross-section at `deg`, the rear-view car on it, the bank-angle arc and the centre marked. No forces. */
export const ExamBank: React.FC<{deg: number; label: string}> = ({deg, label}) => {
	const s: Stage = {cx: 360, cy: 400, half: 300, w: 210};
	const a = rad(deg);
	const lx = s.cx - s.half * Math.cos(a), ly = s.cy + s.half * Math.sin(a);
	return (
		<svg width={678} height={560} style={{overflow: 'visible'}}>
			<RoadSection cx={s.cx} cy={s.cy} half={s.half} tilt={deg} />
			<RearCar cx={s.cx} cy={s.cy} w={s.w} tilt={deg} />
			<line x1={lx} y1={ly} x2={lx + 260} y2={ly} stroke={INK} strokeWidth={2.5} strokeDasharray="8 7" />
			<Arc px={lx} py={ly} r={170} a0={0} a1={deg} color={NAVY.stroke} />
			<text x={lx + 190} y={ly - 2} style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 800, fontSize: 36}} fill={NAVY.ink}>{label}</text>
			<line x1={lx + 110} x2={lx - 10} y1={130} y2={130} stroke={NAVY.stroke} strokeWidth={5} />
			<path d={`M${lx - 10},130 l22,-14 l0,28 Z`} fill={NAVY.stroke} />
			<text x={lx - 10} y={100} style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 700, fontSize: 30}} fill={NAVY.ink}>centre of the bend</text>
			<text x={s.cx} y={ly + 130} textAnchor="middle" style={{fontFamily: 'Inter Tight, sans-serif', fontWeight: 700, fontSize: 30}} fill={INK}>banked road (rear view)</text>
		</svg>
	);
};

/** Caption for scenes whose friction arrows use F_DRAW, so the enlargement is stated rather than hidden. */
export const FScaleNote: React.FC<{at: number}> = ({at}) => <Lbl x={96} y={1046} at={at} color={INK_SOFT} size={24}>friction arrows drawn 2.6 times larger than scale</Lbl>;

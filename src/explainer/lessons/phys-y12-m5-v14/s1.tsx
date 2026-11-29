// Scenes 1 to 5: the hook (opening on last time's final frame: the car on the road banked at 12 degrees, N at
// right angles to the road with its inward part and "?"), the tilted normal force (the road flattens and tilts
// back with N following, paired theta arcs, the two parts), which way to resolve (camera push to the axes stage),
// the design speed (the algebra, then a camera change to the live bank-angle control) and the worked example
// (calculation layout with the small cross-section).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Countdown, Enter, FONT_HAND, prog} from '../../kit';
import {FrameSvg, HandTag, MarkSpan, SceneHeading, kf} from '../../math/studio';
import {CARD, INK, TYPE} from '../../shared/tokens';
import {AnswerBox, BallSvg, Chip, CrossedChip, DISPLAY, MS, MS2, Readouts, Row, Sub, VecArrow} from '../../physics/projectile/board';
import {coneGeom} from '../../physics/circular/road-cone';
import {V13FinalFrame} from '../phys-y12-m5-v13/s3';
import {BANK, HEAD, HEAD_SIZE, MG, WE, cue, hold, mono, rad, vDesign} from './common';
import {ACC, AMBER, Arc, BankRoad, CarForces, IN, K_MAIN, Lbl, NAVY, RD, RoadRightAngle, Ring, SLATE, Title, UP, bankGeo, card, fx, pulse} from './parts';
import type {Stage} from './parts';

export const VD: React.FC = () => <>v<Sub>design</Sub></>;
const Strike: React.FC<{on: number; children: React.ReactNode}> = ({on, children}) => {
	const p = prog(useCurrentFrame(), on, 12);
	return <span style={{position: 'relative', color: p > 0 ? SLATE.ink : undefined}}>{children}{p > 0 ? <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: -4, top: 0, width: 'calc(100% + 8px)', height: '100%', overflow: 'visible'}}><path d="M0,70 L100,30" stroke={SLATE.ink} strokeWidth={5} vectorEffect="non-scaling-stroke" fill="none" style={{clipPath: `inset(-50% ${100 - p * 100}% -50% 0)`}} /></svg> : null}</span>;
};
export const Givens: React.FC<{x?: number; y?: number; w?: number; size?: number; at?: number; children: React.ReactNode}> = ({x = 96, y = 176, w = 1150, size = 30, at = -30, children}) => (
	<Enter at={at} style={{position: 'absolute', left: x, top: y, width: w}}>
		<div style={{display: 'inline-block', background: NAVY.soft, borderRadius: 12, border: `3px solid ${NAVY.stroke}`, padding: '4px 18px 6px', ...DISPLAY(size, NAVY.ink, 700), whiteSpace: 'normal'}}>{children}</div>
	</Enter>
);
export const Boxed: React.FC<{color?: string; size?: number; children: React.ReactNode}> = ({color = INK, size = TYPE.working, children}) => (
	<div style={{display: 'inline-block', background: CARD, border: `5px solid ${color}`, borderRadius: 16, padding: '2px 22px 8px', ...DISPLAY(size, color)}}>{children}</div>
);
export const Task: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
	<Enter at={-30} style={{position: 'absolute', left: x, top: y}}>
		<div style={{display: 'inline-block', background: '#f1ebdf', border: `3px solid ${INK}`, borderRadius: 14, padding: '4px 18px 6px', ...DISPLAY(36, INK, 800)}}>{children}</div>
	</Enter>
);

/** The centre of mass and N on last time's stage (N at the design speed on the force scale). */
const G0 = bankGeo(RD, BANK);
const N_PX = WE.Ndesign * K_MAIN;
const tipOf = (tilt: number, N = WE.Ndesign): [number, number] => {
	const g = bankGeo(RD, tilt);
	return [g.com[0] - Math.sin(rad(tilt)) * N * K_MAIN, g.com[1] - Math.cos(rad(tilt)) * N * K_MAIN];
};
/** The road's low (left) end, where the bank-angle arc sits. */
const lowEnd = (s: Stage, tilt: number): [number, number] => [s.cx - s.half * Math.cos(rad(tilt)), s.cy + s.half * Math.sin(rad(tilt))];

/**
 * Last time's final-frame force marks, drawn as that frame draws them: the dashed line from the tyre contact to
 * the centre of mass with the right-angle mark, N and mg, the dashed teal inward part at N's tip height with its
 * dashed drop line, and the labels. `inOut` fades the inward part and the "?" (scene 2 redraws them).
 */
const OpeningMarks: React.FC<{inOut?: number}> = ({inOut}) => {
	const f = useCurrentFrame();
	const [x, y] = G0.com;
	const a = rad(BANK);
	const nx = -Math.sin(a) * N_PX, ny = -Math.cos(a) * N_PX;
	const ux = Math.cos(a), uy = -Math.sin(a), px = -Math.sin(a), py = -Math.cos(a), sq = 26;
	const o = inOut === undefined ? 1 : 1 - prog(f, inOut, 12);
	return (
		<g>
			<line x1={RD.cx} y1={RD.cy} x2={x} y2={y} stroke={AMBER.stroke} strokeWidth={3} strokeDasharray="8 7" />
			<path d={`M${RD.cx + ux * sq},${RD.cy + uy * sq} L${RD.cx + ux * sq + px * sq},${RD.cy + uy * sq + py * sq} L${RD.cx + px * sq},${RD.cy + py * sq}`} fill="none" stroke={INK} strokeWidth={3} />
			<VecArrow x={x} y={y} dx={nx} dy={ny} color={AMBER.stroke} width={8} head={26} />
			<VecArrow x={x} y={y} dx={0} dy={254} color={AMBER.stroke} width={8} head={26} />
			{o > 0.001 ? <g opacity={o}>
				<VecArrow x={x} y={y + ny} dx={nx} dy={0} color={IN.stroke} width={7} head={20} dash="10 7" />
				<line x1={x} y1={y} x2={x} y2={y + ny} stroke={IN.stroke} strokeWidth={2.5} strokeDasharray="6 6" />
			</g> : null}
		</g>
	);
};
const OpeningLabels: React.FC<{qOut?: number; forces?: boolean}> = ({qOut, forces = true}) => {
	const f = useCurrentFrame();
	const [x, y] = G0.com;
	const a = rad(BANK);
	const nx = -Math.sin(a) * N_PX, ny = -Math.cos(a) * N_PX;
	const q = qOut === undefined ? 1 : 1 - prog(f, qOut, 12);
	return (
		<>
			<Lbl x={RD.cx - RD.half + 10} y={RD.cy - 446} color={NAVY.ink} size={30}>centre of the bend</Lbl>
			<Lbl x={RD.cx + 330} y={RD.cy - 320} color={IN.ink} size={30}>moving into the screen</Lbl>
			{forces ? <Lbl x={x + nx + 24} y={y + ny - 10} color={AMBER.ink} size={TYPE.current}>N</Lbl> : null}
			{forces ? <Lbl x={x + 24} y={y + 254 - 16} color={AMBER.ink} size={TYPE.current}>mg</Lbl> : null}
			{q > 0.001 ? <div style={{position: 'absolute', left: x + nx - 90, top: y + ny - 90, opacity: q, fontFamily: FONT_HAND, fontWeight: 700, fontSize: 80, color: IN.ink}}>?</div> : null}
		</>
	);
};

// ---------- 1. hook: round the bend on ice? ----------
export const S01: React.FC = () => {
	const id = 'hook';
	const f = useCurrentFrame();
	const twelve = cue(id, 'twelve degrees'), sloping = cue(id, 'sloping down towards'), ice = cue(id, 'covered in ice'), flat = cue(id, 'On a flat road'), could = cue(id, 'Could a car still'), slide = cue(id, 'without sliding off'), predict = cue(id, 'prediction');
	const h = hold(id);
	const old = 1 - prog(f, 8, 18);
	const [lx, ly] = lowEnd(RD, BANK);
	const [x, y] = G0.com;
	const [qx, qy] = [x - Math.sin(rad(BANK)) * N_PX - 60, y - Math.cos(rad(BANK)) * N_PX - 40];
	const iceP = prog(f, ice, 40);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BankRoad tilt={BANK} ice={iceP} />
				<OpeningMarks />
				{f >= twelve ? <g opacity={prog(f, twelve, 12)}>
					<line x1={lx} y1={ly} x2={lx + 300} y2={ly} stroke={INK} strokeWidth={2.5} strokeDasharray="8 7" />
					<Arc px={lx} py={ly} r={200} a0={0} a1={BANK} />
				</g> : null}
				<VecArrow x={RD.cx + 340} y={RD.cy - 140} dx={-300} dy={64} color={NAVY.stroke} width={5} head={20} dash="12 8" at={sloping} out={ice} />
				<Ring cx={qx + 20} cy={qy + 10} rx={70} ry={60} at={predict} color={AMBER.stroke} />
				<Countdown start={h.startFrame} end={h.endFrame} x={1560} y={800} ringFrom={predict} />
			</FrameSvg>
			<OpeningLabels />
			<Lbl x={lx + 210} y={ly - 22} at={twelve} color={NAVY.ink} size={36}>12°</Lbl>
			<HandTag x={lx + 320} y={ly - 10} text="12° bank" at={twelve + 14} size={TYPE.handSmall} color={NAVY.ink} />
			<HandTag x={RD.cx + 360} y={RD.cy - 170} text="down towards the centre" at={sloping + 10} out={ice} size={TYPE.handSmall} color={NAVY.ink} />
			<HandTag x={RD.cx + 120} y={RD.cy + 150} text="ice: no grip" at={ice + 30} size={TYPE.handSmall} color={UP.ink} />
			<HandTag x={96} y={RD.cy + 150} text="flat road + ice: slides off" at={flat} size={TYPE.handSmall} color={SLATE.ink} />
			<div style={{position: 'absolute', inset: 0, opacity: old, pointerEvents: 'none'}}><V13FinalFrame /></div>
			<Chip x={1290} y={200} at={ice + 20} size={36} border={UP.stroke} color={UP.ink}>ice: almost no friction</Chip>
			<Enter at={could} style={{position: 'absolute', left: 1290, top: 300, width: 534}}>
				<div style={{...DISPLAY(TYPE.current, INK, 800), whiteSpace: 'normal'}}>On ice, could a car still get round?</div>
			</Enter>
			<Chip x={1290} y={470} at={slide} size={36}>No, it would slide off</Chip>
			<Chip x={1290} y={550} at={slide + 6} size={36}>Yes, at one particular speed</Chip>
		</>
	);
};

// ---------- 2. the tilted normal force ----------
export const S02: React.FC = () => {
	const id = 'tilted-normal';
	const f = useCurrentFrame();
	const flat = cue(id, 'On a flat road'), right = cue(id, 'always at right angles'), tilt = cue(id, 'Tilt the road'), vertical = cue(id, 'from the vertical'), ncos = cue(id, 'N cosine theta'), nsin = cue(id, 'N sine theta'), centre = cue(id, 'centre of the bend'), cant = cue(id, "just can't give");
	const t = kf(f, mono([[flat, BANK], [flat + 30, 0], [tilt, 0], [tilt + 40, BANK]], 10));
	const g = bankGeo(RD, t);
	const [x, y] = g.com;
	const N = MG / Math.cos(rad(t)); // N at the design speed for this tilt (mg when flat)
	const nx = -Math.sin(rad(t)) * N * K_MAIN, ny = -Math.cos(rad(t)) * N * K_MAIN;
	const opening = f < flat + 2;
	const [lx, ly] = lowEnd(RD, BANK);
	const arcs = prog(f, vertical, 14);
	const ghost = prog(f, cant, 10) * (1 - prog(f, cant + 60, 20));
	const rightW = 3 + 4 * pulse(f, right);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BankRoad tilt={t} />
				{opening ? <OpeningMarks inOut={flat - 14} /> : <g>
					<line x1={RD.cx} y1={RD.cy} x2={x} y2={y} stroke={AMBER.stroke} strokeWidth={3} strokeDasharray="8 7" />
					<RoadRightAngle tilt={t} width={rightW} />
					<CarForces tilt={t} N={N} upAt={ncos} inAt={nsin} pUp={ncos} pIn={nsin} />
				</g>}
				{arcs > 0 ? <g opacity={arcs}>
					<line x1={x} y1={y} x2={x} y2={y - 330} stroke={INK} strokeWidth={2.5} strokeDasharray="8 7" />
					<Arc px={x} py={y} r={150} a0={90} a1={90 + t} />
					<line x1={lx} y1={ly} x2={lx + 300} y2={ly} stroke={INK} strokeWidth={2.5} strokeDasharray="8 7" />
					<Arc px={lx} py={ly} r={200} a0={0} a1={t} />
				</g> : null}
				{ghost > 0.001 ? <g opacity={ghost}>
					<line x1={RD.cx - RD.half} x2={RD.cx + RD.half} y1={RD.cy} y2={RD.cy} stroke={SLATE.stroke} strokeWidth={5} strokeDasharray="16 12" />
					<VecArrow x={G0.com[0] + 40} y={RD.cy - 156} dx={0} dy={-254} color={SLATE.stroke} width={6} head={22} dash="12 8" />
				</g> : null}
				<Ring cx={x + nx / 2} cy={y + ny} rx={Math.abs(nx) / 2 + 40} ry={34} at={centre + 14} color={IN.stroke} />
			</FrameSvg>
			<OpeningLabels qOut={flat - 14} forces={false} />
			<Lbl x={x + nx + 24} y={y + ny - 10} color={AMBER.ink} size={TYPE.current}>N</Lbl>
			<Lbl x={x + 24} y={y + 254 - 16} color={AMBER.ink} size={TYPE.current}>mg</Lbl>
			<Lbl x={x + 18} y={y - 200} at={vertical} color={NAVY.ink} size={36}>θ</Lbl>
			<Lbl x={lx + 210} y={ly - 22} at={vertical} color={NAVY.ink} size={36}>θ</Lbl>
			<HandTag x={lx + 260} y={ly - 120} text="same θ" at={vertical + 20} size={TYPE.handSmall} color={NAVY.ink} />
			<Lbl x={x + 24} y={y + ny / 2} at={ncos} color={UP.ink} size={TYPE.current}>N cos θ</Lbl>
			<Lbl x={x + nx / 2} y={y + ny - 40} at={nsin} color={IN.ink} anchor="middle" size={TYPE.current}>N sin θ</Lbl>
			<HandTag x={x + nx - 260} y={y + ny + 40} text="inward part" at={centre} size={TYPE.handSmall} color={IN.ink} />
			<Lbl x={RD.cx} y={RD.cy - 30} at={cant} out={cant + 70} color={SLATE.ink} anchor="middle" size={30}>flat: N straight up</Lbl>
			<Enter at={right - 10} style={{position: 'absolute', left: 1290, top: 200, width: 534}}>
				<div style={{...card, border: `3px solid ${INK}`}}>
					<Title>The normal force N</Title>
					<div style={{...DISPLAY(32, AMBER.ink, 800), whiteSpace: 'normal', marginTop: 4}}>always at right angles to the road</div>
					<div style={{...DISPLAY(32, NAVY.ink, 800), whiteSpace: 'normal', marginTop: 6, opacity: prog(f, vertical, 12)}}>road tilted by θ: N tilts θ from the vertical</div>
				</div>
			</Enter>
			<div style={{position: 'absolute', left: 1290, top: 480, display: 'flex', flexDirection: 'column', gap: 8}}>
				<Row at={ncos} size={40}><span style={{color: UP.ink}}>up part: N cos θ</span></Row>
				<Row at={ncos + 10} size={30}><span style={{color: UP.ink}}>holds the car up</span></Row>
				<Row at={nsin} size={40}><span style={{color: IN.ink}}>inward part: N sin θ</span></Row>
				<Row at={centre} size={30}><span style={{color: IN.ink}}>points to the centre of the bend</span></Row>
			</div>
			<Chip x={1290} y={790} at={ncos + 20} size={28} w={534} border={INK}>Cos is close: N cos θ is next to θ (up); N sin θ is opposite (inwards)</Chip>
		</>
	);
};

// ---------- 3. which way to resolve: camera push to the axes stage ----------
const CAM = {s: 1.15, dx: 40};
/** Screen position of a stage point under the camera (scale about the road centre, then shift right). */
const cam = (p: readonly [number, number], k: number): [number, number] => {
	const s = 1 + (CAM.s - 1) * k;
	return [RD.cx + CAM.dx * k + (p[0] - RD.cx) * s, RD.cy + (p[1] - RD.cy) * s];
};
const camT = (k: number) => {
	const s = 1 + (CAM.s - 1) * k;
	return `translate(${RD.cx + CAM.dx * k},${RD.cy}) scale(${s}) translate(${-RD.cx},${-RD.cy})`;
};
const PendMini: React.FC = () => {
	const {bob} = coneGeom([110, 30], 150, 30, 0.3, 0);
	return (
		<g>
			<line x1={60} x2={160} y1={30} y2={30} stroke={INK} strokeWidth={5} />
			<line x1={110} y1={30} x2={bob[0]} y2={bob[1]} stroke={INK} strokeWidth={3} />
			<VecArrow x={bob[0]} y={bob[1]} dx={-40} dy={-70} color={AMBER.stroke} width={6} head={18} />
			<VecArrow x={bob[0]} y={bob[1]} dx={0} dy={-70} color={UP.stroke} width={5} head={16} dash="8 6" />
			<VecArrow x={bob[0]} y={bob[1] - 70} dx={-40} dy={0} color={IN.stroke} width={5} head={16} dash="8 6" />
			<BallSvg cx={bob[0]} cy={bob[1]} d={30} />
		</g>
	);
};
export const S03: React.FC = () => {
	const id = 'resolve-horizontally';
	const f = useCurrentFrame();
	const choice = cue(id, 'important choice'), accel = cue(id, 'acceleration is horizontal'), split = cue(id, 'split the forces'), rather = cue(id, 'rather than along'), only = cue(id, 'only two forces'), mg = cue(id, 'equals m g'), mv = cue(id, 'equals m v squared'), pend = cue(id, 'conical pendulum'), push = cue(id, "road's push");
	const k = prog(f, 0, 30);
	const [x, y] = G0.com;
	const A0: [number, number] = [x - 40, y + 70];
	const A = 200;
	const a = rad(BANK);
	const along = A * Math.cos(a), across = A * Math.sin(a);
	const slope = prog(f, rather, 14) * (1 - prog(f, only, 14));
	const hv = prog(f, split, 14) * (1 - prog(f, only, 14));
	const g = bankGeo(RD, BANK);
	const [tx, ty] = tipOf(BANK);
	const sA = cam(A0, k), sTip = cam([tx, ty], k), sCom = cam([x, y], k);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<g transform={camT(k)}>
					<BankRoad tilt={BANK} />
					<RoadRightAngle tilt={BANK} />
					<CarForces tilt={BANK} N={WE.Ndesign} upAt={-30} inAt={-30} pN={only} pW={only + 8} />
					{hv > 0.001 ? <g opacity={hv}>
						<line x1={A0[0] - 170} x2={A0[0] + 170} y1={A0[1]} y2={A0[1]} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
						<line x1={A0[0]} x2={A0[0]} y1={A0[1] - 150} y2={A0[1] + 150} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
					</g> : null}
					{slope > 0.001 ? <g opacity={slope}>
						<line x1={A0[0] - g.up[0] * 190} y1={A0[1] - g.up[1] * 190} x2={A0[0] + g.up[0] * 190} y2={A0[1] + g.up[1] * 190} stroke={NAVY.stroke} strokeWidth={3} strokeDasharray="10 8" />
						<line x1={A0[0] - g.norm[0] * 150} y1={A0[1] - g.norm[1] * 150} x2={A0[0] + g.norm[0] * 150} y2={A0[1] + g.norm[1] * 150} stroke={NAVY.stroke} strokeWidth={3} strokeDasharray="10 8" />
						<VecArrow x={A0[0]} y={A0[1]} dx={g.down[0] * along} dy={g.down[1] * along} color={ACC.stroke} width={5} head={18} dash="10 6" at={rather + 10} />
						<VecArrow x={A0[0]} y={A0[1]} dx={g.norm[0] * across} dy={g.norm[1] * across} color={ACC.stroke} width={5} head={16} dash="10 6" at={rather + 16} />
					</g> : null}
					<VecArrow x={A0[0]} y={A0[1]} dx={-A} dy={0} color={ACC.stroke} width={8} head={24} at={accel} />
					<Ring cx={A0[0] - A / 2} cy={A0[1]} rx={A / 2 + 30} ry={32} at={pend - 40} color={ACC.stroke} />
				</g>
			</FrameSvg>
			{f >= accel ? <Lbl x={sA[0] - A * CAM.s - 22} y={sA[1] + 12} at={accel} color={ACC.ink} anchor="end" size={36}>a</Lbl> : null}
			<Lbl x={sTip[0] - 18} y={sTip[1] - 8} color={AMBER.ink} anchor="end" size={TYPE.current}>N</Lbl>
			<Lbl x={sCom[0] + 30} y={sCom[1] + 250} color={AMBER.ink} size={TYPE.current}>mg</Lbl>
			<HandTag x={sA[0] - 250} y={sA[1] + 210} text="simpler: a lies along one axis" at={split + 14} out={only} size={TYPE.handSmall} color={INK} />
			<HandTag x={sA[0] + 60} y={sA[1] + 120} text="also valid, but a splits into two parts" at={rather + 20} out={only} size={30} color={NAVY.ink} />
			<HandTag x={sTip[0] + 90} y={sTip[1] - 60} text="only 2 forces" at={only + 10} size={TYPE.handSmall} color={AMBER.ink} />
			<Chip x={1270} y={186} at={accel} size={32} w={554} border={ACC.stroke} color={ACC.ink}>a: horizontal, towards the centre</Chip>
			<Chip x={1270} y={262} at={split} size={32} w={554} border={INK}>split horizontally and vertically ✓</Chip>
			<CrossedChip x={1270} y={338} at={rather + 10} crossAt={rather + 30} size={30} caption="a is not zero here">along the slope: a = 0</CrossedChip>
			<div style={{position: 'absolute', left: 1270, top: 480, display: 'flex', flexDirection: 'column', gap: 4}}>
				<Row at={mg - 20} size={30}><span style={{color: UP.ink}}>vertical: no acceleration</span></Row>
				<Row at={mg} size={TYPE.working}><span style={{color: UP.ink}}>N cos θ = mg</span></Row>
				<Row at={mv - 40} size={30} style={{marginTop: 12}}><span style={{color: IN.ink}}>towards the centre: the whole net force</span></Row>
				<Row at={mv} size={TYPE.working}><span style={{color: IN.ink}}>N sin θ = mv²/r</span></Row>
			</div>
			<Enter at={pend} style={{position: 'absolute', left: 1270, top: 770, width: 554}}>
				<div style={{...card, border: `3px solid ${INK}`, height: 150, position: 'relative', padding: '10px 20px'}}>
					<Title>Same pattern as last time</Title>
					<svg width={240} height={150} style={{position: 'absolute', left: 10, top: 10, overflow: 'visible'}}><PendMini /></svg>
					<div style={{position: 'absolute', left: 250, top: 56, ...DISPLAY(30, INK, 700), whiteSpace: 'normal', width: 280}}>string's pull there, road's push here</div>
				</div>
			</Enter>
			<HandTag x={1580} y={750} text="push, not pull" at={push} size={TYPE.handSmall} color={AMBER.ink} />
			<Lbl x={1270} y={175} at={choice} out={accel} color={INK} size={TYPE.current}>An important choice</Lbl>
		</>
	);
};

// ---------- 4. the design speed: algebra, then the live bank-angle control ----------
export const S04: React.FC = () => {
	const id = 'design-speed';
	const f = useCurrentFrame();
	const divide = cue(id, 'Divide one equation'), cancel = cue(id, 'both cancel'), tanEq = cue(id, 'Tan theta equals'), pendulum = cue(id, 'as for the pendulum'), oneSpeed = cue(id, 'one speed where'), called = cue(id, 'called the design speed'), root = cue(id, 'square root of r g'), all = cue(id, 'needed at all'), mass = cue(id, 'The mass cancelled'), truck = cue(id, 'same design speed for a truck');
	const k = 1 - prog(f, called, 24); // camera: from the axes stage back to the full cross-section
	const th = kf(f, mono([[called + 10, BANK], [called + 40, 0], [called + 170, 20], [called + 215, BANK]], 10));
	const N = MG / Math.cos(rad(th));
	const [tx, ty] = (() => { const g = bankGeo(RD, th); return [g.com[0] - Math.sin(rad(th)) * N * K_MAIN, g.com[1] - Math.cos(rad(th)) * N * K_MAIN]; })();
	const sTip = cam([tx, ty], k);
	const g = bankGeo(RD, th);
	const sCom = cam(g.com, k);
	const vd = vDesign(th);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<g transform={camT(k)}>
					<BankRoad tilt={th} />
					<RoadRightAngle tilt={th} />
					<CarForces tilt={th} N={N} upAt={-30} inAt={-30} pIn={called + 120} />
				</g>
			</FrameSvg>
			<Lbl x={sTip[0] + 24} y={sTip[1] - 10} color={AMBER.ink} size={TYPE.current}>N</Lbl>
			<Lbl x={sCom[0] + 30} y={sCom[1] + 250 * (1 + 0.15 * k)} color={AMBER.ink} size={TYPE.current}>mg</Lbl>
			<Lbl x={(sCom[0] + sTip[0]) / 2} y={sTip[1] - 40} at={called + 30} color={IN.ink} anchor="middle" size={34}>N sin θ</Lbl>
			<div style={{position: 'absolute', left: 1270, top: 186, display: 'flex', flexDirection: 'column', gap: 6}}>
				<Row at={-30} out={called} size={36}><span style={{color: UP.ink}}>N cos θ = mg</span></Row>
				<Row at={-30} out={called} size={36}><span style={{color: IN.ink}}>N sin θ = mv²/r</span></Row>
				<Row at={divide} out={called} size={TYPE.current} style={{marginTop: 18}}><span><Strike on={cancel}>N</Strike> sin θ ÷ <Strike on={cancel + 4}>N</Strike> cos θ</span></Row>
				<Row at={divide + 24} out={called} size={TYPE.current}><span>&nbsp;&nbsp;= (<Strike on={cancel + 8}>m</Strike>v²/r) ÷ <Strike on={cancel + 12}>m</Strike>g</span></Row>
				<Row at={tanEq - 6} out={called} size={TYPE.working}><AnswerBox at={tanEq}><span>tan θ = v²/(rg)</span></AnswerBox></Row>
			</div>
			<HandTag x={1290} y={660} text="same as the pendulum" at={pendulum} out={called} size={TYPE.handSmall} color={INK} />
			<Enter at={oneSpeed} out={called} style={{position: 'absolute', left: 1270, top: 720, width: 554}}>
				<div style={{...DISPLAY(34, INK, 800), whiteSpace: 'normal'}}>one speed: the bank does the whole job</div>
			</Enter>
			<Readouts x={1180} y={186} w={644} size={52} at={called + 6} title="live: tilt the road (r = 80 m)" rows={[
				{label: 'bank angle θ', value: fx(th, 0), unit: '°', color: NAVY.ink},
				{label: <span><VD /> = √(rg tan θ)</span>, value: fx(vd, 1), unit: <MS />, color: IN.ink},
			]} />
			<Enter at={root} style={{position: 'absolute', left: 1180, top: 420}}>
				<div style={DISPLAY(56, INK)}><AnswerBox at={root + 6}><span><VD /> = √(rg tan θ)</span></AnswerBox></div>
			</Enter>
			<HandTag x={1190} y={540} text="design speed: no friction needed" at={root + 30} size={TYPE.handSmall} color={NAVY.ink} />
			<HandTag x={1190} y={620} text="steeper bank, faster design speed" at={called + 130} size={TYPE.handSmall} color={NAVY.ink} />
			<Chip x={1180} y={680} at={all} size={40} border={AMBER.stroke} color={AMBER.ink}>f = 0</Chip>
			<Enter at={mass} style={{position: 'absolute', left: 1180, top: 790}}>
				<div style={DISPLAY(40, INK, 800)}>(<Strike on={mass + 12}>m</Strike>v²/r) ÷ <Strike on={mass + 18}>m</Strike>g: no m left</div>
			</Enter>
			<HandTag x={1580} y={820} text="no m: any vehicle" at={truck + 10} size={TYPE.handSmall} color={INK} />
		</>
	);
};

// ---------- 5. worked example: the design speed ----------
const SM: Stage = {cx: 370, cy: 900, half: 305, w: 290};
export const S05: React.FC = () => {
	const id = 'worked-design-speed';
	const lets = cue(id, "Let's find it"), eighty = cue(id, 'eighty times nine'), about = cue(id, 'square root of about'), sec = cue(id, 'metres per second'), hour = cue(id, 'kilometres per hour'), yes = cue(id, 'So yes'), speed = cue(id, 'about that speed');
	const [lx, ly] = lowEnd(SM, BANK);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<BankRoad s={SM} tilt={BANK} into={false} pointerY={SM.cy - 300} />
				<line x1={lx} y1={ly} x2={lx + 230} y2={ly} stroke={INK} strokeWidth={2.5} strokeDasharray="8 7" />
				<Arc px={lx} py={ly} r={160} a0={0} a1={BANK} />
				<line x1={SM.cx - SM.half + 10} x2={SM.cx} y1={SM.cy - 330} y2={SM.cy - 330} stroke={NAVY.stroke} strokeWidth={3} strokeDasharray="10 8" />
			</FrameSvg>
			<Lbl x={SM.cx - SM.half + 10} y={SM.cy - 346} color={NAVY.ink} size={30}>centre</Lbl>
			<Lbl x={(SM.cx - SM.half + SM.cx) / 2 + 40} y={SM.cy - 372} color={NAVY.ink} anchor="middle" size={34}>r = 80 m</Lbl>
			<Lbl x={lx + 170} y={ly - 16} color={NAVY.ink} size={34}>12°</Lbl>
			<Task x={700} y={186}>Find the design speed of the curve.</Task>
			<Givens x={700} y={258} w={1124} at={lets}>r = 80 m | θ = 12° | g = 9.8<MS2 /></Givens>
			<Enter at={lets + 20} style={{position: 'absolute', left: 700, top: 330}}><Boxed size={40}><VD /> = √(rg tan θ)</Boxed></Enter>
			<div style={{position: 'absolute', left: 700, top: 430, display: 'flex', flexDirection: 'column', gap: 14}}>
				<Row at={eighty} ageAt={sec} size={TYPE.working} oldSize={40}>v = √(80 × 9.8 × tan 12°) = <MarkSpan kind="circle" at={about} color={NAVY.stroke}>√{fx(WE.rgt, 1)}</MarkSpan></Row>
				<Row at={sec - 20} ageAt={hour} size={TYPE.working} oldSize={40}>&nbsp;&nbsp;= {fx(WE.v, 3)}<MS /> ({fx(WE.v, 1)})</Row>
				<Row at={hour - 10} size={TYPE.working}>{fx(WE.v, 3)} × 3.6 = {fx(WE.kmh, 1)} km h<span style={{fontSize: '0.62em', position: 'relative', top: '-0.72em'}}>−1</span></Row>
				<Row at={yes} size={TYPE.working}><AnswerBox at={yes + 6}><span><VD /> = {fx(WE.v, 1)}<MS /> ({fx(WE.kmh, 1)} km h<span style={{fontSize: '0.62em', position: 'relative', top: '-0.72em'}}>−1</span>)</span></AnswerBox></Row>
			</div>
			<HandTag x={1400} y={405} text="degrees mode" at={eighty + 40} size={TYPE.handSmall} color={NAVY.ink} />
			<HandTag x={1420} y={545} text="keep 12.909" at={sec + 20} size={TYPE.handSmall} color={NAVY.ink} />
			<CrossedChip x={96} y={186} at={speed - 10} crossAt={speed + 4} size={32}>No, it would slide off</CrossedChip>
			<Enter at={speed} style={{position: 'absolute', left: 96, top: 280}}>
				<div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: CARD, border: `4.5px solid ${INK}`, borderRadius: 14, padding: '4px 18px 6px', ...DISPLAY(32, INK, 800)}}>Yes, at one particular speed ✓</div>
			</Enter>
		</>
	);
};

// Only V04 uses these scenes. V05 pins the original s2 module through its opening recap.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {prog} from '../../kit';
import {FrameSvg, HandTag, SceneHeading, kf} from '../../math/studio';

import {INK} from '../../shared/tokens';
import {AnswerBox, Chip, Row} from '../../physics/projectile/board';
import {Arrow} from '../../physics/light/em';
import {EnergyLadder, SpectrumStrip} from '../../physics/light/spectrum';
import {Disc, SUN} from '../../physics/light/plates';
import {LineProfile, gaussDip, lorentzDip, rotDip} from '../../physics/light/stars';
import {ParticleBoxView} from '../../sims/views';
import {collisionRateAt} from '../../sims/particle-box';
import {HA, HEAD, HEAD_SIZE, H_LINES, ROT_HW, ROT_V, ROT_WHOLE, SPIN_V, cap, cue, shiftNm} from './measured';
import {APPROACH, FeatureBoard, GREY, Lbl, NAVY, ORANGE, RECEDE, Slider, fx, denseGas, thinGas} from './parts';
import {FB} from './voiced-s1';

type Pt = [number, number];
/** A narrow line that broadens into a rotation dish of half-width hw (nm). */
const spinDip = (c: number, hw: number) => { const u = Math.min(1, hw / 0.08); const g = gaussDip(c, 0.025, 0.85), r = rotDip(c, Math.max(0.03, hw), 0.6); return (x: number) => Math.max(g(x) * (1 - u), r(x) * u); };

// ---------- 6. a spinning star ----------
const ST6: Pt = [290, 400], D6 = 300;
const BIG6 = {x: 620, y: 240, w: 540, h: 170};
export const S06: React.FC = () => {
	const id = 'rotation';
	const f = useCurrentFrame();
	const bsh = cue(id, 'blueshifted'), rsh = cue(id, 'redshifted'), mid = cue(id, 'The middle'), smear = cue(id, 'smeared out'), angle = cue(id, 'Seen from the same angle'), faster = cue(id, 'the faster the star spins'), example = cue(id, 'a hundred kilometres'), result = cue(id, 'nought point two two'), way = cue(id, 'each way'), tip = cue(id, 'tip the star'), narrow = cap(id, cue(id, 'leaves the lines narrow'));
	const R = D6 / 2;
	const pole = prog(f, tip, 40);
	const ry = R * (0.22 + 0.73 * pole);
	const tint = 1 - pole;
	const vEq = f < faster ? ROT_V : kf(f, [[faster, ROT_V], [faster + 12, SPIN_V[0]], [faster + 40, SPIN_V[0]], [faster + 52, SPIN_V[1]], [faster + 80, SPIN_V[1]], [faster + 92, SPIN_V[2]], [faster + 120, SPIN_V[2]], [faster + 132, SPIN_V[3]], [example - 16, SPIN_V[3]], [example, ROT_V]]);
	const hw = shiftNm(HA, vEq) * (1 - pole);
	const subs: [number, number, string][] = [[-ROT_HW, bsh, APPROACH], [0, mid, INK], [ROT_HW, rsh, RECEDE]];
	const slide = prog(f, smear, 30);
	const spin = f * 0.35;
	const arcPath = (a0: number, a1: number) => `M${ST6[0] + R * Math.cos(a0)},${ST6[1] + ry * Math.sin(a0)} A${R},${Math.max(1, ry)} 0 0,1 ${ST6[0] + R * Math.cos(a1)},${ST6[1] + ry * Math.sin(a1)}`;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<defs><clipPath id="v04-disc"><circle cx={ST6[0]} cy={ST6[1]} r={R * 0.96} /></clipPath></defs>
				<Disc spec={SUN} cx={ST6[0]} cy={ST6[1]} d={D6} spin={spin} />
				{tint > 0.001 ? <g clipPath="url(#v04-disc)" opacity={tint}>
					<rect x={ST6[0] - R} y={ST6[1] - R} width={R * 0.55} height={2 * R} fill={APPROACH} opacity={prog(f, bsh, 14) * 0.4} />
					<rect x={ST6[0] + R * 0.45} y={ST6[1] - R} width={R * 0.55} height={2 * R} fill={RECEDE} opacity={prog(f, rsh, 14) * 0.4} />
				</g> : null}
				<path d={arcPath(Math.PI, 2 * Math.PI)} fill="none" stroke={NAVY.stroke} strokeWidth={4} strokeDasharray="10 8" opacity={0.8} />
				<path d={arcPath(0, Math.PI)} fill="none" stroke={NAVY.stroke} strokeWidth={5} />
				<Arrow from={[ST6[0] - 30, ST6[1] + ry]} to={[ST6[0] + 30, ST6[1] + ry]} color={NAVY.stroke} width={6} head={20} />
				{f >= tip ? <circle cx={ST6[0]} cy={ST6[1]} r={30} fill="none" stroke={NAVY.stroke} strokeWidth={5} opacity={prog(f, tip + 30, 12)} /> : null}
				{subs.map(([off, at, c], i) => {
					if (f < at) return null;
					const bx0 = ST6[0] - 180 + i * 125, by0 = 643;
					const bx = bx0 + (BIG6.x + (BIG6.w - 110) / 2 - bx0) * slide, by = by0 + (BIG6.y + 40 - by0) * slide;
					return <g key={i} opacity={prog(f, at, 12) * (1 - prog(f, smear + 24, 10))}>
						<rect x={bx - 4} y={by - 8} width={118} height={86} rx={8} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2} />
						<LineProfile x={bx} y={by} w={110} h={60} x0={HA - 0.6} x1={HA + 0.6} dip={gaussDip(HA + off, 0.03, 0.85)} color={c} width={4} axis={false} />
					</g>;
				})}
				{f >= smear ? <g opacity={prog(f, smear + 20, 14)}>
					<rect x={BIG6.x - 10} y={BIG6.y - 20} width={BIG6.w + 20} height={BIG6.h + 60} rx={12} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2.5} />
					<LineProfile x={BIG6.x} y={BIG6.y} w={BIG6.w} h={BIG6.h} x0={HA - 0.6} x1={HA + 0.6} dip={spinDip(HA, hw)} />
					<line x1={BIG6.x + BIG6.w / 2} y1={BIG6.y - 10} x2={BIG6.x + BIG6.w / 2} y2={BIG6.y + BIG6.h + 14} stroke={GREY.stroke} strokeWidth={3} strokeDasharray="6 6" />
				</g> : null}
				<Slider x={640} y={510} w={480} v0={0} v1={150} v={vEq / 1000} ticks={[0, 50, 100, 150]} label="equator speed (km s⁻¹)" opacity={prog(f, faster, 12)} />
			</FrameSvg>
			<Lbl x={ST6[0] - R - 10} y={ST6[1] - R - 20} at={bsh} out={tip + 20} color={APPROACH} size={28}>towards us</Lbl>
			<Lbl x={ST6[0] + R + 10} y={ST6[1] - R - 20} at={rsh} out={tip + 20} color={RECEDE} size={28} anchor="end">away</Lbl>
			<Lbl x={ST6[0]} y={ST6[1] + R + 40} at={bsh} out={tip} color={GREY.ink} size={26} anchor="middle">tints: blue towards us, red away</Lbl>
			<Lbl x={ST6[0]} y={180} at={0} color={INK} size={28} anchor="middle">a spinning star</Lbl>
			<HandTag x={BIG6.x} y={BIG6.y - 46} text="rotational broadening" at={smear + 24} size={34} color={INK} />
			<Lbl x={BIG6.x + BIG6.w} y={BIG6.y + BIG6.h + 40} at={smear + 20} color={INK} size={26} anchor="end">656.3 nm line (profile)</Lbl>
			<HandTag x={ST6[0] + R - 10} y={ST6[1] + R - 10} text="side-on" at={angle} out={tip} size={34} color={NAVY.ink} />
			<Lbl x={640} y={600} at={faster} color={NAVY.ink} size={52}>{`v_eq = ${fx(vEq / 1000, 0)} km s⁻¹`}</Lbl>
			<Lbl x={640} y={672} at={faster} color={INK} size={44}>{`half-width = ${hw < 0.005 ? '0' : fx(hw, 2) + ' nm'}`}</Lbl>
			<div style={{opacity: 1 - prog(f, tip, 8)}}>
			<div style={{position: 'absolute', left: 96, top: 730, display: 'flex', flexDirection: 'column', gap: 12, width: 1110}}>
				<Row at={example} ageAt={tip} size={44} oldSize={34}><span style={{whiteSpace: 'nowrap'}}>{`Δλ = (v / c) λ = (1.00 × 10⁵) / (3.00 × 10⁸) × ${fx(HA, 1)}`}</span></Row>
				<Row at={result - 6} size={60}><AnswerBox at={result}><span style={{whiteSpace: 'nowrap', color: ORANGE.ink}}>{`= ${fx(ROT_HW, 2)} nm each side`}</span></AnswerBox><span style={{fontSize: 28, color: GREY.ink, fontWeight: 700}}>{'  illustrative'}</span></Row>
			</div>
			<Chip x={FB.x} y={520} at={way - 6} size={32} color={NAVY.ink}>{`Total spread: ${fx(ROT_WHOLE, 2)} nm`}</Chip>
			</div>
			<HandTag x={ST6[0] - 40} y={ST6[1] + R + 90} text="pole-on: no spin shift" at={tip + 36} size={32} color={NAVY.ink} anchor="middle" />
			<FeatureBoard x={FB.x} y={FB.y} scale={FB.s} e={{comp: -60, temp: -60, vel: -60, rot: narrow}} />
		</>
	);
};

// ---------- 7. dense or thin? ----------
const DB = {x: 96, y: 200}, TB = {x: 760, y: 200};
const PD = {x: 96, y: 470, w: 380, h: 70}, PT = {x: 760, y: 470, w: 380, h: 70};
const DW = {x: 300, y: 640, w: 880, h: 50}, GI = {x: 300, y: 790, w: 880, h: 50};
export const S07: React.FC = () => {
	const id = 'density';
	const f = useCurrentFrame();
	const coll = cue(id, 'atoms collide very often'), dis = cue(id, "disturbs the energy levels in an atom"), brd = cue(id, 'broadens'), dwarf = cue(id, 'A dwarf star'), giant = cue(id, 'A giant star'), sharp = cue(id, 'sharp'), ident = cap(id, cue(id, 'identical'));
	const wob = prog(f, dis, 12) * Math.sin(f * 0.9) * 10;
	const rD = collisionRateAt(denseGas(), f), rT = collisionRateAt(thinGas(), f);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<ParticleBoxView run={denseGas()} x={DB.x} y={DB.y} looks={{a: {tone: 'violet'}}} opacity={prog(f, 4, 12)} />
			<ParticleBoxView run={thinGas()} x={TB.x} y={TB.y} looks={{a: {tone: 'violet'}}} opacity={prog(f, 4, 12)} />
			<FrameSvg>
				{f >= dis ? <g opacity={prog(f, dis, 12)}>
					<rect x={540} y={200} width={170} height={220} rx={12} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2.5} />
					<EnergyLadder x={575} w={110} top={216 + wob} bot={397 - wob * 0.5} levels={[1, 2, 3]} color={NAVY.stroke} />
				</g> : null}
				{f >= brd ? <LineProfile x={PD.x} y={PD.y} w={PD.w} h={PD.h} x0={-1} x1={1} dip={lorentzDip(0, 0.18, 0.8)} opacity={prog(f, brd, 14)} /> : null}
				{f >= brd ? <path d={`M${PD.x + 110},${PD.y + PD.h + 34} v12 H${PD.x + 270} v-12`} stroke={INK} strokeWidth={4} fill="none" opacity={prog(f, brd + 16, 12)} /> : null}
				{f >= sharp ? <LineProfile x={PT.x} y={PT.y} w={PT.w} h={PT.h} x0={-1} x1={1} dip={lorentzDip(0, 0.025, 0.85)} opacity={prog(f, sharp, 14)} /> : null}
				{f >= dwarf ? <g opacity={prog(f, dwarf, 14)}><Disc spec={SUN} cx={170} cy={DW.y + 25} d={90} /><SpectrumStrip s={DW} kind="absorption" lines={H_LINES} broaden={14} lineW={8} /></g> : null}
				{f >= giant ? <g opacity={prog(f, giant, 14)}><circle cx={170} cy={GI.y + 25} r={100} fill="none" stroke="#e0a030" strokeWidth={4} /><SpectrumStrip s={GI} kind="absorption" lines={H_LINES} lineW={6} axis ticks={[400, 500, 600, 700]} /></g> : null}
			</FrameSvg>
			<Lbl x={DB.x} y={DB.y - 24} at={0} color={INK} size={30}>dense atmosphere (model)</Lbl>
			<Lbl x={TB.x} y={TB.y - 24} at={0} color={INK} size={30}>thin atmosphere (model)</Lbl>
			<Lbl x={DB.x} y={DB.y + 250} at={coll} out={brd} color={AMBER_INK} size={28}>{`collisions: ${Math.round(rD)} per second`}</Lbl>
			<Lbl x={TB.x} y={TB.y + 250} at={coll} out={sharp} color={AMBER_INK} size={28}>{`collisions: ${Math.round(rT)} per second`}</Lbl>
			<Lbl x={625} y={450} at={dis} color={NAVY.ink} size={26} anchor="middle">levels jostled</Lbl>
			<HandTag x={DB.x + 20} y={DB.y + 290} text="crowded: bumped levels" at={dis + 20} out={brd - 16} size={32} color={INK} />
			<HandTag x={PD.x + PD.w + 16} y={PD.y + 30} text="pressure broadening" at={brd + 10} out={giant} size={32} color={INK} />
			<HandTag x={TB.x + 20} y={TB.y + 290} text="roomy: sharp" at={sharp + 10} size={32} color={INK} />
			<Lbl x={DW.x + DW.w + 20} y={DW.y + 30} at={dwarf} color={INK} size={28}>dwarf: dense</Lbl>
			<Lbl x={DW.x + DW.w + 20} y={DW.y + 64} at={dwarf} color={INK} size={28}>atmosphere</Lbl>
			<Lbl x={GI.x + GI.w + 20} y={GI.y + 30} at={giant} color={INK} size={28}>giant: thin</Lbl>
			<Lbl x={GI.x + GI.w + 20} y={GI.y + 64} at={giant} color={INK} size={28}>atmosphere</Lbl>
			<Lbl x={170} y={GI.y + 150} at={giant} color={GREY.ink} size={26} anchor="middle">not to scale</Lbl>
			<Chip x={300} y={890} at={ident} size={28} color={NAVY.ink} border={NAVY.stroke}>same temperature, same lines, different widths</Chip>
			<FeatureBoard x={FB.x} y={FB.y} scale={FB.s} e={{comp: -60, temp: -60, vel: -60, rot: -60, dens: ident}} />
		</>
	);
};
const AMBER_INK = '#9c5a00';

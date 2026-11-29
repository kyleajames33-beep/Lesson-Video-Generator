// Scenes 6 to 11: how much friction the bank saves (flat and banked sections side by side at the design speed),
// slower and faster than the design speed (the three steady-trip panels: slip arrows, inward-force bars, friction
// from the model), separate steady trips (panels, then a clear change to the friction-magnitude graph with a
// stepping dot and readouts), the ramp mistake (coded ramp with the box plate as the block, beside the banked car)
// and the memory aid (slip arrows flip into friction arrows). Scene 6 underlines the lesson question in the
// heading as the answer chip lands (polish 30 Nov: v13 already shows this heading, so the design's heading
// change on "nothing" had no visible effect).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Enter, FONT_HAND, prog} from '../../kit';
import {FrameSvg, HandTag, MarkSpan, SceneHeading} from '../../math/studio';
import {INK, INK_SOFT, TYPE} from '../../shared/tokens';
import {AidCard, AnswerBox, Chip, CrossedChip, DISPLAY, MS, Readouts, Row, VecArrow} from '../../physics/projectile/board';
import {BANK, FLAT, HEAD, HEAD_SIZE, MASS, MG, TRIPS, V_CROSS, WE, cue, rad} from './common';
import {ACC, AMBER, BankRoad, CarForces, F_DRAW, FScaleNote, FrictionGraph, GR, HeadingMark, IN, Lbl, NAVY, PANEL, RAMP, Ramp, RoadRightAngle, Ring, SLATE, SLIP, Title, TripLabels, TripPanel, UP, bankGeo, card, fx, gx, gy, panelCom, pulse, rampGeo, sci} from './parts';
import type {Stage} from './parts';

// ---------- 6. how much friction it saves ----------
const FL: Stage = {cx: 470, cy: 840, half: 330, w: 270};
const BK: Stage = {cx: 1420, cy: 840, half: 330, w: 270};
const K6 = 0.016;
export const S06: React.FC = () => {
	const id = 'friction-saved';
	const f = useCurrentFrame();
	const compare = cue(id, 'compare a flat road'), take = cue(id, 'Take the same'), supply = cue(id, 'would have to supply'), newtons = cue(id, 'two thousand five hundred'), nothing = cue(id, 'supplies nothing'), cuts = cue(id, "That's how banking");
	const gF = bankGeo(FL, 0), gB = bankGeo(BK, BANK);
	const fLen = FLAT.f * K6 * F_DRAW;
	const nB = WE.Ndesign * K6;
	const tipB: [number, number] = [gB.com[0] - Math.sin(rad(BANK)) * nB, gB.com[1] - Math.cos(rad(BANK)) * nB];
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FScaleNote at={supply} />
			<HeadingMark text={HEAD} mark="reduce reliance on friction" size={HEAD_SIZE} at={cuts} color={AMBER.stroke} />
			<FrameSvg>
				<BankRoad s={FL} tilt={0} into={false} pointerY={FL.cy - 260} />
				<BankRoad s={BK} tilt={BANK} into={false} pointerY={BK.cy - 260} />
				<CarForces s={FL} tilt={0} k={K6} N={MG} f={FLAT.f} fAt={supply} width={7} head={22} />
				<CarForces s={BK} tilt={BANK} k={K6} N={WE.Ndesign} upAt={nothing} inAt={nothing + 8} pIn={nothing + 30} width={7} head={22} />
				<Ring cx={gF.com[0] - fLen / 2} cy={gF.com[1]} rx={fLen / 2 + 40} ry={30} at={newtons + 20} color={AMBER.stroke} />
			</FrameSvg>
			<Lbl x={FL.cx - FL.half + 10} y={FL.cy - 290} color={NAVY.ink} size={26}>centre</Lbl>
			<Lbl x={BK.cx - BK.half + 10} y={BK.cy - 290} color={NAVY.ink} size={26}>centre</Lbl>
			<Lbl x={gF.com[0] + 22} y={gF.com[1] - MG * K6 + 10} color={AMBER.ink} size={34}>N</Lbl>
			<Lbl x={gF.com[0] + 22} y={gF.com[1] + MG * K6 - 14} color={AMBER.ink} size={34}>mg</Lbl>
			<Lbl x={gF.com[0] - fLen - 50} y={gF.com[1] - 4} at={supply} color={AMBER.ink} anchor="end" size={36}>f</Lbl>
			<Lbl x={tipB[0] + 22} y={tipB[1] - 6} color={AMBER.ink} size={34}>N</Lbl>
			<Lbl x={gB.com[0] + 22} y={gB.com[1] + MG * K6 - 14} color={AMBER.ink} size={34}>mg</Lbl>
			<Lbl x={tipB[0] - 10} y={tipB[1] - 40} at={nothing + 8} color={IN.ink} anchor="end" size={32}>N sin θ</Lbl>
			<HandTag x={gF.com[0] - 330} y={gF.com[1] + 90} text="all from grip" at={cuts} size={TYPE.handSmall} color={AMBER.ink} />
			<HandTag x={tipB[0] - 330} y={tipB[1] + 30} text="all from the bank" at={cuts + 10} size={TYPE.handSmall} color={IN.ink} />
			<Enter at={compare - 10} style={{position: 'absolute', left: 96, top: 186, width: 820}}>
				<Title>flat road, r = 80 m</Title>
				<div style={{...DISPLAY(34, IN.ink, 800), opacity: prog(f, take, 12)}}>v = {fx(WE.v, 1)}<MS />, m = {MASS} kg</div>
			</Enter>
			<Enter at={take} style={{position: 'absolute', left: 1050, top: 186, width: 774}}>
				<Title>banked 12°, r = 80 m</Title>
				<div style={{...DISPLAY(34, IN.ink, 800)}}>v = {fx(WE.v, 1)}<MS /> (the design speed)</div>
			</Enter>
			<div style={{position: 'absolute', left: 96, top: 300, display: 'flex', flexDirection: 'column', gap: 8}}>
				<Row at={supply} size={TYPE.current}>f = mv²/r = 1200 × 12.909² ÷ 80</Row>
				<Row at={newtons - 10} size={TYPE.working}>&nbsp;&nbsp;= <AnswerBox at={newtons}><span>{sci(FLAT.f)} N</span></AnswerBox></Row>
			</div>
			<Enter at={nothing} style={{position: 'absolute', left: 1050, top: 300}}>
				<div style={{display: 'inline-block', background: '#f1ebdf', border: `3px solid ${AMBER.stroke}`, borderRadius: 14, padding: '6px 18px 8px', ...DISPLAY(38, AMBER.ink, 800)}}>
					<span style={{position: 'relative'}}>f = 0</span>
					<span style={{...DISPLAY(32, IN.ink, 700)}}>: N sin θ does the job</span>
				</div>
			</Enter>
			<FrameSvg><Ring cx={1112} cy={334} rx={80} ry={40} at={nothing + 24} color={AMBER.stroke} /></FrameSvg>
			<Chip x={520} y={470} at={cuts} size={36} w={760} border={INK}>Banking cuts the reliance on friction.</Chip>
		</>
	);
};

// ---------- 7. slower than the design speed ----------
export const S07: React.FC = () => {
	const id = 'slower';
	const real = cue(id, "real cars don't"), slower = cue(id, 'goes slower'), less = cue(id, 'less inward force'), without = cue(id, 'Without friction'), inside = cue(id, 'inside of the bend'), up = cue(id, 'acts up the slope');
	const [cx, cy] = panelCom(0);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FScaleNote at={up} />
			<FrameSvg>
				<TripPanel i={0} lit={slower} forcesAt={slower + 10} barsAt={less} slipAt={inside} slipOut={up + 30} fAt={up} ringSlip={inside + 14} />
				<TripPanel i={1} lit={9999} />
				<TripPanel i={2} lit={9999} />
			</FrameSvg>
			<TripLabels i={0} forcesAt={slower + 10} barsAt={less} fAt={up} slipAt={inside} slipOut={up + 30} slipText="would slip down (inwards)" />
			<TripLabels i={1} />
			<TripLabels i={2} />
			<Lbl x={PANEL.xs[1] + PANEL.w / 2} y={PANEL.top + 610} at={real} color={INK_SOFT} anchor="middle" size={30}>real cars: other speeds</Lbl>
			<HandTag x={PANEL.xs[0] + 20} y={720} text="bank gives too much" at={less + 20} size={30} color={IN.ink} />
			<HandTag x={cx + 40} y={cy - 70} text="f up" at={up + 10} size={TYPE.handSmall} color={AMBER.ink} />
			<Lbl x={PANEL.xs[0] + PANEL.w / 2} y={PANEL.top + 66} at={without} out={inside} color={INK} anchor="middle" size={28}>without friction?</Lbl>
		</>
	);
};

// ---------- 8. faster than the design speed ----------
export const S08: React.FC = () => {
	const id = 'faster';
	const now = cue(id, 'Now a car going faster'), more = cue(id, 'more inward force than'), slide = cue(id, 'slide up the slope'), down = cue(id, 'acts down the slope'), horiz = cue(id, 'horizontal part points inwards'), together = cue(id, 'together they get');
	const [cx, cy] = panelCom(2);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FScaleNote at={down} />
			<FrameSvg>
				<TripPanel i={0} forcesAt={-30} barsAt={-30} fAt={-30} />
				<TripPanel i={1} lit={9999} />
				<TripPanel i={2} lit={now} forcesAt={now + 10} barsAt={more} slipAt={slide} slipOut={down + 30} fAt={down} joinAt={horiz} ringJoin={together} ringSlip={slide + 14} />
			</FrameSvg>
			<TripLabels i={0} forcesAt={-30} barsAt={-30} fAt={-30} />
			<TripLabels i={1} />
			<TripLabels i={2} forcesAt={now + 10} barsAt={more} fAt={down} slipAt={slide} slipOut={down + 30} slipText="would slip up (outwards)" />
			<HandTag x={PANEL.xs[2] + 20} y={720} text="bank gives too little" at={more + 20} size={30} color={IN.ink} />
			<HandTag x={cx - 170} y={cy + 120} text="f down" at={down + 10} size={TYPE.handSmall} color={AMBER.ink} />
			<HandTag x={PANEL.xs[2] + 20} y={915} text="f's inward part joins on" at={horiz + 10} size={30} color={IN.ink} />
		</>
	);
};

// ---------- 9. separate steady trips, then the friction graph ----------
export const S09: React.FC = () => {
	const id = 'steady-trips';
	const f = useCurrentFrame();
	const these = cue(id, 'These are three'), each = cue(id, 'each at its own'), notOne = cue(id, 'not one car'), close = cue(id, 'close to the design'), small = cue(id, 'friction needed is small'), angle = cue(id, 'The angle is chosen'), grip = cue(id, 'little grip'), steep = cue(id, 'Too steep'), slow = cue(id, 'slow traffic would'), gentle = cue(id, 'Too gentle');
	const panelsO = 1 - prog(f, close, 18);
	const lift = 60 * prog(f, close, 18);
	const graph = close + 10;
	// the tracking dot jumps (never glides) between the three steady trips
	const stop = f < small ? 0 : f < angle ? 1 : 2;
	const st = TRIPS[stop];
	const dotOn = f >= graph + 40;
	const dir = stop === 0 ? 'up the slope' : stop === 1 ? 'none' : 'down the slope';
	const arrowO = prog(f, notOne, 12);
	const cross = prog(f, notOne + 20, 10);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FScaleNote at={0} />
			{panelsO > 0.001 ? <div style={{position: 'absolute', inset: 0, opacity: panelsO, transform: `translateY(${-lift}px)`}}>
				<FrameSvg>
					<TripPanel i={0} forcesAt={-30} barsAt={-30} fAt={-30} />
					<TripPanel i={1} lit={these} forcesAt={these + 6} barsAt={these + 6} />
					<TripPanel i={2} forcesAt={-30} barsAt={-30} fAt={-30} joinAt={-30} />
					{arrowO > 0 ? <g opacity={arrowO}>
						<VecArrow x={PANEL.xs[0] + 400} y={PANEL.top + 150} dx={PANEL.xs[2] - PANEL.xs[0]} dy={0} color={SLATE.stroke} width={6} head={24} dash="14 10" at={notOne} dur={24} />
						{cross > 0 ? <path d={`M${PANEL.xs[1] + 250},${PANEL.top + 120} l60,60 M${PANEL.xs[1] + 310},${PANEL.top + 120} l-60,60`} stroke={INK} strokeWidth={7} opacity={cross} /> : null}
					</g> : null}
				</FrameSvg>
				<TripLabels i={0} forcesAt={-30} barsAt={-30} fAt={-30} steady={each} />
				<TripLabels i={1} forcesAt={these + 6} barsAt={these + 6} steady={each} f0At={these + 6} />
				<TripLabels i={2} forcesAt={-30} barsAt={-30} fAt={-30} steady={each} />
				<HandTag x={PANEL.xs[1] + 40} y={PANEL.top + 210} text="three separate steady states" at={notOne + 30} size={30} color={SLATE.ink} />
			</div> : null}
			{f >= close ? <>
				<Chip x={96} y={186} at={graph} size={30} border={AMBER.stroke}>8<MS />: f up the slope</Chip>
				<Chip x={560} y={186} at={graph + 6} size={30} border={AMBER.stroke}>12.9<MS />: f = 0</Chip>
				<Chip x={950} y={186} at={graph + 12} size={30} border={AMBER.stroke}>18<MS />: f down the slope</Chip>
				<FrameSvg>
					<FrictionGraph at={graph} flatAt={small} shadeAt={angle - 20} glowAt={grip} />
					{dotOn ? <g key={stop}>
						<line x1={gx(st.v)} x2={gx(st.v)} y1={GR.y0} y2={gy(Math.abs(st.f))} stroke={AMBER.stroke} strokeWidth={3} strokeDasharray="6 6" />
						<circle cx={gx(st.v)} cy={gy(Math.abs(st.f))} r={16} fill={AMBER.stroke} stroke={INK} strokeWidth={3} />
						<circle cx={gx(st.v)} cy={gy(st.flat)} r={11} fill={NAVY.stroke} />
					</g> : null}
					<Ring cx={gx(7)} cy={gy(2600)} rx={110} ry={60} at={slow} color={SLIP.stroke} />
					<Ring cx={gx(17.5)} cy={gy(1900)} rx={110} ry={60} at={gentle + 10} color={AMBER.stroke} />
				</FrameSvg>
				<Lbl x={gx(6.4)} y={gy(1500)} at={graph + 30} color={AMBER.ink} size={30}>up the slope</Lbl>
				<Lbl x={gx(16.6)} y={gy(900)} at={graph + 40} color={AMBER.ink} size={30}>down the slope</Lbl>
				<Lbl x={gx(19.9)} y={gy(3424) + 50} at={graph + 40} color={AMBER.ink} anchor="end" size={30}>banked 12°</Lbl>
				<Lbl x={gx(15.6)} y={gy(4500) - 40} at={small} color={NAVY.ink} anchor="end" size={30}>flat road: mv²/r</Lbl>
				<Lbl x={gx(V_CROSS)} y={GR.y0 + 90} at={angle - 20} color={NAVY.ink} anchor="middle" size={28}>cross at {fx(V_CROSS, 1)} m s⁻¹</Lbl>
				<Lbl x={gx(14)} y={gy(2100)} at={angle - 10} color={NAVY.ink} anchor="middle" size={28}>bank needs less grip than flat</Lbl>
				<Lbl x={GR.x0 - 10} y={GR.y0 - GR.h - 40} at={graph} color={INK} size={28}>friction needed (N)</Lbl>
				<Lbl x={GR.x0 + GR.w + 10} y={GR.y0 + 46} at={graph} color={INK} anchor="end" size={28}>speed (m s⁻¹)</Lbl>
				<HandTag x={gx(TRIPS[1].v) - 120} y={GR.y0 - GR.h - 10} text="little friction needed" at={grip + 10} size={TYPE.handSmall} color={AMBER.ink} />
				<HandTag x={gx(6.2)} y={gy(3400)} text="very slow: the bank can need more" at={slow + 10} size={30} color={SLIP.ink} />
				<HandTag x={gx(13.6)} y={gy(4900)} text="separate steady trip" at={graph + 40} size={30} color={INK} />
				{dotOn ? <Readouts x={1420} y={300} w={404} size={44} title={`trip ${stop + 1} of 3`} rows={[
					{label: 'speed', value: fx(st.v, 1), unit: <MS />, color: IN.ink},
					{label: 'friction', value: fx(Math.abs(st.f), 0), unit: 'N', color: AMBER.ink},
					{label: 'direction', value: dir, color: AMBER.ink},
					{label: 'flat road', value: fx(st.flat, 0), unit: 'N', color: NAVY.ink},
				]} /> : null}
				<Lbl x={1420} y={650} at={steep} color={INK} size={30}>too steep: slow cars slide down</Lbl>
				<Lbl x={1420} y={710} at={gentle} color={INK} size={30}>too gentle: fast cars need grip</Lbl>
			</> : null}
		</>
	);
};

// ---------- 10. the ramp mistake ----------
const CAR10: Stage = {cx: 1420, cy: 860, half: 360, w: 280};
const K10 = 0.018;
export const S10: React.FC = () => {
	const id = 'ramp-mistake';
	const f = useCurrentFrame();
	const slip = cue(id, 'A common slip'), block = cue(id, 'block resting on a ramp'), less = cue(id, 'less than its weight'), other = cue(id, 'other way round'), fromN = cue(id, 'From N cosine'), more = cue(id, 'more than the weight'), horiz = cue(id, 'horizontal acceleration'), time = cue(id, 'same time');
	const r = rampGeo();
	const W = 250; // block weight, px (symbolic); friction at true scale here, since f = mg sin θ exactly for a block at rest
	const nR = W * Math.cos(r.a), fR = W * Math.sin(r.a);
	const [bx, by] = r.com;
	const gC = bankGeo(CAR10, BANK);
	const nC = WE.Ndesign * K10;
	const tipC: [number, number] = [gC.com[0] - Math.sin(rad(BANK)) * nC, gC.com[1] - Math.cos(rad(BANK)) * nC];
	const pz = pulse(f, horiz);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<Ramp />
				<VecArrow x={bx} y={by} dx={r.norm[0] * nR} dy={r.norm[1] * nR} color={AMBER.stroke} width={7} head={22} at={block} />
				<VecArrow x={bx} y={by} dx={0} dy={W} color={AMBER.stroke} width={7} head={22} at={block} />
				<VecArrow x={bx} y={by} dx={r.up[0] * fR} dy={r.up[1] * fR} color={AMBER.stroke} width={6} head={16} at={block + 10} />
				<VecArrow x={bx} y={by} dx={-r.norm[0] * nR} dy={-r.norm[1] * nR} color={NAVY.stroke} width={5} head={18} dash="10 7" at={block + 20} />
				<BankRoad s={CAR10} tilt={BANK} into={false} pointerY={CAR10.cy - 330} />
				<RoadRightAngle s={CAR10} tilt={BANK} />
				<CarForces s={CAR10} tilt={BANK} k={K10} N={WE.Ndesign} upAt={fromN} inAt={fromN + 10} pUp={time} pIn={time} width={7} head={22} />
				<VecArrow x={gC.com[0] - 30} y={gC.com[1] + 60} dx={-170} dy={0} color={ACC.stroke} width={8 + 5 * pz} head={24} at={other} />
			</FrameSvg>
			<Lbl x={bx + r.norm[0] * nR - 14} y={by + r.norm[1] * nR - 16} at={block} color={AMBER.ink} anchor="end" size={34}>N</Lbl>
			<Lbl x={bx + 20} y={by + W - 10} at={block} color={AMBER.ink} size={34}>mg</Lbl>
			<Lbl x={bx + r.up[0] * fR + 14} y={by + r.up[1] * fR - 20} at={block + 10} color={AMBER.ink} size={30}>f</Lbl>
			<Lbl x={bx + 40} y={by + 70} at={block + 20} color={NAVY.ink} size={28}>mg cos θ</Lbl>
			<Lbl x={RAMP.x0 + 120} y={RAMP.y0 - 14} color={NAVY.ink} size={32}>θ</Lbl>
			<Lbl x={tipC[0] + 22} y={tipC[1] - 6} color={AMBER.ink} size={34}>N</Lbl>
			<Lbl x={gC.com[0] + 22} y={gC.com[1] + MG * K10 - 14} color={AMBER.ink} size={34}>mg</Lbl>
			<Lbl x={gC.com[0] - 110} y={gC.com[1] + 110} at={other} color={ACC.ink} anchor="middle" size={34}>a</Lbl>
			<HandTag x={tipC[0] + 50} y={tipC[1] + 80} text="holds it up" at={time} size={30} color={UP.ink} />
			<HandTag x={tipC[0] - 260} y={tipC[1] - 50} text="pushes it in" at={time + 10} size={30} color={IN.ink} />
			<HandTag x={RAMP.x0 + 30} y={RAMP.y0 + 80} text="block: no acceleration" at={horiz + 10} size={30} color={INK} />
			<Lbl x={CAR10.cx - CAR10.half + 10} y={CAR10.cy - 356} color={NAVY.ink} size={26}>centre</Lbl>
			<Enter at={slip} style={{position: 'absolute', left: 96, top: 186, width: 760}}>
				<div style={{...card, border: `3px solid ${INK}`}}>
					<Title>Year 11: block at rest on a ramp</Title>
					<div style={{...DISPLAY(36, NAVY.ink, 800), marginTop: 4}}>resolve along and across the slope</div>
					<div style={{...DISPLAY(44, INK, 800), opacity: prog(f, block, 12)}}>N = mg cos θ <span style={{fontSize: 36}}>{f >= less ? '(< mg)' : ''}</span></div>
				</div>
			</Enter>
			<Enter at={other} style={{position: 'absolute', left: 1000, top: 186, width: 824}}>
				<div style={{...card, border: `3px solid ${INK}`}}>
					<Title>Banked bend at the design speed</Title>
					<div style={{...DISPLAY(36, UP.ink, 800), marginTop: 4, opacity: prog(f, fromN, 12)}}>N cos θ = mg</div>
					<div style={{...DISPLAY(44, INK, 800), opacity: prog(f, fromN + 20, 12)}}>{f >= more ? <AnswerBox at={more}><span>N = mg/cos θ <MarkSpan kind="circle" at={more + 16} color={UP.stroke}><span style={{color: UP.ink}}>&gt; mg</span></MarkSpan></span></AnswerBox> : 'N = mg/cos θ'}</div>
				</div>
			</Enter>
			<CrossedChip x={96} y={396} at={more - 6} crossAt={more + 10} size={32} caption="not for a banked bend">use N = mg cos θ on the bend</CrossedChip>
			<Chip x={1000} y={420} at={horiz} size={32} w={824} border={ACC.stroke} color={ACC.ink}>the difference: the car accelerates inwards</Chip>
		</>
	);
};

// ---------- 11. memory aid: friction fights the slip ----------
export const S11: React.FC = () => {
	const id = 'memory-aid';
	const f = useCurrentFrame();
	const which = cue(id, 'which way does friction'), fights = cue(id, 'Friction fights the slip'), ask = cue(id, 'Ask which way'), other = cue(id, 'the other way'), slow = cue(id, 'Too slow'), fast = cue(id, 'Too fast'), down = cue(id, 'so friction acts down');
	const [c0x, c0y] = panelCom(0), [c2x, c2y] = panelCom(2);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<TripPanel i={0} slipAt={-30} flipAt={other} />
				<TripPanel i={2} slipAt={-30} flipAt={other + 12} />
			</FrameSvg>
			<TripLabels i={0} slipAt={-30} slipOut={other + 10} slipText="would slip down" />
			<TripLabels i={2} slipAt={-30} slipOut={other + 22} slipText="would slip up" />
			<Lbl x={c0x - 10} y={c0y - 80} at={other + 10} color={AMBER.ink} size={34}>f</Lbl>
			<Lbl x={c2x - 10} y={c2y - 100} at={other + 22} color={AMBER.ink} anchor="end" size={34}>f</Lbl>
			<Enter at={which} style={{position: 'absolute', left: PANEL.xs[1] + 10, top: 200, width: 540}}>
				<div style={{...DISPLAY(36, INK, 800), whiteSpace: 'normal', textAlign: 'center'}}>Which way does friction act?</div>
			</Enter>
			<AidCard x={PANEL.xs[1] + 10} y={300} w={540} at={fights - 6}>
				<div style={{fontFamily: FONT_HAND, fontWeight: 700, fontSize: 56, lineHeight: 1.1}}><span style={{color: AMBER.ink}}>Friction fights </span><span style={{color: SLIP.ink}}>the slip.</span></div>
			</AidCard>
			<Enter at={ask} style={{position: 'absolute', left: PANEL.xs[1] + 10, top: 520, width: 540}}>
				<div style={{...DISPLAY(32, INK, 700), whiteSpace: 'normal'}}>1. Which way would it slide <span style={{color: SLIP.ink}}>without friction</span>?</div>
				<div style={{...DISPLAY(32, AMBER.ink, 700), whiteSpace: 'normal', marginTop: 6, opacity: prog(f, other, 12)}}>2. Friction points the other way.</div>
			</Enter>
			<Chip x={PANEL.xs[0] + 20} y={790} at={slow} size={30} border={AMBER.stroke} color={AMBER.ink}>too slow: f up the slope</Chip>
			<Chip x={PANEL.xs[2] + 20} y={790} at={fast} size={30} border={AMBER.stroke} color={AMBER.ink}>too fast: f down the slope</Chip>
			<FrameSvg><Ring cx={PANEL.xs[2] + 230} cy={816} rx={230} ry={44} at={down} color={AMBER.stroke} /></FrameSvg>
		</>
	);
};

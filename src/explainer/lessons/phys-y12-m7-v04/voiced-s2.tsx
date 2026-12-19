// Scenes 6 to 10: a spinning star (the painted Sun turning with its approaching edge tinted blue and receding edge red,
// three sub-profiles summing into one broad profile, the spin slider, the worked half-width, the pole-on view), dense or
// thin (the particle-box engine's dense and thin gases with collision flashes, a wobbling energy ladder, the dwarf and
// giant strips), telling the clues apart (the rotation and pressure profiles, the feature board moving to the centre),
// the memory aid, and attempt 1 (the white star with only the rest position marked).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {prog} from '../../kit';
import {FrameSvg, HandTag, SceneHeading, kf} from '../../math/studio';
import {Accent, MemoryCard, QuestionScene} from '../../shared/scenes';
import {INK} from '../../shared/tokens';
import {AnswerBox, Chip, CrossedChip, Row} from '../../physics/projectile/board';
import {Arrow} from '../../physics/light/em';
import {EnergyLadder, SpectrumStrip, nmX} from '../../physics/light/spectrum';
import {Disc, SUN} from '../../physics/light/plates';
import {LineProfile, STAR_WHITE, gaussDip, lorentzDip, rotDip} from '../../physics/light/stars';
import {ParticleBoxView} from '../../sims/views';
import {collisionRateAt} from '../../sims/particle-box';
import {ACCENT, HA, HEAD, HEAD_SIZE, H_LINES, ROT_HW, ROT_V, ROT_WHOLE, SPIN_V, cap, cue, hold, shiftNm} from './measured';
import {APPROACH, FeatureBoard, GREY, Lbl, NAVY, ORANGE, RECEDE, ROSE, Slider, fx, denseGas, thinGas} from './parts';
import {FB} from './voiced-s1';

type Pt = [number, number];

// ---------- 8. telling the clues apart ----------
const PR = {x: 120, y: 250, w: 480, h: 230}, PP = {x: 700, y: 250, w: 480, h: 230};
export const S08: React.FC = () => {
	const id = 'separating-clues';
	const f = useCurrentFrame();
	const shape = cue(id, 'By the shape'), dish = cue(id, 'dish-shaped'), core = cue(id, 'narrow core'), side = cue(id, 'stretching out on each side'), put = cue(id, 'Put it together'), pos = cue(id, 'Position tells you'), wid = cue(id, 'Width tells you'), str = cap(id, cue(id, 'Strength and colour tell you'));
	const mv = prog(f, put, 30);
	const bx = FB.x + (420 - FB.x) * mv, by = FB.y + (330 - FB.y) * mv, bs = FB.s + (1.75 - FB.s) * mv;
	const pulse = f >= str ? 2 : f >= wid ? 1 : f >= pos ? 0 : -1;
	const pairO = 1 - prog(f, put, 16);
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<FrameSvg>
				<g opacity={pairO}>
					<LineProfile x={PR.x} y={PR.y} w={PR.w} h={PR.h} x0={-1} x1={1} dip={rotDip(0, 0.45, 0.6)} opacity={prog(f, 2, 14)} draw={prog(f, 2, 30)} width={f >= dish && f < core ? 8 : 5} />
					<LineProfile x={PP.x} y={PP.y} w={PP.w} h={PP.h} x0={-1} x1={1} dip={lorentzDip(0, 0.06, 0.9)} opacity={prog(f, 2, 14)} draw={prog(f, 2, 30)} width={f >= core && f < put ? 8 : 5} wing={{color: NAVY.stroke, opacity: prog(f, side, 14)}} />
					{f >= side ? <ellipse cx={PP.x + PP.w * 0.82} cy={PP.y + 18} rx={60} ry={28} fill="none" stroke={INK} strokeWidth={4} opacity={prog(f, side + 10, 12)} /> : null}
				</g>
			</FrameSvg>
			<Lbl x={PR.x} y={PR.y - 40} at={2} out={put} color={INK} size={34}>spin</Lbl>
			<Lbl x={PP.x} y={PP.y - 40} at={2} out={put} color={INK} size={34}>collisions</Lbl>
			<Lbl x={PR.x} y={PR.y + PR.h + 70} at={2} out={put} color={GREY.ink} size={26}>line profiles (schematic)</Lbl>
			<Chip x={96} y={700} at={shape} out={put} size={34} color={INK}>tell them apart by the shape</Chip>
			<HandTag x={PR.x + PR.w / 2} y={PR.y + PR.h + 40} text="dish" at={dish + 10} out={put} size={36} color={INK} anchor="middle" />
			<HandTag x={PP.x + PP.w * 0.82} y={PP.y + PP.h + 40} text="long wings" at={side + 10} out={put} size={36} color={INK} anchor="middle" />
			<Lbl x={96} y={600} at={dish} out={put} color={INK} size={32}>spin: rounded dip, steep edges, no long tails</Lbl>
			<Lbl x={96} y={660} at={core} out={put} color={INK} size={32}>collisions: narrow core, long faint wings</Lbl>
			<FeatureBoard x={bx} y={by} scale={bs} e={{comp: -60, temp: -60, vel: -60, rot: -60, dens: -60}} pulse={pulse} full={mv > 0.5} />
		</>
	);
};

// ---------- 9. a way to remember ----------
export const S09: React.FC = () => {
	const id = 'memory-aid';
	const f = useCurrentFrame();
	const w = cue(id, 'Where tells you what'), wd = cue(id, 'A broad line can mean spin'), hot = cap(id, cue(id, 'how hot')), three = cue(id, 'Where how wide how strong');
	const cols: [string, string, number, string][] = [['where', 'what and how fast', w, ROSE.ink], ['how wide', 'spin or squeeze', wd, NAVY.ink], ['how strong', 'how hot', hot, ORANGE.ink]];
	const lit = f >= hot ? 2 : f >= wd ? 1 : f >= w ? 0 : -1;
	return (
		<>
			<SceneHeading text={HEAD} at={-200} size={HEAD_SIZE} />
			<div style={{position: 'absolute', left: 300, top: 180, width: 1320}}>
				<MemoryCard at={three} main={<>Where: what and how fast. Width: spin or squeeze. Strength and colour: how hot.</>} />
			</div>
			{cols.map(([h, s, at, c], i) => (
				<div key={h} style={{position: 'absolute', left: 160 + i * 560, top: 560, width: 500, padding: '18px 22px', borderRadius: 18, background: lit === i ? '#f6ead2' : '#fffdf8', border: `4px solid ${lit === i ? c : 'rgba(60,45,20,0.2)'}`, opacity: prog(f, 2 + i * 6, 12)}}>
					<div style={{fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 60, color: c}}>{h}</div>
					<div style={{fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 40, color: INK, opacity: prog(f, at, 12)}}>{s}</div>
				</div>
			))}
		</>
	);
};

// ---------- 10. attempt 1 ----------
export const Q1: React.FC<{u?: boolean}> = ({u = false}) => <>The H-alpha line of hydrogen has a rest wavelength of {u ? <u>656.3 nm</u> : '656.3 nm'}. In the spectrum of a star it is observed at {u ? <u>655.6 nm</u> : '655.6 nm'}. Calculate the star's radial velocity and state whether the star is approaching or receding.</>;
/** Attempt 1 picture: the white star and a strip with only the rest position marked; `obs` adds the observed line. */
export const StarStripPic: React.FC<{w?: number; h?: number; obs?: number; arrow?: number}> = ({w = 678, h = 560, obs = 0, arrow = 0}) => {
	const s = {x: 60, y: h - 220, w: w - 120, h: 70, nm0: 653.3, nm1: 659.3};
	const xr = nmX(s, 656.3), xo = nmX(s, 655.6);
	return (
		<svg width={w} height={h} style={{overflow: 'visible'}}>
			<rect x={10} y={20} width={w - 28} height={h - 40} rx={16} fill="#fffdf8" stroke="rgba(60,45,20,0.2)" strokeWidth={2.5} />
			<Disc spec={STAR_WHITE} cx={w / 2} cy={131} d={166} />
			<SpectrumStrip s={s} kind="emission" lines={obs > 0.001 ? [655.6] : []} lineW={10} opacity={1} />
			<line x1={xr} y1={s.y - 14} x2={xr} y2={s.y + s.h + 14} stroke={GREY.stroke} strokeWidth={4} strokeDasharray="8 6" />
			<text x={xr} y={s.y + s.h + 50} textAnchor="middle" style={{fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 28, fill: GREY.ink}}>656.3 nm (rest)</text>
			{arrow > 0.001 ? <g opacity={arrow}><Arrow from={[xr, s.y - 26]} to={[xo, s.y - 26]} color={ROSE.stroke} width={5} head={14} /><text x={(xr + xo) / 2} y={s.y - 44} textAnchor="middle" style={{fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 30, fill: ROSE.ink}}>−0.7 nm</text></g> : null}
			<text opacity={arrow > 0.001 ? 0 : 1} x={s.x} y={s.y - 16} style={{fontFamily: 'Inter Tight', fontWeight: 700, fontSize: 26, fill: INK}}>H-alpha region of the star's spectrum</text>
		</svg>
	);
};
export const S10: React.FC = () => <Accent color={ACCENT}><QuestionScene heading="Your turn" pauseAt={cue('attempt-1', 'Pause here')} hold={hold('attempt-1')} size={38} marks={3} picture={<StarStripPic />}><Q1 /></QuestionScene></Accent>;

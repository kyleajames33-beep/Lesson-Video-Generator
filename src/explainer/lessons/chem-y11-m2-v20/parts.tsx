// Drawing parts for Y11 Chem M2 V20 (gas volumes in reactions). Reuses the M2 V19 parts (and through them V18's to
// V02's text, chips, framed answers, pen marks, plates, the gas syringe with its nozzle facing left, the CO2 wisps),
// read-only. New here:
// - Rig20: M2 V19's final-frame rig (bunged flask, coded tube, gas syringe at a volume) with the flask plate chosen
//   from the four bunged-flask states (acid, chips, fizzing, spent) and cross-faded between them;
// - Queue: the displacement window: a cut-away of flask gas space, tube and syringe; air particles (grey) queue along
//   it and each new CO2 particle (dark) made in the flask pushes the queue one place, so one particle enters the
//   syringe for each one made;
// - Bubbles: coded bubbles rising in a liquid region (loop).
// - Rig20 `bung`: before the bung goes in (scene 3), the painted bung is masked out of the flask plates (never
//   stretched), the neck mouth is redrawn in code and a coded bung is held above the neck; it slides down on its cue
//   and then hands over to the painted bung in the same place (review 5, V20-2).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FIZZ} from './common';
import type {PDef} from './common';
import {FZ, GS19, TUBE19} from '../chem-y11-m2-v19/final';
import {GasSyr, INK, Plate, Sx, V_T, Wisps, gsSeal, prog} from '../chem-y11-m2-v19/parts';

export * from '../chem-y11-m2-v19/parts';
export {FZ, GS19, TUBE19};

export const CO2_C = '#5f5a55', AIR_C = '#c9c3b8', PROG_T = '#6b4fa0', MASS_T = '#9c5a00', MOL_T = '#13767a';
/** Screen point of a native point on the bunged-flask canvas (placed like M2 V19's final flask). */
export const fzPt = (u: number, v: number): [number, number] => {
	const k = FZ.h / FIZZ.box[3];
	return [FZ.x + (u - FIZZ.box[0]) * k, FZ.y + (v - FIZZ.box[1]) * k];
};
/** Bunged-flask canvas: the painted bung spans native x 455 to 645, y 308 to 474 (its top in the rim, its taper in the
 *  neck); the rim's front edge crosses it near y 372 and the neck walls run down at about x 462 and 640. */
const BUNG_BOX = {x: 450, y: 306, w: 198, h: 170};
const BungCoded: React.FC<{lift: number; o: number}> = ({lift, o}) => {
	const k = FZ.h / FIZZ.box[3];
	const L = lift / k;
	return (
		<g opacity={o} transform={`translate(${FZ.x - FIZZ.box[0] * k},${FZ.y - FIZZ.box[1] * k}) scale(${k})`}>
			<rect x={468} y={386} width={166} height={92} fill="#d3d6db" opacity={0.45} />
			<line x1={463} x2={463} y1={366} y2={478} stroke="#b4a391" strokeWidth={10} />
			<line x1={639} x2={639} y1={366} y2={478} stroke="#b4a391" strokeWidth={10} />
			<line x1={472} x2={472} y1={384} y2={478} stroke="#c0c5ca" strokeWidth={6} />
			<line x1={630} x2={630} y1={384} y2={478} stroke="#c0c5ca" strokeWidth={6} />
			<ellipse cx={551} cy={372} rx={116} ry={16} fill="none" stroke="#cdb79a" strokeWidth={10} />
			<ellipse cx={551} cy={372} rx={116} ry={16} fill="none" stroke="#f6ead6" strokeWidth={3} />
			<g transform={`translate(0,${-L})`}>
				<polygon points="470,392 632,392 612,472 490,472" fill="#2b2a2c" />
				<rect x={457} y={318} width={186} height={78} rx={10} fill="#353436" />
				<ellipse cx={550} cy={320} rx={93} ry={13} fill="#4c4b4d" />
			</g>
		</g>
	);
};
export const Rig20: React.FC<{plates: {p: PDef; o: number}[]; mL: number; wisps?: number; label?: boolean; glow?: number; ring?: number; ringC?: string; ticks?: boolean; bung?: {lift: number; off: number}}> = ({plates, mL, wisps, label = true, glow = 0, ring, ringC = '#13767a', ticks = true, bung}) => {
	const f = useCurrentFrame();
	const tube = TUBE19.map(p => p.join(',')).join(' L');
	const seal = gsSeal(GS19, mL);
	const off = bung ? Math.max(0, Math.min(1, bung.off)) : 0;
	const k = FZ.h / FIZZ.box[3];
	const mid = 'rig20bung';
	const g = Math.round(255 * (1 - off));
	return (
		<g>
			<path d={`M${tube}`} fill="none" stroke="#7d8a96" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
			<path d={`M${tube}`} fill="none" stroke="#e6eef5" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
			{glow > 0.01 ? <ellipse cx={FZ.x + 181} cy={FZ.y + 420} rx={200} ry={170} fill="#f6b48a" opacity={0.35 * glow} /> : null}
			{off > 0.005 ? <defs><mask id={mid} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
				<rect x={0} y={0} width={1920} height={1080} fill="#fff" />
				<rect x={FZ.x + (BUNG_BOX.x - FIZZ.box[0]) * k} y={FZ.y + (BUNG_BOX.y - FIZZ.box[1]) * k} width={BUNG_BOX.w * k} height={BUNG_BOX.h * k} fill={`rgb(${g},${g},${g})`} />
			</mask></defs> : null}
			<g mask={off > 0.005 ? `url(#${mid})` : undefined}>
				{plates.map((p, i) => (p.o > 0.005 ? <Plate key={i} p={p.p} x={FZ.x} y={FZ.y} h={FZ.h} o={p.o} /> : null))}
			</g>
			{off > 0.005 && bung ? <BungCoded lift={bung.lift} o={off} /> : null}
			<GasSyr g={GS19} mL={mL} ticks={ticks} />
			{label ? <Sx x={seal} y={GS19.y + 120} text={mL.toFixed(1) + ' mL'} size={36} color={V_T} anchor="middle" weight={800} at={-1000} /> : null}
			{wisps !== undefined ? <Wisps pts={TUBE19} at={wisps} n={6} /> : null}
			{ring !== undefined && f >= ring ? <ellipse cx={seal + 40} cy={GS19.y} rx={70} ry={60} fill="none" stroke={ringC} strokeWidth={6} opacity={prog(f, ring, 10)} /> : null}
		</g>
	);
};

// ---------- the displacement window ----------
/** Cut-away queue: slots along a channel from the flask (left) through the tube to the syringe (right). */
export const Queue: React.FC<{x: number; y: number; w: number; h: number; at: number; every: number; n: number; air?: number}> = ({x, y, w, h, at, every, n, air = 12}) => {
	const f = useCurrentFrame();
	const made = Math.max(0, Math.min(n, Math.floor((f - at) / every) + 1));
	const step = made === 0 ? 0 : Math.min(1, ((f - at) % every) / 14) + made - 1;
	const fw = w * 0.32, tw = w * 0.3, sw = w - fw - tw;
	const slot = 30;
	const syrW = Math.max(0, step) * slot;
	const total = air + made;
	const out: React.ReactNode[] = [];
	for (let i = 0; i < total; i++) {
		// particle i: air for i < air (i = 0 is nearest the syringe), CO2 after
		const isAir = i < air;
		const pos = fw + tw - (i + 0.5) * slot * 0.9 + step * slot * 0.9;
		const px = x + pos;
		const jx = Math.sin((f + i * 23) / 3.1) * 5, jy = Math.cos((f + i * 31) / 2.7) * (h * 0.22);
		if (pos < 6) continue;
		out.push(<circle key={i} cx={px + jx} cy={y + h / 2 + jy} r={10} fill={isAir ? AIR_C : CO2_C} stroke={INK} strokeWidth={2} />);
	}
	return (
		<g>
			<rect x={x} y={y} width={fw} height={h} rx={10} fill="#eef4f8" stroke={INK} strokeWidth={3} />
			<rect x={x + fw} y={y + h * 0.3} width={tw} height={h * 0.4} fill="#eef4f8" stroke={INK} strokeWidth={3} />
			<rect x={x + fw + tw} y={y} width={sw} height={h} fill="#f4f1ea" stroke={INK} strokeWidth={3} />
			<rect x={x + fw + tw + syrW} y={y - 6} width={10} height={h + 12} rx={3} fill={INK} />
			<defs><clipPath id={'q' + x}><rect x={x} y={y} width={fw + tw + syrW} height={h} /></clipPath></defs>
			<g clipPath={`url(#q${x})`}>{out}</g>
			<Sx x={x + fw / 2} y={y + h + 34} text="flask" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x + fw + tw / 2} y={y + h + 34} text="tube" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={x + fw + tw + sw / 2} y={y + h + 34} text="syringe" size={28} color={INK} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// ---------- bubbles ----------
export const Bubbles: React.FC<{x0: number; x1: number; y0: number; y1: number; n?: number; seed?: number; speed?: number}> = ({x0, x1, y0, y1, n = 10, seed = 1, speed = 2.2}) => {
	const f = useCurrentFrame();
	const H = y0 - y1;
	return (
		<g>
			{Array.from({length: n}, (_, i) => {
				const r = ((i * 9301 + seed * 49297) % 233280) / 233280;
				const x = x0 + (x1 - x0) * ((i + 0.5) / n) + Math.sin((f + i * 40) / 14) * 6;
				const y = y0 - (((f * speed + r * H * 3) % H) + H) % H;
				return <circle key={i} cx={x} cy={y} r={4 + 3 * r} fill="#ffffff" fillOpacity={0.55} stroke="#6d8aa3" strokeWidth={2} />;
			})}
		</g>
	);
};

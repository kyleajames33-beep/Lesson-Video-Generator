// Drawing parts for Y11 Chem M1 V19 (ion charges and ionic formulae). Reuses the V18 parts read-only (and through them
// the V17 to V01 chain: text, chips, framed answers, pen marks, plates, the nucleon cluster). New here:
// - Fm: a formula with its "how many" subscripts in amber (subscripts inside a polyatomic ion stay ink);
// - Atom2: a shell atom whose electrons sit in fixed slots (so an electron can leave or arrive without the rest moving);
// - IonCard: a cation (warm, red edge), anion (cool, blue edge) or polyatomic tile (violet edge) card;
// - Counter: the ion counter (charge tally): two pans on a level bar, cards dropping in, live "total +", "total −" and
//   "sum" readouts (sum green at 0), the bar tilting toward the larger charge, and the two steppers;
// - GroupTable: a mini periodic outline (groups 1, 2 and 13 to 18, periods 2 to 4) with a transition-block gap.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PAPER, Rich, Sx, TickMark, clamp01, lerp, prog, richW, smooth, vis} from '../chem-y11-m1-v18/parts';
import type {Seg} from '../chem-y11-m1-v18/parts';
import {GROUPS, PERIODS, il, sg} from './common';
import type {Ion} from './common';

export * from '../chem-y11-m1-v18/parts';

export const POS = '#c4362f', POS_F = '#fbe6e2', NEG = '#1f4f9e', NEG_F = '#e3ecf8', VIO = '#6b3fb8', VIO_F = '#efe7fb';
export const AMB_SUB = '#9c5a00', TEAL_Q = '#0b6d66', GREEN_OK = '#2f8a5b';

// ---------- formula with amber counts ----------
/** Segments for a formula: subscripts outside brackets amber, inside brackets ink; charges (^{..}) teal. */
export const fseg = (f: string, base = INK): Seg[] => {
	const out: Seg[] = [];
	let depth = 0;
	const re = /(\(|\)|_\d+|\^\{[^}]*\}|[^()_^]+)/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(f))) {
		const t = m[0];
		if (t === '(') { depth++; out.push({t, c: base}); continue; }
		if (t === ')') { depth--; out.push({t, c: base}); continue; }
		if (t[0] === '_') { out.push({t, c: depth > 0 ? base : AMB_SUB}); continue; }
		if (t[0] === '^') { out.push({t, c: TEAL_Q}); continue; }
		out.push({t, c: base});
	}
	return out;
};
export const Fm: React.FC<{x: number; y: number; f: string; size?: number; at?: number; out?: number; anchor?: 'start' | 'middle' | 'end'; base?: string}> = ({x, y, f, size = 64, at = -1000, out, anchor = 'start', base}) => <Rich x={x} y={y} segs={fseg(f, base)} size={size} anchor={anchor} at={at} out={out} />;
export const fmW = (f: string, size: number) => richW(fseg(f), size);

// ---------- shell atom with fixed electron slots ----------
/** rings: slot counts per shell; fill: electrons present per shell; moves: electrons in flight (from slot or to slot). */
export type Atom2P = {cx: number; cy: number; R: number; slots: number[]; fill: number[]; label: string; o?: number; ringO?: number[]; leave?: {ring: number; slot: number; to: [number, number]; p: number}[]; arrive?: {ring: number; slot: number; from: [number, number]; p: number}[]};
export const slotPt = (cx: number, cy: number, R: number, slots: number[], ring: number, j: number): [number, number] => {
	const nr = R * 0.24;
	const r = nr + 14 + ((R - nr - 14) * (ring + 1)) / slots.length;
	const a = -Math.PI / 2 + (j * 2 * Math.PI) / slots[ring] + ring * 0.25;
	return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const E: React.FC<{x: number; y: number; o?: number; hi?: string}> = ({x, y, o = 1, hi}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		{hi ? <circle cx={x} cy={y} r={19} fill="none" stroke={hi} strokeWidth={4} /> : null}
		<circle cx={x} cy={y} r={11} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={2.5} />
	</g>
));
export const Atom2: React.FC<Atom2P> = ({cx, cy, R, slots, fill, label, o = 1, ringO = [], leave = [], arrive = []}) => {
	if (o <= 0.005) return null;
	const nr = R * 0.24;
	const dots: React.ReactNode[] = [];
	slots.forEach((_, i) => {
		for (let j = 0; j < fill[i]; j++) {
			const lv = leave.find(l => l.ring === i && l.slot === j);
			const p = slotPt(cx, cy, R, slots, i, j);
			if (lv) { const q = smooth(lv.p); dots.push(<E key={`${i}-${j}`} x={lerp(p[0], lv.to[0], q)} y={lerp(p[1], lv.to[1], q)} />); continue; }
			dots.push(<E key={`${i}-${j}`} x={p[0]} y={p[1]} o={ringO[i] ?? 1} />);
		}
	});
	arrive.forEach((a, k) => {
		const p = slotPt(cx, cy, R, slots, a.ring, a.slot), q = smooth(a.p);
		if (a.p > 0.001) dots.push(<E key={'a' + k} x={lerp(a.from[0], p[0], q)} y={lerp(a.from[1], p[1], q)} />);
	});
	return (
		<g opacity={o}>
			{slots.map((_, i) => {
				const r = nr + 14 + ((R - nr - 14) * (i + 1)) / slots.length;
				return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={3} opacity={ringO[i] ?? 1} />;
			})}
			<circle cx={cx} cy={cy} r={nr} fill="#f6c9c2" stroke="#a8322a" strokeWidth={4} />
			<Sx x={cx} y={cy + nr * 0.32} text={label} size={Math.max(28, nr * 0.75)} color="#a8322a" anchor="middle" weight={800} at={-1000} />
			{dots}
		</g>
	);
};

// ---------- ion card ----------
export const CARD = {w: 176, h: 62};
export const IonCard: React.FC<{x: number; y: number; i: Ion; o?: number; label?: string; w?: number; h?: number; size?: number}> = ({x, y, i, o = 1, label, w = CARD.w, h = CARD.h, size = 38}) => {
	if (o <= 0.005) return null;
	const stroke = i.poly ? VIO : i.q > 0 ? POS : NEG;
	const fill = i.poly ? VIO_F : i.q > 0 ? POS_F : NEG_F;
	return (
		<g opacity={o}>
			<rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill={fill} stroke={stroke} strokeWidth={4} />
			<Rich x={x} y={y + size * 0.36} segs={fseg(label ?? il(i))} size={size} anchor="middle" />
		</g>
	);
};

// ---------- the ion counter ----------
export type CS = {at: number; c: Ion; nc: number; a: Ion; na: number; cLabel?: string; aLabel?: string; blank?: boolean; cq?: string};
export type CounterG = {cx: number; cy: number; L: number; hang: number};
export const CG0: CounterG = {cx: 1000, cy: 470, L: 360, hang: 250};
const curIdx = (st: CS[], f: number) => { let k = 0; st.forEach((s, i) => { if (f >= s.at) k = i; }); return k; };
const angOf = (s: CS) => (s.blank ? 0 : -Math.max(-9, Math.min(9, (s.nc * s.c.q + s.na * s.a.q) * 3)));
/** Totals for the readouts. */
export const totals = (s: CS) => ({pos: s.nc * s.c.q, neg: s.na * s.a.q, sum: s.nc * s.c.q + s.na * s.a.q});
export const Counter: React.FC<{g?: CounterG; st: CS[]; o?: number; readY?: number; steppers?: boolean; tick?: number}> = ({g = CG0, st, o = 1, readY, steppers = true, tick}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const k = curIdx(st, f), s = st[k], p = st[Math.max(0, k - 1)];
	const u = k === 0 ? 1 : smooth(clamp01((f - s.at) / 16));
	const ang = lerp(angOf(p), angOf(s), u) * (Math.PI / 180);
	const L = [g.cx - g.L * Math.cos(ang), g.cy - g.L * Math.sin(ang)] as [number, number];
	const Rr = [g.cx + g.L * Math.cos(ang), g.cy + g.L * Math.sin(ang)] as [number, number];
	const t = totals(s);
	const ry = readY ?? g.cy - 170;
	// cards: card j of a side shows if j < count; it drops in at the first state from which it is present
	const dropAt = (side: 'c' | 'a', j: number) => {
		let at = -1000;
		for (let i = 0; i <= k; i++) { const n = side === 'c' ? st[i].nc : st[i].na; const pn = i > 0 ? (side === 'c' ? st[i - 1].nc : st[i - 1].na) : -1; if (n > j && (i === 0 || pn <= j)) at = i === 0 ? -1000 : st[i].at; }
		return at;
	};
	const pan = (end: [number, number], side: 'c' | 'a') => {
		const tray = end[1] + g.hang;
		const n = side === 'c' ? s.nc : s.na;
		const i = side === 'c' ? s.c : s.a;
		const col = side === 'c' ? POS : NEG;
		return (
			<g>
				<line x1={end[0] - 90} y1={tray} x2={end[0]} y2={end[1]} stroke={INK} strokeWidth={2.5} />
				<line x1={end[0] + 90} y1={tray} x2={end[0]} y2={end[1]} stroke={INK} strokeWidth={2.5} />
				<path d={`M${end[0] - 112},${tray} L${end[0] + 112},${tray} L${end[0] + 92},${tray + 18} L${end[0] - 92},${tray + 18} Z`} fill={col} stroke={INK} strokeWidth={3} />
				{Array.from({length: n}, (_, j) => {
					const da = dropAt(side, j);
					const d = da < -999 ? 1 : smooth(prog(f, da, 12));
					return <IonCard key={j} x={end[0]} y={tray - 38 - j * 68 - (1 - d) * 90} i={i} o={d} label={side === 'c' ? s.cLabel : s.aLabel} />;
				})}
				{steppers ? <Sx x={end[0]} y={tray + 66} text={`${side === 'c' ? 'cations' : 'anions'} × ${s.blank ? '?' : n}`} size={38} color={col} anchor="middle" weight={800} at={-1000} /> : null}
			</g>
		);
	};
	const box = (x: number, label: string, val: string, col: string) => (
		<g>
			<rect x={x} y={ry} width={250} height={84} rx={14} fill={PAPER} stroke={col} strokeWidth={4} />
			<Sx x={x + 18} y={ry + 54} text={label} size={32} color={col} weight={800} at={-1000} />
			<Sx x={x + 232} y={ry + 60} text={val} size={52} color={col} anchor="end" weight={800} at={-1000} />
		</g>
	);
	const zero = !s.blank && t.sum === 0;
	return (
		<g opacity={o}>
			{box(g.cx - 395, 'total +', s.blank ? '?' : s.cq ?? sg(t.pos), POS)}
			{box(g.cx - 125, 'total −', s.blank ? '?' : sg(t.neg), NEG)}
			{box(g.cx + 145, 'sum', s.blank ? '?' : s.cq ? '?' : sg(t.sum), zero ? GREEN_OK : INK)}
			{zero && tick !== undefined ? <TickMark x={g.cx + 420} y={ry + 40} at={tick} s={1.3} color={GREEN_OK} /> : null}
			<path d={`M${g.cx},${g.cy} L${g.cx - 46},${g.cy + 380} L${g.cx + 46},${g.cy + 380} Z`} fill="#e8e4da" stroke={INK} strokeWidth={3} />
			<line x1={L[0]} y1={L[1]} x2={Rr[0]} y2={Rr[1]} stroke={INK} strokeWidth={9} strokeLinecap="round" />
			<circle cx={g.cx} cy={g.cy} r={12} fill={INK} />
			{pan(L, 'c')}
			{pan(Rr, 'a')}
		</g>
	);
};

// ---------- mini periodic outline ----------
export type GT = {x: number; y: number; cw: number; rh: number; gap: number};
export const GT0: GT = {x: 200, y: 380, cw: 150, rh: 104, gap: 230};
/** Left edge of group column k (0..7). */
export const gtX = (g: GT, k: number) => g.x + k * g.cw + (k >= 2 ? g.gap : 0);
export const GroupTable: React.FC<{g?: GT; shade?: Partial<Record<number, string>>; tb?: number; o?: number; hiSym?: string[]}> = ({g = GT0, shade = {}, tb = 0, o = 1, hiSym = []}) => {
	if (o <= 0.005) return null;
	return (
		<g opacity={o}>
			{GROUPS.map((gr, k) => (
				<g key={gr}>
					<Sx x={gtX(g, k) + g.cw / 2} y={g.y - 16} text={`${gr}`} size={32} color={INK} anchor="middle" weight={800} at={-1000} />
					{PERIODS.map((row, r) => (
						<g key={r}>
							<rect x={gtX(g, k)} y={g.y + r * g.rh} width={g.cw} height={g.rh} fill={shade[gr] ?? PAPER} stroke={INK} strokeWidth={2.5} />
							<Sx x={gtX(g, k) + g.cw / 2} y={g.y + r * g.rh + g.rh * 0.66} text={row[k]} size={44} color={hiSym.includes(row[k]) ? POS : INK} anchor="middle" weight={800} at={-1000} />
						</g>
					))}
				</g>
			))}
			{/* transition block (periods 4 only in reality; drawn as the gap's lower row) */}
			<rect x={gtX(g, 2) - g.gap + 10} y={g.y + 2 * g.rh} width={g.gap - 20} height={g.rh} fill={tb > 0.005 ? `rgba(209,143,31,${0.25 + 0.35 * tb})` : PAPER} stroke={INK} strokeWidth={2.5} />
			<Sx x={gtX(g, 2) - g.gap / 2} y={g.y + 2 * g.rh + 44} text="transition" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
			<Sx x={gtX(g, 2) - g.gap / 2} y={g.y + 2 * g.rh + 80} text="metals" size={30} color={INK} anchor="middle" weight={800} at={-1000} />
		</g>
	);
};

// ---------- polyatomic tile ----------
/** A violet bracketed tile: formula with charge, the name, and a small atom sketch (centre atom with k partners). */
export const Tile: React.FC<{x: number; y: number; w: number; h: number; i: Ion; at?: number; k: number; centre: string; partner: string; size?: number; edge?: string}> = ({x, y, w, h, i, at = -1000, k, centre, partner, size = 60, edge}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, undefined, 12);
	if (v <= 0.005) return null;
	const pop = 0.9 + 0.1 * smooth(prog(f, at, 12));
	const ax = x + w - 110, ay = y + h / 2;
	const cc: Record<string, string> = {O: '#d6402e', N: '#3a63c4', C: '#3b3a38', S: '#e8c547', P: '#e07b12', H: '#ffffff'};
	return (
		<g opacity={v} transform={`translate(${x + w / 2},${y + h / 2}) scale(${pop}) translate(${-(x + w / 2)},${-(y + h / 2)})`}>
			<rect x={x} y={y} width={w} height={h} rx={18} fill={VIO_F} stroke={edge ?? VIO} strokeWidth={5} />
			<Rich x={x + 28} y={y + h * 0.48} segs={[{t: '[ ', c: INK}, ...fseg(i.f), {t: ' ]', c: INK}, {t: `^{${i.q === 1 ? '+' : i.q === -1 ? '−' : i.q > 0 ? i.q + '+' : -i.q + '−'}}`, c: TEAL_Q}]} size={size} />
			<Sx x={x + 28} y={y + h - 26} text={i.name} size={36} color={VIO} weight={800} at={-1000} />
			{Array.from({length: k}, (_, j) => {
				const a = -Math.PI / 2 + (j * 2 * Math.PI) / k;
				const px = ax + 46 * Math.cos(a), py = ay + 46 * Math.sin(a);
				return (
					<g key={j}>
						<line x1={ax} y1={ay} x2={px} y2={py} stroke={INK} strokeWidth={4} />
						<circle cx={px} cy={py} r={partner === 'H' ? 15 : 20} fill={cc[partner]} stroke={INK} strokeWidth={2.5} />
					</g>
				);
			})}
			<circle cx={ax} cy={ay} r={26} fill={cc[centre]} stroke={INK} strokeWidth={2.5} />
		</g>
	);
};

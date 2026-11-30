// Drawing parts for Y11 Chem M1 V18 (balanced nuclear equations). Reuses the V17 parts read-only (and through them the
// V16 to V01 chain: text, chips, framed answers, pen marks, plates, photons, the nucleon cluster, alpha and beta
// particles). New here:
// - NucT: a nuclide in HSC notation (top number amber, bottom number teal, symbol ink); parts can arrive on cue;
// - EqStrip: the nuclear equation strip (nuclides, arrows, plus signs, gamma), with an optional framed answer;
// - BRow: a balance row (amber "top: nucleons" or teal "bottom: charge"), whose sum line changes on cue and ticks;
// - Counter: the nucleus counter (model nucleus, live "nucleons" and "charge" readouts that tick on cue);
// - ElStrip: a run of the periodic table with a gold pointer that slides to the box matching the charge;
// - RefStrip: the five particle symbols as a reference strip; ShellAtom: a small shell-model atom or ion.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AMB_T, GREEN, INK, N_INK, N_SLATE, Nuc, P_INK, P_RED, PAPER, Sx, TickMark, clamp01, lerp, prog, rFor, smooth, tw, vis} from '../chem-y11-m1-v17/parts';
import {PART, sn, sp} from './common';
import type {NT} from './common';

export * from '../chem-y11-m1-v17/parts';

export const AMB_F = '#fdf0d8', AMB_S2 = '#d18f1f';
export const TEAL_T2 = '#0b6d66', TEAL_F = '#e2f3f1', TEAL_S = '#12827b';
export const GOLD_S = '#b08a1e', GOLD_F = '#f8e7a8';
export const NAVY = '#24407a';
export const GREEN_T = '#2f8a5b';
export const RED_T = '#c4362f';

// ---------- nuclide ----------
const aTxt = (n: NT) => `${n.A}${n.m ? 'm' : ''}`;
export const numW = (n: NT, ns: number) => Math.max(tw(aTxt(n), ns, false, 800), tw(sn(n.Z), ns, false, 800));
export const nucW = (n: NT, size: number, ns: number) => numW(n, ns) + size * 0.06 + tw(n.sym, size, false, 800);
/** A nuclide with its left edge at x and the symbol baseline at y. Before symAt the symbol reads "?". */
export const NucT: React.FC<{x: number; y: number; n: NT; size?: number; ns?: number; aAt?: number; zAt?: number; symAt?: number; o?: number; symColor?: string; q?: string}> = ({x, y, n, size = 64, ns = Math.round(size * 0.56), aAt = -1000, zAt = -1000, symAt = -1000, o = 1, symColor = INK, q = '?'}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const nw = numW(n, ns);
	const sx = x + nw + size * 0.06;
	const known = f >= symAt;
	return (
		<g opacity={o}>
			<Sx x={x + nw} y={y - size * 0.6} text={aTxt(n)} size={ns} color={AMB_T} anchor="end" weight={800} at={aAt} />
			<Sx x={x + nw} y={y + ns * 0.18} text={sn(n.Z)} size={ns} color={TEAL_T2} anchor="end" weight={800} at={zAt} />
			{known ? <Sx x={sx} y={y} text={n.sym} size={size} color={symColor} weight={800} at={symAt} /> : <Sx x={sx + tw(n.sym, size, false, 800) / 2} y={y} text={q} size={size} color={RED_T} anchor="middle" weight={800} at={-1000} />}
		</g>
	);
};

// ---------- equation strip ----------
export type Term = {k: 'n'; n: NT; aAt?: number; zAt?: number; symAt?: number; coef?: string; at?: number; q?: string} | {k: 't'; t: string; color?: string; at?: number};
const termW = (t: Term, size: number, ns: number) => (t.k === 'n' ? nucW(t.n, size, ns) + (t.coef ? tw(t.coef + ' ', size, false, 800) : 0) : tw(t.t, size, false, 800));
/** Left edges and widths of each term (x0 = left of the strip). */
export const eqLayout = (terms: Term[], size: number, ns: number, x0: number) => {
	const gap = size * 0.34;
	let x = x0;
	const out = terms.map(t => { const w = termW(t, size, ns); const r = {x, w}; x += w + gap; return r; });
	return {pos: out, W: x - gap - x0};
};
export const eqW = (terms: Term[], size: number, ns = Math.round(size * 0.56)) => eqLayout(terms, size, ns, 0).W;
export const EqStrip: React.FC<{x: number; y: number; terms: Term[]; size?: number; ns?: number; at?: number; out?: number; o?: number; frameAt?: number; anchor?: 'start' | 'middle'}> = ({x, y, terms, size = 64, ns = Math.round(size * 0.56), at = -1000, out, o = 1, frameAt, anchor = 'start'}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.005) return null;
	const W0 = eqLayout(terms, size, ns, 0).W;
	const x0 = anchor === 'middle' ? x - W0 / 2 : x;
	const {pos, W} = eqLayout(terms, size, ns, x0);
	const fr = frameAt === undefined ? 0 : prog(f, frameAt, 12);
	return (
		<g opacity={v}>
			{fr > 0.005 ? <rect x={x0 - 26} y={y - size * 1.22} width={W + 52 + 56} height={size * 1.7} rx={16} fill="none" stroke={INK} strokeWidth={5} opacity={fr} /> : null}
			{frameAt !== undefined ? <TickMark x={x0 + W + 44} y={y - size * 0.4} at={frameAt + 6} s={1.3} color={GREEN} /> : null}
			{terms.map((t, i) => {
				const p = pos[i];
				if (t.k === 't') return <Sx key={i} x={p.x} y={y} text={t.t} size={size} color={t.color ?? INK} weight={800} at={t.at ?? -1000} />;
				const cw = t.coef ? tw(t.coef + ' ', size, false, 800) : 0;
				return (
					<g key={i} opacity={prog(f, t.at ?? -1000, 12)}>
						{t.coef ? <Sx x={p.x} y={y} text={t.coef} size={size} color={TEAL_T2} weight={800} at={-1000} /> : null}
						<NucT x={p.x + cw} y={y} n={t.n} size={size} ns={ns} aAt={t.aAt} zAt={t.zAt} symAt={t.symAt} q={t.q} />
					</g>
				);
			})}
		</g>
	);
};
/** Centre x of term i (for pen marks). */
export const termCX = (terms: Term[], i: number, size: number, x0: number, ns = Math.round(size * 0.56)) => { const p = eqLayout(terms, size, ns, x0).pos[i]; return p.x + p.w / 2; };
export const N = (n: NT, o: Partial<Extract<Term, {k: 'n'}>> = {}): Term => ({k: 'n', n, ...o});
export const T = (t: string, o: Partial<Extract<Term, {k: 't'}>> = {}): Term => ({k: 't', t, ...o});
export const ARROW = T('→'), PLUS = T('+'), GAMMA = T('γ', {color: '#5b2aa8'});

// ---------- balance rows ----------
export type Step = {at: number; segs: {t: string; c?: string}[]};
export const BRow: React.FC<{x: number; y: number; w: number; h?: number; kind: 'top' | 'bot'; steps: Step[]; tick?: number; at?: number; out?: number; o?: number; size?: number; lw?: number; label?: string}> = ({x, y, w, h = 86, kind, steps, tick, at = -1000, out, o = 1, size = 52, lw = 300, label}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.005) return null;
	const top = kind === 'top';
	const ink = top ? AMB_T : TEAL_T2, fill = top ? AMB_F : TEAL_F, stroke = top ? AMB_S2 : TEAL_S;
	const lab = label ?? (top ? 'top: nucleons' : 'bottom: charge');
	return (
		<g opacity={v}>
			<rect x={x} y={y} width={w} height={h} rx={16} fill={fill} stroke={stroke} strokeWidth={4} />
			<Sx x={x + 22} y={y + h / 2 + 12} text={lab} size={34} color={ink} weight={800} at={-1000} />
			{steps.map((s, i) => {
				const nx = steps[i + 1]?.at;
				const sv = vis(f, s.at, nx, 10);
				if (sv <= 0.005) return null;
				let xx = x + lw;
				return (
					<g key={i} opacity={sv}>
						{s.segs.map((g, k) => {
							const x1 = xx;
							xx += tw(g.t, size, false, 800);
							return <Sx key={k} x={x1} y={y + h / 2 + size * 0.36} text={g.t} size={size} color={g.c ?? ink} weight={800} at={-1000} />;
						})}
					</g>
				);
			})}
			{tick !== undefined ? <TickMark x={x + w - 44} y={y + h / 2} at={tick} s={1.4} color={GREEN} /> : null}
		</g>
	);
};
export const RED_SEG = (t: string) => ({t, c: RED_T});

// ---------- the nucleus counter ----------
export type CState = {at: number; A: number; Z: number; p: number; n: number; name: string; m?: boolean};
/** Index of the state current at frame f. */
export const stateAt = (states: CState[], f: number) => { let k = 0; states.forEach((s, i) => { if (f >= s.at) k = i; }); return k; };
export const Counter: React.FC<{cx: number; cy: number; R: number; states: CState[]; same?: number[]; o?: number; rw?: number; glow?: number}> = ({cx, cy, R, states, same = [], o = 1, rw = 430, glow = 0}) => {
	const f = useCurrentFrame();
	if (o <= 0.005) return null;
	const k = stateAt(states, f), s = states[k], prev = states[Math.max(0, k - 1)];
	const r = rFor(states[0].p + states[0].n, R);
	const pop = (changed: boolean) => (changed ? 1 + 0.16 * Math.sin(Math.PI * clamp01((f - s.at) / 14)) : 1);
	const sameP = same.reduce((a, t) => Math.max(a, vis(f, t, t + 50, 8)), 0);
	const rx = cx - rw / 2, ry = cy + R + 40;
	const box = (yy: number, label: string, val: string, ink: string, stroke: string, fill: string, changed: boolean) => {
		const vx = rx + rw - 30;
		const sc = pop(changed);
		return (
			<g>
				<rect x={rx} y={yy} width={rw} height={78} rx={14} fill={fill} stroke={stroke} strokeWidth={4} />
				<Sx x={rx + 18} y={yy + 50} text={label} size={32} color={ink} weight={800} at={-1000} />
				<g transform={`translate(${vx},${yy + 40}) scale(${sc}) translate(${-vx},${-(yy + 40)})`}>
					<Sx x={vx} y={yy + 58} text={val} size={52} color={ink} anchor="end" weight={800} at={-1000} />
				</g>
			</g>
		);
	};
	return (
		<g opacity={o}>
			<Sx x={cx} y={cy - R - 34} text={`${s.name} (model)`} size={36} color={INK} anchor="middle" weight={800} at={-1000} />
			<Nuc cx={cx} cy={cy} p={s.p} n={s.n} r={r} glow={glow} />
			{box(ry, 'nucleons (top)', `${s.A}`, AMB_T, AMB_S2, AMB_F, k > 0 && s.A !== prev.A)}
			{box(ry + 92, 'charge (bottom)', sp(s.Z), TEAL_T2, TEAL_S, TEAL_F, k > 0 && s.Z !== prev.Z)}
			{sameP > 0.005 ? <g opacity={sameP}>
				<Sx x={rx + rw + 18} y={ry + 54} text="same" size={36} color={AMB_T} hand weight={700} at={-1000} />
				<Sx x={rx + rw + 18} y={ry + 146} text="same" size={36} color={TEAL_T2} hand weight={700} at={-1000} />
			</g> : null}
		</g>
	);
};

// ---------- element strip ----------
export const ElStrip: React.FC<{x: number; y: number; items: [number, string][]; bw?: number; bh?: number; ptr?: [number, number][]; lit?: [number, number][]; at?: number; out?: number; o?: number; ptrBelow?: boolean}> = ({x, y, items, bw = 132, bh = 112, ptr = [], lit = [], at = -1000, out, o = 1, ptrBelow = false}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, out, 12) * o;
	if (v <= 0.005) return null;
	const gap = 10;
	const idx = (z: number) => items.findIndex(it => it[0] === z);
	const bx = (i: number) => x + i * (bw + gap);
	// pointer: slides between keyed boxes over 16 frames
	let px = -1, cur = -1;
	ptr.forEach(([t, z], i) => {
		if (f < t) return;
		const from = i > 0 ? idx(ptr[i - 1][1]) : idx(z);
		const u = smooth(clamp01((f - t) / 16));
		px = lerp(bx(from), bx(idx(z)), u) + bw / 2;
		cur = u >= 1 ? z : -1;
	});
	const litSet = new Set(lit.filter(([t]) => f >= t).map(([, z]) => z));
	if (cur >= 0) litSet.add(cur);
	const py = ptrBelow ? y + bh + 14 : y - 14;
	return (
		<g opacity={v}>
			{items.map(([z, s], i) => {
				const on = litSet.has(z);
				return (
					<g key={z}>
						<rect x={bx(i)} y={y} width={bw} height={bh} rx={10} fill={on ? GOLD_F : PAPER} stroke={on ? GOLD_S : INK} strokeWidth={on ? 6 : 3.5} />
						<Sx x={bx(i) + 12} y={y + 34} text={`${z}`} size={30} color={TEAL_T2} weight={800} at={-1000} />
						<Sx x={bx(i) + bw / 2} y={y + bh - 20} text={s} size={52} color={INK} anchor="middle" weight={800} at={-1000} />
					</g>
				);
			})}
			{px >= 0 ? <path d={ptrBelow ? `M${px - 20},${py + 26} L${px},${py} L${px + 20},${py + 26} Z` : `M${px - 20},${py - 26} L${px},${py} L${px + 20},${py - 26} Z`} fill={GOLD_S} stroke={INK} strokeWidth={2.5} /> : null}
		</g>
	);
};
export const elStripW = (n: number, bw = 132) => n * bw + (n - 1) * 10;
export const elBoxCX = (x: number, i: number, bw = 132) => x + i * (bw + 10) + bw / 2;

// ---------- particle reference strip ----------
export type PKey = 'alpha' | 'beta' | 'gamma' | 'neutron' | 'proton';
export const PNAME: Record<PKey, string> = {alpha: 'α', beta: 'β', gamma: 'γ', neutron: 'n', proton: 'p'};
export const RefStrip: React.FC<{x?: number; y?: number; hi?: Partial<Record<PKey, number>>; o?: number; at?: number}> = ({x = 96, y = 918, hi = {}, o = 1, at = -1000}) => {
	const f = useCurrentFrame();
	const v = vis(f, at, undefined, 12) * o;
	if (v <= 0.005) return null;
	const size = 46, ns = 28;
	const keys: PKey[] = ['alpha', 'beta', 'gamma', 'neutron', 'proton'];
	const items = keys.map(k => ({k, n: k === 'gamma' ? null : PART[k as Exclude<PKey, 'gamma'>]}));
	let xx = x + 190;
	return (
		<g opacity={v}>
			<rect x={x} y={y - 62} width={1728} height={86} rx={16} fill={PAPER} stroke={INK} strokeWidth={3} />
			<Sx x={x + 22} y={y - 4} text="particles" size={32} color={INK} weight={800} at={-1000} />
			{items.map(({k, n}) => {
				const x0 = xx;
				const lw = tw(PNAME[k] + ' ', 40, false, 800);
				const w = lw + (n ? nucW(n, size, ns) : 0);
				xx += w + 120;
				const h = hi[k] === undefined ? 0 : prog(f, hi[k] as number, 10);
				return (
					<g key={k}>
						{h > 0.005 ? <rect x={x0 - 14} y={y - 56} width={w + 28} height={74} rx={12} fill={GOLD_F} stroke={GOLD_S} strokeWidth={4} opacity={h} /> : null}
						<Sx x={x0} y={y} text={PNAME[k]} size={40} color={INK} weight={800} at={-1000} />
						{n ? <NucT x={x0 + lw} y={y} n={n} size={size} ns={ns} /> : null}
					</g>
				);
			})}
		</g>
	);
};

// ---------- particles ----------
export const NeutronDot: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 16, o = 1}) => (o <= 0.005 ? null : <circle cx={x} cy={y} r={r} fill={N_SLATE} stroke={N_INK} strokeWidth={3} opacity={o} />);
export const ProtonDot: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 16, o = 1}) => (o <= 0.005 ? null : (
	<g opacity={o}>
		<circle cx={x} cy={y} r={r} fill={P_RED} stroke={P_INK} strokeWidth={3} />
		<Sx x={x} y={y + r * 0.42} text="+" size={r * 1.3} color="#fff" anchor="middle" weight={800} at={-1000} />
	</g>
));

// ---------- shell atom ----------
/** A shell-model atom: nucleus disc with its proton count, rings with electrons (outer electron k can be moved). */
export const ShellAtom: React.FC<{cx: number; cy: number; R: number; shells: number[]; label: string; o?: number; move?: {k: number; to: [number, number]; p: number}}> = ({cx, cy, R, shells, label, o = 1, move}) => {
	if (o <= 0.005) return null;
	const nr = R * 0.26;
	const rs = shells.map((_, i) => nr + 16 + ((R - nr - 16) * (i + 1)) / shells.length);
	const dots: React.ReactNode[] = [];
	shells.forEach((n, i) => {
		for (let j = 0; j < n; j++) {
			const a = -Math.PI / 2 + (j * 2 * Math.PI) / n + i * 0.3;
			let x = cx + rs[i] * Math.cos(a), y = cy + rs[i] * Math.sin(a);
			const isOuter = i === shells.length - 1;
			if (move && isOuter && j === move.k) { x = lerp(x, move.to[0], move.p); y = lerp(y, move.to[1], move.p); }
			dots.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={11} fill="#2f6fd0" stroke="#1f4f9e" strokeWidth={2.5} />);
		}
	});
	return (
		<g opacity={o}>
			{rs.map((r, i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={3} />)}
			<circle cx={cx} cy={cy} r={nr} fill="#f6c9c2" stroke={P_INK} strokeWidth={4} />
			<Sx x={cx} y={cy + nr * 0.3} text={label} size={Math.max(28, nr * 0.8)} color={P_INK} anchor="middle" weight={800} at={-1000} />
			{dots}
		</g>
	);
};
export const shellR = (R: number, shells: number, i: number) => { const nr = R * 0.26; return nr + 16 + ((R - nr - 16) * (i + 1)) / shells; };

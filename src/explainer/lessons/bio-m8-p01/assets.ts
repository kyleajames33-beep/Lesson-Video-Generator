// P8-01 Biology plates. Natural sizes and alpha boxes (PIL, alpha > 20) measured 1 Dec 2026 from the files in
// public/assets/, each inspected on a paper board with a 100 px grid. Feature points are natural pixels read off the
// gridded views. All plates scale uniformly (never stretched). Coded: readouts, the clock, heat arrows, the still-air
// magnifier, water tints and the cylinder tilt, the wrap wipe, the lid and probe drop-in, the table, graph, brackets,
// cards, the puddle and the countdown. No people, hands or faces.
import type {PB} from '../bio-m8-g01/board';

const N2: [number, number] = [2000, 2000];
const mk = (f: string, box: [number, number, number, number], nat: [number, number] = N2): PB => ({src: 'assets/' + f, nat, box});

export const PL = {
	koala: mk('biology/m5x-koala-v1.png', [235, 219, 1770, 1774]),
	seal: mk('biology/b2-seal-and-pup-v1.png', [239, 342, 1638, 1025], [1856, 1344]),
	bare: mk('biology/m8-flask-bare-v1.png', [605, 240, 1681, 1713]),
	wrap: mk('biology/m8-flask-wrapped-v1.png', [584, 240, 1682, 1720]),
	sun: mk('biology/m8-sun-v1.png', [160, 172, 1839, 1827]),
	heater: mk('biology/m8-heater-thermostat-v1.png', [405, 221, 1593, 1779]),
	cyl: mk('chemistry/m6-measuring-cylinder-v1.png', [738, 201, 1261, 1799]),
	watch: mk('chemistry/c8-stopwatch-v1.png', [136, 179, 1228, 1620], [1367, 1800]),
	beaker: mk('chemistry/m6-beaker-v1.png', [278, 164, 1768, 1883], [2048, 2048]),
	conical: mk('chemistry/m6-conical-flask-v1.png', [466, 164, 1582, 1883], [2048, 2048]),
};

/** The matched flask pair share one 2000 x 2000 canvas (same flask, lid, probe, cable and water level). Natural pixels. */
export const FL = {
	base: [1000, 1715] as [number, number],
	lidY: [515, 598] as [number, number],
	lidX: [712, 1288] as [number, number],
	probeTop: 412,
	tip: [1000, 1388] as [number, number],
	water: 1092,
	neck: {x0: 857, x1: 1143, top: 600, bot: 860},
	/** Body side lines (left side; the right mirrors about x 1000). */
	side: [[849, 880], [607, 1520]] as [number, number][],
	wool: {top: 912, bot: 1750, x0: 600, x1: 1400},
	connector: [1688, 596] as [number, number],
	cableTop: 240,
	/** Inner glass at a natural height (half width), for the coded water tint. */
	innerHalf: (v: number) => (v < 860 ? 131 : v < 1520 ? 131 + (v - 860) * 0.393 : v < 1600 ? 390 : v < 1690 ? 390 - (v - 1600) * 2.2 : 190),
	/** Fur sample point on the koala plate (back and flank). */
	fur: [760, 1010] as [number, number],
	/** A wool sample point on the wrapped plate. */
	woolPt: [830, 1290] as [number, number],
};
/** Measuring cylinder: spout lip, inner bore and the floor (natural). */
export const CYL = {lip: [822, 235] as [number, number], bore: [892, 1108] as [number, number], top: 300, floor: 1630, base: [1000, 1795] as [number, number]};
/** Beaker inner (natural, 2048 canvas): rim, floor and walls. */
export const BKR = {x0: 452, x1: 1672, rim: 420, floor: 1580};
export const WATCH_HUB: [number, number] = [680, 1050];
export const ASSETS_M8P01B: string[] = Object.values(PL).map(p => p.src);

// Y11 Chem M1 V19 plates (see common.ts): salt on a watch glass, the rusty nail, magnesium ribbon and the two copper
// oxides. Shell atoms, ion cards, the ion counter, the group outline, tiles and formula cards are coded. V18's final
// frame (the opening) uses no plates.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

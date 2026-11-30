// Y11 Chem M2 V07 plates (see common.ts): magnesium ribbon, oxide dish, open crucible, top-pan balance, white-powder
// crucible, gas jar, aluminium sample and copper foil. The bridge and its icon, particles, element tiles, rows,
// conservation bars, the mass slider, question cards, countdowns and key notes are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

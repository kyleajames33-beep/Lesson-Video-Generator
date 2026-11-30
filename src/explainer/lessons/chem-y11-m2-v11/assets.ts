// Y11 Chem M2 V11 plates (see common.ts): the clear beaker of solution, the top-pan balance, the clear bottle, the bulb
// pipette, the volumetric flask, the glass of water, and the Module 1 evaporating-basin set (empty, on the hotplate,
// nearly dry, dry salt). Ions, the ladder, tiles, grids, bars and cards are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

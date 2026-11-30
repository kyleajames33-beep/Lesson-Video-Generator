// Y11 Chem M2 V13 plates (see common.ts): the volumetric flask, the bulb pipette with filler, the beaker, wash bottle,
// dropper, safety glasses, the clear beaker of solution, the clear sample bottle and the glass of water (the cordial
// comparison). Dots, liquids, the dilution box, cards and rows are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

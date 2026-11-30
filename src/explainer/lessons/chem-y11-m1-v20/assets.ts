// Y11 Chem M1 V20 plates (see common.ts): the red and black copper oxides, the rusty nail, salt on a watch glass, lead
// dioxide and copper(II) chloride crystals. Gates, cards, dials, counters, tiles and molecule sketches are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

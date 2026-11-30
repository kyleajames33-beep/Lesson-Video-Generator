// Y11 Chem M2 V05 plates (see common.ts): the white-powder crucible, the vinegar bottle, the top-pan balance and the
// open crucible over a burner. Mass bars, particle counters, element tiles, the count slider, the method strip, the
// share bars, molecule cards, the equation and chips of the final frame, question cards, countdowns and key notes are
// coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

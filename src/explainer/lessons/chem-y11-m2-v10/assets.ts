// Y11 Chem M2 V10 plates (see common.ts): the spent plugged flask, the clear beaker of solution, the empty beaker, the
// bulb pipette (stood upright by code), the volumetric flask, the calcium chloride sample, the clear bottle, the salt
// watch glass and (for the ws-v07 stand-in opening) the top-pan balance. Windows, units, bars and cards are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

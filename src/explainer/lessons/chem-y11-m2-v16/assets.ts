// Y11 Chem M2 V16 plates (see common.ts): the gas jar (v1, the jars of v15's final frame; v2 on attempt 1), the
// syringe barrel and plunger, the painted thermometer thumbnail, the Bunsen burner. Gas particles (particle-box runs),
// cubes, blocks, rows and cards are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

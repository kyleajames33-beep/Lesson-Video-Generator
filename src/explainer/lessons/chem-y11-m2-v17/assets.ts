// Y11 Chem M2 V17 plates (see common.ts): the syringe barrel and plunger, the thermometer, the data logger, the gas
// pressure sensor, the beaker of water on a hotplate. Gas particles (particle-box runs), tube, cable, clamp, graphs,
// tables, rows and cards are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

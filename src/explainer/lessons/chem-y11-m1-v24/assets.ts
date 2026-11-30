// Y11 Chem M1 V24 plates (see common.ts): the bent copper wire, the coins, aluminium block and foil, the sterling
// spoon, the pencil, the diamond and the quartz crystal; V22's battery holder, unlit and lit lamp and cleaved halite
// (read-only constants). V23's frozen final frame (scene 1) brings V23's assets. The electron-sea lattice, lenses,
// switch, sliders, melting bars and salt inset are coded.
import {PLATES} from './common';
import {BATT, CLEAVED, LAMP, LAMP_LIT} from '../chem-y11-m1-v22/common';
import {ASSETS as V23_ASSETS} from '../chem-y11-m1-v23/assets';

export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), BATT.src, CLEAVED.src, LAMP.src, LAMP_LIT.src, ...V23_ASSETS])];

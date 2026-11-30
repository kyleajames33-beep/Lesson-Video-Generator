// Y11 Chem M1 V23 plates (see common.ts): dry ice, the beaker of water, sulfur, silicon, red phosphorus and the bent
// copper wire. V22's frozen final frame (scene 1) brings V22's assets. The 3D models, adder, stepper, Lewis panel and
// shape table are coded.
import {PLATES} from './common';
import {ASSETS as V22_ASSETS} from '../chem-y11-m1-v22/assets';

export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), ...V22_ASSETS])];

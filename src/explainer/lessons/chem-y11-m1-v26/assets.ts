// Y11 Chem M1 V26 plates (see common.ts): the beaker of water, the Bunsen burner, the gas jar, the camping gas burner,
// the salt solution beaker, the oil and water tube and the iodine, hexane and water tube. V25's frozen final frame
// (scene 1) brings no plates. Every molecule, cloud, strip, slider, card and checklist is coded.
import {PLATES} from './common';
import {ASSETS as V25_ASSETS} from '../chem-y11-m1-v25/assets';

export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), ...V25_ASSETS])];

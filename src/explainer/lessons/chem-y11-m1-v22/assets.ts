// Y11 Chem M1 V22 plates (see common.ts): the halite crystal and its cleaved pieces, the dry and solution conductivity
// beakers, the battery holder, the unlit and lit filament lamp and calcium chloride on a watch glass. V21's frozen final
// frame (scene 1) brings the salt jar. The lattice, cross-section, thermometer, crucible, bubbles, ions and water
// molecules are coded.
import {PLATES} from './common';
import {ASSETS as V21_ASSETS} from '../chem-y11-m1-v21/assets';

export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), ...V21_ASSETS])];

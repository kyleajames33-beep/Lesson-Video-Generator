// Y11 Chem M2 V15 plates (see common.ts): the clear sample bottle, the empty and settled beakers, the silver nitrate
// dropper bottle, the filter funnel pair, the wash bottle, the drying oven, the desiccator, the analytical balance with
// its watch glass, safety glasses, the amber waste bottle, the AgCl tube and the gas jar. Ions, cloud, slider, trays,
// rows, cards and the lens contents are coded.
import {PLATES} from './common';
import {ASSETS as ASSETS14} from '../chem-y11-m2-v14/assets';

// chem-y11-m2-v14's plates are included for its final frame (scene 1 opens on it).
export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), ...ASSETS14])];

// Y11 Chem M2 V14 plates (see common.ts): the burette on its stand, the conical flask, the white tile, the aligned methyl
// orange trio, the burette meniscus close-up, the dropper bottle, the clear sample bottle, the beaker, the bulb pipette,
// the volumetric flask, the wash bottle, the balance with a watch glass, and the clear dropper. Tokens, liquids, drops,
// the bridge strip, cards and rows are coded.
import {PLATES} from './common';
import {DROPPER, FUNNEL} from '../chem-y11-m2-v12/common';

export const ASSETS: string[] = [...new Set([...PLATES, DROPPER, FUNNEL].map(p => p.src))];

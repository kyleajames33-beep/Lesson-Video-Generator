// Y11 Chem M1 V27 plates (see common.ts): the salt solution beaker, the oil and water tube, the iodine and the salt
// hexane tubes, the paraffin candle, the sugar bowl and the empty beaker; the handoff's balance plate comes from
// chem-y11-m2-v01 (its opening frame is this video's final frame). Ions, water, chains, the ledger and bars are coded.
import {PLATES} from './common';
import {BAL} from '../chem-y11-m2-v01/common';
import {ASSETS as V26_ASSETS} from '../chem-y11-m1-v26/assets';

export const ASSETS: string[] = [...new Set([...PLATES.map(p => p.src), BAL.src, ...V26_ASSETS])];

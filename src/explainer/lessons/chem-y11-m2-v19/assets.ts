// Y11 Chem M2 V19 plates (see common.ts): the syringe barrel and plunger, the thermometer, the weather balloon, the
// fizzing flask with bung and delivery tube, the round flask. Gas particles (particle-box runs), law cards, sliders,
// equations, covers, units strip, calculation rows, altitude strip, tube and wisps are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

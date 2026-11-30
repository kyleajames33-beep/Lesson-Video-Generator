// Y11 Chem M2 V20 plates (see common.ts): the syringe barrel and plunger, the thermometer, the four bunged-flask states
// (acid, chips, fizzing, spent), the earlier plugged flask (thumbnail), the upturned burette, the marble chips in
// acid, the opened sparkling-water bottle, the aluminium in acid and the peroxide flask (question pictures). Tube,
// wisps, queue window, graph, table, readouts, barometer, rows, bars, route boxes and bubbles are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

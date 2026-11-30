// Y11 Chem M2 V08 plates (see common.ts): ribbon, oxide dish, gas jars, balance, sodium, the marble-chip flask (still and fizzing),
// aluminium, sulfur and the Bunsen burner. Runs meters, ball molecules, the bridge icon, rows,
// conservation bars, the oxygen slider, question cards, countdowns and key notes are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

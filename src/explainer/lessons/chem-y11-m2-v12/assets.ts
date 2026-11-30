// Y11 Chem M2 V12 plates (see common.ts): the top-pan balance (the opening, from V11's final frame), the analytical
// balance with its weighing beaker, the same balance with a watch glass, the beaker, wash bottle, funnel, volumetric
// flask, dropper, measuring cylinder, bulb pipette with filler, drying oven and desiccator. Ions, pellets, liquids,
// streams, the neck close-up, the gauge, cards and rows are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

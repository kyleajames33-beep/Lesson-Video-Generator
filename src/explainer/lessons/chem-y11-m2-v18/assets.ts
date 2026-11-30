// Y11 Chem M2 V18 plates (see common.ts): the syringe barrel and plunger, the thermometer, the beaker of water on a
// hotplate (its painted cover clipped away in code), the data logger, the gas pressure sensor, the empty conical flask
// and its rubber stopper, the pressure vessel. Gas particles (particle-box runs), clamp, water tint, stirring rod, tube,
// cable, graphs, scales, tables, rows and cards are coded. The design's optional y11c-syringe-water-bath-v1.png does
// not exist; the composite rig is used (design open decision 3).
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

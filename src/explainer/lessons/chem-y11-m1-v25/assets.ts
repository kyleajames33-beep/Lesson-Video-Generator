// Y11 Chem M1 V25 plates (see common.ts): the pencil, the diamond, the quartz crystal, dry ice and the silicon carbide
// cutting disc. Every structure (diamond, graphite, SiO2, SiC, C60, CO2, water, methane), the Mohs bar, the property
// table, the sliders, the glass pane and the boiling point strip are coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

// Y11 Chem M1 V18 plates (see common.ts; V17's set): the uranium ore, the smoke alarm, the lead-shielded vial, the gamma
// source pot (cobalt-60) and the gum tree. Nuclei, particles, equations, balance rows, element strips, tables and shell
// atoms are coded. V17's final frame (the opening) adds V17's own plates only if its handoff uses them (it does not).
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

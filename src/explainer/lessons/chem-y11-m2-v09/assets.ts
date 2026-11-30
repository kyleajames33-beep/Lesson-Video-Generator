// Y11 Chem M2 V09 plates (see common.ts): the top-pan balance, the three plugged-flask states, the chips and powder
// watch glasses (left glass only, masked by code), the open beaker of marble chips in acid, the bicarbonate and vinegar
// beaker, the green copper carbonate crucible, and chem-y11-m2-v01's clear, precipitate and empty beakers. The opening
// stand-in for chem-y11-m2-v08's final frame draws its small bridge in code. Everything else is coded.
import {PLATES} from './common';

export const ASSETS: string[] = [...new Set(PLATES.map(p => p.src))];

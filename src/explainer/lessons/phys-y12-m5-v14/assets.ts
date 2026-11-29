// Plates used by phys-y12-m5-v14, drawn at native aspect only: the rear-view car (the banked cross-section, the
// panels and the exam pictures), the top-view car (the handoff), the box as the block (the ramp), and last time's
// pendulum plates (the opening frame's corner pendulum is coded; the plates load with the circular set).
import {CIRCULAR_PLATES} from '../../physics/circular/road-cone';
import {BOX_SRC} from './parts';

export const ASSETS: string[] = [...new Set([...CIRCULAR_PLATES, BOX_SRC])];

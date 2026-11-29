import {C, mixHex} from '../design/tokens';
import {lightness} from '../three/choreography';

/** Primary text colour follows the dark→light journey. */
export const ink = (f: number) => mixHex(C.ivory, C.void, lightness(f));
export const inkSoft = (f: number) => mixHex(C.mineral, C.graphite, lightness(f));

/** Hard switch between the two S06 narration lines (frame 2078): text is
 * ivory while the ground is dark, void once it has turned light. */
export const inkHard = (f: number) => (f < 2078 ? C.ivory : C.void);

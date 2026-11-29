import {C, mixHex} from '../design/tokens';
import {lightness} from '../three/choreography';

/** Primary text colour follows the dark→light journey. */
export const ink = (f: number) => mixHex(C.ivory, C.void, lightness(f));
export const inkSoft = (f: number) => mixHex(C.mineral, C.graphite, lightness(f));

import data from './timeline.json';

export type SceneId =
  | 'S01' | 'S02' | 'S03'
  | 'S04A' | 'S04B' | 'S04C' | 'S04D' | 'S04E' | 'S04F'
  | 'S05' | 'S06' | 'S07' | 'S08';

export const FPS = data.fps;
export const WIDTH = data.width;
export const HEIGHT = data.height;
export const DURATION = data.durationInFrames;

export const SCENES = data.scenes as {id: SceneId; name: string; from: number; to: number}[];

export const scene = (id: SceneId) => {
  const s = SCENES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown scene ${id}`);
  return s;
};

/** Frame where scene starts. */
export const at = (id: SceneId) => scene(id).from;
/** Frame where scene ends (exclusive). */
export const end = (id: SceneId) => scene(id).to;

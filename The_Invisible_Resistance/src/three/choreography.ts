/**
 * THE CHOREOGRAPHY — every 3D state as a pure function of the frame.
 *
 * Actors (World.tsx) and the DOM typography layer both read from here, so a
 * label projected onto an object can never drift from that object.
 */
import * as THREE from 'three';
import {C, mixHex} from '../design/tokens';
import {E, clamp, hash1, lerp, p, smoothNoise1, springAt} from '../motion/ease';
import {LOOP, loopLocal} from './geometry';

export const CORE_R = 0.3;
export const ASPECT = 1080 / 1920;

type V3 = [number, number, number];
const v3lerp = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/* ------------------------------------------------------------------ camera */

interface CamKey {
  f: number;
  pos: V3;
  tgt: V3;
  fov: number;
  cut?: boolean; // hard cut into this key (no interpolation from previous)
  ease?: (t: number) => number;
}

const CAM: CamKey[] = [
  {f: 0, pos: [0.35, 0.9, 17.5], tgt: [0, 0.62, 0], fov: 28},
  {f: 150, pos: [0.12, 0.8, 13.6], tgt: [0, 0.6, 0], fov: 28, ease: E.inOutSine},
  {f: 180, pos: [-0.55, 2.35, 2.6], tgt: [-0.68, 2.45, 0], fov: 28, ease: E.inCubic},
  // S02 — match cut: from rock surface to the top face of a data block.
  {f: 180, pos: [0.15, 0.57, 2.4], tgt: [0.15, 0.57, 0], fov: 14, cut: true},
  {f: 236, pos: [0, -3.4, 30], tgt: [0, -0.05, 0], fov: 14, ease: E.outQuint},
  {f: 530, pos: [0, -3.1, 29.2], tgt: [0, -0.05, 0], fov: 14, ease: E.inOutSine},
  // S03 — tilt up out of the data into the sculptural space.
  {f: 610, pos: [0, 0.15, 14], tgt: [0, 0.3, 0], fov: 30, ease: E.inOutCubic},
  {f: 770, pos: [0.25, 0.2, 13.2], tgt: [0, 0.3, 0], fov: 30, ease: E.inOutSine},
  // S04
  {f: 800, pos: [0, 0.05, 13], tgt: [0, 0.2, 0], fov: 30},
  {f: 870, pos: [0.45, 0.15, 12.6], tgt: [0.32, 0.3, 0], fov: 30, ease: E.inOutSine},
  {f: 905, pos: [0, 0.05, 12.6], tgt: [0, 0.22, 0], fov: 30},
  {f: 1015, pos: [0, 0.05, 12.9], tgt: [0, 0.22, 0], fov: 30, ease: E.inOutSine},
  {f: 1140, pos: [0, 0.05, 13.4], tgt: [0, 0.22, 0], fov: 30, ease: E.inOutSine},
  {f: 1232, pos: [0, 0.05, 12.2], tgt: [0, 0.24, 0], fov: 25, ease: E.inCubic},
  {f: 1262, pos: [0, 0.05, 13], tgt: [0, 0.22, 0], fov: 30, ease: E.outCubic},
  {f: 1300, pos: [0, 7.4, 8.2], tgt: [0, -0.55, 0.25], fov: 30, ease: E.inOutCubic},
  {f: 1385, pos: [0.55, 7.9, 7.4], tgt: [0, -0.55, 0.1], fov: 30, ease: E.inOutSine},
  {f: 1478, pos: [-0.3, 7.0, 8.4], tgt: [0, -0.5, 0.1], fov: 30, ease: E.inOutSine},
  // S05 — rise with the loop into a frontal, near-technical view.
  {f: 1545, pos: [0, -0.5, 13.6], tgt: [0, 0.2, 0], fov: 30, ease: E.inOutCubic},
  {f: 1730, pos: [0.25, -0.4, 13.4], tgt: [0, 0.22, 0], fov: 30, ease: E.inOutSine},
  {f: 1920, pos: [-0.15, -0.35, 13.2], tgt: [0, 0.22, 0], fov: 30, ease: E.inOutSine},
  // S06 — slow. Lift gaze upward along the opening path.
  {f: 2160, pos: [0, 0.6, 13.8], tgt: [0, 0.8, 0], fov: 30, ease: E.inOutSine},
  {f: 2400, pos: [0, 0.55, 13.6], tgt: [0, 0.8, 0], fov: 30, ease: E.inOutSine},
  {f: 2700, pos: [0, 0.6, 13.1], tgt: [0, 0.82, 0], fov: 30, ease: E.outCubic},
];

export interface CamState {pos: V3; tgt: V3; fov: number}

export const camAt = (f: number): CamState => {
  let i = 0;
  while (i < CAM.length - 1 && CAM[i + 1].f <= f) i++;
  const a = CAM[i];
  const b = CAM[i + 1];
  if (!b || f <= a.f) return {pos: a.pos, tgt: a.tgt, fov: a.fov};
  if (b.cut) return {pos: a.pos, tgt: a.tgt, fov: a.fov};
  const t = (b.ease ?? E.inOutCubic)(clamp((f - a.f) / (b.f - a.f)));
  return {pos: v3lerp(a.pos, b.pos, t), tgt: v3lerp(a.tgt, b.tgt, t), fov: lerp(a.fov, b.fov, t)};
};

const _cam = new THREE.PerspectiveCamera(30, ASPECT, 0.1, 200);
export const applyCam = (cam: THREE.PerspectiveCamera, f: number) => {
  const s = camAt(f);
  cam.position.set(...s.pos);
  cam.fov = s.fov;
  cam.aspect = ASPECT;
  cam.near = 0.1;
  cam.far = 200;
  cam.up.set(0, 1, 0);
  cam.lookAt(...s.tgt);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** World → screen pixels (1080×1920) for the DOM typography layer. */
export const project = (f: number, p3: V3): {x: number; y: number} => {
  applyCam(_cam, f);
  const v = new THREE.Vector3(...p3).project(_cam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (-v.y * 0.5 + 0.5) * 1920};
};

/* --------------------------------------------------------- environment */

// Dissolve starts after the first S06 narration line has been read, so no
// text ever sits on a mid-grey background (see inkHard in scenes/ink.ts).
export const bgAt = (f: number) => mixHex(C.void, C.ivory, lightness(f));
export const lightness = (f: number) => p(f, 2030, 2140, E.inOutSine);

export const lightsAt = (f: number) => {
  const L = lightness(f);
  // S02 uses a low raking light so the blocks cast readable shadows.
  const rake = f >= 180 && f < 620 ? 1 - p(f, 560, 615) : 0;
  const keyPos: V3 = v3lerp([-6, 3.4, 2.4], [-6, 3.2, 3.2], rake);
  return {
    keyPos,
    key: lerp(2.7, 3.1, L) * (f > 1140 && f < 1240 ? 1 - 0.3 * p(f, 1170, 1235) : 1),
    rim: lerp(1.8, 0.6, L),
    hemi: lerp(0.05, 0.42, L),
    env: lerp(0.32, 0.5, L),
  };
};

/* ------------------------------------------------------------- the loop */

export interface LoopState {
  visible: boolean;
  rotX: number;
  pos: V3;
  scale: number;
  radius: number;
  depth: number;
  open: number;
  colorT: number; // 0 graphite groove → 1 mineral
  u0: number;
  u1: number;
}

export const loopAt = (f: number): LoopState => {
  const stand = p(f, 1480, 1545, E.inOutCubic);
  const passes = coreU(f);
  const carve = f < 1380 ? clamp(passes) : 1;
  const grooveR = 0.026 + 0.012 * clamp(passes - 0.6, 0, 2.4);
  const open = p(f, 1920, 2150, E.inOutCubic);
  const thin = p(f, 2110, 2230, E.inOutSine);
  return {
    visible: f >= 1288,
    rotX: lerp(-Math.PI / 2, 0, stand),
    pos: v3lerp([0, -0.45, 0.05], [0, 0.45, 0], stand),
    scale: lerp(0.72, 1, stand),
    radius: lerp(lerp(grooveR, 0.075, stand), 0.016, thin),
    depth: lerp(0, 0.25, stand) * (1 - open),
    open,
    colorT: stand,
    u0: lerp(0, 0.47, thin),
    u1: f < 1380 ? Math.max(0.002, carve) : lerp(1, 0.96, thin),
  };
};

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
export const loopWorld = (f: number, u: number, localOffset: V3 = [0, 0, 0]): V3 => {
  const s = loopAt(f);
  const lp = loopLocal(((u % 1) + 1) % 1 || (u > 0 && u % 1 === 0 ? (s.open > 0.5 ? 1 : 0) : 0), s.open, s.depth);
  lp.add(new THREE.Vector3(...localOffset));
  _e.set(s.rotX, 0, 0);
  _q.setFromEuler(_e);
  _m.compose(new THREE.Vector3(...s.pos), _q, new THREE.Vector3(s.scale, s.scale, s.scale));
  lp.applyMatrix4(_m);
  return [lp.x, lp.y, lp.z];
};

/** Stage positions on the loop (fraction of a lap). */
export const STAGE_U = [0.09, 0.25, 0.41, 0.62, 0.86];

/* ------------------------------------------------- core path parameter */

/** Laps travelled along the groove/loop (continuous, monotonic). */
export const coreU = (f: number): number => {
  if (f < 1295) return 0;
  if (f < 1380) return 3 * p(f, 1295, 1380, (t) => E.inOutSine(t) * 0.35 + t * 0.65);
  if (f < 1420) return 3 + 0.9 * p(f, 1380, 1420, E.linear); // corridor helps: fast
  if (f < 1450) return 3.9 + 0.25 * p(f, 1420, 1450, E.outCubic); // blocked, decelerates
  if (f < 1464) return 4.15; // held by the obstacle
  if (f < 1500) return 4.15 + 0.35 * p(f, 1464, 1500, E.inOutSine);
  if (f < 1545) return 4.5 + 0.5 * p(f, 1500, 1545, E.inOutSine);
  // S05 — three laps, each faster (reinforcement). Within a lap the core
  // slows at RASA BERAT and surges after BERTANGGUH (relief).
  const laps: [number, number][] = [[1545, 1695], [1695, 1820], [1820, 1920]];
  for (let i = 0; i < laps.length; i++) {
    const [a, b] = laps[i];
    if (f < b) {
      const s = (f - a) / (b - a);
      const warp = s - 0.045 * Math.sin(2 * Math.PI * (s - 0.18));
      return 5 + i + warp;
    }
  }
  // S06 — loop opens; core keeps moving up the unwinding path and settles.
  return 8 + 0.74 * p(f, 1920, 2190, E.outCubic);
};

/** Which lap of the S05 loop (1-based), or 0 outside it. */
export const lapAt = (f: number) => (f >= 1545 && f < 1920 ? Math.min(3, Math.floor(coreU(f) - 5) + 1) : 0);

/** 0..1 activation of each stage label as the core passes it. */
export const stageActivation = (f: number, k: number) => {
  if (f < 1545 || f > 1935) return 0;
  const u = coreU(f) - 5;
  const frac = ((u % 1) + 1) % 1;
  const d = frac - STAGE_U[k];
  const near = d >= -0.02 && d < 0.16 ? 1 - clamp((d - 0.06) / 0.1) : 0;
  const ramp = d >= -0.02 && d < 0.0 ? (d + 0.02) / 0.02 : 1;
  return near * ramp * (1 - p(f, 1915, 1935));
};

/* ------------------------------------------------------------- the core */

export interface CoreState {pos: V3; scale: V3; visible: boolean; spin: number}

const S01_CORE: V3 = [0.04, 1.76, 0.85];
const S04_CENTER: V3 = [0, 0.25, 0];

export const coreAt = (f: number): CoreState => {
  const breathe = (amp: number) => [smoothNoise1(f / 45) * amp, smoothNoise1(f / 52 + 9) * amp, 0] as V3;
  const spin = f * 0.004;
  // S01 — suspended between fragments, a slow unresolved drift.
  if (f < 180) {
    const b = breathe(0.04);
    return {pos: [S01_CORE[0] + b[0], S01_CORE[1] + b[1], S01_CORE[2]], scale: [1, 1, 1], visible: true, spin};
  }
  // S02 — the core is not part of the data. It stays out of frame.
  if (f < 560) return {pos: [0, 0.16, -3], scale: [0, 0, 0], visible: false, spin};
  // S03 — emerges from the grid, then tries to cross the gap twice.
  if (f < 790) {
    const rise = springAt(f, 560, {freq: 0.9, zeta: 0.9});
    const start: V3 = [0, 0.16, -1.2];
    const home: V3 = [-0.6, 0.52, 0.35];
    let pos = v3lerp(start, home, clamp(rise));
    const attempt = (a: number, b: number, reach: number) => {
      if (f < a || f > b + 30) return 0;
      const push = p(f, a, b, (t) => 1 - Math.pow(1 - t, 2.2)); // decelerating into resistance
      const back = springAt(f, b, {freq: 1.1, zeta: 0.55});
      return reach * push * (1 - clamp(back, 0, 1.3));
    };
    const dx = attempt(625, 678, 0.5) + attempt(705, 742, 0.56);
    pos = [pos[0] + dx, pos[1] + smoothNoise1(f / 30) * 0.02, pos[2]];
    const toCenter = p(f, 765, 800, E.inOutCubic);
    pos = v3lerp(pos, S04_CENTER, toCenter);
    return {pos, scale: [rise, rise, rise].map((x) => clamp(x)) as V3, visible: true, spin};
  }
  // S04A — ATTRACTION: pulled toward the stream on the right.
  if (f < 900) {
    const pull = p(f, 792, 866, (t) => t * t * (3 - 2 * t) * 0.3 + E.inCubic(t) * 0.7);
    const release = springAt(f, 872, {freq: 1.3, zeta: 0.6});
    const k = pull * (1 - clamp(release, 0, 1.25));
    const jitter = smoothNoise1(f / 3.2) * 0.03 * pull;
    return {pos: [S04_CENTER[0] + 0.78 * k, S04_CENTER[1] + 0.32 * k + jitter, 0.15 * k], scale: [1, 1, 1], visible: true, spin};
  }
  // S04B — DELAY: lifts toward the start point, drops back at each reset.
  if (f < 1020) {
    let lift = 0;
    for (let c = 0; c < 3; c++) {
      const s = 912 + c * 34;
      lift += 0.22 * p(f, s, s + 26, E.outCubic) * (1 - springAt(f, s + 28, {freq: 2, zeta: 0.5}));
    }
    return {pos: [S04_CENTER[0], S04_CENTER[1] + lift, 0], scale: [1, 1, 1], visible: true, spin};
  }
  // S04C — still; the structure around it disconnects.
  if (f < 1140) return {pos: S04_CENTER, scale: [1, 1, 1], visible: true, spin};
  // S04D — COMPRESSION: squashed between two masses, then released.
  if (f < 1270) {
    const sq = p(f, 1200, 1234, E.inOutCubic) * (1 - springAt(f, 1238, {freq: 1.6, zeta: 0.45}));
    return {pos: S04_CENTER, scale: [1 + 0.22 * sq, 1 - 0.4 * sq, 1 + 0.22 * sq], visible: true, spin};
  }
  // S04E/F, S05, S06 — on the groove / loop / opening path.
  if (f < 2200) {
    const stand = p(f, 1480, 1545, E.inOutCubic);
    const onPath = loopWorld(f, coreU(f), [0, 0, (CORE_R + 0.02) * (1 - stand) / 0.72]);
    if (f < 1298) {
      // drop from the centre onto the groove start
      const d = p(f, 1268, 1298, E.inCubic);
      const arc: V3 = [onPath[0], onPath[1] + 0.9 * (1 - d) * (1 - d), onPath[2]];
      return {pos: v3lerp(S04_CENTER, arc, p(f, 1262, 1290, E.inOutCubic)), scale: [1, 1, 1], visible: true, spin};
    }
    return {pos: onPath, scale: [1, 1, 1], visible: true, spin: spin + coreU(f) * 2};
  }
  // S07/S08 — resting at the centre of the aligned column.
  const settle = 1 - p(f, 2200, 2560, E.outCubic);
  return {pos: [smoothNoise1(f / 60) * 0.02 * settle, COLUMN_CORE_Y + smoothNoise1(f / 70 + 4) * 0.02 * settle, 0], scale: [1, 1, 1], visible: true, spin: 0};
};

/* ---------------------------------------------------------- fragments */

export const COLUMN_CORE_Y = 2.42;
/** Final aligned column: [yCenter, scale xyz]. Index = fragment id. */
const COLUMN: {y: number; s: V3}[] = [
  {y: 1.83, s: [0.4, 0.27, 0.38]}, // F0
  {y: 1.03, s: [0.52, 0.3, 0.48]}, // F1 — base
  {y: 3.0, s: [0.34, 0.24, 0.33]}, // F2
  {y: 3.45, s: [0.25, 0.19, 0.25]}, // F3 — top
  {y: 1.43, s: [0.46, 0.27, 0.43]}, // F4
];

/** Opening composition: two large fragments framing the core, three far away. */
const S01_FRAG: {pos: V3; s: number; rot: V3}[] = [
  {pos: [-0.72, 2.5, 0], s: 0.6, rot: [0.4, 0.7, 0.1]},
  {pos: [0.74, 1.02, 0.15], s: 0.56, rot: [-0.3, 2.2, 0.5]},
  {pos: [2.5, 3.9, -7], s: 0.42, rot: [1.2, 0.3, 0.8]},
  {pos: [2.9, 2.0, -12], s: 0.5, rot: [0.2, 1.4, 2.1]},
  {pos: [2.3, -0.4, -10], s: 0.55, rot: [2.4, 0.9, 0.3]},
];

export interface FragState {pos: V3; rot: V3; scale: V3; visible: boolean}

const ringPos = (i: number, r: number, y = S04_CENTER[1]): V3 => {
  const a = (i / 5) * Math.PI * 2 + Math.PI / 2 + 0.3;
  return [Math.cos(a) * r, y + Math.sin(a) * r, Math.sin(a * 2 + i) * 0.15];
};

export const fragAt = (i: number, f: number): FragState => {
  const base = S01_FRAG[i];
  const idle: V3 = [base.rot[0] + f * 0.0016 * (i % 2 ? 1 : -1), base.rot[1] + f * 0.0022, base.rot[2]];
  // S01 — opening. Lean apart as the camera dives (separation persists).
  if (f < 180) {
    const sep = p(f, 0, 180, E.inOutSine) * 0.12;
    const dir = i === 0 ? -1 : i === 1 ? 1 : 0;
    return {pos: [base.pos[0] + dir * sep, base.pos[1] + dir * sep * 0.4, base.pos[2]], rot: idle, scale: [base.s, base.s, base.s], visible: true};
  }
  if (f < 1020) return {pos: [0, 0, -40], rot: idle, scale: [0, 0, 0], visible: false};
  // S04C — connected around the core, then drifting apart (FRAGMENTATION).
  if (f < 1140) {
    const inn = springAt(f, 1022 + i * 3, {freq: 1.2, zeta: 0.8});
    const apart = p(f, 1060, 1128, E.inOutSine);
    const r = lerp(3.2, 0.78, clamp(inn)) + apart * 0.85;
    const s = 0.3 * clamp(inn);
    const rot: V3 = [idle[0] + apart * (i - 2) * 0.6, idle[1] + apart * 0.8, idle[2]];
    return {pos: ringPos(i, r), rot, scale: [s, s, s], visible: true};
  }
  // S04D — F0 above, F1 below become the compressing masses; the rest leave.
  if (f < 1275) {
    const from = ringPos(i, 1.63);
    const fromRot: V3 = [idle[0] + (i - 2) * 0.6, idle[1] + 0.8, idle[2]];
    const move = p(f, 1140, 1172, E.inOutCubic);
    const leave = p(f, 1238, 1266, E.inCubic);
    if (i === 0 || i === 1) {
      const sign = i === 0 ? 1 : -1;
      const gap = lerp(0.85, 0.0, p(f, 1172, 1234, (t) => E.inCubic(t) * 0.6 + E.inOutCubic(t) * 0.4));
      const contact = sign > 0 ? 0.32 + 0.19 + 0.02 : -(0.32 + 0.19 + 0.02);
      const target: V3 = [0, S04_CENTER[1] + contact + sign * gap + sign * leave * 3.4, 0];
      const scale: V3 = v3lerp([0.3, 0.3, 0.3], [1.1, 0.28, 0.8], Math.pow(move, 2.5)); // grow late, after travel
      return {pos: v3lerp(from, target, move), rot: v3lerp(fromRot, [0, 0.35 * sign, 0], move), scale, visible: true};
    }
    const out: V3 = [from[0] * 2.4, from[1] * 1.6, -6];
    return {pos: v3lerp(from, out, move), rot: fromRot, scale: [0.3, 0.3, 0.3], visible: move < 0.999};
  }
  if (f < 2215) return {pos: [0, 0, -40], rot: idle, scale: [0, 0, 0], visible: false};
  // S07/S08 — ALIGNMENT: fragments return and settle into an exact column.
  const c = COLUMN[i];
  const arrive = springAt(f, 2222 + i * 14, {freq: 0.55, zeta: 0.92});
  const a = clamp(arrive, 0, 1.05);
  const tighten = p(f, 2380, 2600, E.inOutCubic);
  const spread = lerp(1.18, 1.0, tighten);
  const slotY = COLUMN_CORE_Y + (c.y - COLUMN_CORE_Y) * spread;
  const startPos: V3 = [(i % 2 ? 1 : -1) * (2.8 + i * 0.3), slotY + (i - 2) * 0.6, -3 - i];
  const pos = v3lerp(startPos, [0, slotY, 0], a);
  const settle = 1 - p(f, 2300, 2600, E.outCubic);
  const rot: V3 = [0.12 * settle * hash1(i) + (1 - a) * 1.2, i * 1.1 + settle * 0.8 + (1 - a) * 2, 0.08 * settle * hash1(i + 4)];
  return {pos, rot, scale: c.s, visible: true};
};

/* --------------------------------------------------------- data blocks */

export const GRID = {spacing: 0.28, size: 0.245, cy: 0.33};

export const gridPos = (i: number): V3 => {
  const c = i % 10;
  const r = Math.floor(i / 10);
  return [(c - 4.5) * GRID.spacing, GRID.cy + (4.5 - r) * GRID.spacing, 0];
};

/** Mass positions for S03: two stacked towers (NIAT / TINDAKAN). */
export const MASS_X = 1.1;
const massPos = (i: number): V3 => {
  const left = i < 50;
  const j = left ? i : i - 50;
  const layer = Math.floor(j / 9);
  const k = j % 9;
  const kx = (k % 3) - 1;
  const kz = Math.floor(k / 3) - 1;
  const s = 0.27;
  const jit = hash1(i * 3.1) * 0.025;
  return [(left ? -MASS_X : MASS_X) + kx * s + jit, -0.38 + layer * s, kz * s];
};

export interface BlockState {pos: V3; scale: number; color: string; rotZ: number; visible: boolean}

export const blockAt = (i: number, f: number): BlockState => {
  if (f < 180 || f > 805) return {pos: [0, 0, 0], scale: 0, color: C.mineral, rotZ: 0, visible: false};
  const g = gridPos(i);
  // Ripple outward from block 35 — the block the S01→S02 match cut lands on.
  const order = Math.hypot(Math.floor(i / 10) - 3, (i % 10) - 5);
  const t0 = 176 + order * 4;
  const rise = springAt(f, t0, {freq: 1.7, zeta: 0.7});
  const isRest = i >= 76;
  const isNever = i === 99;
  const sink = isRest ? p(f, 296 + (i - 76) * 0.8, 318 + (i - 76) * 0.8, E.inOutCubic) : 0;
  const lift = isNever ? springAt(f, 382, {freq: 1.4, zeta: 0.55}) : 0;
  let color: string = C.mineral;
  if (isRest) color = mixHex(C.mineral, C.graphite, sink);
  if (isNever) color = mixHex(color, C.copper, p(f, 380, 396));
  const z = lerp(-1.4, 0, clamp(rise)) - 0.1 * sink + 0.1 * lift;
  let pos: V3 = [g[0], g[1], z];
  let scale = lerp(0.5, 1, clamp(rise, 0, 1.1));

  // S03 — gather into two sculptural masses; the data meaning dissolves.
  const go = p(f, 548 + (i % 50) * 0.9, 608 + (i % 50) * 0.9, E.inOutCubic);
  if (go > 0) {
    const m = massPos(i);
    const mid = v3lerp(pos, m, go);
    pos = [mid[0], mid[1], mid[2] + Math.sin(go * Math.PI) * 0.9];
    color = mixHex(color, C.mineral, go);
    scale = lerp(scale, 1.02, go);
  }
  // Exit: masses slide apart, out of frame.
  const exit = p(f, 760, 800, E.inCubic);
  if (exit > 0) pos = [pos[0] + Math.sign(pos[0] || 1) * exit * 2.2, pos[1], pos[2] - exit * 1.5];
  return {pos, scale: scale * GRID.size, color, rotZ: go * hash1(i) * 0.08, visible: true};
};

/* ------------------------------------------------ S03 resistance field */

export const FIELD_LINES = 9;
export const fieldAt = (f: number) => {
  const vis = Math.min(p(f, 600, 630), 1 - p(f, 770, 792));
  const core = coreAt(f);
  const frontX = -0.32; // leading edge of the field
  const penetration = Math.max(0, core.pos[0] + CORE_R - frontX);
  return {vis, penetration, coreY: core.pos[1], frontX};
};

/* --------------------------------------------------- S04A stream slabs */

export const STREAM_N = 30;
export const streamAt = (j: number, f: number) => {
  const vis = Math.min(p(f, 778, 800), 1 - p(f, 880, 905));
  const speed = 0.085 + 0.05 * ((j * 37) % 11) / 11;
  const decel = 1 - 0.7 * p(f, 870, 905, E.outCubic);
  const travel = (f - 780) * speed * decel;
  const span = 8.2;
  const y = ((((j / STREAM_N) * span + travel) % span) + span) % span - 3.9;
  const x = 1.22 + hash1(j * 2.3) * 0.26 + (1 - vis) * 0.8;
  const z = -1.0 + hash1(j * 5.7) * 0.5;
  // Slabs emerge above the caption band rather than crossing the text.
  const edge = clamp((y + 1.25) / 0.55);
  return {pos: [x, y, z] as V3, vis: vis * edge * edge * (3 - 2 * edge), rotY: -0.35 + hash1(j) * 0.12};
};

/* ------------------------------------------------------ S04B time ring */

export const RING_N = 60;
export const ringProgress = (f: number) => {
  let prog = 0;
  for (let c = 0; c < 3; c++) {
    const s = 912 + c * 34;
    if (f >= s && f < s + 34) {
      const fill = p(f, s, s + 26, E.outCubic) * 0.74;
      const reset = p(f, s + 28, s + 33, E.inCubic);
      prog = fill * (1 - reset);
    }
  }
  return prog;
};
export const ringVis = (f: number) => Math.min(p(f, 898, 914, E.outCubic), 1 - p(f, 1016, 1034));

/* ------------------------------------------------------- S04E/F plane */

export const planeAt = (f: number) => ({
  vis: Math.min(p(f, 1268, 1296), 1 - p(f, 1488, 1520)),
  y: -0.6 - 2.5 * p(f, 1488, 1530, E.inCubic),
});

export const PILLARS = 26;
export const pillarAt = (k: number, f: number) => {
  // Two rings around the groove — they form a guiding corridor.
  const inner = k % 2 === 0;
  const a = (Math.floor(k / 2) / (PILLARS / 2)) * Math.PI * 2 + (inner ? 0.12 : 0);
  const sx = inner ? 0.48 : 1.32;
  const lx = Math.cos(a) * LOOP.rx * sx * 0.72;
  const lz = -Math.sin(a) * LOOP.ry * sx * 0.72;
  const rise = p(f, 1384 + (k % 13) * 1.6, 1410 + (k % 13) * 1.6, E.outCubic) * (1 - p(f, 1474, 1494, E.inCubic));
  const h = (0.35 + 0.55 * (0.5 + 0.5 * hash1(k * 4.1))) * rise;
  return {pos: [lx, -0.45 + h / 2, lz] as V3, h: Math.max(0.0001, h)};
};

/** The obstacle that rises directly on the path. */
export const blockerAt = (f: number) => {
  const up = p(f, 1418, 1440, E.outCubic) * (1 - p(f, 1456, 1468, E.inCubic));
  const at = loopWorld(Math.min(f, 1470), 4.205);
  return {pos: [at[0], -0.45 + 0.35 * up, at[2]] as V3, h: Math.max(0.0001, 0.7 * up), up};
};

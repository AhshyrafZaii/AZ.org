/**
 * Motion primitives. Everything is a pure function of the frame number:
 * no wall clock, no requestAnimationFrame, no unseeded randomness.
 */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const invLerp = (a: number, b: number, x: number) => clamp((x - a) / (b - a));

export const E = {
  linear: (t: number) => t,
  inCubic: (t: number) => t * t * t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outQuint: (t: number) => 1 - Math.pow(1 - t, 5),
  inOutQuint: (t: number) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutExpo: (t: number) =>
    t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  inOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
};

/** Eased progress of `f` between frames a and b. */
export const p = (f: number, a: number, b: number, ease: (t: number) => number = E.inOutCubic) =>
  ease(invLerp(a, b, f));

/**
 * Critically-damped-ish spring response, analytic so it is frame-exact.
 * Returns 0→1 with optional overshoot governed by `zeta` (<1 overshoots).
 */
export const springAt = (f: number, start: number, opts: {freq?: number; zeta?: number} = {}) => {
  const {freq = 1.6, zeta = 0.78} = opts; // freq in Hz
  const t = Math.max(0, (f - start) / 30);
  if (t <= 0) return 0;
  const w = 2 * Math.PI * freq;
  if (zeta >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t));
};

/** Visibility window with eased in/out. */
export const windowed = (f: number, a: number, b: number, fadeIn = 12, fadeOut = 12) =>
  Math.min(p(f, a, a + fadeIn, E.outCubic), 1 - p(f, b - fadeOut, b, E.inCubic));

/** Seeded PRNG (mulberry32). */
export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Deterministic hash-based noise in [-1,1] for a scalar (used for micro-drift). */
export const hash1 = (x: number) => {
  const s = Math.sin(x * 127.1 + 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};
export const smoothNoise1 = (x: number) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash1(i), hash1(i + 1), u);
};

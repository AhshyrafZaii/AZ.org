/** Design tokens. Colours are the brief's primary palette; nothing else is introduced. */
export const C = {
  void: '#151513',
  graphite: '#393B37',
  mineral: '#D8D3C9',
  copper: '#B76841',
  ivory: '#F3EFE6',
} as const;

export const FONT = {
  display: '"Space Grotesk", sans-serif',
  text: '"Inter", sans-serif',
  mono: '"IBM Plex Mono", monospace',
} as const;

/**
 * Platform-safe area for 1080×1920 (TikTok / Reels / Shorts overlays).
 * Top 220px: status bar + platform header. Bottom 340px: caption/handle/CTA
 * overlays. Right 140px: like/comment/share rail.
 */
export const SAFE = {left: 72, right: 1080 - 140, top: 220, bottom: 1920 - 340} as const;
export const SAFE_W = SAFE.right - SAFE.left;

/** 8px baseline grid. */
export const BASE = 8;
export const g = (n: number) => n * BASE;

export const TYPE = {
  hero: 132,
  h1: 96,
  h2: 76,
  h3: 54,
  body: 38,
  caption: 34,
  micro: 22,
} as const;

/** Hex → [r,g,b] 0..1 */
export const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export const mixHex = (a: string, b: string, t: number): string => {
  const A = rgb(a);
  const B = rgb(b);
  const c = A.map((v, i) => Math.round((v + (B[i] - v) * t) * 255));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};

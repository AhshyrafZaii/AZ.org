/**
 * Typographic primitives. Reveals are masked (text slides inside a clipped
 * line box) so type appears with intent, never fades in as a soft blob.
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT, TYPE} from '../design/tokens';
import {E, clamp, p} from '../motion/ease';

export interface RevealProps {
  lines: string[];
  from: number;
  to?: number;
  size?: number;
  weight?: number;
  color?: string;
  colors?: (string | undefined)[];
  family?: string;
  tracking?: number; // em
  leading?: number;
  stagger?: number;
  dim?: number; // 0..1 opacity multiplier
  align?: 'left' | 'right' | 'center';
  style?: React.CSSProperties;
}

export const Reveal: React.FC<RevealProps> = ({
  lines, from, to = Infinity, size = TYPE.h1, weight = 700, color = '#fff', colors, family = FONT.display,
  tracking = -0.025, leading = 0.98, stagger = 5, dim = 1, align = 'left', style,
}) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f > to + 2) return null;
  return (
    <div style={{position: 'absolute', textAlign: align, ...style}}>
      {lines.map((l, i) => {
        const a = from + i * stagger;
        const inP = p(f, a, a + 20, E.outExpo);
        const outP = p(f, to - 14 + i * 2, to + i * 2, E.inCubic);
        const y = (1 - inP) * 105 - outP * 105;
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.06, marginBottom: -size * 0.06}}>
            <div
              style={{
                fontFamily: family, fontWeight: weight, fontSize: size, lineHeight: leading,
                letterSpacing: `${tracking}em`, color: colors?.[i] ?? color, opacity: dim,
                transform: `translateY(${y}%)`, whiteSpace: 'pre', fontVariantNumeric: 'tabular-nums',
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Technical micro-label: mono, uppercase, typed on by clip. */
export const Micro: React.FC<{
  text: string; from: number; to?: number; color?: string; size?: number; style?: React.CSSProperties; upper?: boolean; width?: number;
}> = ({text, from, to = Infinity, color = '#fff', size = TYPE.micro, style, upper = true, width}) => {
  const f = useCurrentFrame();
  if (f < from || f > to + 1) return null;
  const typed = p(f, from, from + Math.min(26, 8 + text.length * 0.35), E.outCubic);
  const out = 1 - p(f, to - 10, to, E.inCubic);
  return (
    <div
      style={{
        position: 'absolute', fontFamily: FONT.mono, fontWeight: 400, fontSize: size, lineHeight: 1.35,
        letterSpacing: upper ? '0.06em' : '0.01em', textTransform: upper ? 'uppercase' : 'none', color,
        opacity: 0.82 * out, clipPath: `inset(0 ${(1 - typed) * 100}% 0 0)`, width, ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Plain body copy with a short rise. */
export const Body: React.FC<{
  text: string; from: number; to?: number; color?: string; size?: number; weight?: number; width?: number; style?: React.CSSProperties;
}> = ({text, from, to = Infinity, color = '#fff', size = TYPE.body, weight = 400, width, style}) => {
  const f = useCurrentFrame();
  if (f < from || f > to + 1) return null;
  const a = p(f, from, from + 16, E.outCubic);
  const o = Math.min(a, 1 - p(f, to - 10, to, E.inCubic));
  return (
    <div
      style={{
        position: 'absolute', fontFamily: FONT.text, fontWeight: weight, fontSize: size, lineHeight: 1.28,
        letterSpacing: '-0.005em', color, opacity: o, transform: `translateY(${(1 - a) * 14}px)`, width, ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Hairline rule that draws from its origin. */
export const Rule: React.FC<{x: number; y: number; w: number; from: number; to?: number; color?: string; vertical?: boolean}> = ({
  x, y, w, from, to = Infinity, color = '#fff', vertical,
}) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const d = p(f, from, from + 18, E.outExpo) * (1 - p(f, to - 10, to, E.inCubic));
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, background: color, opacity: 0.5,
        width: vertical ? 1.5 : w * d, height: vertical ? w * d : 1.5,
      }}
    />
  );
};

export const fade = (f: number, a: number, b: number, inF = 10, outF = 10) =>
  clamp(Math.min(p(f, a, a + inF, E.outCubic), 1 - p(f, b - outF, b, E.inCubic)));

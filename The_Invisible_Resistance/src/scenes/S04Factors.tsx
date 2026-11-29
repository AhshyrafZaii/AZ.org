import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FACTORS, FACTORS_HEADER, NANTI} from '../config/copy';
import {scene} from '../config/timeline';
import {C, FONT, SAFE, TYPE} from '../design/tokens';
import {Micro, Reveal} from '../components/Type';
import {E, p} from '../motion/ease';

const Nanti: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 930 || f > 1022) return null;
  return (
    <>
      {NANTI.map((w, c) => {
        const at = 912 + c * 34 + 28; // the moment each cycle resets
        if (f < at) return null;
        const a = p(f, at, at + 10, E.outExpo);
        const age = f >= at + 34 ? 0.32 : 1;
        const out = 1 - p(f, 1006, 1018, E.inCubic);
        return (
          <div
            key={c}
            style={{
              position: 'absolute', left: SAFE.left + c * 120, top: 1250 + c * 64, fontFamily: FONT.display, fontWeight: 500,
              fontSize: 58, letterSpacing: '-0.02em', color: c === 2 ? C.copper : C.ivory, opacity: a * age * out,
              transform: `translateX(${(1 - a) * -24}px)`,
            }}
          >
            {w}
          </div>
        );
      })}
    </>
  );
};

export const S04Factors: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 780 || f > 1505) return null;
  return (
    <>
      <Micro text={FACTORS_HEADER} from={792} to={1494} color={C.mineral} size={21} style={{left: SAFE.left, top: SAFE.top + 4}} />
      {FACTORS.map((fa) => {
        const s = scene(fa.id);
        const from = s.from + 6;
        const to = s.to - 6;
        if (f < from - 2 || f > to + 4) return null;
        return (
          <React.Fragment key={fa.id}>
            <Micro text={fa.index} from={from} to={to} color={C.copper} size={22} style={{left: SAFE.left, top: 274}} />
            <Reveal lines={fa.title} from={from + 2} to={to} size={TYPE.h1} color={C.ivory} style={{left: SAFE.left, top: 312}} />
            <Micro text={fa.evidence} from={from + 20} to={to} color={C.mineral} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1426}} />
          </React.Fragment>
        );
      })}
      <Nanti />
    </>
  );
};

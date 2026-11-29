import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S03} from '../config/copy';
import {C, FONT, SAFE, TYPE} from '../design/tokens';
import {Micro, Reveal, fade} from '../components/Type';
import {MASS_X, project} from '../three/choreography';

const Tag: React.FC<{text: string; x: number; y: number; o: number; align: 'left' | 'right'}> = ({text, x, y, o, align}) => (
  <div
    style={{
      position: 'absolute', top: y, left: align === 'left' ? x : undefined, right: align === 'right' ? 1080 - x : undefined,
      fontFamily: FONT.display, fontWeight: 600, fontSize: 44, letterSpacing: '0.02em', color: C.ivory, opacity: o,
    }}
  >
    {text}
  </div>
);

export const S03Gap: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 590 || f > 790) return null;
  const end = 774;
  const l = project(f, [-MASS_X, 1.08, 0]);
  const r = project(f, [MASS_X, 1.08, 0]);
  const fld = project(f, [0, 1.72, 0]);
  const o = fade(f, 624, end, 14, 12);
  return (
    <>
      <Reveal
        lines={[`${S03.headline[0]} ${S03.headline[1]}`, S03.headline[2]]}
        from={600}
        to={end}
        size={118}
        tracking={-0.035}
        color={C.ivory}
        style={{left: SAFE.left, top: 236}}
      />
      <Tag text={S03.left} x={l.x - 120} y={l.y - 70} o={o} align="left" />
      <Tag text={S03.right} x={r.x + 140} y={r.y - 70} o={o} align="right" />
      <Micro text="RINTANGAN" from={650} to={end} color={C.copper} size={21} style={{left: fld.x - 58, top: fld.y - 34}} />
    </>
  );
};

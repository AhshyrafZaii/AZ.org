/** Burned-in narration line (master has no recorded voice). Bottom safe zone. */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {VO} from '../config/copy';
import {FONT, SAFE} from '../design/tokens';
import {fade} from '../components/Type';
import {inkHard} from '../scenes/ink';

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const seg = VO.find((s) => s.burn && f >= s.from && f < s.to);
  if (!seg) return null;
  return (
    <div
      style={{
        position: 'absolute', left: SAFE.left, top: 1488, width: SAFE.right - SAFE.left - 20,
        fontFamily: FONT.text, fontWeight: 500, fontSize: 33, lineHeight: 1.3, letterSpacing: '-0.005em',
        color: inkHard(f), opacity: 0.94 * fade(f, seg.from, seg.to, 6, 6),
      }}
    >
      {seg.text}
    </div>
  );
};

import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S05} from '../config/copy';
import {C, FONT, SAFE} from '../design/tokens';
import {Micro, fade} from '../components/Type';
import {lapAt, loopWorld, project, STAGE_U, stageActivation} from '../three/choreography';
import {mixHex} from '../design/tokens';

export const S05Loop: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1520 || f > 1945) return null;
  const end = 1932;
  const lap = lapAt(f);
  const centre = project(f, loopWorld(f, 0.5)).x * 0 + project(f, [0, 0.45, 0]).x;
  return (
    <>
      <Micro text={S05.label.toUpperCase()} from={1530} to={end} color={C.mineral} size={21} style={{left: SAFE.left, top: SAFE.top + 4}} />
      {lap > 0 && (
        <div style={{position: 'absolute', right: 1080 - SAFE.right, top: SAFE.top, fontFamily: FONT.mono, fontSize: 22, color: C.copper, opacity: fade(f, 1550, end), letterSpacing: '0.06em'}}>
          PUSINGAN {String(lap).padStart(2, '0')}
        </div>
      )}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {STAGE_U.map((u, k) => {
          const a = project(f, loopWorld(f, u));
          const inward = a.x > centre ? -1 : 1;
          const appear = fade(f, 1534 + k * 6, end, 12, 12);
          const act = stageActivation(f, k);
          return (
            <line key={k} x1={a.x + inward * 22} y1={a.y} x2={a.x + inward * 58} y2={a.y}
              stroke={mixHex(C.graphite, C.copper, act)} strokeWidth={2} opacity={appear} />
          );
        })}
      </svg>
      {S05.stages.map((label, k) => {
        const a = project(f, loopWorld(f, STAGE_U[k]));
        const inward = a.x > centre ? -1 : 1;
        const appear = fade(f, 1534 + k * 6, end, 12, 12);
        const act = stageActivation(f, k);
        const col = mixHex('#6d6a63', C.ivory, act);
        return (
          <div
            key={k}
            style={{
              position: 'absolute', top: a.y - (label.includes('\n') ? 34 : 17),
              left: inward > 0 ? a.x + 66 : undefined,
              right: inward < 0 ? 1080 - (a.x - 66) : undefined,
              fontFamily: FONT.display, fontWeight: 600, fontSize: 30, lineHeight: 1.08, letterSpacing: '0.005em', color: col,
              opacity: appear, whiteSpace: 'pre', textAlign: inward > 0 ? 'left' : 'right',
            }}
          >
            {label}
          </div>
        );
      })}
      <Micro text={S05.ref} from={1560} to={end} color={C.mineral} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1426}} />
    </>
  );
};

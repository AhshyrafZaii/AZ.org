import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S05} from '../config/copy';
import {C, FONT, SAFE, mixHex} from '../design/tokens';
import {Micro, fade} from '../components/Type';
import {lapAt, loopWorld, project, STAGE_U, stageActivation} from '../three/choreography';

/** Labels sit inside the loop, offset from each marker toward the loop centre. */
const place = (f: number, k: number) => {
  const a = project(f, loopWorld(f, STAGE_U[k]));
  const c = project(f, loopWorld(f, 0.25)).y * 0 + project(f, [0, 0.45, 0]).y;
  const cx = project(f, [0, 0.45, 0]).x;
  const dx = cx - a.x;
  const dy = c - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return {a, ux, uy, lx: a.x + ux * 74, ly: a.y + uy * 74, right: a.x > cx};
};

export const S05Loop: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1520 || f > 1945) return null;
  const end = 1932;
  const lap = lapAt(f);
  return (
    <>
      <Micro text={S05.label.toUpperCase()} from={1530} to={end} color={C.mineral} size={21} style={{left: SAFE.left, top: SAFE.top + 4}} />
      {lap > 0 && (
        <div style={{position: 'absolute', right: 1080 - SAFE.right, top: SAFE.top, fontFamily: FONT.mono, fontSize: 22, color: C.copper, opacity: fade(f, 1550, end), letterSpacing: '0.06em'}}>
          PUSINGAN {String(lap).padStart(2, '0')}
        </div>
      )}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {STAGE_U.map((_, k) => {
          const q = place(f, k);
          const act = stageActivation(f, k);
          return (
            <line key={k} x1={q.a.x + q.ux * 24} y1={q.a.y + q.uy * 24} x2={q.a.x + q.ux * 62} y2={q.a.y + q.uy * 62}
              stroke={mixHex(C.graphite, C.copper, act)} strokeWidth={2} opacity={fade(f, 1534 + k * 6, end, 12, 12)} />
          );
        })}
      </svg>
      {S05.stages.map((label, k) => {
        const q = place(f, k);
        const act = stageActivation(f, k);
        const lines = label.split('\n').length;
        const h = lines * 30 * 1.08;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              top: q.ly - h / 2 + q.uy * h * 0.45,
              left: q.right ? undefined : q.lx,
              right: q.right ? 1080 - q.lx : undefined,
              fontFamily: FONT.display, fontWeight: 600, fontSize: 30, lineHeight: 1.08, letterSpacing: '0.005em',
              color: mixHex('#6d6a63', C.ivory, act), opacity: fade(f, 1534 + k * 6, end, 12, 12),
              whiteSpace: 'pre', textAlign: q.right ? 'right' : 'left',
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

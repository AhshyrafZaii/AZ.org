import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S02} from '../config/copy';
import {C, FONT, SAFE, TYPE} from '../design/tokens';
import {Body, Micro, Reveal, fade} from '../components/Type';
import {E, p} from '../motion/ease';
import {GRID, project} from '../three/choreography';
import {PRAYER_DATA} from '../research/sources';

/** Cell-edge coordinate → world (grid lies in z=0 plane, block tops at z≈+0.13). */
const cell = (c: number, r: number): [number, number, number] => [(c - 4.5) * GRID.spacing, GRID.cy + (4.5 - r) * GRID.spacing, 0.14];

/** Outline of the ≈24% region: row 7 cols 6–9 + rows 8–9 (row-major fill). */
const REST_POLY: [number, number][] = [[5.5, 6.5], [9.5, 6.5], [9.5, 9.5], [-0.5, 9.5], [-0.5, 7.5], [5.5, 7.5]];

export const S02Reality: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 176 || f > 548) return null;
  const end = 536;
  const count = Math.round(PRAYER_DATA.allFiveDailyPct * p(f, 240, 282, E.outCubic));
  const restO = fade(f, 300, end, 12, 12);
  const neverO = fade(f, 384, end, 12, 12);
  const poly = REST_POLY.map(([c, r]) => project(f, cell(c, r)));
  const draw = p(f, 304, 340, E.inOutCubic);
  const b99 = project(f, cell(9.5, 9.5));
  const b99a = project(f, cell(8.5, 8.5));
  const cx = (b99.x + b99a.x) / 2;
  const cy = (b99.y + b99a.y) / 2;
  const half = Math.abs(b99.x - b99a.x) / 2;
  return (
    <>
      <Micro text={S02.source} from={236} to={end} color={C.mineral} upper={false} size={21} style={{left: SAFE.left, top: SAFE.top + 4}} />
      <div style={{position: 'absolute', left: SAFE.left - 6, top: 250, opacity: fade(f, 238, end, 8, 12)}}>
        <span style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 170, letterSpacing: '-0.045em', color: C.ivory, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>
          {count}%
        </span>
      </div>
      <Body text={S02.main.label} from={252} to={end} color={C.mineral} size={32} width={860} style={{left: SAFE.left, top: 432}} />

      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: restO}}>
        <polygon
          points={poly.map((q) => `${q.x},${q.y}`).join(' ')}
          fill="none" stroke={C.ivory} strokeWidth={2} strokeDasharray="6 7"
          pathLength={1} style={{strokeDasharray: `${draw} 1`}}
        />
        <rect x={cx - half - 6} y={cy - half - 6} width={(half + 6) * 2} height={(half + 6) * 2} fill="none" stroke={C.copper} strokeWidth={2.5} opacity={neverO} />
        <line x1={cx} y1={cy + half + 6} x2={cx} y2={1284} stroke={C.copper} strokeWidth={1.5} opacity={neverO * p(f, 392, 410)} />
      </svg>

      <div style={{position: 'absolute', left: SAFE.left, top: 1276, opacity: restO, width: 470}}>
        <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 64, letterSpacing: '-0.04em', color: C.ivory, lineHeight: 1}}>{S02.rest.value}</div>
        <div style={{fontFamily: FONT.text, fontSize: 24, lineHeight: 1.28, color: C.mineral, marginTop: 8}}>{S02.rest.label}</div>
      </div>
      <div style={{position: 'absolute', left: 596, top: 1288, opacity: neverO, width: 344}}>
        <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em', color: C.copper, lineHeight: 1}}>{S02.never.value}</div>
        <div style={{fontFamily: FONT.text, fontSize: 22, lineHeight: 1.28, color: C.mineral, marginTop: 8, whiteSpace: 'nowrap'}}>{S02.never.label}</div>
        <div style={{fontFamily: FONT.mono, fontSize: 21, color: C.copper, marginTop: 4}}>{S02.never.nest}</div>
      </div>
      <Micro text={S02.gridNote} from={262} to={end} color={C.mineral} size={21} style={{left: project(f, cell(9.5, -0.5)).x - 128, top: project(f, cell(9.5, -0.5)).y - 30}} />
      <Body text={S02.qualifier} from={430} to={end} color={C.ivory} size={25} weight={500} width={868} style={{left: SAFE.left, top: 1428}} />
    </>
  );
};

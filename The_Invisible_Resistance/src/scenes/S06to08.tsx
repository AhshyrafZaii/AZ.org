import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S06, S07, S08} from '../config/copy';
import {C, FONT, SAFE, TYPE} from '../design/tokens';
import {Body, Micro, Reveal, fade} from '../components/Type';
import {E, p} from '../motion/ease';
import {ink, inkHard, inkSoft} from './ink';

export const S06Purpose: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 2050 || f > 2225) return null;
  const end = 2212;
  return (
    <>
      <Reveal lines={S06.line} from={2078} to={end} size={TYPE.h1} stagger={9} color={inkHard(f)} style={{left: SAFE.left, top: 1060}} />
      <Micro text={S06.ref} from={2110} to={end} color={C.copper} upper={false} size={22} style={{left: SAFE.left, top: 1376}} />
      <Micro text={S06.note} from={2120} to={end} color={inkSoft(f)} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1410}} />
    </>
  );
};

export const S07Cycle: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 2240 || f > 2560) return null;
  const end = 2546;
  const starts = [2262, 2346, 2436];
  return (
    <>
      {S07.actions.map((a, i) => {
        const from = starts[i];
        const o = fade(f, from, end, 10, 12);
        const settled = p(f, from, from + 22, E.outExpo);
        const top = 1036 + i * 132;
        return (
          <React.Fragment key={a.n}>
            <div style={{position: 'absolute', left: SAFE.left, top: top + 8, fontFamily: FONT.mono, fontSize: 24, color: C.copper, opacity: o}}>{a.n}</div>
            <div style={{position: 'absolute', left: SAFE.left + 70, top: top + 20, width: 820 * settled, height: 1.5, background: C.graphite, opacity: 0.25 * o}} />
            <Reveal lines={a.text} from={from} to={end} size={50} weight={600} stagger={4} leading={1.02} color={ink(f)} style={{left: SAFE.left + 70, top}} />
          </React.Fragment>
        );
      })}
      <Body text={S07.exemption} from={2470} to={end} color={C.graphite} size={24} width={860} style={{left: SAFE.left, top: 1440}} />
      <Micro text={S07.refs[0]} from={2290} to={end} color={C.graphite} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1508}} />
      <Micro text={S07.refs[1]} from={2370} to={end} color={C.graphite} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1538}} />
    </>
  );
};

export const S08Return: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 2550) return null;
  return (
    <>
      <Reveal lines={S08.lineA} from={2558} size={TYPE.h1} stagger={7} color={C.void} style={{left: SAFE.left, top: 1052}} />
      <Reveal lines={S08.lineB} from={2592} size={66} stagger={7} weight={600} color={C.copper} style={{left: SAFE.left, top: 1270}} />
      <Micro text={S08.ref} from={2620} color={C.graphite} upper={false} size={21} width={860} style={{left: SAFE.left, top: 1426}} />
    </>
  );
};

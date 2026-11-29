import React from 'react';
import {useCurrentFrame} from 'remotion';
import {S01, SUBTITLE, TITLE} from '../config/copy';
import {C, FONT, SAFE, TYPE} from '../design/tokens';
import {Micro, Reveal, fade} from '../components/Type';
import {E, p} from '../motion/ease';

export const S01Question: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 200) return null;
  const dimAB = 1 - 0.62 * p(f, 96, 112, E.inOutCubic);
  const titleO = fade(f, 8, 168, 16, 12);
  return (
    <>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 8, opacity: titleO}}>
        <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: 30, letterSpacing: '-0.01em', color: C.ivory}}>{TITLE}</div>
        <div style={{fontFamily: FONT.mono, fontSize: 21, marginTop: 8, color: C.mineral, opacity: 0.75}}>{SUBTITLE}</div>
      </div>
      <Reveal lines={[S01.lineA]} from={20} to={172} size={TYPE.h2} color={C.ivory} dim={dimAB} style={{left: SAFE.left, top: 1040}} />
      <Reveal lines={[S01.lineB]} from={48} to={172} size={TYPE.h2} color={C.ivory} dim={dimAB} style={{left: SAFE.left, top: 1118}} />
      <Reveal
        lines={S01.lineC}
        colors={[C.ivory, C.ivory, C.copper]}
        from={100}
        to={174}
        stagger={6}
        size={TYPE.h2}
        style={{left: SAFE.left, top: 1218}}
      />
      <Micro text={S01.ref} from={58} to={170} color={C.mineral} upper={false} width={820} style={{left: SAFE.left, top: 1500}} />
    </>
  );
};

/** Match cut S01→S02: the rock surface and the data-block face share one tone. */
export const MatchCut: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 160 || f > 200) return null;
  const o = Math.min(p(f, 162, 179, E.inCubic), 1 - p(f, 181, 196, E.outCubic));
  return <div style={{position: 'absolute', inset: 0, background: '#8e897f', opacity: o}} />;
};

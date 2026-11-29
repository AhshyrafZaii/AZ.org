import React from 'react';
import {Composition} from 'remotion';
import {Film, FilmProps} from './Film';
import {DURATION, FPS, HEIGHT, WIDTH} from './config/timeline';

export const Root: React.FC = () => (
  <>
    {/* The single authoritative timeline. */}
    <Composition
      id="InvisibleResistance"
      component={Film}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{captions: true, audio: true} satisfies FilmProps}
    />
  </>
);

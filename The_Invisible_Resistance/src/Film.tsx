import React from 'react';
import {AbsoluteFill, Html5Audio, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {ensureFonts} from './design/fonts';
import {World} from './three/World';
import {bgAt} from './three/choreography';
import {S01Question, MatchCut} from './scenes/S01Question';
import {S02Reality} from './scenes/S02Reality';
import {S03Gap} from './scenes/S03Gap';
import {S04Factors} from './scenes/S04Factors';
import {S05Loop} from './scenes/S05Loop';
import {S06Purpose, S07Cycle, S08Return} from './scenes/S06to08';
import {Captions} from './captions/Captions';
import {WIDTH, HEIGHT} from './config/timeline';

ensureFonts();

export type FilmProps = {
  captions: boolean;
  audio: boolean;
};

export const Film: React.FC<FilmProps> = ({captions, audio}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: bgAt(f)}}>
      <ThreeCanvas
        width={WIDTH}
        height={HEIGHT}
        dpr={1}
        shadows={{type: THREE.PCFShadowMap}}
        gl={{antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'}}
        camera={{fov: 30, near: 0.1, far: 200, position: [0, 0, 14]}}
        style={{position: 'absolute', inset: 0}}
      >
        <World />
      </ThreeCanvas>
      <S01Question />
      <S02Reality />
      <S03Gap />
      <S04Factors />
      <S05Loop />
      <S06Purpose />
      <S07Cycle />
      <S08Return />
      {captions && <Captions />}
      <MatchCut />
      {audio && <Html5Audio src={staticFile('audio/sound_design.wav')} />}
    </AbsoluteFill>
  );
};

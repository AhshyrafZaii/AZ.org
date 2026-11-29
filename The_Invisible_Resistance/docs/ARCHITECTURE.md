# Architecture & Decisions

## One timeline
`src/Root.tsx` registers a single Remotion `<Composition id="InvisibleResistance">` (2700 frames, 30 fps, 1080×1920). That is the only clock. Every visual state is a pure function of `useCurrentFrame()`.

```
src/config/timeline.json   scene frame ranges (also read by the audio script)
src/config/copy.ts         every on-screen string, VO segment and timing
src/research/sources.ts    evidence ids + the prayer-frequency figures
src/design/tokens.ts       palette, type scale, safe area
src/motion/ease.ts         easings, analytic springs, seeded PRNG
src/three/geometry.ts      seeded procedural meshes + the loop curve
src/three/choreography.ts  every 3D state as f(frame), camera keys, projection
src/three/World.tsx        R3F actors that render choreography state
src/scenes/*.tsx           DOM typography per scene
src/captions/Captions.tsx  burned narration line
scripts/sound_design.py    deterministic audio, synced to the same frames
```

## Three.js inside Remotion
`@remotion/three`'s `<ThreeCanvas>` wraps React Three Fiber. As read in `node_modules/@remotion/three/dist/esm/index.mjs`, it holds a `delayRender` per frame and calls R3F `advance()` in a `useEffect` after React commits. So actors set transforms during render, and camera/fog are applied in the render phase in `Rig`. No `useFrame`, no `requestAnimationFrame` and no clock reads drive motion. (Three.js logs a harmless deprecation for its own internal `Clock`, which affects nothing.)

The DOM typography projects 3D anchors through the same camera function (`project()` in choreography.ts), so labels cannot drift from their objects.

## Determinism
- Geometry: `makeNoise3(seed)` (seeded permutation) and `rng(seed)` (mulberry32).
- Motion: closed-form easings and an analytic damped-spring solution (`springAt`). Nothing is simulated step by step, so any frame can be rendered alone, by any worker, in any order.
- Audio: numpy `default_rng(20250506)`.

## Rendering
- Headless Chromium from Playwright (`/opt/pw-browsers/.../chrome-headless-shell`) with `--gl=swangle` (SwiftShader via ANGLE), because the container has no GPU.
- JPEG frames, H.264 (CRF 16 master, 23 preview), yuv420p, then an FFmpeg pass that normalises audio to −18 LUFS integrated / −1.5 dBTP and writes AAC with `+faststart`.
- Throughput in this container (4 vCPU, software GL): about 0.85 fps, CPU-bound per frame. Expect about 55 minutes for a full render.

## HyperFrames: evaluated, used for QA, not for rendering
HyperFrames 0.9.106 (Apache-2.0) was installed in isolation and its CLI read (`hyperframes --help`, README). It is a full HTML-composition **renderer with its own timeline** (`init`, `render`, `preview`).

Using it to render any part of this film would mean two engines owning time, which the brief rules out ("Do not force multiple rendering engines to control the same scene"). Remotion already provides HTML/CSS composition, so HyperFrames would add no rendering capability here.

**Decision:** HyperFrames is used only as an **independent QA instrument** on finished media, where it cannot conflict:
- `hyperframes audio <wav>`: onset, hit and loudness map of the sound design.
- `hyperframes measure cuts|events <mp4>`: checks for unintended hard cuts and flashes in the render.

Telemetry was turned off (`hyperframes telemetry disable`) before use. If a future version needs HTML motion blocks from HyperFrames, export them as transparent ProRes/WebM layers and place them with Remotion `<OffthreadVideo>`. Remotion stays the clock.

## Known limitations
- No motion blur. Remotion's `<CameraMotionBlur>` renders N sub-frames per frame, which would multiply a ~55-minute software-GL render by N. Motion is designed with eased velocities so strobing stays minor.
- Shadows use PCF (r187 removed `PCFSoftShadowMap`).
- No voiceover audio. Narration is burned in, and the SRT is supplied for a recorded VO later.

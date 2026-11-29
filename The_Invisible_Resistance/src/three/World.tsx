/**
 * The persistent 3D world. One scene for the whole film; every actor reads its
 * state from choreography.ts for the current frame. Nothing animates on its own.
 */
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {C, mixHex} from '../design/tokens';
import {makeBlock, makeFragment, LoopCurve} from './geometry';
import {
  applyCam, bgAt, blockAt, blockerAt, CORE_R, coreAt, fieldAt, FIELD_LINES, fragAt, lightsAt, loopAt,
  loopWorld, PILLARS, pillarAt, planeAt, RING_N, ringProgress, ringVis, STAGE_U, stageActivation, STREAM_N, streamAt,
  camAt,
} from './choreography';
import {lightness} from './choreography';

const useF = () => useCurrentFrame();

/* -------------------------------------------------------------- rig */

const Rig: React.FC = () => {
  const f = useF();
  const {camera, scene, gl} = useThree();
  const pmrem = useMemo(() => {
    const gen = new THREE.PMREMGenerator(gl);
    const env = gen.fromScene(new RoomEnvironment(), 0.04).texture;
    gen.dispose();
    return env;
  }, [gl]);
  // Synchronous, render-phase state: R3F's advance() runs after this.
  applyCam(camera as THREE.PerspectiveCamera, f);
  const bg = bgAt(f);
  const dist = new THREE.Vector3(...camAt(f).pos).distanceTo(new THREE.Vector3(...camAt(f).tgt));
  scene.environment = pmrem;
  scene.environmentIntensity = lightsAt(f).env;
  if (!scene.fog) scene.fog = new THREE.Fog(bg, 1, 2);
  const fog = scene.fog as THREE.Fog;
  fog.color.set(bg);
  fog.near = dist + 1.5;
  fog.far = dist + 11;
  gl.toneMapping = THREE.NeutralToneMapping;
  gl.toneMappingExposure = 1;
  return null;
};

const Lights: React.FC = () => {
  const f = useF();
  const L = lightsAt(f);
  const key = useRef<THREE.DirectionalLight>(null);
  useLayoutEffect(() => {
    const k = key.current;
    if (!k) return;
    k.shadow.mapSize.set(2048, 2048);
    const sc = k.shadow.camera;
    sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -5; sc.near = 0.5; sc.far = 30;
    sc.updateProjectionMatrix();
    k.shadow.bias = -0.0004;
    k.shadow.normalBias = 0.025;
    k.shadow.radius = 4;
  }, []);
  const warm = mixHex('#fff4e8', '#fffaf2', lightness(f));
  return (
    <>
      <directionalLight ref={key} position={L.keyPos} intensity={L.key} color={warm} castShadow />
      <directionalLight position={[3.5, 2.5, -5]} intensity={L.rim} color="#ffe2cc" />
      <hemisphereLight args={[C.ivory, C.graphite, L.hemi]} />
    </>
  );
};

/* ---------------------------------------------------------- materials */

const useMaterials = () =>
  useMemo(() => {
    const mineral = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.86, metalness: 0, vertexColors: true});
    const copper = new THREE.MeshPhysicalMaterial({
      color: C.copper, metalness: 0.9, roughness: 0.36, clearcoat: 0.25, clearcoatRoughness: 0.4,
    });
    const block = new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.8, metalness: 0});
    const line = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.6, transparent: true});
    const slab = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.55, emissive: new THREE.Color(C.ivory), emissiveIntensity: 0.06, transparent: true});
    const tick = new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.5, metalness: 0.3});
    const groove = new THREE.MeshStandardMaterial({color: C.graphite, roughness: 0.9});
    const plain = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.9});
    const marker = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.6, emissive: new THREE.Color(C.copper), emissiveIntensity: 0});
    const rod = new THREE.MeshStandardMaterial({color: C.mineral, roughness: 0.5, transparent: true});
    const shadow = new THREE.ShadowMaterial({opacity: 0.4});
    return {mineral, copper, block, line, slab, tick, groove, plain, marker, rod, shadow};
  }, []);

type Mats = ReturnType<typeof useMaterials>;

/* -------------------------------------------------------------- core */

const Core: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const s = coreAt(f);
  return (
    <mesh position={s.pos} scale={s.scale} rotation={[0.3, s.spin, 0]} visible={s.visible} material={m.copper} castShadow receiveShadow>
      <sphereGeometry args={[CORE_R, 96, 64]} />
    </mesh>
  );
};

/* -------------------------------------------------------- fragments */

const FRAG_SPECS = [
  {seed: 11, stretch: [1.15, 0.9, 0.95] as [number, number, number], cuts: 3},
  {seed: 23, stretch: [1.0, 1.05, 0.9] as [number, number, number], cuts: 4},
  {seed: 37, stretch: [1.2, 0.8, 1.0] as [number, number, number], cuts: 3},
  {seed: 41, stretch: [1.0, 0.9, 1.1] as [number, number, number], cuts: 2},
  {seed: 59, stretch: [1.1, 0.95, 1.0] as [number, number, number], cuts: 3},
];

const Fragments: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const geos = useMemo(() => FRAG_SPECS.map((s) => makeFragment(s.seed, {stretch: s.stretch, cuts: s.cuts})), []);
  return (
    <>
      {geos.map((g, i) => {
        const s = fragAt(i, f);
        return (
          <mesh key={i} geometry={g} material={m.mineral} position={s.pos} rotation={s.rot} scale={s.scale} visible={s.visible} castShadow receiveShadow />
        );
      })}
    </>
  );
};

/* ----------------------------------------------------------- blocks */

const tmpM = new THREE.Matrix4();
const tmpQ = new THREE.Quaternion();
const tmpE = new THREE.Euler();
const tmpC = new THREE.Color();
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const Blocks: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => makeBlock(5), []);
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    let any = false;
    for (let i = 0; i < 100; i++) {
      const b = blockAt(i, f);
      any = any || b.visible;
      tmpE.set(0, 0, b.rotZ);
      tmpQ.setFromEuler(tmpE);
      tmpM.compose(V(...b.pos), tmpQ, V(b.scale, b.scale, b.scale));
      im.setMatrixAt(i, tmpM);
      im.setColorAt(i, tmpC.set(b.color));
    }
    im.visible = any;
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  }, [f]);
  const catcher = f >= 180 && f < 620;
  return (
    <>
      <instancedMesh ref={ref} args={[geo, m.block, 100]} castShadow receiveShadow frustumCulled={false} />
      <mesh position={[0, 0.1, -0.15]} material={m.shadow} receiveShadow visible={catcher}>
        <planeGeometry args={[8, 8]} />
      </mesh>
    </>
  );
};

/* ------------------------------------------------- resistance field */

const Field: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const st = fieldAt(f);
  const geos = useMemo(() => {
    if (st.vis <= 0) return [];
    const out: THREE.BufferGeometry[] = [];
    for (let k = 0; k < FIELD_LINES; k++) {
      const x0 = -0.3 + (k / (FIELD_LINES - 1)) * 0.6;
      const z0 = ((k * 5) % 3) * 0.12 - 0.12;
      const depthFalloff = Math.exp(-k * 0.28);
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j <= 48; j++) {
        const y = -0.55 + (j / 48) * 2.2;
        const bulge = st.penetration * depthFalloff * Math.exp(-((y - st.coreY) ** 2) / 0.09);
        const tremor = Math.sin(j * 0.9 + f * 0.35 + k) * 0.006 * Math.min(1, st.penetration * 4);
        pts.push(new THREE.Vector3(x0 + bulge + tremor, y, z0));
      }
      out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.0075, 6, false));
    }
    return out;
  }, [f, st.vis, st.penetration, st.coreY]);
  useLayoutEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);
  m.line.opacity = 0.75 * st.vis;
  return <>{geos.map((g, i) => <mesh key={i} geometry={g} material={m.line} />)}</>;
};

/* ------------------------------------------------------------ stream */

const Stream: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const ref = useRef<THREE.InstancedMesh>(null);
  const vis = Math.min(1, Math.max(0, Math.min((f - 778) / 22, (905 - f) / 25)));
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    for (let j = 0; j < STREAM_N; j++) {
      const s = streamAt(j, f);
      tmpE.set(0, s.rotY, 0);
      tmpQ.setFromEuler(tmpE);
      tmpM.compose(V(...s.pos), tmpQ, V(s.vis, s.vis, 1));
      im.setMatrixAt(j, tmpM);
    }
    im.instanceMatrix.needsUpdate = true;
  }, [f]);
  m.slab.opacity = vis;
  return (
    <instancedMesh ref={ref} args={[undefined, m.slab, STREAM_N]} visible={vis > 0.001} frustumCulled={false}>
      <boxGeometry args={[0.46, 0.28, 0.01]} />
    </instancedMesh>
  );
};

/* -------------------------------------------------------------- ring */

const Ring: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const ref = useRef<THREE.InstancedMesh>(null);
  const vis = ringVis(f);
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    const prog = ringProgress(f);
    const c = coreAt(f).pos;
    const cy = 0.25;
    for (let k = 0; k < RING_N; k++) {
      const a = Math.PI / 2 - (k / RING_N) * Math.PI * 2; // clockwise from 12 o'clock
      const r = 1.02;
      const on = k / RING_N < prog;
      const major = k % 5 === 0;
      tmpE.set(0, 0, a - Math.PI / 2);
      tmpQ.setFromEuler(tmpE);
      const sc = vis * (major ? 1 : 0.6);
      tmpM.compose(V(Math.cos(a) * r, cy + Math.sin(a) * r, 0), tmpQ, V(sc, sc * (on ? 1.25 : 1), sc));
      im.setMatrixAt(k, tmpM);
      im.setColorAt(k, tmpC.set(on ? C.copper : C.graphite));
    }
    void c;
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  }, [f, vis]);
  return (
    <instancedMesh ref={ref} args={[undefined, m.tick, RING_N]} visible={vis > 0.001} frustumCulled={false}>
      <boxGeometry args={[0.035, 0.16, 0.035]} />
    </instancedMesh>
  );
};

/* ---------------------------------------------------------- S04C rods */

const Rods: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  if (f < 1040 || f > 1125) return null;
  const grow = Math.min(1, Math.max(0, (f - 1042) / 14));
  const fade = 1 - Math.min(1, Math.max(0, (f - 1084) / 26));
  m.rod.opacity = 0.85 * fade;
  const c = coreAt(f).pos;
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const fr = fragAt(i, f).pos;
        const a = V(...c);
        const b = V(...fr);
        const dir = b.clone().sub(a);
        const len = dir.length();
        // Rods thin and shorten from both ends as the structure disconnects.
        const usable = Math.max(0, len - CORE_R - 0.26);
        const l = usable * grow * (0.35 + 0.65 * fade);
        const mid = a.clone().add(dir.clone().normalize().multiplyScalar(CORE_R + (len - CORE_R - 0.26) / 2));
        const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.clone().normalize());
        return (
          <mesh key={i} position={mid} quaternion={q} material={m.rod}>
            <cylinderGeometry args={[0.011 * (0.4 + 0.6 * fade), 0.011 * (0.4 + 0.6 * fade), Math.max(0.0001, l), 8]} />
          </mesh>
        );
      })}
    </>
  );
};

/* ---------------------------------------------- plane, pillars, loop */

const Plane: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const s = planeAt(f);
  if (f < 1258 || f > 1546) return null; // unmounted only once fully below frame
  // Rises from well below frame (never pops into view), as the camera tilts down.
  const enter = Math.min(1, Math.max(0, (f - 1258) / 40));
  const y = s.y - 6 * Math.pow(1 - enter, 3);
  return (
    <mesh position={[0, y, 0.05]} material={m.plain} receiveShadow castShadow>
      <boxGeometry args={[3.4, 0.3, 3.6, 1, 1, 1]} />
    </mesh>
  );
};

const Pillars: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const ref = useRef<THREE.InstancedMesh>(null);
  const active = f >= 1380 && f <= 1500;
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    for (let k = 0; k < PILLARS; k++) {
      const s = pillarAt(k, f);
      tmpQ.identity();
      tmpM.compose(V(...s.pos), tmpQ, V(1, s.h, 1));
      im.setMatrixAt(k, tmpM);
    }
    im.instanceMatrix.needsUpdate = true;
  }, [f]);
  const b = blockerAt(f);
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, m.plain, PILLARS]} visible={active} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[0.16, 1, 0.16]} />
      </instancedMesh>
      <mesh position={[b.pos[0], -0.45 + b.h / 2, b.pos[2]]} material={m.plain} visible={active && b.up > 0.001} castShadow>
        <boxGeometry args={[0.2, Math.max(0.0001, b.h), 0.2]} />
      </mesh>
    </>
  );
};

const LoopTube: React.FC<{m: Mats}> = ({m}) => {
  const f = useF();
  const s = loopAt(f);
  const key = [s.open, s.depth, s.u0, s.u1, s.radius].map((x) => x.toFixed(4)).join('|');
  const geo = useMemo(() => {
    if (!s.visible || s.u1 - s.u0 < 0.003) return null;
    const segs = Math.max(8, Math.round(360 * (s.u1 - s.u0)));
    return new THREE.TubeGeometry(new LoopCurve(s.open, s.depth, s.u0, s.u1), segs, s.radius / s.scale, 14, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, s.visible]);
  useLayoutEffect(() => () => geo?.dispose(), [geo]);
  m.groove.color.set(mixHex(C.graphite, C.mineral, s.colorT));
  m.groove.roughness = 0.9 - 0.3 * s.colorT;
  const markersVisible = f >= 1528 && f < 1935;
  const mk = Math.min(1, Math.max(0, (f - 1528) / 18)) * (1 - Math.min(1, Math.max(0, (f - 1915) / 20)));
  return (
    <>
      {geo && (
        <mesh geometry={geo} material={m.groove} position={s.pos} rotation={[s.rotX, 0, 0]} scale={s.scale} castShadow receiveShadow />
      )}
      {markersVisible &&
        STAGE_U.map((u, k) => {
          const p3 = loopWorld(f, u);
          const act = stageActivation(f, k);
          const mat = m.marker.clone();
          mat.emissiveIntensity = act * 0.45;
          mat.color.set(mixHex(C.mineral, C.copper, act));
          return (
            <mesh key={k} position={p3} material={mat} scale={mk * (1 + act * 0.25)}>
              <boxGeometry args={[0.16, 0.16, 0.16]} />
            </mesh>
          );
        })}
    </>
  );
};

/* ------------------------------------------------------------- world */

export const World: React.FC = () => {
  const m = useMaterials();
  return (
    <>
      <Rig />
      <Lights />
      <Core m={m} />
      <Fragments m={m} />
      <Blocks m={m} />
      <Field m={m} />
      <Stream m={m} />
      <Ring m={m} />
      <Rods m={m} />
      <Plane m={m} />
      <Pillars m={m} />
      <LoopTube m={m} />
    </>
  );
};

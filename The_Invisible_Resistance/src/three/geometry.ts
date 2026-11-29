/**
 * Procedural, seeded geometry. Identical seeds → identical meshes on every
 * render worker, so the film is reproducible frame-for-frame.
 */
import * as THREE from 'three';
import {mergeVertices, toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {makeNoise3} from './noise';
import {rng} from '../motion/ease';

export interface FragmentOpts {
  stretch?: [number, number, number];
  cuts?: number;
  detail?: number;
  bulk?: number; // large-scale deformation
}

/**
 * Mineral fragment: a noisy rock mass (rough, pitted) with 2–4 flat saw-cut
 * planes. The contrast between broken surface and machined plane is the
 * "brutalism × organic form" core of the visual language.
 */
export const makeFragment = (seed: number, o: FragmentOpts = {}): THREE.BufferGeometry => {
  const {stretch = [1, 1, 1], cuts = 3, detail = 30, bulk = 0.3} = o;
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const {fbm} = makeNoise3(seed);
  const r = rng(seed * 7 + 3);

  const planes: {n: THREE.Vector3; d: number}[] = [];
  for (let i = 0; i < cuts; i++) {
    const n = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    planes.push({n, d: 0.5 + r() * 0.28});
  }

  const pos = g.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  const pt = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const big = 1 + bulk * fbm(v.x * 1.1 + 3, v.y * 1.1, v.z * 1.1, 3);
    const micro = 0.03 * fbm(v.x * 7, v.y * 7 + 9, v.z * 7, 4) + 0.012 * fbm(v.x * 23, v.y * 23, v.z * 23, 2);
    pt.copy(v).multiplyScalar(big + micro);
    pt.set(pt.x * stretch[0], pt.y * stretch[1], pt.z * stretch[2]);
    let cut = false;
    for (const pl of planes) {
      const dist = pt.dot(pl.n) - pl.d;
      if (dist > 0) {
        pt.addScaledVector(pl.n, -dist);
        cut = true;
      }
    }
    pos.setXYZ(i, pt.x, pt.y, pt.z);
    // Tonal variation: pits darker, machined faces lighter and even.
    const tone = cut ? 1.04 : 0.84 + 0.16 * (0.5 + 0.5 * fbm(v.x * 4 + 1, v.y * 4, v.z * 4, 3)) - Math.max(0, -micro) * 3;
    colors[i * 3] = tone;
    colors[i * 3 + 1] = tone * 0.995;
    colors[i * 3 + 2] = tone * 0.985;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const creased = toCreasedNormals(g, 0.55);
  creased.computeBoundingSphere();
  return creased;
};

/** Rounded, slightly irregular cube used by the statistical grid. */
export const makeBlock = (seed: number, size = 1, radius = 0.07): THREE.BufferGeometry => {
  let g: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1, 8, 8, 8);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const {fbm} = makeNoise3(seed);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const inner = new THREE.Vector3();
  const h = 0.5 - radius;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    inner.set(THREE.MathUtils.clamp(v.x, -h, h), THREE.MathUtils.clamp(v.y, -h, h), THREE.MathUtils.clamp(v.z, -h, h));
    const d = v.clone().sub(inner);
    if (d.lengthSq() > 1e-9) v.copy(inner).add(d.normalize().multiplyScalar(radius));
    const n = 0.008 * fbm(v.x * 9, v.y * 9, v.z * 9, 3);
    v.multiplyScalar(size * (1 + n));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
};

/**
 * Loop curve in local space. open=0: closed ellipse (the behavioural loop,
 * u=0 at the bottom, counter-clockwise). open=1: a straight vertical path
 * (the loop "opens" into a direction). `depth` adds a gentle saddle.
 */
export const LOOP = {rx: 1.08, ry: 1.62, lineTop: 3.2};

export const loopLocal = (u: number, open: number, depth: number, out = new THREE.Vector3()) => {
  const th = -Math.PI / 2 + Math.PI * 2 * u;
  const ex = LOOP.rx * Math.cos(th);
  const ey = LOOP.ry * Math.sin(th);
  const ez = depth * Math.sin(2 * th);
  const lx = 0;
  const ly = -LOOP.ry + u * (LOOP.lineTop + LOOP.ry);
  // Unwind progressively from the start of the path, so the opening reads as
  // a release rather than a uniform morph.
  const t = THREE.MathUtils.clamp(open * 1.5 - (1 - u) * 0.5, 0, 1);
  const s = t * t * (3 - 2 * t);
  return out.set(ex + (lx - ex) * s, ey + (ly - ey) * s, ez * (1 - s));
};

export class LoopCurve extends THREE.Curve<THREE.Vector3> {
  constructor(public open: number, public depth: number, public u0 = 0, public u1 = 1) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    return loopLocal(this.u0 + (this.u1 - this.u0) * t, this.open, this.depth, target);
  }
}

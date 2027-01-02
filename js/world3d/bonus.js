// 🎁 Presents of the village that remembers (rules: js/memory.js): four per house, a dragon egg that hatches, sky lanterns for the feast.
// Positions are those of a house: its door looks to +z. Everything is small and merged: one or two draws per present.
import { THREE } from "./engine.js";
import { dragon, join } from "./hero.js";

const S = (r, w = 10) => new THREE.SphereGeometry(r, w, Math.round(w * 0.7)), cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n), cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const PETAL = [0xe8432c, 0xffc83d, 0xf06595, 0x9b6bde, 0xffffff];

const SIZE = { 1: 1, 2: 0.6, 4: 0.55, 8: 1 };                // flowers and tree as they are, pinwheel and balloons for small hands
const MAKE = {
  /** 1: the lanterns were lit: flower beds on both sides of the house */
  1: (m) => {
    const p = [];
    [-1, 1].forEach((k) => { for (let i = 0; i < 9; i++) {
      const x = k * (1.72 + 0.34 * rnd(i + k)), z = 1.0 - i * 0.24, h = 0.16 + 0.14 * rnd(i * 3 + k), c = PETAL[(i + (k > 0 ? 2 : 0)) % 5];
      p.push([cyl(0.02, 0.025, h, 5), 0x3f8f3a, [x, h / 2, z]], [S(0.085, 8), c, [x, h, z], [0, 0, 0], [1, 0.55, 1]], [S(0.035, 6), 0xf2b705, [x, h + 0.04, z]], [S(0.1, 7), 0x3f7d35, [x, 0.04, z], [0, 0, 0], [1, 0.6, 1]]);
    } });
    return join(p, m);
  },
  /** 2: the riddle was answered: a pinwheel that turns */
  2: (m) => {
    const g = new THREE.Group(), w = join([0, 1, 2, 3, 4, 5].map((i) => [cone(0.26, 0.72, 4), PETAL[i % 4], [0.42 * Math.sin(i * 1.047), 0.42 * Math.cos(i * 1.047), 0], [0, 0, -i * 1.047], [1, 1, 0.25]]).concat([[S(0.11), 0xf2b705, [0, 0, 0.08]]]), m);
    g.add(join([[cyl(0.045, 0.06, 2.9), 0xfffaf0, [0, 1.45, 0]]], m)); w.position.set(0, 2.9, 0.12); g.add(w); g.position.set(2.75, 0, -0.3);
    w.userData.tick = (t) => { w.rotation.z = -t * 1.6; }; return g;
  },
  /** 4: the friend was taught: three balloons by the friend */
  4: (m) => {
    const g = new THREE.Group();
    g.add(join([[-0.34, 3.1, 0xe8432c], [0.3, 3.35, 0x3b8fd9], [0, 3.85, 0xffc83d]].flatMap(([x, y, c]) => { const a = Math.atan2(x, y); return [[S(0.34, 14), c, [x, y, 0], [0, 0, 0], [1, 1.18, 1]], [cone(0.07, 0.1, 6), c, [x, y - 0.42, 0]], [cyl(0.012, 0.012, Math.hypot(x, y - 0.6), 4), 0xfffaf0, [x / 2, (y + 0.2) / 2, 0], [0, 0, -a]]]; }).concat([[S(0.16, 8), 0x8a8f98, [0, 0.1, 0], [0, 0, 0], [1, 0.7, 1]]]), m));
    g.position.set(-3.0, 0, 0.7); g.userData.tick = (t) => { g.rotation.z = 0.05 * Math.sin(t * 0.9); g.rotation.x = 0.04 * Math.sin(t * 0.7 + 1); }; return g;
  },
  /** 8: remembered for a long time: a tree with golden fruit behind the house */
  8: (m) => {
    const p = [[cyl(0.13, 0.22, 1.9), 0x7a5230, [0, 0.95, 0]]];
    [[0, 2.7, 0, 0.95], [-0.62, 2.2, 0.2, 0.68], [0.62, 2.25, 0.1, 0.7], [0, 2.3, 0.55, 0.66]].forEach(([x, y, z, r]) => p.push([S(r, 14), 0x4c9b45, [x, y, z]]));
    for (let i = 0; i < 13; i++) { const a = i * 2.4, y = 1.9 + 1.35 * rnd(i + 9), r = 1.02 - 0.25 * Math.abs(y - 2.4); p.push([S(0.13, 9), 0xffc21a, [r * Math.sin(a), y, 0.15 + r * Math.cos(a)]]); }
    const g = join(p, m); g.position.set(-2.5, 0, -1.9); return g;
  }
};
/** the presents of one house; give(bit, pop): puts one there and returns it (to be registered with the engine), growing out of the ground when pop is set */
export function presents(m, bits) {
  const g = new THREE.Group(), have = {};
  g.userData.give = (bit, pop) => {
    if (have[bit] || !MAKE[bit]) return null; const o = have[bit] = new THREE.Group(); const made = MAKE[bit](m); made.scale.setScalar(SIZE[bit]); o.add(made); o.traverse((x) => { if (x.isMesh) x.castShadow = true; }); g.add(o);
    if (!pop) return o; let t0 = null, grown = false; o.scale.setScalar(0.001);
    o.userData.tick = (t) => { if (grown) return; if (t0 === null) t0 = t; const k = Math.min(1, (t - t0) / 0.9), e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); o.scale.setScalar(Math.max(0.001, e)); grown = k === 1; };
    return o;
  };
  [1, 2, 4, 8].forEach((b) => { if (bits & b) g.userData.give(b); });
  return g;
}

/** the egg in its nest; it rocks now and then */
export function egg(m) {
  const g = new THREE.Group(), nest = [], spots = [[S(0.8, 20), 0xfff3d6, [0, 0, 0], [0, 0, 0], [1, 1.3, 1]]];
  for (let i = 0; i < 26; i++) { const a = i * 0.7, r = 0.82 + 0.16 * rnd(i); nest.push([cyl(0.04, 0.05, 1.1, 5), [0xa9793f, 0xc59a5a, 0x8a6232][i % 3], [r * Math.sin(a), 0.12 + 0.26 * rnd(i + 40), r * Math.cos(a)], [0.2 * rnd(i), a, Math.PI / 2 + 0.25 * (rnd(i + 7) - 0.5)]]); }
  for (let i = 0; i < 14; i++) { const y = -0.75 + 1.6 * rnd(i + 20), a = i * 2.4, r = 0.8 * Math.sqrt(Math.max(0, 1 - y * y / 1.08)); spots.push([S(0.14 + 0.07 * rnd(i), 8), 0xf0883a, [r * 0.93 * Math.sin(a), y, r * 0.93 * Math.cos(a)]]); }
  const e = join(spots, m); e.position.y = 1.05; g.add(join(nest, m), e);
  g.traverse((x) => { if (x.isMesh) x.castShadow = true; });
  g.userData.tick = (t) => { const k = Math.max(0, Math.sin(t * 0.8) * 4 - 3); e.rotation.z = 0.13 * k * Math.sin(t * 17); };
  return g;
}

/** the young dragon: flies a little behind the learner's character. lead(): { x, z, y, yaw, go } */
export function pet(m, colour, lead, ground) {
  const g = new THREE.Group(), d = dragon(m, false, colour), at = { x: 0, z: 0, yaw: 0, set: false }; d.scale.setScalar(0.25); g.add(d);
  let joy = 0; g.userData.cheer = () => { joy = 2.5; };
  g.userData.tick = (t, dt) => {
    const l = lead(), side = l.yaw - 1.9, tx = l.x + 1.15 * Math.sin(side), tz = l.z + 1.15 * Math.cos(side), k = at.set ? Math.min(1, dt * 3.4) : 1;
    const dx = tx - at.x, dz = tz - at.z; at.x += dx * k; at.z += dz * k; at.set = true; joy = Math.max(0, joy - dt);
    const moving = Math.hypot(dx, dz) > 0.4, want = moving ? Math.atan2(dx, dz) : l.yaw, turn = Math.atan2(Math.sin(want - at.yaw), Math.cos(want - at.yaw)); at.yaw += turn * Math.min(1, dt * 6);
    g.position.set(at.x, ground(at.x, at.z) + 0.55 + 0.14 * Math.sin(t * 2.6) + (joy ? 0.9 * Math.sin(Math.min(1, joy) * 1.57) : 0), at.z); g.rotation.y = at.yaw + (joy ? joy * 5.03 : 0);
  };
  return g;
}

/** sky lanterns rising from the village; they are gone after about 16 seconds: done() */
export function feast(n, done) {
  const geo = new THREE.CylinderGeometry(0.3, 0.2, 0.55, 8), mat = new THREE.MeshBasicMaterial({ color: 0xffb04a }), o = new THREE.InstancedMesh(geo, mat, n), M = new THREE.Matrix4(), LONG = 16; let t0 = null, over = false;
  o.frustumCulled = false; for (let i = 0; i < n; i++) o.setColorAt(i, new THREE.Color([0xffe08a, 0xffb04a, 0xff8f5a, 0xffd0c0][i % 4]));
  o.userData.tick = (t) => {
    if (over) return; if (t0 === null) t0 = t; const s = t - t0;
    for (let i = 0; i < n; i++) {
      const k = Math.max(0, s - 4 * rnd(i)), a = i * 2.4, r = 3 + 13 * rnd(i + 50), y = 0.6 + k * (1.1 + 0.7 * rnd(i + 90)), f = Math.min(1, k) * Math.max(0, Math.min(1, (LONG - s) / 2)) * 1.25;
      M.makeScale(f, f, f).setPosition(r * Math.sin(a) + 0.5 * Math.sin(t * 0.6 + i), y, r * Math.cos(a) + 0.5 * Math.cos(t * 0.5 + i)); o.setMatrixAt(i, M);
    }
    o.instanceMatrix.needsUpdate = true; if (s > LONG) { over = true; o.removeFromParent(); geo.dispose(); mat.dispose(); o.dispose(); done(); }
  };
  return o;
}

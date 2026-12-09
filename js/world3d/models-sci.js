// 🧊 Concept models for Cambridge Lower Secondary Science Stage 7 (book "s7"): one looping 3D story per unit.
// Rules and format: WORLD_GUIDE.md ("Concept models"). Words live in js/world-models-sci.js.
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, gem, torus, group, rng, textSprite, emojiSprite, bar, arrow } from "./kit.js";

const PI = Math.PI, STONE = 0xb9b2a6, DARK = 0x2b2b3a, WHITE = 0xf7f4ec, RED = 0xd9483b, GOLD = 0xf2c14e;
// universal indicator colours for pH 0 … 14
const PH = [0xe8202a, 0xee3a24, 0xf26a22, 0xf7941d, 0xfbb917, 0xf5e11a, 0xc9dc2a, 0x4fb848, 0x2aa58a, 0x1f8fc4, 0x2a6fc0, 0x3a55b0, 0x4a3fa0, 0x5a2d91, 0x4b1f78];

const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };
const rot = function (o, x, y, z) { o.rotation.set(x || 0, y || 0, z || 0); return o; };
const scl = function (o, x, y, z) { o.scale.set(x, y === undefined ? x : y, z === undefined ? x : z); return o; };
const cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
const seg = function (k, a, b) { return cl((k - a) / (b - a)); };
const ease = function (x) { return x * x * (3 - 2 * x); };
const sseg = function (k, a, b) { return ease(seg(k, a, b)); };
const lerp = function (a, b, k) { return a + (b - a) * k; };
const tri = function (u) { return 2 * Math.abs(2 * (u - Math.floor(u + 0.5))) - 1; };
const wave = function (t) { return 0.5 + 0.5 * Math.sin(t * 8); };

/** a material of its own (may fade or change colour in tick). o: { glow, opacity, side } */
function own(color, o) {
  const op = o || {};
  const m = op.glow ? new THREE.MeshBasicMaterial({ color: color }) : new THREE.MeshLambertMaterial({ color: color, flatShading: !op.smooth });
  if (op.opacity) { m.transparent = true; m.opacity = op.opacity; m.depthWrite = false; }
  if (op.side) m.side = THREE.DoubleSide;
  return m;
}
/** a crowd of equal shapes: put(i, x, y, z, scale) then done() */
function crowd(n, geo, material) {
  const im = new THREE.InstancedMesh(geo, material, n);
  im.frustumCulled = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  return {
    mesh: im,
    put: function (i, x, y, z, k) { im.setMatrixAt(i, m.compose(p.set(x, y, z), q, s.set(k, k, k))); },
    done: function () { im.instanceMatrix.needsUpdate = true; }
  };
}
const base = function (r, color) { return cyl(r, r + 0.1, 0.16, color, 0, 0.08, 0, 18); };
/** burner flame standing on (x, y, z); set(h) with h = 0 … 1 */
function flame(x, y, z, h) {
  const g = group(cone(0.3, h, 0xff7a2a, 0, h / 2, 0, 7, { glow: true }), cone(0.16, h * 0.6, 0xffe27a, 0, h * 0.3, 0, 6, { glow: true }));
  g.position.set(x, y, z);
  g.userData.set = function (k, t) { const f = k * (0.9 + 0.1 * Math.sin(t * 17)); g.visible = k > 0.02; g.scale.set(0.6 + 0.4 * k, Math.max(0.01, f), 0.6 + 0.4 * k); };
  return g;
}
const show = function (o, on) { o.visible = !!on; };

export const MODELS = {
  // ---------- Unit 1 · a plant cell cut open ----------
  "sc-plant-cell": function () {
    const G = 0x58b85c, MEM = 0xf6c85f;
    const wall = group(box(3.4, 4.4, 0.16, G, 0, 0, -1.02), box(0.16, 4.4, 2.2, G, -1.62, 0, 0), box(0.16, 4.4, 2.2, G, 1.62, 0, 0),
      box(3.4, 0.16, 2.2, G, 0, -2.12, 0), box(3.4, 0.16, 2.2, G, 0, 2.12, 0));
    const front = box(3.4, 4.4, 0.16, G, 0, 0, 1.02);
    const membrane = group(box(3.06, 4.06, 0.05, MEM, 0, 0, -0.92), box(0.05, 4.06, 1.9, MEM, -1.52, 0, 0), box(0.05, 4.06, 1.9, MEM, 1.52, 0, 0),
      box(3.06, 0.05, 1.9, MEM, 0, -2.02, 0), box(3.06, 0.05, 1.9, MEM, 0, 2.02, 0));
    const cyto = new THREE.Mesh(new THREE.BoxGeometry(3, 4, 1.85), own(0xc8f0a8, { opacity: 0.22 }));
    const vac = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), own(0x8fd3ff, { opacity: 0.6 }));
    vac.position.set(0.2, 0.1, -0.1);
    const nucleus = group(ball(0.4, 0x8a5cc7, 0, 0, 0, { smooth: true }), ball(0.15, 0x5a3794, 0.08, 0.05, 0.3));
    nucleus.position.set(-1, -1.45, 0.45);
    const chl = [], zs = [0.55, 0.2, 0.7];
    for (let i = 0; i < 11; i++) chl.push(scl(ball(0.2, 0x2f9e44, 0, 0, 0, { smooth: true }), 1.5, 0.8, 1));
    at(chl[9], 1.15, -1.5, 0.6); at(chl[10], 1.2, -1.78, 0.1);
    const chloro = group.apply(null, chl);
    const mito = group(scl(ball(0.13, 0xff8a3d, -1.15, 1.45, 0.8), 1.8, 0.8, 0.8), scl(ball(0.13, 0xff8a3d, 0.95, 1.65, 0.8), 1.8, 0.8, 0.8), scl(ball(0.13, 0xff8a3d, 0.2, -1.8, 0.8), 1.8, 0.8, 0.8));
    const spots = [[-1.62, 1.8, 1.25], [1.5, 0.9, 1.2], [-0.95, 0.4, 1.05], [-1, -0.9, 0.9], [1.2, -1, 1], [0.2, 0.1, 0.75]];
    const cell = group(wall, front, membrane, cyto, vac, nucleus, chloro, mito);
    spots.forEach(function (p, i) { cell.add(at(textSprite(String(i + 1), 0.32), p[0], p[1], p[2])); });
    const ptr = gem(0.16, 0xfff2a0, 0, 0, 0, { glow: true });
    cell.add(ptr);
    cell.position.y = 2.5;
    const P = 14;
    cell.userData.tick = function (t) {
      const k = (t % P) / P;
      const open = sseg(k, 0, 0.09) * (1 - sseg(k, 0.91, 1)), s = 1 - 0.88 * open;
      front.scale.y = s; front.position.y = -2.2 + 4.4 * s / 2;
      const idx = k < 0.1 || k >= 0.88 ? -1 : Math.floor((k - 0.1) / 0.13), w = wave(t);
      wall.scale.setScalar(idx === 0 ? 1 + 0.025 * w : 1);
      membrane.scale.setScalar(idx === 1 ? 1 + 0.03 * w : 1);
      cyto.scale.setScalar(idx === 2 ? 0.97 + 0.03 * w : 1);
      nucleus.scale.setScalar(idx === 3 ? 1 + 0.3 * w : 1);
      vac.scale.set(0.95, 1.45, 0.6).multiplyScalar(idx === 5 ? 1 + 0.06 * w : 1);
      for (let i = 0; i < 9; i++) {                           // the cytoplasm streams, carrying the chloroplasts round
        const a = t * 0.25 + i / 9 * PI * 2;
        chl[i].position.set(0.1 + 1.05 * Math.cos(a), 0.1 + 1.65 * Math.sin(a), zs[i % 3]);
        chl[i].rotation.z = a + PI / 2;
      }
      chloro.scale.setScalar(idx === 4 ? 1 + 0.04 * w : 1);
      ptr.visible = idx >= 0;
      if (idx >= 0) { const p = spots[idx]; ptr.position.set(p[0], p[1] + 0.42 + 0.06 * Math.sin(t * 5), p[2]); ptr.rotation.y = t * 2; }
      cell.rotation.y = Math.sin(t * 0.4) * 0.25;
    };
    return group(base(2.4, 0x6b7a8f), cell);
  },

  // ---------- Unit 2 · particles in a solid, a liquid and a gas ----------
  "sc-states": function () {
    const g = group(base(2.7, 0x6b7a8f), cyl(0.5, 0.65, 0.35, DARK, 0, 0.33, 0, 10));
    const fl = flame(0, 0.5, 0, 0.8);
    g.add(fl, rot(torus(1.3, 0.04, DARK, 0, 1.3, 0), PI / 2));
    for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + 0.5; g.add(bar([Math.cos(a) * 1.6, 0.16, Math.sin(a) * 1.6], [Math.cos(a) * 1.3, 1.3, Math.sin(a) * 1.3], 0.04, DARK)); }
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3.1, 18), own(0xbfe9ff, { opacity: 0.16 })));
    g.children[g.children.length - 1].position.y = 2.9;
    g.add(rot(torus(1.5, 0.04, WHITE, 0, 4.45, 0), PI / 2));
    // thermometer
    const merc = cyl(0.05, 0.05, 1, 0xff4a3a, 2.3, 1.7, 0.6, 6, { glow: true });
    g.add(cyl(0.1, 0.1, 2.5, 0xffffff, 2.3, 2.4, 0.6, 8, { opacity: 0.4, key: "tube" }), ball(0.17, 0xff4a3a, 2.3, 1.1, 0.6, { glow: true }), merc, cyl(0.3, 0.3, 0.9, STONE, 2.3, 0.55, 0.6, 8));
    const N = 48, r = rng(21), ps = [];
    for (let n = 0; n < N; n++) {
      const i = n % 4, l = Math.floor(n / 4) % 4, j = Math.floor(n / 16);
      ps.push({ j: j, lx: (i - 1.5) * 0.4, ly: 1.55 + j * 0.4, lz: (l - 1.5) * 0.4, qx: (i - 1.5) * 0.52 + (r() - 0.5) * 0.2, qz: (l - 1.5) * 0.52 + (r() - 0.5) * 0.2,
        v: [0.17 + r() * 0.2, 0.15 + r() * 0.2, 0.17 + r() * 0.2], p: [r(), r(), r()], st: (2 - j) / 2 * 0.7 + r() * 0.3, ph: r() * 6 });
    }
    const dots = crowd(N, new THREE.IcosahedronGeometry(0.18, 1), mat(0x4aa8ff));
    g.add(dots.mesh);
    const lab = ["(s)", "(l)", "(g)"].map(function (s) { return at(textSprite(s, 0.5), -2.2, 3.3, 0.7); });
    lab.forEach(function (s) { g.add(s); });
    const P = 16, W = [0.5, -0.35, 0.25];
    g.userData.tick = function (t) {
      const k = (t % P) / P, C = sseg(k, 0.86, 0.98);
      const M1 = seg(k, 0.12, 0.3) * (1 - C), M2 = seg(k, 0.45, 0.66) * (1 - C);
      const T = lerp(0.12 + 0.24 * seg(k, 0.04, 0.12) + 0.3 * seg(k, 0.3, 0.45) + 0.3 * seg(k, 0.66, 0.78), 0.12, C);
      fl.userData.set(seg(k, 0.03, 0.1) * (1 - seg(k, 0.78, 0.84)), t);
      merc.scale.y = 0.3 + 2 * T; merc.position.y = 1.2 + merc.scale.y / 2;
      for (let n = 0; n < N; n++) {
        const o = ps[n], m1 = ease(cl(M1 * 1.5 - (1 - o.st) * 0.5)), m2 = ease(cl(M2 * 1.5 - o.st * 0.5));
        const vib = 0.02 + 0.05 * T;
        let x = o.lx + Math.sin(t * 21 + o.ph) * vib, y = o.ly + Math.sin(t * 19 + o.ph * 2) * vib, z = o.lz + Math.cos(t * 23 + o.ph) * vib;
        if (m1 > 0) {                                         // liquid: layers slide past each other
          const a = t * W[o.j], ca = Math.cos(a), sa = Math.sin(a);
          x = lerp(x, o.qx * ca - o.qz * sa, m1); z = lerp(z, o.qx * sa + o.qz * ca, m1);
          y = lerp(y, 1.55 + o.j * 0.36 + Math.sin(t * 3 + o.ph) * 0.04, m1);
        }
        if (m2 > 0) {                                         // gas: far apart, fast, in every direction
          x = lerp(x, tri(t * o.v[0] + o.p[0]), m2); z = lerp(z, tri(t * o.v[2] + o.p[2]), m2);
          y = lerp(y, 1.6 + (tri(t * o.v[1] + o.p[1]) * 0.5 + 0.5) * 2.6, m2);
        }
        dots.put(n, x, y, z, 1);
      }
      dots.done();
      show(lab[0], M1 < 0.5); show(lab[1], M1 >= 0.5 && M2 < 0.5); show(lab[2], M2 >= 0.5);
    };
    return g;
  },

  // ---------- Unit 3 · gravity keeps the planets in orbit round the Sun ----------
  "sc-solar": function () {
    const sys = group(ball(0.55, 0xffc930, 0, 0, 0, { glow: true, smooth: true }));
    const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78, 2), own(0xffe27a, { glow: true, opacity: 0.28 }));
    sys.add(halo);
    const defs = [[0.95, 0.13, 0xb7a58f, 6], [1.5, 0.2, 0xe8b05a, 3], [2.2, 0.22, 0x3f8fd8, 2], [3, 0.16, 0xd9603b, 1]], pivots = [];
    defs.forEach(function (d) {
      sys.add(rot(torus(d[0], 0.014, 0x9fb4e8, 0, 0, 0, { glow: true }), PI / 2));
      const pv = group(ball(d[1], d[2], d[0], 0, 0, { smooth: true }));
      pivots.push(pv); sys.add(pv);
    });
    const earth = pivots[2];
    earth.add(ball(0.1, 0x4fb848, 2.2, 0.16, 0.08), arrow([1.9, 0, 0], [1.1, 0, 0], 0.035, 0xff5a5a, { glow: true }));
    const moon = group(ball(0.07, 0xd8d8d8, 0.42, 0, 0));
    moon.position.x = 2.2; earth.add(moon);
    const ghost = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 2), own(0x9fd0ff, { opacity: 0.55 }));
    const way = arrow([-2.2, 0, 0.3], [-2.2, 0, 1.9], 0.03, 0xffffff, { opacity: 0.55, key: "way" });
    sys.add(ghost, way);
    sys.position.y = 2.9; sys.rotation.x = 0.38;
    const P = 16;
    sys.userData.tick = function (t) {
      const k = (t % P) / P;
      pivots.forEach(function (pv, i) { pv.rotation.y = k * PI * 2 * defs[i][3]; pv.children[0].rotation.y = t; });
      moon.rotation.y = t * 2.2;
      halo.scale.setScalar(1 + 0.08 * Math.sin(t * 3));
      const u = seg(k, 0.25, 0.34);                           // "without gravity": straight on, away from the orbit
      show(ghost, u > 0 && u < 1); show(way, k > 0.25 && k < 0.42);
      ghost.position.set(-2.2, 0, u * 1.9); ghost.scale.setScalar(Math.max(0.05, 1 - u * 0.7));
    };
    return group(base(1.4, 0x3a3f6a), cyl(0.06, 0.1, 2.3, 0x3a3f6a, 0, 1.25, 0, 6), sys);
  },

  // ---------- Unit 4 · a key sorts living things with yes / no questions ----------
  "sc-key": function () {
    const YES = 0x39c46a, NO = 0xe8504a;
    const Nd = [[0, 5.3, -0.4], [-1.55, 3.5, 0.1], [1.55, 3.5, 0.1]], Lf = [[-2.3, 1.5, 0.7], [-0.8, 1.5, 0.7], [0.8, 1.5, 0.7], [2.3, 1.5, 0.7]];
    const g = group(box(5.6, 0.14, 1.2, 0x6b7a8f, 0, 0.07, 0.7));
    g.add(bar(Nd[0], Nd[1], 0.05, NO, { glow: true }), bar(Nd[0], Nd[2], 0.05, YES, { glow: true }));
    Lf.forEach(function (p, i) {
      g.add(bar(Nd[i < 2 ? 1 : 2], [p[0], p[1] - 0.3, p[2]], 0.05, i % 2 ? YES : NO, { glow: true }));
      g.add(cyl(0.55, 0.45, 0.12, WHITE, p[0], p[1] - 0.36, p[2], 10), cyl(0.07, 0.07, p[1] - 0.5, STONE, p[0], (p[1] - 0.4) / 2, p[2], 6));
    });
    const nodes = Nd.map(function (p, i) { const n = gem(0.26, 0x7a5cc7, p[0], p[1], p[2], { glow: true }); g.add(n, at(textSprite(String(i + 1), 0.36), p[0], p[1] + 0.55, p[2])); return n; });
    g.add(at(textSprite("✗", 0.4, { color: "#c23a34" }), -1.15, 4.75, 0), at(textSprite("✓", 0.4, { color: "#1f8f4a" }), 1.15, 4.75, 0));
    // the four creatures: worm, snail, beetle (6 legs), spider (8 legs)
    const worm = group();
    for (let i = 0; i < 5; i++) worm.add(ball(0.12, 0xf29ab0, (i - 2) * 0.19, -0.12 + (i % 2) * 0.07, 0));
    const snail = group(scl(ball(0.2, 0xe8c39a, 0.05, -0.12, 0), 1.9, 0.6, 0.8), ball(0.27, 0xb5651d, -0.08, 0.14, 0), rot(torus(0.14, 0.045, 0x8a4a12, -0.08, 0.14, 0.24), 0, 0, 0),
      bar([0.32, -0.05, 0.07], [0.42, 0.2, 0.1], 0.02, 0xe8c39a), bar([0.32, -0.05, -0.07], [0.42, 0.2, -0.1], 0.02, 0xe8c39a));
    const beetle = group(scl(ball(0.28, RED, 0, 0, 0), 1.2, 0.7, 0.9), ball(0.14, DARK, 0.36, 0, 0));
    [-1, 1].forEach(function (s) { for (let j = -1; j <= 1; j++) beetle.add(bar([j * 0.18, 0, s * 0.2], [j * 0.24, -0.25, s * 0.45], 0.025, DARK)); });
    const spider = group(ball(0.24, 0x4a4458, 0, 0, 0), ball(0.15, 0x4a4458, 0.3, 0.02, 0));
    [-1, 1].forEach(function (s) { for (let j = 0; j < 4; j++) spider.add(bar([(j - 1.5) * 0.1, 0.05, s * 0.15], [(j - 1.5) * 0.32, -0.25, s * 0.55], 0.022, DARK)); });
    const cr = [worm, snail, beetle, spider];
    cr.forEach(function (c) { g.add(c); });
    const P = 16, F = 0.45;
    g.userData.tick = function (t) {
      const k = (t % P) / P, gone = 1 - seg(k, 0.975, 1);
      let hot = -1;
      cr.forEach(function (c, i) {
        const u = (k - 0.02 - i * 0.24) / 0.23, a = Nd[0], b = Nd[i < 2 ? 1 : 2], l = Lf[i];
        show(c, u > 0);
        if (u <= 0) return;
        const m1 = sseg(u, 0.3, 0.55), m2 = sseg(u, 0.7, 1);
        let x = lerp(a[0], b[0], m1), y = lerp(a[1], b[1], m1), z = lerp(a[2] + F, b[2] + F, m1);
        x = lerp(x, l[0], m2); y = lerp(y, l[1], m2); z = lerp(z, l[2], m2);
        c.position.set(x, y + (u < 1 ? Math.abs(Math.sin(t * 6)) * 0.05 : 0), z);
        c.scale.setScalar(Math.max(0.01, ease(cl(u / 0.15)) * gone));
        c.rotation.y = u < 1 ? Math.sin(t * 3) * 0.4 : 0.3;
        if (u < 0.3) hot = 0; else if (u >= 0.55 && u < 0.7) hot = i < 2 ? 1 : 2;
      });
      nodes.forEach(function (n, i) { n.scale.setScalar(i === hot ? 1.2 + 0.35 * wave(t) : 1); n.rotation.y = t; });
    };
    return g;
  },

  // ---------- Unit 5 · the pH scale and universal indicator ----------
  "sc-ph": function () {
    const g = group(base(3, 0x6b7a8f));
    const bz = function (p) { return 0.7 + (p - 7) * (p - 7) * 0.012; };
    const blocks = PH.map(function (c, i) { const b = box(0.34, 0.5, 0.5, c, (i - 7) * 0.38, 0.41, bz(i)); g.add(b); return b; });
    [0, 7, 14].forEach(function (i) { g.add(at(textSprite(String(i), 0.3), (i - 7) * 0.38, 1.25, bz(i) + 0.1)); });
    const Z = -0.7, liquid = own(0xe8eef2, { smooth: true });
    g.add(cyl(0.9, 1, 0.5, STONE, 0, 0.41, Z, 12), cyl(0.5, 0.92, 0.95, liquid, 0, 1.2, Z, 14),
      cyl(0.28, 1, 1.7, 0xdff3ff, 0, 1.55, Z, 14, { opacity: 0.22, key: "glass" }), cyl(0.28, 0.28, 0.5, 0xdff3ff, 0, 2.65, Z, 14, { opacity: 0.22, key: "glass" }),
      cyl(0.07, 0.03, 0.6, WHITE, 0, 3.7, Z, 6), ball(0.17, DARK, 0, 4.1, Z));
    const drop = ball(0.08, 0x7ad67a, 0, 3, Z, { glow: true });
    const ptr = rot(cone(0.17, 0.42, 0xffffff, 0, 1, 0, 8, { glow: true }), PI);
    g.add(drop, ptr);
    const stops = [2, 7, 10], pale = new THREE.Color(0xe8eef2), cols = stops.map(function (p) { return new THREE.Color(PH[p]); });
    const emo = ["🍋", "💧", "🧼"].map(function (e) { const s = at(emojiSprite(e, 0.9), 1.4, 3.1, Z + 0.2); g.add(s); return s; });
    const lab = stops.map(function (p) { const s = at(textSprite("pH " + p, 0.46), -1.5, 3.1, Z + 0.2); g.add(s); return s; });
    const P = 15;
    g.userData.tick = function (t) {
      const q = (t % P) / P * 3, j = Math.min(2, Math.floor(q)), u = q - j, prev = (j + 2) % 3;
      const p = lerp(stops[prev], stops[j], sseg(u, 0, 0.25)), c = sseg(u, 0.42, 0.6);
      ptr.position.set((p - 7) * 0.38, 1.02 + 0.06 * Math.sin(t * 5), bz(p));
      const d = seg(u, 0.28, 0.42);
      show(drop, d > 0 && d < 1); drop.position.y = lerp(3.35, 1.7, d * d);
      if (u < 0.42) liquid.color.lerpColors(cols[prev], pale, sseg(u, 0, 0.12)); else liquid.color.lerpColors(pale, cols[j], c);
      blocks.forEach(function (b, i) { b.position.y = 0.41 + (i === stops[j] ? 0.28 * c * (1 - seg(u, 0.95, 1)) : 0); });
      emo.forEach(function (s, i) { show(s, i === j && u > 0.04 && u < 0.97); s.scale.setScalar(0.9 * (0.6 + 0.4 * sseg(u, 0.04, 0.12))); });
      lab.forEach(function (s, i) { show(s, i === j && u > 0.6 && u < 0.97); });
    };
    return g;
  },

  // ---------- Unit 6 · the layers inside the Earth ----------
  "sc-earth": function () {
    const R = [2.2, 2.05, 1.25, 0.62], COL = [0x8a6a4a, 0xe2572b, 0xf59e2a, 0xffe27a], GLOW = [0.05, 0.25, 0.55, 0.8];
    const mats = COL.map(function (c, i) { const m = own(c, { side: true }); m.emissive = new THREE.Color(c); m.emissiveIntensity = GLOW[i]; return m; });
    const pv = group(new THREE.Mesh(new THREE.SphereGeometry(2.2, 20, 14, PI, PI * 1.5), mat(0x3f8fd8)));
    [[-0.6, 0.5, 0.62], [-0.8, -0.2, -0.55], [0.5, 0.4, -0.75], [0.2, 0.85, -0.45], [-0.5, -0.7, 0.5]].forEach(function (d, i) {
      const n = Math.hypot(d[0], d[1], d[2]) / 1.98;
      pv.add(scl(ball(0.45 + (i % 2) * 0.15, 0x4fb848, d[0] / n, d[1] / n, d[2] / n), 1, 1, 1));
    });
    [0, -PI / 2].forEach(function (ry) {                      // the two flat faces of the cut
      for (let i = 0; i < 4; i++) {
        const f = new THREE.Mesh(new THREE.RingGeometry(i < 3 ? R[i + 1] : 0, R[i], 24, 1, -PI / 2, PI), mats[i]);
        f.rotation.y = ry; pv.add(f);
      }
    });
    pv.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 2), mats[3]));
    const flow = [];
    for (let i = 0; i < 8; i++) { const d = ball(0.06, 0xffd27a, 0, 0, 0.04, { glow: true }); flow.push(d); pv.add(d); }
    const mid = [2.13, 1.65, 0.93], A = 0.6;
    mid.forEach(function (r, i) { pv.add(at(textSprite(String(i + 1), 0.32), r * Math.cos(A), r * Math.sin(A), 0.14)); });
    pv.add(at(textSprite("4", 0.32), 0.48, 0.2, 0.48));
    const probe = gem(0.15, 0xffffff, 0, 0, 0.16, { glow: true });
    pv.add(probe);
    pv.position.y = 2.65;
    const P = 14, stop = [2.13, 1.65, 0.93, 0.72], B = -0.35;
    pv.userData.tick = function (t) {
      const k = (t % P) / P, q = seg(k, 0.06, 0.86) * 4, idx = Math.min(3, Math.floor(q)), u = q - idx, back = sseg(k, 0.88, 0.98);
      const r = lerp(lerp(idx ? stop[idx - 1] : 2.7, stop[idx], sseg(u, 0, 0.4)), 2.7, back);
      probe.position.set(r * Math.cos(B), r * Math.sin(B), 0.16); probe.rotation.y = t * 3;
      const on = k > 0.06 && k < 0.86 && u > 0.4 ? idx : -1;
      mats.forEach(function (m, i) { m.emissiveIntensity = GLOW[i] + (i === on ? 0.25 + 0.4 * wave(t) : 0); });
      flow.forEach(function (d, i) {                          // slow currents in the hot mantle
        const cell = i < 4 ? 0.25 : -1.0, a = t * 0.5 * (i < 4 ? 1 : -1) + (i % 4) * PI / 2;
        const rr = 1.65 + 0.27 * Math.cos(a), an = cell + 0.3 * Math.sin(a);
        d.position.set(rr * Math.cos(an), rr * Math.sin(an), 0.04);
      });
      pv.rotation.y = -PI / 4 + 0.3 * Math.sin(t * 0.45);
    };
    return group(base(1.6, 0x3a3f6a), cyl(0.5, 0.9, 0.5, 0x3a3f6a, 0, 0.35, 0, 10), pv);
  },

  // ---------- Unit 6 (second) · solar and lunar eclipses ----------
  "sc-eclipse": function () {
    const Y = 3, EX = 0.9, OR = 1.25;
    const g = group(base(2.9, 0x3a3f6a), cyl(0.05, 0.08, Y - 0.9, 0x3a3f6a, -2.3, (Y - 0.9) / 2 + 0.1, 0, 6), cyl(0.05, 0.08, Y - 0.6, 0x3a3f6a, EX, (Y - 0.6) / 2 + 0.1, 0, 6));
    const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.98, 2), own(0xffe27a, { glow: true, opacity: 0.25 }));
    halo.position.set(-2.3, Y, 0);
    const light = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 2.1, 14, 1, true), own(0xfff2a0, { glow: true, opacity: 0.16, side: true }));
    light.position.set(-0.65, Y, 0); light.rotation.z = -PI / 2;
    const umbra = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2, 14), own(0x10102a, { glow: true, opacity: 0.4 }));
    umbra.position.set(EX + 1, Y, 0); umbra.rotation.z = -PI / 2;
    const moonMat = own(0xdcdcdc, { smooth: true }), moon = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 2), moonMat);
    const shade = bar([EX - OR + 0.15, Y, 0], [EX - 0.5, Y, 0], 0.07, 0x10102a, { glow: true, opacity: 0.5, key: "shade" });
    const spot = scl(ball(0.13, 0x10102a, EX - 0.54, Y, 0, { glow: true }), 0.4, 1, 1);
    g.add(ball(0.8, 0xffc930, -2.3, Y, 0, { glow: true, smooth: true }), halo, light, ball(0.55, 0x3f8fd8, EX, Y, 0, { smooth: true }),
      ball(0.2, 0x4fb848, EX - 0.2, Y + 0.3, 0.36), ball(0.16, 0x4fb848, EX + 0.25, Y - 0.2, 0.4), rot(torus(OR, 0.012, 0x9fb4e8, EX, Y, 0, { glow: true }), PI / 2), umbra, moon, shade, spot);
    const full = new THREE.Color(0xdcdcdc), dark = new THREE.Color(0x8a3324);
    const P = 14;
    g.userData.tick = function (t) {
      const k = (t % P) / P, a = PI * 2 * k - 0.38 * Math.sin(PI * 4 * k);     // slows down at both line-ups
      moon.position.set(EX + OR * Math.cos(a), Y, -OR * Math.sin(a));
      const dl = Math.min(a, PI * 2 - a), ds = Math.abs(a - PI);
      moonMat.color.lerpColors(full, dark, 1 - sseg(dl, 0.1, 0.34));
      const s = 1 - sseg(ds, 0.08, 0.22);
      show(shade, s > 0.02); show(spot, s > 0.02);
      spot.scale.set(0.4, s, s); shade.scale.set(s, 1, s);
      halo.scale.setScalar(1 + 0.06 * Math.sin(t * 3));
    };
    return g;
  },

  // ---------- Unit 7 · a food chain, and decomposers returning the nutrients ----------
  "sc-foodchain": function () {
    const Pl = [-2, 0.2, 0.4], Rb = [0, 0.2, 1.7], Fx = [2, 0.2, 0.4], Mu = [0, 0.2, -1.6], Sn = [-2, 5.2, -0.6];
    const g = group(cyl(3, 3.1, 0.2, 0x7ac66a, 0, 0.1, 0, 18), cyl(1, 1, 0.06, 0x7a5230, Mu[0], 0.21, Mu[2], 10));
    const LEAF = 0x3fae55;
    const plant = group(cyl(0.06, 0.08, 1.4, LEAF, 0, 0.7, 0, 5), ball(0.22, GOLD, 0, 1.5, 0));
    [[0.3, 0.45, 0.1], [-0.3, 0.75, -0.1], [0.25, 1.05, -0.15], [-0.22, 1.2, 0.15]].forEach(function (p) { plant.add(scl(ball(0.3, LEAF, p[0], p[1], p[2]), 1.5, 0.35, 0.8)); });
    for (let i = 0; i < 5; i++) plant.add(ball(0.11, 0xff8fb8, Math.cos(i * 1.257) * 0.26, 1.5 + Math.sin(i * 1.257) * 0.26, 0.05));
    at(plant, Pl[0], Pl[1], Pl[2]);
    const FUR = 0xf1ece4;
    const rabbit = group(scl(ball(0.36, FUR, 0, 0.36, 0), 1.3, 1, 1), ball(0.24, FUR, 0.42, 0.68, 0), scl(ball(0.1, FUR, 0.4, 1.04, 0.1), 0.6, 2.2, 0.6), scl(ball(0.1, FUR, 0.4, 1.04, -0.1), 0.6, 2.2, 0.6), ball(0.1, WHITE, -0.5, 0.42, 0));
    at(rabbit, Rb[0], Rb[1], Rb[2]); rabbit.rotation.y = PI * 0.85;
    const OR = 0xe8772e;
    const fox = group(scl(ball(0.42, OR, 0, 0.6, 0), 1.6, 0.9, 0.9), rot(cone(0.26, 0.5, OR, -0.78, 0.8, 0, 6), 0, 0, PI / 2), cone(0.08, 0.22, OR, -0.6, 1.1, 0.14, 4), cone(0.08, 0.22, OR, -0.6, 1.1, -0.14, 4),
      rot(cone(0.2, 0.8, OR, 0.9, 0.8, 0, 6), 0, 0, -1), ball(0.11, WHITE, 1.22, 1.0, 0));
    [[-0.4, 0.2], [-0.4, -0.2], [0.4, 0.2], [0.4, -0.2]].forEach(function (p) { fox.add(cyl(0.06, 0.06, 0.4, DARK, p[0], 0.2, p[1], 5)); });
    at(fox, Fx[0], Fx[1], Fx[2]); fox.rotation.y = -0.5;
    const fungi = group();
    [[0, 0, 1], [0.5, 0.25, 0.7], [-0.45, 0.2, 0.8]].forEach(function (p) { const m = group(cyl(0.1, 0.13, 0.4, WHITE, 0, 0.2, 0, 6), scl(ball(0.32, RED, 0, 0.45, 0), 1, 0.6, 1), ball(0.06, WHITE, 0.12, 0.6, 0.12)); at(m, p[0], 0, p[1]); m.scale.setScalar(p[2]); fungi.add(m); });
    const germs = [];
    for (let i = 0; i < 6; i++) { const b = ball(0.06, 0x6ff0d8, 0, 0.12, 0, { glow: true }); germs.push(b); fungi.add(b); }
    at(fungi, Mu[0], Mu[1], Mu[2]);
    const sun = group(ball(0.5, 0xffc930, 0, 0, 0, { glow: true, smooth: true }));
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; sun.add(rot(cone(0.1, 0.3, 0xffc930, Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0, 4, { glow: true }), 0, 0, a - PI / 2)); }
    at(sun, Sn[0], Sn[1], Sn[2]);
    const EN = 0xff9a2a, NU = 0x35d6c8, DEAD = 0x9a6b3a;
    g.add(plant, rabbit, fox, fungi, sun,
      arrow([-1.5, 0.4, 0.95], [-0.6, 0.4, 1.55], 0.04, EN, { glow: true }), arrow([0.6, 0.4, 1.55], [1.5, 0.4, 0.95], 0.04, EN, { glow: true }),
      arrow([1.6, 0.35, -0.3], [0.7, 0.35, -1.3], 0.04, DEAD), arrow([-0.7, 0.35, -1.3], [-1.6, 0.35, -0.3], 0.04, NU, { glow: true }));
    // travelling blobs: [from, to, colour, size, arc height, stage start, stage end]
    const top = function (p, h) { return [p[0], p[1] + h, p[2]]; };
    const runs = [[Sn, top(Pl, 1.5), 0xffe27a, 0.13, 0, 0, 0.2], [top(Pl, 1), top(Rb, 0.6), EN, 0.17, 0.7, 0.2, 0.4], [top(Rb, 0.6), top(Fx, 0.7), EN, 0.1, 0.7, 0.4, 0.6],
      [top(Fx, 0.5), top(Mu, 0.3), DEAD, 0.1, 0.5, 0.6, 0.8], [top(Rb, 0.4), top(Mu, 0.3), DEAD, 0.1, 0.5, 0.6, 0.8], [top(Pl, 0.4), top(Mu, 0.3), DEAD, 0.1, 0.5, 0.6, 0.8],
      [top(Mu, 0.1), top(Pl, 0.1), NU, 0.1, 0.12, 0.8, 1]];
    const blobs = [];
    runs.forEach(function (r, ri) { for (let j = 0; j < (ri > 2 && ri < 6 ? 2 : 3); j++) { const b = ball(r[3], r[2], 0, 1, 0, { glow: true }); blobs.push({ b: b, r: r, j: j }); g.add(b); } });
    const P = 16;
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      blobs.forEach(function (o) {
        const r = o.r, s0 = seg(k, r[5], r[6]) * 1.5 - o.j * 0.25, s = cl(s0), A = r[0], B = r[1];
        show(o.b, s0 > 0 && s0 < 1);
        o.b.position.set(lerp(A[0], B[0], s), lerp(A[1], B[1], s) + Math.sin(PI * s) * r[4], lerp(A[2], B[2], s));
      });
      const hop = function (a, b) { return k > a && k < b ? Math.abs(Math.sin(t * 7)) : 0; };
      plant.scale.setScalar(1 + 0.08 * hop(0.06, 0.22) + 0.08 * hop(0.9, 1));
      rabbit.position.y = Rb[1] + 0.22 * hop(0.3, 0.42);
      fox.position.y = Fx[1] + 0.16 * hop(0.5, 0.62);
      fungi.scale.setScalar(1 + 0.15 * hop(0.7, 0.82));
      germs.forEach(function (b, i) { b.position.set(Math.cos(t * 1.3 + i * 1.05) * (0.5 + 0.25 * Math.sin(t * 2 + i)), 0.12, Math.sin(t * 1.3 + i * 1.05) * 0.6); });
      sun.rotation.z = t * 0.4;
    };
    return g;
  },

  // ---------- Unit 8 · a chemical reaction: iron + sulfur → iron sulfide ----------
  "sc-reaction": function () {
    const g = group(base(2.6, 0x6b7a8f), cyl(0.4, 0.55, 0.5, DARK, 0, 0.41, 0, 10), cyl(1.9, 1.6, 0.25, 0xd8d0c4, 0, 1.9, 0, 14));
    const fl = flame(0, 0.66, 0, 1.05);
    g.add(fl);
    for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + 0.5; g.add(bar([Math.cos(a) * 1.8, 0.16, Math.sin(a) * 1.8], [Math.cos(a) * 1.55, 1.8, Math.sin(a) * 1.55], 0.04, DARK)); }
    const CY = 3.2, D = 0.5, r = rng(8), atoms = [], cnt = [0, 0];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let l = 0; l < 2; l++) {
      const kind = (i + j + l) % 2, n = cnt[kind]++, side = kind ? 1 : -1;
      atoms.push({ kind: kind, n: n, L: [(i - 1.5) * D, CY + (j - 1.5) * D, (l - 0.5) * D],
        S: [side * (1.33 + (n % 2) * 0.42), 2.45 + Math.floor(n / 4) * 0.42, ((Math.floor(n / 2) % 2) - 0.5) * 0.42],
        M: [(r() - 0.5) * 2.6, 2.5 + r() * 1.4, (r() - 0.5) * 1], st: r(), ph: r() * 6 });
    }
    const geo = new THREE.IcosahedronGeometry(0.2, 1);
    const fe = crowd(16, geo, mat(0x8d97a8)), su = crowd(16, geo, mat(0xf5d820));
    // bonds of the new compound: every atom joined to its neighbours
    const bonds = [], X = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), PI / 2), Zq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), PI / 2), Yq = new THREE.Quaternion();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let l = 0; l < 2; l++) {
      const x = (i - 1.5) * D, y = CY + (j - 1.5) * D, z = (l - 0.5) * D;
      if (i < 3) bonds.push([x + D / 2, y, z, X]);
      if (j < 3) bonds.push([x, y + D / 2, z, Yq]);
      if (l < 1) bonds.push([x, y, z + D / 2, Zq]);
    }
    const bm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, D, 5), mat(0xffffff, { glow: true }), bonds.length);
    bm.frustumCulled = false;
    const glowM = own(0xff5a2a, { glow: true, opacity: 0.01 }), glow = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 2), glowM);
    glow.position.set(0, CY, 0); glow.scale.set(1.1, 1.05, 0.7);
    const lFe = at(textSprite("Fe", 0.42), -1.6, 4.5, 0), lS = at(textSprite("S", 0.42), 1.6, 4.5, 0), lFeS = at(textSprite("FeS", 0.5), 0, 4.75, 0.3);
    g.add(fe.mesh, su.mesh, bm, glow, lFe, lS, lFeS, at(textSprite("Fe + S → FeS", 0.4), 0, 5.6, 0));
    const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), sv = new THREE.Vector3();
    const P = 14;
    g.userData.tick = function (t) {
      const k = (t % P) / P, mix = sseg(k, 0.12, 0.3), R = seg(k, 0.48, 0.68), back = sseg(k, 0.9, 1);
      const heat = seg(k, 0.3, 0.38) * (1 - seg(k, 0.7, 0.76));
      fl.userData.set(heat, t);
      atoms.forEach(function (o) {
        const re = ease(cl(R * 1.6 - o.st * 0.6)), free = mix * (1 - re), jig = (0.03 + 0.1 * heat) * free + 0.012;
        const out = [0, 0, 0];
        for (let c = 0; c < 3; c++) {
          const drift = Math.sin(t * (0.9 + o.st) + o.ph + c * 2) * 0.22 * free + Math.sin(t * 18 + o.ph * (c + 1)) * jig;
          out[c] = lerp(lerp(lerp(o.S[c], o.M[c], mix), o.L[c], re), o.S[c], back) + drift * (1 - back);
        }
        (o.kind ? su : fe).put(o.n, out[0], out[1], out[2], 1);
      });
      fe.done(); su.done();
      const b = Math.max(0.001, sseg(k, 0.66, 0.72) * (1 - seg(k, 0.9, 0.93)));
      bonds.forEach(function (p, i) { bm.setMatrixAt(i, m4.compose(v.set(p[0], p[1], p[2]), p[3], sv.set(b, b > 0.01 ? 1 : 0.001, b))); });
      bm.instanceMatrix.needsUpdate = true;
      glowM.opacity = 0.01 + 0.4 * Math.sin(PI * seg(k, 0.46, 0.8));
      show(lFe, k < 0.5 || k > 0.95); show(lS, k < 0.5 || k > 0.95); show(lFeS, k > 0.7 && k < 0.9);
    };
    return g;
  },

  // ---------- Unit 8 (second) · neutralisation: alkali dripped into acid ----------
  "sc-neutral": function () {
    const liq = own(PH[1], { smooth: true }), alk = own(0x8a7be0, { smooth: true });
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 1, 18), liq), column = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 10), alk);
    const g = group(base(2.4, 0x6b7a8f), liquid, column,
      cyl(1.2, 1.2, 2, 0xdff3ff, 0, 1.2, 0, 18, { opacity: 0.2, key: "glass" }), rot(torus(1.2, 0.04, WHITE, 0, 2.2, 0), PI / 2),
      cyl(0.16, 0.16, 2.4, 0xdff3ff, 0, 4.65, 0, 10, { opacity: 0.25, key: "glass2" }), cyl(0.05, 0.02, 0.4, WHITE, 0, 3.25, 0, 6), box(0.5, 0.1, 0.1, DARK, 0, 3.45, 0),
      cyl(0.07, 0.07, 5.9, STONE, -1.7, 3.05, -0.5, 6), bar([-1.7, 4.6, -0.5], [0, 4.6, 0], 0.05, DARK), box(1, 0.14, 0.8, STONE, -1.7, 0.2, -0.5));
    const drop = ball(0.08, 0x8a7be0, 0, 3, 0, { glow: true });
    g.add(drop);
    const vals = [1, 4, 7, 9], lab = vals.map(function (p) { const s = at(textSprite("pH " + p, 0.5), 1.9, 2.9, 0.5); g.add(s); return s; });
    const cols = PH.map(function (c) { return new THREE.Color(c); });
    const P = 14;
    g.userData.tick = function (t) {
      const k = (t % P) / P, reset = sseg(k, 0.96, 1);
      const pH = lerp(1 + 3 * sseg(k, 0.2, 0.3) + 3 * sseg(k, 0.5, 0.6) + 2 * sseg(k, 0.84, 0.9), 1, reset);
      const added = (0.85 * seg(k, 0.08, 0.6) + 0.15 * seg(k, 0.82, 0.88)) * (1 - reset);
      const lo = Math.min(13, Math.floor(pH));
      liq.color.lerpColors(cols[lo], cols[lo + 1], pH - lo);
      const lv = 0.95 + 0.45 * added; liquid.scale.y = lv; liquid.position.y = 0.25 + lv / 2;
      const cv = 2.2 - 1.1 * added; column.scale.y = cv; column.position.y = 3.5 + cv / 2;
      const dripping = (k > 0.08 && k < 0.6) || (k > 0.82 && k < 0.88), f = (t * 1.7) % 1;
      show(drop, dripping); drop.position.y = lerp(3.05, 0.3 + lv, f * f);
      liquid.rotation.y = t * 0.8;
      lab.forEach(function (s, i) { show(s, Math.abs(pH - vals[i]) < (i === 3 ? 1 : 1.5) && (i === 3 || pH < 8) && (i === 0 ? pH < 2.5 : i === 1 ? pH >= 2.5 && pH < 5.5 : i === 2 ? pH >= 5.5 : true)); });
    };
    return g;
  },

  // ---------- Unit 9 · a circuit: charges flow only when the loop is complete ----------
  "sc-circuit": function () {
    const Y = 0.42, CU = 0xd98a3a, W = 2, H = 1.3;
    const g = group(box(5, 0.2, 3.4, 0x2f6f5e, 0, 0.1, 0));
    [[[-W, H], [-0.5, H]], [[0.5, H], [W, H]], [[W, H], [W, -H]], [[W, -H], [-W, -H]], [[-W, -H], [-W, -0.6]], [[-W, 0.6], [-W, H]]].forEach(function (s) { g.add(bar([s[0][0], Y, s[0][1]], [s[1][0], Y, s[1][1]], 0.05, CU)); });
    // cell: + at the back, − at the front
    g.add(rot(cyl(0.3, 0.3, 0.8, DARK, -W, 0.52, 0.2, 12), PI / 2), rot(cyl(0.3, 0.3, 0.4, 0xe8772e, -W, 0.52, -0.4, 12), PI / 2), rot(cyl(0.1, 0.1, 0.12, STONE, -W, 0.52, -0.66, 8), PI / 2),
      at(textSprite("+", 0.4, { color: "#c23a34" }), -2.45, 1.15, -0.6), at(textSprite("−", 0.4, { color: "#2a5fc0" }), -2.45, 1.15, 0.6));
    // lamp
    const bulbM = new THREE.MeshLambertMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.6, depthWrite: false }), filM = own(0x8a7a5a, { glow: true }), haloM = own(0xfff2a0, { glow: true, opacity: 0.01 });
    bulbM.emissive = new THREE.Color(0xffe27a); bulbM.emissiveIntensity = 0;
    const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), haloM);
    halo.position.set(0, 1.3, -H);
    const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 2), bulbM), fil = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 6, 14), filM);
    bulb.position.set(0, 1.3, -H); fil.position.set(0, 1.2, -H);
    g.add(cyl(0.3, 0.38, 0.5, STONE, 0, 0.55, -H, 10), bar([-0.12, 0.8, -H], [-0.16, 1.2, -H], 0.02, DARK), bar([0.12, 0.8, -H], [0.16, 1.2, -H], 0.02, DARK), fil, bulb, halo);
    // switch
    const lever = group(box(1, 0.07, 0.14, STONE, 0.5, 0, 0), ball(0.11, RED, 1, 0.1, 0));
    lever.position.set(-0.5, Y + 0.12, H);
    g.add(cyl(0.1, 0.1, 0.2, STONE, -0.5, Y + 0.02, H, 8), cyl(0.1, 0.1, 0.2, STONE, 0.5, Y + 0.02, H, 8), lever);
    // ammeter
    const needle = group(box(0.04, 0.03, 0.36, RED, 0, 0, -0.16));
    needle.position.set(W, 0.76, 0.12);
    const amps = ["0 A", "0.4 A"].map(function (s) { const l = at(textSprite(s, 0.36), W + 0.3, 1.35, 0); g.add(l); return l; });
    g.add(cyl(0.45, 0.45, 0.3, WHITE, W, 0.58, 0, 14), needle);
    // charges sitting all round the loop
    const N = 28, L = 2 * (2 * W + 2 * H), dots = crowd(N, new THREE.IcosahedronGeometry(0.085, 1), mat(0x6fe0ff, { glow: true }));
    g.add(dots.mesh);
    const where = function (s, out) {                         // front (left → right), right, back, left (through the cell)
      if (s < 2 * W) { out[0] = -W + s; out[1] = H; } else if (s < 2 * W + 2 * H) { out[0] = W; out[1] = H - (s - 2 * W); }
      else if (s < 4 * W + 2 * H) { out[0] = W - (s - 2 * W - 2 * H); out[1] = -H; } else { out[0] = -W; out[1] = -H + (s - 4 * W - 2 * H); }
    };
    const P = 12, xy = [0, 0];
    g.userData.tick = function (t) {
      const k = (t % P) / P, c = sseg(k, 0.15, 0.22) * (1 - sseg(k, 0.75, 0.82));
      const on = seg(k, 0.215, 0.24) * (1 - seg(k, 0.75, 0.765)), moved = 14 * seg(k, 0.22, 0.75);
      lever.rotation.z = 0.6 * (1 - c);
      for (let i = 0; i < N; i++) {
        const s = ((i + 0.5 + moved) % N) / N * L;
        where(s, xy);
        const gap = xy[1] === H && Math.abs(xy[0]) < 0.42;
        dots.put(i, xy[0], Y + (gap ? 0.12 : 0), xy[1], gap && c < 0.98 ? 0.001 : 1);
      }
      dots.done();
      const fl = on * (0.92 + 0.08 * Math.sin(t * 30));
      bulbM.emissiveIntensity = fl; filM.color.setHex(on > 0.5 ? 0xfff6c0 : 0x8a7a5a);
      haloM.opacity = 0.01 + 0.3 * fl; halo.scale.setScalar(0.7 + 0.5 * fl + 0.05 * Math.sin(t * 4) * on);
      needle.rotation.y = 0.9 - 1.8 * on;
      show(amps[0], on < 0.5); show(amps[1], on >= 0.5);
    };
    return g;
  }
};

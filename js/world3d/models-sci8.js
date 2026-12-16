// 🧊 Concept models for Cambridge Lower Secondary Science Stage 8 (book "s8"): one looping 3D story per unit.
// Rules and format: WORLD_GUIDE.md ("Concept models"). Words live in js/world-models-sci8.js.
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, torus, group, rng, textSprite, bar } from "./kit.js";

const PI = Math.PI, DARK = 0x2b2b3a, WHITE = 0xf7f4ec, RED = 0xd9483b, BLUE = 0x3a7fd9, GOLD = 0xf2c14e, STEEL = 0x8a94a6;

const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };
const rot = function (o, x, y, z) { o.rotation.set(x || 0, y || 0, z || 0); return o; };
const scl = function (o, x, y, z) { o.scale.set(x, y === undefined ? x : y, z === undefined ? x : z); return o; };
const cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
const seg = function (k, a, b) { return cl((k - a) / (b - a)); };
const ease = function (x) { return x * x * (3 - 2 * x); };
const sseg = function (k, a, b) { return ease(seg(k, a, b)); };
const lerp = function (a, b, k) { return a + (b - a) * k; };

/** a material of its own (may fade or change colour in tick). o: { glow, opacity } */
function own(color, o) {
  const op = o || {};
  const m = op.glow ? new THREE.MeshBasicMaterial({ color: color }) : new THREE.MeshLambertMaterial({ color: color, flatShading: true });
  if (op.opacity) { m.transparent = true; m.opacity = op.opacity; m.depthWrite = false; }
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
const glass = function (r, h, y) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 18, 1, true), own(0xbfe9ff, { opacity: 0.18 })); m.position.y = y; return m; };

export const MODELS = {
  // ---------- Unit 1 · breathing in and out: the diaphragm moves, the lungs fill, gases swap ----------
  "s8-lungs": function () {
    const PINK = 0xf08a9a, g = group(base(2.6, 0x6b7a8f));
    const trachea = cyl(0.18, 0.18, 1.4, 0xf2d6c9, 0, 4.9, 0, 10);
    const bronchi = group(rot(cyl(0.12, 0.12, 0.9, 0xf2d6c9, -0.35, 4.05, 0, 8), 0, 0, -0.7), rot(cyl(0.12, 0.12, 0.9, 0xf2d6c9, 0.35, 4.05, 0, 8), 0, 0, 0.7));
    const lungL = scl(ball(1, PINK, 0, 0, 0, { smooth: true }), 0.75, 1.25, 0.7), lungR = scl(ball(1, PINK, 0, 0, 0, { smooth: true }), 0.75, 1.25, 0.7);
    const L = group(lungL), R = group(lungR);
    L.position.set(-0.85, 2.85, 0); R.position.set(0.85, 2.85, 0);
    const ribs = group();
    for (let i = 0; i < 5; i++) ribs.add(rot(torus(1.85, 0.05, WHITE, 0, 2.1 + i * 0.45, 0), PI / 2));
    const diaphragm = scl(ball(1.8, 0xc0504d, 0, 0, 0, { smooth: true }), 1, 0.22, 0.9);
    const N = 10, ox = crowd(N, new THREE.IcosahedronGeometry(0.12, 1), mat(RED, { glow: true })), co = crowd(N, new THREE.IcosahedronGeometry(0.12, 1), mat(BLUE, { glow: true }));
    g.add(trachea, bronchi, L, R, ribs, diaphragm, ox.mesh, co.mesh, at(textSprite("O₂", 0.45), -1.6, 5.4, 0.6), at(textSprite("CO₂", 0.45), 1.7, 5.4, 0.6));
    const P = 8;
    g.userData.tick = function (t) {
      const k = (t % P) / P, inh = sseg(k, 0, 0.4) * (1 - sseg(k, 0.5, 0.9));   // breathe in 0–40 %, out 50–90 %
      const s = 1 + 0.18 * inh;
      L.scale.setScalar(s); R.scale.setScalar(s);
      ribs.scale.set(1 + 0.08 * inh, 1, 1 + 0.08 * inh);
      diaphragm.position.y = 1.35 - 0.45 * inh;
      diaphragm.scale.set(1, 0.22 - 0.1 * inh, 0.9);
      for (let i = 0; i < N; i++) {
        const f = (i / N + k * 2) % 1;
        const side = i % 2 ? 1 : -1;
        const a = seg(k, 0, 0.45), b = seg(k, 0.5, 0.95);
        // oxygen goes down the trachea into the lungs while breathing in; carbon dioxide comes up while breathing out
        const yIn = lerp(6, 2.9, (a + f * 0.3) % 1), yOut = lerp(2.9, 6, (b + f * 0.3) % 1);
        ox.put(i, side * 0.12 * (1 - (yIn < 4 ? 0 : 1)) + (yIn < 4 ? side * 0.85 : 0), yIn, 0.75, k < 0.45 ? 1 : 0.001);
        co.put(i, side * 0.12 * (yOut < 4 ? 0 : 1) + (yOut < 4 ? side * 0.85 : 0), yOut, 0.75, k > 0.5 && k < 0.95 ? 1 : 0.001);
      }
      ox.done(); co.done();
    };
    return g;
  },

  // ---------- Unit 2 · a sugar cube dissolves: particles spread out, the mass stays the same ----------
  "s8-dissolve": function () {
    const g = group(base(2.6, 0x6b7a8f), box(3.4, 0.5, 2.4, STEEL, 0, 0.41, 0), box(1.6, 0.06, 0.5, 0x1f2a36, 0, 0.5, 1.21));
    g.add(at(textSprite("100 g", 0.4), 0, 0.5, 1.3));
    g.add(glass(1.3, 2.6, 2), cyl(1.3, 1.3, 0.08, 0xbfe9ff, 0, 0.72, 0, 18, { opacity: 0.3 }));
    const water = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2, 18), own(0x7fc8ff, { opacity: 0.3 }));
    water.position.y = 1.75; g.add(water);
    const W = 40, Sn = 27, r = rng(8), wp = [], sp = [];
    for (let i = 0; i < W; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 1.1; wp.push([Math.cos(a) * d, 0.9 + r() * 1.7, Math.sin(a) * d, r() * 6]); }
    for (let i = 0; i < Sn; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 1.05; sp.push({ c: [((i % 3) - 1) * 0.2, 1.05 + Math.floor(i / 9) * 0.2, ((Math.floor(i / 3) % 3) - 1) * 0.2], f: [Math.cos(a) * d, 0.95 + r() * 1.6, Math.sin(a) * d], d: r() * 0.4, ph: r() * 6 }); }
    const wc = crowd(W, new THREE.IcosahedronGeometry(0.09, 1), mat(0x4aa8ff)), sc = crowd(Sn, new THREE.BoxGeometry(0.17, 0.17, 0.17), mat(WHITE, { glow: true }));
    g.add(wc.mesh, sc.mesh);
    const P = 12;
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      for (let i = 0; i < W; i++) { const p = wp[i]; wc.put(i, p[0] + 0.05 * Math.sin(t * 3 + p[3]), p[1] + 0.05 * Math.cos(t * 2.6 + p[3]), p[2], 1); }
      for (let i = 0; i < Sn; i++) {
        const s = sp[i], m = sseg(k, 0.12 + s.d, 0.55 + s.d) * (1 - sseg(k, 0.92, 1));
        const j = 0.04 * m * Math.sin(t * 3 + s.ph);
        sc.put(i, lerp(s.c[0], s.f[0], m) + j, lerp(s.c[1], s.f[1], m), lerp(s.c[2], s.f[2], m) + j, 1 - 0.35 * m);
      }
      wc.done(); sc.done();
    };
    return g;
  },

  // ---------- Unit 3 · turning forces: a small weight far from the pivot balances a big one near it ----------
  "s8-lever": function () {
    const g = group(base(2.8, 0x6b7a8f), cone(0.5, 1.1, GOLD, 0, 0.71, 0, 3));
    const beam = group(box(5.6, 0.14, 0.6, 0xc48a4a, 0, 0, 0));
    for (let i = -5; i <= 5; i++) if (i) beam.add(box(0.03, 0.16, 0.62, DARK, i * 0.5, 0.01, 0));
    const big = group(box(0.7, 0.7, 0.55, RED, 0, 0.42, 0), at(textSprite("6 N", 0.38), 0, 1.05, 0.35));
    const small = group(box(0.4, 0.4, 0.4, BLUE, 0, 0.27, 0), at(textSprite("3 N", 0.38), 0, 0.75, 0.35));
    beam.add(big, small);
    beam.position.y = 1.33;
    g.add(beam, at(textSprite("F × d", 0.5), 0, 4.2, 0));
    const P = 12;
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      // the 6 N load sits 1.0 m left of the pivot; the 3 N weight slides out from 0.5 m to 2.0 m on the right
      const d = lerp(0.5, 2, sseg(k, 0.1, 0.6) * (1 - sseg(k, 0.85, 1)));   // balanced at 2.0 m: 3 N × 2 m = 6 N × 1 m
      big.position.x = -1; small.position.x = d;
      const net = 3 * d - 6 * 1;                              // clockwise minus anticlockwise moment (N m)
      const target = Math.max(-0.2, Math.min(0.2, -net * 0.12));
      beam.rotation.z = target;
    };
    return g;
  },

  // ---------- Unit 4 · bioaccumulation: a poison builds up at every step of a food chain ----------
  "s8-foodchain": function () {
    const g = group(base(2.8, 0x6b7a8f));
    const steps = [
      { y: 0.3, r: 2.3, c: 0x58b85c, n: 1, icon: "🌵" }, { y: 1.6, r: 1.8, c: 0xc9a46a, n: 3, icon: "🐭" },
      { y: 2.9, r: 1.3, c: 0x8a7a4a, n: 6, icon: "🐍" }, { y: 4.2, r: 0.8, c: 0x6b4a2a, n: 12, icon: "🦅" }
    ];
    const levels = steps.map(function (s, i) {
      const lv = group(cyl(s.r, s.r + 0.15, 0.5, s.c, 0, 0, 0, 16), at(textSprite(s.icon, 0.6), s.r + 0.35, 0.3, 0));
      lv.position.y = s.y + 0.25; g.add(lv); return lv;
    });
    const D = 22, dots = crowd(D, new THREE.IcosahedronGeometry(0.11, 1), mat(0xb04ad9, { glow: true })), r = rng(4), home = [];
    let n = 0;
    steps.forEach(function (s, li) { for (let i = 0; i < s.n; i++) { const a = r() * PI * 2, d = 0.25 + r() * (s.r - 0.45); home.push({ li: li, x: Math.cos(a) * d, z: Math.sin(a) * d, y: s.y + 0.58 }); n++; } });
    g.add(dots.mesh);
    const P = 12;
    g.userData.tick = function (t) {
      const k = (t % P) / P, lit = Math.floor(seg(k, 0.05, 0.85) * 4 + 0.001);
      levels.forEach(function (lv, i) { lv.scale.y = i < lit || (i === lit && k < 0.85) ? 1 + (i === lit ? 0.15 * Math.sin(t * 6) * 0.5 : 0) : 1; });
      for (let i = 0; i < D; i++) {
        const h = home[i];
        const on = h && h.li <= Math.min(3, lit) && k < 0.95;
        if (h) dots.put(i, h.x, h.y + 0.05 * Math.sin(t * 4 + i), h.z, on ? 1 : 0.001); else dots.put(i, 0, 0, 0, 0.001);
      }
      dots.done();
    };
    return g;
  },

  // ---------- Unit 5 · inside an atom: protons and neutrons in the nucleus, electrons in shells ----------
  "s8-atom": function () {
    const g = group(base(2.4, 0x6b7a8f), cyl(0.12, 0.2, 1.6, DARK, 0, 0.9, 0, 8));
    const atom = group();
    atom.position.y = 3.4;
    const nuc = group(), r = rng(12);
    for (let i = 0; i < 12; i++) {
      const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.22 * Math.cbrt(r()) + 0.05);
      nuc.add(ball(0.17, i % 2 ? RED : 0xa8b0bd, v.x, v.y, v.z, { smooth: true }));
    }
    atom.add(nuc);
    const shells = [1.2, 2.2], counts = [2, 4], es = [];                 // carbon: 6 protons, 6 neutrons, 2 + 4 electrons
    shells.forEach(function (R, si) {
      const ring = rot(torus(R, 0.02, 0x9fe8ff, 0, 0, 0, { glow: true }), PI / 2 - 0.3 * si, 0.4 * si, 0);
      atom.add(ring);
      for (let j = 0; j < counts[si]; j++) { const e = ball(0.14, BLUE, 0, 0, 0, { glow: true, smooth: true }); atom.add(e); es.push({ e: e, R: R, si: si, a0: j / counts[si] * PI * 2, ring: ring }); }
    });
    g.add(atom, at(textSprite("6p⁺ 6n 6e⁻", 0.42), 0, 6.1, 0));
    const P = 12, tmp = new THREE.Vector3();
    g.userData.tick = function (t) {
      const k = (t % P) / P, zoom = sseg(k, 0, 0.3) * (1 - sseg(k, 0.85, 1));
      nuc.scale.setScalar(1 + 0.8 * zoom * (k < 0.55 ? 1 : 0.4));
      es.forEach(function (o) {
        const a = o.a0 + t * (o.si ? 0.9 : 1.6);
        tmp.set(Math.cos(a) * o.R, Math.sin(a) * o.R, 0).applyEuler(o.ring.rotation);
        o.e.position.copy(tmp);
        o.e.scale.setScalar(k > 0.5 ? 1 + 0.25 * Math.sin(t * 6) : 1);
      });
      atom.rotation.y = t * 0.3;
    };
    return g;
  },

  // ---------- Unit 6 · white light enters a prism and splits into a spectrum ----------
  "s8-prism": function () {
    const g = group(base(2.8, 0x6b7a8f));
    const shape = new THREE.Shape(); shape.moveTo(-0.9, 0); shape.lineTo(0.9, 0); shape.lineTo(0, 1.55); shape.lineTo(-0.9, 0);
    const prism = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false }), own(0xd8f4ff, { opacity: 0.45 }));
    prism.position.set(0, 2.2, -0.5);
    g.add(prism, cyl(0.3, 0.4, 2.05, DARK, 0, 1.15, 0, 8));
    const white = new THREE.Mesh(new THREE.BoxGeometry(1, 0.07, 0.07), own(0xffffff, { glow: true }));
    g.add(white);
    const COLS = [0xff3030, 0xff8a1f, 0xffe02a, 0x3fc94a, 0x2a8bff, 0x4a3fd0, 0x9a40d9], rays = [];
    COLS.forEach(function (c, i) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 0.06), own(c, { glow: true })); g.add(m); rays.push(m); });
    const screen = box(0.1, 2.2, 1.2, WHITE, 2.95, 3, 0);
    g.add(screen);
    const P = 10, A = new THREE.Vector3(-2.9, 2.35, 0), B = new THREE.Vector3(-0.42, 2.85, 0), C = new THREE.Vector3(0.45, 2.85, 0);
    const place = function (m, p, q, f) {
      const len = p.distanceTo(q) * f;
      m.visible = f > 0.01; m.scale.x = Math.max(0.01, len);
      const dir = new THREE.Vector3().subVectors(q, p).normalize();
      m.position.copy(p).addScaledVector(dir, len / 2);
      m.rotation.set(0, 0, Math.atan2(dir.y, dir.x));
    };
    const ends = COLS.map(function (c, i) { return new THREE.Vector3(2.9, 3.9 - i * 0.28, 0); });
    g.userData.tick = function (t) {
      const k = (t % P) / P, f1 = sseg(k, 0, 0.25) * (1 - sseg(k, 0.9, 1)), f2 = sseg(k, 0.25, 0.4) * (1 - sseg(k, 0.9, 1)), f3 = sseg(k, 0.4, 0.65) * (1 - sseg(k, 0.9, 1));
      place(white, A, B, f1);
      rays.forEach(function (m, i) {
        const mid = new THREE.Vector3(lerp(B.x, C.x, 1), lerp(B.y, C.y, 1) - i * 0.03, 0);
        if (f3 > 0) place(m, mid, ends[i], f3); else place(m, B, mid, f2);
      });
    };
    return g;
  },

  // ---------- Unit 7 · moving the arm: muscles pull in pairs ----------
  "s8-arm": function () {
    const BONE = 0xf1e6cf, MUS = 0xd2555a;
    const g = group(base(2.6, 0x6b7a8f), box(0.5, 0.6, 0.5, DARK, -1.6, 0.46, 0));
    const upper = group(rot(cyl(0.14, 0.14, 2.6, BONE, 0, 0, 0, 8), 0, 0, 0), ball(0.24, BONE, 0, 1.3, 0), ball(0.22, BONE, 0, -1.3, 0));
    upper.position.set(-1.6, 2.1 + 0.66, 0);
    const elbow = new THREE.Vector3(-1.6, 1.46, 0);
    const fore = group(rot(cyl(0.12, 0.12, 2.4, BONE, 1.2, 0, 0.08, 8), 0, 0, PI / 2), rot(cyl(0.1, 0.1, 2.4, BONE, 1.2, 0, -0.1, 8), 0, 0, PI / 2), ball(0.28, 0xf2c6a0, 2.45, 0, 0));
    fore.position.copy(elbow);
    const biceps = scl(ball(1, MUS, 0, 0, 0, { smooth: true }), 0.28, 1.1, 0.3), triceps = scl(ball(1, 0xa84448, 0, 0, 0, { smooth: true }), 0.24, 1.1, 0.26);
    g.add(upper, fore, biceps, triceps, at(textSprite("⟲", 0.6), -0.9, 4.8, 0));
    const P = 8;
    g.userData.tick = function (t) {
      const k = (t % P) / P, up = sseg(k, 0.05, 0.4) * (1 - sseg(k, 0.55, 0.9));
      fore.rotation.z = lerp(0.1, 1.9, up);
      // biceps (front) gets shorter and fatter as it contracts; triceps (back) is stretched
      biceps.scale.set(0.28 + 0.16 * up, 1.1 - 0.35 * up, 0.3 + 0.1 * up);
      biceps.position.set(-1.6 + 0.3, 2.85 - 0.25 * up, 0.12);
      triceps.scale.set(0.24 - 0.06 * up, 1.1 + 0.08 * up, 0.26);
      triceps.position.set(-1.6 - 0.28, 2.8, -0.05);
    };
    return g;
  },

  // ---------- Unit 8 · a metal reacts with dilute acid: hydrogen bubbles, the mixture warms up ----------
  "s8-metal-acid": function () {
    const g = group(base(2.6, 0x6b7a8f), box(2.6, 0.3, 1.2, 0x8a6a4a, 0, 0.31, 0));
    g.add(glass(0.6, 3.2, 2.06), cyl(0.6, 0.6, 0.06, 0xbfe9ff, 0, 0.49, 0, 16, { opacity: 0.3 }));
    const acid = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.8, 16), own(0xe8f6a0, { opacity: 0.35 }));
    acid.position.y = 1.4; g.add(acid);
    const metal = rot(box(0.08, 1, 0.35, 0xc8ccd4, 0, 1.0, 0), 0, 0, 0.3);
    g.add(metal, at(textSprite("Mg", 0.38), -1.2, 1.4, 0.4), at(textSprite("H₂", 0.45), 0.9, 4.2, 0.3));
    // thermometer beside the tube
    const merc = cyl(0.05, 0.05, 1, 0xff4a3a, 1.5, 1.6, 0.3, 6, { glow: true });
    g.add(cyl(0.1, 0.1, 2.6, 0xffffff, 1.5, 2.2, 0.3, 8, { opacity: 0.4 }), ball(0.16, 0xff4a3a, 1.5, 0.95, 0.3, { glow: true }), merc);
    const N = 24, r = rng(3), bs = [];
    for (let i = 0; i < N; i++) bs.push({ x: (r() - 0.5) * 0.5, z: (r() - 0.5) * 0.4, o: r(), s: 0.6 + r() * 0.6 });
    const bub = crowd(N, new THREE.IcosahedronGeometry(0.07, 1), own(0xffffff, { opacity: 0.8 }));
    g.add(bub.mesh);
    const pop = ball(0.35, 0xffd24a, 0, 3.9, 0, { glow: true });
    const splint = group(box(0.06, 1.2, 0.06, 0xc48a4a, 0, 0.6, 0), ball(0.08, 0xff7a2a, 0, 0, 0, { glow: true }));
    g.add(pop, splint);
    const P = 12;
    g.userData.tick = function (t) {
      const k = (t % P) / P, go = sseg(k, 0.05, 0.2) * (1 - sseg(k, 0.85, 0.95));
      for (let i = 0; i < N; i++) {
        const b = bs[i], u = (t * b.s * 0.5 + b.o) % 1;
        bub.put(i, b.x + 0.03 * Math.sin(t * 5 + i), lerp(0.7, 3.4, u), b.z, go > 0.05 && u < 0.92 ? 1 : 0.001);
      }
      bub.done();
      metal.scale.y = 1 - 0.45 * sseg(k, 0.1, 0.85) * (1 - sseg(k, 0.9, 1));
      const warm = sseg(k, 0.1, 0.8) * (1 - sseg(k, 0.9, 1));
      merc.scale.y = 0.5 + 0.9 * warm; merc.position.y = 1.1 + merc.scale.y / 2;
      const s = sseg(k, 0.55, 0.68) * (1 - sseg(k, 0.8, 0.88));
      splint.position.set(lerp(2.6, 0.1, s), 3.75, 0); splint.rotation.z = lerp(-0.6, 0, s);
      const p = seg(k, 0.68, 0.76);
      pop.visible = p > 0 && p < 1; pop.scale.setScalar(0.3 + 1.2 * p);
    };
    return g;
  },

  // ---------- Unit 9 · an electromagnet: switch on the current and the coil picks up paper clips ----------
  "s8-electromagnet": function () {
    const g = group(base(2.8, 0x6b7a8f));
    const cell = group(cyl(0.3, 0.3, 1, 0x2a2a2a, 0, 0, 0, 12), cyl(0.31, 0.31, 0.3, GOLD, 0, 0.45, 0, 12), cyl(0.08, 0.08, 0.12, STEEL, 0, 0.65, 0, 8));
    rot(cell, 0, 0, PI / 2); cell.position.set(-1.9, 0.5, 0.9);
    const core = rot(cyl(0.22, 0.22, 3.2, 0x7a808c, 0, 3.4, 0, 10), 0, 0, PI / 2);
    const coil = group();
    for (let i = 0; i < 12; i++) coil.add(rot(torus(0.33, 0.04, 0xd98a3a, -1.1 + i * 0.2, 3.4, 0), 0, PI / 2, 0));
    const stand = group(box(0.15, 3.3, 0.15, DARK, -1.9, 1.75, 0), box(0.6, 0.15, 0.15, DARK, -1.75, 3.4, 0));
    const wire1 = bar([-1.9, 0.5, 0.9], [-1.2, 3.1, 0.2], 0.03, 0xd98a3a), wire2 = bar([-1.4, 0.5, 0.9], [1.1, 3.1, 0.2], 0.03, 0xd98a3a);
    const field = group();
    for (let i = 0; i < 3; i++) { const f = scl(torus(1, 0.015, 0x9fe8ff, 0, 3.4, 0, { glow: true }), 2 + i * 0.35, 0.6 + i * 0.35, 1); field.add(f); }
    const clips = [], C = 5;
    for (let i = 0; i < C; i++) { const c = scl(torus(0.12, 0.03, 0xc8ccd4, 0, 0, 0), 1, 1.8, 1); clips.push(c); g.add(c); }
    const lamp = ball(0.14, 0xffe27a, -1.9, 1.15, 0.9, { glow: true });
    g.add(cell, core, coil, stand, wire1, wire2, field, lamp, at(textSprite("N", 0.45), 1.95, 3.4, 0), at(textSprite("S", 0.45), -1.2, 4.05, 0), at(textSprite("I", 0.45), -2.5, 1.4, 0.9));
    const P = 10;
    g.userData.tick = function (t) {
      const k = (t % P) / P, on = k > 0.15 && k < 0.75;
      lamp.visible = on; field.visible = on;
      field.children.forEach(function (f, i) { f.rotation.x = t * 0.6 + i; });
      for (let i = 0; i < C; i++) {
        const lift = on ? sseg(k, 0.17 + i * 0.03, 0.27 + i * 0.03) : 1 - sseg(k, 0.75, 0.8 + i * 0.02);
        const x = -0.8 + i * 0.4;
        clips[i].position.set(x, lerp(0.3, 3.4 - 0.42, cl(lift)), 0.1 * (i % 2));
      }
      coil.children.forEach(function (c, i) { c.scale.setScalar(on ? 1 + 0.05 * Math.sin(t * 8 + i) : 1); });
    };
    return g;
  }
};

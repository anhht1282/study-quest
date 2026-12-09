// 🧊 Concept models · Maths Stage 7 and Stage 8, units 1–8 (ids "ma-…"). Rules and file format: WORLD_GUIDE.md
// Each builder returns one THREE.Group standing on y = 0 that tells a short looping story in userData.tick.
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, gem, torus, group, rng, textSprite, bar, arrow } from "./kit.js";

const NAVY = 0x3b4466, WOOD = 0x8a5a2b, CREAM = 0xf3efe2, GOLD = 0xf2c14e, RED = 0xe2574f, BLUE = 0x4f9be8,
  SKY = 0x5aa9e6, GREEN = 0x5fcf7a, ORANGE = 0xf2884e, PURPLE = 0x7a5cc7, PINK = 0xff6fa8, TEAL = 0x3fc6c0, STONE = 0xb9b2a6;
const PI = Math.PI;

// ---- small helpers for looping stories (k = position in the loop, 0…1) ----
const seg = function (k, a, b) { return k <= a ? 0 : k >= b ? 1 : (k - a) / (b - a); };
const sm = function (x) { return x * x * (3 - 2 * x); };
const es = function (k, a, b) { return sm(seg(k, a, b)); };
const back = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };
const win = function (k, a, b) { return back(seg(k, a, a + 0.03)) * (1 - seg(k, b - 0.02, b)); };   // pops in at a, out at b
const lerp = function (a, b, f) { return a + (b - a) * f; };
function pop(o, v, base) { o.visible = v > 0.02; o.scale.setScalar(Math.max(v, 0.001) * (base || 1)); }
function lbl(text, size, x, y, z, o) {
  const s = textSprite(text, size, o);
  s.position.set(x, y, z);
  s.userData.sx = s.scale.x; s.userData.sy = s.scale.y;
  return s;
}
function popL(s, v) { s.visible = v > 0.02; const q = Math.max(v, 0.001); s.scale.set(s.userData.sx * q, s.userData.sy * q, 1); }
const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };
/** a slice of a disc lying in the x–y plane (faces the viewer); angle 0 points down, grows anticlockwise */
function wedge(r, depth, th0, len, color, o, n) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, depth, n || 1, 1, false, th0, len), mat(color, o));
  m.rotation.x = PI / 2;
  return m;
}
/** a bar that can grow from a to b: returns the mesh, call m.userData.grow(0…1) */
function growBar(a, b, thick, color, o) {
  const m = bar(a, b, thick, color, o);
  const mid = m.position.clone(), va = new THREE.Vector3(a[0], a[1], a[2]);
  m.userData.grow = function (s) {
    const q = Math.max(s, 0.001);
    m.visible = s > 0.02;
    m.scale.y = q;
    m.position.copy(va).lerp(mid, q);
  };
  return m;
}

export const MODELS = {

  // ── Stage 7 · Unit 1 · adding and subtracting integers on a number line ──
  "ma-integer-line": function () {
    const P = 14, g = group(box(5.9, 0.4, 1.3, NAVY, 0, 0.2, 0));
    for (let n = -5; n <= 5; n++) {
      g.add(box(0.44, n === 0 ? 0.36 : 0.3, 0.9, n < 0 ? SKY : n > 0 ? ORANGE : CREAM, n * 0.5, 0.55, 0));
      g.add(box(0.04, 0.16, 0.04, CREAM, n * 0.5, 0.2, 0.66));
    }
    g.add(lbl("−5", 0.32, -2.5, 0.24, 0.78), lbl("0", 0.32, 0, 0.24, 0.78), lbl("5", 0.32, 2.5, 0.24, 0.78));
    // cold side / warm side decoration behind the line
    g.add(cone(0.4, 1.3, 0xbfe6ff, -2.1, 0.65, -1.15, 5), cone(0.28, 0.8, 0xe6f6ff, -1.3, 0.4, -1.3, 5));
    const sun1 = gem(0.3, 0xffb347, 1.5, 1.3, -1.2, { glow: true }), sun2 = gem(0.2, 0xffd27a, 2.2, 0.9, -1.1, { glow: true });
    g.add(sun1, sun2);
    const hop = group(cone(0.17, 0.42, PURPLE, 0, 0.21, 0, 6), ball(0.14, GOLD, 0, 0.52, 0, { glow: true }), cone(0.07, 0.2, GOLD, 0.2, 0.5, 0, 5, { glow: true }));
    hop.children[2].rotation.z = -PI / 2;
    g.add(hop);
    const redMarks = [], greenMarks = [];
    for (let j = 0; j < 5; j++) { const m = cyl(0.13, 0.13, 0.04, RED, (1 - j) * 0.5, 0.72, -0.28, 8, { glow: true }); redMarks.push(m); g.add(m); }
    for (let j = 0; j < 4; j++) { const m = cyl(0.13, 0.13, 0.04, GREEN, (-2 + j) * 0.5, 0.72, 0.28, 8, { glow: true }); greenMarks.push(m); g.add(m); }
    const arrL = arrow([1.3, 2.6, 0], [-1.3, 2.6, 0], 0.07, RED, { glow: true }), arrR = arrow([-1.05, 2.6, 0], [1.05, 2.6, 0], 0.07, GREEN, { glow: true });
    const a1 = lbl("2 + (−5)", 0.5, -0.55, 3.5, 0), a2 = lbl("= −3", 0.5, 0.98, 3.5, 0, { color: "#c0392b" });
    const b1 = lbl("−3 − (−4)", 0.5, -0.6, 3.5, 0), b2 = lbl("= 1", 0.5, 0.95, 3.5, 0, { color: "#1e8449" });
    g.add(arrL, arrR, a1, a2, b1, b2);
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      let v, h = 0;
      const p1 = seg(k, 0.08, 0.42) * 5, p2 = seg(k, 0.56, 0.86) * 4;
      if (k < 0.5) { const n = Math.min(4, Math.floor(p1)), f = p1 - n; v = 2 - (n + sm(Math.min(1, f))); h = Math.sin(PI * Math.min(1, f)) * 0.5; }
      else if (k < 0.95) { const n = Math.min(3, Math.floor(p2)), f = p2 - n; v = -3 + n + sm(Math.min(1, f)); h = Math.sin(PI * Math.min(1, f)) * 0.5; }
      else { const f = seg(k, 0.95, 1); v = 1 + sm(f); h = Math.sin(PI * f) * 0.6; }
      hop.position.set(v * 0.5, 0.7 + h, 0);
      hop.rotation.y = PI * (es(k, 0.04, 0.08) - es(k, 0.5, 0.56));
      hop.scale.y = 1 - 0.12 * Math.abs(Math.sin(PI * (k < 0.5 ? p1 : p2)));
      redMarks.forEach(function (m, j) { m.visible = k < 0.95 && p1 >= j + 0.95; });
      greenMarks.forEach(function (m, j) { m.visible = k < 0.95 && p2 >= j + 0.95; });
      pop(arrL, win(k, 0.06, 0.5)); pop(arrR, win(k, 0.54, 0.94));
      popL(a1, win(k, 0.02, 0.5)); popL(a2, win(k, 0.42, 0.5));
      popL(b1, win(k, 0.5, 0.94)); popL(b2, win(k, 0.86, 0.94));
      sun1.position.y = 1.3 + Math.sin(t * 1.6) * 0.12; sun1.rotation.y = t * 0.8;
      sun2.position.y = 0.9 + Math.sin(t * 2.1 + 1) * 0.1; sun2.rotation.y = -t;
    };
    return g;
  },

  // ── Stage 8 · Unit 1 · a factor tree: 60 = 2² × 3 × 5 ──
  "ma-prime-tree": function () {
    const P = 14, g = group(cyl(2.7, 2.85, 0.2, 0x4d9a68, 0, 0.1, 0, 18));
    const N = {
      n60: [-0.6, 5.2, 0], p2a: [-1.9, 4.0, 0.5], n30: [0.4, 4.0, -0.3], p2b: [-0.6, 2.8, 0.5],
      n15: [1.3, 2.8, -0.3], p3: [0.5, 1.6, 0.5], p5: [2.0, 1.6, -0.3]
    };
    const comp = function (txt, p, c) { const n = group(box(0.72, 0.72, 0.72, c), lbl(txt, 0.42, 0, 0, 0.5)); n.position.set(p[0], p[1], p[2]); g.add(n); return n; };
    const prime = function (txt, p, c) { const core = gem(0.42, c, 0, 0, 0, { glow: true }); const n = group(core, lbl(txt, 0.42, 0, 0, 0.5)); n.position.set(p[0], p[1], p[2]); n.userData.core = core; g.add(n); return n; };
    const n60 = comp("60", N.n60, PURPLE), n30 = comp("30", N.n30, 0x8f74d6), n15 = comp("15", N.n15, 0xa68ee0);
    const primes = [prime("2", N.p2a, GOLD), prime("2", N.p2b, GOLD), prime("3", N.p3, 0x7ee08f), prime("5", N.p5, PINK)];
    const from = [N.p2a, N.p2b, N.p3, N.p5], row = [[-1.8, 0.65, 1.3], [-0.6, 0.65, 1.3], [0.6, 0.65, 1.3], [1.8, 0.65, 1.3]];
    const br = [[N.n60, N.p2a], [N.n60, N.n30], [N.n30, N.p2b], [N.n30, N.n15], [N.n15, N.p3], [N.n15, N.p5]].map(function (e) {
      const b = growBar(e[0], e[1], 0.05, 0xfff2c4, { glow: true }); g.add(b); return b;
    });
    const fin = lbl("60 = 2² × 3 × 5", 0.52, 0, 1.75, 1.6);
    g.add(fin);
    const born = [0.12, 0.26, 0.4, 0.4];          // when each prime appears
    const primeBranch = [0, 2, 4, 5];
    g.userData.tick = function (t) {
      const k = (t % P) / P, out = 1 - seg(k, 0.95, 1);
      n60.rotation.y = Math.sin(t * 0.8) * 0.12;
      pop(n60, 1 + 0.08 * Math.sin(PI * seg(k, 0.0, 0.06)));
      pop(n30, back(seg(k, 0.12, 0.18)) * out);
      pop(n15, back(seg(k, 0.26, 0.32)) * out);
      const grow = [seg(k, 0.06, 0.12), seg(k, 0.06, 0.12), seg(k, 0.2, 0.26), seg(k, 0.2, 0.26), seg(k, 0.34, 0.4), seg(k, 0.34, 0.4)];
      const fall = primes.map(function (p, i) { return es(k, 0.56 + i * 0.035, 0.66 + i * 0.035); });
      br.forEach(function (b, i) {
        const pi = primeBranch.indexOf(i);
        b.userData.grow(sm(grow[i]) * out * (pi >= 0 ? 1 - seg(k, 0.54, 0.58) : 1));
      });
      const pulse = Math.sin(PI * seg(k, 0.47, 0.55));
      primes.forEach(function (p, i) {
        const f = fall[i], a = from[i], b = row[i];
        p.position.set(lerp(a[0], b[0], f), lerp(a[1], b[1], f) + Math.sin(PI * f) * 0.5, lerp(a[2], b[2], f));
        pop(p, back(seg(k, born[i], born[i] + 0.06)) * out * (1 + 0.3 * pulse));
        p.userData.core.rotation.y = t * 1.5 + i;
      });
      popL(fin, win(k, 0.74, 0.95));
    };
    return g;
  },

  // ── Stage 7 · Unit 2 · solving 2x + 1 = 7 on a balance ──
  "ma-balance": function () {
    const P = 15, L = 2.0, PY = 2.6, g = group(cyl(1.1, 1.25, 0.18, NAVY, 0, 0.09, 0, 12), cone(0.72, 2.5, 0x6b7bb5, 0, 1.4, 0, 4), ball(0.16, GOLD, 0, PY, 0.22, { glow: true }));
    const beam = group(box(4.5, 0.14, 0.3, WOOD), box(0.2, 0.3, 0.34, GOLD, -L, 0, 0), box(0.2, 0.3, 0.34, GOLD, L, 0, 0));
    beam.position.set(0, PY, 0);
    g.add(beam);
    const mkPan = function () {
      const p = group(cyl(0.8, 0.62, 0.12, GOLD, 0, -1.1, 0, 12));
      [[-0.62, 0], [0.62, 0], [0, 0.62], [0, -0.62]].forEach(function (e) { p.add(bar([0, 0, 0], [e[0], -1.05, e[1]], 0.02, 0xd8d2c4)); });
      g.add(p);
      return p;
    };
    const panL = mkPan(), panR = mkPan();
    const mkBox = function (x, z) {
      const b = group(box(0.46, 0.46, 0.46, PURPLE), box(0.5, 0.1, 0.5, PINK, 0, 0.05, 0), box(0.1, 0.5, 0.5, PINK), lbl("x", 0.3, 0, 0, 0.3));
      b.userData.home = new THREE.Vector3(x, -0.81, z);
      panL.add(b);
      return b;
    };
    const boxA = mkBox(-0.33, 0), boxB = mkBox(0.3, -0.05);
    const mkBall = function (pan, x, y, z, r) { const b = ball(r || 0.17, GOLD, x, y, z, { glow: true }); b.userData.home = new THREE.Vector3(x, y, z); pan.add(b); return b; };
    const unit = mkBall(panL, 0, -0.87, 0.48);
    const inner = [[-0.47, 0.06], [-0.19, 0.06], [-0.33, -0.16]].map(function (e) { return mkBall(panL, e[0], -0.91, e[1], 0.13); });
    const rb = [[-0.45, 0.25], [-0.15, 0.25], [0.15, 0.25], [0.45, 0.25], [-0.3, -0.25], [0, -0.25], [0.3, -0.25]].map(function (e) { return mkBall(panR, e[0], -0.87, e[1]); });
    const e1 = lbl("2x + 1 = 7", 0.55, 0, 4.5, 0), e2 = lbl("2x = 6", 0.55, 0, 4.5, 0), e3 = lbl("x = 3", 0.62, 0, 4.5, 0, { color: "#1e8449" });
    const o1 = lbl("− 1", 0.42, 0, 3.65, 0, { color: "#c0392b" }), o2 = lbl("÷ 2", 0.42, 0, 3.65, 0, { color: "#c0392b" });
    g.add(e1, e2, e3, o1, o2);
    const away = function (o, r, dir) {
      const h = o.userData.home;
      o.position.set(h.x + dir * 0.5 * r, h.y + 1.9 * Math.sin(PI * r / 2), h.z);
      pop(o, 1 - r);
    };
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.94, 1);
      const r1L = es(k, 0.14, 0.2) * live, r1R = es(k, 0.23, 0.29) * live, hL = es(k, 0.46, 0.52) * live, hR = es(k, 0.55, 0.61) * live;
      const diff = (7 - r1R - 3 * hR) - (7 - r1L - 3 * hL);
      const a = -0.22 * Math.tanh(diff * 0.6) + Math.sin(t * 2.6) * 0.008;
      beam.rotation.z = a;
      panL.position.set(-L * Math.cos(a), PY - L * Math.sin(a), 0);
      panR.position.set(L * Math.cos(a), PY + L * Math.sin(a), 0);
      away(unit, r1L, -1);
      away(rb[3], r1R, 1);
      away(boxB, hL, -1);
      rb.slice(4).forEach(function (b) { away(b, hR, 1); });
      const rev = es(k, 0.68, 0.76) * live;
      boxA.position.set(boxA.userData.home.x, boxA.userData.home.y + rev * 0.95, boxA.userData.home.z);
      boxA.rotation.y = rev * 0.6;
      inner.forEach(function (b) { pop(b, rev); });
      popL(e1, win(k, 0, 0.3)); popL(e2, win(k, 0.3, 0.62)); popL(e3, win(k, 0.62, 0.94));
      popL(o1, win(k, 0.1, 0.3)); popL(o2, win(k, 0.42, 0.62));
    };
    return g;
  },

  // ── Stage 8 · Unit 2 · expanding 3(x + 2) = 3x + 6 as areas (and factorising on the way back) ──
  "ma-bracket-area": function () {
    const P = 12, g = group(box(4.6, 0.16, 2.2, WOOD, 0, 0.9, 0.1));
    [[-2, -0.8], [2, -0.8], [-2, 1], [2, 1]].forEach(function (e) { g.add(cyl(0.09, 0.09, 0.82, 0x6e4622, e[0], 0.41, e[1], 6)); });
    const rows = [1.29, 1.91, 2.53], gB = group(), gO = group(), cubes = [];
    rows.forEach(function (y, r) {
      gB.add(box(1.64, 0.56, 0.5, r % 2 ? 0x6fb0f0 : BLUE, -0.62, y, 0));
      [0.54, 1.16].forEach(function (x, c) { const q = box(0.56, 0.56, 0.5, (r + c) % 2 ? 0xf7a46a : ORANGE, x, y, 0); cubes.push(q); gO.add(q); });
    });
    const l3 = lbl("3", 0.42, -1.85, 1.91, 0.3), lx = lbl("x", 0.42, -0.62, 3.2, 0.3), l2 = lbl("2", 0.42, 0.85, 3.2, 0.3);
    const l3x = lbl("3x", 0.55, -0.62, 1.91, 0.42, { color: "#1b4f8a" }), l6 = lbl("6", 0.55, 0.85, 1.91, 0.42, { color: "#a04a12" });
    gB.add(l3, lx, l3x); gO.add(l2, l6);
    const t1 = lbl("3(x + 2)", 0.58, 0, 4.7, 0), t2 = lbl("= 3x + 6", 0.58, 0, 4.0, 0, { color: "#1e8449" });
    const edge = box(0.05, 1.9, 0.56, GOLD, 0.23, 1.91, 0, { glow: true });       // the cut between the two parts
    g.add(gB, gO, t1, t2, edge);
    g.userData.tick = function (t) {
      const k = (t % P) / P, s = es(k, 0.16, 0.33) * (1 - es(k, 0.8, 0.95));
      gB.position.set(-0.5 * s, 0, -0.35 * s);
      gO.position.set(0.5 * s, 0, 0.5 * s);
      pop(edge, win(k, 0.06, 0.2));
      const count = seg(k, 0.36, 0.52) * 6;
      cubes.forEach(function (q, i) { q.position.z = 0.22 * Math.sin(PI * Math.min(1, Math.max(0, count - i))); });
      popL(l3x, win(k, 0.34, 0.8)); popL(l6, win(k, 0.5, 0.8)); popL(t2, win(k, 0.54, 0.84));
      popL(t1, 1 + 0.1 * Math.sin(PI * seg(k, 0.86, 0.96)));
    };
    return g;
  },

  // ── Units 3 · × 10 and ÷ 100: the digits slide across the place-value columns ──
  "ma-place-value": function () {
    const P = 14, X = [-2.2, -1.1, 0, 1.1, 2.2], H = [2.0, 1.55, 1.1, 0.7, 0.4], C = [PURPLE, SKY, 0x49b98a, GOLD, ORANGE];
    const g = group(box(5.7, 0.12, 1.7, NAVY, 0, 0.06, 0));
    X.forEach(function (x, i) { g.add(box(0.98, H[i], 1.2, C[i], x, H[i] / 2 + 0.1, 0)); });
    g.add(cyl(0.04, 0.04, 1.0, CREAM, 0.55, 0.6, 0.78, 6));
    const point = ball(0.17, PINK, 0.55, 1.2, 0.78, { glow: true });
    g.add(point, lbl("10", 0.3, -1.1, 0.4, 0.66), lbl("1", 0.3, 0, 0.4, 0.66), lbl("0.1", 0.3, 1.1, 0.4, 0.66));
    const digits = ["3", "4", "7"].map(function (d, i) {
      const q = group(box(0.62, 0.62, 0.62, CREAM), box(0.66, 0.08, 0.66, [RED, BLUE, GREEN][i], 0, -0.27, 0), lbl(d, 0.5, 0, 0.02, 0.36, { bg: null }));
      q.userData.base = 2 + i;
      g.add(q);
      return q;
    });
    const up = lbl("× 10", 0.55, 0, 4.35, 0, { color: "#1e8449" }), down = lbl("÷ 100", 0.55, 0, 4.35, 0, { color: "#c0392b" });
    const arrUp = arrow([0.7, 3.65, 0], [-0.7, 3.65, 0], 0.06, GREEN, { glow: true }), arrDown = arrow([-1.2, 3.65, 0], [1.2, 3.65, 0], 0.06, RED, { glow: true });
    g.add(up, down, arrUp, arrDown);
    const hAt = function (c) { const i = Math.max(0, Math.min(3, Math.floor(c))), f = Math.max(0, Math.min(1, c - i)); return lerp(H[i], H[i + 1], f); };
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const s1 = seg(k, 0.1, 0.24), s2 = seg(k, 0.38, 0.52), s3 = seg(k, 0.68, 0.87);
      const shift = sm(s1) + sm(s2) - 2 * sm(s3);
      const hopY = 0.6 * (Math.sin(PI * s1) + Math.sin(PI * s2)) + 0.9 * Math.sin(PI * s3);
      digits.forEach(function (q, i) {
        const c = q.userData.base - shift;
        q.position.set(lerp(X[0], X[4], c / 4), hAt(c) + 0.1 + 0.31 + hopY, 0);
        q.rotation.y = Math.sin(PI * (s1 + s2 + s3)) * 0.25 * (i - 1);
      });
      const u = Math.max(win(k, 0.06, 0.3), win(k, 0.34, 0.58)), d = win(k, 0.63, 0.92);
      popL(up, u); pop(arrUp, u); popL(down, d); pop(arrDown, d);
      point.scale.setScalar(1 + 0.15 * Math.sin(t * 4));
    };
    return g;
  },

  // ── Units 4 · 0.3 × 0.4 = 0.12: 12 of the 100 small squares ──
  "ma-decimal-area": function () {
    const P = 14, g = group(cyl(2.2, 2.35, 0.16, NAVY, 0, 0.08, -0.4, 14));
    g.add(bar([-1.5, 0.1, -1.75], [-1.5, 3.3, -1.5], 0.07, WOOD), bar([1.5, 0.1, -1.75], [1.5, 3.3, -1.5], 0.07, WOOD));
    const board = group(box(4.1, 0.1, 4.1, 0x2c3554, 0, -0.11, 0));
    board.position.set(0, 2.05, 0);
    board.rotation.x = 0.75;
    const S = 0.38, tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.12, 0.34), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), 100);
    const cBase = new THREE.Color(CREAM), cYel = new THREE.Color(0xffd23f), cBlu = new THREE.Color(0x4f9be8), cGrn = new THREE.Color(0x3ddc84), col = new THREE.Color();
    const m4 = new THREE.Matrix4();
    board.add(tiles);
    // the two side lengths: glowing rulers along the near edge (0.3) and the left edge (0.4)
    board.add(box(3 * S, 0.1, 0.1, 0xffd23f, -3.5 * S, 0.06, 2.05, { glow: true }), box(0.1, 0.1, 4 * S, 0x6fb6ff, -2.05, 0.06, 3 * S, { glow: true }));
    const lA = lbl("0.3", 0.36, -3.5 * S, 0.25, 2.42), lB = lbl("0.4", 0.36, -2.5, 0.25, 3 * S), lN = lbl("12", 0.5, -3.5 * S, 0.75, 3 * S, { color: "#1e8449" });
    board.add(lA, lB, lN);
    const top = lbl("0.3 × 0.4", 0.52, 0, 5.0, 0), res = lbl("= 12/100 = 0.12", 0.46, 0, 4.35, 0, { color: "#1e8449" });
    g.add(board, top, res);
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.93, 1);
      for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) {
        const cA = i < 3 ? es(k, 0.06 + i * 0.05, 0.13 + i * 0.05) * live : 0;
        const rB = j < 4 ? es(k, 0.3 + j * 0.045, 0.37 + j * 0.045) * live : 0;
        const n = j * 3 + i, gG = i < 3 && j < 4 ? es(k, 0.56 + n * 0.012, 0.6 + n * 0.012) * live : 0;
        const lift = 0.1 * cA + 0.1 * rB + 0.3 * gG + (gG > 0.99 ? 0.03 * Math.sin(t * 4 + n) : 0);
        m4.makeTranslation((i - 4.5) * S, lift, (4.5 - j) * S);
        tiles.setMatrixAt(j * 10 + i, m4);
        col.copy(cBase).lerp(cYel, cA).lerp(cBlu, rB * (i < 3 ? 0.55 : 1)).lerp(cGrn, gG);
        tiles.setColorAt(j * 10 + i, col);
      }
      tiles.instanceMatrix.needsUpdate = true;
      if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
      popL(lA, win(k, 0.04, 0.95)); popL(lB, win(k, 0.28, 0.95)); popL(lN, win(k, 0.72, 0.93));
      popL(res, win(k, 0.74, 0.94));
    };
    g.userData.tick(0);
    return g;
  },

  // ── Stage 7 · Unit 5 · the angles round a point add up to 360° ──
  "ma-angles-point": function () {
    const P = 14, CY = 2.7, R = 1.9, g = group(cyl(1.3, 1.45, 0.18, NAVY, 0, 0.09, -0.5, 12), cyl(0.1, 0.14, CY, STONE, 0, CY / 2, -0.55, 6), box(0.2, 0.2, 0.6, STONE, 0, CY, -0.3));
    const disc = group(); disc.position.set(0, CY, 0);
    const sectors = [{ n: 15, c: ORANGE, c2: 0xf7a46a, d: 0.5 }, { n: 12, c: SKY, c2: 0x86c3f2, d: 0.36 }, { n: 9, c: GREEN, c2: 0x8be09f, d: 0.22 }];
    const slices = [];
    let idx = 0;
    sectors.forEach(function (s) {
      for (let i = 0; i < s.n; i++, idx++) { const w = wedge(R, s.d, idx * PI / 18, PI / 18 + 0.004, i % 2 ? s.c2 : s.c, null, 2); slices.push(w); disc.add(w); }
    });
    const ray = group(bar([0, 0, 0], [0, -(R + 0.3), 0], 0.05, 0xffffff, { glow: true }), ball(0.11, 0xffffff, 0, -(R + 0.3), 0, { glow: true }));
    ray.position.set(0, CY, 0.32);
    const ring = torus(R + 0.14, 0.06, GOLD, 0, CY, 0, { glow: true }), hub = ball(0.16, GOLD, 0, CY, 0.34, { glow: true });
    const pos = function (deg, r) { const a = deg * PI / 180; return [Math.sin(a) * r, CY - Math.cos(a) * r, 0.6]; };
    const labs = [["150°", 75], ["120°", 210], ["90°", 315]].map(function (e) { const p = pos(e[1], 1.15); return lbl(e[0], 0.42, p[0], p[1], p[2]); });
    const total = lbl("= 360°", 0.58, 0, 5.4, 0, { color: "#1e8449" });
    g.add(disc, ray, ring, hub, total);
    labs.forEach(function (l) { g.add(l); });
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.94, 1);
      const deg = 150 * es(k, 0.05, 0.27) + 120 * es(k, 0.33, 0.51) + 90 * es(k, 0.57, 0.71);
      slices.forEach(function (w, n) { pop(w, back(Math.max(0, Math.min(1, (deg - n * 10) / 10))) * live); });
      ray.rotation.z = deg * PI / 180;
      pop(ray, win(k, 0.02, 0.76));
      popL(labs[0], win(k, 0.27, 0.95)); popL(labs[1], win(k, 0.51, 0.95)); popL(labs[2], win(k, 0.71, 0.95));
      pop(ring, back(seg(k, 0.74, 0.79)) * live * (1 + 0.03 * Math.sin(t * 5)));
      popL(total, win(k, 0.76, 0.95));
    };
    return g;
  },

  // ── Stage 8 · Unit 5 · parallel lines: corresponding and alternate angles are equal ──
  "ma-parallel-angles": function () {
    const P = 14, Y1 = 4.1, Y2 = 1.7, P1 = [0.69, Y1], P2 = [-0.69, Y2];
    const g = group(box(5.6, 0.16, 1.2, NAVY, 0, 0.08, -0.3));
    [-2.45, 2.45].forEach(function (x) { g.add(cyl(0.1, 0.13, 4.5, STONE, x, 2.25, -0.35, 6), box(0.18, 0.18, 0.5, STONE, x, Y1, -0.15), box(0.18, 0.18, 0.5, STONE, x, Y2, -0.15)); });
    [Y1, Y2].forEach(function (y) {
      g.add(bar([-2.75, y, 0], [2.75, y, 0], 0.07, SKY));
      const mark = cone(0.16, 0.36, 0xffffff, 1.95, y, 0.02, 6, { glow: true }); mark.rotation.z = -PI / 2; g.add(mark);   // "parallel" arrowheads
    });
    g.add(bar([-1.29, 0.66, 0.12], [1.29, 5.14, 0.12], 0.06, PURPLE));
    g.add(ball(0.12, 0xffffff, P1[0], P1[1], 0.14, { glow: true }), ball(0.12, 0xffffff, P2[0], P2[1], 0.14, { glow: true }));
    const fixed = group(wedge(0.85, 0.16, PI / 2, PI / 3, GOLD, { glow: true }, 6));
    fixed.position.set(P2[0], P2[1], 0.02);
    const mover = group(wedge(0.85, 0.16, PI / 2, PI / 3, PINK, { glow: true }, 6));
    const l1 = lbl("60°", 0.38, P2[0] + 1.3, P2[1] + 0.5, 0.5), l2 = lbl("60°", 0.38, 0, 0, 0.6, { color: "#b0246a" });
    g.add(fixed, mover, l1, l2);
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.92, 1);
      const slide = es(k, 0.14, 0.4) * live, turn = es(k, 0.54, 0.74) * live;
      const x = lerp(P2[0], P1[0], slide), y = lerp(P2[1], P1[1], slide), a = PI * turn;
      mover.position.set(x, y, 0.26);
      mover.rotation.z = a;
      const beat = 1 + 0.12 * Math.sin(PI * seg(k, 0.4, 0.5)) + 0.12 * Math.sin(PI * seg(k, 0.76, 0.86));
      mover.scale.setScalar(beat); fixed.scale.setScalar(beat);
      l2.position.set(x + 1.3 * Math.cos(a) - 0.5 * Math.sin(a), y + 1.3 * Math.sin(a) + 0.5 * Math.cos(a), 0.6);
      popL(l2, Math.max(win(k, 0.4, 0.56), win(k, 0.74, 0.93)));
      mover.visible = k > 0.08;
    };
    return g;
  },

  // ── Units 6 · a fair sample looks like the whole population ──
  "ma-sample": function () {
    const P = 15, CX = -1.0, CZ = -0.2, N = 60, R0 = 0.13;
    const g = group(cyl(1.95, 2.05, 0.3, 0x4d9a68, CX, 0.15, CZ, 16), box(1.5, 0.2, 0.75, WOOD, 2.0, 0.1, 0.6), box(1.5, 0.5, 0.08, 0x6e4622, 2.0, 0.35, 0.2));
    const r = rng(42), base = [];
    let tries = 0;
    while (base.length < N) {
      const a = r() * PI * 2, d = Math.sqrt(r()) * 1.7, x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d;
      tries++;
      if (tries > 4000 || base.every(function (p) { return Math.hypot(p[0] - x, p[1] - z) > 0.3; })) base.push([x, z]);
    }
    const dots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(R0, 1), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), N);
    const colors = [new THREE.Color(0x3f8fe8), new THREE.Color(0xf58a3c), new THREE.Color(0x45c96f)];
    const kind = function (i) { return i < 30 ? 0 : i < 48 ? 1 : 2; };
    for (let i = 0; i < N; i++) dots.setColorAt(i, colors[kind(i)]);
    const order = [0, 30, 1, 48, 2, 31, 3, 32, 4, 49], slot = {}, seen = [0, 0, 0];
    order.forEach(function (i, n) { const c = kind(i); slot[i] = { n: n, x: 1.55 + c * 0.45, y: 0.2 + R0 + seen[c] * 0.28, z: 0.6 }; seen[c]++; });
    const ring = group(torus(0.24, 0.045, GOLD, 0, 0, 0, { glow: true }), cone(0.1, 0.3, GOLD, 0, 0, -0.45, 5, { glow: true }));
    ring.children[1].rotation.x = PI / 2;          // the pointer above the ring points down at the chosen one
    ring.rotation.x = PI / 2;
    const lN = lbl("60", 0.45, CX, 2.55, CZ), ln = lbl("10", 0.45, 2.0, 2.55, 0.6), rN = lbl("30 : 18 : 12", 0.36, CX, 1.85, CZ), rn = lbl("5 : 3 : 2", 0.36, 2.0, 1.95, 0.6, { color: "#1e8449" });
    g.add(dots, ring, lN, ln, rN, rn);
    const m4 = new THREE.Matrix4();
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.92, 1);
      for (let i = 0; i < N; i++) {
        let x = base[i][0], y = 0.3 + R0 + Math.abs(Math.sin(t * 2 + i * 1.7)) * 0.05, z = base[i][1];
        const s = slot[i];
        if (s) {
          const f = es(k, 0.14 + s.n * 0.05, 0.23 + s.n * 0.05) * live;
          x = lerp(x, s.x, f); y = lerp(y, s.y, f) + Math.sin(PI * f) * 1.5; z = lerp(z, s.z, f);
        }
        m4.makeTranslation(x, y, z);
        dots.setMatrixAt(i, m4);
      }
      dots.instanceMatrix.needsUpdate = true;
      const u = Math.max(0, (k - 0.1) / 0.05), n = Math.min(9, Math.floor(u)), f = n < 9 ? es(u - n, 0.8, 1) : 0;
      const a = base[order[n]], b = base[order[Math.min(9, n + 1)]];
      ring.position.set(lerp(a[0], b[0], f), 0.8 + 0.06 * Math.sin(t * 6), lerp(a[1], b[1], f));
      pop(ring, win(k, 0.05, 0.64));
      popL(ln, win(k, 0.64, 0.93)); popL(rN, win(k, 0.7, 0.93)); popL(rn, win(k, 0.72, 0.93));
    };
    g.userData.tick(0);
    return g;
  },

  // ── Stage 7 · Unit 7 · 1/2 + 1/3: cut both bars into sixths, then add ──
  "ma-fraction-bars": function () {
    const P = 14, g = group(box(4.9, 3.1, 0.9, 0xcfc8bb, 0, 1.55, -1.1), box(4.9, 2.0, 0.9, 0xdcd6ca, 0, 1.0, 0), box(4.9, 0.9, 0.9, 0xe9e4da, 0, 0.45, 1.1));
    const bars = [{ y: 3.35, z: -1.1, parts: 2, size: 3, on: 3, c: BLUE }, { y: 2.25, z: 0, parts: 3, size: 2, on: 2, c: ORANGE }];
    const pieces = [], blades = [];
    bars.forEach(function (b, bi) {
      for (let i = 0; i < 6; i++) {
        const lit = i < b.on, p = Math.floor(i / b.size);
        const q = box(0.66, 0.5, 0.6, lit ? b.c : 0xdfe6ee, 0, b.y, b.z, lit ? null : { opacity: 0.85, key: "pale" });
        q.userData = { x0: (i - 2.5) * 0.7 + (p - (b.parts - 1) / 2) * 0.16, x1: (i - 2.5) * 0.74, y: b.y, z: b.z, slot: lit ? (bi === 0 ? i : 3 + i) : -1, n: lit ? (bi === 0 ? i : 3 + i) : 0 };
        pieces.push(q); g.add(q);
        if (i < 5 && (i + 1) % b.size !== 0) { const cut = box(0.04, 0.8, 0.7, 0xffffff, (i - 2) * 0.72, b.y, b.z, { glow: true }); cut.userData.y = b.y; blades.push(cut); g.add(cut); }
      }
    });
    for (let s = 0; s < 6; s++) g.add(box(0.66, 0.04, 0.6, s < 5 ? 0xbfe8c8 : 0xffffff, (s - 2.5) * 0.74, 0.92, 1.1));
    const a1 = lbl("1/2", 0.42, -1.1, 2.82, -0.6, { color: "#1b4f8a" }), a2 = lbl("3/6", 0.42, -1.1, 2.82, -0.6, { color: "#1b4f8a" });
    const b1 = lbl("1/3", 0.42, -1.45, 1.72, 0.5, { color: "#a04a12" }), b2 = lbl("2/6", 0.42, -1.45, 1.72, 0.5, { color: "#a04a12" });
    const c1 = lbl("3/6 + 2/6 = 5/6", 0.42, 0, 0.45, 1.62, { color: "#1e8449" });
    g.add(a1, a2, b1, b2, c1);
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.92, 1);
      const spread = es(k, 0.18, 0.3) * live, chop = seg(k, 0.1, 0.2);
      blades.forEach(function (c) { c.position.y = c.userData.y + 0.9 * (1 - sm(chop)); pop(c, win(k, 0.1, 0.26)); c.scale.x = 1; });
      pieces.forEach(function (q) {
        const d = q.userData;
        let x = lerp(d.x0, d.x1, spread), y = d.y + 0.12 * Math.sin(PI * seg(k, 0.2, 0.3)), z = d.z;
        if (d.slot >= 0) {
          const f = es(k, 0.36 + d.n * 0.055, 0.46 + d.n * 0.055) * live;
          x = lerp(x, (d.slot - 2.5) * 0.74, f); y = lerp(y, 1.19, f) + Math.sin(PI * f) * 0.9; z = lerp(z, 1.1, f);
        }
        q.position.set(x, y, z);
      });
      popL(a1, win(k, 0, 0.3)); popL(a2, win(k, 0.3, 0.93)); popL(b1, win(k, 0, 0.3)); popL(b2, win(k, 0.3, 0.93));
      popL(c1, win(k, 0.7, 0.93));
    };
    return g;
  },

  // ── Stage 8 · Unit 7 · 1 ÷ 3 = 0.333…: the same remainder keeps coming back ──
  "ma-recurring": function () {
    const P = 13, RX = -2.0, RY = 2.75, RR = 0.7;
    const machine = group(box(1.3, 1.7, 1.2, PURPLE, 0, 0.85, 0), box(1.36, 0.16, 1.26, 0x5a3fa8, 0, 1.7, 0), cyl(0.12, 0.16, 0.4, STONE, 0, 1.9, 0, 6), box(0.5, 0.4, 0.6, 0x2c3554, 0.7, 1.1, 0),
      ball(0.1, GREEN, -0.3, 1.3, 0.62, { glow: true }), ball(0.1, GOLD, 0, 1.3, 0.62, { glow: true }), ball(0.1, RED, 0.3, 1.3, 0.62, { glow: true }));
    machine.position.x = RX;
    const g = group(machine, torus(RR, 0.07, SKY, RX, RY, 0), box(4.1, 0.18, 0.9, NAVY, 0.85, 0.6, 0), cyl(0.09, 0.09, 0.52, STONE, -0.6, 0.26, 0, 6), cyl(0.09, 0.09, 0.52, STONE, 2.5, 0.26, 0, 6));
    const stripes = [];
    for (let i = 0; i < 6; i++) { const s = box(0.08, 0.02, 0.9, 0x6f7bb0, 0, 0.7, 0); stripes.push(s); g.add(s); }
    const rem = group(ball(0.19, RED, 0, 0, 0, { glow: true }), lbl("1", 0.3, 0, 0, 0.3));
    g.add(rem, lbl("1 ÷ 3", 0.5, RX, 4.05, 0));
    const S = [0.62, 0.5, 0.42, 0.35, 0.29], XS = [-0.45, 0.42, 1.05, 1.56, 1.98], CS = [0xf2a93b, 0xf5b955, 0xf7c76e, 0xf9d488, 0xfbe0a3];
    const cubes = S.map(function (s, i) {
      const q = group(box(i ? s : 0.95, s, s, CS[i]), lbl(i ? "3" : "0.3", s * 0.72, 0, 0, s / 2 + 0.06, { bg: null }));
      q.userData.to = [XS[i], 0.69 + s / 2, 0];
      g.add(q);
      return q;
    });
    const dots = lbl("…", 0.42, 2.5, 0.95, 0);
    g.add(dots);
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - seg(k, 0.94, 1);
      let laps = 0, chug = 0;
      cubes.forEach(function (q, n) {
        const a = 0.06 + n * 0.15, e = a + 0.13, f = es(k, e, e + 0.06), to = q.userData.to;
        laps += es(k, a, e);
        chug += Math.sin(PI * seg(k, e - 0.01, e + 0.03));
        q.position.set(lerp(RX + 0.7, to[0], f), lerp(1.1, to[1], f) + Math.sin(PI * f) * 0.5, 0);
        pop(q, back(seg(k, e, e + 0.04)) * live);
      });
      const th = -PI / 2 - laps * PI * 2;
      rem.position.set(RX + Math.cos(th) * RR, RY + Math.sin(th) * RR, 0.12);
      rem.children[0].scale.setScalar(1 + 0.2 * Math.sin(t * 5));
      machine.scale.y = 1 + 0.05 * chug;
      stripes.forEach(function (s, i) { s.position.x = -1.1 + ((i * 0.65 + t * 0.4) % 3.9); });
      popL(dots, win(k, 0.84, 0.95));
    };
    return g;
  },

  // ── Stage 7 · Unit 8 · line symmetry (a mirror) and rotational symmetry (order 4) ──
  "ma-symmetry": function () {
    const P = 14, CY = 2.9, g = group(cyl(1.3, 1.45, 0.18, NAVY, 0, 0.09, -0.5, 12), cyl(0.1, 0.14, CY, STONE, 0, CY / 2, -0.55, 6), box(0.2, 0.2, 0.5, STONE, 0, CY, -0.3));
    const fig = group(torus(0.55, 0.1, GOLD, 0, 0, 0), gem(0.3, 0xfff2a8, 0, 0, 0.1, { glow: true }));
    fig.position.set(0, CY, 0);
    const half = [];
    [[-1.15, 1.15], [-1.15, -1.15]].forEach(function (p) { half.push({ p: p, mk: function () { return cone(0.42, 1.2, PINK, 0, 0, 0, 5); }, rz: Math.atan2(-p[0], p[1]), z: 0 }); });
    [[-1.9, 0.7], [-1.9, -0.7], [-0.7, 1.9], [-0.7, -1.9]].forEach(function (p) { half.push({ p: p, mk: function () { return ball(0.25, TEAL, 0, 0, 0, { glow: true }); }, rz: 0, z: 0.25 }); });
    const right = [];
    half.forEach(function (h) {
      const a = h.mk(); a.position.set(h.p[0], h.p[1], h.z); a.rotation.z = h.rz; fig.add(a);
      const b = h.mk(); b.position.set(-h.p[0], h.p[1], h.z); b.rotation.z = -h.rz; b.userData.x = -h.p[0]; fig.add(b); right.push(b);
    });
    const tracer = cone(0.14, 0.3, GOLD, 0, 2.35, 0.1, 5, { glow: true });
    tracer.rotation.z = PI;
    fig.add(tracer);
    const mirror = group(box(0.06, 4.7, 1.6, 0x8fe8ff, 0, 0, 0, { glow: true, opacity: 0.3, key: "mirror" }), box(0.07, 4.7, 0.07, 0xffffff, 0, 0, 0.8, { glow: true }));
    mirror.position.set(0, CY, 0);
    const counts = ["1", "2", "3", "4"].map(function (s) { return lbl(s, 0.5, 0, 5.95, 0); });
    g.add(fig, mirror);
    counts.forEach(function (c) { g.add(c); });
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.95, 1);
      right.forEach(function (b, i) {
        const e = es(k, 0.08 + i * 0.02, 0.16 + i * 0.02) * live;
        b.position.x = b.userData.x * e;
        pop(b, e);
      });
      mirror.rotation.z = PI / 4 * (es(k, 0.28, 0.32) + es(k, 0.36, 0.4) + es(k, 0.44, 0.48));
      const mv = back(seg(k, 0, 0.04)) * (1 - seg(k, 0.51, 0.55));
      mirror.visible = mv > 0.02;
      mirror.scale.set(1, Math.max(mv, 0.001), 1);
      let q = 0;
      for (let n = 0; n < 4; n++) q += es(k, 0.57 + n * 0.09, 0.63 + n * 0.09);
      fig.rotation.z = -q * PI / 2;
      pop(tracer, win(k, 0.54, 0.96));
      counts.forEach(function (c, n) { popL(c, win(k, 0.63 + n * 0.09, n < 3 ? 0.72 + n * 0.09 : 0.95)); });
    };
    return g;
  },

  // ── Stage 8 · Unit 8 · one turn of a wheel = π × its diameter ──
  "ma-circle-roll": function () {
    const P = 14, D = 1.4, R = 0.7, X0 = -2.2, CIRC = PI * D;
    const g = group(box(5.6, 0.4, 1.0, NAVY, 0, 0.2, 0), box(5.6, 0.25, 0.8, 0x4a5580, 0, 0.125, 0.9));
    const wheel = group(torus(R - 0.09, 0.09, TEAL), bar([0, -0.6, 0], [0, 0.6, 0], 0.04, CREAM), bar([-0.52, -0.3, 0], [0.52, 0.3, 0], 0.04, CREAM), bar([-0.52, 0.3, 0], [0.52, -0.3, 0], 0.04, CREAM),
      bar([-0.62, 0, 0.1], [0.62, 0, 0.1], 0.06, ORANGE, { glow: true }), cyl(0.14, 0.14, 0.3, GOLD, 0, 0, 0, 8), ball(0.12, PINK, 0, -R, 0, { glow: true }));
    wheel.children[5].rotation.x = PI / 2;
    const trail = box(1, 0.06, 0.3, PINK, 0, 0.43, 0, { glow: true });
    g.add(wheel, trail, box(0.06, 0.1, 0.5, 0xffffff, X0, 0.45, 0, { glow: true }), box(0.06, 0.1, 0.5, 0xffffff, X0 + CIRC, 0.45, 0, { glow: true }));
    const rods = [0, 1, 2].map(function (i) {
      const q = group(box(D - 0.05, 0.16, 0.3, i % 2 ? 0xffb15e : ORANGE, 0, 0, 0, { glow: true }), lbl(String(i + 1), 0.34, 0, 0.45, 0));
      q.userData.x = X0 + D * (i + 0.5);
      g.add(q);
      return q;
    });
    const bit = group(box(CIRC - 3 * D - 0.02, 0.16, 0.3, RED, 0, 0, 0, { glow: true }), lbl("+0.14", 0.3, 0.05, 0.85, 0, { color: "#c0392b" }));
    bit.userData.x = X0 + 3 * D + (CIRC - 3 * D) / 2;
    g.add(bit);
    rods.push(bit);
    const f1 = lbl("C = π × d", 0.56, 0, 3.75, 0), f2 = lbl("π ≈ 3.14", 0.46, 0, 3.1, 0, { color: "#1e8449" });
    g.add(f1, f2);
    g.userData.tick = function (t) {
      const k = (t % P) / P, live = 1 - es(k, 0.92, 1);
      const dist = CIRC * es(k, 0.06, 0.44) * live;
      wheel.position.set(X0 + dist, 0.4 + R, 0);
      wheel.rotation.z = -dist / R;
      trail.scale.x = Math.max(dist, 0.001);
      trail.position.x = X0 + dist / 2;
      trail.visible = dist > 0.02;
      rods.forEach(function (q, i) {
        const a = 0.48 + i * 0.07, f = es(k, a, a + 0.06);
        q.position.set(q.userData.x, 0.34 + (1 - f) * 2.0, 0.9);
        pop(q, back(seg(k, a, a + 0.04)) * (1 - seg(k, 0.92, 0.96)));
      });
      popL(f1, win(k, 0.76, 0.93)); popL(f2, win(k, 0.8, 0.93));
    };
    return g;
  }
};

// 🧊 Concept models · Maths units 9–16 (Stage 7 and Stage 8): sequences, percentages, graphs, ratio,
// probability, transformations, area and volume, charts. Rules and file format: WORLD_GUIDE.md
// Each builder returns a THREE.Group standing on y = 0 whose userData.tick tells a looping story.
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, gem, torus, group, rng, textSprite, bar, arrow } from "./kit.js";

const BLUE = 0x4f9de8, GOLD = 0xf2c14e, RED = 0xe2574c, GREEN = 0x58c27d, PURPLE = 0x9b6be0, TEAL = 0x35c9c0,
  ORANGE = 0xff9a3c, PINK = 0xff6fa8, WHITE = 0xf7f4ec, DARK = 0x2b3350, BOARD = 0x24304f, GRID = 0x5a6c9c, STONE = 0xb9b2a6;
const PI = Math.PI;

// ---- small helpers ----
const clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
const seg = function (k, a, b) { return clamp((k - a) / (b - a)); };          // 0 before a, 1 after b
const ez = function (x) { return x * x * (3 - 2 * x); };                       // smooth start and stop
const st = function (k, a, b) { return ez(seg(k, a, b)); };
const lerp = function (a, b, k) { return a + (b - a) * k; };
const loop = function (t, T) { return (t % T) / T; };
const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };

/** value at k on a path of [k, value] points, easing between them */
function key(k, pts) {
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (k <= pts[i][0]) {
      const a = pts[i - 1], b = pts[i];
      return b[0] === a[0] ? b[1] : lerp(a[1], b[1], ez((k - a[0]) / (b[0] - a[0])));
    }
  }
  return pts[pts.length - 1][1];
}

/** a label that can pop in and out */
function label(text, size, x, y, z, o) {
  const s = textSprite(text, size, o);
  s.position.set(x, y, z);
  s.userData.sx = s.scale.x; s.userData.sy = s.scale.y;
  return s;
}
function pop(s, k) {
  const v = k > 0.02;
  s.visible = v;
  if (v) { const e = k >= 1 ? 1 : ez(k); s.scale.set(s.userData.sx * e, s.userData.sy * e, 1); }
}
/** show a part at a size (0 hides it) */
function size(o, k) {
  o.visible = k > 0.01;
  if (o.visible) o.scale.setScalar(k);
}

/** a bar from a to b that can grow out of a: setGrow(g, 0…1) */
function grower(a, b, thick, color, o) {
  const va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
  const len = Math.max(0.0001, va.distanceTo(vb));
  const g = group(cyl(thick, thick, len, color, 0, len / 2, 0, 6, o));
  g.position.copy(va);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.sub(va).normalize());
  return g;
}
function setGrow(g, k) { g.visible = k > 0.005; g.scale.y = Math.max(k, 0.001); }

/** a flat shape [[x, y], …] given thickness (centred on z = 0) */
function slab(pts, depth, color, o) {
  const s = new THREE.Shape();
  pts.forEach(function (p, i) { if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); });
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geo, mat(color, o));
}

/** crowds of equal parts (cubes, tiles, beads) */
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
function crowd(geo, material, n) {
  const im = new THREE.InstancedMesh(geo, material, n);
  im.frustumCulled = false;
  return im;
}
function put(im, i, x, y, z, sx, sy, sz) {
  _s.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz);
  im.setMatrixAt(i, _m.compose(_p.set(x, y, z), _q, _s));
}
function tint(im, i, color) { im.setColorAt(i, _c.set(color)); }
function done(im) { im.instanceMatrix.needsUpdate = true; }

/** thin grid lines on an upright board */
function gridLines(x0, x1, y0, y1, step, z, color) {
  const g = group();
  for (let x = x0; x <= x1 + 0.001; x += step) g.add(bar([x, y0, z], [x, y1, z], 0.012, color || GRID));
  for (let y = y0; y <= y1 + 0.001; y += step) g.add(bar([x0, y, z], [x1, y, z], 0.012, color || GRID));
  return g;
}

/** starts the story: the builder's tick is put on the group and run once so the first frame is right */
function story(g, tick) { g.userData.tick = tick; tick(0, 0); return g; }

export const MODELS = {
  // ---------- 9 · Sequences: a growing pattern of blocks, +2 each time, nth term 2n + 1 ----------
  "mb-sequence": function () {
    const S = 0.34, T = 14, g = group(box(6.1, 0.12, 1.9, DARK, 0, 0.06, 0));
    const starts = [-2.83, -1.85, -0.53, 1.13], zs = [0.45, 0.15, -0.15, -0.45];
    const blue = [], gold = [];
    for (let n = 1; n <= 4; n++) {
      const cells = [[0, 0]];
      for (let i = 1; i <= n; i++) cells.push([0, i], [i, 0]);
      cells.forEach(function (c) {
        const isNew = n > 1 && (c[0] === n || c[1] === n);
        (isNew ? gold : blue).push({ n: n, x: starts[n - 1] + (c[0] + 0.5) * S, y: 0.12 + (c[1] + 0.5) * S, z: zs[n - 1], d: c[0] + c[1] });
      });
    }
    const geo = new THREE.BoxGeometry(S * 0.9, S * 0.9, S * 0.9);
    const imB = crowd(geo, mat(BLUE), blue.length), imG = crowd(geo, mat(GOLD), gold.length);
    const counts = [3, 5, 7, 9].map(function (v, i) {
      return label(String(v), 0.4, starts[i] + (i + 2) * S / 2, 0.12 + (i + 2) * S + 0.35, zs[i]);
    });
    const plus = label("+2", 0.36, 0, 0, 0, { color: "#8a5a00", bg: "rgba(255,226,122,0.96)" });
    const formula = label("2n + 1", 0.62, 0, 3.5, 0);
    g.add(imB, imG, plus, formula);
    counts.forEach(function (c) { g.add(c); });
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.95, 1);
      blue.forEach(function (c, i) {
        const a = 0.04 + 0.17 * (c.n - 1) + c.d * 0.008;
        put(imB, i, c.x, c.y, c.z, st(k, a, a + 0.06) * out);
      });
      gold.forEach(function (c, i) {
        const a = 0.04 + 0.17 * (c.n - 1) + 0.075, e = st(k, a, a + 0.07);
        put(imG, i, c.x, c.y + (1 - e) * 2.2, c.z, Math.min(1, e * 3) * out);
      });
      done(imB); done(imG);
      let pk = 0;
      for (let n = 2; n <= 4; n++) {
        const a = 0.04 + 0.17 * (n - 1) + 0.05, w = seg(k, a, a + 0.03) * (1 - seg(k, a + 0.1, a + 0.13));
        if (w > 0) { pk = w; plus.position.set(starts[n - 1] - 0.15, 0.12 + n * S + 0.55, zs[n - 1] + 0.2); }
      }
      pop(plus, pk);
      counts.forEach(function (c, i) { pop(c, seg(k, 0.17 + 0.17 * i, 0.2 + 0.17 * i) * out); });
      pop(formula, seg(k, 0.76, 0.82) * out);
    });
  },

  // ---------- 9 · Functions: a two-step function machine, beads in → ×2 → +1 → beads out ----------
  "mb-function-machine": function () {
    const T = 13.5, g = group(box(6.2, 0.4, 1.1, DARK, 0, 0.2, 0), box(6.2, 0.06, 0.8, 0x56648f, 0, 0.42, 0));
    const xm = [-1.1, 1.1], gears = [], lamps = [], spin = [0, 0];
    xm.forEach(function (x, i) {
      const gear = group(cyl(0.4, 0.4, 0.14, GOLD, 0, 0, 0, 8), box(1.05, 0.12, 0.2, GOLD, 0, 0, 0), box(0.2, 0.12, 1.05, GOLD, 0, 0, 0));
      gear.position.set(x, 3.4, 0);
      const lamp = ball(0.13, i ? 0xfff0a0 : 0xffd0f0, x, 2.85, 0.7, { glow: true });
      g.add(box(1.1, 2.7, 1.3, i ? TEAL : PURPLE, x, 1.8, 0), box(1.25, 0.15, 1.45, WHITE, x, 3.22, 0), gear, lamp,
        box(0.6, 2.4, 0.1, DARK, x - 0.56, 1.7, 0), box(0.6, 2.4, 0.1, DARK, x + 0.56, 1.7, 0));
      g.children[g.children.length - 2].rotation.y = PI / 2;
      g.children[g.children.length - 1].rotation.y = PI / 2;
      gears.push(gear); lamps.push(lamp);
    });
    const beadY = function (i) { return 0.45 + 0.16 + i * 0.31; };
    const mk = function (c) { const b = ball(0.15, c, 0, 0, 0, { smooth: true }); g.add(b); return b; };
    const blue = [0, 1, 2].map(function () { return mk(BLUE); }), gold = [0, 1, 2].map(function () { return mk(GOLD); }), pink = mk(PINK);
    g.add(label("×2", 0.6, -1.1, 1.9, 0.75), label("+1", 0.6, 1.1, 1.9, 0.75), label("x", 0.45, -2.55, 2.3, 0), label("y", 0.45, 2.55, 3.3, 0),
      label("y = 2x + 1", 0.55, 0, 4.4, 0));
    return story(g, function (t, dt) {
      const k = loop(t, T) * 3, n = Math.floor(k) + 1, p = k - Math.floor(k), d = dt || 0;
      const x = key(p, [[0, -2.2], [0.2, -2.2], [0.45, 0], [0.55, 0], [0.8, 2.2], [1, 2.2]]);
      const s = st(p, 0, 0.08) * (1 - seg(p, 0.93, 1));
      blue.forEach(function (b, i) { size(b, i < n ? s : 0); b.position.set(x, beadY(i), 0); });
      gold.forEach(function (b, i) { size(b, i < n && x >= -1.1 ? s : 0); b.position.set(x, beadY(n + i), 0); });
      size(pink, x >= 1.1 ? s : 0); pink.position.set(x, beadY(2 * n), 0);
      xm.forEach(function (mx, i) {
        const busy = Math.abs(x - mx) < 0.75;
        spin[i] += d * (busy ? 7 : 0.8);
        gears[i].rotation.y = spin[i];
        lamps[i].scale.setScalar(busy ? 1.2 + 0.5 * Math.sin(t * 14) : 0.8);
      });
    });
  },

  // ---------- 10 (Stage 7) · Fractions, decimals and percentages on a 100-square ----------
  "mb-percent-grid": function () {
    const T = 14, C = 0.36, X0 = -1.8, Y0 = 0.5, stages = [25, 50, 75, 7];
    const g = group(box(4.2, 0.3, 1.1, DARK, 0, 0.15, 0), box(3.9, 3.9, 0.12, BOARD, 0, 2.3, -0.12));
    const base = crowd(new THREE.BoxGeometry(0.32, 0.32, 0.1), mat(0x5a6c9c), 100);
    const hot = crowd(new THREE.BoxGeometry(0.32, 0.32, 0.36), mat(GOLD), 100);
    const cell = [];
    for (let i = 0; i < 100; i++) {
      cell.push([X0 + (Math.floor(i / 10) + 0.5) * C, Y0 + (i % 10 + 0.5) * C]);
      put(base, i, cell[i][0], cell[i][1], 0, 1);
    }
    const labels = ["¼ = 0.25 = 25%", "½ = 0.5 = 50%", "¾ = 0.75 = 75%", "7/100 = 0.07 = 7%"].map(function (s) { return label(s, 0.5, 0, 4.8, 0.2); });
    g.add(base, hot);
    labels.forEach(function (l) { g.add(l); });
    return story(g, function (t) {
      const k = loop(t, T) * 4, s = Math.floor(k) % 4, p = k - Math.floor(k);
      const n = lerp(stages[(s + 3) % 4], stages[s], st(p, 0.05, 0.5));
      for (let i = 0; i < 100; i++) {
        const v = clamp(n - i);
        put(hot, i, cell[i][0], cell[i][1], 0.05 + 0.18 * v, v > 0 ? 1 : 0, v > 0 ? 1 : 0, v);
      }
      done(hot);
      labels.forEach(function (l, i) { pop(l, i === s ? seg(p, 0.45, 0.55) * (1 - seg(p, 0.95, 1)) : 0); });
    });
  },

  // ---------- 10 (Stage 8) · Percentage increase and decrease with a multiplier ----------
  "mb-percent-change": function () {
    const T = 14, XL = -1.5, XR = 1.2, H = 0.3, g = group(box(5.4, 0.3, 1.8, DARK, 0, 0.15, 0));
    const y = function (i) { return 0.3 + i * H + H / 2; };
    for (let i = 0; i < 10; i++) {
      g.add(box(1.2, 0.26, 1.2, i % 2 ? 0x4f9de8 : 0x6db3f2, XL, y(i), 0));
      if (i < 8) g.add(box(1.2, 0.26, 1.2, i % 2 ? 0x35c9c0 : 0x5ad8d0, XR, y(i), 0));
    }
    const top = [8, 9].map(function (i) { return box(1.2, 0.26, 1.2, i % 2 ? 0x35c9c0 : 0x5ad8d0, XR, y(i), 0); });
    const lost = [8, 9].map(function (i) { return box(1.2, 0.26, 1.2, RED, XR, y(i), 0); });
    const extra = [10, 11].map(function (i) { return box(1.2, 0.26, 1.2, GOLD, XR, y(i), 0); });
    const level = box(5.2, 0.03, 1.7, WHITE, 0, 0.3 + 10 * H, 0, { glow: true, opacity: 0.4, key: "level" });
    const l100 = label("100%", 0.4, XL, 3.75, 0), lUp = label("+20%", 0.4, 2.65, 3.6, 0, { color: "#8a5a00" }), mUp = label("× 1.2", 0.55, XR, 4.5, 0),
      lDown = label("−20%", 0.4, 2.65, 3.0, 0, { color: "#b02a20" }), mDown = label("× 0.8", 0.55, XR, 4.5, 0);
    top.concat(lost, extra, [level, l100, lUp, mUp, lDown, mDown]).forEach(function (o) { g.add(o); });
    return story(g, function (t) {
      const k = loop(t, T) * 2, up = k < 1, p = k - Math.floor(k), out = 1 - seg(p, 0.93, 1);
      extra.forEach(function (e, j) {
        const a = up ? st(p, 0.12 + 0.15 * j, 0.4 + 0.15 * j) : 0;
        size(e, Math.min(1, a * 3) * out);
        e.position.y = y(10 + j) + (1 - a) * 2;
      });
      const cut = !up && p > 0.12;
      top.forEach(function (o) { o.visible = !cut; });
      lost.forEach(function (o, j) {
        const a = cut ? st(p, 0.25 + 0.1 * (1 - j), 0.6 + 0.1 * (1 - j)) : 0;
        size(o, cut ? 1 - a : 0);
        o.position.set(XR + a * 1.5, y(8 + j) + Math.sin(a * PI) * 0.9, a * 0.8);
      });
      pop(lUp, up ? seg(p, 0.5, 0.58) * out : 0);
      pop(mUp, up ? seg(p, 0.62, 0.7) * out : 0);
      pop(lDown, !up ? seg(p, 0.5, 0.58) * out : 0);
      pop(mDown, !up ? seg(p, 0.7, 0.78) * out : 0);
    });
  },

  // ---------- 11 (Stage 7) · Plotting y = x + 1 from a table; lines parallel to the axes ----------
  "mb-graph-plot": function () {
    const T = 15, U = 0.6, P = function (x, y, z) { return [-1.5 + U * x, 0.6 + U * y, z || 0]; };
    const g = group(box(3.8, 4.3, 0.08, BOARD, 0, 2.45, -0.15), gridLines(-1.5, 1.5, 0.6, 4.2, U, -0.09),
      arrow(P(0, 0, -0.05), P(5.6, 0, -0.05), 0.03, WHITE), arrow(P(0, 0, -0.05), P(0, 6.6, -0.05), 0.03, WHITE),
      box(3.8, 0.12, 0.7, DARK, 0, 0.06, 1.5));
    const pts = [], stems = [];
    for (let x = 0; x <= 4; x++) {
      const b = ball(0.13, GOLD, 0, 0, 0, { glow: true }), s = grower(P(x, 0, 0.02), P(x, x + 1, 0.02), 0.02, 0xffe9a8, { glow: true });
      g.add(cyl(0.22, 0.26, 0.1, x % 2 ? BLUE : TEAL, P(x, 0)[0], 0.17, 1.5, 10), b, s);
      pts.push(b); stems.push(s);
    }
    const line = grower(P(0, 1, 0.06), P(5, 6, 0.06), 0.04, GOLD, { glow: true });
    const hor = grower(P(0, 3, 0.1), P(5, 3, 0.1), 0.035, TEAL, { glow: true });
    const ver = grower(P(2, 0, 0.14), P(2, 6, 0.14), 0.035, PINK, { glow: true });
    const l1 = label("y = x + 1", 0.42, 2.0, 4.75, 0.2), l2 = label("y = 3", 0.4, 2.2, 2.4, 0.2, { color: "#0b6e68" }), l3 = label("x = 2", 0.4, -0.3, 4.75, 0.2, { color: "#b0245e" });
    g.add(line, hor, ver, l1, l2, l3);
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.96, 1);
      pts.forEach(function (b, x) {
        const e = st(k, 0.03 + 0.08 * x, 0.11 + 0.08 * x), to = P(x, x + 1, 0.06);
        b.position.set(to[0], lerp(0.35, to[1], e) + Math.sin(e * PI) * 0.8, lerp(1.5, to[2], e));
        size(b, out * (0.8 + 0.2 * Math.sin(t * 4 + x)));
        setGrow(stems[x], seg(k, 0.1 + 0.08 * x, 0.13 + 0.08 * x) * out);
      });
      setGrow(line, st(k, 0.46, 0.6) * out);
      pop(l1, seg(k, 0.58, 0.63) * out);
      setGrow(hor, st(k, 0.66, 0.74) * out);
      pop(l2, seg(k, 0.73, 0.78) * out);
      setGrow(ver, st(k, 0.8, 0.88) * out);
      pop(l3, seg(k, 0.87, 0.92) * out);
    });
  },

  // ---------- 11 (Stage 8) · Gradient and intercept of y = mx + c with the rise-over-run staircase ----------
  "mb-gradient": function () {
    const T = 16, U = 0.5, CY = 2.8;
    const g = group(box(5.3, 5.3, 0.08, BOARD, 0, CY, -0.15), gridLines(-2.5, 2.5, CY - 2.5, CY + 2.5, U, -0.09),
      arrow([-2.6, CY, -0.05], [2.7, CY, -0.05], 0.03, WHITE), arrow([0, CY - 2.6, -0.05], [0, CY + 2.7, -0.05], 0.03, WHITE));
    const line = group(bar([-2.3, 0, 0], [2.3, 0, 0], 0.045, GOLD, { glow: true }));
    const dot = ball(0.13, PINK, 0, 0, 0.12, { glow: true });
    const runs = [0, 1].map(function () { return bar([-U / 2, 0, 0], [U / 2, 0, 0], 0.035, TEAL, { glow: true }); });
    const rises = [0, 1].map(function () { return cyl(0.035, 0.035, U, RED, 0, 0, 0, 6, { glow: true }); });
    const lc = label("c", 0.38, 0, 0, 0.3, { color: "#b0245e" }), lm = label("m", 0.38, 0, 0, 0.3, { color: "#b02a20" }), l1 = label("1", 0.34, 0, 0, 0.3, { color: "#0b6e68" });
    g.add(line, dot, lc, lm, l1, label("y = mx + c", 0.5, 0, 5.85, 0));
    runs.concat(rises).forEach(function (o) { g.add(o); });
    return story(g, function (t) {
      const k = loop(t, T);
      const m = key(k, [[0.06, 1], [0.2, 2], [0.26, 2], [0.42, 0.5], [0.46, 0.5], [0.6, -1], [0.64, -1], [0.72, 1]]);
      const c = key(k, [[0.72, 0], [0.8, 2], [0.83, 2], [0.92, -2], [0.94, -2], [1, 0]]);
      const y0 = CY + c * U, ms = Math.abs(m) < 0.02 ? 0.02 : m;
      line.position.set(0, y0, 0.05);
      line.rotation.z = Math.atan(m);
      dot.position.set(0, y0, 0.12);
      dot.scale.setScalar(1 + 0.15 * Math.sin(t * 5));
      for (let i = 0; i < 2; i++) {
        runs[i].position.set((i + 0.5) * U, y0 + i * m * U, 0.1);
        rises[i].position.set((i + 1) * U, y0 + (i + 0.5) * m * U, 0.1);
        rises[i].scale.y = ms;
      }
      lc.position.set(-0.4, y0 + 0.05, 0.3);
      l1.position.set(0.5 * U, y0 - (m >= 0 ? 0.28 : -0.28), 0.3);
      lm.position.set(U + 0.35, y0 + 0.5 * m * U, 0.3);
    });
  },

  // ---------- 12 · Sharing 15 in the ratio 2 : 3 (5 equal parts of 3) ----------
  "mb-ratio-share": function () {
    const T = 14, g = group(box(2.2, 0.25, 1.5, DARK, 0, 0.125, 1.0), box(1.25, 0.5, 0.9, BLUE, -1.65, 0.25, -0.3), box(1.75, 0.5, 0.9, ORANGE, 1.4, 0.25, -0.3));
    const gems = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        const m = gem(0.2, GOLD);
        g.add(m);
        gems.push({ m: m, r: r, c: c, from: [(c - 2) * 0.38, 0.48, 1.38 - r * 0.38],
          to: [c < 2 ? -1.9 + c * 0.5 : 0.9 + (c - 2) * 0.5, 0.75 + r * 0.48, -0.3] });
      }
    }
    const l15 = label("15", 0.42, 0, 1.25, 1.0), lr = label("2 : 3", 0.7, 0, 3.6, -0.3), la = label("6", 0.5, -1.65, 2.6, -0.3, { color: "#1c5fa8" }),
      lb = label("9", 0.5, 1.4, 2.6, -0.3, { color: "#b05a00" }), lp = label("15 ÷ 5 = 3", 0.45, 0, 4.5, -0.3);
    g.add(l15, lr, la, lb, lp);
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.95, 1);
      gems.forEach(function (q) {
        const a = 0.08 + q.r * 0.2 + q.c * 0.025, e = st(k, a, a + 0.12);
        q.m.position.set(lerp(q.from[0], q.to[0], e), lerp(q.from[1], q.to[1], e) + Math.sin(e * PI) * 1.3, lerp(q.from[2], q.to[2], e));
        q.m.rotation.y = t * 1.2 + q.c;
        size(q.m, Math.max(0.01, out));
      });
      pop(l15, (1 - seg(k, 0.6, 0.68)) * st(k, 0, 0.04));
      pop(la, seg(k, 0.72, 0.77) * out);
      pop(lb, seg(k, 0.74, 0.79) * out);
      pop(lp, seg(k, 0.82, 0.87) * out);
    });
  },

  // ---------- 12 (Stage 8) · Direct proportion: 1 box ↔ 3 coins, tops in a straight line ----------
  "mb-proportion": function () {
    const T = 12, g = group(box(5.9, 0.2, 2.1, DARK, 0, 0.1, 0.15));
    const X = function (n) { return -3.5 + n * 1.4; }, top = function (n) { return 0.2 + n * 0.75; };
    const boxes = crowd(new THREE.BoxGeometry(0.42, 0.42, 0.42), mat(BLUE), 10), coins = crowd(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 10), mat(GOLD), 30);
    const bs = [], cs = [], labels = [];
    for (let n = 1; n <= 4; n++) {
      for (let i = 0; i < n; i++) bs.push({ n: n, i: i, x: X(n), y: 0.2 + 0.22 + i * 0.44, z: 0.75 });
      for (let i = 0; i < 3 * n; i++) cs.push({ n: n, i: i, x: X(n), y: 0.2 + 0.125 + i * 0.25, z: -0.35 });
      labels.push(label(n + " → " + 3 * n, 0.34, X(n), top(n) + 0.4, -0.35));
    }
    const line = grower([X(0.35), top(0.35), -0.35], [X(4.45), top(4.45), -0.35], 0.04, PINK, { glow: true });
    const lf = label("y = 3x", 0.55, -1.5, 4.3, 0);
    g.add(boxes, coins, line, lf);
    labels.forEach(function (l) { g.add(l); });
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.95, 1);
      bs.forEach(function (b, j) {
        const a = 0.05 + 0.17 * (b.n - 1) + b.i * 0.01;
        put(boxes, j, b.x, b.y, b.z, st(k, a, a + 0.04) * out);
      });
      cs.forEach(function (c, j) {
        const a = 0.05 + 0.17 * (c.n - 1) + 0.05 + c.i * (0.07 / (3 * c.n)), e = st(k, a, a + 0.03);
        put(coins, j, c.x, c.y + (1 - e) * 1.5, c.z, Math.min(1, e * 3) * out);
      });
      done(boxes); done(coins);
      labels.forEach(function (l, i) { pop(l, seg(k, 0.19 + 0.17 * i, 0.22 + 0.17 * i) * out); });
      setGrow(line, st(k, 0.75, 0.87) * out);
      pop(lf, seg(k, 0.85, 0.9) * out);
    });
  },

  // ---------- 13 · Probability: a fair 4-colour spinner; relative frequencies settle at ¼ ----------
  "mb-probability": function () {
    const T = 14, N = 100, cols = [RED, BLUE, GOLD, GREEN], r = rng(1579), r2 = rng(77);
    const cnt = [[0, 0, 0, 0]], ang = [0];
    for (let i = 0; i < N; i++) {
      const j = Math.floor(r() * 4) % 4, c = cnt[i].slice();
      c[j]++; cnt.push(c);
      const target = (j + 0.15 + r2() * 0.7) * PI / 2;
      let a = ang[i] + (i < 4 ? 2 * PI : i < 20 ? PI : 0.6);
      a += (((target - a) % (2 * PI)) + 2 * PI) % (2 * PI);
      ang.push(a);
    }
    const g = group(cyl(0.08, 0.1, 2.4, STONE, -1.6, 1.2, -0.25), cyl(0.6, 0.7, 0.15, DARK, -1.6, 0.075, -0.25), box(3.0, 0.2, 0.9, DARK, 1.5, 0.1, 0));
    const wheel = group(torus(1.28, 0.06, WHITE));
    cols.forEach(function (c, j) {
      const geo = new THREE.CylinderGeometry(1.25, 1.25, 0.2, 6, 1, false, j * PI / 2, PI / 2);
      geo.rotateX(-PI / 2);
      wheel.add(new THREE.Mesh(geo, mat(c)));
    });
    const pointer = group(box(0.1, 1.0, 0.06, DARK, 0, 0.45, 0), cone(0.14, 0.3, DARK, 0, 1.05, 0, 4));
    pointer.position.z = 0.16;
    wheel.add(pointer, ball(0.14, WHITE, 0, 0, 0.2));
    wheel.position.set(-1.6, 2.45, 0);
    wheel.rotation.y = 0.3;
    const colGeo = new THREE.BoxGeometry(0.5, 1, 0.5);
    colGeo.translate(0, 0.5, 0);
    const columns = cols.map(function (c, j) { return at(new THREE.Mesh(colGeo, mat(c)), 0.45 + j * 0.7, 0.2, 0); });
    const theory = box(3.1, 0.04, 1.0, WHITE, 1.5, 1.2, 0, { glow: true, opacity: 0.55, key: "theory" });
    // probability scale 0 … 1 on the ground: the marker is the experimental probability of red
    const SX = function (p) { return -2.4 + 4.8 * p; };
    g.add(bar([SX(0), 0.12, 1.5], [SX(1), 0.12, 1.5], 0.05, WHITE));
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { g.add(box(0.05, p === 0.25 ? 0.6 : 0.28, 0.05, p === 0.25 ? GOLD : WHITE, SX(p), p === 0.25 ? 0.3 : 0.14, 1.5, p === 0.25 ? { glow: true } : null)); });
    const marker = gem(0.17, RED, SX(0), 0.5, 1.5, { glow: true });
    const ns = ["n = 4", "n = 20", "n = 100"].map(function (s) { return label(s, 0.45, 1.5, 4.1, 0); });
    g.add(wheel, theory, marker, label("¼", 0.38, -0.12, 1.25, 0.4), label("0", 0.34, SX(0), 0.75, 1.5), label("1", 0.34, SX(1), 0.75, 1.5));
    columns.forEach(function (c) { g.add(c); });
    ns.forEach(function (l) { g.add(l); });
    const h = [0, 0, 0, 0];
    let mx = 0;
    return story(g, function (t, dt) {
      const k = loop(t, T), d = dt || 0;
      const n = k < 0.34 ? 4 * seg(k, 0.04, 0.34) : k < 0.58 ? 4 + 16 * seg(k, 0.34, 0.58) : 20 + 80 * seg(k, 0.58, 0.86);
      const i = Math.min(N, Math.floor(n)), q = n - i, live = k < 0.96;
      pointer.rotation.z = -(i >= N ? ang[N] : lerp(ang[i], ang[i + 1], ez(q)));
      const f = Math.min(1, d * 9);
      columns.forEach(function (c, j) {
        const target = live && i > 0 ? Math.min(cnt[i][j] / i, 0.8) * 4 : 0;
        h[j] += (target - h[j]) * f;
        c.scale.y = Math.max(0.02, h[j]);
      });
      mx += ((live && i > 0 ? cnt[i][0] / i : 0) - mx) * f;
      marker.position.x = SX(mx);
      marker.rotation.y = t * 2;
      pop(ns[0], live && i >= 4 && i < 20 ? 1 : 0);
      pop(ns[1], live && i >= 20 && i < N ? 1 : 0);
      pop(ns[2], live && i >= N ? 1 : 0);
    });
  },

  // ---------- 14 · Translation, reflection, rotation and enlargement of an L-shape on a grid ----------
  "mb-transform": function () {
    const T = 16, U = 0.45, P = function (x, y, z) { return [x * U, 0.4 + y * U, z || 0]; };
    const HOME = [-4, 5], CELLS = [[0, 0], [0, 1], [0, 2], [1, 0]];
    const g = group(box(4.9, 4.9, 0.08, BOARD, 0, 2.65, -0.2), gridLines(-2.25, 2.25, 0.4, 4.9, U, -0.15), box(5.1, 0.2, 0.9, DARK, 0, 0.1, 0));
    const mk = function (color, depth, o) {
      const s = group();
      CELLS.forEach(function (c) { s.add(box(U * 0.94, U * 0.94, depth, color, (c[0] + 0.5) * U, (c[1] + 0.5) * U, 0, o)); });
      return s;
    };
    const ghost = mk(WHITE, 0.08, { opacity: 0.4, key: "ghost" });
    ghost.position.set(HOME[0] * U, 0.4 + HOME[1] * U, 0);
    const shape = mk(PINK, 0.24), pivot = group(shape);
    const pivots = [HOME, [0, 0], [0, 5], [-5, 9]];
    const move = arrow(P(-3.5, 4.6, 0.3), P(1, 1.4, 0.3), 0.035, GOLD, { glow: true });
    const mirror = box(0.04, 4.7, 1.9, TEAL, 0, 2.65, 0.78, { glow: true, opacity: 0.35, key: "mirror" });
    const mirrorEdge = bar(P(0, 0, 0), P(0, 10, 0), 0.03, TEAL, { glow: true });
    const centre = ball(0.11, GOLD, 0, 0, 0.2, { glow: true });
    const turn = label("90°", 0.4, P(1.6, 4.1)[0], P(1.6, 4.1)[1], 0.4);
    const rays = group(bar(P(-5, 9, 0.2), P(-3, 1, 0.2), 0.018, GOLD, { glow: true }), bar(P(-5, 9, 0.2), P(1, 1, 0.2), 0.018, GOLD, { glow: true }),
      bar(P(-5, 9, 0.2), P(-3, 7, 0.2), 0.018, GOLD, { glow: true }));
    const times = label("×2", 0.5, P(3.2, 8.6)[0], P(3.2, 8.6)[1], 0.4);
    g.add(ghost, pivot, move, mirror, mirrorEdge, centre, turn, rays, times);
    return story(g, function (t) {
      const k = loop(t, T) * 4, s = Math.floor(k) % 4, p = k - Math.floor(k);
      const e = st(p, 0.2, 0.7) * (1 - st(p, 0.92, 1)), pv = pivots[s], at0 = P(pv[0], pv[1]);
      pivot.position.set(at0[0], at0[1], 0);
      pivot.rotation.set(0, 0, 0);
      pivot.scale.set(1, 1, 1);
      shape.position.set((HOME[0] - pv[0]) * U, (HOME[1] - pv[1]) * U, 0);
      if (s === 0) { pivot.position.x += e * 5 * U; pivot.position.y -= e * 4 * U; pivot.position.z = Math.sin(e * PI) * 0.5; }
      else if (s === 1) pivot.rotation.y = PI * e;
      else if (s === 2) pivot.rotation.z = -PI / 2 * e;
      else pivot.scale.set(1 + e, 1 + e, 1);
      const show = seg(p, 0.04, 0.12) * (1 - seg(p, 0.94, 1)) > 0.5;
      move.visible = s === 0 && show;
      mirror.visible = mirrorEdge.visible = s === 1 && show;
      centre.visible = s >= 2 && show;
      if (s >= 2) { centre.position.set(at0[0], at0[1], 0.2); centre.scale.setScalar(1 + 0.25 * Math.sin(t * 6)); }
      pop(turn, s === 2 ? seg(p, 0.3, 0.4) * (1 - seg(p, 0.9, 0.95)) : 0);
      rays.visible = s === 3 && show;
      pop(times, s === 3 ? seg(p, 0.3, 0.4) * (1 - seg(p, 0.9, 0.95)) : 0);
    });
  },

  // ---------- 14 (Stage 8) · Bearings: three figures, measured clockwise from north ----------
  "mb-bearing": function () {
    const T = 15, bearings = [60, 135, 250], RAD = PI / 180;
    const dial = group(cyl(2.3, 2.3, 0.12, 0x1f3a5f, 0, 0, 0, 28));
    const rim = torus(2.3, 0.07, GOLD);
    rim.rotation.x = PI / 2;
    dial.add(rim);
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * RAD, tk = box(0.05, 0.05, i % 3 ? 0.2 : 0.36, WHITE, Math.sin(a) * 2.0, 0.09, -Math.cos(a) * 2.0);
      tk.rotation.y = -a;
      dial.add(tk);
    }
    dial.add(arrow([0, 0.14, 0], [0, 0.14, -2.0], 0.045, BLUE, { glow: true }), cone(0.16, 0.4, WHITE, 0, 0.32, 0, 6));
    const needle = group(arrow([0, 0.2, 0], [0, 0.2, -1.85], 0.045, RED, { glow: true }), gem(0.16, GOLD, 0, 0.42, -1.95, { glow: true }));
    const beads = crowd(new THREE.IcosahedronGeometry(0.055, 0), mat(ORANGE, { glow: true }), 72);
    const north = label("N", 0.42, 0, 0.3, -2.6, { color: "#1c5fa8" });
    const labels = bearings.map(function (b) {
      const a = b / 2 * RAD, s = (b < 100 ? "0" : "") + b + "°";
      return label(s, 0.42, Math.sin(a) * 1.45, 0.6, -Math.cos(a) * 1.45);
    });
    dial.add(needle, beads, north);
    labels.forEach(function (l) { dial.add(l); });
    dial.position.set(0, 2.7, 0);
    dial.rotation.x = 0.95;
    const g = group(cyl(1.2, 1.4, 0.25, DARK, 0, 0.125, 0, 10), cyl(0.18, 0.4, 2.6, STONE, 0, 1.4, 0, 8), dial);
    return story(g, function (t) {
      const k = loop(t, T) * 3, s = Math.floor(k) % 3, p = k - Math.floor(k);
      const out = 1 - st(p, 0.9, 1), th = bearings[s] * st(p, 0.1, 0.6) * out;
      needle.rotation.y = -th * RAD;
      for (let i = 0; i < 72; i++) {
        const a = (i + 0.5) * 5 * RAD;
        put(beads, i, Math.sin(a) * 1.0, 0.16, -Math.cos(a) * 1.0, (i + 0.5) * 5 <= th ? 1 : 0);
      }
      done(beads);
      labels.forEach(function (l, i) { pop(l, i === s ? seg(p, 0.6, 0.68) * (1 - seg(p, 0.88, 0.92)) : 0); });
      north.scale.set(north.userData.sx * (1 + 0.06 * Math.sin(t * 3)), north.userData.sy * (1 + 0.06 * Math.sin(t * 3)), 1);
    });
  },

  // ---------- 15 (Stage 7) · Area of a triangle = half a rectangle; volume of a cuboid in unit cubes ----------
  "mb-triangle-cuboid": function () {
    const T = 16, CUT = 0.42, B = 3.2, H = 2.4, X0 = -1.6, Y0 = 1.0;
    // scene A: two equal triangles make a rectangle
    const tri = [[0, 0], [B, 0], [0, H]];
    const t1 = at(slab(tri, 0.3, BLUE), X0, Y0, 0), t2 = at(slab(tri, 0.3, GOLD), -B / 2, -H / 2, 0), pivot = group(t2);
    pivot.position.set(X0 + B / 2, Y0 + H / 2, 0);
    const outline = group(bar([X0, Y0, 0.2], [X0 + B, Y0, 0.2], 0.03, WHITE, { glow: true }), bar([X0 + B, Y0, 0.2], [X0 + B, Y0 + H, 0.2], 0.03, WHITE, { glow: true }),
      bar([X0 + B, Y0 + H, 0.2], [X0, Y0 + H, 0.2], 0.03, WHITE, { glow: true }), bar([X0, Y0 + H, 0.2], [X0, Y0, 0.2], 0.03, WHITE, { glow: true }));
    const lRect = label("b × h", 0.5, 0, 4.1, 0), lHalf = label("½ × b × h", 0.5, 0, 4.1, 0);
    const sA = group(box(3.8, 0.2, 1.0, DARK, 0, 0.1, 0), cyl(0.07, 0.07, 0.8, STONE, -1.2, 0.6, -0.1), cyl(0.07, 0.07, 0.8, STONE, 1.2, 0.6, -0.1), t1, pivot, outline,
      label("b", 0.4, 0, 0.62, 0.5), label("h", 0.4, X0 - 0.4, Y0 + H / 2, 0.3), lRect, lHalf);
    // scene B: a 4 × 3 × 3 cuboid filled with unit cubes, layer by layer
    const S = 0.62, NX = 4, NZ = 3, NY = 3, cubes = crowd(new THREE.BoxGeometry(S * 0.92, S * 0.92, S * 0.92), mat(0xffffff, { key: "cubes" }), NX * NZ * NY), spots = [];
    for (let l = 0; l < NY; l++) for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      spots.push([(i - 1.5) * S, 0.2 + (l + 0.5) * S, (j - 1) * S]);
      tint(cubes, spots.length - 1, [BLUE, TEAL, GOLD][l]);
    }
    const sB = group(box(3.1, 0.2, 2.5, DARK, 0, 0.1, 0), cubes), hx = NX * S / 2, hz = NZ * S / 2, y1 = 0.2 + NY * S;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c, i, all) {
      const n = all[(i + 1) % 4];
      sB.add(bar([c[0] * hx, 0.2, c[1] * hz], [c[0] * hx, y1, c[1] * hz], 0.02, WHITE, { glow: true }), bar([c[0] * hx, y1, c[1] * hz], [n[0] * hx, y1, n[1] * hz], 0.02, WHITE, { glow: true }),
        bar([c[0] * hx, 0.2, c[1] * hz], [n[0] * hx, 0.2, n[1] * hz], 0.02, WHITE, { glow: true }));
    });
    const layers = [12, 24, 36].map(function (v, l) { return label(String(v), 0.36, hx + 0.45, 0.2 + (l + 0.5) * S, hz); });
    const lVol = label("4 × 3 × 3 = 36", 0.48, 0, 3.1, 0);
    layers.forEach(function (l) { sB.add(l); });
    sB.add(lVol);
    sB.rotation.y = -0.5;
    return story(group(sA, sB), function (t) {
      const k = loop(t, T), first = k < CUT;
      sA.visible = first; sB.visible = !first;
      if (first) {
        const a = k / CUT, out = 1 - seg(a, 0.95, 1);
        const lift = st(a, 0.08, 0.2) * (1 - st(a, 0.5, 0.6)) + st(a, 0.76, 0.84);
        pivot.rotation.z = PI * st(a, 0.2, 0.5);
        pivot.position.z = 0.03 + 0.6 * lift;
        pivot.visible = a > 0.06;
        outline.visible = a > 0.6 && a < 0.95;
        pop(lRect, seg(a, 0.6, 0.66) * (1 - seg(a, 0.76, 0.8)));
        pop(lHalf, seg(a, 0.82, 0.88) * out);
      } else {
        const b = (k - CUT) / (1 - CUT), out = 1 - seg(b, 0.95, 1), n = spots.length * seg(b, 0.05, 0.72);
        spots.forEach(function (p, i) {
          const v = st(n - i, 0, 1);
          put(cubes, i, p[0], p[1] + (1 - v) * 1.6, p[2], Math.min(1, v * 2.5) * out);
        });
        done(cubes);
        layers.forEach(function (l, i) { pop(l, seg(n, 12 * (i + 1) - 0.5, 12 * (i + 1)) * out); });
        pop(lVol, seg(b, 0.78, 0.84) * out);
      }
    });
  },

  // ---------- 15 (Stage 8) · Parallelogram → rectangle by cut-and-move; prism = cross-section × length ----------
  "mb-parallelogram-prism": function () {
    const T = 16, CUT = 0.42, B = 3, H = 2.2, S = 1, X0 = -2, Y0 = 1.0;
    // scene A: cut the triangle off one end and move it to the other
    const piece = at(slab([[0, 0], [S, 0], [S, H]], 0.3, GOLD), X0, Y0, 0);
    const rest = at(slab([[S, 0], [B, 0], [B + S, H], [S, H]], 0.3, BLUE), X0, Y0, 0);
    const cut = grower([X0 + S, Y0, 0.2], [X0 + S, Y0 + H, 0.2], 0.03, RED, { glow: true });
    const xa = X0 + S, xb = X0 + S + B, outline = group(bar([xa, Y0, 0.2], [xb, Y0, 0.2], 0.03, WHITE, { glow: true }), bar([xb, Y0, 0.2], [xb, Y0 + H, 0.2], 0.03, WHITE, { glow: true }),
      bar([xb, Y0 + H, 0.2], [xa, Y0 + H, 0.2], 0.03, WHITE, { glow: true }), bar([xa, Y0 + H, 0.2], [xa, Y0, 0.2], 0.03, WHITE, { glow: true }));
    const lArea = label("b × h", 0.5, 0.5, 4.0, 0);
    const sA = group(box(4.6, 0.2, 1.0, DARK, 0, 0.1, 0), cyl(0.07, 0.07, 0.8, STONE, -0.6, 0.6, -0.1), cyl(0.07, 0.07, 0.8, STONE, 1.4, 0.6, -0.1), rest, piece, cut, outline,
      label("b", 0.4, X0 + S + (B - S) / 2, 0.62, 0.5), label("h", 0.4, X0 + S - 0.35, Y0 + H / 2, 0.45, { color: "#b02a20" }), lArea);
    // scene B: the triangular cross-section sweeps along the length
    const L = 3.4, tri = [[-1.1, 0], [1.1, 0], [-0.3, 2.1]];
    const bodyShape = new THREE.Shape();
    tri.forEach(function (p, i) { if (i) bodyShape.lineTo(p[0], p[1]); else bodyShape.moveTo(p[0], p[1]); });
    bodyShape.closePath();
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(bodyShape, { depth: 1, bevelEnabled: false }), mat(BLUE));
    const front = at(slab(tri, 0.06, GOLD, { glow: true }), 0, 0, -0.04), lead = slab(tri, 0.06, PINK, { glow: true });
    const edge = grower([-0.3, 2.25, 0], [-0.3, 2.25, L], 0.03, WHITE, { glow: true });
    const lA = label("A", 0.45, -0.1, 0.8, -0.45, { color: "#8a5a00" }), lL = label("L", 0.42, -0.3, 2.65, L / 2), lV = label("V = A × L", 0.52, 0, 3.6, L / 2);
    const prism = group(body, front, lead, edge, lA, lL, lV);
    prism.position.set(-1.3, 0.2, 1.0);
    prism.rotation.y = 2.29;
    const sB = group(box(4.8, 0.2, 4.2, DARK, 0, 0.1, 0), prism);
    return story(group(sA, sB), function (t) {
      const k = loop(t, T), first = k < CUT;
      sA.visible = first; sB.visible = !first;
      if (first) {
        const a = k / CUT, out = 1 - seg(a, 0.95, 1);
        setGrow(cut, st(a, 0.05, 0.15) * (1 - seg(a, 0.3, 0.34)));
        piece.position.set(X0 + B * st(a, 0.28, 0.55), Y0, 0.6 * st(a, 0.18, 0.28) * (1 - st(a, 0.55, 0.65)));
        outline.visible = a > 0.66 && a < 0.95;
        pop(lArea, seg(a, 0.68, 0.75) * out);
      } else {
        const b = (k - CUT) / (1 - CUT), out = 1 - seg(b, 0.95, 1), e = st(b, 0.18, 0.62);
        size(front, st(b, 0.02, 0.1));
        pop(lA, seg(b, 0.08, 0.14) * out);
        body.visible = lead.visible = b > 0.17;
        body.scale.z = Math.max(0.01, L * e);
        lead.position.z = L * e + 0.04;
        setGrow(edge, e * (b > 0.17 ? 1 : 0));
        pop(lL, seg(b, 0.62, 0.68) * out);
        pop(lV, seg(b, 0.74, 0.8) * out);
      }
    });
  },

  // ---------- 16 (Stage 7) · The same 20 answers as a bar chart and as a pie chart (18° each) ----------
  "mb-charts": function () {
    const T = 15, data = [8, 6, 4, 2], cols = [BLUE, RED, GOLD, GREEN], S = 0.36, STEP = 2 * PI / 20;
    const g = group(box(2.7, 0.3, 0.9, DARK, -1.8, 0.15, 0), bar([-3.05, 0.3, -0.3], [-3.05, 3.5, -0.3], 0.03, WHITE),
      cyl(0.08, 0.1, 2.2, STONE, 1.5, 1.1, -0.35), cyl(0.6, 0.7, 0.15, DARK, 1.5, 0.075, -0.35));
    const cubes = crowd(new THREE.BoxGeometry(S * 0.9, S * 0.9, S * 0.9), mat(0xffffff, { key: "cubes" }), 20), spots = [];
    const pie = group(torus(1.4, 0.05, WHITE)), wedges = [], nums = [];
    pie.position.set(1.5, 2.3, 0);
    pie.rotation.y = -0.3;
    const wgeo = new THREE.CylinderGeometry(1.35, 1.35, 0.3, 2, 1, false, 0, STEP);
    wgeo.rotateX(-PI / 2);
    data.forEach(function (v, j) {
      for (let i = 0; i < v; i++) {
        const w = new THREE.Mesh(wgeo, mat(cols[j]));
        w.rotation.z = -spots.length * STEP;
        pie.add(w); wedges.push(w);
        tint(cubes, spots.length, cols[j]);
        spots.push([-2.7 + j * 0.6, 0.3 + (i + 0.5) * S, 0]);
      }
      nums.push(label(String(v), 0.36, -2.7 + j * 0.6, 0.3 + v * S + 0.3, 0));
    });
    const lStep = label("360° ÷ 20 = 18°", 0.42, 1.3, 4.25, 0), lBig = label("8 × 18° = 144°", 0.36, 1.5, 0.55, 0.6, { color: "#1c5fa8" });
    g.add(cubes, pie, lStep, lBig);
    nums.forEach(function (l) { g.add(l); });
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.95, 1), n1 = 20 * seg(k, 0.04, 0.4), n2 = 20 * seg(k, 0.48, 0.86);
      spots.forEach(function (p, i) {
        const v = st(n1 - i, 0, 1), w = clamp(n2 - i), pulse = 1 + 0.35 * Math.sin(w * PI);
        put(cubes, i, p[0], p[1] + (1 - v) * 1.5, p[2], Math.min(1, v * 2.5) * out * pulse);
        size(wedges[i], ez(w) * out);
      });
      done(cubes);
      let sum = 0;
      nums.forEach(function (l, j) { sum += data[j]; pop(l, seg(n1, sum - 0.5, sum) * out); });
      pop(lStep, seg(k, 0.42, 0.48) * out);
      pop(lBig, seg(k, 0.64, 0.7) * out);
    });
  },

  // ---------- 16 (Stage 8) · Time series: two sets of readings plotted in time order and joined ----------
  "mb-time-series": function () {
    const T = 14, series = [{ v: [3, 4, 4, 6, 5, 7, 8, 9], c: ORANGE, z: 0.4 }, { v: [8, 7, 7, 5, 6, 4, 4, 3], c: TEAL, z: -0.35 }];
    const X = function (i) { return -2.45 + i * 0.7; }, Y = function (v) { return 0.4 + v * 0.38; };
    const g = group(box(5.7, 0.2, 2.3, DARK, 0, 0.1, 0.1), box(5.7, 4.1, 0.06, BOARD, 0, 2.25, -0.95), arrow([-2.75, 0.26, 1.05], [2.95, 0.26, 1.05], 0.035, WHITE));
    for (let v = 0; v <= 10; v += 2) g.add(bar([-2.8, Y(v), -0.9], [2.8, Y(v), -0.9], 0.012, GRID));
    for (let i = 0; i < 8; i++) g.add(box(0.05, 0.12, 0.05, WHITE, X(i), 0.26, 1.05));
    const parts = [];
    series.forEach(function (s) {
      s.v.forEach(function (v, i) {
        const dot = ball(0.12, s.c, X(i), Y(v), s.z, { glow: true }), pole = grower([X(i), 0.2, s.z], [X(i), Y(v), s.z], 0.014, GRID);
        const link = i < 7 ? grower([X(i), Y(v), s.z], [X(i + 1), Y(s.v[i + 1]), s.z], 0.04, s.c, { glow: true }) : null;
        g.add(dot, pole);
        if (link) g.add(link);
        parts.push({ i: i, dot: dot, pole: pole, link: link });
      });
    });
    const up = label("↗", 0.5, 2.85, Y(9) + 0.45, 0.4, { color: "#b05a00" }), down = label("↘", 0.5, 2.85, Y(3) + 0.45, -0.35, { color: "#0b6e68" });
    const scan = box(0.03, 3.9, 1.6, WHITE, 0, 2.2, 0, { glow: true, opacity: 0.3, key: "scan" });
    g.add(up, down, scan, label("t", 0.4, 2.95, 0.7, 1.05));
    return story(g, function (t) {
      const k = loop(t, T), out = 1 - seg(k, 0.95, 1);
      parts.forEach(function (q) {
        const a = 0.05 + 0.09 * q.i;
        setGrow(q.pole, st(k, a, a + 0.04) * out);
        size(q.dot, st(k, a + 0.02, a + 0.05) * out * (1 + 0.12 * Math.sin(t * 4 + q.i)));
        if (q.link) setGrow(q.link, st(k, a + 0.05, a + 0.09) * out);
      });
      const sweep = seg(k, 0.05, 0.73);
      scan.visible = sweep > 0 && sweep < 1;
      scan.position.x = lerp(X(0), X(7), sweep);
      pop(up, seg(k, 0.76, 0.82) * out);
      pop(down, seg(k, 0.8, 0.86) * out);
    });
  }
};

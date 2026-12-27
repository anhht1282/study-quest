// Film "How do you draw a circuit?" - Science 7, topic 9.2 Electrical circuits: symbols and circuit diagrams.
// Exports ink() and symbol(): circuit symbols that are drawn line by line on paper.
import { THREE, V, clamp, lerp, seg, lin, real, mesh, sphere, cyl, std, bench, label, LOOKS } from "./core.js";
import { rbox, lathe, brassM, steelM, blackM, plastic, picture, terminal, cell, cellBox, knifeSwitch, wire, room } from "./lab-emag.js";
import { lamp, meter } from "./ammeter.js";

LOOKS.s792Paper = `float n = vn(q * 60.), f = vn(q * 7.); hgt = .0008 * n; tint = vec3(.965 + .03 * n + .02 * f);`;
const RED = "#c8322b", BLACK = "#24282d", W = 0.036;

// ------------------------------------------------------------------ circuit symbols as pen strokes: { p: [[x, y], ...], w: width }
const curve = (cx, cy, r, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, k) => { const a = lerp(a0, a1, k / n); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const PI = Math.PI, SYM = {
  cell: () => [{ p: [[-0.5, 0], [-0.07, 0]] }, { p: [[-0.07, 0.15], [-0.07, -0.15]], w: 0.075 }, { p: [[0.07, 0.31], [0.07, -0.31]] }, { p: [[0.07, 0], [0.5, 0]] }],
  lamp: () => { const r = 0.25, d = r * 0.7071; return [{ p: [[-0.5, 0], [-r, 0]] }, { p: curve(0, 0, r, PI, -PI) }, { p: [[-d, d], [d, -d]] }, { p: [[d, d], [-d, -d]] }, { p: [[r, 0], [0.5, 0]] }]; },
  ammeter: () => { const r = 0.25; return [{ p: [[-0.5, 0], [-r, 0]] }, { p: curve(0, 0, r, PI, -PI) }, { p: [[-0.1, -0.13], [0, 0.14], [0.1, -0.13]] }, { p: [[-0.062, -0.035], [0.062, -0.035]] }, { p: [[r, 0], [0.5, 0]] }]; },
  base: () => [{ p: [[-0.5, 0], [-0.26, 0]] }, { p: curve(-0.215, 0, 0.045, PI, -PI, 20) }, { p: curve(0.215, 0, 0.045, PI, -PI, 20) }, { p: [[0.26, 0], [0.5, 0]] }],
  open: () => [{ p: [[-0.175, 0.02], [0.2, 0.2]] }], closed: () => [{ p: [[-0.17, 0.015], [0.215, 0.06]] }],
  switch: () => { const b = SYM.base(); return [b[0], b[1], ...SYM.open(), b[2], b[3]]; },
  buzzer: () => { const c = -0.37, r = 0.28, h = Math.sqrt(r * r - 0.0144) + c; return [{ p: [[-0.5, 0], [-0.12, 0], [-0.12, h]] }, { p: curve(0, c, r, PI, 0) }, { p: [[r, c], [-r, c]] }, { p: [[0.12, h], [0.12, 0], [0.5, 0]] }]; }
};
/** strokes of a symbol at x, y, k times as big */
export const symbol = (name, x = 0, y = 0, k = 1) => SYM[name]().map((s) => ({ p: s.p.map((q) => [x + q[0] * k, y + q[1] * k]), w: (s.w || W) }));
export const line = (...p) => [{ p, w: W }];
/** ink on paper. groups: [[name, strokes], ...]. show(0..1) draws it in order; at(u) = where the pen is { x, y, lift }; mark[name] = [from, to] */
export function ink(parent, groups, color = "#15181c") {
  const pos = [], ends = [], way = [], mark = {}; let L = 0, last = null; const AIR = 0.22;
  groups.forEach(([name, strokes], gi) => { const a = L; strokes.forEach(({ p, w }) => {
    if (last && Math.hypot(p[0][0] - last[0], p[0][1] - last[1]) > 0.01) { way.push([L, ...last, 0], [L + AIR / 2, (last[0] + p[0][0]) / 2, (last[1] + p[0][1]) / 2, 1]); L += AIR; }
    for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i], d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d, n = Math.max(1, Math.ceil(d / 0.05)); way.push([L, x0, y0, 0]);
      for (let k = 0; k < n; k++) { const e0 = k ? 0 : w / 2, e1 = k === n - 1 ? w / 2 : 0, a0 = d * k / n - e0, a1 = d * (k + 1) / n + e1, nx = -uy * w / 2, ny = ux * w / 2, A = [x0 + ux * a0, y0 + uy * a0], B = [x0 + ux * a1, y0 + uy * a1]; pos.push(A[0] - nx, A[1] - ny, 0, B[0] - nx, B[1] - ny, 0, B[0] + nx, B[1] + ny, 0, A[0] - nx, A[1] - ny, 0, B[0] + nx, B[1] + ny, 0, A[0] + nx, A[1] + ny, 0); ends.push(L + d * (k + 1) / n); }
      L += d; way.push([L, x1, y1, 0]); } last = p[p.length - 1]; }); mark[name + (mark[name] ? gi : "")] = [a, L]; });
  for (const k in mark) mark[k] = mark[k].map((v) => v / L);
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.computeVertexNormals(); const m = mesh(G, new THREE.MeshStandardMaterial({ color, roughness: 0.8, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), parent, 0, 0, 0.004); m.castShadow = false;
  return { mesh: m, mark, show(u) { m.visible = u > 0; let a = 0, b = ends.length; const l = u * L + 1e-6; while (a < b) { const c = (a + b) >> 1; if (ends[c] <= l) a = c + 1; else b = c; } G.setDrawRange(0, a * 6); },
    at(u) { const l = clamp(u) * L; let i = 1; while (i < way.length - 1 && way[i][0] < l) i++; const a = way[i - 1], b = way[i], q = clamp((l - a[0]) / Math.max(1e-6, b[0] - a[0])); return { x: lerp(a[1], b[1], q), y: lerp(a[2], b[2], q), lift: lerp(a[3], b[3], q) }; } };
}
/** a sheet of white card; the drawing goes on it in x, y (centre 0, 0) */
function card(parent, w, h, x, y, z, tilt) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.x = tilt; parent.add(g); mesh(rbox(w, h, 0.03, 0.05, 0.006), real("s792Paper", "#fbfaf4", { roughness: 0.85 }), g, 0, 0, -0.017); return g;
}
const ring = (parent, r, x, z, sx = 1) => { const m = mesh(new THREE.TorusGeometry(r, 0.035, 12, 72), new THREE.MeshBasicMaterial({ color: "#ffcf33", transparent: true, toneMapped: false }), parent, x, 0.03, z); m.rotation.x = -PI / 2; m.scale.x = sx; m.castShadow = false; return m; };
const glow = (m, a) => { m.visible = a > 0.01; m.material.opacity = a; };

// ------------------------------------------------------------------ buzzer, and rings that stand for sound
function buzzer(parent, x, z, k = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); parent.add(g); mesh(rbox(1.15, 0.1, 0.9, 0.08, 0.03), real("wood", "#7a4a2b", { roughness: 0.35, clearcoat: 0.5 }), g, 0, 0.05, 0);
  const b = mesh(lathe([[0, 0.1], [0.37, 0.1], [0.38, 0.12], [0.38, 0.42], [0.36, 0.46], [0.31, 0.47], [0.3, 0.45], [0.1, 0.45], [0.085, 0.44], [0.08, 0.3], [0, 0.3]], 64), blackM("#1a1c1f"), g); for (const r of [0.24, 0.17]) { const t = mesh(new THREE.TorusGeometry(r, 0.008, 8, 60), blackM("#33373c"), g, 0, 0.452, 0); t.rotation.x = PI / 2; }
  terminal(g, -0.47, 0.1, 0, 0.8); terminal(g, 0.47, 0.1, 0, 0.8); return { g, body: b, a: V(x - 0.47 * k, 0.21 * k, z), b: V(x + 0.47 * k, 0.21 * k, z) };
}
function sound(parent, p, n = 5, size = 1) {
  const R = Array.from({ length: n }, () => { const r = new THREE.Mesh(new THREE.RingGeometry(0.95, 1, 80), new THREE.MeshBasicMaterial({ color: "#ffe08a", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); r.position.copy(p); r.renderOrder = 9; parent.add(r); return r; });
  return (t, cam, on = 1) => R.forEach((r, k) => { const u = ((t * 0.7 + k / n) % 1 + 1) % 1; r.visible = on > 0.01 && t > (1 - k / n) / 0.7 * 0; r.quaternion.copy(cam.quaternion); r.scale.setScalar(size * (0.25 + 0.95 * u)); r.material.opacity = 0.85 * on * (1 - u) * clamp(u * 6); });
}
function pen(parent) { // black fineliner, point at the origin, body along +y
  const g = new THREE.Group(); parent.add(g); mesh(lathe([[0, 0], [0.012, 0.004], [0.014, 0.1], [0.04, 0.12], [0.045, 0.22], [0.075, 0.4], [0.1, 0.62]], 28), steelM(), g); mesh(lathe([[0.1, 0.62], [0.108, 0.64], [0.108, 1.3], [0.115, 1.32], [0.115, 7.6], [0, 7.62]], 32), plastic("#22262b"), g); mesh(lathe([[0.1155, 1.5], [0.118, 1.51], [0.118, 1.75], [0.1155, 1.76]], 32), plastic("#e9b32a"), g); return g;
}
const TMP = V(0, 0, 0), QA = new THREE.Quaternion(), LEAN = V(0.62, 0.95, -0.32).normalize();
function penAt(p, paper, a, off = 0) { p.visible = true; paper.updateWorldMatrix(true, false); TMP.set(a.x, a.y, 0.012 + 0.14 * a.lift); paper.localToWorld(TMP); p.position.copy(TMP).addScaledVector(LEAN, off); p.quaternion.copy(QA.setFromUnitVectors(V(0, 1, 0), LEAN)); }

// ------------------------------------------------------------------ five components, each with its symbol
const ROW = {}, GAP = 4.2, NAMES = ["cell", "switch", "lamp", "buzzer", "ammeter"];
function buildRow(scene) {
  const g = ROW.g = new THREE.Group(); scene.add(g); const z = -0.95, H = 0.4, up = new THREE.Group(); up.position.y = H; g.add(up); const bx = cellBox(up, 0, z); bx.g.scale.setScalar(1.25); const sw = knifeSwitch(up, GAP, z); sw.g.scale.setScalar(1.2); sw.set(0); ROW.lamp = lamp(up, 2 * GAP, z); const bz = buzzer(up, 3 * GAP, z, 1.45); ROW.meter = meter(up, 4 * GAP, z - 0.1, { max: 2, big: 0.5, small: 5, dec: 1 }); ROW.snd = sound(up, V(3 * GAP, 0.72, z), 5, 1.1); ROW.bz = bz;
  NAMES.forEach((n, k) => mesh(rbox(2.7, H, 1.5, 0.05, 0.03), real("wood", "#5b3a26", { roughness: 0.45, clearcoat: 0.3 }), g, k * GAP, H / 2, z - 0.05));
  ROW.cards = NAMES.map((n, k) => { const c = card(g, 2.6, 1.25, k * GAP, 0.33, 0.92, -PI / 2 + 0.5); mesh(rbox(1.6, 0.36, 0.2, 0.04, 0.02), real("wood", "#a8743f", { roughness: 0.5 }), g, k * GAP, 0.18, 0.66); c.userData.ink = ink(c, [[n, symbol(n, 0, n === "buzzer" ? 0.32 : 0, 1.65)]]); return c; });
}

// ------------------------------------------------------------------ a real circuit and its diagram
const D = {}, KY = 1.0;
const loop = (top1, top2, bottom, x = 1.75, y = KY) => [[bottom, symbol(bottom, 0, -y)], ["w1", line([0.5, -y], [x, -y], [x, y], [1.3, y])], [top2, symbol(top2, 0.8, y)], ["w2", line([0.3, y], [-0.3, y])], [top1, symbol(top1, -0.8, y)], ["w3", line([-1.3, y], [-x, y], [-x, -y], [-0.5, -y])]];
function buildDraw(scene) {
  const g = D.g = new THREE.Group(); scene.add(g); const c = D.c = new THREE.Group(); c.position.set(-2.55, 0, -0.1); c.scale.setScalar(0.86); g.add(c);
  D.box = cellBox(c, 0.1, 1.35); D.sw = knifeSwitch(c, 1.35, -1.0); D.lamp = lamp(c, -1.55, -0.95); const R = D.box.plus, L = D.box.minus;
  D.w = [wire(c, RED, 0.04, 140).path([R, V(1.45, 0.14, 1.5), V(2.25, 0.05, 1.45), V(2.75, 0.06, 0.9), V(2.3, 0.1, 0.35), V(1.85, 0.16, 0.7), V(2.25, 0.05, 1.1), V(2.95, 0.05, 0.6), V(3.0, 0.16, -0.5), V(2.5, 0.36, -0.95), D.sw.b]), wire(c, BLACK).path([D.sw.a, V(0.3, 0.32, -0.95), V(-0.05, 0.08, -0.5), V(-0.5, 0.06, -0.35), V(-0.85, 0.26, -0.85), D.lamp.b]), wire(c, BLACK).path([D.lamp.a, V(-2.35, 0.24, -0.9), V(-3.0, 0.05, -0.3), V(-2.3, 0.05, 0.35), V(-2.75, 0.05, 1.05), V(-1.8, 0.1, 1.55), L])];
  D.w.forEach((w) => { w.mesh.material.emissive = new THREE.Color("#ffb400"); w.mesh.material.emissiveIntensity = 0; });
  D.r = { cell: ring(c, 0.75, 0.1, 1.35, 1.6), switch: ring(c, 0.72, 1.35, -1.0, 1.5), lamp: ring(c, 0.72, -1.55, -0.95) }; D.paper = card(g, 4.4, 3.1, 2.65, 0.035, 0.1, -PI / 2); D.ink = ink(D.paper, loop("lamp", "switch", "cell"));
}
function poseDraw(u, lit) { // u: how much is drawn
  D.ink.show(u); const M = D.ink.mark, on = (n) => (u > 0 && u < 1 ? seg(u, M[n][0] - 0.02, M[n][0] + 0.01) * (1 - seg(u, M[n][1], M[n][1] + 0.03)) : 0); for (const n in D.r) glow(D.r[n], on(n)); D.w.forEach((w, k) => { w.mesh.material.emissiveIntensity = 0.55 * on("w" + (k + 1)); }); D.sw.set(lit); D.lamp.set(0.5 * lit);
}

// ------------------------------------------------------------------ smoke alarm with part of its cover cut away
const A = {};
function buildAlarm(scene) {
  const g = A.g = new THREE.Group(); scene.add(g); const a = new THREE.Group(); a.position.set(-1.9, 0, 0.1); g.add(a); const white = new THREE.MeshPhysicalMaterial({ color: "#f1f0ea", roughness: 0.42, clearcoat: 0.25, side: THREE.DoubleSide }), cut = 1.3;
  const part = (p, m) => mesh(new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), 90, cut, PI * 2 - 2 * cut), m, a);
  mesh(lathe([[0, 0], [1.62, 0], [1.66, 0.03], [1.66, 0.12], [1.62, 0.15], [0, 0.15]], 90), white, a); part([[1.52, 0.14], [1.6, 0.14], [1.6, 0.34], [1.54, 0.56], [1.36, 0.72], [1.05, 0.8], [0.46, 0.84], [0.46, 0.78], [1.03, 0.74], [1.32, 0.66], [1.48, 0.52], [1.52, 0.34], [1.52, 0.14]], white);
  for (let k = 0; k < 40; k++) { const f = cut + 0.12 + k / 39 * (PI * 2 - 2 * cut - 0.24), s = mesh(rbox(0.055, 0.17, 0.05, 0.025, 0.008), blackM("#2a2d31"), a, Math.sin(f) * 1.583, 0.42, Math.cos(f) * 1.583); s.rotation.y = f; s.rotation.x = -0.2; s.rotation.order = "YXZ"; }
  mesh(lathe([[0, 0.15], [1.46, 0.15], [1.46, 0.19], [0, 0.19]], 80), std("#1f6b46", { roughness: 0.45 }), a); const post = blackM("#2a2d31"); mesh(cyl(0.2, 0.22, 0.34, 32), post, a, 0, 0.36, 0); mesh(lathe([[0.36, 0.78], [0.47, 0.78], [0.47, 0.85], [0.44, 0.87], [0.36, 0.87]], 60), white, a);
  A.btn = mesh(lathe([[0, 0.55], [0.34, 0.55], [0.345, 0.86], [0.31, 0.91], [0, 0.93]], 48), plastic("#d8443c"), a); const tx = label("TEST", { w: 0.5, h: 0.2, size: 0.86, bg: null, color: "#ffffff" }); tx.rotation.x = -PI / 2; tx.position.set(0, 0.938, 0); A.btn.add(tx);
  const ce = cell(a, -0.48, 0.42, 1.02); ce.rotation.set(0.35, 0.36, 0, "YXZ"); for (const s of [-1, 1]) { const b = mesh(rbox(0.05, 0.36, 0.34, 0.03, 0.012), blackM(), a, -0.48 + s * 0.7 * Math.cos(0.36), 0.35, 1.02 - s * 0.7 * Math.sin(0.36)); b.rotation.y = 0.36; }
  mesh(lathe([[0, 0.19], [0.36, 0.19], [0.37, 0.21], [0.37, 0.46], [0.34, 0.5], [0.09, 0.5], [0.075, 0.48], [0.07, 0.34], [0, 0.34]], 56), blackM("#1a1c1f"), a, 0.78, 0, 0.82); A.led = mesh(sphere(0.05, 20, 14), std("#ff3a2a", { emissive: "#ff2a10", emissiveIntensity: 0 }), a, 0.62, 0.81, -0.5);
  const wr = (c, p) => wire(a, c, 0.028, 40).path(p.map((q) => V(...q))); wr(RED, [[0.16, 0.34, 0.66], [0.3, 0.24, 0.5], [0.2, 0.3, 0.2]]); wr(BLACK, [[-0.2, 0.34, 0.1], [0.2, 0.25, 0.32], [0.6, 0.23, 0.42], [0.72, 0.26, 0.5]]); wr(BLACK, [[-1.12, 0.36, 1.24], [-0.6, 0.21, 1.42], [0.3, 0.21, 1.4], [0.68, 0.24, 1.18]]);
  A.snd = sound(g, V(-1.9 + 0.78, 0.55, 0.92), 6, 1.5); A.snd2 = null; A.paper = card(g, 4.0, 2.9, 2.35, 0.72, -0.25, -0.95); const st = mesh(rbox(2.4, 1.0, 0.3, 0.05, 0.02), real("wood", "#a8743f", { roughness: 0.5 }), g, 2.35, 0.5, -0.95); st.rotation.x = 0;
  const G = loop("base", "buzzer", "cell", 1.65, 0.86); A.ink = ink(A.paper, G); A.open = ink(A.paper, [["l", symbol("open", -0.8, 0.86)]]); A.shut = ink(A.paper, [["l", symbol("closed", -0.8, 0.86)]], "#d8362f"); [A.ink, A.open, A.shut].forEach((i) => i.show(1));
}

// ------------------------------------------------------------------ quiz: one diagram, two real circuits
const Q = {};
function buildQuiz(scene) {
  const g = Q.g = new THREE.Group(); scene.add(g); const S = 0.92; Q.two = [-1, 1].map((s) => {
    const c = new THREE.Group(); c.position.set(s * 2.35, 0, 0.35); c.scale.setScalar(S); g.add(c); const b = cellBox(c, 0, 1.15), l = lamp(c, -0.95, -0.55); l.set(0.42); let a, d;
    if (s < 0) { const z = buzzer(c, 0.85, -0.5, 1.15); a = z.a; d = z.b; } else { const m = meter(c, 0.95, -0.95, { max: 2, big: 0.5, small: 5, dec: 1 }); m.g.scale.setScalar(0.82); m.set(1.2); a = V(0.95 - 0.41, 0.49, -0.95 + 0.377); d = V(0.95 + 0.41, 0.49, -0.95 + 0.377); }
    wire(c, BLACK).path([b.minus, V(-1.45, 0.14, 1.2), V(-1.95, 0.05, 0.7), V(-1.9, 0.1, -0.2), V(-1.6, 0.24, -0.5), l.a]); wire(c, BLACK).path([l.b, V(-0.3, 0.24, -0.42), V(0.0, 0.2, -0.3), V(a.x - 0.2, a.y + 0.05, a.z + 0.12), a]); wire(c, RED).path([d, V(d.x + 0.25, d.y + 0.05, d.z + 0.15), V(1.95, 0.1, 0.3), V(1.75, 0.05, 1.0), V(1.4, 0.14, 1.2), b.plus]);
    const n = label(s < 0 ? "1" : "2", { w: 0.5, h: 0.5, size: 0.84, round: 0.5, bg: "#ffd43b" }); n.position.set(s * 4.35 - (s > 0 ? 0.1 : -0.1), 0.62, 0.2); g.add(n); return { c, n, r: ring(c, 1.72, 0, 0.2, 1.22) };
  });
  Q.paper = card(g, 3.7, 2.25, 0, 1.98, -2.6, -0.12); Q.ink = ink(Q.paper, loop("lamp", "ammeter", "cell", 1.5, 0.68)); mesh(rbox(3.9, 0.9, 0.12, 0.04, 0.02), real("wood", "#a8743f", { roughness: 0.5 }), g, 0, 0.45, -2.45); mesh(rbox(3.9, 0.14, 0.4, 0.04, 0.02), real("wood", "#a8743f", { roughness: 0.5 }), g, 0, 0.88, -2.35);
  Q.mark = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.028, 12, 60), new THREE.MeshBasicMaterial({ color: "#ffab1f", transparent: true, toneMapped: false })); Q.mark.position.set(0.8, 0.68, 0.03); Q.paper.add(Q.mark);
}

const T0 = [0.2, 3.9, 7.5, 11.0, 14.4], stop = (k) => [k * GAP + 0.1, 3.8 + (k === 4 ? 0.25 : 0), 5.9 + (k === 4 ? 0.4 : 0)], look = (k) => [k * GAP, k === 4 ? 0.98 : 0.85, 0.2], hold = [];
T0.forEach((a, k) => { hold.push([k ? a : 0, stop(k), look(k)]); hold.push([k < 4 ? T0[k + 1] - 0.9 : 18, k < 4 ? stop(k) : [k * GAP - 0.2, 4.05, 6.3], look(k)]); });
export default {
  id: "s7-9-2", book: "s7", sec: "9.2", poster: 2, title: { en: "How do you draw a circuit?", vi: "Vẽ một mạch điện như thế nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "Real wires are curved and messy. How can you draw this circuit quickly?", vi: "Mạch thật có dây cong, dây rối, vẽ giống hệt thì rất lâu. Làm sao vẽ nhanh mà ai cũng hiểu?", caps: [[0.8, 8, "How do you <b>draw</b> this circuit?"]],
      cam: [[0, [-3.4, 3.0, 5.0], [-2.5, 0.35, 0]], [4.4, [-2.4, 3.6, 5.4], [-2.3, 0.3, 0.05]], [8, [0.0, 7.6, 8.3], [-0.05, 0.0, -0.1]]] },
    { name: "Symbols", dur: 18, flow: true, en: "Each part has its own symbol, and it is the same in every country. Here are the cell, the switch, the lamp, the buzzer and the ammeter.", vi: "Mỗi linh kiện có một kí hiệu chuẩn, nước nào cũng vẽ như nhau: pin, công tắc (đang mở), bóng đèn, chuông (buzzer), ampe kế.", caps: [[0.5, 3.6, "<b>Cell</b>: the long line is positive (+)."], [4.4, 7.2, "<b>Switch</b>, open"], [8.0, 10.7, "<b>Lamp</b>: a cross in a circle"], [11.5, 14.1, "<b>Buzzer</b>: it makes a sound."], [14.9, 18, "<b>Ammeter</b>: it measures current."]],
      cam: hold },
    { name: "Diagram", dur: 16, flow: true, en: "Start with the cell and go around the circuit, one part at a time. Draw the wires as straight lines, with no gaps. This is a circuit diagram.", vi: "Vẽ lần lượt từng phần, đi một vòng quanh mạch. Dây vẽ bằng đường thẳng, nối liền, không vẽ xuyên qua linh kiện.", caps: [[0.6, 4.4, "Start with the <b>cell</b>."], [4.8, 11.6, "Wires: <b>straight lines</b>, no gaps"], [12.0, 16, "This is a <b class='hi'>circuit diagram</b>."]],
      cam: [[0, [0.0, 7.6, 8.3], [-0.05, 0.0, -0.1]], [11.8, [-0.05, 7.5, 8.2], [-0.05, 0.0, -0.1]], [14.6, [1.3, 6.4, 6.4], [1.2, 0.0, -0.1]], [16, [1.35, 6.4, 6.3], [1.25, 0.0, -0.1]]] },
    { name: "Smoke alarm", dur: 13, en: "Look inside this simple smoke alarm. Press the test button, and the switch closes. The circuit is complete, so the buzzer sounds.", vi: "Máy báo khói được cắt mở và đơn giản hóa. Ấn nút TEST: công tắc đóng, mạch kín, chuông kêu. Nhìn công tắc trong sơ đồ cũng đóng lại.", caps: [[0.7, 13, "Smoke alarm: cell, switch, <b>buzzer</b>"], [5.6, 13, "Press TEST: the switch <b class='hi'>closes</b>."]],
      cam: [[0, [-1.6, 3.6, 5.0], [-1.7, 0.2, 0.3]], [3.4, [-1.3, 3.5, 5.2], [-1.5, 0.2, 0.3]], [5.4, [0.3, 4.6, 7.9], [0.4, 0.4, 0.1]], [13, [0.6, 4.5, 7.8], [0.45, 0.4, 0.1]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Read each symbol in the diagram. Which real circuit has the same parts, one or two?", ans: "Circuit two! It has an ammeter.", vi: "Đọc từng kí hiệu trong sơ đồ, rồi tìm mạch thật có đúng những linh kiện đó.", caps: [[0.6, 10, "Read the <b>circuit diagram</b>."], [2.6, 10, "Which circuit: 1 or 2?"], [10.5, 14, "<b class='big'>2</b> A in a circle: <b>ammeter</b>"]],
      cam: [[0, [0.3, 3.0, 6.0], [0, 1.6, -1.6]], [3.6, [0, 4.0, 10.2], [0, 1.0, -0.4]], [10, [0, 4.0, 10.2], [0, 1.0, -0.4]], [14, [0.3, 4.0, 10.0], [0.1, 1.02, -0.4]]] }
  ],
  async build(S) {
    const { scene, camera } = S; scene.background = room(); const tb = bench(60, 9, "#7a6756"); scene.add(tb); buildRow(scene); buildDraw(scene); buildAlarm(scene); buildQuiz(scene); const P = pen(scene), tgt = S.key.target; scene.add(tgt); const lie = V(1, 0.012, -0.28).normalize();
    return function frame(k, t) {
      ROW.g.visible = k === 1; D.g.visible = k === 0 || k === 2; A.g.visible = k === 3; Q.g.visible = k === 4; P.visible = false; S.key.intensity = 1.95; S.hemi.intensity = 0.45; S.rim.intensity = 1.5; S.fill.intensity = 0.5; scene.environmentIntensity = 0.55;
      const cx = k === 1 ? camera.position.x : 0; S.key.position.set(cx + 4, 9, 6); tgt.position.set(cx, 0, 0);
      if (k === 0) { poseDraw(0, seg(t, 1.6, 2.3)); P.visible = true; P.position.set(1.0, 0.16, 1.35); P.quaternion.setFromUnitVectors(V(0, 1, 0), lie); }
      else if (k === 1) {
        NAMES.forEach((n, i) => { const I = ROW.cards[i].userData.ink, u = lin(t, T0[i] + 0.4, T0[i] + 1.9); I.show(u); if (t >= T0[i] - 0.45 && t < (T0[i + 1] || 99) - 0.45) penAt(P, ROW.cards[i], I.at(u), 0.9 * (1 - seg(t, T0[i] - 0.2, T0[i] + 0.5)) + 5 * seg(t, T0[i] + 1.95, T0[i] + 2.6)); });
        ROW.lamp.set(0.5 * seg(t, T0[2] + 1.6, T0[2] + 2.2)); const b = t > T0[3] + 1.4 ? 1 : 0; ROW.snd(t, camera, seg(t, T0[3] + 1.5, T0[3] + 2.2)); ROW.bz.body.position.y = b * 0.004 * Math.sin(t * 90); ROW.meter.set(1.3 * seg(t, T0[4] + 1.6, T0[4] + 2.8));
      } else if (k === 2) { const u = lin(t, 1.2, 11.6); poseDraw(u, 0); penAt(P, D.paper, D.ink.at(u), 1.2 * (1 - seg(t, 0.2, 1.2)) + 6 * seg(t, 11.8, 13)); }
      else if (k === 3) { const p = seg(t, 5.4, 6.6), on = t > 6.6, dn = 0.05 * lin(t, 6.5, 6.65); A.btn.position.y = -dn; A.open.mesh.visible = !on; A.shut.mesh.visible = on; A.led.material.emissiveIntensity = on ? 3 : 0; A.snd(t - 6.6, camera, on ? seg(t, 6.6, 7.2) : 0); P.visible = p > 0; P.position.set(-1.9, 0.945 - dn, 0.1).add(V(0, 0, 0).copy(LEAN).multiplyScalar(4.5 * (1 - p))); P.quaternion.setFromUnitVectors(V(0, 1, 0), LEAN); }
      else { const a = seg(t, 10.3, 11); Q.ink.show(1); glow(Q.mark, a); glow(Q.two[1].r, a); glow(Q.two[0].r, 0); Q.two.forEach((q) => q.n.quaternion.copy(camera.quaternion)); }
    };
  }
};

// Film "Which angles stay equal?" - Mathematics 7, topic 5.2 Intersecting lines.
// A garden trellis that opens: every angle on screen is computed from the slats. Then parking bays and a field gate.
import { THREE, V, seg, lin, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std } from "./core.js";
import { tag, square, num } from "./m7-15-3.js";
import { car } from "./m8-15-2.js";
import { rbox, steelM } from "./lab-emag.js";
import { tree } from "./s8-3-3.js";
import { sky, tile, wrap, grassTile, asphaltTile, tufts } from "./m8-5-1.js";

const RAD = Math.PI / 180, F = "'Segoe UI', system-ui, -apple-system, sans-serif";
export const BL = "#2b7de0", OR = "#f0821e";
LOOKS.m752Slat = `float g = fbm(vec3(q.x * 1.1, q.y * 11., q.z * 11.)), l = vn(vec3(q.x * 3., q.y * 70., q.z * 70.)); hgt = .003 * l; tint = mix(vec3(.62, .55, .48), vec3(1.12, 1.07, 1.), .45 * (.5 + .5 * sin(g * 28.)) + .55 * l);`;
LOOKS.m752Gate = `float g = fbm(vec3(q.x * .8, q.y * 7., q.z * 7.)), l = vn(vec3(q.x * 2., q.y * 48., q.z * 48.)), m = fbm(q * 2.6); hgt = .007 * l; tint = mix(vec3(.55, .50, .45), vec3(1.15, 1.10, 1.04), .4 * (.5 + .5 * sin(g * 30.)) + .6 * l); tint = mix(tint, vec3(.62, .74, .42), .55 * smoothstep(.52, .66, m));`;

// ------------------------------------------------------------------ helpers for films about angles (other films import them)
/** a number card that can change: set(text), show(0..1); n = room for so many characters */
export function liveTag(parent, { h = 0.3, color = "#17222d", bg = "rgba(255,253,245,.96)", n = 4 } = {}) {
  const c = document.createElement("canvas"), W = 60 * n + 70; c.width = W; c.height = 160; const g = c.getContext("2d"), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; let last = null;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })), k = h * W / 160; o.renderOrder = 41; parent.add(o);
  o.set = (s) => { if (s === last) return; last = s; g.clearRect(0, 0, W, 160); g.fillStyle = bg; g.beginPath(); g.roundRect(8, 12, W - 16, 136, 60); g.fill(); g.font = "800 104px " + F; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, W / 2 + (s.endsWith("°") ? 12 : 0), 86); t.needsUpdate = true; };
  o.show = (p) => { o.visible = p > 0.01; o.material.opacity = clamp(p * 1.5); o.scale.set(k * (0.7 + 0.3 * p), h * (0.7 + 0.3 * p), 1); }; o.show(1); return o;
}
/** piece of a disc in the plane z = 0 of its parent, corner at the origin: set(from, to) in degrees, show(0..1) */
export function sector(parent, color, r = 0.42, opacity = 0.9, N = 36) {
  const g = new THREE.Group(), mk = (c, op) => { const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); const I = []; for (let i = 0; i < N; i++) I.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); G.setIndex(I); const m = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, toneMapped: false, side: THREE.DoubleSide, depthWrite: false })); m.frustumCulled = false; g.add(m); return m; };
  parent.add(g); const a = mk(color, opacity), b = mk("#ffffff", 1); a.renderOrder = 10; b.renderOrder = 11; let last = "";
  g.set = (f, t) => { const k = f + "|" + t; if (k === last) return; last = k; for (const [m, r0, r1, z] of [[a, 0, r, 0], [b, r * 0.93, r, 0.001]]) { const p = m.geometry.attributes.position; for (let i = 0; i <= N; i++) { const q = lerp(f, t, i / N) * RAD; p.setXYZ(i * 2, r0 * Math.cos(q), r0 * Math.sin(q), z); p.setXYZ(i * 2 + 1, r1 * Math.cos(q), r1 * Math.sin(q), z); } p.needsUpdate = true; } };
  g.show = (p) => { g.visible = p > 0.01; g.scale.setScalar(Math.max(0.01, p)); }; return g;
}
/** straight bright line between two points: set(A, B), show(0..1) draws it from A */
export function solid(parent, color, w = 0.03) {
  const o = mesh(cyl(w, w, 1, 12), new THREE.MeshBasicMaterial({ color, toneMapped: false }), parent), a = V(0, 0, 0), b = V(0, 1, 0), d = V(0, 1, 0); let k = 1; o.castShadow = o.receiveShadow = false;
  const put = () => { const l = a.distanceTo(b) * k; o.visible = k > 0.01; o.quaternion.setFromUnitVectors(V(0, 1, 0), d.copy(b).sub(a).normalize()); o.position.copy(a).addScaledVector(d, l / 2); o.scale.y = Math.max(0.001, l); };
  o.set = (A, B) => { a.copy(A); b.copy(B); put(); return o; }; o.show = (p) => { k = p; put(); }; return o;
}
/** the arrow head that marks parallel lines, lying in the plane z = 0, pointing along the angle a (degrees) */
export function chevron(parent, color, s = 0.16) { const h = new THREE.Shape(); h.moveTo(s, 0); h.lineTo(-s * 0.8, s * 0.75); h.lineTo(-s * 0.35, 0); h.lineTo(-s * 0.8, -s * 0.75); const o = mesh(new THREE.ShapeGeometry(h), new THREE.MeshBasicMaterial({ color, toneMapped: false, side: THREE.DoubleSide }), parent); o.castShadow = o.receiveShadow = false; o.renderOrder = 12; return o; }
/** the four angles where two lines cross: directions a and b (degrees), a < b < a + 180. Tags at the distance d */
export function crossing(parent, { r = 0.42, d = 0.68, h = 0.24, tags = true } = {}) {
  const g = new THREE.Group(); parent.add(g); const S = [OR, BL, OR, BL].map((c) => sector(g, c, r)), T = tags ? [0, 1, 2, 3].map((i) => liveTag(g, { h, color: i % 2 ? "#1a5fb4" : "#b8500a" })) : [];
  g.pose = (a, b, p = [1, 1, 1, 1], q = p) => { const E = [a, b, a + 180, b + 180, a + 360]; S.forEach((s, i) => { s.set(E[i], E[i + 1]); s.show(p[i]); if (!tags) return; const m = (E[i] + E[i + 1]) / 2 * RAD; T[i].set(num(i % 2 ? 180 - Math.round(b - a) : Math.round(b - a)) + "°"); T[i].position.set(Math.cos(m) * d, Math.sin(m) * d, 0.02); T[i].show(q[i]); }); }; return g;
}

// ------------------------------------------------------------------ the trellis: crossings at i u + j v, u and v at the angles +A and -A
const M = 6, N = 3, WZ = -0.26, uv = (A, i, j) => V((i + j) * Math.cos(A), (i - j) * Math.sin(A), 0);
function leafGeo(list, R) { // one mesh of leaves and flowers: [x, y, z, size, angle, kind]
  const P = [], C = [], col = new THREE.Color(), add = (pts, c) => { for (let i = 1; i < pts.length - 1; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) { P.push(...p); col.set(c); C.push(col.r, col.g, col.b); } };
  for (const [x, y, z, s, a, k] of list) {
    const o = (u, v, w) => { const c = Math.cos(a), n = Math.sin(a); return [x + s * (u * c - v * n), y + s * (u * n + v * c), z + s * w]; };
    if (!k) { const g = ["#3f7a34", "#56943f", "#2f6630", "#6da548"][Math.floor(R() * 4)], h = new THREE.Color(g).multiplyScalar(0.8).getStyle(); add([o(0, 0, 0), o(0.42, 0.30, 0.16), o(0.40, 0.68, 0.10), o(0, 1.15, -0.06)], g); add([o(0, 0, 0), o(0, 1.15, -0.06), o(-0.40, 0.68, 0.10), o(-0.42, 0.30, 0.16)], h); }
    else { const c = ["#d83a5e", "#e8567a", "#c22548"][Math.floor(R() * 3)]; for (let q = 0; q < 3; q++) for (let n = 0; n < 5; n++) { const b = n * 1.257 + q * 0.6, l = 0.62 - q * 0.17, e = [Math.cos(b) * l, Math.sin(b) * l], w = 0.42 - q * 0.1; add([o(0, 0, 0.1 + q * 0.08), o(e[0] + e[1] * w, e[1] - e[0] * w, 0.2 + q * 0.13), o(e[0] * 1.15, e[1] * 1.15, 0.16 + q * 0.14), o(e[0] - e[1] * w, e[1] + e[0] * w, 0.2 + q * 0.13)], new THREE.Color(c).multiplyScalar(0.8 + 0.2 * q).getStyle()); } add([[0, 1.2], [2.1, 1.2], [4.2, 1.2]].map(([b, l]) => o(0.1 * l * Math.cos(b), 0.1 * l * Math.sin(b), 0.52)), "#f2c84a"); }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.computeVertexNormals(); return G;
}
function buildTrellis(parent) {
  const g = new THREE.Group(), wood = real("m752Slat", "#c99a64", { roughness: 0.7 }), leafM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), pin = steelM("#b9a27a"), R = rng(41), slats = [], nodes = []; parent.add(g);
  for (const f of [0, 1]) for (let c = -M; c <= M; c++) { // f = 0: j fixed, along u, in front; f = 1: i fixed, along v, behind
    const s = f ? -1 : 1, lo = Math.max(-M - c, f ? c - N : c - N), hi = Math.min(M - c, c + N); if (hi - lo < 1) continue; const L = hi - lo + 0.3, o = new THREE.Group(); g.add(o); mesh(rbox(L, 0.15, 0.05, 0.03, 0.012), wood, o, (lo + hi) / 2, 0, 0); void s;
    const list = []; for (let k = 0; k < 90; k++) { const t = lerp(lo, hi, R()), i = f ? c : t, j = f ? t : c, e = Math.max(Math.abs(i + j) / M * 0.95, -(i - j) / N * 0.86, (i - j) / N * 0.55); if (R() > (e - 0.72) * 3.4) continue; list.push([t, (R() - 0.5) * 0.34, 0.05 + 0.10 * R() + f * 0.06, 0.13 + 0.09 * R(), R() * 6.28, R() > 0.90 ? 1 : 0]); } if (list.length) mesh(leafGeo(list, R), leafM, o); slats.push({ o, f, c });
  }
  for (let i = -M; i <= M; i++) for (let j = -M; j <= M; j++) if (Math.abs(i + j) <= M && Math.abs(i - j) <= N) { const o = mesh(sphere(0.034, 16, 10), pin, g); o.scale.z = 0.5; nodes.push([o, i, j]); }
  return { g, pose(A) { slats.forEach(({ o, f, c }) => { o.position.copy(f ? uv(A, c, 0) : uv(A, 0, c)); o.position.z = f ? -0.055 : 0; o.rotation.z = f ? -A : A; }); nodes.forEach(([o, i, j]) => { o.position.copy(uv(A, i, j)); o.position.z = 0.027; }); } };
}
function buildWall(parent) {
  const t = tile(1024, (c, n, R) => { c.fillStyle = "#b9b1a4"; c.fillRect(0, 0, n, n); const h = n / 12, w = n / 5; for (let y = 0; y < 12; y++) for (let x = -1; x < 6; x++) { const v = 218 + R() * 26, X = x * w + (y % 2) * w / 2; if (x === 5 && !(y % 2)) continue; c.fillStyle = `rgb(${v},${v * 0.975},${v * 0.925})`; c.beginPath(); c.roundRect(X + 5, y * h + 5, w - 10, h - 10, 9); c.fill(); }
    for (let k = 0; k < 420; k++) { const r = 5 + R() * 30; c.fillStyle = R() > 0.4 ? "rgba(255,253,246,.16)" : "rgba(120,104,84,.10)"; wrap(n, R() * n, R() * n, r, (x, y) => { c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0.4, 0, 7); c.fill(); }); } }, 20, 9);
  t.repeat.set(4.2, 2.6); const w = mesh(new THREE.PlaneGeometry(26, 14), std("#fbf6ec", { map: t, bumpMap: t, bumpScale: 2.2, roughness: 0.95 }), parent, 0, 2.5, WZ); w.castShadow = false;
  const G = new THREE.Group(); parent.add(G); const R = rng(8), pot = real("clay", "#c0683c", { roughness: 0.85 }), leafM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), soil = std("#3c2b20", { roughness: 1 }), y0 = -3.55, gr = asphaltTile("#a99c88"); gr.repeat.set(6, 2); mesh(new THREE.BoxGeometry(26, 0.3, 8), std("#ffffff", { map: gr, roughness: 1 }), G, 0, y0 - 0.15, 3.6);
  for (const [x, s] of [[-3.5, 1.05], [-0.2, 0.95], [3.4, 1.1]]) { const p = new THREE.Group(); p.position.set(x, y0, 0.75); p.scale.setScalar(s); G.add(p); mesh(new THREE.LatheGeometry([[0.001, 0], [0.42, 0], [0.62, 0.82], [0.68, 0.82], [0.70, 1.02], [0.62, 1.03], [0.58, 0.9], [0.001, 0.88]].map((q) => new THREE.Vector2(...q)), 56), pot, p); mesh(cyl(0.57, 0.57, 0.02, 32), soil, p, 0, 0.92, 0); const l = []; for (let k = 0; k < 230; k++) { const a = R() * 6.28, r = 0.75 * Math.sqrt(R()), h = 0.95 + (0.85 - r * 0.6) * R(); l.push([r * Math.cos(a), h, r * Math.sin(a) * 0.8, 0.17 + 0.1 * R(), R() * 6.28, R() > 0.88 && h > 1.15 ? 1 : 0]); } mesh(leafGeo(l, R), leafM, p); }
}

// ------------------------------------------------------------------ the car park from above. 1 unit = 1 / K m; the long line runs along x, the bay lines cross it at PA degrees
const PA = 58, K = 0.44, BW = 2.6 / Math.sin(PA * RAD), BLen = 5.0 / Math.sin(PA * RAD);   // bay 2.6 m wide, 5 m deep
function buildPark(S) {
  const g = new THREE.Group(); S.scene.add(g); const W = new THREE.Group(); W.scale.setScalar(K); g.add(W); const t = asphaltTile("#4e5255"); t.repeat.set(14, 9); mesh(new THREE.PlaneGeometry(90, 60), std("#ffffff", { map: t, roughness: 0.95 }), W).rotation.x = -Math.PI / 2;
  const paint = std("#f3f1e8", { roughness: 0.8 }), ln = (l, x, z, a, w = 0.13) => { const o = mesh(new THREE.BoxGeometry(l, 0.02, w), paint, W, x, 0.008, z); o.rotation.y = a * RAD; o.castShadow = false; }; ln(BW * 14, 0, 0, 0); for (let k = -7; k <= 7; k++) ln(2 * BLen, k * BW, 0, PA);
  const cols = ["#c2352b", "#e8e9ea", "#2f5f8f", "#3a3f44", "#d9a62c", "#5e7f6a", "#b9bfc4", "#7a1f2a", "#dfe3e6", "#28527a"], cars = []; let n = 0; const ux = Math.cos(PA * RAD), uz = -Math.sin(PA * RAD), hold = (c, k, s, d) => { const m = (k + 0.5) * BW, q = s * d; c.position.set(m + ux * q, 0, uz * q); c.rotation.y = (s > 0 ? PA + 180 : PA) * RAD; };
  for (const s of [1, -1]) for (let k = -5; k <= 4; k++) { if ((s > 0 && (k === 1 || k === -3)) || (s < 0 && (k === -2 || k === 3 || k === 0))) continue; const c = car(cols[n++ % 10]); W.add(c); hold(c, k, s, BLen * 0.53); cars.push(c); }
  const mover = car("#2a8f6a"); W.add(mover); const flat = new THREE.Group(); flat.rotation.x = -Math.PI / 2; flat.position.y = 0.03; g.add(flat); const A = [-2, -1, 0, 1, 2].map((k) => { const x = new THREE.Group(); x.position.x = k * BW * K; flat.add(x); const s = sector(x, OR, 0.52); s.set(0, PA); const l = liveTag(x, { h: 0.4, color: "#b8500a", n: 3 }); l.set(num(PA) + "°"); l.position.set(0.88, 0.25, 0.05); return { s, l }; });
  const sp = solid(g, OR, 0.035).set(V(-7 * BW * K, 0.05, 0), V(7 * BW * K, 0.05, 0)), P = [-2, -1, 0, 1, 2].map((k) => solid(g, "#63b3ff", 0.03).set(V((k * BW - ux * BLen) * K, 0.045, -uz * BLen * K), V((k * BW + ux * BLen) * K, 0.045, uz * BLen * K)));
  return { g, pose(t) { hold(mover, 0, -1, lerp(BLen * 2.6, BLen * 0.53, seg(t, -1.5, 4.2))); P.forEach((o, i) => o.show(seg(t, 1.2 + i * 0.25, 2.4 + i * 0.25))); sp.show(seg(t, 3.0, 4.6)); A.forEach((a, i) => { a.s.show(seg(t, 5.2 + i * 0.35, 5.9 + i * 0.35)); a.l.show(seg(t, 5.4 + i * 0.35, 6.1 + i * 0.35)); }); } };
}

// ------------------------------------------------------------------ the field gate. Bars 0.8 apart; the slanting bar at GA degrees
const GA = 37, GY = [0.55, 1.4, 2.25, 3.1], GX = (y) => -0.2 + (y - (GY[1] + GY[2]) / 2) / Math.tan(GA * RAD);
function buildGate(S) {
  const g = new THREE.Group(), R = rng(23), wood = real("m752Gate", "#a08a70", { roughness: 0.9 }), iron = std("#3a3d40", { metalness: 0.7, roughness: 0.55 }); S.scene.add(g); const beam = (l, h, d, x, y, z, a = 0) => { const o = mesh(rbox(l, h, d, 0.04, 0.02), wood, g, x, y, z); o.rotation.z = a; return o; };
  GY.forEach((y) => beam(7.2, 0.2, 0.1, -0.2, y, 0)); for (const x of [-3.7, 3.3]) beam(3.0, 0.24, 0.16, x, 1.82, 0.0, Math.PI / 2); const x0 = GX(GY[0]), x1 = GX(GY[3]); beam(Math.hypot(x1 - x0, GY[3] - GY[0]) + 0.24, 0.17, 0.08, (x0 + x1) / 2, (GY[0] + GY[3]) / 2, 0.095, GA * RAD);
  for (const y of GY) { for (const x of [-3.7, 3.3, GX(y)]) { const b = mesh(sphere(0.045, 16, 10), iron, g, x, y, x === GX(y) ? 0.14 : 0.09); b.scale.z = 0.5; } }
  for (const x of [-4.35, 3.98]) { beam(4.3, 0.42, 0.42, x, 1.9, -0.05, Math.PI / 2); } for (const y of [GY[0], GY[3]]) mesh(rbox(1.1, 0.1, 0.03, 0.02, 0.008), iron, g, -3.75, y, 0.10); mesh(rbox(0.7, 0.08, 0.03, 0.02, 0.008), iron, g, 3.55, 2.25, 0.10);
  for (const s of [-1, 1]) for (const y of [0.7, 1.5, 2.3, 3.1]) beam(5.5, 0.2, 0.09, s * 7.1 - 0.2, y, -0.1); for (const x of [-9.7, 9.3]) beam(3.8, 0.34, 0.34, x, 1.8, -0.1, Math.PI / 2);
  const t = grassTile(); t.repeat.set(60, 60); mesh(new THREE.PlaneGeometry(320, 320), std("#dfe8b8", { map: t, roughness: 1 }), g).rotation.x = -Math.PI / 2; const list = []; for (let k = 0; k < (S.hq === false ? 1500 : 3800); k++) { const z = 4.5 - 26 * R() * R(), x = (R() - 0.5) * (18 + Math.max(0, -z) * 1.6); if (Math.abs(x + 0.2) < 2.4 && R() > 0.25) continue; list.push([x, 0, z]); } tufts(g, list, 0.42, 7);
  const dirt = asphaltTile("#9b8765"); dirt.repeat.set(1, 14); for (const x of [-1.5, 1.2]) { const p = mesh(new THREE.PlaneGeometry(0.9, 60), std("#ffffff", { map: dirt, roughness: 1, transparent: true, opacity: 0.75 }), g, x, 0.012, -22); p.rotation.x = -Math.PI / 2; p.castShadow = false; }
  const hill = (x, z, r, h, c) => { const G = new THREE.SphereGeometry(1, 60, 24, 0, 6.283, 0, 1.57), m = mesh(G, std(c, { map: t, roughness: 1 }), g, x, -0.5, z); m.scale.set(r, h, r * 0.6); m.castShadow = false; }; hill(-34, -92, 62, 11, "#cfe0b4"); hill(48, -110, 74, 15, "#bcd2b0"); for (let k = 0; k < 16; k++) tree(g, -42 + k * 5.4 + 2 * R(), -52 - 8 * R(), 5 + 3 * R(), 60 + k).position.y = -2.4; tree(g, -11, -17, 8, 5).position.y = -1.2; tree(g, 12.5, -22, 9, 9).position.y = -1.4;
  const z = 0.19, L = [GY[1], GY[2]].map((y) => solid(g, "#63b3ff", 0.028).set(V(-3.6, y, z), V(3.2, y, z))), T = solid(g, OR, 0.032).set(V(x0, GY[0], z + 0.03), V(x1, GY[3], z + 0.03)), ch = [GY[1], GY[2]].map((y) => { const c = chevron(g, "#63b3ff", 0.17); c.position.set(-2.7, y, z + 0.05); return c; });
  const at = (y) => { const h = new THREE.Group(); h.position.set(GX(y), y, z + 0.06); g.add(h); return h; }, a = at(GY[2]), b = at(GY[1]), sa = sector(a, BL, 0.4), sb = sector(b, OR, 0.4), ta = liveTag(a, { h: 0.27, color: "#1a5fb4" }), tb = liveTag(b, { h: 0.27, color: "#b8500a" }); sa.set(GA, 180); sb.set(0, GA); ta.set(num(180 - GA) + "°"); const m1 = (GA + 180) / 2 * RAD, m2 = GA / 2 * RAD; ta.position.set(0.66 * Math.cos(m1), 0.66 * Math.sin(m1) - 0.05, 0.05); tb.position.set(0.72 * Math.cos(m2), 0.72 * Math.sin(m2), 0.05);
  return { g, pose(t) { const A = t > 10; L.forEach((o) => o.show(seg(t, 0.3, 1.3))); ch.forEach((c) => { c.visible = t > 1.2; }); T.show(seg(t, 0.8, 1.8)); sa.show(seg(t, 1.6, 2.3)); ta.show(seg(t, 1.8, 2.5)); sb.show(seg(t, 2.4, 3.1)); tb.set(A ? num(GA) + "°" : "x"); tb.show(seg(t, 2.6, 3.3) * (A ? 1 + 0.35 * Math.sin(Math.PI * clamp((t - 10.4) / 0.9)) : 1)); } };
}

const CL = [0, 0, 0], P1 = 25, P2 = 36, P3 = 32;   // half of the angle between the slats
export default {
  id: "m7-5-2", book: "7", sec: "5.2", poster: 3, title: { en: "Which angles stay equal?", vi: "Hai đường thẳng cắt nhau: những góc nào luôn bằng nhau?" },
  scenes: [
    { name: "Question", dur: 7.5, en: "The trellis opens and closes. Its angles change, but some always stay equal.", vi: "Giàn hoa kéo ra, gập lại được. Góc giữa các thanh thay đổi, nhưng luôn có những góc bằng nhau.", caps: [[0.8, 7.5, "The trellis opens. Which angles stay <b>equal</b>?"]],
      cam: [[0, [-3.4, -0.2, 9.6], [0, -0.5, 0]], [7.5, [0.4, 0.2, 8.2], [0, -0.32, 0]]] },
    { name: "Opposite angles", dur: 18, flow: true, en: "Two slats cross and make four angles. The angles opposite each other are always equal, even when you open or close the trellis.", vi: "Hai thanh cắt nhau tạo ra bốn góc. Hai góc đối đỉnh (opposite angles) luôn bằng nhau, dù giàn mở rộng hay hẹp.", caps: [[0.8, 4.4, "Two slats <b>intersect</b> here."], [4.8, 8.6, "<b>Opposite angles</b> are equal."], [9.0, 12.0, `Straight line: <b class='hi'>${2 * P1}°</b> + <b class='lo'>${180 - 2 * P1}°</b> = <b>180°</b>`], [12.4, 18, "Move the slats: <b>still equal</b>."]],
      cam: [[0, [0.5, 0.5, 6.4], CL], [4, [0.2, 0.25, 4.7], CL], [18, [-0.35, 0.3, 4.7], CL]] },
    { name: "Perpendicular", dur: 8.5, flow: true, en: "Now all four angles are 90 degrees. The two lines are perpendicular.", vi: "Khi cả bốn góc bằng 90°, hai đường thẳng vuông góc với nhau.", caps: [[0.6, 3.6, "Move them a little more…"], [4.0, 8.5, "All four are <b>90°</b>: <b>perpendicular</b> lines."]],
      cam: [[0, [-0.35, 0.3, 4.7], CL], [8.5, [0.3, 0.2, 4.6], CL]] },
    { name: "Parallel", dur: 18, flow: true, en: "The two blue lines are parallel. The orange line crosses both of them: it is a transversal. Slide the four angles along it, and they fit exactly at the other crossing.", vi: "Hai thanh xanh song song. Thanh cam cắt cả hai, gọi là đường cắt ngang (transversal). Trượt bốn góc theo thanh cam: chúng khớp khít.", caps: [[0.8, 4.2, "The blue lines are <b class='lo'>parallel</b>."], [4.6, 8.0, "The orange line is a <b class='hi'>transversal</b>."], [8.4, 13.2, "Slide the four angles along: they <b>fit</b>."], [13.6, 18, `Only two sizes: <b class='hi'>${2 * P3}°</b> and <b class='lo'>${180 - 2 * P3}°</b>`]],
      cam: [[0, [0.9, 0.4, 7.4], CL], [18, [-0.5, 0.35, 6.9], CL]] },
    { name: "Car park", dur: 10.5, flow: true, en: "The lines between the cars are parallel. So every car parks at the same angle.", vi: "Bãi đỗ xe nhìn từ trên cao: các vạch song song nên cắt vạch dài dưới cùng một góc, xe nào cũng đỗ nghiêng như nhau.", caps: [[0.8, 4.8, "Parking bays: <b class='lo'>parallel</b> lines."], [5.2, 10.5, `Every bay has the same angle: <b class='hi'>${PA}°</b>`]],
      cam: [[0, [-3.2, 8.6, 6.4], [0, 0, 0.2]], [5, [0, 10.8, 3.2], [0, 0, 0.25]], [10.5, [0, 10.4, 3.4], [0, 0, 0.25]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "The two horizontal bars of the gate are parallel. How big is angle x?", ans: "Right! Angle x is 37 degrees.", vi: "Hai thanh ngang của cánh cổng song song với nhau. Góc x bằng bao nhiêu?", caps: [[0.6, 10, "The blue bars are parallel. Find <b>x</b>."], [10.5, 14, `x = 180° − ${180 - GA}° = <b class='big'>${GA}°</b>`]],
      cam: [[0, [-2.6, 2.3, 10.4], [-0.2, 1.75, 0]], [3.6, [-0.7, 2.0, 7.6], [-0.2, 1.72, 0]], [14, [0.4, 2.0, 7.3], [-0.2, 1.72, 0]]] }
  ],
  async build(S) {
    const { scene } = S; S.camera.far = 420; S.camera.updateProjectionMatrix(); scene.fog = new THREE.Fog("#d9e4e2", 26, 170); const yard = new THREE.Group(); scene.add(yard); buildWall(yard); const tr = buildTrellis(yard), lay = new THREE.Group(); lay.position.z = 0.09; yard.add(lay);
    const c0 = crossing(lay), c1 = crossing(lay, { d: 0.72, h: 0.3 }), c2 = crossing(lay, { d: 0.72, h: 0.3 }), l1 = solid(lay, "#ffffff", 0.018), l2 = solid(lay, "#ffffff", 0.018), pa = solid(lay, "#63b3ff", 0.035), pb = solid(lay, "#63b3ff", 0.035), tv = solid(lay, OR, 0.035), ca = chevron(lay, "#63b3ff", 0.2), cb = chevron(lay, "#63b3ff", 0.2);
    const dot = mesh(sphere(0.055, 20, 14), new THREE.MeshBasicMaterial({ color: "#d3261f", toneMapped: false }), lay, 0, 0, 0.03); dot.castShadow = false; const sq = [0, 1, 2, 3].map((k) => square(V(0, 0, 0.04), V(Math.cos((45 + 90 * k) * RAD), Math.sin((45 + 90 * k) * RAD), 0), V(Math.cos((135 + 90 * k) * RAD), Math.sin((135 + 90 * k) * RAD), 0), 0.17, "#ffffff", lay, { w: 0.016, front: true }));
    const park = buildPark(S), gate = buildGate(S), dome = sky(scene, { cloud: 0.8, seed: 5, haze: "#dbe6e4" });
    return function frame(k, t) {
      const y = k < 4; yard.visible = y; park.g.visible = k === 4; gate.g.visible = dome.visible = k === 5; S.key.position.set(...(y ? [-5, 7.5, 8.5] : k === 4 ? [-6, 9, 4] : [-5, 7, 8])); S.key.color.set(k === 5 ? "#ffe6c2" : "#fff0dc"); S.key.intensity = y ? 2.7 : k === 4 ? 2.6 : 2.8; S.hemi.intensity = y ? 0.75 : 0.8; S.rim.intensity = y ? 0.3 : 0.8; S.fill.intensity = 0.4; scene.environmentIntensity = 0.5;
      if (k === 4) { park.pose(t); return; } if (k === 5) { gate.pose(t); return; }
      const h = k === 0 ? lerp(P1 + 9, P1, seg(t, 0.4, 3.2)) + 8 * seg(t, 3.6, 6.6) : k === 1 ? lerp(P1, P2, seg(t, 12.6, 16.2)) : k === 2 ? lerp(P2, 45, seg(t, 0.8, 3.4)) : P3, A = h * RAD; tr.pose(A);
      const one = k === 1 || k === 2, two = k === 3; c0.visible = one; c1.visible = c2.visible = two; dot.visible = k === 1 && t > 1.6 && t < 5; dot.scale.setScalar(Math.max(0.01, seg(t, 1.6, 2.2) * (1 + 0.25 * Math.sin(t * 5))));
      const w = V(Math.cos(A), Math.sin(A), 0), v = V(Math.cos(A), -Math.sin(A), 0), z = V(0, 0, 0.012), ln = (o, P, d, l) => o.set(P.clone().addScaledVector(d, -l).add(z), P.clone().addScaledVector(d, l).add(z)); ln(l1, V(0, 0, 0), w, 1.45); ln(l2, V(0, 0, 0), v, 1.45); const q = k === 1 ? seg(t, 1.0, 2.0) : k === 2 ? 1 : 0; l1.show(q); l2.show(q);
      if (one) { const s = k === 2 ? [1, 1, 1, 1] : [seg(t, 5.0, 5.7), seg(t, 6.6, 7.3), seg(t, 5.0, 5.7), seg(t, 6.6, 7.3)], p = [s[1], s[0], s[3], s[2]]; c0.pose(-h, h, s); void p; }
      const right = k === 2 && t > 3.6; sq.forEach((o) => { o.visible = right; });
      const n1 = uv(A, -1, 0), n2 = uv(A, 1, 0); ln(pa, n1, v, 2.0); ln(pb, n2, v, 2.0); ln(tv, V(0, 0, 0), w, 2.4); pa.show(two ? seg(t, 0.8, 2.0) : 0); pb.show(two ? seg(t, 1.2, 2.4) : 0); tv.show(two ? seg(t, 4.5, 5.8) : 0);
      [[ca, n1], [cb, n2]].forEach(([c, n]) => { c.visible = two && t > 2.4; c.position.copy(n).addScaledVector(v, 1.35); c.position.z = 0.05; c.rotation.z = -A; });
      if (two) { const p = [0, 1, 2, 3].map((i) => seg(t, 5.9 + i * 0.4, 6.6 + i * 0.4)), m = seg(t, 9.0, 11.6), a = t > 8.8 ? 1 : 0; c1.position.copy(n1); c1.pose(-h, h, p); c2.position.copy(n1).lerp(n2, m); c2.position.z = 0.02; const b = t > 9 ? seg(t, 11.5, 12.2) : 0; c2.pose(-h, h, [a, a, a, a], [b, b, b, b]); }
    };
  }
};

// Film "How do you make an electromagnet stronger?" - Science 8, topic 9.4 (lab-emag).
// Also exports the electrical parts (cell, switch, wire, bench things) that ammeter, circuit and conductors use.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, UP, backdrop, radial, studio, dots, bench, label, LOOKS } from "./core.js";

LOOKS.emagIron = `float n = fbm(vec3(q.x * 14., q.y * 3., q.z * 14.)), l = vn(vec3(q.x * 60., q.y * 9., q.z * 60.)); hgt = .0015 * l; tint = vec3(.78 + .3 * n + .12 * l);`;
LOOKS.emagRust = `float n = fbm(q * 3.2), f = vn(q * 34.); hgt = .012 * n + .003 * f; tint = mix(vec3(1.25, .62, .34), vec3(.92, .98, 1.05), smoothstep(.40, .62, n)) * (.72 + .4 * f);`;
LOOKS.emagDirt = `float n = fbm(q * 1.3), f = vn(q * 21.); hgt = .05 * n + .012 * f; tint = mix(vec3(.62, .56, .5), vec3(1.12, 1.06, .98), n * 1.2) * (.8 + .3 * f);`;
LOOKS.emagPaint = `float n = fbm(q * 5.), f = vn(q * 40.); hgt = .002 * f; tint = mix(vec3(.45, .30, .22), vec3(1.), smoothstep(.27, .36, n)) * (.9 + .12 * f);`;

// ------------------------------------------------------------------ parts shared with the other electricity films
/** box with rounded edges, centred */
export function rbox(w, h, d, r = 0.04, b = Math.min(0.03, d * 0.2)) {
  const s = new THREE.Shape(), x = w / 2 - b, y = h / 2 - b; r = Math.min(r, x, y);
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -d / 2 + b); return g;
}
export const lathe = (pts, n = 40) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(Math.max(p[0], 0.0001), p[1])), n);
export const brassM = () => real("brass", "#d3a349", { metalness: 1, roughness: 0.28 });
export const steelM = (c = "#c9ced4") => std(c, { metalness: 1, roughness: 0.25 });
export const blackM = (c = "#1d2024") => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 });
export const plastic = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.25 });
export function picture(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** brass screw terminal; its top hole is where a wire goes */
export function terminal(parent, x, y, z, k = 1, color) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(k); parent.add(g); const b = brassM();
  mesh(lathe([[0, 0], [0.085, 0], [0.085, 0.03], [0.04, 0.035], [0.04, 0.12], [0, 0.12]], 24), b, g);
  mesh(lathe([[0, 0.1], [0.075, 0.1], [0.085, 0.115], [0.085, 0.18], [0.07, 0.2], [0, 0.2]], 24), color ? plastic(color) : b, g); return g;
}
/** an AA cell lying along x, plus end at +x. Length 1.26, radius 0.18 */
let cellPic = null;
export function cell(parent, x, y, z, color = "#1f6fb4") {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  cellPic = picture(512, 512, (c) => { // u goes round the cell, v along it (top of the picture = plus)
    c.fillStyle = "#23272d"; c.fillRect(0, 0, 512, 512); c.fillStyle = color; c.fillRect(0, 0, 512, 170); c.fillStyle = "#e9edf0"; c.fillRect(0, 170, 512, 12);
    c.fillStyle = "#f4f6f8"; for (const u of [192, 448]) { c.fillRect(u - 44, 82, 88, 20); c.fillRect(u - 10, 48, 20, 88); c.fillRect(u - 36, 420, 72, 18); }
    c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 3; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(0, 215 + k * 18); c.lineTo(512, 215 + k * 18); c.stroke(); }
  });
  const body = mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.16, 48, 1, true), new THREE.MeshPhysicalMaterial({ map: cellPic, roughness: 0.3, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15 }), g); body.rotation.z = -Math.PI / 2; body.rotation.x = 0;
  const p = mesh(lathe([[0, 0.65], [0.05, 0.65], [0.06, 0.64], [0.06, 0.595], [0.15, 0.59], [0.18, 0.575], [0.18, 0.57]], 40), steelM(), g); p.rotation.z = -Math.PI / 2;
  const n = mesh(lathe([[0.18, -0.57], [0.17, -0.595], [0.12, -0.6], [0, -0.6]], 40), steelM(), g); n.rotation.z = -Math.PI / 2; return g;
}
/** black holder with one cell in it. Wires go to .plus and .minus (points in the parent's space) */
export function cellBox(parent, x, z, color) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); const m = blackM();
  mesh(rbox(1.62, 0.1, 0.5, 0.04), m, g, 0, 0.05, 0); for (const s of [-1, 1]) { mesh(rbox(1.62, 0.3, 0.05, 0.03, 0.012), m, g, 0, 0.2, s * 0.225); mesh(rbox(0.05, 0.42, 0.5, 0.03, 0.015), m, g, s * 0.785, 0.21, 0); mesh(rbox(0.012, 0.26, 0.24, 0.02, 0.003), steelM(), g, s * 0.752, 0.28, 0); }
  const sp = []; for (let k = 0; k <= 60; k++) { const a = k / 60 * Math.PI * 8; sp.push(V(-0.75 + 0.14 * k / 60, 0.29 + 0.09 * Math.cos(a) * (1 - 0.35 * k / 60), 0.09 * Math.sin(a) * (1 - 0.35 * k / 60))); }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 90, 0.012, 6), steelM(), g);
  const c = cell(g, 0.03, 0.29, 0, color); terminal(g, 0.95, 0, 0, 0.8, "#c62f2a"); terminal(g, -0.95, 0, 0, 0.8, "#24282d");
  for (const s of [-1, 1]) mesh(rbox(0.2, 0.03, 0.12, 0.03, 0.008), brassM(), g, s * 0.88, 0.02, 0);
  return { g, cell: c, plus: V(x + 0.95, 0.1, z), minus: V(x - 0.95, 0.1, z) };
}
/** knife switch on a wooden base: set(0) open, set(1) closed. Wires go to .a (left) and .b (right) */
export function knifeSwitch(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); const b = brassM();
  mesh(rbox(1.7, 0.13, 0.62, 0.05), real("wood", "#7a4a2b", { roughness: 0.35, clearcoat: 0.5 }), g, 0, 0.065, 0);
  for (const s of [-1, 1]) { mesh(rbox(0.34, 0.03, 0.2, 0.03, 0.008), b, g, s * 0.52, 0.145, 0); for (const q of [-1, 1]) mesh(rbox(0.17, 0.26, 0.03, 0.05, 0.006), b, g, s * 0.42, 0.28, q * 0.045); }
  terminal(g, -0.68, 0.13, 0, 0.85); terminal(g, 0.68, 0.13, 0, 0.85);
  const pin = mesh(cyl(0.025, 0.025, 0.18, 16), steelM(), g, -0.42, 0.33, 0); pin.rotation.x = Math.PI / 2;
  const L = new THREE.Group(); L.position.set(-0.42, 0.33, 0); g.add(L); mesh(rbox(1.12, 0.1, 0.045, 0.03, 0.01), std("#f0a878", { metalness: 0.75, roughness: 0.4 }), L, 0.5, 0, 0);
  const h = mesh(lathe([[0, 0], [0.05, 0], [0.045, 0.06], [0.075, 0.16], [0.08, 0.3], [0.05, 0.38], [0, 0.39]], 24), blackM("#16181b"), L, 1.03, 0, 0); h.rotation.z = -Math.PI / 2;
  return { g, set(p) { L.rotation.z = lerp(0.85, 0, p); }, a: V(x - 0.68, 0.25, z), b: V(x + 0.68, 0.25, z) };
}
/** plastic-coated wire through points; path(points) bends it again */
export function wire(parent, color, r = 0.04, n = 60) {
  const m = mesh(new THREE.BufferGeometry(), plastic(color), parent); let key = ""; const w = { mesh: m, curve: null, path(p) {
    const k = p.map((v) => v.x.toFixed(4) + v.y.toFixed(4) + v.z.toFixed(4)).join(); if (k === key) return w; key = k; w.curve = new THREE.CatmullRomCurve3(p, false, "centripetal"); w.curve.arcLengthDivisions = 60; m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(w.curve, n, r, 10); return w; } }; m.frustumCulled = false; return w;
}
export const electronM = () => std("#1f74e0", { emissive: "#0a55c8", emissiveIntensity: 0.75, roughness: 0.25 });
/** two- or three-colour studio with a soft floor light */
export const room = () => backdrop((g) => { radial(g, 480, 210, 640, [[0, "#5b7684"], [0.45, "#2f4653"], [1, "#0e1a22"]]); });

// ------------------------------------------------------------------ paperclips
const CLIP = (() => {
  const p = [], line = (x0, y0, x1, y1, n) => { for (let k = 0; k < n; k++) p.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]); };
  const arc = (cx, cy, r, a0, a1, n) => { for (let k = 0; k < n; k++) { const a = lerp(a0, a1, k / n); p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  line(-0.052, 0.14, -0.052, -0.2, 4); arc(0.009, -0.2, 0.061, Math.PI, 2 * Math.PI, 7); line(0.07, -0.2, 0.07, 0.29, 5); arc(-0.015, 0.29, 0.085, 0, Math.PI, 8); line(-0.1, 0.29, -0.1, -0.28, 5); arc(0.002, -0.28, 0.102, Math.PI, 2 * Math.PI, 8); line(0.104, -0.28, 0.104, 0.1, 4); return p;
})();
const clipGeo = () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(CLIP.map((p, i) => V(p[0], p[1], i < 14 ? 0.014 * Math.cos(i / 14 * 3) : -0.008))), 84, 0.0135, 6);
const E = (x, y, z, o = "YXZ") => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
function pile(R, n, rad, high) { const a = []; for (let k = 0; k < n; k++) { const q = Math.sqrt((k + 0.4) / n), f = k * 2.4 + R() * 0.8; a.push({ p: V(Math.cos(f) * q * rad, 0.03 + (1 - q) * high * (0.35 + 0.65 * R()), Math.sin(f) * q * rad), q: E(-Math.PI / 2 + (R() - 0.5) * 0.5 * (1 - q * 0.8), R() * 6.28, (R() - 0.5) * 0.4) }); } return a; }
// where clip i of n hangs below the tip: in rings round the point, each lower ring on the one above
function hang(i, n) { const r = n <= 6 ? 3 : 4, l = Math.floor(i / r), a = (i % r) / r * 6.283 + 0.5 + l * 0.12; const s = 0.15 + 0.035 * l; return { p: V(Math.cos(a) * s, -0.13 - 0.65 * l, Math.sin(a) * s), q: E(0.12 * (l ? 0.5 : 1.6) * -1, Math.PI / 2 - a, 0.09 * Math.sin(i * 2.7)) }; }
const M4 = new THREE.Matrix4(), ONE = V(1, 1, 1), P = V(0, 0, 0), Q = new THREE.Quaternion();
/** pose of a thing that a magnet at `tip` holds (on 0..1), or that dropped `fall` seconds ago */
function held(home, h, tip, on, fall, floor = 0.45) {
  P.copy(tip).add(h.p); if (fall >= 0) { const y0 = P.y, y = Math.max(home.p.y, y0 - 6 * fall * fall), u = clamp((y0 - y) / Math.max(0.01, y0 - home.p.y)); P.lerp(home.p, u); P.y = y; Q.copy(h.q).slerp(home.q, smooth(0.15, 1, u)); }
  else { const u = smooth(-0.15, floor, P.y - home.p.y) * on, y = lerp(home.p.y, P.y, u); P.lerp(home.p, 1 - u); P.y = Math.max(home.p.y, y); Q.copy(home.q).slerp(h.q, u); } return M4.compose(P, Q, ONE);
}

// ------------------------------------------------------------------ nail with its coil
const NR = 0.12, WR = 0.034, PITCH = 0.074, Y0 = 0.42;
const nailGeo = () => lathe([[0, 0], [0.02, 0.03], [NR, 0.32], [NR, 2.82], [0.13, 2.86], [0.26, 2.9], [0.27, 2.93], [0.27, 2.97], [0.24, 3.0], [0, 3.01]], 40);
const helix = (s, pitch = PITCH) => { const a = s * 6.2832 + 0.6; return V(Math.cos(a) * (NR + WR), Y0 + s * pitch, Math.sin(a) * (NR + WR)); };
class Helix extends THREE.Curve { constructor(n, pitch) { super(); this.n = n; this.pitch = pitch; } getPoint(t) { return helix(t * this.n, this.pitch); } }
const SEG = 18;
function magnet(parent, max, pitch, color = "#c8322b") {
  const g = new THREE.Group(); parent.add(g); mesh(nailGeo(), real("emagIron", "#a9afb5", { metalness: 0.95, roughness: 0.33 }), g);
  const c = mesh(new THREE.TubeGeometry(new Helix(max, pitch), max * SEG, WR, 8), plastic(color), g); return { g, coil: c, turns(s) { c.visible = s > 0.02; c.geometry.setDrawRange(0, Math.round(s * SEG) * 48); } };
}

// ------------------------------------------------------------------ set 1: one electromagnet on a stand
const one = {};
function buildOne(scene) {
  const g = one.g = new THREE.Group(); scene.add(g); const iron = blackM("#2c4a5e"), rod = steelM("#b9bfc6");
  mesh(rbox(1.5, 0.14, 1.1, 0.08), iron, g, -1.75, 0.07, -0.35); mesh(cyl(0.055, 0.055, 6.2, 24), rod, g, -1.75, 3.2, -0.55);
  const arm = one.arm = new THREE.Group(); g.add(arm);   // clamp: slides on the rod
  mesh(rbox(0.3, 0.34, 0.3, 0.05), blackM("#3a3f45"), arm, -1.75, 0, -0.55); const sc = mesh(cyl(0.03, 0.03, 0.3, 12), rod, arm, -1.98, 0, -0.55); sc.rotation.z = Math.PI / 2; mesh(rbox(0.05, 0.2, 0.07, 0.02, 0.01), rod, arm, -2.13, 0, -0.55);
  const a = V(-1.75, 0, -0.32), b = V(-0.38, 0, -0.03), d = b.clone().sub(a), bar = mesh(cyl(0.045, 0.045, d.length(), 16), rod, arm); bar.position.copy(a).add(b).multiplyScalar(0.5); bar.quaternion.setFromUnitVectors(UP, d.clone().normalize());
  for (const s of [-1, 1]) { mesh(rbox(0.62, 0.17, 0.07, 0.04, 0.015), blackM("#3a3f45"), arm, -0.12, 0, s * 0.205); mesh(rbox(0.3, 0.15, 0.06, 0.03, 0.01), real("clay", "#c79a63", { roughness: 0.9 }), arm, 0, 0, s * 0.148); } mesh(rbox(0.12, 0.17, 0.46, 0.03, 0.015), blackM("#3a3f45"), arm, -0.4, 0, 0);
  const ts = mesh(cyl(0.022, 0.022, 0.4, 12), rod, arm, -0.27, 0, 0.3); ts.rotation.x = Math.PI / 2; mesh(rbox(0.05, 0.18, 0.05, 0.02, 0.01), rod, arm, -0.27, 0, 0.5);
  one.m = magnet(g, 20, PITCH); one.box = cellBox(g, 2.35, 0.75); one.sw = knifeSwitch(g, 2.35, -0.55);
  one.A = wire(g, "#c8322b", WR); one.B = wire(g, "#c8322b", WR); one.C = wire(g, "#2a2e33", 0.042).path([one.box.plus, V(3.55, 0.3, 0.7), V(3.75, 0.2, 0.1), V(3.45, 0.34, -0.5), one.sw.b]);
  const R = rng(5); one.home = pile(R, 34, 0.85, 0.3); one.clips = new THREE.InstancedMesh(clipGeo(), steelM("#d5dade"), 34); one.clips.castShadow = one.clips.receiveShadow = true; one.clips.frustumCulled = false; g.add(one.clips);
  one.e = dots(33, 0.055, electronM()); g.add(one.e.mesh);
}
const TOP = 2.35, LOW = 0.2;
function poseOne(o, time) { // o: y tip height, turns, sw, on, n, fall
  const tip = V(0, o.y, 0); one.m.g.position.copy(tip); one.arm.position.y = o.y + 2.45; one.m.turns(o.turns); one.sw.set(o.sw);
  const h0 = helix(0).add(tip), h1 = helix(Math.round(o.turns * SEG) / SEG).add(tip), out = (h, k) => V(h.x * k, h.y, h.z * k);
  one.A.path([h0, h0.clone().add(V(0.24, 0.02, 0.2)), V(0.85, lerp(0.35, h0.y, 0.55), 0.6), V(1.2, 0.12 + 0.12 * o.y, 0.85), one.box.minus]);
  one.B.path([h1, h1.clone().add(out(V(h1.x, 0, h1.z), 1.6)).add(V(0.12, 0.05, 0)), V(0.9, lerp(0.5, h1.y, 0.8), -0.25), V(1.35, 0.35 + 0.2 * o.y, -0.5), one.sw.a]);
  for (let i = 0; i < 34; i++) one.clips.setMatrixAt(i, i < o.n ? held(one.home[i], hang(i, o.n), tip, o.on, o.fall == null ? -1 : o.fall) : M4.compose(one.home[i].p, one.home[i].q, ONE)); one.clips.instanceMatrix.needsUpdate = true;
  one.e.mesh.visible = o.on > 0.02 && o.dots !== false; if (one.e.mesh.visible) { for (let k = 0; k < 26; k++) { const u = (time * 0.16 + (k % 13) / 13) % 1; const w = k < 13 ? one.A.curve.getPointAt(1 - u) : one.B.curve.getPointAt(u); one.e.set(k, w, o.on * smooth(0, 0.06, u) * (1 - smooth(0.94, 1, u))); } for (let k = 0; k < 7; k++) { const u = (time * 0.16 * 1.9 + k / 7) % 1; one.e.set(26 + k, one.C.curve.getPointAt(1 - u), o.on * smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u))); } one.e.done(); }
}

// ------------------------------------------------------------------ set 2: several nails in one circuit, under a wooden beam
function buildRow(scene, list, X0) {
  const g = new THREE.Group(); scene.add(g); const Y = 2.35, wood = real("wood", "#a9764a", { roughness: 0.5 }), w = X0 * 2 + 1.5, R = rng(11), geo = clipGeo(), N = list.reduce((a, l) => a + l.n, 0), H = 26 * list.length;
  mesh(rbox(w, 0.3, 0.5, 0.05), wood, g, 0, Y + 2.72, 0); for (const s of [-1, 1]) { mesh(rbox(Y + 2.6, 0.3, 0.4, 0.04), wood, g, s * (w / 2 - 0.15), (Y + 2.6) / 2, 0).rotation.z = Math.PI / 2; const tm = terminal(g, s * (w / 2 - 0.15), Y + 1, 0.2, 1.1); tm.rotation.x = Math.PI / 2; mesh(rbox(0.5, 0.14, 1.5, 0.04), wood, g, s * (w / 2 - 0.15), 0.07, 0); }
  const clips = new THREE.InstancedMesh(geo, steelM("#d5dade"), N + H), rest = new THREE.InstancedMesh(geo, steelM("#d5dade"), 1); rest.visible = false; clips.frustumCulled = false; clips.castShadow = clips.receiveShadow = true; g.add(clips); let last = null;
  const lead = (a, b, sag) => wire(g, "#c8322b", WR, 70).path([a, a.clone().add(V(0.16, 0.03, 0.1)), a.clone().lerp(b, 0.5).add(V(0, -sag, 0.25)), b.clone().add(V(-0.16, 0.0, 0.12)), b]);
  list.forEach((l) => { const m = magnet(g, l.turns, l.pitch || PITCH); m.g.position.set(l.x, Y, 0); const a = helix(0, l.pitch || PITCH), b = helix(l.turns, l.pitch || PITCH); l.p0 = a.add(m.g.position); l.p1 = b.add(m.g.position); const at = V(l.x, Y, 0); if (last) lead(last, l.p0, 0.25); last = l.p1; l.at = at; });
  lead(V(-w / 2 + 0.15, Y + 1.0, 0.31), list[0].p0, 0.2); lead(last, V(w / 2 - 0.15, Y + 1.0, 0.31), 0.2);
  const homes = list.map(() => pile(R, 26, 0.62, 0.22)); homes.forEach((h, j) => h.forEach((c) => { c.p.x += list[j].x; }));
  const parts = []; list.forEach((l, j) => { for (let i = 0; i < l.n; i++) parts.push([homes[j][i], hang(i, l.n), l.at]); }); let c = N; homes.forEach((h) => h.forEach((q) => { clips.setMatrixAt(c++, M4.compose(q.p, q.q, ONE)); }));
  return { g, pose(on) { parts.forEach((p, i) => clips.setMatrixAt(i, held(p[0], p[1], p[2], on, -1))); clips.instanceMatrix.needsUpdate = true; } };
}

// two electromagnets, each with its own cells, side by side: list = [{ n clips, cells, steel, text }, ...]; 10 turns each
function buildPair(scene, list) {
  const g = new THREE.Group(); scene.add(g); const Y = 2.35, X = 1.95, R = rng(17), homes = list.map((l, j) => pile(R, 26, 0.62, 0.22).map((c) => { c.p.x += (j * 2 - 1) * X; return c; })), N = 52;
  mesh(rbox(13, 0.3, 0.5, 0.05), real("wood", "#a9764a", { roughness: 0.5 }), g, 0, Y + 2.72, 0); const clips = new THREE.InstancedMesh(clipGeo(), steelM("#d5dade"), N); clips.frustumCulled = false; clips.castShadow = clips.receiveShadow = true; g.add(clips); let c = 0;
  const loops = list.map((l, j) => {
    const x = (j * 2 - 1) * X, m = magnet(g, 10, PITCH), at = V(x, Y, 0); m.g.position.copy(at); if (l.steel) m.g.children[0].material = new THREE.MeshStandardMaterial({ color: "#f2f6fa", metalness: 0.7, roughness: 0.22 });
    const bx = l.cells > 1 ? [x - 0.98, x + 0.98] : [x], bz = -1.25, box = bx.map((q) => cellBox(g, q, bz)); if (box[1]) wire(g, "#2a2e33", 0.042).path([box[0].plus, box[0].plus.clone().add(V(0.02, 0.1, 0.1)), box[1].minus.clone().add(V(-0.02, 0.1, 0.1)), box[1].minus]);
    const h0 = helix(0).add(at), h1 = helix(10).add(at), a = box[0].minus, b = box[box.length - 1].plus;
    const A = wire(g, "#c8322b", WR, 80).path([h0, h0.clone().add(V(-0.3, 0.02, 0.05)), V(x - 0.75, 1.75, -0.35), V(lerp(x - 0.95, a.x, 0.9), 0.75, -0.95), a]), B = wire(g, "#c8322b", WR, 80).path([h1, h1.clone().add(V(0.3, 0.05, 0)), V(x + 0.8, 2.3, -0.35), V(lerp(x + 0.95, b.x, 0.9), 0.8, -0.95), b]);
    for (let i = 0; i < 26; i++) clips.setMatrixAt(c++, i < l.n ? held(homes[j][i], hang(i, l.n), at, 1, -1) : M4.compose(homes[j][i].p, homes[j][i].q, ONE));
    const card = label(l.text, { w: 1.75, h: 0.46 }); card.position.set(x, 4.13, 0.2); g.add(card); return { A, B, v: l.cells };
  });
  const e = dots(52, 0.055, electronM()); g.add(e.mesh);
  return { g, pose(time) { loops.forEach((l, j) => { for (let k = 0; k < 26; k++) { const u = (time * 0.14 * l.v + (k % 13) / 13) % 1; e.set(j * 26 + k, k < 13 ? l.A.curve.getPointAt(1 - u) : l.B.curve.getPointAt(u), smooth(0, 0.06, u) * (1 - smooth(0.94, 1, u))); } }); e.done(); } };
}

// ------------------------------------------------------------------ set 3: scrapyard magnet
const yard = {};
function buildYard(scene) {
  const g = yard.g = new THREE.Group(); scene.add(g); const R = rng(23), rust = (c) => real("emagRust", c, { metalness: 0.55, roughness: 0.62 });
  const gr = new THREE.PlaneGeometry(40, 26, 90, 60); { const p = gr.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.12 * Math.sin(p.getX(i) * 0.9) * Math.cos(p.getY(i) * 1.1) - 0.05); gr.computeVertexNormals(); } const gm = mesh(gr, real("emagDirt", "#8b7355", { roughness: 1 }), g, 0, 0, -5); gm.rotation.x = -Math.PI / 2;
  // six kinds of scrap
  const ib = new THREE.Shape(); [[-0.2, -0.25], [0.2, -0.25], [0.2, -0.19], [0.03, -0.17], [0.03, 0.17], [0.2, 0.19], [0.2, 0.25], [-0.2, 0.25], [-0.2, 0.19], [-0.03, 0.17], [-0.03, -0.17], [-0.2, -0.19]].forEach((p, i) => (i ? ib.lineTo(...p) : ib.moveTo(...p))); const beam = new THREE.ExtrudeGeometry(ib, { depth: 1.7, bevelEnabled: false }); beam.translate(0, 0, -0.85);
  const gear = new THREE.Shape(); for (let k = 0; k < 64; k++) { const a = k / 64 * 6.2832, r = [0.42, 0.52, 0.52, 0.42][k % 4]; k ? gear.lineTo(Math.cos(a) * r, Math.sin(a) * r) : gear.moveTo(r, 0); } const hole = new THREE.Path(); hole.absarc(0, 0, 0.14, 0, 6.2832); gear.holes.push(hole); for (let j = 0; j < 5; j++) { const h = new THREE.Path(); h.absarc(0.27 * Math.cos(j * 1.2566), 0.27 * Math.sin(j * 1.2566), 0.08, 0, 6.2832); gear.holes.push(h); }
  const gg = new THREE.ExtrudeGeometry(gear, { depth: 0.13, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 2 }); gg.translate(0, 0, -0.065);
  const plate = new THREE.BoxGeometry(1.1, 0.8, 0.035, 14, 10, 1); { const p = plate.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + 0.22 * Math.sin(p.getX(i) * 2.6) + 0.1 * Math.cos(p.getY(i) * 4 + p.getX(i))); plate.computeVertexNormals(); }
  const pipe = lathe([[0.13, -0.8], [0.17, -0.8], [0.17, 0.8], [0.13, 0.8], [0.13, -0.8]], 28), rim = lathe([[0.1, -0.02], [0.3, -0.03], [0.36, 0.1], [0.42, 0.12], [0.5, 0.2], [0.54, 0.2], [0.52, 0.14], [0.45, 0.06], [0.45, -0.12], [0.54, -0.2], [0.5, -0.21], [0.4, -0.15], [0.36, -0.08], [0.1, -0.08], [0.1, -0.02]], 44), can = lathe([[0, -0.22], [0.15, -0.22], [0.16, -0.2], ...Array.from({ length: 13 }, (_, k) => [0.155 + 0.006 * (k % 2), -0.16 + k * 0.027]), [0.16, 0.21], [0.14, 0.21], [0.14, -0.19], [0, -0.19]], 28);
  const kinds = [[beam, rust("#9a7a66"), 9], [gg, rust("#8d8f92"), 10], [plate, real("emagPaint", "#3f7fa6", { metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide }), 9], [pipe, rust("#a08d7e"), 12], [rim, real("emagRust", "#d4d9dd", { metalness: 0.85, roughness: 0.4 }), 9], [can, std("#c9cfd4", { metalness: 0.95, roughness: 0.32 }), 12], [plate, real("emagPaint", "#c25a35", { metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide }), 7]];
  yard.sets = kinds.map(([geo, mat, n]) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; });
  const all = []; kinds.forEach(([, , n], s) => { for (let i = 0; i < n; i++) all.push([s, i]); }); yard.held = [];
  let taken = 0; const spots = [[0, 0, -0.3, 0], [1, 0.62, -0.18, 0.25], [2, -0.5, -0.22, 0.42], [3, 0.2, -0.34, 0.66], [4, -0.66, -0.3, -0.3], [6, 0.52, -0.24, -0.5], [5, -0.05, -0.78, 0.15], [1, -0.2, -0.72, -0.35], [3, 0.35, -0.7, -0.1], [5, 0.75, -0.62, 0.1]];
  const used = {}; spots.forEach(([s, x, y, z]) => { const i = used[s] = (used[s] == null ? -1 : used[s]) + 1; taken++;
    const flat = s === 3 ? E(1.45, R() * 3, 0.1) : s === 0 ? E(0.06, 0.9, 0.06) : s === 5 ? E(1.0, R() * 6, 0.3) : s === 4 ? E(0.15, R() * 6, 0.12) : E(-1.45 + 0.25 * R(), R() * 6, 0);
    yard.held.push({ s, i, h: { p: V(x, y, z), q: flat }, home: { p: V(x * 1.35, 1.25 + 0.25 * R() + (y + 0.8) * 0.5, z * 1.35), q: E(R() - 0.5 + (s === 4 ? 0 : 1.2), R() * 6, R() - 0.5) } }); });
  all.filter(([s, i]) => !(i <= (used[s] == null ? -1 : used[s]))).forEach(([s, i], k, L) => { const q = Math.sqrt((k + 0.5) / L.length), f = k * 2.4, rad = 2.9 * q; yard.sets[s].setMatrixAt(i, M4.compose(V(Math.cos(f) * rad * 1.15, 0.2 + 1.15 * Math.pow(1 - q, 0.8) * (0.75 + 0.35 * R()), Math.sin(f) * rad * 0.9 - 0.2), E(R() * 3, R() * 6, R() * 3), ONE)); });
  // the magnet: ribbed steel pan with the coil inside, three chains, hook, cable
  const m = yard.m = new THREE.Group(); g.add(m); const paint = real("emagPaint", "#e2a01f", { metalness: 0.25, roughness: 0.45 }), dark = std("#33383d", { metalness: 0.85, roughness: 0.45 });
  mesh(lathe([[0, 0.02], [0.95, 0.02], [0.97, 0], [1.24, 0], [1.28, 0.04], [1.28, 0.42], [1.2, 0.5], [0.55, 0.56], [0.5, 0.72], [0.3, 0.76], [0, 0.76]], 72), paint, m); mesh(lathe([[0, -0.015], [0.42, -0.015], [0.44, 0.03]], 60), dark, m); mesh(new THREE.RingGeometry(0.46, 0.94, 64), dark, m, 0, -0.004, 0).rotation.x = Math.PI / 2;
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.2832, r = mesh(rbox(0.07, 0.42, 0.09, 0.02, 0.012), paint, m, Math.cos(a) * 1.3, 0.22, Math.sin(a) * 1.3); r.rotation.y = -a + Math.PI / 2; const b = mesh(cyl(0.045, 0.045, 0.05, 6), dark, m, Math.cos(a + 0.26) * 1.05, 0.53, Math.sin(a + 0.26) * 1.05); b.rotation.y = a; }
  const link = new THREE.TorusGeometry(0.085, 0.026, 8, 18); link.scale(0.72, 1.15, 1); const links = new THREE.InstancedMesh(link, steelM("#8a9096"), 45); links.castShadow = true; links.frustumCulled = false; m.add(links); let n = 0;
  for (let j = 0; j < 3; j++) { const a = j * 2.0944 + 0.5, A = V(Math.cos(a) * 1.0, 0.55, Math.sin(a) * 1.0), B = V(0, 2.55, 0), dir = B.clone().sub(A), qd = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()); for (let k = 0; k < 15; k++) links.setMatrixAt(n++, M4.compose(A.clone().addScaledVector(dir, (k + 0.5) / 15), qd.clone().multiply(E(0, k % 2 ? 1.57 : 0, 0)), ONE)); const e = mesh(new THREE.TorusGeometry(0.11, 0.04, 10, 24), dark, m, A.x, 0.55, A.z); e.rotation.y = -a; }
  mesh(new THREE.TorusGeometry(0.16, 0.045, 12, 30), dark, m, 0, 2.66, 0); const hk = []; for (let k = 0; k <= 16; k++) { const a = -2.6 + k / 16 * 4.4; hk.push(V(Math.cos(a) * 0.17, 2.93 + Math.sin(a) * 0.19, 0)); } hk.push(V(0.0, 3.25, 0), V(0, 3.45, 0)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hk), 60, 0.06, 12), dark, m);
  mesh(rbox(0.5, 0.62, 0.3, 0.1, 0.05), paint, m, 0, 3.7, 0); for (const s of [-1, 1]) mesh(cyl(0.028, 0.028, 9, 10), dark, m, s * 0.15, 8.4, 0);
  const cb = []; for (let k = 0; k <= 200; k++) { const u = k / 200, a = u * 6.2832 * 13; cb.push(V(0.42 + 0.35 * u + 0.09 * Math.cos(a), 0.72 + 5.2 * u, 0.1 + 0.09 * Math.sin(a))); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cb), 420, 0.028, 7), blackM(), m);
  yard.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#7fb0d3"); l.addColorStop(0.55, "#d7e3e6"); l.addColorStop(0.6, "#b7ab98"); l.addColorStop(1, "#8b7355"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(7px)"; const q = rng(4); for (let k = 0; k < 46; k++) { c.fillStyle = ["#8a6a55", "#6f7f8a", "#9c5b41", "#7d7468", "#54616b"][k % 5]; const x = q() * 1000 - 20, h = 26 + q() * 60 * (0.6 + 0.6 * Math.sin(x * 0.011) ** 2); c.fillRect(x, 325 - h, 30 + q() * 60, h + 20); } });
}
function poseYard(o) { const tip = V(o.x, o.y, 0); yard.m.position.copy(tip); yard.held.forEach((e) => { yard.sets[e.s].setMatrixAt(e.i, held(e.home, e.h, tip, o.on, o.fall == null ? -1 : o.fall, 0.35)); }); yard.sets.forEach((s) => { s.instanceMatrix.needsUpdate = true; }); }

const T = [1.05, 1.95, 0];
export default {
  id: "lab-emag", title: { en: "How do you make an electromagnet stronger?", vi: "Làm sao để nam châm điện mạnh hơn?" },
  scenes: [
    { name: "Question", dur: 8, en: "This nail with wire around it lifts paperclips. How can it lift more?", vi: "Một chiếc đinh sắt quấn dây có thể nhấc kẹp giấy. Làm sao để nó nhấc được nhiều hơn?", caps: [[0.8, 8, "How do you make an <b>electromagnet</b> stronger?"]],
      cam: [[0, [2.6, 2.6, 7.6], [0.5, 1.5, 0]], [8, [-1.4, 3.0, 9.4], [0.5, 2.5, 0]]] },
    { name: "Five turns", dur: 15, en: "Wind the wire five times around an iron nail, and close the switch. The blue dots are model electrons. The number of paperclips is an example.", vi: "Quấn 5 vòng dây quanh đinh sắt rồi đóng công tắc. Chấm xanh là mô hình dòng electron. Số kẹp giấy là số liệu ví dụ.", caps: [[0.8, 10.4, "<b>Coil</b> of wire"], [4.6, 10.4, "+ <b>iron core</b>"], [6.8, 10.4, "+ <b>current</b>"], [10.9, 15, "<b>5 turns</b> hold <b>3</b> paperclips."]],
      cam: [[0, [1.2, 3.6, 5.2], [0.1, 3.1, 0]], [4.0, [0.4, 3.7, 5.0], [0.1, 3.1, 0]], [6.6, [2.4, 3.4, 8.8], T], [10.2, [1.6, 2.8, 8.4], [0.8, 2.0, 0]], [15, [0.4, 2.6, 7.4], [0.2, 2.15, 0]]] },
    { name: "Ten turns", dur: 14.5, en: "Without a current, the iron core loses its magnetism. We add five turns, keep the current and the nail the same, and test again.", vi: "Tắt điện: lõi sắt mất từ tính nên kẹp giấy rơi. Quấn thêm 5 vòng, dòng điện và đinh giữ nguyên, rồi thử lại.", caps: [[1.0, 5.2, "Switch off: the clips <b>drop</b>."], [5.6, 10.6, "Add 5 more turns."], [11, 14.5, "<b>10 turns</b> hold <b>6</b> paperclips."]],
      cam: [[0, [1.8, 2.8, 8.2], [0.9, 1.9, 0]], [3.0, [1.4, 2.8, 7.6], [0.7, 1.9, 0]], [5.0, [0.5, 3.6, 5.4], [0.1, 2.9, 0]], [7.0, [2.0, 3.0, 8.4], T], [10.6, [1.2, 2.6, 7.6], [0.5, 1.95, 0]], [14.5, [0.2, 2.5, 7.4], [0.2, 2.15, 0]]] },
    { name: "Three factors", dur: 16, flow: true, en: "We change one thing at a time: the turns of wire, the current, or the core, which is steel or soft iron. The numbers of clips are examples.", vi: "Ba yếu tố, mỗi lần chỉ đổi một: số vòng dây; dòng điện (1 pin hay 2 pin, chấm electron chạy nhanh hơn); vật liệu làm lõi (thép hay sắt non). Số kẹp giữ được là ví dụ.", caps: [[0.6, 4.6, "<b>More turns</b> <i>→</i> stronger"], [5.4, 10.2, "<b>Greater current</b> <i>→</i> stronger"], [11.0, 16, "<b>Soft iron core</b> <i>→</i> stronger than steel"]],
      cam: [[0, [-0.8, 2.7, 9.6], [0, 2.45, 0]], [4.79, [0.6, 2.7, 9.3], [0, 2.45, 0]], [4.8, [-1.1, 3.3, 9.9], [0, 2.3, 0]], [10.39, [0.9, 3.2, 9.5], [0, 2.3, 0]], [10.4, [-1.0, 3.2, 9.7], [0, 2.3, 0]], [16, [0.8, 3.1, 9.2], [0, 2.3, 0]]] },
    { name: "Scrapyard", dur: 12.5, en: "This crane has a very large electromagnet. It picks up iron and steel when the current is on, and drops them when it is off.", vi: "Cần cẩu ở bãi phế liệu dùng nam châm điện rất lớn: có dòng điện thì hút sắt thép, ngắt dòng điện thì thả ra.", caps: [[0.8, 7.6, "Current <b>on</b>: the crane lifts steel."], [8.2, 12.5, "Current <b>off</b>: it drops."]],
      cam: [[0, [4.8, 3.6, 11.4], [0, 2.3, 0]], [4.0, [3.0, 2.6, 10.2], [0, 1.9, 0]], [7.6, [0.6, 2.2, 11.4], [0, 2.5, 0]], [12.5, [-1.8, 2.6, 11.4], [0, 2.1, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The nails and the currents are the same. Look at the coils. Which magnet is stronger?", ans: "The right one! It has more turns.", vi: "Hai đinh sắt giống nhau, cùng dòng điện. Hãy đếm số vòng dây. Bên nào là nam châm mạnh hơn?", caps: [[0.6, 10, "Same current. Same core."], [2.4, 10, "Which is stronger: <b>left</b> or <b>right</b>?"], [10.5, 14, "<b class='big'>Right!</b> More turns."]],
      cam: [[0, [0.8, 3.7, 6.4], [0, 3.3, 0]], [10, [-0.8, 3.7, 6.0], [0, 3.3, 0]], [10.01, [-0.8, 2.6, 8.6], [0, 2.15, 0]], [14, [0.6, 2.5, 8.2], [0, 2.1, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = scene.background = room(), B = bench(18, 8); scene.add(B); buildOne(scene); buildYard(scene);
    const row = buildRow(scene, [{ x: -2.7, turns: 5, n: 3 }, { x: -0.9, turns: 10, n: 6 }, { x: 0.9, turns: 15, n: 8 }, { x: 2.7, turns: 20, n: 11 }], 2.7), duo = buildRow(scene, [{ x: -1.05, turns: 9, pitch: 0.165, n: 5 }, { x: 1.05, turns: 18, pitch: 0.0825, n: 10 }], 1.3);
    const more = buildPair(scene, [{ n: 6, cells: 1, text: "1 cell" }, { n: 11, cells: 2, text: "2 cells" }]), core = buildPair(scene, [{ n: 4, cells: 1, steel: true, text: "steel core" }, { n: 6, cells: 1, text: "soft iron core" }]);
    return function frame(k, t, time) {
      const y = k === 4; one.g.visible = k < 3; row.g.visible = k === 3 && t < 4.795; more.g.visible = k === 3 && t >= 4.795 && t < 10.395; core.g.visible = k === 3 && t >= 10.395; duo.g.visible = k === 5; yard.g.visible = y; B.visible = !y; scene.background = y ? yard.bg : bg; S.key.intensity = y ? 3.2 : 2.7; S.hemi.intensity = y ? 0.9 : 0.5; S.rim.intensity = y ? 1.2 : 2.2; S.fill.intensity = 0.8;
      if (k === 0) poseOne({ y: lerp(LOW, TOP, seg(t, 1.6, 5.0)), turns: 10, sw: 1, on: 1, n: 6 }, time);
      else if (k === 1) { const s = seg(t, 6.8, 7.4); poseOne({ y: lerp(TOP, LOW, seg(t, 4.4, 6.6)) + (TOP - LOW) * seg(t, 7.8, 10.6), turns: 5 * lin(t, 0.8, 4.0) + 0.001, sw: s, on: s >= 0.99 ? 1 : 0, n: 3 }, time); }
      else if (k === 2) { const a = seg(t, 1.2, 1.7), b = seg(t, 8.0, 8.5), off = t > 1.25 && t < 8.45; poseOne({ y: lerp(TOP, LOW, seg(t, 6.2, 7.9)) + (TOP - LOW) * seg(t, 8.7, 11.2), turns: 5 + 5 * lin(t, 3.2, 6.0), sw: 1 - a + b, on: off ? 0 : 1, n: t < 6 ? 3 : 6, fall: t >= 1.25 && t < 5 ? t - 1.25 : null }, time); }
      else if (k === 3) { if (t < 4.795) row.pose(1); else (t < 10.395 ? more : core).pose(time); } else if (k === 5) duo.pose(t < 10 ? 0 : 1);
      else { const up = seg(t, 3.6, 6.8), down = seg(t, 0.4, 3.0); poseYard({ x: 0, y: lerp(3.7, 1.75, down) + 2.0 * up, on: t > 3.1 ? 1 : 0, fall: t > 8.6 ? t - 8.6 : null }); }
    };
  }
};

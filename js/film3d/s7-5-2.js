// Film "Can one test tell you it is a metal?" - Science 7, topic 5.2 Comparing metals and non-metals: test, compare, decide.
// Own samples: a dull zinc rod (X), a graphite rod (Y), silicon (Z). Graphite conducts, so one test alone misleads.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, cyl, std, backdrop, studio, bench, label } from "./core.js";
import { lathe, steel, hump } from "./lab-metalacid.js";
import { rbox } from "./lab-dissolve.js";
import { cellBox, wire, plastic, steelM, picture } from "./lab-emag.js";
import { lamp } from "./ammeter.js";
import { block, hammer, raised, lump } from "./s7-5-1.js";

LOOKS.s752Zinc = "float n = fbm(q * 5.), l = vn(vec3(q.x * 6., q.y * 50., q.z * 50.)); hgt = .003 * n + .001 * l; tint = vec3(.72 + .34 * n + .1 * l);";
LOOKS.s752Graph = "float l = vn(vec3(q.x * 9., q.y * 60., q.z * 60.)), m = vn(q * 34.); hgt = .0014 * l + .001 * m; tint = vec3(.84 + .2 * l + .1 * m);";
LOOKS.s752Break = "float m = vn(q * 60.), k = vn(q * 23.); hgt = .02 * k + .008 * m; tint = vec3(.7 + .6 * m);";
LOOKS.s752Silicon = "float n = vn(q * 5.), l = vn(vec3(q.x * 26., q.y * 4., q.z * 26.)); hgt = .006 * l; tint = mix(vec3(.72, .80, .96), vec3(1.05, 1.03, 1.02), n) * (.9 + .16 * l);";
const RL = 2.2, RR = 0.13, Y0 = 0.62, SP = 0.8, XC = 1.5;
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3();
const zincM = () => real("s752Zinc", "#777c81", { roughness: 0.72, metalness: 0.35 }), graphM = () => real("s752Graph", "#54575c", { roughness: 0.55, metalness: 0.3 });

// ------------------------------------------------------------------ rods X and Y on their stands, name cards, file, presses
/** round bar along x whose points can be moved down: bend(d) as a bar on two rollers pressed in the middle */
function rod(parent, mat, x0 = -RL / 2, x1 = RL / 2) {
  const C = new THREE.CylinderGeometry(RR, RR, x1 - x0, 48, 60); C.rotateZ(Math.PI / 2); C.translate((x0 + x1) / 2, 0, 0); const p = C.attributes.position, P = p.array.slice(), o = mesh(C, mat, parent); let last = -1;
  o.bend = (d) => { if (d === last) return; last = d; for (let i = 0; i < p.count; i++) { const x = P[i * 3], u = Math.abs(x) / SP, f = u < 1 ? 1 - 1.5 * u * u + 0.5 * u * u * u : -1.5 * (u - 1), s = d / SP * (u < 1 ? 3 * u - 1.5 * u * u : 1.5) * Math.sign(x), y = P[i * 3 + 1]; p.setXYZ(i, x - y * s / Math.hypot(1, s) - 0.25 * d * s * Math.min(u, 1) * 0.5, -d * f + y / Math.hypot(1, s), P[i * 3 + 2]); } p.needsUpdate = true; C.computeVertexNormals(); }; return o;
}
function tray(scene) {
  const g = new THREE.Group(); scene.add(g); const wood = real("wood", "#d8b07c", { roughness: 0.7 }), st = steel("#aeb6bc", 0.3), T = { g };
  T.stands = new THREE.Group(); T.rollers = new THREE.Group(); g.add(T.stands, T.rollers);
  for (const s of [-1, 1]) for (const e of [-1, 1]) {
    const sh = new THREE.Shape(); sh.moveTo(-0.3, 0); sh.lineTo(0.3, 0); sh.lineTo(0.24, Y0 + 0.06); sh.lineTo(0.15, Y0 + 0.06); sh.lineTo(0, Y0 - RR * 1.42); sh.lineTo(-0.15, Y0 + 0.06); sh.lineTo(-0.24, Y0 + 0.06); sh.closePath();
    const v = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012 }), wood, T.stands, s * XC + e * 0.78 - 0.07, 0, 0); v.rotation.y = Math.PI / 2;
    const r = mesh(cyl(0.1, 0.1, 0.8, 32), st, T.rollers, s * XC + e * SP, Y0 - RR - 0.1, 0); r.rotation.x = Math.PI / 2; mesh(rbox(0.3, Y0 - RR - 0.12, 0.72, 0.03), real("s752Zinc", "#3f6a86", { roughness: 0.5 }), T.rollers, s * XC + e * SP, (Y0 - RR - 0.12) / 2, 0);
  }
  T.x = rod(g, zincM()); T.x.position.set(-XC, Y0, 0); const gm = graphM(); T.y = rod(g, gm); T.y.position.set(XC, Y0, 0); T.y.bend(0);
  T.half = [-1, 1].map((s) => { const h = new THREE.Group(); g.add(h); const r = rod(h, gm, s < 0 ? -RL / 2 : 0, s < 0 ? 0 : RL / 2); r.position.x = -s * SP; r.position.y = RR; r.bend(0); const c = mesh(new THREE.SphereGeometry(RR * 0.985, 40, 24), real("s752Break", "#6a6e74", { roughness: 0.45, metalness: 0.35 }), h, -s * SP, RR, 0); c.scale.x = 0.3; return h; });
  T.cards = ["X", "Y"].map((n, k) => { const c = label(n, { w: 0.62, h: 0.52, size: 0.78 }); c.position.set((k ? 1 : -1) * XC, 0.27, 0.95); c.rotation.x = -0.32; g.add(c); return c; });
  const al = picture(256, 64, (c) => { c.fillStyle = "#000"; c.fillRect(0, 0, 256, 64); const R = rng(4); for (let k = 0; k < 420; k++) { const y = R() * 64, a = 10 + 46 * R() * R(), b = 246 - 46 * R() * R(); c.strokeStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); } }); al.colorSpace = THREE.NoColorSpace; al.rotation = Math.PI / 2; al.center.set(0.5, 0.5);
  const patch = (m, s) => { const G = new THREE.CylinderGeometry(RR * 1.012, RR * 1.012, 1, 48, 1, true, 0, Math.PI * 1.1); G.rotateZ(Math.PI / 2); G.rotateX(-0.2); const o = mesh(G, m, g, s * XC, Y0, 0); o.castShadow = false; o.renderOrder = 1; return o; };
  T.px = patch(new THREE.MeshPhysicalMaterial({ color: "#f4f7fa", metalness: 1, roughness: 0.17, alphaMap: al, transparent: true, side: THREE.DoubleSide }), -1); T.py = patch(new THREE.MeshPhysicalMaterial({ color: "#5d6065", metalness: 0.2, roughness: 0.7, alphaMap: al, transparent: true, side: THREE.DoubleSide }), 1);
  // a file with a wooden handle that leaves the picture
  const F = T.file = new THREE.Group(); g.add(F); const cut = picture(512, 128, (c) => { c.fillStyle = "#8d959b"; c.fillRect(0, 0, 512, 128); for (const [s, a] of [[1, "rgba(30,34,38,.75)"], [-1, "rgba(235,240,244,.5)"]]) { c.strokeStyle = a; c.lineWidth = 2; for (let k = -30; k < 90; k++) { c.beginPath(); c.moveTo(k * 7, 0); c.lineTo(k * 7 + s * 60, 128); c.stroke(); } } }); cut.wrapS = THREE.RepeatWrapping; cut.repeat.set(2, 1);
  const fm = std("#c5ccd1", { map: cut, metalness: 0.85, roughness: 0.4 }), sd = steel("#8b9399", 0.45); mesh(new THREE.BoxGeometry(2.3, 0.09, 0.4), [sd, sd, fm, fm, sd, sd], F, 0.35, 0.045, 0); mesh(new THREE.ConeGeometry(0.12, 0.5, 4), sd, F, 1.7, 0.045, 0).rotation.z = -Math.PI / 2;
  const h = lathe([[0.0001, 0], [0.1, 0], [0.14, 0.08], [0.15, 0.3], [0.21, 0.8], [0.19, 1.4], [0.2, 4]], real("wood", "#b06f36", { roughness: 0.4, clearcoat: 0.4 }), F, 32); h.rotation.z = -Math.PI / 2; h.position.set(1.85, 0.045, 0);
  T.press = [-1, 1].map((s) => { const p = new THREE.Group(); g.add(p); p.position.x = s * XC; mesh(cyl(0.16, 0.16, 7, 40), st, p, 0, 3.75, 0); const n = mesh(cyl(0.15, 0.15, 0.5, 40), st, p, 0, 0.15, 0); n.rotation.x = Math.PI / 2; mesh(rbox(0.44, 0.24, 0.5, 0.05), st, p, 0, 0.3, 0); return p; });
  const R = rng(3), I = T.bits = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.03), std("#4a4d52", { roughness: 0.5, flatShading: true }), 26); I.castShadow = true; I.frustumCulled = false; g.add(I); T.b = []; for (let k = 0; k < 26; k++) T.b.push({ x: (R() - 0.5) * 1.6, z: (R() - 0.5) * 1.6, u: 0.6 + R(), s: 0.4 + R() });
  return T;
}
function poseTray(T, o) {   // d: X pressed down; snap: seconds since Y broke; fx, fy: polished 0..1
  T.rollers.visible = !!o.rollers; T.stands.visible = !o.rollers; T.x.bend(o.d || 0); const br = o.snap > 0; T.y.visible = !br; T.half.forEach((h, k) => { h.visible = br; if (!br) return; const s = k ? 1 : -1, a = 0.56 * Math.min(1, 7 * o.snap * o.snap) + 0.05 * hump(o.snap, 0.38, 0.45, 0.45, 0.6) * -1; h.position.set(XC + s * (SP + 0.02 * seg(o.snap, 0.3, 0.8)), Y0 - RR, 0); h.rotation.z = s * a; });
  T.bits.visible = br; if (br) { T.b.forEach((p, k) => { const e = Math.min(o.snap, 0.5 + 0.2 * p.u), y = Math.max(0.015, Y0 + p.u * e * 1.6 - 4.5 * e * e); M4.compose(A.set(XC + p.x * e * 1.1, y, p.z * e * 0.9), QI.setFromEuler(new THREE.Euler(k + e * 6, k * 2, e * 5)), B.setScalar(p.s)); T.bits.setMatrixAt(k, M4); }); T.bits.instanceMatrix.needsUpdate = true; }
  T.press.forEach((p, k) => { p.visible = !!o.rollers; p.position.y = Y0 + RR + (k ? (o.py ?? 2) : (o.px ?? 2)) - 0.0 + 0; });
  T.cards.forEach((c) => { c.position.y = o.rollers ? 0.26 : 0.27; c.position.z = o.rollers ? 1.55 : 0.95; }); const patch = (m, f, y) => { m.visible = f > 0.01; m.scale.x = Math.max(0.01, 1.25 * f); m.position.y = y; }; patch(T.px, o.fx || 0, Y0); patch(T.py, br ? 0 : o.fy || 0, Y0); T.file.visible = !!o.file; if (o.file) { T.file.position.set(o.file[0], Y0 + RR + (o.file[1] || 0), o.file[2] || 0); T.file.rotation.set(0, -0.62, 0); T.file.translateX(o.file[3] || 0); }
}

// ------------------------------------------------------------------ test circuit
function clipG(parent, color) {
  const g = new THREE.Group(); parent.add(g); const st = steelM("#c3c9cf"), jaw = new THREE.Shape(); jaw.moveTo(-0.62, 0.03); jaw.lineTo(-0.34, 0.012); for (let k = 0; k < 7; k++) { const x = -0.32 + k * 0.05; jaw.lineTo(x, 0.03); jaw.lineTo(x + 0.025, 0.002); } jaw.lineTo(0.05, 0.012); jaw.lineTo(0.05, 0.06); jaw.lineTo(-0.38, 0.14); jaw.lineTo(-0.62, 0.12); jaw.closePath();
  const G = new THREE.ExtrudeGeometry(jaw, { depth: 0.16, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.012, bevelSegments: 2 }); G.translate(0.55, 0, -0.08); const J = [1, -1].map((s) => { const p = new THREE.Group(); p.position.x = -0.55; g.add(p); const m = mesh(G, s < 0 ? Object.assign(st.clone(), { side: THREE.DoubleSide }) : st, p); m.scale.y = s; return p; });
  const b = mesh(lathe([[0.03, -1.3], [0.08, -1.3], [0.085, -1.24], [0.08, -1.18], [0.085, -1.1], [0.12, -0.98], [0.19, -0.82], [0.2, -0.62], [0.185, -0.52], [0.15, -0.5]], plastic(color), g, 40).geometry, plastic(color), g); g.remove(g.children[g.children.length - 2]); b.rotation.z = -Math.PI / 2; b.scale.z = 0.8; return { g, open(a) { J[0].rotation.z = a; J[1].rotation.z = -a; } };
}
function circuit(scene) {
  const g = new THREE.Group(); scene.add(g); const Z = 1.0, Y = 0.5, box = cellBox(g, 1.5, -1.0), L = lamp(g, -1.2, -0.8), a = clipG(g, "#24282d"), b = clipG(g, "#c8322b"), w = [wire(g, "#24282d"), wire(g, "#24282d"), wire(g, "#c8322b")]; w[0].path([box.minus, V(0.25, 0.1, -0.95), V(-0.2, 0.08, -0.6), V(-0.5, 0.2, -0.75), L.b]); w[1].path([L.a, V(-2.1, 0.26, -0.75), V(-3.05, 0.07, -0.2), V(-3.3, 0.1, 0.6), V(-2.9, 0.4, Z), V(-2.1, Y, Z)]);
  const wood = real("wood", "#d8b07c", { roughness: 0.7 }); for (const s of [-1, 1]) mesh(rbox(0.16, Y - RR, 0.5, 0.02), wood, g, s * 0.42, (Y - RR) / 2, Z); const R = [rod(g, zincM()), rod(g, graphM())]; R.forEach((r) => { r.position.set(0, Y, Z); r.bend(0); }); a.g.position.set(-0.92, Y, Z); a.open(0.2); b.g.rotation.y = Math.PI;
  const C = ["X", "Y"].map((n) => { const c = label(n, { w: 0.62, h: 0.52, size: 0.78 }); c.position.set(0, 0.28, Z + 0.62); c.rotation.x = -0.32; g.add(c); return c; });
  return { g, set(k, grip) { R.forEach((r, i) => { r.visible = i === k; C[i].visible = i === k; }); const x = lerp(1.75, 0.92, seg(grip, 0, 0.75)), y = Y + 0.22 * (1 - seg(grip, 0.1, 0.7)); b.g.position.set(x, y, Z); b.open(lerp(0.36, 0.2, seg(grip, 0.75, 1))); w[2].path([V(x + 1.28, y, Z), V(x + 1.9, y - 0.12, Z - 0.1), V(3.35, 0.09, 0.3), V(3.1, 0.09, -0.7), box.plus]); L.set(0.6 * seg(grip, 0.97, 1.08)); } };
}

// ------------------------------------------------------------------ results on a clipboard, pencil that opens, broken silicon
function board(parent, cols, rows) {
  const g = new THREE.Group(); parent.add(g); mesh(rbox(2.5, 3.0, 0.07, 0.03), real("wood", "#8c5b34", { roughness: 0.5, clearcoat: 0.2 }), g); const n = cols.length, tex = picture(920, 1100, (c) => {
    c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 920, 1100); c.textBaseline = "middle"; const wx = n > 1 ? 210 : 330, x0 = 920 - n * wx, h = 262; c.strokeStyle = "#3a4b58"; c.lineWidth = 6; c.fillStyle = "#dcebf2"; c.fillRect(20, 40, 880, 200); c.fillStyle = "#1b2a35"; c.textAlign = "center"; c.font = "700 150px 'Segoe UI', Arial"; cols.forEach((t, k) => c.fillText(t, x0 + (k + 0.5) * wx - 10, 146));
    rows.forEach(([t, ...v], r) => { const y = 240 + h * (r + 0.5); c.fillStyle = "#1b2a35"; c.textAlign = "left"; c.font = "700 118px 'Segoe UI', Arial"; c.fillText(t, 52, y); v.forEach((ok, k) => { const x = x0 + (k + 0.5) * wx - 10; c.lineWidth = 26; c.lineCap = c.lineJoin = "round"; c.strokeStyle = ok ? "#1f9c4d" : "#d5362f"; c.beginPath(); if (ok) { c.moveTo(x - 52, y + 4); c.lineTo(x - 14, y + 46); c.lineTo(x + 56, y - 48); } else { c.moveTo(x - 44, y - 44); c.lineTo(x + 44, y + 44); c.moveTo(x + 44, y - 44); c.lineTo(x - 44, y + 44); } c.stroke(); }); c.strokeStyle = "#3a4b58"; });
    c.lineWidth = 6; c.strokeRect(20, 40, 880, 200 + h * 3); for (let r = 0; r < 3; r++) { c.beginPath(); c.moveTo(20, 240 + h * r); c.lineTo(900, 240 + h * r); c.stroke(); } for (let k = 0; k < n; k++) { c.beginPath(); c.moveTo(x0 - 10 + k * wx, 40); c.lineTo(x0 - 10 + k * wx, 240 + h * 3); c.stroke(); } });
  mesh(new THREE.PlaneGeometry(2.24, 2.68), std("#ffffff", { map: tex, roughness: 0.85 }), g, 0, -0.08, 0.04).castShadow = false; const s = steel("#c3cad0", 0.25); mesh(rbox(1.0, 0.2, 0.12, 0.05), s, g, 0, 1.4, 0.09); mesh(new THREE.TorusGeometry(0.12, 0.03, 10, 28), s, g, 0, 1.53, 0.06); return g;
}
const P = { r: 0.36, L: 4.6, tip: 1.25, lead: 0.13 };
function pencil(parent) {   // tip at x = 0, body towards +x; the front half can be faded out
  const g = new THREE.Group(); parent.add(g); const hex = (a) => { const s = Math.PI / 3, q = ((a % s) + s) % s - s / 2; return P.r * 0.93 / Math.cos(q) * (1 - 0.02 * Math.cos(q * 6) ** 8); }, cone = (x) => 0.012 + 0.39 * x / P.tip, paint = new THREE.Color("#1f7a4a"), wood = new THREE.Color("#d9a466"), lead = new THREE.Color("#33363a");
  const half = (a0, m) => { const nx = 120, na = 96, pos = [], col = [], idx = []; for (let i = 0; i <= nx; i++) { const x = i < 90 ? P.tip * 1.08 * i / 90 : lerp(P.tip * 1.08, P.L, (i - 90) / 30); for (let j = 0; j <= na; j++) { const a = a0 + Math.PI * j / na, h = hex(a), c = cone(x), r = Math.min(h, c), k = c < P.lead ? lead : c < h - 0.001 ? wood : paint; pos.push(x, Math.cos(a) * r, Math.sin(a) * r); col.push(k.r, k.g, k.b); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const q = i * (na + 1) + j; idx.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx); G.computeVertexNormals(); return mesh(G, m, g); };
  const mat = () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.35, side: THREE.DoubleSide }); half(Math.PI, mat()); const fm = mat(); fm.transparent = true; const front = half(0, fm); front.renderOrder = 2;
  const sh = new THREE.Shape(); sh.moveTo(0, -0.012); sh.lineTo(P.tip * 0.98, -P.r); sh.lineTo(P.L, -P.r); sh.lineTo(P.L, P.r); sh.lineTo(P.tip * 0.98, P.r); sh.lineTo(0, 0.012); mesh(new THREE.ShapeGeometry(sh), real("wood", "#e0b27a", { roughness: 0.8 }), g, 0, 0, -0.004); const x1 = (P.lead - 0.012) / 0.39 * P.tip, l = lathe([[0.0001, 0], [0.01, 0], [P.lead, x1], [P.lead, P.L], [0.0001, P.L]], graphM(), g, 40); l.rotation.z = -Math.PI / 2;
  return { g, open(p) { front.visible = p < 0.99; fm.opacity = 1 - p; fm.depthWrite = p < 0.02; front.castShadow = p < 0.5; } };
}
function siliconLump(scene) {
  const R = rng(21), shell = [[0, -1, 0, 0]]; for (let k = 0; k < 17; k++) { const y = 1 - 2 * (k + 0.5) / 17, a = k * 2.39996, s = Math.sqrt(1 - y * y), n = V(Math.cos(a) * s, y, Math.sin(a) * s), h = Math.sqrt((n.x * 0.72) ** 2 + (n.y * 0.4) ** 2 + (n.z * 0.5) ** 2) * (0.84 + 0.26 * R()); shell.push([n.x, n.y, n.z, h + n.y * 0.38]); } const seeds = []; for (let k = 0; k < 24; k++) { const a = R() * 6.283, r = 0.62 * Math.sqrt(R()); seeds.push([Math.cos(a) * r, 0.05 + 0.65 * R(), Math.sin(a) * r * 0.7]); }
  return lump(scene, shell, seeds, real("s752Silicon", "#a9b4c4", { metalness: 0.92, roughness: 0.2 }), 9, new THREE.MeshStandardMaterial({ color: "#8f9cae", metalness: 0.9, roughness: 0.25, flatShading: true }), [-9, 9, 9]);
}

const S1 = 3.0, S2 = 6.7, BR = 7.5, HIT = 2.2;
export default {
  id: "s7-5-2", book: "s7", sec: "5.2", poster: 3, title: { en: "Can one test tell you it is a metal?", vi: "Một phép thử có đủ để biết đó là kim loại không?" },
  scenes: [
    { name: "Question", dur: 8, en: "These two rods are both grey and dull. Which one is a metal?", vi: "Hai thanh X và Y đều xám và xỉn. Chỉ một thanh là kim loại.", caps: [[0.8, 8, "Two dull grey rods."], [2.8, 8, "Which one is a <b>metal</b>?"]],
      cam: [[0, [-2.4, 2.5, 6.5], [0, 0.35, 0]], [8, [1.0, 2.1, 5.7], [0, 0.35, 0]]] },
    { name: "Electricity", dur: 13, flow: true, en: "First, test for electricity. Rod X lights the lamp, but rod Y lights it too! One test is not enough.", vi: "Thử dẫn điện: kẹp phải tiếp xúc tốt. X làm đèn sáng, Y cũng làm đèn sáng! Một phép thử chưa phân biệt được.", caps: [[0.8, 6.2, "Test 1: X lights the lamp."], [6.8, 10.0, "Y lights it too!"], [10.4, 13, "One test is <b>not enough</b>."]],
      cam: [[0, [-1.4, 3.2, 7.6], [0, 0.6, 0]], [6.39, [-0.4, 3.0, 7.2], [0, 0.6, 0]], [6.4, [1.4, 3.2, 7.6], [0, 0.6, 0]], [13, [0.4, 3.0, 7.0], [0, 0.6, 0]]] },
    { name: "Shine", dur: 14, flow: true, en: "Next, rub each rod clean and look carefully. X is shiny, but Y stays dull.", vi: "Giũa sạch bề mặt rồi quan sát kĩ: X sáng bóng, còn Y vẫn xỉn màu.", caps: [[0.8, 3.6, "Test 2: rub, then <b>examine</b>."], [4.4, 7.4, "X is <b class='hi'>shiny</b>."], [9.6, 14, "Y stays <b class='lo'>dull</b>."]],
      cam: [[0, [-2.0, 2.5, 6.0], [-0.9, 0.5, 0]], [5.6, [-2.1, 2.2, 4.6], [-1.2, 0.5, 0]], [8.0, [1.2, 2.3, 5.0], [1.2, 0.5, 0]], [10.6, [1.0, 2.2, 4.8], [1.2, 0.5, 0]], [13, [-0.2, 2.2, 5.6], [0, 0.4, 0]], [14, [-0.2, 2.2, 5.6], [0, 0.4, 0]]] },
    { name: "Bend", dur: 12, flow: true, en: "Now press down on the middle of each rod. X bends, but Y snaps because it is brittle.", vi: "Ấn xuống giữa thanh: X cong lại, còn Y gãy đôi vì giòn.", caps: [[0.8, 5.6, "Test 3: press. X <b class='hi'>bends</b>."], [7.6, 12, "Y <b class='lo'>snaps</b>: it is brittle."]],
      cam: [[0, [-1.8, 2.1, 6.0], [-0.5, 0.6, 0]], [5, [-0.8, 1.9, 5.6], [-0.3, 0.6, 0]], [7.4, [0.9, 1.9, 5.6], [0.3, 0.6, 0]], [12, [0.4, 2.1, 5.9], [0, 0.55, 0]]] },
    { name: "Pencil", dur: 14, flow: true, en: "X passes all three tests. It is zinc, a metal. Y is graphite from inside pencils, a special non-metal that conducts electricity.", vi: "X đạt cả ba phép thử: X là kẽm, một kim loại. Y là than chì trong ruột bút chì, một phi kim đặc biệt vì dẫn điện được.", caps: [[0.8, 5.0, "X passes all three: a <b class='hi'>metal</b>."], [5.8, 9.4, "Y is graphite, from inside pencils."], [9.9, 14, "A <b class='lo'>non-metal</b> that conducts!"]],
      cam: [[0, [-2.3, 2.3, 6.6], [-1.8, 1.45, 0]], [4.6, [-2.0, 2.2, 6.0], [-1.7, 1.45, 0]], [7.4, [1.7, 2.3, 6.4], [1.5, 0.7, 0]], [14, [2.2, 2.1, 5.6], [1.9, 0.6, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Z is shiny, but it shatters and does not light the lamp. Metal or non-metal?", ans: "It is a non-metal, called silicon.", vi: "Z sáng bóng, nhưng đập thì vỡ và không làm đèn sáng. Hãy nhìn cả ba phép thử.", caps: [[0.6, 10, "Z: look at <b>all</b> the tests."], [2.8, 10, "Metal or non-metal?"], [10.5, 14, "<b class='big'>Non-metal!</b> It is silicon."]],
      cam: [[0, [1.0, 2.7, 7.4], [0, 1.25, 0]], [14, [-0.8, 2.5, 6.9], [0, 1.25, 0]]] }
  ],
  build(S) {
    const { scene } = S, bn = bench(26, 9.6, "#93704f"); scene.add(bn); const T = tray(scene), C = circuit(scene), R = new THREE.Group(); scene.add(R); const b1 = board(R, ["X", "Y"], [["lamp", 1, 1], ["shiny", 1, 0], ["bends", 1, 0]]), pc = pencil(R), Q = new THREE.Group(); scene.add(Q); const b2 = board(Q, ["Z"], [["shiny", 1], ["bends", 0], ["lamp", 0]]), si = siliconLump(Q), H = hammer(Q);
    b1.position.set(-1.9, 1.5, -0.6); b1.rotation.set(-0.16, 0.1, 0); pc.g.position.set(0.4, 0.37, 0.25); pc.g.rotation.y = 0.16; b2.position.set(-1.35, 1.5, -0.6); b2.rotation.set(-0.16, 0.12, 0); si.g.position.set(1.25, 0.07, 0.0); const slab = mesh(rbox(3.4, 0.07, 2.6, 0.04), real("s752Break", "#59616a", { roughness: 0.75 }), Q, 1.45, 0.035, 0.0); slab.receiveShadow = true;
    const lab = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#6f8b99"); l.addColorStop(1, "#33454f"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(15px)"; const q = rng(6); c.fillStyle = "rgba(225,240,246,.5)"; for (const x of [90, 390, 690]) c.fillRect(x, 20, 200, 190); c.fillStyle = "rgba(30,42,50,.6)"; c.fillRect(0, 262, 960, 14); for (let k = 0; k < 15; k++) { c.fillStyle = ["rgba(210,120,80,.5)", "rgba(90,150,170,.55)", "rgba(230,225,205,.5)"][k % 3]; c.fillRect(30 + k * 62, 262 - 34 - q() * 50, 24, 80); } });
    return function frame(k, t) {
      T.g.visible = k === 0 || k === 2 || k === 3; C.g.visible = k === 1; R.visible = k === 4; Q.visible = k === 5; scene.background = lab; scene.environmentIntensity = 1.0; S.key.intensity = k === 1 ? 1.9 : 2.6; S.rim.intensity = 1.6;
      if (k === 0) poseTray(T, {});
      else if (k === 1) { const y = t >= 6.395, a = y ? t - 6.4 : t; C.set(y ? 1 : 0, lin(a, 1.0, y ? 2.5 : 2.8) * 1.1); }
      else if (k === 2) {
        const f = (t0) => { const a = seg(t, t0 - 0.9, t0), b = seg(t, t0 + 2.0, t0 + 3.0); return [0, 1.7 * (1 - a) + 1.9 * b, 0, 0.25 + 0.55 * Math.sin((t - t0) * 7.2) * a * (1 - b)]; }, u = t < 5.6 ? f(2.0) : f(7.6), s = t < 5.6 ? -1 : 1, n = t < 5.6 ? 2.0 : 7.6; u[0] = s * XC + 0.42 * Math.sin((t - n) * 1.9 - 0.4) * seg(t, n - 0.2, n + 0.3);
        poseTray(T, { fx: seg(t, 2.0, 3.8), fy: seg(t, 7.6, 9.4), file: t < 10.8 ? u : null });
      } else if (k === 3) { const d = 0.4 * seg(t, 1.9, 4.6), e = 0.05 * lin(t, S2 - 0.1, BR); poseTray(T, { rollers: true, fx: 1, fy: 1, d, px: lerp(0.9, 0, seg(t, 0.6, 1.9)) - d + 0.75 * seg(t, 5.2, 6.4), snap: t - BR, py: lerp(0.9, 0, seg(t, 5.4, S2)) - e - 0.12 * seg(t, BR, BR + 0.12) + 0.9 * seg(t, 8.4, 9.8) }); T.y.bend(t < BR ? e : 0); T.px.visible = false; T.py.visible = false; }
      else if (k === 4) { pc.open(seg(t, 7.8, 9.2)); }
      else { const q = t - HIT; si.set(q); H.set(1.25, 0.07 + lerp(0.66, 0.25, lin(q, 0, 0.05)), 0.0, 0.24 * raised(t, [HIT]) + 0.5 * seg(q, 0.6, 1.6), q < 1.8); }
    };
  }
};

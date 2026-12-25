// Film "How are the elements arranged?" - Science 7, topic 2.5 Atoms, elements and the Periodic Table.
// A display case with real samples of the first 20 elements, laid out like the book's table. Own examples: sulfur, period of lithium, group of sodium.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, UP, studio, backdrop, bench, glass } from "./core.js";
import { lathe, lump, glow, steel } from "./lab-metalacid.js";
import { rbox } from "./lab-dissolve.js";
import { canvasTex } from "./s8-5-1.js";
import { zoomWindow } from "./s7-2-3.js";

LOOKS.s725Rock = "float n = fbm(q * 9.); hgt = .022 * n; tint = vec3(.6 + .75 * n);";
LOOKS.s725Wood = "float g = fbm(vec3(q.x * .5, q.y * 5., q.z * 5.)); hgt = .0015 * g; tint = vec3(.72 + .55 * g);";
LOOKS.s725Dull = "float n = fbm(q * 5.), s = vn(q * 40.); hgt = .008 * n + .001 * s; tint = vec3(.7 + .5 * n);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), QA = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3();
const GAP = 1.15, X = (c) => (c < 2 ? c : c + GAP) - 4.07, Y = (r) => 3.5 - r;
// symbol, column, row, metal, kind of sample, colour
export const EL = [["H", 1.575 + 0.0, 0, 0, "tube", "#ff6fae"], ["He", 7, 0, 0, "tube", "#ffc08a"], ["Li", 0, 1, 1, "metal", "#c9c9c6"], ["Be", 1, 1, 1, "rock", "#8f9499"], ["B", 2, 1, 0, "rock", "#33292a"], ["C", 3, 1, 0, "rock", "#2c2e31"], ["N", 4, 1, 0, "tube", "#b08cff"], ["O", 5, 1, 0, "tube", "#cfe3ff"], ["F", 6, 1, 0, "gas", "#f1f0b0"], ["Ne", 7, 1, 0, "tube", "#ff4a1c"],
  ["Na", 0, 2, 1, "metal", "#d9d3ce"], ["Mg", 1, 2, 1, "coil", "#c4c8cb"], ["Al", 2, 2, 1, "foil", "#dfe3e6"], ["Si", 3, 2, 0, "rock", "#6f7c8c"], ["P", 4, 2, 0, "powder", "#a5281c"], ["S", 5, 2, 0, "sulfur", "#f3d327"], ["Cl", 6, 2, 0, "gas", "#c9dd5a"], ["Ar", 7, 2, 0, "tube", "#9a7bff"], ["K", 0, 3, 1, "metal", "#c3c8d2"], ["Ca", 1, 3, 1, "rock", "#a7a6a0"]];
const plaqueTex = (s, bg = "#f4ecd6") => canvasTex(320, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 320, 128); g.strokeStyle = "#a8874a"; g.lineWidth = 6; g.strokeRect(5, 5, 310, 118); g.fillStyle = "#1c2430"; g.font = "700 104px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 160, 70); });
const plaque = (s, parent, w = 0.7, h = 0.28) => { const m = mesh(rbox(w, h, 0.03, 0.012), std("#a8874a", { metalness: 0.8, roughness: 0.35 }), parent), f = mesh(new THREE.PlaneGeometry(w * 0.97, h * 0.95), std("#ffffff", { map: plaqueTex(s), roughness: 0.6 }), m, 0, 0, 0.0165); f.castShadow = false; return m; };
/** group of sulfur crystals: blunt eight-sided double pyramids */
function sulfurGeo(r, seed) { const G = new THREE.OctahedronGeometry(r, 0), p = G.attributes.position, R = rng(seed); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 0.72, clamp(p.getY(i) / r * 0.5 + 0.5) * 2.1 * r - 1.05 * r, p.getZ(i) * (0.85 + 0.1 * Math.round(R()))); G.computeVertexNormals(); return G; }
const SULF = () => new THREE.MeshPhysicalMaterial({ color: "#eec200", roughness: 0.22, clearcoat: 0.9, flatShading: true, emissive: "#7a5200", emissiveIntensity: 0.3 });
export function sulfur(parent, s, n = 11, seed = 3) { const g = new THREE.Group(), m = SULF(), R = rng(seed); parent.add(g); for (let k = 0; k < n; k++) { const a = k * 2.4, d = 0.2 * Math.sqrt(k) * s, c = mesh(sulfurGeo(s * Math.max(0.12, 0.36 - 0.013 * k + 0.12 * (R() - 0.3)), k + 5), m, g, Math.cos(a) * d, s * (0.2 - 0.008 * k), Math.sin(a) * d * 0.8); c.rotation.set((R() - 0.5) * 1.1, R() * 6, (R() - 0.5) * 1.3 - Math.cos(a) * 0.5); } return g; }

// ------------------------------------------------------------------ the display case
function caseOf20(scene) {
  const g = new THREE.Group(); scene.add(g); const wood = real("s725Wood", "#744a2e", { roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.3 }), W = X(7) - X(0) + 1, cx = (X(0) + X(7)) / 2, wall = mesh(new THREE.PlaneGeometry(40, 20), real("s725Dull", "#55656c", { roughness: 0.95 }), g, 0, 3, -0.75); wall.castShadow = false;
  const box = (x0, x1, y0, y1, z0, z1, m = wood) => mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, g, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  box(cx - W / 2 - 0.1, cx + W / 2 + 0.1, -0.1, 4.1, -0.6, -0.52); for (const [y0, y1] of [[-0.24, -0.0], [4.0, 4.24]]) box(cx - W / 2 - 0.24, cx + W / 2 + 0.24, y0, y1, -0.6, 0.12); for (const s of [-1, 1]) { const x = cx + s * (W / 2 + 0.12); box(x - 0.12, x + 0.12, -0.24, 4.24, -0.6, 0.12); }
  // closed wood where the table is empty (the narrow doors of row 4 stand for elements 21 and up)
  const L = X(0) - 0.5, R1 = X(1) + 0.5, R2 = X(2) - 0.5, E = X(7) + 0.5, xh = X(1.575) - GAP + 0.0; const hx = (R1 + R2) / 2; box(L, hx - 0.5, 3, 4, -0.52, 0); box(hx + 0.5, X(7) - 0.5, 3, 4, -0.52, 0); box(R1, R2, 1, 3, -0.52, 0);
  const door = real("s725Wood", "#8f623f", { roughness: 0.5, clearcoat: 0.3 }); for (let k = 0; k < 10; k++) { const w = (R2 - R1) / 10; mesh(rbox(w * 0.86, 0.9, 0.06, 0.02), door, g, R1 + w * (k + 0.5), 0.5, 0.0); } for (let c = 2; c < 8; c++) mesh(rbox(0.9, 0.9, 0.06, 0.02), door, g, X(c), 0.5, 0.0); box(R1, E, 0, 1, -0.52, -0.03);
  const cells = {}, clear = glass("#eef8ff", 1.25), silver = (c) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.62, roughness: 0.32, envMapIntensity: 1.4 });
  EL.forEach(([s, c, r, metal, kind, col], i) => {
    const x = s === "H" ? hx : X(c), y = Y(r), o = new THREE.Group(); g.add(o); o.position.set(x, y, 0); const bm = std("#66717a", { emissive: "#000000", roughness: 0.9 }), back = mesh(new THREE.PlaneGeometry(1, 1), bm, o, 0, 0, -0.5); back.castShadow = false;
    for (const q of [-1, 1]) { mesh(new THREE.BoxGeometry(0.05, 1, 0.54), wood, o, q * 0.488, 0, -0.25); mesh(new THREE.BoxGeometry(1, 0.05, 0.54), wood, o, 0, q * 0.488, -0.25); } const pl = plaque(s, o); pl.position.set(0, -0.3, -0.02);
    const sm = new THREE.Group(); o.add(sm); sm.position.set(0, 0.13, -0.24); let light = null, tube = null;
    if (kind === "tube" || kind === "gas") { const G = lathe([[0.001, -0.3], [0.05, -0.29], [0.1, -0.24], [0.115, -0.15], [0.115, 0.14], [0.09, 0.22], [0.035, 0.27], [0.02, 0.33], [0.001, 0.34]], clear, sm, 32); G.castShadow = false; G.renderOrder = 6; const gl = kind === "tube"; tube = lathe([[0.001, -0.25], [0.07, -0.23], [0.092, -0.15], [0.092, 0.13], [0.06, 0.21], [0.001, 0.24]], gl ? new THREE.MeshBasicMaterial({ color: col, toneMapped: false }) : new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: s === "F" ? 0.45 : 0.75, roughness: 0.2, emissive: col, emissiveIntensity: 0.25, depthWrite: false }), sm, 28); tube.castShadow = false; tube.renderOrder = 3; if (gl) { light = glow(sm, col); light.set(1.15, 0.5); } sm.rotation.z = -0.16; }
    else if (kind === "metal") { for (let k = 0; k < 3; k++) { const m = mesh(cyl(0.1, 0.1, 0.26, 28), silver(col), sm, (k - 1) * 0.21, -0.13 + (k === 1 ? 0.0 : -0.01), k === 1 ? 0.06 : -0.03); m.rotation.set(1.15, 0, (k - 1) * 0.5); } }
    else if (kind === "coil") { const P = []; for (let k = 0; k <= 160; k++) { const a = k / 160 * 6.283 * 4.5; P.push(V(Math.cos(a) * 0.13, Math.sin(a) * 0.13 + 0.0, -0.2 + 0.4 * k / 160)); } const m = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 240, 0.024, 8), silver(col), sm, 0, -0.05, 0); m.rotation.y = 1.0; m.scale.z = 1.25; }
    else if (kind === "foil") { const m = mesh(lump(0.23, 9, 5, 0.16), new THREE.MeshPhysicalMaterial({ color: col, metalness: 0.7, roughness: 0.25, envMapIntensity: 1.5 }), sm, 0, -0.03, 0); m.scale.set(1.1, 0.95, 0.9); }
    else if (kind === "powder") { const G = lathe([[0.001, -0.22], [0.14, -0.215], [0.155, -0.19], [0.155, 0.1], [0.1, 0.16], [0.1, 0.23]], clear, sm, 32); G.castShadow = false; G.renderOrder = 6; lathe([[0.001, -0.2], [0.14, -0.2], [0.142, 0.0], [0.09, 0.03], [0.001, 0.045]], real("s725Dull", col, { roughness: 1 }), sm, 32); mesh(cyl(0.09, 0.08, 0.1, 24), std("#c29a63", { roughness: 0.9 }), sm, 0, 0.24, 0); }
    else if (kind === "sulfur") { const q = sulfur(sm, 0.62, 9); q.position.y = -0.24; }
    else { for (const [px, py, pr, sd] of [[-0.08, -0.03, 0.2, i + 3], [0.16, -0.1, 0.13, i + 9]]) { const m = mesh(lump(pr, sd, 2, 0.32), real("s725Rock", col, { metalness: s === "Si" || s === "Be" ? 0.75 : s === "C" ? 0.35 : 0.1, roughness: s === "Si" ? 0.3 : 0.55 }), sm, px, py, 0); m.rotation.y = sd; } }
    cells[s] = { o, x, y, bm, sm, light, metal, r, c };
  });
  const DARK = new THREE.Color("#000000"); return { g, cells, hx, /** f(symbol, cell) gives [colour, strength 0..1] or null */ light(f) { EL.forEach(([s]) => { const c = cells[s], v = f(s, c); c.bm.emissive.set(v ? v[0] : "#000000"); c.bm.emissiveIntensity = v ? 1.1 * v[1] : 0; }); } };
}

// ------------------------------------------------------------------ eight elements, one brass stack each (one disc = one unit of mass)
const ROW2 = [["Li", 7], ["Be", 9], ["B", 11], ["C", 12], ["N", 14], ["O", 16], ["F", 19], ["Ne", 20]];
function stacks(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 8, "#6b4a33")); const n = ROW2.reduce((a, b) => a + b[1], 0), H = 0.115, disc = new THREE.LatheGeometry([[0.001, 0], [0.27, 0], [0.285, 0.012], [0.285, H - 0.016], [0.27, H - 0.004], [0.001, H - 0.004]].map((p) => new THREE.Vector2(...p)), 40), I = new THREE.InstancedMesh(disc, real("brass", "#d2a24a", { metalness: 1, roughness: 0.3 }), n); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I);
  const tops = ROW2.map(([s, m], k) => { const x = (k - 3.5) * 0.92; mesh(rbox(0.8, 0.34, 0.95, 0.04), real("wood", "#3e2a1e", { roughness: 0.45, clearcoat: 0.4 }), g, x, 0.17, 0); const p = plaque(s, g, 0.66, 0.27); p.position.set(x, 0.18, 0.49); const c = mesh(new THREE.PlaneGeometry(0.5, 0.36), new THREE.MeshBasicMaterial({ map: canvasTex(256, 184, (q) => { q.font = "700 170px 'Segoe UI', Arial"; q.textAlign = "center"; q.textBaseline = "middle"; q.lineWidth = 16; q.strokeStyle = "rgba(20,14,8,.85)"; q.strokeText(m, 128, 98); q.fillStyle = "#ffe9b5"; q.fillText(m, 128, 98); }), transparent: true, toneMapped: false }), g); c.castShadow = false; return { x, m, c }; });
  return { g, set(t, cam) { let k = 0; tops.forEach((s, i) => { const p = clamp((t - 0.5 * i) / 1.6), up = p * (s.m + 1.3); for (let d = 0; d < s.m; d++) { const q = clamp((up - d) * 0.8), e = 1 - Math.pow(1 - q, 3); A.set(s.x + 0.012 * Math.sin(d * 5 + i), 0.34 + d * H + (1 - e) * 1.4, 0.012 * Math.cos(d * 7)); const z = q > 0 ? 1 : 0; M4.compose(A, QI, B.set(z, z, z)); I.setMatrixAt(k++, M4); } s.c.position.set(s.x, 0.34 + s.m * H + 0.22, 0); s.c.quaternion.copy(cam.quaternion); s.c.material.opacity = smooth(0.9, 1, p); }); I.instanceMatrix.needsUpdate = true; } };
}

// ------------------------------------------------------------------ lithium, sodium and potassium are cut like cheese
const CUT = [["Li", "#cfcdc8", 0.8], ["Na", "#e4dbd4", 3.2], ["K", "#cdd3e0", 5.6]];
function cutting(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 8, "#6b4a33")); mesh(rbox(6.3, 0.12, 2.3, 0.04), std("#eceff0", { roughness: 0.3 }), g, 0, 0.06, 0.1);
  // freshly cut metal: bright and dark rays round the middle, as on polished metal
  const FACE = canvasTex(512, 512, (q) => { const l = q.createConicGradient(0.5, 256, 256); [[0, 235], [0.09, 95], [0.2, 250], [0.31, 120], [0.42, 215], [0.52, 80], [0.63, 255], [0.75, 110], [0.86, 230], [0.94, 130], [1, 235]].forEach(([p, v]) => l.addColorStop(p, `rgb(${v},${v},${v})`)); q.fillStyle = l; q.fillRect(0, 0, 512, 512); const R = rng(9); for (let k = 0; k < 90; k++) { q.strokeStyle = `rgba(${R() > 0.5 ? "255,255,255" : "60,64,70"},.10)`; q.lineWidth = 1 + R() * 2; q.beginPath(); const x = R() * 512; q.moveTo(x, 0); q.lineTo(x + 20, 512); q.stroke(); } });
  const rods = CUT.map(([s, c, t0], i) => { const x = (i - 1) * 2.0, o = new THREE.Group(); g.add(o); o.position.set(x, 0.12, 0); const dull = real("s725Dull", new THREE.Color(c).multiplyScalar(0.42), { metalness: 0.35, roughness: 0.75 }), shine = new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.25, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.5, map: FACE, emissiveMap: FACE, emissive: "#ffffff", emissiveIntensity: 0.3 });
    const piece = (L) => { const q = new THREE.Group(), m = mesh(lathe([[0.001, 0], [0.33, 0], [0.36, 0.03], [0.36, L]], dull, null, 48).geometry, dull, q); m.rotation.z = -Math.PI / 2; const f = mesh(new THREE.CircleGeometry(0.36, 48), shine, q, L, 0, 0); f.rotation.y = Math.PI / 2; return q; };
    const left = piece(0.75), right = piece(0.42); o.add(left, right); left.position.set(-0.72, 0.36, 0); const p = plaque(s, g, 0.74, 0.3); p.position.set(x, 0.27, 1.1); p.rotation.x = -0.35; return { x, t0, left, right }; });
  const kn = new THREE.Group(); g.add(kn); const sh = new THREE.Shape(); sh.moveTo(-0.45, 0); sh.lineTo(0.45, 0); sh.lineTo(0.45, 0.75); sh.lineTo(0.12, 1.15); sh.lineTo(-0.12, 1.15); sh.lineTo(-0.45, 0.75); sh.closePath(); const bl = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.016, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.014, bevelSegments: 2 }), std("#d9dee1", { metalness: 0.6, roughness: 0.25 }), kn, 0.008, 0.01, 0); bl.rotation.y = -Math.PI / 2; mesh(cyl(0.05, 0.05, 0.3, 20), steel(), kn, 0, 1.25, 0); lathe([[0.001, 0], [0.1, 0], [0.13, 0.05], [0.12, 0.5], [0.15, 1.2], [0.14, 4]], real("wood", "#a5402c", { roughness: 0.4, clearcoat: 0.5 }), kn, 32).position.y = 1.35;
  return { g, set(t) { rods.forEach((r) => { const c = seg(t, r.t0 + 0.7, r.t0 + 1.4), f = seg(t, r.t0 + 1.4, r.t0 + 2.2); r.right.position.set(0.03 + 0.42 + 0.0 + 0.2 * f, 0.36 - 0.0 * f, 0.22 * f); r.right.rotation.set(0, Math.PI, 0); r.right.rotation.order = "YXZ"; r.right.rotation.y = Math.PI + 0.75 * f; r.left.rotation.y = -0.5 * f; r.left.position.x = -0.72; r.right.position.x += 0.0 * c; });
    let x = rods[0].x + 0.03, y = 2.6; rods.forEach((r, i) => { const h = i ? seg(t, r.t0 - 0.35, r.t0 + 0.35) : 1; x = lerp(x, r.x + 0.03, h); if (t > r.t0 - 0.4 || !i) y = 1.35 - 1.2 * (seg(t, r.t0 + 0.1, r.t0 + 1.35) - seg(t, r.t0 + 1.5, r.t0 + 2.1)); }); y += 2.4 * seg(t, 7.9, 9); kn.position.set(x, y, 0); } };
}

// ------------------------------------------------------------------ kitchen table: foil and pencil
function table(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 8, "#b98754")); const al = new THREE.MeshPhysicalMaterial({ color: "#e6eaed", metalness: 0.7, roughness: 0.26, side: THREE.DoubleSide, envMapIntensity: 1.3 });
  const roll = new THREE.Group(); g.add(roll); roll.position.set(-1.35, 0.42, -0.5); roll.rotation.y = 0.35; const c1 = mesh(cyl(0.4, 0.4, 2.1, 64), al, roll); c1.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const c = mesh(cyl(0.24, 0.24, 0.12, 40), std("#b48a5a", { roughness: 0.95 }), roll, s * 1.03, 0, 0), h = mesh(cyl(0.19, 0.19, 0.13, 40), std("#3b2a1c", { roughness: 1 }), roll, s * 1.032, 0, 0); c.rotation.z = h.rotation.z = Math.PI / 2; }
  const R = rng(4), G = new THREE.PlaneGeometry(2.1, 1.9, 60, 54), p = G.attributes.position, K = []; for (let k = 0; k < 26; k++) K.push([R() * 6.28, 3 + R() * 9, R() * 6.28, 0.006 + 0.01 * R()]); for (let i = 0; i < p.count; i++) { const x = p.getX(i), v = 0.95 - p.getY(i), w = smooth(0.25, 1.3, v); let h = 0; K.forEach(([a, f, b, s]) => { h += s * Math.abs(Math.sin((x * Math.cos(a) + v * Math.sin(a)) * f + b)); }); const a = Math.min(v, 0.36) / 0.4; p.setXYZ(i, x, (v < 0.36 ? 0.4 * (1 - Math.cos(0)) - 0.4 + 0.02 : -0.4 + 0.02) + h * w * 1.1 + 0.02, v * 0.72); } G.computeVertexNormals(); mesh(G, al, roll);
  const pen = new THREE.Group(); g.add(pen); pen.position.set(1.15, 0.17, 0.35); pen.rotation.y = -0.42; const hex = mesh(cyl(0.15, 0.15, 2.3, 6), new THREE.MeshPhysicalMaterial({ color: "#1f6fc2", roughness: 0.35, clearcoat: 0.8, flatShading: true }), pen, 0.55, 0, 0); hex.rotation.z = Math.PI / 2; const con = mesh(new THREE.CylinderGeometry(0.15, 0.05, 0.48, 48, 1), real("wood", "#e2bd86", { roughness: 0.7 }), pen, -0.84, 0, 0); con.rotation.z = -Math.PI / 2; const lead = mesh(new THREE.CylinderGeometry(0.05, 0.006, 0.18, 32), std("#26282b", { metalness: 0.5, roughness: 0.35 }), pen, -1.17, 0, 0); lead.rotation.z = -Math.PI / 2;
  mesh(cyl(0.16, 0.16, 0.22, 40), std("#c9a24a", { metalness: 0.9, roughness: 0.3 }), pen, 1.78, 0, 0).rotation.z = Math.PI / 2; mesh(cyl(0.145, 0.145, 0.2, 40), std("#d98a86", { roughness: 0.9 }), pen, 1.97, 0, 0).rotation.z = Math.PI / 2;
  const line = []; for (let k = 0; k <= 60; k++) line.push(V(-0.95 + k * 0.012 + 0.1 * Math.sin(k * 0.35), 0, 0.2 + 0.16 * Math.sin(k * 0.5))); const paper = mesh(new THREE.BoxGeometry(2.7, 0.02, 1.9), std("#fbfaf5", { roughness: 0.95 }), g, 1.05, 0.012, 0.5); paper.rotation.y = -0.1;
  const a = plaque("Al", g, 0.8, 0.32), c = plaque("C", g, 0.8, 0.32); a.position.set(-1.55, 0.18, 1.35); c.position.set(1.55, 0.2, 1.35); a.rotation.x = c.rotation.x = -0.35; return g;
}

const cxT = 0;
export default {
  id: "s7-2-5", book: "s7", sec: "2.5", poster: 0, title: { en: "How are the elements arranged?", vi: "Các nguyên tố được sắp xếp thế nào?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Tủ trưng bày mẫu của 20 nguyên tố đầu tiên. Ống thủy tinh chứa khí; nhiều khí phát sáng khi có dòng điện chạy qua.", caps: [[0.8, 8, "How are the <b>elements</b> arranged?"]],
      cam: [[0, [-3.0, 2.7, 6.0], [-1.2, 2.1, 0]], [8, [0.4, 2.3, 10.4], [0, 1.72, 0]]] },
    { name: "Element", dur: 13, flow: true, vi: "Lưu huỳnh (sulfur). Mỗi vòng gồm 8 nguyên tử lưu huỳnh liên kết với nhau (mô hình, phóng to rất nhiều).", caps: [[0.8, 5.6, "Sulfur is an <b>element</b>. Symbol: <b>S</b>"], [6.2, 13, "An element has only one kind of <b>atom</b>."]],
      cam: [[0, [0.3, 1.9, 6.6], [0, 1.02, 0]], [13, [-0.2, 1.8, 5.9], [0, 1.02, 0]]] },
    { name: "Period", dur: 14, flow: true, vi: "Hàng ngang gọi là chu kì (period). Số ghi trên cột đồng là khối lượng nguyên tử đã làm tròn: mỗi đĩa là một đơn vị.", caps: [[0.8, 5.0, "A row is a <b>period</b>."], [5.7, 14, "Left to right: the atoms' <b class='hi'>mass</b> increases."]],
      cam: [[0, [-1.8, 2.7, 6.6], [-0.5, 2.0, 0]], [4.8, [1.6, 2.7, 6.6], [0.7, 2.0, 0]], [4.81, [-2.2, 2.6, 8.2], [-0.2, 1.1, 0]], [14, [0.5, 2.3, 8.4], [0, 1.25, 0]]] },
    { name: "Group", dur: 15, flow: true, vi: "Cột dọc gọi là nhóm (group). Ba kim loại này đều mềm, cắt được bằng dao, mặt mới cắt sáng bóng. Chỉ thầy cô mới được làm.", caps: [[0.8, 5.0, "A column is a <b>group</b>."], [5.7, 15, "Similar <b class='hi'>properties</b>: soft, shiny when cut."]],
      cam: [[0, [-3.0, 2.6, 7.2], [-1.9, 1.5, 0]], [4.8, [-3.6, 1.9, 6.3], [-2.6, 1.3, 0]], [4.81, [1.7, 2.5, 6.5], [0.05, 0.55, 0]], [15, [2.5, 2.2, 5.6], [0.1, 0.5, 0]]] },
    { name: "Metals", dur: 13, flow: true, vi: "Ô cam: kim loại; ô xanh: phi kim. Giấy bạc trong bếp là nhôm (Al), ruột bút chì là carbon (C) trộn đất sét.", caps: [[0.8, 5.6, "<b class='hi'>Metals</b> and <b class='lo'>non-metals</b> have separate areas."], [6.4, 13, "<b class='hi'>Metal</b>: foil."], [8.6, 13, "<b class='lo'>Non-metal</b>: pencil lead."]],
      cam: [[0, [0.3, 2.3, 10.4], [0, 1.72, 0]], [5.8, [-0.3, 2.3, 10.1], [0, 1.72, 0]], [5.81, [0.5, 2.9, 5.4], [0.0, 0.45, 0.2]], [13, [-0.2, 2.6, 4.9], [0.05, 0.42, 0.2]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, vi: "Nhóm là hàng ngang hay cột dọc? Tìm ô C rồi chọn N hoặc Si.", caps: [[0.6, 10, "Same <b>group</b> as carbon, C?"], [2.4, 10, "<b>N</b> or <b>Si</b>?"], [10.5, 14, "<b class='big'>Si:</b> same column!"]],
      cam: [[0, [0.6, 2.2, 8.4], [0.5, 1.85, 0]], [10, [0.9, 2.2, 6.6], [0.75, 1.85, 0]], [14, [0.9, 2.2, 6.2], [0.75, 1.85, 0]]] }
  ],
  async build(S) {
    const { scene } = S, T = caseOf20(scene), st = stacks(scene), cu = cutting(scene), kt = table(scene), W = zoomWindow(scene), dark = studio("#4a5a60", "#27343a", "#0e161a"), warm = studio("#d8c3a0", "#a98a62", "#5d4630");
    const rock = new THREE.Group(); scene.add(rock); rock.add(bench(20, 8, "#59423a")); const sf = sulfur(rock, 1.55, 22, 7); sf.position.set(-1.45, 0.3, 0); const base = mesh(lump(0.8, 4, 4, 0.2), real("s725Rock", "#8d857a", { roughness: 0.95 }), rock, -1.45, 0.16, 0); base.scale.set(1.35, 0.45, 1.05); const sp = plaque("S", rock, 0.62, 0.3); sp.position.set(-0.45, 0.2, 0.95); sp.rotation.x = -0.25;
    // sulfur atoms: rings of eight, stacked
    const NR = 3, ball = new THREE.InstancedMesh(sphere(0.175, 32, 24), new THREE.MeshPhysicalMaterial({ color: "#f5cf1d", roughness: 0.28, clearcoat: 0.7 }), NR * 8), stick = new THREE.InstancedMesh(cyl(0.05, 0.05, 1, 12), std("#e9ddb0", { roughness: 0.4 }), NR * 8); ball.frustumCulled = stick.frustumCulled = false; W.g.add(ball, stick);
    const RP = [[0, 0.76, 0, 0.3, 0.15], [-0.7, -0.42, 0, 0.25, -0.25], [0.7, -0.42, 0, -0.2, 0.25]], ring = new THREE.Object3D(), P0 = V(0, 0, 0), P1 = V(0, 0, 0);
    const T0 = V(-1.12, 0.75, 0.4);
    return function frame(k, t) {
      const isT = k === 0 || k === 5 || (k === 2 && t < 4.81) || (k === 3 && t < 4.81) || (k === 4 && t < 5.81); T.g.visible = isT; rock.visible = k === 1; st.g.visible = k === 2 && !isT; cu.g.visible = k === 3 && !isT; kt.visible = k === 4 && !isT; scene.background = kt.visible ? warm : dark;
      S.key.intensity = isT ? 1.7 : 2.5; S.key.position.set(isT ? 2.5 : 5, 8, isT ? 10 : 8); S.hemi.intensity = isT ? 0.75 : 0.6; S.fill.intensity = 0.8; S.rim.intensity = isT ? 0.6 : 2.0; scene.environmentIntensity = 0.85; W.place(0, 0, 0, 1, S.camera, null, 0, 0);
      T.light((s, c) => {
        if (k === 2) return c.r === 1 ? ["#7fc8ff", seg(t, 0.9 + (s === "Li" ? 0 : c.c * 0.34 + (c.c > 1 ? 0.3 : 0)), 1.5 + c.c * 0.34 + (c.c > 1 ? 0.3 : 0))] : null; if (k === 3) return c.c === 0 ? ["#ffb84a", seg(t, 0.9 + 0.6 * (c.r - 1), 1.6 + 0.6 * (c.r - 1))] : null; if (k === 4) return [c.metal ? "#ff8f1f" : "#3f9bff", c.metal ? seg(t, 0.8, 2) : seg(t, 1.8, 3)];
        if (k === 5) { const a = seg(t, 10.1, 10.9); if (s === "C") return ["#fff0c4", 0.9 * seg(t, 0.8, 1.6)]; if (s === "Si") return [a > 0.02 ? "#7dff9c" : "#ffd23f", a > 0.02 ? a : 0.55 * seg(t, 2.4, 3.2)]; if (s === "N") return ["#ffd23f", 0.55 * seg(t, 2.4, 3.2) * (1 - a)]; } return null; });
      if (k === 1) {
        W.place(1.3, 1.28, 0.1, 0.75, S.camera, T0, 0.13, seg(t, 3.6, 5)); let n = 0; RP.forEach(([x, y, z, rx, ry], i) => { ring.position.set(x, y, z); ring.rotation.set(rx + 0.05 * Math.sin(t * 1.3 + i), ry + 0.05 * Math.sin(t * 1.1 + i * 2), t * 0.06 * (i % 2 ? 1 : -1)); ring.updateMatrix();
          for (let j = 0; j < 8; j++) { const at = (q, o) => { const a = q / 8 * 6.2832; return o.set(Math.cos(a) * 0.46, Math.sin(a) * 0.46, q % 2 ? 0.075 : -0.075).applyMatrix4(ring.matrix); }; at(j, P0); at((j + 1) % 8, P1); const e = 1 - smooth(1.42, 1.5, Math.hypot(P0.x, P0.y)), e2 = Math.min(e, 1 - smooth(1.42, 1.5, Math.hypot(P1.x, P1.y))); M4.compose(P0, QI, B.set(e, e, e)); ball.setMatrixAt(n, M4); A.subVectors(P1, P0); const L = A.length(); QA.setFromUnitVectors(UP, A.normalize()); M4.compose(P0.lerp(P1, 0.5), QA, B.set(e2, L * e2, e2)); stick.setMatrixAt(n++, M4); } });
        ball.instanceMatrix.needsUpdate = stick.instanceMatrix.needsUpdate = true;
      } else if (st.g.visible) st.set(t - 5.0, S.camera); else if (cu.g.visible) cu.set(t - 4.9);
    };
  }
};

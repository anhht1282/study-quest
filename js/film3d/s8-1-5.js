// Film "What is inside blood?" - Science 8, topic 1.5 Blood: plasma, red blood cells, white blood cells.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, mesh, sphere, cyl, std, studio, backdrop, radial, dots, glass, testTube, vessel, bench, LOOKS } from "./core.js";
import { tag } from "./s8-1-1.js";
import { joinGeo } from "./s7-1-3.js";

LOOKS.bloodWall = `float r = length(q.xz), n = fbm(q * vec3(3., 1.2, 3.)), s = .5 + .5 * sin(q.y * 34. + 6. * n), m = smoothstep(1.66, 1.70, r) * (1. - smoothstep(1.86, 1.90, r)); hgt = .02 * n + .010 * s * m; tint = mix(vec3(1.05, .82, .78), vec3(1.12, .95, .86), n * 1.4); tint = mix(tint, vec3(.80, .36, .34) * (.8 + .35 * s), m);`;
LOOKS.bloodWhite = `float n = fbm(q * 5.), s = vn(q * 13.); hgt = .05 * n + .035 * s; tint = vec3(.8 + .32 * n) * mix(vec3(.93, .90, .97), vec3(1.05), s);`;
LOOKS.bloodGerm = `float n = vn(q * 26.); hgt = .012 * n; tint = vec3(.8 + .35 * n);`;
LOOKS.bloodNuc = `float n = fbm(q * 6.); hgt = .02 * n; tint = vec3(.65 + .7 * n);`;
LOOKS.bloodPaper = `hgt = .0008 * vn(q * 50.); tint = vec3(.96 + .06 * vn(q * 3.));`;

const v2 = (a) => a.map((p) => new THREE.Vector2(...p)), M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler();
const DARK = new THREE.Color("#7c1018"), BRIGHT = new THREE.Color("#ee1f16"), RED = new THREE.Color("#c4161a"), col = new THREE.Color();

/** a material whose edge is lighter, like a cell seen in a strong microscope */
function cellMat(o, rim, k = 0.55) {
  const m = new THREE.MeshPhysicalMaterial(Object.assign({ color: "#ffffff", roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.35 }, o));
  m.onBeforeCompile = (s) => { s.uniforms.uRim = { value: new THREE.Color(rim) }; s.fragmentShader = "uniform vec3 uRim;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.6); outgoingLight += uRim * fr * ${k.toFixed(2)}; ${o && o.transparent ? "diffuseColor.a = clamp(diffuseColor.a + .7 * fr, 0., 1.);" : ""}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => "blood-cell" + k + !!(o && o.transparent); return m;
}
/** red blood cell of radius 1: a disc with a dip on both sides, no nucleus (axis = y) */
function redGeo(n, seg) {
  const p = [], h = (r) => 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4) * 1.15;
  for (let i = 0; i <= n; i++) { const r = Math.sin(i / n * Math.PI / 2); p.push([Math.max(r, 0.0001), -h(r)]); } for (let i = n - 1; i >= 0; i--) { const r = Math.sin(i / n * Math.PI / 2); p.push([Math.max(r, 0.0001), h(r)]); }
  return new THREE.LatheGeometry(v2(p), seg);
}
function reds(n, geo, parent) { const m = new THREE.InstancedMesh(geo, cellMat({}, "#ff6a55"), n); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; for (let k = 0; k < n; k++) m.setColorAt(k, RED); parent.add(m); return { m, set(k, p, e, s, c) { M4.compose(p, QA.setFromEuler(e), S3.set(s, s, s)); m.setMatrixAt(k, M4); if (c) m.setColorAt(k, c); }, done() { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }; }

// ------------------------------------------------------------------ a drop of blood on a white tile
const drop = {};
function buildDrop(scene) {
  const g = drop.g = new THREE.Group(); scene.add(g); mesh(new THREE.BoxGeometry(14, 0.3, 10), real("bloodPaper", "#eef0ee", { roughness: 0.25, clearcoat: 0.8 }), g, 0, -0.15, 0);
  const red = drop.m = new THREE.MeshPhysicalMaterial({ color: "#9c0710", roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04 });
  drop.dome = mesh(sphere(1, 64, 40), red, g); drop.fall = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(v2([[0.001, -0.3], [0.17, -0.25], [0.27, -0.06], [0.2, 0.16], [0.08, 0.36], [0.05, 0.48]])).getPoints(40), 40), red, g);
  const tip = glass("#e6f4f8", 1.5), P = mesh(new THREE.LatheGeometry(v2([[0.05, 0], [0.09, 0], [0.12, 0.5], [0.3, 1.5], [0.32, 6], [0.28, 6], [0.26, 1.5], [0.07, 0.5], [0.05, 0]]), 40), tip, g, 0, 2.42, 0); P.castShadow = false; P.renderOrder = 6;
  drop.inP = mesh(new THREE.LatheGeometry(v2([[0.045, 0.02], [0.065, 0.5], [0.25, 1.5], [0.27, 5], [0.001, 5]]), 32), red, g, 0, 2.42, 0);
}
function poseDrop(t) {
  const a = seg(t, 0.2, 1.7), f = lin(t, 1.7, 2.15), y = 2.0 + 0 - 2.0 * f * f; drop.fall.visible = t < 2.15; drop.fall.scale.setScalar(Math.max(0.01, a)); drop.fall.position.set(0, 2.42 - 0.44 * a - (2.0 - y), 0);
  const w = lin(t, 2.12, 3.6), j = Math.exp(-3 * w * 1.5) * Math.sin(w * 16) * 0.14, s = seg(t, 2.12, 2.5); drop.dome.visible = t > 2.12; drop.dome.scale.set((1.05 + j) * lerp(0.4, 1, s), 0.4 * (1 - 1.4 * j) * lerp(0.6, 1, s), (1.05 + j) * lerp(0.4, 1, s));
}

// ------------------------------------------------------------------ inside a blood vessel, cut open along its length
const ves = {}, VL = 15, VR = 1.5;
function buildVessel(scene, hq) {
  const g = ves.g = new THREE.Group(); scene.add(g); const wall = real("bloodWall", "#e2938a", { roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3, side: THREE.DoubleSide }), t = new THREE.Group(); t.rotation.z = -Math.PI / 2; g.add(t);
  const a0 = -Math.PI * 0.12, span = Math.PI * 1.24, start = Math.PI / 2 - a0 * 0 - 0.38; // open side towards the camera (+z)
  mesh(new THREE.LatheGeometry(v2([[1.62, -VL / 2], [1.62, VL / 2]]), 72, start, span), wall, t); mesh(new THREE.LatheGeometry(v2([[1.98, -VL / 2], [1.98, VL / 2]]), 72, start, span), wall, t);
  for (const f of [start, start + span]) { const G = new THREE.PlaneGeometry(0.36, VL, 8, 120), P = G.attributes.position; for (let i = 0; i < P.count; i++) { const r = 1.8 + P.getX(i); P.setXYZ(i, Math.sin(f) * r, P.getY(i), Math.cos(f) * r); } G.computeVertexNormals(); mesh(G, wall, t); }
  const R = rng(23), n = hq ? 300 : 170, md = hq ? 0.5 : 0.58, cells = ves.cells = [], big = ves.big = [[-3.4, 0.35, -0.25], [2.6, -0.5, 0.05]].map((p) => V(...p)); let tries = 0;
  while (cells.length < n && tries++ < 60000) { const p = V((R() - 0.5) * VL, (R() - 0.5) * 2 * VR, (R() - 0.5) * 2 * VR); if (Math.hypot(p.y, p.z) > VR - 0.25 || p.z > 0.75) continue; const gap = (q, m) => { let dx = Math.abs(p.x - q.x); dx = Math.min(dx, VL - dx); return Math.hypot(dx, p.y - q.y, p.z - q.z) < m; }; if (cells.some((c) => gap(c.p, md)) || big.some((b) => gap(b, 0.82))) continue; cells.push({ p, e: [R() * 6.28, R() * 6.28, R() * 6.28], w: [R() - 0.5, R() - 0.5] }); }
  ves.red = reds(cells.length, redGeo(8, 22), g); ves.white = big.map(() => { const m = mesh(new THREE.IcosahedronGeometry(0.5, 12), real("bloodWhite", "#f1ecf2", { roughness: 0.6, sheen: 0.6, sheenColor: "#ffffff" }), g); return m; });
  // small pale platelets between the cells
  const pn = 34, pl = ves.pl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), cellMat({ color: "#ead7c6" }, "#fff1dc"), pn); pl.frustumCulled = false; g.add(pl); ves.plp = Array.from({ length: pn }, () => ({ p: V((R() - 0.5) * VL, (R() - 0.5) * 2.2, R() * 1.5 - 0.7), e: [R() * 6, R() * 6, R() * 6] }));
  const plasma = ves.plasma = mesh(new THREE.CylinderGeometry(1.61, 1.61, VL, 64, 1, false), new THREE.MeshPhysicalMaterial({ color: "#fbe7a0", emissive: "#c9a640", emissiveIntensity: 0.35, side: THREE.BackSide, transparent: true, opacity: 0.8, depthWrite: false, roughness: 0.5 }), t); plasma.castShadow = plasma.receiveShadow = false; plasma.renderOrder = 5;
}
function poseVessel(time, many) { // many 0..1: how many red cells are shown
  const sp = time * 0.75, wrap = (x) => ((x + VL / 2) % VL + VL) % VL - VL / 2, end = (x) => smooth(0, 0.7, VL / 2 - Math.abs(x)); const N = ves.cells.length;
  ves.cells.forEach((q, k) => { const x = wrap(q.p.x + sp), s = clamp(many * 1.25 * 8 - k / N * 8) * 0.31 * end(x); ves.red.set(k, V(x, q.p.y, q.p.z), E3.set(q.e[0] + time * q.w[0], q.e[1], q.e[2] + time * q.w[1]), Math.max(s, 0.0001), RED); }); ves.red.done();
  ves.big.forEach((b, k) => { const x = wrap(b.x + sp); ves.white[k].position.set(x, b.y, b.z); ves.white[k].rotation.set(time * 0.2, k, time * -0.25); ves.white[k].scale.setScalar(Math.max(0.001, end(x))); });
  ves.plp.forEach((q, k) => { const x = wrap(q.p.x + sp), s = 0.075 * end(x); M4.compose(V(x, q.p.y, q.p.z), QA.setFromEuler(E3.set(q.e[0] + time * 0.4, q.e[1], q.e[2])), S3.set(s * 1.3, s * 0.6, s)); ves.pl.setMatrixAt(k, M4); }); ves.pl.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ red cells take up oxygen
const oxy = {}, OC = [[0, 0.95, 0.3, 1.15, 1.15], [-2.75, 1.7, -1.1, 1.0, 0.3], [2.7, 1.75, -0.9, 1.4, -0.5], [-2.3, -0.75, -0.6, 0.5, -0.3], [2.5, -0.55, -0.3, 1.9, 0.35], [0.4, 3.0, -2.2, 0.8, 0.6]];
function buildOxy(scene, hq) {
  const g = oxy.g = new THREE.Group(); scene.add(g); oxy.red = reds(OC.length, redGeo(26, 72), g); const n = hq ? 110 : 80, R = rng(9); oxy.d = dots(n, 0.062, new THREE.MeshPhysicalMaterial({ color: "#ffffff", emissive: "#2f9fff", emissiveIntensity: 0.55, roughness: 0.25 })); oxy.d.mesh.castShadow = false; g.add(oxy.d.mesh);
  oxy.p = Array.from({ length: n }, (_, k) => { const c = k % OC.length, a = R() * 6.28, r = 2 + R() * 2.4; return { c, d: R(), from: V(OC[c][0] + Math.cos(a) * r, OC[c][1] + Math.sin(a) * r * 0.8, OC[c][2] + 0.6 + R() * 1.4), o: V(R() - 0.5, R() - 0.5, R() * 0.4), j: R() * 6.28 }; }); oxy.n = n;
}
const OB = new THREE.Color("#8fd4ff");
function poseOxy(t, time, t0) { // t0: when the oxygen starts to move into the cells
  OC.forEach((c, k) => { col.copy(DARK).lerp(BRIGHT, seg(t, t0 + 1.6, t0 + 4.6)); oxy.red.set(k, V(c[0], c[1] + 0.05 * Math.sin(time * 0.8 + k), c[2]), E3.set(c[3] + 0.12 * Math.sin(time * 0.5 + k), 0.1 * time, c[4] + 0.1 * Math.sin(time * 0.4 + k * 2)), k === 0 ? 1.2 : 0.98, col); }); oxy.red.done();
  oxy.p.forEach((p, k) => { const c = OC[p.c], q = seg(t, t0 + p.d * 2.6, t0 + 2 + p.d * 2.6), h = p.from.clone(); h.x += 0.08 * Math.sin(time * 1.3 + p.j); h.y += 0.08 * Math.cos(time * 1.1 + p.j); h.lerp(V(c[0] + p.o.x, c[1] + p.o.y, c[2] - 0.1), q); oxy.d.set(k, h, 1 - smooth(0.86, 1, q), OB); }); oxy.d.done();
}

/** a tiny blood vessel next to body cells: the oxygen goes from the red cells into the body cells. u: seconds */
function buildTissue() {
  const g = oxy.tis = new THREE.Group(), R = rng(61); oxy.g.add(g); const skin = cellMat({ color: "#e9b9c4", transparent: true, opacity: 0.5, depthWrite: true, roughness: 0.35, clearcoat: 0.7 }, "#fff0f2", 0.5), nu = real("bloodNuc", "#7a3fa6", { roughness: 0.5 });
  for (const [x, y, z] of [[-4.5, -1.32, 0], [-2.25, -1.4, 0.1], [0, -1.3, 0], [2.25, -1.4, 0.1], [4.5, -1.32, 0], [-5.6, -1.25, -2.1], [-3.4, -1.2, -2.1], [-1.15, -1.25, -2.1], [1.15, -1.2, -2.1], [3.4, -1.25, -2.1], [5.6, -1.2, -2.1]]) {
    const G = new THREE.SphereGeometry(1, 56, 40), P = G.attributes.position, o = R() * 9; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), sq = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.72), w = 1 + 0.03 * Math.sin(a * 5 + o) * Math.cos(c * 4 + b * 3 + o); P.setXYZ(i, sq(a) * 1.08 * w, sq(b) * 0.92 * w, sq(c) * 0.95 * w); } G.computeVertexNormals();
    const m = mesh(G, skin, g, x, y, z); m.renderOrder = 5; m.castShadow = false; mesh(sphere(0.36, 32, 24), nu, g, x + (R() - 0.5) * 0.5, y - 0.12 + R() * 0.2, z - 0.1).scale.set(1.15, 0.85, 1);
  }
  const W = new THREE.PlaneGeometry(18, 3.6, 140, 14).rotateX(-Math.PI / 2), P = W.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, 0.025 * Math.sin(P.getX(i) * 2.1) + 0.02 * Math.cos(P.getX(i) * 4.7 + P.getZ(i) * 2)); W.computeVertexNormals(); const wall = mesh(W, new THREE.MeshPhysicalMaterial({ color: "#e8837c", roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false }), g, 0, -0.17, -0.7); wall.renderOrder = 6; wall.castShadow = false;
  oxy.q = Array.from({ length: oxy.n }, (_, k) => ({ c: k % 6, x: lerp(-3.0, 3.2, Math.pow(R(), 1.1)), o: V((R() - 0.5) * 1.1, (R() - 0.5) * 0.4, R() * 0.5), d: V(R() - 0.35, -1.0 - 0.7 * R(), (R() - 0.3) * 0.7), j: R() * 6 }));
}
function poseTissue(u, time) {
  const X = (k) => -10.4 + 2.35 * k + 0.95 * u; OC.forEach((_, k) => { const x = X(k); oxy.red.set(k, V(x, 0.95 + 0.08 * Math.sin(time * 0.9 + k * 2), 0.05), E3.set(1.05 + 0.15 * Math.sin(time * 0.5 + k), 0.1 * time, 0.25 * Math.sin(k * 2.3 + time * 0.3)), 0.92, col.copy(BRIGHT).lerp(DARK, seg(x, -2.6, 2.8))); }); oxy.red.done();
  oxy.q.forEach((q, k) => { const x = q.x, c = 2.25 * Math.round((x + q.o.x + q.d.x) / 2.25), xe = c + Math.max(-0.75, Math.min(0.75, x + q.o.x + q.d.x - c)), t0 = (x + 10.4 - 2.35 * q.c) / 0.95, w = (u - t0) / 1.7, e = seg(w, 0, 1); oxy.d.set(k, V(lerp(x + q.o.x, xe, e), lerp(0.95 + q.o.y, q.d.y, e) + 0.05 * Math.sin(time * 1.4 + q.j), lerp(0.6 + q.o.z, 0.35 + q.d.z, e)), w <= 0 ? 0.0001 : 1.15 * smooth(0, 0.15, w), OB); }); oxy.d.done();
}

/** two cells to choose from: dark red and bright red */
function posePair(time) {
  OC.forEach((c, k) => oxy.red.set(k, V(k ? 1.55 : -1.55, 0.85 + 0.05 * Math.sin(time * 0.9 + k * 2), 0), E3.set(1.05 + 0.12 * Math.sin(time * 0.5 + k), 0.1 * time, (k ? -0.35 : 0.35) + 0.1 * Math.sin(time * 0.4)), k < 2 ? 1.3 : 0.0001, k ? BRIGHT : DARK)); oxy.red.done(); oxy.p.forEach((p, k) => oxy.d.set(k, p.from, 0.0001, OB)); oxy.d.done();
}

// ------------------------------------------------------------------ a white cell captures a bacterium
const wh = {};
function buildWhite(scene, hq) {
  const g = wh.g = new THREE.Group(); scene.add(g); const geo = new THREE.SphereGeometry(1, hq ? 128 : 88, hq ? 80 : 56); geo.rotateZ(-Math.PI / 2); wh.rest = geo.attributes.position.array.slice(); // the pole points at +x, to the bacterium
  wh.cell = mesh(geo, cellMat({ color: "#e4dcf0", transparent: true, opacity: 0.42, depthWrite: true, roughness: 0.3, clearcoat: 0.8 }, "#f4f0ff", 0.6), g); wh.cell.renderOrder = 5; wh.cell.frustumCulled = false; wh.cell.castShadow = false;
  const nm = real("bloodNuc", "#7a3fa6", { roughness: 0.5 }), L = [[-0.55, 0.45, 0.05, 0.36], [-0.72, -0.18, 0.12, 0.33], [-0.15, -0.55, 0.05, 0.37]]; wh.n = new THREE.Group(); g.add(wh.n); L.forEach((l) => mesh(sphere(l[3], 36, 26), nm, wh.n, l[0], l[1], l[2]).scale.set(1.1, 0.95, 0.9)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L.map((l) => V(l[0], l[1], l[2]))), 50, 0.13, 14), nm, wh.n);
  const R = rng(3), gr = dots(70, 0.035, std("#c9a7d8", { roughness: 0.6 })); gr.mesh.castShadow = false; wh.n.add(gr.mesh); for (let k = 0; k < 70; k++) { const a = R() * 6.28, b = Math.acos(2 * R() - 1), r = 1.05 * Math.cbrt(R()); gr.set(k, V(Math.sin(b) * Math.cos(a) * r, Math.sin(b) * Math.sin(a) * r, Math.cos(b) * r), 0.6 + R() * 0.7); } gr.done();
  const germ = () => { const b = new THREE.Group(), m = real("bloodGerm", "#8fb53a", { roughness: 0.45, clearcoat: 0.5 }); mesh(new THREE.CapsuleGeometry(0.15, 0.42, 14, 30), m, b); for (let k = 0; k < 26; k++) { const a = R() * 6.28, y = (R() - 0.5) * 0.55, h = mesh(cyl(0.004, 0.011, 0.13, 5), m, b, Math.cos(a) * 0.2, y, Math.sin(a) * 0.2); h.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.cos(a), 0.3 * (R() - 0.5), Math.sin(a)).normalize()); } g.add(b); return b; };
  wh.germ = germ(); wh.far = [germ(), germ()]; wh.red = reds(7, redGeo(16, 48), g);
  // another kind of white cell: round nucleus, it makes antibodies (small Y shapes)
  const h = wh.h = new THREE.Group(); scene.add(h); const B = mesh(sphere(1.28, 72, 52), cellMat({ color: "#e4dcf0", transparent: true, opacity: 0.42, depthWrite: true, roughness: 0.3, clearcoat: 0.8 }, "#f4f0ff", 0.6), h, ...AC); B.renderOrder = 5; B.castShadow = false; mesh(sphere(0.78, 48, 36), nm, h, AC[0] - 0.12, AC[1] + 0.05, AC[2]).scale.set(1, 0.95, 0.95); wh.gs = GP.map(() => { const b = germ(); h.add(b); return b; });
  const arm = (x0, y0, x1, y1) => { const d = V(x1 - x0, y1 - y0, 0), L = d.length(), G = new THREE.CapsuleGeometry(0.02, L, 6, 12); G.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); G.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); return G; };
  const n = wh.yn = 66; wh.y = new THREE.InstancedMesh(joinGeo([arm(-0.085, 0, 0, 0.13), arm(0.085, 0, 0, 0.13), arm(0, 0.13, 0, 0.3)]), new THREE.MeshPhysicalMaterial({ color: "#e8452c", roughness: 0.4, clearcoat: 0.4, emissive: "#e8452c", emissiveIntensity: 0.18 }), n); wh.y.frustumCulled = false; h.add(wh.y);
  wh.ab = Array.from({ length: n }, (_, k) => { const a = R() * 6.28, y = (R() - 0.5) * 0.62, b = (R() - 0.5) * 1.9, e = (R() - 0.5) * 1.6; return { g: k % GP.length, l: V(Math.cos(a) * 0.17, y, Math.sin(a) * 0.17), u: V(Math.cos(a), y * 0.6, Math.sin(a)).normalize(), s: V(Math.cos(b) * Math.cos(e), Math.sin(b), Math.cos(b) * Math.sin(e)).multiplyScalar(1.25), d: R(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 6, R() * 6, R() * 6)), z: 0.85 + 0.35 * R() }; });
}
const AC = [-2.25, 0.35, 0], GP = [[1.2, 1.55, 0.2], [2.9, 1.2, -0.3], [1.7, -0.75, 0.3], [3.3, -0.4, 0.0], [2.2, 0.45, 0.5]], GE = [[1.62, 0.78, 0.0], [2.24, 0.86, -0.15], [1.72, 0.06, 0.12], [2.36, 0.16, -0.05], [1.98, 0.46, 0.42]], QB = new THREE.Quaternion();
/** u: seconds since the cut */
function poseAnti(u, time) {
  wh.gs.forEach((b, k) => { const c = seg(u, 2.7, 4.7); b.position.set(...GP[k]).lerp(V(...GE[k]), c); b.position.y += 0.05 * Math.sin(time * 1.6 + k * 2) * (1 - 0.8 * c); b.rotation.set(0.4 + k, 0.2 * k + 0.15 * time * (1 - c), 0.9 + k * 1.3 + 0.25 * Math.sin(time * 0.7 + k) * (1 - c)); b.scale.setScalar(1.25); b.updateMatrix(); });
  wh.ab.forEach((p, k) => { const b = wh.gs[p.g], e = seg(u, 0.3 + 1.3 * p.d, 1.9 + 1.5 * p.d), a = V(...AC).add(p.s), t = p.l.clone().multiplyScalar(1.25).applyQuaternion(b.quaternion).add(b.position), pos = a.lerp(t, e); pos.y += 0.35 * Math.sin(Math.PI * e) * (p.d - 0.5); QB.setFromUnitVectors(V(0, 1, 0), p.u.clone().applyQuaternion(b.quaternion)); QA.copy(p.q).slerp(QB, seg(e, 0.45, 1)); const s = p.z * smooth(0, 0.35, u - 1.3 * p.d); M4.compose(pos, QA, S3.set(s, s, s).multiplyScalar(s > 0.001 ? 1 : 0.001)); wh.y.setMatrixAt(k, M4); }); wh.y.instanceMatrix.needsUpdate = true;
}
const WR = [[-3.6, 1.9, -2.6], [-3.3, -1.4, -2.2], [0.6, 2.5, -3.2], [3.6, 2.0, -3.0], [4.2, -0.9, -2.6], [2.7, -2.7, -2.8], [-4.6, 0.2, -3.4]];
function poseWhite(t, time) {
  const f = seg(t, 4.2, 7.0) * (1 - seg(t, 8.4, 10.6)), c = seg(t, 6.6, 8.6), P = wh.cell.geometry.attributes.position, A = wh.rest, R0 = 1.3;
  for (let i = 0; i < P.count; i++) {
    const x = A[i * 3], y = A[i * 3 + 1], z = A[i * 3 + 2], an = Math.acos(clamp((x + 1) / 2) * 2 - 1), ph = Math.atan2(z, y), n = 0.035 * Math.sin(x * 5 + time * 0.9) * Math.cos(y * 6 - time * 0.7) + 0.03 * Math.sin(z * 7 + y * 4 + time * 0.6) + 0.045 * Math.sin(y * 2.3 + time * 0.5);
    let r = R0 * (1 + n), px = x * r, py = y * r, pz = z * r; const ring = Math.exp(-(((an - 0.56) / 0.2) ** 2)) * f * (0.82 + 0.18 * Math.cos(3 * ph + 0.6)), dent = Math.exp(-((an / 0.34) ** 2)) * f;
    px += ring * 1.0 - dent * 0.35; const k = 1 - 0.72 * c * Math.min(1, ring * 1.15); py *= k; pz *= k; P.setXYZ(i, px, py, pz);
  }
  P.needsUpdate = true; wh.cell.geometry.computeVertexNormals();
  const ap = seg(t, 1.2, 4.6), inn = seg(t, 7.6, 10.2), dig = seg(t, 11.2, 13.4); wh.germ.position.set(lerp(lerp(3.7, 1.72, ap), 0.55, inn), lerp(lerp(0.9, 0, ap), 0.12, inn) + 0.03 * Math.sin(time * 2), 0.05); wh.germ.rotation.set(0.3, 0.2 * time * (1 - inn), 1.2 + 0.5 * Math.sin(t * 0.8) * (1 - inn)); wh.germ.scale.setScalar(Math.max(0.001, 1.15 - 0.85 * dig));
  wh.far.forEach((b, k) => { b.position.set(3.2 + k * 0.8, -1.2 + k * 2.7, -1.2 - k); b.rotation.set(0.4 + k, 0, time * 0.15 + k * 2); });
  WR.forEach((p, k) => wh.red.set(k, V(p[0] + 0.1 * Math.sin(time * 0.3 + k), p[1], p[2]), E3.set(0.8 + k + time * 0.08, 0, k * 1.7), 0.8, RED)); wh.red.done(); wh.n.position.x = -0.08 * f;
}

// ------------------------------------------------------------------ a blood-test tube left to stand
const tb = {};
function buildTube(scene) {
  const g = tb.g = new THREE.Group(); scene.add(g); g.add(bench(16, 8, "#a77b52")); const T = tb.T = new THREE.Group(); T.position.set(0, 0.34, 0); g.add(T); const o = { opacity: 0.85, lip: false };
  tb.glass = testTube(0.42, 3.0, o); tb.glass.liquid.material.opacity = 0; tb.pl = testTube(0.415, 3.0, { liquid: "#f0d878", opacity: 0.78, lip: false }); tb.rd = testTube(0.417, 3.0, { liquid: "#a10a12", opacity: 1, lip: false }); tb.pl.glass.visible = tb.rd.glass.visible = false; T.add(tb.glass.g, tb.pl.g, tb.rd.g); tb.rd.liquid.material.depthWrite = true; tb.rd.liquid.renderOrder = 2;
  tb.buf = mesh(cyl(0.41, 0.41, 0.05, 48), std("#f1e6d6", { roughness: 0.4 }), T); tb.buf.renderOrder = 2;
  const cap = real("bloodPaper", "#7b4bb0", { roughness: 0.4, clearcoat: 0.4 }); mesh(new THREE.LatheGeometry(v2([[0.001, 2.72], [0.39, 2.72], [0.39, 2.98], [0.53, 2.98], [0.54, 3.02], [0.54, 3.5], [0.5, 3.56], [0.001, 3.56]]), 56), cap, T); for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283; mesh(new THREE.BoxGeometry(0.02, 0.42, 0.03), cap, T, Math.cos(a) * 0.545, 3.26, Math.sin(a) * 0.545).rotation.y = -a; }
  // white plastic rack with two shelves
  const pl = real("bloodPaper", "#dfe7ea", { roughness: 0.4, clearcoat: 0.3 }), sh = new THREE.Shape(); sh.moveTo(-2.2, -0.75); sh.lineTo(2.2, -0.75); sh.lineTo(2.2, 0.75); sh.lineTo(-2.2, 0.75); [-1.35, 0, 1.35].forEach((x) => { const h = new THREE.Path(); h.absarc(x, 0, 0.48, 0, 6.2832, true); sh.holes.push(h); });
  const shelf = (y, holes) => { const s = holes ? sh : new THREE.Shape([[-2.2, -0.75], [2.2, -0.75], [2.2, 0.75], [-2.2, 0.75]].map((p) => new THREE.Vector2(...p))), m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 40 }), pl, g, 0, y, 0); m.rotation.x = -Math.PI / 2; }; shelf(0.18, false); shelf(0.92, true); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.12, 1.06, 1.54), pl, g, s * 2.26, 0.53, 0);
  tb.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#bfd3d8"); l.addColorStop(1, "#7f979e"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); radial(c, 480, 190, 430, [[0, "rgba(255,255,250,.8)"], [1, "rgba(255,255,250,0)"]]); });
}
function poseTube(t) { const s = seg(t, 0.8, 5.2), top = 2.35, y = lerp(top, 1.08, s); tb.pl.fill(top); tb.rd.fill(y); tb.rd.liquid.material.color.set("#b5121a").lerp(col.set("#7d060d"), s); tb.pl.liquid.visible = s > 0.005; tb.buf.position.y = y + 0.02; tb.buf.visible = s > 0.5; tb.buf.scale.y = Math.max(0.01, smooth(0.5, 1, s)); }

export default {
  id: "s8-1-5", book: "s8", sec: "1.5", title: { en: "What is inside blood?", vi: "Trong máu có gì?" },
  scenes: [
    { name: "Question", dur: 8, en: "Blood looks red. But is the liquid part of blood really red?", vi: "Máu có màu đỏ. Nhưng phần chất lỏng của máu có đỏ không?", caps: [[0.8, 8, "Blood looks red. Is the <b>liquid</b> red?"]],
      cam: [[0, [0.5, 2.6, 7.6], [0, 1.25, 0]], [2.4, [0.5, 2.4, 7.2], [0, 1.1, 0]], [5.4, [0.3, 1.9, 4.6], [0, 0.1, 0]], [8, [0.05, 1.0, 1.5], [0, 0.15, 0]]] },
    { name: "Plasma", dur: 13, flow: true, en: "Plasma is mostly water. Blood looks red because so many red cells float in it. The small pale pieces are platelets.", vi: "Huyết tương là chất lỏng màu vàng rất nhạt, chủ yếu là nước. Máu đỏ vì có rất nhiều hồng cầu trôi trong đó. Huyết tương chở các tế bào máu và những chất tan trong nó. (Các mảnh nhỏ nhạt màu là tiểu cầu.)", caps: [[0.8, 5.0, "The liquid, <b>plasma</b>, is pale yellow."], [5.5, 8.9, "<b class='hi'>Red blood cells</b> make blood red."], [9.3, 13, "Plasma carries cells and <b>dissolved substances</b>."]],
      cam: [[0, [-2.6, 1.2, 7.0], [-0.4, -0.25, 0]], [6, [-1.0, 0.9, 6.6], [0, -0.25, 0]], [13, [1.7, 0.7, 5.4], [0.3, -0.2, 0]]] },
    { name: "Red blood cells", dur: 17, flow: true, en: "In the lungs, haemoglobin joins with oxygen and turns bright red. When it gives the oxygen to body cells, it becomes dark red.", vi: "Ở phổi: hemoglobin trong hồng cầu kết hợp với oxygen thành oxyhaemoglobin màu đỏ tươi. Ở các tế bào cơ thể: nó nhả oxygen cho tế bào rồi trở nên đỏ sẫm.", caps: [[0.6, 5.2, "<b>Haemoglobin</b> in red cells picks up <b class='lo'>oxygen</b>."], [5.6, 9.6, "It becomes bright red <b class='hi'>oxyhaemoglobin</b>."], [10.2, 17, "At body cells, it lets go of the <b class='lo'>oxygen</b>."]],
      cam: [[0, [-1.2, 1.9, 9.4], [0, 0.65, 0]], [6, [0.4, 1.7, 8.0], [0, 0.6, 0]], [9.89, [1.0, 1.6, 7.5], [0, 0.55, 0]], [9.9, [-0.9, 1.5, 8.6], [0, -0.1, 0]], [17, [0.7, 1.3, 8.0], [0.1, -0.1, 0]]] },
    { name: "White blood cells", dur: 19, flow: true, en: "This white blood cell reaches out to catch a pathogen and digests it. Other white cells make Y-shaped antibodies, which can stick pathogens together. The drawing is not to scale.", vi: "Bạch cầu có nhân. Loại này vươn “ngón tay” ra bắt mầm bệnh rồi tiêu hoá nó. Loại khác tạo ra kháng thể (hình chữ Y): kháng thể bám vào mầm bệnh, có thể dính chúng lại với nhau. Vẽ không đúng tỉ lệ.", caps: [[0.8, 5.0, "<b>White blood cells</b> defend you."], [5.6, 10.4, "This one captures a <b class='hi'>pathogen</b>."], [10.8, 13.2, "Then it <b>digests</b> it."], [13.8, 16.2, "Others make <b class='hi'>antibodies</b>."], [16.5, 19, "They stick the pathogens <b>together</b>."]],
      cam: [[0, [0.2, 1.2, 9.4], [0.5, -0.15, 0]], [5, [0.6, 0.9, 8.4], [0.5, -0.15, 0]], [10, [1.6, 0.8, 7.6], [0.4, -0.15, 0]], [13.49, [1.2, 0.8, 6.8], [0.2, -0.15, 0]], [13.5, [-0.4, 1.0, 8.6], [0.3, 0.1, 0]], [16, [0.4, 0.9, 8.0], [0.4, 0.1, 0]], [19, [1.6, 0.8, 5.8], [1.35, 0.2, 0]]] },
    { name: "Blood test", dur: 9, en: "The cells sink slowly. In real life this takes hours, and a chemical stops the blood clotting.", vi: "Trong ống máu xét nghiệm để yên, tế bào máu chìm xuống, huyết tương ở trên. (Thật ra mất nhiều giờ; ống có chất chống đông.)", caps: [[0.6, 9, "Blood test: the <b class='hi'>cells</b> sink."], [4.8, 9, "<b>Plasma</b> stays on top."]],
      cam: [[0, [1.6, 3.0, 9.4], [0, 1.95, 0]], [4, [0.6, 2.5, 8.2], [0, 1.9, 0]], [9, [-0.5, 2.4, 7.8], [0, 1.85, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "This blood has just left the lungs. What colour is it? Think about oxygen.", ans: "Bright red! It is full of oxygen.", vi: "Máu vừa rời phổi: đỏ tươi hay đỏ sẫm? Hãy nghĩ tới oxygen.", caps: [[0.6, 10, "Blood is leaving the lungs."], [2.4, 10, "<b>Bright</b> red or <b>dark</b> red?"], [10.5, 14, "<b class='big'>Bright red!</b>"]],
      cam: [[0, [-0.9, 1.3, 7.6], [0, 0.35, 0]], [10, [0.9, 1.3, 7.2], [0, 0.35, 0]], [10.01, [0.4, 1.7, 8.2], [0, 0.5, 0]], [14, [1.2, 1.5, 7.4], [0, 0.5, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false; buildDrop(scene); buildVessel(scene, hq); buildOxy(scene, hq); buildTissue(); buildWhite(scene, hq); buildTube(scene);
    const bgDrop = studio("#dfe6e6", "#b9c6c8", "#7e9094"), bgV = studio("#5a2327", "#2c1013", "#120506"), bgP = studio("#f4e6bb", "#dcc084", "#8a6a3c"), T = {}; ["plasma", "red blood cell", "white blood cell", "pathogen", "nucleus", "oxygen", "body cells", "antibodies"].forEach((x) => { T[x] = tag(x, scene); });
    return function frame(k, t, time) {
      const an = k === 5 && t > 10; drop.g.visible = k === 0; ves.g.visible = k === 1 ; oxy.g.visible = k === 2 || k === 5; oxy.tis.visible = k === 2 && t >= 9.895; wh.g.visible = k === 3 && t < 13.495; wh.h.visible = k === 3 && !wh.g.visible; tb.g.visible = k === 4; Object.values(T).forEach((x) => { x.g.visible = false; });
      scene.background = k === 0 ? bgDrop : k === 4 ? tb.bg : oxy.g.visible || k === 3 ? bgP : bgV; const L = k === 0 || k === 4; S.hemi.intensity = L ? 0.7 : 0.6; S.key.intensity = L ? 2.1 : 2.6; S.rim.color.set(L ? "#cfe6ff" : "#ffd0b8"); S.rim.intensity = L ? 1 : 1.8; S.fill.intensity = 0.8;
      if (k === 0) poseDrop(t);
      else if (k === 1) { poseVessel(time, lerp(0.1, 1, seg(t, 5.2, 9.4))); T.plasma.show(camera, seg(t, 1.4, 2.2) * (1 - seg(t, 5.2, 5.8)), V(0.9, -0.62, 0.7), V(1.5, 0.72, 1.2)); }
      else if (k === 2) { if (!oxy.tis.visible) poseOxy(t, time, 1.6); else { poseTissue(t - 9.9 + 2.5, time); T["body cells"].show(camera, seg(t, 10.3, 11) * (1 - seg(t, 13.4, 14.2)), V(-2.2, -0.85, 0.95), V(-2.3, 0.3, 1.2)); } }
      else if (wh.h.visible) { poseAnti(t - 13.5, time); T.antibodies.show(camera, seg(t, 14.6, 15.2) * (1 - seg(t, 15.7, 16.2)), V(0.2, 0.35, 0.3), V(-0.1, 1.75, 0)); }
      else if (k === 3) { poseWhite(t, time); T.pathogen.show(camera, seg(t, 5.8, 6.4) * (1 - seg(t, 7.4, 8)), wh.germ.position.clone().add(V(0.1, 0.1, 0.15)), V(3.0, 0.95, 0)); T.nucleus.show(camera, seg(t, 1.4, 2.2) * (1 - seg(t, 4.6, 5.2)), V(-0.55, 0.55, 0.35), V(-2.3, 1.0, 0)); }
      else if (k === 4) poseTube(t);
      else if (an) poseOxy(t - 10 + 6, time, 2.2 - 0.6); else posePair(time);
    };
  }
};

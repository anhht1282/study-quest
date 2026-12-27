// Film "Which stone is alive?" - Science 7, topic 4.1 Characteristics of living organisms, with a living-stone plant (Lithops).
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, mesh, sphere, cyl, std, backdrop, radial, bench, dots, LOOKS } from "./core.js";
import { sweep, lump } from "./s7-1-3.js";

LOOKS.s741peb = `float n = vn(q * 2.6), s = vn(q * 34.), v = vn(q * vec3(3., 11., 5.) + 4.); hgt = .012 * n + .004 * s; tint = vec3(.72 + .4 * n) * (.88 + .22 * s) * mix(vec3(1.), vec3(1.18, 1.06, .92), smoothstep(.55, .75, v));`;
LOOKS.s741sand = `float n = vn(q * 3.), s = vn(q * 45.), g = vn(q * 17.); hgt = .03 * g + .02 * s; tint = vec3(.70 + .22 * n) * (.72 + .5 * s);`;
// the plant's skin: tan sides, a top with darker windows between pale islands
LOOKS.s741leaf = `float n = vn(q * 4.), a = vn(q * vec3(8.5, 6., 8.5)), b = vn(q * 21.); float top = smoothstep(.20, .40, q.y + .12 * (n - .5)); float win = smoothstep(.40, .50, a + .22 * (b - .5)); hgt = .012 * a * top + .003 * b;
  tint = mix(vec3(.98, .94, .86) * (.86 + .2 * n), mix(vec3(1.10, 1.0, .86), vec3(.46, .36, .28), win), top) * (.93 + .12 * b);`;
LOOKS.s741in = `float a = vn(q * 15.), b = vn(q * 38.); hgt = .010 * a; tint = vec3(.82 + .26 * a) * (.92 + .14 * b);`;
LOOKS.s741root = `float n = vn(q * vec3(14., 4., 14.)); hgt = .02 * n; tint = vec3(.72 + .45 * n);`;
LOOKS.s741wall = `hgt = .002 * vn(q * 40.); tint = vec3(.97 + .05 * vn(q * 2.));`;

const M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler(), Z = V(0, 0, 1), Y = V(0, 1, 0), v2 = (a) => a.map((p) => new THREE.Vector2(...p));
const sg = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);

// ------------------------------------------------------------------ the plant: two thick leaves, mostly under the ground
const TOP = 0.56, LOW = -1.3, fit = (y) => lerp(0.5, 1, smooth(LOW, 0.25, y));
/** a point of one leaf: a round, b from bottom (-pi/2) to top (pi/2) */
function leafPt(side, a, b, out) {
  const c = sg(Math.cos(b), 0.36), y = lerp(LOW, TOP, 0.5 + 0.5 * sg(Math.sin(b), 0.34)), f = fit(y); let x = 0.5 * c * sg(Math.cos(a), 0.72), z = 0.68 * c * sg(Math.sin(a), 0.8) * (1 - 0.12 * Math.max(0, x * side)); const dome = y > 0.3 ? -0.09 * ((x / 0.5) ** 2 + (z / 0.68) ** 2) * smooth(0.3, TOP, y) : 0;
  return out.set((side * 0.495 + x) * f * (side < 0 ? 1.04 : 1), y + dome, z * f * (side < 0 ? 1 : 0.96));
}
function leafGeo(side, n = 56, m = 72) {
  const pos = [], idx = [], p = V(0, 0, 0); for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) { leafPt(side, j / m * Math.PI * 2, lerp(-Math.PI / 2 + 0.001, Math.PI / 2 - 0.001, i / n), p); pos.push(p.x, p.y, p.z); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; idx.push(a, b + m, b, a, a + m, b + m); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
/** the cut face of a leaf: skin, green cells near the skin, clear water-filled middle */
function faceGeo(side) {
  const pos = [], col = [], idx = [], n = 60, m = 44, L = V(0, 0, 0), R = V(0, 0, 0), c = new THREE.Color(), SK = new THREE.Color("#b08f6c"), GR = new THREE.Color("#3f8f2e"), WA = new THREE.Color("#cfe6b4"), WI = new THREE.Color("#b7a582");
  for (let i = 0; i <= n; i++) { const b = lerp(-Math.PI / 2 + 0.002, Math.PI / 2 - 0.002, i / n); leafPt(side, Math.PI, b, L); leafPt(side, 0, b, R); for (let j = 0; j <= m; j++) { const s = j / m * 2 - 1, x = lerp(L.x, R.x, j / m), y = lerp(L.y, R.y, j / m), dx = (1 - Math.abs(s)) * (R.x - L.x) / 2, d = Math.min(dx, y - LOW + 0.02, 9), up = TOP - y - 0.1 * s * s; c.copy(WA).lerp(GR, smooth(0.30, 0.10, d) * smooth(0.10, 0.24, up)); c.lerp(WI, 0.5 * smooth(0.16, 0.06, up)); c.lerp(SK, smooth(0.055, 0.03, Math.min(d, up + 0.02))); pos.push(x, y, 0); col.push(c.r, c.g, c.b); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; idx.push(a, a + 1, a + m + 2, a, a + m + 2, a + m + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
const pl = { clip: new THREE.Plane(V(0, 0, -1), 99) };
function buildPlant(scene) {
  const g = pl.g = new THREE.Group(); scene.add(g); pl.leaf = real("s741leaf", "#b59b80", { roughness: 0.62, clearcoat: 0.12, clippingPlanes: [pl.clip] }); pl.geo = [leafGeo(-1), leafGeo(1)]; pl.geo.forEach((G) => mesh(G, pl.leaf, g));
  pl.in = new THREE.Group(); g.add(pl.in); const fm = real("s741in", "#ffffff", { vertexColors: true, roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.15, side: THREE.DoubleSide }); [-1, 1].forEach((s) => mesh(faceGeo(s), fm, pl.in, 0, 0, 0.012));
  const rm = real("s741root", "#c9ae86", { roughness: 0.8 }), R = rng(12), rt = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts); mesh(sweep((u) => c.getPoint(u), (u) => { const w = r * (1 - 0.9 * u); return [w, w]; }, 40, 12, Z), rm, pl.in); }; rt([V(0, -1.1, -0.06), V(0.03, -1.6, -0.02), V(-0.05, -2.3, 0.02), V(0.04, -3.3, 0)], 0.24); for (let k = 0; k < 9; k++) { const y = -1.4 - k * 0.19, s = k % 2 ? 1 : -1, l = 0.7 + R() * 0.7; rt([V(0, y, 0), V(s * l * 0.4, y - 0.12, 0.05), V(s * l * 0.8, y - 0.3 - R() * 0.2, 0.03), V(s * l * 1.2, y - 0.4 - R() * 0.4, 0.05)], 0.055); }
}

// ------------------------------------------------------------------ the flower: many thin petals that open and close
const NP = 84, fl = {};
function buildFlower(scene) {
  const g = fl.g = new THREE.Group(); scene.add(g); const pos = [], idx = [], n = 12, m = 4; // one petal, standing up, curved outwards at the tip (towards +z)
  for (let i = 0; i <= n; i++) { const u = i / n, w = 0.075 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.86)), 0.55); for (let j = 0; j <= m; j++) { const s = j / m * 2 - 1; pos.push(s * w, u * 1.12, 0.10 * u * u + 0.022 * (1 - s * s) * -1 + 0.012); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; idx.push(a, a + 1, a + m + 2, a, a + m + 2, a + m + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals();
  fl.p = new THREE.InstancedMesh(G, new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.42, side: THREE.DoubleSide, sheen: 0.4, sheenColor: "#fff2a0", emissive: "#8a5a00", emissiveIntensity: 0.12 }), NP); fl.p.castShadow = fl.p.receiveShadow = true; fl.p.frustumCulled = false; g.add(fl.p); const R = rng(8), c = new THREE.Color(); fl.d = []; for (let k = 0; k < NP; k++) { const l = Math.floor(k / 28); fl.d.push({ l, f: k % 28 / 28 * Math.PI * 2 + l * 0.075 + (R() - 0.5) * 0.06, s: 1 - 0.09 * l + (R() - 0.5) * 0.1, w: (R() - 0.5) * 0.14 }); fl.p.setColorAt(k, c.setHSL(0.128 - 0.012 * R(), 1.0, 0.50 + 0.05 * R())); }
  const gm = std("#7f9a4a", { roughness: 0.6 }); fl.stem = mesh(cyl(0.1, 0.13, 1, 20), gm, g, 0, -0.45, 0); fl.cup = mesh(new THREE.LatheGeometry(v2([[0.1, -0.12], [0.2, -0.02], [0.245, 0.1], [0.21, 0.11], [0.001, 0.05]]), 28), gm, g);
  const sm = fl.st = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.012, 0.2, 4, 8), std("#ffd23a", { roughness: 0.5 }), 70); for (let k = 0; k < 70; k++) { const r = 0.19 * Math.sqrt((k + 0.5) / 70), a = k * 2.4; M4.compose(V(Math.cos(a) * r, 0.17, Math.sin(a) * r), QA.setFromUnitVectors(Y, V(Math.cos(a) * r * 2.4, 1, Math.sin(a) * r * 2.4).normalize()), S3.set(1, 0.8 + r * 1.4, 1)); sm.setMatrixAt(k, M4); } g.add(sm); // stamens
  const sg5 = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 4; j++) { const u = i / 8, s = j / 4 * 2 - 1, w = 0.15 * Math.pow(1 - u, 0.6) + 0.01; sg5.push(s * w, u * 0.62, 0.05 * u + 0.05 * s * s * -1); } const id = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j; id.push(a, a + 1, a + 6, a, a + 6, a + 5); } const SG = new THREE.BufferGeometry(); SG.setAttribute("position", new THREE.Float32BufferAttribute(sg5, 3)); SG.setIndex(id); SG.computeVertexNormals(); fl.sep = new THREE.InstancedMesh(SG, std("#8aa552", { side: THREE.DoubleSide, roughness: 0.6 }), 6); fl.sep.castShadow = true; fl.sep.frustumCulled = false; g.add(fl.sep);
}
/** grow 0..1 out of the split between the leaves; open 0 (closed) .. 1 */
function poseFlower(grow, open, time) {
  fl.g.visible = grow > 0.01; if (!fl.g.visible) return; const s = lerp(0.35, 1.0, grow); fl.g.position.set(0, lerp(-0.35, 0.66, seg(grow, 0, 0.8)), 0); fl.g.scale.setScalar(s); fl.g.rotation.set(0.02 * Math.sin(time * 1.1), 0, 0.02 * Math.cos(time * 0.9));
  const put = (m, k, f, r0, tilt, sc, w) => { QA.setFromAxisAngle(Y, Math.PI / 2 - f); QB.setFromAxisAngle(V(1, 0, 0), tilt); QA.multiply(QB); QB.setFromAxisAngle(Y, w); QA.multiply(QB); M4.compose(V(Math.cos(f) * r0, 0.05, Math.sin(f) * r0), QA, S3.set(sc, sc, sc)); m.setMatrixAt(k, M4); };
  fl.d.forEach((d, k) => { const o = clamp(open * 1.15 - 0.075 * (2 - d.l)); put(fl.p, k, d.f, 0.215 - 0.02 * d.l, lerp(-0.215 + 0.03 * d.l, 1.32 - 0.27 * d.l + d.w * 0.6, seg(o, 0, 1)), d.s, d.w); }); fl.p.instanceMatrix.needsUpdate = true;
  for (let k = 0; k < 6; k++) put(fl.sep, k, k / 6 * Math.PI * 2 + 0.2, 0.235, lerp(-0.06, 1.55, open), 1, 0); fl.sep.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ the stony ground
const gr = {}, PCOL = ["#b79c80", "#a8927b", "#c4ab8e", "#8f8375", "#a58a74", "#d9cfc0", "#7d7068", "#b48c74"].map((c) => new THREE.Color(c));
function pebbleGeo(seed) { const G = new THREE.SphereGeometry(1, 40, 28), P = G.attributes.position, R = rng(seed), a = R() * 9, b = R() * 9; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.09 * Math.sin(x * 2.1 + a) + 0.08 * Math.sin(z * 2.6 + b) + 0.05 * Math.sin(y * 3 + x * 2 + a); P.setXYZ(i, sg(x, 0.88) * k * 1.12, y * k * 0.7, sg(z, 0.9) * k * 0.92); } G.computeVertexNormals(); return G; }
function buildGround(scene, hq) {
  const g = gr.g = new THREE.Group(); scene.add(g); const R = rng(77), sand = real("s741sand", "#b0926f", { roughness: 0.95 }), stone = real("s741peb", "#ffffff", { roughness: 0.6, clearcoat: 0.08 });
  mesh(new THREE.BoxGeometry(60, 6, 22), sand, g, 0, -3, -11); gr.front = new THREE.Group(); g.add(gr.front); mesh(new THREE.BoxGeometry(60, 6, 12), sand, gr.front, 0, -3, 6);
  const big = [[-2.15, 0.12, 0.35, 0.78], [2.2, 0.1, 0.2, 0.72], [-0.95, 0.05, 1.75, 0.55], [1.35, 0.05, 1.7, 0.6], [-1.5, 0.1, -1.75, 0.75], [1.1, 0.12, -1.85, 0.82], [-3.5, 0.1, 1.5, 0.66], [3.6, 0.1, 1.35, 0.62], [3.3, 0.14, -1.6, 0.86], [-3.6, 0.14, -1.2, 0.8]], small = []; let n = 0;
  const N = hq ? 330 : 190; while (small.length < N && n++ < 9000) { const s = 0.09 + R() ** 2 * 0.36, x = -9 + R() * 18, z = -9.5 + R() * 13.5; if (Math.hypot(x, z * 1.05) < 1.1 + s) continue; if ([...big, ...small].some((b) => Math.hypot(b[0] - x, b[2] - z) < (b[3] + s) * 0.92)) continue; small.push([x, s * 0.1, z, s]); }
  const all = [...big, ...small]; [[2, true], [5, true], [2, false], [5, false]].forEach(([sd, back], j) => { const L = all.filter((p, i) => i % 2 === j % 2 && (p[2] + p[3] * 0.95 < 0) === back), m = new THREE.InstancedMesh(pebbleGeo(sd), stone, L.length); L.forEach((p, i) => { M4.compose(V(p[0], p[1], p[2]), QA.setFromEuler(E3.set((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3)), S3.set(p[3], p[3], p[3])); m.setMatrixAt(i, M4); m.setColorAt(i, PCOL[Math.floor(R() * 8)]); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; (back ? g : gr.front).add(m); });
  gr.spots = all; const grit = new THREE.InstancedMesh(lump(4, 1), stone, hq ? 900 : 450); for (let k = 0; k < grit.count; k++) { const s = 0.02 + R() * 0.045, x = -5 + R() * 10; let z = -5 + R() * 9; if (Math.hypot(x, z) < 1.02) z += 2.1; M4.compose(V(x, s * 0.3, z), QA.setFromEuler(E3.set(R() * 6, R() * 6, 0)), S3.set(s, s, s)); grit.setMatrixAt(k, M4); grit.setColorAt(k, PCOL[Math.floor(R() * 8)]); } grit.receiveShadow = true; grit.frustumCulled = false; gr.front.add(grit);
  // stones in the cut ground
  gr.cut = new THREE.Group(); g.add(gr.cut); mesh(new THREE.PlaneGeometry(60, 6), real("s741sand", "#8d6b4b", { roughness: 1 }), gr.cut, 0, -3.02, 0.004); const cs = []; n = 0; while (cs.length < (hq ? 380 : 220) && n++ < 9000) { const s = 0.05 + R() ** 2 * 0.24, x = -6 + R() * 12, y = -4.6 + R() * 4.5; if (Math.abs(x) < 1.05 * fit(y) + s && y > LOW - s) continue; if (y <= LOW && Math.abs(x) < 0.3 + s) continue; if (cs.some((c) => Math.hypot(c[0] - x, c[1] - y) < (c[2] + s) * 0.9)) continue; cs.push([x, y, s]); }
  const cm = new THREE.InstancedMesh(lump(9, 2), stone, cs.length); cs.forEach(([x, y, s], k) => { M4.compose(V(x, y, -s * 0.6), QA.setFromEuler(E3.set(R() * 6, R() * 6, R() * 6)), S3.set(s, s, s)); cm.setMatrixAt(k, M4); cm.setColorAt(k, PCOL[Math.floor(R() * 8)]); }); cm.castShadow = cm.receiveShadow = true; cm.frustumCulled = false; gr.cut.add(cm);
}

// ------------------------------------------------------------------ light in, waste gas out
const inn = {};
function buildInside(scene) {
  const g = inn.g = new THREE.Group(); scene.add(g); const R = rng(3), D = V(0.42, -1, -0.12).normalize(); inn.m = new THREE.MeshBasicMaterial({ color: "#ffe07a", transparent: true, opacity: 0.2, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  inn.beams = [-0.85, -0.55, -0.22, 0.3, 0.6, 0.9].map((x, k) => { const L = 4.4 + (k % 3) * 0.12, e = V(x + 0.22, -0.25 - (k % 3) * 0.12, 0.1), o = mesh(cyl(0.05, 0.05, L, 14, 1), inn.m, g); o.castShadow = o.receiveShadow = false; o.renderOrder = 8; o.quaternion.setFromUnitVectors(Y, D.clone().negate()); o.userData = { e, L }; return o; }); inn.D = D;
  inn.warm = dots(44, 0.045, new THREE.MeshBasicMaterial({ color: "#ff9a2e", toneMapped: false })); g.add(inn.warm.mesh); inn.wp = Array.from({ length: 44 }, (_, k) => { const s = k % 2 ? 1 : -1, y = -1.05 + R() * 1.35, f = fit(y), o = R() < 0.5; return { p: V(s * (o ? 0.86 : 0.13 + 0.04 * R()) * f + (R() - 0.5) * 0.08, y, 0.03), j: R() * 6.28 }; });
  inn.gas = dots(60, 0.05, new THREE.MeshPhysicalMaterial({ color: "#eaf4ff", emissive: "#a8c8e0", emissiveIntensity: 0.5, roughness: 0.2 })); inn.gas.mesh.castShadow = false; g.add(inn.gas.mesh); inn.gp = Array.from({ length: 60 }, (_, k) => ({ x: (R() - 0.5) * 1.9, d: R(), z: (R() - 0.5) * 0.7 - 0.2, j: R() * 6.28 }));
}
function poseInside(t, time) {
  const b = seg(t, 1.0, 3.0), bo = b * (1 - 0.75 * seg(t, 5.4, 6.4)); inn.m.opacity = 0.42 * bo; inn.beams.forEach((o, k) => { const { e, L } = o.userData, q = Math.max(0.001, b); o.visible = b > 0.01; o.scale.set(1, q, 1); o.position.copy(e).addScaledVector(inn.D, -L * (1 - q / 2)); });
  const w = seg(t, 5.6, 6.8) * (1 - 0.6 * seg(t, 10.4, 11.4)); inn.wp.forEach((p, k) => inn.warm.set(k, p.p, Math.max(0.0001, w * (0.55 + 0.6 * Math.max(0, Math.sin(time * 2.4 + p.j)))))); inn.warm.done();
  const go = t - 10.2; inn.gp.forEach((p, k) => { const c = go / 3.4 - p.d, q = c < 0 ? -1 : c % 1; inn.gas.set(k, V(p.x + 0.12 * Math.sin(time * 1.4 + p.j) * (q + 0.2), 0.45 + Math.max(0, q) * 2.0, p.z), q < 0 ? 0.0001 : Math.max(0.0001, Math.min(1, q * 8) * (1 - smooth(0.7, 1, q)))); }); inn.gas.done();
}

// ------------------------------------------------------------------ seeds and young plants
const yo = {}, BABY = [[-1.45, 0.95, 0.27], [1.42, 0.85, 0.25], [0.15, 1.35, 0.3], [-0.45, 2.45, 0.24], [0.4, 2.5, 0.27], [2.3, 1.35, 0.26], [-2.35, 1.6, 0.27], [-0.35, 1.5, 0.2], [1.75, -0.75, 0.24], [2.5, 2.2, 0.25]];
function buildYoung(scene) {
  const g = yo.g = new THREE.Group(); scene.add(g); const br = std("#9a7a52", { roughness: 0.8, side: THREE.DoubleSide }), R = rng(21); yo.cap = new THREE.Group(); g.add(yo.cap); yo.cap.position.set(0, 0.72, 0); mesh(new THREE.LatheGeometry(v2([[0.05, -0.5], [0.07, -0.2], [0.25, -0.05], [0.32, 0.1], [0.27, 0.11], [0.2, 0.02], [0.001, 0.0]]), 30), br, yo.cap); // the dry seed box opens like a star
  yo.val = Array.from({ length: 6 }, (_, k) => { const h = new THREE.Group(), p = new THREE.Group(); h.rotation.y = k / 6 * Math.PI * 2; yo.cap.add(h); p.position.set(0, 0.1, 0.27); h.add(p); const s = new THREE.Shape(); s.moveTo(-0.15, 0); s.quadraticCurveTo(-0.12, 0.2, 0, 0.3); s.quadraticCurveTo(0.12, 0.2, 0.15, 0); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), br, p); return p; });
  yo.rain = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.011, 0.34, 4, 8), new THREE.MeshPhysicalMaterial({ color: "#cfe8f6", roughness: 0.05, transparent: true, opacity: 0.6 }), 110); yo.rain.frustumCulled = false; g.add(yo.rain); yo.rp = Array.from({ length: 110 }, () => [(R() - 0.5) * 9, (R() - 0.5) * 7, R()]);
  yo.seed = dots(BABY.length * 3, 0.034, std("#4a3322", { roughness: 0.6 })); g.add(yo.seed.mesh); yo.sp = Array.from({ length: BABY.length * 3 }, (_, k) => { const b = BABY[k % BABY.length]; return { to: k < BABY.length ? V(b[0], 0.03, b[1]) : V((R() - 0.5) * 6, 0.03, (R() - 0.3) * 4), t: R() * 1.2, h: 0.7 + R() * 0.6 }; });
  yo.baby = BABY.map(([x, z, s], k) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = k * 1.3; g.add(b); pl.geo.forEach((G) => mesh(G, yo.mat || (yo.mat = real("s741leaf", "#9fae74", { roughness: 0.5, clearcoat: 0.2 })), b)); b.userData.s = s; return b; });
}
function poseYoung(t) {
  const o = seg(t, 1.6, 3.4); yo.val.forEach((v) => { v.rotation.x = lerp(-1.35, 1.25, o); });
  yo.rp.forEach(([x, z, d], k) => { const q = ((t * 1.5 + d * 3) % 1), on = t + 0.001 > d * 0.6 && t < 4.6 - d * 0.7; M4.compose(V(x, 5.2 - q * 5.2, z), QA.identity(), S3.setScalar(on ? 1 : 0.0001)); yo.rain.setMatrixAt(k, M4); }); yo.rain.instanceMatrix.needsUpdate = true;
  yo.sp.forEach((s, k) => { const q = lin(t, 3.0 + s.t, 3.9 + s.t), p = V(0, 0.76, 0).lerp(s.to, q); p.y += s.h * 4 * q * (1 - q) * 0.5; const gone = k < BABY.length ? 1 - seg(t, 6, 7) : 1; yo.seed.set(k, p, q > 0 ? Math.max(0.0001, gone) : 0.0001); }); yo.seed.done();
  yo.baby.forEach((b, k) => { const s = b.userData.s * seg(t, 5.8 + k * 0.17, 8.6 + k * 0.17); b.visible = s > 0.004; b.scale.setScalar(Math.max(0.001, s)); });
}

// ------------------------------------------------------------------ a robot cleaner on a living-room floor
const ro = {};
function buildRobot(scene) {
  const g = ro.g = new THREE.Group(); scene.add(g); const fl2 = bench(22, 13, "#a8764a"); g.add(fl2); mesh(new THREE.BoxGeometry(24, 9, 0.2), real("s741wall", "#d7dcd8", { roughness: 0.9 }), g, 0, 4.5, -3.6); mesh(new THREE.BoxGeometry(24, 0.62, 0.12), std("#f4f3ee", { roughness: 0.5 }), g, 0, 0.31, -3.46);
  const wood = real("wood", "#7a4a2b", { roughness: 0.4, clearcoat: 0.4 }); // an armchair, only its lower part is in the picture
  for (const [x, z] of [[2.7, 0.35], [5.4, 0.35], [2.7, -2.4], [5.4, -2.4]]) mesh(new THREE.LatheGeometry(v2([[0.001, 0], [0.085, 0], [0.095, 0.05], [0.16, 1.15], [0.001, 1.15]]), 28), wood, g, x, 0, z); const cl = real("s741wall", "#3f6f78", { roughness: 0.95, sheen: 0.8, sheenColor: "#9fd0d6" }), rb = (w, h, d, x, y, z) => { const s = new THREE.Shape(), r = 0.2; s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5 }), cl, g, x, y, z); }; rb(3.4, 0.75, 3.0, 4.05, 1.5, -2.6); rb(2.3, 0.6, 2.7, 4.05, 2.15, -2.2); rb(0.62, 1.7, 3.0, 2.55, 2.1, -2.6); rb(0.62, 1.7, 3.0, 5.55, 2.1, -2.6);
  const r = ro.r = new THREE.Group(); g.add(r); const dark = new THREE.MeshPhysicalMaterial({ color: "#23272c", roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.15 }), grey = new THREE.MeshPhysicalMaterial({ color: "#e9ecee", roughness: 0.35, clearcoat: 0.6 });
  mesh(new THREE.LatheGeometry(v2([[0.001, 0.05], [0.93, 0.05], [0.99, 0.09], [1.0, 0.14], [1.0, 0.3], [0.985, 0.33]]), 96), dark, r); mesh(new THREE.LatheGeometry(v2([[0.985, 0.335], [0.975, 0.355], [0.94, 0.37], [0.001, 0.375]]), 96), grey, r); const bump = mesh(new THREE.TorusGeometry(1.0, 0.035, 12, 80, Math.PI), std("#3a4047", { roughness: 0.6 }), r, 0, 0.2, 0); bump.rotation.set(Math.PI / 2, 0, -Math.PI / 2); bump.scale.z = 2.6; // bumper in front (+x)
  mesh(new THREE.LatheGeometry(v2([[0.27, 0.37], [0.27, 0.47], [0.25, 0.5], [0.001, 0.505]]), 60), dark, r, -0.28, 0, 0); const seam = mesh(new THREE.TorusGeometry(0.66, 0.006, 8, 90), std("#9aa1a6"), r, 0, 0.376, 0); seam.rotation.x = Math.PI / 2;
  ro.led = std("#0c3a4a", { emissive: "#38d6ff", emissiveIntensity: 1 }); const btn = mesh(cyl(0.085, 0.085, 0.02, 40), std("#d2d7da", { metalness: 0.4, roughness: 0.3 }), r, 0.34, 0.382, 0), rg = mesh(new THREE.TorusGeometry(0.105, 0.012, 10, 50), ro.led, r, 0.34, 0.385, 0); rg.rotation.x = Math.PI / 2;
  ro.br = new THREE.Group(); ro.br.position.set(0.72, 0.045, 0.62); r.add(ro.br); for (let k = 0; k < 3; k++) for (let j = -2; j <= 2; j++) { const h = mesh(cyl(0.006, 0.006, 0.42, 5), std("#e8e8e8"), ro.br, 0, 0, 0), a = k * 2.094 + j * 0.05; h.position.set(Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21); h.quaternion.setFromUnitVectors(Y, V(Math.cos(a), -0.05, Math.sin(a)).normalize()); }
  const R = rng(14); ro.cr = Array.from({ length: 46 }, () => { const m = mesh(lump(6, 1), std(["#c99a5a", "#8d7a66", "#d9c9a8"][Math.floor(R() * 3)]), g, -2.6 + R() * 4.6, 0.02, 0.75 + (R() - 0.5) * 1.4); m.scale.setScalar(0.02 + R() * 0.035); return m; });
}
const RT = [[0, -4.4, 0.75, 0], [3.4, 1.05, 0.75, 0], [4.0, 1.05, 0.75, 0], [5.2, 1.0, 0.75, -2.6], [5.5, 1.0, 0.75, -2.6], [8.6, -1.9, 2.05, -2.6], [9.0, -1.9, 2.05, -2.6], [10, -1.9, 2.05, -4.2]]; // time, x, z, heading (turning about y)
function poseRobot(t, time, still) {
  let i = 0; while (i < RT.length - 2 && t >= RT[i + 1][0]) i++; const a = RT[i], b = RT[i + 1], p = seg(t, a[0], b[0]); if (still) { ro.r.position.set(0, 0, 0.9); ro.r.rotation.y = -0.7; } else { ro.r.position.set(lerp(a[1], b[1], p), 0, lerp(a[2], b[2], p)); ro.r.rotation.y = lerp(a[3], b[3], p); }
  ro.br.rotation.y = still ? 0.4 : time * 9; ro.led.emissiveIntensity = 0.7 + 0.6 * Math.sin(time * 3); const x = still ? 9 : t > 3.4 ? 1.05 : lerp(-4.4, 1.05, seg(t, 0, 3.4)); ro.cr.forEach((c) => { c.visible = c.position.x > x + 0.55; });
}

export default {
  id: "s7-4-1", book: "s7", sec: "4.1", poster: 1, title: { en: "Which stone is alive?", vi: "Hòn đá nào đang sống?" },
  scenes: [
    { name: "Question", dur: 8, en: "One of these stones is really a living thing. Can you find it?", vi: "Trong những hòn đá này có một sinh vật sống. Em tìm được không?", caps: [[0.8, 8, "One of these stones is <b>alive</b>. Which one?"]],
      cam: [[0, [-3.4, 3.6, 8.2], [-0.5, 0.0, 0]], [8, [1.6, 3.4, 7.4], [0.3, 0.05, 0]]] },
    { name: "Growth", dur: 12, flow: true, en: "It is a plant called Lithops, or living stone. After a few weeks, it grows and makes a flower. Real stones do not.", vi: "Đây là cây đá sống (Lithops). Vài tuần sau, cây lớn lên và mọc ra một bông hoa. Hòn đá thì không. Thời gian được tua nhanh.", caps: [[0.8, 4.2, "Some weeks later…"], [5.0, 12, "It is a plant! It shows <b>growth</b>."]],
      cam: [[0, [1.4, 3.1, 6.6], [0, 0.3, 0]], [4.4, [0.4, 2.8, 6.0], [0, 0.65, 0]], [12, [-1.6, 3.1, 5.3], [0, 0.55, 0]]] },
    { name: "Movement and sensitivity", dur: 14, flow: true, en: "In the evening, the petals close. In the light, they open again. The plant can move, and it can sense light. Time is speeded up here.", vi: "Chiều tối cánh hoa khép lại, trời sáng hoa lại mở: cây chuyển động và nhận biết được ánh sáng. Thời gian được tua nhanh.", caps: [[0.8, 6.4, "Evening: the petals close. <b>Movement</b>!"], [7.0, 14, "It senses the light: <b>sensitivity</b>."]],
      cam: [[0, [-1.8, 2.5, 5.9], [0, 0.72, 0]], [14, [1.7, 2.4, 5.7], [0, 0.72, 0]]] },
    { name: "Inside", dur: 15, flow: true, en: "Most of each leaf is underground, but light shines in through the top and helps it make food. Respiration gives the cells energy, and waste gases leave.", vi: "Cây và đất được cắt đôi. Phần lớn lá nằm dưới đất, ánh sáng chiếu qua mặt lá vào trong. Các tia và chấm chỉ là mô hình.", caps: [[0.8, 5.0, "<b>Nutrition</b>: light helps it make food."], [5.6, 10.0, "<b>Respiration</b>: cells get energy from food."], [10.6, 15, "<b>Excretion</b>: waste gases leave."]],
      cam: [[0, [0.6, 1.3, 7.6], [0, -0.45, 0]], [5.4, [0.2, 0.8, 6.2], [0, -0.35, 0]], [10.0, [-0.3, 0.7, 6.0], [0, -0.35, 0]], [15, [-0.5, 1.2, 7.0], [0, 0.1, 0]]] },
    { name: "Reproduction", dur: 12, en: "Rain opens the dry fruit, and the seeds splash out. They grow into new plants. This is reproduction.", vi: "Mưa làm quả khô mở ra, hạt văng ra ngoài và mọc thành cây con.", caps: [[0.8, 12, "<b>Reproduction</b>: its seeds grow into new plants."]],
      cam: [[0, [0.6, 3.2, 5.6], [0, 0.45, 0.1]], [5.0, [0.2, 3.9, 6.4], [0, 0.2, 0.5]], [12, [-0.8, 4.1, 6.6], [0, 0.1, 0.75]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "This robot cleaner can move and sense things in its way. Is it alive?", ans: "No! A living thing needs all seven characteristics.", vi: "Robot hút bụi biết di chuyển và nhận ra vật cản. Nó có phải là sinh vật sống không?", caps: [[0.6, 10, "This robot moves and senses things."], [2.6, 10, "Is it <b>alive</b>?"], [10.5, 14, "<b class='big'>No! It needs all 7.</b>"]],
      cam: [[0, [-1.2, 3.8, 8.6], [-0.3, 0.45, 0.3]], [10, [0.4, 3.6, 8.2], [-0.2, 0.5, 0.4]], [10.01, [0.9, 2.6, 5.2], [0, 0.2, 0.8]], [14, [0.2, 2.5, 4.9], [0, 0.2, 0.8]]] }
  ],
  async build(S) {
    const { scene } = S, hq = S.hq !== false; S.renderer.localClippingEnabled = true; buildGround(scene, hq); buildPlant(scene); buildFlower(scene); buildInside(scene); buildYoung(scene); buildRobot(scene);
    const desert = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8fbfe3"); l.addColorStop(0.42, "#dfeaf0"); l.addColorStop(0.5, "#c9a987"); l.addColorStop(1, "#a88764"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(10px)"; const h = (y, a, c, f) => { g.fillStyle = c; g.beginPath(); g.moveTo(-20, 540); for (let x = -20; x <= 980; x += 20) g.lineTo(x, y + a * Math.sin(x * f) + a * 0.5 * Math.sin(x * f * 2.7 + 1)); g.lineTo(980, 540); g.fill(); }; h(215, 16, "#a8a3b4", 0.009); h(240, 9, "#b89478", 0.013); }), room = backdrop((g) => radial(g, 480, 200, 800, [[0, "#d9dedb"], [1, "#a9b0ad"]]));
    const kc = new THREE.Color(), DAY = new THREE.Color("#fff3e2"), EVE = new THREE.Color("#ff9a58");
    return function frame(k, t, time) {
      const des = k < 5; gr.g.visible = pl.g.visible = des; gr.front.visible = k !== 3; gr.cut.visible = pl.in.visible = inn.g.visible = k === 3; yo.g.visible = k === 4; ro.g.visible = k === 5; fl.g.visible = false; pl.clip.constant = k === 3 ? 0.012 : 99; scene.background = des ? desert : room;
      let dark = 0, sx = 5; if (k === 1) { sx = 5 - 9 * seg(t, 1, 6); poseFlower(seg(t, 1.6, 5.2), seg(t, 5.4, 8.4), time); } else if (k === 2) { dark = seg(t, 1.4, 4.6) * (1 - seg(t, 6.6, 9.6)); sx = t < 5.6 ? lerp(5, 9, seg(t, 1, 5)) : lerp(-9, -4, seg(t, 6, 10)); poseFlower(1, 1 - seg(t, 2.2, 5.0) + seg(t, 8.0, 11.0), time); } else if (k === 4) dark = 0.35 * seg(t, 0, 1) * (1 - seg(t, 4.4, 6));
      S.key.position.set(k === 5 ? -4 : k === 3 ? -4 : sx, k === 2 ? lerp(8, 2.6, dark) : 8, k === 5 ? 6 : 6); S.key.color.copy(kc.copy(DAY).lerp(EVE, k === 2 ? dark : 0)); S.key.intensity = (k === 5 ? 2.2 : 3.0) * (1 - 0.72 * dark); S.hemi.intensity = lerp(0.75, 0.3, dark); S.rim.intensity = k === 5 ? 0.6 : lerp(1.1, 1.6, dark); S.fill.intensity = lerp(k === 3 ? 1.6 : 0.8, 0.2, dark); scene.environmentIntensity = lerp(0.55, 0.22, dark); scene.backgroundIntensity = lerp(1, 0.22, dark);
      if (k === 3) poseInside(t, time); else if (k === 4) poseYoung(t); else if (k === 5) poseRobot(t, time, t >= 10);
    };
  }
};

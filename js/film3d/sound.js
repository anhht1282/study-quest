// Film "How does sound reach your ear?" - Science 7, topic 6.1 Sound waves (sound).
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, UP, dots, arrow, showArrow, studio, bench, glass, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";

const TAU = Math.PI * 2, LIT = new THREE.Color("#ffffff"), DIM = new THREE.Color("#4f8fc4"), HOT = new THREE.Color("#ff9a2e"), COL = new THREE.Color();
LOOKS.soundPaper = "float n = fbm(q * 9.), f = vn(q * 70.); hgt = .0035 * f + .004 * n; tint = vec3(.72 + .35 * n + .12 * f);";
LOOKS.soundHide = "float n = fbm(q * 2.4), f = vn(q * 40.); hgt = .0012 * f; float d = smoothstep(1.0, .1, length(q.xz)); tint = mix(vec3(1.), vec3(.86, .80, .70), d * n * 1.3) * (.95 + .06 * f);";
const plank = (c, l, a) => `float g = fbm(vec3(${c})), l = vn(vec3(${l})); float ring = .5 + .5 * sin(g * 30.); hgt = .0012 * l; tint = mix(vec3(${a}), vec3(1.08, 1.05, 1.), .45 * ring + .55 * l);`;
LOOKS.soundWoodY = plank("q.y * .5, q.x * 3.4, q.z * 3.4", "q.y * 1.6, q.x * 45., q.z * 45.", ".60, .48, .40"); LOOKS.soundWoodZ = plank("q.z * .9, q.x * 6., q.y * 6.", "q.z * 2., q.x * 50., q.y * 50.", ".66, .54, .44");
LOOKS.soundLacquer = "vec2 c = cells(q * 34.); hgt = 0.; tint = vec3(.86 + .3 * smoothstep(.45, .0, c.x));";
LOOKS.soundSkin = "hgt = .0012 * vn(q * 50.); tint = mix(vec3(.93, .82, .78), vec3(1.05, 1.02, 1.), fbm(q * 3.5) * 1.15);";
const lathe = (pts, n = 64) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), n);
const spline = (pts, k = 40) => new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p))).getPoints(k).map((p) => [Math.max(0.0001, p.x), p.y]);
const roundBox = (w, h, d, r, m, parent, x, y, z, hole) => { // hole: [height, radius]
  const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, TAU); if (hole) { const o = new THREE.Path(); o.absarc(0, hole[0], hole[1], 0, TAU, true); s.holes.push(o); }
  const G = new THREE.ExtrudeGeometry(s, { depth: d - 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: hole ? 48 : 10 }); G.translate(0, 0, -(d - 0.06) / 2); return mesh(G, m, parent, x, y, z);
};
const tiny = (n, r) => { const d = dots(n, r); d.mesh.geometry = new THREE.IcosahedronGeometry(r, 1); d.mesh.castShadow = false; return d; };

// ------------------------------------------------------------------ loudspeaker, air and ear
const sp = {}, EAR = 2.5, X0 = -2.3, K = TAU / 1.45, W = TAU * 0.62, AMP = 0.13, YC = 1.35;
function buildSpeaker(scene, hq) {
  const g = sp.g = new THREE.Group(); scene.add(g); const c = new THREE.Group(); g.add(c); c.position.set(X0 - 0.95, YC, 0); c.rotation.y = Math.PI / 2;   // the speaker looks along +x
  const black = std("#15171a", { roughness: 0.75 }), steel = std("#aab0b6", { metalness: 0.9, roughness: 0.3 }), rubber = std("#1d1e20", { roughness: 0.55 });
  roundBox(2.3, 3.7, 1.8, 0.08, real("soundWoodY", "#93592f", { roughness: 0.4, clearcoat: 0.4 }), c, 0, 0.35, 0, [-0.35, 0.95]); roundBox(2.12, 3.5, 0.08, 0.06, black, c, 0, 0.35, 0.9, [-0.35, 0.93]); mesh(cyl(1, 1, 0.05, 40), black, c, 0, 0, -0.1).rotation.x = Math.PI / 2;
  const ring = mesh(new THREE.TorusGeometry(0.98, 0.05, 14, 80), steel, c, 0, 0, 0.95); ring.castShadow = false;
  for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + 0.5, s = mesh(cyl(0.045, 0.045, 0.05, 16), steel, c, Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0.97); s.rotation.x = Math.PI / 2; }
  sp.rub = mesh(new THREE.TorusGeometry(0.86, 0.085, 16, 80), rubber, c, 0, 0, 0.93);
  const cone = sp.cone = new THREE.Group(); c.add(cone); const m = mesh(lathe([[0.27, -0.42], [0.5, -0.24], [0.68, -0.08], [0.8, 0.02]], 80), real("soundPaper", "#a29c94", { side: THREE.DoubleSide, roughness: 0.85 }), cone, 0, 0, 0.93); m.rotation.x = Math.PI / 2;
  const cap = mesh(new THREE.SphereGeometry(0.33, 40, 16, 0, TAU, 0, 1.05), real("soundPaper", "#55524e", { roughness: 0.5 }), cone, 0, 0, 0.35); cap.rotation.x = Math.PI / 2;
  const tw = mesh(new THREE.TorusGeometry(0.33, 0.04, 12, 60), steel, c, 0, 1.5, 0.95); tw.castShadow = false; mesh(cyl(0.32, 0.32, 0.02, 40), std("#26282b", { roughness: 0.5 }), c, 0, 1.5, 0.95).rotation.x = Math.PI / 2; mesh(sphere(0.15, 32, 20), std("#3b3f45", { roughness: 0.3, metalness: 0.5 }), c, 0, 1.5, 0.93);
  const R = rng(5), N = sp.n = hq ? 1500 : 800; sp.air = tiny(N, 0.026); g.add(sp.air.mesh); sp.p = [];
  for (let k = 0; k < N; k++) { const u = (k + R()) / N, a = R() * TAU, q = Math.sqrt(R()) * lerp(0.92, 0.62, u); sp.p.push([u * (EAR - X0), YC + Math.sin(a) * q, Math.cos(a) * q * lerp(0.8, 0.3, u), R() * TAU]); }
  sp.mark = dots(3, 0.085, std("#ff7a10", { emissive: "#ff5a00", emissiveIntensity: 0.35, roughness: 0.35 })); g.add(sp.mark.mesh);
  sp.a1 = arrow(V(-1.2, YC + 1.35, 0), V(1.4, YC + 1.35, 0), "#4dabf7"); g.add(sp.a1);
  mesh(new THREE.BoxGeometry(3.4, 0.14, 3), real("wood", "#5f4029"), g, X0 - 0.95, YC - 1.6, 0);
}
/** an outer ear (pinna), 1 unit tall: out = +z, front of the face = +x */
function earGeo() {
  const NR = 44, NA = 110, pos = [], col = [], idx = [], g2 = (x, y, a, b, s) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (s * s)), band = (r, c, w) => Math.exp(-(((r - c) / w) ** 2));
  for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) {
    const r = i / NR, a = j / NA * TAU, sn = Math.sin(a), x = r * (0.30 * Math.cos(a) * (1 + 0.28 * sn) - 0.05 * sn), y = r * 0.5 * sn;   // a: 0 front, quarter turn up, half turn back
    const hel = seg(a, 0.15, 0.9) * (1 - seg(a, 3.7, 4.6)), ant = seg(a, 1.7, 2.6) * (1 - seg(a, 3.9, 4.6));
    let h = 0.17 + 0.13 * hel * band(r, 0.87, 0.10) + 0.09 * ant * band(r, 0.55, 0.12) - 0.19 * g2(x, y, 0.035, -0.06, 0.13) - 0.06 * g2(x, y, 0.02, 0.12, 0.09) + 0.14 * g2(x, y, 0.205, -0.07, 0.065) + 0.10 * g2(x, y, 0.07, -0.245, 0.06) + 0.06 * g2(x, y, 0.15, 0.07, 0.05) + 0.05 * g2(x, y, -0.0, -0.4, 0.12);
    const e = clamp((r - 0.93) / 0.07); h = lerp(h, -0.2, 1 - Math.sqrt(1 - Math.min(0.999, e * e))); pos.push(x * (1 + 0.02 * e), y, h);
    const d = 1 - 0.8 * g2(x, y, 0.075, -0.07, 0.055) - 0.25 * g2(x, y, 0.03, -0.04, 0.14), w = 1 - 0.18 * hel * band(r, 0.71, 0.06); col.push(d * w, d * w * (0.88 + 0.12 * d), d * w * (0.86 + 0.14 * d));
  }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const q = i * (NA + 1) + j; idx.push(q, q + NA + 1, q + NA + 2, q, q + NA + 2, q + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
const wave = (x, t) => { const ph = W * t - K * x, on = clamp(ph / TAU); return [AMP * on * Math.sin(ph), on * Math.cos(ph)]; };   // shift and squeeze of the air x beyond the cone
function poseSpeaker(time, t, { air = 1, mark = 0, arrowP = 0 }) { // t: seconds since the cone started
  sp.cone.position.z = wave(0, t)[0]; sp.air.mesh.visible = air > 0.01; sp.mark.mesh.visible = mark > 0.01; showArrow(sp.a1, arrowP);
  const p = V(0, 0, 0); sp.p.forEach((a, k) => { const [d, s] = wave(a[0], t); p.set(X0 + a[0] + d + 0.012 * Math.sin(time * 2 + a[3]), a[1] + 0.012 * Math.cos(time * 1.7 + a[3]), a[2]); COL.copy(DIM).lerp(LIT, clamp(0.42 + 0.58 * s)); sp.air.set(k, p, air * (1 + 0.25 * s), COL); }); sp.air.done();
  [1.1, 2.2, 3.3].forEach((x, k) => sp.mark.set(k, p.set(X0 + x + wave(x, t)[0], YC, 0.95), mark)); sp.mark.done();
}

// ------------------------------------------------------------------ a drum with rice on its skin
const dr = {}, TOP = 1.75, RAD = 1.55, HITS = [[2.4, 0.3], [7.2, 1]];
function buildDrum(scene) {
  const g = dr.g = new THREE.Group(); scene.add(g); const chrome = std("#d9dde0", { metalness: 1, roughness: 0.18 });
  g.add(bench(16, 8, "#7d5638")); mesh(cyl(RAD, RAD, TOP - 0.1, 96), real("soundLacquer", "#a81f1c", { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06 }), g, 0, TOP / 2, 0);
  for (const y of [0.1, TOP - 0.02]) { mesh(lathe([[RAD + 0.01, -0.09], [RAD + 0.09, -0.09], [RAD + 0.09, 0.06], [RAD + 0.05, 0.1], [RAD + 0.01, 0.06], [RAD + 0.01, -0.09]], 96), chrome, g, 0, y, 0); }
  for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + 0.2, x = Math.cos(a) * (RAD + 0.12), z = Math.sin(a) * (RAD + 0.12); mesh(cyl(0.025, 0.025, TOP - 0.05, 12), chrome, g, x, TOP / 2 + 0.03, z); mesh(new THREE.CapsuleGeometry(0.075, 0.28, 6, 16), chrome, g, x * 0.985, TOP / 2, z * 0.985); mesh(cyl(0.05, 0.05, 0.09, 6), chrome, g, x, TOP + 0.03, z); }
  const NR = dr.nr = 28, NA = 72, pos = [], idx = []; for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) { const r = RAD * i / NR, a = j / NA * TAU; pos.push(r * Math.cos(a), 0, -r * Math.sin(a)); }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const q = i * (NA + 1) + j; idx.push(q, q + NA + 1, q + NA + 2, q, q + NA + 2, q + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); dr.skin = mesh(G, real("soundHide", "#efe6d4", { roughness: 0.6 }), g, 0, TOP, 0);
  const s = dr.stick = new THREE.Group(); g.add(s); s.position.set(3.1, TOP + 1.15, 1.5); const L = dr.len = s.position.distanceTo(V(0.25, TOP + 0.07, 0.1));
  const st = mesh(lathe(spline([[0.001, L + 0.07], [0.06, L + 0.03], [0.075, L - 0.06], [0.045, L - 0.17], [0.075, L - 0.6], [0.1, L - 1.3], [0.105, 0], [0.105, -0.8], [0.001, -0.85]], 80), 28), real("wood", "#d9a866", { roughness: 0.45, side: THREE.DoubleSide }), s); st.castShadow = true;
  dr.q0 = new THREE.Quaternion().setFromUnitVectors(UP, V(0.25, TOP + 0.07, 0.1).sub(s.position).normalize()); dr.ax = V(1.4, 0, -2.85).normalize();
  const R = rng(31), N = 90; dr.rice = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.022, 0.075, 4, 10), std("#fffaf0", { roughness: 0.45 }), N); dr.rice.castShadow = true; dr.rice.frustumCulled = false; g.add(dr.rice); dr.r = [];
  while (dr.r.length < N) { const a = R() * TAU, r = Math.sqrt(R()) * 1.2, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.hypot(x - 0.25, z - 0.1) < 0.2) continue; dr.r.push({ x, z, r, h: 0.35 + 0.65 * R(), a: R() * TAU, dx: R() - 0.5, dz: R() - 0.5, s: R() - 0.5 }); }
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QB = new THREE.Quaternion(), ONE = V(1, 1, 1), P0 = V(0, 0, 0);
function hop(t, h) { const T = 1.5 * Math.sqrt(h); if (t <= 0) return 0; if (t < T) { const u = t / T; return 4 * h * u * (1 - u); } t -= T; if (t < T * 0.5) { const u = t / T * 2; return h * u * (1 - u); } return 0; }
function poseDrum(t) {
  let A = 0; HITS.forEach(([h, s], i) => { if (t > h && !(i === 0 && t > HITS[1][0])) A = -0.17 * s * Math.exp(-0.55 * (t - h)) * Math.cos(TAU * 1.5 * (t - h)) * clamp((t - h) * 12); });
  const p = dr.skin.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, A * Math.cos(Math.PI / 2 * Math.min(1, Math.hypot(p.getX(k), p.getZ(k)) / RAD))); p.needsUpdate = true; dr.skin.geometry.computeVertexNormals();
  let up = 0.3; HITS.forEach(([h, s]) => { const H = 0.22 + 0.5 * s; if (t > h - 1.6 && t <= h) up = t < h - 0.3 ? lerp(0.3, H, seg(t, h - 1.6, h - 0.4)) : H * (1 - Math.pow(lin(t, h - 0.3, h), 2)); else if (t > h && t < h + 1.2) up = 0.3 * seg(t, h + 0.04, h + 0.9); });
  dr.stick.quaternion.setFromAxisAngle(dr.ax, up).multiply(dr.q0);
  dr.r.forEach((c, k) => {
    let x = c.x, z = c.z, y = 0, spin = 0; HITS.forEach(([h, s]) => { const H = c.h * (s > 0.5 ? 0.95 : 0.12) * (1.15 - 0.5 * c.r / RAD), T = 1.5 * Math.sqrt(H), u = clamp((t - h - 0.03) / T); x += c.dx * 0.25 * s * u; z += c.dz * 0.25 * s * u; y = Math.max(y, hop(t - h - 0.03, H)); spin += Math.round(c.s * 5 * s) * TAU / 2 * u; });
    const r = Math.hypot(x, z); y = Math.max(y, 0) + A * Math.cos(Math.PI / 2 * Math.min(1, r / RAD)) + TOP + 0.024; Q.setFromAxisAngle(UP, c.a).multiply(QB.setFromAxisAngle(V(0, 0, 1), Math.PI / 2 + spin)); M.compose(P0.set(x, y, z), Q, ONE); dr.rice.setMatrixAt(k, M);
  }); dr.rice.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ ringing alarm clock in a glass jar, with a vacuum pump
const jar = {}, BELL = V(0, 2.0, 0);
function buildJar(scene) {
  const g = jar.g = new THREE.Group(); scene.add(g); g.add(bench(18, 7)); const chrome = std("#dfe3e6", { metalness: 1, roughness: 0.16 }), brass = real("brass", "#d3a24a", { metalness: 1, roughness: 0.25 }), red = std("#b3231f", { roughness: 0.25 }), dark = std("#5b636b", { metalness: 0.75, roughness: 0.38 });
  mesh(lathe([[0.001, 0], [2.05, 0], [2.02, 0.16], [1.95, 0.2], [0.001, 0.2]], 96), dark, g); mesh(cyl(1.72, 1.72, 0.04, 80), std("#171717", { roughness: 0.9 }), g, 0, 0.215, 0); mesh(lathe([[0.78, 0.22], [0.78, 0.36], [0.72, 0.4], [0.001, 0.4]], 60), std("#c9b27a", { roughness: 1 }), g);
  const G = mesh(lathe(spline([[1.62, 0.24], [1.6, 0.5], [1.6, 1.6], [1.58, 2.5], [1.4, 3.15], [0.9, 3.62], [0.3, 3.8], [0.001, 3.82]], 70), 96), glass("#dff2f7", 0.8), g); G.castShadow = false; G.renderOrder = 6; const lip = mesh(new THREE.TorusGeometry(1.62, 0.05, 12, 96), glass("#eefaff", 1.6), g, 0, 0.27, 0); lip.rotation.x = Math.PI / 2; lip.castShadow = false; lip.renderOrder = 6; const knob = mesh(sphere(0.2, 32, 24), glass("#eefaff", 1.4), g, 0, 4.0, 0); knob.castShadow = false; knob.renderOrder = 6;
  const c = jar.clock = new THREE.Group(); g.add(c); c.position.set(0, 1.24, 0);
  const body = mesh(lathe([[0.001, -0.32], [0.7, -0.32], [0.8, -0.24], [0.82, 0], [0.8, 0.26]], 72), red, c); body.rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.77, 0.055, 16, 80), chrome, c, 0, 0, 0.28);
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const x = cv.getContext("2d"); x.fillStyle = "#fbf6e8"; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.fillStyle = "#1c1c1c"; for (let k = 0; k < 60; k++) { x.save(); x.rotate(k * TAU / 60); k % 5 ? x.fillRect(-1.5, -236, 3, 12) : x.fillRect(-6, -236, 12, 40); x.restore(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; mesh(new THREE.CircleGeometry(0.76, 64), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }), c, 0, 0, 0.262);
  const hand = (l, w, a, z) => { const h = mesh(new THREE.BoxGeometry(w, l, 0.015), std("#111", { roughness: 0.4 }), c, -Math.sin(a) * l * 0.42, Math.cos(a) * l * 0.42, z); h.rotation.z = a; h.castShadow = false; }; hand(0.42, 0.055, TAU * 0.415, 0.285); hand(0.6, 0.04, -TAU * 0.0, 0.3); mesh(cyl(0.05, 0.05, 0.05, 20), chrome, c, 0, 0, 0.3).rotation.x = Math.PI / 2;
  jar.bells = [-1, 1].map((s) => { const b = new THREE.Group(); c.add(b); b.position.set(s * 0.47, 0.72, 0); b.rotation.z = -s * 0.42; mesh(cyl(0.035, 0.035, 0.3, 14), chrome, b, 0, 0.05, 0); mesh(lathe(spline([[0.4, 0.14], [0.385, 0.2], [0.33, 0.34], [0.2, 0.46], [0.001, 0.5]], 30), 56), new THREE.MeshStandardMaterial({ color: "#d9ab52", metalness: 1, roughness: 0.2, side: THREE.DoubleSide }), b); mesh(sphere(0.055, 16, 12), chrome, b, 0, 0.52, 0); return b; });
  const h = jar.ham = new THREE.Group(); c.add(h); h.position.set(0, 0.76, 0); mesh(cyl(0.022, 0.022, 0.42, 12), chrome, h, 0, 0.2, 0); const hd = mesh(cyl(0.06, 0.06, 0.16, 20), chrome, h, 0, 0.42, 0); hd.rotation.z = Math.PI / 2;
  const hd2 = mesh(new THREE.TorusGeometry(0.62, 0.032, 12, 48, Math.PI * 0.78), chrome, c, 0, 0.86, 0); hd2.rotation.z = Math.PI * 0.11;
  for (const s of [-1, 1]) { const f = mesh(lathe([[0.001, 0], [0.07, 0], [0.085, 0.03], [0.05, 0.1], [0.03, 0.35]], 24), chrome, c, s * 0.62, -0.84, 0.05); f.rotation.z = s * 0.5; }
  const T = new THREE.CatmullRomCurve3([V(1.9, 0.1, 0.4), V(2.3, 0.12, 0.6), V(2.7, 0.1, 0.9), V(3.2, 0.14, 0.6), V(3.45, 0.3, 0.0)]); mesh(new THREE.TubeGeometry(T, 60, 0.085, 16), std("#7a2a22", { roughness: 0.6 }), g); mesh(cyl(0.12, 0.12, 0.2, 24), brass, g, 1.98, 0.1, 0.38).rotation.z = Math.PI / 2;
  const pu = new THREE.Group(); g.add(pu); pu.position.set(3.45, 0, -0.25); mesh(lathe([[0.001, 0], [0.62, 0], [0.64, 0.08], [0.58, 0.16], [0.3, 0.2], [0.3, 0.3]], 60), dark, pu); mesh(lathe([[0.26, 0.2], [0.26, 1.75], [0.3, 1.77], [0.3, 1.88], [0.08, 1.9], [0.08, 1.98], [0.001, 1.98]], 48), brass, pu);
  jar.rod = new THREE.Group(); pu.add(jar.rod); mesh(cyl(0.04, 0.04, 1.5, 16), chrome, jar.rod, 0, 1.25, 0); const gr = mesh(lathe(spline([[0.001, -0.5], [0.07, -0.47], [0.09, -0.3], [0.065, 0], [0.09, 0.3], [0.07, 0.47], [0.001, 0.5]], 40), 24), real("wood", "#6d3b1f", { roughness: 0.35, clearcoat: 0.5 }), jar.rod, 0, 2.05, 0); gr.rotation.z = Math.PI / 2;
  const R = rng(12); jar.in = []; while (jar.in.length < 230) { const a = R() * TAU, r = Math.sqrt(R()) * 1.48, y = 0.35 + R() * 3.2, X = Math.cos(a) * r, Z = Math.sin(a) * r; if (r > 1.48 * Math.sqrt(clamp((3.85 - y) / 1.1)) || (Math.abs(X) < 1.0 && Math.abs(Z) < 0.5 && y < 2.4)) continue; jar.in.push([V(X, y, Z), R()]); } jar.in.sort((a, b) => a[0].y - b[0].y).forEach((p, k) => { p[1] = 0.6 * (0.7 * k / 230 + 0.3 * p[1]); });
  jar.out = []; while (jar.out.length < 760) { const p = V((R() - 0.5) * 12, 0.15 + R() * 4.6, (R() - 0.5) * 1.1); if (Math.hypot(p.x, p.z) < 1.85 && p.y < 4.3) continue; if (Math.abs(p.x - 3.45) < 0.75) continue; jar.out.push(p); }
  jar.air = tiny(990, 0.034); g.add(jar.air.mesh);
}
function poseJar(time, gone, loud) { // gone 0..1: air pumped out
  const s = Math.sin(time * 50); jar.ham.rotation.z = 0.2 * s; jar.bells.forEach((b, k) => { b.position.x = (k ? 1 : -1) * 0.47 + 0.008 * Math.sin(time * 61 + k); }); const st = gone > 0 && gone < 1 ? 0.5 - 0.5 * Math.cos(gone * TAU * 5) : 0; jar.rod.position.y = 0.55 * st;
  const p = V(0, 0, 0), dir = V(0, 0, 0), put = (k, q, size, amp) => { dir.copy(q).sub(BELL); const r = dir.length(), ph = TAU * (1.5 * time - r / 0.95); p.copy(q).addScaledVector(dir, 0.085 * amp * Math.sin(ph) / r); COL.copy(DIM).lerp(LIT, clamp(0.4 + 0.6 * amp * Math.cos(ph))); jar.air.set(k, p, size, COL); }, hole = V(1.3, 0.24, 0.3);
  jar.in.forEach(([q, d], k) => { const u = clamp((gone - d) / 0.4), e = u * u; put(k, e ? q.clone().lerp(hole, e) : q, 1 - seg(u, 0.75, 1), loud); }); jar.out.forEach((q, k) => put(230 + k, q, 1, loud)); jar.air.done();
}

// ------------------------------------------------------------------ rulers held on the edge of a table
const ru = {};
function buildRulers(scene) {
  const g = ru.g = new THREE.Group(); scene.add(g); const steel = std("#59636d", { metalness: 0.8, roughness: 0.4 }), blue = std("#1f5fa8", { roughness: 0.4, metalness: 0.2 }), chrome = std("#cfd4d8", { metalness: 1, roughness: 0.25 });
  for (let k = 0; k < 5; k++) mesh(new THREE.BoxGeometry(6, 0.22, 0.97), real("wood", ["#94643f", "#8a5c3a", "#9d6b45"][k % 3]), g, -3, -0.11, -2 + k); mesh(new THREE.BoxGeometry(5.6, 0.5, 4.6), real("wood", "#6f482c"), g, -3.1, -0.47, 0);
  const cv = document.createElement("canvas"); cv.width = 2048; cv.height = 200; const x = cv.getContext("2d"); x.fillStyle = "#e9c069"; x.fillRect(0, 0, 2048, 200); const R = rng(3); for (let k = 0; k < 260; k++) { x.fillStyle = "rgba(120,70,20," + 0.05 * R() + ")"; x.fillRect(0, R() * 200, 2048, 1 + R() * 3); }
  x.fillStyle = "#2a1a0c"; for (let k = 0; k <= 300; k++) { const l = k % 10 === 0 ? 62 : k % 5 === 0 ? 44 : 28, X = 24 + k * 6.6666; x.fillRect(X, 200 - l, 2.4, l); x.fillRect(X, 0, 2.4, l * 0.7); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16;
  const side = std("#c99b4c", { roughness: 0.5 }), top = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.4, clearcoat: 0.5 });
  ru.r = [-0.85, 0.85].map((z) => { const m = mesh(new THREE.BoxGeometry(3.6, 0.045, 0.42, 90, 1, 1), [side, side, top, side, side, side], g, 0, 0, z); m.userData.x = Float32Array.from(m.geometry.attributes.position.array); m.frustumCulled = false; return m; });
  roundBox(0.42, 0.24, 2.5, 0.04, real("soundWoodZ", "#b98350"), g, -0.42, 0.18, 0);
  for (const z of [0]) { const c = new THREE.Group(); g.add(c); c.position.set(-0.42, 0, z); const s = new THREE.Shape(); [[-0.12, 0.42], [-0.12, 0.62], [0.62, 0.62], [0.78, 0.46], [0.78, -1.1], [0.62, -1.26], [-0.12, -1.26], [-0.12, -1.06], [0.5, -1.06], [0.56, -1.0], [0.56, 0.36], [0.5, 0.42]].forEach((p, k) => (k ? s.lineTo(...p) : s.moveTo(...p)));
    const G = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3 }); G.translate(0, 0, -0.06); mesh(G, blue, c); mesh(cyl(0.05, 0.05, 0.95, 16), chrome, c, 0, -1.25, 0); mesh(cyl(0.13, 0.11, 0.06, 24), chrome, c, 0, -0.75, 0); mesh(cyl(0.1, 0.1, 0.1, 24), blue, c, 0, 0.36, 0); const h = mesh(cyl(0.028, 0.028, 0.6, 12), chrome, c, 0, -1.66, 0); h.rotation.x = Math.PI / 2; }
}
function poseRuler(i, L, y) { // L: free length, y: height of the end
  const m = ru.r[i], p = m.geometry.attributes.position, b = m.userData.x, x0 = L - 1.8; m.position.y = 0.025;
  for (let k = 0; k < p.count; k++) { const x = b[k * 3] + x0, q = clamp(x / L), d = y * q * q * (3 - q) / 2; const sl = x > 0 ? y * (6 * q - 3 * q * q) / (2 * L) : 0; p.setXYZ(k, x - b[k * 3 + 1] * sl - (x > 0 ? 0.6 * y * y * q * q * q / L : 0), b[k * 3 + 1] + d, b[k * 3 + 2]); } p.needsUpdate = true; m.geometry.computeVertexNormals();
}

export default {
  id: "sound", title: { en: "How does sound reach your ear?", vi: "Âm thanh đến tai em bằng cách nào?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 8, en: "The loudspeaker is over there. How does its sound reach your ear?", vi: "Chiếc loa ở đằng kia, tai em ở đằng này. Âm thanh đến tai em bằng cách nào?", caps: [[0.8, 8, "How does <b>sound</b> reach your ear?"]], cam: [[0, [-1.6, 2.1, 9.6], [-1.0, 1.3, 0]], [8, [1.2, 1.9, 11.6], [0, 1.2, 0]]] },
    { name: "Vibration", dur: 13, stack: true, en: "The drum vibrates, so the rice jumps. A harder hit makes a louder sound. This is slow motion, with the vibrations drawn bigger.", vi: "Mặt trống rung (dao động) nên hạt gạo nảy lên. Gõ mạnh hơn: dao động lớn hơn, âm to hơn. Phim quay chậm, dao động được vẽ to ra.", caps: [[0.8, 13, "The drum <b>vibrates</b>."], [7.8, 13, "Hit harder: bigger vibration, <b class='hi'>louder</b> sound."]], cam: [[0, [-1.6, 4.4, 6.6], [0, 1.1, 0]], [4.6, [-1.2, 3.3, 6.3], [0, 1.25, 0]], [13, [0.6, 3.0, 6.6], [0, 1.3, 0]]] },
    { name: "Sound wave", dur: 14, stack: true, en: "Watch the orange particle. It only moves backwards and forwards, but the wave reaches your ear. Real particles are much smaller and faster.", vi: "Màng loa đẩy không khí. Mỗi hạt chỉ dao động tiến – lùi tại chỗ (xem hạt màu cam), còn sóng âm truyền tới tai. Hạt được vẽ to và chậm hơn thật rất nhiều.", caps: [[0.8, 14, "Particles vibrate <b class='hi'>backwards and forwards</b>."], [7.4, 14, "The <b class='lo'>sound wave</b> travels on."]], cam: [[0, [-0.4, 2.2, 7.6], [-1.6, 1.15, 0]], [3.4, [0.2, 1.8, 7.0], [-0.8, 1.05, 0]], [6.4, [0.4, 1.8, 7.0], [-0.6, 1.05, 0]], [9.6, [1.0, 1.9, 11.2], [0, 1.15, 0]], [14, [1.6, 1.9, 11.0], [0.1, 1.15, 0]]] },
    { name: "Vacuum", dur: 13, stack: true, en: "Pump all the air out. The bell still vibrates, but no particles can carry the sound, so you hear nothing.", vi: "Bơm hút hết không khí trong bình: chuông vẫn rung, nhưng không còn hạt nào để truyền dao động nên ta không nghe thấy gì.", caps: [[0.8, 13, "Pump out the <b>air</b>."], [8.2, 13, "A <b class='lo'>vacuum</b>: no particles, no sound."]], cam: [[0, [2.6, 3.3, 11.4], [0.75, 1.7, 0]], [4, [1.0, 3.0, 11.0], [0.8, 1.7, 0]], [13, [-1.6, 2.8, 10.8], [0.7, 1.7, 0]]] },
    { name: "Pitch", dur: 12, stack: true, en: "Flick a ruler on the table edge. A long end vibrates slowly, and a short end vibrates fast. Try it at home!", vi: "Kẹp thước vào mép bàn rồi bật nhẹ. Phần thò ra dài rung chậm: âm trầm. Phần thò ra ngắn rung nhanh: âm bổng. Em thử ở nhà nhé!", caps: [[0.8, 12, "Slow vibration <i>→</i> <b class='lo'>low pitch</b>"], [5.4, 12, "Fast vibration <i>→</i> <b class='hi'>high pitch</b>"]], cam: [[0, [4.6, 2.6, 5.6], [0.8, -0.35, 0]], [4.6, [4.4, 2.1, 5.0], [0.9, -0.3, 0]], [12, [3.4, 1.9, 5.2], [0.8, -0.3, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "Both rulers stick out equally far and vibrate equally fast. Which one is louder?", ans: "The front one! Its vibration is bigger.", vi: "Hai thước thò ra dài bằng nhau và rung nhanh như nhau. Thước nào kêu to hơn?", caps: [[0.6, 10, "Front or back ruler:"], [2.0, 10, "which one is <b>louder</b>?"], [10.5, 14, "<b class='big'>Front!</b> Bigger vibration, louder sound."]], cam: [[0, [4.4, 1.9, 5.0], [0.8, -0.3, 0]], [10, [3.4, 1.6, 5.4], [0.8, -0.3, 0]], [14, [3.2, 1.5, 4.8], [0.9, -0.25, 0.2]]] }
  ],
  async build(S) {
    const { scene } = S; buildSpeaker(scene, S.hq); const head = new THREE.Group(); sp.g.add(head); await buildBody(head); poseBody({ skin: 1 }); head.scale.setScalar(1.55); head.position.set(3.0, YC - 3.55 * 1.55, -0.98); head.rotation.y = 1.3; sp.g.rotation.y = -0.42;
    const ear = mesh(earGeo(), real("soundSkin", "#d79b78", { roughness: 0.5, vertexColors: true, sheen: 0.4, sheenColor: "#ff9d7a", sheenRoughness: 0.5 }), head, -0.65, 3.57, -0.04); ear.scale.set(0.5, 0.5, 0.5); ear.rotation.set(0, -Math.PI / 2 + 0.42, 0, "YXZ"); ear.rotateZ(0.12);
    buildDrum(scene); buildJar(scene); buildRulers(scene); const cool = scene.background = studio(), warm = studio("#6a5546", "#3a2c25", "#17100d");
    return function frame(k, t, time) {
      sp.g.visible = k === 0 || k === 2; dr.g.visible = k === 1; jar.g.visible = k === 3; ru.g.visible = k > 3; scene.background = k === 1 || k > 3 ? warm : cool; S.key.position.set(k === 1 ? -4 : 5, 8, k === 1 ? 6 : 8); S.rim.intensity = k === 3 ? 1.6 : k > 3 ? 0.7 : 2.4;
      if (k === 0) poseSpeaker(time, Math.max(0, t - 1), { air: 0 });
      else if (k === 1) poseDrum(t);
      else if (k === 2) poseSpeaker(time, Math.max(0, t - 1.4), { mark: seg(t, 3.2, 4.2), arrowP: seg(t, 7.6, 8.6) });
      else if (k === 3) poseJar(time, lin(t, 2.6, 8.2), 1 - seg(t, 4.2, 8.0));
      else { const q = k === 5, L = q ? [1.7, 1.7] : [2.5, 1.2], f = q ? [1.3, 1.3] : [0.75, 3.25], A = q ? [0.12, 0.62] : [0.5, 0.3], s = q ? [0, 0] : [1, 5.2]; [0, 1].forEach((i) => { const u = Math.max(0, t - s[i]); poseRuler(i, L[i], -A[i] * clamp(u * 3) * Math.exp(-(q ? 0.02 : 0.03) * u) * Math.sin(TAU * f[i] * u)); }); }
    };
  }
};

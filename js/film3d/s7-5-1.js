// Film "Hit it hard: what happens?" - Science 7, topic 5.1 Metals and non-metals: malleable, ductile, sonorous against brittle.
// Own examples: copper on an anvil, aluminium wire, a bronze gong, charcoal (the book shows iron, copper wire, cymbals, sulfur).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, cyl, std, backdrop, radial, bench } from "./core.js";
import { lathe, tube, steel, smoke } from "./lab-metalacid.js";
import { rbox } from "./lab-dissolve.js";
import { hob } from "./s7-2-6.js";
import { horseshoe } from "./lab-fes.js";

LOOKS.s751Iron = "float n = fbm(q * 6.); hgt = .014 * n; tint = mix(vec3(.62, .58, .56), vec3(1.1, 1.06, 1.02), smoothstep(.25, .7, n));";
LOOKS.s751Face = "float n = vn(vec3(q.x * 3., 1., q.z * 60.)), m = vn(q * 7.); hgt = .0014 * n; tint = vec3(.72 + .22 * n + .16 * m);";
LOOKS.s751Bark = "float a = atan(q.z, q.x), n = vn(vec3(a * 11., q.y * 1.1, 2.)), m = vn(q * 15.); hgt = .09 * n + .015 * m; tint = mix(vec3(.45, .40, .36), vec3(1.15, 1.06, .96), n * .8 + m * .25);";
LOOKS.s751Sulfur = "float n = fbm(q * 7. + 2.), g = vn(q * 48.); hgt = .022 * n + .007 * g; tint = mix(vec3(.80, .66, .28), vec3(1.06, 1.04, .92), smoothstep(.22, .66, n)) * (.88 + .2 * g);";
LOOKS.s751Char = "float g = vn(vec3(q.x * 3., q.y * 34., q.z * 34.)), n = vn(q * 11.); hgt = .02 * g + .012 * n; tint = vec3(.5 + .8 * g * n + .25 * g);";
LOOKS.s751Gong = "vec2 c = cells(vec3(q.x * 6.5, 1., q.z * 6.5)); float n = vn(q * 5.); hgt = .03 * c.x * c.x * smoothstep(.36, .5, length(q.xz)); tint = vec3(.78 + .22 * n + .15 * c.x);";
const M4 = new THREE.Matrix4(), Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), AX = new THREE.Vector3();

// ------------------------------------------------------------------ the forge corner: anvil on a stump, hammer
/** solid with rounded-square sections [y, half width x, half width z, middle x] from bottom to top */
export function block(P, mat, parent, pow = 0.22) {
  const n = 72, pos = [], idx = [], sq = (c) => Math.sign(c) * Math.pow(Math.abs(c), pow);
  P.forEach(([y, a, b, x = 0]) => { for (let i = 0; i <= n; i++) { const f = i / n * Math.PI * 2; pos.push(x + a * sq(Math.cos(f)), y, b * sq(Math.sin(f))); } });
  for (let k = 0; k + 1 < P.length; k++) for (let i = 0; i < n; i++) { const q = k * (n + 1) + i; idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return mesh(G, mat, parent);
}
function forge(scene) {
  const g = new THREE.Group(); scene.add(g); const iron = real("s751Iron", "#4a4b4e", { metalness: 0.75, roughness: 0.55 }), face = real("s751Face", "#a9b0b5", { metalness: 0.95, roughness: 0.3 });
  block([[-1.62, 0.02, 0.02], [-1.62, 1.12, 0.66], [-1.5, 1.12, 0.66], [-1.38, 0.98, 0.58], [-1.2, 0.66, 0.42], [-1.0, 0.55, 0.36], [-0.82, 0.62, 0.4], [-0.62, 1.0, 0.52, 0.1], [-0.52, 1.42, 0.58, 0.18], [-0.1, 1.5, 0.6, 0.2], [-0.1, 0.02, 0.02, 0.2]], iron, g, 0.3);
  const top = mesh(rbox(3.06, 0.1, 1.22, 0.03), face, g, 0.2, -0.05, 0); top.receiveShadow = true;
  { const n = 36, m = 30, pos = [], idx = []; for (let i = 0; i <= n; i++) { const u = i / n, r = 0.44 * Math.pow(1 - u * u, 0.62) + 0.012, x = -1.18 - 1.42 * u; for (let j = 0; j <= m; j++) { const a = j / m * Math.PI * 2; pos.push(x, -0.13 + 0.05 * u - r * 0.8 + Math.sin(a) * r * 0.8, Math.cos(a) * r * 1.1); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = i * (m + 1) + j; idx.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); const h = mesh(G, iron, g); h.material.side = THREE.DoubleSide; }
  const st = mesh(new THREE.CylinderGeometry(1.5, 1.6, 2.4, 64, 12), real("s751Bark", "#6b4a33", { roughness: 0.95 }), g, 0, -2.83, 0); st.receiveShadow = true; mesh(cyl(1.47, 1.47, 0.03, 64), real("wood", "#b98a58", { roughness: 0.85 }), g, 0, -1.63, 0);
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"), l = c.createRadialGradient(128, 128, 30, 128, 128, 126); l.addColorStop(0, "#fff"); l.addColorStop(1, "#000"); c.fillStyle = l; c.fillRect(0, 0, 256, 256);
  const fl = mesh(new THREE.CircleGeometry(12, 64), real("clay", "#40342c", { roughness: 1, transparent: true, alphaMap: new THREE.CanvasTexture(cv) }), g, 0, -4.0, 0); fl.rotation.x = -Math.PI / 2; fl.castShadow = false; return g;
}
const L = 5.4;
export function hammer(scene) {   // outer group: the point that is hit; the pivot is far to the right, out of the picture
  const g = new THREE.Group(); scene.add(g); g.rotation.y = -0.42; const p = new THREE.Group(); p.position.set(L, 0.52, 0); g.add(p); const h = new THREE.Group(); h.position.x = -L; p.add(h);
  const st = real("s751Iron", "#5b6065", { metalness: 0.9, roughness: 0.38 }), br = steel("#c5cbd0", 0.22);
  block([[-0.36, 0.2, 0.2], [-0.2, 0.2, 0.2], [-0.12, 0.17, 0.17], [0.12, 0.2, 0.19], [0.3, 0.16, 0.21], [0.5, 0.045, 0.22], [0.52, 0.01, 0.2]], st, h, 0.45);
  block([[-0.52, 0.01, 0.01], [-0.52, 0.215, 0.215], [-0.5, 0.235, 0.235], [-0.37, 0.235, 0.235], [-0.33, 0.2, 0.2]], br, h, 0.6);
  const w = real("wood", "#c08a4e", { roughness: 0.5, clearcoat: 0.25 }), H = mesh(new THREE.LatheGeometry([[0.0001, -0.3], [0.085, -0.28], [0.09, 0.2], [0.075, 0.9], [0.09, 2], [0.12, 3.2], [0.12, 6]].map((q) => new THREE.Vector2(...q)), 28), w, h); H.rotation.z = -Math.PI / 2; H.scale.z = 1.25;
  return { g, /** angle raised */ set(x, y, z, a, on = true) { g.visible = on; g.position.set(x, y, z); p.rotation.z = -a; } };
}
/** 0 = touching, 1 = raised; hits = times of the blows */
export function raised(t, hits) {
  const n = hits.find((h) => h >= t), p = hits.filter((h) => h < t).pop(); let r = 1; if (n != null) { const q = clamp((t - n + 0.24) / 0.24); r = 1 - q * q; }
  if (p != null) r = Math.min(r, seg(t, p + 0.1, p + 0.85)); return r;
}

// ------------------------------------------------------------------ copper that is beaten flat
function copper(scene) {
  const G = new THREE.BoxGeometry(2, 2, 2, 56, 6, 40), p = G.attributes.position, P0 = p.array.slice(), R = rng(31), dent = []; for (let k = 0; k < 34; k++) dent.push([(R() * 2 - 1) * 0.92, (R() * 2 - 1) * 0.85, 0.5 + 0.5 * R(), R()]);
  const o = mesh(G, new THREE.MeshPhysicalMaterial({ color: "#f4b08c", metalness: 0.92, roughness: 0.46, emissive: "#8a4a2c", emissiveIntensity: 0.16 }), scene); let last = -1; o.frustumCulled = false;
  return { o, top: (f) => 0.6 * Math.pow(0.1 / 0.6, f), set(f) {
    if (f === last) return; last = f; const hy = 0.3 * Math.pow(0.05 / 0.3, f), hx = 0.4 * Math.pow(1.2 / 0.4, f), hz = 0.32 * Math.pow(0.6 / 0.32, f), r = Math.min(0.07, hy * 0.95);
    for (let i = 0; i < p.count; i++) {
      const u = P0[i * 3], v = P0[i * 3 + 1], w = P0[i * 3 + 2], an = Math.atan2(w, u), wob = 1 + f * (0.03 * Math.sin(an * 3 + 1) + 0.012 * Math.sin(an * 7 + 2) + 0.006 * Math.sin(an * 13)), rd = 1 - 0.13 * f * Math.pow(Math.abs(u * w), 3);
      A.set(u * hx, v * hy, w * hz); B.set(clamp(Math.abs(A.x) / (hx - r)) === 1 ? Math.sign(u) * (hx - r) : A.x, clamp(Math.abs(A.y) / Math.max(1e-4, hy - r)) === 1 ? Math.sign(v) * (hy - r) : A.y, clamp(Math.abs(A.z) / (hz - r)) === 1 ? Math.sign(w) * (hz - r) : A.z);
      A.sub(B); if (A.lengthSq() > 1e-9) A.setLength(r); A.add(B); let y = A.y; if (v > 0.2) { let d = 0; for (const [a, b, c, s] of dent) { if (s > f) continue; const q = ((u - a) ** 2) * hx * hx + ((w - b) ** 2) * hz * hz; d += c * Math.max(0, 1 - q / 0.035) ** 2; } y -= Math.min(0.045, 0.032 * d) * Math.min(1, f * 2); }
      p.setXYZ(i, A.x * wob * rd, y + hy, A.z * wob * rd);
    } p.needsUpdate = true; G.computeVertexNormals();
  } };
}

// ------------------------------------------------------------------ a brittle lump that is already cut into pieces (they fit without a gap)
const clip = (P) => { const F = []; P.forEach((a, i) => { const n = V(a[0], a[1], a[2]), u = Math.abs(n.y) < 0.9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0), v = n.clone().cross(u); u.copy(v).cross(n); let f = [[-4, -4], [4, -4], [4, 4], [-4, 4]].map(([x, y]) => n.clone().multiplyScalar(a[3]).addScaledVector(u, x).addScaledVector(v, y));
  P.forEach((b, j) => { if (i === j || !f.length) return; const d = (w) => w.x * b[0] + w.y * b[1] + w.z * b[2] - b[3], O = []; f.forEach((s, k) => { const e = f[(k + 1) % f.length], x = d(s), y = d(e); if (x <= 1e-6) O.push(s); if ((x < -1e-6 && y > 1e-6) || (x > 1e-6 && y < -1e-6)) O.push(s.clone().lerp(e, x / (x - y))); }); f = O; });
  if (f.length > 2) F.push([f, n]); }); return F; };
/** shell: planes [nx, ny, nz, distance]; seeds: middles of the pieces; area: [x0, x1, z] of the top they can lie on */
export function lump(scene, shell, seeds, mat, seed, crumb, area = [-1.12, 1.6, 0.5]) {
  const g = new THREE.Group(); scene.add(g); const R = rng(seed), list = [];
  seeds.forEach((s, i) => {
    const P = shell.slice(); seeds.forEach((o, j) => { if (i !== j) { const d = V(o[0] - s[0], o[1] - s[1], o[2] - s[2]), l = d.length(); d.divideScalar(l); P.push([d.x, d.y, d.z, d.x * s[0] + d.y * s[1] + d.z * s[2] + l / 2]); } });
    const F = clip(P); if (F.length < 4) return; const pos = [], nor = [], c = V(0, 0, 0); let n = 0, low = 9; F.forEach(([f]) => f.forEach((w) => { c.add(w); n++; })); c.divideScalar(n);
    F.forEach(([f, m]) => { for (let k = 1; k + 1 < f.length; k++) { const a = f[0], b = f[k], e = f[k + 1], ok = A.subVectors(b, a).cross(B.subVectors(e, a)).dot(m) > 0; for (const w of ok ? [a, b, e] : [a, e, b]) { pos.push(w.x - c.x, w.y - c.y, w.z - c.z); nor.push(m.x, m.y, m.z); } low = Math.min(low, Math.abs(m.dot(A.subVectors(f[0], c)))); } });
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); const o = mesh(G, mat, g); list.push({ o, c, low, ax: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), w: 3 + R() * 7, v: V(c.x * 3.3 + (R() - 0.5) * 1.6, 0.5 + R() * 1.9, c.z * 2.6 + (R() - 0.5) * 1.6) });
  });
  const N = 150, I = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.035), crumb, N), C = []; I.castShadow = true; I.frustumCulled = false; g.add(I); for (let k = 0; k < N; k++) { const a = R() * 6.283, s = 0.5 + 2.2 * R(); C.push({ c: V(Math.cos(a) * 0.3 * R(), 0.15 + 0.4 * R(), Math.sin(a) * 0.25 * R()), v: V(Math.cos(a) * s, 0.4 + 2.4 * R(), Math.sin(a) * s), s: 0.35 + R() * R() * 1.3, low: 0.02, ax: V(R(), R(), R()).normalize(), w: 9 }); }
  const fall = (p, T, out) => { // thrown, then resting on the anvil or gone to the floor
    const gr = 9, land = (y) => { const b = p.v.y, d = b * b + 2 * gr * (p.c.y - y); return d < 0 ? 0 : (b + Math.sqrt(d)) / gr; }, t1 = land(p.low * 0.9), x1 = p.c.x + p.v.x * t1, z1 = p.c.z + p.v.z * t1, on = x1 > area[0] && x1 < area[1] && Math.abs(z1) < area[2], te = on ? t1 : land(-4 + p.low), q = Math.min(T, te), sl = on ? 0.1 * (1 - Math.exp(-6 * Math.max(0, T - te))) : 0;
    out.set(p.c.x + p.v.x * (q + sl), p.c.y + p.v.y * q - gr * q * q / 2, p.c.z + p.v.z * (q + sl)); return q * p.w;
  };
  return { g, /** T: seconds since the blow */ set(T) {
    list.forEach((p) => { if (T <= 0) { p.o.position.copy(p.c); p.o.quaternion.identity(); } else p.o.quaternion.setFromAxisAngle(p.ax, fall(p, T, p.o.position)); }); I.visible = T > 0;
    if (T > 0) { C.forEach((p, k) => { const a = fall(p, T, A); M4.compose(A, Q1.setFromAxisAngle(p.ax, a), B.setScalar(p.s)); I.setMatrixAt(k, M4); }); I.instanceMatrix.needsUpdate = true; }
  } };
}
function sulfur(scene) {
  const R = rng(12), shell = [[0, -1, 0, 0]]; for (let k = 0; k < 30; k++) { const y = 1 - 2 * (k + 0.5) / 30, a = k * 2.39996 + 0.3 * R(), s = Math.sqrt(1 - y * y), n = V(Math.cos(a) * s, y, Math.sin(a) * s), h = Math.sqrt((n.x * 0.56) ** 2 + (n.y * 0.44) ** 2 + (n.z * 0.46) ** 2) * (0.88 + 0.2 * R()); shell.push([n.x, n.y, n.z, h + n.y * 0.4]); }
  const seeds = []; for (let k = 0; k < 30; k++) { const a = R() * 6.283, r = 0.5 * Math.sqrt(R()); seeds.push([Math.cos(a) * r, 0.05 + 0.75 * R(), Math.sin(a) * r * 0.85]); }
  return lump(scene, shell, seeds, real("s751Sulfur", "#f3cf1d", { roughness: 0.8 }), 5, std("#ecc822", { roughness: 0.9, flatShading: true }));
}
function charcoal(scene) {
  const R = rng(44), shell = [[-0.985, 0.12, 0.12, 0.78], [0.97, 0.2, -0.13, 0.82], [0.93, -0.1, 0.35, 0.86]].map((q) => { const l = Math.hypot(q[0], q[1], q[2]); return [q[0] / l, q[1] / l, q[2] / l, q[3]]; }); for (let k = 0; k < 15; k++) { const a = k / 15 * 6.283 - Math.PI / 2, x = 0.05 * (R() - 0.5), l = Math.hypot(1, x); shell.push([x / l, Math.sin(a) / l, Math.cos(a) / l, 0.25 * (k ? 0.93 + 0.12 * R() : 1) + Math.sin(a) * 0.25]); }
  const seeds = []; for (let k = 0; k < 26; k++) seeds.push([-0.75 + 1.5 * R(), 0.03 + 0.44 * R(), (R() - 0.5) * 0.44]);
  return lump(scene, shell, seeds, real("s751Char", "#2b2b2d", { roughness: 0.62 }), 8, std("#1d1d1f", { roughness: 0.7, flatShading: true }));
}

// ------------------------------------------------------------------ drawing wire through a steel plate
function drawing(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(22, 8, "#7a5236")); const Y = 1.25, dark = real("s751Iron", "#a4adb4", { metalness: 0.85, roughness: 0.45 }), cut = steel("#aab2b8", 0.42), alu = new THREE.MeshPhysicalMaterial({ color: "#e6eaed", metalness: 1, roughness: 0.24 });
  mesh(rbox(1.5, 0.34, 2.9, 0.05), real("s751Iron", "#2f5a78", { roughness: 0.5 }), g, 0, 0.17, 0); for (const z of [-1.28, 1.28]) { mesh(rbox(0.9, 0.55, 0.26, 0.04), real("s751Iron", "#2f5a78", { roughness: 0.5 }), g, 0, 0.55, z); }
  mesh(new THREE.BoxGeometry(0.5, 1.72, 1.15), [dark, dark, dark, dark, cut, dark], g, 0, 1.2, -0.575); const fm = dark.clone(); fm.onBeforeCompile = dark.onBeforeCompile; fm.customProgramCacheKey = dark.customProgramCacheKey; fm.transparent = true; const front = mesh(new THREE.BoxGeometry(0.5, 1.72, 1.15), fm, g, 0, 1.2, 0.575); front.renderOrder = 2;
  const hole = std("#0c0e10", { roughness: 1 }), marks = []; [[-0.72, 0.13], [-0.4, 0.17], [0.4, 0.08], [0.72, 0.06]].forEach(([z, r]) => { const c = mesh(cyl(r, r, 0.004, 28), hole, g, -0.252, Y, z); c.rotation.z = Math.PI / 2; const d = mesh(cyl(r * 0.7, r * 0.7, 0.004, 28), hole, g, 0.252, Y, z); d.rotation.z = Math.PI / 2; if (z > 0) marks.push(c, d); });
  const bar = (r) => { const G = cyl(r, r, 1, 40); G.rotateZ(Math.PI / 2); G.translate(0.5, 0, 0); return mesh(G, alu, g, 0, Y, 0); }, thick = bar(0.21), thin = bar(0.105), cone = mesh(new THREE.CylinderGeometry(0.105, 0.21, 0.34, 40), alu, g, -0.02, Y, 0); cone.rotation.z = -Math.PI / 2;
  const T = new THREE.Group(); g.add(T); const red = new THREE.MeshPhysicalMaterial({ color: "#c62f2a", roughness: 0.4, clearcoat: 0.6 }), st = steel("#8f979d", 0.33);   // pliers, gripping the end of the wire
  for (const s of [1, -1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0.02 * s); sh.lineTo(0.1, 0.17 * s); sh.lineTo(0.62, 0.3 * s); sh.quadraticCurveTo(0.95, 0.34 * s, 1.1, 0.08 * s); sh.lineTo(1.1, -0.16 * s); sh.lineTo(0.72, -0.1 * s); sh.lineTo(0.55, 0.05 * s); sh.lineTo(0, 0.02 * s); const j = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), st, T, 0, 0.085 * s, -0.1); j.castShadow = true; tube([[1.0, -0.02 * s, 0], [1.5, -0.22 * s, 0], [2.4, -0.36 * s, 0], [4, -0.4 * s, 0], [9, -0.4 * s, 0]], 0.1, red, T, 80, 16); }
  const pin = mesh(cyl(0.13, 0.13, 0.3, 28), st, T, 0.92, 0, 0); pin.rotation.x = Math.PI / 2; const pts = []; for (let k = 0; k <= 420; k++) { const a = k / 420 * 6.283 * 9, r = 0.72 + 0.035 * Math.sin(a * 0.37); pts.push([Math.cos(a) * r, 0.11 + 0.024 * a / 6.283 * 3.2 + 0.02 * Math.sin(a * 1.7), Math.sin(a) * r]); }
  const coil = tube(pts, 0.075, alu, g, 700, 10); coil.position.set(-3.3, 0, -2.2); return { g, /** pulled length of the thin wire */ set(x, open) { const a = 1.95 - x / 4; thick.position.x = -0.19 - a; thick.scale.x = a; thin.position.x = 0.15; thin.scale.x = 0.3 + x; T.position.set(0.15 + x + 0.06, Y, 0); front.visible = open < 0.99; fm.opacity = 1 - open; fm.depthWrite = open < 0.02; front.castShadow = open < 0.5; marks.forEach((m) => { m.visible = open < 0.5; }); } };
}

// ------------------------------------------------------------------ gong
function gong(scene) {
  const g = new THREE.Group(); scene.add(g); const wood = real("wood", "#7c4526", { roughness: 0.45, clearcoat: 0.4 }); g.add(bench(24, 9, "#6d4a33"));
  for (const x of [-1.95, 1.95]) { lathe([[0.0001, 0], [0.17, 0], [0.17, 0.3], [0.11, 0.42], [0.11, 3.5], [0.15, 3.62], [0.15, 4.0], [0.05, 4.14], [0.0001, 4.16]], wood, g, 32).position.set(x, 0.18, 0); mesh(rbox(0.42, 0.24, 1.7, 0.06), wood, g, x, 0.12, 0); } const bar = mesh(rbox(4.7, 0.24, 0.26, 0.05), wood, g, 0, 3.92, 0); bar.castShadow = true;
  const G = new THREE.Group(); G.position.set(0, 3.8, 0); g.add(G); const m = real("s751Gong", "#c08a3a", { metalness: 1, roughness: 0.33, side: THREE.DoubleSide });
  const o = lathe([[0.0001, 0.42], [0.12, 0.41], [0.24, 0.35], [0.3, 0.24], [0.33, 0.16], [0.42, 0.13], [0.8, 0.12], [1.22, 0.06], [1.36, 0.0], [1.41, -0.08], [1.38, -0.36], [1.35, -0.37], [1.36, -0.08], [1.2, 0.0]], m, G, 96); o.rotation.x = Math.PI / 2; o.position.y = -1.72;
  for (const s of [-1, 1]) tube([[s * 0.62, -0.5, -0.2], [s * 0.66, -0.25, -0.12], [s * 0.7, 0.05, -0.02], [s * 0.7, 0.28, 0.0]], 0.028, std("#d8c9a4", { roughness: 0.95 }), G, 24, 10);
  const M = new THREE.Group(); g.add(M); M.position.set(3.7, 2.1, 3.6); const S = new THREE.Group(); M.add(S); const stick = mesh(cyl(0.055, 0.07, 7, 20), real("wood", "#c69457"), S, 0, 0, 0), head = lathe([[0.0001, -0.22], [0.2, -0.2], [0.29, -0.08], [0.3, 0.06], [0.24, 0.2], [0.09, 0.26], [0.0001, 0.27]], std("#9c2f2a", { roughness: 1 }), S, 40, 40), cord = mesh(new THREE.TorusGeometry(0.1, 0.03, 10, 28), std("#e6d7ae", { roughness: 0.9 }), S);
  stick.position.y = -3.5; cord.rotation.x = Math.PI / 2; cord.position.y = -0.24; const rings = []; for (let k = 0; k < 7; k++) { const r = mesh(new THREE.TorusGeometry(1, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: "#ffe7a6", transparent: true, depthWrite: false }), g, 0, 2.08, 0.1); r.castShadow = r.receiveShadow = false; r.renderOrder = 7; rings.push(r); }
  const tip = V(0, 2.08, 0.72), hand = V(3.3, 0.2, 5.2), dir = tip.clone().sub(hand).normalize();
  return { g, set(t, hits) {
    const up = raised(t, hits), last = hits.filter((h) => h < t).pop(), T = last == null ? -1 : t - last, e = T < 0 ? 0 : Math.exp(-0.42 * T) * Math.min(1, T * 20); G.rotation.x = -0.05 * e * Math.sin(T * 2.6); o.position.z = 0.012 * e * Math.sin(T * 70); M.position.copy(tip).addScaledVector(dir, -1.35 * up); M.position.x += 0.35 * up; S.quaternion.setFromUnitVectors(A.set(0, 1, 0), dir);
    rings.forEach((r, k) => { const q = T - k * 0.42, a = q <= 0 ? 0 : 0.75 * Math.exp(-0.5 * T) * Math.min(1, q * 4) * (1 - q / 3.2); r.visible = a > 0.01; if (r.visible) { r.scale.set(1.45 + q * 0.95, 1.45 + q * 0.95, 1); r.position.z = 0.15 + q * 0.75; r.material.opacity = a; } });
  } };
}

// ------------------------------------------------------------------ saucepan on a gas hob: the metal carries the heat, the handle does not
function saucepan(scene) {
  const g = new THREE.Group(); scene.add(g); const h = hob(g), Y = 0.945, u = { uUp: { value: 0 } }, st = new THREE.MeshPhysicalMaterial({ color: "#cfd4d8", metalness: 0.9, roughness: 0.24, emissive: "#ff5a12", emissiveIntensity: 1, side: THREE.DoubleSide });
  st.onBeforeCompile = (s) => { s.uniforms.uUp = u.uUp; s.vertexShader = "varying vec3 vP;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vP = (modelMatrix * vec4(position, 1.)).xyz;"); s.fragmentShader = "varying vec3 vP; uniform float uUp;\n" + s.fragmentShader.replace("#include <emissivemap_fragment>", "float way = (vP.y - 0.94) + max(0., length(vP.xz) - 1.3) * .9, hot = smoothstep(uUp + .12, uUp - .5, way); totalEmissiveRadiance *= .5 * hot; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .42, .2), .8 * hot);"); }; st.customProgramCacheKey = () => "s751-pan";
  const pan = lathe([[0.0001, 0.0], [1.16, 0.0], [1.25, 0.04], [1.28, 0.12], [1.28, 1.0], [1.34, 1.03], [1.34, 1.06], [1.25, 1.05], [1.24, 0.12], [1.2, 0.07], [0.0001, 0.06]], st, g, 96); pan.position.y = Y;
  const soup = mesh(new THREE.CircleGeometry(1.24, 64), new THREE.MeshPhysicalMaterial({ color: "#8fc3d4", roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.75 }), g, 0, Y + 0.74, 0); soup.rotation.x = -Math.PI / 2;
  const arm = mesh(rbox(0.62, 0.1, 0.26, 0.04), st, g, 1.5, Y + 0.84, 0); arm.rotation.z = 0.12; const wd = real("wood", "#a8683a", { roughness: 0.5, clearcoat: 0.35 }), hd = mesh(new THREE.CapsuleGeometry(0.155, 1.9, 12, 32), wd, g, 2.72, Y + 0.99, 0); hd.rotation.z = -Math.PI / 2 + 0.12; hd.scale.z = 1.25; const ring = mesh(new THREE.TorusGeometry(0.1, 0.028, 12, 32), steel(), g, 3.83, Y + 1.13, 0); ring.rotation.x = 0.5;
  const mist = smoke(g, 16, "#eef4f6"), P = V(0, 0, 0); return { g, set(t) { h.set(t); u.uUp.value = lerp(-0.6, 1.75, seg(t, 0.8, 5.6)); mist.set(t, P.set(0, Y + 0.85, 0), 0.7 * seg(t, 4, 6.5), 1.1, 0.55, 0.7); } };
}
// ------------------------------------------------------------------ a magnet over steel nails and copper coins
function magnetTest(scene, S) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(22, 8, "#7a5236")); const mag = horseshoe(g), R = rng(9), N = 26, G = new THREE.LatheGeometry([[0.0001, -0.27], [0.012, -0.2], [0.024, -0.16], [0.024, 0.25], [0.066, 0.255], [0.066, 0.275], [0.0001, 0.28]].map((p) => new THREE.Vector2(...p)), 14), I = new THREE.InstancedMesh(G, steel("#b4bcc2", 0.3), N); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I); mag.scale.setScalar(1.15);
  const L = []; for (let k = 0; k < N; k++) { const a = k * 2.4, r = 0.18 + 0.72 * Math.sqrt((k + 0.5) / N), s = k % 2 ? 1 : -1, th = R() * 6.283, el = 0.25 + 1.0 * Math.sqrt(R()), d = V(Math.sin(el) * Math.cos(th) + s * 0.1, -Math.cos(el), Math.sin(el) * Math.sin(th)).normalize(); L.push({ p: V(Math.cos(a) * r * 1.15, 0.05 + 0.05 * (k % 3), Math.sin(a) * r * 0.75), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + 0.12 * (R() - 0.5), 0, R() * 6.283)), d, s, o: R() }); }
  const cu = new THREE.MeshPhysicalMaterial({ color: "#f0a273", metalness: 0.62, roughness: 0.32, emissive: "#7a3a1c", emissiveIntensity: 0.2 }); [[-1.55, 0.35, 0], [-1.2, 0.85, 0], [1.35, 0.7, 0], [1.6, 0.15, 0], [-0.15, 1.0, 0], [0.55, 1.05, 0], [1.42, 0.45, 1], [-1.4, 0.62, 1]].forEach(([x, z, up]) => { lathe([[0.0001, 0], [0.24, 0], [0.255, 0.012], [0.255, 0.048], [0.24, 0.058], [0.22, 0.045], [0.0001, 0.045]], cu, g, 56).position.set(x, up ? 0.055 : 0, z); });
  const up = V(0, 1, 0), D = V(0, 0, 0); return { g, set(t) { const y = lerp(lerp(2.6, 0.42, seg(t, 0.3, 1.9)), 0.98, seg(t, 3.0, 5.0)); mag.position.set(0, y, 0);
    L.forEach((n, k) => { const f = seg(t, 1.5 + 0.6 * n.o, 2.1 + 0.6 * n.o); D.copy(n.d).negate(); Q1.setFromUnitVectors(up, D); A.set(n.s * 0.385, y, 0).addScaledVector(n.d, 0.27); A.x += n.d.x * 0.1; A.z += n.d.z * 0.1; B.copy(n.p).lerp(A, f); B.y = Math.max(B.y, 0.04) + 0.12 * Math.sin(3.1416 * f) * (1 - f); AX.setScalar(1); M4.compose(B, Q2.copy(n.q).slerp(Q1, f), AX); I.setMatrixAt(k, M4); }); I.instanceMatrix.needsUpdate = true; } };
}

const HITS = [2.8, 4.1, 5.4, 6.7, 8.0], BREAK = 4.4;
// two older scenes share one now: their time runs a little faster
const DUCT = 10.2, F1 = 1.28, F2 = 1.4, squeeze = (cam, k, at) => cam.map(([t, a, b]) => [at + t / k, a, b]), MAGNET = 9.6;
export default {
  id: "s7-5-1", book: "s7", sec: "5.1", poster: 3, title: { en: "Hit it hard: what happens?", vi: "Đập thật mạnh thì chuyện gì xảy ra?" },
  scenes: [
    { name: "Question", dur: 7, en: "Here are copper and sulfur. What happens when a hammer hits them?", vi: "Bên trái là đồng, một kim loại. Bên phải là lưu huỳnh, một phi kim. Nếu dùng búa đập thì sao?", caps: [[0.8, 7, "<b class='hi'>Copper</b> and <b class='lo'>sulfur</b>."], [2.6, 7, "Hit them: what happens?"]],
      cam: [[0, [-3.4, 2.8, 7.6], [0.1, 0.35, 0]], [7, [0.4, 2.4, 6.6], [0.2, 0.4, 0]]] },
    { name: "New shapes", dur: 20.2, flow: true, en: "The hammer makes copper flat, but it does not crack. We say it is malleable. Aluminium can be pulled through a small hole to make a wire. We say it is ductile.", vi: "Búa đập làm đồng dẹt ra mà không nứt: dễ dát mỏng. Thanh nhôm kéo qua một lỗ nhỏ thì thành dây dài: dễ kéo sợi (tấm thép được cắt đôi để nhìn bên trong).", caps: [[0.8, 4.2, "Copper is a <b>metal</b>. Hammer it."], [6.6, 10, "It does not crack: <b class='big'>malleable</b>"], [10.8, 14.6, "Pull <b>aluminium</b> through a small hole."], [16, 20.2, "Metals make wires: <b class='big'>ductile</b>"]],
      cam: [...squeeze([[0, [-2.4, 2.4, 6.4], [0.1, 0.1, 0]], [8.6, [-1.5, 2.5, 5.8], [0.1, 0, 0]], [12, [-1.7, 3.0, 4.3], [0.05, -0.05, 0]], [13.04, [-1.6, 3.0, 4.2], [0.05, -0.05, 0]]], F1, 0), ...squeeze([[0, [-3.4, 2.7, 6.4], [-0.5, 1.1, 0]], [4.6, [-1.2, 2.5, 6.0], [-0.1, 1.1, 0]], [7.6, [0.5, 2.6, 7.4], [0.7, 1.1, 0]], [14, [1.4, 2.8, 8.4], [1.1, 1.1, 0]]], F2, DUCT)] },
    { name: "Conductor", dur: 16.6, flow: true, en: "Metals conduct heat and electricity well. The handle is an insulator, so it does not. Iron, steel, nickel and cobalt are magnetic, but copper is not.", vi: "Kim loại dẫn nhiệt và dẫn điện tốt (màu cam cho thấy nhiệt đi lên). Tay cầm là chất cách nhiệt. Sắt, thép, nickel, cobalt có từ tính; đồng thì không.", caps: [[0.8, 4.8, "Metals <b class='hi'>conduct</b> heat and electricity."], [5.4, 9.4, "The handle does not: an <b class='lo'>insulator</b>."], [10.4, 13, "Some metals are <b>magnetic</b>."], [13.4, 16.6, "<b>Steel</b> is. Copper is not."]],
      cam: [[0, [-1.6, 3.0, 7.6], [0.7, 1.15, 0]], [5, [0.2, 2.9, 7.2], [0.9, 1.25, 0]], [8.6, [1.9, 2.8, 6.4], [1.35, 1.35, 0]], [9.59, [2.0, 2.8, 6.3], [1.35, 1.35, 0]], [MAGNET, [-0.9, 2.5, 5.9], [0, 0.85, 0.1]], [16.6, [0.8, 2.4, 5.8], [0, 0.95, 0.1]]] },
    { name: "Brittle", dur: 11, flow: true, en: "Solid sulfur is a dull non-metal. It is brittle, so it shatters when you hit it.", vi: "Lưu huỳnh là phi kim ở thể rắn: màu xỉn, giòn, đập vào là vỡ vụn.", caps: [[0.8, 3.9, "Sulfur is a <b>non-metal</b>."], [5.2, 7.6, "It <b>shatters</b>."], [8.0, 11, "It does not bend: <b class='big'>brittle</b>"]],
      cam: [[0, [-1.6, 2.2, 5.8], [0.1, 0.25, 0]], [4.0, [-1.0, 2.1, 5.2], [0.1, 0.25, 0]], [8, [-1.9, 2.8, 5.0], [0.1, 0.0, 0]], [11, [-1.2, 2.8, 4.6], [0.1, 0.0, 0]]] },
    { name: "Gong", dur: 10.4, flow: true, en: "Hammers shaped this gong. When you hit it, it rings like a bell. Metals are sonorous.", vi: "Chiêng đồng được đập thành hình bằng búa. Đánh vào, nó không vỡ mà ngân vang như chuông. Các vòng sáng là mô hình của âm thanh.", caps: [[0.8, 4.4, "Hammers shaped this metal gong."], [5.0, 10.4, "Hit it: it rings. Metals are <b class='big'>sonorous</b>"]],
      cam: [[0, [-3.2, 2.9, 8.4], [0, 2.0, 0]], [5, [-2.2, 2.7, 8.0], [0.1, 1.95, 0]], [10.4, [-3.6, 2.7, 8.8], [0, 1.95, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Charcoal is carbon, a non-metal. When the hammer hits it, will it flatten or shatter?", ans: "It shatters! Charcoal is brittle.", vi: "Than củi là carbon, một phi kim. Búa đập vào thì than sẽ thế nào?", caps: [[0.6, 10, "Charcoal: a <b>non-metal</b>."], [2.4, 10, "Hit it: <b>flatten</b> or <b>shatter</b>?"], [10.7, 14, "It <b class='big'>shatters!</b> It is brittle."]],
      cam: [[0, [-2.2, 2.3, 5.8], [0.1, 0.2, 0]], [9.6, [-1.0, 2.2, 5.2], [0.1, 0.2, 0]], [14, [-1.0, 2.5, 4.9], [0.1, 0.05, 0]]] }
  ],
  build(S) {
    const { scene } = S, F = forge(scene), H = hammer(scene), cu = copper(scene), su = sulfur(scene), ch = charcoal(scene), D = drawing(scene), G = gong(scene), sp = saucepan(scene), mt = magnetTest(scene, S), dust = smoke(scene, 22, "#e8d470"), soot = smoke(scene, 16, "#4a4a4c");
    const shed = backdrop((g) => { radial(g, 520, 240, 640, [[0, "#6a5647"], [0.45, "#3a2f2a"], [1, "#14100e"]]); g.filter = "blur(14px)"; const l = g.createRadialGradient(150, 250, 10, 150, 250, 190); l.addColorStop(0, "rgba(255,150,60,.75)"); l.addColorStop(1, "rgba(255,90,20,0)"); g.fillStyle = l; g.fillRect(0, 0, 420, 540); g.fillStyle = "rgba(20,14,12,.5)"; for (let k = 0; k < 9; k++) g.fillRect(560 + k * 44, 60 + (k % 3) * 14, 10, 130 + (k * 37) % 70); g.fillStyle = "rgba(24,17,14,.7)"; g.fillRect(530, 50, 430, 12); });
    const hall = backdrop((g) => { radial(g, 480, 210, 640, [[0, "#5f6a5a"], [0.5, "#33402f"], [1, "#11170f"]]); g.filter = "blur(16px)"; const q = rng(5); for (let k = 0; k < 26; k++) { g.fillStyle = ["rgba(255,214,140,.14)", "rgba(150,190,130,.16)"][k % 2]; g.beginPath(); g.arc(q() * 960, q() * 360, 14 + q() * 40, 0, 7); g.fill(); } }), P = V(0, 0, 0);
    return function frame(K, T0) {
      const con = K === 2, mg = con && T0 >= MAGNET, k = con ? 9 : K === 1 ? (T0 < DUCT ? 1 : 2) : K, t = K === 1 ? (k === 1 ? T0 * F1 : (T0 - DUCT) * F2) : T0; sp.g.visible = con && !mg; mt.g.visible = mg; if (mg) mt.set(T0 - MAGNET); else if (con) sp.set(T0); // k, t: the older scenes keep their numbers and times
      const f = k === 0 || k === 1 || k === 3 || k === 5; F.visible = f; D.g.visible = k === 2; G.g.visible = k === 4; cu.o.visible = k < 2; su.g.visible = k === 0 || k === 3; ch.g.visible = k === 5; scene.background = k === 4 ? hall : shed; scene.environmentIntensity = k === 1 ? 1.25 : k === 2 || k === 4 ? 1.15 : 0.9; S.rim.intensity = 1.8; S.rim.color.set("#ffc08a"); S.key.intensity = k === 5 ? 3.4 : 2.7; S.hemi.intensity = k === 5 ? 0.8 : 0.5;
      cu.o.position.set(0, 0, 0); su.g.position.set(0, 0, 0); H.set(0, 0, 0, 0, false); dust.set(t, P, 0); soot.set(t, P, 0);
      if (k === 0) { cu.set(0); su.set(-1); cu.o.position.x = -0.62; su.g.position.x = 0.85; H.set(0.1, 0.75, 0, 0.05 + 0.02 * Math.sin(t * 1.5)); }
      else if (k === 1) { let w = 0; HITS.forEach((h) => { w += lin(t, h, h + 0.07) / HITS.length; }); cu.set(w); const n = HITS.filter((h) => h <= t).length, X = [0, 0.22, -0.25, 0.4, -0.35], i = Math.min(n, 4), j = Math.max(0, n - 1), x = lerp(X[j], X[i], n ? seg(t, HITS[n - 1] + 0.1, HITS[n - 1] + 0.8) : 1); H.set(x, cu.top(w) - 0.01, 0, 0.3 * raised(t, HITS) + 0.42 * seg(t, 8.5, 10), t < 10.4); }
      else if (k === 2) D.set(3.4 * seg(t, 2.2, 9.6), seg(t, 3.6, 5.0));
      else if (k === 3 || k === 5) { const h = k === 3 ? BREAK : 10.3, T = t - h, o = k === 3 ? su : ch; o.set(T); H.set(0, k === 3 ? lerp(0.8, 0.3, lin(T, 0, 0.05)) : lerp(0.48, 0.2, lin(T, 0, 0.05)), 0, 0.27 * raised(t, [h]) + 0.42 * seg(T, 0.7, 1.9), T < 2.2); if (T > 0) (k === 3 ? dust : soot).set(T * 0.6, P.set(0, 0.1, 0), 0.9 * (1 - seg(T, 0.4, 1.8)), 0.7, 0.9, 1); }
      else if (k === 4) G.set(t, [5.2, 8.6]);
    };
  }
};

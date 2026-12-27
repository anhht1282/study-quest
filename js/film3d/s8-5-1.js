// Film "What is inside an atom?" - Science 8, topic 5.1 The structure of the atom (the book's model: nucleus of protons and
// neutrons, electrons moving around it, the rest empty; Rutherford's gold foil). Example atom: beryllium, 4 p, 5 n, 4 e.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, UP, studio, backdrop, label, arrow, showArrow, bench } from "./core.js";
import { lathe, steel, glow } from "./lab-metalacid.js";

LOOKS.s851Velvet = "float s = vn(q * 90.), n = fbm(q * 3.); hgt = .0014 * s; tint = vec3(.7 + .45 * n + .15 * s);";
LOOKS.s851Leaf = "float n = fbm(q * 3.4), c = vn(q * 11. + n * 4.); hgt = .035 * n + .010 * c; tint = vec3(.86 + .25 * n);";
LOOKS.s851Lead = "float n = fbm(q * 5.); hgt = .010 * n + .002 * vn(q * 50.); tint = vec3(.72 + .5 * n);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), QA = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
export const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const GOLD = "#e8ab35";

// ------------------------------------------------------------------ the atom model
const signTex = (s) => canvasTex(128, 128, (g) => { g.strokeStyle = "#fff"; g.lineWidth = 21; g.lineCap = "round"; g.beginPath(); g.moveTo(26, 64); g.lineTo(102, 64); if (s) { g.moveTo(64, 26); g.lineTo(64, 102); } g.stroke(); });
/** ball with a + or - that always faces the camera */
function charge(parent, r, mat, tex) {
  const g = new THREE.Group(); parent.add(g); mesh(sphere(r, 48, 32), mat, g); let s = null;
  if (tex) { s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); s.scale.setScalar(r * 0.95); s.renderOrder = 2; g.add(s); }
  return { g, face(cam) { if (!s) return; g.getWorldPosition(A); s.position.copy(B.copy(cam.position).sub(A).normalize().multiplyScalar(r * 1.2)); } };
}
const R1 = 1.75, R2 = 2.9, NR = 0.33;
function atom(scene) {
  const g = new THREE.Group(); scene.add(g); const plus = signTex(true), minus = signTex(false), R = rng(41);
  const pm = new THREE.MeshPhysicalMaterial({ color: "#d8301f", roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.2 }), nm = new THREE.MeshPhysicalMaterial({ color: "#a9b0b6", roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }), em = new THREE.MeshPhysicalMaterial({ color: "#1f7fe0", roughness: 0.25, clearcoat: 0.8, emissive: "#0b3f8f", emissiveIntensity: 0.7 });
  // nine balls pulled together until they touch
  const P = []; for (let k = 0; k < 9; k++) P.push(V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(2));
  for (let n = 0; n < 500; n++) { P.forEach((p) => p.multiplyScalar(0.985)); for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) { A.subVectors(P[j], P[i]); const d = A.length(); if (d < 2 * NR) { A.multiplyScalar((2 * NR - d) / 2 / Math.max(d, 1e-3)); P[j].add(A); P[i].sub(A); } } }
  const nuc = new THREE.Group(); g.add(nuc); const isP = [1, 0, 1, 0, 0, 1, 0, 1, 0], balls = P.map((p, k) => { const b = charge(nuc, NR, isP[k] ? pm : nm, isP[k] ? plus : null); b.g.position.copy(p); return b; });
  const dash = new THREE.MeshBasicMaterial({ color: "#8fb8d6", transparent: true, opacity: 0.6 }), rings = [];
  const E = [[R1, 0.35, 0.2, 0, 0.9], [R1, -0.75, 0.5, 2.6, 0.9], [R2, 0.18, -0.42, 1.2, 0.5], [R2, -0.3, 0.75, 4.1, 0.5]].map(([r, rx, rz, a0, w]) => {
    const o = new THREE.Group(); o.rotation.set(rx, 0, rz); g.add(o); const n = Math.round(r * 26), I = new THREE.InstancedMesh(new THREE.BoxGeometry(6.283 * r / n * 0.5, 0.018, 0.018), dash, n); I.castShadow = false; I.frustumCulled = false; for (let k = 0; k < n; k++) { const a = k / n * 6.2832; QA.setFromAxisAngle(UP, -a - Math.PI / 2); M4.compose(A.set(Math.cos(a) * r, 0, Math.sin(a) * r), QA, B.set(1, 1, 1)); I.setMatrixAt(k, M4); } o.add(I); rings.push(I);
    const e = charge(o, 0.17, em, minus); return { o, e, r, a0, w };
  });
  const pull = E.map(() => { const q = arrow(V(0, 0, 0), V(0, 0.75, 0), "#ffd43b"); scene.add(q); return q; });
  return { g, nuc, balls, isP, E, dash, set(t, cam, attract = 0) {
    nuc.rotation.set(0.1 * Math.sin(t * 0.7), t * 0.12, 0); E.forEach((e) => { const a = e.a0 + t * e.w; e.e.g.position.set(Math.cos(a) * e.r, 0, Math.sin(a) * e.r); }); g.updateMatrixWorld(true);
    balls.forEach((b) => { b.g.getWorldPosition(A); C.copy(cam.position).sub(A).normalize(); b.g.quaternion.copy(nuc.quaternion).invert(); b.face(cam); }); E.forEach((e, i) => { e.e.g.quaternion.copy(e.o.quaternion).invert(); e.e.face(cam);
      e.e.g.getWorldPosition(A); showArrow(pull[i], attract); C.copy(A).negate().normalize(); pull[i].position.copy(A).addScaledVector(C, 0.24); pull[i].quaternion.setFromUnitVectors(UP, C); });
  }, hide() { pull.forEach((p) => showArrow(p, 0)); } };
}
/** name card with a line to a point; always faces the camera and stays in front */
export function pointer(scene, text, w, h = 0.36, bg = "#fffdf5", color = "#1d2a36") {
  const g = new THREE.Group(); scene.add(g); const c = label(text, { w, h, bg, color, size: 0.66 }); c.material = new THREE.MeshBasicMaterial({ map: c.material.map, transparent: true, depthTest: false, toneMapped: false }); c.renderOrder = 21; g.add(c);
  const l = new THREE.Mesh(cyl(0.012, 0.012, 1, 8), new THREE.MeshBasicMaterial({ color: "#fffdf5", transparent: true, depthTest: false, toneMapped: false })); l.renderOrder = 20; g.add(l);
  return (cam, at, to, p, s = 1) => { g.visible = p > 0.01; if (!g.visible) return; c.position.copy(at); c.quaternion.copy(cam.quaternion); c.scale.setScalar(s * (0.6 + 0.4 * p)); c.material.opacity = l.material.opacity = p; l.visible = !!to; if (to) { A.subVectors(to, at); const d = A.length(); l.scale.set(s, d, s); l.position.copy(at).addScaledVector(A, 0.5); l.quaternion.setFromUnitVectors(UP, A.normalize()); } };
}

// ------------------------------------------------------------------ gold ring, gold atoms
export function ringShot(scene) {
  const g = new THREE.Group(); scene.add(g); const gold = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.16, clearcoat: 0.3 });
  const vel = real("s851Velvet", "#23305c", { roughness: 1, sheen: 1, sheenColor: new THREE.Color("#6d86d8"), sheenRoughness: 0.45 }), wood = real("wood", "#6b3f26", { roughness: 0.35, clearcoat: 0.6 });
  const roll = (z) => { const m = mesh(new THREE.CapsuleGeometry(0.62, 3.0, 16, 48), vel, g, 0, 0, z); m.rotation.z = Math.PI / 2; m.scale.set(1, 1, 0.85); }; roll(-0.57); roll(0.57); roll(-1.6); roll(1.6);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(5.0, 1.0, 0.16), wood, g, 0, 0.1, s * 2.25); mesh(new THREE.BoxGeometry(0.16, 1.0, 4.66), wood, g, s * 2.42, 0.1, 0); } mesh(new THREE.BoxGeometry(5, 0.1, 4.6), wood, g, 0, -0.42, 0);
  const pr = []; for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.2832; pr.push([1.0 + 0.085 * Math.cos(a), 0.2 * Math.sin(a)]); } const r = lathe(pr, gold, g, 160); r.rotation.x = Math.PI / 2; r.position.set(0, 0.98, 0); r.geometry.computeVertexNormals(); return g;
}
export function lattice(scene) {
  const g = new THREE.Group(); scene.add(g); const n = 15, m = 11, I = new THREE.InstancedMesh(sphere(0.5, 32, 22), new THREE.MeshPhysicalMaterial({ color: "#e2a42e", metalness: 0.75, roughness: 0.36, clearcoat: 0.4 }), n * m * 2); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; let k = 0;
  for (let y = 0; y < 2; y++) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { M4.compose(A.set(i - n / 2 + 0.5 + (j % 2) * 0.5 + y * 0.5, -y * 0.816, (j - m / 2 + 0.5) * 0.866 + y * 0.289), QI, B.set(1, 1, 1)); I.setMatrixAt(k++, M4); } g.add(I); return g;
}

// ------------------------------------------------------------------ the gold foil experiment
const TURN = -2.55 + Math.PI, BY = 1.55, SR = 3.5, SPEED = 4.2, X0 = -3.7, GAP = 0.105, NPT = 130, ODD = { 38: 0.9, 58: 2.55, 86: 2.62 };   // particle number: angle it is turned by
function foilLab(scene, hq) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 9.6, "#5a4030")); const iron = std("#33393e", { metalness: 0.8, roughness: 0.4 }), brass = real("brass", "#c9973f", { metalness: 1, roughness: 0.3 }), lead = real("s851Lead", "#7d858c", { metalness: 0.6, roughness: 0.6 });
  // lead block with a narrow hole
  const sh = new THREE.Shape(), a = 0.62, b = 0.6; sh.moveTo(-a, -b); sh.lineTo(a, -b); sh.lineTo(a, b); sh.lineTo(-a, b); sh.closePath(); const h = new THREE.Path(); h.absarc(0, 0, 0.13, 0, 6.2832, true); sh.holes.push(h);
  const src = mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 32 }), lead, g, X0 - 1.25, BY, 0); src.rotation.y = Math.PI / 2; const back = mesh(cyl(0.14, 0.14, 0.05), new THREE.MeshBasicMaterial({ color: "#7dffb0" }), g, X0 - 0.75, BY, 0); back.rotation.z = Math.PI / 2;
  mesh(new THREE.BoxGeometry(1.5, 0.9, 1.4), real("wood", "#7a5233", { roughness: 0.6 }), g, X0 - 0.65, 0.45, 0);
  // foil in a brass frame on a stand
  const F = new THREE.PlaneGeometry(1.3, 1.3, 60, 60), p = F.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.018 * Math.sin(x * 7 + 2 * y) * Math.cos(y * 5.3 - x) + 0.008 * Math.sin(x * 19 + y * 13)); } F.computeVertexNormals();
  const foil = mesh(F, real("s851Leaf", "#f2b83a", { metalness: 1, roughness: 0.3, side: THREE.DoubleSide, emissive: "#d8901c", emissiveIntensity: 0.8 }), g, 0, BY, 0); foil.rotation.y = Math.PI / 2 + TURN; const fr = new THREE.Shape(); fr.moveTo(-0.76, -0.76); fr.lineTo(0.76, -0.76); fr.lineTo(0.76, 0.76); fr.lineTo(-0.76, 0.76); fr.closePath(); const q = new THREE.Path(); q.moveTo(-0.63, -0.63); q.lineTo(-0.63, 0.63); q.lineTo(0.63, 0.63); q.lineTo(0.63, -0.63); q.closePath(); fr.holes.push(q);
  const fm = mesh(new THREE.ExtrudeGeometry(fr, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), brass, g, -0.035 * Math.cos(TURN), BY, 0.035 * Math.sin(TURN)); fm.rotation.y = Math.PI / 2 + TURN; mesh(cyl(0.045, 0.045, 0.72, 20), brass, g, 0, 0.42, 0); lathe([[0.001, 0], [0.42, 0], [0.42, 0.05], [0.1, 0.1], [0.06, 0.2], [0.001, 0.2]], brass, g);
  // curved screen that shows a flash where a particle lands; open towards the viewer
  const a0 = -0.38, a1 = 2.86, arc = (r, y0, y1, mat) => { const G = new THREE.CylinderGeometry(r, r, y1 - y0, 120, 1, true, Math.PI / 2 + a0, a1 - a0); const o = mesh(G, mat, g, 0, (y0 + y1) / 2, 0); return o; };
  arc(SR, BY - 0.8, BY + 0.8, new THREE.MeshStandardMaterial({ color: "#cfd8cf", roughness: 0.85, side: THREE.DoubleSide })); arc(SR + 0.03, BY - 0.86, BY + 0.86, new THREE.MeshStandardMaterial({ color: "#3a4046", metalness: 0.7, roughness: 0.45, side: THREE.DoubleSide }));
  for (const y of [BY - 0.84, BY + 0.84]) { const t = mesh(new THREE.TorusGeometry(SR, 0.045, 10, 120, a1 - a0), iron, g, 0, y, 0); t.rotation.x = -Math.PI / 2; t.rotation.z = a0; } for (const u of [a0 + 0.1, 0.75, 1.6, 2.4, a1 - 0.1]) mesh(cyl(0.05, 0.07, BY - 0.8, 16), iron, g, Math.cos(u) * SR, (BY - 0.8) / 2, -Math.sin(u) * SR);
  const R = rng(7), pm = new THREE.MeshBasicMaterial({ color: "#8dffc0", toneMapped: false }), I = new THREE.InstancedMesh(sphere(0.04, 10, 8), pm, NPT), col = new THREE.Color("#8dffc0"), odd = new THREE.Color("#ff8a3c"); I.frustumCulled = false; I.castShadow = false; g.add(I); const off = []; for (let k = 0; k < NPT; k++) { off.push([(R() - 0.5) * 0.17, (R() - 0.5) * 0.17]); I.setColorAt(k, ODD[k] ? odd : col); }
  const H = new THREE.InstancedMesh(sphere(0.055, 10, 8), pm, NPT); H.frustumCulled = false; H.castShadow = false; g.add(H); for (let k = 0; k < NPT; k++) H.setColorAt(k, ODD[k] ? odd : col); const trail = Object.keys(ODD).map((k) => { const m = new THREE.Mesh(cyl(0.02, 0.02, 1, 8), new THREE.MeshBasicMaterial({ color: "#ff8a3c", transparent: true, opacity: 0.7, toneMapped: false })); g.add(m); return { m, k: +k }; }), halo = glow(g, "#7dffb0"); halo.position.set(X0 + 0.1, BY, 0);
  return { g, set(t) {
    halo.set(1.1, 0.55); for (let k = 0; k < NPT; k++) { const d = (t - 0.4 - k * GAP) * SPEED, L = -X0, s = SR - 0.06, o = off[k], u = ODD[k] || 0; let sz = 0, hit = 0; if (d > 0) { if (d < L) { A.set(X0 + d, BY + o[0], o[1]); sz = 1; } else { const q = Math.min(d - L, s); A.set(Math.cos(u) * q, BY + o[0], o[1] - Math.sin(u) * q); if (d - L < s) sz = 1; else hit = 1; } } if (u) sz *= 1.7;
      M4.compose(A, QI, B.set(sz, sz, sz)); I.setMatrixAt(k, M4); const e = hit ? (0.55 + 1.6 * Math.exp(-(d - L - s) * 1.2)) * (u ? 1.7 : 1) : 0; M4.compose(A, QI, B.set(e, e, e)); H.setMatrixAt(k, M4);
      if (u) { const T = trail.find((x) => x.k === k).m, q = clamp((d - L) / s) * s; T.visible = q > 0.05; if (T.visible) { C.set(Math.cos(u), 0, -Math.sin(u)); T.scale.set(1, q, 1); T.quaternion.setFromUnitVectors(UP, C); T.position.set(0, BY + o[0], o[1]).addScaledVector(C, q / 2); } } }
    I.instanceMatrix.needsUpdate = H.instanceMatrix.needsUpdate = true;
  } };
}

// ------------------------------------------------------------------ inside the foil: gold atoms are nearly empty
function inside(scene, hq) {
  const g = new THREE.Group(); scene.add(g); const R = rng(17), at = [], r = 1.45; for (let i = 0; i < 3; i++) for (let j = -1; j <= 1; j++) at.push(V((i - 1) * 2.5, j * 2.9 + (i % 2) * 1.45 - (i % 2 ? 0 : 0), 0)); at.push(V(0, -4.35, 0));
  const shell = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec3 n, v; void main() { n = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }", fragmentShader: "varying vec3 n, v; void main() { float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.4); gl_FragColor = vec4(vec3(1., .80, .36), .03 + .5 * f); }" });
  const nm = new THREE.MeshPhysicalMaterial({ color: "#d8301f", emissive: "#ff2010", emissiveIntensity: 0.8, roughness: 0.3 }), hs = at.map((p) => { const m = mesh(sphere(r, 64, 40), shell, g, p.x, p.y, p.z); m.castShadow = m.receiveShadow = false; m.renderOrder = 4; mesh(sphere(0.085, 24, 16), nm, g, p.x, p.y, p.z); const h = glow(g, "#ff3a2a"); h.position.copy(p); h.set(0.6, 0.5); return h; });
  const N = 79, I = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.022, hq ? 1 : 0), new THREE.MeshBasicMaterial({ color: "#6fb8ff", toneMapped: false }), N * at.length); I.frustumCulled = false; I.castShadow = false; g.add(I); const E = []; for (let k = 0; k < N * at.length; k++) { const u = V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), v = V(R() - 0.5, R() - 0.5, R() - 0.5).cross(u).normalize(); E.push([u, v, r * (0.3 + 0.66 * Math.pow(R(), 0.6)), R() * 6.28, 0.6 + R() * 0.7]); }
  const rays = []; for (let k = 0; k < 13; k++) rays.push([-2.55 + k * 0.43 + (R() - 0.5) * 0.1, 0.5 + R() * 1.0 + (k % 4) * 0.55, (R() - 0.5) * 0.7]); const pts = rays.filter((q) => at.every((p) => Math.abs(p.y - q[0]) > 0.17) && (q[0] < 1.3 || q[0] > 2.2));
  const pb = new THREE.MeshBasicMaterial({ color: "#8dffc0", toneMapped: false }), ob = new THREE.MeshBasicMaterial({ color: "#ffb52e", toneMapped: false }), beam = new THREE.CylinderGeometry(0.018, 0.018, 1, 8).rotateZ(Math.PI / 2), ps = pts.map(() => { const b = mesh(sphere(0.075, 20, 14), pb, g), l = mesh(beam, new THREE.MeshBasicMaterial({ color: "#8dffc0", transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false }), g); b.castShadow = l.castShadow = false; return { b, l }; });
  // the one that meets a nucleus: at[1] is the middle atom of the first layer
  const hy = at[4], path = new THREE.CatmullRomCurve3([V(-6, hy.y + 0.05, 0), V(-4, hy.y + 0.05, 0), V(-1.2, hy.y + 0.05, 0), V(-0.42, hy.y + 0.07, 0), V(-0.25, hy.y + 0.13, 0), V(-0.4, hy.y + 0.25, 0), V(-1.2, hy.y + 0.62, 0), V(-4, hy.y + 1.88, 0), V(-6, hy.y + 2.78, 0)], false, "centripetal"); path.arcLengthDivisions = 600; const one = mesh(sphere(0.095, 24, 16), ob, g), NT = 150, tr = new THREE.InstancedMesh(sphere(0.03, 8, 6), ob, NT); tr.frustumCulled = false; tr.castShadow = one.castShadow = false; g.add(tr);
  return { g, nucleus: hy, set(time, t) {
    E.forEach((e, k) => { const a = e[3] + time * e[4], p = at[Math.floor(k / N)]; A.copy(p).addScaledVector(e[0], Math.cos(a) * e[2]).addScaledVector(e[1], Math.sin(a) * e[2]); M4.compose(A, QI, B.set(1, 1, 1)); I.setMatrixAt(k, M4); }); I.instanceMatrix.needsUpdate = true;
    ps.forEach((o, i) => { const q = pts[i], x = -7 + Math.max(0, (t - q[1])) * 3.4 % 16, len = Math.min(1.6, x + 7); o.b.visible = o.l.visible = t > q[1]; o.b.position.set(x, q[0], q[2]); o.l.scale.x = Math.max(0.01, len); o.l.position.set(x - len / 2, q[0], q[2]); });
    const u = clamp((t - 5.6) / 6.2), w = u < 0.5 ? 0.5 - 0.5 * Math.pow(1 - 2 * u, 1.35) : 0.5 + 0.5 * Math.pow(2 * u - 1, 1.35); one.visible = u > 0 && u < 1; tr.visible = u > 0; if (tr.visible) { path.getPointAt(w, A); one.position.copy(A); for (let k = 0; k < NT; k++) { const v = k / NT, s = v < w ? 0.75 : 0; path.getPointAt(v, A); M4.compose(A, QI, B.set(s, s, s)); tr.setMatrixAt(k, M4); } tr.instanceMatrix.needsUpdate = true; }
  } };
}

// ------------------------------------------------------------------ the stadium
const EX = 1.38;   // the stands are longer than wide
function stadium(scene, hq) {
  const g = new THREE.Group(); scene.add(g); const R = rng(5);
  const pitch = canvasTex(2048, 1400, (c) => { for (let k = 0; k < 16; k++) { c.fillStyle = k % 2 ? "#3f8a34" : "#4f9c3f"; c.fillRect(k * 128, 0, 128, 1400); } c.globalAlpha = 0.1; for (let k = 0; k < 9000; k++) { c.fillStyle = R() > 0.5 ? "#1d4d18" : "#a5d977"; c.fillRect(R() * 2048, R() * 1400, 3, 7); } c.globalAlpha = 1; c.strokeStyle = "#f4f7ef"; c.lineWidth = 9; const X = 90, Y = 70, W = 1868, H = 1260, cy = 700; c.strokeRect(X, Y, W, H); c.beginPath(); c.moveTo(1024, Y); c.lineTo(1024, Y + H); c.stroke(); c.beginPath(); c.arc(1024, cy, 165, 0, 7); c.stroke(); for (const s of [0, 1]) { const x = s ? X + W : X, d = s ? -1 : 1; c.strokeRect(x, cy - 372, d * 295, 744); c.strokeRect(x, cy - 170, d * 98, 340); c.beginPath(); c.arc(x + d * 196, cy, 165, s ? Math.PI - 0.93 : -0.93, s ? Math.PI + 0.93 : 0.93); c.stroke(); } });
  const lawn = mesh(new THREE.PlaneGeometry(21.6, 14.76).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: pitch, roughness: 0.95 }), g, 0, 0, 0); lawn.castShadow = false; const sur = mesh(new THREE.CircleGeometry(60, 80).rotateX(-Math.PI / 2), std("#4c5a4c", { roughness: 1 }), g, 0, -0.06, 0); sur.castShadow = false;
  const track = mesh(new THREE.CircleGeometry(10.8, 90).rotateX(-Math.PI / 2), std("#3c7a34", { roughness: 1 }), g, 0, -0.03, 0); track.scale.x = EX;
  const seats = (c1, c2, seed) => { const t = canvasTex(2048, 256, (c) => { const Q = rng(seed); c.fillStyle = "#8d9499"; c.fillRect(0, 0, 2048, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 128; x++) { if (x % 16 > 14) continue; c.fillStyle = Q() > 0.12 ? c1 : c2; c.fillRect(x * 16 + 2, y * 16 + 4, 12, 10); } }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(5, 1); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.75, side: THREE.DoubleSide }); };
  const bowl = (r0, y0, r1, y1, m) => { const o = lathe([[r0, y0], [r1, y1]], m, g, 160); o.scale.x = EX; o.receiveShadow = true; return o; }, con = std("#b9bfc3", { roughness: 0.85, side: THREE.DoubleSide }), wh = std("#c3cbd1", { roughness: 0.5, side: THREE.DoubleSide });
  bowl(10.6, 0, 10.7, 0.75, con); bowl(10.7, 0.75, 14.2, 2.9, seats("#1f5fb4", "#e9edf0", 3)); bowl(14.2, 2.9, 14.25, 4.0, wh); bowl(14.25, 4.0, 17.6, 7.4, seats("#c93a32", "#e9edf0", 9)); bowl(17.6, 7.4, 17.9, 0, con);
  bowl(14.4, 9.0, 18.6, 9.7, wh); bowl(14.4, 8.8, 14.4, 9.0, wh); bowl(18.6, 9.7, 18.6, 9.35, wh); for (let k = 0; k < 40; k++) { const a = k / 40 * 6.2832, c = Math.cos(a) * EX, s = Math.sin(a); mesh(cyl(0.09, 0.09, 2.2, 8), wh, g, c * 17.7, 8.4, s * 17.7); mesh(new THREE.BoxGeometry(0.5, 0.2, 0.12), new THREE.MeshBasicMaterial({ color: "#fffbe8" }), g, c * 14.35, 8.7, s * 14.35).lookAt(0, 4, 0); }
  // goals
  for (const s of [-1, 1]) { const m = std("#ffffff"), x = s * 9.85; for (const z of [-0.6, 0.6]) mesh(cyl(0.035, 0.035, 0.42, 8), m, g, x, 0.21, z); const b = mesh(cyl(0.035, 0.035, 1.2, 8), m, g, x, 0.42, 0); b.rotation.x = Math.PI / 2; }
  // close to the centre spot: blades of grass, white paint, the pea
  const near = new THREE.Group(); g.add(near); const n = hq ? 9000 : 4000, blade = new THREE.ConeGeometry(0.014, 0.19, 3, 3), bp = blade.attributes.position; blade.translate(0, 0.095, 0); for (let i = 0; i < bp.count; i++) bp.setX(i, bp.getX(i) + 1.6 * bp.getY(i) * bp.getY(i)); blade.computeVertexNormals();
  const I = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: "#fff", roughness: 0.7, side: THREE.DoubleSide }), n), c1 = new THREE.Color(), E = new THREE.Euler(); I.receiveShadow = true; I.castShadow = hq; I.frustumCulled = false; for (let k = 0; k < n; k++) { const a = R() * 6.2832, r = 3.2 * Math.sqrt(R()), s = (r < 0.13 ? 0.35 : 0.7) + R() * 0.55; QA.setFromEuler(E.set((R() - 0.5) * 0.6, R() * 6.28, (R() - 0.5) * 0.6)); M4.compose(A.set(Math.cos(a) * r, -0.01, Math.sin(a) * r), QA, B.set(1, s, 1)); I.setMatrixAt(k, M4); if (r < 0.42 + 0.05 * R()) c1.set("#eef1e8"); else c1.setHSL(0.27 + 0.03 * R(), 0.62, 0.16 + 0.14 * R()); I.setColorAt(k, c1); } near.add(I);
  const pea = mesh(sphere(0.12, 48, 32), new THREE.MeshPhysicalMaterial({ color: "#7cc22e", roughness: 0.35, clearcoat: 0.35, sheen: 0.4 }), near, 0, 0.19, 0); pea.scale.set(1, 0.95, 1.03); const scar = mesh(sphere(0.022, 16, 10), std("#c6dd8a"), near, 0.045, 0.29, 0.05); scar.scale.y = 0.5;
  const mark = arrow(V(0, 0, 0), V(0, -1.55, 0), "#ff4a1c"); mark.position.set(0, 5.6, 0); g.add(mark);
  return { g, near, mark, sky: backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#5b93c9"); l.addColorStop(0.6, "#bcd8ea"); l.addColorStop(1, "#dfe7e6"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); }) };
}

export default {
  id: "s8-5-1", book: "s8", sec: "5.1", title: { en: "What is inside an atom?", vi: "Bên trong nguyên tử có gì?" },
  scenes: [
    { name: "Question", dur: 9, flow: true, en: "Gold is made of tiny gold atoms. What is inside one of them?", vi: "Vàng được tạo thành từ các nguyên tử vàng rất nhỏ. Bên trong một nguyên tử có gì?", caps: [[0.8, 4.5, "Gold is made of <b>atoms</b>."], [5.2, 9, "What is inside an <b>atom</b>?"]],
      cam: [[0, [2.2, 3.0, 5.4], [0, 0.95, 0]], [4.6, [0.7, 2.0, 2.6], [0, 1.6, 0]], [4.61, [2.6, 5.0, 6.6], [0, 0, 0]], [9, [0.9, 2.9, 3.6], [0, 0, 0]]] },
    { name: "The parts", dur: 17, flow: true, en: "The nucleus has positive protons and neutral neutrons. Negative electrons, with almost no mass, move around it. This is only a model, not to scale.", vi: "Hạt nhân ở tâm gồm proton (điện tích dương) và neutron (không mang điện). Electron mang điện tích âm, hầu như không có khối lượng, chuyển động quanh hạt nhân. Đây là mô hình, không đúng tỉ lệ.", caps: [[0.8, 4.4, "Model of a beryllium <b>atom</b>"], [4.9, 10.4, "The <b>nucleus</b> is in the centre."], [10.9, 17, "<b class='lo'>Electrons</b> move around it."], [13.4, 17, "Opposite charges <b>attract</b>."]],
      cam: [[0, [3.4, 3.4, 11.4], [0, -0.1, 0]], [4.0, [2.2, 2.6, 10.8], [0, -0.1, 0]], [6.4, [0.5, 1.0, 5.6], [0, -0.05, 0]], [10.4, [0.0, 0.9, 5.4], [0, -0.05, 0]], [13.0, [-1.8, 3.2, 11.2], [0, -0.1, 0]], [17, [-2.8, 3.6, 11.2], [0, -0.1, 0]]] },
    { name: "Gold foil", dur: 13, flow: true, en: "Rutherford fired tiny, fast particles at thin gold foil. Most went straight through. Just a few changed direction or bounced back.", vi: "Rutherford bắn các hạt rất nhỏ, rất nhanh vào lá vàng mỏng. Hầu hết đi thẳng qua; chỉ rất ít hạt bị lệch hướng hoặc bật lại.", caps: [[0.8, 5.0, "Fire tiny particles at <b>gold foil</b>."], [5.5, 13, "Most go straight through."], [8.4, 13, "A few are <b class='hi'>deflected</b>!"]],
      cam: [[0, [-5.2, 4.8, 10.2], [-0.7, 1.6, -0.4]], [5.0, [-3.6, 5.0, 10.0], [-0.6, 1.6, -0.4]], [13, [-1.6, 5.8, 9.0], [-0.4, 1.3, -0.5]]] },
    { name: "Empty space", dur: 13, flow: true, en: "Most particles pass easily through the empty space. Only one that comes very close to the tiny, dense nucleus bounces back.", vi: "Bên trong lá vàng: nguyên tử phần lớn là khoảng trống nên hạt đi qua dễ dàng. Chỉ hạt nào đến rất gần hạt nhân nhỏ và đặc mới bật lại.", caps: [[0.8, 5.6, "Atoms are mostly <b>empty space</b>."], [6.2, 13, "A tiny, dense <b class='hi'>nucleus</b> turns one back."]],
      cam: [[0, [-3.2, 1.2, 12.0], [-0.4, 0.1, 0]], [5.6, [-0.8, 0.8, 11.0], [-0.3, 0.1, 0]], [8.0, [-0.9, 1.9, 6.6], [-0.5, 1.45, 0]], [13, [-1.6, 2.1, 7.6], [-0.9, 1.6, 0]]] },
    { name: "Stadium", dur: 12, flow: true, en: "If a gold atom were as big as a stadium, its nucleus would be like a pea in the middle.", vi: "Nếu phóng to nguyên tử vàng bằng cả sân vận động thì hạt nhân chỉ cỡ một hạt đậu ở giữa sân.", caps: [[0.8, 5.4, "Imagine the <b>nucleus</b> is this pea."], [6.4, 12, "The atom is the whole <b>stadium</b>!"]],
      cam: [[0, [0.5, 0.75, 1.75], [0, 0.14, 0]], [3.8, [0.2, 0.7, 1.45], [0, 0.14, 0]], [8.8, [8, 37, 41], [0, 0, 0]], [12, [3, 38, 40], [0, 0, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "Which part has almost all the mass of the atom: A or B?", ans: "A! The nucleus has almost all the mass.", vi: "Phần lớn khối lượng của nguyên tử nằm ở đâu: A hay B?", caps: [[0.6, 10, "Where is almost all the <b>mass</b>?"], [2.4, 10, "A or B?"], [10.5, 14, "<b class='big'>A: the nucleus!</b>"]],
      cam: [[0, [2.6, 3.2, 11.2], [0, -0.1, 0]], [10, [-1.6, 3.2, 11.0], [0, -0.1, 0]], [10.01, [0.8, 1.0, 5.4], [0, -0.05, 0]], [14, [0.1, 0.9, 4.6], [0, -0.05, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, dark = studio("#2c4a63", "#14293a", "#060d15"), warm = studio("#4a4a58", "#23232f", "#0c0c12"), ring = ringShot(scene), lat = lattice(scene), at = atom(scene), lab = foilLab(scene, hq), ins = inside(scene, hq), st = stadium(scene, hq);
    const Lp = pointer(scene, "proton  +", 1.05, 0.27, "#ffd9d2", "#a11d10"), Ln = pointer(scene, "neutron: no charge", 1.85, 0.27, "#e6eaed", "#333c44"), Le = pointer(scene, "electron  \u2212", 1.75, 0.46, "#cfe5ff", "#0f4c97"), Lg = pointer(scene, "gold foil", 1.3, 0.38), Ls = pointer(scene, "particle source", 2.2, 0.38), Ld = pointer(scene, "detector", 1.3, 0.38), Lu = pointer(scene, "nucleus", 1.2, 0.36), LA = pointer(scene, "A", 0.6, 0.6), LB = pointer(scene, "B", 0.6, 0.6), P = V(0, 0, 0), Q = V(0, 0, 0), side = V(0, 0, 0), up = V(0, 0, 0);
    return function frame(k, t, time) {
      const a = k === 1 || k === 5; ring.visible = k === 0 && t < 4.605; lat.visible = k === 0 && !ring.visible; at.g.visible = a; lab.g.visible = k === 2; ins.g.visible = k === 3; st.g.visible = k === 4; scene.background = k === 4 ? st.sky : k === 0 || k === 2 ? warm : dark; at.hide();
      S.key.intensity = k === 2 ? 1.5 : k === 4 ? 2.3 : 2.6; S.hemi.intensity = k === 4 ? 0.6 : k === 2 ? 0.3 : 0.45; S.rim.intensity = k === 4 ? 0.6 : k === 2 ? 1.2 : 2.4; S.fill.intensity = k === 2 ? 0.35 : 0.7; scene.environmentIntensity = k === 0 ? 1.4 : k === 2 ? 0.5 : 0.6; camera.updateMatrixWorld();
      side.setFromMatrixColumn(camera.matrixWorld, 0); up.setFromMatrixColumn(camera.matrixWorld, 1); [Lp, Ln, Le, Lg, Ls, Ld, Lu, LA, LB].forEach((f) => f(camera, P, null, 0));
      if (a) {
        at.dash.opacity = k === 1 ? 0.6 - 0.42 * seg(t, 4.4, 6) * (1 - seg(t, 10.8, 12.4)) : t > 10 ? 0.2 : 0.6; at.set(k === 5 ? 72 + 0.35 * t : time, camera, k === 1 ? seg(t, 13.2, 14.4) : 0); const c = k === 1 ? seg(t, 6.0, 7.0) * (1 - seg(t, 10.2, 10.8)) : 0;
        // the proton furthest to the left and the neutron furthest to the right, as seen now
        if (c > 0) { let bp = null, bn = null, l = 9, r = -9; at.balls.forEach((b, i) => { b.g.getWorldPosition(Q); const x = Q.dot(side) + 0.6 * Q.dot(C.copy(camera.position).normalize()) * (at.isP[i] ? -1 : 1); if (at.isP[i] && x < l) { l = x; bp = b; } if (!at.isP[i] && x > r) { r = x; bn = b; } });
          bp.g.getWorldPosition(Q).addScaledVector(side, -0.2); Lp(camera, P.set(0, 0, 0).addScaledVector(side, -1.55).addScaledVector(up, 0.55), Q, c); bn.g.getWorldPosition(Q).addScaledVector(side, 0.2); Ln(camera, P.set(0, 0, 0).addScaledVector(side, 1.8).addScaledVector(up, 0.62), Q, c); }
        const e = k === 1 ? seg(t, 11.6, 12.6) : 0; if (e) { at.E[2].e.g.getWorldPosition(Q); const v = clamp(Q.dot(up) * 0.9 + 0.5) * 2 - 1; Le(camera, P.copy(Q).addScaledVector(up, 0.55 * v).addScaledVector(side, Math.sign(Q.dot(side)) * 1.15 * (1 - v * v)), null, e); }
        if (k === 5 && t < 10) { const q = seg(t, 1.6, 2.6); LA(camera, P.set(0, 0, 0).addScaledVector(up, 1.25), Q.set(0, 0, 0).addScaledVector(up, 0.6), q); at.E[2].e.g.getWorldPosition(Q); LB(camera, P.copy(Q).addScaledVector(up, 0.62), null, q); }
      }
      if (k === 2) { lab.set(t); const q = seg(t, 1.0, 2.0) * (1 - seg(t, 5.0, 5.8)); Ls(camera, P.set(X0 - 0.6, 3.0, 0), Q.set(X0 - 0.6, 2.2, 0), q); Lg(camera, P.set(0, 3.1, 0), Q.set(0, 2.3, 0), q); Ld(camera, P.set(2.9, 3.05, -1.9), Q.set(2.9, 2.35, -1.9), q, 1.3); }
      if (k === 3) { ins.set(time, t); Lu(camera, P.copy(ins.nucleus).add(Q.set(0.9, -0.75, 0)), Q.copy(ins.nucleus).add(C.set(0.08, -0.07, 0)), seg(t, 6.6, 7.6)); }
      if (k === 4) { st.near.visible = t < 6.6; showArrow(st.mark, 0); const m = seg(t, 7.6, 8.8); st.mark.visible = m > 0.01; st.mark.scale.setScalar(Math.max(0.01, 3.2 * m)); }
    };
  }
};

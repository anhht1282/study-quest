// Film "Where will the light go?" - Science 8, topic 6.1 Reflection. Also exports the ray box, the ray on paper and the real mirror.
import { THREE, V, clamp, lerp, seg, lin, rng, mesh, sphere, cyl, std, real, LOOKS, bench, backdrop, radial } from "./core.js";

const RAD = Math.PI / 180;
LOOKS.s8_6_metal = `float n = fbm(q * 7.), f = vn(q * 90.); hgt = .0022 * f; tint = vec3(.82 + .3 * n) * (.92 + .1 * f);`;
LOOKS.s8_6_paper = `float n = fbm(q * 5.), f = vn(q * 80.); hgt = .0006 * f; tint = vec3(.96 + .06 * n);`;
LOOKS.s8_6_clay = `float n = fbm(q * 8.); hgt = .02 * n + .002 * vn(q * 60.); tint = vec3(.75 + .5 * n);`;
LOOKS.s8_6_brick = `float n = fbm(q * 5.), f = vn(q * 45.), b = h3(floor(vec3(q.y * 5.1, q.z * 2.2, 1.))); hgt = .012 * n + .006 * f; tint = mix(vec3(.62, .55, .52), vec3(1.15, 1.05, 1.), n * .8 + .35 * b) * (.86 + .2 * f);`;
LOOKS.s8_6_turf = `float n = fbm(q * 2.), f = vn(q * 40.); hgt = .02 * f; tint = mix(vec3(.6, .7, .5), vec3(1.15, 1.1, .9), n) * (.7 + .5 * f);`;

export function rbx(x, y, z, r) { const s = new THREE.Shape(), a = x / 2 - r, b = y / 2 - r; s.absarc(a, b, r, 0, 1.571); s.absarc(-a, b, r, 1.571, 3.142); s.absarc(-a, -b, r, 3.142, 4.712); s.absarc(a, -b, r, 4.712, 6.283); const g = new THREE.ExtrudeGeometry(s, { depth: z - 2 * r, bevelEnabled: true, bevelSize: r * 0.6, bevelThickness: r, bevelSegments: 4, curveSegments: 6 }); g.translate(0, 0, -z / 2 + r); return g; }

/** a ray box lying on the table. The light leaves the slit at the group's origin along +x; on(0..1) */
export function rayBox(cable = 3) {
  const g = new THREE.Group(), blk = real("s8_6_metal", "#59616d", { metalness: 0.45, roughness: 0.42 }), dk = std("#0b0c0e", { roughness: 0.7 });
  mesh(rbx(1.25, 0.56, 0.74, 0.045), blk, g, -0.72, 0.31, 0); mesh(rbx(0.1, 0.4, 0.5, 0.02), blk, g, -0.06, 0.23, 0);
  for (let k = 0; k < 7; k++) mesh(rbx(0.045, 0.012, 0.46, 0.004), dk, g, -1.14 + k * 0.13, 0.618, 0);
  const slit = mesh(new THREE.BoxGeometry(0.012, 0.3, 0.05), new THREE.MeshBasicMaterial({ color: "#fff" }), g, -0.004, 0.19, 0); slit.castShadow = false;
  const kn = mesh(cyl(0.07, 0.08, 0.1, 24), std("#b3271d", { roughness: 0.4 }), g, -0.28, 0.64, 0.18); kn.castShadow = true;
  if (cable) mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.3, 0.3, 0), V(-1.6, 0.24, 0.02), V(-1.85, 0.06, 0.1), V(-2.3, 0.045, 0.35), V(-2.3 - cable, 0.045, 0.2)]), 50, 0.032, 10), dk, g);
  return { g, on(k) { slit.material.color.setScalar(0.12 + 0.88 * k); } };
}

/** a bright ray drawn on the paper through points [[x, z], ...]; set(points, 0..1) */
export function ray(parent, color = "#fff6d8", wide = 0.035, y = 0.014, max = 4) {
  const N = max * 4, P = new Float32Array(N * 3), U = new Float32Array(N * 2), I = []; for (let k = 0; k < max; k++) { const n = k * 4; I.push(n, n + 1, n + 3, n, n + 3, n + 2); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("aS", new THREE.BufferAttribute(U, 2)); G.setIndex(I); const u = { uP: { value: 0 }, uC: { value: new THREE.Color(color) }, uA: { value: 1 } };
  const m = mesh(G, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "attribute vec2 aS; varying vec2 vS; void main() { vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec2 vS; uniform float uP, uA; uniform vec3 uC; void main() { float d = abs(vS.y), core = smoothstep(.36, .22, d), halo = pow(1. - d, 2.) * .42; float a = max(core, halo) * smoothstep(uP, uP - .08, vS.x); gl_FragColor = vec4(uC * (core > .5 ? 1. : .95), a * uA);\n#include <colorspace_fragment>\n}" }), parent);
  m.castShadow = m.receiveShadow = false; m.frustumCulled = false; m.renderOrder = 4;
  return { m, u, set(pts, p = 1, a = 1) {
    m.visible = p > 0.001 && a > 0.01; u.uA.value = a; if (!m.visible) return; let s = 0; const w = wide * 3; P.fill(0);
    for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], l = Math.hypot(bx - ax, bz - az) || 1e-6, nx = -(bz - az) / l * w, nz = (bx - ax) / l * w, k = (i - 1) * 4; [[ax, az, -1, s], [ax, az, 1, s], [bx, bz, -1, s + l], [bx, bz, 1, s + l]].forEach(([x, z, e, q], j) => { P.set([x + nx * e, y, z + nz * e], (k + j) * 3); U.set([q, e], (k + j) * 2); }); s += l; }
    u.uP.value = p * (s + 0.08) + (p >= 1 ? 1 : 0); G.attributes.position.needsUpdate = G.attributes.aS.needsUpdate = true;
  } };
}
/** arrowhead lying on the paper; put(x, z, dx, dz) */
export function head(parent, color, s = 0.17, y = 0.02) { const h = new THREE.Shape(); h.moveTo(s, 0); h.lineTo(-s * 0.75, s * 0.72); h.lineTo(-s * 0.35, 0); h.lineTo(-s * 0.75, -s * 0.72); const m = mesh(new THREE.ShapeGeometry(h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, toneMapped: false }), parent); m.castShadow = m.receiveShadow = false; m.renderOrder = 5; const g = new THREE.Group(); parent.add(g); g.add(m); m.rotation.x = -Math.PI / 2; return { g, put(x, z, dx, dz, k = 1) { g.visible = k > 0.01; g.position.set(x, y, z); g.rotation.y = Math.atan2(-dz, dx); g.scale.setScalar(Math.max(0.01, k)); } }; }
/** an angle drawn on the paper round (x, z): from angle a to b (degrees, 0 = +x, 90 = +z) */
export function angleArc(parent, color, r = 0.8, w = 0.05, y = 0.018) { const N = 48, m = mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, toneMapped: false, transparent: true, depthWrite: false }), parent); m.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); const I = []; for (let i = 0; i < N; i++) I.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); m.geometry.setIndex(I); m.castShadow = m.receiveShadow = false; m.frustumCulled = false; m.renderOrder = 5;
  return { m, set(x, z, a, b, p = 1) { m.visible = p > 0.01; const P = m.geometry.attributes.position; for (let i = 0; i <= N; i++) { const f = lerp(a, a + (b - a) * p, i / N) * RAD, c = Math.cos(f), s = Math.sin(f); P.setXYZ(i * 2, x + c * (r - w / 2), y, z + s * (r - w / 2)); P.setXYZ(i * 2 + 1, x + c * (r + w / 2), y, z + s * (r + w / 2)); } P.needsUpdate = true; } }; }
/** big sharp letters that always face the camera: face(camera, 0..1) */
export function tagText(text, { h = 0.4, color = "#fff", edge = "#0b1118", bg = null } = {}) {
  const c = document.createElement("canvas"), g = c.getContext("2d"), F = "700 150px 'Segoe UI', system-ui, -apple-system, sans-serif"; g.font = F; const W = Math.ceil(g.measureText(text).width) + 70; c.width = W; c.height = 200; g.font = F; g.textAlign = "center"; g.textBaseline = "middle"; if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect ? g.roundRect(4, 4, W - 8, 192, 50) : g.rect(4, 4, W - 8, 192); g.fill(); } else { g.lineJoin = "round"; g.lineWidth = 26; g.strokeStyle = edge; g.strokeText(text, W / 2, 106); } g.fillStyle = color; g.fillText(text, W / 2, 106);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(h * W / 200, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = 20;
  return { m, face(cam, k = 1) { m.visible = k > 0.01; m.quaternion.copy(cam.quaternion); m.material.opacity = k; } };
}

const VS = "uniform mat4 uM; varying vec4 vU; varying vec2 vP; void main() { vU = uM * vec4(position, 1.); vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }";
const FS = "uniform sampler2D uT; varying vec4 vU; varying vec2 vP; void main() { vec3 c = texture2D(uT, vU.xy / vU.w).rgb; vec2 e = min(vP, 1. - vP); gl_FragColor = vec4(c * vec3(.80, .86, .86) + vec3(.010, .014, .016), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}";
const target = (S) => new THREE.WebGLRenderTarget(S.hq ? 1600 : 800, S.hq ? 900 : 450, { type: THREE.HalfFloatType, samples: S.hq ? 4 : 0 });
const BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
/** a real plane mirror (faces its own +z). Call update() at the end of frame() */
export function planeMirror(S, geo) {
  const rt = target(S), u = { uT: { value: rt.texture }, uM: { value: new THREE.Matrix4() } }, m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS })), vc = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), cl = new THREE.Vector4(), q = new THREE.Vector4(), n = V(0, 0, 1), p = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0), R = new THREE.Matrix4();
  return { m, update() {
    const cam = S.camera; cam.updateMatrixWorld(); m.updateWorldMatrix(true, false); p.setFromMatrixPosition(m.matrixWorld); R.extractRotation(m.matrixWorld); n.set(0, 0, 1).applyMatrix4(R); a.copy(p).sub(cam.position); if (!m.visible || a.dot(n) > 0) return; a.reflect(n).negate().add(p);
    R.extractRotation(cam.matrixWorld); b.set(0, 0, -1).applyMatrix4(R).add(cam.position); b.subVectors(p, b).reflect(n).negate().add(p); vc.position.copy(a); vc.up.set(0, 1, 0).applyMatrix4(R).reflect(n); vc.lookAt(b); vc.near = cam.near; vc.far = cam.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cam.projectionMatrix);
    u.uM.value.copy(BIAS).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse).multiply(m.matrixWorld);
    pl.setFromNormalAndCoplanarPoint(n, p).applyMatrix4(vc.matrixWorldInverse); cl.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const e = vc.projectionMatrix.elements; q.set((Math.sign(cl.x) + e[8]) / e[0], (Math.sign(cl.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cl.multiplyScalar(2 / cl.dot(q)); e[2] = cl.x; e[6] = cl.y; e[10] = cl.z + 1 - 0.003; e[14] = cl.w;
    m.visible = false; S.renderer.setRenderTarget(rt); S.renderer.clear(); S.renderer.render(S.scene, vc); S.renderer.setRenderTarget(null); m.visible = true;
  } };
}

// ------------------------------------------------------------------ the dark table: paper, mirror, protractor
function protractor() { // clear plastic, 0 in the middle (on the normal), as on a protractor for light rays
  const c = document.createElement("canvas"); c.width = 2048; c.height = 1024; const g = c.getContext("2d"), R = 1000; g.translate(1024, 0); g.fillStyle = "rgba(205,232,245,.30)"; g.beginPath(); g.arc(0, 0, R, 0, Math.PI); g.fill(); g.strokeStyle = "rgba(25,45,70,.95)"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R - 4, 0, Math.PI); g.stroke();
  for (let a = -90; a <= 90; a++) { const l = a % 10 === 0 ? 105 : a % 5 === 0 ? 70 : 42; g.save(); g.rotate(a * RAD); g.lineWidth = a % 10 === 0 ? 7 : 3.5; g.beginPath(); g.moveTo(0, R - 6); g.lineTo(0, R - l); g.stroke(); if (a % 30 === 0 && Math.abs(a) < 90) { g.fillStyle = "#14233a"; g.font = "700 120px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.fillText(String(Math.abs(a)), 0, R - 135); } g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = mesh(new THREE.PlaneGeometry(4.2, 2.1), new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: 0.15, clearcoat: 1, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.01, 1.05); m.castShadow = false; m.renderOrder = 2; return m;
}
function buildTable(S, scene) {
  const g = new THREE.Group(), T = { g }; scene.add(g); const B = bench(28, 11.5, "#6f4a30"); B.position.z = 0.6; g.add(B);
  const paper = mesh(new THREE.BoxGeometry(8.2, 0.008, 5.2), real("s8_6_paper", "#e9e8e2", { roughness: 0.95 }), g, 0, 0.004, 2.1); paper.castShadow = false;
  const W = 3.3, H = 1.25; mesh(rbx(W + 0.03, H + 0.03, 0.05, 0.008), std("#2c3338", { roughness: 0.5, metalness: 0.4 }), g, 0, H / 2 + 0.02, -0.032);
  T.mirror = planeMirror(S, new THREE.PlaneGeometry(W, H)); T.mirror.m.position.set(0, H / 2 + 0.02, 0.0); g.add(T.mirror.m);
  const edge = std("#b9e0dc", { roughness: 0.15, metalness: 0.2 }); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.018, H, 0.05), edge, g, s * W / 2, H / 2 + 0.02, -0.022); mesh(new THREE.BoxGeometry(W, 0.018, 0.05), edge, g, 0, H + 0.02, -0.022);
  const clay = real("s8_6_clay", "#8d6b45", { roughness: 0.85 }), q = rng(5); for (const s of [-1, 1]) { const G = sphere(0.27, 40, 28), p = G.attributes.position, o = q() * 9; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.10 * Math.sin(v.x * 11 + o) * Math.cos(v.z * 9 + o) + 0.06 * Math.sin(v.y * 16 + o); p.setXYZ(i, v.x * k, Math.max(-0.12, v.y * k * 0.75), v.z * k * 0.9); } G.computeVertexNormals(); mesh(G, clay, g, s * (W / 2 - 0.02), 0.125, -0.02); }
  T.pro = protractor(); g.add(T.pro);
  const dash = new THREE.Group(); T.dash = []; for (let k = 0; k < 13; k++) { const d = mesh(new THREE.PlaneGeometry(0.045, 0.14), new THREE.MeshBasicMaterial({ color: "#1b7f3b", toneMapped: false, side: THREE.DoubleSide }), dash, 0, 0.016, 0.12 + k * 0.245); d.rotation.x = -Math.PI / 2; d.castShadow = d.receiveShadow = false; d.renderOrder = 3; T.dash.push(d); } g.add(dash);
  const sq = new THREE.Shape(); sq.moveTo(0, 0); sq.lineTo(0.3, 0); sq.lineTo(0.3, 0.3); sq.lineTo(0, 0.3); const ho = new THREE.Path(); ho.moveTo(0, 0); ho.lineTo(0, 0.26); ho.lineTo(0.26, 0.26); ho.lineTo(0.26, 0); sq.holes.push(ho); T.sq = mesh(new THREE.ShapeGeometry(sq), new THREE.MeshBasicMaterial({ color: "#1b7f3b", toneMapped: false, side: THREE.DoubleSide }), g, 0, 0.017, 0.01); T.sq.rotation.x = Math.PI / 2; T.sq.castShadow = false;
  T.box = rayBox(); g.add(T.box.g); T.in = ray(g, "#fff3c4"); T.out = ray(g, "#fff3c4"); T.h1 = head(g, "#1668d8", 0.2); T.h2 = head(g, "#e2620c", 0.2); T.ai = angleArc(g, "#1668d8", 0.92, 0.07); T.ar = angleArc(g, "#e2620c", 0.92, 0.07); T.am = angleArc(g, "#b01f77", 0.92, 0.07);
  T.tx = {}; for (const a of [30, 40, 55, 65]) { T.tx["i" + a] = tagText(a + "°", { h: 0.52, color: "#bfe0ff", edge: "#0a2f66" }); T.tx["r" + a] = tagText(a + "°", { h: 0.52, color: "#ffe0bd", edge: "#7a2f00" }); } T.tx.m25 = tagText("25°", { h: 0.52, color: "#ffd3ee", edge: "#650c42" }); Object.values(T.tx).forEach((o) => g.add(o.m));
  T.bg = backdrop((c) => { radial(c, 480, 240, 640, [[0, "#1d2733"], [0.55, "#111922"], [1, "#070b10"]]); });
  return T;
}
const DIST = 3.15, dirIn = (i) => [-Math.sin(i * RAD), Math.cos(i * RAD)], dirOut = (i) => [Math.sin(i * RAD), Math.cos(i * RAD)];
function poseTable(S, T, i, o) { // i: angle of incidence in degrees, always measured from the normal
  const a = dirIn(i), b = dirOut(i), D = DIST, X = [a[0] * D, a[1] * D]; T.box.g.position.set(X[0], 0, X[1]); T.box.g.rotation.y = Math.atan2(a[1], -a[0]); T.box.on(o.on == null ? 1 : o.on);
  T.in.set([X, [0, 0]], o.in == null ? 1 : o.in); T.out.set([[0, 0], [b[0] * 4.0, b[1] * 4.0]], o.out || 0); T.h1.put(a[0] * 2.2, a[1] * 2.2, -a[0], -a[1], o.in == null ? 1 : seg(o.in, 0.5, 0.7)); T.h2.put(b[0] * 2.6, b[1] * 2.6, b[0], b[1], seg(o.out || 0, 0.5, 0.7));
  T.dash.forEach((d, k) => { d.visible = (o.n || 0) * 13.5 > k + 0.4; }); T.sq.visible = !!o.sq; T.pro.visible = (o.pro || 0) > 0.01; T.pro.material.opacity = o.pro || 0;
  T.ai.set(0, 0, 90, 90 + i, o.ai || 0); T.ar.set(0, 0, 90, 90 - i, o.ar || 0); T.am.set(0, 0, 180, 90 + i, o.am || 0); for (const [k, t] of Object.entries(T.tx)) { const w = k === "m25" ? (o.am || 0) : k === "i" + i ? (o.ai || 0) : k === "r" + i ? (o.ar || 0) : 0, f = (k[0] === "m" ? 180 - 12.5 : k[0] === "i" ? 90 + i / 2 : 90 - i / 2) * RAD, r = k[0] === "m" ? 2.12 : i < 35 ? 1.55 : 1.42; t.m.position.set(Math.cos(f) * r, 0.12, Math.sin(f) * r); t.face(S.camera, seg(w, 0.6, 1)); }
}

// ------------------------------------------------------------------ the garden: a wall, a bird box and a periscope with one side open
const PX = -1.75, LOWY = 1.0, H = 2.35, TOPY = LOWY + H, TW = 0.78, BIRD = V(3.35, TOPY - 0.42, 0);
function birdBox() {
  const g = new THREE.Group(), w = real("wood", "#b98a58", { roughness: 0.7 }), roof = real("wood", "#7a4b34", { roughness: 0.7 }), dk = std("#120c08", { roughness: 1 });
  const s = new THREE.Shape(); s.moveTo(-0.36, 0); s.lineTo(0.36, 0); s.lineTo(0.36, 0.72); s.lineTo(0, 1.05); s.lineTo(-0.36, 0.72); const h = new THREE.Path(); h.absarc(0, 0.56, 0.135, 0, 6.283, false); s.holes.push(h);
  mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false, curveSegments: 30 }), w, g, 0, 0, 0.3); const s2 = new THREE.Shape(); s2.moveTo(-0.36, 0); s2.lineTo(0.36, 0); s2.lineTo(0.36, 0.72); s2.lineTo(0, 1.05); s2.lineTo(-0.36, 0.72); mesh(new THREE.ExtrudeGeometry(s2, { depth: 0.5, bevelEnabled: false }), w, g, 0, 0, -0.24); mesh(cyl(0.14, 0.14, 0.02), dk, g, 0, 0.56, 0.27).rotation.x = Math.PI / 2;
  const a = Math.atan2(0.33, 0.36), L = 0.62; for (const k of [-1, 1]) { const r = mesh(rbx(L, 0.05, 0.82, 0.012), roof, g, k * 0.225, 0.895, 0.06); r.rotation.z = -k * a; }
  const p = mesh(cyl(0.028, 0.028, 0.24, 16), w, g, 0, 0.3, 0.45); p.rotation.x = Math.PI / 2; mesh(rbx(0.86, 0.05, 0.72, 0.012), w, g, 0, -0.025, 0.04); mesh(cyl(0.06, 0.07, 4, 20), real("wood", "#6d5138", { roughness: 0.85 }), g, 0, -2.05, 0); return g;
}
function buildGarden(S, scene) {
  const g = new THREE.Group(), G = { g }; scene.add(g); const q = rng(31), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  const lawn = mesh(new THREE.PlaneGeometry(40, 26), real("s8_6_turf", "#4f7a32", { roughness: 1 }), g, 0, 0, -7); lawn.rotation.x = -Math.PI / 2; const n = S.hq ? 9000 : 4000, bl = new THREE.ConeGeometry(0.018, 0.2, 3, 1).translate(0, 0.085, 0), gr = new THREE.InstancedMesh(bl, std("#5f9138", { roughness: 0.8 }), n), col = new THREE.Color(); for (let k = 0; k < n; k++) { const d = q(), x = (q() - 0.5) * 16, z = 2.6 - d * 9; E.set((q() - 0.5) * 0.7, q() * 6, (q() - 0.5) * 0.7); M.compose(V(x, 0, z), Q.setFromEuler(E), V(1, 0.6 + 0.8 * q(), 1)); gr.setMatrixAt(k, M); gr.setColorAt(k, col.setRGB(0.75 + 0.5 * q(), 0.8 + 0.35 * q(), 0.6 + 0.4 * q())); } gr.receiveShadow = true; g.add(gr);
  // brick wall seen from its end, running away from us
  const br = [], rows = 12, bh = 0.185; for (let r = 0; r < rows; r++) for (let k = 0; k < 14; k++) for (const s of [-1, 1]) br.push([s * 0.1, r * (bh + 0.022) + bh / 2, 0.42 - k * 0.47 - (r % 2) * 0.235, 1]); const brick = new THREE.InstancedMesh(new THREE.ExtrudeGeometry(new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map((p) => new THREE.Vector2(p[0] * 0.083, p[1] * (bh / 2 - 0.012)))), { depth: 0.421, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }).translate(0, 0, -0.2105), real("s8_6_brick", "#a4523a", { roughness: 0.92 }), br.length); br.forEach(([x, y, z], k) => { M.makeTranslation(x, y, z); brick.setMatrixAt(k, M); }); brick.castShadow = brick.receiveShadow = true; g.add(brick); for (let r = 1; r < rows; r += 2) for (const s of [-1, 1]) mesh(rbx(0.19, bh, 0.2, 0.012), brick.material, g, s * 0.1, r * (bh + 0.022) + bh / 2, 0.542); const wh = rows * (bh + 0.022); mesh(new THREE.BoxGeometry(0.36, wh - 0.02, 6.4), std("#a49a8c", { roughness: 1 }), g, 0, wh / 2 - 0.01, -2.62); mesh(rbx(0.62, 0.1, 6.9, 0.02), std("#b3aa9b", { roughness: 0.95 }), g, 0, wh + 0.05, -2.75);
  const bb = birdBox(); bb.position.copy(BIRD); bb.rotation.y = -Math.PI / 2 + 0.25; g.add(bb);
  // periscope: painted wood tube; its near side is taken away so we can look in
  const P = new THREE.Group(); G.peri = P; g.add(P); const skin = std("#2d5f8c", { roughness: 0.4, side: THREE.DoubleSide }), inn = std("#1b1d21", { roughness: 0.95, side: THREE.DoubleSide }), t = 0.045, w = TW, yb = LOWY - w / 2, yt = TOPY + w / 2, slab = (sx, sy, sz, x, y, z, m = skin) => mesh(rbx(sx, sy, sz, 0.008), m, P, x, y, z);
  slab(w + 2 * t, yt - yb + 2 * t, t, PX, (yt + yb) / 2, -w / 2 - t / 2); mesh(new THREE.PlaneGeometry(w, yt - yb), inn, P, PX, (yt + yb) / 2, -w / 2 + 0.003); slab(t, yt - yb - w, w, PX - w / 2 - t / 2, (yt + yb) / 2 + w / 2, 0); slab(t, yt - yb - w, w, PX + w / 2 + t / 2, (yt + yb) / 2 - w / 2, 0); slab(w + 2 * t, t, w, PX, yt + t / 2, 0); slab(w + 2 * t, t, w, PX, yb - t / 2, 0);
  mesh(cyl(0.05, 0.05, yb, 20), std("#5a6068", { metalness: 0.8, roughness: 0.35 }), P, PX, yb / 2, 0); mesh(cyl(0.34, 0.38, 0.07, 40), std("#5a6068", { metalness: 0.7, roughness: 0.4 }), P, PX, 0.05, 0);
  const ml = w * Math.SQRT2 * 0.98; const back = std("#9aa3a8", { roughness: 0.4, metalness: 0.5 }), mt = mesh(new THREE.BoxGeometry(ml, 0.03, w), back, P, PX, TOPY, 0); mt.rotation.z = Math.PI / 4; mt.position.add(V(-0.012, 0.012, 0)); const mb = mesh(new THREE.BoxGeometry(ml, 0.03, w), back, P, PX, LOWY, 0); mb.rotation.z = Math.PI / 4; mb.position.add(V(0.012, -0.012, 0));
  const shine = new THREE.MeshPhysicalMaterial({ color: "#dfeaf0", metalness: 1, roughness: 0.05, envMapIntensity: 1.4 }), ft = mesh(new THREE.PlaneGeometry(ml, w), shine, P, PX + 0.004, TOPY - 0.004, 0); ft.rotation.set(Math.PI / 2, Math.PI / 4, 0, "ZXY"); ft.quaternion.setFromUnitVectors(V(0, 0, 1), V(1, -1, 0).normalize()); // faces the wall and down
  // lower mirror: two parallel mirrors together move the view up and back, so its picture is drawn from the moved camera
  const rt = target(S), u = { uT: { value: rt.texture }, uM: { value: new THREE.Matrix4() } }, low = new THREE.Mesh(new THREE.PlaneGeometry(ml, w), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS })); low.position.set(PX - 0.004, LOWY + 0.004, 0); { const X = V(1, 1, 0).normalize(), Z = V(-1, 1, 0).normalize(), Y = new THREE.Vector3().crossVectors(Z, X); low.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); } P.add(low);
  const tun = G.tun = new THREE.Group(); g.add(tun); for (const [sy, sz, y, z] of [[0.02, w, w / 2, 0], [0.02, w, -w / 2, 0], [w, 0.02, 0, w / 2], [w, 0.02, 0, -w / 2]]) mesh(new THREE.BoxGeometry(H + w, sy, sz), inn, tun, PX - H / 2 - w / 2, TOPY + y, z).castShadow = false;
  const vc = new THREE.PerspectiveCamera(); G.update = () => { const cam = S.camera; cam.updateMatrixWorld(); vc.position.copy(cam.position).add(V(-H, H, 0)); vc.quaternion.copy(cam.quaternion); vc.near = cam.near; vc.far = cam.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cam.projectionMatrix); low.updateWorldMatrix(true, false); u.uM.value.copy(BIAS).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(low.matrixWorld); const rv = G.rays.visible; P.visible = false; tun.visible = true; G.rays.visible = false; S.renderer.setRenderTarget(rt); S.renderer.clear(); S.renderer.render(scene, vc); S.renderer.setRenderTarget(null); P.visible = true; tun.visible = false; G.rays.visible = rv; };
  // the light: a glowing line from the bird box, over the wall, down and out
  const R = G.rays = new THREE.Group(); g.add(R); const mat = new THREE.MeshBasicMaterial({ color: "#ffd21f", toneMapped: false }), pts = [V(BIRD.x - 0.42, TOPY, 0), V(PX, TOPY, 0), V(PX, LOWY, 0), V(PX - 2.3, LOWY, 0)], L = [], hd = []; pts.slice(1).forEach((b, k) => { const a = pts[k], d = b.clone().sub(a), l = d.length(), m = mesh(cyl(0.022, 0.022, 1, 12).translate(0, 0.5, 0), mat, R); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = m.receiveShadow = false; L.push([m, l]); const c = mesh(new THREE.ConeGeometry(0.085, 0.24, 20), mat, R); c.position.copy(a).addScaledVector(d, l * 0.55); c.quaternion.copy(m.quaternion); c.castShadow = c.receiveShadow = false; hd.push(c); });
  G.light = (p) => { let s = p * L.reduce((a, x) => a + x[1], 0); L.forEach(([m, l], k) => { const f = clamp(s / l); m.visible = f > 0.001; m.scale.set(1, Math.max(0.001, f * l), 1); hd[k].visible = f > 0.6; s -= l; }); };
  G.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#7fb4de"); l.addColorStop(0.55, "#cfe5f0"); l.addColorStop(0.62, "#a9c592"); l.addColorStop(1, "#6f9950"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const r = rng(4); for (let k = 0; k < 46; k++) { c.fillStyle = ["rgba(62,104,52,.75)", "rgba(84,128,60,.7)", "rgba(48,88,50,.75)"][k % 3]; c.beginPath(); c.arc(k * 22 - 10, 325 - 45 * r(), 26 + 34 * r(), 0, 7); c.fill(); } }); return G;
}

const TOP = [[0.0, 6.9, 7.0], [0, 0, 1.3]], EYE = [[PX - 1.55, LOWY + 0.02, 0.02], [PX, LOWY + 0.01, 0]];
export default {
  id: "s8-6-1", book: "s8", sec: "6.1", title: { en: "Where will the light go?", vi: "Ánh sáng sẽ đi đâu?" },
  scenes: [
    { name: "Question", dur: 9, en: "Light is travelling towards a plane mirror. Can you guess where it will go next?", vi: "Tia sáng đi tới gương phẳng. Em đoán xem sau đó nó đi hướng nào?", caps: [[0.8, 9, "Light hits a <b>plane mirror</b>."], [4.6, 9, "Where will it go?"]],
      cam: [[0, [-5.2, 3.6, 8.2], [-0.8, 0.1, 1.6]], [5.5, [-2.8, 4.6, 8.4], [-0.4, 0, 1.6]], [9, [-1.9, 5.0, 8.2], [-0.3, 0, 1.55]]] },
    { name: "Normal", dur: 12, flow: true, en: "The normal is a dashed line, perpendicular to the mirror. We draw it where the incident ray hits the mirror.", vi: "Pháp tuyến là đường vuông góc với gương, vẽ tại chỗ tia tới chạm gương. Người ta vẽ nó bằng nét đứt.", caps: [[0.8, 5.2, "This is the <b class='lo'>incident ray</b>."], [5.6, 12, "The <b>normal</b> is <b>perpendicular</b> to the mirror."]],
      cam: [[0, [-1.9, 5.0, 8.2], [-0.3, 0, 1.55]], [5.4, ...TOP], [12, [0.6, 6.8, 6.9], [0, 0, 1.3]]] },
    { name: "Law", dur: 14, stack: true, en: "We measure the angle of incidence and the angle of reflection from the normal, not from the surface of the mirror.", vi: "Góc tới và góc phản xạ đều đo từ pháp tuyến, không đo từ mặt gương.", caps: [[1.0, 14, "<b class='lo'>Angle of incidence</b>: 40°"], [7.6, 14, "<b class='hi'>Angle of reflection</b>: 40°"]],
      cam: [[0, ...TOP], [14, [0.0, 7.1, 6.5], [0, 0, 1.3]]] },
    { name: "Always", dur: 12, en: "Change the angle of incidence, and the angle of reflection changes too. The two angles are always equal.", vi: "Đổi góc tới thì góc phản xạ đổi theo và luôn bằng nhau. Đó là định luật phản xạ ánh sáng.", caps: [[0.8, 12, "<b>Law of reflection</b>: the two angles are <b>equal</b>."]],
      cam: [[0, [1.6, 6.2, 7.6], [0, 0, 1.35]], [5.9, [1.0, 6.4, 7.4], [0, 0, 1.35]], [5.91, [-1.4, 6.4, 7.4], [-0.15, 0, 1.3]], [12, [-0.8, 6.6, 7.2], [-0.1, 0, 1.3]]] },
    { name: "Periscope", dur: 15, flow: true, en: "A periscope has two sloping plane mirrors. The light reflects twice, so you can see over the top of the wall.", vi: "Kính tiềm vọng có hai gương phẳng đặt nghiêng. Ánh sáng phản xạ hai lần nên em nhìn được qua bức tường.", caps: [[0.8, 8.6, "A <b>periscope</b>: two mirrors, two <b>reflections</b>."], [9.2, 15, "Now you see over the wall!"]],
      cam: [[0, [-0.6, 2.7, 9.4], [0.45, 1.95, 0]], [8.8, [-1.0, 2.5, 8.8], [0.35, 2.0, 0]], [8.81, [PX - 3.4, LOWY + 0.5, 1.5], [PX, LOWY + 0.25, 0]], [11.8, ...EYE], [15, [PX - 1.45, LOWY + 0.02, 0.02], [PX, LOWY + 0.01, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Be careful! The 25 degrees is measured from the mirror. What is the angle of reflection?", ans: "65 degrees, measured from the normal!", vi: "Cẩn thận: 25° ở đây đo từ mặt gương, không phải từ pháp tuyến.", caps: [[0.6, 10, "Ray to mirror: 25°."], [2.4, 10, "What is the <b>angle of reflection</b>?"], [10.5, 14, "<b class='big'>65°</b>"], [11.2, 14, "from the normal: 90° − 25°"]],
      cam: [[0, [-0.7, 6.4, 7.2], [-0.3, 0, 1.2]], [10, [0.0, 6.6, 7.0], [-0.2, 0, 1.2]], [10.01, ...TOP], [14, [0.0, 7.1, 6.6], [0, 0, 1.3]]] }
  ],
  async build(S) {
    const { scene } = S, T = buildTable(S, scene), G = buildGarden(S, scene), key0 = S.key.position.clone(), kc = S.key.shadow.camera;
    return function frame(k, t) {
      const gd = k === 4; T.g.visible = !gd; G.g.visible = gd; G.tun.visible = false; scene.background = gd ? G.bg : T.bg;
      if (gd) { S.key.position.set(-5, 8, 7); S.key.color.set("#fff0d8"); S.key.intensity = 3.0; S.hemi.intensity = 1.0; S.rim.intensity = 0.7; S.fill.intensity = 0.7; scene.environmentIntensity = 0.6; kc.updateProjectionMatrix(); G.rays.visible = t < 8.8; G.light(lin(t, 2.0, 7.2)); G.update(); return; }
      S.key.position.copy(key0); S.key.color.set("#c4d6ff"); S.key.intensity = 0.42; S.hemi.intensity = 0.17; S.rim.intensity = 0.75; S.fill.intensity = 0.12; scene.environmentIntensity = 0.3;
      if (k === 0) poseTable(S, T, 40, { on: seg(t, 2.0, 2.3), in: lin(t, 2.3, 5.0) });
      else if (k === 1) poseTable(S, T, 40, { n: lin(t, 6.0, 8.2), sq: t > 8.6 });
      else if (k === 2) poseTable(S, T, 40, { n: 1, pro: 0.95 * seg(t, 0.6, 1.8), ai: seg(t, 2.0, 4.2), out: lin(t, 5.0, 7.0), ar: seg(t, 7.8, 10.0) });
      else if (k === 3) { const b = t >= 5.91, q = b ? t - 5.91 : t; poseTable(S, T, b ? 55 : 30, { n: 1, pro: 0.95, on: seg(q, 0.3, 0.6), in: lin(q, 0.6, 1.4), out: lin(q, 1.4, 2.4), ai: seg(q, 1.6, 2.8), ar: seg(q, 2.6, 3.8) }); }
      else if (t < 10) poseTable(S, T, 65, { am: seg(t, 0.8, 2.0) });
      else poseTable(S, T, 65, { am: 1, n: 1, pro: 0.95, out: lin(t, 10.2, 11.2), ai: seg(t, 10.5, 11.6), ar: seg(t, 11.0, 12.2) });
      T.mirror.update();
    };
  }
};

// Film "How does a virus make copies?" - Science 7, topic 4.2 Viruses: what a flu virus is made of, and how a living cell copies it.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, mesh, sphere, cyl, std, backdrop, radial, dots, LOOKS } from "./core.js";
import { tag } from "./s8-1-1.js";
import { sweep, joinGeo } from "./s7-1-3.js";
import { houses, tree } from "./s8-3-3.js";

LOOKS.s742coat = `float n = vn(q * 5.), s = vn(q * 17.), t = vn(q * 36.); hgt = .020 * s + .008 * t; tint = vec3(.72 + .28 * n) * (.72 + .42 * s) * (.9 + .16 * t);`;
LOOKS.s742peg = `float n = vn(q * 22.); hgt = .012 * n; tint = vec3(.78 + .4 * n);`;
LOOKS.s742skin = `float n = vn(q * 3.), s = vn(q * 15.); hgt = .02 * s + .02 * n; tint = vec3(.82 + .24 * n) * (.90 + .16 * s);`;
LOOKS.s742nuc = `float n = vn(q * 3.2), s = vn(q * 11.); hgt = .04 * n + .02 * s; tint = vec3(.70 + .35 * n) * (.88 + .22 * s);`;
LOOKS.s742felt = `float a = vn(q * vec3(90., 260., 90.)), b = vn(q * vec3(240., 80., 240.)), n = vn(q * 28.); hgt = .0009 * a + .0009 * b; tint = vec3(.80 + .16 * a + .14 * b) * (.92 + .14 * n);`;
LOOKS.s742metal = `float s = vn(vec3(q.x * 1.2, q.y * 30., q.z * 30.)), n = vn(q * 2.); hgt = .012 * s + .02 * n; tint = vec3(.86 + .2 * s);`;

const M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler(), Y = V(0, 1, 0), Z = V(0, 0, 1), col = new THREE.Color(), v2 = (a) => a.map((p) => new THREE.Vector2(...p));
const bare = (G, c) => { G.deleteAttribute("uv"); if (c) { const n = G.attributes.position.count, a = new Float32Array(n * 3); col.set(c); for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3); G.setAttribute("color", new THREE.BufferAttribute(a, 3)); } return G; };

// ------------------------------------------------------------------ one flu virus of radius 1, with a part that can be taken off
const P0 = 0.72, PW = Math.PI - 2 * 0.72, TEAL = "#4d9a9c", CORAL = "#e2574a", GOLD = "#f0bd3c";
/** peg standing on the coat, 0.27 high: three lobes on a stalk, or a flat cap */
function pegGeo(cap, lo, colours) {
  const s = (r, x, y, z, a = 1, b = 1, c = 1) => { const G = new THREE.SphereGeometry(r, lo ? 7 : 12, lo ? 5 : 9); G.scale(a, b, c); G.translate(x, y, z); return bare(G, colours && (cap ? GOLD : CORAL)); }, st = new THREE.CylinderGeometry(cap ? 0.016 : 0.032, cap ? 0.02 : 0.026, 0.2, lo ? 5 : 9, 1); st.translate(0, 0.08, 0); const L = [bare(st, colours && (cap ? GOLD : CORAL))];
  if (cap) L.push(s(0.075, 0, 0.21, 0, 1, 0.55, 1)); else for (let k = 0; k < 3; k++) { const a = k * 2.094; L.push(s(0.05, Math.cos(a) * 0.036, 0.2, Math.sin(a) * 0.036, 1, 1.5, 1)); } return joinGeo(L);
}
const spots = (n) => Array.from({ length: n }, (_, k) => { const y = 1 - (k + 0.5) / n * 2, r = Math.sqrt(1 - y * y), a = k * 2.399963 + 0.3 * Math.sin(k * 7); return V(Math.cos(a) * r, y + 0.03 * Math.sin(k * 5), Math.sin(a) * r).normalize(); });
const VIR = {};
function virusParts() {
  VIR.coat = real("s742coat", TEAL, { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }); VIR.inner = real("s742coat", "#2f6a70", { roughness: 0.6, side: THREE.DoubleSide }); VIR.edge = real("s742coat", "#a9dcd6", { roughness: 0.45, side: THREE.DoubleSide });
  VIR.peg = [real("s742peg", CORAL, { roughness: 0.32, clearcoat: 0.5 }), real("s742peg", GOLD, { roughness: 0.35, clearcoat: 0.5 })]; VIR.pg = [pegGeo(false), pegGeo(true)]; VIR.shell = [[P0, PW], [P0 + PW, Math.PI * 2 - PW]].map(([a, w]) => [new THREE.SphereGeometry(1, 80, 60, a, w), new THREE.SphereGeometry(0.86, 60, 40, a, w)]);
  const wall = (f) => { const pos = [], idx = []; for (let i = 0; i <= 50; i++) { const e = (i / 50 - 0.5) * Math.PI; for (const r of [0.86, 1]) pos.push(-Math.cos(f) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(f) * Math.cos(e) * r); } for (let i = 0; i < 50; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2); const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G; }; VIR.walls = [wall(P0), wall(P0 + PW)];
  // an RNA thread: a coil with small beads
  const hx = (u) => V(Math.cos(u * 34) * 0.085, (u - 0.5) * 1.0, Math.sin(u * 34) * 0.085), L = [bare(sweep(hx, (u) => { const w = 0.030 * Math.min(1, Math.sin(Math.PI * clamp(u)) * 8 + 0.05); return [w, w]; }, 150, 7, Y))]; for (let k = 0; k < 40; k++) { const G = new THREE.SphereGeometry(0.043, 8, 6), p = hx((k + 0.5) / 40); G.translate(p.x, p.y, p.z); L.push(bare(G)); } VIR.rna = joinGeo(L); VIR.rm = new THREE.MeshPhysicalMaterial({ color: "#ffa01f", emissive: "#b34a00", emissiveIntensity: 0.4, roughness: 0.3, clearcoat: 0.6 });
}
const RN = [[0, 0, 0, 1.45], [0.44, 0, 0.1, 1.2], [0.27, 0, 0.42, 1.1], [-0.16, 0, 0.46, 1.15], [-0.45, 0, 0.16, 1.2], [-0.4, 0, -0.26, 1.1], [0.02, 0, -0.48, 1.15], [0.36, 0, -0.34, 1.1]];
/** { g, lid, body, rna }: lid is the piece that can be moved away */
function makeVirus(parent) {
  const g = new THREE.Group(), lid = new THREE.Group(), body = new THREE.Group(), rna = new THREE.Group(); g.add(lid, body, rna); parent.add(g); [lid, body].forEach((p, i) => { mesh(VIR.shell[i][0], VIR.coat, p); mesh(VIR.shell[i][1], VIR.inner, p); VIR.walls.forEach((w) => mesh(w, VIR.edge, p)); });
  const all = spots(150), on = (n) => { const f = Math.atan2(n.z, -n.x); return f > P0 && f < P0 + PW ? 0 : 1; }; [lid, body].forEach((p, i) => [0, 1].forEach((c) => { const L = all.filter((n, k) => on(n) === i && (k % 6 === 3 ? 1 : 0) === c), m = new THREE.InstancedMesh(VIR.pg[c], VIR.peg[c], L.length); L.forEach((n, k) => { M4.compose(n.clone().multiplyScalar(0.985), QA.setFromUnitVectors(Y, n), S3.set(1, 1, 1)); m.setMatrixAt(k, M4); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; p.add(m); }));
  RN.forEach(([x, y, z, l]) => { const r = mesh(VIR.rna, VIR.rm, rna, x, y, z); r.scale.set(1, l, 1); r.rotation.y = x * 9 + z * 5; }); return { g, lid, body, rna };
}
/** many small viruses in one mesh */
function manyVirus(n, parent) {
  const L = [bare(new THREE.SphereGeometry(1, 22, 16), TEAL)]; spots(64).forEach((p, k) => { const G = pegGeo(k % 6 === 3, true, true); M4.compose(p.clone().multiplyScalar(0.98), QA.setFromUnitVectors(Y, p), S3.set(1.25, 1, 1.25)); G.applyMatrix4(M4); L.push(G); });
  const m = new THREE.InstancedMesh(VIR.low || (VIR.low = joinGeo(L)), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.4 }), n); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; parent.add(m); return { m, set(k, p, s, a, b) { M4.compose(p, QA.setFromEuler(E3.set(a, b, 0)), S3.set(s, s, s)); m.setMatrixAt(k, M4); }, done() { m.instanceMatrix.needsUpdate = true; } };
}

// ------------------------------------------------------------------ how small: a tennis ball in front of a house (1 unit = 0.34 m)
const sz = {};
function buildSize(scene) {
  const g = sz.g = new THREE.Group(); scene.add(g); const G = new THREE.PlaneGeometry(200, 120); G.rotateX(-Math.PI / 2); mesh(G, real("s33-pave", "#cfc6b6", { roughness: 0.9 }), g, 0, 0, -40);
  const b = sz.ball = new THREE.Group(); g.add(b); b.position.set(-0.05, 0.1, 0); b.rotation.set(0.5, 0.5, 0.3); mesh(sphere(0.098, 90, 64), real("s742felt", "#d3e52f", { roughness: 1, sheen: 1, sheenColor: "#f4ff9a", sheenRoughness: 0.6 }), b); const c = (u) => { const t = u * Math.PI * 2, A = 0.75, B = 0.25; return V(A * Math.cos(t) + B * Math.cos(3 * t), A * Math.sin(t) - B * Math.sin(3 * t), 2 * Math.sqrt(A * B) * Math.sin(2 * t)).multiplyScalar(0.0972); };
  const pos = [], idx = [], n = 260; for (let i = 0; i <= n; i++) { const p = c(i / n), t = c((i + 0.5) / n).sub(c((i - 0.5) / n)).normalize(), s = V(0, 0, 0).crossVectors(p.clone().normalize(), t); for (const w of [-1, -0.5, 0, 0.5, 1]) { const q = p.clone().addScaledVector(s, w * 0.0052).normalize().multiplyScalar(0.0983 + 0.0006 * (1 - w * w)); pos.push(q.x, q.y, q.z); } } for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j; idx.push(a, a + 5, a + 6, a, a + 6, a + 1); } const SG = new THREE.BufferGeometry(); SG.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); SG.setIndex(idx); SG.computeVertexNormals(); mesh(SG, std("#f4f5ee", { roughness: 0.8, side: THREE.DoubleSide }), b);
  const h = new THREE.Group(); h.rotation.y = -Math.PI / 2; h.scale.setScalar(20); h.position.set(-10, 0, -64); g.add(h); houses(h, [["#e9d8b0", 1.0, 0.8]], 5); [[-20, -60, 12, 3], [17, -61, 13, 5], [28, -66, 15, 8], [-32, -67, 15, 6]].forEach(([x, z, s, q]) => tree(g, x, z, s, q));
}

// ------------------------------------------------------------------ the surface of a cell, cut open: the virus sticks and goes in
const sk = {}, SR = 1.36, NR = 96, NA = 60, NB = 560;
/** the line of the membrane from the middle outwards; yc = height of the virus */
function wrap(yc) {
  const al = clamp((1.42 - yc) / 2.9) * 2.86, p = []; for (let i = 0; i <= 40; i++) { const a = al * i / 40; p.push([SR * Math.sin(a), yc - SR * Math.cos(a)]); } if (al < 0.001) p.forEach((q, i) => { q[0] = i * 0.02; q[1] = 0; });
  const E = p[40], F = [Math.max(E[0], 0.5) + 2.0, 0], T = [Math.cos(al) * 1.9, Math.sin(al) * 1.9], U = [2.0, 0]; for (let i = 1; i <= 36; i++) { const u = i / 36, a = 2 * u ** 3 - 3 * u * u + 1, b = u ** 3 - 2 * u * u + u, c = -2 * u ** 3 + 3 * u * u, d = u ** 3 - u * u; p.push([0, 1].map((k) => a * E[k] + b * T[k] + c * F[k] + d * U[k])); } for (let i = 1; i <= 19; i++) p.push([F[0] + (11.5 - F[0]) * i / 19, 0]); return p;
}
const dip = (d) => Array.from({ length: NR }, (_, i) => { const r = 11.5 * (i / (NR - 1)) ** 1.6; return [r, -d * Math.exp(-r * r / 0.5)]; });
function buildSkin(scene) {
  const g = sk.g = new THREE.Group(); scene.add(g); const pos = new Float32Array(NR * NA * 3), idx = []; for (let i = 0; i < NR - 1; i++) for (let j = 0; j < NA - 1; j++) { const a = i * NA + j; idx.push(a, a + NA, a + NA + 1, a, a + NA + 1, a + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(pos, 3)); G.setIndex(idx);
  const sm = real("s742skin", "#e59a86", { roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, side: THREE.DoubleSide }); sk.s = mesh(G, sm, g); sk.s.frustumCulled = false; sk.ves = mesh(new THREE.SphereGeometry(SR, 50, 40, Math.PI, Math.PI), sm, g);
  sk.b = new THREE.InstancedMesh(sphere(0.062, 12, 9), new THREE.MeshPhysicalMaterial({ color: "#ffd2b8", roughness: 0.3, clearcoat: 0.6 }), NB); sk.b.frustumCulled = false; g.add(sk.b); sk.v = makeVirus(g); sk.more = manyVirus(4, g); sk.mp = [[-6.2, 1.28, -4.0], [4.9, 1.28, -5.5], [-3.6, 5.2, -5], [6.5, 4.4, -6]];
  // inside the cell
  const wl = new THREE.PlaneGeometry(60, 16); mesh(wl, new THREE.MeshBasicMaterial({ color: "#6b2b36" }), g, 0, -8.1, -11.6); const nm = real("s742nuc", "#7d4fb0", { roughness: 0.5, clearcoat: 0.3 }); mesh(sphere(4.2, 60, 44), nm, g, 6.4, -7.0, -6.5); const mm = real("s742peg", "#e08a3a", { roughness: 0.45, clearcoat: 0.3 }); [[-4.4, -2.6, -3.4, 0.5], [-6.6, -3.8, -5, 1.2], [3.6, -1.7, -4.4, -0.4], [-2.8, -4.4, -5.5, 0.1], [2.4, -4.1, -3.6, 0.9]].forEach(([x, y, z, r]) => { mesh(new THREE.CapsuleGeometry(0.42, 1.3, 10, 24), mm, g, x, y, z).rotation.set(0.3, r, 1.2 + r); });
  const R = rng(5), d = dots(150, 0.05, std("#d98a92", { roughness: 0.6 })); for (let k = 0; k < 150; k++) d.set(k, V((R() - 0.5) * 16, -1.2 - R() * 5, -1 - R() * 6), 0.6 + R()); d.done(); g.add(d.mesh);
}
function poseSkin(yc, inside, x, tilt) {
  const L = inside > 0 ? dip(1.1 * (1 - inside)) : wrap(yc), P = sk.s.geometry.attributes.position; for (let i = 0; i < NR; i++) { const [r, y] = L[i]; for (let j = 0; j < NA; j++) { const a = Math.PI + j / (NA - 1) * Math.PI; P.setXYZ(i * NA + j, Math.cos(a) * r, y + 0.10 * smooth(1.5, 5, r) * Math.sin(r * 1.3 + a * 3), Math.sin(a) * r); } } P.needsUpdate = true; sk.s.geometry.computeVertexNormals(); sk.ves.visible = inside > 0; sk.ves.position.set(0, yc, 0);
  // two rows of beads show the cut edge
  let n = 0; const row = (pts) => { for (const o of [0.075, -0.075]) { let acc = 0; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay); if (l < 1e-5) continue; while (acc <= l && n < NB) { const u = acc / l; M4.makeTranslation(lerp(ax, bx, u) - (by - ay) / l * o, lerp(ay, by, u) + (bx - ax) / l * o, 0.02); sk.b.setMatrixAt(n++, M4); acc += 0.118; } acc -= l; } } }, lift = (s) => L.filter((p) => p[0] < 6.6).map(([r, y]) => [s * r, y + 0.10 * smooth(1.5, 5, r) * Math.sin(r * 1.3 + (s < 0 ? Math.PI : 2 * Math.PI) * 3)]);
  row(lift(1)); row(lift(-1).reverse()); if (inside > 0) row(Array.from({ length: 61 }, (_, i) => [Math.cos(i / 60 * Math.PI * 2) * SR, yc + Math.sin(i / 60 * Math.PI * 2) * SR])); sk.b.count = n; sk.b.instanceMatrix.needsUpdate = true; sk.v.g.position.set(x, yc, 0); sk.v.g.rotation.set(tilt, tilt * 1.6, tilt * 0.7);
}

// ------------------------------------------------------------------ inside the cell: RNA is copied, new viruses, the cell bursts
const ce = { tear: { value: 0 } }, NV = 46, NT = 64;
function buildCell(scene, hq) {
  const g = ce.g = new THREE.Group(); scene.add(g); const m = new THREE.MeshPhysicalMaterial({ color: "#ef9d8c", roughness: 0.35, clearcoat: 0.6, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => { s.uniforms.uTear = ce.tear; s.vertexShader = "varying vec3 vP;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vP = position;"); s.fragmentShader = "uniform float uTear; varying vec3 vP;\n float hh(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\n float nn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); float r = 0.; for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, (k >> 2) & 1), w = mix(1. - f, f, o); r += w.x * w.y * w.z * hh(i + o); } return r; }\n" + s.fragmentShader.replace("#include <opaque_fragment>", "float tn = nn(vP * .62 + 3.), ed = tn - uTear; if (ed < 0.) discard; float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.7); outgoingLight += vec3(1., .55, .35) * smoothstep(.05, .0, ed) * step(.001, uTear); diffuseColor.a = clamp(.16 + .8 * fr + smoothstep(.05, .0, ed) * step(.001, uTear), 0., .95);\n#include <opaque_fragment>"); };
  m.customProgramCacheKey = () => "s742-cell"; ce.skin = mesh(new THREE.SphereGeometry(5, 96, 64), m, g); ce.skin.renderOrder = 8; ce.skin.castShadow = ce.skin.receiveShadow = false; ce.nuc = mesh(sphere(1.55, 60, 44), real("s742nuc", "#7d4fb0", { roughness: 0.5, clearcoat: 0.3 }), g, -2.9, -0.2, -0.9);
  const R = rng(19), mm = real("s742peg", "#d9793a", { roughness: 0.45, clearcoat: 0.3 }); ce.org = [[-0.6, 2.7, -1.5, 0.4], [3.6, 1.6, -1.6, 1.4], [3.2, -1.9, -1.6, 0.2], [-0.4, -2.9, -1.0, 1.1], [-3.4, 2.1, -0.6, 2.2], [-3.2, -2.4, 0.2, 0.7]].map(([x, y, z, r]) => { const o = mesh(new THREE.CapsuleGeometry(0.24, 0.8, 10, 22), mm, g, x, y, z); o.rotation.set(0.4, r, r + 0.5); return o; });
  ce.v = makeVirus(g); ce.C = V(1.3, 0.35, 1.2); const pts = []; let n = 0; while (pts.length < NV && n++ < 9000) { const p = V((R() - 0.5) * 11, (R() - 0.5) * 8.4, (R() - 0.5) * 6.4); if (Math.hypot(p.x / 5.5, p.y / 4.2, p.z / 3.4) > 0.92 || p.distanceTo(ce.nuc.position) < 2.25 || pts.some((q) => q.distanceTo(p) < 1.02)) continue; pts.push(p); } ce.pts = pts; ce.many = manyVirus(pts.length, g);
  ce.th = new THREE.InstancedMesh(VIR.rna, VIR.rm, NT); ce.th.frustumCulled = false; ce.th.castShadow = true; g.add(ce.th); ce.tp = Array.from({ length: NT }, (_, k) => { const r = 0.25 + 2.7 * Math.sqrt((k + 0.5) / NT), a = k * 2.4; let p = V(Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.85, (R() - 0.5) * 1.6).add(ce.C); if (p.distanceTo(ce.nuc.position) < 2.0) p.x += 2.4; return { p, e: [R() * 3, R() * 3, R() * 3], j: R() * 6.28 }; });
}
function poseCell(t, time) {
  const op = seg(t, 0.8, 2.4), gone = 1 - seg(t, 2.0, 3.4), v = ce.v, C = ce.C; v.g.visible = gone > 0.01; v.g.position.copy(C); v.g.scale.setScalar(0.78); v.lid.position.set(0.9 * op, 0.5 * op, 1.1 * op); v.lid.rotation.set(0.5 * op, 0.9 * op, 0); v.body.position.set(-0.6 * op, -0.3 * op, -0.5 * op); v.body.rotation.y = -0.5 * op; v.lid.scale.setScalar(Math.max(0.001, gone)); v.body.scale.setScalar(Math.max(0.001, gone)); v.rna.visible = false;
  ce.tp.forEach((q, k) => { // 8 threads leave the virus; copies come off them, twice as many each time
    const gen = k < 8 ? 0 : k < 16 ? 1 : k < 32 ? 2 : 3, par = ce.tp[k % 8], st = RN[k % 8], p0 = V(st[0], st[1], st[2]).multiplyScalar(0.78).add(C), a = seg(t, 1.6, 3.4), b = gen ? seg(t, 2.4 + gen * 0.95, 3.7 + gen * 0.95) : 0, base = p0.lerp(gen ? par.p : q.p, a), p = gen ? base.lerp(q.p, b) : base; p.x += 0.05 * Math.sin(time * 1.2 + q.j); p.y += 0.05 * Math.cos(time + q.j);
    const into = seg(t, 6.0 + (k % 9) * 0.12, 7.6 + (k % 9) * 0.12); p.lerp(ce.pts[k % ce.pts.length], into); const s = (gen ? smooth(0, 0.3, b) : 1) * (1 - smooth(0.6, 1, into)) * 0.68; QA.setFromEuler(E3.set(q.e[0] * a, q.e[1] + time * 0.1, q.e[2] * a)); M4.compose(p, QA, S3.set(s, s * 1.1, s).addScalar(0.0001)); ce.th.setMatrixAt(k, M4); }); ce.th.instanceMatrix.needsUpdate = true;
  const out = seg(t, 10.0, 14.6); ce.pts.forEach((p, k) => { const s = 0.40 * seg(t, 6.8 + (k % 11) * 0.13, 8.2 + (k % 11) * 0.13), f = 1 + out * (0.75 + 0.5 * ((k * 0.37) % 1)), q = p.clone().multiply(V(f, f, 1 + out * 0.6)); q.x += 0.05 * Math.sin(time * 1.1 + k); q.y += 0.05 * Math.cos(time * 0.9 + k * 2); ce.many.set(k, q, Math.max(0.0001, s), k + time * 0.15, k * 2); }); ce.many.done();
  const die = seg(t, 10.0, 13.6); ce.tear.value = die * 0.62; ce.skin.scale.set(1.25 * (1 - 0.08 * die), 0.98 * (1 - 0.16 * die), 0.85); ce.skin.rotation.z = 0.05 * die; ce.nuc.scale.setScalar(1 - 0.35 * die); ce.org.forEach((o) => o.scale.setScalar(1 - 0.4 * die));
}

// ------------------------------------------------------------------ a door handle, and the metal seen very close
const dr = {};
function buildDoor(scene) {
  const g = dr.g = new THREE.Group(); scene.add(g); const w = real("wood", "#c08a55", { roughness: 0.5, clearcoat: 0.25 }), box = (a, b, d, x, y, z, m = w) => mesh(new THREE.BoxGeometry(a, b, d), m, g, x, y, z); const wv = new THREE.Group(); wv.rotation.z = Math.PI / 2; g.add(wv); mesh(new THREE.BoxGeometry(14, 9, 0.4), w, wv, 0, 1.2, -0.62); mesh(new THREE.BoxGeometry(5.2, 3.6, 0.12), w, wv, 4.2, 3.9, -0.42); mesh(new THREE.BoxGeometry(5.2, 3.6, 0.12), w, wv, -3.6, 3.9, -0.42); box(0.9, 14, 0.7, 3.95, 0, -0.75, std("#efece4", { roughness: 0.6 })); box(9, 14, 0.3, 8.8, 0, -0.95, std("#c9d2d0", { roughness: 0.95 }));
  const st = new THREE.MeshPhysicalMaterial({ color: "#dcdfe1", metalness: 0.85, roughness: 0.26, envMapIntensity: 1.5 }), plate = new THREE.Shape(); plate.absarc(0, 1.25, 0.42, 0, Math.PI, false); plate.absarc(0, -1.55, 0.42, Math.PI, Math.PI * 2, false); const key = new THREE.Path(); key.absarc(0, -1.02, 0.09, -0.9, Math.PI + 0.9, false); key.lineTo(-0.09, -1.42); key.lineTo(0.09, -1.42); plate.holes.push(key); mesh(new THREE.ExtrudeGeometry(plate, { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 40 }), st, g, 2.55, 0, -0.38); mesh(new THREE.BoxGeometry(0.3, 0.6, 0.02), std("#0d0d0d"), g, 2.55, -1.2, -0.41);
  const c = new THREE.CatmullRomCurve3([V(2.55, 0.35, -0.35), V(2.55, 0.35, 0.1), V(2.5, 0.35, 0.36), V(2.25, 0.35, 0.52), V(1.7, 0.36, 0.55), V(0.9, 0.38, 0.54), V(0.2, 0.33, 0.5), V(-0.05, 0.3, 0.46)]); mesh(sweep((u) => c.getPoint(u), (u) => { const e = u > 0.96 ? Math.sqrt(Math.max(0.0001, 1 - ((u - 0.96) / 0.04) ** 2)) : 1; return [lerp(0.17, 0.2, smooth(0.3, 0.7, u)) * e, lerp(0.17, 0.12, smooth(0.3, 0.6, u)) * e, 0.85]; }, 110, 36, Y), st, g); const co = mesh(new THREE.LatheGeometry(v2([[0.3, 0], [0.3, 0.1], [0.24, 0.16], [0.17, 0.17]]), 48), st, g, 2.55, 0.35, -0.32); co.rotation.x = Math.PI / 2;
  const m = dr.m = new THREE.Group(); scene.add(m); const pg = new THREE.PlaneGeometry(44, 30, 1, 1); pg.rotateX(-Math.PI / 2); mesh(pg, real("s742metal", "#b9c0c4", { metalness: 0.7, roughness: 0.38 }), m, 0, 0, -4); dr.v = makeVirus(m); dr.v.g.position.set(-0.4, 1.24, 0.4); dr.v.g.rotation.set(0.3, 0.6, 0.1); dr.few = manyVirus(9, m); [[2.7, -1.4, 0.95], [-3.4, -1.9, 1.0], [4.9, -4.2, 1], [0.7, -4.4, 0.95], [-6.4, -4.8, 1], [-1.9, -7.2, 1], [8.0, -7.5, 1], [3.4, -9.2, 1], [-7.4, -10, 1]].forEach(([x, z, s], k) => dr.few.set(k, V(x, s * 1.22, z), s, k * 2, k * 3)); dr.few.done();
}

const STILL = 14.6; // in the scene "Replication": from here one virus on its own, quite still
export default {
  id: "s7-4-2", book: "s7", sec: "4.2", poster: 1, title: { en: "How does a virus make copies?", vi: "Virus tự nhân lên bằng cách nào?" },
  scenes: [
    { name: "Question", dur: 7, en: "This is a model of a flu virus. How does it make copies?", vi: "Đây là mô hình một virus cúm, phóng to hàng trăm nghìn lần. Màu sắc chỉ để dễ nhìn.", caps: [[0.8, 7, "How does a <b>flu virus</b> make copies?"]],
      cam: [[0, [-2.0, 1.2, 8.6], [0, -0.1, 0]], [7, [1.4, 0.6, 6.6], [0, -0.1, 0]]] },
    { name: "Structure", dur: 12.5, flow: true, en: "A virus is not a cell. It has a protein coat with small pegs. Inside, RNA carries instructions for new viruses.", vi: "Virus không phải là tế bào. Bên ngoài là lớp vỏ protein có các gai nhỏ (pegs), bên trong là những sợi RNA mang chỉ dẫn để tạo virus mới.", caps: [[0.8, 6.8, "A virus is <b>not a cell</b>."], [7.4, 12.5, "<b class='hi'>RNA</b>: instructions for making viruses."]],
      cam: [[0, [1.2, 0.7, 7.0], [0, -0.1, 0]], [5, [0.2, 0.9, 6.4], [0, -0.1, 0]], [12.5, [-0.4, 0.7, 5.8], [0.0, -0.08, 0]]] },
    { name: "Size", dur: 9, en: "If a virus were a tennis ball, your cell would be a whole house!", vi: "Virus nhỏ hơn tế bào khoảng 100 lần: nếu virus to bằng quả bóng tennis thì tế bào to bằng cả ngôi nhà.", caps: [[0.8, 9, "Virus: a <b>tennis ball</b>."], [4.4, 9, "Your cell: a <b>house</b>!"]],
      cam: [[0, [0.35, 0.28, 1.0], [-0.02, 0.09, 0]], [3.0, [0.3, 0.26, 0.95], [-0.02, 0.09, 0]], [7.0, [0.25, 0.36, 3.4], [0.0, 0.74, 0]], [9, [0.2, 0.36, 3.5], [0.0, 0.75, 0]]] },
    { name: "Getting in", dur: 12, flow: true, en: "You breathe in the virus with the air. Its pegs stick to a living cell, and then it gets inside.", vi: "Mặt ngoài của một tế bào, được cắt ra để nhìn. Virus trôi đến theo không khí em hít vào, gai của nó dính vào tế bào.", caps: [[0.8, 5.6, "<b>Pegs</b> stick to a living cell."], [6.2, 12, "The virus gets inside the cell."]],
      cam: [[0, [-0.8, 3.2, 10.6], [0, 0.9, 0]], [4.2, [0.6, 2.6, 9.4], [0, 0.35, 0]], [12, [0.9, 1.9, 9.8], [0, -0.7, 0]]] },
    { name: "Replication", dur: 25, flow: true, en: "The cell must copy the RNA and make many new viruses. They burst out, and the cell dies. Alone, a virus cannot feed, grow or move itself. Is it alive? What do you think?", vi: "Virus bung ra. Tế bào bị buộc phải sao chép RNA và tạo ra nhiều virus mới. Ở ngoài tế bào, virus không hô hấp, không ăn, không lớn lên, không tự di chuyển. Vậy virus có phải là sinh vật sống? Em nghĩ sao?", caps: [[0.6, 6.4, "The cell must copy the virus's <b class='hi'>RNA</b>."], [7.0, 9.8, "Many new viruses: <b>replication</b>."], [10.4, STILL, "They burst out. The cell <b>dies</b>."], [15.2, 19.8, "On its own, it does not <b>grow, feed or move</b>."], [20.4, 25, "<b class='hi'>Living</b> or <b class='lo'>non-living</b>? Scientists do not agree."]],
      cam: [[0, [2.2, 1.0, 9.4], [1.1, 0.2, 0.6]], [4.8, [1.8, 1.2, 11.2], [1.0, 0.1, 0.4]], [9.4, [0.6, 1.6, 18.6], [0, -0.45, 0]], [STILL - 0.01, [-0.8, 1.6, 20.5], [0, -0.5, 0]], [STILL, [-1.6, 1.0, 8.4], [0, -0.1, 0]], [25, [1.5, 0.6, 6.7], [0, -0.1, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "There are flu viruses on this door handle. Can they make copies here?", ans: "No! Viruses need living cells to make copies.", vi: "Trên tay nắm cửa có virus cúm. Virus có tạo thêm bản sao ở đó được không?", caps: [[0.6, 10, "Flu viruses on this handle."], [2.6, 10, "Can they make copies <b>here</b>?"], [10.5, 14, "<b class='big'>No! They need living cells.</b>"]],
      cam: [[0, [-1.6, 1.8, 8.2], [1.2, 0.1, 0]], [10, [-0.6, 1.4, 7.4], [1.35, 0.1, 0]], [10.01, [-1.0, 3.4, 9.0], [0.2, 0.75, 0]], [14, [0.4, 3.2, 8.4], [0.2, 0.75, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false; virusParts(); const hero = makeVirus(scene), far = manyVirus(16, scene); buildSize(scene); buildSkin(scene); buildCell(scene, hq); buildDoor(scene);
    const R = rng(33), fp = Array.from({ length: 16 }, (_, k) => ({ p: V((k % 2 ? 1 : -1) * (3 + R() * 8), (R() - 0.5) * 9, -4 - R() * 13), s: 0.6 + R() * 0.5, j: R() * 6.28 }));
    const bg = [backdrop((g) => radial(g, 480, 230, 660, [[0, "#4a5f78"], [0.5, "#26364c"], [1, "#0e1724"]])), backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#6aa9da"); l.addColorStop(0.6, "#d6e8ef"); l.addColorStop(1, "#d8d3c6"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); }), backdrop((g) => radial(g, 480, 160, 700, [[0, "#c9dbe0"], [0.5, "#8fadb8"], [1, "#546f7c"]])), backdrop((g) => radial(g, 480, 240, 660, [[0, "#3c4c63"], [0.55, "#1d2a3b"], [1, "#0a111b"]])), backdrop((g) => radial(g, 480, 180, 760, [[0, "#ccd3d4"], [1, "#6d7a80"]]))];
    const T = { pegs: tag("pegs", scene), coat: tag("protein coat", scene) };
    return function frame(K, T0, now) {
      const still = K === 4 && T0 >= STILL, k = still ? 0 : K, t = still ? 7 : T0, time = still ? 3 : now;
      const macro = k === 5 && t >= 10; hero.g.visible = k < 2; far.m.visible = k < 2; sz.g.visible = k === 2; sk.g.visible = k === 3; ce.g.visible = k === 4; dr.g.visible = k === 5 && !macro; dr.m.visible = macro; scene.background = bg[k < 2 ? 0 : k === 2 ? 1 : k === 3 ? 2 : k === 4 ? 3 : 4]; T.pegs.g.visible = T.coat.g.visible = false;
      S.key.intensity = k === 2 ? 2.8 : 2.5; S.hemi.intensity = k === 2 ? 1.0 : 0.55; S.rim.intensity = k === 2 ? 0.4 : k === 5 ? 1.0 : 2.2; S.fill.intensity = k === 3 ? 1.1 : 0.8; scene.environmentIntensity = 0.6; S.key.position.set(k === 2 ? -4 : 5, 8, k === 5 ? 6 : 8);
      if (k < 2) {
        const op = k ? seg(t, 1.2, 4.2) : 0; hero.g.rotation.set(0.12, k ? lerp(-0.35, 0.0, seg(t, 0, 3)) + 0.06 * Math.sin(time * 0.5) : -0.35 - 0.12 * (8 - t), 0.05 * Math.sin(time * 0.4)); hero.g.position.y = 0.04 * Math.sin(time * 0.8); hero.g.scale.setScalar(k ? 1.12 : 1.15); hero.lid.visible = op < 0.99; hero.lid.position.set(5.2 * op, 0.5 * op, 1.6 * Math.sin(op * Math.PI) + 0.6 * op); hero.lid.rotation.y = 0.9 * op;
        fp.forEach((q, i) => far.set(i, V(q.p.x + 0.2 * Math.sin(time * 0.3 + q.j), q.p.y + 0.2 * Math.cos(time * 0.25 + q.j), q.p.z), q.s, time * 0.1 + q.j, q.j * 2)); far.done(); VIR.rm.emissiveIntensity = k ? 0.4 + 0.9 * seg(t, 7.2, 8.4) : 0.4;
        if (k) { T.pegs.show(camera, seg(t, 4.2, 4.9), V(-1.05, 0.92, 0.2), V(-2.1, 1.12, 0.4)); T.coat.show(camera, seg(t, 5.0, 5.7), V(1.0, 0.16, 0.42), V(1.95, 0.85, 0.5)); }
      } else if (k === 3) { VIR.rm.emissiveIntensity = 0.4; const ins = seg(t, 9.3, 10.6), y = t < 9.3 ? lerp(lerp(3.3, 1.42, seg(t, 0.2, 3.8)), -1.48, seg(t, 5.2, 9.3)) : lerp(-1.48, -2.15, seg(t, 9.3, 12)); poseSkin(y, t > 9.3 ? Math.max(0.001, ins) : 0, lerp(-2.6, 0, seg(t, 0.2, 3.6)), 0.5 * (1 - seg(t, 0.2, 3.8)) + 0.2); sk.mp.forEach(([x, yy, z], i) => sk.more.set(i, V(x, yy + (i > 1 ? 0.2 * Math.sin(time * 0.5 + i) : 0), z), 0.98, i * 2, i * 3)); sk.more.done(); }
      else if (k === 4) { VIR.rm.emissiveIntensity = 0.5; poseCell(t, time); }
    };
  }
};

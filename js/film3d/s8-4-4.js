// Film "Why did these eggs break?" - Science 8, topic 4.4 Bioaccumulation: DDT goes up a lake food chain.
// Also the animal kit of the ecosystem films (loft, fin, fish, plumage ...): s8-4-2.js, s8-4-3.js import it.
import { THREE, V, glass, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, UP, backdrop, dots, label, LOOKS } from "./core.js";

LOOKS.s844Scale = `vec2 g = q.xy * vec2(26., 30.); g.x += .5 * mod(floor(g.y), 2.); vec2 f = vec2(fract(g.x), fract(g.y)); float e = smoothstep(.42, .62, length((f - vec2(.62, .5)) * vec2(.9, 1.))); float n = fbm(q * 7.); hgt = .0035 * (1. - e); tint = vec3(.86 + .26 * n) * (1. - .22 * e);`;
LOOKS.s844Skin = `float n = fbm(q * 5.), g = vn(q * 50.); hgt = .004 * n + .001 * g; tint = vec3(.86 + .26 * n);`;
LOOKS.s844Down = `float n = vn(q * vec3(40., 14., 40.)); hgt = .006 * n; tint = vec3(.82 + .26 * n);`;
LOOKS.s844Bark = `float n = fbm(q * vec3(5., 1.6, 5.)), r = vn(q * vec3(26., 3., 26.)); hgt = .03 * n + .018 * r; tint = mix(vec3(.42, .38, .34), vec3(1.15, 1.08, 1.), .55 * r + .6 * n);`;
LOOKS.s844Twig = `float n = vn(q * 9.), r = vn(q * 45.); hgt = .003 * r; tint = vec3(.62 + .45 * n + .15 * r);`;
const EGG = `float n = fbm(q * 11. + 3.), m = fbm(q * 26.), k = smoothstep(-.25, .2, q.y); float s = smoothstep(.50 - .07 * k, .55 - .07 * k, n), s2 = smoothstep(.54, .60, m); hgt = .0006 * vn(q * 90.); tint = mix(vec3(1.), vec3(.42, .17, .09), max(s * .95, s2 * .55));`;
LOOKS.s844Egg = EGG;
LOOKS.s844Broken = EGG + `float d = distance(q, vec3(.03, .035, .112)); vec2 c = cells(q * 26.); float cr = 1. - smoothstep(.0, .09, c.y - c.x); if (d < .062 + .03 * vn(q * 42.) + .012 * vn(q * 90.)) discard; float near = 1. - smoothstep(.10, .21, d); tint = mix(tint, vec3(.12, .07, .04), cr * near); hgt -= .004 * cr * near; if (!gl_FrontFacing) tint = vec3(1.02, 1., .96);`;
LOOKS.s844Alga = `float n = fbm(q * 7.), c = vn(q * 17.); float gr = vn(q * 34.); hgt = .02 * n + .012 * gr; tint = mix(vec3(.22, .42, .10), vec3(1.25, 1.15, .7), smoothstep(.25, .7, n) * .75 + gr * .35);`;
LOOKS.s844Bed = `float n = fbm(q * 2.4), g = vn(q * 30.); hgt = .06 * n + .01 * g; tint = vec3(.5 + .6 * n + .15 * g);`;

const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), QI = new THREE.Quaternion(), AX = V(0, 0, 0), AY = V(0, 0, 0), AZ = V(0, 0, 0);
export const cc = (c) => new THREE.Color(c);
export const wet = (c, o) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 }, o));
/** a copy that shares the geometry; clone() alone would turn userData into JSON, meshes too */
export const twin = (o) => { const u = o.userData; o.userData = {}; const c = o.clone(); o.userData = u; return c; };
/** geometry from a grid of points: f(u, v) gives [x, y, z], col(u, v) an optional colour */
export function grid(nu, nv, f, col) {
  const pos = [], cl = [], idx = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    pos.push(...f(i / nu, j / nv)); if (col) { const c = col(i / nu, j / nv); cl.push(c.r, c.g, c.b); }
    if (i < nu && j < nv) { const k = i * (nv + 1) + j; idx.push(k, k + nv + 1, k + 1, k + 1, k + nv + 1, k + nv + 2); }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); if (col) G.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
/** a body from cross-sections [x, y, z, half width, half height]; at(t, angle) gives a point on it, inside(t, angle, r) in it */
export function loft(P, mat, parent, { n = 60, m = 28, col } = {}) {
  const pc = new THREE.CatmullRomCurve3(P.map((p) => V(p[0], p[1], p[2])), false, "centripetal"), K = P.length - 1;
  const sz = (t, k) => { const f = t * K, i = Math.min(K - 1, Math.floor(f)), u = f - i, g = (j) => P[clamp(j / K) * K | 0][k], a = g(Math.max(0, i - 1)), b = P[i][k], c = P[i + 1][k], d = P[Math.min(K, i + 2)][k]; return Math.max(0.0005, 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3)); };
  const frame = (t) => { const p = pc.getPoint(t), T = pc.getTangent(t), side = V(0, 0, 0).crossVectors(T, UP); if (side.lengthSq() < 1e-4) side.set(0, 0, 1); side.normalize(); return { p, T, side, up: V(0, 0, 0).crossVectors(side, T) }; };
  const end = (x) => Math.sqrt(clamp(1 - Math.max(0, 1 - x) ** 2)); let F, last = -1;
  const pt = (t, a, r = 1) => { if (t !== last) { F = frame(t); last = t; F.w = sz(t, 3); F.h = sz(t, 4); } const c = end(t * n / 2.5) * end((1 - t) * n / 2.5) * r, x = Math.cos(a) * F.w * c, y = Math.sin(a) * F.h * c; return V(F.p.x + F.side.x * x + F.up.x * y, F.p.y + F.side.y * x + F.up.y * y, F.p.z + F.side.z * x + F.up.z * y); };
  const o = mesh(grid(n, m, (u, v) => { const p = pt(u, v * 6.28318); return [p.x, p.y, p.z]; }, col && ((u, v) => col(u, v * 6.28318, pt(u, v * 6.28318)))), mat, parent);
  const at = (t, a) => { const p = pt(t, a), nn = F.side.clone().multiplyScalar(Math.cos(a) / F.w).add(F.up.clone().multiplyScalar(Math.sin(a) / F.h)).normalize(); return { p, n: nn, T: F.T.clone() }; };
  o.userData.at = at; o.userData.inside = pt; return o;
}
/** a thin dark line on a body through [t, angle] points: mouth, gill cover ... */
export const lineOn = (body, pts, r, mat, parent) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([t, a]) => { const q = body.userData.at(t, a); return q.p.addScaledVector(q.n, r * 0.15); })), 30, r, 6), mat, parent);
export function eye(parent, x, y, z, r, iris, flat = 0.55) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const s = Math.sign(z) || 1; g.scale.z = flat;
  mesh(sphere(r, 28, 20), wet(iris || "#0c0806", { roughness: 0.06 }), g); if (iris) mesh(sphere(r * 0.62, 20, 14), wet("#040302", { roughness: 0.04 }), g, 0, 0, s * r * 0.47); return g;
}
/** makes a material swing like a swimming fish: u = { T, B } uniforms, x0 where it starts, L length */
export function swim(m, u, x0, L) {
  const f = m.onBeforeCompile, k = m.customProgramCacheKey; m.onBeforeCompile = (s) => { if (f) f(s); s.uniforms.uT = u.T; s.uniforms.uB = u.B; s.uniforms.uX = { value: x0 }; s.uniforms.uL = { value: L }; s.vertexShader = "uniform float uT, uB, uX, uL;\n" + s.vertexShader.replace("#include <project_vertex>", "{ float kk = clamp((uX - position.x) / uL, 0., 1.); transformed.z += uB * (.12 + kk) * kk * sin(uT - kk * 3.4); }\n#include <project_vertex>"); };
  m.customProgramCacheKey = () => (k ? k.call(m) : "") + "-swim"; return m;
}
/** fin between a base line and a tip line ([x, y] points, or [x, y, z]); spiny = deep notches between the rays */
export function fin(base, tip, parent, { color = "#c9a25a", edge, rays = 12, spiny = 0, u: U, x0 = 0, L = 1, op = 0.92, lo } = {}) {
  const c3 = (P) => new THREE.CatmullRomCurve3(P.map((p) => V(p[0], p[1], p[2] || 0))), A = c3(base), Bz = c3(tip), a = cc(color), b = cc(edge || color), d = new THREE.Color();
  const G = grid(rays * (lo ? 3 : 6), lo ? 3 : 8, (u, v) => { const r = Math.abs(Math.sin(u * rays * Math.PI)), w = v * (1 - (0.05 + spiny) * Math.pow(r, 1.4)), p = A.getPoint(u).lerp(Bz.getPoint(u), w); p.z += 0.005 * (1 - v) * Math.cos(u * rays * 6.2832); return [p.x, p.y, p.z]; }, (u, v) => { const r = Math.abs(Math.sin(u * rays * Math.PI)); return d.copy(a).lerp(b, v).multiplyScalar(0.62 + 0.45 * r); });
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.4, clearcoat: 0.4, transparent: op < 1, opacity: op }); if (U) swim(m, U, x0, L); return mesh(G, m, parent);
}
/** a fish that looks to +x. P: [x, y, half width, half height] tail to snout; fins(add) places the fins */
export function fish({ P, col, look = "s844Scale", rough = 0.32, eye: e, iris = "#d9a72c", mouth, gill, fins, n = 90, sheen = 0, lo }) {
  const g = new THREE.Group(), u = g.userData.u = { T: { value: 0 }, B: { value: 0.12 } }, x0 = P[P.length - 1][0] - 0.3, L = x0 - P[0][0];
  const body = g.userData.body = loft(P.map((p) => [p[0], p[1], 0, p[2], p[3]]), swim(real(look, "#ffffff", { vertexColors: true, roughness: rough, metalness: sheen, clearcoat: 0.7, clearcoatRoughness: 0.2 }), u, x0, L), g, { n, m: lo ? 18 : 36, col });
  const dark = std("#2a2418", { roughness: 0.5 }); if (mouth) lineOn(body, mouth, 0.006, dark, g); if (gill) for (const s of [0, 1]) lineOn(body, gill.map(([t, a]) => [t, s ? Math.PI - a : a]), 0.0045, dark, g);
  if (mouth) lineOn(body, mouth.map(([t, a]) => [t, Math.PI - a]), 0.006, dark, g); for (const s of [-1, 1]) eye(g, e[0], e[1], s * e[2], e[3], iris);
  fins((b, t, o) => fin(b, t, g, Object.assign({ u, x0, L, lo }, o)), g); return g;
}
/** European perch */
export function perch() {
  const bk = cc("#45521f"), sd = cc("#b5a648"), be = cc("#f2e9cf"), dk = cc("#20260f"), c = new THREE.Color();
  return fish({ P: [[-1.0, 0.03, 0.025, 0.1], [-0.75, 0.03, 0.06, 0.11], [-0.4, 0.03, 0.13, 0.2], [0, 0.05, 0.185, 0.32], [0.35, 0.06, 0.2, 0.36], [0.65, 0.02, 0.18, 0.3], [0.9, -0.03, 0.14, 0.2], [1.08, -0.07, 0.095, 0.115], [1.18, -0.09, 0.05, 0.05]],
    eye: [0.9, 0.04, 0.128, 0.062], mouth: [[0.995, -0.1], [0.96, -0.35], [0.9, -0.62], [0.86, -0.75]], gill: [[0.7, 1.0], [0.655, 0.5], [0.64, 0], [0.66, -0.5], [0.72, -1.1]],
    col: (t, a, p) => { const s = Math.sin(a), q = clamp((s + 0.55) / 0.5), r = clamp((s - 0.1) / 0.6); c.copy(be).lerp(sd, q).lerp(bk, r); if (p.x < 0.62) { const b = Math.pow(clamp(Math.sin(p.x * 14.5 + 0.9 + 0.35 * s) * 1.7 - 0.35), 0.8) * clamp((s + 0.5) * 2.2); c.lerp(dk, b * 0.75); } return c; },
    fins(F, g) {
      F([[0.42, 0.4], [0.2, 0.4], [-0.02, 0.35]], [[0.5, 0.62], [0.2, 0.78], [-0.14, 0.5]], { color: "#5b5f3a", edge: "#8a8a63", rays: 13, spiny: 0.24 }); F([[-0.06, 0.34], [-0.28, 0.25], [-0.46, 0.18]], [[-0.1, 0.58], [-0.4, 0.5], [-0.6, 0.27]], { color: "#7d7a45", edge: "#a99a55", rays: 13 });
      F([[-0.98, 0.12], [-1.0, 0.03], [-0.98, -0.06]], [[-1.44, 0.36], [-1.24, 0.03], [-1.44, -0.3]], { color: "#b5482a", edge: "#e8602c", rays: 17 }); F([[-0.18, -0.2], [-0.3, -0.14], [-0.44, -0.1]], [[-0.22, -0.46], [-0.42, -0.42], [-0.56, -0.2]], { color: "#d2552c", edge: "#f0793a", rays: 9 });
      for (const s of [-1, 1]) { F([[0.36, -0.29, s * 0.06], [0.24, -0.27, s * 0.07]], [[0.3, -0.56, s * 0.14], [0.08, -0.46, s * 0.12]], { color: "#d2552c", edge: "#f0793a", rays: 6 }); F([[0.52, -0.05, s * 0.185], [0.5, -0.14, s * 0.18]], [[0.22, 0.03, s * 0.32], [0.2, -0.22, s * 0.3]], { color: "#c9a35a", edge: "#dcbf7c", rays: 9, op: 0.8 }); }
    } });
}
/** points at chosen places in a body, for DDT */
export const inBody = (body, n, seed, t0 = 0.2, t1 = 0.85, r = 0.72) => { const R = rng(seed); return Array.from({ length: n }, () => body.userData.inside(lerp(t0, t1, R()), R() * 6.28, r * Math.sqrt(R())).clone()); };
export const ddtMat = () => { const m = new THREE.MeshBasicMaterial({ color: "#ff4a26", toneMapped: false, depthTest: false, transparent: true }); return m; };
/** glowing dots that are seen through the body; show(k 0..1, time) */
export function dose(parent, pts, r) {
  const d = dots(pts.length, r, ddtMat()); d.mesh.renderOrder = 20; d.mesh.castShadow = false; parent.add(d.mesh);
  return { show(p, time = 0) { d.mesh.visible = p > 0; pts.forEach((q, i) => d.set(i, q, clamp(p * pts.length - i) * (1 + 0.12 * Math.sin(time * 3 + i * 2)))); d.done(); }, pts };
}
// ------------------------------------------------------------------ feathers
let FG; function featherGeo() { return FG || (FG = grid(6, 4, (u, v) => { const x = v * 2 - 1, w = 0.5 * Math.pow(Math.sin(Math.PI * Math.min(0.985, 0.12 + 0.62 * u + 0.25 * u * u)), 0.6) * (1 - 0.25 * Math.pow(u, 6)); return [x * w, u * (1 - 0.06 * x * x * u), -0.1 * x * x * w + 0.05 * Math.sin(u * 3)]; }, (u, v) => { const x = Math.abs(v * 2 - 1); return cc("#fff").multiplyScalar(x < 0.1 ? 0.72 : 0.86 + 0.22 * Math.max(Math.pow(u, 5), x * x * 0.8)); })); }
/** many feathers: list of { p, d (to the tip), n (outwards), l, w, c } */
export function plumage(list, parent, o = {}) {
  const I = new THREE.InstancedMesh(featherGeo(), new THREE.MeshPhysicalMaterial(Object.assign({ vertexColors: true, roughness: 0.75, sheen: 0.25, side: THREE.DoubleSide }, o)), list.length); I.castShadow = I.receiveShadow = true; I.frustumCulled = false;
  list.forEach((f, i) => { AY.copy(f.d).normalize(); AX.crossVectors(AY, f.n).normalize(); AZ.crossVectors(AX, AY); M4.makeBasis(AX, AY, AZ); QT.setFromRotationMatrix(M4); M4.compose(f.p, QT, AX.set(f.w, f.l, f.l)); I.setMatrixAt(i, M4); I.setColorAt(i, f.c); }); parent.add(I); return I;
}
/** feathers all over a loft body, tips to its tail end; size(t) length, col(t, a, p) */
export function cover(body, nt, na, { t0 = 0.03, t1 = 0.97, size, col, a0 = 0, a1 = 6.2832, lift = 0.16, seed = 3, wide = 0.75 }) {
  const L = [], R = rng(seed); for (let i = 0; i <= nt; i++) for (let j = 0; j < na; j++) { const t = lerp(t0, t1, i / nt), a = lerp(a0, a1, (j + (i % 2) * 0.5 + (R() - 0.5) * 0.35) / na), q = body.userData.at(t, a), l = size(t, a) * (0.88 + R() * 0.24); L.push({ p: q.p.clone().addScaledVector(q.n, -0.006), d: q.T.clone().multiplyScalar(-1).addScaledVector(q.n, lift), n: q.n, l, w: l * wide, c: col(t, a, q.p).clone().multiplyScalar(0.9 + R() * 0.2) }); } return L;
}
/** osprey that stands and looks to +x; about 2.3 high, feet at y = 0 */
export function osprey() {
  const g = new THREE.Group(), wh = cc("#f4efe4"), br = cc("#4b3524"), dk = cc("#2f2016"), tan = cc("#a98a66"), c = new THREE.Color();
  const col = (t, a, p) => { const s = Math.sin(a), R = Math.sin(p.x * 91 + p.y * 57 + p.z * 73); c.copy(wh); if (t > 0.66) { if (Math.abs(s - 0.12 - (0.86 - t) * 1.1) < 0.33 && p.x < 0.6) c.copy(dk); else if (s > 0.6 && t < 0.86 && R > 0.1) c.copy(tan); if (t < 0.74 && s > 0.2) c.copy(br); } else { if (s > -0.05) c.copy(br); else if (t > 0.5 && R > 0.15) c.copy(tan); } return c; };
  const body = g.userData.body = loft([[-0.62, 0.62, 0, 0.1, 0.07], [-0.42, 0.82, 0, 0.24, 0.2], [-0.18, 1.08, 0, 0.34, 0.32], [0.02, 1.36, 0, 0.37, 0.36], [0.14, 1.64, 0, 0.31, 0.31], [0.21, 1.86, 0, 0.215, 0.23], [0.28, 2.02, 0, 0.185, 0.2], [0.38, 2.14, 0, 0.18, 0.165], [0.52, 2.18, 0, 0.145, 0.125], [0.62, 2.16, 0, 0.075, 0.075]], real("s844Down", "#ffffff", { vertexColors: true, roughness: 0.9 }), g, { n: 70, m: 32, col });
  let L = cover(body, 40, 30, { t0: 0.04, t1: 0.9, size: (t) => lerp(0.26, 0.085, Math.pow(t, 0.8)), col, lift: 0.1 });
  for (const s of [-1, 1]) {
    const W = loft([[0.13, 1.68, s * 0.24, 0.05, 0.1], [0.0, 1.5, s * 0.335, 0.06, 0.27], [-0.2, 1.2, s * 0.335, 0.07, 0.31], [-0.45, 0.86, s * 0.25, 0.06, 0.22], [-0.78, 0.5, s * 0.13, 0.04, 0.11], [-1.0, 0.24, s * 0.06, 0.02, 0.03]], real("s844Down", "#46311f", { roughness: 0.9 }), g, { n: 40, m: 20 });
    const out = (t, y) => { const a = Math.asin(clamp((y + 1) / 2) * 2 - 1), A = W.userData.at(t, a), B2 = W.userData.at(t, Math.PI - a); return A.p.z * s > B2.p.z * s ? A : B2; }, R = rng(7);
    const row = (nr, nn, t0, t1, l0, l1, w, c1, lift, y0 = -0.85, y1 = 0.85) => { for (let i = 0; i <= nr; i++) for (let j = 0; j <= nn; j++) { const t = lerp(t0, t1, i / Math.max(1, nr)), q = out(t, lerp(y0, y1, (j + (i % 2) * 0.5) / (nn + 0.5))), l = lerp(l0, l1, i / Math.max(1, nr)); L.push({ p: q.p.clone().addScaledVector(q.n, 0.004 + 0.012 * (1 - i / Math.max(1, nr))), d: q.T.clone().addScaledVector(q.n, lift), n: q.n, l, w: l * w, c: cc(c1).multiplyScalar(0.85 + R() * 0.35) }); } };
    row(9, 8, 0.06, 0.45, 0.16, 0.26, 0.72, "#5b412b", 0.09); row(3, 6, 0.4, 0.6, 0.36, 0.44, 0.42, "#4a3422", 0.05); row(2, 4, 0.6, 0.72, 0.5, 0.46, 0.24, "#2c1f16", 0.03, -0.6, 0.6);
    const legM = real("s844Skin", "#b9c0bd", { roughness: 0.6 }); loft([[-0.12, 0.98, s * 0.17, 0.15, 0.15], [-0.02, 0.66, s * 0.17, 0.1, 0.1], [0.02, 0.4, s * 0.17, 0.05, 0.05]], real("s844Down", "#efe9dc", { roughness: 0.95 }), g, { n: 20, m: 16 }); loft([[0.02, 0.45, s * 0.17, 0.042, 0.042], [0.025, 0.25, s * 0.17, 0.036, 0.036], [0.03, 0.05, s * 0.17, 0.05, 0.05]], legM, g, { n: 12, m: 12 });
    for (const a of [-0.55, 0.05, 0.6, 3.0]) { const dx = Math.cos(a), dz = Math.sin(a), X = (r) => 0.03 + dx * r, Z = (r) => s * 0.17 + dz * r; loft([[X(0), 0.05, Z(0), 0.036, 0.036], [X(0.11), 0.06, Z(0.11), 0.032, 0.032], [X(0.2), 0.035, Z(0.2), 0.026, 0.026]], legM, g, { n: 10, m: 10 }); loft([[X(0.19), 0.045, Z(0.19), 0.019, 0.019], [X(0.26), 0.045, Z(0.26), 0.014, 0.014], [X(0.3), 0.0, Z(0.3), 0.002, 0.002]], wet("#16130f"), g, { n: 10, m: 8 }); }
    eye(g, 0.5, 2.215, s * 0.128, 0.042, "#f2c21c", 0.6); loft([[0.4, 2.262, s * 0.135, 0.02, 0.012], [0.5, 2.262, s * 0.14, 0.024, 0.013], [0.6, 2.225, s * 0.085, 0.012, 0.01]], std("#e9e2d2", { roughness: 0.9 }), g, { n: 14, m: 8 });
  }
  for (let i = -4; i <= 4; i++) for (let b = 0; b < 1; b++) L.push({ p: V(-0.5, 0.68 - 0.012 * Math.abs(i), i * 0.035), d: V(-0.62, -0.62, i * 0.045), n: V(-0.7, 0.7, i * 0.05), l: 0.66, w: 0.15, c: cc(i % 2 ? "#6a5039" : "#584130") });
  plumage(L, g); loft([[0.58, 2.165, 0, 0.066, 0.062], [0.66, 2.165, 0, 0.05, 0.052]], std("#7f8c96", { roughness: 0.5 }), g, { n: 8, m: 14 }); loft([[0.63, 2.165, 0, 0.049, 0.05], [0.72, 2.155, 0, 0.038, 0.042], [0.785, 2.11, 0, 0.024, 0.028], [0.81, 2.03, 0, 0.004, 0.005]], wet("#1b1a1c", { roughness: 0.25 }), g, { n: 20, m: 14 }); loft([[0.6, 2.115, 0, 0.045, 0.02], [0.7, 2.107, 0, 0.03, 0.015], [0.76, 2.1, 0, 0.008, 0.006]], wet("#2a282b"), g, { n: 10, m: 10 });
  return g;
}
/** Daphnia seen from its side, head up, mouth side to +x; about 3 high */
export function waterFlea() {
  const g = new THREE.Group(), clear = (c, op, rim) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, clearcoat: 0.8, transparent: true, depthWrite: false, side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.8); diffuseColor.a = clamp(${op.toFixed(2)} + ${rim.toFixed(2)} * fr, 0., .95);\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => "s844-clear" + op + rim; return m; };
  const shell = g.userData.body = loft([[-0.75, -1.85, 0, 0.012, 0.012], [-0.6, -1.4, 0, 0.03, 0.035], [-0.46, -1.08, 0, 0.13, 0.22], [-0.27, -0.7, 0, 0.32, 0.52], [-0.08, -0.15, 0, 0.42, 0.7], [0.06, 0.35, 0, 0.38, 0.6], [0.18, 0.76, 0, 0.27, 0.4], [0.32, 1.06, 0, 0.21, 0.29], [0.47, 1.24, 0, 0.12, 0.16], [0.54, 1.3, 0, 0.03, 0.04]], clear("#f0cf8e", 0.2, 0.75), g, { n: 64, m: 30 }); shell.renderOrder = 6; shell.castShadow = false;
  const gut = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.52, 0.62], [0.44, 0.86], [0.24, 0.84], [0.12, 0.5], [0.06, 0.05], [-0.08, -0.45], [-0.1, -0.85], [0.06, -1.0]].map((p) => V(p[0], p[1], 0))), 60, 0.065, 12), real("s844Alga", "#6f8f2a", { roughness: 0.5 }), g); gut.castShadow = false;
  eye(g, 0.42, 1.06, 0.02, 0.1, null, 1); const R = rng(4); for (let i = 0; i < 16; i++) { const a = i * 2.4, z = 1 - 2 * (i + 0.5) / 16, r = Math.sqrt(1 - z * z); mesh(sphere(0.026, 10, 8), wet("#2c2a34"), g, 0.42 + Math.cos(a) * r * 0.088, 1.06 + Math.sin(a) * r * 0.088, 0.02 + z * 0.088); }
  for (const [x, y] of [[-0.45, 0.25], [-0.5, -0.02], [-0.47, -0.3], [-0.3, 0.12], [-0.33, -0.17]]) { const e = mesh(sphere(0.125, 20, 16), wet("#b98a4e", { transparent: true, opacity: 0.8 }), g, x, y, (R() - 0.5) * 0.2); e.castShadow = false; }
  const amber = clear("#e2b56a", 0.45, 0.5); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const y = 0.42 - i * 0.22, f = loft([[0.18, y, s * 0.08, 0.05, 0.06], [0.36, y - 0.07, s * 0.12, 0.03, 0.09], [0.52 - i * 0.03, y - 0.2, s * 0.1, 0.008, 0.03]], amber, g, { n: 12, m: 10 }); f.castShadow = false; f.renderOrder = 3; }
  const ln = [], arm = [], hair = (a, b) => ln.push(a, b);
  for (const s of [-1, 1]) {
    const A = V(0.16, 0.72, s * 0.24), Bp = V(0.62, 1.5, s * 0.62); arm.push(loft([[A.x, A.y, A.z, 0.085, 0.085], [0.4, 1.18, s * 0.48, 0.07, 0.07], [Bp.x, Bp.y, Bp.z, 0.052, 0.052]], clear("#e9c27c", 0.6, 0.4), g, { n: 14, m: 12 }));
    for (const [dx, dy, dz] of [[0.95, 0.42, 0.25], [0.55, 0.85, 0.12]]) { const E = Bp.clone().add(V(dx, dy, s * dz)), M = Bp.clone().lerp(E, 0.5).add(V(-0.03, 0.06, 0)); arm.push(loft([[Bp.x, Bp.y, Bp.z, 0.042, 0.042], [M.x, M.y, M.z, 0.03, 0.03], [E.x, E.y, E.z, 0.014, 0.014]], clear("#e9c27c", 0.6, 0.4), g, { n: 14, m: 8 })); for (let i = 0; i < 9; i++) { const q = Bp.clone().lerp(E, 0.35 + 0.65 * i / 8); hair(q, q.clone().add(V(dx * 0.5 + 0.12, dy * 0.4 - 0.32 + 0.05 * i, s * dz * 0.4))); } }
  }
  arm.forEach((o) => { o.castShadow = false; o.renderOrder = 7; }); const lg = new THREE.BufferGeometry().setFromPoints(ln); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: "#f3dcae", transparent: true, opacity: 0.8 }))); return g;
}
/** curved arrow from the food to the eater; set(p) grows it */
export function arc(parent, a, b, h, color = "#ffc02e") {
  const mid = a.clone().lerp(b, 0.5); mid.y += h; const cv = new THREE.QuadraticBezierCurve3(a, mid, b), g = new THREE.Group(), m = std(color, { emissive: color, emissiveIntensity: 0.4, roughness: 0.4 }), T = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cv.getPoints(24).slice(0, 23)), 60, 0.045, 12), m, g), hd = mesh(cyl(0, 0.15, 0.32, 24), m, g), N = T.geometry.index.count; parent.add(g); T.castShadow = hd.castShadow = false;
  return { cv, g, set(p) { g.visible = p > 0.01; T.geometry.setDrawRange(0, Math.floor(N * p / 72) * 72); const t = Math.max(0.02, p * 0.955); hd.position.copy(cv.getPoint(t)); hd.quaternion.setFromUnitVectors(UP, cv.getTangent(t).normalize()); } };
}
/** the wall far behind: sky, trees and lake, drawn once */
export const wall = (w, h, parent, x, y, z, draw) => { const t = backdrop(draw), o = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), parent, x, y, z); o.castShadow = o.receiveShadow = false; return o; };
export function shore(c, hz = 300) { const l = c.createLinearGradient(0, 0, 0, hz); l.addColorStop(0, "#7fb6dc"); l.addColorStop(1, "#dcebf0"); c.fillStyle = l; c.fillRect(0, 0, 960, hz + 2); c.filter = "blur(5px)"; const q = rng(12); for (let i = 0; i < 170; i++) { const x = q() * 960, r = 12 + q() * 26; c.fillStyle = ["#3d5f41", "#4f7449", "#2f4f3a", "#688753"][i % 4]; c.beginPath(); c.arc(x, hz - r * 0.75 - 10 * Math.sin(x / 90) - 8, r, 0, 7); c.fill(); } c.filter = "none"; }

// ------------------------------------------------------------------ this film
function nest(parent) {
  const g = new THREE.Group(); parent.add(g); const R = rng(31);
  for (let k = 0; k < 4; k++) { const cv = new THREE.CatmullRomCurve3([0, 1, 2, 3].map((i) => V((R() - 0.5) * 0.12, i / 3 - 0.5, (R() - 0.5) * 0.12))), G = new THREE.TubeGeometry(cv, 10, 0.02, 6), n = 170, I = new THREE.InstancedMesh(G, real("s844Twig", ["#8a6f55", "#a08a70", "#6d5542", "#94826f"][k], { roughness: 0.95 }), n); I.castShadow = I.receiveShadow = true; for (let i = 0; i < n; i++) { const a = R() * 6.28, b = Math.sqrt(R()), th = R() * 6.28, r = 1.62 + 0.42 * b * Math.cos(th), y = 0.02 + 0.32 * b * Math.sin(th), d = V(-Math.sin(a), (R() - 0.5) * 0.55, Math.cos(a)).add(V((R() - 0.5) * 0.9, 0, (R() - 0.5) * 0.9)).normalize(); QT.setFromUnitVectors(UP, d); const s = 0.8 + R() * 0.8; M4.compose(V(Math.cos(a) * r, y, Math.sin(a) * r), QT, V(0.9 + R() * 1.1, s, 0.9 + R() * 1.1)); I.setMatrixAt(i, M4); } g.add(I); }
  const n = 1500, I = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.004, 0.008, 1, 4), std("#ffffff", { roughness: 0.9 }), n); I.receiveShadow = I.castShadow = true; for (let i = 0; i < n; i++) { const a = R() * 6.28, r = 1.4 * Math.sqrt(R()), d = V(R() - 0.5, (R() - 0.5) * 0.16, R() - 0.5).normalize(); QT.setFromUnitVectors(UP, d); M4.compose(V(Math.cos(a) * r, -0.05 + 0.1 * r * r + R() * 0.06, Math.sin(a) * r), QT, V(1, 0.35 + R() * 0.5, 1)); I.setMatrixAt(i, M4); I.setColorAt(i, cc(["#c9ad6e", "#a98c52", "#dcc68e", "#8d7747"][i % 4])); } g.add(I);
  mesh(new THREE.CircleGeometry(1.75, 40), std("#5f4a31", { roughness: 1 }), g, 0, -0.07, 0).rotation.x = -Math.PI / 2;
  const P = []; for (let i = 0; i <= 44; i++) { const a = i / 44 * Math.PI; P.push(new THREE.Vector2(Math.max(0.0005, Math.sin(a) * 0.135 * (1 - 0.1 * Math.cos(a - Math.PI))), -Math.cos(a) * 0.18)); } const G = new THREE.LatheGeometry(P, 48);
  const good = real("s844Egg", "#f3e6cd", { roughness: 0.5 }), bad = real("s844Broken", "#f3e6cd", { roughness: 0.5, side: THREE.DoubleSide }), put = (m, x, z, ry, rz) => { const e = mesh(G, m, g, x, 0.13, z); e.rotation.set(0, ry, rz); e.scale.setScalar(1.3); e.position.y = 0.17; return e; };
  put(good, 0.0, 0.05, 0.7, 1.45); const e1 = put(bad, 0.5, 0.28, 0.15, 1.5); e1.rotation.x = -0.45; const e2 = put(bad, 0.14, 0.52, -0.5, 1.5); e2.rotation.x = -0.75;
  const bit = grid(4, 4, (u, v) => { const a = (u - 0.5) * 0.5, b = (v - 0.5) * 0.45, k = 1 + 0.25 * Math.sin(u * 9 + v * 7); return [Math.sin(a) * 0.14 * k, Math.cos(a) * Math.cos(b) * 0.14 - 0.13, Math.sin(b) * 0.14 * k]; }), bm = real("s844Egg", "#f3e6cd", { side: THREE.DoubleSide }); [[0.58, 0.55], [0.44, 0.66], [0.72, 0.42], [0.38, 0.8], [0.66, 0.7]].forEach(([x, z], i) => { const o = mesh(bit, bm, g, x, 0.085, z); o.rotation.set(i % 2 ? 3 : 0.2, i * 1.7, 0.2); });
  return g;
}
const F2 = (P, k) => P.map((p) => p.map((v) => v * k));
function sardine() {
  const bk = cc("#24506b"), sd = cc("#cfd9de"), be = cc("#f6f7f5"), dk = cc("#1b2b38"), c = new THREE.Color();
  return fish({ P: F2([[-1.0, 0, 0.02, 0.05], [-0.7, 0, 0.06, 0.09], [-0.2, -0.01, 0.11, 0.17], [0.3, -0.01, 0.12, 0.19], [0.7, 0, 0.1, 0.155], [0.95, 0.01, 0.06, 0.08], [1.04, 0.015, 0.025, 0.03]], 1), n: 60, sheen: 0.55, rough: 0.25, iris: "#dfe3da", eye: [0.83, 0.035, 0.078, 0.042], mouth: [[0.985, -0.1], [0.95, -0.45], [0.92, -0.6]], gill: [[0.76, 0.9], [0.72, 0.2], [0.75, -0.8]],
    col: (t, a, p) => { const s = Math.sin(a); c.copy(be).lerp(sd, clamp((s + 0.6) * 2)).lerp(bk, clamp((s - 0.35) * 4)); if (Math.abs(s - 0.2) < 0.16 && p.x < 0.55 && Math.sin(p.x * 26) > 0.35) c.copy(dk); return c; },
    fins(F) { const o = { color: "#8d9aa0", edge: "#b9c4c8" }; F([[-0.98, 0.05], [-1.0, 0], [-0.98, -0.05]], [[-1.32, 0.24], [-1.1, 0], [-1.32, -0.24]], { ...o, rays: 13 }); F([[0.1, 0.17], [-0.12, 0.16]], [[0.06, 0.36], [-0.2, 0.2]], { ...o, rays: 8 }); F([[-0.45, -0.12], [-0.7, -0.08]], [[-0.47, -0.2], [-0.74, -0.13]], { ...o, rays: 8 }); } });
}
function tuna() {
  const bk = cc("#16233a"), sd = cc("#9fadb8"), be = cc("#e6eaec"), c = new THREE.Color();
  return fish({ P: [[-1.02, 0, 0.025, 0.02], [-0.92, 0, 0.055, 0.03], [-0.7, 0, 0.075, 0.09], [-0.35, 0, 0.17, 0.21], [0.05, 0, 0.235, 0.285], [0.4, 0, 0.235, 0.28], [0.75, 0, 0.165, 0.2], [0.98, -0.01, 0.085, 0.1], [1.1, -0.02, 0.018, 0.02]], look: "s844Skin", sheen: 0.45, rough: 0.22, iris: "#77705a", eye: [0.88, 0.02, 0.112, 0.036], mouth: [[0.985, -0.15], [0.93, -0.5], [0.89, -0.65]], gill: [[0.72, 1.0], [0.68, 0.3], [0.68, -0.3], [0.73, -1]],
    col: (t, a, p) => { const s = Math.sin(a); c.copy(be).lerp(sd, clamp((s + 0.5) * 1.6)).lerp(bk, clamp((s - 0.12) * 4)); return c; },
    fins(F) {
      const y = { color: "#c9a727", edge: "#e8cc3a", rays: 3, op: 1 }, d = { color: "#27364b", edge: "#3c4d63", op: 1 }; F([[-0.98, 0.03], [-1.03, 0], [-0.98, -0.03]], [[-1.36, 0.42], [-1.08, 0], [-1.36, -0.42]], { ...d, rays: 9 }); F([[0.42, 0.27], [0.24, 0.27], [0.04, 0.275]], [[0.4, 0.46], [0.18, 0.37], [0.0, 0.3]], { ...d, rays: 11, spiny: 0.1 }); F([[0.0, 0.275], [-0.14, 0.25]], [[-0.2, 0.52], [-0.24, 0.27]], { ...d, edge: "#8a8038", rays: 7 }); F([[-0.12, -0.26], [-0.26, -0.22]], [[-0.32, -0.5], [-0.36, -0.24]], { ...d, edge: "#b79a2e", rays: 7 });
      for (let i = 0; i < 7; i++) { const x = -0.34 - i * 0.075, h = 0.205 - i * 0.027; F([[x, h], [x - 0.035, h - 0.012]], [[x - 0.05, h + 0.055], [x - 0.065, h + 0.02]], y); F([[x, -h], [x - 0.035, -h + 0.012]], [[x - 0.05, -h - 0.055], [x - 0.065, -h - 0.02]], y); } for (const s of [-1, 1]) F([[0.56, -0.02, s * 0.215], [0.54, -0.09, s * 0.21]], [[0.12, -0.06, s * 0.27], [0.14, -0.1, s * 0.265]], { ...d, rays: 7 });
    } });
}
function market(parent) {
  const g = new THREE.Group(); parent.add(g); const R = rng(9), ice = new THREE.IcosahedronGeometry(0.13, 0), n = 1500, I = new THREE.InstancedMesh(ice, new THREE.MeshPhysicalMaterial({ color: "#e4f1f7", roughness: 0.12, clearcoat: 1, flatShading: true, transparent: true, opacity: 0.86 }), n); I.receiveShadow = I.castShadow = true;
  for (let i = 0; i < n; i++) { const x = (R() - 0.5) * 9, z = -1.6 + R() * 3.6; M4.compose(V(x, -0.1 + R() * 0.1 + 0.05 * Math.sin(x * 2) - z * 0.16, z), QT.setFromEuler(new THREE.Euler(R() * 6, R() * 6, R() * 6)), V(0.6 + R() * 0.7, 0.5 + R() * 0.6, 0.6 + R() * 0.7)); I.setMatrixAt(i, M4); } g.add(I);
  const b = mesh(new THREE.BoxGeometry(9.2, 0.3, 3.9), std("#b8c4ca", { metalness: 0.7, roughness: 0.35 }), g, 0, -0.35, 0.2); b.rotation.x = 0.16; const f = mesh(new THREE.BoxGeometry(9.4, 0.5, 0.1), std("#c4ced3", { metalness: 0.8, roughness: 0.3 }), g, 0, -0.55, 2.2); f.castShadow = false;
  const T = tuna(); T.scale.setScalar(2.35); T.position.set(-0.05, 0.62, -0.55); T.rotation.set(-0.42, 0.04, 0); T.userData.u.B.value = 0; g.add(T); const S0 = sardine(); S0.userData.u.B.value = 0; const sar = []; [[0.25, 1.1, 0.1], [1.05, 0.95, 0.2], [1.75, 1.2, 0.05], [0.8, 1.5, 0.12], [1.5, 1.65, 0.16]].forEach(([x, z, r], i) => { const s = i ? twin(S0) : S0; s.scale.setScalar(0.4); s.position.set(x * 1.35 - 0.9, 0.24 - z * 0.16, z); s.rotation.set(-0.95, r, 0); g.add(s); sar.push(s); });
  const tag = (t, w, x, y, z) => { const l = label(t, { w, h: 0.44 }); l.position.set(x, y, z); l.rotation.x = -0.25; g.add(l); mesh(cyl(0.012, 0.012, 0.4, 8), std("#dddddd"), g, x, y - 0.3, z - 0.03); }; tag("tuna", 1.1, -2.35, 0.36, 1.0); tag("sardines", 1.5, 2.35, 0.22, 1.45);
  g.userData = { T, S0 }; return g;
}
export function lakeBed(parent, S, y = -2) {
  const g = new THREE.Group(); parent.add(g); const R = rng(15), G = new THREE.PlaneGeometry(30, 12, 90, 36), p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.12 * Math.sin(p.getX(i) * 1.1) + 0.1 * Math.sin(p.getY(i) * 1.7 + p.getX(i))); G.computeVertexNormals(); const b = mesh(G, real("s844Bed", "#8b8458", { roughness: 1 }), g, 0, y, -2); b.rotation.x = -Math.PI / 2; b.castShadow = false;
  const blade = grid(11, 2, (u, v) => { const w = 0.05 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.15 + 0.85 * u)), 0.6), x = v * 2 - 1; return [x * w + 0.16 * Math.sin(u * 5), u, 0.05 * x * x * w + 0.1 * Math.sin(u * 4 + 1)]; }), n = S.hq ? 340 : 170, I = new THREE.InstancedMesh(blade, new THREE.MeshPhysicalMaterial({ color: "#ffffff", side: THREE.DoubleSide, roughness: 0.5 }), n); I.castShadow = I.receiveShadow = true; for (let i = 0; i < n; i++) { const x = (R() < 0.5 ? -1 : 1) * (0.4 + R() * 8), z = -5.5 + R() * 4; M4.compose(V(x, y - 0.05, z), QT.setFromEuler(new THREE.Euler((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3)), V(1.2, 0.7 + R() * 1.7, 1.2)); I.setMatrixAt(i, M4); I.setColorAt(i, cc(["#5b8a35", "#3f6d2c", "#7fa345"][i % 3])); } g.add(I); return g;
}
const WL = 1.25;
export default {
  id: "s8-4-4", book: "s8", poster: 3, sec: "4.4", title: { en: "Why did these eggs break?", vi: "Vì sao những quả trứng này bị vỡ?" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "People sprayed DDT to kill insects. Then osprey eggs began to break. Why?", vi: "Tổ của ó cá bên hồ. Người ta phun DDT để diệt côn trùng, vậy mà trứng ó cá lại vỡ. Vì sao?", caps: [[0.8, 9, "DDT kills insects."], [4.2, 9, "Why did <b>osprey eggs</b> break?"]], cam: [[0, [3.0, 2.3, 6.6], [0, 1.0, 0]], [2.2, [2.8, 2.2, 6.4], [0, 1.0, 0]], [7.0, [0.95, 1.6, 1.75], [0.28, 0.08, 0.3]], [9, [0.92, 1.55, 1.68], [0.28, 0.08, 0.3]]] },
    { name: "Algae", dur: 11, stack: true, en: "The orange dots are a model of DDT. It does not break down, and tiny algae take it in.", vi: "Hạt màu cam là mô hình của DDT. DDT bền vững: không bị phân hủy. Tảo nhỏ trong nước hấp thụ DDT.", caps: [[0.8, 11, "<b class='hi'>DDT</b> is <b>persistent</b>: it stays."], [5.0, 11, "Tiny <b class='lo'>algae</b> take it in."]], cam: [[0, [0.4, 0.6, 9.2], [0, 0.1, 0]], [5, [0, 0.2, 7.6], [0, 0, 0]], [11, [-0.5, 0.1, 6.4], [0, -0.05, 0]]] },
    { name: "Water flea", dur: 13, flow: true, en: "A water flea eats algae all its life. The DDT stays in its body and builds up. This is called bioaccumulation.", vi: "Bọ nước ăn tảo suốt đời. DDT không mất đi nên tích tụ dần trong cơ thể: tích lũy sinh học.", caps: [[0.8, 6.8, "A <b class='lo'>water flea</b> eats algae all its life."], [7.0, 13, "DDT builds up: <b class='hi'>bioaccumulation</b>."]], cam: [[0, [1.6, 0.8, 10.2], [0.5, 0.1, 0]], [6, [0.7, 0.5, 8.4], [0.4, 0.08, 0]], [13, [-0.6, 0.5, 8.1], [0.35, 0.08, 0]]] },
    { name: "Up the chain", dur: 17, flow: true, en: "At each step up the food chain, there is more DDT. This is biomagnification. DDT is toxic and makes eggshells thin. The sizes are not to scale.", vi: "Cá vược ăn nhiều bọ nước, ó cá ăn nhiều cá: nồng độ DDT tăng dần theo chuỗi thức ăn. DDT độc, làm vỏ trứng mỏng. Kích thước không theo tỉ lệ.", caps: [[0.6, 4.6, "A perch eats many water fleas."], [4.8, 8.4, "An osprey eats many perch."], [8.6, 12.5, "More DDT up the chain: <b class='hi'>biomagnification</b>."], [13.2, 17, "<b class='hi'>Toxic</b> DDT makes eggshells thin."]], cam: [[0, [-1.6, 0.35, 6.6], [-0.75, -0.1, 0]], [4.4, [-1.0, 0.35, 6.3], [-0.6, -0.1, 0]], [7.4, [0.2, 1.6, 12.6], [-0.1, 1.15, 0]], [12.6, [0.2, 1.6, 12.2], [-0.1, 1.15, 0]], [12.61, [1.2, 1.75, 2.1], [0.27, 0.12, 0.22]], [17, [0.85, 1.4, 1.5], [0.28, 0.08, 0.32]]] },
    { name: "Fish counter", dur: 9, stack: true, en: "Mercury builds up too. Big tuna live long and eat fish, so they have more than sardines.", vi: "Ở chợ cá: thủy ngân trong biển cũng tích lũy như vậy. Cá ngừ lớn sống lâu và ăn cá khác nên chứa nhiều hơn cá mòi.", caps: [[0.8, 9, "Mercury builds up too."], [4.0, 9, "Big tuna have <b class='hi'>more</b>."]], cam: [[0, [1.6, 3.4, 7.9], [0.1, 0.35, 0.1]], [9, [-0.5, 3.2, 7.6], [-0.15, 0.35, 0.1]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "One perch is 1 year old, and the other is 8. Which has more DDT?", ans: "The older one! It has eaten more.", vi: "Hai con cá vược cùng hồ, cùng thức ăn. Con 1 tuổi hay con 8 tuổi chứa nhiều DDT hơn?", caps: [[0.6, 10, "Same lake, same food."], [2.4, 10, "Which perch has more DDT?"], [10.5, 14, "<b class='big'>The older one!</b>"]], cam: [[0, [0.5, 0.3, 8.2], [0, -0.15, 0]], [10, [-0.3, 0.2, 7.8], [0, -0.15, 0]], [14, [0.2, 0.2, 7.5], [0, -0.15, 0]]] }
  ],
  async build(S) {
    const { scene, key } = S, base = key.position.clone();
    const under = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8fd0c4"); l.addColorStop(0.45, "#2f8a8c"); l.addColorStop(1, "#0d3b48"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; const q = rng(4); for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(225,255,235,.10)"; const x = q() * 960, w = 20 + q() * 60; c.beginPath(); c.moveTo(x, -20); c.lineTo(x + w, -20); c.lineTo(x + w * 1.8 - 130, 520); c.lineTo(x - 130, 520); c.fill(); } for (let i = 0; i < 40; i++) { c.fillStyle = "rgba(150,215,120,.16)"; c.beginPath(); c.arc(q() * 960, q() * 540, 6 + q() * 26, 0, 7); c.fill(); } });
    const lake = backdrop((c) => { shore(c, 250); const l = c.createLinearGradient(0, 250, 0, 540); l.addColorStop(0, "#b9d3da"); l.addColorStop(1, "#5d8c9c"); c.fillStyle = l; c.fillRect(0, 250, 960, 290); c.filter = "blur(4px)"; const q = rng(2); for (let i = 0; i < 80; i++) { c.fillStyle = q() < 0.5 ? "rgba(235,245,245,.35)" : "rgba(60,95,80,.22)"; c.fillRect(q() * 960, 256 + q() * 280, 40 + q() * 160, 2 + q() * 4); } });
    const shop = backdrop((c) => { c.fillStyle = "#33424b"; c.fillRect(0, 0, 960, 540); c.filter = "blur(18px)"; const q = rng(6); for (let i = 0; i < 26; i++) { c.fillStyle = ["rgba(255,214,150,.5)", "rgba(190,220,235,.35)", "rgba(120,150,165,.5)"][i % 3]; c.beginPath(); c.arc(q() * 960, q() * 300, 12 + q() * 40, 0, 7); c.fill(); } });
    const N = nest(scene), O = osprey(); scene.add(O); const od = dose(O, inBody(O.userData.body, 110, 5, 0.12, 0.72, 0.85), 0.042);
    // micro world
    const mi = new THREE.Group(); scene.add(mi); const R = rng(41), NA = 26, cells = []; for (let i = 0; i < NA; i++) { const a = i * 2.4, r = 0.55 + 2.5 * Math.sqrt(i / NA); cells.push({ p: V(Math.cos(a) * r * 1.35, Math.sin(a) * r * 0.75 + 0.15, (R() - 0.5) * 2.2), r: 0.2 + R() * 0.14, t: 4.4 + 4.2 * R(), s: V((R() - 0.5) * 6, 3 + R() * 1.5, (R() - 0.5) * 2) }); }
    const algM = real("s844Alga", "#79b83a", { roughness: 0.75, clearcoat: 0.12, envMapIntensity: 0.3 }), alg = new THREE.InstancedMesh(sphere(1, 28, 20), algM, NA); alg.castShadow = alg.receiveShadow = true; alg.frustumCulled = false; mi.add(alg); const wall1 = new THREE.InstancedMesh(sphere(1.1, 28, 20), glass("#dff7c8", 0.8), NA); wall1.frustumCulled = false; mi.add(wall1);
    const md = dots(NA + 26, 0.075, ddtMat()); md.mesh.renderOrder = 20; mi.add(md.mesh); const fl = waterFlea(); scene.add(fl); const slot = inBody(fl.userData.body, 10, 8, 0.34, 0.66, 0.6);
    // lake
    const lk = new THREE.Group(); scene.add(lk); lakeBed(lk, S, -2.3); wall(44, 24.75, lk, 0, WL - 0.92, -9, (c) => { shore(c, 250); const l = c.createLinearGradient(0, 250, 0, 540); l.addColorStop(0, "#6fb7b4"); l.addColorStop(0.35, "#2f8088"); l.addColorStop(1, "#0f3f4c"); c.fillStyle = l; c.fillRect(0, 250, 960, 290); });
    const sfG = new THREE.PlaneGeometry(40, 10, 160, 40), sf = mesh(sfG, new THREE.MeshBasicMaterial({ color: "#86c8d0", transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }), lk, 0, WL, -4.1); sf.rotation.x = -Math.PI / 2; sf.castShadow = false; sf.renderOrder = 4;
    const post = mesh(new THREE.LatheGeometry([[0.001, 0], [0.3, 0], [0.27, 0.3], [0.27, 3.5], [0.24, 3.62], [0.001, 3.64]].map((p) => new THREE.Vector2(...p)), 40), real("s844Bark", "#8d7358", { roughness: 1 }), lk, 3.05, -2.2, 0); post.receiveShadow = true;
    const pe = perch(); pe.scale.setScalar(1.18); scene.add(pe); const pd = dose(pe, inBody(pe.userData.body, 34, 3, 0.25, 0.75, 0.8), 0.045), old = perch(); scene.add(old); const qd = dose(old, inBody(old.userData.body, 46, 11, 0.22, 0.78, 0.8), 0.034), p2 = perch(); scene.add(p2); const kd = dose(p2, inBody(p2.userData.body, 6, 12, 0.3, 0.75, 0.6), 0.075);
    const more = [[-6.6, 0.1, -4.2, 0.75], [6.0, -0.5, -3.4, 0.75], [7.0, 0.4, -4.4, 0.7]].map(([x, y, z, s]) => { const f = twin(pe); f.position.set(x, y, z); f.scale.setScalar(s); lk.add(f); f.children.filter((o) => o.isInstancedMesh).forEach((o) => f.remove(o)); return f; });
    const lf = waterFlea(); lf.scale.setScalar(0.5); lf.position.set(-3.45, -0.1, 0); lk.add(lf); const fd = dose(lf, inBody(lf.userData.body, 10, 8, 0.34, 0.66, 0.6), 0.1), small = [0, 1, 2, 3, 4, 5].map(() => { const f = twin(lf); lk.add(f); f.scale.setScalar(0.17); f.children.filter((o) => o.isInstancedMesh).forEach((o) => f.remove(o)); return f; });
    const sd = dots(6, 0.045, ddtMat()); sd.mesh.renderOrder = 20; lk.add(sd.mesh);
    const A1 = arc(lk, V(-2.75, 0.25, 0.3), V(-1.3, 0.12, 0.3), 0.7), A2 = arc(lk, V(1.0, 0.65, 0.35), V(2.35, 1.95, 0.3), 0.75), run = dots(8, 0.075, ddtMat()); run.mesh.renderOrder = 21; lk.add(run.mesh);
    const nm = (t, w, x, y, z) => { const l = label(t, { w, h: 0.48 }); l.position.set(x, y, z); l.material.depthTest = false; l.renderOrder = 30; scene.add(l); return l; }, L1 = nm("water flea", 1.9, -3.4, -1.12, 0.4), L2 = nm("perch", 1.2, 0.05, -0.95, 0.4), L3 = nm("osprey", 1.35, 3.05, 0.95, 0.45), T1 = nm("1 year", 1.3, -2.0, -1.0, 0.4), T2 = nm("8 years", 1.45, 1.4, -1.25, 0.4), MK = market(scene);
    const tmp = V(0, 0, 0), all = [N, O, mi, fl, lk, pe, old, p2, L1, L2, L3, T1, T2, MK];
    return function frame(k, t, time) {
      all.forEach((o) => { o.visible = false; }); const nestOn = k === 0 || (k === 3 && t > 12.6), water = k === 1 || k === 2; key.position.copy(base); S.key.color.set("#fff3e2"); S.hemi.intensity = 0.7; key.intensity = 2.8; S.rim.intensity = 1.6; S.fill.intensity = 0.7; scene.environmentIntensity = 0.6;
      pe.userData.u.T.value = time * 4.5; old.userData.u.T.value = time * 3.2; p2.userData.u.T.value = time * 5;
      if (nestOn) { N.visible = O.visible = true; scene.background = lake; O.position.set(-0.72, 0.1, -0.62); O.rotation.y = -0.5; O.rotation.z = 0.012 * Math.sin(time * 1.3); O.scale.setScalar(1.0); od.show(0); key.position.set(4, 7, 5); key.intensity = 3.1; return; }
      if (water) {
        scene.background = under; mi.visible = true; const flea = k === 2; fl.visible = flea; key.intensity = 2.5; S.hemi.intensity = 0.95; let n = 0; const mouth = V(0.62, 0.3, 0); if (flea) { fl.position.y = 0.05 * Math.sin(time * 1.7); fl.rotation.z = 0.03 * Math.sin(time * 1.2); }
        cells.forEach((c, i) => {
          tmp.copy(c.p).add(V(0.09 * Math.sin(time * 0.7 + i), 0.08 * Math.sin(time * 0.9 + i * 2), 0)); let r = c.r, d = 1;
          if (flea) { if (i < 10) { const a = 1.0 + i * 0.95, p = lin(t, a, a + 2.4), e = p * p * (3 - 2 * p), st = V(2.6 + 1.5 * Math.sin(i * 2.1), 0.5 + 1.6 * Math.cos(i * 1.7), 0.5 * Math.sin(i * 3)); tmp.copy(st).lerp(mouth, e); r = 0.17 * (1 - seg(t, a + 2.1, a + 2.6)); const q = seg(t, a + 2.2, a + 3.4), w = fl.localToWorld(slot[i].clone()); md.set(n++, tmp.clone().lerp(w, q), 1.05); d = 0; } else { tmp.set((i % 2 ? 1 : -1) * (2.7 + (i % 5) * 0.35), -1.6 + ((i * 0.37) % 1) * 3.6, -1.2 - (i % 3) * 0.6); r = c.r * 0.7; } }
          else { const q = seg(t, c.t - 2.4, c.t); md.set(n++, c.s.clone().add(V(0.15 * Math.sin(time + i), -0.35 * t, 0)).lerp(tmp, q), 1); d = 0; }
          if (d) md.set(n++, tmp, 0.8); M4.compose(tmp, QI, V(r, r, r)); alg.setMatrixAt(i, M4); wall1.setMatrixAt(i, M4);
        });
        for (let i = 0; i < 26; i++) { if (flea) { md.set(n++, tmp.set(0, 0, 0), 0); continue; } md.set(n++, tmp.set(((i * 0.618) % 1 - 0.5) * 9, 3.2 - ((i * 0.37 + t * 0.045) % 1) * 5.4, -1.5 + ((i * 0.77) % 1) * 2), seg(t, 0, 1) * 0.8); }
        md.done(); alg.instanceMatrix.needsUpdate = wall1.instanceMatrix.needsUpdate = true; return;
      }
      if (k === 4) { MK.visible = true; scene.background = shop; key.intensity = 2.6; return; }
      lk.visible = true; scene.background = under; const quiz = k === 5; A1.set(0); A2.set(0); run.mesh.visible = sd.mesh.visible = false; lf.visible = !quiz; post.visible = !quiz; small.forEach((f) => { f.visible = false; }); more.forEach((f, i) => { f.visible = !quiz; f.position.x = [-6.6, 6.0, 7.0][i] + 0.35 * Math.sin(time * 0.25 + i * 2); });
      if (quiz) { old.visible = p2.visible = T1.visible = T2.visible = true; old.scale.setScalar(1.4); old.position.set(1.3, -0.12 + 0.04 * Math.sin(time), 0); p2.scale.setScalar(0.72); p2.position.set(-2.0, -0.1 + 0.04 * Math.sin(time * 1.3 + 1), 0); const a = seg(t, 10.2, 12.2); qd.show(a, time); kd.show(a, time); return; }
      pe.visible = O.visible = L1.visible = L2.visible = L3.visible = true; pe.position.set(0, -0.05 + 0.04 * Math.sin(time), 0); pe.rotation.y = Math.PI; { const z = seg(t, 5.2, 6.6); lf.visible = L1.visible = z > 0.02; lf.scale.setScalar(0.5 * Math.max(0.02, z)); L1.scale.setScalar(Math.max(0.02, z)); L3.visible = t > 5.2; } O.position.set(2.98, 1.42, 0); O.rotation.y = Math.PI + 0.55; O.rotation.z = 0; O.scale.setScalar(1.05); lf.position.y = -0.1 + 0.05 * Math.sin(time * 1.6); fd.show(1, time); let ate = 0; sd.mesh.visible = true;
      small.forEach((f, i) => { const a = 0.6 + i * 0.5, p = lin(t, a, a + 1.5), e = p * p * (3 - 2 * p), o = i * 1.9; f.visible = p < 1; tmp.set(-3.1 + 0.55 * Math.cos(o), 0.6 * Math.sin(o) - 0.1, 0.1).lerp(V(-1.38, -0.14, 0), e); f.position.copy(tmp); f.position.y -= 0.02; sd.set(i, tmp, p < 1 ? 1 : 0); ate += seg(t, a + 1.4, a + 2.1) / 6; }); sd.done(); pd.show(ate, time);
      const w = seg(t, 7.2, 8.2), h = seg(t, 6.6, 7.6); A1.set(w); A2.set(h); od.show(seg(t, 7.2, 10.2), time); run.mesh.visible = h > 0.9; for (let i = 0; i < 8; i++) { const u = (t * 0.4 + i / 8) % 1; run.set(i, A2.cv.getPoint(u * 0.95), 0.9 * Math.min(1, u * 8, (1 - u) * 8)); } run.done();
    };
  }
};

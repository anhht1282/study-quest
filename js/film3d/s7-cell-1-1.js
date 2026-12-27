// Film "What is inside a cell?" - Science 7, topics 1.1 Plant cells and 1.2 Animal cells: the parts, their jobs, what an animal cell does not have.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, fade, mesh, sphere, cyl, std, studio, backdrop, radial, dots, bench, LOOKS } from "./core.js";
import { tag } from "./s8-1-1.js";
import { grid, loft } from "./s8-4-4.js";
import { joinGeo } from "./s7-1-3.js";
import { live } from "./s7-7-3.js";

LOOKS.s7cellWall = `float a = vn(vec3((q.x + q.y) * 26., (q.x - q.y) * 3., q.z * 26.)), b = vn(vec3((q.x + q.y) * 3., (q.x - q.y) * 26., q.z * 9.)), n = vn(q * 3.); float f = max(a, b); hgt = .014 * f; tint = vec3(.62 + .5 * f) * (.86 + .24 * n);`;
LOOKS.s7cellNuc = `vec2 c = cells(q * 8.5); float p = smoothstep(.10, .24, c.x), n = vn(q * 5.); hgt = .02 * p + .02 * n; tint = mix(vec3(.45, .40, .55), vec3(1.), p) * (.75 + .5 * n);`;
LOOKS.s7cellChl = `vec2 c = cells(q * 11.); float p = smoothstep(.36, .16, c.x); hgt = .006 * p; tint = mix(vec3(1.12, 1.14, .9), vec3(.42, .62, .40), p);`;
LOOKS.s7cellPart = `float n = vn(q * 40.); hgt = .003 * n; tint = vec3(.86 + .26 * n);`;
LOOKS.s7cellRadish = `float n = vn(q * vec3(3., 30., 3.)), m = vn(q * 2.); hgt = .006 * n; tint = mix(vec3(1.), vec3(.93, .90, .82), n * .6) * mix(vec3(.80, 1.02, .62), vec3(1.), smoothstep(1.35, .75, q.y + .3 * m));`;
// a green leaf; uZ 0 .. 1 brings out the cells
LOOKS.s7cellLeaf = `float az = abs(q.z), wd = max(.001, .95 * pow(max(0., 1. - pow(abs(q.x + .1) / 1.72, 2.2)), .8)), n = vn(q * vec3(4., 0., 4.)); vec2 cl = cells(vec3(q.x, .2, q.z) * 9.); float mid = 1. - smoothstep(.010, .030, az - .008 * (1.7 - q.x)); float sv = abs(fract((q.x - az * .85) * 3.1) - .5) * 2.; float side = 1. - smoothstep(.02, .10, sv); float net = 1. - smoothstep(.02, .10, cl.y - cl.x);
  vec3 c = mix(vec3(.085, .27, .035), vec3(.16, .40, .06), n); c = mix(c, vec3(.34, .55, .17), max(mid, side * .8)); c = mix(c, vec3(.20, .42, .09), net * .35);
  if (uZ > .001) { vec3 w = vec3(q.x, .4, q.z) + .012 * vec3(sin(q.z * 40.), 0., sin(q.x * 37.)); vec2 k = cells(w * vec3(13., 1., 17.)), g = cells(w * 78.); float wl = smoothstep(.02, .10, k.y - k.x), dt = smoothstep(.40, .28, g.x) * smoothstep(.12, .24, k.y - k.x); vec3 m = mix(vec3(.62, .74, .36), vec3(.35, .56, .13) * (.8 + .4 * n), wl); m = mix(m, vec3(.045, .25, .02), dt); c = mix(c, m, uZ); net *= 1. - uZ; hgt = .004 * uZ * (1. - wl) + .003 * uZ * dt; }
  diffuseColor.rgb = c; hgt += (1. - uZ) * (.012 * side + .02 * mid + .004 * net); tint = vec3(1.);`;

const M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler(), P = V(0, 0, 0), cc = (c) => new THREE.Color(c), v2 = (a) => a.map((p) => new THREE.Vector2(...p));

// ------------------------------------------------------------------ outlines and hollow shells
/** points round a rounded box: [x, y, normal x, normal y] */
export function boxLine(hx, hy, r, n = 12) {
  const o = [], C = [[hx - r, hy - r, 0], [r - hx, hy - r, 1], [r - hx, r - hy, 2], [hx - r, r - hy, 3]];
  C.forEach(([x, y, k], i) => { for (let j = 0; j <= n; j++) { const a = (k + j / n) * Math.PI / 2; o.push([x + r * Math.cos(a), y + r * Math.sin(a), Math.cos(a), Math.sin(a)]); } const q = C[(i + 1) % 4], a = (k + 1) * Math.PI / 2, x0 = x + r * Math.cos(a), y0 = y + r * Math.sin(a), x1 = q[0] + r * Math.cos(a), y1 = q[1] + r * Math.sin(a); for (let j = 1; j < n; j++) o.push([lerp(x0, x1, j / n), lerp(y0, y1, j / n), Math.cos(a), Math.sin(a)]); });
  return o;
}
/** the soft round outline of the animal cell */
export const blobLine = (hx, hy, n = 96) => Array.from({ length: n }, (_, j) => { const a = j / n * Math.PI * 2, r = 1 + 0.05 * Math.sin(2 * a + 0.6) + 0.035 * Math.sin(3 * a + 2) + 0.018 * Math.sin(5 * a), x = Math.cos(a), y = Math.sin(a), l = Math.hypot(x * hy, y * hx); return [x * hx * r, y * hy * r, x * hy / l, y * hx / l]; });
/** skin over an outline: path = [[share of the outline, outward shift, z], ...] */
export function skin(line, path, warp) {
  const m = line.length, pos = [], idx = []; path.forEach(([s, d, z]) => line.forEach(([x, y, nx, ny]) => { const p = [x * s + nx * d, y * s + ny * d, z]; if (warp) warp(p); pos.push(...p); }));
  for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; idx.push(a, b, b + m, a, b + m, a + m); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
/** path of an open dish: flat back at -hz, round edge rc, straight up to zc; d = inset */
function dish(d, hz, rc, zc, sgn = 1) { const o = [], z0 = -(hz - d), r = rc - d; for (let i = 0; i <= 10; i++) o.push([0.001 + 0.999 * i / 10, -rc * i / 10, z0]); for (let i = 1; i <= 9; i++) { const a = i / 9 * Math.PI / 2; o.push([1, -rc + r * Math.sin(a), z0 + r * (1 - Math.cos(a))]); } for (let i = 1; i <= 6; i++) o.push([1, -d, lerp(z0 + r, zc, i / 6)]); return o.map(([s, q, z]) => [s, q, z * sgn]); }
const warpP = (p) => { const [x, y, z] = p; p[0] = x + 0.05 * Math.sin(y * 1.9 + 0.7); p[1] = y + 0.055 * Math.sin(x * 1.3 + 0.4) + 0.02 * Math.sin(x * 3.1); p[2] = z + 0.03 * Math.sin(x * 2 + y); };

/** a thin clear skin, brighter at its edge */
export function film(color, base, edge, o = {}) {
  const m = new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.1, transparent: true, depthWrite: false, side: THREE.DoubleSide }, o)), u = m.userData.u = { uA: { value: 1 } };
  m.onBeforeCompile = (s) => { s.uniforms.uA = u.uA; s.fragmentShader = "uniform float uA;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.); diffuseColor.a = uA * clamp(${base.toFixed(2)} + ${edge.toFixed(2)} * fr + .3 * max(0., max(outgoingLight.r, outgoingLight.b) - 1.), 0., .96);\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => "s7cell-film" + base + edge; return m;
}
const paint = (G, f) => { const p = G.attributes.position, c = new Float32Array(p.count * 3), k = cc("#fff"); for (let i = 0; i < p.count; i++) { f(k, p.getX(i), p.getY(i), p.getZ(i)); c.set([k.r, k.g, k.b], i * 3); } G.setAttribute("color", new THREE.BufferAttribute(c, 3)); G.deleteAttribute("uv"); G.deleteAttribute("aW"); return G; };

/** half a bean, cut open at z = 0: face(x, y share -1..1) -> [depth, colour] */
function bean(hx, hy, hz, outer, face, nx, ny) {
  const H = (x) => hy * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / hx, 2.6)), 1 / 2.6), line = []; for (let j = 0; j < 44; j++) { const a = j / 44 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), l = Math.pow(Math.pow(Math.abs(c), 2.6) + Math.pow(Math.abs(s), 2.6), -1 / 2.6); line.push([c * l * hx, s * l * hy, 0, 0]); }
  const path = Array.from({ length: 10 }, (_, i) => { const a = i / 9 * Math.PI / 2; return [Math.max(0.001, Math.sin(a)), 0, -hz * Math.cos(a)]; }), O = cc(outer), back = paint(skin(line, path), (k) => k.copy(O)); const pos = [], col = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = -Math.cos(i / nx * Math.PI) * hx * 0.5 + (i / nx * 2 - 1) * hx * 0.5, s = j / ny * 2 - 1, [z, c] = face(x, s, H(x)); pos.push(x, s * H(x), z); col.push(c.r, c.g, c.b); if (i < nx && j < ny) { const a = j * (nx + 1) + i; idx.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); } }
  const F = new THREE.BufferGeometry(); F.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); F.setIndex(idx); F.computeVertexNormals(); F.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); const attr = ["position", "normal", "color"]; [back, F].forEach((g) => { for (const k of Object.keys(g.attributes)) if (!attr.includes(k)) g.deleteAttribute(k); }); return joinGeo([back, F]);
}
/** a mitochondrion cut open: the inner skin makes deep folds. Length 1 */
export function mitoGeo(nx, ny) {
  const lo = cc("#7c1e10"), hi = cc("#ffc08a"), rim = cc("#f07a3e"), c = cc("#fff");
  return bean(0.5, 0.235, 0.2, "#ea6d38", (x, s, h) => { const edge = Math.min((1 - Math.abs(s)) * h, 0.5 - Math.abs(x)), rm = 1 - smooth(0.022, 0.045, edge), per = 0.098, i = Math.round(x / per), l = Math.abs(x + 0.012 * Math.sin(s * 5) - i * per) / per, part = i % 2 ? smooth(0.62, 0.42, s) : smooth(-0.62, -0.42, s), fold = (1 - smooth(0.17, 0.33, l)) * part, k = Math.max(fold, rm); c.copy(lo).lerp(hi, fold).lerp(rim, rm); return [-0.105 * (1 - k), c]; }, nx, ny);
}
/** a chloroplast cut open: green stacks inside */
function chlOpenGeo() {
  const bed = cc("#4f9a35"), rim = cc("#77c94e"), c = cc("#fff"), dk = cc("#0f5a1a"), lt = cc("#2f8a2a"); const g = [bean(0.5, 0.3, 0.2, "#4fae33", (x, s, h) => { const e = Math.min((1 - Math.abs(s)) * h, 0.5 - Math.abs(x)), r = 1 - smooth(0.02, 0.05, e); c.copy(bed).lerp(rim, r); return [-0.1 * (1 - r), c]; }, 40, 16)];
  [[-0.35, 0, 4], [-0.22, 0.09, 5], [-0.2, -0.11, 4], [-0.07, 0.02, 6], [0.07, 0.13, 4], [0.09, -0.1, 5], [0.22, 0.04, 6], [0.35, -0.02, 4]].forEach(([x, y, n], i) => { for (let k = 0; k < n; k++) { const d = new THREE.CylinderGeometry(0.056, 0.056, 0.019, 16); d.translate(x + 0.004 * Math.sin(k * 5 + i), y + (k - (n - 1) / 2) * 0.026, -0.045); g.push(paint(d, (q, X, Y) => q.copy(k % 2 ? dk : lt))); } });
  [[-0.28, 0.05, 0.16], [-0.13, -0.05, 0.18], [0.0, 0.08, 0.16], [0.16, 0.0, 0.18], [0.28, 0.02, 0.14], [0.0, -0.07, 0.2]].forEach(([x, y, w]) => { const b = new THREE.BoxGeometry(w, 0.012, 0.06); b.translate(x, y, -0.06); g.push(paint(b, (q) => q.copy(dk))); }); return joinGeo(g);
}

// ------------------------------------------------------------------ the plant cell
const HX = 3.0, HY = 1.72, HZ = 1.35, WT = 0.24, ZC = 0.42, ZM = 0.74;
const CHL = [[-2.45, 1.02, 0.9], [-1.62, 1.2, 0.05], [-0.62, 1.22, 0.1], [0.42, 1.24, -0.08], [1.42, 1.18, 0.12], [2.36, 1.02, -0.8], [2.5, 0.12, 1.5], [2.36, -0.86, 0.75], [1.5, -1.2, -0.05], [0.5, -1.22, 0.1], [-0.6, -1.2, -0.1], [-1.55, -1.18, 0.12]], OPEN = [2, 9];
const CHB = [[-1.2, 0.85, -0.8, 0.4], [0.2, -0.8, -0.9, 0], [1.6, 0.7, -0.9, 0.7], [2.3, -0.3, -0.8, 1.4], [-2.3, 0.4, -0.8, 1.2], [-1.7, -0.7, -0.8, 0.2], [0.9, 0.9, -0.9, 0]];
const MIT = [[-1.12, 1.2, 0.35], [0.94, 1.24, -0.3], [2.5, 0.6, 1.3], [2.44, -0.38, 1.8], [1.0, -1.24, 0.25], [-0.06, -1.24, -0.2], [-1.08, -1.2, 0.3], [-2.46, 0.52, 1.9], [-2.4, -1.0, 2.4], [1.9, 1.16, -0.5]], MZ = 0.36;
const NUC = V(-1.92, -0.28, 0.34);
function plantCell(parent, hq) {
  const g = new THREE.Group(), o = { g }; parent.add(g); const L = boxLine(HX, HY, 0.55), rc = 0.5, wall = o.wall = real("s7cellWall", "#d3dd9c", { roughness: 0.62, side: THREE.DoubleSide, emissive: "#b8d048", emissiveIntensity: 0 });
  mesh(skin(L, dish(0, HZ, rc, ZC), warpP), wall, g); mesh(skin(L, dish(WT, HZ, rc, ZC), warpP), wall, g); mesh(skin(L, Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [1, -WT * u, ZC + 0.05 * Math.pow(Math.sin(Math.PI * u), 0.6)]; }), warpP), wall, g);
  o.lid = new THREE.Group(); g.add(o.lid); o.lidM = mesh(skin(L, dish(0, HZ, rc, -ZC, -1), warpP), real("s7cellWall", "#c9d78a", { roughness: 0.62, side: THREE.DoubleSide }), o.lid);
  o.memM = film("#ffab7d", 0.16, 0.75, { emissive: "#ff7a3a", emissiveIntensity: 0.10 }); const mem = mesh(skin(L, dish(WT + 0.035, HZ, rc, ZM), warpP), o.memM, g); mem.castShadow = false; mem.renderOrder = 5;
  o.edgeM = std("#ff9a62", { roughness: 0.3, emissive: "#ff6a2a", emissiveIntensity: 0.35 }); const E = L.map(([x, y, nx, ny]) => { const p = [x - nx * (WT + 0.035), y - ny * (WT + 0.035), ZM]; warpP(p); return V(...p); }); const edge = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(E, true), 300, 0.017, 8, true), o.edgeM, g); edge.castShadow = false;
  // cytoplasm: clear jelly up to z = 0.3
  o.jelM = film("#3fb6c6", 0.54, 0.2, { roughness: 0.2, emissive: "#5fc8c0", emissiveIntensity: 0.10 }); const I = L.map(([x, y, nx, ny]) => [x - nx * (WT + 0.05), y - ny * (WT + 0.05), 0, 0]); const jel = mesh(skin(I, Array.from({ length: 24 }, (_, i) => [0.001 + 0.999 * i / 23, 0, 0.3 + 0.10 * Math.pow(i / 23, 14)]), (p) => { warpP(p); p[2] += 0.02 * Math.sin(p[0] * 3) * Math.cos(p[1] * 4); }), o.jelM, g); jel.castShadow = false; jel.renderOrder = 4;
  // sap vacuole: a large bag of liquid
  o.vacM = film("#6db8ff", 0.42, 0.55, { emissive: "#4aa8ff", emissiveIntensity: 0.10, side: THREE.FrontSide }); const vg = new THREE.SphereGeometry(1, 72, 48), vp = vg.attributes.position, sg = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e); for (let i = 0; i < vp.count; i++) { const x = vp.getX(i), y = vp.getY(i), z = vp.getZ(i); vp.setXYZ(i, 0.62 + sg(x, 0.8) * 1.6 + 0.06 * Math.sin(y * 4), sg(y, 0.8) * 0.88 + 0.07 * Math.sin(x * 4 + 1) + 0.04 * Math.sin(x * 9), -0.12 + sg(z, 0.85) * 0.8 + 0.03 * Math.sin(x * 6 + y * 3)); } vg.computeVertexNormals(); o.vac = mesh(vg, o.vacM, g); o.vac.castShadow = false; o.vac.renderOrder = 6;
  const R = rng(19); o.sugar = dots(46, 0.03, std("#ffffff", { roughness: 0.3, emissive: "#ffffff", emissiveIntensity: 0.35 })); o.sugar.mesh.castShadow = false; g.add(o.sugar.mesh); o.sp = Array.from({ length: 46 }, () => { const a = R() * 6.28, b = Math.acos(2 * R() - 1), r = 0.82 * Math.cbrt(R()); return [0.62 + 1.45 * r * Math.sin(b) * Math.cos(a), 0.78 * r * Math.sin(b) * Math.sin(a), 0.05 + 0.6 * r * Math.cos(b), R() * 6]; });
  o.nuc = mesh(sphere(1, 56, 40), real("s7cellNuc", "#8a4fc4", { roughness: 0.42, clearcoat: 0.4, emissive: "#7a34d8", emissiveIntensity: 0.05 }), g, NUC.x, NUC.y, NUC.z); o.nuc.scale.set(0.56, 0.5, 0.42);
  o.chlM = real("s7cellChl", "#4db232", { roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3, emissive: "#55d025", emissiveIntensity: 0 }); o.opM = real("s7cellPart", "#ffffff", { roughness: 0.4, clearcoat: 0.4, vertexColors: true, emissive: "#55d025", emissiveIntensity: 0 });
  o.chl = new THREE.Group(); g.add(o.chl); const cg = sphere(0.5, 40, 28).scale(1, 0.62, 0.42), og = chlOpenGeo(); o.chls = CHL.map(([x, y, a], k) => { const op = OPEN.includes(k), m = mesh(op ? og : cg, op ? o.opM : o.chlM, o.chl, x, y, op ? 0.44 : 0.3); m.rotation.z = a; m.scale.setScalar(op ? 0.66 : 0.6); return m; }); CHB.forEach(([x, y, z, a]) => { const m = mesh(cg, o.chlM, o.chl, x, y, z); m.rotation.z = a; m.scale.setScalar(0.6); });
  o.mitM = real("s7cellPart", "#ffffff", { roughness: 0.38, clearcoat: 0.45, vertexColors: true, emissive: "#ff7a2a", emissiveIntensity: 0.03 }); const mg = mitoGeo(hq ? 110 : 70, hq ? 24 : 16); o.mits = MIT.map(([x, y, a]) => { const m = mesh(mg, o.mitM, g, x, y, MZ); m.rotation.z = a; m.scale.setScalar(0.42); return m; });
  o.pose = (time) => {
    o.chls.forEach((m, k) => { const [x, y, a] = CHL[k]; m.position.x = x + 0.018 * Math.sin(time * 0.6 + k * 2); m.position.y = y + 0.014 * Math.cos(time * 0.5 + k); m.rotation.z = a + 0.05 * Math.sin(time * 0.35 + k); }); o.mits.forEach((m, k) => { const [x, y, a] = MIT[k]; m.position.x = x + 0.02 * Math.cos(time * 0.55 + k * 3); m.position.y = y + 0.014 * Math.sin(time * 0.6 + k); m.rotation.z = a + 0.06 * Math.sin(time * 0.4 + k * 2); });
    o.sp.forEach((s, k) => o.sugar.set(k, P.set(s[0] + 0.05 * Math.sin(time * 0.5 + s[3]), s[1] + 0.05 * Math.cos(time * 0.43 + s[3] * 2), s[2]), 1)); o.sugar.done();
  };
  return o;
}

// ------------------------------------------------------------------ the animal cell: soft, no wall
const AX = 1.95, AY = 1.55, AM = [[-1.1, 0.72, 0.5], [0.1, 1.02, -0.1], [1.18, 0.62, -0.7], [1.3, -0.35, 1.2], [0.45, -0.98, 0.2], [-0.62, -0.95, -0.35], [-1.35, -0.2, 1.35], [0.55, 0.55, 0.4]], AN = V(-0.28, -0.05, 0.36);
function animalCell(parent, hq) {
  const g = new THREE.Group(), o = { g }; parent.add(g); const L = blobLine(AX, AY), z0 = (z) => z, W = (p) => { p[2] += 0.035 * Math.sin(p[0] * 2.4 + p[1]); }, bowl = (d, zc) => { const a = []; for (let i = 0; i <= 18; i++) { const f = i / 18 * Math.PI / 2; a.push([Math.max(0.001, Math.pow(Math.sin(f), 0.8)), -d * Math.sin(f), -(1.25 - d) * Math.pow(Math.max(0, Math.cos(f)), 0.8)]); } for (let i = 1; i <= 5; i++) a.push([1 - 0.012 * i * i / 5, -d, z0(zc * i / 5)]); return a; };
  o.memM = film("#ffb08a", 0.30, 0.72, { emissive: "#ff7a3a", emissiveIntensity: 0.12 }); const m1 = mesh(skin(L, bowl(0, 0.5), W), o.memM, g); m1.castShadow = false; m1.renderOrder = 5; o.back = mesh(skin(L, bowl(0.03, 0.2), W), real("s7cellPart", "#e9a98f", { roughness: 0.5, side: THREE.DoubleSide }), g);
  o.edgeM = std("#ff9a62", { roughness: 0.3, emissive: "#ff6a2a", emissiveIntensity: 0.35 }); const E = L.map(([x, y]) => { const p = [x * 0.94, y * 0.94, 0.5]; W(p); return V(...p); }); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(E, true), 260, 0.022, 8, true), o.edgeM, g).castShadow = false;
  o.jelM = film("#3fb6c6", 0.54, 0.2, { roughness: 0.2, emissive: "#5fc8c0", emissiveIntensity: 0.10 }); const jel = mesh(skin(L, Array.from({ length: 24 }, (_, i) => [0.001 + 0.965 * i / 23, 0, 0.3 + 0.1 * Math.pow(i / 23, 14)]), (p) => { W(p); p[2] += 0.02 * Math.sin(p[0] * 3) * Math.cos(p[1] * 4); }), o.jelM, g); jel.castShadow = false; jel.renderOrder = 4;
  o.nuc = mesh(sphere(1, 56, 40), real("s7cellNuc", "#8a4fc4", { roughness: 0.42, clearcoat: 0.4, emissive: "#7a34d8", emissiveIntensity: 0.05 }), g, AN.x, AN.y, AN.z); o.nuc.scale.set(0.62, 0.55, 0.45);
  const mg = mitoGeo(hq ? 110 : 70, hq ? 24 : 16), mm = real("s7cellPart", "#ffffff", { roughness: 0.38, clearcoat: 0.45, vertexColors: true, emissive: "#ff7a2a", emissiveIntensity: 0.03 }); o.mits = AM.map(([x, y, a]) => { const m = mesh(mg, mm, g, x, y, MZ); m.rotation.z = a; m.scale.setScalar(0.46); return m; });
  const R = rng(5), d = dots(60, 0.026, std("#f6c7a8", { roughness: 0.4 })); g.add(d.mesh); d.mesh.castShadow = false; for (let k = 0; k < 60; k++) { const a = R() * 6.28, r = Math.sqrt(R()) * 0.85; d.set(k, P.set(Math.cos(a) * AX * r, Math.sin(a) * AY * r, 0.26 + R() * 0.08), 0.5 + R()); } d.done();
  o.pose = (time) => o.mits.forEach((m, k) => { const [x, y, a] = AM[k]; m.position.x = x + 0.025 * Math.cos(time * 0.5 + k * 3); m.position.y = y + 0.02 * Math.sin(time * 0.6 + k); m.rotation.z = a + 0.08 * Math.sin(time * 0.4 + k * 2); }); return o;
}

// ------------------------------------------------------------------ the leaf, the neighbours, a white radish
const LW = (x) => 0.95 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x + 0.1) / 1.72, 2.2)), 0.8);
function twig(parent) {
  const g = new THREE.Group(), u = { uZ: { value: 0 } }; parent.add(g); const LG = grid(90, 40, (a, b) => { const x = lerp(-1.8, 1.6, a), s = b * 2 - 1, z = s * LW(x) * (1 + 0.012 * Math.sin(x * 40)); return [x, 0.10 * z * z - 0.055 * x * x + 0.018 * Math.sin(z * 9 + x * 5) * Math.abs(s), z]; }); LG.setAttribute("aRest", LG.attributes.position.clone());
  const mk = (q) => live("s7cellLeaf", "#ffffff", q, { roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.35, side: THREE.DoubleSide }), main = mk(u), rest = mk({ uZ: { value: 0 } }), st = std("#6b8a3a", { roughness: 0.6 });
  [[0, 0, 0, 1.5708 - 0.12, 0, 0.18, 1], [-3.3, 1.5, -1.6, 1.3, 0.3, 0.9, 0.95], [3.3, 1.9, -1.9, 1.2, -0.3, -0.5, 1.0], [-3.0, -1.6, -1.8, 1.35, 0.1, -0.5, 0.9], [3.4, -1.4, -2.2, 1.3, 0.2, 0.7, 1.05], [0.4, 2.7, -2.6, 1.25, 0.2, 0.1, 0.95]].forEach(([x, y, z, rx, ry, rz, s], i) => { const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.set(0, ry, rz); h.scale.setScalar(s); g.add(h); const m = mesh(LG, i ? rest : main, h); m.rotation.x = rx; loft([[-3.2, -0.5, -0.25, 0.05, 0.05], [-2.5, -0.2, -0.1, 0.032, 0.032], [-1.76, -0.02, 0, 0.022, 0.022]], st, h, { n: 16, m: 8 }); });
  return { g, u };
}
function neighbours(parent) {
  const g = new THREE.Group(), L = boxLine(HX, HY, 0.55), G = skin(L, [...dish(0, HZ, 0.5, 0), ...dish(0, HZ, 0.5, 0, -1).reverse().slice(1)], warpP), list = []; parent.add(g); const cg = sphere(0.5, 22, 16).scale(1, 0.62, 0.42), cm = real("s7cellChl", "#4db232", { roughness: 0.4 }), R = rng(77);
  [[-6.1, 0.35], [6.1, -0.3], [-3.1, 3.55], [3.1, 3.5], [-2.9, -3.5], [3.3, -3.55]].forEach(([x, y], i) => { const h = new THREE.Group(); h.position.set(x, y, -0.05 * i); g.add(h); const w = mesh(G, real("s7cellWall", "#cfdc92", { roughness: 0.55, side: THREE.DoubleSide }), h); w.renderOrder = 7; list.push(w); const I = new THREE.InstancedMesh(cg, cm, 22); I.frustumCulled = false; for (let k = 0; k < 22; k++) { const a = R() * 6.28, c = Math.cos(a), s = Math.sin(a), l = 1 / Math.max(Math.abs(c), Math.abs(s)); M4.compose(P.set(c * l * 2.35, s * l * 1.15, 0.5 - R() * 1.1), QA.setFromEuler(E3.set(0, 0, R() * 3)), S3.setScalar(0.58)); I.setMatrixAt(k, M4); } h.add(I); });
  return { g, set(a) { g.visible = a > 0.01; list.forEach((w) => fade(w, 0.42 * a, 0.7)); g.scale.setScalar(1); cm.transparent = a < 0.99; cm.opacity = a; } };
}
function radish(parent) {
  const g = new THREE.Group(); parent.add(g); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(v2([[0.004, -2.0], [0.03, -1.7], [0.10, -1.25], [0.30, -0.6], [0.42, 0.2], [0.44, 0.9], [0.36, 1.35], [0.16, 1.5], [0.01, 1.5]])).getPoints(80), 60), real("s7cellRadish", "#f6f3e8", { roughness: 0.42, clearcoat: 0.3 }), g);
  const lm = std("#4d8a35", { roughness: 0.6, side: THREE.DoubleSide }), R = rng(3); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, t = 0.35 + R() * 0.25, l = 1.0 + R() * 0.35, h = new THREE.Group(); h.position.y = 1.42; h.rotation.y = a; g.add(h); mesh(grid(26, 12, (u, v) => { const s = v * 2 - 1, y = u * l, w = u < 0.35 ? 0.035 : 0.035 + 0.15 * Math.sin((u - 0.35) / 0.65 * Math.PI * 0.93) * (0.75 + 0.25 * Math.sin(u * 38)); return [0.08 + t * y * y * 0.8, y, s * w + 0.0]; }), lm, h); } return g;
}
/** a soft beam of sunlight */
function beam(parent) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { a: { value: 0 } }, vertexShader: "varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec2 u; uniform float a; void main() { float s = smoothstep(0., .5, u.x) * smoothstep(1., .5, u.x); gl_FragColor = vec4(1., .84, .42, a * s * smoothstep(0., .28, u.y) * .55); }" }), o = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 5).translate(0, 2.5, 0), m); o.renderOrder = 8; parent.add(o); o.set = (a) => { o.visible = a > 0.01; m.uniforms.a.value = a; }; return o;
}

export default {
  id: "s7-cell-1-1", book: "s7", sec: "1.1", also: ["1.2"], first: true, poster: 2, title: { en: "What is inside a cell?", vi: "Bên trong một tế bào có gì?" },
  scenes: [
    { name: "Question", dur: 9, flow: true, en: "Look very closely at a leaf. It is made of many tiny boxes, called cells.", vi: "Nhìn thật gần một chiếc lá: lá được tạo nên từ rất nhiều “hộp” nhỏ. Mỗi hộp là một tế bào.", caps: [[0.6, 4.2, "What is a <b>leaf</b> made of?"], [4.6, 9, "Many tiny <b>cells</b>. Let's open one."]],
      cam: [[0, [1.2, 0.9, 7.4], [0, 0.15, 0]], [1.6, [0.8, 0.7, 6.6], [0, 0.1, 0]], [5.6, [0.75, 0.42, 1.35], [0.62, 0.26, 0]], [9, [0.72, 0.38, 0.95], [0.62, 0.27, 0]]] },
    { name: "Wall and membrane", dur: 13, flow: true, en: "The stiff cell wall holds the shape of the cell. Just inside it, the thin membrane controls what goes in and out.", vi: "Thành tế bào cứng, làm bằng cellulose, giữ hình dạng tế bào. Màng tế bào rất mỏng, nằm sát bên trong: chất này đi qua được, chất kia thì không. (Màu sắc là màu vẽ.)", caps: [[0.6, 5.8, "The stiff <b>cell wall</b> holds its shape."], [6.2, 13, "The thin <b>cell membrane</b> controls what goes in and out."]],
      cam: [[0, [0.6, 0.5, 13.5], [0, -0.1, 0]], [3.4, [1.4, 1.5, 9.8], [0, 0.15, 0]], [5.6, [1.8, 1.7, 9.4], [0.1, 0.15, 0]], [8.0, [4.3, 1.55, 4.7], [2.62, 0.12, 0.4]], [13, [4.0, 1.75, 4.4], [2.6, 0.12, 0.4]]] },
    { name: "Cytoplasm, nucleus, vacuole", dur: 14, flow: true, en: "Chemical reactions happen in the cytoplasm, which is like clear jelly. The nucleus controls the cell. The large vacuole holds the cell sap.", vi: "Tế bào chất như thạch trong, là nơi xảy ra các phản ứng hoá học. Nhân điều khiển tế bào. Không bào là túi lớn chứa dịch tế bào.", caps: [[0.6, 4.8, "<b>Cytoplasm</b>: clear jelly. Chemical reactions happen here."], [5.0, 9.0, "The <b>nucleus</b> controls the cell."], [9.2, 14, "<b>Sap vacuole</b>: sugars dissolved in water."]],
      cam: [[0, [0.6, 1.0, 9.0], [0, 0.18, 0]], [4.4, [-0.5, 1.2, 8.5], [-0.1, 0.18, 0]], [6.0, [-2.6, 0.7, 4.9], [-1.45, -0.25, 0.2]], [8.8, [-2.4, 0.6, 4.8], [-1.4, -0.25, 0.2]], [11.0, [1.2, 1.0, 8.2], [0.3, 0.2, 0]], [14, [1.5, 0.9, 7.9], [0.4, 0.2, 0]]] },
    { name: "Chloroplasts and mitochondria", dur: 13, flow: true, en: "Chloroplasts use light to make food for the plant. Mitochondria release energy from food. The yellow sparks represent that energy.", vi: "Lục lạp dùng ánh sáng để tạo thức ăn cho cây. Ti thể giải phóng năng lượng từ thức ăn (đốm vàng là cách vẽ năng lượng).", caps: [[0.6, 6.4, "<b>Chloroplasts</b> make food. <b>Chlorophyll</b> makes them green."], [6.8, 13, "<b class='hi'>Mitochondria</b> release energy from food."]],
      cam: [[0, [0.2, 1.7, 4.6], [-0.5, 0.95, 0.3]], [3.0, [-0.45, 1.55, 2.5], [-0.72, 1.1, 0.4]], [6.2, [-0.5, 1.5, 2.35], [-0.74, 1.1, 0.4]], [8.4, [-1.0, 1.4, 1.75], [-1.12, 1.1, 0.4]], [13, [-1.15, 1.35, 1.65], [-1.12, 1.1, 0.4]]] },
    { name: "Animal cell", dur: 16, flow: true, en: "An animal cell also has a membrane, cytoplasm, a nucleus and mitochondria. But it has no cell wall, no chloroplasts and no large sap vacuole.", vi: "Tế bào động vật cũng có màng, tế bào chất, nhân và ti thể. Nó không có thành tế bào, lục lạp và không bào lớn.", caps: [[0.6, 7.6, "An <b>animal cell</b> has these parts too."], [8.4, 16, "It has <b class='hi'>no</b> cell wall, chloroplasts or sap vacuole."]],
      cam: [[0, [0.4, 0.8, 9.2], [0, 0.05, 0]], [6.4, [-0.3, 0.9, 8.5], [0, 0.05, 0]], [9.0, [0.2, 0.9, 10.5], [0, 0.18, 0]], [16, [-0.2, 0.8, 10.2], [0, 0.18, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "This cell has no green parts. Is it from a plant or an animal? Look carefully.", ans: "A plant cell! It has a cell wall.", vi: "Tế bào này không có màu xanh. Nó là của cây hay của động vật? Hãy nhìn lớp ngoài cùng.", caps: [[0.6, 10, "No green parts in this cell."], [2.4, 10, "<b>Plant</b> or <b>animal</b> cell?"], [10.5, 14, "<b class='big'>Plant: it has a cell wall</b>"]],
      cam: [[0, [1.1, 0.9, 10.2], [0, 0.02, 0]], [10, [-0.7, 1.1, 9.9], [0, 0.02, 0]], [10.01, [0.4, 1.0, 10.2], [0, 0.1, 0]], [14, [0.0, 0.9, 9.9], [0, 0.1, 0]]] }
  ],
  async build(S) {
    const { scene, camera, key } = S, hq = S.hq !== false, base = key.position.clone(), tw = twig(scene), C = plantCell(scene, hq), A = animalCell(scene, hq), N = neighbours(scene), rad = radish(scene), sun = beam(scene);
    const T = {}; ["cell wall", "cellulose", "cell membrane", "cytoplasm", "nucleus", "sap vacuole", "chloroplast", "mitochondrion", "animal cell", "plant cell", "white radish"].forEach((x) => { T[x] = tag(x, scene); });
    const bgL = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#a9c98a"); l.addColorStop(1, "#33562c"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(24px)"; const R = rng(8); for (let i = 0; i < 60; i++) { c.fillStyle = ["rgba(215,235,160,.55)", "rgba(60,110,45,.6)", "rgba(120,165,70,.5)", "rgba(250,250,210,.4)"][i % 4]; c.beginPath(); c.arc(R() * 960, R() * 540, 14 + R() * 50, 0, 7); c.fill(); } }), bgC = studio("#2f6660", "#153b3b", "#071a1c"), bgA = studio("#4a5676", "#232c46", "#0c1020");
    // particles at the membrane, reactions in the cytoplasm, messages of the nucleus, food and energy
    const D = dots(120, 0.05, new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.25, clearcoat: 0.6, emissive: "#ffffff", emissiveIntensity: 0.03 })), R = rng(33), BL = cc("#1f8cf0"), RD = cc("#d3221c"), YL = cc("#ffb400"), GR = cc("#8be04a"), WH = cc("#ffffff"), VI = cc("#a24df0"), GD = cc("#ff9d00"); scene.add(D.mesh); D.mesh.castShadow = false;
    const pin = Array.from({ length: 34 }, (_, i) => ({ y: -0.25 + 1.5 * R(), z: 0.52 + 0.14 * R(), d: R(), no: i % 3 === 0, a: R() * 6 })), rea = Array.from({ length: 16 }, (_, i) => { const s = i % 2 ? 1 : -1; return i < 12 ? [-1.5 + 3.6 * ((i * 0.37) % 1), s * 1.02, 0.46, R() * 4, R() * 6] : [-2.55 + 0.5 * R(), -0.3 + 0.9 * R(), 0.5, R() * 4, R() * 6]; });
    const target = [...MIT.slice(0, 9), ...CHL.slice(0, 9)], xm = 2.72;
    return function frame(k, t, time) {
      const an = k === 5 && t > 10; tw.g.visible = k === 0; C.g.visible = k > 0 && (k !== 4 || t > 7.2); A.g.visible = k === 4; rad.visible = an; Object.values(T).forEach((x) => { x.g.visible = false; }); sun.set(0); D.mesh.visible = k > 0 && k < 4; N.set(k === 1 ? 1 - seg(t, 1.2, 3.2) : 0);
      scene.background = k === 0 ? bgL : k === 4 ? bgA : bgC; key.position.copy(base); key.intensity = 2.5; S.hemi.intensity = 0.65; S.rim.intensity = 1.6; S.fill.intensity = 0.9; let n = 0; const show = (x, a, b, p, q) => T[x].show(camera, seg(t, a, a + 0.6) * (1 - seg(t, b, b + 0.5)), V(...p), V(...q));
      if (k === 0) { tw.u.uZ.value = seg(t, 2.8, 5.0); tw.g.rotation.z = 0.02 * Math.sin(time * 0.9) * (1 - seg(t, 2, 4)); S.rim.intensity = 2.6; S.fill.intensity = 0.6; return; }
      C.pose(time); C.chl.visible = k !== 5; C.g.position.set(0, 0, 0); C.g.scale.setScalar(1); C.wall.emissiveIntensity = 0; C.vacM.emissiveIntensity = 0.1; C.chlM.emissiveIntensity = C.opM.emissiveIntensity = 0; C.mitM.emissiveIntensity = 0.03; C.nuc.material.emissiveIntensity = 0.05; C.edgeM.emissiveIntensity = 0.35;
      const op = k === 1 ? seg(t, 1.6, 4.0) : 1; C.lid.visible = op < 0.995; C.lid.position.set(-1.6 * op, 0.9 * op, 2.6 * op); C.lid.rotation.set(-0.3 * op, -0.5 * op, 0); fade(C.lidM, 1 - seg(op, 0.45, 1), 0.4);
      if (k === 1) {
        show("cell wall", 4.0, 5.7, [-1.7, 1.62, 0.44], [-2.6, 2.12, 0.5]); show("cellulose", 7.6, 12.6, [2.92, -0.35, 0.46], [3.75, -0.62, 0.4]); show("cell membrane", 6.8, 12.6, [2.70, -0.32, 0.72], [1.62, 0.78, 0.9]); C.edgeM.emissiveIntensity = 0.35 + 0.5 * seg(t, 6.4, 7.4);
        const a = seg(t, 5.6, 6.6); pin.forEach((p, i) => { const u = (t * 0.17 + p.d) % 1; let x, s = Math.min(1, u * 9); if (p.no) { const w = u * 2; x = w < 1 ? lerp(4.5, xm + 0.10, w) : lerp(xm + 0.10, 4.2, (w - 1) * 0.8); s *= clamp((1 - u) * 6); } else { x = lerp(4.5, 1.75, u); s *= clamp((1 - u) * 5); } P.set(x, p.y + 0.06 * Math.sin(time * 1.4 + p.a) + (p.no && u > 0.5 ? (u - 0.5) * 0.7 : 0), p.z); D.set(n++, P, Math.max(1e-4, s * a * (p.no ? 1.5 : 0.85)), p.no ? RD : BL); });
      } else if (k === 2) {
        const cy = 1 - seg(t, 5.0, 5.8), nu = seg(t, 5.4, 6.2) * (1 - seg(t, 9, 9.8)), va = seg(t, 9.4, 10.2); C.jelM.emissiveIntensity = 0.10 + 0.22 * cy * seg(t, 0.6, 1.6); C.nuc.material.emissiveIntensity = 0.05 + 0.3 * nu; C.vacM.emissiveIntensity = 0.1 + 0.18 * va;
        show("cytoplasm", 0.9, 4.6, [-1.35, 0.86, 0.34], [-2.0, 1.95, 0.5]); show("nucleus", 5.8, 8.8, [-1.9, 0.02, 0.76], [-0.95, 0.60, 0.9]); show("sap vacuole", 10.2, 13.8, [0.9, 0.35, 0.65], [1.7, 1.88, 0.5]);
        rea.forEach((r, i) => { const u = (t * 0.42 + r[3]) % 1, j = clamp(u / 0.55), d = 0.26 * (1 - j * j * (3 - 2 * j)), s = cy * Math.min(1, u * 6) * clamp((1 - u) * 5), c = Math.cos(r[4]), q = Math.sin(r[4]), g = u > 0.55; P.set(r[0] + d * c, r[1] + d * q * 0.7, r[2]); D.set(n++, P, Math.max(1e-4, s * (g ? 1.25 : 0.8)), g ? GR : BL); P.set(r[0] - d * c, r[1] - d * q * 0.7, r[2]); D.set(n++, P, Math.max(1e-4, g ? 1e-4 : s * 0.8), YL); });
        target.forEach((m, i) => { for (let j = 0; j < 2; j++) { const u = (t * 0.22 + j * 0.5 + i * 0.13) % 1, a = Math.atan2(m[1] - NUC.y, m[0] - NUC.x), e = u * u * (3 - 2 * u); if (Math.hypot(m[0] - NUC.x, m[1] - NUC.y) > 2.6) continue; P.set(lerp(NUC.x + 0.5 * Math.cos(a), m[0], e), lerp(NUC.y + 0.45 * Math.sin(a), m[1], e), 0.56 + 0.12 * Math.sin(Math.PI * u)); D.set(n++, P, Math.max(1e-4, 0.62 * nu * Math.min(1, u * 8) * clamp((1 - u) * 6)), VI); } });
      } else if (k === 3) {
        key.intensity = 2.7; const c = C.chls[2].position, m = C.mits[0].position, su = seg(t, 1.4, 2.8) * (1 - seg(t, 6.6, 7.6)), en = seg(t, 7.6, 8.6); sun.position.set(c.x - 0.02, c.y - 0.42, 0.78); sun.rotation.z = 0.42; sun.set(su); C.opM.emissiveIntensity = 0.16 * su; C.mitM.emissiveIntensity = 0.03 + 0.10 * en;
        show("chloroplast", 0.8, 6.0, [c.x + 0.14, c.y - 0.05, 0.5], [-0.2, 0.84, 0.6]); show("mitochondrion", 7.6, 12.6, [m.x - 0.08, m.y - 0.02, 0.45], [-1.42, 0.965, 0.5]);
        for (let i = 0; i < 9; i++) { const u = (t * 0.2 + i / 9) % 1, a = -0.6 - i * 0.7, r = 0.08 + 0.55 * u; P.set(c.x + Math.cos(a) * r * 1.2, c.y + Math.sin(a) * r * 0.7, 0.6 + 0.08 * u); D.set(n++, P, Math.max(1e-4, 0.42 * su * Math.min(1, u * 6) * clamp((1 - u) * 5)), WH); }
        for (let i = 0; i < 7; i++) { const u = (t * 0.24 + i / 7) % 1, x = lerp(0.55, 0.05, u); P.set(m.x + x + 0.06, m.y + 0.03 * Math.sin(i * 3) + 0.10 * (1 - u) * Math.sin(i * 2.2), 0.48); D.set(n++, P, Math.max(1e-4, 0.36 * en * Math.min(1, u * 6) * clamp((1 - u) * 5)), WH); }
        for (let i = 0; i < 20; i++) { const u = (t * 0.3 + i * 0.137) % 1, a = i * 2.4, r = 0.05 + 0.36 * u; P.set(m.x + Math.cos(a) * (r + 0.1), m.y + Math.sin(a) * r * 0.8, 0.46 + 0.18 * u); D.set(n++, P, Math.max(1e-4, 0.26 * en * Math.min(1, u * 5) * clamp((1 - u) * 3)), GD); }
      } else if (k === 4) {
        A.pose(time); const m = seg(t, 7.2, 9.0), s = lerp(1, 0.86, m), p = 0.5 + 0.5 * Math.sin((t - 9.4) * 2.6), h = seg(t, 9.2, 9.8); A.g.position.set(2.55 * m, 0, 0); A.g.scale.setScalar(s * 1.02); C.g.position.set(lerp(-9, -1.95, m), 0, 0); C.g.scale.setScalar(0.8);
        const pulse = (i) => h * smooth(9.4 + i * 1.7, 9.9 + i * 1.7, t); C.wall.emissiveIntensity = 0.5 * pulse(0); C.chlM.emissiveIntensity = C.opM.emissiveIntensity = 0.35 * pulse(1); C.vacM.emissiveIntensity = 0.1 + 0.4 * pulse(2);
        show("cell membrane", 1.4, 6.8, [-1.5, 0.98, 0.46], [-3.0, 1.45, 0.4]); show("cytoplasm", 2.4, 6.8, [0.85, 0.12, 0.34], [3.15, 0.6, 0.4]); show("nucleus", 3.4, 6.8, [-0.5, -0.1, 0.8], [-3.1, -0.25, 0.4]); show("mitochondrion", 4.4, 6.8, [1.26, -0.35, 0.4], [3.0, -1.0, 0.4]);
        const f = (x, i, a, b) => T[x].show(camera, pulse(i), V(...a), V(...b)); f("cell wall", 0, [-3.6, 1.32, 0.36], [-3.95, 2.08, 0.4]); f("chloroplast", 1, [-1.62, 1.0, 0.45], [-1.7, 2.08, 0.4]); T["plant cell"].show(camera, h, V(-1.95, -1.32, 0.42), V(-1.95, -1.74, 0.4)); T["animal cell"].show(camera, h, V(2.5, -1.15, 0.42), V(2.5, -1.74, 0.4)); f("sap vacuole", 2, [-0.9, 0.3, 0.5], [0.7, 2.08, 0.4]);
      } else {
        if (an) { C.g.position.set(-1.35, 0, 0); C.g.scale.setScalar(0.9); C.wall.emissiveIntensity = 0.32 * seg(t, 10.6, 11.4); rad.position.set(3.05, 0.05, 0.2); rad.rotation.set(0.1, 0.5 + 0.1 * t, -0.22); rad.scale.setScalar(0.92); show("cell wall", 10.9, 20, [-2.9, 1.5, 0.4], [-3.2, 2.1, 0.4]); show("white radish", 11.5, 20, [2.85, 0.95, 0.6], [1.95, 2.1, 0.5]); }
      }
      while (n < 120) D.set(n++, P.set(0, 0, 0), 0.0001, WH); D.done();
    };
  }
};

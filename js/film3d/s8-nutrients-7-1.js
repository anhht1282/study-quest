// Film "What is in your lunch?" - Science 8, topic 7.1 Nutrients: a real meal, the six types of nutrient, why the body needs them and foods that contain them.
import { THREE, V, clamp, lerp, seg, smooth, rng, real, mesh, sphere, cyl, std, backdrop, radial, vessel, bench, LOOKS } from "./core.js";
import { zoomWindow } from "./s7-2-3.js";
import { tag } from "./s8-1-1.js";
import { loadParts } from "./body.js";
import { sweep, joinGeo } from "./s7-1-3.js";

// ------------------------------------------------------------------ looks (q = local position)
LOOKS.nutGlaze = `hgt = .0006 * vn(q * 30.); tint = vec3(.97 + .04 * vn(q * 2.));`;
LOOKS.nutCrumb = `float n = fbm(q * 5.); vec2 c = cells(q * 12. + 2.2 * n); float a = smoothstep(.46, .06, c.x) * smoothstep(.25, .62, n); hgt = -.05 * a + .03 * n; tint = mix(vec3(.90, .82, .68), vec3(1.05, 1.03, .98), n * 1.3) * (1. - .34 * a);`;
LOOKS.nutCrust = `float n = fbm(q * 6.); hgt = .014 * n; tint = mix(vec3(.55, .42, .34), vec3(1.25, 1.12, .95), n * 1.35);`;
LOOKS.nutPotato = `float n = fbm(q * 9.); hgt = .012 * n; tint = mix(vec3(.74, .62, .46), vec3(1.12, 1.08, 1.), n * 1.45);`;
LOOKS.nutPotCut = `float n = fbm(q * 12.); hgt = .008 * n; tint = vec3(.90 + .16 * n);`;
LOOKS.nutFish = `float n = fbm(q * 5.), az = abs(q.z - .04); float u = q.x * 8.5 + 9. * az * az + 2.6 * az + .5 * n; float f = abs(fract(u) - .5) * 2., ln = smoothstep(.80, .97, f), up = smoothstep(.10, .17, q.y + .05 * n); hgt = -.003 * ln + .014 * n;
  tint = mix(vec3(.84, .74, .70) + .3 * n, vec3(1.05, 1.55, 1.9), ln * .85); tint = mix(tint, vec3(.80, .62, .42), up * smoothstep(.40, .66, n + .12) * .9); tint = mix(vec3(.40, .75, 1.05) * (.7 + .5 * n), tint, smoothstep(-.15, -.10, q.y));`;
LOOKS.nutLeaf = `float az = abs(q.z), mid = 1. - smoothstep(.008, .022, az), sv = abs(fract((q.x - az * .8) * 6.5) - .5) * 2., side = (1. - smoothstep(.06, .20, sv)) * smoothstep(.0, .05, az), n = fbm(q * vec3(9., 9., 9.)); hgt = .020 * n - .008 * side - .010 * mid; tint = mix(vec3(.62, .70, .55) + .7 * n * vec3(1., 1., .8), vec3(1.9, 1.55, 1.7), max(mid * .8, side * .32));`;
LOOKS.nutCarrot = `float r = length(q.xz), a = atan(q.z, q.x), s = vn(vec3(a * 14., r * 7., 2.)), core = smoothstep(.115, .10, r + .012 * sin(a * 7.)); hgt = .004 * s + .003 * core; tint = mix(vec3(.92, .86, .8) + .2 * s, vec3(1.08, 1.32, 1.3), .55 * core);`;
LOOKS.nutBean = `float n = vn(q * 7.); hgt = 0.; tint = vec3(.65 + .7 * n);`;
LOOKS.nutButter = `float n = fbm(q * 4.); hgt = .010 * n; tint = vec3(.95 + .1 * n);`;
LOOKS.nutCheese = `float n = fbm(q * 3.); hgt = .010 * n; tint = mix(vec3(.93, .86, .70), vec3(1.05, 1.04, 1.), n * 1.3);`;
LOOKS.nutPeel = `vec2 c = cells(q * 34.); hgt = -.005 * smoothstep(.5, .10, c.x); tint = vec3(.94 + .12 * c.x);`;
LOOKS.nutOrange = `float r = length(q.xz) / .5, a = atan(q.z, q.x) * 10. / 6.28318, k = abs(fract(a) - .5), v = vn(vec3(a * 5., r * 5., floor(a))), memb = max(smoothstep(.465, .49, k + .004 / max(r, .05)), 1. - smoothstep(.05, .10, r)); memb = max(memb, smoothstep(.84, .87, r)); hgt = .014 * v * (1. - memb) - .004 * memb; tint = mix(mix(vec3(.90, .72, .55), vec3(1.08, 1.12, 1.2), v), vec3(1.0, 2.1, 9.), memb * .8);`;
LOOKS.nutBone = `float n = fbm(q * 5.); hgt = .010 * n; tint = mix(vec3(.80, .68, .50), vec3(1.05, 1.02, .96), smoothstep(.25, .62, n));`;
LOOKS.nutMuscle = `float s = vn(vec3((q.x + .23 * q.y) * 44., q.y * 1.6, q.z * 44.)), ten = clamp(smoothstep(1.02, 1.42, q.y + .3 * (s - .5)) + 1. - smoothstep(-.82, -.42, q.y + .35 * (s - .5)), 0., 1.); hgt = mix(.022, .008, ten) * s; tint = mix(mix(vec3(.56, .38, .36), vec3(1.15, 1., .95), s), vec3(1.85, 20., 21.) * (.85 + .15 * s), ten);`;
LOOKS.nutTooth = `float n = fbm(q * 4.); hgt = .008 * n; tint = mix(vec3(.93, .80, .56), vec3(1.05), smoothstep(-.22, .0, q.y + .06 * n));`;
LOOKS.nutSkin = `vec2 c = cells(vec3(q.xy * 21., 1.)); float n = fbm(vec3(q.xy * 2.2, 4.)); float e = smoothstep(.0, .12, c.y - c.x); float x = q.x * .92 + q.y * .39, y = q.y * .92 - q.x * .39, w = (1. - uHeal) * .13 * smoothstep(.98, .30, abs(x)) + .0001, d = abs(y - .05 * sin(x * 5.) - .10 * (n - .45)) / w;
  float cut = 1. - smoothstep(.75, 1.05, d), red = (1. - smoothstep(.8, 1. + .30 / w, d)) * smoothstep(1.05, .7, abs(x)) * (1. - .85 * uHeal); e = mix(e, 1., cut); hgt = .003 * e + .02 * n - .10 * cut; tint = mix(vec3(.90, .82, .80), vec3(1.06, 1.02, 1.), n * 1.2) * (.93 + .07 * e); tint *= mix(vec3(1.), vec3(1.08, .62, .60), red * .8); tint = mix(tint, vec3(.55, .055, .06) * (.7 + .5 * n), cut);`;
LOOKS.nutEye = `float a = atan(q.y, q.x), r = length(q.xy), R = .52, f = vn(vec3(a * 26., r * 5., 1.)), n = fbm(vec3(q.xy * 3., 2.)); float iris = q.z > 0. ? 1. - smoothstep(R - .012, R + .012, r) : 0., pup = q.z > 0. ? 1. - smoothstep(uPup - .012, uPup + .012, r) : 0.; hgt = .0;
  vec3 ic = mix(vec3(.16, .07, .025), vec3(.52, .27, .10), f) * (1. - .75 * smoothstep(R - .13, R, r)); ic += vec3(.16, .10, .03) * smoothstep(uPup + .14, uPup, r); float vein = smoothstep(.035, 0., abs(vn(vec3(a * 5., r * 2.2, q.z * 3.)) - .5)) * smoothstep(.75, 1.15, r); diffuseColor.rgb = mix(mix(vec3(.93, .90, .87), vec3(.80, .22, .18), vein * .45), ic, iris) * (1. - pup) + .004; tint = vec3(1.);`;

const v2 = (a) => a.map((p) => new THREE.Vector2(...p)), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), UPV = V(0, 1, 0), AX = V(1, 0.03, 0.06).normalize();
const lat = (p, n = 64, soft = 0) => new THREE.LatheGeometry(soft ? new THREE.SplineCurve(v2(p)).getPoints(soft) : v2(p), n);
/** real() with one number that can change */
function dial(look, color, name, o) { const m = real(look, color, o), f = m.onBeforeCompile, u = m.userData.dial = { value: 0 }; m.onBeforeCompile = (s) => { f(s); s.uniforms[name] = u; s.fragmentShader = "uniform float " + name + ";\n" + s.fragmentShader; }; m.customProgramCacheKey = () => "dial-" + look; return m; }
/** rounded block or ball: half sizes a, b, c; e = 1 round .. 0.2 box; warp(p) can bend it */
function form(a, b, c, e = 1, warp = null, n = 48) {
  const G = new THREE.SphereGeometry(1, n, Math.round(n * 0.7)), P = G.attributes.position, p = V(0, 0, 0), s = (x) => Math.sign(x) * Math.pow(Math.abs(x), e);
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); if (e < 1) { const k = Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)); p.set(p.x / k, p.y / k, p.z / k).lerp(V(P.getX(i), P.getY(i), P.getZ(i)), e); } p.set(p.x * a, p.y * b, p.z * c); if (warp) warp(p); P.setXYZ(i, p.x, p.y, p.z); }
  G.computeVertexNormals(); return G;
}
const china = (c = "#eef0ee") => real("nutGlaze", c, { roughness: 0.16, clearcoat: 0.9, clearcoatRoughness: 0.06 });
const plateGeo = (R) => { const k = R / 2.06; return lat([[0.001, 0.03], [1.2, 0.03], [1.25, 0], [1.32, 0], [1.36, 0.05], [1.95, 0.27], [2.05, 0.315], [2.06, 0.335], [2.03, 0.345], [1.95, 0.325], [1.5, 0.165], [1.4, 0.13], [0.001, 0.13]].map((p) => [p[0] * k, p[1] * Math.sqrt(k)]), 96); };

// ------------------------------------------------------------------ the foods
function slice(g) { // a slice of bread lying flat, 0.3 thick
  const sh = new THREE.Shape(), n = 90; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), y = Math.sign(s) * Math.pow(Math.abs(s), s > 0 ? 0.8 : 0.3), x = Math.sign(c) * Math.pow(Math.abs(c), 0.48) * (0.86 + 0.1 * clamp(y * 1.4)); i ? sh.lineTo(x, y * 0.86) : sh.moveTo(x, y * 0.86); } sh.closePath();
  const G = new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelOffset: -0.05, bevelThickness: 0.05, bevelSegments: 4 }); G.rotateX(-Math.PI / 2); G.translate(0, 0.05, 0); return mesh(G, [slice.a ||= real("nutCrumb", "#f0e2c4", { roughness: 0.9 }), slice.b ||= real("nutCrust", "#a5622c", { roughness: 0.7 })], g);
}
function bread(scene) {
  slice.a = slice.b = null; const g = new THREE.Group(); scene.add(g); const b = mesh(form(1.45, 0.09, 1.15, 0.22), real("wood", "#c08a52", { roughness: 0.5 }), g, 0, 0.09, 0); b.receiveShadow = true;
  const a = slice(g), c = slice(g); a.position.set(0.12, 0.18, 0.1); a.rotation.y = 0.25; c.position.set(-0.22, 0.485, -0.16); c.rotation.set(0, -0.22, 0); return g;
}
function butter(scene) {
  const g = new THREE.Group(); scene.add(g); mesh(plateGeo(1.15), china("#cfdbe4"), g); const m = real("nutButter", "#f7d35c", { roughness: 0.34, clearcoat: 0.25, clearcoatRoughness: 0.4 }); mesh(form(0.42, 0.2, 0.26, 0.14), m, g, -0.18, 0.3, 0).rotation.y = 0.25;
  const p = mesh(form(0.05, 0.2, 0.26, 0.14), m, g, 0.38, 0.17, 0.02); p.rotation.set(0, 0.2, 1.32); const q = mesh(form(0.05, 0.2, 0.26, 0.14), m, g, 0.45, 0.27, 0.0); q.rotation.set(0, 0.45, 1.42); return g;
}
function oil(scene) {
  const g = new THREE.Group(); scene.add(g); const w = vessel([[0.42, 0.06], [0.46, 0.12], [0.46, 1.75], [0.4, 2.02], [0.2, 2.35], [0.155, 2.6], [0.155, 3.0]], { wall: 0.03, liquid: "#c9a312", opacity: 0.82 }); w.fill(1.9); g.add(w.g); w.liquid.castShadow = true;
  mesh(cyl(0.16, 0.14, 0.3, 28), real("clay", "#c39a68", { roughness: 0.9 }), g, 0, 3.08, 0); return g;
}
function beans(scene, hq) {
  const g = new THREE.Group(); scene.add(g); mesh(lat([[0.001, 0.05], [0.4, 0.05], [0.42, 0], [0.48, 0], [0.52, 0.06], [0.8, 0.3], [0.97, 0.62], [1.0, 0.7], [0.97, 0.71], [0.93, 0.62], [0.76, 0.34], [0.5, 0.13], [0.001, 0.11]], 80), china("#f3efe6"), g);
  const n = hq ? 150 : 110, G = form(0.16, 0.095, 0.105, 1, (p) => { p.z += 1.9 * p.x * p.x; p.z -= 0.03; }, 18), m = new THREE.InstancedMesh(G, real("nutBean", "#7c1b17", { roughness: 0.2, clearcoat: 0.85, clearcoatRoughness: 0.12 }), n), R = rng(21); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  for (let k = 0; k < n; k++) { const r = 0.74 * Math.sqrt((k + 0.5) / n), a = k * 2.399963, y = 0.54 + 0.32 * (1 - (r / 0.86) ** 2) + (R() - 0.5) * 0.1; M4.compose(V(Math.cos(a) * r, y, Math.sin(a) * r), Q.setFromEuler(E3.set((R() - 0.5) * 1.1, R() * 6.28, (R() - 0.5) * 0.9)), V(1, 1, 1).multiplyScalar(0.88 + 0.2 * R())); m.setMatrixAt(k, M4); } g.add(m);
  mesh(lat([[0.001, 0.72], [0.4, 0.66], [0.76, 0.46], [0.74, 0.4], [0.001, 0.4]], 40), std("#3a0f0c", { roughness: 0.9 }), g); return g;
}
const LW = (x) => 0.3 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x + 0.08) / 0.5, 2.3)), 0.75);
function spinach(g, x0, z0) { // a heap of leaves
  const mat = real("nutLeaf", "#2f6a22", { roughness: 0.36, clearcoat: 0.3, clearcoatRoughness: 0.35, side: THREE.DoubleSide }), st = real("nutGlaze", "#8fb55f", { roughness: 0.5 }), R = rng(5), kinds = [0, 1, 2].map((k) => {
    const G = new THREE.PlaneGeometry(1, 1, 34, 20), P = G.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i) * 0.98 - 0.08, v = P.getY(i) * 2, w = LW(u), z = v * w; P.setXYZ(i, u, 0.7 * z * z * (k ? 1 : -0.6) - (0.5 + 0.2 * k) * u * u + 0.035 * Math.sin(u * 15 + k + 3 * v) * Math.abs(v), z); } G.computeVertexNormals(); return G; });
  const stem = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.36, -0.09, 0), V(0.55, -0.16, 0.01), V(0.72, -0.17, 0.04)]), 10, 0.017, 8), all = new THREE.Group(); g.add(all); all.position.set(x0, 0.13, z0);
  for (let k = 0; k < 19; k++) { const o = new THREE.Group(), a = k * 2.4 + R() * 0.5, r = 0.52 * Math.sqrt((19 - k) / 19), y = 0.13 + 0.30 * (k / 19) + 0.02 * R(); mesh(kinds[k % 3], mat, o); mesh(stem, st, o); o.position.set(Math.cos(a) * r, y + 0.06, Math.sin(a) * r); o.rotation.set((R() - 0.5) * 0.7, -a + (R() - 0.5) * 0.9 + Math.PI, -0.25 + (R() - 0.5) * 0.5, "YXZ"); o.scale.setScalar(0.92 + 0.3 * R()); all.add(o); }
}
function meal(scene) {
  const g = new THREE.Group(); scene.add(g); mesh(plateGeo(2.06), china(), g);
  const f = mesh(form(0.98, 0.2, 0.43, 0.5, (p) => { const k = (p.x + 0.98) / 1.96; p.y *= lerp(1.12, 0.62, k); p.z *= lerp(1.05, 0.74, k); p.z += 0.1 * p.x * p.x; }, 96), real("nutFish", "#ee8557", { roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.3 }), g, 0.05, 0.33, 0.78); f.rotation.set(0, 0.12, -0.05);
  const pot = real("nutPotato", "#d9b46c", { roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.4 }), flesh = real("nutPotCut", "#f3dd8f", { roughness: 0.6 }), pg = (s) => form(0.42, 0.31, 0.33, 1, (p) => { p.x *= 1 + 0.08 * Math.sin(p.z * 5 + s); p.y *= 1 + 0.12 * Math.sin(p.x * 4 + s); p.z *= 1 + 0.1 * Math.cos(p.x * 5 + s); }, 44);
  [[-1.22, -0.05, 0.4, 1], [-0.72, -0.72, 1.5, 2], [-1.15, -0.78, 2.6, 3]].forEach(([x, z, r, s]) => { mesh(pg(s), pot, g, x, 0.42, z).rotation.y = r; });
  { const o = new THREE.Group(); g.add(o); o.position.set(-0.52, 0.42, -0.08); const G = form(0.42, 0.31, 0.33, 1, (p) => { if (p.y > 0) p.y *= 0.03; }, 44); mesh(G, pot, o); const c = mesh(form(0.395, 0.012, 0.31, 1, null, 40), flesh, o, 0, 0.012, 0); c.castShadow = false; o.rotation.set(0.42, 0.4, 0.1); }
  spinach(g, 0.62, -0.72);
  const cm = real("nutCarrot", "#ee7414", { roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3 }), cg = lat([[0.001, -0.045], [0.2, -0.045], [0.222, -0.03], [0.225, 0.03], [0.2, 0.045], [0.001, 0.045]], 40);
  [[1.52, 0.10, 0.10, 0.12, 0.2], [1.38, 0.40, 0.13, 0.25, -0.1], [1.30, 0.68, 0.17, 0.3, -0.2], [1.62, 0.34, 0.24, 0.2, 0.45], [1.18, 0.98, 0.15, 0.32, -0.25], [1.42, 0.86, 0.26, 0.3, 0.25]].forEach(([x, z, y, a, b]) => { mesh(cg, cm, g, x, 0.13 + y, z).rotation.set(a, x * 5, b); }); return g;
}
function cheese(scene) { // a wedge with real hollows in its cut sides, on a small plate
  const g = new THREE.Group(), o = new THREE.Group(); scene.add(g); g.add(o); mesh(plateGeo(1.25), china(), g); o.position.y = 0.1; const cut = real("nutCheese", "#f3cd62", { roughness: 0.42, clearcoat: 0.15, side: THREE.DoubleSide }), rind = real("nutCheese", "#d9a441", { roughness: 0.6, side: THREE.DoubleSide }), H = 0.62, R = rng(77), A = V(-0.8, 0, 0), B = V(0.7, 0, 0.55), C = V(0.7, 0, -0.55);
  const side = (P, S, mat, holes) => {
    const len = P.distanceTo(S), nx = holes ? 130 : 12, ny = holes ? 56 : 6, G = new THREE.PlaneGeometry(len, H, nx, ny), p = G.attributes.position, d = S.clone().sub(P).normalize(), nr = V(-d.z, 0, d.x), hs = []; for (let k = 0; k < holes; k++) hs.push([(-0.36 + 0.8 * ((k + 0.5) / holes)) * len, (k % 2 ? 0.17 : -0.15) * H + (R() - 0.5) * 0.1, 0.06 + 0.08 * R()]);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); let q = 0; hs.forEach(([a, b, r]) => { const e = (x - a) ** 2 / 1.3 + (y - b) ** 2; if (e < r * r) q = Math.max(q, Math.sqrt(r * r - e)); }); const o1 = P.clone().addScaledVector(d, x + len / 2).addScaledVector(nr, -q); p.setXYZ(i, o1.x, y + H / 2, o1.z); } G.computeVertexNormals(); mesh(G, mat, o);
  };
  side(A, B, cut, 5); side(C, A, cut, 5); side(B, C, rind, 0); const T = new THREE.BufferGeometry(); T.setAttribute("position", new THREE.Float32BufferAttribute([A.x, H, A.z, B.x, H, B.z, C.x, H, C.z], 3)); T.setIndex([0, 1, 2]); T.computeVertexNormals(); mesh(T, cut, o); return g;
}
function oranges(scene) {
  const g = new THREE.Group(); scene.add(g); const peel = real("nutPeel", "#f0820f", { roughness: 0.38, clearcoat: 0.4, clearcoatRoughness: 0.3 }), pith = real("nutPotCut", "#fbeecb", { roughness: 0.7 }), face = real("nutOrange", "#f59a1c", { roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.15 });
  const w = mesh(sphere(0.58, 64, 48), peel, g, -0.35, 0.56, -0.55); w.scale.y = 0.95; w.rotation.set(0.5, 0, 0.3); mesh(form(0.05, 0.02, 0.05, 1, null, 12), std("#5d7a34"), w, 0, 0.575, 0);
  const h = new THREE.Group(); g.add(h); h.position.set(0.4, 0.46, 0.42); h.rotation.set(0.72, 0, -0.12); mesh(lat([[0.001, -0.54], [0.2, -0.5], [0.4, -0.38], [0.53, -0.18], [0.572, 0], [0.55, 0.006], [0.52, 0.008]], 64), peel, h); mesh(lat([[0.555, 0.004], [0.5, 0.012], [0.44, 0.012]], 64), pith, h); mesh(new THREE.CircleGeometry(0.505, 72).rotateX(-Math.PI / 2), face, h, 0, 0.014, 0); return g;
}
function cutlery(scene) {
  const g = new THREE.Group(); scene.add(g); const m = std("#c9ced2", { metalness: 0.55, roughness: 0.3 }), cut = (pts, holes) => { const s = new THREE.Shape(v2(pts)); const G = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }); G.rotateX(-Math.PI / 2); return mesh(G, m, g, 0, 0.02, 0); };
  const t = []; for (let k = 0; k < 4; k++) { const x = -0.21 + k * 0.14; t.push([x - 0.035, 1.75], [x + 0.035, 1.75]); if (k < 3) t.push([x + 0.045, 1.08], [x + 0.095, 1.08]); } const f = cut([[-0.07, -1.8], [0.07, -1.8], [0.045, 0.3], [0.1, 0.62], [0.24, 0.85], ...t.slice().reverse(), [-0.24, 0.85], [-0.1, 0.62], [-0.045, 0.3]]); f.position.x = -2.55; f.rotation.y = 0.04;
  const k = cut([[-0.08, -1.8], [0.08, -1.8], [0.06, 0.1], [0.12, 0.2], [0.13, 1.4], [0.02, 1.78], [-0.07, 1.7], [-0.06, 0.1]]); k.position.x = 2.5; k.rotation.y = -0.05; g.position.z = 0.2; return g;
}

// ------------------------------------------------------------------ what the body does with them: pictures in the round window (radius 1.5)
/** the arm's bones and biceps (real anatomy); the biceps shortens and lifts the forearm */
function armModel(g, p) {
  const o = new THREE.Group(), b = real("nutBone", "#eadfc6", { roughness: 0.5, clearcoat: 0.2 }), J = V(-2.1, -0.98, -0.34), low = new THREE.Group(), s = 0.4; g.add(o); o.rotation.y = Math.PI / 2; o.scale.setScalar(s); o.position.set(-0.62 - J.z * s, -0.2 - J.y * s, 0.1 + J.x * s);
  mesh(p.humerus, b, o); ["radius", "ulna", "hand"].forEach((k) => mesh(p[k], b, low)); o.add(low); const G = p.biceps, P = G.attributes.position, I = G.index.array, keep = []; for (let i = 0; i < I.length; i += 3) if ([0, 1, 2].every((j) => { const y = P.getY(I[i + j]); return y > -1.42 && y < 2.16; })) keep.push(I[i], I[i + 1], I[i + 2]); G.setIndex(keep);
  const mu = mesh(G, real("nutMuscle", "#a62f28", { roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3, emissive: "#ff3a10", emissiveIntensity: 0 }), o), A = P.array.slice(), N = 24, y0 = -1.42, y1 = 2.16; let c = Array.from({ length: N + 1 }, () => [0, 0, 0]);
  for (let i = 0; i < A.length; i += 3) { const u = Math.round((A[i + 1] - y0) / (y1 - y0) * N); if (u >= 0 && u <= N) { c[u][0] += A[i]; c[u][1] += A[i + 2]; c[u][2]++; } } c = c.map((q) => q[2] ? [q[0] / q[2], q[1] / q[2]] : null); c = c.map((q, i) => q || c.slice(i).find(Boolean) || c.slice(0, i).reverse().find(Boolean));
  for (let k = 0; k < 3; k++) c = c.map((q, i) => { const a = c[Math.max(0, i - 1)], d = c[Math.min(N, i + 1)]; return [(a[0] + 2 * q[0] + d[0]) / 4, (a[1] + 2 * q[1] + d[1]) / 4]; });
  const mid = (y) => { const u = clamp((y - y0) / (y1 - y0)) * N, i = Math.min(N - 1, Math.floor(u)), f = u - i; return [lerp(c[i][0], c[i + 1][0], f), lerp(c[i][1], c[i + 1][1], f)]; }, turn = (v, a) => v.sub(J).applyQuaternion(Q.setFromAxisAngle(AX, -a)).add(J), T = V(0, 0, 0); let last = -1;
  return { o, pose(a) {
    if (a === last) return; last = a; const b1 = clamp((a - 0.7) / 1.0); low.quaternion.setFromAxisAngle(AX, -a); low.position.copy(J).sub(T.copy(J).applyQuaternion(low.quaternion)); const ins = V(-2.27, -1.38, -0.18), D = turn(ins.clone(), a).sub(ins), Z = P.array;
    for (let i = 0; i < A.length; i += 3) { const y = A[i + 1], w = clamp((1.45 - y) / 2.2), k = w * w * (3 - 2 * w) * 0.35 + w * 0.65, gr = 1 + (b1 * 0.38 - 0.04) * Math.sin(Math.PI * clamp((1.45 - y) / 2.35)) ** 1.2, m = mid(y); Z[i] = m[0] + (A[i] - m[0]) * gr + D.x * k; Z[i + 1] = y + D.y * k; Z[i + 2] = m[1] + (A[i + 2] - m[1]) * gr + D.z * k + (gr - 1) * 0.15; }
    P.needsUpdate = true; G.computeVertexNormals(); mu.material.emissiveIntensity = 0.16 * b1;
  } };
}
/** one cell divides into two, then four */
function cellModel(g) {
  const o = new THREE.Group(); g.add(o); const skin = new THREE.MeshPhysicalMaterial({ color: "#f0b7a8", roughness: 0.35, clearcoat: 0.5, transparent: true, opacity: 0.62, depthWrite: false });
  skin.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.); diffuseColor.a = clamp(.42 + .6 * fr, 0., 1.); outgoingLight += vec3(.55, .30, .26) * fr;\n#include <opaque_fragment>"); }; skin.customProgramCacheKey = () => "nut-cell";
  const nm = real("nutPotCut", "#8e3f73", { roughness: 0.5 }), base = new THREE.SphereGeometry(1, 48, 32).attributes.position.array.slice(), C = [0, 1, 2, 3].map(() => { const m = mesh(new THREE.SphereGeometry(1, 48, 32), skin, o); m.renderOrder = 5; const n = mesh(sphere(1, 28, 20), nm, o); return { m, n }; });
  return { o, pose(t) { // t 0..1 first division, 1..2 second
    const a = clamp(t), b = clamp(t - 1), R = 0.74 * lerp(1, 0.80, seg(a, 0.2, 1)) * lerp(1, 0.80, seg(b, 0.2, 1)), dx = R * 1.0 * seg(a, 0.3, 1), dy = R * 1.0 * seg(b, 0.3, 1), nx = Math.max(dx, R * 0.42 * seg(a, 0, 0.3)), ny = Math.max(dy, R * 0.42 * seg(b, 0, 0.3)), r = R * 0.34;
    C.forEach((c, k) => {
      const sx = k % 2 ? -1 : 1, sy = k > 1 ? -1 : 1; c.n.visible = (k % 2 === 0 || a > 0) && (k < 2 || b > 0); c.n.scale.setScalar(r); c.n.position.set(sx * nx, sy * ny, 0); c.m.visible = (k % 2 === 0 || dx > 0) && (k < 2 || dy > 0); if (!c.m.visible) return;
      const P = c.m.geometry.attributes.position; for (let i = 0; i < base.length; i += 3) { let x = base[i] * R + sx * dx, y = base[i + 1] * R + sy * dy; if (dx > 0) x = sx * Math.max(0.004, x * sx); if (dy > 0) y = sy * Math.max(0.004, y * sy); P.array[i] = x; P.array[i + 1] = y; P.array[i + 2] = base[i + 2] * R * 0.8; } P.needsUpdate = true;
    });
  } };
}
/** bones of the hand and forearm, and a back tooth */
function boneModel(g, p) {
  const o = new THREE.Group(); g.add(o); const b = real("nutBone", "#eee4cf", { roughness: 0.5, clearcoat: 0.25 }), h = new THREE.Group(), s = 0.5; o.add(h); ["radius", "ulna", "hand"].forEach((k) => mesh(p[k], b, h)); h.scale.setScalar(s);
  const bx = new THREE.Box3(); ["radius", "ulna", "hand"].forEach((k) => bx.union(new THREE.Box3().setFromBufferAttribute(p[k].attributes.position))); const c = bx.getCenter(V(0, 0, 0)), hh = new THREE.Group(); o.remove(h); o.add(hh); hh.add(h); h.rotation.z = Math.PI; h.position.set(c.x * s, c.y * s, -c.z * s); hh.position.x = -0.45;
  const T = new THREE.Group(); o.add(T); T.position.set(0.62, 0.08, 0); T.scale.setScalar(0.56); const tm = real("nutTooth", "#f4efe2", { roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.08 });
  mesh(form(0.56, 0.48, 0.52, 0.55, (q) => { if (q.y > 0) q.y += 0.10 * (Math.abs(Math.sin(q.x * 5.4)) * Math.abs(Math.sin(q.z * 5.8))) * smooth(0.2, 0.4, q.y) - 0.05; else { const k = 1 + 0.42 * q.y; q.x *= k; q.z *= k; } }, 72), tm, T, 0, 0.35, 0);
  mesh(joinGeo([-1, 1].map((k) => sweep((u) => V(k * (0.17 + 0.16 * Math.sin(u * 2.4)), 0.12 - 1.2 * u, 0), (u) => { const r = 0.25 * Math.sqrt(Math.max(0.0001, 1 - u ** 2.2)); return [r, r * 1.3]; }, 30, 28, V(1, 0, 0)))), tm, T); return { o, T, h: hh };
}
/** red blood cells that flow from left to right */
function bloodModel(g, hq) {
  const o = new THREE.Group(); g.add(o); const d = mesh(new THREE.CircleGeometry(1.46, 72), new THREE.MeshBasicMaterial({ color: "#d9b06a", toneMapped: false }), o, 0, 0, -0.6), h = (r) => 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4) * 1.15, p = []; for (let i = 0; i <= 14; i++) { const r = Math.sin(i / 14 * Math.PI / 2); p.push([Math.max(r, 0.0001), -h(r)]); } for (let i = 13; i >= 0; i--) { const r = Math.sin(i / 14 * Math.PI / 2); p.push([Math.max(r, 0.0001), h(r)]); }
  const n = 26, m = new THREE.InstancedMesh(lat(p, 36), new THREE.MeshPhysicalMaterial({ color: "#d01c1c", roughness: 0.35, clearcoat: 0.4 }), n), R = rng(12), L = []; m.frustumCulled = false; o.add(m); m.position.x = -0.18; let tries = 0; while (L.length < n && tries++ < 9000) { const q = [(R() - 0.5) * 3.4, (R() - 0.5) * 2.5, (R() - 0.5) * 0.7]; if (L.every((k) => { let dx = Math.abs(k.q[0] - q[0]); dx = Math.min(dx, 3.4 - dx); return Math.hypot(dx, k.q[1] - q[1], (k.q[2] - q[2]) * 0.6) > 0.46; })) L.push({ q, e: [R() * 6.28, R() * 6.28, R() * 6.28], w: R() - 0.5 }); } m.count = L.length;
  return { o, pose(t, speed) { L.forEach((k, i) => { const x = (((k.q[0] + t * speed + 1.7) % 3.4) + 3.4) % 3.4 - 1.7, e = smooth(0, 0.3, 1.24 - Math.hypot(x, k.q[1])), s = Math.max(0.0001, 0.27 * e); M4.compose(V(x, k.q[1], k.q[2]), Q.setFromEuler(E3.set(k.e[0] + t * k.w, k.e[1], k.e[2] + t * 0.3 * k.w)), V(s, s, s)); m.setMatrixAt(i, M4); }); m.instanceMatrix.needsUpdate = true; } };
}
function eyeModel(g) {
  const o = new THREE.Group(); g.add(o); const m = dial("nutEye", "#ffffff", "uPup", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 }); mesh(sphere(1.02, 96, 72), m, o); const nerve = mesh(sweep((u) => V(-0.12 * u, -0.05 * u, -0.9 - 0.7 * u), () => [0.2, 0.2], 12, 24), real("nutBone", "#e7b9a0", { roughness: 0.5 }), o); nerve.castShadow = false; return { o, u: m.userData.dial };
}

const T0 = [0.1, 0.1, -0.1];
export default {
  id: "s8-nutrients-7-1", book: "s8", sec: "7.1", first: true, poster: 0, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP", title: { en: "What is in your lunch?", vi: "Trong bữa trưa của em có những chất gì?" },
  scenes: [
    { name: "Question", dur: 6.5, en: "Look at this example lunch. Food gives us six types of nutrient.", vi: "Một bữa trưa ví dụ: cá, khoai tây, rau, bánh mì, bơ, sữa, cam, nước… Thức ăn cho cơ thể sáu loại chất dinh dưỡng.", caps: [[0.7, 6.5, "Food gives you <b>six</b> types of <b>nutrient</b>. Which ones?"]], cam: [[0, [1.1, 9.0, 11.6], [0.35, 0.1, -0.1]], [6.5, [0.35, 7.6, 10.4], [0.35, 0.1, -0.1]]] },
    { name: "Energy", dur: 12.5, flow: true, en: "Bread, potatoes and rice have lots of starch. Starch, butter and oil all give you energy. Fat also helps to make cell membranes.", vi: "Bánh mì, khoai tây, cơm có nhiều tinh bột (starch), một loại carbohydrate. Bơ là chất béo ở thể rắn, dầu ở thể lỏng. Chúng cho em năng lượng; chất béo còn để làm màng tế bào.", caps: [[0.6, 4.4, "Bread and potatoes contain starch, a <b>carbohydrate</b>."], [4.9, 8.6, "Butter is a solid <b>fat</b>. Olive <b>oil</b> is liquid."], [9.1, 12.5, "Carbohydrates, fats and oils give you <b class='hi'>energy</b>."]],
      cam: [[0, [-2.7, 3.4, 5.4], [-2.6, 0.3, -0.2]], [4.0, [-2.7, 3.0, 4.8], [-2.6, 0.3, -0.2]], [6.0, [-2.7, 3.0, 7.0], [-3.0, 0.8, 0.0]], [8.4, [-2.7, 3.0, 6.8], [-3.0, 0.8, 0.0]], [9.6, [-1.7, 3.2, 7.2], [-1.6, 0.8, 0.0]], [12.5, [-1.7, 3.1, 7.1], [-1.6, 0.8, 0.0]]] },
    { name: "Protein", dur: 9.5, flow: true, en: "Meat and eggs have protein too. Your body uses it to grow and to heal injuries.", vi: "Cá, đậu, thịt, trứng có nhiều protein. Protein dùng để tạo tế bào mới: giúp em lớn và chữa lành chỗ bị thương.", caps: [[0.6, 4.2, "Fish and beans contain a lot of <b>protein</b>."], [4.7, 9.5, "It makes <b>new cells</b>, to grow and repair."]],
      cam: [[0, [1.7, 3.0, 5.9], [1.6, 0.3, 1.0]], [3.8, [1.6, 2.6, 5.2], [1.5, 0.3, 1.0]], [5.2, [2.8, 2.9, 5.6], [2.7, 0.5, 1.0]], [9.5, [2.8, 2.8, 5.5], [2.7, 0.5, 1.0]]] },
    { name: "Minerals", dur: 11.5, flow: true, en: "Calcium is in milk, cheese and nuts. Iron is in dark green vegetables, red meat and fish. Haemoglobin carries oxygen in blood.", vi: "Calcium có trong sữa, phô mai, hạt. Iron (sắt) có trong rau xanh đậm, thịt đỏ, cá; cơ thể dùng iron để tạo haemoglobin, chất mang oxygen trong máu.", caps: [[0.6, 5.6, "The <b>mineral</b> calcium makes bones and teeth strong."], [6.2, 11.5, "The <b>mineral</b> iron is needed to make haemoglobin."]],
      cam: [[0, [3.0, 2.8, 3.0], [4.5, 0.75, -2.0]], [5.8, [2.9, 2.7, 2.8], [4.5, 0.75, -2.0]], [5.81, [1.3, 3.2, 3.6], [1.5, 0.5, -0.5]], [11.5, [1.2, 2.9, 3.2], [1.5, 0.5, -0.5]]] },
    { name: "Vitamins and water", dur: 21, flow: true, en: "Oranges give you vitamin C, and carrots give you vitamin A. Oily fish has vitamin D, but your skin makes most of it in sunlight. The sixth type is water. Cells and blood contain a lot.", vi: "Cam cho vitamin C, cà rốt cho vitamin A. Cá béo có vitamin D, nhưng phần lớn vitamin D do da tạo ra khi có nắng. Loại thứ sáu là nước: tế bào và máu chứa rất nhiều nước.", caps: [[0.6, 4.8, "<b>Vitamin C</b> helps the skin to heal."], [5.4, 9.8, "<b>Vitamin A</b> helps your eyes to work well."], [10.4, 14.5, "<b>Vitamin D</b> is needed for strong bones."], [15.1, 21, "<b>Water</b> lets blood flow and carry substances."]],
      cam: [[0, [5.0, 2.2, 5.0], [5.7, 0.55, 0.3]], [5.0, [5.1, 2.1, 4.8], [5.7, 0.55, 0.3]], [5.01, [1.9, 2.2, 4.1], [2.3, 0.45, 0.6]], [10.0, [1.9, 2.0, 3.9], [2.3, 0.45, 0.6]], [10.01, [0.5, 2.3, 4.5], [1.0, 0.5, 0.85]], [14.5, [0.5, 2.1, 4.3], [1.0, 0.5, 0.85]], [14.51, [1.2, 2.7, 8.6], [1.7, 0.95, 3.2]], [21, [1.2, 2.5, 8.2], [1.7, 0.95, 3.2]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "Which food helps most to make new cells? Think about which nutrient those cells need.", ans: "The beans! They give you protein.", vi: "Món nào giúp cơ thể tạo tế bào mới nhiều nhất? Nhớ xem tế bào mới cần chất gì.", caps: [[0.6, 10, "Bread, butter, beans."], [2.2, 10, "Which helps most to make <b>new cells</b>?"], [10.5, 14, "<b class='big'>The beans!</b> They give protein."]],
      cam: [[0, [0, 4.8, 8.2], [0, -0.35, 0.2]], [10, [0, 4.5, 7.7], [0, -0.35, 0.2]], [10.01, [2.9, 2.5, 4.2], [3.6, 0.6, 0.3]], [14, [2.9, 2.4, 4.0], [3.6, 0.6, 0.3]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false, parts = await loadParts("anatomy-arm.bin"); scene.add(bench(36, 17, "#7d5236"));
    const F = { bread: bread(scene), butter: butter(scene), oil: oil(scene), beans: beans(scene, hq), meal: meal(scene), cheese: cheese(scene), orange: oranges(scene), cut: cutlery(scene) }, glassy = (liquid, op, lv) => { const w = vessel([[0.4, 0.09], [0.42, 0.14], [0.52, 1.7]], { wall: 0.03, liquid, opacity: op }); w.fill(lv); scene.add(w.g); return w.g; };
    F.milk = glassy("#fbf8ef", 1, 1.38); F.water = glassy("#8fc9e4", 0.55, 1.4); F.milk.traverse((o) => { if (o.renderOrder === 3) { o.castShadow = true; o.material.emissive.set('#fff6e4'); o.material.emissiveIntensity = 0.32; } });
    const AT = { bread: [-4.1, -0.3, 0.2], butter: [-3.7, 2.1, 0.3], oil: [-2.75, -2.1, 0], beans: [3.5, 1.75, 0], meal: [0, 0.2, 0], cheese: [4.4, -1.9, 0.5], orange: [5.0, 0.3, 0], cut: [0, 0, 0], milk: [2.95, -2.2, 0], water: [0.5, -2.6, 0] }, QZ = { bread: [-2.75, 0, 0.2], butter: [0.05, 0.3, 0.15], beans: [2.6, 0.2, 0] };
    const W = zoomWindow(scene), IN = new THREE.Group(), arm = armModel(IN, parts), cel = cellModel(IN), bon = boneModel(IN, parts), blo = bloodModel(W.g, hq), eye = eyeModel(IN), sk = dial("nutSkin", "#d9a17e", "uHeal", { roughness: 0.55 }), skin = { o: mesh(new THREE.CircleGeometry(1.46, 72), sk, W.g, 0, 0, -0.58) }, all = [arm, cel, bon, blo, eye, skin]; W.g.add(IN); IN.position.set(-0.2, -0.06, 0); W.g.traverse((o) => { o.castShadow = o.receiveShadow = false; });
    const tg = { milk: tag("milk", scene), cheese: tag("cheese", scene), leaf: tag("spinach", scene), orange: tag("orange", scene), carrot: tag("carrots", scene), fish: tag("oily fish", scene) };
    scene.background = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#d9d2c4"); l.addColorStop(1, "#a59a88"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); radial(c, 300, 100, 460, [[0, "rgba(255,248,226,.85)"], [1, "rgba(255,248,226,0)"]]); });
    S.key.position.set(-6, 9, 4.5); S.key.intensity = 2.4; S.key.color.set("#fff1dc"); S.hemi.intensity = 0.6; S.rim.intensity = 0.8; S.fill.intensity = 0.5; const C = S.key.shadow.camera; C.left = -8; C.right = 8; C.top = 7; C.bottom = -7; C.updateProjectionMatrix();
    const f = V(0, 0, 0), r = V(0, 0, 0), u = V(0, 0, 0), P = V(0, 0, 0);
    /** window at the place x, y of the picture (0, 0 = middle; 1 = its width, height), radius = share of the height */
    const win = (what, p, x = 0.27, y = 0.12, rad = 0.34, D = 1.5) => { all.forEach((o) => { o.o.visible = o === what; }); if (!what) { W.place(0, -50, 0, 1, camera, null, 0, 0); return; } camera.updateMatrixWorld(); camera.matrixWorld.extractBasis(r, u, f); const H = 2 * D * Math.tan(camera.fov * Math.PI / 360); P.copy(camera.position).addScaledVector(f, -D).addScaledVector(r, x * H * 16 / 9).addScaledVector(u, (y - 0.075) * H); W.place(P.x, P.y, P.z, rad * H / 1.5, camera, null, 0, p); };
    return function frame(n0, t0) {
      const wat = n0 === 4 && t0 >= 14.505, k = n0 === 5 ? 6 : wat ? 5 : n0, t = wat ? t0 - 14.5 : t0; // the last part of the fifth scene is about water
      const q = k === 6; Object.keys(F).forEach((n) => { const a = q ? QZ[n] : AT[n]; F[n].visible = !!a; if (a) { F[n].position.set(a[0], 0, a[1]); F[n].rotation.y = a[2]; } });
      if (k === 5) F.water.position.set(0.6, 0, 3.3); Object.values(tg).forEach((o) => o.show(camera, 0)); const on = (a, b = 99) => seg(t, a, a + 0.6) * (1 - seg(t, b, b + 0.4)), T = (o, a, b, x, y, z, X, Y, Z) => o.show(camera, on(a, b), V(x, y, z), V(X, Y, Z));
      if (k === 0) win(null, 0);
      else if (k === 1) { arm.pose(1.12 + 0.63 * (0.5 - 0.5 * Math.cos(Math.max(0, t - 9.8) * 1.75))); win(t > 9 ? arm : null, on(9.2)); }
      else if (k === 2) { cel.pose(2 * lerp(0, 1, seg(t, 5.8, 9.2)) ); win(t > 4.6 ? cel : null, on(4.8)); }
      else if (k === 3) { bon.T.rotation.y = 0.5 * Math.sin(t * 0.7); bon.h.rotation.y = 0.25 * Math.sin(t * 0.6); if (t < 5.8) win(t > 1.4 ? bon : null, on(1.5)); else { blo.pose(t, 0.35); win(t > 6.6 ? blo : null, on(6.8)); } T(tg.milk, 0.6, 5.3, 2.75, 1.0, -1.75, 2.35, 0.45, -1.4); T(tg.cheese, 0.8, 5.3, 4.3, 0.7, -1.9, 4.2, 1.45, -2.0); T(tg.leaf, 6.3, 99, 0.5, 0.75, -0.4, 0.3, 1.35, -0.5); }
      else if (k === 4) {
        if (t < 5) { sk.userData.dial.value = seg(t, 2.0, 4.4); win(t > 1.0 ? skin : null, on(1.1)); } else if (t < 10) { const d = seg(t, 7.2, 9.0); eye.u.value = lerp(0.13, 0.33, d); eye.o.rotation.set(0.06, -0.38 + 0.12 * Math.sin(t), 0); win(eye, on(5.8)); } else { bon.T.rotation.y = 0.5 * Math.sin(t * 0.7); bon.h.rotation.y = 0.25 * Math.sin(t * 0.6); win(bon, on(10.8)); }
        T(tg.orange, 0.6, 4.6, 4.75, 0.75, -0.05, 4.35, 1.32, 0.2); T(tg.carrot, 5.4, 9.6, 1.4, 0.45, 0.7, 1.3, 1.15, 0.6); T(tg.fish, 10.4, 99, 0, 0.6, 0.95, -0.1, 1.2, 0.8);
      } else if (k === 5) { blo.pose(t, 0.75); win(blo, on(0.9)); }
      else { cel.pose(2 * seg(t, 11, 13.4)); win(t > 10.02 ? cel : null, t > 10.02 ? 1 : 0); }
    };
  }
};

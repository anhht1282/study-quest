// Film "Why do cells have different shapes?" - Science 7, topic 1.3 Specialised cells: the structure fits the function.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, fade, mesh, sphere, cyl, std, studio, backdrop, radial, dots, arrow, showArrow, LOOKS } from "./core.js";
import { tag } from "./s8-1-1.js";

LOOKS.s713cell = `float n = vn(q * 7.), s = vn(q * 34.); hgt = .010 * n + .004 * s; tint = vec3(.84 + .26 * n) * (.93 + .14 * s);`;
LOOKS.s713nuc = `float n = vn(q * 16.); hgt = .012 * n; tint = vec3(.7 + .55 * n);`;
LOOKS.s713base = `float s = vn(vec3(q.x * 1.6, q.y * 16., q.z * 3.)), n = vn(q * 26.); hgt = .03 * s; tint = vec3(.72 + .4 * s) * (.92 + .14 * n);`;
LOOKS.s713dust = `float n = vn(q * 21.); hgt = .02 * n; tint = vec3(.6 + .7 * n);`;
LOOKS.s713soil = `float n = vn(q * 5.), s = vn(q * 30.); hgt = .05 * n + .02 * s; tint = vec3(.62 + .5 * n) * (.8 + .4 * s);`;
LOOKS.s713root = `float n = vn(q * vec3(9., 2.4, 9.)), s = vn(q * 40.); hgt = .02 * n + .003 * s; tint = vec3(.84 + .2 * n);`;
// the cut face of the root: rows of long cells, thin tubes in the middle
LOOKS.s713cut = `float mid = smoothstep(.55, .35, abs(q.x)), w = mix(.31, .13, step(.5, mid)), cx = q.x / w, id = floor(cx), fy = q.y / mix(.78, 2.6, step(.5, mid)) + h3(vec3(id, 1., 2.)) * 3.;
  float ex = min(fract(cx), 1. - fract(cx)) * w, ey = min(fract(fy), 1. - fract(fy)) * .78, e = smoothstep(.015, .045, min(ex, ey)); float t = h3(vec3(id, floor(fy), 4.));
  hgt = -.05 * e; tint = mix(vec3(1.12, 1.10, .98), mix(vec3(.80, .84, .72), vec3(.90, .92, .82), t), e) * mix(vec3(1.), vec3(.97, .92, .72), mid);`;
LOOKS.s713musc = `float s = .5 + .5 * sin(q.y * 44.), n = vn(vec3(q.x * 14., q.y * 1.5, q.z * 14.)); hgt = .010 * s + .008 * n; tint = mix(vec3(.62, .46, .46), vec3(1.12, .98, .96), .6 * s + .4 * n);`;
LOOKS.s713tile = `vec2 g = abs(fract(q.xy / vec2(1.5, 1.5)) - .5); float e = smoothstep(.485, .47, max(g.x, g.y)); hgt = .03 * e; tint = mix(vec3(.62, .62, .60), vec3(1.), e) * (.97 + .05 * vn(q * 2.));`;

const M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler(), v2 = (a) => a.map((p) => new THREE.Vector2(...p));

/** closed skin round a line: axis(u) -> Vector3, size(u) -> [a, b, e]: half sizes along ref and across, e = squareness (1 round, .5 box-like). sAt(u): value stored in aS */
export function sweep(axis, size, n, m, ref = V(0, 1, 0), sAt = null) {
  const pos = [], idx = [], aS = [], T = V(0, 0, 0), N = V(0, 0, 0), B = V(0, 0, 0), sg = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = axis(u), q = axis(Math.min(1, u + 0.004)); T.copy(q).sub(axis(Math.max(0, u - 0.004))).normalize(); N.copy(ref).addScaledVector(T, -ref.dot(T)).normalize(); B.crossVectors(T, N);
    const [a, b, e = 1] = size(u);
    for (let j = 0; j < m; j++) { const f = j / m * Math.PI * 2, c = sg(Math.cos(f), e) * a, s = sg(Math.sin(f), e) * b; pos.push(p.x + N.x * c + B.x * s, p.y + N.y * c + B.y * s, p.z + N.z * c + B.z * s); if (sAt) aS.push(sAt(u)); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; idx.push(a, b, b + m, a, b + m, a + m); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); if (sAt) G.setAttribute("aS", new THREE.Float32BufferAttribute(aS, 1)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
/** joins indexed geometries that have the same attributes */
export function joinGeo(list) {
  const G = new THREE.BufferGeometry(), idx = []; let base = 0; list.forEach((g) => { const I = g.index.array; for (let i = 0; i < I.length; i++) idx.push(I[i] + base); base += g.attributes.position.count; });
  for (const k of Object.keys(list[0].attributes)) { const s = list[0].attributes[k].itemSize, a = new Float32Array(base * s); let o = 0; list.forEach((g) => { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }); G.setAttribute(k, new THREE.BufferAttribute(a, s)); }
  G.setIndex(idx); return G;
}
/** a stone or grain: ball with dents */
export function lump(seed, det = 2) { const G = new THREE.IcosahedronGeometry(1, det), p = G.attributes.position, R = rng(seed), a = R() * 9, b = R() * 9, c = R() * 9; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.2 * Math.sin(x * 2.3 + a) * Math.cos(y * 2.7 + b) + 0.13 * Math.sin(z * 4.3 + c + x * 2); p.setXYZ(i, x * k * 1.15, y * k * 0.82, z * k); } G.computeVertexNormals(); return G; }

// ------------------------------------------------------------------ the lining of the windpipe: ciliated cells
const CW = 0.92, CH = 2.6, CL = 0.72, MUC = CH + CL + 0.24;
const cilU = { uT: { value: 0 }, uGo: { value: 1 } };
/** thin threads that beat like a row of oars; the arc keeps its length */
function ciliaMat() {
  const m = new THREE.MeshPhysicalMaterial({ color: "#f7d9cb", roughness: 0.4, clearcoat: 0.4, emissive: "#8a4a3c", emissiveIntensity: 0.18 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = cilU.uT; s.uniforms.uGo = cilU.uGo;
    s.vertexShader = "uniform float uT, uGo;\n" + s.vertexShader.replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
      float cx = (modelMatrix * instanceMatrix[3]).x, cz = instanceMatrix[3][2], ph = fract(uT * .9 - cx * .13 + cz * .05 + .03 * sin(cx * 40.));
      float kk = ph < .34 ? mix(-.75, 1.25, smoothstep(0., .34, ph)) : mix(1.25, -.75, smoothstep(.34, 1., ph));
      kk = mix(.45 + .5 * sin(cx * 23. + cz * 17.), kk, uGo); kk += step(abs(kk), .02) * .03; float aa = kk * position.y; objectNormal = vec3(cos(aa) * objectNormal.x + sin(aa) * objectNormal.y, -sin(aa) * objectNormal.x + cos(aa) * objectNormal.y, objectNormal.z);`)
      .replace("#include <begin_vertex>", "vec3 transformed = vec3((1. - cos(aa)) / kk + cos(aa) * position.x, sin(aa) / kk - sin(aa) * position.x, position.z);");
  };
  m.customProgramCacheKey = () => "s713-cilia"; return m;
}
const ciliumGeo = () => { const G = new THREE.CylinderGeometry(0.014, 0.024, 1, 5, 7, true); G.translate(0, 0.5, 0); return G; };
/** cilia on the top of a cell: list of [x, z] of cell middles */
function ciliaOn(spots, per, y, parent, seed) {
  const R = rng(seed), m = new THREE.InstancedMesh(ciliumGeo(), ciliaMat(), spots.length * per); let k = 0; m.frustumCulled = false; m.receiveShadow = true;
  spots.forEach(([x, z]) => { for (let i = 0; i < per; i++) { const a = i * 2.39996 + R() * 0.3, r = Math.sqrt((i + 0.5) / per) * CW * 0.43; M4.compose(V(x + Math.cos(a) * r, y + 0.10 - r * r * 0.5, z + Math.sin(a) * r), QA.identity(), S3.set(1, CL * (0.92 + R() * 0.16), 1)); M4.elements[0] = M4.elements[10] = CL; m.setMatrixAt(k++, M4); } });
  parent.add(m); return m;
}
const cellGeo = (seed) => { const R = rng(seed), a = R() * 6, w = CW * 0.5; return sweep((u) => V(0.05 * Math.sin(u * 3 + a), CH * u, 0.03 * Math.cos(u * 4 + a)), (u) => { const e = u < 0.06 ? Math.sqrt(1 - (1 - u / 0.06) ** 2) : u > 0.94 ? Math.sqrt(Math.max(0, 1 - ((u - 0.94) / 0.06) ** 2)) : 1, s = w * e * (0.975 + 0.025 * Math.sin(u * 7 + a)); return [Math.max(s, 0.001), Math.max(s, 0.001), 0.62]; }, 30, 28, V(0, 0, 1)); };
/** one see-through ciliated cell with its nucleus */
function ciliatedCell(parent, seed, goblet) {
  const g = new THREE.Group(), R = rng(seed + 3), c = mesh(cellGeo(seed), real("s713cell", goblet ? "#e9d9a2" : "#f0a79b", { roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.3, side: THREE.DoubleSide }), g); fade(c, 0.5, 0.75); c.castShadow = false; c.renderOrder = 5; c.material.depthWrite = false; parent.add(g);
  const n = mesh(sphere(1, 30, 22), real("s713nuc", "#7446a8", { roughness: 0.45, clearcoat: 0.3 }), g, 0.02, goblet ? 0.45 : 0.95 + R() * 0.3, 0.05); n.scale.set(0.23, goblet ? 0.24 : 0.36, 0.23);
  if (goblet) { const m = new THREE.InstancedMesh(sphere(1, 12, 9), new THREE.MeshPhysicalMaterial({ color: "#dfe08c", roughness: 0.2, clearcoat: 0.8 }), 70); for (let i = 0; i < 70; i++) { const a = R() * 6.28, y = 0.95 + R() * 1.45, r = Math.sqrt(R()) * 0.3, s = 0.07 + R() * 0.05; M4.compose(V(Math.cos(a) * r, y, Math.sin(a) * r), QA.identity(), S3.set(s, s, s)); m.setMatrixAt(i, M4); } g.add(m); }
  else { const m = new THREE.InstancedMesh(sphere(1, 10, 8), std("#c75a4a", { roughness: 0.5 }), 26); for (let i = 0; i < 26; i++) { const a = R() * 6.28, y = 0.3 + R() * 2.0, r = 0.27 + R() * 0.08; M4.compose(V(Math.cos(a) * r, y, Math.sin(a) * r), QA.setFromEuler(E3.set(R() * 3, R() * 3, 0)), S3.set(0.03, 0.065, 0.03)); m.setMatrixAt(i, M4); } g.add(m); }
  return g;
}
const lin3 = {}, FLOW = 0.55, GRAINS = 34, GOB = [3, 9];
function buildLining(scene, hq) {
  const g = lin3.g = new THREE.Group(); scene.add(g); const R = rng(41), front = [], spots = [], nx = 15, back = [];
  for (let i = 0; i < nx; i++) { const x = (i - (nx - 1) / 2) * CW, gb = GOB.includes(i); const c = ciliatedCell(g, 11 + i * 7, gb); c.position.set(x, 0, 0); if (!gb) spots.push([x, 0]); for (let z = 1; z < 4; z++) { back.push([x + (z % 2) * CW * 0.5, -z * CW * 0.95]); if ((i * 7 + z * 5) % 9) spots.push([x + (z % 2) * CW * 0.5, -z * CW * 0.95]); } }
  const bm = new THREE.InstancedMesh(cellGeo(5), real("s713cell", "#e79488", { roughness: 0.4, clearcoat: 0.35 }), back.length); back.forEach(([x, z], k) => { M4.makeTranslation(x, 0, z); bm.setMatrixAt(k, M4); }); bm.receiveShadow = bm.castShadow = true; bm.frustumCulled = false; g.add(bm);
  mesh(new THREE.BoxGeometry(nx * CW + 1, 2.4, 4.4), real("s713base", "#c9705f", { roughness: 0.6 }), g, 0.2, -1.22, -1.6);
  lin3.cil = ciliaOn(spots, hq ? 40 : 22, CH, g, 9);
  lin3.muc = mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: "#d5dc8a", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true, opacity: 0.55, depthWrite: false }), g); lin3.muc.renderOrder = 7; lin3.muc.castShadow = false; lin3.muc.frustumCulled = false;
  lin3.muc.geometry = sweep((u) => V(-7.4 + 14.8 * u, 0, 0), () => [0.2, 1.9, 0.55], 150, 26); lin3.rest = lin3.muc.geometry.attributes.position.array.slice();
  const dg = lump(8), dm = real("s713dust", "#5a5048", { roughness: 0.9 }); lin3.dust = Array.from({ length: GRAINS }, (_, k) => { const germ = k % 5 === 4, o = mesh(germ ? new THREE.CapsuleGeometry(0.5, 1.3, 6, 14) : dg, germ ? std("#5c9a55", { roughness: 0.4 }) : dm, g), s = germ ? 0.075 : 0.05 + R() * 0.075; o.scale.setScalar(s); o.renderOrder = 6; o.userData = { x: -6.4 + ((k * 0.618) % 1) * 11, z: 0.95 - R() * 1.3, t: 4.4 + (k % 12) * 0.42 + R() * 0.3, y: R() * 0.12, r: [R() * 6, R() * 6] }; return o; });
  lin3.light = new THREE.PointLight("#ffd9c8", 14, 9, 1.6); lin3.light.position.set(0, 5.2, 3.4); g.add(lin3.light);
}
/** go: the cilia beat; fall: seconds on the dust clock; moved: how far the mucus has moved; thick: extra mucus */
function poseLining(time, go, fall, moved, thick = 0) {
  cilU.uT.value = time; cilU.uGo.value = go; const P = lin3.muc.geometry.attributes.position, A = lin3.rest;
  const wave = (x, z) => 0.045 * Math.sin((x - moved) * 2.1 + z) + 0.035 * Math.sin((x - moved) * 4.7 - z * 2.3) + 0.03 * Math.sin((x - moved) * 1.1 + z * 3.1), up = (x, z) => MUC + 0.05 * thick + wave(x, z);
  for (let i = 0; i < P.count; i++) { const x = A[i * 3], y = A[i * 3 + 1], z = A[i * 3 + 2] - 1.0, w = wave(x, z); P.setXYZ(i, x, MUC + y * (1 + 0.55 * thick) + 0.16 * thick * (y > 0 ? 1 : 0) + (y > 0 ? 1 : 0.35) * w, z); } P.needsUpdate = true; lin3.muc.geometry.computeVertexNormals();
  lin3.dust.forEach((o, k) => { const u = o.userData, q = fall - u.t, y0 = up(u.x, u.z) + 0.02 + u.y; o.visible = q > -2.2; const run = Math.max(0, q) * FLOW * go, x = u.x + run; if (q < 0) o.position.set(u.x + 0.25 * Math.sin(q * 2 + k), y0 + 1.5 * -q, u.z); else o.position.set(x, up(x, u.z) + 0.02 + u.y - 0.12 * smooth(0, 1, q), u.z); o.rotation.set(u.r[0] + (q < 0 ? q * 1.5 : 0), u.r[1], 0); if (x > 7.2) o.visible = false; });
}

// ------------------------------------------------------------------ a neurone and the muscle at its end
const nerU = { uP: { value: -9 } }, AX = 13.5;
function nerveMat(color, o = {}) {
  const m = new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.3, transparent: true }, o));
  m.onBeforeCompile = (s) => {
    s.uniforms.uP = nerU.uP; s.vertexShader = "attribute float aS; varying float vS, vR;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vS = aS; vR = length(position);");
    s.fragmentShader = "uniform float uP; varying float vS, vR;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2), d = vS - uP, gl = exp(-d * d * (d > 0. ? 9. : 1.6));
      outgoingLight = mix(outgoingLight, vec3(2.2, 1.35, .18), .85 * gl) + vec3(.45, .65, 1.) * fr * .4; diffuseColor.a = clamp(mix(.45, 1., smoothstep(.74, 1.0, vR)) + .6 * fr + gl * .3, 0., 1.);\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => "s713-nerve"; return m;
}
function neuroneGeo(seed, det = 1) {
  const R = rng(seed), parts = [], horns = [], dirs = [[-1, 0.15, 0.1], [-0.7, 0.8, 0.25], [-0.55, -0.85, 0.15], [0.15, 1, -0.25], [0.2, -1, 0.3], [-0.6, 0.1, 0.9], [-0.7, -0.25, -0.8], [0.45, 0.8, -0.6]].map((d) => V(...d).normalize());
  const br = (p, d, len, r, s0, depth) => { // a branch: from p along d, thinner and thinner, then divides
    const side = V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(len * 0.42), c = new THREE.CatmullRomCurve3([p.clone(), p.clone().addScaledVector(d, len * 0.35).addScaledVector(side, 0.35), p.clone().addScaledVector(d, len * 0.7).addScaledVector(side, 0.6), p.clone().addScaledVector(d, len).add(side)]), e = depth ? 0.55 : 0.12;
    parts.push(sweep((u) => c.getPoint(u), (u) => { const w = r * (depth === 2 ? 0.45 + 0.55 * (1 - u) ** 2.2 : lerp(1, e, u)); return [w, w]; }, Math.round(12 * det), Math.round(9 * det), Math.abs(d.z) > 0.8 ? V(0, 1, 0) : V(0, 0, 1), (u) => s0 - len * u));
    if (depth) { const end = c.getPoint(0.97), n = depth === 2 ? 3 : 2; for (let k = 0; k < n; k++) { const t = c.getTangent(1).multiplyScalar(1.1).add(V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(1.5)).normalize(); br(end, t, len * (0.62 + R() * 0.25), r * (depth === 2 ? 0.45 : 0.56), s0 - len, depth - 1); } }
  };
  dirs.forEach((d) => { horns.push(d); br(d.clone().multiplyScalar(0.93), d, 1.2 + R() * 0.4, 0.15, -0.75, 2); }); horns.push(V(1, 0, 0));
  const S = new THREE.SphereGeometry(0.78, 60, 44), P = S.attributes.position, v = V(0, 0, 0), s = new Float32Array(P.count);
  for (let i = 0; i < P.count; i++) { v.set(P.getX(i), P.getY(i), P.getZ(i)).normalize(); let r = 0.76; horns.forEach((h) => { r += 0.34 * Math.exp((v.dot(h) - 1) * 26); }); r += 0.025 * Math.sin(v.x * 7 + v.y * 5); P.setXYZ(i, v.x * r, v.y * r, v.z * r); s[i] = 0.0; }
  S.setAttribute("aS", new THREE.BufferAttribute(s, 1)); S.deleteAttribute("uv"); S.computeVertexNormals(); parts.push(S);
  return parts;
}
const axonPt = (u) => V(0.93 + (AX - 0.93) * u, (0.42 * Math.sin(u * 7.4) + 0.16 * Math.sin(u * 17)) * smooth(0, 0.12, u) * (1 - smooth(0.9, 1, u)), 0.35 * Math.sin(u * 5.2) * smooth(0, 0.15, u));
const ner = {};
function buildNerve(scene) {
  const g = ner.g = new THREE.Group(); scene.add(g); const parts = neuroneGeo(17); parts.push(sweep(axonPt, (u) => { const w = 0.115 + 0.05 * Math.exp(-u * 26); return [w, w]; }, 150, 14, V(0, 0, 1), (u) => 0.6 + (AX - 0.6) * u));
  const end = axonPt(1); ner.ends = [[1.32, 1.25, 0.12], [1.36, 0.45, 0.22], [1.36, -0.4, 0.2], [1.3, -1.2, 0.1]].map(([x, y, z]) => { const to = end.clone().add(V(x, y, z)), c = new THREE.CatmullRomCurve3([end.clone().add(V(-0.08, 0, 0)), end.clone().add(V(x * 0.42, y * 0.25, z * 0.5)), end.clone().add(V(x * 0.7, y * 0.8, z)), to]); parts.push(sweep((u) => c.getPoint(u), (u) => { const b = 0.19 * Math.sqrt(Math.max(0.00001, 1 - ((u - 0.87) / 0.13) ** 2)), w = u < 0.87 ? Math.max(0.07, u > 0.74 ? b : 0) : b; return [w, w]; }, 44, 16, V(0, 0, 1), (u) => AX + 1.4 * u)); return to; });
  ner.mat = nerveMat("#7f93c4"); ner.geo = joinGeo(parts); const o = mesh(ner.geo, ner.mat, g); o.renderOrder = 4; o.frustumCulled = false; o.castShadow = false;
  const nu = ner.nuc = mesh(sphere(0.33, 40, 30), real("s713nuc", "#7446a8", { roughness: 0.4 }), g, -0.02, 0, 0.12); mesh(sphere(0.1, 20, 14), std("#3b1f66"), nu, 0.1, 0.08, 0.25);
  // dim neurones far behind
  const bg = joinGeo(neuroneGeo(29, 0.6)), bm = std("#31566e", { roughness: 0.8 }); [[-4.5, 2.6, -6, 1.1], [4.5, -2.7, -6, 1.0], [6.5, 3.1, -8, 1.2], [12, 3.6, -9, 1.2]].forEach(([x, y, z, s], k) => { const m = mesh(bg, bm, g, x, y, z); m.scale.setScalar(s); m.rotation.set(k, k * 2, k); m.castShadow = false; });
  // muscle fibres
  ner.mus = new THREE.Group(); ner.mus.position.set(AX + 1.3, 0, 0); g.add(ner.mus); const mm = real("s713musc", "#b8443c", { roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3 });
  [[0, 0.02], [0.72, 0.1], [1.42, 0], [0.34, -0.68], [1.08, -0.66], [1.8, -0.62]].forEach(([x, z], k) => mesh(sweep((u) => V(0, -4.2 + 8.4 * u, 0), (u) => { const w = 0.375 + 0.012 * Math.sin(u * 21 + k); return [w, w]; }, 40, 26, V(0, 0, 1)), mm, ner.mus, x + 0.34, 0, z));
}
function poseNerve(p, squeeze) { nerU.uP.value = p; const s = squeeze; ner.mus.scale.set(1 + 0.12 * s, 1 - 0.2 * s, 1 + 0.12 * s); }

// ------------------------------------------------------------------ a root hair cell in the soil
const HL = 5.6, hairY = (x) => 0.1 * Math.sin(x * 1.5) - 0.05 * x;
const hairCellGeo = (k = 1) => sweep((u) => { const x = HL * (u < 0.35 ? u / 0.35 * 1.0 : 1 + (u - 0.35) / 0.65 * (HL - 1)) / HL * 1; return V(x * 1, x > 0.9 ? hairY(x - 0.9) * smooth(0.9, 1.6, x) : 0, 0); }, (u) => {
  const x = u < 0.35 ? u / 0.35 : 1 + (u - 0.35) / 0.65 * (HL - 1), body = x < 0.12 ? Math.sqrt(1 - (1 - x / 0.12) ** 2) : 1 - smooth(0.8, 0.99, x), tip = x > HL - 0.2 ? Math.sqrt(Math.max(0, 1 - ((x - HL + 0.2) / 0.2) ** 2)) : 1, h = 0.19 * tip * (1 - 0.15 * x / HL);
  const f = x < 0.12 ? 0 : 1; return [Math.max(0.001, (body * (1.05 - h * f) + h * f) * k), Math.max(0.001, (body * (0.52 - h * f) + h * f) * k), lerp(0.55, 1, smooth(0.6, 1, x))]; }, 130, 34);
function rootHairCell(parent) {
  const g = new THREE.Group(); parent.add(g); const w = mesh(hairCellGeo(), real("s713cell", "#fff3cf", { emissive: "#7a6a3c", emissiveIntensity: 0.35, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2, side: THREE.DoubleSide }), g); fade(w, 0.42, 1); w.renderOrder = 6; w.material.depthWrite = false; w.castShadow = false;
  const v = mesh(hairCellGeo(0.7), new THREE.MeshPhysicalMaterial({ color: "#a9dcf2", roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.42, depthWrite: false }), g, 0.1, 0, 0); v.scale.x = 0.965; v.renderOrder = 5; v.castShadow = false;
  const n = mesh(sphere(1, 30, 22), real("s713nuc", "#7446a8", { roughness: 0.4 }), g, 0.5, 0.86, 0.12); n.scale.set(0.2, 0.13, 0.16); return g;
}
const root = {}, RX = -2.4, RR = 1.5;
function buildRoot(scene, hq) {
  const g = root.g = new THREE.Group(); scene.add(g); const R = rng(67), prof = (y) => RR * Math.pow(clamp((y + 7.2) / 2.6), 0.5);
  // the root, cut in half: the back half and the cut face
  const G = new THREE.LatheGeometry(v2(Array.from({ length: 60 }, (_, i) => { const y = lerp(-7.2, 9, (i / 59) ** 1.3); return [Math.max(0.001, prof(y)), y]; })), 60, Math.PI / 2, Math.PI); mesh(G, real("s713root", "#efe6c9", { roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide }), g, RX, 0, 0);
  const sh = new THREE.Shape(); for (let i = 0; i <= 50; i++) { const y = lerp(-7.2, 9, (i / 50) ** 1.3); i ? sh.lineTo(prof(y), y) : sh.moveTo(0, y); } for (let i = 50; i >= 0; i--) { const y = lerp(-7.2, 9, (i / 50) ** 1.3); sh.lineTo(-prof(y), y); } mesh(new THREE.ShapeGeometry(sh), real("s713cut", "#f2ecd2", { roughness: 0.45, clearcoat: 0.4 }), g, RX, 0, 0.005);
  root.cell = rootHairCell(g); root.cell.position.set(RX + RR - 0.86, 0, 0.12);
  // other root hairs
  const hm = real("s713root", "#f2ecd8", { roughness: 0.35, clearcoat: 0.4 }), hg = [1, 2, 3, 4].map((k) => sweep((u) => V(3.6 * u, 0.35 * Math.sin(u * 3 + k) * u + 0.12 * Math.sin(u * 9 + k * 2), 0.4 * Math.sin(u * 2.4 + k * 2) * u), (u) => { const w = 0.075 * Math.sqrt(Math.max(0.0004, 1 - u ** 9)); return [w, w]; }, 26, 9)), hn = hq ? 210 : 120;
  root.hairs = []; hg.forEach((gg, j) => { const n = Math.floor(hn / 4), m = new THREE.InstancedMesh(gg, hm, n); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; for (let i = 0; i < n; i++) { let y, a; do { y = -4.4 + R() * 12; a = R() < 0.55 ? (R() < 0.5 ? 0.03 + R() * 0.5 : Math.PI - 0.03 - R() * 0.5) : R() * Math.PI; } while (Math.abs(y) < 0.95 && a < 0.9); const s = (0.4 + R() * 0.65) * smooth(-4.9, -2.6, y); QA.setFromEuler(E3.set(0, a, (R() - 0.5) * 0.7)); M4.compose(V(RX + Math.cos(a) * RR * 0.97, y, -Math.sin(a) * RR * 0.97), QA, S3.set(s, 0.75 + s * 0.3, 0.75 + s * 0.3)); m.setMatrixAt(i, M4); } g.add(m); });
  // soil
  const sm = real("s713soil", "#6a543f", { roughness: 0.95 }), cols = ["#ffffff", "#c9b7a4", "#8f7c6c", "#e8c9a0", "#75675c"].map((c) => new THREE.Color(c)), all = [], N = hq ? 1000 : 560; let guard = 0;
  while (all.length < N && guard++ < 9000) { const s = 0.16 + R() ** 2 * 0.5, x = -9 + R() * 19, y = -8 + R() * 17, z = -3.6 + R() * 3.3, d = Math.abs(x - RX) - prof(y); if (d < s * 1.1 + 0.05 && z > -1.9) continue; const hx = x - (RX + RR); if (hx > -0.8 && hx < HL - 0.2 && Math.abs(y - hairY(Math.max(0, hx))) < s + 0.42 && z > -0.9) continue; if (z > -0.7 && s > 0.36) continue; all.push([x, y, z, s]); }
  [3, 7, 12, 15].forEach((sd, j) => { const L = all.filter((p, i) => i % 2 === j % 2 && (p[3] > 0.33) === (j > 1)), m = new THREE.InstancedMesh(lump(sd, j > 1 ? 2 : 1), sm, L.length); L.forEach((p, i) => { M4.compose(V(p[0], p[1], p[2]), QA.setFromEuler(E3.set(R() * 6, R() * 6, R() * 6)), S3.set(p[3], p[3], p[3])); m.setMatrixAt(i, M4); m.setColorAt(i, cols[Math.floor(R() * 5)]); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); });
  mesh(new THREE.PlaneGeometry(40, 30), std("#33261b", { roughness: 1 }), g, 0, 0, -3.7);
  // films of water between the grains
  const wm = new THREE.MeshPhysicalMaterial({ color: "#6fc4ee", roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false }), W = new THREE.InstancedMesh(sphere(1, 20, 14), wm, 46); for (let i = 0; i < 46; i++) { const p = all[(i * 13) % all.length], x = -0.4 + R() * 6, sd = R() < 0.5 ? 1 : -1, s = 0.1 + R() * 0.16; M4.compose(V(i < 26 ? x : p[0], i < 26 ? hairY(x + 0.4) + sd * (0.5 + R() * 1.6) : p[1], i < 26 ? -0.25 - R() * 0.3 : p[2] + 0.2), QA.identity(), S3.set(s * 1.4, s * 0.8, s)); W.setMatrixAt(i, M4); } W.renderOrder = 3; g.add(W);
  root.n = 130; root.w = dots(root.n, 0.062, new THREE.MeshPhysicalMaterial({ color: "#58b9ff", emissive: "#1f8dff", emissiveIntensity: 0.6, roughness: 0.15 })); root.w.mesh.castShadow = false; root.w.mesh.renderOrder = 4; g.add(root.w.mesh);
  root.p = Array.from({ length: root.n }, () => ({ d: R() * 7, s: 0.9 + R() * (HL - 1.3), a: R() * 6.28, r: 0.75 + R() * 0.8, j: R() * 6.28, o: R() - 0.5, q: R() - 0.5 }));
}
/** water goes from the soil through the hair to the root; on = seconds since it started */
function poseRoot(on, time) {
  const X0 = root.cell.position.x, U = 7;
  root.p.forEach((p, k) => { // 0..2.2 to the hair, then along it into the root
    const q = on - p.d * 0.8, c = q < 0 ? q : q % U, s0 = X0 + 0.9 + p.s - 0.0, home = V(s0 + 0.3 * Math.cos(p.a), hairY(p.s) + Math.sin(p.a) * p.r + (Math.sin(p.a) > 0 ? 0.25 : -0.25), 0.25 + 0.15 * Math.sin(p.j)); home.x += 0.04 * Math.sin(time * 1.6 + p.j); home.y += 0.04 * Math.cos(time * 1.3 + p.j); let sz = 1;
    if (c >= 0) { const a = seg(c, 0, 2), run = Math.max(0, c - 1.7), v = 0.95, end = p.s + 0.9 + 1.5, m = V(s0, hairY(p.s) + p.o * 0.14, 0.12 + p.q * 0.12); if (run <= 0) { home.lerp(m, a); sz = c < 0.4 && q > U ? c / 0.4 : 1; } else { const dist = Math.min(run * v * end / 4.4, end), x = s0 - dist, inn = x - X0 - 0.9; home.set(x, inn > 0 ? hairY(inn) + p.o * 0.14 : p.o * 0.14 + (p.j / 3.14 - 1) * 0.5 * smooth(0, -0.6, inn), 0.12 + p.q * 0.12); sz = 1 - lin(dist, end - 0.5, end); } }
    root.w.set(k, home, Math.max(0.0001, sz * clamp(on * 0 + 1))); }); root.w.done();
}

// ------------------------------------------------------------------ kitchen tools on a rail
const kit = {};
function buildKitchen(scene) {
  const g = kit.g = new THREE.Group(); scene.add(g); const steel = kit.steel = new THREE.MeshPhysicalMaterial({ color: "#dfe4e8", metalness: 0.75, roughness: 0.34, side: THREE.DoubleSide, envMapIntensity: 1.6 }), wood = real("wood", "#b9834f", { roughness: 0.5, clearcoat: 0.2 });
  mesh(new THREE.BoxGeometry(18, 12, 0.2), real("s713tile", "#dfe7e4", { roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.08 }), g, 0.75, 0, -0.75); const rail = mesh(cyl(0.06, 0.06, 14, 24), steel, g, 0, 2.35, 0); rail.rotation.z = Math.PI / 2;
  const hook = (x) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -0.1, -0.09), V(0, 0.06, -0.06), V(0, 0.09, 0.03), V(0, 0, 0.1), V(0, -0.3, 0.05), V(0, -0.42, 0.1), V(0, -0.36, 0.2)]), 40, 0.028, 10), steel, g, x, 2.35, 0), hold = (x, tilt) => { hook(x); const t = new THREE.Group(); t.position.set(x, 1.98, 0.11); t.rotation.z = tilt; g.add(t); mesh(new THREE.TorusGeometry(0.09, 0.022, 10, 30), steel, t, 0, -0.06, 0); return t; };
  // whisk
  const w = hold(-2.3, 0.02); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(v2([[0.001, -1.75], [0.1, -1.73], [0.1, -1.5], [0.12, -1.0], [0.1, -0.5], [0.08, -0.25], [0.05, -0.15], [0.001, -0.14]])).getPoints(60), 36), wood, w);
  mesh(cyl(0.105, 0.115, 0.22), steel, w, 0, -1.78, 0); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI, c = [[0.05, -1.8], [0.14, -2.2], [0.42, -2.9], [0.52, -3.35], [0.36, -3.75], [0, -3.9], [-0.36, -3.75], [-0.52, -3.35], [-0.42, -2.9], [-0.14, -2.2], [-0.05, -1.8]].map(([r, y]) => V(Math.cos(a) * r, y + 0.012 * k, Math.sin(a) * r)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, 0.017, 8), steel, w); }
  // ladle
  const l = hold(0, -0.015); mesh(sweep((u) => V(0, lerp(-0.14, -2.95, u), 0.1 * Math.sin(u * 3)), (u) => [0.045, 0.1 - 0.045 * Math.sin(u * 3.1), 0.6], 40, 20, V(0, 0, 1)), steel, l); const bo = [], ar = 0.66; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI / 2; bo.push([Math.max(0.001, Math.sin(a) * ar), -Math.cos(a) * ar]); } for (let i = 20; i >= 0; i--) { const a = i / 20 * Math.PI / 2; bo.push([Math.max(0.001, Math.sin(a) * (ar - 0.035)), -Math.cos(a) * (ar - 0.035) + 0.01]); } const b = mesh(new THREE.LatheGeometry(v2(bo), 64), steel, l, 0, -2.95, 0.62); b.rotation.x = 0.28;
  // slotted turner
  const s = hold(2.3, 0.015); mesh(sweep((u) => V(0, lerp(-0.14, -2.75, u), 0.05 * Math.sin(u * 3)), (u) => [0.035, 0.1 - 0.04 * Math.sin(u * 3.1), 0.6], 40, 20, V(0, 0, 1)), steel, s); const sh = new THREE.Shape(); sh.moveTo(-0.12, 0); sh.quadraticCurveTo(-0.5, -0.12, -0.52, -0.5); sh.lineTo(-0.56, -1.5); sh.quadraticCurveTo(0, -1.62, 0.56, -1.5); sh.lineTo(0.52, -0.5); sh.quadraticCurveTo(0.5, -0.12, 0.12, 0); [-0.28, 0, 0.28].forEach((x) => { const h = new THREE.Path(); h.moveTo(x - 0.05, -0.5); h.lineTo(x - 0.05, -1.25); h.absarc(x, -1.25, 0.05, Math.PI, 0, false); h.lineTo(x + 0.05, -0.5); h.absarc(x, -0.5, 0.05, 0, Math.PI, false); sh.holes.push(h); }); const tu = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 20 }), steel, s, 0, -2.68, 0.02); tu.rotation.x = -0.14;
}

// ------------------------------------------------------------------ red blood cells go from a wider vessel into a capillary (cut open)
const bl = {}, RC = 0.74, VR = (x) => lerp(1.75, 0.68, smooth(-4.2, -0.6, x)), BLOOD = 13;   // VR: inner radius of the vessel at x; BLOOD: seconds of the first part of the scene
LOOKS.s713wall = "float n = vn(q * vec3(2.2, 2.2, 5.)), s = vn(q * 30.); hgt = .02 * n + .003 * s; tint = vec3(.78 + .36 * n) * (.94 + .1 * s);";
/** biconcave disc, thin in the middle; morph 0 = bent like an umbrella, as in a capillary */
function redGeo() {
  const h = (r) => RC * 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.24 + 2.0 * r * r - 1.12 * r ** 4), P = []; for (let k = 0; k <= 40; k++) { const r = Math.sin(k / 40 * Math.PI / 2); P.push(new THREE.Vector2(Math.max(0.0001, r * RC), -h(r))); } for (let k = 39; k >= 0; k--) { const r = Math.sin(k / 40 * Math.PI / 2); P.push(new THREE.Vector2(Math.max(0.0001, r * RC), h(r))); }
  const G = new THREE.LatheGeometry(P, 64), p = G.attributes.position, b = G.clone(), q = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r2 = (x * x + z * z) / (RC * RC); q.setXYZ(i, x * 0.8, y * 0.95 - 0.62 * r2 + 0.2, z * 0.8); } b.computeVertexNormals(); G.morphAttributes.position = [q]; G.morphAttributes.normal = [b.attributes.normal]; return G;
}
function buildBlood(scene) {
  const g = bl.g = new THREE.Group(); scene.add(g); const wall = real("s713wall", "#d98a7c", { roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide }), prof = [], N = 70; for (let k = 0; k <= N; k++) { const x = lerp(-9, 9, k / N); prof.push([VR(x), x]); } for (let k = N; k >= 0; k--) { const x = lerp(-9, 9, k / N); prof.push([VR(x) + 0.17, x]); }
  const G = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(...p)), 60, Math.PI * 0.56, Math.PI * 1.06); const w = mesh(G, wall, g); w.rotation.z = -Math.PI / 2; w.rotation.y = 0; bl.wall = w;
  // body cells around it
  const cm = new THREE.MeshPhysicalMaterial({ color: "#e0a890", roughness: 0.55, transparent: true, opacity: 0.62, depthWrite: false }), nm = real("s713nuc", "#7a4aa8", { roughness: 0.5 }), R = rng(8), bodyG = sphere(1, 48, 32); { const p = bodyG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.sin(x * 2.6 + 1) * Math.cos(y * 3.1) + 0.04 * Math.sin(z * 4 + x * 2); p.setXYZ(i, x * k * 1.15, y * k * 0.84, z * k); } bodyG.computeVertexNormals(); } for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const x = -5.6 + k * 2.5 + 0.5 * R(), y = s * (VR(x) + 1.15 + 0.15 * R()), c = mesh(bodyG, cm, g, x, y, -0.5); c.scale.set(1.18, 0.8, 0.8); c.rotation.z = 0.4 * (R() - 0.5); c.renderOrder = 2; c.castShadow = false; const n = mesh(sphere(0.3, 28, 20), nm, g, x + 0.3 * (R() - 0.5), y + s * 0.05, -0.45); n.scale.set(1.15, 0.85, 0.9); }
  bl.geo = redGeo(); bl.mat = new THREE.MeshPhysicalMaterial({ color: "#c8221c", roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.3 }); bl.cells = Array.from({ length: 11 }, (_, k) => ({ o: mesh(bl.geo, bl.mat, g), y: (R() - 0.5) * 1.5, z: (R() - 0.5) * 0.9, a: R() * 6, b: R() * 6, w: 0.35 + R() * 0.4, k })); bl.cells.forEach((c) => { c.o.morphTargetInfluences = [0]; c.o.frustumCulled = false; });
  bl.ox = dots(bl.cells.length * 6, 0.075, new THREE.MeshPhysicalMaterial({ color: "#6fc3ff", roughness: 0.3, clearcoat: 0.6, emissive: "#2b8fe0", emissiveIntensity: 0.5 })); g.add(bl.ox.mesh); bl.p = V(0, 0, 0); bl.q = new THREE.Quaternion(); bl.n = V(0, 0, 0);
}
function poseBlood(t) {
  const SP = 1.75, LEN = 11 * SP, FL = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -Math.PI / 2), E = new THREE.Euler();
  bl.cells.forEach((c, i) => {
    const u = ((c.k * SP + 0.85 * t) % LEN + LEN) % LEN - 9.3, inn = smooth(-3.2, -0.9, u), free = clamp((VR(u) - RC * 0.8) / 1.0); c.o.position.set(u, c.y * free * 0.9, c.z * free); c.o.quaternion.setFromEuler(E.set(c.a + c.w * t * 0.6, c.b, 0.6 * Math.sin(c.w * t + c.b))).slerp(FL, inn); c.o.morphTargetInfluences[0] = inn; c.o.updateMatrix();
    for (let j = 0; j < 6; j++) { const a = j * 1.0472 + i, side = j % 2 ? 1 : -1, go = seg(u, 0.6 + 0.5 * ((j * 0.37 + i * 0.21) % 1), 3.6), r = 0.62; bl.n.set(Math.cos(a) * r, (j % 3 ? 0.2 : -0.24) - 0.24 * inn, Math.sin(a) * r).multiplyScalar(lerp(1, 0.86, inn)).applyMatrix4(c.o.matrix); bl.p.set(u + 0.5 * go, side * (0.68 + 0.9 * ((j * 0.31 + i * 0.17) % 1) + 0.25), 0.15); bl.n.lerp(bl.p, go); bl.ox.set(i * 6 + j, bl.n, u > 7 || u < -9 ? 0 : 1); }
  }); bl.ox.done();
}

export default {
  id: "s7-1-3", book: "s7", sec: "1.3", poster: 0, title: { en: "Why do cells have different shapes?", vi: "Vì sao các tế bào có hình dạng khác nhau?" },
  scenes: [
    { name: "Question", dur: 7, en: "These are all cells. Why do they look so different?", vi: "Tế bào có lông, hồng cầu, tế bào thần kinh và tế bào lông hút: vì sao chúng khác nhau như vậy?", caps: [[0.8, 7, "Why do these cells have <b>different shapes</b>?"]],
      cam: [[0, [-1.0, 0.8, 13.0], [-0.1, 0.15, 0]], [7, [0.8, 0.5, 11.6], [-0.1, 0.1, 0]]] },
    { name: "Ciliated cells", dur: 13, flow: true, en: "We are inside the windpipe, in slow motion. Sticky mucus traps dust, and tiny cilia sweep it up towards the mouth.", vi: "Mặt trong khí quản: chất nhầy giữ bụi, lông rung quét chất nhầy lên phía sau miệng. Phim chiếu chậm.", caps: [[0.8, 6.4, "<b>Ciliated cells</b> have tiny moving threads."], [7.0, 13, "They sweep <b>mucus</b> and dust away."]],
      cam: [[0, [0.6, 3.6, 9.4], [0.2, 2.5, 0]], [6, [-0.6, 4.7, 6.4], [0.0, 3.15, -0.3]], [13, [1.7, 5.3, 6.8], [0.8, 3.2, -0.4]]] },
    { name: "Red blood cells and neurone", dur: 25, flow: true, en: "Red blood cells contain haemoglobin, which carries oxygen through tiny capillaries. The blue dots are a model. A neurone has a very long axon, and electrical signals travel along it to a muscle. This is not to scale.", vi: "Hồng cầu chứa sắc tố đỏ haemoglobin, mang oxygen (chấm xanh, mô hình) qua các mao mạch rất nhỏ. Tế bào thần kinh có sợi trục (axon) rất dài, tín hiệu điện chạy dọc nó đến cơ. Hình không đúng tỉ lệ.", caps: [[0.8, 4.6, "<b class='hi'>Red blood cells</b> carry <b class='lo'>oxygen</b>."], [5.0, 8.6, "Their red pigment, <b>haemoglobin</b>, holds it."], [9.0, 12.8, "They go through tiny <b>capillaries</b>."], [BLOOD + 0.8, BLOOD + 5, "A <b>neurone</b> has a very long <b>axon</b>."], [BLOOD + 5.4, 25, "Electrical signals race along it to a <b class='hi'>muscle</b>."]],
      cam: [[0, [-5.6, 1.4, 8.2], [-4.6, 0, 0]], [4.8, [-4.0, 1.0, 5.6], [-3.8, 0, 0]], [7.4, [-2.6, 0.9, 5.4], [-2.6, 0, 0]], [10.5, [1.5, 1.2, 6.8], [1.3, 0, 0]], [BLOOD - 0.01, [2.3, 1.2, 6.8], [1.9, 0, 0]], ...[[0, [0.2, 0.7, 7.2], [0.5, -0.1, 0]], [4.4, [2.8, 1.5, 10.2], [2.3, -0.25, 0]], [6.0, [1.2, 1.1, 8.0], [1.0, -0.2, 0]], [10.2, [13.6, 1.1, 8.2], [14.7, -0.35, 0]], [15, [14.6, 0.9, 7.8], [14.9, -0.35, 0]]].map(([t, a, b]) => [BLOOD + t / 1.25, a, b])] },
    { name: "Root hair cell", dur: 12, flow: true, en: "The root is cut in half. A thin hair reaches into the soil and absorbs water. Blue dots are our model of water.", vi: "Rễ cây được cắt đôi. Tế bào lông hút có phần kéo dài, mảnh, vươn vào đất và hấp thụ nước. Chấm xanh là mô hình của nước.", caps: [[0.8, 6.0, "A <b>root hair cell</b> reaches into the soil."], [6.6, 12, "Its long, thin hair <b class='lo'>absorbs water</b>."]],
      cam: [[0, [-0.6, 0.9, 15.5], [-0.7, -0.5, 0]], [5.4, [1.1, 0.7, 7.4], [1.0, -0.4, 0]], [12, [0.3, 0.6, 7.2], [0.5, -0.4, 0]]] },
    { name: "Kitchen tools", dur: 8.5, en: "Kitchen tools have shapes that fit their jobs. Specialised cells are the same.", vi: "Dụng cụ nhà bếp cũng vậy: hình dạng hợp với công việc. Tế bào chuyên hoá có cấu tạo hợp với chức năng.", caps: [[0.6, 8.5, "The shape fits the job."], [3.8, 8.5, "Cells are <b>specialised</b> too."]],
      cam: [[0, [-3.4, 0.4, 11.4], [-0.5, -0.45, 0]], [8.5, [2.6, 0.3, 10.6], [0.2, -0.45, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The cilia have stopped moving. What will happen to the mucus and the dust?", ans: "It goes nowhere! The mucus stays there.", vi: "Lông rung ngừng chuyển động. Chất nhầy và bụi sẽ đi đâu?", caps: [[0.6, 10, "The cilia <b>stop</b> moving."], [2.4, 10, "Where does the mucus go?"], [10.5, 14, "<b class='big'>Nowhere! It stays.</b>"]],
      cam: [[0, [-1.2, 5.0, 7.4], [0, 2.75, -0.2]], [10, [0.2, 5.3, 6.8], [0, 2.75, -0.2]], [10.01, [1.6, 5.4, 5.6], [0.5, 3.1, -0.3]], [14, [0.6, 5.2, 5.2], [0.3, 3.1, -0.3]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false; buildLining(scene, hq); buildNerve(scene); buildRoot(scene, hq); buildKitchen(scene); buildBlood(scene);
    // the three cells side by side
    const trio = new THREE.Group(); scene.add(trio); const a = new THREE.Group(); trio.add(a); ciliatedCell(a, 21, false); ciliaOn([[0, 0]], hq ? 70 : 40, CH, a, 4); const b = new THREE.Group(); trio.add(b); const nm = mesh(ner.geo, ner.mat, b); nm.renderOrder = 4; nm.castShadow = false; b.add(ner.nuc.clone()); const c = rootHairCell(trio), d = mesh(bl.geo, bl.mat, trio); d.morphTargetInfluences = [0];
    const bg = [backdrop((g) => radial(g, 480, 240, 640, [[0, "#3b5a6c"], [0.5, "#1c3140"], [1, "#0a141c"]])), backdrop((g) => radial(g, 480, 120, 640, [[0, "#7a3b35"], [0.5, "#431c1d"], [1, "#1c0a0c"]])), backdrop((g) => radial(g, 480, 220, 640, [[0, "#22435c"], [0.5, "#12283a"], [1, "#060f18"]])), backdrop((g) => radial(g, 480, 200, 700, [[0, "#3a271a"], [1, "#120b07"]]))];
    const tM = tag("mucus", scene), tC = tag("cilia", scene), tA = tag("axon", scene), way = arrow(V(1.2, 4.35, 0.3), V(3.0, 4.35, 0.3)); scene.add(way);
    return function frame(K, T0, time) {
      const blood = K === 2 && T0 < BLOOD, k = blood ? 9 : K, t = K === 2 && !blood ? (T0 - BLOOD) * 1.25 : T0; bl.g.visible = blood; if (blood) poseBlood(T0);
      trio.visible = k === 0; lin3.g.visible = k === 1 || k === 5; ner.g.visible = k === 2; root.g.visible = k === 3; kit.g.visible = k === 4; scene.background = bg[k === 0 ? 0 : k === 2 ? 2 : k === 3 ? 3 : 1]; way.visible = false; [tM, tC, tA].forEach((x) => { x.g.visible = false; });
      const cut = k === 5 && t >= 10; S.key.intensity = k === 4 ? 2.2 : k === 3 ? 3.0 : 2.4; S.hemi.intensity = k === 3 ? 0.8 : 0.5; S.rim.intensity = k === 4 ? 0.8 : 2.4; S.fill.intensity = k === 3 ? 1.2 : 0.8; scene.environmentIntensity = k === 4 ? 0.9 : 0.6; S.key.position.set(5, 8, 8);
      if (k === 0) { cilU.uT.value = time; cilU.uGo.value = 1; nerU.uP.value = lerp(-4, 16, (t * 0.32) % 1); a.position.set(-4.4, -1.35 + 0.05 * Math.sin(time), 0); a.scale.setScalar(1.05); a.rotation.y = 0.3 * Math.sin(time * 0.3); b.position.set(-1.55, 1.55, 0); b.scale.setScalar(0.46); b.rotation.set(0.1 * Math.sin(time * 0.4), 0.12, 0); c.position.set(-0.6, -1.35 + 0.05 * Math.sin(time + 2), 0); c.scale.setScalar(0.95); c.rotation.set(0.15 * Math.sin(time * 0.35), -0.12, 0.05); d.position.set(-2.35, -1.75 + 0.05 * Math.sin(time + 1), 0.2); d.rotation.set(1.05 + 0.12 * Math.sin(time * 0.5), 0.2, 0.25); }
      else if (k === 1) { poseLining(time, 1, t, time * FLOW); tC.show(camera, seg(t, 2.6, 3.4) * (1 - seg(t, 6.0, 6.6)), V(0.0, CH + 0.45, 0.4), V(-1.6, 4.3, 0.4)); const m = seg(t, 7.6, 8.4); tM.show(camera, m, V(-1.2, MUC + 0.18, 0.5), V(-1.9, 4.45, 0.5)); showArrow(way, seg(t, 8.2, 9.2)); }
      else if (k === 2) { const f = t < 6 ? lerp(-5, 0.2, seg(t, 2.6, 6.2)) : lerp(0.2, AX + 1.2, seg(t, 6.0, 10.2)), again = t > 12 ? lerp(5, AX + 1.2, seg(t, 11.4, 13.2)) : -20; poseNerve(t > 12 ? again : t > 10.6 ? -20 : f, seg(t, 10.0, 10.8) * (1 - seg(t, 11.6, 12.4)) + seg(t, 12.9, 13.6)); tA.show(camera, seg(t, 2.4, 3.2) * (1 - seg(t, 5.0, 5.6)), axonPt(0.24), V(4.4, 1.6, 0.4)); }
      else if (k === 3) poseRoot(t - 5.6, time);
      else if (k === 5) { poseLining(time, 0, cut ? 40 : 4.4 + t * 0.75, 0, cut ? 1 : lin(t, 0, 10) * 0.8);  }
    };
  }
};

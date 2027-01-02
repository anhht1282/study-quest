// 🌳 Plants that look real from near and far: crowns of many small cards with painted leaves, firs with needle branches, bushes, grass and
// flowers. All are drawn with few triangles (instances) and sway in the wind. The leaves are painted here, no image files are needed.
import { THREE } from "./engine.js";
import { real, rng } from "../film3d/core.js";

const TAU = Math.PI * 2, lerp = (a, b, p) => a + (b - a) * p;
const WIND = { value: 0 };
/** something that moves the wind: add it once to every scene with plants */
export function wind() { const g = new THREE.Group(); g.userData.tick = (t) => { WIND.value = t; }; return g; }

// ---------------------------------------------------------------- painted leaves (grey, so that every tree can have its own colour)
const made = {};
function picture(name, n, draw) {
  if (made[name]) return made[name];
  const c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d", { willReadFrequently: true }); draw(x, n);
  const d = x.getImageData(0, 0, n, n).data, A = new Uint8Array(d.buffer.slice(0)); for (let i = 0; i < A.length; i += 4) if (A[i + 3] < 90) { const k = A[i + 3] / 90; for (let j = 0; j < 3; j++) A[i + j] = lerp(165, A[i + j], k); }   // no dark edge round the leaves
  const t = new THREE.DataTexture(A, n, n, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return made[name] = t;
}
const sprig = () => picture("sprig", 256, (x, n) => {       // a bunch of oval leaves with a midrib
  const q = rng(12); for (let i = 0; i < 74; i++) {
    const a = q() * TAU, r = Math.sqrt(q()) * n * 0.37, l = n * (0.075 + 0.045 * q()), w = l * 0.5, v = Math.round(lerp(118, 238, i / 74 * 0.75 + 0.25 * q())), b = a + (q() - 0.5) * 1.6;
    x.save(); x.translate(n / 2 + Math.cos(a) * r, n / 2 + Math.sin(a) * r); x.rotate(b); x.fillStyle = `rgb(${v},${v},${Math.round(v * 0.86)})`; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * 0.1, -w, l, 0); x.quadraticCurveTo(-l * 0.1, w, -l, 0); x.fill();
    x.fillStyle = "rgba(60,60,40,.2)"; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * 0.1, w, l, 0); x.fill(); x.strokeStyle = "rgba(255,255,235,.5)"; x.lineWidth = n / 210; x.beginPath(); x.moveTo(-l, 0); x.lineTo(l * 0.9, 0); x.stroke(); x.restore();
  }
});
const needles = () => picture("needles", 256, (x, n) => {   // a fir branch: the stem along the middle, side twigs with needles
  const q = rng(5), line = (a, b, c, d, w, v) => { x.strokeStyle = `rgb(${v},${v},${Math.round(v * 0.94)})`; x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }; x.lineCap = "round";
  const twig = (x0, y0, a, l, s) => { const k = Math.round(l / 3.4); for (let i = 0; i <= k; i++) { const p = i / k, px = x0 + Math.cos(a) * l * p, py = y0 + Math.sin(a) * l * p; for (const e of [-1, 1]) { const b = a + e * (0.55 + 0.35 * q()), m = s * (1 - 0.5 * p) * (0.7 + 0.5 * q()); line(px, py, px + Math.cos(b) * m, py + Math.sin(b) * m, 1.7, Math.round(110 + 75 * p + 60 * q())); } } line(x0, y0, x0 + Math.cos(a) * l, y0 + Math.sin(a) * l, 2, 105); };
  for (let i = 0; i < 8; i++) { const p = i / 8; for (const e of [-1, 1]) twig(n * (0.05 + 0.80 * p + 0.03 * q()), n / 2, e * (0.72 - 0.2 * p + 0.14 * q()), n * (0.40 * Math.sin(Math.PI * (0.22 + 0.72 * p)) * (0.8 + 0.3 * q()) + 0.03), 11); }
  twig(n * 0.02, n / 2, 0, n * 0.9, 13);
});

/** the material of leaves: cut out of the card, lit like a round crown, moved by the wind (strong: how far, as a part of the plant's size) */
export function foliage(kind, color = "#ffffff", strong = 1) {
  const map = kind === "needles" ? needles() : sprig(), m = new THREE.MeshStandardMaterial({ map, color, vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.78 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uWind = WIND;
    s.vertexShader = "uniform float uWind;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      { vec3 w0 = vec3(0.); float big = 1.;
      #ifdef USE_INSTANCING
        w0 = instanceMatrix[3].xyz; big = length(instanceMatrix[1].xyz);
      #endif
        float f = uWind * 1.25 + w0.x * .35 + w0.z * .28, h = max(0., position.y), g = .6 + .4 * sin(uWind * .31 + w0.x * .07);
        transformed.x += ${strong.toFixed(2)} * g * h * h * .022 * (sin(f) + .5 * sin(f * 2.3 + 1.));
        transformed.z += ${strong.toFixed(2)} * g * h * h * .016 * cos(f * .83);
        transformed += ${strong.toFixed(2)} * g * .018 / big * sin(uWind * 3.1 + dot(position, vec3(17., 23., 13.)) + w0.x) * vec3(.6, 1., .5); }`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <map_fragment>", "#include <map_fragment>\n { vec2 e = fwidth(vMapUv) * 256.; diffuseColor.a *= 1. + .28 * max(0., log2(max(max(e.x, e.y), 1e-4))); }")   // far away: no thinner crowns
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal = normalize(vNormal); nonPerturbedNormal = normal;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * .07;");   // light through the leaves
  };
  m.customProgramCacheKey = () => "leaf" + kind + strong; return m;
}

// ---------------------------------------------------------------- shapes
function geo() {
  const P = [], N = [], U = [], C = [], I = [], a = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler();
  return {
    /** a card with its middle at p, turned by r (Euler), half sizes w, h; n: the direction its light comes from; c: brightness */
    card(p, r, w, h, n, c) {
      const k = P.length / 3; q.setFromEuler(e.set(r[0], r[1], r[2])); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { a.set((u * 2 - 1) * w, (v * 2 - 1) * h, 0).applyQuaternion(q); P.push(p[0] + a.x, p[1] + a.y, p[2] + a.z); N.push(...n); U.push(u, v); C.push(c, c, c); } I.push(k, k + 1, k + 2, k, k + 2, k + 3);
    },
    /** four free corners (stem side first) */
    quad(A, n, c0, c1) { const k = P.length / 3; A.forEach((p, i) => { P.push(...p); N.push(...n); U.push(...[[0, 0], [0, 1], [1, 1], [1, 0]][i]); const c = i === 0 || i === 1 ? c0 : c1; C.push(c, c, c); }); I.push(k, k + 1, k + 2, k, k + 2, k + 3); },
    strip(A, B, n, u0, u1, c0, c1) { const k = P.length / 3; [[A[0], u0, 0, c0], [A[1], u0, 1, c0], [B[1], u1, 1, c1], [B[0], u1, 0, c1]].forEach(([p, u, v, c]) => { P.push(...p); N.push(...n); U.push(u, v); C.push(c, c, c); }); I.push(k, k + 1, k + 2, k, k + 2, k + 3); },
    done() { const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); return G; }
  };
}
/** the leaves of a crown. blobs: [x, y, z, radius]; each: cards per blob; size: half size of a card */
export function crown(blobs, each, size, seed = 3) {
  const g = geo(), q = rng(seed), lo = Math.min(...blobs.map((b) => b[1] - b[3])), hi = Math.max(...blobs.map((b) => b[1] + b[3])), cx = blobs.reduce((s, b) => s + b[0], 0) / blobs.length, cz = blobs.reduce((s, b) => s + b[2], 0) / blobs.length, cy = lerp(lo, hi, 0.4);
  for (const [x, y, z, r] of blobs) for (let i = 0; i < each; i++) {
    const v = 1 - 2 * (i + 0.5) / each, a = i * 2.39996 + q(), s = Math.sqrt(1 - v * v), d = r * (0.62 + 0.4 * q()), p = [x + Math.cos(a) * s * d, y + v * d * 0.86, z + Math.sin(a) * s * d];
    const n = new THREE.Vector3(p[0] - cx, (p[1] - cy) * 1.1, p[2] - cz).normalize().multiplyScalar(0.65).add(new THREE.Vector3(Math.cos(a) * s, v, Math.sin(a) * s).multiplyScalar(0.35)).add(new THREE.Vector3(0, 0.22, 0)).normalize();
    const c = (0.42 + 0.58 * Math.pow((p[1] - lo) / (hi - lo), 0.8)) * (0.78 + 0.22 * Math.max(0, v)) * (0.9 + 0.2 * q()), k = size * (0.8 + 0.45 * q());
    g.card(p, [(q() - 0.5) * 2.2, q() * TAU, q() * TAU], k, k, [n.x, n.y, n.z], c);
  }
  return g.done();
}
/** wood: tapered bent limbs, each given by points and the radius at both ends */
function limbs(list, sides = 7) {
  const P = [], N = [], C = [], I = [];
  for (const [pts, r0, r1, b = 1] of list) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), m = pts.length * 2, f = c.computeFrenetFrames(m), k0 = P.length / 3;
    for (let i = 0; i <= m; i++) { const p = c.getPointAt(i / m), r = lerp(r0, r1, Math.pow(i / m, 0.8)); for (let j = 0; j <= sides; j++) { const a = j / sides * TAU, n = f.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(f.binormals[i], Math.sin(a)); P.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); N.push(n.x, n.y, n.z); C.push(b, b, b); } }
    for (let i = 0; i < m; i++) for (let j = 0; j < sides; j++) { const a = k0 + i * (sides + 1) + j, d = a + sides + 1; I.push(a, a + 1, d, d, a + 1, d + 1); }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); return G;
}
const bark = (color) => real("mapStone", color, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });

/** a leafy tree, 1 high. kind 0: round and wide, 1: taller, 2: open, with several stems */
function leafy(kind) {
  const q = rng(70 + kind * 9), W = [], B = [], n = [6, 7, 7][kind], low = [0.36, 0.40, 0.34][kind], wide = [0.27, 0.19, 0.25][kind], top = 0.86;
  W.push([[[0, -0.03, 0], [0.012, 0.16, 0.006], [-0.006, 0.34, 0.01], [0.01, 0.62, 0]], 0.036, 0.012]); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4; W.push([[[Math.cos(a) * 0.072, -0.025, Math.sin(a) * 0.072], [Math.cos(a) * 0.034, 0.018, Math.sin(a) * 0.034], [0.004, 0.10, 0.003]], 0.008, 0.022]); }
  for (let i = 0; i < n; i++) { const a = i * 2.4 + 0.5 * q(), y = lerp(low, 0.68, i / n), r = wide * (0.8 + 0.3 * q()), e = [Math.cos(a) * r, y + 0.10 + 0.05 * q(), Math.sin(a) * r]; W.push([[[0, y - 0.13, 0], [e[0] * 0.45, y - 0.02, e[2] * 0.45], e], 0.017, 0.005]); B.push([e[0], e[1] + 0.03, e[2], 0.135 + 0.03 * q()]); }
  for (let i = 0; i < (kind === 2 ? 3 : 5); i++) { const a = i * 2.1 + 1, r = wide * 0.45 * q(); B.push([Math.cos(a) * r, lerp(0.66, top, i / 4), Math.sin(a) * r, 0.14 - 0.014 * i]); }
  return { wood: limbs(W), leaves: crown(B, kind === 2 ? 13 : 15, 0.074, 20 + kind) };
}
/** a fir, 1 high: whorls of drooping needle branches */
function fir(kind) {
  const g = geo(), q = rng(300 + kind * 5), W = kind ? 19 : 17, wide = kind ? 0.19 : 0.25;
  for (let k = 0; k < W; k++) {
    const p = k / (W - 1), y = 0.13 + 0.83 * p, R = wide * Math.pow(1 - p, 0.82) + 0.02, n = Math.round(lerp(12, 5, p)), t = q() * 6;
    for (let i = 0; i < n; i++) {
      const a = t + (i + 0.35 * q()) * TAU / n, r = R * (0.82 + 0.36 * q()), w = r * 0.34 + 0.01, c = Math.cos(a), s = Math.sin(a), up = 0.02 + 0.03 * p, d = -r * (0.42 - 0.25 * p), roll = (q() - 0.5) * 0.9, at = (u, v, h) => [c * u - s * v, y + h + v * roll, s * u + c * v];
      const N = new THREE.Vector3(c * 0.75, 0.72, s * 0.75).normalize().toArray(), b = 0.62 + 0.38 * p, dark = b * 0.42;
      g.strip([at(0.005, -w * 0.5, up), at(0.005, w * 0.5, up)], [at(r * 0.55, -w, d * 0.35), at(r * 0.55, w, d * 0.35)], N, 0, 0.55, dark, b * 0.85); g.strip([at(r * 0.55, -w, d * 0.35), at(r * 0.55, w, d * 0.35)], [at(r, -w * 0.8, d), at(r, w * 0.8, d)], N, 0.55, 1, b * 0.85, b);
    }
  }
  for (let i = 0; i < 3; i++) { const a = i * 1.05; g.card([0, 0.975, 0], [0, a, Math.PI / 2], 0.05, 0.022, [Math.sin(a), 0.6, Math.cos(a)], 1); }
  return { wood: limbs([[[[0, -0.03, 0], [0.003, 0.4, 0], [0, 0.96, 0]], 0.024, 0.004]], 6), leaves: g.done() };
}
const tall = (o) => { o.leaves.computeBoundingBox(); return o.leaves.boundingBox.max.y; };

/** trees at given places: list of [x, y, z, height, turn]; what: "leafy" | "fir"; colours: the tree colours of a land, null = greens */
export function plant(engine, list, what, { colours = null, tint = "#ffffff" } = {}) {
  const kinds = what === "fir" ? [fir(0), fir(1)] : [leafy(0), leafy(1), leafy(2)], q = rng(9), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color(), leaf = foliage(what === "fir" ? "needles" : "sprig", tint), wood = bark(what === "fir" ? "#5b4231" : "#6d5642");
  kinds.forEach((K, k) => {
    const L = list.filter((_, i) => (i * 7 + (i >> 2)) % kinds.length === k); if (!L.length) return; const H = tall(K), A = new THREE.InstancedMesh(K.leaves, leaf, L.length), B = new THREE.InstancedMesh(K.wood, wood, L.length);
    L.forEach((t, i) => {
      const s = t[3] / H, w = s * (0.9 + 0.22 * q()); M.compose(new THREE.Vector3(t[0], t[1], t[2]), Q.setFromAxisAngle(Y, t[4]), new THREE.Vector3(w, s, w)); A.setMatrixAt(i, M); B.setMatrixAt(i, M);
      if (colours && what !== "fir") C.set(colours[Math.floor(q() * colours.length)]).multiplyScalar(0.75 + 0.35 * q()); else if (what === "fir") C.setHSL(0.36 + 0.05 * q(), 0.30 + 0.12 * q(), 0.20 + 0.07 * q()); else C.setHSL(0.235 + 0.07 * q(), 0.46 + 0.14 * q(), 0.27 + 0.10 * q());
      A.setColorAt(i, C);
    });
    for (const o of [A, B]) { o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); engine.add(o); }
  });
}
/** one crown mesh (the old tree, bushes, plants in the glasshouse) */
export function leaves(blobs, each, size, color, seed, strong = 0.5) { const o = new THREE.Mesh(crown(blobs, each, size, seed), foliage("sprig", color, strong)); o.castShadow = o.receiveShadow = true; return o; }
export { limbs, bark };

/** low bushes: [x, y, z, radius] */
export function bushes(engine, list) {
  if (!list.length) return; const G = crown([[0, 0.42, 0, 0.5], [0.42, 0.34, 0.14, 0.4], [-0.38, 0.32, -0.2, 0.42], [0.05, 0.3, 0.42, 0.36]], 14, 0.25, 8), o = new THREE.InstancedMesh(G, foliage("sprig", "#ffffff", 0.35), list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color(), q = rng(15);
  list.forEach((b, i) => { const s = b[3] * 1.15; M.compose(new THREE.Vector3(b[0], b[1] - 0.03, b[2]), Q.setFromAxisAngle(Y, q() * 6), new THREE.Vector3(s, s * (0.8 + 0.3 * q()), s)); o.setMatrixAt(i, M); o.setColorAt(i, C.setHSL(0.25 + 0.07 * q(), 0.42, 0.25 + 0.09 * q())); });
  o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); engine.add(o);
}

/** grass and wild flowers between the houses. free(x, z): false where nothing may grow */
export function meadow(engine, S, { count = 1500, flowers = 180, reach = 20, seed = 3, free = () => true, grass = null, size = 1 } = {}) {
  const P = [], N = [], C = [], q = rng(seed * 13 + 1); for (let i = 0; i < 8; i++) { const a = i * 0.9 + q(), r = 0.06 * q(), h = 0.16 + 0.14 * q(), x = Math.cos(a) * r, z = Math.sin(a) * r, l = 0.05 + 0.07 * q(), s = 0.011; P.push(x - Math.sin(a) * s, 0, z + Math.cos(a) * s, x + Math.sin(a) * s, 0, z - Math.cos(a) * s, x + Math.cos(a) * l, h, z + Math.sin(a) * l); N.push(0, 1, 0, 0, 1, 0, 0, 1, 0); C.push(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.15, 1.15, 1.0); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  const sway = (m, key) => { m.onBeforeCompile = (s) => { s.uniforms.uWind = WIND; s.vertexShader = "uniform float uWind;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n { vec3 w0 = instanceMatrix[3].xyz; float f = sin(uWind * 1.7 + w0.x * .6 + w0.z * .45) + .4 * sin(uWind * 3.9 + w0.x * 2.); transformed.x += position.y * .22 * f; transformed.z += position.y * .1 * f; }"); s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal = normalize(vNormal); nonPerturbedNormal = normal;"); }; m.customProgramCacheKey = () => key; return m; };
  const spots = []; for (let t = 0; t < count * 9 && spots.length < count; t++) { const a = q() * TAU, r = Math.sqrt(q()) * reach, x = Math.cos(a) * r, z = Math.sin(a) * r, d = S.near(x, z); if (d < 1.25 || S.shore(x, z) < 6 || !free(x, z)) continue; const h = S.height(x, z); if (h > 2.6) continue; if (q() > (d < 2.4 ? 0.9 : 0.5)) continue; spots.push([x, h, z]); }
  const put = (o, L, f) => { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); L.forEach((p, i) => { const s = f(i) * size; M.compose(new THREE.Vector3(...p), Q.setFromAxisAngle(Y, q() * 6), new THREE.Vector3(s, s, s)); o.setMatrixAt(i, M); }); o.receiveShadow = true; o.computeBoundingSphere(); o.userData.optional = true; engine.add(o); }, c = new THREE.Color();
  const g = new THREE.InstancedMesh(G, sway(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }), "grass"), spots.length); spots.forEach((_, i) => g.setColorAt(i, grass ? c.set(grass).multiplyScalar(0.8 + 0.5 * q()) : c.setHSL(0.22 + 0.06 * q(), 0.45, 0.20 + 0.11 * q()))); put(g, spots, () => 0.8 + 0.8 * q());
  const fp = [], fn = [], fc = [], tri = (a, b, d, k) => { fp.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) { fn.push(0, 1, 0); fc.push(...k); } }; tri([-0.006, 0, 0], [0.006, 0, 0], [0, 0.24, 0], [0.12, 0.3, 0.08]);
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6, p = (b, r, y) => [Math.cos(b) * r, y, Math.sin(b) * r]; tri([0, 0.24, 0], p(a - 0.42, 0.045, 0.25), p(a, 0.07, 0.262), [1, 1, 1]); tri([0, 0.24, 0], p(a, 0.07, 0.262), p(a + 0.42, 0.045, 0.25), [0.86, 0.86, 0.86]); tri([0, 0.262, 0], p(a, 0.02, 0.256), p(a + 1.05, 0.02, 0.256), [1, 0.62, 0.06]); }
  const F = new THREE.BufferGeometry(); F.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); F.setAttribute("normal", new THREE.Float32BufferAttribute(fn, 3)); F.setAttribute("color", new THREE.Float32BufferAttribute(fc, 3));
  const at = spots.filter((p, i) => i % 3 === 0 && Math.sin(p[0] * 0.9) + Math.cos(p[2] * 0.8) > 0.35).slice(0, flowers).map((p) => [p[0] + 0.1, p[1], p[2] + 0.08]); if (!at.length) return; const f = new THREE.InstancedMesh(F, sway(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }), "grass"), at.length);
  at.forEach((p, i) => f.setColorAt(i, c.set(["#ffffff", "#ffd84a", "#f28ab2", "#b58be8", "#ff8a5c"][Math.abs(Math.floor(p[0] * 0.5) + Math.floor(p[2] * 0.5)) % 5]))); put(f, at, () => 0.55 + 0.3 * q());
}

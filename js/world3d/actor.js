// 🐱 The people of the village as film characters: one seamless furry body with bones, made in Blender (tools/blender/actors.py →
// vendor/actors/*.bin). Fur: thin layers over the skin, drawn in one go. Eyes, scarf and bag are added here. Everything moves through the
// bones: walking with knees and elbows, breathing, looking round, blinking, waving, jumping for joy.
import { THREE } from "./engine.js";
import { rng } from "../film3d/core.js";

const TAU = Math.PI * 2, TYPE = [Float32Array, Int8Array, Float32Array, Uint8Array, Uint8Array, Uint8Array, Uint8Array, Uint16Array];
const bank = {}, known = {};
/** load these animals (one packed file each); the answer: { cat: model, ... } without those that cannot be read (then the simple figures of hero.js stay) */
export function actors(...names) {
  return Promise.all(names.map((a) => bank[a] || (bank[a] = fetch(new URL("../../vendor/actors/" + a + ".bin", import.meta.url)).then((r) => { if (!r.ok) throw new Error(a + ".bin " + r.status); return r.arrayBuffer(); }).then((b) => {
    const n = new DataView(b).getUint32(0, true), A = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); A.lod.forEach((l) => { l.data = l.at.map(([o, size], i) => new TYPE[i](b, 4 + n + o, size)); }); known[a] = A;
  }).catch((e) => { console.warn("MathQuest: character not loaded", e); delete bank[a]; })))).then(() => known);
}

// ---------------------------------------------------------------- surfaces
let strands = null, knit = null; const irises = {};
/** hairs seen from above: red = how long, green = how light; repeats without a seam */
function hairs() {
  if (strands) return strands; const n = 256, A = new Uint8Array(n * n * 4), q = rng(4), K = 46; for (let i = 0; i < n * n; i++) { A[i * 4 + 1] = 128; A[i * 4 + 3] = 255; }
  for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) {
    const x = (i + 0.15 + 0.7 * q()) * n / K, y = (j + 0.15 + 0.7 * q()) * n / K, h = 0.35 + 0.65 * q(), g = 90 + 90 * q(), r = 3.1; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const X = Math.round(x) + a, Y = Math.round(y) + b, d = Math.hypot(X - x, Y - y) / r, v = 255 * h * (1 - d * d); if (v <= 0) continue; const k = (((Y + n) % n) * n + (X + n) % n) * 4; if (v > A[k]) { A[k] = v; A[k + 1] = g; } }
  }
  const t = new THREE.DataTexture(A, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return strands = t;
}
function wool() {
  if (knit) return knit; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#333"; x.fillRect(0, 0, 64, 64); x.lineCap = "round"; x.lineWidth = 11;
  for (const s of [-1, 1]) for (let i = -1; i < 3; i++) { const g = x.createLinearGradient(0, i * 32, 0, i * 32 + 32); g.addColorStop(0, "#777"); g.addColorStop(1, "#fff"); x.strokeStyle = g; x.beginPath(); x.moveTo(32 + s * 24, i * 32 + 2); x.lineTo(32 + s * 8, i * 32 + 28); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return knit = t;
}
function iris(color) {
  if (irises[color]) return irises[color]; const n = 256, c = document.createElement("canvas"); c.width = n * 2; c.height = n; const x = c.getContext("2d"), q = rng(3), X = n * 0.5, Y = n / 2, R = n * 0.31, C = new THREE.Color(color), css = (k) => "#" + C.clone().multiplyScalar(k).getHexString();
  x.fillStyle = "#f4f0ea"; x.fillRect(0, 0, n * 2, n); let g = x.createRadialGradient(X, Y, R * 0.9, X, Y, R * 1.9); g.addColorStop(0, "rgba(120,80,70,.45)"); g.addColorStop(1, "rgba(120,80,70,0)"); x.fillStyle = g; x.fillRect(0, 0, n, n);
  g = x.createRadialGradient(X, Y + R * 0.3, R * 0.1, X, Y, R); g.addColorStop(0, css(1.5)); g.addColorStop(0.75, css(0.9)); g.addColorStop(0.93, css(0.4)); g.addColorStop(1, "#120c0a"); x.fillStyle = g; x.beginPath(); x.arc(X, Y, R, 0, TAU); x.fill();
  for (let i = 0; i < 90; i++) { const a = q() * TAU, r = R * (0.55 + 0.35 * q()); x.strokeStyle = q() > 0.5 ? "rgba(255,240,190,.22)" : "rgba(30,16,6,.22)"; x.lineWidth = 1.3; x.beginPath(); x.moveTo(X + Math.cos(a) * R * 0.45, Y + Math.sin(a) * R * 0.45); x.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); x.stroke(); }
  x.fillStyle = "#070505"; x.beginPath(); x.arc(X, Y, R * 0.56, 0, TAU); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return irises[color] = t;
}
/** skin and hair in one material; the colours of the zones are uniforms, so that every child can choose its own */
function furMaterial(C, scale) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.82 }); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uFur: { value: hairs() }, uBase: { value: C.base }, uLight: { value: C.light }, uDark: { value: C.dark }, uPink: { value: C.pink }, uRep: { value: scale / 0.42 } });
    s.vertexShader = "attribute vec4 aZone; attribute vec4 aHair; attribute vec2 aUv; attribute float aLayer; varying vec4 vZone; varying vec3 vFur; uniform float uRep;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      { float L = aHair.x * .15; vec3 c = position.y > 1.86 ? vec3(position.x * 1.5, (position.y - 2.08) * 1.1, -.7) : position.z < -.34 ? vec3(0., .55, -.6) : vec3(position.x * .4, -1., -.15);
        c = normalize(c - normal * dot(c, normal) + 1e-4); transformed += (normal * (1. - .35 * aLayer) + c * .8 * aLayer) * L * aLayer; vZone = aZone; vFur = vec3(aUv * uRep, aLayer); }`);
    s.fragmentShader = "uniform sampler2D uFur; uniform vec3 uBase, uLight, uDark, uPink; varying vec4 vZone; varying vec3 vFur;\n" + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec4 hair = texture2D(uFur, vFur.xy); if (vFur.z > 0. && hair.r < vFur.z * .93) discard;
        vec3 zone = mix(mix(mix(uBase, uLight, vZone.x), uDark, vZone.y), uPink, vZone.z); float soft = texture2D(uFur, vFur.xy * .13).g;
        diffuseColor.rgb = zone * mix(.60, 1.12, vFur.z) * (.74 + .52 * hair.g) * (.86 + .28 * soft) * mix(.42, 1., vZone.w);`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * (.05 + .55 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.));");   // light in the tips of the hair
  };
  m.customProgramCacheKey = () => "fur"; return m;
}
/** the dinosaur: small scales, drawn from the place on the body, so that there is no seam */
function scaleMaterial(C) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uBase: { value: C.base }, uLight: { value: C.light }, uDark: { value: C.dark }, uPink: { value: C.pink } });
    s.vertexShader = "attribute vec4 aZone; varying vec4 vZone; varying vec3 vAt;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vZone = aZone; vAt = position;");
    s.fragmentShader = `uniform vec3 uBase, uLight, uDark, uPink; varying vec4 vZone; varying vec3 vAt;
      vec3 hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
      vec3 slope;
      vec3 cells(vec3 x) { vec3 i = floor(x), f = fract(x), ra = vec3(1.), rb = vec3(1.); float a = 9., b = 9., id = 0.; for (int u = -1; u < 2; u++) for (int v = -1; v < 2; v++) for (int w = -1; w < 2; w++) { vec3 g = vec3(float(u), float(v), float(w)), h = hash3(i + g + 40.), r = g + .2 + .6 * h - f; float d = dot(r, r); if (d < a) { b = a; rb = ra; a = d; ra = r; id = h.x; } else if (d < b) { b = d; rb = r; } } slope = normalize(ra + 1e-5) - normalize(rb + 1e-5); return vec3(sqrt(a), sqrt(b), id); }
      ` + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 cell = cells(vAt * 19.); float far = smoothstep(.10, .42, length(fwidth(vAt)) * 19.), hi = mix(smoothstep(.0, .38, cell.y - cell.x), .8, max(far, .85 * vZone.z));
        diffuseColor.rgb = mix(mix(mix(uBase, uLight, vZone.x), uDark, vZone.y), uPink, vZone.z) * (.90 + .20 * cell.z * (1. - far)) * mix(.74, 1.04, hi) * mix(.42, 1., vZone.w);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1), u = clamp((cell.y - cell.x) / .38, 0., 1.); vec3 g = slope * (6. * u * (1. - u) / .38) * .19 * (1. - max(far, .85 * vZone.z)), gr = sign(det) * (dot(g, dFdx(vAt)) * r1 + dot(g, dFdy(vAt)) * r2); normal = normalize(abs(det) * normal - gr); }`);
  };
  m.customProgramCacheKey = () => "scale"; return m;
}
/** the robot: paint, metal, rubber and light */
function hardMaterial(C) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12 }); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uBase: { value: C.base }, uLight: { value: C.light }, uDark: { value: C.dark }, uPink: { value: C.pink } });
    s.vertexShader = "attribute vec4 aZone; varying vec4 vZone;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vZone = aZone;");
    s.fragmentShader = "uniform vec3 uBase, uLight, uDark, uPink; varying vec4 vZone;\n" + s.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.rgb = mix(mix(mix(uBase, uLight, vZone.x), uDark, vZone.y), uPink, vZone.z) * mix(.45, 1., vZone.w);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .34, vZone.x);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor = .85 * vZone.x;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += uPink * vZone.z * 1.1;");
  };
  m.customProgramCacheKey = () => "hard"; return m;
}
const glossy = (o) => new THREE.MeshPhysicalMaterial(Object.assign({ roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.04 }, o)), cloth = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.9 }, o));

const geos = {};
function geometry(name, l, k, layers) {
  const id = name + k + layers; if (geos[id]) return geos[id]; const [P, N, U, Z, H, B, W, I] = l.data, G = new THREE.InstancedBufferGeometry(), a = (n, d, s, norm) => G.setAttribute(n, new THREE.BufferAttribute(d, s, norm));
  const Q = new Int8Array(l.n * 3); for (let i = 0; i < l.n; i++) for (let j = 0; j < 3; j++) Q[i * 3 + j] = N[i * 4 + j];
  a("position", P, 3); a("normal", Q, 3, true); a("aUv", U, 2); a("aZone", Z, 4, true); a("aHair", H, 4, true); a("skinIndex", B, 4); a("skinWeight", W, 4, true); G.setIndex(new THREE.BufferAttribute(I, 1));
  G.setAttribute("aLayer", new THREE.InstancedBufferAttribute(Float32Array.from({ length: layers }, (_, i) => layers > 1 ? i / (layers - 1) : 0), 1)); G.instanceCount = layers; return geos[id] = G;
}

// ---------------------------------------------------------------- scarf and bag
function scarf(color) {
  const g = new THREE.Group(), map = wool().clone(); map.repeat.set(15, 4); const m = cloth(color, { bumpMap: map, bumpScale: 3, roughness: 0.95 });
  const ringOf = (R, r, tilt, y) => { const G = new THREE.TorusGeometry(R, r, 16, 64), p = G.attributes.position; G.rotateX(Math.PI / 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z), d = Math.hypot(x, z), k = 1 + 0.05 * Math.sin(a * 5 + y * 40) + 0.03 * Math.sin(a * 11); p.setXYZ(i, x / d * (R + (d - R) * k) * 1.06, p.getY(i) * k * 1.12 + tilt * Math.cos(a) * R, z / d * (R + (d - R) * k)); } G.computeVertexNormals(); const o = new THREE.Mesh(G, m); o.position.y = y; g.add(o); };
  ringOf(0.235, 0.078, -0.16, 0); ringOf(0.215, 0.07, 0.10, 0.07);
  const ends = [[0.10, 0.44, -0.12], [0.02, 0.34, 0.16]].map(([x, l, t], i) => {
    const G = new THREE.BoxGeometry(0.135, l, 0.035, 6, 12, 1), p = G.attributes.position; G.translate(0, -l / 2, 0); for (let j = 0; j < p.count; j++) { const y = p.getY(j), x0 = p.getX(j); p.setZ(j, p.getZ(j) + 0.016 * Math.sin(y * 16 + x0 * 9) + 0.10 * Math.sin(Math.min(1, -y / l) * 1.57) * (i ? 0.7 : 1)); p.setX(j, x0 * (1 + 0.12 * -y / l)); } G.computeVertexNormals();
    const k = wool().clone(); k.repeat.set(3, 9); const mm = cloth(color, { bumpMap: k, bumpScale: 3, roughness: 0.95 }), o = new THREE.Group(), b = new THREE.Mesh(G, mm); o.add(b); for (let f = 0; f < 7; f++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.06, 5), mm); s.position.set((f / 6 - 0.5) * 0.14, -l - 0.025, i ? 0.07 : 0.1); o.add(s); } o.position.set(x, -0.02, 0.245); o.rotation.z = t; g.add(o); return o;
  });
  g.position.set(0, 1.755, 0.01); g.userData.ends = ends; return g;
}
function round(w, h, d, r) { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, 1.571); s.absarc(-a, b, r, 1.571, 3.142); s.absarc(-a, -b, r, 3.142, 4.712); s.absarc(a, -b, r, 4.712, 6.283); const e = Math.min(r * 0.8, d * 0.4), G = new THREE.ExtrudeGeometry(s, { depth: d - 2 * e, bevelEnabled: true, bevelThickness: e, bevelSize: e, bevelOffset: -e, bevelSegments: 5, curveSegments: 8 }); G.translate(0, 0, -(d - 2 * e) / 2); return G; }
function bag() {
  const g = new THREE.Group(), A = cloth("#c9502a"), B = cloth("#8f3417"), L = cloth("#5b3a22", { roughness: 0.6 }), add = (G, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(G, m); o.position.set(x, y, z); o.rotation.x = rx; g.add(o); return o; };
  add(round(0.46, 0.50, 0.24, 0.11), A, 0, 1.40, -0.38); add(round(0.48, 0.20, 0.27, 0.09), B, 0, 1.59, -0.385, -0.12); add(round(0.32, 0.22, 0.10, 0.06), B, 0, 1.31, -0.52); [-0.1, 0.1].forEach((x) => { add(round(0.05, 0.26, 0.02, 0.012), L, x, 1.50, -0.525); add(round(0.07, 0.05, 0.02, 0.01), glossy({ color: "#d9b24a", metalness: 0.9, roughness: 0.3 }), x, 1.42, -0.54); });
  [-1, 1].forEach((k) => { const c = new THREE.CatmullRomCurve3([[0.15, 1.56, -0.28], [0.185, 1.745, -0.12], [0.20, 1.72, 0.10], [0.215, 1.50, 0.245], [0.235, 1.26, 0.17], [0.22, 1.20, -0.12], [0.17, 1.22, -0.30]].map(([x, y, z]) => new THREE.Vector3(x * k, y, z))); const G = new THREE.TubeGeometry(c, 40, 0.026, 8); g.add(new THREE.Mesh(G, B)); }); return g;
}

// ---------------------------------------------------------------- the character
const LOOK = {
  cat: (c) => ({ light: c.clone().lerp(new THREE.Color("#fff6ea"), 0.86), dark: c.clone().multiply(new THREE.Color("#7a4a35")), pink: new THREE.Color("#f0a7a0"), nose: "#d9797a", eye: "#4f9d3a" }),
  fox: (c) => ({ light: new THREE.Color("#fff3e4"), dark: new THREE.Color("#2b1d1a"), pink: new THREE.Color("#3a2622"), nose: "#1d1513", eye: "#b9721e" }),
  // the panda and its black and white stay; the chosen colour goes to the scarf
  panda: (c) => ({ base: new THREE.Color("#fbf6ee"), light: new THREE.Color("#ffffff"), dark: new THREE.Color("#26232a"), pink: c, nose: "#17141a", eye: "#5b3a1e", lid: "#2c2930", neck: c }),
  bear: (c) => ({ light: c.clone().lerp(new THREE.Color("#fff1dc"), 0.72), dark: c.clone().multiplyScalar(0.3), pink: c, nose: "#1d1513", eye: "#6b431f" }),
  bunny: (c) => ({ light: c.clone().lerp(new THREE.Color("#fffaf2"), 0.9), dark: c, pink: new THREE.Color("#f2a9ab"), nose: "#e0848a", eye: "#7a4a2a" }),
  penguin: (c) => ({ light: new THREE.Color("#fffaf0"), dark: c, pink: new THREE.Color("#f39a1d"), eye: "#5a3a22", lid: "#e9e1d4" }),
  dino: (c) => ({ light: c.clone().lerp(new THREE.Color("#fff3c4"), 0.72), dark: c.clone().multiplyScalar(0.42), pink: new THREE.Color("#f2b632"), eye: "#c98a12" }),
  robot: (c) => ({ light: new THREE.Color("#c4ccd6"), dark: new THREE.Color("#1b1f27"), pink: new THREE.Color("#6fe9ff"), eye: "#6fe9ff" })
};
const blue = (c) => { const h = c.getHSL({}); return h.h > 0.5 && h.h < 0.72 && h.s > 0.2; };   // a blue scarf would not be seen on a blue animal
/** ch: { animal, color }; near: more triangles and hair; bagged: with the school bag; wear: Object3D for the head, made for a head of radius 0.66 */
export function actor(ch, { near = true, low = false, bagged = false, wear = null, neck = null } = {}) {
  const A = known[ch.animal], k = near ? 0 : 1, l = A.lod[k], skinOf = A.face.skin || "fur", layers = skinOf !== "fur" ? 1 : near ? (low ? 9 : 14) : (low ? 5 : 8), base = new THREE.Color(ch.color || "#f28c38"), C = Object.assign({ base }, LOOK[ch.animal](base)), all = new THREE.Group(), B = {}, rest = {};
  const bones = A.bones.map(([n, p, at]) => { const b = new THREE.Bone(), q = p ? A.bones.find((x) => x[0] === p)[2] : [0, 0, 0]; b.position.set(at[0] - q[0], at[1] - q[1], at[2] - q[2]); B[n] = b; rest[n] = at; (p ? B[p] : all).add(b); return b; });
  all.updateMatrixWorld(true); const sk = new THREE.Skeleton(bones), m = new THREE.SkinnedMesh(geometry(ch.animal, l, k, layers), skinOf === "scale" ? scaleMaterial(C) : skinOf === "hard" ? hardMaterial(C) : furMaterial(C, l.uv)); all.add(m); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false;
  B.head.scale.setScalar(1.17);                                // a little more head than in nature: friendlier
  const on = (bone, o) => { const r = rest[bone]; const g = new THREE.Group(); g.position.set(-r[0], -r[1], -r[2]); g.add(o); B[bone].add(g); return o; };   // o: given in the coordinates of the whole figure

  // the face
  const F = A.face, [ex, ey, ez, er] = F.eye, ball = glossy({ map: iris(C.eye), roughness: 0.12 }), lidCol = cloth(C.lid || base.clone().multiplyScalar(0.86)), ink = cloth("#1c1210", { roughness: 0.5 }), lids = [], eyes = [], glints = [], lamps = [];
  if (F.screen) {                                              // the robot: lights on a screen
    const lamp = new THREE.MeshBasicMaterial({ color: C.eye, toneMapped: false }), smile = new THREE.CatmullRomCurve3([-2, -1, 0, 1, 2].map((i) => new THREE.Vector3(i * 0.045, 2.105 + 0.011 * i * i, ez + 0.002)));
    [-1, 1].forEach((s) => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(er * 0.62, er * 0.75, 6, 18), lamp); o.scale.z = 0.14; const g = new THREE.Group(); g.position.set(ex * s, ey, ez); g.add(o); on("head", g); lamps.push(g); }); on("head", new THREE.Mesh(new THREE.TubeGeometry(smile, 20, 0.011, 8), lamp));
  } else [-1, 1].forEach((s) => {
    const g = new THREE.Group(); g.position.set(ex * s, ey, ez); g.rotation.y = s * 0.20; const e = new THREE.Mesh(new THREE.SphereGeometry(er, 28, 20), ball); e.rotation.y = -Math.PI; const turn = new THREE.Group(); turn.add(e); e.rotation.y = 0; g.add(turn); eyes.push(turn);
    const half = (up) => { const o = new THREE.Group(), h = new THREE.Mesh(new THREE.SphereGeometry(er * 1.07, 26, 10, 0, TAU, up ? 0 : Math.PI / 2, Math.PI / 2), lidCol), edge = new THREE.Mesh(new THREE.TorusGeometry(er * 1.075, er * (up ? 0.055 : 0.022), 8, 40).rotateX(Math.PI / 2), ink); o.add(h, edge); g.add(o); return o; };
    const up = half(true), down = half(false); down.rotation.x = 0.86; up.rotation.z = s * -0.10; lids.push(up); on("head", g);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(er * 0.17, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" })); glint.position.set(er * 0.34, er * 0.40, er * 0.87); glint.scale.z = 0.4; g.add(glint); glints.push(glint);
  });
  if (C.nose) { const nose = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), glossy({ color: C.nose, roughness: 0.35, clearcoat: 0.6 })); { const p = nose.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 + 0.28 * p.getY(i))); } nose.position.set(F.nose[0], F.nose[1], F.nose[2] + 0.012); nose.scale.set(F.nose[3], F.nose[4], F.nose[4]); on("head", nose); }
  if (F.beak) {
    const m = glossy({ color: C.pink, roughness: 0.38, clearcoat: 0.5 }), half = (w, h, d, bend, y, z) => { const G = new THREE.SphereGeometry(1, 28, 18), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.max(0, p.getZ(i)), t = 1 - 0.50 * k * k; p.setXYZ(i, p.getX(i) * w * t, p.getY(i) * h * t - bend * k * k, p.getZ(i) * d); } G.computeVertexNormals(); const o = new THREE.Mesh(G, m); o.position.set(0, y, z); on("head", o); };
    const [, y, z] = F.beak; half(0.125, 0.060, 0.215, 0.040, y + 0.018, z); half(0.100, 0.036, 0.155, 0.022, y - 0.034, z);
  }
  if (F.nostrils) [-1, 1].forEach((s) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), ink); o.scale.set(0.8, 1.2, 0.5); o.position.set(F.nostrils[0] * s, F.nostrils[1], F.nostrils[2]); o.rotation.z = s * -0.5; on("head", o); });
  if (F.teeth) [-1, 1].forEach((s) => { const o = new THREE.Mesh(round(0.040, 0.058, 0.018, 0.012), glossy({ color: "#fffdf6", roughness: 0.3 })); o.position.set(0.0205 * s, F.teeth[1] - 0.004, F.teeth[2] + 0.018); on("head", o); });
  (F.lines || []).forEach((L) => { const c = new THREE.CatmullRomCurve3(L.map((p) => new THREE.Vector3(p[0], p[1], p[2] + (F.out || (ch.animal === "fox" ? 0.014 : 0.007))))); on("head", new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.0046, 6), ink)); });
  if (F.whiskers) { const w = new THREE.MeshStandardMaterial({ color: "#fffaf0", roughness: 0.4 }), fx = ch.animal === "fox"; [-1, 1].forEach((s) => [0, 1, 2].forEach((i) => { const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * (fx ? 0.075 : 0.14), 2.06 - i * 0.026, fx ? 0.58 : 0.43), new THREE.Vector3(s * (fx ? 0.2 : 0.3), 2.09 - i * 0.045, 0.47), new THREE.Vector3(s * (fx ? 0.32 : 0.47), 2.05 - i * 0.07, 0.36)); on("head", new THREE.Mesh(new THREE.TubeGeometry(c, 10, 0.0032, 4), w)); })); }
  const sc = scarf(neck || C.neck || (blue(base) ? "#e8590c" : "#2b6cb0")); on("chest", sc); if (bagged) { const b = bag(), w = F.bag || 1; b.scale.set(w, 1, w); on("chest", b); }
  if (ch.acc === "glasses") {                                  // round the eyes of this animal
    const f = new THREE.MeshStandardMaterial({ color: F.screen ? "#d5dce5" : "#2a2d38", roughness: 0.35, metalness: 0.3 }), r = er * (F.screen ? 1.55 : 1.16), z = ez + er * (F.screen ? 0.3 : 0.94) + 0.012, x = Math.max(ex, r + 0.012);
    [-1, 1].forEach((s) => { const o = new THREE.Mesh(new THREE.TorusGeometry(r, 0.014, 10, 40), f); o.position.set(x * s, ey, z); o.rotation.y = F.screen ? 0 : s * 0.16; on("head", o); });
    on("head", new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(r - x, ey + 0.03, z), new THREE.Vector3(0, ey + 0.065, z + 0.01), new THREE.Vector3(x - r, ey + 0.03, z)), 10, 0.012, 8), f));
  } else if (wear) { const h = new THREE.Group(), phones = ch.acc === "headphones"; h.position.set(0, phones ? 2.24 : 2.165, -0.01); h.scale.set(0.69, phones ? 0.62 : 0.69, 0.69); h.add(wear); on("head", h); }

  // ---- movement
  const q = rng(Math.floor(ex * 1e4) + (ch.seed || 0) * 97 + 5), tails = A.bones.filter((b) => /^tail/.test(b[0])).map((b) => B[b[0]]), hipY = rest.hips[1]; let t = 10 * q(), ph = 0, go = 0, waving = 0, joy = 0, blink = 1 + 2 * q(), look = [0, 0], see = [0, 0], next = 1, flick = 3, lag = 0;
  const stride = F.gait || 1, sway = F.waddle || 1, S = Math.sin, set = (n, x, y, z) => B[n].rotation.set(x, y, z), ease = (a, b, k, dt) => a + (b - a) * Math.min(1, dt * k);
  return {
    g: all, wave(s) { waving = Math.max(waving, s); }, cheer() { joy = 1.25; waving = Math.max(waving, 1.7); },
    step(dt, speed) {
      t += dt; go = ease(go, speed > 0.05 ? 1 : 0, 7, dt); const run = Math.min(1, Math.max(0, (speed - 5) / 6)); ph += dt * (speed > 0.05 ? 4.6 + speed * 0.95 : 5) * (go > 0.03 ? 1 : 0); waving = Math.max(0, waving - dt); joy = Math.max(0, joy - dt);
      const s = S(ph), c = Math.cos(ph), up = Math.min(1, waving * 3.5), a = (0.62 + 0.30 * run) * go * stride, j = joy > 0 ? 1.25 - joy : 0, hop = joy > 0 ? Math.abs(S(j * Math.PI / 0.625)) : 0, land = joy > 0 ? Math.pow(1 - hop, 4) : 0, br = S(t * 2.1), still = 1 - go;
      // legs: swing, bend the knee while it comes forward, roll the foot
      [["L", s, c], ["R", -s, -c]].forEach(([e, sw, cw]) => { const thigh = -a * sw - 0.10 * go - 0.5 * land, knee = go * stride * (0.16 + (0.85 + 0.35 * run) * Math.pow(Math.max(0, cw), 1.4)) + 0.95 * land + 0.35 * hop, k = e === "L" ? 1 : -1; set("leg" + e, thigh - 0.15 * hop, 0, k * (0.03 * still + 0.25 * hop)); set("shin" + e, knee, 0, 0); set("foot" + e, -(thigh + knee) * 0.72 + 0.35 * go * Math.max(0, -sw) + 0.5 * hop, k * 0.12, 0); });
      const dip = go * (0.045 + 0.02 * run) * Math.cos(ph * 2) - 0.13 * land; B.hips.position.y = hipY - 0.02 * go + dip + 0.62 * hop; B.hips.position.x = 0.018 * s * go + 0.012 * S(t * 0.6) * still;
      set("hips", 0.05 * go + 0.06 * run, 0.13 * s * go, 0.055 * sway * c * go + 0.018 * S(t * 0.6) * still); set("spine", 0.02 * go + 0.012 * br * still, -0.10 * s * go, -0.03 * sway * c * go - 0.012 * S(t * 0.6) * still); set("chest", 0.03 * go + 0.10 * run - 0.08 * hop + 0.18 * land, -0.17 * s * go, -0.025 * c * go); const b = 1 + 0.014 * br * still; B.chest.scale.set(1 + 0.008 * br * still, 1, b);
      // where the eyes and the head go: now and then to another side
      if ((next -= dt) < 0) { next = 1.4 + 3 * q(); look = q() < 0.35 ? [0, 0] : [(q() - 0.5) * 0.9, (q() - 0.45) * 0.3]; } see[0] = ease(see[0], look[0] * still, 4, dt); see[1] = ease(see[1], look[1] * still, 4, dt);
      const nod = waving > 0 ? 0.06 * S(t * 5) : 0; set("neck", -0.04 * go, see[0] * 0.3 + 0.07 * s * go, 0); set("head", -0.25 * still - 0.05 * go - see[1] * 0.7 - 0.10 * hop + nod - 0.03 * Math.cos(ph * 2 + 0.6) * go, see[0] * 0.55 + 0.07 * s * go, 0.05 * S(t * 0.7) * still + 0.10 * up + 0.02 * c * go); eyes.forEach((e) => { e.rotation.y = (look[0] * still - see[0]) * 0.4 + see[0] * 0.16; e.rotation.x = -0.15 - look[1] * 0.35 * still; });
      // arms: the other way round than the legs; the right one waves; both go up for joy
      const J = Math.max(hop, joy > 0 ? 0.6 : 0); [["L", s, 1, 0], ["R", -s, -1, up * (1 - J)]].forEach(([e, sw, k, w]) => {
        const r = 1 - w, sway = 0.03 * S(t * 1.3 + k); set("arm" + e, (a * 0.85 * sw + 0.05 * still) * r * (1 - J) - 0.30 * (w + J), 0, k * (-(0.30 - sway) * r * (1 - J) + 1.42 * w + 1.55 * J)); set("fore" + e, (-0.30 - (0.45 + 0.7 * run) * go - 0.20 * Math.max(0, -sw) * go) * r * (1 - J), 0, k * (w * (0.42 + 0.42 * S(t * 10)) + 0.35 * J)); set("hand" + e, 0.1 * sw * go, 0, k * (0.10 * r + w * 0.25 * S(t * 10 - 0.8)));
      });
      // ears, tail and scarf come a little later than the body
      lag = ease(lag, c * go + 2 * hop, 9, dt); if ((flick -= dt) < 0) flick = 2.5 + 4 * q(); const f = flick < 0.22 ? S(flick / 0.22 * Math.PI) * 0.35 : 0; set("earL", -0.10 * lag - 0.18 * hop, 0, -0.05 * lag - f); set("earR", -0.10 * lag - 0.18 * hop, 0, 0.05 * lag);
      tails.forEach((b, i) => { const d = i * 0.75, w = (0.16 + 0.03 * i); b.rotation.set(0.05 * S(t * 1.1 - d) - 0.10 * dip * 10 * go * (i < 2 ? 1 : 0.4) + 0.10 * hop, w * (S(t * 1.5 - d) * (0.55 + 0.45 * still) + S(ph - d) * go * 0.7), 0); });
      sc.userData.ends.forEach((e, i) => { e.rotation.x = -(0.10 + 0.5 * run) * go - 0.14 * go * Math.cos(ph * 2 - 0.9 - i) - 0.6 * hop + 0.02 * S(t * 1.7 + i); e.rotation.y = 0.12 * S(ph - 0.7 - i) * go; });
      if ((blink -= dt) < -0.16) blink = q() < 0.2 ? 0.12 : 1.8 + 3.2 * q(); const shut = Math.max(blink < 0 ? S(-blink / 0.16 * Math.PI) : 0, 0); lids.forEach((u) => { u.rotation.x = -1.30 + 1.68 * shut; }); glints.forEach((x) => { x.visible = shut < 0.22; }); lamps.forEach((x) => { x.scale.y = 1 - 0.9 * shut; x.position.x = Math.sign(x.position.x) * ex + 0.05 * see[0]; x.position.y = ey + 0.06 * see[1]; });
    }
  };
}

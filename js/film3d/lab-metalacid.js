// Film "Comparing metals in acid" - Science 8, topic 8.5 Reactions of metals with dilute acids (lab-metalacid).
// The laboratory props below (flame, bubbles, rack, safety glasses, burner, tongs ...) are also used by the films
// lab-mg, lab-h2, lab-co2, lab-o2 and lab-fes, which import them from this file.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, glass, liquidMat, vessel, testTube, bench } from "./core.js";

const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3();
export const lathe = (pts, mat, parent, n = 56, smoothN = 0) => { let p = pts.map((q) => new THREE.Vector2(q[0], q[1])); if (smoothN) p = new THREE.SplineCurve(p).getPoints(smoothN).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y)); return mesh(new THREE.LatheGeometry(p, n), mat, parent); };
export const tube = (pts, r, mat, parent, n = 60, m = 12) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, m), mat, parent);
export const steel = (color = "#b9c0c5", rough = 0.28) => std(color, { metalness: 0.95, roughness: rough });
export const hump = (t, a, b, c, d) => seg(t, a, b) * (1 - seg(t, c, d));

// ------------------------------------------------------------------ light: glow, flames, smoke
let dotTex = null;
function soft() { if (dotTex) return dotTex; const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), l = g.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 1], [0.2, 0.62], [0.45, 0.22], [0.75, 0.05], [1, 0]].forEach(([p, a]) => l.addColorStop(p, "rgba(255,255,255," + a + ")")); g.fillStyle = l; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
/** soft light around something hot; .set(size, strength) */
export function glow(parent, color, add = true) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color, transparent: true, depthWrite: false, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.renderOrder = 9; parent.add(s);
  s.set = (size, a) => { s.visible = a > 0.004; s.scale.set(size, size, 1); s.material.opacity = Math.min(1, a); return s; }; return s;
}
const FLAME_F = `
  uniform float uT, uA, uSeed; uniform int uKind; varying vec2 vP;
  float h(vec2 p) { p = fract(p * vec2(.3183, .3678) + .1); p *= 17.; return fract(p.x * p.y * (p.x + p.y)); }
  float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    float y = vP.y, x = vP.x; vec3 col; float a;
    if (uKind == 1) {
      x += (n2(vec2(uSeed, y * 3. - uT * 7.)) - .5) * .12 * y * y;
      float w = .36 * pow(1. - y, .6) * (1. + 1.1 * y), d = abs(x) / max(w, .001), e = smoothstep(.35, .95, d) * smoothstep(1., .9, d);
      a = (.20 * smoothstep(1., .8, d) + .5 * e) * (1. - .55 * y); col = vec3(.24, .42, 1.) * a * 1.5;
      float hi = .40 + .012 * sin(uT * 23.), wi = .30 * (1. - y / hi), di = abs(x) / max(wi, .001);
      if (y < hi) { float ei = smoothstep(.3, 1., di) * smoothstep(1.06, .95, di); float ai = .35 * smoothstep(1.05, .9, di) + .65 * ei; col += vec3(.42, .86, 1.) * ai; a = max(a, ai * .8); }
    } else {
      float wild = uKind == 2 ? 2.3 : 1.;
      x += wild * y * ((n2(vec2(uSeed, y * 1.6 - uT * 1.7)) - .5) * .55 + (n2(vec2(uSeed + 9., y * 4.5 - uT * 3.6)) - .5) * .22);
      if (uKind == 2) x += .3 * y * (n2(vec2(x * 3. + uSeed, y * 5. - uT * 4.2)) - .5);
      float top = uKind == 2 ? .78 + .22 * n2(vec2(uSeed + 3., uT * 2.1)) : .93 + .07 * n2(vec2(uSeed + 3., uT * 3.)), yy = clamp(y / top, 0., 1.);
      float w = 1.02 * pow(yy + .015, .46) * pow(1. - yy, .8), d = abs(x) / max(w, .001);
      a = smoothstep(1., uKind == 2 ? .35 : .6, d); float core = smoothstep(1., .05, d) * (1. - .55 * yy);
      col = mix(vec3(1., .36, .03), vec3(1., .80, .30), smoothstep(.05, .55, core)); col = mix(col, vec3(1., .96, .78), smoothstep(.5, .95, core));
      float b = smoothstep(.17, .02, yy); col = mix(col, vec3(.16, .34, 1.), b * .85); a *= 1. - .45 * b; col *= a;
    }
    gl_FragColor = vec4(col * uA, a * .62 * uA);
  }`;
/** a living flame that always faces the camera; origin at its foot. kind 0 splint or candle, 1 Bunsen, 2 wood fire. .set(t, strength, width?, height?) */
export function flame(parent, w, h, kind = 0, seed = 1) {
  const g = new THREE.PlaneGeometry(2, 1, 1, 1); g.translate(0, 0.5, 0);
  const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uA: { value: 1 }, uSeed: { value: seed * 3.7 }, uKind: { value: kind }, uS: { value: new THREE.Vector2(w, h) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `uniform vec2 uS; varying vec2 vP; void main() { vP = position.xy; vec3 c = (modelMatrix * vec4(0., 0., 0., 1.)).xyz; vec3 r = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * uS.x + vec3(0., position.y * uS.y, 0.), 1.); }`, fragmentShader: FLAME_F });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 8; parent.add(o);
  o.set = (t, a, w2 = w, h2 = h) => { o.visible = a > 0.01; m.uniforms.uT.value = t; m.uniforms.uA.value = Math.min(1, a * 1.5); m.uniforms.uS.value.set(w2 * (0.5 + 0.5 * a), h2 * a); }; return o;
}
/** thin smoke rising from a point */
export function smoke(parent, n = 30, color = "#c9d1d6") {
  const R = rng(77), P = []; for (let k = 0; k < n; k++) { const s = glow(parent, color, false); s.renderOrder = 7; P.push({ s, d: k / n, a: R() * 6.28, b: R() - 0.5 }); }
  return { set(t, at, amt, high = 1.4, wide = 0.25, speed = 0.4) { P.forEach((p) => { const q = (t * speed + p.d) % 1, e = q * q; p.s.set(0.11 + wide * 1.9 * q, amt * 0.26 * (1 - q) * Math.min(1, q * 8)); p.s.position.set(at.x + Math.sin(q * 5 + t * 0.9 + p.a * 0.15) * wide * 0.5 * q + p.b * wide * e, at.y + high * q, at.z + p.b * 0.1 * q); }); } };
}

// ------------------------------------------------------------------ bubbles in a round vessel
/** .set(t, bottom, surface, amount 0..1, { src: radius where they start, size, speed, foam }) */
export function fizz(parent, n, r, seed = 5) {
  const nf = Math.round(n * 0.7), R = rng(seed * 131 + 7), I = new THREE.InstancedMesh(new THREE.SphereGeometry(1, n > 300 ? 7 : 10, n > 300 ? 5 : 8), glass("#f4fbff", 1.9), n + nf); I.frustumCulled = false; I.renderOrder = 4; I.castShadow = false; parent.add(I);
  const P = []; for (let k = 0; k < n + nf; k++) P.push({ a: R() * 6.283, q: Math.sqrt(R()), d: R(), v: 0.7 + R() * 0.6, s: 0.55 + R() * R() * 1.1, w: 3 + R() * 5 });
  return { mesh: I, set(t, y0, y1, amt, { src = 0.4, size = 0.026, speed = 0.75, foam = 1, x = 0, z = 0 } = {}) {
    I.visible = amt > 0.003 && y1 > y0 + 0.02; if (!I.visible) return;
    for (let k = 0; k < n + nf; k++) {
      const p = P[k]; let s = 0;
      if (k < n) { if ((k + 0.5) / n < amt) { const H = y1 - y0, q = (t * speed * p.v / H + p.d) % 1, rr = r * 0.9 * p.q * lerp(src, 1, Math.pow(q, 0.55)); s = size * p.s * (0.5 + 0.6 * q) * Math.min(1, q * 12); V1.set(x * (1 - q) + Math.cos(p.a) * rr + 0.012 * Math.sin(t * p.w + p.a), y0 + H * q - s * 0.6, z * (1 - q) + Math.sin(p.a) * rr); } }
      else { const f = (t * p.v * 0.8 + p.d) % 1, rr = r * (0.97 - 0.45 * p.q * p.q); s = size * p.s * 1.1 * Math.sin(f * Math.PI) * ((k - n + 0.5) / nf < amt * foam ? 1 : 0); V1.set(Math.cos(p.a) * (rr - s), y1 + s * 0.35, Math.sin(p.a) * (rr - s)); }
      M4.compose(V1, QI, V2.set(s, s, s)); I.setMatrixAt(k, M4);
    } I.instanceMatrix.needsUpdate = true;
  } };
}

// ------------------------------------------------------------------ laboratory things
/** printed paper label */
export function tag(text, w, h, parent, x, y, z, { bg = "#f6f1e2", ink = "#1b2a33", size = 0.62 } = {}) {
  const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext("2d"); g.fillStyle = bg; g.fillRect(0, 0, 512, c.height); g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle"; let f = c.height * size; g.font = "700 " + f + "px Arial"; const tw = g.measureText(text).width; if (tw > 470) { f *= 470 / tw; g.font = "700 " + f + "px Arial"; } g.fillText(text, 256, c.height * 0.53);
  const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; const o = mesh(new THREE.PlaneGeometry(w, h), std("#ffffff", { map: T, roughness: 0.8 }), parent, x, y, z); o.castShadow = false; return o;
}
/** wooden test-tube rack; tubes stand on y = 0.32 */
export function rack(xs, parent, color = "#c08a52") {
  const g = new THREE.Group(), wood = real("wood", color, { roughness: 0.5, clearcoat: 0.25 }), a = Math.min(...xs) - 0.55, b = Math.max(...xs) + 0.55, W = b - a; parent.add(g);
  const plank = (w, h, d, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), wood, g, x, y, z); plank(W + 0.1, 0.3, 0.95, (a + b) / 2, 0.15, 0); plank(0.14, 1.62, 0.5, a + 0.07, 1.1, 0); plank(0.14, 1.62, 0.5, b - 0.07, 1.1, 0);
  const s = new THREE.Shape(); s.moveTo(a, -0.36); s.lineTo(b, -0.36); s.lineTo(b, 0.36); s.lineTo(a, 0.36); s.closePath(); xs.forEach((x) => { const h = new THREE.Path(); h.absarc(x, 0, 0.285, 0, Math.PI * 2, true); s.holes.push(h); });
  const t = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 40 }), wood, g, 0, 1.88, 0); t.rotation.x = -Math.PI / 2; return g;
}
/** clear safety glasses standing on the bench, looking towards +z */
export function safetyGlasses(parent) {
  const g = new THREE.Group(); parent.add(g); const R = 0.95, A = 0.98, N = 64, frame = std("#1d6fb8", { roughness: 0.35 }), dark = std("#20262b", { roughness: 0.6 });
  const at = (a) => [R * 1.02 * Math.sin(a), R * Math.cos(a) - R], top = (a) => 0.62 - 0.10 * Math.pow(Math.abs(a) / A, 3), bot = (a) => 0.06 + 0.30 * Math.exp(-Math.pow(a / 0.15, 2)) + 0.17 * Math.pow(Math.abs(a) / A, 4);
  const pos = [], idx = []; for (let i = 0; i <= N; i++) { const a = lerp(-A, A, i / N), [x, z] = at(a); for (let j = 0; j <= 8; j++) pos.push(x, lerp(bot(a), top(a), j / 8), z + 0.05 * Math.sin(j / 8 * Math.PI)); }
  for (let i = 0; i < N; i++) for (let j = 0; j < 8; j++) { const q = i * 9 + j; idx.push(q, q + 9, q + 10, q, q + 10, q + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); const L = mesh(G, glass("#d8f1ff", 1.5), g); L.castShadow = false; L.renderOrder = 6;
  const line = (f, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const a = lerp(-A, A, i / n), [x, z] = at(a); p.push([x, f(a), z]); } return p; }; tube(line((a) => top(a) + 0.02), 0.042, frame, g, 90); tube(line(bot), 0.016, glass("#e8f8ff", 2.2), g, 90).castShadow = false;
  const nose = line((a) => bot(a) - 0.012).slice(15, 26); tube(nose, 0.035, dark, g, 40);
  for (const s of [-1, 1]) { const [x, z] = at(A); mesh(new THREE.BoxGeometry(0.07, 0.24, 0.12), frame, g, s * x, 0.44, z - 0.03); const p = [[s * x, 0.46, z - 0.05], [s * (x + 0.03), 0.47, z - 0.5], [s * (x + 0.01), 0.42, z - 1.0], [s * (x - 0.05), 0.24, z - 1.32], [s * (x - 0.09), 0.05, z - 1.5]]; tube(p, 0.038, frame, g, 40).scale.set(1, 1, 1); tube(p.slice(2), 0.05, dark, g, 30); }
  return g;
}
/** wooden splint: burnt tip at the origin, stick along +x. .set(t, flame 0..1, ember 0..1) */
export function splint(parent, L = 4.2) {
  const g = new THREE.Group(), s = new THREE.Group(); parent.add(g); g.add(s); mesh(new THREE.BoxGeometry(L, 0.085, 0.04), real("wood", "#dcb67c", { roughness: 0.75 }), s, L / 2 + 0.2, 0, 0);
  const burnt = real("coal", "#1c1715", { roughness: 1, emissive: "#ff3d08", emissiveIntensity: 0 }), G = new THREE.BoxGeometry(0.34, 0.08, 0.045, 14, 4, 3), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = clamp((x + 0.17) / 0.12), n = 0.012 * Math.sin(x * 70 + p.getY(i) * 40); p.setY(i, p.getY(i) * (0.35 + 0.65 * k) + n); p.setZ(i, p.getZ(i) * (0.5 + 0.55 * k)); } G.computeVertexNormals(); mesh(G, burnt, s, 0.16, 0, 0);
  const scorch = mesh(new THREE.BoxGeometry(0.16, 0.0875, 0.0425), real("wood", "#6b4526", { roughness: 0.9 }), s, 0.38, 0, 0); scorch.castShadow = false;
  const tip = mesh(sphere(0.042, 16, 12), new THREE.MeshBasicMaterial({ color: "#ff7a24", toneMapped: false }), s, 0.03, 0, 0); tip.scale.set(1.9, 0.72, 0.62); tip.castShadow = false; const tip2 = mesh(sphere(0.03, 12, 10), new THREE.MeshBasicMaterial({ color: "#ffd27a", toneMapped: false }), s, 0.0, 0, 0); tip2.scale.set(1.5, 0.75, 0.9); tip2.castShadow = false;
  const F = flame(g, 0.2, 0.62, 0, 2), H = glow(g, "#ff9a3c"), E = glow(g, "#ff5a18"); H.position.set(0.02, 0.3, 0);
  g.stick = s; g.set = (t, f, e = 0, big = 1) => { const fl = 1 + 0.07 * Math.sin(t * 11) + 0.05 * Math.sin(t * 17.3); F.position.set(0.05, -0.03, 0); F.set(t, f, 0.2 * big, 0.62 * big); H.set(1.9 * big, 0.3 * f * fl); E.set(0.5, 0.75 * e * fl); const k = Math.max(e, 0.35 * f); tip.visible = tip2.visible = k > 0.02; tip.scale.setScalar(k).multiply(V1.set(1.9, 0.72, 0.62)); tip2.scale.setScalar(k * (0.85 + 0.15 * fl)).multiply(V1.set(1.5, 0.75, 0.9)); burnt.emissiveIntensity = 0.018 * e; }; return g;
}
/** Bunsen burner standing on y = 0, mouth at y = 1.72. .set(t, strength) */
export function bunsen(parent, hose = [[-0.4, 0.36, 0], [-0.9, 0.3, 0.05], [-1.5, 0.08, 0.1], [-3, 0.07, -0.3], [-6, 0.07, -0.6]]) {
  const g = new THREE.Group(); parent.add(g); const st = steel("#c3c8cc", 0.24), br = real("brass", "#c9a04a", { metalness: 1, roughness: 0.3 });
  lathe([[0.001, 0], [0.62, 0], [0.63, 0.05], [0.6, 0.09], [0.34, 0.14], [0.2, 0.2], [0.17, 0.3], [0.001, 0.3]], std("#3c4a55", { metalness: 0.55, roughness: 0.45 }), g); lathe([[0.001, 0.28], [0.17, 0.28], [0.18, 0.31], [0.18, 0.43], [0.15, 0.46], [0.001, 0.46]], br, g);
  lathe([[0.12, 0.45], [0.12, 1.6], [0.135, 1.62], [0.135, 1.72], [0.1, 1.72], [0.1, 0.5]], st, g); lathe([[0.121, 0.52], [0.155, 0.52], [0.155, 0.82], [0.121, 0.82]], br, g);
  const h = mesh(cyl(0.055, 0.055, 0.02, 24), std("#0d0f11", { roughness: 1 }), g, 0.045, 0.67, 0.148); h.rotation.x = Math.PI / 2; h.rotation.z = -0.3; const n = mesh(cyl(0.05, 0.05, 0.32, 20), br, g, -0.27, 0.36, 0); n.rotation.z = Math.PI / 2; for (let k = 0; k < 3; k++) { const q = mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 24), br, g, -0.32 - k * 0.035, 0.36, 0); q.rotation.y = Math.PI / 2; }
  tube(hose, 0.085, std("#b4552a", { roughness: 0.55 }), g, 90, 14); const F = flame(g, 0.36, 1.5, 1, 4), H = glow(g, "#4f8dff"); F.position.y = 1.7; H.position.y = 2.2; g.set = (t, a) => { F.set(t, a); H.set(2.2, 0.16 * a); }; return g;
}
/** crucible tongs: they grip at the origin, handles along +x */
export function tongs(parent) {
  const g = new THREE.Group(), st = steel("#a9b1b6", 0.3); parent.add(g);
  for (const s of [-1, 1]) { const z = s * 0.045; tube([[0.0, s * 0.022, 0], [0.16, s * 0.03, 0], [0.3, s * 0.13, 0], [0.62, s * 0.2, z * 0.6], [0.95, s * 0.13, z], [1.25, 0, z], [1.7, -s * 0.13, z], [2.4, -s * 0.24, z], [2.95, -s * 0.3, z]], 0.042, st, g, 90, 12); const r = mesh(new THREE.TorusGeometry(0.2, 0.042, 12, 40), st, g, 3.13, -s * 0.38, z); r.scale.set(1.15, 0.85, 1); for (let k = 0; k < 5; k++) mesh(new THREE.BoxGeometry(0.02, 0.018, 0.09), st, g, 0.02 + k * 0.035, s * 0.0, 0); }
  const p = mesh(cyl(0.075, 0.075, 0.2, 24), st, g, 1.25, 0, 0); p.rotation.x = Math.PI / 2; return g;
}
/** thin bent strip of metal: f(s) gives the middle line, wide along z */
export function strip(f, width, mat, parent, n = 40, dir = V(0, 0, 1)) {
  const pos = [], idx = []; for (let i = 0; i <= n; i++) { const p = f(i / n); for (const s of [-0.5, 0.5]) pos.push(p.x + dir.x * width * s, p.y + dir.y * width * s, p.z + dir.z * width * s); }
  for (let i = 0; i < n; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 3, 2 * i, 2 * i + 3, 2 * i + 2); const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mat.side = THREE.DoubleSide; return mesh(G, mat, parent);
}
/** small beaker that pours over its right edge, which is at the group's origin. .set(x, y, z, tilt 0..1, end of the stream or null) */
export function pourer(parent, S, { r = 0.36, h = 0.95, color = "#cfe8f2", opacity = 0.5, full = 0.62 } = {}) {
  S.renderer.localClippingEnabled = true; const g = new THREE.Group(), v = vessel([[r * 0.93, 0], [r, 0.06], [r, h - 0.05], [r + 0.03, h]], { wall: 0.03 }); parent.add(g); g.add(v.g); v.g.position.set(-(r + 0.05), -h, 0);
  const plane = new THREE.Plane(V(0, -1, 0), 0), m = liquidMat(color, opacity); m.clippingPlanes = [plane]; m.side = THREE.DoubleSide; const L = mesh(cyl(r * 0.985, r * 0.94, h - 0.02, 56), m, v.g, 0, h / 2, 0); L.castShadow = false; L.renderOrder = 3;
  const st = mesh(cyl(1, 0.75, 1, 16), liquidMat(color, Math.min(0.9, opacity + 0.25)), parent); st.castShadow = false; st.renderOrder = 5;
  return { g, set(x, y, z, tilt, to = null, show = true) { g.visible = show; g.position.set(x, y, z); g.rotation.z = -tilt * 1.2; const lv = lerp(y - h * (1 - full), y - 0.012, clamp(tilt * 1.15)); plane.constant = lv; st.visible = show && to != null; if (to != null) { const H = Math.max(0.05, y - to); st.position.set(x + 0.02, y - H / 2, z); st.scale.set(0.034, H, 0.034); } } };
}
/** lump of rock or ore */
export function lump(r, seed, detail = 3, rough = 0.28, round = false) { const G = round ? new THREE.SphereGeometry(r, 28, 20) : new THREE.IcosahedronGeometry(r, detail), p = G.attributes.position, R = rng(seed), a = R() * 9, b = R() * 9; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, k = 1 + rough * Math.sin(x * 2.3 + a) * Math.cos(y * 2.9 + b) + rough * 0.45 * Math.sin(z * 5 + a + x * 2); p.setXYZ(i, x * r * k * 1.12, y * r * k * 0.82, z * r * k); } G.computeVertexNormals(); return G; }

// ------------------------------------------------------------------ this film
LOOKS.labMetalLemon = "float n = vn(q * 34.), m = fbm(q * 3.); hgt = -.010 * smoothstep(.45, .9, n); tint = mix(vec3(.92, .84, .7), vec3(1.05, 1.02, 1.), m * 1.4) * (1. - .08 * smoothstep(.5, .9, n));";
LOOKS.labMetalSheet = "float n = fbm(q * 9.), l = vn(vec3(q.x * 140., q.y * 6., q.z * 140.)); hgt = .002 * n + .0008 * l; tint = vec3(.78 + .3 * n + .08 * l);";
const X = [-1.2, -0.4, 0.4, 1.2], METALS = [["magnesium", "#e3e6e8", 1, 0.3], ["zinc", "#98a7b3", 0.42, 0.38], ["iron", "#6a6865", 0.13, 0.5], ["copper", "#d4683a", 0, 0.28]], BASE = 0.32, ACID = 1.12;
const piece = (color, rough, parent) => strip((s) => V((s - 0.5) * 0.3 + 0.03 * Math.sin(s * 7), 0.18 * Math.sin(s * 3.1) + 0.02 * Math.cos(s * 9), 0), 0.15, real("labMetalSheet", color, { metalness: color === "#d4683a" ? 0.55 : 0.92, roughness: rough, clearcoat: 0.3 }), parent, 26);
export function lemonFace() { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d"), R = rng(4); g.fillStyle = "#f6cf2f"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#fdf6d8"; g.beginPath(); g.arc(256, 256, 243, 0, 7); g.fill(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, w = 0.31; g.save(); g.translate(256, 256); g.rotate(a); g.beginPath(); g.moveTo(20, 0); g.lineTo(200 * Math.cos(w), -200 * Math.sin(w)); g.quadraticCurveTo(236, 0, 200 * Math.cos(w), 200 * Math.sin(w)); g.closePath(); const l = g.createLinearGradient(20, 0, 215, 0); l.addColorStop(0, "#f9ea9a"); l.addColorStop(1, "#f0cf45"); g.fillStyle = l; g.fill(); g.clip(); for (let j = 0; j < 46; j++) { const q = 40 + R() * 160, y = (R() - 0.5) * 2 * q * 0.3; g.fillStyle = R() > 0.5 ? "rgba(255,250,205,.55)" : "rgba(222,176,40,.35)"; g.beginPath(); g.ellipse(q, y, 17, 4, Math.atan2(y, q), 0, 7); g.fill(); } g.restore(); } const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; return T; }

export default {
  id: "lab-metalacid", title: { en: "Comparing metals in acid", vi: "So sánh các kim loại trong acid" },
  scenes: [
    { name: "Question", dur: 8, en: "Does every metal react with acid in the same way?", vi: "Kim loại nào cũng phản ứng với acid giống nhau không?", caps: [[0.8, 8, "Do all <b>metals</b> react the same way?"]],
      cam: [[0, [-1.7, 1.75, 5.1], [-0.15, 0.3, 1.45]], [8, [0.9, 1.6, 4.7], [0.05, 0.27, 1.45]]] },
    { name: "Fair test", dur: 13, en: "Wear safety glasses. Pour the same acid into all four test tubes, and use the same volume. That makes it a fair test.", vi: "Đeo kính bảo hộ. Rót cùng loại acid loãng, cùng thể tích vào bốn ống nghiệm: đó là phép thử công bằng.", caps: [[0.8, 13, "Same dilute <b>acid</b>."], [5.6, 13, "Same volume."]],
      cam: [[0, [1.8, 2.5, 8.4], [0.45, 1.68, 0]], [6, [0.8, 2.4, 8.2], [0.4, 1.68, 0]], [13, [-0.4, 2.0, 6.7], [0.2, 1.15, 0]]] },
    { name: "Bubbles", dur: 14, en: "The faster the bubbles come out, the more strongly the metal reacts. Try to put the four metals in order yourself.", vi: "Bọt khí ra càng nhanh, kim loại phản ứng càng mạnh. Em hãy tự xếp thứ tự bốn kim loại.", caps: [[0.8, 5.8, "Drop in the metals."], [6.4, 14, "More bubbles <i>→</i> <b class='hi'>more reactive</b>"]],
      cam: [[0, [-0.4, 2.0, 6.4], [0, 1.15, 0]], [5.4, [0, 1.8, 5.8], [0, 0.95, 0]], [8.4, [-0.9, 1.35, 4.3], [-0.6, 0.6, 0]], [12.6, [0.9, 1.35, 4.3], [0.6, 0.6, 0]], [14, [0.9, 1.35, 4.3], [0.6, 0.6, 0]]] },
    { name: "Which gas?", dur: 13, stack: true, en: "The burning splint gives a small pop, so the gas is hydrogen. A metal and an acid make a salt and hydrogen.", vi: "Que đóm đang cháy gây tiếng nổ “pốp” nhỏ: khí là hydrogen. Kim loại + acid tạo ra muối và hydrogen.", caps: [[0.8, 3.3, "Bring a lit <b>splint</b>."], [3.6, 13, "A squeaky <b>pop</b>!"], [7.0, 13, "metal + acid <i>→</i> <b class='lo'>salt + hydrogen</b>"]],
      cam: [[0, [-0.7, 2.7, 6.0], [-0.6, 1.9, 0]], [3.4, [-0.9, 2.7, 5.1], [-0.8, 2.3, 0]], [7, [-0.9, 2.4, 4.9], [-0.85, 1.75, 0]], [13, [-0.2, 2.2, 5.2], [-0.6, 1.25, 0]]] },
    { name: "Lemon", dur: 13, en: "Lemon juice is an acid too. The zinc-coated nail bubbles slowly, but the copper coin makes no bubbles at all.", vi: "Nước chanh cũng là acid: đinh mạ kẽm sủi bọt chậm, đồng xu bằng đồng thì không.", caps: [[0.8, 5.6, "Lemon juice is an <b>acid</b> too."], [6.2, 13, "Zinc nail: <b class='hi'>bubbles</b>. Copper coin: none."]],
      cam: [[0, [2.2, 1.9, 5.2], [0.55, 0.5, 0]], [5.6, [1.0, 1.5, 4.8], [0.3, 0.5, 0]], [9, [-0.1, 1.2, 3.7], [-0.22, 0.52, 0]], [13, [0.1, 1.2, 3.6], [-0.15, 0.52, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "Both tubes contain the same acid. Look carefully. Which metal is more reactive?", ans: "Metal B! It makes more bubbles.", vi: "Cùng một loại acid: kim loại trong ống nào hoạt động mạnh hơn?", caps: [[0.6, 10, "Same acid."], [2.0, 10, "Which metal is more <b>reactive</b>?"], [10.5, 14, "<b class='big'>B: more bubbles!</b>"]],
      cam: [[0, [-0.7, 1.7, 5.3], [0, 0.98, 0]], [10, [0.7, 1.7, 5.1], [0, 0.98, 0]], [10.01, [0.9, 1.3, 3.9], [0.3, 0.6, 0]], [14, [0.6, 1.3, 3.6], [0.35, 0.62, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.background = studio("#4a6b7c", "#223a4a", "#0c1820"); scene.add(bench(16, 7)); const nb = S.hq ? 210 : 110;
    // the rack with four tubes
    const lab = new THREE.Group(); scene.add(lab); rack(X, lab); const T = METALS.map((m, k) => { const v = testTube(0.235, 2.15, { liquid: "#d6ecf5", opacity: 0.17, wall: 0.028 }); v.g.position.set(X[k], BASE, 0); lab.add(v.g); const p = piece(m[1], m[3], lab); return { v, p, b: fizz(v.g, Math.max(1, Math.round(nb * [1, 0.43, 0.14, 0][k])), 0.215, k + 2) }; });
    const names = METALS.map((m, k) => tag(m[0], 0.72, 0.22, lab, X[k], 0.15, 0.4765));
    const dishes = METALS.map((m, k) => { const g = new THREE.Group(); scene.add(g); g.position.set(-1.35 + k * 0.9, 0, 1.55); const d = lathe([[0.001, 0.02], [0.2, 0.025], [0.33, 0.08], [0.375, 0.115], [0.385, 0.1], [0.34, 0.055], [0.2, 0], [0.001, 0]], glass("#eefaff", 1.5), g); d.castShadow = false; d.renderOrder = 6; for (let j = 0; j < 3; j++) { const p = piece(m[1], m[3], g); p.position.set([-0.09, 0.08, 0.0][j], 0.075 + j * 0.02, [0.05, 0.06, -0.09][j]); p.rotation.set(0.15, j * 1.3 + k, 0.1); } return g; });
    const gog = safetyGlasses(scene); const P = pourer(scene, S, { color: "#d6ecf5", opacity: 0.42 }), sp = splint(scene), pop = glow(scene, "#bfe0ff"), pop2 = glow(scene, "#ffd9a0"), inner = flame(scene, 0.15, 1.0, 1, 6);
    // lemon juice
    const kit = new THREE.Group(); scene.add(kit); const skin = real("labMetalLemon", "#f3c81e", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 });
    const prof = [[0.001, -0.78], [0.07, -0.755], [0.13, -0.68], [0.34, -0.52], [0.52, -0.2], [0.54, 0.08], [0.42, 0.4], [0.2, 0.62], [0.12, 0.72], [0.05, 0.76], [0.001, 0.765]], whole = lathe(prof, skin, kit, 64, 60); whole.position.set(1.95, 0.53, -0.35); whole.rotation.set(0.3, 0.5, 1.45);
    const half = new THREE.Group(); kit.add(half); lathe([...prof.slice(0, 5), [0.545, 0]], skin, half, 64, 46); const face = mesh(new THREE.CircleGeometry(0.545, 64), new THREE.MeshPhysicalMaterial({ map: lemonFace(), roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2 }), half, 0, 0.002, 0); face.rotation.x = -Math.PI / 2; half.position.set(1.42, 0.5, 0.62); half.rotation.set(1.15, 0, -0.35);
    const cups = [-0.72, 0.42].map((x, k) => { const v = vessel([[0.4, 0.08], [0.42, 0.12], [0.5, 1.22]], { liquid: "#f1e39a", opacity: 0.5, wall: 0.045 }); v.g.position.x = x; kit.add(v.g); v.fill(0.88); return { v, b: fizz(v.g, k ? 1 : nb, 0.42, 31 + k) }; });
    const zinc = real("labMetalSheet", "#b4bfc7", { metalness: 0.9, roughness: 0.4 }), nail = new THREE.Group(); cups[0].v.g.add(nail); lathe([[0.001, 0], [0.012, 0.02], [0.045, 0.15], [0.048, 0.18], [0.048, 1.3], [0.13, 1.31], [0.135, 1.35], [0.001, 1.36]], zinc, nail, 28); for (let k = 0; k < 6; k++) mesh(new THREE.TorusGeometry(0.047, 0.006, 6, 24), zinc, nail, 0, 1.08 + k * 0.03, 0).rotation.x = Math.PI / 2; nail.position.set(-0.3, 0.12, 0.08); nail.rotation.z = -0.46;
    const nb2 = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), glass("#ffffff", 2.2), 70); nb2.renderOrder = 4; nail.add(nb2); { const R = rng(12); for (let k = 0; k < 70; k++) { const a = R() * 6.28, s = 0.01 + 0.014 * R(); M4.compose(V1.set(Math.cos(a) * 0.055, 0.12 + R() * 0.68, Math.sin(a) * 0.055), QI, V2.set(s, s, s)); nb2.setMatrixAt(k, M4); } }
    const cop = real("labMetalSheet", "#c9743d", { metalness: 0.95, roughness: 0.26 }), coin = new THREE.Group(); cups[1].v.g.add(coin); mesh(cyl(0.27, 0.27, 0.035, 72), cop, coin); for (const s of [-1, 1]) { const q = mesh(new THREE.TorusGeometry(0.255, 0.014, 10, 72), cop, coin, 0, s * 0.017, 0); q.rotation.x = Math.PI / 2; const r2 = mesh(new THREE.TorusGeometry(0.12, 0.012, 10, 6), cop, coin, 0, s * 0.017, 0); r2.rotation.x = Math.PI / 2; } coin.position.set(0.02, 0.385, 0.1); coin.rotation.set(1.2, 0, 0.12);
    // two unknown metals
    const duo = new THREE.Group(); scene.add(duo); rack([-0.45, 0.45], duo); const D = [-0.45, 0.45].map((x, k) => { const v = testTube(0.235, 2.15, { liquid: "#d6ecf5", opacity: 0.17, wall: 0.028 }); v.g.position.set(x, BASE, 0); duo.add(v.g); v.fill(ACID); const p = piece("#aab2b8", 0.36, v.g); p.position.set(0.02, 0.1, 0); tag("AB"[k], 0.3, 0.24, duo, x, 0.15, 0.4765, { size: 0.85 }); return fizz(v.g, k ? nb : 30, 0.215, 51 + k); });
    return function frame(k, t, time) {
      const q = k === 5, lem = k === 4, l4 = !q && !lem; lab.visible = l4; duo.visible = q; kit.visible = lem; dishes.forEach((d) => { d.visible = k === 0; }); names.forEach((n) => { n.visible = k === 1 || k === 2; });
      S.key.intensity = 2.5; S.rim.intensity = 2.6; let pour = null; pop.set(1, 0); pop2.set(1, 0); inner.set(0, 0); sp.visible = k === 3; gog.position.set(2.45, 0, 0.75); gog.rotation.y = -0.35; gog.visible = k === 1;
      if (l4) T.forEach((o, i) => {
        const a = 1.2 + i * 2.2, lv = k === 0 ? 0 : k === 1 ? ACID * seg(t, a + 0.55, a + 1.75) : ACID; o.v.fill(lv); if (k === 1 && t > a - 0.45 && t <= a + 1.75) pour = [i, a, lv];
        const d = 0.9 + i * 0.75, f = k === 2 ? clamp((t - d) / 1.1) : 1, y = k === 2 ? (f < 0.5 ? lerp(3.4, BASE + ACID, f * f * 4) : lerp(BASE + ACID, BASE + 0.1, seg(f, 0.5, 1))) : BASE + 0.1, on = k === 2 ? seg(t, d + 0.9, d + 2.2) : 1, eat = k === 2 ? 1 - 0.25 * METALS[i][2] * lin(t, 3, 14) : 0.8;
        o.p.visible = k === 3 || (k === 2 && t > d); o.p.position.set(X[i] + 0.02, y, 0); o.p.rotation.set(0.1, 0.4 + i, f < 1 ? (1 - f) * 2 : 0.05); o.p.scale.setScalar(i === 0 ? eat : 1); o.b.set(time, 0.1, ACID, k >= 2 ? on * [1, 0.73, 0.68, 0][i] : 0, { src: 0.35, size: i === 0 ? 0.027 : 0.022, speed: i === 0 ? 0.95 : 0.6 });
      });
      if (k === 1) { let i = 0; while (i < 3 && t > 1.2 + i * 2.2 + 1.85) i++; const a = 1.2 + i * 2.2, from = i ? X[i - 1] : X[0] - 1.2, x = lerp(from, X[i], seg(t, a - 0.4, a + 0.1)), end = seg(t, 9.8, 11), tl = 0.45 + 0.4 * seg(t, a, a + 0.5) - 0.3 * seg(t, a + 1.6, a + 1.85); const run = t > a + 0.45 && t < a + 1.72; P.set(lerp(x, 3.4, end) - 0.06, 2.95 + 0.1 * Math.sin(seg(t, a - 0.4, a + 0.1) * Math.PI) + end * 1.6, 0, tl * (1 - end), run ? BASE + (pour ? pour[2] : ACID) : null); } else P.set(0, 9, 0, 0, null, false);
      if (k === 3) { const n = seg(t, 0.4, 3.2), b = t - 3.5, burst = b > 0 ? Math.exp(-b * 5) * Math.min(1, b * 30) : 0, out = seg(t, 4.2, 6.4); sp.position.set(lerp(1.4, X[0] + 0.05, n) + 0.5 * out, lerp(3.5, BASE + 2.24, n) + 0.75 * out, 0.02); sp.rotation.z = 0.42; sp.set(time, b > 0 ? Math.max(0, 1 - b * 4) : 1, b > 0 ? Math.max(0, 1 - b * 0.35) : 0.2);
        pop.position.set(X[0], BASE + 2.2, 0.05); pop.set(3.4 * (0.4 + Math.min(1, Math.max(0, b) * 6)), burst * 1.1); pop2.position.set(X[0], BASE + 1.7, 0.05); pop2.set(1.6, burst); inner.position.set(X[0], BASE + 1.15 + 0.75 * (1 - clamp(b * 5)), 0); inner.set(time, b > 0 ? Math.max(0, 1 - b * 1.6) : 0); }
      if (lem) { cups[0].b.set(time, 0.2, 0.88, 0.3, { src: 0.7, size: 0.017, speed: 0.4, foam: 0.6, x: -0.05 }); cups[1].b.set(time, 0, 0, 0); }
      if (q) { D[0].set(time, 0.1, ACID, 0.7, { src: 0.35, size: 0.022, speed: 0.55 }); D[1].set(time, 0.1, ACID, 0.95, { src: 0.35, size: 0.027, speed: 0.95 }); }
    };
  }
};

// 🏝️ Realistic nature for the map: an island with beach, meadows and snowy mountains, sea, sky, trees, road, squares.
// Everything is made in code. Heights: land about 0, sea level SEA. The patterns of the materials come from film3d/core.js.
import { THREE } from "./engine.js";
import { real, LOOKS, NOISE, rng } from "../film3d/core.js";
import { broadleaf } from "../film3d/watercycle.js";

export const SEA = -1.2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, p) => a + (b - a) * p, sm = (a, b, x) => { const p = clamp((x - a) / (b - a)); return p * p * (3 - 2 * p); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y, n = 4) => { let a = 0.5, s = 0; for (let k = 0; k < n; k++) { s += a * noise(x, y); x = x * 2.03 + 3.1; y = y * 2.03 + 1.7; a *= 0.5; } return s; };
const ridge = (x, y) => { let a = 0.55, s = 0, w = 1; for (let k = 0; k < 5; k++) { let n = 1 - Math.abs(2 * noise(x, y) - 1); if (k) n *= n; s += a * n * w; w = clamp(n * 1.5); x = x * 2.05 + 5.3; y = y * 2.05 + 2.9; a *= 0.42; } return s; };

/** the shape of one island. road: points {x, z}; squares: [x, z, radius] kept flat; back: angle of the mountains */
export function shape({ R = 25, road = [], squares = [], back = -1.07, seed = 0 }) {
  const near = (x, z) => { let d = 99; for (const p of road) d = Math.min(d, Math.hypot(x - p.x, z - p.z)); return d; };
  const turn = (a) => Math.atan2(Math.sin(a - back), Math.cos(a - back));
  const coast = (a) => R + 7.5 + 1.9 * Math.sin(2 * a + 1 + seed) + 1.3 * Math.sin(3 * a + 0.5) + 0.8 * Math.sin(7 * a + seed) + 0.35 * Math.sin(17 * a) + 15 * Math.exp(-Math.pow(turn(a) / 0.62, 2));
  const bx = Math.cos(back), bz = Math.sin(back);
  const shore = (x, z) => coast(Math.atan2(z, x)) - Math.hypot(x, z);
  const height = (x, z) => {
    const d = shore(x, z), r = Math.hypot(x, z); let free = sm(1.6, 5.5, near(x, z)); for (const q of squares) free = Math.min(free, sm(q[2] + 0.3, q[2] + 3.4, Math.hypot(x - q[0], z - q[1])));
    let h = d < 0 ? SEA + Math.max(-5, d * 0.32) : SEA + (-SEA) * sm(0, 6.5, d) + 0.05 * Math.min(1, d);
    h += sm(3, 9, d) * free * (2.3 * fbm(x * 0.10 + 4 + seed, z * 0.10) - 0.75);
    const m = Math.exp(-Math.pow((x - bx * (R + 10)) / 10.5, 2) - Math.pow((z - bz * (R + 10)) / 10.5, 2));
    h += sm(0.5, 6, d) * free * m * (2 + 14 * ridge(x * 0.085 + 2.2, z * 0.085 + 7.4)) * sm(R - 3, R + 6, r);
    return h;
  };
  return { height, shore, near, R, road, squares };
}

/** several small islands in one sea: list of { x, z, r, seed, back, peak, tone, squares }; tone(x, z) = the colours there */
export function isles(list) {
  const one = list.map((L) => {
    const turn = (a) => Math.atan2(Math.sin(a - L.back), Math.cos(a - L.back)), q = L.seed || 0, bx = L.x + Math.cos(L.back) * L.r * 0.66, bz = L.z + Math.sin(L.back) * L.r * 0.66;
    const coast = (a) => L.r * (1 + 0.11 * Math.sin(2 * a + q) + 0.07 * Math.sin(3 * a + 2 * q) + 0.035 * Math.sin(7 * a + q) + 0.34 * Math.exp(-Math.pow(turn(a) / 0.8, 2)));
    const shore = (x, z) => coast(Math.atan2(z - L.z, x - L.x)) - Math.hypot(x - L.x, z - L.z);
    const height = (x, z) => {
      const d = shore(x, z); if (d < -6) return SEA - 1.9; let free = 1; for (const s of L.squares) free = Math.min(free, sm(s[2] + 0.1, s[2] + 1.4, Math.hypot(x - s[0], z - s[1])));
      const m = Math.exp(-(Math.pow(x - bx, 2) + Math.pow(z - bz, 2)) / Math.pow(L.r * 0.44, 2));
      return (d < 0 ? SEA + d * 0.32 : SEA - SEA * sm(0, 2.4, d) + 0.04 * Math.min(1, d)) + sm(1.2, 3.5, d) * free * (1.5 * fbm(x * 0.24 + q, z * 0.24) - 0.5) + sm(0.2, 2.6, d) * free * m * L.peak * (0.25 + 1.15 * ridge(x * 0.2 + 2.2 + q, z * 0.2 + 7.4));
    };
    return { L, shore, height, near: () => 99, R: L.r, road: [], squares: L.squares };
  });
  const best = (x, z) => { let b = one[0], k = -1e9; for (const o of one) { const d = o.shore(x, z); if (d > k) { k = d; b = o; } } return b; };
  return { one, road: [], squares: [], R: 30, near: () => 99, shore: (x, z) => best(x, z).shore(x, z), height: (x, z) => best(x, z).height(x, z), tone: (x, z) => best(x, z).L.tone };
}

LOOKS.mapLand = `float n = fbm(q * .9), f = vn(q * 7.), g = vn(q * 21.); hgt = .10 * n + .035 * f + .012 * g; tint = vec3(.70 + .45 * n) * (.80 + .36 * f) * (.90 + .2 * g);`;
LOOKS.mapLeaf = `float n = vn(q * 9.), m = vn(q * 23.); hgt = .05 * n + .03 * m; tint = mix(vec3(.42, .48, .34), vec3(1.35, 1.3, .95), clamp(n * .7 + m * .5 - .1, 0., 1.));`;
LOOKS.mapStone = `float n = fbm(q * 1.6), f = vn(q * 16.); hgt = .02 * n + .012 * f; tint = vec3(.68 + .5 * n) * (.86 + .24 * f);`;

/** the ground: a fine grid with a painted map (sand, meadow, rock, snow, road) */
export function ground(S, { low = false, tone = {}, half: HALF = 52 } = {}) {   // half: half the side of the painted square
  const N = low ? 150 : 230, G = new THREE.PlaneGeometry(HALF * 2, HALF * 2, N, N); G.rotateX(-Math.PI / 2);
  const p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, S.height(p.getX(i), p.getZ(i))); G.computeVertexNormals();
  const H = (i, j) => p.getY(clamp(j, 0, N) * (N + 1) + clamp(i, 0, N)), cell = HALF * 2 / N;
  const n = low ? 384 : 512, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), im = g.createImageData(n, n), hex = (h) => [h >> 16, h >> 8 & 255, h & 255];
const hues = (tone) => ({ low0: tone.snow || 0, SAND: hex(tone.sand || 0xdfca9a), WET: hex(0xa8946a), GR: hex(tone.grass || 0x6f8f3c), GD: hex(tone.grassDark || 0x46692c), DRY: hex(tone.dry || 0x9a9a52) }), known = new Map(), at = (x, z) => { const k = S.tone ? S.tone(x, z) : tone; if (!known.has(k)) known.set(k, hues(k)); return known.get(k); };
  const RO = hex(0x857b70), RD = hex(0x5f5850), SN = hex(0xf6f9fd), mix = (a, b, k) => { a[0] += (b[0] - a[0]) * k; a[1] += (b[1] - a[1]) * k; a[2] += (b[2] - a[2]) * k; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / n * 2 * HALF - HALF, z = (j + 0.5) / n * 2 * HALF - HALF, a = (i + 0.5) / n * N, b = (j + 0.5) / n * N, i0 = Math.floor(a), j0 = Math.floor(b), h = lerp(lerp(H(i0, j0), H(i0 + 1, j0), a - i0), lerp(H(i0, j0 + 1), H(i0 + 1, j0 + 1), a - i0), b - j0);
    const s = Math.hypot(H(i0 + 1, j0) - H(i0, j0), H(i0, j0 + 1) - H(i0, j0)) / cell, w = fbm(x * 0.32 + 3, z * 0.32), v = noise(x * 1.3, z * 1.3), { low0, SAND, WET, GR, GD, DRY } = at(x, z), q = GR.slice();
    mix(q, GD, clamp(w * 2.4 - 0.65)); mix(q, DRY, 0.45 * sm(0.55, 0.8, noise(x * 0.21 + 9, z * 0.21))); mix(q, v > 0.5 ? RO : RD, sm(0.55, 1.0, s + 0.35 * (w - 0.45) + 0.5 * sm(3.5, 6.5, h))); mix(q, SN, sm(5.6 - low0, 7.4 - low0, h + 2.4 * (w - 0.45) - 0.7 * Math.max(0, s - 1.1)));
    mix(q, SAND, sm(-0.30, -0.62, h + 0.35 * (w - 0.45))); mix(q, WET, 0.75 * sm(SEA + 0.24, SEA + 0.02, h + 0.1 * (v - 0.5)));
    const o = (j * n + i) * 4, k = 0.93 + 0.14 * hash(i, j); im.data[o] = q[0] * k; im.data[o + 1] = q[1] * k; im.data[o + 2] = q[2] * k; im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const T = low ? 1024 : 2048, C = document.createElement("canvas"); C.width = C.height = T; const t = C.getContext("2d"); t.imageSmoothingQuality = "high"; t.drawImage(c, 0, 0, T, T);
  const k = T / (HALF * 2), X = (v) => (v + HALF) * k; t.lineCap = t.lineJoin = "round";
  if (S.road.length > 1) { const line = (w, col, off = 0) => { t.strokeStyle = col; t.lineWidth = w * k; t.beginPath(); S.road.forEach((q, i) => { const e = off * (hash(i, 3) - 0.5); t.lineTo(X(q.x + e), X(q.z + e)); }); t.stroke(); };
    line(2.5, "rgba(96,92,52,.35)", 0.35); line(2.1, "rgba(150,126,86,.75)", 0.2); line(1.75, "#c2a878"); line(0.42, "rgba(150,124,84,.35)", 0.1);
    const R = rng(77); for (let i = 0; i < (low ? 1500 : 4200); i++) { const q = S.road[Math.floor(R() * S.road.length)], a = R() * 6.283, d = Math.sqrt(R()) * 0.9; t.fillStyle = ["rgba(236,220,186,.6)", "rgba(120,100,70,.5)", "rgba(168,150,120,.6)"][i % 3]; t.beginPath(); t.arc(X(q.x + Math.cos(a) * d), X(q.z + Math.sin(a) * d), (0.03 + 0.05 * R()) * k, 0, 7); t.fill(); } }
  const map = new THREE.CanvasTexture(C); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const o = new THREE.Mesh(G, real("mapLand", "#ffffff", { map, roughness: 0.96 })); o.receiveShadow = true; o.castShadow = true; return o;
}

const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
const DAY = { day: { hi: [0.045, 0.19, 0.55], lo: [0.55, 0.74, 0.92], sun: "#fff1dc", k: 3.1, amb: 0.75, dir: [0.42, 0.62, 0.66] }, dawn: { hi: [0.12, 0.24, 0.52], lo: [0.98, 0.72, 0.56], sun: "#ffd2a0", k: 2.6, amb: 0.65, dir: [0.75, 0.30, 0.55] },
  dusk: { hi: [0.10, 0.13, 0.36], lo: [0.95, 0.52, 0.34], sun: "#ffb070", k: 2.3, amb: 0.55, dir: [-0.75, 0.26, 0.5] }, night: { hi: [0.008, 0.018, 0.07], lo: [0.075, 0.125, 0.25], sun: "#bcd0ff", k: 1.7, amb: 0.8, dir: [0.4, 0.62, 0.5] } };
/** sky dome, sunlight with shadows, light from the sky, haze; returns the uniforms that the sea shares */
export function sky(engine, time, low) {
  const d = DAY[time] || DAY.day, dir = new THREE.Vector3(...d.dir).normalize(), u = { uHi: { value: new THREE.Vector3(...d.hi) }, uLo: { value: new THREE.Vector3(...d.lo) }, uSun: { value: dir }, uK: { value: time === "night" ? 0.25 : 1 }, uT: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 24), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, vertexShader: "varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec3 vP; uniform float uT;" + NOISE + SKY + `void main() { vec3 d = normalize(vP); vec3 s = skyAt(d); float h = max(0., d.y); vec2 p = d.xz / (h + .14); float n = fbm(vec3(p * 1.15 + uT * .004, 2.)), c = smoothstep(.44, .72, n) * smoothstep(.015, .16, h); s = mix(s, mix(vec3(.62, .68, .76), vec3(1.05), smoothstep(.45, .8, n + .12 * dot(d, uSun))) * (.10 + .90 * uK), c * .85); gl_FragColor = vec4(s, 1.);` + END + "}" }));
  dome.renderOrder = -5; dome.frustumCulled = false; dome.userData.tick = (t) => { u.uT.value = t; }; engine.add(dome);
  const lo = new THREE.Color().setRGB(...d.lo, THREE.LinearSRGBColorSpace); engine.scene.background = lo; engine.scene.fog = new THREE.Fog(lo, 85, 290);
  const hemi = new THREE.HemisphereLight(new THREE.Color().setRGB(...d.lo, THREE.LinearSRGBColorSpace), "#6d6a48", d.amb); engine.scene.add(hemi);
  const sun = new THREE.DirectionalLight(d.sun, d.k); sun.position.copy(dir).multiplyScalar(90); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 2048 : 4096); sun.shadow.radius = 3; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 20, far: 170 }); engine.scene.add(sun);
  const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u, vertexShader: "varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec3 vP;" + SKY + "void main() { vec3 d = normalize(vP); vec3 s = skyAt(d); s = mix(s, vec3(.16, .17, .09), smoothstep(.02, -.12, d.y)); s += vec3(6., 5.4, 4.4) * uK * smoothstep(.93, .97, dot(d, uSun)); gl_FragColor = vec4(s, 1.); }" })));
  const pm = new THREE.PMREMGenerator(engine.renderer); engine.scene.environment = pm.fromScene(es, 0.02).texture; engine.scene.environmentIntensity = 0.75; pm.dispose();
  return u;
}
const SKY = `uniform vec3 uHi, uLo, uSun; uniform float uK; vec3 skyAt(vec3 d) { float h = max(0., d.y); vec3 s = mix(uLo, uHi, pow(h, .5)); float a = max(0., dot(d, uSun)); return s + vec3(1., .88, .66) * uK * (smoothstep(.9992, .9996, a) * 5. + pow(a, 350.) * .8 + pow(a, 24.) * .16); }`;

/** the sea: shallow and turquoise at the beach, foam on the shore line, the sky and the sun on the waves */
export function sea(engine, S, u) {
  const n = 192, A = new Uint8Array(n * n), E = 60; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) A[j * n + i] = Math.round(255 * clamp(0.5 - S.shore((i + 0.5) / n * 2 * E - E, (j + 0.5) / n * 2 * E - E) / 40));
  const tex = new THREE.DataTexture(A, n, n, THREE.RedFormat); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.unpackAlignment = 1; tex.needsUpdate = true;
  const o = new THREE.Mesh(new THREE.CircleGeometry(290, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, uniforms: Object.assign({ uD: { value: tex } }, u), vertexShader: "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: "varying vec3 vW; uniform float uT; uniform sampler2D uD;" + NOISE + SKY + `void main() { vec3 v = vW - cameraPosition; float D = length(v); v /= D; float d = (texture2D(uD, vW.xz / ${(E * 2).toFixed(1)} + .5).r - .5) * 40.; if (max(abs(vW.x), abs(vW.z)) > ${(E - 0.5).toFixed(1)}) d = 20.;
      vec2 a = vec2(0.); float am = 1., f = .55, fade = 1. / (1. + D * .012); for (int i = 0; i < 4; i++) { vec3 q = vec3(vW.x * f + uT * .35, vW.z * f * 1.35 - uT * .2, uT * .3 + float(i) * 7.); a += am * (vec2(vn(q), vn(q + 19.)) - .5); f *= 2.1; am *= .62; }
      vec3 n = normalize(vec3(a.x * .20 * fade, 1., a.y * .20 * fade)), r = reflect(v, n); r.y = abs(r.y); float fr = .03 + .97 * pow(1. - max(0., dot(-v, n)), 5.);
      float dep = smoothstep(0., 13., d); vec3 c = mix(vec3(.10, .52, .52), vec3(.012, .16, .30), pow(dep, .6)) * (.12 + .88 * uK); c = mix(c, skyAt(r), min(.92, fr)); 
      float w = d + .35 * sin(uT * .7 + vW.x * .25) + .5 * a.x, foam = smoothstep(.55, .0, abs(w - .25)) + .55 * smoothstep(.3, .0, abs(w - 1.9 - .4 * sin(uT * .5 + vW.z * .3))); c = mix(c, vec3(.95) * (.2 + .8 * uK), clamp(foam * (.55 + .9 * a.y), 0., .85));
      vec3 hz = uLo; c = mix(c, hz, smoothstep(90., 285., D)); gl_FragColor = vec4(c, mix(.62, 1., smoothstep(-.2, 5., d)));` + END + "}" }));
  o.position.y = SEA; o.renderOrder = 1; engine.add(o); return o;
}

/** a fir: skirts of drooping branches, dark inside and lighter at the tips */
function fir() {
  const P = [], C = [], q = rng(77), v = (r, a, y, c) => { P.push(Math.cos(a) * r, y, Math.sin(a) * r); C.push(...c); }, IN = [0.018, 0.045, 0.022], OUT = [0.09, 0.19, 0.075], BARK = [0.10, 0.062, 0.038];
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, b = a + Math.PI / 3; v(0.034, a, -0.02, BARK); v(0.026, a, 0.3, BARK); v(0.034, b, -0.02, BARK); v(0.034, b, -0.02, BARK); v(0.026, a, 0.3, BARK); v(0.026, b, 0.3, BARK); }
  for (let k = 0; k < 9; k++) {
    const p = k / 8, r = 0.235 * Math.pow(1 - p, 0.85) + 0.022, y = 0.17 + 0.80 * p, h = 0.17 - 0.05 * p, n = 11 - Math.floor(p * 4), t = q() * 6;
    for (let i = 0; i < n; i++) { const a = t + (i + 0.3 * q()) * 6.2832 / n, w = 6.2832 / n * 0.56, R = r * (0.86 + 0.28 * q()), d = y - 0.035 - 0.03 * q(); // one branch: a roof of two faces, closed below
      v(0.01, a, y + h, IN); v(R * 0.72, a - w, d - 0.012, OUT); v(R, a, d, OUT); v(0.01, a, y + h, IN); v(R, a, d, OUT); v(R * 0.72, a + w, d - 0.012, OUT); v(0.02, a, y + 0.02, IN); v(R, a, d, IN); v(R * 0.72, a - w, d - 0.012, IN); v(0.02, a, y + 0.02, IN); v(R * 0.72, a + w, d - 0.012, IN); v(R, a, d, IN); }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.computeVertexNormals(); return G;
}
/** leaves without their green, so that a tree can take any colour (autumn, blossom) */
function pale(G) { const c = G.attributes.color; for (let i = 0; i < c.count; i++) { const r = c.getX(i), g = c.getY(i), b = c.getZ(i); if (g > r && g > b) { const v = Math.min(1, 0.35 + 2.6 * g); c.setXYZ(i, v, v, v); } } }
/** woods: leafy trees on the meadows, conifers towards the mountains, small bushes */
export function woods(engine, S, { count = 260, seed = 41, leaf = "#ffffff", colours = null, conifers = 0, at = [0, 0], edge = 5.2, size = 1, reach = S.R + 20, free = null } = {}) {
  const R = rng(seed * 7919 + 11), A = [], B = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), Sc = new THREE.Vector3();
  for (let k = 0; k < count * 14 && A.length + B.length < count; k++) {
    const a = R() * 6.2832, r = Math.sqrt(R()) * reach, x = at[0] + Math.cos(a) * r, z = at[1] + Math.sin(a) * r, d = S.shore(x, z); if (free && free(x, z)) continue; if (d < edge || S.near(x, z) < 2.3 || S.squares.some((q) => Math.hypot(x - q[0], z - q[1]) < q[2] + 1.5 * size)) continue;
    const grove = noise(x * 0.14 + 5, z * 0.14 + 2), h = S.height(x, z); if (grove < 0.42 + 0.2 * R() || h > 5.6) continue; if (A.concat(B).some((q) => Math.hypot(q[0] - x, q[2] - z) < 1.15 * size)) continue;
    (h > 1.5 || noise(x * 0.09 + 3, z * 0.09) > 0.60 - conifers ? B : A).push([x, h - 0.05, z, (1.9 + 1.5 * R()) * size, R() * 6.28]);
  }
  const m = () => real("mapLeaf", leaf, { vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  for (const [L, G] of [[A, broadleaf(1)], [B, fir()]]) { if (!L.length) continue; G.computeBoundingBox(); const H = G.boundingBox.max.y, o = new THREE.InstancedMesh(G, m(), L.length), C = new THREE.Color(), q = rng(9), own = colours && L === A; if (own) pale(G);
    L.forEach((t, i) => { const s = t[3] / H * (1); M.compose(P.set(t[0], t[1], t[2]), Q.setFromAxisAngle(Y, t[4]), Sc.set(s * (0.9 + 0.2 * q()), s, s * (0.9 + 0.2 * q()))); o.setMatrixAt(i, M); if (own) o.setColorAt(i, C.set(colours[Math.floor(q() * colours.length)]).multiplyScalar(0.8 + 0.4 * q())); else o.setColorAt(i, C.setHSL(0.23 + 0.06 * q(), 0.10 + 0.25 * q(), 0.62 + 0.25 * q())); });
    o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); engine.add(o); }
}

/** boulders on the beach and at the foot of the mountains */
export function boulders(engine, S, n = 70, seed = 5) {
  const R = rng(seed * 104729 + 3), G = new THREE.IcosahedronGeometry(1, 3), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.72 + 0.55 * fbm(x * 1.3 + z + 5, y * 1.3 + z * 0.7 + 2); p.setXYZ(i, x * k, y * k * 0.72, z * k); } G.computeVertexNormals();
  const o = new THREE.InstancedMesh(G, real("mapStone", "#a59c90", { roughness: 0.9 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); let k = 0;
  for (let t = 0; t < 4000 && k < n; t++) { const a = R() * 6.2832, r = R() * (S.R + 20), x = Math.cos(a) * r, z = Math.sin(a) * r, d = S.shore(x, z), h = S.height(x, z); if (!((d > -1.2 && d < 1.6) || h > 2.2) || S.near(x, z) < 2) continue; const s = 0.18 + 0.65 * R() * R(); M.compose(new THREE.Vector3(x, h + s * 0.15, z), Q.setFromEuler(E.set(R() * 0.5, R() * 6, R() * 0.5)), new THREE.Vector3(s, s, s * (0.8 + 0.5 * R()))); o.setMatrixAt(k++, M); }
  o.count = k; o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); engine.add(o);
}

const stoneGeo = (seed = 0) => { const G = new THREE.IcosahedronGeometry(1, 5), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.72 + 0.55 * fbm(x * 1.6 + z + 5 + seed, y * 1.6 + z * 0.7 + 2); p.setXYZ(i, x * k, y * k, z * k); } G.computeVertexNormals(); return G; };
/** one big rock in the sea */
export function rock(x, y, z, s) { const o = new THREE.Mesh(stoneGeo(3), real("mapStone", "#8f877c", { roughness: 0.9 })); o.position.set(x, y, z); o.scale.set(s, s * 0.55, s * 0.9); o.castShadow = o.receiveShadow = true; return o; }

/** the old tree in the middle: a thick trunk with roots, a crown of many small crowns */
export function oldTree() {
  const g = new THREE.Group(), R = rng(4242), bark = real("mapStone", "#6b5038", { roughness: 0.95 }), P = [], pts = [[0, 0, 0, 0.95], [0.1, 1.4, 0, 0.62], [-0.05, 3, 0.1, 0.52], [0, 4.4, 0, 0.4]]; void P;
  const limb = (A, r0, r1) => { const c = new THREE.CatmullRomCurve3(A.map((q) => new THREE.Vector3(...q))), G = new THREE.TubeGeometry(c, 24, 1, 12), p = G.attributes.position; for (let i = 0; i <= 24; i++) { const o = c.getPointAt(i / 24), w = lerp(r0, r1, i / 24); for (let j = 0; j <= 12; j++) { const k = i * 13 + j; p.setXYZ(k, o.x + (p.getX(k) - o.x) * w, o.y + (p.getY(k) - o.y) * w, o.z + (p.getZ(k) - o.z) * w); } } G.computeVertexNormals(); const m = new THREE.Mesh(G, bark); m.castShadow = m.receiveShadow = true; g.add(m); };
  limb(pts.map((q) => q.slice(0, 3)), 0.8, 0.42); for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.3; limb([[Math.cos(a) * 1.7, -0.15, Math.sin(a) * 1.7], [Math.cos(a) * 0.8, 0.22, Math.sin(a) * 0.8], [Math.cos(a) * 0.25, 1.3, Math.sin(a) * 0.25]], 0.12, 0.4); limb([[0, 2.9 + 0.2 * i, 0], [Math.cos(a) * 1.4, 4.4, Math.sin(a) * 1.4], [Math.cos(a) * 2.7, 5.3 + 0.3 * (i % 2), Math.sin(a) * 2.7]], 0.3, 0.1); }
  const G = broadleaf(1); G.computeBoundingBox(); const H = G.boundingBox.max.y, n = 64, o = new THREE.InstancedMesh(G, real("mapLeaf", "#ffffff", { vertexColors: true, roughness: 0.85 }), n), M = new THREE.Matrix4(), C = new THREE.Color();
  for (let i = 0; i < n; i++) { const y = 1 - 1.45 * (i + 0.5) / n, a = i * 2.39996, r = Math.sqrt(1 - y * y), s = (2.0 + 0.7 * R()) / H, x = Math.cos(a) * r * 3.5, z = Math.sin(a) * r * 3.5; M.compose(new THREE.Vector3(x, 5.2 + y * 2.5 - 1.2, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a * 3), new THREE.Vector3(s, s, s)); o.setMatrixAt(i, M); o.setColorAt(i, C.setHSL(0.25 + 0.04 * R(), 0.2, 0.66 + 0.2 * R())); }
  o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); g.add(o); return g;
}

/** a paved round square on which a unit's object stands */
export function square(r) {
  const n = 512, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), R = rng(17); g.fillStyle = "#8d8477"; g.fillRect(0, 0, n, n); const O = n / 2;
  for (let k = 0; k < 6; k++) { const a = O * (k / 6), b = O * ((k + 1) / 6), m = k ? Math.round(6 * k + 4) : 1; for (let i = 0; i < m; i++) { const w = 6.2832 / m, s = i * w + k * 0.4, e = 0.006 + 0.02 / (k + 1), v = 196 + 34 * R(), t = R() * 14; g.fillStyle = `rgb(${v},${v - 8 - t * 0.4},${v - 24 - t})`; g.beginPath(); g.arc(O, O, b - 2.2, s + e, s + w - e); if (k) g.arc(O, O, a + 2.2, s + w - e, s + e, true); g.closePath(); g.fill(); } }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const o = new THREE.Group(), st = real("mapStone", "#c9bda8", { roughness: 0.85 }), top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.94, 64).rotateX(-Math.PI / 2), real("mapStone", "#ffffff", { map, roughness: 0.85 })); top.position.y = 0.2; top.receiveShadow = true;
  const rim = new THREE.Mesh(new THREE.LatheGeometry([[r * 0.93, 0.19], [r * 0.93, 0.27], [r * 0.95, 0.29], [r * 1.02, 0.29], [r * 1.04, 0.26], [r * 1.05, 0.0]].reverse().map((q) => new THREE.Vector2(...q)), 72), st); rim.castShadow = rim.receiveShadow = true; o.add(top, rim); return o;
}

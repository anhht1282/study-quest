// Film "What is an echo good for?" - Science 7, topic 6.2 Reflections of sound (echo).
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, UP, arrow, showArrow, backdrop, radial, LOOKS } from "./core.js";

const TAU = Math.PI * 2, DS = { side: THREE.DoubleSide };
LOOKS.echoHull = "float n = fbm(q * 4.), f = vn(vec3(q.x * 22., q.y * 2.5, q.z * 22.)); hgt = .001 * n; vec3 lo = vec3(.42, .06, .045), up = vec3(.035, .13, .30); float w = smoothstep(.035, .05, q.y), s = smoothstep(.10, .115, q.y); tint = mix(mix(lo, vec3(.9), w), up, s) * (.86 + .28 * n); tint = mix(tint, vec3(.33, .15, .07), .5 * smoothstep(.62, .8, f) * smoothstep(.3, .6, n));";
LOOKS.echoSand = "float n = fbm(q * 1.3), f = vn(q * 26.), r = .5 + .5 * sin(q.x * 9. + 5. * fbm(q * .9)); hgt = .02 * r + .012 * f; tint = mix(vec3(.62, .60, .58), vec3(1.08, 1.04, .98), .45 * n + .35 * r + .3 * f);";
LOOKS.echoRock = "float n = fbm(q * 2.2), f = fbm(q * 9.); hgt = .06 * f + .05 * n; tint = mix(vec3(.45, .47, .44), vec3(1.15, 1.1, 1.), n * .9 + f * .5);";
LOOKS.echoConcrete = "float n = fbm(q * .8), f = fbm(q * 6.), s = vn(q * 55.); hgt = .003 * s; tint = vec3(.74 + .28 * n + .16 * f + .05 * s); float pits = smoothstep(.86, .90, vn(q * 24.)); hgt -= .006 * pits; tint *= 1. - .25 * pits;";
LOOKS.echoDolphin = "float n = fbm(q * 3.); hgt = 0.; float e = q.y - .02 - .10 * sin(q.x * 2.1 + .8) + .05 * n; tint = mix(vec3(2.3, 2.25, 2.15), vec3(1.25, 1.27, 1.3), smoothstep(-.26, -.14, e)); tint = mix(tint, vec3(.72, .76, .82), smoothstep(-.02, .14, e)); tint *= .94 + .1 * n; tint *= 1. - .75 * smoothstep(.012, .004, abs(q.y + .035 - .05 * smoothstep(1.35, 1.12, q.x))) * smoothstep(1.13, 1.18, q.x);";
LOOKS.echoFish = "vec2 c = cells(vec3(q.x * 26., q.y * 30., 0.)); float t = smoothstep(.0, .09, q.y); hgt = .002 * c.x; tint = mix(vec3(1.25), vec3(.25, .42, .48), t) * (.8 + .4 * c.x); tint *= 1. - .5 * t * smoothstep(.2, .7, sin(q.x * 60. + 9. * q.y));";
const lathe = (p, n = 64) => new THREE.LatheGeometry(p.map((a) => new THREE.Vector2(...a)), n);
const grid = (nu, nv, f) => { const pos = [], idx = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...f(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j; idx.push(q, q + nv + 1, q + nv + 2, q, q + nv + 2, q + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G; };
const tube = (pts, r, m, parent, n = 24) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 10), m, parent);
const rbox = (w, h, d, r, m, parent, x, y, z) => { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, TAU / 4); s.absarc(-a, b, r, TAU / 4, TAU / 2); s.absarc(-a, -b, r, TAU / 2, TAU * 0.75); s.absarc(a, -b, r, TAU * 0.75, TAU); const G = new THREE.ExtrudeGeometry(s, { depth: d - 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 8 }); G.translate(0, 0, 0.015 - d / 2); return mesh(G, m, parent, x, y, z); };

// ------------------------------------------------------------------ sound pulses: three thin shells growing from a source, cut off at a plane
const OUT = "#ff8a1c", BACK = "#58c4ff";
function pulse(parent, color, half) { // half: half angle of the beam
  const g = new THREE.Group(), u = { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uA: { value: 1 }, uP: { value: new THREE.Vector4(0, 0, 0, 1e6) }, uH: { value: half } }; parent.add(g);
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, vertexShader: "varying vec3 w, n, e; varying float a; void main() { a = acos(clamp(position.y, -1., 1.)); vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; vec4 v = viewMatrix * p; e = -v.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * v; }",
    fragmentShader: "uniform vec3 uC; uniform vec4 uP; uniform float uA, uH; varying vec3 w, n, e; varying float a; void main() { if (dot(uP.xyz, w) + uP.w < 0.) discard; float f = pow(1. - abs(dot(normalize(n), normalize(e))), 1.6), r = smoothstep(uH * .93, uH, a); gl_FragColor = vec4(uC, uA * (.2 + .6 * f + .8 * r)); }" });
  const cap = new THREE.SphereGeometry(1, 72, 20, 0, TAU, 0, half), s = [0, 1, 2].map(() => { const o = mesh(cap, m, g); o.castShadow = o.receiveShadow = false; o.renderOrder = 5; o.frustumCulled = false; return o; });
  return { g, u, set(at, dir, r, a = 1, plane) { g.visible = r > 0.02 && a > 0.01; g.position.copy(at); g.quaternion.setFromUnitVectors(UP, dir); u.uA.value = a; if (plane) u.uP.value.set(...plane); s.forEach((o, k) => { const q = r - k * 0.17; o.visible = q > 0.03; o.scale.setScalar(Math.max(0.001, q)); }); } };
}
/** a pulse and its echo from a flat surface: at = source, dir = towards the surface, D = distance, r = way travelled by the front */
function pair(P, at, dir, D, r, stop = 2 * D) {
  const n = dir.clone().negate(), w = at.clone().addScaledVector(dir, D), pl = [n.x, n.y, n.z, -n.dot(w)], end = 1 - lin(r, stop, stop + 0.55);
  P[0].set(at, dir, r, r < D + 0.9 ? 1 : 0, pl); P[1].set(at.clone().addScaledVector(dir, 2 * D), n, r > D ? r : 0, end, pl);
}

// ------------------------------------------------------------------ the sea
const sea = {}, D1 = 4.2, SHELF = 1.9, DEEP = 4.5;
const bump = (x, z) => 0.13 * Math.sin(x * 0.9 + z * 0.7) + 0.09 * Math.sin(x * 2.1 - z * 1.3 + 1) + 0.05 * Math.sin(x * 4.3 + z * 3.1);
const bedA = (x, z) => -D1 + bump(x, z) * Math.min(1, 0.25 + 0.3 * Math.abs(x)) + 0.05 * Math.max(0, -z - 2), bedB = (x, z) => -lerp(SHELF, DEEP, seg(x + 0.15 * Math.sin(z * 1.3), -1.0, 1.5)) + bump(x, z) * 0.45;
function terrain(f, seed, g) {
  const o = new THREE.Group(); g.add(o); const sand = real("echoSand", "#a98f63", { roughness: 0.95 }), rock = real("echoRock", "#5e6660", { roughness: 0.9 }), R = rng(seed);
  mesh(grid(190, 46, (u, v) => { const x = -17 + 34 * u, z = 2.6 - 12.6 * v; return [x, f(x, z), z]; }), sand, o).castShadow = false; const cut = mesh(grid(190, 14, (u, v) => { const x = -17 + 34 * u, y = f(x, 2.6); return [x, y - v * 5, 2.6 + 0.05 * Math.sin(v * 30 + x)]; }), real("echoRock", "#7a6547", { roughness: 1, side: THREE.DoubleSide }), o); cut.castShadow = cut.receiveShadow = false;
  for (let k = 0; k < 26; k++) { const x = (R() - 0.5) * 24, z = -8 + R() * 9.6, r = 0.12 + R() * R() * 0.75; if (Math.abs(x) < 1.4 && z > -1.6) continue; const G = new THREE.IcosahedronGeometry(r, 3), p = G.attributes.position, a = R() * 9; for (let i = 0; i < p.count; i++) { const q = V(p.getX(i), p.getY(i), p.getZ(i)), n = q.clone().divideScalar(r), s = 1 + 0.22 * Math.sin(n.x * 3 + a) * Math.cos(n.y * 2.7 + a) + 0.12 * Math.sin(n.z * 6 + a * 2); p.setXYZ(i, q.x * s * 1.3, q.y * s * 0.75, q.z * s); } G.computeVertexNormals(); mesh(G, rock, o, x, f(x, z) + r * 0.2, z).rotation.y = a; }
  const weed = std("#4d6b2c", { side: THREE.DoubleSide, roughness: 0.7 }); for (let k = 0; k < 34; k++) { const c = k % 5, x = [-5.4, 5.7, -3.1, 6.3, 2.7][c] + (R() - 0.5) * 0.9, z = [-2, -1.4, 0.7, -3, 1.3][c] + (R() - 0.5) * 0.7, h = 0.5 + R() * 0.9, a = R() * 6; const y = f(x, z); mesh(grid(12, 1, (u, v) => { const w = (v - 0.5) * 0.09 * (1 - u * u * 0.8), b = 0.16 * u * Math.sin(u * 5 + a); return [x + b + w * Math.cos(a), y - 0.05 + u * h, z + b * 0.5 + w * Math.sin(a)]; }), weed, o); }
  return o;
}
function boat(parent) {
  const g = new THREE.Group(); parent.add(g); const white = std("#eef0ec", { roughness: 0.45 }), steel = std("#c4cacd", { metalness: 0.8, roughness: 0.35 }), dark = std("#121b22", { roughness: 0.12, metalness: 0.3 }), orange = std("#f2641c", { roughness: 0.5 }), rub = std("#1a1a1b", { roughness: 0.9 });
  const beam = (s) => 0.66 * (s < 0.55 ? 1 - 0.16 * Math.pow(1 - s / 0.55, 2) : Math.pow(Math.max(0, 1 - Math.pow((s - 0.55) / 0.45, 2.3)), 0.75)), sheer = (s) => 0.46 + 0.5 * Math.pow(s, 2.6), X = (s, u) => -1.95 + 3.5 * s + 0.6 * u * Math.pow(s, 4);
  const side = (k) => grid(60, 22, (s, u) => [X(s, u), lerp(-0.46 + 0.3 * Math.pow(s, 7), sheer(s), u), k * beam(s) * Math.pow(u, lerp(0.34, 0.95, s * s * s))]), hull = real("echoHull", "#ffffff", { roughness: 0.4, clearcoat: 0.4, side: THREE.DoubleSide }); mesh(side(1), hull, g); mesh(side(-1), hull, g);
  mesh(grid(1, 14, (v, u) => { const y = lerp(-0.46, sheer(0), u), z = beam(0) * Math.pow(u, 0.34); return [-1.95, y, lerp(-z, z, v)]; }), hull, g);
  mesh(grid(50, 1, (s, v) => [X(s, 0.84), sheer(s) - 0.14, (v - 0.5) * 2 * beam(s) * 0.985]), real("wood", "#94714b", DS), g);
  for (const k of [1, -1]) tube([...Array(16)].map((_, i) => { const s = i / 15; return [X(s, 1), sheer(s) + 0.01, k * beam(s)]; }), 0.028, white, g, 80);
  rbox(1.05, 0.72, 0.84, 0.05, white, g, 0.15, 0.78, 0); rbox(1.22, 0.07, 0.98, 0.03, std("#27507e", { roughness: 0.5 }), g, 0.18, 1.18, 0); rbox(0.5, 0.36, 0.72, 0.04, white, g, -0.55, 0.6, 0);
  for (const z of [1, -1]) for (let k = 0; k < 3; k++) rbox(0.25, 0.26, 0.02, 0.03, dark, g, -0.17 + k * 0.32, 0.94, z * 0.43); for (let k = 0; k < 3; k++) { const w = rbox(0.22, 0.26, 0.02, 0.03, dark, g, 0.685, 0.94, (k - 1) * 0.26); w.rotation.y = TAU / 4; }
  for (const z of [1, -1]) { const r = mesh(new THREE.TorusGeometry(0.1, 0.034, 12, 32), orange, g, -0.55, 0.62, z * 0.385); r.scale.z = 0.7; }
  tube([[0.1, 1.2, 0], [0.1, 2.15, 0]], 0.028, white, g); tube([[-0.12, 1.75, 0], [0.32, 1.75, 0]], 0.014, white, g); tube([[0.25, 1.2, 0.3], [0.25, 2.0, 0.3]], 0.008, white, g); mesh(cyl(0.09, 0.1, 0.09, 24), white, g, 0.45, 1.26, 0); sea.radar = sea.radar || []; const ra = rbox(0.62, 0.05, 0.07, 0.02, white, g, 0.45, 1.34, 0); sea.radar.push(ra); mesh(sphere(0.035, 14, 10), std("#ff4a30", { emissive: "#ff2a10", emissiveIntensity: 1 }), g, 0.1, 2.18, 0);
  for (const z of [0.42, -0.42]) { tube([[-1.75, 0.35, z], [-1.7, 1.3, z * 0.8]], 0.035, orange, g); } tube([[-1.7, 1.3, -0.36], [-1.7, 1.3, 0.36]], 0.035, orange, g); tube([[-1.7, 1.3, 0], [-0.8, 1.0, 0], [0.1, 2.0, 0]].map((p, k) => (k === 1 ? [-0.85, 1.58, 0] : p)), 0.008, steel, g);
  const dr = mesh(cyl(0.15, 0.15, 0.5, 28), std("#2f8a6b", { roughness: 0.8 }), g, -1.2, 0.52, 0); dr.rotation.x = TAU / 4; for (const z of [0.27, -0.27]) mesh(cyl(0.22, 0.22, 0.03, 28), steel, g, -1.2, 0.52, z).rotation.x = TAU / 4;
  for (const k of [1, -1]) { const at = (s, h) => [X(s, 1), sheer(s) + h, k * beam(s) * 0.97], S = [0.68, 0.76, 0.84, 0.92, 0.98]; for (const h of [0.14, 0.28]) tube(S.map((s) => at(s, h)), 0.01, steel, g, 30); S.forEach((s) => tube([at(s, 0), at(s, 0.28)], 0.01, steel, g, 2)); }
  for (const s of [0.2, 0.42, 0.62]) { const t = mesh(new THREE.TorusGeometry(0.11, 0.045, 12, 28), rub, g, X(s, 0.8), 0.24, beam(s) + 0.03); t.scale.z = 0.8; } mesh(cyl(0.09, 0.07, 0.07, 24), std("#30363b", { metalness: 0.6, roughness: 0.4 }), g, 0, -0.47, 0); return g;
}
const swell = (x, z, t) => 0.045 * Math.sin(x * 1.5 + t * 1.3 + z * 0.5) + 0.03 * Math.sin(x * 3.1 - t * 1.7 + z * 2.1) + 0.02 * Math.sin(z * 4.3 + t * 2.2 + x);
function buildSea(scene) {
  const g = sea.g = new THREE.Group(); scene.add(g); const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 1024; const c = cv.getContext("2d"), l = c.createLinearGradient(0, 0, 0, 1024);
  [[0, "#6fa9d8"], [0.3, "#a9d0ea"], [0.485, "#e6f1f3"], [0.5, "#dcecef"], [0.501, "#3aa3b5"], [0.6, "#1d7a9c"], [0.75, "#0e4c70"], [1, "#062a45"]].forEach((s) => l.addColorStop(...s)); c.fillStyle = l; c.fillRect(0, 0, 1024, 1024); const R = rng(4); c.filter = "blur(14px)";
  for (let k = 0; k < 46; k++) { const x = R() * 1024, y = 250 + R() * 170, w = 30 + R() * 80; c.fillStyle = "rgba(255,255,255,.13)"; c.beginPath(); c.ellipse(x, y, w, w * 0.22, 0, 0, 7); c.fill(); } for (let k = 0; k < 15; k++) { const x = R() * 1024, w = 14 + R() * 34; c.fillStyle = "rgba(170,235,240,.10)"; c.beginPath(); c.moveTo(x, 512); c.lineTo(x + w, 512); c.lineTo(x + w - 90, 900); c.lineTo(x - 120, 900); c.fill(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const bk = mesh(new THREE.PlaneGeometry(56, 36), new THREE.MeshBasicMaterial({ map: tx, fog: false, toneMapped: false }), g, 0, 0, -10); bk.castShadow = bk.receiveShadow = false;
  sea.top = mesh(new THREE.PlaneGeometry(34, 12.6, 200, 44), new THREE.MeshPhysicalMaterial({ color: "#1f7f9b", emissive: "#1c7f96", emissiveIntensity: 0.35, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }), g); sea.top.castShadow = false; sea.top.receiveShadow = false; sea.top.renderOrder = 4; sea.top.frustumCulled = false; const p = sea.top.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k), 0, -p.getY(k) - 3.7);
  sea.front = mesh(grid(200, 1, (u, v) => [-17 + 34 * u, -9 * v, 2.62]), new THREE.MeshBasicMaterial({ color: "#1b86a8", transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), g); sea.front.castShadow = sea.front.receiveShadow = false; sea.front.renderOrder = 7;
  sea.bedA = terrain(bedA, 7, g); sea.bedB = terrain(bedB, 21, g); sea.b1 = boat(g); sea.b2 = boat(g); sea.P = [pulse(g, OUT, 0.42), pulse(g, BACK, 0.27)]; sea.Q = [pulse(g, OUT, 0.42), pulse(g, BACK, 0.27)];
  // the read-out of the echo sounder
  const d = sea.dev = new THREE.Group(); g.add(d); d.position.set(3.0, 1.25, 0.6); rbox(2.0, 1.0, 0.24, 0.1, std("#24292e", { roughness: 0.5 }), d, 0, 0, 0); const cs = document.createElement("canvas"); cs.width = 512; cs.height = 240; sea.cx = cs.getContext("2d"); sea.tx = new THREE.CanvasTexture(cs); sea.tx.colorSpace = THREE.SRGBColorSpace; mesh(new THREE.PlaneGeometry(1.72, 0.8), new THREE.MeshBasicMaterial({ map: sea.tx, toneMapped: false }), d, 0, 0, 0.125); tube([[-1, -0.2, 0], [-1.4, -0.5, -0.2], [-2.0, -0.3, -0.4], [-2.5, 0.0, -0.5]], 0.03, std("#1a1c1f"), d);
  sea.len = arrow(V(-0.95, -0.5, 0.5), V(-0.95, -D1 + 0.12, 0.5), "#ffd43b"); g.add(sea.len);
}
function posSea(t, { two = false, r1 = 0, r2 = 0, x1 = 0, x2 = 0, dev = -1, len = 0, boats = true, bed = "A" }) {
  const p = sea.top.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, swell(p.getX(k), p.getZ(k), t)); p.needsUpdate = true; sea.top.geometry.computeVertexNormals(); const f = sea.front.geometry.attributes.position; for (let k = 0; k < f.count; k += 2) f.setY(k, swell(f.getX(k), 2.6, t)); f.needsUpdate = true;
  [[sea.b1, x1, boats], [sea.b2, x2, two]].forEach(([b, x, on]) => { b.visible = on; b.position.set(x, 0.02 + swell(x, 0, t), 0); b.rotation.set(0.025 * Math.sin(t * 1.1 + x), 0, 0.018 * Math.sin(t * 1.4 + x)); }); sea.radar.forEach((r) => { r.rotation.y = t * 1.5; });
  sea.bedA.visible = bed === "A"; sea.bedB.visible = bed === "B"; const S = 0.52, dn = V(0, -1, 0), d1 = bed === "A" ? D1 : SHELF; pair(sea.P, V(x1, -S, 0), dn, d1 - S - 0.04, r1); pair(sea.Q, V(x2, -S, 0), dn, DEEP - S - 0.04, two ? r2 : 0);
  sea.dev.visible = dev >= 0; showArrow(sea.len, len); if (len > 0.01) sea.len.scale.set(1, len, 1);
  if (dev >= 0) { const c = sea.cx, s = dev.toFixed(2) + " s"; c.fillStyle = "#07251f"; c.fillRect(0, 0, 512, 240); c.font = "bold 150px ui-monospace, Consolas, monospace"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#7dffc8"; c.fillText(s, 256, 128); sea.tx.needsUpdate = true; }
}

// ------------------------------------------------------------------ dolphin and fish
const dol = {}, SNOUT = V(0.98, 0.1, 0), FISH = V(4.6, 0.1, 0);
function buildDolphin(scene) {
  const g = dol.g = new THREE.Group(); sea.g.add(g); const m = real("echoDolphin", "#7d8b98", { roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.2, side: THREE.DoubleSide }); dol.parts = [];
  const add = (G) => { const o = mesh(G, m, g); o.frustumCulled = false; o.userData.b = Float32Array.from(G.attributes.position.array); dol.parts.push(o); };
  // body: nose at x = 1.5, tail at x = -1.7; [x, half height, half width, centre y]
  const T = [[1.5, 0.001, 0.001, -0.045], [1.48, 0.035, 0.045, -0.04], [1.36, 0.055, 0.065, -0.035], [1.18, 0.075, 0.085, -0.03], [1.1, 0.12, 0.12, 0.0], [1.0, 0.205, 0.175, 0.03], [0.82, 0.27, 0.235, 0.03], [0.5, 0.335, 0.3, 0.01], [0.1, 0.375, 0.335, 0], [-0.35, 0.33, 0.29, 0.01], [-0.8, 0.225, 0.17, 0.03], [-1.2, 0.125, 0.075, 0.03], [-1.5, 0.07, 0.035, 0.02], [-1.68, 0.03, 0.03, 0.02]];
  const cur = [1, 2, 3].map((k) => new THREE.CatmullRomCurve3(T.map((r) => V(r[0], r[k], 0)), false, "centripetal")); add(grid(90, 40, (u, v) => { const a = v * TAU, h = cur[0].getPoint(u), w = cur[1].getPoint(u), c = cur[2].getPoint(u); return [h.x, c.y + Math.max(0.001, h.y) * Math.cos(a), Math.max(0.001, w.y) * Math.sin(a)]; }));
  // a fin: root along x, sweep back; lens-shaped section
  const fin = (at, dir, thick, chord, span, sweep, tip) => grid(20, 24, (u, v) => { const a = v * TAU, c = chord * (1 - u) ** 0.55 * lerp(1, tip, u) * 0.5, x = at.x - sweep * Math.pow(u, 1.5) + c * Math.cos(a), t = thick * (1 - u * 0.85) * Math.sin(a) * (0.6 + 0.4 * Math.cos(a)); const n = V(0, -dir.z, dir.y); return [x, at.y + dir.y * span * u + n.y * t, at.z + dir.z * span * u + n.z * t]; });
  add(fin(V(-0.12, 0.33, 0), V(0, 1, 0), 0.045, 0.56, 0.42, 0.42, 0.5)); for (const s of [1, -1]) { add(fin(V(0.52, -0.17, s * 0.24), V(0, -0.62, s * 0.78).normalize(), 0.035, 0.34, 0.6, 0.38, 0.7)); add(fin(V(-1.6, 0.02, 0), V(0, 0.03, s).normalize(), 0.03, 0.42, 0.52, 0.34, 0.45)); }
  for (const s of [1, -1]) { const e = mesh(sphere(0.026, 18, 14), std("#0a0c0e", { roughness: 0.08 }), g, 0.98, 0.0, s * 0.172); e.castShadow = false; }
  // a small silver fish, 0.5 long
  const F = grid(40, 20, (u, v) => { const a = v * TAU, x = 0.25 - 0.42 * u, h = 0.075 * Math.pow(Math.sin(Math.PI * Math.pow(u * 0.93 + 0.0, 0.62)), 0.8) + 0.006; return [x, h * Math.cos(a), h * 0.42 * Math.sin(a)]; }), tail = grid(8, 8, (u, v) => { const k = (v - 0.5) * 2; return [-0.16 - 0.12 * u * (0.55 + 0.45 * Math.abs(k)), k * lerp(0.012, 0.085, u), 0]; }), dors = grid(8, 4, (u, v) => [0.05 - 0.13 * u - 0.03 * v, 0.06 + 0.045 * v * (1 - u), 0]);
  const fm = real("echoFish", "#b9c9d2", { roughness: 0.22, metalness: 0.55, side: THREE.DoubleSide }), R = rng(9); dol.f = [...Array(9)].map((_, k) => { const f = new THREE.Group(); g.parent.add(f); mesh(F, fm, f); mesh(tail, fm, f); mesh(dors, fm, f); for (const s of [1, -1]) { mesh(sphere(0.012, 12, 8), std("#fff"), f, 0.2, 0.012, s * 0.019); mesh(sphere(0.008, 10, 8), std("#050505", { roughness: 0.1 }), f, 0.202, 0.012, s * 0.026); } f.userData = { o: k ? V((R() - 0.2) * 1.2, (R() - 0.5) * 1.1, (R() - 0.5) * 0.9) : V(0, 0, 0), a: R() * 6 }; f.scale.setScalar(k ? 0.95 + 0.4 * R() : 1.35); return f; });
  dol.P = [pulse(sea.g, OUT, 0.24), pulse(sea.g, BACK, 0.55)];
}
const YD = -3.0;
function poseDolphin(t, on, r) { // r: way of the click; the echo starts at the fish
  dol.g.visible = on; dol.f.forEach((f) => { f.visible = on; }); const D = FISH.x - SNOUT.x; if (!on) { dol.P.forEach((p) => p.set(SNOUT, UP, 0, 0)); return; }
  dol.g.position.set(-1.3, YD + 0.06 * Math.sin(t * 1.5), 0); dol.parts.forEach((o) => { const p = o.geometry.attributes.position, b = o.userData.b; for (let k = 0; k < p.count; k++) { const x = b[k * 3], u = clamp((0.6 - x) / 2.3), d = 0.2 * u * u * Math.sin(t * 3 - u * 1.8); p.setXYZ(k, x, b[k * 3 + 1] + d, b[k * 3 + 2]); } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
  const base = V(-1.3, YD, 0); dol.f.forEach((f) => { const u = f.userData; f.position.copy(base).add(FISH).add(u.o); f.position.x += 0.05 * Math.sin(t * 0.9 + u.a); f.position.y += 0.03 * Math.sin(t * 1.3 + u.a); f.rotation.y = 0.16 * Math.sin(t * 5 + u.a) + 0.1; });
  const R0 = clamp((D + 0.7 - r) / 0.5), back = r - D + 0.25; dol.P[0].set(base.clone().add(SNOUT), V(1, 0, 0), r, R0, [0, 0, 0, 1]); dol.P[1].set(base.clone().add(FISH).add(V(-0.05, 0, 0)), V(-1, 0, 0), r > D ? back : 0, 1 - lin(back, D, D + 0.45), [0, 0, 0, 1]);
}

// ------------------------------------------------------------------ megaphone and wall
const wall = {}, WX = 3.1, MX = -2.0, MY = 2.0;
function buildWall(scene) {
  const g = wall.g = new THREE.Group(); scene.add(g); const con = real("echoConcrete", "#b3b0a8", { roughness: 0.9 }), white = std("#f1f1ee", { roughness: 0.35 }), red = std("#c22a22", { roughness: 0.35 }), dark = std("#212427", { roughness: 0.55 }), steel = std("#8d959b", { metalness: 0.8, roughness: 0.35 });
  mesh(new THREE.BoxGeometry(0.5, 7, 9), con, g, WX + 0.25, 2.9, -0.8); mesh(new THREE.BoxGeometry(18, 0.3, 11), real("echoConcrete", "#7c7a74", { roughness: 0.95 }), g, -3, -0.15, 0); for (const y of [1.2, 3.4, 5.4]) for (const z of [-4, -2.2, -0.4, 1.4, 3.0]) { const h = mesh(cyl(0.05, 0.05, 0.02, 20), std("#4c4a46", { roughness: 1 }), g, WX - 0.004, y, z); h.rotation.z = TAU / 4; h.castShadow = false; } for (const y of [2.3, 4.4]) mesh(new THREE.BoxGeometry(0.012, 0.02, 9), std("#5e5b55", { roughness: 1 }), g, WX, y, -0.8); for (const z of [-3.1, 0.5]) mesh(new THREE.BoxGeometry(0.012, 7, 0.02), std("#5e5b55", { roughness: 1 }), g, WX, 2.9, z);
  const m = wall.m = new THREE.Group(); g.add(m); m.position.set(MX, MY, 0); const h = new THREE.Group(); m.add(h); h.rotation.z = -TAU / 4;   // the axis of the horn is +y inside h
  mesh(lathe([[0.17, -0.95], [0.2, -0.5], [0.28, -0.2], [0.42, 0.02], [0.62, 0.16], [0.72, 0.2], [0.73, 0.23], [0.7, 0.23], [0.6, 0.2], [0.4, 0.06], [0.25, -0.18], [0.16, -0.5], [0.13, -0.85]], 80), Object.assign(white, DS), h); mesh(new THREE.TorusGeometry(0.72, 0.03, 12, 80), dark, h, 0, 0.215, 0).rotation.x = TAU / 4;
  mesh(lathe([[0.001, -0.62], [0.11, -0.6], [0.13, -0.45], [0.09, -0.3], [0.001, -0.27]], 40), dark, h); mesh(lathe([[0.001, -1.32], [0.2, -1.32], [0.23, -1.28], [0.23, -0.96], [0.2, -0.92], [0.17, -0.9]], 48), red, h); mesh(lathe([[0.001, -1.42], [0.13, -1.42], [0.14, -1.32]], 40), dark, h);
  rbox(0.2, 0.62, 0.17, 0.06, dark, m, -0.98, -0.5, 0).rotation.z = -0.2; rbox(0.06, 0.16, 0.08, 0.02, red, m, -0.84, -0.36, 0); tube([[-1.1, 0.22, 0], [-1.05, 0.36, 0], [-0.6, 0.36, 0], [-0.52, 0.2, 0]], 0.03, dark, m);
  mesh(cyl(0.05, 0.05, 0.4, 20), steel, g, MX - 1.04, MY - 0.95, 0); mesh(cyl(0.035, 0.035, 0.7, 20), steel, g, MX - 1.04, MY - 1.3, 0); for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + 0.4, x = MX - 1.04, y = MY - 1.05; tube([[x, y, 0], [x + 0.62 * Math.cos(a), 0.04, 0.62 * Math.sin(a)]], 0.032, dark, g, 2); mesh(sphere(0.05, 14, 10), dark, g, x + 0.62 * Math.cos(a), 0.05, 0.62 * Math.sin(a)); }
  wall.P = [pulse(g, OUT, 0.5), pulse(g, BACK, 0.36)];
}

export default {
  id: "echo", title: { en: "How do boats use an echo?", vi: "Tàu dùng tiếng vang như thế nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "How deep is the sea? Nobody dives down, so how does the boat know?", vi: "Biển sâu bao nhiêu? Không ai lặn xuống đo cả. Con tàu làm thế nào?", caps: [[0.8, 8, "How can a boat measure the <b>depth</b>?"]], cam: [[0, [5.2, 2.2, 7.4], [0, 0.6, 0]], [4, [3.0, 1.6, 9.2], [0, 0.4, 0]], [8, [0.6, 0.4, 15.4], [0, -1.3, 0]]] },
    { name: "Reflection", dur: 13, en: "Sound waves bounce off a large, smooth, flat wall, like a ball. The reflected sound is an echo. These waves are only a model.", vi: "Sóng âm gặp bức tường lớn, nhẵn và phẳng thì bị phản xạ trở lại, giống quả bóng nảy lại. Âm phản xạ gọi là tiếng vang. Các mặt sóng chỉ là mô hình.", stack: true, caps: [[0.8, 13, "Sound <b class='hi'>reflects</b> off a flat wall."], [7.0, 13, "This is an <b class='lo'>echo</b>."]], cam: [[0, [-3.4, 3.2, 9.6], [-0.3, 1.5, 0]], [5, [-1.6, 2.9, 9.8], [0.1, 1.5, 0]], [13, [0.6, 2.9, 10.2], [0, 1.5, 0]]] },
    { name: "Down and back", dur: 13, en: "Sound leaves the bottom of the boat and reflects off the seabed. Then the echo travels back up to the boat.", vi: "Âm đi từ đáy tàu xuống, phản xạ ở đáy biển, rồi tiếng vang quay về tàu.", stack: true, caps: [[0.8, 13, "Sound goes down and <b class='hi'>reflects</b>."], [6.4, 13, "The <b class='lo'>echo</b> comes back up."]], cam: [[0, [3.6, 1.0, 10.0], [0, 0.0, 0]], [3.4, [2.6, 0.0, 13.6], [0, -1.0, 0]], [7, [1.0, -0.3, 15.2], [0, -1.3, 0]], [13, [-1.6, 0.0, 15.2], [0, -1.3, 0]]] },
    { name: "Depth", dur: 14, en: "There and back takes 0.6 seconds, so we halve it. Sound travels 1500 metres a second in water. This isn’t to scale.", vi: "0.6 giây là thời gian cả đi lẫn về, nên phải chia đôi. Trong nước, âm đi 1500 m mỗi giây. Hình không theo tỉ lệ thật.", stack: true, caps: [[7.8, 14, "Down only: <b>0.3 s</b>"], [9.6, 14, "1500 m/s × 0.3 s = <b class='big'>450 m</b>"], [0.8, 7.4, "There and back: <b>0.6 s</b>"]], cam: [[0, [0.8, 0.0, 16.8], [0.7, -1.65, 0]], [14, [2.0, 0.0, 16.6], [0.6, -1.65, 0]]] },
    { name: "Dolphin", dur: 12, en: "The dolphin makes clicking sounds. The echo from a fish comes back and tells the dolphin where the fish is.", vi: "Cá heo phát ra tiếng lách cách. Tiếng vang dội lại từ con cá cho biết cá ở đâu.", stack: true, caps: [[0.8, 12, "A dolphin sends <b class='hi'>sound</b>."], [5.2, 12, "The <b class='lo'>echo</b> shows where fish are."]], cam: [[0, [-3.4, -2.2, 7.6], [-1.4, -2.95, 0]], [4.4, [-0.4, -2.3, 9.2], [0.4, -2.9, 0]], [12, [1.8, -2.2, 9.2], [0.5, -2.9, 0]]] },
    { name: "Quiz", dur: 14, en: "Both boats send out a sound at the same time. Which boat hears its echo later?", ans: "The right boat! Deeper water takes longer.", vi: "Hai tàu phát âm cùng một lúc. Tàu nào nhận được tiếng vang muộn hơn?", stack: true, cutAtAnswer: false, quiz: [4, 10], caps: [[0.6, 10, "Left or right boat:"], [2.0, 10, "whose echo comes back <b>later</b>?"], [10.5, 14, "<b class='big'>Right!</b> Deeper water, longer time."]], cam: [[0, [-1.2, 0.2, 15.6], [0, -1.35, 0]], [10, [1.0, 0.2, 15.6], [0, -1.35, 0]], [14, [1.4, 0.2, 15.4], [0.1, -1.35, 0]]] }
  ],
  async build(S) {
    const { scene } = S; buildSea(scene); buildDolphin(scene); buildWall(scene); const bg = backdrop((g) => radial(g, 480, 200, 640, [[0, "#c9d6dd"], [0.5, "#93a7b3"], [1, "#51636f"]])), fog = new THREE.Fog("#1a6d8c", 15, 42); Object.assign(S.key.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7 }); S.key.shadow.camera.updateProjectionMatrix();
    return function frame(k, t, time) {
      const w = k === 1, sp = 1.35, go = (a, v = sp) => Math.max(0, (t - a) * v); sea.g.visible = !w; wall.g.visible = w; scene.background = bg; scene.fog = w ? null : fog; S.key.position.set(w ? -5 : 4, 9, w ? 8 : 7); S.rim.intensity = w ? 0.8 : 1.6; S.hemi.intensity = w ? 0.6 : 0.9; S.fill.intensity = w ? 0.4 : 0.9;
      if (w) { const D = WX - MX - 0.1, r = go(1.8, 1.05); pair(wall.P, V(MX + 0.1, MY, 0), V(1, 0, 0), D, r, 2 * D); const s = r > 0 && r < 0.9 ? 0.012 * Math.sin(t * 60) : 0; wall.m.position.x = MX + s; return; }
      const L = D1 - 0.56, o = {}; let click = 0;
      if (k === 2) o.r1 = go(2.2, L / 3.6); else if (k === 3) { o.r1 = go(1.0, L / 3); o.dev = 0.6 * lin(t, 1.0, 7.0); o.len = seg(t, 8.0, 9.4); if (t > 7.6) o.r1 = 0; } else if (k === 4) { o.boats = false; click = go(1.6, 1.15); }
      else if (k === 5) { let a = t < 10 ? (go(1.2, 0.6) % 1.8) : go(10.3, 3.2); if (t < 10 && a > 1.2) a = 0; o.bed = "B"; o.two = true; o.x1 = -3.4; o.x2 = 3.2; o.r1 = o.r2 = a; }
      posSea(time, o); if (k === 5 && t < 10) [sea.P, sea.Q].forEach((p) => { p[0].u.uA.value = 1 - lin(o.r1, 0.7, 1.2); }); poseDolphin(time, k === 4, click);
    };
  }
};

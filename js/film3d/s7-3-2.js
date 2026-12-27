// Film "How did a cloud become planets?" - Science 7, topic 3.2 Formation of the Solar System.
// planet(name, r) and RAMP (real-looking Mercury ... Neptune) are also used by s7-3-3.js.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, mesh, sphere, real, LOOKS } from "./core.js";
import { SKYNOISE, makeSun, makeStars } from "./eclipse.js";

import { forceArrow } from "./s8-3-4.js";
import { tagText } from "./s8-6-1.js";
import { canvasTex } from "./s8-5-1.js";

LOOKS.s732_dust = `float f = fbm(q * 9.), s = vn(q * 46.); hgt = .016 * f + .004 * s; tint = vec3(.50 + .62 * f + .16 * s) * vec3(1.04, 1., .95);`;
LOOKS.s732_snow = `float f = fbm(q * 2.2), s = vn(q * 42.); hgt = .035 * f + .006 * s; tint = mix(vec3(.80, .88, .98), vec3(1.02, 1.01, 1.), .35 + .9 * f) * (.95 + .07 * s);`;

// ------------------------------------------------------------------ the planets: one shader, a colour ramp for each
const VERT = `varying vec3 vO, vW, vN; void main() { vO = normalize(position); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
const flat = (o) => { o.castShadow = o.receiveShadow = false; return o; };
// band: stripes along the latitude (else the ramp follows the height of the noise), w: how wavy, f: size of the pattern, rim: colour of the air
export const RAMP = {
  mercury: { c: ["#4c4642", "#6d655e", "#8b8279", "#a69b8f", "#c6bcae"], f: 4 },
  venus: { c: ["#c79a5c", "#dcb878", "#ecd19a", "#e2bd82", "#f3e0b4", "#d3a868"], f: 2.2, band: 1, w: 0.22, rim: "#e8c98c" },
  earth: { c: ["#0c2a5e", "#123f7d", "#17508e", "#3f6b3a", "#7d7a45", "#e6ebee", "#f4f7f8"], f: 2.6, cap: 0.93, rim: "#5a9cf0" },
  mars: { c: ["#5a2a1a", "#8c4325", "#b75f34", "#c9764a", "#dc9a6c"], f: 2.8, cap: 0.95, rim: "#c98a66" },
  jupiter: { c: ["#8f8478", "#b3a48f", "#cdbb9f", "#a9794f", "#e6d8bf", "#9c6238", "#c08a5a", "#f0e6d2", "#ead9bb", "#a5653a", "#c69b70", "#e2d1b4", "#b09a80", "#857a70"], f: 2, band: 1, w: 0.07, spot: 1, rim: "#c9b394" },
  saturn: { c: ["#8c7a56", "#b39c6c", "#d3bd8a", "#e4d2a2", "#d9c08a", "#efe0b6", "#e2cd98", "#cdb27c", "#b79c6a", "#93805a"], f: 2, band: 1, w: 0.03, rim: "#dcc896" },
  uranus: { c: ["#8fc7d0", "#a4d8de", "#b2e2e6", "#a9dce2", "#97ced8"], f: 1.6, band: 1, w: 0.03, rim: "#b8eef2" },
  neptune: { c: ["#24449c", "#2f58b8", "#3c6bd0", "#2c52b0", "#4a7ddc", "#28489f"], f: 1.8, band: 1, w: 0.08, rim: "#6c9cf4" }
};
const ramp = (list) => { const t = canvasTex(4, 256, (g) => { const l = g.createLinearGradient(0, 256, 0, 0); list.forEach((c, i) => l.addColorStop(i / (list.length - 1), c)); g.fillStyle = l; g.fillRect(0, 0, 4, 256); }); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
const RINGS = [[0, 0], [0.02, 0.25], [0.2, 0.35], [0.22, 0.75], [0.35, 0.95], [0.55, 0.98], [0.625, 0.9], [0.635, 0.05], [0.69, 0.06], [0.7, 0.7], [0.9, 0.62], [0.91, 0.2], [0.925, 0.6], [0.985, 0.5], [1, 0]];
/** a planet lit from u.uSun. Returns { g, ball (turn it for its spin), u }; name = a key of RAMP; Saturn has its rings */
export function planet(name, r = 1, detail = 64) {
  const d = RAMP[name], u = { uRamp: { value: ramp(d.c) }, uSun: { value: V(0, 0, 0) }, uF: { value: d.f }, uBand: { value: d.band || 0 }, uW: { value: d.w || 0 }, uSpot: { value: d.spot || 0 }, uCap: { value: d.cap || 2 }, uRim: { value: new THREE.Color(d.rim || "#000") }, uAmb: { value: 0.02 }, uB: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN; uniform sampler2D uRamp; uniform vec3 uSun, uRim; uniform float uF, uBand, uW, uSpot, uCap, uAmb, uB;` + SKYNOISE + `
    void main() { vec3 o = normalize(vO), N = normalize(vN), L = normalize(uSun - vW), lo = normalize(transpose(mat3(modelMatrix)) * L); float n = 0., m = 0., e = 0.; vec3 st = uBand > .5 ? vec3(1., 5., 1.) : vec3(1.);
      for (int j = 0; j < 3; j++) { float v = fbm(o * uF * st * (j == 0 ? 1. : 3.7) + (j == 2 ? lo * .06 : vec3(0.)) + 3.1); if (j == 0) n = v; else if (j == 1) m = v; else e = v; }
      float x = uBand > .5 ? asin(o.y) / 3.14159 + .5 + uW * (n - .5) + .45 * uW * (m - .5) : clamp((mix(n, m, .4) - .49) * 2.6 + .5, 0., 1.);
      vec3 c = texture2D(uRamp, vec2(.5, clamp(x, .01, .99))).rgb * (.86 + .28 * m);
      vec2 sp = vec2(atan(o.z, o.x) - 1.2, asin(o.y) + .38) / vec2(.30, .13); float k = length(sp); c = mix(c, vec3(.52, .15, .07) * (.8 + .5 * m), uSpot * smoothstep(1., .72, k)); c = mix(c, vec3(.80, .72, .58), uSpot * .6 * exp(-pow((k - 1.12) * 7., 2.)));
      c = mix(c, vec3(.86, .89, .92), smoothstep(uCap - .02, uCap + .02, abs(o.y) + (m - .5) * .06)); if (uBand < .5) c *= clamp(1. + 3.4 * (m - e), .5, 1.6);
      float nl = dot(N, L), f = 1. - max(0., dot(N, normalize(cameraPosition - vW))); c = mix(c, uRim, .55 * pow(f, 3.));
      gl_FragColor = vec4(c * (smoothstep(-.06, .25, nl) * max(nl, 0.) * 2.7 * uB + uAmb), 1.);` + END + `}` });
  m.fragmentShader = "uniform mat4 modelMatrix;\n" + m.fragmentShader;
  const g = new THREE.Group(), ball = flat(mesh(sphere(r, detail, Math.round(detail * 0.7)), m, g));
  if (name === "saturn") {
    const T = canvasTex(512, 4, (x) => { const l = x.createLinearGradient(0, 0, 512, 0); RINGS.forEach(([p, a]) => l.addColorStop(p, `rgba(${Math.round(150 + 75 * a)},${Math.round(130 + 72 * a)},${Math.round(98 + 62 * a)},${a})`)); x.fillStyle = l; x.fillRect(0, 0, 512, 4); });
    const R = flat(mesh(new THREE.RingGeometry(r * 1.24, r * 2.27, 128, 1), new THREE.ShaderMaterial({ uniforms: { uT: { value: T }, uSun: u.uSun }, transparent: true, side: THREE.DoubleSide, depthWrite: false, vertexShader: VERT.replace("vO = normalize(position)", "vO = position"), fragmentShader: `uniform mat4 modelMatrix; varying vec3 vO, vW, vN; uniform sampler2D uT; uniform vec3 uSun; void main() { float x = (length(vO) / ${r.toFixed(4)} - 1.24) / 1.03; vec4 c = texture2D(uT, vec2(x, .5)); vec3 C = (modelMatrix * vec4(0., 0., 0., 1.)).xyz, L = normalize(uSun - vW), d = vW - C; float R = ${r.toFixed(4)} * length(modelMatrix[0].xyz), b = dot(d, -L), h = length(d + L * b); float sh = b > 0. ? smoothstep(R * .97, R * 1.03, h) : 1.; gl_FragColor = vec4(c.rgb * (.03 + 1.5 * sh), c.a);` + END + `}` }), g)); R.rotation.x = -Math.PI / 2; R.renderOrder = 4;
  }
  return { g, ball, u };
}
/** [name, distance of the orbit, radius, start angle, tilt]; not to scale */
const PLANETS = [["mercury", 1.75, 0.085, 3.6, 0], ["venus", 2.35, 0.14, 0.75, 0], ["earth", 3.05, 0.15, 2.75, 0.41], ["mars", 3.75, 0.11, 0.3, 0.44], ["jupiter", 5.2, 0.44, 5.78, 0.05], ["saturn", 7.1, 0.40, 3.60, 0.47], ["uranus", 8.9, 0.24, 2.45, 1.7], ["neptune", 10.4, 0.23, 0.72, 0.49]];

// ------------------------------------------------------------------ the nebula, a far picture behind everything
const NEB = `varying vec2 vU; uniform float uK, uT, uCol;` + SKYNOISE + `
  void main() { vec2 p = (vU - .5) * vec2(6.4, 3.6); vec2 w = vec2(0.), r = vec2(0.); float f = 0., d = 0., e = 0.;
    for (int j = 0; j < 7; j++) { vec3 a = j < 2 ? vec3(p * .55 + float(j) * 5.2, 1. + uT * .006) : j < 4 ? vec3(p * .8 + 2.4 * w + float(j) * 3.7, 2.) : j == 4 ? vec3(p * 1.0 + 2.8 * r, 3.) : j == 5 ? vec3(p * 1.5 + 2.2 * w + 9., 4.) : vec3(p * 6. + 3. * r, 5.);
      float v = fbm(a) - .49; if (j == 0) w.x = v; else if (j == 1) w.y = v; else if (j == 2) r.x = v; else if (j == 3) r.y = v; else if (j == 4) f = v; else if (j == 5) d = v; else e = v; }
    float R = length((p - vec2(.35, .25)) * vec2(.62, 1.)), body = smoothstep(1.75, .15, R + 1.1 * f + .5 * r.x), hot = exp(-R * R * 2.4) * (1. + 2. * f), lane = smoothstep(.02, .20, d + .35 * r.y + .12 * e - .05 * hot), edge = exp(-pow((d + .35 * r.y + .12 * e - .015) * 16., 2.));
    vec3 c = mix(vec3(.012, .020, .055), vec3(.05, .13, .30), smoothstep(-.25, .3, r.x + .4 * f)) * (.5 + .8 * body); c += vec3(.50, .095, .15) * body * smoothstep(-.28, .30, f + .5 * w.x + .2 * e); c += vec3(.95, .46, .26) * hot * .42 + vec3(1., .85, .75) * hot * hot * .10; c += vec3(.10, .34, .42) * body * smoothstep(.02, .35, r.y - .3 * f);
    c *= (1. + 1.5 * e) * (.55 + 1.5 * smoothstep(-.25, .35, f + r.x)); c = mix(c, vec3(.020, .010, .010) + c * .10, lane * .92 * smoothstep(2.3, .6, R)); c += vec3(.95, .38, .20) * edge * (.10 + .5 * hot) * body;
    gl_FragColor = vec4(pow(max(c, 0.), vec3(1.22)) * uK, 1.);` + END + `}`;
/** soft or sharp points. list: [x, y, z, size, r, g, b, strength] */
const PX = { value: 1080 };
function points(list, sharp) {
  const n = list.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), Z = new Float32Array(n * 2); list.forEach((a, i) => { P.set(a.slice(0, 3), i * 3); C.set(a.slice(4, 7), i * 3); Z.set([a[3], a[7]], i * 2); });
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("aC", new THREE.BufferAttribute(C, 3)); G.setAttribute("aZ", new THREE.BufferAttribute(Z, 2));
  const m = new THREE.Points(G, new THREE.ShaderMaterial({ uniforms: { uH: PX, uK: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec3 aC; attribute vec2 aZ; varying vec3 vC; uniform float uH, uK; void main() { vec4 p = modelViewMatrix * vec4(position, 1.); float s = aZ.x * uH * 1.74 / max(.1, -p.z); vC = aC * aZ.y * uK * min(1., s * s / 4.) * smoothstep(.3, 1.2, -p.z); gl_PointSize = clamp(s, 2., .3 * uH); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec3 vC; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; gl_FragColor = vec4(vC * (${sharp ? "smoothstep(1., .1, d)" : "exp(-d * d * 4.) - .018"}), 1.);` + END + `}` })); m.frustumCulled = false; return m;
}

// ------------------------------------------------------------------ the cloud that falls together into a spinning disc
const GAPS = "float gap(float r, float k) { float g = 1.; " + PLANETS.map((p) => `g *= 1. - k * exp(-pow((r - ${p[1].toFixed(2)}) / ${(0.16 + p[2] * 0.75).toFixed(3)}, 2.)); `).join("") + "return g; }";
const HEAT = `vec3 heat(float r) { return mix(mix(vec3(1.7, 1.05, .52), vec3(1.05, .36, .10), smoothstep(.6, 3.4, r)), vec3(.34, .085, .035), smoothstep(3., 9.5, r)); }`;
function makeDisc(S, scene) {
  const n = S.hq ? 15000 : 7000, q = rng(77), A = new Float32Array(n * 3), B = new Float32Array(n * 4), D = new Float32Array(n * 2), ga = () => (q() + q() + q() + q() - 2) * 0.9;
  for (let i = 0; i < n; i++) { const big = i < n * 0.16, L = [[-1.5, 0.7, 0.4], [1.8, -0.5, -0.8], [0.2, 0.3, 1.2], [3.6, 0.9, 0.3], [-3.8, -0.6, -0.5]][Math.floor(q() * 5)], a = q() * 6.283, r = 1.2 + 9.8 * Math.pow(q(), 0.8);
    A.set([L[0] + ga() * 4.4, L[1] + ga() * 2.9, L[2] + ga() * 3.8], i * 3); B.set([r, a, ga() * (0.02 + 0.026 * r), q()], i * 4); D.set([big ? 0.7 + 1.1 * q() : 0.014 + 0.05 * Math.pow(q(), 4), big ? 0.011 : 0.30 + 0.5 * q()], i * 2); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(A, 3)); G.setAttribute("aB", new THREE.BufferAttribute(B, 4)); G.setAttribute("aD", new THREE.BufferAttribute(D, 2));
  const u = { uH: PX, uP: { value: 0 }, uPhi: { value: 0 }, uHot: { value: 0 }, uGap: { value: 0 }, uK: { value: 1 } };
  const pt = new THREE.Points(G, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec4 aB; attribute vec2 aD; varying vec3 vC; uniform float uH, uP, uPhi, uHot, uGap, uK;` + HEAT + GAPS + `
      float ea(float x) { x = clamp(x, 0., 1.); return x * x * (3. - 2. * x); }
      void main() { float r0 = length(position.xz), a0 = atan(position.z, position.x), k = ea(uP * 1.35 - .35 * aB.w), ky = ea(uP * 1.7 - .35 * aB.w), da = mod(aB.y - a0 + 3.14159, 6.28318) - 3.14159, r = mix(r0, aB.x, k), a = a0 + da * k - uPhi * (.12 + 1.5 * pow(aB.x + .6, -1.2)), y = mix(position.y, aB.z, ky);
        vec4 p = modelViewMatrix * vec4(r * cos(a), y, r * sin(a), 1.); float s = aD.x * uH * 1.74 / max(.1, -p.z);
        vec3 cool = mix(vec3(.72, .30, .24), vec3(.24, .40, .62), smoothstep(.25, .75, aB.w)); vC = mix(cool, heat(r), max(k * .8, uHot) * smoothstep(0., 1., uP)) * aD.y * uK * gap(r, uGap * k) * min(1., s * s / 4.) * smoothstep(.4, 1.6, -p.z); gl_PointSize = clamp(s, 2., .25 * uH); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec3 vC; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; gl_FragColor = vec4(vC * (exp(-d * d * 4.) - .018), 1.);` + END + `}` })); pt.frustumCulled = false; pt.renderOrder = 2; scene.add(pt);
  // the fine dust of the disc: streaks that turn faster near the centre
  const v = { uPhi: u.uPhi, uA: { value: 0 }, uGap: u.uGap, uHot: u.uHot };
  const sheet = flat(mesh(new THREE.RingGeometry(0.9, 12, 160, 24), new THREE.ShaderMaterial({ uniforms: v, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: `varying vec2 vP; uniform float uPhi, uA, uGap, uHot;` + SKYNOISE + HEAT + GAPS + `
      void main() { float r = length(vP), a = atan(vP.y, vP.x) - uPhi * .42 - 3.2 * log(r + .4), n = 0., m = 0.; for (int j = 0; j < 2; j++) { float v = fbm(j == 0 ? vec3(r * 3.2, cos(a) * 1.5, sin(a) * 1.5) : vec3(r * 11., cos(a) * 2.6 + 7., sin(a) * 2.6)); if (j == 0) n = v; else m = v; }
        float g = gap(r, uGap * .97), e = smoothstep(1.0, 1.7, r) * smoothstep(11.6, 6.5, r + 2.4 * (n - .5)), l = pow(clamp(n * .9 + m * .75, 0., 1.4), 3.2) * 1.45; vec3 c = heat(r) * (l + .05) * (.45 + .45 * uHot); gl_FragColor = vec4(c * g, clamp((.30 + 1.1 * l) * e * g, 0., .93) * uA);` + END + `}` }), scene)); sheet.rotation.x = -Math.PI / 2; sheet.renderOrder = 1;
  return { pt, sheet, u, v };
}

// ------------------------------------------------------------------ a ball of dust and stones that grows
const UPV = V(0, 1, 0);
function lump(seed) { const q = rng(seed), g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, m = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(3)).join(); if (!m.has(k)) m.set(k, 0.74 + 0.42 * q()); const s = m.get(k); p.setXYZ(i, p.getX(i) * s * 1.15, p.getY(i) * s * 0.85, p.getZ(i) * s); } return soft(g); }
/** round edges: the same normal for all corners that share a place */
function soft(g) { g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, m = new Map(), key = (i) => p.getX(i).toFixed(3) + "," + p.getY(i).toFixed(3) + "," + p.getZ(i).toFixed(3); for (let i = 0; i < p.count; i++) { const k = key(i), v = m.get(k) || V(0, 0, 0); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); m.set(k, v); } for (let i = 0; i < p.count; i++) { const v = m.get(key(i)), l = v.length() || 1; n.setXYZ(i, v.x / l, v.y / l, v.z / l); } return g; }
/** n stones; the ball has radius r0 at time t0 and r1 at t1. set(t): place all stones */
function growing(parent, n, seed, { r0 = 0.1, r1 = 1.4, t0 = 1, t1 = 11, pow = 1.8, far = [2.2, 5.5], size = [0.05, 0.17], lead = 2.6, extra = 0 }) {
  const q = rng(seed), g = new THREE.Group(), geo = lump(seed + 3), mat = real("s732_dust", "#a59b90", { roughness: 0.95 }), I = new THREE.InstancedMesh(geo, mat, n), L = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = V(0, 0, 0), SC = V(1, 1, 1), QY = new THREE.Quaternion(); parent.add(g); g.add(I); I.frustumCulled = false; I.castShadow = I.receiveShadow = true;
  for (let i = 0; i < n; i++) { const z = q() * 2 - 1, a = q() * 6.283, s = Math.sqrt(1 - z * z), d = V(s * Math.cos(a), z, s * Math.sin(a)), late = i >= n - extra, rho = late ? 99 : r1 * Math.cbrt((i + 0.3) / (n - extra)), u = rho <= r0 ? -9 : Math.pow((rho - r0) / (r1 - r0), 1 / pow), sz = lerp(size[0], size[1], Math.pow(q(), 2.2));
    const f = V(d.x + (q() - 0.5) * 1.1, d.y + (q() - 0.5) * 1.1, d.z + (q() - 0.5) * 1.1).normalize().multiplyScalar(lerp(far[0], far[1], q())); if (f.z > 0.7) f.z *= -1; L.push({ d, rho, at: late ? 1e9 : lerp(t0, t1, u), f, s: sz * (i < 4 ? 1.1 : 1), r: [q() * 6, q() * 6, q() * 6], w: q() - 0.5 }); I.setColorAt(i, L[i].c = new THREE.Color().setHSL(0.05 + 0.05 * q(), 0.04 + 0.14 * q(), 0.46 + 0.34 * q())); }
  const cg = new THREE.IcosahedronGeometry(1, 9), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), s = 1 + 0.05 * Math.sin(x * 4.1 + y * 3.3) * Math.cos(z * 4.7 + 1) + 0.035 * Math.sin(x * 9 + z * 7) * Math.sin(y * 10 + 2); cp.setXYZ(i, x * s, y * s, z * s); } const core = mesh(soft(cg), mat, g);
  return { g, radius: (t) => lerp(r0, r1, Math.pow(clamp((t - t0) / (t1 - t0)), pow)), set(t, T = t) {
    const R = this.radius(t); let c = 0; QY.setFromAxisAngle(UPV, T * 0.10);
    L.forEach((o, i) => { if (o.rho < R * 0.88 - o.s) return; const s = clamp((o.at - t) / lead), k = Math.pow(s, 0.62); P.copy(o.d).multiplyScalar(Math.max(0.05, o.rho > 9 ? 0 : o.rho - o.s * 0.35)).applyQuaternion(QY); if (s > 0) P.lerp(o.f, k); if (s >= 1) P.y += 0.06 * Math.sin(T * 0.5 + i); E.set(o.r[0] + s * 5 * o.w + (s >= 1 ? T * o.w * 0.5 : 0), o.r[1] + s * 3, o.r[2]); M.compose(P, Q.setFromEuler(E).premultiply(QY), SC.setScalar(o.s)); I.setMatrixAt(c, M); I.setColorAt(c++, o.c); }); I.count = c; I.instanceMatrix.needsUpdate = true; I.instanceColor.needsUpdate = true; core.scale.setScalar(Math.max(0.001, R * 0.93)); core.visible = R > size[1] * 1.3; core.rotation.y = T * 0.10;
  } };
}

/** a spruce with snow on its branches, about 2.4 high */
function spruce() {
  const P = [], C = [], q = rng(3), dark = new THREE.Color("#1c3324"), lit = new THREE.Color("#355440"), white = new THREE.Color("#e9f1fa"), c = new THREE.Color(), tri = (a, b, d, ca, cb, cd) => { [[a, ca], [b, cb], [d, cd]].forEach(([v, k]) => { P.push(v.x, v.y, v.z); C.push(k.r, k.g, k.b); }); };
  for (let k = 0; k < 15; k++) { const u = k / 14, y = 0.32 + 1.95 * Math.pow(u, 0.92), R = 0.62 * Math.pow(1 - u, 0.85) + 0.05, n = Math.round(lerp(15, 7, u)); for (let i = 0; i < n; i++) { const a = (i + 0.5 * (k % 2) + 0.5 * (q() - 0.5)) / n * 6.283, r = R * (0.72 + 0.42 * q()), w = 0.16 + 0.16 * r, d = V(Math.cos(a), 0, Math.sin(a)), s = V(-d.z, 0, d.x), root = V(0, y + 0.10, 0), mid = d.clone().multiplyScalar(r * 0.55).setY(y + 0.015), tip = d.clone().multiplyScalar(r).setY(y - 0.20 * r - 0.05), L = mid.clone().addScaledVector(s, w).setY(y - 0.09), Q = mid.clone().addScaledVector(s, -w).setY(y - 0.09), sn = c.copy(lit).lerp(white, 0.35 + 0.6 * q()).clone(), e = dark; tri(root, L, mid, dark, e, sn); tri(root, mid, Q, dark, sn, e); tri(L, tip, mid, e, lit, sn); tri(mid, tip, Q, sn, lit, e); } }
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, b = (i + 1) / 7 * 6.283, k = new THREE.Color("#4b3a2c"), A = V(0.055 * Math.cos(a), -0.1, 0.055 * Math.sin(a)), B = V(0.055 * Math.cos(b), -0.1, 0.055 * Math.sin(b)); tri(A, V(0, 2.2, 0), B, k, k, k); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
}

export default {
  id: "s7-3-2", book: "s7", sec: "3.2", poster: 3, title: { en: "How did a cloud become planets?", vi: "Từ một đám mây đến các hành tinh" },
  scenes: [
    { name: "Question", dur: 8, en: "Where did the Sun and its planets come from? This is not to scale.", vi: "Mặt Trời và tám hành tinh. Khi chúng hình thành, chưa có ai ở đó để quan sát. (Kích thước và khoảng cách không theo tỉ lệ thật.)", caps: [[0.8, 8, "Where did the <b>Sun</b> and its planets come from?"]],
      cam: [[0, [-4.6, 1.5, 9.4], [-4.2, 0.0, 1.0]], [8, [-0.8, 3.6, 17.0], [-0.3, -0.6, 0]]] },
    { name: "Nebula", dur: 10, flow: true, en: "Scientists think the Solar System began as a giant cloud of dust and gas, called a nebula.", vi: "Các nhà khoa học cho rằng Hệ Mặt Trời bắt đầu từ một đám mây khổng lồ như thế này. Ngày nay ta vẫn thấy sao mới sinh ra trong những đám mây như vậy.", caps: [[0.8, 5.0, "4.6 billion years ago: a cloud."], [5.6, 10, "Dust and gas in space: a <b>nebula</b>."]],
      cam: [[0, [1.2, 0.5, 13], [0.6, 0.2, 0]], [10, [-0.8, -0.1, 7.6], [0.2, 0.2, -4]]] },
    { name: "Growing", dur: 14, flow: true, en: "Gravity pulls dust towards this rock. As the rock gets heavier, its pull gets stronger. In real life, this took millions of years.", vi: "Nhìn gần vài hạt bụi. Mũi tên là lực hấp dẫn kéo bụi về phía khối đá: khối càng nặng, lực càng mạnh. Thật ra việc này mất hàng triệu năm.", caps: [[0.8, 5.2, "<b class='hi'>Gravity</b> pulls the dust together."], [6.0, 14, "More <b>mass</b> → stronger <b class='hi'>gravity</b> → even more dust!"]],
      cam: [[0, [0.3, 0.5, 3.4], [0, -0.05, 0]], [2.4, [0.3, 0.6, 3.8], [0, -0.08, 0]], [11, [0.8, 1.5, 7.6], [0, -0.25, 0]], [14, [0.9, 1.5, 7.7], [0, -0.25, 0]]] },
    { name: "Disc", dur: 18, flow: true, en: "The cloud shrank, spun faster and became a flat disc. The hot centre became the Sun, and smaller balls became planets. That is why the planets still lie almost in one plane.", vi: "Đám mây co lại, quay nhanh dần và dẹt đi thành một cái đĩa. Vì thế mọi hành tinh ngày nay vẫn nằm gần như trên cùng một mặt phẳng.", caps: [[0.8, 6.0, "The cloud became a flat, spinning <b>disc</b>."], [6.6, 10.4, "The hot centre became a star: the <b class='hi'>Sun</b>."], [11, 18, "Smaller balls became <b class='lo'>planets</b>."]],
      cam: [[0, [0, 3.4, 17.6], [0, -0.3, 0]], [6.0, [1.6, 6.4, 15.6], [0, -0.7, 0]], [10.6, [0.6, 5.2, 13.6], [0, -0.7, 0]], [15.2, [-1.0, 3.4, 15.8], [0, -0.6, 0]], [18, [-1.2, 1.8, 17.6], [-0.2, -0.5, 0]]] },
    { name: "Snowball", dur: 9, flow: true, en: "A rolling snowball grows faster as it gets bigger. But snow sticks by touch, not by gravity.", vi: "Quả cầu tuyết lăn cũng lớn dần: càng to, nó càng gom được nhiều tuyết. (Tuyết dính vào khi chạm; còn bụi trong vũ trụ được lực hấp dẫn kéo tới.)", caps: [[0.8, 9, "A rolling snowball grows too. The bigger, the <b>faster</b>!"]],
      cam: [[0, [-1.6, 2.0, 2.9], [-3.6, 0.85, 0]], [9, [6.8, 1.0, 4.4], [1.9, 0.12, -0.6]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Two lumps of rock are in the same dust cloud. Which one grows faster?", ans: "It is A! More mass means stronger gravity.", vi: "Hai khối đá nằm trong cùng một đám mây bụi. Khối nào kéo bụi mạnh hơn?", caps: [[0.6, 10, "Two balls in a dust cloud."], [2.6, 10, "Which one grows <b>faster</b>?"], [10.5, 14, "<b class='big'>A!</b> More mass, stronger gravity."]],
      cam: [[0, [0.5, 1.3, 9.4], [0.1, -0.45, 0]], [14, [-0.3, 1.1, 9.0], [0.1, -0.45, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S, G = () => { const g = new THREE.Group(); scene.add(g); return g; }, space = new THREE.Color("#010207"), stars = makeStars(S.hq ? 1200 : 600); scene.add(stars);
    // the Solar System of today
    const sol = G(), sun = makeSun(0.95); scene.add(sun); const P = PLANETS.map(([n, d, r, a, tilt]) => { const p = planet(n, r, n === "jupiter" || n === "saturn" ? 64 : 36); p.g.rotation.z = tilt * 0.6; p.g.rotation.x = n === "saturn" ? 0.42 : 0; sol.add(p.g); return Object.assign(p, { d, a, r }); });
    const ringM = new THREE.LineBasicMaterial({ color: "#7f9cc4", transparent: true, opacity: 0.5, depthWrite: false }), orb = G(); PLANETS.forEach((p) => { const l = []; for (let k = 0; k <= 180; k++) l.push(V(p[1] * Math.cos(k / 90 * Math.PI), 0, p[1] * Math.sin(k / 90 * Math.PI))); orb.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(l), ringM)); });
    const put = (time) => P.forEach((p) => { const a = p.a + time * 0.42 * Math.pow(p.d, -1.1); p.g.position.set(p.d * Math.cos(a), 0, -p.d * Math.sin(a)); p.ball.rotation.y = time * 0.5; });
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(256, 256, (g) => { const l = g.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "rgba(255,250,235,1)"], [0.16, "rgba(255,240,205,.95)"], [0.3, "rgba(255,205,120,.45)"], [0.55, "rgba(255,150,60,.14)"], [1, "rgba(255,120,40,0)"]].forEach(([p, c]) => l.addColorStop(p, c)); g.fillStyle = l; g.fillRect(0, 0, 256, 256); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false })); glow.renderOrder = 5; scene.add(glow);
    // the nebula, with stars and mist at different depths in front of it
    const nebU = { uK: { value: 1 }, uT: { value: 0 }, uCol: { value: 0 } }, neb = flat(mesh(new THREE.PlaneGeometry(64, 36), new THREE.ShaderMaterial({ uniforms: nebU, depthWrite: false, vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: NEB }), scene, 0, 0, -26)); neb.renderOrder = -3;
    const q = rng(19), sL = [], mL = []; for (let k = 0; k < 420; k++) { const z = 6 - 30 * q(), b = Math.pow(q(), 6), c = q() < 0.6 ? [0.8, 0.9, 1] : [1, 0.86, 0.7]; sL.push([(q() - 0.5) * (22 - z), (q() - 0.5) * (13 - z * 0.6), z, (0.05 + 0.20 * b) * (1 + Math.max(0, -z) * 0.05), ...c, 0.5 + 0.9 * b]); }
    for (let k = 0; k < 14; k++) { const a = q() * 6.28, r = 1.6 * q(); sL.push([1.6 + r * Math.cos(a), 0.9 + r * 0.7 * Math.sin(a), -14 - 2 * q(), 0.10 + 0.22 * q(), 1, 0.95, 0.88, 1.6]); }
    for (let k = 0; k < 60; k++) mL.push([(q() - 0.5) * 18, (q() - 0.5) * 9, 5 - 16 * q(), 2.2 + 2.6 * q(), ...(q() < 0.5 ? [0.75, 0.25, 0.26] : [0.24, 0.36, 0.62]), 0.010]);
    const near = points(sL, true), mist = points(mL, false); scene.add(near, mist);
    const disc = makeDisc(S, scene);
    // growing ball, its arrows
    const N = S.hq ? 900 : 520, grow = growing(scene, N, 5, { r0: 0.12, r1: 1.35, t0: 0.8, t1: 11.6, extra: 60 }), arrows = [[1, 0.35, 0.1], [-1, 0.5, 0.15], [-0.80, -0.55, 0.25], [0.92, -0.45, 0.35]].map((d) => { const a = forceArrow("#ff7d1f", 0.045); scene.add(a.g); return { a, d: V(...d).normalize() }; });
    // quiz balls
    const qA = growing(scene, 560, 8, { r0: 1.0, r1: 1.32, t0: 10.2, t1: 14.2, pow: 1, lead: 2.8, far: [1.75, 2.7], size: [0.04, 0.13], extra: 40 }), qB = growing(scene, 330, 12, { r0: 0.42, r1: 0.48, t0: 10.4, t1: 16, pow: 1, lead: 3, far: [0.95, 2.1], size: [0.04, 0.13], extra: 170 }); const qx = [-1.7, 2.1], tA = tagText("A", { h: 0.62, bg: "#1f5f8c" }), tB = tagText("B", { h: 0.62, bg: "#1f5f8c" }); scene.add(tA.m, tB.m); qA.g.position.set(qx[0], 0, 0); qB.g.position.set(qx[1], 0, 0);
    // snow slope: one ground with the track, one without; each is cut at the place of the ball
    const snow = G(); snow.rotation.z = -0.17; const X0 = -4.6, X1 = 3.6, rad = (x) => lerp(0.16, 0.78, Math.pow(clamp((x - X0) / (X1 - X0)), 1.25)), H = (x, z) => 0.09 * Math.sin(x * 0.8 + z * 0.5) * Math.cos(z * 0.9) + 0.05 * Math.sin(x * 1.9 - z * 1.3) + 0.02 * Math.max(0, -z - 2) ** 1.7;
    const planes = [new THREE.Plane(V(-1, 0, 0), 0), new THREE.Plane(V(1, 0, 0), 0)]; S.renderer.localClippingEnabled = true;
    [true, false].forEach((cut, i) => { const g = new THREE.PlaneGeometry(34, 26, 340, 220).rotateX(-Math.PI / 2).translate(0, 0, -5), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), r = rad(x), e = Math.abs(z) / r, f = Math.exp(-((z / 1.6) ** 2)); let y = H(x, z) * (1 - f); if (cut && x > X0 - 0.3) y += -r * 0.42 * smooth(0.95, 0.35, e) + r * 0.13 * Math.exp(-(((e - 1.0) * 4.5) ** 2)) * (0.8 + 0.4 * Math.sin(x * 9 + (z > 0 ? 2 : 0))); p.setY(k, y); } g.computeVertexNormals(); const m = real("s732_snow", "#f3f7fc", { roughness: 0.85, clippingPlanes: [planes[i]] }); mesh(g, m, snow).castShadow = false; });
    { const g = new THREE.PlaneGeometry(34, 26, 34, 26).rotateX(-Math.PI / 2).translate(0, 0, -5), p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, H(p.getX(k), p.getZ(k)) - 0.40); g.computeVertexNormals(); mesh(g, real("s732_snow", "#f3f7fc", { roughness: 0.85 }), snow).castShadow = false; }   // seen through the thin gap at the cut
    const ballG = new THREE.SphereGeometry(1, 72, 52), bp = ballG.attributes.position; for (let k = 0; k < bp.count; k++) { const x = bp.getX(k), y = bp.getY(k), z = bp.getZ(k), s = 1 + 0.035 * Math.sin(x * 5 + y * 3) * Math.sin(z * 6 + y * 4) + 0.02 * Math.sin(y * 13 + x * 9) * Math.sin(z * 11) - 0.05 * Math.max(0, Math.abs(z) - 0.6); bp.setXYZ(k, x * s, y * s, z * s); } ballG.computeVertexNormals(); const ball = mesh(ballG, real("s732_snow", "#ffffff", { roughness: 0.8 }), snow);
    { const T = new THREE.InstancedMesh(spruce(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), 54), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), r = rng(9), L0 = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), 0.17); for (let k = 0; k < 54; k++) { const x = -14 + 30 * (k + r()) / 54, z = -5.5 - 9 * r(), s = 1.0 + 0.7 * r(); Q.setFromAxisAngle(UPV, r() * 6).premultiply(L0); M.compose(V(x, H(x, z) - 0.1, z), Q, V(s, s * (0.9 + 0.3 * r()), s)); T.setMatrixAt(k, M); } T.castShadow = T.receiveShadow = true; snow.add(T); }
    const sky = canvasTex(64, 540, (g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#3f7fc4"); l.addColorStop(0.6, "#a9cdea"); l.addColorStop(1, "#e4eef6"); g.fillStyle = l; g.fillRect(0, 0, 64, 540); }), key0 = S.key.position.clone(), F = new THREE.Vector3();

    return function frame(k, t, time) {
      PX.value = S.renderer.domElement.height; const snowy = k === 4, rocks = k === 2 || k === 5; snow.visible = snowy; scene.background = snowy ? sky : space; stars.visible = !snowy;
      sol.visible = k === 0 || (k === 3 && t > 10); orb.visible = k === 0 || (k === 3 && t > 13); neb.visible = !snowy && k !== 0; near.visible = k === 1; mist.visible = k === 1; disc.pt.visible = disc.sheet.visible = k === 3; grow.g.visible = k === 2; qA.g.visible = qB.g.visible = k === 5; tA.m.visible = tB.m.visible = false; arrows.forEach((o) => o.a.hide()); sun.visible = k === 0 || (k === 3 && t > 2.4); sun.scale.setScalar(1); glow.visible = false; ringM.opacity = 0.5;
      S.key.position.copy(key0); S.key.color.set("#fff3e2"); S.key.intensity = 2.6; S.rim.color.set("#8fd0ff"); S.rim.intensity = 1; S.fill.intensity = 0.4; S.hemi.intensity = 0.3; scene.environmentIntensity = 0.5; nebU.uT.value = time; nebU.uK.value = 1; neb.position.set(0, 0, -26); neb.scale.setScalar(1);
      if (k === 0) { put(t - 4); P.forEach((p) => p.g.scale.setScalar(1)); }
      if (k === 1) { nebU.uK.value = seg(t, 0, 1.2); }
      if (rocks) { nebU.uK.value = 0.22; neb.scale.setScalar(1.25); S.key.position.set(5, 6, 5); S.key.color.set("#ffe6d0"); S.key.intensity = 3.6; S.rim.color.set("#ff8f7a"); S.rim.intensity = 2.2; S.hemi.intensity = 0.35; S.fill.intensity = 0.25; scene.environmentIntensity = 0.35; }
      if (k === 2) { grow.set(t); const R = grow.radius(t), on = seg(t, 1.4, 2.6), L = (0.20 + 0.72 * Math.pow(R / 1.35, 1.6)) * on; arrows.forEach(({ a, d }) => { F.copy(d).multiplyScalar(R + 0.16 + L); a.set(F, d.clone().negate(), L); }); }
      if (k === 3) {
        const p = seg(t, 0.3, 7.2), form = seg(t, 10.2, 13.6), clear = seg(t, 13.0, 16.4); nebU.uK.value = lerp(0.6, 0.05, p); neb.scale.setScalar(2.0); neb.position.set(-3, -9, -30); disc.u.uP.value = p; disc.u.uPhi.value = 0.25 * t + 5.5 * Math.pow(clamp(t / 18), 1.8) * 1.6; disc.u.uHot.value = seg(t, 6.2, 9); disc.u.uGap.value = form; disc.u.uK.value = 1 - 0.97 * clear; disc.v.uA.value = seg(t, 3.6, 7.0) * (1 - clear); const s = 0.42 * seg(t, 2.4, 6.4) + 0.58 * seg(t, 6.6, 9.4); sun.scale.setScalar(Math.max(0.01, s) * (1 + 0.25 * Math.exp(-(((t - 9) / 0.7) ** 2))));
        glow.material.opacity = 0.35 * seg(t, 2.4, 6.4) + 0.65 * seg(t, 7.0, 9.4) - 0.55 * clear; glow.scale.setScalar(2.2 + 4.2 * seg(t, 6.6, 9.4)); glow.visible = t > 2.4;
        put(t - 18); P.forEach((b, i) => b.g.scale.setScalar(Math.max(0.001, seg(t, 10.2 + i * 0.15, 13.4 + i * 0.15)))); ringM.opacity = 0.5 * clear;
      }
      if (snowy) { S.key.position.set(-1 + 0.8 * t, 3.4 - 0.12 * t, 5.2); S.key.color.set("#fff0dc"); S.key.intensity = 4.3; S.hemi.intensity = 0.62; S.rim.intensity = 0; S.fill.intensity = 0.3; scene.environmentIntensity = 0.28; const x = lerp(X0, X1, Math.pow(lin(t, 0.4, 9.4), 1.25)), r = rad(x), c = 0.985; let th = 0; for (let i = 0; i < 40; i++) th += (x - X0) / 40 / rad(lerp(X0, x, (i + 0.5) / 40)); ball.position.set(x, r * 0.62, 0); ball.scale.setScalar(r); ball.rotation.z = -th; const n = V(-Math.cos(0.17), Math.sin(0.17), 0), w = V(x * Math.cos(0.17), -x * Math.sin(0.17), 0); planes[0].setFromNormalAndCoplanarPoint(n, w); planes[1].setFromNormalAndCoplanarPoint(n.clone().negate(), w); }
      if (k === 5) { qA.set(t); qB.set(t); tA.face(camera, seg(t, 1.6, 2.4)); tB.face(camera, seg(t, 1.6, 2.4)); tA.m.position.set(qx[0] - 1.5, 1.15, 0.4); tB.m.position.set(qx[1] + 0.95, 0.75, 0.4); }
    };
  }
};

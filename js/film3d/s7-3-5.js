// Film "Where does a marble get its energy?" - Science 7, topic 3.5 Energy: stores and transfers.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, backdrop, radial, bench, glass, label, LOOKS } from "./core.js";
import { rbox, lathe, brassM, steelM, blackM, picture, room } from "./lab-emag.js";
import { kettle } from "./s7-states-2-2.js";
import { steam } from "./heating.js";

LOOKS.s735Marble = `vec3 p = normalize(q); float a = atan(p.z, p.x) + p.y * 2.2, s = sin(a * 3.), n = vn(q * 9.); hgt = 0.; tint = mix(vec3(.05, .20, .62), vec3(1.15, 1.12, 1.02), smoothstep(.45, .62, s + .35 * n)); tint = mix(tint, vec3(1.1, .52, .06), smoothstep(.86, .95, -s + .1 * n));`;
LOOKS.s735Cheese = `float n = vn(q * 11.); hgt = .004 * n; tint = vec3(.94 + .1 * n);`;

const R = 0.24, Y0 = 0.55, H = 1.8, ORANGE = "#ff8a1f", GREEN = "#38c172", BLUE = "#2f8fff";
const X0 = -4.3, XE = 2.95, SQ = -3.0, FREE = -2.2;     // track ends; plunger face when the spring is squeezed / free
/** height of the track's surface */
const top = (x) => Y0 + H * seg(x, -0.75, 2.0);

// ------------------------------------------------------------------ the marble's way: s = length along the track, from the plunger
const PATH = (() => { const a = []; let s = 0, px = SQ + R, py = 0; for (let k = 0; k <= 700; k++) { const x = SQ + R + (XE - SQ - R) * k / 700, d = (top(x + 1e-3) - top(x - 1e-3)) / 2e-3, L = Math.hypot(1, d), X = x - d / L * R, Y = top(x) + R / L; if (k) s += Math.hypot(X - px, Y - py); px = X; py = Y; a.push([s, X, Y]); } return a; })();
const at = (s) => { let i = 1; while (i < PATH.length - 1 && PATH[i][0] < s) i++; const a = PATH[i - 1], b = PATH[i], u = clamp((s - a[0]) / Math.max(1e-6, b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; };
const STOP = PATH.find((p) => p[1] >= 2.3)[0], AMP = FREE - SQ;
/** the whole run at one slow-motion rate w: at(seconds after the release) gives { s, el, ki, gr } (shares of the energy) */
function makeRun(w) {
  const v0 = AMP * w, quarter = Math.PI / 2 / w, T = []; let s = AMP; const dt = 1 / 120;
  while (s < STOP && T.length < 3000) { T.push(s); const h = (at(s)[1] - Y0 - R) / H; s += v0 * Math.sqrt(1 - 0.95 * h) * dt; }
  return { quarter, end: quarter + T.length * dt, at(t) {
    if (t <= 0) return { s: 0, el: 1, ki: 0, gr: 0 }; if (t < quarter) { const c = Math.cos(w * t); return { s: AMP * (1 - c), el: c * c, ki: 1 - c * c, gr: 0 }; }
    const i = (t - quarter) / dt, k = Math.min(T.length - 1, Math.floor(i)), q = k === T.length - 1 ? STOP : lerp(T[k], T[k + 1], i - k), gr = 0.95 * (at(q)[1] - Y0 - R) / H; return { s: q, el: 0, ki: (1 - gr) * (1 - clamp((i * dt - (T.length - 1) * dt) / 0.12)), gr };
  } };
}
const SLOW = makeRun(1.2), FAST = makeRun(3.4);

// ------------------------------------------------------------------ marble run: launcher with a spring, track, ramp, shelf
const M = {};
function buildRun(scene) {
  const g = M.g = new THREE.Group(); scene.add(g); const beech = real("wood", "#d9a566", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }), dark = real("wood", "#a8683a", { roughness: 0.42, clearcoat: 0.35 });
  const band = (lo, hi, d, z, m) => { const s = new THREE.Shape(), N = 90, off = (x, h) => { const k = (top(x + 1e-3) - top(x - 1e-3)) / 2e-3, L = Math.hypot(1, k); return [x - k / L * h, top(x) + h / L]; }; for (let k = 0; k <= N; k++) { const p = off(lerp(X0, XE, k / N), hi); k ? s.lineTo(...p) : s.moveTo(...p); } for (let k = N; k >= 0; k--) s.lineTo(...off(lerp(X0, XE, k / N), lo)); const G = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); mesh(G, m, g, 0, 0, z); };
  band(-0.15, -0.012, 0.6, -0.3, beech); band(-0.17, 0.1, 0.07, 0.31, dark); band(-0.17, 0.1, 0.07, -0.38, dark);
  for (const x of [-3.9, -2.2, -0.6, 0.62, 1.55, 2.7]) for (const z of [-0.2, 0.2]) { const h = top(x) - 0.15; mesh(cyl(0.075, 0.085, h, 24).rotateZ(Math.PI / 2), dark, g, x, h / 2, z).rotation.z = Math.PI / 2; }
  mesh(rbox(0.32, 0.62, 0.56, 0.06, 0.03), dark, g, -4.05, Y0 + 0.3, 0); const ring = mesh(new THREE.TorusGeometry(0.075, 0.025, 12, 28), brassM(), g, -3.885, Y0 + R, 0); ring.rotation.y = Math.PI / 2;
  // plunger: a steel rod that goes out of the picture on the left, with a wooden head
  const p = M.plunger = new THREE.Group(); g.add(p); p.position.y = Y0 + R; const rod = mesh(cyl(0.04, 0.04, 9, 20), steelM(), p, -4.6, 0, 0); rod.rotation.z = Math.PI / 2; const hd = mesh(lathe([[0, 0], [0.2, 0], [0.215, 0.015], [0.215, 0.09], [0.2, 0.105], [0, 0.105]], 40), real("wood", "#b5402c", { roughness: 0.35, clearcoat: 0.6 }), p, 0, 0, 0); hd.rotation.z = Math.PI / 2;
  M.springM = std("#d4d9de", { metalness: 1, roughness: 0.22, emissive: ORANGE, emissiveIntensity: 0 }); M.spring = mesh(new THREE.BufferGeometry(), M.springM, g, 0, Y0 + R, 0); M.spring.frustumCulled = false; M.key = "";
  M.ball = mesh(sphere(R, 48, 32), real("s735Marble", "#ffffff", { roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.02 }), g); M.ball.rotation.order = "ZYX";
  const pin = M.pin = new THREE.Group(); g.add(pin); mesh(cyl(0.035, 0.035, 6, 20), steelM(), pin, 0, 3, 0); pin.position.set(2.3 + R + 0.035, 0, 0);
  // three glass tubes that show how much energy is in each store
  const T = M.tubes = new THREE.Group(); g.add(T); T.position.set(-2.1, 0.22, -1.55); mesh(rbox(4.3, 1.46, 0.55, 0.05, 0.03), real("wood", "#5b3a26", { roughness: 0.45, clearcoat: 0.3 }), T, 0, 0.29, 0);
  M.level = [["elastic", ORANGE], ["kinetic", GREEN], ["gravitational", BLUE]].map(([w, c], k) => {
    const x = (k - 1) * 1.4, gl = mesh(lathe([[0, 0.0], [0.26, 0], [0.26, 1.72], [0.285, 1.74], [0.3, 1.72], [0.3, -0.03], [0, -0.03]], 48), glass("#e8f5fa", 1.1), T, x, 1.06, 0); gl.castShadow = false; gl.renderOrder = 6;
    const l = mesh(cyl(0.245, 0.245, 1, 40).translate(0, 0.5, 0), std(c, { emissive: c, emissiveIntensity: 0.55, roughness: 0.2 }), T, x, 1.07, 0); l.castShadow = false;
    const t = label(w, { w: k === 2 ? 1.36 : 1.0, h: 0.3, size: 0.7, bg: "#fffdf5" }); t.position.set(x, 0.84, 0.285); T.add(t); return l;
  });
}
function poseSpring(x) { // coils between the block and the plunger's head at x
  const k = x.toFixed(3); if (k === M.key) return; M.key = k; const a = -3.87, b = x - 0.11, P = [], n = 7.5; for (let i = 0; i <= 180; i++) { const u = i / 180, f = u * n * Math.PI * 2; P.push(V(lerp(a, b, u), 0.155 * Math.cos(f), 0.155 * Math.sin(f))); }
  M.spring.geometry.dispose(); M.spring.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 260, 0.02, 8);
}
function poseRun(o) { // o: x = plunger's face, s = marble along the track or p = [x, y], turn, level
  M.plunger.position.x = o.x; poseSpring(o.x); M.springM.emissiveIntensity = 0.75 * (o.glow || 0); const [x, y] = o.p || at(o.s); M.ball.position.set(x, y, 0); M.ball.rotation.set(0.5, 0, -(o.turn != null ? o.turn : o.s / R)); M.pin.position.y = (o.pin || 0) * 2 + 2.45;
  (o.level || [0, 0, 0]).forEach((v, k) => { M.level[k].visible = v > 0.004; M.level[k].scale.y = Math.max(0.001, v * 1.6); });
}

// ------------------------------------------------------------------ toy xylophone with metal bars, and rings that stand for sound
const X = {}, BARS = 8, BX = (k) => 3.72 + k * 0.36, BY = 0.78, G = 2.1;
const HITS = (() => { const x0 = XE, vx = 1.16, y0 = top(XE) + R, y1 = BY + 0.045 + R, t1 = Math.sqrt(2 * (y0 - y1) / G), a = [{ t: t1, x: BX(1), v: 0 }]; let v = G * t1, t = t1; [3, 5, 7].forEach((b) => { v *= 0.7; a[a.length - 1].v = v; t += 2 * v / G; a.push({ t, x: BX(b), v: 0 }); }); a[3].v = v * 0.75; a.y0 = y0; a.y1 = y1; a.vx = (BX(1) - x0) / t1; a.end = t + 0.9; return a; })();
function fall(t) { // marble after it leaves the shelf (t seconds)
  if (t < HITS[0].t) return [XE + HITS.vx * t, HITS.y0 - G * t * t / 2]; let i = 0; while (i < 3 && t >= HITS[i + 1].t) i++; const h = HITS[i], n = HITS[i + 1], q = t - h.t, vx = n ? (n.x - h.x) / (n.t - h.t) : 0.8, y = HITS.y1 + h.v * q - G * q * q / 2;
  return [h.x + vx * q, i === 3 ? Math.max(R, y) : y];
}
function buildBells(scene) {
  const g = X.g = new THREE.Group(); scene.add(g); const wood = real("wood", "#c98d52", { roughness: 0.42, clearcoat: 0.35 }), col = ["#d8362f", "#ee7a22", "#f2c12e", "#3fae52", "#25a3a8", "#2c6fd1", "#6a4bbf", "#c34a94"];
  const len = (k) => 1.75 - 0.105 * k, mid = (BX(0) + BX(7)) / 2;
  for (const s of [-1, 1]) { const b = mesh(rbox(3.1, 0.6, 0.16, 0.05, 0.025), wood, g, mid, 0.4, s * 0.45); b.rotation.y = s * 0.055; }
  for (const x of [BX(0) - 0.13, BX(7) + 0.13]) mesh(rbox(0.85, 0.4, 0.12, 0.04, 0.02), wood, g, x, 0.36, 0).rotation.y = Math.PI / 2;
  X.bars = col.map((c, k) => { const b = new THREE.Group(); b.position.set(BX(k), BY, 0); g.add(b); mesh(rbox(0.29, 0.07, len(k), 0.03, 0.018), std(c, { metalness: 0.55, roughness: 0.24 }), b); for (const s of [-1, 1]) mesh(lathe([[0, 0], [0.055, 0], [0.05, 0.03], [0, 0.045]], 20), steelM(), b, 0, 0.034, s * (0.45 - 0.02 * k)); return b; });
  X.rings = []; for (let k = 0; k < 12; k++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.955, 1, 90), new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); r.renderOrder = 9; g.add(r); X.rings.push(r); }
}
function poseBells(t, cam) { // t: seconds after the marble left the shelf
  X.bars.forEach((b, k) => { const i = HITS.findIndex((h) => Math.abs(h.x - BX(k)) < 0.01), q = i < 0 ? -1 : t - HITS[i].t; b.position.y = BY + (q > 0 ? 0.022 * Math.exp(-1.6 * q) * Math.sin(q * 46) : 0); });
  X.rings.forEach((r, n) => { const h = HITS[Math.floor(n / 3)], q = t - h.t - (n % 3) * 0.2, u = q / 1.5; r.visible = u > 0.02 && u < 1; r.position.set(h.x, BY + 0.05, 0); r.quaternion.copy(cam.quaternion); r.scale.setScalar(0.25 + 1.5 * clamp(u)); r.material.opacity = 1.0 * (1 - u) * (1 - Math.floor(n / 3) * 0.15); });
}

// ------------------------------------------------------------------ firework over a river at night
const F = {}, SHOTS = [{ tube: 0, t: 0.9, c: V(-1.4, 6.2, -6), r: 4.0, a: "#ff4a2c", b: "#ffd27a", seed: 3 }, { tube: 2, t: 3.2, c: V(4.9, 6.4, -7), r: 3.4, a: "#38b6ff", b: "#e8fbff", seed: 5 }, { tube: 4, t: 4.4, c: V(-6.2, 6.0, -7), r: 3.3, a: "#6dff5a", b: "#fff6b0", seed: 7 }, { tube: 1, t: 6.2, c: V(0.4, 6.3, -6), r: 4.2, a: "#ffb62c", b: "#fff1c4", seed: 9 }, { tube: 3, t: 8.0, c: V(6.0, 6.8, -7), r: 3.5, a: "#ff4fa8", b: "#ffe0f0", seed: 11 }, { tube: 2, t: 8.7, c: V(-5.4, 6.3, -7), r: 3.6, a: "#ff6a3a", b: "#ffe2a0", seed: 13 }], UP_T = 1.7;
const mouth = (k) => V(-1.0 + k * 0.5, 1.42, 0);
function burst(shot, flip) {
  const Q = rng(shot.seed * 97), N = 170, L = 20, dir = [], lag = [], sd = []; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, f = i * 2.39996, q = Math.sqrt(1 - y * y), v = 0.9 + 0.16 * Q(), s = Q(); for (let j = 0; j < L; j++) { dir.push(Math.cos(f) * q * v, y * v, Math.sin(f) * q * v); lag.push(j / L); sd.push(s); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(dir, 3)); g.setAttribute("aL", new THREE.Float32BufferAttribute(lag, 1)); g.setAttribute("aS", new THREE.Float32BufferAttribute(sd, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !flip, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uC: { value: shot.c }, uR: { value: shot.r }, uA: { value: new THREE.Color(shot.a) }, uB: { value: new THREE.Color(shot.b) }, uPx: { value: 900 }, uF: { value: flip ? 1 : 0 } },
    vertexShader: `attribute float aL, aS; uniform float uT, uR, uPx, uF; uniform vec3 uC; varying float vK, vH; void main() { float t = max(0., uT - aL * .5 * min(1., uT)); vec3 p = uC + position * uR * (1. - exp(-1.9 * t)); p.y -= .42 * t * t; float life = 1. - smoothstep(1.9, 3.3 + .5 * aS, uT); float tw = uT > 2. ? .55 + .45 * sin(uT * 34. + aS * 40.) : 1.;
      vH = exp(-2.4 * uT); vK = life * tw * pow(1. - aL, 1.5); if (uF > .5) { p.y = -p.y; p.x += .16 * sin(p.y * 5. + uT * 3.); vK *= .3; } vec4 e = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * e; gl_PointSize = uPx * (.21 + .12 * vH) * (1. - .6 * aL) * (1. + uF) / -e.z; }`,
    fragmentShader: `uniform vec3 uA, uB; varying float vK, vH; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 5.); vec3 c = mix(uA, uB, clamp(vH * 1.4 + .75 * exp(-d * d * 16.), 0., 1.)); gl_FragColor = vec4(c * 1.8, a * vK); if (d > 1.) discard; }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = flip ? 4 : 5; return o;
}
function buildNight(scene) {
  const g = F.g = new THREE.Group(); scene.add(g);
  F.sky = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#040814"); l.addColorStop(0.7, "#101a34"); l.addColorStop(1, "#27304e"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); });
  const city = picture(2048, 512, (c, w, h) => { const q = rng(21); c.clearRect(0, 0, w, h); const gl = c.createLinearGradient(0, 200, 0, h); gl.addColorStop(0, "rgba(255,180,110,0)"); gl.addColorStop(1, "rgba(255,180,110,.30)"); c.fillStyle = gl; c.fillRect(0, 0, w, h);
    for (let L = 0; L < 2; L++) { let x = -20; while (x < w) { const bw = 34 + q() * 66, bh = (L ? 60 : 110) + q() * (L ? 120 : 260) * (0.5 + 0.5 * Math.sin(x / w * 9 + 1) ** 2); c.fillStyle = L ? "#0b1122" : "#141d36"; c.fillRect(x, h - bh, bw, bh); if (q() > 0.75) c.fillRect(x + bw / 2 - 2, h - bh - 34, 4, 34);
      for (let y = h - bh + 8; y < h - 8; y += 11) for (let u = x + 6; u < x + bw - 8; u += 10) if (q() > 0.6) { c.fillStyle = ["#ffd98a", "#ffc266", "#fff0c8", "#bcd8ff"][Math.floor(q() * 4)]; c.globalAlpha = 0.35 + 0.6 * q(); c.fillRect(u, y, 5, 6); c.globalAlpha = 1; } x += bw + 3 + q() * 12; } } });
  const cm = new THREE.MeshBasicMaterial({ map: city, transparent: true, toneMapped: false }), wall = new THREE.Mesh(new THREE.PlaneGeometry(64, 11), cm); wall.position.set(0, 5.5, -34); g.add(wall);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshBasicMaterial({ color: "#070d1c" })); water.rotation.x = -Math.PI / 2; water.position.set(0, 0, -5); g.add(water);
  const rm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { m: { value: city }, uT: { value: 0 } }, vertexShader: "varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "uniform sampler2D m; uniform float uT; varying vec2 u; void main() { float d = 1. - u.y; vec2 p = vec2(u.x + .0035 * sin(d * 210. + uT * 2.) * (d + .15), d); vec4 c = .25 * (texture2D(m, p) + texture2D(m, p + vec2(0., .02)) + texture2D(m, p + vec2(0., .05)) + texture2D(m, p + vec2(0., .08))); gl_FragColor = vec4(c.rgb, c.a * .42 * (1. - d)); }" });
  F.mir = new THREE.Mesh(new THREE.PlaneGeometry(64, 11), rm); F.mir.position.set(0, -5.5, -34); F.mir.renderOrder = 3; g.add(F.mir);
  // the barge with its launching tubes
  const deck = real("wood", "#6a5038", { roughness: 0.8 }), dk = new THREE.Group(); g.add(dk); for (let k = 0; k < 6; k++) mesh(rbox(4.6, 0.1, 0.42, 0.02, 0.012), deck, dk, 0, 0.32, -1.1 + k * 0.44); for (const s of [-1, 1]) mesh(rbox(4.7, 0.34, 0.12, 0.03, 0.02), std("#7a2f28", { roughness: 0.6 }), dk, 0, 0.18, s * 1.3);
  const frame = real("wood", "#a5794c", { roughness: 0.6 }); for (const z of [-0.26, 0.26]) for (const y of [0.55, 1.12]) mesh(rbox(2.7, 0.12, 0.07, 0.02, 0.012), frame, dk, 0, y, z); for (const x of [-1.3, 1.3]) mesh(rbox(0.08, 0.95, 0.62, 0.02, 0.012), frame, dk, x, 0.84, 0);
  const tubeM = std("#c4532c", { roughness: 0.55, side: THREE.DoubleSide }); for (let k = 0; k < 5; k++) { mesh(lathe([[0, 0.37], [0.19, 0.37], [0.19, 1.42], [0.155, 1.42], [0.155, 0.5]], 32), tubeM, dk, -1 + k * 0.5, 0, 0).castShadow = false; const b = mesh(new THREE.TorusGeometry(0.192, 0.014, 8, 32), blackM(), dk, -1 + k * 0.5, 1.33, 0); b.rotation.x = Math.PI / 2; }
  F.b = SHOTS.map((s) => [burst(s, false), burst(s, true)]); F.b.forEach((p) => g.add(...p));
  const gt = picture(128, 128, (c) => { const l = c.createRadialGradient(64, 64, 0, 64, 64, 64); l.addColorStop(0, "rgba(255,250,230,1)"); l.addColorStop(0.2, "rgba(255,205,120,.75)"); l.addColorStop(1, "rgba(255,120,40,0)"); c.fillStyle = l; c.fillRect(0, 0, 128, 128); });
  const spr = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); s.renderOrder = 6; g.add(s); return s; };
  F.trail = SHOTS.map(() => Array.from({ length: 16 }, spr)); F.flash = SHOTS.map(spr); F.light = new THREE.PointLight("#ffffff", 0, 60, 1); g.add(F.light); F.lamp = new THREE.PointLight("#ffb066", 0, 12, 1.6); F.lamp.position.set(-2.6, 3.2, 3.2); g.add(F.lamp);
}
const NA = new THREE.Color();
function poseNight(t, S) {
  const px = S.renderer.domElement.height; F.mir.material.uniforms.uT.value = t; let li = 0; F.lamp.intensity = 60;
  SHOTS.forEach((s, k) => {
    const q = t - s.t, m = mouth(s.tube), b = q - UP_T; F.b[k].forEach((o) => { o.visible = b > 0.02 && b < 3.9; o.material.uniforms.uT.value = Math.max(0, b); o.material.uniforms.uPx.value = px; });
    F.trail[k].forEach((p, j) => { const u = q - j * 0.045, w = clamp(u / UP_T), on = q > 0 && u > 0 && q < UP_T + 0.25; p.visible = on; if (!on) return; const e = 1 - (1 - w) * (1 - w); p.position.set(lerp(m.x, s.c.x, w) + 0.05 * Math.sin(j * 3 + t * 20) * (j / 8), lerp(m.y, s.c.y, e), lerp(m.z, s.c.z, w)); p.scale.setScalar(0.62 * (1 - j / 17)); p.material.opacity = 0.9 * (1 - j / 16) * (1 - clamp((q - UP_T) / 0.25)); });
    const f = F.flash[k], up = Math.exp(-14 * Math.max(0, q)) * (q > 0 ? 1 : 0), bo = b > 0 ? Math.exp(-7 * b) : 0; f.visible = up > 0.01 || bo > 0.01; if (bo > 0.01) { f.position.copy(s.c); f.scale.setScalar(6); f.material.opacity = bo; } else { f.position.copy(m); f.scale.setScalar(1.7); f.material.opacity = up; }
    const p = b > 0 ? Math.exp(-1.1 * b) : 0; if (p > li) { li = p; F.light.position.copy(s.c); F.light.color.copy(NA.set(s.a)).lerp(NA.set("#ffffff"), 0.35); }
  });
  F.light.intensity = 26 * li;
}

// ------------------------------------------------------------------ a set mousetrap; the pencil sets it off
const T = {};
function buildTrap(scene) {
  const g = T.g = new THREE.Group(); scene.add(g); const t = T.t = new THREE.Group(); g.add(t); const st = std("#c7ccd2", { metalness: 1, roughness: 0.28 }), cu = std("#c98a55", { metalness: 1, roughness: 0.3 }), W = 0.62, L = 1.32, y = 0.33;
  mesh(rbox(3.5, 0.2, 1.65, 0.03, 0.025), real("wood", "#dcb27a", { roughness: 0.6 }), t, 0, 0.1, 0);
  const tube = (p, r, m, par, n = 90, soft = 0.0) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, "catmullrom", soft), n, r, 10), m, par);
  tube([V(0, y, -0.76), V(0, y, 0.76)], 0.04, st, t, 4); for (const s of [-1, 1]) { const b = mesh(new THREE.TorusGeometry(0.055, 0.022, 10, 20, Math.PI), st, t, 0, y - 0.005, s * 0.7); b.rotation.y = Math.PI / 2; for (const d of [-1, 1]) mesh(cyl(0.022, 0.022, 0.16, 10), st, t, 0, y - 0.08, s * 0.7 + d * 0.055); }
  for (const s of [-1, 1]) { const p = [V(0.95, 0.225, s * 0.52)]; const N = 6; for (let k = 0; k <= 26 * N; k++) { const a = -Math.PI / 2 + k / 26 * Math.PI * 2; p.push(V(0.105 * Math.cos(a), y + 0.105 * Math.sin(a), s * (0.52 - 0.3 * k / 26 / N))); } tube(p, 0.024, cu, t, 420); }
  const h = T.h = new THREE.Group(); h.position.y = y; t.add(h); tube([V(0, 0, -W), V(L * 0.55, 0, -W), V(L - 0.06, 0, -W), V(L, 0, -W + 0.06), V(L, 0, 0), V(L, 0, W - 0.06), V(L - 0.06, 0, W), V(L * 0.55, 0, W), V(0, 0, W)], 0.042, st, h, 160, 0.25);
  const bar = T.bar = new THREE.Group(); bar.position.set(-1.6, 0.27, 0); t.add(bar); tube([V(0, 0, 0), V(0.35, 0.16, 0), V(1.0, 0.18, 0), V(2.12, 0.115, 0)], 0.026, st, bar, 60, 0.5); const eye = mesh(new THREE.TorusGeometry(0.06, 0.022, 10, 24), st, t, -1.6, 0.25, 0);
  eye.rotation.y = Math.PI / 2; const pd = T.pedal = new THREE.Group(); pd.position.set(0.42, 0.24, 0); t.add(pd); mesh(rbox(0.62, 0.035, 0.44, 0.06, 0.01), cu, pd, 0.33, 0.03, 0); mesh(rbox(0.035, 0.2, 0.2, 0.03, 0.01), cu, pd, 0.04, 0.11, 0); mesh(rbox(0.11, 0.035, 0.2, 0.02, 0.01), cu, pd, 0.07, 0.205, 0);
  const sh = new THREE.Shape(); sh.moveTo(-0.2, 0); sh.lineTo(0.24, 0); sh.lineTo(0.24, 0.3); sh.closePath(); const hole = (x, yy, r) => { const p = new THREE.Path(); p.absarc(x, yy, r, 0, 7, true); sh.holes.push(p); }; hole(0.14, 0.09, 0.035); hole(0.02, 0.055, 0.025);
  mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.26, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), real("s735Cheese", "#f4bd3a", { roughness: 0.5, clearcoat: 0.2 }), pd, 0.36, 0.06, -0.13);
  const p = T.pencil = new THREE.Group(); g.add(p); const hex = (a, b, l) => new THREE.CylinderGeometry(a, b, l, 6); mesh(hex(0.085, 0.085, 6), std("#e8b21c", { roughness: 0.35, flatShading: true }), p, 0, 3.32, 0); mesh(hex(0.085, 0.024, 0.27), real("wood", "#e3c08c", { roughness: 0.7 }), p, 0, 0.185, 0); mesh(cyl(0.024, 0.003, 0.06, 12), std("#26282b", { roughness: 0.4 }), p, 0, 0.03, 0);
}
function poseTrap(set, push, jump) { // set 1 = held, 0 = shut
  T.h.rotation.z = lerp(0.2, Math.PI + 0.03, set); T.bar.rotation.z = lerp(1.9, -0.02, smooth(0.75, 1, set)); T.pedal.rotation.z = -0.1 * push; T.t.position.y = 0.16 * jump; T.t.rotation.z = 0.05 * jump;
  T.pencil.visible = push > 0; const d = lerp(3.2, 0, push), a = -0.95; T.pencil.rotation.set(0.12, 0, a); T.pencil.position.set(1.13, 0.36 + 0.16 * jump, 0.23).add(V(Math.sin(-a) * d, Math.cos(a) * d, 0.12 * d));
}

// ------------------------------------------------------------------ electrical and thermal energy: an electric kettle, then a cold spoon in a mug of hot water
const C = {}, SPLIT = 10, CUT = 9.4, HEAT = "#ff5a2a";   // SPLIT: end of the first part of scene 2; CUT: from the kettle to the mug
const glowTube = (pts, r, col, parent, wave) => { const u = { uT: { value: 0 }, uA: { value: 0 }, uC: { value: new THREE.Color(col) } }, o = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, r, 14), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: "varying vec2 vU; varying float vF; void main() { vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vF = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }", fragmentShader: `uniform float uT, uA; uniform vec3 uC; varying vec2 vU; varying float vF; void main() { float w = fract(vU.x * ${wave}. - uT), k = smoothstep(.0, .35, w) * smoothstep(.75, .4, w); gl_FragColor = vec4(uC * (.10 + 1.5 * k) * uA * vF * vF, 1.); }` }), parent); o.castShadow = o.receiveShadow = false; o.renderOrder = 7; return u; };
LOOKS.s735Tile = `vec2 c = vec2(q.x / 1.5 + .5 * mod(floor(q.y / .75), 2.), q.y / .75), f = fract(c), id = floor(c); float e = min(min(f.x, 1. - f.x) * 2., min(f.y, 1. - f.y)), j = smoothstep(.018, .05, e); hgt = .035 * j + .004 * vn(q * 3.); tint = mix(vec3(.55, .54, .52), vec3(.96 + .07 * h3(vec3(id, 1.))), j);`;
function buildHeat(scene) {
  const g = C.g = new THREE.Group(), a = C.a = new THREE.Group(), b = C.b = new THREE.Group(); scene.add(g); g.add(a, b); mesh(new THREE.BoxGeometry(26, 9, 0.2), real("s735Tile", "#9db3b2", { roughness: 0.2, clearcoat: 0.6 }), g, 0, 4.5, -2.1).castShadow = false;
  C.k = kettle(a); C.k.g.position.y = 0.02; const pl = std("#f4f4f0", { roughness: 0.3 }); mesh(rbox(0.86, 0.86, 0.09, 0.05), pl, a, -3.0, 1.35, -1.95); mesh(rbox(0.4, 0.46, 0.3, 0.08), std("#26292d", { roughness: 0.45 }), a, -3.0, 1.3, -1.76); mesh(rbox(0.16, 0.24, 0.05, 0.02), std("#c22a22", { roughness: 0.4 }), a, -2.7, 1.62, -1.89);
  const P = [V(-3.0, 1.12, -1.66), V(-3.0, 0.7, -1.6), V(-2.92, 0.2, -1.4), V(-2.6, 0.065, -1.0), V(-1.9, 0.065, -0.35), V(-1.25, 0.065, -0.15), V(-0.78, 0.1, -0.05)]; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 120, 0.055, 14), std("#202327", { roughness: 0.5 }), a); C.cur = glowTube(P, 0.085, "#ffd23a", a, 5);
  const hm = () => new THREE.ShaderMaterial({ uniforms: { uA: { value: 0 }, uT: { value: 0 }, uC: { value: new THREE.Color(HEAT) } }, transparent: true, depthWrite: false, vertexShader: "varying vec3 vP; varying float vF; void main() { vP = position; vec4 p = modelViewMatrix * vec4(position, 1.); vF = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }", fragmentShader: "uniform float uA, uT; uniform vec3 uC; varying vec3 vP; varying float vF; void main() { float n = .5 + .5 * sin(vP.y * 7. - uT * 1.6 + 2. * sin(vP.x * 4. + uT) + vP.z * 3.); gl_FragColor = vec4(mix(uC, vec3(1., .55, .16), .55 * n), uA * (.50 + .16 * n) * smoothstep(0., .6, vF));\n#include <colorspace_fragment>\n }" });
  C.hw = mesh(cyl(0.62, 0.6, 0.86, 48), hm(), a, 0, 0.95, 0); C.hw.castShadow = C.hw.receiveShadow = false; C.hw.renderOrder = 8; C.hl = new THREE.PointLight(HEAT, 0, 4, 1.6); C.hl.position.set(0, 1.1, 0.2); a.add(C.hl);
  // glass mug and steel spoon
  const mg = new THREE.MeshPhysicalMaterial({ color: "#d9edf2", transparent: true, opacity: 0.15, roughness: 0.04, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), m = mesh(lathe([[0.001, 0.02], [0.66, 0.02], [0.72, 0.08], [0.74, 1.55], [0.72, 1.6], [0.69, 1.55], [0.67, 0.16], [0.001, 0.13]], 72), mg, b); m.renderOrder = 6; m.castShadow = false; const h = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.72, 1.3, 0), V(1.08, 1.32, 0), V(1.24, 0.95, 0), V(1.12, 0.52, 0), V(0.72, 0.42, 0)]), 50, 0.085, 16), mg, b); h.renderOrder = 6;
  const w = mesh(cyl(0.668, 0.66, 1.1, 60), new THREE.MeshPhysicalMaterial({ color: "#a9d6ea", transparent: true, opacity: 0.14, roughness: 0.03, clearcoat: 1, depthWrite: false }), b, 0, 0.71, 0); w.renderOrder = 4; w.castShadow = false; C.hm = mesh(cyl(0.65, 0.64, 1.08, 48), hm(), b, 0, 0.71, 0); C.hm.renderOrder = 7; C.hm.castShadow = C.hm.receiveShadow = false; C.st = steam(22, 0.42, 1.5, 0.6); C.st.g.position.set(0, 1.3, 0); b.add(C.st.g);
  const n = 90, k = 14, pos = [], id = []; for (let i = 0; i <= n; i++) { const y = i / n * 2.9, bowl = y < 0.72, hw = bowl ? 0.25 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, y / 0.8 + 0.001))), 0.6) : 0, W = Math.max(hw, y < 0.45 ? 0.004 : lerp(0.05, 0.1, clamp((y - 0.8) / 1.9)) * Math.sqrt(Math.max(0.0001, 1 - clamp((y - 2.78) / 0.12) ** 2))); for (let j = 0; j <= k; j++) { const v = j / k * 2 - 1; pos.push(v * W, y, bowl ? -0.12 * Math.sin(Math.PI * y / 0.72) * (1 - v * v) : -0.02 * (1 - v * v)); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const q = i * (k + 1) + j; id.push(q, q + 1, q + k + 1, q + 1, q + k + 2, q + k + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(id); G.computeVertexNormals(); C.u = { value: -1 };
  const sm = new THREE.MeshStandardMaterial({ color: "#d3d8dc", metalness: 0.75, roughness: 0.26, side: THREE.DoubleSide }); sm.onBeforeCompile = (s) => { s.uniforms.uH = C.u; s.vertexShader = "varying float vY;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vY = position.y;"); s.fragmentShader = "varying float vY; uniform float uH;\n" + s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n { float hk = smoothstep(uH + .55, uH - .55, vY); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.75, .10, .02), .85 * hk); totalEmissiveRadiance += vec3(.95, .13, .02) * .42 * hk; }"); }; C.sp = mesh(G, sm, b); C.sp.scale.setScalar(0.82);
}
function poseHeat(t) {
  const mug = t >= CUT; C.a.visible = !mug; C.b.visible = mug;
  if (!mug) { const on = seg(t, 0.6, 1.4), h = lin(t, 1.2, 7.2), T = 20 + 80 * h; C.cur.uA.value = on; C.cur.uT.value = t * 1.1; C.k.set(t, smooth(0.7, 1, h), T, smooth(0.6, 1, h) * 0.8); const g = smooth(0.05, 0.95, h); C.hw.material.uniforms.uA.value = 0.85 * g; C.hw.material.uniforms.uT.value = t; C.hl.intensity = 2.2 * g; return; }
  const q = t - CUT, dn = seg(q, 0.5, 1.5); C.hm.material.uniforms.uA.value = 0.9; C.hm.material.uniforms.uT.value = t; C.st.set(t, 0.32); C.sp.position.set(lerp(0.75, 0.32, dn), lerp(2.1, 0.2, dn), 0.12); C.sp.rotation.set(-0.06, 0, lerp(0.42, 0.3, dn)); C.u.value = lerp(-0.6, 2.6, lin(q, 1.3, 4.9));
}

const RUN = [-0.3, 1.25, 0];
export default {
  id: "s7-3-5", book: "s7", sec: "3.5", poster: 1, title: { en: "Where does a marble get its energy?", vi: "Viên bi lấy năng lượng từ đâu?" },
  scenes: [
    { name: "Question", dur: 7.5, en: "The marble suddenly shoots up the slope. Where does its energy come from?", vi: "Viên bi đang nằm yên, rồi bỗng lao đi và leo lên dốc. Năng lượng của nó từ đâu ra?", caps: [[0.8, 7.5, "Where does the marble get its <b>energy</b>?"]],
      cam: [[0, [-1.2, 2.1, 4.6], [-2.1, 0.75, 0]], [3.4, [-0.9, 2.1, 5.0], [-1.7, 0.85, 0]], [6.6, [1.4, 3.0, 8.8], [0.1, 1.35, 0]], [7.5, [1.5, 3.0, 8.8], [0.2, 1.35, 0]]] },
    { name: "Store to store", dur: SPLIT + 13.5, flow: true, en: "A squeezed spring stores elastic potential energy. Let go, and it changes to kinetic energy as the marble moves. High up, the marble has gravitational potential energy.", vi: "Lò xo bị ép thì dự trữ thế năng đàn hồi. Khi thả ra (quay chậm): thế năng đàn hồi → động năng → thế năng hấp dẫn. (Màu sắc chỉ là cách vẽ năng lượng; bỏ qua phần nhỏ bị hao phí.)", caps: [[0.8, 5.2, "Squeezed spring: energy is <b>stored</b>."], [5.6, 9.7, "<b class='hi'>Elastic potential</b> energy"], [SPLIT + 0.5, SPLIT + 2.5, "Let go!"], [SPLIT + 2.6, SPLIT + 6.6, "Moving: <b style='color:#7fe3a4'>kinetic</b> energy"], [SPLIT + 6.8, SPLIT + 13.5, "High up: <b class='lo'>gravitational potential</b> energy"]],
      cam: [[0, [-1.7, 1.9, 3.3], [-2.75, 0.72, 0]], [5.0, [-2.5, 1.7, 2.7], [-2.95, 0.72, 0]], [SPLIT - 0.01, [-2.9, 1.65, 2.6], [-3.0, 0.72, 0]], [SPLIT, [-1.5, 2.7, 7.4], [-1.8, 1.4, -0.4]], [SPLIT + 3.4, [-0.9, 2.7, 7.6], [-1.0, 1.35, -0.4]], [SPLIT + 7.6, [0.6, 3.0, 9.0], [-0.1, 1.5, -0.3]], [SPLIT + 13.5, [0.9, 3.0, 8.8], [0.0, 1.5, -0.3]]] },
    { name: "Sound", dur: 10, en: "The marble makes the metal bars vibrate. Sound is not an energy store. It transfers energy away.", vi: "Bi rơi xuống các thanh kim loại, thanh rung lên và phát ra âm thanh. Âm thanh không phải là kho dự trữ: nó truyền năng lượng đi.", flow: true, caps: [[0.6, 3.8, "The <b>marble</b> falls."], [4.2, 10, "<b>Sound</b> is a <b>transfer</b>, not a store."]],
      cam: [[0, [3.4, 2.9, 5.6], [2.9, 1.75, 0]], [3.0, [4.4, 2.9, 5.9], [4.2, 1.4, 0]], [10, [5.6, 2.9, 5.9], [4.75, 1.15, 0]]] },
    { name: "Heat", dur: 14.6, flow: true, en: "The current transfers electrical energy to the kettle. Hot water stores thermal energy, which moves to the colder spoon. Boiling water and electricity are dangerous.", vi: "Dòng điện chạy trong mạch truyền điện năng (vệt vàng) đến ấm. Nước nóng dự trữ nhiệt năng (ánh đỏ), rồi truyền sang vật lạnh hơn. Màu chỉ là cách vẽ. (Cẩn thận: nước sôi và điện rất nguy hiểm.)", caps: [[0.7, 4.6, "The flow of <b>current</b> transfers <b>electrical</b> energy."], [5.0, 9.1, "Hot water stores <b class='hi'>thermal</b> energy."], [CUT + 1.0, 14.6, "It is <b>transferred</b> to a colder spoon."]],
      cam: [[0, [-2.2, 2.5, 7.4], [-1.35, 1.05, -0.4]], [4.4, [-1.4, 2.3, 7.0], [-0.95, 1.05, -0.3]], [7.4, [0.4, 2.1, 5.8], [0.05, 1.05, 0]], [CUT - 0.01, [0.5, 2.1, 5.7], [0.05, 1.05, 0]], [CUT, [0.9, 2.5, 6.2], [0.05, 1.2, 0]], [14.6, [-0.5, 2.3, 5.9], [-0.1, 1.2, 0]]] },
    { name: "Firework", dur: 10.4, en: "A firework stores chemical energy. Light and sound transfer it to you. Only experts should set off fireworks.", vi: "Thuốc pháo hoa dự trữ hóa năng. Khi nổ, ánh sáng và âm thanh truyền năng lượng đến em. (Chỉ người có chuyên môn mới được bắn pháo hoa.)", caps: [[0.6, 10.4, "A firework stores <b class='hi'>chemical</b> energy."], [4.0, 10.4, "<b>Light</b> and <b>sound</b> transfer it."]],
      cam: [[0, [1.8, 2.4, 5.6], [0, 1.0, 0]], [1.0, [1.7, 2.3, 5.7], [0, 1.1, 0]], [3.0, [0.4, 2.2, 13.4], [0, 4.7, -6]], [10.4, [-0.4, 2.2, 15.0], [0, 4.8, -6]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Nothing moves in this mousetrap, but its spring is twisted. Which energy store is this?", ans: "Right! It is elastic potential energy.", vi: "Bẫy chuột đã được giương: không có gì chuyển động, nhưng lò xo đang bị xoắn. Đó là kho năng lượng nào? (Đừng chạm tay vào bẫy thật!)", caps: [[0.6, 10, "This mousetrap is set. Nothing moves."], [2.6, 10, "Which <b>energy store</b>?"], [10.5, 14, "<b class='big'>Elastic potential!</b>"]],
      cam: [[0, [1.6, 2.6, 4.6], [0, 0.3, 0]], [10, [-1.0, 2.5, 4.7], [0, 0.3, 0]], [10.01, [1.2, 2.2, 4.4], [0.15, 0.45, 0]], [14, [0.7, 2.2, 4.4], [0.15, 0.45, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S, day = room(), tb = bench(24, 9, "#7a6756"); scene.add(tb); buildRun(scene); buildBells(scene); buildNight(scene); buildTrap(scene); buildHeat(scene); Object.assign(S.key.shadow.camera, { left: -8, right: 8 }); S.key.shadow.camera.updateProjectionMatrix();
    return function frame(K, T0) {
      const k = K === 1 ? (T0 < SPLIT ? 1 : 2) : K === 2 ? 3 : K === 3 ? 6 : K, t = k === 2 ? T0 - SPLIT : T0, ht = k === 6;
      const n = k === 4, tr = k === 5; scene.background = n ? F.sky : day; tb.visible = !n; F.g.visible = n; T.g.visible = tr; C.g.visible = ht; M.g.visible = !n && !tr && !ht; X.g.visible = M.g.visible && k !== 1; M.tubes.visible = k === 2; S.key.intensity = n ? 0.12 : 2.3; S.hemi.intensity = n ? 0.12 : 0.45; S.rim.intensity = n ? 0.5 : 2.0; S.fill.intensity = n ? 0.05 : 0.6; scene.environmentIntensity = n ? 0.1 : 0.6;
      if (n) return poseNight(t, S); if (ht) return poseHeat(t);
      if (tr) { const q = t - 10; return poseTrap(t < 10 ? 1 : 1 - Math.pow(lin(q, 1.5, 1.72), 1.6), t < 10 ? 0 : seg(q, 0.2, 1.5), q > 1.7 ? Math.max(0, Math.sin((q - 1.7) * 9)) * Math.exp(-5 * (q - 1.7)) * 1.6 : 0); }
      if (k === 0) { const p = seg(t, 2.4, 4.2), q = t - 4.5, r = FAST.at(q), x = q <= 0 ? lerp(FREE, SQ, p) : SQ + Math.min(AMP, r.s); poseBells(-1, camera); return poseRun({ x, s: q <= 0 ? 0 : r.s, p: q <= 0 ? [x + R, Y0 + R] : null, turn: q <= 0 ? (x - SQ) / R : null, glow: 0 }); }
      if (k === 1) { const p = seg(t, 1.4, 4.8), x = lerp(FREE, SQ, p); return poseRun({ x, p: [x + R, Y0 + R], turn: (x - SQ) / R, glow: p * p }); }
      if (k === 2) { const r = SLOW.at(t - 1.6); poseBells(-1, camera); return poseRun({ x: SQ + Math.min(AMP, r.s), s: r.s, glow: r.el, level: [r.el, r.ki, r.gr] }); }
      const q = t - 1.7, a = 2 * (XE - 2.3) / 1.25 ** 2, u = clamp(q / 1.25) * 1.25, e = q - 1.25; const x = 2.3 + a * u * u / 2, p = e > 0 ? fall(e) : [x, top(x) + R]; poseBells(e, camera); poseRun({ x: FREE, p, turn: (p[0] - SQ) / R, pin: seg(t, 0.8, 1.8) });
    };
  }
};

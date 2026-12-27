// Film "What will the drones draw?" - Mathematics 8, topic 11.2 Plotting graphs (a drone light show over a lake: every drone is one point of y = 4x + 2).
// Every place comes from f(x) and the scale of the grid. Exports the drone, the dusk lake and the light beam.
import { THREE, V, seg, lin, lerp, clamp, rng, real, mesh, sphere, cyl, std, UP } from "./core.js";
import { rbox } from "./lab-emag.js";
import { rich, join } from "./m7-11-3.js";

const F = "'Segoe UI', system-ui, -apple-system, sans-serif", BLUE = "#7cc4ff", ORANGE = "#ffb04d", WHITE = "#ffffff", num = (n) => String(n).replace("-", "−");
const A = 4, B = 2, f = (x) => A * x + B, XS = [-2, -1, 0, 1, 2, 3], N = XS.length, QX = -3, STEP = 4;   // the function, the values of x in the table, the scale: one square up = 4
const CX = 1.7, CY = 0.95, OX = 0, OY = 3.85, LOW = -3, TOP = 4;   // one square of the grid; the origin; the panel goes from 3 squares down to 4 squares up
const PX = (x) => OX + x * CX, PY = (y, s = CY / STEP) => OY + y * s;
const BAT = (t) => 100 - 5 * t, LAND = 20, TL = (100 - LAND) / 5;   // battery of a drone; it lands at 20 %

/** colours of the evening sky, also used for its mirror image in the water */
const SKY = `
  float h2(vec2 p) { p = fract(p * vec2(.3183, .3678) + .1); p *= 17.; return fract(p.x * p.y * (p.x + p.y) * 7.); }
  float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  vec3 skyCol(vec3 d, float st) { float h = max(d.y, 0.), az = atan(d.x, -d.z), w = exp(-az * az * .9);
    vec3 c = mix(mix(vec3(.16, .15, .27), vec3(.95, .42, .20), w), vec3(.075, .10, .24), smoothstep(0., .16, h)); c = mix(c, vec3(.012, .022, .075), smoothstep(.10, .55, h));
    float n = 0., a = .5; vec2 p = vec2(az * 3., h * 22.); for (int i = 0; i < 4; i++) { n += a * n2(p); p = p * 2.1 + 3.; a *= .5; } c = mix(c, mix(vec3(.12, .10, .20), vec3(.80, .30, .22), w) * .75, smoothstep(.50, .75, n) * smoothstep(.02, .06, h) * (1. - smoothstep(.12, .3, h)) * .8);
    if (st > 0.) { vec2 g = vec2(az * 60., d.y * 60.), o = floor(g); float r = h2(o); vec2 q = fract(g) - .5 - .3 * vec2(h2(o + 3.) - .5, h2(o + 5.) - .5); c += st * step(.93, r) * smoothstep(.09, .0, length(q)) * (.4 + 6. * (r - .93)) * smoothstep(.14, .3, h); }
    float m = .020 + .030 * n2(vec2(az * 5., 2.)) + .012 * n2(vec2(az * 17., 7.)); if (d.y < m) { c = mix(vec3(.020, .024, .045), vec3(.10, .06, .07), w * .6); vec2 g = vec2(az * 260., d.y * 330.), o = floor(g); float r = h2(o + 11.); if (d.y < .011 && st > 0.) c += step(.90, r) * smoothstep(.35, .7, n2(vec2(az * 9., 3.))) * vec3(1., .72, .36) * smoothstep(.45, .1, length(fract(g) - .5)) * (.3 + 8. * (r - .9)); } return c; }
`;
/** evening lake with sky, far shore and stars. set(time, lamps): lamps = [[position, colour, strength], ...] are mirrored in the water (at most 8) */
export function duskLake(scene) {
  const vs = "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: vs, fragmentShader: "varying vec3 vW;" + SKY + "void main() { gl_FragColor = vec4(skyCol(normalize(vW - vec3(0., 2., 0.)), 1.), 1.);\n#include <colorspace_fragment>\n }" })); dome.renderOrder = -5; dome.frustumCulled = false; scene.add(dome);
  const u = { uT: { value: 0 }, uP: { value: [...Array(8)].map(() => new THREE.Vector4(0, 9, 0, 0)) }, uC: { value: [...Array(8)].map(() => new THREE.Color("#fff")) } };
  const w = mesh(new THREE.CircleGeometry(290, 64), new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: "varying vec3 vW; uniform float uT; uniform vec4 uP[8]; uniform vec3 uC[8];" + SKY + `
    void main() { vec3 v = cameraPosition - vW; float D = length(v); v /= D; vec2 p = vW.xz, g = vec2(0.), q = p, d = vec2(.8, .6); float f = 1.3, a = .055;
      for (int i = 0; i < 5; i++) { float ph = dot(q, d) * f + uT * (.7 + .25 * float(i)) + 2.6 * n2(p * .35 + float(i) * 3.); g += d * cos(ph) * a; d = vec2(d.x * .47 - d.y * .88, d.x * .88 + d.y * .47); f *= 1.75; a *= .74; }
      g *= 1. / (1. + D * .035); vec3 n = normalize(vec3(-g.x, 1., -g.y)), r = reflect(-v, n); r.y = abs(r.y); float fr = .05 + .95 * pow(1. - max(dot(n, v), 0.), 4.);
      vec3 c = mix(vec3(.006, .016, .030), skyCol(r, 0.), clamp(fr * 1.25, 0., 1.)); for (int i = 0; i < 8; i++) { vec3 l = normalize(uP[i].xyz - vW); float k = max(dot(r, l), 0.); c += uC[i] * uP[i].w * (pow(k, 700.) * 1.6 + pow(k, 60.) * .05); }
      gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n }` }), scene); w.rotation.x = -Math.PI / 2; w.castShadow = w.receiveShadow = false;
  return { dome, water: w, set(t, L) { u.uT.value = t; for (let i = 0; i < 8; i++) { const l = L[i]; if (!l) { u.uP.value[i].w = 0; continue; } u.uP.value[i].set(l[0].x, l[0].y, l[0].z, l[2]); u.uC.value[i].set(l[1]); } } };
}
let GLOW = null;
const glowTex = () => { if (GLOW) return GLOW; const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, "rgba(255,255,255,1)"], [0.12, "rgba(255,255,255,.75)"], [0.35, "rgba(255,255,255,.18)"], [1, "rgba(255,255,255,0)"]].forEach(([p, k]) => r.addColorStop(p, k)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); GLOW = new THREE.CanvasTexture(c); GLOW.colorSpace = THREE.SRGBColorSpace; return GLOW; };
const at = (g, x, y, z) => g.translate(x, y, z);
/** quadcopter, 1 wide, its feet at y = 0; light(0..1) switches the lamp below it on, spin(angle, 0..1 blur) turns the propellers */
export function drone(parent, color = "#ffe08a") {
  const g = new THREE.Group(); parent.add(g); const body = [], dark = [], P4 = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * 0.33, b * 0.31]);
  body.push(at(rbox(0.25, 0.10, 0.40, 0.045, 0.03), 0, 0.205, 0), at(rbox(0.17, 0.05, 0.25, 0.03, 0.02), 0, 0.265, -0.02)); for (const [x, z] of P4) { const L = Math.hypot(x, z), a = new THREE.CapsuleGeometry(0.026, L * 0.78, 6, 12); a.rotateX(Math.PI / 2); a.scale(1.25, 0.8, 1); a.translate(0, 0, L * 0.55); a.rotateY(Math.atan2(x, z)); body.push(at(a, 0, 0.215, 0)); dark.push(at(cyl(0.05, 0.055, 0.085, 20), x, 0.245, z), at(cyl(0.014, 0.014, 0.05, 10), x, 0.30, z), at(new THREE.CapsuleGeometry(0.013, 0.17, 4, 8), x * 0.98, 0.10, z * 0.98)); }
  const cam = new THREE.SphereGeometry(0.055, 20, 14); dark.push(at(cam, 0, 0.165, 0.19)); mesh(join(body), new THREE.MeshPhysicalMaterial({ color: "#e4e8ec", roughness: 0.35, clearcoat: 0.6 }), g); mesh(join(dark), std("#23272d", { roughness: 0.4, metalness: 0.3 }), g);
  const prop = P4.map(([x, z]) => { const o = new THREE.Group(); o.position.set(x, 0.325, z); g.add(o); const b = new THREE.CapsuleGeometry(0.016, 0.33, 4, 10); b.rotateZ(Math.PI / 2); b.scale(1, 0.28, 1.5); mesh(b, std("#1a1d22"), o); const d = mesh(new THREE.CircleGeometry(0.19, 32), new THREE.MeshBasicMaterial({ color: "#c9d6e4", transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide }), o); d.rotation.x = -Math.PI / 2; d.castShadow = d.receiveShadow = false; return [o, d]; });
  const M = new THREE.MeshBasicMaterial({ color, toneMapped: false }), lamp = mesh(new THREE.SphereGeometry(0.075, 24, 14), M, g, 0, 0.135, 0), off = new THREE.Color("#4a4f57"), on = new THREE.Color(color); lamp.castShadow = false; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.position.set(0, 0.135, 0.1); s.scale.setScalar(1.5); g.add(s);
  const tip = [[0.4, "#3bff7a"], [-0.4, "#ff4b3e"]].map(([x, c]) => mesh(sphere(0.02, 10, 8), new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), g, x * 0.9, 0.215, 0.34));
  return { g, C: V(0, 0.135, 0), color, light(k) { M.color.copy(off).lerp(on, k); s.material.opacity = k; s.visible = k > 0.01; tip.forEach((o) => { o.visible = k > 0.3; }); }, spin(a, k) { prop.forEach(([o, d], i) => { o.rotation.y = a * (i % 2 ? 1 : -1) + i; d.visible = k > 0.05; d.material.opacity = 0.17 * k; }); } };
}
/** straight beam of light: set(a, b, 0..1) grows it from a */
export function beam(parent, color, r = 0.035, glow = 4) {
  const g = new THREE.Group(); parent.add(g); const G = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); G.translate(0, 0.5, 0); const a = mesh(G, new THREE.MeshBasicMaterial({ color, toneMapped: false }), g), b = mesh(G, new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }), g), D = V(0, 0, 0); for (const o of [a, b]) o.castShadow = o.receiveShadow = false;
  return { g, set(p, q, k = 1) { g.visible = k > 0.004; if (!g.visible) return; D.copy(q).sub(p); const L = D.length() * k; g.position.copy(p); g.quaternion.setFromUnitVectors(UP, D.normalize()); a.scale.set(r, L, r); b.scale.set(r * glow, L, r * glow); } };
}
const pic = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const word = (g, s, x, y, px, col, w = 800, al = "center") => { g.font = w + " " + px + "px " + F; g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y + px * 0.04); };

// ---- the jetty and the table of values
const JZ = 9.2, JY = 0.62, COL = 1.25, HEAD = 2.3, TW = HEAD + N * COL, TH = 1.72, colX = (i) => -TW / 2 + HEAD + (i + 0.5) * COL;
// ---- the screen of the remote control
const SW = 4.6, SH = 3.0, GX0 = -1.62, GX1 = 2.0, GY0 = -0.92, GY1 = 1.18, sx = (t) => GX0 + (GX1 - GX0) * t / 20, sy = (b) => GY0 + (GY1 - GY0) * b / 100;

const FAR = [[0.5, 3.7, 17.4], [0, 4.0, 0]];
export default {
  id: "m8-11-2", book: "8", sec: "11.2", poster: 3, title: { en: "What will the drones draw?", vi: "Đàn drone sẽ vẽ ra hình gì?" },
  scenes: [
    { name: "Question", dur: 7.5, stack: true, en: "Six drones follow the same function. What shape will they draw?", vi: "Sáu chiếc drone chờ bên hồ. Chúng bay theo hàm số y = 4x + 2: hình gì sẽ hiện ra trên trời?", caps: [[0.8, 7.5, "<b>Function</b>: y = 4x + 2"], [2.8, 7.5, "What will 6 drones draw?"]],
      cam: [[0, [-4.2, 2.3, 14.4], [0.7, 1.05, 8.6]], [7.5, [2.6, 2.9, 17.2], [1.0, 1.4, 8.6]]] },
    { name: "Table", dur: 15, flow: true, en: "Make a table. Choose values of x and put each one into the function to find y. Be careful with negative numbers.", vi: "Lập bảng giá trị: chọn các giá trị x, thay từng số vào hàm số để tính y. Cẩn thận với số âm.", caps: [[0.8, 3.6, "Make a <b>table of values</b>."], [3.8, 7.4, "x = <b class='lo'>−2</b>: y = 4 × −2 + 2 = <b class='hi'>−6</b>"], [7.6, 10.8, "x = <b class='lo'>3</b>: y = 4 × 3 + 2 = <b class='hi'>14</b>"], [11, 15, "Each column gives one point <b>(x, y)</b>."]],
      cam: [[0, [-0.8, 7.8, 20.0], [0, 0.6, 9.9]], [15, [0.5, 8.0, 19.8], [0, 0.6, 9.9]]] },
    { name: "Scale", dur: 10.5, flow: true, en: "The y values go from minus 6 to 14. To fit them, one square up stands for 4 units.", vi: "Số y lớn nhất là 14, nhỏ nhất là −6. Mỗi ô một đơn vị thì không đủ chỗ, nên chọn tỉ lệ: mỗi ô dọc ứng với 4 đơn vị.", caps: [[0.8, 4.4, "1 square = 1? Two points are <b>off the grid</b>."], [4.8, 10.5, "Choose a <b>scale</b>: 1 square up = <b class='hi'>4</b>"]],
      cam: [[0, [-1.4, 3.4, 17.6], [0, 4.0, 0]], [10.5, FAR[0], FAR[1]]] },
    { name: "Plot", dur: 19, flow: true, en: "To plot a point, go across for x, then up or down for y. Plot the others in the same way. They all lie on a straight line.", vi: "Đánh dấu (plot) từng điểm: đi ngang theo x, rồi đi lên hoặc xuống theo y. Mọi điểm nằm trên cùng một đường thẳng.", caps: [[0.8, 4.9, "<b>Plot</b> (−2, −6): <b class='lo'>2 left</b>, <b class='hi'>6 down</b>"], [5.1, 9.2, "<b>Plot</b> (3, 14): <b class='lo'>3 right</b>, <b class='hi'>14 up</b>"], [9.4, 12.8, "Then plot the other points."], [13, 19, "All the points lie on <b>a straight line</b>."]],
      cam: [[0, FAR[0], FAR[1]], [12.5, [-0.5, 3.6, 17.2], [0, 4.0, 0]], [19, [0.9, 3.3, 17.0], [0, 4.0, 0]]] },
    { name: "Battery", dur: 12, flow: true, en: "In this example, the battery loses 5% every minute. The graph shows when 20% is left and the drone must land.", vi: "Trong đời thật: pin giảm 5% mỗi phút (số liệu ví dụ), b = 100 − 5t. Đồ thị cho biết khi nào pin còn 20% và drone phải hạ cánh.", caps: [[0.8, 5.4, "Battery left: <b>b = 100 − 5t</b>"], [5.8, 12, `Land at 20%: after <b class='hi'>${TL} minutes</b>`]],
      cam: [[0, [-1.3, 7.7, 15.6], [0.05, 1.5, 9.35]], [12, [0.6, 7.9, 15.2], [0.05, 1.5, 9.35]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Put minus 3 into the function for x. Multiply first, then add. What is y?", ans: "Right! Minus twelve plus 2 is minus 10.", vi: "Thay x = −3 vào hàm số. Nhân trước, cộng sau.", caps: [[0.6, 10, "Pink drone: <b class='lo'>x = −3</b> in y = 4x + 2. Find <b class='hi'>y</b>."], [10.5, 14, `4 × −3 + 2 = <b class='big'>${num(f(QX))}</b>`]],
      cam: [[0, [-0.9, 3.5, 17.2], [-0.2, 4.0, 0]], [14, [0.6, 3.6, 17.2], [-0.2, 4.0, 0]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S, lake = duskLake(scene); S.camera.far = 400; S.camera.updateProjectionMatrix(); scene.background = new THREE.Color("#060a18");
    const LAMP = ["#ffd479", "#ffd479", "#ffd479", "#ffd479", "#ffd479", "#ffd479", "#ff8fc0"], D = [...XS, QX].map((x, i) => drone(scene, LAMP[i]));
    // jetty: planks on posts
    const jet = new THREE.Group(); scene.add(jet); const wood = ["#8d7259", "#7c644e", "#997d63"].map((c) => real("wood", c, { roughness: 0.75 })); for (let k = 0; k < 24; k++) { const p = mesh(rbox(30, 0.12, 0.36, 0.02, 0.015), wood[k % 3], jet, ((k * 7) % 5 - 2) * 0.6, JY - 0.06, JZ - 1.6 + k * 0.385); p.receiveShadow = true; } for (const x of [-9, -4.5, 0, 4.5, 9]) for (const z of [JZ - 1.75]) mesh(cyl(0.14, 0.16, 1.7, 20), wood[1], jet, x, 0.05, z);
    // light panel with the table of values, standing on the front of the jetty; a landing mat for each drone
    const tb = new THREE.Group(); scene.add(tb); tb.position.set(0, JY + 0.09, JZ + 3.3); tb.rotation.x = -1.22; const K = 200, panel = (w, h, draw, x, y, z = 0.052, em = 1) => { const o = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: pic(Math.round(w * K), Math.round(h * K), (g) => draw(g, w * K, h * K)), transparent: true, depthWrite: false, toneMapped: false }), tb, x, y, z); o.castShadow = o.receiveShadow = false; o.renderOrder = Math.round(z * 1000); return o; };
    mesh(rbox(TW + 0.24, TH + 0.24, 0.1, 0.06, 0.04), std("#15181d", { roughness: 0.45, metalness: 0.4 }), tb, 0, TH / 2, 0);
    panel(TW, TH, (g, w, h) => { g.fillStyle = "#0b1622"; g.fillRect(0, 0, w, h); g.fillStyle = "#12354f"; g.fillRect(0, 0, w, h / 2); g.fillStyle = "#4a2e10"; g.fillRect(0, h / 2, w, h / 2); g.strokeStyle = "#dfe9f2"; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6); g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); for (let i = 0; i < N; i++) { const x = (HEAD + i * COL) * K; g.moveTo(x, 0); g.lineTo(x, h); } g.stroke(); word(g, "x", HEAD * K / 2, h / 4, 124, BLUE, "italic 800"); word(g, "y = 4x + 2", HEAD * K / 2, h * 0.75, 82, ORANGE, "800"); }, 0, TH / 2);
    const cx = XS.map((x, i) => panel(COL - 0.1, TH / 2 - 0.1, (g, w, h) => word(g, num(x), w / 2, h / 2, 118, BLUE), colX(i), TH * 0.75, 0.056)), cy = XS.map((x, i) => panel(COL - 0.1, TH / 2 - 0.1, (g, w, h) => word(g, num(f(x)), w / 2, h / 2, 118, ORANGE), colX(i), TH * 0.25, 0.056)), hi = panel(COL, TH, (g, w, h) => { g.strokeStyle = "#ffffff"; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); }, 0, TH / 2, 0.06);
    const mats = XS.map((x, i) => { const o = mesh(cyl(0.54, 0.54, 0.02, 48), std("#22384e", { roughness: 0.9 }), scene, colX(i), JY + 0.012, JZ - 0.35), r = mesh(new THREE.TorusGeometry(0.47, 0.018, 8, 60), new THREE.MeshBasicMaterial({ color: "#a8d8ff", toneMapped: false }), o, 0, 0.012, 0); r.rotation.x = Math.PI / 2; r.scale.z = 0.4; r.castShadow = false; return o; });
    // the grid in the air
    const grid = new THREE.Group(); scene.add(grid); const gm = (o, c = "#9fd0ff") => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false }), box = (w, h, m) => { const o = mesh(new THREE.BoxGeometry(w, h, 0.012), m, grid); o.castShadow = o.receiveShadow = false; return o; }, X0 = -3.45, X1 = 3.6, wide = (X1 - X0) * CX, mid = PX((X0 + X1) / 2), high = (TOP - LOW + 0.5) * CY, midY = OY + (LOW + TOP) / 2 * CY;
    for (let x = -3; x <= 3; x++) if (x) box(0.022, high, gm(0.55)).position.set(PX(x), midY, -0.02); const ax = gm(0.95, "#ffffff"); box(wide, 0.045, ax).position.set(mid, OY, 0); box(0.045, high, ax).position.set(OX, midY, 0); [[PX(X1), OY, -Math.PI / 2], [OX, midY + high / 2, 0]].forEach(([x, y, a]) => { const c = mesh(new THREE.ConeGeometry(0.11, 0.26, 20), ax, grid, x, y, 0); c.rotation.z = a; c.castShadow = false; });
    const rows = []; for (let y = LOW * STEP; y <= TOP * STEP; y++) if (y) rows.push({ y, m: box(wide, 0.022, gm(0.55)), c: rich(scene, [[num(y), ORANGE]], { h: 0.056, bg: "rgba(6,12,28,.55)" }) }); rows.forEach((r) => { r.m.position.x = mid; });
    const nx = [-3, -2, -1, 1, 2, 3].map((x) => ({ x, c: rich(scene, [[num(x), BLUE]], { h: 0.056, bg: "rgba(6,12,28,.55)" }) })), lx = rich(scene, [["x", BLUE]], { h: 0.07, bg: "rgba(6,12,28,.55)" }), ly = rich(scene, [["y", ORANGE]], { h: 0.07, bg: "rgba(6,12,28,.55)" });
    const tagP = (x, y) => rich(scene, [["(", WHITE], [num(x), BLUE], [", ", WHITE], [num(y), ORANGE], [")", WHITE]], { h: 0.07 }), cp = XS.map((x) => tagP(x, f(x))), cq = tagP(QX, f(QX)), eq = rich(scene, [["y = 4x + 2", WHITE]], { h: 0.085, bg: "rgba(150,70,6,.92)" }), qm = rich(scene, [["?", WHITE]], { h: 0.11, bg: "rgba(163,35,94,.95)" });
    const across = beam(scene, "#5bb4ff", 0.045), up = beam(scene, "#ff9a2e", 0.045), line = beam(scene, "#fff0b8", 0.04, 5), ringG = new THREE.TorusGeometry(0.2, 0.03, 12, 40), rings = [0, N - 1].map((i) => { const o = mesh(ringG, new THREE.MeshBasicMaterial({ color: "#ffe08a", toneMapped: false }), scene); o.castShadow = false; return o; });
    // the remote control with its screen
    const rc = new THREE.Group(); scene.add(rc); rc.position.set(0, JY + 1.2, JZ + 0.2); rc.rotation.x = -0.86; const shell = new THREE.MeshPhysicalMaterial({ color: "#2b3036", roughness: 0.55, clearcoat: 0.3 }); mesh(rbox(SW + 0.34, SH + 0.3, 0.2, 0.16, 0.08), shell, rc, 0, 0, -0.12); for (const s of [-1, 1]) { mesh(rbox(1.35, SH + 0.55, 0.42, 0.4, 0.14), shell, rc, s * (SW / 2 + 0.78), -0.05, -0.12); const st = new THREE.Group(); rc.add(st); st.position.set(s * (SW / 2 + 0.78), 0.5, 0.09); const ba = mesh(cyl(0.4, 0.44, 0.06, 40), std("#14171b", { roughness: 0.5 }), st); ba.rotation.x = Math.PI / 2; const rod = mesh(cyl(0.05, 0.06, 0.34, 16), std("#c3c9d0", { metalness: 1, roughness: 0.25 }), st, 0, 0, 0.18), cap = mesh(cyl(0.17, 0.13, 0.1, 28), std("#565e68", { roughness: 0.6 }), st, 0, 0, 0.36); rod.rotation.x = cap.rotation.x = Math.PI / 2; for (let k = 0; k < 2; k++) { const b = mesh(cyl(0.12, 0.12, 0.05, 28), std(k ? "#d85a2a" : "#6d7681", { roughness: 0.4 }), rc, s * (SW / 2 + 0.78) + (k ? 0.26 : -0.26), -0.72, 0.1); b.rotation.x = Math.PI / 2; } }
    const scr = mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ toneMapped: false, map: pic(1380, 900, (g) => { const u = 300, X = (x) => 690 + x * u, Y = (y) => 450 - y * u; g.fillStyle = "#0d1a27"; g.fillRect(0, 0, 1380, 900); g.strokeStyle = "rgba(150,195,235,.38)"; g.lineWidth = 3; for (let t = 0; t <= 20; t += 4) { g.beginPath(); g.moveTo(X(sx(t)), Y(GY0)); g.lineTo(X(sx(t)), Y(GY1)); g.stroke(); word(g, String(t), X(sx(t)), Y(GY0) + 42, 58, BLUE); } for (let b = 0; b <= 100; b += 20) { g.beginPath(); g.moveTo(X(GX0), Y(sy(b))); g.lineTo(X(GX1), Y(sy(b))); g.stroke(); word(g, String(b), X(GX0) - 24, Y(sy(b)), 58, ORANGE, 800, "right"); } g.strokeStyle = "#ffffff"; g.lineWidth = 7; g.beginPath(); g.moveTo(X(GX0), Y(GY1) - 18); g.lineTo(X(GX0), Y(GY0)); g.lineTo(X(GX1) + 18, Y(GY0)); g.stroke(); word(g, "t (minutes)", X(0.2), 852, 62, BLUE); g.save(); g.translate(48, Y(0.1)); g.rotate(-Math.PI / 2); word(g, "battery b (%)", 0, 0, 62, ORANGE); g.restore(); }) }), rc, 0, 0, 0.0); scr.position.z = -0.012; scr.castShadow = scr.receiveShadow = false; mesh(rbox(SW + 0.02, SH + 0.02, 0.02, 0.05, 0.005), std("#05070a"), rc, 0, 0, -0.03);
    const bl = beam(rc, "#ffe08a", 0.026, 2), b1 = beam(rc, "#ff9a2e", 0.022, 2), b2 = beam(rc, "#5bb4ff", 0.022, 2), dot = mesh(sphere(0.07, 20, 14), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), rc), tl = rich(scene, [[TL + " min", WHITE]], { h: 0.075, bg: "rgba(20,90,160,.95)" });
    Object.assign(S.key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); S.key.shadow.camera.updateProjectionMatrix(); const T = V(0, 0, 0), Pn = V(0, 0, 0), hang = (o, x, y, wob, time) => { o.g.position.set(PX(x) + 0.018 * Math.sin(time * 1.3 + wob * 2), PY(y) - 0.135 * 1.4 + 0.018 * Math.sin(time * 1.7 + wob), 0.05); };

    return function frame(k, t, time) {
      const sky = k === 2 || k === 3 || k === 5, tab = k === 0 || k === 1, L = []; jet.visible = !sky; tb.visible = k === 1; mats.forEach((m) => { m.visible = tab; }); grid.visible = sky; rc.visible = k === 4; for (const r of rows) r.c.m.visible = false; for (const o of [...nx.map((n) => n.c), ...cp, cq, eq, qm, lx, ly, tl]) o.m.visible = false; for (const b of [across, up, line]) b.g.visible = false; rings.forEach((r) => { r.visible = false; });
      S.key.position.set(-5, 11, tab || k === 4 ? 18 : 12); S.key.color.set("#ffe9d2"); S.key.intensity = sky ? 1.5 : 1.7; S.hemi.color.set("#8fb0ff"); S.hemi.intensity = 0.55; S.rim.color.set("#ff9a63"); S.rim.position.set(3, 3, -8); S.rim.intensity = 1.8; S.fill.intensity = 0.4; scene.environmentIntensity = 0.45;
      D.forEach((d) => { d.g.visible = false; d.g.rotation.set(0, 0, 0); d.g.scale.setScalar(sky ? 1.4 : 1.1); });
      if (tab) {
        const fill = (i) => i === 0 ? seg(t, 6.0, 6.6) : i === N - 1 ? seg(t, 9.6, 10.2) : seg(t, 10.8 + i * 0.4, 11.3 + i * 0.4); let on = -1; if (k === 1) { if (t > 3.8 && t < 7.4) on = 0; else if (t > 7.6 && t < 10.8) on = N - 1; }
        hi.visible = on >= 0; if (on >= 0) hi.position.x = colX(on); XS.forEach((x, i) => { const a = k ? seg(t, 1.0 + i * 0.3, 1.5 + i * 0.3) : 0, b = k ? fill(i) : 0; cx[i].visible = a > 0.01; cx[i].material.opacity = a; cy[i].visible = b > 0.01; cy[i].material.opacity = b; const d = D[i], q = k ? b : seg(t, 1.4 + i * 0.4, 2.0 + i * 0.4); d.g.visible = true; d.g.position.set(colX(i), JY + 0.025, JZ - 0.35); d.light(q); d.spin(k ? 0.6 + i : q * t * 9 + i, 0); L.push([Pn.copy(d.g.position).add(d.C).clone(), d.color, 0.5 * q]); });
      } else if (k === 4) {
        const p = lin(t, 1.2, 4.8) * 20, a = seg(t, 5.8, 7.0), b = seg(t, 7.0, 8.0), z = 0.03; bl.set(V(sx(0), sy(100), z), V(sx(20), sy(BAT(20)), z), p / 20); b1.set(V(sx(0), sy(LAND), z), V(sx(TL), sy(LAND), z), a); b2.set(V(sx(TL), sy(LAND), z), V(sx(TL), sy(0), z), b); const u = p < 20 || t < 5.2 ? p : lerp(20, TL, seg(t, 5.2, 5.8)); dot.visible = p > 0.05; dot.position.set(sx(u), sy(BAT(u)), z); tl.at(cam, rc.localToWorld(V(sx(TL) + 0.02, sy(LAND) + 0.5, 0.1)), seg(t, 8.0, 8.6));
      } else {
        // the grid: s = height of one unit
        const m = k === 2 ? seg(t, 4.8, 7.8) : 1, s = CY / lerp(1, STEP, m), inn = (y) => { const c = y * s / CY; return seg(c, LOW - 0.35, LOW - 0.02) * (1 - seg(c, TOP + 0.02, TOP + 0.35)); }, lab = k === 2 ? seg(t, 0.3, 0.9) : 1;
        for (const r of rows) { const four = r.y % STEP === 0, v = inn(r.y) * (four ? 1 : 1 - m); r.m.visible = v > 0.02; r.m.material.opacity = 0.55 * v; r.m.position.y = PY(r.y, s); r.c.at(cam, T.set(OX - 0.42, PY(r.y, s), 0.02), v * lab * (four ? 1 : 1 - seg(m, 0.05, 0.4))); }
        for (const n of nx) n.c.at(cam, T.set(PX(n.x), OY + (n.x < 0 ? 0.48 : -0.36), 0.02), lab); lx.at(cam, T.set(PX(X1) + 0.35, OY, 0), lab); ly.at(cam, T.set(OX + 0.45, midY + high / 2 - 0.02, 0), lab);
        if (k === 2) { [0, N - 1].forEach((i, j) => { const y = PY(f(XS[i]), s), c = f(XS[i]) * s / CY, ins = inn(f(XS[i])) > 0.5, e = j ? TOP + 0.2 : LOW - 0.12; rings[j].visible = ins && t > 1; rings[j].position.set(PX(XS[i]), y, 0.05); const yy = j ? Math.min(y + 0.02, OY + e * CY) : Math.max(y - 0.68, OY + e * CY); cp[i].at(cam, T.set(PX(XS[i]) - (j ? 1.3 : 0), yy, 0.1), seg(t, 1.6 + j * 0.8, 2.2 + j * 0.8)); }); }
        if (k === 3) {
          const a0 = 1.0, b0 = 5.3; XS.forEach((x, i) => {
            const d = D[i], y = f(x); let X = x, Y = y, z = 0; const first = i === 0, last = i === N - 1;
            if (first || last) { const s0 = first ? a0 - 1.0 : b0 - 1.2, q = seg(t, s0, s0 + 1.1), h = seg(t, s0 + 1.2, s0 + 2.4), v = seg(t, s0 + 2.5, s0 + 3.9); X = x * h; Y = y * v; z = (1 - q) * 7; d.g.visible = q > 0.001 || t > s0; hang(d, X, Y, i, time); d.g.position.z += z; d.g.position.y -= (1 - q) * 3.2; d.g.rotation.z = -Math.sign(x) * 0.22 * Math.sin(Math.PI * h); }
            else { const s0 = 9.0 + i * 0.35, q = seg(t, s0, s0 + 2.4); hang(d, x, y, i, time); d.g.visible = t > s0; d.g.position.z += (1 - q) * 7; d.g.position.y = lerp(0.4, d.g.position.y, q); }
            d.light(1); d.spin(time * 31 + i, 1); if (d.g.visible) L.push([d.C.clone().multiplyScalar(1.4).add(d.g.position), d.color, 1]); });
          const O = V(OX, OY, 0.06), dim = (x, y, s0, e) => { const c = V(PX(x), OY, 0.06); across.set(O, c, seg(t, s0 + 1.2, s0 + 2.4)); up.set(c, V(PX(x), PY(y), 0.06), seg(t, s0 + 2.5, s0 + 3.9)); if (t > e) across.g.visible = up.g.visible = false; };
          if (t < 5.05) dim(XS[0], f(XS[0]), 0, 5.0); else if (t < 9.2) dim(XS[N - 1], f(XS[N - 1]), b0 - 1.2, 9.2);
          cp[0].at(cam, T.set(PX(-2), PY(f(-2)) - 0.66, 0.1), seg(t, 3.8, 4.4) * (1 - seg(t, 12.6, 13))); cp[N - 1].at(cam, T.set(PX(3) - 1.75, PY(f(3)) + 0.05, 0.1), seg(t, 8.0, 8.6) * (1 - seg(t, 12.6, 13)));
        }
        const E = (x) => V(PX(x), PY(f(x)), 0.04); if (k === 3) { line.set(E(-3.2), E(3.35), seg(t, 13.2, 16.0)); eq.at(cam, V(PX(2.35), PY(4.4), 0.1), seg(t, 15.8, 16.4)); }
        if (k === 5) {
          XS.forEach((x, i) => { hang(D[i], x, f(x), i, time); D[i].g.visible = true; }); const q = D[N], g = seg(t, 10.3, 12.0); hang(q, QX, f(QX) * g, 9, time); q.g.visible = true; D.forEach((d, i) => { d.light(1); d.spin(time * 31 + i, 1); L.push([d.C.clone().multiplyScalar(1.4).add(d.g.position), d.color, 1]); });
          qm.at(cam, T.set(PX(QX) + 0.02, OY + 1.15, 0.1), seg(t, 2.0, 2.6) * (1 - seg(t, 10.0, 10.3))); up.set(V(PX(QX), OY, 0.02), V(PX(QX), PY(f(QX)), 0.02), g); line.set(E(3.35), E(-3.3), seg(t, 11.8, 13.0)); cq.at(cam, T.set(PX(QX) + 1.55, PY(f(QX)) - 0.3, 0.1), seg(t, 11.9, 12.5));
        }
      }
      lake.set(time, L);
    };
  }
};

// Film "What keeps the Earth warm?" - Science 8, topic 5.5 Atmosphere and climate: the greenhouse effect (s8-5-5).
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, mesh, sphere, cyl, std, real, LOOKS, glass, label, backdrop } from "./core.js";
import { SKYNOISE, makeEarth, makeMoon, makeStars } from "./eclipse.js";
import { buildLand, buildCloud, landY } from "./watercycle.js";
import { glow } from "./lab-metalacid.js";

const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`, M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EE = new THREE.Euler();
// ------------------------------------------------------------------ energy on the move: wavy pulses with an arrow head that run along a line
export function ray(parent, pts, color, { w = 0.2, wave = 11, period = 2.3, long = 1.7 } = {}) {
  const pos = [], u = [], id = []; let s = 0; const P = pts.map((p) => V(...p));
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], d = b.clone().sub(a), L = d.length(), n = V(-d.y, d.x, 0).normalize().multiplyScalar(w), q = pos.length / 3; for (const [p, e, k] of [[a, s, -1], [a, s, 1], [b, s + L, -1], [b, s + L, 1]]) { pos.push(p.x + n.x * k, p.y + n.y * k, p.z + i * 0.012); u.push(e, k); } id.push(q, q + 2, q + 3, q, q + 3, q + 1); s += L; }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); G.setIndex(id);
  const U = { uF: { value: 0 }, uA: { value: 1 }, uC: { value: new THREE.Color(color) }, uTot: { value: s } };
  const o = mesh(G, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 vU; uniform float uF, uA, uTot; uniform vec3 uC; void main() { float d = uF - vU.x; if (d < 0.) discard; float r = mod(d, ${period.toFixed(2)}), y = vU.y, L = ${long.toFixed(2)}; float a = 0., g = 0.;
      float hd = step(r, .30) * smoothstep(.06, .0, abs(y) - r * 2.9); float e = smoothstep(.22, .42, r) * smoothstep(L, L - .5, r), c = abs(y - .52 * e * sin(vU.x * ${wave.toFixed(1)})); a = max(hd, smoothstep(.26, .13, c) * step(.2, r) * smoothstep(L, L - .35, r)); g = exp(-c * 3.) * .35 * e;
      float en = smoothstep(uTot, uTot - .25, vU.x) * smoothstep(0., .15, vU.x); gl_FragColor = vec4(uC * (.85 + .5 * a), max(a, g) * uA * en); }` }), parent); o.castShadow = o.receiveShadow = false; o.renderOrder = 10; o.frustumCulled = false;
  o.total = s; o.set = (f, a = 1) => { o.visible = f > 0.02 && a > 0.01; U.uF.value = f; U.uA.value = a; }; return o;
}
const SUNC = "#ffd21f", HEAT = "#ff3a12", Z = 2.75;

// ------------------------------------------------------------------ models of the gases: carbon dioxide, methane, water vapour
const KIND = { co2: [["c", 0, 0, 0], ["o", -0.17, 0, 0], ["o", 0.17, 0, 0]], ch4: [["c", 0, 0, 0], ["h", 0.09, 0.09, 0.08], ["h", -0.09, -0.09, 0.08], ["h", -0.09, 0.09, -0.08], ["h", 0.09, -0.09, -0.08]], h2o: [["o", 0, 0, 0], ["h", -0.1, -0.075, 0], ["h", 0.1, -0.075, 0]] }, ATOM = { c: ["#23272c", 0.105], o: ["#e02a22", 0.1], h: ["#f6f8fa", 0.062] };
function gases(parent, N) {
  const q = rng(23), L = []; for (let k = 0; k < N; k++) { const g = k < 5; L.push({ kind: k % 3 === 2 ? (k % 2 ? "ch4" : "h2o") : "co2", x: 0, y: 0, z: 0, w: q() * 6.28, a: q() * 6.28 }); let best = null, bd = -1; for (let j = 0; j < 14; j++) { const p = [-5.4 + 10.8 * q(), 3.02 + 1.15 * q(), Z - 0.5 - 1.0 * q()], d = Math.min(...HIT.map((h) => Math.hypot(h[0] - p[0], h[1] - p[1])), ...L.slice(0, -1).map((m) => Math.hypot(m.x - p[0], m.y - p[1]))); if (d > bd) { bd = d; best = p; } } const l = L[k]; [l.x, l.y, l.z] = g ? [HIT[k][0], HIT[k][1] + 0.13, Z - 0.12] : best; }
  const cnt = { c: 0, o: 0, h: 0 }; L.forEach((l) => KIND[l.kind].forEach((a) => cnt[a[0]]++)); const I = {}; for (const e in ATOM) { const m = I[e] = new THREE.InstancedMesh(sphere(1, 18, 12), new THREE.MeshPhysicalMaterial({ color: ATOM[e][0], roughness: 0.3, clearcoat: 0.8, fog: false }), cnt[e]); m.frustumCulled = false; m.castShadow = false; m.renderOrder = 9; parent.add(m); }
  return { set(t, num) { const n = { c: 0, o: 0, h: 0 }; L.forEach((l, k) => { const s = clamp(num - k); EE.set(0.5 * Math.sin(t * 0.7 + l.w), 0.6 * Math.sin(t * 0.5 + l.a), l.a + t * 0.35 * (k % 2 ? 1 : -1)); QQ.setFromEuler(EE); const cx = l.x + 0.06 * Math.sin(t * 0.8 + l.w), cy = l.y + 0.05 * Math.cos(t * 0.9 + l.a); KIND[l.kind].forEach(([e, x, y, z]) => { const p = V(x, y, z).multiplyScalar(1.05 * s).applyQuaternion(QQ), r = Math.max(0.0001, ATOM[e][1] * s * 1.05); M4.compose(p.add(V(cx, cy, l.z)), QQ, V(r, r, r)); I[e].setMatrixAt(n[e]++, M4); }); }); for (const e in I) { I[e].visible = num > 0; I[e].instanceMatrix.needsUpdate = true; } } };
}
// heat leaves the ground at x0, meets a gas at HIT, and comes back down at x1
const HIT = [[-3.1, 3.25], [-0.75, 3.5], [1.6, 3.2], [3.55, 3.6], [-1.9, 3.95]], UPX = [-3.7, -1.35, 1.0, 3.0], DOWNX = [-2.45, -0.1, 2.25, 4.1], OUTX = [-2.0, 2.4];

// ------------------------------------------------------------------ a thermometer on a wooden board
function thermo(parent) {
  const g = new THREE.Group(), wood = real("wood", "#9a6a40", { roughness: 0.6 }); parent.add(g); mesh(new THREE.BoxGeometry(0.62, 2.35, 0.09), wood, g, 0, 1.5, 0); mesh(new THREE.BoxGeometry(0.12, 1.4, 0.1), wood, g, 0, -0.2, -0.08);
  const c = document.createElement("canvas"); c.width = 192; c.height = 1024; const x = c.getContext("2d"); x.fillStyle = "#fbfaf3"; x.fillRect(0, 0, 192, 1024); x.fillStyle = "#20262c"; for (let k = 0; k <= 32; k++) { const y = 60 + k * 26, l = k % 4 ? 22 : 40; x.fillRect(20, y, l, k % 4 ? 4 : 7); x.fillRect(172 - l, y, l, k % 4 ? 4 : 7); } const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8;
  mesh(new THREE.PlaneGeometry(0.42, 2.1), std("#fff", { map: T }), g, 0, 1.5, 0.047).castShadow = false; const red = new THREE.MeshPhysicalMaterial({ color: "#e0161c", emissive: "#a00a0a", emissiveIntensity: 0.6, clearcoat: 1, roughness: 0.2 }); mesh(sphere(0.105, 24, 18), red, g, 0, 0.62, 0.1); const col = mesh(cyl(0.036, 0.036, 1, 18), red, g, 0, 1, 0.1), tube = mesh(cyl(0.06, 0.06, 1.8, 24), glass("#e9f6fb", 1.4), g, 0, 1.55, 0.1); tube.castShadow = false; tube.renderOrder = 6;
  g.set = (p) => { const h = 0.15 + 1.55 * p; col.scale.y = h; col.position.y = 0.62 + h / 2; }; return g;
}

// ------------------------------------------------------------------ a garden greenhouse with tomato plants
LOOKS.s855_grass = "float n = fbm(q * 1.7), f = vn(q * vec3(60., 9., 26.)), g = vn(q * vec3(24., 5., 70.)); hgt = .03 * f + .03 * g; tint = mix(vec3(.62, .70, .5), vec3(1.15, 1.1, .8), n * 1.2) * (.55 + .45 * f + .3 * g);";
LOOKS.s855_soil = "float n = fbm(q * 9.), f = vn(q * 40.); hgt = .05 * n + .02 * f; tint = vec3(.5 + .7 * n + .2 * f);";
LOOKS.s855_leaf = "float n = vn(q * 7.); hgt = .004 * vn(q * 60.); tint = mix(vec3(.65, .75, .6), vec3(1.25, 1.2, .9), n);";
const GW = 2.15, GD = 1.25, EAVE = 1.75, RIDGE = 2.75;
function greenhouse(scene) {
  const g = new THREE.Group(); scene.add(g); const lawn = new THREE.PlaneGeometry(26, 14, 90, 60); lawn.rotateX(-Math.PI / 2); { const p = lawn.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.03 * Math.sin(p.getX(i) * 1.7) * Math.cos(p.getZ(i) * 1.3) - 0.03); lawn.computeVertexNormals(); } mesh(lawn, real("s855_grass", "#4c6f30", { roughness: 1 }), g, 0, 0, 0).castShadow = false;
  const fr = std("#e9eeec", { metalness: 0.35, roughness: 0.4 }), bar = (a, b, r = 0.03) => { const A = V(...a), B = V(...b), o = mesh(new THREE.BoxGeometry(r * 2, A.distanceTo(B) + r, r * 2), fr, g); o.position.copy(A).lerp(B, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return o; };
  mesh(new THREE.BoxGeometry(GW * 2 + 0.16, 0.22, GD * 2 + 0.16), real("clay", "#a85f43", { roughness: 0.9 }), g, 0, 0.08, 0); mesh(new THREE.BoxGeometry(GW * 2 - 0.1, 0.02, GD * 2 - 0.1), real("s855_soil", "#8a7a66", { roughness: 1 }), g, 0, 0.2, 0);
  const n = 6; for (let i = 0; i <= n; i++) { const x = lerp(-GW, GW, i / n), r = i % n ? 0.018 : 0.036; for (const s of [-1, 1]) { bar([x, 0.18, s * GD], [x, EAVE, s * GD], r); bar([x, EAVE, s * GD], [x, RIDGE, 0], r); } }
  for (const s of [-1, 1]) { bar([-GW, EAVE, s * GD], [GW, EAVE, s * GD], 0.04); bar([-GW, 0.96, s * GD], [GW, 0.96, s * GD], 0.016); for (const x of [-GW, GW]) { bar([x, 0.2, s * 0.42], [x, 2.38, s * 0.42], 0.024); bar([x, 0.96, s * 0.42], [x, 0.96, s * GD], 0.016); bar([x, 0.2, -GD], [x, 0.2, GD], 0.03); } } bar([-GW, RIDGE, 0], [GW, RIDGE, 0], 0.045); for (const x of [-GW, GW]) bar([x, EAVE, -GD], [x, EAVE, GD], 0.028);
  const gl = glass("#dff4f4", 0.75), pane = (P) => { const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P.flat(), 3)); G.setIndex(P.length > 4 ? [0, 1, 2, 0, 2, 3, 0, 3, 4] : [0, 1, 2, 0, 2, 3]); G.computeVertexNormals(); const o = mesh(G, gl, g); o.castShadow = false; o.renderOrder = 6; };
  for (const s of [-1, 1]) { pane([[-GW, 0.2, s * GD], [GW, 0.2, s * GD], [GW, EAVE, s * GD], [-GW, EAVE, s * GD]]); pane([[-GW, EAVE, s * GD], [GW, EAVE, s * GD], [GW, RIDGE, 0], [-GW, RIDGE, 0]]); pane([[s * GW, 0.2, -GD], [s * GW, 0.2, GD], [s * GW, EAVE, GD], [s * GW, RIDGE, 0], [s * GW, EAVE, -GD]]); }
  // two beds of tomato plants
  const wood = real("wood", "#a87848"), q = rng(61), leaf = [], tom = [], stem = std("#5d8a3a", { roughness: 0.8 }), cane = real("wood", "#cfae72");
  for (const z of [-0.72, 0.62]) { mesh(new THREE.BoxGeometry(3.9, 0.28, 0.06), wood, g, 0, 0.33, z + 0.36); mesh(new THREE.BoxGeometry(3.9, 0.28, 0.06), wood, g, 0, 0.33, z - 0.36); for (const x of [-1.95, 1.95]) mesh(new THREE.BoxGeometry(0.06, 0.28, 0.78), wood, g, x, 0.33, z); mesh(new THREE.BoxGeometry(3.86, 0.05, 0.68, 40, 1, 8), real("s855_soil", "#4b3423", { roughness: 1 }), g, 0, 0.42, z);
    for (let k = 0; k < 6; k++) { const x = -1.6 + k * 0.64 + (q() - 0.5) * 0.1, H = 1.0 + 0.2 * q(), C = new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((i) => V(x + 0.03 * Math.sin(i * 2 + k), 0.42 + H * i / 4, z + 0.03 * Math.cos(i * 1.7 + k)))); mesh(new THREE.TubeGeometry(C, 20, 0.016, 7), stem, g); mesh(cyl(0.011, 0.011, H + 0.12, 8), cane, g, x + 0.045, 0.42 + H / 2, z);
      for (let j = 0; j < 13; j++) { const f = 0.12 + 0.88 * j / 12, a = j * 2.4 + k, p = C.getPoint(f), R = 0.28 * (1.15 - 0.55 * f); for (let m = 0; m < 5; m++) { const e = (m < 1 ? 1 : [0.62, 0.62, 0.95, 0.95][m - 1]), sd = m < 1 ? 0 : m % 2 ? 0.75 : -0.75, d = V(Math.cos(a), 0, Math.sin(a)); leaf.push([p.clone().addScaledVector(d, R * e * (m < 1 ? 0.95 : 0.7)).add(V(0, 0.07 * e - 0.16 * e * e, 0)), a + sd, -0.35 - 0.3 * q(), 0.15 + 0.05 * q()]); } if (j > 1 && j < 9 && j % 2) for (let m = 0; m < 3; m++) tom.push([p.clone().add(V(Math.cos(a + 1) * 0.09 + 0.05 * (m - 1), -0.05 - 0.05 * m, Math.sin(a + 1) * 0.09 + (z > 0 ? 0.05 : 0))), 0.048 + 0.014 * q(), j < 5 ? 0 : q()]); } } }
  const lg = new THREE.PlaneGeometry(1, 0.52, 6, 4), lp = lg.attributes.position; for (let i = 0; i < lp.count; i++) { const u = lp.getX(i) + 0.5, v = lp.getY(i) / 0.26, w = 0.26 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(u), 0.75)), 0.8); lp.setXYZ(i, u, 0.10 * Math.abs(v) * w * 3 - 0.18 * u * u, v * w * (1 + 0.15 * Math.sin(u * 26))); } lg.computeVertexNormals();
  const I = new THREE.InstancedMesh(lg, real("s855_leaf", "#4d8a30", { side: THREE.DoubleSide, roughness: 0.7 }), leaf.length); leaf.forEach(([p, a, tilt, s], k) => { QQ.setFromEuler(EE.set(0, -a, tilt, "YXZ")); M4.compose(p, QQ, V(s, s, s)); I.setMatrixAt(k, M4); }); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I);
  const F = new THREE.InstancedMesh(sphere(1, 18, 14), new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.25, clearcoat: 0.8 }), tom.length); tom.forEach(([p, r, u], k) => { M4.compose(p, QQ.identity(), V(r, r * 0.88, r)); F.setMatrixAt(k, M4); F.setColorAt(k, new THREE.Color(u < 0.55 ? "#d5210f" : u < 0.8 ? "#e8781c" : "#8fae3a")); }); F.castShadow = true; F.frustumCulled = false; g.add(F);
  // two digital thermometers
  const screen = (x, y, z, post, sc = 1) => { const s = new THREE.Group(); g.add(s); s.scale.setScalar(sc); s.position.set(x, y, z); if (post) mesh(new THREE.BoxGeometry(0.1, y, 0.1), wood, s, 0, -y / 2, -0.08); const sh = new THREE.Shape(), w = 0.52, h = 0.24, r = 0.07; sh.absarc(w - r, h - r, r, 0, 1.571); sh.absarc(-w + r, h - r, r, 1.571, 3.142); sh.absarc(-w + r, -h + r, r, 3.142, 4.712); sh.absarc(w - r, -h + r, r, 4.712, 6.283); mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 }), std("#f3f3ef", { roughness: 0.45 }), s, 0, 0, -0.04);
    const set = (txt) => { const l = label(txt, { w: 0.9, h: 0.36, bg: "#b9c8ac", color: "#141a12", size: 0.86, round: 0.08 }); l.position.z = 0.062; l.castShadow = false; s.add(l); return l; }; return set; };
  const out = screen(3.05, 1.05, 1.0, true), inn = screen(0.36, 1.36, GD - 0.1, false, 0.66); out("12 °C"); const nums = [16, 18, 20, 22, 24, 26].map((n2) => inn(n2 + " °C"));
  const bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#6fa3cf"); l.addColorStop(0.42, "#d3e3ea"); l.addColorStop(0.5, "#8ea98a"); l.addColorStop(1, "#4d6b34"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(10px)"; const r = rng(4); for (let k = 0; k < 90; k++) { const x = r() * 960, h = 40 + 95 * r(); c.fillStyle = ["#4c6d38", "#5c7f42", "#3f5e33", "#73904e"][k % 4]; c.beginPath(); c.ellipse(x, 292 - h * 0.4, 34 + 30 * r(), h * 0.62, 0, 0, 7); c.fill(); } });
  return { g, bg, nums };
}

export default {
  id: "s8-5-5", book: "s8", sec: "5.5", title: { en: "What keeps the Earth warm?", vi: "Điều gì giữ cho Trái Đất ấm?" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "The Moon is about as far from the Sun as Earth, but its nights are terribly cold. Why?", vi: "Trái Đất đủ ấm cho sự sống. Mặt Trăng ở gần như cùng khoảng cách tới Mặt Trời nhưng ban đêm lạnh khủng khiếp. Vì sao?", caps: [[0.8, 9, "What keeps the <b>Earth</b> warm?"]],
      cam: [[0, [2.4, 0.9, 9.4], [1.0, 0.1, 0]], [9, [1.0, 0.6, 7.7], [0.55, 0.0, 0]]] },
    { name: "Sunlight in", dur: 11, stack: true, en: "Most of the Sun’s energy passes through the atmosphere and warms the ground. The heights are not to scale.", vi: "Phần lớn năng lượng từ Mặt Trời đi qua khí quyển và làm mặt đất ấm lên. Độ cao trong hình không theo tỉ lệ.", caps: [[0.8, 11, "Sunlight passes through the <b>atmosphere</b>."], [5.2, 11, "It warms the ground."]],
      cam: [[0, [1.6, 2.9, 15.2], [0.3, 2.5, 0]], [5.2, [0.6, 2.7, 14.4], [0.0, 2.05, 0]], [11, [0.0, 2.6, 13.8], [-0.2, 1.9, 0]]] },
    { name: "Heat out", dur: 14, stack: true, en: "The warm ground gives out heat. Greenhouse gases, like carbon dioxide, methane and water vapour, send some of it back down. The molecules are drawn very large.", vi: "Mặt đất ấm tỏa nhiệt ra. Khí nhà kính (carbon dioxide, methane, hơi nước) giữ lại và đưa một phần nhiệt trở xuống. Các phân tử được vẽ to lên rất nhiều.", caps: [[0.8, 14, "Warm ground gives out <b class='hi'>heat</b>."], [6.0, 14, "<b>Greenhouse gases</b> send some back."]],
      cam: [[0, [0, 2.6, 13.8], [-0.2, 1.9, 0]], [5.0, [-0.3, 2.6, 13.2], [-0.2, 1.9, 0]], [8.6, [-1.1, 2.7, 11.2], [-0.9, 1.95, 0]], [14, [-0.8, 2.7, 11.2], [-0.7, 1.95, 0]]] },
    { name: "More gas", dur: 13, stack: true, en: "With more greenhouse gases, less heat escapes into space, so the climate slowly gets warmer. The rise on this model thermometer is exaggerated.", vi: "Càng nhiều khí nhà kính, nhiệt thoát ra không gian càng ít, nên khí hậu ấm dần lên. Nhiệt kế chỉ là mô hình, mức tăng được phóng đại.", caps: [[0.8, 13, "More greenhouse gases <i>→</i> less heat <b>escapes</b>."], [6.6, 13, "The climate gets warmer."]],
      cam: [[0, [-0.2, 2.6, 14.4], [-0.2, 1.95, 0]], [13, [-0.4, 2.6, 13.6], [-0.3, 1.95, 0]]] },
    { name: "Greenhouse", dur: 12, stack: true, en: "A greenhouse lets light in and keeps heat in. But this is only a comparison. The glass mainly stops warm air leaving.", vi: "Nhà kính trồng cà chua cũng giống vậy: ánh sáng vào được nhưng nhiệt bị giữ lại. Đây chỉ là phép so sánh: kính chủ yếu ngăn không khí ấm bay đi.", caps: [[0.8, 12, "Light comes in through the glass."], [5.0, 12, "Heat is <b class='hi'>trapped</b>."]],
      cam: [[0, [4.6, 2.9, 8.2], [0.5, 1.35, 0]], [6, [2.6, 2.5, 7.8], [0.55, 1.35, 0]], [12, [1.6, 2.3, 7.6], [0.6, 1.35, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The Moon has no atmosphere. Are its nights warm or cold?", ans: "Cold! The heat escapes into space.", vi: "Mặt Trăng không có khí quyển. Ban đêm ở đó ấm hay lạnh?", caps: [[0.6, 10, "The Moon has no atmosphere."], [2.4, 10, "<b>Warm</b> or <b>cold</b> nights?"], [10.5, 14, "<b class='big'>Cold! Heat escapes.</b>"]],
      cam: [[0, [-0.9, 0.4, 5.6], [0, -0.02, 0]], [10, [0.5, 0.4, 5.0], [0.05, -0.02, 0]], [10.01, [2.0, 0.7, 4.6], [0.75, 0.05, 0]], [14, [2.3, 0.7, 4.5], [0.8, 0.05, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S; scene.background = new THREE.Color("#010207"); scene.fog = new THREE.Fog("#b9cfe2", 15, 42);
    // ---- space
    const sp = new THREE.Group(); scene.add(sp); sp.add(makeStars(hq ? 1100 : 500)); const E = makeEarth(1.6), M = makeMoon(1); sp.add(E.g, M.g); E.g.position.set(-0.5, 0, 0); E.g.rotation.z = 0.32; const SUN = V(-24, 7, 22); E.u.uSun.value.copy(SUN);
    const LOSS = [[0.62, 0.78], [0.92, 0.38], [1, -0.04], [0.92, -0.38]].map(([x, y]) => { const n = Math.hypot(x, y); return ray(sp, [[x / n * 0.98, y / n * 0.98, 0.25], [x / n * 3.6, y / n * 3.6, 0.25]], HEAT, { w: 0.085, wave: 20, period: 1.6, long: 1.0 }); });
    // ---- valley under the atmosphere
    const L = buildLand(S, scene); L.g.children[0].visible = false; L.u.uSunD.value.set(0.6, 0.6, -0.5).normalize();
    const back = mesh(new THREE.PlaneGeometry(190, 60), new THREE.ShaderMaterial({ depthWrite: false, vertexShader: "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: "varying vec3 vW;" + SKYNOISE + `void main() { float k = cameraPosition.z / (cameraPosition.z - vW.z), Y = cameraPosition.y + (vW.y - cameraPosition.y) * k, X = cameraPosition.x + (vW.x - cameraPosition.x) * k;
      vec3 c = mix(vec3(.50, .69, .88), vec3(.13, .36, .78), smoothstep(.6, 3.2, Y)); c = mix(c, vec3(.025, .09, .30), smoothstep(3.3, 4.75, Y)); c = mix(c, vec3(.002, .003, .010), smoothstep(4.4, 5.5, Y));
      vec2 g = vec2(X, Y) * 5.; vec2 i = floor(g), f = fract(g) - .5; float h = h3(vec3(i, 1.)); vec2 o = vec2(h3(vec3(i, 2.)), h3(vec3(i, 3.))) - .5; c += step(.86, h) * smoothstep(.09, .02, length(f - o * .7)) * smoothstep(4.9, 5.6, Y) * .9; gl_FragColor = vec4(c, 1.);` + END + "}" }), L.g, 0, 14, -21); back.castShadow = back.receiveShadow = false; back.renderOrder = -4;
    const sunG = glow(L.g, "#fff0b8"), sunH = glow(L.g, "#ffcf5a"); sunG.position.set(9.2, 8.2, -8); sunH.position.copy(sunG.position); sunG.material.fog = sunH.material.fog = false;
    const cl = buildCloud(L.g, hq ? 46 : 28, 19, 1.2, 0.42, 0.6), gas = gases(L.g, 44), th = thermo(L.g); th.position.set(-3.55, landY(-3.55, 2.62) + 0.6, 2.62);
    const gy = (x) => Math.max(0.02, landY(x, Z)) + 0.06, LAND = [-2.6, -0.4, 1.7], sunIn = LAND.map((x) => ray(L.g, [[x + 3.4, 6.6, Z], [x, gy(x), Z]], SUNC, { wave: 13, period: 2.9, long: 1.6 })), warm = LAND.map((x) => { const s = glow(L.g, "#ff7a2a"); s.position.set(x, gy(x) + 0.05, Z + 0.05); return s; });
    const back4 = UPX.map((x, k) => ray(L.g, [[x, gy(x), Z], [HIT[k][0], HIT[k][1], Z], [DOWNX[k], gy(DOWNX[k]), Z]], HEAT, { wave: 8, period: 3.7, long: 1.6 })), out = OUTX.map((x) => ray(L.g, [[x, gy(x), Z], [x + 0.35, 6.8, Z]], HEAT, { wave: 8, period: 3.7, long: 1.6 })), turned = ray(L.g, [[OUTX[0], gy(OUTX[0]), Z], [HIT[4][0], HIT[4][1], Z], [-1.75, gy(-1.75), Z]], HEAT, { wave: 8, period: 3.7, long: 1.6 });
    // ---- greenhouse
    const H = greenhouse(scene), hIn = [[-2.4, 4.4, -1.15], [-1.0, 4.4, 0.25], [0.4, 4.4, 1.55]].map(([a, y, b]) => ray(H.g, [[a, y, 0.95], [b, 0.62, 0.95]], SUNC, { w: 0.13, wave: 18, period: 1.6, long: 1.15 }));
    const hTrap = [[[-1.5, 0.6], [-1.05, 2.02], [-0.55, 0.65]], [[0.9, 0.6], [1.3, 2.02], [1.75, 0.65]]].map((p) => ray(H.g, p.map(([x, y]) => [x, y, 0.92]), HEAT, { w: 0.13, wave: 12, period: 1.6, long: 1.15 }));
    const key0 = S.key.position.clone();
    return function frame(k, t, time) {
      const space = k === 0 || k === 5, gh = k === 4, val = !space && !gh; sp.visible = space; L.g.visible = val; H.g.visible = gh; scene.background = gh ? H.bg : null; if (space) scene.background = BLACK;
      S.key.position.copy(key0); S.key.intensity = 2.6; S.hemi.intensity = 0.45; S.rim.intensity = 1; S.fill.intensity = 0.5; scene.environmentIntensity = 0.5;
      if (space) {
        const q = k === 5; E.g.visible = !q; E.lon(-55 + time * 2.2); E.u.uT.value = time; const ans = q && t >= 10; M.g.position.set(q ? 0 : 2.75, q ? 0 : 0.85, q ? 0 : -1.2); M.g.scale.setScalar(q ? 1 : 0.44); M.g.rotation.y = -1.2; M.u.uAmb.value = q ? 0.045 : 0.03; M.u.uSun.value.copy(q ? V(-26, 5, 7) : SUN);
        LOSS.forEach((r, i) => r.set(ans ? (t - 10.2 - i * 0.12) * 1.5 : 0)); return;
      }
      if (gh) {
        S.key.position.set(-3.5, 9, 6); S.key.intensity = 3.2; S.hemi.intensity = 0.8; hIn.forEach((r, i) => r.set((t - 1.0 - i * 0.4) * 1.9, 1 - 0.45 * seg(t, 5, 6))); hTrap.forEach((r, i) => r.set((t - 4.8 - i * 0.5) * 1.6)); const n = Math.min(5, Math.floor(lerp(0, 5.99, lin(t, 3.4, 9.6)))); H.nums.forEach((m, i) => { m.visible = i === n; }); return;
      }
      S.key.position.set(6.5, 8.5, 4.5); S.key.intensity = 3.1; S.hemi.intensity = 0.75; S.rim.intensity = 0.5; L.u.uT.value = time; cl.u.uT.value = time; cl.m.position.set(-3.2 + time * 0.02, 2.05, -5.5); sunG.set(3.6, 1); sunH.set(8, 0.5);
      const v = 1.75, lt = k === 1 ? 1 : 1 - 0.75 * seg(t, 0, 1.5); sunIn.forEach((r, i) => r.set(k === 1 ? (t - 1.0 - i * 0.7) * v : 30 + time * v, k === 3 ? 0.3 : k === 2 ? lt : 1));
      warm.forEach((w, i) => w.set(1.9, (k === 1 ? 0.75 * seg(t, 5.0 + i * 0.5, 7.5 + i * 0.5) : k === 2 ? 0.75 : 0.45) * (0.9 + 0.1 * Math.sin(time * 2 + i))));
      gas.set(time, k === 1 ? 0 : k === 2 ? 14 * lin(t, 2.0, 4.6) : lerp(14, 44, seg(t, 1.4, 6.0)));
      const st = (r, a, al = 1) => r.set((t + (k === 3 ? 20 : 0) - a) * v, al); [0, 1, 2, 3].forEach((i) => st(back4[i], 2.4 + i * 0.35, 1)); const less = k === 3 ? seg(t, 4.2, 6.2) : 0; st(out[0], 2.6, 1 - less); st(out[1], 3.2, 1); turned.set(k === 3 ? (t - 4.6) * v : 0);
      if (k === 1) [...back4, ...out].forEach((r) => r.set(0)); th.visible = k === 3; th.set(0.35 + 0.38 * seg(t, 5.0, 11.4));
    };
  }
};
const BLACK = new THREE.Color("#010207");

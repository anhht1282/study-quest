// Film "What happens at 100 °C?" - Science 7, topic 2.2 Changes of state (heating). Also burner, tripod, clamp stand, bubbles and steam.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, bench, glass, LOOKS } from "./core.js";
import { room, labBeaker, LIFT, rbox } from "./lab-dissolve.js";
import { thermometer } from "./lab-diffuse.js";

LOOKS.heaMat = "float n = vn(q * 90.), m = fbm(q * 3.); hgt = .002 * n; tint = vec3(.82 + .16 * n + .1 * m);";
LOOKS.heaIron = "float n = vn(q * 60.); hgt = .003 * n; tint = vec3(.85 + .3 * n);";
const lathe = (p, n = 56) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), n);
const steel = (o) => new THREE.MeshStandardMaterial(Object.assign({ color: "#c3c9ce", metalness: 0.85, roughness: 0.3 }, o));

// ------------------------------------------------------------------ apparatus (also used by separate.js)
export const TOP = 1.5;        // height of the tripod's top
/** Bunsen burner with its flame; set(time, size 0..1) */
export function burner() {
  const g = new THREE.Group(), br = real("brass", "#c9a04c", { metalness: 0.95, roughness: 0.3 }), ir = real("heaIron", "#40464c", { metalness: 0.5, roughness: 0.55 });
  mesh(lathe([[0.001, 0], [0.5, 0], [0.52, 0.03], [0.5, 0.08], [0.3, 0.13], [0.16, 0.18], [0.13, 0.26], [0.001, 0.27]]), ir, g); mesh(cyl(0.085, 0.085, 0.72, 32), steel(), g, 0, 0.6, 0); mesh(lathe([[0.09, 0], [0.13, 0.01], [0.13, 0.17], [0.09, 0.18]]), br, g, 0, 0.32, 0); const h = mesh(cyl(0.035, 0.035, 0.02, 20), std("#14181b"), g, 0, 0.41, 0.125); h.rotation.x = Math.PI / 2; mesh(lathe([[0.085, 0], [0.1, 0.01], [0.1, 0.05], [0.07, 0.06]]), steel(), g, 0, 0.92, 0);
  const noz = mesh(cyl(0.05, 0.05, 0.3, 20), br, g, 0.25, 0.2, 0); noz.rotation.z = Math.PI / 2; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.34, 0.2, 0), V(0.75, 0.17, 0.05), V(1.3, 0.08, 0.35), V(2.3, 0.075, 0.2), V(3.6, 0.075, -0.8), V(6, 0.075, -1.6)]), 80, 0.075, 14), std("#d9682a", { roughness: 0.55 }), g);
  const fm = (c, k, p) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(c) }, uK: { value: k } }, vertexShader: "uniform float uT; varying vec3 vN, vV; varying float vY; void main() { vec3 p = position; float a = p.y * p.y * 1.6; p.x += a * .05 * sin(uT * 11. + p.y * 9.); p.z += a * .05 * cos(uT * 9. + p.y * 8.); vY = position.y; vec4 m = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }", fragmentShader: `uniform vec3 uC; uniform float uK; varying vec3 vN, vV; varying float vY; void main() { float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uC, uK * ${p} * (1. - smoothstep(.55, 1., vY))); }` });
  const F = new THREE.Group(); F.position.y = 0.97; g.add(F); const o = mesh(lathe([[0.085, 0], [0.13, 0.12], [0.155, 0.3], [0.14, 0.55], [0.09, 0.8], [0.001, 1]]), fm("#2f62ff", 0.55, "(.25 + pow(1. - f, 1.4))"), F), i = mesh(lathe([[0.075, 0], [0.085, 0.1], [0.06, 0.3], [0.001, 0.52]]), fm("#7fe4ff", 0.95, "(.35 + .9 * pow(1. - f, 1.2))"), F); [o, i].forEach((m, k) => { m.castShadow = m.receiveShadow = false; m.renderOrder = 5 + k; });
  const L = new THREE.PointLight("#6fa8ff", 0, 4, 1.8); L.position.y = 1.25; g.add(L);
  return { g, set(t, s) { F.visible = s > 0.01; const w = s * (1 + 0.04 * Math.sin(t * 13) + 0.03 * Math.sin(t * 21)); F.scale.set(0.7 + 0.3 * s, 0.62 * Math.max(0.01, w), 0.7 + 0.3 * s); o.material.uniforms.uT.value = i.material.uniforms.uT.value = t; L.intensity = 2.2 * w; } };
}
export function tripod(gauze = true) {
  const g = new THREE.Group(), m = real("heaIron", "#4a5157", { metalness: 0.6, roughness: 0.5 }), r = mesh(new THREE.TorusGeometry(0.62, 0.035, 12, 60), m, g, 0, TOP - 0.06, 0); r.rotation.x = Math.PI / 2;
  for (let k = 0; k < 3; k++) { const a = k * 2.0944 + 0.52, c = new THREE.LineCurve3(V(Math.cos(a) * 0.62, TOP - 0.06, Math.sin(a) * 0.62), V(Math.cos(a) * 0.86, 0, Math.sin(a) * 0.86)); mesh(new THREE.TubeGeometry(c, 2, 0.034, 12), m, g); }
  if (gauze) { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); x.strokeStyle = "#9aa1a6"; x.lineWidth = 5; for (let k = 6; k < 512; k += 14) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 512); x.moveTo(0, k); x.lineTo(512, k); x.stroke(); } x.fillStyle = "#d9d6cd"; x.beginPath(); x.arc(256, 256, 165, 0, 7); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const q = mesh(new THREE.PlaneGeometry(1.55, 1.55), new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.4, side: THREE.DoubleSide, metalness: 0.3, roughness: 0.6 }), g, 0, TOP - 0.012, 0); q.rotation.x = -Math.PI / 2; }
  return g;
}
/** clamp stand left of the apparatus; the jaws hold something at x = 0, height y */
export function clampStand(y, h = 4.1, x0 = -1.25) {
  const g = new THREE.Group(), dark = real("heaIron", "#3b4248", { metalness: 0.5, roughness: 0.5 }), z = -0.35; mesh(rbox(1.0, 0.09, 1.5, 0.03), dark, g, x0 - 0.1, 0.045, z + 0.35); mesh(cyl(0.045, 0.045, h, 20), steel(), g, x0, h / 2, z);
  mesh(rbox(0.2, 0.26, 0.2, 0.03), dark, g, x0, y, z + 0.04); const s = mesh(cyl(0.04, 0.04, 0.24, 16), steel(), g, x0 - 0.17, y, z + 0.04); s.rotation.z = Math.PI / 2;
  const a = new THREE.TubeGeometry(new THREE.LineCurve3(V(x0, y, z + 0.12), V(-0.22, y, 0)), 2, 0.035, 14); mesh(a, steel(), g); mesh(rbox(0.12, 0.13, 0.29, 0.03), dark, g, -0.18, y, 0); for (const q of [-1, 1]) { mesh(rbox(0.26, 0.09, 0.035, 0.012), dark, g, -0.02, y, q * 0.128); mesh(rbox(0.12, 0.09, 0.03, 0.01), std("#b5523a", { roughness: 0.9 }), g, 0, y, q * 0.104); } return g;
}
/** bubbles in a vessel of radius R: set(time, small 0..1, boil 0..1, floor, surface) */
export function bubbles(R, n = 130) {
  const q = rng(61), m = new THREE.InstancedMesh(sphere(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: "#f3fbff", roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.42, depthWrite: false, envMapIntensity: 2 }), n), B = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0); m.frustumCulled = false; m.renderOrder = 4;
  for (let k = 0; k < n; k++) B.push({ a: q() * 6.283, r: Math.sqrt(q()) * 0.86, d: q(), s: 0.7 + q() * 0.7, z: q(), big: k % 3 !== 0 });
  return { mesh: m, set(t, small, boil, y0, y1) { B.forEach((b, k) => {
    const v = b.big ? lerp(0.35, 1.05, boil) * b.s : 0.22 * b.s, u = (t * v + b.d) % 1, on = b.big ? smooth(b.z * 0.8, b.z * 0.8 + 0.2, boil) : smooth(b.z * 0.8, b.z * 0.8 + 0.2, small), r0 = b.big ? 0.028 + 0.055 * b.z * boil : 0.012 + 0.012 * b.z, sz = on * r0 * (b.big ? (u < 0.15 ? u / 0.15 : 0.7 + 0.8 * u) : Math.min(1, u * 5)), rr = R * b.r * (b.big ? 0.75 + 0.2 * u : 1), an = b.a + (b.big ? 0.35 * Math.sin(t * 3 + k) : 0);
    P.set(Math.cos(an) * Math.min(rr, R - sz), lerp(y0 + sz, y1 + (b.big ? 0.02 : -0.01), Math.pow(u, 1.15)), Math.sin(an) * Math.min(rr, R - sz)); S.set(sz, sz * (b.big ? 0.8 : 1), sz); M.compose(P, Q, S); m.setMatrixAt(k, M); }); m.instanceMatrix.needsUpdate = true; } };
}
/** moving water surface: set(time, strength, height) */
export function surface(R, color = "#a9d8ee") {
  const g = new THREE.RingGeometry(0.001, R, 48, 12), m = mesh(g, new THREE.MeshPhysicalMaterial({ color, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })), p = g.attributes.position, xy = p.array.slice(); m.castShadow = false; m.renderOrder = 4;
  return { mesh: m, set(t, k, y) { for (let i = 0; i < p.count; i++) { const x = xy[i * 3], z = xy[i * 3 + 1]; p.setXYZ(i, x, k * 0.035 * (Math.sin(x * 13 + t * 11) * Math.cos(z * 11 - t * 9) + 0.6 * Math.sin(x * 23 - t * 15 + z * 19)), z); } p.needsUpdate = true; g.computeVertexNormals(); m.position.y = y; } };
}
/** white cloud above hot water: set(time, strength 0..1) puffs rise from the group's origin */
export function steam(n = 26, w = 0.45, h = 1.7, size = 0.7) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), q = rng(33), g = new THREE.Group(); for (let k = 0; k < 26; k++) { const a = q() * 6.28, d = q() * 28, r = 16 + q() * 22, X = 64 + Math.cos(a) * d, Y = 64 + Math.sin(a) * d, l = x.createRadialGradient(X, Y, 0, X, Y, r); l.addColorStop(0, "rgba(255,255,255,.17)"); l.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = l; x.fillRect(0, 0, 128, 128); }
  const t0 = new THREE.CanvasTexture(c), P = []; for (let k = 0; k < n; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t0, transparent: true, depthWrite: false, opacity: 0, color: "#eef5f8", rotation: q() * 6 })); s.renderOrder = 9; g.add(s); P.push([k / n, q() * 6.28, Math.sqrt(q()) * w, 0.8 + q() * 0.5, q() - 0.5]); }
  return { g, set(t, k) { g.visible = k > 0.01; if (g.visible) g.children.forEach((s, i) => { const p = P[i], u = (t * 0.3 * p[3] + p[0]) % 1; s.position.set(Math.cos(p[1]) * p[2] * (1 + 0.5 * u) + 0.12 * Math.sin(t * 1.3 + i) * u, u * h, Math.sin(p[1]) * p[2]); s.scale.setScalar(size * (0.45 + 1.1 * u)); s.material.opacity = k * 0.62 * smooth(0, 0.12, u) * (1 - smooth(0.35, 1, u)); s.material.rotation = p[1] + p[4] * t * 0.5; }); } };
}

// ------------------------------------------------------------------ graph on a clipboard
const TB = 9.4, temp = (m) => Math.min(100, 25 + 75 * m / TB);
function graph() {
  const g = new THREE.Group(), c = document.createElement("canvas"); c.width = 1100; c.height = 900; const x = c.getContext("2d"), X = (m) => 170 + m / 15 * 860, Y = (t) => 760 - t / 110 * 650, t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  mesh(rbox(2.95, 2.6, 0.07, 0.03), real("wood", "#a87446", { roughness: 0.6 }), g, 0, 1.3, -0.04); mesh(new THREE.PlaneGeometry(2.7, 2.21), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.12 }), g, 0, 1.2, 0.002); mesh(rbox(0.9, 0.2, 0.1, 0.03), steel(), g, 0, 2.47, 0.03); mesh(cyl(0.05, 0.05, 0.95, 20), steel(), g, 0, 2.56, 0.09).rotation.z = Math.PI / 2; let last = -1;
  return { g, set(m) { if (m === last) return; last = m; x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, 1100, 900); x.strokeStyle = "rgba(70,150,190,.32)"; x.lineWidth = 2; for (let k = 0; k <= 15; k++) { x.beginPath(); x.moveTo(X(k), Y(110)); x.lineTo(X(k), Y(0)); x.stroke(); } for (let k = 0; k <= 110; k += 10) { x.beginPath(); x.moveTo(X(0), Y(k)); x.lineTo(X(15), Y(k)); x.stroke(); }
    x.strokeStyle = x.fillStyle = "#1a1d22"; x.lineWidth = 6; x.beginPath(); x.moveTo(X(0), Y(112)); x.lineTo(X(0), Y(0)); x.lineTo(X(15.3), Y(0)); x.stroke(); x.font = "bold 46px Arial"; x.textAlign = "right"; x.textBaseline = "middle"; for (let k = 0; k <= 100; k += 20) x.fillText(String(k), X(0) - 16, Y(k)); x.textAlign = "center"; for (let k = 5; k <= 15; k += 5) x.fillText(String(k), X(k), Y(0) + 34); x.font = "bold 44px Arial"; x.fillText("Time (min)", X(7.5), Y(0) + 96); x.save(); x.translate(38, Y(50)); x.rotate(-Math.PI / 2); x.fillText("Temperature (°C)", 0, 0); x.restore();
    if (m > 0) { x.lineCap = x.lineJoin = "round"; x.lineWidth = 13; x.strokeStyle = "#d8232f"; x.beginPath(); x.moveTo(X(0), Y(25)); x.lineTo(X(Math.min(m, TB)), Y(temp(Math.min(m, TB)))); x.stroke(); if (m > TB) { x.strokeStyle = "#e8871e"; x.beginPath(); x.moveTo(X(TB), Y(100)); x.lineTo(X(m), Y(100)); x.stroke(); } x.fillStyle = m > TB ? "#e8871e" : "#d8232f"; x.beginPath(); x.arc(X(m), Y(temp(m)), 15, 0, 7); x.fill(); } t.needsUpdate = true; } };
}
// ------------------------------------------------------------------ saucepan with a glass lid
function pan() {
  const g = new THREE.Group(), st = new THREE.MeshStandardMaterial({ color: "#e2e6e9", metalness: 0.62, roughness: 0.3, side: THREE.DoubleSide }), bl = std("#1d2023", { roughness: 0.45 });
  mesh(rbox(7, 0.14, 4.4, 0.05), new THREE.MeshPhysicalMaterial({ color: "#121417", roughness: 0.12, clearcoat: 1 }), g, 0, 0.07, 0); const ring = mesh(new THREE.RingGeometry(0.75, 1.32, 64), new THREE.MeshBasicMaterial({ color: "#ff3a12", transparent: true, opacity: 0.75, toneMapped: false }), g, 0, 0.143, 0); ring.rotation.x = -Math.PI / 2; ring.castShadow = false;
  mesh(lathe([[0.001, 0], [1.08, 0], [1.16, 0.06], [1.2, 0.15], [1.2, 1.12], [1.27, 1.17], [1.26, 1.2], [1.15, 1.14], [1.14, 0.16], [1.05, 0.06], [0.001, 0.06]], 80), st, g, 0, 0.15, 0);
  for (const s of [-1, 1]) { const h = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s * 1.18, 0, -0.32), V(s * 1.5, 0.05, -0.28), V(s * 1.6, 0.07, 0), V(s * 1.5, 0.05, 0.28), V(s * 1.18, 0, 0.32)]), 40, 0.055, 12), bl, g, 0, 1.05, 0); h.castShadow = true; }
  const wt = surface(1.13, "#9ccbe2"), bb = bubbles(1.0, 90), sm = steam(34, 0.7, 1.7, 1.0); g.add(wt.mesh, bb.mesh, sm.g); wt.mesh.material.opacity = 0.7; sm.g.position.y = 0.95;
  const lid = new THREE.Group(), cap = new THREE.SphereGeometry(2.0, 64, 20, 0, Math.PI * 2, 0, 0.66); g.add(lid); const G = mesh(cap, glass("#e6f5fa", 1.5), lid, 0, -1.58, 0); G.castShadow = false; G.renderOrder = 7; const rm = mesh(new THREE.TorusGeometry(1.225, 0.035, 14, 80), st, lid); rm.rotation.x = Math.PI / 2; mesh(lathe([[0.001, 0], [0.13, 0], [0.09, 0.06], [0.08, 0.13], [0.2, 0.2], [0.22, 0.26], [0.16, 0.31], [0.001, 0.33]]), bl, lid, 0, 0.42, 0);
  const q = rng(8), n = 190, dm = new THREE.InstancedMesh(sphere(1, 14, 10), new THREE.MeshPhysicalMaterial({ color: "#dff3ff", roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.8, envMapIntensity: 2.6, emissive: "#8ec4dd", emissiveIntensity: 0.12 }), n), D = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0); dm.frustumCulled = false; dm.renderOrder = 8; g.add(dm); for (let k = 0; k < n; k++) D.push([q() * 6.283, Math.acos(1 - q() * 0.2), q(), 0.02 + 0.035 * q() * q(), k < 9]);
  return { g, set(t) {
    const up = seg(t, 0.8, 3); lid.position.set(-0.2 * up, 1.4 + 1.15 * up, 0.3 * up); lid.rotation.set(-0.42 * up, 0, -0.3 * up); lid.updateMatrix(); wt.set(t, 1, 0.9); bb.set(t, 1, 1, 0.3, 0.92); sm.set(t, 0.25 + 0.65 * up);
    D.forEach((d, k) => { let s = d[3] * smooth(1.6 + 4.2 * d[2], 3.4 + 5 * d[2], t); P.set(1.975 * Math.sin(d[1]) * Math.cos(d[0]), 1.975 * Math.cos(d[1]) - 1.58, 1.975 * Math.sin(d[1]) * Math.sin(d[0])); let fall = 0; if (d[4]) { const a = -0.94 + 0.07 * (k - 4), u = clamp((t - 4.4 - k * 0.72) / 0.55); P.set(1.21 * Math.cos(a), -0.05, 1.21 * Math.sin(a)); s = 0.042 * smooth(2.6 + 0.7 * k, 4.4 + 0.72 * k, t) * (u < 1 ? 1 : 0); fall = 1.45 * u * u; } P.applyMatrix4(lid.matrix); P.y -= fall; S.set(s, d[4] ? s * 1.3 : s, s); M.compose(P, Q, S); dm.setMatrixAt(k, M); }); dm.instanceMatrix.needsUpdate = true;
  } };
}

const BB = TOP + LIFT, LV = 1.0;
export default {
  id: "heating", title: { en: "What happens at 100 °C?", vi: "Điều gì xảy ra ở 100 °C?" },
  scenes: [
    { name: "Question", dur: 8, en: "We heat water to 100 degrees Celsius. What do you think happens?", vi: "Đun nước tới 100 °C thì điều gì xảy ra?", caps: [[0.8, 8, "What happens to water at <b>100 °C</b>?"]],
      cam: [[0, [2.6, 2.9, 9.8], [-0.2, 2.2, 0]], [8, [1.0, 2.7, 9.0], [-0.15, 2.2, 0]]] },
    { name: "Heating", dur: 13, en: "The thermometer measures the temperature of the water. The water slowly gets hotter. We made the time shorter in this film.", vi: "Nhiệt kế đo nhiệt độ của nước. Nước nóng dần, nhiệt độ tăng (thời gian được rút ngắn).", caps: [[0.8, 13, "The <b class='hi'>temperature</b> rises."], [6.8, 13, "Small bubbles appear."]],
      cam: [[0, [1.0, 2.7, 8.0], [0, 2.2, 0]], [4, [0.5, 3.0, 5.2], [0, 2.85, 0]], [9.5, [0.4, 3.0, 5.0], [0, 2.9, 0]], [13, [0.7, 2.9, 5.0], [0, 2.8, 0]]] },
    { name: "Boiling", dur: 13, en: "At 100 degrees, liquid water quickly turns into steam. We keep heating, but the temperature stays the same.", vi: "Ở 100 °C nước sôi, nước lỏng chuyển nhanh thành hơi nước. Đun tiếp, nhiệt độ vẫn là 100 °C.", caps: [[0.8, 13, "<b class='hi'>100 °C</b>: water <b>boils</b>."], [7.0, 13, "It stays at 100 °C."]],
      cam: [[0, [0.9, 2.3, 4.4], [0, 2.1, 0]], [5.4, [0.4, 2.3, 4.3], [0, 2.15, 0]], [8.6, [0.25, 4.0, 2.4], [0, 3.86, 0]], [13, [0.2, 4.0, 2.3], [0, 3.88, 0]]] },
    { name: "Graph", dur: 12, en: "When the line goes up, the water is getting hotter. When it is flat, the water is boiling. The speed is an example.", vi: "Đường đi lên: nước nóng dần. Đường nằm ngang: nước đang sôi, nhiệt độ không đổi (tốc độ nóng lên chỉ là ví dụ).", caps: [[0.8, 12, "Line rises: hotter."], [7.0, 12, "<b class='hi'>Flat line</b>: boiling."]],
      cam: [[0, [0.6, 2.2, 8.0], [0.55, 1.6, 0]], [4, [1.0, 2.0, 7.0], [0.85, 1.35, 0]], [12, [1.5, 1.9, 6.4], [1.15, 1.2, 0]]] },
    { name: "Lid", dur: 12, en: "In the kitchen, steam touches the cold lid of a pan. It turns back into drops of liquid water.", vi: "Trong bếp: hơi nước chạm vào nắp vung lạnh thì ngưng tụ thành giọt nước lỏng.", caps: [[0.8, 12, "Steam meets a cold lid."], [5.2, 12, "It <b class='lo'>condenses</b> to liquid water."]],
      cam: [[0, [1.0, 2.7, 6.6], [0, 1.25, 0]], [4, [0.7, 2.0, 7.4], [0, 1.7, 0]], [12, [0.2, 1.7, 6.6], [0, 1.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The water is already boiling. We heat it for five more minutes. What is its temperature?", ans: "Still 100 degrees, because it is boiling.", vi: "Nước đang sôi, đun thêm 5 phút nữa. Nhiệt độ của nước là bao nhiêu?", caps: [[0.6, 10, "Water boils for 5 more minutes."], [2.4, 10, "What <b>temperature</b>?"], [10.5, 14, "Still <b class='big'>100 °C</b>"]],
      cam: [[0, [1.6, 2.3, 6.2], [0, 1.45, 0]], [10, [0.6, 2.2, 5.6], [0, 1.45, 0]], [10.01, [0.35, 3.9, 3.0], [0, 3.72, 0]], [14, [0.2, 4.0, 2.5], [0, 3.8, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = room(false, 9), bgW = room(true, 4), table = bench(22, 7, "#8f6240"); scene.add(table); const lab = new THREE.Group(); scene.add(lab);
    const mat = mesh(rbox(2.7, 0.07, 2.4, 0.02), real("heaMat", "#8b9490", { roughness: 0.95 }), lab, 0, 0.035, 0); mat.receiveShadow = true; const bu = burner(); bu.g.position.y = 0.07; lab.add(bu.g, tripod()); const bk = labBeaker(0.66, 1.45, [["50", 0.42], ["100", 0.74], ["150", 1.06]]); bk.g.position.y = BB; bk.g.rotation.y = -0.5; lab.add(bk.g);
    const th = thermometer(110, 2.75), hold = new THREE.Group(); th.g.position.set(0, BB + 0.22, 0); th.g.scale.set(1.75, 1, 1.75); hold.add(th.g, clampStand(BB + 1.62)); lab.add(hold); const wt = surface(0.645), bb = bubbles(0.6), sm = steam(); lab.add(wt.mesh); bb.mesh.position.y = BB; lab.add(bb.mesh); sm.g.position.y = BB + LV + 0.15; lab.add(sm.g); const gr = graph(); gr.g.position.set(2.05, 0.02, 0.55); gr.g.rotation.set(-0.1, -0.16, 0); scene.add(gr.g); const pn = pan(); scene.add(pn.g);
    const pose = (t, T, s, b, lv) => { bk.fill(lv); wt.set(t, 0.05 + 0.95 * b, BB + lv + 0.004); bb.set(t, s, b, 0.02, lv); sm.set(t, 0.12 * smooth(60, 95, T) + 0.8 * b); th.set(T); bu.set(t, 1); };
    return function frame(k, t, time) {
      lab.visible = k !== 4; pn.g.visible = k === 4; gr.g.visible = k === 3; table.visible = true; scene.background = k === 4 ? bgW : bg; S.hemi.intensity = 0.55; hold.visible = !(k === 5 && t < 10); lab.position.x = k === 3 ? -0.9 : 0;
      if (k === 0) pose(time, 25, 0, 0, LV); else if (k === 1) { const T = lerp(25, 97, lin(t, 1, 12.6)); pose(time, T, smooth(55, 85, T), 0.12 * smooth(88, 97, T), LV); }
      else if (k === 2) { const T = Math.min(100, 97 + 2.2 * t); pose(time, T, 1, 0.12 + 0.88 * smooth(0.4, 2.6, t), LV - 0.09 * lin(t, 1, 13)); }
      else if (k === 3) { const m = 15 * lin(t, 1.2, 10.6), T = temp(m); gr.set(m); pose(time, T, smooth(55, 85, T), 0.12 * smooth(85, 99, T) + 0.88 * smooth(9.3, 10, m), LV - 0.08 * smooth(9.4, 15, m)); }
      else if (k === 4) pn.set(t); else pose(time, 100, 1, 1, LV - 0.08 - 0.1 * lin(t, 0, 14));
    };
  }
};

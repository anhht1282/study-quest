// Film "Can a reaction make things colder?" - Science 8, topic 8.2 Endothermic reactions (lab-endo). Also the thermometer, rod and fizz used by other films.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, glass, vessel, testTube, bench, dots, arrow, showArrow } from "./core.js";
import { lathe } from "./lab-starch.js";
import { digi } from "./s7-states-2-2.js";

LOOKS.endoPowder = "float n = fbm(q * 9.), s = vn(q * 70.); hgt = .035 * n + .012 * s; tint = vec3(.84 + .14 * n + .08 * s);";
LOOKS.endoRind = "vec2 c = cells(q * 15.); float n = fbm(q * 3.); hgt = .016 * smoothstep(0., .45, c.x); tint = mix(vec3(.93, .82, .55), vec3(1.06, 1.05, 1.), n * 1.4) * mix(.86, 1., smoothstep(0., .3, c.x));";
LOOKS.endoLemon = `float r = length(q.xz) / .62, a = atan(q.z, q.x) * 9. / 6.28318, f = abs(fract(a) - .5) * 2.; float wall = smoothstep(.86, .97, f + .05 / max(r, .05) * .6), edge = smoothstep(.80, .86, r), mid = smoothstep(.13, .08, r); float pith = max(max(wall, mid), edge * (1. - smoothstep(.93, .96, r)));
  vec2 c = cells(vec3(a * 1.6, r * 3.2, 1.)); float ves = smoothstep(.0, .3, c.y - c.x); hgt = .014 * (1. - pith) * ves + .012 * pith; vec3 pulp = mix(vec3(.90, .78, .36), vec3(1.05, .98, .62), ves); tint = mix(pulp, vec3(1.06, 1.08, 1.12), pith); tint = mix(tint, vec3(1.0, .82, .20), smoothstep(.94, .97, r));`;
LOOKS.endoBomb = "float n = fbm(q * 4.), s = vn(q * 45.), g = smoothstep(.70, .82, vn(q * 13.)); hgt = .02 * n + .016 * s; tint = mix(vec3(.84, .80, .82), vec3(1.08), n * 1.25) * (.88 + .16 * s); tint = mix(tint, vec3(1.05, 1.25, 1.2), g * .5);";

/** glass thermometer; origin at the bottom of the bulb. set(T) moves the red liquid, face(camera) turns the scale to the viewer */
export function thermometer(parent, { len = 5, max = 30, step = 10, y0 = 0.75, top = 0.35, r = 0.15, minor = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g); const Y = (T) => y0 + (len - top - y0) * T / max, red = new THREE.MeshPhysicalMaterial({ color: "#d3121c", roughness: 0.2, clearcoat: 1, emissive: "#7a0508", emissiveIntensity: 0.55 });
  const c = document.createElement("canvas"); c.width = 128; c.height = 2048; const x = c.getContext("2d"), H = len - 0.5, py = (T) => 2048 * (1 - (Y(T) - 0.45) / H); x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, 128, 2048); x.fillStyle = "#15181c"; x.textAlign = "right"; x.textBaseline = "middle"; const pw = 128 / (r * 1.62), fs = Math.round(pw * r * 0.74);
  for (let T = 0; T <= max + 1e-6; T += minor) { const big = Math.abs(T / step - Math.round(T / step)) < 1e-6, mid = !big && Math.abs(T / (step / 2) - Math.round(T / (step / 2))) < 1e-6; x.fillRect(big ? 36 : mid ? 50 : 62, py(T) - (big ? 4 : 2), big ? 52 : mid ? 38 : 26, big ? 8 : 4); if (big) { x.save(); x.translate(60, py(T) - fs * 0.62); x.scale(1, 2048 / H / pw); x.font = "bold " + fs + "px Arial"; x.fillText(String(T), 26, 0); x.restore(); } }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const strip = mesh(new THREE.PlaneGeometry(r * 1.62, H), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: tx, emissiveIntensity: 0.25 }), g, 0, 0.45 + H / 2, -0.02); strip.castShadow = false;
  mesh(lathe([[0.001, 0.02], [r * 0.5, 0.04], [r * 0.72, 0.1], [r * 0.72, 0.3], [r * 0.4, 0.38], [r * 0.24, 0.42]], 32, 30), red, g); const th = mesh(cyl(r * 0.21, r * 0.21, 1, 20), red, g, r * 0.5, 0.5, 0.01), neck = mesh(cyl(r * 0.21, r * 0.21, 0.13, 20), red, g, r * 0.27, 0.42, 0); neck.rotation.z = -0.6; th.castShadow = false;
  const G = mesh(lathe([[0.001, 0], [r * 0.6, 0.02], [r * 0.9, 0.1], [r * 0.9, 0.32], [r, 0.42], [r, len - 0.08], [r * 0.6, len], [0.001, len + 0.02]], 40), glass("#e6f4fa", 1.1), g); G.renderOrder = 2; G.castShadow = false;
  return { g, len, Y, set(T) { const h = Y(T) - 0.42; th.scale.y = h; th.position.y = 0.42 + h / 2; }, face(cam) { g.rotation.y = Math.atan2(cam.position.x - g.position.x, cam.position.z - g.position.z); } };
}
export const rod = (parent, len = 5, r = 0.07) => { const m = mesh(new THREE.CapsuleGeometry(r, len, 8, 20).translate(0, len / 2 + r, 0), glass("#f4fbff", 4.5), parent); m.renderOrder = 4; m.castShadow = false; const g = new THREE.Group(); parent.add(g); g.add(m); return g; };
/** bubbles in a round vessel and foam on the liquid: set(time, amount 0..1, bottom, level, radius) */
export function fizz(parent, n, r, size = 0.035, seed = 7, foamN = 260) {
  const bub = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false, clearcoat: 1, emissive: "#9fb8c4", emissiveIntensity: 0.25 }), fm = new THREE.MeshPhysicalMaterial({ color: "#fdfdfb", roughness: 0.25, transparent: true, opacity: 0.78, clearcoat: 0.8, emissive: "#b8c2c4", emissiveIntensity: 0.18 });
  const A = dots(n, size, bub), B = dots(foamN, size * 1.55, fm), R = rng(seed), a = [], b = []; A.mesh.renderOrder = 4; B.mesh.renderOrder = 5; parent.add(A.mesh, B.mesh); const P = V(0, 0, 0);
  for (let k = 0; k < n; k++) a.push([Math.sqrt(R()) * 0.9, R() * 6.283, R(), 0.45 + 0.6 * R(), 0.35 + 0.8 * R(), R()]); for (let k = 0; k < foamN; k++) b.push([Math.sqrt(R()) * 0.94, R() * 6.283, R(), 0.45 + 0.9 * R(), R()]);
  return { set(time, f, y0, y1, foam = f, thick = 0.4) {
    A.mesh.visible = f > 0.01; B.mesh.visible = foam > 0.01; const h = Math.max(0.01, y1 - y0);
    if (f > 0.01) { a.forEach((q, k) => { const u = (time * q[3] * 1.1 / h + q[2]) % 1, rr = q[0] * (r - size) * (u < 0.12 ? 0.85 : 1), s = clamp((f * 1.15 - q[5]) * 8) * q[4] * (0.5 + 0.7 * u) * clamp((1 - u) * 14); A.set(k, P.set(Math.cos(q[1] + 0.5 * Math.sin(time * 2 + k)) * rr, y0 + u * h, Math.sin(q[1] + 0.5 * Math.sin(time * 2 + k)) * rr), s); }); A.done(); }
    if (foam > 0.01) { b.forEach((q, k) => { const s = q[3] * clamp((foam * 1.1 - q[4]) * 6) * (0.86 + 0.14 * Math.sin(time * (3 + 4 * q[2]) + k)); B.set(k, P.set(Math.cos(q[1]) * q[0] * (r - size), y1 + q[2] * thick * foam, Math.sin(q[1]) * q[0] * (r - size)), s); }); B.done(); }
  } };
}
function label(text, w = 1024, col = "#2f6fb0") { const c = document.createElement("canvas"); c.width = w; c.height = 220; const x = c.getContext("2d"); x.fillStyle = "#fbfbf7"; x.fillRect(0, 0, w, 220); x.fillStyle = col; x.fillRect(0, 0, w, 20); x.fillRect(0, 200, w, 20); x.fillStyle = "#1c2733"; x.font = "bold 58px Arial"; x.textAlign = "center"; text.forEach((l, i) => { for (const k of [0, w / 2, w]) x.fillText(l, k, 130 + (i - (text.length - 1) / 2) * 66); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

function lemons(parent) {
  const g = new THREE.Group(); parent.add(g); const rind = real("endoRind", "#f6c91c", { roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const body = (half) => { const pts = []; for (let k = 0; k <= 60; k++) { const f = k / 60 * Math.PI * (half ? 0.5 : 1), c = Math.cos(f); pts.push([Math.max(0.001, 0.62 * Math.pow(Math.sin(f), 0.92)), -0.78 * c - 0.13 * Math.exp(-Math.pow(f / 0.2, 2)) + (half ? 0 : 0.16 * Math.exp(-Math.pow((Math.PI - f) / 0.2, 2)))]); } return lathe(pts, 72); };
  const w = mesh(body(false), rind, g, 0.35, 0.6, -0.75); w.rotation.set(0.2, 0.5, 1.45); const h = new THREE.Group(); g.add(h); mesh(body(true), rind, h); mesh(new THREE.CircleGeometry(0.615, 72).rotateX(-Math.PI / 2), real("endoLemon", "#f7e27a", { roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.15 }), h, 0, 0.004, 0); h.position.set(0, 0.62, 0.42); h.rotation.set(1.05, 0, -0.3); return g;
}
function spatula(parent) {
  const g = new THREE.Group(); parent.add(g); const steel = new THREE.MeshPhysicalMaterial({ color: "#cfd6db", metalness: 1, roughness: 0.24 }), G = new THREE.PlaneGeometry(3.6, 1, 80, 14), p = G.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 1.8, v = p.getY(i) * 2, bl = 1 - clamp((x - 0.75) / 0.35), e = clamp(1 - x / 0.24), w = lerp(0.075, 0.25, bl * bl * (3 - 2 * bl)) * Math.sqrt(Math.max(0, 1 - e * e)); p.setXYZ(i, x, 0.09 * bl * v * v + (1 - bl) * 0.12 * clamp((x - 0.75) / 0.6), v * w); }
  G.computeVertexNormals(); steel.side = THREE.DoubleSide; mesh(G, steel, g); const H = new THREE.SphereGeometry(1, 40, 24), q = H.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), k = 1 + 0.1 * Math.sin(5 * x + 2 * z) + 0.07 * Math.cos(7 * z); q.setXYZ(i, x * 0.32 * k, Math.max(-0.02, y) * 0.2 * k, z * 0.17 * k); } H.computeVertexNormals();
  const heap = mesh(H, real("endoPowder", "#fdfdfd", { roughness: 0.95 }), g, 0.42, 0.045, 0); return { g, heap };
}
function rack(parent) {
  const g = new THREE.Group(); parent.add(g); const w = real("wood", "#c79a63", { roughness: 0.5, clearcoat: 0.2 }), sh = new THREE.Shape(); sh.moveTo(-2.3, -0.75); sh.lineTo(2.3, -0.75); sh.lineTo(2.3, 0.75); sh.lineTo(-2.3, 0.75); sh.closePath(); for (const x of [-1.5, 0, 1.5]) { const h = new THREE.Path(); h.absarc(x, 0, 0.55, 0, 6.2832, true); sh.holes.push(h); }
  const G = new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 48 }); G.rotateX(-Math.PI / 2); mesh(G, w, g, 0, 2.62, 0); mesh(new THREE.BoxGeometry(4.6, 0.2, 1.5), w, g, 0, 0.1, 0);
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(2.95, 0.16, 1.5), w, g, s * 2.36, 1.475, 0).rotation.z = Math.PI / 2; return g;
}

/** instant cold pack: a clear pouch with ammonium nitrate (left) and water (right). set(open 0..1 water runs in, gone 0..1 dissolved) */
function coldPack(parent, hq) {
  const g = new THREE.Group(); parent.add(g); const X = 1.95, Z = 1.18, SEAL = 0.12;
  const high = (x, z, o) => 0.46 * Math.sqrt(clamp(1 - Math.pow(Math.abs(x / X), 5))) * Math.sqrt(clamp(1 - Math.pow(Math.abs(z / Z), 3.4))) * (1 - 0.94 * (1 - o) * Math.exp(-Math.pow((x - SEAL) / 0.13, 2)));
  const wr = (x, z) => 0.022 * (1 + Math.sin(x * 9 + 2 * Math.sin(z * 4))) * clamp((Math.abs(z) - 0.62) * 2.5) + 0.018 * (1 + Math.sin(z * 13 + x * 2)) * clamp((Math.abs(x) - 1.3) * 2);
  const grid = (nx, nz, w, d) => new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2);
  const c = document.createElement("canvas"); c.width = 1720; c.height = 1080; const x = c.getContext("2d"); x.fillStyle = "rgba(70,150,225,.20)"; x.fillRect(0, 0, 1720, 1080); x.fillStyle = "rgba(20,86,176,.94)"; x.fillRect(0, 838, 1720, 242); x.fillRect(0, 0, 1720, 74);
  x.fillStyle = "#ffffff"; x.font = "900 150px Arial"; x.textBaseline = "middle"; x.fillText("COLD PACK", 400, 940); x.strokeStyle = "#ffffff"; x.lineWidth = 13; x.lineCap = "round"; x.translate(270, 938); for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -76); x.moveTo(-22, -62); x.lineTo(0, -42); x.lineTo(22, -62); x.stroke(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const film = new THREE.MeshPhysicalMaterial({ map: tx, transparent: true, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5, depthWrite: false }), T = grid(120, 70, 2 * X + 0.4, 2 * Z + 0.34), P = T.attributes.position, xz = []; for (let i = 0; i < P.count; i++) xz.push(P.getX(i), P.getZ(i));
  const top = mesh(T, film, g); top.renderOrder = 6; const under = mesh(new THREE.BoxGeometry(2 * X + 0.4, 0.02, 2 * Z + 0.34), std("#cfe2f4", { roughness: 0.35 }), g, 0, 0.012, 0); under.receiveShadow = true;
  const W = grid(80, 44, 2, 2), Q = W.attributes.position, uv = []; for (let i = 0; i < Q.count; i++) uv.push((Q.getX(i) + 1) / 2, Q.getZ(i)); const water = mesh(W, new THREE.MeshPhysicalMaterial({ color: "#4fb2ea", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.36, depthWrite: false }), g); water.renderOrder = 3; water.castShadow = false;
  const n = hq ? 620 : 380, R = rng(51), D = new THREE.InstancedMesh(sphere(0.052, 12, 9), new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.55, emissive: "#ffffff", emissiveIntensity: 0.3 }), n), q = [], M = new THREE.Matrix4(); D.frustumCulled = false; D.receiveShadow = true; g.add(D);
  for (let k = 0; k < n; k++) { const px = lerp(-1.72, -0.06, R()), pz = (R() * 2 - 1) * 0.86; q.push([px, pz, R(), 0.8 + 0.4 * R(), R(), R()]); }
  let last = -1;
  return { g, set(open, gone, time) {
    if (last !== open) { last = open; for (let i = 0; i < P.count; i++) { const a = xz[2 * i], b = xz[2 * i + 1]; P.setY(i, 0.035 + high(a, b, open) + wr(a, b)); } P.needsUpdate = true; T.computeVertexNormals();
      const from = lerp(SEAL + 0.05, -X + 0.02, open); for (let i = 0; i < Q.count; i++) { const a = lerp(from, X - 0.02, uv[2 * i]), b = uv[2 * i + 1] * (Z - 0.03); Q.setXYZ(i, a, 0.03 + 0.86 * high(a, b, open) * Math.sqrt(clamp((a - from) / 0.22)), b); } Q.needsUpdate = true; W.computeVertexNormals(); }
    q.forEach((p, k) => { const v = open * p[4], a = lerp(p[0], lerp(p[0], X * 0.86 * (2 * p[5] - 1), 0.75), v), b = p[1] + 0.09 * Math.sin(time * 1.3 + k) * open, s = p[3] * clamp((1.02 - gone - 0.75 * p[2]) * 5), y = 0.05 + (0.72 * high(p[0], p[1], 0) - 0.05) * p[2] * (1 - 0.6 * open); M.makeScale(s, s, s).setPosition(a, Math.max(0.05, Math.min(y, high(a, b, open) - 0.05)), b); D.setMatrixAt(k, M); }); D.instanceMatrix.needsUpdate = true;
  } };
}

const R0 = 0.44, BASE = 0.24, LEV = 1.95, T0 = 21, T1 = 15.5;
export default {
  id: "lab-endo", title: { en: "Can a reaction make things colder?", vi: "Phản ứng có làm vật lạnh đi được không?" },
  scenes: [
    { name: "Question", dur: 8, en: "Burning makes things hotter. Can a different reaction make things colder?", vi: "Đốt cháy thì nóng lên. Có phản ứng nào làm lạnh đi không?", caps: [[0.8, 8, "Can a reaction make things <b class='lo'>colder</b>?"]],
      cam: [[0, [-4.2, 3.2, 10.6], [0.15, 1.7, 0]], [8, [2.4, 3.0, 9.6], [0.1, 1.7, 0]]] },
    { name: "Measure", dur: 12, en: "Half fill the test tube with citric acid solution, and measure the temperature. The readings in this film are examples.", vi: "Đổ dung dịch citric acid khoảng nửa ống nghiệm rồi đo nhiệt độ lúc đầu. Số đo là ví dụ.", caps: [[0.8, 12, "Citric acid solution."], [6.2, 12, "Start: <b>21.0 °C</b>"]],
      cam: [[0, [2.0, 3.4, 10.4], [0, 2.6, 0]], [4.4, [1.2, 3.4, 9.6], [0, 2.7, 0]], [7.4, [0.5, 4.0, 4.6], [0, 3.8, 0]], [12, [0.2, 4.0, 4.4], [0, 3.8, 0]]] },
    { name: "React", dur: 15, en: "Add three spoonfuls of sodium hydrogencarbonate. Stir with a glass rod, not with the thermometer. The bubbles are carbon dioxide.", vi: "Cho ba thìa sodium hydrogencarbonate rồi khuấy bằng đũa thủy tinh, không khuấy bằng nhiệt kế. Bọt khí là carbon dioxide.", caps: [[0.8, 15, "Add sodium hydrogencarbonate."], [4.2, 15, "It fizzes: a <b>chemical reaction</b>."]],
      cam: [[0, [1.4, 5.6, 8.6], [0.4, 3.25, 0]], [2.6, [1.2, 5.3, 8.2], [0.4, 3.2, 0]], [7.4, [0.6, 4.4, 7.8], [0.25, 2.85, 0]], [10, [-0.8, 3.1, 6.6], [0, 2.2, 0]], [15, [-1.4, 3.0, 6.4], [0, 2.2, 0]]] },
    { name: "Colder", dur: 14, en: "The temperature falls. The reaction takes thermal energy from its surroundings and stores it as chemical energy. That is an endothermic reaction.", vi: "Nhiệt độ giảm. Phản ứng lấy nhiệt năng từ xung quanh và dự trữ trong liên kết hóa học: phản ứng thu nhiệt.", caps: [[0.8, 14, "21.0 → <b class='lo'>15.5 °C</b>"], [8.2, 14, "<b>Endothermic</b>: takes in <b class='hi'>thermal energy</b>."]],
      cam: [[0, [0.4, 4.0, 5.4], [0, 3.5, 0]], [6.6, [0.1, 3.7, 4.8], [0, 3.35, 0]], [9.0, [-1.2, 3.0, 9.0], [0, 2.35, 0]], [14, [0.4, 2.9, 8.8], [0, 2.35, 0]]] },
    { name: "Reaction or process", dur: 17, flow: true, en: "A bath bomb makes new substances, so it is a reaction. In a cold pack, ammonium nitrate dissolves and takes in thermal energy. Nothing new is made, so it is a process. Readings are examples.", vi: "Viên sủi bồn tắm: có chất mới, đó là phản ứng. Túi chườm lạnh: ấn mạnh, vách ngăn vỡ, ammonium nitrate tan vào nước và lấy nhiệt năng; không có chất mới nên gọi là quá trình. Số đo là ví dụ.",
      caps: [[0.6, 5.4, "A <b>bath bomb</b> fizzes: the same <b>reaction</b>."], [6.2, 11.2, "<b class='lo'>Cold pack</b>: ammonium nitrate dissolves in water."], [11.6, 17, "No new substance: an <b>endothermic process</b>."]],
      cam: [[0, [-2.6, 4.2, 8.4], [0.4, 0.75, 0]], [5.59, [0.2, 3.7, 7.0], [0.2, 0.8, 0]], [5.6, [-1.5, 5.0, 5.6], [0.35, 0.1, 0.1]], [11, [-0.4, 4.9, 5.2], [0.45, 0.1, 0.1]], [17, [0.9, 4.7, 5.6], [0.4, 0.15, 0.1]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Compare the temperatures at the start and the end. Is this reaction endothermic or exothermic?", ans: "Endothermic! The temperature went down.", vi: "So sánh nhiệt độ lúc đầu và lúc cuối.", caps: [[0.6, 10, "Start: 23 °C. End: 18 °C."], [2.6, 10, "<b>Endothermic</b> or exothermic?"], [10.5, 14, "<b class='big'>Endothermic!</b>"]],
      cam: [[0, [1.2, 3.8, 6.6], [0, 3.15, 0]], [10, [0.2, 3.7, 6.0], [0, 3.15, 0]], [14, [-0.4, 3.5, 6.4], [0, 3.0, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, bg = studio("#56727f", "#28404d", "#0f1a21"); scene.background = bg; scene.add(bench(20, 9.6, "#6f4a31")); const lab = new THREE.Group(); scene.add(lab); rack(lab);
    const tube = testTube(R0, 3.9); lab.add(tube.g); tube.g.position.y = BASE; for (const x of [-1.5, 1.5]) { const q = testTube(R0, 3.9); q.g.position.set(x, BASE, 0); lab.add(q.g); }
    const fz = fizz(lab, hq ? 190 : 90, R0, 0.034, 7, hq ? 330 : 160), tm = thermometer(lab, { len: 5.4 }), st = rod(lab, 4.9), sp = spatula(lab), lem = lemons(lab); lem.position.set(-3.75, 0, 0.55); lem.rotation.y = 0.35;
    const jar = new THREE.Group(); lab.add(jar); jar.position.set(3.75, 0, 0.35); jar.rotation.y = -0.3; mesh(lathe([[0.001, 0.06], [0.66, 0.06], [0.7, 0.14], [0.7, 1.05], [0.001, 1.12]], 56), real("endoPowder", "#fbfbfb", { roughness: 0.95 }), jar); const jg = vessel([[0.68, 0.03], [0.74, 0.12], [0.74, 1.4], [0.64, 1.55]], { wall: 0.03 }); jar.add(jg.g);
    mesh(cyl(0.7, 0.7, 0.3, 56), new THREE.MeshPhysicalMaterial({ color: "#2f6fb0", roughness: 0.4, clearcoat: 0.4 }), jar, 0, 1.7, 0); mesh(cyl(0.785, 0.785, 0.62, 64, 1), new THREE.MeshStandardMaterial({ map: label(["sodium", "hydrogencarbonate"], 1500), roughness: 0.75 }), jar, 0, 0.62, 0);
    const fall = dots(70, 0.022, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9 })), R = rng(23), fp = []; lab.add(fall.mesh); for (let k = 0; k < 70; k++) fp.push([R() - 0.5, R() - 0.5, R(), 0.6 + R() * 0.8]);
    const ar = [[-2.0, 2.0, 0.9], [2.0, 2.0, 0.9], [-1.75, 0.95, 1.1], [1.75, 0.95, 1.1]].map(([x, y, z]) => { const a = V(x, y + 0.15, z), b = V(Math.sign(x) * 0.58, lerp(y, 1.45, 0.35), 0.35), q = arrow(a, b, "#ff7a2a"); lab.add(q); q.userData.a = a.clone(); q.userData.d = b.clone().sub(a).normalize(); return q; });
    // the bath bomb in a glass bowl
    const bath = new THREE.Group(); scene.add(bath); const bowl = vessel([[0.95, 0.06], [1.5, 0.26], [1.95, 0.75], [2.15, 1.35], [2.2, 1.75]], { wall: 0.05 }); bath.add(bowl.g); const ball = () => { const g = new THREE.Group(), G = sphere(0.72, 72, 54), m = mesh(G, real("endoBomb", "#ef7fa8", { roughness: 0.92 }), g), s = mesh(new THREE.TorusGeometry(0.722, 0.022, 10, 90), m.material, g); s.rotation.x = Math.PI / 2; return g; };
    const wet = ball(), dry = ball(), third = ball(); bath.add(wet, dry, third); dry.position.set(3.2, 0.72, 0.5); dry.rotation.set(0.5, 0, 0.35); third.position.set(-3.1, 0.72, -0.9); third.rotation.set(-0.4, 0, -0.6); third.children.forEach((m) => { m.material = real("endoBomb", "#7fc3d8", { roughness: 0.92 }); });
    const bf = fizz(bath, hq ? 260 : 120, 0.95, 0.036, 31, hq ? 520 : 240), w0 = new THREE.Color("#bfe4ee"), w1 = new THREE.Color("#d8246c"), wc = new THREE.Color(), SP = [1.0, 3.2, 5.4];
    // the cold pack, its thermometer (probe under the pack) and the energy that goes in
    const cold = new THREE.Group(); scene.add(cold); const pack = coldPack(cold, hq), dg = digi(cold, [2.95, 0, -0.75], -0.42, [[2.75, 0.12, -0.95], [2.5, 0.05, -1.2], [2.35, 0.05, -0.6], [2.42, 0.06, 0.1], [1.75, 0.05, 0.12]], "°C");
    const ca = [[-2.95, -0.5], [-2.75, 0.75], [2.95, 0.85], [-0.95, -1.95], [0.85, -1.95]].map(([x, z]) => { const a = V(x, 0.62, z), d = V(clamp(Math.abs(x) - 0.9) * -x, 0, -z * (Math.abs(z) > 1 ? 1 : 0.35)).normalize(), q = arrow(a, a.clone().addScaledVector(d, 0.92).setY(0.4), "#ff7a2a"); cold.add(q); q.userData = { a, d }; return q; });
    return function frame(k, t, time) {
      const b = k === 4 && t < 5.595, c = k === 4 && !b; lab.visible = k !== 4; bath.visible = b; cold.visible = c; S.hemi.intensity = 0.55; S.rim.intensity = 1.8; scene.environmentIntensity = 0.7;
      if (b) { const g = seg(t, 0, 2), z = lerp(1, 0.72, lin(t, 0, 11)); wet.position.set(0.02 * Math.sin(time * 5), 1.12 + 0.03 * Math.sin(time * 1.7), 0); wet.scale.setScalar(z); wet.rotation.set(0.4 + 0.12 * Math.sin(time * 1.1), time * 0.25, 0.25); bowl.fill(1.3, wc.copy(w0).lerp(w1, 0.25 + 0.6 * lin(t, 0, 11)), 0.42); bf.set(time, 0.5 + 0.5 * g, 0.55, 1.3, 1, 0.12); return; }
      if (c) { const o = seg(t, 7.0, 9.6), u = lin(t, 8.2, 13.2); pack.set(o, u, time); dg.set(String(Math.round(lerp(21, 4, seg(t, 8.0, 13.6))))); ca.forEach((a, i) => { showArrow(a, seg(t, 11.4 + i * 0.12, 12.6 + i * 0.12)); a.position.copy(a.userData.a).addScaledVector(a.userData.d, 0.08 * Math.sin((t - 11) * 2.4)); }); return; }
      let f = 0, foam = 0, T = T0, dip = 0, stir = 0, milky = 0; const quiz = k === 5; showAll(false);
      if (k === 1) dip = seg(t, 1.6, 4.4), T = lerp(18, T0, seg(t, 3.6, 5.6));
      else if (k === 2) { f = seg(t, 2.2, 3.4) * (1 - 0.25 * seg(t, 11, 15)); foam = seg(t, 2.4, 6); milky = seg(t, 2.3, 7); stir = seg(t, 8.0, 9.2) * (1 - seg(t, 13.2, 14.6)); }
      else if (k === 3) { dip = 1; T = lerp(T0, T1, lin(t, 1.0, 5.8)); f = lerp(0.75, 0.3, lin(t, 0, 14)); foam = lerp(0.8, 0.35, lin(t, 0, 10)); milky = 1; ar.forEach((a, i) => { showArrow(a, seg(t, 7.8 + i * 0.2, 9.0 + i * 0.2)); a.position.copy(a.userData.a).addScaledVector(a.userData.d, 0.1 * Math.sin((t - 8) * 2.4)); }); }
      else if (quiz) { dip = 1; T = lerp(23, 18, lin(t, 0.6, 3.6)); f = 0.55; foam = 0.6; milky = 1; }
      tube.fill(LEV + 0.12 * foam, quiz ? "#f0dc8a" : "#f0e39c", 0.56 + 0.16 * milky); fz.set(time, f, BASE + 0.12, BASE + LEV + 0.1 * foam, foam, 0.42);
      tm.g.visible = dip > 0.001; tm.g.position.set(0.12, lerp(5.2, BASE + 0.22, dip), 0.05); tm.set(T); tm.face(camera);
      st.visible = stir > 0.001; const w = time * 5.2; st.position.set(0.16 * Math.cos(w), lerp(5.0, BASE + 0.25, stir), 0.16 * Math.sin(w)); st.rotation.set(-0.05 * Math.sin(w), 0, 0.09 + 0.05 * Math.cos(w));
      sp.g.visible = k === 2 && t < 8.2; fall.mesh.visible = false;
      if (sp.g.visible) { let i = t < SP[1] - 0.05 ? 0 : t < SP[2] - 0.05 ? 1 : 2; const u = t - SP[i], in1 = seg(u, 0, 0.9), out = seg(u, 1.55, 2.2), tip = seg(u, 0.9, 1.25) * (1 - seg(u, 1.6, 1.9)), a = 1 - in1 + out; sp.g.position.set(-0.36 + 3.4 * a, 4.42 + 0.35 * a, 0.02); sp.g.rotation.set(0.5 + 1.8 * tip, 0, 0.16); sp.heap.scale.setScalar(Math.max(0.001, 1 - seg(u, 1.0, 1.4)));
        fall.mesh.visible = u > 0.9 && u < 2.1; if (fall.mesh.visible) { fp.forEach((q, j) => { const v = (u - 1.0 - 0.35 * q[2]) / 0.55, s = v > 0 && v < 1 ? q[3] : 0; fall.set(j, V(q[0] * lerp(0.42, 0.5, clamp(v)), lerp(4.35, BASE + LEV, v * v), q[1] * 0.4), s); }); fall.done(); } }
      function showAll() { ar.forEach((a) => showArrow(a, 0)); }
    };
  }
};

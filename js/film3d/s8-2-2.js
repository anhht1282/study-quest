// Film "Can water dissolve more and more?" - Science 8, topic 2.2 Solutions and solubility.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, vessel, bench, glass, label } from "./core.js";
import { room, rbox, flat, LIFT, labBeaker, crystals, balls, spoon, bake } from "./lab-dissolve.js";
import { thermometer, rod } from "./lab-endo.js";
import { burner, tripod, bubbles, steam, TOP } from "./heating.js";

const BR = 0.8, BH = 1.9, LV = 1.12, N = 150, pop = (o, p) => { o.visible = p > 0.01; o.scale.setScalar(Math.max(0.01, p)); };
const C0 = new THREE.Color("#bfe6f4"), C1 = new THREE.Color("#1f8fe0"), C2 = new THREE.Color("#0a4fc0"), CT = new THREE.Color();
/** colour of the copper sulfate solution, c = 0 (water) .. 1 (saturated, cold) .. 1.5 (saturated, hot) */
const tint = (v, c, level = LV) => { CT.copy(C0).lerp(C1, clamp(c / 0.6)).lerp(C2, clamp((c - 0.6) / 0.9)); const op = 0.5 + 0.26 * Math.min(1, c) + 0.2 * Math.max(0, c - 1); v.fill(level, CT, op); v.base.material.color.copy(CT); v.base.material.opacity = 0.5 + 0.4 * Math.min(1, c); };
/** coloured bottom of a liquid (the glass floor alone looks white) */
const floor = (v, rad, color = "#bfe6f4", op = 0.4) => { v.base = mesh(new THREE.CircleGeometry(rad, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: op, depthWrite: false, roughness: 0.6 }), v.g, 0, 0.012, 0); v.base.castShadow = false; v.base.renderOrder = 7; return v; };

/** one spoonful of blue crystals: waits on the spoon, falls, sinks, then a share of it dissolves */
function spoonful(scene, seed) {
  const m = crystals(N, 0.066, "#1c62d8", { roughness: 0.18 }), R = rng(seed), P = []; m.mesh.renderOrder = 2; scene.add(m.mesh);
  for (let k = 0; k < N; k++) { const a = R() * 6.283, q = Math.sqrt(R()), b = R() * 6.283, s = Math.pow(R(), 0.6); P.push({ sx: Math.cos(a) * q * 0.27, sz: Math.sin(a) * q * 0.17, sy: 0.02 + 0.11 * (1 - q * q) * R() + 0.02, fx: Math.cos(b) * s * 0.68, fz: Math.sin(b) * s * 0.68, fy: 0.035 + 0.17 * (1 - s) * R() + 0.05 * R(), d: R(), e: R(), size: 0.6 + 0.7 * R() }); }
  const w = V(0, 0, 0);
  /** S: spoon matrix, u: seconds since it tips, share: how many dissolve, g: progress of dissolving 0..1, stir, up: layer height */
  return { mesh: m.mesh, pose(o, matrix, u, share, g, stir, time, up = 0, k0 = 1) { P.forEach((p, k) => {
    const t = u - p.d * 0.7; let z = p.size * k0; w.set(p.sx, p.sy, p.sz);
    if (t <= 0) w.applyMatrix4(matrix); else { const e = V(0.12, 2.36, 0.22), ys = o.y + LV, f1 = Math.min(1, t / 0.5), f2 = clamp((t - 0.5) / 1.3), fx = o.x + p.fx, fz = o.z + p.fz; w.set(lerp(e.x + p.sx * 0.8, fx, 0.25 * f1 + 0.75 * f2), t < 0.5 ? lerp(e.y, ys, f1 * f1) : lerp(ys, o.y + p.fy + up, 1 - (1 - f2) * (1 - f2)), lerp(e.z + p.sz * 0.5, fz, 0.25 * f1 + 0.75 * f2)); }
    if (stir > 0 && t > 1.8) { const a = Math.atan2(p.fz, p.fx) + time * (2.2 + p.e), r = Math.hypot(p.fx, p.fz), l = stir * (0.1 + 0.55 * p.e); w.lerp(V(o.x + Math.cos(a) * r, o.y + p.fy + up + l, o.z + Math.sin(a) * r), stir); }
    if (p.e < share) { const q = p.e / Math.max(0.01, share); z *= 1 - smooth(0.7 * q, 0.7 * q + 0.3, g); } m.set(k, w, z);
  }); m.done(); } };
}
/** ball-shaped magnified view of a solution */
function lens(scene, x, y, solute, seed) {
  const g = new THREE.Group(); scene.add(g); g.position.set(x, y, 0); const RL = 0.86, r = 0.085, rs = 0.135, R = rng(seed), a = [], n = 250;
  while (a.length < solute + n) { const s = a.length < solute, p = { x: R() * 2 - 1, y: R() * 2 - 1, z: R() * 2 - 1, r: s ? rs : r, vx: 0, vy: 0, vz: 0 }, l = Math.hypot(p.x, p.y, p.z); if (l > 1) continue; p.x *= RL - 0.15; p.y *= RL - 0.15; p.z *= RL - 0.15; a.push(p); }
  const Q = rng(seed + 5), step = (p) => { for (const k of ["vx", "vy", "vz"]) p[k] = 0.8 * p[k] + 0.55 * (Q() - 0.5) * 2; }, box = (p) => { const l = Math.hypot(p.x, p.y, p.z), m = RL - p.r - 0.02; if (l > m) { p.x *= m / l; p.y *= m / l; p.z *= m / l; } };
  const run = bake(a, 13, { step, box, fps: 12, iters: 4 }), S = balls(solute, rs, "#1450d2"), W = balls(n, r, "#a5dcf2", { transparent: true, opacity: 0.42, depthWrite: false }), P = V(0, 0, 0); g.add(S.mesh, W.mesh); W.mesh.castShadow = S.mesh.castShadow = false; W.mesh.receiveShadow = S.mesh.receiveShadow = false; W.mesh.renderOrder = 2;
  const G = mesh(sphere(RL, 48, 32), glass("#e4f5fb", 1.2), g); G.castShadow = false; G.renderOrder = 6; const ring = mesh(new THREE.TorusGeometry(RL, 0.035, 14, 90), std("#e9eef1", { metalness: 0.7, roughness: 0.3 }), g);
  const fine = std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.4 }), rays = [-1, 1].map((s) => { const c = new THREE.LineCurve3(V(s * RL * 0.8, -RL * 0.62, 0), V(s * 0.05, -1.78, 0.35)); const m = mesh(new THREE.TubeGeometry(c, 1, 0.011, 8), fine, g); m.castShadow = false; return m; }), dot = mesh(new THREE.TorusGeometry(0.06, 0.012, 10, 30), fine, g, 0, -1.8, 0.35); dot.castShadow = false;
  return { g, set(t, p, cam) { pop(g, p); if (!g.visible) return; ring.quaternion.copy(cam.quaternion); for (let k = 0; k < run.n; k++) { run.at(k, t, P); k < solute ? S.set(k, P) : W.set(k - solute, P); } S.done(); W.done(); void rays; } };
}
/** small white heap of salt on a watch glass */
function saltDish(scene, x, z) { const g = new THREE.Group(); scene.add(g); g.position.set(x, 0, z); const d = mesh(new THREE.LatheGeometry([[0.001, 0.02], [0.3, 0.035], [0.52, 0.12], [0.54, 0.13], [0.52, 0.145], [0.3, 0.06], [0.001, 0.045]].map((p) => new THREE.Vector2(...p)), 56), new THREE.MeshPhysicalMaterial({ color: "#8fa9b8", roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }), g); d.renderOrder = 1; mesh(new THREE.LatheGeometry([[0.36, 0.06], [0.27, 0.15], [0.16, 0.24], [0.06, 0.31], [0.001, 0.325]].map((p) => new THREE.Vector2(...p)), 40), real("disSugar", "#ffffff", { roughness: 0.6 }), g); return g; }

/** heap of grains on a round dish; volume in cm3 on the scale of the beakers (100 cm3 of water = 1.35 units3) */
function pileDish(scene, x, z, cm3, look, color, seed) {
  const g = new THREE.Group(), R = Math.cbrt(cm3 * 0.0135 / 0.60); scene.add(g); g.position.set(x, 0, z); const D = R + 0.16;
  mesh(new THREE.LatheGeometry([[0.001, 0.02], [D * 0.7, 0.03], [D, 0.11], [D + 0.03, 0.125], [D, 0.14], [D * 0.7, 0.055], [0.001, 0.045]].map((p) => new THREE.Vector2(...p)), 80), new THREE.MeshPhysicalMaterial({ color: "#6f8a9a", roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }), g);
  const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push(new THREE.Vector2(Math.max(0.001, R * (1 - u)), 0.05 + 0.62 * R * (u - 0.10 * Math.pow(u, 8)) + 0.03 * R * Math.sin(u * 3.14))); }
  const G = new THREE.LatheGeometry(P, 120), a = G.attributes.position, q = rng(seed), w = Array.from({ length: 6 }, () => [2 + Math.floor(q() * 7), q() * 6.28, 0.008 + 0.010 * q()]); for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), an = Math.atan2(Z, X); let s = 1; for (const [n, f, k] of w) s += k * Math.sin(n * an + f + Y * 4 / R); a.setXYZ(i, X * s, Y, Z * s); } G.computeVertexNormals(); mesh(G, real(look, color, { roughness: 0.6 }), g); g.R = R; return g;
}

const O = V(0, LIFT, 0), HOT = 1.36;
export default {
  id: "s8-2-2", book: "s8", sec: "2.2", title: { en: "Can water dissolve more and more?", vi: "Nước có hòa tan được mãi không?" },
  scenes: [
    { name: "Question", dur: 9, en: "We add blue copper sulfate crystals to water, then keep adding more. Will they always dissolve?", vi: "Cho tinh thể copper sulfate (màu xanh) vào nước, rồi thêm mãi. Có tan mãi được không?", caps: [[0.8, 9, "Add blue crystals."], [4.0, 9, "Can they dissolve <b>forever</b>?"]],
      cam: [[0, [1.0, 2.9, 7.2], [0.15, 1.3, 0]], [4.5, [0.4, 2.2, 6.2], [0.1, 1.2, 0]], [9, [-0.3, 1.9, 5.6], [0, 1.05, 0]]] },
    { name: "Concentration", dur: 11.5, stack: true, en: "A dilute solution has few solute particles. A concentrated one has many. The big ball is only a model, greatly magnified.", vi: "Dung dịch loãng có ít hạt chất tan, dung dịch đậm đặc có nhiều hạt chất tan. Quả cầu là hình phóng to, chỉ là mô hình.", caps: [[0.8, 11.5, "<b class='lo'>Dilute</b>: few solute particles."], [5.6, 11.5, "<b class='hi'>Concentrated</b>: many solute particles."]],
      cam: [[0, [0.4, 2.4, 9.8], [0, 1.42, 0]], [5.6, [-0.3, 2.3, 9.0], [0, 1.42, 0]], [11.5, [0.3, 2.3, 8.8], [0, 1.42, 0]]] },
    { name: "Saturated", dur: 23, en: "To compare solubility, keep the water and the temperature the same. At 20 degrees, 100 grams of water dissolves 36 grams of salt, but 204 grams of sugar.", vi: "Khi tinh thể không tan thêm nữa, ta có dung dịch bão hòa. Để so sánh độ tan, dùng cùng lượng nước và cùng nhiệt độ: 100 g nước ở 20 °C hòa tan được 36 g muối ăn, nhưng tới 204 g đường.", flow: true, caps: [[0.8, 7.6, "Add more. Stir. Add more."], [9.0, 11.6, "Now some crystals stay."], [11.8, 14.9, "No more dissolves: a <b>saturated</b> solution."], [15.3, 18.6, "How much dissolves in 100 g of water?"], [18.8, 23, "Sugar: greater <b>solubility</b>."]],
      cam: [[0, [0.6, 2.5, 6.8], [0.1, 1.2, 0]], [8.0, [0.2, 1.9, 6.0], [0.05, 1.05, 0]], [11.8, [-0.3, 1.7, 5.7], [0, 0.92, 0]], [15, [-0.5, 1.7, 5.5], [0, 0.92, 0]], [15.01, [-0.9, 4.0, 9.6], [0.1, 0.55, 0.2]], [23, [0.6, 3.7, 8.8], [0.15, 0.55, 0.2]]] },
    { name: "Heat", dur: 14, en: "We heat the solution from 20 to 60 degrees, and more crystals dissolve. For most solutes, hotter water means higher solubility.", vi: "Đun nóng dung dịch từ 20 °C lên 60 °C: các tinh thể tan tiếp. Với hầu hết chất tan, nhiệt độ càng cao thì độ tan càng lớn.", flow: true, caps: [[0.8, 4.6, "Heat the saturated solution."], [4.8, 9.8, "The last crystals <b>dissolve</b>."], [10.0, 14, "Hotter water: higher <b class='hi'>solubility</b>."]],
      cam: [[0, [1.6, 3.2, 10.0], [0.1, 1.95, 0]], [4.6, [0.7, 3.1, 8.8], [0.1, 2.3, 0]], [10.0, [-0.2, 3.1, 8.2], [0.1, 2.5, 0]], [14, [-0.8, 3.2, 8.8], [0.1, 2.35, 0]]] },
    { name: "Tea", dur: 9, stack: true, en: "Both glasses get the same amount of sugar. Only the hot tea can dissolve it all.", vi: "Cùng một lượng đường: trà đá không hòa tan hết, trà nóng thì tan hết.", caps: [[0.8, 9, "<b class='lo'>Iced tea</b>: some sugar stays."], [4.6, 9, "<b class='hi'>Hot tea</b>: all dissolves."]],
      cam: [[0, [-1.6, 2.2, 6.6], [-0.7, 1.0, 0]], [4.2, [-0.9, 2.0, 6.2], [-0.45, 1.0, 0]], [7.0, [0.8, 2.1, 6.7], [0.2, 1.05, 0]], [9, [0.5, 2.1, 6.8], [0.1, 1.05, 0]]] },
    { name: "Quiz", dur: 13.5, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "At 20 degrees, 100 grams of water dissolves 32 grams. What about 300 grams?", ans: "Three times as much: 96 grams!", vi: "Ở 20 °C, 100 g nước hòa tan được nhiều nhất 32 g potassium nitrate. Với 300 g nước thì sao?", caps: [[0.8, 10, "How much <b>potassium nitrate</b> dissolves in <b class='lo'>300 g</b> water?"], [10.5, 13.5, "<b class='big'>3 × 32 g = 96 g</b>"]],
      cam: [[0, [0.3, 3.5, 9.4], [0.1, 0.7, 0.2]], [10, [-0.3, 3.3, 9.0], [0.1, 0.7, 0.2]], [13.5, [0.1, 3.3, 8.8], [0.1, 0.7, 0.2]]] }
  ],
  async build(S) {
    const { scene } = S, bgC = room(), bgW = room(true, 12), table = bench(16, 7, "#8f6240"); scene.add(table);
    const main = labBeaker(BR, BH, [["50", 0.62], ["100", 1.12], ["150", 1.6]], { spout: Math.PI * 0.86 }), left = labBeaker(0.72, 1.35, [["50", 0.5], ["100", 0.88]]), right = labBeaker(0.72, 1.35, [["50", 0.5], ["100", 0.88]]); scene.add(main.g, left.g, right.g); floor(main, 0.755); floor(left, 0.68); floor(right, 0.68);
    const sp = [spoonful(scene, 5), spoonful(scene, 19), spoonful(scene, 43)], spn = new THREE.Group(), tip = spoon(5.0, 0.25); spn.add(tip); scene.add(spn); const stirrer = rod(scene, 4.4, 0.05), M = new THREE.Matrix4();
    const pile = spoonful(scene, 71), lA = lens(scene, -1.55, 2.62, 4, 3), lB = lens(scene, 1.55, 2.62, 22, 8);
    // comparing two solutes: the heaps are to scale with the water (36 g salt = 30 cm3, 204 g sugar = 240 cm3)
    const cmp = new THREE.Group(); scene.add(cmp); const hs = [pileDish(cmp, -2.15, 1.25, 30, "disSugar", "#ffffff", 4), pileDish(cmp, 1.75, 0.75, 240, "disSugar", "#f6ead2", 8)], ht = [["salt 36 g", -2.15, 0.2], ["sugar 204 g", 1.75, 0.5]].map(([s, x, y], i) => { const l = label(s, { w: i ? 1.5 : 1.25, h: 0.36, bg: "#ffe9d2", color: "#7a3a05", size: 0.68 }); l.position.set(x, y, i ? 2.35 : 2.4); cmp.add(l); return l; });
    // heating
    const heat = new THREE.Group(), KH = 1.45, TY = TOP * KH; scene.add(heat); const tri = tripod(), bn = burner(); tri.scale.setScalar(KH); bn.g.scale.setScalar(KH); heat.add(tri, bn.g); const thG = new THREE.Group(); heat.add(thG); const th = thermometer(thG, { len: 3.5, max: 100, step: 20, minor: 10, y0: 0.62, r: 0.13 }); const st = steam(22, 0.4, 1.5, 0.75); heat.add(st.g); const bb = bubbles(BR * 0.9, 60); heat.add(bb.mesh);
    const c = document.createElement("canvas"); c.width = 384; c.height = 160; const cx = c.getContext("2d"), ct = new THREE.CanvasTexture(c); ct.colorSpace = THREE.SRGBColorSpace; const card = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.54), new THREE.MeshBasicMaterial({ map: ct, transparent: true, toneMapped: false })); heat.add(card); let lastT = -1;
    const temp = (T) => { th.set(T); T = Math.round(T); if (T === lastT) return; lastT = T; cx.clearRect(0, 0, 384, 160); cx.fillStyle = "#fffdf5"; cx.beginPath(); cx.roundRect ? cx.roundRect(4, 4, 376, 152, 34) : cx.rect(4, 4, 376, 152); cx.fill(); cx.fillStyle = T > 40 ? "#c43a1c" : "#1d3a52"; cx.font = "bold 104px 'Segoe UI', Arial"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(T + " °C", 192, 86); ct.needsUpdate = true; };
    // tea
    const tea = new THREE.Group(); scene.add(tea); const ice = vessel([[0.56, 0], [0.6, 0.05], [0.7, 2.0]], { wall: 0.045, liquid: "#b8641a", opacity: 0.55 }), hot = vessel([[0.62, 0], [0.7, 0.05], [0.76, 0.3], [0.78, 1.5]], { wall: 0.05, liquid: "#7d3506", opacity: 0.72 }); flat(ice); flat(hot); ice.g.position.set(-1.25, 0.055, 0); hot.g.position.set(1.25, 0.055, 0); tea.add(ice.g, hot.g); floor(ice, 0.55, "#c9823c", 0.6); floor(hot, 0.66, "#5c2606", 0.85); ice.fill(1.62); hot.fill(1.2);
    const hc = new THREE.CatmullRomCurve3([V(0.8, 1.25, 0), V(1.12, 1.3, 0), V(1.32, 1.02, 0), V(1.26, 0.62, 0), V(0.98, 0.42, 0), V(0.78, 0.42, 0)]), hh = mesh(new THREE.TubeGeometry(hc, 50, 0.07, 16), glass("#e9f6fa", 1.6), hot.g); hh.renderOrder = 6; hh.castShadow = false;
    const im = new THREE.MeshPhysicalMaterial({ color: "#eefaff", roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false, envMapIntensity: 1.8 }), ig = rbox(0.38, 0.38, 0.38, 0.07), cubes = [[-0.24, 1.52, 0.2, 0.3], [0.24, 1.47, 0.14, 0.9], [0.0, 1.5, -0.3, 0.5], [0.1, 1.15, 0.25, 1.4], [-0.22, 1.14, -0.1, 0.2]].map(([x, y, z, r]) => { const m = mesh(ig, im, ice.g, x, y, z); m.rotation.set(r * 0.4, r, r * 0.5); m.renderOrder = 4; m.castShadow = false; return [m, y, r]; });
    const sug = crystals(900, 0.034, "#fff6e4"), R = rng(15); sug.mesh.renderOrder = 2; ice.g.add(sug.mesh); for (let k = 0; k < 900; k++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.53; sug.set(k, V(Math.cos(a) * q, 0.03 + R() * (0.2 * (1 - q * q * 2.4) + 0.05), Math.sin(a) * q)); } sug.done();
    const tst = steam(24, 0.4, 1.4, 0.8); tst.g.position.set(1.25, 1.3, 0); tea.add(tst.g); const straw = mesh(cyl(0.055, 0.055, 2.9, 20), std("#d8473c", { roughness: 0.4 }), ice.g, 0.2, 1.52, -0.12); straw.rotation.z = -0.2; straw.renderOrder = 1;
    // quiz: one beaker with its heap of salt, then three
    const qz = new THREE.Group(); scene.add(qz); const QX = [-2.9, 0.15, 1.75, 3.35], heaps = []; QX.forEach((x, i) => { const b = labBeaker(0.6, 1.3, []); b.g.position.set(x, LIFT, -0.35); qz.add(b.g); b.fill(0.82); floor(b, 0.56); heaps.push(saltDish(qz, x, 1.1)); const l = label("100 g", { w: 0.86, h: 0.34, bg: "#dff0ff", color: "#17324a", size: 0.7 }); l.position.set(x, 0.5, 0.3); qz.add(l); l.renderOrder = 8; void i; });
    const tags = QX.map((x) => { const l = label("32 g", { w: 0.72, h: 0.32, bg: "#ffe9d2", color: "#7a3a05", size: 0.7 }); l.position.set(x, 0.16, 1.95); qz.add(l); return l; });
    const poseSpoon = (t, a) => { const i = seg(t, a - 1.6, a - 0.4), out = seg(t, a + 0.9, a + 1.9); spn.visible = i > 0.001 && out < 0.999; spn.position.set(0.12 + 4.6 * (1 - i + out), 2.42 + 1.3 * (1 - i + out), 0.05); spn.rotation.z = 0.42; tip.rotation.x = 1.9 * seg(t, a - 0.1, a + 0.7) * (1 - out); spn.updateMatrixWorld(true); return tip.matrixWorld; };
    const stirIt = (o, on, time) => { stirrer.visible = on > 0.01; const a = time * 4.2; stirrer.position.set(o.x + 0.33 * Math.cos(a), o.y + 0.1 + 3.6 * (1 - on), o.z + 0.33 * Math.sin(a)); stirrer.rotation.set(0.10 * Math.sin(a), 0, 0.24 + 0.07 * Math.cos(a)); };
    return function frame(k, t, time) {
      scene.background = k === 4 ? bgW : bgC; S.key.intensity = 2.6; S.rim.intensity = k === 4 ? 1.6 : 2.4; const two = k === 2 && t >= 15.005, one = k === 0 || (k === 2 && !two) || k === 3; cmp.visible = two;
      main.g.visible = one; left.g.visible = right.g.visible = k === 1 || two; [...sp, pile].forEach((s) => { s.mesh.visible = false; }); spn.visible = stirrer.visible = false; heat.visible = k === 3; tea.visible = k === 4; qz.visible = k === 5; lA.set(t, k === 1 ? seg(t, 1.0, 2.2) : 0, S.camera); lB.set(t, k === 1 ? seg(t, 5.4, 6.6) : 0, S.camera); main.g.position.copy(O);
      if (k === 0) { const m = poseSpoon(t, 2.3), g = lin(t, 4.6, 8.8); sp[0].mesh.visible = true; sp[0].pose(O, m, t - 2.3, 1, g, seg(t, 4.4, 5.4), time); stirIt(O, seg(t, 3.7, 4.7), time); tint(main, 0.42 * smooth(0, 1, g) + 0.03 * seg(t, 3, 4)); }
      else if (k === 1) { left.g.position.set(-1.55, LIFT, 0); right.g.position.set(1.55, LIFT, 0); tint(left, 0.16, 0.88); tint(right, 0.95, 0.88); }
      else if (two) { left.g.position.set(-2.0, LIFT, -1.3); right.g.position.set(1.6, LIFT, -2.0); tint(left, 0, 0.88); tint(right, 0, 0.88); ht.forEach((l, i) => { pop(l, seg(t, 18.6 + 0.3 * i, 19.3 + 0.3 * i)); l.quaternion.copy(S.camera.quaternion); }); }
      else if (k === 2) {
        // three spoonfuls: all of the first, a third of the second and none of the third dissolve
        const add = [1.7, 4.9, 8.0].map((a) => a), n = t < 3.7 ? 0 : t < 6.9 ? 1 : 2, m = poseSpoon(t, add[n]), g0 = lin(t, 3.2, 6.2), g1 = lin(t, 6.6, 9.6), so = seg(t, 2.9, 3.7) * (1 - seg(t, 11.0, 12.2)), st1 = seg(t, 3.3, 4.2) * (1 - seg(t, 10.2, 12.2)); M.copy(m);
        sp.forEach((s, i) => { s.mesh.visible = t > (i ? add[i] - 1.5 : 0) || i === 0; if (s.mesh.visible) s.pose(O, M, t - add[i], [1.01, 0.4, 0][i], [g0, g1, 0][i], st1 * (i === 2 ? seg(t, 9.6, 10.4) : 1), time, i === 2 ? 0.05 : 0); }); if (so > 0) stirIt(O, so, time); tint(main, 0.55 + 0.33 * smooth(0, 1, g0) + 0.12 * smooth(0, 1, g1));
      } else if (k === 3) {
        const o = V(0, TY + LIFT, 0), T = lerp(20, 60, seg(t, 2.4, 10.4)), g = lin(t, 4.4, 10.0), h = (T - 20) / 40; main.g.position.copy(o); pile.mesh.visible = true; pile.pose(o, M.identity(), 99, 1.01, g, 0, time, 0, 1); sp[2].mesh.visible = true; sp[2].pose(o, M, 99, 1.01, g, 0, time, 0.04, 1); tint(main, 1 + (HOT - 1) * smooth(0, 1, g)); bn.set(time, seg(t, 1.0, 2.0)); temp(T); thG.position.set(0.28, o.y + 0.06, -0.12); thG.rotation.z = -0.13; th.g.rotation.y = 0.1; bb.set(time, 0.5 * h, 0, o.y + 0.05, o.y + LV); st.g.position.set(0, o.y + LV + 0.1, 0); st.set(time, 0.75 * smooth(0.5, 1, h)); card.position.set(1.95, o.y + 1.35, 0.3); card.quaternion.copy(S.camera.quaternion);
      } else if (k === 4) { tst.set(time, 0.85); cubes.forEach(([m, y, r]) => { m.position.y = y + 0.015 * Math.sin(time * 1.4 + r * 5); }); }
      else if (k === 5) { heaps.forEach((h, i) => pop(h, i ? seg(t, 10.2 + i * 0.25, 10.9 + i * 0.25) : 1)); tags.forEach((l, i) => { pop(l, i ? seg(t, 10.4 + i * 0.25, 11.1 + i * 0.25) : 1); l.quaternion.copy(S.camera.quaternion); }); }
    };
  }
};

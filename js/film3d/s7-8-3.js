// Film "Which remedy is best?" - Science 7, topic 8.3 Investigating acids and alkalis: a question that can be tested, spatula by spatula, repeats.
// Own powders and numbers: P 4, 5, 4 and Q 6, 6, 7 spatulas; quiz R 5, 9, 5 (the book has A, B, C with other numbers).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, cyl, std, backdrop, studio, bench, label, glass, dots, liquidMat } from "./core.js";
import { lathe, fizz } from "./lab-metalacid.js";
import { rbox, labBeaker } from "./lab-dissolve.js";
import { canvasTex } from "./s8-5-1.js";

LOOKS.s783Powder = "float n = fbm(q * 8.), f = vn(q * 70.); hgt = .02 * n + .006 * f; tint = vec3(.84 + .16 * n + .06 * f);";
LOOKS.s783Wall = "float w = vn(q * 3.), s = .5 + .5 * sin((q.x * 5. - q.y * 9. + 5. * w) * 2.6); hgt = .035 * s; tint = mix(vec3(.62, .45, .42), vec3(1.12, 1.02, 1.), .7 * s + .3 * w);";
const UI = ["#d3202b", "#e2502a", "#ef8a24", "#f2cf2c", "#3fa84a"].map((c) => new THREE.Color(c)), CC = new THREE.Color(), A = new THREE.Vector3(), B = new THREE.Vector3();
/** colour of universal indicator; p 0 = strong acid .. 1 = neutral */
const indicator = (p) => { const x = clamp(p) * 4, i = Math.min(3, Math.floor(x)); return CC.copy(UI[i]).lerp(UI[i + 1], x - i); };

// ------------------------------------------------------------------ tubs of powder, spatula, beakers
function tub(parent, name, color, open) {
  const g = new THREE.Group(); parent.add(g); const white = new THREE.MeshPhysicalMaterial({ color: "#f4f5f3", roughness: 0.4, clearcoat: 0.3 });
  lathe([[0.0001, 0], [0.62, 0], [0.66, 0.04], [0.66, 1.18], [0.62, 1.24], [0.6, 1.36], [0.56, 1.36], [0.58, 1.22], [0.6, 1.1], [0.6, 0.2], [0.0001, 0.2]], white, g, 72);
  if (open) { const p = mesh(new THREE.SphereGeometry(0.6, 48, 16, 0, 6.283, 0, 1.5708), real("s783Powder", "#ffffff", { roughness: 1 }), g, 0, 1.1, 0); p.scale.set(0.97, 0.3, 0.97); } else { lathe([[0.0001, 1.28], [0.68, 1.28], [0.7, 1.31], [0.7, 1.56], [0.67, 1.6], [0.0001, 1.61]], new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.4 }), g, 72); }
  const w = 2.6, t = canvasTex(1100, 640, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 1100, 640); c.fillStyle = color; c.fillRect(0, 0, 1100, 200); c.fillRect(0, 610, 1100, 30); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "700 92px Arial"; c.fillText("indigestion powder", 550, 134); c.fillStyle = color; c.font = "900 370px Arial"; c.fillText(name, 550, 540); });
  mesh(new THREE.CylinderGeometry(0.668, 0.668, 0.98, 60, 1, true, -w / 2, w), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }), g, 0, 0.6, 0); return g;
}
function spatula(parent) {   // tip at the origin, handle towards +x and up, out of the picture
  const g = new THREE.Group(); parent.add(g); const st = std("#cdd4d9", { metalness: 0.95, roughness: 0.22, side: THREE.DoubleSide }), n = 60, m = 14, pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const x = i / n * 6 - 0.3, w = x < 0.55 ? 0.17 * Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.max(0, -x) / 0.302, 2))) : lerp(0.17, 0.062, seg(x, 0.55, 1.0)), d = 0.075 * (1 - seg(x, 0.45, 0.95)); for (let j = 0; j <= m; j++) { const v = j / m * 2 - 1; pos.push(x, d * v * v + 0.1 * Math.max(0, x - 0.6) * 0, v * w); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = i * (m + 1) + j; idx.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, st, g); const rod = mesh(cyl(0.05, 0.05, 5, 16), st, g, 3.4, 0.0, 0); rod.rotation.z = Math.PI / 2;
  const heap = mesh(new THREE.SphereGeometry(0.17, 32, 14, 0, 6.283, 0, 1.5708), real("s783Powder", "#ffffff", { roughness: 1 }), g, 0.12, 0.03, 0); g.heap = (s) => { heap.visible = s > 0.02; heap.scale.set(1.65 * s, 0.62 * s, 0.86 * s); }; return g;
}
const STEP = 2.2, T0 = 3.4;
function trial(scene) {   // four spatulas of P in one beaker
  const g = new THREE.Group(); scene.add(g); const b = labBeaker(0.85, 1.75, [["50", 0.45], ["100", 0.85], ["150", 1.25]], { opacity: 0.72 }); g.add(b.g); const t = tub(g, "P", "#1f6fae", true); t.position.set(2.05, 0, -0.35); t.rotation.y = -0.35; const s = spatula(g), R = rng(6), N = 90, D = dots(N, 0.022, std("#ffffff", { roughness: 1 })), P = [], fz = fizz(b.g, 90, 0.8, 9); g.add(D.mesh); for (let k = 0; k < N; k++) P.push({ x: (R() - 0.5) * 0.36, z: (R() - 0.5) * 0.26, d: R() * 0.35, s: 0.5 + R() });
  const pad = canvas3(g, 1.0, 1.0); pad.o.position.set(-1.85, 0.62, 0.35); pad.o.rotation.set(-0.12, 0.35, 0);
  return { g, set(time) {
    const n = Math.floor((time - T0) / STEP), q = (time - T0) - n * STEP, act = n >= 0 && n < 4; const done = Math.max(0, Math.min(4, n)); let mix = 0; if (act) { mix = seg(q, 1.25, 2.0); } b.fill(0.92, indicator((done + mix) / 4), 0.74); pad.text(String(done + (act && q > 1.3 ? 1 : 0)));
    const J = V(1.92, 1.32, -0.2), H = V(0.12, 2.25, 0); s.visible = time > T0 - 1.4 && time < T0 + 4 * STEP + 0.6; let f = 0, tilt = 0, load = 0; if (act) { f = seg(q, 0.15, 0.85) * (1 - seg(q, 1.45, 2.15)); tilt = seg(q, 0.8, 1.05) * (1 - seg(q, 1.4, 1.7)); load = q < 0.85 ? 1 : 1 - seg(q, 0.85, 1.15); }
    s.position.lerpVectors(J, H, f); s.position.y += 0.75 * Math.sin(Math.PI * f) * 0.5 + (time < T0 ? 2.2 * (1 - seg(time, T0 - 1.4, T0)) : 0) + 2.4 * seg(time, T0 + 4 * STEP - 0.5, T0 + 4 * STEP + 0.5); s.rotation.set(0.95 * tilt, 0, 0.42); s.heap(act ? load : 0);
    D.mesh.visible = act && q > 0.8 && q < 2.2; if (D.mesh.visible) { P.forEach((p, k) => { const u = q - 0.86 - p.d; if (u < 0) { D.set(k, A.set(0, -9, 0), 0.01); return; } const y0 = H.y - 0.06, air = (y0 - 0.92) / 4.2, y = u < 0.45 ? y0 - (y0 - 0.92) * (u / 0.45) ** 2 : 0.92 - 0.75 * (1 - Math.exp(-(u - 0.45) * 2.4)), z = u < 0.45 ? 1 : 1 - seg(u, 0.55, 1.05); D.set(k, A.set(H.x + 0.08 + p.x * (1 + u * 0.6), y, 0.16 + p.z * (1 + u * 0.6)), z * p.s); }); D.done(); }
    fz.set(time, 0.1, 0.92, act ? seg(q, 1.2, 1.5) * (1 - 0.7 * seg(q, 1.7, 2.2)) : 0.3 * (n >= 4 ? 1 - seg(time, T0 + 4 * STEP, T0 + 4 * STEP + 1.5) : 0), { src: 0.7, size: 0.026 });
  } };
}
/** card with a number that can change: .text(s) */
function canvas3(parent, w, h) {
  const all = {}, o = new THREE.Group(); parent.add(o); mesh(rbox(w + 0.12, h + 0.24, 0.06, 0.02), real("wood", "#8c5b34", { roughness: 0.5 }), o, 0, 0, -0.035); const m = mesh(new THREE.PlaneGeometry(w, h), std("#fff", { roughness: 0.8 }), o); m.castShadow = false; ["0", "1", "2", "3", "4"].forEach((s) => { all[s] = canvasTex(512, 512, (c) => { c.fillStyle = "#fffdf4"; c.fillRect(0, 0, 512, 512); c.fillStyle = "#1b2a35"; c.textAlign = "center"; c.font = "700 340px Arial"; c.fillText(s, 256, 330); c.font = "700 84px Arial"; c.fillText("spatulas", 256, 460); }); }); m.material.map = all["0"];
  return { o, text(s) { m.material.map = all[s]; } };
}
function row(parent, name, color, nums, y, z, tubOn = true) {
  const g = new THREE.Group(); parent.add(g); g.position.set(0, y, z); if (tubOn) { const t = tub(g, name, color, false); t.scale.setScalar(0.72); t.position.set(-2.35, 0, 0); t.rotation.y = 0.2; }
  const B3 = nums.map((n, k) => { const v = labBeaker(0.44, 0.98, [["50", 0.55]], { opacity: 0.74, wall: 0.022 }), x = -0.95 + k * 1.45; v.g.position.x = x; g.add(v.g); const c = label(String(n), { w: 0.46, h: 0.46, size: 0.86, color: "#14202a" }); c.position.set(x + 0.68, 0.24, 0.3); c.rotation.x = -0.2; g.add(c); return { v, c }; });
  return { g, B: B3, /** show[k] 0..1: test k runs from red to green, then its number appears */ set(show) { B3.forEach((b, k) => { const p = show[k]; b.v.g.visible = p > 0.001; b.v.fill(0.56, indicator(clamp((p - 0.15) / 0.6)), 0.76); const s = seg(p, 0.75, 0.95); b.c.visible = s > 0.01; b.c.scale.setScalar(Math.max(0.01, s)); }); } };
}

// ------------------------------------------------------------------ stomach, opened at the front
function stomach(scene, S) {
  S.renderer.localClippingEnabled = true; const g = new THREE.Group(); scene.add(g); const wall = real("s783Wall", "#d9827a", { roughness: 0.42, clearcoat: 0.5, side: THREE.BackSide }), front = glass("#f7b0a6", 1.5);
  const sweep = (P, k, mat, par) => { const c = new THREE.CatmullRomCurve3(P.map((p) => V(p[0], p[1], 0)), false, "centripetal"), n = 110, m = 56, pos = [], idx = []; for (let i = 0; i <= n; i++) { const u = i / n, f = u * (P.length - 1), a = Math.min(P.length - 2, Math.floor(f)), w = f - a, s = w * w * (3 - 2 * w), r = lerp(P[a][2], P[a + 1][2], s) * k; c.getPoint(u, A); c.getTangent(u, B); for (let j = 0; j <= m; j++) { const q = j / m * 6.2832; pos.push(A.x - B.y * Math.cos(q) * r, A.y + B.x * Math.cos(q) * r, Math.sin(q) * r * 0.85); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = i * (m + 1) + j; idx.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return mesh(G, mat, par); };
  const body = [[0.95, 2.72, 0.02], [0.9, 2.6, 0.36], [0.83, 2.35, 0.56], [0.76, 1.95, 0.66], [0.66, 1.5, 0.66], [0.42, 1.02, 0.58], [-0.02, 0.72, 0.44], [-0.45, 0.7, 0.32], [-0.78, 0.86, 0.19], [-0.98, 0.98, 0.15], [-1.18, 0.92, 0.2], [-1.36, 0.66, 0.22], [-1.42, 0.3, 0.22]], gul = [[0.02, 3.7, 0.17], [0.03, 3.1, 0.17], [0.1, 2.65, 0.17], [0.38, 2.3, 0.2], [0.62, 2.1, 0.2]];
  const b = sweep(body, 1, wall, g), f = sweep(body, 1.01, front, g), e = sweep(gul, 1, wall, g), f2 = sweep(gul, 1.01, front, g); for (const o of [f, f2]) { o.castShadow = false; o.renderOrder = 6; } b.castShadow = true; e.castShadow = true;
  const LV = 1.72, pl = new THREE.Plane(V(0, -1, 0), LV), lm = liquidMat("#d3202b", 0.62); lm.clippingPlanes = [pl]; lm.side = THREE.DoubleSide; const liq = sweep(body, 0.965, lm, g); liq.castShadow = false; liq.renderOrder = 3; const tm = liquidMat("#d3202b", 0.75), top = mesh(new THREE.CircleGeometry(1, 56), tm, g, 0.71, LV, 0); top.rotation.x = -Math.PI / 2; top.scale.set(0.64, 0.55, 1); top.castShadow = false; top.renderOrder = 4;
  const N = 70, D = dots(N, 0.028, std("#ffffff", { roughness: 1, emissive: "#ffffff", emissiveIntensity: 0.15 })), R = rng(15), P = []; g.add(D.mesh); for (let k = 0; k < N; k++) P.push({ d: 2.6 * R(), x: R() - 0.5, z: R() - 0.5, s: 0.6 + R() * 0.7 }); const c = new THREE.CatmullRomCurve3([V(0.03, 3.9, 0), V(0.04, 3.1, 0), V(0.12, 2.68, 0), V(0.42, 2.3, 0), V(0.66, 1.95, 0), V(0.7, LV, 0)]);
  return { g, set(t, t0) { const p = seg(t, t0 + 1.4, t0 + 4.4) * 0.62; lm.color.copy(indicator(p)); tm.color.copy(CC); P.forEach((q, k) => { const u = (t - t0 - q.d) / 1.3; if (u < 0) { D.set(k, A.set(0.03, 3.9, 0), 0.01); return; } if (u < 1) { c.getPoint(u * u * 0.4 + u * 0.6, A); A.x += q.x * 0.16; A.z += q.z * 0.16; } else { const w = 1 - Math.exp(-(u - 1) * 1.2); A.set(0.7 + q.x * (0.16 + 0.75 * w), LV - 0.85 * w, q.z * (0.16 + 0.5 * w)); } D.set(k, A, q.s * (1 - seg(u, 1.5, 2.6))); }); D.done(); } };
}

export default {
  id: "s7-8-3", book: "s7", sec: "8.3", poster: 2, title: { en: "Which remedy is best?", vi: "Loại thuốc chữa khó tiêu nào tốt nhất?" },
  scenes: [
    { name: "Question", dur: 8, en: "Here are two powders for indigestion. Which one is best?", vi: "Hai loại bột chữa khó tiêu, P và Q (ví dụ). Loại nào tốt nhất?", caps: [[0.8, 8, "Two indigestion <b>remedies</b>."], [3.0, 8, "Which one is <b>best</b>?"]],
      cam: [[0, [-2.4, 2.3, 6.6], [0, 0.85, 0]], [8, [1.0, 1.9, 5.4], [0, 0.85, 0]]] },
    { name: "Ask", dur: 12, flow: true, en: "Best can mean many things. So ask a question you can test. Which powder needs the fewest spatulas to neutralise the acid?", vi: "“Tốt nhất” chưa chính xác: ngon nhất hay rẻ nhất? Hãy hỏi điều có thể kiểm chứng: cần ít thìa bột nhất để trung hòa acid.", caps: [[0.8, 6.0, "“Best” is not a <b>precise</b> question."], [6.8, 12, "<b>Test</b> this: fewest spatulas to neutralise acid?"]],
      cam: [[0, [-0.8, 2.3, 6.2], [0, 0.8, 0]], [5.4, [0.2, 2.2, 5.8], [0, 0.8, 0]], [8.4, [3.9, 2.4, 6.0], [3.7, 0.95, 0]], [12, [4.3, 2.3, 5.4], [3.75, 0.95, 0]]] },
    { name: "Measure", dur: 15, flow: true, en: "The indicator makes the acid red. Add powder P, one spatula at a time. After four spatulas it turns green, so the acid is neutralised.", vi: "Acid có chất chỉ thị vạn năng nên màu đỏ. Thêm từng thìa bột P đến khi chuyển xanh lá: acid đã được trung hòa sau 4 thìa.", caps: [[0.8, 4.2, "Acid with universal indicator: <b class='hi'>red</b>."], [4.8, 10.6, "Add powder, one spatula at a time."], [12.0, 15, "Green: neutral after <b class='big'>4</b> spatulas"]],
      cam: [[0, [-1.6, 2.7, 6.8], [0.15, 1.15, 0]], [4, [-0.6, 2.8, 6.3], [0.15, 1.15, 0]], [11, [0.4, 2.7, 5.9], [0.05, 1.1, 0]], [15, [-0.4, 2.5, 5.7], [-0.2, 1.0, 0]]] },
    { name: "Repeat", dur: 14, flow: true, en: "One try is not enough to be sure. Repeat it with the same amount of acid. Powder P needs fewer spatulas every time. These are example results.", vi: "Số liệu ví dụ. Thử một lần thì chưa đủ chắc. Làm lại hai lần nữa với cùng lượng acid: P luôn cần ít thìa hơn Q.", caps: [[0.8, 5.0, "One try: P 4, Q 6. Sure?"], [5.6, 10.2, "<b>Repeat</b> it. Keep the acid the same."], [10.6, 14, "P needs fewer <b>every</b> time."]],
      cam: [[0, [-2.2, 2.9, 7.0], [-0.8, 1.2, 0]], [5, [-1.4, 2.8, 6.4], [-0.5, 1.2, 0]], [8, [0.4, 2.9, 7.2], [-0.05, 1.15, 0]], [14, [0.9, 2.9, 7.0], [-0.05, 1.15, 0]]] },
    { name: "Stomach", dur: 12, flow: true, en: "We can’t test inside your stomach, so this beaker is a model. The remedy neutralises some of the acid.", vi: "Không thể thử trong dạ dày của em, nên ta dùng cốc acid làm mô hình. Thuốc trung hòa bớt acid trong dạ dày; màu sắc ở đây chỉ để minh họa.", caps: [[0.8, 5.2, "The beaker is a <b>model</b> of your stomach."], [5.8, 12, "The remedy neutralises some <b>stomach acid</b>."]],
      cam: [[0, [-2.6, 2.4, 8.0], [-0.5, 1.6, 0]], [4.6, [-1.0, 2.3, 7.4], [-0.1, 1.65, 0]], [8, [0.5, 2.3, 6.4], [0.5, 1.65, 0]], [12, [1.2, 2.3, 6.2], [0.55, 1.6, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "We test powder R three times. Which result would you check again?", ans: "The nine! It does not fit the others.", vi: "Bột R được thử ba lần (số liệu ví dụ). Em sẽ thử lại kết quả nào?", caps: [[0.6, 10, "Powder R, three tries."], [2.4, 10, "Which result would you <b>check</b>?"], [10.5, 14, "The <b class='big'>9!</b> It does not fit."]],
      cam: [[0, [-1.8, 2.0, 5.9], [-0.25, 0.4, 0]], [10, [0.7, 2.0, 6.0], [0.0, 0.4, 0]], [14, [0.6, 1.9, 5.8], [0.05, 0.4, 0]]] }
  ],
  build(S) {
    const { scene } = S, bn = bench(28, 9.6, "#8f6d4d"); scene.add(bn); const ask = new THREE.Group(), rep = new THREE.Group(), qz = new THREE.Group(), md = new THREE.Group(); scene.add(ask, rep, qz, md);
    const a = tub(ask, "P", "#1f6fae", false), b = tub(ask, "Q", "#b4452f", false); a.position.set(-0.95, 0, 0); b.position.set(0.95, 0, 0); const no = canvasTex(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.strokeStyle = "#e0242c"; c.lineWidth = 34; c.lineCap = "round"; c.beginPath(); c.moveTo(40, 40); c.lineTo(216, 216); c.moveTo(216, 40); c.lineTo(40, 216); c.stroke(); });
    const cards = ["best taste?", "lowest price?"].map((s, k) => { const g = new THREE.Group(); ask.add(g); g.position.set(k ? 1.0 : -1.0, 0.02, 1.25); const c = label(s, { w: 1.5, h: 0.42, size: 0.66 }); c.position.y = 0.22; g.add(c); g.rotation.x = -0.28; const x = mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: no, transparent: true, toneMapped: false }), g, 0, 0.22, 0.02); x.castShadow = false; x.renderOrder = 9; return { g, x }; });
    const ab = labBeaker(0.8, 1.65, [["50", 0.45], ["100", 0.85], ["150", 1.25]], { opacity: 0.72 }); ab.fill(0.88, "#d3202b", 0.74); ab.g.position.set(3.4, 0, -0.1); ask.add(ab.g); const sp = spatula(ask); sp.position.set(4.55, 0.03, 0.75); sp.rotation.y = 0.5; sp.heap(0.95); sp.traverse((o) => { o.castShadow = true; });
    const T = trial(scene); mesh(rbox(5.6, 1.3, 1.25, 0.04), real("wood", "#b98a58", { roughness: 0.65 }), rep, -0.35, 0.65, -1.25); const rp = row(rep, "P", "#1f6fae", [4, 5, 4], 0, 0.35), rq = row(rep, "Q", "#b4452f", [6, 6, 7], 1.3, -1.25), rr = row(qz, "R", "#2f8a57", [5, 9, 5], 0, 0); const ring = mesh(new THREE.TorusGeometry(0.42, 0.028, 12, 72), std("#ffb01f", { emissive: "#ff9a00", emissiveIntensity: 0.9, depthTest: false, transparent: true }), qz, 0, 0, 0); ring.castShadow = false; ring.renderOrder = 10;
    const mb = labBeaker(0.8, 1.65, [["50", 0.45], ["100", 0.85], ["150", 1.25]], { opacity: 0.72 }); mb.fill(0.88, "#d3202b", 0.74); mb.g.position.set(-2.5, 0, 0); md.add(mb.g); const st = stomach(md, S); st.g.position.set(0.35, 0.05, 0); const base = lathe([[0.0001, 0], [0.75, 0], [0.78, 0.04], [0.74, 0.09], [0.1, 0.11], [0.05, 0.14], [0.05, 0.62], [0.0001, 0.62]], std("#30363b", { metalness: 0.6, roughness: 0.4 }), md, 56); base.position.set(0.55, 0, -0.1);
    const lab = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#86a0a5"); l.addColorStop(1, "#3a4c51"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; c.fillStyle = "rgba(236,245,244,.45)"; c.fillRect(80, 0, 330, 210); c.fillRect(520, 0, 330, 210); const q = rng(12); c.fillStyle = "rgba(30,42,46,.5)"; c.fillRect(0, 262, 960, 12); for (let k = 0; k < 14; k++) { c.fillStyle = ["rgba(90,140,170,.5)", "rgba(205,150,90,.5)", "rgba(235,230,215,.5)"][k % 3]; c.fillRect(16 + k * 69, 222 - q() * 40, 28, 90); } }), clinic = studio("#54707a", "#2a3d45", "#0f181c");
    return function frame(k, t) {
      ask.visible = k < 2; ab.g.visible = sp.visible = k === 1; T.g.visible = k === 2; rep.visible = k === 3; md.visible = k === 4; qz.visible = k === 5; scene.background = k === 4 ? clinic : lab; scene.environmentIntensity = 0.8; S.hemi.intensity = 0.55; S.rim.intensity = 1.6;
      cards.forEach((c, i) => { const s = k === 1 ? seg(t, 1.2 + i * 0.9, 1.9 + i * 0.9) : 0, x = k === 1 ? seg(t, 4.2 + i * 0.4, 4.7 + i * 0.4) : 0; c.g.visible = s > 0.01; c.g.scale.setScalar(Math.max(0.01, s)); c.x.visible = x > 0.01; c.x.scale.setScalar(Math.max(0.01, x)); });
      if (k === 2) T.set(t);
      else if (k === 3) { const r = (a0) => lin(t, a0, a0 + 2.4); rp.set([1, r(5.4), r(7.4)]); rq.set([1, r(5.9), r(7.9)]); }
      else if (k === 4) st.set(t, 5.6);
      else if (k === 5) { rr.set([1, 1, 1]); const p = seg(t, 10.4, 11.2), c = rr.B[1].c; ring.visible = p > 0.01; ring.position.set(c.position.x, c.position.y, c.position.z + 0.04); ring.rotation.x = -0.2; ring.scale.setScalar(Math.max(0.01, p) * (1 + 0.05 * Math.sin(t * 4))); }
    };
  }
};

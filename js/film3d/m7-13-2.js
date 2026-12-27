// Film "Can one ball be both?" - Mathematics 7, topic 13.2 Mutually exclusive outcomes (15 pool balls; every fraction is counted from the balls).
// Exports the pool balls and the rolling.
import { THREE, V, seg, lin, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, UP } from "./core.js";
import { rbox, picture, steelM } from "./lab-emag.js";
import { bokeh } from "./m7-15-5.js";
import { dimLine } from "./m8-8-2.js";
import { rich } from "./m7-11-3.js";

const F = "'Segoe UI', system-ui, -apple-system, sans-serif", R = 0.42, TAU = Math.PI * 2, BLUE = "#1c6fc0", ORANGE = "#c2570a";
const PAINT = ["#f4b400", "#1746a2", "#d11f1f", "#5a2a8c", "#ef6a12", "#0f7a3c", "#7a1f22", "#121214"], NUM = [...Array(15).keys()].map((i) => i + 1), plain = (n) => n <= 8, yellow = (n) => n % 8 === 1;   // 9 to 15 are striped in the colours of 1 to 7
const PLAIN = NUM.filter(plain), STRIPED = NUM.filter((n) => !plain(n)), YELLOW = NUM.filter(yellow), NINE = NUM.slice(0, 9), EVEN = NINE.filter((n) => n % 2 === 0);

LOOKS.m7132Felt = `float f = vn(q * 60.), g = vn(vec3(q.x * 120., 1., q.z * 45.)), n = fbm(q * .7); hgt = .003 * f + .002 * g; tint = vec3(.80 + .18 * f + .10 * g) * (.88 + .20 * n);`;
LOOKS.m7132Velvet = `float f = vn(q * 90.), n = fbm(q * 2.2); hgt = .004 * f + .02 * n; tint = vec3(.55 + .25 * f + .55 * n);`;

/** pool ball number n (1 to 15), radius r; its number looks to +z */
export function poolBall(parent, n, r = R) {
  const c = PAINT[(n - 1) % 8], st = n > 8, t = picture(1024, 512, (g) => { g.fillStyle = st ? "#fbf6e8" : c; g.fillRect(0, 0, 1024, 512); if (st) { g.fillStyle = c; g.fillRect(0, 138, 1024, 236); } for (const x of [256, 768]) { g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(x, 256, 86, 0, 7); g.fill(); g.fillStyle = "#111417"; g.font = "800 " + (n > 9 ? 112 : 132) + "px " + F; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), x, 264); if (n === 6 || n === 9) g.fillRect(x - 32, 318, 64, 9); } });
  return mesh(sphere(r, 56, 40), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.05, envMapIntensity: 0.42 }), parent);
}
const Q0 = new THREE.Quaternion(), QX = new THREE.Quaternion(), D = V(0, 0, 0), AX = V(0, 0, 0);
/** ball o rolls without sliding from a to b ([x, z]), u = 0..1; at b its number looks up at the angle e towards the camera. h = height above the cloth */
export function rollTo(o, a, b, u, e = 0.95, h = 0, r = R) {
  o.position.set(lerp(a[0], b[0], u), r + h, lerp(a[1], b[1], u)); D.set(b[0] - a[0], 0, b[1] - a[1]); const L = D.length(); Q0.setFromAxisAngle(V(1, 0, 0), -e); if (L > 1e-4) { AX.crossVectors(UP, D.divideScalar(L)); QX.setFromAxisAngle(AX, -(L * (1 - u)) / r); Q0.premultiply(QX); } o.quaternion.copy(Q0);
}
/** velvet bag lying on its side, mouth towards +x at x = 1.75, bottom at y = 0 */
function bag(parent) {
  const g = new THREE.Group(); parent.add(g); const pr = [[-1.75, 0.05], [-1.68, 0.5], [-1.4, 0.98], [-0.8, 1.34], [-0.1, 1.38], [0.55, 1.12], [1.0, 0.80], [1.2, 0.72], [1.4, 0.82], [1.75, 1.04]], n = 90, m = 120, P = [], I = [], rad = new THREE.SplineCurve(pr.map((p) => new THREE.Vector2(...p))); for (let i = 0; i <= n; i++) { const q = rad.getPoint(i / n), f = clamp((q.x + 0.2) / 1.3); for (let k = 0; k <= m; k++) { const a = k / m * TAU, w = 1 + f * 0.085 * Math.sin(a * 13 + 0.6 * Math.sin(q.x * 3)) + (1 - f) * 0.045 * Math.sin(a * 5 + q.x * 4) * Math.sin(q.x * 4.6 + a * 2), y = q.y * w * Math.sin(a) * 0.92, z = q.y * w * Math.cos(a); P.push(q.x, Math.max(y, -0.74 + 0.02 * Math.sin(a * 9)) + 0.76, z); if (i < n && k < m) { const s = i * (m + 1) + k; I.push(s, s + m + 1, s + 1, s + 1, s + m + 1, s + m + 2); } } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setIndex(I); G.computeVertexNormals(); mesh(G, Object.assign(real("m7132Velvet", "#7a1430", { roughness: 0.85, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color("#ff7a9a") }), { side: THREE.DoubleSide }), g); const gold = new THREE.MeshPhysicalMaterial({ color: "#d9a43a", metalness: 0.5, roughness: 0.4 }), cord = []; for (let k = 0; k <= 60; k++) { const a = k / 60 * TAU; cord.push(V(1.17, Math.max(0.03, 0.78 + 0.735 * Math.sin(a)), 0.80 * Math.cos(a))); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cord, true), 120, 0.04, 10), gold, g); const e = [V(1.17, 0.8, 0.8), V(1.15, 0.35, 1.02), V(1.3, 0.05, 1.25), V(1.7, 0.045, 1.6), V(1.6, 0.045, 2.1)]; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e), 60, 0.032, 10), gold, g); mesh(sphere(0.09, 20, 14), gold, g, 1.6, 0.09, 2.14); return g;
}
/** the table: cloth, far rail with its cushion, sights and a pocket, a cue */
function table(parent) {
  mesh(new THREE.BoxGeometry(44, 0.4, 27), real("m7132Felt", "#1766a8", { roughness: 1 }), parent, 0, -0.2, 4).castShadow = false; const zr = -7.2, felt = real("m7132Felt", "#125a96", { roughness: 1 }), wood = real("wood", "#7a3f22", { roughness: 0.3, clearcoat: 0.6 }); for (const s of [-1, 1]) { const c = new THREE.Shape(); [[0, 0], [0.62, 0.44], [0.5, 0.62], [-0.3, 0.62], [-0.3, 0]].forEach((p, i) => c[i ? "lineTo" : "moveTo"](...p)); const G = new THREE.ExtrudeGeometry(c, { depth: 17, bevelEnabled: false }); G.rotateY(-Math.PI / 2); const o = mesh(G, felt, parent, s > 0 ? 18.2 : -1.2, 0, zr); o.rotation.y = 0; const w = mesh(rbox(17, 0.8, 1.5, 0.06, 0.05), wood, parent, s * 9.75, 0.3, zr - 1.0); w.receiveShadow = true; for (let k = 0; k < 3; k++) { const d = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 4), std("#f3ead2", { roughness: 0.3 }), parent, s * (4.2 + k * 3.8), 0.705, zr - 1.0); d.castShadow = false; } }
  mesh(cyl(0.95, 0.9, 0.02, 48), std("#050506", { roughness: 1 }), parent, 0, 0.012, zr - 0.5); const lt = mesh(new THREE.TorusGeometry(1.05, 0.2, 16, 48, Math.PI), std("#1a1412", { roughness: 0.5 }), parent, 0, 0.6, zr - 0.6); lt.rotation.x = -Math.PI / 2; const cue = new THREE.Group(); parent.add(cue); mesh(cyl(0.075, 0.13, 9, 24), real("wood", "#e0b878", { roughness: 0.3 }), cue, 0, 0, 0); mesh(cyl(0.13, 0.17, 5, 24), new THREE.MeshPhysicalMaterial({ color: "#1c1a22", roughness: 0.25, clearcoat: 1 }), cue, 0, -7, 0); mesh(cyl(0.074, 0.076, 0.3, 24), std("#f7f3e8"), cue, 0, 4.6, 0); mesh(cyl(0.07, 0.073, 0.12, 24), std("#2b6fa8", { roughness: 0.9 }), cue, 0, 4.8, 0); cue.rotation.set(0, 0, -Math.PI / 2 + 0.01); cue.rotation.y = 0.14; cue.position.set(-6, 0.17, -5.1); return cue;
}

// ---- places of the balls ([x, z]) in the scenes
const ringOf = (list, cx, cz, r, a0 = 0) => Object.fromEntries(list.map((n, i) => [n, i === list.length - 1 ? [cx, cz] : [cx + r * Math.cos(a0 + i * TAU / (list.length - 1)), cz + r * Math.sin(a0 + i * TAU / (list.length - 1))]]));
const H1 = { c: [-2.55, -0.2], r: 2.02 }, H2 = { c: [2.55, -0.2], r: 2.02 }, HY = { c: [-0.6, 0.1], r: 1.62 }, HS = { c: [2.25, 0.1], r: 2.25 };
const GROUPS = { ...ringOf(PLAIN, ...H1.c, 1.18, -1.57), ...ringOf(STRIPED, ...H2.c, 1.15, -1.57) };
const OVER = { ...ringOf(STRIPED.slice(1), 2.82, 0.1, 1.0, 0.6), 1: [-1.3, 0.1], 9: [(HS.c[0] - HS.r + HY.c[0] + HY.r) / 2, 0.1] }; PLAIN.slice(1).forEach((n, i) => { OVER[n] = [-3.6 + i * 1.2, -3.1]; });
const S3 = Math.sqrt(3), rack = (rows, list, z0) => { const P = {}; let k = 0; rows.forEach((c, r) => { for (let i = 0; i < c; i++) P[list[k++]] = [(i - (c - 1) / 2) * 2 * R, z0 + r * S3 * R]; }); return P; }, TRI = rack([1, 2, 3, 4, 5], [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15], -1.75), DIA = rack([1, 2, 3, 2, 1], NINE, -1.55), LOOSE = Object.fromEntries(NINE.map((n) => [n, [DIA[n][0] * 1.3, -0.1 + (DIA[n][1] + 0.1) * 1.3]])), GAP = 0.86, ROW = Object.fromEntries(NUM.map((n, i) => [n, [(i - 7) * GAP, 0.2]]));
const WIDE = Object.fromEntries(NUM.map((n) => [n, [TRI[n][0] * 1.9, 0.2 + (TRI[n][1] - 0.2) * 1.9]])), FRONT = Object.fromEntries(NUM.map((n) => [n, [ROW[n][0], 6.5]]));   // balls that roll together never cross
const inHoop = (P, h, n) => Math.hypot(P[n][0] - h.c[0], P[n][1] - h.c[1]) + R < h.r;

const OUT = 11;
export default {
  id: "m7-13-2", book: "7", sec: "13.2", poster: 1, title: { en: "Can one ball be both?", vi: "Một quả bóng có thể là cả hai không?" },
  scenes: [
    { name: "Question", dur: 8.5, en: "There are 15 balls in the bag. You take one without looking. What can happen?", vi: "Trong túi có 15 quả bi-a. Lấy một quả mà không nhìn: những kết quả nào có thể xảy ra?", caps: [[0.8, 8.5, "15 balls in a bag. Which one comes <b>out</b>?"]],
      cam: [[0, [-2.4, 2.8, 8.6], [0.2, 0.75, -0.6]], [8.5, [2.6, 2.3, 7.4], [0.9, 0.7, -0.4]]] },
    { name: "Mutually exclusive", dur: 13, flow: true, en: "Each ball is either plain or striped. It is never both. Outcomes that cannot happen together are mutually exclusive.", vi: "Mỗi quả hoặc một màu trơn (plain), hoặc có sọc (striped). Hai kết quả không thể xảy ra cùng lúc gọi là xung khắc (mutually exclusive).", caps: [[0.8, 7.2, "One ball is never plain <b>and</b> striped."], [7.6, 13, "These outcomes are <b>mutually exclusive</b>."]],
      cam: [[0, [-2.2, 3.2, 9.4], [0, 0.4, -0.8]], [3.0, [-0.6, 8.4, 7.1], [0, 0, 0.0]], [13, [0.6, 8.2, 6.8], [0, 0, 0.1]]] },
    { name: "Not exclusive", dur: 12, flow: true, en: "Ball 9 is yellow and it is also striped, so it goes in both circles. These two outcomes can happen together.", vi: "Vàng và có sọc: quả số 9 nằm trong cả hai vòng. Hai kết quả này có thể xảy ra cùng lúc nên không xung khắc.", caps: [[0.8, 6.8, "Yellow <b>and</b> striped? Ball 9 is both!"], [7.2, 12, "These are <b>not</b> mutually exclusive."]],
      cam: [[0, [0.8, 8.6, 7.1], [0.3, 0, -0.5]], [12, [-0.4, 8.5, 6.9], [0.3, 0, -0.5]]] },
    { name: "Equally likely", dur: 11, flow: true, en: "All the balls have the same size and mass. So each one is equally likely: 1 chance in 15.", vi: "15 quả cùng kích thước, cùng khối lượng nên quả nào cũng có khả năng được chọn như nhau (equally likely): 1 trong 15.", caps: [[0.8, 5.8, "Same size, same mass: all <b>equally likely</b>."], [6.2, 11, "Probability of number 4: <b class='hi'>1/15</b>"]],
      cam: [[0, [-1.2, 7.4, 7.0], [0, 0.1, -0.2]], [2.8, [-0.6, 6.6, 5.9], [0, 0.1, -0.1]], [11, [0.6, 6.4, 5.8], [0, 0.1, -0.1]]] },
    { name: "Sum is 1", dur: 15, flow: true, en: "You do not need an experiment. Just count, and you have the theoretical probability. One of the two outcomes must happen, so their probabilities add up to 1.", vi: "Không cần thử nghiệm: đếm là ra xác suất lí thuyết. Chắc chắn đúng một trong hai kết quả xảy ra nên tổng hai xác suất bằng 1.", caps: [[0.8, 6.6, `<b>Theoretical probability</b> of striped: <b class='hi'>${STRIPED.length}/15</b>`], [7.0, 10.8, "One of the two <b>must</b> happen."], [11.2, 15, `${PLAIN.length}/15 + ${STRIPED.length}/15 = <b>1</b>`]],
      cam: [[0, [1.0, 8.2, 12.6], [0, 0.2, -0.3]], [15, [-0.6, 9.2, 11.8], [0, 0.2, -0.1]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Now there are only 9 balls. What is the probability of an even number?", ans: "Right! 4 balls out of 9 are even.", vi: "Bây giờ chỉ có 9 quả, từ 1 đến 9. Đếm các quả mang số chẵn.", caps: [[0.6, 10, "9 balls. <b>Probability</b> of an even number?"], [10.5, 14, `${EVEN.join(", ")}: <b class='big'>${EVEN.length}/${NINE.length}</b>`]],
      cam: [[0, [-1.0, 4.7, 7.2], [0, 0.12, -0.2]], [14, [0.7, 4.5, 7.0], [0, 0.12, -0.2]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S; scene.background = bokeh("#4a3a2c", "#241a14", "#0d0907", ["rgba(255,196,110,.45)", "rgba(255,150,80,.35)", "rgba(120,190,150,.25)"], 21); const cue = table(scene), bg = bag(scene), balls = Object.fromEntries(NUM.map((n) => [n, poolBall(scene, n)])); bg.position.set(-1.2, 0, 0);
    // shade over the table: a warm cone of light
    const hoop = (col) => { const o = mesh(new THREE.TorusGeometry(1, 0.03, 14, 120), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.35, clearcoat: 0.7, emissive: col, emissiveIntensity: 0.25 }), scene); o.rotation.x = Math.PI / 2; return o; }, h1 = hoop("#58b2ff"), h2 = hoop("#ff9a3c"), put = (o, c, r, drop = 0) => { o.position.set(c[0], 0.05 + drop, c[1]); o.scale.set(r, r, 1.6); };
    const tri = new THREE.Group(); scene.add(tri); { const wd = real("wood", "#a4642f", { roughness: 0.35 }), z0 = -1.75, zb = z0 + 4 * S3 * R, zc = (z0 * 1 + zb * 2) / 3, q = [0, 1, 2].map((k) => { const a = -Math.PI / 2 + k * TAU / 3, d = 8 * R / S3 + 2 * (R + 0.02); return V(d * Math.cos(a), 0.34, zc + d * Math.sin(a)); }); q.forEach((a, i) => { const b = q[(i + 1) % 3], m = a.clone().lerp(b, 0.5), o = mesh(rbox(a.distanceTo(b) + 0.1, 0.42, 0.13, 0.05, 0.03), wd, tri), nx = m.clone().sub(V(0, 0.34, zc)).normalize(); o.position.copy(m).addScaledVector(nx, 0.066); o.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); }); }
    const C = (s, bgc) => rich(scene, [[s, "#ffffff"]], { h: 0.082, bg: bgc }), cP = C("plain", BLUE), cS = C("striped", ORANGE), cY = C("yellow", "#9a7400"), c4 = C("1/15", ORANGE), cp8 = C(PLAIN.length + "/15", BLUE), cs7 = C(STRIPED.length + "/15", ORANGE), c1 = C("15/15 = 1", "#1f7a45"), chips = [cP, cS, cY, c4, cp8, cs7, c1]; const d1 = dimLine(scene, "#6fbcff", 0.03, true), d2 = dimLine(scene, "#ffab52", 0.03, true), d3 = dimLine(scene, "#6fe0a0", 0.03, true);
    if (!PLAIN.every((n) => inHoop(GROUPS, H1, n)) || !STRIPED.every((n) => inHoop(GROUPS, H2, n)) || !YELLOW.every((n) => inHoop(OVER, HY, n)) || !STRIPED.every((n) => inHoop(OVER, HS, n)) || NUM.filter((n) => inHoop(OVER, HY, n) && inHoop(OVER, HS, n)).join() !== "9") console.error("m7-13-2: a ball is not in its hoop");
    Object.assign(S.key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -7, near: 1, far: 30 }); S.key.shadow.camera.updateProjectionMatrix(); const o0 = [0, 0];

    return function frame(k, t) {
      S.key.position.set(-3, 13, 4); S.key.intensity = 2.5; S.key.color.set("#ffe6c2"); S.hemi.intensity = 0.5; S.rim.intensity = 0.5; S.fill.intensity = 0.35; scene.environmentIntensity = 0.75; for (const c of chips) c.m.visible = false; for (const d of [d1, d2, d3]) d.g.visible = false; h1.visible = h2.visible = tri.visible = false; bg.visible = k === 0; cue.visible = k === 0 || k === 5; for (const n of NUM) balls[n].visible = k !== 0;
      const all = (A, B, a, b, e, wave = 0.5) => NUM.forEach((n, i) => { const s = a + (i / 14) * wave; rollTo(balls[n], A[n] || o0, B[n], seg(t, s, b - wave + (i / 14) * wave), e); });
      if (k === 0) { const u = lin(t, 2.6, 6.0), p = 1 - (1 - u) ** 2.2; balls[OUT].visible = true; rollTo(balls[OUT], [-0.7, 0], [2.75, 0.55], p, 0.42, 0.02 * (1 - p)); return; }
      if (k === 1) { all(GROUPS, GROUPS, 0, 1, 0.88); const a = seg(t, 1.0, 2.2), b = seg(t, 2.4, 3.6); h1.visible = a > 0; h2.visible = b > 0; put(h1, H1.c, H1.r, 4 * (1 - a)); put(h2, H2.c, H2.r, 4 * (1 - b)); cP.at(cam, V(H1.c[0], 0.3, H1.c[1] - H1.r - 0.42), seg(t, 2.0, 2.6)); cS.at(cam, V(H2.c[0], 0.3, H2.c[1] - H2.r - 0.42), seg(t, 3.4, 4.0)); return; }
      if (k === 2) { all(OVER, OVER, 0, 1, 0.88); const a = seg(t, 0.8, 2.0), b = seg(t, 2.6, 3.8); h2.visible = a > 0; h1.visible = b > 0; put(h2, HS.c, HS.r, 5 * (1 - a)); put(h1, HY.c, HY.r, 5 * (1 - b)); cS.at(cam, V(HS.c[0] + 0.9, 0.3, HS.c[1] + HS.r + 0.02), seg(t, 1.8, 2.4)); cY.at(cam, V(HY.c[0] - 0.7, 0.3, HY.c[1] + HY.r + 0.16), seg(t, 3.6, 4.2)); const j = seg(t, 4.6, 5.3) * (1 - seg(t, 6.2, 6.9)); if (t > 4.5) rollTo(balls[9], OVER[9], OVER[9], 1, 0.88, 0.55 * j); return; }
      if (k === 3) { all(WIDE, TRI, 0.4, 2.6, 0.92, 0); const a = seg(t, 2.6, 3.8), j = seg(t, 6.2, 7.2); h1.visible = h2.visible = false; tri.visible = a > 0; tri.position.y = 5 * (1 - a); if (t > 3) rollTo(balls[4], TRI[4], TRI[4], 1, 0.92, 0.95 * j); c4.at(cam, V(TRI[4][0] + 0.1, R * 2 + 0.95 + 0.62, TRI[4][1] - 0.2), seg(t, 7.0, 7.6)); return; }
      if (k === 4) { all(FRONT, ROW, 0, 3.2, 0.72, 1.0); const z = 0.0, YL = 1.12, z2 = 0.2 + R + 0.5, x = (i) => (i - 7) * GAP, E = GAP / 2 - 0.03; d2.set(V(x(PLAIN.length) - E, YL, z), V(x(14) + E, YL, z), seg(t, 3.8, 4.8)); cs7.at(cam, V((x(PLAIN.length) + x(14)) / 2, YL + 0.55, z), seg(t, 4.6, 5.2)); d1.set(V(x(0) - E, YL, z), V(x(PLAIN.length - 1) + E, YL, z), seg(t, 7.2, 8.2)); cp8.at(cam, V((x(0) + x(PLAIN.length - 1)) / 2, YL + 0.55, z), seg(t, 8.0, 8.6)); d3.set(V(x(0) - E, 0.05, z2), V(x(14) + E, 0.05, z2), seg(t, 10.8, 12.0)); c1.at(cam, V(0, 0.1, z2 + 0.6), seg(t, 11.8, 12.4)); return; }
      NUM.forEach((n) => { balls[n].visible = n <= 9; if (n <= 9) rollTo(balls[n], LOOSE[n], LOOSE[n], 1, 0.62, n % 2 ? 0 : 0.6 * seg(t, 10.3 + n * 0.12, 11.0 + n * 0.12)); });
    };
  }
};

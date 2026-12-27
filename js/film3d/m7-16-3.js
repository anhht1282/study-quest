// Film "From a row to a pie chart" - Mathematics 7, topic 16.3 Pie charts and waffle diagrams. Exports the cap and the sector.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, std, bench, backdrop, radial, UP } from "./core.js";
import { chip } from "./m8-8-2.js";
import { rod } from "./m7-8-2.js";
import { joinGeo } from "./s7-1-3.js";
import { canvasTex } from "./s8-5-1.js";
import { apple } from "./s8-7-4.js";

const TAU = Math.PI * 2, RAD = Math.PI / 180;
LOOKS.m716cloth = `float a = vn(q * 150.), n = fbm(q * 6.); hgt = .0008 * a; tint = vec3(.86 + .16 * n + .08 * a);`;
LOOKS.m716felt = `float n = fbm(q * 4.), f = vn(q * 60.), g = vn(vec3(q.x * 90., 1., q.z * 22.)); hgt = .003 * f + .002 * g; tint = vec3(.82 + .16 * n + .12 * f + .06 * g);`;

// the data: 24 students, listed clockwise from the top of the pie chart
const CLUB = [["football", 10, "#1c6fd0", "#134c8f"], ["swimming", 6, "#27a350", "#176d34"], ["art", 5, "#e2402c", "#a02718"], ["music", 3, "#f3b51b", "#8a5f00"]], N = CLUB.reduce((a, c) => a + c[1], 0), PER = 360 / N;   // 360 / 24 = 15 degrees
const OF = CLUB.flatMap((c, i) => Array(c[1]).fill(i)), FROM = CLUB.map((c, i) => CLUB.slice(0, i).reduce((a, x) => a + x[1], 0) * PER), DEG = CLUB.map((c) => c[1] * PER);   // 150, 90, 75, 45
const GAP = 0.46, LEN = N * GAP, RING = LEN / TAU, SECT = RING - 0.27;
const QZ = [["pink", 5, "#ee5a9c"], ["blue", 7, "#3b78c9"], ["white", 6, "#f1efe8"]], QN = 18, QR = QN * GAP / TAU, QOF = QZ.flatMap((c, i) => Array(c[1]).fill(i));

// a finished pie chart to read: 48 students and their favourite fruit, clockwise from the top; the angles add up to 360 degrees
const FR = [["lemon", 30, "#f2cf3a", "#7a6200"], ["kiwi", 45, "#86b13c", "#466312"], ["apple", 135, "#d8574c", "#8e2018"], ["orange", 150, "#f2933a", "#9c4a00"]], FT = 48, FF = FR.map((c, i) => FR.slice(0, i).reduce((a, x) => a + x[1], 0)), KI = 1, PARTS = 360 / FR[KI][1], KN = FT / PARTS;   // kiwi: 45 of 360 degrees = 1/8, and 1/8 of 48 = 6
/** cut face of a lemon or an orange */
const citrus = (rind, pith, flesh, light, n) => canvasTex(512, 512, (g) => { const c = 256; g.fillStyle = rind; g.beginPath(); g.arc(c, c, 254, 0, 7); g.fill(); g.fillStyle = pith; g.beginPath(); g.arc(c, c, 238, 0, 7); g.fill(); const R = rng(n * 7 + 3); for (let k = 0; k < n; k++) { const a = k * TAU / n, b = TAU / n * 0.46, h = g.createRadialGradient(c, c, 20, c, c, 218); h.addColorStop(0, light); h.addColorStop(0.35, flesh); h.addColorStop(1, flesh); g.fillStyle = h; g.beginPath(); g.moveTo(c + Math.cos(a) * 24, c + Math.sin(a) * 24); g.lineTo(c + Math.cos(a - b) * 200, c + Math.sin(a - b) * 200); g.quadraticCurveTo(c + Math.cos(a) * 236, c + Math.sin(a) * 236, c + Math.cos(a + b) * 200, c + Math.sin(a + b) * 200); g.closePath(); g.fill(); g.save(); g.clip(); g.globalAlpha = 0.35; g.strokeStyle = light; g.lineWidth = 3; for (let j = 0; j < 26; j++) { const q = a + (R() - 0.5) * 2 * b, r0 = 40 + R() * 130; g.beginPath(); g.moveTo(c + Math.cos(q) * r0, c + Math.sin(q) * r0); g.lineTo(c + Math.cos(q) * (r0 + 40), c + Math.sin(q) * (r0 + 40)); g.stroke(); } g.restore(); } });
const kiwiFace = () => canvasTex(512, 512, (g) => { const c = 256, h = g.createRadialGradient(c, c, 0, c, c, 252); [[0, "#f3f0cf"], [0.2, "#e9ecbb"], [0.3, "#a9cc4c"], [0.55, "#7fb32c"], [0.92, "#6da022"], [0.95, "#5a4a24"], [1, "#6b5230"]].forEach(([p, k]) => h.addColorStop(p, k)); g.fillStyle = h; g.beginPath(); g.arc(c, c, 254, 0, 7); g.fill(); const R = rng(11); g.strokeStyle = "rgba(225,238,160,.5)"; g.lineWidth = 4; for (let k = 0; k < 44; k++) { const a = k * TAU / 44; g.beginPath(); g.moveTo(c + Math.cos(a) * 70, c + Math.sin(a) * 70); g.lineTo(c + Math.cos(a) * 215, c + Math.sin(a) * 215); g.stroke(); } g.fillStyle = "#17140f"; for (let k = 0; k < 66; k++) { const a = k * TAU / 66 + R() * 0.05, r = 92 + R() * 52; g.save(); g.translate(c + Math.cos(a) * r, c + Math.sin(a) * r); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 11, 5.5, 0, 0, 7); g.fill(); g.restore(); } });
/** half a fruit with the cut face up, radius r */
function halfFruit(parent, r, tex, skin) { const g = new THREE.Group(); parent.add(g); const h = r * 0.55, b = mesh(new THREE.LatheGeometry(Array.from({ length: 15 }, (_, i) => { const a = i / 14 * Math.PI / 2; return new THREE.Vector2(Math.max(0.0001, Math.sin(a) * r), h * (1 - Math.cos(a))); }), 60), std(skin, { roughness: 0.6 }), g); const f = mesh(new THREE.CircleGeometry(r, 60), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.25 }), g, 0, h + 0.001, 0); f.rotation.x = -Math.PI / 2; b.receiveShadow = true; return g; }

/** one baseball cap, 0.44 wide, standing on y = 0, peak towards +z */
export function capGeo() {
  const geos = [], put = (nu, nv, f, col) => { const p = [], c = [], I = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { p.push(...f(i / nu, j / nv)); const k = col(i / nu, j / nv); c.push(k, k, k); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, a + 1, b + 1, a, b + 1, b); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); G.setIndex(I); G.computeVertexNormals(); geos.push(G); };
  const seam = (u) => { const a = (u * 6) % 1, d = Math.min(a, 1 - a); return Math.exp(-d * d * 1800); };
  put(48, 14, (u, v) => { const a = u * TAU, e = v * Math.PI / 2, r = Math.pow(Math.sin(e), 0.82) * (1 - 0.018 * seam(u)), y = 0.02 + 0.205 * Math.pow(Math.cos(e), 0.72); return [Math.sin(a) * r * 0.2, y, Math.cos(a) * r * 0.225 - 0.02 * Math.cos(e)]; }, (u, v) => 1 - 0.35 * seam(u) * Math.min(1, v * 4) - (v > 0.95 ? 0.12 : 0));
  const peak = (h) => (u, v) => { const a = (u - 0.5) * 2.5, x0 = Math.sin(a) * 0.196, z0 = Math.cos(a) * 0.22, b = (u - 0.5) * 2, x1 = Math.sin(b * 1.25) * 0.205, z1 = 0.2 + 0.215 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(b), 2.6)), 0.55) - 0.13 * Math.pow(Math.abs(b), 3), x = lerp(x0, x1, v), z = lerp(z0, Math.max(z0, z1), v); return [x, 0.05 + h - x * x * 0.8 - v * 0.012, z]; };
  put(26, 8, (u, v) => peak(0.008)(1 - u, v), (u, v) => 0.92 - 0.16 * (Math.abs((v * 5) % 1 - 0.5) < 0.12 ? 1 : 0)); put(26, 3, peak(-0.004), () => 0.6);
  put(14, 6, (u, v) => { const a = u * TAU, e = v * Math.PI / 2; return [Math.sin(a) * Math.sin(e) * 0.022, 0.222 + Math.cos(e) * 0.014, Math.cos(a) * Math.sin(e) * 0.022 - 0.02]; }, () => 0.85); return joinGeo(geos);
}
/** flat piece of felt: sector of a circle, angles in degrees clockwise from the top; set(from, to) */
export function sector(parent, color, r, th = 0.03) {
  const S = 72, P = new Float32Array((S + 1) * 4 * 3 + 3), I = []; for (let i = 0; i < S; i++) { const a = 1 + i * 4, b = a + 4; I.push(0, b, a, a + 1, b + 1, b + 2, a + 1, b + 2, a + 2); } const G = new THREE.BufferGeometry(), M = new Float32Array(P.length); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.BufferAttribute(M, 3)); G.setIndex(I); M.set([0, 1, 0], 0); P.set([0, th, 0], 0);
  const m = mesh(G, real("m716felt", color, { roughness: 0.95, side: THREE.DoubleSide }), parent); m.frustumCulled = false; m.castShadow = false;
  return { m, set(f, t) { m.visible = t - f > 0.05; if (!m.visible) return; for (let i = 0; i <= S; i++) { const a = lerp(f, t, i / S) * RAD, x = Math.sin(a), z = -Math.cos(a), k = (1 + i * 4) * 3; P.set([x * r, th, z * r, x * r, th, z * r, x * r, 0, z * r], k); M.set([0, 1, 0, x, 0, z, x, 0, z], k); } G.attributes.position.needsUpdate = G.attributes.normal.needsUpdate = true; } };
}
/** arc on the pie: set(from, to) in degrees */
function arcLine(parent, r, w, y) { const S = 60, P = new Float32Array((S + 1) * 6), I = []; for (let i = 0; i < S; i++) I.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setIndex(I); const m = mesh(G, new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide, toneMapped: false }), parent); m.castShadow = m.receiveShadow = false; m.frustumCulled = false; return { m, set(f, t) { m.visible = t - f > 0.3; for (let i = 0; i <= S; i++) { const a = lerp(f, t, i / S) * RAD; for (const e of [0, 1]) { const q = r + (e - 0.5) * w; P.set([Math.sin(a) * q, y, -Math.cos(a) * q], (i * 2 + e) * 3); } } G.attributes.position.needsUpdate = true; } }; }
const NP = [[75, 2.95], [226, 2.95], [277, 2.65], [317, 2.85]];   // places of the names round the ring: angle, distance
const polar = (deg, r, y = 0, o = V(0, 0, 0)) => o.set(Math.sin(deg * RAD) * r, y, -Math.cos(deg * RAD) * r);

const TOP = [[0.2, 9.0, 4.3], [0, 0, 0.12]];
export default {
  id: "m7-16-3", book: "7", sec: "16.3", poster: 3, title: { en: "How does a row become a pie chart?", vi: "Một hàng mũ thành biểu đồ tròn thế nào?" },
  scenes: [
    { name: "Question", dur: 7, stack: true, en: "Each cap shows the club that one student likes. This is example data.", vi: "24 học sinh, mỗi bạn đặt một chiếc mũ. Màu mũ cho biết câu lạc bộ bạn ấy thích (số liệu ví dụ).", caps: [[0.8, 7, "24 students, 4 clubs."], [2.8, 7, "Can we draw a <b>pie chart</b>?"]],
      cam: [[0, [-2.6, 1.9, 4.4], [-0.3, 0.1, 0.3]], [7, [0.8, 3.4, 5.4], [0, 0, 0.1]]] },
    { name: "Row and ring", dur: 15, flow: true, en: "Group the colours: 3 for music, 5 for art, 6 for swimming and 10 for football. Bend the row into a ring. A full circle is 360 degrees.", vi: "Xếp mũ thành một hàng, cùng màu đứng cạnh nhau: 3 âm nhạc, 5 mĩ thuật, 6 bơi, 10 bóng đá. Uốn hàng thành vòng tròn: một vòng là 360°.", caps: [[0.8, 7.2, "The same colours together, in <b>one row</b>."], [7.4, 11.9, "Bend the row into a <b>ring</b>."], [12.1, 15, "All the way round: <b class='hi'>360°</b>"]],
      cam: [[0, [0.8, 3.4, 5.4], [0, 0, 0.1]], [3.6, [0, 7.2, 10.0], [0, 0, 0.1]], [7.4, [0, 7.1, 9.9], [0, 0, 0.1]], [11.6, TOP[0], TOP[1]], [15, [-0.4, 9.0, 4.3], TOP[1]]] },
    { name: "Sectors", dur: 16, flow: true, en: "Every student gets an equal share of the circle: 15 degrees. Football has 10 students, so its sector is 10 times 15 degrees. Now it is a pie chart.", vi: "Mỗi bạn được một phần bằng nhau: 360° ÷ 24 = 15°. Nhóm bóng đá có 10 bạn nên hình quạt là 10 × 15°.", caps: [[0.8, 6.0, "<b class='hi'>360°</b> ÷ 24 = <b>15°</b> for each student"], [6.2, 11.4, "Football <b class='lo'>sector</b>: 10 × 15° = <b>150°</b>"], [11.6, 16, "Now it is a <b>pie chart</b>."]],
      cam: [[0, [-0.4, 9.0, 4.3], TOP[1]], [16, [0.5, 9.1, 4.1], TOP[1]]] },
    { name: "Check", dur: 13, flow: true, stack: true, en: "The angles at the centre add up to exactly 360 degrees. In a waffle diagram, each square is one student.", vi: "Các góc ở tâm cộng lại đúng 360°. Vẫn 24 chiếc mũ ấy xếp vào ô vuông: biểu đồ ô vuông, mỗi ô là một bạn.", caps: [[0.8, 6.4, "Check: 150° + 90° + 75° + 45° = <b class='hi'>360°</b>"], [6.8, 13, "The same data: a <b>waffle diagram</b>"], [9.2, 13, "1 square = <b>1 student</b>"]],
      cam: [[0, [0.5, 9.1, 4.1], TOP[1]], [6.4, [0, 9.1, 4.1], TOP[1]], [9.5, [0, 7.2, 4.6], [0, 0, 0.42]], [13, [-0.4, 7.1, 4.6], [0, 0, 0.42]]] },
    { name: "Read it", dur: 15, flow: true, stack: true, en: "This example chart shows proportions, not numbers of students. When you know there are 48 students, you can work out how many like kiwi.", vi: "Đọc một biểu đồ tròn có sẵn (số liệu ví dụ): biểu đồ cho biết tỉ lệ, chưa cho biết số bạn. Biết cả nhóm có 48 bạn thì tính được số bạn thích kiwi.", caps: [[0.8, 5.0, "<b>Read</b> a finished pie chart."], [2.2, 5.0, "48 students"], [5.2, 9.6, "Kiwi: 45° out of 360° = <b class='lo'>1/8</b>"], [9.8, 15, "1/8 of 48 = <b class='big'>6 students</b>"]],
      cam: [[0, [-1.2, 7.2, 4.6], [0.2, 0, 0.25]], [5, [0.1, 7.4, 4.2], [0.25, 0, 0.35]], [15, [0.4, 7.4, 4.1], [0.25, 0, 0.35]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "There are 18 caps, and 5 are pink. How many degrees is the pink sector?", ans: "Right! The pink sector is 100 degrees.", vi: "Trước hết tìm xem mỗi chiếc mũ ứng với bao nhiêu độ.", caps: [[0.6, 10, "18 caps, 5 pink."], [2.2, 10, "Angle of the <b class='hi'>pink sector</b>?"], [10.5, 14, "360° ÷ 18 × 5 = <b class='big'>100°</b>"]],
      cam: [[0, [-0.8, 7.4, 4.5], [0, 0, 0.42]], [14, [0.7, 7.5, 4.3], [0, 0, 0.42]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S; scene.background = backdrop((g) => radial(g, 480, 200, 640, [[0, "#c9b79d"], [0.5, "#8d7a63"], [1, "#4a3f34"]])); const fl = bench(26, 18, "#c99a66"); scene.add(fl); fl.traverse((o) => { if (o.material) { o.material.roughness = 0.38; o.material.clearcoat = 0.35; o.material.clearcoatRoughness = 0.3; } });
    const caps = new THREE.InstancedMesh(capGeo(), real("m716cloth", "#ffffff", { roughness: 0.85, vertexColors: true, side: THREE.DoubleSide }), N); caps.castShadow = caps.receiveShadow = true; caps.frustumCulled = false; scene.add(caps); const C = CLUB.map((c) => new THREE.Color(c[2])), QC = QZ.map((c) => new THREE.Color(c[2])); for (let k = 0; k < N; k++) caps.setColorAt(k, C[0]);
    // three ways to lay the caps down: loose, in a row that bends, in squares
    const R = rng(29), order = [...Array(N).keys()]; for (let k = N - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
    const loose = order.map((o) => ({ x: (o % 6 - 2.5) * 0.92 + (R() - 0.5) * 0.3, z: (Math.floor(o / 6) - 1.5) * 0.86 + (R() - 0.5) * 0.22, a: (R() - 0.5) * 2.4 }));
    const row = (j, b) => { const s = LEN / 2 - (j + 0.5) * GAP, a = b * s / RING, k = b / RING; return { x: b < 1e-4 ? s : Math.sin(a) / k, z: b < 1e-4 ? 0 : -(1 - Math.cos(a)) / k, a }; };   // the length of the row never changes; b = 1 is the full ring; cap 0 (football) is at the right-hand end
    const CELL = 0.66, sq = (j) => ({ x: (Math.floor(j / 4) - 2.5) * CELL, z: (j % 4 - 1.5) * CELL, a: 0 });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), ONE = V(1, 1, 1), P = V(0, 0, 0), put = (k, x, y, z, a, s = 1) => { M.compose(P.set(x, y, z), Q.setFromAxisAngle(UP, a), ONE.set(s, s, s)); caps.setMatrixAt(k, M); };
    const pie = new THREE.Group(); scene.add(pie); const sec = CLUB.map((c) => sector(pie, c[2], SECT)), arcs = CLUB.map(() => arcLine(pie, 0.42, 0.035, 0.05)), one = sector(pie, "#ffffff", SECT, 0.034), W = "#fffdf6", cuts = [...Array(11).keys()].map(() => rod(pie, W, 0.009)), edge = CLUB.map(() => rod(pie, W, 0.018)), full = arcLine(pie, SECT + 0.02, 0.05, 0.02);
    const name = CLUB.map((c) => chip(scene, c[0], { h: 0.084, bg: c[3] })), cnt = CLUB.map((c) => chip(scene, c[0] + " " + c[1], { h: 0.08, bg: c[3] })), deg = DEG.map((d) => chip(scene, d + "°", { h: 0.086 })), d15 = chip(scene, "15°", { h: 0.086 }), d360 = chip(scene, "360°", { h: 0.1, bg: "#b34a00" });
    const tiles = [...Array(N).keys()].map((j) => { const o = mesh(new THREE.BoxGeometry(CELL - 0.04, 0.02, CELL - 0.04), real("m716felt", C[OF[j]].clone().lerp(new THREE.Color("#ffffff"), 0.12), { roughness: 0.95 }), scene); const p = sq(j); o.position.set(p.x, 0.01, p.z); return o; }), sheet = mesh(new THREE.BoxGeometry(CELL * 6 + 0.06, 0.008, CELL * 4 + 0.06), real("m716felt", "#fbf8f0", { roughness: 1 }), scene, 0, 0.004, 0);
    const qp = new THREE.Group(); scene.add(qp); const qs = QZ.map((c) => sector(qp, c[2], QR - 0.27)), qe = QZ.map(() => rod(qp, "#2a2f36", 0.016)), qa = arcLine(qp, 0.36, 0.035, 0.05), qq = chip(scene, "?", { h: 0.11, bg: "#a3235e" }), q100 = chip(scene, "100°", { h: 0.1, bg: "#a3235e" }), QF = QZ.map((c, i) => QZ.slice(0, i).reduce((a, x) => a + x[1], 0) * 360 / QN); let F0 = 0;
    Object.assign(S.key.shadow.camera, { left: -7, right: 7, bottom: -6, top: 6 }); S.key.shadow.camera.updateProjectionMatrix(); S.key.position.set(-4, 10, 5); S.key.intensity = 2.5; S.hemi.intensity = 0.65; S.rim.intensity = 0.7; S.fill.intensity = 0.5; scene.environmentIntensity = 0.6;

    // the finished pie chart
    const rd = new THREE.Group(); scene.add(rd); const RO = V(-0.75, 0, 0.1), RR = 1.62; rd.position.copy(RO); mesh(new THREE.CylinderGeometry(RR + 0.12, RR + 0.14, 0.05, 120), real("wood", "#f0dcbb", { roughness: 0.6 }), rd, 0, 0.025, 0); const pan = new THREE.Group(); pan.position.y = 0.05; rd.add(pan); const rs = FR.map((c, i) => { const s = sector(pan, c[2], RR); s.set(FF[i], FF[i] + c[1]); return s; }), re = FR.map((c, i) => { const e = rod(pan, W, 0.018); e.set(V(0, 0.036, 0), polar(FF[i], RR, 0.036)); return e; }), eq = [...Array(PARTS).keys()].map(() => rod(pan, "#17222d", 0.014)), rarc = arcLine(pan, 0.55, 0.05, 0.06);
    const mids = FR.map((c, i) => FF[i] + c[1] / 2), fruit = [halfFruit(pan, 0.23, citrus("#f0cb1e", "#fbf4d6", "#f4d94a", "#fdf3b0", 9), "#efc81c"), halfFruit(pan, 0.27, kiwiFace(), "#75592f"), apple(pan), halfFruit(pan, 0.42, citrus("#ee7d12", "#fbe3bd", "#f58a1c", "#fbc26a", 10), "#ee7d12")]; fruit.forEach((o, i) => { polar(mids[i], [1.28, 1.2, 1.0, 1.02][i], i === 2 ? 0.34 : 0.03, o.position); }); fruit[2].rotation.set(0.25, 0, -0.12);
    const fchip = FR.map((c) => chip(scene, `${c[0]} ${c[1]}°`, { h: 0.082, bg: c[3] })), FPOS = [[4, 1.98], [48, 2.35], [147, 1.75], [238, 1.95]], n6 = [...Array(KN).keys()].map((n) => chip(scene, String(n + 1), { h: 0.12, bg: FR[KI][3] })), KC = new THREE.Color(FR[KI][2]);

    return function frame(sc, T0) {
      let k = sc, t = T0; if (sc === 1) { k = T0 < 7.4 ? 1 : 2; t = k === 1 ? T0 * 1.25 : (T0 - 7.4) * 1.3; } else if (sc === 2) k = 3; else if (sc === 3) k = 4; else if (sc === 4) k = 6;   // the row and the ring are two parts of one scene; 6 = the finished pie
      const quiz = k === 5; caps.count = quiz ? QN : N; for (const c of [...name, ...cnt, ...deg, d15, d360, qq, q100, ...fchip, ...n6]) c.m.visible = false; rd.visible = k === 6; cuts.forEach((c) => c.set(P, P, 0)); edge.forEach((c) => c.set(P, P, 0)); one.set(0, 0); full.set(0, 0); arcs.forEach((a) => a.set(0, 0)); pie.visible = k >= 2 && k < 5; qp.visible = quiz; tiles.forEach((o) => { o.visible = false; }); sheet.visible = false;
      if (k === 6) {
        const up = 0.10 * seg(t, 5.0, 5.8), kp = polar(mids[KI], 1.0, 0.1).add(RO); caps.count = 0; rs[KI].m.position.y = up; fruit[KI].position.y = 0.03 + up; rarc.set(FF[KI], FF[KI] + FR[KI][1] * seg(t, 5.4, 6.4)); rarc.m.position.y = up; eq.forEach((e, i) => { const u = seg(t, 6.2 + i * 0.3, 6.8 + i * 0.3), a = FF[KI] + i * 360 / PARTS; e.set(V(0, 0.05 + (i < 2 ? up : 0), 0), polar(a, RR, 0.05 + (i < 2 ? up : 0)), u); }); fchip.forEach((c, i) => c.at(cam, polar(...FPOS[i], 0.1).add(RO), seg(t, 1.0 + i * 0.5, 1.6 + i * 0.5)));
        let on = 0; for (let j = 0; j < KN; j++) { const u = seg(t, 9.8 + j * 0.5, 10.8 + j * 0.5), x = 2.0 + (j % 3) * 0.62, z = 0.3 + Math.floor(j / 3) * 0.74; if (u <= 0) break; caps.count = j + 1; put(j, lerp(kp.x, x, u), 0.1 * (1 - u) + 0.7 * Math.sin(Math.PI * u), lerp(kp.z, z, u), 0, lerp(0.4, 1.25, u)); caps.setColorAt(j, KC); if (u > 0.9) on = j + 1; } n6.forEach((c, i) => c.at(cam, V(2.62, 0.1, 1.75), i + 1 === on ? 1 : 0));
      } else if (quiz) {
        for (let j = 0; j < QN; j++) { const a = (j + 0.5) * 360 / QN; polar(a, QR, 0, P); put(j, P.x, 0, P.z, Math.PI - a * RAD); caps.setColorAt(j, QC[QOF[j]]); } qs.forEach((s, i) => s.set(QF[i], QF[i] + QZ[i][1] * 360 / QN)); qe.forEach((e, i) => e.set(V(0, 0.034, 0), polar(QF[i], QR - 0.27, 0.034))); qa.set(0, 100); const p = polar(50, 0.72, 0.1); qq.at(cam, p, seg(t, 2.2, 2.8) * (1 - seg(t, 10, 10.4))); q100.at(cam, p, seg(t, 10.6, 11.2));
      } else {
        const b = k < 2 ? 0 : k === 2 ? seg(t, 1.2, 5.6) : 1, z0 = lerp(0, RING, b), w = k === 4 ? 1 : 0;   // the ring ends with its middle at the origin
        for (let j = 0; j < N; j++) {
          const r = row(j, b); r.z += z0; r.a = b < 1e-4 ? 0 : r.a; let x = r.x, z = r.z, a = r.a, y = 0;
          if (k < 2) { const L = loose[j], u = k === 0 ? 0 : seg(t, 1.0 + (N - 1 - j) * 0.06, 3.0 + (N - 1 - j) * 0.06); x = lerp(L.x, x, u); z = lerp(L.z, z, u); a = lerp(L.a, a, u); y = Math.sin(Math.PI * u) * (0.3 + 0.95 * ((j * 7) % 12) / 11); }
          if (w) { const q = sq(j), u = seg(t, 7.2 + j * 0.06, 9.0 + j * 0.06), A = Math.atan2(Math.sin(a), Math.cos(a)); x = lerp(x, q.x, u); z = lerp(z, q.z, u); a = lerp(A, 0, u); y = (0.02) * u + 0.5 * Math.sin(Math.PI * u); if (u > 0.5) { tiles[j].visible = true; } }
          put(j, x, y, z, a); caps.setColorAt(j, C[OF[j]]);
        }
        const mid = (i) => FROM[i] + DEG[i] / 2;
        if (k === 1) { let n = 0; CLUB.forEach((c, i) => { const s = LEN / 2 - (n + c[1] / 2) * GAP; n += c[1]; cnt[i].at(cam, V(s + (i === 3 ? -0.12 : i === 2 ? 0.0 : 0), 0.3, -0.75), seg(t, 6.0 + (3 - i) * 0.7, 6.6 + (3 - i) * 0.7)); }); }
        if (k === 2) { full.set(0, 360 * seg(t, 5.8, 7.6)); d360.at(cam, V(0, 0.05, 0), seg(t, 6.6, 7.4)); sec.forEach((s) => s.set(0, 0)); }
        if (k === 3 || k === 4) {
          const s4 = k === 4 ? 1 - seg(t, 6.6, 7.4) : 1, g = k === 4 ? 1 : 0, T = k === 4 ? 99 : t; pie.visible = s4 > 0.01; pie.scale.setScalar(Math.max(0.01, s4)); full.set(0, 360);
          const sw = [seg(T, 6.4, 9.0), seg(T, 11.6, 12.6), seg(T, 12.4, 13.4), seg(T, 13.2, 14.2)]; sec.forEach((s, i) => { s.set(FROM[i], FROM[i] + DEG[i] * sw[i]); if (sw[i] > 0.01) edge[i].set(V(0, 0.036, 0), polar(FROM[i], SECT, 0.036)); arcs[i].set(FROM[i], FROM[i] + DEG[i] * (sw[i] > 0.98 ? 1 : 0)); });
          if (!g) { one.set(0, PER * seg(t, 1.6, 2.4) * (t < 6.6 ? 1 : 0)); d15.at(cam, polar(PER / 2 + 7, 0.8, 0.1), seg(t, 2.6, 3.2) * (1 - seg(t, 6.0, 6.4))); for (let j = 0; j <= 10; j++) if (sw[0] * 10 >= j - 0.01 && t < 11.4 && t > 1.4) cuts[j].set(V(0, 0.04, 0), polar(j * PER, SECT, 0.04)); }
          CLUB.forEach((c, i) => { deg[i].at(cam, polar(mid(i), i === 3 ? 0.98 : 0.86, 0.12), (i ? seg(T, 12.0 + i * 0.7, 12.6 + i * 0.7) : seg(T, 9.4, 10)) * (k === 4 ? 1 - seg(t, 6.2, 6.8) : 1)); name[i].at(cam, polar(...NP[i], 0.1), (i ? seg(T, 12.2 + i * 0.7, 12.8 + i * 0.7) : seg(T, 7.0, 7.6)) * (k === 4 ? 1 - seg(t, 6.2, 6.8) : 1)); });
          if (k === 4) { sheet.visible = t > 8; [[0, -2.75, -0.35], [1, -0.0, 1.62], [2, 0.75, -1.68], [3, 2.6, 0.35]].forEach(([i, x, z]) => name[i].at(cam, V(x, 0.1, z), t > 7 ? seg(t, 10.6, 11.2) : 1 - seg(t, 6.2, 6.8)), 0); if (t < 7) CLUB.forEach((c, i) => name[i].at(cam, polar(...NP[i], 0.1), 1 - seg(t, 6.2, 6.8))); }
        } else pie.scale.setScalar(1);
      }
      caps.instanceMatrix.needsUpdate = caps.instanceColor.needsUpdate = true;
    };
  }
};

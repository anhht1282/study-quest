// Film "Is black ink just black?" - Science 8, topic 2.4 Paper chromatography (lab-chroma).
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, vessel, bench, glass, arrow, showArrow, LOOKS } from "./core.js";
import { room, labBeaker, rbox, LIFT } from "./lab-dissolve.js";

LOOKS.chrPencil = "float g = vn(vec3(q.x * 30., q.y * 3., q.z * 30.)); hgt = .0008 * g; tint = vec3(.92 + .14 * g);";

// ------------------------------------------------------------------ the paper strip: a picture drawn again for every position of the water
const L = 2.1, W = 0.42, FL = 1.6, LINE = 0.3, CW = 256, CH = 1280, K = CH / L, YB = 0.24, WL = 0.4, TOP = 1.75;
const INKS = {
  black: [["#ffb01f", 0.86, 1], ["#e63b8c", 0.6, 1], ["#1a78d6", 0.34, 1.1]],
  green: [["#ffd21a", 0.8, 1.1], ["#1590dc", 0.46, 1]],
  purple: [["#e8364e", 0.4, 1], ["#2a62e0", 0.8, 1.1]]
};
const strip = {};
function buildStrip(scene) {
  const c = document.createElement("canvas"); c.width = CW; c.height = CH; strip.x = c.getContext("2d"); const t = strip.t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide }), N = 90, g = new THREE.PlaneGeometry(W, L, 6, N), p = g.attributes.position, r = 0.055, arc = Math.PI * r;
  for (let i = 0; i < p.count; i++) { const s = p.getY(i) + L / 2, x = p.getX(i); let y, z; if (s < FL) { y = s; z = r + 0.05 * Math.sin((FL - s) * 1.7) * (1 - s / FL) + 0.05 * x * x; } else if (s < FL + arc) { const a = (s - FL) / r; y = FL + Math.sin(a) * r; z = Math.cos(a) * r; } else { y = FL - (s - FL - arc); z = -r - 0.12 * (s - FL - arc); } p.setXYZ(i, x, y, z); }
  g.computeVertexNormals(); strip.hang = mesh(g, m); strip.hang.position.y = YB;
  const f = new THREE.PlaneGeometry(W, L); f.rotateX(-Math.PI / 2); strip.flat = mesh(f, m, scene);
  strip.rod = new THREE.Group(); strip.rod.add(strip.hang); const rod = mesh(cyl(0.045, 0.045, 2.3, 24), glass("#e9f7fb", 2.4), strip.rod, 0, YB + FL, 0); rod.rotation.z = Math.PI / 2; rod.renderOrder = 4; rod.castShadow = false; scene.add(strip.rod);
}
/** up = how far the water has moved (0..1), line = pencil line drawn, spot = amount of ink, dry 0..1 */
function drawStrip(ink, up, line, spot, dry = 0) {
  const key = [ink, up.toFixed(4), line.toFixed(3), spot.toFixed(3), dry.toFixed(2)].join(); if (key === strip.key) return; strip.key = key;
  const x = strip.x, Y = (s) => CH - s * K; x.globalCompositeOperation = "source-over"; x.fillStyle = "#f6f4ee"; x.fillRect(0, 0, CW, CH);
  const R = rng(12); x.strokeStyle = "rgba(120,110,90,.07)"; x.lineWidth = 1; for (let k = 0; k < 260; k++) { const a = R() * CW, b = R() * CH; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + R() * 20 - 10, b + R() * 20 - 10, a + R() * 40 - 20, b + R() * 40 - 20); x.stroke(); }
  const f0 = WL - YB, front = up > 0 ? lerp(f0, 1.42, up) : 0, wav = (a) => 7 * Math.sin(a / 23 + up * 5) + 4 * Math.sin(a / 9.5 + 2);
  x.globalCompositeOperation = "multiply";
  if (up > 0) { x.fillStyle = "rgba(150,178,196," + 0.42 * (1 - 0.92 * dry) + ")"; x.beginPath(); x.moveTo(0, CH); for (let a = 0; a <= CW; a += 8) x.lineTo(a, Y(front) + wav(a)); x.lineTo(CW, CH); x.fill(); x.strokeStyle = "rgba(120,140,150," + (0.5 - 0.3 * dry) + ")"; x.lineWidth = 3; x.beginPath(); for (let a = 0; a <= CW; a += 8) x.lineTo(a, Y(front) + wav(a)); x.stroke(); }
  if (line > 0) { x.strokeStyle = "rgba(70,72,78,.8)"; x.lineWidth = 3.4; x.beginPath(); x.moveTo(22, Y(LINE)); x.lineTo(22 + (CW - 44) * line, Y(LINE) - 1.5); x.stroke(); }
  if (spot > 0) {
    const d = Math.max(0, front - LINE - 0.03), blob = (px, py, rx, ry, col, a) => { x.save(); x.translate(px, py); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1), h = (o) => col + Math.round(clamp(a * o) * 255).toString(16).padStart(2, "0"); g.addColorStop(0, h(1)); g.addColorStop(0.45, h(0.86)); g.addColorStop(0.78, h(0.3)); g.addColorStop(1, h(0)); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); };
    const sp = smooth(0, 0.3, d), rs = 19 * Math.sqrt(spot);
    INKS[ink].forEach(([col, f, w], i) => {
      const head = LINE + d * f, n = 9, rx = lerp(rs, 54 + 7 * w, sp), ry = lerp(rs, 58, sp);
      if (d <= 0) { blob(CW / 2, Y(LINE), rs, rs, col, 1); blob(CW / 2, Y(LINE), rs * 0.8, rs * 0.8, col, 1); return; }
      for (let k = n; k >= 1; k--) { const u = k / n; blob(CW / 2 + 5 * Math.sin(k * 1.7 + i), Y(head - 0.17 * sp * w * u), rx * (1 - 0.55 * u), ry * (1 - 0.3 * u), col, 0.2 * (1 - u) + 0.02); }
      blob(CW / 2, Y(head), rx, ry, col, lerp(1, 0.86, sp)); blob(CW / 2 + 4, Y(head) - 4, rx * 0.7, ry * 0.62, col, lerp(1, 0.4, sp));
      if (sp > 0) blob(CW / 2, Y(LINE), 15, 15, col, 0.16);
    });
  }
  strip.t.needsUpdate = true;
}

// ------------------------------------------------------------------ pen, pencil, sweets
const lathe = (p, n = 40) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), n);
/** felt-tip pen; the point is the origin, the pen goes up along +y */
function pen(color) {
  const g = new THREE.Group(), body = new THREE.MeshPhysicalMaterial({ color: "#f3f4f5", roughness: 0.3, clearcoat: 0.6 }), col = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.6 });
  mesh(lathe([[0.001, 0], [0.012, 0.01], [0.022, 0.05], [0.024, 0.11]]), std(color, { roughness: 0.9 }), g); mesh(lathe([[0.03, 0.1], [0.045, 0.12], [0.055, 0.3], [0.09, 0.4], [0.095, 0.44]]), col, g);
  mesh(lathe([[0.095, 0.44], [0.115, 0.46], [0.115, 2.45]]), body, g); mesh(lathe([[0.118, 1.0], [0.118, 1.5]]), col, g); mesh(lathe([[0.115, 2.45], [0.118, 2.46], [0.118, 2.6], [0.1, 2.66], [0.001, 2.67]]), col, g); return g;
}
function pencil() {
  const g = new THREE.Group(); mesh(lathe([[0.001, 0], [0.006, 0.01], [0.026, 0.09]]), std("#33353a", { roughness: 0.5, metalness: 0.3 }), g); mesh(lathe([[0.026, 0.09], [0.088, 0.34]], 6), real("wood", "#e2b987", { roughness: 0.8 }), g);
  const b = mesh(cyl(0.088, 0.088, 2.0, 6), new THREE.MeshPhysicalMaterial({ color: "#eda51c", roughness: 0.35, clearcoat: 0.6, flatShading: true }), g, 0, 1.34, 0); b.castShadow = true;
  mesh(cyl(0.09, 0.09, 0.2, 24), real("brass", "#c8ccd0", { metalness: 1, roughness: 0.35 }), g, 0, 2.44, 0); mesh(lathe([[0.084, 2.54], [0.084, 2.7], [0.06, 2.75], [0.001, 2.76]]), std("#d9707a", { roughness: 0.85 }), g); return g;
}
function sweets(scene) {
  const g = new THREE.Group(), R = rng(21); scene.add(g);
  mesh(lathe([[0.001, 0], [0.45, 0], [0.48, 0.03], [0.8, 0.24], [0.92, 0.36], [0.93, 0.385], [0.905, 0.385], [0.78, 0.28], [0.44, 0.07], [0.001, 0.06]], 72), new THREE.MeshPhysicalMaterial({ color: "#f4f2ec", roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide }), g);
  const cols = ["#2fae4a", "#e0332e", "#f6c31c", "#f07a1d", "#2fae4a", "#7d4ab8", "#e85d9b"], geo = sphere(0.155, 28, 18), mats = cols.map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.12 }));
  const put = (x, y, z, k, rx, rz) => { const s = mesh(geo, mats[k % cols.length], g, x, y, z); s.scale.y = 0.52; s.rotation.set(rx, 0, rz); };
  let n = 0; [[0, 1, 0.13], [0.3, 6, 0.15], [0.55, 11, 0.24], [0.15, 3, 0.29], [0.42, 8, 0.33], [0.2, 4, 0.44], [0, 1, 0.55]].forEach(([r, c, y], l) => { for (let i = 0; i < c; i++) { const a = i / c * 6.283 + l * 0.7; put(Math.cos(a) * r, y + R() * 0.03, Math.sin(a) * r, n++, (R() - 0.5) * 0.7, (R() - 0.5) * 0.7); } });
  [[1.12, 0.35], [0.95, 0.72]].forEach(([x, z], i) => put(x, 0.082, z, 0, 0, 0)); return g;
}
const SQ = (u) => { const a = u * Math.PI * 2 * 5.5; return V(-1.35 + 2.5 * u + 0.2 * Math.sin(a), 0, 0.12 - 0.34 * Math.cos(a) * (0.75 + 0.25 * Math.sin(u * 9)) + 0.12 * Math.sin(u * 3)); };

const FLAT = V(0, 0.012, 0);
export default {
  id: "lab-chroma", title: { en: "Is black ink just black?", vi: "Mực đen có chỉ là màu đen?" },
  scenes: [
    { name: "Question", dur: 9, en: "Black ink looks like only one colour. Do you think that is true?", vi: "Mực đen trông chỉ có một màu. Có đúng vậy không?", caps: [[0.8, 9, "Is <b>black ink</b> just black?"]],
      cam: [[0, [-0.6, 3.0, 4.0], [-0.35, 0.25, 0]], [5, [0.5, 2.6, 3.9], [0.15, 0.3, 0]], [9, [0.9, 2.4, 3.6], [0.35, 0.28, 0.02]]] },
    { name: "Set up", dur: 14, en: "Draw a pencil line, put a spot of ink on it, and hang the paper in water. Keep the ink spot above the water.", vi: "Kẻ vạch bút chì, chấm mực lên vạch rồi treo giấy vào nước. Chấm mực phải ở trên mặt nước.", caps: [[0.8, 14, "Pencil line. Ink <b class='hi'>spot</b>."], [9.6, 14, "The spot stays <b>above</b> the water."]],
      cam: [[0, [0.7, 1.9, 3.1], [0.05, 0.12, 0.55]], [7.0, [0.4, 1.7, 2.9], [0.05, 0.12, 0.6]], [7.01, [0.7, 1.9, 5.6], [0, 1.15, 0]], [10.4, [0.4, 1.4, 4.2], [0, 0.85, 0]], [14, [0.2, 1.2, 3.6], [0, 0.72, 0]]] },
    { name: "Separate", dur: 14, en: "Water is the solvent. It moves up the paper and carries the ink particles with it. The colours move apart from each other.", vi: "Nước (dung môi) thấm lên giấy, mang các hạt mực theo. Các màu tách ra khỏi nhau.", caps: [[0.8, 14, "Water moves up and carries the <b>ink</b>."], [7.4, 14, "Colours <b>separate</b>."]],
      cam: [[0, [0.2, 1.2, 3.6], [0, 0.72, 0]], [5, [0.1, 1.3, 3.7], [0, 0.85, 0]], [10.5, [-0.4, 1.4, 3.9], [0, 0.98, 0]], [14, [-0.5, 1.4, 3.8], [0, 0.98, 0]]] },
    { name: "Chromatogram", dur: 12, en: "The dry paper is called a chromatogram. Ink that dissolves more easily is carried further up the paper.", vi: "Giấy khô là một sắc ký đồ. Mực càng dễ tan thì được mang đi càng xa.", caps: [[0.8, 12, "A <b>chromatogram</b>."], [4.0, 12, "More <b class='hi'>soluble</b> ink is carried <b class='hi'>further</b>."]],
      cam: [[0, [0.9, 3.4, 2.9], [0.12, 0, 0.22]], [4, [0.3, 3.7, 2.1], [0.15, 0, 0.2]], [12, [-0.1, 3.7, 2.0], [0.15, 0, 0.2]]] },
    { name: "Sweets", dur: 11, en: "The green colour of these sweets is a mixture of two different food dyes.", vi: "Màu xanh lá của viên kẹo là hỗn hợp hai phẩm màu thực phẩm.", caps: [[0.8, 11, "Green sweets:"], [5.4, 11, "<b class='lo'>blue</b> and <b>yellow</b> food dyes."]],
      cam: [[0, [-1.1, 2.4, 5.0], [-0.8, 0.6, 0]], [4.6, [0, 1.9, 5.2], [-0.35, 0.85, 0]], [11, [0.4, 1.7, 4.7], [-0.15, 0.88, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "This purple ink has separated into two colours. Which colour dissolves more easily in water?", ans: "Blue! The water carried it further.", vi: "Mực tím tách thành hai màu. Màu nào dễ tan trong nước hơn?", caps: [[0.6, 10, "Purple ink."], [2.4, 10, "Which colour is <b>more soluble</b>?"], [10.5, 14, "<b class='big'>Blue</b> moved further."]],
      cam: [[0, [0.9, 1.7, 5.0], [0.35, 0.78, 0]], [4, [0.4, 1.5, 4.6], [0.3, 0.8, 0]], [10, [0.2, 1.5, 4.5], [0.3, 0.8, 0]], [12, [0, 1.4, 4.1], [0.2, 0.8, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = room(), bgW = room(true), table = bench(16, 7, "#8f6240"); scene.add(table); buildStrip(scene);
    const bk = labBeaker(0.7, TOP, [], { spout: 2.4 }); bk.g.position.y = LIFT; scene.add(bk.g);
    // sheet of paper with the squiggle
    const c = document.createElement("canvas"); c.width = 1400; c.height = 1000; const x = c.getContext("2d"), st = new THREE.CanvasTexture(c); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8; const SW = 4.2, SH = 3; let last = -1;
    const sheet = mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshStandardMaterial({ map: st, roughness: 0.95 }), scene, 0, 0.012, 0); sheet.rotation.x = -Math.PI / 2;
    const squiggle = (u) => { if (u === last) return; last = u; x.fillStyle = "#f7f5ef"; x.fillRect(0, 0, 1400, 1000); x.strokeStyle = "rgba(90,140,190,.28)"; x.lineWidth = 2; for (let y = 120; y < 1000; y += 88) { x.beginPath(); x.moveTo(0, y); x.lineTo(1400, y); x.stroke(); } x.strokeStyle = "#121214"; x.lineWidth = 17; x.lineCap = x.lineJoin = "round"; x.beginPath(); const n = Math.ceil(330 * u); for (let k = 0; k <= n; k++) { const p = SQ(Math.min(u, k / 330)); x.lineTo((p.x / SW + 0.5) * 1400, (p.z / SH + 0.5) * 1000); } if (n) x.stroke(); st.needsUpdate = true; };
    const pens = { black: pen("#17181b"), purple: pen("#6a35b0") }, pc = pencil(); scene.add(pens.black, pens.purple, pc); const sw = sweets(scene);
    const book = new THREE.Group(); scene.add(book); mesh(rbox(3.6, 0.1, 2.9, 0.03), std("#2f5d86", { roughness: 0.6 }), book, 0, 0.05, 0); mesh(rbox(3.45, 0.06, 2.78, 0.02), real("disPaper", "#a98557", { roughness: 0.95 }), book, 0, 0.115, 0);
    const Z = (f) => 1.05 - LINE - f * (1.42 - LINE - 0.03), ar = INKS.black.map((q, i) => { const a = arrow(V(0.36 + i * 0.2, 0.2, Z(0)), V(0.36 + i * 0.2, 0.2, Z(q[1]) - 0.02), q[0]); scene.add(a); return a; });
    const qa = INKS.purple.map((q, i) => { const s0 = YB + LINE, a = arrow(V(0.95 + i * 0.28, s0, 0.2), V(0.95 + i * 0.28, s0 + q[1] * (1.42 - LINE - 0.03), 0.2), q[0]); scene.add(a); return a; });
    const ALL = [strip.flat, strip.rod, bk.g, sheet, pens.black, pens.purple, pc, sw, book];
    return function frame(k, t) {
      ALL.forEach((o) => { o.visible = false; }); ar.concat(qa).forEach((a) => showArrow(a, 0)); scene.background = k === 0 || k === 4 ? bgW : bg; S.hemi.intensity = 0.55; bk.g.position.x = 0; strip.rod.position.set(0, 0, 0);
      if (k === 0) { const u = lin(t, 1.4, 6.8), p = SQ(u), off = seg(t, 6.9, 8.2) + (1 - seg(t, 0.2, 1.3)); sheet.visible = pens.black.visible = true; squiggle(u); pens.black.position.set(p.x + 0.5 * off, 0.015 + 0.5 * off, p.z + 0.1 * off); pens.black.rotation.set(0.5, 0, -0.55); pens.black.scale.setScalar(1); return; }
      if (k === 1 && t < 7.01) {
        strip.flat.visible = true; strip.flat.position.copy(FLAT); const ln = seg(t, 1.4, 3.0), z = 1.05 - LINE, away = seg(t, 3.1, 4.0) + (1 - seg(t, 0.4, 1.3)); pc.visible = away < 0.99; pc.position.set(lerp(-0.17, 0.17, ln) + 1.6 * away, 0.015 + 1.2 * away, z); pc.rotation.set(0.45, 0, -0.6);
        const dab = (a) => seg(t, a, a + 0.5) * (1 - seg(t, a + 0.7, a + 1.2)), d = Math.max(dab(4.4), dab(5.6)); pens.black.visible = t > 3.7; pens.black.position.set(0.1 * (1 - d) + 2.2 * (1 - seg(t, 3.7, 4.5)), 0.015 + 0.42 * (1 - d), z); pens.black.rotation.set(0.35, 0, -0.5); pens.black.scale.setScalar(0.68);
        drawStrip("black", 0, ln, 0.55 * smooth(4.8, 5.1, t) + 0.45 * smooth(6.0, 6.3, t)); return;
      }
      if (k === 1) { bk.g.visible = strip.rod.visible = true; bk.fill(WL - LIFT, "#58b0e0", 0.6); strip.rod.position.y = 1.9 * (1 - seg(t, 7.3, 9.4)); drawStrip("black", 0, 1, 1); return; }
      if (k === 2) { bk.g.visible = strip.rod.visible = true; bk.fill(WL - LIFT, "#58b0e0", 0.6); drawStrip("black", 0.001 + 0.999 * Math.sqrt(lin(t, 0.6, 11.5)), 1, 1); return; }
      if (k === 3) { book.visible = strip.flat.visible = true; strip.flat.position.set(0, 0.152, 0); drawStrip("black", 1, 1, 1, 1); ar.forEach((a, i) => showArrow(a, seg(t, 4.2 + 0.7 * (2 - i), 5.4 + 0.7 * (2 - i)))); return; }
      bk.g.visible = strip.rod.visible = true; bk.fill(WL - LIFT, "#58b0e0", 0.6);
      if (k === 4) { bk.g.position.x = strip.rod.position.x = 0.95; sw.visible = true; sw.position.set(-1.55, 0, 0.1); drawStrip("green", 0.001 + 0.999 * Math.sqrt(lin(t, 1.2, 8)), 1, 1); return; }
      const p = pens.purple; p.visible = true; p.scale.setScalar(0.8); p.position.set(-1.0, 0.096, 0.85); p.rotation.set(0, -0.8, Math.PI / 2); drawStrip("purple", 1, 1, 1); qa.forEach((a, i) => showArrow(a, seg(t, 10.4 + i * 0.4, 11.6 + i * 0.4)));
    };
  }
};

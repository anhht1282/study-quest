// Film "How do you make a lamp brighter?" - Science 7, topic 9.5 Adding or removing components (circuit).
// The book's numbers: 1 cell and 1 lamp 1.4 A; 2 cells 2.8 A; 2 lamps 0.7 A.
import { THREE, V, clamp, lerp, seg, lin, real, mesh, cyl, std, bench } from "./core.js";
import { rbox, lathe, brassM, steelM, blackM, plastic, picture, cell, cellBox, knifeSwitch, wire, room } from "./lab-emag.js";
import { lamp, meter, flow } from "./ammeter.js";

const SCALE = { max: 3, big: 1, small: 10 }, RED = "#c8322b", BLACK = "#24282d", SPEED = 0.42;   // SPEED: electron speed on screen for each ampere
const glow = (I) => 0.95 * Math.pow(clamp(I / 2.8), 1.15);      // 0.7 A dim, 1.4 A normal, 2.8 A bright
/** distance the electrons have gone: the speed is always in step with the current */
const travelled = (f, t) => { const N = 90; let s = 0; for (let i = 0; i < N; i++) s += f(t * (i + 0.5) / N); return SPEED * s * t / N; };

// ------------------------------------------------------------------ the circuit that changes: a second cell or lamp can be put in
const A = {}, QC = V(2.0, 0.1, 1.4), QL = V(-3.3, 0.1, 0.45);
function buildMain(scene) {
  const g = A.g = new THREE.Group(); scene.add(g); A.b1 = cellBox(g, -0.35, 1.4); A.b2 = cellBox(g, QC.x, QC.z); A.sw = knifeSwitch(g, 2.55, -0.35); A.l1 = lamp(g, -2.05, -0.45); A.l2 = lamp(g, QL.x, QL.z); A.m = meter(g, 0.1, -1.1, SCALE);
  const joint = () => { const j = mesh(cyl(0.062, 0.062, 0.24, 20), brassM(), g); j.rotation.z = Math.PI / 2; return j; }; A.jc = joint(); A.jl = joint(); A.jc.position.copy(QC); A.jl.position.copy(QL); A.jl.rotation.y = 0.9;
  A.w = { c1: wire(g, RED), c2: wire(g, RED), sm: wire(g, RED).path([A.sw.a, V(1.65, 0.38, -0.35), V(1.2, 0.3, -0.35), V(0.9, 0.5, -0.5), A.m.red]), ml: wire(g, BLACK).path([A.m.black, V(-0.62, 0.55, -0.45), V(-0.95, 0.3, -0.35), V(-1.3, 0.3, -0.42), A.l1.b]), l1: wire(g, BLACK), l2: wire(g, BLACK) };
  bend(0, 0); const w = A.w; A.e = flow(g, [{ wire: w.l2, back: true }, { wire: w.l1, back: true }, { wire: w.ml, back: true }, { wire: w.sm, back: true }, { wire: w.c2, back: true }, { wire: w.c1, back: true }], 0.34);
}
function bend(c, l) { // c, l: how far the second cell / lamp is wired in, 0..1
  const cm = QC.clone().lerp(A.b2.minus, c), cp = QC.clone().lerp(A.b2.plus, c), lb = QL.clone().lerp(A.l2.b, l), la = QL.clone().lerp(A.l2.a, l);
  A.w.c1.path([A.b1.plus, V(0.6 + 0.35, 0.16, 1.45), cm.clone().add(V(-0.25, 0.03, 0.02)), cm]);
  A.w.c2.path([cp, cp.clone().add(V(0.25, 0.05, 0.02)), V(lerp(3.3, 3.75, c), 0.08, lerp(1.2, 1.0, c)), V(3.95, 0.16, 0.2), V(3.75, 0.36, -0.28), A.sw.b]);
  A.w.l1.path([A.l1.a, V(-2.72, 0.24, -0.42), lb.clone().add(V(lerp(0.12, 0.16, l), 0.05, -0.2)), lb]); A.w.l2.path([la, la.clone().add(V(-0.16, 0.04, 0.12)), V(lerp(-3.5, -4.0, l), 0.08, lerp(1.1, 1.0, l)), V(-2.6, 0.06, 1.55), V(-1.65, 0.1, 1.45), A.b1.minus]);
}
function poseMain(s) { // s: cIn, lIn (0..1 = comes down and is wired in), sw, I, phase
  const put = (o, p, wired) => { o.g.visible = p > 0.001; o.g.position.y = 4.2 * (1 - seg(p, 0, 0.72)); return wired; };
  const c = put(A.b2, s.cIn, seg(s.cIn, 0.5, 0.8)), l = put(A.l2, s.lIn, seg(s.lIn, 0.5, 0.8)); bend(c, l); A.jc.visible = c < 0.05; A.jl.visible = l < 0.05;
  A.sw.set(s.sw); A.m.set(s.I); const b = glow(s.I); A.l1.set(b); A.l2.set(s.lIn > 0.99 ? b : 0); A.e.show(s.phase, clamp(s.I * 4));
}

// ------------------------------------------------------------------ two ammeters: before and after the lamp
const P = {};
function buildPair(scene) {
  const g = P.g = new THREE.Group(); scene.add(g); P.b = cellBox(g, 0, 1.35); P.l = lamp(g, 0, -0.55); P.m = [-2.2, 2.2].map((x) => meter(g, x, -0.95, SCALE)); const [L, R] = P.m;
  const a = wire(g, RED).path([P.b.plus, V(1.6, 0.14, 1.45), V(2.9, 0.06, 1.4), V(3.55, 0.12, 0.6), V(3.2, 0.5, -0.1), R.red]), b = wire(g, BLACK).path([R.black, V(1.55, 0.55, -0.25), V(1.2, 0.28, -0.2), V(0.8, 0.28, -0.45), P.l.b]);
  const c = wire(g, RED).path([P.l.a, V(-0.8, 0.28, -0.45), V(-1.2, 0.28, -0.2), V(-1.55, 0.55, -0.25), L.red]), d = wire(g, BLACK).path([L.black, V(-3.2, 0.5, -0.1), V(-3.55, 0.12, 0.6), V(-2.9, 0.06, 1.4), V(-1.6, 0.14, 1.45), P.b.minus]);
  P.e = flow(g, [d, c, b, a].map((w) => ({ wire: w, back: true })), 0.34);
}

// ------------------------------------------------------------------ a torch, cut open to show its cells
const T = {};
function buildTorch(scene) {
  const g = T.g = new THREE.Group(); scene.add(g); const s = T.s = new THREE.Group(); s.position.set(-0.75, 0.84, 0); s.scale.setScalar(1.3); g.add(s); const alu = std("#2d5f8c", { metalness: 0.8, roughness: 0.32, side: THREE.DoubleSide }), silver = std("#cfd5da", { metalness: 1, roughness: 0.22, side: THREE.DoubleSide });
  const cut = (pts, m, a = 0.35, n = 4.05) => { const o = mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 60, a, n), m, s); o.rotation.z = -Math.PI / 2; return o; }, full = (pts, m, par = s) => { const o = mesh(lathe(pts, 64), m, par); o.rotation.z = -Math.PI / 2; return o; };
  const kn = []; for (let k = 0; k <= 60; k++) kn.push([0.262 + 0.008 * (k % 2), -1.25 + k * 0.036]);
  cut([[0.205, 0.98], [0.205, -1.3], [0.262, -1.3], ...kn, [0.262, 0.98], [0.205, 0.98]], alu);
  full([[0.205, 0.95], [0.27, 0.95], [0.3, 1.0], [0.34, 1.12], [0.5, 1.4], [0.52, 1.44], [0.52, 1.62], [0.505, 1.66], [0.47, 1.66], [0.47, 1.6]], alu); full([[0.525, 1.5], [0.53, 1.52], [0.53, 1.58], [0.525, 1.6]], silver);
  const rf = []; for (let k = 0; k <= 24; k++) { const r = lerp(0.06, 0.468, k / 24); rf.push([r, 1.14 + 1.95 * r * r]); } full(rf, silver); full([[0, 1.05], [0.07, 1.05], [0.07, 1.16], [0, 1.16]], brassM());
  T.bulb = full([[0, 1.32], [0.03, 1.315], [0.055, 1.28], [0.058, 1.24], [0.04, 1.18], [0.04, 1.14]], new THREE.MeshPhysicalMaterial({ color: "#fff4dc", emissive: "#ffd48a", emissiveIntensity: 0, roughness: 0.1, transparent: true, opacity: 0.9 }));
  const gl = full([[0, 1.615], [0.468, 1.615], [0.468, 1.63], [0, 1.63]], new THREE.MeshPhysicalMaterial({ color: "#e8f6fb", transparent: true, opacity: 0.16, roughness: 0.03, clearcoat: 1, depthWrite: false })); gl.renderOrder = 7; gl.castShadow = false;
  full([[0, 0.9], [0.09, 0.9], [0.09, 0.94], [0.2, 0.95], [0.2, 0.98], [0, 0.98]], brassM());   // contact behind the bulb
  const sl = mesh(rbox(0.42, 0.07, 0.17, 0.03, 0.02), blackM(), s, 0.45, 0.285, 0); T.slide = mesh(rbox(0.17, 0.07, 0.13, 0.03, 0.02), plastic("#e8582e"), s, 0.45, 0.335, 0); sl.castShadow = false;
  T.cells = [0, 1].map((k) => cell(s, 0, 0, 0, k ? "#1f6fb4" : "#1f6fb4")); T.cap = new THREE.Group(); s.add(T.cap); full([[0, -0.06], [0.24, -0.06], [0.27, -0.03], [0.275, 0], [0.275, 0.13], [0.262, 0.15]], alu, T.cap); full([[0, 0.05], [0.2, 0.05], [0.2, 0.3], [0.19, 0.3], [0.19, 0.06], [0, 0.06]], silver, T.cap);
  const sp = []; for (let k = 0; k <= 90; k++) { const u = k / 90, a = u * Math.PI * 9; sp.push(V(0.06 + 0.24 * u, Math.cos(a) * (0.13 - 0.06 * u), Math.sin(a) * (0.13 - 0.06 * u))); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 130, 0.011, 6), steelM(), T.cap);
  for (const x of [-1.75, 0.0]) { const sh = new THREE.Shape(); sh.moveTo(-0.55, 0); sh.lineTo(0.55, 0); sh.lineTo(0.5, 0.62); sh.lineTo(0.355, 0.7); sh.absarc(0, 0.84, 0.352, -0.35, Math.PI + 0.35, true); sh.lineTo(-0.5, 0.62); const cr = new THREE.ExtrudeGeometry(sh, { depth: 0.24, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); const m = mesh(cr, real("wood", "#a9764a", { roughness: 0.5 }), g, x - 0.12, 0, 0); m.rotation.y = Math.PI / 2; }
  const bt = picture(256, 64, (c) => { const l = c.createLinearGradient(0, 0, 256, 0); l.addColorStop(0, "rgba(255,240,205,1)"); l.addColorStop(0.35, "rgba(255,236,196,.45)"); l.addColorStop(1, "rgba(255,230,180,0)"); c.fillStyle = l; c.fillRect(0, 0, 256, 64); }); bt.rotation = Math.PI / 2; bt.center.set(0.5, 0.5);
  T.beam = [1, 0.72].map((k) => { const m = mesh(new THREE.CylinderGeometry(1.75 * k, 0.46 * k, 5, 64, 1, true), new THREE.MeshBasicMaterial({ map: bt, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), s, 4.13, 0, 0); m.rotation.z = -Math.PI / 2; m.castShadow = m.receiveShadow = false; m.renderOrder = 8; return m; });
  T.light = new THREE.SpotLight("#ffe9c0", 0, 14, 0.42, 0.6, 1.2); T.light.position.set(1.6, 0, 0); T.light.target.position.set(6, -0.6, 0); s.add(T.light, T.light.target);
}
function poseTorch(t) {
  const a = seg(t, 0.8, 2.8), b = seg(t, 2.2, 4.2), c = seg(t, 4.0, 5.6), on = seg(t, 6.6, 7.0); T.cells[1].position.x = lerp(-5.2, 0.265, a); T.cells[0].position.x = lerp(-6.2, -0.99, b); T.cap.position.x = lerp(-4.2, -1.44 - 0.15 + 0.0, c); T.cells.forEach((q, k) => { q.visible = (k ? a : b) > 0.002; }); T.cap.visible = c > 0.002;
  T.slide.position.x = lerp(0.38, 0.52, on); T.bulb.material.emissiveIntensity = 7 * on; T.beam.forEach((m, k) => { m.visible = on > 0; m.material.opacity = on * (k ? 0.2 : 0.12); }); T.light.intensity = 60 * on; return on;
}

const MID = [0, 0.5, 0];
export default {
  id: "circuit", title: { en: "How do you make a lamp brighter?", vi: "Làm thế nào để bóng đèn sáng hơn?" },
  scenes: [
    { name: "Question", dur: 8, en: "This circuit has one cell and one lamp. How can we make the lamp brighter?", vi: "Mạch có một pin, một công tắc, một bóng đèn và một ampe kế. Muốn đèn sáng hơn thì làm gì?", caps: [[0.8, 8, "How do you make a lamp <b>brighter</b>?"]],
      cam: [[0, [-3.9, 2.6, 4.6], [-1.5, 0.7, -0.2]], [8, [-1.2, 3.4, 7.2], [-0.4, 0.6, 0]]] },
    { name: "Same current", dur: 12, en: "Before or after the lamp, the ammeter shows the same current. The model electrons move at the same speed everywhere in the circuit.", vi: "Đặt ampe kế trước hay sau bóng đèn, số chỉ vẫn như nhau. Electron (mô hình) chạy cùng tốc độ ở mọi chỗ trong mạch.", caps: [[0.8, 12, "Series circuit: the <b>same current</b> everywhere."], [5.4, 12, "Both read 1.4 A."]],
      cam: [[0, [2.9, 2.7, 4.6], [1.5, 0.8, -0.2]], [4.4, [-1.6, 2.8, 5.4], [-1.0, 0.8, -0.2]], [8.2, [0, 3.7, 7.9], [0, 0.5, 0]], [12, [0.3, 3.6, 7.6], [0, 0.5, 0]]] },
    { name: "Add a cell", dur: 14, en: "Open the switch before you change a circuit. Two cells give twice as much energy, so the current doubles. Too many cells could break the lamp.", vi: "Mở công tắc trước khi thay đổi mạch. Hai pin có năng lượng gấp đôi nên dòng điện tăng gấp đôi. Đừng thêm quá nhiều pin: đèn có thể hỏng.", caps: [[0.8, 6.2, "Add a <b>cell</b>."], [6.6, 14, "Current <b class='hi'>doubles</b>: 1.4 A <i>→</i> 2.8 A."], [9.6, 14, "The lamp is brighter."]],
      cam: [[0, [0.4, 3.9, 8.6], MID], [4.4, [1.2, 3.8, 8.2], [0.3, 0.5, 0]], [7.6, [-0.5, 3.2, 7.0], [-0.5, 0.55, 0]], [14, [-0.8, 3.1, 6.7], [-0.6, 0.55, 0]]] },
    { name: "Add a lamp", dur: 14, en: "An extra lamp slows the electrons down everywhere in the circuit, so the current halves. In a real circuit, the readings may be slightly different.", vi: "Thêm một đèn làm electron chậm lại trên toàn mạch, dòng điện giảm một nửa. Thực tế số đo có thể lệch một chút.", caps: [[0.8, 6.2, "Now one cell. Add a <b>lamp</b>."], [6.6, 14, "Current <b class='lo'>halves</b>: 1.4 A <i>→</i> 0.7 A."], [9.6, 14, "Both lamps are <b>dimmer</b>."]],
      cam: [[0, [0.4, 3.9, 8.6], MID], [4.4, [-1.4, 3.7, 8.2], [-0.6, 0.5, 0]], [7.6, [-1.0, 3.2, 7.0], [-1.2, 0.6, -0.1]], [14, [-1.4, 3.1, 6.7], [-1.3, 0.6, -0.1]]] },
    { name: "Torch", dur: 11.5, en: "This torch is cut open. The positive end of one cell touches the negative end of the next one.", vi: "Đèn pin (được cắt mở để nhìn bên trong) có hai pin nối tiếp: cực + của pin này chạm cực − của pin kia.", caps: [[0.8, 11.5, "A torch: two cells in <b>series</b>"], [7.2, 11.5, "make a bright lamp."]],
      cam: [[0, [-2.4, 2.5, 5.4], [-1.4, 0.55, 0]], [4.6, [-1.6, 2.6, 5.2], [-0.9, 0.6, 0]], [7.2, [0.3, 2.3, 6.6], [0.5, 0.6, 0]], [11.5, [1.2, 2.2, 6.9], [0.7, 0.6, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Now we have two cells and two lamps. Think step by step: what is the current?", ans: "Still 1.4 amps! Doubled, then halved.", vi: "Một pin và một đèn thì ampe kế chỉ 1.4 A. Bây giờ có hai pin và hai đèn. Hãy đổi từng thứ một.", caps: [[0.6, 10, "One each: 1.4 A."], [2.4, 10, "Two cells, two lamps: what <b>current</b>?"], [10.5, 14, "<b class='big'>1.4 A</b> Doubled, then halved."]],
      cam: [[0, [1.0, 3.9, 8.4], MID], [10, [-0.8, 3.9, 8.1], MID], [10.01, [-0.4, 3.4, 7.8], [-0.5, 0.45, 0]], [14, [-0.7, 3.3, 7.5], [-0.6, 0.45, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.background = room(); scene.add(bench(20, 8)); buildMain(scene); buildPair(scene); buildTorch(scene);
    // current as a function of time in each scene (after the switch closes it settles in about a second)
    const cur = { 0: (t) => 1.4 * seg(t, 2.1, 3.1), 1: () => 1.4, 2: (t) => 1.4 * (1 - seg(t, 1.3, 1.7)) + 2.8 * seg(t, 5.3, 6.4), 3: (t) => 1.4 * (1 - seg(t, 1.3, 1.7)) + 0.7 * seg(t, 5.3, 6.4), 5: (t) => (t < 10 ? 0 : 1.4 * seg(t, 11.0, 11.9)) };
    return function frame(k, t) {
      const torch = k === 4; A.g.visible = k !== 1 && !torch; P.g.visible = k === 1; T.g.visible = torch; let on = 0;
      if (torch) on = poseTorch(t);
      else if (k === 1) { P.m.forEach((m) => m.set(1.4)); P.l.set(glow(1.4)); P.e.show(SPEED * 1.4 * t); }
      else { const f = cur[k], I = f(t), change = k === 2 || k === 3, d = change ? seg(t, 1.0, 1.4) : 0, u = change ? lin(t, 1.7, 4.6) : 0;
        poseMain({ I, phase: travelled(f, t), sw: k === 0 ? seg(t, 1.5, 2.1) : change ? 1 - d + seg(t, 4.8, 5.3) : t < 10 ? 0 : seg(t, 10.4, 11.0), cIn: k === 2 ? u : k === 5 ? 1 : 0, lIn: k === 3 ? u : k === 5 ? 1 : 0 }); }
      S.key.intensity = lerp(torch ? 2.2 : 1.9, 0.9, on); S.hemi.intensity = lerp(0.42, 0.25, on); S.rim.intensity = lerp(1.9, 1.1, on); S.fill.intensity = 0.55; scene.environmentIntensity = lerp(0.6, 0.45, on);
    };
  }
};

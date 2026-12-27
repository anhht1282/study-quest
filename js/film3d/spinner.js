// Film "Spin it and find out" - Mathematics 7, topic 13.3 Experimental probabilities (spinner).
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, UP, studio, bench, vessel, LOOKS } from "./core.js";

const TAU = Math.PI * 2, PAINT = ["#c8281f", "#1f63b8", "#eeb21f", "#2c8f4a"], AT = [-2.35, 1.95, 0.1];   // red, blue, yellow, green
LOOKS.spinnerPaint = "float g = fbm(vec3(q.x * 1.2, q.y * 8., 1.)), l = vn(vec3(q.x * 3., q.y * 55., 2.)); hgt = .0010 * l; tint = vec3(.88 + .10 * l + .10 * g);";
LOOKS.spinnerPly = "float g = fbm(vec3(q.x * .9, q.y * 5., q.z * 5.)), l = vn(vec3(q.x * 2.5, q.y * 60., q.z * 60.)); float ring = .5 + .5 * sin(g * 26.); hgt = .0010 * l; tint = mix(vec3(.80, .72, .62), vec3(1.05, 1.03, 1.), .5 * ring + .5 * l);";

// ------------------------------------------------------------------ the results: exact numbers, in a fixed order
function deal(list, seed) { const R = rng(seed), a = list.flatMap((n, c) => Array(n).fill(c)); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
const FIRST = [2, 0, 1, 0, 2, 0, 3, 0, 1, 2], ALL = [...FIRST, ...deal([48, 45, 50, 47], 77)], QUIZ = deal([9, 14, 8, 9], 5);   // after 10: 4 red; after 200: 52 red, 47 blue, 53 yellow, 48 green; quiz: 14 blue of 40
const JIT = (() => { const R = rng(41); return ALL.map(() => 0.18 + 0.64 * R()); })(), angleOf = (c, j) => -(c + j) * TAU / 4;   // the pointer turns clockwise; colour c fills quarter c
const TURN = (() => { const a = [0]; let p = -0.05 * TAU; a[0] = p; ALL.slice(0, 10).forEach((c, k) => { let q = angleOf(c, JIT[k]); while (q > p - 1.6 * TAU) q -= TAU; a.push(q); p = q; }); return a; })();

const sp = {};
function buildSpinner(scene) {
  const g = sp.g = new THREE.Group(); scene.add(g); g.position.set(...AT); const t = sp.t = new THREE.Group(); g.add(t); t.rotation.x = -0.36;
  const ply = real("spinnerPly", "#dcb27c", { roughness: 0.45, clearcoat: 0.3 }), dark = real("spinnerPly", "#7a4a2a", { roughness: 0.4, clearcoat: 0.4 }), brass = real("brass", "#e0ad4a", { metalness: 0.9, roughness: 0.28 });
  const sq = new THREE.Shape(), h = 1.98, r = 0.22; sq.absarc(h - r, h - r, r, 0, TAU / 4); sq.absarc(r - h, h - r, r, TAU / 4, TAU / 2); sq.absarc(r - h, r - h, r, TAU / 2, TAU * 0.75); sq.absarc(h - r, r - h, r, TAU * 0.75, TAU);
  mesh(new THREE.ExtrudeGeometry(sq, { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 12 }), ply, t, 0, 0, -0.2);
  sp.q = PAINT.map((c, k) => { const s = new THREE.Shape(), a1 = TAU / 4 - k * TAU / 4 - 0.008, a0 = a1 - TAU / 4 + 0.016; s.moveTo(0, 0); s.absarc(0, 0, 1.68, a0, a1, false); s.lineTo(0, 0); const o = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 48 }), real("spinnerPaint", c, { roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.2, emissive: c, emissiveIntensity: 0 }), t, 0, 0, -0.02); return o; });
  mesh(new THREE.TorusGeometry(1.76, 0.07, 16, 120), dark, t, 0, 0, 0.0); for (const x of [-1, 1]) for (const y of [-1, 1]) mesh(sphere(0.06, 20, 14), brass, t, x * 1.72, y * 1.72, 0).scale.z = 0.5;
  const p = sp.arrow = new THREE.Group(); t.add(p); p.position.z = 0.14; const a = new THREE.Shape(); [[-0.055, -0.62], [-0.16, -0.72], [-0.16, -0.98], [0, -0.86], [0.16, -0.98], [0.16, -0.72], [0.055, -0.62], [0.05, 0.95], [0.2, 0.95], [0, 1.45], [-0.2, 0.95], [-0.05, 0.95]].forEach((v, k) => (k ? a.lineTo(...v) : a.moveTo(...v)));
  mesh(new THREE.ExtrudeGeometry(a, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), std("#23211f", { metalness: 0.4, roughness: 0.35 }), p); mesh(cyl(0.15, 0.15, 0.07, 36), brass, p, 0, 0, 0.02).rotation.x = TAU / 4; mesh(sphere(0.09, 28, 18), brass, p, 0, 0, 0.07);
  // foot: a wooden block with a slot, and a strut behind
  mesh(new THREE.BoxGeometry(3.0, 0.22, 0.9), dark, scene, AT[0], 0.11, AT[2] + 0.62).name = "foot"; mesh(new THREE.BoxGeometry(0.3, 2.9, 0.14), dark, scene, AT[0], 1.35, AT[2] - 0.95).rotation.x = 0.32; sp.foot = scene.children.slice(-2);
}
// ------------------------------------------------------------------ four glass cylinders for the marbles
const tb = {}, TX = [0.75, 1.75, 2.75, 3.75], TR = 0.4, MR = 0.135;
function buildTubes(scene) {
  const g = tb.g = new THREE.Group(); scene.add(g); TX.forEach((x, k) => { const v = vessel([[TR * 0.98, 0.1], [TR, 0.14], [TR, 3.3]], { wall: 0.03 }); g.add(v.g); v.fill(-1); v.g.position.set(x, 0, 0.3); mesh(new THREE.LatheGeometry([[0.0001, 0], [0.46, 0], [0.47, 0.03], [0.46, 0.09], [0.0001, 0.09]].map((p) => new THREE.Vector2(...p)), 56), real("spinnerPaint", PAINT[k], { roughness: 0.4, clearcoat: 0.5 }), g, x, 0, 0.3); });
  tb.m = new THREE.InstancedMesh(sphere(MR, 16, 11), new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 }), 200); tb.m.castShadow = tb.m.receiveShadow = true; tb.m.frustumCulled = false; const c = PAINT.map((x) => new THREE.Color(x)); for (let k = 0; k < 200; k++) tb.m.setColorAt(k, c[0]); g.add(tb.m); tb.c = c;
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), ONE = V(1, 1, 1), NIL = V(0, 0, 0);
/** marbles: seq = colours, land(k) = the time at which marble k is let go */
function poseMarbles(t, seq, start) {
  const n = [0, 0, 0, 0]; for (let k = 0; k < 200; k++) { if (k >= seq.length) { M.compose(NIL, Q.identity(), NIL); tb.m.setMatrixAt(k, M); continue; } const c = seq[k], i = n[c]++, L = Math.floor(i / 5), a = (i % 5) * TAU / 5 + L * TAU / 10 + 0.3, y = 0.13 + MR + L * 0.208, u = t - start(k), top = 4.0, fall = Math.sqrt(Math.max(0, (top - y) / 7)), v = clamp(u / fall); let Y = lerp(top, y, v * v); if (u > fall) { const b = (u - fall) / 0.22; if (b < 1) Y += 0.07 * 4 * b * (1 - b); }
    const s = u > 0 ? Math.min(1, u * 12) : 0; M.compose(V(TX[c] + Math.cos(a) * 0.243 * v, Y, 0.3 + Math.sin(a) * 0.243 * v), Q.identity(), V(s, s, s)); tb.m.setMatrixAt(k, M); tb.m.setColorAt(k, tb.c[c]); }
  tb.m.instanceMatrix.needsUpdate = true; tb.m.instanceColor.needsUpdate = true;
}
// ------------------------------------------------------------------ paper cups thrown on the table: 34 of 50 end on their side
const cup = {}, CH = 0.72, RB = 0.2, RT = 0.29, TAPER = Math.atan((RT - RB) / CH);
function buildCups(scene) {
  const g = cup.g = new THREE.Group(); scene.add(g); const P = [[0.0001, 0.05], [RB - 0.012, 0.05], [RB, 0.0], [RB + 0.003, 0.0], [lerp(RB, RT, 0.22), CH * 0.22], [lerp(RB, RT, 0.221), CH * 0.221], [lerp(RB, RT, 0.7), CH * 0.7], [lerp(RB, RT, 0.701), CH * 0.701], [RT, CH - 0.02], [RT + 0.018, CH - 0.012], [RT + 0.016, CH + 0.012], [RT - 0.004, CH + 0.008], [RT - 0.012, CH - 0.03], [RB - 0.008, 0.06], [0.0001, 0.055]];
  const G = new THREE.LatheGeometry(P.map((p) => new THREE.Vector2(...p)), 36), n = P.length, col = [], a = new THREE.Color("#ffffff"), b = new THREE.Color("#3f8fae"); for (let i = 0; i <= 36; i++) for (let j = 0; j < n; j++) { const c = j >= 5 && j <= 6 ? b : a; col.push(c.r, c.g, c.b); } G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  cup.m = new THREE.InstancedMesh(G, new THREE.MeshStandardMaterial({ color: "#f6f3ec", vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), 50); cup.m.castShadow = cup.m.receiveShadow = true; cup.m.frustumCulled = false; g.add(cup.m);
  const R = rng(23), kind = deal([34, 10, 6], 13); cup.p = kind.map((k, i) => { const x = (i % 10 - 4.5) * 0.93 + (R() - 0.5) * 0.12, z = (Math.floor(i / 10) - 2.6) * 0.95 + (R() - 0.5) * 0.12, a = R() * TAU, q = new THREE.Quaternion(); let y = 0.012; const d = V(0, 1, 0), o = V(0, 0, 0);
    if (k === 0) { d.set(Math.cos(a) * Math.cos(TAPER), Math.sin(TAPER), Math.sin(a) * Math.cos(TAPER)); y = (RB + 0.012) * Math.cos(TAPER); o.set(-d.x * CH / 2, 0, -d.z * CH / 2); } else if (k === 1) { d.set(0, -1, 0); y = CH + 0.014; } q.setFromUnitVectors(k === 1 ? V(0, 1, 0) : UP, k === 1 ? V(0, 1, 0) : d); if (k === 1) q.setFromAxisAngle(V(1, 0, 0), Math.PI); return { k, x: x + o.x, y, z: z + o.z, q, t: R(), ax: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), s: 4 + 5 * R() }; });
  for (let k = 0; k < 50; k++) cup.m.setColorAt(k, new THREE.Color("#fff"));
}
function poseCups(t, t0, t1, mark) {
  const c = new THREE.Color(), w = new THREE.Color("#ffffff"), hi = new THREE.Color("#ff9d3c"); cup.p.forEach((p, k) => { const u = t - lerp(t0, t1, p.t), F = 0.75, B = 0.4, y = u < F ? 5.5 * (1 - Math.pow(Math.max(0, u) / F, 2)) : u < F + B ? 0.45 * 4 * ((u - F) / B) * (1 - (u - F) / B) : 0, r = 1 - clamp(u / (F + B)); Q2.setFromAxisAngle(p.ax, -p.s * r); M.compose(V(p.x + p.ax.x * r, p.y + y, p.z + p.ax.z * r), Q.copy(p.q).premultiply(Q2), u > 0 ? ONE : NIL); cup.m.setMatrixAt(k, M); cup.m.setColorAt(k, c.copy(w).lerp(hi, p.k === 0 ? mark : 0)); });
  cup.m.instanceMatrix.needsUpdate = true; cup.m.instanceColor.needsUpdate = true;
}

const FRONT = [[0.8, 3.4, 10.2], [0.75, 1.75, 0]], T10 = (k) => 1.0 + k * 0.82, out = (p) => 1 - Math.pow(1 - clamp(p), 3);
export default {
  id: "spinner", title: { en: "Experimental probability", vi: "Xác suất thực nghiệm" },
  scenes: [
    { name: "Question", dur: 9, en: "Spin the arrow many times. How often will it stop on red?", vi: "Quay mũi tên nhiều lần. Bao lâu thì nó dừng ở màu đỏ một lần?", caps: [[0.8, 9, "How often will it land on <b class='hi'>red</b>?"]], cam: [[0, [-4.8, 4.2, 8.0], [-2.3, 1.7, 0]], [9, [-1.4, 2.8, 8.2], [-2.3, 1.7, 0]]] },
    { name: "Theory", dur: 9, stack: true, en: "One of the four equal parts is red. This gives the theoretical probability.", vi: "Bốn phần bằng nhau, một phần đỏ. Đây là xác suất lí thuyết.", caps: [[0.8, 9, "<b>Theoretical</b> probability of red:"], [3.4, 9, "<b class='big'>1/4 = 0.25</b>"]], cam: [[0, [-1.4, 3.4, 9.0], [-2.35, 1.45, 0]], [9, [-3.0, 3.2, 8.8], [-2.35, 1.45, 0]]] },
    { name: "10 trials", dur: 15, stack: true, en: "Drop in a ball of the same colour after each trial. Relative frequency is the number of reds divided by the total number of spins.", vi: "Mỗi lần quay là một phép thử; quay ra màu nào thì thả một viên bi màu đó. Tần suất tương đối = số lần ra đỏ ÷ tổng số lần quay.", caps: [[9.8, 15, "<b>10</b> trials: 4 red"], [11.4, 15, "Relative frequency: <b class='hi'>4/10 = 0.4</b>"], [0.8, 9.4, "Each spin is one <b>trial</b>."]], cam: [[0, [-0.6, 3.4, 9.8], [0.7, 1.75, 0]], [10, ...FRONT], [15, [1.6, 3.2, 10.0], [0.85, 1.75, 0]]] },
    { name: "200 trials", dur: 14, stack: true, en: "Now we reach 200 trials at high speed. The result is closer to 0.25. More trials give more reliable results.", vi: "Quay tiếp cho đủ 200 lần (tua nhanh). Kết quả gần 0.25 hơn: càng nhiều phép thử càng đáng tin.", caps: [[9.2, 14, "<b>200</b> trials: <b class='hi'>52/200 = 0.26</b>"], [11.0, 14, "More trials, more <b class='lo'>reliable</b>."], [0.8, 8.8, "Keep spinning: <b>200</b> trials"]], cam: [[0, [1.6, 3.2, 10.0], [0.85, 1.75, 0]], [9, ...FRONT], [14, [1.4, 2.9, 9.8], [0.85, 1.75, 0]]] },
    { name: "Paper cups", dur: 13, stack: true, en: "The ways a paper cup can land are not equally likely, so do an experiment. Try it at home with your cup!", vi: "Thả cốc giấy: các kết quả không đồng khả năng nên phải làm thí nghiệm. Em thử ở nhà với cốc của em nhé!", caps: [[6.8, 13, "34 land <b class='hi'>sideways</b>."], [8.8, 13, "<b>34/50 = 0.68</b>"], [0.8, 6.4, "Now drop <b>50</b> paper cups."]], cam: [[0, [-2.4, 5.0, 9.6], [0, 0.3, 0]], [6.5, [0, 6.8, 9.0], [0, -0.4, 0]], [13, [1.6, 7.2, 8.6], [0, -0.4, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "Divide the number of blue results by the total number of spins. What do you get?", ans: "Right! It is 0.35.", vi: "Lấy số lần ra màu xanh dương chia cho tổng số lần quay.", caps: [[0.6, 10, "40 trials: 14 <b class='lo'>blue</b>."], [2.0, 10, "<b>Experimental</b> probability of blue?"], [10.5, 14, "<b class='big'>14/40 = 0.35</b>"]], cam: [[0, [1.8, 3.2, 10.0], [0.8, 1.75, 0]], [10, [0.4, 3.2, 10.2], [0.75, 1.75, 0]], [14, [1.4, 2.8, 9.4], [1.0, 1.6, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.add(bench(22, 11, "#9a7350")); buildSpinner(scene); buildTubes(scene); buildCups(scene); scene.background = studio("#7f959c", "#465a62", "#1c272c"); S.key.position.set(3, 9, 8); S.rim.intensity = 1.0; S.hemi.intensity = 0.7; scene.environmentIntensity = 0.9; Object.assign(S.key.shadow.camera, { left: -6.5, right: 6.5 }); S.key.shadow.camera.updateProjectionMatrix();
    const spin = (t, a, b, from, to) => lerp(from, to, out((t - a) / (b - a)));
    return function frame(k, t) {
      const cups = k === 4; sp.g.visible = !cups; sp.foot.forEach((o) => { o.visible = !cups; }); tb.g.visible = k === 2 || k === 3 || k === 5; cup.g.visible = cups; let a = TURN[10], glow = 0;
      if (k === 0) a = spin(t, 1.6, 7.0, 0.4, angleOf(3, 0.6) - 4 * TAU); else if (k === 1) { a = angleOf(3, 0.6); glow = seg(t, 2.0, 3.2); }
      else if (k === 2) { a = TURN[0]; for (let i = 0; i < 10; i++) if (t > T10(i)) a = spin(t, T10(i), T10(i) + 0.62, TURN[i], TURN[i + 1]); poseMarbles(t, FIRST, (i) => T10(i) + 0.55); }
      else if (k === 3) { const e = angleOf(ALL[199], 0.5) - 30 * TAU; a = lerp(TURN[10], e + TAU * Math.round((TURN[10]) / TAU), seg(t, 1.0, 9.0)); poseMarbles(t, ALL, (i) => (i < 10 ? -9 : 1.6 + 6.4 * (i - 10) / 189)); }
      else if (cups) poseCups(t, 0.0, 4.6, seg(t, 6.6, 7.8)); else { a = angleOf(QUIZ[39], 0.5); poseMarbles(t, QUIZ, () => -9); }
      sp.arrow.rotation.z = a; sp.q.forEach((q, i) => { q.position.z = -0.02 + (i ? 0 : 0.07 * glow); q.material.emissiveIntensity = i ? 0 : 0.35 * glow; });
    };
  }
};

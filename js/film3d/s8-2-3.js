// Film "How do you plan a fair test?" - Science 8, topic 2.3 Planning a solubility investigation.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, cyl, std, bench, label, liquidMat, LOOKS } from "./core.js";
import { room, rbox, LIFT, labBeaker, crystals } from "./lab-dissolve.js";
import { thermometer } from "./lab-endo.js";
import { timer } from "./lab-candle.js";

LOOKS.s823Bread = "vec2 c = cells(q * 11.); float n = fbm(q * 3.), h = smoothstep(.10, .38, c.x); hgt = .018 * h + .008 * vn(q * 40.); tint = mix(vec3(.80, .74, .66), vec3(1.05), h) * (.86 + .28 * n);";
LOOKS.s823Crust = "float n = fbm(q * 5.); hgt = .008 * n + .003 * vn(q * 45.); tint = vec3(.75 + .5 * n);";
const pop = (o, p) => { o.visible = p > 0.01; o.scale.setScalar(Math.max(0.01, p)); };
const TOPY = 0.62, BR = 0.6, BH = 1.35, LV = 0.88, NC = 130, SPEED = [100, 200, 300, 400, 500], TIME = [90, 62, 46, 38, 33];   // example results: seconds to dissolve
const omega = (rpm) => rpm / 100 * 2.3;                                    // shown slower than in real life, so that the eye can follow

/** magnetic stirrer with a beaker of water, a stir bar and grains of salt */
function stirrer(scene, seed) {
  const g = new THREE.Group(); scene.add(g); const shell = new THREE.MeshPhysicalMaterial({ color: "#e8ecee", roughness: 0.35, clearcoat: 0.5 }), dark = std("#23292e", { roughness: 0.45 });
  mesh(rbox(1.62, 0.44, 1.75, 0.09), shell, g, 0, 0.3, 0.06); for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.72]) mesh(cyl(0.09, 0.1, 0.09, 20), dark, g, x, 0.045, z);
  mesh(cyl(0.72, 0.74, 0.1, 64), new THREE.MeshPhysicalMaterial({ color: "#c9ced1", metalness: 0.6, roughness: 0.32, clearcoat: 0.4 }), g, 0, TOPY - 0.05, -0.02);
  mesh(rbox(1.46, 0.34, 0.03, 0.012), dark, g, 0, 0.3, 0.935); const c = document.createElement("canvas"); c.width = 320; c.height = 140; const x = c.getContext("2d"), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  mesh(new THREE.PlaneGeometry(0.64, 0.28), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), g, -0.32, 0.3, 0.953).castShadow = false; let last = -1;
  const knob = new THREE.Group(); g.add(knob); knob.position.set(0.42, 0.3, 0.95); const k0 = mesh(new THREE.CylinderGeometry(0.125, 0.14, 0.13, 40), std("#d8dde0", { metalness: 0.7, roughness: 0.3 }), knob, 0, 0, 0.06); k0.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.022, 0.1, 0.02), std("#e2542c"), knob, 0, 0.06, 0.125);
  for (let k = 0; k < 6; k++) { const a = 2.3 - k * 0.92, d = mesh(cyl(0.012, 0.012, 0.01, 10), std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.4 }), g, 0.42 + 0.185 * Math.sin(-a), 0.3 + 0.185 * Math.cos(a) * 0.8, 0.953); d.rotation.x = Math.PI / 2; }
  const b = labBeaker(BR, BH, [["50", 0.5], ["100", LV]]); b.g.position.y = TOPY + LIFT; g.add(b.g); b.fill(-1); const NR = 26, NP = 20, geo = new THREE.LatheGeometry([...Array(NR + NP)].map((_, i) => new THREE.Vector2(0.001 + i * 1e-3, 0)), 56), mat = liquidMat("#9fd4ee", 0.42), liq = mesh(geo, mat, b.g); liq.renderOrder = 3; liq.castShadow = false; liq.frustumCulled = false; let ld = -1;
  const water = (dip) => { dip = Math.round(dip * 300) / 300; if (dip === ld) return; ld = dip; const R = BR * 0.985, pr = []; for (let i = 0; i < NP; i++) { const u = i / (NP - 1); pr.push(u < 0.5 ? [0.001 + R * 0.93 * u * 2, 0.012] : [lerp(R * 0.95, R, smooth(0.5, 0.6, u)), lerp(0.03, LV + 0.16 * dip, (u - 0.5) * 2)]); } for (let i = 0; i < NR; i++) { const r = R * (1 - i / (NR - 1)), q = r / R; pr.push([Math.max(0.001, r), LV + dip * (0.16 * q * q - 0.10 - 0.62 * Math.exp(-q * q / 0.045))]); }
    const P = geo.attributes.position, m = NP + NR; for (let i = 0; i <= 56; i++) { const a = i / 56 * Math.PI * 2; for (let j = 0; j < m; j++) P.setXYZ(i * m + j, pr[j][0] * Math.sin(a), pr[j][1], pr[j][0] * Math.cos(a)); } P.needsUpdate = true; geo.computeVertexNormals(); };
  const bar = mesh(new THREE.CapsuleGeometry(0.055, 0.42, 8, 20), new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.3, clearcoat: 0.6 }), b.g, 0, 0.075, 0); bar.rotation.order = "YXZ"; bar.renderOrder = 2;
  const salt = crystals(NC, 0.042), R = rng(seed), P = [], w = V(0, 0, 0); b.g.add(salt.mesh); salt.mesh.renderOrder = 2; for (let k = 0; k < NC; k++) P.push([R() * 6.283, 0.12 + 0.86 * Math.sqrt(R()), R(), R(), 0.7 + 0.6 * R()]);
  return { g, b, set(rpm, ang, prog = 1) {
    const s = clamp(rpm / 500), shown = Math.round(rpm / 10) * 10; if (shown !== last) { last = shown; x.fillStyle = "#0d1a14"; x.fillRect(0, 0, 320, 140); x.fillStyle = "#6dffb0"; x.font = "bold 112px Consolas, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(shown), 160, 76); tx.needsUpdate = true; }
    knob.rotation.z = 2.3 - 4.6 * s; water(rpm > 1 ? 0.12 + 0.88 * s : 0); bar.rotation.set(0, ang, Math.PI / 2); salt.mesh.visible = prog < 1;
    if (prog < 1) { P.forEach((p, k) => { const lift = rpm > 1 ? 0.1 + 0.42 * s : 0, r = p[1] * BR * 0.9, a = p[0] + ang * (0.34 + 0.16 * (1 - p[1])); w.set(Math.cos(a) * r, 0.04 + 0.05 * p[3] + lift * p[2] * (0.75 + 0.25 * Math.sin(ang * 0.4 + p[0] * 3)), -Math.sin(a) * r); salt.set(k, w, p[4] * (1 - smooth(p[3] * 0.6, p[3] * 0.6 + 0.4, prog))); }); salt.done(); }
  } };
}
function dish(scene) { const g = new THREE.Group(); scene.add(g); mesh(new THREE.LatheGeometry([[0.001, 0.02], [0.22, 0.03], [0.36, 0.09], [0.375, 0.1], [0.36, 0.11], [0.22, 0.05], [0.001, 0.04]].map((p) => new THREE.Vector2(...p)), 48), new THREE.MeshPhysicalMaterial({ color: "#7f9caf", roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }), g); mesh(new THREE.LatheGeometry([[0.24, 0.05], [0.18, 0.11], [0.1, 0.17], [0.04, 0.205], [0.001, 0.212]].map((p) => new THREE.Vector2(...p)), 36), real("disSugar", "#ffffff", { roughness: 0.6 }), g); return g; }
// ------------------------------------------------------------------ toast
function breadShape(k) { const s = new THREE.Shape(), w = 0.52 * k, b = -0.5 * k, t = 0.28 * k; s.moveTo(-w * 0.9, b); s.lineTo(w * 0.9, b); s.quadraticCurveTo(w, b, w, b + 0.08); s.lineTo(w * 0.98, t * 0.6); s.bezierCurveTo(w * 1.22, t * 1.05, w * 1.05, t * 1.95, w * 0.45, t * 1.95); s.quadraticCurveTo(0, t * 2.1, -w * 0.45, t * 1.95); s.bezierCurveTo(-w * 1.05, t * 1.95, -w * 1.22, t * 1.05, -w * 0.98, t * 0.6); s.lineTo(-w, b + 0.08); s.quadraticCurveTo(-w, b, -w * 0.9, b); return s; }
function slice(parent, face, crust) { const g = new THREE.Group(); parent.add(g); const e = (k, d, col, look) => { const G = new THREE.ExtrudeGeometry(breadShape(k), { depth: d, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 4, curveSegments: 24 }); G.translate(0, 0, -d / 2); return mesh(G, real(look, col, { roughness: 0.95 }), g); }; e(1, 0.13, crust, "s823Crust"); e(0.91, 0.15, face, "s823Bread"); return g; }
function toaster(parent) {
  const g = new THREE.Group(); parent.add(g); const chrome = new THREE.MeshPhysicalMaterial({ color: "#c9352b", roughness: 0.22, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }), dark = std("#1b1e21", { roughness: 0.5 }), steel = std("#d5dadd", { metalness: 0.9, roughness: 0.25 });
  mesh(rbox(2.5, 1.45, 1.35, 0.3, 8), chrome, g, 0, 0.86, 0); mesh(rbox(2.36, 0.16, 1.24, 0.06), dark, g, 0, 0.12, 0); mesh(rbox(1.9, 0.05, 0.98, 0.02), steel, g, 0, 1.59, 0); for (const z of [-0.24, 0.24]) mesh(new THREE.BoxGeometry(1.5, 0.03, 0.27), std("#0a0a0b", { roughness: 1 }), g, 0, 1.606, z);
  mesh(rbox(0.05, 0.85, 0.09, 0.02), dark, g, 1.25, 0.85, 0.0); mesh(rbox(0.26, 0.12, 0.42, 0.04), dark, g, 1.4, 1.12, 0.0);
  const d = mesh(cyl(0.2, 0.22, 0.12, 40), steel, g, 0.62, 0.62, 0.7); d.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.03, 0.16, 0.02), std("#c9352b"), g, 0.62, 0.69, 0.765); for (let k = 0; k < 7; k++) { const a = -2.1 + k * 0.7, m = mesh(cyl(0.018, 0.018, 0.02, 12), std("#ffffff"), g, 0.62 + 0.31 * Math.sin(a), 0.62 + 0.31 * Math.cos(a), 0.675); m.rotation.x = Math.PI / 2; } return g;
}

const X5 = [-3.7, -1.85, 0, 1.85, 3.7], GY = 2.55, GH = (s) => 2.3 * s / 90;
export default {
  id: "s8-2-3", book: "s8", sec: "2.3", title: { en: "How do you plan a fair test?", vi: "Lập kế hoạch thí nghiệm thế nào cho công bằng?" },
  scenes: [
    { name: "Question", dur: 8, en: "Does salt dissolve faster if you stir faster? Let’s plan a test.", vi: "Khuấy nhanh hơn thì muối có tan nhanh hơn không? Hãy lập kế hoạch thí nghiệm.", caps: [[0.8, 8, "Does <b>faster stirring</b> dissolve salt faster?"]],
      cam: [[0, [1.7, 2.7, 5.9], [0, 1.0, 0]], [4, [0.6, 2.4, 5.8], [0, 0.92, 0]], [8, [-0.2, 2.3, 5.5], [0, 0.9, 0]]] },
    { name: "Independent variable", dur: 12, stack: true, en: "We change only one thing: how fast we stir. The variable that you change is called the independent variable.", vi: "Chỉ thay đổi một thứ: tốc độ khuấy (số vòng mỗi phút). Đó là biến độc lập.", caps: [[0.8, 12, "Change one thing: stirring speed."], [6.4, 12, "The <b class='hi'>independent variable</b>."]],
      cam: [[0, [0.7, 2.0, 6.2], [0, 0.74, 0.1]], [4, [0.4, 2.2, 6.0], [0, 0.74, 0.1]], [12, [-0.6, 2.4, 6.0], [0, 0.74, 0.1]]] },
    { name: "Dependent variable", dur: 13, stack: true, en: "We time how long the salt takes to dissolve. What you measure is the dependent variable. This clock runs faster than a real one.", vi: "Đo thời gian để muối tan hết. Đó là biến phụ thuộc. (Đồng hồ trong phim chạy nhanh hơn thật.)", caps: [[0.8, 13, "Measure: time until it dissolves."], [7.6, 13, "The <b class='lo'>dependent variable</b>."]],
      cam: [[0, [0.9, 2.6, 6.6], [0.6, 0.74, 0.1]], [6, [0.5, 2.5, 6.2], [0.6, 0.74, 0.1]], [13, [0.2, 2.4, 6.1], [0.62, 0.74, 0.1]]] },
    { name: "Control variables", dur: 12, en: "Keep the volume of water, the mass of salt and the temperature the same. These control variables make the test fair.", vi: "Giữ nguyên thể tích nước, khối lượng muối và nhiệt độ. Đó là các biến kiểm soát, giúp phép thử công bằng.", caps: [[0.8, 12, "Same: <b>control variables</b>."]],
      cam: [[0, [0.8, 3.2, 8.2], [0, 1.15, 0.1]], [5, [0.2, 2.9, 7.8], [0, 1.15, 0.1]], [12, [-0.4, 2.8, 7.5], [0, 1.15, 0.1]]] },
    { name: "Range and interval", dur: 16, flow: true, en: "The range goes from the smallest value to the largest. The interval is the gap between one value and the next. This graph shows example data.", vi: "Khoảng giá trị: từ nhỏ nhất đến lớn nhất. Bước nhảy: khoảng cách giữa hai giá trị. Trên đồ thị, biến độc lập nằm ngang, biến phụ thuộc thẳng đứng (số liệu ví dụ).", caps: [[0.8, 8.4, "<b>Range</b>: 100 to 500 turns per minute."], [4.2, 8.4, "<b>Interval</b>: 100."], [9.2, 16, "Across: <b class='hi'>independent</b>."], [11.4, 16, "Up: <b class='lo'>dependent</b>."]],
      cam: [[0, [0.8, 3.4, 11.2], [0, 1.15, 0]], [7.4, [0, 3.0, 10.6], [0, 1.25, 0]], [10.4, [0.2, 3.3, 14.4], [0.1, 2.4, 0]], [16, [-0.3, 3.3, 14.1], [0.1, 2.4, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "You toast bread for different times and compare the colours. What type of variable is time?", ans: "Right! Time is the independent variable.", vi: "Em nướng bánh mì với các thời gian khác nhau rồi so sánh màu. Thời gian là loại biến nào?", caps: [[0.6, 10, "Toast test: you change the <b>time</b>."], [2.4, 10, "Which variable?"], [10.5, 14, "<b class='big'>independent variable</b>"]],
      cam: [[0, [1.8, 3.2, 9.0], [0.75, 0.85, 0]], [10, [0.3, 3.0, 8.7], [0.75, 0.85, 0]], [14, [0.1, 3.0, 8.5], [0.75, 0.85, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bgC = room(), bgW = room(true, 12), table = bench(20, 10, "#8f6240"); scene.add(table); const st = SPEED.map((_, i) => stirrer(scene, 7 + i * 13)), clock = timer(scene), ds = [dish(scene), dish(scene)], ths = [0, 1].map(() => { const g = new THREE.Group(); scene.add(g); const t = thermometer(g, { len: 2.5, max: 50, step: 10, minor: 5, y0: 0.6, r: 0.11 }); t.set(20); return { g, t }; });
    const cards = [["100 cm³", 1.5], ["5 g salt", 1.4], ["20 °C", 1.2]].map(([s, w]) => { const l = label(s, { w, h: 0.46, bg: "#fffdf5", color: "#17324a", size: 0.66 }); scene.add(l); return l; });
    // graph
    const gr = new THREE.Group(); scene.add(gr); const ax = std("#f3f7f9", { emissive: "#ffffff", emissiveIntensity: 0.35 }), xa = new THREE.Group(), ya = new THREE.Group(); gr.add(xa, ya); xa.position.set(-4.85, GY, 0); ya.position.set(-4.85, GY, 0); const hx = mesh(cyl(0.035, 0.035, 9.6, 16), ax, xa, 4.8, 0, 0); hx.rotation.z = Math.PI / 2; const tx = mesh(cyl(0, 0.12, 0.26, 24), ax, xa, 9.7, 0, 0); tx.rotation.z = -Math.PI / 2; mesh(cyl(0.035, 0.035, 2.6, 16), ax, ya, 0, 1.3, 0); mesh(cyl(0, 0.12, 0.26, 24), ax, ya, 0, 2.7, 0); gr.traverse((o) => { o.castShadow = false; });
    const lx = label("speed", { w: 1.15, h: 0.42, bg: "#ffe3c9", color: "#8a3d05", size: 0.66 }), ly = label("time", { w: 0.95, h: 0.42, bg: "#d9ecff", color: "#12406b", size: 0.66 }); lx.position.set(5.15, GY + 0.45, 0.1); ly.position.set(-4.1, GY + 2.72, 0.1); scene.add(lx, ly);
    const colB = new THREE.MeshPhysicalMaterial({ color: "#4aa8ff", emissive: "#1f6fd0", emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 0.6 }), cols = X5.map((x) => { const m = mesh(new THREE.CylinderGeometry(0.17, 0.17, 1, 32).translate(0, 0.5, 0), colB, scene, x, GY, 0); m.castShadow = false; return m; });
    // toast
    const kit = new THREE.Group(); scene.add(kit); const T = toaster(kit); T.position.set(-1.75, 0, -0.35); [[-0.24, "#e9c98f"], [0.24, "#e9c98f"]].forEach(([z, c]) => { const s = slice(T, c, "#a9682e"); s.position.set(0, 1.72, z); });
    mesh(rbox(4.3, 0.14, 1.7, 0.05), real("wood", "#c89560", { roughness: 0.5 }), kit, 2.2, 0.07, 0.35); [["#f3e3bd", "#c08a4c"], ["#dfae62", "#a4672f"], ["#a96a2c", "#7a431c"], ["#4a2a17", "#2f1a10"]].forEach(([f, c], i) => { const s = slice(kit, f, c); s.position.set(0.7 + i * 1.02, 0.66, 0.4 - 0.02 * i); s.rotation.set(-0.42, -0.12, 0); });
    const rack = std("#cfd5d8", { metalness: 0.9, roughness: 0.3 }); const rr = mesh(cyl(0.03, 0.03, 4.0, 12), rack, kit, 2.2, 0.72, 0.13); rr.rotation.z = Math.PI / 2; for (const x of [0.25, 4.15]) mesh(cyl(0.03, 0.03, 0.62, 12), rack, kit, x, 0.43, 0.13);
    const ang = (f, t) => { const n = 80; let s = 0; for (let i = 0; i < n; i++) s += omega(f(t * (i + 0.5) / n)) * t / n; return s; }, sp2 = (t) => 100 + 100 * (seg(t, 2.6, 3.3) + seg(t, 4.2, 4.9) + seg(t, 5.8, 6.5) + seg(t, 7.4, 8.1));
    return function frame(k, t) {
      const kq = k === 5; scene.background = kq ? bgW : bgC; S.key.color.set(kq ? "#ffeeda" : "#fff3e2"); S.rim.intensity = kq ? 1.5 : 2.3; kit.visible = kq; clock.g.visible = k === 2; ds.forEach((d) => { d.visible = k === 3; }); ths.forEach((d) => { d.g.visible = k === 3; }); cards.forEach((c) => { c.visible = false; }); gr.visible = k === 4; lx.visible = ly.visible = false; cols.forEach((c) => { c.visible = false; });
      st.forEach((s, i) => { s.g.visible = k < 3 ? i === 0 : k === 3 ? i < 2 : k === 4; s.g.position.set(0, 0, 0); });
      if (k === 0) st[0].set(200, omega(200) * t, 0.05 + 0.4 * lin(t, 0, 8));
      else if (k === 1) st[0].set(sp2(t), ang(sp2, t), 1);
      else if (k === 2) { const run = lin(t, 1.8, 8.4); st[0].g.position.x = -0.35; st[0].set(300, omega(300) * t, Math.min(1, run)); clock.g.position.set(1.72, 0.5, 0.45); clock.g.rotation.set(-0.25, -0.18, 0); clock.g.scale.setScalar(1.25); clock.set(46 * run + 0.001); }
      else if (k === 3) { [0, 1].forEach((i) => { const x = i ? 2.35 : -2.35; st[i].g.position.x = x; st[i].set(i ? 500 : 100, omega(i ? 500 : 100) * t, 1); ds[i].position.set(x + (i ? -1.32 : 1.32), 0, 0.75); ths[i].g.position.set(x + 0.36, TOPY + 0.1, 0.05); ths[i].g.rotation.z = -0.13; ths[i].t.g.rotation.y = 0.05; }); cards.forEach((c, i) => { c.position.set(0, 2.55 - i * 0.66, 0.2); c.quaternion.copy(S.camera.quaternion); pop(c, seg(t, 1.8 + i * 2.1, 2.6 + i * 2.1)); }); }
      else if (k === 4) {
        const el = Math.max(0, t - 1) * 15; st.forEach((s, i) => { s.g.position.x = X5[i]; s.set(SPEED[i], omega(SPEED[i]) * t, Math.min(1, el / TIME[i])); });
        const a = seg(t, 8.6, 10.0), b = seg(t, 10.8, 12.2); xa.visible = a > 0.01; ya.visible = b > 0.01; xa.scale.set(Math.max(0.01, a), 1, 1); ya.scale.set(1, Math.max(0.01, b), 1); pop(lx, seg(t, 9.6, 10.4)); pop(ly, seg(t, 11.8, 12.6)); cols.forEach((c, i) => { const p = seg(t, 12.2 + 0.25 * i, 13.4 + 0.25 * i); c.visible = p > 0.01; c.scale.y = Math.max(0.01, p * GH(TIME[i])); });
      }
    };
  }
};

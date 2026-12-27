// Film "When do the marks meet again?" - Mathematics 8, topic 1.1 Factors, multiples and primes.
// A clockmaker's bench: two brass wheels (66 and 88 teeth), a hanging factor tree, prime factors on a tray. All numbers are computed.
import { THREE, V, clamp, lerp, seg, rng, real, LOOKS, mesh, cyl, std, backdrop } from "./core.js";
import { tex, write, tag, show, slab } from "./m7-1-6.js";
import { lathe, rbox } from "./lab-emag.js";
import { bars } from "./s8-3-4.js";

const TAU = Math.PI * 2, primes = (n) => { const P = []; for (let p = 2; n > 1; p++) while (n % p === 0) { P.push(p); n /= p; } return P; }, freq = (n, p) => primes(n).filter((q) => q === p).length;
const A = 88, B = 66, QA = 26, QB = 65, PR = [...new Set([...primes(A), ...primes(B)])].sort((a, b) => a - b), prod = (f) => PR.reduce((s, p) => s * p ** f(freq(A, p), freq(B, p)), 1), LCM = prod(Math.max), HCF = prod(Math.min);   // 264 and 22
const QP = [...new Set([...primes(QA), ...primes(QB)])], QL = QP.reduce((s, p) => s * p ** Math.max(freq(QA, p), freq(QB, p)), 1), QH = QP.reduce((s, p) => s * p ** Math.min(freq(QA, p), freq(QB, p)), 1);   // 130 and 13
const GOLD = "#ffd23e", ORANGE = "#c2410c", BLUE = "#1766b0";
const sup = (n) => "<sup style='font-size:.62em;line-height:0'>" + n + "</sup>";

LOOKS.m811Wheel = `float r = length(q.xy), a = atan(q.y, q.x), s = vn(vec3(r * 90., a * 1.5, 1.)), n = vn(q * 3.); hgt = .0012 * s; tint = vec3(.80 + .22 * s) * mix(vec3(1.0, .90, .78), vec3(1.04, 1.03, 1.), n);`;
LOOKS.m811Baize = `float f = vn(q * 90.), n = vn(q * 2.2), g = vn(vec3(q.x * 30., q.y, q.z * 34.)); hgt = .006 * f + .003 * g; tint = vec3(.74 + .26 * f + .12 * g) * (.88 + .2 * n);`;
LOOKS.m811Plate = `float s = vn(vec3(q.x * 2., q.y * 160., 1.)), n = vn(q * 2.); hgt = .0008 * s; tint = vec3(.8 + .2 * s) * (.85 + .25 * n);`;

/** clock wheel with n teeth, pitch radius r, axis z; tooth 0 (or gap 0) lies at angle 0. o = { gap, spokes } */
export function clockWheel(n, r, { gap = 0, spokes = 5, depth = 0.13, mark = 1 } = {}) {
  const g = new THREE.Group(), p = TAU * r / n, h = p * 0.62, s = new THREE.Shape(), at = (f, q) => [Math.cos(f) * q, Math.sin(f) * q], w = TAU / n;
  for (let i = 0; i < n; i++) { const a = w * (i + (gap ? 0.5 : 0)); [[-0.27, -h], [-0.235, -h * 0.1], [-0.20, h * 0.35], [-0.09, h * 0.86], [0.09, h * 0.86], [0.20, h * 0.35], [0.235, -h * 0.1], [0.27, -h]].forEach(([u, v], k) => { const [x, y] = at(a + u * w, r + v); if (i || k) s.lineTo(x, y); else s.moveTo(x, y); }); }
  s.closePath(); const R1 = r - h - Math.max(0.12, r * 0.09), R0 = r * 0.24, half = 0.055 * Math.sqrt(r) + 0.02;
  for (let k = 0; k < spokes; k++) { const a0 = TAU * k / spokes, a1 = TAU * (k + 1) / spokes, o = new THREE.Path(), d1 = Math.asin(half / R1), d0 = Math.asin(half / R0), P = []; for (let i = 0; i <= 14; i++) P.push(at(lerp(a0 + d1, a1 - d1, i / 14), R1)); for (let i = 0; i <= 8; i++) P.push(at(lerp(a1 - d0, a0 + d0, i / 8), R0)); P.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y))); o.closePath(); s.holes.push(o); }
  const G = new THREE.ExtrudeGeometry(s, { depth: depth - 0.02, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.01, bevelSegments: 1 }); G.translate(0, 0, -depth / 2 + 0.01); mesh(G, real("m811Wheel", "#ecc46a", { metalness: 0.62, roughness: 0.34, envMapIntensity: 1.8 }), g);
  const st = std("#aeb7bd", { metalness: 0.9, roughness: 0.28, envMapIntensity: 1.6 }), ax = mesh(lathe([[0, 0], [0.11, 0], [0.11, 0.2], [0.075, 0.23], [0.075, 0.34], [0.03, 0.38], [0, 0.385]], 32), st, g, 0, 0, -0.02); ax.rotation.x = Math.PI / 2;
  if (mark) { const m = mesh(new THREE.CircleGeometry(Math.max(0.05, p * 0.42), 28), new THREE.MeshBasicMaterial({ color: "#e8230f", toneMapped: false }), g, r - h - 0.055, 0, depth / 2 + 0.004); m.castShadow = false; g.userData.mark = m; }
  // at high speed the eye sees a ring instead of teeth
  const b = mesh(new THREE.RingGeometry(r - h, r + h * 0.8, 160), new THREE.MeshStandardMaterial({ color: "#a97b2c", metalness: 0.5, roughness: 0.5, transparent: true, opacity: 0, depthWrite: false }), g, 0, 0, depth / 2 + 0.003); b.castShadow = false; b.renderOrder = 2; g.userData.blur = (q) => { b.visible = q > 0.02; b.material.opacity = 0.8 * q; }; return g;
}
/** round brass tag with an engraved number, front towards +z, radius r; ring(p) puts the red circle of a prime number on it */
function disc(n, r) {
  const g = new THREE.Group(), e = 0.05; const b = mesh(lathe([[0, -e], [r - 0.02, -e], [r, -e + 0.02], [r, e - 0.02], [r - 0.02, e], [0, e]], 56), std("#c9983f", { metalness: 0.85, roughness: 0.35, envMapIntensity: 1.6 }), g); b.rotation.x = Math.PI / 2;
  const f = mesh(new THREE.CircleGeometry(r - 0.022, 56), new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.45, envMapIntensity: 0.9, map: tex(256, 256, (c) => { const l = c.createRadialGradient(110, 90, 10, 128, 128, 140); l.addColorStop(0, "#f7d98c"); l.addColorStop(1, "#d3a04a"); c.fillStyle = l; c.fillRect(0, 0, 256, 256); const J = rng(n * 31 + 7); for (let k = 0; k < 90; k++) { c.strokeStyle = `rgba(${J() < 0.5 ? "255,240,190" : "120,78,20"},${0.05 + 0.1 * J()})`; c.lineWidth = 1 + J(); c.beginPath(); const q = 10 + 118 * J(), a = J() * 7; c.arc(128, 128, q, a, a + 1 + 3 * J()); c.stroke(); } write(c, String(n), 128, 137, n > 9 ? 150 : 172, "rgba(255,244,205,.8)"); write(c, String(n), 127, 134, n > 9 ? 150 : 172, "#2a1a08"); }) }), g, 0, 0, e + 0.003); f.castShadow = false;
  const t = mesh(new THREE.TorusGeometry(r - 0.025, 0.038, 12, 56), std("#d8260f", { roughness: 0.3, emissive: "#a01000", emissiveIntensity: 0.35 }), g, 0, 0, e); g.userData.ring = (p) => { t.visible = p > 0.01; t.scale.set(lerp(1.5, 1, p), lerp(1.5, 1, p), Math.max(0.05, p)); }; t.visible = false; return g;
}
const DR = 0.36, WL = 0.2, ST = 0.17;
/** part of the hanging tree: spec = [number, halfWidth, left, right]; returns { g, open(p, sway), kids } with the hook at y = 0 */
function branch(spec, wire, brass) {
  const [n, w, l, r] = spec, g = new THREE.Group(); bars([[V(0, 0, 0), V(0, -WL, 0)]], 0.013, wire, g, 8); const d = disc(n, DR); g.add(d); d.position.y = -WL - DR; const o = { g, d, n, kids: [], open: () => {} };
  if (w) {
    const y = -WL - 2 * DR - ST, arm = new THREE.Group(); g.add(arm); bars([[V(0, -WL - 2 * DR, 0), V(0, y, 0)]], 0.013, wire, arm, 8); const bm = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1, 0, 0), V(-0.5, 0.07, 0), V(0, 0.09, 0), V(0.5, 0.07, 0), V(1, 0, 0)]), 40, 0.02, 10), brass, arm, 0, y - 0.09, 0);
    const x = tag("×", "#ffe9b0", 0.56, { bg: "" }); arm.add(x); x.position.set(0, y - 0.36, 0.05); o.kids = [branch(l, wire, brass), branch(r, wire, brass)]; o.kids.forEach((k) => arm.add(k.g));
    o.open = (p, sway) => { arm.visible = p > 0.01; bm.scale.set(Math.max(0.01, w * p), 1, 1); arm.rotation.z = sway; o.kids.forEach((k, i) => { k.g.position.set((i ? w : -w) * p, y - 0.09, 0); k.g.scale.setScalar(Math.max(0.01, p)); k.g.rotation.z = -sway * 1.3; }); show(x, clamp(p * 2 - 1)); };
  } return o;
}

export default {
  id: "m8-1-1", book: "8", sec: "1.1", poster: 1, title: { en: "When do the marks meet again?", vi: "Bao giờ hai dấu đỏ lại gặp nhau? Thừa số nguyên tố, ƯCLN và BCNN" },
  scenes: [
    { name: "Question", dur: 8.5, en: "The gears have 66 and 88 teeth. When will the red marks meet again?", vi: "Hai bánh răng đồng hồ có 66 răng và 88 răng. Hai dấu đỏ đang chạm nhau. Qua bao nhiêu răng thì chúng lại gặp nhau?", caps: [[0.8, 8.5, "The red marks meet <b>now</b>. After how many teeth again?"]],
      cam: [[0, [-3.4, 0.7, 5.2], [-0.9, 0.1, 0]], [2.4, [-2.6, 0.7, 5.8], [-0.7, 0.05, 0]], [6.4, [-0.6, 0.5, 9.6], [0, 0.08, 0]], [8.5, [-0.4, 0.5, 9.6], [0, 0.08, 0]]] },
    { name: "Factor tree", dur: 17, flow: true, en: "Split 88 into 8 times 11. When a number is prime, circle it and stop. If not, split it again. The small index 3 means three twos multiplied together.", vi: "Cây thừa số (factor tree): tách 88 = 8 × 11. Số nguyên tố thì khoanh tròn và dừng; số khác thì tách tiếp. 88 = 2 × 2 × 2 × 11 = 2³ × 11, số 3 nhỏ là số mũ (index).", caps: [[0.8, 4.8, "A <b>factor tree</b>: 88 = 8 × 11"], [5.2, 9.8, "<b class='hi'>Prime</b>? Circle it. Not prime? Split again."], [10.2, 13, "88 = " + primes(A).join(" × ") + ": its <b>prime factors</b>"], [13.2, 17, "88 = 2" + sup(freq(A, 2)) + " × 11. The small 3 is an <b>index</b>."]],
      cam: [[0, [-1.4, 1.3, 5.6], [0, 1.45, 0]], [3.2, [-0.6, 0.6, 7.6], [-0.1, 0.8, 0]], [8.4, [-0.2, 0.2, 8.9], [-0.35, 0.06, 0]], [17, [0.4, 0.2, 8.8], [-0.35, 0.06, 0]]] },
    { name: "LCM", dur: 14.5, flow: true, en: "For each prime, take the larger number of times it appears: three twos, one 3 and one 11. Multiply them, and you get 264.", vi: "BCNN (LCM): với mỗi số nguyên tố, lấy số lần xuất hiện nhiều hơn: ba số 2, một số 3, một số 11. Tích là 264.", caps: [[0.8, 4.4, "Write both as products of <b>prime factors</b>."], [4.8, 9.8, "LCM: the <b>larger</b> frequency of each prime"], [10.2, 14.5, "<b>Lowest common multiple</b> (LCM) = 2" + sup(3) + " × 3 × 11 = <b class='big'>" + LCM + "</b>"]],
      cam: [[0, [-2.0, 5.0, 5.4], [-0.3, 0, -0.5]], [4.4, [0.3, 6.5, 5.3], [0.38, 0, -0.08]], [14.5, [0.5, 6.5, 5.3], [0.38, 0, -0.08]]] },
    { name: "HCF", dur: 10.5, flow: true, en: "This time, take the smaller number of times: one 2 and one 11. There is no 3. That makes 22.", vi: "ƯCLN (HCF): với mỗi số nguyên tố, lấy số lần xuất hiện ít hơn: một số 2, không có số 3, một số 11. Tích là 22.", caps: [[0.8, 5.8, "HCF: the <b>smaller</b> frequency of each prime"], [6.2, 10.5, "<b>Highest common factor</b> (HCF) = 2 × 11 = <b class='big'>" + HCF + "</b>"]],
      cam: [[0, [0.5, 6.5, 5.3], [0.38, 0, -0.08]], [10.5, [0.1, 6.5, 5.3], [0.38, 0, -0.08]]] },
    { name: "Wheels", dur: 13.5, flow: true, en: "The small wheel turns 4 times and the big wheel turns 3 times. Both are 264 teeth: the lowest common multiple.", vi: "Bánh 66 răng quay 4 vòng, bánh 88 răng quay 3 vòng: đều là 264 răng. Đó chính là BCNN của 66 và 88.", caps: [[0.8, 9.4, "Count the teeth that <b>pass</b>."], [9.8, 13.5, "The marks meet after the <b>LCM</b>: <b class='big'>" + LCM + "</b> teeth"]],
      cam: [[0, [0.6, 0.5, 9.8], [0, 0.26, 0]], [13.5, [-0.4, 0.5, 9.7], [0, 0.26, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "With 26 and 65 teeth, do the marks meet after 13 or 130?", ans: "Right! They meet after 130 teeth.", vi: "Hai bánh răng 26 và 65 răng. Hai dấu đỏ gặp lại nhau sau 13 răng hay 130 răng?", caps: [[0.8, 10, "When do the marks meet: after <b>13</b> or <b>130</b> teeth?"], [10.5, 14, "<b>LCM</b> = " + QP.sort((a, b) => a - b).join(" × ") + " = <b class='big'>" + QL + "</b> teeth"]],
      cam: [[0, [-1.5, 0.5, 9.0], [0, 0.0, 0]], [10, [0.8, 0.5, 9.0], [0, 0.0, 0]], [10.01, [0.6, 0.4, 9.0], [0, 0.0, 0]], [14, [-0.2, 0.4, 8.9], [0, 0.0, 0]]] }
  ],
  async build(S) {
    const { scene } = S, J = rng(19), brass = std("#c9983f", { metalness: 0.85, roughness: 0.32, envMapIntensity: 1.7 }), steel = std("#c2c9ce", { metalness: 0.9, roughness: 0.25, envMapIntensity: 1.6 });
    // ------------------------------------------------ background: a workshop wall with clocks, out of focus
    const wall = backdrop((g) => { const l = g.createLinearGradient(0, 0, 960, 540); l.addColorStop(0, "#6a4a34"); l.addColorStop(0.6, "#3d2a20"); l.addColorStop(1, "#1f1613"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(9px)"; g.fillStyle = "#ffe2a8"; g.fillRect(36, 40, 150, 230); g.fillStyle = "#5a3d28"; g.fillRect(106, 36, 9, 240); g.fillRect(30, 150, 160, 9); for (const [x, y, r, c] of [[300, 120, 62, "#e9dfc6"], [470, 80, 40, "#d8c79c"], [610, 150, 74, "#efe7d2"], [800, 100, 52, "#dccfa9"], [900, 260, 44, "#cdbb8c"], [390, 270, 38, "#e3d6b4"]]) { g.fillStyle = "#7d4b27"; g.beginPath(); g.arc(x, y, r + 11, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = "#221812"; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - r * 0.4, y - r * 0.35); g.moveTo(x, y); g.lineTo(x + r * 0.45, y - r * 0.5); g.stroke(); } g.fillStyle = "#8a5b34"; g.fillRect(0, 350, 960, 26); g.fillStyle = "#4e3322"; g.fillRect(0, 376, 960, 170); });
    // ------------------------------------------------ the two wheels on their plate
    const mount = (nl, nr, k) => {
      const g = new THREE.Group(); scene.add(g); const rl = nl * k, rr = nr * k, c = rl - (rl + rr), xl = c, xr = c + rl + rr, W = 2 * (rl + rr) + 0.9, H = 2 * Math.max(rl, rr) + 0.7; mesh(rbox(W, H, 0.12, 0.22), real("m811Plate", "#34474c", { metalness: 0.5, roughness: 0.5 }), g, 0, 0, -0.34);
      for (const x of [-1, 1]) for (const y of [-1, 1]) { const b = new THREE.Group(); g.add(b); b.position.set(x * (W / 2 - 0.26), y * (H / 2 - 0.26), -0.27); mesh(lathe([[0, 0], [0.12, 0], [0.12, 0.05], [0.09, 0.08], [0, 0.085]], 28), brass, b).rotation.x = Math.PI / 2; const s = mesh(new THREE.BoxGeometry(0.17, 0.026, 0.012), std("#2c2013"), b, 0, 0, 0.084); s.rotation.z = J() * 3; s.castShadow = false; }
      const L = clockWheel(nl, rl), R = clockWheel(nr, rr, { gap: 1 }), ph = Math.PI; L.position.x = xl; R.position.x = xr; g.add(L, R); const T = [tag(nl + " teeth", "#ffffff", 0.42, { bg: ORANGE }), tag(nr + " teeth", "#ffffff", 0.42, { bg: BLUE })]; g.add(...T); T[0].position.set(xl, -rl * 0.52, 0.5); T[1].position.set(xr, -rr * 0.52, 0.5);
      /** n = number of teeth that have passed; v = teeth for each second */
      return { g, L, R, T, xl, xr, rl, rr, at(n, v) { L.rotation.z = TAU * n / nl; R.rotation.z = ph - TAU * n / nr; const b = clamp((v - 9) / 12); L.userData.blur(b); R.userData.blur(b); } };
    };
    const M = mount(B, A, 3.5 / (A + B)), Q = mount(QA, QB, 2.72 / (QA + QB));
    const cv = document.createElement("canvas"); cv.width = 620; cv.height = 160; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; const cnt = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); cnt.renderOrder = 32; scene.add(cnt); let last = null;
    const say = (n) => { if (n === last) return; last = n; const g = cv.getContext("2d"); g.clearRect(0, 0, 620, 160); g.fillStyle = "rgba(255,253,245,.97)"; g.beginPath(); g.roundRect(6, 6, 608, 148, 56); g.fill(); write(g, n + " teeth", 310, 86, 104, "#17222d"); ct.needsUpdate = true; };
    const turns = (n, bg, word = " turns") => Array.from({ length: n }, (_, i) => { const t = tag(i + 1 + (i ? word : " turn"), "#ffffff", 0.44, { bg }); scene.add(t); return t; }), tu = [[turns(LCM / B, ORANGE), M.xl], [turns(LCM / A, BLUE), M.xr]], tq = [[turns(QL / QA, ORANGE), Q.xl], [turns(QL / QB, BLUE), Q.xr]];
    const plate = [[QA, Q.xl, ORANGE], [QB, Q.xr, BLUE]].map(([n, x, c]) => { const t = tag(n + " = " + primes(n).join(" × "), c, 0.46); scene.add(t); t.position.set(x + (n === QA ? -0.05 : 0.1), n === QA ? -1.12 : 0, 0.6); return t; });

    // ------------------------------------------------ the hanging factor tree of 88
    const F = new THREE.Group(); scene.add(F); F.position.y = 2.36; bars([[V(0, 1.6, 0), V(0, 0, 0)]], 0.013, steel, F, 8); const root = branch([A, 1.15, [8, 0.78, [2], [4, 0.62, [2], [2]]], [11]], steel, brass); F.add(root.g); const n8 = root.kids[0], n11 = root.kids[1], n4 = n8.kids[1], leaf = [[n11, 3.4], [n8.kids[0], 6.9], [n4.kids[0], 8.8], [n4.kids[1], 9.1]];

    // ------------------------------------------------ the tray with prime factors
    const D = new THREE.Group(); scene.add(D); mesh(slab(9.4, 0.1, 6.2, 0.02), real("m811Baize", "#17473a", { roughness: 1 }), D, 0.3, -0.1, -0.1); const wd = real("wood", "#7a4526", { roughness: 0.4, clearcoat: 0.4 }); for (const s of [-1, 1]) { mesh(slab(9.9, 0.34, 0.26, 0.04), wd, D, 0.3, -0.12, -0.1 + s * 3.2); const o = mesh(slab(6.2, 0.34, 0.26, 0.04), wd, D, 0.3 + s * 4.82, -0.12, -0.1); o.rotation.y = Math.PI / 2; } { const o = mesh(new THREE.PlaneGeometry(60, 40), real("wood", "#5a3a26", { roughness: 0.7 }), D, 0, 0, 0); o.geometry.rotateX(-Math.PI / 2); o.position.y = -0.14; }
    const XS = { 2: [-1.35, -0.55, 0.25], 3: [1.25], 11: [2.25] }, ZR = [-1.45, -0.42, 1.02], LX = -2.75, ringM = new THREE.MeshBasicMaterial({ color: "#d9efe0", transparent: true, opacity: 0.32, depthWrite: false }), flat = (o, x, y, z) => { D.add(o); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); return o; }, Y = 0.055;
    ZR.forEach((z) => PR.forEach((p) => XS[p].forEach((x) => { flat(new THREE.Mesh(new THREE.RingGeometry(DR + 0.02, DR + 0.045, 48), ringM), x, 0.004, z); })));
    const put = (z, f) => PR.flatMap((p) => Array.from({ length: f(p) }, (_, i) => { const o = disc(p, DR); o.userData.ring(1); flat(o, XS[p][i], Y, z); return { o, p, i, x: XS[p][i], z }; }));
    const rows = [A, B].map((n, r) => { const o = disc(n, DR + 0.06); flat(o, LX, Y, ZR[r]); return { big: o, d: put(ZR[r], (p) => freq(n, p)) }; }), eq = ZR.map((z) => { const t = tag("=", "#eafff2", 0.5, { bg: "" }); D.add(t); t.position.set(-2.03, 0.1, z); return t; });
    /** result row: from which row each disc comes */
    const res = [Math.max, Math.min].map((f) => { const L = put(ZR[2], (p) => f(freq(A, p), freq(B, p))); L.forEach((e, k) => { e.k = k; e.from = f(1, 2) === 2 ? (freq(A, e.p) >= freq(B, e.p) ? 0 : 1) : (freq(A, e.p) <= freq(B, e.p) ? 0 : 1); }); return L; });
    const glowR = [Math.max, Math.min].map((f, k) => res[k].map((e) => { const o = flat(new THREE.Mesh(new THREE.RingGeometry(DR + 0.01, DR + 0.09, 56), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, toneMapped: false, depthWrite: false })), e.x, 0.012, ZR[e.from]); void f; return o; }));
    const rt = [tag("LCM", "#3a2a00", 0.56, { bg: GOLD }), tag("HCF", "#3a2a00", 0.56, { bg: GOLD })], rv = [tag("= " + LCM, "#ffe38a", 0.66, { bg: "" }), tag("= " + HCF, "#ffe38a", 0.66, { bg: "" })]; rt.forEach((t) => { D.add(t); t.position.set(LX, 0.1, ZR[2]); }); rv.forEach((t) => { D.add(t); t.position.set(3.4, 0.1, ZR[2]); });

    const damp = (t, t0, a) => (t > t0 ? a * Math.exp(-(t - t0) * 0.9) * Math.sin((t - t0) * 4.2) : 0), shadow = (f) => { const c = S.key.shadow.camera; if (c.right !== f) { Object.assign(c, { left: -f, right: f, top: f, bottom: -f, near: 1, far: 40 }); c.updateProjectionMatrix(); } };
    return function frame(k, t) {
      M.g.visible = k === 0 || k === 4; Q.g.visible = k === 5; F.visible = k === 1; D.visible = k === 2 || k === 3; scene.background = wall; shadow(5.6); cnt.visible = false; tu.concat(tq).forEach(([L]) => L.forEach((o) => show(o, 0))); plate.forEach((o) => show(o, 0));
      S.key.color.set("#fff0d6"); S.key.intensity = k === 1 ? 2.2 : 2.6; S.key.position.set(k === 1 ? 4 : -5, k === 2 || k === 3 ? 11 : 6, k === 2 || k === 3 ? 4 : 9); S.hemi.intensity = 0.8; S.rim.intensity = k === 1 ? 2.0 : 1.0; S.fill.intensity = 0.7; scene.environmentIntensity = 0.85;
      if (k === 0) { const a = 3.0, n = t < a ? 0 : 0.5 * 5.2 * (t - a) * Math.min(1, (t - a) / 1.2) + (t - a > 1.2 ? 0.5 * 5.2 * (t - a - 1.2) : 0), v = 6; M.at(n, v); M.T.forEach((o, i) => show(o, seg(t, 5.2 + i * 0.5, 5.8 + i * 0.5))); }
      else if (k === 4) {
        const n = LCM * seg(t, 1.2, 9.4) * 1, dn = LCM * (seg(t + 0.02, 1.2, 9.4) - seg(t - 0.02, 1.2, 9.4)) / 0.04; M.at(n, dn); M.T.forEach((o) => show(o, 1 - seg(t, 1.0, 1.5))); cnt.visible = true; say(Math.floor(n + 1e-6)); cnt.scale.set(0.52 * 620 / 160, 0.52, 1); cnt.position.set(-0.5, 2.0, 0.7);
        tu.forEach(([L, x], i) => { const f = Math.floor(n / (i ? A : B) + 1e-6); L.forEach((o, j) => { show(o, j + 1 === f ? 1 : 0); o.position.set(x, 0, 0.6); }); });
      } else if (k === 5) {
        const an = t >= 10, u = (x) => QL * seg(x, 10.4, 13.0), n = an ? u(t) : 0; Q.at(n, an ? (u(t + 0.02) - u(t - 0.02)) / 0.04 : 0); Q.T.forEach((o) => show(o, 0)); plate.forEach((o, i) => { show(o, an ? 1 : seg(t, 0.6 + i * 0.5, 1.2 + i * 0.5)); }); tq.forEach(([L, x]) => { const o = L[L.length - 1]; show(o, seg(t, 12.7, 13.2)); o.position.set(x, x < 0 ? 0 : -0.8, 0.6); });
      } else if (k === 1) {
        root.open(seg(t, 0.9, 2.5), damp(t, 1.6, 0.05)); n8.open(seg(t, 5.3, 6.5), damp(t, 5.9, 0.06)); n4.open(seg(t, 7.4, 8.4), damp(t, 7.9, 0.06)); leaf.forEach(([o, a]) => o.d.userData.ring(seg(t, a, a + 0.55))); F.rotation.y = 0.07 * Math.sin(t * 0.7);
        const hot = seg(t, 10.2, 10.8) * (1 - seg(t, 16.4, 17)); leaf.forEach(([o], i) => o.d.scale.setScalar(1 + 0.1 * hot * Math.max(0, Math.sin((t - 10.2 - i * 0.45) * 2.4)) * (t < 13 ? 1 : 0)));
      } else {
        const m = k - 2; rows.forEach((r, i) => { const p = m ? 1 : seg(t, 0.4 + i * 1.6, 1.1 + i * 1.6); r.big.visible = p > 0.01; r.big.position.y = Y + 1.6 * (1 - p); show(eq[i], p); r.d.forEach((e, j) => { const q = m ? 1 : seg(t, 1.0 + i * 1.6 + j * 0.2, 1.7 + i * 1.6 + j * 0.2); e.o.visible = q > 0.01; e.o.position.y = Y + 1.6 * (1 - q); }); });
        res.forEach((L, h) => L.forEach((e) => { const s = (h ? 1.4 : 5.2) + e.k * (h ? 1.1 : 0.75), p = h === m ? seg(t, s + 0.6, s + 1.7) : 0, g = h === m ? seg(t, s, s + 0.4) : 0, o = glowR[h][e.k]; o.visible = g > 0.01; o.material.opacity = g; e.o.visible = p > 0.01; e.o.position.set(e.x, Y + 0.11 * (p < 1 ? 1 : 0) + 0.7 * Math.sin(Math.PI * p), lerp(ZR[e.from], ZR[2], p)); }));
        rt.forEach((o, h) => show(o, h === m ? seg(t, m ? 0.9 : 4.8, m ? 1.4 : 5.3) : 0)); show(eq[2], seg(t, m ? 0.9 : 4.8, m ? 1.4 : 5.3)); rv.forEach((o, h) => show(o, h === m ? seg(t, m ? 6.2 : 10.2, m ? 6.8 : 10.8) : 0));
      }
    };
  }
};

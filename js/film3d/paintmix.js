// Film "Simplifying ratios" - Mathematics 7, section 12.1 (paintmix): tins of blue and yellow paint, and orange squash.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, studio, bench, beaker, vessel, LOOKS } from "./core.js";

LOOKS.pmPlaster = `float n = fbm(q * 2.), f = vn(q * 40.); hgt = .008 * n + .002 * f; tint = vec3(.93 + .1 * n);`;
LOOKS.pmHair = `float s = vn(vec3(q.x * 70., q.y * 3., q.z * 70.)); hgt = .02 * s; tint = vec3(.6 + .6 * s);`;
LOOKS.pmPeel = `vec2 c = cells(q * 26.); float p = smoothstep(.0, .5, c.x), n = fbm(q * 4.); hgt = .010 * p; tint = mix(vec3(.86, .74, .6), vec3(1.05, 1.02, 1.), p) * (.82 + .36 * n);`;
const FONT = "'Segoe UI', Arial, sans-serif", LP = (a) => a.map((p) => new THREE.Vector2(...p)), BLUE = "#1a55c8", YEL = "#f6c414", G23 = "#2f9440", G13 = "#93bf2a", TR = 0.42, TH = 0.98;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const paint = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 });
function label(text, h, color = "#23303c", bg = "#fdf8ea") {
  const m0 = document.createElement("canvas").getContext("2d"); m0.font = "800 140px " + FONT; const w = Math.ceil(m0.measureText(text).width) + 90, t = canvasTex(w, 200, (g) => { g.fillStyle = bg; g.beginPath(); g.roundRect(3, 3, w - 6, 194, 34); g.fill(); g.font = "800 140px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(text, w / 2, 107); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / 200, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8 })); m.receiveShadow = true; return m;
}

// ------------------------------------------------------------------ workshop: tins, buckets, board with brush strokes
function buildShop(scene) {
  const T = { g: new THREE.Group(), blue: [], yellow: [], sw: [] }, g = T.g; scene.add(g); g.add(bench(30, 14, "#8f6a48"));
  const steel = std("#d3d9dd", { metalness: 0.75, roughness: 0.28 }), inner = std("#9aa2a7", { metalness: 0.6, roughness: 0.45, side: THREE.DoubleSide });
  const body = new THREE.LatheGeometry(LP([[0.001, 0.02], [TR - 0.03, 0.02], [TR, 0], [TR + 0.015, 0.03], [TR, 0.06], [TR, TH - 0.06], [TR + 0.018, TH - 0.03], [TR + 0.012, TH], [TR - 0.04, TH], [TR - 0.05, TH - 0.03], [TR - 0.03, TH - 0.05]]), 48), wall = new THREE.CylinderGeometry(TR - 0.025, TR - 0.025, TH - 0.08, 40, 1, true), band = new THREE.CylinderGeometry(TR + 0.006, TR + 0.006, TH * 0.62, 48, 1, true), top = new THREE.CircleGeometry(TR - 0.03, 40); top.rotateX(-Math.PI / 2); const bail = new THREE.TorusGeometry(TR + 0.03, 0.013, 8, 40, Math.PI), drip = new THREE.CapsuleGeometry(0.032, 1, 6, 12); drip.translate(0, -0.5, 0);
  const mk = (id, c, n) => { const pm = paint(c), lb = canvasTex(1024, 200, (x) => { x.fillStyle = "#f7f4ea"; x.fillRect(0, 0, 1024, 200); x.fillStyle = c; x.fillRect(0, 26, 1024, 148); x.fillStyle = "#ffffff"; for (const u of [170, 512, 854]) { x.beginPath(); x.moveTo(u, 40); x.bezierCurveTo(u + 16, 72, u + 48, 96, u + 46, 122); x.arc(u, 122, 46, 0, Math.PI); x.bezierCurveTo(u - 48, 96, u - 16, 72, u, 40); x.fill(); } }), lm = new THREE.MeshPhysicalMaterial({ map: lb, roughness: 0.4, clearcoat: 0.4 });
    for (let k = 0; k < n; k++) { const o = new THREE.Group(); g.add(o); mesh(body, steel, o); const w = mesh(wall, inner, o, 0, TH / 2, 0); w.castShadow = false; const b = mesh(band, lm, o, 0, TH * 0.48, 0); b.rotation.y = -Math.PI / 2 + 0.5 * Math.sin(k * 5); const s = mesh(top, pm, o, 0, TH - 0.1, 0); s.castShadow = false; const h = mesh(bail, steel, o, 0, TH - 0.14, 0); h.rotation.x = Math.PI - 0.42; [[0.5, 0.22], [0.72, 0.36], [0.95, 0.14]].forEach(([a, L]) => { const d = mesh(drip, pm, o, (TR + 0.012) * Math.sin(a + k), TH - 0.01, (TR + 0.012) * Math.cos(a + k)); d.scale.set(1, L, 0.6); d.castShadow = false; }); o.userData.s = s; T[id].push(o); } };
  mk("blue", BLUE, 6); mk("yellow", YEL, 9);
  /** level 0..1 of the paint in the tin */
  T.tin = (id, k, px, pz, y = 0, tilt = 0, lev = 1) => { const o = T[id][k]; o.visible = true; o.position.set(px, y, pz); o.rotation.set(0, 0, tilt); o.userData.s.position.y = lerp(0.05, TH - 0.1, lev); };
  // white plastic buckets with a paint surface that shows blue and yellow streaks until they are mixed
  const plastic = new THREE.MeshPhysicalMaterial({ color: "#eef0ef", roughness: 0.42, clearcoat: 0.3, side: THREE.DoubleSide });
  T.bucket = (r, h) => { const o = new THREE.Group(); g.add(o); mesh(new THREE.LatheGeometry(LP([[0.001, 0.03], [r * 0.8, 0.03], [r * 0.8, 0], [r * 0.84, 0], [r, h - 0.22], [r + 0.05, h - 0.22], [r + 0.05, h - 0.16], [r, h - 0.16], [r + 0.02, h - 0.02], [r + 0.045, h], [r - 0.02, h], [r - 0.03, h - 0.05], [r * 0.8, 0.06], [0.001, 0.06]]), 72), plastic, o); const hd = mesh(new THREE.TorusGeometry(r + 0.05, 0.018, 8, 60, Math.PI), steel, o, 0, h - 0.19, 0); hd.rotation.x = Math.PI - 0.5;
    const N = 200, cv = document.createElement("canvas"); cv.width = cv.height = N; const cx = cv.getContext("2d"), im = cx.createImageData(N, N), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const cg = new THREE.CircleGeometry(1, 64); cg.rotateX(-Math.PI / 2); const s = mesh(cg, new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06 }), o); s.castShadow = false; let last = "";
    const hex = (c) => { const v = parseInt(c.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255]; }, B = hex(BLUE), Y = hex(YEL);
    /** level = height of the paint; mix 0..1; blueShare 0..1 of the paint is blue; turn = angle of the stirring */
    o.userData.set = (level, mix, blueShare, green, turn) => { s.visible = level > 0.07; const q = lerp(r * 0.8, r - 0.03, clamp((level - 0.06) / (h - 0.1))) - 0.004; s.scale.set(q, 1, q); s.position.y = level; const key = [mix.toFixed(3), blueShare.toFixed(3), green, turn.toFixed(2)].join(); if (key === last || !s.visible) return; last = key; const G = hex(green), D = im.data;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i / N - 0.5) * 2, y = (j / N - 0.5) * 2, rr = Math.hypot(x, y), a = Math.atan2(y, x), w = 0.5 + 0.5 * Math.sin(2 * a + turn * (2.2 - rr * 1.6) + rr * 3) , th = 1 - blueShare, e = smooth(th - 0.22 - 0.2 * mix, th + 0.22 + 0.2 * mix, w * 0.86 + 0.07), m = clamp(mix * 1.15 - 0.15 * Math.sin(rr * 9 + a * 3) * (1 - mix)), n = (j * N + i) * 4; for (let c = 0; c < 3; c++) D[n + c] = lerp(lerp(Y[c], B[c], blueShare > 0.98 ? 1 : blueShare < 0.02 ? 0 : e), G[c], m); D[n + 3] = 255; } cx.putImageData(im, 0, 0); tx.needsUpdate = true; };
    return o; };
  T.b1 = T.bucket(0.98, 1.3); T.b2 = T.bucket(1.3, 1.45);
  T.stream = { blue: mesh(cyl(0.06, 0.045, 1, 18), paint(BLUE), g), yellow: mesh(cyl(0.06, 0.045, 1, 18), paint(YEL), g) }; const wood = real("wood", "#d6ac74", { roughness: 0.7 }); T.stick = mesh(new THREE.BoxGeometry(0.16, 3.0, 0.05), wood, g);
  // white board with brush strokes and paper tags
  T.board = new THREE.Group(); g.add(T.board); T.board.position.set(0, 0, -2.5); T.board.rotation.x = -0.1; mesh(new THREE.BoxGeometry(6.0, 3.3, 0.12), real("pmPlaster", "#f4f2ec", { roughness: 0.9 }), T.board, 0, 1.68, 0); for (const [w, h, x, y] of [[6.2, 0.14, 0, 0.08], [6.2, 0.14, 0, 3.32], [0.14, 3.3, -3.03, 1.7], [0.14, 3.3, 3.03, 1.7]]) mesh(new THREE.BoxGeometry(w, h, 0.2), real("wood", "#a97a4a"), T.board, x, y, 0);
  const R = rng(31), stroke = canvasTex(1024, 512, (c) => { for (let row = 0; row < 3; row++) for (let k = 0; k < 90; k++) { const y = 30 + row * 150 + k * 1.72, a = 20 + R() * 46 + (row % 2) * 16, b = 1004 - R() * 60 - (row === 1 ? 0 : 24), l = 214 + R() * 41 | 0; c.strokeStyle = `rgb(${l},${l},${l})`; c.lineWidth = 3.4; c.lineCap = "round"; c.beginPath(); c.moveTo(a, y); c.bezierCurveTo(350, y + 4, 650, y - 4, b, y + R() * 3); c.stroke(); } });
  for (let k = 0; k < 2; k++) { const gm = new THREE.PlaneGeometry(2.45, 1.5); gm.translate(1.225, 0, 0); const m = mesh(gm, new THREE.MeshPhysicalMaterial({ map: stroke, transparent: true, roughness: 0.3, clearcoat: 0.6, alphaTest: 0.2 }), T.board, 0, 2.2, 0.07); m.castShadow = false; T.sw.push(m); }
  T.tags = { a: label("2 : 3", 0.52), b: label("4 : 6", 0.52), c: label("1 : 3", 0.52) }; for (const [k, x] of [["a", -1.45], ["b", 1.45], ["c", 1.45]]) { T.tags[k].position.set(x, 1.02, 0.08); T.board.add(T.tags[k]); }
  T.brush = new THREE.Group(); g.add(T.brush); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.001, 1.9], [0.07, 1.85], [0.06, 1.5], [0.085, 1.0], [0.13, 0.75], [0.1, 0.62]].reverse())).getPoints(40), 28), new THREE.MeshPhysicalMaterial({ color: "#b8241d", roughness: 0.3, clearcoat: 0.8 }), T.brush).scale.z = 0.6; mesh(new THREE.BoxGeometry(0.42, 0.26, 0.17), steel, T.brush, 0, 0.55, 0); T.hair = mesh(new THREE.BoxGeometry(0.4, 0.46, 0.14, 1, 4, 1), real("pmHair", "#caa56a", { roughness: 0.9 }), T.brush, 0, 0.23, 0); T.wet = mesh(new THREE.BoxGeometry(0.41, 0.2, 0.15), paint(G23), T.brush, 0, 0.1, 0);
  /** stroke k drawn from its left edge, p 0..1, with the brush at its end */
  T.swatch = (k, color, x, p, brush = true) => { const m = T.sw[k]; m.visible = p > 0.005; m.material.color.set(color); m.position.x = x; m.scale.x = Math.max(0.01, p); if (brush && p > 0.005 && p < 0.995) { T.brush.visible = true; T.wet.material.color.set(color); T.brush.position.set(x + 2.45 * p, 2.15 + 0.55 * Math.sin(p * 14), -2.45); T.brush.rotation.set(0.75, 0, -0.55); } };
  T.reset = () => { T.blue.concat(T.yellow).forEach((o) => { o.visible = false; }); T.b1.visible = T.b2.visible = T.stick.visible = T.stream.blue.visible = T.stream.yellow.visible = T.brush.visible = false; T.sw.forEach((o) => { o.visible = false; }); Object.values(T.tags).forEach((o) => { o.visible = false; }); T.board.visible = true; };
  /** rows: sets of 2 blue + 3 yellow side by side; gap 0..1 opens the spaces between the sets */
  T.sets = (n, gap, zb, zy) => { const s = 0.96, w = 3 * s; for (let i = 0; i < n; i++) { const cx = (i - (n - 1) / 2) * (w + 0.75 * gap); for (let k = 0; k < 2; k++) { const line = ((i * 2 + k) - (n * 2 - 1) / 2) * s, set = cx + (k - 0.5) * s; T.tin("blue", i * 2 + k, lerp(line, set, gap), zb); } for (let k = 0; k < 3; k++) T.tin("yellow", i * 3 + k, cx + (k - 1) * s, zy); } };
  return T;
}

// ------------------------------------------------------------------ orange squash: a glass with 5 equal parts and a jug with 15
function buildSquash(scene) {
  const K = { g: new THREE.Group() }, g = K.g; scene.add(g); g.add(bench(26, 12, "#a87a4e")); const ink = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const make = (r, h, x, part, n) => { const v = beaker(r, h); v.g.position.set(x, 0.05, 0); g.add(v.g); for (let k = 1; k <= n; k++) { const a = mesh(new THREE.TorusGeometry(r + 0.04, 0.012, 6, 40, k === n || k === 1 ? 1.1 : 0.62), ink, v.g, 0, k * part, 0); a.rotation.x = Math.PI / 2; a.rotation.z = Math.PI / 2 - 0.5; a.castShadow = false; a.renderOrder = 7; } v.part = part; v.n = n; return v; };
  K.a = make(0.72, 2.35, -2.0, 0.42, 5); K.b = make(1.06, 3.5, 1.55, 0.21, 15); const hd = mesh(new THREE.TorusGeometry(0.82, 0.1, 14, 50, Math.PI), K.a.glass.material, K.b.g, 1.06, 1.9, 0); hd.rotation.z = -Math.PI / 2; hd.scale.y = 0.75; hd.castShadow = false; hd.renderOrder = 6;
  const pour = (c, o) => { const m = mesh(cyl(0.05, 0.04, 1, 16), new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.05, clearcoat: 1 }), g); m.renderOrder = 4; m.castShadow = false; return m; }; K.p1 = pour("#f26a00", 0.95); K.p2 = pour("#d9f0fa", 0.55);
  const om = real("pmPeel", "#f08a17", { roughness: 0.42, clearcoat: 0.35 }); for (const [x, z, r] of [[-4.2, -0.9, 0.62], [-3.75, 0.55, 0.58]]) { const o = mesh(sphere(r, 48, 32), om, g, x, r, z); o.scale.y = 0.95; mesh(cyl(0.05, 0.07, 0.05, 5), std("#6e7f35"), g, x + 0.05, r * 1.95, z); }
  const cut = canvasTex(512, 512, (c) => { c.fillStyle = "#f08a17"; c.fillRect(0, 0, 512, 512); c.fillStyle = "#fff3d6"; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.fill(); for (let k = 0; k < 10; k++) { const a = k * 0.6283; c.fillStyle = "#ffa21f"; c.beginPath(); c.moveTo(256 + 22 * Math.cos(a + 0.314), 256 + 22 * Math.sin(a + 0.314)); c.arc(256, 256, 214, a + 0.05, a + 0.578); c.fill(); } }), half = new THREE.Group(); g.add(half); half.position.set(4.0, 0.56, 0.6); half.rotation.set(0.95, -0.35, 0); mesh(new THREE.SphereGeometry(0.62, 44, 20, 0, 7, Math.PI / 2, Math.PI / 2), om, half); const cf = mesh(new THREE.CircleGeometry(0.62, 48), new THREE.MeshPhysicalMaterial({ map: cut, color: "#b9b3a8", roughness: 0.6 }), half); cf.rotation.x = -Math.PI / 2;
  const deep = new THREE.Color("#f26200"), pale = new THREE.Color("#ff8f14"), C = new THREE.Color();
  K.fill = (v, sq, wa, t) => { const parts = sq + wa, conc = parts ? sq / parts : 1; C.copy(pale).lerp(deep, clamp((conc - 0.2) / 0.8)); v.fill(Math.max(0.0001, parts * v.part), C, lerp(0.9, 0.96, clamp((conc - 0.2) / 0.8))); };
  K.stream = (m, v, on) => { m.visible = on > 0.02; const y0 = v.part * v.n * (v === K.a ? 0.35 : 0.35), top = 5.2; m.scale.set(on, top - y0, on); m.position.set(v.g.position.x + 0.12, (top + y0) / 2, 0); }; return K;
}

const F1 = [0.2, 6.9, 10.0];
export default {
  id: "paintmix", title: { en: "Simplifying ratios", vi: "Rút gọn tỉ số" },
  scenes: [
    { name: "Question", dur: 9, vi: "Chỉ có sơn xanh dương và sơn vàng. Pha thế nào để được đúng màu xanh lá này?", caps: [[0.8, 9, "How do you mix this <b>green</b>?"]],
      cam: [[0, [-3.6, 2.6, 6.8], [-0.8, 1.5, -2]], [5, [-1.4, 3.6, 8.4], [-0.1, 1.35, -0.8]], [9, [-0.9, 3.7, 8.2], [0, 1.35, -0.8]]] },
    { name: "Mix", dur: 15, stack: true, vi: "2 hộp xanh và 3 hộp vàng: tỉ số xanh : vàng là 2 : 3.", caps: [[0.8, 15, "2 tins blue, 3 tins yellow"], [9.6, 15, "<b class='lo'>blue</b> : <b>yellow</b> = 2 : 3"]],
      cam: [[0, [-1.2, 4.6, 9.2], [-0.4, 1.0, 0]], [3, [0.0, 4.8, 9.0], [0.2, 1.15, 0]], [9.4, [0.8, 5.2, 8.6], [0.4, 1.1, 0]], [12.4, [1.6, 5.4, 6.8], [1.1, 0.9, 0]], [15, [1.7, 5.4, 6.6], [1.1, 0.9, 0]]] },
    { name: "Simplify", dur: 14, stack: true, vi: "4 xanh và 6 vàng: chia cả hai số cho ước chung lớn nhất là 2. Tỉ số như nhau thì màu như nhau.", caps: [[0.8, 14, "4 : 6 = <b>2 : 3</b> (divide both by 2)"], [9.0, 14, "Same green!"]],
      cam: [[0, [0.6, 5.6, 8.8], [0, 0.6, 0.4]], [5, F1, [0, 0.9, -0.3]], [14, [-0.4, 6.6, 9.8], [0, 0.95, -0.4]]] },
    { name: "Another ratio", dur: 12, stack: true, vi: "Tỉ số 1 : 3 khác 2 : 3: nhiều vàng hơn nên màu cũng khác.", caps: [[0.8, 12, "1 : 3 is a different <b>ratio</b>."], [6.6, 12, "A different green."]],
      cam: [[0, [-1.2, 5.6, 9.4], [0.5, 1.1, -0.5]], [12, [0.8, 5.6, 9.0], [0.5, 1.1, -0.5]]] },
    { name: "Orange squash", dur: 12, stack: true, vi: "Pha nước cam: 1 phần xi-rô, 4 phần nước. Bình to dùng 3 phần và 12 phần, vị vẫn như cũ.", caps: [[0.8, 12, "squash : water = <b>1 : 4</b>"], [6.6, 12, "3 : 12 = <b>1 : 4</b>"]],
      cam: [[0, [-2.6, 2.6, 7.6], [-1.6, 1.15, 0]], [4.8, [-1.6, 2.9, 8.2], [-1.2, 1.15, 0]], [7.4, [0.2, 3.3, 9.6], [-0.1, 1.35, 0]], [12, [0.8, 3.3, 9.4], [0, 1.35, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], vi: "Tìm ước chung lớn nhất của 6 và 9 rồi chia cả hai số.", caps: [[0.6, 10, "<b class='lo'>6 blue</b> : <b>9 yellow</b>"], [2.4, 10, "What is the simplest form?"], [10.5, 14, "Divide by 3 → <b class='big'>2 : 3</b>"]],
      cam: [[0, [-1.0, 7.0, 8.8], [0, 0.3, 0.5]], [10, [0.6, 7.1, 8.6], [0, 0.3, 0.5]], [14, [0.3, 7.8, 10.0], [0, 0.3, 0.5]]] }
  ],
  async build(S) {
    const { scene } = S, T = buildShop(scene), K = buildSquash(scene), bg = studio("#7b8791", "#434d56", "#1b2126"), BX = 2.5, home = [["blue", 0, -3.35, -0.75], ["blue", 1, -2.3, -0.75], ["yellow", 0, -3.9, 0.55], ["yellow", 1, -2.85, 0.55], ["yellow", 2, -1.8, 0.55]]; scene.background = bg;
    return function frame(k, t) {
      const sq = k === 4; T.g.visible = !sq; K.g.visible = sq; S.key.position.set(sq ? 5 : 4, 9, sq ? 7 : 7); S.key.intensity = 2.5; S.hemi.intensity = 0.6; S.rim.intensity = sq ? 2.0 : 0.9; S.fill.intensity = 0.7;
      if (sq) { const a1 = lin(t, 1.6, 2.6), a2 = lin(t, 3.2, 5.8), b1 = lin(t, 6.6, 7.4), b2 = lin(t, 7.7, 9.8); K.fill(K.a, a1, 4 * a2); K.fill(K.b, 3 * b1, 12 * b2); const on = (u, a, b) => seg(u, a - 0.25, a) * (1 - seg(u, b, b + 0.25)); const s1 = on(t, 1.6, 2.6), s2 = on(t, 3.2, 5.8), s3 = on(t, 6.6, 7.4), s4 = on(t, 7.7, 9.8); K.stream(K.p1, s3 > 0 ? K.b : K.a, Math.max(s1, s3)); K.stream(K.p2, s4 > 0 ? K.b : K.a, Math.max(s2, s4)); return; }
      T.reset();
      if (k === 0) { T.swatch(0, G23, -1.25, 1, false); T.tin("blue", 0, -1.35, 0.2); T.tin("yellow", 0, 1.35, 0.2); T.brush.visible = true; T.wet.material.color.set(G23); T.brush.position.set(-0.4, 0.09, 1.15); T.brush.rotation.set(Math.PI / 2, 0, -1.25); }
      else if (k === 1) {
        T.b1.visible = true; T.b1.position.set(BX, 0, 0); let lev = 0.07, blue = 0, tot = 0;
        home.forEach(([id, i, x, z], n) => { const a = 1.2 + n * 1.55, q = seg(t, a, a + 0.75), back = seg(t, a + 1.45, a + 2.2), p = q * (1 - back), tilt = seg(t, a + 0.5, a + 0.95) * (1 - seg(t, a + 1.35, a + 1.75)), out = lin(t, a + 0.75, a + 1.4); T.tin(id, i, lerp(x, 1.62, p), lerp(z, 0, p), 2.55 * Math.sin(Math.min(1, p * 1.25) * Math.PI / 2), -1.95 * tilt, 1 - out); tot += out; if (id === "blue") blue += out; lev += 0.19 * out; const s = T.stream[id], on = seg(t, a + 0.72, a + 0.85) * (1 - seg(t, a + 1.32, a + 1.45)); if (on > 0.02) { s.visible = true; const y0 = lev, y1 = 1.86; s.position.set(1.62 + 0.74, (y0 + y1) / 2, 0); s.scale.set(on, y1 - y0, on); } });
        const st = lin(t, 9.4, 13.2), mix = seg(t, 9.4, 13.0), turn = 4 + 16 * st; T.b1.userData.set(lev, mix, tot ? blue / tot : 1, G23, Math.min(turn, 20)); const sv = seg(t, 9.0, 9.7) * (1 - seg(t, 13.2, 14.0)), a = st * 22; T.stick.visible = sv > 0.01; T.stick.position.set(BX + 0.42 * Math.cos(a), lerp(5.4, 1.72, sv), 0.42 * Math.sin(a)); T.stick.rotation.set(0.22 * Math.sin(a), 0, -0.22 * Math.cos(a));
        T.board.visible = false;
      } else if (k === 2) { T.sets(2, seg(t, 1.8, 4.2), -0.2, 1.05); T.b1.visible = T.b2.visible = true; T.b1.position.set(-4.35, 0, -1.7); T.b2.position.set(4.45, 0, -1.7); T.b1.userData.set(1.02, 1, 0.4, G23, 0); T.b2.userData.set(1.16, 1, 0.4, G23, 0); T.tags.a.visible = true; T.tags.b.visible = true; T.swatch(0, G23, -2.67, seg(t, 4.6, 6.4)); T.swatch(1, G23, 0.24, seg(t, 6.8, 8.6)); }
      else if (k === 3) { T.tin("blue", 0, -1.6, 0.6); for (let i = 0; i < 3; i++) T.tin("yellow", i, -0.3 + i * 0.96, 0.6); T.b1.visible = true; T.b1.position.set(4.35, 0, -1.4); T.b1.userData.set(0.85, 1, 0.25, G13, 0); T.tags.a.visible = T.tags.c.visible = true; T.swatch(0, G23, -2.67, 1, false); T.swatch(1, G13, 0.24, seg(t, 3.6, 6.2)); }
      else { T.board.visible = false; T.sets(3, seg(t, 10.2, 12.2), -0.45, 0.95); }
    };
  }
};

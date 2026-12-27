// Film "How does a pattern of matchsticks grow?" - Mathematics 7, topic 9.2 Generating sequences (2) (matchsticks).
import { THREE, V, seg, lerp, rng, real, LOOKS, mesh, sphere, cyl, std, bench, backdrop, radial } from "./core.js";

LOOKS.matchsticksWood = `float n = vn(q * 34.), m = fbm(q * 9.); hgt = .0016 * n; tint = mix(vec3(.84, .76, .66), vec3(1.08, 1.05, 1.), .6 * n + .5 * m);`;
LOOKS.matchsticksHead = `float n = vn(q * 60.); hgt = .003 * n; tint = vec3(.72 + .4 * n);`;
LOOKS.matchsticksPost = `float g = fbm(vec3(q.x * 7., q.y * .8, q.z * 7.)), l = vn(vec3(q.x * 42., q.y * 2.2, q.z * 42.)); float ring = .5 + .5 * sin(g * 30.); hgt = .006 * l + .003 * ring; tint = mix(vec3(.60, .50, .42), vec3(1.12, 1.06, .98), .45 * ring + .55 * l);`;
LOOKS.matchsticksGrass = `float n = fbm(q * 1.4), s = vn(q * 40.); hgt = .02 * s; tint = mix(vec3(.62, .70, .5), vec3(1.15, 1.1, .9), .6 * n + .4 * s);`;

function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const card = (text, size = 0.8, ink = "#14283c") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(256, 256, (g) => { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = "#fffdf5"; g.beginPath(); g.arc(128, 124, 104, 0, 7); g.fill(); g.shadowColor = "transparent"; g.fillStyle = ink; g.font = "800 116px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 128, 131); }) })); m.rotation.x = -Math.PI / 2; return m; };
const pop = (o, p) => { o.visible = p > 0.01; o.scale.setScalar(Math.max(0.01, p)); };

// ---------------------------------------------------------------- patterns: list of [x0, z0, x1, z1, number of the shape]
const L = 0.66, W = Math.sqrt(3) * L, HX = V(2.95, 0.4, -0.5);
function hexRow(n) { const e = [], P = (i, a) => [i * W + L * Math.cos(a * Math.PI / 180), -L * Math.sin(a * Math.PI / 180)]; for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) if (!(i && j === 1)) e.push([...P(i, 90 + 60 * j), ...P(i, 150 + 60 * j), i]); return e; }
function houseRow(n) { const e = [], q = L; for (let i = 0; i < n; i++) { const x = i * q; if (!i) e.push([0, 0, 0, -q, 0]); e.push([x, 0, x + q, 0, i], [x + q, 0, x + q, -q, i], [x, -q, x + q / 2, -q * 1.866, i], [x + q, -q, x + q / 2, -q * 1.866, i]); } return e; }

function matchField(n, parent) {
  const st = new THREE.InstancedMesh(new THREE.BoxGeometry(0.84, 0.075, 0.075), real("matchsticksWood", "#ffffff", { roughness: 0.75 }), n), G = sphere(1, 18, 14); G.scale(0.095, 0.066, 0.066); G.translate(0.4, 0, 0);
  const hd = new THREE.InstancedMesh(G, real("matchsticksHead", "#b3201c", { roughness: 0.6 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = V(1, 1, 1), P = V(0, 0, 0), C = new THREE.Color(), base = new THREE.Color("#e9c795"), hot = new THREE.Color("#ffd21f"), cool = new THREE.Color("#2f9bff"); let k = 0;
  [st, hd].forEach((o) => { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o); }); st.setColorAt(0, base); const J = rng(31), jit = Array.from({ length: n }, () => [J() - 0.5, J() - 0.5, J()]);
  return { start() { k = 0; }, put(x, y, z, yaw, o = {}) { if (k >= n) return; const j = jit[k], s = o.s || L; P.set(x + j[0] * 0.012, y, z + j[1] * 0.012); Q.setFromEuler(E.set(o.roll || 0, yaw + j[0] * 0.05, o.pitch || 0, "YXZ")); M.compose(P, Q, S.set(s, s, s)); st.setMatrixAt(k, M); hd.setMatrixAt(k, M); st.setColorAt(k, C.copy(base).multiplyScalar(0.9 + 0.2 * j[2]).lerp(o.cool ? cool : hot, o.hot || o.cool || 0)); k++; },
    end() { st.count = hd.count = k; st.instanceMatrix.needsUpdate = hd.instanceMatrix.needsUpdate = st.instanceColor.needsUpdate = true; } };
}
function buildBox() {
  const g = new THREE.Group(), w = 1.5, d = 1.15, h = 0.42, paper = std("#e8e0cf", { roughness: 0.85 });
  const top = tex(768, 576, (c) => { c.fillStyle = "#14507a"; c.fillRect(0, 0, 768, 576); c.fillStyle = "#f3e2b8"; c.fillRect(26, 26, 716, 524); c.fillStyle = "#14507a"; c.fillRect(38, 38, 692, 500); const l = c.createRadialGradient(384, 330, 10, 384, 330, 300); l.addColorStop(0, "#ffd77a"); l.addColorStop(0.45, "#e8742c"); l.addColorStop(1, "rgba(20,80,122,0)"); c.fillStyle = l; c.fillRect(38, 38, 692, 500); c.fillStyle = "#f3e2b8"; c.beginPath(); c.moveTo(384, 160); c.bezierCurveTo(470, 270, 480, 350, 384, 430); c.bezierCurveTo(288, 350, 330, 280, 384, 160); c.fill(); c.font = "800 92px Georgia, serif"; c.textAlign = "center"; c.fillText("MATCHES", 384, 132); c.font = "700 44px Georgia, serif"; c.fillText("SAFETY", 384, 506); });
  const sleeve = new THREE.Group(); g.add(sleeve); const t = mesh(new THREE.BoxGeometry(w, 0.025, d), [paper, paper, new THREE.MeshStandardMaterial({ map: top, roughness: 0.7 }), paper, paper, paper], sleeve, 0, h, 0); t.castShadow = true; mesh(new THREE.BoxGeometry(w, 0.025, d), paper, sleeve, 0, 0.0125, 0);
  const strike = real("matchsticksHead", "#5b3226", { roughness: 1 }); for (const s of [1, -1]) mesh(new THREE.BoxGeometry(w, h, 0.025), strike, sleeve, 0, h / 2, s * (d / 2 - 0.0125));
  const tray = new THREE.Group(); tray.position.set(-0.75, 0.03, 0); g.add(tray); mesh(new THREE.BoxGeometry(w - 0.02, 0.02, d - 0.07), paper, tray, 0, 0.01, 0); for (const s of [1, -1]) { mesh(new THREE.BoxGeometry(w - 0.02, h - 0.08, 0.02), paper, tray, 0, h / 2 - 0.04, s * (d / 2 - 0.05)); mesh(new THREE.BoxGeometry(0.02, h - 0.08, d - 0.07), paper, tray, s * (w / 2 - 0.02), h / 2 - 0.04, 0); } return g;
}
const PW = 1.75, PH = 1.55;
function buildFence(parent) {   // pieces in order: panel 0 = post, post, rail, rail; then post, rail, rail
  const col = ["#b98a5b", "#a97b50", "#c49a6a"], a = [], sh = new THREE.Shape(); sh.moveTo(-0.12, 0); sh.lineTo(0.12, 0); sh.lineTo(0.12, PH - 0.14); sh.lineTo(0, PH); sh.lineTo(-0.12, PH - 0.14); const G = new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); G.translate(0, 0, -0.09);
  const R = new THREE.BoxGeometry(0.2, PW + 0.18, 0.07), post = (i, p) => { const m = mesh(G, real("matchsticksPost", col[i % 3], { roughness: 0.85 }), parent, i * PW, 0, 0); a.push({ m, y: 0, p }); }, rail = (i, y) => { const m = mesh(R, real("matchsticksPost", col[(i + 1) % 3], { roughness: 0.85 }), parent, (i + 0.5) * PW, y, 0.14); m.rotation.z = Math.PI / 2; a.push({ m, y, p: i }); };
  for (let i = 0; i < 3; i++) { if (!i) post(0, 0); post(i + 1, i); rail(i, 0.5); rail(i, 1.05); } return a;
}

export default {
  id: "matchsticks", title: { en: "How does a pattern of matchsticks grow?", vi: "Hình xếp bằng que diêm lớn lên theo quy luật nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "These patterns are made of matchsticks. How many do you need for the next one?", vi: "Hai hình đầu xếp bằng que diêm. Hình tiếp theo cần bao nhiêu que?", caps: [[0.8, 8, "How many matchsticks make the <b>next pattern</b>?"]],
      cam: [[0, [2.6, 3.8, 4.7], [0.4, 0.1, -0.5]], [8, [1.0, 5.8, 3.7], [0.55, 0, -0.55]]] },
    { name: "Count", dur: 13, en: "Count the matchsticks in each pattern. The numbers make a sequence: 6, 11, 16, and so on.", vi: "Đếm số que ở mỗi hình, ta được một dãy số.", caps: [[0.8, 13, "A <b>sequence of patterns</b>:"], [2.6, 13, "<b class='hi'>6, 11, 16, …</b>"]],
      cam: [[0, [0.8, 7.7, 4.2], [0.5, 0, -0.35]], [13, [0.4, 7.9, 4.0], [0.5, 0, -0.35]]] },
    { name: "Why add 5?", dur: 11, stack: true, en: "Each new hexagon shares one side with the last one, so it needs only 5 more matchsticks.", vi: "Hình lục giác mới dùng chung một cạnh với hình trước, nên chỉ thêm 5 que.", caps: [[0.8, 11, "The new hexagon <b class='lo'>shares</b> one side."], [5.2, 11, "So <b>add 5</b>."]],
      cam: [[0, [-0.4, 5.6, 3.0], [-0.75, 0, -0.55]], [11, [-1.4, 4.8, 3.0], [-0.8, 0, -0.5]]] },
    { name: "Next term", dur: 11, en: "The rule takes you from one term to the next: add 5. So 16 plus 5 is 21.", vi: "Quy luật từ số hạng này sang số hạng sau: cộng 5. Vậy 16 + 5 = 21.", caps: [[0.8, 11, "<b>Term-to-term rule</b>: add 5."], [6.0, 11, "16 + 5 = <b class='hi'>21</b>"]],
      cam: [[0, [0.4, 7.7, 4.7], [0.5, 0, 0.2]], [4, [0.6, 7.6, 5.8], [0.5, 0, 1.45]], [11, [0.9, 7.4, 5.6], [0.5, 0, 1.45]]] },
    { name: "Fence", dur: 13, en: "The fence grows in the same way. Each new panel needs 1 post and 2 rails, so add 3 pieces of wood.", vi: "Hàng rào cũng vậy: mỗi khoang mới thêm 1 cọc và 2 thanh ngang, tức là 3 thanh gỗ.", caps: [[0.8, 7.4, "Each new panel: <b>1 post and 2 rails</b>."], [7.6, 13, "4, 7, 10 pieces: <b class='hi'>add 3</b>."]],
      cam: [[0, [-2.4, 1.9, 6.6], [-1.6, 0.75, 0]], [8, [-0.6, 2.0, 7.2], [0, 0.6, 0]], [13, [0.8, 2.0, 7.0], [0, 0.6, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "Each new house shares one wall. How many matchsticks are in the fourth pattern?", ans: "Right! 13 plus 4 is 17.", vi: "Mỗi ngôi nhà mới dùng chung một bức tường. Hình thứ tư cần bao nhiêu que?", caps: [[0.6, 10, "Houses: 5, 9, 13 matchsticks."], [2.4, 10, "How many in <b>pattern 4</b>?"], [10.5, 14, "13 + 4 = <b class='big'>17</b>"]],
      cam: [[0, [0.8, 7.7, 4.3], [0.5, 0, -0.2]], [10, [0.2, 7.7, 4.3], [0.5, 0, -0.2]], [10.01, [0.9, 6.0, 5.6], [0.2, 0, 1.75]], [14, [0.4, 6.0, 5.4], [0.2, 0, 1.75]]] }
  ],
  async build(S) {
    const { scene } = S, table = new THREE.Group(); scene.add(table); table.add(bench(24, 15, "#6f4a33")); const F = matchField(130, table), box = buildBox(); box.position.set(HX.x, 0, HX.z); table.add(box); const J = rng(7), heap = Array.from({ length: 34 }, (_, k) => [HX.x - 1.12 + (J() - 0.5) * 0.24, 0.08 + (k % 4) * 0.075, HX.z - 0.46 + (k % 12) * 0.083, (J() - 0.5) * 0.12 + (k % 2 ? Math.PI * 0 : 0)]);
    const X0 = -2.1, rows = [-2.25, -0.65, 0.95, 2.55], hex = [1, 2, 3, 4].map(hexRow), hou = [1, 2, 3, 4].map(houseRow), hc = [6, 11, 16, 21].map((n) => { const c = card(String(n), 0.72, "#b3201c"); table.add(c); return c; }), oc = [5, 9, 13, 17].map((n) => { const c = card(String(n), 0.72, "#b3201c"); table.add(c); return c; });
    hc.forEach((c, i) => c.position.set(X0 + (i + 0.95) * W, 0.05, rows[i])); const hz = [-1.35, 0.15, 1.65, 3.0]; oc.forEach((c, i) => c.position.set(-1.7 + (i + 1.75) * L, 0.05, hz[i] - 0.55));
    const field = new THREE.Group(); scene.add(field); const soil = mesh(new THREE.PlaneGeometry(40, 16), real("matchsticksGrass", "#5f8a3a", { roughness: 1 }), field, 0, 0, 0); soil.rotation.x = -Math.PI / 2;
    { const n = S.hq === false ? 5000 : 11000, b = new THREE.ConeGeometry(0.017, 0.24, 3, 1), I = new THREE.InstancedMesh(b, std("#6d9c40", { roughness: 0.8 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), C = new THREE.Color(), r = rng(17); I.receiveShadow = true; for (let k = 0; k < n; k++) { const s = 0.6 + r() * 0.9; Q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7)); M.compose(V((r() - 0.5) * 12, 0.09 * s, -3.6 + r() * 7.6), Q, V(s, s, s)); I.setMatrixAt(k, M); I.setColorAt(k, C.set(["#7fae48", "#5f8f38", "#93b95a"][k % 3])); } field.add(I); }
    const fg = new THREE.Group(); fg.position.x = -1.5 * PW; field.add(fg); const fence = buildFence(fg), room = backdrop((g) => radial(g, 480, 200, 640, [[0, "#5d5a54"], [0.5, "#35363a"], [1, "#15171a"]]));
    const sky = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#7fb4dd"); l.addColorStop(0.42, "#d5e6ec"); l.addColorStop(0.5, "#7d9a66"); l.addColorStop(1, "#5a7d3c"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(12px)"; const q = rng(3); for (let k = 0; k < 40; k++) { g.fillStyle = ["#5c8450", "#4b7446", "#78975a"][k % 3]; g.beginPath(); g.ellipse(k * 26 - 20, 232 + q() * 18, 34 + q() * 30, 26 + q() * 46, 0, 0, 7); g.fill(); } });
    /** one pattern; at(edge, index) → 0..1 how far the match has flown from the box, or null */
    const draw = (edges, x, z, at, look) => edges.forEach((e, i) => { const p = at ? at(e, i) : 1; if (p <= 0) return; const cx = x + (e[0] + e[2]) / 2, cz = z + (e[1] + e[3]) / 2, yaw = Math.atan2(-(e[3] - e[1]), e[2] - e[0]), o = look ? look(e, i) : {}; F.put(lerp(HX.x - 1.15, cx, p), lerp(0.42, 0.045, p) + 1.1 * Math.sin(p * Math.PI) + (o.up || 0), lerp(HX.z, cz, p), lerp(0, yaw, p), { hot: o.hot, cool: o.cool, pitch: 0.4 * Math.sin(p * Math.PI) }); });

    return function frame(k, t) {
      const f = k === 4; table.visible = !f; field.visible = f; scene.background = f ? sky : room; S.key.intensity = f ? 3.0 : 2.5; S.hemi.intensity = f ? 0.8 : 0.5; S.rim.intensity = 1.0; S.fill.intensity = 0.5; scene.environmentIntensity = f ? 0.6 : 0.5; hc.forEach((c) => pop(c, 0)); oc.forEach((c) => pop(c, 0));
      if (f) { let n = 0; fence.forEach((q) => { const j = n - (q.p ? 4 + (q.p - 1) * 3 : 0), a = q.p === 0 ? 1 : seg(t, 1.6 + (q.p - 1) * 3.2 + j * 0.55, 2.7 + (q.p - 1) * 3.2 + j * 0.55); n++; q.m.visible = a > 0; q.m.position.y = q.y + (1 - a) * 3.4; }); return; }
      box.visible = k !== 2; F.start(); if (box.visible) heap.forEach((h) => F.put(h[0], h[1], h[2], h[3], { s: 0.6 }));
      if (k === 0) { draw(hex[0], X0, rows[0] + 0.55); draw(hex[1], X0, rows[1] + 0.75); }
      else if (k === 1) { draw(hex[0], X0, rows[0]); draw(hex[1], X0, rows[1]); draw(hex[2], X0, rows[2], (e, i) => seg(t, 4.4 + i * 0.26, 5.5 + i * 0.26)); pop(hc[0], seg(t, 1.6, 2.2)); pop(hc[1], seg(t, 2.6, 3.2)); pop(hc[2], seg(t, 9.6, 10.2)); }
      else if (k === 2) { const g = seg(t, 1.0, 2.0) * (1 - seg(t, 4.6, 5.4)), up = seg(t, 1.8, 3.2) * (1 - seg(t, 3.8, 5.0)); draw(hex[1], X0, rows[1], null, (e, i) => i === 4 ? { cool: g } : e[4] === 1 ? { up: 0.9 * up, hot: 0.85 * seg(t, 5.0, 5.8) } : {}); pop(hc[1], 0); }
      else if (k === 3) { for (let r = 0; r < 3; r++) { draw(hex[r], X0, rows[r]); pop(hc[r], 1); } draw(hex[3], X0, rows[3], (e, i) => e[4] < 3 ? seg(t, 0.8 + i * 0.13, 1.9 + i * 0.13) : seg(t, 3.6 + (i - 16) * 0.32, 4.7 + (i - 16) * 0.32), (e) => ({ hot: e[4] === 3 ? 0.8 : 0 })); pop(hc[3], seg(t, 6.2, 6.9)); }
      else { const A = t > 10; for (let r = 0; r < 3; r++) { draw(hou[r], -1.7, hz[r]); pop(oc[r], 1); } if (A) { draw(hou[3], -1.7, hz[3] + 0.15, (e) => e[4] < 3 ? 1 : 1, (e) => ({ hot: e[4] === 3 ? 0.85 * seg(t, 10.4, 11.4) : 0 })); oc[3].position.z = hz[3] - 0.4; pop(oc[3], seg(t, 10.6, 11.2)); } }
      F.end();
    };
  }
};

// Film "How long is the side?" - Mathematics 7, topic 1.6 Square roots and cube roots.
// Small tools shared by the maths films m7-7-4, m8-2-3, m7-14-6: tex, write, tag, dim, slab, counter, show, room.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, std, bench, backdrop, radial, label } from "./core.js";

LOOKS.m716Glaze = `float n = fbm(q * 3.1); hgt = .004 * n; tint = vec3(.72 + .55 * n);`;
LOOKS.m716Sugar = `float g = vn(q * 46.), n = vn(q * 15.); hgt = .012 * g + .006 * n; tint = vec3(.86 + .16 * g) * (.93 + .1 * n);`;
LOOKS.m716Kaya = `float g = vn(vec3(q.x * 26., q.y * 1.3 + .6 * vn(q * 1.4), q.z * 1.1)), l = vn(vec3(q.x * 90., q.y * 6., q.z * 5.)); hgt = .0012 * l; tint = mix(vec3(.80, .70, .56), vec3(1.05, 1.02, .98), .65 * g + .35 * l);`;

const F = "'Segoe UI', system-ui, -apple-system, sans-serif";
/** canvas picture as a texture */
export function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); draw(c.getContext("2d"), c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
/** centred text on a canvas */
export function write(g, s, x, y, px, col, w = 800) { g.fillStyle = col; g.font = w + " " + px + "px " + F; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); }
/** label that always faces the camera; h = height of the plate in units, o.bg = "" for no plate */
export function tag(s, col = "#17222d", h = 0.6, o = {}) {
  const H = 160, m = document.createElement("canvas").getContext("2d"); m.font = "800 104px " + F; const W = Math.round(Math.max(H, m.measureText(s).width + 76)), bg = o.bg == null ? "rgba(255,253,245,.97)" : o.bg;
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(W, H, (g) => { if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, W - 12, H - 12, 56); g.fill(); } write(g, s, W / 2, H / 2 + 6, 104, col); }) }));
  q.scale.set(h * W / H, h, 1); q.userData.s = [h * W / H, h]; q.renderOrder = 30; return q;
}
/** opacity of a tag (or any see-through mesh): 0 hides it */
export const show = (o, p) => { o.visible = p > 0.01; if (o.material) o.material.opacity = p; };
/** a line with an arrow head at both ends, from a to b (exact length); set(p) draws it from a */
export function dim(a, b, col, parent, r = 0.024) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: col, toneMapped: false }), L = a.distanceTo(b), hh = Math.min(0.2, L * 0.3); g.position.copy(a); g.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); parent.add(g);
  for (const [geo, y, flip] of [[new THREE.CylinderGeometry(r, r, L - 2 * hh + 0.02, 12), L / 2, 0], [new THREE.CylinderGeometry(0, r * 3, hh, 18), L - hh / 2, 0], [new THREE.CylinderGeometry(0, r * 3, hh, 18), hh / 2, 1]]) { const o = mesh(geo, m, g, 0, y, 0); o.castShadow = o.receiveShadow = false; if (flip) o.rotation.x = Math.PI; }
  g.userData.set = (p) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.01, p), 1); }; return g;
}
/** box w x h x d with rounded edges, its bottom at y = 0; outer sizes are exact */
export function slab(w, h, d, b = 0.02) {
  const x = w / 2 - b, z = d / 2 - b, r = Math.min(b * 1.2, x, z), s = new THREE.Shape(); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  const G = new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 3 }); G.translate(0, 0, b); G.rotateX(-Math.PI / 2); return G;
}
/** big number that walks along the things being counted: at(i, position) shows i; at(0) hides it */
export function counter(n, col, parent, h = 0.7) { const T = Array.from({ length: n }, (_, i) => { const o = tag(String(i + 1), "#ffffff", h, { bg: col }); parent.add(o); return o; }); return { at(i, p) { T.forEach((o, k) => { o.visible = k + 1 === i; }); if (i > 0 && p) T[i - 1].position.copy(p); } }; }
/** soft indoor background */
export const room = (a, b, c) => backdrop((g) => { radial(g, 480, 190, 660, [[0, a], [0.5, b], [1, c]]); });

const N = 13, T = 0.4, TH = 0.09, E = 8, C = 0.38, GO = 19, Q = 0.28, M = 16, MT = 0.3, BD = 0.08;   // tiles, sugar cubes, Go board, mosaic of the quiz
const root = (n, k = "√") => k + "<span style='display:inline-block;line-height:.84;border-top:.07em solid;padding:.05em .06em 0;margin-left:-.07em'>" + n + "</span>";
/** many equal pieces that can move and change colour */
function pieces(geo, mat, n, parent) {
  const I = new THREE.InstancedMesh(geo, mat, n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1), c = new THREE.Color(); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; parent.add(I); I.setColorAt(0, c.set("#fff"));
  return { I, put(k, p, col, ry = 0, rx = 0) { m.compose(p, q.setFromEuler(e.set(rx, ry, 0)), one); I.setMatrixAt(k, m); I.setColorAt(k, c.set(col)); }, done(n2 = n) { I.count = n2; I.instanceMatrix.needsUpdate = true; I.instanceColor.needsUpdate = true; } };
}

export default {
  id: "m7-1-6", book: "7", sec: "1.6", poster: 2, title: { en: "How long is the side?", vi: "Cạnh dài bao nhiêu? Căn bậc hai và căn bậc ba" },
  scenes: [
    { name: "Question", dur: 8, en: "169 tiles make a square. How many tiles are along each side?", vi: "Có 169 viên gạch vuông nhỏ. Xếp hết thành một hình vuông thì mỗi cạnh có mấy viên?", caps: [[0.8, 8, "<b>169 tiles</b> make one square. How long is its side?"]],
      cam: [[0, [-6.4, 3.0, 5.0], [-3.3, 0.35, 0]], [5.2, [0, 8.6, 7.6], [0, 0, 0.35]], [8, [0, 8.8, 7.4], [0, 0, 0.35]]] },
    { name: "Square root", dur: 17, flow: true, en: "There are 13 rows, with 13 tiles in each row. 13 times 13 is 169. So 13 is the square root of 169.", vi: "13 hàng, mỗi hàng 13 viên: 13² = 169. Vậy 13 là căn bậc hai (square root) của 169.", caps: [[0.8, 7.2, "Lay the tiles in a <b>square</b>."], [7.4, 9.8, "Count one <b>side</b>."], [10.0, 12.6, "<b class='lo'>13</b> × <b class='lo'>13</b> = <b>169</b>"], [12.8, 17, "The side is the <b>square root</b>: " + root(169) + " = <b class='lo'>13</b>"]],
      cam: [[0, [0, 8.8, 7.4], [0, 0, 0.35]], [7.4, [0, 9.6, 7.6], [0, 0, 0.65]], [17, [-1.4, 10.2, 7.0], [-0.1, 0, 0.7]]] },
    { name: "Cube root", dur: 18, flow: true, en: "There are 8 layers, and each layer has 8 times 8 cubes. 8 times 8 times 8 is 512. So 8 is the cube root of 512.", vi: "8 lớp, mỗi lớp 8 × 8 viên: 8³ = 512. Vậy 8 là căn bậc ba (cube root) của 512.", caps: [[0.8, 7.6, "Stack <b>512 sugar cubes</b> in one big cube."], [7.8, 9.8, "Count one <b>side</b>."], [10.0, 13.0, "<b class='hi'>8</b> × <b class='hi'>8</b> × <b class='hi'>8</b> = <b>512</b>"], [13.2, 18, "The side is the <b>cube root</b>: " + root(512, "∛") + " = <b class='hi'>8</b>"]],
      cam: [[0, [3.4, 6.2, 7.6], [0, 0.9, 0]], [7.6, [4.8, 5.2, 9.0], [0, 1.12, 0]], [18, [3.4, 5.2, 9.6], [0, 1.12, 0]]] },
    { name: "Go board", dur: 13, flow: true, en: "This Go board has 361 crossing points. Each side has 19 points, because 19 times 19 is 361.", vi: "Bàn cờ vây (Go) hình vuông có 361 giao điểm. Mỗi cạnh có 19 giao điểm vì 19 × 19 = 361.", caps: [[0.8, 5.4, "A square <b>Go board</b> has <b>361 points</b>."], [5.6, 8.8, "Count along one <b>side</b>."], [9.0, 13, "Each side: " + root(361) + " = <b class='big'>19</b> points"]],
      cam: [[0, [3.6, 5.4, 9.0], [0.2, 0.1, 0.55]], [4.6, [0.2, 9.4, 7.6], [0, 0.3, 0.62]], [13, [-0.4, 9.6, 7.3], [0, 0.3, 0.62]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "256 tiles cover a square. Is each side 128 or 16 tiles?", ans: "Right! Each side has 16 tiles.", vi: "256 viên khảm kín một hình vuông. Mỗi cạnh có 128 viên hay 16 viên?", caps: [[0.6, 10, "<b>256 tiles</b> in a square."], [2.4, 10, "One side: <b>128</b> or <b>16</b>?"], [10.5, 14, "16 × 16 = 256, so " + root(256) + " = <b class='big'>16</b>"]],
      cam: [[0, [4.4, 6.6, 8.2], [0, 0, 0.85]], [10, [3.0, 7.4, 8.2], [0, 0, 0.9]], [10.01, [0.4, 8.4, 6.9], [0, 0, 0.55]], [14, [-0.3, 8.5, 6.7], [0, 0, 0.55]]] }
  ],
  async build(S) {
    const { scene } = S, J = rng(77), table = bench(46, 30, "#6d4a33"); scene.add(table); scene.background = room("#8b8577", "#4a4744", "#1b1b1f");
    // ---- 169 glazed tiles: they start in 18 stacks beside a board
    const A = new THREE.Group(); scene.add(A); const side = N * T, G0 = (i) => (i - (N - 1) / 2) * T;
    mesh(slab(side + 0.5, BD, side + 0.5, 0.02), real("wood", "#d9bf95", { roughness: 0.8 }), A);
    const line = mesh(new THREE.PlaneGeometry(side + 0.06, side + 0.06), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(1024, 1024, (g) => { g.strokeStyle = "rgba(40,34,30,.85)"; g.lineWidth = 9; g.setLineDash([34, 22]); g.strokeRect(6, 6, 1012, 1012); }) }), A, 0, BD + 0.003, 0); line.rotation.x = -Math.PI / 2; line.castShadow = false;
    const hs = []; let left = N * N; for (let k = 0; k < 18; k++) { const h = k === 17 ? left : Math.min(left, Math.round(left / (18 - k) + (J() - 0.5) * 5)); hs.push(h); left -= h; }
    const home = []; hs.forEach((h, k) => { const s = k < 9 ? -1 : 1, x = s * (3.35 + 0.56 * (k % 3)) + (J() - 0.5) * 0.06, z = (Math.floor((k % 9) / 3) - 1) * 0.62 + (J() - 0.5) * 0.08, r = (J() - 0.5) * 0.3; for (let j = 0; j < h; j++) home.push({ p: V(x + (J() - 0.5) * 0.025, j * TH, z + (J() - 0.5) * 0.025), r: r + (J() - 0.5) * 0.1, j, h }); });
    home.sort((a, b) => (b.j - b.h) - (a.j - a.h) || a.p.x - b.p.x);   // the top tiles go first
    const cols = ["#2f8f9d", "#3aa3a6", "#267a94", "#5bb5ad", "#2d6f9c"], tc = home.map(() => cols[Math.floor(J() * 5)]);
    const tiles = pieces(slab(T - 0.014, TH, T - 0.014, 0.014), real("m716Glaze", "#ffffff", { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }), N * N, A);
    const sq = [dim(V(-side / 2, BD + 0.05, side / 2 + 0.36), V(side / 2, BD + 0.05, side / 2 + 0.36), "#7fd0ff", A, 0.03), dim(V(-side / 2 - 0.36, BD + 0.05, side / 2), V(-side / 2 - 0.36, BD + 0.05, -side / 2), "#7fd0ff", A, 0.03)], sqT = [tag("13", "#1766b0", 0.72), tag("13", "#1766b0", 0.72), tag("?", "#c2410c", 0.8)];
    sqT[0].position.set(0, BD + 0.1, side / 2 + 0.42); sqT[1].position.set(-side / 2 - 0.36, BD + 0.1, 0); sqT[2].position.set(0, BD + 0.1, side / 2 + 0.3); A.add(...sqT);
    // ---- 512 sugar cubes, white and brown layers
    const B = new THREE.Group(); scene.add(B); const ed = E * C, sugar = pieces(slab(C - 0.008, C - 0.008, C - 0.008, 0.022), real("m716Sugar", "#ffffff", { roughness: 0.75 }), E ** 3, B), sc = Array.from({ length: E ** 3 }, () => 0.93 + 0.1 * J()), white = new THREE.Color("#f6f1e6"), brown = new THREE.Color("#c08a50"), hot = new THREE.Color("#ff8a2a"), cc = new THREE.Color();
    const plate = mesh(slab(ed + 1.1, 0.1, ed + 1.1, 0.03), real("m716Glaze", "#33414d", { roughness: 0.35, clearcoat: 0.6 }), B);
    const cu = [dim(V(-ed / 2, 0.14, ed / 2 + 0.3), V(ed / 2, 0.14, ed / 2 + 0.3), "#ffb26b", B, 0.03), dim(V(ed / 2 + 0.3, 0.14, ed / 2), V(ed / 2 + 0.3, 0.14, -ed / 2), "#ffb26b", B, 0.03), dim(V(-ed / 2 - 0.22, 0.1, ed / 2), V(-ed / 2 - 0.22, 0.1 + ed, ed / 2), "#ffb26b", B, 0.03)], cuT = [0, 1, 2].map(() => { const o = tag("8", "#c2410c", 0.72); B.add(o); return o; });
    cuT[0].position.set(0, 0.12, ed / 2 + 0.42); cuT[1].position.set(ed / 2 + 0.46, 0.14, 0); cuT[2].position.set(-ed / 2 - 0.36, 0.1 + ed / 2, ed / 2);
    // ---- Go board: 19 x 19 lines
    const D = new THREE.Group(); scene.add(D); const gw = (GO - 1) * Q, BW = gw + 0.56, by = 0.5, g0 = (i) => (i - (GO - 1) / 2) * Q; mesh(slab(BW, by, BW, 0.03), real("m716Kaya", "#e3b265", { roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.3 }), D);
    const px = 2048 / BW, grid = mesh(new THREE.PlaneGeometry(BW, BW), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(2048, 2048, (g) => { g.strokeStyle = g.fillStyle = "rgba(28,16,6,.9)"; g.lineWidth = 6; const at = (i) => (BW / 2 + g0(i)) * px; for (let i = 0; i < GO; i++) { g.beginPath(); g.moveTo(at(i), at(0)); g.lineTo(at(i), at(18)); g.moveTo(at(0), at(i)); g.lineTo(at(18), at(i)); g.stroke(); } for (const a of [3, 9, 15]) for (const b of [3, 9, 15]) { g.beginPath(); g.arc(at(a), at(b), 14, 0, 7); g.fill(); } }) }), D, 0, by + 0.002, 0); grid.rotation.x = -Math.PI / 2; grid.castShadow = false;
    const lens = new THREE.LatheGeometry(Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 14; return new THREE.Vector2(Math.max(0.0001, 0.131 * Math.pow(Math.max(0, Math.cos(a)), 0.7)), 0.048 + 0.048 * Math.sin(a)); }), 32), game = "3,3 15,15 15,3 3,15 5,2 16,5 2,5 13,2 2,13 16,13 5,16 13,16 9,3 16,9 9,15 3,9 4,4 14,14 14,4 4,13 5,14 12,13 6,3 14,6 7,4 13,5 10,14 11,12 9,9 10,8 8,10 12,9".split(" ").map((s) => s.split(",").map(Number));
    const st = [0, 1].map((c) => pieces(lens, new THREE.MeshPhysicalMaterial(c ? { color: "#f4f1e8", roughness: 0.22, clearcoat: 0.8 } : { color: "#17181b", roughness: 0.42, clearcoat: 0.25 }), 60, D)), ns = [0, 0]; game.forEach(([x, z], k) => { const c = k % 2; st[c].put(ns[c]++, V(g0(x) + (J() - 0.5) * 0.02, by + 0.003, g0(z) + (J() - 0.5) * 0.02), "#ffffff"); });
    const bowl = [[0.0001, 0], [0.42, 0], [0.62, 0.1], [0.74, 0.34], [0.7, 0.6], [0.6, 0.7], [0.55, 0.69], [0.6, 0.55], [0.6, 0.35], [0.4, 0.2], [0.0001, 0.18]].map((p) => new THREE.Vector2(...p)), bg = new THREE.LatheGeometry(new THREE.SplineCurve(bowl).getPoints(50).map((p) => new THREE.Vector2(Math.max(0.0001, p.x), Math.max(0, p.y))), 56);
    [[-3.75, -0.9], [3.75, 0.5]].forEach(([x, z], c) => { mesh(bg, real("wood", "#7a4222", { roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }), D, x, 0, z); for (let k = 0; k < 28; k++) { const a = k * 2.4, r = 0.095 * Math.sqrt(k); st[c].put(ns[c]++, V(x + Math.cos(a) * r, 0.44 + 0.07 * (1 - r / 0.5) + 0.02 * J(), z + Math.sin(a) * r), "#ffffff", J() * 6, (J() - 0.5) * 0.7); } }); st.forEach((s, c) => s.done(ns[c]));
    const pts = Array.from({ length: GO }, (_, i) => { const o = mesh(sphere(0.078, 20, 14), std("#ff8a2a", { emissive: "#ff6a00", emissiveIntensity: 0.5, roughness: 0.3 }), D, g0(i), by + 0.02, g0(18)); o.castShadow = false; return o; });
    // ---- mosaic of the quiz: 16 x 16 in a wooden frame
    const K = new THREE.Group(); scene.add(K); const ms = M * MT, m0 = (i) => (i - (M - 1) / 2) * MT, fr = real("wood", "#5b3521", { roughness: 0.4, clearcoat: 0.4 }); mesh(slab(ms + 0.1, 0.05, ms + 0.1, 0.01), std("#e9e2d2", { roughness: 0.95 }), K);
    for (const s of [-1, 1]) { mesh(slab(ms + 0.52, 0.2, 0.24, 0.03), fr, K, 0, 0, s * (ms / 2 + 0.14)); const v = mesh(slab(ms + 0.03, 0.2, 0.24, 0.03), fr, K, s * (ms / 2 + 0.14), 0, 0); v.rotation.y = Math.PI / 2; }
    const mos = pieces(slab(MT - 0.018, 0.08, MT - 0.018, 0.012), real("m716Glaze", "#ffffff", { roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }), M * M, K), mc = Array.from({ length: M * M }, (_, k) => { const x = k % M - 7.5, z = Math.floor(k / M) - 7.5, r = Math.hypot(x, z); return r < 2.6 ? ["#f2c14e", "#e9a92f"][k % 2] : r < 4.4 ? ["#d9583b", "#c9472f"][k % 2] : ["#2f7a5b", "#3b8f69", "#256a50", "#4ba27a"][Math.floor(J() * 4)]; });
    const kd = dim(V(-ms / 2, 0.24, ms / 2 + 0.42), V(ms / 2, 0.24, ms / 2 + 0.42), "#ffb26b", K, 0.03), kt = tag("16", "#c2410c", 0.7); kt.position.set(0, 0.3, ms / 2 + 0.46); K.add(kt);
    const num = counter(GO, "#c2410c", scene, 0.66), P = V(0, 0, 0), cnt = (t, a, b, n) => t < a ? 0 : Math.min(n, 1 + Math.floor((t - a) / (b - a) * n));

    return function frame(k, t) {
      A.visible = k < 2; B.visible = k === 2; D.visible = k === 3; K.visible = k === 4; S.key.intensity = 2.3; S.hemi.intensity = 0.55; S.rim.intensity = k === 2 ? 0.7 : 0.9; S.fill.intensity = 0.5; scene.environmentIntensity = 0.5; num.at(0);
      if (k < 2) {
        const n = k ? cnt(t, 7.4, 9.6, N) : 0, late = seg(t, 9.9, 10.5) * k;
        for (let i = 0; i < N * N; i++) {
          const r = Math.floor(i / N), c = i % N, h = home[i], a = 0.7 + r * 0.42 + c * 0.03, p = k ? seg(t, a, a + 1.05) : 0;
          P.set(lerp(h.p.x, G0(c), p), lerp(h.p.y, BD + 0.004, p) + 1.1 * Math.sin(Math.PI * p) * (p > 0 && p < 1 ? 1 : 0), lerp(h.p.z, G0(r), p)); tiles.put(i, P, r === N - 1 && c < n ? "#ff9a3c" : tc[i], h.r * (1 - p));
        }
        tiles.done(); if (n && t < 9.9) num.at(n, P.set(G0(n - 1), BD + 0.35, G0(N - 1) + 0.42)); sq.forEach((d) => d.userData.set(late)); show(sqT[0], late); show(sqT[1], late); show(sqT[2], k ? 0 : seg(t, 4.6, 5.4)); line.visible = true;
      } else if (k === 2) {
        const n = cnt(t, 7.9, 9.7, E), late = seg(t, 9.9, 10.6);
        let q = 0; for (let i = 0; i < E ** 3; i++) {
          const y = Math.floor(i / 64), z = Math.floor(i / 8) % 8, x = i % 8, a = y ? 2.7 + (y - 1) * 0.52 + z * 0.03 + x * 0.012 : 0.3 + z * 0.17 + x * 0.03, p = seg(t, a, a + (y ? 1.0 : 0.9)); if (p <= 0) continue;
          cc.copy(y % 2 ? brown : white).multiplyScalar(sc[i]); if (y === E - 1 && z === 7 && x < n) cc.copy(hot); sugar.put(q++, P.set((x - 3.5) * C, 0.1 + y * C + 4.6 * (1 - p), (z - 3.5) * C), cc);
        }
        sugar.done(q); if (n && t < 9.9) num.at(n, P.set((n - 4.5) * C, 0.1 + ed + 0.42, ed / 2)); cu.forEach((d) => d.userData.set(late)); cuT.forEach((o) => show(o, late));
      } else if (k === 3) { const n = cnt(t, 5.6, 8.6, GO); pts.forEach((o, i) => { o.visible = i < n; }); num.at(n, P.set(g0(n - 1), by + 0.1, g0(18) + 0.62)); }
      else { const n = cnt(t, 10.8, 12.4, M); for (let i = 0; i < M * M; i++) mos.put(i, P.set(m0(i % M), 0.05, m0(Math.floor(i / M))), i >= M * (M - 1) && i % M < n ? "#ffffff" : mc[i]); mos.done(); if (n && t < 12.6) num.at(n, P.set(m0(n - 1), 0.4, ms / 2 + 0.2)); const l = seg(t, 12.6, 13.0); kd.userData.set(l); show(kt, l); }
    };
  }
};

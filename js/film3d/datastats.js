// Film "What is a typical number?" - Mathematics 7, topic 16.6 Using statistics (datastats).
import { THREE, V, clamp, lerp, seg, rng, real, mesh, std, arrow, showArrow, studio, bench, LOOKS } from "./core.js";
import { chip } from "./m8-8-2.js";

const TAU = Math.PI * 2, TH = 0.29, GAP = 1.78, slot = (j) => (j - 2) * GAP;   // thickness of a book, distance between two stacks
LOOKS.datastatsCloth = "float a = sin(q.x * 260.) * .5 + .5, b = sin(q.y * 260.) * .5 + .5, n = fbm(q * 4.); hgt = .0006 * (a + b); tint = vec3(.86 + .07 * a * b + .18 * n);";
LOOKS.datastatsPages = "float l = vn(vec3(q.x * 1.5, q.y * 150., q.z * 1.5)); hgt = .0012 * l; tint = mix(vec3(.80, .74, .62), vec3(1.05, 1.03, .98), l);";
LOOKS.datastatsSoil = "float n = fbm(q * 9.), f = vn(q * 60.); hgt = .02 * n + .008 * f; tint = vec3(.55 + .6 * n + .3 * f);";
const lathe = (p, n = 48) => new THREE.LatheGeometry(p.map((a) => new THREE.Vector2(...a)), n);

// ------------------------------------------------------------------ five stacks of books
const FIRST = [4, 9, 2, 6, 4], RANK = [1, 4, 0, 3, 2], ASK = [5, 3, 8, 1, 3], ASKRANK = [3, 1, 4, 0, 2];   // values as found; the place of each one when they are in order
const MORE = 5, sum = (a) => a.reduce((x, y) => x + y, 0), mean5 = (a) => sum(a) / a.length, LATER = FIRST.map((v, i) => (i === 1 ? v + MORE : v));   // later one friend reads 5 more books: 2, 4, 4, 6, 14
const st = {};
function buildBooks(scene) {
  const g = st.g = new THREE.Group(); scene.add(g); const W = 1.26, D = 0.92, h = TH / 2 - 0.004, s = new THREE.Shape(), t = 0.026;   // the section of the cover, x = depth (spine at the front), y = height
  s.moveTo(-D / 2, h); s.lineTo(D / 2 - 0.05, h); s.quadraticCurveTo(D / 2 + 0.045, h * 0.9, D / 2 + 0.045, 0); s.quadraticCurveTo(D / 2 + 0.045, -h * 0.9, D / 2 - 0.05, -h); s.lineTo(-D / 2, -h); s.lineTo(-D / 2, -h + t); s.lineTo(D / 2 - 0.06, -h + t); s.quadraticCurveTo(D / 2 + 0.015, -h * 0.75, D / 2 + 0.015, 0); s.quadraticCurveTo(D / 2 + 0.015, h * 0.75, D / 2 - 0.06, h - t); s.lineTo(-D / 2, h - t); s.lineTo(-D / 2, h);
  const cg = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 10 }); cg.translate(0, 0, -W / 2); cg.rotateY(-Math.PI / 2); const pg = new THREE.BoxGeometry(W - 0.07, 2 * (h - t) - 0.002, D - 0.05); pg.translate(0, 0, -0.012);
  const band = new THREE.ExtrudeGeometry((() => { const b = new THREE.Shape(); b.moveTo(D / 2 - 0.045, h + 0.001); b.quadraticCurveTo(D / 2 + 0.049, h * 0.9, D / 2 + 0.049, 0); b.quadraticCurveTo(D / 2 + 0.049, -h * 0.9, D / 2 - 0.045, -h - 0.001); b.lineTo(D / 2 - 0.05, 0); return b; })(), { depth: 0.022, bevelEnabled: false, curveSegments: 10 }); band.rotateY(-Math.PI / 2);
  const cols = ["#8f2f2a", "#24507a", "#2f6b4c", "#c08a2e", "#5b3a66", "#2d7d86", "#a8552d", "#39424e"].map((c) => real("datastatsCloth", c, { roughness: 0.62, clearcoat: 0.15 })), pages = real("datastatsPages", "#efe6d0", { roughness: 0.9 }), gold = std("#e3bd62", { metalness: 0.85, roughness: 0.32 }), R = rng(17);
  st.b = [...Array(25 + MORE)].map((_, k) => { const b = new THREE.Group(); g.add(b); mesh(cg, cols[(k * 5 + (k >> 2)) % 8], b); mesh(pg, pages, b).castShadow = false; for (const x of [-0.5, -0.44, 0.47, 0.53]) mesh(band, gold, b, x, 0, 0).castShadow = false; const p = mesh(new THREE.BoxGeometry(0.34 + 0.2 * R(), 0.05, 0.012), gold, b, 0, 0, D / 2 + 0.043); p.castShadow = false; b.userData = { r: (R() - 0.5) * 0.12, x: (R() - 0.5) * 0.05, z: (R() - 0.5) * 0.05, f: R() < 0.35 }; return b; });
  // number cards: folded card standing in front of each stack
  st.map = [...Array(FIRST[1] + MORE + 1)].map((_, n) => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = "#fbf7ec"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#c9bd9f"; x.lineWidth = 8; x.strokeRect(14, 14, 228, 228); x.fillStyle = "#1d2b45"; x.font = "bold 180px Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), 128, 140); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; });
  st.c = [0, 1, 2, 3, 4].map(() => { const c = new THREE.Group(); g.add(c); const f = mesh(new THREE.BoxGeometry(0.46, 0.5, 0.012), [...Array(6)].map((_, k) => new THREE.MeshStandardMaterial(k === 4 ? { map: st.map[0], roughness: 0.8 } : { color: "#efe8d6", roughness: 0.8 })), c, 0, 0.24, 0.07); f.rotation.x = -0.28; const b = mesh(new THREE.BoxGeometry(0.46, 0.5, 0.012), std("#efe8d6"), c, 0, 0.24, -0.07); b.rotation.x = 0.28; c.userData = f; return c; });
  st.a = [0, 1, 2, 3, 4].map((j) => { const a = arrow(V(0, 0.95, 0), V(0, 0.12, 0), "#ff9a2e"); g.add(a); return a; }); st.med = arrow(V(0, 1.05, 0), V(0, 0.12, 0), "#4dabf7"); g.add(st.med);
  st.line = mesh(new THREE.BoxGeometry(9.0, 0.03, 0.03), std("#ffd43b", { emissive: "#ffc107", emissiveIntensity: 0.7 }), g, 0, 0, 0.62); st.line.castShadow = false; st.low = mesh(new THREE.BoxGeometry(1, 0.03, 0.03), st.line.material, g, 0, 0, 0.62); st.low.castShadow = false; st.up = arrow(V(0, 0, 0), V(0, 7 * TH, 0), "#ff9a2e"); g.add(st.up);
  st.mean = [FIRST, LATER].map((v) => chip(g, "mean " + mean5(v), { h: 0.085, bg: "#8a6400" })); st.mdn = chip(g, "median " + [...LATER].sort((a, b) => a - b)[2], { h: 0.085, bg: "#1762a8" });
}
const lay = (b, x, y, z, turn = 0) => { const u = b.userData; b.visible = true; b.position.set(x + u.x, y + TH / 2, z + u.z); b.rotation.set(0, u.r + (u.f ? 0 : 0) + turn, 0); };
/** val = heights, rank = places in order, sort 0..1, share = seconds of sharing (-1 = none), cards 0..1 */
function stacks(val, rank, sort, share = -1, cards = 1) {
  let n = 0; st.b.forEach((b) => { b.visible = false; }); const X = val.map((_, i) => lerp(slot(i), slot(rank[i]), sort)), Z = val.map((_, i) => { const d = rank[i] - i; return d ? Math.sign(d) * 1.45 * Math.sin(Math.PI * sort) : 0; });
  // sharing out 2, 4, 4, 6, 9: [from place, level, to place, level]
  const MV = [[4, 8, 0, 2], [4, 7, 0, 3], [4, 6, 0, 4], [4, 5, 1, 4], [3, 5, 2, 4]];
  val.forEach((v, i) => { for (let l = 0; l < v; l++) { const b = st.b[n++], m = share >= 0 ? MV.findIndex((q) => q[0] === rank[i] && q[1] === l) : -1; let x = X[i], y = l * TH, z = Z[i]; if (m >= 0) { const u = seg(share, m * 1.15, m * 1.15 + 1.9), q = MV[m], top = Math.max(y, 9 * TH) + 0.55 - 0.12 * m; x = lerp(x, slot(q[2]), seg(u, 0.12, 0.88)); y = u < 0.5 ? lerp(y, top, seg(u, 0, 0.42)) : lerp(top, q[3] * TH, seg(u, 0.58, 1)); } lay(b, x, y, z); } });
  if (sort > 0 && sort < 1) cards *= 1 - clamp(Math.sin(Math.PI * sort) * 4);
  st.c.forEach((c, i) => { c.visible = cards > 0.05; c.position.set(X[i], 0, Z[i] + 1.0); c.scale.setScalar(Math.max(0.01, cards)); const done = share > 7.4; c.userData.material[4].map = st.map[done ? 5 : val[i]]; });
}
const hideMarks = () => { [...st.a, st.med, st.up].forEach((a) => showArrow(a, 0)); st.line.visible = st.low.visible = false; };
const point = (a, j, h, p) => { showArrow(a, p); a.position.set(slot(j), h * TH + 0.98, 0); };

// ------------------------------------------------------------------ two trays of seedlings; 10 cm = 1 unit
const pl = {}, SOIL = 0.6, TRAYS = [[9, 10, 11, 10, 10], [6, 14, 10, 6, 14]], TRX = [-2.3, 2.3];
function buildPlants(scene) {
  const g = pl.g = new THREE.Group(); scene.add(g); const clay = real("clay", "#b9643f", { roughness: 0.9, side: THREE.DoubleSide }), soil = real("datastatsSoil", "#3d2a1c", { roughness: 1 }), stem = std("#7fa04a", { roughness: 0.6 }), leafM = [std("#4f8a34", { side: THREE.DoubleSide, roughness: 0.5 }), std("#69a043", { side: THREE.DoubleSide, roughness: 0.5 })], R = rng(8);
  const pot = lathe([[0.0001, 0.02], [0.24, 0.0], [0.25, 0.02], [0.325, 0.5], [0.355, 0.5], [0.365, 0.53], [0.365, 0.66], [0.35, 0.68], [0.325, 0.67], [0.315, 0.56], [0.3, 0.5]], 48), dirt = lathe([[0.31, SOIL - 0.02], [0.2, SOIL], [0.0001, SOIL + 0.005]], 32);
  const lf = new THREE.PlaneGeometry(1, 1, 12, 8); { const p = lf.attributes.position; for (let k = 0; k < p.count; k++) { const u = p.getX(k) + 0.5, v = p.getY(k) * 2, w = 0.36 * Math.pow(Math.sin(Math.PI * Math.min(0.998, 0.02 + 0.97 * Math.pow(u, 0.72))), 0.85); p.setXYZ(k, u, 0.16 * Math.sin(u * 2.7) - 0.26 * u * u + 0.10 * Math.abs(v) * w * 2.2, v * w); } lf.computeVertexNormals(); }
  const wood = real("wood", "#a9784c", { roughness: 0.7 }), cv = document.createElement("canvas"); cv.width = 128; cv.height = 1024; const x = cv.getContext("2d"); x.fillStyle = "#edc978"; x.fillRect(0, 0, 128, 1024); x.fillStyle = "#2a1a0c"; x.font = "bold 46px Arial"; x.textAlign = "center"; for (let k = 0; k <= 17; k++) { const y = 1024 - 30 - k * 56; x.fillRect(0, y - 2, k % 5 ? 34 : 60, 5); if (k % 5 === 0) x.fillText(String(k), 92, y + 16); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  TRAYS.forEach((T, a) => {
    const X = TRX[a]; mesh(new THREE.BoxGeometry(4.3, 0.06, 0.95), wood, g, X, 0.03, 0); for (const z of [-0.5, 0.5]) mesh(new THREE.BoxGeometry(4.36, 0.24, 0.05), wood, g, X, 0.12, z); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.05, 0.24, 1.0), wood, g, X + s * 2.17, 0.12, 0);
    const rl = mesh(new THREE.BoxGeometry(0.22, 1.83, 0.03), [0, 1, 2, 3, 4, 5].map((k) => (k === 4 ? new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }) : std("#d6ac58"))), g, X - 2.03, SOIL - 0.054 + 0.915, 0.36); mesh(new THREE.BoxGeometry(0.1, 0.6, 0.03), std("#d6ac58"), g, X - 2.03, 0.3, 0.35); rl.castShadow = true;   // 0 at the level of the soil
    T.forEach((h, i) => {
      const px = X - 1.5 + i * 0.8, H = h / 10; mesh(pot, clay, g, px, 0.06, 0); mesh(dirt, soil, g, px, 0.0, 0); const q = new THREE.Group(); g.add(q); q.position.set(px, SOIL, 0); const b = (R() - 0.5) * 0.10, top = H - 0.03, C = new THREE.CatmullRomCurve3([V(0, -0.05, 0), V(b, top * 0.35, b * 0.5), V(-b * 0.6, top * 0.7, 0.01), V(0, top, 0)]); mesh(new THREE.TubeGeometry(C, 24, 0.017 + 0.007 * H, 8), stem, q);
      const n = Math.max(2, Math.round(h / 2.6)); for (let k = 0; k < n; k++) { const f = lerp(0.42, 0.97, n > 1 ? k / (n - 1) : 1), at = C.getPoint(f), L = 0.42 * (1.05 - 0.45 * f) * (0.85 + 0.3 * R()), a0 = k * TAU / 4 + 0.5 * R(); for (const s of [0, Math.PI]) { const o = mesh(lf, leafM[(k + (s ? 1 : 0)) % 2], q, at.x, at.y, at.z); o.scale.setScalar(L); o.rotation.set(0, a0 + s, 0.12 + 0.15 * R(), "YXZ"); } }
      for (const s of [0.4, 2.5, 4.6]) { const o = mesh(lf, leafM[1], q, 0, top - 0.055, 0); o.scale.setScalar(0.115); o.rotation.set(0, s, 0.75, "YXZ"); }
    });
  });
  pl.line = mesh(new THREE.BoxGeometry(9.4, 0.026, 0.026), std("#ffd43b", { emissive: "#ffc107", emissiveIntensity: 0.7 }), g, 0.05, SOIL + 1, 0.42); pl.line.castShadow = false;
  pl.a = TRAYS.map((T, a) => { const lo = Math.min(...T) / 10, hi = Math.max(...T) / 10, X = TRX[a] + 2.0, G = new THREE.Group(); g.add(G); const m = std("#ff9a2e", { emissive: "#ff7a10", emissiveIntensity: 0.5 }); mesh(new THREE.BoxGeometry(0.05, hi - lo, 0.05), m, G, X, SOIL + (lo + hi) / 2, 0.4); for (const y of [lo, hi]) mesh(new THREE.BoxGeometry(0.3, 0.035, 0.05), m, G, X, SOIL + y, 0.4); G.traverse((o) => { o.castShadow = false; }); return G; });
  pl.r = TRAYS.map((T) => { const hi = Math.max(...T), lo = Math.min(...T); return chip(g, `${hi} − ${lo} = ${hi - lo} cm`, { h: 0.085, bg: "#9c4a00" }); }); const T = TRAYS[1], times = (v) => T.filter((q) => q === v).length, most = Math.max(...T.map(times));
  pl.m = T.map((v, i) => ({ v, i })).filter((q) => times(q.v) === most).map(({ v, i }) => { const a = arrow(V(0, 0.62, 0), V(0, 0.1, 0), "#ff9a2e"); g.add(a); return { a, x: TRX[1] - 1.5 + i * 0.8, y: SOIL + v / 10, c: chip(g, v + " cm", { h: 0.075, bg: "#9c4a00" }) }; });
}

const HOME = [[0.4, 3.3, 9.5], [0, 1.15, 0]];
export default {
  id: "datastats", title: { en: "Mode, median, mean and range", vi: "Mốt, trung vị, trung bình và khoảng biến thiên" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "Each pile shows the books one friend read. Which number describes the whole group well?", vi: "Mỗi chồng là số sách một bạn đã đọc. Số nào đại diện tốt cho cả nhóm?", caps: [[0.8, 9, "Books read by five friends"], [3.2, 9, "How many is <b>typical</b>?"]], cam: [[0, [-5.0, 3.6, 8.8], [-0.8, 1.2, 0]], [9, ...HOME]] },
    { name: "In order", dur: 15, stack: true, en: "First put the values in order. The mode is the one that appears most often, and the median is the one in the middle.", vi: "Xếp theo thứ tự trước đã. Mốt là giá trị xuất hiện nhiều nhất, trung vị là giá trị đứng giữa.", caps: [[5.6, 15, "<b class='hi'>Mode</b>: most common <i>→</i> <b>4</b>"], [9.8, 15, "<b class='lo'>Median</b>: the middle <i>→</i> <b>4</b>"], [0.8, 5.2, "Put them in <b>order</b>."]], cam: [[0, ...HOME], [5, [0, 4.2, 9.6], [0, 1.15, 0]], [15, [-0.8, 3.1, 9.5], [0, 1.2, 0]]] },
    { name: "Mean", dur: 14, stack: true, en: "For the mean, put all 25 books together and share them equally between five friends. Each friend gets five books.", vi: "Trung bình: gom lại rồi chia đều. 2 + 4 + 4 + 6 + 9 = 25 quyển, chia cho 5 bạn.", caps: [[0.8, 14, "Share the books <b>equally</b>."], [9.0, 14, "<b>Mean</b> = 25 ÷ 5 = <b class='big'>5</b>"]], cam: [[0, [-0.8, 3.1, 9.8], [0, 1.45, 0]], [8.6, [0.6, 3.1, 9.6], [0, 1.4, 0]], [14, [1.0, 2.8, 9.0], [0, 1.0, 0]]] },
    { name: "Which average?", dur: 13, flow: true, stack: true, en: "The mean uses every value, so it goes up. The median does not change. To find the most common value, choose the mode.", vi: "Một bạn đọc thêm 5 quyển: trung bình phụ thuộc vào mọi giá trị nên tăng từ 5 lên 6, trung vị vẫn là 4. Muốn biết giá trị hay gặp nhất thì chọn mốt.", caps: [[0.8, 4.4, "Now one friend reads <b>5 more</b> books."], [4.6, 8.6, "<b>Mean</b>: 5 <i>→</i> 6"], [6.2, 8.6, "<b class='lo'>Median</b>: still 4"], [8.8, 13, "One very large value? Choose the <b class='lo'>median</b>."]], cam: [[0, [1.0, 3.2, 11.6], [0, 1.55, 0]], [4, [0.2, 3.3, 12.2], [0, 1.65, 0]], [13, [-0.8, 3.2, 11.8], [0, 1.62, 0]]] },
    { name: "Range", dur: 15, stack: true, flow: true, en: "Both trays have a mean of 10 centimetres. With a larger range, the plant heights vary more. The right tray has two modes, so it is bimodal.", vi: "Cùng trung bình 10 cm, nhưng khoảng biến thiên lớn hơn thì cây cao thấp khác nhau nhiều hơn. Khay phải có hai mốt, 6 cm và 14 cm.", caps: [[0.8, 4.8, "Same mean: <b>10 cm</b>"], [5.0, 10.0, "<b class='hi'>Range</b> = largest − smallest"], [7.8, 10.0, "Larger range: more variation"], [10.2, 15, "Two modes, 6 cm and 14 cm: <b>bimodal</b>"]], cam: [[0, [-3.4, 2.4, 7.2], [-1.6, 0.95, 0]], [4.5, [0, 2.5, 9.9], [0, 0.95, 0]], [10, [0.4, 2.4, 9.8], [0, 0.95, 0]], [12, [1.7, 2.6, 8.6], [2.0, 1.25, 0]], [15, [1.9, 2.6, 8.5], [2.05, 1.25, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "What is the median here? Be careful: the piles are not in order yet.", ans: "In order, the middle value is three.", vi: "Cẩn thận: các chồng sách chưa được xếp theo thứ tự.", caps: [[0.6, 10, "Five other friends"], [2.0, 10, "What is the <b>median</b>?"], [10.5, 14, "Put them in order first: <b class='big'>3</b>"]], cam: [[0, [-1.0, 3.3, 9.6], [0, 1.15, 0]], [10, [0.8, 3.3, 9.6], [0, 1.15, 0]], [14, [0.2, 3.6, 9.4], [0, 1.2, 0]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S; scene.add(bench(22, 9, "#7d5638")); buildBooks(scene); buildPlants(scene); const warm = studio("#8a7c6a", "#4c4136", "#1f1914"), cool = studio("#a9c0b4", "#5f7d72", "#24352f"); S.key.position.set(4, 9, 8); S.rim.intensity = 1.0; S.hemi.intensity = 0.75; scene.environmentIntensity = 0.9; Object.assign(S.key.shadow.camera, { left: -6.5, right: 6.5 }); S.key.shadow.camera.updateProjectionMatrix();
    return function frame(k, t) {
      const p = k === 4, P = V(0, 0, 0); pl.g.visible = p; st.g.visible = !p; scene.background = p ? cool : warm; hideMarks(); [...st.mean, st.mdn].forEach((c) => c.at(cam, P, 0));
      if (p) {
        const q = seg(t, 1.6, 3.0), r = seg(t, 5.2, 6.4) * (1 - seg(t, 10.2, 10.7)); pl.line.visible = q > 0.01; pl.line.scale.x = Math.max(0.01, q); pl.a.forEach((a) => { a.visible = r > 0.01; a.scale.x = 1; a.position.z = 0.6 * (1 - r); }); pl.r.forEach((c, i) => c.at(cam, P.set(TRX[i] + (i ? 0.75 : 1.2), SOIL + 1.72, 0.45), seg(t, 6.2 + i * 0.5, 6.8 + i * 0.5) * (1 - seg(t, 10.0, 10.4))));
        pl.m.forEach((m, i) => { const u = seg(t, 10.6 + (i % 2) * 0.9 + (i > 1 ? 0.3 : 0), 11.3 + (i % 2) * 0.9 + (i > 1 ? 0.3 : 0)); showArrow(m.a, u); m.a.position.set(m.x, m.y + 0.62, 0); m.c.at(cam, P.set(m.x, m.y + 0.78, 0), u); }); return;
      }
      if (k === 0) stacks(FIRST, RANK, 0);
      else if (k === 1) { stacks(FIRST, RANK, seg(t, 1.2, 4.8)); const a = seg(t, 5.6, 6.4) * (1 - seg(t, 9.0, 9.6)); point(st.a[1], 1, 4, a); point(st.a[2], 2, 4, a); point(st.med, 2, 4, seg(t, 9.8, 10.7)); }
      else if (k === 2) { stacks(FIRST, RANK, 1, Math.max(0, t - 1.6), t < 1.4 ? 1 - seg(t, 0.6, 1.4) : seg(t, 9.0, 9.8)); const q = seg(t, 8.6, 9.8); st.line.visible = q > 0.01; st.line.scale.x = Math.max(0.01, q); st.line.position.y = 5 * TH + 0.012; }
      else if (k === 3) {
        stacks(FIRST, RANK, 1); let on = 0; for (let e = 0; e < MORE; e++) { const u = seg(t, 1.0 + e * 0.5, 1.9 + e * 0.5), b = st.b[25 + e], y = (FIRST[1] + e) * TH; if (u <= 0) continue; lay(b, slot(4) + 1.6 * (1 - seg(u, 0, 0.7)), y + lerp(1.0, 0, seg(u, 0.4, 1)), 0); if (u > 0.98) on++; } st.c[1].userData.material[4].map = st.map[FIRST[1] + on];
        const m = [FIRST, LATER].map(mean5), u = seg(t, 4.8, 6.0), y = lerp(m[0], m[1], u) * TH + 0.012; st.line.visible = true; st.line.scale.x = 1; st.line.position.y = y; st.mean.forEach((c, i) => c.at(cam, P.set(slot(0) - 0.55, y + 0.33, 0.62), (i ? u > 0.5 : u <= 0.5) ? 1 : 0)); point(st.med, 2, 4, 1); st.mdn.at(cam, P.set(slot(2), 4 * TH + 1.25, 0), 1);
      }
      else { const q = t > 10 ? seg(t, 10.1, 12.6) : 0; stacks(ASK, ASKRANK, q); point(st.med, 2, 3, seg(t, 12.6, 13.2)); }
    };
  }
};

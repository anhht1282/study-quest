// Film "Adding mixed numbers" - Mathematics 7, section 7.2 (fractionbars): chocolate bars of 12 squares. Step 1 whole numbers (estimate), step 2 fractions, step 3 both parts.
// Every number on the cards and in the captions is worked out from the counts in A, B and QA, QB.
import { THREE, V, clamp, lerp, seg, rng, real, mesh, sphere, studio, LOOKS } from "./core.js";

LOOKS.fbChoc = `float n = fbm(q * 3.), f = vn(q * 45.); hgt = .0022 * f; tint = vec3(.86 + .3 * n);`;
LOOKS.fbMarble = `float n = fbm(q * .55 + 1.7 * fbm(q * .9)), v = pow(1. - abs(2. * n - .95), 9.), m = fbm(q * 2.); hgt = 0.; tint = mix(vec3(1.03, 1.02, 1.), vec3(.60, .63, .68), clamp(v * .8 + .22 * m, 0., 1.));`;
LOOKS.fbFoil = `float n = fbm(q * 7.), m = vn(q * vec3(23., 9., 31.)); hgt = .035 * n + .012 * m; tint = vec3(.8 + .35 * n);`;
LOOKS.fbBean = `float n = fbm(q * vec3(4., 14., 14.)); hgt = .02 * n; tint = vec3(.6 + .8 * n);`;

// ------------------------------------------------------------------ the numbers
const PER = 12, COLS = 6, gcd = (a, b) => b ? gcd(b, a % b) : a;                       // one bar = 6 columns of 2 squares
const A = { w: 1, n: 5, d: 6 }, B = { w: 2, n: 7, d: 12 }, QA = { w: 1, n: 1, d: 2 }, QB = { w: 1, n: 7, d: 12 };
const sq = (m) => m.n * PER / m.d;                                                      // squares in the fraction part
/** the three steps of the book: whole numbers, fractions (improper -> mixed), both parts */
function add(a, b) { const w = a.w + b.w, s = sq(a) + sq(b), one = Math.floor(s / PER), r = s % PER, g = gcd(r, PER); return { w, s, one, r, n: r / g, d: PER / g, total: w + one }; }
const R1 = add(A, B), R2 = add(QA, QB);

const F = (n, d) => `<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.05;font-size:.9em;margin:0 .12em"><span style="display:block;border-bottom:.08em solid;padding:0 .1em">${n}</span><span style="display:block">${d}</span></span>`, M = (w, n, d) => `${w}${F(n, d)}`;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
/** a card that faces the camera: whole number and / or fraction; h = its height */
function card(w, n, d, h, col = "#23303c", bg = "rgba(255,252,242,.97)") {
  const H = 256, f = (s) => "800 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif", m = document.createElement("canvas").getContext("2d"), wide = (t, s) => { m.font = f(s); return m.measureText(t).width; }, S = n ? 150 : 176, s = 96, a = w === "" ? 0 : wide(String(w), S), b = n ? Math.max(wide(String(n), s), wide(String(d), s)) + 22 : 0, W = Math.max(200, Math.round(a + b + (a && b ? 14 : 0) + 76));
  const t = canvasTex(W, H, (g) => { g.fillStyle = bg; g.beginPath(); g.roundRect(5, 5, W - 10, H - 10, 46); g.fill(); g.strokeStyle = "#caa35a"; g.lineWidth = 7; g.stroke(); g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; let x = (W - a - b - (a && b ? 14 : 0)) / 2; if (a) { g.font = f(S); g.fillText(w, x + a / 2, H / 2 + 8); x += a + 14; } if (b) { g.font = f(s); g.fillText(n, x + b / 2, H / 2 - 54); g.fillText(d, x + b / 2, H / 2 + 62); g.fillRect(x, H / 2 - 5, b, 10); } });
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); o.scale.set(h * W / H, h, 1); o.renderOrder = 30; o.userData.s = o.scale.clone(); return o;
}

// ------------------------------------------------------------------ the chocolate
const U = 0.6, BW = COLS * U, BD = 2 * U;
/** one square: a flat foot of exactly U x U (feet touch in a bar) and a raised block with sloping sides */
function squareGeo() {
  const a = U / 2 - 0.105, r = 0.05, s = new THREE.Shape(); s.moveTo(-a + r, -a); s.lineTo(a - r, -a); s.quadraticCurveTo(a, -a, a, -a + r); s.lineTo(a, a - r); s.quadraticCurveTo(a, a, a - r, a); s.lineTo(-a + r, a); s.quadraticCurveTo(-a, a, -a, a - r); s.lineTo(-a, -a + r); s.quadraticCurveTo(-a, -a, -a + r, -a);
  const top = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.085, bevelThickness: 0.13, bevelSegments: 5, curveSegments: 6 }); top.rotateX(-Math.PI / 2); top.translate(0, 0.19, 0); const foot = new THREE.BoxGeometry(U, 0.14, U).toNonIndexed(); foot.translate(0, 0.07, 0);
  const G = new THREE.BufferGeometry(); for (const k of ["position", "normal"]) { const p = foot.attributes[k].array, q = top.attributes[k].array, u = new Float32Array(p.length + q.length); u.set(p); u.set(q, p.length); G.setAttribute(k, new THREE.BufferAttribute(u, 3)); } return G;
}
/** place of square i in a bar whose middle is 0: column by column, two in each; gx, gz = gaps after breaking */
const spot = (i, gx = 0, gz = 0) => { const c = Math.floor(i / 2), r = i % 2; return [(c - (COLS - 1) / 2) * (U + gx), (r ? 1 : -1) * (U + gz) / 2]; };
function kitchen(scene) {
  const g = new THREE.Group(), R = rng(13); scene.add(g); mesh(new THREE.BoxGeometry(44, 0.3, 26), real("fbMarble", "#eef0f0", { roughness: 0.18, clearcoat: 0.6 }), g, 0, -0.15, 0);
  const geo = squareGeo(), mat = { milk: real("fbChoc", "#6d3718", { roughness: 0.36, clearcoat: 0.35, clearcoatRoughness: 0.35 }), dark: real("fbChoc", "#2c150c", { roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.3 }) }, pool = { milk: [], dark: [] }; for (const [id, n] of [["milk", 24], ["dark", 36]]) for (let k = 0; k < n; k++) pool[id].push(mesh(geo, mat[id], g));
  const fg = new THREE.PlaneGeometry(BW + 0.42, BD + 0.42, 60, 24); fg.rotateX(-Math.PI / 2); const p = fg.attributes.position; for (let i = 0; i < p.count; i++) { const e = Math.max(Math.abs(p.getX(i)) / (BW / 2 + 0.21), Math.abs(p.getZ(i)) / (BD / 2 + 0.21)); p.setY(i, 0.010 + 0.012 * R() + 0.13 * Math.pow(clamp((e - 0.88) / 0.12), 2) * (0.7 + 0.6 * R())); } fg.computeVertexNormals(); const fm = real("fbFoil", "#e9b949", { metalness: 0.75, roughness: 0.32, side: THREE.DoubleSide }), foil = Array.from({ length: 5 }, () => mesh(fg, fm, g));
  const bm = real("fbBean", "#7a4526", { roughness: 0.6 }), bg = sphere(0.24, 24, 16); bg.scale(1.35, 0.55, 0.72); [[-7.7, -4.2], [-7.1, -4.6], [-8.3, -4.75], [7.9, -4.3], [8.5, -4.7], [7.3, -4.9]].forEach(([x, z], k) => { mesh(bg, bm, g, x, 0.13, z).rotation.y = k * 1.3; }); let use = {};
  return { reset() { use = { milk: 0, dark: 0, foil: 0 }; for (const id in pool) pool[id].forEach((o) => { o.visible = false; }); foil.forEach((o) => { o.visible = false; }); },
    foil(x, z, y = 0) { const o = foil[use.foil++]; o.visible = true; o.position.set(x, y, z); },
    one(id, x, y, z) { const o = pool[id][use[id]++]; o.visible = true; o.position.set(x, y + 0.028, z); },
    /** squares i0..i1 of a bar at x, z */
    bar(id, x, z, i0 = 0, i1 = PER, y = 0, gx = 0, gz = 0) { for (let i = i0; i < i1; i++) { const s = spot(i, gx, gz); this.one(id, x + s[0], y, z + s[1]); } } };
}

const X = [-3.4, 0.9, 5.2], Z1 = -1.3, Z2 = 0.95, FA = [-1.7, Z2], FB = [4.2, Z2], TOP = [-0.1, 12.2, 9.4], LK = [-0.1, 0, -0.15], NEAR = [0.45, 9.9, 8.3], NL = [0.45, 0, 0.0], ONE = [-2.2, 5.6, 6.2], OL = [-2.2, 0, 0.55];
export default {
  id: "fractionbars", title: { en: "Adding mixed numbers", vi: "Cộng hỗn số" }, poster: 0,
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "Each bar has 12 equal pieces. How many bars are there? These two numbers are mixed numbers.", vi: "Mỗi thanh sô-cô-la có 12 ô bằng nhau. Có hai loại; tất cả là bao nhiêu thanh? Hai số này là hỗn số (mixed numbers).", caps: [[0.7, 9, "How many <b>bars</b> altogether?"], [3.6, 9, `<b>${M(A.w, A.n, A.d)} + ${M(B.w, B.n, B.d)}</b>`]],
      cam: [[0, [-4.6, 6.6, 9.4], [-0.6, 0, 0.1]], [5.6, TOP, LK], [9, TOP, LK]] },
    { name: "Step 1", dur: 13, flow: true, en: "First add the whole numbers: one plus two is three. Five sixths is close to one, so we estimate about four.", vi: `Bước 1: cộng phần nguyên, ${A.w} + ${B.w} = ${R1.w}. ${A.n}/${A.d} gần bằng 1 nên ước lượng tổng khoảng ${R1.w + 1}.`, caps: [[0.6, 7.0, `Step 1: add the <b>whole numbers</b>. ${A.w} + ${B.w} = ${R1.w}`], [7.5, 13, `${F(A.n, A.d)} is close to 1. <b>Estimate</b>: around ${R1.w + 1}`]],
      cam: [[0, TOP, LK], [6.8, TOP, LK], [9.4, [0.0, 11.4, 8.9], LK], [13, [0.0, 11.4, 8.9], LK]] },
    { name: "Equivalent fractions", dur: 13, flow: true, en: "The denominators are different, so break each piece into two. Five sixths becomes ten twelfths, but the amount of chocolate is the same.", vi: `Bước 2: cộng phần phân số. Mẫu số khác nhau, nên bẻ mỗi miếng thành hai ô: ${A.n}/${A.d} = ${sq(A)}/${PER}. Lượng sô-cô-la không đổi.`, caps: [[0.6, 5.0, "Step 2: add the <b>fractions</b>."], [5.5, 13, `<b>Equivalent fractions</b>: ${F(A.n, A.d)} = ${F(sq(A), PER)}`]],
      cam: [[0, [0.0, 11.4, 8.9], LK], [2.6, NEAR, NL], [5.2, ONE, OL], [10, ONE, OL], [12.4, NEAR, NL], [13, NEAR, NL]] },
    { name: "Improper fraction", dur: 14, flow: true, en: "Ten plus seven is seventeen, so we have seventeen twelfths. That is more than one whole bar: one bar and five twelfths.", vi: `Cộng các tử số: ${sq(A)} + ${sq(B)} = ${R1.s}. ${R1.s}/${PER} lớn hơn 1: đủ một thanh (${PER} ô) và còn ${R1.r} ô, nên viết thành hỗn số.`, caps: [[0.6, 6.0, `${F(sq(A), PER)} + ${F(sq(B), PER)} = <b>${F(R1.s, PER)}</b>`], [6.5, 14, `<b>Improper fraction</b> to mixed number: ${F(R1.s, PER)} = <b>${M(R1.one, R1.r, PER)}</b>`]],
      cam: [[0, NEAR, NL], [14, [0.45, 9.6, 8.0], NL]] },
    { name: "Step 3", dur: 11, flow: true, en: "Add the results of step one and step two. The answer is close to our estimate, so it makes sense.", vi: `Bước 3: cộng kết quả của bước 1 và bước 2. Kết quả gần với ước lượng ${R1.w + 1}: hợp lý.`, caps: [[0.6, 4.0, "Step 3: add <b>both parts</b>."], [4.5, 11, `${R1.w} + ${M(R1.one, R1.r, PER)} = <b class='big'>${M(R1.total, R1.n, R1.d)}</b>`]],
      cam: [[0, [0.45, 9.6, 8.0], NL], [3.2, TOP, LK], [11, [-0.1, 11.7, 9.0], LK]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "What is the total? Estimate first, then add the whole numbers and the fractions.", ans: "The answer is three and one twelfth.", vi: "Em ước lượng trước, rồi cộng phần nguyên và phần phân số.", caps: [[0.6, 10, `<b>${M(QA.w, QA.n, QA.d)} + ${M(QB.w, QB.n, QB.d)} = ?</b>`], [10.5, 14, `${R2.w} + ${F(R2.s, PER)} = <b class='big'>${M(R2.total, R2.n, R2.d)}</b>`]],
      cam: [[0, [-2.0, 10.4, 8.2], [-2.0, 0, -0.1]], [10.2, [-2.0, 10.0, 7.9], [-2.0, 0, -0.1]], [12.4, [-0.1, 10.4, 8.2], [-0.1, 0, -0.1]], [14, [-0.1, 10.4, 8.2], [-0.1, 0, -0.1]]] }
  ],
  async build(S) {
    const { scene } = S, K = kitchen(scene); scene.background = studio("#6d6f76", "#3a3c44", "#17181d"); S.key.position.set(-5, 11, 4); S.key.intensity = 2.3; S.hemi.intensity = 0.65; S.rim.intensity = 0.8; S.fill.intensity = 0.7; const C = S.key.shadow.camera; C.left = -10; C.right = 10; C.top = 8; C.bottom = -8; C.updateProjectionMatrix();
    const T = {}, tag = (k, ...a) => { scene.add(T[k] = card(...a)); }; tag("a", A.w, A.n, A.d, 1.5); tag("b", B.w, B.n, B.d, 1.5); tag("w", R1.w, 0, 0, 1.3, "#1766b0"); tag("fa", "", A.n, A.d, 1.35); tag("fa2", "", sq(A), PER, 1.35, "#b45309"); tag("fb", "", B.n, B.d, 1.35); tag("one", R1.one, 0, 0, 1.2, "#b45309"); tag("r", "", R1.r, PER, 1.35, "#b45309"); tag("qa", QA.w, QA.n, QA.d, 1.4); tag("qb", QB.w, QB.n, QB.d, 1.4); tag("sum", R1.total, R1.n, R1.d, 1.9, "#1c7a3a"); tag("q1", R2.total, R2.n, R2.d, 1.8, "#1c7a3a"); for (let k = 1; k <= R1.total; k++) tag("c" + k, k, 0, 0, 0.85, "#ffffff", "#1766b0");
    const show = (k, p, x, z, y = 0.5) => { const o = T[k]; o.visible = p > 0.01; o.position.set(x, y, z); o.scale.copy(o.userData.s).multiplyScalar(Math.max(0.01, p)); }, hop = (q, h) => h * Math.sin(Math.PI * q);
    return function frame(k, t) {
      K.reset(); for (const n in T) T[n].visible = false; const nA = sq(A), nB = sq(B), CG = 0.05;
      if (k <= 1) { // both amounts; then the whole bars go together
        const m = k ? seg(t, 1.4, 4.2) : 0, m2 = k ? seg(t, 1.9, 4.7) : 0, fx = lerp(X[1], FA[0], m2), fz = lerp(Z1, FA[1], m2), gx = lerp(X[2], FB[0], m2);
        K.foil(X[0], Z1); K.bar("milk", X[0], Z1); // whole milk bar stays
        [[X[0], X[1], m2], [X[1], X[2], m]].forEach(([a, b, q]) => { const x = lerp(a, b, q), z = lerp(Z2, Z1, q), y = hop(q, 1.5); K.foil(x, z, y); K.bar("dark", x, z, 0, PER, y); });
        K.foil(fx, fz); for (let c = 0; c < A.n; c++) K.bar("milk", fx, fz, c * 2, c * 2 + 2, 0, CG, 0); K.foil(gx, Z2); K.bar("dark", gx, Z2, 0, nB, 0, CG, CG);
        const o = k ? 1 - seg(t, 0.8, 1.5) : 1; show("a", o * (k ? 1 : seg(t, 1.2, 1.9)), -6.55, Z1); show("b", o * (k ? 1 : seg(t, 2.0, 2.7)), -6.55, Z2); if (k) { show("w", seg(t, 4.9, 5.5), -6.3, Z1); show("fa", seg(t, 5.2, 5.8), FA[0] - 2.75, Z2); show("fb", seg(t, 5.4, 6.0), FB[0] - 2.8, Z2); }
        return;
      }
      if (k === 5) { // quiz: half a bar and 7 squares; six dark squares fill the half
        const a = sq(QA), b = sq(QB), need = PER - a; K.foil(X[0], Z1); K.bar("milk", X[0], Z1); K.foil(X[0], Z2); K.bar("dark", X[0], Z2); K.foil(X[1], Z1); K.bar("milk", X[1], Z1, 0, a); K.foil(X[1], Z2); K.bar("dark", X[1], Z2, 0, b - need);
        for (let i = 0; i < need; i++) { const q = seg(t, 10.7 + i * 0.14, 11.7 + i * 0.14), f = spot(b - need + i), g = spot(a + i); K.one("dark", X[1] + lerp(f[0], g[0], q), hop(q, 0.9), lerp(Z2 + f[1], Z1 + g[1], q)); }
        const o = 1 - seg(t, 10.2, 10.6); show("qa", o, -6.4, Z1); show("qb", o, -6.4, Z2); show("q1", seg(t, 12.6, 13.2), 4.5, 0.1); return;
      }
      // steps 2 and 3: three whole bars behind, the two fractions in front
      X.forEach((x, i) => { K.foil(x, Z1); K.bar(i ? "dark" : "milk", x, Z1); }); const last = k === 4, need = PER - nA, j = last ? seg(t, 1.0, 3.0) : 0, ax = lerp(FA[0], X[0], j), bx = lerp(FB[0], X[1], j);
      K.foil(ax, Z2); K.foil(bx, Z2); const close = k === 3 ? seg(t, 4.6, 5.4) : last ? 1 : 0, g = CG * (1 - close);
      for (let c = 0; c < A.n; c++) { const s = k === 2 ? seg(t, 5.8 + c * 0.42, 6.15 + c * 0.42) : 1, up = k === 2 ? hop(seg(t, 5.7 + c * 0.42, 6.3 + c * 0.42), 0.32) : 0; K.bar("milk", ax, Z2, c * 2, c * 2 + 2, up, g, CG * s * (1 - close)); }
      K.bar("dark", bx, Z2, 0, nB - need, 0, last ? 0 : CG * (1 - close), last ? 0 : CG * (1 - close)); for (let i = 0; i < need; i++) { const q = last ? 1 : k === 3 ? seg(t, 2.0 + i * 0.7, 3.9 + i * 0.7) : 0, f = spot(nB - need + i, CG, CG), e = spot(nA + i, g, g); K.one("dark", lerp(bx + f[0], ax + e[0], q), hop(q, 1.1), Z2 + lerp(f[1], e[1], q)); }
      const la = FA[0] - 2.75, lb = FB[0] - 2.8; if (k === 2) { const s = seg(t, 8.2, 8.8), i = seg(t, 0, 0.01); show("w", i * (1 - seg(t, 1.2, 1.8)), -6.3, Z1); show("fa", 1 - s, la, Z2); show("fa2", s, la, Z2); show("fb", 1 - seg(t, 3.6, 4.4) * (1 - seg(t, 10.4, 11.2)), lb, Z2); }
      else if (k === 3) { const s = seg(t, 1.6, 2.2), u = seg(t, 6.8, 7.4); show("fa2", 1 - s, la, Z2); show("fb", 1 - s, lb, Z2); show("one", u, la, Z2); show("r", u, lb, Z2); }
      else { const o = 1 - seg(t, 0.4, 1.0); show("one", o, la, Z2); show("r", o, lb, Z2); for (let n = 1; n <= R1.total; n++) { const q = seg(t, 3.4 + n * 0.45, 3.8 + n * 0.45), w = n <= R1.w; show("c" + n, q, w ? X[n - 1] : X[0], w ? Z1 : Z2, 0.6); } show("sum", seg(t, 6.0, 6.7), X[2] - 0.1, Z2 + 0.45); }
    };
  }
};

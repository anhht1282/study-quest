// Film "Adding mixed numbers" - Mathematics 7, section 7.2 (fractionbars): chocolate bars cut into twelfths, a pizza in sixths.
import { THREE, V, clamp, lerp, seg, rng, real, mesh, sphere, cyl, std, studio, bench, LOOKS } from "./core.js";

LOOKS.fbChoc = `float n = fbm(q * 3.), f = vn(q * 45.); hgt = .0022 * f; tint = vec3(.86 + .3 * n);`;
LOOKS.fbMarble = `float n = fbm(q * .55 + 1.7 * fbm(q * .9)), v = pow(1. - abs(2. * n - .95), 9.), m = fbm(q * 2.); hgt = 0.; tint = mix(vec3(1.03, 1.02, 1.), vec3(.60, .63, .68), clamp(v * .8 + .22 * m, 0., 1.));`;
LOOKS.fbFoil = `float n = fbm(q * 7.), m = vn(q * vec3(23., 9., 31.)); hgt = .035 * n + .012 * m; tint = vec3(.8 + .35 * n);`;
LOOKS.fbPizza = `float r = length(q.xz), n = fbm(q * 5.), s = smoothstep(.56, .70, fbm(q * 7.5 + 3.)), f = vn(q * 34.); float rim = smoothstep(1.62, 1.72, r + .06 * n); vec3 ch = mix(vec3(.98, .66, .20), vec3(.92, .44, .09), n * 1.2); ch = mix(ch, vec3(.62, .30, .10), s * .7); vec3 to = mix(ch, vec3(.80, .20, .06), smoothstep(1.50, 1.62, r + .1 * n)); vec3 cr = mix(vec3(.80, .47, .18), vec3(.40, .18, .06), smoothstep(.42, .78, fbm(q * 4. + 9.)) ); tint = mix(to, cr, rim); hgt = (1. - rim) * .035 * n + .008 * f;`;
LOOKS.fbMeat = `vec2 c = cells(q * 15.); float e = smoothstep(.12, .3, c.x), n = vn(q * 30.); hgt = .008 * n; tint = mix(vec3(1.5, 1.9, 1.7), vec3(1.), e) * (.85 + .3 * n);`;
const U = 0.62, HT = 0.36, DP = 1.24, X0 = -3.35, FONT = "'Segoe UI', Arial, sans-serif", x = (u) => X0 + u * U;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function plate(w, h, d, r, bev = 0.03) {
  const s = new THREE.Shape(), a = w / 2 - bev, b = h / 2 - bev; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 10 }); g.translate(0, 0, bev); return g;
}
/** a card with fractions; show(i) picks one: [["2","3"], ["8","12"]] */
function card(list, parent) {
  const g = new THREE.Group(), m = list.map(([n, d]) => { const t = canvasTex(300, 400, (c) => { c.fillStyle = "#fdf8ea"; c.beginPath(); c.roundRect(4, 4, 292, 392, 40); c.fill(); c.strokeStyle = "#caa35a"; c.lineWidth = 7; c.stroke(); c.fillStyle = "#23303c"; c.font = "800 158px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; if (d) { c.fillText(n, 150, 112); c.fillText(d, 150, 304); c.fillRect(54, 193, 192, 14); } else { c.font = "800 250px " + FONT; c.fillText(n, 150, 214); } }); const o = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.28), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8 })); o.rotation.x = -Math.PI / 2; o.position.y = 0.03; o.receiveShadow = true; g.add(o); return o; }); parent.add(g);
  g.show = (i) => { g.visible = i >= 0; m.forEach((o, k) => { o.visible = k === i; }); }; return g;
}

function buildChoc(scene, R) {
  const T = { g: new THREE.Group(), P: { milk: [], dark: [] }, B: {}, foil: [] }, g = T.g; scene.add(g); mesh(new THREE.BoxGeometry(26, 0.3, 16), real("fbMarble", "#eef0f0", { roughness: 0.18, clearcoat: 0.6 }), g, 0, -0.15, 0);
  const milk = real("fbChoc", "#6a3517", { roughness: 0.36, clearcoat: 0.35, clearcoatRoughness: 0.35 }), dark = real("fbChoc", "#2c150c", { roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.3 }), blk = (n) => { const b = plate(n * U - 0.02, DP, HT, 0.05, 0.085); b.rotateX(-Math.PI / 2); return b; }, small = blk(1);
  for (const [id, m] of [["milk", milk], ["dark", dark]]) for (let k = 0; k < 24; k++) T.P[id].push(mesh(small, m, g));
  T.B.milk = [0, 1].map(() => mesh(blk(4), milk, g)); T.B.dark = [mesh(blk(3), dark, g)];
  const fg = new THREE.PlaneGeometry(12 * U + 0.5, DP + 0.46, 90, 22); fg.rotateX(-Math.PI / 2); const p = fg.attributes.position; for (let i = 0; i < p.count; i++) { const e = Math.max(Math.abs(p.getX(i)) / (6 * U + 0.25), Math.abs(p.getZ(i)) / (DP / 2 + 0.23)); p.setY(i, 0.012 + 0.016 * R() + 0.16 * Math.pow(clamp((e - 0.86) / 0.14), 2) * (0.7 + 0.6 * R())); } fg.computeVertexNormals(); const fm = real("fbFoil", "#e9b949", { metalness: 0.75, roughness: 0.32, side: THREE.DoubleSide }); for (let k = 0; k < 3; k++) T.foil.push(mesh(fg, fm, g, x(6), 0, 0));
  // cutter: steel bar with three blades one piece apart and a wooden handle
  const K = T.cut = new THREE.Group(), st = std("#dfe5e8", { metalness: 0.45, roughness: 0.25 }); g.add(K); for (let k = -1; k <= 1; k++) { mesh(new THREE.BoxGeometry(0.018, 0.75, DP + 0.3), st, K, k * U, 0.375, 0); } mesh(plate(3 * U, 0.2, 0.16, 0.05, 0.03), st, K, 0, 0.8, -0.08); for (const s of [-1, 1]) { const b = plate(3 * U, 0.14, 0.1, 0.04, 0.02); mesh(b, st, K, 0, 0.74, s * (DP / 2 + 0.12) - 0.05); }
  const sp = mesh(new THREE.BoxGeometry(0.14, 0.12, DP + 0.3), st, K, 0, 0.8, 0); sp.castShadow = true; mesh(cyl(0.05, 0.05, 0.4, 16), st, K, 0, 1.02, 0); const hd = new THREE.CapsuleGeometry(0.15, 1.1, 8, 24); hd.rotateX(Math.PI / 2); mesh(hd, real("wood", "#7a3f22", { roughness: 0.4, clearcoat: 0.4 }), K, 0, 1.3, 0);
  T.cA = card([["2", "3"], ["8", "12"], ["11", "12"], ["1", "3"], ["4", "12"], ["7", "12"]], g); T.cB = card([["1", "4"], ["3", "12"]], g); T.w = [0, 1].map(() => card([["1", ""]], g));
  T.reset = () => { for (const id of ["milk", "dark"]) { T.P[id].forEach((o) => { o.visible = false; }); T.B[id].forEach((o) => { o.visible = false; }); } T.foil.forEach((f) => { f.visible = false; }); K.visible = false; T.cA.show(-1); T.cB.show(-1); T.w.forEach((c) => c.show(-1)); };
  /** n small pieces from unit u0 in the row z; list starts at piece k0 */
  T.row = (id, k0, n, u0, z, dx = 0, y = 0.02) => { for (let k = 0; k < n; k++) { const o = T.P[id][k0 + k]; o.visible = true; o.position.set(x(u0 + k + 0.5) + dx, y, z); } };
  T.big = (id, k, n, u0, z) => { const o = T.B[id][k]; o.visible = true; o.position.set(x(u0 + n / 2), 0.02, z); };
  T.lay = (k, z, on = true) => { T.foil[k].visible = on; T.foil[k].position.z = z; }; return T;
}

// ------------------------------------------------------------------ pizza in six slices on two round boards
function buildPizza(scene) {
  const K = { g: new THREE.Group(), s: [] }, g = K.g, A = Math.PI / 3; scene.add(g); g.add(bench(26, 14, "#6f4a33"));
  const prof = [[0.02, 0.1], [0.8, 0.1], [1.5, 0.11], [1.6, 0.16], [1.7, 0.27], [1.85, 0.3], [1.97, 0.22], [2.0, 0.1], [1.92, 0.01], [1.5, 0.0], [0.02, 0.0]].map((p) => new THREE.Vector2(...p)), sm = new THREE.SplineCurve(prof).getPoints(60).reverse(), gap = 0.012, top = new THREE.LatheGeometry(sm, 26, gap, A - 2 * gap), side = new THREE.ShapeGeometry(new THREE.Shape(sm)), pm = real("fbPizza", "#ffffff", { roughness: 0.55, clearcoat: 0.15, side: THREE.DoubleSide }), bread = std("#f0d49a", { side: THREE.DoubleSide, roughness: 0.9 });
  const mg = new THREE.LatheGeometry([[0.001, 0.035], [0.17, 0.03], [0.225, 0.05], [0.235, 0.02], [0.22, 0]].reverse().map((p) => new THREE.Vector2(...p)), 30), meat = real("fbMeat", "#8e2416", { roughness: 0.42, clearcoat: 0.3 }), leaf = sphere(0.13, 16, 10), lm = std("#3f7f2b", { roughness: 0.5 });
  for (let k = 0; k < 5; k++) { const o = new THREE.Group(); g.add(o); mesh(top, pm, o); for (const f of [gap, A - gap]) { const s = mesh(side, bread, o); s.rotation.y = f - Math.PI / 2; } [[0.72, 0.5], [1.2, 0.24], [1.24, 0.78]].forEach(([r, f], j) => { const a = f * A; const m = mesh(mg, meat, o, r * Math.sin(a), 0.105, r * Math.cos(a)); m.rotation.y = j + k; m.rotation.x = 0.05; }); const l = mesh(leaf, lm, o, 1.05 * Math.sin(0.52 * A), 0.14, 1.05 * Math.cos(0.52 * A)); l.scale.set(1, 0.16, 0.55); l.rotation.y = k * 1.3; K.s.push(o); }
  const w = real("wood", "#c08a50", { roughness: 0.5 }), bd = new THREE.LatheGeometry([[0.001, 0], [2.2, 0], [2.26, 0.05], [2.26, 0.13], [2.2, 0.18], [0.001, 0.18]].map((p) => new THREE.Vector2(...p)), 90); K.b = [-2.45, 2.45].map((q) => { const o = mesh(bd, w, g, q, 0, 0); return o; });
  const ln = std("#7a5230"); for (const q of [-2.45, 2.45]) for (let k = 0; k < 3; k++) { const m = mesh(new THREE.BoxGeometry(4.2, 0.012, 0.025), ln, g, q, 0.182, 0); m.rotation.y = k * A; m.castShadow = false; }
  K.pose = (p) => { K.s.forEach((o, k) => { const mv = k > 2, q = mv ? clamp(p * 1.5 - (k - 3) * 0.5) : 0, a0 = Math.PI / 2 + k * A; o.position.set(mv ? lerp(2.45, -2.45, q) : -2.45, 0.19 + (mv ? 1.1 * Math.sin(Math.PI * q) : 0), 0); o.rotation.y = mv ? lerp(Math.PI / 2 + (k - 3) * A, a0, q) : a0; }); }; return K;
}

const fr = (s) => `<span style='font-size:1.4em;line-height:.8'>${s}</span>`, CAM = [0.2, 7.9, 6.3], LK = [-0.15, 0, 0.55], ZA = -1.0, ZB = 0.95, CX = -4.25;
export default {
  id: "fractionbars", title: { en: "Adding mixed numbers", vi: "Cộng hỗn số" },
  scenes: [
    { name: "Question", dur: 10, stack: true, vi: "Còn 2/3 thanh sô-cô-la sữa và 1/4 thanh sô-cô-la đen. Tất cả là bao nhiêu thanh?", caps: [[0.8, 10, "How much chocolate altogether?"], [4.4, 10, `<b>${fr("²⁄₃")} + ${fr("¹⁄₄")}</b>`]],
      cam: [[0, [-3.6, 3.6, 7.8], [-0.4, 0, 0.1]], [5.4, [-0.6, 7.6, 7.0], LK], [10, CAM, LK]] },
    { name: "Same size pieces", dur: 14, stack: true, vi: "Mẫu số khác nhau nên chưa cộng được. Cắt thành các miếng bằng nhau: mẫu số chung là 12.", caps: [[0.8, 14, "Pieces must be the same size."], [8.0, 14, "<b>Common denominator</b>: 12"]],
      cam: [[0, CAM, LK], [4, [-0.6, 6.6, 6.8], [-0.7, 0.1, 0.4]], [14, [0.4, 7.9, 6.6], LK]] },
    { name: "Add", dur: 11, stack: true, vi: "Các miếng bằng nhau rồi: cộng các tử số, giữ nguyên mẫu số.", caps: [[0.8, 11, "Add the <b>numerators</b>."], [5.6, 11, `${fr("⁸⁄₁₂")} + ${fr("³⁄₁₂")} = <b>${fr("¹¹⁄₁₂")}</b>`]],
      cam: [[0, [0.4, 7.9, 6.6], LK], [11, [-0.5, 7.7, 6.4], LK]] },
    { name: "Mixed numbers", dur: 13, stack: true, vi: "Với hỗn số: cộng phần nguyên 1 + 1 = 2, rồi cộng phần phân số.", caps: [[0.8, 13, "Add the <b>whole numbers</b>: 1 + 1 = 2"], [7.0, 13, `${fr("1²⁄₃")} + ${fr("1¹⁄₄")} = <b>${fr("2¹¹⁄₁₂")}</b>`]],
      cam: [[0, [-0.5, 7.9, 6.6], LK], [3.6, [-0.2, 9.0, 7.0], [-0.1, 0, 0.45]], [13, [0.5, 8.9, 7.0], [-0.1, 0, 0.45]]] },
    { name: "Pizza", dur: 12, stack: true, vi: "Nửa chiếc và một phần ba chiếc pizza: cắt thành 6 phần bằng nhau, 3 + 2 = 5 phần.", caps: [[0.8, 12, `${fr("¹⁄₂")} + ${fr("¹⁄₃")} of a pizza`], [6.6, 12, `${fr("³⁄₆")} + ${fr("²⁄₆")} = <b>${fr("⁵⁄₆")}</b>`]],
      cam: [[0, [-2.6, 4.6, 8.6], [0, 0, 0.1]], [4, [-0.4, 6.8, 7.8], [0, 0, 0.5]], [8, [-1.2, 6.2, 6.6], [-0.9, 0, 0.45]], [12, [-1.4, 6.0, 6.3], [-1.1, 0, 0.45]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], vi: "Tìm mẫu số chung trước, rồi mới cộng.", caps: [[0.6, 10, `<b>${fr("¹⁄₃")} + ${fr("¹⁄₄")} = ?</b>`], [10.5, 14, `${fr("⁴⁄₁₂")} + ${fr("³⁄₁₂")} = <b class='big'>⁷⁄₁₂</b>`]],
      cam: [[0, [-0.8, 7.9, 6.8], LK], [14, [0.5, 7.7, 6.5], LK]] }
  ],
  async build(S) {
    const { scene } = S, R = rng(13), T = buildChoc(scene, R), P = buildPizza(scene), bg = studio("#6d6f76", "#3a3c44", "#17181d"); scene.background = bg;
    const cards = (a, b) => { T.cA.show(a); T.cA.position.set(CX, 0, ZA); T.cB.show(b); T.cB.position.set(CX, 0, ZB); };
    return function frame(k, t) {
      const pz = k === 4; T.g.visible = !pz; P.g.visible = pz; S.key.position.set(pz ? -3.5 : -4, 9, pz ? 3 : 3.5); S.key.intensity = pz ? 2.9 : 2.3; S.hemi.intensity = 0.65; S.rim.intensity = 0.8; S.fill.intensity = 0.7;
      if (pz) { P.pose(seg(t, 3.6, 7.2)); return; }
      T.reset(); T.lay(0, ZA); if (k !== 3) T.lay(1, ZB);
      if (k === 0) { T.big("milk", 0, 4, 0, ZA); T.big("milk", 1, 4, 4, ZA); T.big("dark", 0, 3, 0, ZB); cards(0, 0); }
      else if (k === 1) {
        const J = [[2.4, 2, ZA], [4.3, 6, ZA], [6.2, 2, ZB]], done = J.map(([a]) => t > a + 0.75); // three chops
        [0, 1].forEach((i) => done[i] ? T.row("milk", i * 4, 4, i * 4, ZA) : T.big("milk", i, 4, i * 4, ZA)); done[2] ? T.row("dark", 0, 3, 0, ZB) : T.big("dark", 0, 3, 0, ZB); cards(done[1] ? 1 : 0, done[2] ? 1 : 0);
        T.cut.visible = t > 1.0 && t < 8.8; let px = x(2), pz2 = ZA, y = 1.9; const mv = (a, b, u0, z0, u1, z1) => { const q = seg(t, a, b); px = lerp(x(u0), x(u1), q); pz2 = lerp(z0, z1, q); };
        if (t < 2.4) { const q = seg(t, 1.0, 2.3); px = lerp(8, x(2), q); y = lerp(4, 1.9, q); } else if (t < 4.3) mv(3.6, 4.3, 2, ZA, 6, ZA); else if (t < 6.2) mv(5.5, 6.2, 6, ZA, 2, ZB); else { const q = seg(t, 7.4, 8.7); px = lerp(x(2), 9, q); pz2 = ZB; y = lerp(1.9, 4, q); }
        J.forEach(([a]) => { const d = seg(t, a, a + 0.6) * (1 - seg(t, a + 0.75, a + 1.2)); if (d > 0) y = lerp(1.9, 0.03, d); }); T.cut.position.set(px, y, pz2);
      } else if (k === 2) { T.row("milk", 0, 8, 0, ZA); for (let i = 0; i < 3; i++) { const q = seg(t, 1.8 + i * 0.7, 3.8 + i * 0.7); T.row("dark", i, 1, lerp(i, 8 + i, q), lerp(ZB, ZA, q), 0, 0.02 + 1.0 * Math.sin(Math.PI * q)); } T.cA.show(t > 5.4 ? 2 : 1); T.cA.position.set(CX, 0, ZA); T.cB.show(t > 5.4 ? -1 : 1); T.cB.position.set(CX, 0, ZB); }
      else if (k === 3) { const q = seg(t, 0.4, 1.6), z3 = lerp(ZA, 1.75, q), a = seg(t, 1.4, 3.4), b = seg(t, 2.6, 4.6); T.lay(0, z3); T.row("milk", 0, 8, 0, z3); T.row("dark", 0, 3, 8, z3); T.cA.show(2); T.cA.position.set(CX, 0, z3);
        T.lay(1, -2.05, a > 0.001); T.foil[1].position.x = x(6) - 12 * (1 - a); T.row("milk", 8, 12, 0, -2.05, -12 * (1 - a)); T.lay(2, -0.15, b > 0.001); T.foil[2].position.x = x(6) + 12 * (1 - b); T.row("dark", 3, 12, 0, -0.15, 12 * (1 - b)); T.w.forEach((c, i) => { c.show((i ? t > 4.4 : t > 3.2) ? 0 : -1); c.position.set(CX, 0, i ? -0.15 : -2.05); }); if (a <= 0.001) T.P.milk.slice(8, 20).forEach((o) => { o.visible = false; }); }
      else { const q = (i) => seg(t, 10.7 + i * 0.35, 12.0 + i * 0.35), cut = t > 10.35; if (!cut) { T.big("milk", 0, 4, 0, ZA); T.big("dark", 0, 3, 0, ZB); } else { T.row("milk", 0, 4, 0, ZA); for (let i = 0; i < 3; i++) T.row("dark", i, 1, lerp(i, 4 + i, q(i)), lerp(ZB, ZA, q(i)), 0, 0.02 + 0.8 * Math.sin(Math.PI * q(i))); } cards(t > 12.9 ? 5 : cut ? 4 : 3, t > 12.9 ? -1 : cut ? 1 : 0); }
      if (k !== 3) T.foil.forEach((f) => { f.position.x = x(6); });
    };
  }
};

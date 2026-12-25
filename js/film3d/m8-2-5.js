// Film "How long is one car?" - Mathematics 8, topic 2.5 Constructing and solving equations.
// Two full lanes of the same length on a car ferry: the lengths of the vehicles are drawn to scale, so both sides of the equation can be measured on the deck.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std } from "./core.js";
import { tex, dim, slab, show, room } from "./m7-1-6.js";
import { mtag } from "./m8-2-3.js";
import { sky, tile } from "./m8-5-1.js";
import { rbox, lathe, steelM } from "./lab-emag.js";
import { bars } from "./s8-3-4.js";
import { sea } from "./m8-14-1.js";
import { car } from "./m8-15-2.js";
import { em, shade, many } from "./m8-2-4.js";

const BLUE = "#1766b0", OR = "#c2410c", DARK = "#17222d", TAU = Math.PI * 2, F = "px 'Segoe UI', system-ui, -apple-system, sans-serif";
// ---- front lane: 5 cars and a van; back lane: 3 cars, a van and a lorry. A x + P = B x + Q
const A = 5, P = 6, B = 3, LOR = 8, Q = P + LOR, X = (Q - P) / (A - B), LEN = A * X + P, LEN2 = B * X + Q, U = 0.42;   // x = 4, both lanes 26 m
// ---- shelf: N times (binder of w cm and book of BK cm) = TOT cm
const N = 4, BK = 2, TOT = 40, W = TOT / N - BK;   // w = 8

LOOKS.m825Deck = `float n = fbm(q * .55), s = vn(q * 16.), r = smoothstep(.60, .74, vn(q * vec3(1.1, 1., 3.2) + 7.)); hgt = .006 * s; tint = mix(vec3(.80 + .30 * n) * (.92 + .12 * s), vec3(1.25, .95, .78) * (.7 + .3 * s), r * .30);`;
LOOKS.m825Paint = `float n = fbm(q * .8), d = vn(q * vec3(2.6, .35, 2.6)); hgt = .004 * n; tint = vec3(.88 + .14 * n) * mix(vec3(.90, .86, .80), vec3(1.), smoothstep(.18, .5, d));`;
LOOKS.m825Card = `float n = fbm(q * 5.), s = vn(q * 60.); hgt = .0012 * s; tint = vec3(.88 + .16 * n) * (.94 + .1 * s);`;
LOOKS.m825Wall = `float n = fbm(q * 1.1), s = vn(q * 22.); hgt = .006 * s + .004 * n; tint = vec3(.93 + .10 * n) * (.98 + .03 * s);`;

/** side view [[x, y], ...] in metres, w wide (z), rounded edges */
const side = (p, w, m, parent, b = 0.07) => { const s = new THREE.Shape(p.map((a) => new THREE.Vector2(...a))), G = new THREE.ExtrudeGeometry(s, { depth: w - 2 * b, bevelEnabled: true, bevelSize: b * 0.8, bevelThickness: b, bevelSegments: 3, bevelOffset: -b * 0.8, curveSegments: 6 }); G.translate(0, 0, -w / 2 + b); return mesh(G, m, parent); };
const paintM = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.08 }), glassD = () => new THREE.MeshPhysicalMaterial({ color: "#141d25", roughness: 0.06, clearcoat: 1, envMapIntensity: 1.6 }), rub = () => std("#17191b", { roughness: 0.85 });
/** road wheel, axis along z */
function wheel(parent, x, z, r, w = 0.24) { const g = new THREE.Group(); parent.add(g); g.position.set(x, r, z); const t = mesh(lathe([[r * 0.62, -w / 2], [r * 0.93, -w / 2], [r, -w * 0.32], [r, w * 0.32], [r * 0.93, w / 2], [r * 0.62, w / 2]], 32), rub(), g); t.rotation.x = Math.PI / 2; const h = mesh(cyl(r * 0.63, r * 0.63, w * 0.8, 28), std("#c3c9cd", { metalness: 0.7, roughness: 0.35 }), g); h.rotation.x = Math.PI / 2; const c = mesh(cyl(r * 0.2, r * 0.2, w * 0.92, 18), std("#6d757b", { metalness: 0.6, roughness: 0.4 }), g); c.rotation.x = Math.PI / 2; return g; }
/** delivery van, exactly P metres long: its back at x = -P / 2, looks towards +x */
export function van(color = "#f3f4f2", stripe = "#e0a11b") {
  const g = new THREE.Group(), o = new THREE.Group(); g.add(o); o.position.x = -P / 2; const pm = paintM(color), gl = glassD(), bk = rub();
  side([[0, 0.42], [0, 2.42], [0.10, 2.56], [4.05, 2.56], [4.35, 2.46], [5.12, 1.42], [5.82, 1.16], [5.97, 0.98], [6.0, 0.42]], 1.98, pm, o); side([[0.04, 0.26], [0.04, 0.5], [P - 0.04, 0.5], [P - 0.04, 0.26]], 1.92, bk, o, 0.04);
  { const a = V(4.40, 2.38, 0), b = V(5.10, 1.45, 0), s = mesh(new THREE.BoxGeometry(a.distanceTo(b), 0.03, 1.66), gl, o); s.position.copy(a).lerp(b, 0.5).add(V(0.028, 0.022, 0)); s.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); }
  side([[3.42, 1.48], [3.42, 2.24], [4.16, 2.24], [4.80, 1.48]], 2.0, gl, o, 0.02); side([[0.0, 1.02], [0.0, 1.22], [5.2, 1.22], [5.36, 1.02]], 1.995, std(stripe, { roughness: 0.4 }), o, 0.01);
  for (const s of [-1, 1]) { for (const x of [1.15, 4.95]) { wheel(o, x, s * 0.87, 0.36); } mesh(rbox(0.05, 0.2, 0.36, 0.02, 0.015), new THREE.MeshPhysicalMaterial({ color: "#fdf6dc", roughness: 0.1, clearcoat: 1 }), o, 5.92, 0.86, s * 0.70); mesh(rbox(0.05, 0.42, 0.14, 0.02, 0.015), std("#c1201a", { roughness: 0.3 }), o, 0.0, 1.35, s * 0.86); mesh(rbox(0.14, 0.26, 0.14, 0.04, 0.03), bk, o, 4.75, 1.62, s * 1.1); for (const x of [3.34, 2.1]) mesh(new THREE.BoxGeometry(0.02, 1.75, 0.012), std("#a9adad"), o, x, 1.45, s * 0.99); }
  mesh(rbox(0.04, 0.22, 1.0, 0.03, 0.012), bk, o, 5.96, 0.72, 0); for (const x of [0.7, 1.5, 2.3, 3.1]) mesh(new THREE.BoxGeometry(0.05, 0.02, 1.6), std("#d8dad7"), o, x, 2.56, 0); return g;
}
/** lorry with a box body, exactly LOR metres long, looks towards +x */
export function lorry(color = "#1d5fae") {
  const g = new THREE.Group(), o = new THREE.Group(); g.add(o); o.position.x = -LOR / 2; const pm = paintM(color), gl = glassD(), bk = rub(), wh = real("m825Paint", "#eef0ee", { roughness: 0.45 });
  mesh(rbox(5.75, 2.55, 2.42, 0.06, 0.04), wh, o, 2.875, 2.1, 0); mesh(new THREE.BoxGeometry(5.6, 0.34, 2.45), pm, o, 2.875, 1.25, 0); for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(5.75, 0.07, 0.05), std("#b9c0c4", { metalness: 0.6, roughness: 0.4 }), o, 2.875, 0.84, s * 1.2); } for (let k = 1; k < 6; k++) mesh(new THREE.BoxGeometry(0.05, 0.02, 2.3), std("#d3d7d6"), o, k * 0.96, 3.385, 0);
  mesh(new THREE.BoxGeometry(7.4, 0.22, 0.9), bk, o, 3.8, 0.68, 0); side([[5.95, 0.42], [5.95, 2.72], [6.1, 2.86], [7.2, 2.80], [7.5, 2.66], [7.93, 1.55], [8.0, 1.4], [8.0, 0.42]], 2.3, pm, o, 0.08);
  { const a = V(7.52, 2.58, 0), b = V(7.93, 1.58, 0), s = mesh(new THREE.BoxGeometry(a.distanceTo(b), 0.03, 1.95), gl, o); s.position.copy(a).lerp(b, 0.5).add(V(0.024, 0.01, 0)); s.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); } side([[6.55, 1.62], [6.55, 2.46], [7.30, 2.46], [7.62, 1.62]], 2.32, gl, o, 0.02);
  for (const s of [-1, 1]) { for (const x of [1.3, 2.35, 6.9]) wheel(o, x, s * 1.02, 0.48, 0.28); mesh(rbox(0.05, 0.2, 0.4, 0.02, 0.015), new THREE.MeshPhysicalMaterial({ color: "#fdf6dc", roughness: 0.1, clearcoat: 1 }), o, 7.98, 0.82, s * 0.82); mesh(rbox(0.12, 0.5, 0.2, 0.04, 0.03), bk, o, 7.55, 2.1, s * 1.3); } mesh(new THREE.BoxGeometry(0.03, 0.42, 1.5), bk, o, 7.99, 1.15, 0); return g;
}
/** lever arch file w cm wide (1 unit = 10 cm), its front (the back of the file) looks to +z, standing on y = 0 */
export function binder(w, color, letter) {
  const g = new THREE.Group(), k = w / 10, m = real("m825Card", color, { roughness: 0.55 }), H = 3.15, D = 2.7; mesh(rbox(k, H, 0.05, 0.03, 0.015), m, g, 0, H / 2, -0.025); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, H, D), m, g, s * (k / 2 - 0.015), H / 2, -D / 2); mesh(new THREE.BoxGeometry(k - 0.12, H - 0.25, D - 0.2), std("#f1eee4", { roughness: 0.9 }), g, 0, H / 2 - 0.05, -D / 2);
  const lb = mesh(new THREE.PlaneGeometry(k * 0.74, 1.35), new THREE.MeshStandardMaterial({ roughness: 0.75, map: tex(220, 400, (c, a, b) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, a, b); c.fillStyle = color; c.fillRect(0, 0, a, 46); c.fillStyle = DARK; c.font = "italic 800 190" + F; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(letter, a / 2, 190); c.fillStyle = "#c9c4b6"; for (let i = 0; i < 2; i++) c.fillRect(26, 318 + i * 34, a - 52, 5); }) }), g, 0, 2.05, 0.004); lb.castShadow = false;
  const r = mesh(new THREE.TorusGeometry(0.125, 0.022, 12, 40), steelM("#cfd4d8"), g, 0, 0.62, 0.004); r.castShadow = false; const h = mesh(new THREE.CircleGeometry(0.115, 32), std("#15181b"), g, 0, 0.62, 0.003); h.castShadow = false; return g;
}

const eq = (a, b) => `${em(a)} = ${em(b)}`;
export default {
  id: "m8-2-5", book: "8", sec: "2.5", poster: 1, title: { en: "How long is one car?", vi: "Lập phương trình và giải: một chiếc xe dài bao nhiêu?" },
  scenes: [
    { name: "Question", dur: 8.5, vi: "Phà có hai làn dài bằng nhau, xe đậu nối đuôi nhau kín cả hai làn. Các xe con dài bằng nhau: x mét.", caps: [[0.7, 8.5, "Two <b>equal lanes</b>, both full. How long is one car?"]],
      cam: [[0, [10.8, 3.3, 9.8], [1.5, 0.6, -0.2]], [8.5, [4.4, 6.0, 12.6], [-0.2, 0.2, 0.1]]] },
    { name: "Construct", dur: 18.5, flow: true, vi: "Viết biểu thức (expression) cho mỗi làn. Biểu thức không có dấu bằng. Hai làn dài bằng nhau, nên viết được một phương trình (equation).", caps: [[0.6, 4.6, `Front lane, an <b>expression</b>: <b class='hi'>${em(A + "x")} + ${P}</b>`], [4.9, 9.4, `Back lane: ${em(B + "x")} + ${P} + ${LOR} = <b class='lo'>${em(B + "x")} + ${Q}</b>`], [9.7, 13.2, "Equal lengths: <b>construct</b> an <b>equation</b>."], [13.5, 18.5, `<b>Equation</b>: <b class='big'>${eq(A + "x + " + P, B + "x + " + Q)}</b>`]],
      cam: [[0, [2.4, 9.6, 9.2], [0, 0, 0.1]], [4.6, [0.2, 11.4, 7.9], [0, 0, 0.0]], [18.5, [-0.6, 11.5, 7.7], [0, 0, 0.0]]] },
    { name: "Same from both sides", dur: 17.5, flow: true, vi: "Mỗi làn cho 3 xe con rời phà: hai làn vẫn dài bằng nhau. Rồi mỗi làn cho xe tải nhỏ 6 m rời phà.", caps: [[0.6, 4.4, `<b>Subtract ${em(B + "x")}</b> from both sides.`], [4.7, 8.4, `<b>${em(A - B + "x")} + ${P} = ${Q}</b>`], [8.7, 12.6, `<b>Subtract ${P}</b> from both sides.`], [12.9, 17.5, `<b class='big'>${em(A - B + "x")} = ${Q - P}</b>`]],
      cam: [[0, [-0.6, 11.5, 7.7], [0, 0, 0.0]], [4.2, [-0.4, 11.4, 7.8], [0, 0, 0.0]], [8.4, [-1.4, 10.4, 7.1], [-0.9, 0, 0.0]], [12.6, [-2.8, 9.5, 6.2], [-2.6, 0, -0.35]], [17.5, [-3.2, 9.5, 6.1], [-2.8, 0, -0.35]]] },
    { name: "One car", dur: 8.5, flow: true, vi: "Hai xe con dài đúng bằng xe tải 8 m. Chia cả hai vế cho 2.", caps: [[0.6, 8.5, `<b>Divide</b> both sides by ${A - B}: <b class='big'>${em("x")} = ${X} m</b>`]],
      cam: [[0, [-3.2, 9.5, 6.1], [-2.8, 0, -0.35]], [3, [-4.0, 6.3, 6.9], [-3.6, 0.15, 0.45]], [8.5, [-3.3, 6.3, 6.9], [-3.6, 0.15, 0.45]]] },
    { name: "Check", dur: 11, flow: true, vi: "Thử lại: thay x = 4 vào từng làn. Hai làn đều dài 26 m, vậy đáp số đúng.", caps: [[0.6, 5.2, `<b>Check</b>, front lane: ${A} × ${X} + ${P} = <b class='hi'>${LEN} m</b>`], [5.5, 11, `Back lane: ${B} × ${X} + ${Q} = <b class='lo'>${LEN2} m</b>`]],
      cam: [[0, [1.2, 10.8, 8.6], [0, 0, 0.0]], [11, [-0.4, 11.4, 7.8], [0, 0, 0.0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], vi: "Mỗi bìa hồ sơ dày x cm, mỗi quyển sách dày 2 cm. Tất cả dài 40 cm. Tìm x.", caps: [[0.6, 10, `<b>Solve</b> the equation: ${N}(${em("x")} + ${BK}) = ${TOT}`], [10.5, 14, `${em("x")} + ${BK} = ${TOT / N}, so <b class='big'>${em("x")} = ${W} cm</b>`]],
      cam: [[0, [-2.2, 2.2, 8.4], [0, 1.36, 0]], [10, [1.4, 2.3, 8.4], [0, 1.36, 0]], [10.01, [-0.9, 2.1, 8.3], [0, 1.36, 0]], [14, [0.5, 2.1, 8.1], [0, 1.36, 0]]] }
  ],
  async build(S) {
    const { scene } = S; S.camera.far = 480; S.camera.updateProjectionMatrix(); const sk = sky(scene, { haze: "#d6e4e8", r: 400, seed: 9 }), E = ferry(S), K = shelf(S), wall = room("#e9dcc6", "#c9b79c", "#8c7a62");
    return function frame(k, t, time) {
      const q = k === 5; E.g.visible = sk.visible = !q; K.g.visible = q; scene.background = q ? wall : null; shade(S, q ? 5 : 9);
      S.key.color.set(q ? "#fff0dc" : "#fff1d8"); S.key.intensity = q ? 2.3 : 2.9; S.key.position.set(q ? -4 : -5, q ? 6 : 10, q ? 8 : 5); S.hemi.intensity = q ? 0.75 : 0.8; S.rim.intensity = q ? 0.4 : 0.7; S.fill.intensity = 0.5; scene.environmentIntensity = 0.55;
      if (q) K.pose(t); else E.pose(k, t, time);
    };
  }
};

// ------------------------------------------------------------------ ferry: 1 m = U
function ferry(S) {
  const g = new THREE.Group(), f = new THREE.Group(), J = rng(17); S.scene.add(g); g.add(f); f.scale.setScalar(U); const w = sea(g, V(-5, 10, 5), "#d6e4e8"); w.m.position.y = -1.0; w.sh.position.y = -0.99;
  // hull and deck, x from -22 to 15.5, 12.4 wide, the deck at y = 0
  const HX0 = -23, HX1 = 15.6, HW = 12.4, Lh = HX1 - HX0, mx = (HX0 + HX1) / 2, dk = real("m825Deck", "#3f5452", { roughness: 0.8 }), white = real("m825Paint", "#f2f3ef", { roughness: 0.45 }), navy = real("m825Paint", "#1d3f66", { roughness: 0.5 }), yel = std("#f1c62e", { roughness: 0.6 }), ln = std("#f4f4ee", { roughness: 0.7 });
  const D = mesh(new THREE.BoxGeometry(Lh, 0.3, HW), dk, f, mx, -0.15, 0); D.castShadow = false; mesh(new THREE.BoxGeometry(Lh, 2.4, HW + 0.1), navy, f, mx, -1.45, 0); mesh(new THREE.BoxGeometry(Lh + 0.1, 0.24, HW + 0.4), std("#1b1f22", { roughness: 0.8 }), f, mx, -0.36, 0);
  const flat = (x, z, a, b, m) => { const o = mesh(new THREE.PlaneGeometry(a, b), m, f, x, 0.012, z); o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; }; for (const z of [-3.45, 0, 3.45]) flat(0, z, LEN, 0.14, ln); for (const e of [-1, 1]) flat(e * (LEN / 2 + 0.09), 0, 0.18, 7.04, yel);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(Lh, 1.05, 0.14), white, f, mx, 0.52, s * (HW / 2)); mesh(rbox(Lh, 0.09, 0.26, 0.03, 0.02), std("#c98d4f", { roughness: 0.6 }), f, mx, 1.08, s * (HW / 2)); for (let k = 0; k < 20; k++) mesh(new THREE.BoxGeometry(0.12, 1.0, 0.3), white, f, HX0 + 1 + k * 1.95, 0.5, s * (HW / 2 - 0.2)); }
  { const L = []; for (let k = 0; k < 9; k++) L.push(k); const ring = new THREE.TorusGeometry(0.36, 0.11, 14, 40), rm = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.5, map: tex(256, 16, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#e2491d"; c.fillRect(i * 32, 0, 33, 16); } }) }); for (const x of [-9, -1, 7]) { const o = mesh(ring, rm, f, x, 0.62, -HW / 2 + 0.42); void o; } }
  // wheelhouse on a bridge over the stern, funnel, mast
  mesh(rbox(3.6, 3.2, HW - 0.6, 0.1, 0.06), white, f, -20.6, 1.6, 0); mesh(rbox(4.2, 0.18, HW + 0.6, 0.1, 0.05), white, f, -20.5, 3.3, 0); mesh(rbox(3.0, 2.1, 7.6, 0.14, 0.08), white, f, -20.6, 4.4, 0); { const gl = glassD(); mesh(new THREE.BoxGeometry(3.06, 0.95, 6.9), gl, f, -20.6, 4.75, 0); mesh(new THREE.BoxGeometry(2.4, 0.95, 7.66), gl, f, -20.6, 4.75, 0); for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.03, 0.95, 0.12), white, f, -19.05, 4.75, -3 + k * 1.2); } mesh(rbox(3.6, 0.16, 8.2, 0.1, 0.05), white, f, -20.5, 5.55, 0); mesh(cyl(0.6, 0.66, 2.2, 32), real("m825Paint", "#d8431f", { roughness: 0.45 }), f, -21.4, 6.6, 2.2); mesh(cyl(0.62, 0.62, 0.5, 32), std("#1c1f22"), f, -21.4, 7.8, 2.2);
  for (let k = 0; k < 4; k++) mesh(rbox(0.05, 1.9, 0.9, 0.1, 0.02), std(k % 2 ? "#2d4a5c" : "#35566a", { roughness: 0.5 }), f, -18.78, 1.0, -4.4 + k * 2.9);
  // ramp and quay
  const RP = 5.2, dh = 0.9, ra = Math.atan2(dh, RP), rp = mesh(new THREE.BoxGeometry(Math.hypot(RP, dh), 0.16, 8.6), dk, f, HX1 + RP / 2, -dh / 2 - 0.08, 0); rp.rotation.z = -ra; for (let k = 0; k < 11; k++) { const o = mesh(new THREE.BoxGeometry(0.08, 0.05, 8.2), std("#c9cfcb", { roughness: 0.7 }), f, HX1 + 0.3 + k * 0.46, -(0.3 + k * 0.46) / RP * dh + 0.03, 0); o.rotation.z = -ra; }
  const ct = tile(512, (c, n, R) => { c.fillStyle = "#a9a79f"; c.fillRect(0, 0, n, n); for (let k = 0; k < 6000; k++) { c.fillStyle = ["#b9b7ae", "#98968e", "#c4c2b9", "#8c8a83"][k % 4]; c.fillRect(R() * n, R() * n, 2 + R() * 3, 2 + R() * 3); } c.fillStyle = "rgba(60,58,54,.5)"; c.fillRect(0, 0, n, 3); c.fillRect(0, 0, 3, n); }, 16); ct.repeat.set(9, 14); const qy = mesh(new THREE.BoxGeometry(50, 3, 80), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.95 }), f, HX1 + RP - 0.2 + 25, -dh - 1.5, 0); qy.castShadow = false; mesh(new THREE.BoxGeometry(0.4, 0.05, 80), yel, f, HX1 + RP + 0.5, -dh + 0.02, 0).castShadow = false;
  const bol = lathe([[0.3, 0], [0.26, 0.1], [0.2, 0.5], [0.34, 0.62], [0.34, 0.74], [0, 0.8]], 28); for (const z of [-12, -7.5, 7.5, 12]) mesh(bol, std("#22282c", { roughness: 0.5, metalness: 0.4 }), f, HX1 + RP + 1.5, -dh, z);
  { const rp2 = std("#d8c9a2", { roughness: 0.9 }), L = []; for (const s of [-1, 1]) { const a = V(HX1 - 0.6, 1.0, s * HW / 2), b = V(HX1 + RP + 1.5, -dh + 0.45, s * 7.5); let p = a; for (let i = 1; i <= 14; i++) { const u = i / 14, q = a.clone().lerp(b, u); q.y -= 0.7 * Math.sin(Math.PI * u); L.push([p, q]); p = q; } } bars(L, 0.06, rp2, f, 8); }
  // vehicles: [lane z, middle x, length, object, group (0 = the first three cars, 1 = the van, 2 = stays)]
  const ZF = 1.72, ZB = -1.72, R = LEN / 2, cols = ["#c8201c", "#e5e7e6", "#2a7d4f", "#e8a312", "#2f6fb8", "#7b8288", "#1c8a9a", "#b8385e"], v = []; let ci = 0; const bb = new THREE.Box3();
  const put = (o, len, x, z, gr, n) => { f.add(o); o.position.set(x, 0, z); v.push({ o, x, z, gr, n, len }); }, cars = (from, z, gr, n0) => { const o = new THREE.Group(), c = car(cols[ci++ % cols.length]); o.add(c); c.updateMatrixWorld(true); bb.setFromObject(c); const s = X / (bb.max.x - bb.min.x); c.scale.setScalar(s); c.position.x = -s * (bb.max.x + bb.min.x) / 2; put(o, X, from - X / 2, z, gr, n0); };
  for (const z of [ZF, ZB]) { let x = R; for (let i = 0; i < B; i++) { cars(x, z, 0, i); x -= X; } put(z === ZF ? van("#f3f4f2", "#e0a11b") : van("#f2c230", "#a02a1c"), P, x - P / 2, z, 1, 0); x -= P; if (z === ZF) for (let i = 0; i < A - B; i++) { cars(x, z, 2, i); x -= X; } else { put(lorry(), LOR, x - LOR / 2, z, 2, 0); x -= LOR; } }
  // measures: from the back end of the lanes to the front end of what is left
  const PT = (x, y, z) => V(x * U, y * U, z * U), h = 0.62, zf = ZF + 2.35, zb = -HW / 2 + 0.05, mk = (x1, z, s, c, col) => { const y = z < 0 ? 1.75 : 0.1, d = dim(PT(-R, y, z), PT(x1, y, z), col, g, z < 0 ? 0.042 : 0.03), l = mtag(s, c, h); g.add(l); l.position.copy(PT((x1 - R) / 2, y, z < 0 ? z - 0.5 : z + 0.1)); return { d, l, set(p) { d.userData.set(p); show(l, clamp(p * 2 - 1)); } }; }, X1 = R - B * X, X2 = X1 - P, OL = "#ffb870", BL = "#a5d8ff";
  const M = [mk(R, zf, `${A}x + ${P}`, OR, OL), mk(R, zb, `${B}x + ${Q}`, BLUE, BL), mk(X1, zf, `${A - B}x + ${P}`, OR, OL), mk(X1, zb, "" + Q, BLUE, BL), mk(X2, zf, `${A - B}x`, OR, OL), mk(X2, zb, "" + (Q - P), BLUE, BL), mk(R, zf, LEN + " {m}", OR, OL), mk(R, zb, LEN2 + " {m}", BLUE, BL)];
  const one = [0, 1].map((i) => { const a = -R + i * X, d = dim(PT(a, 0.1, zf), PT(a + X, 0.1, zf), OL, g, 0.026), l = mtag(X + " {m}", OR, 0.42); g.add(l); l.position.copy(PT(a + X / 2, 0.1, zf + 0.85)); return { d, l }; });
  for (const q of v) { const c = q.len === X; q.t = [mtag(c ? "x" : q.len + " {m}", c ? OR : DARK, 0.42), c ? mtag(X + " {m}", OR, 0.42) : null]; q.t.forEach((l) => l && g.add(l)); }
  return { g, pose(k, t, time) {
    w.u.uT.value = time * 0.8; const go = (gr, n) => { if (gr === 2) return 0; if (k === 3) return 99; if (k !== 2) return 0; const s = (gr ? 9.2 : 1.0) + n * 0.45, p = lin(t, s, s + 3.4); return p >= 1 ? 99 : 32 * p * p; };
    for (const q of v) { const d = go(q.gr, q.n), x = q.x + d; q.o.visible = d < 60; const ed = x - HX1, y = ed > 0 ? -Math.min(1, ed / RP) * dh : 0; q.o.position.set(x, y, q.z); q.o.rotation.z = ed > -1 && ed < RP - 1 ? -ra : 0; const high = q.len === X ? 1.75 : q.len === P ? 3.0 : 3.9; q.t.forEach((l, i) => { if (!l) return; const T = k === 1 ? (q.z === ZF ? 0.9 : 5.0) + (R - q.x) * 0.05 : 0; let p = d > 0.05 ? 1 - clamp(d / 3) : k === 0 ? 0 : k === 1 ? seg(t, T, T + 0.5) : 1; const num = q.len === X && (k === 4 ? 1 : 0); if (q.t[1]) p *= i === num ? 1 : 0; show(l, p); l.position.copy(PT(x, high, q.z)); }); }
    const on = Array(8).fill(0); if (k === 1) { on[0] = seg(t, 2.4, 3.8); on[1] = seg(t, 6.9, 8.3); } else if (k === 2) { on[0] = on[1] = 1 - seg(t, 1.0, 1.4); on[2] = on[3] = seg(t, 4.6, 5.6) * (1 - seg(t, 9.0, 9.4)); on[4] = on[5] = seg(t, 12.6, 13.6); } else if (k === 3) { on[4] = on[5] = 1 - seg(t, 1.8, 2.2); } else if (k === 4) { on[6] = seg(t, 1.6, 3.0); on[7] = seg(t, 6.4, 7.8); }
    M.forEach((m, i) => m.set(on[i])); one.forEach((o, i) => { const p = k === 3 ? seg(t, 2.6 + i * 0.6, 3.6 + i * 0.6) : 0; o.d.userData.set(p); show(o.l, clamp(p * 2 - 1)); });
  } };
}

// ------------------------------------------------------------------ shelf on the wall: 1 unit = 10 cm
function shelf(S) {
  const g = new THREE.Group(), J = rng(3); S.scene.add(g); const wl = mesh(new THREE.PlaneGeometry(40, 24), real("m825Wall", "#e6d5b8", { roughness: 0.95 }), g, 0, 2, -3.0); wl.castShadow = false; const wd = real("wood", "#9a6a42", { roughness: 0.55 }), L = TOT / 10; mesh(rbox(9.4, 0.22, 3.0, 0.03, 0.03), wd, g, 0, -0.11, -1.45); for (const s of [-1, 1]) { mesh(rbox(0.16, 0.9, 0.12, 0.02, 0.02), std("#2a2e31", { metalness: 0.5, roughness: 0.5 }), g, s * 3.2, -0.65, -2.9); }
  const end = real("wood", "#d8ad74", { roughness: 0.5 }); for (const s of [-1, 1]) { const p = new THREE.Shape([[0, 0], [1.1, 0], [1.1, 0.24], [0.24, 0.5], [0.24, 2.0], [0, 2.0]].map((a) => new THREE.Vector2(...a))), G = new THREE.ExtrudeGeometry(p, { depth: 1.5, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, bevelOffset: -0.02 }); const o = mesh(G, end, g, s * L / 2, 0, s > 0 ? -2.0 : -0.5); if (s < 0) o.rotation.y = Math.PI; }
  const bc = ["#c0392b", "#2d7a55", "#e08e1b", "#6b4a9a"], tags = [], b2 = []; for (let i = 0; i < N; i++) { const x0 = -L / 2 + i * L / N, b = binder(W, "#1f4f8f", "x"); g.add(b); b.position.set(x0 + W / 20, 0, 0); const kh = 2.2 + 0.12 * i, bk = mesh(rbox(BK / 10 - 0.004, kh, 1.6, 0.03, 0.02), real("m825Card", bc[i], { roughness: 0.6 }), g, x0 + W / 10 + BK / 20, kh / 2, -0.85); mesh(new THREE.BoxGeometry(BK / 10 - 0.02, 0.03, 0.02), std("#f0d79a", { metalness: 0.5, roughness: 0.4 }), g, bk.position.x, kh - 0.35, -0.045); mesh(new THREE.BoxGeometry(BK / 10 - 0.02, 0.03, 0.02), std("#f0d79a", { metalness: 0.5, roughness: 0.4 }), g, bk.position.x, 0.35, -0.045);
    const q = mtag(BK + "", OR, 0.36); g.add(q); q.position.set(bk.position.x, kh + 0.28, -0.05); b2.push(q); const a = mtag(W + " {cm}", BLUE, 0.38); g.add(a); a.position.set(b.position.x, 1.35, 0.1); tags.push(a); }
  const y = 0.02, z = 0.28, d = dim(V(-L / 2, y, z), V(L / 2, y, z), "#ffffff", g, 0.026), dl = mtag(TOT + " {cm}", DARK, 0.42); g.add(dl); dl.position.set(0, y - 0.14, z + 0.05);
  // plant and clock beside the files
  const pot = lathe([[0, 0], [0.42, 0], [0.5, 0.75], [0.54, 0.78], [0.54, 0.9], [0.46, 0.9], [0.44, 0.76], [0, 0.74]], 44); mesh(pot, new THREE.MeshPhysicalMaterial({ color: "#e9e5da", roughness: 0.3, clearcoat: 0.6 }), g, -3.75, 0, -1.2); { const LF = [], n = 8, lg = (() => { const p = [], ix = []; for (let i = 0; i <= n; i++) { const u = i / n, wv = 0.10 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * u)), 0.7), zz = 0.55 * u * u, yy = 1.6 * u - 0.45 * u * u; p.push(-wv, yy, zz, 0, yy - 0.03, zz + 0.02, wv, yy, zz); if (i) { const a = i * 3; ix.push(a - 3, a - 2, a, a, a - 2, a + 1, a - 2, a - 1, a + 1, a + 1, a - 1, a + 2); } } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setIndex(ix); G.computeVertexNormals(); return G; })(); for (let k = 0; k < 26; k++) LF.push([V(-3.75 + (J() - 0.5) * 0.3, 0.74, -1.2 + (J() - 0.5) * 0.3), [-0.1 + 0.5 * J(), k * 2.4, 0], 0.8 + 0.5 * J(), ["#4f8f45", "#3f7a3a", "#6aa554"][k % 3]]); many(lg, new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, roughness: 0.45, clearcoat: 0.3 }), LF, g); }
  { const c = new THREE.Group(); g.add(c); c.position.set(3.85, 0.86, -1.2); c.rotation.y = -0.25; const br = std("#c79a4a", { metalness: 0.85, roughness: 0.3 }); const o = mesh(cyl(0.74, 0.74, 0.34, 56), br, c); o.rotation.x = Math.PI / 2; const fc = mesh(new THREE.CircleGeometry(0.66, 56), new THREE.MeshStandardMaterial({ roughness: 0.5, map: tex(512, 512, (x) => { x.fillStyle = "#fdfaf0"; x.fillRect(0, 0, 512, 512); x.translate(256, 256); for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; x.fillStyle = DARK; x.font = "700 58" + F; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(i), 192 * Math.sin(a), -192 * Math.cos(a)); } x.strokeStyle = DARK; x.lineCap = "round"; x.lineWidth = 16; x.beginPath(); x.moveTo(0, 0); x.lineTo(-88, -72); x.stroke(); x.lineWidth = 10; x.beginPath(); x.moveTo(0, 0); x.lineTo(80, -140); x.stroke(); x.beginPath(); x.arc(0, 0, 16, 0, 7); x.fill(); }) }), c, 0, 0, 0.176); fc.castShadow = false; for (const s of [-1, 1]) { const l = mesh(cyl(0.05, 0.03, 0.34, 12), br, c, s * 0.42, -0.72, 0); l.rotation.z = s * 0.4; } }
  void sphere; void slab; void lerp; return { g, pose(t) { const an = t >= 10; d.userData.set(an ? 1 : seg(t, 1.6, 2.8)); show(dl, an ? 1 : seg(t, 2.4, 3.0)); b2.forEach((o, i) => show(o, an ? 1 : seg(t, 0.8 + i * 0.15, 1.3 + i * 0.15))); tags.forEach((o, i) => show(o, an ? seg(t, 10.8 + i * 0.2, 11.3 + i * 0.2) : 0)); } };
}

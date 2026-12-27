// Film "10 throws or 1000 throws?" - Mathematics 8, topic 13.2 Experimental and theoretical probabilities. Exports the dice (geometry, picture, tumbling).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, std, bench, backdrop, radial, UP } from "./core.js";
import { chip } from "./m8-8-2.js";
import { rod } from "./m7-8-2.js";
import { canvasTex } from "./s8-5-1.js";

const TAU = Math.PI * 2;
LOOKS.m813felt = `float f = vn(q * 70.), g = vn(vec3(q.x * 130., 1., q.z * 40.)), n = fbm(q * .9); hgt = .003 * f + .002 * g; tint = vec3(.80 + .20 * f + .10 * g) * (.86 + .24 * n);`;
LOOKS.m813slate = `float n = fbm(q * 1.4), f = vn(q * 45.), s = vn(vec3(q.x * 2.2 + q.y * 1.1, q.y * 7., 1.)); hgt = .001 * f; tint = vec3(.86 + .18 * f) + vec3(.55, .60, .56) * smoothstep(.42, .80, n * .7 + s * .4) * .42;`;

// ------------------------------------------------------------------ the throws: one fixed random series, really counted
export function throws(seed, n) { const R = rng(seed); for (let i = 0; i < 5; i++) R(); return [...Array(n)].map(() => 1 + Math.floor(R() * 6)); }
export const count = (list, n = list.length) => { const c = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) c[list[i] - 1]++; return c; };
const ALL = throws(185, 1000), C10 = count(ALL, 10), C1000 = count(ALL), QUIZ = throws(53, 25), QC = count(QUIZ);   // 10 throws: 1 0 1 2 3 3; 1000 throws: 179 150 165 169 168 169; quiz: 6 fours in 25
const RUN = (() => { let c = 0; return ALL.map((v, i) => (c += v === 6 ? 1 : 0) / (i + 1)); })(), THEORY = 1 / 6, f3 = (x) => x.toFixed(3);

// ------------------------------------------------------------------ dice: opposite faces add up to 7
const FACE = [3, 4, 1, 6, 2, 5], NORMAL = { 3: V(1, 0, 0), 4: V(-1, 0, 0), 1: V(0, 1, 0), 6: V(0, -1, 0), 2: V(0, 0, 1), 5: V(0, 0, -1) }, HALF = 0.5, RO = 0.1;
export const SETTLE = [null, 1, 2, 3, 4, 5, 6].map((v) => v && new THREE.Quaternion().setFromUnitVectors(NORMAL[v], UP));   // turns the dice so that face v is on top
/** dice with edge 1 and round edges; n = 3 (small) or 7 (close) pieces per edge */
export function diceGeo(n) {
  const G = new THREE.BoxGeometry(1, 1, 1, n, n, n), p = G.attributes.position, N = G.attributes.normal, uv = G.attributes.uv, I = V(0, 0, 0), P = V(0, 0, 0), m = (n - 1) / 2, f = (x) => { const k = Math.round((x + 0.5) * n), s = Math.sign(k - n / 2), e = Math.min(k, n - k); return s * (HALF - RO * e / m); }, per = p.count / 6;
  for (let i = 0; i < p.count; i++) { P.set(f(p.getX(i)), f(p.getY(i)), f(p.getZ(i))); const k = Math.floor(i / per), u = f(uv.getX(i) - 0.5) + 0.5, v = f(uv.getY(i) - 0.5) + 0.5; uv.setXY(i, (k % 3 + 0.01 + u * 0.98) / 3, (1 - Math.floor(k / 3) + 0.01 + v * 0.98) / 2); I.set(clamp(P.x + 0.4) - 0.4, clamp(P.y + 0.4) - 0.4, clamp(P.z + 0.4) - 0.4); I.x = Math.max(-0.4, Math.min(0.4, P.x)); I.y = Math.max(-0.4, Math.min(0.4, P.y)); I.z = Math.max(-0.4, Math.min(0.4, P.z)); P.sub(I).normalize(); N.setXYZ(i, P.x, P.y, P.z); I.addScaledVector(P, RO); p.setXYZ(i, I.x, I.y, I.z); }
  return G;
}
/** the six faces in one picture, in the order of the sides of the box */
export function dicePicture() {
  return canvasTex(1536, 1024, (g) => { g.fillStyle = "#fbf6ea"; g.fillRect(0, 0, 1536, 1024); const L = 0.26, PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
    FACE.forEach((v, k) => { const cx = (k % 3 + 0.5) * 512, cy = (Math.floor(k / 3) + 0.5) * 512; for (const [a, b] of PIP[v]) { const x = cx + a * L * 502, y = cy + b * L * 502, r = v === 1 ? 62 : 52, h = g.createRadialGradient(x - 10, y - 14, r * 0.2, x, y, r); h.addColorStop(0, "#0c0d10"); h.addColorStop(0.72, "#1b1d22"); h.addColorStop(0.9, "#3b3d42"); h.addColorStop(1, "#8d8a82"); g.fillStyle = h; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }); });
}
const Q1 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), E = new THREE.Matrix4(), S3 = V(1, 1, 1), YAW = new THREE.Quaternion(), OUTP = V(0, 0, 0), OUTQ = new THREE.Quaternion();
const reach = (q) => { const e = E.makeRotationFromQuaternion(q).elements; return (HALF - RO) * (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) + RO; };   // from the centre down to the lowest point of the turned dice
const HOP = [[0, 0.44, 1], [0.44, 0.72, 0.30], [0.72, 0.88, 0.08]], hop = (p) => { if (p < 0.44) return 1 - (p / 0.44) ** 2; for (const [a, b, h] of HOP) if (p >= a && p < b) { const u = (p - a) / (b - a); return h * 4 * u * (1 - u); } return 0; };
/** a thrown dice: p 0..1; lies still with face v on top at (x, z) when p = 1. The lowest point never goes under the table */
export function tumble(p, s, v, x, z, yaw, dir, far, high, axis, turns) {
  p = clamp(p); const r = Math.pow(1 - p, 1.7); OUTQ.setFromAxisAngle(UP, yaw).multiply(SETTLE[v]); if (r > 0) OUTQ.premultiply(Q1.setFromAxisAngle(axis, -turns * TAU * r)); OUTP.set(x + Math.cos(dir) * far * r, s * reach(OUTQ) + high * hop(p), z + Math.sin(dir) * far * r); return M4.compose(OUTP, OUTQ, S3.set(s, s, s));
}

const R0 = rng(77), rnd = (a, b) => a + (b - a) * R0(), axisOf = (dir) => V(Math.sin(dir) + rnd(-0.35, 0.35), rnd(-0.3, 0.3), -Math.cos(dir) + rnd(-0.35, 0.35)).normalize();
const BIG = 0.62, SPOT = ALL.slice(0, 10).map((v, k) => { const dir = rnd(-0.1, 0.35); return { x: (Math.floor(k / 2) - 2) * 1.32 + rnd(-0.14, 0.14), z: (k % 2 ? -1.15 : -2.4) + rnd(-0.12, 0.12), yaw: rnd(-0.7, 0.7), dir, ax: axisOf(dir), n: rnd(1.6, 2.4) }; }), START = (k) => 1.0 + k * 0.68, FLY = 1.15;
const TINY = 0.142, PIT = 0.15, WIDE = 8, BAR = 1.38, BASE = 1.62, RAIN = ALL.map((v, k) => k), CELLS = (() => { const a = [...RAIN], R = rng(9); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; })();
const DROP = ALL.map((v, k) => { const c = CELLS[k], dir = rnd(0, TAU); return { x: (c % 40 - 19.5) * 0.243 + rnd(-0.021, 0.021), z: (Math.floor(c / 40) - 12) * 0.225 - 0.1 + rnd(-0.012, 0.012), yaw: rnd(-3.1, 3.1), dir, ax: axisOf(dir), n: rnd(1, 2), t: 0.9 + 3.0 * R0(), up: rnd(0.3, 1.5), w: R0() }; });
const NTH = (list) => { const c = [0, 0, 0, 0, 0, 0]; return list.map((v) => c[v - 1]++); }, N10 = NTH(ALL.slice(0, 10)), N1000 = NTH(ALL), X6 = (v, w) => (v - 3.5) * w;
const QS = QUIZ.map((v, k) => ({ x: (k % 5 - 2) * 0.98 + rnd(-0.1, 0.1), z: (Math.floor(k / 5) - 2) * 0.82 + rnd(-0.02, 0.02), yaw: rnd(-0.6, 0.6) }));
// graph on the board: x = number of throws, y = relative frequency of 6 so far
const GW = 6.1, GH = 2.75, GX = (n) => -2.62 + (n / 1000) * GW, GY = (p) => 0.62 + (p / 0.35) * GH, FROM = 10;

export default {
  id: "m8-13-2", book: "8", sec: "13.2", poster: 3, title: { en: "10 throws or 1000 throws?", vi: "Tung 10 lần hay 1000 lần?" },
  scenes: [
    { name: "Question", dur: 8, en: "You throw a fair dice many times. How often do you expect a 6?", vi: "Tung một con xúc xắc cân đối. Bao lâu thì ra mặt 6 một lần?", caps: [[0.8, 8, "How often will a fair dice show <b>6</b>?"]],
      cam: [[0, [-1.2, 2.4, 5.2], [0.2, 0.45, 0]], [8, [0.5, 3.2, 3.6], [0, 0.35, 0.05]]] },
    { name: "Theory", dur: 9, stack: true, en: "All six faces are equally likely, and only one is a 6. This is the theoretical probability.", vi: "Sáu mặt đồng khả năng, chỉ một mặt là 6. Đây là xác suất lí thuyết.", caps: [[0.8, 9, "<b>Theoretical</b> probability of 6:"], [3.0, 9, "<b class='hi'>1/6 = 0.167</b>"]],
      cam: [[0, [-0.8, 4.8, 6.6], [0, 0.2, 0.35]], [9, [0.5, 5.1, 6.2], [0, 0.2, 0.35]]] },
    { name: "10 throws", dur: 16, stack: true, flow: true, en: "Now we try it: 10 throws give 3 sixes. Divide sixes by throws to get the experimental probability, 0.3. That is still far from 0.167.", vi: "Tung 10 lần rồi xếp theo số chấm. Xác suất thực nghiệm = số lần ra 6 ÷ số lần tung. Mới 10 lần nên còn cách xa 0.167.", caps: [[0.8, 8.4, "Throw the dice <b>10</b> times."], [11.0, 16, "<b>Experimental</b> probability of 6:"], [12.0, 16, "<b class='big'>3/10 = 0.3</b>"]],
      cam: [[0, [0.6, 5.4, 4.9], [0, 0, -1.35]], [7.6, [0.2, 6.0, 4.5], [0, 0, -1.35]], [8.7, [0, 9.0, 5.6], [0.1, 0, -0.65]], [10.0, [0, 9.0, 5.7], [0.1, 0, -0.5]], [11.6, [0, 8.0, 5.9], [0.2, 0, 0.75]], [16, [0.4, 8.0, 5.8], [0.3, 0, 0.75]]] },
    { name: "1000 throws", dur: 17, stack: true, flow: true, en: "After 1000 throws, there are 169 sixes. The six columns are almost equal, and 0.169 is very close to 0.167.", vi: "Tung 1000 lần rồi lại xếp: 169 lần ra 6. Sáu cột bây giờ gần bằng nhau, và 0.169 rất gần 0.167.", caps: [[0.8, 6.6, "Now <b>1000</b> throws."], [9.6, 17, "<b>Experimental</b> probability of 6:"], [10.6, 17, "<b class='big'>169/1000 = 0.169</b>"]],
      cam: [[0, [-0.6, 6.4, 8.4], [0, 0, 0.3]], [6.4, [0, 8.6, 6.8], [0, 0, 0.3]], [9.4, [0, 10.4, 5.2], [0.15, 0, 0.62]], [17, [0.2, 10.4, 5.1], [0.2, 0, 0.62]]] },
    { name: "Compare", dur: 12, flow: true, en: "The yellow line shows the experimental probability of a 6 after each throw. With more throws, it stays closer to the theoretical probability.", vi: "Đường vàng: xác suất thực nghiệm của mặt 6 sau mỗi lần tung (cùng dãy 1000 lần ấy). Càng tung nhiều, càng gần đường lí thuyết.", caps: [[0.8, 5.4, "Few throws: the line <b>jumps</b>."], [5.6, 12, "Many throws: it stays near <b class='hi'>0.167</b>."]],
      cam: [[0, [-1.2, 2.5, 7.6], [0.1, 2.0, 0]], [12, [0.6, 2.5, 7.7], [0.1, 2.0, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Count the fours, then divide by the number of throws. What is the experimental probability?", ans: "Right! It is 6 out of 25.", vi: "Đếm số lần ra mặt 4, rồi chia cho tổng số lần tung.", caps: [[0.6, 10, "25 throws. Count the <b>fours</b>."], [2.2, 10, "<b>Experimental</b> probability of 4?"], [10.5, 14, "<b class='big'>6/25 = 0.24</b>"]],
      cam: [[0, [-0.4, 9.1, 4.5], [0, 0, 0.36]], [14, [0.4, 9.2, 4.3], [0, 0, 0.36]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S; scene.background = backdrop((g) => radial(g, 480, 200, 660, [[0, "#5d5348"], [0.5, "#332c27"], [1, "#141110"]]));
    const table = new THREE.Group(); scene.add(table); mesh(new THREE.BoxGeometry(30, 0.2, 18), real("m813felt", "#1f6b4a", { roughness: 1 }), table, 0, -0.1, 0).castShadow = false;
    const mat = new THREE.MeshPhysicalMaterial({ map: dicePicture(), roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.2, envMapIntensity: 0.7 }), many = new THREE.InstancedMesh(diceGeo(3), mat, 1000), big = new THREE.InstancedMesh(diceGeo(7), mat, 25), ivory = new THREE.Color("#ffffff"), hot = new THREE.Color("#ffa63d"), col = new THREE.Color(); for (const m of [many, big]) { m.frustumCulled = false; m.castShadow = m.receiveShadow = true; for (let k = 0; k < m.count; k++) m.setColorAt(k, ivory); scene.add(m); }
    const num = [1, 2, 3, 4, 5, 6].map((v) => chip(table, String(v), { h: 0.08, bg: v === 6 ? "#b34a00" : "rgba(10,24,36,.88)" })), p10 = C10.map((c) => chip(table, f3(c / 10).slice(0, 3), { h: 0.08 })), p1000 = C1000.map((c, i) => chip(table, f3(c / 1000), { h: 0.078, bg: i === 5 ? "#b34a00" : "rgba(10,24,36,.88)" })), line = [...Array(24).keys()].map(() => rod(table, "#ffd43b", 0.018)), th = chip(table, "0.167", { h: 0.078, color: "#1d2a36", bg: "#ffd43b" });
    const dashed = (z, x0, x1, k, y) => { const w = (x1 - x0) / line.length; line.forEach((l, i) => l.set(V(x0 + i * w, y, z), V(x0 + (i + 0.6) * w, y, z), k * line.length > i ? 1 : 0)); };
    // chalkboard
    const bd = new THREE.Group(); scene.add(bd); const wood = real("wood", "#9a6a42", { roughness: 0.55 }); mesh(new THREE.BoxGeometry(8.6, 4.3, 0.1), real("m813slate", "#24423a", { roughness: 0.95 }), bd, 0, 2.05, -0.06); for (const [x, y, w, h] of [[0, 4.26, 8.94, 0.17], [0, -0.16, 8.94, 0.17], [-4.38, 2.05, 0.17, 4.3], [4.38, 2.05, 0.17, 4.3]]) mesh(new THREE.BoxGeometry(w, h, 0.22), wood, bd, x, y, 0); mesh(new THREE.BoxGeometry(8.9, 0.07, 0.4), wood, bd, 0, -0.26, 0.24);
    const px = 230, art = canvasTex(8.6 * px, 4.3 * px, (g) => { const X = (x) => (x + 4.3) * px, Y = (y) => (4.2 - y) * px, R = rng(3), chalk = (a, b, w, c) => { g.strokeStyle = c; g.lineCap = "round"; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) * px, n = Math.max(2, Math.round(L / 6)); for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n; g.globalAlpha = 0.72 + 0.28 * R(); g.lineWidth = w * (0.8 + 0.4 * R()); g.beginPath(); g.moveTo(X(lerp(a[0], b[0], u)), Y(lerp(a[1], b[1], u))); g.lineTo(X(lerp(a[0], b[0], v)), Y(lerp(a[1], b[1], v))); g.stroke(); } g.globalAlpha = 1; }, W = "#f3f1e8";
      chalk([GX(0), GY(0)], [GX(1040), GY(0)], 8, W); chalk([GX(0), GY(0)], [GX(0), GY(0.355)], 8, W); g.fillStyle = W; g.textBaseline = "middle"; const F = (s, i = "") => { g.font = i + "600 " + Math.round(s * px) + "px 'Segoe Print', 'Bradley Hand', 'Segoe UI', system-ui, sans-serif"; }; F(0.29); g.textAlign = "right"; for (const v of [0.1, 0.2, 0.3]) { chalk([GX(0) - 0.09, GY(v)], [GX(0) + 0.05, GY(v)], 7, W); g.fillText(v.toFixed(1), X(GX(0) - 0.16), Y(GY(v))); } g.textAlign = "center"; for (const v of [0, 500, 1000]) { chalk([GX(v), GY(0) - 0.08], [GX(v), GY(0) + 0.05], 7, W); g.fillText(String(v), X(GX(v)), Y(GY(0) - 0.29)); } g.fillText("throws", X(GX(760)), Y(GY(0) - 0.29)); });
    const face = mesh(new THREE.PlaneGeometry(8.6, 4.3), new THREE.MeshBasicMaterial({ map: art, transparent: true, depthWrite: false, toneMapped: false }), bd, 0, 2.05, 0.002); face.castShadow = face.receiveShadow = false;
    const tl = [...Array(30).keys()].map(() => rod(bd, "#ffb04a", 0.018)), TT = chip(bd, "theoretical 0.167", { h: 0.076, bg: "#b34a00" }), TE = chip(bd, "experimental", { h: 0.076, color: "#1d2a36", bg: "#ffe45c" });
    // the line of the relative frequency: strip with a point for every throw from the tenth on
    const n = 1000 - FROM + 1, P = new Float32Array(n * 6), I = [], pts = RUN.slice(FROM - 1).map((p, i) => [GX(i + FROM), GY(p)]); for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = 0.021; P.set([pts[i][0] - dy / l * w, pts[i][1] + dx / l * w, 0.012, pts[i][0] + dy / l * w, pts[i][1] - dx / l * w, 0.012], i * 6); if (i) I.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); }
    const LG = new THREE.BufferGeometry(); LG.setAttribute("position", new THREE.BufferAttribute(P, 3)); LG.setIndex(I); const graph = mesh(LG, new THREE.MeshBasicMaterial({ color: "#ffe45c", side: THREE.DoubleSide, toneMapped: false }), bd); graph.castShadow = graph.receiveShadow = false;
    const chalkG = new THREE.CylinderGeometry(0.045, 0.05, 0.42, 20), stick = mesh(chalkG, std("#ffe45c", { roughness: 1 }), bd), rest = mesh(chalkG, std("#f6f4ee", { roughness: 1 }), bd, -2.2, -0.175, 0.3); rest.rotation.z = Math.PI / 2; stick.rotation.z = Math.PI / 2; stick.position.set(-1.5, -0.175, 0.3); mesh(new THREE.BoxGeometry(0.75, 0.12, 0.24), wood, bd, 2.6, -0.1, 0.28); mesh(new THREE.BoxGeometry(0.75, 0.07, 0.24), std("#3c4147", { roughness: 1 }), bd, 2.6, -0.19, 0.28);

    Object.assign(S.key.shadow.camera, { left: -6, right: 6, bottom: -5, top: 5.5 }); S.key.shadow.camera.updateProjectionMatrix(); const A = V(0, 0, 0), qa = new THREE.Quaternion();
    const lay = (m, k, s, v, x, y, z, yaw) => { qa.setFromAxisAngle(UP, yaw).multiply(SETTLE[v]); m.setMatrixAt(k, M4.compose(A.set(x, y + s / 2, z), qa, S3.set(s, s, s))); };
    return function frame(k, t) {
      const board = k === 4; bd.visible = board; table.visible = !board; many.visible = k === 3; big.visible = k !== 3 && !board; S.key.position.set(-4, 9, board ? 9 : 5); S.key.intensity = board ? 1.9 : 2.6; S.hemi.intensity = 0.6; S.rim.intensity = board ? 0.3 : 0.7; S.fill.intensity = 0.5; scene.environmentIntensity = 0.7; for (const c of [...num, ...p10, ...p1000, th, TT, TE]) c.m.visible = false; if (k !== 2 && k !== 3) dashed(0, 0, 1, 0, 0);
      const tint = (m, i, p) => m.setColorAt(i, col.copy(ivory).lerp(hot, p));
      if (k === 0) { big.count = 1; big.setMatrixAt(0, tumble((t - 0.4) / 3.2, 1.25, 6, 0, 0, 0.35, -2.75, 7.5, 1.7, V(-0.35, 0.1, 0.94).normalize(), -2.2)); tint(big, 0, 0); }
      if (k === 1) { big.count = 6; const u = seg(t, 2.6, 3.4); for (let i = 0; i < 6; i++) { lay(big, i, 0.8, i + 1, X6(i + 1, 1.12), i === 5 ? 0.35 * Math.sin(Math.PI * u) : 0, 0, 0); tint(big, i, i === 5 ? u : 0); } }
      if (k === 2) {
        big.count = 10; const hi = seg(t, 11.0, 11.8); for (let i = 0; i < 10; i++) { const s = SPOT[i], v = ALL[i], u = lin(t, 8.4 + i * 0.2, 9.1 + i * 0.2); if (u <= 0) { big.setMatrixAt(i, t < START(i) ? M4.makeScale(0, 0, 0) : tumble((t - START(i)) / FLY, BIG, v, s.x, s.z, s.yaw, s.dir, 6.5, 1.5, s.ax, s.n)); } else { const h = seg(u, 0.22, 0.78); lay(big, i, BIG, v, lerp(s.x, X6(v, 1.15), h), (0.8 + 0.72 * (i % 3)) * seg(u, 0, 0.3) * (1 - seg(u, 0.7, 1)), lerp(s.z, 1.1 - N10[i] * 0.65, h), s.yaw * (1 - h)); }; tint(big, i, v === 6 ? hi : 0); }
        num.forEach((c, i) => c.at(cam, A.set(X6(i + 1, 1.15), 0.02, 1.78), seg(t, 10.6, 11.2))); const top = 1.1 + 0.325; dashed(top - 0.65 * 10 / 6, -3.5, 3.5, seg(t, 12.6, 13.6), 0.66); th.at(cam, A.set(4.05, 0.66, top - 0.65 * 10 / 6), seg(t, 13.4, 14));
      }
      if (k === 3) {
        const hi = seg(t, 9.6, 10.4), front = BASE + PIT / 2; for (let i = 0; i < 1000; i++) { const s = DROP[i], v = ALL[i], j = N1000[i], t0 = 6.4 + s.w * 1.0, u = seg(t, t0, t0 + 1.7); if (u <= 0) many.setMatrixAt(i, t < s.t ? M4.makeScale(0, 0, 0) : tumble((t - s.t) / 1.1, TINY, v, s.x, s.z, s.yaw, s.dir, 1.6, 2.2 + s.up, s.ax, s.n)); else lay(many, i, TINY, v, lerp(s.x, X6(v, BAR) + (j % WIDE - (WIDE - 1) / 2) * PIT, u), s.up * Math.sin(Math.PI * u), lerp(s.z, BASE - Math.floor(j / WIDE) * PIT, u), s.yaw * (1 - u)); tint(many, i, v === 6 ? hi * 0.9 : 0); }
        num.forEach((c, i) => c.at(cam, A.set(X6(i + 1, BAR), 0.02, BASE + 0.36), seg(t, 8.8, 9.4))); p1000.forEach((c, i) => c.at(cam, A.set(X6(i + 1, BAR), 0.02, BASE - C1000[i] / WIDE * PIT - 0.34), seg(t, 11.2 + i * 0.12, 11.8 + i * 0.12))); dashed(front - 1000 / 6 / WIDE * PIT, -4.15, 4.15, seg(t, 13.0, 14.0), 0.165); th.at(cam, A.set(4.75, 0.1, front - 1000 / 6 / WIDE * PIT), seg(t, 13.8, 14.4));
      }
      if (board) { const p = lin(t, 1.4, 9.0), m = 1 + Math.floor(Math.pow(p, 1.8) * (n - 1)), e = pts[m - 1]; LG.setDrawRange(0, (m - 1) * 6); tl.forEach((l, i) => { const x = GX(0) + i * GW / 30; l.set(V(x, GY(THEORY), 0.008), V(x + GW / 50, GY(THEORY), 0.008), 1); }); TT.at(cam, A.set(1.9, GY(THEORY) - 0.42, 0.05), seg(t, 0.8, 1.4)); TE.at(cam, A.set(-0.55, GY(0.292), 0.05), seg(t, 2.6, 3.2)); }
      if (k === 5) { big.count = 25; const hi = seg(t, 10.3, 11.0); for (let i = 0; i < 25; i++) { const s = QS[i]; lay(big, i, 0.56, QUIZ[i], s.x, 0, s.z, s.yaw); tint(big, i, QUIZ[i] === 4 ? hi : 0); } }
      big.instanceMatrix.needsUpdate = big.instanceColor.needsUpdate = true; if (k === 3) many.instanceMatrix.needsUpdate = many.instanceColor.needsUpdate = true;
    };
  }
};

// Film "How do you draw a 3D object exactly?" - Mathematics 8, section 8.3 3D shapes: front elevation, side elevation and plan view, drawn to scale.
// The furniture and the drawings come from the same list of blocks in centimetres (CHAIR, DESK): the lines are found by looking along an axis at a depth map.
import { THREE, V, clamp, lerp, seg, rng, real, mesh, std, backdrop, radial, bench, LOOKS } from "./core.js";

LOOKS.viewsCloth = `float n = fbm(q * 2.6), f = vn(q * vec3(58., 58., 58.)); hgt = .0035 * f + .006 * n; tint = vec3(.80 + .22 * n + .16 * f);`;

// boards of the chair's arms, 70 cm long: the grain runs along x and, on the two ends, upwards
LOOKS.viewsOak = `vec3 w = abs(q.x) > 1.735 ? vec3(q.y, q.z, 3.) : q; float g = fbm(vec3(w.x * .9, w.y * 9., w.z * 9.)), l = vn(vec3(w.x * 2., w.y * 55., w.z * 55.)); float ring = .5 + .5 * sin(g * 34.); hgt = .003 * l + .002 * ring; tint = mix(vec3(.62, .50, .40), vec3(1.1, 1.06, 1.), .5 * ring + .5 * l);`;

const CM = 0.05;                                                                                   // 1 cm = 0.05 units
// blocks: [x0, x1, y0, y1, z0, z1] in cm; z points to the front, y up
const CHAIR = { b: [[-40, -30, 0, 60, -35, 35], [30, 40, 0, 60, -35, 35], [-30, 30, 0, 90, -35, -15], [-30, 30, 0, 40, -15, 25]], per: 10 };
const DESK = { b: [[-60, 60, 76, 80, -30, 30], [-60, -56, 0, 76, -30, 30], [56, 60, 0, 76, -30, 30], [-56, 56, 40, 76, -28, -25], [16, 56, 56, 76, -25, 26]], per: 20 };
const DIR = { front: { u: (p) => p[0], v: (p) => p[1], d: (p) => p[2] }, side: { u: (p) => -p[2], v: (p) => p[1], d: (p) => p[0] }, plan: { u: (p) => p[0], v: (p) => -p[2], d: (p) => p[1] } };
/** what is seen from one side: the lines where the depth jumps, [u0, v0, u1, v1] in cm, and the size of the picture */
function look(things, side) {
  const A = DIR[side], R = things.b.map((b) => { const p = [b[0], b[2], b[4]], q = [b[1], b[3], b[5]], a = [A.u(p), A.u(q)], c = [A.v(p), A.v(q)]; return { u0: Math.min(...a), u1: Math.max(...a), v0: Math.min(...c), v1: Math.max(...c), d: Math.max(A.d(p), A.d(q)) }; });
  const u0 = Math.min(...R.map((r) => r.u0)), u1 = Math.max(...R.map((r) => r.u1)), v0 = Math.min(...R.map((r) => r.v0)), v1 = Math.max(...R.map((r) => r.v1)), W = u1 - u0, H = v1 - v0, D = new Float32Array(W * H).fill(-999);
  R.forEach((r) => { for (let j = r.v0 - v0; j < r.v1 - v0; j++) for (let i = r.u0 - u0; i < r.u1 - u0; i++) D[j * W + i] = Math.max(D[j * W + i], r.d); });
  const at = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? -999 : D[j * W + i]), L = [];
  for (let i = 0; i <= W; i++) for (let j = 0, s = -1; j <= H; j++) { const e = j < H && at(i - 1, j) !== at(i, j); if (e && s < 0) s = j; if (!e && s >= 0) { L.push([u0 + i, v0 + s, u0 + i, v0 + j]); s = -1; } }
  for (let j = 0; j <= H; j++) for (let i = 0, s = -1; i <= W; i++) { const e = i < W && at(i, j - 1) !== at(i, j); if (e && s < 0) s = i; if (!e && s >= 0) { L.push([u0 + s, v0 + j, u0 + i, v0 + j]); s = -1; } }
  return { L, u0, v0, W, H, w: W / things.per, h: H / things.per, per: things.per };
}
export { look };

// ------------------------------------------------------------------ furniture
/** block with softly rounded edges; its outer faces are exactly w, h, d apart */
function rbox(w, h, d, r) {
  const G = new THREE.BoxGeometry(2, 2, 2, 12, 12, 12), P = G.attributes.position, N = G.attributes.normal, H = [w / 2, h / 2, d / 2], f = (c, a) => { const i = Math.round((c + 1) * 6); return i <= 4 ? -a + r * i / 4 : i >= 8 ? a - r * (12 - i) / 4 : (i - 6) / 2 * (a - r); }, p = V(0, 0, 0), q = V(0, 0, 0);
  for (let i = 0; i < P.count; i++) { p.set(f(P.getX(i), H[0]), f(P.getY(i), H[1]), f(P.getZ(i), H[2])); q.set(clamp((p.x + H[0] - r) / (2 * H[0] - 2 * r)) * (2 * H[0] - 2 * r) - H[0] + r, clamp((p.y + H[1] - r) / (2 * H[1] - 2 * r)) * (2 * H[1] - 2 * r) - H[1] + r, clamp((p.z + H[2] - r) / (2 * H[2] - 2 * r)) * (2 * H[2] - 2 * r) - H[2] + r); p.sub(q).normalize(); N.setXYZ(i, p.x, p.y, p.z); q.addScaledVector(p, r); P.setXYZ(i, q.x, q.y, q.z); } return G;
}
function furniture(scene, F, mat, r) { // the grain of the wood runs along the longer side of each board
  const g = new THREE.Group(); scene.add(g); F.b.forEach((b, i) => { const m = mat[i % mat.length], w = (b[1] - b[0]) * CM, h = (b[3] - b[2]) * CM, d = (b[5] - b[4]) * CM, turn = w >= 40 * CM ? 0 : h > d ? 1 : 2, o = mesh(turn === 1 ? rbox(h, w, d, r[i % r.length]) : turn === 2 ? rbox(d, h, w, r[i % r.length]) : rbox(w, h, d, r[i % r.length]), m, g, (b[0] + b[1]) / 2 * CM, (b[2] + b[3]) / 2 * CM, (b[4] + b[5]) / 2 * CM); if (turn === 1) o.rotation.z = Math.PI / 2; if (turn === 2) o.rotation.y = Math.PI / 2; }); return g;
}

// ------------------------------------------------------------------ flat things in front of the camera; one unit = 1 cm on the paper
const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif", INK = new THREE.Color("#12324d"), HOT = new THREE.Color("#ff8a1f");
const flat = (o, n = 0) => { o.renderOrder = 40 + n; o.castShadow = o.receiveShadow = false; o.frustumCulled = false; return o; }, basic = (o) => new THREE.MeshBasicMaterial(Object.assign({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false }, o));
const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function words(s, h, col = "#12324d", bg = "rgba(255,253,245,.97)") { const g0 = document.createElement("canvas").getContext("2d"), f = "800 100px " + FONT; g0.font = f; const W = Math.round(g0.measureText(s).width + 56), o = flat(new THREE.Mesh(new THREE.PlaneGeometry(h * W / 140, h), basic({ map: tex(W, 140, (g) => { if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(3, 3, W - 6, 134, 40); g.fill(); } g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, W / 2, 75); }) })), 6); return o; }
const bar = (g, x0, y0, x1, y1, t, m, n = 2) => { const v = x0 === x1, o = flat(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m), n); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); o.scale.set(v ? t : Math.abs(x1 - x0) + t, v ? Math.abs(y1 - y0) + t : t, 1); g.add(o); o.userData.e = [x0, y0, x1, y1, t]; return o; };
/** dimension line with two heads and its length on it */
function dims(g, x0, y0, x1, y1, s, col, h) { const o = new THREE.Group(), m = basic({ color: col }), v = x0 === x1, a = h * 0.32; g.add(o); bar(o, x0, y0, x1, y1, h * 0.09, m, 4); [[x0, y0, 1], [x1, y1, -1]].forEach(([x, y, k]) => { const T = new THREE.BufferGeometry(), q = v ? [0, 0, 0, a * 0.55, k * a, 0, -a * 0.55, k * a, 0] : [0, 0, 0, k * a, a * 0.55, 0, k * a, -a * 0.55, 0]; T.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); m.side = THREE.DoubleSide; const c = flat(new THREE.Mesh(T, m), 4); c.position.set(x, y, 0); o.add(c); }); const w = words(s, h, col); w.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); o.add(w); return o; }
const SW = 12, SH = 13.5, BX = -3, BY = -3; // the sheet in cm, and the place of the drawing's lower left corner on it
/** squared paper with one drawing: paper, lines (they can lie on the object or on the paper), lengths on the object and on the paper */
function drawing(scene, F, side, title) {
  const K = look(F, side), D = { K, side }, P = K.per, all = D.all = new THREE.Group(); scene.add(all);
  D.sheet = new THREE.Group(); all.add(D.sheet); const px = 72; D.paper = flat(new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), basic({ map: tex(SW * px, SH * px, (g) => { g.fillStyle = "#fdfcf6"; g.beginPath(); g.roundRect(2, 2, SW * px - 4, SH * px - 4, 22); g.fill(); g.strokeStyle = "#8cc4dd"; g.lineWidth = 3; for (let i = 1; i < SW; i++) { g.beginPath(); g.moveTo(i * px, 0.75 * px); g.lineTo(i * px, 10.75 * px); g.stroke(); } for (let j = 0; j <= 10; j++) { g.beginPath(); g.moveTo(px, (j + 0.75) * px); g.lineTo(11 * px, (j + 0.75) * px); g.stroke(); } g.strokeStyle = "#b9b3a0"; g.lineWidth = 4; g.beginPath(); g.roundRect(2, 2, SW * px - 4, SH * px - 4, 22); g.stroke(); g.fillStyle = "#1d4f80"; g.font = "800 " + (title.length > 2 ? 1.5 : 2) * px + "px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; const w = g.measureText(title).width; if (w > 11.2 * px) g.font = "800 " + 1.5 * px * 11.2 * px / w + "px " + FONT; g.fillText(title, SW * px / 2, 12.2 * px); }) })), 0); D.sheet.add(D.paper);
  D.ink = new THREE.Group(); all.add(D.ink); D.m = basic({ color: "#12324d" }); D.lines = K.L.map((l) => bar(D.ink, ...l.map((x) => x / P), 0.11, D.m)); D.home = [BX - K.u0 / P, BY - K.v0 / P];
  const x0 = K.u0 / P, x1 = x0 + K.w, y0 = K.v0 / P, y1 = y0 + K.h; D.real = new THREE.Group(); all.add(D.real); D.rw = dims(D.real, x0, y0 - 7.5 / P, x1, y0 - 7.5 / P, K.W + " cm", "#c2410c", 10 / P); D.rh = dims(D.real, x0 - 8 / P, y0, x0 - 8 / P, y1, K.H + " cm", "#c2410c", 10 / P);
  D.pw = dims(D.sheet, BX, BY - 0.85, BX + K.w, BY - 0.85, K.w + " cm", "#0b6b3a", 1.2); D.ph = dims(D.sheet, BX - 1.35, BY, BX - 1.35, BY + K.h, K.h + " cm", "#0b6b3a", 1.2); D.ring = new THREE.Group(); D.sheet.add(D.ring); const rm = basic({ color: "#17a34a" }); [[-6.1, -6.85, 6.1, -6.85], [-6.1, 6.85, 6.1, 6.85], [-6.1, -6.85, -6.1, 6.85], [6.1, -6.85, 6.1, 6.85]].forEach((l) => bar(D.ring, ...l, 0.4, rm, 5)); return D;
}
const alpha = (g, a) => { g.visible = a > 0.01; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };

const H0 = 7.4, OFF = 3.25, AY = 1.92, AT = [0, 2.0, 0], far = (d, r) => ({ front: [OFF, AY, r], side: [r, AY, -OFF], plan: [OFF, r, 0.33 + 0.001 * r] }[d]), aim = (d) => ({ front: [OFF, AY, 0], side: [0, AY, -OFF], plan: [OFF, 0, 0.33] }[d]);
/** the camera goes round to one side, then far away with a longer and longer lens: the picture becomes flat */
const go = (d, from, dur) => [[0, from, AT], [2.4, far(d, 17), aim(d)], [3.6, far(d, 45), aim(d)], [4.4, far(d, 220), aim(d)], [dur, far(d, 220), aim(d)]], still = (d, dur) => [[0, far(d, 220), aim(d)], [dur, far(d, 220), aim(d)]];
const C1 = look(CHAIR, "front"), C2 = look(CHAIR, "side"), C3 = look(CHAIR, "plan"), Q1 = look(DESK, "plan"), CORNER = [9, 7.4, 13];
export default {
  id: "m8-views-8-3", book: "8", sec: "8.3", first: true, poster: 1, title: { en: "How do you draw a 3D object exactly?", vi: "Vẽ chính xác một vật 3D thế nào?" },
  scenes: [
    { name: "Question", dur: 7, en: "How can you draw this chair exactly? Photos hide the true lengths.", vi: "Em muốn vẽ chiếc ghế này thật chính xác để thợ mộc làm theo. Một bức ảnh chụp chéo không cho biết đúng các độ dài.", caps: [[0.7, 7, "How can you <b>draw</b> this armchair exactly?"]], cam: [[0, [-8.1, 5.7, 11.4], [0, 1.65, 0]], [7, [8.6, 5.6, 10.9], [0, 1.65, 0]]] },
    { name: "Front elevation to scale", dur: 22, flow: true, en: "The front elevation is the flat shape you see straight from the front. The scale is one to ten, so we divide every length by ten.", vi: `Nhìn thẳng từ phía trước ta thấy một hình phẳng: front elevation (hình chiếu đứng). Tỉ lệ 1 : ${CHAIR.per}: mọi độ dài chia cho ${CHAIR.per}.`, caps: [[0.6, 6.0, "Look from the front: the <b>front elevation</b>."], [6.5, 11, "Draw it on <b>1 cm squared paper</b>."], [11.6, 16.6, `<b>Scale 1 : ${CHAIR.per}</b>. ${C1.W} cm ÷ ${CHAIR.per} = <b>${C1.w} cm</b>`], [17.1, 22, `${C1.H} cm ÷ ${CHAIR.per} = <b>${C1.h} cm</b>`]], cam: go("front", [8, 6.4, 13], 22) },
    { name: "Side elevation", dur: 12, flow: true, en: "The side elevation is the view from the side. The height stays the same, but the width is now the chair’s depth, 70 centimetres.", vi: `Nhìn từ bên cạnh: side elevation (hình chiếu cạnh). Chiều cao giống hình trước, nhưng chiều rộng bây giờ là chiều sâu ${C2.W} cm của ghế.`, caps: [[0.6, 7.6, "Look from the side: the <b>side elevation</b>."], [8.1, 12, `${C2.W} cm ÷ ${CHAIR.per} = <b>${C2.w} cm</b>`]], cam: go("side", CORNER, 12) },
    { name: "Plan view", dur: 12, flow: true, en: "The plan view is the view straight down from above. You see the arms, the back and the seat, but not the height.", vi: "Nhìn thẳng từ trên xuống: plan view (hình chiếu bằng). Ta thấy hai tay ghế, lưng ghế và mặt ngồi, không thấy chiều cao.", caps: [[0.6, 7.6, "Look from above: the <b>plan view</b>."], [8.1, 12, `The plan view: <b>${C3.w} cm by ${C3.h} cm</b>`]], cam: go("plan", CORNER, 12) },
    { name: "Three drawings", dur: 8, en: "Three drawings at one scale show every length. Carpenters and architects use them.", vi: "Ba hình vẽ cùng tỉ lệ cho biết mọi kích thước. Thợ mộc và kiến trúc sư dùng những bản vẽ như vậy.", caps: [[0.7, 8, "Three drawings show <b>every length</b> of one chair."]], cam: [[0, [16.6, 7.6, 11.6], [5.35, 2.0, -5.1]], [8, [18.4, 7.2, 9.6], [5.05, 2.0, -5.45]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "A desk is 120 centimetres long and 60 wide. Which is the plan view?", ans: "Right! B is six centimetres long.", vi: `Bàn dài ${Q1.W} cm, rộng ${Q1.H} cm. Ba hình đều vẽ theo tỉ lệ 1 : ${DESK.per}.`, caps: [[0.6, 10, `A desk, scale 1 : ${DESK.per}.`], [2.2, 10, "Which is the <b>plan view</b>?"], [10.5, 14, `<b class='big'>B</b> ${Q1.W} cm ÷ ${Q1.per} = <b>${Q1.w} cm</b>`]], cam: [[0, [20.4, 9.9, 17.2], [6.95, 1.9, -5.85]], [10, [22.0, 9.5, 15.5], [6.75, 1.9, -6.2]], [10.01, far("plan", 220), aim("plan")], [14, far("plan", 220), aim("plan")]] }
  ],
  async build(S) {
    const { scene, camera } = S; scene.add(bench(60, 40, "#8d6a4a")); const ground = mesh(new THREE.PlaneGeometry(900, 900), std("#74543a", { roughness: 0.6 }), scene, 0, -0.006, 0); ground.rotation.x = -Math.PI / 2; const oak = (look) => real(look, "#d8ab72", { roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4 }), arm = oak("viewsOak");
    const cloth = real("viewsCloth", "#3f7186", { roughness: 0.85, sheen: 0.6, sheenRoughness: 0.5, sheenColor: "#9fc6d6" }), chair = furniture(scene, CHAIR, [arm, arm, cloth, cloth], [0.03, 0.03, 0.1, 0.1]), desk = furniture(scene, DESK, [oak("wood")], [0.018]);
    const G = { front: drawing(scene, CHAIR, "front", "front elevation"), side: drawing(scene, CHAIR, "side", "side elevation"), plan: drawing(scene, CHAIR, "plan", "plan view"), A: drawing(scene, DESK, "side", "A"), B: drawing(scene, DESK, "plan", "B"), C: drawing(scene, DESK, "front", "C") };
    scene.background = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#d6dcd8"); l.addColorStop(1, "#b4beb9"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); radial(c, 300, 140, 480, [[0, "rgba(255,250,235,.8)"], [1, "rgba(255,250,235,0)"]]); });
    S.key.position.set(-5, 11, 9); S.key.intensity = 2.3; S.hemi.intensity = 0.7; S.rim.intensity = 0.9; S.fill.intensity = 0.8; const C = S.key.shadow.camera; C.left = -7; C.right = 7; C.top = 7; C.bottom = -7; C.updateProjectionMatrix();
    const r = V(0, 0, 0), u = V(0, 0, 0), f = V(0, 0, 0), T = V(0, 0, 0), P = V(0, 0, 0);
    return function frame(n0, t0) {
      const sc = n0 === 1 && t0 >= 11, k = n0 === 0 ? 0 : n0 === 1 ? (sc ? 2 : 1) : n0 + 1, t = sc ? t0 - 11 : t0; // the second half of the second scene is about the scale
      S.key.position.set(k >= 3 ? 6 : -5, 11, 9); const flatOn = (k >= 1 && k <= 4) || (k === 6 && t >= 10.005);
      // lens: the picture is `high` units high at the object
      const to = flatOn ? aim(k <= 2 ? "front" : k === 3 ? "side" : "plan") : AT, high = !flatOn ? 0 : k === 2 || k === 6 ? H0 : lerp(9.2, H0, seg(t, 0.4, 2.6)); T.set(...to); const dist = camera.position.distanceTo(T), fov = high ? 2 * Math.atan(high / 2 / dist) * 180 / Math.PI : 32;
      camera.fov = fov; camera.near = dist * 0.05; camera.far = dist * 3 + 60; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); camera.matrixWorld.extractBasis(r, u, f); const N = dist * 0.1, HN = 2 * N * Math.tan(fov * Math.PI / 360);
      /** puts a group at the place x, y of the picture (0, 0 = middle, in picture heights); e = 1 cm of paper in picture heights */
      const put = (g, x, y, e) => { g.position.copy(camera.position).addScaledVector(f, -N).addScaledVector(r, x * HN).addScaledVector(u, (y - 0.075) * HN); g.quaternion.copy(camera.quaternion); g.scale.setScalar(Math.max(1e-5, e * HN)); };
      chair.visible = k < 6; desk.visible = k === 6; for (const n in G) G[n].all.visible = false;
      /** one drawing: on = lines appear, q = 0 on the object .. 1 on the paper, x, y, e = place and size of the paper, pa = paper; w, h, pw, ph = lengths */
      const show = (D, { on = 1, q = 1, x = 0.43, y = 0.125, e = 0.052, pa = 1, w = 0, h = 0, pw = 0, ph = 0, ring = 0 }) => {
        D.all.visible = true; const E = high ? CM * D.K.per / high : 0, ox = high ? P.copy(camera.position).negate().dot(r) / high : 0, oy = high ? P.copy(camera.position).negate().dot(u) / high + 0.075 : 0;
        put(D.sheet, x, y, e); D.paper.visible = pa > 0.01; D.paper.material.opacity = pa; put(D.ink, lerp(ox, x + D.home[0] * e, q), lerp(oy, y + D.home[1] * e, q), lerp(E, e, q)); put(D.real, ox, oy, E); D.m.color.lerpColors(HOT, INK, q);
        D.lines.forEach((o, i) => { const c = o.userData.e, g = clamp(on * 1.6 - 0.6 * i / D.lines.length), v = c[0] === c[2]; o.visible = g > 0.01; const L = (v ? c[3] - c[1] : c[2] - c[0]) * g; o.position.set(v ? c[0] : c[0] + L / 2, v ? c[1] + L / 2 : c[1], 0); o.scale.set(v ? c[4] : L + c[4], v ? L + c[4] : c[4], 1); });
        D.real.visible = w > 0.01 || h > 0.01; alpha(D.rw, w); alpha(D.rh, h); alpha(D.pw, pw); alpha(D.ph, ph); alpha(D.ring, ring);
      };
      if (k === 1) show(G.front, { on: seg(t, 4.6, 6.4), q: seg(t, 7.4, 9.4), pa: seg(t, 6.6, 7.4) });
      else if (k === 2) show(G.front, { w: seg(t, 0.8, 1.4), pw: seg(t, 2.6, 3.2), h: seg(t, 6.2, 6.8), ph: seg(t, 7.8, 8.4) });
      else if (k === 3 || k === 4) show(k === 3 ? G.side : G.plan, { on: seg(t, 4.5, 6.0), q: seg(t, 6.6, 8.2), pa: seg(t, 6.0, 6.7), w: seg(t, 8.4, 9), pw: seg(t, 9.2, 9.8), h: k === 4 ? seg(t, 9.0, 9.6) : 0, ph: k === 4 ? seg(t, 9.8, 10.4) : 0 });
      else if (k === 5) ["front", "side", "plan"].forEach((n, i) => { const p = seg(t, 0.4 + i * 0.7, 1.4 + i * 0.7); show(G[n], { x: lerp(1.4, -0.165 + i * 0.41, p), y: 0.16, e: 0.0328 }); });
      else if (k === 6 && t < 10.005) ["A", "B", "C"].forEach((n, i) => { const p = seg(t, 0.5 + i * 0.3, 1.3 + i * 0.3); show(G[n], { x: lerp(1.4, -0.165 + i * 0.41, p), y: 0.128, e: 0.0328 }); });
      else if (k === 6) show(G.B, { w: 1, pw: 1, ring: 1 });
    };
  }
};

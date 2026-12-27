// Film "Can one story mean two things?" - English 8, topic 6.4 (different interpretations of a story, each supported by evidence from the text).
// One wooden sculpture stands in the corner of a white studio. Light from the left makes the shadow of a swallow, light from the right the shadow of a house.
// The sculpture is the text, every lamp is a piece of evidence, the shadow is what a reader understands. A lamp from a place the text does not support makes no picture.
// The sculpture is computed: 120 thin layers, in each layer only the wood that is inside BOTH outlines, so both shadows are exact.
// Colours: first reading blue, second reading orange.
import { THREE, V, UP, seg, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop } from "./core.js";
import { rbox, picture, lathe } from "./lab-emag.js";
import { bars } from "./s8-3-4.js";
import { tag } from "./m7-15-3.js";
import { before } from "./e8-1-6.js";
import { sentence } from "./e8-7-6.js";
import { openPages } from "./e8-3-3.js";
import { mug } from "./e8-2-4.js";
import "./e8-2-3.js";   // the looks of floor boards, wall and oak

const PI = Math.PI, TEXT = "#24323c", BLUE = "#1c69c9", ORANGE = "#c9620a", H = 1.5, FOOT = 0.92, MID = FOOT + H / 2, WALL = -2.7;
LOOKS.e864_ply = `float g = fbm(vec3(q.x * 3., q.y * 60., q.z * 3.)), f = vn(vec3(q.x * 70., q.y * 9., q.z * 70.)); hgt = .0010 * f; tint = vec3(.80 + .26 * g + .10 * f);`;
LOOKS.e864_wall = `float n = fbm(q * 1.7), f = vn(q * 40.); hgt = .0016 * f + .005 * n; tint = vec3(.90 + .13 * n + .05 * f);`;

// ------------------------------------------------------------------ outlines: closed lines of [x, y]; holes are more lines (even-odd)
const curve = (P, n = 14) => { const C = new THREE.CatmullRomCurve3(P.map(([x, y]) => V(x, y, 0)), true, "centripetal"); return C.getPoints(P.length * n).map((p) => [p.x, p.y]); };
/** the same height for all: y from 0 to H, middle at x = 0 */
const norm = (L) => { const A = L.flat(), lo = Math.min(...A.map((p) => p[1])), hi = Math.max(...A.map((p) => p[1])), k = H / (hi - lo), x0 = Math.min(...A.map((p) => p[0])), x1 = Math.max(...A.map((p) => p[0])); return L.map((P) => P.map(([x, y]) => [(x - (x0 + x1) / 2) * k, (y - lo) * k])); };
const swallow = () => { const h = [[0.64, 0], [0.55, 0.035], [0.47, 0.10], [0.36, 0.125], [0.27, 0.15], [0.29, 0.34], [0.22, 0.60], [0.04, 0.86], [-0.30, 1.06], [-0.12, 0.74], [-0.05, 0.50], [-0.07, 0.27], [-0.14, 0.14], [-0.32, 0.105], [-0.50, 0.115], [-1.02, 0.30], [-0.70, 0.075], [-0.58, 0.0]], P = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [x, -y])], a = 0.70; const sharp = curve(P, 9); return norm([sharp.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)])]); };
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const house = () => norm([[[-0.70, 0], [0.70, 0], [0.70, 0.80], [0.88, 0.76], [0.56, 1.065], [0.56, 1.50], [0.34, 1.50], [0.34, 1.275], [0, 1.60], [-0.88, 0.76], [-0.70, 0.80]], box(-0.13, 0, 0.13, 0.46), box(-0.52, 0.34, -0.27, 0.62), box(0.27, 0.34, 0.52, 0.62), curve([[-0.11, 0.98], [0, 0.87], [0.11, 0.98], [0, 1.09]])]);
const heart = () => norm([curve([[0, 0], [0.42, 0.42], [0.74, 0.80], [0.78, 1.16], [0.52, 1.42], [0.20, 1.36], [0, 1.12], [-0.20, 1.36], [-0.52, 1.42], [-0.78, 1.16], [-0.74, 0.80], [-0.42, 0.42]])]);
const prize = () => norm([[[-0.44, 0], [0.44, 0], [0.44, 0.16], [0.30, 0.20], [0.14, 0.30], [0.09, 0.46], [0.16, 0.56], [0.36, 0.68], [0.50, 0.90], [0.56, 1.44], [-0.56, 1.44], [-0.50, 0.90], [-0.36, 0.68], [-0.16, 0.56], [-0.09, 0.46], [-0.14, 0.30], [-0.30, 0.20], [-0.44, 0.16]], curve([[0.50, 1.30], [0.74, 1.30], [0.84, 1.12], [0.72, 0.88], [0.44, 0.78], [0.49, 0.90], [0.66, 0.98], [0.74, 1.12], [0.68, 1.20], [0.52, 1.20]]), curve([[-0.50, 1.30], [-0.74, 1.30], [-0.84, 1.12], [-0.72, 0.88], [-0.44, 0.78], [-0.49, 0.90], [-0.66, 0.98], [-0.74, 1.12], [-0.68, 1.20], [-0.52, 1.20]])]);
/** where a level line is inside: [[from, to], ...]; union = lines are joined, not cut out */
function inside(L, y, union) { const cut = (P) => { const X = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if ((p[1] > y) !== (q[1] > y)) X.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); }); return X.sort((a, b) => a - b); }, pair = (X) => { const R = []; for (let i = 0; i + 1 < X.length; i += 2) if (X[i + 1] - X[i] > 0.004) R.push([X[i], X[i + 1]]); return R; }; if (!union) return pair(L.flatMap(cut).sort((a, b) => a - b)); const R = L.flatMap((P) => pair(cut(P))).sort((a, b) => a[0] - b[0]), O = []; for (const r of R) { const l = O[O.length - 1]; if (l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else O.push(r.slice()); } return O; }
/** sculpture whose shadow is outline a for light along z and outline b for light along x */
export function twoShadows(parent, a, b, { n = 120, union = [false, false], tones = ["#ecca97", "#e3bc84", "#f0d3a6", "#a8713c"] } = {}) {
  const B = [], t = H / n; for (let i = 0; i < n; i++) { const y = (i + 0.5) * t; for (const x of inside(a, y, union[0])) for (const z of inside(b, y, union[1])) B.push([x, z, y, i]); }
  const I = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), real("e864_ply", "#ffffff", { roughness: 0.6 }), B.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), C = new THREE.Color(); B.forEach(([x, z, y, i], k) => { I.setMatrixAt(k, M.compose(V((x[0] + x[1]) / 2, y, -(z[0] + z[1]) / 2), Q, V(x[1] - x[0], t * 0.999, z[1] - z[0]))); I.setColorAt(k, C.set(tones[i % 5 === 4 ? 3 : (i * 7) % 3])); }); I.castShadow = I.receiveShadow = true; I.computeBoundingSphere(); parent.add(I); return I;
}
/** theatre lamp on a stand; it shines along -z from its own origin, height h above the floor */
export function stageLamp(parent, h) {
  const g = new THREE.Group(), hd = new THREE.Group(), blk = std("#1b1d20", { roughness: 0.5, metalness: 0.4 }), st = std("#8d9398", { metalness: 0.9, roughness: 0.3 }), lens = new THREE.MeshBasicMaterial({ color: "#ffffff" }); parent.add(g); hd.position.y = h; g.add(hd);
  const b = mesh(lathe([[0.001, 0.36], [0.10, 0.355], [0.135, 0.32], [0.14, 0.05], [0.165, 0.03], [0.165, -0.02], [0.145, -0.02], [0.14, 0.0], [0.001, 0.0]], 48), blk, hd); b.rotation.x = PI / 2; const l = mesh(sphere(0.138, 36, 14), lens, hd, 0, 0, 0.0); l.scale.z = 0.18; for (let i = 0; i < 5; i++) mesh(new THREE.TorusGeometry(0.143, 0.006, 8, 40), blk, hd, 0, 0, 0.10 + i * 0.045);
  for (const [r, x, y] of [[0, 0, 0.17], [0, 0, -0.17]]) { const o = mesh(rbox(0.26, 0.17, 0.006, 0.01, 0.002), blk, hd, x, y * 1.33, -0.07); o.rotation.x = y > 0 ? 0.75 : -0.75; void r; } for (const s of [-1, 1]) { const o = mesh(rbox(0.17, 0.26, 0.006, 0.01, 0.002), blk, hd, s * 0.226, 0, -0.07); o.rotation.y = s * 0.75; }
  bars([[V(-0.19, 0, 0.16), V(-0.19, -0.23, 0.16), 0.01], [V(0.19, 0, 0.16), V(0.19, -0.23, 0.16), 0.01], [V(-0.19, -0.23, 0.16), V(0.19, -0.23, 0.16), 0.01], [V(-0.19, 0, 0.16), V(-0.13, 0, 0.16), 0.02], [V(0.19, 0, 0.16), V(0.13, 0, 0.16), 0.02]], 0.01, st, hd, 10); bars([[V(0, h - 0.23, 0.16), V(0, 0.12, 0.16), 0.016], ...[0, 1, 2].map((i) => { const a = i * 2 * PI / 3 + 0.5; return [V(0, 0.42, 0.16), V(0.40 * Math.sin(a), 0.01, 0.16 + 0.40 * Math.cos(a)), 0.011]; })], 0.016, st, g, 12);
  return { g, lens };
}

// ------------------------------------------------------------------ the film
const DG = [[4.45, 2.0, 4.45], [-0.75, 1.42, -0.75]], CA = [[4.5, 1.95, 3.3], [1.0, 1.50, -0.32]], CB = [[3.3, 1.95, 4.5], [-0.32, 1.50, 1.0]], NO = [[4.75, 2.0, 4.35], [1.75, 1.46, -0.35]], EV = [[1.80, 1.50, 1.80], [1.09, 0.665, 1.09]], LA = [[0.95, 2.05, 7.3], [0.02, 1.52, 0]], QC = [[3.45, 2.0, 4.75], [-0.17, 1.66, 1.25]];
export default {
  id: "e8-6-4", book: "e8", sec: "6.4", poster: 2, title: { en: "Can one story mean two things?", vi: "Một câu chuyện, hai cách hiểu?" },
  scenes: [
    { name: "Question", dur: 8, en: "What is this strange wooden sculpture? The answer depends on where you stand.", vi: "Một bức tượng gỗ kỳ lạ trong xưởng. Nó là hình gì? Câu trả lời tuỳ vào chỗ em đứng nhìn.", caps: [[0.6, 8, "One sculpture. What do <b>you</b> see in it?"]],
      cam: [[0, [1.6, 1.5, 4.2], [0, 1.52, 0]], [8, [3.9, 2.05, 3.0], [-0.1, 1.42, -0.1]]] },
    { name: "First reading", dur: 18, flow: true, en: "We wrote this tiny story for the film. She opens the cage, and one bird always comes back. One interpretation is that it is about freedom. The words that support this view are evidence.", vi: "Một truyện rất ngắn (phim tự viết): Cô ấy mở lồng. Một con chim luôn quay về. Cách hiểu thứ nhất (interpretation): truyện về tự do. Những từ ngữ ủng hộ cách hiểu ấy là bằng chứng (evidence).", caps: [[10.4, 13.7, "<b class='lo'>Interpretation</b>: a story about freedom"], [14.0, 18, "<b class='lo'>Evidence</b>: words that support your view"]],
      cam: [[0, ...DG], [6.39, [4.4, 2.0, 4.4], [-0.75, 1.42, -0.75]], [6.4, ...LA], [9.19, [0.80, 1.98, 6.9], [0.02, 1.52, 0]], [9.2, [4.55, 2.0, 3.5], [0.8, 1.48, -0.5]], [11, ...CA], [18, ...CA]] },
    { name: "Second reading", dur: 18, flow: true, en: "The story is the same, but now look at different words: the bird always comes back. Perhaps it is about home. Both interpretations have evidence, so both could be right.", vi: "Vẫn câu chuyện ấy, chiếu sáng những từ khác: chim luôn quay về. Cách hiểu thứ hai: truyện về mái nhà. Cả hai đều có bằng chứng, nên cả hai đều có thể đúng.", caps: [[5.2, 9.0, "Another <b class='hi'>interpretation</b>: a story about home"], [11.6, 18, "One text, two <b>interpretations</b>, both with <b>evidence</b>"]],
      cam: [[0, ...CA], [2.4, ...CB], [9.2, ...CB], [11.6, ...DG], [18, ...DG]] },
    { name: "No evidence", dur: 11, flow: true, en: "Someone says this story is about money. No words in the text support that, so you can challenge this view.", vi: "Có bạn nói: “Truyện này nói về tiền bạc.” Tìm trong bài không có từ nào ủng hộ, nên bóng không thành hình. Em có thể phản bác (challenge) cách hiểu đó.", caps: [[0.5, 5.0, "“A story about <b>money</b>?”"], [5.6, 11, "No <b>evidence</b> in the text: <b>challenge</b> this view."]],
      cam: [[0, ...CA], [1.4, ...CA], [4.6, ...NO], [11, ...NO]] },
    { name: "Every day", dur: 8, flow: true, en: "Do you and a friend disagree about a book? Ask which words show it.", vi: "Khi em và bạn hiểu khác nhau về một cuốn sách, đừng cãi nhau: hãy hỏi “Từ nào trong bài cho thấy điều đó?”", caps: [[0.5, 8, "Different views? Ask: “Which <b>words</b> show that?”"]],
      cam: [[0, [2.15, 1.72, 2.15], [1.05, 0.68, 1.05]], [8, ...EV]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "He lost the race but helped his rival. Which words are evidence that this story is about kindness?", ans: "Yes! “Helped his rival” shows kindness.", vi: "Truyện khác: “Anh ấy thua cuộc đua nhưng đã giúp đối thủ.” Một bạn đọc nói: đây là truyện về lòng tốt. Từ ngữ nào là bằng chứng?", caps: [[4.1, 10, "Which words show <b>kindness</b>?"], [10.5, 14, "<b class='big'>B</b> is the evidence for <b class='big'>kindness</b>."]],
      cam: [[0, ...QC], [14, ...QC]] }
  ],
  async build(S) {
    const { scene, key } = S; scene.background = backdrop((c) => { c.fillStyle = "#1a1c20"; c.fillRect(0, 0, 960, 540); });
    const wl = real("e864_wall", "#efece4", { roughness: 0.95 }), fl = mesh(new THREE.PlaneGeometry(14, 14).rotateX(-PI / 2), real("e823_floor", "#a9825c", { roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.4 }), scene, WALL + 7, 0, WALL + 7), w1 = mesh(new THREE.PlaneGeometry(14, 6), wl, scene, WALL + 7, 3, WALL), w2 = mesh(new THREE.PlaneGeometry(14, 6), wl, scene, WALL, 3, WALL + 7); w2.rotation.y = PI / 2; [fl, w1, w2].forEach((o) => { o.castShadow = false; });
    const sk = std("#f6f3ec", { roughness: 0.6 }); mesh(rbox(14, 0.14, 0.02, 0.004, 0.003), sk, scene, WALL + 7, 0.07, WALL + 0.012); mesh(rbox(14, 0.14, 0.02, 0.004, 0.003), sk, scene, WALL + 0.012, 0.07, WALL + 7).rotation.y = PI / 2;
    const pl = new THREE.Group(); scene.add(pl); mesh(rbox(0.58, FOOT - 0.05, 0.58, 0.008, 0.006), std("#f1eee6", { roughness: 0.7 }), pl, 0, (FOOT - 0.05) / 2, 0); mesh(cyl(0.26, 0.26, 0.05, 64), std("#2a2c30", { metalness: 0.6, roughness: 0.4 }), pl, 0, FOOT - 0.025, 0);
    const A = twoShadows(scene, swallow(), house()), B = twoShadows(scene, prize(), heart(), { union: [true, false] }); A.position.y = B.position.y = FOOT; const sw = swallow(), rod = (() => { let best = [0, H]; for (let x = -0.2; x <= 0.2; x += 0.01) for (let y = 0.01; y < best[1]; y += 0.01) if (inside(sw, y).some(([p, q]) => p < x - 0.02 && q > x + 0.02)) { best = [x, y]; break; } return best; })(), rd = mesh(cyl(0.011, 0.011, rod[1] + 0.04, 16), std("#9aa0a6", { metalness: 0.9, roughness: 0.3 }), scene, rod[0], FOOT + rod[1] / 2, -0.19);
    // the light comes from far away (nearly parallel), so that the shadows keep the true outlines
    const spot = (c) => { const l = new THREE.SpotLight(c, 0, 0, Math.atan(1.42 / 60), 0.16, 0); l.castShadow = true; l.shadow.mapSize.setScalar(S.hq === false ? 1024 : 2048); l.shadow.camera.near = 57; l.shadow.camera.far = 66; l.shadow.bias = -0.00002; l.shadow.normalBias = 0.022; l.shadow.radius = 2; l.target.position.set(0, MID, 0); scene.add(l, l.target); return l; }, L1 = spot("#dfeaff"), L2 = spot("#ffdcae"), aim = (l, a) => { l.position.set(60 * Math.sin(a), MID, 60 * Math.cos(a)); l.target.updateMatrixWorld(); };
    const P1 = stageLamp(scene, MID), P2 = stageLamp(scene, MID); P1.g.position.set(0, 0, 4.7); P2.g.position.set(4.7, 0, 0); P2.g.rotation.y = PI / 2;
    // a table with the book and two mugs
    const tb = new THREE.Group(); tb.position.set(1.15, 0, 1.15); tb.rotation.y = PI / 4; scene.add(tb); mesh(cyl(0.52, 0.50, 0.035, 80), real("e823_oakH", "#9a6b42", { roughness: 0.45 }), tb, 0, 0.72, 0); bars([[V(0, 0.70, 0), V(0, 0.06, 0), 0.035], ...[0, 1, 2, 3].map((i) => [V(0, 0.16, 0), V(0.32 * Math.cos(i * PI / 2 + 0.8), 0.015, 0.32 * Math.sin(i * PI / 2 + 0.8)), 0.022])], 0.03, std("#24272a", { metalness: 0.5, roughness: 0.45 }), tb, 14);
    const page = (s) => picture(620, 860, (c, w, h) => { c.fillStyle = "#fbf6e8"; c.fillRect(0, 0, w, h); const R = rng(5 + s); for (let k = 0; k < 17; k++) { const y = 80 + k * 42, col = s === 0 && k >= 5 && k <= 6 ? "rgba(110,175,255,.75)" : s === 1 && k >= 9 && k <= 10 ? "rgba(255,178,84,.85)" : null; if (col) { c.fillStyle = col; c.fillRect(64, y - 11, w - 128, 38); } let u = 70; const e = w - (k % 6 === 4 ? 260 : 74); c.fillStyle = "rgba(52,50,54,.62)"; while (u < e - 16) { const l = Math.min(22 + R() * 66, e - u); c.fillRect(u, y, l, 13); u += l + 13; } } });
    const bk = openPages(tb, page(0), page(1), 0.24, 0.33, "#6b2f36"); bk.position.set(0, 0.738, 0.04); for (const [x, c, z] of [[-0.10, "#1c69c9", -0.19], [0.13, "#d9700a", -0.19]]) { const m = mesh(rbox(0.028, 0.13, 0.0015, 0.002, 0.0005), std(c, { roughness: 0.6 }), tb, x, 0.773, z); m.rotation.x = -PI / 2; } const m1 = mug(tb, "#3f6f9c"), m2 = mug(tb, "#c98a4a"); m1.g.position.set(-0.36, 0.738, -0.08); m1.g.rotation.y = 2.4; m2.g.position.set(0.36, 0.738, -0.10); m2.g.rotation.y = 0.5;
    const P = (c, s) => ({ c, faces: [s] }), T = [sentence(scene, [P(TEXT, "She"), P(BLUE, "opened the cage."), P(TEXT, "One bird"), P(ORANGE, "always came back.")], { h: 0.074 }), sentence(scene, [P(BLUE, "opened the cage")]), sentence(scene, [P(ORANGE, "always came back")]), sentence(scene, [P(TEXT, "He"), P(TEXT, "lost the race"), P(TEXT, "but"), P(TEXT, "helped his rival.")])];
    const t1 = tag("freedom", scene, { h: 0.30, color: "#ffffff", bg: BLUE }), t2 = tag("home", scene, { h: 0.30, color: "#ffffff", bg: ORANGE }), q0 = before(...QC, 3, 1), opt = ["A  lost the race", "B  helped his rival"].map((s, i) => { const o = tag(s, scene, { h: 0.17 }); o.position.copy(q0.p).add(V(-0.62 + 1.24 * i, 0.60, 0).applyQuaternion(q0.q)); return o; });
    Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); key.shadow.camera.updateProjectionMatrix(); scene.add(key.target);
    return function frame(k, t) {
      T.forEach((x) => x.hide()); [t1, t2, ...opt].forEach((o) => o.show(0)); const pop = (a) => seg(t, a, a + 0.5), say = (i, a, b) => { if (t < b + 0.4) T[i].draw(S.camera, (j) => ({ k: pop(a + 0.35 * j) * (1 - seg(t, b, b + 0.4)) })); };
      let a = 0, b = 0, day = 0.30, ang = 0; A.visible = rd.visible = k < 4; pl.visible = k !== 4; B.visible = k === 5; tb.visible = k === 4; P1.g.visible = P2.g.visible = k === 0 || k === 2 || k === 1;
      if (k === 0) day = 1; if (k === 1) { day = lerp(1, 0.22, seg(t, 5.6, 7.0)); a = seg(t, 7.0, 7.7); say(0, 0.4, 6.0); say(1, 7.2, 30); t1.show(pop(9.8)); }
      if (k === 2) { day = 0.22; a = Math.max(1 - seg(t, 1.0, 1.8), seg(t, 10.6, 11.4)); b = seg(t, 2.4, 3.1); if (t < 1.4) T[1].draw(S.camera, () => ({ k: 1 - seg(t, 0.8, 1.2) })); say(2, 2.6, 9.4); t1.show(Math.max(1 - seg(t, 0.8, 1.2), pop(11.4))); t2.show(pop(4.6)); }
      if (k === 3) { day = 0.22; a = 1; ang = -0.62 * seg(t, 1.4, 4.6); t1.show(1 - seg(t, 0.9, 1.3)); }
      if (k === 4) { day = 0.9; a = b = 0.4; } if (k === 5) { day = lerp(1, 0.22, seg(t, 9.8, 10.8)); b = seg(t, 10.8, 11.5); say(3, 0.2, 3.7); opt.forEach((o, i) => o.show(seg(t, 4.2 + 0.3 * i, 4.7 + 0.3 * i) * (i === 1 || t < 10 ? 1 : 1 - seg(t, 10.2, 10.7)))); }
      aim(L1, ang); aim(L2, PI / 2); L1.intensity = 3.3 * a; L2.intensity = 3.1 * b; P1.lens.color.setScalar(0.12 + 2.4 * a); P2.lens.color.setScalar(0.12 + 2.4 * b).multiply(L2.color);
      t1.position.set(1.62, MID, WALL + 0.1); t2.position.set(WALL + 0.1, MID, 1.62);
      key.position.set(5.5, 6.5, 3.0); key.target.position.set(0, 0.8, 0); key.target.updateMatrixWorld(); key.color.set("#fff1dc"); key.intensity = 1.5 * clamp((day - 0.25) / 0.75); S.hemi.intensity = 0.15 + 0.65 * day; S.hemi.color.set("#dfe8f6"); S.hemi.groundColor.set("#6d5a48"); S.rim.intensity = 0; S.fill.intensity = 0.25 * day; scene.environmentIntensity = 0.10 + 0.32 * day;
    };
  }
};

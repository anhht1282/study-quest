// Film "Why does it not fall faster and faster?" - Science 8, topic 3.1 Forces and motion.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, LOOKS, mesh, sphere, cyl, std, UP, backdrop } from "./core.js";
import { forceArrow, card, bars } from "./s8-3-4.js";

LOOKS["s31-cloth"] = `float f = vn(q * vec3(60., 60., 60.)), g = vn(q * 140.), n = fbm(q * 1.2); hgt = .0015 * f; tint = vec3(.86 + .12 * f + .08 * g + .12 * n);`;
LOOKS["s31-mahog"] = `float g = fbm(vec3(q.x * .8, q.y * 7., q.z * 7.)), s = .5 + .5 * sin(g * 30.); hgt = 0.; tint = mix(vec3(.55, .48, .45), vec3(1.1), .6 * s + .4 * g);`;

/** a card whose text can change */
export function liveCard(S, w, h, { bg = "#fffdf5", color = "#1d2a36" } = {}) {
  const c = document.createElement("canvas"), H = 160, W = Math.round(H * w / h); c.width = W; c.height = H; const g = c.getContext("2d"), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.renderOrder = 20; m.visible = false; S.scene.add(m); let last = null;
  return { m, hide() { m.visible = false; }, at(p, text, k = 1) {
    m.visible = k > 0.01; if (!m.visible) return; m.position.copy(p); m.quaternion.copy(S.camera.quaternion); m.scale.setScalar(k); if (text === last) return; last = text;
    g.clearRect(0, 0, W, H); g.fillStyle = bg; g.beginPath(); const r = H * 0.2; g.moveTo(r, 0); g.arcTo(W, 0, W, H, r); g.arcTo(W, H, 0, H, r); g.arcTo(0, H, 0, 0, r); g.arcTo(0, 0, W, 0, r); g.fill();
    let s = H * 0.62; const f = () => { g.font = "700 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif"; }; f(); const q = g.measureText(text).width; if (q > W * 0.9) { s *= W * 0.9 / q; f(); }
    g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, H / 2 + s * 0.04); t.needsUpdate = true;
  } };
}

// ---- the real fall: 100 kg, weight 1000 N (g = 10 N/kg), air resistance = k v²
const W = 1000, K0 = 1.5, K1 = W / 36, KQ = K1 / 3, NPU = 0.75 / 1000, OPEN = 1.24;   // steady speed under the parachute: 6 m/s; arrow units per newton
const table = (v, k, T) => { const o = []; let y = 0; for (let i = 0; i <= T * 1000; i++) { const D = k(i / 1000) * v * v; if (i % 10 === 0) o.push([v, D, y]); v += (W - D) / 100 / 1000; y += v / 1000; } return (t) => { const x = clamp(t / T) * (o.length - 1), i = Math.min(o.length - 2, Math.floor(x)), f = x - i; return o[i].map((a, j) => lerp(a, o[i + 1][j], f)); }; };
const infl = (t) => smooth(0, OPEN, t), FREE = table(0, () => K0, 2.3), V1 = FREE(2.3)[0], CHUTE = table(V1, (t) => K0 + (K1 - K0) * infl(t) ** 2, 4), QUIZ = table(8, () => 600 / 64, 2);
const RED = "#ff4b3e", BLUE = "#2f9bff";

export default {
  id: "s8-3-1", book: "s8", sec: "3.1", title: { en: "Falling, but not faster. Why?", vi: "Đang rơi mà không nhanh thêm. Vì sao?" },
  scenes: [
    { name: "Question", dur: 8, en: "It falls at a steady 6 metres per second. Why doesn’t it speed up?", vi: "Thùng hàng đang rơi, nhưng tốc độ luôn là 6 m/s. Vì sao nó không rơi nhanh dần?", caps: [[0.8, 8, "It falls, but never gets <b>faster</b>. Why?"]],
      cam: [[0, [5.5, 0.2, 10.5], [0, 1.2, 0]], [8, [2.0, 1.0, 11.0], [0, 1.15, 0]]] },
    { name: "Not moving", dur: 11, en: "The rope pulls up and the weight pulls down, both with 1000 newtons. The forces are balanced.", vi: "Thùng hàng treo yên: dây kéo lên 1000 N, trọng lượng kéo xuống 1000 N. Hai lực bằng nhau và ngược hướng: lực cân bằng.", caps: [[0.8, 11, "Not moving."], [3.4, 11, "Forces equal and opposite: <b class='lo'>balanced</b>."]],
      cam: [[0, [3.6, 1.2, 6.9], [0.4, 0.05, 0]], [11, [-0.4, 0.8, 7.0], [0.4, 0.05, 0]]] },
    { name: "Speeding up", dur: 12, flow: true, stack: true, en: "We let go. The weight is bigger than the air resistance, so the crate falls faster and faster. This is slow motion.", vi: "Thả dây: trọng lượng lớn hơn lực cản của không khí. Lực không cân bằng làm thùng rơi nhanh dần (hình quay chậm).", caps: [[0.4, 3, "Let go!"], [3.6, 12, "Weight is bigger: <b class='hi'>unbalanced</b>."], [6.4, 12, "It speeds up."]],
      cam: [[0, [-0.4, 0.8, 7.0], [0.4, 0.05, 0]], [6, [-1.6, 1.2, 7.4], [0.4, -0.05, 0]], [12, [-1.2, 1.4, 7.4], [0.4, -0.05, 0]]] },
    { name: "Parachute", dur: 15, flow: true, stack: true, en: "The open parachute has a lot of air resistance, so the crate slows down. Then the air resistance gets smaller, until the two forces are equal.", vi: "Dù mở: lực cản của không khí lớn hơn trọng lượng nên thùng chậm lại. Khi chậm lại, lực cản giảm dần đến khi hai lực bằng nhau: tốc độ không đổi.", caps: [[0.5, 3.2, "Now the parachute opens."], [3.4, 11.4, "<b>Air resistance</b> is bigger: it slows down."], [11.8, 15, "<b class='lo'>Balanced</b> again: constant speed."]],
      cam: [[0, [-1.4, 1.2, 8.4], [0.3, 0.4, 0]], [2.6, [-1.6, 0.9, 11.6], [0.2, 1.2, 0]], [10, [1.0, 0.9, 11.6], [0.2, 1.2, 0]], [15, [1.6, 1.0, 11.4], [0.2, 1.2, 0]]] },
    { name: "New direction", dur: 11, stack: true, en: "The side of the table pushes the ball. This unbalanced force sends it in a new direction.", vi: "Thành bàn đẩy quả bi: lực không cân bằng này làm quả bi đổi hướng.", caps: [[3.6, 11, "The cushion pushes the ball."], [6.2, 11, "Unbalanced force: it changes <b>direction</b>."]],
      cam: [[0, [-1.0, 6.6, 6.2], [0, 0, 0.1]], [11, [0.8, 6.4, 6.2], [0, 0, 0.1]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], flow: true, en: "Now the parachute is smaller. Compare the two forces. How will the crate’s speed change?", ans: "It speeds up! The weight is bigger.", vi: "Dù này nhỏ hơn. Thùng đang rơi: hãy so sánh hai lực. Tốc độ sẽ thay đổi thế nào?", caps: [[0.6, 10, "Smaller parachute. What happens to its <b>speed</b>?"], [10.5, 14, "<b class='big'>It speeds up!</b>"]],
      cam: [[0, [-2.4, 0.9, 10.3], [0.3, 0.85, 0]], [10, [1.4, 0.9, 10.3], [0.3, 0.85, 0]], [10.01, [1.6, 0.9, 10.3], [0.3, 0.85, 0]], [14, [0.6, 0.9, 10.2], [0.3, 0.85, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S, R = rng(31), air = new THREE.Group(), pool = new THREE.Group(); scene.add(air, pool);
    // ---- crate of planks, 0.96 wide
    const box = new THREE.Group(); air.add(box); const w = 0.96, h = 0.86, wood = ["#c1925c", "#b5854f", "#cda06a"].map((c) => real("wood", c, { roughness: 0.75 })), rail = real("wood", "#a87442", { roughness: 0.75 }), nail = std("#6b7075", { metalness: 0.8, roughness: 0.4 });
    for (let f = 0; f < 4; f++) { const s = new THREE.Group(); s.rotation.y = f * Math.PI / 2; box.add(s); for (let i = 0; i < 5; i++) mesh(new THREE.BoxGeometry(w - 0.06, h / 5 - 0.012, 0.03), wood[(i + f) % 3], s, 0, -h / 2 + (i + 0.5) * h / 5, w / 2 - 0.03);
      for (const y of [-1, 1]) mesh(new THREE.BoxGeometry(w + 0.02, 0.11, 0.05), rail, s, 0, y * (h / 2 - 0.055), w / 2 + 0.005); for (const x of [-1, 1]) { mesh(new THREE.BoxGeometry(h, 0.1, 0.045), rail, s, x * (w / 2 - 0.04), 0, w / 2 + 0.004).rotation.z = Math.PI / 2; for (const y of [-1, 1]) { const n = mesh(cyl(0.012, 0.012, 0.012, 10), nail, s, x * (w / 2 - 0.05), y * (h / 2 - 0.055), w / 2 + 0.033); n.rotation.x = Math.PI / 2; } }
      const d = mesh(new THREE.BoxGeometry(1.04, 0.1, 0.035), rail, s, 0, 0, w / 2 + 0.002); d.rotation.z = f % 2 ? 0.68 : -0.68; }
    for (let i = 0; i < 5; i++) for (const y of [-1, 1]) mesh(new THREE.BoxGeometry(w - 0.02, 0.03, w / 5 - 0.012), wood[i % 3], box, 0, y * h / 2, (i - 2) * w / 5);
    const web = std("#3c4a3a", { roughness: 0.9 }); for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.07, h + 0.09, w + 0.13), web, box, s * 0.24, 0, 0).castShadow = false; }
    const top = V(0, 0.98, 0), corner = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => V(a * 0.24, h / 2 + 0.03, b * (w / 2 + 0.05)));
    bars(corner.map((c) => [c, top]), 0.016, std("#cfc6ae"), box); const ring = mesh(new THREE.TorusGeometry(0.06, 0.018, 12, 28), nail, box, 0, 1.02, 0);
    const pack = new THREE.Group(); box.add(pack); { const g = new THREE.CapsuleGeometry(0.2, 0.3, 8, 24); g.rotateZ(Math.PI / 2); g.scale(1, 0.72, 1.15); mesh(g, real("s31-cloth", "#5d6b46", { roughness: 0.95 }), pack, 0, h / 2 + 0.16, 0); for (const x of [-0.13, 0.13]) { const t = mesh(new THREE.TorusGeometry(0.2, 0.014, 8, 36), web, pack, x, h / 2 + 0.16, 0); t.rotation.y = Math.PI / 2; t.scale.set(1.17, 0.74, 1); } }
    // ---- cable
    const cable = new THREE.Group(); air.add(cable); mesh(cyl(0.022, 0.022, 8, 12), std("#7d858c", { metalness: 0.8, roughness: 0.35 }), cable, 0, 5.5, 0);
    { const iron = std("#d9a21b", { roughness: 0.4, metalness: 0.4 }); mesh(cyl(0.05, 0.07, 0.24, 20), iron, cable, 0, 1.42, 0); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 1.32], [0.02, 1.22], [0.1, 1.15], [0.1, 1.04], [0.02, 0.98], [-0.07, 1.02], [-0.09, 1.1]].map((p) => V(p[0], p[1], 0))), 40, 0.028, 12), std("#565d64", { metalness: 0.9, roughness: 0.4 }), cable); }
    // ---- parachute: 24 gores, full size 3.1 wide
    const G = 24, RA = 1.55, HI = 1.05, SK = 2.75, SEG = 6, pos = [], col = [], idx = [], c1 = new THREE.Color("#f26a1b"), c2 = new THREE.Color("#fff6e6");
    for (let g = 0; g < G; g++) { const c = g % 2 ? c2 : c1, base = pos.length / 3; for (let j = 0; j <= 18; j++) for (let i = 0; i <= SEG; i++) { const u = i / SEG, a = (g + u) / G * Math.PI * 2, q = 0.06 + 0.94 * j / 18, th = q * 1.72, bul = 1 + 0.045 * Math.sin(u * Math.PI) * q, r = RA * Math.sin(th) / Math.sin(1.571) * bul, y = HI * (Math.cos(th) * 0.86 + 0.14) + (j === 18 ? 0.05 * Math.sin(u * Math.PI) : 0); pos.push(Math.cos(a) * r, y, Math.sin(a) * r); col.push(c.r, c.g, c.b); }
      for (let j = 0; j < 18; j++) for (let i = 0; i < SEG; i++) { const k = base + j * (SEG + 1) + i; idx.push(k, k + 1, k + SEG + 2, k, k + SEG + 2, k + SEG + 1); } }
    const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); cg.setIndex(idx); cg.computeVertexNormals();
    const can = mesh(cg, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75, emissive: "#ff9a50", emissiveIntensity: 0.12 }), air), low = Math.cos(1.72) * 0.86 * HI + 0.14 * HI, lr = RA * Math.sin(1.72);
    const lines = new THREE.InstancedMesh(cyl(1, 1, 1, 6), std("#f1ead8", { roughness: 0.8 }), G); lines.frustumCulled = false; air.add(lines);
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), D = V(0, 0, 0), P = V(0, 0, 0), knot = V(0, 1.06, 0);
    const chute = (n, s = 1, sway = 0) => { // n: 0 packed .. 1 open
      can.visible = lines.visible = n > 0.004; if (!can.visible) return; const o = lerp(0.1, 1, smooth(0.12, 1, n)) * s, e = lerp(0.25, 1, smooth(0, 0.22, n)), hh = lerp(1.75, 1, smooth(0.12, 1, n)) * s, y = knot.y + (SK * lerp(0.8, 1, s) - knot.y) * e; can.scale.set(o, hh * lerp(0.25, 1, e), o); can.position.set(sway, y, 0);
      for (let k = 0; k < G; k++) { const a = k / G * Math.PI * 2; P.set(Math.cos(a) * lr * o + sway, y + low * can.scale.y, Math.sin(a) * lr * o); D.copy(P).sub(knot); const L = D.length(); Q.setFromUnitVectors(UP, D.divideScalar(L)); M4.compose(P.add(knot).multiplyScalar(0.5), Q, V(0.0085, L, 0.0085)); lines.setMatrixAt(k, M4); } lines.instanceMatrix.needsUpdate = true; };
    // ---- sky: painted land far below, clouds and streaks that pass upwards
    const sky = backdrop((g) => {
      const l = g.createLinearGradient(0, 0, 0, 330); l.addColorStop(0, "#2f74b5"); l.addColorStop(0.75, "#9ccbe4"); l.addColorStop(1, "#dcebee"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); const q = rng(12);
      g.filter = "blur(2px)"; for (let r = 0; r < 12; r++) { const y0 = 330 + 210 * Math.pow(r / 12, 1.7), y1 = 330 + 210 * Math.pow((r + 1) / 12, 1.7), n = Math.round(30 - r * 1.8); for (let c = -1; c <= n; c++) { const j = (q() - 0.5) * 12; g.fillStyle = ["#7f9f5a", "#94ad62", "#b7b06a", "#6b8e4e", "#c6b77a", "#5d8048", "#a3b56b"][Math.floor(q() * 7)]; g.beginPath(); g.moveTo(480 + ((c / n - 0.5) * 1100) + j, y0 - 1); g.lineTo(480 + (((c + 1) / n - 0.5) * 1100) + j, y0 - 1); g.lineTo(480 + (((c + 1) / n - 0.5) * 1200) + j, y1 + 1); g.lineTo(480 + ((c / n - 0.5) * 1200) + j, y1 + 1); g.fill(); } }
      const m = g.createLinearGradient(0, 322, 0, 480); m.addColorStop(0, "rgba(205,225,232,1)"); m.addColorStop(1, "rgba(205,225,232,0)"); g.fillStyle = m; g.fillRect(0, 322, 960, 160); });
    const puff = (seed) => { const c = document.createElement("canvas"); c.width = 512; c.height = 256; const g = c.getContext("2d"), q = rng(seed); for (let k = 0; k < 70; k++) { const u = q(), x = 80 + u * 352, H = 34 + 100 * Math.sin(u * Math.PI) * (0.55 + 0.45 * q()), y = 196 - q() * H, r = 16 + 34 * Math.sin(u * Math.PI) * (0.5 + q() * 0.6), s = Math.round(222 + 33 * clamp((196 - y) / 90)), a = g.createRadialGradient(x, y, 0, x, y, r); a.addColorStop(0, `rgba(${s},${s + (s < 250 ? 4 : 0)},255,.5)`); a.addColorStop(1, `rgba(${s},${s},255,0)`); g.fillStyle = a; g.fillRect(0, 0, 512, 256); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const tex = [puff(3), puff(8), puff(15)], clouds = []; for (let k = 0; k < 9; k++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[k % 3], transparent: true, depthWrite: false, opacity: 0.95, toneMapped: false })), z = -9 - k * 2.2, s = 5 + R() * 3; m.scale.set(s, s / 2, 1); air.add(m); clouds.push({ m, x: (k % 2 ? 1 : -1) * (3.0 + R() * 7) * (1 + k * 0.1), y: R(), z, r: 24 + k * 2 }); }
    const nst = hq ? 26 : 14, streak = new THREE.InstancedMesh(cyl(0.007, 0.007, 1, 5), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.5, depthWrite: false }), nst), st = []; streak.frustumCulled = false; air.add(streak); for (let k = 0; k < nst; k++) { const a = R() * 6.28, r = 1.3 + R() * 2.2; st.push([Math.cos(a) * r, R(), Math.sin(a) * r * 0.7]); }
    const fly = (y, v) => { clouds.forEach((c) => { const u = (((c.y + y * 0.14 / c.r) % 1) + 1) % 1; c.m.position.set(c.x, (u - 0.5) * c.r, c.z); }); const L = clamp((v - 1) / 17) * 1.5 + 0.02; streak.visible = v > 1.5; st.forEach((s, k) => { const u = (((s[1] + y * 0.09) % 1) + 1) % 1; M4.compose(V(s[0], -4 + u * 10, s[2]), Q.identity(), V(1, L, 1)); streak.setMatrixAt(k, M4); }); streak.instanceMatrix.needsUpdate = true; };
    // ---- arrows and cards
    const up = forceArrow("#0a6be0", 0.065), dn = forceArrow(RED, 0.065); air.add(up.g, dn.g); const cu = liveCard(S, 1.22, 0.42, { bg: "#1769c2", color: "#fff" }), cd = card(S, "1000 N", 1.22, 0.42, { bg: "#c22f25", color: "#fff" }), sp = liveCard(S, 1.32, 0.46);
    const nm = { pull: card(S, "pull of cable", 1.75, 0.36), wt: card(S, "weight", 1.05, 0.36), ar: card(S, "air resistance", 1.85, 0.36), wt2: card(S, "weight", 1.05, 0.36) };
    const forces = (F, k, name, big = 1) => { const z = 0.66; up.set(V(0, 0, z), UP, F * NPU * k); dn.set(V(0, 0, z), V(0, -1, 0), W * NPU * k); const yu = Math.max(0.3, F * NPU * 0.62), s = big; if (F > 30) { cu.at(V(1.05, yu, z), (Math.abs(F - W) < 13 ? W : Math.round(F / 10) * 10) + " N", k * s); if (name) nm[name].at(V(1.05 + (name === "ar" ? 1.6 : 1.55) * s, yu, z), k * s); } cd.at(V(1.05, -0.72, z), k * s); if (name) nm.wt.at(V(1.05 + 1.2 * s, -0.72, z), k * s); };
    // ---- the pool table
    const cloth = real("s31-cloth", "#12804a", { roughness: 0.95 }), wo = real("s31-mahog", "#6a3a20", { roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 }), BR = 0.27, CZ = -1.6; mesh(new THREE.BoxGeometry(22, 0.2, 13), cloth, pool, 0, -0.1, CZ + 6.4);
    { const s = new THREE.Shape([[0, 0], [0.1, 0], [0.0, 0.26], [0.05, 0.34], [-0.1, 0.4], [-0.62, 0.42], [-0.62, 0]].map((p) => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: 22, bevelEnabled: false }), m = mesh(g, cloth, pool, -11, 0, CZ - 0.04); m.rotation.y = 0; g.rotateY(-Math.PI / 2); g.translate(22, 0, 0); g.computeVertexNormals(); }
    mesh(new THREE.BoxGeometry(22, 0.6, 1.1), wo, pool, 0, 0.16, CZ - 1.18); for (let k = -3; k <= 3; k++) { const d = mesh(cyl(0.07, 0.07, 0.01, 4), std("#f5efdc", { roughness: 0.25 }), pool, k * 1.7, 0.465, CZ - 1.1); d.scale.x = 0.7; }
    const pol = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 }), cue = mesh(sphere(BR, 48, 32), pol("#fbf6e8"), pool, 0, BR, 0);
    [["#b01217", -1.3, 1.9], ["#b01217", 3.4, -0.5], ["#141414", 0.6, 0.7], ["#e8b714", -2.9, -0.9], ["#1b3fa8", 2.3, 2.2]].forEach(([c, x, z]) => mesh(sphere(BR, 40, 28), pol(c), pool, x, BR, z));
    const push = forceArrow(RED, 0.06), way = forceArrow("#ffffff", 0.045); pool.add(push.g, way.g); const cp = card(S, "push", 0.8, 0.38, { bg: "#c22f25", color: "#fff" }), cw = card(S, "movement", 1.35, 0.38);
    const poolBg = backdrop((g) => { g.fillStyle = "#241712"; g.fillRect(0, 0, 960, 540); g.filter = "blur(18px)"; const q = rng(9); for (let i = 0; i < 26; i++) { g.fillStyle = ["rgba(255,190,110,.35)", "rgba(180,80,50,.35)", "rgba(90,110,130,.3)"][i % 3]; g.fillRect(q() * 960, q() * 200, 20 + q() * 90, 30 + q() * 110); } });

    return function frame(k, t) {
      const p = k === 4; air.visible = !p; pool.visible = p; scene.background = p ? poolBg : sky; [up, dn, push, way, cu, cd, sp, cp, cw, ...Object.values(nm)].forEach((o) => o.hide());
      S.key.position.set(...(p ? [1.5, 9, 3.5] : [5, 7, 8])); S.key.intensity = p ? 3.2 : 3.1; S.key.color.set(p ? "#fff0d6" : "#fff6e8"); S.hemi.intensity = p ? 0.25 : 1.0; S.rim.intensity = p ? 0.5 : 1.6; S.fill.intensity = p ? 0.3 : 0.9; scene.environmentIntensity = p ? 0.55 : 0.75;
      if (p) { // cushion contact at t = 4 .. 6.4 is shown in slow motion
        const hit = V(0, BR, CZ + BR + 0.02), a = V(-4.6, BR, 3.0).sub(hit), b = V(4.6, BR, 3.0).sub(hit), u = t < 4 ? 1 - seg(t, 0.2, 4.0) * 1 : 0, v = t > 6.4 ? lin(t, 6.4, 10.8) : 0, q = hit.clone().add(t < 4 ? a.multiplyScalar(1 - lin(t, 0.4, 4)) : b.multiplyScalar(0.5 * (1 - (1 - v) * (1 - v)))); cue.position.copy(q);
        const dir = V(t < 4 ? 4.6 : 4.6, 0, t < 4 ? -(3.0 - CZ - BR) : 3.0 - CZ - BR).normalize(), f = seg(t, 4.0, 4.6) * (1 - seg(t, 6.3, 6.7)), g = t < 4 ? seg(t, 1.5, 2.1) * (1 - seg(t, 3.6, 4)) : seg(t, 6.5, 7.1), L = 1.15;
        push.set(V(hit.x, 0.62, hit.z), V(0, 0, 1), 1.35 * f); cp.at(V(hit.x + 0.72, 0.8, hit.z + 1.0), f); way.set(V(q.x, 0.62, q.z), dir, L * g); cw.at(V(q.x + (t < 4 ? -0.75 : 0.8), 0.7, q.z - 0.55), g); return;
      }
      box.rotation.set(0, 0.35, 0); box.position.set(0, 0, 0); cable.visible = false; pack.visible = false; ring.visible = true; let v = 0, F = 0, y = 0; const sp0 = V(-1.25, 0.12, 0.5), SPD = (x, q = 1) => sp.at(sp0, (x < 9.95 && Math.abs(x - Math.round(x)) > 0.05 ? x.toFixed(1) : Math.round(x)) + " m/s", q);
      if (k === 0) { chute(1, 1, 0.08 * Math.sin(t * 0.9)); box.rotation.z = 0.03 * Math.sin(t * 0.9 + 1); y = 6 * t * 0.6; v = 6; SPD(6, seg(t, 1.6, 2.4)); }
      else if (k === 1) { cable.visible = pack.visible = true; chute(0); const q = seg(t, 1.6, 2.8); forces(W, q, "pull", 0.92); SPD(0, seg(t, 0.8, 1.6)); }
      else if (k === 2) { pack.visible = true; chute(0); const s = Math.max(0, t - 3) * 0.3, o = FREE(Math.min(s, 2.3)); v = o[0]; F = t < 3 ? W : o[1]; y = o[2] * 1.4; const up2 = seg(t, 3, 4.6) * 7; cable.visible = up2 < 6.5; cable.position.y = up2; if (t < 3) forces(W, 1, "pull", 0.92); else forces(F, 1, F > 60 ? "ar" : null, 0.92); if (t >= 3 && F <= 60) nm.wt.at(V(2.15, -0.72, 0.66), 0.92); SPD(v); }
      else if (k === 3) { const s = Math.max(0, t - 1) * 0.24, o = CHUTE(Math.min(s, 4)); v = o[0]; F = o[1]; y = FREE(2.3)[2] * 1.4 + o[2] * 1.4 + t * 0.4; const n = infl(s); chute(Math.max(0.01 * seg(t, 0.8, 1), clamp(n * 1.02)), 1, 0.05 * Math.sin(t) * n); pack.visible = t < 1; forces(F, 1, "ar", 1.12); SPD(v); }
      else { const ans = t >= 10, o = ans ? QUIZ(Math.max(0, t - 10.6) * 0.5) : [8, 600, 0]; v = o[0]; F = o[1]; y = ans ? o[2] * 2.4 : 0; chute(1, 0.58, 0); const q = ans ? 1 : seg(t, 0.6, 1.6); forces(F, q, "ar", 1); SPD(v, q); }
      cable.position.y = k === 2 ? cable.position.y : 0; fly(y, k === 5 && t < 10 ? 0 : v);
    };
  }
};

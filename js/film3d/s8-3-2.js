// Film "Which car is faster?" - Science 8, topic 3.2 Speed.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop } from "./core.js";
import { card, bars } from "./s8-3-4.js";
import { liveCard } from "./s8-3-1.js";
import { tram, houses, daySky, tree } from "./s8-3-3.js";

LOOKS["s32-rubber"] = `float f = vn(q * 60.), g = vn(q * 27.), n = fbm(q * 1.1); hgt = .006 * f + .004 * g; tint = vec3(.74 + .22 * f + .12 * g) * (.86 + .28 * n);`;
LOOKS["s32-grass"] = `float a = vn(q * vec3(34., 1., 16.)), b = vn(q * vec3(70., 1., 40.)), n = fbm(q * .9); hgt = .03 * a + .02 * b; tint = mix(vec3(.55, .62, .45), vec3(1.15, 1.12, .9), .45 * a + .3 * b + .3 * n);`;
const shape = (p) => new THREE.Shape(p.map((q) => new THREE.Vector2(...q)));
const ext = (s, w, bev) => { const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * bev, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 20 }); g.translate(0, 0, -(w - 2 * bev) / 2); return g; };
/** radio-controlled car, 2 long, front at x = 0 (looks towards +x). Returns { g, wheels, front } */
function rcCar(color, no) {
  const g = new THREE.Group(), b = new THREE.Group(); b.position.x = -1.04; g.add(b); const paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 }), black = std("#1a1d20", { roughness: 0.6 }), win = new THREE.MeshPhysicalMaterial({ color: "#12202a", roughness: 0.06, clearcoat: 1 }), chrome = std("#d5dade", { metalness: 1, roughness: 0.2 }), white = std("#ffffff", { roughness: 0.4 });
  const s = new THREE.Shape(); s.moveTo(-0.98, 0.17); s.quadraticCurveTo(-1.03, 0.36, -0.96, 0.5); s.quadraticCurveTo(-0.78, 0.56, -0.5, 0.56); s.lineTo(0.3, 0.55); s.quadraticCurveTo(0.72, 0.5, 0.92, 0.36); s.quadraticCurveTo(1.01, 0.28, 0.99, 0.16); s.lineTo(0.87, 0.15); s.absarc(0.6, 0.19, 0.26, 0, Math.PI, false); s.lineTo(-0.34, 0.14); s.absarc(-0.6, 0.19, 0.26, 0, Math.PI, false); s.closePath();
  mesh(ext(s, 0.88, 0.05), paint, b); mesh(ext(shape([[-0.66, 0.54], [-0.42, 0.79], [-0.32, 0.83], [0.04, 0.83], [0.12, 0.8], [0.42, 0.54]]), 0.66, 0.035), paint, b);
  mesh(ext(shape([[-0.53, 0.58], [-0.36, 0.77], [-0.17, 0.78], [-0.17, 0.58]]), 0.674, 0), win, b); mesh(ext(shape([[-0.12, 0.58], [-0.12, 0.78], [0.05, 0.775], [0.29, 0.58]]), 0.674, 0), win, b);
  const w1 = mesh(new THREE.BoxGeometry(0.34, 0.012, 0.52), win, b, 0.292, 0.7, 0); w1.rotation.z = -0.715; const w2 = mesh(new THREE.BoxGeometry(0.27, 0.012, 0.5), win, b, -0.572, 0.7, 0); w2.rotation.z = 0.8;
  for (const z of [-0.09, 0.09]) { mesh(new THREE.BoxGeometry(0.4, 0.012, 0.07), white, b, -0.14, 0.868, z).castShadow = false; }
  mesh(ext(shape([[-1.0, 0.72], [-0.72, 0.75], [-0.72, 0.775], [-1.0, 0.755]]), 0.84, 0.008), black, b); for (const z of [-0.26, 0.26]) mesh(new THREE.BoxGeometry(0.06, 0.2, 0.03), black, b, -0.84, 0.64, z);
  for (const z of [-0.29, 0.29]) { const l = mesh(sphere(0.085, 24, 16), std("#fffbe6", { emissive: "#fff2b8", emissiveIntensity: 0.6, roughness: 0.1 }), b, 0.875, 0.37, z); l.scale.set(0.8, 0.75, 1.1); const r = mesh(new THREE.BoxGeometry(0.02, 0.07, 0.18), std("#d01818", { emissive: "#b00000", emissiveIntensity: 0.6 }), b, -1.045, 0.42, z); r.castShadow = false; }
  mesh(new THREE.BoxGeometry(0.03, 0.09, 0.42), black, b, 1.02, 0.24, 0); mesh(new THREE.BoxGeometry(0.62, 0.05, 0.86), black, b, 0, 0.15, 0);
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = "#15181b"; x.font = "800 92px 'Segoe UI', system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(no, 64, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const nd = mesh(new THREE.CircleGeometry(0.135, 40), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.4 }), b, -0.02, 0.385, 0.443); nd.castShadow = false;
  bars([[V(-0.9, 0.55, -0.3), V(-1.0, 1.3, -0.3)]], 0.009, black, b); mesh(sphere(0.022, 12, 10), black, b, -1.0, 1.3, -0.3);
  const wheels = []; for (const wx of [-0.6, 0.6]) for (const z of [-1, 1]) { const w = new THREE.Group(); w.position.set(wx, 0.21, z * 0.36); b.add(w); const ty = mesh(new THREE.LatheGeometry([[0.12, -0.1], [0.19, -0.1], [0.21, -0.07], [0.21, 0.07], [0.19, 0.1], [0.12, 0.1]].map((p) => new THREE.Vector2(...p)), 40), std("#17191b", { roughness: 0.9 }), w); ty.rotation.x = Math.PI / 2; const d = mesh(cyl(0.12, 0.12, 0.12, 30), black, w); d.rotation.x = Math.PI / 2; for (let i = 0; i < 5; i++) { const a = i * 1.2566, q = mesh(new THREE.BoxGeometry(0.115, 0.036, 0.03), chrome, w, Math.cos(a) * 0.06, Math.sin(a) * 0.06, z * 0.075); q.rotation.z = a; } const r = mesh(new THREE.TorusGeometry(0.12, 0.012, 8, 36), chrome, w, 0, 0, z * 0.09); r.castShadow = false; wheels.push(w); }
  return { g, wheels };
}

const X0 = -4, CS = 0.52, LANE = [-0.62, 0.62], RED = "#d8201c", BLU = "#1e63d6", tram30 = (T) => { const leg = (s) => { s = clamp(s / 12) * 12; return s < 3 ? [s * s * 5 / 6, s * 5 / 3] : s < 9 ? [7.5 + 5 * (s - 3), 5] : [45 - (12 - s) * (12 - s) * 5 / 6, (12 - s) * 5 / 3]; }; return T < 15 ? leg(T) : [45 + leg(T - 18)[0], leg(T - 18)[1]]; };   // [metres, m/s]: 12 s moving, 6 s stop, 12 s moving = 90 m in 30 s

export default {
  id: "s8-3-2", book: "s8", sec: "3.2", title: { en: "Which car is faster?", vi: "Xe nào nhanh hơn?" },
  scenes: [
    { name: "Question", dur: 10, en: "Red goes 6 metres in 3 seconds. Blue goes 8 metres in 5 seconds. Which is faster?", vi: "Xe đỏ đi 6 m trong 3 s. Xe xanh đi 8 m trong 5 s. Xe nào nhanh hơn?", caps: [[0.8, 10, "Which car is <b>faster</b>?"]],
      cam: [[0, [-6.2, 1.9, 4.8], [-3.2, 0.35, 0]], [1.6, [-5.0, 2.2, 5.6], [-2.6, 0.35, 0]], [7, [0, 3.1, 10.6], [0, 0.65, 0]], [10, [0.2, 3.1, 10.6], [0, 0.65, 0]]] },
    { name: "In each second", dur: 12, stack: true, en: "Every second, the red car moves 2 metres. So its speed is 2 metres per second. Per means “in each”.", vi: "Cứ mỗi giây xe đỏ đi được 2 mét: tốc độ là 2 mét trên giây, viết là 2 m/s. «Per» nghĩa là «trong mỗi».", caps: [[0.8, 12, "In <b>each</b> second: 2 metres."], [7.8, 12, "Speed: 2 metres <b>per</b> second"]],
      cam: [[0, [-2.4, 2.3, 6.8], [-1.4, 0.45, 0]], [7.5, [-0.4, 2.5, 7.6], [-0.8, 0.4, 0]], [12, [-0.2, 2.5, 7.6], [-0.8, 0.4, 0]]] },
    { name: "Calculate", dur: 14, flow: true, stack: true, en: "Divide the distance by the time. Now we can compare the cars, even though their distances and times are different.", vi: "Tốc độ = quãng đường : thời gian. Như vậy so sánh được hai xe, dù quãng đường và thời gian khác nhau.", caps: [[0.8, 14, "<b>Speed</b> = distance ÷ time"], [3.8, 8.2, "6 ÷ 3 = <b class='hi'>2 m/s</b>"], [8.6, 14, "8 ÷ 5 = <b class='lo'>1.6 m/s</b>"]],
      cam: [[0, [-0.4, 3.1, 10.6], [0, 0.65, 0]], [14, [0.4, 3.1, 10.6], [0, 0.65, 0]]] },
    { name: "Race", dur: 10, en: "After 3 seconds, red is in front. Blue went further before only because it drove for longer.", vi: "Cho hai xe xuất phát cùng lúc: sau 3 giây xe đỏ ở phía trước. Xe xanh đi xa hơn chỉ vì chạy lâu hơn.", caps: [[4.8, 10, "Same time: <b>red</b> goes further, so red is faster."]],
      cam: [[0, [-4.0, 2.2, 6.8], [-2.4, 0.5, 0]], [4.4, [1.4, 2.7, 7.4], [0.2, 0.5, 0]], [10, [2.0, 2.8, 7.4], [0.2, 0.5, 0]]] },
    { name: "Average speed", dur: 13, flow: true, stack: true, en: "On a real journey, the speed keeps changing. Average speed is the total distance divided by the total time, and stops count too.", vi: "Trên đường thật, tốc độ thay đổi liên tục. Tốc độ trung bình = tổng quãng đường : tổng thời gian (tính cả lúc dừng).", caps: [[0.6, 7.4, "On a real journey, <b>speed</b> changes."], [7.8, 13, "90 ÷ 30 = 3 m/s"], [9.6, 13, "This is the <b>average speed</b>."]],
      cam: [[0, [5.4, 1.3, 0.5], [0, 0.62, 0]], [13, [5.4, 1.3, -0.5], [0, 0.62, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "The car moves at 2.5 metres per second for 2 seconds. How far does it go?", ans: "Right! It goes 5 metres.", vi: "Xe chạy 2.5 m/s trong 2 s. Xe đi được bao xa?", caps: [[0.6, 10, "2.5 m/s for 2 s. How <b>far</b>?"], [10.5, 14, "<b class='big'>5 m</b> 2.5 × 2 = 5"]],
      cam: [[0, [-3.4, 2.2, 6.8], [-2.2, 0.5, 0]], [10, [-2.4, 2.5, 8.0], [-1.8, 0.5, 0]], [10.01, [-0.8, 2.5, 7.8], [-1.0, 0.5, 0]], [14, [-0.4, 2.5, 7.8], [-0.8, 0.5, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S, R = rng(32), field = new THREE.Group(), town = new THREE.Group(); scene.add(field, town);
    const tk = mesh(new THREE.PlaneGeometry(44, 3.9), real("s32-rubber", "#b8492f", { roughness: 0.95 }), null); tk.geometry.rotateX(-Math.PI / 2); field.add(tk); tk.position.y = 0.012; const gr = mesh(new THREE.PlaneGeometry(60, 18), real("s32-grass", "#5d9440", { roughness: 1 }), null); gr.geometry.rotateX(-Math.PI / 2); field.add(gr); [[-9.6, 1.9], [-7.4, 2.4], [-4.9, 2.0], [-2.6, 2.6], [-0.2, 2.1], [2.2, 2.5], [4.6, 2.0], [7.0, 2.6], [9.4, 2.1]].forEach(([x, z], i) => tree(field, x, -5.4 - (i % 2) * 1.1, z, i * 5 + 2)); for (let i = 0; i < 14; i++) { const b = mesh(sphere(0.55 + 0.2 * R(), 24, 16), real("s33-leaf", "#47803a", { roughness: 0.9 }), field, -8.6 + i * 1.32, 0.2, -4.6 - 0.4 * R()); b.scale.set(1.35, 0.9, 0.8); }
    const paint = std("#f8f6f0", { roughness: 0.85 }), line = (x, z, w, d) => { const m = mesh(new THREE.BoxGeometry(w, 0.004, d), paint, field, x, 0.0145, z); m.castShadow = false; }; for (const z of [-1.85, 0, 1.85]) line(0, z, 44, 0.055); for (let d = 0; d <= 8; d++) line(X0 + d, 0, d ? 0.035 : 0.09, 3.7);
    // blades of grass at the near and far edge
    const nb = hq ? 5000 : 2000, blade = new THREE.InstancedMesh(new THREE.ConeGeometry(0.012, 0.16, 4), new THREE.MeshStandardMaterial({ color: "#fff", roughness: 0.9 }), nb), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), C = new THREE.Color(); blade.receiveShadow = true; for (let i = 0; i < nb; i++) { const s = R() > 0.4 ? -1 : 1, z = s * (2.0 + Math.pow(R(), 1.6) * (s < 0 ? 4 : 1.2)); M.compose(V((R() - 0.5) * 17, 0.05, z), Q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.8, 0, (R() - 0.5) * 0.8)), V(1, 0.6 + R() * 0.8, 1)); blade.setMatrixAt(i, M); blade.setColorAt(i, C.setHSL(0.24 + R() * 0.05, 0.42, 0.26 + R() * 0.17)); } field.add(blade);
    const num = { bg: "#1f3341", color: "#fff" }, D = Array.from({ length: 5 }, (_, i) => card(S, i * 2 + " m", 0.62, 0.34, num));
    const red = rcCar(RED, "7"), blu = rcCar(BLU, "4"), yel = rcCar("#f3b50c", "9"); [red, blu, yel].forEach((c) => { c.g.scale.setScalar(CS); field.add(c.g); });
    const drive = (c, z, d) => { c.g.visible = true; c.g.position.set(X0 + d, 0.012, z); c.wheels.forEach((w) => { w.rotation.z = -d / (0.21 * CS); }); };
    // one coloured strip for each second
    const strips = (z, v, n, col, col2) => Array.from({ length: n }, (_, i) => { const m = mesh(new THREE.BoxGeometry(1, 0.006, 0.86), new THREE.MeshStandardMaterial({ color: i % 2 ? col2 : col, roughness: 0.8, }), field); m.castShadow = false; return { m, v, i, z }; });
    const SR = strips(LANE[1], 2, 3, "#f0a800", "#fff3c4"), SB = strips(LANE[0], 1.6, 5, "#1450d2", "#a5ccff"), fillS = (L, s) => L.forEach(({ m, v, i, z }) => { const f = clamp(s - i); m.visible = f > 0.002; if (!m.visible) return; m.scale.x = v * f; m.position.set(X0 + v * (i + f / 2), 0.018, z); });
    const rc = { bg: "#c22f25", color: "#fff" }, bc = { bg: "#174fb0", color: "#fff" }, T = { r: liveCard(S, 0.95, 0.42, rc), b: liveCard(S, 0.95, 0.42, bc), y: liveCard(S, 0.95, 0.42) }, K = { r: card(S, "6 m in 3 s", 1.6, 0.44, rc), b: card(S, "8 m in 5 s", 1.6, 0.44, bc), r2: card(S, "2 m/s", 1.05, 0.44, rc), b2: card(S, "1.6 m/s", 1.25, 0.44, bc), s: [1, 2, 3].map((i) => card(S, "1 s", 0.55, 0.36)), m: [1, 2, 3].map(() => card(S, "2 m", 0.6, 0.36, rc)), sp: liveCard(S, 0.95, 0.31), dt: liveCard(S, 0.95, 0.31, { bg: "#0b57b0", color: "#fff" }), tm: liveCard(S, 0.95, 0.31, { bg: "#ff8a1f", color: "#2a1500" }) };
    const all = [...D, T.r, T.b, T.y, K.r, K.b, K.r2, K.b2, ...K.s, ...K.m, K.sp, K.dt, K.tm];
    const park = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 300); l.addColorStop(0, "#6fb0e0"); l.addColorStop(1, "#dcecf0"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); const q = rng(6); g.filter = "blur(9px)"; for (let k = 0; k < 130; k++) { g.fillStyle = ["#3f6f36", "#4f8440", "#35602f", "#5d9348"][k % 4]; g.beginPath(); g.arc(q() * 960, 150 + q() * 110, 16 + q() * 34, 0, 7); g.fill(); } g.fillStyle = "#5d9440"; g.fillRect(-20, 220, 1000, 340); });
    // ---- the tram street (runs along z)
    const pv = mesh(new THREE.PlaneGeometry(14, 60), real("s33-pave", "#d9cfbd", { roughness: 0.9 }), null); pv.geometry.rotateX(-Math.PI / 2); town.add(pv); const rd = mesh(new THREE.BoxGeometry(1.0, 0.03, 60), real("s33-cobble", "#8c877f", { roughness: 0.8 }), town, 0, 0.005, 0); rd.castShadow = false; const iron = std("#b9c0c6", { metalness: 0.95, roughness: 0.25 }); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.02, 60), iron, town, s * 0.165, 0.026, 0);
    houses(town, ["#e7b9a0", "#f0dfb4", "#a9c6cf", "#e8cfa0", "#d99a86", "#c9d3ae", "#f1e6d2", "#b9cbd8", "#ecc9a2", "#dfa794", "#cfd8b6", "#f0e0c0", "#a9c6cf", "#e7b9a0"].map((c, i) => [c, 1.3 + 0.14 * (i % 3), 1.75 + 0.25 * ((i * 2) % 3)]), 21).position.set(-1.5, 0, 10);
    const post = std("#3b4a44", { metalness: 0.5, roughness: 0.5 }); for (let z = 8; z > -10; z -= 4.4) bars([[V(-0.75, 0, z), V(-0.75, 1.15, z)], [V(-0.75, 1.1, z), V(0, 1.1, z)]], 0.02, post, town); bars([[V(0, 1.075, 14), V(0, 1.075, -14)]], 0.006, post, town);
    const stop = (z) => { mesh(cyl(0.02, 0.02, 0.95, 12), post, town, 0.72, 0.475, z); const d = mesh(cyl(0.15, 0.15, 0.02, 40), std("#f2c21a", { roughness: 0.4 }), town, 0.72, 0.98, z); d.rotation.z = Math.PI / 2; const e = mesh(cyl(0.11, 0.11, 0.024, 40), std("#1b4f9c", { roughness: 0.4 }), town, 0.72, 0.98, z); e.rotation.z = Math.PI / 2; mesh(new THREE.BoxGeometry(0.026, 0.09, 0.13), std("#fff"), town, 0.72, 0.985, z).castShadow = false; };
    const TR = tram(); TR.g.scale.setScalar(0.46); town.add(TR.g); const TZ = 4.5; for (const d of [0, 45, 90]) stop(TZ - d * 0.1 - 0.95);
    const sky = daySky(), LR = LANE[1], LB = LANE[0];

    return function frame(k, t) {
      const st = k === 4; field.visible = !st; town.visible = st; scene.background = st ? sky : park; all.forEach((c) => c.hide()); red.g.visible = blu.g.visible = yel.g.visible = false; S.key.position.set(...(st ? [8, 8, 4] : [4, 9, 6])); S.key.intensity = 3.0; S.hemi.intensity = 0.9; S.rim.intensity = 0.8; S.fill.intensity = 0.7; scene.environmentIntensity = 0.7; fillS(SR, 0); fillS(SB, 0);
      if (st) {
        const s = 30 * lin(t, 0.6, 7.6), [d, v] = tram30(s), cz = TZ - d * 0.1 - 0.35, z = 0.35; town.position.z = -cz; TR.g.position.set(0, 0.035, z + cz); TR.wheels.forEach((w) => { w.rotation.x = -d * 0.1 / 0.074; }); 
        const e = seg(t, 0.2, 0.9); K.sp.at(V(0.5, 1.28, 0.2), (v < 0.05 ? "0" : v > 4.95 ? "5" : v.toFixed(1)) + " m/s", e); K.dt.at(V(0.5, 1.42, 1.5), Math.round(d) + " m", e); K.tm.at(V(0.5, 1.42, -1.5), Math.round(s) + " s", e); return;
      }
      D.forEach((c, i) => c.at(V(X0 + i * 2, 0.2, 2.12), 1));
      const live = (c, d, z, s, q = 1) => c.at(V(X0 + d - 0.5, z < 0 ? 1.08 : 0.95, z), s.toFixed(1) + " s", q);
      if (k === 0) { const a = clamp((t - 1.6) / 3) * 3, b = clamp((t - 1.6) / 5) * 5, f = seg(t, 5.2, 5.9), g = seg(t, 7.2, 7.9); drive(red, LR, 2 * a); drive(blu, LB, 1.6 * b); live(T.r, 2 * a, LR, a, 1 - f); live(T.b, 1.6 * b, LB, b, 1 - g); K.r.at(V(X0 + 5.4, 0.98, LR), f); K.b.at(V(X0 + 7.3, 1.08, LB), g); }
      else if (k === 1) { const s = clamp((t - 1) / 6.3) * 3; drive(red, LR, 2 * s); fillS(SR, s); live(T.r, 2 * s, LR, s, 1); for (let i = 0; i < 3; i++) { const q = seg(t, 1 + 2.1 * (i + 1) - 0.3, 1 + 2.1 * (i + 1) + 0.5); K.m[i].at(V(X0 + 2 * i + 0.65, 0.12, LR + 0.72), q); K.s[i].at(V(X0 + 2 * i + 1.3, 0.12, LR + 0.72), q); } }
      else if (k === 2) { drive(red, LR, 6); drive(blu, LB, 8); fillS(SR, 3 * lin(t, 2.6, 4.4)); fillS(SB, 5 * lin(t, 7.0, 9.2)); const a = seg(t, 5.2, 6), b = seg(t, 10, 10.8); K.r.at(V(X0 + 5.4, 0.98, LR), 1 - a); K.r2.at(V(X0 + 5.4, 0.98, LR), a); K.b.at(V(X0 + 7.3, 1.08, LB), 1 - b); K.b2.at(V(X0 + 7.3, 1.08, LB), b); }
      else if (k === 3) { const s = clamp((t - 1.2) / 3) * 3; drive(red, LR, 2 * s); drive(blu, LB, 1.6 * s); live(T.r, 2 * s, LR, s); live(T.b, 1.6 * s, LB, s); }
      else { const ans = t >= 10, s = ans ? clamp((t - 10.7) / 2) * 2 : 0; drive(yel, LR, 2.5 * s); live(T.y, 2.5 * s, LR, s, ans ? 1 : seg(t, 0.5, 1)); }
    };
  }
};

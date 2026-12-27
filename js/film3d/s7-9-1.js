// Film "What moves inside a wire?" - Science 7, topic 9.1 Flow of electricity.
import { THREE, V, clamp, lerp, smooth, seg, rng, real, mesh, sphere, cyl, std, backdrop, radial, bench, label, arrow, showArrow, LOOKS } from "./core.js";
import { rbox, lathe, steelM, plastic, picture, cellBox, knifeSwitch, wire, room, electronM } from "./lab-emag.js";
import { lamp, flow } from "./ammeter.js";

LOOKS.s791Copper = `float n = fbm(vec3(q.x * .7, q.y * 9., q.z * 9.)); hgt = .012 * n; tint = vec3(.78 + .42 * n);`;
const RED = "#c8322b", DARK = "#24282d", MINUS = "#2f86ff", PLUS = "#e5432f";
/** round sign with + or - */
function sign(ch, r = 0.3) {
  const t = picture(256, 256, (c) => { c.fillStyle = ch === "+" ? PLUS : MINUS; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.beginPath(); c.arc(128, 128, 117, 0, 7); c.stroke(); c.fillStyle = "#fff"; c.fillRect(58, 112, 140, 32); if (ch === "+") c.fillRect(112, 58, 32, 140); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, toneMapped: false })); s.scale.setScalar(r * 2); s.renderOrder = 12; return s;
}

// ------------------------------------------------------------------ the circuit: cell, switch, lamp. flip = the cell the other way round
function circuit(scene, flip) {
  const o = { g: new THREE.Group() }, g = o.g; scene.add(g); o.box = cellBox(g, 0, 1.25); if (flip) { o.box.g.rotation.y = Math.PI; o.box.cell.rotation.x = Math.PI / 2; } o.sw = knifeSwitch(g, 2.05, -0.75); o.lamp = lamp(g, -2.0, -0.75);
  const R = V(0.95, 0.1, 1.25), L = V(-0.95, 0.1, 1.25), p = [[L, V(-1.5, 0.15, 1.38), V(-2.6, 0.13, 1.3), V(-3.35, 0.13, 0.5), V(-3.0, 0.26, -0.55), o.lamp.a], [o.lamp.b, V(-1.1, 0.24, -0.7), V(-0.3, 0.12, -0.55), V(0.5, 0.14, -0.6), V(1.0, 0.3, -0.72), o.sw.a], [o.sw.b, V(3.15, 0.3, -0.6), V(3.45, 0.13, 0.4), V(2.7, 0.13, 1.3), V(1.5, 0.15, 1.38), R]];
  o.full = p.map((q, k) => wire(g, (k === 2) !== !!flip ? RED : DARK).path(q)); o.clear = p.map((q) => { const w = wire(g, "#fff", 0.105, 90).path(q); w.mesh.material.dispose(); w.mesh.material = new THREE.MeshPhysicalMaterial({ color: "#ffd9bd", transparent: true, opacity: 0.2, roughness: 0.15, clearcoat: 1, depthWrite: false }); w.mesh.renderOrder = 4; w.mesh.castShadow = false; return w; });
  o.e = flow(g, flip ? [2, 1, 0].map((k) => ({ wire: o.clear[k], back: true })) : o.clear.map((w) => ({ wire: w })), 0.29, 0.075);
  o.see = (c) => { o.full.forEach((w) => { w.mesh.visible = !c; }); o.clear.forEach((w) => { w.mesh.visible = c; }); }; return o;
}

// ------------------------------------------------------------------ inside the copper wire: atoms in rows, free electrons between them
const I = {}, A = 0.74, NX = 6, RC = 1.45, HALF = 4.6, STEP = 0.42, NE = 62, STEPS = 60;
function buildInside(scene) {
  const g = I.g = new THREE.Group(); scene.add(g); const cu = real("s791Copper", "#d98350", { metalness: 0.85, roughness: 0.36, side: THREE.DoubleSide });
  const half = (r, w, x0, x1, from, m) => { const G = new THREE.LatheGeometry([[r - w, x0], [r, x0], [r, x1], [r - w, x1], [r - w, x0]].map((p) => new THREE.Vector2(...p)), 60, from, Math.PI); G.rotateZ(-Math.PI / 2); return mesh(G, m, g); };
  half(RC, 0.07, -HALF, HALF, Math.PI / 2, cu); I.lid = half(RC, 0.07, -HALF, HALF, -Math.PI / 2, cu.clone()); I.lid.material.onBeforeCompile = cu.onBeforeCompile; I.lid.material.customProgramCacheKey = cu.customProgramCacheKey;
  const pvc = new THREE.MeshPhysicalMaterial({ color: RED, roughness: 0.42, clearcoat: 0.3, side: THREE.DoubleSide }); for (const s of [-1, 1]) { const o = mesh(lathe([[RC + 0.01, 2.8], [RC + 0.04, 2.74], [1.7, 2.74], [1.76, 2.8], [1.76, 9]], 80), pvc, g); o.rotation.z = -s * Math.PI / 2; }
  const at = []; for (let i = -NX; i <= NX; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 0; k++) if (Math.hypot(j, k) < 1.8) at.push(V(i * A, j * A, k * A - 0.12));
  const ion = new THREE.InstancedMesh(sphere(0.215, 28, 20), std("#d07a43", { metalness: 0.5, roughness: 0.3 }), at.length), M = new THREE.Matrix4(); at.forEach((p, n) => ion.setMatrixAt(n, M.makeTranslation(p.x, p.y, p.z))); ion.castShadow = ion.receiveShadow = true; ion.frustumCulled = false; g.add(ion);
  // electrons walk from gap to gap between the atoms: way[i] = list of places, one every STEP seconds
  const R = rng(77), ok = (y, z) => Math.hypot(y, Math.min(z, 0)) < 1.22 && z < 0.4 && z > -1.3; I.way = [];
  for (let n = 0; n < NE; n++) {
    let x = (Math.floor(R() * 2 * NX) - NX + 0.5) * A, y, z; do { y = (Math.floor(R() * 4) - 1.5) * A; z = (Math.floor(R() * 2) - 0.5) * A - 0.12; } while (!ok(y, z)); const w = [V(x, y, z)], j = V((R() - 0.5) * 0.12, (R() - 0.5) * 0.14, (R() - 0.5) * 0.14);
    while (w.length < STEPS) { const d = Math.floor(R() * 6), s = d % 2 ? A : -A, q = w[w.length - 1].clone(); if (d < 2) q.x += s; else if (d < 4) q.y += s; else q.z += s; if (Math.abs(q.x) < NX * A && ok(q.y, q.z)) w.push(q); } w.forEach((p) => p.add(j)); I.way.push({ w, f: R() });
  }
  const inst = (G, m) => { const o = new THREE.InstancedMesh(G, m, NE); o.frustumCulled = false; g.add(o); return o; }; I.ball = inst(sphere(0.098, 24, 16), electronM()); I.tail = inst(new THREE.ConeGeometry(0.075, 1, 14, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: "#6fb4ff", transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); I.minus = inst(new THREE.PlaneGeometry(0.1, 0.026), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }));
  I.m = sign("−", 0.4); I.p = sign("+", 0.4); I.m.position.set(-3.1, 0, 1.85); I.p.position.set(3.1, 0, 1.85); g.add(I.m, I.p);
}
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), P1 = V(0, 0, 0), P2 = V(0, 0, 0), D = V(0, 0, 0), S1 = V(1, 1, 1), UP = V(0, 1, 0);
const walk = (e, t, out) => { const u = t / STEP + e.f, i = Math.min(STEPS - 2, Math.floor(u)); return out.lerpVectors(e.w[i], e.w[i + 1], u - i); };
/** t: time for the random walk; on: seconds since the switch was closed (below 0 = open) */
function poseInside(t, on, lid, cam, signs) {
  I.lid.visible = lid > 0.01; I.lid.material.transparent = lid < 0.99; I.lid.material.depthWrite = lid > 0.6; I.lid.material.opacity = lid; I.lid.castShadow = lid > 0.6; const W = NX * A * 2, V0 = 0.95;
  I.way.forEach((e, n) => {
    const t0 = on > 0 ? t - on : t; walk(e, t0, P1); walk(e, t0 - 0.04, P2); D.subVectors(P1, P2).normalize(); let len = 0.42, wrap = 0;
    if (on > 0) { const b = seg(on, 0, 0.9), dist = V0 * (on < 0.9 ? on * on / 1.8 : on - 0.45); const j = Math.sin(on * 5 + n * 2.1) * 0.05 * b; D.lerp(UP.set(1, 0.18 * Math.cos(on * 5 + n * 2.1), 0), b).normalize(); UP.set(0, 1, 0); let x = P1.x + dist + NX * A; x -= W * Math.floor(x / W); P1.set(x - NX * A, P1.y + j, P1.z); wrap = 0; }
    I.ball.setMatrixAt(n, m4.compose(P1, q4.identity(), S1.setScalar(1))); q4.setFromUnitVectors(UP, D.negate()); I.tail.setMatrixAt(n, m4.compose(P1, q4, S1.set(1, len, 1)));
    P2.copy(cam.position).sub(P1).normalize().multiplyScalar(0.105).add(P1); I.minus.setMatrixAt(n, m4.compose(P2, cam.quaternion, S1.setScalar(1)));
  });
  [I.ball, I.tail, I.minus].forEach((o) => { o.instanceMatrix.needsUpdate = true; }); [I.m, I.p].forEach((o) => { o.visible = signs > 0.01; o.scale.setScalar(0.66 * Math.max(0.01, signs)); });
}

// ------------------------------------------------------------------ fairy lights in one loop
const L = {}, NB = 7, LOST = 4, OFF = 4.3;
function buildLights(scene) {
  const g = L.g = new THREE.Group(); scene.add(g); L.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#131b33"); l.addColorStop(0.6, "#2b3150"); l.addColorStop(1, "#1a1c2c"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(10px)"; const q = rng(14); for (let k = 0; k < 46; k++) { c.fillStyle = ["rgba(255,205,130,.20)", "rgba(255,160,90,.16)", "rgba(140,180,255,.13)"][k % 3]; c.beginPath(); c.arc(q() * 960, 250 + q() * 270, 8 + q() * 24, 0, 7); c.fill(); } });
  mesh(rbox(14, 0.5, 0.4, 0.05, 0.03), real("wood", "#8f6845", { roughness: 0.7 }), g, 0, 3.05, -0.35); mesh(rbox(14, 0.16, 1.1, 0.04, 0.02), real("wood", "#6f4f36", { roughness: 0.75 }), g, 0, 3.38, 0);
  const X = (k) => (k - 3) * 1.22 + 0.61, sag = (x) => { const u = ((x / 3.66 + 5) % 1 + 1) % 1; return 2.72 - 0.62 * 4 * u * (1 - u); }, P = []; for (let k = -30; k <= 30; k++) { const x = k * 0.23; P.push(V(x, sag(x), 0.12)); }
  L.w = wire(g, "#1f4a33", 0.042, 420).path(P); for (const x of [-3.66, 0, 3.66]) { const h = mesh(new THREE.TorusGeometry(0.07, 0.016, 10, 24, Math.PI * 1.5), steelM(), g, x, 2.76, 0.12); h.rotation.y = Math.PI / 2; const s = mesh(cyl(0.016, 0.016, 0.3, 10), steelM(), g, x, 2.83, 0.0); s.rotation.x = Math.PI / 2; }
  const pvc = plastic("#1f4a33"), prof = new THREE.SplineCurve([[0.1, 0], [0.13, -0.05], [0.205, -0.2], [0.2, -0.36], [0.13, -0.54], [0.05, -0.66], [0.001, -0.7]].map((p) => new THREE.Vector2(...p))).getPoints(36).reverse();
  const ht = picture(128, 128, (c) => { const l = c.createRadialGradient(64, 64, 0, 64, 64, 64); l.addColorStop(0, "rgba(255,255,255,.85)"); l.addColorStop(0.3, "rgba(255,255,255,.28)"); l.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = l; c.fillRect(0, 0, 128, 128); });
  L.b = Array.from({ length: NB }, (_, k) => {
    const c = ["#ff3b2e", "#ffb21f", "#2fd45c", "#3a8dff", "#ff5fae"][k % 5], s = new THREE.Group(); s.position.set(X(k), sag(X(k)) - 0.02, 0.12); g.add(s); mesh(lathe([[0, 0.05], [0.07, 0.04], [0.11, -0.02], [0.13, -0.08], [0.13, -0.34], [0.115, -0.34], [0.115, -0.1], [0, -0.1]], 32), pvc, s);
    const b = new THREE.Group(); s.add(b); const m = new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: 0.12, clearcoat: 1 }), gl = mesh(new THREE.LatheGeometry(prof, 36), m, b, 0, -0.34, 0); gl.castShadow = false; const th = []; for (let i = 0; i <= 16; i++) th.push([0.092 + 0.008 * Math.sin(i * 1.57), -0.36 + i * 0.014]); mesh(lathe([[0, -0.36], ...th, [0.05, -0.12], [0, -0.1]], 28), std("#c9a55a", { metalness: 1, roughness: 0.3 }), b);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: ht, color: c, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false })); h.position.y = -0.62; h.scale.setScalar(1.9); h.renderOrder = 8; b.add(h); const pl = new THREE.PointLight(c, 0, 5, 1.8); pl.position.set(X(k), sag(X(k)) - 0.65, 0.55); g.add(pl); return { b, m, h, pl };
  });
  L.e = flow(g, [{ wire: L.w }], 0.36, 0.066);
}
function poseLights(t) {
  const on = 1 - smooth(OFF, OFF + 0.12, t), q = Math.max(0, t - OFF); L.b.forEach((o, k) => { o.m.emissiveIntensity = 0.75 * on; o.h.material.opacity = 0.7 * on; o.h.visible = on > 0.01; o.pl.intensity = 2.4 * on; o.b.position.y = 0; o.b.rotation.set(0, 0, 0); if (k === LOST) { const w = seg(t, 2.8, OFF); o.b.position.y = -0.1 * w - 2.4 * q * q; o.b.rotation.y = 9 * w; o.b.rotation.z = Math.min(1.2, 0.9 * q); o.b.visible = q < 2.2; } });
  L.e.show(0.42 * Math.min(t, OFF));
}

const EYE = [0, 0.1, 0];
export default {
  id: "s7-9-1", book: "s7", sec: "9.1", poster: 2, title: { en: "What moves inside a wire?", vi: "Cái gì chuyển động bên trong dây điện?" },
  scenes: [
    { name: "Question", dur: 8, en: "Close the switch, and the lamp lights up. What moves inside the wire?", vi: "Đóng công tắc thì đèn sáng. Nhìn dây điện chẳng thấy gì thay đổi. Vậy cái gì đang chuyển động bên trong?", caps: [[0.8, 8, "What <b>moves</b> inside the wire?"]],
      cam: [[0, [1.6, 3.4, 6.6], [0.1, 0.45, 0.1]], [4, [0.6, 3.3, 6.4], [-0.1, 0.45, 0.1]], [8, [2.5, 1.0, 3.3], [2.6, 0.25, 1.2]]] },
    { name: "Free electrons", dur: 13, flow: true, en: "Zoom in on a copper wire, not to scale. The blue balls are electrons. When the switch is open, they move in all directions.", vi: "Phóng to rất nhiều lần (mô hình, không đúng tỉ lệ): bi cam là nguyên tử đồng, bi xanh là electron. Khi mạch hở, electron chạy lung tung.", caps: [[0.8, 4.4, "Inside a <b>copper</b> wire"], [4.8, 13, "Switch open: <b class='lo'>electrons</b> move in all directions."]],
      cam: [[0, [-1.6, 1.4, 9.0], [0, 0.0, 0]], [4.6, [-0.4, 0.8, 7.4], EYE], [13, [0.7, 0.6, 6.9], EYE]] },
    { name: "Current", dur: 13, flow: true, en: "When the switch is closed, the electrons all flow one way, from negative to positive. This flow is called current.", vi: "Mạch kín: các electron cùng chạy một chiều, từ phía cực âm sang phía cực dương. Dòng electron đó gọi là dòng điện.", caps: [[0.8, 5.6, "Switch closed: they all flow <b>one way</b>."], [6.2, 13, "This flow of electrons is <b class='big'>current</b>."]],
      cam: [[0, [0.6, 0.6, 7.8], EYE], [2.6, [0.2, 0.7, 9.0], EYE], [13, [-0.4, 0.9, 8.8], EYE]] },
    { name: "Repel, attract", dur: 14, flow: true, en: "Electrons have a negative charge. The negative end repels them, and the positive end attracts them. Like charges repel, and opposite charges attract.", vi: "Electron mang điện tích âm. Cùng dấu thì đẩy nhau, trái dấu thì hút nhau. (Vỏ dây vẽ trong suốt, electron vẽ to hơn thật rất nhiều.)", caps: [[0.8, 6.2, "Negative end <b class='lo'>repels</b> the negative electrons."], [6.8, 14, "Positive end <b class='hi'>attracts</b> them."]],
      cam: [[0, [-2.6, 1.7, 4.3], [-1.4, 0.35, 1.1]], [5.6, [-1.6, 1.7, 4.4], [-1.2, 0.35, 1.1]], [8.2, [2.2, 1.7, 4.4], [1.3, 0.35, 1.1]], [10.6, [2.2, 1.7, 4.5], [1.3, 0.35, 1.1]], [14, [0.4, 3.9, 6.4], [0.1, 0.35, 0.1]]] },
    { name: "Fairy lights", dur: 10.5, flow: true, en: "These lights are in one complete circuit. If one bulb falls out, all the electrons stop together.", vi: "Dây đèn kiểu cũ mắc thành một vòng duy nhất. Một bóng rơi ra là mạch bị hở: mọi electron dừng lại cùng lúc và cả dây tắt.", caps: [[0.7, 4.0, "Fairy lights in one <b>complete circuit</b>"], [4.8, 10.5, "One gap: <b>all</b> the electrons stop."]],
      cam: [[0, [-1.2, 1.9, 7.4], [0, 1.95, 0]], [3.8, [0.6, 1.7, 6.6], [0.4, 1.95, 0]], [10.5, [0.9, 1.7, 6.8], [0.4, 1.95, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "The switch is closed. Find the plus and minus signs. Which way do the electrons flow?", ans: "Way B! The negative end repels them.", vi: "Công tắc đã đóng. Hãy tìm dấu + và − trên pin trước, rồi nghĩ xem đầu nào đẩy electron.", caps: [[0.6, 10, "The switch is closed."], [2.4, 10, "<b>Electrons</b>: way A or B?"], [10.5, 14, "<b class='big'>B</b> The negative end repels them."]],
      cam: [[0, [0.6, 3.5, 6.6], [0.7, 0.32, 0.75]], [10, [1.3, 3.4, 6.2], [0.95, 0.32, 0.8]], [14, [1.3, 3.4, 6.4], [0.75, 0.32, 0.75]]] }
  ],
  async build(S) {
    const { scene, camera } = S, day = room(), deep = backdrop((g) => radial(g, 480, 240, 620, [[0, "#24405c"], [0.6, "#0f2136"], [1, "#060d18"]])), tb = bench(20, 8); scene.add(tb); const c1 = circuit(scene, false), c2 = circuit(scene, true); buildInside(scene); buildLights(scene);
    const m = sign("−", 0.24), p = sign("+", 0.24); m.position.set(-0.98, 0.72, 1.25); p.position.set(0.98, 0.72, 1.25); c1.g.add(m, p); const push = arrow(V(-1.25, 0.42, 1.62), V(-2.45, 0.42, 1.58), "#58a6ff"), pull = arrow(V(2.45, 0.42, 1.58), V(1.25, 0.42, 1.62), "#ff7a4a"); c1.g.add(push, pull);
    const qa = arrow(V(2.75, 0.14, 0.82), V(1.45, 0.14, 0.82), "#ffd43b"), qb = arrow(V(1.35, 0.14, 1.86), V(2.65, 0.14, 1.82), "#ffd43b"); c2.g.add(qa, qb); const tag = (x, z, w) => { const l = label(w, { w: 0.42, h: 0.42, size: 0.8, round: 0.5 }); l.position.set(x, 0.32, z); c2.g.add(l); return l; }, la = tag(3.02, 0.72, "A"), lb = tag(2.95, 1.78, "B");
    return function frame(k, t) {
      const ins = k === 1 || k === 2, fl = k === 4; scene.background = ins ? deep : fl ? L.bg : day; tb.visible = !ins && !fl; I.g.visible = ins; L.g.visible = fl; c1.g.visible = k === 0 || k === 3; c2.g.visible = k === 5;
      S.key.intensity = fl ? 0.7 : ins ? 2.2 : 1.9; S.hemi.intensity = fl ? 0.35 : 0.42; S.rim.intensity = fl ? 0.8 : 1.9; S.fill.intensity = fl ? 0.3 : 0.6; scene.environmentIntensity = fl ? 0.35 : ins ? 0.7 : 0.6;
      if (k === 0) { const s = seg(t, 1.6, 2.4); c1.see(false); c1.sw.set(s); c1.lamp.set(t > 2.36 ? 0.5 * seg(t, 2.36, 2.7) : 0); c1.e.show(0, 0); m.visible = p.visible = false; showArrow(push, 0); showArrow(pull, 0); }
      else if (k === 1) poseInside(t, -1, 1 - seg(t, 1.6, 4.0), camera, 0);
      else if (k === 2) poseInside(13 + t, t - 1.4, 0, camera, seg(t, 0.6, 1.4));
      else if (k === 3) { c1.see(true); c1.sw.set(1); c1.lamp.set(0.42); c1.e.show(0.5 * t); m.visible = p.visible = true; m.scale.setScalar(0.48 * (1 + 0.1 * Math.sin(t * 4) * (t < 6.5 ? 1 : 0))); p.scale.setScalar(0.48 * (1 + 0.1 * Math.sin(t * 4) * (t > 7 ? 1 : 0))); showArrow(push, seg(t, 1.4, 2.4)); showArrow(pull, seg(t, 7.6, 8.6)); }
      else if (fl) poseLights(t);
      else { const a = seg(t, 10.2, 10.8); c2.see(a > 0.01); c2.sw.set(1); c2.lamp.set(0.42); c2.e.show(0.5 * Math.max(0, t - 10), a); showArrow(qa, seg(t, 2.4, 3.2) * (1 - a)); showArrow(qb, seg(t, 2.8, 3.6)); la.visible = t > 2.6 && a < 0.5; lb.visible = t > 3.0; [la, lb].forEach((l) => l.quaternion.copy(camera.quaternion)); }
    };
  }
};

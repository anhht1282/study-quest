// Film "Why does it get hot?" - Science 8, topic 8.1 Exothermic reactions. Magnesium in dilute acid (own numbers 20 -> 36 °C),
// atoms joining in new ways (hydrogen burning), a hand warmer (iron powder and oxygen).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, studio, backdrop, bench, testTube, arrow, showArrow, dots, UP } from "./core.js";
import { rack, fizz, strip, safetyGlasses, glow, tag } from "./lab-metalacid.js";
import { thermometer } from "./lab-endo.js";
import { pointer, canvasTex } from "./s8-5-1.js";

LOOKS.s881Knit = "float u = q.x * 5.2, x = fract(u) - .5, v = q.z * 6.4 + 1.5 * abs(x), y = fract(v) - .5; float yarn = sqrt(max(0., 1. - 4. * y * y)) * smoothstep(.5, .34, abs(x)) * smoothstep(.0, .09, abs(x)); float f = vn(vec3(q.x * 60. + q.z * 40., q.z * 90., 1.)); hgt = .05 * yarn + .004 * f; tint = vec3(.35 + .7 * yarn + .12 * f);";
LOOKS.s881Iron = "float n = fbm(q * 14.), s = vn(q * 60.); hgt = .02 * n + .018 * s; tint = mix(vec3(.55), vec3(1.3), s * n * 1.8); tint = mix(tint, vec3(1.5, .72, .42), .5 * smoothstep(.55, .75, fbm(q * 6. + 3.)));";
const A = new THREE.Vector3(), B = new THREE.Vector3(), BASE = 0.32, ACID = 1.12, BULB = BASE + 0.12;

// ------------------------------------------------------------------ test tubes with thermometers
function kit(parent, x, n, seed) {
  const v = testTube(0.235, 2.15, { liquid: "#bfe0ee", opacity: 0.36, wall: 0.028 }); v.g.position.set(x, BASE, 0); parent.add(v.g); v.fill(ACID);
  const tm = thermometer(parent, { len: 3.7, max: 50, y0: 1.0, r: 0.1, top: 0.35 }); tm.g.position.set(x + 0.09, BULB, 0); const fz = fizz(v.g, n, 0.215, seed);
  const mg = strip((s) => V(0.055 * Math.sin(s * 9), (s - 0.5) * 0.62, 0.05 * Math.cos(s * 9)), 0.11, real("labMetalSheet", "#e3e6e8", { metalness: 0.92, roughness: 0.3, clearcoat: 0.3 }), parent, 40, V(0.5, 0, 0.87)); return { v, tm, fz, mg, x };
}

// ------------------------------------------------------------------ atoms: 2 hydrogen + oxygen -> 2 water
const HH = 0.26, W = [V(0.44, 0.34, 0), V(-0.44, 0.34, 0)];
function molecules(scene) {
  const g = new THREE.Group(); scene.add(g); const mat = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.2 }), wh = mat("#eef1f3"), red = mat("#d8301f"), sh = sphere(0.36, 40, 28), so = sphere(0.5, 48, 32), R = rng(9), S = [];
  for (let k = 0; k < 7; k++) { const o = new THREE.Group(); g.add(o); if (k) { const a = k * 1.047 + 0.4; o.position.set(Math.cos(a) * 10, Math.sin(a) * 5.4, -8 - R() * 5); o.rotation.z = R() * 6; } S.push({ o, d: k ? R() * 2.4 - 1.2 : 0, a: [0, 1, 2, 3].map(() => mesh(sh, wh, o)).concat([0, 1].map(() => mesh(so, red, o))) }); }
  const rot = (v, a, b) => v.applyAxisAngle(UP, a).applyAxisAngle(A.set(0, 0, 1), b), P = V(0, 0, 0), M = V(0, 0, 0), E = V(0, 0, 0);
  return { g, S, set(t, time) { S.forEach((s, k) => { const u = t - s.d, go = seg(u, 4.4, 6.0), part = seg(u, 5.8, 8.0), w = time * 0.7 + k; s.a.forEach((m, i) => {
    const h = i < 4, n = h ? i >> 1 : i - 4, side = i % 2 ? 1 : -1;   // n: which molecule (hydrogen 0/1, later water 0/1)
    if (h) { rot(P.set(0, side * HH, 0), 0, 0.5 * Math.sin(w + n * 2)); P.x += -2.7; P.y += (n ? -1 : 1) * 1.15 + 0.08 * Math.sin(w * 1.3 + n); } else { rot(P.set(side * 0.36, 0, 0), 0, 0.35 * Math.sin(w * 0.8)); P.x += 2.3; P.y += 0.08 * Math.sin(w); }
    if (h) M.set(side * 0.5 + (n ? 0.45 : -0.45), (n ? -0.75 : 0.75), 0.1 * side); else M.set((n ? 0.5 : -0.5), 0, 0);
    if (h) E.copy(W[i % 2]); else E.set(0, 0, 0); rot(E, 0, 0.25 * Math.sin(w * 0.9 + n * 1.7) + (n ? 0.2 : -0.2)); E.x += (n ? 1.75 : -1.75); E.y += -0.05 + 0.08 * Math.sin(w + n);
    m.position.copy(P).lerp(M, go).lerp(E, part); }); }); } };
}

// ------------------------------------------------------------------ hand warmer
function warmer(scene, hq) {
  const g = new THREE.Group(); scene.add(g); const wool = new THREE.PlaneGeometry(16, 12, 120, 90).rotateX(-Math.PI / 2), wp = wool.attributes.position; for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), z = wp.getZ(i); wp.setY(i, 0.16 * Math.sin(x * 0.9 + 0.5 * z) + 0.1 * Math.sin(z * 1.4 - x * 0.4) - 0.2); } wool.computeVertexNormals(); mesh(wool, real("s881Knit", "#b5332c", { roughness: 0.95 }), g);
  const face = canvasTex(1280, 920, (c) => { c.fillStyle = "#f3f0e8"; c.fillRect(0, 0, 1280, 920); c.fillStyle = "rgba(120,110,95,.16)"; for (let y = 0; y < 60; y++) for (let x = 0; x < 80; x++) c.fillRect(x * 16 + (y % 2) * 8, y * 16, 4, 4); c.fillStyle = "#e4671f"; c.fillRect(150, 210, 980, 540); c.fillStyle = "#fff8ea"; c.textAlign = "center"; c.font = "700 215px Arial"; c.fillText("HAND", 640, 455); c.fillText("WARMER", 640, 680); });
  const W0 = 1.75, D0 = 1.25, up = (x, z) => { const a = clamp(1 - Math.pow(Math.abs(x) / (W0 - 0.14), 3.4)), b = clamp(1 - Math.pow(Math.abs(z) / (D0 - 0.14), 3.4)); return Math.pow(a * b, 0.55); }, sheet = (sg, H) => { const G = new THREE.PlaneGeometry(2 * W0, 2 * D0, hq ? 150 : 90, hq ? 110 : 66).rotateX(-Math.PI / 2), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = up(x, z), w = 0.05 * Math.sin(x * 4.1 + z * 3) * Math.cos(z * 5.2 - x) + 0.022 * Math.sin(x * 13 + z * 5) * Math.sin(z * 11); p.setY(i, sg * u * (H + w) + (u < 0.01 ? 0.012 * Math.sin((x + z) * 60) : 0)); } G.computeVertexNormals(); return G; };
  const pack = new THREE.Group(); g.add(pack); pack.position.set(0, 0.32, 0); const top = mesh(sheet(1, 0.36), new THREE.MeshStandardMaterial({ map: face, roughness: 0.85, side: THREE.DoubleSide }), pack), bot = mesh(sheet(-1, 0.18), new THREE.MeshStandardMaterial({ color: "#eae6db", roughness: 0.9, side: THREE.DoubleSide }), pack);
  const iron = real("s881Iron", "#4a4644", { roughness: 0.85, metalness: 0.35, emissive: "#ff3a08", emissiveIntensity: 0 }), H = sheet(1, 0.24), hp = H.attributes.position, R = rng(3); for (let i = 0; i < hp.count; i++) { hp.setX(i, hp.getX(i) * 0.86); hp.setZ(i, hp.getZ(i) * 0.84); hp.setY(i, hp.getY(i) + 0.02 * R() - 0.03); } H.computeVertexNormals(); const heap = mesh(H, iron, pack);
  const N = hq ? 900 : 450, gr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.022, 0), iron, N), M = new THREE.Matrix4(); gr.castShadow = true; for (let k = 0; k < N; k++) { const x = (R() * 2 - 1) * 1.36, z = (R() * 2 - 1) * 0.92, s = 0.6 + R(); M.makeRotationY(R() * 6).scale(A.set(s, s, s)).setPosition(x, up(x / 0.86, z / 0.84) * 0.23 - 0.01, z); gr.setMatrixAt(k, M); } pack.add(gr);
  const ox = dots(52, 0.075, new THREE.MeshPhysicalMaterial({ color: "#d8301f", roughness: 0.3, clearcoat: 0.6 })), OP = []; g.add(ox.mesh); for (let k = 0; k < 26; k++) OP.push([(R() * 2 - 1) * 1.25, (R() * 2 - 1) * 0.8, R(), R() * 6.28, (R() - 0.5) * 2.6, (R() - 0.5) * 1.6]);
  const snow = dots(120, 0.03), SP = []; g.add(snow.mesh); for (let k = 0; k < 120; k++) SP.push([(R() - 0.5) * 12, R(), -1 - R() * 7, 0.6 + R()]); const heat = glow(g, "#ff6a1e"), light = new THREE.PointLight("#ff7a2a", 0, 6, 1.6); heat.position.set(0, 0.6, 0); light.position.set(0, 1.3, 0.2); g.add(light);
  const ar = [[-0.95, 0.25], [0, -0.25], [0.95, 0.25]].map(([x, z]) => { const q = arrow(V(x, 1.0, z), V(x * 1.25, 1.95, z), "#ff7a2a"); g.add(q); return q; });
  return { g, set(time, open, o2, hot, arrows) {
    top.material.transparent = open > 0.01; top.material.opacity = 1 - 0.94 * open; top.material.depthWrite = open < 0.5; top.castShadow = open < 0.5; top.renderOrder = open > 0.01 ? 5 : 0; heap.visible = gr.visible = open > 0.01; iron.emissiveIntensity = 0.12 * hot; heat.set(5.5, 0.3 * hot); light.intensity = 7 * hot; ar.forEach((q, i) => { showArrow(q, arrows); q.position.y = 1.0 + 0.07 * Math.sin(time * 2.6 + i); });
    OP.forEach((p, k) => { const u = (time * 0.17 + p[2]) % 1, s = o2 * Math.min(1, u * 8) * clamp((1 - u) * 12), c = Math.pow(1 - u, 1.3); A.set(p[0] + p[4] * c, 0.62 + 2.1 * c, p[1] + p[5] * c); const a = p[3] + time; B.set(Math.cos(a), Math.sin(a) * 0.6, Math.sin(a) * 0.8).multiplyScalar(0.05); A.add(B); ox.set(2 * k, A, s); A.addScaledVector(B, -2); ox.set(2 * k + 1, A, s); }); ox.done(); ox.mesh.visible = o2 > 0.01;
    SP.forEach((p, k) => { const u = (time * 0.09 * p[3] + p[1]) % 1; snow.set(k, A.set(p[0] + 0.3 * Math.sin(time * 0.7 + k), 5.5 - 6 * u, p[2]), 0.5 + 0.5 * p[3]); }); snow.done();
  } };
}

export default {
  id: "s8-8-1", book: "s8", sec: "8.1", title: { en: "Why does it get hot?", vi: "Vì sao nó nóng lên?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Túi sưởi tay nóng lên mà không có lửa. Nhiệt từ đâu ra?", caps: [[0.8, 8, "A <b>hand warmer</b> has no flame."], [3.0, 8, "Why is it hot?"]],
      cam: [[0, [-2.2, 5.8, 5.4], [0, 0.4, 0.1]], [8, [0.9, 4.9, 4.0], [0, 0.35, 0.1]]] },
    { name: "Measure", dur: 15, flow: true, vi: "Đeo kính bảo hộ. Đo nhiệt độ acid loãng lúc đầu, thả dải magnesium vào rồi theo dõi nhiệt kế. Số đo là ví dụ.", caps: [[0.8, 4.2, "Dilute acid: <b>20 °C</b>"], [4.8, 8.8, "Add <b>magnesium</b> ribbon."], [9.4, 15, "20 → <b class='hi'>36 °C</b>. It gets hot!"]],
      cam: [[0, [1.6, 3.0, 7.4], [0.3, 1.95, 0]], [3.2, [0.5, 2.8, 4.4], [0.05, 2.3, 0]], [4.6, [0.4, 2.8, 4.6], [0.05, 2.2, 0]], [6.6, [-0.5, 2.2, 5.6], [0, 1.65, 0]], [9.0, [-0.4, 2.2, 5.4], [0, 1.65, 0]], [11.0, [0.4, 2.9, 4.2], [0.05, 2.45, 0]], [15, [0.2, 2.9, 4.0], [0.05, 2.45, 0]]] },
    { name: "Atoms", dur: 14, flow: true, vi: "Ví dụ hydrogen cháy: chất phản ứng dự trữ hóa năng. Khi các nguyên tử liên kết theo cách mới, một phần hóa năng chuyển thành nhiệt năng.", caps: [[0.8, 4.8, "Look closer: burning <b>hydrogen</b>"], [5.4, 9.2, "Atoms join in <b>new ways</b>."], [9.8, 14, "Chemical energy → <b class='hi'>thermal energy</b>"]],
      cam: [[0, [-1.6, 1.0, 10.8], [0, -0.35, 0]], [6, [0, 0.4, 9.8], [0, -0.35, 0]], [14, [1.6, 0.8, 10.2], [0, -0.35, 0]]] },
    { name: "Exothermic", dur: 11, vi: "Phản ứng tỏa nhiệt năng ra xung quanh gọi là phản ứng tỏa nhiệt. Nhiệt năng lan ra môi trường.", caps: [[0.8, 11, "<b class='hi'>Exothermic</b> reaction:"], [2.6, 11, "<b>thermal energy</b> is given out."]],
      cam: [[0, [-1.6, 2.4, 6.4], [0, 1.45, 0]], [11, [1.4, 2.2, 5.8], [0, 1.45, 0]]] },
    { name: "Hand warmer", dur: 12, flow: true, vi: "Trong túi có bột sắt. Sắt phản ứng chậm với oxygen trong không khí: phản ứng tỏa nhiệt nên túi ấm lên hàng giờ.", caps: [[0.8, 6.0, "Inside: <b>iron powder</b> meets <b>oxygen</b>."], [6.6, 12, "<b class='hi'>Exothermic</b>: it warms your hands!"]],
      cam: [[0, [1.6, 4.9, 4.6], [0, 0.5, 0]], [5, [0.7, 4.7, 5.0], [0, 0.7, 0]], [12, [-1.6, 4.3, 5.7], [0, 0.85, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, vi: "Nhìn hai nhiệt kế: phản ứng nào tỏa nhiệt?", caps: [[0.6, 10, "Which reaction is <b>exothermic</b>?"], [2.4, 10, "A or B?"], [10.5, 14, "<b class='big'>B: it gets hotter!</b>"]],
      cam: [[0, [-0.8, 2.9, 7.2], [0, 1.75, 0]], [10, [0.5, 2.8, 6.8], [0, 1.75, 0]], [14, [0.8, 2.8, 6.6], [0.1, 1.75, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, bg = studio("#56727f", "#28404d", "#0f1a21"), dark = studio("#3b3350", "#1b1a2c", "#090a12"), winter = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8fb0cc"); l.addColorStop(0.6, "#d5e3ee"); l.addColorStop(1, "#eef3f7"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const q = rng(6); for (let k = 0; k < 16; k++) { const x = q() * 960, h = 120 + q() * 170; c.fillStyle = "rgba(60,92,104,.45)"; c.beginPath(); c.moveTo(x - 50, 330); c.lineTo(x, 330 - h); c.lineTo(x + 50, 330); c.fill(); } });
    const lab = new THREE.Group(), one = new THREE.Group(), two = new THREE.Group(); scene.add(lab); lab.add(bench(16, 7), one, two); rack([-0.95, 0, 0.95], one); const K = kit(one, 0, hq ? 210 : 110, 5); for (const x of [-0.95, 0.95]) { const v = testTube(0.235, 2.15, { wall: 0.028 }); v.g.position.set(x, BASE, 0); one.add(v.g); } const gog = safetyGlasses(one); gog.position.set(2.5, 0, 0.9); gog.rotation.y = -0.35;
    rack([-0.75, 0.75], two); const QK = [kit(two, -0.75, hq ? 90 : 50, 11), kit(two, 0.75, hq ? 160 : 80, 12)]; tag("A", 0.34, 0.25, two, -0.75, 0.15, 0.4765, { size: 0.85 }); tag("B", 0.34, 0.25, two, 0.75, 0.15, 0.4765, { size: 0.85 });
    const mol = molecules(scene), hw = warmer(scene, hq), fl = glow(scene, "#ffb066"), warm = glow(lab, "#ff7a2a"); warm.position.set(0, 0.95, -0.1);
    const out = [[-1, 1.55], [1, 1.55], [-1, 0.85], [1, 0.85]].map(([s, y]) => { const a = V(s * 0.42, y, 0.5), b = V(s * 1.75, y + (y > 1 ? 0.35 : -0.1), 0.75), q = arrow(a, b, "#ff7a2a"); lab.add(q); q.userData = { a, d: b.clone().sub(a).normalize() }; return q; }), ray = [0, 1, 2, 3, 4, 5].map((k) => { const a = k * 1.0472 + 0.52, d = V(Math.cos(a), Math.sin(a) * 0.8, 0), q = arrow(d.clone().multiplyScalar(k % 3 === 1 ? 1.35 : 3.0), d.clone().multiplyScalar(k % 3 === 1 ? 2.5 : 4.2), "#ff7a2a"); scene.add(q); return q; });
    const Lh = pointer(scene, "hydrogen", 1.5, 0.42), Lo = pointer(scene, "oxygen", 1.25, 0.42, "#ffd9d2", "#8f1c10"), Lw = pointer(scene, "water", 1.1, 0.42), Li = pointer(scene, "iron powder", 1.25, 0.27), Lx = pointer(scene, "oxygen", 0.85, 0.27, "#ffd9d2", "#8f1c10"), LA = pointer(scene, "A: 20 \u2192 12 °C", 1.75, 0.36, "#cfe5ff", "#0f4c97"), LB = pointer(scene, "B: 20 \u2192 33 °C", 1.75, 0.36, "#ffdcc2", "#a33a08"), P = V(0, 0, 0), Q = V(0, 0, 0);
    const run = (k, time, T, amt, drop, left) => { k.tm.set(T); k.tm.face(camera); k.fz.set(time, 0.1, ACID, amt, { src: 0.5, size: 0.024, speed: 0.8 }); k.mg.visible = drop != null && left > 0.05; if (k.mg.visible) { k.mg.position.set(k.x - 0.12, drop, 0.03); k.mg.scale.set(1, left, 1); } };
    return function frame(k, t, time) {
      const l = k === 1 || k === 3 || k === 5, w = k === 0 || k === 4; lab.visible = l; one.visible = k === 1 || k === 3; two.visible = k === 5; mol.g.visible = k === 2; hw.g.visible = w; gog.visible = k === 1; scene.background = w ? winter : k === 2 ? dark : bg; camera.updateMatrixWorld();
      S.hemi.intensity = w ? 0.8 : 0.5; S.key.intensity = w ? 2.2 : 2.5; S.rim.intensity = w ? 1.0 : 2.2; scene.environmentIntensity = w ? 0.5 : 0.65; out.forEach((q) => showArrow(q, 0)); ray.forEach((q) => showArrow(q, 0)); fl.set(1, 0); warm.set(1, 0); [Lh, Lo, Lw, Li, Lx, LA, LB].forEach((f) => f(camera, P, null, 0));
      if (w) { hw.set(time, k === 4 ? seg(t, 0.8, 2.6) : 0, k === 4 ? seg(t, 2.6, 3.8) : 0, k === 4 ? seg(t, 5.4, 8.0) : 0, k === 4 ? seg(t, 6.4, 7.6) : 0); const q = k === 4 ? seg(t, 2.2, 3.0) * (1 - seg(t, 6.0, 6.6)) : 0; Li(camera, P.set(-2.15, 1.35, 0.3), Q.set(-0.9, 0.55, 0.3), q); Lx(camera, P.set(1.9, 2.15, 0), null, q); }
      if (k === 1) { const f = clamp((t - 5.0) / 1.5), y = f < 0.55 ? lerp(3.9, BASE + ACID, Math.pow(f / 0.55, 2)) : lerp(BASE + ACID, BASE + 0.42, seg(f, 0.55, 1)), h = seg(t, 6.0, 7.2); run(K, time, lerp(20, 36, 1 - Math.pow(1 - lin(t, 6.4, 13.4), 1.7)), h * (1 - 0.5 * lin(t, 11, 15)), t > 5.0 ? y : null, 1 - 0.75 * lin(t, 6.6, 15)); }
      if (k === 2) { mol.set(t, time); const b = t - 5.9; fl.position.set(0, 0, 0.9); fl.set(b > 0 ? 5 + 5 * clamp(b * 2) : 3, b > 0 ? 0.6 * Math.exp(-b * 0.9) + 0.12 : 0.4 * seg(t, 5.0, 5.9)); ray.forEach((q, i) => { showArrow(q, seg(t, 8.4 + 0.1 * i, 9.6 + 0.1 * i)); });
        const q = seg(t, 1.0, 2.0) * (1 - seg(t, 4.2, 5.0)); Lh(camera, P.set(-2.7, 0, 0.6), null, q); Lo(camera, P.set(2.3, 1.05, 0), null, q); Lw(camera, P.set(-1.75, -1.0, 0.4), null, seg(t, 8.2, 9.2)); }
      if (k === 3) { run(K, time, 36, 0.6, BASE + 0.36, 0.35); warm.set(4.2 + 0.2 * Math.sin(t * 2), 0.42 * seg(t, 1.0, 3.0)); out.forEach((q, i) => { showArrow(q, seg(t, 2.4 + i * 0.15, 3.6 + i * 0.15)); q.position.copy(q.userData.a).addScaledVector(q.userData.d, 0.08 * Math.sin(t * 2.4)); }); }
      if (k === 5) { const p = lin(t, 0.8, 3.6); run(QK[0], time, lerp(20, 12, p), 0.5, null, 0); run(QK[1], time, lerp(20, 33, p), 0.75, null, 0); const q = seg(t, 3.0, 4.0); LA(camera, P.set(-2.3, 2.15, 0.2), null, q); LB(camera, P.set(2.35, 2.15, 0.2), null, q); warm.position.x = 0.75; warm.set(3.4, 0.45 * seg(t, 10.2, 11.2)); } else warm.position.x = 0;
    };
  }
};

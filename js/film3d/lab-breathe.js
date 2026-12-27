// Film "Is the air you breathe out different?" - Science 8, topic 1.2 Gas exchange (lab-breathe): limewater with expired air and with room air.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, dots, glass, liquidMat, vessel, flask, bench, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";

LOOKS.breatheRubber = `hgt = .002 * vn(q * 40.); tint = vec3(.88 + .2 * fbm(q * 5.));`;
const CLEAR = new THREE.Color("#bfe0ec"), MILK = new THREE.Color("#f4f4ee"), COL = new THREE.Color();
const v2 = (a) => a.map((p) => new THREE.Vector2(...p));
const tube = (pts, r, mat, parent, n = 60) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35), n, r, 14), mat, parent);

/** a rubber balloon standing on its neck (y = 0); set(R) = radius of the bulb */
function balloon(color) {
  const NU = 46, g = new THREE.Group(), geo = new THREE.LatheGeometry(v2(Array.from({ length: NU + 1 }, (_, i) => [0.1, i * 0.02])), 56), pos = geo.attributes.position, P = NU + 1;
  const m = mesh(geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.12, side: THREE.DoubleSide, sheen: 0.3, sheenColor: "#ffffff" }), g); m.frustumCulled = false;
  const bead = mesh(new THREE.TorusGeometry(0.112, 0.022, 10, 36), m.material, g, 0, 0.02, 0); bead.rotation.x = Math.PI / 2; let last = -1;
  return { g, set(R) {
    if (R === last) return; last = R; const L = 2.45 * R, ne = 0.3;
    for (let j = 0; j <= 56; j++) { const f = j / 56 * Math.PI * 2; for (let i = 0; i < P; i++) {
      const u = i / NU; let r, y; if (u < 0.12) { r = 0.1; y = u / 0.12 * ne; } else { const a = (u - 0.12) / 0.88 * Math.PI; y = ne + L * (1 - Math.cos(a)) / 2; r = R * Math.sin(a) * Math.pow(Math.sin(a / 2), 0.75) * 1.09; if (a < 1.6) r = Math.sqrt(r * r + 0.01 * Math.pow(1 - a / 1.6, 2)); r = Math.max(r, 0.0001); }
      pos.setXYZ(j * P + i, Math.sin(f) * r, y, Math.cos(f) * r);
    } } pos.needsUpdate = true; geo.computeVertexNormals();
  } };
}
/** without the inner and outer glass disc at the base, which shine white from above */
const noBase = (v) => { const G = v.glass.geometry, p = G.attributes.position, a = G.index.array, k = []; for (let i = 0; i < a.length; i += 3) if (Math.max(p.getY(a[i]), p.getY(a[i + 1]), p.getY(a[i + 2])) > 0.01) k.push(a[i], a[i + 1], a[i + 2]); G.setIndex(k); return v; };
/** flask of limewater with a bung, a long glass tube to the bottom and a short open one */
function limeFlask(parent, x) {
  const g = new THREE.Group(); g.position.set(x, 0.02, 0); parent.add(g); const F = noBase(flask(0.95, 2.3, { opacity: 0.3 })); g.add(F.g);
  const bung = mesh(new THREE.LatheGeometry(v2([[0.001, 1.98], [0.255, 1.98], [0.27, 2.3], [0.33, 2.44], [0.32, 2.47], [0.001, 2.47]]), 48), real("breatheRubber", "#b4552f", { roughness: 0.8 }), g); bung.renderOrder = 1;
  const gt = glass("#e8f6fb", 1.7), pipe = (px, y0, y1) => { const p = mesh(new THREE.CylinderGeometry(0.055, 0.055, y1 - y0, 20, 1, true), gt, g, px, (y0 + y1) / 2, 0); p.castShadow = false; p.renderOrder = 4; return p; };
  pipe(-0.1, 0.22, 2.78); pipe(0.13, 1.8, 2.68);
  const milk = dots(260, 0.014, new THREE.MeshStandardMaterial({ color: "#fff", roughness: 0.9 })); milk.mesh.renderOrder = 2; g.add(milk.mesh);
  const bub = dots(42, 0.062, glass("#ffffff", 2.4)); bub.mesh.renderOrder = 4; bub.mesh.castShadow = false; g.add(bub.mesh);
  const R = rng(31 + Math.round(x * 10)), MS = Array.from({ length: 260 }, () => [R(), R() * 6.283, R(), R()]), BS = Array.from({ length: 42 }, (_, i) => [i / 42, R() - 0.5, R() - 0.5, 0.55 + R() * 0.6, R() * 6.28]), LV = 1.15;
  return { g, F, pose(time, cloud, on, since) { // cloud 0..1, on 0..1 bubbling, since = seconds since the first bubble
    F.fill(LV, COL.copy(CLEAR).lerp(MILK, clamp(cloud * 1.6)), 0.36 + 0.6 * Math.pow(cloud, 0.8));
    MS.forEach((a, k) => { const y = 0.1 + 0.98 * ((a[2] + 0.05 * Math.sin(time * 0.7 + a[1] * 5)) % 1), r = F.radius(y) * 0.88 * Math.sqrt(a[0]), f = a[1] + time * 0.35 * (0.4 + a[3]); milk.set(k, V(Math.cos(f) * r, clamp(y) * 1.02, Math.sin(f) * r), clamp(cloud * 3.4 - a[3] * 1.6) * (0.6 + a[0])); }); milk.done();
    BS.forEach((b, k) => { const c = since * 0.62 + b[0], q = c % 1, alive = c >= 1 && on > b[0] * 0.8; const y = 0.24 + (LV - 0.29) * q, w = Math.min(1, q * 3); bub.set(k, V(-0.1 + (b[1] * 0.42 + 0.05 * Math.sin(q * 11 + b[4])) * w, y, (b[2] * 0.42 + 0.05 * Math.cos(q * 9 + b[4])) * w), alive ? b[3] * (0.7 + 0.5 * q) : 0); }); bub.done();
  } };
}
function tap(parent, x, y) { // brass tap between the balloon and the glass tube
  const brass = real("brass", "#c9973f", { metalness: 1, roughness: 0.3 }), g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g);
  mesh(cyl(0.085, 0.085, 0.34), brass, g); mesh(sphere(0.13), brass, g).scale.y = 0.85; const h = new THREE.Group(); h.position.z = 0.12; g.add(h);
  const a = mesh(cyl(0.045, 0.045, 0.14), brass, h, 0, 0, 0.04); a.rotation.x = Math.PI / 2; const l = mesh(new THREE.CapsuleGeometry(0.04, 0.34, 6, 14), std("#c5392f", { roughness: 0.4 }), h, 0, 0.12, 0.12); l.scale.z = 0.6; return h;
}

const N = 100, EXC = new THREE.Color("#ff7a1a"), AIR = new THREE.Color("#b9d4e2");
function bigBubble(parent, x, co2, seed) { // one bubble, greatly enlarged, with 100 particles
  const g = new THREE.Group(); g.position.x = x; parent.add(g); const s = mesh(sphere(1.75, 64, 48), glass("#dff4ff", 1.5), g); s.castShadow = false; s.renderOrder = 6;
  const D = dots(N, 0.115, new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.35, clearcoat: 0.6 })); D.mesh.castShadow = true; g.add(D.mesh); const R = rng(seed), L = [];
  for (let tries = 0; L.length < N && tries < 9000; tries++) { const p = V(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1).multiplyScalar(1.52); if (p.length() < 1.5 && L.every((a) => a.p.distanceTo(p) > 0.33)) L.push({ p, a: R() * 6.28, b: R() * 6.28 }); }
  const near = L.map((a, i) => i).filter((i) => L[i].p.z > 0.55).sort((a, b) => L[a].p.x * 7 % 1 - L[b].p.x * 7 % 1), hot = []; for (const i of near) if (hot.length < co2 && hot.every((j) => L[i].p.distanceTo(L[j].p) > 1.0)) hot.push(i);
  return { g, pose(t, glow) { L.forEach((a, i) => { const h = hot.includes(i); D.set(i, a.p.clone().add(V(Math.sin(t * 1.3 + a.a), Math.cos(t * 1.1 + a.b), Math.sin(t * 0.9 + a.b)).multiplyScalar(0.045)), h ? 1 + 0.45 * glow : 1, h ? COL.copy(AIR).lerp(EXC, glow) : AIR); }); D.done(); } };
}

function fizzy(scene) {
  const g = new THREE.Group(); scene.add(g); const X = -1.55;
  const P = [[0.02, 0.05], [0.4, 0], [0.6, 0.06], [0.64, 0.2], [0.62, 0.5], [0.64, 0.8], [0.64, 1.9], [0.6, 2.25], [0.42, 2.75], [0.24, 3.1], [0.2, 3.25], [0.2, 3.6]], B1 = vessel(new THREE.SplineCurve(v2(P)).getPoints(60).map((p) => [Math.max(0.02, p.x), p.y]).reduce((a, p) => (a.length && p[1] <= a[a.length - 1][1] ? a : a.concat([p])), []), { liquid: "#a9dcc8", opacity: 0.32, wall: 0.025 });
  noBase(B1).g.position.set(X, 0.02, 0); g.add(B1.g); B1.fill(2.55);
  const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const q = c.getContext("2d"); q.fillStyle = "#1c6fae"; q.fillRect(0, 0, 1024, 256); q.fillStyle = "#e9f6fb"; q.fillRect(0, 14, 1024, 8); q.fillRect(0, 234, 1024, 8); q.font = "bold 62px Arial"; q.textAlign = "center"; q.textBaseline = "middle"; for (const x of [256, 768]) q.fillText("FIZZY WATER", x, 128, 440);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const lab = mesh(new THREE.CylinderGeometry(0.672, 0.672, 0.95, 64, 1, true), new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.45, clearcoat: 0.3 }), g, X, 1.35, 0); lab.rotation.y = Math.PI / 2 + 0.25; lab.renderOrder = 7;
  mesh(new THREE.LatheGeometry(v2([[0.001, 3.4], [0.185, 3.4], [0.2, 3.6], [0.25, 3.72], [0.24, 3.75], [0.001, 3.75]]), 40), real("breatheRubber", "#b4552f", { roughness: 0.8 }), g, X, 0, 0);
  const L = limeFlask(g, 1.5);
  tube([V(X, 3.3, 0), V(X, 3.9, 0), V(X + 0.12, 4.22, 0), V(X + 0.75, 4.42, 0.05), V(0.3, 4.2, 0.08), V(1.15, 3.7, 0.04), V(1.39, 3.2, 0), V(1.4, 2.7, 0)], 0.085, real("breatheRubber", "#c98b62", { roughness: 0.6 }), g, 90);
  const cap = mesh(new THREE.LatheGeometry(v2([[0.001, 0.2], [0.2, 0.2], [0.225, 0.17], [0.23, 0], [0.2, 0], [0.2, 0.16], [0.001, 0.16]]), 40), std("#1c6fae", { roughness: 0.4, side: THREE.DoubleSide }), g, -0.15, 0, 1.25); cap.rotation.y = 0.4;
  const D = dots(90, 0.03, glass("#ffffff", 2.4)); D.mesh.renderOrder = 4; D.mesh.castShadow = false; g.add(D.mesh); const R = rng(5), S = Array.from({ length: 90 }, () => [R(), Math.sqrt(R()), R() * 6.28, 0.5 + R() * 0.8, 0.25 + R() * 0.25]);
  return { g, L, pose(t, cloud, since) { L.pose(t, cloud, 1, since); S.forEach((s, k) => { const y = 0.12 + 2.4 * ((s[0] + t * s[4]) % 1), r = B1.radius(y) * 0.9 * s[1]; D.set(k, V(X + Math.cos(s[2]) * r, y, Math.sin(s[2]) * r), s[3]); }); D.done(); } };
}

const FULL = 0.8;
export default {
  id: "lab-breathe", title: { en: "Is the air you breathe out different?", vi: "Khí em thở ra có khác không?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 9, en: "You blow air into a balloon. Is it the same as the air in the room?", vi: "Khí em thổi vào quả bóng có giống không khí trong phòng không?", caps: [[0.8, 9, "Is the air you breathe <b>out</b> different?"]],
      cam: [[0, [8.8, 3.6, 7.6], [0, 2.5, 1.3]], [9, [10.2, 3.4, 4.6], [0, 2.6, 1.7]]] },
    { name: "Set up", dur: 11, stack: true, en: "The limewater is the same in both flasks. Expired air is air you breathe out. A pump gives us room air.", vi: "Hai bình nước vôi trong (limewater) như nhau. Bóng đỏ: khí thở ra (expired air). Bóng xanh: không khí trong phòng, bơm bằng bơm tay.", caps: [[0.8, 5.2, "Two flasks of clear <b>limewater</b>."], [5.4, 11, "Red: <b class='hi'>expired air</b>."], [7.2, 11, "Blue: <b class='lo'>room air</b>."]],
      cam: [[0, [1.2, 2.0, 7.0], [0, 0.9, 0]], [3.6, [0.4, 2.0, 6.8], [0, 0.9, 0]], [6.6, [-0.6, 3.0, 12.8], [-0.1, 2.3, 0]], [11, [-1.4, 3.0, 12.6], [-0.1, 2.3, 0]]] },
    { name: "Bubble", dur: 14, stack: true, en: "We open the taps, and both gases bubble through. We use the same amount of each gas, so the test is fair.", vi: "Mở khóa: hai loại khí sủi bọt qua nước vôi trong. Lượng khí bằng nhau để so sánh công bằng.", caps: [[0.8, 6.3, "Same amount of air bubbles through both."], [6.4, 14, "Expired air: <b class='hi'>cloudy</b>."], [9.6, 14, "Room air: still <b class='lo'>clear</b>."]],
      cam: [[0, [-1.4, 3.0, 12.6], [-0.1, 2.3, 0]], [2.6, [-0.8, 2.9, 12.6], [-0.1, 2.3, 0]], [6, [0.3, 1.9, 7.0], [0, 0.9, 0]], [14, [-0.4, 1.8, 6.7], [0, 0.85, 0]]] },
    { name: "Why", dur: 13, stack: true, en: "This bubble is a model with 100 particles. The orange ones are carbon dioxide, the gas that turns limewater cloudy.", vi: "Phóng to một bọt khí (mô hình, 100 hạt). Hạt màu cam là carbon dioxide, chất làm đục nước vôi trong.", caps: [[0.8, 13, "<b class='hi'>Expired air</b>: 4% <b>carbon dioxide</b>."], [6.8, 13, "Room air: almost none."]],
      cam: [[0, [-1.4, 0.4, 7.6], [-2, -0.3, 0]], [4.6, [-2.4, 0.2, 7.8], [-2, -0.3, 0]], [7.6, [0.5, 0.3, 9.6], [0, -0.3, 0]], [13, [-0.5, 0.2, 9.4], [0, -0.3, 0]]] },
    { name: "Fizzy water", dur: 12, en: "The bubbles in fizzy water are carbon dioxide too, so they also turn limewater cloudy.", vi: "Bọt trong nước có ga cũng là carbon dioxide, nên nước vôi trong cũng bị đục.", caps: [[0.8, 12, "Fizzy water bubbles?"], [6.6, 12, "<b>Carbon dioxide</b> too!"]],
      cam: [[0, [-2.2, 2.8, 10.2], [-0.3, 1.95, 0]], [4.4, [-0.6, 2.8, 10.4], [0, 1.95, 0]], [8.4, [1.0, 2.6, 9.6], [0.1, 1.85, 0]], [12, [1.4, 2.6, 9.4], [0.1, 1.85, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "The same amount of gas went through both flasks. Which flask was given room air?", ans: "The flask that is still clear!", vi: "Cùng một lượng khí đã sủi qua hai bình. Bình nào nhận không khí trong phòng?", caps: [[0.6, 10, "Both flasks had bubbles."], [2.4, 10, "Which one got <b>room air</b>?"], [10.5, 14, "<b class='big'>The clear one!</b>"]],
      cam: [[0, [-0.8, 2.0, 7.2], [0, 0.85, 0]], [9.8, [0.6, 1.9, 6.8], [0, 0.85, 0]], [12.6, [-1.1, 1.8, 5.9], [-1.1, 0.95, 0]], [14, [-1.1, 1.8, 5.8], [-1.1, 0.95, 0]]] }
  ],
  async build(S) {
    const { scene } = S; await buildBody(scene); const bgA = studio(), bgB = studio("#4d6f80", "#2b4756", "#13212b"), bgW = studio("#2f7f9c", "#175168", "#08222f");
    const lab = new THREE.Group(); scene.add(lab); const top = bench(18, 7, "#7f5636"); scene.add(top);
    const FL = [limeFlask(lab, -1.35), limeFlask(lab, 1.35)], TP = [-1.45, 1.25].map((x) => tap(lab, x, 2.92)), BL = [balloon("#cf2f2a"), balloon("#1f73c4")]; BL.forEach((b, i) => { b.g.position.set([-1.45, 1.25][i], 3.02, 0); lab.add(b.g); });
    const mouth = balloon("#cf2f2a"); scene.add(mouth.g); mouth.g.rotation.x = Math.PI / 2 - 0.12; mouth.g.position.set(0, 3.1, 0.98);
    const big = new THREE.Group(); scene.add(big); const BB = [bigBubble(big, -2, 4, 11), bigBubble(big, 2, 0, 23)]; const FZ = fizzy(scene);
    return function frame(k, t, time) {
      const body = k === 0, table = k === 1 || k === 2 || k === 5; B.g.visible = body; mouth.g.visible = body; lab.visible = table; top.visible = table || k === 4; FZ.g.visible = k === 4; big.visible = k === 3;
      scene.background = body ? bgA : k === 3 ? bgW : bgB; const bal = k === 1 || k === 2; BL.forEach((b) => { b.g.visible = bal; }); TP.forEach((h) => { h.parent.visible = bal; });
      if (body) { const e = seg(t, 1.6, 6.8); poseBody({ r: 1 - e, d: 1 - e, skin: 1 }); mouth.set(lerp(0.3, 0.98, e)); }
      else if (k === 1) { FL.forEach((f) => f.pose(time, 0, 0, 0)); BL.forEach((b) => b.set(FULL)); TP.forEach((h) => { h.rotation.z = Math.PI / 2; }); }
      else if (k === 2) { const o = seg(t, 1.0, 2.0), e = lin(t, 1.8, 13.4), R = Math.cbrt(lerp(FULL ** 3, 0.3 ** 3, e)); TP.forEach((h) => { h.rotation.z = Math.PI / 2 * (1 - o); }); BL.forEach((b) => b.set(R)); FL[0].pose(time, seg(t, 4.2, 11), 1, Math.max(0, t - 1.4) + 0); FL[1].pose(time, 0.015 * seg(t, 5, 12), 1, Math.max(0, t - 1.4)); }
      else if (k === 3) { BB[0].pose(time, seg(t, 1.6, 3.2)); BB[1].pose(time, 0); }
      else if (k === 4) FZ.pose(time, seg(t, 4.0, 9.4), t + 0.6);
      else { FL[0].pose(time, 0.015, 0, 0); FL[1].pose(time, 1, 0, 0); }
    };
  }
};

// Film "Which materials let current flow?" - Science 7, topic 9.4 Conductors and insulators (conductors).
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, studio, dots, glass, bench, LOOKS } from "./core.js";
import { rbox, lathe, brassM, steelM, plastic, picture, cellBox, wire, room, electronM } from "./lab-emag.js";
import { lamp, flow } from "./ammeter.js";

LOOKS.condCopper = `float n = fbm(q * 6.), f = vn(vec3(q.x * 5., q.y * 70., q.z * 70.)); hgt = .001 * f; tint = mix(vec3(.72, .60, .56), vec3(1.1, 1.05, 1.), n * 1.2) * (.9 + .15 * f);`;
LOOKS.condFoil = `vec2 c = cells(q * 7.), d = cells(q * 17. + 4.); hgt = .035 * c.x + .013 * d.x; tint = vec3(.96 + .06 * vn(q * 9.));`;
LOOKS.condNail = `float l = vn(vec3(q.x * 9., q.y * 60., q.z * 60.)), n = fbm(q * 5.); hgt = .0012 * l; tint = vec3(.74 + .3 * n + .1 * l);`;

// ------------------------------------------------------------------ crocodile clip: its jaws meet at the origin, the wire leaves at x = -1.2
function croc(parent, color) {
  const g = new THREE.Group(); parent.add(g); const st = steelM("#c3c9cf"), jaw = new THREE.Shape(); jaw.moveTo(-0.62, 0.03); jaw.lineTo(-0.36, 0.012);
  for (let k = 0; k < 7; k++) { const x = -0.34 + k * 0.05; jaw.lineTo(x, 0.028); jaw.lineTo(x + 0.025, 0.002); } jaw.lineTo(0.03, 0.012); jaw.lineTo(0.035, 0.05); jaw.lineTo(-0.02, 0.085); jaw.lineTo(-0.38, 0.13); jaw.lineTo(-0.62, 0.12); jaw.lineTo(-0.62, 0.03);
  const jg = new THREE.ExtrudeGeometry(jaw, { depth: 0.13, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.012, bevelSegments: 2 }); jg.translate(0.55, 0, -0.065);
  const up = new THREE.Group(), lo = new THREE.Group(); up.position.x = lo.position.x = -0.55; g.add(up, lo); mesh(jg, st, up); const l = mesh(jg, st, lo); l.scale.y = -1; l.material = st.clone(); l.material.side = THREE.DoubleSide;
  const pin = mesh(cyl(0.028, 0.028, 0.21, 16), brassM(), g, -0.5, 0, 0); pin.rotation.x = Math.PI / 2; const sp = mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 24), st, g, -0.5, 0, 0.085); sp.castShadow = false;
  const boot = mesh(lathe([[0.03, -1.24], [0.075, -1.24], [0.08, -1.2], [0.075, -1.17], [0.08, -1.14], [0.075, -1.11], [0.085, -1.07], [0.115, -0.98], [0.165, -0.82], [0.172, -0.62], [0.16, -0.53], [0.145, -0.52], [0.14, -0.6]], 40), plastic(color), g); boot.rotation.z = -Math.PI / 2; boot.scale.z = 0.8;
  return { g, open(p) { up.rotation.z = 0.32 * p; lo.rotation.z = -0.32 * p; } };
}

// ------------------------------------------------------------------ test circuit with a gap
const C = {}, GX = 0.62, GY = 0.185, GZ = 1.05;
function buildTest(scene) {
  const g = C.g = new THREE.Group(); scene.add(g); C.box = cellBox(g, 1.35, -1.0); C.l = lamp(g, -1.55, -0.75); C.a = croc(g, "#24282d"); C.b = croc(g, "#c8322b");
  C.a.g.position.set(-GX, GY, GZ); C.b.g.position.set(GX, GY, GZ); C.b.g.rotation.y = Math.PI;
  const w1 = wire(g, "#24282d").path([C.box.minus, V(0.05, 0.12, -0.95), V(-0.4, 0.08, -0.6), V(-0.8, 0.22, -0.7), C.l.b]), w2 = wire(g, "#24282d").path([C.l.a, V(-2.35, 0.24, -0.68), V(-3.0, 0.07, 0.1), V(-2.75, 0.07, 0.95), V(-2.2, 0.14, GZ), V(-GX - 1.2, GY, GZ)]), w3 = wire(g, "#c8322b").path([V(GX + 1.2, GY, GZ), V(2.3, 0.14, GZ), V(3.2, 0.07, 0.8), V(3.45, 0.07, -0.1), V(3.0, 0.1, -0.9), C.box.plus]);
  C.gap = { curve: new THREE.CatmullRomCurve3([V(-0.62, 0.26, GZ + 0.06), V(-0.3, 0.27, GZ + 0.09), V(0.3, 0.27, GZ + 0.09), V(0.62, 0.26, GZ + 0.06)]) }; C.e = flow(g, [{ wire: w1 }, { wire: w2 }, { wire: C.gap }, { wire: w3 }], 0.34);
  const it = C.items = {}, add = (n) => { const o = it[n] = new THREE.Group(); g.add(o); return o; };
  { const m = mesh(lathe([[0, -0.86], [0.02, -0.83], [0.07, -0.66], [0.07, 0.74], [0.075, 0.77], [0.15, 0.8], [0.155, 0.83], [0.14, 0.86], [0, 0.865]], 36), real("condNail", "#a4abb2", { metalness: 0.95, roughness: 0.32 }), add("nail"), 0.13); m.rotation.z = Math.PI / 2; m.scale.setScalar(0.86); }
  { const p = [V(-0.8, 0, 0), V(-0.55, 0, 0), V(-0.42, 0.0, 0)]; for (let k = 0; k <= 72; k++) { const a = k / 72 * Math.PI * 2 * 5 - Math.PI / 2; p.push(V(-0.36 + 0.72 * k / 72, 0.1 + 0.1 * Math.sin(a), 0.1 * Math.cos(a))); } p.push(V(0.42, 0, 0), V(0.55, 0, 0), V(0.8, 0, 0)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, "centripetal"), 300, 0.03, 12), real("condCopper", "#e08a55", { metalness: 0.95, roughness: 0.3 }), add("copper")); }
  { const t = picture(256, 256, (c) => { c.fillStyle = "#f7f5ef"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#e2483d"; for (let k = -4; k < 8; k++) { c.beginPath(); c.moveTo(k * 64, 0); c.lineTo(k * 64 + 26, 0); c.lineTo(k * 64 + 154, 256); c.lineTo(k * 64 + 128, 256); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3);
    const pr = [[0.075, -1.05], [0.075, 0.2]]; for (let k = 0; k <= 14; k++) pr.push([k % 2 ? 0.088 : 0.07, 0.22 + k * 0.022]); pr.push([0.075, 0.55], [0.075, 1.0], [0.066, 1.0], [0.066, -1.05], [0.075, -1.05]); const m = mesh(lathe(pr, 36), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.35, clearcoat: 0.4, side: THREE.DoubleSide }), add("straw")); m.rotation.z = Math.PI / 2; }
  { const m = mesh(rbox(1.95, 0.24, 0.05, 0.12, 0.012), real("wood", "#e3bd86", { roughness: 0.75 }), add("stick")); m.rotation.x = -Math.PI / 2; }
  { const G = new THREE.PlaneGeometry(1.75, 0.42, 150, 40), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, (0.05 * Math.sin(x * 9 + 3 * Math.sin(y * 7)) + 0.03 * Math.sin(y * 24 + x * 13)) * smooth(0.88, 0.45, Math.abs(x)) + 0.012 * Math.sin(x * 47 + y * 31)); p.setY(i, y * lerp(0.42, 1, smooth(0.85, 0.35, Math.abs(x)))); } G.computeVertexNormals(); const m = mesh(G, real("condFoil", "#e3e7ea", { metalness: 1, roughness: 0.24, side: THREE.DoubleSide }), add("foil")); m.rotation.x = -Math.PI / 2 + 0.35; }
}
/** name: thing in the clips; p 0..1 = it comes down and is gripped; on 0..1 lamp and electrons */
function poseTest(name, p, on, phase) {
  for (const n in C.items) C.items[n].visible = n === name && p > 0.001; if (name) { const o = C.items[name]; o.position.set(0, GY + 3.6 * (1 - seg(p, 0, 0.7)), GZ); }
  const op = name ? seg(p, 0.05, 0.3) * (1 - seg(p, 0.72, 0.95)) : 0; C.a.open(op + (name && p > 0.9 ? 0.16 : 0)); C.b.open(op + (name && p > 0.9 ? 0.16 : 0)); C.l.set(0.55 * on); C.e.show(phase, on);
}

// ------------------------------------------------------------------ inside a metal and a plastic (a model)
const I = {}, LX = 5.6;
function buildInside(scene) {
  const g = I.g = new THREE.Group(); scene.add(g); const R = rng(31);
  const tube = (y, c) => { const m = mesh(rbox(LX + 0.5, 1.62, 1.5, 0.3, 0.12), glass(c, 0.75), g, 0, y, 0); m.castShadow = m.receiveShadow = false; m.renderOrder = 6; };
  tube(1.95, "#ffc79a"); tube(-0.05, "#dfe9ee");
  // metal: atoms in tidy rows; free electrons run between the rows
  const cu = new THREE.InstancedMesh(sphere(0.25, 28, 20), new THREE.MeshPhysicalMaterial({ color: "#d07a45", metalness: 0.35, roughness: 0.32, clearcoat: 0.5 }), 9 * 2 * 2), M = new THREE.Matrix4(); let n = 0; for (let x = 0; x < 9; x++) for (let y = 0; y < 2; y++) for (let z = 0; z < 2; z++) cu.setMatrixAt(n++, M.makeTranslation((x - 4) * 0.64, 1.95 + (y - 0.5) * 0.74, (z - 0.5) * 0.74)); cu.castShadow = true; cu.receiveShadow = true; g.add(cu);
  I.free = []; const lanes = [[0, 0.02], [0, 0.6], [-0.66, 0.35], [0.66, 0.35], [0.0, -0.45]]; for (let k = 0; k < 40; k++) { const l = lanes[k % 5]; I.free.push({ x: Math.floor(k / 5) / 8 * LX + (k % 5) * 0.14, y: l[0], z: l[1], a: R() * 6.28, s: 0.05 + 0.05 * R() }); }
  // plastic: long chains of atoms; every electron stays at its own atom
  const at = []; for (let c = 0; c < 3; c++) for (let k = 0; k < 13; k++) at.push(V((k - 6) * 0.43, -0.05 + (c - 1) * 0.46 + (k % 2 ? 0.1 : -0.1), [0.3, -0.25, 0.32][c] + 0.12 * Math.sin(k * 1.3 + c)));
  const ca = new THREE.InstancedMesh(sphere(0.165, 24, 18), new THREE.MeshPhysicalMaterial({ color: "#5d6872", roughness: 0.4, clearcoat: 0.4 }), at.length); at.forEach((p, k) => ca.setMatrixAt(k, M.makeTranslation(p.x, p.y, p.z))); ca.castShadow = ca.receiveShadow = true; g.add(ca);
  for (let c = 0; c < 3; c++) mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at.slice(c * 13, c * 13 + 13), false, "catmullrom", 0), 90, 0.05, 8), std("#aab4bc", { roughness: 0.4 }), g);
  I.bound = at.map((p) => ({ p, a: R() * 6.28, b: R() * 0.8 - 0.4, w: 1.6 + R() })); I.e = dots(40 + at.length, 0.078, electronM()); g.add(I.e.mesh);
}
function poseInside(t, run) { // run: how far the free electrons have moved
  const q = V(0, 0, 0); let n = 0; I.free.forEach((f) => { const x = (f.x + run) % LX, e = smooth(0, 0.25, x) * (1 - smooth(LX - 0.25, LX, x)); q.set(x - LX / 2, 1.95 + f.y + f.s * Math.sin(t * 2.3 + f.a + x * 3), f.z + f.s * Math.cos(t * 1.9 + f.a * 2)); I.e.set(n++, q, e); });
  I.bound.forEach((b) => { const a = b.a + t * b.w; q.set(b.p.x + 0.225 * Math.cos(a), b.p.y + 0.225 * Math.sin(a) * Math.cos(b.b), b.p.z + 0.225 * Math.sin(a) * Math.sin(b.b) + 0.06); I.e.set(n++, q, 0.72); }); I.e.done();
}

// ------------------------------------------------------------------ mains cable with its ends stripped
const K = {};
function buildCable(scene) {
  const g = K.g = new THREE.Group(); scene.add(g); const R = rng(8), tube = (p, n, r, m, s = 24) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), n, r, s), m, g);
  tube([V(-7, 0.46, -1.7), V(-4.5, 0.46, -1.0), V(-2.6, 0.46, -0.3), V(-0.95, 0.47, 0.02)], 90, 0.44, plastic("#e9ebec"), 40);
  const cap = mesh(new THREE.RingGeometry(0.3, 0.44, 48), plastic("#d7dadc"), g, -0.95, 0.47, 0.02); cap.rotation.y = Math.PI / 2 - 0.15; const fill = mesh(new THREE.CircleGeometry(0.31, 40), std("#b9bdc0", { roughness: 1 }), g, -0.965, 0.47, 0.02); fill.rotation.y = Math.PI / 2 - 0.15;
  const gy = picture(64, 128, (c) => { c.fillStyle = "#f0cf1d"; c.fillRect(0, 0, 64, 128); c.fillStyle = "#2f9a48"; c.fillRect(0, 0, 64, 42); }); gy.wrapS = gy.wrapT = THREE.RepeatWrapping;
  const cu = real("condCopper", "#e58c54", { metalness: 0.95, roughness: 0.27 }), cores = [["#7a4526", V(-0.95, 0.62, -0.1), V(0.5, 0.85, -0.5), V(1.45, 0.78, -0.72)], [gy, V(-0.95, 0.42, 0.17), V(0.5, 0.36, 0.2), V(1.6, 0.42, 0.2)], ["#1f62b8", V(-0.95, 0.33, -0.05), V(0.3, 0.2, 0.75), V(1.25, 0.24, 1.15)]];
  cores.forEach(([c, a, b, d]) => {
    const m = typeof c === "string" ? plastic(c) : new THREE.MeshPhysicalMaterial({ map: c, roughness: 0.36, clearcoat: 0.5 }); tube([a.clone().add(V(-0.2, 0, 0)), a, b, d], 60, 0.145, m); const dir = d.clone().sub(b).normalize(), side = V(-dir.z, 0, dir.x).normalize(), up = V(0, 1, 0).addScaledVector(dir, -dir.y).normalize();
    const pl = mesh(new THREE.RingGeometry(0.1, 0.145, 40), plastic(typeof c === "string" ? c : "#d8bb1c"), g, d.x, d.y, d.z); pl.lookAt(d.clone().add(dir));
    for (let k = 0; k < 26; k++) { const q = Math.sqrt((k + 0.4) / 26), f = k * 2.4, fr = 0.14 + 0.34 * Math.pow(R(), 1.5), L = 0.85 + 0.25 * R(), pts = []; for (let j = 0; j <= 9; j++) { const u = j / 9, tw = f + 2.6 * u, r = 0.092 * q + fr * q * Math.pow(u, 2.2); const p = d.clone().addScaledVector(dir, -0.05 + (L + 0.05) * u).addScaledVector(side, Math.cos(tw) * r).addScaledVector(up, Math.sin(tw) * r); p.y = Math.max(0.03, p.y); pts.push(p); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.0125, 6), cu, g); }
  });
}

const W = [0, 0.45, 0];
export default {
  id: "conductors", title: { en: "Which materials let current flow?", vi: "Vật liệu nào cho dòng điện chạy qua?" },
  scenes: [
    { name: "Question", dur: 8, en: "There is a gap in this circuit. Which materials will make the lamp light?", vi: "Giữa hai kẹp cá sấu là một chỗ hở, nên đèn chưa sáng. Kẹp vật nào vào thì đèn sáng?", caps: [[0.8, 8, "Which materials let <b>current</b> flow?"]],
      cam: [[0, [-1.2, 2.2, 4.8], [0, 0.35, 0.6]], [8, [0.6, 3.5, 7.4], W]] },
    { name: "Conductors", dur: 14.5, en: "An iron nail makes the lamp light, and so does a copper wire. Metals let current flow through them, so we call them conductors.", vi: "Đinh sắt rồi dây đồng: đèn đều sáng. Kim loại cho dòng điện chạy qua, đó là vật dẫn điện.", caps: [[0.8, 7.6, "<b>Iron nail</b>: the lamp lights."], [8.0, 14.5, "<b>Copper</b> wire: it lights too."], [11.4, 14.5, "All metals are <b>conductors</b>."]],
      cam: [[0, [0.6, 3.5, 7.4], W], [4.4, [0.3, 2.7, 5.9], [-0.2, 0.4, 0.2]], [8.2, [-0.2, 2.6, 5.7], [-0.3, 0.42, 0.2]], [14.5, [-0.8, 2.6, 5.7], [-0.4, 0.42, 0.2]]] },
    { name: "Insulators", dur: 13.5, en: "With a plastic straw or a wooden stick, the lamp stays off. Most non-metals are insulators: they do not let current flow.", vi: "Ống hút nhựa rồi que gỗ: đèn không sáng. Phần lớn phi kim là vật cách điện, không cho dòng điện chạy qua.", caps: [[0.8, 7.0, "<b class='lo'>Plastic</b> straw: the lamp stays off."], [7.4, 13.5, "<b class='lo'>Wood</b>: off again."], [10.2, 13.5, "These are <b class='lo'>insulators</b>."]],
      cam: [[0, [0.9, 2.8, 6.0], [-0.1, 0.42, 0.2]], [6.6, [0.2, 2.6, 5.6], [-0.2, 0.42, 0.25]], [13.5, [-0.7, 2.6, 5.7], [-0.3, 0.42, 0.2]]] },
    { name: "Inside", dur: 14, stack: true, en: "This model is magnified many times, and the blue dots are electrons. They can move freely through metal, but not through plastic.", vi: "Mô hình phóng to rất nhiều lần: chấm xanh là electron. Trong kim loại electron tự do chuyển động; trong nhựa thì không.", caps: [[0.8, 14, "Top, metal: electrons are <b class='hi'>free</b>."], [6.2, 14, "Bottom, plastic: <b class='lo'>not free</b>."]],
      cam: [[0, [-1.5, 2.6, 5.6], [-0.3, 1.75, 0]], [5.4, [-0.6, 2.4, 5.6], [0, 1.65, 0]], [8.4, [0.6, 1.7, 10.4], [0, 0.6, 0]], [14, [1.8, 1.8, 10.2], [0, 0.6, 0]]] },
    { name: "Cable", dur: 11, en: "The copper carries the current, and the plastic keeps you safe. Never touch a cable with a broken cover!", vi: "Dây điện trong nhà: đồng ở trong dẫn điện, vỏ nhựa ở ngoài giữ an toàn. Không bao giờ chạm vào dây bị hở vỏ!", caps: [[0.8, 11, "<b class='hi'>Copper</b> inside: a conductor."], [4.8, 11, "<b class='lo'>Plastic</b> outside: an insulator."]],
      cam: [[0, [3.4, 1.9, 4.0], [1.5, 0.45, 0.1]], [4.2, [2.7, 2.3, 4.5], [1.0, 0.4, 0.1]], [7.4, [1.0, 2.8, 5.6], [0, 0.4, 0]], [11, [0.4, 2.9, 5.8], [-0.1, 0.4, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Is aluminium foil a metal or a non-metal? Make your prediction before we test it.", ans: "Yes! Aluminium is a metal, so it conducts.", vi: "Lá nhôm là kim loại hay phi kim? Hãy đoán trước khi thử.", caps: [[0.6, 10, "Test: aluminium foil."], [2.2, 10, "Will the lamp <b>light</b>?"], [10.5, 14, "<b class='big'>Yes!</b> Aluminium is a metal."]],
      cam: [[0, [0.9, 3.2, 6.8], [0, 0.3, 0.1]], [10, [0.2, 2.9, 6.0], [0, 0.3, 0.2]], [10.01, [0.2, 3.0, 6.2], [-0.2, 0.32, 0.1]], [14, [-0.6, 2.9, 6.1], [-0.3, 0.32, 0.1]]] }
  ],
  async build(S) {
    const { scene } = S, bg = scene.background = room(), dark = studio("#33506a", "#16283a", "#07101a"), B = bench(18, 8); scene.add(B); buildTest(scene); buildInside(scene); buildCable(scene);
    const SP = 0.6, ran = (t, a, b) => SP * Math.max(0, Math.min(t, b) - a);   // electrons run only while the circuit is complete
    return function frame(k, t) {
      const ins = k === 3; C.g.visible = k < 3 || k === 5; I.g.visible = ins; K.g.visible = k === 4; B.visible = !ins; scene.background = ins ? dark : bg; S.key.intensity = k === 4 ? 2.6 : ins ? 2.4 : 1.9; S.hemi.intensity = ins ? 0.7 : 0.45; S.rim.intensity = 2; S.fill.intensity = 0.6;
      if (k === 0) poseTest(null, 0, 0, 0);
      else if (k === 1) { const first = t < 7.6, p = first ? Math.min(lin(t, 0.9, 3.6), 1 - lin(t, 6.0, 7.5)) : lin(t, 7.7, 10.2), on = first ? seg(t, 3.5, 3.8) * (1 - seg(t, 6.0, 6.2)) : seg(t, 10.1, 10.4); poseTest(first ? "nail" : "copper", p, on, ran(t, 3.5, 20)); }
      else if (k === 2) { const first = t < 6.9; poseTest(first ? "straw" : "stick", first ? Math.min(lin(t, 0.6, 3.2), 1 - lin(t, 5.5, 6.8)) : lin(t, 7.0, 9.4), 0, 0); }
      else if (ins) poseInside(t, 0.55 * t); else if (k === 5) { if (t < 10) poseTest("foil", 0.62, 0, 0); else poseTest("foil", 1, seg(t, 10.3, 10.7), ran(t, 10.3, 20)); }
    };
  }
};

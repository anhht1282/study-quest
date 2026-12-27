// Film "Zero pairs" - Mathematics 7, section 1.1 (counters): + and - counters cancel; balloons and sandbags.
import { THREE, V, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, backdrop, bench, LOOKS } from "./core.js";

LOOKS.ctFelt = `float n = vn(q * 90.), m = fbm(q * 5.); hgt = .006 * n; tint = vec3(.78 + .3 * n + .22 * m);`;
LOOKS.ctWicker = `float a = atan(q.z, q.x) * 14., y = q.y * 15., c = floor(y), s = sin(a + 3.1416 * mod(c, 2.)), f = abs(fract(y) - .5) * 2.; hgt = .03 * (1. - f * f) * (.55 + .45 * s); tint = mix(vec3(.38, .30, .24), vec3(1.12, 1.05, .95), (1. - f * f) * (.6 + .4 * s)) * (.85 + .3 * vn(q * 22.));`;
LOOKS.ctGrass = `float n = fbm(q * 1.2), f = vn(q * vec3(38., 6., 16.)); hgt = .05 * f; tint = mix(vec3(.62, .72, .5), vec3(1.15, 1.1, .85), n) * (.6 + .6 * f);`;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const FONT = "'Segoe UI', Arial, sans-serif", LP = (a) => a.map((p) => new THREE.Vector2(...p));
function label(text, h, color = "#1b1b1b", bg) {
  const w = 90 + text.length * 84, t = canvasTex(w, 200, (g) => { if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(2, 2, w - 4, 196, 36); g.fill(); } g.font = "700 150px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(text, w / 2, 108); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / 200, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}

// ------------------------------------------------------------------ enamelled metal counters on a felt tray, and a china dish for zero pairs
const DX = 4.05, DZ = 0.1, SP = 1.24;
function buildTable(scene) {
  const T = { g: new THREE.Group(), plus: [], minus: [] }, g = T.g; scene.add(g); g.add(bench(22, 14, "#7b5134"));
  const oak = real("wood", "#a8703f", { roughness: 0.4, clearcoat: 0.4, clearcoatRoughness: 0.3 }), W = 7.1, H = 3.9, cx = -0.85;
  mesh(new THREE.BoxGeometry(W, 0.08, H), real("ctFelt", "#2f5d50", { roughness: 1 }), g, cx, 0.05, 0);
  for (const s of [-1, 1]) { const a = cyl(0.13, 0.13, W + 0.26, 20); a.rotateZ(Math.PI / 2); mesh(a, oak, g, cx, 0.13, s * (H / 2 + 0.06)); const b = cyl(0.13, 0.13, H + 0.2, 20); b.rotateX(Math.PI / 2); mesh(b, oak, g, cx + s * (W / 2 + 0.06), 0.13, 0); for (const u of [-1, 1]) mesh(sphere(0.135, 20, 14), oak, g, cx + s * (W / 2 + 0.06), 0.13, u * (H / 2 + 0.06)); }
  const china = new THREE.MeshPhysicalMaterial({ color: "#f2f4f3", roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide }), blue = new THREE.MeshPhysicalMaterial({ color: "#2b66a8", roughness: 0.2, clearcoat: 1 });
  mesh(new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.01, 0.06], [0.5, 0.05], [0.8, 0.07], [1.05, 0.22], [1.2, 0.34], [1.24, 0.35], [1.22, 0.31], [1.0, 0.12], [0.7, 0.0], [0.01, 0.0]])).getPoints(70), 72), china, g, DX, 0.0, DZ); const r = mesh(new THREE.TorusGeometry(1.2, 0.022, 10, 80), blue, g, DX, 0.352, DZ); r.rotation.x = Math.PI / 2;
  const zero = label("0", 0.62, "#ffffff", "#2b66a8"); zero.rotation.x = -Math.PI / 2; zero.position.set(DX, 0.03, DZ + 1.62); g.add(zero);
  const disc = new THREE.LatheGeometry(LP([[0.001, 0], [0.5, 0], [0.545, 0.03], [0.555, 0.08], [0.545, 0.13], [0.5, 0.165], [0.455, 0.16], [0.43, 0.125], [0.001, 0.12]]), 64), bar = (a, b) => { const s = new THREE.Shape(), q = 0.05; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b); const e = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 3 }); e.rotateX(-Math.PI / 2); return e; };
  const gold = new THREE.MeshPhysicalMaterial({ color: "#f2b01e", metalness: 0.45, roughness: 0.3, clearcoat: 0.8 }), red = new THREE.MeshPhysicalMaterial({ color: "#c3211c", metalness: 0.15, roughness: 0.28, clearcoat: 0.9 }), ink = std("#3d2500", { roughness: 0.45 }), white = std("#fff7ee", { roughness: 0.35 }), h = bar(0.27, 0.07), v = bar(0.07, 0.27);
  for (let k = 0; k < 8; k++) for (const p of [1, 0]) { const o = new THREE.Group(); g.add(o); mesh(disc, p ? gold : red, o); mesh(h, p ? ink : white, o, 0, 0.12, 0); if (p) mesh(v, ink, o, 0, 0.121, 0); (p ? T.plus : T.minus).push(o); }
  T.dish = (k, up) => V(DX + 0.1 * Math.cos(k * 2.4) - 0.05, 0.1 + 0.36 * k + (up ? 0.18 : 0), DZ + 0.1 * Math.sin(k * 2.4));
  T.spot = (i, n, row) => V(-0.85 + (i - (n - 1) / 2) * SP, 0.1, row);
  T.put = (o, a, b = a, p = 0, hop = 0) => { o.visible = true; o.position.lerpVectors(a, b, p); o.position.y += hop * Math.sin(Math.PI * p); o.rotation.set(0, 0, 0); };
  T.hide = () => T.plus.concat(T.minus).forEach((o) => { o.visible = false; }); return T;
}

// ------------------------------------------------------------------ basket with balloons (+1) and sandbags (-1); one step = 0.66
const STEP = 0.66;
function buildSky(scene) {
  const K = { g: new THREE.Group(), bags: [], bal: [] }, g = K.g, R = rng(3); scene.add(g);
  const gg = new THREE.PlaneGeometry(60, 26, 90, 40); gg.rotateX(-Math.PI / 2); const p = gg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.18 * Math.sin(p.getX(i) * 0.5) * Math.cos(p.getZ(i) * 0.4)); gg.computeVertexNormals(); mesh(gg, real("ctGrass", "#6f9a3c", { roughness: 1 }), g, 0, -2.55, -6);
  // height post
  const post = mesh(cyl(0.16, 0.18, 5.4, 28), real("wood", "#c08a55", { roughness: 0.7 }), g, 2.35, -0.1, -0.1); post.castShadow = true; mesh(new THREE.LatheGeometry(LP([[0.001, 0.2], [0.1, 0.17], [0.16, 0.06], [0.16, 0], [0.22, -0.03], [0.2, -0.08]]).reverse(), 28), new THREE.MeshPhysicalMaterial({ color: "#c3211c", roughness: 0.3, clearcoat: 0.8 }), g, 2.35, 2.68, -0.1);
  for (let v = -1; v <= 3; v++) { const y = v * STEP, b = mesh(cyl(0.185, 0.19, v ? 0.05 : 0.09, 28), std(v ? "#2c2c2c" : "#c3211c"), g, 2.35, y, -0.1); b.castShadow = false; const n = label(String(v).replace("-", "−"), 0.52, v ? "#22303a" : "#ffffff", v ? "#f6f2e4" : "#c3211c"); n.position.set(3.0, y, 0.0); g.add(n); }
  const B = K.b = new THREE.Group(); g.add(B); const wick = real("ctWicker", "#c8965a", { roughness: 0.75, side: THREE.DoubleSide }), rope = std("#c9b183", { roughness: 0.9 });
  mesh(new THREE.LatheGeometry(LP([[0.001, -0.42], [0.42, -0.42], [0.47, -0.38], [0.53, 0], [0.57, 0.36], [0.52, 0.36], [0.47, 0], [0.4, -0.34], [0.001, -0.34]]), 64), wick, B); for (const [r, y] of [[0.56, 0.37], [0.475, -0.4]]) { const m = mesh(new THREE.TorusGeometry(r, 0.045, 12, 60), real("leather", "#7a4a27", { roughness: 0.6 }), B, 0, y, 0); m.rotation.x = Math.PI / 2; }
  const pt = mesh(new THREE.ConeGeometry(0.1, 0.42, 20), new THREE.MeshPhysicalMaterial({ color: "#f2b01e", metalness: 0.4, roughness: 0.3 }), B, 1.02, 0, 0); pt.rotation.z = -Math.PI / 2; const arm = cyl(0.025, 0.025, 0.4, 10); arm.rotateZ(Math.PI / 2); mesh(arm, std("#6b5a45"), B, 0.7, 0, 0);
  const line = (a, b, r, parent) => { const m = mesh(cyl(r, r, a.distanceTo(b), 8), rope, parent); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return m; };
  const knot = V(0, 0.95, 0); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.785; line(V(0.55 * Math.cos(a), 0.37, 0.55 * Math.sin(a)), knot, 0.014, B); }
  const btex = canvasTex(1024, 512, (c) => { c.fillStyle = "#f7b81c"; c.fillRect(0, 0, 1024, 512); c.font = "800 120px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#4a2c00"; c.fillText("+1", 512, 220); }), bm = new THREE.MeshPhysicalMaterial({ map: btex, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.3 });
  const bg = new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.03, -0.72], [0.09, -0.66], [0.26, -0.42], [0.43, -0.12], [0.51, 0.18], [0.46, 0.46], [0.27, 0.65], [0.001, 0.71]])).getPoints(50), 56); bg.rotateY(Math.PI);
  [[-0.68, 2.2, 0.12, 0.34], [0.0, 2.5, -0.25, 0.0], [0.68, 2.18, 0.14, -0.34]].forEach(([x, y, z, r]) => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.z = r; B.add(o); mesh(bg, bm, o); mesh(new THREE.ConeGeometry(0.07, 0.1, 16), bm, o, 0, -0.75, 0); K.bal.push(o); line(knot, V(x + 0.78 * Math.sin(r), y - 0.78 * Math.cos(r), z), 0.01, B); });
  const stex = canvasTex(1024, 512, (c) => { c.fillStyle = "#b3322a"; c.fillRect(0, 0, 1024, 512); for (let k = 0; k < 9000; k++) { c.fillStyle = k % 2 ? "rgba(0,0,0,.10)" : "rgba(255,220,190,.10)"; c.fillRect(R() * 1024, R() * 512, k % 4 < 2 ? 9 : 2, k % 4 < 2 ? 2 : 9); } c.font = "800 130px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff5e8"; c.fillText("−1", 512, 300); }), sm = std("#fff", { map: stex, roughness: 0.95 });
  const sg = new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.001, -0.33], [0.17, -0.32], [0.27, -0.22], [0.29, -0.05], [0.22, 0.12], [0.07, 0.22], [0.06, 0.26], [0.13, 0.35], [0.1, 0.36], [0.001, 0.3]])).getPoints(50), 40); sg.rotateY(Math.PI); const q = sg.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), y = q.getY(i), s = 1 + 0.035 * Math.sin(a * 9) * (y > 0 ? 1.6 : 0.4); q.setX(i, q.getX(i) * s); q.setZ(i, q.getZ(i) * s); } sg.computeVertexNormals();
  K.home = [V(-0.5, -0.62, 0.52), V(0.1, -0.68, 0.72), V(0.66, -0.62, 0.4)];
  K.home.forEach((h) => { const o = new THREE.Group(); g.add(o); mesh(sg, sm, o); const n = mesh(new THREE.TorusGeometry(0.075, 0.022, 8, 24), rope, o, 0, 0.24, 0); n.rotation.x = Math.PI / 2; const s = line(V(0, 0.24, 0), V(-h.x * 0.05, 0.72, -h.z * 0.1), 0.014, o); K.bags.push({ o, s }); });
  K.pose = (t, v, drop) => { // drop[i]: seconds since bag i was let go (0 = still hanging), from height v = 0
    const y = v * STEP + 0.03 * Math.sin(t * 1.3); B.position.set(0, y, 0); B.rotation.z = 0.02 * Math.sin(t * 0.9); K.bal.forEach((b, i) => { b.rotation.x = 0.04 * Math.sin(t * 1.1 + i * 2); });
    K.bags.forEach((b, i) => { const h = K.home[i], d = drop[i] || 0, fall = Math.min(3.2 * d * d, h.y + 2.2); b.s.visible = !d; b.o.position.set(h.x + (d ? (i - 1.4) * 0.35 * Math.min(1, d) : 0), d ? h.y - fall : h.y + y, h.z + (d ? 0.3 * Math.min(1, d) : 0)); b.o.rotation.z = d ? (i ? -0.12 : 0.2) * Math.min(1, d) : 0.03 * Math.sin(t * 1.4 + i); });
  };
  K.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#4f9bd8"); l.addColorStop(0.62, "#bfe0f2"); l.addColorStop(1, "#e8f3ee"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(9px)"; const r = rng(21); for (let k = 0; k < 6; k++) { const x = 60 + k * 175 + r() * 50, y = 60 + r() * 190; for (let j = 0; j < 13; j++) { c.fillStyle = "rgba(255,255,255," + (0.28 + 0.3 * r()) + ")"; c.beginPath(); c.ellipse(x + (r() - 0.5) * 130, y + (r() - 0.5) * 26, 20 + r() * 32, 12 + r() * 16, 0, 0, 7); c.fill(); } } c.filter = "blur(3px)"; [["#7fa3a0", 372, 26], ["#5f8d62", 408, 20]].forEach(([q, y, a], j) => { c.fillStyle = q; c.beginPath(); c.moveTo(0, 540); for (let x = 0; x <= 960; x += 20) c.lineTo(x, y - a * Math.sin(x * 0.007 + j * 2) - a * 0.5 * Math.sin(x * 0.017 + j)); c.lineTo(960, 540); c.fill(); }); });
  return K;
}

const TOP = [0.35, 7.6, 7.0], LOOK = [0.35, 0, 0.5];
export default {
  id: "counters", poster: 4, title: { en: "Zero pairs", vi: "Cặp số 0: quân + và quân −" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "We have two positive counters. How can we take away negative three, with no negative counters?", vi: "Có 2 quân +1. Làm sao bớt đi −3 khi không có quân − nào?", caps: [[0.8, 9, "<b>2 − −3 = ?</b>"], [3.6, 9, "No −1 counters to take away!"]],
      cam: [[0, [-2.2, 3.0, 6.4], [-0.7, 0, 0.2]], [5, [-0.9, 4.2, 4.8], [-0.8, 0, 0.35]], [9, [-0.7, 4.2, 4.6], [-0.8, 0, 0.35]]] },
    { name: "Zero pair", dur: 10, stack: true, en: "One positive counter and one negative counter add up to zero. Together they are a zero pair.", vi: "Một quân +1 và một quân −1 cộng lại bằng 0: gọi là một cặp số 0.", caps: [[0.8, 10, "1 + −1 = 0"], [4.4, 10, "a <b>zero pair</b>"]],
      cam: [[0, [-0.7, 4.6, 5.4], [-0.8, 0, 0.25]], [4, [-0.4, 4.6, 5.4], [-0.6, 0, 0.3]], [8, [1.9, 5.6, 6.6], [1.6, 0, 0.4]], [10, [2.0, 5.6, 6.5], [1.7, 0, 0.4]]] },
    { name: "Add a negative", dur: 13, stack: true, en: "Here are five positive and three negative counters. Each zero pair is worth nothing, so we take it out. How many are left?", vi: "5 quân +1 và 3 quân −1: mỗi cặp số 0 được lấy ra. Còn lại bao nhiêu?", caps: [[0.8, 13, "5 + −3"], [3.4, 13, "Take out the <b>zero pairs</b>."], [9.8, 13, "= <b>2</b>"]],
      cam: [[0, TOP, LOOK], [13, [0.7, 7.3, 6.8], LOOK]] },
    { name: "Subtract a negative", dur: 15, stack: true, en: "Three zero pairs do not change the value. Now we can take away three negatives. So subtracting negative three is the same as adding three.", vi: "Thêm 3 cặp số 0: giá trị không đổi. Giờ bớt được ba quân −1.", caps: [[0.8, 6.8, "Add 3 zero pairs: still <b>2</b>."], [6.8, 15, "Now take away <b>−3</b>."], [11.0, 15, "2 − −3 = 2 + 3 = <b>5</b>"]],
      cam: [[0, TOP, LOOK], [15, [0.0, 7.3, 6.8], LOOK]] },
    { name: "Balloons and sandbags", dur: 13, stack: true, en: "Each balloon pulls the basket up one step. Each sandbag pulls it down one step. Take away sandbags, and the basket goes up.", vi: "Mỗi quả bóng kéo lên 1 nấc (+1), mỗi túi cát kéo xuống 1 nấc (−1). Bỏ bớt túi cát thì giỏ đi lên.", caps: [[0.8, 4.6, "3 balloons, 3 sandbags: height 0"], [4.6, 13, "Take away 2 sandbags."], [8.8, 13, "0 − −2 = <b>2</b>"]],
      cam: [[0, [1.6, 1.2, 11.6], [0.9, 0.75, 0]], [4.4, [0.7, 1.0, 11.2], [0.9, 0.42, 0]], [9, [0.2, 1.9, 12.6], [0.9, 1.6, 0]], [13, [0.0, 1.9, 12.2], [0.9, 1.6, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "What are these counters worth? Make zero pairs first, then count what is left.", ans: "The answer is negative five.", vi: "Ghép các cặp số 0 rồi đếm quân còn lại.", caps: [[0.6, 10, "What is the <b>value</b> of these counters?"], [10.5, 14, "2 + −7 = <b class='big'>−5</b>"]],
      cam: [[0, [-0.2, 7.7, 7.2], [0.35, 0, 0.5]], [14, [0.6, 7.5, 7.0], [0.35, 0, 0.5]]] }
  ],
  async build(S) {
    const { scene } = S, T = buildTable(scene), K = buildSky(scene), bg = studio("#6a5a4c", "#352b25", "#17110e"), { plus: P, minus: N, put, spot, dish } = T, A = -0.85, B = 0.85;
    const pairOut = (i, a, b, t, t0, k, side = 0.62) => { // the pair closes up, then goes to the dish as pair k
      const j = seg(t, t0, t0 + 0.8), m = a.clone().lerp(b, 0.5), q = seg(t, t0 + 0.9, t0 + 2.3), u = m.clone().add(V(0, 0, -side)), v = m.clone().add(V(0, 0, side));
      if (q <= 0) { put(P[i], a, u, j); put(N[i], b, v, j); } else { put(P[i], u, dish(k, 0), q, 1.3); put(N[i], v, dish(k, 1), q, 1.6); }
    };
    return function frame(k, t, time) {
      const sky = k === 4; T.g.visible = !sky; K.g.visible = sky; scene.background = sky ? K.bg : bg;
      S.key.position.set(sky ? 5 : -3, sky ? 8 : 9, sky ? 8 : 4.5); S.key.intensity = sky ? 3.0 : 2.4; S.key.color.set("#fff3e2"); S.rim.intensity = sky ? 0.8 : 0.5; S.hemi.intensity = sky ? 1.0 : 0.55; S.fill.intensity = sky ? 0.5 : 0.7;
      if (sky) { K.pose(time, 2 * seg(t, 5.5, 8.6), [Math.max(0, t - 5.2), Math.max(0, t - 5.6), 0]); return; }
      T.hide(); P.concat(N).forEach((o) => o.scale.setScalar(1));
      if (k === 0) { put(P[0], spot(0, 2, 0)); put(P[1], spot(1, 2, 0)); }
      else if (k === 1) { const j = seg(t, 1.6, 3.0), q = seg(t, 5.0, 7.0), u = V(-1.38, 0.1, 0), v = V(-0.24, 0.1, 0); if (t < 5) { put(P[0], V(-1.9, 0.1, 0), u, j); put(N[0], V(0.3, 0.1, 0), v, j); } else { put(P[0], u, dish(0, 0), q, 0.8); put(N[0], v, dish(0, 1), q, 1.1); } }
      else if (k === 2) { for (let i = 0; i < 5; i++) { const a = spot(i, 5, A); if (i < 3) pairOut(i, a, spot(i, 5, B), t, 3.6 + (2 - i) * 1.7, 2 - i); else put(P[i], a); } }
      else if (k === 3) {
        for (let i = 0; i < 5; i++) { const a = spot(i, 5, A); if (i < 2) { put(P[i], a); continue; } const m = i - 2, q = seg(t, 1.6 + (2 - m) * 1.0, 3.2 + (2 - m) * 1.0), z = spot(i, 5, B); put(P[i], dish(m, 0), a, q, 1.4); put(N[i], dish(m, 1), z, q, 1.8); const w = seg(t, 7.4 + m * 0.7, 8.9 + m * 0.7); if (w > 0) { put(N[i], z, V(-2.2 + m * 1.35, 0.1, 5.2), w, 1.2); } }
      } else if (k === 5) { for (let i = 0; i < 7; i++) { const b = spot(i, 7, B).multiply(V(0.78, 1, 1)).add(V(-0.19, 0, 0)), a = b.clone().setZ(A); P[i].scale.setScalar(0.84); N[i].scale.setScalar(0.84); if (i < 2) pairOut(i, a, b, t, 10.1 + (1 - i) * 0.5, 1 - i); else put(N[i], b); } }
    };
  }
};

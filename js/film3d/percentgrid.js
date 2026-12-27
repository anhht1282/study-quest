// Film "Fractions, decimals and percentages" - Mathematics 7, section 10.1 (percentgrid): a tray of 100 seeds.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, backdrop, radial, bench, LOOKS } from "./core.js";
import { chip, dimLine } from "./m8-8-2.js";

LOOKS.pgSoil = `float n = fbm(q * 9.), m = vn(q * 34.), w = smoothstep(.80, .9, vn(q * 21. + 5.)); hgt = .05 * n + .03 * m; tint = mix(vec3(.42, .38, .36), vec3(1.25, 1.15, 1.05), n * .8 + m * .45); tint = mix(tint, vec3(3.4, 3.2, 3.), w * .7);`;
LOOKS.pgLeaf = `float n = fbm(q * 8.), v = vn(q * 40.); hgt = .003 * v; tint = mix(vec3(.72, .84, .6), vec3(1.18, 1.1, .9), n * 1.4);`;
const FONT = "'Segoe UI', Arial, sans-serif", LP = (a) => a.map((p) => new THREE.Vector2(...p)), C = 0.56, N = 10;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function plate(w, h, d, r, bev = 0.03) {
  const s = new THREE.Shape(), a = w / 2 - bev, b = h / 2 - bev; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 16 }); g.translate(0, 0, bev); return g;
}
// cells are filled block by block (2 by 2), so 36 cells make 9 whole blocks of 4
const ORDER = []; for (let b = 0; b < 25; b++) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) ORDER.push([(b % 5) * 2 + i, Math.floor(b / 5) * 2 + j]);
const cellPos = (c, r) => V((c - 4.5) * C, 0, (r - 4.5) * C), TOPY = 0.62;

function buildTray(scene, R, hq) {
  const T = { g: new THREE.Group() }, g = T.g; scene.add(g); g.add(bench(24, 14, "#8b6a4a")); const W = N * C, pl = new THREE.MeshPhysicalMaterial({ color: "#2b3033", roughness: 0.42, clearcoat: 0.35 });
  const soil = new THREE.PlaneGeometry(W, W, 160, 160); soil.rotateX(-Math.PI / 2); const p = soil.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / C, z = p.getZ(i) / C, u = Math.abs(((x % 1) + 1) % 1 - 0), v = Math.abs(((z % 1) + 1) % 1); const d = Math.min(u, 1 - u, v, 1 - v); p.setY(i, 0.05 * clamp(d * 4) + 0.012 * Math.sin(x * 21 + z * 13) * Math.sin(z * 27 - x * 8)); } soil.computeVertexNormals(); mesh(soil, real("pgSoil", "#5a4030", { roughness: 1 }), g, 0, TOPY - 0.13, 0);
  for (let k = 0; k <= N; k++) { const e = k === 0 || k === N, q = (k - N / 2) * C; const a = mesh(new THREE.BoxGeometry(W + 0.06, e ? 0.62 : 0.16, e ? 0.09 : 0.05), pl, g, 0, e ? TOPY - 0.3 : TOPY - 0.08, q); const b = mesh(new THREE.BoxGeometry(e ? 0.09 : 0.05, e ? 0.62 : 0.16, W + 0.06), pl, g, q, e ? TOPY - 0.3 : TOPY - 0.08, 0); a.receiveShadow = b.receiveShadow = true; }
  const rimS = W + 0.24, rc = cyl(0.065, 0.065, rimS, 16); for (const s of [-1, 1]) { let m = mesh(rc, pl, g, 0, TOPY, s * rimS / 2); m.rotation.z = Math.PI / 2; m = mesh(rc, pl, g, s * rimS / 2, TOPY, 0); m.rotation.x = Math.PI / 2; for (const u of [-1, 1]) mesh(sphere(0.066, 16, 12), pl, g, s * rimS / 2, TOPY, u * rimS / 2); }
  T.seeds = new THREE.InstancedMesh(sphere(0.062, 14, 10), std("#e2c48c", { roughness: 0.6 }), 100); T.seeds.castShadow = true; g.add(T.seeds);
  const leafG = sphere(1, hq ? 14 : 10, hq ? 10 : 7), lp = leafG.attributes.position; for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i), z = lp.getZ(i), w = 1 - 0.28 * x; lp.setXYZ(i, 0.115 * (x + 1), 0.014 * y + 0.05 * (x + 1) * (x + 1) * 0.35 - 0.06 * z * z * w * 0.3, 0.092 * z * w); } leafG.computeVertexNormals();
  T.leaf = new THREE.InstancedMesh(leafG, real("pgLeaf", "#5fae34", { roughness: 0.42, clearcoat: 0.25, side: THREE.DoubleSide }), 400); T.stem = new THREE.InstancedMesh(cyl(0.016, 0.022, 1, 10), std("#a9cc6e", { roughness: 0.5 }), 100); T.stem.geometry.translate(0, 0.5, 0); for (const m of [T.leaf, T.stem]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); } T.seeds.frustumCulled = false;
  T.r = []; for (let k = 0; k < 100; k++) T.r.push([R() * 6.28, R(), R(), R()]);
  // yellow string: 2 by 2 blocks
  const st = std("#ffd23c", { roughness: 0.7, emissive: "#b98200", emissiveIntensity: 0.35 }), sg = cyl(0.026, 0.026, W + 0.24, 10); T.str = []; for (let k = 1; k < 5; k++) for (const h of [1, 0]) { const o = mesh(sg, st, g, h ? 0 : (k * 2 - 5) * C, TOPY + 0.05, h ? (k * 2 - 5) * C : 0); if (h) o.rotation.z = Math.PI / 2; else o.rotation.x = Math.PI / 2; T.str.push([o, h, k]); }
  // clay pots behind
  const pot = new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.01, 0], [0.52, 0], [0.55, 0.05], [0.72, 1.0], [0.72, 1.02]])).getPoints(20).concat(LP([[0.84, 1.03], [0.86, 1.08], [0.88, 1.36], [0.85, 1.4], [0.78, 1.39], [0.76, 1.2], [0.01, 1.2]])), 60), clay = real("clay", "#b4633d", { roughness: 0.9, side: THREE.DoubleSide }), soilM = real("pgSoil", "#5a4030", { roughness: 1 });
  for (const [x, z, s] of [[-4.6, -2.6, 1.1], [4.5, -2.9, 1.25], [-4.9, -0.4, 0.85]]) { const o = new THREE.Group(); o.position.set(x, 0, z); o.scale.setScalar(s); g.add(o); mesh(pot, clay, o); const d = mesh(sphere(0.76, 30, 14), soilM, o, 0, 1.2, 0); d.scale.y = 0.12; for (let k = 0; k < 9; k++) { const a = k * 2.4, l = mesh(leafG, T.leaf.material, o, 0.1 * Math.cos(a), 1.35 + k * 0.07, 0.1 * Math.sin(a)); l.scale.setScalar(3.4 - k * 0.18); l.rotation.set(0, -a, 0.35 + k * 0.05, "YXZ"); } mesh(cyl(0.03, 0.04, 0.8, 10), std("#8fb45c"), o, 0, 1.6, 0); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, "YXZ"), P = V(0, 0, 0);
  T.grow = (f, t) => { // f(k) = growth 0..1 of the k-th cell in ORDER
    for (let k = 0; k < 100; k++) {
      const [c, r] = ORDER[k], w = cellPos(c, r), a = T.r[k], q = f(k), h = (0.2 + 0.09 * a[1]) * q; M.compose(P.set(w.x + 0.03 * Math.cos(a[0]), TOPY - 0.06, w.z + 0.03 * Math.sin(a[0])), Q.setFromEuler(E.set(0, a[0], 0)), V(1.25, 0.8, 0.85).multiplyScalar(Math.max(0.001, 1 - q * 1.6))); T.seeds.setMatrixAt(k, M);
      const s = Math.max(0.001, q), sw = 0.03 * Math.sin(t * 1.2 + a[0] + w.x); M.compose(P.set(w.x, TOPY - 0.1, w.z), Q.setFromEuler(E.set(sw, 0, sw)), V(s, Math.max(0.001, h + 0.02), s)); T.stem.setMatrixAt(k, M);
      for (let j = 0; j < 4; j++) { const big = j < 2, open = clamp((q - 0.35) / 0.65), sz = s * (big ? 1.32 + 0.14 * a[2] : 0.8) * (0.35 + 0.65 * open); M.compose(P.set(w.x + sw * h, TOPY - 0.09 + h + (big ? 0 : 0.045 * q), w.z), Q.setFromEuler(E.set(0, a[0] + j * Math.PI + (big ? 0 : 1.57), lerp(1.35, big ? 0.16 : 0.62, open) + sw)), V(sz, sz, sz)); T.leaf.setMatrixAt(k * 4 + j, M); }
    }
    for (const m of [T.seeds, T.leaf, T.stem]) m.instanceMatrix.needsUpdate = true;
  };
  T.string = (p) => T.str.forEach(([o, h, k]) => { const q = clamp(p * 1.6 - k * 0.12); o.visible = q > 0.01; o.scale.y = Math.max(0.01, q); }); return T;
}

const HOURS = 15, PCT = 80, PER = HOURS / 5, PART = HOURS * PCT / 100;   // a full battery lasts 15 hours: 5 blocks of 3 hours; 80% = 4 blocks = 12 hours
// ------------------------------------------------------------------ phone on a wooden stand: five battery blocks, four of them full
function buildPhone(scene) {
  const K = { g: new THREE.Group() }, g = K.g; scene.add(g); g.add(bench(24, 10, "#7a5238")); const F = new THREE.Group(); F.position.set(0, 0.42, 0); F.rotation.x = -0.2; g.add(F);
  mesh(plate(2.36, 4.7, 0.26, 0.36, 0.06), new THREE.MeshPhysicalMaterial({ color: "#59636c", metalness: 0.85, roughness: 0.28 }), F, 0, 2.35, 0); mesh(plate(2.26, 4.6, 0.04, 0.32, 0.012), new THREE.MeshPhysicalMaterial({ color: "#050607", roughness: 0.08, clearcoat: 1 }), F, 0, 2.35, 0.235);
  for (const [y, h] of [[3.3, 0.5], [2.65, 0.32]]) mesh(plate(0.05, h, 0.09, 0.012, 0.01), std("#6c767e", { metalness: 0.9, roughness: 0.3 }), F, 1.19, y, 0.08);
  const cv = document.createElement("canvas"); cv.width = 720; cv.height = 1500; const c = cv.getContext("2d"), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; let last = -1;
  const s = new THREE.Shape(), a = 1.05, b = 2.19, r = 0.27; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const sg = new THREE.ShapeGeometry(s, 16), uv = sg.attributes.uv, sp = sg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, sp.getX(i) / (2 * a) + 0.5, sp.getY(i) / (2 * b) + 0.5);
  const sc = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); sc.position.set(0, 2.35, 0.28); F.add(sc); const sh = mesh(sg, new THREE.MeshPhysicalMaterial({ color: "#fff", transparent: true, opacity: 0.05, roughness: 0.04, clearcoat: 1, depthWrite: false }), F, 0, 2.35, 0.285); sh.castShadow = false;
  mesh(plate(0.62, 0.16, 0.02, 0.07, 0.006), std("#000", { roughness: 0.2 }), F, 0, 4.32, 0.285);
  K.draw = (v, named = 0) => { const key = v + 10000 * named; if (key === last) return; last = key; const l = c.createLinearGradient(0, 0, 720, 1500); l.addColorStop(0, "#17345c"); l.addColorStop(0.55, "#23264f"); l.addColorStop(1, "#0f1830"); c.fillStyle = l; c.fillRect(0, 0, 720, 1500);
    c.fillStyle = "#e9f1ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 200px " + FONT; c.fillText(Math.round(v) + "%", 366, 290); c.lineWidth = 16; c.strokeStyle = "#e9f1ff"; c.beginPath(); c.roundRect(190, 470, 340, 880, 56); c.stroke(); c.beginPath(); c.roundRect(290, 420, 140, 44, 18); c.fill();
    for (let k = 0; k < 5; k++) { const y = 1314 - k * 168, f = clamp((v - k * 20) / 20); c.fillStyle = "rgba(255,255,255,.10)"; c.beginPath(); c.roundRect(220, y - 146, 280, 146, 22); c.fill(); if (f > 0) { const g2 = c.createLinearGradient(220, 0, 500, 0); g2.addColorStop(0, "#39d06a"); g2.addColorStop(1, "#8df05e"); c.fillStyle = g2; c.beginPath(); c.roundRect(220, y - 146 * f, 280, 146 * f, Math.min(22, 60 * f)); c.fill(); } if (k < named) { c.fillStyle = f > 0 ? "#0b2a16" : "#e9f1ff"; c.font = "800 104px " + FONT; c.fillText(PER + " h", 360, y - 68); } } tx.needsUpdate = true; };
  const w = real("wood", "#a9713f", { roughness: 0.45, clearcoat: 0.3 }); mesh(plate(3.0, 0.42, 1.5, 0.12, 0.05), w, g, 0, 0.21, -0.75); mesh(plate(3.0, 0.26, 0.26, 0.1, 0.04), w, g, 0, 0.5, 0.42); const bk = mesh(plate(2.0, 2.6, 0.2, 0.2, 0.05), w, g, 0, 1.6, -0.5); bk.rotation.x = -0.2;
  // lengths beside the phone, measured on the picture of the battery: y of the bottom of block 0 and of the top of a block
  F.updateMatrixWorld(true); const at = (x, py) => F.localToWorld(V(x, 2.35 + (0.5 - py / 1500) * 2 * b, 0.3)), low = 1314, high = (n) => 1314 - (n - 1) * 168 - 146, full = (PCT / 100) * 5; K.dim = [[-1.62, high(5), HOURS, "#1f6fb5"], [1.62, high(full), PART, "#9c4a00"]].map(([x, h, n, col]) => ({ l: dimLine(g, col === "#9c4a00" ? "#ff9a2e" : "#59b0ff", 0.035), a: at(x, low), b: at(x, h), c: chip(g, n + " hours", { h: 0.1, bg: col }), m: at(x * 1.75, (low + h) / 2) }));
  return K;
}

const TOP = [0.0, 9.4, 6.4], LK = [0, 0.4, 0.42], fr = (x) => `<span style='font-size:1.4em;line-height:.8'>${x}</span>`, F36 = fr("³⁶⁄₁₀₀");
export default {
  id: "percentgrid", title: { en: "Fractions, decimals and percentages", vi: "Phân số, số thập phân và phần trăm" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "This tray holds 100 seeds. What percentage of them will grow?", vi: "Khay có 100 hạt giống. Bao nhiêu phần trăm sẽ nảy mầm?", caps: [[0.8, 9, "There are 100 seeds."], [3.6, 9, "What <b>percentage</b> will grow?"]],
      cam: [[0, [-3.4, 3.4, 8.4], [0, 0.5, 0]], [5, [-1.4, 6.0, 8.0], [0, 0.4, 0.5]], [9, [-0.7, 6.2, 7.6], [0, 0.4, 0.55]]] },
    { name: "One in 100", dur: 11, stack: true, en: "Per cent means “out of 100”. So 1 plant in 100 squares is 1 per cent.", vi: "Phần trăm nghĩa là “trên 100”: 1 cây trong 100 ô là 1%.", caps: [[0.8, 11, "1 out of 100"], [4.4, 11, `= ${fr("¹⁄₁₀₀")} = <b>1%</b>`]],
      cam: [[0, [-3.4, 2.7, 1.0], [-2.3, 0.6, -2.4]], [4.6, [-2.9, 2.2, 0.3], [-2.3, 0.45, -2.3]], [8.4, TOP, LK], [11, TOP, LK]] },
    { name: "Grow", dur: 14, stack: true, en: "36 of the 100 seeds grow. You can write this as a percentage, a fraction or a decimal.", vi: "36 trong 100 hạt nảy mầm. Viết được bằng ba cách: phần trăm, phân số, số thập phân.", caps: [[0.8, 14, "36 out of 100 grow."], [8.2, 14, `<b>36%</b> = ${F36} = <b class='hi'>0.36</b>`]],
      cam: [[0, TOP, LK], [14, [0.9, 9.0, 6.8], LK]] },
    { name: "Simplest form", dur: 13, stack: true, en: "Divide the top and bottom by 4. Make groups of 4 squares: there are 25 groups, and 9 are green.", vi: "Chia tử và mẫu cho 4: mỗi nhóm có 4 ô, có 25 nhóm và 9 nhóm xanh.", caps: [[0.8, 13, "Make groups of 4."], [5.0, 13, `${F36} = <b>${fr("⁹⁄₂₅")}</b>`]],
      cam: [[0, [0.9, 9.0, 6.8], LK], [13, [-0.8, 9.2, 6.4], LK]] },
    { name: "Phone battery", dur: 18, stack: true, flow: true, en: "The battery is 80 per cent full: 4 of its 5 bars. In this example, a full battery lasts 15 hours, so each bar gives 3 hours. Fractions and decimals give the same answer.", vi: "Pin 80%: 4 trong 5 vạch đầy. Pin đầy dùng được 15 giờ (số liệu ví dụ), nên mỗi vạch là 3 giờ. Tính 80% của 15 bằng phân số hoặc bằng số thập phân.", caps: [[0.8, 5.0, `Battery: 80% = <b class='hi'>0.8</b> = <b>${fr("⁴⁄₅")}</b>`], [5.2, 9.6, "A full battery lasts <b class='lo'>15 hours</b>."], [9.8, 12.8, "What is <b>80% of 15 hours</b>?"], [13.0, 18, `${fr("⁴⁄₅")} × 15 = <b>12 hours</b>`], [14.8, 18, "<b class='hi'>0.8</b> × 15 = <b>12 hours</b>"]],
      cam: [[0, [-3.6, 3.6, 10.6], [0, 2.4, 0]], [5, [-1.2, 3.2, 9.9], [0, 2.2, 0]], [18, [1.0, 3.1, 9.9], [0, 2.2, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "What percentage is 0.07? How many squares out of 100 is that?", ans: "It’s 7 per cent! Only 7 squares.", vi: "0.07 là mấy phần trăm? Nghĩ xem mấy ô trong 100 ô.", caps: [[0.6, 10, "<b>0.07</b> of the seeds grow."], [2.4, 10, "Is it 7% or 70%?"], [10.5, 14, `0.07 = ${fr("⁷⁄₁₀₀")} = <b class='big'>7%</b>`]],
      cam: [[0, [-0.9, 9.2, 6.6], LK], [10, TOP, LK], [14, [0.3, 8.8, 6.0], [0, 0.4, 0.25]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S, R = rng(29), T = buildTray(scene, R, S.hq), K = buildPhone(scene), dark = studio("#4a5f78", "#253242", "#0e151d");
    const green = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#dfeedd"); l.addColorStop(0.6, "#a9c99a"); l.addColorStop(1, "#6e8f62"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; const q = rng(4); for (let k = 0; k < 46; k++) { c.fillStyle = ["rgba(74,128,58,.35)", "rgba(240,250,220,.4)", "rgba(120,170,80,.35)"][k % 3]; c.beginPath(); c.arc(q() * 960, q() * 540, 20 + q() * 55, 0, 7); c.fill(); } });
    return function frame(k, t, time) {
      const ph = k === 4; T.g.visible = !ph; K.g.visible = ph; scene.background = ph ? dark : green; S.key.position.set(ph ? 5 : -4.5, 9, ph ? 8 : 4.5); S.key.intensity = ph ? 2.2 : 3.0; S.hemi.intensity = ph ? 0.45 : 0.9; S.rim.intensity = ph ? 1.8 : 0.9; S.fill.intensity = 0.6;
      if (ph) { K.draw(PCT, t < 7.0 ? 0 : Math.min(5, 1 + Math.floor((t - 7.0) / 0.4))); K.dim.forEach((q, i) => { const s = i ? 13.0 : 5.4; q.l.set(q.a, q.b, seg(t, s, s + 1.4)); q.c.at(cam, q.m, seg(t, s + 0.8, s + 1.4)); }); return; }
      T.string(k === 3 ? seg(t, 1.4, 4.2) : 0);
      T.grow(k === 0 ? () => 0 : k === 1 ? (n) => n === 0 ? seg(t, 0.8, 3.8) : 0 : k === 2 ? (n) => n === 0 ? 1 : n < 36 ? seg(t, 0.6 + n * 0.14, 2.8 + n * 0.14) : 0 : k === 3 ? (n) => n < 36 ? 1 : 0 : (n) => n < 7 ? seg(t, 10.0 + n * 0.12, 12.0 + n * 0.12) : 0, time);
    };
  }
};

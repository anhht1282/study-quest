// Film "Can a small sack lift a big one?" - Science 8, topic 3.4 Turning forces.
import { THREE, V, clamp, lerp, seg, smooth, rng, real, LOOKS, mesh, sphere, cyl, std, UP, backdrop, bench, label } from "./core.js";

LOOKS["s34-sack"] = `float a = vn(vec3(q.x * 9., q.y * 90., q.z * 9.)), b = vn(vec3(atan(q.z, q.x) * 45., q.y * 3., 2.)), n = fbm(q * 3.); hgt = .007 * a + .007 * b + .012 * n; tint = (.62 + .28 * a + .26 * b) * mix(vec3(.82, .76, .68), vec3(1.1, 1.06, 1.), n * 1.2);`;
LOOKS["s34-rings"] = `float r = length(q.xy) * 1. + .03 * fbm(q * 5.), s = .5 + .5 * sin(r * 105.), e = smoothstep(.40, .46, r); float ck = smoothstep(.94, 1., sin(atan(q.y, q.x) * 3. + .6)) * smoothstep(.05, .3, r); hgt = .004 * s; tint = mix(mix(vec3(.80, .62, .44), vec3(1.08), .4 + .6 * s), vec3(.42, .33, .27), max(e, .7 * ck));`;
LOOKS["s34-bark"] = `float n = fbm(vec3(atan(q.y, q.x) * 7., q.z * 1.6, 3.)), f = vn(q * 34.); hgt = .07 * n + .006 * f; tint = mix(vec3(.45, .40, .36), vec3(1.15, 1.08, 1.), n * 1.5) * (.85 + .25 * f);`;
LOOKS["s34-concrete"] = `float n = fbm(q * 4.), f = vn(q * 50.); hgt = .004 * f + .004 * n; tint = vec3(.78 + .3 * n + .1 * f);`;

// ---- shared by other films: a force arrow whose length can change, a card that faces the camera
/** arrow along a direction; .set(position, direction, length). r = thickness */
export function forceArrow(color, r = 0.05) {
  const g = new THREE.Group(), m = std(color, { emissive: color, emissiveIntensity: 0.5, roughness: 0.4 }), a = mesh(cyl(r, r, 1, 20), m, g), b = mesh(cyl(0, r * 2.7, r * 5, 28), m, g); a.castShadow = b.castShadow = false; g.visible = false;
  return { g, set(p, dir, L) { g.visible = L > r * 0.6; if (!g.visible) return; const h = Math.min(r * 5, L * 0.6); b.scale.setScalar(h / (r * 5)); b.position.y = L - h / 2; a.scale.y = Math.max(0.001, L - h); a.position.y = (L - h) / 2; g.position.copy(p); g.quaternion.setFromUnitVectors(UP, dir); }, hide() { g.visible = false; } };
}
/** text card that always faces the camera; .at(position, 0..1) */
export function card(S, text, w, h, o) {
  const m = label(text, { w, h, ...o }); m.material.emissive.set("#ffffff"); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = 0.35; m.renderOrder = 20; m.receiveShadow = false; S.scene.add(m); m.visible = false;
  return { m, at(p, k = 1) { m.visible = k > 0.01; m.position.copy(p); m.quaternion.copy(S.camera.quaternion); m.scale.setScalar(Math.max(0.01, k)); }, hide() { m.visible = false; } };
}
/** many straight bars between pairs of points */
export function bars(list, r, mat, parent, n = 8) {
  const I = new THREE.InstancedMesh(cyl(1, 1, 1, n), mat, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(); I.castShadow = I.receiveShadow = true;
  list.forEach(([a, b, k], i) => { const d = b.clone().sub(a), L = d.length(), R = k || r; q.setFromUnitVectors(UP, d.divideScalar(L)); m.compose(a.clone().add(b).multiplyScalar(0.5), q, V(R, L, R)); I.setMatrixAt(i, m); }); I.computeBoundingSphere(); parent.add(I); return I;
}

const M = 2.4, PY = 0.96, TH = 0.13, A = 0.27;   // units per metre, height of the pivot, thickness of the plank, biggest tilt
const LEN = 0.003;                             // arrow length per newton: 400 N = 1.2, 200 N = 0.6
const RED = "#ff4b3e", BLUE = "#4db5ff", ORANGE = "#ffa62b";

const PROF = [[0.30, 0], [0.47, 0.05], [0.54, 0.22], [0.55, 0.45], [0.51, 0.72], [0.40, 0.95], [0.22, 1.10], [0.12, 1.18], [0.15, 1.24], [0.25, 1.34], [0.31, 1.46]];
export function sackGeo(seed) {
  const C = new THREE.CatmullRomCurve3(PROF.map((p) => V(p[0], p[1], 0))), N = 72, K = 60, pos = [], idx = [], R = rng(seed), ph = [R() * 6, R() * 6, R() * 6, R() * 6];
  for (let k = 0; k <= K; k++) { const p = C.getPoint(k / K); for (let i = 0; i <= N; i++) {
    const a = i / N * Math.PI * 2, neck = smooth(0.72, 1.15, p.y), lump = (1 - neck) * smooth(0, 0.15, p.y) * (0.028 * Math.sin(a * 5 + p.y * 9 + ph[0]) + 0.024 * Math.sin(a * 7 - p.y * 13 + ph[1]) + 0.02 * Math.sin(a * 3 + p.y * 6 + ph[2]));
    const fold = neck * 0.13 * p.x * Math.sin(a * 13 + ph[3]) + 0.02 * neck * Math.sin(a * 4), sq = 1 + 0.07 * (1 - neck) * Math.cos(a * 4 + Math.PI), r = (p.x + lump + fold) * sq;
    pos.push(Math.cos(a) * r, p.y + (k === K ? 0.04 * Math.sin(a * 6 + ph[1]) : 0), Math.sin(a) * r * lerp(0.82, 1, neck)); } }
  for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) { const q = k * (N + 1) + i; idx.push(q, q + N + 1, q + N + 2, q, q + N + 2, q + 1); }
  const c = pos.length / 3; pos.push(0, 0, 0); for (let i = 0; i < N; i++) idx.push(c, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export function sack(N, parent, seed, color = "#c39a63") {
  const g = new THREE.Group(), s = Math.cbrt(N / 400); parent.add(g); g.scale.setScalar(s);
  mesh(sackGeo(seed), real("s34-sack", color, { roughness: 0.95, side: THREE.DoubleSide }), g);
  for (const y of [1.15, 1.19, 1.225]) { const t = mesh(new THREE.TorusGeometry(0.135, 0.022, 10, 36), std("#e9dcc0", { roughness: 0.9 }), g, 0, y, 0); t.rotation.x = Math.PI / 2 + 0.06; }
  return { g, s, N, top: 1.19 * s };
}

export default {
  id: "s8-3-4", book: "s8", sec: "3.4", title: { en: "Can a small sack lift a big one?", vi: "Bao nhỏ có nâng được bao to không?" },
  scenes: [
    { name: "Question", dur: 9, en: "The sacks weigh 400 and 200 newtons. Can the small one lift the big one?", vi: "Bao to nặng 400 N, bao nhỏ nặng 200 N. Bao nhỏ có nâng được bao to không?", caps: [[3.6, 9, "Can the small sack <b>lift</b> the big one?"]],
      cam: [[0, [2.6, 3.2, 9.6], [0, 1.5, 0]], [9, [0.6, 2.6, 9.0], [0, 1.25, 0]]] },
    { name: "Pivot", dur: 11, en: "The log holds up the plank at the pivot. The plank is a lever, and it turns around this point.", vi: "Tấm ván là một đòn bẩy. Nó quay quanh điểm tựa – chỗ khúc gỗ đỡ tấm ván.", caps: [[0.8, 11, "The plank is a <b class='lo'>lever</b>."], [5.2, 11, "It turns around the <b class='hi'>pivot</b>."]], stack: true,
      cam: [[0, [0.6, 2.6, 9.0], [0, 1.25, 0]], [4.8, [-0.6, 2.0, 8.6], [0, 1.2, 0]], [7.6, [0.7, 1.7, 6.6], [0, 1.0, 0]], [11, [0.9, 1.7, 6.6], [0, 1.0, 0]]] },
    { name: "Moment", dur: 14, stack: true, flow: true, en: "The turning effect of a force is called its moment. Multiply the force by its distance from the pivot. The unit is the newton metre.", vi: "Tác dụng làm quay của lực gọi là moment. Moment = lực × khoảng cách đến điểm tựa, đơn vị là N m.", caps: [[0.8, 14, "<b>Moment</b> = force × distance"], [4.2, 8.8, "400 × 0.5 = <b class='hi'>200 N m</b>"], [9.2, 14, "200 × 0.5 = <b class='lo'>100 N m</b>"]],
      cam: [[0, [0, 2.1, 9.2], [0, 1.4, 0]], [3.6, [-0.8, 2.0, 8.6], [-0.35, 1.4, 0]], [8.6, [-0.8, 2.0, 8.6], [-0.35, 1.4, 0]], [10.4, [0.6, 2.0, 9.0], [0.1, 1.5, 0]], [14, [0.4, 2.0, 9.0], [0, 1.5, 0]]] },
    { name: "Balance", dur: 14, flow: true, stack: true, en: "It is still 200 newtons, but further from the pivot, so its moment is bigger. When the opposite moments are equal, the plank balances.", vi: "Vẫn bao 200 N, nhưng đặt xa điểm tựa hơn thì moment lớn hơn. Khi hai moment bằng nhau và ngược chiều, tấm ván cân bằng.", caps: [[0.8, 7.6, "Same small sack, <b>further</b> from the pivot."], [8.0, 14, "200 × 1 = <b class='lo'>200 N m</b>"], [10.4, 14, "Equal moments: <b>balanced</b>!"]],
      cam: [[0, [0.4, 2.0, 9.0], [0, 1.5, 0]], [4, [1.0, 2.2, 9.6], [0.3, 1.65, 0]], [9, [0.2, 2.0, 9.0], [0, 1.45, 0]], [14, [-0.4, 2.0, 8.9], [0, 1.45, 0]]] },
    { name: "Tower crane", dur: 13, flow: true, stack: true, en: "The heavy concrete is close to the pivot. It balances a lighter load that hangs far away on the other side.", vi: "Cần cẩu tháp: khối bê tông rất nặng đặt gần điểm tựa cân bằng với hàng nhẹ hơn treo ở xa.", caps: [[0.8, 5.4, "How does a <b>tower crane</b> stay up?"], [5.6, 9, "Heavy concrete near, light load <b>far</b>."], [9.2, 13, "40 000 × 10 = 10 000 × 40"], [10.4, 13, "Equal <b>moments</b>!"]],
      cam: [[0, [-1.6, 0.4, 11.0], [1.7, 0.5, 0]], [5, [0.6, 0.3, 10.4], [1.95, 0.65, 0]], [13, [2.4, 0.4, 10.2], [2.05, 0.65, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "We remove the props. Which side goes down? Work out the moment on each side.", ans: "The 300 newton side goes down!", vi: "Bỏ hai cọc gỗ ra thì bên nào đi xuống? Hãy tính moment của mỗi bên.", caps: [[0.6, 10, "No props: which side goes <b>down</b>?"], [10.5, 14, "<b class='big'>The 300 N side!</b>"]],
      cam: [[0, [-0.9, 2.1, 9.0], [0, 1.2, 0]], [10, [0.7, 2.0, 8.8], [0, 1.2, 0]], [10.01, [1.0, 2.0, 9.0], [0, 1.45, 0]], [14, [0.6, 1.9, 8.9], [0, 1.5, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S, R = rng(34), barn = new THREE.Group(), site = new THREE.Group(); scene.add(barn, site);
    // ---- the barn
    barn.add(bench(34, 15, "#9a7654"));
    for (let k = 0; k < 22; k++) { const c = new THREE.Color("#6b4c35").multiplyScalar(0.72 + 0.4 * R()); const b = mesh(new THREE.BoxGeometry(7, 0.96, 0.12), real("wood", c), barn, (k - 10.5) * 1.0, 3.3, -4.4 + 0.04 * (k % 2)); b.rotation.z = Math.PI / 2; b.castShadow = false; }
    for (const y of [1.2, 4.9]) mesh(new THREE.BoxGeometry(24, 0.34, 0.2), real("wood", "#5e412c"), barn, 0, y, -4.2);
    const straw = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.85 }), nS = hq ? 2600 : 1100, bale = (x, y, z, ry, s) => {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; barn.add(g); const w = 2.1, h = 0.95, d = 1.0; mesh(new THREE.BoxGeometry(w - 0.06, h - 0.06, d - 0.06), std("#a5823c", { roughness: 1 }), g, 0, h / 2, 0);
      const I = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.016, 0.016), straw, nS), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), r = rng(s); I.castShadow = I.receiveShadow = true;
      for (let i = 0; i < nS; i++) { const f = r(), p = V((r() - 0.5) * w, r() * h, d / 2), e = new THREE.Euler((r() - 0.5) * 0.3, (r() - 0.5) * 0.25, (r() - 0.5) * 0.9); if (f > 0.6) { p.set((r() - 0.5) * w, h, (r() - 0.5) * d); e.set(0, (r() - 0.5) * 1.1, (r() - 0.5) * 0.3); } else if (f > 0.45) { p.set((r() > 0.5 ? 1 : -1) * w / 2, r() * h, (r() - 0.5) * d); e.set(r() * 6, 1.57 + (r() - 0.5) * 0.6, (r() - 0.5) * 0.8); }
        m.compose(p, q.setFromEuler(e), V(0.25 + r() * 0.35, 1, 1)); I.setMatrixAt(i, m); I.setColorAt(i, c.setHSL(0.115 + r() * 0.03, 0.5 + r() * 0.15, 0.42 + r() * 0.26)); }
      g.add(I); for (const u of [-0.5, 0.5]) mesh(new THREE.BoxGeometry(0.03, h + 0.05, d + 0.05), std("#d9632e"), g, u, h / 2, 0); };
    bale(-3.9, 0, -2.9, 0.15, 5); bale(4.2, 0, -3.0, -0.2, 6); bale(3.6, 0.96, -3.1, 0.12, 7);
    // ---- log, plank
    const log = new THREE.Group(); log.position.set(0, PY / 2, 0); barn.add(log);
    const bark = mesh(new THREE.CylinderGeometry(PY / 2, PY / 2, 1.5, 64, 12, true), real("s34-bark", "#7a5a40", { roughness: 0.95 }), null); bark.geometry.rotateX(Math.PI / 2); log.add(bark); bark.castShadow = bark.receiveShadow = true;
    { const p = bark.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), top = smooth(0.35, 0, Math.abs(a - Math.PI / 2)), f = 1 + 0.02 * Math.sin(a * 5) * (1 - top); p.setXY(i, p.getX(i) * f, p.getY(i) * f); } bark.geometry.computeVertexNormals(); }
    for (const s of [1, -1]) { const c = mesh(new THREE.CircleGeometry(PY / 2 + 0.004, 64), real("s34-rings", "#d9ab72", { roughness: 0.8 }), log, 0, 0, s * 0.75); if (s < 0) c.rotation.y = Math.PI; }
    const wd = new THREE.Shape([[0, 0], [0.5, 0], [0, 0.32]].map((p) => new THREE.Vector2(...p)));
    for (const s of [1, -1]) for (const z of [0.42, -0.6]) { const w = mesh(new THREE.ExtrudeGeometry(wd, { depth: 0.2, bevelEnabled: false }), real("wood", "#c08a55"), barn, s * 0.36, 0, s > 0 ? z : z + 0.2); if (s < 0) w.rotation.y = Math.PI; }
    const plank = new THREE.Group(); plank.position.set(0, PY, 0); barn.add(plank);
    mesh(new THREE.BoxGeometry(3.45 * 2, TH, 0.84), real("wood", "#d6a468", { roughness: 0.6 }), plank, 0, TH / 2, 0);
    const mark = std("#4a3320"); for (let k = -14; k <= 14; k++) if (k) mesh(new THREE.BoxGeometry(0.02, k % 5 ? 0.045 : 0.1, 0.004), mark, plank, k * 0.1 * M, TH - (k % 5 ? 0.0225 : 0.05), 0.421).castShadow = false;
    const dot = mesh(cyl(0.085, 0.085, 0.05, 32), std(ORANGE, { emissive: "#ff7a00", emissiveIntensity: 0.55 }), barn, 0, PY, 0.79); dot.rotation.x = Math.PI / 2;
    // ---- sacks, rope and hook
    const SK = { big: sack(400, barn, 11), small: sack(200, barn, 23, "#cda46d"), q5: sack(500, barn, 37), q3: sack(300, barn, 41, "#cda46d") };
    const hook = new THREE.Group(); barn.add(hook); const ropeM = std("#c9b48a", { roughness: 0.95 }), iron = std("#4c5258", { metalness: 0.9, roughness: 0.4 });
    mesh(cyl(0.035, 0.035, 9, 12), ropeM, hook, 0, 5.25, 0); mesh(cyl(0.05, 0.07, 0.2, 16), iron, hook, 0, 0.7, 0);
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.62], [0.02, 0.5], [0.13, 0.4], [0.14, 0.27], [0.03, 0.19], [-0.09, 0.25], [-0.12, 0.35]].map((p) => V(p[0], p[1], 0))), 40, 0.032, 12), iron, hook);
    const sling = new THREE.Group(); hook.add(sling); bars([[V(0.02, 0.22, 0), V(-0.33, -0.32, 0.1)], [V(0.02, 0.22, 0), V(0.33, -0.32, 0.1)], [V(-0.33, -0.32, 0.1), V(-0.1, -0.62, 0)], [V(0.33, -0.32, 0.1), V(0.1, -0.62, 0)]], 0.022, ropeM, sling);
    const props = new THREE.Group(); barn.add(props); for (const s of [-1, 1]) for (const z of [-0.25, 0.25]) mesh(new THREE.BoxGeometry(PY, 0.2, 0.2), real("wood", "#a87343"), props, s * 3.15, PY / 2, z).rotation.z = Math.PI / 2;
    // ---- measuring lines, arrows, cards
    const dim = (color) => { const g = new THREE.Group(), m = std(color, { emissive: color, emissiveIntensity: 0.6 }), l = mesh(new THREE.BoxGeometry(1, 0.035, 0.035), m, g), a = mesh(new THREE.BoxGeometry(0.035, 0.24, 0.035), m, g), b = mesh(new THREE.BoxGeometry(0.035, 0.24, 0.035), m, g); g.children.forEach((o) => { o.castShadow = false; }); plank.add(g); g.position.set(0, -0.12, 0.86);
      return { g, set(x) { g.visible = Math.abs(x) > 0.05; l.scale.x = Math.max(0.01, Math.abs(x)); l.position.x = x / 2; b.position.x = x; }, at: (x) => plank.localToWorld(V(x, -0.44, 0.86)) }; };
    const dL = dim("#ffffff"), dR = dim("#ffffff"), aL = forceArrow(RED, 0.055), aR = forceArrow(RED, 0.055); barn.add(aL.g, aR.g);
    const C = {}, mk = (k, t, w, h, o) => { C[k] = card(S, t, w, h, o); }, red = { bg: "#c22f25", color: "#fff" };
    [400, 200, 500, 300].forEach((n) => mk("f" + n, n + " N", 0.98, 0.4, red)); mk("L5", "0.5 m", 0.86, 0.36); mk("R5", "0.5 m", 0.86, 0.36); mk("R10", "1 m", 0.7, 0.36);
    mk("m200L", "200 N m", 1.35, 0.44, { bg: "#ff9f1c", color: "#2a1a00" }); mk("m100", "100 N m", 1.35, 0.44, { bg: "#3fa9f5", color: "#00182b" }); mk("m250", "250 N m", 1.35, 0.44, { bg: "#ff9f1c", color: "#2a1a00" }); mk("m300", "300 N m", 1.35, 0.44, { bg: "#3fa9f5", color: "#00182b" }); mk("m200R", "200 N m", 1.35, 0.44, { bg: "#3fa9f5", color: "#00182b" });
    // ---- tower crane, 1 unit = 7.14 m, pivot at (0, 1)
    const CY = 1, U = 1 / 7.14, paint = std("#f0b01e", { roughness: 0.45, metalness: 0.15 }), steel = std("#59626b", { metalness: 0.7, roughness: 0.45 }), L = [], ch = 0.022, w = 0.15;
    for (const a of [-1, 1]) for (const b of [-1, 1]) L.push([V(a * w, -6, b * w), V(a * w, CY - 0.2, b * w), ch]);
    for (let y = -6; y < CY - 0.25; y += 0.3) for (const s of [-1, 1]) { L.push([V(-w, y, s * w), V(w, y + 0.3, s * w)], [V(s * w, y, w), V(s * w, y + 0.3, -w)], [V(-w, y, s * w), V(w, y, s * w)], [V(s * w, y, w), V(s * w, y, -w)]); }
    const jib = (x0, x1, n) => { const d = (x1 - x0) / n, y0 = CY, y1 = CY + 0.27, z = 0.12; L.push([V(x0, y0, z), V(x1, y0, z), ch], [V(x0, y0, -z), V(x1, y0, -z), ch], [V(x0, y1, 0), V(x1 - d / 2, y1, 0), ch]); for (let i = 0; i < n; i++) { const x = x0 + i * d; for (const s of [-1, 1]) L.push([V(x, y0, s * z), V(x + d / 2, y1, 0)], [V(x + d / 2, y1, 0), V(x + d, y0, s * z)]); L.push([V(x, y0, z), V(x, y0, -z)], [V(x, y0, z), V(x + d, y0, -z)]); } };
    jib(0.15, 45 * U, 26); jib(-13 * U, -0.15, 7);
    const T = V(0, CY + 1.05, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) L.push([V(a * 0.13, CY, b * 0.12), T, ch]); for (let k = 1; k < 5; k++) { const y = CY + k * 0.2, q = 0.13 * (1 - k / 5.25); L.push([V(-q, y, q), V(q, y, q)], [V(-q, y, -q), V(q, y, -q)], [V(-q, y, q), V(q * 0.8, y + 0.2, q * 0.8)]); }
    bars(L, 0.0105, paint, site, 6); bars([[T, V(20 * U, CY + 0.27, 0)], [T, V(36 * U, CY + 0.27, 0)], [T, V(-11 * U, CY + 0.27, 0)]], 0.011, steel, site, 8);
    mesh(cyl(0.24, 0.24, 0.14, 40), steel, site, 0, CY - 0.12, 0);
    const cab = new THREE.Group(); cab.position.set(0.32, CY - 0.24, 0.24); site.add(cab); mesh(new THREE.BoxGeometry(0.28, 0.32, 0.26), std("#f4f5f2", { roughness: 0.4 }), cab); mesh(new THREE.BoxGeometry(0.2, 0.17, 0.27), new THREE.MeshPhysicalMaterial({ color: "#17303f", roughness: 0.08, clearcoat: 1 }), cab, 0.045, 0.045, 0);
    const conc = real("s34-concrete", "#b9b6ae", { roughness: 0.95 }); for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.085, 0.72, 0.36), conc, site, -10 * U + (k - 1.5) * 0.1, CY - 0.2, 0);
    const trol = new THREE.Group(); site.add(trol); mesh(new THREE.BoxGeometry(0.26, 0.05, 0.3), steel, trol, 0, CY - 0.05, 0); bars([[V(-0.05, CY - 0.05, 0), V(-0.03, -0.28, 0)], [V(0.05, CY - 0.05, 0), V(0.03, -0.28, 0)]], 0.007, steel, trol); mesh(new THREE.BoxGeometry(0.13, 0.12, 0.08), std("#d8352a"), trol, 0, -0.31, 0);
    bars([[V(0, -0.36, 0), V(-0.36, -0.72, 0)], [V(0, -0.36, 0), V(0.36, -0.72, 0)]], 0.007, steel, trol);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) { const b = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.95, 20, 1, true), std("#9c5f3c", { side: THREE.DoubleSide, metalness: 0.5, roughness: 0.55 }), trol, 0, -0.95 + j * 0.095, (i - (3 - j) / 2) * 0.11); b.rotation.z = Math.PI / 2; } for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.34, 0.48), std("#2d3236"), trol, s * 0.36, -0.87, 0);
    // the building that is going up, behind
    for (let f = 0; f < 4; f++) { mesh(new THREE.BoxGeometry(4.6, 0.09, 1.8), conc, site, 4.3, -1.5 - f * 0.62, -2.2); for (let i = 0; i < 6; i++) for (const z of [-0.75, 0.75]) mesh(new THREE.BoxGeometry(0.11, 0.55, 0.11), conc, site, 2.2 + i * 0.84, -1.2 - f * 0.62, -2.2 + z); }
    const cL = forceArrow(RED, 0.042), cR = forceArrow(RED, 0.042); site.add(cL.g, cR.g);
    const cd = [[-10 * U, "10 m"], [40 * U, "40 m"]].map(([x, t]) => { const m = std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.6 }), g = new THREE.Group(); site.add(g); mesh(new THREE.BoxGeometry(Math.abs(x), 0.03, 0.03), m, g, x / 2, CY + 1.3, 0.2); for (const e of [0, x]) mesh(new THREE.BoxGeometry(0.03, 0.2, 0.03), m, g, e, CY + 1.3, 0.2); mk(t, t, 0.78, 0.34); return { g, t, x }; });
    mk("40k", "40 000 N", 1.3, 0.38, red); mk("10k", "10 000 N", 1.3, 0.38, red);
    const barnBg = new THREE.Color("#1d1713"), sky = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#3f7fb8"); l.addColorStop(0.6, "#9cc5dd"); l.addColorStop(1, "#dfe6e2"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(16px)"; const q = rng(4); for (let k = 0; k < 50; k++) { g.fillStyle = "rgba(255,255,255," + (0.1 + q() * 0.18) + ")"; const c = Math.floor(k / 10); g.beginPath(); g.ellipse(100 + c * 200 + q() * 170, 60 + (c * 97) % 210 + q() * 40, 25 + q() * 55, 10 + q() * 16, 0, 0, 7); g.fill(); } g.filter = "blur(3px)"; for (let k = 0; k < 34; k++) { g.fillStyle = ["#8fa6b3", "#9db1bb", "#8299a7"][k % 3]; const h = 40 + q() * 95; g.fillRect(k * 30 - 10, 540 - h, 18 + q() * 22, h); } });
    const down = V(0, -1, 0);

    /** puts a sack at d metres (left negative). gap = height above the resting place while it hangs (0 = resting) */
    const rest = (d, phi) => V(d * M * Math.cos(phi) + TH * Math.sin(phi), PY + TH * Math.cos(phi) - d * M * Math.sin(phi), 0);
    const put = (s, d, phi, y) => { s.g.visible = true; const r = rest(d, phi), k = y == null ? 0 : smooth(0, 0.3, y - r.y); s.g.position.set(lerp(r.x, d * M, k), y == null ? r.y : Math.max(y, r.y), 0); s.g.rotation.z = -phi * (1 - k); return s.g.position; };
    const hang = (s, up = 0) => { hook.visible = true; sling.visible = up < 0.01; sling.scale.setScalar(1); hook.position.copy(s.g.position); hook.position.y += s.top + 0.62 + up; };
    const angle = (d, y) => Math.asin(clamp(((PY + TH - y) / (d * M)) / Math.sin(A) * 0.5 + 0.5) * 2 * Math.sin(A) - Math.sin(A));   // tilt when a hanging sack at d rests its base at height y
    const level = PY + TH, center = (s) => V(s.g.position.x + Math.sin(-s.g.rotation.z) * 0.55 * s.s, s.g.position.y + 0.6 * s.s, 0.62);
    const weight = (ar, s, cd, k, side) => { const c = center(s); ar.set(c, down, s.N * LEN * k); cd.at(V(c.x + side * 0.98 * lerp(0.9, 1, s.s), c.y + 0.12, 0.5), k); };

    return function frame(k, t) {
      const cr = k === 4; barn.visible = !cr; site.visible = cr; scene.background = cr ? sky : barnBg; Object.values(C).forEach((c) => c.hide()); [aL, aR, cL, cR].forEach((a) => a.hide()); Object.values(SK).forEach((s) => { s.g.visible = false; }); hook.visible = false; props.visible = false; dL.g.visible = dR.g.visible = false; dot.visible = k !== 0;
      S.key.intensity = cr ? 3.0 : 2.7; S.key.position.set(...(cr ? [-4, 9, 8] : [4.5, 9, 7])); S.hemi.intensity = cr ? 1.1 : 0.55; S.rim.intensity = cr ? 1.2 : 1.5; S.fill.intensity = cr ? 0.9 : 0.8; scene.environmentIntensity = cr ? 0.8 : 0.5;
      if (cr) {
        const x = lerp(24, 40, seg(t, 0.6, 5)) * U; trol.position.x = x; const p = seg(t, 5.6, 6.8), q = seg(t, 6.6, 7.8);
        cd.forEach((c, i) => { c.g.visible = (i ? q : p) > 0.5; C[c.t].at(V(c.x / 2, CY + 1.6, 0.2), i ? q : p); });
        cL.set(V(-10 * U, CY - 0.2, 0.3), down, 1.6 * p); cR.set(V(x, -0.85, 0.36), down, 0.4 * q); C["40k"].at(V(-10 * U + 0.05, CY - 2.05, 0.3), p); C["10k"].at(V(x - 1.28, -0.72, 0.3), q); return;
      }
      let phi = -A;
      if (k === 0) { // the big sack comes down on the left, the small one goes up
        const y = lerp(4.6, level - 0.5 * M * Math.sin(A) - 0.1, seg(t, 0.2, 4.2)); phi = angle(-0.5, y); put(SK.small, 0.5, phi); put(SK.big, -0.5, phi, y); hang(SK.big, t > 4.5 ? 4 * seg(t, 4.5, 6.4) : 0);
        const q = seg(t, 5.2, 6.4); weight(aL, SK.big, C.f400, q, -1); weight(aR, SK.small, C.f200, q, 1);
      } else if (k === 1) {
        const lo = level - 0.5 * M * Math.sin(A) - 0.02, u = seg(t, 1.4, 4.4) * (1 - seg(t, 5.0, 8.4)), y = lerp(lo, level + 0.5 * M * Math.sin(A) + 0.35, u), up = 4 * (1 - seg(t, 0, 1.2)) + 4 * seg(t, 8.8, 10.6); phi = angle(-0.5, y); put(SK.small, 0.5, phi); put(SK.big, -0.5, phi, y); hang(SK.big, up);
        const g = 1 + 0.6 * seg(t, 5.0, 5.8) + 0.18 * Math.sin(t * 5) * seg(t, 5, 5.8); dot.scale.set(g, 1, g);
      } else if (k === 2) {
        put(SK.big, -0.5, phi); put(SK.small, 0.5, phi); dot.scale.set(1, 1, 1); const a = seg(t, 1.0, 2.0), b = seg(t, 2.0, 3.4), c = seg(t, 5.0, 6.0), d = seg(t, 8.8, 9.6), e = seg(t, 9.6, 10.6), f = seg(t, 10.6, 11.4);
        weight(aL, SK.big, C.f400, a, -1); plank.rotation.z = -phi; plank.updateMatrixWorld(); dL.set(-0.5 * M * b); C.L5.at(dL.at(-0.19 * M), b); C.m200L.at(V(-0.5 * M, 2.78, 0), c);
        weight(aR, SK.small, C.f200, d, 1); dR.set(0.5 * M * e); C.R5.at(dR.at(0.27 * M), e); C.m100.at(V(0.52 * M, 3.15, 0), f);
      } else if (k === 3) {
        const y0 = rest(0.5, -A).y, y1 = 2.0, d = lerp(0.5, 1, seg(t, 2.6, 4.8)), y = t < 3.7 ? lerp(y0, y1, seg(t, 1.0, 3.0)) : lerp(y1, level, seg(t, 4.4, 7.8));
        phi = t < 4 ? -A : angle(1, y); put(SK.big, -0.5, phi); put(SK.small, d, phi, y); hang(SK.small, 4 * (1 - seg(t, 0, 1.0)) + 4 * seg(t, 8.2, 10)); dot.scale.set(1, 1, 1);
        plank.rotation.z = -phi; plank.updateMatrixWorld(); weight(aL, SK.big, C.f400, 1, -1); weight(aR, SK.small, C.f200, 1, 1); const b = seg(t, 7.4, 8.4), c = seg(t, 9.0, 10); dL.set(-0.5 * M); C.L5.at(dL.at(-0.19 * M)); dR.set(M * b); C.R10.at(dR.at(0.5 * M), b); C.m200L.at(V(-0.5 * M, 2.78 + 0.32 * (phi + A) / A, 0), 1); C.m200R.at(V(M, 2.85, 0), c);
      } else {
        const ans = t >= 10; phi = ans ? A * seg(t, 10.7, 12.6) : 0; props.visible = !ans; dot.scale.set(1, 1, 1); put(SK.q5, -0.5, phi); put(SK.q3, 1, phi); plank.rotation.z = -phi; plank.updateMatrixWorld(); const q = ans ? 1 : seg(t, 0.6, 1.8);
        weight(aL, SK.q5, C.f500, q, -1); weight(aR, SK.q3, C.f300, q, 1); dL.set(-0.5 * M * q); dR.set(M * q); C.L5.at(dL.at((ans ? -0.08 : -0.19) * M), q); C.R10.at(dR.at(0.5 * M), q);
        if (ans) { const e = seg(t, 11.2, 12.2), w = phi / A; C.m250.at(V(-0.5 * M, 3.1 + 0.3 * w, 0), e); C.m300.at(V(M, 2.95 - 0.6 * w, 0), e); }
      }
      plank.rotation.z = -phi;
    };
  }
};

// Film "What does the graph of y = 2x - 1 look like?" - Mathematics 7, topic 11.2 Graphs of functions (linegraph).
import { THREE, V, seg, lin, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, glass, vessel, bench, backdrop, radial, liquidMat, UP } from "./core.js";

LOOKS.linegraphCork = `vec2 c = cells(q * 11.); float n = vn(q * 5.), s = vn(q * 34.), g = h3(floor(q * 11.)); hgt = .02 * c.x + .008 * s; tint = mix(vec3(.62, .52, .42), vec3(1.14, 1.08, 1.), .55 * s + .55 * n) * mix(.72, 1.05, smoothstep(.02, .22, c.y - c.x));`;
LOOKS.linegraphThread = `float s = .5 + .5 * sin(q.y * 90. + atan(q.z, q.x) * 2.); hgt = .008 * s; tint = vec3(.62 + .5 * s);`;
const F = "'Segoe UI', system-ui, sans-serif";
function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const text = (g, s, x, y, px, col, w = 700) => { g.fillStyle = col; g.font = w + " " + px + "px " + F; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const minus = (n) => String(n).replace("-", "−");
/** sheet of paper hanging on the board, picture drawn on its front */
function sheet(w, h, t, parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); mesh(new THREE.BoxGeometry(w, h, 0.012), std("#f7f4ea", { roughness: 0.95 }), g); const p = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.16 }), g, 0, 0, 0.008); p.castShadow = false; return g; }
function label(s, w, h, px, col) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(256, Math.round(256 * h / w), (g) => text(g, s, 128, 128 * h / w + 4, px, col, 800)) })); o.renderOrder = 4; return o; }
function pin(color) {   // point at the origin, head towards +z
  const o = new THREE.Group(), g = new THREE.Group(); g.rotation.x = Math.PI / 2; o.add(g); const P = [[0.001, 0.16], [0.085, 0.16], [0.095, 0.18], [0.085, 0.205], [0.05, 0.225], [0.042, 0.27], [0.044, 0.35], [0.062, 0.40], [0.10, 0.42], [0.108, 0.445], [0.095, 0.465], [0.001, 0.47]].map((p) => new THREE.Vector2(...p));
  mesh(new THREE.LatheGeometry(P, 32), new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }), g); mesh(cyl(0.012, 0.012, 0.2, 10), std("#d5d8dc", { metalness: 1, roughness: 0.25 }), g, 0, 0.08, 0); return o;
}
/** straight thread or bar between two points; show(p) draws it from the first point */
function rod(a, b, r, mat, parent) { const L = a.distanceTo(b), g = new THREE.Group(); g.position.copy(a); g.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); parent.add(g); const G = new THREE.CylinderGeometry(r, r, L, 12); G.translate(0, L / 2, 0); mesh(G, mat, g); g.userData.show = (p) => { g.visible = p > 0.002; g.scale.y = Math.max(0.002, p); }; return g; }

const U = 0.44, GX = -1.35, X = (x) => GX + x * U, Y = (y) => y * U, f = (x) => 2 * x - 1, ROW = [-1, 0, 1, 2, 10], TX = 2.75, ry = (i) => 0.72 - i * 0.56;
const JU = 0.2, CX = 0.2, CU = 0.78;   // jar: units per cm; chart: left edge of the axis, units per minute

export default {
  id: "linegraph", title: { en: "What does the graph of y = 2x − 1 look like?", vi: "Đồ thị của y = 2x − 1 trông như thế nào?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Hàm số này sẽ vẽ ra hình gì trên lưới toạ độ?", caps: [[0.8, 8, "What does the <b>graph</b> of y = 2x − 1 look like?"]],
      cam: [[0, [4.4, 1.8, 10.8], [0.3, 0.05, 0]], [8, [0.8, 0.6, 12.2], [0, 0.05, 0]]] },
    { name: "Table of values", dur: 13, vi: "Chọn vài giá trị x rồi tính y: nhân 2, trừ 1.", caps: [[0.8, 13, "Choose <b class='lo'>x</b>."], [2.6, 13, "Work out <b class='hi'>y</b>: double it, subtract 1."]],
      cam: [[0, [1.6, 0.6, 9.4], [1.6, 0.25, 0]], [13, [2.8, 0.4, 8.4], [2.3, 0.3, 0]]] },
    { name: "Plot points", dur: 13, vi: "Mỗi cặp (x, y) là toạ độ của một điểm: đi ngang 2, rồi đi lên 3.", caps: [[0.8, 13, "Plot each pair:"], [1.6, 13, "<b class='lo'>2 across</b>,"], [3.8, 13, "<b class='hi'>3 up</b>"]],
      cam: [[0, [0.2, 0.8, 8.8], [-0.7, 0.5, 0]], [6.5, [-0.2, 0.7, 8.4], [-0.8, 0.5, 0]], [13, [0.6, 0.6, 11.8], [0, 0.1, 0]]] },
    { name: "Straight line", dur: 11, vi: "Căng sợi chỉ qua các điểm: tất cả nằm trên một đường thẳng. Đường thẳng còn kéo dài mãi.", caps: [[0.8, 11, "All the points lie on a <b>straight line</b>."]],
      cam: [[0, [-3.4, 0.6, 9.6], [-0.9, 0.05, 0]], [7, [1.2, 0.7, 11.2], [-0.5, 0.05, 0]], [11, [1.2, 0.7, 11.2], [-0.5, 0.05, 0]]] },
    { name: "Filling a jar", dur: 13, vi: "Nước dâng đều, nên đồ thị chiều cao theo thời gian cũng là đường thẳng: y = 3x + 2.", caps: [[0.8, 7.6, "Starts at 2 cm. Rises <b>3 cm</b> each minute."], [7.8, 13, "Water height: <b class='hi'>y = 3x + 2</b>"]],
      cam: [[0, [-0.8, 2.9, 9.0], [0.3, 1.9, 0]], [13, [1.2, 2.7, 8.8], [0.4, 1.9, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, vi: "Điểm này nằm ngoài tờ giấy. Hãy thay x = 10 vào hàm số.", caps: [[0.6, 10, "Is the point (10, 19) on this <b>line</b>?"], [10.5, 14, "2 × 10 − 1 = 19. <b class='big'>Yes!</b>"]],
      cam: [[0, [-0.6, 0.6, 12.2], [0, 0.05, 0]], [14, [1.0, 0.6, 11.8], [0, 0.05, 0]]] }
  ],
  async build(S) {
    const { scene } = S, wall = new THREE.Group(); scene.add(wall); mesh(new THREE.PlaneGeometry(40, 24), std("#8d9a9c", { roughness: 0.95 }), wall, 0, 0, -0.35); const room = backdrop((g) => radial(g, 480, 200, 640, [[0, "#7d8a8c"], [1, "#39464a"]]));
    const cork = mesh(new THREE.BoxGeometry(8.3, 5.7, 0.14), real("linegraphCork", "#c8935a", { roughness: 0.95 }), wall, 0, 0, -0.08), fr = (w, h, x, y, r) => { const o = mesh(new THREE.BoxGeometry(w, h, 0.26), real("wood", "#b07f4c", { roughness: 0.5 }), wall, x, y, -0.05); if (r) o.rotation.z = Math.PI / 2; }; fr(8.8, 0.24, 0, 2.95); fr(8.8, 0.24, 0, -2.95); fr(5.7, 0.24, -4.27, 0, 1); fr(5.7, 0.24, 4.27, 0, 1);
    // squared paper with axes from -5 to 5
    const PXU = 128, SZ = 12 * PXU, grid = sheet(12 * U, 12 * U, tex(SZ, SZ, (g) => {
      g.fillStyle = "#fbf9f2"; g.fillRect(0, 0, SZ, SZ); const c = SZ / 2; for (let k = -5; k <= 5; k++) { g.strokeStyle = "#86b4d2"; g.lineWidth = 3; g.beginPath(); g.moveTo(c + k * PXU, c - 5.4 * PXU); g.lineTo(c + k * PXU, c + 5.4 * PXU); g.moveTo(c - 5.4 * PXU, c + k * PXU); g.lineTo(c + 5.4 * PXU, c + k * PXU); g.stroke(); }
      g.strokeStyle = g.fillStyle = "#17222d"; g.lineWidth = 7; g.beginPath(); g.moveTo(c - 5.5 * PXU, c); g.lineTo(c + 5.6 * PXU, c); g.moveTo(c, c + 5.5 * PXU); g.lineTo(c, c - 5.6 * PXU); g.stroke(); for (const [x, y, a] of [[c + 5.75 * PXU, c, 0], [c, c - 5.75 * PXU, -Math.PI / 2]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(-34, -15); g.lineTo(-34, 15); g.fill(); g.restore(); }
      for (let k = -5; k <= 5; k++) { if (!k) continue; text(g, minus(k), c + k * PXU - (k < 0 ? 8 : 0), c + 40, 46, "#17222d"); text(g, minus(k), c - 38, c - k * PXU + 3, 46, "#17222d"); } text(g, "0", c - 32, c + 40, 46, "#17222d"); text(g, "x", c + 5.6 * PXU, c + 52, 62, "#1f6fb5", "italic 800"); text(g, "y", c - 56, c - 5.55 * PXU, 62, "#d1661a", "italic 800");
    }), wall, GX, 0, 0.0);
    // table of values
    const TW = 2.1, TH = 4.6; sheet(TW, TH, tex(640, 1402, (g) => { g.fillStyle = "#fbf9f2"; g.fillRect(0, 0, 640, 1402); text(g, "y = 2x − 1", 320, 150, 108, "#17222d", 800); const u = 640 / TW, y0 = (yy) => 701 - yy * u; g.fillStyle = "#dfeaf3"; g.fillRect(60, y0(1.56), 260, 0.56 * u); g.fillStyle = "#f9e5d3"; g.fillRect(320, y0(1.56), 260, 0.56 * u); text(g, "x", 190, y0(1.28), 110, "#1f6fb5", "italic 800"); text(g, "y", 450, y0(1.28), 110, "#d1661a", "italic 800"); g.strokeStyle = "#50606c"; g.lineWidth = 5; for (let k = 0; k <= 6; k++) { const y = y0(1.56 - 0.56 * k); g.beginPath(); g.moveTo(60, y); g.lineTo(580, y); g.stroke(); } for (const x of [60, 320, 580]) { g.beginPath(); g.moveTo(x, y0(1.56)); g.lineTo(x, y0(1.56 - 0.56 * 6)); g.stroke(); } }), wall, TX, 0, 0.0);
    const tx = ROW.map((x, i) => { const o = label(minus(x), 0.8, 0.5, 105, "#1f6fb5"); o.position.set(TX - 0.427, ry(i), 0.02); wall.add(o); return o; }), ty = ROW.map((x, i) => { const o = label(minus(f(x)), 0.8, 0.5, 105, "#d1661a"); o.position.set(TX + 0.427, ry(i), 0.02); wall.add(o); return o; });
    [[GX - 2.45, 2.45, "#d8a83a"], [GX + 2.45, 2.45, "#d8a83a"], [TX, 2.12, "#3f8f5a"]].forEach(([x, y, c]) => { const p = pin(c); p.position.set(x, y, -0.02); p.rotation.set(-0.1, 0.12, 0); wall.add(p); });
    const J = rng(9); for (let k = 0; k < 3; k++) { const p = pin(["#3f8f5a", "#d8a83a", "#2f7fc4"][k]); p.position.set(1.5, -1.2 - k * 0.5, -0.06); p.rotation.set((J() - 0.5) * 0.4, (J() - 0.5) * 0.4, 0); wall.add(p); }
    const pts = [2, -1, 0, 1].map((x) => { const p = pin("#cf2f2a"); wall.add(p); return { p, x }; }), blue = new THREE.MeshBasicMaterial({ color: "#2f8fe0", toneMapped: false }), ora = new THREE.MeshBasicMaterial({ color: "#f08a24", toneMapped: false }), across = rod(V(X(0), Y(0), 0.04), V(X(2), Y(0), 0.04), 0.032, blue, wall), up = rod(V(X(2), Y(0), 0.04), V(X(2), Y(3), 0.04), 0.032, ora, wall);
    const E0 = V(X(-2.35), Y(f(-2.35)), 0.13), E1 = V(X(3.35), Y(f(3.35)), 0.13), string = rod(E0, E1, 0.021, real("linegraphThread", "#c42a3a", { roughness: 0.8 }), wall), ends = [E0, E1].map((e) => { const p = pin("#e9e6df"); p.position.set(e.x, e.y, -0.02); wall.add(p); return p; });
    // jar under a tap, with a chart at the same height scale
    const tap = new THREE.Group(); scene.add(tap); tap.add(bench(20, 9, "#b48a5e")); mesh(new THREE.PlaneGeometry(40, 20), std("#a9b7b8", { roughness: 0.9 }), tap, 0, 5, -2.2); const jar = vessel([[0.62, 0], [0.7, 0.05], [0.7, 3.25]], { liquid: "#4aa8dd", opacity: 0.6 }); jar.g.position.set(-1.9, 0.06, 0); tap.add(jar.g);
    const scale = mesh(new THREE.PlaneGeometry(0.8, 3.2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(512, 2048, (g) => { const u = 2048 / 16; for (let k = 0; k <= 15; k++) { const y = 2048 - k * u; g.fillStyle = "#10202c"; g.fillRect(k % 2 ? 330 : 280, y - 5, k % 2 ? 100 : 150, 9); if (k && k % 2 === 0) text(g, k, 190, y, 88, "#10202c", 800); } text(g, "cm", 190, 60, 74, "#10202c", 700); }) }), jar.g, 0.24, 1.6, 0); scale.castShadow = false; scale.renderOrder = 7;
    const chrome = std("#d8dde2", { metalness: 1, roughness: 0.16 }); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.9, 3.75, -2.2), V(-1.9, 4.1, -1.7), V(-1.9, 4.25, -0.8), V(-1.9, 4.15, -0.15), V(-1.9, 3.72, 0)]), 50, 0.12, 24), chrome, tap); mesh(cyl(0.15, 0.15, 0.14, 28), chrome, tap, -1.9, 3.7, 0); tap.children.slice(-2).forEach((o) => { o.position.x -= 0.36; }); const water = mesh(cyl(0.075, 0.055, 1, 18), liquidMat("#7cc8f0", 0.8), tap); water.castShadow = false; water.renderOrder = 4;
    const CW = 4 * CU + 1.25, CH = 3.75, ch = sheet(CW, CH, tex(1240, Math.round(1240 * CH / CW), (g) => {
      const u = 1240 / CW, ox = 0.8 * u, oy = (CH - 0.5) * u; g.fillStyle = "#fbf9f2"; g.fillRect(0, 0, 1240, 1400); g.strokeStyle = "#86b4d2"; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(ox + k * CU * u, oy); g.lineTo(ox + k * CU * u, oy - 15 * JU * u); g.stroke(); } for (let k = 0; k <= 15; k++) { g.beginPath(); g.moveTo(ox, oy - k * JU * u); g.lineTo(ox + 4 * CU * u, oy - k * JU * u); g.stroke(); }
      g.strokeStyle = "#17222d"; g.lineWidth = 8; g.beginPath(); g.moveTo(ox, oy - 15.4 * JU * u); g.lineTo(ox, oy); g.lineTo(ox + 4.2 * CU * u, oy); g.stroke(); for (let k = 0; k <= 4; k++) text(g, k, ox + k * CU * u, oy + 38, 56, "#17222d"); for (let k = 2; k <= 14; k += 2) text(g, k, ox - 46, oy - k * JU * u, 56, "#17222d"); text(g, "minutes", ox + 2 * CU * u, oy + 100, 58, "#1f6fb5", 800); g.save(); g.translate(62, oy - 7.5 * JU * u); g.rotate(-Math.PI / 2); text(g, "height (cm)", 0, 0, 58, "#d1661a", 800); g.restore();
    }), tap, CX - 0.8 + CW / 2, 1, -0.03); ch.position.y = 0.06 + CH / 2 - 0.5 + 0.5; const back = mesh(new THREE.BoxGeometry(CW + 0.22, CH + 0.22, 0.09), real("wood", "#7a5232"), tap, ch.position.x, ch.position.y, -0.085); back.receiveShadow = true;
    // the zero of the chart is 0.5 above the bench, so the jar stands on a 0.5 block
    const stand = mesh(new THREE.BoxGeometry(1.9, 0.5, 1.6), real("wood", "#8c5f3c"), tap, -1.9, 0.25 + 0.03, 0); stand.scale.y = 1.06; jar.g.position.y = 0.56; const px = (m) => CX + m * CU, py = (h) => 0.56 + h * JU, zz = 0.005;
    const trace = rod(V(px(0), py(2), zz), V(px(4), py(14), zz), 0.028, new THREE.MeshBasicMaterial({ color: "#d1332a", toneMapped: false }), tap), dot = mesh(sphere(0.085, 24, 16), new THREE.MeshBasicMaterial({ color: "#d1332a", toneMapped: false }), tap), lev = rod(V(-1.2, 0, 0.005), V(1, 0, 0.005), 0.012, new THREE.MeshBasicMaterial({ color: "#1f86d6", toneMapped: false }), tap);

    return function frame(k, t) {
      const j = k === 4; wall.visible = !j; tap.visible = j; scene.background = room; S.key.position.set(j ? 5 : -5, 8, j ? 8 : 9); S.key.intensity = j ? 2.0 : 2.3; S.hemi.intensity = 0.7; S.rim.intensity = 0.8; S.fill.intensity = 0.6; scene.environmentIntensity = 0.5;
      if (j) { const m = 4 * lin(t, 1.6, 9.6), h = 3 * m + 2; jar.fill(Math.max(0.06, h * JU)); const on = seg(t, 0.8, 1.4) * (1 - seg(t, 9.6, 10)), y1 = 3.66, y0 = py(h); water.visible = on > 0.01; water.scale.set(on, y1 - y0, on); water.position.set(-2.26, (y1 + y0) / 2, 0); trace.userData.show(m / 4); dot.position.set(px(m), py(h), zz); lev.position.y = py(h); lev.userData.show((px(m) + 1.2) / 2.2); return; }
      const put = (o, p) => { o.p.visible = p > 0; o.p.position.set(X(o.x), Y(f(o.x)), 0.005 + 1.6 * (1 - p)); o.p.rotation.set(-0.12 * p, 0.14 * p, 0); }, A = [1, 1, 1, 1], T = [1, 1, 1, 1, 0], Q = [1, 1, 1, 1, 0]; let s = 0, ac = 0, u = 0, e = 0;
      if (k === 0) { A.fill(0); T.fill(0); Q.fill(0); } else if (k === 1) { A.fill(0); for (let i = 0; i < 4; i++) { T[i] = seg(t, 1.0 + i * 0.25, 1.6 + i * 0.25); Q[i] = seg(t, 3.4 + i * 2.1, 4.1 + i * 2.1); } }
      else if (k === 2) { ac = seg(t, 1.4, 3.2); u = seg(t, 3.5, 5.3); A[0] = seg(t, 5.2, 6.4); for (let i = 1; i < 4; i++) A[i] = seg(t, 6.6 + i * 0.9, 7.8 + i * 0.9); if (t > 8.2) { ac *= 1 - seg(t, 8.2, 8.8); u *= 1 - seg(t, 8.2, 8.8); } }
      else if (k === 3) { e = seg(t, 1.0, 1.8); s = seg(t, 2.0, 5.6); } else { e = s = 1; T[4] = 1; Q[4] = t > 10 ? seg(t, 10.2, 10.8) : 0; }
      pts.forEach((o, i) => put(o, A[i])); across.userData.show(ac); up.userData.show(u); string.userData.show(s); ends.forEach((p, i) => { const q = i ? seg(e, 0.3, 1) : seg(e, 0, 0.7); p.visible = q > 0; p.position.z = -0.02 + 1.4 * (1 - q); });
      tx.forEach((o, i) => { o.visible = T[i] > 0.01; o.material.opacity = T[i]; }); ty.forEach((o, i) => { o.visible = Q[i] > 0.01; o.material.opacity = Q[i]; });
    };
  }
};

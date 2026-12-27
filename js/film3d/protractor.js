// Film "What do angles around a point add up to?" - Mathematics 7, topic 5.1 A sum of 360° (protractor).
import { THREE, V, seg, lerp, rng, real, LOOKS, mesh, cyl, std, glass, bench, backdrop, radial } from "./core.js";

const D = Math.PI / 180, R = 2.2;
LOOKS.protractorPizza = `float r = length(q.xz) / 2.05, n = fbm(q * 5.), m = fbm(q * 2.3 + 7.), s = vn(q * 24.);
  vec3 cheese = mix(vec3(.86, .50, .09), vec3(.97, .72, .27), smoothstep(.3, .62, n)); cheese = mix(cheese, vec3(.66, .30, .09), smoothstep(.55, .68, m) * .75); cheese = mix(cheese, vec3(.74, .13, .05), smoothstep(.60, .72, fbm(q * 3.7 + 2.)) * .8);
  vec3 crust = mix(vec3(.86, .55, .24), vec3(.45, .20, .07), smoothstep(.38, .7, n)) * (.85 + .25 * s); float e = smoothstep(.845, .875, r + .03 * (n - .5));
  float edge = smoothstep(.80, .84, r + .03 * (n - .5)) * (1. - e); tint = mix(mix(cheese, vec3(.70, .12, .05), edge), crust, e); if (q.y < .1) tint = mix(vec3(.93, .80, .56), vec3(.72, .45, .2), smoothstep(.06, .0, q.y)) * (.8 + .3 * s); hgt = .03 * n + .006 * s;`;
LOOKS.protractorSalami = `float n = vn(q * 26.), m = fbm(q * 7.); hgt = .004 * n; tint = mix(vec3(1.), vec3(1.5, 2.6, 2.1), smoothstep(.70, .85, n)) * (.75 + .5 * m);`;
LOOKS.protractorPaper = `float n = vn(q * 90.); hgt = .0006 * n; tint = vec3(.97 + .03 * n);`;

function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
/** flat picture lying on the table; w and h in scene units */
function decal(t, w, h, o) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ map: t, transparent: true, depthWrite: false, toneMapped: false }, o))); m.rotation.x = -Math.PI / 2; return m; }
/** round white paper card with a number */
function card(text, size = 0.8, ink = "#14283c") { return decal(tex(256, 256, (g) => { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = "#fffdf5"; g.beginPath(); g.arc(128, 124, 104, 0, 7); g.fill(); g.shadowColor = "transparent"; g.fillStyle = ink; g.font = "800 " + (text.length > 3 ? 82 : 98) + "px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 134, 130); }), size, size); }

function buildProtractor() {
  const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-R, -0.24); sh.lineTo(R, -0.24); sh.lineTo(R, 0); sh.absarc(0, 0, R, 0, Math.PI, false); sh.lineTo(-R, -0.24);
  const hole = new THREE.Path(); hole.absarc(0, 0, 0.95, 0.09, Math.PI - 0.09, false); hole.lineTo(0.945, 0.085); sh.holes.push(hole);
  const flat = new THREE.Group(); flat.rotation.x = -Math.PI / 2; g.add(flat);
  const body = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 90 }), glass("#d3ecff", 1.7), flat, 0, 0, 0.02); body.castShadow = false; body.renderOrder = 8;
  const tint = new THREE.Mesh(new THREE.ShapeGeometry(sh, 90), new THREE.MeshBasicMaterial({ color: "#7fb9e6", transparent: true, opacity: 0.16, depthWrite: false })); tint.position.z = 0.02; tint.renderOrder = 5; flat.add(tint);
  const sha = new THREE.Mesh(tint.geometry, new THREE.MeshBasicMaterial({ color: "#1b2a3a", transparent: true, opacity: 0.14, depthWrite: false })); sha.position.set(-0.05, -0.07, 0.004); sha.renderOrder = 4; flat.add(sha);
  const P = 440, t = tex(2048, 1160, (c) => {
    c.translate(1024, 1024); c.strokeStyle = c.fillStyle = "#10202f"; c.textAlign = "center"; c.textBaseline = "middle";
    const ln = (a, r0, r1, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(Math.cos(a) * r0 * P, -Math.sin(a) * r0 * P); c.lineTo(Math.cos(a) * r1 * P, -Math.sin(a) * r1 * P); c.stroke(); };
    for (let d = 0; d <= 180; d++) ln(d * D, d % 10 ? (d % 5 ? 2.07 : 2.0) : 1.94, 2.18, d % 10 ? 2 : 4);
    for (let d = 0; d <= 180; d += 10) {
      ln(d * D, 0.98, d % 90 ? 1.1 : 1.32, 3); const put = (v, r, px, col) => { c.save(); c.rotate(-d * D + Math.PI / 2); c.fillStyle = col; c.font = "700 " + px + "px 'Segoe UI', system-ui, sans-serif"; c.fillText(v, 0, -r * P); c.restore(); };
      if (d > 0 && d < 180) { put(180 - d, 1.80, 52, "#10202f"); put(d, 1.50, 62, "#c22a1f"); } else { c.font = "700 52px 'Segoe UI', system-ui, sans-serif"; const s = d ? -1 : 1; c.fillStyle = "#c22a1f"; c.fillText(d, s * 1.45 * P, -34); c.fillStyle = "#10202f"; c.fillText(180 - d, s * 1.79 * P, -34); }
    }
    c.lineWidth = 4; c.beginPath(); c.moveTo(-R * P, 0); c.lineTo(R * P, 0); c.moveTo(0, 60); c.lineTo(0, -70); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.stroke();
    c.lineWidth = 2; [1.65, 1.92].forEach((r) => { c.beginPath(); c.arc(0, 0, r * P, Math.PI, 0); c.stroke(); });
  });
  const d = decal(t, 2048 / P, 1160 / P); d.rotation.x = 0; d.position.set(0, (1024 - 580) / P, 0.095); d.renderOrder = 9; flat.add(d); return g;
}
function buildPencil() {   // tip at the origin, body along +y
  const g = new THREE.Group(), n = 6; mesh(cyl(0.012, 0.03, 0.09, 12), std("#26282c", { roughness: 0.4 }), g, 0, 0.045, 0).rotation.x = Math.PI;
  mesh(cyl(0.11, 0.03, 0.32, 6), real("wood", "#e6bd85"), g, 0, 0.25, 0); mesh(cyl(0.11, 0.11, 2.6, n), new THREE.MeshPhysicalMaterial({ color: "#e8a417", roughness: 0.3, clearcoat: 0.8, flatShading: true }), g, 0, 1.71, 0);
  mesh(cyl(0.113, 0.113, 0.26, 24), std("#c9ccd1", { metalness: 1, roughness: 0.3 }), g, 0, 3.14, 0); [3.06, 3.1, 3.18, 3.22].forEach((y) => { mesh(new THREE.TorusGeometry(0.113, 0.01, 8, 24), std("#aeb3ba", { metalness: 1, roughness: 0.35 }), g, 0, y, 0).rotation.x = Math.PI / 2; });
  mesh(cyl(0.095, 0.105, 0.2, 24), std("#dd7f86", { roughness: 0.9 }), g, 0, 3.36, 0); return g;
}
const SR = 2.05;
function slice(a0, a1) {   // one piece of pizza, angles in degrees
  const g = new THREE.Group(), nr = 40, nt = Math.max(16, Math.round((a1 - a0) / 2)), pos = [], idx = [], H = (u, a) => { const b = u < 0.84 ? 0 : Math.sin(Math.min(1, (u - 0.84) / 0.16) * Math.PI); return 0.13 + 0.02 * Math.sin(u * 9 + a * 5) * Math.cos(a * 7) + b * (0.15 + 0.025 * Math.sin(a * 11)) - (u > 0.985 ? 0.09 : 0); };
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= nt; j++) { const u = i / nr, a = lerp(a0, a1, j / nt) * D, r = u * SR * (1 + 0.012 * Math.sin(a * 9) + 0.01 * Math.sin(a * 5)); pos.push(Math.cos(a) * r, H(u, a), -Math.sin(a) * r); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < nt; j++) { const q = i * (nt + 1) + j; idx.push(q, q + nt + 1, q + 1, q + 1, q + nt + 1, q + nt + 2); }
  const wall = (pts, flip) => { const b = pos.length / 3; pts.forEach((p) => { pos.push(p[0], p[1], p[2], p[0], 0, p[2]); }); for (let k = 0; k < pts.length - 1; k++) { const q = b + k * 2; flip ? idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3) : idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } };
  const at = (i, j) => pos.slice((i * (nt + 1) + j) * 3, (i * (nt + 1) + j) * 3 + 3), A = [], B = [], C = []; for (let i = 0; i <= nr; i++) { A.push(at(i, 0)); B.push(at(i, nt)); } for (let j = 0; j <= nt; j++) C.push(at(nr, j)); wall(A, false); wall(B, true); wall(C, false);
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, real("protractorPizza", "#ffffff", { roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4, side: THREE.DoubleSide }), g);
  const mid = (a0 + a1) / 2 * D; g.userData.dir = V(Math.cos(mid), 0, -Math.sin(mid)); return g;
}
function toppings(g, spots) { // [angle, radius] of each salami; three basil leaves
  const sal = real("protractorSalami", "#8e2216", { roughness: 0.4, clearcoat: 0.4 }), leaf = new THREE.SphereGeometry(0.15, 14, 8); leaf.scale(1, 0.13, 0.55);
  spots.forEach(([a, r, l], k) => { const x = Math.cos(a * D) * r, z = -Math.sin(a * D) * r; if (l) { mesh(leaf, std(k % 2 ? "#3f7d2c" : "#4f9136", { roughness: 0.55 }), g, x, 0.19, z).rotation.set(0.15, a, 0.1); return; } const m = mesh(cyl(0.235, 0.25, 0.045, 36), sal, g, x, 0.17, z); m.rotation.set(0.05 * Math.sin(k), 0, 0.05 * Math.cos(k)); });
}

/** quadrilateral with the angles 75° (A), 70° (B), 100° (C) and 115° (D): side AB = 4.2, AD = 2.2, the other two sides follow from the angles. Its corners are torn off along ragged lines */
const QA = [0, 0], QB = [4.2, 0], QD = [2.2 * Math.cos(75 * D), 2.2 * Math.sin(75 * D)], qs = (() => { const c = [Math.cos(10 * D), Math.sin(10 * D)], b = [Math.cos(110 * D), Math.sin(110 * D)], x = QB[0] - QD[0], y = QB[1] - QD[1]; return (x * b[1] - y * b[0]) / (c[0] * b[1] - c[1] * b[0]); })(), QC = [QD[0] + qs * Math.cos(10 * D), QD[1] + qs * Math.sin(10 * D)], QUAD = [QA, QB, QC, QD];
const CORNER = QUAD.map((p, i) => { const dir = (q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / D, a = dir(QUAD[(i + 1) % 4]); let w = dir(QUAD[(i + 3) % 4]) - a; while (w < 0) w += 360; const R = rng(31 + i), rag = Array.from({ length: 27 }, (_, k) => 1.0 + (R() - 0.5) * (k % 26 ? 0.075 : 0.02)); return { p, a, w, edge: rag.map((r, k) => { const u = (a + w * k / 26) * D; return [Math.cos(u) * r, Math.sin(u) * r]; }) }; });

export default {
  id: "protractor", title: { en: "What do angles around a point add up to?", vi: "Các góc quanh một điểm cộng lại bằng bao nhiêu?" },
  scenes: [
    { name: "Question", dur: 8, en: "These four angles share one vertex. How many degrees are there altogether?", vi: "Bốn góc cùng chung một đỉnh. Cộng lại thì được bao nhiêu độ?", caps: [[0.8, 8, "What do <b>angles</b> around a point add up to?"]],
      cam: [[0, [2.6, 6.2, 7.4], [-0.2, 0, 0.4]], [8, [0.2, 8.4, 6.0], [-0.2, 0, 0.45]]] },
    { name: "Measure", dur: 14, stack: true, en: "Put the centre of the protractor on the vertex, with zero along one side. Then read the number at the other side.", vi: "Đặt tâm thước đúng đỉnh góc, vạch 0° trùng một cạnh, rồi đọc số ở cạnh kia.", caps: [[0.8, 7.6, "Put the centre on the <b>vertex</b>."], [7.8, 14, "Start at 0°. Read <b class='hi'>50°</b>."]],
      cam: [[0, [0.2, 7.0, 5.0], [0.2, 0, -0.5]], [7, [0.2, 6.6, 4.4], [0.1, 0, -0.75]], [10.4, [1.0, 4.2, 1.9], [0.85, 0, -0.95]], [14, [1.0, 4.2, 1.9], [0.85, 0, -0.95]]] },
    { name: "Straight line", dur: 11, en: "Angles on a straight line always add up to 180 degrees.", vi: "Các góc trên một đường thẳng cộng lại bằng 180°.", caps: [[0.8, 11, "On a straight line:"], [4.6, 11, "50° + 130° = <b>180°</b>"]],
      cam: [[0, [0.2, 6.4, 4.4], [0, 0, -0.75]], [11, [-0.2, 6.6, 4.0], [0, 0, -0.75]]] },
    { name: "Around a point", dur: 13, stack: true, en: "Two protractors together make a full circle. 180 plus 180 is 360 degrees.", vi: "Hai thước ghép lại thành một vòng tròn: 180° + 180° = 360°.", caps: [[0.8, 13, "Around a point:"], [6.8, 13, "50° + 130° + 110° + 70° = <b>360°</b>"]],
      cam: [[0, [0, 6.8, 4.0], [0, 0, -0.4]], [5, [0, 9.4, 4.6], [0, 0, 0.55]], [13, [0.6, 9.4, 4.4], [0, 0, 0.55]]] },
    { name: "Quadrilateral", dur: 16, flow: true, stack: true, en: "A quadrilateral has four straight sides and four angles. Tear off the corners, and they fit around one point exactly. This works for any quadrilateral.", vi: "Tứ giác có bốn cạnh thẳng và bốn góc. Xé bốn góc ra rồi ghép quanh một điểm: vừa khít một vòng. Tứ giác nào cũng vậy.", caps: [[0.8, 5.0, "A <b>quadrilateral</b> has four angles."], [5.2, 10.2, "Tear off the corners. Put them together."], [10.4, 16, "75° + 70° + 100° + 115° = <b>360°</b>"], [12.4, 16, "True for <b>any</b> quadrilateral"]],
      cam: [[0, [-2.6, 6.2, 4.6], [-1.5, 0, 0.1]], [4.6, [-1.5, 7.0, 3.6], [-1.4, 0, 0.1]], [8, [0.1, 8.4, 3.6], [0.05, 0, 0.35]], [10.2, [0.2, 8.4, 3.6], [0.1, 0, 0.35]], [13, [1.4, 6.4, 3.1], [1.25, 0, 0.42]], [16, [1.6, 6.4, 3.0], [1.3, 0, 0.42]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Three slices make a whole pizza. How many degrees is the missing angle?", ans: "It is 130 degrees!", vi: "Ba miếng ghép thành cả cái bánh. Miếng còn lại bao nhiêu độ?", caps: [[0.6, 10, "Three slices make a whole pizza."], [2.4, 10, "Find the <b>missing angle</b>."], [10.5, 14, "360° − 90° − 140° = <b class='big'>130°</b>"]],
      cam: [[0, [0.3, 6.6, 5.6], [0, 0, 0.15]], [14, [-0.3, 7.0, 5.0], [0, 0, 0.15]]] }
  ],
  async build(S) {
    const { scene } = S, desk = bench(22, 13, "#8d6240"); scene.add(desk);
    scene.background = backdrop((g) => radial(g, 480, 200, 640, [[0, "#6d6a62"], [0.5, "#3c3d40"], [1, "#17191d"]]));
    // ---- paper with the four angles
    const geo = new THREE.Group(); scene.add(geo); mesh(new THREE.BoxGeometry(7.4, 0.02, 5.6), real("protractorPaper", "#fbf8f0", { roughness: 0.95 }), geo, 0, 0.01, 0);
    const ink = std("#2b2d33", { roughness: 0.8 }), ray = (deg, L) => { const o = new THREE.Group(); o.position.y = 0.032; o.rotation.y = deg * D; geo.add(o); const b = mesh(new THREE.BoxGeometry(1, 0.006, 0.035), ink, o, 0.5, 0, 0); b.castShadow = false; o.userData.L = L; return o; };
    const rays = [ray(0, 2.9), ray(50, 2.45), ray(180, 2.9), ray(290, 2.3)], len = (o, p) => { o.visible = p > 0.002; o.scale.x = Math.max(0.002, p * o.userData.L); };
    const dot = mesh(cyl(0.055, 0.055, 0.012, 24), ink, geo, 0, 0.034, 0); dot.castShadow = false;
    const wedges = [[0, 50, "#f08a24"], [50, 130, "#2f8fd0"], [180, 110, "#49a35c"], [290, 70, "#c85a9c"]].map(([a, w, col], k) => {
      const n = w, m = new THREE.Mesh(new THREE.CircleGeometry(0.93, n, a * D, w * D), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.024; m.renderOrder = 1; geo.add(m);
      const c = card(w + "°", 0.62), t = (a + w / 2) * D; c.position.set(Math.cos(t) * 0.62, 0.13, -Math.sin(t) * 0.62); c.renderOrder = 12; geo.add(c); return { m, c, n };
    });
    const wedge = (k, p) => { const w = wedges[k]; w.m.visible = p > 0; w.m.geometry.setDrawRange(0, 3 * Math.round(w.n * p)); }, tag = (k, p) => { const c = wedges[k].c; c.visible = p > 0.01; c.scale.setScalar(Math.max(0.01, p)); };
    const pr = buildProtractor(), pr2 = buildProtractor(); geo.add(pr, pr2); pr2.rotation.y = Math.PI; const pen = buildPencil(); geo.add(pen);
    const rub = mesh(new THREE.BoxGeometry(0.8, 0.26, 0.4), std("#f3f1ec", { roughness: 0.9 }), scene, 4.5, 0.13, -1.2); rub.rotation.y = 0.4; mesh(new THREE.BoxGeometry(0.5, 0.27, 0.41), std("#2867a8", { roughness: 0.7 }), rub, 0.12, 0, 0);
    // ---- pizza on a round board
    const piz = new THREE.Group(); scene.add(piz); const plate = mesh(cyl(2.75, 2.7, 0.14, 96), real("wood", "#c99258", { roughness: 0.5, clearcoat: 0.2 }), piz, 0, 0.07, 0); plate.scale.set(1.0, 1, 1);
    const three = [];
    [[0, 90], [90, 230], [230, 360]].forEach(([a, b], i) => { const g = slice(a, b); piz.add(g); three.push(g); const T = []; for (let q = a + 13, k = 0; q < b - 9; q += 24, k++) { T.push([q, 1.42]); if (k % 2 === 0 && q + 12 < b - 12) T.push([q + 12, 1.1, 1]); } toppings(g, T); const m = (a + b) / 2 * D, c = card(["90°", "140°", "?"][i], 0.8, i === 2 ? "#c22a1f" : "#14283c"); c.position.set(Math.cos(m) * 0.86, 0.32, -Math.sin(m) * 0.86); g.add(c); if (i === 2) { g.userData.q = c; const d = card("130°", 0.95, "#c22a1f"); d.position.copy(c.position); g.add(d); g.userData.a = d; } });
    // ---- paper quadrilateral: the middle and its four corners, which move to the point J
    const qg = new THREE.Group(); scene.add(qg); const TH = 0.03, O = V(-3.55, 0.004, 1.35), J = V(2.3, 0.004, 0.25), craft = real("protractorPaper", "#f2c65a", { roughness: 0.92 }), sheet = (sh, par) => { const G = new THREE.ExtrudeGeometry(sh, { depth: TH, bevelEnabled: false }); G.rotateX(-Math.PI / 2); return mesh(G, craft, par); };
    const mid = new THREE.Shape(); CORNER.forEach((c, i) => { [...c.edge].reverse().forEach((e, k) => mid[i || k ? "lineTo" : "moveTo"](c.p[0] + e[0], c.p[1] + e[1])); }); mid.closePath(); const rest = sheet(mid, qg);
    const torn = (E, par) => { const s = new THREE.Shape(); E.forEach((e, k) => s[k ? "lineTo" : "moveTo"](e[0], e[1])); for (let k = E.length - 1; k >= 0; k--) { const r = 1 - 0.035 - 0.02 * ((k * 7) % 3) / 2; s.lineTo(E[k][0] * r, E[k][1] * r); } s.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: "#fff6df", roughness: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = TH + 0.002; m.receiveShadow = true; par.add(m); return m; };
    let turn = 0; const bits = CORNER.map((c, i) => { const g = new THREE.Group(); qg.add(g); const s = new THREE.Shape(); s.moveTo(0, 0); c.edge.forEach((e) => s.lineTo(e[0], e[1])); s.closePath(); sheet(s, g); const white = torn(c.edge, g), col = new THREE.Mesh(new THREE.CircleGeometry(0.84, 48, c.a * D, c.w * D), new THREE.MeshBasicMaterial({ color: ["#f08a24", "#2f8fd0", "#c85a9c", "#49a35c"][i], transparent: true, opacity: 0.85, depthWrite: false })); col.rotation.x = -Math.PI / 2; col.position.y = TH + 0.004; col.renderOrder = 1; g.add(col);
      const n = card(Math.round(c.w) + "°", 0.62); n.renderOrder = 12; qg.add(n); let r = turn - c.a; while (r > 180) r -= 360; while (r < -180) r += 360; turn += c.w; const h = (c.a + c.w / 2) * D; return { g, white, col, n, r: r * D, h, from: V(O.x + c.p[0], O.y, O.z - c.p[1]) }; });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.18, 120, 1, 0, turn * D), new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide, toneMapped: false })); ring.rotation.x = -Math.PI / 2; ring.position.copy(J).setY(0.02); qg.add(ring);

    return function frame(k, t) {
      const p = k >= 4; geo.visible = !p; piz.visible = k === 5; qg.visible = k === 4; rub.visible = !p; S.key.intensity = p ? 2.5 : 2.2; S.fill.intensity = 0.5; S.rim.intensity = 1.1; S.hemi.intensity = 0.5; scene.environmentIntensity = 0.5;
      if (k === 4) {
        rest.position.copy(O); bits.forEach((b, i) => {
          const pull = seg(t, 5.4 + i * 0.15, 6.4 + i * 0.15), go = seg(t, 6.8 + i * 0.7, 8.4 + i * 0.7), d = 0.16 * pull * (1 - go), a = seg(t, 1.2 + i * 0.6, 2.0 + i * 0.6), n = seg(t, 1.7 + i * 0.6, 2.3 + i * 0.6), h = b.h + b.r * go;
          b.g.position.copy(b.from).lerp(J, go); b.g.position.x -= Math.cos(b.h) * d; b.g.position.z += Math.sin(b.h) * d; b.g.position.y += 0.5 * Math.sin(go * Math.PI) + 0.02 * pull * (1 - go); b.g.rotation.y = b.r * go; b.white.visible = pull > 0.02;
          b.col.visible = a > 0.01; b.col.geometry.setDrawRange(0, 3 * Math.round(48 * a)); b.n.visible = n > 0.01; b.n.scale.setScalar(Math.max(0.01, n)); b.n.position.set(b.g.position.x + Math.cos(h) * 0.6, b.g.position.y + 0.12, b.g.position.z - Math.sin(h) * 0.6);
        });
        const c = seg(t, 10.6, 12.0); ring.visible = c > 0.01; ring.geometry.setDrawRange(0, 6 * Math.round(120 * c)); return;
      }
      if (p) {
        three.forEach((g) => { g.position.copy(g.userData.dir).multiplyScalar(0.16); g.position.y = 0.14; });
        const u = three[2].userData, a = k === 5 && t > 10; u.q.visible = !a; u.a.visible = a; return;
      }
      pr.position.set(0, 0, 0); pr.rotation.y = 0; pr2.visible = false; pen.visible = true; pen.position.set(3.3, 0.13, 2.3); pen.rotation.set(-1.545, 0, 0.03); let L = [1, 1, 1, 1], W = [1, 1, 1, 1], T = [0, 0, 0, 0];
      const draw = (deg, len, a, b) => { const q = seg(t, a, b), on = seg(t, a - 0.7, a) * (1 - seg(t, b, b + 0.9)); if (on > 0) { const r = q * len; pen.position.set(lerp(3.3, Math.cos(deg * D) * r, on), lerp(0.13, 0.05, on) + 0.5 * Math.sin(on * Math.PI), lerp(2.3, -Math.sin(deg * D) * r, on)); pen.rotation.set(lerp(-1.545, 0.35, on), 0, lerp(0.03, -0.55, on)); } return q; };
      if (k === 0) { pr.position.set(-2.1, 0, 2.55); pr.rotation.y = 0.3; }
      else if (k === 1) { L = [1, draw(50, 2.45, 1.2, 3.0), 0, 0]; const s = seg(t, 3.8, 6.4); pr.position.set(lerp(-4.6, 0, s), 0.5 * Math.sin(s * Math.PI), lerp(1.6, 0, s)); pr.rotation.y = lerp(0.5, 0, s); W = [seg(t, 7.4, 9.6), 0, 0, 0]; T = [seg(t, 9.8, 10.5), 0, 0, 0]; }
      else if (k === 2) { L = [1, 1, draw(180, 2.9, 1.0, 2.4), 0]; W = [1, seg(t, 2.8, 4.4), 0, 0]; T = [1, seg(t, 4.2, 4.9), 0, 0]; }
      else { L = [1, 1, 1, draw(290, 2.3, 1.0, 2.4)]; const s = seg(t, 2.8, 5); pr2.visible = true; pr2.position.set(lerp(-6.5, 0, s), 0, lerp(3.4, 0, s)); W = [1, 1, seg(t, 5, 6), seg(t, 5.8, 6.6)]; T = [1, 1, seg(t, 5.8, 6.4), seg(t, 6.5, 7.1)]; }
      rays.forEach((r, i) => len(r, L[i])); W.forEach((q, i) => wedge(i, q)); T.forEach((q, i) => tag(i, q));
    };
  }
};

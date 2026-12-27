// Film "What makes a shape symmetrical?" - Mathematics 7, topic 8.1 Identifying the symmetry of 2D shapes (reflectgrid).
import { THREE, V, seg, lin, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, glass, bench, backdrop, radial, studio } from "./core.js";

const D = Math.PI / 180;
LOOKS.reflectgridSand = `float n = fbm(q * 1.7), s = vn(q * 55.), w = .5 + .5 * sin(q.z * 5. + 3. * fbm(q * .9)); hgt = .012 * s + .03 * w * n; tint = mix(vec3(.80, .72, .62), vec3(1.08, 1.04, .98), n * .8 + .35 * s);`;
LOOKS.reflectgridStar = `vec2 c = cells(q * 7.5); float k = 1. - smoothstep(.10, .32, c.x), s = vn(q * 40.); hgt = .03 * k + .004 * s; tint = mix(vec3(.78, .62, .55) * (.8 + .4 * s), vec3(1.25, 1.75, 2.0), k * .85);`;
LOOKS.reflectgridWool = `float a = abs(fract(q.x * 5.) - .5), r = q.z * 5. + 1.6 * a, v = abs(fract(r) - .5) * 2., s = vn(vec3(q.x * 60., q.z * 25., 1.)); float y = (1. - v * v) * smoothstep(.0, .12, a) * smoothstep(.5, .4, a); hgt = .05 * y + .008 * s; tint = vec3(.35 + .75 * y) * (.85 + .3 * s);`;
LOOKS.reflectgridFur = `float n = vn(vec3(q.x * 50., q.y * 50., q.z * 16.)); hgt = .01 * n; tint = vec3(.6 + .9 * n);`;

function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function decal(t, w, h, o) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ map: t, transparent: true, depthWrite: false, toneMapped: false }, o))); m.rotation.x = -Math.PI / 2; return m; }
const card = (text, size = 0.8) => decal(tex(256, 256, (g) => { g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fillStyle = "#fffdf5"; g.beginPath(); g.arc(128, 124, 104, 0, 7); g.fill(); g.shadowColor = "transparent"; g.fillStyle = "#14283c"; g.font = "800 120px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 128, 130); }), size, size);
/** dashed line of symmetry through (0,0), half length L; show(p) draws it from one end to the other */
function dashed(L, color = "#ffffff", w = 0.05) {
  const g = new THREE.Group(), n = Math.round(L * 2 / 0.3), m = new THREE.MeshBasicMaterial({ color, toneMapped: false, depthTest: false, transparent: true }), a = [];
  for (let k = 0; k < n; k++) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, 0.004, 0.19), m); o.position.z = -L + (k + 0.5) * 2 * L / n; o.renderOrder = 20; g.add(o); a.push(o); }
  g.userData.show = (p) => { g.visible = p > 0; a.forEach((o, k) => { o.visible = k < p * n; }); }; return g;
}

// ---------------------------------------------------------------- blue morpho butterfly on a leaf
function wingTex() {   // right side; body line at the left edge, head at the top
  return tex(1024, 1280, (g) => {
    const fore = () => { g.beginPath(); g.moveTo(8, 520); g.bezierCurveTo(120, 330, 520, 60, 900, 40); g.bezierCurveTo(1010, 40, 1010, 130, 960, 240); g.bezierCurveTo(900, 400, 860, 520, 780, 640); g.bezierCurveTo(620, 720, 260, 690, 8, 620); g.closePath(); };
    const hind = () => { g.beginPath(); g.moveTo(8, 590); g.bezierCurveTo(260, 600, 560, 600, 740, 660); g.bezierCurveTo(840, 760, 800, 960, 680, 1090); g.bezierCurveTo(600, 1190, 470, 1230, 380, 1190); g.bezierCurveTo(230, 1110, 60, 900, 8, 730); g.closePath(); };
    const paint = (path, cx, cy, r, edge) => {
      g.save(); path(); g.clip(); g.fillStyle = "#0d0c12"; g.fillRect(0, 0, 1024, 1280); const l = g.createRadialGradient(cx, cy, 10, cx, cy, r); l.addColorStop(0, "#0a4aa8"); l.addColorStop(0.35, "#1479e0"); l.addColorStop(0.72, "#2fa8f5"); l.addColorStop(0.9, "#1560b8"); l.addColorStop(1, "rgba(10,14,30,0)"); g.fillStyle = l; g.fillRect(0, 0, 1024, 1280);
      g.strokeStyle = "rgba(6,12,34,.62)"; g.lineCap = "round"; for (let k = 0; k <= 7; k++) { const a = lerp(edge[0], edge[1], k / 7); g.lineWidth = 7 - 3 * Math.abs(k / 7 - 0.5); g.beginPath(); g.moveTo(20, cy); g.quadraticCurveTo(cx + Math.cos(a) * 260, cy + Math.sin(a - 0.12) * 260, cx + Math.cos(a) * 1050, cy + Math.sin(a) * 1050); g.stroke(); }
      const q = rng(5); g.globalAlpha = 0.10; for (let k = 0; k < 900; k++) { const a = lerp(edge[0], edge[1], q()), r0 = q() * 800; g.strokeStyle = k % 2 ? "#bfe6ff" : "#031433"; g.lineWidth = 2; g.beginPath(); g.moveTo(20 + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(20 + Math.cos(a) * (r0 + 60), cy + Math.sin(a) * (r0 + 60)); g.stroke(); } g.globalAlpha = 1;
      path(); g.strokeStyle = "#0b0a10"; g.lineWidth = 60; g.stroke(); g.restore();
    };
    paint(hind, 60, 690, 760, [0.05, 1.35]); paint(fore, 40, 570, 960, [-0.75, 0.12]);
    g.fillStyle = "#f4f7ff"; [[905, 110, 15], [900, 190, 13], [868, 280, 12], [838, 370, 11], [808, 460, 10], [772, 550, 10], [745, 800, 10], [720, 900, 10], [672, 1000, 10], [600, 1090, 10], [500, 1150, 10]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.75, 0.6, 0, 7); g.fill(); });
  });
}
function buildButterfly() {
  const g = new THREE.Group(), t = wingTex(), G = new THREE.PlaneGeometry(2.3, 2.875, 24, 30), p = G.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 1.15, y = p.getY(i); p.setXYZ(i, x, y, 0.10 * Math.sin(x * 1.25) + 0.015 * Math.sin(y * 4)); } G.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.42, sheen: 0.6, sheenColor: new THREE.Color("#5ab8ff"), emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.06 }), w = [];
  for (const s of [1, -1]) { const h = new THREE.Group(); g.add(h); const m = mesh(G, mat, h, 0.015, 0, 0.02); m.rotation.x = -Math.PI / 2; const f = new THREE.Group(); f.scale.x = s; f.add(h); g.add(f); w.push(h); }
  const fur = real("reflectgridFur", "#2a2119", { roughness: 0.9 }), part = (r, l, z, y) => { const o = mesh(sphere(1, 28, 20), fur, g, 0, y, z); o.scale.set(r, r, l); }; part(0.13, 0.33, -0.18, 0.1); part(0.085, 0.62, 0.62, 0.07); part(0.095, 0.1, -0.56, 0.12);
  const eye = std("#120d0a", { roughness: 0.15 }), an = std("#1c1512", { roughness: 0.6 });
  for (const s of [1, -1]) { mesh(sphere(0.045, 16, 12), eye, g, s * 0.075, 0.14, -0.6); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s * 0.03, 0.17, -0.63), V(s * 0.2, 0.3, -0.95), V(s * 0.42, 0.34, -1.3)]), 20, 0.011, 8), an, g); mesh(sphere(0.026, 10, 8), an, g, s * 0.425, 0.34, -1.31).scale.set(1, 1, 1.9); }
  return { g, fold(a) { w[0].rotation.z = w[1].rotation.z = a; } };
}
function buildLeaf() {
  const t = tex(1024, 640, (g) => {
    g.beginPath(); g.moveTo(10, 320); g.bezierCurveTo(200, -40, 720, 0, 1014, 320); g.bezierCurveTo(720, 640, 200, 680, 10, 320); g.closePath(); g.clip(); const l = g.createLinearGradient(0, 0, 1024, 640); l.addColorStop(0, "#5d9a38"); l.addColorStop(0.5, "#3f7f2c"); l.addColorStop(1, "#2f6a28"); g.fillStyle = l; g.fillRect(0, 0, 1024, 640);
    const q = rng(11); for (let k = 0; k < 1500; k++) { g.fillStyle = k % 2 ? "rgba(190,220,110,.10)" : "rgba(10,50,20,.10)"; g.beginPath(); g.arc(q() * 1024, q() * 640, 3 + q() * 13, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(206,226,140,.75)"; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 320); g.lineTo(1024, 320); g.stroke(); for (let k = 0; k < 12; k++) for (const s of [1, -1]) { const x = 40 + k * 80; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 320); g.quadraticCurveTo(x + 90, 320 + s * 90, x + 210, 320 + s * 330); g.stroke(); }
  });
  const G = new THREE.PlaneGeometry(9.4, 5.9, 60, 40), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.10 * Math.abs(y) - 0.012 * x * x + 0.03 * Math.sin((x - Math.abs(y)) * 4)); } G.computeVertexNormals();
  const m = mesh(G, new THREE.MeshPhysicalMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.62, clearcoat: 0.08, clearcoatRoughness: 0.5 }), null, 0, -0.16, 0); m.rotation.x = -Math.PI / 2; return m;
}
// ---------------------------------------------------------------- tiles
const HEART = ["....", ".rr.", "rpRr", "rRrr", ".rrr", "..rr", "...r", "...."], TS = 0.56;
function buildTiles(scene) {
  const g = new THREE.Group(); scene.add(g); const s = new THREE.Shape(), h = TS / 2 - 0.018, r = 0.03; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r); s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h); s.lineTo(-h + r, h); s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h);
  const G = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 4 }); G.rotateX(-Math.PI / 2);
  const glaze = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }), M = { r: glaze("#c0252f"), R: glaze("#a81a2b"), p: glaze("#f08a94") }, white = glaze("#e9e6dc"), x = (c) => (c - 3.5) * TS, z = (q) => (q - 3.5) * TS;
  mesh(new THREE.BoxGeometry(8 * TS + 0.08, 0.1, 8 * TS + 0.08), real("clay", "#8c8880", { roughness: 1 }), g, 0, 0.05, 0); const fr = real("wood", "#7a4e2d"); for (const k of [-1, 1]) { mesh(new THREE.BoxGeometry(8 * TS + 0.52, 0.26, 0.22), fr, g, 0, 0.13, k * (4 * TS + 0.15)); const o = mesh(new THREE.BoxGeometry(8 * TS + 0.08, 0.26, 0.22), fr, g, k * (4 * TS + 0.15), 0.13, 0); o.rotation.y = Math.PI / 2; }
  for (let q = 0; q < 8; q++) for (let c = 0; c < 8; c++) mesh(G, white, g, x(c), 0.08, z(q)); const moving = [];
  HEART.forEach((row, q) => [...row].forEach((ch, c) => { if (ch === ".") return; mesh(G, M[ch], g, x(c), 0.185, z(q)); const m = mesh(G, M[ch], g, 0, 0.185, z(q)); moving.push({ m, x: x(c), n: moving.length }); }));
  return { g, pose(t0, t) { moving.forEach((o) => { const a = seg(t, t0 + o.n * 0.24, t0 + o.n * 0.24 + 1.3), f = a * Math.PI; o.m.visible = a > 0.001; o.m.position.set(o.x * Math.cos(f), 0.185 + Math.abs(o.x) * Math.sin(f) * 0.8, o.m.position.z); o.m.rotation.z = -f; if (a > 0.5) { o.m.rotation.z = -f + Math.PI; } }); } };
}
// ---------------------------------------------------------------- starfish, snowflake, pinwheel
function starGeo() {
  const nr = 60, nt = 260, pos = [], idx = []; for (let i = 0; i <= nr; i++) for (let j = 0; j <= nt; j++) { const u = i / nr, a = j / nt * 2 * Math.PI, c = (1 + Math.cos(5 * a)) / 2, r = 1.95 * (0.27 + 0.73 * Math.pow(c, 2.1)) * u; pos.push(Math.sin(a) * r, 0.44 * Math.sqrt(Math.max(0, 1 - u * u)) * lerp(1, 0.35 + 0.35 * c, u), -Math.cos(a) * r); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < nt; j++) { const q = i * (nt + 1) + j; idx.push(q, q + 1, q + nt + 1, q + 1, q + nt + 2, q + nt + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
function snowflake() {
  const g = new THREE.Group(), ice = new THREE.MeshPhysicalMaterial({ color: "#dff3ff", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.86, flatShading: true, envMapIntensity: 2.2, emissive: "#8fc9ee", emissiveIntensity: 0.16 });
  const bar = (p, len, r, a, x, z) => { const o = mesh(cyl(r * 0.55, r, len, 6), ice, p); o.rotation.set(-Math.PI / 2, 0, 0, "YXZ"); o.rotation.y = a; o.scale.z = 0.6; o.position.set(x - Math.sin(a) * len / 2, 0.12, z - Math.cos(a) * len / 2); };
  const hex = (r, h, y, p, x = 0, z = 0) => mesh(cyl(r * 0.88, r, h, 6), ice, p, x, y, z); hex(0.42, 0.10, 0.12, g); hex(0.24, 0.10, 0.19, g);
  for (let k = 0; k < 6; k++) { const s = new THREE.Group(); s.rotation.y = k * Math.PI / 3; g.add(s); bar(s, 1.95, 0.085, 0, 0, -0.1); [[0.62, 0.42], [0.98, 0.62], [1.36, 0.46], [1.68, 0.24]].forEach(([d, l]) => { for (const q of [1, -1]) bar(s, l, 0.055, q * Math.PI / 3, 0, -d); }); hex(0.10, 0.09, 0.13, s, 0, -2.06); for (const q of [1, -1]) hex(0.065, 0.07, 0.12, s, q * (0.62 * Math.sin(Math.PI / 3) + 0.02), -0.98 - 0.32); }
  return g;
}
function pinwheel() {
  const g = new THREE.Group(), w = new THREE.Group(); w.rotation.x = -Math.PI / 2; w.position.y = 0.42; g.add(w); const mat = new THREE.MeshPhysicalMaterial({ color: "#e0572f", side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.25 }), N = 18, L = 2.05, pos = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const a = i / N, b = j / N, u = b * b; pos.push(a * L * (1 - 0.55 * u), b * L * (0.95 - 0.35 * a) * (1 - 0.35 * u), -0.03 - 0.33 * Math.sin(b * 1.9) * a); } for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const q = i * (N + 1) + j; idx.push(q, q + N + 1, q + N + 2, q, q + N + 2, q + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); for (let k = 0; k < 4; k++) mesh(G, mat, w).rotation.z = k * Math.PI / 2;
  const brass = std("#d9b45a", { metalness: 0.9, roughness: 0.3 }); mesh(cyl(0.02, 0.02, 0.5, 10), brass, g, 0, 0.25, 0); const cap = mesh(sphere(0.15, 28, 18), brass, g, 0, 0.45, 0); cap.scale.y = 0.55; g.userData.w = w; return g;
}

export default {
  id: "reflectgrid", title: { en: "What makes a shape symmetrical?", vi: "Thế nào là một hình có tính đối xứng?" },
  scenes: [
    { name: "Question", dur: 8, en: "Which line cuts this butterfly into two matching halves?", vi: "Đường nào chia con bướm thành hai nửa giống hệt nhau?", caps: [[0.8, 8, "Where is this butterfly's <b>line of symmetry</b>?"]],
      cam: [[0, [2.8, 4.6, 5.6], [0, 0, 0]], [8, [0.6, 6.4, 4.2], [0, 0, 0.05]]] },
    { name: "Fold", dur: 12, en: "Fold the shape along its line of symmetry. One half fits exactly on top of the other.", vi: "Gấp theo trục đối xứng: hai nửa chồng khít lên nhau.", caps: [[0.8, 12, "<b>Fold</b> along the line:"], [5.4, 12, "both halves fit exactly."]],
      cam: [[0, [0.4, 6.4, 4.2], [0, 0, 0.05]], [2.6, [0.4, 6.4, 4.2], [0, 0, 0.05]], [6.2, [3.3, 4.0, 6.6], [0, 0.95, 0]], [12, [4.6, 3.6, 5.9], [0, 0.95, 0]]] },
    { name: "Mirror image", dur: 13, en: "Every tile has an image on the other side. Both are the same distance from the line of symmetry.", vi: "Mỗi viên gạch có một ảnh ở bên kia, cách trục đối xứng đúng bằng như vậy.", caps: [[0.8, 13, "<b>Mirror image</b>: same distance from the line."]],
      cam: [[0, [-2.2, 5.6, 5.8], [0, 0, 0.25]], [9, [0.5, 8.2, 5.0], [0, 0, 0.2]], [13, [0.5, 8.2, 5.0], [0, 0, 0.2]]] },
    { name: "Rotational symmetry", dur: 14, en: "For rotational symmetry, count how many times the shape fits onto itself in one full turn. This starfish has order 5.", vi: "Đối xứng quay: đếm số lần hình trùng với chính nó khi quay một vòng. Sao biển này có bậc 5.", caps: [[0.8, 14, "Fits 5 times in one <b>full turn</b>:"], [9.8, 14, "<b class='hi'>order 5</b>"]],
      cam: [[0, [1.6, 5.8, 5.4], [0, 0, 0.3]], [14, [-0.6, 7.2, 4.6], [0, 0, 0.35]]] },
    { name: "Snowflake", dur: 10, en: "This perfect snowflake has 6 lines of symmetry and rotational symmetry of order 6.", vi: "Bông tuyết sáu cánh: 6 trục đối xứng và bậc đối xứng quay 6 (hình lí tưởng).", caps: [[0.8, 10, "Snowflake: <b>6 lines</b> of symmetry,"], [6.0, 10, "<b class='hi'>order 6</b>"]],
      cam: [[0, [-1.8, 5.6, 5.0], [0, 0, 0.25]], [10, [0.5, 7.2, 4.4], [0, 0, 0.35]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "How many lines of symmetry does this windmill have? What is its order of rotational symmetry?", ans: "No lines of symmetry, but order 4!", vi: "Chong chóng này có mấy trục đối xứng? Bậc đối xứng quay là mấy?", caps: [[0.6, 10, "How many <b>lines of symmetry</b>?"], [2.4, 10, "What <b class='hi'>order</b>?"], [10.5, 14, "No lines of symmetry. <b class='big'>Order 4!</b>"]],
      cam: [[0, [0.9, 9.0, 4.2], [0, 0.2, 0.05]], [14, [0, 9.6, 2.4], [0, 0.2, 0.05]]] }
  ],
  async build(S) {
    const { scene } = S, garden = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8fb46a"); l.addColorStop(0.6, "#3f6a35"); l.addColorStop(1, "#1d3a20"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(16px)"; const q = rng(4); for (let k = 0; k < 60; k++) { g.fillStyle = ["rgba(214,236,150,.30)", "rgba(30,70,34,.40)", "rgba(250,220,140,.22)", "rgba(236,140,170,.20)"][k % 4]; g.beginPath(); g.arc(q() * 960, q() * 540, 16 + q() * 50, 0, 7); g.fill(); } }), room = backdrop((g) => radial(g, 480, 200, 640, [[0, "#6d6a62"], [0.5, "#3c3d40"], [1, "#17191d"]])), blue = studio("#23456e", "#122845", "#081424");
    const fly = new THREE.Group(); scene.add(fly); const bf = buildButterfly(); fly.add(bf.g, buildLeaf()); bf.g.position.y = 0.06; const line = dashed(1.75); line.position.set(0, 0.5, 0.05); fly.add(line);
    const desk = bench(22, 13, "#8d6240"); scene.add(desk); const tiles = buildTiles(scene), tl = dashed(2.55, "#ffffff", 0.06); tl.position.y = 0.32; tiles.g.add(tl);
    const sea = new THREE.Group(); scene.add(sea); const sand = mesh(new THREE.PlaneGeometry(26, 20), real("reflectgridSand", "#d3b48a", { roughness: 0.95 }), sea); sand.geometry.rotateX(-Math.PI / 2); const star = mesh(starGeo(), real("reflectgridStar", "#d9592b", { roughness: 0.6 }), sea, 0, -0.02, 0);
    const shell = new THREE.LatheGeometry([[0.001, 0], [0.16, 0.03], [0.22, 0.09], [0.17, 0.15], [0.19, 0.2], [0.13, 0.27], [0.14, 0.32], [0.08, 0.39], [0.08, 0.43], [0.001, 0.52]].map((p) => new THREE.Vector2(...p)), 28); [[2.9, -1.5, 0.4, "#ecd9c0"], [-2.9, -1.2, 2.2, "#d9b8a0"], [-3.1, 1.3, 4, "#efe6d8"]].forEach(([x, z, a, c]) => { const m = mesh(shell, real("clay", c, { roughness: 0.5 }), sea, x, 0.16, z); m.rotation.set(0, a, 1.35, "YXZ"); });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 10, 40), new THREE.MeshBasicMaterial({ color: "#fff34d", toneMapped: false })); ring.rotation.x = Math.PI / 2; const hold = new THREE.Group(); hold.add(ring); ring.position.set(0, 0.24, -1.55); sea.add(hold);
    const pts = []; for (let j = 0; j <= 260; j++) { const a = j / 260 * 2 * Math.PI, c = (1 + Math.cos(5 * a)) / 2, r = 1.95 * (0.27 + 0.73 * Math.pow(c, 2.1)) + 0.07; pts.push(V(Math.sin(a) * r, 0.03, -Math.cos(a) * r)); } const outl = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 520, 0.022, 6, true), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), sea); outl.castShadow = false;
    const nums = [1, 2, 3, 4, 5].map((n) => { const c = card(String(n), 0.85); c.position.set(2.45, 0.3, 0.3); sea.add(c); return c; });
    const ice = new THREE.Group(); scene.add(ice); const wool = mesh(new THREE.PlaneGeometry(22, 18), real("reflectgridWool", "#2c4a80", { roughness: 1 }), ice); wool.geometry.rotateX(-Math.PI / 2); ice.add(snowflake()); const il = [0, 1, 2, 3, 4, 5].map((k) => { const d = dashed(2.35, "#ffd43b", 0.035); d.rotation.y = k * Math.PI / 6; d.position.y = 0.3; ice.add(d); return d; });
    const pin = pinwheel(); scene.add(pin);

    return function frame(k, t) {
      fly.visible = k < 2; tiles.g.visible = k === 2; sea.visible = k === 3; ice.visible = k === 4; pin.visible = k === 5; desk.visible = k === 2 || k === 5; scene.background = k < 2 ? garden : k === 4 ? blue : room;
      S.key.intensity = k === 4 ? 2.0 : 2.4; S.hemi.intensity = 0.5; S.rim.intensity = k < 2 || k === 4 ? 1.8 : 1.0; S.fill.intensity = 0.5; scene.environmentIntensity = k === 4 ? 0.7 : 0.5;
      if (k === 0) { bf.fold(0.16 + 0.10 * Math.sin(t * 1.3)); line.userData.show(0); }
      else if (k === 1) { line.userData.show(t < 5 ? seg(t, 0.6, 2.2) : 0); bf.fold(lerp(0.16, 1.5, seg(t, 2.8, 5.8))); }
      else if (k === 2) { tl.userData.show(seg(t, 0.4, 1.8)); tiles.pose(2.2, t); }
      else if (k === 3) { let a = 0, n = 0; for (let i = 0; i < 5; i++) { a += 72 * seg(t, 1.6 + i * 1.65, 2.8 + i * 1.65); if (t > 2.8 + i * 1.65) n = i + 1; } star.rotation.y = hold.rotation.y = -a * D; nums.forEach((c, i) => { c.visible = i === n - 1; c.scale.setScalar(c.visible ? 1 + 0.25 * (1 - seg(t, 2.8 + i * 1.65, 3.2 + i * 1.65)) : 1); }); }
      else if (k === 4) il.forEach((d, i) => d.userData.show(seg(t, 1.4 + i * 0.65, 2.5 + i * 0.65)));
      else { let a = 0; for (let i = 0; i < 4; i++) a += seg(t, 10.6 + i * 0.8, 11.2 + i * 0.8); pin.userData.w.rotation.z = -a * Math.PI / 2; }
    };
  }
};

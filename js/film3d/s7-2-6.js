// Film "What does CO₂ tell you?" - Science 7, topic 2.6 Compounds and formulae.
// Own examples: bubbles in a drink, burning charcoal, methane in natural gas; quiz: ammonia. (The book asks about water and sodium chloride.)
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, backdrop, bench, glass, vessel, NOISE } from "./core.js";
import { lathe, lump, glow, flame, fizz, lemonFace, steel, tube } from "./lab-metalacid.js";
import { rbox } from "./lab-dissolve.js";
import { canvasTex } from "./s8-5-1.js";
import { zoomWindow } from "./s7-2-3.js";

LOOKS.s726Coal = "float n = fbm(q * 6.); hgt = .05 * n; tint = mix(vec3(.5 + n), vec3(3.6, 3.7, 3.8), .5 * smoothstep(.5, .3, n));";
LOOKS.s726Iron = "float n = vn(q * 55.); hgt = .004 * n; tint = vec3(.8 + .35 * n);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), QA = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), Z = V(0, 0, 1);
const LIT = new THREE.Color("#ffa51f"), COL = { C: "#23262a", O: "#d8281c", H: "#f3f3ee", N: "#2a62d6" };
/** plastic balls of a model kit, one material per element */
export const atomMat = (e) => new THREE.MeshPhysicalMaterial({ color: COL[e], roughness: 0.26, clearcoat: 0.8, clearcoatRoughness: 0.12, emissive: COL[e], emissiveIntensity: 0.06 });

// ------------------------------------------------------------------ letter tiles
function tile(parent, ch, small) {
  const w = small ? 0.6 : 1.0, h = small ? 0.68 : 1.18, g = new THREE.Group(); parent.add(g); mesh(rbox(w, h, 0.24, 0.06), real("wood", "#dcb67c", { roughness: 0.5, clearcoat: 0.35 }), g, 0, h / 2, 0);
  const tx = canvasTex(400, 472, (c) => { c.fillStyle = "#f0d9ab"; c.fillRect(0, 0, 400, 472); c.fillStyle = "#23180f"; c.font = `700 ${small ? 400 : 370}px Georgia, serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(ch, 200, 252); }), m = std("#ffffff", { map: tx, emissiveMap: tx, emissive: "#ff9a10", emissiveIntensity: 0, roughness: 0.6 }); const f = mesh(new THREE.PlaneGeometry(w * 0.86, h * 0.86), m, g, 0, h / 2, 0.1215); f.castShadow = false; g.lit = (a) => { m.color.set("#ffffff").lerp(LIT, a); m.emissiveIntensity = 0.42 * a; }; return g;
}
// ------------------------------------------------------------------ fizzy drink
function drink(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 8, "#a87848")); const v = vessel([[0.5, 0.12], [0.56, 0.2], [0.62, 1.2], [0.68, 2.5]], { wall: 0.045, liquid: "#f2c94a", opacity: 0.5 }); g.add(v.g); v.fill(2.12);
  const ice = new THREE.MeshPhysicalMaterial({ color: "#f6fcff", roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.34, depthWrite: false, envMapIntensity: 2 }); for (const [x, y, z, a, b] of [[-0.2, 1.98, 0.12, 0.3, 0.5], [0.24, 1.92, -0.1, 0.8, -0.3], [0.02, 1.64, 0.1, -0.5, 0.9]]) { const m = mesh(rbox(0.4, 0.4, 0.4, 0.07), ice, g, x, y, z); m.rotation.set(a, b, a * b); m.castShadow = false; m.renderOrder = 4; }
  const fz = fizz(g, 260, 0.6, 7); const lem = new THREE.Group(); g.add(lem); lem.position.set(0.62, 2.55, 0.1); lem.rotation.set(0, -0.5, 0.15); const lf = lemonFace(); const rd = mesh(cyl(0.42, 0.42, 0.09, 56), std("#f2c62a", { roughness: 0.5 }), lem); rd.rotation.x = Math.PI / 2; for (const s of [1, -1]) { const p = mesh(new THREE.CircleGeometry(0.42, 56), std("#ffffff", { map: lf, roughness: 0.35 }), lem, 0, 0, s * 0.047); if (s < 0) p.rotation.y = Math.PI; }
  const st = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.3, 0.25, 0.1), V(-0.28, 2.2, -0.05), V(-0.55, 3.05, -0.1), V(-0.68, 3.25, -0.1), V(-1.15, 3.4, -0.1)]), 80, 0.065, 16), sm = canvasTex(64, 256, (c) => { c.fillStyle = "#fbfbf8"; c.fillRect(0, 0, 64, 256); c.fillStyle = "#d8362c"; for (let k = -1; k < 5; k++) { c.beginPath(); c.moveTo(0, k * 64); c.lineTo(64, k * 64 + 64); c.lineTo(64, k * 64 + 96); c.lineTo(0, k * 64 + 32); c.fill(); } }); sm.wrapS = sm.wrapT = THREE.RepeatWrapping; sm.rotation = Math.PI / 2; sm.repeat.set(1, 9); mesh(st, std("#ffffff", { map: sm, roughness: 0.4 }), g).renderOrder = 1;
  return { g, set(t) { fz.set(t + 5, 0.2, 2.12, 1, { src: 0.75, size: 0.03, speed: 0.55, foam: 1 }); } };
}
// ------------------------------------------------------------------ glowing charcoal
function charcoal(scene) {
  const g = new THREE.Group(); scene.add(g); const m = real("s726Coal", "#2a2422", { roughness: 0.95, emissive: "#ff3a08", emissiveIntensity: 2 }), o = m.onBeforeCompile, R = rng(12);
  m.onBeforeCompile = (s) => { o(s); s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "float hot = smoothstep(.47, .72, n); totalEmissiveRadiance *= hot * (1. + hot); totalEmissiveRadiance.g *= 1. + 2.4 * hot;"); }; m.customProgramCacheKey = () => "s726-hot";
  const iron = real("s726Iron", "#43484d", { metalness: 0.6, roughness: 0.55 }); lathe([[0.001, 0.12], [0.9, 0.12], [1.15, 0.2], [1.36, 0.5], [1.42, 0.52], [1.4, 0.44], [1.2, 0.12], [0.95, 0.02], [0.001, 0.0]], iron, g, 80); mesh(cyl(1.15, 1.0, 0.1, 48), real("s726Coal", "#9b948c", { roughness: 1 }), g, 0, 0.17, 0);
  const P = []; for (let l = 0; l < 3; l++) for (let k = 0; k < [9, 6, 2][l]; k++) { const a = k / [9, 6, 2][l] * 6.283 + l * 0.5, r = [0.7, 0.38, 0.16][l], c = mesh(lump(0.33, 20 + l * 10 + k, 3, 0.2), m, g, Math.cos(a) * r, 0.46 + l * 0.3, Math.sin(a) * r); c.rotation.set(R() * 3, R() * 3, R()); P.push(c); }
  const L = new THREE.PointLight("#ff6a22", 8, 8, 1.7); L.position.set(0, 1.9, 0.9); g.add(L); const fl = [flame(g, 0.24, 0.6, 0, 3), flame(g, 0.2, 0.5, 0, 8), flame(g, 0.18, 0.45, 0, 5)]; fl[0].position.set(-0.3, 1.0, 0.2); fl[1].position.set(0.35, 0.95, 0.1); fl[2].position.set(0.05, 1.15, -0.1); const gw = glow(g, "#ff5a18"); gw.position.set(0, 0.8, 0.4);
  return { g, set(t) { const f = 1 + 0.08 * Math.sin(t * 7) + 0.05 * Math.sin(t * 12.3); m.emissiveIntensity = 2.6 * f; L.intensity = 9 * f; gw.set(4.2, 0.28 * f); fl.forEach((q, i) => q.set(t + i * 3, 0.55 + 0.2 * Math.sin(t * 2 + i * 2))); } };
}
// ------------------------------------------------------------------ gas hob
export function hob(scene) {
  const g = new THREE.Group(); scene.add(g); mesh(rbox(16, 0.3, 9, 0.08), new THREE.MeshPhysicalMaterial({ color: "#272c32", roughness: 0.34, clearcoat: 1 }), g, 0, -0.15, 0); const iron = real("s726Iron", "#565c63", { metalness: 0.45, roughness: 0.55 }), al = std("#b9bfc4", { metalness: 0.7, roughness: 0.35 });
  lathe([[0.001, 0], [1.15, 0], [1.2, 0.03], [1.12, 0.06], [0.8, 0.07], [0.001, 0.07]], std("#c9ced2", { metalness: 0.75, roughness: 0.28 }), g, 80); lathe([[0.001, 0.05], [0.62, 0.05], [0.66, 0.1], [0.66, 0.3], [0.6, 0.33], [0.001, 0.33]], al, g, 72); lathe([[0.001, 0.32], [0.68, 0.32], [0.7, 0.36], [0.66, 0.41], [0.4, 0.44], [0.001, 0.445]], new THREE.MeshPhysicalMaterial({ color: "#1d2024", roughness: 0.6, clearcoat: 0.1 }), g, 72);
  const F = [], n = 26, slot = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.13, 0.03), std("#17191c"), n); for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * 6.283; M4.compose(A.set(Math.cos(a) * 0.655, 0.23, Math.sin(a) * 0.655), QA.setFromAxisAngle(V(0, 1, 0), -a), B.set(1, 1, 1)); slot.setMatrixAt(k, M4); const f = flame(g, 0.13, 0.72, 1, k + 1); f.position.set(Math.cos(a) * 0.76, 0.2, Math.sin(a) * 0.76); F.push(f); } g.add(slot);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, q = new THREE.Group(); q.rotation.y = a; g.add(q); mesh(rbox(1.15, 0.12, 0.13, 0.04), iron, q, 1.05, 0.88, 0); mesh(rbox(0.13, 0.86, 0.13, 0.04), iron, q, 1.58, 0.45, 0); }
  const gw = glow(g, "#3f7dff"); gw.position.set(0, 0.55, 0.9); const L = new THREE.PointLight("#4f8dff", 1.4, 4, 1.8); L.position.set(0, 0.7, 0); g.add(L); return { g, set(t) { F.forEach((f, k) => f.set(t + k, 0.72 + 0.05 * Math.sin(t * 9 + k * 2))); gw.set(3.6, 0.2); } };
}
// ------------------------------------------------------------------ cleaning spray
function spray(scene) {
  const g = new THREE.Group(); scene.add(g); const bt = lathe([[0.001, 0], [0.42, 0], [0.47, 0.05], [0.47, 1.05], [0.42, 1.3], [0.2, 1.55], [0.17, 1.62], [0.17, 1.75]], new THREE.MeshPhysicalMaterial({ color: "#58a9e0", roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.82, emissive: "#1c5f94", emissiveIntensity: 0.25 }), g, 64); bt.scale.z = 0.72; const w = std("#f4f6f7", { roughness: 0.35 }), r = std("#d8372c", { roughness: 0.4 });
  mesh(cyl(0.21, 0.23, 0.22, 40), r, g, 0, 1.78, 0); mesh(rbox(0.34, 0.3, 0.3, 0.07), w, g, -0.02, 2.02, 0); mesh(rbox(0.95, 0.24, 0.26, 0.09), w, g, -0.16, 2.24, 0); const nz = mesh(cyl(0.09, 0.09, 0.14, 24), r, g, -0.68, 2.25, 0); nz.rotation.z = Math.PI / 2; const tr = tube([[-0.34, 2.12, 0], [-0.46, 1.95, 0], [-0.44, 1.72, 0], [-0.52, 1.5, 0]], 0.055, r, g, 30, 12); tr.scale.z = 1.8;
  const lb = canvasTex(512, 420, (c) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, 512, 420); c.fillStyle = "#15518a"; c.fillRect(0, 0, 512, 120); c.fillRect(0, 380, 512, 40); c.font = "700 84px Arial"; c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "700 50px Arial"; c.fillText("GLASS CLEANER", 256, 84); c.fillStyle = "#15518a"; c.font = "700 96px Arial"; c.fillText("ammonia", 256, 285); }); const lm = mesh(new THREE.CylinderGeometry(0.478, 0.478, 0.75, 48, 1, true, -0.85, 1.7), std("#ffffff", { map: lb, roughness: 0.6 }), g, 0, 0.62, 0); lm.scale.z = 0.73; return g;
}

// ------------------------------------------------------------------ naming: sun cream with zinc oxide
function naming(desk) {
  const g = new THREE.Group(); desk.add(g);
  // the tube stands on its cap and is pressed flat at the top
  const T = new THREE.Group(); g.add(T); T.position.set(-2.3, 0, -0.55); T.rotation.y = 0.3; const N = 64, L = 30, H0 = 0.34, H1 = 1.98, P = [], UVs = [], I = []; for (let j = 0; j <= L; j++) { const v = j / L, e = smooth(0, 1, v), a = lerp(0.4, 0.56, e) * (1 - 0.35 * Math.pow(1 - clamp(v * 9), 2)), b = lerp(0.4, 0.028, e) * (1 - 0.35 * Math.pow(1 - clamp(v * 9), 2)); for (let i = 0; i <= N; i++) { const u = i / N * 6.2832; P.push(-Math.sin(u) * a, lerp(H0, H1, v), -Math.cos(u) * b); UVs.push(i / N, v); } }
  for (let j = 0; j < L; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i; I.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(UVs, 2)); G.setIndex(I); G.computeVertexNormals();
  const tx = canvasTex(1024, 640, (c) => { c.fillStyle = "#ffb21c"; c.fillRect(0, 0, 1024, 640); c.fillStyle = "#fff7e0"; c.fillRect(0, 0, 1024, 60); c.translate(512, 270); c.fillStyle = "#fff7e0"; for (let k = 0; k < 14; k++) { c.rotate(6.2832 / 14); c.beginPath(); c.moveTo(-13, -92); c.lineTo(13, -92); c.lineTo(0, -140); c.fill(); } c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.setTransform(1, 0, 0, 1, 0, 0); c.font = "700 130px Arial"; c.textAlign = "center"; c.fillText("50+", 512, 550); });
  mesh(G, new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.32, clearcoat: 0.6, side: THREE.DoubleSide }), T); mesh(rbox(1.14, 0.17, 0.075, 0.03), std("#fff3d6", { roughness: 0.4 }), T, 0, 2.02, 0); mesh(cyl(0.3, 0.33, 0.36, 48), std("#f7f4ec", { roughness: 0.35 }), T, 0, 0.18, 0);
  // a line of cream on a glass tile
  const til = mesh(rbox(2.3, 0.07, 0.95, 0.03), new THREE.MeshPhysicalMaterial({ color: "#7fb4bd", roughness: 0.12, clearcoat: 1 }), g, -0.1, 0.035, 0.72); til.receiveShadow = true; const pts = []; for (let k = 0; k <= 60; k++) { const u = k / 60; pts.push(V(lerp(-0.95, 0.8, u), 0.17 + 0.012 * Math.sin(u * 40), 0.72 + 0.25 * Math.sin(u * 22) * (1 - 0.35 * u))); }
  const cr = new THREE.MeshPhysicalMaterial({ color: "#fbfaf4", roughness: 0.38, clearcoat: 0.5, emissive: "#fff6e6", emissiveIntensity: 0.06 }), cv = new THREE.CatmullRomCurve3(pts), cg = new THREE.TubeGeometry(cv, 260, 0.105, 18), p = cg.attributes.position; { const c = V(0, 0, 0); for (let i = 0; i <= 260; i++) { cv.getPointAt(i / 260, c); const w = (0.92 + 0.05 * Math.sin(i * 0.33) + 0.05 * Math.sin(i * 0.9)) * Math.sqrt(clamp(Math.min(i / 14, (260 - i) / 40)) + 0.0004); for (let j = 0; j <= 18; j++) { const q = i * 19 + j; p.setXYZ(q, c.x + (p.getX(q) - c.x) * w, c.y + (p.getY(q) - c.y) * w, c.z + (p.getZ(q) - c.z) * w); } } cg.computeVertexNormals(); } mesh(cg, cr, g);
  const face = (draw) => canvasTex(720, 260, (c) => { c.fillStyle = "#f0d9ab"; c.fillRect(0, 0, 720, 260); c.font = "700 178px Georgia, serif"; c.textBaseline = "middle"; draw(c); }), plank = (x, front, back) => { const q = new THREE.Group(); g.add(q); q.position.set(x, 0, -1.3); mesh(rbox(1.62, 0.66, 0.2, 0.06), real("wood", "#dcb67c", { roughness: 0.5, clearcoat: 0.35 }), q); [front, back].forEach((t, i) => { if (!t) return; const f = mesh(new THREE.PlaneGeometry(1.5, 0.54), std("#ffffff", { map: t, roughness: 0.6 }), q, 0, 0, i ? -0.103 : 0.103); f.castShadow = false; if (i) f.rotation.x = Math.PI; }); return q; };
  const word = (parts) => face((c) => { let w = 0; parts.forEach(([t]) => { w += c.measureText(t).width; }); let x = 360 - w / 2; parts.forEach(([t, col]) => { c.fillStyle = col; c.fillText(t, x, 138); x += c.measureText(t).width; }); }), INK = "#23180f"; const a = plank(-0.86, word([["zinc", INK]])), b = plank(0.86, word([["oxygen", INK]]), word([["ox", INK], ["ide", "#d8480a"]]));
  return { g, set(t) { a.position.y = 1.455 + 2.4 * (1 - seg(t, 3.8, 5.2)); const f = seg(t, 8.0, 9.6); b.position.y = 1.455 + 2.4 * (1 - seg(t, 4.3, 5.7)) + 0.35 * Math.sin(3.1416 * f); b.rotation.x = -Math.PI * f; } };
}

export default {
  id: "s7-2-6", book: "s7", sec: "2.6", poster: 2, title: { en: "What does CO₂ tell you?", vi: "Công thức CO₂ cho em biết điều gì?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Bọt trong nước ngọt có ga là khí carbon dioxide. Công thức CO₂ nói lên điều gì?", caps: [[0.8, 8, "These bubbles are <b>CO₂</b>."], [3.0, 8, "What does that mean?"]],
      cam: [[0, [1.6, 2.5, 6.6], [0, 1.55, 0]], [8, [-0.4, 2.3, 6.0], [0, 1.34, 0]]] },
    { name: "Compound", dur: 15, flow: true, vi: "Than cháy: nguyên tử carbon (đen) liên kết với nguyên tử oxygen (đỏ) trong không khí. Mô hình phóng to rất nhiều.", caps: [[0.8, 7.2, "Charcoal burns: carbon atoms <b>bond</b> with oxygen atoms."], [7.9, 15, "Different atoms bonded: a <b class='hi'>compound</b>."]],
      cam: [[0, [0.3, 2.7, 6.6], [0, 1.18, 0]], [15, [-0.2, 2.5, 5.9], [0, 1.18, 0]]] },
    { name: "Formula", dur: 17, flow: true, vi: "Công thức gồm kí hiệu của các nguyên tố. Số nhỏ ở dưới cho biết số nguyên tử; không có số nghĩa là một nguyên tử.", caps: [[0.8, 4.4, "This is its <b>formula</b>."], [5.0, 9.6, "<b>C</b>, no number: <b>one</b> carbon atom."], [10.2, 17, "<b>O₂</b>: <b class='hi'>two</b> oxygen atoms."]],
      cam: [[0, [1.6, 2.6, 6.4], [0, 1.15, -0.4]], [5, [0.4, 2.5, 6.4], [0, 1.02, 0]], [17, [-0.5, 2.4, 6.1], [0, 1.02, 0]]] },
    { name: "Name", dur: 12, flow: true, vi: "Kem chống nắng này có zinc oxide (kẽm và oxygen). Tên kim loại đứng trước; hợp chất của hai nguyên tố thường có tên kết thúc bằng -ide.", caps: [[0.8, 4.2, "Some sun creams contain a zinc <b>compound</b>."], [4.8, 7.8, "The <b>metal</b> name comes first."], [8.4, 12, "Two elements: name often ends in <b class='hi'>-ide</b>."]],
      cam: [[0, [-1.6, 2.3, 5.6], [-1.1, 0.95, 0]], [4.4, [-0.2, 2.5, 6.6], [-0.35, 1.08, 0]], [12, [0.2, 2.4, 6.2], [-0.3, 1.08, 0]]] },
    { name: "Methane", dur: 13, flow: true, vi: "Khí thiên nhiên chủ yếu là methane. (Bình gas ở nhà thường chứa propane và butane.)", caps: [[0.8, 5.8, "Natural gas is mostly methane, <b>CH₄</b>."], [6.5, 13, "<b>One</b> carbon atom, <b class='hi'>four</b> hydrogen atoms."]],
      cam: [[0, [0.3, 3.1, 6.4], [0, 1.0, 0]], [13, [-0.2, 2.8, 5.8], [0, 1.02, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Ammonia có trong một số nước lau kính. Nhớ: không có số nghĩa là bao nhiêu nguyên tử?", caps: [[0.6, 10, "Ammonia is <b>NH₃</b>."], [2.4, 10, "How many atoms in one particle?"], [10.5, 14, "<b class='big'>4!</b> One N, three H."]],
      cam: [[0, [1.8, 2.3, 6.3], [0.2, 1.05, 0]], [10, [0.2, 2.2, 5.7], [0.1, 1.0, 0]], [10.01, [0.8, 2.6, 6.6], [0, 0.92, 0]], [14, [-0.2, 2.5, 6.3], [0, 0.92, 0]]] }
  ],
  async build(S) {
    const { scene } = S, dr = drink(scene), ch = charcoal(scene), hb = hob(scene), sp = spray(scene), W = zoomWindow(scene), desk = new THREE.Group(), nm = naming(desk); scene.add(desk); desk.add(bench(20, 8, "#7b5a40")); const step = mesh(rbox(3.4, 1.12, 0.75, 0.04), real("wood", "#5b3d28", { roughness: 0.45, clearcoat: 0.4 }), desk, 0, 0.56, -1.3);
    ch.g.position.x = -1.5; hb.g.position.x = -1.45; sp.position.set(-1.75, 0, -0.3); const nb = bench(20, 8, "#3b2f2a"); ch.g.add(nb);
    const warm = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8fb7a6"); l.addColorStop(0.6, "#6f9a8a"); l.addColorStop(1, "#3b5349"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(18px)"; const q = rng(3); for (let k = 0; k < 26; k++) { c.fillStyle = ["rgba(255,244,190,.35)", "rgba(200,235,190,.3)", "rgba(80,130,100,.35)"][k % 3]; c.beginPath(); c.arc(q() * 960, q() * 330, 20 + q() * 46, 0, 7); c.fill(); } }), dark = studio("#4c3a36", "#251c1c", "#0d0a0b"), cool = studio("#6c8490", "#3d515c", "#18242b");
    const co = [tile(desk, "C"), tile(desk, "O"), tile(desk, "2", true)], nh = [tile(desk, "N"), tile(desk, "H"), tile(desk, "3", true)]; const mats = { C: atomMat("C"), O: atomMat("O"), H: atomMat("H"), N: atomMat("N") };
    const bC = mesh(sphere(0.56, 56, 40), mats.C, desk), bO = [0, 1].map(() => mesh(sphere(0.52, 56, 40), mats.O, desk)), am = new THREE.Group(); desk.add(am); mesh(sphere(0.55, 56, 40), mats.N, am); const HP = []; for (let k = 0; k < 3; k++) { const a = k * 2.0944 + 1.5708, h = mesh(sphere(0.36, 48, 32), mats.H, am); HP.push(V(Math.cos(a) * 0.94, -0.333, Math.sin(a) * 0.94)); h.position.copy(HP[k]).multiplyScalar(0.68); }
    // inside the window: black lattice (charcoal), O2 arriving, CO2 leaving
    const inst = (r, e, n) => { const m = new THREE.InstancedMesh(sphere(r, 28, 20), mats[e], n); m.frustumCulled = false; W.g.add(m); return m; }, iC = inst(0.17, "C", 70), iO = inst(0.165, "O", 20), mC = inst(0.27, "C", 4), mH = inst(0.18, "H", 16);
    const EV = [[-1, 2.4, 0.5, -0.9, 1.75], [2, 4.4, 0.9, 1.0, 1.75], [0, 6.2, -0.9, -0.5, 1.75], [-3, 8.0, -0.6, -0.55, 0.72], [1, 9.9, 0.2, 0.55, 0.62]], OUT = 3.2, SX = 0.33, SY = -0.42, sites = []; for (let l = 0; l < 2; l++) for (let j = 0; j < 4; j++) for (let i = -4; i <= 4; i++) { const x = (i + (j % 2) * 0.5) * SX, y = SY - j * 0.285, ev = l === 0 && j === 0 ? EV.findIndex((e) => e[0] === i) : -1; if (Math.hypot(x, y) < 1.27) sites.push([x, y, 0.12 - l * 0.3, ev]); }
    const tet = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((p) => V(...p).normalize()), CH = [[0, 0.66, 0.1, 0], [-0.72, -0.38, 0, 2], [0.7, -0.42, 0.05, 4]], T0 = V(0, 0, 0), rim = (p) => 1 - smooth(1.34, 1.46, Math.hypot(p.x, p.y)), put = (m, i, p, k = 1) => { const s = k * rim(p); M4.compose(p, QI, B.set(s, s, s)); m.setMatrixAt(i, M4); };
    return function frame(K, t) {
      const nam = K === 3, k = nam ? 2 : K > 3 ? K - 1 : K; nm.g.visible = nam; if (nam) nm.set(t); // the old scenes keep their numbers
      const ans = k === 4 && t >= 10; dr.g.visible = k === 0; ch.g.visible = k === 1; hb.g.visible = k === 3; desk.visible = k === 2 || k === 4; sp.visible = k === 4 && !ans; scene.background = k === 0 ? warm : k === 1 ? dark : cool; W.place(0, 0, 0, 1, S.camera, null, 0, 0);
      S.key.intensity = k === 1 ? 1.3 : k === 3 ? 1.8 : 2.6; S.hemi.intensity = k === 1 ? 0.4 : 0.6; S.rim.intensity = k === 1 ? 1 : 2; S.fill.intensity = k === 1 ? 0.4 : 0.8; scene.environmentIntensity = k === 1 ? 0.5 : 0.85; iC.visible = iO.visible = k === 1; mC.visible = mH.visible = k === 3; mats.C.emissiveIntensity = k === 1 ? 0.35 : 0.06;
      co.forEach((q) => { q.visible = k === 2 && !nam; }); nh.forEach((q) => { q.visible = k === 4; }); bC.visible = bO[0].visible = bO[1].visible = k === 2 && !nam; am.visible = ans;
      step.visible = true; if (k === 0) dr.set(t);
      else if (k === 1) {
        ch.set(t); T0.set(-1.15, 0.95, 0.55); W.place(1.5, 1.42, 0.1, 0.82, S.camera, T0, 0.13); sites.forEach(([x, y, z, e], i) => { A.set(x, y, z); if (e >= 0) { const f = seg(t, EV[e][1], EV[e][1] + OUT); A.x = lerp(x, EV[e][3], f); A.y = lerp(y, EV[e][4], f); A.z = lerp(z, 0.25, clamp(f * 4)); } put(iC, i, A); });
        for (let i = sites.length; i < 70; i++) { M4.makeScale(0, 0, 0); iC.setMatrixAt(i, M4); }
        EV.forEach(([i, te, x0, x1, y1], n) => { const inn = seg(t, te - 2.4, te - 0.1), f = seg(t, te, te + OUT), bond = seg(t, te - 0.3, te + 0.25), sx = i * SX, a = (1 - inn) * 1.4 + 1.2 * f * (n % 2 ? 1 : -1), d = lerp(0.135, 0.285, bond); T0.set(lerp(x0, sx, inn), lerp(1.7, SY + 0.27, inn), 0.25); if (t >= te - 0.3) { T0.x = lerp(sx, x1, f); T0.y = lerp(lerp(SY + 0.27, SY, bond), y1, f); }
          for (const s of [-1, 1]) { A.set(T0.x + s * d * Math.cos(a), T0.y + s * d * Math.sin(a), 0.25); put(iO, n * 2 + (s > 0 ? 1 : 0), A); } }); for (let i = EV.length * 2; i < 20; i++) { M4.makeScale(0, 0, 0); iO.setMatrixAt(i, M4); }
        iC.instanceMatrix.needsUpdate = iO.instanceMatrix.needsUpdate = true;
      } else if (k === 2) {
        co[0].position.set(-0.92, 0, -1.3); co[1].position.set(0.14, 0, -1.3); co[2].position.set(0.99, 0, -1.15); co.forEach((q, i) => { q.rotation.x = -0.1; q.position.y = 1.12 + 2.2 * (1 - seg(t, 0.2 + i * 0.5, 1.5 + i * 0.5)); }); const c = seg(t, 5, 5.8), o = seg(t, 10.2, 11); co[0].lit(c * (1 - o)); co[1].lit(o); co[2].lit(o);
        const rc = seg(t, 5.0, 7.4), ro = seg(t, 10.4, 13); bC.position.set(0, 0.56, lerp(6.5, 0.35, rc)); bC.rotation.x = -(1 - rc) * 11; bO.forEach((b, i) => { const s = i ? 1 : -1; b.position.set(s * lerp(5.2, 0.83, ro), 0.56 - 0.0, 0.35); b.position.y = lerp(0.52, 0.56, seg(t, 12.4, 13)); b.rotation.z = -s * (1 - ro) * 8; });
      } else if (k === 3) {
        hb.set(t); T0.set(-0.95, 0.42, 0.62); W.place(1.5, 1.4, 0.1, 0.78, S.camera, T0, 0.13); CH.forEach(([x, y, z, p], i) => { T0.set(x + 0.05 * Math.sin(t * 0.8 + p), y + 0.05 * Math.cos(t * 0.7 + p), z); put(mC, i, T0); QA.setFromAxisAngle(A.set(0.3, 1, 0.2).normalize(), 0.35 * t + p); tet.forEach((d, j) => { A.copy(d).applyQuaternion(QA).multiplyScalar(0.36).add(T0); put(mH, i * 4 + j, A); }); }); M4.makeScale(0, 0, 0); mC.setMatrixAt(3, M4); for (let i = 12; i < 16; i++) mH.setMatrixAt(i, M4); mC.instanceMatrix.needsUpdate = mH.instanceMatrix.needsUpdate = true;
      } else {
        const x0 = ans ? 0 : 0.75; const y0 = ans ? 1.12 : 0, z0 = ans ? -1.3 : -0.3; step.visible = ans; nh[0].position.set(x0 - 0.95, y0, z0); nh[1].position.set(x0 + 0.12, y0, z0); nh[2].position.set(x0 + 0.98, y0, z0 + 0.15); nh.forEach((q) => { q.rotation.x = -0.1; q.lit(0); }); if (ans) { am.position.set(0, 0.587, 0.45); am.rotation.y = 0.2 * Math.sin((t - 10) * 0.8); }
      }
    };
  }
};

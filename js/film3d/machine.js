// Film "What does a function machine do?" - Mathematics 7, topic 9.4 Representing simple functions (machine).
import { THREE, V, seg, lin, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, glass, bench, backdrop, radial, UP } from "./core.js";
import { chip } from "./m8-8-2.js";

LOOKS.machinePaint = `float n = fbm(q * 3.), s = vn(q * 45.); float w = smoothstep(.62, .74, fbm(q * 6. + 3.)); hgt = .0012 * s + .002 * w; tint = mix(vec3(.88 + .18 * n), vec3(1.5, 1.1, .85), w * .35);`;
LOOKS.machineFloor = `float n = fbm(q * 1.1), s = vn(q * 30.); hgt = .003 * s; tint = vec3(.70 + .45 * n + .06 * s) * (abs(fract(q.x / 3.5) - .5) > .494 ? .55 : 1.);`;
LOOKS.machineBelt = `float s = vn(q * 60.); hgt = .003 * s; tint = vec3(.8 + .3 * s);`;
LOOKS.machineEgg = `float n = fbm(q * 5.), s = vn(q * 38.); hgt = .0012 * vn(q * 70.); tint = mix(vec3(.93, .88, .82), vec3(1.05), n * 1.2) * mix(1., .72, smoothstep(.80, .90, s));`;
LOOKS.machinePulp = `float n = fbm(q * 14.), s = vn(q * 60.); hgt = .008 * n + .003 * s; tint = vec3(.72 + .42 * n + .08 * s);`;

const TEXT = (g, s, x, y, px, col) => { g.fillStyle = col; g.font = "800 " + px + "px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rounded(w, h, r) { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.absarc(a - r, -b + r, r, -Math.PI / 2, 0); s.lineTo(a, b - r); s.absarc(a - r, b - r, r, 0, Math.PI / 2); s.lineTo(-a + r, b); s.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI); s.lineTo(-a, -b + r); s.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5); return s; }
const slab = (w, h, d, r = 0.1, bv = 0.04) => { const G = new THREE.ExtrudeGeometry(rounded(w - 2 * bv, h - 2 * bv, r), { depth: d - 2 * bv, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelSegments: 4, curveSegments: 10 }); G.translate(0, 0, -d / 2 + bv); return G; };

const BELT = 0.95, BW = 0.66, MW = 1.9, MH = 2.25, MD = 1.5;
function block(text) {   // wooden toy block with its number on the front and the top
  const g = new THREE.Group(); mesh(slab(BW, BW, BW, 0.07, 0.03), real("wood", "#dcb27a", { roughness: 0.5, clearcoat: 0.2 }), g, 0, BW / 2, 0); const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(256, 256, (c) => TEXT(c, text, 128, 140, text.length > 1 ? 170 : 200, text === "?" ? "#c0271c" : "#1a2c4a")) }), P = new THREE.PlaneGeometry(BW * 0.92, BW * 0.92);
  const f = new THREE.Mesh(P, m); f.position.set(0, BW / 2, BW / 2 + 0.004); g.add(f); const t = new THREE.Mesh(P, m); t.rotation.x = -Math.PI / 2; t.position.set(0, BW + 0.004, 0); g.add(t); return g;
}
function gearGeo(n, r, d) { const s = new THREE.Shape(), w = Math.PI / n; for (let k = 0; k < n; k++) { const a = 2 * k * w; [[a - 0.52 * w, r * 0.86], [a - 0.27 * w, r * 1.08], [a + 0.27 * w, r * 1.08], [a + 0.52 * w, r * 0.86]].forEach(([q, R], i) => (k || i ? s.lineTo(Math.cos(q) * R, Math.sin(q) * R) : s.moveTo(Math.cos(q) * R, Math.sin(q) * R))); } s.closePath(); for (let k = 0; k < 5; k++) { const h = new THREE.Path(), a = k * Math.PI * 0.4; h.absarc(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.17, 0, Math.PI * 2, true); s.holes.push(h); } return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 14 }); }
function buildMachine(color, front, back) {   // origin on the floor under the middle; plate shows front, or back when turned
  const g = new THREE.Group(), paint = real("machinePaint", color, { roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.25 }), steel = std("#aab0b6", { metalness: 0.95, roughness: 0.32 }), dark = std("#14171a", { roughness: 0.9 }), brass = std("#e8b04a", { metalness: 0.75, roughness: 0.3 });
  const y0 = BELT - 0.28, body = mesh(slab(MW, MH, MD, 0.16, 0.05), paint, g, 0, y0 + MH / 2, 0); body.name = "body"; for (const x of [-1, 1]) for (const z of [-1, 1]) { mesh(cyl(0.07, 0.07, y0, 20), steel, g, x * 0.78, y0 / 2, z * 0.55); mesh(cyl(0.13, 0.15, 0.06, 24), steel, g, x * 0.78, 0.03, z * 0.55); }
  for (const s of [-1, 1]) { const fr = mesh(new THREE.BoxGeometry(0.05, 0.98, 0.98), steel, g, s * (MW / 2 + 0.01), BELT + 0.44, 0); fr.castShadow = false; mesh(new THREE.BoxGeometry(0.06, 0.86, 0.86), dark, g, s * (MW / 2 + 0.012), BELT + 0.43, 0); for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.02, 0.8, 0.125), std("#2d3236", { roughness: 0.55 }), g, s * (MW / 2 + 0.055), BELT + 0.45, (k - 2.5) * 0.138); }
  const riv = new THREE.InstancedMesh(sphere(0.026, 12, 8), steel, 40), M = new THREE.Matrix4(); let n = 0; const add = (x, y) => riv.setMatrixAt(n++, M.makeTranslation(x, y, MD / 2)); for (let k = 0; k < 9; k++) { add(-0.8 + k * 0.2, y0 + 0.1); add(-0.8 + k * 0.2, y0 + MH - 0.1); } for (let k = 1; k < 10; k++) { add(-0.84, y0 + 0.1 + k * 0.205); add(0.84, y0 + 0.1 + k * 0.205); } riv.count = n; g.add(riv);
  // window with two gears
  const wy = y0 + 0.62; const win = mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.04, 56), std("#22282c", { roughness: 0.8 }), g, 0, wy, MD / 2 + 0.005); win.rotation.x = Math.PI / 2; const g1 = mesh(gearGeo(16, 0.235, 0.05), brass, g, -0.16, wy - 0.05, MD / 2 + 0.03), g2 = mesh(gearGeo(10, 0.147, 0.05), steel, g, 0.232, wy + 0.035, MD / 2 + 0.03); for (const o of [g1, g2]) { const h = mesh(cyl(0.035, 0.035, 0.12, 16), dark, g, o.position.x, o.position.y, MD / 2 + 0.06); h.rotation.x = Math.PI / 2; }
  mesh(new THREE.TorusGeometry(0.49, 0.045, 14, 64), steel, g, 0, wy, MD / 2 + 0.03); const pane = mesh(new THREE.CircleGeometry(0.47, 48), glass("#dff2f7", 0.7), g, 0, wy, MD / 2 + 0.13); pane.castShadow = false; pane.renderOrder = 6;
  // turning plate with the operation
  const plate = new THREE.Group(); plate.position.set(0, y0 + 1.62, MD / 2 + 0.05); g.add(plate); mesh(slab(1.5, 0.82, 0.06, 0.08, 0.015), std("#f6f1e2", { roughness: 0.5 }), plate); for (const [s, txt] of [[1, front], [-1, back]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.76), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(512, 270, (c) => TEXT(c, txt, 256, 146, 220, s > 0 ? "#b3231a" : "#14558f")) })); p.position.z = s * 0.034; if (s < 0) p.rotation.x = Math.PI; plate.add(p); }
  for (const s of [-1, 1]) { const b = mesh(cyl(0.045, 0.045, 0.1, 16), steel, g, s * 0.8, y0 + 1.62, MD / 2 + 0.05); b.rotation.z = Math.PI / 2; }
  // chimney pipe, lamp, gauge
  const top = y0 + MH; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.5, top - 0.05, -0.2), V(0.5, top + 0.3, -0.2), V(0.62, top + 0.45, -0.2), V(0.95, top + 0.47, -0.2)]), 30, 0.09, 18), real("brass", "#b06a3c", { metalness: 1, roughness: 0.35 }), g); mesh(cyl(0.13, 0.15, 0.08, 28), steel, g, 0.5, top + 0.03, -0.2);
  mesh(cyl(0.16, 0.18, 0.08, 28), steel, g, -0.45, top + 0.04, 0.1); const lamp = mesh(sphere(0.13, 28, 18), new THREE.MeshPhysicalMaterial({ color: "#ffb02e", emissive: "#ff9a1a", emissiveIntensity: 0.1, roughness: 0.2, clearcoat: 1 }), g, -0.45, top + 0.13, 0.1); lamp.scale.y = 1.15;
  g.userData = { plate, g1, g2, lamp }; return g;
}
function eggGeo() { const p = []; for (let k = 0; k <= 30; k++) { const a = k / 30 * Math.PI, y = -Math.cos(a); p.push(new THREE.Vector2(Math.max(0.0001, 0.195 * Math.sin(a) * (1 - 0.13 * y)), 0.262 * y)); } return new THREE.LatheGeometry(p, 28); }
const CELL = 0.5;
function trayGeo() { const w = 3 * CELL, d = 4 * CELL, G = new THREE.PlaneGeometry(w + 0.16, d + 0.16, 66, 88); G.rotateX(-Math.PI / 2); const p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = clamp((x + w / 2) / w) * 3, v = clamp((z + d / 2) / d) * 4, e = Math.max(Math.abs(x) - w / 2, Math.abs(z) - d / 2); p.setY(i, 0.23 + 0.115 * (Math.cos(u * 2 * Math.PI) + Math.cos(v * 2 * Math.PI)) * (e > 0 ? 0.25 : 1) - Math.max(0, e) * 0.6); } G.computeVertexNormals(); return G; }

const MUL = 4, MAPS = [1, 2, 3], MAX = 12, STEP = 0.68;   // the function × 4; numbers shown in the mapping diagram; the two number lines go from 0 to 12
const io = (a, b) => "<b class='lo'>Input</b> " + a + " <i>→</i> " + b, out = (c) => "<i>→</i> <b class='hi'>output</b> " + c;
export default {
  id: "machine", title: { en: "What does a function machine do?", vi: "Máy hàm số làm gì với một số?" },
  scenes: [
    { name: "Question", dur: 16, flow: true, stack: true, vi: "Máy hàm số một bước: số đưa vào gọi là input, số đi ra gọi là output. Máy này nhân mọi số với 4.", caps: [[0.8, 3.6, "What does a <b>function machine</b> do to a number?"], [3.8, 8.8, io(2, "× " + MUL)], [6.0, 8.8, out(2 * MUL)], [9.2, 16, io(5, "× " + MUL)], [13.4, 16, out(5 * MUL)]],
      cam: [[0, [-4.6, 2.8, 7.2], [-1.0, 1.55, 0]], [4, [-0.6, 2.6, 8.4], [0, 1.6, 0]], [16, [0.6, 2.6, 8.4], [0, 1.6, 0]]] },
    { name: "Mapping", dur: 13, flow: true, vi: "Biểu đồ ánh xạ: vẽ mũi tên từ mỗi input ở thước trên đến output của nó ở thước dưới. Vẫn là hàm số nhân 4.", caps: [[0.8, 4.0, "The same function in a <b>mapping diagram</b>"], ...MAPS.map((n, i) => [4.2 + i * 2.8, i < 2 ? 6.8 + i * 2.8 : 13, `${n} <b>maps</b> to <b class='hi'>${n * MUL}</b>`])],
      cam: [[0, [-2.2, 6.6, 7.6], [0, 0, 0.2]], [4, [-0.3, 9.5, 5.2], [0, 0, 0.12]], [13, [0.25, 9.6, 5.0], [0, 0, 0.12]]] },
    { name: "Two steps", dur: 12, vi: "Hai máy nối nhau: nhân 2 trước, rồi cộng 5.", caps: [[0.8, 12, "3 × 2 = <b class='lo'>6</b>"], [7.4, 12, "<i>→</i> 6 + 5 = <b class='hi'>11</b>"]],
      cam: [[0, [-1.6, 2.6, 8.8], [-0.5, 1.55, 0]], [12, [1.2, 2.6, 8.8], [0.2, 1.55, 0]]] },
    { name: "Backwards", dur: 14, vi: "Muốn tìm input thì đi ngược lại, dùng phép tính ngược: trừ 5, rồi chia 2.", caps: [[0.8, 14, "<b>Inverse operations</b>:"], [6.0, 14, "17 − 5 = 12,"], [9.8, 14, "12 ÷ 2 = <b class='lo'>6</b>"]],
      cam: [[0, [1.6, 2.6, 8.8], [0.3, 1.55, 0]], [14, [-1.0, 2.6, 8.8], [-0.2, 1.55, 0]]] },
    { name: "Egg trays", dur: 11, vi: "Mỗi khay 12 quả trứng. Số khay là input, số trứng là output.", caps: [[0.8, 11, "<b class='lo'>3 trays</b> <i>→</i> × 12"], [6.6, 11, "<i>→</i> <b class='hi'>36 eggs</b>"]],
      cam: [[0, [-2.2, 3.6, 5.6], [0, 0.1, 0.1]], [11, [1.4, 4.6, 5.0], [0, 0.1, 0.2]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, vi: "Output là 19. Hãy đi ngược lại để tìm input.", caps: [[0.6, 10, "× 2, then + 5. Output: 19."], [2.4, 10, "Find the <b>input</b>."], [10.5, 14, "19 − 5 = 14, 14 ÷ 2 = <b class='big'>7</b>"]],
      cam: [[0, [0.9, 2.6, 9.0], [0, 1.55, 0]], [14, [-0.9, 2.6, 9.0], [0, 1.55, 0]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S, hall = new THREE.Group(); scene.add(hall); const floor = mesh(new THREE.PlaneGeometry(50, 30), real("machineFloor", "#77797a", { roughness: 0.6, clearcoat: 0.15 }), hall); floor.geometry.rotateX(-Math.PI / 2);
    const bg = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#26323a"); l.addColorStop(0.55, "#4a5a60"); l.addColorStop(1, "#2a3034"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(10px)"; for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(224,238,240,.55)"; g.fillRect(40 + k * 160, 50, 96, 130); g.fillStyle = "rgba(40,55,62,.8)"; g.fillRect(84 + k * 160, 50, 8, 130); g.fillRect(40 + k * 160, 110, 96, 8); } g.fillStyle = "rgba(200,130,50,.35)"; g.fillRect(0, 230, 960, 16); }), room = backdrop((g) => radial(g, 480, 200, 640, [[0, "#7a746a"], [0.5, "#43413f"], [1, "#1a1a1b"]]));
    // conveyor
    const steel = std("#9ea5ab", { metalness: 0.9, roughness: 0.38 }), rubber = real("machineBelt", "#33373b", { roughness: 0.85 }); mesh(new THREE.BoxGeometry(11.4, 0.05, 0.92), rubber, hall, 0, BELT - 0.025, 0); mesh(new THREE.BoxGeometry(11.4, 0.05, 0.92), rubber, hall, 0, BELT - 0.3, 0);
    for (const z of [-1, 1]) mesh(new THREE.BoxGeometry(11.4, 0.2, 0.06), steel, hall, 0, BELT - 0.16, z * 0.5); const rol = [], rg = cyl(0.115, 0.115, 0.9, 24); rg.rotateX(Math.PI / 2); for (let k = 0; k <= 28; k++) rol.push(mesh(rg, steel, hall, -5.6 + k * 0.4, BELT - 0.16, 0)); for (const x of [-4.9, -2.9, 2.9, 4.9]) for (const z of [-1, 1]) mesh(cyl(0.05, 0.05, BELT - 0.2, 16), steel, hall, x, (BELT - 0.2) / 2, z * 0.5);
    const seams = Array.from({ length: 20 }, () => { const m = mesh(new THREE.BoxGeometry(0.03, 0.012, 0.9), std("#6d7378", { roughness: 0.8 }), hall, 0, BELT + 0.002, 0); m.castShadow = false; return m; });
    const M4 = buildMachine("#1f7a78", "× " + MUL, "÷ " + MUL), M2 = buildMachine("#1f7a78", "× 2", "÷ 2"), P5 = buildMachine("#c7842b", "+ 5", "− 5"); hall.add(M4, M2, P5); M2.position.x = -1.55; P5.position.x = 1.55;
    const B = {}; ["2", "3", "5", "6", "7", "8", "11", "12", "14", "17", "19", "20", "?"].forEach((s) => { B[s] = block(s); hall.add(B[s]); });
    // eggs
    const kit = new THREE.Group(); scene.add(kit); kit.add(bench(20, 12, "#9a744f")); const tg = trayGeo(), pulp = real("machinePulp", "#a7a39a", { roughness: 1, side: THREE.DoubleSide }); for (let k = 0; k < 3; k++) { mesh(tg, pulp, kit, (k - 1) * 1.95, 0.02, 0); } const eg = eggGeo(), eggs = []; for (let k = 0; k < 36; k++) { const tr = Math.floor(k / 12), n = k % 12, m = mesh(eg, real("machineEgg", ["#cf9164", "#d9a077", "#c4855a", "#e0b08c"][(k * 7) % 4], { roughness: 0.5 }), kit); m.rotation.set(0.05 * Math.sin(k * 3), k, 0.05 * Math.cos(k * 5)); eggs.push({ m, x: (tr - 1) * 1.95 + (n % 3 - 1) * CELL, z: (Math.floor(n / 3) - 1.5) * CELL, t: 1.4 + tr * 1.6 + n * 0.09 }); }

    // mapping diagram: two wooden number lines and one arrow for each input
    const map = new THREE.Group(); scene.add(map); map.add(bench(26, 14, "#6f4a35")); const RL = MAX * STEP + 0.9, RD = 1.0, RZ = [-1.55, 1.55], xOf = (n) => (n - MAX / 2) * STEP, edge = (i) => RZ[i] + (i ? -1 : 1) * RD / 2; const GR = new THREE.ExtrudeGeometry(rounded(RL - 0.06, RD - 0.06, 0.08), { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); GR.rotateX(-Math.PI / 2); GR.translate(0, 0.03, 0);
    RZ.forEach((z, i) => { mesh(GR, real("wood", i ? "#e9c38c" : "#f0d3a4", { roughness: 0.5, clearcoat: 0.25 }), map, 0, 0, z); const q = 2048 / RL, p = new THREE.Mesh(new THREE.PlaneGeometry(RL, RD), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(2048, Math.round(RD * q), (c) => { const H = RD * q; for (let n = 0; n <= MAX; n++) { const x = (xOf(n) + RL / 2) * q; c.fillStyle = "#1b1510"; c.fillRect(x - 4, i ? 0 : H * 0.72, 8, H * 0.28); TEXT(c, String(n), x, i ? H * 0.58 : H * 0.44, 96, MAPS.includes(i ? n / MUL : n) ? (i ? "#a34700" : "#14558f") : "#1b1510"); } }) })); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.142, z); map.add(p); });
    const links = MAPS.map((n, i) => { const g = new THREE.Group(); map.add(g); const a = V(xOf(n), 0.17, edge(0)), b = V(xOf(n * MUL), 0.17, edge(1)), L = a.distanceTo(b), M = new THREE.MeshBasicMaterial({ color: ["#ffd43b", "#5cd6ff", "#ff9bd2"][i], toneMapped: false }), line = mesh(cyl(0.035, 0.035, 1, 14), M, g), head = mesh(cyl(0, 0.12, 0.3, 20), M, g), dots = [mesh(sphere(0.08, 20, 14), M, g), mesh(sphere(0.08, 20, 14), M, g, 0, L, 0)]; g.position.copy(a); g.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); g.traverse((o) => { o.castShadow = o.receiveShadow = false; }); return { show(p) { g.visible = p > 0.01; line.scale.y = Math.max(0.001, L * p); line.position.y = L * p / 2; head.position.y = Math.min(L * 0.55, L * p); dots[1].visible = p > 0.99; } }; });
    const names = [["input", "#14558f"], ["output", "#a34700"]].map(([s, bg]) => chip(map, s, { h: 0.085, bg }));

    /** a ride: list of [number, machine x] ; the block changes at each machine */
    const ride = (names, stops, x0, x1, p) => { const x = lerp(x0, x1, p), dir = Math.sign(x1 - x0); let k = 0; stops.forEach((s) => { if ((x - s) * dir > 0) k++; }); if (p > 0 && p < 1) { const b = B[names[k]]; b.visible = true; b.position.set(x, BELT, 0); } return x; };
    const work = (m, x, turn, flip) => { const u = m.userData, near = clamp(1.5 - Math.abs(x - m.position.x)); u.g1.rotation.z = turn; u.g2.rotation.z = -turn * 1.6 + 0.16; u.lamp.material.emissiveIntensity = 0.1 + 2.6 * near; u.plate.rotation.x = flip * Math.PI; };
    return function frame(k, t) {
      const e = k === 4; hall.visible = !e; kit.visible = e; const mp = k === 1; map.visible = mp; if (mp) hall.visible = false; scene.background = e || mp ? room : bg; S.key.intensity = 2.5; S.hemi.intensity = 0.55; S.rim.intensity = e ? 1.0 : 1.8; S.fill.intensity = 0.7; scene.environmentIntensity = 0.7;
      if (e) { eggs.forEach((q) => { const a = seg(t, q.t, q.t + 0.9); q.m.visible = a > 0; q.m.position.set(q.x, 0.31 + (1 - a) * 2.4, q.z); }); return; }
      if (mp) { links.forEach((l, i) => l.show(seg(t, 4.4 + i * 2.8, 5.9 + i * 2.8))); names.forEach((c, i) => c.at(cam, V(-3.55, 0.2, RZ[i] + (i ? 0.88 : -0.86)), seg(t, 1.2 + i * 0.7, 1.8 + i * 0.7))); return; }
      Object.values(B).forEach((b) => { b.visible = false; }); const one = k === 0; M4.visible = one; M2.visible = P5.visible = !one; let x = -9, move = 0, flip = 0;
      if (k === 0) { move = t; x = t < 9 ? ride(["2", "8"], [0], -4.4, 4.9, lin(t, 1.0, 9.0)) : ride(["5", "20"], [0], -4.9, 4.4, lin(t, 9.0, 16.2)); }
      else if (k === 2) { move = t; x = ride(["3", "6", "11"], [-1.55, 1.55], -4.3, 3.6, clamp(lin(t, -0.4, 11.4) * 0.999 + 0.0005)); }
      else if (k === 3) { flip = seg(t, 1.0, 2.6); move = -Math.max(0, t - 2.6); if (t < 2.7) { B["17"].visible = true; B["17"].position.set(3.6, BELT, 0); x = 3.6; } else x = ride(["17", "12", "6"], [1.55, -1.55], 3.6, -3.5, clamp(lin(t, 2.6, 12.6) * 0.999 + 0.0005)); }
      else { flip = seg(t, 9.9, 10.5); const p = lin(t, 10.4, 13.2); move = -p * 2.8 * 2.4; if (p === 0) { B["19"].visible = true; B["19"].position.set(3.6, BELT, 0); B["?"].visible = true; B["?"].position.set(-3.6, BELT, 0); x = 9; } else x = ride(["19", "14", "7"], [1.55, -1.55], 3.6, -3.6, clamp(seg(t, 10.4, 13.2) * 0.999 + 0.0005)); }
      const v = move * 0.83; seams.forEach((s, i) => { s.position.x = -5.6 + ((i * 0.56 + v) % 11.2 + 11.2) % 11.2; }); rol.forEach((r) => { r.rotation.z = -v / 0.115; }); [M4, M2, P5].forEach((m) => work(m, x, -move * 0.9, m === M4 ? 0 : flip));
    };
  }
};

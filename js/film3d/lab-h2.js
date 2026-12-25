// Film "Which gas is it?" - Science 7, topic 8.1 Simple chemical reactions: metal with acid, test for hydrogen (lab-h2).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, backdrop, testTube, dots, bench } from "./core.js";
import { lathe, tube, steel, hump, glow, flame, smoke, fizz, rack, safetyGlasses, splint, pourer, strip } from "./lab-metalacid.js";

const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), BASE = 0.32, ACID = 0.98, TOP = BASE + 2.15;
// ------------------------------------------------------------------ a gloved hand: rounded bones melted together, then turned into a surface
LOOKS.labH2Glove = "float w = fbm(vec3(q.x * 5., q.y * 8., q.z * 5.)), l = vn(vec3(q.x * 26., q.y * 9., q.z * 11.)), f = vn(q * 90.); hgt = .011 * w + .004 * l + .0008 * f; tint = vec3(.90 + .16 * w);";
/** bones: [x0, y0, z0, r0, x1, y1, z1, r1]; box: [min, max]; returns a smooth mesh geometry (surface nets) */
export function melt(bones, lo, hi, h, k = 0.09) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, F = new Float32Array(nx * ny * nz), B = bones.map((b) => { const dx = b[4] - b[0], dy = b[5] - b[1], dz = b[6] - b[2]; return [...b, dx, dy, dz, 1 / Math.max(1e-9, dx * dx + dy * dy + dz * dz)]; });
  const f = (x, y, z) => { let d = 9; for (const b of B) { const px = x - b[0], py = y - b[1], pz = z - b[2], t = clamp((px * b[8] + py * b[9] + pz * b[10]) * b[11]), e = Math.hypot(px - b[8] * t, py - b[9] * t, pz - b[10] * t) - lerp(b[3], b[7], t), g = Math.max(0, k - Math.abs(d - e)) / k; d = Math.min(d, e) - g * g * k * 0.25; } return d; };
  let n = 0; for (let c = 0; c < nz; c++) for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) F[n++] = f(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [], at = (a, b, c) => a + nx * (b + ny * c), E = []; for (let i = 0; i < 8; i++) for (const d of [1, 2, 4]) if (!(i & d)) E.push([i, i | d]);
  for (let c = 0; c < nz - 1; c++) for (let b = 0; b < ny - 1; b++) for (let a = 0; a < nx - 1; a++) { const v = []; let m = 0; for (let i = 0; i < 8; i++) { v[i] = F[at(a + (i & 1), b + (i >> 1 & 1), c + (i >> 2))]; if (v[i] < 0) m++; } if (!m || m === 8) continue; let x = 0, y = 0, z = 0, q = 0; for (const [i, j] of E) if (v[i] < 0 !== v[j] < 0) { const t = v[i] / (v[i] - v[j]); x += lerp(i & 1, j & 1, t); y += lerp(i >> 1 & 1, j >> 1 & 1, t); z += lerp(i >> 2, j >> 2, t); q++; } id[at(a, b, c)] = pos.length / 3; pos.push(lo[0] + (a + x / q) * h, lo[1] + (b + y / q) * h, lo[2] + (c + z / q) * h); }
  const quad = (a, b, c, d, s) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; s ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let c = 1; c < nz - 1; c++) for (let b = 1; b < ny - 1; b++) for (let a = 1; a < nx - 1; a++) { const o = F[at(a, b, c)] < 0; if (o !== F[at(a + 1, b, c)] < 0) quad(id[at(a, b - 1, c - 1)], id[at(a, b, c - 1)], id[at(a, b, c)], id[at(a, b - 1, c)], o); if (o !== F[at(a, b + 1, c)] < 0) quad(id[at(a - 1, b, c - 1)], id[at(a - 1, b, c)], id[at(a, b, c)], id[at(a, b, c - 1)], o); if (o !== F[at(a, b, c + 1)] < 0) quad(id[at(a - 1, b - 1, c)], id[at(a, b - 1, c)], id[at(a, b, c)], id[at(a - 1, b, c)], o); }
  const N = [], e = h * 0.7; for (let i = 0; i < pos.length; i += 3) { const x = pos[i], y = pos[i + 1], z = pos[i + 2]; V1.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); N.push(V1.x, V1.y, V1.z); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); G.setIndex(idx); return G;
}
/** gloved right hand pointing to -x; the pad of the pointing finger is at the origin and presses down */
export function pointingHand(parent, hq = true) {
  const g = new THREE.Group(); parent.add(g); const b = [], R = 0.165, line = (p) => { for (let i = 1; i < p.length; i++) b.push([...p[i - 1], ...p[i]]); };
  line([[0.0, 0.15, 0, 0.15], [0.26, 0.42, 0, 0.158], [0.68, 0.68, 0, 0.172], [1.22, 0.72, 0, 0.2]]);
  [[-0.35, 0.03, 0.172], [-0.70, 0.0, 0.165], [-1.02, -0.05, 0.145]].forEach(([z, y, r]) => line([[1.2, 0.72 + y, z, r + 0.03], [0.70, 0.66 + y, z, r + 0.012], [0.66, 0.28 + y, z, r], [0.98, 0.19 + y, z * 0.97, r - 0.01]]));
  [0, -0.35, -0.7, -1.0].forEach((z, i) => line([[1.22, 0.71 - i * 0.015, z, 0.2], [1.75, 0.78, z * 0.92 - 0.02, 0.25], [2.25, 0.92, lerp(z, -0.45, 0.5), 0.27]])); line([[1.6, 0.6, -0.5, 0.26], [2.2, 0.85, -0.45, 0.32]]);
  line([[2.1, 0.78, -0.1, 0.24], [1.68, 0.44, 0.16, 0.22], [1.28, 0.28, 0.14, 0.18], [0.93, 0.33, 0.05, 0.155]]); line([[2.2, 0.92, -0.45, 0.36], [3.3, 1.42, -0.5, 0.42]]);
  mesh(melt(b, [-0.25, -0.12, -1.35], [3.1, 1.75, 0.5], hq ? 0.036 : 0.055), real("labH2Glove", "#2f7fd0", { roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.4 }), g);
  const c = new THREE.Group(); g.add(c); c.position.set(2.95, 1.26, -0.48); c.rotation.z = -Math.PI / 2 + 0.43; const cuff = mesh(new THREE.TorusGeometry(0.44, 0.035, 12, 60), real("labH2Glove", "#2f7fd0", { roughness: 0.42 }), c); cuff.rotation.x = Math.PI / 2; lathe([[0.40, -0.1], [0.5, 0.05], [0.56, 0.6], [0.62, 2.4]], std("#eef1f3", { roughness: 0.85, side: THREE.DoubleSide }), c, 48); return g;
}

// ------------------------------------------------------------------ rocket
function sky() { return backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#2f67a8"); l.addColorStop(0.55, "#8db9dc"); l.addColorStop(0.8, "#f0d9bd"); l.addColorStop(1, "#d9b795"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const q = rng(5); for (let k = 0; k < 26; k++) { c.fillStyle = "rgba(255,250,244,.22)"; c.beginPath(); c.ellipse(q() * 960, 230 + q() * 170, 60 + q() * 110, 6 + q() * 12, 0, 0, 7); c.fill(); } }); }
LOOKS.labH2Foam = "float n = fbm(q * 7.), a = vn(vec3(q.x * 3., q.y * 34., q.z * 3.)); hgt = .004 * n; tint = vec3(.86 + .22 * n + .05 * a);";
LOOKS.labH2Land = "float n = fbm(q * 1.3), f = vn(q * 7.); hgt = .02 * n; tint = mix(vec3(.55, .62, .45), vec3(1.05, 1., .9), n * 1.3) * (.85 + .2 * f);";
function buildRocket(scene) {
  const g = new THREE.Group(); scene.add(g); const r = new THREE.Group(); g.add(r); const white = std("#f3f4f5", { roughness: 0.42 }), foam = real("labH2Foam", "#d07a35", { roughness: 0.85 }), dark = std("#2a2e33", { roughness: 0.6, metalness: 0.4 }), st = steel("#8d949a", 0.4);
  lathe([[0.001, 0.62], [0.36, 0.62], [0.38, 0.7], [0.38, 3.2]], foam, r, 64); lathe([[0.382, 3.2], [0.386, 3.22], [0.386, 3.5], [0.38, 3.52], [0.30, 3.7]], dark, r, 64); lathe([[0.30, 3.68], [0.302, 4.35], [0.36, 4.5], [0.365, 5.0], [0.33, 5.3], [0.24, 5.6], [0.12, 5.82], [0.03, 5.9], [0.001, 5.905]], white, r, 64, 0);
  for (const s of [-1, 1]) { const b = new THREE.Group(); r.add(b); b.position.set(s * 0.53, 0, 0); lathe([[0.001, 0.55], [0.13, 0.55], [0.15, 0.62], [0.15, 2.75], [0.12, 2.95], [0.05, 3.14], [0.001, 3.17]], white, b, 40); for (const y of [0.95, 1.7, 2.45]) lathe([[0.152, y], [0.156, y], [0.156, y + 0.04], [0.152, y + 0.04]], dark, b, 40); mesh(new THREE.BoxGeometry(0.1, 0.06, 0.08), dark, r, s * 0.39, 2.6, 0); mesh(new THREE.BoxGeometry(0.1, 0.06, 0.08), dark, r, s * 0.39, 0.9, 0); lathe([[0.06, 0.56], [0.08, 0.46], [0.125, 0.28], [0.115, 0.28], [0.06, 0.5]], dark, b, 32); }
  [[-0.16, 0.1], [0.16, 0.1], [0, -0.17]].forEach(([x, z]) => { const n = lathe([[0.05, 0.64], [0.05, 0.56], [0.09, 0.46], [0.135, 0.26], [0.125, 0.26], [0.04, 0.55]], st, r, 32); n.position.set(x, 0, z); });
  const jets = [[-0.53, 0.28, 0.32, 1], [0.53, 0.28, 0.32, 1], [0, 0.26, 0.55, 2]].map(([x, y, w, s]) => { const f = flame(r, w, 1, 1, s); f.position.set(x, y, 0.05); const h = glow(r, "#ffe9c2"), h2 = glow(r, "#fff7e6"); h.position.set(x, y - 0.35, 0.1); h2.position.set(x, y - 0.15, 0.12); return { f, h, h2, w }; });
  const tow = new THREE.Group(); g.add(tow); tow.position.set(-1.55, 0, -0.5); const red = std("#a5483a", { roughness: 0.7, metalness: 0.3 }), H = 6.2, bar = (a, b, w = 0.022) => { const d = V2.copy(b).sub(a), m = mesh(cyl(w, w, d.length(), 6), red, tow); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
  for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [0.25, 0.25], [-0.25, 0.25]]) bar(V(x, 0, z), V(x, H, z), 0.035); for (let k = 0; k < 14; k++) { const y = k * H / 14, y2 = y + H / 14; bar(V(-0.25, y, 0.25), V(0.25, y2, 0.25)); bar(V(0.25, y, 0.25), V(-0.25, y2, 0.25)); bar(V(0.25, y, 0.25), V(0.25, y2, -0.25)); bar(V(-0.25, y2, 0.25), V(0.25, y2, 0.25)); bar(V(0.25, y2, 0.25), V(0.25, y2, -0.25)); } for (const y of [2.9, 4.5]) { bar(V(0.25, y, 0.25), V(0.95, y, 0.3), 0.04); bar(V(0.25, y + 0.2, 0.25), V(0.95, y, 0.3)); }
  const land = mesh(new THREE.PlaneGeometry(60, 40, 1, 1), real("labH2Land", "#8a8d72", { roughness: 1 }), g, 0, 0, -8); land.rotation.x = -Math.PI / 2; mesh(new THREE.BoxGeometry(4.4, 0.16, 2.4), std("#9b9d9c", { roughness: 0.9 }), g, -0.3, 0.08, 0);
  const R = rng(9), cl = []; for (let k = 0; k < 90; k++) { const s = glow(g, ["#ffffff", "#e9e6e2", "#c3ccd6"][k % 3], false); s.material.toneMapped = false; s.renderOrder = 7; cl.push({ s, a: R() * 6.283, d: R() * 3.4, v: 0.5 + R() * 0.9, y: R(), r: 0.8 + R() * 1.1 }); }
  const light = new THREE.PointLight("#ffd9a0", 0, 9, 1.4); r.add(light); light.position.set(0, -0.2, 0.8); return { g, r, jets, cl, light };
}

export default {
  id: "lab-h2", poster: 4, title: { en: "Which gas is it?", vi: "Đó là khí gì?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Có bọt khí nghĩa là có chất khí được tạo ra. Nhưng đó là khí gì?", caps: [[0.8, 8, "Bubbles! But <b>which gas</b> is it?"]],
      cam: [[0, [-1.1, 1.5, 3.4], [0, 0.9, 0]], [8, [0.8, 1.3, 2.7], [0, 0.8, 0]]] },
    { name: "Reaction", dur: 12, vi: "Đeo kính bảo hộ. Thả dải magnesium vào hydrochloric acid loãng: kim loại phản ứng, khí thoát ra.", caps: [[0.8, 12, "Drop <b>magnesium</b> into acid."], [5.6, 12, "They react: gas forms."]],
      cam: [[0, [1.3, 2.3, 6.8], [0.75, 1.35, 0]], [4.4, [0.9, 2.1, 6.2], [0.6, 1.3, 0]], [9, [0.1, 1.6, 4.4], [0.1, 0.95, 0]], [12, [-0.3, 1.6, 4.2], [0.05, 0.95, 0]]] },
    { name: "Keep the gas", dur: 13, vi: "Hydrogen nhẹ hơn không khí nên bay lên. Bịt ngón tay để giữ khí trong ống. Các hạt khí chỉ là mô hình.", caps: [[0.8, 13, "Keep a finger on top."], [6.2, 13, "<b>Hydrogen</b> is lighter than air."]],
      cam: [[0, [-0.4, 2.3, 7.0], [0.45, 1.85, 0]], [4.6, [-0.6, 2.5, 6.4], [0.45, 2.1, 0]], [8.6, [-0.7, 2.4, 5.4], [0.35, 2.1, 0]], [13, [-0.2, 2.3, 5.2], [0.35, 2.1, 0]]] },
    { name: "Pop test", dur: 14, stack: true, vi: "Bỏ tay ra, đưa ngay que đóm đang cháy tới miệng ống: tiếng nổ “pốp” nhỏ. Hydrogen phản ứng với oxygen tạo thành nước.", caps: [[0.8, 4.4, "Quick! Bring a lit <b>splint</b>."], [4.9, 14, "Squeaky <b>pop</b>!"], [8.2, 14, "hydrogen + oxygen <i>→</i> <b class='lo'>water</b>"]],
      cam: [[0, [-0.2, 2.3, 6.4], [0.1, 2.1, 0]], [4.0, [0.2, 2.5, 5.2], [-0.1, 2.25, 0]], [7.4, [0.2, 2.5, 5.2], [-0.1, 2.15, 0]], [14, [0.5, 2.3, 4.8], [-0.05, 1.85, 0]]] },
    { name: "Rocket", dur: 12, vi: "Có tên lửa dùng hydrogen làm nhiên liệu. Hydrogen cháy tạo ra nước, thoát ra dưới dạng hơi nước.", caps: [[0.8, 12, "Some rockets burn <b>hydrogen</b> as fuel."], [6.4, 12, "It makes water."]],
      cam: [[0, [3.4, 1.0, 14.2], [-0.3, 2.9, 0]], [4.4, [2.4, 1.2, 14.0], [-0.2, 3.0, 0]], [12, [1.8, 1.6, 15.0], [0, 6.0, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Không ai bịt miệng ống, một lúc sau mới thử. Có nghe tiếng “pốp” không?", caps: [[0.6, 10, "Nobody covered the tube."], [2.4, 10, "Later: will it <b>pop</b>?"], [10.5, 14, "<b class='big'>No! The hydrogen floated away.</b>"]],
      cam: [[0, [-0.8, 2.3, 5.8], [0, 1.7, 0]], [10, [0.7, 2.3, 5.6], [0, 1.7, 0]], [10.01, [0.4, 2.5, 5.0], [-0.1, 2.0, 0]], [14, [0.1, 2.5, 4.7], [-0.1, 2.0, 0]]] }
  ],
  async build(S) {
    const { scene } = S, day = studio("#4a6b7c", "#223a4a", "#0c1820"), blue = sky(), lab = new THREE.Group(); scene.add(lab); lab.add(bench(16, 7)); rack([0], lab);
    const v = testTube(0.235, 2.15, { liquid: "#d6ecf5", opacity: 0.18, wall: 0.028 }); v.g.position.y = BASE; lab.add(v.g); v.fill(ACID); const b = fizz(v.g, S.hq ? 260 : 130, 0.215, 3), gog = safetyGlasses(lab); gog.position.set(1.95, 0, 0.7); gog.rotation.y = -0.3;
    const mg = strip((s) => { const a = s * 11, r = 0.075 + 0.03 * s; return V(Math.cos(a) * r, Math.sin(a) * r, (s - 0.5) * 0.16); }, 0.1, std("#d9dee2", { metalness: 0.8, roughness: 0.32 }), lab, 110);
    const hand = pointingHand(lab, S.hq), sp = splint(lab), pop = glow(lab, "#bfe0ff"), pop2 = glow(lab, "#ffd9a0"), inner = flame(lab, 0.17, 1.1, 1, 6), ring = glow(lab, "#dcecff"); sp.stick.rotation.y = Math.PI;
    const nG = 46, gas = dots(nG * 2, 0.036, std("#f4f7fa", { roughness: 0.35, emissive: "#8fa6b8", emissiveIntensity: 0.35 })); gas.mesh.castShadow = false; lab.add(gas.mesh); const R = rng(15), GP = []; for (let k = 0; k < nG; k++) GP.push({ a: R() * 6.283, q: Math.sqrt(R()), h: R(), t: k / nG, w: 0.7 + R(), u: R() * 6 });
    const drops = [], dm = new THREE.MeshPhysicalMaterial({ color: "#dff2ff", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.75 }); for (let k = 0; k < 46; k++) { const a = R() * 6.283, d = mesh(sphere(1, 10, 8), dm, v.g, Math.cos(a) * 0.222, 1.25 + R() * 0.82, Math.sin(a) * 0.222); d.castShadow = false; d.userData.s = 0.007 + 0.014 * R() * R(); d.renderOrder = 5; drops.push(d); }
    const rk = buildRocket(scene), HX = V(0.02, TOP + 0.02, 0);
    return function frame(k, t, time) {
      const ro = k === 4, q = k === 5; lab.visible = !ro; rk.g.visible = ro; scene.background = ro ? blue : day; gog.visible = k === 1; S.key.intensity = ro ? 3.0 : 2.5; S.hemi.intensity = ro ? 1.1 : 0.45; S.rim.intensity = ro ? 1.2 : 2.6; S.fill.intensity = ro ? 1.0 : 0.7;
      pop.set(1, 0); pop2.set(1, 0); ring.set(1, 0); inner.set(0, 0); let sf = 0, amt = 0, pops = 0;
      if (ro) {
        const go = seg(t, 1.6, 3.0), up = t < 3.4 ? 0 : 0.055 * Math.pow(t - 3.4, 2.05); rk.r.position.y = -0.09 + up; const f = 1 + 0.06 * Math.sin(time * 37) + 0.05 * Math.sin(time * 23.7); rk.light.intensity = 26 * go * f;
        rk.jets.forEach((j, i) => { j.f.set(time * 1.6 + i, go, j.w, -(1.25 + 0.5 * seg(t, 3, 6)) * f); j.h.set(0.95 * f, 0.4 * go); j.h2.set(0.4 * f, 0.8 * go); });
        rk.cl.forEach((c, i) => { const T = Math.max(0, t - 1.7 - c.d * 0.55), a = Math.min(1, T * 1.4), far = 3.6 * c.v * (1 - Math.exp(-T * 0.55)), x = Math.cos(c.a) * far, z = Math.sin(c.a) * far * 0.55; c.s.position.set(x, 0.25 + 0.75 * c.y * Math.min(1.6, T * 0.35) + 0.16 * far, z); c.s.set(c.r * (0.7 + 0.3 * Math.min(6, T)), 0.36 * a * (1 - 0.35 * lin(T, 4, 9))); }); return;
      }
      const drop = k === 1 ? lin(t, 1.4, 2.7) : 1, done = q ? 1 : 0; amt = k === 0 ? 1 : k === 1 ? seg(t, 2.5, 4.2) : k === 2 ? 0.95 : k === 3 ? 0.8 : 0.0; b.set(time, 0.1, ACID, amt, { src: 0.4, size: 0.027, speed: 1.0 });
      mg.visible = !q && !(k === 1 && t < 1.35); mg.position.set(0.02, drop < 0.55 ? lerp(4.0, BASE + ACID, drop * drop * 3.3) : lerp(BASE + ACID, BASE + 0.15, seg(drop, 0.55, 1)), 0); mg.rotation.set(0.2, 0.7, drop * 2.4); mg.scale.setScalar(k === 3 ? 0.72 : k === 2 ? 0.85 : 1);
      hand.visible = (k === 2 && t > 0.5) || (k === 3 && t < 3.2); const on = k === 2 ? seg(t, 0.8, 3.2) : 1 - seg(t, 1.0, 2.8); hand.position.set(HX.x + 1.9 * (1 - on), HX.y + 1.5 * (1 - on), 0); hand.rotation.z = -0.12 * (1 - on);
      sp.visible = k === 3 || (q && t > 10); if (k === 3) { const n = seg(t, 1.4, 4.0), B = t - 4.5, bu = B > 0 ? Math.exp(-B * 4.5) * Math.min(1, B * 30) : 0, o = seg(t, 5.4, 7.6); pops = B; sp.position.set(lerp(-2.2, -0.05, n) - 1.4 * o, lerp(3.9, TOP + 0.1, n) + 1.1 * o, 0.03); sp.rotation.z = -0.38; sf = B > 0 ? Math.max(0, 1 - B * 4) : 1; sp.set(time, sf, B > 0 ? 0.8 * Math.max(0, 1 - B * 0.4) : 0.2); pop.position.set(0, TOP + 0.05, 0.05); pop.set(4.2 * (0.35 + Math.min(1, Math.max(0, B) * 6)), bu * 1.1); pop2.position.set(0, TOP - 0.45, 0.05); pop2.set(1.7, bu); ring.position.set(0, TOP + 0.2, 0.06); ring.set(1.2 + 4 * Math.max(0, B), bu * 0.5); inner.position.set(0, BASE + ACID + 0.05 + 0.9 * (1 - clamp(B * 4)), 0); inner.set(time, B > 0 ? Math.max(0, 1 - B * 1.4) : 0, 0.17, 1.1); }
      else if (q) { const n = seg(t, 10.0, 12.0); sp.position.set(lerp(-1.0, -0.05, n), lerp(3.4, TOP + 0.1, n), 0.03); sp.rotation.z = -0.38; sp.set(time, 1, 0.2); }
      const wet = k === 3 ? seg(t, 5.4, 9) : 0; drops.forEach((d) => { d.visible = wet > 0.02; d.scale.setScalar(Math.max(0.0001, d.userData.s * wet)); });
      const showG = k === 2 ? seg(t, 4.4, 5.6) : k === 3 ? 1 - clamp((t - 4.5) * 6) : q ? (t < 10 ? 1 : 0) : 0, y0 = BASE + ACID + 0.06, y1 = TOP - 0.09;
      gas.mesh.visible = showG > 0.01; if (gas.mesh.visible) { GP.forEach((p, i) => { let s = showG, y, rr = 0.165 * p.q, x, z; if (k === 2) { const b0 = 4.6 + p.t * 6.5, r = lin(t, b0, b0 + 2.6); s = clamp((t - b0) * 4); y = lerp(y0, lerp(y1, y0 + 0.1, Math.pow(p.t, 1.2)), r); } else if (k === 3) { y = lerp(y1, y0 + 0.1, Math.pow(p.t, 1.2)); if (t > 1.2 && p.t < 0.35) { const e = Math.max(0, t - 1.6 - p.t * 7); y += e * 0.5; if (y > TOP) { rr *= 1 + (y - TOP); s *= clamp(1.6 - (y - TOP)); } } } else { const e = Math.max(0, t - 0.6 - p.t * 7.2); y = lerp(y1, y0 + 0.1, Math.pow(p.t, 1.2)) + 0.42 * e; if (y > TOP) { rr *= 1 + 1.6 * (y - TOP); s *= clamp(2.1 - (y - TOP)); } }
          const a = p.a + 0.5 * Math.sin(time * p.w * 0.6 + p.u); x = Math.cos(a) * rr; z = Math.sin(a) * rr; y += 0.02 * Math.sin(time * p.w * 1.7 + p.u); V2.set(Math.cos(time * p.w + p.u), 0.6 * Math.sin(time * 0.8 * p.w), Math.sin(time * p.w + p.u)).normalize().multiplyScalar(0.03); gas.set(i * 2, V1.set(x + V2.x, y + V2.y, z + V2.z), s); gas.set(i * 2 + 1, V1.set(x - V2.x, y - V2.y, z - V2.z), s); }); gas.done(); }
    };
  }
};

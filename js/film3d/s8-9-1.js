// Film "What is around a magnet?" - Science 8, topic 9.1 Magnetic fields.
// Also exports the magnetic field (poles, field, trace, fieldLines), the bar magnet and the compass that s8-9-2 and s8-9-3 use.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, UP, backdrop, label, bench, LOOKS } from "./core.js";
import { rbox, lathe, steelM, blackM, plastic, brassM, room, picture } from "./lab-emag.js";

LOOKS.s891_magnet = `float n = fbm(q * 5.), f = vn(q * 46.), e = smoothstep(.0, .05, abs(q.x)); hgt = .0016 * f; tint = mix(vec3(.030, .115, .55), vec3(.62, .022, .018), step(0., q.x)) * (.9 + .16 * n); tint = mix(vec3(.5, .52, .55), tint, smoothstep(.17, .22, fbm(q * 9. + 3.)));`;
LOOKS.s891_felt = `float n = vn(q * 90.), m = fbm(q * 2.2); hgt = .004 * n; tint = vec3(.82 + .2 * m + .1 * n);`;

// ------------------------------------------------------------------ the magnetic field: each pole face is a few point poles (+ north, - south); B adds up as q r / r^3
/** point poles of a bar magnet along x (north at +x), length L, height h, depth d, in its own space */
export function barPoles(L = 2.4, h = 0.42, d = 0.6, k = 1) { const a = []; for (const s of [1, -1]) for (const y of [-1, 1]) for (const z of [-1, 1]) a.push([s * (L / 2 - 0.13), y * h * 0.24, z * d * 0.27, s * k]); return a; }
const T0 = new THREE.Vector3();
/** the same poles in the world, for an object that carries them */
export function toWorld(o, local) { o.updateWorldMatrix(true, false); return local.map((p) => { T0.set(p[0], p[1], p[2]).applyMatrix4(o.matrixWorld); return [T0.x, T0.y, T0.z, p[3]]; }); }
export function field(C, p, out) { let x = 0, y = 0, z = 0; for (const c of C) { const a = p.x - c[0], b = p.y - c[1], d = p.z - c[2], r2 = a * a + b * b + d * d + 1e-6, k = c[3] / (r2 * Math.sqrt(r2)); x += a * k; y += b * k; z += d * k; } return out.set(x, y, z); }
const F1 = new THREE.Vector3(), F2 = new THREE.Vector3();
/** follows the field from a point; dir 1 with the field (to a south pole), -1 against it. Ends at a pole or at distance R from mid */
export function trace(C, from, dir = 1, { step = 0.05, R = 9, mid = V(0, 0, 0), near = 0.11, max = 900 } = {}) {
  const p = from.clone(), a = [p.clone()];
  for (let i = 0; i < max; i++) {
    field(C, p, F1).normalize(); F2.copy(p).addScaledVector(F1, dir * step / 2); field(C, F2, F1).normalize(); p.addScaledVector(F1, dir * step); a.push(p.clone());
    if (p.distanceTo(mid) > R) { a.open = true; break; } let hit = false; for (const c of C) if (c[3] * dir < 0 && (p.x - c[0]) ** 2 + (p.y - c[1]) ** 2 + (p.z - c[2]) ** 2 < near * near) hit = true; if (hit || (i > 12 && p.distanceTo(a[a.length - 8]) < step * 3)) break;   // also stops between the point poles of one face
  } return a;
}
/** whole line through a point, always listed from north to south */
export function through(C, p, o) { const a = trace(C, p, -1, o).reverse(), b = trace(C, p, 1, o); const l = a.concat(b.slice(1)); return l; }
/** n points at equal steps along a line */
export function even(l, n) { const s = [0]; for (let i = 1; i < l.length; i++) s.push(s[i - 1] + l[i].distanceTo(l[i - 1])); const L = s[s.length - 1], o = []; let j = 0; for (let k = 0; k < n; k++) { const d = L * k / (n - 1); while (j < l.length - 2 && s[j + 1] < d) j++; o.push(l[j].clone().lerp(l[j + 1], clamp((d - s[j]) / Math.max(1e-6, s[j + 1] - s[j])))); } o.len = L; return o; }
/** many field lines as thin tubes with arrow heads. set(lines, grow 0..1, at: where the arrows sit 0..1 or a function of the line number) */
export function fieldLines(parent, n, { r = 0.016, color = "#ffe08a", pts = 90, side = 6, arrow = 4.4, glow = 0.7 } = {}) {
  const m = std(color, { emissive: color, emissiveIntensity: glow, roughness: 0.5 }), G = new THREE.BufferGeometry(), P = new Float32Array(n * pts * (side + 1) * 3), Nn = new Float32Array(P.length), id = [];
  for (let l = 0; l < n; l++) for (let i = 0; i < pts - 1; i++) for (let j = 0; j < side; j++) { const q = (l * pts + i) * (side + 1) + j, w = q + side + 1; id.push(q, q + 1, w, q + 1, w + 1, w); }
  G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.BufferAttribute(Nn, 3)); G.setIndex(id); const o = mesh(G, m, parent); o.frustumCulled = false; o.castShadow = o.receiveShadow = false;
  const heads = new THREE.InstancedMesh(new THREE.ConeGeometry(r * arrow, r * arrow * 2.9, 14), m, n); heads.frustumCulled = false; parent.add(heads); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), t = V(0, 0, 0), u = V(0, 0, 0), w = V(0, 0, 0), c = V(0, 0, 0), S = V(1, 1, 1);
  return { mesh: o, heads, mat: m, show(v) { o.visible = heads.visible = v; }, set(lines, grow = 1, at = 0.5) {
    o.visible = heads.visible = grow > 0.002; if (!o.visible) return; let k = 0;
    for (let l = 0; l < n; l++) {
      const L = lines[l]; u.set(0.31, 0.87, 0.38); const E = L ? even(L, pts) : null, lim = grow * (pts - 1);
      for (let i = 0; i < pts; i++) {
        if (E) { const f = Math.min(i, lim), a = Math.min(pts - 2, Math.floor(f)); c.copy(E[a]).lerp(E[a + 1], f - a); t.copy(E[a + 1]).sub(E[a]).normalize(); u.addScaledVector(t, -u.dot(t)).normalize(); w.crossVectors(t, u); } else c.set(0, -50, 0);
        for (let j = 0; j <= side; j++) { const a = j / side * 6.28319, x = Math.cos(a), y = Math.sin(a), nx = u.x * x + w.x * y, ny = u.y * x + w.y * y, nz = u.z * x + w.z * y; P[k] = c.x + nx * r; Nn[k++] = nx; P[k] = c.y + ny * r; Nn[k++] = ny; P[k] = c.z + nz * r; Nn[k++] = nz; }
      }
      const h = typeof at === "function" ? at(l, L) : at, s = E && h != null ? clamp((grow - h) * 14) : 0; if (s > 0) { const a = Math.min(pts - 2, Math.floor(h * (pts - 1))); t.copy(E[a + 1]).sub(E[a]).normalize(); Q.setFromUnitVectors(UP, t); M.compose(E[a], Q, S.setScalar(s)); } else M.compose(c.set(0, -50, 0), Q.identity(), S.setScalar(0.001)); heads.setMatrixAt(l, M);
    }
    G.attributes.position.needsUpdate = G.attributes.normal.needsUpdate = heads.instanceMatrix.needsUpdate = true;
  } };
}

// ------------------------------------------------------------------ things
/** painted steel bar magnet along x: red north half at +x, blue south half at -x, letters on top and in front */
export function barMagnet(parent, L = 2.4, h = 0.42, d = 0.6) {
  const g = new THREE.Group(); parent.add(g); mesh(rbox(L, h, d, 0.05, 0.03), real("s891_magnet", "#ffffff", { roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 }), g);
  const line = mesh(new THREE.BoxGeometry(0.012, h + 0.004, d + 0.004), std("#dfe5ea"), g); line.castShadow = false;
  for (const [t, s] of [["N", 1], ["S", -1]]) { const z = Math.min(d, 0.6) * 0.8, a = label(t, { w: z, h: z, bg: null, color: "#ffffff", size: 0.8 }), y = Math.min(h, 0.6) * 0.9, b = label(t, { w: y, h: y, bg: null, color: "#ffffff", size: 0.8 }); a.rotation.x = -Math.PI / 2; a.position.set(s * L * 0.36, h / 2 + 0.004, 0); b.position.set(s * L * 0.36, 0, d / 2 + 0.004); g.add(a, b); } return g;
}
/** compass of radius r lying flat; point(x, z) turns the red (north) end of the needle to that direction */
export function compass(parent, r = 0.42, letters = false, rim = null) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(r); const face = picture(512, 512, (c) => {
    c.fillStyle = "#fbfaf3"; c.fillRect(0, 0, 512, 512); c.translate(256, 256); for (let k = 0; k < 72; k++) { c.save(); c.rotate(k * Math.PI / 36); c.fillStyle = "#27323c"; const b = k % 6 === 0; c.fillRect(b ? -4 : -2, -240, b ? 8 : 4, b ? 36 : 20); c.restore(); }
    if (letters) { c.textAlign = "center"; c.textBaseline = "middle"; [["N", 0, -158], ["E", 158, 0], ["S", 0, 160], ["W", -158, 0]].forEach(([t, x, y]) => { c.font = "700 " + (t === "N" ? 98 : 84) + "px Georgia, serif"; c.fillStyle = t === "N" ? "#c3271d" : "#1d2a36"; c.fillText(t, x, y); }); } });
  mesh(lathe([[0, 0], [0.97, 0], [1.04, 0.04], [1.06, 0.12], [1.06, 0.3], [1.02, 0.36], [0.94, 0.36], [0.92, 0.3], [0.92, 0.12], [0, 0.12]], 72), rim || brassM(), g);
  const f = mesh(new THREE.CircleGeometry(0.92, 64), std("#ffffff", { map: face, roughness: 0.7 }), g, 0, 0.125, 0); f.rotation.x = -Math.PI / 2; f.castShadow = false;
  const n = new THREE.Group(); n.position.y = 0.23; g.add(n); for (const [s, c] of [[1, "#d4251b"], [-1, "#e8ecef"]]) for (const e of [1, -1]) { const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute([0, 0.035, 0, s * 0.80, 0, 0, 0, -0.01, e * 0.13], 3)); G.computeVertexNormals(); mesh(G, std(s > 0 ? c : e > 0 ? c : "#aab3bb", { side: THREE.DoubleSide, roughness: 0.4, metalness: 0.2, emissive: c, emissiveIntensity: s > 0 ? 0.25 : 0.05 }), n); }
  mesh(cyl(0.03, 0.03, 0.12, 12), brassM(), g, 0, 0.17, 0); mesh(sphere(0.06, 20, 14), brassM(), g, 0, 0.265, 0);
  const gl = mesh(new THREE.CircleGeometry(0.93, 48), new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.07, roughness: 0.05, clearcoat: 1, depthWrite: false }), g, 0, 0.34, 0); gl.rotation.x = -Math.PI / 2; gl.castShadow = false; gl.renderOrder = 5;
  return { g, needle: n, point(x, z) { n.rotation.y = Math.atan2(-z, x); } };
}
/** steel paperclip, long side along y, 1.0 high */
export function clipGeo() {
  const p = [], line = (x0, y0, x1, y1, n) => { for (let k = 0; k < n; k++) p.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]); }, arc = (cx, cy, r, a0, a1, n) => { for (let k = 0; k < n; k++) { const a = lerp(a0, a1, k / n); p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  line(-0.075, 0.18, -0.075, -0.26, 4); arc(0.012, -0.26, 0.087, Math.PI, 2 * Math.PI, 8); line(0.1, -0.26, 0.1, 0.37, 5); arc(-0.022, 0.37, 0.122, 0, Math.PI, 9); line(-0.144, 0.37, -0.144, -0.35, 5); arc(0.003, -0.35, 0.147, Math.PI, 2 * Math.PI, 9); line(0.15, -0.35, 0.15, 0.13, 4);
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q, i) => V(q[0], q[1], i < 15 ? 0.022 * Math.cos(i / 15 * 3) : -0.012))), 110, 0.019, 8);
}
/** iron stand with a clamp that ends at (0, y, 0) */
export function stand(parent, y, x = -1.7, H = 5.4) {
  const g = new THREE.Group(); parent.add(g); const rod = steelM("#b9bfc6"), iron = blackM("#2c4a5e"), dark = blackM("#3a3f45"); mesh(rbox(1.5, 0.14, 1.2, 0.08), iron, g, x, 0.07, -0.3); mesh(cyl(0.055, 0.055, H, 24), rod, g, x, H / 2, -0.5);
  mesh(rbox(0.3, 0.34, 0.3, 0.05), dark, g, x, y, -0.5); const sc = mesh(cyl(0.03, 0.03, 0.34, 12), rod, g, x - 0.25, y, -0.5); sc.rotation.z = Math.PI / 2; const a = V(x, y, -0.3), b = V(-0.5, y, -0.02), d = b.clone().sub(a), bar = mesh(cyl(0.045, 0.045, d.length(), 16), rod, g); bar.position.copy(a).add(b).multiplyScalar(0.5); bar.quaternion.setFromUnitVectors(UP, d.normalize());
  for (const s of [-1, 1]) { mesh(rbox(0.85, 0.18, 0.07, 0.04, 0.015), dark, g, -0.1, y, s * 0.4); mesh(rbox(0.4, 0.16, 0.06, 0.03, 0.01), real("clay", "#c79a63", { roughness: 0.9 }), g, 0, y, s * 0.335); } mesh(rbox(0.12, 0.18, 0.86, 0.03, 0.015), dark, g, -0.5, y, 0); return g;
}

// ------------------------------------------------------------------ wooden toy train with magnets for couplings
function wheels(g, xs, r, paint) { const w = [], ax = steelM(); for (const x of xs) for (const s of [-1, 1]) { const q = new THREE.Group(); q.position.set(x, r, s * 0.43); g.add(q); const o = mesh(lathe([[0, -0.06], [r * 0.97, -0.06], [r, -0.03], [r, 0.04], [r * 0.8, 0.06], [r * 0.72, 0.035], [r * 0.3, 0.035], [r * 0.26, 0.07], [0, 0.07]], 40), paint, q); o.rotation.x = s * Math.PI / 2; const pin = mesh(sphere(0.04, 12, 8), ax, q, 0, 0, s * 0.07); pin.castShadow = false; for (let k = 0; k < 4; k++) { const d = mesh(cyl(0.035, 0.035, 0.01, 12), std("#3a2a1c"), q, Math.cos(k * 1.571) * r * 0.55, Math.sin(k * 1.571) * r * 0.55, s * 0.039); d.rotation.x = Math.PI / 2; d.castShadow = false; } w.push([q, r]); } return w; }
const CY = 0.46, COUP = 0.17;   // height and length of the coupling magnets
const coupling = (g, x, s) => { const m = mesh(lathe([[0, 0], [0.15, 0], [0.165, 0.015], [0.165, COUP - 0.015], [0.15, COUP], [0, COUP]], 36), std("#d5dade", { metalness: 1, roughness: 0.2 }), g, x, CY, 0); m.rotation.z = -s * Math.PI / 2; const c = mesh(cyl(0.2, 0.2, 0.06, 32), real("wood", "#d9b27c"), g, x, CY, 0); c.rotation.z = Math.PI / 2; };
function buildTrain(parent) {
  const wood = real("wood", "#d7ab72", { roughness: 0.5, clearcoat: 0.25 }), red = plastic("#c8372c"), green = plastic("#2f7f56"), blue = plastic("#2c68a8"), black = plastic("#23272c"), en = new THREE.Group(), wa = new THREE.Group(); parent.add(en, wa);
  // engine: its back coupling is at x = 0 and the body lies towards -x
  mesh(rbox(2.5, 0.2, 0.74, 0.06), wood, en, -1.42, 0.42, 0); const bo = mesh(lathe([[0, 0], [0.3, 0], [0.33, 0.03], [0.33, 1.32], [0.3, 1.36], [0, 1.36]], 48), green, en, -1.25, 0.84, 0); bo.rotation.z = Math.PI / 2; for (const x of [-1.55, -2.2]) { const b = mesh(cyl(0.338, 0.338, 0.05, 48), brassM(), en, x, 0.84, 0); b.rotation.z = Math.PI / 2; }
  mesh(rbox(0.85, 0.95, 0.72, 0.06), red, en, -0.78, 0.98, 0); for (const s of [-1, 1]) { mesh(rbox(0.4, 0.36, 0.02, 0.05, 0.004), std("#1b2730", { roughness: 0.15 }), en, -0.78, 1.14, s * 0.355); } mesh(rbox(1.05, 0.09, 0.9, 0.04), black, en, -0.78, 1.5, 0);
  mesh(lathe([[0, 0], [0.09, 0], [0.09, 0.26], [0.15, 0.36], [0.15, 0.42], [0.1, 0.42], [0, 0.36]], 32), black, en, -2.3, 1.13, 0); mesh(lathe([[0, 0], [0.12, 0], [0.13, 0.07], [0.09, 0.17], [0, 0.2]], 32), brassM(), en, -1.75, 1.14, 0); const W = wheels(en, [-0.62, -1.42, -2.22], 0.27, red); coupling(en, -COUP, 1); en.wh = W;
  // wagon: its front coupling is at x = 0 and the body lies towards +x
  mesh(rbox(2.4, 0.2, 0.74, 0.06), wood, wa, 1.37, 0.42, 0); for (const x of [0.32, 2.42]) for (const s of [-1, 1]) mesh(cyl(0.035, 0.035, 0.66, 12), blue, wa, x, 0.82, s * 0.3); const bark = real("clay", "#7c5334", { roughness: 0.95 }), cut = real("wood", "#dcb887"); for (const [y, z] of [[0.68, -0.19], [0.68, 0.19], [0.98, 0]]) { const l = mesh(cyl(0.175, 0.175, 1.9, 28), [bark, cut, cut], wa, 1.37, y, z); l.rotation.z = Math.PI / 2; } wa.wh = wheels(wa, [0.66, 2.08], 0.27, blue); coupling(wa, COUP, -1); for (const g of [en, wa]) mesh(rbox(0.12, 0.2, 0.3, 0.04), wood, g, g === en ? -0.2 : 0.2, 0.42, 0);
  const tr = new THREE.Group(); parent.add(tr); for (const [z, w, h, y] of [[0, 0.62, 0.16, 0], [0.7, 0.5, 0.16, 0], [-0.7, 0.5, 0.16, 0], [0, 2, 0.06, -0.09]]) mesh(new THREE.BoxGeometry(22, h, w), real("wood", "#c99a63", { roughness: 0.6 }), tr, 0, y - 0.08 + (h < 0.1 ? -0.02 : 0), z);
  return { en, wa, tr, at(xe, xw) { en.position.x = xe; wa.position.x = xw; for (const [g, x] of [[en, xe], [wa, xw]]) for (const [q, r] of g.wh) q.rotation.z = -x / r; } };
}

const L9 = [];   // field lines that are ready made
export default {
  id: "s8-9-1", book: "s8", sec: "9.1", title: { en: "What is around a magnet?", vi: "Quanh nam châm có gì?" },
  scenes: [
    { name: "Question", dur: 8.5, stack: true, en: "A thread holds this paperclip down, but it floats under the magnet. What pulls it up?", vi: "Ghim thép bị buộc vào bàn bằng sợi chỉ, nhưng nó lơ lửng dưới nam châm mà không chạm. Điều gì kéo nó lên?", caps: [[0.8, 8.5, "Nothing touches this paperclip."], [3.4, 8.5, "What <b>pulls</b> it up?"]],
      cam: [[0, [3.4, 3.2, 10.0], [-0.2, 2.4, 0]], [3.4, [2.0, 2.7, 9.2], [-0.1, 2.35, 0]], [8.5, [0.9, 2.2, 7.4], [0, 2.1, 0]]] },
    { name: "Filings", dur: 13, flow: true, en: "Sprinkle iron filings on clear plastic above the magnet. They line up and show the magnetic field. Keep them off your skin.", vi: "Rắc mạt sắt lên tấm nhựa trong đặt phía trên nam châm rồi gõ nhẹ: các mạt sắt tự xếp thành hàng, cho thấy từ trường. Đừng để mạt sắt dính vào da.", caps: [[0.8, 6.4, "Sprinkle <b>iron filings</b>. Tap gently."], [7.0, 13, "They show the <b class='hi'>magnetic field</b>."]],
      cam: [[0, [2.2, 3.4, 6.6], [0, 0.3, 0.1]], [4.6, [0.6, 5.4, 5.4], [0, 0.25, 0.25]], [8.6, [0, 7.8, 2.6], [0, 0.25, 0.42]], [13, [0, 6.4, 1.9], [0, 0.25, 0.32]]] },
    { name: "Field lines", dur: 14, flow: true, en: "Field lines are a model of the magnetic field all around the magnet. Where the lines are close together, the field is stronger.", vi: "Đường sức từ là mô hình của từ trường: đi từ cực N sang cực S, bao quanh nam châm về mọi phía. Chỗ các đường sít nhau, từ trường mạnh hơn.", caps: [[0.8, 7.4, "<b>Field lines</b> go from <b class='hi'>N</b> to <b class='lo'>S</b>."], [8.0, 14, "Lines close together <i>→</i> <b>stronger</b> field"]],
      cam: [[0, [0, 3.0, 8.6], [0, 2.05, 0]], [4.6, [0, 3.0, 8.6], [0, 2.05, 0]], [8.0, [5.4, 4.4, 7.0], [0, 2.05, 0]], [11.2, [3.6, 3.0, 4.4], [0.95, 2.05, 0]], [14, [3.2, 2.9, 4.6], [0.95, 2.05, 0]]] },
    { name: "Compasses", dur: 13, en: "The red end of each needle points along the field lines. Turn the magnet, and the field lines and needles turn too.", vi: "Kim la bàn (đầu đỏ) luôn chỉ theo hướng đường sức. Xoay nam châm: đường sức xoay theo, kim cũng xoay theo.", caps: [[0.8, 13, "A <b>compass</b> points along the <b>field lines</b>."]],
      cam: [[0, [1.6, 3.4, 6.0], [0.4, 0.3, 0.4]], [3.4, [0, 8.9, 4.0], [0, 0.2, 0.12]], [13, [0, 9.4, 3.4], [0, 0.2, 0.2]]] },
    { name: "Toy train", dur: 14, flow: true, en: "This toy train joins with magnets. Between different poles, field lines go from one magnet to the other. Between like poles, the lines bend apart.", vi: "Khớp nối của tàu gỗ là nam châm. Khác cực: đường sức nối từ nam châm này sang nam châm kia, hai toa hút nhau. Cùng cực: đường sức tránh nhau, hai toa đẩy nhau.", caps: [[0.6, 6.6, "<b class='hi'>N</b> meets <b class='lo'>S</b>: they <b>attract</b>."], [7.4, 14, "<b class='hi'>N</b> meets <b class='hi'>N</b>: they <b>repel</b>."]],
      cam: [[0, [0.9, 2.3, 5.2], [0.1, 0.62, 0]], [3.8, [0.4, 2.0, 4.4], [0.1, 0.62, 0]], [6.99, [0.0, 2.1, 5.0], [-0.4, 0.66, 0]], [7, [-0.6, 2.2, 5.0], [0.0, 0.62, 0]], [14, [0.9, 2.2, 5.0], [0.5, 0.62, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Look at the field lines between the two magnets. Will they attract or repel?", ans: "They repel, because these are like poles.", vi: "Nhìn các đường sức ở khoảng giữa hai nam châm: hai toa sẽ hút hay đẩy nhau?", caps: [[0.6, 10, "Look at the <b>field lines</b>."], [2.6, 10, "<b>Attract</b> or <b>repel</b>?"], [10.5, 14, "<b class='big'>Repel!</b> Like poles."]],
      cam: [[0, [0.5, 2.7, 4.8], [0, 0.55, 0]], [10, [-0.4, 2.7, 4.4], [0, 0.55, 0]], [10.01, [-0.4, 2.2, 5.4], [0.3, 0.6, 0]], [14, [0.9, 2.2, 5.6], [0.8, 0.6, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = scene.background = room(), B = bench(18, 9); scene.add(B); const G = () => { const g = new THREE.Group(); scene.add(g); return g; }, set = [G(), G(), G(), G(), G()], loc = barPoles();
    // 1 the hanging clip
    const m1 = barMagnet(set[0]); m1.rotation.z = Math.PI / 2; m1.position.y = 3.55; stand(set[0], 3.75);
    const clip = new THREE.Group(); set[0].add(clip); mesh(clipGeo(), steelM("#d9dee3"), clip).scale.setScalar(0.95); const th = std("#f4efe2", { roughness: 0.9 }), thread = mesh(cyl(0.011, 0.011, 1, 8), th, set[0]); const knot = mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 20), th, clip, 0, -0.46, 0); knot.rotation.y = 1.2; const tape = mesh(new THREE.BoxGeometry(0.62, 0.012, 0.3), std("#e9d9a6", { roughness: 0.6 }), set[0], 0, 0.008, 0); tape.rotation.y = 0.3;
    // 2 filings on a clear sheet over the magnet
    const sheet = mesh(rbox(7.4, 4.7, 0.05, 0.12, 0.012), std("#f8f6ef", { roughness: 0.85 }), set[1], 0, 0.02, 0); sheet.rotation.x = -Math.PI / 2; const m2 = barMagnet(set[1]); m2.position.y = 0.26; const wd = real("wood", "#b98350"); for (const x of [-3.0, 3.0]) mesh(rbox(0.35, 0.44, 3.9, 0.04), wd, set[1], x, 0.27, 0);
    const pl = mesh(rbox(6.6, 4.1, 0.05, 0.1, 0.012), new THREE.MeshPhysicalMaterial({ color: "#eaf4f7", transparent: true, opacity: 0.13, roughness: 0.08, clearcoat: 1, depthWrite: false }), set[1], 0, 0.515, 0); pl.rotation.x = -Math.PI / 2; pl.castShadow = false; pl.renderOrder = 4;
    const Y2 = 0.545, C2 = toWorld(m2, loc), R = rng(77), fil = [], f = V(0, 0, 0), NF = S.hq === false ? 4500 : 10500;
    { const put = (x, z) => { if (Math.abs(x) > 3.15 || Math.abs(z) > 1.95 || fil.length >= NF) return; const b = field(C2, V(x, Y2 + 0.02, z), f), s = b.length(), k = clamp((s - 0.12) / 0.5); b.normalize(); const a = R() * 6.283; b.x += Math.cos(a) * (1 - k) * 0.9; b.z += Math.sin(a) * (1 - k) * 0.9; b.normalize(); if (b.y < -0.05) b.multiplyScalar(-1); b.y *= 0.9; fil.push({ x, z, s: 0.7 + R() * 0.75, q: new THREE.Quaternion().setFromUnitVectors(UP, b.normalize()), q0: new THREE.Quaternion().setFromUnitVectors(UP, V(Math.cos(a), 0.05 * R(), Math.sin(a)).normalize()), x0: x + (R() - 0.5) * 0.22, z0: z + (R() - 0.5) * 0.22, d: R() }); };
      // chains: filings sit in rows along lines of the field in the sheet
      const flat = C2.map((c) => [c[0], Y2, c[2], c[3]]), rows = []; for (let k = 0; k < 64; k++) { const a = (k + 0.5) / 64 * 6.283, s = k % 2 ? 1 : -1; for (const e of [1, -1]) rows.push(trace(flat, V(e * 1.07 + 0.3 * Math.cos(a), Y2, 0.3 * Math.sin(a) + (R() - 0.5) * 0.05), e, { step: 0.03, R: 3.6, near: 0.12 })); }
      const all = rows.flat(); for (let k = 0; k < NF * 0.66; k++) { const p = all[Math.floor(R() * all.length)]; put(p.x + (R() - 0.5) * 0.035, p.z + (R() - 0.5) * 0.035); } while (fil.length < NF * 0.97) put((R() - 0.5) * 6.3, (R() - 0.5) * 3.9); }
    const FM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.010, 0.056, 0.009), std("#2b2e33", { metalness: 0.75, roughness: 0.45 }), fil.length); FM.frustumCulled = false; FM.castShadow = S.hq !== false; set[1].add(FM); const M = new THREE.Matrix4(), P = V(0, 0, 0), Q = new THREE.Quaternion(), SS = V(1, 1, 1); let fk = "";
    const poseFil = (t) => { const fall = clamp(t / 5.2), al = seg(t, 5.4, 8.2), key = fall + "/" + al; if (key === fk) return; fk = key; fil.forEach((o, i) => { const u = (t - 0.5 - o.d * 3.4) / 0.75, y = u < 0 ? 4.5 : 4.5 * (1 - Math.min(1, u) ** 2), a = clamp(al * 1.5 - o.d * 0.5); P.set(lerp(o.x0, o.x, a), Y2 + 0.012 + y + 0.03 * Math.sin(Math.PI * clamp(a)) + Math.abs(0.034 * o.s * UP.dot(P.set(0, 1, 0).applyQuaternion(Q.copy(o.q0).slerp(o.q, a)))), lerp(o.z0, o.z, a)); M.compose(P, Q, SS.setScalar(u < 0 ? 0.001 : o.s)); FM.setMatrixAt(i, M); }); FM.instanceMatrix.needsUpdate = true; };
    // 3 field lines in space
    const m3 = barMagnet(set[2]); m3.position.y = 2.05; const rod = steelM("#aeb6bd"); mesh(cyl(0.035, 0.035, 1.8, 16), rod, set[2], 0, 0.95, 0); mesh(lathe([[0, 0], [0.5, 0], [0.52, 0.04], [0.48, 0.09], [0.08, 0.12], [0, 0.12]], 48), blackM("#2c4a5e"), set[2]);
    const C3 = toWorld(m3, loc), mid = V(0, 2.05, 0), rays = (az, ths) => { const a = []; for (const z of az) for (const h of ths) for (const e of [1, -1]) { const w = h * Math.PI / 180, p = V(e * (1.07 + 0.2 * Math.cos(w)), 2.05 + 0.2 * Math.sin(w) * Math.cos(z), 0.2 * Math.sin(w) * Math.sin(z)), l = trace(C3, p, e, { R: 3.4, mid }); if (e > 0) a.push(l); else if (l.open) a.push(l.reverse()); } return a; };
    const TH = [22, 52, 84, 112, 138], l3a = rays([0, Math.PI], TH).concat([1, -1].map((e) => { const l = trace(C3, V(e * 1.3, 2.05, 0), e, { R: 3.4, mid }); return e > 0 ? l : l.reverse(); })), l3b = rays([1, 2, 4, 5].map((k) => k * Math.PI / 3), TH); const F3a = fieldLines(set[2], l3a.length, { r: 0.017 }), F3b = fieldLines(set[2], l3b.length, { r: 0.013 }); const mida = (l, L) => (L.open || L[0].distanceTo(mid) > 3.3 ? (L[0].distanceTo(mid) > 3.3 ? 0.62 : 0.4) : 0.5);
    // 4 turning magnet with compasses
    const tt = new THREE.Group(); set[3].add(tt); mesh(lathe([[0, 0], [1.45, 0], [1.5, 0.03], [1.5, 0.1], [1.46, 0.13], [0, 0.13]], 96), real("wood", "#c08a55", { roughness: 0.45, clearcoat: 0.3 }), tt); const m4 = barMagnet(tt); m4.position.y = 0.34; const cps = []; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.39, c = compass(set[3], 0.42); c.g.position.set(Math.cos(a) * 2.35, 0.235, Math.sin(a) * 1.98); mesh(cyl(0.38, 0.4, 0.235, 40), wd, set[3], c.g.position.x, 0.1175, c.g.position.z); cps.push(c); } const F4 = fieldLines(set[3], 8, { r: 0.018, pts: 110 });
    // 5 train
    const tr = buildTrain(set[4]), F5 = fieldLines(set[4], 16, { r: 0.014, pts: 60, arrow: 4, color: '#3a2a86', glow: 0.35 }); const tag = (t, c) => { const o = label(t, { w: 0.42, h: 0.42, bg: c, color: "#ffffff", size: 0.8, round: 0.28 }); set[4].add(o); return o; }, tN = tag("N", "#c8281e"), tS = tag("S", "#1f55b8"), tN2 = tag("N", "#c8281e"); const table = mesh(new THREE.BoxGeometry(24, 0.2, 12), real("s891_felt", "#5d8a72", { roughness: 1 }), set[4], 0, -0.32, 0); table.castShadow = false;
    const bg5 = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#cfdcd8"); l.addColorStop(0.6, "#9db3ab"); l.addColorStop(1, "#5d8a72"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; c.fillStyle = "#f4efe0"; c.fillRect(90, 40, 210, 190); c.fillStyle = "#b9d6e6"; c.fillRect(106, 56, 84, 158); c.fillRect(200, 56, 84, 158); [["#c9574a", 560], ["#e0b04a", 600], ["#4a7fa8", 636], ["#6fa05a", 682], ["#8a5a8f", 716], ["#d9d2c0", 756]].forEach(([k, x], i) => { c.fillStyle = k; c.fillRect(x, 96 + (i % 3) * 12, 32, 130 - (i % 3) * 12); }); c.fillStyle = "#8b6240"; c.fillRect(530, 226, 300, 14); });
    const coup = (x, s, q) => { const a = []; for (let k = 0; k < 5; k++) { const w = k * 1.2566, r = 0.1; a.push([x - s * 0.02, CY + r * Math.sin(w), r * Math.cos(w), q], [x - s * 0.62, CY + r * Math.sin(w), r * Math.cos(w), -q]); } return a; };   // s: way the face looks; the back pole is inside the wood
    const trainLines = (xe, xw, q) => { // engine face north; wagon face south (q = -1) or north (q = 1)
      const C = coup(xe, 1, 1).concat(coup(xw, -1, q)), o = { step: 0.035, R: 2.6, mid: V((xe + xw) / 2, CY, 0), near: 0.06, max: 220 }, a = []; const n = 8; for (let k = 0; k < n; k++) { const h = (k - 3.5) / 3.5 * 0.15, w = h > 0 ? Math.PI / 2 : -Math.PI / 2, r = Math.abs(h); for (const e of [0, 1]) { if (e && q < 0) { if (k > 0 && k < n - 1) { a.push(null); continue; } a.push(trace(C, V(xw + 0.03, CY + 0.185 * Math.sin(w), 0), -1, o).reverse()); continue; } const p = V(e ? xw - 0.02 : xe + 0.02, CY + r * Math.sin(w), r * Math.cos(w)); a.push(trace(C, p, 1, o)); } } return a; };
    return function frame(k, t) {
      const n = k > 4 ? 4 : k; set.forEach((g, i) => { g.visible = i === n; }); B.visible = n < 4; scene.background = n === 4 ? bg5 : bg; const day = n === 4; S.key.intensity = day ? 2.9 : n === 2 ? 2.0 : 2.7; S.hemi.intensity = day ? 0.8 : 0.5; S.rim.intensity = day ? 1.0 : 2.0; S.fill.intensity = 0.8;
      if (n === 0) { const sw = 0.03 * Math.sin(t * 1.7), y = 1.62; clip.position.set(sw * 1.2, y, sw * 0.6); clip.rotation.set(0, 0.35 + 0.25 * Math.sin(t * 0.8), -sw * 0.6); const a = V(0, 0.01, 0), b = V(sw * 1.18, y - 0.5, sw * 0.6), d = b.clone().sub(a); thread.position.copy(a).add(b).multiplyScalar(0.5); thread.scale.y = d.length(); thread.quaternion.setFromUnitVectors(UP, d.normalize()); }
      else if (n === 1) poseFil(t);
      else if (n === 2) { F3a.set(l3a, seg(t, 0.8, 4.2), mida); F3b.set(l3b, seg(t, 4.8, 7.6), mida); }
      else if (n === 3) { tt.rotation.y = -Math.PI * 1.0 * seg(t, 5.0, 11.4); const C = toWorld(m4, loc), o = { R: 4.6, mid: V(0, 0.34, 0), step: 0.05 }; const ls = cps.map((c) => { const p = c.g.position.clone(); p.y = 0.34; field(C, p, f); c.point(f.x, f.z); return through(C, p, o); }); ls.forEach((l) => l.forEach((p) => { p.y = 0.40; })); F4.set(ls, seg(t, 1.6, 4.2), (i, L) => { let b = 0, bd = 9; const c = cps[i].g.position; const E = even(L, 110); E.forEach((p, j) => { const d = Math.abs(Math.hypot(p.x - c.x, p.z - c.z) - 0.72); if (d < bd && j > 4 && j < 106) { bd = d; b = j; } }); return b / 109; }); }
      else {
        let xe, xw, q; const quiz = k === 5;
        if (!quiz && t < 7) { q = -1; const x = lin(t, 0.6, 3.2), jump = clamp((t - 3.0) / 0.9); xe = lerp(-1.1, -0.42, seg(t, 0.4, 3.4)); xw = lerp(0.75, -0.42 + 0.001, jump ** 2.4); const mv = -1.1 * seg(t, 4.4, 7.4); xe += mv; xw = jump < 1 ? xw : xe + 0.002; }
        else { q = 1; const u = quiz ? (t < 10 ? 0 : seg(t, 10.7, 13.6)) : seg(t, 8.2, 13.4); xe = -0.42 + (quiz ? 1.5 : 1.6) * u; xw = xe + 0.80 - 0.12 * Math.sin(Math.PI * u) + 0.05 * u; }
        tr.at(xe, xw); const gap = xw - xe; F5.set(trainLines(xe, Math.max(xw, xe + 0.04), q), 1, (i, L) => (gap < 0.12 ? null : q < 0 ? 0.5 : 0.35)); F5.show(gap > 0.06); const on = !quiz || t > 10.4; tN.visible = on; tN.position.set(xe - 0.24, 1.01, 0.46); tS.visible = q < 0; tS.position.set(xw + 0.24, 1.01, 0.46); tN2.visible = on && q > 0; tN2.position.set(xw + 0.24, 1.01, 0.46);
      }
    };
  }
};

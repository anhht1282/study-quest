// Film "Why is there a ½ in the area of a triangle?" - Mathematics 7, topic 15.3 The area of a triangle.
// A sandwich is cut along its diagonal; then a triangle whose top is not above a corner. Every number is measured from the shapes.
import { THREE, V, clamp, seg, lerp, rng, real, LOOKS, mesh, sphere, cyl, std, bench, backdrop, radial } from "./core.js";

// ------------------------------------------------------------------ helpers for films about lengths and areas (other films import them)
const F = "'Segoe UI', system-ui, -apple-system, sans-serif";
export const BLUE = "#1f6fc4", ORANGE = "#cf5a14";
/** area of a polygon [[x, y], ...] */
export const areaOf = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
export const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** a measured number as text: at most 2 decimals, no zeros at the end */
export const num = (x) => String(Math.round(x * 100) / 100);
/** a card with text that always faces the camera; h = height in units */
export function tag(s, parent, { h = 0.46, color = "#17222d", bg = "rgba(255,253,245,.96)" } = {}) {
  const c = document.createElement("canvas"); let g = c.getContext("2d"); const font = "800 104px " + F; g.font = font; const W = Math.ceil(g.measureText(s).width) + 84; c.width = W; c.height = 160; g = c.getContext("2d");
  if (bg) { g.fillStyle = bg; g.beginPath(); const r = 62, a = 12; g.moveTo(a + r, a); g.arcTo(W - a, a, W - a, 160 - a, r); g.arcTo(W - a, 160 - a, a, 160 - a, r); g.arcTo(a, 160 - a, a, a, r); g.arcTo(a, a, W - a, a, r); g.fill(); }
  g.font = font; g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, W / 2, 86);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })), k = h * W / 160; o.scale.set(k, h, 1); o.renderOrder = 40; if (parent) parent.add(o);
  o.show = (p) => { o.visible = p > 0.01; o.material.opacity = clamp(p * 1.5); o.scale.set(k * (0.7 + 0.3 * p), h * (0.7 + 0.3 * p), 1); }; return o;
}
const flat = (color) => new THREE.MeshBasicMaterial({ color, toneMapped: false });
const bar = (m, parent, A, B, w) => { const o = mesh(cyl(w, w, 1, 10), m, parent); o.castShadow = o.receiveShadow = false; o.position.copy(A).lerp(B, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); o.scale.y = A.distanceTo(B); return o; };
/** measuring line with two arrow heads and end marks, from a to b; show(p) draws it */
export function dim(a, b, color, parent, { w = 0.02, front = false } = {}) {
  const g = new THREE.Group(), m = flat(color), L = a.distanceTo(b); if (front) { m.depthTest = false; m.transparent = true; } parent.add(g); g.position.copy(a); g.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  const rod = bar(m, g, V(0, 0.1, 0), V(0, L - 0.1, 0), w), h1 = mesh(cyl(0, w * 3.4, w * 9, 18), m, g), h2 = mesh(cyl(0, w * 3.4, w * 9, 18), m, g); h1.rotation.x = Math.PI; for (const o of [rod, h1, h2]) { o.castShadow = o.receiveShadow = false; if (front) o.renderOrder = 30; }
  g.show = (p) => { g.visible = p > 0.08; const l = Math.max(0.2, L * p); h1.position.y = w * 4.5; h2.position.y = l - w * 4.5; rod.position.y = l / 2; rod.scale.y = Math.max(0.01, l - w * 14); }; g.show(1); return g;
}
/** dashed line; show(p) draws it from a to b */
export function dashed(a, b, color, parent, { w = 0.022, step = 0.17, front = false } = {}) {
  const g = new THREE.Group(), m = flat(color), n = Math.max(1, Math.round(a.distanceTo(b) / step)); if (front) { m.depthTest = false; m.transparent = true; } parent.add(g);
  const D = []; for (let k = 0; k < n; k++) { const o = bar(m, g, a.clone().lerp(b, (k + 0.18) / n), a.clone().lerp(b, (k + 0.82) / n), w); if (front) o.renderOrder = 29; D.push(o); }
  g.show = (p) => { g.visible = p > 0.01; D.forEach((o, k) => { o.visible = (k + 0.5) / n < p; }); }; return g;
}
/** the small square of a right angle at c, between the directions u and v */
export function square(c, u, v, s, color, parent, { w = 0.02, front = false } = {}) {
  const g = new THREE.Group(), m = flat(color), A = c.clone().addScaledVector(u, s), B = A.clone().addScaledVector(v, s), C = c.clone().addScaledVector(v, s); if (front) { m.depthTest = false; m.transparent = true; } parent.add(g); [bar(m, g, A, B, w), bar(m, g, B, C, w)].forEach((o) => { if (front) o.renderOrder = 29; }); return g;
}
/** upright block over a convex polygon [[x, z], ...] from y0 to y1; edges with soft[i] (edge i to i + 1) are rounded by r, cut edges stay sharp and exact */
export function slab(P, soft, y0, y1, r, steps = 5) {
  const n = P.length, pos = [], nor = [], idx = [], sg = Math.sign(P.reduce((s, p, i) => { const q = P[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0));
  const E = P.map((p, i) => { const q = P[(i + 1) % n], l = far(p, q); return { x: (q[1] - p[1]) / l * sg, z: -(q[0] - p[0]) / l * sg, c: 0 }; }); E.forEach((e, i) => { e.c = e.x * P[i][0] + e.z * P[i][1]; });
  const ring = (d) => P.map((p, i) => { const a = E[(i + n - 1) % n], b = E[i], ca = a.c - (soft[(i + n - 1) % n] ? d : 0), cb = b.c - (soft[i] ? d : 0), D = a.x * b.z - a.z * b.x; return [(ca * b.z - a.z * cb) / D, (a.x * cb - ca * b.x) / D]; });
  const prof = []; for (let k = 0; k <= steps; k++) { const f = Math.PI / 2 * (1 - k / steps); prof.push([y0 + r * (1 - Math.sin(f)), r * (1 - Math.cos(f)), -f]); } for (let k = 0; k <= steps; k++) { const f = Math.PI / 2 * k / steps; prof.push([y1 - r * (1 - Math.sin(f)), r * (1 - Math.cos(f)), f]); }
  const R = prof.map((q) => ring(q[1]));
  E.forEach((e, i) => { for (let k = 0; k < prof.length; k++) { const j = (i + 1) % n, f = soft[i] ? prof[k][2] : 0; for (const v of [R[k][i], R[k][j]]) { pos.push(v[0], prof[k][0], v[1]); nor.push(e.x * Math.cos(f), Math.sin(f), e.z * Math.cos(f)); } if (k) { const q = pos.length / 3 - 4; sg > 0 ? idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3) : idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } });
  for (const top of [0, 1]) { const q = pos.length / 3, L = R[top ? R.length - 1 : 0]; L.forEach((v) => { pos.push(v[0], top ? y1 : y0, v[1]); nor.push(0, top ? 1 : -1, 0); }); for (let k = 1; k < n - 1; k++) (sg > 0) === !!top ? idx.push(q, q + k + 1, q + k) : idx.push(q, q + k, q + k + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); G.setIndex(idx); return G;
}
/** moves a piece drawn in its place: turned by ang about the upright line through (px, pz), then shifted */
export function turn(o, px, pz, ang, dx = 0, dy = 0, dz = 0) { const c = Math.cos(ang), s = Math.sin(ang); o.rotation.y = ang; o.position.set(px - (px * c + pz * s) + dx, dy, pz - (-px * s + pz * c) + dz); }
/** wooden cutting board with its top at y = 0 */
export function board(w, d, color = "#c08a54") {
  const s = new THREE.Shape(), x = w / 2, y = d / 2, r = 0.35; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  const G = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 14 }); G.rotateX(-Math.PI / 2); G.translate(0, -0.25, 0); return mesh(G, real("wood", color, { roughness: 0.62 }), null);
}
/** kitchen knife: the cutting edge lies on the x axis, tip at x = 0, handle at +x */
export function knife(L = 6.4, H = 0.72) {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0.1); s.quadraticCurveTo(0.35, 0, 1, 0); s.lineTo(L, 0); s.lineTo(L, H); s.lineTo(1.5, H); s.quadraticCurveTo(0.5, H * 0.86, 0, 0.1);
  const G = new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: true, bevelSize: 0.012, bevelOffset: -0.012, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 18 }); G.translate(0, 0, -0.007); mesh(G, real("m7153Steel", "#cfd6dc", { metalness: 0.6, roughness: 0.32, envMapIntensity: 2.2 }), g);
  const h = new THREE.Shape(); h.moveTo(L - 0.05, 0.18); h.quadraticCurveTo(L + 1.4, 0.02, L + 2.9, 0.1); h.quadraticCurveTo(L + 3.2, 0.36, L + 3.05, 0.72); h.quadraticCurveTo(L + 1.4, 0.8, L - 0.05, H + 0.02); h.closePath(); const HG = new THREE.ExtrudeGeometry(h, { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelOffset: -0.06, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 18 }); HG.translate(0, 0, -0.08); mesh(HG, real("wood", "#4a2c1c", { roughness: 0.45, clearcoat: 0.3 }), g);
  for (const x of [0.6, 1.5, 2.4]) { const o = mesh(cyl(0.06, 0.06, 0.3, 20), std("#d8c48a", { metalness: 0.9, roughness: 0.3 }), g, L + x, 0.42, 0); o.rotation.x = Math.PI / 2; } return g;
}
/** a cut of the knife along the ground line A (far end) - B (near end, where the handle is); q 0..1 comes, cuts, goes */
export function slice(k, A, B, q, top) {
  k.visible = q > 0 && q < 1; if (!k.visible) return; const dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, i = 1 - seg(q, 0, 0.32), d = seg(q, 0.3, 0.68), e = seg(q, 0.74, 1), saw = 0.3 * Math.sin(d * Math.PI * 4) * (1 - d), s = -0.45 + saw + 8 * i + 8.5 * e;
  k.rotation.y = Math.atan2(-uz, ux); k.position.set(A[0] + ux * s, lerp(top + 0.35 + 0.5 * i, 0.004, d) + 1.7 * seg(q, 0.72, 0.9), A[1] + uz * s);
}

// ------------------------------------------------------------------ the sandwich: 14 cm by 10 cm; the shapes are given in cm from the front left corner
const U = 0.3, BASE = 14, HIGH = 10, TOPX = 4, X = (x) => (x - BASE / 2) * U, Z = (y) => (HIGH / 2 - y) * U, W = (P) => P.map(([x, y]) => [X(x), Z(y)]), T1 = 0.36, T2 = 0.66, T3 = 1.0;
LOOKS.m7153Bread = `float d = min(${(BASE * U / 2).toFixed(3)} - abs(q.x), ${(HIGH * U / 2).toFixed(3)} - abs(q.z)), n = fbm(q * 5.); vec2 c = cells(q * vec3(9., 11., 9.)); float s = vn(q * 34.), pore = (1. - smoothstep(.12, .42, c.x)) * step(.35, n), k = 1. - smoothstep(.015, .075, d + .05 * (n - .45));
  hgt = -.014 * pore * (1. - k) + .004 * s + .006 * n; tint = mix(vec3(.93, .80, .58) * (.9 + .12 * s + .16 * (n - .4)) * (1. - .16 * pore), mix(vec3(.30, .12, .035), vec3(.58, .27, .085), n * 1.3) * (.9 + .2 * s), k);`;
LOOKS.m7153Fill = `float n = fbm(q * 4.), s = vn(q * 26.), v = (q.y - ${T1}) / ${(T2 - T1).toFixed(2)} + .16 * (n - .45); vec3 ham = mix(vec3(.86, .42, .38), vec3(.95, .62, .56), s), ch = vec3(1., .70, .16), to = mix(vec3(.72, .07, .03), vec3(.95, .30, .12), smoothstep(.45, .8, s)), le = mix(vec3(.20, .42, .07), vec3(.55, .74, .22), s);
  tint = v < .27 ? ham : v < .47 ? ch : v < .78 ? to : le; hgt = .012 * s; for (int i = 0; i < 3; i++) { float b = i == 0 ? .27 : i == 1 ? .47 : .78; tint *= mix(.45, 1., smoothstep(0., .045, abs(v - b))); }`;
LOOKS.m7153Steel = `float s = vn(vec3(q.x * 1.5, q.y * 90., 1.)), b = smoothstep(.26, .285, q.y); hgt = .0006 * s; tint = mix(vec3(1.35, 1.38, 1.42), vec3(.72, .75, .80) + .5 * smoothstep(.3, .8, q.y), b) * (.86 + .2 * s) * (.85 + .3 * vn(vec3(q.x * .8, 2., 1.)));`;
LOOKS.m7153Leaf = `float n = vn(q * 9.), s = vn(q * 40.); hgt = .006 * s; tint = mix(vec3(.55, .85, .38), vec3(1.2, 1.2, .9), n) * (.85 + .25 * s);`;
let M = null;
/** one piece of the sandwich over the polygon P (cm); edge i is crust when outer[i] */
function piece(P, outer, parent) {
  const g = new THREE.Group(), Q = W(P); parent.add(g); mesh(slab(Q, outer, 0.004, T1, 0.07), M.bread, g); mesh(slab(Q, outer, T2, T3, 0.07), M.bread, g);
  const c = Q.reduce((s, p) => [s[0] + p[0] / Q.length, s[1] + p[1] / Q.length], [0, 0]), S = slab(Q, outer, T1, T2, 0.0001, 1); void c; mesh(S, M.fill, g);
  Q.forEach((a, i) => { // frilly lettuce looking out between the slices, on the crust sides only
    if (!outer[i]) return; const b = Q[(i + 1) % Q.length], l = far(a, b), N = Math.round(l * 26), K = 5, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; let nx = dz, nz = -dx; const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (nx * mid[0] + nz * mid[1] < 0) { nx = -nx; nz = -nz; }
    const p = [], id = []; for (let u = 0; u <= N; u++) for (let v = 0; v <= K; v++) { const s = u / N, f = v / K, e = Math.min(1, Math.min(s, 1 - s) * l / 0.12), o = -0.05 + f * (0.10 + 0.03 * Math.sin(u * 0.37 + i * 2)) * e, y = T2 - 0.05 + f * f * 0.055 * Math.sin(u * 0.95 + 1.3 * Math.sin(u * 0.21 + i)) * e - 0.03 * f; p.push(a[0] + dx * l * s + nx * o, y, a[1] + dz * l * s + nz * o); if (u && v) { const w = u * (K + 1) + v; id.push(w, w - 1, w - K - 1, w - 1, w - K - 2, w - K - 1); } }
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setIndex(id); G.computeVertexNormals(); mesh(G, M.leaf, g);
  }); return g;
}
const RECT = [[0, 0], [BASE, 0], [BASE, HIGH], [0, HIGH]], HALF1 = [[0, 0], [BASE, 0], [0, HIGH]], HALF2 = [[BASE, 0], [BASE, HIGH], [0, HIGH]], MID = [[0, 0], [BASE, 0], [TOPX, HIGH]], END1 = [[0, 0], [TOPX, HIGH], [0, HIGH]], END2 = [[BASE, 0], [BASE, HIGH], [TOPX, HIGH]];
const A0 = areaOf(RECT), A1 = areaOf(HALF1), A3 = areaOf(MID);   // 140, 70, 70
// tent: 3 m wide, pole 2 m. Flag: 20 cm wide, 24 cm high, sloping edge 26 cm
const TM = 1.3, TENT = [[-1.5, 0], [1.5, 0], [0, 2]], FL = 0.118, FLAG = [[-10, 0], [10, 0], [0, -24]];
const CAMT = [0, 0.35, 0.25];

export default {
  id: "m7-15-3", book: "7", sec: "15.3", poster: 1, title: { en: "Why is there a ½ in the area of a triangle?", vi: "Vì sao công thức diện tích tam giác có số ½?" },
  scenes: [
    { name: "Question", dur: 7, en: "Why is there a half in the area of a triangle?", vi: "Diện tích tam giác = ½ × đáy × chiều cao. Số ½ ở đâu ra?", caps: [[0.8, 7, "Triangle area: where does the <b>½</b> come from?"]],
      cam: [[0, [4.6, 3.6, 6.6], [0.1, 0.3, 0.1]], [7, [1.4, 5.6, 6.9], [0, 0.35, 0.2]]] },
    { name: "Cut", dur: 16, flow: true, en: "Cut the cake along its diagonal. Turn one half round and put it on top of the other. The two triangles match exactly.", vi: "Cắt bánh theo đường chéo. Xoay một nửa rồi đặt lên nửa kia: hai tam giác vừa khít nhau.", caps: [[0.8, 5.4, `Rectangle: ${num(far(RECT[0], RECT[1]))} × ${num(far(RECT[1], RECT[2]))} = <b>${num(A0)} cm²</b>`], [5.8, 10, "Cut along the <b>diagonal</b>."], [10.4, 13.6, "Turn one half around."], [14.0, 16, "The two triangles are <b>equal</b>."]],
      cam: [[0, [-0.9, 7.0, 6.4], CAMT], [6.6, [-0.5, 7.2, 6.2], CAMT], [9.8, [1.8, 6.2, 8.0], [0, 0.75, 0.1]], [16, [-0.8, 6.8, 7.8], [0, 0.75, 0.1]]] },
    { name: "Formula", dur: 10.5, flow: true, en: "The triangle is half of the rectangle around it. They have the same base and the same height.", vi: "Tam giác là một nửa hình chữ nhật bao quanh nó: cùng đáy, cùng chiều cao.", caps: [[0.8, 5.8, "Area = <b>½</b> × <b class='lo'>base</b> × <b class='hi'>height</b>"], [6.2, 10.5, `<b>½</b> × ${BASE} × ${HIGH} = <b>${num(A1)} cm²</b>`]],
      cam: [[0, [-0.8, 7.4, 6.6], [0.1, 0.35, 0.2]], [10.5, [-0.4, 7.7, 6.2], [0.1, 0.35, 0.2]]] },
    { name: "Any triangle", dur: 17.5, flow: true, en: "This time, the top is not above a corner. Turn the two end pieces. They still cover the triangle exactly, so the triangle is still half of the rectangle.", vi: "Đỉnh không nằm trên góc nào cả. Hai mẩu thừa xoay lại vẫn phủ kín tam giác, nên tam giác vẫn là một nửa.", caps: [[0.8, 5.4, "Now the top is <b>not above a corner</b>."], [7.2, 12.6, "Turn the two end pieces."], [13, 17.5, "They cover the triangle: <b>still ½</b>"]],
      cam: [[0, [0.6, 7.2, 6.6], CAMT], [7.4, [0.2, 7.4, 7.0], [0, 0.45, 0.2]], [12.6, [-0.6, 7.6, 7.6], [0.1, 0.8, 0.1]], [17.5, [0.4, 9.0, 6.2], [0.2, 0.9, 0.15]]] },
    { name: "Tent", dur: 12, flow: true, en: "The height of the tent is its straight pole, perpendicular to the base. Do not use the sloping edge of the cloth.", vi: "Mặt trước lều: chiều cao là cây cột thẳng đứng, vuông góc với đáy, không phải mép vải xiên.", caps: [[0.8, 6.2, "Use the <b class='hi'>perpendicular height</b>, not the sloping edge."], [6.6, 12, `½ × ${num(far(TENT[0], TENT[1]))} × ${num(TENT[2][1])} = <b>${num(areaOf(TENT))} m²</b>`]],
      cam: [[0, [-3.6, 1.7, 8.6], [0, 1.1, 0]], [5, [0.9, 1.6, 7.9], [0, 1.16, 0]], [12, [0.4, 1.6, 7.5], [0, 1.16, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "What is the area of this flag? Be careful: you do not need every measurement.", ans: "Right! It is 240 square centimetres.", vi: "Lá cờ hình tam giác. Coi chừng: có một số đo không cần dùng.", caps: [[0.6, 10, "What is the <b>area</b> of the red flag?"], [10.5, 14, `½ × ${num(far(FLAG[0], FLAG[1]))} × ${num(-FLAG[2][1])} = <b class='big'>${num(areaOf(FLAG))} cm²</b>`]],
      cam: [[0, [-1.1, -1.0, 8.0], [0, -1.2, 0]], [14, [0.9, -1.1, 7.8], [0, -1.2, 0]]] }
  ],
  async build(S) {
    const { scene } = S, kit = new THREE.Group(), K = rng(77); scene.add(kit); const top = bench(46, 26, "#5d4636"); top.position.y = -0.3; kit.add(top); kit.add(board(7.4, 5.0));
    const bgK = backdrop((g) => radial(g, 480, 200, 640, [[0, "#8a8172"], [0.5, "#4b4843"], [1, "#1c1c1e"]]));
    M = { bread: real("m7153Bread", "#ffffff", { roughness: 0.88 }), fill: real("m7153Fill", "#ffffff", { roughness: 0.45 }), leaf: real("m7153Leaf", "#6f9f32", { roughness: 0.5, side: THREE.DoubleSide }) };
    const t = true, f = false, whole = piece(RECT, [t, t, t, t], kit), h1 = piece(HALF1, [t, f, t], kit), h2 = piece(HALF2, [t, t, f], kit), mid = piece(MID, [t, f, f], kit), rest = piece([[0, 0], [BASE, 0], [BASE, HIGH], [TOPX, HIGH]], [t, t, t, f], kit), e1 = piece(END1, [f, t, t], kit), e2 = piece(END2, [t, t, f], kit), kn = knife(); kit.add(kn);
    const P3 = (x, y, h) => V(X(x), h, Z(y)), Y = T3 + 0.02;
    // lines and numbers
    const g1 = new THREE.Group(), g2 = new THREE.Group(), g3 = new THREE.Group(); kit.add(g1, g2, g3); const bT = "base " + num(far(HALF1[0], HALF1[1])) + " cm", hT = "height " + num(far(HALF1[2], HALF1[0])) + " cm";
    const base = dim(P3(0, -0.9, 0.06), P3(BASE, -0.9, 0.06), BLUE, kit), bl = tag(num(BASE) + " cm", g1, { color: BLUE }), up = dim(P3(-0.9, 0, T3), P3(-0.9, HIGH, T3), ORANGE, kit), ul = tag(num(HIGH) + " cm", g1, { color: ORANGE }), bl2 = tag(bT, kit, { color: BLUE }), ul2 = tag(hT, kit, { color: ORANGE });
    bl.position.copy(P3(BASE / 2, -1.6, 0.1)); ul.position.copy(P3(-2.7, HIGH / 2, T3)); bl2.position.copy(bl.position); ul2.position.copy(P3(-3.9, HIGH / 2 + 0.4, T3));
    const diag = dashed(P3(0, HIGH, Y), P3(BASE, 0, Y), "#b3231a", kit), box = [[HALF2[2], HALF2[1]], [HALF2[1], HALF2[0]]].map(([a, b]) => dashed(P3(...a, 0.05), P3(...b, 0.05), "#fff3c4", g2)), sq = square(P3(0, 0, Y), V(1, 0, 0), V(0, 0, -1), 0.26, "#b3231a", g2);
    const c1 = dashed(P3(TOPX, HIGH, Y), P3(0, 0, Y), "#b3231a", g3), c2 = dashed(P3(TOPX, HIGH, Y), P3(BASE, 0, Y), "#b3231a", g3), dot = mesh(sphere(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: "#b3231a", toneMapped: false }), g3); dot.position.copy(P3(TOPX, HIGH, Y));
    const Y2 = 2 * T3 + 0.03, ph = dim(P3(TOPX, 0, Y2), P3(TOPX, HIGH, Y2), ORANGE, kit, { w: 0.03 }), pq = square(P3(TOPX, 0, Y2), V(1, 0, 0), V(0, 0, -1), 0.26, ORANGE, kit), pl = tag("perpendicular height " + num(HIGH) + " cm", kit, { color: ORANGE }); pl.position.copy(P3(TOPX + 9.2, HIGH * 0.92, Y2));
    const crumbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.024, 0), std("#e8cf9f", { roughness: 0.95 }), 90); { const m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let k = 0; k < 90; k++) { const s = K(), w = (K() - 0.5) * 2.2, z = 0.5 + K(); m.compose(P3(lerp(-0.6, BASE + 1.2, s) + w * 0.5, lerp(HIGH + 0.3, -0.9, s) + w, 0.012), q.setFromEuler(new THREE.Euler(K() * 6, K() * 6, 0)), V(z, z * 0.8, z)); crumbs.setMatrixAt(k, m); } } crumbs.receiveShadow = true; kit.add(crumbs);
    // small tomatoes beside the board
    const tm = new THREE.MeshPhysicalMaterial({ color: "#c8200f", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }), gr = std("#4f7a2a", { side: THREE.DoubleSide }); [[-4.6, -2.2, 0.36, 0.4], [-5.3, -1.75, 0.33, 2], [-4.75, -1.35, 0.31, 4]].forEach(([x, z, r, a]) => { const o = new THREE.Group(); mesh(sphere(r, 40, 28), tm, o).scale.y = 0.92; for (let k = 0; k < 5; k++) { const s = mesh(new THREE.ConeGeometry(r * 0.13, r * 0.75, 6), gr, o, Math.cos(k * 1.257) * r * 0.36, r * 0.9, Math.sin(k * 1.257) * r * 0.36); s.rotation.set(Math.sin(k * 1.257) * 1.75, 0, -Math.cos(k * 1.257) * 1.75); } mesh(cyl(r * 0.05, r * 0.07, r * 0.4, 8), gr, o, 0, r * 1.05, 0).rotation.z = 0.3; o.position.set(x, -0.3 + r * 0.92, z); o.rotation.set(0.25 * Math.sin(a), a, 0.3); kit.add(o); });

    const tent = buildTent(S), flags = buildFlags(S);
    return function frame(k, t) {
      const kitchen = k < 4; kit.visible = kitchen; tent.g.visible = k === 4; flags.g.visible = k === 5; scene.background = kitchen ? bgK : k === 4 ? tent.bg : flags.bg;
      S.key.intensity = k === 4 ? 2.6 : 2.4; S.key.color.set(k === 4 ? "#ffe2b8" : "#fff3e2"); S.key.position.set(k === 4 ? -6 : 5, 8, k === 4 ? 7 : 6); S.hemi.intensity = kitchen ? 0.55 : 0.75; S.rim.intensity = kitchen ? 0.9 : 1.1; S.fill.intensity = 0.55; scene.environmentIntensity = 0.5;
      if (k === 4) { tent.pose(t); return; } if (k === 5) { flags.pose(t); return; }
      for (const o of [whole, h1, h2, mid, rest, e1, e2]) { o.visible = false; turn(o, 0, 0, 0); } kn.visible = false; for (const o of [g1, g2, g3, crumbs, pq]) o.visible = false; for (const o of [base, up, bl2, ul2, diag, ph, pl]) o.show(0);
      const cx = X(BASE / 2), cz = Z(HIGH / 2), gap = 0.016;
      if (k === 0) { whole.visible = true; }
      else if (k === 1) {
        const cut = t > 8.1, m = seg(t, 1.2, 2.6) * (1 - seg(t, 5.2, 5.8)); g1.visible = true; base.show(m); up.show(m); bl.show(seg(t, 2.0, 2.8) * (1 - seg(t, 5.2, 5.8))); ul.show(seg(t, 2.4, 3.2) * (1 - seg(t, 5.2, 5.8))); diag.show(t < 7.6 ? seg(t, 5.6, 6.6) : 0);
        whole.visible = !cut; h1.visible = h2.visible = cut; crumbs.visible = cut; slice(kn, [X(0), Z(HIGH)], [X(BASE), Z(0)], (t - 6.0) / 4.0, T3);
        const s = seg(t, 9.6, 10.8), r = seg(t, 11.3, 13.1), d = seg(t, 13.0, 13.9), n = [HIGH, BASE], l = Math.hypot(...n), a = gap + 0.42 * s * (1 - d), up1 = 0.16 * seg(t, 10.5, 11.5) * (1 - d) + (T3 + 0.002) * seg(t, 10.5, 11.5); void l;
        turn(h1, 0, 0, 0, -gap * (1 - d), 0, gap * (1 - d)); turn(h2, cx, cz, Math.PI * r, a * n[0] / l * (1 - d), up1, -a * n[1] / l * (1 - d));
      } else if (k === 2) {
        const s = seg(t, 0.2, 2.2); h1.visible = h2.visible = g2.visible = true; turn(h2, cx, cz, Math.PI * (1 - s), 1.75 * s, (T3 + 0.002) * (1 - s) + 1.5 * Math.sin(Math.PI * s), -0.75 * s); box.forEach((b, i) => b.show(seg(t, 1.8 + i * 0.4, 2.8 + i * 0.4))); sq.visible = t > 4.4;
        base.show(seg(t, 2.6, 3.8)); bl2.show(seg(t, 3.2, 4.0)); up.show(seg(t, 3.8, 5.0)); ul2.show(seg(t, 4.4, 5.2));
      } else {
        const cut1 = t > 4.12, cut2 = t > 6.55; g3.visible = t < 6.55; dot.visible = t > 0.8; dot.scale.setScalar(Math.max(0.01, seg(t, 0.8, 1.4))); c1.show(cut1 ? 0 : seg(t, 1.6, 2.4)); c2.show(seg(t, 1.2, 2.2)); crumbs.visible = cut1;
        if (t < 4.9) slice(kn, [X(TOPX), Z(HIGH)], [X(0), Z(0)], (t - 2.4) / 2.5, T3); else slice(kn, [X(TOPX), Z(HIGH)], [X(BASE), Z(0)], (t - 4.9) / 2.4, T3);
        whole.visible = !cut1; rest.visible = cut1 && !cut2; e1.visible = cut1; mid.visible = e2.visible = cut2; const s = seg(t, 6.9, 7.7), H = T3 + 0.002;   // the left end turns and lands first, then the right end, so they never meet in the air
        const la = seg(t, 7.6, 8.4), da = seg(t, 9.9, 10.4), lb = seg(t, 9.6, 10.4), db = seg(t, 12.1, 12.9);
        turn(e1, X(TOPX / 2), cz, Math.PI * seg(t, 8.3, 9.9), -(gap * (cut1 ? 1 : 0) + 0.3 * s) * (1 - da), H * la + 0.16 * la * (1 - da), 0); turn(e2, X((TOPX + BASE) / 2), cz, -Math.PI * seg(t, 10.3, 12.1), (gap + 0.42 * s + 0.42 * lb) * (1 - db), H * lb + 0.16 * lb * (1 - db), 0);
        base.show(seg(t, 13.0, 13.8)); bl2.show(seg(t, 13.3, 14.0)); ph.show(seg(t, 13.8, 15.0)); pq.visible = t > 15; pl.show(seg(t, 14.6, 15.4));
      }
    };
  }
};

// ------------------------------------------------------------------ the tent in a meadow
LOOKS.m7153Canvas = `float n = fbm(q * 2.2), a = atan(q.x, 2.75 - q.y), w = vn(vec3(a * 11., q.y * .5, q.z * 1.3)), s = vn(q * 60.); hgt = .03 * w * smoothstep(2.6, 1.2, q.y) + .012 * n + .0008 * s; tint = vec3(.70 + .34 * n + .16 * w) * vec3(1.02, 1., .95) * mix(vec3(.62, .60, .48), vec3(1.), smoothstep(0., .32, q.y + .12 * n));`;
LOOKS.m7153Pole = `float g = fbm(vec3(q.x * 9., q.y * .8, q.z * 9.)), l = vn(vec3(q.x * 60., q.y * 2.5, q.z * 60.)); hgt = .004 * l; tint = mix(vec3(.66, .54, .44), vec3(1.1, 1.05, 1.), .5 * (.5 + .5 * sin(g * 26.)) + .5 * l);`;
LOOKS.m7153Soil = `float n = fbm(q * 1.4), s = vn(q * 14.); hgt = .03 * s; tint = mix(vec3(.6, .75, .45), vec3(1.15, 1.1, .8), n) * (.7 + .5 * s);`;
function buildTent(S) {
  const g = new THREE.Group(), R = rng(5), P = TENT.map(([x, y]) => [x * TM, y * TM]), half = P[1][0], H = P[2][1], L = 4.4, cloth = real("m7153Canvas", "#d9b98a", { roughness: 0.85, side: THREE.DoubleSide }), hem = real("m7153Canvas", "#8f6b43", { roughness: 0.9 }), rope = std("#efe6cf", { roughness: 0.9 }); S.scene.add(g);
  const soil = mesh(new THREE.PlaneGeometry(40, 30), real("m7153Soil", "#5f7a35", { roughness: 1 }), g, 0, 0, -6); soil.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { // roof cloth: hangs a little between the ridge and the ground, straight at the front edge
    const N = 28, p = [], id = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const u = i / N, v = j / N, b = -0.10 * Math.sin(Math.PI * v) * Math.min(1, u * 3) * (0.7 + 0.3 * Math.cos(u * 12)); p.push(s * (half * v + b * 0.8), H * (1 - v) + b * 0.6, -L * u); if (i && j) { const w = i * (N + 1) + j; id.push(w, w - 1, w - N - 1, w - 1, w - N - 2, w - N - 1); } } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setIndex(id); G.computeVertexNormals(); mesh(G, cloth, g);
    const a = V(0, H, 0.012), b = V(s * half, 0, 0.012), e = bar(hem, g, a, b, 0.03); e.castShadow = true;
    for (const z of [-0.6, -2.2]) { const q = V(s * half * 0.5, H * 0.5, z), w = V(s * (half + 0.95), 0.02, z + 0.1); bar(rope, g, q, w, 0.012); const peg = mesh(cyl(0.028, 0.02, 0.42, 10), real("wood", "#a87848"), g, w.x, 0.1, w.z); peg.rotation.z = -s * 0.5; }
  }
  const sh = new THREE.Shape(); sh.moveTo(...P[0]); sh.lineTo(...P[1]); sh.lineTo(...P[2]); sh.closePath(); mesh(new THREE.ShapeGeometry(sh), cloth, g); bar(hem, g, V(P[0][0], 0.02, 0.012), V(P[1][0], 0.02, 0.012), 0.028);
  for (const x of [0.13]) { bar(hem, g, V(x, 0.02, 0.006), V(x, H * (1 - x / half) - 0.02, 0.006), 0.014); for (let k = 0; k < 6; k++) { const o = mesh(new THREE.CapsuleGeometry(0.024, 0.12, 4, 10), real("wood", "#7a4d2a"), g, x, 0.3 + k * 0.33, 0.03); o.rotation.z = Math.PI / 2; } }
  const pole = mesh(cyl(0.045, 0.05, H + 0.16, 20), real("m7153Pole", "#b98350", { roughness: 0.6 }), g, 0, (H + 0.16) / 2, 0.075); pole.castShadow = true;
  // lantern beside the tent
  const la = new THREE.Group(), tin = std("#2f5d50", { metalness: 0.5, roughness: 0.4 }); la.position.set(-2.75, 0, 0.75); g.add(la); mesh(new THREE.LatheGeometry([[0.001, 0], [0.2, 0], [0.21, 0.05], [0.2, 0.16], [0.12, 0.2], [0.1, 0.24], [0.001, 0.24]].map((p) => new THREE.Vector2(...p)), 32), tin, la); mesh(new THREE.LatheGeometry([[0.09, 0.24], [0.15, 0.34], [0.15, 0.44], [0.09, 0.56]].map((p) => new THREE.Vector2(...p)), 32), new THREE.MeshPhysicalMaterial({ color: "#fff1cf", transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide }), la).castShadow = false; mesh(new THREE.LatheGeometry([[0.1, 0.56], [0.13, 0.6], [0.07, 0.68], [0.06, 0.74], [0.001, 0.75]].map((p) => new THREE.Vector2(...p)), 32), tin, la); mesh(sphere(0.045, 14, 12), new THREE.MeshBasicMaterial({ color: "#ffc45a", toneMapped: false }), la, 0, 0.36, 0).scale.y = 1.7; for (const s of [-1, 1]) bar(tin, la, V(s * 0.19, 0.1, 0), V(s * 0.17, 0.62, 0), 0.014); const ha = mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 30, Math.PI), tin, la, 0, 0.62, 0); ha.scale.y = 1.4;
  // grass
  const n = S.hq === false ? 5000 : 11000, bl = new THREE.PlaneGeometry(0.035, 0.3, 1, 3), bp = bl.attributes.position; for (let i = 0; i < bp.count; i++) { const v = bp.getY(i) / 0.3 + 0.5; bp.setXYZ(i, bp.getX(i) * (1 - v * 0.92), v * 0.3, 0.09 * v * v); } bl.computeVertexNormals(); const gm = new THREE.InstancedMesh(bl, std("#ffffff", { side: THREE.DoubleSide, roughness: 0.8 }), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); let i = 0; while (i < n) { const x = (R() - 0.5) * 15, z = 3.4 - Math.pow(R(), 1.3) * 11; const s = 0.55 + R() * 0.8; if (Math.abs(x) < half + 0.12 && z > -L - 0.2 && z < 0.8) continue; m.compose(V(x, 0, z), q.setFromAxisAngle(V(0, 1, 0), R() * 6.28), V(1, s, 1)); gm.setMatrixAt(i, m); gm.setColorAt(i, c.set(["#6f9238", "#86a548", "#587d2e", "#a3ab55"][i % 4])); i++; } gm.receiveShadow = true; g.add(gm);
  const bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 330); l.addColorStop(0, "#6f9fc6"); l.addColorStop(0.7, "#cfdccf"); l.addColorStop(1, "#f3dfb4"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(5px)"; const r = rng(12); c.fillStyle = "#8aa39a"; c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= 960; x += 60) c.lineTo(x, 172 - 34 * Math.sin(x * 0.011 + 1) - 14 * r()); c.lineTo(960, 330); c.fill(); for (let k = 0; k < 130; k++) { const x = r() * 960, h = 60 + r() * 58; c.fillStyle = ["#3d5b3a", "#4d6b40", "#35503a"][k % 3]; c.beginPath(); c.moveTo(x - h * 0.3, 270); c.lineTo(x, 270 - h); c.lineTo(x + h * 0.3, 270); c.fill(); } c.fillStyle = "#55703a"; c.fillRect(0, 262, 960, 300); });
  const b = dim(V(P[0][0], 0.02, 0.05), V(P[1][0], 0.02, 0.05), BLUE, g, { w: 0.028, front: true }), bt = tag(num(far(...P) / TM) + " m", g, { color: BLUE, h: 0.5 }), h = dim(V(0, 0.02, 0.05), V(0, H, 0.05), ORANGE, g, { w: 0.028, front: true }), ht = tag(num(H / TM) + " m", g, { color: ORANGE, h: 0.5 }), sq = square(V(0, 0.02, 0.05), V(-1, 0, 0), V(0, 1, 0), 0.26, ORANGE, g, { w: 0.022, front: true }); bt.position.set(0.95, -0.12, 0.3); ht.position.set(-0.6, H * 0.42, 0.2);
  return { g, bg, pose(t) { b.show(seg(t, 1.6, 2.8)); bt.show(seg(t, 2.4, 3.2)); h.show(seg(t, 3.0, 4.4)); ht.show(seg(t, 3.9, 4.7)); sq.visible = t > 4.3; } };
}

// ------------------------------------------------------------------ party flags on a cord
function clothTex(col, dots) { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d"); g.fillStyle = col; g.fillRect(0, 0, 512, 512); if (dots) { g.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { g.beginPath(); g.arc(i * 64 + (j % 2) * 32, j * 60, 9, 0, 7); g.fill(); } } g.globalAlpha = 0.10; for (let k = 0; k < 512; k += 4) { g.fillStyle = "#000"; g.fillRect(k, 0, 1.6, 512); g.fillStyle = "#fff"; g.fillRect(0, k, 512, 1.6); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.42, 0.42); t.anisotropy = 8; return t; }
function buildFlags(S) {
  const g = new THREE.Group(); S.scene.add(g); const P = FLAG.map(([x, y]) => [x * FL, y * FL]), sh = new THREE.Shape(); sh.moveTo(...P[0]); sh.lineTo(...P[2]); sh.lineTo(...P[1]); sh.closePath(); const G = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), cord = std("#f1ead8", { roughness: 0.95 }), all = [], step = 2.75;
  const inn = (k) => { const c = [0, P[2][1] / 3]; return P.map((p) => [lerp(p[0], c[0], k), lerp(p[1], c[1], k)]); };
  [["#2c78b8", 1], ["#e9b526", 0], ["#c5281f", 0], ["#3b9460", 1], ["#e27a25", 0]].forEach(([col, d], i) => { const f = new THREE.Group(); f.position.x = (i - 2) * step; g.add(f); mesh(G, new THREE.MeshStandardMaterial({ map: clothTex(col, d), roughness: 0.9 }), f); const st = new THREE.MeshBasicMaterial({ color: "#fff6e0" }), Q = inn(0.075); Q.forEach((a, j) => { const b = Q[(j + 1) % 3], n = Math.round(far(a, b) / 0.085); for (let k = 0; k < n; k++) bar(st, f, V(...a, 0.014).lerp(V(...b, 0.014), (k + 0.2) / n), V(...a, 0.014).lerp(V(...b, 0.014), (k + 0.75) / n), 0.006); }); all.push(f); });
  const N = 900, p = []; for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= N; i++) { const x = -7.5 + 15 * i / N; pts.push(V(x, 0.012 + 0.017 * Math.cos(x * 26 + k * Math.PI), 0.006 + 0.017 * Math.sin(x * 26 + k * Math.PI))); } p.push(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 1100, 0.021, 7), cord, g)); }
  const bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#a9cfe0"); l.addColorStop(0.45, "#8fb07a"); l.addColorStop(1, "#4f7240"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(22px)"; const r = rng(31); for (let k = 0; k < 90; k++) { c.fillStyle = ["rgba(70,110,50,.5)", "rgba(120,160,80,.45)", "rgba(220,235,190,.35)", "rgba(50,85,45,.5)"][k % 4]; c.beginPath(); c.arc(r() * 960, 90 + r() * 450, 20 + r() * 60, 0, 7); c.fill(); } });
  const H = P[2][1], z = 0.05, b = dim(V(P[0][0], 0.2, z), V(P[1][0], 0.2, z), BLUE, g, { w: 0.022 }), bt = tag(num(far(...FLAG)) + " cm", g, { color: BLUE, h: 0.42 }), h = dashed(V(0, 0, z), V(0, H, z), "#ffffff", g, { w: 0.02 }), ht = tag(num(-H / FL) + " cm", g, { h: 0.42 }), sq = square(V(0, 0, z), V(1, 0, 0), V(0, -1, 0), 0.24, "#ffffff", g), nx = -H, ny = P[1][0], l = Math.hypot(nx, ny), o = 0.14, s = dim(V(P[1][0] + nx / l * o, -ny / l * o, z), V(nx / l * o, H - ny / l * o, z), "#17222d", g, { w: 0.022 }), stt = tag(num(far(P[1], P[2]) / FL) + " cm", g, { h: 0.42 }); void sq;
  bt.position.set(0, 0.5, z); ht.position.set(0, H * 0.4, z); stt.position.set(P[1][0] / 2 + 0.62, H * 0.62, z);
  return { g, bg, pose(t) { all.forEach((f, i) => { f.rotation.x = i === 2 ? 0 : 0.05 * Math.sin(t * 1.3 + i * 1.7); }); b.show(seg(t, 0.6, 1.4)); bt.show(seg(t, 1.0, 1.6)); h.show(seg(t, 1.4, 2.2)); ht.show(seg(t, 1.8, 2.4)); s.show(seg(t, 2.2, 3.0)); stt.show(seg(t, 2.6, 3.2)); } };
}

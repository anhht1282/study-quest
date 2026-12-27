// Film "How many small glasses?" - Mathematics 7, topic 7.4 Dividing fractions. Volumes are real: the drink in the tilted jug is solved from its volume.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, bench, vessel, glass, liquidMat } from "./core.js";
import { tex, write, tag, dim, slab, counter, show, room } from "./m7-1-6.js";

LOOKS.m774Peel = `float n = vn(q * 34.), m = vn(q * 5.); hgt = .010 * n; tint = vec3(.9 + .16 * m) * (.92 + .1 * n);`;
LOOKS.m774Crust = `float n = fbm(q * 4.), f = vn(q * 38.), u = fract((q.x - q.z * 1.5) / 1.2 + .5) - .5, top = smoothstep(.02, .2, q.y); float b = (1. - smoothstep(.10, .16, abs(u))) * top; hgt = .012 * n + .003 * f - .02 * b; tint = mix(mix(vec3(1.02, .86, .62), vec3(.72, .42, .22), n * 1.25), vec3(1.5, 1.45, 1.4), b * (.55 + .5 * f)) * (.9 + .16 * f);`;
LOOKS.m774Crumb = `vec2 c = cells(q * 11.); float n = vn(q * 40.), h = smoothstep(.10, .34, c.x); hgt = .02 * h + .004 * n; tint = mix(vec3(.74, .62, .44), vec3(1.), h) * (.92 + .1 * n);`;

const fr = (a, b) => "<span style='display:inline-block;vertical-align:middle;text-align:center;line-height:1.02;font-size:.84em;margin:0 .08em'><span style='display:block;border-bottom:.08em solid;padding:0 .14em'>" + a + "</span><span style='display:block'>" + b + "</span></span>";
/** draws a stacked fraction centred at x, y; returns nothing. s = height of one figure */
export function fraction(g, a, b, x, y, s, col) { write(g, a, x, y - s * 0.56, s, col); write(g, b, x, y + s * 0.62, s, col); g.font = "800 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif"; const w = Math.max(g.measureText(a).width, g.measureText(b).width) + s * 0.24; g.fillRect(x - w / 2, y - s * 0.045, w, s * 0.09); }
/** label with a fraction and a unit that faces the camera; h = height of the plate */
function fracTag(a, b, unit, col, h = 1.0) {
  const H = 240, s = 96, m = document.createElement("canvas").getContext("2d"); m.font = "800 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif"; const wf = Math.max(m.measureText(a).width, m.measureText(b).width) + 30, wu = unit ? m.measureText(unit).width + 26 : 0, W = Math.round(wf + wu + 64);
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(W, H, (g) => { g.fillStyle = "rgba(255,253,245,.97)"; g.beginPath(); g.roundRect(4, 4, W - 8, H - 8, 52); g.fill(); fraction(g, a, b, 32 + wf / 2, H / 2 + 2, s, col); if (unit) write(g, unit, 32 + wf + wu / 2 + 4, H / 2 + 4, s, col); }) })); q.scale.set(h * W / H, h, 1); q.renderOrder = 30; return q;
}

// ---- jug: inner radius R, 1 litre = LIT high; small glass: inner radius r, filled with exactly 1/8 litre
const R = 0.62, LIT = 2.1, H = 2.45, r = 0.34, AREA = Math.PI * R * R, L1 = AREA * LIT, GF = L1 / 8 / (Math.PI * r * r), GH = GF + 0.16, SY = 2.72, GX = 0.86, gx = (i) => (i - 2.5) * GX;
const STR = Array.from({ length: 80 }, (_, i) => { const x = -R + 2 * R * (i + 0.5) / 80; return [x, 2 * Math.sqrt(R * R - x * x) * 2 * R / 80]; });
const vol = (a, tn) => STR.reduce((s, [x, w]) => s + w * Math.min(H, Math.max(0, a + x * tn)), 0);
/** height of the surface on the axis for volume v (in litres) and tilt th */
const level = (v, th) => { const tn = Math.tan(th); let lo = -R * tn - 0.01, hi = H + R * tn + 0.01; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (vol(m, tn) < v * L1) lo = m; else hi = m; } return (lo + hi) / 2; };
/** tilt at which the drink just reaches the lip */
const POUR = Array.from({ length: 61 }, (_, i) => { const v = i / 80; let lo = 0, hi = 1.555; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2, tn = Math.tan(m); if (vol(H - R * tn, tn) > v * L1) lo = m; else hi = m; } return hi; });
const tiltAt = (v) => { const x = clamp(v / 0.75) * 60, i = Math.min(59, Math.floor(x)); return lerp(POUR[i], POUR[i + 1], x - i); };

function buildJug(parent) {
  const g = new THREE.Group(); parent.add(g); const J = vessel([[R * 0.96, 0], [R, 0.05], [R, H * 0.3], [R, H * 0.6], [R, H - 0.35], [R, H - 0.26], [R, H - 0.17], [R, H - 0.09], [R, H]], { lip: false, wall: 0.04 }); g.add(J.g); J.liquid.visible = false;
  const spout = (G) => { const p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), w = Math.exp(-a * a / 0.09) * clamp((y - H + 0.36) / 0.36) ** 2; p.setXYZ(i, x + 0.17 * w, y + 0.03 * w, z * (1 - 0.25 * w)); } G.computeVertexNormals(); return G; }; spout(J.glass.geometry);
  const lipG = new THREE.TorusGeometry(R + 0.02, 0.032, 12, 120); lipG.rotateX(Math.PI / 2); lipG.translate(0, H, 0); const lip = mesh(spout(lipG), glass("#eefaff", 1.6), g); lip.castShadow = false; lip.renderOrder = 7;
  const hg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-R, H - 0.3], [-R - 0.28, H - 0.2], [-R - 0.52, H - 0.45], [-R - 0.55, H - 0.95], [-R - 0.42, H - 1.45], [-R - 0.1, H - 1.75], [-R, H - 1.78]].map(([x, y]) => V(x, y, 0))), 60, 0.075, 16), hd = mesh(hg, glass("#e6f5fa", 1.5), g); hd.castShadow = false; hd.renderOrder = 7;
  // printed scale: eighths, with the quarters named
  const w = 1.5, ph = LIT + 0.3, pr = mesh(new THREE.CylinderGeometry(R + 0.046, R + 0.046, ph, 32, 1, true, -w / 2, w), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(520, 520 * ph / (w * (R + 0.046)), (c, W, HH) => {
    const y = (v) => HH * (1 - v * LIT / ph); c.fillStyle = "#ffffff"; c.strokeStyle = "rgba(20,30,40,.35)"; for (let k = 1; k <= 8; k++) { const big = k % 2 === 0; c.fillRect(big ? 40 : 40, y(k / 8) - (big ? 6 : 4), big ? 190 : 110, big ? 12 : 8); }
    c.shadowColor = "rgba(20,30,40,.55)"; c.shadowBlur = 10; [["1", "4"], ["1", "2"], ["3", "4"]].forEach(([a, b], k) => fraction(c, a, b, 296, y((k + 1) / 4), 78, "#ffffff")); write(c, "1 litre", 366, y(1) + 2, 82, "#ffffff"); }) }), g, 0, ph / 2, 0); pr.castShadow = pr.receiveShadow = false; pr.renderOrder = 8;
  // drink: a height field over the round floor
  const na = 56, nr = 12, n = (na + 1) * (nr + 1), pos = new Float32Array((n * 2 + (na + 1) * 2) * 3), idx = [], id = (o, i, j) => o + j * (na + 1) + i;
  for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) { const a = id(0, i, j), b = id(0, i + 1, j), c = id(0, i, j + 1), d = id(0, i + 1, j + 1); idx.push(a, c, b, b, c, d); const e = a + n, f = b + n, h = c + n, k = d + n; idx.push(e, f, h, f, k, h); }
  for (let i = 0; i < na; i++) { const a = 2 * n + i, b = a + na + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(pos, 3)); G.setIndex(idx); const juice = mesh(G, std("#f59a12", { roughness: 0.28, emissive: "#7a3a00", emissiveIntensity: 0.18 }), g); juice.frustumCulled = false; juice.castShadow = true;
  const fill = (v, th) => { juice.visible = v > 0.002; if (!juice.visible) return; const a = level(v, th), tn = Math.tan(th), Q = R - 0.012, top = (x) => Math.min(H, Math.max(0.012, a + x * tn)); let q = 0; const put = (x, y, z) => { pos[q++] = x; pos[q++] = y; pos[q++] = z; }; for (const up of [1, 0]) for (let j = 0; j <= nr; j++) for (let i = 0; i <= na; i++) { const s = Q * j / nr, f = i / na * Math.PI * 2, x = Math.cos(f) * s, z = -Math.sin(f) * s; put(x, up ? top(x) : 0.01, z); } for (const up of [1, 0]) for (let i = 0; i <= na; i++) { const f = i / na * Math.PI * 2, x = Math.cos(f) * Q; put(x, up ? top(x) : 0.01, -Math.sin(f) * Q); } G.attributes.position.needsUpdate = true; G.computeVertexNormals(); };
  /** puts the tip of the spout at (x, y) with tilt th */
  const pose = (x, y, z, th) => { g.rotation.z = -th; const lx = R + 0.15, c = Math.cos(th), s = Math.sin(th); g.position.set(x - (lx * c + H * s), y - (-lx * s + H * c), z); };
  return { g, fill, pose };
}
/** stream from the spout to the drink in the glass */
function buildStream(parent, color) {
  const N = 26, A = 14, G = new THREE.CylinderGeometry(1, 1, 1, A, N, true), m = mesh(G, std(color, { roughness: 0.2, emissive: "#7a3a00", emissiveIntensity: 0.2 }), parent), p = G.attributes.position; m.frustumCulled = false;
  return { m, set(x0, y0, x1, y1, a, b) { m.visible = b > a + 0.01; if (!m.visible) return; let q = 0; for (let j = 0; j <= N; j++) { const f = lerp(a, b, j / N), y = lerp(y0, y1, f * f * 0.75 + f * 0.25), x = lerp(x0, x1, Math.pow(f, 0.8)), w = lerp(0.075, 0.034, Math.sqrt(f)); for (let i = 0; i <= A; i++) { const t = i / A * Math.PI * 2; p.setXYZ(q++, x + Math.sin(t) * w, y, Math.cos(t) * w); } } p.needsUpdate = true; G.computeVertexNormals(); } };
}
function orange(parent, x, z, s) { const G = sphere(s, 48, 36), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / s, a = Math.hypot(p.getX(i), p.getZ(i)) / s; p.setY(i, p.getY(i) * (0.95 - 0.10 * Math.exp(-a * a * 26) * (y > 0 ? 1 : 0.6))); } G.computeVertexNormals(); const o = mesh(G, real("m774Peel", "#f28a12", { roughness: 0.42, clearcoat: 0.25 }), parent, x, s * 0.92, z); mesh(cyl(0.035, 0.045, 0.03, 10), std("#6b7a35", { roughness: 0.9 }), o, 0, s * 0.86, 0); return o; }
function halfOrange(parent, x, z, s, ry) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x, s * 0.86, z); g.rotation.set(1.02, ry, 0, "YXZ"); mesh(new THREE.SphereGeometry(s, 48, 24, 0, 6.2832, Math.PI / 2, Math.PI / 2), real("m774Peel", "#f28a12", { roughness: 0.42, clearcoat: 0.25 }), g);
  const f = mesh(new THREE.CircleGeometry(s, 64), new THREE.MeshStandardMaterial({ color: "#d9c4b0", roughness: 0.7, envMapIntensity: 0.4, map: tex(512, 512, (c) => { c.fillStyle = "#f28a12"; c.fillRect(0, 0, 512, 512); c.fillStyle = "#fbe9c4"; c.beginPath(); c.arc(256, 256, 244, 0, 7); c.fill(); const J = rng(5); for (let k = 0; k < 10; k++) { c.save(); c.translate(256, 256); c.rotate(k * 0.6283); const l = c.createRadialGradient(0, 0, 10, 0, 0, 225); l.addColorStop(0, "#ffc04a"); l.addColorStop(1, "#f58c12"); c.fillStyle = l; c.beginPath(); c.moveTo(16, 0); c.lineTo(200, -56); c.quadraticCurveTo(232, 0, 200, 56); c.closePath(); c.fill(); c.strokeStyle = "rgba(255,226,150,.5)"; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = (J() - 0.5) * 0.42, d = 60 + J() * 90; c.beginPath(); c.moveTo(Math.cos(a) * d, Math.sin(a) * d); c.lineTo(Math.cos(a) * (d + 44), Math.sin(a) * (d + 44)); c.stroke(); } c.restore(); } }) }), g); f.rotation.x = -Math.PI / 2; f.castShadow = false;
}
// ---- baguette of 60 cm (10 cm = 1 unit) in 4 equal pieces
const BL = 6, radius = (x) => 0.40 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / (BL / 2), 5)), 0.5) * (1 + 0.03 * Math.sin(x * 5.2));
function baguette(parent) {
  const crust = real("m774Crust", "#c98a45", { roughness: 0.72 }), crumb = real("m774Crumb", "#ffeec8", { roughness: 0.95, emissive: "#8a6a34", emissiveIntensity: 0.45 }), P = [];
  for (let k = 0; k < 4; k++) {
    const x0 = -BL / 2 + k * BL / 4, x1 = x0 + BL / 4, g = new THREE.Group(), nx = 60, na = 56, pos = [], idx = [], at = (x, f) => { const q = radius(x), y = Math.sin(f) * q, z = Math.cos(f) * q * 1.12, u = (((x - z * 1.5) / 1.2 + 0.5) % 1 + 1) % 1 - 0.5, b = Math.max(0, 1 - Math.abs(u) / 0.15) * clamp((y - 0.02) / 0.2); return [x, (y < 0 ? y * 0.78 : y) - 0.045 * b * b, z]; };
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= na; j++) pos.push(...at(lerp(x0, x1, i / nx), j / na * Math.PI * 2)); for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j; idx.push(a, a + na + 1, a + 1, a + 1, a + na + 1, a + na + 2); }
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, crust, g);
    for (const [x, s] of [[x0, -1], [x1, 1]]) { if (Math.abs(x) > BL / 2 - 0.01) continue; const c = [x, 0.02, 0], ix = []; for (let j = 0; j <= na; j++) c.push(...at(x, j / na * Math.PI * 2)); for (let j = 1; j <= na; j++) ix.push(0, s > 0 ? j + 1 : j, s > 0 ? j : j + 1); const D = new THREE.BufferGeometry(); D.setAttribute("position", new THREE.Float32BufferAttribute(c, 3)); D.setIndex(ix); D.computeVertexNormals(); mesh(D, crumb, g); }
    parent.add(g); P.push(g);
  } return P;
}
// ---- quiz: half-litre milk bottle and 1/10-litre cups, volumes from the same integral
const BOT = [[0.42, 0], [0.5, 0.05], [0.52, 0.2], [0.52, 1.15], [0.47, 1.36], [0.33, 1.62], [0.25, 1.82], [0.24, 2.1]].map(([q, y]) => [q * 0.92, y]), CUP = [[0.17, 0], [0.24, 0.03], [0.34, 0.16], [0.4, 0.34], [0.43, 0.56]];
const volume = (P, h) => { let s = 0; for (let i = 0; i < 400; i++) { const y = h * (i + 0.5) / 400; let k = 1; while (k < P.length - 1 && y > P[k][1]) k++; const q = lerp(P[k - 1][0], P[k][0], clamp((y - P[k - 1][1]) / (P[k][1] - P[k - 1][1]))); s += Math.PI * q * q * h / 400; } return s; };
export const MILK = 1.72, CUPL = (() => { let lo = 0, hi = 0.56; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (volume(CUP, m) < volume(BOT, 1.72) / 5) lo = m; else hi = m; } return lo; })();

export default {
  id: "m7-7-4", book: "7", sec: "7.4", poster: 1, title: { en: "How many small glasses?", vi: "Rót được mấy ly nhỏ? Chia cho phân số" },
  scenes: [
    { name: "Question", dur: 8, en: "The jug has three quarters of a litre. How many small glasses can we fill?", vi: "Bình có 3/4 lít nước cam. Mỗi ly nhỏ chứa 1/8 lít. Rót được mấy ly?", caps: [[0.8, 8, "How many " + fr(1, 8) + " litre <b>glasses</b> from " + fr(3, 4) + " litre?"]],
      cam: [[0, [-1.6, 2.6, 7.4], [-0.9, 0.95, 0]], [8, [0.5, 2.2, 6.9], [-0.5, 1.0, 0]]] },
    { name: "Pour", dur: 19, flow: true, en: "Each glass gets one eighth of a litre, and the jug is empty after 6 glasses. The answer is bigger than three quarters, because we are counting small parts.", vi: "Mỗi ly nhận đúng 1/8 lít. Bình cạn khi đủ 6 ly. Kết quả 6 lớn hơn 3/4, vì ta đếm xem có bao nhiêu phần nhỏ.", caps: [[0.8, 4.4, "Pour " + fr(1, 8) + " litre into each <b>glass</b>."], [14.0, 16.4, fr(3, 4) + " ÷ " + fr(1, 8) + " = <b class='big'>6</b>"], [16.6, 19, "The answer is <b>bigger</b> than " + fr(3, 4) + "."]],
      cam: [[0, [-0.6, 2.6, 10.2], [-0.3, 1.6, 0]], [3, [0, 2.9, 10.4], [0, 1.66, 0]], [14.6, [0.6, 2.9, 10.4], [0.1, 1.66, 0]], [17.2, [0.6, 3.0, 8.6], [-0.05, 1.0, 0]]] },
    { name: "Upside down", dur: 17, flow: true, en: "1 litre fills 8 glasses, so we need three quarters of 8. Turn one eighth upside down to get its reciprocal, 8. Dividing by one eighth is the same as multiplying by 8.", vi: "1 lít đầy 8 ly, nên 3/4 lít đầy 3/4 của 8 ly. Lật ngược 1/8 được 8/1: phân số nghịch đảo (reciprocal). Chia cho 1/8 cũng là nhân với 8/1.", caps: [[0.8, 4.4, "<b>1 litre</b> would fill 8 glasses."], [4.6, 7.8, "We have only " + fr(3, 4) + " litre."], [8.0, 11.4, "Turn " + fr(1, 8) + " <b>upside down</b>: its <b class='hi'>reciprocal</b> is " + fr(8, 1)], [11.6, 17, fr(3, 4) + " × " + fr(8, 1) + " = " + fr(24, 4) + " = <b class='big'>6</b>"]],
      cam: [[0, [-1.4, 2.7, 8.9], [0, 0.72, 0]], [17, [1.4, 2.9, 8.7], [0, 0.72, 0]]] },
    { name: "Baguette", dur: 13, flow: true, en: "Each piece is three twentieths of a metre. Turn this fraction upside down, then multiply. The loaf makes 4 pieces.", vi: "Ổ bánh mì dài 3/5 m, mỗi phần dài 3/20 m. Lật ngược 3/20 thành 20/3 rồi nhân: được 4 phần.", caps: [[0.8, 6.0, "<b>Baguette</b>: " + fr(3, 5) + " m. Each piece: " + fr(3, 20) + " m."], [6.2, 13, fr(3, 5) + " × " + fr(20, 3) + " = " + fr(60, 15) + " = <b class='big'>4</b> pieces"]],
      cam: [[0, [-2.4, 4.0, 7.6], [0, 0.35, 0.35]], [13, [1.4, 4.6, 7.4], [0, 0.35, 0.35]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Each cup holds one tenth of a litre. How many cups does half a litre fill?", ans: "Right! Half a litre fills 5 cups.", vi: "Chai có 1/2 lít sữa, mỗi tách chứa 1/10 lít. Rót được mấy tách?", caps: [[0.6, 10, fr(1, 2) + " litre milk. " + fr(1, 10) + " litre <b>cups</b>. How many?"], [10.5, 14, fr(1, 2) + " × " + fr(10, 1) + " = " + fr(10, 2) + " = <b class='big'>5</b> cups"]],
      cam: [[0, [-1.8, 2.8, 7.0], [0.1, 0.72, 0]], [10, [0.8, 2.8, 6.8], [0.1, 0.72, 0]], [10.01, [0.0, 3.3, 7.4], [0.45, 0.62, 0.1]], [14, [0.7, 3.3, 7.3], [0.45, 0.62, 0.1]]] }
  ],
  async build(S) {
    const { scene } = S, J = rng(31); scene.add(bench(46, 30, "#b98a5e")); scene.background = room("#c9c3b4", "#8d9490", "#3f4a4f");
    const A = new THREE.Group(); scene.add(A); const jug = buildJug(A), str = buildStream(A, "#f79f1a"), G = Array.from({ length: 8 }, () => { const o = vessel([[r * 0.97, 0], [r, 0.04], [r, GH]], { wall: 0.035, liquid: "#f59a12", opacity: 1 }); const m = o.liquid.material; m.transparent = false; m.depthWrite = true; m.roughness = 0.28; m.clearcoat = 0; m.emissive.set("#7a3a00"); m.emissiveIntensity = 0.18; const b = mesh(new THREE.CylinderGeometry(r + 0.03, r + 0.02, 0.07, 48, 1, true), glass("#dff2f7", 1.2), o.g, 0, -0.035, 0); b.castShadow = false; b.renderOrder = 5; A.add(o.g); return o; });
    const fruit = new THREE.Group(); A.add(fruit); orange(fruit, 2.0, -1.5, 0.5); orange(fruit, 2.95, -1.2, 0.47); halfOrange(fruit, 1.25, -1.0, 0.46, 0.25);
    const num = counter(6, "#c2410c", A, 0.5), nums = Array.from({ length: 6 }, (_, i) => { const o = tag(String(i + 1), "#ffffff", 0.52, { bg: "#c2410c" }); A.add(o); return o; }); num.at(0);
    const q34 = fracTag("3", "4", "litre", "#b45309", 0.86), q18 = fracTag("1", "8", "litre", "#1766b0", 0.86), t1 = tag("1 litre", "#1766b0", 0.56), t34 = fracTag("3", "4", "litre", "#b45309", 0.92); A.add(q34, q18, t1, t34);
    const d1 = dim(V(-4 * GX, GH + 0.55, 0), V(4 * GX, GH + 0.55, 0), "#1766b0", A, 0.03), d34 = dim(V(-4 * GX, GH + 0.55, 0), V(2 * GX, GH + 0.55, 0), "#d9670b", A, 0.03);
    // baguette on a board
    const B = new THREE.Group(); scene.add(B); mesh(slab(7.4, 0.16, 2.5, 0.05), real("wood", "#a9713f", { roughness: 0.6 }), B, 0, 0, 0.25); const bread = baguette(B); bread.forEach((g) => { g.position.y = 0.16 + 0.33; });
    const kn = new THREE.Group(); B.add(kn); kn.position.set(0.2, 0.17, 1.15); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(2.9, 0); sh.quadraticCurveTo(3.25, 0.03, 3.3, 0.16); sh.lineTo(3.1, 0.3); sh.lineTo(0, 0.3); const bl = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.022, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), new THREE.MeshPhysicalMaterial({ color: "#e3e8ea", metalness: 0.55, roughness: 0.36, envMapIntensity: 1.6 }), kn, 0, 0.012, 0); bl.rotation.x = -Math.PI / 2; const ha = mesh(slab(1.6, 0.14, 0.3, 0.05), real("wood", "#4a2a18", { roughness: 0.45, clearcoat: 0.3 }), kn, -0.78, -0.02, -0.15); ha.castShadow = true; for (const x of [-1.25, -0.8, -0.3]) mesh(cyl(0.035, 0.035, 0.01, 16), std("#c9b27a", { metalness: 0.9, roughness: 0.3 }), kn, x, 0.122, -0.15); kn.rotation.y = 0.04;
    const b0 = dim(V(-BL / 2, 1.18, 0), V(BL / 2, 1.18, 0), "#d9670b", B, 0.03), b1 = dim(V(-0.75, 1.12, 0), V(0.75, 1.12, 0), "#1766b0", B, 0.03), t35 = fracTag("3", "5", "m", "#b45309", 0.9), t320 = fracTag("3", "20", "m", "#1766b0", 0.9), bn = Array.from({ length: 4 }, (_, i) => { const o = tag(String(i + 1), "#ffffff", 0.52, { bg: "#c2410c" }); B.add(o); return o; }); B.add(t35, t320);
    // milk bottle and cups
    const M = new THREE.Group(); scene.add(M); const bot = vessel(BOT, { wall: 0.045, liquid: "#fbf8ef", opacity: 1 }); { const m = bot.liquid.material; m.transparent = false; m.depthWrite = true; m.roughness = 0.35; } M.add(bot.g); bot.g.position.set(-1.9, 0.05, 0);
    const pc = new THREE.MeshPhysicalMaterial({ color: "#fbfaf6", roughness: 0.18, clearcoat: 0.8, side: THREE.DoubleSide }), cg = new THREE.LatheGeometry([[0.0001, -0.03], [0.17, -0.03], [0.18, -0.05], [0.2, -0.05], [0.21, -0.02], [0.27, 0.01], [0.37, 0.15], [0.43, 0.34], [0.455, 0.56], [0.445, 0.575], [0.43, 0.56], [0.4, 0.34], [0.34, 0.16], [0.24, 0.03], [0.17, 0], [0.0001, 0]].map((p) => new THREE.Vector2(...p)), 56), hh = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.42, 0.44, 0), V(0.6, 0.47, 0), V(0.68, 0.33, 0), V(0.56, 0.17, 0), V(0.37, 0.15, 0)]), 32, 0.038, 12);
    const milk = std("#fffcf2", { roughness: 0.4 }), cups = Array.from({ length: 7 }, (_, i) => { const g = new THREE.Group(); M.add(g); mesh(cg, pc, g); mesh(hh, pc, g); g.rotation.y = -0.6 + 0.25 * J(); const w = mesh(cyl(1, 1, 0.012, 48), milk, g); w.castShadow = false; return { g, w }; }), cupR = (y) => { let k = 1; while (k < CUP.length - 1 && y > CUP[k][1]) k++; return lerp(CUP[k - 1][0], CUP[k][0], (y - CUP[k - 1][1]) / (CUP[k][1] - CUP[k - 1][1])); };
    const m12 = fracTag("1", "2", "litre", "#1766b0", 0.8), m110 = fracTag("1", "10", "litre", "#b45309", 0.8), cn = Array.from({ length: 5 }, (_, i) => { const o = tag(String(i + 1), "#ffffff", 0.46, { bg: "#c2410c" }); M.add(o); return o; }); M.add(m12, m110);

    const T0 = 2.5, PER = 1.95, PT = 1.4, poured = (t, i) => 0.125 * lin(t, T0 + i * PER, T0 + i * PER + PT), REST = [gx(0) - 0.5, H];   // litres poured into glass i by time t
    return function frame(k, t) {
      A.visible = k < 3; B.visible = k === 3; M.visible = k === 4; S.key.intensity = 2.3; S.hemi.intensity = 0.75; S.rim.intensity = 1.0; S.fill.intensity = 0.6; scene.environmentIntensity = 0.65;
      if (k < 3) {
        nums.forEach((o) => show(o, 0)); [q34, q18, t1, t34].forEach((o) => show(o, 0)); d1.userData.set(0); d34.userData.set(0); str.set(0, 0, 0, 0, 0, 0); fruit.visible = k < 2; jug.g.visible = k < 2;
        G.forEach((o, i) => { o.g.visible = k === 2 || (k === 0 ? i < 1 : i < 6); o.g.position.set(k === 2 ? (i - 3.5) * GX : k === 0 ? 0.55 : gx(i) + 0.55, 0.07, 0); });
        if (k === 0) { jug.pose(-1.7 + R + 0.15, H + 0.045, 0, 0); jug.fill(0.75, 0); G[0].fill(0); show(q34, seg(t, 1.6, 2.4)); q34.position.set(-3.35, 1.62, 0); show(q18, seg(t, 2.8, 3.6)); q18.position.set(1.85, 0.62, 0); fruit.position.set(-0.3, 0, -0.5); }
        else if (k === 1) {
          fruit.position.set(1.2, 0, -1.2); let v = 0.75; for (let i = 0; i < 6; i++) v -= poured(t, i); let th, x, y = SY; const X = (i) => gx(i) + 0.55 - 0.2, i = Math.max(0, Math.min(5, Math.floor((t - T0) / PER))), a = T0 + i * PER;
          if (t < T0) { const p = seg(t, 0.9, 2.3), up = seg(t, 0.7, 1.7); th = (tiltAt(0.75) - 0.12) * p + 0.12 * seg(t, 2.2, T0); x = lerp(-3.55, X(0), p); y = lerp(H + 0.045, SY + 0.1 * Math.sin(Math.PI * p), up); }
          else { th = tiltAt(v); const m = i < 5 ? seg(t, a + PT + 0.02, a + PER) : 0; x = lerp(X(i), X(Math.min(5, i + 1)), m); th -= 0.1 * Math.sin(Math.PI * lin(t, a + PT, a + PER)) * (i < 5 ? 1 : 0); }
          const e = seg(t, 14.0, 16.2); if (e > 0) { th *= 1 - e; x = lerp(x, -2.75, e); y = lerp(SY, H + 0.045, seg(t, 14.7, 16.4)) + 0.5 * Math.sin(Math.PI * e); }
          jug.pose(x, y, e > 0 || t < T0 ? -0.95 * (e > 0 ? e : 0) : 0, th); jug.fill(Math.max(0, v), Math.min(1.53, th));
          G.forEach((o, n) => { if (n > 5) return; const f = poured(t - 0.2, n) / 0.125; o.fill(f > 0 ? 0.004 + GF * f : 0); show(nums[n], seg(t, T0 + n * PER + PT + 0.1, T0 + n * PER + PT + 0.5)); nums[n].position.set(gx(n) + 0.55, 0.52, 0); });
          if (t >= T0 && t < 14.2) { const s = t - a; str.set(x - 0.015, SY - 0.01, gx(i) + 0.55, 0.07 + GF * poured(t - 0.2, i) / 0.125, clamp((s - PT) / 0.24), clamp(s / 0.24)); }
        } else {
          G.forEach((o, n) => o.fill(n < 6 ? GF : 0)); const p = seg(t, 1.0, 2.2) * (1 - seg(t, 4.2, 4.7)), q = seg(t, 4.8, 6.0); d1.userData.set(p); show(t1, p); t1.position.set(0, GH + 0.57, 0.05); d34.userData.set(q); show(t34, q); t34.position.set(-GX, GH + 0.62, 0.05);
          nums.forEach((o, n) => { show(o, seg(t, 11.8 + n * 0.3, 12.1 + n * 0.3)); o.position.set((n - 3.5) * GX, 0.52, 0); });
        }
      } else if (k === 3) {
        const s = seg(t, 6.4, 8.4), a = seg(t, 0.9, 2.0) * (1 - seg(t, 3.2, 3.6)), b = seg(t, 3.7, 4.6); bread.forEach((g, i) => { g.position.x = (i - 1.5) * 0.3 * s; g.position.z = 0; show(bn[i], seg(t, 8.2 + i * 0.35, 8.6 + i * 0.35)); bn[i].position.set((i - 1.5) * (BL / 4 + 0.3), 0.6, 0.5); });
        b0.userData.set(a); show(t35, a); t35.position.set(0, 1.3, 0.05); const bx = -BL / 2 + BL / 8 - 0.45 * s; b1.position.x = bx - 0.75; b1.userData.set(b); show(t320, b); t320.position.set(bx, 1.72, 0.05);
      } else {
        const an = t >= 10; bot.fill(an ? 0 : MILK); cups.forEach(({ g, w }, i) => { const p = an ? (i < 5 ? [-1.1 + i * 0.96, 0.55] : [0.6 + (i - 5) * 1.2, -1.0]) : [[0.2, 0.75], [1.25, 0.55], [2.3, 0.75], [0.75, -0.35], [1.8, -0.35], [2.8, -0.45], [-0.3, -0.35]][i]; g.position.set(p[0], 0.05, p[1]); w.visible = an && i < 5; w.scale.set(cupR(CUPL) - 0.004, 1, cupR(CUPL) - 0.004); w.position.y = CUPL - 0.006; });
        bot.g.position.set(an ? -2.1 : -1.9, 0.05, an ? -0.7 : 0); const p = seg(t, 1.0, 1.7) * (an ? 0 : 1); show(m12, p); m12.position.set(-1.9, 0.62, 0.6); show(m110, p); m110.position.set(1.35, 1.2, -0.4);
        cn.forEach((o, i) => { show(o, an ? seg(t, 11 + i * 0.35, 11.3 + i * 0.35) : 0); o.position.set(-1.1 + i * 0.96, 0.27, 1.0); });
      }
    };
  }
};

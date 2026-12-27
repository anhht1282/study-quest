// Film "How can maths name a street?" - Mathematics 7, topic 11.3 Lines parallel to the axes (a small town seen by a drone; streets are lines of a grid).
// Exports the coloured name plates (rich), map pins, the bus, the crowns of trees and a small geometry joiner.
import { THREE, V, seg, lerp, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, UP } from "./core.js";
import { rbox, lathe, picture, steelM } from "./lab-emag.js";
import { sky, grassTile, asphaltTile } from "./m8-5-1.js";
import { car } from "./m8-15-2.js";
import { tram } from "./s8-3-3.js";

const F = "'Segoe UI', system-ui, -apple-system, sans-serif", BL = "#5cc0ff", OR = "#ffb14a", M = (n) => String(n).replace("-", "−");
const VX = [-24, -20, -16, -12, -8, -4, 0, 3, 7, 11, 15, 19, 23], HY = [-20, -16, -12, -8, -4, -2, 0, 4, 8, 12, 16, 20, 24], ROAD = 0.62;   // the streets are the lines x = VX and y = HY
const TX = 3, BY = -2, PARK = { x0: 3, x1: 7, y0: -4, y1: -2 }, QA = [-8, 4], QB = [3, 4];

/** one geometry from many (position, normal, uv) */
export function join(list) {
  const p = [], n = [], u = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...(g.attributes.uv ? g.attributes.uv.array : new Array(g.attributes.position.count * 2).fill(0))); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); return G;
}
/** plate with words in several colours, parts = [[text, colour], ...]; faces the camera, h = share of the picture height. at(camera, position, 0..1) */
export function rich(parent, parts, { h = 0.075, bg = "rgba(10,24,36,.9)" } = {}) {
  const c = document.createElement("canvas"), g = c.getContext("2d"), f = "700 132px " + F; g.font = f; const w = parts.map((p) => g.measureText(p[0]).width), W = Math.ceil(w.reduce((a, b) => a + b, 0)) + 80; c.width = W; c.height = 200; g.font = f; g.textBaseline = "middle";
  g.fillStyle = bg; g.beginPath(); const r = 48; g.moveTo(r + 4, 4); g.arcTo(W - 4, 4, W - 4, 196, r); g.arcTo(W - 4, 196, 4, 196, r); g.arcTo(4, 196, 4, 4, r); g.arcTo(4, 4, W - 4, 4, r); g.fill(); let x = 40; parts.forEach(([s, col], i) => { g.fillStyle = col; g.fillText(s, x, 105); x += w[i]; });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W / 200, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = 22; m.visible = false; parent.add(m); const P = V(0, 0, 0);
  return { m, at(cam, p, k = 1) { k = clamp(k); m.visible = k > 0.01; if (!m.visible) return; m.position.copy(p); m.quaternion.copy(cam.quaternion); m.material.opacity = k; P.copy(p); if (parent.localToWorld) parent.localToWorld(P); m.scale.setScalar(cam.position.distanceTo(P) * 2 * Math.tan(cam.fov * Math.PI / 360) * h * (0.7 + 0.3 * k)); } };
}
/** crown of a tree: 4 lumpy balls in one geometry, about 1 wide, its foot at y = 0 */
export function crownGeo(seed = 3, detail = 2) {
  const R = rng(seed), L = []; for (let k = 0; k < 4; k++) { const G = new THREE.IcosahedronGeometry(k ? 0.27 + 0.08 * R() : 0.4, detail), p = G.attributes.position, n = G.attributes.normal, o = R() * 9, c = k ? V(0.26 * Math.cos(k * 2.1 + o), 0.42 + 0.2 * R(), 0.26 * Math.sin(k * 2.1 + o)) : V(0, 0.5, 0), q = V(0, 0, 0); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const f = 1 + 0.10 * Math.sin(q.x * 21 + o) * Math.cos(q.y * 24 + o) + 0.08 * Math.sin(q.z * 33 + q.x * 12 + o); n.setXYZ(i, ...q.clone().normalize().toArray()); q.multiplyScalar(f).add(c); p.setXYZ(i, q.x, q.y, q.z); } L.push(G); }
  return join(L);
}
/** red map pin, its tip at the origin, 1 high */
export function pin(parent, color = "#d8281f") {
  const g = new THREE.Group(); parent.add(g); mesh(lathe([[0, 0], [0.03, 0.06], [0.12, 0.3], [0.24, 0.5], [0.30, 0.66], [0.29, 0.80], [0.2, 0.94], [0.1, 0.99], [0, 1]], 40), new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 1 }), g); mesh(sphere(0.13, 24, 16), std("#ffffff", { roughness: 0.4 }), g, 0, 0.92, 0); return g;
}
/** city bus, 1.7 long, looks to +x, wheels on y = 0 */
export function bus(color = "#c92a2a") {
  const g = new THREE.Group(), p = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1 }), w = std("#f3f1ea", { roughness: 0.4 }), gl = new THREE.MeshPhysicalMaterial({ color: "#14212b", roughness: 0.06, clearcoat: 1 }), dk = std("#1a1c1e", { roughness: 0.8 }), box = (x, y, z, W, H, D, m, r = 0.03) => mesh(rbox(W, H, D, r, Math.min(0.02, H * 0.3)), m, g, x, y, z);
  box(0, 0.17, 0, 1.7, 0.22, 0.40, p); box(0, 0.33, 0, 1.68, 0.16, 0.385, gl); box(0, 0.425, 0, 1.7, 0.05, 0.40, p); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) box(-0.72 + k * 0.24, 0.33, s * 0.193, 0.03, 0.16, 0.012, p, 0.004); box(-0.45, 0.465, 0, 0.42, 0.05, 0.26, w); box(0.35, 0.462, 0, 0.3, 0.04, 0.24, w); for (const x of [-0.05, 0.62]) box(x, 0.455, 0, 0.14, 0.02, 0.14, std("#8f979b"));
  for (const x of [-0.5, 0.52]) for (const s of [-1, 1]) mesh(cyl(0.085, 0.085, 0.05, 24), dk, g, x, 0.085, s * 0.185).rotation.x = Math.PI / 2; for (const s of [-1, 1]) { mesh(sphere(0.03, 12, 10), std("#fff6d8", { emissive: "#fff0c0", emissiveIntensity: 0.6 }), g, 0.84, 0.14, s * 0.15); mesh(sphere(0.03, 12, 10), std("#a8140e"), g, -0.84, 0.16, s * 0.15); } return g;
}

LOOKS.m7113Water = `float n = fbm(q * 2.4), s = vn(q * 14.); hgt = .004 * s; tint = vec3(.72 + .4 * n);`;
/** the town: every block between two streets gets pavement, lawns, houses, hedges, trees and cars */
function town(parent, hq) {
  const R = rng(2024), pave = [], lawn = [], drive = [], house = [], garage = [], hedge = [], trees = [], cars = [], pools = [], E = new THREE.Euler(), Q = new THREE.Quaternion(), T = new THREE.Matrix4(), C = new THREE.Color();
  const rr = (x0, y0, x1, y1, r) => { const s = new THREE.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0); s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2); s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI); s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5); return s; };
  const ext = (s, d, y) => { const G = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 }); G.rotateX(-Math.PI / 2); G.translate(0, y, 0); return G; }, flat = (s, y, c = 5) => { const G = new THREE.ShapeGeometry(s, c); G.rotateX(-Math.PI / 2); G.translate(0, y, 0); return G; };
  for (let i = 1; i < VX.length; i++) for (let j = 1; j < HY.length; j++) {
    const x0 = VX[i - 1] + ROAD / 2, x1 = VX[i] - ROAD / 2, y0 = HY[j - 1] + ROAD / 2, y1 = HY[j] - ROAD / 2; pave.push(ext(rr(x0, y0, x1, y1, 0.12), 0.03, 0)); lawn.push(flat(rr(x0 + 0.13, y0 + 0.13, x1 - 0.13, y1 - 0.13, 0.06), 0.034)); if (VX[i - 1] === PARK.x0 && HY[j - 1] === PARK.y0) continue;
    const rows = y1 - y0 > 2.4 ? [1, -1] : [R() > 0.5 ? 1 : -1], n = Math.round((x1 - x0) / 1.28), w = (x1 - x0 - 0.26) / n, dp = (y1 - y0 - 0.26) / rows.length;
    for (const s of rows) { const yf = s > 0 ? y1 - 0.13 : y0 + 0.13; for (let k = 0; k < n; k++) {   // s = 1: the front looks north
      const cx = x0 + 0.13 + (k + 0.5) * w, W = 0.56 + 0.14 * R(), D = 0.46 + 0.1 * R(), H = 0.30 + 0.12 * R(), hx = cx - 0.12 + 0.05 * R(), hy = yf - s * (0.26 + D / 2), v = Math.floor(R() * 5); house.push({ x: hx, y: hy, W, D, H, s, v, c: Math.floor(R() * 5), r: 0.2 + 0.08 * R() });
      const gx = hx + W / 2 + 0.14; drive.push([gx, yf - s * 0.12, 0.2, 0.34]); if (R() < 0.55) cars.push([gx, yf - s * 0.13, s, Math.floor(R() * 6)]); if (R() < 0.7) garage.push([gx, yf - s * 0.44, 0.2, 0.3, v]);
      if (k) hedge.push([cx - w / 2, yf - s * dp / 2, 0.05, dp - 0.06]); if (s > 0 && rows.length > 1) hedge.push([cx, yf - dp, w, 0.05]);
      const back = yf - s * (dp - 0.3); for (let q = 0; q < 2; q++) if (R() < (dp > 1.4 ? 0.8 : 0.3)) trees.push([cx + (q - 0.5) * w * 0.6 + 0.1 * (R() - 0.5), back + 0.12 * (R() - 0.5), 0.32 + 0.22 * R()]); if (dp > 1.4 && R() < 0.14) pools.push([cx + 0.05, yf - s * 1.12, 0.42, 0.24]); if (R() < 0.35) trees.push([hx - W / 2 - 0.08, yf - s * 0.12, 0.2 + 0.08 * R()]);
    } }
  }
  const G = new THREE.Group(); parent.add(G); const gt = grassTile(); gt.repeat.set(0.55, 0.55); const far = grassTile(); far.repeat.set(60, 60); const at = asphaltTile("#55585b"); at.repeat.set(34, 34);
  const land = mesh(new THREE.PlaneGeometry(700, 700), std("#c9d3a4", { map: far, roughness: 1 }), G, 0, -0.03, 0); land.rotation.x = -Math.PI / 2; const tar = mesh(new THREE.PlaneGeometry(48.4, 45), std("#ffffff", { map: at, roughness: 0.95 }), G, -0.5, 0, -2); tar.rotation.x = -Math.PI / 2; for (const o of [land, tar]) o.castShadow = false;
  mesh(join(pave), std("#b9b4a9", { roughness: 0.9 }), G).castShadow = false; mesh(join(lawn), std("#ffffff", { map: gt, roughness: 1 }), G).castShadow = false;
  const inst = (geo, mat, list, f) => { const I = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((q, i) => { const [p, s, ry, c] = f(q, i); T.compose(p, Q.setFromEuler(E.set(0, ry, 0)), s); I.setMatrixAt(i, T); if (c) I.setColorAt(i, C.set(c)); }); I.castShadow = I.receiveShadow = true; I.computeBoundingSphere(); G.add(I); return I; };
  // houses: walls with windows, gable, tiled roof, chimney
  const wall = (door) => picture(256, 160, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 160); g.fillStyle = "rgba(90,80,70,.25)"; g.fillRect(0, 148, 256, 12); const win = (x, y, w, h) => { g.fillStyle = "#e9e4d8"; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = "#2a3c48"; g.fillRect(x, y, w, h); g.fillStyle = "#f3efe6"; g.fillRect(x + w / 2 - 1.5, y, 3, h); g.fillRect(x, y + h / 2 - 1.5, w, 3); }; for (const x of door ? [24, 188] : [50, 160]) { win(x, 20, 44, 42); win(x, 88, 44, 42); } if (door) { win(108, 20, 40, 42); g.fillStyle = "#6e3a26"; g.fillRect(108, 84, 40, 68); } });
  const wf = std("#ffffff", { map: wall(true), roughness: 0.9 }), wb = std("#ffffff", { map: wall(false), roughness: 0.9 }), pl = std("#ffffff", { roughness: 0.9 }), WC = ["#f6efdd", "#ffffff", "#efd9b0", "#d9a58a", "#e4e6e2"], RC = ["#b4573a", "#9a4b39", "#67707a", "#a96c4b", "#7b5a4c"], ry = (h) => (h.s > 0 ? Math.PI : 0);
  inst(new THREE.BoxGeometry(1, 1, 1), [wb, wb, pl, pl, wf, wb], house, (h) => [V(h.x, 0.03 + h.H / 2, -h.y), V(h.W, h.H, h.D), ry(h), WC[h.c]]);
  const gb = new THREE.BufferGeometry(), e = 0.499; gb.setAttribute("position", new THREE.Float32BufferAttribute([e, 0, 0.5, e, 0, -0.5, e, 1, 0, -e, 0, -0.5, -e, 0, 0.5, -e, 1, 0], 3)); gb.computeVertexNormals(); inst(gb, pl, house, (h) => [V(h.x, 0.03 + h.H, -h.y), V(h.W, h.r, h.D), ry(h), WC[h.c]]);
  const rt = picture(256, 256, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256); const q = rng(4); for (let r = 0; r < 12; r++) for (let k = 0; k < 20; k++) { const v = 170 + q() * 80; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(k * 12.8, r * 21.3, 11.6, 19); g.fillStyle = "rgba(30,20,15,.55)"; g.fillRect(k * 12.8, r * 21.3 + 18, 12.8, 3.3); } });
  const roof = (() => { const o = 0.60, y0 = -0.2, a = 0.56, th = 0.09, L = []; for (const s of [-1, 1]) { const P = [[-a, 1.02, 0], [a, 1.02, 0], [a, y0 + 0.02, o * s], [-a, y0 + 0.02, o * s]], B = P.map(([x, y, z]) => [x, y + th, z]), q = (p, uv) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => p[i]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((i) => uv[i]), 2)); g.computeVertexNormals(); return g; }, U0 = [[0, 1], [1, 1], [1, 0], [0, 0]], Z = [[0, 0.02], [0.02, 0.02], [0.02, 0], [0, 0]]; const f = s > 0 ? (p) => [p[3], p[2], p[1], p[0]] : (p) => p, u = s > 0 ? [U0[3], U0[2], U0[1], U0[0]] : U0; L.push(q(f(B), u), q(f([B[3], B[2], P[2], P[3]]), Z), q(f([B[1], P[1], P[2], B[2]].reverse()), Z), q(f([B[0], P[0], P[3], B[3]]), Z)); } return join(L); })();
  inst(roof, std("#ffffff", { map: rt, roughness: 0.85, side: THREE.DoubleSide }), house, (h) => [V(h.x, 0.03 + h.H, -h.y), V(h.W, h.r, h.D), ry(h), RC[h.v]]); inst(new THREE.BoxGeometry(0.07, 0.2, 0.07), std("#a5654c", { roughness: 0.9 }), house, (h) => [V(h.x + h.W * 0.28, 0.03 + h.H + h.r * 0.86, -h.y + h.D * 0.14), V(1, 1, 1), 0]);
  inst(new THREE.BoxGeometry(1, 0.006, 1), std("#c5bfb2", { roughness: 0.95 }), drive, ([x, y, w, d]) => [V(x, 0.037, -y), V(w, 1, d), 0]).castShadow = false; inst(rbox(1, 1, 1, 0.03, 0.03), std("#ffffff", { roughness: 0.9 }), garage, ([x, y, w, d, v]) => [V(x, 0.13, -y), V(w, 0.2, d), 0, ["#8d9094", "#a49c90", "#77787a", "#9b8a78", "#b0aca2"][v]]);
  inst(rbox(1, 1, 1, 0.1, 0.1), real("s33-leaf", "#4a7434", { roughness: 0.95 }), hedge, ([x, y, w, d]) => [V(x, 0.07, -y), V(w, 0.1, d), 0]); inst(new THREE.BoxGeometry(1, 0.02, 1), std("#e6e1d6"), pools, ([x, y, w, d]) => [V(x, 0.036, -y), V(w + 0.07, 1, d + 0.07), 0]).castShadow = false; inst(new THREE.BoxGeometry(1, 0.02, 1), new THREE.MeshPhysicalMaterial({ color: "#39b4d8", roughness: 0.08, clearcoat: 1 }), pools, ([x, y, w, d]) => [V(x, 0.041, -y), V(w, 1, d), 0]).castShadow = false;
  const body = join([rbox(0.145, 0.05, 0.31, 0.03, 0.015).translate(0, 0.06, 0)]), cab = rbox(0.125, 0.045, 0.17, 0.03, 0.015).translate(0, 0.1, 0.01); inst(body, new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.3, clearcoat: 1 }), cars, ([x, y, s, c]) => [V(x, 0.03, -y), V(1, 1, 1), 0, ["#d9dde0", "#2f5f9e", "#a62a24", "#33383d", "#f2f2ee", "#6d7c84"][c]]); inst(cab, std("#1c262e", { roughness: 0.1 }), cars, ([x, y]) => [V(x, 0.03, -y), V(1, 1, 1), 0]);
  // the park in the block between x = 3, x = 7, y = -4 and y = -2
  const P = PARK, pa = std("#d9c9a2", { roughness: 1 }), cx = (P.x0 + P.x1) / 2, cy = (P.y0 + P.y1) / 2, px = P.x1 - P.x0 - ROAD, py = P.y1 - P.y0 - ROAD, path = new THREE.Shape(); path.absellipse(cx, cy, px / 2 - 0.26, py / 2 - 0.22, 0, Math.PI * 2); const hole = new THREE.Path(); hole.absellipse(cx, cy, px / 2 - 0.40, py / 2 - 0.35, 0, Math.PI * 2, true); path.holes.push(hole); mesh(flat(path, 0.038, 60), pa, G).castShadow = false;
  const pond = new THREE.Shape(); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.2832, r = 1 + 0.12 * Math.sin(3 * a + 1) + 0.07 * Math.sin(5 * a); pond[k ? "lineTo" : "moveTo"](cx - 0.35 + 0.62 * r * Math.cos(a), cy + 0.235 * r * Math.sin(a)); } mesh(ext(pond, 0.006, 0.036), real("m7113Water", "#3a88a8", { roughness: 0.06, clearcoat: 1 }), G).castShadow = false;
  for (let k = 0; k < 15; k++) { const a = k / 15 * 6.2832 + 0.2; trees.push([cx + (px / 2 - 0.14) * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.7), cy + (py / 2 - 0.12) * Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.7), 0.24 + 0.1 * R()]); } trees.push([cx + 0.62, cy + 0.12, 0.4], [cx + 0.86, cy - 0.12, 0.32]);
  const tl = hq ? trees : trees.filter((_, i) => i % 2 === 0 || i > trees.length - 18), geo = crownGeo(3, 1); inst(geo, real("s33-leaf", "#ffffff", { roughness: 0.95 }), tl, ([x, y, s], i) => [V(x, 0.05, -y), V(s, s * 1.05, s), i * 1.7, ["#5d9140", "#4d7f36", "#74a04a", "#5a8a3a", "#8aa84e"][i % 5]]); inst(cyl(0.05, 0.07, 0.4, 7), std("#6b4e38"), tl, ([x, y, s]) => [V(x, 0.03 + 0.12 * s, -y), V(s, s, s), 0]);
  // zebra crossings
  const z = []; for (const x of VX) for (const y of HY) if (Math.abs(x) < 13 && Math.abs(y) < 9) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 0; k < 5; k++) { const o = (k - 2) * 0.115; z.push(a ? [x + a * 0.42, y + o, 0.14, 0.06] : [x + o, y + b * 0.42, 0.06, 0.14]); } inst(new THREE.BoxGeometry(1, 0.002, 1), std("#e9e7df", { roughness: 0.8 }), z, ([x, y, w, d]) => [V(x, 0.002, -y), V(w, 1, d), 0]).castShadow = false;
  // tram rails along the x-axis
  for (const s of [-1, 1]) { const r = mesh(new THREE.BoxGeometry(48, 0.006, 0.03), std("#aeb6bb", { metalness: 0.9, roughness: 0.3 }), G, -0.5, 0.003, s * 0.1); r.castShadow = false; } return G;
}

const ABOVE = (x, y, h = 22) => [[x, h, -y + h * 0.13], [x, 0, -y]];
const T0 = [[2.6, 4.2, -9, -3], [5.2, 6.8, -3, 1], [7.7, 9.0, 1, 3], [9.8, 12.2, 3, 13]], B0 = [[0.8, 2.4, -17, -7], [3.2, 4.6, -7, -3], [5.4, 7.0, -3, 1], [7.8, 10.2, 1, 15]], R0 = [[0.6, 4.6, -13, 13]];
const run = (L, t) => { for (const [a, b, p, q] of L) if (t < b) return lerp(p, q, seg(t, a, b)); return L[L.length - 1][3]; };
const TS = [-3, 1, 3], BS = [-7, -3, 1];   // where the taxi and the bus stop

export default {
  id: "m7-11-3", book: "7", sec: "11.3", poster: 1, title: { en: "How can maths name a street?", vi: "Toán học đặt tên cho con đường thế nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "From above, each street is a straight line. How does maths name a line?", vi: "Nhìn từ drone, mỗi con phố là một đường thẳng. Toán học đặt tên cho đường thẳng ấy thế nào?", caps: [[0.8, 8, "How can maths <b>name</b> this street?"]],
      cam: [[0, [3.55, 1.25, 8.0], [2.9, 0.62, 3.0]], [3.6, [3.5, 1.9, 7.2], [2.9, 0.45, 1.6]], [8, ...ABOVE(0, 0)]] },
    { name: "x = 3", dur: 15, flow: true, en: "The taxi drives up the street. The value of y changes, but x is always 3. This street crosses the x-axis at 3.", vi: "Taxi chạy lên theo phố. Tung độ y đổi, còn hoành độ x luôn bằng 3. Phố này song song với trục y và cắt trục x tại 3.", caps: [[2.8, 9.6, "The taxi moves, but <b class='lo'>x</b> is always 3."], [10.2, 15, "Parallel to the <b>y-axis</b>. Its name: <b class='lo'>x = 3</b>"]],
      cam: [[0, ...ABOVE(0, 0)], [15, ...ABOVE(0.5, 0, 21.4)]] },
    { name: "y = -2", dur: 13, flow: true, en: "The bus drives across. Now x changes, but y is always minus 2. This street crosses the y-axis at minus 2.", vi: "Xe buýt chạy ngang. Lần này x đổi, còn y luôn bằng −2. Phố này song song với trục x và cắt trục y tại −2.", caps: [[0.8, 7.4, "On this street, <b class='hi'>y</b> is always −2."], [8.0, 13, "Parallel to the <b>x-axis</b>. Its name: <b class='hi'>y = −2</b>"]],
      cam: [[0, ...ABOVE(0.5, 0, 21.4)], [13, ...ABOVE(0, -0.1, 21.6)]] },
    { name: "The axes", dur: 11, flow: true, en: "On the x-axis, y is always 0. So its name is y equals 0! The y-axis is x equals 0.", vi: "Dễ nhầm: mọi điểm trên trục x đều có y = 0, nên trục x tên là y = 0. Tương tự, trục y tên là x = 0.", caps: [[0.6, 5.6, "On the <b>x-axis</b>, y is 0. Name: <b class='hi'>y = 0</b>"], [6.0, 11, "The <b>y-axis</b> has the name <b class='lo'>x = 0</b>"]],
      cam: [[0, ...ABOVE(0, -0.1, 21.6)], [11, ...ABOVE(0, 0, 21.8)]] },
    { name: "Vertices", dur: 13, flow: true, en: "The park is a rectangle. A vertex is a corner, where two lines cross. Here, x equals 3 meets y equals minus 2.", vi: "Công viên là hình chữ nhật, bốn cạnh nằm trên bốn đường. Đỉnh (vertex, số nhiều vertices) là chỗ hai đường gặp nhau: x = 3 gặp y = −2 tại (3, −2).", caps: [[0.8, 5.8, "Four lines go round the <b>park</b>."], [6.2, 13, "Its <b>vertices</b> are where two lines cross."]],
      cam: [[0, ...ABOVE(1.4, -1.0, 17)], [3.4, ...ABOVE(5.0, -2.9, 9.6)], [13, ...ABOVE(5.0, -2.9, 9.3)]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "The pins are on the same street. Which coordinate is the same for both?", ans: "Right! The line is y equals 4.", vi: "Hai cái ghim nằm trên cùng một con phố. So sánh toạ độ của chúng: số nào giống nhau?", caps: [[0.6, 10, "What is the <b>name</b> of the line through both pins?"], [10.5, 14, "Both have y = 4: the line <b class='big'>y = 4</b>"]],
      cam: [[0, ...ABOVE(-0.6, 0.3, 21.6)], [14, ...ABOVE(-0.6, 0.3, 21)]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S, hq = S.hq !== false, HZ = "#cfdde2"; cam.far = 460; cam.near = 0.4; cam.updateProjectionMatrix(); scene.background = null; sky(scene, { haze: HZ, r: 400, seed: 5 }); scene.fog = new THREE.Fog(HZ, 45, 230); town(scene, hq);
    Object.assign(S.key.shadow.camera, { left: -15, right: 15, top: 13, bottom: -13, near: 1, far: 60 }); S.key.shadow.camera.updateProjectionMatrix();
    // vehicles: their middle is on the street line
    const taxi = car("#f7b500"); taxi.scale.setScalar(0.2); { const s = mesh(rbox(0.32, 0.2, 0.8, 0.05, 0.03), std("#fff7d6", { emissive: "#ffe9a0", emissiveIntensity: 0.5 }), taxi, -0.35, 1.56, 0); s.castShadow = false; for (const a of [-1, 1]) for (let k = 0; k < 12; k++) mesh(new THREE.BoxGeometry(0.16, 0.09, 0.02), std("#17181a"), taxi, -0.95 + k * 0.17, 0.62 + (k % 2) * 0.09, a * 0.892).castShadow = false; } scene.add(taxi); taxi.rotation.y = Math.PI / 2;
    const bu = bus(); scene.add(bu); const tr = tram(); tr.g.scale.setScalar(0.42); tr.g.rotation.y = Math.PI / 2; scene.add(tr.g);
    // ---- grid, axes, lines and names, exactly on the streets
    const over = new THREE.Group(); scene.add(over); const W0 = 9.6, H0 = 4.75, box = (x0, y0, x1, y1, w) => { const g = new THREE.PlaneGeometry(x0 === x1 ? w : x1 - x0, x0 === x1 ? y1 - y0 : w); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, -(y0 + y1) / 2); return g; }, basic = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, toneMapped: false, transparent: true, depthWrite: false, fog: false }, o));
    const gl = []; for (let x = -9; x <= 9; x++) gl.push(box(x, -H0, x, H0, 0.03)); for (let y = -4; y <= 4; y++) gl.push(box(-W0, y, W0, y, 0.03)); const grid = mesh(join(gl), basic("#ffffff", { depthTest: false }), over, 0, 0.05, 0); grid.renderOrder = 6;
    const tri = (x, y, a, s = 0.26) => { const q = new THREE.Shape(); q.moveTo(s, 0); q.lineTo(-s * 0.6, s * 0.55); q.lineTo(-s * 0.6, -s * 0.55); const g = new THREE.ShapeGeometry(q); g.rotateZ(a); g.rotateX(-Math.PI / 2); g.translate(x, 0, -y); return g; }, axis = (g) => { const o = mesh(join(g), basic("#ffffff"), over, 0, 0.045, 0); o.renderOrder = 7; return o; }, axX = axis([box(-W0, 0, W0, 0, 0.085), tri(W0 + 0.12, 0, 0)]), axY = axis([box(0, -H0, 0, H0, 0.085), tri(0, H0 + 0.12, Math.PI / 2)]);
    const flat = (s, x, y, h, col = "#ffffff") => { const t = picture(220, 200, (g) => { g.font = "800 150px " + F; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 30; g.strokeStyle = "rgba(8,20,30,.95)"; g.strokeText(s, 110, 106); g.fillStyle = col; g.fillText(s, 110, 106); }), o = mesh(new THREE.PlaneGeometry(h * 1.1, h), basic("#ffffff", { map: t, depthTest: false }), over, x, 0.06, -y); o.rotation.x = -Math.PI / 2; o.renderOrder = 12; o.userData.p = [x, y]; return o; }, nums = [];
    for (let x = -9; x <= 9; x++) if (x) nums.push(flat(M(x), x - (x < 0 ? 0.1 : 0), -0.44, 0.74)); for (let y = -4; y <= 4; y++) if (y) nums.push(flat(M(y), -0.44, y, 0.8)); nums.push(flat("0", 0.27, -0.44, 0.74), flat("x", W0 - 0.05, 0.55, 1.05), flat("y", 0.55, H0 - 0.1, 1.05));
    for (const o of [grid, axX, axY, ...nums]) o.castShadow = o.receiveShadow = false;
    /** a street line that is drawn from one end: v = true for x = n, false for y = n */
    const line = (v, n, a, b, col) => { const g = new THREE.PlaneGeometry(1, 1); g.translate(0.5, 0, 0); if (v) g.rotateZ(Math.PI / 2); g.rotateX(-Math.PI / 2); const o = mesh(g, basic(col), over, v ? n : a, 0.048, v ? -a : -n); o.castShadow = o.receiveShadow = false; o.renderOrder = 8; return (k, w = 0.17) => { o.visible = k > 0.002; o.scale.set(v ? w : (b - a) * Math.max(k, 0.002), 1, v ? (b - a) * Math.max(k, 0.002) : w); }; };
    const lx3 = line(true, TX, -H0, H0, BL), ly2 = line(false, BY, -W0, W0, OR), lx0 = line(true, 0, -H0, H0, BL), ly0 = line(false, 0, -W0, W0, OR), lx7 = line(true, PARK.x1, -H0, H0, BL), lyp = line(false, PARK.y0, -W0, W0, OR), ly4 = line(false, 4, -W0, W0, OR);
    const nm = (v, n) => rich(over, [[(v ? "x" : "y") + " = " + M(n), "#0d2233"]], { h: 0.088, bg: v ? "#7cccff" : "#ffc06a" }), nx3 = nm(true, TX), ny2 = nm(false, BY), nx0 = nm(true, 0), ny0 = nm(false, 0), nx7 = nm(true, PARK.x1), nyp = nm(false, PARK.y0), ny4 = nm(false, 4), pt = (x, y, k) => rich(over, [["(", "#fff"], [M(x), k === "x" ? BL : "#fff"], [", ", "#fff"], [M(y), k === "y" ? OR : "#fff"], [")", "#fff"]], { h: 0.078 });
    const tp = TS.map((y) => pt(TX, y, "x")), bp = BS.map((x) => pt(x, BY, "y")), cp = [[3, -2], [7, -2], [7, -4], [3, -4]].map(([x, y]) => ({ x, y, c: pt(x, y) })), qp = [QA, QB].map(([x, y]) => pt(x, y)), qh = [QA, QB].map(([x, y]) => pt(x, y, "y")), all = [nx3, ny2, nx0, ny0, nx7, nyp, ny4, ...tp, ...bp, ...cp.map((q) => q.c), ...qp, ...qh];
    const dots = [...Array(4)].map(() => { const g = new THREE.Group(); over.add(g); for (const [r, c, y] of [[0.17, "#0d2233", 0.07], [0.125, "#ffffff", 0.072]]) { const o = mesh(new THREE.CircleGeometry(r, 32), basic(c, { depthTest: false }), g, 0, y, 0); o.rotation.x = -Math.PI / 2; o.castShadow = o.receiveShadow = false; o.renderOrder = y > 0.071 ? 14 : 13; } return g; }), dot = (i, x, y, k, s = 1) => { dots[i].visible = k > 0.01; dots[i].position.set(x, 0, -y); dots[i].scale.setScalar(Math.max(0.01, k * s)); };
    const halo = mesh(new THREE.RingGeometry(0.42, 0.52, 48), basic("#ffe14d", { depthTest: false }), over, 0, 0.065, 0); halo.rotation.x = -Math.PI / 2; halo.castShadow = false; halo.renderOrder = 15; const ringAt = (x, y, k) => { halo.visible = k > 0.01; halo.position.set(x, 0.065, -y); halo.material.opacity = k; halo.scale.setScalar(1.5 - 0.5 * k); }, pins = [QA, QB].map(([x, y]) => { const p = pin(scene); p.position.set(x, 0.03, -y); return p; });

    return function frame(k, t) {
      S.key.position.set(-12, 24, 9); S.key.intensity = 3.0; S.key.color.set("#fff1dc"); S.hemi.intensity = 0.85; S.rim.intensity = 0.25; S.fill.intensity = 0.35; scene.environmentIntensity = 0.5; all.forEach((c) => { c.m.visible = false; }); dots.forEach((d) => { d.visible = false; }); halo.visible = false; pins.forEach((p) => { p.visible = k === 5; });
      const g = k === 0 ? 0 : k === 1 ? seg(t, 0.4, 1.6) : 1, big = k === 4 ? 1 - 0.45 * seg(t, 0.5, 3.4) : 1; grid.visible = g > 0.01; grid.material.opacity = 0.42 * g; for (const o of [axX, axY]) { o.visible = g > 0.01; o.material.opacity = g; } const gn = k === 4 ? 1 - seg(t, 0.6, 1.8) : g; nums.forEach((o) => { o.visible = gn > 0.01; o.material.opacity = gn; o.scale.setScalar(big); });
      let L = [0, 0, 0, 0, 0, 0, 0]; const end = 0.17;
      taxi.visible = k < 2; bu.visible = k === 2; tr.g.visible = k === 3;
      if (k === 0) { taxi.position.set(TX, 0, 5.6 - 1.05 * t); L[0] = seg(t, 5.4, 7.2); }
      else if (k === 1) {
        taxi.position.set(TX, 0, -run(T0, t)); TS.forEach((y, i) => { const a = T0[i][1]; dot(i, TX, y, seg(t, T0[i + 1][0] + 0.3, T0[i + 1][0] + 0.7)); tp[i].at(cam, V(TX + 1.55, 0.1, -y), seg(t, a, a + 0.5)); }); L[0] = seg(t, 10.0, 11.4); nx3.at(cam, V(TX + 1.35, 0.1, -4.35), seg(t, 11.2, 11.8)); ringAt(TX, -0.46, seg(t, 11.6, 12.1)); axY.material.color.set("#ffffff").lerp(new THREE.Color("#ffe14d"), seg(t, 10.2, 10.9));
      } else if (k === 2) {
        L[0] = 1; bu.position.set(run(B0, t), 0, -BY); BS.forEach((x, i) => { const a = B0[i][1]; dot(i, x, BY, seg(t, B0[i + 1][0] + 0.5, B0[i + 1][0] + 0.9)); bp[i].at(cam, V(x + (x > 0 ? 0.5 : 0), 0.1, -BY + 0.92), seg(t, a, a + 0.5)); }); L[1] = seg(t, 8.0, 9.4); nx3.at(cam, V(TX + 1.35, 0.1, -4.35), 1); ny2.at(cam, V(8.5, 0.1, -BY + 0.85), seg(t, 9.2, 9.8)); ringAt(-0.46, BY, seg(t, 9.6, 10.1));
      } else if (k === 3) {
        tr.g.position.set(run(R0, t), 0, 0); L[3] = seg(t, 1.6, 4.0); ny0.at(cam, V(-8.2, 0.1, -0.9), seg(t, 3.4, 4.0)); L[2] = seg(t, 6.2, 7.8); nx0.at(cam, V(1.4, 0.1, -3), seg(t, 7.4, 8.0));
      } else if (k === 4) {
        L[0] = L[1] = 1; L[4] = seg(t, 2.0, 3.2); L[5] = seg(t, 2.6, 3.8); nx3.at(cam, V(TX, 0.1, 1.15), seg(t, 3.0, 3.6)); nx7.at(cam, V(PARK.x1, 0.1, 1.15), seg(t, 3.4, 4)); ny2.at(cam, V(5, 0.1, 1.55), seg(t, 3.8, 4.4) * (1 - seg(t, 13.5, 14))); nyp.at(cam, V(5, 0.1, 3.95), seg(t, 4.2, 4.8));
        cp.forEach((q, i) => { const a = 6.4 + i * 0.9; dot(i, q.x, q.y, seg(t, a, a + 0.4), 0.75); q.c.at(cam, V(q.x + (q.x < 5 ? -0.95 : 0.95), 0.1, -q.y), seg(t, a, a + 0.5)); });
      } else { L[6] = seg(t, 10.2, 11.6); const a = t > 10.1 ? 1 : 0; [QA, QB].forEach((q, i) => { const p = V(q[0], 0.1, -q[1] + 0.95), o = seg(t, 1.2 + i * 0.7, 1.8 + i * 0.7); (a ? qh : qp)[i].at(cam, p, o); dot(i, q[0], q[1], o); pins[i].position.y = 0.05 + 3 * (1 - seg(t, 0.5 + i * 0.7, 1.4 + i * 0.7)); }); ny4.at(cam, V(-2.6, 0.1, -3.1), seg(t, 11.4, 12)); }
      if (k !== 1) axY.material.color.set("#ffffff"); [lx3, ly2, lx0, ly0, lx7, lyp, ly4].forEach((f, i) => f(L[i], (k === 4 ? 0.10 : end)));
    };
  }
};

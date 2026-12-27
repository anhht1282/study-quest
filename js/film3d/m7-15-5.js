// Film "How much card makes a gift box?" - Mathematics 7, topic 15.5: surface area of cubes and cuboids from the net.
import { THREE, V, lerp, seg, real, LOOKS, mesh, cyl, std, bench, backdrop, radial, rng } from "./core.js";
import { hull, inset, tex, text, tag, pop, dim } from "./m7-8-4.js";

LOOKS.m7155card = `float n = vn(q * 26.), s = vn(q * 90.); hgt = .0012 * n + .0006 * s; tint = vec3(.93 + .07 * n + .04 * s);`;
LOOKS.m7155satin = `float s = vn(vec3(q.x * 120., q.y * 120., q.z * 9.)); hgt = .0005 * s; tint = vec3(.92 + .12 * s);`;

// ------------------------------------------------------------------ net of any convex solid (also used by m8-15-4)
/** index of the face of H that looks in direction d */
export const faceAt = (H, ...d) => { const v = V(...d).normalize(); let b = 0; H.N.forEach((n, i) => { if (n.dot(v) > H.N[b].dot(v)) b = i; }); return b; };
/** area of face i, measured on the solid itself */
export const areaOf = (H, i) => { const s = V(0, 0, 0), f = H.F[i]; for (let k = 1; k < f.length - 1; k++) s.add(H.V[f[k]].clone().sub(H.V[f[0]]).cross(H.V[f[k + 1]].clone().sub(H.V[f[0]]))); return s.length() / 2; };
/** Card faces of the solid H (from hull), thickness T inwards with mitred rims, each turning about the real edge it shares with its parent.
 *  root: face that stays (its normal points down: the net opens inside up; up: outside up). tree: [[face, parent], ...], parents first.
 *  mats(i) = [outside, inside, rim]. Texture coordinates are lengths on the flat net.
 *  Returns { g, open(i, 0..1), on(i, object, dx, dz, lift) lays an object on the flat net and glues it to face i, flat[i] = corners on the flat net, mid[i], y0 } */
export function foldNet(H, root, tree, { T = 0.03, mats }) {
  const g = new THREE.Group(), node = { [root]: g }, turn = {}, M = { [root]: new THREE.Matrix4() }, flat = {}, mid = {}, down = H.N[root].y < 0, ax = V(1, 0, 0), ay = V(0, 0, -1);
  tree.forEach(([c, p]) => {
    const e = H.E.find((q) => (q[2] === c && q[3] === p) || (q[2] === p && q[3] === c)), a = H.V[e[0]], u = H.V[e[1]].clone().sub(a).normalize(), th = H.N[c].angleTo(H.N[p]), s = H.N[c].clone().applyAxisAngle(u, th).dot(H.N[p]) > 0.9999 ? th : -th;
    const pivot = new THREE.Group(), inner = new THREE.Group(); pivot.position.copy(a); inner.position.copy(a).negate(); pivot.add(inner); node[p].add(pivot); node[c] = inner; turn[c] = (q) => pivot.quaternion.setFromAxisAngle(u, s * q);
    M[c] = M[p].clone().multiply(new THREE.Matrix4().makeTranslation(a.x, a.y, a.z)).multiply(new THREE.Matrix4().makeRotationAxis(u, s)).multiply(new THREE.Matrix4().makeTranslation(-a.x, -a.y, -a.z));
  });
  const y0 = H.V[H.F[root][0]].y;
  H.F.forEach((f, i) => {
    if (!node[i]) return; const n = f.length, N = H.N[i], other = (a, b) => { const e = H.E.find((q) => (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a)); return H.N[e[2] === i ? e[3] : e[2]]; };
    const O = f.map((q) => H.V[q]), I = inset(H, i, (a, b) => T / Math.tan((Math.PI - N.angleTo(other(a, b))) / 2)).map((p) => p.addScaledVector(N, -T));
    flat[i] = O.map((p) => p.clone().applyMatrix4(M[i])); mid[i] = flat[i].reduce((s, p) => s.add(p), V(0, 0, 0)).divideScalar(n);
    const pos = [], uv = [], idx = [], P = (p) => { const q = p.clone().applyMatrix4(M[i]).sub(mid[i]); pos.push(p.x, p.y, p.z); uv.push(q.dot(ax), q.dot(ay)); return pos.length / 3 - 1; }, G = new THREE.BufferGeometry();
    const o = O.map(P), c = I.map(P); for (let k = 1; k < n - 1; k++) idx.push(o[0], o[k], o[k + 1]); const a1 = idx.length; for (let k = 1; k < n - 1; k++) idx.push(c[0], c[k + 1], c[k]); const a2 = idx.length;
    for (let k = 0; k < n; k++) { const j = (k + 1) % n, q = [O[j], O[k], I[k], I[j]].map(P); idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
    G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); G.addGroup(0, a1, 0); G.addGroup(a1, a2 - a1, 1); G.addGroup(a2, idx.length - a2, 2); mesh(G, mats(i), node[i]);
  });
  const top = y0 + (down ? T : 0);
  return { g, y0, flat, mid, open: (i, p) => turn[i](p), on(i, o, dx = 0, dz = 0, lift = 0.004) { o.rotation.set(-Math.PI / 2, 0, 0); o.position.set(mid[i].x + dx, top + lift, mid[i].z + dz); o.updateMatrix(); const m = M[i].clone().invert().multiply(o.matrix); m.decompose(o.position, o.quaternion, o.scale); node[i].add(o); return o; } };
}
/** text lying flat, h = height of the capital letters' line in units, one line per entry */
export function flatText(lines, h, col = "#ffffff", edge = "rgba(20,14,10,.55)", plate = null) {
  const L = [].concat(lines), px = 120, c = document.createElement("canvas").getContext("2d"); c.font = "800 " + px + "px 'Segoe UI', system-ui, sans-serif"; const W = Math.ceil(Math.max(...L.map((s) => c.measureText(s).width)) + 40), Hh = px * 1.22 * L.length + 20, k = h / px;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W * k, Hh * k), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(W, Hh, (g) => { if (plate) { g.fillStyle = plate; g.beginPath(); g.roundRect(0, 0, W, Hh, 40); g.fill(); } g.lineJoin = "round"; L.forEach((s, i) => { const y = 10 + px * 1.22 * (i + 0.5) + 6; if (edge) { g.font = "800 " + px + "px 'Segoe UI', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.strokeStyle = edge; g.lineWidth = 12; g.strokeText(s, W / 2, y); } text(g, s, W / 2, y, px, col); }); }) })); m.renderOrder = 6; return m;
}
export const boxPoints = (x, y, z) => [-1, 1].flatMap((a) => [0, 1].flatMap((b) => [-1, 1].map((c) => V(a * x / 2, b * y, c * z / 2))));
/** soft lights far away */
export const bokeh = (a, b, c, cols, seed = 5) => backdrop((g) => { radial(g, 480, 200, 640, [[0, a], [0.5, b], [1, c]]); g.filter = "blur(7px)"; const R = rng(seed); for (let k = 0; k < 40; k++) { g.fillStyle = cols[k % cols.length]; g.beginPath(); g.arc(R() * 960, R() * 300, 8 + R() * 24, 0, 7); g.fill(); } });

// ------------------------------------------------------------------ this film
const U = 0.3, L = 10, W = 7, HH = 4, BOX = hull(boxPoints(L * U, HH * U, W * U)), CM = (i, u = U, H = BOX) => String(Math.round(areaOf(H, i) / (u * u) * 100) / 100);
const RED = "#d8483f", BLU = "#2f7fd0", GRN = "#3c9a55", SZ = 6, UC = 0.27, CUBE = hull(boxPoints(SZ * UC, SZ * UC, SZ * UC));
const sup = " cm²";

export default {
  id: "m7-15-5", book: "7", sec: "15.5", poster: 2, title: { en: "How much card makes a gift box?", vi: "Cần bao nhiêu bìa để làm hộp quà?" },
  scenes: [
    { name: "Question", dur: 8, en: "How much card do we need? We must find the area of every face.", vi: "Muốn biết cần bao nhiêu bìa, ta phải tính diện tích của tất cả các mặt hộp.", caps: [[0.8, 8, "How much card makes this <b>gift box</b>?"]],
      cam: [[0, [-3.0, 2.7, 6.0], [0, 0.72, 0]], [8, [2.6, 2.9, 5.7], [0, 0.72, 0]]] },
    { name: "The net", dur: 13, flow: true, en: "You can see only 3 faces, because the other 3 are hidden. Open the box flat to make a net, and you see them all.", vi: "Nhìn hộp chỉ thấy 3 mặt, còn 3 mặt bị khuất. Mở phẳng hộp ra (net) thì thấy đủ.", caps: [[0.8, 4.0, "You see only <b>3 faces</b>."], [4.4, 13, "The <b>net</b> shows all <b>6 faces</b>."]],
      cam: [[0, [2.8, 3.0, 5.9], [0, 0.55, 0]], [3.6, [2.7, 3.1, 5.8], [0, 0.55, 0]], [8.6, [0, 10.4, 3.7], [0, 0, 0.18]], [13, [0, 10.5, 3.4], [0, 0, 0.18]]] },
    { name: "Equal pairs", dur: 15, flow: true, en: "Opposite faces are always equal. Put one on top of the other, and they match exactly. So we find each area once, then double it.", vi: "Hai mặt đối diện luôn bằng nhau: đặt chồng lên nhau là vừa khít.", caps: [[0.8, 5.2, "<b>Length × width</b>, twice"], [5.4, 9.8, "<b class='lo'>Length × height</b>, twice"], [10.0, 15, "<b>Width × height</b>, twice"]],
      cam: [[0, [0, 10.5, 3.4], [0, 0, 0.18]], [15, [0, 10.6, 3.0], [0, 0, 0.18]]] },
    { name: "Add them", dur: 11, flow: true, en: "Add the areas of all six faces. This is an area, so the unit is square centimetres.", vi: "Cộng cả sáu mặt. Kết quả là diện tích nên đơn vị là cm².", caps: [[0.8, 5.2, "<b>Surface area</b> = 2 × 70 + 2 × 40 + 2 × 28"], [5.4, 11, "140 + 80 + 56 = <b>276 cm²</b>"]],
      cam: [[0, [0, 10.6, 3.0], [0, 0, 0.18]], [11, [0, 10.4, 3.6], [0, 0, 0.18]]] },
    { name: "A cube", dur: 12, en: "All 6 faces of a cube are equal, so you only need the area of one. Here each edge is 6 centimetres.", vi: "Khối lập phương có 6 mặt bằng nhau, chỉ cần tính một mặt. Ví dụ: cạnh 6 cm.", flow: true, caps: [[0.8, 6.6, "A <b>cube</b> has 6 equal faces."], [6.8, 12, "6 × 36 = <b>216 cm²</b>"]],
      cam: [[0, [2.6, 3.8, 5.6], [0, 0.95, 0]], [2.0, [2.0, 4.6, 6.8], [0, 1.25, 0]], [4.6, [0.3, 8.6, 7.6], [0, 1.0, 0]], [6.8, [0, 9.8, 3.6], [0, 0, 0.13]], [12, [0, 9.9, 3.3], [0, 0, 0.13]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Find the surface area of this juice box. Count every face, but not the straw.", ans: "Right! It is 190 square centimetres.", vi: "Hộp nước cam dài 5 cm, rộng 3 cm, cao 10 cm. Đừng quên mặt nào nhé! (Không tính ống hút.)", caps: [[0.6, 10, "What is its <b>surface area</b>?"], [10.5, 14, "2 × 50 + 2 × 30 + 2 × 15 = <b class='big'>190 cm²</b>"]],
      cam: [[0, [3.2, 3.2, 6.3], [0.05, 1.34, 0]], [14, [4.0, 3.2, 5.7], [0.05, 1.34, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.add(bench(44, 26, "#8b6a4e")); scene.background = bokeh("#7d6a58", "#46403f", "#1a1a20", ["rgba(255,196,110,.30)", "rgba(255,120,90,.22)", "rgba(130,200,160,.20)"]);
    const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }, dots = (bg, fg) => rep(tex(256, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); g.fillStyle = fg; for (const [x, y] of [[64, 64], [192, 192]]) { g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); } }));
    const outs = (c) => { const m = dots(c, "#fff6e4"); m.repeat.set(1 / 0.42, 1 / 0.42); return real("m7155card", "#ffffff", { map: m, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35 }); }, inn = (c) => real("m7155card", c, { roughness: 0.75 }), kinds = [RED, BLU, GRN], mo = kinds.map(outs), mi = [real("m7155card", "#dc5a50", { roughness: 0.78 }), inn("#4189d3"), inn("#4aa463")], rim = std("#f1e6d2", { roughness: 0.9 });
    // gift box
    const T = 0.028, f = { base: faceAt(BOX, 0, -1, 0), lid: faceAt(BOX, 0, 1, 0), front: faceAt(BOX, 0, 0, 1), back: faceAt(BOX, 0, 0, -1), left: faceAt(BOX, -1, 0, 0), right: faceAt(BOX, 1, 0, 0) }, kind = (i) => (Math.abs(BOX.N[i].y) > 0.5 ? 0 : Math.abs(BOX.N[i].z) > 0.5 ? 1 : 2);
    const net = foldNet(BOX, f.base, [[f.front, f.base], [f.back, f.base], [f.left, f.base], [f.right, f.base], [f.lid, f.right]], { T, mats: (i) => [mo[kind(i)], mi[kind(i)], rim] }), gift = new THREE.Group(), shift = -(net.mid[f.lid].x + L * U / 2 - (L / 2 + HH) * U) / 2; scene.add(gift); gift.add(net.g); net.g.position.y = 0.004;
    // ribbon and bow
    const satin = real("m7155satin", "#f0c04a", { roughness: 0.3, metalness: 0.15, clearcoat: 0.5, clearcoatRoughness: 0.3, sheen: 0.6, side: THREE.DoubleSide }), rib = new THREE.Group(), bow = new THREE.Group(), lx = L * U, wz = W * U, hy = HH * U; gift.add(rib); mesh(new THREE.BoxGeometry(lx + 0.024, hy + 0.02, 0.24), satin, rib, 0, hy / 2 + 0.01, 0); mesh(new THREE.BoxGeometry(0.24, hy + 0.034, wz + 0.024), satin, rib, 0, hy / 2 + 0.012, 0);
    const strip = (c, w, n = 60) => { const pos = [], idx = []; for (let k = 0; k <= n; k++) { const s = k / n, p = c(s), h = w(s) / 2; pos.push(p[0], p[1], p[2] - h, p[0], p[1], p[2] + h); if (k < n) idx.push(2 * k, 2 * k + 1, 2 * k + 2, 2 * k + 1, 2 * k + 3, 2 * k + 2); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G; };
    const loop = (R, h) => strip((s) => { const a = s * Math.PI * 2; return [R * (1 - Math.cos(a)) / 2, 0.05 + h * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.3) * 0.5 + h * 0.42 * (1 - Math.cos(a)) / 2, 0]; }, (s) => 0.07 + 0.17 * Math.pow(Math.sin(Math.PI * s), 0.6));
    [[0.78, 0.62, 0], [0.78, 0.62, Math.PI], [0.66, 0.8, 1.05], [0.66, 0.8, 1.05 + Math.PI], [0.66, 0.8, -1.05], [0.66, 0.8, -1.05 + Math.PI], [0.42, 1.15, 0.5], [0.42, 1.15, 0.5 + Math.PI], [0.42, 1.15, -1.57]].forEach(([R, h, a]) => { mesh(loop(R, h), satin, bow).rotation.y = a; });
    for (const a of [0.42, 2.5]) { const o = mesh(strip((s) => [1.05 * s, 0.05 + 0.1 * Math.sin(s * 5.5) * s + 0.03, 0.1 * Math.sin(s * 4)], (s) => 0.06 + 0.2 * Math.min(1, s * 3)), satin, bow); o.rotation.y = a; } const knot = mesh(new THREE.SphereGeometry(0.12, 32, 20), satin, bow, 0, 0.1, 0); knot.scale.set(1, 0.8, 1); gift.add(bow);
    // on the closed box
    const three = [["1", V(0, hy, 0)], ["2", V(0, hy / 2, wz / 2)], ["3", V(lx / 2, hy / 2, 0)]].map(([s, p]) => { const o = tag(s, "#16324a", 0.42); o.position.copy(p); gift.add(o); return o; });
    // areas on the net: computed from the faces themselves
    const line = { [f.base]: "10 × 7", [f.lid]: "10 × 7", [f.front]: "10 × 4", [f.back]: "10 × 4", [f.left]: "7 × 4", [f.right]: "7 × 4" }, lab = {}; Object.keys(line).forEach((i) => { i = +i; const big = kind(i) === 0; lab[i] = net.on(i, flatText([line[i], CM(i) + sup], big ? 0.48 : kind(i) === 1 ? 0.42 : 0.34), 0, 0, 0.012); });
    const names = [["base", 0], ["lid", 0], ["front", 0], ["back", 0], ["left", 0], ["right", 0]], num = names.map(([n], k) => net.on(f[n], flatText(String(k + 1), 0.6), 0, 0, 0.01));
    // coloured copy of a face that travels to its twin
    const pairs = [[f.base, f.lid, 0], [f.front, f.back, 1], [f.left, f.right, 2]], copy = pairs.map(([a, , k]) => { const P = net.flat[a], xs = P.map((p) => p.x), zs = P.map((p) => p.z), w = Math.max(...xs) - Math.min(...xs), d = Math.max(...zs) - Math.min(...zs), g = new THREE.Group(), s = mesh(new THREE.BoxGeometry(w, 0.02, d), real("m7155card", ["#ff8f80", "#8cc2ff", "#8fdca2"][k], { roughness: 0.6 }), g); s.castShadow = true; const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2)), new THREE.LineBasicMaterial({ color: "#ffffff" })); e.position.y = 0.012; g.add(e); gift.add(g); return g; });
    // lengths beside the net
    const dm = new THREE.Group(); gift.add(dm); const y = 0.05, bx = L * U / 2, bz = W * U / 2, zz = bz + HH * U, C = "#fff3d0"; dim(V(-bx, y, -zz - 0.14), V(bx, y, -zz - 0.14), C, dm); dim(V(-bx - HH * U - 0.16, y, -bz), V(-bx - HH * U - 0.16, y, bz), C, dm); dim(V(-bx - 0.16, y, -zz), V(-bx - 0.16, y, -bz), C, dm); [["10 cm", 0, -zz - 0.14], ["7 cm", -bx - HH * U - 0.42, 0], ["4 cm", -bx - 0.62, -bz - HH * U / 2]].forEach(([s, x, z]) => { const o = tag(s, "#16324a", 0.36); o.position.set(x, y + 0.05, z); dm.add(o); });

    // cube puzzle: a shell of six faces, opened outside up
    const pz = new THREE.Group(); scene.add(pz); const black = std("#15171a", { roughness: 0.35 }), c = { top: faceAt(CUBE, 0, 1, 0), front: faceAt(CUBE, 0, 0, 1), back: faceAt(CUBE, 0, 0, -1), left: faceAt(CUBE, -1, 0, 0), right: faceAt(CUBE, 1, 0, 0), under: faceAt(CUBE, 0, -1, 0) }, cn = foldNet(CUBE, c.top, [[c.front, c.top], [c.back, c.top], [c.left, c.top], [c.right, c.top], [c.under, c.right]], { T: 0.04, mats: () => [black, black, black] }); pz.add(cn.g);
    const s0 = SZ * UC / 3, r0 = 0.05, h0 = s0 / 2 - 0.028, sh = new THREE.Shape(); sh.moveTo(-h0 + r0, -h0); sh.lineTo(h0 - r0, -h0); sh.quadraticCurveTo(h0, -h0, h0, -h0 + r0); sh.lineTo(h0, h0 - r0); sh.quadraticCurveTo(h0, h0, h0 - r0, h0); sh.lineTo(-h0 + r0, h0); sh.quadraticCurveTo(-h0, h0, -h0, h0 - r0); sh.lineTo(-h0, -h0 + r0); sh.quadraticCurveTo(-h0, -h0, -h0 + r0, -h0); const tile = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 6 });
    Object.entries({ top: "#f4f4f0", front: "#1f9a4a", back: "#1d5fc4", left: "#f07a1c", right: "#d32a2a", under: "#f5cf1f" }).forEach(([n, col]) => { const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.15 }); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) cn.on(c[n], mesh(tile, m), a * s0, b * s0, 0.004); });
    const area1 = String(Math.round(areaOf(CUBE, c.top) / UC / UC)), one = cn.on(c.top, flatText(["6 × 6", area1 + sup], 0.42, "#16324a", null, "rgba(255,253,245,.96)"), 0, 0, 0.04), rest = ["front", "back", "left", "right", "under"].map((n) => cn.on(c[n], flatText(area1 + sup, 0.37, "#16324a", null, "rgba(255,253,245,.96)"), 0, 0, 0.04));
    const pd = new THREE.Group(); pz.add(pd); const ch = SZ * UC / 2; dim(V(-ch, 0.05, ch + 0.2), V(ch, 0.05, ch + 0.2), "#fff3d0", pd); { const o = tag("6 cm", "#16324a", 0.36); o.position.set(0, 0.06, ch + 0.38); pd.add(o); }

    // juice carton 5 x 3 x 10
    const ju = new THREE.Group(); scene.add(ju); const UJ = 0.24, jl = 5 * UJ, jw = 3 * UJ, jh = 10 * UJ, slice = (g, x, y0, R) => { g.fillStyle = "#f08a1c"; g.beginPath(); g.arc(x, y0, R, 0, 7); g.fill(); g.fillStyle = "#fff1cf"; g.beginPath(); g.arc(x, y0, R * 0.9, 0, 7); g.fill(); for (let k = 0; k < 9; k++) { const a = k * 0.698; g.fillStyle = "#fba62c"; g.beginPath(); g.moveTo(x + Math.cos(a + 0.35) * R * 0.1, y0 + Math.sin(a + 0.35) * R * 0.1); g.arc(x, y0, R * 0.82, a + 0.05, a + 0.65); g.closePath(); g.fill(); } };
    const side = (w, big) => tex(w, 1000, (g) => { g.fillStyle = "#fff8ea"; g.fillRect(0, 0, w, 1000); g.fillStyle = "#2f8f4e"; g.fillRect(0, 0, w, 150); g.fillStyle = "#f6a02a"; g.beginPath(); g.moveTo(0, 760); g.quadraticCurveTo(w * 0.3, 660, w * 0.55, 740); g.quadraticCurveTo(w * 0.8, 810, w, 720); g.lineTo(w, 1000); g.lineTo(0, 1000); g.fill(); if (big) { slice(g, w / 2, 560, 165); text(g, "ORANGE", w / 2, 255, 98, "#d5600c", 900); text(g, "JUICE", w / 2, 350, 90, "#2f8f4e", 900); g.fillStyle = "#3f9d5a"; g.beginPath(); g.ellipse(w / 2 + 120, 405, 62, 24, -0.6, 0, 7); g.fill(); } else { slice(g, w / 2, 480, 105); text(g, "100%", w / 2, 280, 92, "#d5600c", 900); } });
    const pm = (t) => new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.4, clearcoat: 0.4 }), a1 = pm(side(500, true)), a2 = pm(side(300, false)), tp = new THREE.MeshPhysicalMaterial({ color: "#2f8f4e", roughness: 0.4, clearcoat: 0.4 }); mesh(new THREE.BoxGeometry(jl, jh, jw), [a2, a2, tp, tp, a1, a1], ju, 0, jh / 2, 0);
    const straw = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.3, jh - 0.1, 0), V(-0.3, jh + 0.35, 0), V(-0.29, jh + 0.42, 0), V(-0.24, jh + 0.46, 0), V(0.12, jh + 0.56, 0)]), 60, 0.035, 16), new THREE.MeshPhysicalMaterial({ color: "#f7f7f5", roughness: 0.35, side: THREE.DoubleSide }), ju); straw.castShadow = true; mesh(cyl(0.075, 0.075, 0.006, 24), std("#c9ced2", { metalness: 0.9, roughness: 0.3 }), ju, -0.3, jh + 0.003, 0);
    dim(V(-jl / 2, 0.05, jw / 2 + 0.2), V(jl / 2, 0.05, jw / 2 + 0.2), C, ju); dim(V(jl / 2 + 0.2, 0.05, jw / 2), V(jl / 2 + 0.2, 0.05, -jw / 2), C, ju); dim(V(-jl / 2 - 0.2, 0, jw / 2), V(-jl / 2 - 0.2, jh, jw / 2), C, ju); [["5 cm", 0, 0.05, jw / 2 + 0.36], ["3 cm", jl / 2 + 0.55, 0.08, 0], ["10 cm", -jl / 2 - 0.66, jh / 2, jw / 2]].forEach(([s, x, yy, z]) => { const o = tag(s, "#16324a", 0.3); o.position.set(x, yy, z); ju.add(o); });

    return function frame(k, t) {
      gift.visible = k < 4; pz.visible = k === 4; ju.visible = k === 5; S.key.intensity = 2.4; S.hemi.intensity = 0.65; S.rim.intensity = k && k < 5 ? 0.7 : 1.2; S.fill.intensity = 0.7; scene.environmentIntensity = 0.5;
      if (k < 4) {
        rib.visible = k === 0; const flat = k > 1, q = (a, b) => (k === 0 ? 0 : flat ? 1 : seg(t, a, b)); bow.visible = k < 2; bow.position.set(...(k === 0 ? [0, hy + 0.03, 0] : [-2.6, 0.0, -0.5])); if (k === 1) bow.position.x -= 3 * seg(t, 3.6, 6.4);
        gift.position.x = k === 0 ? 0 : shift * q(4.6, 8.4); net.open(f.lid, q(3.8, 5.6)); net.open(f.front, q(5.0, 6.7)); net.open(f.back, q(5.3, 7.0)); net.open(f.left, q(5.6, 7.3)); net.open(f.right, q(6.0, 8.2));
        three.forEach((o, i) => pop(o, k === 1 ? Math.min(seg(t, 1.0 + i * 0.5, 1.5 + i * 0.5), 1 - seg(t, 3.3, 3.7)) : 0)); num.forEach((o, i) => pop(o, k === 1 ? seg(t, 8.8 + i * 0.35, 9.3 + i * 0.35) : k === 2 ? 1 - seg(t, 0.3, 0.8) : 0)); dm.visible = flat && (k === 3 || t > 0.6);
        pairs.forEach(([a, b], i) => { const t0 = 0.8 + i * 4.6, go = seg(t, t0 + 1.5, t0 + 3.3), on = k === 2 && t > t0 + 1.2 && t < t0 + 3.75; copy[i].visible = on; if (on) { const A = net.mid[a], B = net.mid[b], down = 1 - seg(t, t0 + 3.4, t0 + 3.7); copy[i].position.set(lerp(A.x, B.x, go), 0.045 + 0.75 * Math.sin(Math.PI * go) * (go < 1 ? 1 : 0), lerp(A.z, B.z, go)); copy[i].scale.set(1, Math.max(0.05, down), 1); }
          pop(lab[a], k === 3 ? 1 : k === 2 ? seg(t, t0, t0 + 0.6) : 0); pop(lab[b], k === 3 ? 1 : k === 2 ? seg(t, t0 + 3.4, t0 + 3.9) : 0); lab[a].renderOrder = 8; });
      }
      if (k === 4) {
        const o = seg(t, 1.6, 4.8), up = 0.5 * SZ * UC * seg(t, 0.8, 1.9), land = seg(t, 4.6, 6.0); ["front", "back", "left", "right"].forEach((n) => cn.open(c[n], o)); cn.open(c.under, seg(t, 1.8, 5.0));
        pz.position.set(-SZ * UC / 2 * o, 0, 0); cn.g.position.y = (1 - land) * up - land * (SZ * UC - 0.045); pop(one, seg(t, 5.8, 6.4)); rest.forEach((r, i) => pop(r, seg(t, 6.8 + i * 0.3, 7.3 + i * 0.3))); pd.visible = t < 1.0 || t > 11.99;
      }
    };
  }
};

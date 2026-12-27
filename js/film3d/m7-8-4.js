// Film "How do you describe a 3D shape?" - Mathematics 7, topic 8.4 3D shapes: faces, edges, vertices; top, front and side view.
import { THREE, V, clamp, lerp, seg, real, fade, LOOKS, mesh, sphere, cyl, std, glass, bench, backdrop, radial, UP } from "./core.js";

// ------------------------------------------------------------------ helpers, also used by m7-15-5, m8-8-3 and m8-15-4
const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";
/** canvas texture; draw(g, w, h) */
export function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export const text = (g, s, x, y, px, col, w = 800) => { g.fillStyle = col; g.font = w + " " + px + "px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const measure = (s, px, w = 800) => { const g = (measure.c = measure.c || document.createElement("canvas").getContext("2d")); g.font = w + " " + px + "px " + FONT; return g.measureText(s).width; };
/** round label that always faces the camera and is never hidden; h = its height in units */
export function tag(s, col = "#16324a", h = 0.36, bg = "rgba(255,253,245,.96)") {
  const W = Math.max(160, Math.round(measure(s, 104) + 84)), m = new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(W, 160, (g) => { g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, W - 12, 148, 66); g.fill(); text(g, s, W / 2, 86, 104, col); }) });
  const o = new THREE.Sprite(m); o.scale.set(h * W / 160, h, 1); o.userData.s = o.scale.clone(); o.renderOrder = 30; return o;
}
/** shows a tag, decal or tube with p = 0..1 */
export const pop = (o, p) => { o.visible = p > 0.01; if (!o.userData.s) o.userData.s = o.scale.clone(); o.scale.copy(o.userData.s).multiplyScalar(Math.max(0.01, p)); };
/** dimension line with two heads from a to b */
export function dim(a, b, col, parent, r = 0.02) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: col, toneMapped: false }), L = a.distanceTo(b), hd = r * 7.5; g.position.copy(a); g.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); if (parent) parent.add(g);
  for (const [geo, y, flip] of [[cyl(r, r, L - hd * 1.4, 10), L / 2, 0], [cyl(0, r * 3, hd, 16), L - hd / 2, 0], [cyl(0, r * 3, hd, 16), hd / 2, 1]]) { const o = mesh(geo, m, g, 0, y, 0); o.castShadow = o.receiveShadow = false; if (flip) o.rotation.x = Math.PI; } return g;
}
/** straight round bar from a to b */
export function tube(a, b, r, mat, parent) { const o = mesh(cyl(r, r, a.distanceTo(b), 14), mat, parent); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); o.castShadow = o.receiveShadow = false; return o; }
/** the solid round a set of points: V corners, F faces (corners in order, seen from outside), N their normals, E edges [a, b, face, face].
 *  Faces, edges and vertices are found from the points, so every count in a film is computed. */
export function hull(points) {
  const P = points.map((p) => (p.isVector3 ? p : V(...p))), n = P.length, F = [], N = [], seen = new Set(), u = V(0, 0, 0), w = V(0, 0, 0), eps = 1e-4;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    const m = V(0, 0, 0).crossVectors(u.subVectors(P[j], P[i]), w.subVectors(P[k], P[i])); if (m.lengthSq() < 1e-10) continue; m.normalize();
    let a = 0, b = 0; const on = []; for (let q = 0; q < n && !(a && b); q++) { const d = m.dot(u.subVectors(P[q], P[i])); if (d > eps) a++; else if (d < -eps) b++; else on.push(q); }
    if ((a && b) || on[0] !== i || on[1] !== j) continue; const key = on.join(); if (seen.has(key)) continue; seen.add(key); if (a) m.negate();
    const c = V(0, 0, 0); on.forEach((q) => c.add(P[q])); c.divideScalar(on.length); const ex = P[on[0]].clone().sub(c).normalize(), ey = V(0, 0, 0).crossVectors(m, ex);
    F.push(on.map((q) => [Math.atan2(u.subVectors(P[q], c).dot(ey), u.dot(ex)), q]).sort((x, y) => x[0] - y[0]).map((x) => x[1])); N.push(m);
  }
  const E = [], at = {}; F.forEach((f, i) => f.forEach((a, k) => { const b = f[(k + 1) % f.length], key = Math.min(a, b) + "-" + Math.max(a, b); if (at[key] === undefined) { at[key] = E.length; E.push([a, b, i, -1]); } else E[at[key]][3] = i; }));
  return { V: P, F, N, E, centre: (i) => { const c = V(0, 0, 0); F[i].forEach((q) => c.add(P[q])); return c.divideScalar(F[i].length); } };
}
/** corners of face i moved inwards, in its plane, by b (a number, or a function of the edge's two corners) */
export function inset(H, i, b) {
  const f = H.F[i], m = H.N[i], n = f.length, L = f.map((a, k) => { const e = f[(k + 1) % n], d = H.V[e].clone().sub(H.V[a]).normalize(), q = V(0, 0, 0).crossVectors(m, d); return { p: H.V[a].clone().addScaledVector(q, typeof b === "function" ? b(a, e) : b), d, q }; });
  return f.map((a, k) => { const A = L[(k + n - 1) % n], B = L[k], s = B.p.clone().sub(A.p).dot(B.q) / A.d.dot(B.q); return A.p.clone().addScaledVector(A.d, s); });
}
/** geometry of a solid with softly rounded edges of width b */
export function blockGeo(H, b = 0.03) {
  const pos = [], nor = [], idx = [], C = H.F.map((f, i) => { const s = pos.length / 3, r = {}; inset(H, i, b).forEach((p, k) => { pos.push(p.x, p.y, p.z); nor.push(H.N[i].x, H.N[i].y, H.N[i].z); r[f[k]] = s + k; }); return r; });
  const at = (k) => V(pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]), tri = (a, c, d, out) => { const m = at(c).sub(at(a)).cross(at(d).sub(at(a))); m.dot(out) >= 0 ? idx.push(a, c, d) : idx.push(a, d, c); };
  H.F.forEach((f, i) => { for (let k = 1; k < f.length - 1; k++) tri(C[i][f[0]], C[i][f[k]], C[i][f[k + 1]], H.N[i]); });
  H.E.forEach(([a, e, f, g]) => { const o = H.N[f].clone().add(H.N[g]); tri(C[f][a], C[f][e], C[g][e], o); tri(C[f][a], C[g][e], C[g][a], o); });
  H.V.forEach((p, v) => { const fs = H.F.map((f, i) => i).filter((i) => C[i][v] !== undefined); if (fs.length < 3) return; const o = V(0, 0, 0); fs.forEach((i) => o.add(H.N[i])); o.normalize(); const ex = V(0, 0, 0).crossVectors(o, Math.abs(o.y) < 0.9 ? UP : V(1, 0, 0)).normalize(), ey = V(0, 0, 0).crossVectors(o, ex); fs.sort((x, y) => Math.atan2(H.N[x].dot(ey), H.N[x].dot(ex)) - Math.atan2(H.N[y].dot(ey), H.N[y].dot(ex))); for (let k = 1; k < fs.length - 1; k++) tri(C[fs[0]][v], C[fs[k]][v], C[fs[k + 1]][v], o); });
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); G.setIndex(idx); return G;
}
/** flat coloured sheet lying on face i, lift above it, its rim b inside the edges */
export function faceSheet(H, i, mat, parent, b = 0.05, lift = 0.006) { const q = inset(H, i, b), pos = [], idx = []; q.forEach((p) => { const r = p.addScaledVector(H.N[i], lift); pos.push(r.x, r.y, r.z); }); for (let k = 1; k < q.length - 1; k++) idx.push(0, k, k + 1); const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); const o = mesh(G, mat, parent); o.castShadow = false; o.receiveShadow = false; return o; }
/** turns an object so that its z axis is n and its y axis is up (both unit, at right angles) */
export const face = (o, n, up) => { o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 0).crossVectors(up, n), up, n)); return o; };
/** paper with the exact view of a convex solid from direction d (up = up): visible faces and edges, straight projection */
export function viewSheet(H, d, up, title, o = {}) {
  const rx = V(0, 0, 0).crossVectors(up, d), P = H.V.map((p) => [p.dot(rx), p.dot(up)]), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, see = H.N.map((m) => m.dot(d) > 1e-3);
  return paper(title, (g, s) => { const X = (i) => [(P[i][0] - cx) * s, -(P[i][1] - cy) * s]; g.lineJoin = "round"; H.F.forEach((f, i) => { if (!see[i]) return; g.beginPath(); f.forEach((q, k) => (k ? g.lineTo(...X(q)) : g.moveTo(...X(q)))); g.closePath(); g.fillStyle = o.fill || "#e9b978"; g.fill(); g.lineWidth = 9; g.strokeStyle = "#3a2410"; g.stroke(); }); }, o.scale || 105);
}
/** paper card with a drawing (origin in the middle) and a title under it, 1.25 wide and 1 high */
export function paper(title, draw, s = 105) {
  const t = tex(640, 512, (g) => { g.fillStyle = "#fdfbf4"; g.beginPath(); g.roundRect(8, 8, 624, 496, 26); g.fill(); g.strokeStyle = "#c9c2ae"; g.lineWidth = 5; g.stroke(); g.save(); g.translate(320, 196); draw(g, s); g.restore(); text(g, title, 320, 440, 96, "#1d4f80"); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); m.renderOrder = 40; return m;
}
/** shows a card in the picture: x, y = its middle, h = its height, all as parts of the picture's height; p = 0..1 */
export function hang(o, cam, x, y, h, p) { o.visible = p > 0.01; if (o.parent !== cam) cam.add(o); const D = 2, H = 2 * D * Math.tan(cam.fov * Math.PI / 360); o.position.set(x * H, (y - 0.075) * H, -D); o.scale.setScalar(h * H * (0.6 + 0.4 * p)); o.material.opacity = p; }
/** long lens: the picture shows `high` units at distance of the target */
export function lens(cam, high) { const f = high ? 2 * Math.atan(high / 2 / cam.position.distanceTo(lens.at)) * 180 / Math.PI : 32; if (Math.abs(cam.fov - f) > 1e-6) { cam.fov = f; cam.updateProjectionMatrix(); } }
lens.at = V(0, 0, 0);
/** corners of a regular polygon (radius r, n corners) at height y; a = first angle */
export const ring = (n, r, y, a = Math.PI / 2) => Array.from({ length: n }, (_, k) => V(r * Math.cos(a + k * 2 * Math.PI / n), y, r * Math.sin(a + k * 2 * Math.PI / n)));

LOOKS.m784woodz = `float g = fbm(vec3(q.x * 5., q.y * 5., q.z * .9)), l = vn(vec3(q.x * 60., q.y * 60., q.z * 4.)); float ring = .5 + .5 * sin(g * 30.); hgt = .0016 * l; tint = mix(vec3(.78, .70, .60), vec3(1.08, 1.05, 1.), .55 * ring + .45 * l);`;   // grain along z
LOOKS.m784wood = `float g = fbm(vec3(q.x * 1.1, q.y * 6., q.z * 6.)), l = vn(vec3(q.x * 5., q.y * 60., q.z * 60.)); float ring = .5 + .5 * sin(g * 30.); hgt = .0016 * l; tint = mix(vec3(.78, .70, .60), vec3(1.08, 1.05, 1.), .55 * ring + .45 * l);`;

// ------------------------------------------------------------------ this film
const BLUE = "#2f8fe0", ORANGE = "#f08a24", A = 2, LEN = 3.1, HT = A * Math.sqrt(3) / 2;
const PRISM = hull([-1, 1].flatMap((s) => [[-A / 2, 0, s * LEN / 2], [A / 2, 0, s * LEN / 2], [0, HT, s * LEN / 2]]));
const PYR = hull([...ring(5, 1.35, 0), V(0, 2.3, 0)]);
const MR = 0.86, MH = 1.95;   // mug: radius and height
const SIDE = [22, 1.0, 0], FRONT = [0, 1.0, 22], TOP = [0, 23, 0.05], MID = [0, 0.95, 0];

export default {
  id: "m7-8-4", book: "7", sec: "8.4", poster: 0, title: { en: "How do you describe a 3D shape?", vi: "Mô tả một hình khối thế nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "How can you describe a block so a friend can guess it without looking?", vi: "Mỗi khối gỗ một kiểu. Tả thế nào để bạn em đoán đúng khối mà không cần nhìn?", caps: [[0.8, 8, "How do you describe a <b>3D shape</b>?"]],
      cam: [[0, [-2.4, 4.6, 8.6], [0, 0.45, 0]], [8, [1.2, 4.5, 8.2], [0, 0.45, 0]]] },
    { name: "Faces", dur: 13, flow: true, en: "A face is a flat part. Turn the block to count every face, because some are always hidden.", vi: "Mặt (face) là phần phẳng. Phải xoay khối mới đếm đủ, vì luôn có mặt bị khuất.", caps: [[0.8, 6.0, "A <b>face</b> is flat. Turn, and count."], [10.4, 13, "<b class='lo'>2 triangles</b> + <b class='hi'>3 rectangles</b> = <b>5 faces</b>"]],
      cam: [[0, [0.6, 3.4, 6.6], [0, 1.75, 0]], [13, [-0.4, 3.3, 6.5], [0, 1.75, 0]]] },
    { name: "Edges and vertices", dur: 14, flow: true, en: "An edge is where two faces meet. A vertex is a corner. We say one vertex, but two vertices.", vi: "Cạnh (edge) là chỗ hai mặt gặp nhau. Đỉnh (vertex) là góc nhọn của khối.", caps: [[0.8, 5.0, "An <b>edge</b>: two faces meet."], [5.1, 8.2, "<b class='lo'>3 + 3</b> + <b class='hi'>3</b> = <b>9 edges</b>"], [8.4, 11.8, "<b>Vertices</b> are the corners."], [12, 14, "3 + 3 = <b>6 vertices</b>"]],
      cam: [[0, [-2.6, 3.5, 7.0], [0, 1.62, 0]], [14, [2.4, 3.7, 7.0], [0, 1.62, 0]]] },
    { name: "Three views", dur: 15, flow: true, en: "This is one block, but it looks different from the side, from the front and from the top.", vi: "Cùng một khối, nhìn từ ba hướng cho ba hình khác nhau.", caps: [[0.8, 5.6, "From the <b>side</b>: a rectangle"], [5.8, 9.6, "From the <b>front</b>: a triangle"], [9.8, 15, "From the <b>top</b>: two rectangles"]],
      cam: [[0, [15, 9, 15], MID], [2.6, SIDE, MID], [5.4, SIDE, MID], [7.4, FRONT, MID], [9.6, FRONT, MID], [11.8, TOP, MID], [15, TOP, MID]] },
    { name: "A mug", dur: 12, en: "Things around you are like this too. From above, a mug looks like a circle with a handle.", vi: "Đồ vật quanh em cũng vậy: chiếc cốc nhìn từ trên là hình tròn có quai.", caps: [[0.8, 12, "One mug, three <b>views</b>"]],
      cam: [[0, [15, 9, 15], MID], [2.2, SIDE, MID], [4.0, SIDE, MID], [5.8, FRONT, MID], [7.4, FRONT, MID], [9.4, TOP, MID], [12, TOP, MID]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Count the edges of this pyramid. Do not forget the hidden ones at the back.", ans: "Right! The pyramid has 10 edges.", vi: "Đếm cả những cạnh bị khuất ở phía sau nhé.", caps: [[0.6, 10, "How many <b>edges</b> has this pyramid?"], [10.5, 14, "<b class='lo'>5</b> + <b class='hi'>5</b> = <b class='big'>10 edges</b>"]],
      cam: [[0, [-1.2, 4.0, 7.0], [0, 1.0, 0]], [14, [1.0, 4.2, 6.6], [0, 1.0, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S; scene.add(camera); scene.add(bench(44, 24, "#5d4636")); scene.background = backdrop((g) => { radial(g, 480, 190, 640, [[0, "#8d8577"], [0.5, "#4c4b4b"], [1, "#1b1d21"]]); });
    const wood = (c, look = "m784wood") => real(look, c, { roughness: 0.46, clearcoat: 0.25, clearcoatRoughness: 0.4 }), solid = (H, c, p, x, y, z, b = 0.035) => mesh(blockGeo(H, b), wood(c, H === PRISM ? "m784woodz" : "m784wood"), p, x, y, z);
    // a set of wooden solids
    const set = new THREE.Group(); scene.add(set); const box = (x, y, z) => hull([-1, 1].flatMap((a) => [0, 1].flatMap((b) => [-1, 1].map((c) => [a * x / 2, b * y, c * z / 2]))));
    const put = (H, c, x, z, ry, y = 0) => { const o = solid(H, c, set, x, y, z); o.rotation.y = ry; return o; };
    put(box(1.75, 1.0, 1.0), "#d9a35c", -2.95, 0.65, 0.35); put(PRISM, "#e6bf8a", -0.55, 0.95, 0.75).scale.setScalar(0.7); put(hull([...ring(4, 1.0, 0, Math.PI / 4), V(0, 1.55, 0)]), "#c98a4b", 3.05, 0.95, 0.3); put(box(1.15, 1.15, 1.15), "#edcb97", -1.15, -1.35, 0.6);
    const oct = put(hull([[0.85, 0, 0], [-0.85, 0, 0], [0, 0.85, 0], [0, -0.85, 0], [0, 0, 0.85], [0, 0, -0.85]]), "#b87a40", 2.35, -1.75, 0, 0); { const n = V(1, 1, 1).normalize(); oct.quaternion.setFromAxisAngle(UP, 0.5).multiply(new THREE.Quaternion().setFromUnitVectors(n, V(0, -1, 0))); oct.position.y = 0.85 / Math.sqrt(3); }
    const turned = (pts, c, x, z) => mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 72), wood(c), set, x, 0, z); turned([[0.0001, 0], [0.57, 0], [0.6, 0.03], [0.6, 1.57], [0.57, 1.6], [0.0001, 1.6]], "#c98a4b", -3.05, -1.15); turned([[0.0001, 0], [0.67, 0], [0.7, 0.03], [0.68, 0.08], [0.02, 1.6], [0.0001, 1.61]], "#d9a35c", 0.95, -1.05); mesh(sphere(0.62, 64, 40), wood("#e6bf8a"), set, 1.25, 0.62, 1.15);

    // the triangular prism: wood, clear, coloured faces with numbers, edges, vertices
    const pr = new THREE.Group(), inner = new THREE.Group(); scene.add(pr); pr.add(inner); const mid = V(0, HT / 2, 0); inner.position.copy(mid).negate(); const pw = solid(PRISM, "#e9c48f", inner, 0, 0, 0, 0.04), clear = mesh(blockGeo(PRISM, 0.04), glass("#e8f4fb", 0.9), inner); clear.castShadow = false; clear.renderOrder = 2;
    const order = PRISM.F.map((f, i) => i).sort((a, b) => PRISM.F[a].length - PRISM.F[b].length || PRISM.N[b].z - PRISM.N[a].z || PRISM.N[a].y - PRISM.N[b].y), tri = (i) => PRISM.F[i].length === 3;   // two triangles, then the base and two sloping rectangles
    const col = (i) => (tri(i) ? BLUE : ORANGE), upOf = (i) => (tri(i) ? UP.clone() : V(0, 0, 0).crossVectors(PRISM.N[i], V(0, 0, 1)));
    const sheets = order.map((i) => faceSheet(PRISM, i, new THREE.MeshStandardMaterial({ color: col(i), transparent: true, opacity: 0, roughness: 0.6, depthWrite: false }), inner, 0.06));
    const nums = order.map((i, k) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(256, 256, (g) => { g.fillStyle = "#fffdf5"; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill(); text(g, String(k + 1), 128, 138, 150, tri(i) ? "#1c63a5" : "#b85a0a"); }) })); o.position.copy(PRISM.centre(i)).addScaledVector(PRISM.N[i], 0.012); face(o, PRISM.N[i], upOf(i)); o.renderOrder = 3; inner.add(o); return o; });
    const toCam = V(0.02, 0.28, 1).normalize(), aim = [V(0.42, 0.42, 1), V(-0.42, 0.42, 1), V(0.35, 0.45, 1), V(-0.35, 0.5, 1), V(0.3, 0.5, 1)], pose = order.map((i, k) => { const d = aim[k].normalize(), n = PRISM.N[i], u = upOf(i), up = UP.clone().addScaledVector(d, -d.y).normalize(), B = (z, y) => new THREE.Matrix4().makeBasis(V(0, 0, 0).crossVectors(y, z), y, z); return new THREE.Quaternion().setFromRotationMatrix(B(d, up).multiply(B(n, u).transpose())); });
    const glow = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, roughness: 0.4 }), mb = glow(BLUE), mo = glow(ORANGE), isEnd = ([a, b]) => Math.abs(PRISM.V[a].z - PRISM.V[b].z) < 1e-6, EO = [...PRISM.E].sort((a, b) => (isEnd(a) ? -PRISM.V[a[0]].z : 9) - (isEnd(b) ? -PRISM.V[b[0]].z : 9));
    const tubes = EO.map((e) => tube(PRISM.V[e[0]], PRISM.V[e[1]], 0.045, isEnd(e) ? mb : mo, inner)), balls = PRISM.V.map((p) => { const o = mesh(sphere(0.12, 24, 16), glow("#ffe14d"), inner, p.x, p.y, p.z); o.castShadow = false; return o; });
    // three exact drawings of the prism and of the mug
    const card = [viewSheet(PRISM, V(1, 0, 0), UP, "side view"), viewSheet(PRISM, V(0, 0, 1), UP, "front view"), viewSheet(PRISM, V(0, 1, 0), V(0, 0, -1), "top view")];
    const mug = new THREE.Group(); scene.add(mug); const L2 = (a) => a.map((p) => new THREE.Vector2(...p)), glaze = new THREE.MeshPhysicalMaterial({ color: "#2f7f92", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }), white = new THREE.MeshPhysicalMaterial({ color: "#f3eee2", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }); mesh(new THREE.LatheGeometry(L2([[0.0001, 0.02], [MR - 0.12, 0.02], [MR - 0.1, 0], [MR - 0.06, 0], [MR, 0.08], [MR, MH - 0.05], [MR - 0.012, MH - 0.012], [MR - 0.04, MH]]), 96), glaze, mug); mesh(new THREE.LatheGeometry(L2([[MR - 0.04, MH], [MR - 0.075, MH - 0.012], [MR - 0.085, MH - 0.05], [MR - 0.09, 0.2], [MR - 0.2, 0.1], [0.0001, 0.1]]), 96), white, mug);
    const HX = 1.42, HB = 0.42, HTp = 1.55, HW = 0.13; { const c = new THREE.CatmullRomCurve3([V(MR - 0.04, HTp, 0), V(MR + 0.25, HTp + 0.02, 0), V(HX - 0.04, HTp - 0.22, 0), V(HX, 1.0, 0), V(HX - 0.12, HB + 0.18, 0), V(MR + 0.2, HB - 0.02, 0), V(MR - 0.04, HB, 0)]), T = new THREE.TubeGeometry(c, 80, 0.085, 20); T.scale(1, 1, HW / 0.085); mesh(T, glaze, mug); }
    { const G = new THREE.CircleGeometry(MR - 0.09, 72); G.rotateX(-Math.PI / 2); mesh(G, new THREE.MeshPhysicalMaterial({ color: "#4a2410", roughness: 0.35, clearcoat: 0.3, envMapIntensity: 0.4 }), mug, 0, MH - 0.28, 0); const r = mesh(new THREE.TorusGeometry(MR - 0.105, 0.022, 10, 72), std("#a3683a", { roughness: 0.3 }), mug, 0, MH - 0.28, 0); r.rotation.x = Math.PI / 2; }
    const ink = "#17394a", teal = "#6fb3c1", box2 = (g, x, y, w, h, r = 6) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.stroke(); }, style = (g) => { g.lineWidth = 9; g.strokeStyle = ink; g.fillStyle = teal; g.lineJoin = "round"; };
    const mcard = [paper("side view", (g, s) => { style(g); box2(g, -MR * s, -MH / 2 * s, 2 * MR * s, MH * s, 10); g.fillStyle = "#4f9aaa"; box2(g, -HW * s, -(HTp + 0.09 - MH / 2) * s, 2 * HW * s, (HTp - HB + 0.18) * s, 16); }, 135), paper("front view", (g, s) => { const o = -(HX + 0.085 - MR) / 2; style(g); g.save(); g.translate(o * s, 0); g.lineCap = "round"; const y = (v) => -(v - MH / 2) * s, path = () => { g.beginPath(); g.moveTo(MR * s, y(HTp)); g.bezierCurveTo((HX + 0.12) * s, y(HTp + 0.06), (HX + 0.1) * s, y(HB - 0.02), MR * s, y(HB)); }; g.lineWidth = 0.17 * s + 9; path(); g.stroke(); g.strokeStyle = teal; g.lineWidth = 0.17 * s - 9; path(); g.stroke(); g.strokeStyle = ink; g.lineWidth = 9; box2(g, -MR * s, -MH / 2 * s, 2 * MR * s, MH * s, 10); g.restore(); }, 135), paper("top view", (g, s) => { const o = -(HX + 0.085 - MR) / 2; style(g); g.save(); g.translate(o * s, 0); box2(g, 0, -HW * s, (HX + 0.085) * s, 2 * HW * s, 12); g.beginPath(); g.arc(0, 0, MR * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#7a4a28"; g.beginPath(); g.arc(0, 0, (MR - 0.09) * s, 0, 7); g.fill(); g.stroke(); g.restore(); }, 135)];
    // quiz: a pyramid on a five-sided base
    const qz = new THREE.Group(); scene.add(qz); solid(PYR, "#dba765", qz, 0, 0, 0, 0.018); const base = ([a, b]) => PYR.V[a].y + PYR.V[b].y < 1e-6, QE = [...PYR.E].sort((a, b) => base(b) - base(a)), qt = QE.map((e) => { const o = tube(PYR.V[e[0]], PYR.V[e[1]], 0.05, base(e) ? mb : mo, qz); o.renderOrder = 20; return o; });
    const Q = new THREE.Quaternion(), start = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0.6, 0));

    return function frame(k, t) {
      const views = k === 3 || k === 4; lens.at.set(0, 1, 0); lens(camera, k === 3 ? 4.1 - 1.0 * seg(t, 5.4, 7.4) + 1.0 * seg(t, 9.6, 11.8) : views ? 3.3 : 0);
      set.visible = k === 0; pr.visible = k > 0 && k < 4; mug.visible = k === 4; qz.visible = k === 5; S.key.intensity = 2.5; S.hemi.intensity = 0.6; S.rim.intensity = 1.1; S.fill.intensity = 0.7; scene.environmentIntensity = 0.5;
      const times = k === 3 ? [2.8, 7.6, 12.0] : [2.4, 6.0, 9.6]; card.forEach((o, i) => hang(o, camera, -0.66, 0.29 - 0.265 * i, 0.25, k === 3 ? seg(t, times[i], times[i] + 0.7) : 0)); mcard.forEach((o, i) => hang(o, camera, -0.66, 0.29 - 0.265 * i, 0.25, k === 4 ? seg(t, times[i], times[i] + 0.7) : 0));
      if (pr.visible) {
        const c = k === 2 ? seg(t, 0.4, 1.6) : 0; fade(pw, 1 - c); clear.visible = c > 0.05;
        if (k === 1) { const T0 = 1.0, D = 1.85; Q.copy(start); for (let i = 0; i < 5; i++) Q.slerp(pose[i], seg(t, T0 + i * D, T0 + 1.1 + i * D)); Q.slerp(start, seg(t, 10.3, 11.6)); pr.quaternion.copy(Q); pr.position.set(0, 1.95, 0); sheets.forEach((o, i) => { const p = seg(t, T0 + 0.7 + i * D, T0 + 1.2 + i * D); o.visible = p > 0.01; o.material.opacity = 0.62 * p; pop(nums[i], p); }); }
        else { pr.quaternion.identity(); pr.position.copy(k === 2 ? V(0, 1.85, 0) : mid); if (k === 2) pr.rotation.set(0.12, 0.75 - 0.055 * t, 0); else pr.position.y += 0.002; sheets.forEach((o) => { o.visible = false; }); nums.forEach((o) => { o.visible = false; }); }
        tubes.forEach((o, i) => { const p = k === 2 ? seg(t, 1.8 + i * 0.36, 2.2 + i * 0.36) : 0; o.visible = p > 0.01; o.scale.set(1, Math.max(0.01, p), 1); });
        balls.forEach((o, i) => pop(o, k === 2 ? seg(t, 8.8 + i * 0.5, 9.3 + i * 0.5) : 0));
      }
      if (k === 5) { qz.rotation.y = 0.2 + 0.55 * Math.min(t, 10) + 0.16 * Math.max(0, t - 10); qt.forEach((o, i) => { const p = seg(t, 10.3 + i * 0.16, 10.7 + i * 0.16); o.visible = p > 0.01; o.scale.set(1, Math.max(0.01, p), 1); o.material.depthTest = true; }); }
    };
  }
};

// Film "Why is bronze harder than copper?" - Science 7, topic 5.3 Metal mixtures (alloys): layers of equal atoms slide,
// atoms of another size disrupt the rows. Own examples: copper and bronze bars under a hammer, a brass trumpet; quiz: iron and steel.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, UP, studio, arrow, showArrow, bench } from "./core.js";
import { lathe, tube, glow, tag } from "./lab-metalacid.js";
import { rbox } from "./lab-dissolve.js";
import { canvasTex } from "./s8-5-1.js";
import { zoomWindow, ladle, liquidTin } from "./s7-2-3.js";

LOOKS.s753Metal = "float n = fbm(q * 4.), l = vn(q * vec3(9., 70., 9.)); hgt = .0025 * n; tint = vec3(.82 + .28 * n + .06 * l);";
LOOKS.s753Clay = "float n = fbm(q * 7.); hgt = .02 * n; tint = vec3(.6 + .7 * n);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), CU = "#d06a35", BZ = "#a9772f";
const COL = { cu: new THREE.Color("#d8703a"), sn: new THREE.Color("#dfe6ec"), fe: new THREE.Color("#9aa4ae"), c: new THREE.Color("#26292d") };

// ------------------------------------------------------------------ atoms in layers (sheets one above the other)
/** kinds(i, j, k) = [colour, radius]; extra = small atoms squeezed in. Atoms push each other apart until none overlap. */
function crystal(nx, ny, nz, kinds, extra = []) {
  const P = []; for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) { const [c, r] = kinds(i, j, k); P.push({ p: V(i - (nx - 1) / 2 + (k % 2) * 0.5 + (j % 2) * 0.5 - 0.5, 0.5 + j * 0.8165, (k - (nz - 1) / 2) * 0.866 + (j % 2) * 0.2887), c: COL[c], r, j }); }
  extra.forEach(([x, y, z, r]) => P.push({ p: V(x, y, z), c: COL.c, r, j: Math.max(0, Math.round((y - 0.5) / 0.8165)) })); const H = P.map((a) => a.p.clone()), odd = P.some((a) => Math.abs(a.r - 0.5) > 0.01);
  if (odd) for (let n = 0; n < 260; n++) { P.forEach((a, i) => { a.p.lerp(H[i], 0.012); if (a.p.y < a.r) a.p.y = a.r; }); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { A.subVectors(P[j].p, P[i].p); const d = A.length(), m = (P[i].r + P[j].r) * 0.985; if (d < m && d > 1e-4) { A.multiplyScalar((m - d) * 0.5 / d); P[j].p.add(A); P[i].p.sub(A); } } }
  return P;
}
function atomBlock(parent, P, s, hq) {
  const g = new THREE.Group(); parent.add(g); const I = new THREE.InstancedMesh(sphere(1, hq ? 30 : 20, hq ? 22 : 14), new THREE.MeshPhysicalMaterial({ color: "#fff", metalness: 0.35, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 }), P.length); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I); g.scale.setScalar(s); P.forEach((a, i) => I.setColorAt(i, a.c));
  return { g, /** f(atom, position) moves an atom */ set(f) { P.forEach((a, i) => { A.copy(a.p); if (f) f(a, A); const r = a.r * 0.985; M4.compose(A, QI, B.set(r, r, r)); I.setMatrixAt(i, M4); }); I.instanceMatrix.needsUpdate = true; } };
}
// ------------------------------------------------------------------ metal bar that a hammer can dent
function bar(parent, color, x) {
  const W = [0.95, 0.3, 0.62], R = 0.09, G = new THREE.BoxGeometry(2 * W[0], 2 * W[1], 2 * W[2], 64, 10, 44), p = G.attributes.position, N = G.attributes.normal, e = [], base = []; for (let i = 0; i < p.count; i++) { const c = V(clamp((p.getX(i) / (W[0] - R) + 1) / 2) * 2 * (W[0] - R) - (W[0] - R), clamp((p.getY(i) / (W[1] - R) + 1) / 2) * 2 * (W[1] - R) - (W[1] - R), clamp((p.getZ(i) / (W[2] - R) + 1) / 2) * 2 * (W[2] - R) - (W[2] - R)), d = V(p.getX(i), p.getY(i), p.getZ(i)).sub(c); if (d.lengthSq() > 1e-9) d.normalize(); else d.set(N.getX(i), N.getY(i), N.getZ(i)); c.addScaledVector(d, R); p.setXYZ(i, c.x, c.y, c.z); base.push(c.x, c.y, c.z); e.push(d); }
  const m = mesh(G, real("s753Metal", color, { metalness: 0.72, roughness: 0.34, envMapIntensity: 1.4 }), parent, x, W[1], 0); let last = -1;
  m.dent = (d) => { if (d === last) return; last = d; for (let i = 0; i < p.count; i++) { const X = base[i * 3], Y = base[i * 3 + 1], Z = base[i * 3 + 2], q = Math.hypot(X, Z), up = clamp((Y + W[1]) / (2 * W[1])), k = Math.exp(-Math.pow(q / 0.36, 4)), rim = 0.35 * Math.exp(-Math.pow((q - 0.52) / 0.13, 2)); p.setXYZ(i, X, Y + d * up * (rim - k), Z * (1 + 0.45 * d * Math.exp(-X * X * 5))); } G.computeVertexNormals(); for (let i = 0; i < p.count; i++) { const E = e[i]; if (Math.max(Math.abs(E.x), Math.abs(E.y), Math.abs(E.z)) < 0.999 || E.y < 0.5) N.setXYZ(i, E.x, E.y, E.z); } p.needsUpdate = N.needsUpdate = true; }; m.dent(0); return m;
}
function hammer(parent) { // striking face at the origin, looking down; handle along +x
  const g = new THREE.Group(), st = std("#c7cdd2", { metalness: 0.7, roughness: 0.28 }), dk = std("#80878d", { metalness: 0.65, roughness: 0.4 }); parent.add(g);
  lathe([[0.001, 0], [0.27, 0], [0.3, 0.03], [0.3, 0.2], [0.25, 0.26], [0.17, 0.34], [0.17, 0.42], [0.24, 0.5], [0.25, 0.78], [0.18, 0.86], [0.17, 0.95], [0.23, 1.05], [0.24, 1.15], [0.19, 1.28], [0.1, 1.35], [0.001, 1.37]], st, g, 56); mesh(cyl(0.15, 0.15, 0.62, 32), dk, g, 0, 0.64, 0).rotation.z = Math.PI / 2;
  const h = lathe([[0.001, 0], [0.1, 0], [0.11, 0.6], [0.09, 1.6], [0.14, 3.2], [0.15, 6.5]], real("wood", "#c08a4f", { roughness: 0.45, clearcoat: 0.4 }), g, 32, 40); h.rotation.z = -Math.PI / 2; h.position.set(0.12, 0.64, 0); return g;
}
// ------------------------------------------------------------------ crucible with molten copper
function forge(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 8, "#3a2e28")); const brick = real("s753Clay", "#c98f5c", { roughness: 0.95 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) mesh(rbox(0.98, 0.3, 0.72, 0.04), brick, g, (i - 1.5) * 1.02 + (j % 2) * 0.12, 0.15, (j - 1) * 0.76);
  const cr = real("s753Clay", "#4b423e", { roughness: 0.9, emissive: "#ff3d08", emissiveIntensity: 0.07 }); lathe([[0.001, 0.3], [0.5, 0.3], [0.62, 0.42], [0.78, 1.0], [0.82, 1.5], [0.78, 1.52], [0.72, 1.48], [0.68, 1.0], [0.5, 0.5], [0.001, 0.45]], cr, g, 80); const hot = new THREE.MeshStandardMaterial({ color: "#e8661a", emissive: "#ff5a0c", emissiveIntensity: 1.0, roughness: 0.3 }), pool = mesh(new THREE.CircleGeometry(0.71, 64), hot, g, 0, 1.2, 0); pool.rotation.x = -Math.PI / 2; pool.castShadow = false;
  const patch = mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: "#ffe9c8", emissive: "#ffd79a", emissiveIntensity: 0.8, transparent: true, depthWrite: false }), g); patch.rotation.x = -Math.PI / 2; patch.castShadow = false;
  const L = new THREE.PointLight("#ff7a2a", 10, 7, 1.7); L.position.set(0, 1.75, 0); g.add(L); const gw = glow(g, "#ff7a2a"); gw.position.set(0, 1.4, 0.2); const ld = ladle(); g.add(ld.g); const stream = mesh(cyl(0.05, 0.035, 1, 20), liquidTin(), g); stream.castShadow = false;
  return { g, set(t) {
    const f = 1 + 0.05 * Math.sin(t * 6) + 0.03 * Math.sin(t * 11), tilt = seg(t, 0.9, 2.4) * (1 - seg(t, 5.2, 6.4)), away = seg(t, 5.8, 7.8); hot.emissiveIntensity = 1.0 * f; L.intensity = 6 * f; gw.set(4, 0.22 * f); pool.position.y = 1.18 + 0.07 * seg(t, 2, 5.5);
    ld.set(t, 1); ld.g.position.set(-1.05 - 2.8 * away, 1.95 + 0.9 * away, 0); ld.g.rotation.set(0, 0, -0.85 * tilt); ld.pool.position.set(0.3 * tilt, 0.2 + 0.05 * tilt, 0); ld.pool.quaternion.setFromAxisAngle(V(0, 0, 1), 0.85 * tilt).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2)); ld.pool.scale.setScalar(lerp(0.57, 0.4, tilt)); ld.pool.visible = t < 5.4;
    const on = t > 1.9 && t < 5.5; stream.visible = on; A.set(0.8, 0.5, 0).applyAxisAngle(V(0, 0, 1), ld.g.rotation.z).add(ld.g.position); const w = Math.min(1, (t - 1.9) * 5, (5.5 - t) * 5), h = A.y - pool.position.y; stream.position.set(A.x, A.y - h / 2, 0); stream.scale.set(Math.max(0.01, w), h, Math.max(0.01, w)); patch.position.set(A.x, pool.position.y + 0.004, 0); if (on) patch.userData.x = A.x; const q = seg(t, 2, 3.4), out = seg(t, 5.4, 8.5); patch.position.x = lerp(-0.32, 0, q * 0.3 + out * 0.7); patch.scale.setScalar(lerp(0.05, 0.3, q) + 0.36 * out); patch.material.opacity = 0.85 * q * (1 - out);
  } };
}
// ------------------------------------------------------------------ trumpet, lying on dark velvet
function trumpet(scene) {
  const o = new THREE.Group(); scene.add(o); const cloth = mesh(new THREE.PlaneGeometry(22, 16, 110, 80), real("s851Velvet", "#3a0f1c", { roughness: 1, sheen: 1, sheenColor: new THREE.Color("#7a2438"), sheenRoughness: 0.45 }), o), cp = cloth.geometry.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), w = smooth(1.3, 3, Math.abs(y - 0.2)); cp.setZ(i, w * 0.16 * Math.sin(x * 1.3 + y * 0.9) + w * 0.07 * Math.sin(x * 3.1 - y * 1.7)); } cloth.geometry.computeVertexNormals(); cloth.rotation.x = -Math.PI / 2;
  const g = new THREE.Group(); o.add(g); const br = new THREE.MeshPhysicalMaterial({ color: "#e6b04a", metalness: 0.88, roughness: 0.17, clearcoat: 0.6, envMapIntensity: 1.5, side: THREE.DoubleSide }), si = std("#d9dde0", { metalness: 0.8, roughness: 0.22 }), T = (p, r = 0.075, m = br, n = 120) => tube(p, r, m, g, n, 18);
  const bend = (x, y0, y1, z, dir, x0) => { const c = (y0 + y1) / 2, R = Math.abs(y1 - y0) / 2, P = [[x0, y0, z]]; for (let k = 1; k < 6; k++) P.push([lerp(x0, x, k / 6), y0, z]); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI; P.push([x + dir * R * Math.sin(a), c + (y0 - c) * Math.cos(a), z]); } return P; };
  T([...bend(1.45, 0, -0.74, 0.24, 1, -2.7), [1.0, -0.74, 0.2], [0.5, -0.74, 0.05]]); T([...bend(-1.35, -0.74, 0, -0.2, -1, -0.5), [-0.9, 0, -0.2], [0.2, 0, -0.2], [0.8, 0, -0.2]].map((p) => p), 0.075);
  const bell = lathe([[0.07, 0], [0.08, 0.5], [0.1, 1.0], [0.14, 1.4], [0.21, 1.75], [0.33, 2.02], [0.52, 2.2], [0.78, 2.3], [0.8, 2.31], [0.79, 2.33], [0.76, 2.32], [0.5, 2.22], [0.3, 2.04]], br, g, 96, 90); bell.rotation.z = -Math.PI / 2; bell.position.set(0.78, 0, -0.2);
  for (const [k, x] of [[0, -0.4], [1, 0], [2, 0.4]]) { mesh(cyl(0.165, 0.165, 1.12, 44), br, g, x, -0.45, 0.02); for (const [y, h] of [[-1.05, 0.12], [0.14, 0.12]]) { mesh(cyl(0.185, 0.185, h, 44), br, g, x, y, 0.02); mesh(cyl(0.19, 0.19, 0.025, 44), si, g, x, y, 0.02); } lathe([[0.001, 0], [0.14, 0], [0.08, 0.06], [0.035, 0.07], [0.035, 0.33], [0.13, 0.34], [0.14, 0.38], [0.12, 0.4], [0.001, 0.4]], si, g, 32).position.set(x, 0.2 - 0.0 * k, 0.02); mesh(cyl(0.11, 0.11, 0.012, 32), new THREE.MeshPhysicalMaterial({ color: "#fbf6ee", roughness: 0.2, clearcoat: 1 }), g, x, 0.602, 0.02); }
  T([[0.4, -0.3, 0.1], [0.7, -0.3, 0.16], [1.05, -0.3, 0.16], [1.18, -0.36, 0.16], [1.18, -0.44, 0.16], [1.05, -0.5, 0.16], [0.7, -0.5, 0.16], [0.4, -0.5, 0.1]], 0.055); T([[-0.4, -0.3, 0.1], [-0.65, -0.3, 0.16], [-0.86, -0.32, 0.16], [-0.93, -0.4, 0.16], [-0.86, -0.48, 0.16], [-0.65, -0.5, 0.16], [-0.4, -0.5, 0.1]], 0.055); T([[-0.4, -0.45, 0.02], [0.4, -0.45, 0.02]], 0.06);
  for (const x of [1.3, -1.2]) mesh(cyl(0.028, 0.028, 0.66, 12), br, g, x, -0.37, x > 0 ? 0.24 : -0.2); for (const x of [0.95, -0.95]) mesh(cyl(0.028, 0.028, 0.44, 12), br, g, x, 0, 0.02).rotation.x = Math.PI / 2; for (const x of [-2.55, -1.6, 1.3, 1.05]) mesh(cyl(0.092, 0.092, 0.12, 32), si, g, x, 0, 0.24).rotation.z = Math.PI / 2; const hk = mesh(new THREE.TorusGeometry(0.13, 0.028, 12, 40, 5), br, g, 0.68, 0.16, 0.24); hk.rotation.z = 2.4;
  const mp = lathe([[0.05, 0], [0.055, 0.3], [0.075, 0.5], [0.17, 0.72], [0.21, 0.8], [0.21, 0.86], [0.17, 0.87], [0.14, 0.8], [0.03, 0.62]], si, g, 48, 60); mp.rotation.z = Math.PI / 2; mp.position.set(-2.62, 0, 0.24);
  g.rotation.x = -Math.PI / 2 + 0.12; g.rotation.y = 0; g.position.set(-0.1, 0.62, -0.25); const y = new THREE.Group(); o.add(y); y.add(g); y.scale.setScalar(0.83); y.rotation.z = 0.0; return { g: o, set(t) { y.rotation.y = 0.22 - 0.02 * t; } };
}

export default {
  id: "s7-5-3", book: "s7", sec: "5.3", poster: 3, title: { en: "Why is bronze harder than copper?", vi: "Vì sao đồng thanh cứng hơn đồng?" },
  scenes: [
    { name: "Question", dur: 9, en: "The hammer hits both bars equally hard. Why does only the copper get a deep dent?", vi: "Cùng một cú gõ búa: thanh đồng bị lõm sâu, thanh đồng thanh (bronze) gần như không sao.", caps: [[0.8, 9, "Same hammer. Why is only <b>copper</b> dented?"]],
      cam: [[0, [1.0, 3.5, 6.2], [0, 0.75, 0]], [4.6, [0.6, 3.6, 5.8], [0, 0.72, 0]], [9, [0.0, 3.8, 5.0], [0, 0.55, 0]]] },
    { name: "Copper", dur: 14, flow: true, en: "In pure copper, all the atoms are the same size and sit in regular rows. When you push them, the layers slide over each other.", vi: "Trong đồng nguyên chất, các nguyên tử cùng kích thước, xếp thành hàng đều. Khi bị đẩy, các lớp trượt lên nhau.", caps: [[0.8, 5.4, "Pure copper: same atoms, <b>regular</b> rows."], [6.0, 14, "Push it: the layers <b class='hi'>slide</b>."]],
      cam: [[0, [2.6, 2.9, 6.4], [0, 0.95, 0]], [5.6, [0.9, 2.3, 6.2], [0, 0.95, 0]], [14, [0.5, 2.3, 6.4], [0.35, 0.95, 0]]] },
    { name: "Alloy", dur: 11, en: "Melt copper and tin together, and their atoms mix. This mixture of metals is called an alloy.", vi: "Nung chảy đồng rồi rót thiếc nóng chảy vào: các nguyên tử trộn lẫn. Hỗn hợp kim loại gọi là hợp kim (alloy).", caps: [[0.8, 11, "Melt copper and tin together."], [5.6, 11, "Bronze: an <b class='hi'>alloy</b>."]],
      cam: [[0, [0.5, 3.6, 5.6], [-0.15, 1.35, 0]], [11, [0.2, 4.0, 4.7], [0, 1.25, 0]]] },
    { name: "Bronze", dur: 15, flow: true, en: "The grey tin atoms are bigger, so they disrupt the regular rows. The layers get stuck and cannot slide easily. That makes bronze harder. The size difference is exaggerated.", vi: "Nguyên tử thiếc (xám) to hơn nguyên tử đồng nên phá vỡ các hàng đều. Các lớp bị kẹt, khó trượt. Hình vẽ phóng to sự khác nhau về kích thước.", caps: [[0.8, 6.2, "Bigger tin atoms <b>disrupt</b> the rows."], [6.8, 15, "The layers get stuck: bronze is <b class='hi'>harder</b>."]],
      cam: [[0, [-2.4, 2.8, 6.2], [0, 0.95, 0]], [6, [0.1, 2.3, 6.1], [-0.35, 0.95, 0]], [15, [0.3, 2.3, 6.3], [-0.35, 0.95, 0]]] },
    { name: "Trumpet", dur: 11, en: "This trumpet is made of brass, an alloy of copper and zinc. It is hard enough to keep its shape.", vi: "Kèn trumpet làm bằng đồng thau (brass), hợp kim của đồng và kẽm.", caps: [[0.8, 11, "<b>Brass</b>: copper and zinc."], [4.6, 11, "Hard enough to keep its shape."]],
      cam: [[0, [1.4, 4.6, 4.7], [-0.1, 0.15, -0.5]], [11, [-0.4, 4.3, 4.7], [-0.15, 0.15, -0.5]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "One block is pure iron. The other is steel, with a little carbon. Which one is steel?", ans: "It is B! Carbon atoms disrupt the rows.", vi: "Một khối là sắt nguyên chất, một khối là thép (sắt trộn với một ít carbon). Khối nào là thép?", caps: [[0.6, 10, "Steel: iron mixed with carbon."], [2.4, 10, "Which is <b>steel</b>?"], [10.5, 14, "<b class='big'>B!</b> Carbon atoms disrupt the rows."]],
      cam: [[0, [1.2, 2.9, 6.7], [0, 0.6, 0]], [10, [-0.6, 2.7, 6.5], [0, 0.6, 0]], [14, [0.6, 2.6, 5.9], [0.3, 0.66, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S, shop = new THREE.Group(), stage = new THREE.Group(); scene.add(shop, stage); shop.add(bench(20, 8, "#6d4c36")); mesh(rbox(5.6, 0.26, 2.7, 0.06), real("s753Metal", "#7c848c", { metalness: 0.55, roughness: 0.42 }), shop, 0, 0.13, 0); const steelTop = new THREE.Group(); shop.add(steelTop); steelTop.position.y = 0.26;
    const cu = bar(steelTop, CU, -1.15), bz = bar(steelTop, BZ, 1.15), hm = hammer(shop); for (const [s, x] of [["copper", -1.15], ["bronze", 1.15]]) { const q = tag(s, 1.0, 0.3, shop, x, 0.45, 1.1, { size: 0.72 }); q.rotation.x = -0.5; }
    mesh(rbox(9, 0.2, 4.4, 0.06), new THREE.MeshPhysicalMaterial({ color: "#33424a", roughness: 0.62, clearcoat: 0.08 }), stage, 0, -0.1, 0); const s1 = 0.44, plain = () => ["cu", 0.5], TIN = new Set(["1,3,2", "4,2,3", "6,3,3", "2,1,3", "5,1,2", "3,3,1", "6,1,0", "1,2,0", "4,4,2", "2,4,3", "5,0,3", "0,1,1", "4,2,1"]);
    const pure = atomBlock(stage, crystal(8, 5, 4, plain), s1, hq), mix = atomBlock(stage, crystal(8, 5, 4, (i, j, k) => (TIN.has(i + "," + j + "," + k) ? ["sn", 0.63] : ["cu", 0.5])), s1, hq), ar = arrow(V(0, 0, 0), V(1.15, 0, 0), "#ffd43b"); ar.scale.setScalar(1); stage.add(ar);
    const fe = () => ["fe", 0.5], qa = atomBlock(stage, crystal(6, 5, 3, fe), 0.38, hq), qb = atomBlock(stage, crystal(6, 5, 3, fe, [[-1.5, 1.3, 1.15], [0.6, 2.1, 1.1], [1.6, 0.95, 1.2], [-0.4, 3.0, 1.1], [-2.0, 2.9, 0.9], [1.9, 2.9, 0.9], [0.1, 0.95, 0.4], [-1.0, 2.2, 0.2], [1.1, 3.4, 0.1]].map((p) => [...p, 0.3])), 0.38, hq); qa.set(); qb.set(); qa.g.position.set(-1.5, 0, 0); qb.g.position.set(1.5, 0, 0);
    const ta = tag("A", 0.42, 0.42, stage, -1.5, 0.22, 1.25, { size: 0.8 }), tb = tag("B", 0.42, 0.42, stage, 1.5, 0.22, 1.25, { size: 0.8 }); const fg = forge(scene), tr = trumpet(scene), blue = studio("#5d7480", "#33454f", "#141e25"), dark = studio("#4a3530", "#241a18", "#0c0908"), red = studio("#4a2a34", "#2a161d", "#12080c");
    return function frame(k, t) {
      shop.visible = k === 0; stage.visible = k === 1 || k === 3 || k === 5; fg.g.visible = k === 2; tr.g.visible = k === 4; scene.background = k === 2 ? dark : k === 4 ? red : blue; S.key.intensity = k === 2 ? 1.2 : 2.5; S.hemi.intensity = k === 2 ? 0.4 : 0.6; S.fill.intensity = k === 2 ? 0.4 : 0.8; S.rim.intensity = k === 2 ? 0.8 : 2; scene.environmentIntensity = k === 2 ? 0.45 : 0.85;
      pure.g.visible = k === 1; mix.g.visible = k === 3; qa.g.visible = qb.g.visible = ta.visible = tb.visible = k === 5; ar.visible = false;
      if (k === 0) { // the hammer turns about the far end of its handle
        const hit = (a) => (t < a ? Math.pow(clamp((t - a + 0.45) / 0.45), 2.2) : 1 - seg(t, a + 0.35, a + 1.2)), h1 = hit(2.2), h2 = hit(5.0), d1 = 0.17 * lin(t, 2.18, 2.26), d2 = 0.014 * lin(t, 4.98, 5.06), x = lerp(-1.15, 1.15, seg(t, 3.2, 4.4)), h = Math.max(h1, h2), rest = 0.26 + 0.6 - (t < 4 ? d1 : d2); cu.dent(d1); bz.dent(d2);
        const up = 0.24 * (1 - h) + 0.45 * seg(t, 6.0, 7.4); hm.position.set(x + 6 * (1 - Math.cos(up)), rest + 6 * Math.sin(up) * 0.75, 0); hm.rotation.z = -up;
      } else if (k === 1) {
        const a = seg(t, 6.8, 9.0), b = seg(t, 9.8, 12.0), bump = (p) => 0.07 * Math.abs(Math.sin(p * Math.PI * 2)); pure.set((q, p) => { if (q.j >= 3) { p.x += 2 * a; p.y += bump(a); } if (q.j >= 2) { p.x += b; p.y += 0.07 * Math.sin(b * Math.PI); } p.x -= 0.6; });
        const n = seg(t, 5.8, 6.6) * (1 - seg(t, 12.6, 13.4)); showArrow(ar, n); ar.position.set((-0.6 - 4.1 + 2 * a + b) * s1 - 1.3, 3.35 * s1, 0.3);
      } else if (k === 2) fg.set(t);
      else if (k === 3) {
        const push = seg(t, 7.2, 8.6) * (1 - seg(t, 12.4, 13.6)), sh = push * (0.16 + 0.03 * Math.sin(t * 17)); mix.set((q, p) => { p.x += sh * (q.j >= 3 ? 1 : q.j === 2 ? 0.55 : q.j === 1 ? 0.2 : 0); }); const n = seg(t, 6.6, 7.4) * (1 - seg(t, 13.6, 14.4)); showArrow(ar, n); ar.position.set((-4.3 + sh) * s1 - 1.2 - 0.25 * (1 - push), 3.35 * s1, 0.3);
      } else if (k === 4) tr.set(t);
    };
  }
};

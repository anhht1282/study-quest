// Film "How many edges has a football?" - Mathematics 8, topic 8.3 3D shapes: the connection F + V - E = 2 (Euler's formula).
import { THREE, V, lerp, seg, clamp, rng, real, LOOKS, mesh, sphere, cyl, std, bench, backdrop, radial, UP, smooth } from "./core.js";
import { hull, blockGeo, faceSheet, tube, tag, pop, ring } from "./m7-8-4.js";
import { boxPoints } from "./m7-15-5.js";
import { daySky } from "./s8-3-3.js";

LOOKS.m883cheese = `float n = fbm(q * 5.), s = vn(q * 34.); vec2 c = cells(q * 1.9 + 3.7); float d = smoothstep(.40, .16, c.x), rim = smoothstep(.46, .40, c.x) * (1. - d); hgt = .0022 * s + .004 * n - .05 * d; tint = mix(vec3(.96, .90, .74), vec3(1.05, 1.04, 1.), n * 1.2) * mix(1., .70, d) * (1. + .06 * rim) * (.97 + .05 * s);`;
LOOKS.m883ball = `float a = vn(q * 46.), b = vn(q * 7.); hgt = .0016 * a; tint = vec3(.90 + .06 * a + .06 * b);`;
LOOKS.m883gem = `float n = fbm(vec3(q.x * 3., q.y * 1.3, q.z * 3.)); hgt = .003 * vn(vec3(q.x * 2., q.y * 40., q.z * 2.)); tint = mix(vec3(.72), vec3(1.22), n * 1.1);`;

const fve = (H) => [H.F.length, H.V.length, H.E.length], euler = (H) => { const [f, v, e] = fve(H); return f + " + " + v + " − " + e + " = " + (f + v - e); };
// cheese block and the same block without one corner
const X = 3.0, Y = 1.5, Z = 1.9, BLOCK = hull(boxPoints(X, Y, Z)), CN = V(X / 2, Y, Z / 2), CUT = [V(X / 2 - 1.05, Y, Z / 2), V(X / 2, Y - 0.95, Z / 2), V(X / 2, Y, Z / 2 - 0.95)], REST = hull([...BLOCK.V.filter((p) => p.distanceTo(CN) > 0.01), ...CUT]), BIT = hull([CN, ...CUT]);
// crystals
const OCT = hull([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((p) => V(...p).multiplyScalar(0.92)));
const GAR = hull([...[-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-1, 1].map((c) => V(a, b, c)))), V(2, 0, 0), V(-2, 0, 0), V(0, 2, 0), V(0, -2, 0), V(0, 0, 2), V(0, 0, -2)].map((p) => p.multiplyScalar(0.44)));
const QTZ = hull([...ring(6, 0.52, -0.62), ...ring(6, 0.52, 0.62), V(0, 1.22, 0), V(0, -1.22, 0)]);
// football: an icosahedron with its 12 corners cut off
const g0 = (1 + Math.sqrt(5)) / 2, ICO = hull([-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [V(0, a, b * g0), V(a, b * g0, 0), V(b * g0, 0, a)]))), BALL = hull(ICO.E.flatMap(([a, b]) => [ICO.V[a].clone().lerp(ICO.V[b], 1 / 3), ICO.V[a].clone().lerp(ICO.V[b], 2 / 3)])), RB = BALL.V[0].length();
const OP = hull([...ring(8, 1.05, 0, Math.PI / 8), V(0, 2.1, 0)]);   // quiz: glass pyramid on an eight-sided base

/** blades of grass on a disc of radius R; h = their height */
export function grass(parent, n, R = 7.5, h0 = 0.3, cols = ["#5d9a35", "#6fae3f", "#4a8529", "#86bd52"], seed = 77) {
  const G = new THREE.PlaneGeometry(0.035, h0, 1, 3), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const h = p.getY(i) + h0 / 2; p.setXYZ(i, p.getX(i) * (1 - h / h0 / 1.13), h, h * h * 0.33 / h0); } G.computeVertexNormals(); const nn = G.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0.15); const ix = [...G.index.array]; G.setIndex(ix.concat(ix.slice().reverse())); const I = new THREE.InstancedMesh(G, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.75 }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), J = rng(seed), C = new THREE.Color(); for (let k = 0; k < n; k++) { const a = J() * 6.283, r = R * Math.sqrt(J()), s = 0.6 + 0.7 * J(); Q.setFromAxisAngle(UP, J() * 6.283); M.compose(V(Math.cos(a) * r, 0, Math.sin(a) * r), Q, V(1, s, 1)); I.setMatrixAt(k, M); I.setColorAt(k, C.set(cols[k % cols.length]).multiplyScalar(0.5 + 0.55 * J())); } I.receiveShadow = true; I.frustumCulled = false; parent.add(I); return I;
}

export default {
  id: "m8-8-3", book: "8", sec: "8.3", poster: 2, title: { en: "How many edges has a football?", vi: "Quả bóng đá có bao nhiêu cạnh?" },
  scenes: [
    { name: "Question", dur: 8, en: "Counting every edge on a football is tricky. Can we work it out instead?", vi: "Đếm từng cạnh trên quả bóng rất dễ nhầm. Có cách nào tính ra không?", caps: [[0.8, 8, "How many <b>edges</b> has a football?"]],
      cam: [[0, [-2.4, 1.7, 5.4], [0, 0.98, 0]], [8, [1.6, 2.0, 4.9], [0, 0.98, 0]]] },
    { name: "Count a cuboid", dur: 13, flow: true, en: "Here is a cuboid of cheese. Add the faces and the vertices, then subtract the edges. The answer is two.", vi: "Khối phô mai hình hộp: lấy số mặt cộng số đỉnh rồi trừ số cạnh.", caps: [[0.8, 3.4, "Cheese cuboid: <b class='hi'>6 faces</b>"], [3.6, 6.2, "<b>8 vertices</b>"], [6.4, 9.2, "<b class='lo'>12 edges</b>"], [9.4, 13, "<b class='hi'>6</b> + <b>8</b> − <b class='lo'>12</b> = <b>2</b>"]],
      cam: [[0, [2.6, 3.3, 5.6], [0, 0.72, 0]], [13, [1.4, 3.5, 5.6], [0, 0.72, 0]]] },
    { name: "Cut a corner", dur: 15, flow: true, en: "Cut off a corner. You get one new face and three new edges. You lose one vertex but gain three. The answer is still two.", vi: "Cắt một góc: thêm 1 mặt; mất 1 đỉnh nhưng thêm 3 đỉnh mới; thêm 3 cạnh. Kết quả vẫn là 2.", caps: [[0.8, 5.4, "<b>Cut</b> off one corner."], [6.0, 10.6, "<b class='hi'>+1 face</b>, <b>+2 vertices</b>, <b class='lo'>+3 edges</b>"], [10.8, 15, "<b class='hi'>7</b> + <b>10</b> − <b class='lo'>15</b> = <b>2</b>"]],
      cam: [[0, [2.6, 3.4, 5.8], [0.1, 0.62, 0]], [5.6, [2.8, 3.3, 5.5], [0.2, 0.6, 0.1]], [15, [3.2, 3.2, 5.3], [0.2, 0.6, 0.1]]] },
    { name: "Crystals", dur: 12, en: "This works for every solid with flat faces and no holes. Faces plus vertices minus edges always makes two.", vi: "Đúng với mọi khối mặt phẳng không có lỗ. F: số mặt, V: số đỉnh, E: số cạnh.", caps: [[0.8, 12, "Real crystals: <b>F + V − E = 2</b>"]],
      cam: [[0, [-0.9, 2.7, 8.3], [0, 1.25, 0]], [12, [0.9, 2.8, 8.1], [0, 1.25, 0]]] },
    { name: "Football", dur: 14, flow: true, en: "Imagine the pieces are flat: 12 pentagons and 20 hexagons. Add the faces and the vertices, then subtract two. The football has ninety edges.", vi: "Coi các miếng da là mặt phẳng: 12 ngũ giác và 20 lục giác. Số cạnh E = F + V − 2.", caps: [[0.8, 6.4, "<b class='hi'>32 faces</b>, <b>60 vertices</b>"], [6.6, 14, "<b class='lo'>E</b> = 32 + 60 − 2 = <b>90 edges</b>"]],
      cam: [[0, [1.8, 2.0, 5.0], [0, 0.98, 0]], [14, [-1.8, 2.1, 4.8], [0, 0.98, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Use the formula to find the number of edges. Then count them on the glass solid.", ans: "Right! The solid has sixteen edges.", vi: "Dùng công thức để tính, rồi đếm lại trên khối thuỷ tinh.", caps: [[0.6, 10, "9 faces, 9 vertices. How many <b>edges</b>?"], [10.5, 14, "9 + 9 − 2 = <b class='big'>16 edges</b>"]],
      cam: [[0, [-1.4, 3.6, 5.6], [0, 0.92, 0]], [14, [1.2, 3.7, 5.3], [0, 0.92, 0]]] }
  ],
  async build(S) {
    const { scene } = S, few = S.hq === false, sky = daySky(), room = backdrop((g) => { radial(g, 480, 190, 640, [[0, "#7e8790"], [0.5, "#444b54"], [1, "#191c22"]]); }), dark = backdrop((g) => { radial(g, 480, 210, 600, [[0, "#4b5570"], [0.5, "#232838"], [1, "#0c0e15"]]); });
    const glow = (c, e = 0.5) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: 0.4 }), mE = glow("#2f9bff"), mV = glow("#ffe14d", 0.6), sheet = () => new THREE.MeshStandardMaterial({ color: "#f5821f", emissive: "#f5821f", emissiveIntensity: 0.25, transparent: true, opacity: 0, roughness: 0.6, depthWrite: false });
    const table = bench(44, 24, "#6a5140"); scene.add(table);

    // ---------------------------------------------------------------- football on grass
    const pitch = new THREE.Group(); scene.add(pitch); const lawn = mesh(new THREE.CircleGeometry(40, 48), std("#3f6b26", { roughness: 1 }), pitch); lawn.rotation.x = -Math.PI / 2; lawn.castShadow = false;
    grass(pitch, few ? 9000 : 20000);
    const RAD = 0.95, k0 = RAD / RB, ball = new THREE.Group(); pitch.add(ball); ball.position.y = RAD + 0.03; ball.rotation.set(0.35, 0.3, 0.12);
    const panel = (pick, mat) => { // every panel is a grid of small triangles that can be round or flat
      const N = few ? 7 : 11, flat = [], round = [], idx = []; BALL.F.forEach((f, i) => { if (f.length !== pick) return; const c = BALL.centre(i), A = BALL.V[f[0]].clone().add(BALL.V[f[1]]).multiplyScalar(0.5).distanceTo(c), at = {}; const put = (p, e) => { const key = p.toArray().map((x) => x.toFixed(4)).join(); if (at[key] === undefined) { at[key] = flat.length / 3; const d = p.clone().normalize(), edge = Math.exp(-Math.pow(e / 0.055, 2)), r = RAD * (0.985 - 0.035 * edge), q = p.clone().multiplyScalar(k0).addScaledVector(BALL.N[i], -0.012 * edge); flat.push(q.x, q.y, q.z); round.push(d.x * r, d.y * r, d.z * r); } return at[key]; };
        for (let s = 0; s < f.length; s++) { const a = BALL.V[f[s]], b = BALL.V[f[(s + 1) % f.length]], P = (u, v) => put(c.clone().multiplyScalar(1 - (u + v) / N).addScaledVector(a, u / N).addScaledVector(b, v / N), (1 - (u + v) / N) * A); for (let u = 0; u < N; u++) for (let v = 0; u + v < N; v++) { idx.push(P(u, v), P(u + 1, v), P(u, v + 1)); if (u + v < N - 1) idx.push(P(u + 1, v), P(u + 1, v + 1), P(u, v + 1)); } } });
      const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(round.slice(), 3)); G.setIndex(idx); G.computeVertexNormals(); const o = mesh(G, mat, ball); let last = 0; return (p) => { if (p === last) return; last = p; const a = G.attributes.position.array; for (let i = 0; i < a.length; i++) a[i] = lerp(round[i], flat[i], p); G.attributes.position.needsUpdate = true; G.computeVertexNormals(); }; };
    const lea = (c) => real("m883ball", c, { roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.3 }), shape = [panel(6, lea("#f4f3ee")), panel(5, lea("#17181b"))];
    const be = BALL.E.map(([a, b]) => { const o = tube(BALL.V[a].clone().multiplyScalar(k0), BALL.V[b].clone().multiplyScalar(k0), 0.018, mE, ball), m = BALL.V[a].clone().add(BALL.V[b]).applyEuler(ball.rotation); o.userData.y = 0.5 - m.y / 4 / RB; return o; }), bv = BALL.V.map((p) => { const q = p.clone().multiplyScalar(k0), o = mesh(sphere(0.04, 16, 12), mV, ball, q.x, q.y, q.z); o.castShadow = false; o.userData.y = 0.5 - p.clone().applyEuler(ball.rotation).y / 2 / RB; return o; });

    // ---------------------------------------------------------------- cheese on a round turning board
    const plate = new THREE.Group(); scene.add(plate); const beech = real("wood", "#d9ab72", { roughness: 0.45, clearcoat: 0.2 }); mesh(new THREE.LatheGeometry([[0.0001, 0.06], [0.9, 0.06], [0.9, 0.12], [2.28, 0.12], [2.34, 0.15], [2.36, 0.2], [2.33, 0.25], [2.27, 0.27], [0.0001, 0.27]].map((p) => new THREE.Vector2(...p)), 96), beech, plate); mesh(cyl(0.7, 0.8, 0.07, 48), std("#3a332d"), scene, 0, 0.035, 0).name = "foot"; const foot = scene.children[scene.children.length - 1];
    const ch = new THREE.Group(); plate.add(ch); ch.position.y = 0.272; const cm = real("m883cheese", "#f5c04a", { roughness: 0.52, clearcoat: 0.12, clearcoatRoughness: 0.5 }), whole = mesh(blockGeo(BLOCK, 0.022), cm, ch), rest = mesh(blockGeo(REST, 0.012), cm, ch), bit = new THREE.Group(); ch.add(bit); const bc = BIT.V.reduce((s, p) => s.add(p), V(0, 0, 0)).multiplyScalar(0.25), bm = mesh(blockGeo(BIT, 0.012), cm, bit); bm.position.copy(bc).negate(); const lost = mesh(sphere(0.085, 24, 16), mV, bit, CN.x - bc.x, CN.y - bc.y, CN.z - bc.z); lost.castShadow = false;
    const isNew = (p) => CUT.some((c) => c.distanceTo(p) < 1e-6), nf = REST.F.findIndex((f) => f.length === 3), sheets = BLOCK.F.map((f, i) => faceSheet(BLOCK, i, sheet(), ch, 0.05)), newSheet = faceSheet(REST, nf, sheet(), ch, 0.03), dot = (p, r = 0.085) => { const o = mesh(sphere(r, 24, 16), mV, ch, p.x, p.y, p.z); o.castShadow = false; return o; };
    const cv = BLOCK.V.map((p) => dot(p)), ce = BLOCK.E.map(([a, b]) => tube(BLOCK.V[a], BLOCK.V[b], 0.035, mE, ch)), nv = REST.V.map((p) => { const o = dot(p); o.userData.n = isNew(p); return o; }), ne = REST.E.map(([a, b]) => { const o = tube(REST.V[a], REST.V[b], 0.035, mE, ch); o.userData.n = isNew(REST.V[a]) && isNew(REST.V[b]); return o; });
    // the knife lies in the plane of the cut
    const cn = REST.N[nf].clone(), kh = V(0, 0, 0).crossVectors(cn, UP).normalize(), ku = V(0, 0, 0).crossVectors(kh, cn).normalize(), mid = REST.centre(nf), knife = new THREE.Group(); if (ku.y < 0) ku.negate(); ch.add(knife); const kx = V(0, 0, 0).crossVectors(ku, cn); knife.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(kx, ku, cn));
    { const s = new THREE.Shape(); s.moveTo(-1.55, 0.34); s.quadraticCurveTo(-1.5, 0.05, -1.1, 0.0); s.lineTo(1.5, 0.0); s.lineTo(1.5, 0.46); s.lineTo(-0.9, 0.46); s.quadraticCurveTo(-1.35, 0.45, -1.55, 0.34); const G = new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.006, bevelSegments: 2 }); mesh(G, new THREE.MeshStandardMaterial({ color: "#d5dade", metalness: 0.95, roughness: 0.24 }), knife, 0, 0, -0.007); const h = new THREE.Shape(); h.moveTo(1.46, 0.12); h.quadraticCurveTo(2.2, 0.04, 3.2, 0.1); h.quadraticCurveTo(3.42, 0.28, 3.2, 0.46); h.lineTo(1.46, 0.46); h.closePath(); mesh(new THREE.ExtrudeGeometry(h, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), real("wood", "#4a2f1f", { roughness: 0.4, clearcoat: 0.4 }), knife, 0, 0, -0.05); for (const x of [1.8, 2.4, 3.0]) { const r = mesh(cyl(0.035, 0.035, 0.17, 16), std("#c9a14a", { metalness: 0.9, roughness: 0.3 }), knife, x, 0.28, 0); r.rotation.x = Math.PI / 2; } }
    // where the small piece comes to rest: on its cut face, on the board
    const bn = BIT.N[BIT.N.reduce((b, n, i) => (n.dot(cn) < BIT.N[b].dot(cn) ? i : b), 0)], bq = new THREE.Quaternion().setFromAxisAngle(UP, 0.5).multiply(new THREE.Quaternion().setFromUnitVectors(bn, V(0, -1, 0))), bh = -Math.min(...BIT.V.map((p) => p.clone().sub(bc).applyQuaternion(bq).y)), bend = V(-0.5, bh, 1.6);

    // ---------------------------------------------------------------- crystals on small turntables
    const gems = new THREE.Group(); scene.add(gems); const slate = std("#22252c", { roughness: 0.55 }), steel = std("#cfd4d8", { metalness: 0.95, roughness: 0.22 });
    const GEM = [[OCT, "#7f5bd0", -2.6, 0.42, "fluorite", 0.92], [GAR, "#a31428", 0, 0.36, "garnet", 0.88], [QTZ, "#d9e9f0", 2.6, 0.3, "quartz", 1.22]].map(([H, col, x, rr, name, down]) => {
      const g = new THREE.Group(); g.position.x = x; gems.add(g); mesh(new THREE.LatheGeometry([[0.0001, 0], [0.86, 0], [0.88, 0.03], [0.88, 0.13], [0.84, 0.17], [0.0001, 0.17]].map((p) => new THREE.Vector2(...p)), 72), slate, g); const sp = new THREE.Group(); g.add(sp);
      const yy = Math.min(...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * 0.785, d = V(Math.cos(a) * rr, 0, Math.sin(a) * rr); let lo = -9; H.N.forEach((n, i) => { if (n.y < -0.01) { const c = H.V[H.F[i][0]]; lo = Math.max(lo, c.y - ((d.x - c.x) * n.x + (d.z - c.z) * n.z) / n.y); } }); return lo; })), hy = 0.3 - yy, r = mesh(new THREE.TorusGeometry(rr, 0.022, 12, 64), steel, sp, 0, 0.3, 0); r.rotation.x = Math.PI / 2;       const lift = Math.max(hy, down + 0.19), m = mesh(blockGeo(H, 0.014), real("m883gem", col, { roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: name === "garnet" ? 0.94 : name === "quartz" ? 0.42 : 0.74, side: THREE.DoubleSide, envMapIntensity: 1.6, emissive: col, emissiveIntensity: 0.08 }), sp, 0, lift, 0); r.position.y += lift - hy; for (let k = 0; k < 3; k++) mesh(cyl(0.02, 0.02, r.position.y - 0.17, 12), steel, sp, Math.cos(k * 2.094) * rr, (r.position.y + 0.17) / 2, Math.sin(k * 2.094) * rr); const t1 = tag(name, "#16324a", 0.32), t2 = tag(euler(H), "#16324a", 0.36); t1.position.set(x, 0.08, 1.0); t2.position.set(x, 2.9, 0); gems.add(t1, t2); return { sp, t1, t2, m }; });

    // ---------------------------------------------------------------- glass pyramid
    const qz = new THREE.Group(); scene.add(qz); const gl = mesh(blockGeo(OP, 0.006), new THREE.MeshPhysicalMaterial({ color: "#58c2b4", roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.5, side: THREE.DoubleSide, envMapIntensity: 1.8 }), qz, 0, 0.01, 0), base = ([a, b]) => OP.V[a].y + OP.V[b].y < 1e-6, qe = [...OP.E].sort((a, b) => base(b) - base(a)).map(([a, b]) => tube(OP.V[a], OP.V[b], 0.032, mE, qz)); gl.renderOrder = 2;

    const Q0 = new THREE.Quaternion(), grow = (o, p) => { o.visible = p > 0.01; o.scale.set(1, Math.max(0.01, p), 1); };
    return function frame(k, t) {
      const out = k === 0 || k === 4, cheese = k === 1 || k === 2; pitch.visible = out; plate.visible = foot.visible = cheese; gems.visible = k === 3; qz.visible = k === 5; table.visible = !out; scene.background = out ? sky : k === 3 ? dark : room;
      S.key.intensity = out ? 3.0 : 2.4; S.hemi.intensity = out ? 0.9 : 0.6; S.rim.intensity = k === 3 ? 2.6 : 1.2; S.fill.intensity = 0.7; scene.environmentIntensity = k === 3 ? 0.9 : 0.5;
      if (out) {
        const p = k === 4 ? seg(t, 0.8, 2.4) : 0; shape.forEach((f) => f(p)); bv.forEach((o) => { const a = 2.6 + 1.8 * o.userData.y; pop(o, k === 4 ? seg(t, a, a + 0.4) : 0); }); be.forEach((o) => { const a = 7.6 + 3.2 * o.userData.y; grow(o, k === 4 ? seg(t, a, a + 0.5) : 0); });
      }
      if (cheese) {
        const c = k === 2, tc = 3.0, done = c && t >= tc + 1.6; plate.rotation.y = c ? 0 : -0.5 * Math.PI * 4 * seg(t, 0.6, 9.4) * 0.5; whole.visible = !c || t < tc + 0.75; rest.visible = c && !whole.visible; bit.visible = c; bm.visible = rest.visible; pop(lost, seg(t, 0.8, 1.3) * (1 - seg(t, 5.6, 6.1)));
        const tf = seg(t, tc + 1.5, tc + 2.8), tz = seg(t, tc + 1.15, tc + 1.9); if (c) { bit.position.copy(bc).lerp(bend, tf); bit.position.z = lerp(bc.z, bend.z + 0.12 * Math.sin(Math.PI * tf), tz); bit.position.y += 0.35 * Math.sin(Math.PI * tf); bit.quaternion.copy(Q0).slerp(bq, tf); }
        knife.visible = c && t < 5.6; if (c) { const d = seg(t, 1.0, tc), dn = seg(t, tc, tc + 1.2), aw = seg(t, tc + 1.3, tc + 2.4); knife.position.copy(mid).addScaledVector(ku, lerp(2.6, 0.62, d) - 1.5 * dn).addScaledVector(kx, 0.15 + 0.35 * dn + 6 * aw).addScaledVector(cn, 0.0); }
        sheets.forEach((o, i) => { const a = 1.0 + i * 0.3, p = c ? 0 : seg(t, a, a + 0.3) * (1 - seg(t, 3.4, 3.9)); o.visible = p > 0.01; o.material.opacity = 0.7 * p; }); cv.forEach((o, i) => pop(o, c ? 0 : seg(t, 3.8 + i * 0.22, 4.1 + i * 0.22))); ce.forEach((o, i) => grow(o, c ? 0 : seg(t, 6.4 + i * 0.18, 6.8 + i * 0.18)));
        const sf = done ? seg(t, 6.0, 6.6) : 0; newSheet.visible = sf > 0.01; newSheet.material.opacity = 0.75 * sf; nv.forEach((o) => pop(o, c ? (o.userData.n ? seg(t, 7.2, 7.8) : seg(t, 10.6, 11.2)) : 0)); ne.forEach((o) => grow(o, c ? (o.userData.n ? seg(t, 8.4, 9.2) : seg(t, 10.6, 11.4)) : 0));
      }
      if (k === 3) GEM.forEach((g, i) => { g.sp.rotation.y = 0.4 + 0.42 * t + i; pop(g.t1, seg(t, 0.8, 1.4)); pop(g.t2, seg(t, 2.6 + i * 1.7, 3.3 + i * 1.7)); });
      if (k === 5) { qz.rotation.y = 0.32 * t; qe.forEach((o, i) => grow(o, seg(t, 10.2 + i * 0.1, 10.6 + i * 0.1))); }
    };
  }
};

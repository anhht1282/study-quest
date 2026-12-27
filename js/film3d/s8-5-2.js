// Film "How pure is gold?" - Science 8, topic 5.2 Purity: pure elements, carat, percentage purity, diamonds, medicines.
// Own numbers: 21 carat (87.5%) and 12 carat (50%); the book works out 18 carat and asks 9 carat.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, label, bench, vessel, glass } from "./core.js";
import { lathe, pourer } from "./lab-metalacid.js";
import { rbox, labBeaker, LIFT } from "./lab-dissolve.js";
import { surface } from "./heating.js";
import { precipitate } from "./s7-signs-8-4.js";
import { ringShot, pointer, canvasTex } from "./s8-5-1.js";

LOOKS.s852Slate = "float n = fbm(q * 2.2), l = vn(vec3(q.x * 3., q.y * 30., q.z * 3.)); hgt = .02 * n + .004 * l; tint = vec3(.7 + .5 * n);";
LOOKS.s852Tablet = "float n = vn(q * 80.); hgt = .0016 * n; tint = vec3(.95 + .05 * n);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3();
const AU = new THREE.Color("#f0ad2c"), AG = new THREE.Color("#dfe6ec"), CU = new THREE.Color("#c4562a"), AU2 = new THREE.Color("#eeb040");

// ------------------------------------------------------------------ gold bars
function bars(scene) {
  const g = new THREE.Group(); scene.add(g); mesh(rbox(7.5, 0.3, 5, 0.08), real("s852Slate", "#3b4046", { roughness: 0.85 }), g, 0, -0.15, 0);
  const gold = new THREE.MeshPhysicalMaterial({ color: "#f0ae2e", metalness: 1, roughness: 0.24, clearcoat: 0.25, clearcoatRoughness: 0.3, emissive: "#8a5205", emissiveIntensity: 0.4 }), sh = new THREE.Shape(); sh.moveTo(-0.62, 0); sh.lineTo(0.62, 0); sh.lineTo(0.47, 0.5); sh.lineTo(-0.47, 0.5); sh.closePath(); const G = new THREE.ExtrudeGeometry(sh, { depth: 2.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 6 }); G.translate(0, 0.05, -1.25);
  const stamp = canvasTex(1024, 380, (c) => { c.textAlign = "center"; for (const [d, col] of [[3, "rgba(255,236,170,.9)"], [0, "rgba(92,52,4,.92)"]]) { c.fillStyle = c.strokeStyle = col; c.lineWidth = 7; c.font = "700 118px Georgia"; c.fillText("FINE GOLD", 512 + d, 165 + d); c.font = "700 104px Georgia"; c.fillText("24 CARAT", 512 + d, 295 + d); c.strokeRect(70 + d, 40 + d, 884, 300); } });
  const bar = (x, y, z, r) => { const o = new THREE.Group(); g.add(o); o.position.set(x, y, z); o.rotation.y = r; mesh(G, gold, o); const s = mesh(new THREE.PlaneGeometry(2.0, 0.74), new THREE.MeshStandardMaterial({ map: stamp, transparent: true, metalness: 0.5, roughness: 0.4 }), o, 0, 0.606, 0); s.rotation.set(-Math.PI / 2, 0, -Math.PI / 2, "XYZ"); s.castShadow = false; return o; };
  bar(0, 0, -0.85, Math.PI / 2 + 0.03); bar(0.1, 0, 0.75, Math.PI / 2 - 0.05); bar(0, 0.61, -0.05, Math.PI / 2 - 0.2); return g;
}

// ------------------------------------------------------------------ metal atoms: a crystal surface, 24 of them can be lifted out and sorted
const NX = 17, NZ = 13, PI0 = 6, PJ0 = 4;
const spot = (i, j) => V(i - NX / 2 + (j % 2) * 0.5, 0, (j - (NZ - 1) / 2) * 0.866), slot = (n) => V((n % 6 - 2.5) * 1.06, 4.2 - Math.floor(n / 6) * 1.06, 0);
function atoms(scene, hq) {
  const g = new THREE.Group(); scene.add(g); const R = rng(77), mat = new THREE.MeshPhysicalMaterial({ color: "#fff", metalness: 0.72, roughness: 0.34, clearcoat: 0.4 }), I = new THREE.InstancedMesh(sphere(0.5, hq ? 32 : 20, hq ? 22 : 14), mat, NX * NZ * 2 + 24); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I); const cell = []; for (let l = 0; l < 2; l++) for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) cell.push([i, j, l, R()]);
  return { g, /** kinds: 24 colours of the chosen atoms; mix: colour the rest too; up: lifted 0..1; sort 0..1; base: show the surface */ set(kinds, { mix = false, up = 0, sort = 0, base = true, x = 0, y = 0, s = 1 } = {}) {
    cell.forEach(([i, j, l, r], k) => { const own = !l && i >= PI0 && i < PI0 + 6 && j >= PJ0 && j < PJ0 + 4, z = base && !own ? 1 : 0; A.copy(spot(i, j)); if (l) { A.y = -0.816; A.x += 0.5 * (j % 2 ? -1 : 1) * 0 + 0.5; A.z += 0.289; } M4.compose(A, QI, B.set(z, z, z)); I.setMatrixAt(k, M4); I.setColorAt(k, mix && r > 0.875 ? (r > 0.94 ? CU : AG) : AU); });
    const odd = kinds.map((c, n) => (c === AU ? -1 : n)).filter((n) => n >= 0), first = 24 - odd.length, to = kinds.map((_, n) => n), holes = []; for (let n = first; n < 24; n++) if (kinds[n] === AU) holes.push(n); odd.filter((n) => n < first).forEach((n, q) => { to[n] = holes[q]; to[holes[q]] = n; });
    for (let n = 0; n < 24; n++) { const p = clamp(up * 1.6 - n * 0.025), e = p * p * (3 - 2 * p), S0 = slot(n), S1 = slot(to[n]); S0.lerp(S1, sort); if (to[n] !== n) S0.z += Math.sin(sort * Math.PI) * (kinds[n] === AU ? -0.7 : 1.1); A.copy(spot(PI0 + n % 6, PJ0 + Math.floor(n / 6))).lerp(S0, e); A.multiplyScalar(e > 0.99 ? s : 1); A.x += x * e; A.y += y * e; const z = lerp(1, s, e); M4.compose(A, QI, B.set(z, z, z)); I.setMatrixAt(cell.length + n, M4); I.setColorAt(cell.length + n, kinds[n]); }
    I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = true;
  } };
}

// ------------------------------------------------------------------ a cut diamond: the light is followed inside it
function cutPlanes() {
  const P = [[0, 1, 0, 0.33]], r = Math.PI / 180, add = (deg, up, rad, y, n, off) => { const s = Math.sin(deg * r), c = Math.cos(deg * r) * up; for (let k = 0; k < n; k++) { const a = off + k * 6.283185 / n; P.push([s * Math.cos(a), c, s * Math.sin(a), s * rad + c * y]); } };
  add(34.5, 1, 1, 0.02, 8, 0); add(22, 1, 0.517, 0.33, 8, 0.3927); add(41.5, 1, 0.985, 0.02, 16, 0.19635); add(40.75, -1, 1, -0.02, 8, 0); add(42.2, -1, 0.985, -0.02, 16, 0.19635); return P;
}
function diamondGeo(P) {   // each facet: a big square cut by all other planes
  const pos = []; P.forEach((p, i) => { const n = V(p[0], p[1], p[2]), u = Math.abs(n.y) < 0.9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0), v = n.clone().cross(u); u.copy(v).cross(n); let F = [[-3, -3], [3, -3], [3, 3], [-3, 3]].map(([a, b]) => n.clone().multiplyScalar(p[3]).addScaledVector(u, a).addScaledVector(v, b));
    P.forEach((q, j) => { if (i === j || !F.length) return; const d = (w) => w.x * q[0] + w.y * q[1] + w.z * q[2] - q[3], O = []; F.forEach((a, k) => { const b = F[(k + 1) % F.length], x = d(a), y = d(b); if (x <= 1e-6) O.push(a); if ((x < -1e-6 && y > 1e-6) || (x > 1e-6 && y < -1e-6)) O.push(a.clone().lerp(b, x / (x - y))); }); F = O; });
    for (let k = 1; k + 1 < F.length; k++) { const a = F[0], b = F[k], c = F[k + 1], f = B.subVectors(b, a).cross(A.subVectors(c, a)).dot(n) > 0; for (const w of f ? [a, b, c] : [a, c, b]) pos.push(w.x, w.y, w.z); } });
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.computeVertexNormals(); return G;
}
function diamond(parent, tint, G, P) {
  const m = new THREE.ShaderMaterial({ uniforms: { P: { value: P.map((p) => new THREE.Vector4(...p)) }, tint: { value: new THREE.Color(tint) }, cam: { value: V(0, 0, 0) } }, vertexShader: "varying vec3 p, n; void main() { p = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `uniform vec4 P[${P.length}]; uniform vec3 tint, cam; uniform mat4 modelMatrix; varying vec3 p, n;
      vec3 sky(vec3 d) { d = mat3(modelMatrix) * d; float l = 0.; l += 2.6 * smoothstep(.90, .93, dot(d, vec3(.42, .80, .43))); l += 1.8 * smoothstep(.93, .95, dot(d, vec3(-.62, .62, .48))); l += 1.5 * smoothstep(.95, .97, dot(d, vec3(.1, .95, -.3))); l += 1.4 * smoothstep(.955, .97, dot(d, vec3(-.25, .35, .90))); l += 1.2 * smoothstep(.95, .965, dot(d, vec3(.85, .3, .42))); return vec3(.05, .06, .08) + vec3(.22, .25, .30) * smoothstep(-.2, 1., d.y) + l; }
      float hit(vec3 o, vec3 d, out vec3 N) { float t = 9.; N = vec3(0.); for (int i = 0; i < ${P.length}; i++) { float c = dot(P[i].xyz, d); if (c > 1e-4) { float s = (P[i].w - dot(P[i].xyz, o)) / c; if (s < t) { t = s; N = P[i].xyz; } } } return max(t, 0.); }
      void main() { vec3 V = normalize(p - cam), N = normalize(n); float f0 = .17 + .83 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.); vec3 col = sky(reflect(V, N)) * f0, d = refract(V, N, 1. / 2.42), o = p, M; float k = 1. - f0, path = 0.; vec3 acc = vec3(0.);
        for (int b = 0; b < 4; b++) { float t = hit(o, d, M); path += t; o += d * t; vec3 e = refract(d, -M, 2.42), r = refract(d, -M, 2.38), u = refract(d, -M, 2.47); vec3 a = pow(tint, vec3(path)); if (dot(e, e) > .5) { acc += k * .8 * a * vec3(dot(r, r) > .5 ? sky(r).r : 0., sky(e).g, dot(u, u) > .5 ? sky(u).b : 0.); k *= .2; } d = reflect(d, M); o += d * 1e-4; }
        acc += k * pow(tint, vec3(path)) * .22; gl_FragColor = vec4(col + acc, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const o = mesh(G, m, parent); o.face = (c) => { o.updateWorldMatrix(true, false); m.uniforms.cam.value.copy(c.position).applyMatrix4(M4.copy(o.matrixWorld).invert()); }; return o;
}
/** ball-and-stick piece of a diamond; one ball can be nitrogen */
function carbonNet(parent, odd) {
  const g = new THREE.Group(); parent.add(g); const P = [], a = 1.15; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (const f of [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]]) for (const b of [0, 0.25]) { const p = V(x + f[0] + b, y + f[1] + b, z + f[2] + b).multiplyScalar(a); if (p.length() < 1.03) P.push(p); }
  const C = new THREE.MeshPhysicalMaterial({ color: "#4a5056", roughness: 0.3, clearcoat: 0.7 }), N = new THREE.MeshPhysicalMaterial({ color: "#2f7ff0", roughness: 0.25, clearcoat: 0.8, emissive: "#0c3f9c", emissiveIntensity: 0.6 }), S = std("#aab2b8", { metalness: 0.4, roughness: 0.4 }), ball = sphere(0.125, 28, 20); let special = null, bd = 9; if (odd) P.forEach((p) => { const d = p.distanceTo(V(0.3, 0.2, 1.0)); if (d < bd) { bd = d; special = p; } });
  P.forEach((p, i) => { mesh(ball, p === special ? N : C, g, p.x, p.y, p.z); for (let j = i + 1; j < P.length; j++) { const d = p.distanceTo(P[j]); if (d < 0.45 * a) { const m = mesh(cyl(0.032, 0.032, d, 10), S, g); m.position.copy(p).lerp(P[j], 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), P[j].clone().sub(p).normalize()); } } }); return { g, special, some: P[0] };
}
function gems(scene) {
  const g = new THREE.Group(); scene.add(g); const P = cutPlanes(), G = diamondGeo(P), base = mesh(rbox(9, 0.4, 5, 0.12), real("s851Velvet", "#1d2130", { roughness: 1, sheen: 1, sheenColor: new THREE.Color("#5a6690"), sheenRoughness: 0.5 }), g, 0, -0.2, 0); base.castShadow = false;
  const metal = std("#c9ced3", { metalness: 0.95, roughness: 0.25 }), D = [[-1.9, "#ffffff"], [1.9, "#ffe676"]].map(([x, c], k) => { lathe([[0.001, 0], [0.62, 0], [0.62, 0.06], [0.3, 0.12], [0.16, 0.22], [0.2, 0.34], [0.36, 0.44], [0.4, 0.47], [0.33, 0.47], [0.1, 0.32], [0.001, 0.32]], metal, g).position.x = x; const d = diamond(g, c, G, P); d.position.set(x, 1.08, 0); d.rotation.set(0.24, 0, 0); const net = carbonNet(g, k === 1); net.g.position.set(x, 2.85, -0.3); net.g.scale.setScalar(0.92); return { d, net }; }); return { g, D };
}

// ------------------------------------------------------------------ medicine
function medicine(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(20, 9.6, "#b98f63")); const foil = new THREE.MeshPhysicalMaterial({ color: "#c9ced2", metalness: 0.9, roughness: 0.34 }), white = real("s852Tablet", "#f7f6f1", { roughness: 0.7 });
  const tab = (p, x, y, z, r = 0) => { const o = new THREE.Group(); p.add(o); o.position.set(x, y, z); o.rotation.y = r; lathe([[0.001, 0], [0.2, 0], [0.245, 0.03], [0.25, 0.06], [0.25, 0.1], [0.24, 0.125], [0.12, 0.155], [0.001, 0.165]], white, o, 48); const s = mesh(new THREE.BoxGeometry(0.4, 0.006, 0.02), std("#c4c2b8"), o, 0, 0.158, 0); s.castShadow = false; return o; };
  const dome = [[0.34, 0], [0.32, 0.03], [0.3, 0.16], [0.26, 0.22], [0.16, 0.245], [0.001, 0.25]], plastic = glass("#f2f8fb", 1.7);
  const pack = (x, y, z, r, tilt) => { const o = new THREE.Group(); g.add(o); o.position.set(x, y, z); o.rotation.set(tilt, r, 0, "YXZ"); mesh(rbox(3.9, 0.03, 1.75, 0.012), foil, o); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const X = (i - 2) * 0.74, Z = (j - 0.5) * 0.8; tab(o, X, 0.03, Z, 0.4); const d = lathe(dome, plastic, o, 40); d.position.set(X, 0.02, Z); d.castShadow = false; d.renderOrder = 6; } return o; };
  pack(0.1, 0.05, 0.75, 0.16, 0); const face = canvasTex(1024, 512, (c) => { c.fillStyle = "#fbfcfc"; c.fillRect(0, 0, 1024, 512); c.fillStyle = "#1f8a7a"; c.fillRect(0, 372, 1024, 140); c.fillRect(0, 0, 40, 512); c.fillStyle = "#16343c"; c.font = "700 118px Arial"; c.fillText("Paracetamol", 90, 190); c.font = "400 78px Arial"; c.fillText("500 mg tablets", 92, 300); c.fillStyle = "#fff"; c.font = "700 70px Arial"; c.fillText("10 tablets", 92, 465); });
  const card = std("#f4f6f6", { roughness: 0.6 }), box = mesh(new THREE.BoxGeometry(4.2, 2.1, 0.8), [card, card, card, card, std("#ffffff", { map: face, roughness: 0.55 }), card], g, -0.9, 1.05, -1.4); box.rotation.y = 0.18; tab(g, 2.75, 0, 1.0, 0.7); tab(g, 3.3, 0, 0.55, 2.1); const w = vessel([[0.62, 0.1], [0.66, 0.16], [0.78, 2.1]], { wall: 0.04, liquid: "#d8eef6", opacity: 0.3 }); w.fill(1.5); w.g.position.set(2.75, 0, -1.0); g.add(w.g); return g;
}

// ------------------------------------------------------------------ one reaction, two products: blue copper hydroxide (solid) in sodium sulfate solution
function products(scene, S) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(22, 9, "#6f4f38")); const v = labBeaker(0.95, 1.9, [], { liquid: "#0a62cc", opacity: 0.8 }), G = v.glass.geometry, p = G.attributes.position, I = G.index.array, keep = []; for (let i = 0; i < I.length; i += 3) if (Math.max(p.getY(I[i]), p.getY(I[i + 1]), p.getY(I[i + 2])) > 0.006) keep.push(I[i], I[i + 1], I[i + 2]); G.setIndex(keep); v.g.position.y = LIFT; g.add(v.g);
  const po = pourer(g, S, { r: 0.42, h: 1.05, color: "#dcecf2", opacity: 0.42, full: 0.72 }), wt = surface(0.92, "#2f8fe6"); v.g.add(wt.mesh); const m = v.liquid.material, pr = precipitate(m, V(-0.35, 0.95, 0.62), 0.95, 0, 0.42), f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.fragmentShader = s.fragmentShader.replace("vec3(.93, .95, .96)", "vec3(.10, .50, .92)"); }; m.customProgramCacheKey = () => "s852-prec";
  const n = 210, q = rng(9), D = [], F = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std("#4aa8ea", { roughness: 0.9 }), n); F.frustumCulled = false; v.g.add(F); for (let k = 0; k < n; k++) D.push([q() * 6.283, 0.5 + 0.44 * Math.sqrt(q()), q(), 0.012 + 0.02 * q(), 0.3 + 0.5 * q()]);
  const c0 = new THREE.Color("#0a62cc"), c1 = new THREE.Color("#4aa6e2"), c = new THREE.Color();
  return { g, set(t) { // seconds from the cut
    const a = seg(t, 0.3, 2.2) * (1 - seg(t, 4.2, 5.6)), poured = lin(t, 1.95, 4.1), grown = seg(t, 2.1, 5.2), lv = lerp(0.72, 1.16, poured), on = poured > 0.002 && poured < 0.998; v.fill(lv, c.copy(c0).lerp(c1, grown), lerp(0.8, 0.5, grown)); wt.set(t, 0.04 + 0.5 * (on ? 1 : 0) * seg(t, 1.95, 2.3), lv + 0.004); pr(t, grown, 0.12 * seg(t, 6, 9.4));
    D.forEach((d, k) => { const u = (t * 0.16 * d[4] + d[2]) % 1, z = d[3] * seg(grown, 0.25, 0.8) * clamp(u * 10); M4.compose(A.set(Math.cos(d[0]) * d[1] * 0.93, lerp(lv - 0.05, 0.06, u), Math.sin(d[0]) * d[1] * 0.93), QI, B.set(z, z, z)); F.setMatrixAt(k, M4); }); F.instanceMatrix.needsUpdate = true;
    po.set(lerp(-2.3, -0.62, seg(a, 0, 0.5)), lerp(3.6, 2.3, seg(a, 0, 0.5)), 0, seg(a, 0.45, 0.85), on ? LIFT + lv : null, a > 0.01);
  } };
}

const K21 = Array(24).fill(AU); K21[3] = AG; K21[13] = CU; K21[10] = AG; const K24 = Array(24).fill(AU), K12 = K24.map((_, n) => ([0, 2, 3, 6, 9, 10, 13, 14, 16, 19, 20, 23].includes(n) ? AU : n % 3 ? AG : CU));
export default {
  id: "s8-5-2", book: "s8", sec: "5.2", title: { en: "How pure is gold?", vi: "Vàng tinh khiết đến mức nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "Both of these rings are made with gold. Are they both pure?", vi: "Hai chiếc nhẫn này đều bằng vàng. Cả hai có tinh khiết không?", caps: [[0.8, 8, "Two gold rings."], [2.8, 8, "Are both <b>pure</b>?"]],
      cam: [[0, [-2.4, 3.0, 6.6], [0, 0.75, 0]], [8, [1.4, 2.6, 5.4], [0, 0.8, 0.2]]] },
    { name: "Pure gold", dur: 11, flow: true, en: "24 carat gold is pure gold. It contains only one type of atom: gold atoms.", vi: "Vàng 24 cara là vàng tinh khiết: chỉ có một loại nguyên tử, nguyên tử vàng.", caps: [[0.8, 4.7, "<b>24 carat</b> is pure gold."], [5.3, 11, "Only <b>one type of atom</b>."]],
      cam: [[0, [3.4, 3.4, 5.8], [0, 0.55, 0]], [4.8, [1.2, 3.6, 3.6], [0, 0.85, 0]], [4.81, [3.0, 6.0, 8.0], [0, 0, 0]], [11, [0.8, 4.0, 5.2], [0, 0, 0]]] },
    { name: "Alloy", dur: 17, flow: true, en: "This alloy has 21 parts of gold out of 24. The rest is another metal, such as silver or copper. The purity is the percentage of gold.", vi: "Vàng 21 cara là hợp kim: trong 24 phần có 21 phần vàng, còn lại là kim loại khác như bạc hoặc đồng. Độ tinh khiết là phần trăm vàng.", caps: [[0.8, 5.6, "<b>21 carat</b> gold is an <b>alloy</b>."], [6.6, 11.2, "21 parts out of 24 are gold."], [11.8, 17, "21 ÷ 24 × 100 = <b class='big'>87.5%</b>"]],
      cam: [[0, [1.6, 2.4, 4.6], [0, 0.8, 0.2]], [3.0, [0.8, 2.3, 4.0], [0, 0.8, 0.2]], [3.01, [2.0, 5.6, 7.6], [0, 0, 0]], [5.4, [1.2, 5.0, 7.4], [0, 0.2, 0]], [8.0, [0.4, 4.4, 12.4], [0, 2.3, 0]], [17, [-0.4, 4.0, 12.0], [0, 2.3, 0]]] },
    { name: "Diamond", dur: 13, flow: true, en: "Pure diamond has no colour. Just a few nitrogen atoms in a million carbon atoms turn it yellow. This model is not to scale.", vi: "Kim cương tinh khiết chỉ gồm nguyên tử carbon, không màu. Chỉ cần vài nguyên tử nitrogen trong một triệu nguyên tử carbon là kim cương có màu vàng. Mô hình không đúng tỉ lệ.", caps: [[0.8, 5.6, "Pure diamond: only <b>carbon</b> atoms."], [6.2, 13, "A few <b class='lo'>nitrogen</b> atoms make it <b>yellow</b>."]],
      cam: [[0, [-2.8, 3.2, 8.8], [-1.7, 1.9, 0]], [5.4, [-1.8, 3.0, 8.0], [-1.7, 1.9, 0]], [8.2, [1.2, 3.1, 8.0], [1.7, 1.9, 0]], [13, [0.4, 3.3, 9.2], [0.4, 1.9, 0]]] },
    { name: "Medicine", dur: 17, flow: true, en: "Impurities in medicine could harm people. But many reactions make several products mixed together, so we must separate and clean them. Here, copper hydroxide is solid, but sodium sulfate stays dissolved.", vi: "Thuốc phải tinh khiết: tạp chất có thể gây hại. Nhưng nhiều phản ứng tạo ra hơn một sản phẩm và chúng lẫn vào nhau, phải tách ra và làm sạch. Ví dụ: copper sulfate + sodium hydroxide → copper hydroxide (chất rắn) + sodium sulfate (tan trong nước).", caps: [[0.6, 3.6, "Medicines must be <b>pure</b>."], [4.0, 7.3, "Impurities could harm people."], [8.0, 12.2, "Many reactions make <b>more than one product</b>."], [12.6, 17, "Mixed up: difficult to get one <b>pure product</b>."]],
      cam: [[0, [-2.2, 4.4, 8.4], [0.2, 0.75, 0]], [7.59, [1.6, 3.7, 7.2], [0.4, 0.7, 0.1]], [7.6, [-0.9, 2.5, 7.2], [0, 1.15, 0]], [12, [0.2, 2.2, 6.0], [0, 0.95, 0]], [17, [0.8, 2.1, 5.7], [0, 0.92, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "This ring is 12 carat gold. What percentage of the ring is gold?", ans: "Right! 50 per cent is gold.", vi: "Nhẫn 12 cara: bao nhiêu phần trăm là vàng?", caps: [[0.6, 10, "This ring is <b>12 carat</b>."], [2.4, 10, "What percentage is gold?"], [10.5, 14, "12 ÷ 24 × 100 = <b class='big'>50%</b>"]],
      cam: [[0, [0.6, 3.2, 8.6], [1.0, 1.35, 0]], [14, [1.4, 3.0, 8.3], [1.0, 1.35, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, dark = studio("#3a4556", "#1b2330", "#090c12"), lab = studio("#5b7385", "#2b3d4a", "#101a21"), bright = studio("#a9bcc6", "#74909e", "#3f5560"), box = ringShot(scene), r0 = box.children[box.children.length - 1], bar = bars(scene), at = atoms(scene, hq), gm = gems(scene), med = medicine(scene), prod = products(scene, S), Lh = pointer(scene, "copper hydroxide", 1.45, 0.26, "#d5ecfb", "#0d3f6d"), Ls = pointer(scene, "sodium sulfate", 1.3, 0.26);
    const gold = (c) => { const m = r0.material.clone(); m.color.set(c); m.emissive.set(c); m.emissiveIntensity = 0.12; return m; }, ma = gold("#f3ad25"), mb = gold("#dfa253"), mc = gold("#cb9666"), r1 = r0.clone(); box.add(r1); const cards = ["24 carat", "21 carat", "12 carat"].map((s) => { const c = label(s, { w: 1.25, h: 0.4 }); c.rotation.x = -0.35; box.add(c); return c; });
    const L1 = pointer(scene, "21 gold", 1.35, 0.5, "#ffe6ad", "#6d4300"), L2 = pointer(scene, "3 other metals", 2.3, 0.5, "#e4eaee", "#2c3941"), Lc = pointer(scene, "carbon", 1.0, 0.33), Ln = pointer(scene, "nitrogen", 1.2, 0.33, "#cfe2ff", "#0d3f8d"), P = V(0, 0, 0), Q = V(0, 0, 0), put = (r, x, s, m) => { r.visible = true; r.position.set(x, 0.12 + 0.86 * s, 0); r.scale.setScalar(s); r.material = m; };
    return function frame(k, t, time) {
      const cut1 = k === 1 && t < 4.805, cut2 = k === 2 && t < 3.005; box.visible = k === 0 || cut2 || k === 5; bar.visible = cut1; at.g.visible = (k === 1 && !cut1) || (k === 2 && !cut2) || k === 5; gm.g.visible = k === 3; const pp = k === 4 && t >= 7.595; med.visible = k === 4 && !pp; prod.g.visible = pp; scene.background = med.visible ? bright : k === 3 ? dark : lab; camera.updateMatrixWorld();
      S.key.intensity = k === 4 ? 2.4 : 2.6; S.hemi.intensity = k === 4 ? 0.7 : 0.45; S.rim.intensity = med.visible ? 0.8 : pp ? 1.4 : 2.4; scene.environmentIntensity = box.visible || cut1 ? 1.4 : at.g.visible ? 0.8 : 0.6; r1.visible = false; cards.forEach((c) => { c.visible = false; }); [L1, L2, Lc, Ln, Lh, Ls].forEach((f) => f(camera, P, null, 0)); box.position.set(0, 0, 0); box.scale.setScalar(1);
      const card = (i, x) => { cards[i].visible = true; cards[i].position.set(x, 0.92, 1.12); };
      if (k === 0) { put(r0, -1.1, 0.9, ma); put(r1, 1.1, 0.9, mb); }
      else if (cut2) { put(r0, 0, 0.95, mb); card(1, 0); }
      else if (k === 1) { if (!cut1) at.set(K24); }
      else if (k === 2) { const so = seg(t, 8.4, 10.4); at.set(K21, { mix: true, up: lin(t, 5.0, 8.2), sort: so }); const q = seg(t, 10.0, 11.0); L1(camera, P.set(-4.3, 3.1, 0.3), Q.set(-3.2, 3.1, 0.3), q); L2(camera, P.set(4.8, 1.9, 0.3), Q.set(3.1, 1.15, 0.4), q); }
      else if (k === 3) { gm.D.forEach((o, i) => { o.d.rotation.y = 0.35 * time + i; o.d.face(camera); o.net.g.rotation.y = 0.12 + 0.12 * Math.sin(time * 0.5 + i); }); gm.g.updateMatrixWorld(true); const n = gm.D[1].net; Q.copy(n.special); n.g.localToWorld(Q); Ln(camera, P.set(3.35, 3.5, 0.6), Q, seg(t, 7.8, 8.8)); Q.copy(gm.D[0].net.some); gm.D[0].net.g.localToWorld(Q); Lc(camera, P.set(-3.4, 3.5, 0.4), Q, seg(t, 1.4, 2.4) * (1 - seg(t, 6.4, 7.2))); }
      else if (pp) { prod.set(t - 7.6); const q = seg(t, 12.6, 13.4), q2 = seg(t, 13.4, 14.2); Lh(camera, P.set(-1.9, 1.35, 0.5), Q.set(-0.55, 0.75, 0.75), q); Ls(camera, P.set(1.82, 1.35, 0.5), Q.set(0.72, 0.98, 0.62), q2); }
      else if (k === 5) { box.position.set(-1.9, 0.25, 0); box.scale.setScalar(0.8); put(r0, 0, 0.95, mc); card(2, 0); at.set(K12, { base: false, up: 2, sort: seg(t, 10.2, 12.2), s: 0.56, x: 2.7, y: -0.15 }); }
    };
  }
};

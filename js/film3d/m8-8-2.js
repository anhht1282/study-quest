// Film "How far is one turn?" - Mathematics 8, topic 8.2 The circumference of a circle. Exports the bicycle wheel, the unrolling tape, chips and dimension lines.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, bench, backdrop, radial, UP } from "./core.js";
import { tagText } from "./s8-6-1.js";
import { canvasTex } from "./s8-5-1.js";
import { tag } from "./s8-1-1.js";
import { daySky, tree } from "./s8-3-3.js";

export const TAU = Math.PI * 2, BLUE = "#2f8fe0", ORANGE = "#ff8a1f";
LOOKS.m88tyre = `float a = atan(q.y, q.x) * 13., w = abs(q.z), c = abs(fract(a + w * 5.) - .5), b = smoothstep(.10, .16, c), ce = smoothstep(.006, .014, w), cr = smoothstep(.93, .955, length(q.xy)), n = vn(q * 60.); hgt = .012 * b * cr * ce + .001 * n; tint = vec3(.78 + .25 * n) * mix(1., mix(.45, 1.1, b * ce), cr);`;
LOOKS.m88road = `float f = vn(q * 46.), g = vn(q * 21.), n = fbm(q * .8); hgt = .006 * f + .004 * g; tint = vec3(.74 + .26 * f + .14 * g) * (.88 + .24 * n);`;
LOOKS.m88grass = `float a = vn(q * vec3(34., 1., 16.)), b = vn(q * vec3(70., 1., 40.)), n = fbm(q * .9); hgt = .03 * a + .02 * b; tint = mix(vec3(.55, .62, .45), vec3(1.15, 1.12, .9), .45 * a + .3 * b + .3 * n);`;
LOOKS.m88lath = `float g = fbm(vec3(q.x * 1.1, q.y * 9., q.z * 9.)), l = vn(vec3(q.x * 3., q.y * 60., q.z * 60.)); hgt = .001 * l; tint = vec3(.80 + .16 * l + .18 * g);`;

const v2 = (a) => a.map((p) => new THREE.Vector2(...p));
/** a word or number that always faces the camera and keeps its size: h = share of the picture height. at(camera, position, 0..1) */
export function chip(parent, text, { h = 0.088, color = "#ffffff", bg = "rgba(10,24,36,.88)" } = {}) {
  const o = tagText(text, { h: 1, color, bg }); parent.add(o.m); o.m.visible = false; const P = V(0, 0, 0);
  return { m: o.m, at(cam, p, k = 1) { o.face(cam, clamp(k)); if (!o.m.visible) return; o.m.position.copy(p); P.copy(p); if (parent.isObject3D) parent.localToWorld(P); o.m.scale.setScalar(cam.position.distanceTo(P) * 2 * Math.tan(cam.fov * Math.PI / 360) * h / (parent.getWorldScale(V(1, 1, 1)).x)); } };
}
/** straight measuring line with an arrowhead at both ends; set(a, b, 0..1) grows it from a */
export function dimLine(parent, color, r = 0.022, over = false) {
  const g = new THREE.Group(), M = new THREE.MeshBasicMaterial({ color, toneMapped: false, depthTest: !over, transparent: over }), b = mesh(cyl(r, r, 1, 12), M, g), c = [0, 1].map(() => mesh(cyl(0, r * 3.4, r * 8, 20), M, g)), D = V(0, 0, 0); parent.add(g); g.traverse((o) => { o.castShadow = o.receiveShadow = false; if (over) o.renderOrder = 15; });
  return { g, set(p, q, k = 1) { g.visible = k > 0.02; if (!g.visible) return; D.copy(q).sub(p).multiplyScalar(k); const L = D.length(); g.position.copy(p); g.quaternion.setFromUnitVectors(UP, D.normalize()); const e = Math.min(r * 8, L / 2); b.scale.y = Math.max(0.001, L - e * 1.6); b.position.y = L / 2; c[1].position.y = L - e / 2; c[0].position.y = e / 2; c[0].rotation.x = Math.PI; c.forEach((o) => o.scale.setScalar(e / (r * 8))); } };
}
/** tape once round a wheel of radius r; set(turn, 0..1 shown): what has been rolled lies on the floor from x = 0, the rest is still on the wheel (centre at x = r * turn). cols: a colour for every diameter */
export function tapeRoll(parent, r, w, cols = ["#f26a0c"], lift = 0.006) {
  const d = 2 * r, C = TAU * r, cut = [0]; for (let k = 1; k <= 180; k++) cut.push(C * k / 180); if (cols.length > 1) for (let k = 1; k <= 3; k++) cut.push(d * k); cut.sort((a, b) => a - b);
  const n = cut.length - 1, P = new Float32Array(n * 12), K = new Float32Array(n * 12), N = new Float32Array(n * 12), I = [], c = new THREE.Color();
  for (let k = 0; k < n; k++) { const m = (cut[k] + cut[k + 1]) / 2, i = k * 4; c.set(cols.length > 1 ? cols[Math.min(3, Math.floor(m / d))] : cols[0]); for (let j = 0; j < 4; j++) K.set([c.r, c.g, c.b], (i + j) * 3); I.push(i, i + 3, i + 1, i, i + 2, i + 3); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.BufferAttribute(N, 3)); G.setAttribute("color", new THREE.BufferAttribute(K, 3)); G.setIndex(I);
  const o = mesh(G, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, emissive: "#ffffff", emissiveIntensity: 0 }), parent); o.frustumCulled = false; o.castShadow = false;
  const at = (s, x) => { if (s <= x) return [s, lift, 0, 1]; const a = (s - x) / r, R = r + lift * 0.6; return [x + Math.sin(a) * R, r + lift - Math.cos(a) * R, Math.sin(a), -Math.cos(a)]; };
  return { mesh: o, length: C, set(turn) { const x = turn * r; for (let k = 0; k < n; k++) { let a = cut[k], b = cut[k + 1]; [a, b].forEach((s, e) => { const p = at(s, x); for (const z of [0, 1]) { const i = (k * 4 + e * 2 + z) * 3; P[i] = p[0]; P[i + 1] = p[1]; P[i + 2] = z ? -w / 2 : w / 2; N[i] = p[2]; N[i + 1] = p[3]; N[i + 2] = 0; } }); } G.attributes.position.needsUpdate = G.attributes.normal.needsUpdate = true; } };
}
/** bicycle wheel: outer radius of the tyre exactly 1, axis z, centre at the origin; the valve points down */
export function bikeWheel(parent) {
  const g = new THREE.Group(), T = 0.1, alu = new THREE.MeshPhysicalMaterial({ color: "#c9ced2", metalness: 0.95, roughness: 0.28 }), steel = std("#dfe4e8", { metalness: 0.9, roughness: 0.22 }), black = std("#1b1d20", { roughness: 0.5 }); parent.add(g);
  mesh(new THREE.TorusGeometry(1 - T, T, 28, 160), real("m88tyre", "#3a3b3e", { roughness: 0.82 }), g);
  const rim = mesh(new THREE.LatheGeometry(v2([[0.76, -0.035], [0.74, 0], [0.76, 0.035], [0.79, 0.055], [0.845, 0.062], [0.845, -0.062], [0.79, -0.055], [0.76, -0.035]]), 120), alu, g); rim.rotation.x = Math.PI / 2; rim.material.side = THREE.DoubleSide;
  const hub = mesh(new THREE.LatheGeometry(v2([[0.0001, -0.2], [0.035, -0.2], [0.035, -0.15], [0.05, -0.15], [0.05, -0.125], [0.115, -0.12], [0.115, -0.095], [0.055, -0.08], [0.05, 0], [0.055, 0.08], [0.115, 0.095], [0.115, 0.12], [0.05, 0.125], [0.05, 0.15], [0.035, 0.15], [0.035, 0.2], [0.0001, 0.2]]), 40), alu, g); hub.rotation.x = Math.PI / 2;
  const S = new THREE.InstancedMesh(cyl(0.0075, 0.0075, 1, 8), steel, 32), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), D = V(0, 0, 0); S.castShadow = true; for (let k = 0; k < 32; k++) { const s = k % 2 ? 1 : -1, a = (k + 0.5) * TAU / 32, b = a + (k % 4 < 2 ? 1 : -1) * 1.15, p = V(Math.cos(b) * 0.102, Math.sin(b) * 0.102, s * 0.107), q = V(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0); D.copy(q).sub(p); const L = D.length(); M.compose(p.add(q).multiplyScalar(0.5), Q.setFromUnitVectors(UP, D.normalize()), V(1, L, 1)); S.setMatrixAt(k, M); } g.add(S);
  mesh(cyl(0.012, 0.014, 0.15, 14), black, g, 0, -0.68, 0); mesh(cyl(0.017, 0.017, 0.05, 14), black, g, 0, -0.63, 0);
  for (const a of [0.6, 0.6 + Math.PI]) { const r = mesh(new THREE.BoxGeometry(0.07, 0.2, 0.05), std("#ff9a1c", { emissive: "#c85a00", emissiveIntensity: 0.4, roughness: 0.25 }), g, Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0); r.rotation.z = a; } return g;
}
const tube = (pts, r, m, parent, curved = false) => { const c = curved ? new THREE.CatmullRomCurve3(pts) : null; if (c) return mesh(new THREE.TubeGeometry(c, 40, r, 16), m, parent); const o = mesh(cyl(r, r, pts[0].distanceTo(pts[1]), 20), m, parent); o.position.copy(pts[0]).add(pts[1]).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(UP, pts[1].clone().sub(pts[0]).normalize()); return o; };
/** city bicycle, wheels of radius 1 on y = 0; back axle at x = 0, front axle at x = 3.3 */
export function bicycle(parent, color = "#c2332b") {
  const g = new THREE.Group(); parent.add(g); const paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }), alu = std("#c9ced2", { metalness: 0.95, roughness: 0.28 }), black = std("#1b1d20", { roughness: 0.55 }), lea = real("leather", "#6b4026", { roughness: 0.6 });
  const back = bikeWheel(g), front = bikeWheel(g); back.position.set(0, 1, 0); front.position.set(3.3, 1, 0);
  const bb = V(1.42, 0.92, 0), st = V(1.02, 2.4, 0), ht = V(2.72, 2.5, 0), hb = V(2.86, 2.12, 0); tube([bb, st], 0.055, paint, g); tube([st.clone().lerp(bb, 0.05), ht.clone().lerp(hb, 0.25)], 0.05, paint, g); tube([bb, hb.clone().lerp(ht, 0.2)], 0.062, paint, g); tube([ht, hb], 0.07, paint, g);
  for (const s of [-1, 1]) { tube([V(0, 1, 0.17 * s), V(1.36, 0.92, 0.07 * s)], 0.03, paint, g); tube([V(0, 1, 0.17 * s), st.clone().lerp(bb, 0.08).add(V(0, 0, 0.05 * s))], 0.026, paint, g); tube([V(3.3, 1, 0.17 * s), V(3.16, 1.32, 0.17 * s), V(2.93, 1.95, 0.15 * s), V(2.88, 2.08, 0.06 * s)], 0.034, paint, g, true); }
  tube([st, V(0.93, 2.74, 0)], 0.04, alu, g); const sd = new THREE.Shape(); sd.moveTo(-0.36, 0.2); sd.quadraticCurveTo(-0.42, 0, -0.36, -0.2); sd.quadraticCurveTo(-0.1, -0.22, 0.08, -0.07); sd.quadraticCurveTo(0.45, -0.06, 0.48, 0); sd.quadraticCurveTo(0.45, 0.06, 0.08, 0.07); sd.quadraticCurveTo(-0.1, 0.22, -0.36, 0.2); const sg = new THREE.ExtrudeGeometry(sd, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.035, bevelSegments: 5 }); sg.rotateX(-Math.PI / 2); mesh(sg, lea, g, 0.95, 2.77, 0);
  tube([ht, V(2.62, 2.82, 0)], 0.045, alu, g); tube([V(2.62, 2.82, 0), V(2.78, 2.9, 0)], 0.04, alu, g); tube([V(2.3, 2.98, 0.72), V(2.62, 2.98, 0.6), V(2.78, 2.92, 0.25), V(2.78, 2.9, 0), V(2.78, 2.92, -0.25), V(2.62, 2.98, -0.6), V(2.3, 2.98, -0.72)], 0.032, alu, g, true); for (const s of [-1, 1]) tube([V(2.24, 2.98, 0.735 * s), V(2.56, 2.98, 0.63 * s)], 0.05, black, g);
  const ring = mesh(new THREE.TorusGeometry(0.27, 0.022, 10, 60), alu, g, bb.x, bb.y, 0.13); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; tube([V(bb.x, bb.y, 0.13), V(bb.x + Math.cos(a) * 0.27, bb.y + Math.sin(a) * 0.27, 0.13)], 0.02, alu, g); } ring.castShadow = true;
  for (const s of [1, -1]) { const e = V(bb.x + s * 0.5, bb.y - s * 0.22, 0.17 * s); tube([V(bb.x, bb.y, 0.17 * s), e], 0.032, alu, g); mesh(new THREE.BoxGeometry(0.3, 0.07, 0.24), black, g, e.x, e.y, e.z + 0.15 * s); } tube([V(bb.x, bb.y, -0.18), V(bb.x, bb.y, 0.18)], 0.05, alu, g);
  for (const s of [1, -1]) tube([V(0, 1 + s * 0.11, 0.13), V(bb.x, bb.y + s * 0.275, 0.13)], 0.016, std("#4a4e52", { metalness: 0.7, roughness: 0.4 }), g); const cg = mesh(cyl(0.11, 0.11, 0.05, 30), std("#8d9296", { metalness: 0.8, roughness: 0.35 }), g, 0, 1, 0.13); cg.rotation.x = Math.PI / 2; tube([V(1.15, 0.9, -0.1), V(0.92, 0.02, -0.5)], 0.028, alu, g); return { g, front, back };
}
/** kick scooter, wheels of radius 1 (small wheels, so the scooter is large); front axle at x = 0, back axle at x = -6.6 */
function scooter(parent) {
  const g = new THREE.Group(), wh = []; parent.add(g); const alu = std("#bfc6cb", { metalness: 0.9, roughness: 0.3 }), teal = new THREE.MeshPhysicalMaterial({ color: "#12857c", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 }), pu = new THREE.MeshPhysicalMaterial({ color: "#2b2d31", roughness: 0.5, clearcoat: 0.2 }), grip = std("#22262b", { roughness: 0.95 });
  for (const x of [0, -6.6]) { const w = new THREE.Group(); w.position.set(x, 1, 0); g.add(w); wh.push(w); const ty = mesh(new THREE.LatheGeometry(v2([[0.8, -0.14], [0.88, -0.15], [0.96, -0.1], [1, -0.05], [1, 0.05], [0.96, 0.1], [0.88, 0.15], [0.8, 0.14]]), 96), pu, w); ty.rotation.x = Math.PI / 2; const ri = mesh(new THREE.TorusGeometry(0.76, 0.08, 14, 80), alu, w); ri.scale.z = 1.5; const hb = mesh(cyl(0.2, 0.2, 0.3, 32), alu, w); hb.rotation.x = Math.PI / 2; const bo = mesh(cyl(0.09, 0.09, 0.5, 20), pu, w); bo.rotation.x = Math.PI / 2; for (let k = 0; k < 5; k++) { const a = k * TAU / 5 - TAU / 4, s = mesh(new THREE.BoxGeometry(0.6, 0.17, 0.14), alu, w, Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0); s.rotation.z = a; } }
  const dk = new THREE.Shape(); dk.moveTo(-5.4, 0.62); dk.lineTo(-1.55, 0.62); dk.lineTo(-1.2, 0.85); dk.lineTo(-1.2, 1.0); dk.lineTo(-1.65, 0.86); dk.lineTo(-5.4, 0.86); const dg = new THREE.ExtrudeGeometry(dk, { depth: 1.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 3 }); dg.translate(0, 0, -0.55); mesh(dg, teal, g); mesh(new THREE.BoxGeometry(3.5, 0.02, 0.98), real("clay", "#2f3236", { roughness: 1 }), g, -3.6, 0.9, 0).castShadow = false;
  for (const s of [-1, 1]) { tube([V(-6.6, 1, 0.24 * s), V(-5.2, 0.76, 0.24 * s)], 0.08, teal, g); tube([V(0, 1, 0.24 * s), V(-0.42, 2.45, 0.24 * s)], 0.08, teal, g); } mesh(new THREE.BoxGeometry(0.3, 0.16, 0.62), teal, g, -0.42, 2.45, 0).rotation.z = 0.28; tube([V(-1.35, 0.92, 0), V(-0.62, 2.95, 0)], 0.15, teal, g); tube([V(-0.4, 2.4, 0), V(-0.62, 3.3, 0)], 0.17, teal, g); tube([V(-0.6, 3.2, 0), V(-1.75, 8.2, 0)], 0.11, alu, g); tube([V(-1.75, 8.15, -1.9), V(-1.75, 8.15, 1.9)], 0.1, alu, g); for (const s of [-1, 1]) tube([V(-1.75, 8.15, 1.15 * s), V(-1.75, 8.15, 2.05 * s)], 0.16, grip, g);
  const mg = new THREE.TorusGeometry(1.13, 0.05, 8, 40, 1.5); const m = mesh(mg, teal, g, -6.6, 1, 0); m.scale.z = 5; m.rotation.z = 1.2; return { g, wh };
}
/** tin with a printed label, axis z, radius r, length l */
function tin(parent, r, l, art) {
  const g = new THREE.Group(); parent.add(g); const me = std("#cfd4d8", { metalness: 0.55, roughness: 0.32 }), side = mesh(cyl(r, r, l * 0.94, 80), [new THREE.MeshPhysicalMaterial({ map: art, roughness: 0.4, clearcoat: 0.5 }), me, me], g); side.geometry = new THREE.CylinderGeometry(r, r, l * 0.94, 80, 1, true); side.material = side.material[0]; side.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { const p = [[0.0001, 0], [r * 0.3, 0], [r * 0.32, 0.012], [r * 0.36, 0.012], [r * 0.38, 0], [r * 0.62, 0], [r * 0.64, 0.012], [r * 0.68, 0.012], [r * 0.7, 0], [r * 0.9, 0], [r * 0.92, 0.035], [r * 0.97, 0.04], [r * 0.998, 0.02], [r * 0.998, -0.03]].map((q) => new THREE.Vector2(q[0], q[1])); const e = mesh(new THREE.LatheGeometry(p, 80), me.clone(), g, 0, 0, s * l * 0.47); e.material.side = THREE.DoubleSide; e.rotation.x = s * Math.PI / 2; } return g;
}

const D = 2, TURN = TAU, X0 = -3.6, SIDE = [[-0.3, 2.5, 8.9], [-0.15, 0.72, 0]];
export default {
  id: "m8-8-2", book: "8", sec: "8.2", poster: 0, title: { en: "How far is one turn?", vi: "Bánh xe quay một vòng đi được bao xa?" },
  scenes: [
    { name: "Question", dur: 9, stack: true, vi: "Bánh xe đạp quay đúng một vòng. Xe tiến được bao xa?", caps: [[0.8, 9, "The wheel makes <b>one turn</b>."], [3.4, 9, "How far does it go?"]],
      cam: [[0, [-2.6, 2.3, 9.2], [-0.35, 1.35, 0]], [9, [2.2, 1.9, 6.6], [1.0, 1.0, 0]]] },
    { name: "One turn", dur: 13, stack: true, vi: "Dán băng keo cam quanh lốp đúng một vòng. Bánh lăn đi thì băng trải ra đường: độ dài của nó là chu vi.", caps: [[0.8, 4.2, "Orange tape: <b class='hi'>once round</b> the wheel."], [4.4, 9.6, "Roll exactly <b>one turn</b>…"], [9.8, 13, "The tape is the <b class='hi'>circumference</b>."]], flow: true,
      cam: [[0, [-0.4, 2.1, 3.6], [-3.3, 0.9, 0]], [3.9, [-0.9, 2.2, 4.2], [-3.2, 0.88, 0]], [6.5, SIDE[0], SIDE[1]], [13, [0.2, 2.6, 8.8], [-0.1, 0.72, 0]]] },
    { name: "Diameters", dur: 15, stack: true, flow: true, vi: "Mỗi thanh gỗ dài đúng bằng đường kính. Ba thanh chưa hết băng: còn dư một đoạn ngắn.", caps: [[0.8, 4.0, "This stick is one <b class='lo'>diameter</b> long."], [4.2, 9.8, "How many <b class='lo'>diameters</b> fit?"], [10.0, 15, "<b class='lo'>3 diameters</b> and a <b class='hi'>little more</b>"]],
      cam: [[0, [2.4, 2.0, 6.4], [2.3, 0.95, 0]], [3.4, [2.0, 2.1, 6.8], [2.1, 0.95, 0]], [5.4, [-0.2, 2.9, 8.6], [-0.1, 0.66, 0]], [10, [0.0, 2.9, 8.6], [-0.1, 0.66, 0]], [12.4, [1.0, 2.7, 6.6], [1.1, 0.62, 0]], [15, [1.0, 2.7, 6.5], [1.1, 0.62, 0]]] },
    { name: "Any circle", dur: 13, stack: true, flow: true, vi: "Lon nhỏ hay hộp to đều thế: một vòng luôn bằng khoảng 3.14 lần đường kính. Số này tên là pi, viết π.", caps: [[0.8, 6.8, "Small circle, big circle…"], [7.0, 13, "always <b>3.14</b> diameters"], [9.6, 13, "We call it <b class='hi'>pi: π</b>"]],
      cam: [[0, [-1.6, 3.2, 6.6], [-1.6, 0.4, 0.1]], [2, [-1.4, 3.3, 6.8], [-1.4, 0.4, 0.1]], [6.6, [0.3, 4.1, 7.4], [0.15, 0.1, 0.1]], [13, [0, 4.3, 7.2], [0.1, 0.1, 0.1]]] },
    { name: "Formula", dur: 12, stack: true, vi: "Chu vi = π × đường kính. Bánh này có d = 60 cm, lấy π = 3.14.", caps: [[0.8, 12, "<b class='hi'>C</b> = <b>π</b> × <b class='lo'>d</b>"], [5.0, 12, "C = 3.14 × 60 = <b class='hi'>188.4 cm</b>"]],
      cam: [[0, [0.5, 2.6, 8.7], [-0.1, 0.72, 0]], [12, [-0.6, 2.7, 8.7], [-0.1, 0.72, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Bánh xe trượt có đường kính 20 cm. Lấy π = 3.14, tính độ dài một vòng.", caps: [[0.6, 10, "How far is <b>one turn</b>?"], [2.2, 10, "Use π = 3.14."], [10.5, 14, "C = 3.14 × 20 = <b class='big'>62.8 cm</b>"]],
      cam: [[0, [-4.0, 4.6, 17.5], [-3.0, 3.6, 0]], [3.6, [0.8, 2.3, 9.0], [-1.0, 1.25, 0]], [9.98, [1.2, 2.3, 8.8], [-0.9, 1.25, 0]], [10, [0.2, 2.6, 9.4], [0.1, 0.72, 0]], [14, [0.0, 2.6, 9.2], [0.1, 0.72, 0]]] }
  ],
  async build(S) {
    const { scene, camera: cam } = S, sky = daySky(), room = backdrop((g) => radial(g, 480, 180, 680, [[0, "#efe4d2"], [0.55, "#c9b59a"], [1, "#6f5f4e"]]));
    // the path in the park
    const out = new THREE.Group(); scene.add(out); const road = mesh(new THREE.BoxGeometry(44, 0.1, 5.4), real("m88road", "#85878a", { roughness: 0.95 }), out, 0, -0.05, 0.9); road.castShadow = false; for (const [z, w] of [[-9.95, 16], [6.6, 5.6]]) mesh(new THREE.BoxGeometry(44, 0.1, w), real("m88grass", "#6f9a45", { roughness: 1 }), out, 0, -0.04, z).castShadow = false; for (const z of [-1.88, 3.68]) mesh(new THREE.BoxGeometry(44, 0.16, 0.16), real("m88road", "#c9c6bd", { roughness: 0.95 }), out, 0, -0.03, z);
    [[-9.5, -7, 1.5], [-5.6, -10, 1.7], [-1, -8.6, 1.4], [3.4, -10.5, 1.8], [7.4, -7.6, 1.5], [11, -10, 1.7], [-13, -10, 1.8]].forEach(([x, z, s], i) => tree(out, x, z, s, i + 3));
    const bike = bicycle(out); bike.g.position.set(-2.25, 0, 0); const w = new THREE.Group(); out.add(w); bikeWheel(w); const tape = tapeRoll(out, 1, 0.17); tape.mesh.position.x = X0; tape.mesh.material.emissive.set(ORANGE); tape.mesh.material.emissiveIntensity = 0.06;
    const chalk = [0, TURN].map((x) => { const o = mesh(new THREE.BoxGeometry(0.035, 0.004, 0.9), new THREE.MeshBasicMaterial({ color: "#ffffff" }), out, X0 + x, 0.003, 0.18); o.castShadow = false; return o; });
    // sticks exactly one diameter long
    const cols = ["#2f8fe0", "#7cc4ff", "#2f8fe0"], stick = cols.map((c) => mesh(new THREE.BoxGeometry(D, 0.05, 0.13), real("m88lath", c, { roughness: 0.5, clearcoat: 0.3, emissive: c, emissiveIntensity: 0.12 }), out)), num = ["1", "2", "3"].map((s) => chip(out, s, { h: 0.085, bg: "#1762a8" }));
    const bit = mesh(new THREE.BoxGeometry(TURN - 3 * D, 0.05, 0.13), new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }), out, X0 + (3 * D + TURN) / 2, 0.026, 0.27), bitT = tag("0.14 of a diameter", out, { h: 0.078, bg: "#b34a00" }), dT = chip(out, "d = 60 cm", { bg: "#1762a8" }), CT = chip(out, "C", { bg: "#b34a00" }), dimD = dimLine(out, BLUE, 0.03, true), dimC = dimLine(out, ORANGE, 0.03, true);
    // tins on the kitchen table
    const kit = new THREE.Group(); scene.add(kit); kit.add(bench(26, 9, "#a9764a")); const seq = ["#2f8fe0", "#7cc4ff", "#2f8fe0", "#f26a0c"];
    const art1 = canvasTex(1024, 512, (g) => { g.fillStyle = "#c8271f"; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#f6ead0"; g.fillRect(0, 40, 1024, 22); g.fillRect(0, 450, 1024, 22); for (const x of [256, 768]) { g.fillStyle = "#f6ead0"; g.beginPath(); g.ellipse(x, 256, 190, 130, 0, 0, 7); g.fill(); g.fillStyle = "#c8271f"; for (const [a, b] of [[-60, 10], [10, 30], [60, -10]]) { g.beginPath(); g.arc(x + a, 256 + b, 46, 0, 7); g.fill(); } g.fillStyle = "#3d8a3a"; for (const [a, b] of [[-60, -30], [10, -10], [60, -50]]) { g.beginPath(); g.ellipse(x + a, 256 + b, 26, 9, 0.3, 0, 7); g.fill(); } } });
    const art2 = canvasTex(2048, 256, (g) => { g.fillStyle = "#1d3f73"; g.fillRect(0, 0, 2048, 256); g.strokeStyle = "#e9c46a"; g.lineWidth = 10; g.strokeRect(-20, 22, 2090, 212); for (let k = 0; k < 16; k++) { const x = 64 + k * 128; g.fillStyle = "#c98f4d"; g.beginPath(); g.arc(x, 128, 44, 0, 7); g.fill(); g.fillStyle = "#5a3318"; for (let j = 0; j < 7; j++) { g.beginPath(); g.arc(x + Math.cos(j * 2.4) * 26 * Math.sqrt(j / 6), 128 + Math.sin(j * 2.4) * 26 * Math.sqrt(j / 6), 6, 0, 7); g.fill(); } } });
    const set = [[0.42, 0.95, 1.5, art1, -3.0], [0.84, 0.9, -0.95, art2, -3.1]].map(([r, l, z, art, x]) => { const g = new THREE.Group(); kit.add(g); g.position.set(x, 0, z); const o = tin(g, r, l, art), tp = tapeRoll(g, r, 0.2, seq); return { r, g, o, tp, d: dimLine(g, "#ffffff", 0.018, true), t: chip(g, "3.14 d", { h: 0.085 }), n: [1, 2, 3].map((k) => chip(g, k + "", { h: 0.07, bg: "#1762a8" })) }; });
    // scooter
    const sc = new THREE.Group(); scene.add(sc); const sco = scooter(sc), stp = tapeRoll(sc, 1, 0.2); stp.mesh.material.emissive.set(ORANGE); stp.mesh.material.emissiveIntensity = 0.06; stp.mesh.position.x = -Math.PI; const sd = chip(sc, "d = 20 cm", { bg: "#1762a8" }), sdim = dimLine(sc, BLUE, 0.035, true), sC = chip(sc, "62.8 cm", { bg: "#b34a00" }), sCd = dimLine(sc, ORANGE, 0.03, true);

    const A = V(0, 0, 0), B = V(0, 0, 0), sun = (l, r, b, t, x) => { Object.assign(S.key.shadow.camera, { left: l, right: r, bottom: b, top: t }); S.key.shadow.camera.updateProjectionMatrix(); S.key.position.set(x, 9, 7); };
    sun(-8, 8, -6, 8, 4); S.key.shadow.camera.far = 30; S.key.shadow.camera.updateProjectionMatrix();
    return function frame(k, t) {
      const kin = k === 3, q = k === 5; scene.background = kin ? room : sky; out.visible = !kin; kit.visible = kin; sc.visible = q; S.key.intensity = kin ? 2.2 : 3.0; S.hemi.intensity = kin ? 0.6 : 0.9; S.rim.intensity = 0.8; S.fill.intensity = 0.7; scene.environmentIntensity = 0.7;
      const W = k === 1 || k === 2 || k === 4; bike.g.visible = k === 0; w.visible = tape.mesh.visible = W; chalk[0].visible = W; chalk[1].visible = W && (k > 1 || t > 8.9); stick.forEach((s) => { s.visible = false; }); num.forEach((n) => n.at(cam, A, 0)); bit.visible = false; bitT.g.visible = false; for (const c of [dT, CT, sd, sC]) c.m.visible = false; dimD.g.visible = dimC.g.visible = false;
      if (W) { const a = k === 1 ? TURN * seg(t, 4.6, 9.0) : TURN; w.position.set(X0 + a, 1.006, 0); w.rotation.z = -a; tape.set(a); }
      if (k === 1) { dimC.set(A.set(X0, 0.05, 0.5), B.set(X0 + TURN, 0.05, 0.5), seg(t, 9.6, 10.8)); CT.at(cam, A.set(X0 + TURN / 2, 0.42, 0.5), seg(t, 10.6, 11.2)); }
      if (k === 2) {
        const hx = X0 + TURN; stick.forEach((s, i) => { const t0 = 4.6 + i * 1.55, p = seg(t, t0, t0 + 1.5); s.visible = i ? t > t0 : t > 0.8; const e = i ? 1 : seg(t, 0.8, 1.6); s.scale.x = Math.max(0.01, e); s.position.set(lerp(hx, X0 + D * (i + 0.5), p), lerp(1.006, 0.026, p) + 0.5 * Math.sin(Math.PI * p) * (i ? 1 : 1), lerp(0.27, 0.27, p)); num[i].at(cam, A.set(X0 + D * (i + 0.5), 0.36, 0.3), seg(t, t0 + 1.4, t0 + 1.8)); });
        dT.at(cam, A.set(hx, 1.42, 0.3), seg(t, 1.6, 2.2) * (1 - seg(t, 4.0, 4.5))); bit.visible = t > 9.8 && Math.sin((t - 9.8) * 5) > -0.6 || t > 12; bitT.show(cam, seg(t, 11.2, 12.0), A.set(X0 + 6.14, 0.06, 0.32), B.set(1.5, 0.0, 1.5));
      }
      if (k === 4) { dimC.set(A.set(X0, 0.05, 0.5), B.set(X0 + TURN, 0.05, 0.5), seg(t, 0.6, 1.8)); CT.at(cam, A.set(X0 + TURN / 2, 0.42, 0.5), seg(t, 1.6, 2.2)); dimD.set(A.set(X0 + TURN - 1, 1.006, 0.25), B.set(X0 + TURN + 1, 1.006, 0.25), seg(t, 2.4, 3.2)); dT.at(cam, A.set(X0 + TURN, 1.42, 0.3), seg(t, 3.0, 3.6)); }
      if (kin) set.forEach((o) => { const a = TAU * seg(t, 2.0, 5.8) + (o.r < 0.5 ? 0.8 : 1.15) / o.r * seg(t, 5.8, 7.4); o.o.position.set(a * o.r, o.r + 0.006, 0); o.o.rotation.z = -a; o.tp.set(Math.min(a, TAU)); o.n.forEach((n, i) => n.at(cam, A.set((2 * i + 1) * o.r, 0.02, 0.36), seg(t, 7.0 + i * 0.4, 7.4 + i * 0.4))); o.d.set(A.set(0, 0.03, 0.3), B.set(TAU * o.r, 0.03, 0.3), 0); o.t.at(cam, A.set(Math.PI * o.r, 0.55, 0), 0); });
      if (q) { const a = t < 10 ? 0 : TAU * seg(t, 10.3, 12.4), x = t < 10 ? 0 : -Math.PI + a; sco.g.position.x = x; sco.wh.forEach((m) => { m.rotation.z = -a; }); stp.mesh.visible = t >= 10; stp.set(a); sdim.set(A.set(-1, 1, 0.4), B.set(1, 1, 0.4), t < 10 ? seg(t, 2.6, 3.4) : 0); sd.at(cam, A.set(1.9, 1.75, 0.4), t < 10 ? seg(t, 3.0, 3.6) : 0); sCd.set(A.set(-Math.PI, 0.05, 0.55), B.set(Math.PI, 0.05, 0.55), seg(t, 12.3, 13.0)); sC.at(cam, A.set(0, 0.5, 0.6), seg(t, 12.7, 13.2)); }
    };
  }
};

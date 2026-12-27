// Film "Same species or not?" - Science 7, topic 4.3 What is a species? Koi carp and goldfish in a garden pond.
import { THREE, V, clamp, lerp, seg, rng, real, mesh, sphere, cyl, std, backdrop, arrow, showArrow, bench, LOOKS } from "./core.js";
import { cc, twin, grid, lineOn, fish, lakeBed } from "./s8-4-4.js";
import { tag } from "./s8-1-1.js";
import { apple } from "./s8-7-4.js";

// The vertex colour carries the pattern: r = which pattern, g = share of red, b = share of black. The material colour is the ground colour.
LOOKS.s743Koi = `vec2 g = q.xy * vec2(25., 29.); g.x += .5 * mod(floor(g.y), 2.); vec2 f = vec2(fract(g.x), fract(g.y)); float e = smoothstep(.40, .62, length((f - vec2(.62, .5)) * vec2(.9, 1.))) * (1. - smoothstep(.62, .74, q.x)); float P[2];
  for (int i = 0; i < 2; i++) P[i] = fbm(q * vec3(1.9, 1.7, 2.2) + vColor.r * 43. + float(i) * 17.);
  float up = smoothstep(-.16, .10, q.y); vec3 c0 = diffuse * mix(vec3(.92, .86, .80), vec3(1.), up);
  float r1 = smoothstep(-.012, .012, P[0] - mix(.75, .22, vColor.g) - .16 * (1. - up)), k1 = smoothstep(-.012, .012, P[1] - mix(.80, .30, vColor.b) - .12 * (1. - up));
  c0 = mix(c0, vec3(.80, .115, .02), r1 * step(.01, vColor.g)); c0 = mix(c0, vec3(.018, .02, .028), k1 * step(.01, vColor.b)); diffuseColor.rgb = c0; hgt = .0035 * (1. - e); tint = vec3(.90 + .2 * P[0]) * (1. - .20 * e);`;
LOOKS.s743Rock = `float n = fbm(q * 2.6); hgt = .06 * n; float gr = smoothstep(.45, .62, n) * smoothstep(-.2, .3, q.y); tint = mix(vec3(.55 + .8 * n), vec3(.45, .62, .25), gr * .7);`;
LOOKS.s743Apple = `float a = atan(q.z, q.x), s = vn(vec3(a * 8., q.y * 2., 3.)), d = vn(q * 40.); hgt = .001 * d; tint = mix(vec3(.80 + .3 * s, .82 + .28 * s, .8), vec3(1.15, 1.25, .9), smoothstep(.12, .34, q.y) * .6) + vec3(.22) * smoothstep(.82, .88, d);`;

const whiskers = (g, m, s1, x, y, z, k = 1) => { for (const s of [-1, 1]) for (const [dx, l] of [[0, 1], [-0.07, 0.6]]) { const o = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x + dx, y, s * z], [x + dx + 0.045 * k, y - 0.035 * k, s * (z + 0.03 * k)], [x + dx + 0.045 * k, y - 0.1 * l * k, s * (z + 0.055 * k)], [x + dx + 0.005, y - 0.15 * l * k, s * (z + 0.06 * k)]].map((p) => V(...p))), 16, 0.0105 * k, 7), m, g); o.castShadow = false; } };
/** koi carp, 2.7 long, looks to +x. o: seed, red, black (0..1), base colour, fin colours */
export function koi({ seed = 0.3, red = 0, black = 0, base = "#f6f1e6", fin = "#e9ddc8", tip = "#fbf6ec", lo, barb = 1 } = {}) {
  const c = new THREE.Color(seed, red, black), g = fish({ look: "s743Koi", n: lo ? 44 : 96, lo, rough: 0.26, iris: "#6d5426", col: () => c,
    P: [[-1.0, 0.02, 0.03, 0.1], [-0.72, 0.02, 0.07, 0.125], [-0.35, 0.02, 0.145, 0.2], [0.05, 0.03, 0.21, 0.265], [0.42, 0.03, 0.235, 0.28], [0.72, 0.01, 0.215, 0.24], [0.95, -0.02, 0.17, 0.18], [1.12, -0.05, 0.115, 0.115], [1.21, -0.065, 0.055, 0.05]],
    eye: [0.95, 0.03, 0.155, 0.036], mouth: [[0.985, -0.35], [0.955, -0.6], [0.93, -0.8]], gill: [[0.75, 1.0], [0.705, 0.45], [0.7, -0.1], [0.735, -0.9]],
    fins(F) {
      const o = { color: fin, edge: tip, op: 0.88 }; F([[0.3, 0.3], [0, 0.285], [-0.36, 0.205]], [[0.17, 0.55], [-0.12, 0.46], [-0.52, 0.31]], { ...o, rays: 17 }); F([[-0.98, 0.11], [-1.0, 0.02], [-0.98, -0.07]], [[-1.52, 0.44], [-1.2, 0.02], [-1.5, -0.38]], { ...o, rays: 19 }); F([[-0.42, -0.155], [-0.6, -0.12]], [[-0.55, -0.42], [-0.76, -0.2]], { ...o, rays: 7 });
      for (const s of [-1, 1]) { F([[0.68, -0.13, s * 0.2], [0.58, -0.19, s * 0.18]], [[0.36, -0.22, s * 0.62], [0.16, -0.3, s * 0.4]], { ...o, rays: 11 }); F([[0.12, -0.22, s * 0.1], [0.0, -0.215, s * 0.1]], [[-0.02, -0.42, s * 0.27], [-0.2, -0.35, s * 0.2]], { ...o, rays: 7 }); }
    } });
  g.userData.body.material.color.set(base); if (barb) whiskers(g, std(cc(base).lerp(cc("#c98a5a"), 0.35), { roughness: 0.4 }), 1, 1.135, -0.1, 0.085, barb); return g;
}
/** common goldfish, 2.3 long, looks to +x: a deeper body, a big eye, no barbels */
export function goldfish({ base = "#f07a12", fin = "#f08a24", lo } = {}) {
  const c = new THREE.Color(0.4, 0, 0), g = fish({ look: "s743Koi", n: lo ? 40 : 90, lo, rough: 0.2, sheen: 0.15, iris: "#c98a2a", col: () => c,
    P: [[-0.85, 0.02, 0.025, 0.09], [-0.6, 0.02, 0.07, 0.13], [-0.25, 0.02, 0.165, 0.29], [0.12, 0.02, 0.225, 0.385], [0.42, 0.01, 0.22, 0.355], [0.66, -0.01, 0.18, 0.25], [0.84, -0.03, 0.115, 0.14], [0.94, -0.04, 0.05, 0.05]],
    eye: [0.7, 0.04, 0.158, 0.056], mouth: [[0.985, 0.0], [0.955, -0.3], [0.935, -0.5]], gill: [[0.7, 1.0], [0.66, 0.45], [0.655, -0.1], [0.69, -0.9]],
    fins(F) {
      const o = { color: fin, edge: "#ffc27a", op: 0.85 }; F([[0.2, 0.395], [-0.1, 0.35], [-0.38, 0.23]], [[0.06, 0.72], [-0.24, 0.6], [-0.55, 0.36]], { ...o, rays: 15 }); F([[-0.83, 0.1], [-0.85, 0.02], [-0.83, -0.06]], [[-1.42, 0.5], [-1.08, 0.02], [-1.4, -0.44]], { ...o, rays: 19 }); F([[-0.35, -0.23], [-0.52, -0.15]], [[-0.48, -0.5], [-0.7, -0.24]], { ...o, rays: 7 });
      for (const s of [-1, 1]) { F([[0.5, -0.17, s * 0.18], [0.42, -0.24, s * 0.16]], [[0.26, -0.28, s * 0.46], [0.12, -0.36, s * 0.3]], { ...o, rays: 9 }); F([[0.08, -0.33, s * 0.08], [-0.04, -0.32, s * 0.08]], [[-0.06, -0.58, s * 0.2], [-0.2, -0.46, s * 0.14]], { ...o, rays: 7 }); }
    } });
  g.userData.body.material.color.set(base); return g;
}
/** fantail goldfish: an egg-shaped body and a long double tail */
export function fantail({ base = "#f4ede2", red = 0.62, seed = 0.15, lo } = {}) {
  const c = new THREE.Color(seed, red, 0), g = fish({ look: "s743Koi", n: lo ? 40 : 90, lo, rough: 0.2, sheen: 0.1, iris: "#a8752a", col: () => c,
    P: [[-0.6, 0.14, 0.05, 0.09], [-0.42, 0.1, 0.16, 0.2], [-0.15, 0.03, 0.31, 0.4], [0.15, 0.0, 0.35, 0.45], [0.42, 0.0, 0.29, 0.37], [0.62, -0.01, 0.2, 0.24], [0.76, -0.03, 0.11, 0.12], [0.82, -0.035, 0.05, 0.045]],
    eye: [0.6, 0.05, 0.195, 0.066], mouth: [[0.985, 0.0], [0.955, -0.3], [0.935, -0.5]], gill: [[0.72, 1.0], [0.68, 0.45], [0.675, -0.1], [0.71, -0.9]],
    fins(F) {
      const o = { color: "#f3dcc0", edge: "#fffaf0", op: 0.8 }; F([[0.15, 0.44], [-0.1, 0.4], [-0.34, 0.27]], [[-0.1, 1.02], [-0.42, 0.86], [-0.66, 0.48]], { ...o, rays: 15 });
      for (const s of [-1, 1]) { F([[-0.56, 0.2, s * 0.03], [-0.6, 0.14, s * 0.05], [-0.56, 0.08, s * 0.03]], [[-1.35, 0.42, s * 0.3], [-1.35, -0.18, s * 0.55], [-1.0, -0.72, s * 0.42]], { ...o, rays: 21 }); F([[0.42, -0.2, s * 0.24], [0.34, -0.28, s * 0.22]], [[0.2, -0.36, s * 0.52], [0.05, -0.42, s * 0.36]], { ...o, rays: 9 }); F([[0.05, -0.4, s * 0.1], [-0.08, -0.38, s * 0.1]], [[-0.12, -0.78, s * 0.24], [-0.3, -0.62, s * 0.2]], { ...o, rays: 7 }); }
    } });
  g.userData.body.material.color.set(base); return g;
}

const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), E = new THREE.Euler();
/** the garden pond seen from above; water at y = 0 */
function garden(scene, S) {
  const g = new THREE.Group(), R = rng(21); scene.add(g);
  const bed = mesh(new THREE.PlaneGeometry(24, 18, 1, 1), real("s743Rock", "#4d5a45", { roughness: 1 }), g, 0, -1.35, -1); bed.rotation.x = -Math.PI / 2;
  const rock = sphere(1, 36, 26), p = rock.attributes.position; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.16 * Math.sin(v.x * 2.7 + 1) * Math.cos(v.y * 2.3) + 0.1 * Math.sin(v.z * 4.1 + v.x * 2); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } rock.computeVertexNormals();
  const N = 34, I = new THREE.InstancedMesh(rock, real("s743Rock", "#8f9092", { roughness: 0.85 }), N); I.castShadow = I.receiveShadow = true; I.frustumCulled = false;
  for (let i = 0; i < N; i++) { const a = -0.35 + i / (N - 1) * 3.85, x = -5.6 * Math.cos(a), z = -3.6 * Math.sin(a) - 0.2, r = 0.62 + R() * 0.5; M4.compose(V(x + (R() - 0.5) * 0.5, -0.1 + R() * 0.15, z), QT.setFromEuler(E.set(R() * 0.5, R() * 6, R() * 0.5)), V(r * 1.15, r * 0.75, r)); I.setMatrixAt(i, M4); } g.add(I);
  const n = S.hq ? 2600 : 1300, G = new THREE.InstancedMesh(new THREE.ConeGeometry(0.022, 1, 3, 1, true).translate(0, 0.5, 0), std("#ffffff", { side: THREE.DoubleSide }), n); G.receiveShadow = true; G.frustumCulled = false; for (let i = 0; i < n; i++) { const a = R() * 3.5 - 0.2, r = 1 + 0.1 + R() * 0.5; M4.compose(V(-6.2 * Math.cos(a) * r, 0, -4.2 * Math.sin(a) * r - 0.2), QT.setFromEuler(E.set((R() - 0.5) * 0.6, R() * 6, (R() - 0.5) * 0.6)), V(1, 0.4 + R() * 0.7, 1)); G.setMatrixAt(i, M4); G.setColorAt(i, cc(["#6f9a35", "#87ad46", "#547d2b"][i % 3])); } g.add(G);
  const lawn = mesh(new THREE.RingGeometry(1, 3, 60, 1), std("#5d7f35", { roughness: 1 }), g, 0, -0.05, -0.2); lawn.rotation.x = -Math.PI / 2; lawn.scale.set(7, 5.2, 1);
  const pad = grid(56, 6, (u, v) => { const a = 0.14 + u * 6.0032; return [Math.cos(a) * v, 0.05 * Math.pow(v, 7) + 0.014 * Math.sin(a * 5) * v, Math.sin(a) * v]; }, (u, v) => cc("#477f2f").lerp(cc("#9cc25c"), 0.6 * Math.pow(Math.abs(Math.sin(u * 31.4)), 14) + 0.18 * v)), pm = new THREE.MeshPhysicalMaterial({ color: "#ffffff", vertexColors: true, side: THREE.DoubleSide, roughness: 0.35, clearcoat: 0.5 });
  [[-3.3, -1.6, 0.62], [-2.5, -2.4, 0.5], [-4.0, -0.7, 0.48], [3.4, -1.9, 0.6], [4.1, -1.0, 0.5], [2.6, -2.6, 0.42]].forEach(([x, z, r], i) => { const q = mesh(pad, pm, g, x, 0.02, z); q.scale.set(r, 1, r); q.rotation.y = i * 1.9; });
  const petal = grid(12, 8, (u, v) => { const x = v * 2 - 1, w = 0.115 * Math.pow(Math.sin(Math.PI * clamp(0.1 + 0.88 * u)), 0.8); return [x * w, 0.32 * Math.sin(u * 1.2) + 0.5 * x * x * w, 0.36 * u]; }, (u, v) => cc("#f7a9c4").lerp(cc("#fff2f6"), 1 - u * 0.8)), wm = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, sheen: 0.4 });
  for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) { const q = mesh(petal, wm, g, 3.0, 0.06 + l * 0.02, -1.35); q.rotation.set(-0.38 * l, i * 0.698 + l * 0.35, 0, "YXZ"); q.scale.setScalar(1.1 - l * 0.18); } mesh(sphere(0.08, 16, 12), std("#f0b92c"), g, 3.0, 0.17, -1.35);
  const w = g.userData.water = mesh(new THREE.CircleGeometry(1, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 } }, vertexShader: "varying vec3 w, e; void main() { vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; e = cameraPosition - w; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: `uniform float uT; varying vec3 w, e; void main() { vec2 d = vec2(0.); float a = .3, f = 1.7, k = .05; for (int i = 0; i < 6; i++) { vec2 r = vec2(cos(a), sin(a)); d += r * k * cos(dot(w.xz, r) * f + uT * (.7 + .2 * float(i)) + a * 5.); a += 1.9; f *= 1.5; k *= .86; } vec3 n = normalize(vec3(-d.x, 1., -d.y)), v = normalize(e); float fr = .04 + .96 * pow(1. - max(dot(n, v), 0.), 4.); vec3 r = reflect(-v, n); float sky = smoothstep(-.7, .9, r.x + r.z * .3 + .5 * sin(r.x * 7.)); vec3 c = mix(vec3(.30, .52, .50), vec3(.86, .95, 1.), sky); float sp = pow(max(dot(r, normalize(vec3(.35, .8, -.55))), 0.), 520.) * .7;
      gl_FragColor = vec4(c + sp, clamp(.10 + fr * 1.1 + sp, 0., .92)); }` }), g, 0, 0, -0.2); w.rotation.x = -Math.PI / 2; w.scale.set(7.4, 5.4, 1); w.castShadow = w.receiveShadow = false; w.renderOrder = 4; return g;
}
/** wooden bowl of apples on a kitchen table */
function kitchen(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(14, 7, "#a9794c"));
  mesh(new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, 0.02], [0.5, 0.02], [0.62, 0.08], [1.1, 0.4], [1.36, 0.82], [1.3, 0.85], [1.02, 0.46], [0.5, 0.17], [0.001, 0.14]].map((p) => new THREE.Vector2(...p))).getPoints(70), 80), real("wood", "#7c4a2a", { roughness: 0.45, clearcoat: 0.3 }), g);
  const mk = (c) => { const a = apple(g); a.children[0].material = real("s743Apple", c, { roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.2 }); return a; }, col = { r: "#b51a1f", g: "#7fae2c", y: "#e2b93a" };
  [["r", -0.62, 0.62, 0.3], ["g", 0.1, 0.62, 0.62], ["y", 0.72, 0.64, 0.12], ["g", -0.42, 0.62, -0.5], ["r", 0.34, 0.62, -0.55], ["y", -0.1, 0.56, 0.0], ["r", 0.42, 1.1, 0.26], ["y", -0.32, 1.1, 0.28], ["g", 0.02, 1.13, -0.3], ["g", 1.95, 0.31, 0.7], ["r", -1.95, 0.31, 0.75]].forEach(([c, x, y, z], i) => { const a = mk(col[c]); a.position.set(x, y, z); a.rotation.set(0.3 * Math.sin(i * 2.1) + 0.15, i * 1.3, 0.35 * Math.cos(i * 1.7)); });
  return g;
}
const swimT = (f, time, sp, b, ph = 0) => { f.userData.u.T.value = time * sp + ph; f.userData.u.B.value = b; };

const FAM = [[0, 0.15, 10.4], [0, 0.0, 0]], FAM2 = [[0, 0.1, 9.7], [0, -0.05, 0]];
export default {
  id: "s7-4-3", book: "s7", sec: "4.3", poster: 1, title: { en: "Same species or not?", vi: "Cùng loài hay khác loài?" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "These two koi look very different. Do they belong to the same species?", vi: "Ao cá Koi trong vườn. Con trắng và con cam trông rất khác nhau. Chúng có cùng một loài (species) không?", caps: [[0.8, 9, "White koi. Orange koi."], [3.6, 9, "The same <b>species</b>?"]], cam: [[0, [-1.6, 6.6, 7.2], [0, -0.3, -0.5]], [9, [0.6, 5.2, 5.9], [0, -0.3, 0.0]]] },
    { name: "Variation", dur: 11, stack: true, en: "All six fish are koi, but no two are exactly alike. We call these differences variation.", vi: "Sáu con đều là cá Koi nhưng không con nào giống hệt con nào. Sự khác nhau đó gọi là biến dị (variation).", caps: [[0.8, 11, "All koi, but none are <b>identical</b>."], [5.4, 11, "This is <b class='hi'>variation</b>."]], cam: [[0, [-1.8, 0.5, 8.6], [-0.4, 0.05, 0]], [11, [1.4, 0.3, 8.0], [0.2, 0.05, 0]]] },
    { name: "Offspring", dur: 16, stack: true, flow: true, en: "Scientists check whether the fish can reproduce together. Their offspring grow up and have young of their own, so they are fertile. The koi are one species.", vi: "Nhà khoa học xem chúng có sinh sản với nhau được không. Đàn con lớn lên lại sinh con được: chúng hữu thụ (fertile).", caps: [[0.8, 6.2, "They can <b>reproduce</b> together."], [6.4, 16, "Their <b>offspring</b> are <b class='lo'>fertile</b>."], [11.4, 16, "So: one <b>species</b>!"]], cam: [[0, [0, 0.9, 7.4], [0, 0.75, 0]], [3.4, [0, 0.9, 7.4], [0, 0.75, 0]], [6.6, ...FAM], [16, ...FAM2]] },
    { name: "Look-alikes", dur: 18, stack: true, flow: true, en: "Koi have barbels, which look like whiskers. Goldfish have none. Very rarely they reproduce together, but the offspring are almost always infertile. So they are two species.", vi: "Cá chép Koi có râu, cá vàng không có râu: hai loài khác nhau. Rất hiếm khi chúng sinh con với nhau; con lai gần như luôn bất thụ (infertile).", caps: [[0.8, 8.4, "Koi have <b>barbels</b>."], [3.8, 8.4, "Goldfish have none."], [8.8, 18, "Very rarely, they reproduce."], [12.8, 18, "Offspring <b class='hi'>infertile</b>: two <b>species</b>."]], cam: [[0, [0, 0.35, 5.4], [0, 0.05, 0]], [2.4, [-0.35, 0.05, 4.2], [-0.2, 0.04, 0]], [8.4, [0.35, 0.05, 4.2], [0.15, 0.04, 0]], [8.41, ...FAM], [18, ...FAM2]] },
    { name: "Apples", dur: 7, en: "Apples can be red, green or yellow. This is only variation.", vi: "Táo đỏ, táo xanh, táo vàng cũng cùng một loài: chỉ là biến dị.", caps: [[0.7, 7, "Red, green, yellow apples: one <b>species</b> too."]], cam: [[0, [-1.5, 3.2, 5.6], [0, 0.42, 0]], [7, [0.7, 2.7, 5.0], [0, 0.42, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "These goldfish look very different, but their offspring are fertile. Are they the same species?", ans: "Yes! They are both goldfish.", vi: "Cá vàng thường và cá vàng đuôi quạt trông rất khác nhau, nhưng con của chúng lại sinh con được. Chúng có cùng loài không?", caps: [[0.6, 10, "Their <b>offspring</b> are <b>fertile</b>."], [2.6, 10, "The same species?"], [10.5, 14, "<b class='big'>Yes!</b>"], [11.2, 14, "Both are goldfish."]], cam: [[0, ...FAM], [10, ...FAM2], [14, [0, 0.8, 7.6], [0, 0.65, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.fog = new THREE.Fog("#2c7078", 9, 24);
    const gd = garden(scene, S), kt = kitchen(scene), uw = new THREE.Group(); scene.add(uw); lakeBed(uw, S, -2.7);
    const white = koi({ seed: 0.11 }), orange = koi({ base: "#e8640e", fin: "#e8782a", tip: "#ffbe86" }), kohaku = koi({ seed: 0.37, red: 0.5 }), sanke = koi({ seed: 0.71, red: 0.42, black: 0.3 }), yel = koi({ base: "#e6b030", fin: "#e8c25c", tip: "#fff0c0", seed: 0.2 }), showa = koi({ seed: 0.53, red: 0.36, black: 0.62 }), gold = goldfish(), fan = fantail();
    const kids = [koi({ seed: 0.24, red: 0.46, lo: 1 }), koi({ seed: 0.86, red: 0.6, lo: 1 }), koi({ seed: 0.47, red: 0.38, lo: 1 })], hyb = [0, 1, 2].map((i) => koi({ base: ["#c9731f", "#b8641c", "#d07c2a"][i], fin: "#c98438", tip: "#eec18a", lo: 1, barb: 0.45 })), qk = [goldfish({ lo: 1 }), fantail({ lo: 1, seed: 0.3, red: 0.55 }), goldfish({ lo: 1, base: "#f6c9a0" })];
    const share = (a) => { const o = twin(a); o.userData = { u: a.userData.u }; return o; }, gk = [0, 1, 2, 3, 4, 5].map((i) => share(kids[i % 3])), gq = [0, 1, 2, 3, 4, 5].map((i) => share(qk[(i + 1) % 3]));
    const all = [white, orange, kohaku, sanke, yel, showa, gold, fan, ...kids, ...hyb, ...qk, ...gk, ...gq]; all.forEach((f) => scene.add(f));
    const ar = [arrow(V(-1.05, 0.98, 0), V(-0.42, 0.42, 0)), arrow(V(1.05, 0.98, 0), V(0.42, 0.42, 0)), arrow(V(0, -0.5, 0), V(0, -1.05, 0))]; ar.forEach((a) => { scene.add(a); });
    const X = new THREE.Group(); scene.add(X); for (const s of [-1, 1]) { const b = mesh(new THREE.CapsuleGeometry(0.065, 0.62, 6, 14), std("#ff5a3c", { emissive: "#ff3a1c", emissiveIntensity: 0.45 }), X); b.rotation.z = s * 0.785; b.castShadow = false; } X.position.set(0, -1.38, 0.1);
    const tk = tag("koi", scene, { h: 0.075 }), tg = tag("goldfish", scene, { h: 0.075 }), tk2 = tag("koi", scene, { h: 0.06 }), tg2 = tag("goldfish", scene, { h: 0.06 }), tf = tag("fantail", scene, { h: 0.06 });
    const deep = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8ed0c8"); l.addColorStop(0.35, "#3f8d92"); l.addColorStop(1, "#143f49"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const q = rng(5); for (let i = 0; i < 11; i++) { const x = q() * 960; c.fillStyle = `rgba(215,255,245,${0.06 + q() * 0.1})`; c.beginPath(); c.moveTo(x, -20); c.lineTo(x + 26 + q() * 50, -20); c.lineTo(x - 60 + q() * 60, 480); c.lineTo(x - 130, 480); c.fill(); } });
    const lawnBg = backdrop((c) => { c.fillStyle = "#6d8f3e"; c.fillRect(0, 0, 960, 540); }), room = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#efe3cf"); l.addColorStop(1, "#c9ad88"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(18px)"; c.fillStyle = "#f8fbff"; c.fillRect(120, -20, 250, 260); c.fillStyle = "#93b38a"; c.fillRect(140, 150, 210, 80); c.fillStyle = "#8a6a4c"; c.fillRect(560, 60, 320, 26); c.fillStyle = "#b8503c"; c.fillRect(600, -10, 60, 70); c.fillStyle = "#4f7d86"; c.fillRect(700, 0, 80, 60); });
    const put = (f, x, y, z, s, ry = 0, rz = 0) => { f.visible = true; f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(0, ry, rz); };
    return function frame(k, t, time) {
      const uwOn = k === 1 || k === 2 || k === 3 || k === 5; gd.visible = k === 0; kt.visible = k === 4; uw.visible = uwOn; scene.background = k === 0 ? lawnBg : k === 4 ? room : deep; scene.fog.near = uwOn ? 9 : 60; scene.fog.far = uwOn ? 22 : 90;
      all.forEach((f, i) => { f.visible = false; if (f.userData.body) swimT(f, time, i > 7 ? 5 : 3.1, uwOn ? 0.075 : 0.12, i * 1.7); }); [tk, tg, tk2, tg2, tf].forEach((q) => { q.g.visible = false; }); ar.forEach((a) => showArrow(a, 0)); X.visible = false;
      S.key.intensity = k === 0 ? 3.0 : uwOn ? 2.9 : 2.4; S.key.position.set(k === 0 ? -3 : 3, 9, uwOn ? 7 : 6); S.hemi.intensity = uwOn ? 1.0 : 0.6; S.rim.intensity = uwOn ? 1.6 : 1.2; S.fill.intensity = uwOn ? 1.0 : 0.6; scene.environmentIntensity = uwOn ? 0.75 : 0.6;
      const bob = (i) => 0.05 * Math.sin(time * 0.8 + i * 1.9);
      if (k === 0) {
        gd.userData.water.material.uniforms.uT.value = time;
        put(white, lerp(-2.0, -0.35, t / 9), -0.32, 0.75, 0.9, 0.12); put(orange, lerp(2.1, 0.5, t / 9), -0.36, -0.75, 0.9, Math.PI + 0.16);
      } else if (k === 1) {
        put(kohaku, -1.95 + 0.05 * t, 1.12 + bob(1), -0.5, 0.92, 0.12, 0.03); put(sanke, 1.5 - 0.04 * t, 0.98 + bob(2), 0.1, 0.92, Math.PI + 0.18, 0.02); put(orange, -2.25 + 0.05 * t, -0.42 + bob(3), 0.35, 0.92, -0.12); put(showa, 1.85 - 0.05 * t, -0.55 + bob(4), 0.5, 0.95, Math.PI - 0.1, -0.02); put(white, -0.4 + 0.03 * t, 0.28 + bob(5), -1.7, 0.95, 0.1); put(yel, 3.4 - 0.05 * t, 0.35 + bob(6), -2.4, 0.9, Math.PI + 0.1);
      } else if (k === 4) { /* apples only */ } else {
        const q3 = k === 3, tt = q3 ? t - 8.4 : t;
        if (q3 && t < 8.4) {
          put(orange, -1.62, 0.02 + bob(1) * 0.4, 0, 1.15, 0.22); put(gold, 1.5, 0.02 + bob(2) * 0.4, 0.05, 1.15, Math.PI - 0.24); tk.show(S.camera, seg(t, 1.8, 2.6), V(-0.29, -0.24, 0.14), V(-0.1, 0.68, 0.1)); tg.show(S.camera, seg(t, 3.8, 4.6), V(0.95, 0.3, 0.2), V(0.66, 0.92, 0.1)); return;
        }
        const quiz = k === 5, A = q3 ? orange : quiz ? gold : white, B = q3 ? gold : quiz ? fan : orange, K = q3 ? hyb : quiz ? qk : kids, G = quiz ? gq : gk, s1 = quiz ? 0.27 : 0.25;
        put(A, -2.35 + (quiz ? 0.1 : 0), 1.12 + bob(1), 0, quiz ? 0.92 : 0.86, 0.1); put(B, 2.35 - (quiz ? 0.1 : 0), 1.12 + bob(2), 0, q3 || quiz ? 0.92 : 0.86, Math.PI - 0.1);
        const a0 = quiz ? -3 : q3 ? 1.2 : 3.4, come = quiz ? 1 : seg(tt, a0 + 0.4, a0 + 3), a1 = showArrow; a1(ar[0], quiz ? 1 : seg(tt, a0, a0 + 1)); a1(ar[1], quiz ? 1 : seg(tt, a0, a0 + 1));
        if (come > 0.001) K.forEach((f, i) => { const u = i - 1; put(f, u * (q3 ? 1.55 : 1.5) + (1 - come) * (u || 0.4) * 2.2, -0.06 - 0.06 * Math.abs(u) + bob(i + 3), -5.5 * (1 - come), quiz ? 0.56 : 0.54, u * 0.0 + 0.08 + (1 - come) * 0.7); });
        if (q3) { a1(ar[2], seg(tt, 4.6, 5.6)); X.visible = tt > 5.6; X.scale.setScalar(Math.max(0.01, seg(tt, 5.6, 6.3))); tk2.show(S.camera, seg(tt, 0.3, 1), V(-1.9, 1.32, 0.1), V(-1.5, 1.95, 0)); tg2.show(S.camera, seg(tt, 0.3, 1), V(1.9, 1.4, 0.1), V(1.3, 1.95, 0)); }
        else { const g0 = quiz ? 0.8 : 8, c2 = quiz ? 1 : seg(tt, g0 + 0.5, g0 + 3); a1(ar[2], quiz ? 1 : seg(tt, g0, g0 + 1)); if (c2 > 0.001) G.forEach((f, i) => { const u = i - 2.5; put(f, u * 0.78 + (1 - c2) * u * 1.6, -1.42 - 0.03 * Math.abs(u) + 0.6 * bob(i), -5 * (1 - c2) + 0.1, s1, 0.1 + (1 - c2) * 0.8); }); }
        if (quiz) tf.show(S.camera, seg(t, 0.4, 1.2), V(1.95, 1.5, 0.1), V(0.95, 1.95, 0));
      }
    };
  }
};

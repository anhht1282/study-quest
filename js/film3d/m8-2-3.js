// Film "One bed, two parts" - Mathematics 8, topic 2.3 Expanding brackets. Every bed is built from x (here 2 units): the areas in the formula are the areas on screen.
import { THREE, V, lerp, seg, rng, real, LOOKS, mesh, sphere, bench } from "./core.js";
import { tex, dim, slab, show, room } from "./m7-1-6.js";

LOOKS.m823Grass = `float n = fbm(q * 1.7), f = vn(q * 34.); hgt = .02 * f; tint = mix(vec3(.62, .70, .50), vec3(1.15, 1.12, .9), n * 1.1) * (.7 + .5 * f);`;
LOOKS.m823Soil = `float n = fbm(q * 5.), f = vn(q * 40.); hgt = .035 * n + .006 * f; tint = vec3(.55 + .8 * n) * (.8 + .35 * f);`;
LOOKS.m823Leaf = `float n = vn(q * 9.); hgt = .004 * vn(q * 45.); tint = vec3(.82 + .3 * n);`;
LOOKS.m823Berry = `vec2 c = cells(q * 26.); float s = 1. - smoothstep(.10, .22, c.x); hgt = -.006 * s; tint = mix(vec3(1.), vec3(1.25, 6., 2.2), s * .8);`;
LOOKS.m823Cake = `vec2 c = cells(q * 9.); float n = vn(q * 34.), h = smoothstep(.05, .30, c.x), k = smoothstep(.055, .045, abs(abs(q.y + .02) - .17)); hgt = (1. - k) * (.022 * h + .005 * n); tint = mix(mix(vec3(.72, .56, .38), vec3(1.05), h) * (.88 + .16 * n), vec3(1.2, 1.35, 1.75), k);`;

const F = "px 'Segoe UI', system-ui, -apple-system, sans-serif", em = (s) => s.replace(/[a-z]²?/g, "<em>$&</em>");
/** maths label: letters are italic, except those in {braces} (units) */
export function mtag(s, col = "#17222d", h = 0.6, bg = "rgba(255,253,245,.97)") {
  const H = 160, px = 104, parts = []; let up = false; for (const c of s) { if (c === "{" || c === "}") up = c === "{"; else parts.push([c, !up && /[a-z]/.test(c)]); }
  const font = (it) => (it ? "italic " : "") + "800 " + px + F, m = document.createElement("canvas").getContext("2d"), w = parts.map(([c, it]) => { m.font = font(it); return m.measureText(c).width; }), W = Math.round(Math.max(H, w.reduce((a, b) => a + b, 0) + 80));
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(W, H, (g) => { g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, W - 12, H - 12, 56); g.fill(); g.fillStyle = col; g.textBaseline = "middle"; let x = (W - w.reduce((a, b) => a + b, 0)) / 2; parts.forEach(([c, it], i) => { g.font = font(it); g.fillText(c, x, H / 2 + 6); x += w[i]; }); }) })); q.scale.set(h * W / H, h, 1); q.renderOrder = 30; return q;
}
/** see-through coloured area with a border, lying flat: exactly w x d */
export function area(w, d, col, parent) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(w * 110, d * 110, (g, W, H) => { g.fillStyle = col; g.globalAlpha = 0.5; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H - 8); }) })); m.rotation.x = -Math.PI / 2; m.renderOrder = 20; parent.add(m); return m; }

// ---- plants, all made of instanced leaves
const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), CC = new THREE.Color();
function many(geo, mat, list, parent) { const I = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([p, e, s, c], i) => { M4.compose(p, QT.setFromEuler(EU.set(e[0], e[1], e[2], "YXZ")), typeof s === "number" ? V(s, s, s) : s); I.setMatrixAt(i, M4); I.setColorAt(i, CC.set(c)); }); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; parent.add(I); return I; }
/** leaf of length 1 along +z, curling up; ruffle = waves at the edge; wide = half width */
function leaf(wide, ruffle, curl, pale, nu = 8, nv = 9) {
  const p = [], c = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = j / nv, u = i / nu * 2 - 1, w = wide * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + 0.86 * Math.pow(v, 0.8))), 0.75), e = u * u; p.push(u * w, curl * v * v + 0.16 * w * e + ruffle * e * v * Math.sin(i * 2.3 + j * 2.1), v - 0.08 * e * v); const k = Math.min(1, v * 1.15 + 0.25 * e) * (1 - 0.35 * Math.exp(-e * 40)); c.push(lerp(pale[0], 1, k), lerp(pale[1], 1, k), lerp(pale[2], 1, k)); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); G.setIndex(ix); G.computeVertexNormals(); return G;
}
const spots = (w, d, step) => { const nx = Math.round(w / step), nz = Math.round(d / step), o = []; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) o.push([(i + 0.5) * w / nx, ((j + 0.5) / nz - 0.5) * d]); return o; };
const TOP = 0.3;
function lettuces(g, w, d, cols, J) { const L = []; for (const [x, z] of spots(w, d, 0.4)) { const t = J() * 6; for (const [n, tilt, s, y, c] of [[6, -0.22, 0.205, 0.02, 0], [5, -0.62, 0.185, 0.03, 1], [4, -1.05, 0.15, 0.04, 2]]) for (let k = 0; k < n; k++) L.push([V(x, TOP + y, z), [tilt + (J() - 0.5) * 0.2, t + k * 6.283 / n + c * 0.5, 0], s * (0.92 + 0.16 * J()), cols[c]]); } many(leaf(0.56, 0.13, 0.35, [1.5, 1.3, 1.5]), real("m823Leaf", "#ffffff", { roughness: 0.5, side: THREE.DoubleSide, vertexColors: true }), L, g); }
const berryG = () => { const G = new THREE.LatheGeometry([[0.0001, 0], [0.16, 0.05], [0.34, 0.28], [0.45, 0.6], [0.42, 0.84], [0.24, 0.97], [0.0001, 1]].map((p) => new THREE.Vector2(...p)), 20); G.translate(0, -0.5, 0); return G; };
const berryMat = () => real("m823Berry", "#cf1b22", { roughness: 0.25, clearcoat: 0.7 });
function strawberries(g, w, d, J) {
  const L = [], B = [], C = []; for (const [x, z] of spots(w, d, 0.5)) { for (let k = 0; k < 9; k++) { const a = k * 0.7 + J(), q = 0.07 + 0.11 * J(), y = TOP + 0.13 + 0.1 * J(); for (const s of [-0.95, 0, 0.95]) L.push([V(x + Math.sin(a) * q, y, z + Math.cos(a) * q), [-0.02 + 0.2 * J(), a + s, 0], 0.13 + 0.02 * J(), ["#3f8a35", "#357a30", "#4c9a3e"][k % 3]]); }
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + J() * 0.9 + 0.3, p = V(x + Math.sin(a) * 0.215, TOP + 0.09, z + Math.cos(a) * 0.215); B.push([p, [-0.5 + 1.9 * J() * 0.2, a, 0.3 * (J() - 0.5)], 0.125 + 0.02 * J(), J() < 0.85 ? "#ffffff" : "#ffd9c0"]); for (let i = 0; i < 5; i++) C.push([p.clone().add(V(0, 0.055, -0)), [0.1, i * 1.257, 0], 0.05, "#5aa544"]); } }
  const m = real("m823Leaf", "#ffffff", { roughness: 0.55, side: THREE.DoubleSide, vertexColors: true }); many(leaf(0.42, 0.035, -0.05, [1.2, 1.15, 1.0]), m, L, g); many(leaf(0.2, 0, 0.1, [1, 1, 1], 2, 3), m, C, g); many(berryG(), berryMat(), B, g);
}
function marigolds(g, w, d, J) {
  const L = [], P = []; for (const [x, z] of spots(w, d, 0.5)) { for (let k = 0; k < 14; k++) L.push([V(x, TOP + 0.02 + 0.08 * J(), z), [-0.35 - 0.5 * J(), k * 0.45 + J(), 0], 0.2 + 0.05 * J(), ["#3c7a34", "#2f6a2c"][k % 2]]);
    for (let f = 0; f < 3; f++) { const a = f * 2.1 + J(), fx = x + Math.sin(a) * 0.12, fz = z + Math.cos(a) * 0.12, y = TOP + 0.24 + 0.05 * J(), c = ["#ff9b12", "#ffb81c", "#f97a0c"][Math.floor(J() * 3)]; for (const [n, t, s] of [[11, -0.1, 0.1], [9, -0.5, 0.085], [7, -1.0, 0.06]]) for (let k = 0; k < n; k++) P.push([V(fx, y, fz), [t, k * 6.283 / n + s * 30, 0], s, c]); } }
  many(leaf(0.16, 0.05, 0.05, [1.1, 1.1, 1]), real("m823Leaf", "#ffffff", { roughness: 0.6, side: THREE.DoubleSide, vertexColors: true }), L, g); many(leaf(0.42, 0.1, 0.12, [0.95, 0.62, 0.4], 6, 5), real("m823Leaf", "#ffffff", { roughness: 0.5, side: THREE.DoubleSide, vertexColors: true, emissive: "#7a2c00", emissiveIntensity: 0.25 }), P, g);
}
/** one part of a bed: soil exactly w x d from x = 0 to w; boards in front, behind and at one end ("L" or "R") */
function part(w, d, end, parent, J) {
  const g = new THREE.Group(); parent.add(g); const wd = real("wood", "#a97b4e", { roughness: 0.75 }), T = 0.07, HB = 0.36; mesh(new THREE.BoxGeometry(w, TOP, d), real("m823Soil", "#4a3020", { roughness: 1 }), g, w / 2, TOP / 2, 0);
  for (const s of [1, -1]) { mesh(new THREE.BoxGeometry(w + T, HB, T), wd, g, w / 2 + (end === "L" ? -T / 2 : T / 2), HB / 2, s * (d / 2 + T / 2)); } const ex = end === "L" ? -T / 2 : w + T / 2; mesh(new THREE.BoxGeometry(d, HB, T), wd, g, ex, HB / 2, 0).rotation.y = Math.PI / 2; for (const s of [1, -1]) mesh(new THREE.BoxGeometry(0.13, HB + 0.07, 0.13), wd, g, ex, (HB + 0.07) / 2, s * (d / 2 + T / 2));
  const L = []; for (let k = 0; k < w * 45; k++) L.push([V(0.04 + J() * (w - 0.08), TOP, (J() - 0.5) * (d - 0.08)), [J() * 6, J() * 6, 0], 0.014 + 0.022 * J(), ["#5a3b27", "#3d2818", "#6b4a33"][k % 3]]); many(new THREE.DodecahedronGeometry(1, 0), real("m823Soil", "#ffffff", { roughness: 1 }), L, g); return g;
}

const X = 2, D3 = 3, LEN = 2 * X + D3, x0 = -LEN / 2, xs = x0 + 2 * X, BLUE = "#1766b0", OR = "#c2410c";   // x = 2: bed 7 by 2
const Y = 2, CUT = Y / 3, CH = 0.95, c0 = -1.5 * Y, W = 2, QL = 3 * W + 2;   // cake: y = 6 cm, 2 cm cut off; quiz bed: w = 2
export default {
  id: "m8-2-3", book: "8", sec: "2.3", poster: 2, title: { en: "How do you expand brackets?", vi: "Mở ngoặc: diện tích của luống vườn hai phần" },
  scenes: [
    { name: "Question", dur: 13, flow: true, en: "This bed has lettuces and strawberries. It is x metres wide and 2x plus 3 metres long. What is the total area?", vi: "Một luống vườn có hai phần: xà lách và dâu tây. Luống rộng x mét, dài (2x + 3) mét. Diện tích = rộng × dài.", caps: [[0.8, 4.0, "One bed, two parts. What is the total <b>area</b>?"], [4.2, 7.8, "Area = <b>width × length</b>"], [8.0, 13, "Whole <b>area</b> = " + em("x(2x + 3)")]],
      cam: [[0, [-4.8, 2.4, 4.8], [-1.1, 0.2, 0]], [4, [0.5, 8.0, 4.9], [0, 0, 0.0]], [13, [0, 8.6, 4.0], [0, 0, 0.0]]] },
    { name: "Two parts", dur: 15, flow: true, en: "The lettuce part is two squares, each x by x, so its area is 2x squared. The strawberry part is 3x.", vi: "Tách làm hai phần. Phần xà lách gồm hai hình vuông x × x nên là 2x². Phần dâu tây là 3x.", caps: [[0.8, 3.0, "<b>Split</b> the bed."], [3.2, 8.8, "<b class='lo'>Lettuces</b>: " + em("x × 2x = 2x²")], [9.0, 15, "<b class='hi'>Strawberries</b>: " + em("x × 3 = 3x")]],
      cam: [[0, [0, 8.6, 4.0], [0, 0, 0.0]], [3, [0, 9.3, 4.3], [0, 0, 0.05]], [15, [0.5, 9.3, 4.2], [0, 0, 0.05]]] },
    { name: "Expand", dur: 9, flow: true, en: "The area stays the same. To expand brackets, multiply x by every term inside.", vi: "Ghép lại: diện tích không đổi. Mở ngoặc (expand brackets) là nhân x với từng số hạng trong ngoặc.", caps: [[0.8, 3.4, "Join them: the <b>same area</b>."], [3.6, 9, "<b>Expand brackets</b>: " + em("x(2x + 3)") + " = <b class='lo'>" + em("2x²") + "</b> + <b class='hi'>" + em("3x") + "</b>"]],
      cam: [[0, [0.5, 9.3, 4.2], [0, 0, 0.05]], [9, [-0.4, 8.6, 4.4], [0, 0, 0.0]]] },
    { name: "Cake", dur: 11, flow: true, en: "Cut 2 centimetres off this cake. The area left is the whole cake minus the piece we cut off.", vi: "Chiếc bánh rộng y cm, dài 3y cm. Cắt bỏ 2 cm: phần còn lại bằng cả bánh 3y² trừ miếng cắt 2y.", caps: [[0.6, 5.4, "<b>Cake</b>: " + em("y") + " by " + em("3y") + " cm. Cut off 2 cm."], [5.6, 11, em("y(3y − 2)") + " = " + em("3y²") + " − <b class='hi'>" + em("2y") + "</b>"]],
      cam: [[0, [-1.8, 4.6, 8.2], [-0.2, 0.35, 0.3]], [5, [0.6, 6.8, 7.2], [0.25, 0.3, 0.35]], [11, [1.2, 7.0, 7.0], [0.25, 0.3, 0.35]]] },
    { name: "Like terms", dur: 18, flow: true, en: "Each pack is a box of x strawberries and 2 more outside. We take away 2 boxes and 2 strawberries. Then we collect like terms: 3 boxes and 8 strawberries are left.", vi: "Mỗi hộp kín có x quả dâu, thêm 2 quả để ngoài. Bớt đi 2(x + 1) là bớt cả 2 hộp và 2 quả. Rồi gộp các số hạng đồng dạng.", caps: [[0.6, 3.6, "One pack: <b class='lo'><em>x</em></b> in the box, <b class='hi'>2</b> outside."], [3.8, 7.4, em("5(x + 2)") + " = <b class='lo'>" + em("5x") + "</b> + <b class='hi'>10</b>"], [7.6, 12.2, "Take away " + em("2(x + 1)") + ": <b class='lo'>− " + em("2x") + "</b> <b class='hi'>− 2</b>"], [12.4, 18, "Collect <b>like terms</b>: <b class='lo'>" + em("3x") + "</b> + <b class='hi'>8</b>"]],
      cam: [[0, [-4.9, 3.0, 4.4], [-4.3, 0.35, 0.1]], [2.8, [-4.6, 3.2, 4.7], [-4.1, 0.35, 0.1]], [4.6, [-1.6, 6.4, 7.0], [-1.4, 0.2, 0.35]], [7.4, [-1.4, 6.5, 7.0], [-1.4, 0.2, 0.35]], [9.2, [0.4, 7.9, 9.0], [0.3, 0.1, 0.5]], [18, [0.2, 8.0, 8.8], [0.3, 0.1, 0.5]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "The bed is w metres wide. When we expand, is the last term 2 or 2w?", ans: "Right! w times 2 is 2w.", vi: "Luống rộng w mét, dài (3w + 2) mét. Số hạng cuối là 2 hay 2w?", caps: [[0.6, 10, em("w(3w + 2) = 3w²") + " + … : <b>2</b> or <b>" + em("2w") + "</b>?"], [10.5, 14, em("w × 2") + " = <b class='big'>" + em("2w") + "</b>, so " + em("3w² + 2w")]],
      cam: [[0, [-1.6, 8.6, 6.4], [-0.1, 0, 0.1]], [10, [0.2, 9.6, 5.0], [-0.1, 0, 0.1]], [10.01, [0.6, 9.7, 4.6], [-0.1, 0, 0.05]], [14, [0.1, 9.8, 4.4], [-0.1, 0, 0.05]]] }
  ],
  async build(S) {
    const { scene } = S, J = rng(53), day = room("#bcd6e4", "#8fb1bd", "#5f7f6d"), indoor = room("#c9b9a4", "#8b7a69", "#3a322d"); const G = new THREE.Group(); scene.add(G);
    mesh(new THREE.PlaneGeometry(40, 26), real("m823Grass", "#5d8a35", { roughness: 1 }), G).rotation.x = -Math.PI / 2; { const n = S.hq === false ? 9000 : 20000, L = []; const bl = new THREE.ConeGeometry(0.016, 1, 3, 1, true); bl.translate(0, 0.5, 0); while (L.length < n) { const x = (J() - 0.5) * 17, z = (J() - 0.5) * 10 - 0.4; if (Math.abs(x) < 3.62 && Math.abs(z) < 1.1) continue; L.push([V(x, 0, z), [(J() - 0.5) * 0.9, J() * 6.28, 0], V(1, 0.09 + 0.1 * J(), 1), ["#6fa03c", "#5b8c33", "#7fae48", "#8bb352", "#4f7f2e"][Math.floor(J() * 5)]]); } const I = many(bl, new THREE.MeshStandardMaterial({ roughness: 0.8 }), L, G); I.castShadow = false; }
    // bed 1: x by (2x + 3), lettuces and strawberries
    const A = new THREE.Group(); G.add(A); const p1 = part(2 * X, X, "L", A, J), p2 = part(D3, X, "R", A, J); lettuces(p1, 2 * X, X, ["#3f8f2c", "#5dad38", "#93cf52"], J); strawberries(p2, D3, X, J); p1.position.x = x0;
    const zf = X / 2 + 0.36, up = 0.12, col1 = "#8fd0ff", col2 = "#ffb26b", ls = [dim(V(x0 - 0.36, up, X / 2), V(x0 - 0.36, up, -X / 2), "#ffffff", A, 0.03), dim(V(x0, up, zf), V(xs, up, zf), col1, p1, 0.03), dim(V(xs, up, zf), V(-x0, up, zf), col2, p2, 0.03), dim(V(x0, up, -X / 2 - 0.5), V(-x0, up, -X / 2 - 0.5), "#ffffff", A, 0.03)]; ls[1].position.x -= x0; ls[2].position.x -= xs;
    const lt = [mtag("x {m}", "#17222d", 0.6), mtag("2x {m}", BLUE, 0.6), mtag("3 {m}", OR, 0.6), mtag("(2x + 3) {m}", "#17222d", 0.6)]; A.add(...lt);
    const h = 0.37, sq = [area(X, X, "#2f86d6", p1), area(X, X, "#2f86d6", p1)], or = area(D3, X, "#f0801f", p2), wh = area(LEN, X, "#ffffff", A); sq.forEach((o, i) => o.position.set(X / 2 + i * X, h, 0)); or.position.set(D3 / 2, h, 0); wh.position.set(0, h, 0);
    const at = [mtag("x²", BLUE, 0.72), mtag("x²", BLUE, 0.72), mtag("3x", OR, 0.72), mtag("2x²", BLUE, 0.78), mtag("x(2x + 3)", "#17222d", 0.78)]; A.add(...at);
    // quiz bed: w by (3w + 2)
    const B = new THREE.Group(); G.add(B); const q1 = part(3 * W, W, "L", B, J), q2 = part(2, W, "R", B, J); q1.position.x = -QL / 2; q2.position.x = -QL / 2 + 3 * W; lettuces(q1, 3 * W, W, ["#7a2038", "#93304a", "#8fae4c"], J); marigolds(q2, 2, W, J);
    const zq = W / 2 + 0.36, qs = -QL / 2 + 3 * W; dim(V(-QL / 2, up, zq), V(qs, up, zq), col1, B, 0.03); dim(V(qs, up, zq), V(QL / 2, up, zq), col2, B, 0.03); dim(V(-QL / 2 - 0.36, up, W / 2), V(-QL / 2 - 0.36, up, -W / 2), "#ffffff", B, 0.03); [[mtag("3w {m}", BLUE, 0.66), -1, zq + 0.12], [mtag("2 {m}", OR, 0.66), 3, zq + 0.12], [mtag("w {m}", "#17222d", 0.66), -QL / 2 - 0.42, 0]].forEach(([o, x, z]) => { o.position.set(x, up, z); B.add(o); });
    const qa = [0, 1, 2].map((i) => { const o = area(W, W, "#2f86d6", q1); o.position.set(W / 2 + i * W, h, 0); return o; }), qb = area(2, W, "#f0801f", q2); qb.position.set(1, h, 0); const qt = [mtag("3w²", BLUE, 0.78), mtag("2w", OR, 0.78)]; qt[0].position.set(-1, h, 0); qt[1].position.set(3, h, 0); B.add(...qt);
    // cake: 3y by y, top view area
    const K = new THREE.Group(); scene.add(K); K.add(bench(46, 30, "#7a5138")); const plate = mesh(slab(8.6, 0.12, 3.1, 0.05), new THREE.MeshPhysicalMaterial({ color: "#f3efe8", roughness: 0.25, clearcoat: 0.7 }), K, 0.55, 0, 0); plate.receiveShadow = true;
    const cakeM = real("m823Cake", "#eac283", { roughness: 0.9 }), choc = new THREE.MeshPhysicalMaterial({ color: "#3a1c0e", roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.12 }), piece = (w) => { const g = new THREE.Group(); K.add(g); mesh(new THREE.BoxGeometry(w, CH, Y), cakeM, g, w / 2, 0.12 + CH / 2, 0); mesh(new THREE.BoxGeometry(w, 0.1, Y), choc, g, w / 2, 0.12 + CH + 0.05, 0); return g; }, k1 = piece(3 * Y - CUT), k2 = piece(CUT), ty = 0.12 + CH + 0.1; k1.position.x = c0; k2.position.x = c0 + 3 * Y - CUT;
    const berries = (g, xsList) => { const L = [], C = []; for (const x of xsList) for (const z of [-0.62, 0.62]) { L.push([V(x, ty + 0.14, z), [Math.PI, J() * 6, 0], 0.32, "#ffffff"]); } many(berryG(), berryMat(), L, g); }; berries(k1, [0.42, 1.18, 1.94, 2.7, 3.46, 4.22, 4.95]); berries(k2, [CUT / 2]);
    const cd = [dim(V(c0, 0.2, Y / 2 + 0.42), V(c0 + 3 * Y, 0.2, Y / 2 + 0.42), "#6cc0ff", K, 0.03), dim(V(c0 - 0.3, ty, Y / 2), V(c0 - 0.3, ty, -Y / 2), "#ffffff", K, 0.03), dim(V(0, 0.2, Y / 2 + 0.42), V(CUT, 0.2, Y / 2 + 0.42), "#ffb26b", k2, 0.03), dim(V(c0, 0.2, Y / 2 + 0.42), V(c0 + 3 * Y - CUT, 0.2, Y / 2 + 0.42), "#6cc0ff", K, 0.03)], ct = [mtag("3y {cm}", BLUE, 0.62), mtag("y {cm}", "#17222d", 0.62), mtag("2 {cm}", OR, 0.62), mtag("(3y − 2) {cm}", BLUE, 0.62)]; K.add(...ct); ct[0].position.set(0, 0.2, Y / 2 + 0.52); ct[1].position.set(c0 - 0.42, ty, 0); ct[3].position.set(c0 + (3 * Y - CUT) / 2, 0.2, Y / 2 + 0.52);
    const ka = area(3 * Y - CUT, Y, "#2f86d6", K), kb = area(CUT, Y, "#f0801f", k2), kt = [mtag("3y² − 2y", BLUE, 0.7), mtag("2y", OR, 0.62)]; ka.position.set(c0 + (3 * Y - CUT) / 2, ty + 0.01, 0); kb.position.set(CUT / 2, ty + 0.01, 0); K.add(...kt); kt[0].position.copy(ka.position);

    // packs: N closed boxes of x strawberries, each with R loose ones; 2(x + 1) is taken away to the tray on the right
    const N = 5, R = 2, TK = 2, U = new THREE.Group(); scene.add(U); U.add(bench(46, 30, "#7a5138")); 
    const lab = new THREE.MeshStandardMaterial({ roughness: 0.6, map: tex(256, 192, (g, w, h) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#1766b0"; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = "#1766b0"; g.font = "italic 800 150" + F; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("x", w / 2, h / 2 - 6); }) }), kraft = new THREE.MeshStandardMaterial({ color: "#c39a68", roughness: 0.85 }), lidM = new THREE.MeshStandardMaterial({ color: "#b98f5e", roughness: 0.8 }), tape = new THREE.MeshStandardMaterial({ color: "#e2cfa6", roughness: 0.45 });
    const boxes = [], loose = [], bM = berryMat(), bG = berryG(), cM = real("m823Leaf", "#5aa544", { roughness: 0.55, side: THREE.DoubleSide, vertexColors: true }), cG = leaf(0.2, 0, 0.1, [1, 1, 1], 2, 3), px = (i) => -4.3 + i * 1.45, tx = (j) => 3.45 + j * 1.35;
    for (let i = 0; i < N; i++) {
      const b = new THREE.Group(); U.add(b); mesh(slab(1.12, 0.72, 0.92, 0.03), kraft, b, 0, 0, 0); mesh(slab(1.18, 0.16, 0.98, 0.03), lidM, b, 0, 0.62, 0); mesh(new THREE.BoxGeometry(0.16, 0.004, 0.985), tape, b, 0, 0.782, 0); const l = mesh(new THREE.PlaneGeometry(0.72, 0.54), lab, b, 0, 0.33, 0.47); l.castShadow = false; const m = mesh(new THREE.PlaneGeometry(0.72, 0.54), lab, b, 0, 0.787, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false;
      const out = i >= N - TK; boxes.push({ b, out, a: V(px(i), 0, -0.55), z: out ? V(tx(i - N + TK), 0, -0.55) : V(px(i), 0, -0.55) });
      for (let j = 0; j < R; j++) { const s = new THREE.Group(); U.add(s); const e = new THREE.Group(); s.add(e); mesh(bG, bM, e); for (let q = 0; q < 5; q++) { const c = mesh(cG, cM, e, 0, 0.46, 0); c.scale.setScalar(0.42); c.rotation.set(0.1, q * 1.257, 0, "YXZ"); } e.scale.setScalar(0.5); e.rotation.set(-1.25, 0, 0.5 * (J() - 0.5)); e.position.y = 0.225; loose.push({ s, out: out && j === R - 1, a: V(px(i) + (j - 0.5) * 0.52, 0, 0.75) }); }
    }
    { let o = 0, q = 0; const left = loose.filter((l) => !l.out).length, x1 = (px(0) + px(N - TK - 1)) / 2; for (const l of loose) if (l.out) l.z = V(tx(o++), 0, 0.75); else { l.z = V(x1 + (q - (left - 1) / 2) * 0.52, 0, 0.75); q++; } }
    const nb = boxes.filter((o) => o.out).length, nl = loose.filter((o) => o.out).length, tray = mesh(slab(2.8, 0.05, 2.7, 0.02), new THREE.MeshStandardMaterial({ color: "#55606a", roughness: 0.6 }), U, (tx(0) + tx(TK - 1)) / 2, 0, 0.1); tray.receiveShadow = true;
    const ut = [mtag(N + "x", BLUE, 0.7), mtag("" + loose.length, OR, 0.7), mtag("− " + nb + "x", BLUE, 0.7), mtag("− " + nl, OR, 0.7), mtag(N - nb + "x", BLUE, 0.78), mtag("" + (loose.length - nl), OR, 0.78)]; U.add(...ut); const xm = (px(0) + px(N - 1)) / 2, xl = (px(0) + px(N - TK - 1)) / 2, xt = (tx(0) + tx(TK - 1)) / 2; [[xm, -1], [xm, 1], [xt, -1], [xt, 1], [xl, -1], [xl, 1]].forEach(([x, z], i) => ut[i].position.set(x, z < 0 ? 1.0 : 0.1, z < 0 ? -1.25 : 1.45));

    return function frame(kk, t) {
      // scenes of the bed: 0 and 1 = the first scene (cut at 4 s), 2, 3; 4 = cake, 5 = quiz, 6 = packs
      const k = kk === 0 ? (t < 4 ? 0 : 1) : [0, 2, 3, 4, 6, 5][kk]; if (k === 1) t -= 3.2; else if (k === 4) t += 0.9;
      const pk = k === 6, c = k === 4 || pk; G.visible = !c; K.visible = k === 4; U.visible = pk; A.visible = k < 4; B.visible = k === 5; scene.background = c ? indoor : day; S.key.intensity = c ? 2.3 : 2.9; S.key.color.set(c ? "#fff3e2" : "#fff1d6"); S.hemi.intensity = c ? 0.6 : 0.85; S.rim.intensity = c ? 0.8 : 0.5; S.fill.intensity = 0.5; scene.environmentIntensity = c ? 0.5 : 0.45;
      if (pk) {
        const m = seg(t, 8.2, 9.8), g = seg(t, 12.6, 13.6), hop = 0.9 * Math.sin(Math.PI * m); for (const o of boxes) { o.b.position.lerpVectors(o.a, o.z, m); if (o.out) o.b.position.y = 0.05 * m + hop; }
        for (const o of loose) { o.s.position.lerpVectors(o.a, o.z, o.out ? m : g); if (o.out) o.s.position.y = 0.05 * m + hop; }
        const a = 1 - seg(t, 7.7, 8.1), h2 = seg(t, 10.0, 10.7); [seg(t, 4.8, 5.5) * a, seg(t, 5.7, 6.4) * a, h2, seg(t, 10.8, 11.5), seg(t, 13.8, 14.5), seg(t, 14.7, 15.4)].forEach((v, i) => show(ut[i], v));
      } else if (k < 4) {
        const s = k === 2 ? 0.9 * seg(t, 1.0, 2.8) : k === 3 ? 0.9 * (1 - seg(t, 1.0, 2.8)) : 0, a = -s / 2, b = s / 2; p1.position.x = x0 + a; p2.position.x = xs + b;
        const L = k === 0 ? [0, 0, 0, 0] : k === 1 ? [seg(t, 0.8, 1.6), seg(t, 1.6, 2.6), seg(t, 2.6, 3.6), seg(t, 3.9, 5.0)] : k === 2 ? [1, 1, 1, 1 - seg(t, 0.4, 0.9)] : [1, 1, 1, seg(t, 3.0, 3.8)];
        ls.forEach((o, i) => o.userData.set(L[i])); lt.forEach((o, i) => show(o, L[i])); ls[0].position.x = x0 - 0.36 + a; lt[0].position.set(x0 - 0.5 + a, up, 0); lt[1].position.set(x0 + X + a, up, zf + 0.12); lt[2].position.set(xs + D3 / 2 + b, up, zf + 0.12); lt[3].position.set(0, up, -X / 2 - 0.62);
        const w = k === 1 ? seg(t, 5.4, 6.2) : 0, f = k === 2 ? seg(t, 6.6, 7.4) : k === 3 ? 1 : 0; show(wh, w); show(at[4], w); at[4].position.set(0, h, 0);
        [0, 1].forEach((i) => { const p = k === 2 ? seg(t, 3.6 + i * 1.1, 4.4 + i * 1.1) : k === 3 ? 1 : 0; show(sq[i], p); show(at[i], p * (1 - f)); at[i].position.set(x0 + X / 2 + i * X + a, h, 0); }); show(at[3], f); at[3].position.set(x0 + X + a, h, 0); const o = k === 2 ? seg(t, 9.4, 10.2) : k === 3 ? 1 : 0; show(or, o); show(at[2], o); at[2].position.set(xs + D3 / 2 + b, h, 0);
      } else if (k === 4) {
        const s = 0.95 * seg(t, 4.6, 6.2), e = seg(t, 6.4, 7.0), d = 1 - seg(t, 3.4, 3.8), p = seg(t, 0.8, 1.6), q = seg(t, 3.8, 4.5), v = seg(t, 8.4, 9.2); k2.position.x = c0 + 3 * Y - CUT + s; [p * d, p, q, e].forEach((x, i) => { cd[i].userData.set(x); show(ct[i], x); }); ct[2].position.set(c0 + 3 * Y - CUT / 2 + s, 0.2, Y / 2 + 0.78);
        show(ka, v); show(kb, v); show(kt[0], v); show(kt[1], v); kt[1].position.set(c0 + 3 * Y - CUT / 2 + s, ty, 0);
      } else { const v = t >= 10 ? seg(t, 10.9, 11.7) : 0, u = t >= 10 ? seg(t, 11.6, 12.4) : 0; qb.visible = true; show(qb, v); show(qt[1], v); qa.forEach((o) => show(o, u)); show(qt[0], u); }
    };
  }
};

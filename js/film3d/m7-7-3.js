// Film "How much is 2/3 of 4/5?" - Mathematics 7, topic 7.3 Multiplying fractions.
// Brownies cut both ways, painted eggs (simplest form), a window (to square a fraction). Every fraction is counted or measured from the pieces.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop, radial } from "./core.js";
import { tex, write, tag, dim, show } from "./m7-1-6.js";
import { fraction } from "./m7-7-4.js";
import { slab, knife, dashed } from "./m7-15-3.js";

const BLUE = "#1766b0", ORANGE = "#c2500c";
/** a fraction inside a caption */
export const fr = (a, b) => "<span style='display:inline-block;vertical-align:middle;text-align:center;line-height:1.02;font-size:.84em;margin:0 .08em'><span style='display:block;border-bottom:.08em solid;padding:0 .14em'>" + a + "</span><span style='display:block'>" + b + "</span></span>";
/** label with a fraction (and words after it) that faces the camera; h = height of the plate */
export function fracTag(a, b, unit, col, h = 1.0) {
  const H = 240, s = 96, font = "800 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif", m = document.createElement("canvas").getContext("2d"); m.font = font; const wf = Math.max(m.measureText(a).width, m.measureText(b).width) + 30, wu = unit ? m.measureText(unit).width + 26 : 0, W = Math.round(wf + wu + 64);
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, map: tex(W, H, (g) => { g.fillStyle = "rgba(255,253,245,.97)"; g.beginPath(); g.roundRect(4, 4, W - 8, H - 8, 52); g.fill(); fraction(g, a, b, 32 + wf / 2, H / 2 + 2, s, col); if (unit) write(g, unit, 32 + wf + wu / 2 + 4, H / 2 + 4, s, col); }) })); q.scale.set(h * W / H, h, 1); q.renderOrder = 30; return q;
}
/** the fraction n/d in its simplest form, as [n, d] */
export const simplest = (n, d) => { let a = n, b = d; while (b) [a, b] = [b, a % b]; return [n / a, d / a]; };

// ---- brownies: NX columns, NZ rows of square pieces
const NX = 5, NZ = 3, TX = 4, TZ = 2, C = 1.12, BH = 0.72, WX = NX * C, WZ = NZ * C, x0 = (i) => -WX / 2 + i * C, z0 = (j) => WZ / 2 - j * C;   // row 0 is the nearest
const ALL = NX * NZ, GOT = TX * TZ;   // 15 and 8
LOOKS.m773Brownie = `float up = smoothstep(${(BH - 0.13).toFixed(3)}, ${(BH - 0.02).toFixed(3)}, q.y), n = fbm(q * 2.6), s = vn(q * 42.); vec2 c = cells(vec3(q.xz * 1.9, 1.) + 1.5 * n + .10 * s), d = cells(q * vec3(8., 10., 8.)); float crack = (1. - smoothstep(.0, .035 + .11 * n * n, c.y - c.x)) * smoothstep(.30, .52, vn(q * 1.7 + 5.)), pore = 1. - smoothstep(.10, .36, d.x);
  hgt = mix(.012 * s - .020 * pore, .045 * n - .022 * crack + .003 * s, up); vec3 crumb = vec3(.115, .046, .022) * (.75 + .45 * s) * (1. - .45 * pore), top = mix(vec3(.165, .070, .032), vec3(.072, .027, .012), smoothstep(.25, .68, n)) * (.88 + .2 * s); top = mix(top, vec3(.040, .014, .008), crack * .9);
  float zone = smoothstep(${z0(TZ).toFixed(3)} - .02, ${z0(TZ).toFixed(3)} + .03, q.z) * (1. - smoothstep(${x0(TX).toFixed(3)} - .03, ${x0(TX).toFixed(3)} + .02, q.x)), snow = zone * up * smoothstep(1. - uDust * .80, 1.36 - uDust * .80, .55 * vn(q * 48.) + .45 * vn(q * 6.)) * step(.01, uDust) * (1. - .55 * crack);
  tint = mix(mix(crumb, top, up), vec3(.93, .92, .90), snow * .94); hgt += .010 * snow * s;`;
LOOKS.m773Stone = `float n = fbm(q * .7), s = vn(q * 34.), k = vn(q * 13.); hgt = .0006 * s; tint = vec3(.80 + .40 * n) * mix(vec3(1.), vec3(1.55, 1.5, 1.42), smoothstep(.80, .93, s)) * mix(vec3(1.), vec3(.62, .64, .68), smoothstep(.74, .9, k));`;
LOOKS.m773Paper = `float n = fbm(q * 1.9), s = vn(q * 60.); hgt = .02 * n; tint = vec3(.90 + .16 * n) * (.98 + .03 * s);`;
LOOKS.m773Pulp = `float n = fbm(q * 6.), s = vn(q * 60.); hgt = .010 * s + .008 * n; tint = vec3(.78 + .36 * n) * (.88 + .16 * s) * mix(.55, 1., smoothstep(-.34, .05, q.y));`;
LOOKS.m773Egg = `float s = vn(q * 60.), n = vn(q * 7.); hgt = .0016 * s; tint = vec3(.95 + .07 * n);`;
LOOKS.m773Boards = `float k = floor(q.x / 1.1), f = fract(q.x / 1.1), g = fbm(vec3(q.x * 7., q.z * .7 + k * 3.7, k)), l = vn(vec3(q.x * 50., q.z * 2.5, k)); hgt = .004 * l - .03 * (1. - smoothstep(0., .02, min(f, 1. - f))); tint = mix(vec3(.80, .84, .86), vec3(1.05), .5 * l + .5 * g) * mix(.35, 1., smoothstep(0., .014, min(f, 1. - f)));`;
LOOKS.m773Wall = `float n = fbm(q * 1.3), s = vn(q * 34.); hgt = .003 * s; tint = vec3(.94 + .10 * n) * (.985 + .02 * s);`;
LOOKS.m773Shut = `float w = .4, k = floor(q.x / w), f = fract(q.x / w), g = vn(vec3(q.x * 30., q.y * 1.6 + k * 5., k)), e = smoothstep(0., .035, min(f, 1. - f)); hgt = .012 * e + .003 * g; tint = vec3(.80 + .28 * g) * mix(.40, 1., e);`;
LOOKS.m773Linen = `float a = vn(vec3(q.x * 90., q.y * 7., 1.)), b = vn(vec3(q.x * 7., q.y * 90., 2.)); hgt = .0015 * (a + b); tint = vec3(.86 + .10 * a + .10 * b);`;

// ---- eggs: a tray for 6 x 5 eggs; 5 of 6 columns are full, 2 of 5 rows are painted
const EX = 6, EZ = 5, FULL = 5, RED = 2, P = 0.92, ex = (i) => (i - (EX - 1) / 2) * P, ez = (j) => ((EZ - 1) / 2 - j) * P, NR = FULL * RED, NE = EX * EZ, SIM = simplest(NR, NE);   // 10 of 30 = 1/3
// ---- window: side SW; clear part of scene 4 and of the quiz as [part of the width, part of the height]
const SW = 3.6, WIN = [2 / 3, 2 / 3], QW = [4 / 5, 1 / 2], QA = simplest(4, 10);

export default {
  id: "m7-7-3", book: "7", sec: "7.3", poster: 2, title: { en: "How much is ⅔ of ⅘?", vi: "⅔ của ⅘ là bao nhiêu? Nhân hai phân số" },
  scenes: [
    { name: "Question", dur: 7, vi: "Lấy một phần của một phần thì được bao nhiêu? Ta thử với chiếc bánh sô-cô-la này.", caps: [[0.8, 7, "How much is " + fr(2, 3) + " <b>of</b> " + fr(4, 5) + "?"]],
      cam: [[0, [-3.4, 2.5, 6.6], [-0.2, 0.35, 0.1]], [7, [0.2, 5.6, 7.6], [0, 0.2, 0.1]]] },
    { name: "Four fifths", dur: 12.5, flow: true, vi: "Cắt bánh thành 5 cột bằng nhau rồi lấy đi 1 cột. Phần còn lại là 4/5 của cả chiếc bánh.", caps: [[0.6, 6.2, "Cut into <b>5 equal parts</b>."], [6.5, 12.5, "Keep 4 of them: <b class='lo'>" + fr(4, 5) + "</b> of the whole."]],
      cam: [[0, [-0.4, 7.4, 6.4], [0.1, 0.2, 0.05]], [5.8, [0.1, 7.8, 6.2], [0.1, 0.2, 0.05]], [12.5, [0.1, 8.4, 6.0], [0, 0.2, -0.22]]] },
    { name: "Two thirds of it", dur: 19.5, flow: true, vi: "Cắt tiếp thành 3 hàng, rắc đường lên 2 hàng: đó là 2/3 của 4/5. Có 8 miếng phủ đường, mà cả chiếc bánh gồm 15 phần bằng nhau.", caps: [[0.5, 3.6, "Now cut <b>3 equal rows</b>."], [3.9, 7.2, "Sugar on <b class='hi'>" + fr(2, 3) + "</b> of the <b class='lo'>" + fr(4, 5) + "</b>."], [7.5, 11.3, `<b>${GOT}</b> sugared pieces of <b>${ALL}</b> equal parts`], [11.6, 15.6, fr(2, 3) + " × " + fr(4, 5) + " = " + fr("2 × 4", "3 × 5") + " = <b class='big'>" + fr(GOT, ALL) + "</b>"], [15.9, 19.5, "Multiply the <b>numerators</b>. Multiply the <b>denominators</b>."]],
      cam: [[0, [0.1, 8.4, 6.0], [-0.1, 0.2, -0.22]], [7, [-0.3, 8.6, 5.9], [-0.3, 0.2, -0.25]], [19.5, [-0.7, 8.8, 5.5], [-0.3, 0.2, -0.25]]] },
    { name: "Simplest form", dur: 14, flow: true, vi: "Trứng xếp đầy 5/6 vỉ, 2/5 số trứng được sơn đỏ. Dồn 10 quả đỏ vào hai cột: chúng chiếm đúng 1/3 vỉ.", caps: [[0.6, 4.4, "Eggs fill " + fr(5, 6) + ". Paint " + fr(2, 5) + " of them."], [4.7, 8.2, fr(2, 5) + " × " + fr(5, 6) + " = " + fr(NR, NE)], [8.5, 14, "<b>Simplest form</b>: " + fr(NR, NE) + " = <b class='big'>" + fr(...SIM) + "</b>"]],
      cam: [[0, [-3.0, 6.6, 8.0], [-0.1, 0, 0.35]], [4.4, [-0.8, 8.6, 7.2], [-0.3, 0, -0.12]], [14, [0.3, 9.0, 6.8], [-0.3, 0, -0.12]]] },
    { name: "To square", dur: 12.5, flow: true, vi: "Phần kính trống rộng 2/3 và cao 2/3 cửa sổ. Bình phương một phân số là nhân nó với chính nó.", caps: [[0.6, 5.4, "Clear glass: " + fr(2, 3) + " wide, " + fr(2, 3) + " high."], [5.7, 8.8, "<b>To square</b> " + fr(2, 3) + ", work out " + fr(2, 3) + " × " + fr(2, 3)], [9.1, 12.5, "(" + fr(2, 3) + ")² = " + fr(4, 9) + ": 4 of 9 <b>equal parts</b>"]],
      cam: [[0, [-1.6, 0.2, 10.4], [0, -0.55, 0]], [4, [0.2, 0, 10.9], [0.1, -0.5, 0]], [12.5, [0.5, 0, 10.7], [0.1, -0.5, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, vi: "Rèm và cánh cửa trượt che một phần cửa sổ. Hãy nhân hai phân số rồi rút gọn.", caps: [[0.6, 10, "What fraction of the window is <b>clear</b>?"], [10.5, 14, fr(1, 2) + " × " + fr(4, 5) + " = " + fr(4, 10) + " = <b class='big'>" + fr(...QA) + "</b>"]],
      cam: [[0, [1.3, 0.1, 10.8], [0.1, -0.5, 0]], [14, [-0.3, 0, 10.8], [0.1, -0.5, 0]]] }
  ],
  async build(S) {
    const { scene } = S, K = rng(41), uDust = { value: 0 }, bgK = backdrop((g) => { radial(g, 480, 160, 660, [[0, "#d9d4c8"], [0.5, "#a3a19a"], [1, "#4a4d50"]]); });
    // ---------------------------------------------------------------- brownies on baking paper
    const A = new THREE.Group(); scene.add(A); const stone = mesh(new THREE.PlaneGeometry(60, 40), real("m773Stone", "#6d777c", { roughness: 0.4, clearcoat: 0.2 }), A, 0, -0.03, -4); stone.rotation.x = -Math.PI / 2;
    { const w = 7.2, d = 4.9, G = new THREE.PlaneGeometry(w, d, 90, 60), p = G.attributes.position; G.rotateX(-Math.PI / 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = clamp((Math.max(Math.abs(x) - WX / 2, Math.abs(z) - WZ / 2)) / 0.8); p.setY(i, -0.012 + e * e * (0.19 + 0.10 * Math.sin(x * 1.7 + z * 2.1) + 0.05 * Math.sin(x * 4.3 - z * 3.1))); } G.computeVertexNormals(); mesh(G, real("m773Paper", "#d9b98c", { roughness: 0.75, side: THREE.DoubleSide }), A); }
    const bm = real("m773Brownie", "#ffffff", { roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.42 }), old = bm.onBeforeCompile; bm.onBeforeCompile = (s) => { old(s); s.uniforms.uDust = uDust; s.fragmentShader = "uniform float uDust;\n" + s.fragmentShader; };
    const cake = []; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) cake.push({ i, j, o: mesh(slab([[x0(i), z0(j)], [x0(i + 1), z0(j)], [x0(i + 1), z0(j + 1)], [x0(i), z0(j + 1)]], [j === 0, i === NX - 1, j === NZ - 1, i === 0], 0, BH, 0.09), bm, A) });
    const kn = knife(6.4, 0.72); A.add(kn);
    const crumbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 0), std("#3a1a0c", { roughness: 0.95 }), 46); { const m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let k = 0; k < 46; k++) { const s = 0.4 + K(); m.compose(V(x0(TX) + 0.06 + K() * (C - 0.1), 0.012, (K() - 0.5) * WZ * 0.96), q.setFromEuler(new THREE.Euler(K() * 6, K() * 6, 0)), V(s, s * 0.8, s)); crumbs.setMatrixAt(k, m); } } crumbs.receiveShadow = true; A.add(crumbs);
    // the empty places: white dashed outline of the missing column, then its three equal parts
    const Y = 0.05, ghost = [[[x0(4), z0(0)], [x0(5), z0(0)]], [[x0(5), z0(0)], [x0(5), z0(3)]], [[x0(5), z0(3)], [x0(4), z0(3)]]].map(([a, b]) => dashed(V(a[0], Y, a[1]), V(b[0], Y, b[1]), "#7a3b12", A, { w: 0.02 })), gRow = [1, 2].map((j) => dashed(V(x0(4) + 0.03, Y, z0(j)), V(x0(5), Y, z0(j)), "#7a3b12", A, { w: 0.02 }));
    const spread = 0.055, dX = dim(V(x0(0) - 1.5 * spread, BH, z0(3) - 0.42), V(x0(TX) + 1.5 * spread, BH, z0(3) - 0.42), BLUE, A, 0.032), dZ = dim(V(x0(0) - 0.46, BH, z0(0) + spread / 2), V(x0(0) - 0.46, BH, z0(TZ) + spread / 2), ORANGE, A, 0.032), t45 = fracTag("4", "5", "", BLUE, 0.98), t23 = fracTag("2", "3", "", ORANGE, 0.98); A.add(t45, t23); t45.position.set((x0(0) + x0(TX)) / 2, BH + 0.1, z0(3) - 0.5); t23.position.set(x0(0) - 1.05, BH, (z0(0) + z0(TZ)) / 2);
    const nums = Array.from({ length: ALL }, (_, k) => { const o = tag(String(k + 1), k < GOT ? "#ffffff" : "#5a3a20", 0.5, { bg: k < GOT ? ORANGE : "rgba(255,250,236,.92)" }); A.add(o); return o; });
    // count the sugared pieces first (1..8), then the other pieces and the empty places (9..15)
    const order = []; for (let j = 0; j < TZ; j++) for (let i = 0; i < TX; i++) order.push([i, j]); for (let i = 0; i < TX; i++) order.push([i, TZ]); for (let j = NZ - 1; j >= 0; j--) order.push([TX, j]);
    // falling icing sugar
    const nS = S.hq === false ? 350 : 700, fall = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.014, 0), new THREE.MeshBasicMaterial({ color: "#fffdf8" }), nS), fs = Array.from({ length: nS }, () => [lerp(x0(0) + 0.05, x0(TX) - 0.05, K()), lerp(z0(TZ) + 0.05, z0(0) - 0.05, K()), K(), 0.6 + 0.9 * K()]); fall.frustumCulled = false; fall.castShadow = false; A.add(fall);
    // bowl with cocoa and a wooden spoon behind the cake
    const bowl = new THREE.Group(); A.add(bowl); bowl.position.set(3.7, 0, -3.3); mesh(new THREE.LatheGeometry([[0.001, 0], [0.42, 0], [0.45, 0.06], [0.8, 0.28], [1.05, 0.72], [1.1, 0.95], [1.06, 0.96], [1.0, 0.74], [0.76, 0.34], [0.4, 0.14], [0.001, 0.12]].map((p) => new THREE.Vector2(...p)), 64), new THREE.MeshPhysicalMaterial({ color: "#e9e4d8", roughness: 0.25, clearcoat: 0.7 }), bowl); { const G = new THREE.CircleGeometry(1, 48), p = G.attributes.position; void p; const D = new THREE.SphereGeometry(0.99, 48, 16, 0, 6.2832, 0, Math.PI / 2); D.scale(1, 0.26, 1); mesh(D, real("m773Pulp", "#6a3a1e", { roughness: 1 }), bowl, 0, 0.68, 0); }
    // ---------------------------------------------------------------- eggs in a grey tray on blue boards
    const E = new THREE.Group(); scene.add(E); const deck = mesh(new THREE.PlaneGeometry(50, 36), real("m773Boards", "#7f9fae", { roughness: 0.7 }), E, 0, -0.42, -3); { deck.geometry.rotateX(-Math.PI / 2); }
    { const w = EX * P + 0.16, d = EZ * P + 0.16, n = 26, G = new THREE.PlaneGeometry(w, d, EX * n, EZ * n), p = G.attributes.position; G.rotateX(-Math.PI / 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.cos((x / P) * 2 * Math.PI + (EX % 2 ? 0 : Math.PI)), b = Math.cos((z / P) * 2 * Math.PI + (EZ % 2 ? 0 : Math.PI)), s = (a + b) / 2, edge = Math.max(Math.abs(x) - EX * P / 2, Math.abs(z) - EZ * P / 2) > -0.02; p.setY(i, edge ? -0.08 : 0.02 - 0.34 * smoothCup(s)); } G.computeVertexNormals(); mesh(G, real("m773Pulp", "#a9a294", { roughness: 0.95, side: THREE.DoubleSide }), E); const rim = std("#8f887b", { roughness: 0.95 }); for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(w + 0.04, 0.34, 0.03), rim, E, 0, -0.25, s * d / 2); mesh(new THREE.BoxGeometry(0.03, 0.34, d + 0.04), rim, E, s * w / 2, -0.25, 0); } }
    const eg = new THREE.LatheGeometry(Array.from({ length: 33 }, (_, i) => { const f = Math.PI * i / 32, y = -Math.cos(f), r = Math.sin(f) * (1 - 0.17 * y); return new THREE.Vector2(Math.max(0.0001, 0.36 * r), 0.47 * y); }), 40), eggs = [], mE = (c) => real("m773Egg", c, { roughness: 0.42, clearcoat: 0.18 }), shell = ["#efe1cb", "#e8d3b8", "#f4ead9"].map(mE), red = mE("#c8261c");
    for (let j = 0; j < EZ; j++) for (let i = 0; i < FULL; i++) { const g = new THREE.Group(); E.add(g); g.rotation.set((K() - 0.5) * 0.12, K() * 6, (K() - 0.5) * 0.12); const w = mesh(eg, shell[Math.floor(K() * 2.99)], g), r = j < RED ? mesh(eg, red, g) : null; eggs.push({ i, j, g, w, r }); }
    // red eggs end in columns 0 and 1; the white eggs that stood there take the free places
    const seats = [], free = []; for (let i = 0; i < RED; i++) for (let j = 0; j < EZ; j++) seats.push([i, j]); eggs.forEach((e) => { e.to = [e.i, e.j]; }); const goR = eggs.filter((e) => e.r && e.i >= RED), goW = eggs.filter((e) => !e.r && e.i < RED); goR.forEach((e, k) => { free.push([e.i, e.j]); e.to = [goW[k].i, goW[k].j]; e.n = k; }); goW.forEach((e, k) => { e.to = free[k]; e.n = k; }); void seats;
    const dE = dim(V(ex(0) - P / 2, 0.45, ez(EZ - 1) - 0.72), V(ex(FULL - 1) + P / 2, 0.45, ez(EZ - 1) - 0.72), BLUE, E, 0.03), dR = dim(V(ex(0) - 0.72, 0.45, ez(0) + P / 2), V(ex(0) - 0.72, 0.45, ez(RED - 1) - P / 2), "#b3231a", E, 0.03), t56 = fracTag("5", "6", "", BLUE, 0.92), t25 = fracTag("2", "5", "", "#b3231a", 0.92), third = [0, 1, 2].map(() => { const o = fracTag("1", "3", "", ORANGE, 0.92); E.add(o); return o; }), cutL = [1, 2].map((k) => dashed(V(-EX * P / 2 + k * 2 * P, 0.62, EZ * P / 2 + 0.15), V(-EX * P / 2 + k * 2 * P, 0.62, -EZ * P / 2 - 0.15), "#ffffff", E, { w: 0.03, front: true })); E.add(t56, t25); t56.position.set((ex(0) + ex(FULL - 1)) / 2, 0.5, ez(EZ - 1) - 0.85); t25.position.set(ex(0) - 1.25, 0.45, (ez(0) + ez(RED - 1)) / 2); third.forEach((o, k) => o.position.set(-EX * P / 2 + (2 * k + 1) * P, 0.7, ez(EZ - 1) - 0.72));
    // ---------------------------------------------------------------- window with a roller blind and a sliding shutter
    const W = buildWindow(S);
    const bgW = backdrop((g) => { g.fillStyle = "#c9c2b2"; g.fillRect(0, 0, 960, 540); });

    return function frame(k, t) {
      A.visible = k < 3; E.visible = k === 3; W.g.visible = k > 3; scene.background = k < 4 ? bgK : bgW;
      S.key.intensity = k < 3 ? 2.7 : k === 3 ? 2.6 : 1.9; S.key.position.set(k < 3 ? -5 : 5, 8, k < 3 ? 4 : k === 3 ? 4 : 9); S.key.color.set("#fff1dc"); S.hemi.intensity = k < 3 ? 0.7 : 0.8; S.rim.intensity = 0.8; S.fill.intensity = 0.55; scene.environmentIntensity = 0.6;
      if (k < 3) {
        const cutsX = [1, 2, 3, 4].map((c) => k === 2 ? 1 : k === 1 ? seg(t, 0.75 + c * 1.0, 1.35 + c * 1.0) : 0), cutsZ = [1, 2].map((c) => k === 2 ? seg(t, 0.25 + c * 1.0, 0.85 + c * 1.0) : 0), away = k === 2 ? 1 : k === 1 ? seg(t, 6.6, 8.6) : 0;
        cake.forEach(({ i, j, o }) => { const sx = cutsX.reduce((s, p, c) => s + (i > c ? p : -p), 0) / 2 * spread, sz = cutsZ.reduce((s, p, c) => s + (j > c ? -p : p), 0) / 2 * spread; o.position.set(sx + (i === TX ? 8 * away * away : 0), 0, sz); o.visible = !(i === TX && away > 0.995); });
        // knife: down and up at each cut; its handle stays out of the picture
        kn.visible = false; const chop = (n, first, step) => { const u = (t - first) / step, c = Math.max(0, Math.min(n - 1, Math.floor(u))), f = clamp(u - c), inn = 1 - seg(t, first - 0.75, first), out = seg(t, first + n * step - 0.1, first + n * step + 0.7); if (inn >= 1 || out >= 1) return null; return { c: lerp(c, c + (c < n - 1 ? 1 : 0), seg(f, 0.66, 1)), y: lerp(BH + 0.45, 0.02, seg(f, 0.04, 0.42) * (1 - seg(f, 0.48, 0.8))), saw: 0.22 * Math.sin(f * 14) * seg(f, 0.05, 0.2) * (1 - seg(f, 0.4, 0.5)), off: 6 * (inn + out) }; };
        if (k === 1) { const s = chop(4, 1.4, 1.0); if (s) { kn.visible = true; kn.rotation.set(0, -Math.PI / 2, 0); kn.position.set(x0(1 + s.c), s.y + s.off * 0.2, z0(NZ) - 0.75 + s.saw + s.off); } }
        if (k === 2) { const s = chop(2, 1.0, 1.0); if (s) { kn.visible = true; kn.rotation.set(0, 0, 0); kn.position.set(x0(0) - 0.7 + s.saw + s.off, s.y + s.off * 0.2, z0(1 + s.c)); } }
        crumbs.visible = away > 0.5; ghost.forEach((g, i) => g.show(k === 2 ? 1 : k === 1 ? seg(t, 8.4 + i * 0.3, 9.2 + i * 0.3) : 0)); gRow.forEach((g, i) => g.show(k === 2 ? seg(t, 3.0 + i * 0.3, 3.6 + i * 0.3) : 0));
        dX.userData.set(k === 2 ? 1 : k === 1 ? seg(t, 9.0, 10.2) : 0); show(t45, k === 2 ? 1 : k === 1 ? seg(t, 9.8, 10.5) : 0); dZ.userData.set(k === 2 ? seg(t, 6.0, 6.9) : 0); show(t23, k === 2 ? seg(t, 6.5, 7.1) : 0);
        uDust.value = k === 2 ? seg(t, 4.3, 6.6) : 0; fall.visible = k === 2 && t > 3.9 && t < 7.2;
        if (fall.visible) { const m = new THREE.Matrix4(); fs.forEach(([x, z, p, v], n) => { const T = lin(t, 3.9, 6.9) * 3 * v + p, u = T % 1, born = t - u / v, on = born > 3.9 && born < 6.2; m.makeTranslation(x, on ? lerp(8, BH, u * u * 0.3 + u * 0.7) : -9, z); fall.setMatrixAt(n, m); }); fall.instanceMatrix.needsUpdate = true; }
        nums.forEach((o, n) => { const a = n < GOT ? 7.6 + n * 0.2 : 9.5 + (n - GOT) * 0.2, [i, j] = order[n]; show(o, k === 2 ? seg(t, a, a + 0.25) * (n < GOT ? 1 : 1 - seg(t, 15.2, 15.7)) : 0); const sx = (i - 2) * spread, sz = (1 - j) * spread; o.position.set(x0(i) + C / 2 + sx, i === TX ? 0.1 : BH + 0.04, z0(j) - C / 2 + sz); });
      } else if (k === 3) {
        const paint = (e) => seg(t, 2.6 + (e.i + e.j * FULL) * 0.14, 3.0 + (e.i + e.j * FULL) * 0.14);
        eggs.forEach((e) => { const p = e.r ? paint(e) : 0, a = 8.7 + (e.n || 0) * 0.35 + (e.r ? 0 : 0.12), m = e.to[0] === e.i && e.to[1] === e.j ? 0 : seg(t, a, a + 1.2); e.w.visible = p < 0.5; if (e.r) e.r.visible = p >= 0.5; const hop = Math.sin(Math.PI * m); e.g.position.set(lerp(ex(e.i), ex(e.to[0]), m), 0.2 + 0.12 * Math.sin(Math.PI * p) + (e.r ? 1.25 : 0.62) * hop, lerp(ez(e.j), ez(e.to[1]), m)); });
        const off = 1 - seg(t, 8.3, 8.7); dE.userData.set(seg(t, 0.8, 1.8) * off); show(t56, seg(t, 1.4, 2.0) * off); dR.userData.set(seg(t, 3.6, 4.5) * off); show(t25, seg(t, 4.1, 4.7) * off); cutL.forEach((c, i) => c.show(seg(t, 11.3 + i * 0.3, 12.0 + i * 0.3))); third.forEach((o, i) => show(o, seg(t, i ? 99 : 12.0, i ? 100 : 12.6)));
      } else W.pose(k, t);
    };
  }
};
const smoothCup = (s) => { const p = clamp((s + 0.35) / 1.35); return p * p * (3 - 2 * p); };

// ------------------------------------------------------------------ the window: the opening is exactly SW x SW, centre at the origin
function buildWindow(S) {
  const g = new THREE.Group(), h = SW / 2, white = std("#f2efe6", { roughness: 0.45 }), wall = real("m773Wall", "#c9b89c", { roughness: 0.95 }); S.scene.add(g);
  // garden outside
  const view = mesh(new THREE.PlaneGeometry(9, 6.6), new THREE.MeshBasicMaterial({ toneMapped: false, map: backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#6fb0e0"); l.addColorStop(0.5, "#cfe6ef"); l.addColorStop(0.56, "#dfe9d6"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); const r = rng(23); c.filter = "blur(3px)"; c.fillStyle = "rgba(255,255,255,.85)"; for (let k = 0; k < 40; k++) { const x = (k % 4) * 260 + 40 + r() * 120, y = 90 + (k % 3) * 34 + r() * 26; c.beginPath(); c.ellipse(x, y, 40 + r() * 40, 12 + r() * 10, 0, 0, 7); c.fill(); }
    c.fillStyle = "#8fae98"; c.beginPath(); c.moveTo(0, 540); for (let x = 0; x <= 960; x += 40) c.lineTo(x, 268 - 26 * Math.sin(x * 0.008 + 0.6) - 12 * Math.sin(x * 0.021)); c.lineTo(960, 540); c.fill(); for (let k = 0; k < 260; k++) { const x = r() * 960, y = 306 + r() * 26, s = 14 + r() * 26; c.fillStyle = ["#4d7a3c", "#3f6a34", "#6a9448", "#5a8640"][k % 4]; c.beginPath(); c.arc(x, y - s * 0.5, s, 0, 7); c.fill(); } const q = c.createLinearGradient(0, 330, 0, 540); q.addColorStop(0, "#8fb552"); q.addColorStop(1, "#5f8f36"); c.fillStyle = q; c.fillRect(0, 326, 960, 220);
    for (let k = 0; k < 420; k++) { const y = 345 + Math.pow(r(), 0.7) * 190, s = 1.5 + (y - 330) * 0.025; c.fillStyle = ["#f4d23c", "#ffffff", "#e8584a", "#f0a0c0"][k % 4]; c.beginPath(); c.arc(r() * 960, y, s, 0, 7); c.fill(); } }) }), g, 0, 0.1, -1.6); view.castShadow = view.receiveShadow = false;
  // wall with the opening, reveal, frame, sill
  const T = 7, w = new THREE.Shape(); w.moveTo(-T, -T); w.lineTo(T, -T); w.lineTo(T, T); w.lineTo(-T, T); w.closePath(); const o = new THREE.Path(); o.moveTo(-h, -h); o.lineTo(-h, h); o.lineTo(h, h); o.lineTo(h, -h); o.closePath(); w.holes.push(o); const WG = new THREE.ExtrudeGeometry(w, { depth: 0.5, bevelEnabled: false }); WG.translate(0, 0, -0.55); mesh(WG, wall, g);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.2, SW + 0.4, 0.1), white, g, s * (h + 0.1), 0, 0); mesh(new THREE.BoxGeometry(SW, 0.2, 0.1), white, g, 0, s * (h + 0.1), 0); } mesh(new THREE.BoxGeometry(SW + 0.9, 0.12, 0.55), white, g, 0, -h - 0.22, 0.2);
  const pane = mesh(new THREE.PlaneGeometry(SW, SW), new THREE.MeshPhysicalMaterial({ color: "#eaf6fa", roughness: 0.03, transparent: true, opacity: 0.10, clearcoat: 1, depthWrite: false }), g, 0, 0, -0.4); pane.castShadow = false; pane.renderOrder = 2;
  // roller blind: comes down inside the opening
  const cloth = mesh(new THREE.PlaneGeometry(SW - 0.01, SW), real("m773Linen", "#d8c39a", { roughness: 0.9, side: THREE.DoubleSide, emissive: "#6b5326", emissiveIntensity: 0.35 }), g, 0, 0, -0.16), roll = mesh(cyl(0.075, 0.075, SW - 0.02, 24), std("#c9b48c", { roughness: 0.8 }), g, 0, h - 0.06, -0.24), bar = mesh(new THREE.BoxGeometry(SW - 0.01, 0.07, 0.06), std("#8a6a45", { roughness: 0.5 }), g, 0, 0, -0.16); roll.rotation.z = Math.PI / 2;
  // sliding shutter on a steel rail in front of the wall
  const PW = 2.4, PH = SW + 0.36, sh = new THREE.Group(), steel = std("#2b2e31", { metalness: 0.7, roughness: 0.42 }), teal = real("m773Shut", "#2f7f7a", { roughness: 0.6 }), lath = real("m773Wall", "#2a726d", { roughness: 0.6 }); g.add(sh); mesh(new THREE.BoxGeometry(PW, PH, 0.07), teal, sh, -PW / 2, 0, 0.17); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(PW - 0.02, 0.26, 0.05), lath, sh, -PW / 2, s * (PH / 2 - 0.3), 0.225);
  { const L = Math.hypot(PW - 0.3, PH - 0.9), d = mesh(new THREE.BoxGeometry(L, 0.24, 0.045), lath, sh, -PW / 2, 0, 0.222); d.rotation.z = Math.atan2(PH - 0.9, PW - 0.3); } for (const x of [-0.4, -PW + 0.4]) { mesh(new THREE.BoxGeometry(0.1, 0.62, 0.03), steel, sh, x, PH / 2 + 0.05, 0.225); const r = mesh(cyl(0.13, 0.13, 0.05, 28), steel, sh, x, PH / 2 + 0.36, 0.17); r.rotation.x = Math.PI / 2; } mesh(new THREE.BoxGeometry(10, 0.09, 0.035), steel, g, -1.4, h + 0.18 + 0.19, 0.14);
  // measures
  const z = 0.32, mk = (part) => { const m = new THREE.Group(); g.add(m); const cx = h - SW * part[0], cy = -h + SW * part[1], a = dim(V(cx, -h - 0.52, z + 0.2), V(h, -h - 0.52, z + 0.2), BLUE, m, 0.03), b = dim(V(h + 0.42, -h, z), V(h + 0.42, cy, z), ORANGE, m, 0.03); return { m, a, b, cx, cy }; };
  const m1 = mk(WIN), m2 = mk(QW), lab = (a, b, c) => { const q = fracTag(a, b, "", c, 0.86); g.add(q); return q; }, a1 = lab("2", "3", BLUE), b1 = lab("2", "3", ORANGE), a2 = lab("4", "5", BLUE), b2 = lab("1", "2", ORANGE);
  a1.position.set((m1.cx + h) / 2, -h - 0.42, z + 0.3); a2.position.set((m2.cx + h) / 2, -h - 0.42, z + 0.3); b1.position.set(h + 0.95, (m1.cy - h) / 2, z); b2.position.set(h + 0.95, (m2.cy - h) / 2, z);
  const lines = [1, 2].flatMap((n) => [dashed(V(-h + n * SW / 3, -h, 0.26), V(-h + n * SW / 3, h, 0.26), "#ffffff", g, { w: 0.02, front: true }), dashed(V(-h, -h + n * SW / 3, 0.26), V(h, -h + n * SW / 3, 0.26), "#ffffff", g, { w: 0.02, front: true })]), lq = [...[1, 2, 3, 4].map((n) => dashed(V(-h + n * SW / 5, -h, 0.26), V(-h + n * SW / 5, h, 0.26), "#ffffff", g, { w: 0.02, front: true })), dashed(V(-h, 0, 0.26), V(h, 0, 0.26), "#ffffff", g, { w: 0.02, front: true })];
  const n1 = [0, 1, 2, 3].map((k) => { const q = tag(String(k + 1), "#ffffff", 0.46, { bg: ORANGE }); g.add(q); q.position.set(-h + (1.5 + (k % 2)) * SW / 3, -h + (1.5 - Math.floor(k / 2)) * SW / 3, 0.2); return q; }), n2 = [0, 1, 2, 3].map((k) => { const q = tag(String(k + 1), "#ffffff", 0.46, { bg: ORANGE }); g.add(q); q.position.set(-h + (1.5 + k) * SW / 5, -h + SW / 4, 0.2); return q; });
  return { g, pose(k, t) {
    const part = k === 4 ? WIN : QW, p = k === 4 ? seg(t, 0.4, 2.6) : 1, q = k === 4 ? seg(t, 1.6, 3.8) : 1, len = SW * (1 - part[1]) * p + 0.1 * (1 - p); cloth.scale.y = len / SW; cloth.position.y = h - len / 2; bar.position.y = h - len + 0.035; sh.position.x = lerp(-h - 0.35, -h + SW * (1 - part[0]), q);
    m1.m.visible = k === 4; m2.m.visible = k === 5; [a1, b1, a2, b2].forEach((o) => show(o, 0)); const u = k === 4 ? [3.6, 4.4] : [0.9, 1.6], M = k === 4 ? m1 : m2, A = k === 4 ? a1 : a2, B = k === 4 ? b1 : b2; M.a.userData.set(seg(t, u[0], u[0] + 0.9)); show(A, seg(t, u[0] + 0.5, u[0] + 1.1)); M.b.userData.set(seg(t, u[1], u[1] + 0.9)); show(B, seg(t, u[1] + 0.5, u[1] + 1.1));
    lines.forEach((l, i) => l.show(k === 4 ? seg(t, 6.4 + (i >> 1) * 0.4, 7.4 + (i >> 1) * 0.4) : 0)); n1.forEach((o, i) => show(o, k === 4 ? seg(t, 8.2 + i * 0.3, 8.5 + i * 0.3) : 0)); lq.forEach((l, i) => l.show(k === 5 ? seg(t, 10.6 + i * 0.12, 11.3 + i * 0.12) : 0)); n2.forEach((o, i) => show(o, k === 5 ? seg(t, 11.6 + i * 0.25, 11.9 + i * 0.25) : 0));
  } };
}

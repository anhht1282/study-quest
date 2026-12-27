// Film "How high is the water now?" - Mathematics 8, topic 10.2 Using a multiplier.
// Two fountain jets, one keeps the original height; a bicycle in a sale; a hot-air balloon. Heights and price bars are drawn to scale.
import { THREE, V, clamp, lerp, seg, rng, real, LOOKS, mesh, cyl, std, arrow, showArrow } from "./core.js";
import { tex, tag, dim, show } from "./m7-1-6.js";
import { fr } from "./m7-7-3.js";
import { sky, tile, grassTile, tufts } from "./m8-5-1.js";
import { rbox, lathe } from "./lab-emag.js";
import { bars } from "./s8-3-4.js";
import { leafTree } from "./m7-1-3.js";
import { leafBall } from "./m7-10-2.js";
import { bicycle, bikeWheel } from "./m8-8-2.js";
import { flame } from "./lab-metalacid.js";
import { shade, many } from "./m8-2-4.js";

const BLUE = "#1766b0", OR = "#c2410c", DARK = "#17222d", TAU = Math.PI * 2, F = "'Segoe UI', system-ui, -apple-system, sans-serif", nr = (x) => Math.round(x * 1000) / 1000;
// ---- fountain, m
const H0 = 5, UPP = 40, DNP = 30, M1 = nr(1 + UPP / 100), M2 = nr(1 - DNP / 100), H1 = nr(H0 * M1), H2 = nr(H0 * M2), U = 0.62;   // 1.4 -> 7 m, 0.7 -> 3.5 m
// ---- bicycle, dollars
const P0 = 240, P1 = 204, MP = nr(P1 / P0), OFF = nr(100 - 100 * MP);   // 0.85, 15 %
// ---- balloon, m
const B0 = 60, BUP = 35, MB = nr(1 + BUP / 100), B1 = nr(B0 * MB), UB = 1 / 15;   // 1.35, 81 m

LOOKS.m8102Water = `float a = vn(q * vec3(2.4, 1., 3.2)), b = vn(q * vec3(7., 1., 9.) + 3.); hgt = .05 * a + .018 * b; tint = vec3(.86 + .22 * a);`;
LOOKS.m8102Stone = `float n = fbm(q * 1.9), s = vn(q * 34.), a = fract(atan(q.z, q.x) * 6.366), j = smoothstep(.0, .02, min(a, 1. - a)); hgt = .010 * n + .004 * s + .012 * j; tint = vec3(.78 + .34 * n) * (.93 + .1 * s) * (.80 + .20 * j);`;
LOOKS.m8102Hedge = `vec2 c = cells(q * 7.); float n = fbm(q * 1.6); hgt = .05 * (1. - c.x); tint = mix(vec3(.55, .62, .45), vec3(1.18, 1.15, .9), (1. - c.x) * .75 + .4 * n) * (.75 + .4 * n);`;
LOOKS.m8102Floor = `float n = fbm(q * .8), s = vn(q * 30.); hgt = .002 * s; tint = vec3(.86 + .22 * n) * (.97 + .05 * s);`;
LOOKS.m8102Wicker = `float a = sin(q.x * 70. + 3.14 * floor(q.y * 22.)) * sin(q.z * 70. + 3.14 * floor(q.y * 22.) + 1.57), b = abs(fract(q.y * 22.) - .5); hgt = .010 * a - .012 * b; tint = vec3(.80 + .22 * a) * (1.1 - .5 * b);`;

export default {
  id: "m8-10-2", book: "8", sec: "10.2", poster: 2, title: { en: "How high is the water now?", vi: "Tăng hoặc giảm phần trăm chỉ bằng một phép nhân" },
  scenes: [
    { name: "Question", dur: 9, en: "Two water jets are 5 metres high. One rises by 40%. How high is it now?", vi: "Hai tia nước cao bằng nhau: 5 m. Máy bơm bên phải mạnh lên, tia nước cao thêm 40%.", caps: [[0.7, 9, `${H0} m high, then <b>${UPP}% more</b>. How high now?`]],
      cam: [[0, [-4.6, 1.7, 10.2], [-0.2, 2.1, 0]], [9, [0.4, 2.3, 11.6], [0, 2.15, 0]]] },
    { name: "One percentage", dur: 13, flow: true, en: "The original is 100%. A 40% increase makes it 140%, or 1.4 times the original.", vi: "Chiều cao ban đầu là 100%. Tăng 40% thì chiều cao mới bằng 140% chiều cao cũ, tức là 1.4 lần.", caps: [[0.6, 4.4, `Original height: ${H0} m = <b class='lo'>100%</b>`], [4.7, 13, `<b class='lo'>100%</b> + <b class='hi'>${UPP}%</b> = <b>${100 + UPP}%</b> = <b class='big'>${M1}</b>`]],
      cam: [[0, [0.4, 2.3, 11.6], [0, 2.15, 0]], [13, [-0.6, 2.4, 11.4], [0, 2.15, 0]]] },
    { name: "Multiplier", dur: 11, flow: true, en: "We call 1.4 the multiplier. Original value times multiplier gives the new value, in just one calculation.", vi: "1.4 gọi là số nhân (multiplier). Giá trị ban đầu × số nhân = giá trị mới: chỉ một phép tính.", caps: [[0.6, 4.4, `The <b>multiplier</b> is ${M1}.`], [4.7, 11, `Original × multiplier: ${H0} × ${M1} = <b class='big'>${H1} m</b>`]],
      cam: [[0, [-0.6, 2.4, 11.4], [0, 2.15, 0]], [11, [0.7, 2.5, 11.4], [0, 2.15, 0]]] },
    { name: "Decrease", dur: 15.5, flow: true, en: "Now decrease by 30%. That leaves 70%, so the multiplier is 0.7. It is less than 1 because the jet gets lower.", vi: "Giảm 30% thì còn lại 100% − 30% = 70%. Số nhân là 0.7, nhỏ hơn 1.", caps: [[0.6, 4.6, `Now <b>decrease</b> ${H0} m by <b class='hi'>${DNP}%</b>.`], [4.9, 9.6, `<b class='lo'>100%</b> − <b class='hi'>${DNP}%</b> = ${100 - DNP}% = <b>${M2}</b>`], [9.9, 15.5, `<b>Multiplier</b> ${M2}: ${H0} × ${M2} = <b class='big'>${H2} m</b>`]],
      cam: [[0, [1.6, 2.0, 10.6], [0, 1.75, 0]], [15.5, [-0.7, 2.1, 10.2], [0, 1.7, 0]]] },
    { name: "Find the multiplier", dur: 16, flow: true, en: "To find a multiplier, divide the new price by the old price. Here it is 0.85. That means 85%, so the price is 15% lower.", vi: "Biết giá cũ và giá mới: số nhân = giá mới ÷ giá cũ. 0.85 là 85%, nên giá giảm 15%.", caps: [[0.6, 4.6, `Old price <b>$${P0}</b>, new price <b>$${P1}</b>.`], [4.9, 10.2, `<b>Multiplier</b> = ${fr("new value", "original value")} = ${fr(P1, P0)} = <b>${MP}</b>`], [10.5, 16, `${MP} = ${nr(MP * 100)}%: a <b class='big'>${OFF}% decrease</b>`]],
      cam: [[0, [-3.0, 2.5, 10.4], [0.4, 2.35, 0]], [5, [0.2, 2.7, 12.0], [0.4, 2.3, 0]], [16, [1.2, 2.7, 11.8], [0.5, 2.3, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "A balloon is 60 metres high and rises by 35%. Which number do you multiply by?", ans: "Right! The multiplier is 1.35.", vi: "Khinh khí cầu đang ở độ cao 60 m, sẽ bay cao thêm 35%. Nhân với số nào?", caps: [[0.6, 10, `Balloon: ${B0} m, up ${BUP}%. <b>× 0.35</b>, <b>× ${MB}</b> or <b>× 3.5</b>?`], [10.5, 14, `100% + ${BUP}%: ${B0} × ${MB} = <b class='big'>${B1} m</b>`]],
      cam: [[0, [-2.0, 1.4, 14.6], [0.2, 3.1, 0]], [9.4, [0.4, 1.6, 15.4], [0.2, 3.35, 0]], [12.4, [1.0, 1.8, 18.2], [0.2, 3.85, 0]], [14, [1.2, 1.8, 18.2], [0.2, 3.85, 0]]] }
  ],
  async build(S) {
    const { scene } = S; S.camera.far = 480; S.camera.updateProjectionMatrix(); const sk = sky(scene, { haze: "#d9e6ea", r: 400, seed: 21, cloud: 0.6 }), fog = scene.fog = new THREE.Fog("#d9e6ea", 40, 240), W = garden(S), K = shop(S), B = balloon(S), bg = new THREE.Color("#d8d3c8");
    return function frame(k, t, time) {
      const w = k < 4, s = k === 4; W.g.visible = w; K.g.visible = s; B.g.visible = k === 5; sk.visible = !s; scene.background = s ? bg : null; fog.near = k === 5 ? 60 : 40; shade(S, k === 5 ? 12 : 8);
      S.key.color.set(s ? "#fff4e6" : "#fff0d6"); S.key.intensity = s ? 2.3 : 3.0; S.key.position.set(s ? -4 : 6, s ? 9 : 9, s ? 9 : 6); S.hemi.intensity = s ? 0.8 : 0.8; S.rim.intensity = 0.7; S.fill.intensity = 0.5; scene.environmentIntensity = s ? 0.6 : 0.5;
      if (w) W.pose(k, t, time); else if (s) K.pose(t); else B.pose(t, time);
    };
  }
};

// ------------------------------------------------------------------ a jet of water: column, falling water and drops; set(height, time)
export function jet(parent, x, seed) {
  const g = new THREE.Group(), J = rng(seed); parent.add(g); g.position.x = x; const pl = new THREE.PlaneGeometry(2, 1, 1, 1); pl.translate(0, 0.5, 0);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uH: { value: 1 }, uS: { value: seed } },
    vertexShader: "varying vec2 vP; uniform float uH; void main() { vP = vec2(position.x, position.y); vec3 c = (modelMatrix * vec4(0., 0., 0., 1.)).xyz, r = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * .8 + vec3(0., position.y * uH, 0.), 1.); }",
    fragmentShader: `varying vec2 vP; uniform float uT, uH, uS;
      float h2(vec2 p) { p = fract(p * vec2(.3183, .3678) + .1); p *= 17.; return fract(p.x * p.y * (p.x + p.y) * 7.); }
      float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      void main() { float x = vP.x * .62, v = vP.y, y = v * uH, a = 0., br = 0.; 
        for (int i = 0; i < 3; i++) { float up = i == 0 ? 1. : -1., f = float(i); float w = i == 0 ? mix(.045, .13, v * v) : (.10 + .11 * f) * sqrt(max(0., 1. - pow(v, 3.5))) + .03, sp = i == 0 ? 6. : 3.2;
          float n = n2(vec2(x * (22. - 5. * f) + f * 9. + uS, y * (2.2 + f) - up * uT * sp)), d = abs(x + .03 * (n - .5)) / w, e = smoothstep(1., .25, d) * smoothstep(.12 + .20 * f, .75, n + .35 - .25 * f); e *= i == 0 ? .95 : (.62 - .15 * f); a = a + (1. - a) * e; br += e * n; }
        a *= smoothstep(1., .965, v + .05 * n2(vec2(x * 30., uT * 5.)) - .02); vec3 c = mix(vec3(.52, .70, .80), vec3(1.), clamp(.45 + .7 * br, 0., 1.)); gl_FragColor = vec4(c, a * .92);\n#include <colorspace_fragment>\n }` });
  const o = new THREE.Mesh(pl, m); o.frustumCulled = false; o.renderOrder = 7; g.add(o); mesh(lathe([[0.16, 0], [0.12, 0.05], [0.07, 0.16], [0.05, 0.2], [0, 0.2]], 24), std("#a9853f", { metalness: 0.8, roughness: 0.35 }), g, 0, -0.05, 0);
  const N = 420, D = new THREE.InstancedMesh(new THREE.SphereGeometry(0.017, 6, 5), new THREE.MeshStandardMaterial({ color: "#eef8fc", roughness: 0.1, transparent: true, opacity: 0.85 }), N), P = Array.from({ length: N }, () => ({ p: J(), a: J() * TAU, r: 0.12 + 0.42 * J() ** 1.5, s: 0.5 + J() * 0.9, top: 0.72 + 0.3 * J() })), M = new THREE.Matrix4(); D.frustumCulled = false; g.add(D);
  const rings = Array.from({ length: 5 }, (_, i) => { const q = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 6, 60), new THREE.MeshBasicMaterial({ color: "#e8f6fa", transparent: true, depthWrite: false })); q.rotation.x = Math.PI / 2; q.position.y = 0.02; g.add(q); return { q, d: i / 5 }; }), foam = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.75, map: tex(128, 128, (c) => { const l = c.createRadialGradient(64, 64, 4, 64, 64, 64); l.addColorStop(0, "rgba(255,255,255,1)"); l.addColorStop(0.5, "rgba(240,250,252,.55)"); l.addColorStop(1, "rgba(230,245,250,0)"); c.fillStyle = l; c.fillRect(0, 0, 128, 128); }) })); foam.rotation.x = -Math.PI / 2; foam.position.y = 0.025; g.add(foam);
  return { g, set(h, time) { m.uniforms.uT.value = time; m.uniforms.uH.value = h; const T = 1.1 * Math.sqrt(h / 3); P.forEach((d, i) => { const q = (time / T + d.p) % 1, y = d.top * h * (1 - q * q), r = d.r * (0.25 + q) * Math.sqrt(h / 3); M.makeScale(d.s, d.s * 1.5, d.s); M.setPosition(r * Math.cos(d.a), y, r * Math.sin(d.a)); D.setMatrixAt(i, M); }); D.instanceMatrix.needsUpdate = true; rings.forEach(({ q, d }) => { const u = (time * 0.45 + d) % 1; q.scale.set(0.3 + 1.3 * u, 0.3 + 1.3 * u, 1); q.material.opacity = 0.55 * (1 - u) * Math.min(1, u * 5); }); } };
}
function garden(S) {
  const g = new THREE.Group(), J = rng(19), hq = S.hq !== false; S.scene.add(g); const gt = grassTile(); gt.repeat.set(70, 60); const lawn = mesh(new THREE.PlaneGeometry(300, 240), new THREE.MeshStandardMaterial({ map: gt, color: "#c3d5a4", roughness: 1 }), g, 0, -0.42, -60); lawn.geometry.rotateX(-Math.PI / 2);
  const gv = tile(512, (c, n, R) => { c.fillStyle = "#d2c3a2"; c.fillRect(0, 0, n, n); for (let k = 0; k < 7000; k++) { c.fillStyle = ["#e2d5b8", "#c2b18e", "#d9caa9", "#b6a583"][k % 4]; c.fillRect(R() * n, R() * n, 2 + R() * 3, 2 + R() * 2); } }, 14); gv.repeat.set(12, 7); const path = mesh(new THREE.PlaneGeometry(60, 13), new THREE.MeshStandardMaterial({ map: gv, roughness: 1 }), g, 0, -0.40, 1.2); path.geometry.rotateX(-Math.PI / 2);
  // round stone basin
  const st = real("m8102Stone", "#d8ccb4", { roughness: 0.8 }), R0 = 5.0, sz = 0.52, ba = new THREE.Group(); g.add(ba); ba.scale.z = sz; const rim = mesh(lathe([[R0 - 0.02, -0.5], [R0, 0.02], [R0 + 0.02, 0.16], [R0 + 0.1, 0.22], [R0 + 0.5, 0.22], [R0 + 0.58, 0.14], [R0 + 0.5, 0.04], [R0 + 0.42, -0.1], [R0 + 0.42, -0.42]].reverse(), 120), st, ba); void rim; const wt = mesh(new THREE.CircleGeometry(R0 + 0.02, 90), real("m8102Water", "#2f7f8c", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.3 }), ba, 0, 0, 0); wt.geometry.rotateX(-Math.PI / 2); wt.castShadow = false;
  // clipped hedge, trees behind it, flower pots
  const hd = real("m8102Hedge", "#4f7f38", { roughness: 1 }); mesh(new THREE.BoxGeometry(60, 1.9, 1.2), hd, g, 0, 0.5, -6.6); for (const x of [-7.4, 7.4]) { mesh(new THREE.BoxGeometry(1.5, 3.4, 1.5), hd, g, x, 1.2, -6.4); mesh(new THREE.ConeGeometry(1.02, 1.3, 4), hd, g, x, 3.5, -6.4).rotation.y = Math.PI / 4; }
  for (let k = 0; k < 9; k++) { const o = leafTree(g, (k - 4) * 4.6 + J() * 1.4, -11 - J() * 3, 3.6 + J() * 1.0, k + 2, hq ? 900 : 450); o.position.y = -0.4; }
  { const LG = leafBall(), L = []; for (let k = 0; k < 46; k++) { const s = 2.4 + 2 * J(); L.push([V((k / 46 - 0.5) * 90, 0.8 + 2 * J(), -26 - 6 * J()), [J() * 6, J() * 6, 0], V(s, s, s), ["#66914a", "#557f3c", "#7aa353"][k % 3]]); } many(LG, real("m8102Floor", "#ffffff", { roughness: 1 }), L, g); }
  { const pot = lathe([[0, 0], [0.2, 0], [0.22, 0.05], [0.12, 0.12], [0.14, 0.2], [0.36, 0.5], [0.42, 0.52], [0.42, 0.58], [0.34, 0.56], [0, 0.5]], 40), fl = new THREE.IcosahedronGeometry(0.055, 1), L = [], G2 = []; for (const x of [-5.6, 5.6]) for (const z of [-3.6]) { const o = mesh(pot, st, g, x, -0.4, z); o.scale.setScalar(1.5); for (let k = 0; k < 90; k++) { const a = J() * TAU, b = Math.acos(J()), r = 0.62; (k % 3 ? L : G2).push([V(x + r * Math.sin(b) * Math.cos(a), 0.42 + r * 0.75 * Math.cos(b), z + r * Math.sin(b) * Math.sin(a)), [J(), J(), 0], 1.2 + J() * 0.8, k % 3 ? ["#d9343f", "#e85a63"][k % 2] : "#5d8f3d"]); } const lb = mesh(leafBall(), hd, g, x, 0.42, z); lb.scale.set(0.58, 0.42, 0.58); } many(fl, std("#ffffff", { roughness: 0.8 }), [...L, ...G2], g); }
  // jets, measuring posts (every piece is 10 %)
  const xs = [-2.15, 1.35], jt = xs.map((x, i) => jet(g, x, 5 + i * 8)), n = 10 + UPP / 10, sH = H0 * U / 10, post = xs.map((x) => Array.from({ length: n }, (_, j) => { const old = j < 10, c = old ? "#2f7fd0" : "#ef7d1a", o = mesh(rbox(0.2, sH - 0.022, 0.1, 0.02, 0.015), std(c, { roughness: 0.45, emissive: c, emissiveIntensity: 0.25 }), g, x - 0.85, (j + 0.5) * sH, 0.35); return o; })), ghost = post[1].map((o) => { const m = std("#ef7d1a", { transparent: true, opacity: 0.38, depthWrite: false }); const q = mesh(o.geometry, m, g); q.position.copy(o.position); q.castShadow = false; return q; });
  const z = 0.4, mk = (x, a, b, col, s, c, h = 0.42) => { const d = dim(V(x, a * U, z), V(x, b * U, z), col, g, 0.024), l = tag(s, c, h); g.add(l); l.position.set(x + 0.52, (a + b) / 2 * U, z); return (p) => { d.userData.set(p); show(l, clamp(p * 2 - 1)); }; }, xm = 0.72, A5 = mk(xs[0] + xm, 0, H0, "#ffffff", H0 + " m", DARK), B7 = mk(xs[1] + xm, 0, H1, "#ffffff", H1 + " m", OR, 0.5), B5 = mk(xs[1] + xm, 0, H0, "#ffffff", H0 + " m", DARK), B3 = mk(xs[1] + xm, 0, H2, "#ffffff", H2 + " m", OR, 0.5);
  const T = (s, c, x, y, h = 0.42) => { const o = tag(s, c, h); g.add(o); o.position.set(x, y * U, z + 0.05); return o; }, p1 = T("100%", BLUE, xs[0] - 1.45, H0 * 0.5), p2 = T("100%", BLUE, xs[1] - 1.42, H0 * 0.42), p3 = T(UPP + "%", OR, xs[1] - 1.42, H0 + (H1 - H0) / 2), p4 = T(100 - DNP + "%", BLUE, xs[1] - 1.42, H2 * 0.42), p5 = T("− " + DNP + "%", OR, xs[1] - 1.5, (H0 + H2) / 2);
  const mid = (a, b) => (xs[0] + xs[1]) / 2 + a * 0 + b * 0, a1 = arrow(V(xs[0] + 0.25, H0 * U + 0.12, z), V(xs[1] - 0.35, H1 * U + 0.05, z), "#ffd43b"), a2 = arrow(V(xs[0] + 0.25, H0 * U + 0.1, z), V(xs[1] - 0.3, H2 * U + 0.1, z), "#ffd43b"), x1 = tag("× " + M1, DARK, 0.56, { bg: "#ffd43b" }), x2 = tag("× " + M2, DARK, 0.56, { bg: "#ffd43b" }); g.add(a1, a2, x1, x2); x1.position.set(mid(0, 0) - 0.3, (H0 + H1) / 2 * U + 0.55, z); x2.position.set(mid(0, 0) + 0.1, (H0 + H2) / 2 * U + 0.75, z);
  return { g, pose(k, t, time) {
    const h = k === 0 ? lerp(H0, H1, seg(t, 2.8, 6.2)) : k < 3 ? H1 : lerp(H0, H2, seg(t, 1.4, 4.4)), pp = k === 0 ? 0 : 1; jt[0].set(H0 * U, time + 3); jt[1].set(h * U, time);
    post[0].forEach((o, j) => { o.visible = j < 10 && (k === 0 ? false : k === 1 ? t > 0.8 + j * 0.12 : true); }); post[1].forEach((o, j) => { const lim = k === 3 ? 10 - DNP / 10 : n; o.visible = pp > 0 && (k === 1 ? t > (j < 10 ? 2.2 + j * 0.12 : 5.0 + (j - 10) * 0.35) : k === 3 ? j < 10 && (j < lim || t < 5.6) : true); ghost[j].visible = k === 3 && j < 10 && j >= lim && t >= 5.6; });
    A5(k === 0 ? seg(t, 0.8, 1.8) : 1); B5(k === 0 ? seg(t, 1.1, 2.1) * (1 - seg(t, 2.5, 2.9)) : k === 3 ? 1 - seg(t, 1.0, 1.4) : 0); B7(k === 2 ? seg(t, 6.0, 7.2) : 0); B3(k === 3 ? seg(t, 11.4, 12.4) : 0);
    show(p1, k === 0 ? 0 : k === 1 ? seg(t, 2.0, 2.6) : 1); show(p2, k === 1 ? seg(t, 3.4, 4.0) : k === 2 ? 1 : 0); show(p3, k === 1 ? seg(t, 6.2, 6.8) : k === 2 ? 1 - seg(t, 0.8, 1.2) : 0); show(p5, k === 3 ? seg(t, 5.8, 6.4) * (1 - seg(t, 9.8, 10.2)) : 0); show(p4, k === 3 ? seg(t, 7.0, 7.6) : 0);
    showArrow(a1, k === 2 ? seg(t, 1.2, 2.4) : 0); show(x1, k === 2 ? seg(t, 2.2, 2.9) : 0); showArrow(a2, k === 3 ? seg(t, 10.2, 11.2) : 0); show(x2, k === 3 ? seg(t, 11.0, 11.6) : 0);
  } };
}

// ------------------------------------------------------------------ bicycle shop: the price bar is 1 unit = 40 dollars
function shop(S) {
  const g = new THREE.Group(); S.scene.add(g); const fl = mesh(new THREE.BoxGeometry(40, 0.2, 14), real("m8102Floor", "#b9b2a6", { roughness: 0.35, clearcoat: 0.4 }), g, 0, -0.35, 1); fl.castShadow = false; const wl = mesh(new THREE.BoxGeometry(40, 16, 0.2), real("m824Brick", "#f1efe8", { roughness: 0.9 }), g, 0, 7, -2.6); wl.castShadow = false;
  const wd = real("wood", "#c99a63", { roughness: 0.5 }); mesh(rbox(7.6, 0.24, 2.4, 0.06, 0.04), wd, g, 0.1, -0.13, -0.3); const b = bicycle(g, "#1d8a86"); b.g.scale.setScalar(0.92); b.g.position.set(-1.65, 0, -0.3); b.g.rotation.y = 0.0; b.front.rotation.z = 0.4;
  for (const [x, y, s] of [[-6.2, 3.0, 0.95], [6.9, 3.6, 0.95], [6.6, 1.35, 0.8]]) { const w = bikeWheel(g); w.scale.setScalar(s); w.position.set(x, y, -2.35); mesh(cyl(0.05, 0.05, 0.4, 14), std("#30353a"), g, x, y + s * 0.8, -2.4).rotation.x = Math.PI / 2; }
  // price card on a stand
  const card = (draw) => { const o = mesh(new THREE.PlaneGeometry(1.9, 1.5), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.6, map: tex(570, 450, draw) }), g, 4.35, 1.85, 0.36); o.castShadow = false; o.rotation.y = -0.12; return o; }; const fr0 = mesh(rbox(2.05, 1.65, 0.08, 0.06, 0.03), std("#b3271e", { roughness: 0.4 }), g, 4.35, 1.85, 0.3); fr0.rotation.y = -0.12; const pole = std("#8d959a", { metalness: 0.8, roughness: 0.3 }); mesh(cyl(0.05, 0.05, 1.3, 16), pole, g, 4.35, 0.42, 0.26); mesh(cyl(0.5, 0.55, 0.07, 40), pole, g, 4.35, -0.21, 0.26);
  const W = (c, s, y, px, col) => { c.fillStyle = col; c.font = "800 " + px + "px " + F; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 285, y); }, bgc = (c) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 570, 450); }; const c0 = card((c) => { bgc(c); W(c, "$" + P0, 235, 210, DARK); }), c1 = card((c) => { bgc(c); W(c, "$" + P0, 110, 120, "#6b7278"); c.strokeStyle = "#d3241c"; c.lineWidth = 14; c.beginPath(); c.moveTo(130, 135); c.lineTo(440, 85); c.stroke(); W(c, "$" + P1, 300, 210, "#c2241a"); }); c1.position.z = 0.365;
  // painted price bar on the wall
  const k = 1 / 40, x0 = -P0 * k / 2, y = 4.05, z = -1.0, bar = (a, b, c) => mesh(rbox((b - a) * k, 0.42, 0.14, 0.03, 0.02), std(c, { roughness: 0.4, emissive: c, emissiveIntensity: 0.15 }), g, x0 + (a + b) / 2 * k, y, z), full = bar(0, P1, "#2f7fd0"), cut = bar(P1, P0, "#ef7d1a"); cut.material.transparent = true; const back = mesh(rbox(P0 * k + 0.3, 0.7, 0.06, 0.05, 0.02), std("#39444d", { roughness: 0.6 }), g, 0, y, z - 0.12); for (const s of [-1, 1]) mesh(cyl(0.015, 0.015, 3.4, 8), pole, g, s * 2.6, y + 2.0, z - 0.12); void back; void full;
  const t0 = tag(`$${P0} = 100%`, BLUE, 0.46), t1 = tag(`$${P1} = ${nr(MP * 100)}%`, BLUE, 0.46), t2 = tag("− " + OFF + "%", OR, 0.46); g.add(t0, t1, t2); t0.position.set(0, y + 0.62, z + 0.2); t1.position.set(x0 + P1 * k / 2, y - 0.58, z + 0.2); t2.position.set(x0 + (P0 + P1) / 2 * k + 0.15, y - 0.58, z + 0.2);
  return { g, pose(t) { const n = seg(t, 2.6, 3.2); show(c1, n); c0.visible = n < 0.99; cut.material.opacity = 1 - 0.55 * seg(t, 5.2, 6.2); show(t0, seg(t, 0.9, 1.5)); show(t1, seg(t, 9.0, 9.7)); show(t2, seg(t, 11.0, 11.7)); } };
}

// ------------------------------------------------------------------ hot-air balloon over the fields: 1 unit = 15 m, the height is measured to the basket
export function hotAirBalloon(parent, cols, s = 1, lit = false) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s); const NG = 24, NV = 40, P = [], C = [], I = [], col = cols.map((c) => new THREE.Color(c)), prof = (v) => { const a = v * Math.PI * 0.86; return [0.80 * Math.pow(Math.sin(a + 0.0), 0.92) * (1 - 0.10 * v) + 0.14 * v, 1.62 - 1.62 * v * (0.35 + 0.65 * v)]; };
  for (let q = 0; q < NG; q++) for (let j = 0; j <= NV; j++) for (let i = 0; i <= 4; i++) { const v = j / NV, [r, y] = prof(v), a = (q + i / 4) / NG * TAU, b = 1 + 0.035 * Math.sin(Math.PI * i / 4) * Math.min(1, v * 5); P.push(r * b * Math.cos(a), y, r * b * Math.sin(a)); const c = v > 0.42 && v < 0.52 ? col[2] : col[(q % 2)]; C.push(c.r, c.g, c.b); if (i && j) { const n = (q * (NV + 1) + j) * 5 + i; I.push(n, n - 5, n - 1, n - 1, n - 5, n - 6); } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); G.computeVertexNormals(); mesh(G, std("#ffffff", { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, emissive: "#ff9a50", emissiveIntensity: lit ? 0.10 : 0.02 }), g, 0, 0.42, 0);
  const wk = real("m8102Wicker", "#a8743c", { roughness: 0.9 }); mesh(rbox(0.26, 0.17, 0.2, 0.03, 0.02), wk, g, 0, 0.085, 0); mesh(rbox(0.29, 0.03, 0.23, 0.03, 0.01), real("leather", "#6b4026"), g, 0, 0.175, 0); const L = []; for (const a of [-1, 1]) for (const b of [-1, 1]) L.push([V(a * 0.12, 0.18, b * 0.09), V(a * 0.13, 0.46, b * 0.12)]); bars(L, 0.005, std("#4a3c2e"), g, 6); mesh(cyl(0.03, 0.035, 0.05, 16), std("#a9b1b6", { metalness: 0.8, roughness: 0.3 }), g, 0, 0.3, 0); const f = flame(g, 0.05 * s, 0.22 * s, 0, 3); f.position.y = 0.32; g.userData.f = f; return g;
}
function balloon(S) {
  const g = new THREE.Group(), J = rng(23), hq = S.hq !== false; S.scene.add(g); const gt = grassTile(); gt.repeat.set(90, 80); const gr = mesh(new THREE.PlaneGeometry(420, 360), new THREE.MeshStandardMaterial({ map: gt, color: "#c9d8a2", roughness: 1 }), g, 0, 0, -120); gr.geometry.rotateX(-Math.PI / 2);
  // fields in strips, hedges and trees, hills far away
  for (let k = 0; k < 26; k++) { const z = -9 - Math.floor(k / 6) * 9, o = mesh(new THREE.PlaneGeometry(9 + J() * 5, 7.6), std(["#d8bf62", "#9db457", "#c9a94a", "#7fa04a", "#b8c86a", "#a5834e"][Math.floor(J() * 6)], { roughness: 1 }), g, (k % 6 - 2.5) * 13 + J() * 4, 0.02, z); o.geometry.rotateX(-Math.PI / 2); o.castShadow = false; }
  const L = [], LG = leafBall(), lf = real("m8102Floor", "#ffffff", { roughness: 1 }); for (let k = 0; k < (hq ? 260 : 140); k++) { const row = k % 5, z = -4.5 - row * 9 - J() * 0.8, s = 0.20 + J() * 0.34 + row * 0.05; L.push([V((J() - 0.5) * (30 + row * 16), s * 0.7, z), [J() * 6, J() * 6, 0], V(s, s, s), ["#55803a", "#456e2f", "#6b9546", "#7ba04c"][k % 4]]); } many(LG, lf, L, g); for (let k = 0; k < 9; k++) { const h = mesh(new THREE.SphereGeometry(1, 40, 20), std(["#8fb07a", "#7fa470", "#9bb888"][k % 3], { roughness: 1 }), g, (k - 4) * 34 + J() * 12, -4, -120 - J() * 40); h.scale.set(34 + J() * 16, 10 + J() * 9, 22); h.castShadow = false; }
  { const T = []; for (let k = 0; k < (hq ? 1500 : 600); k++) T.push([(J() - 0.5) * 22, 0, 9 - J() * 14]); tufts(g, T, 0.16); } const FL = []; for (let k = 0; k < 500; k++) FL.push([V((J() - 0.5) * 20, 0.08 + 0.05 * J(), 8.5 - J() * 11), [0, 0, 0], 0.6 + J() * 0.7, ["#e23a26", "#ffffff", "#f3cf3a"][k % 3]]); many(new THREE.IcosahedronGeometry(0.035, 1), std("#ffffff", { roughness: 0.8 }), FL, g, false);
  const A = hotAirBalloon(g, ["#e2392b", "#f6c02c", "#ffffff"], 1.35, true), far = [[-7.5, 5.2, -9, 1.2, ["#2f7fd0", "#ffffff", "#f6c02c"]], [8.6, 6.4, -14, 1.3, ["#6d4bb0", "#f39a2c", "#ffffff"]], [-12.5, 3.0, -24, 1.2, ["#1f9a68", "#f5f0dc", "#e2392b"]]].map(([x, y, z, s, c]) => { const b = hotAirBalloon(g, c, s); b.position.set(x, y, z); return { b, y }; });
  const x = -1.45, d0 = dim(V(x, 0.03, 0.4), V(x, B0 * UB, 0.4), "#1f77c8", g, 0.035), d1 = dim(V(1.65, 0.03, 0.4), V(1.65, B1 * UB, 0.4), "#e8590c", g, 0.035), t0 = tag(B0 + " m", BLUE, 0.66), t1 = tag(B1 + " m", OR, 0.72); g.add(t0, t1); t0.position.set(x - 0.85, B0 * UB / 2, 0.4); t1.position.set(2.6, B1 * UB / 2, 0.4);
  const lv = [B0, B1].map((h, i) => { const o = mesh(new THREE.BoxGeometry(i ? 1.7 : 1.5, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), g, i ? 0.8 : -0.72, h * UB, 0.4); o.castShadow = false; return o; });
  return { g, pose(t, time) { const h = lerp(B0, B1, seg(t, 10.2, 12.4)); A.position.set(0, h * UB, 0); A.rotation.y = 0.2 + time * 0.03; A.userData.f.set(time, 0.7 + 0.3 * Math.sin(time * 1.7)); far.forEach(({ b, y }, i) => { b.position.y = y + 0.12 * Math.sin(time * 0.4 + i * 2); b.userData.f.set(time, 0.8); }); d0.userData.set(seg(t, 0.8, 2.0)); show(t0, seg(t, 1.6, 2.2)); lv[0].visible = t > 1.8; lv[1].visible = t > 12.2; d1.userData.set(seg(t, 11.2, 12.6)); show(t1, seg(t, 12.2, 12.8)); } };
}

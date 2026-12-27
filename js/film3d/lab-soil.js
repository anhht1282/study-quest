// Film "Is this soil acidic?" - Science 7, topic 8.2 Testing the pH of the soil (lab-soil).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop, radial, glass, liquidMat, testTube, vessel, bench, arrow, showArrow } from "./core.js";

LOOKS.soilEarth = `vec3 w = q + .10 * vec3(vn(q * 9.), vn(q * 9. + 7.), vn(q * 9. + 13.)); float n = fbm(q * 5.), f = vn(q * 48.), g = fbm(w * 17.); vec2 c = cells(w * 19.); float e = smoothstep(.0, .45, c.y - c.x); hgt = .05 * g + .016 * e + .010 * f; tint = mix(vec3(.42, .40, .40), vec3(1.35, 1.2, 1.08), g * 1.25) * (.72 + .36 * e) * (.8 + .4 * f) * (.7 + .6 * n); if (vn(q * 31. + 5.) > .9) tint = vec3(2.3, 2.3, 2.1);`;
LOOKS.soilLeaf = `float v = smoothstep(.13, .0, abs(fract(abs(vLf.y) * -1.6 + vLf.x * 5.5) - .5)) * .7, m = smoothstep(.07, .0, abs(vLf.y)); hgt = .012 * max(v, m); tint = mix(vec3(.75, .85, .7) + .4 * fbm(q * 4.), vec3(1.55, 1.45, 1.2), max(v * .5, m));`;

// ------------------------------------------------------------------ small laboratory kit (glass, dyes, droppers)
const PHC = ["#c92a2a", "#e03131", "#f76707", "#fd9a2b", "#fcc419", "#d8e030", "#94d82d", "#40c057", "#20c997", "#22b8cf", "#339af0", "#4c6ef5", "#5a41d9", "#7048e8", "#5f3dc4"];
const N3 = `float h1(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
/** a second colour that spreads through a material: above the height f (dir 1) or below it (dir -1), with a wavy edge */
function dye(m, dir = 1, soft = 0.16, wave = 0.5, glow = 0.18) {
  const u = { c: { value: new THREE.Color() }, f: { value: 99 * dir }, a: { value: 0.85 }, w: { value: 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uC: u.c, uF: u.f, uA: u.a, uW: u.w });
    s.vertexShader = "varying vec3 vL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vL = position;");
    s.fragmentShader = "varying vec3 vL; uniform vec3 uC; uniform float uF, uA, uW;\n" + N3 + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>\n { float k = smoothstep(-${soft.toFixed(3)}, ${soft.toFixed(3)}, ${dir.toFixed(1)} * (vL.y - uF) + ${wave.toFixed(3)} * (n3(vL * vec3(7., 3.5, 7.) + vec3(0., uW, 0.)) - .5)); diffuseColor = mix(diffuseColor, vec4(uC, uA), k); }`)
      .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)} * diffuseColor.a;`);
  };
  m.customProgramCacheKey = () => ["dye", dir, soft, wave, glow].join(); m.userData.d = u;
  return (color, f, a = 0.93, w = 0) => { u.c.value.copy(deep(color)); u.f.value = f; u.a.value = a; u.w.value = w; };
}
const DEEP = new THREE.Color(), HS = {}, deep = (c) => { DEEP.set(c).getHSL(HS); return DEEP.setHSL(HS.h, Math.min(1, HS.s * 1.25 + 0.05), HS.l * 0.8); };   // pigment seen through a thickness of liquid
const WATER = "#d9eef4";
/** vessel whose liquid can take a dye: v.dye(colour, front height, opacity, time) */
const dyed = (v) => { v.dye = dye(v.liquid.material); v.liquid.material.envMapIntensity = 0.45; v.liquid.receiveShadow = false; return v; };
/** takes the flat glass base away: seen through the liquid it would look like a white plate */
const clear = (v) => { const g = v.glass.geometry, p = g.attributes.position, I = g.index.array, k = []; for (let i = 0; i < I.length; i += 3) if (Math.max(p.getY(I[i]), p.getY(I[i + 1]), p.getY(I[i + 2])) > 0.006) k.push(I[i], I[i + 1], I[i + 2]); g.setIndex(k); return v; };
const mug = (r, h, o) => clear(vessel([[0.03, 0], [r * 0.5, 0], [r * 0.9, 0], [r * 0.98, 0.03], [r, 0.09], [r, h]], o));   // beaker with a flat, clear base
const pts = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
const lathe = (a, n = 48) => new THREE.LatheGeometry(pts(a), n);
const curve = (a, n = 40) => new THREE.LatheGeometry(new THREE.SplineCurve(pts(a)).getPoints(n), 40);
/** dropping pipette, tip at the origin. .g .juice(colour, 0..1) */
function dropper(rubber = "#a32418") {
  const g = new THREE.Group(), G = mesh(lathe([[0.016, 0], [0.026, 0.02], [0.034, 0.26], [0.075, 0.42], [0.078, 1.2]]), glass("#eefaff", 1.5), g); G.castShadow = false; G.renderOrder = 6;
  mesh(curve([[0.0001, 1.72], [0.07, 1.7], [0.125, 1.58], [0.13, 1.44], [0.1, 1.3], [0.088, 1.24], [0.1, 1.2], [0.098, 1.1], [0.08, 1.09]]), std(rubber, { roughness: 0.42 }), g);
  const m = liquidMat("#fff", 0.92), L = mesh(lathe([[0.0001, 0.01], [0.012, 0.01], [0.03, 0.26], [0.068, 0.42], [0.068, 0.95], [0.0001, 0.95]]), m, g); L.renderOrder = 3; L.castShadow = false;
  return { g, juice(c, a = 1, op = 0.92) { L.visible = a > 0.02; m.color.set(c); m.opacity = op; L.scale.y = 0.45 + 0.55 * a; } };
}
const dropGeo = () => curve([[0.0001, -0.045], [0.03, -0.036], [0.045, -0.005], [0.034, 0.035], [0.012, 0.075], [0.0001, 0.095]], 24);
/** n falling drops: show(t, first drop, gap, tip point, surface height, colour) */
function drops(parent, n = 4) {
  const G = dropGeo(), M = new THREE.MeshPhysicalMaterial({ roughness: 0.05, clearcoat: 1, transparent: true }), a = []; for (let k = 0; k < n; k++) a.push(mesh(G, M, parent));
  return { hide() { a.forEach((o) => { o.visible = false; }); }, show(t, t0, gap, p, floor, color, op = 0.95) { M.color.set(color); M.opacity = op; a.forEach((o, k) => { const q = t - t0 - k * gap, h = p.y - floor, grow = clamp(q / 0.3), f = Math.max(0, q - 0.3), y = 3.2 * f * f; o.visible = q > 0 && y < h; o.scale.setScalar(0.25 + 0.75 * grow); o.position.set(p.x, p.y - 0.06 - y, p.z); }); } };
}
/** wooden test-tube rack: holes at xs, shelf (where the tubes stand) and top plank heights */
function rack(xs, r, shelf, top, color = "#b98a58") {
  const g = new THREE.Group(), w = xs[xs.length - 1] - xs[0] + 1.3, cx = (xs[0] + xs[xs.length - 1]) / 2, d = 0.84;
  const plank = (y, h, holes) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -d / 2); s.lineTo(w / 2, -d / 2); s.lineTo(w / 2, d / 2); s.lineTo(-w / 2, d / 2); if (holes) xs.forEach((x) => { const p = new THREE.Path(); p.absarc(x - cx, 0, r + 0.055, 0, Math.PI * 2, true); s.holes.push(p); }); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 40 }), real("wood", color), g, cx, y, 0); m.rotation.x = -Math.PI / 2; };
  plank(top, 0.09, true); plank(shelf - 0.13, 0.09, false);
  for (const s of [-1, 1]) { const e = mesh(new THREE.BoxGeometry(top + 0.09, 0.09, d + 0.06), real("wood", color), g, cx + s * (w / 2 + 0.03), (top + 0.09) / 2, 0); e.rotation.z = Math.PI / 2; }
  return g;
}
/** picture drawn on a canvas as a texture */
function print(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
/** paper label round a vessel, facing the viewer */
function sticker(r, h, angle, tex, parent, y) { const m = mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true, -angle / 2, angle), std("#fff", { map: tex, roughness: 0.75 }), parent, 0, y, 0); m.castShadow = false; m.renderOrder = 8; return m; }
const textTex = (lines, o = {}) => print(o.w || 512, o.h || 256, (c, w, h) => { c.fillStyle = o.bg || "#f7f3e8"; c.fillRect(0, 0, w, h); if (o.band) { c.fillStyle = o.band; c.fillRect(0, 0, w, h * 0.12); c.fillRect(0, h * 0.88, w, h * 0.12); } c.fillStyle = o.ink || "#22303a"; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((l, i) => { c.font = "bold " + (o.size || 120) + "px " + (o.font || "Arial"); c.fillText(l, w / 2, h * (i + 0.5 + (o.band ? 0.1 : 0)) / (lines.length + (o.band ? 0.2 : 0)) + 6); }); });
/** soft, out-of-focus laboratory */
const labRoom = (warm = 0) => backdrop((c) => {
  const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, warm ? "#8d8f86" : "#7f98a4"); l.addColorStop(0.62, warm ? "#5d5a50" : "#4a6370"); l.addColorStop(1, "#2a363d"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const q = rng(31);
  c.fillStyle = "rgba(232,244,250,.55)"; c.fillRect(90, 20, 170, 220); c.fillStyle = "rgba(80,100,110,.6)"; c.fillRect(170, 20, 9, 220);
  for (const y of [120, 235]) { c.fillStyle = "rgba(60,48,38,.55)"; c.fillRect(470, y, 460, 13); for (let k = 0; k < 13; k++) { c.fillStyle = ["rgba(150,90,50,.6)", "rgba(210,225,230,.5)", "rgba(70,120,130,.6)", "rgba(200,170,90,.5)"][Math.floor(q() * 4)]; const h = 36 + q() * 45; c.fillRect(480 + k * 34, y - h, 22, h); } }
  c.filter = "none"; const v = c.createRadialGradient(480, 230, 200, 480, 230, 640); v.addColorStop(0, "rgba(10,20,26,0)"); v.addColorStop(1, "rgba(10,20,26,.72)"); c.fillStyle = v; c.fillRect(0, 0, 960, 540);
});

// ------------------------------------------------------------------ the film's own things
const SH = 0.3, RT = 0.34, HT = 2.3, MOUTH = SH + HT, SOILPH = 5, STRAW = "#eadfae", MUD = "#3f2918";
const PL = () => new THREE.Plane(V(0, -1, 0), 0);
/** a vessel that can be tilted: its liquid keeps a level surface (cut by a horizontal plane). pose(lip point, angle, fill) */
function tilter(profile, parent, liquid, op, tube) {
  const v = tube ? testTube(tube[0], tube[1]) : vessel(profile), P = tube ? [[0.0001, 0.004], [tube[0] * 0.5, tube[0] * 0.13], [tube[0] * 0.87, tube[0] * 0.5], [tube[0], tube[0]], [tube[0], tube[1]]] : [[0.0001, 0.004], ...profile], top = P[P.length - 1], plane = PL();
  const m = liquidMat(liquid, op); m.side = THREE.DoubleSide; m.clippingPlanes = [plane]; const dy = dye(m, -1, 0.2, 0.7, 0.12), L = mesh(lathe(P.map(([a, b]) => [a * 0.975, b]), 48), m, v.g); L.renderOrder = 3; L.castShadow = false; parent.add(v.g);
  return { g: v.g, dye: dy, pose(lip, a, fill) { const c = Math.cos(a), s = Math.sin(a); v.g.rotation.z = a; v.g.position.set(lip.x + top[0] * c + top[1] * s, lip.y + top[0] * s - top[1] * c, lip.z); const lvl = Math.min(v.g.position.y + fill * c, lip.y - 0.01); plane.constant = lvl; L.visible = fill > 0.01; return lvl; }, stand(x, y, z, fill) { v.g.rotation.z = 0; v.g.position.set(x, y, z); plane.constant = y + fill; L.visible = fill > 0.01; } };
}
const crumb = (r, R) => { const G = new THREE.IcosahedronGeometry(r, 1), p = G.attributes.position, a = R() * 9; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.3 * Math.sin(v.x / r * 2.7 + a) * Math.cos(v.y / r * 3.1 + a) + 0.15 * Math.sin(v.z / r * 5); p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k); } G.computeVertexNormals(); return G; };
const EARTH = (o) => real("soilEarth", "#4b3223", Object.assign({ roughness: 0.95 }, o));
/** heap of earth: a rough dome with loose crumbs */
function heap(parent, x, z, r, h, R, n, seed) {
  const G = new THREE.CircleGeometry(1, 96), g = new THREE.PlaneGeometry(2, 2, 90, 90), p = g.attributes.position, H = (a, b) => { const d = Math.hypot(a, b) + 0.06 * Math.sin(Math.atan2(b, a) * 3 + seed) + 0.04 * Math.sin(Math.atan2(b, a) * 7); return h * Math.pow(Math.max(0, 1 - d * d * 1.12), 0.85) + (d < 0.95 ? 0.045 * Math.sin(a * 13 + seed) * Math.sin(b * 11) + 0.02 * Math.sin(a * 31) * Math.cos(b * 27) : -0.05); }; G.dispose();
  for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i); p.setXYZ(i, a * r, H(a, b), b * r); } g.index.array.reverse(); g.computeVertexNormals(); mesh(g, EARTH(), parent, x, 0.01, z);
  const geo = [0, 1, 2].map(() => crumb(0.055, R)), M = new THREE.Matrix4(), Q = new THREE.Quaternion(); geo.forEach((c) => { const I = new THREE.InstancedMesh(c, EARTH(), n); I.castShadow = I.receiveShadow = true; for (let k = 0; k < n; k++) { const a = R() * 6.283, q = Math.pow(R(), 0.6) * 1.16, s = 0.35 + R() * R() * 1.6, X = Math.cos(a) * q, Z = Math.sin(a) * q; Q.setFromEuler(new THREE.Euler(R() * 6, R() * 6, 0)); M.compose(V(x + X * r, 0.015 + Math.max(0.02 * s, H(X, Z)) + 0.012, z + Z * r), Q, V(s, s, s)); I.setMatrixAt(k, M); } parent.add(I); });
}
/** gardener's trowel, blade along +x, handle to -x */
function trowel() {
  const g = new THREE.Group(), N = 24, pos = [], idx = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const u = i / N, v = j / N * 2 - 1, w = 0.3 * Math.pow(1 - Math.pow(u, 3.2), 0.6) * (0.86 + 0.14 * Math.min(1, u * 5)); pos.push(u * 1.35, 0.16 * v * v * (1 - 0.5 * u) - 0.05 * Math.sin(u * 3), v * w); if (i < N && j < N) { const q = i * (N + 1) + j; idx.push(q, q + 1, q + N + 2, q, q + N + 2, q + N + 1); } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); const steel = std("#aeb8bd", { metalness: 0.7, roughness: 0.34, side: THREE.DoubleSide }); mesh(G, steel, g);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.12, 0.0, 0), V(-0.05, 0.05, 0), V(-0.2, 0.2, 0), V(-0.42, 0.24, 0)]), 30, 0.045, 12), steel, g);
  const h = mesh(curve([[0.0001, 0], [0.07, 0], [0.09, 0.03], [0.085, 0.2], [0.115, 0.5], [0.105, 0.8], [0.06, 0.94], [0.0001, 0.95]]), std("#7d4a2a", { roughness: 0.4 }), g, -0.38, 0.24, 0); h.rotation.z = Math.PI / 2; return g;
}
/** wooden holder that grips a test tube of radius r; the tube axis is the local y axis */
function holder(r) { const g = new THREE.Group(), w = real("wood", "#c89a63"); for (const s of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(2.6, 0.2, 0.09), w, g, 1.1, 0, s * (r + 0.075)); b.rotation.y = s * 0.075; } const sp = mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 40), std("#c5ccd0", { metalness: 0.9, roughness: 0.3 }), g, 1.0, 0.0, 0); sp.scale.y = 1.25; sp.rotation.y = Math.PI / 2; sp.scale.x = 1.9; return g; }
/** one pot with a hydrangea bush */
function hydrangea(parent, x, cols, R, hq) {
  const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g); mesh(curve([[0.0001, 0.02], [0.5, 0.02], [0.52, 0.06], [0.68, 0.78], [0.69, 0.82], [0.78, 0.83], [0.79, 1.02], [0.7, 1.03], [0.66, 0.9], [0.0001, 0.9]], 90), real("clay", "#b7643f", { roughness: 0.9 }), g);
  const top = mesh(new THREE.CircleGeometry(0.69, 48), EARTH(), g, 0, 0.93, 0); top.rotation.x = -Math.PI / 2;
  const pg = (() => { const pos = [], idx = []; for (let k = 0; k < 4; k++) { const b = pos.length / 3, a = k * Math.PI / 2, N = 4, W = 2; for (let i = 0; i <= N; i++) for (let j = 0; j <= W; j++) { const u = i / N, v = j / W * 2 - 1, w = 0.085 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.06 + 0.8 * u)), 0.7), X = 0.012 + 0.125 * u, Y = v * w, Z = 0.03 * Math.sin(u * 2.4) - 0.018 * v * v * u + (k % 2) * 0.008; pos.push(X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a), Z); if (i < N && j < W) { const q = b + i * (W + 1) + j; idx.push(q, q + W + 1, q + W + 2, q, q + W + 2, q + 1); } } } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); return G; })();
  const heads = [[0, 2.55, 0.1, 0.5], [-0.72, 2.2, 0.25, 0.46], [0.74, 2.25, 0.2, 0.47], [-0.32, 1.95, 0.72, 0.42], [0.42, 1.88, 0.7, 0.42], [-0.35, 2.5, -0.55, 0.44], [0.5, 2.5, -0.5, 0.44]], n = hq ? 150 : 90, F = new THREE.InstancedMesh(pg, new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, roughness: 0.7, sheen: 0.4 }), n * heads.length), D = new THREE.InstancedMesh(sphere(0.016, 5, 3), std("#e9ecd8"), n * heads.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c = new THREE.Color(), C = cols.map((q) => new THREE.Color(q)); let t = 0; F.castShadow = F.receiveShadow = true;
  const stem = std("#5d7d3a", { roughness: 0.7 }), lp = [], li = [], ll = [], leaf = (o, dir, L, tw) => { const X = dir.clone().normalize(), Z = V(0, 1, 0).cross(X).normalize().applyAxisAngle(X, tw), Y = X.clone().cross(Z).negate(), N = 12, W = 6, b = lp.length / 3; for (let i = 0; i <= N; i++) for (let j = 0; j <= W; j++) { const u = i / N, v = j / W * 2 - 1, w = 0.34 * L * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.75)), 0.85) * (1 + 0.05 * (i % 2)) + 0.004, d = 0.08 * L * v * v * 2 - 0.42 * L * u * u + 0.02 * Math.sin(u * 16) * Math.abs(v); const P = o.clone().addScaledVector(X, u * L).addScaledVector(Z, v * w).addScaledVector(Y, d); lp.push(P.x, P.y, P.z); ll.push(u, v); if (i < N && j < W) { const q = b + i * (W + 1) + j; li.push(q, q + 1, q + W + 2, q, q + W + 2, q + W + 1); } } };
  heads.forEach(([hx, hy, hz, r], h) => {
    const base = V(hx * 0.25, 0.9, hz * 0.25), cur = new THREE.CatmullRomCurve3([base, V(hx * 0.5, lerp(0.9, hy, 0.45), hz * 0.5), V(hx * 0.95, hy - r * 0.6, hz * 0.95)]); mesh(new THREE.TubeGeometry(cur, 20, 0.03, 8), stem, g);
    for (let k = 0; k < n; k++) { const y = 1 - 2 * (k + 0.5) / n * 0.86, a = k * 2.39996, q = Math.sqrt(1 - y * y), d = V(Math.cos(a) * q, y, Math.sin(a) * q), rr = r * (0.94 + 0.12 * R()); Q.setFromUnitVectors(V(0, 0, 1), d.clone().add(V((R() - 0.5) * 0.5, (R() - 0.5) * 0.5, (R() - 0.5) * 0.5)).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), R() * 6)); const s = 0.80 + 0.22 * R(), p = V(hx + d.x * rr, hy + d.y * rr * 0.82, hz + d.z * rr); M.compose(p, Q, V(s, s, s)); F.setMatrixAt(t, M); F.setColorAt(t, c.copy(C[Math.floor(R() * C.length)]).lerp(C[0], 0.3 * R())); M.compose(p.addScaledVector(d, 0.012), Q, V(1, 1, 1)); D.setMatrixAt(t++, M); }
    for (let k = 0; k < 8; k++) { const f = 0.2 + 0.36 * Math.floor(k / 2) / 3, o = cur.getPointAt(f), a = (k % 2) * Math.PI + Math.floor(k / 2) * 1.57 + h * 0.8; leaf(o, V(Math.cos(a), 0.42, Math.sin(a)), 0.8 + 0.25 * R(), (R() - 0.5) * 0.5); }
    const core = mesh(sphere(r * 0.84, 20, 14), std(new THREE.Color(cols[1]).multiplyScalar(0.42), { roughness: 0.95 }), g, hx, hy, hz); core.scale.y = 0.8;
  }); g.add(F, D);
  const LG = new THREE.BufferGeometry(); LG.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3)); LG.setAttribute("aLf", new THREE.Float32BufferAttribute(ll, 2)); LG.setIndex(li); LG.computeVertexNormals();
  const lm = real("soilLeaf", "#3f6f2c", { side: THREE.DoubleSide, roughness: 0.55, clearcoat: 0.15 }), ob = lm.onBeforeCompile; lm.onBeforeCompile = (s) => { ob(s); s.vertexShader = "attribute vec2 aLf; varying vec2 vLf;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vLf = aLf;"); s.fragmentShader = "varying vec2 vLf;\n" + s.fragmentShader; }; mesh(LG, lm, g); return g;
}

const ASH = 6.4; // second part of the scene "Garden": wood ash on acidic soil
/** a pale dusty layer on the heap (same shape, a little higher) that grows from the middle, and falling flakes */
function ashes(parent, ground) {
  const u = { uA: { value: 0 } }, m = real("soilEarth", "#ffffff", { roughness: 1, transparent: true }), was = m.onBeforeCompile; m.onBeforeCompile = (s) => { was(s); s.uniforms.uA = u.uA; s.fragmentShader = "uniform float uA;\n" + s.fragmentShader.replace("#include <normal_fragment_maps>", "{ float c = vn(vRest * 5.) * .7 + vn(vRest * 26.) * .5, a = smoothstep(uA, uA - .5, length(vRest.xz * vec2(.8, 1.)) + c * .75); diffuseColor = vec4(vec3(.40, .385, .36) * (.75 + .45 * vn(vRest * 60.)), a * (.45 + .4 * vn(vRest * 9.))); }\n#include <normal_fragment_maps>"); }; m.customProgramCacheKey = () => "soil-ash";
  const layer = mesh(ground.geometry, m, parent, ground.position.x, ground.position.y + 0.02, ground.position.z); layer.castShadow = false; layer.renderOrder = 1; const load = mesh(new THREE.SphereGeometry(0.3, 40, 20, 0, 6.283, 0, 1.571), std("#bdb8b0", { roughness: 1 }), null); { const p = load.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setY(i, y * 0.55 + 0.02 * Math.sin(x * 40) * Math.cos(z * 36)); } load.geometry.computeVertexNormals(); load.scale.set(1.5, 1, 0.75); }
  const N = 260, R = rng(61), I = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.02, 0), std("#cbc6bd", { roughness: 1 }), N), P = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(); I.frustumCulled = false; parent.add(I); for (let k = 0; k < N; k++) P.push([k / N, (R() - 0.5) * 1.5, (R() - 0.5) * 1.0, 0.4 + R() * 1.1]);
  return { layer, load, I, set(t, tip) { u.uA.value = lerp(-0.4, 2.35, seg(t, 1.6, 6.2)); layer.visible = t > 1.5; let any = false; P.forEach(([o, x, z, s], k) => { const T = (t - 1.4 - o * 3.6) / 0.62, on = T > 0 && T < 1; any = any || on; M.compose(V(tip.x + (x * 0.8 + 0.25) * T, lerp(tip.y, 0.55, T * T), tip.z + z * (0.2 + 0.8 * T)), Q, V(1, 1, 1).multiplyScalar(on ? s : 0.0001)); I.setMatrixAt(k, M); }); I.visible = any; I.instanceMatrix.needsUpdate = true; const g = Math.max(0.01, 1 - seg(t, 1.4, 5.0)); load.scale.set(1.5 * g, g, 0.75 * g); load.visible = g > 0.03; } };
}

export default {
  id: "lab-soil", title: { en: "Is this soil acidic?", vi: "Đất này có tính acid không?" },
  scenes: [
    { name: "Question", dur: 7, en: "Plants need the right soil. How can you tell if it is acidic?", vi: "Cây trồng cần loại đất phù hợp. Làm sao biết đất có tính acid?", caps: [[0.8, 7, "Is this soil <b>acidic</b>?"]],
      cam: [[0, [-3.0, 2.6, 5.8], [0, 0.45, 0]], [7, [1.6, 2.2, 4.8], [0, 0.35, 0]]] },
    { name: "Shake", dur: 12.5, en: "Put some soil in a test tube, add water and shake. Substances from the soil dissolve in the water.", vi: "Cho đất vào ống nghiệm, thêm nước rồi lắc: các chất trong đất tan vào nước.", caps: [[0.8, 12.5, "Add <b>water</b> to the soil."], [6.4, 12.5, "Shake."]],
      cam: [[0, [-1.6, 3.0, 8.0], [0.3, 2.35, 0]], [5.6, [0.4, 2.7, 7.8], [0.3, 2.35, 0]], [8.4, [0.8, 2.3, 6.3], [0.2, 1.8, 0]], [12.5, [1.4, 2.2, 5.9], [0.2, 1.75, 0]]] },
    { name: "Filter", dur: 14, stack: true, en: "The soil stays on the filter paper. The clear liquid that runs through is called the filtrate.", vi: "Lọc: đất ở lại trên giấy lọc, chất lỏng trong chảy xuống gọi là dịch lọc (filtrate).", caps: [[0.8, 14, "The <b>filter paper</b> keeps the soil."], [8.6, 14, "Clear liquid: <b>filtrate</b>."]],
      cam: [[0, [-1.2, 5.4, 9.2], [0.5, 2.75, 0]], [5.6, [0.0, 6.5, 8.2], [0.4, 2.95, 0]], [7.8, [0.2, 6.4, 5.0], [0.1, 2.5, 0]], [10.4, [1.0, 2.9, 6.8], [0, 1.5, 0]], [14, [-0.8, 2.5, 6.6], [0, 1.6, 0]]] },
    { name: "Test", dur: 13.5, stack: true, en: "Add a few drops of universal indicator to the filtrate. Then match its colour to the chart. This soil is about pH 5.", vi: "Thêm vài giọt chất chỉ thị vạn năng vào dịch lọc rồi so màu với bảng màu pH. Mẫu đất trong phim có pH khoảng 5.", caps: [[0.8, 13.5, "Add <b>universal indicator</b>."], [8.6, 13.5, "About <b class='hi'>pH 5</b>: acidic."]],
      cam: [[0, [-0.6, 2.6, 6.8], [0, 1.9, 0]], [5.4, [0, 2.5, 6.6], [0, 1.85, 0]], [8.4, [1.4, 2.2, 7.4], [1.0, 1.2, 0]], [13.5, [1.0, 2.1, 7.0], [1.0, 1.15, 0]]] },
    { name: "Garden", dur: 18, flow: true, en: "The flowers do not show the same colours as the indicator. Wood ash is alkaline, so it neutralises acid in the soil. In real life, this takes many weeks.", vi: "Cẩm tú cầu có màu xanh lam trong đất acid, màu hồng trong đất kiềm (khác màu chất chỉ thị). Đất chua quá thì rắc tro củi: tro có tính kiềm nên trung hoà acid (ngoài đời phải mất nhiều tuần).", caps: [[0.8, 6, "Hydrangeas: <b class='lo'>blue</b> in acidic soil,"], [3.2, 6, "<b class='hi'>pink</b> in alkaline soil."], [7.0, 11.4, "Too acidic? Add wood ash: it is <b class='lo'>alkaline</b>."], [12, 18, "It <b>neutralises</b> the acid. Now <b>pH 7</b>."]],
      cam: [[0, [-3.0, 3.0, 6.4], [-0.9, 1.6, 0]], [2.6, [-2.0, 2.8, 6.2], [-0.8, 1.6, 0]], [5.0, [1.4, 2.7, 7.6], [0, 1.5, 0]], [ASH - 0.01, [1.0, 2.7, 7.6], [0, 1.5, 0]], [ASH, [-1.7, 3.1, 6.6], [0.05, 0.75, 0]], [11, [-0.9, 3.1, 6.5], [0.05, 0.75, 0]], [18, [0.8, 3.0, 6.1], [0.05, 0.75, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "What would you see if you put the indicator straight into muddy water?", ans: "Only mud! Filter it to see the colour.", vi: "Nếu nhỏ chất chỉ thị thẳng vào nước bùn thì em thấy gì?", caps: [[0.8, 10, "Why <b>filter</b> the muddy water first?"], [10.5, 14, "<b class='big'>To see the colour!</b>"]],
      cam: [[0, [-1.4, 2.2, 6.2], [0, 1.5, 0]], [10, [1.2, 2.0, 5.6], [0, 1.4, 0]], [10.01, [1.2, 2.2, 6.6], [0, 1.45, 0]], [14, [-0.6, 2.1, 6.0], [0, 1.4, 0]]] }
  ],
  async build(S) {
    const { scene } = S, G = () => { const g = new THREE.Group(); scene.add(g); return g; }, R = rng(41), lab = labRoom(); S.renderer.localClippingEnabled = true; S.rim.intensity = 1.6; S.hemi.intensity = 0.7; scene.environmentIntensity = 0.8; scene.add(bench(26, 9, "#7b5236"));
    const yard = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#9fbfc4"); l.addColorStop(0.35, "#7f9d72"); l.addColorStop(1, "#2c3f28"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; const q = rng(12); for (let k = 0; k < 90; k++) { c.fillStyle = ["rgba(70,110,50,.55)", "rgba(120,155,70,.45)", "rgba(40,75,40,.6)", "rgba(215,225,170,.28)"][Math.floor(q() * 4)]; c.beginPath(); c.ellipse(q() * 960, 90 + q() * 380, 20 + q() * 55, 14 + q() * 34, q() * 3, 0, 7); c.fill(); } c.filter = "none"; radial(c, 480, 230, 640, [[0, "rgba(10,20,10,0)"], [0.45, "rgba(10,20,10,.05)"], [1, "rgba(8,16,8,.75)"]]); });
    // 1: earth and trowel
    const A = G(); heap(A, 0.15, 0, 1.75, 0.85, R, S.hq === false ? 150 : 330, 2); const tr = trowel(); tr.position.set(-0.75, 0.86, 0.55); tr.rotation.set(0.1, 0.35, -0.85, "YXZ"); A.add(tr); const ash = ashes(A, A.children[0]); tr.add(ash.load); ash.load.position.set(0.62, 0.02, 0); const TP = tr.position.clone(), TR = tr.rotation.clone(), tip = V(0, 0, 0);
    // 2, 3: the tilting tubes; tube B with funnel and paper
    const Bg = G(), ta = tilter(null, Bg, "#cfe3e8", 0.42, [RT, HT]), hd = holder(RT); hd.position.y = 1.75; ta.g.add(hd);
    const sed = mesh(lathe([[0.0001, 0.006], [RT * 0.5, RT * 0.13], [RT * 0.87, RT * 0.5], [RT * 0.98, RT], [RT * 0.98, 0.62], [RT * 0.6, 0.66], [0.0001, 0.69]], 40), EARTH({ side: THREE.DoubleSide }), ta.g), cut = PL(); sed.renderOrder = 1; sed.material.clippingPlanes = [cut];
    const jugA = tilter([[0.03, 0], [0.3, 0], [0.5, 0.02], [0.55, 0.09], [0.55, 1.2]], Bg, "#cfe3e8", 0.42), st = mesh(cyl(0.032, 0.022, 1, 14), liquidMat("#d9eef4", 0.6), Bg); st.castShadow = false; st.renderOrder = 4;
    const grains = new THREE.InstancedMesh(crumb(0.05, R), EARTH(), 46); grains.frustumCulled = false; Bg.add(grains); const GR = []; for (let k = 0; k < 46; k++) GR.push([R() - 0.5, R(), R() - 0.5, 0.6 + R() * 0.8]);
    const C = G(), tb = dyed(testTube(RT, HT, { liquid: STRAW, opacity: 0.42 })); tb.g.position.y = SH; C.add(tb.g, rack([0], RT, SH, 1.75));
    const fu = new THREE.Group(); fu.position.y = MOUTH; C.add(fu); const fg = mesh(lathe([[0.075, -0.95], [0.1, 0.02], [0.17, 0.08], [0.95, 0.86], [0.99, 0.87], [0.99, 0.83], [0.2, 0.03], [0.135, -0.03], [0.11, -0.95]], 72), glass("#e8f7fb", 1.3), fu); fg.castShadow = false; fg.renderOrder = 7;
    const pm = std("#f4f1e8", { roughness: 0.95, side: THREE.DoubleSide }), soak = dye(pm, -1, 0.05, 0.16, 0.04), pg = new THREE.ConeGeometry(0.84, 0.8, 72, 24, true); { const P = pg.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), a = Math.atan2(P.getZ(i), P.getX(i)), w = 1 - 0.018 * Math.abs(Math.sin(a * 2)); P.setXYZ(i, P.getX(i) * w, -y, P.getZ(i) * w); } pg.computeVertexNormals(); } mesh(pg, pm, fu, 0, 0.53, 0).renderOrder = 1;
    const cake = mesh(new THREE.BufferGeometry(), EARTH(), fu); const pool = mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshPhysicalMaterial({ color: MUD, roughness: 0.12, clearcoat: 0.8 }), fu); pool.rotation.x = -Math.PI / 2; cake.geometry = lathe([[0.02, 0.09], [0.32, 0.4], [0.52, 0.63], [0.47, 0.63], [0.36, 0.5], [0.2, 0.4], [0.0001, 0.36]], 60);
    { const P = cake.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getX(i)); P.setY(i, P.getY(i) + 0.03 * Math.sin(a * 3 + 1) * Math.hypot(P.getX(i), P.getZ(i)) * 2); } cake.geometry.computeVertexNormals(); }
    const drip = drops(scene, 4), pip = dropper(); scene.add(pip.g);
    // 4: the colour chart
    const CW = 0.31, card = mesh(new THREE.BoxGeometry(15 * CW + 0.14, 1.9, 0.03), [0, 1, 2, 3, 4, 5].map((k) => std(k === 4 ? "#fff" : "#eceae2", k === 4 ? { roughness: 0.75, map: print(1650, 600, (c, w, h) => { c.fillStyle = "#fbfaf5"; c.fillRect(0, 0, w, h); const q = (w - 44) / 15; for (let n = 0; n < 15; n++) { c.fillStyle = PHC[n]; c.fillRect(22 + n * q + 3, 40, q - 6, 260); c.fillStyle = "#1d2a33"; c.font = "bold 84px Arial"; c.textAlign = "center"; c.fillText(n, 22 + (n + 0.5) * q, 400); } }) } : {})), scene); card.rotation.x = -0.1;
    const CX = (7 - SOILPH) * CW + 1.0, ptr = arrow(V(0, 0.55, 0), V(0, 0, 0)); scene.add(ptr);
    // 5: hydrangeas
    const E = G(); hydrangea(E, -1.75, ["#4f6fd0", "#3f5cc0", "#6f86dc", "#7f7fd6", "#9fb4ea"], R, S.hq !== false); hydrangea(E, 1.75, ["#e0608f", "#d44d80", "#ea82a8", "#ef9dbb", "#dc6fa8"], R, S.hq !== false);
    // 6: muddy tube next to the filtrate
    const Fq = G(), XQ = [-0.75, 0.75], q0 = dyed(testTube(RT, HT, { liquid: MUD, opacity: 0.97 })), q1 = dyed(testTube(RT, HT, { liquid: STRAW, opacity: 0.42 })); q0.g.position.set(XQ[0], SH, 0); q1.g.position.set(XQ[1], SH, 0); Fq.add(q0.g, q1.g, rack(XQ, RT, SH, 1.75)); q0.fill(1.2); q1.fill(1.2);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), GREEN = "#2c7a3f";
    const pour = (x, y0, y1, on, off) => { st.visible = on > 0 && off < 1; const a = lerp(y0, y1, on), b = lerp(y0, y1, off); st.scale.y = Math.max(0.01, b - a); st.position.set(x, (a + b) / 2, 0); };
    return function frame(k, t, time) {
      const dust = k === 4 && t >= ASH; A.visible = k === 0 || dust; Bg.visible = k === 1 || k === 2; C.visible = k === 2 || k === 3; E.visible = k === 4 && !dust; Fq.visible = k === 5; scene.background = k === 0 || k === 4 ? yard : lab; drip.hide(); pip.g.visible = false; card.visible = false; showArrow(ptr, 0); st.visible = false; grains.visible = false; jugA.g.visible = k === 1; ash.layer.visible = ash.load.visible = ash.I.visible = false; tr.position.copy(TP); tr.rotation.copy(TR);
      if (dust) { // the trowel tips ash over the heap; the arrow on the colour chart moves from pH 5 to pH 7
        const T = t - ASH, away = seg(T, 5.2, 6.6), pq = seg(T, 6.0, 8.6); tr.position.set(lerp(-3.4, -1.25, seg(T, 0.1, 1.2)) - 6 * away + 0.06 * Math.sin(T * 9) * seg(T, 1.3, 1.6) * (1 - away), 1.62 + 0.5 * away, 0.35); tr.rotation.set(0, 0.15, lerp(0.0, -0.34, seg(T, 1.0, 2.0)) + 0.34 * away, "YXZ"); tr.updateMatrixWorld(); tip.set(1.35, -0.02, 0); tr.localToWorld(tip); ash.set(T, tip);
        card.visible = true; card.position.set(0.05, 0.98, -2.1); ptr.position.set(0.05 + (lerp(SOILPH, 7, pq) - 7) * CW, 2.08 + 0.04 * Math.sin(t * 3), -2.0); showArrow(ptr, seg(T, 0.6, 1.4)); }
      if (k === 1) {
        const fall = lin(t, 0.6, 2.6), sh = seg(t, 6.6, 7.4) * (1 - seg(t, 11.0, 12.0)), mix = lin(t, 6.8, 11), wat = lin(t, 3.9, 5.7), a = 0.42 * sh * Math.sin((t - 6.6) * 9.5);
        ta.g.rotation.z = 0; sed.visible = fall > 0.05 && mix < 0.45; cut.constant = 0.56 + 0.7 * clamp(fall * 1.15) * (1 - mix * 2.1); grains.visible = fall > 0 && fall < 1;
        GR.forEach((g, i) => { const f = clamp(fall * 2.2 - 1.2 * i / 46), y = lerp(4.7, 0.9, f * f); M.compose(V(g[0] * lerp(0.3, 0.42, f), y, g[2] * 0.4), Q.setFromEuler(new THREE.Euler(f * 9 + i, i, 0)), V(1, 1, 1).multiplyScalar(f > 0 && f < 1 ? g[3] : 0.001)); grains.setMatrixAt(i, M); }); grains.instanceMatrix.needsUpdate = true;
        const lv = 0.62 + 0.88 * wat; ta.stand(0, 0.55, 0, wat > 0 ? lv : 0); if (sh > 0) { ta.g.rotation.z = a; ta.g.position.set(Math.sin(a) * 1.75, 0.55 + 1.75 * (1 - Math.cos(a)) + 0.05 * sh * Math.sin(t * 19), 0); }
        ta.dye(MUD, mix >= 1 ? 9 : lerp(-0.3, 2.4, mix), 0.97, time * 2);
        const tl = seg(t, 3.0, 4.2) * (1 - seg(t, 5.6, 6.8)), lip = V(0.1 + 1.3 * (1 - seg(t, 2.6, 3.8)) + 2.6 * seg(t, 5.9, 7.2), 3.35 + 0.3 * (1 - tl), 0); jugA.pose(lip, 1.28 * tl, lerp(0.8, 0.35, wat)); jugA.g.visible = t < 7.2 && t > 1.6; if (t < 2.6) jugA.g.position.x += 2.2 * (1 - seg(t, 1.6, 2.7)); pour(0.08, 3.33, 0.55 + lv, lin(t, 3.8, 4.1), lin(t, 5.6, 5.85)); st.material.color.set("#d9eef4"); st.material.opacity = 0.6;
      }
      if (k === 2) {
        const tl = seg(t, 1.2, 3.0), th = lerp(0.3, 1.72, seg(t, 1.2, 6.2)) * tl, back = seg(t, 6.6, 8.0), lip = V(0.28 + 1.0 * (1 - tl) + 3.2 * back, 4.05 + 0.35 * (1 - tl) + 0.3 * back, 0); sed.visible = false; ta.dye(MUD, 9, 0.97, 0); ta.pose(lip, th, 1.5); ta.g.visible = t < 8;
        pour(0.27, 4.03, MOUTH + 0.62, lin(t, 2.9, 3.15), lin(t, 6.1, 6.4)); st.material.color.set(MUD); st.material.opacity = 0.96;
        const inn = lin(t, 3.1, 6.2), out = lin(t, 3.8, 12.5), lev = 0.16 + 0.5 * inn * (1 - Math.pow(out, 1.3)); pool.visible = inn > 0.02 && lev > 0.24; pool.position.y = lev; pool.scale.setScalar(Math.max(0.01, 0.84 * (lev - 0.13) / 0.8 * 0.97)); cake.visible = t > 5; soak("#8d6a48", t < 3 ? -9 : lerp(-0.45, 0.17, seg(t, 3, 6.4)), 1, 0);
        tb.fill(1.15 * seg(out, 0, 1)); tb.dye(STRAW, 99); const d = (t - 4) % 0.62; if (t > 4 && t < 12.6) drip.show(d, 0, 9, V(0, MOUTH - 0.94, 0), SH + 1.15 * out, STRAW);
      } else ta.g.visible = true;
      fu.visible = k === 2;
      if (k === 3) {
        const dn = seg(t, 0.8, 2.0), up = seg(t, 5.0, 6.4), p = seg(t, 3.0, 5.4); tb.fill(1.15); tb.dye(PHC[SOILPH], p >= 1 ? -9 : p <= 0 ? 99 : lerp(1.6, -0.45, p), 0.93, time * 0.7);
        pip.g.visible = up < 1; pip.g.position.set(0, 2.75 + 2.4 * (1 - dn) + 2.6 * up, 0); pip.juice(GREEN, 1 - 0.5 * clamp((t - 2) / 1.6)); drip.show(t, 2.0, 0.45, V(0, 2.75, 0), SH + 1.15, GREEN);
        const c = seg(t, 6.0, 8.0); card.visible = c > 0.01; card.position.set(CX + 6.5 * (1 - c), 0.98, -0.75); ptr.position.set(CX + (SOILPH - 7) * CW, 2.62, -0.62); ptr.scale.setScalar(1); showArrow(ptr, seg(t, 8.4, 9.2)); ptr.position.y = 2.62 + 0.05 * Math.sin(t * 3);
      }
      if (k === 5) {
        const q = t < 10 ? t - 1.2 : t - 9.9, dst = t < 10 ? 0 : 1; pip.g.visible = true; const dn = t < 10 ? seg(t, 0.4, 1.4) * (1 - seg(t, 3.6, 4.8)) : 1 - seg(t, 12.2, 13.4); pip.g.position.set(XQ[dst], 2.72 + 2.6 * (1 - dn), 0); pip.juice(GREEN, 0.7); drip.show(q, 0.2, 0.4, V(XQ[dst], 2.72, 0), SH + 1.2, GREEN);
        q0.dye(MUD, 99); const p = dst ? seg(t, 10.7, 12.2) : 0; q1.dye(PHC[SOILPH], p >= 1 ? -9 : p <= 0 ? 99 : lerp(1.65, -0.45, p), 0.93, time * 0.7);
      }
    };
  }
};

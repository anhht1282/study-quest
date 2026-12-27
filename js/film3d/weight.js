// Film "Does a melon weigh the same on the Moon?" - Science 7, topic 3.1 Gravity, weight and mass (weight).
// Strength of gravity from the book's page: Earth 10, Moon 1.6, Mars 3.7, Jupiter 25 N/kg.
import { THREE, V, clamp, lerp, smooth, seg, rng, real, mesh, sphere, cyl, std, UP, backdrop, glass, LOOKS } from "./core.js";
import { rbox, lathe, brassM, steelM, blackM, plastic, picture } from "./lab-emag.js";
import { makeEarth, makeMoon, makeStars } from "./eclipse.js";

LOOKS.wgtMelon = `float a = atan(q.x, q.z), w = .55 * (fbm(vec3(q.x * 5., q.y * 9., q.z * 5.)) - .45), s = sin(a * 10. + 5. * w), e = vn(q * vec3(24., 40., 24.)); float d = smoothstep(-.25, .3, s + .9 * (e - .5)); hgt = .003 * vn(q * 14.); tint = mix(vec3(1.55, 1.5, 1.25), vec3(.23, .42, .26), d) * (.86 + .22 * fbm(q * 11.)); tint = mix(tint, vec3(1.9, 1.75, 1.0), smoothstep(.93, 1.0, abs(q.y) / .66) * .7);`;
LOOKS.wgtMoon = `float n = fbm(q * 1.1), f = vn(q * 24.), g = vn(q * 7.); hgt = .035 * g + .014 * f; tint = vec3(.72 + .38 * n + .16 * f);`;
LOOKS.wgtMars = `float n = fbm(q * .9), f = vn(q * 26.), g = vn(q * 6.); hgt = .03 * g + .012 * f; tint = mix(vec3(.72, .62, .55), vec3(1.12, 1.02, .92), n * 1.2) * (.82 + .24 * f);`;
LOOKS.wgtSoil = `float n = fbm(q * 1.6), f = vn(q * 18.); hgt = .02 * f; tint = mix(vec3(.62, .75, .5), vec3(1.05, 1., .85), n) * (.8 + .25 * f);`;
LOOKS.wgtCloth = `float a = sin(q.x * 210.), b = sin(q.y * 210.); hgt = .0016 * (a * b); tint = vec3(.9 + .1 * a * b) * (.86 + .24 * fbm(q * 4.));`;
LOOKS.wgtJup = `vec3 o = normalize(q); float y = o.y + .018 * (fbm(o * vec3(7., 26., 7.)) - .47) + .02 * sin(o.x * 9. + o.y * 30.), t = fbm(vec3(o.x * 6., y * 30., o.z * 6.)); float b = .5 + .5 * sin(y * 25. + 1.2); vec3 c = mix(vec3(.60, .36, .22), vec3(1.0, .90, .74), smoothstep(.25, .75, b + .5 * (t - .47))); c = mix(c, vec3(.80, .60, .43), .5 * smoothstep(.55, .95, abs(o.y))); vec2 r = vec2((o.x - .30) / .24, (o.y + .36) / .115); float d = length(r) + .3 * (t - .47); c = mix(c, vec3(.98, .88, .76), smoothstep(1.35, 1.05, d) * step(0., o.z)); c = mix(c, vec3(.74, .27, .15), smoothstep(1.0, .75, d) * step(0., o.z)); hgt = 0.; tint = c;`;
LOOKS.wgtMarsBall = `vec3 o = normalize(q); float n = fbm(o * 3.1 + 2.), f = fbm(o * 13.); vec3 c = mix(vec3(.36, .17, .11), vec3(.92, .46, .25), smoothstep(.36, .60, n + .25 * (f - .47))); c *= .8 + .4 * f; c = mix(c, vec3(1.15, 1.1, 1.05), smoothstep(.90, .93, o.y + .05 * (f - .47)) + smoothstep(.955, .975, -o.y + .05 * (f - .47))); hgt = .02 * f; tint = c;`;

const G = { earth: 10, moon: 1.6, mars: 3.7, jupiter: 25 }, MAX = 50, TRAVEL = 1.26, Z0 = -0.72, BAR = 5.4;

// ------------------------------------------------------------------ newton meter hanging from its top (0, 0, 0). set(N) returns the height of its hook
let platePic = null;
function newtonMeter(parent) {
  const g = new THREE.Group(); parent.add(g); const st = steelM(); platePic = platePic || picture(512, 1536, (c, w, h) => {
    const y = (v) => (0.42 + TRAVEL * v / MAX) / 1.75 * h; c.fillStyle = "#fbfaf3"; c.fillRect(0, 0, w, h); c.fillStyle = "#14181d"; c.font = "700 104px Arial, sans-serif"; c.textAlign = "right"; c.textBaseline = "middle";
    for (let v = 0; v <= MAX; v += 2) { const M = v % 10 === 0; c.fillRect(M ? 210 : 236, y(v) - (M ? 4.5 : 2.5), M ? 74 : 48, M ? 9 : 5); if (M) c.fillText(String(v), 192, y(v) + 4); } c.font = "700 130px Arial, sans-serif"; c.textAlign = "center"; c.fillText("N", 120, 130); });
  const ring = mesh(new THREE.TorusGeometry(0.1, 0.022, 12, 32), st, g, 0, -0.06, 0); ring.castShadow = true; mesh(lathe([[0, -0.36], [0.31, -0.36], [0.325, -0.33], [0.325, -0.24], [0.27, -0.19], [0.05, -0.17], [0.04, -0.13], [0, -0.13]], 48), plastic("#e8b324"), g);
  mesh(lathe([[0.06, -2.16], [0.27, -2.15], [0.325, -2.1], [0.325, -2.02], [0.31, -1.99], [0.06, -1.99], [0.06, -2.16]], 48), plastic("#e8b324"), g);
  const pl = mesh(new THREE.BoxGeometry(0.5, 1.68, 0.02), std("#f4f2ea"), g, 0, -1.175, -0.1); pl.castShadow = false; const pp = mesh(new THREE.PlaneGeometry(0.5, 1.68), std("#ffffff", { map: platePic, roughness: 0.8 }), g, 0, -1.175, -0.088); pp.castShadow = false;
  const t = mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.68, 48, 1, true), glass("#e6f4f8", 0.8), g, 0, -1.175, 0); t.castShadow = false; t.renderOrder = 6;
  const hp = []; for (let k = 0; k <= 280; k++) { const a = k / 280 * Math.PI * 2 * 15; hp.push(V(0.085 * Math.cos(a), -k / 280, 0.085 * Math.sin(a))); } const sp = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp), 420, 0.013, 6), st, g, 0.13, -0.34, 0.03);
  const m = new THREE.Group(); g.add(m); const red = std("#d8261c", { roughness: 0.35, emissive: "#d8261c", emissiveIntensity: 0.25 }); mesh(rbox(0.3, 0.045, 0.05, 0.02, 0.01), red, m, 0.115, 0, 0.05); mesh(cyl(0.022, 0.022, 1.72, 14), st, m, 0.0, -0.88, 0.02);
  const hk = [V(0, -1.72, 0.02), V(0, -1.79, 0.02)]; for (let k = 0; k <= 14; k++) { const a = Math.PI * 0.5 - k / 14 * Math.PI * 1.45; hk.push(V(0.1 * Math.cos(a), -1.9 + 0.1 * Math.sin(a), 0.02)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hk), 50, 0.024, 10), st, m);
  return { g, set(N) { const y = Z0 - TRAVEL * N / MAX; m.position.y = y; sp.scale.y = -0.34 - y - 0.0; return y - 1.98; } };
}

// ------------------------------------------------------------------ things to weigh: their loop is at (0, 0, 0)
let netGeo = null, melonGeo = null, melonMat = null;
const mR = (y) => Math.sqrt(Math.max(0, 1 - (y / 0.665) ** 2)) * 0.6;
function melon(parent, net = true) {
  const g = new THREE.Group(); parent.add(g); melonGeo = melonGeo || new THREE.SphereGeometry(1, 72, 52).scale(0.6, 0.665, 0.6); melonMat = melonMat || real("wgtMelon", "#6f9a4c", { roughness: 0.3, clearcoat: 0.45, clearcoatRoughness: 0.25 }); const y0 = net ? -1.02 : 0; mesh(melonGeo, melonMat, g, 0, y0, 0);
  const s = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0.64, 0), V(0.01, 0.72, 0), V(0.05, 0.79, 0.02), V(0.11, 0.81, 0.04)]), 16, 0.026, 8), std("#8a7a43"), g, 0, y0, 0);
  if (net) { s.visible = false; if (!netGeo) { const pos = [], idx = [], nor = []; let base = 0; for (let k = 0; k < 24; k++) { const dir = k % 2 ? 1 : -1, a0 = k * Math.PI / 12, p = []; for (let j = 0; j <= 30; j++) { const u = j / 30, y = lerp(-0.662, 0.52, u), r = mR(y) + 0.012, a = a0 + dir * u * 1.25; p.push(V(Math.cos(a) * r, y - 1.02, Math.sin(a) * r)); } const L = p[30]; p.push(V(L.x * 0.55, -0.32, L.z * 0.55), V(L.x * 0.1, -0.16, L.z * 0.1)); const t = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 40, 0.0105, 5), P = t.attributes.position; pos.push(...P.array); nor.push(...t.attributes.normal.array); for (const i of t.index.array) idx.push(i + base); base += P.count; }
      netGeo = new THREE.BufferGeometry(); netGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); netGeo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); netGeo.setIndex(idx); }
    mesh(netGeo, plastic("#e0402f"), g); mesh(lathe([[0, -0.24], [0.04, -0.22], [0.045, -0.16], [0.035, -0.1], [0, -0.09]], 20), plastic("#e0402f"), g); const lp = mesh(new THREE.TorusGeometry(0.075, 0.013, 8, 28), plastic("#e0402f"), g, 0, -0.045, 0.02); lp.rotation.y = 0.9; }
  return g;
}
function schoolBag(parent) {
  const g = new THREE.Group(); parent.add(g); const blue = real("wgtCloth", "#2563a8", { roughness: 0.85 }), dark = real("wgtCloth", "#1b2c44", { roughness: 0.9 }), or = plastic("#f0912c");
  const shell = (w, h, d, m, x, y, z, p = 0.45) => { const b = new THREE.SphereGeometry(1, 64, 48), P = b.attributes.position; for (let i = 0; i < P.count; i++) { const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), p); P.setXYZ(i, f(P.getX(i)) * w / 2 * (1 + 0.06 * -P.getY(i)), f(P.getY(i)) * h / 2, f(P.getZ(i)) * d / 2); } b.computeVertexNormals(); return mesh(b, m, g, x, y, z); };
  shell(1.35, 1.72, 0.66, blue, 0, -1.12, 0); shell(1.08, 0.8, 0.3, dark, 0, -1.45, 0.34); shell(0.95, 0.42, 0.16, dark, 0, -0.78, 0.33);
  const zip = (w, y, z, h) => { const p = []; for (let k = 0; k <= 20; k++) { const u = k / 10 - 1; p.push(V(u * w, y - h * Math.pow(Math.abs(u), 5), z - 0.05 * u * u * u * u)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 50, 0.016, 8), steelM("#aeb5bb"), g); mesh(rbox(0.05, 0.15, 0.025, 0.02, 0.006), or, g, w * 0.62, y - 0.09, z + 0.025); };
  zip(0.46, -1.13, 0.475, 0.07); zip(0.42, -0.62, 0.40, 0.05); zip(0.6, -0.38, 0.27, 0.2); const h = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.2, -0.3, -0.05), V(-0.15, -0.1, -0.03), V(0, -0.02, 0), V(0.15, -0.1, -0.03), V(0.2, -0.3, -0.05)]), 40, 0.032, 10), dark, g); h.castShadow = true;
  for (const s of [-1, 1]) { const p = [V(s * 0.3, -0.35, -0.3), V(s * 0.62, -0.5, -0.48), V(s * 0.8, -1.0, -0.42), V(s * 0.72, -1.6, -0.36), V(s * 0.5, -1.86, -0.28)], t = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 50, 0.06, 10), dark, g); t.scale.z = 1; mesh(rbox(0.12, 0.05, 0.05, 0.02, 0.008), or, g, s * 0.35, -1.45, 0.49); } return g;
}

// ------------------------------------------------------------------ places
function terrain(kind) { // height of the ground
  const R = rng(kind === "moon" ? 7 : 12), pits = []; const n = kind === "moon" ? 34 : kind === "mars" ? 6 : 0; for (let k = 0; k < n; k++) { const x = (R() - 0.5) * 26, z = 3.5 - R() * 17, r = 0.25 + 1.5 * Math.pow(R(), 2.6); if (Math.hypot(x, z) > r + 2.5) pits.push([x, z, r]); }
  return (x, z) => { const far = smooth(3, 13, Math.hypot(x, z)); let y = kind === "earth" ? 0.05 * Math.sin(x * 0.7) * Math.cos(z * 0.6) : far * (0.35 * Math.sin(x * 0.42 + 1) * Math.cos(z * 0.35) + 0.16 * Math.sin(x * 1.1 + z * 0.8)) + 0.03 * Math.sin(x * 2.1) * Math.cos(z * 2.4);
    for (const [a, b, r] of pits) { const d = Math.hypot(x - a, z - b) / r; if (d < 1.9) y += r * (d < 1 ? 0.26 * (d * d - 1) + 0.09 * smooth(0.6, 1, d) : 0.09 * Math.pow(1 - (d - 1) / 0.9, 2)); } return y; };
}
function place(kind, look, color, rocks, hq) {
  const g = new THREE.Group(), h = terrain(kind), N = hq ? 200 : 110, geo = new THREE.PlaneGeometry(34, 22, N, Math.round(N * 0.65)); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -4.5); const P = geo.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, h(P.getX(i), P.getZ(i))); geo.computeVertexNormals(); const m = mesh(geo, real(look, color, { roughness: 1 }), g); m.castShadow = false; const R = rng(41), M = new THREE.Matrix4();
  if (rocks) { const rg = new THREE.IcosahedronGeometry(1, 3), p = rg.attributes.position; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.2 * Math.sin(v.x * 3.1 + 1) * Math.cos(v.y * 2.7) + 0.13 * Math.sin(v.z * 5 + v.x * 4); p.setXYZ(i, v.x * k * 1.2, v.y * k * 0.75, v.z * k); } rg.computeVertexNormals(); const I = new THREE.InstancedMesh(rg, real(look, rocks, { roughness: 1 }), 110); I.castShadow = I.receiveShadow = true; for (let k = 0; k < 110; k++) { let x = (R() - 0.5) * 24, z = 4 - R() * 16; if (Math.hypot(x, z) < 2.6) x += x < 0 ? -3 : 3; const s = 0.035 + 0.34 * Math.pow(R(), 4); I.setMatrixAt(k, M.compose(V(x, h(x, z) + s * 0.25, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(R() - 0.5, R() * 6, R() - 0.5)), V(s, s, s))); } g.add(I); }
  if (kind === "earth") { const b = new THREE.ConeGeometry(0.014, 1, 3, 3), p = b.attributes.position; b.translate(0, 0.5, 0); for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + 0.22 * p.getY(i) ** 2); b.computeVertexNormals(); const n = hq ? 11000 : 4500, I = new THREE.InstancedMesh(b, std("#ffffff", { roughness: 0.75 }), n), c = new THREE.Color(); I.receiveShadow = true; for (let k = 0; k < n; k++) { const x = (R() - 0.5) * 17, z = 4.6 - R() * R() * 14, s = 0.16 + 0.2 * R(); I.setMatrixAt(k, M.compose(V(x, h(x, z) - 0.01, z), new THREE.Quaternion().setFromAxisAngle(UP, R() * 6.28), V(1.1, s, 1.1))); I.setColorAt(k, c.setHSL(0.25 + 0.05 * R(), 0.5 + 0.12 * R(), 0.2 + 0.14 * R())); } g.add(I); }
  return g;
}
function buildFrame(parent) { // metal frame that holds the newton meter
  const g = new THREE.Group(); parent.add(g); const al = std("#c5cbd1", { metalness: 0.9, roughness: 0.33 }), j = blackM("#2a2f35"), bar = (a, b, r) => { const o = mesh(cyl(r, r, a.distanceTo(b), 20), al, g); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); };
  bar(V(-1.75, BAR + 0.1, 0), V(1.75, BAR + 0.1, 0), 0.06); for (const s of [-1, 1]) { mesh(sphere(0.13, 24, 18), j, g, s * 1.7, BAR + 0.08, 0); for (const q of [-1, 1]) { bar(V(s * 1.7, BAR + 0.05, 0), V(s * 2.15, 0.05, q * 1.05), 0.05); mesh(lathe([[0, 0], [0.17, 0], [0.17, 0.03], [0.06, 0.09], [0, 0.1]], 28), j, g, s * 2.15, 0.02, q * 1.05); } bar(V(s * 1.97, 2.2, -0.63), V(s * 1.97, 2.2, 0.63), 0.03); }
  mesh(new THREE.TorusGeometry(0.075, 0.02, 10, 28), al, g, 0, BAR + 0.04, 0).rotation.y = Math.PI / 2; mesh(cyl(0.085, 0.085, 0.1, 24), j, g, 0, BAR + 0.1, 0).rotation.z = Math.PI / 2; return g;
}
/** red arrow downwards for the weight; its length is in step with the newtons */
function forceArrow(parent, L) { const g = new THREE.Group(), m = std("#ff3d2e", { emissive: "#ff2a1c", emissiveIntensity: 0.7, roughness: 0.35 }), H = Math.min(0.3, L * 0.72), k = Math.max(0.8, H / 0.3); mesh(cyl(0.05 * k, 0.05 * k, L - H, 20), m, g, 0, -(L - H) / 2, 0); mesh(cyl(0.15 * k, 0, H, 28), m, g, 0, -L + H / 2, 0); g.traverse((o) => { o.castShadow = false; }); parent.add(g); return g; }

// ------------------------------------------------------------------ balance with two pans
const B = {};
function buildBalance(scene) {
  const g = B.g = new THREE.Group(); scene.add(g); const br = brassM(); mesh(rbox(2.1, 0.18, 1.0, 0.06), real("wood", "#6f3f24", { roughness: 0.35, clearcoat: 0.5 }), g, 0, 0.13, 0);
  mesh(lathe([[0, 0.2], [0.34, 0.2], [0.34, 0.25], [0.2, 0.3], [0.1, 0.42], [0.075, 0.8], [0.07, 2.4], [0.1, 2.46], [0.1, 2.54], [0.05, 2.6], [0.05, 2.78], [0, 2.8]], 40), br, g); const bm = B.beam = new THREE.Group(); bm.position.set(0, 2.72, 0.09); g.add(bm);
  const s = new THREE.Shape(); s.moveTo(-1.62, -0.02); s.quadraticCurveTo(-0.7, 0.02, 0, -0.1); s.quadraticCurveTo(0.7, 0.02, 1.62, -0.02); s.lineTo(1.62, 0.04); s.quadraticCurveTo(0.8, 0.12, 0, 0.17); s.quadraticCurveTo(-0.8, 0.12, -1.62, 0.04); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }), br, bm, 0, 0, -0.025);
  const pt = mesh(new THREE.ConeGeometry(0.022, 0.75, 12), std("#1d2024"), bm, 0, -0.45, 0.05); pt.rotation.x = Math.PI; const kn = mesh(cyl(0.07, 0.07, 0.12, 24), br, bm, 0, 0.02, 0); kn.rotation.x = Math.PI / 2; mesh(rbox(0.5, 0.16, 0.02, 0.05, 0.006), std("#f3f0e6"), g, 0, 1.92, 0.08); mesh(new THREE.PlaneGeometry(0.46, 0.14), std("#ffffff", { map: picture(256, 82, (c) => { c.fillStyle = "#f5f2e8"; c.fillRect(0, 0, 256, 82); c.fillStyle = "#222"; for (let k = -4; k <= 4; k++) c.fillRect(126 + k * 26, k ? 30 : 12, 4, k ? 30 : 58); }) }), g, 0, 1.92, 0.093);
  B.pans = [-1, 1].map(() => { const p = new THREE.Group(); g.add(p); mesh(lathe([[0, -1.72], [0.5, -1.7], [0.74, -1.62], [0.8, -1.54], [0.82, -1.54], [0.76, -1.66], [0.5, -1.74], [0, -1.76]], 64), br, p); for (let k = 0; k < 3; k++) { const a = k * 2.0944 + 0.52, e = V(Math.cos(a) * 0.79, -1.55, Math.sin(a) * 0.79), o = mesh(cyl(0.011, 0.011, e.length(), 8), steelM(), p); o.position.copy(e).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(UP, e.clone().normalize()); } mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 24), br, p, 0, 0, 0); return p; });
  const m = melon(B.pans[0], false); m.position.set(0, -1.69 + 0.665, 0); m.scale.setScalar(0.9); m.position.y = -1.7 + 0.6; m.rotation.y = 0.6;
  const w = new THREE.Group(); w.position.y = -1.715; B.pans[1].add(w); mesh(lathe([[0, 0], [0.36, 0], [0.38, 0.02], [0.38, 0.6], [0.36, 0.63], [0.12, 0.66], [0.08, 0.72], [0.09, 0.78], [0.15, 0.84], [0.14, 0.93], [0.06, 0.97], [0, 0.97]], 56), br, w); const lb = mesh(new THREE.CylinderGeometry(0.383, 0.383, 0.3, 40, 1, true, -0.72, 1.44), std("#fff", { map: picture(512, 212, (c) => { c.fillStyle = "#c79a45"; c.fillRect(0, 0, 512, 212); c.fillStyle = "#3a2508"; c.font = "700 170px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("2 kg", 256, 112); }), metalness: 0.5, roughness: 0.4 }), w, 0, 0.32, 0); lb.castShadow = false;
}
function poseBalance(a) { B.beam.rotation.z = a; B.pans.forEach((p, k) => { const s = k ? 1 : -1; p.position.set(s * 1.6 * Math.cos(a), 2.7 + s * 1.6 * Math.sin(a), 0.09); }); }

// ------------------------------------------------------------------ four worlds in a row (sizes not to scale)
const ROW = { g: null, m: [] }, WORLDS = [["Moon", "moon", 0.42, -3.3], ["Mars", "mars", 0.5, -1.25], ["Earth", "earth", 0.6, 0.95], ["Jupiter", "jupiter", 0.8, 3.25]], SUN = V(14, 13, 24), RY = 3.7, RS = 0.72;
function buildRow(scene) {
  const g = ROW.g = new THREE.Group(); scene.add(g); const al = std("#c5cbd1", { metalness: 0.9, roughness: 0.33 }), b = mesh(cyl(0.045, 0.045, 9.6, 20), al, g, 0, RY + 0.04, 0); b.rotation.z = Math.PI / 2;
  WORLDS.forEach(([name, id, r, x]) => {
    let o; const y = RY + 0.42 + r; if (id === "moon") { const q = makeMoon(r); q.u.uSun.value.copy(SUN); q.u.uAmb.value = 0.05; o = q.g; o.rotation.y = -Math.PI / 2; } else if (id === "earth") { const q = makeEarth(r); q.u.uSun.value.copy(SUN); q.u.uAmb.value = 0.05; q.u.uCloud.value = 0.75; q.lon(20); o = new THREE.Group(); q.g.rotation.y = -Math.PI / 2; o.add(q.g); } else o = mesh(sphere(r, 80, 56), real(id === "mars" ? "wgtMarsBall" : "wgtJup", "#ffffff", { roughness: 0.95 })); if (o.isMesh && id !== "moon") { o.geometry = sphere(1, 80, 56); o.scale.setScalar(r); } o.position.set(x, y, -0.35); g.add(o);
    const s = new THREE.Group(); s.position.set(x, RY, 0); s.scale.setScalar(RS); g.add(s); const m = newtonMeter(s), k = melon(s); ROW.m.push({ m, k, W: 2 * G[id] });
    const w = 0.34 + name.length * 0.115, t = mesh(rbox(w, 0.26, 0.03, 0.05, 0.008), std("#fff"), g, x, RY + 0.2, 0.09), tp = mesh(new THREE.PlaneGeometry(w - 0.03, 0.23), new THREE.MeshBasicMaterial({ map: picture(Math.round(w * 460), 110, (c, W, H) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H); c.fillStyle = "#14202c"; c.font = "700 84px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, W / 2, H / 2 + 5); }) }), g, x, RY + 0.2, 0.108); t.castShadow = tp.castShadow = false;
  });
}

// ------------------------------------------------------------------ gravity around the Earth: melons fall towards its centre
function globe(scene) {
  const g = new THREE.Group(), R0 = 1.4, C = V(0, 2.3, 0); scene.add(g); const e = makeEarth(R0); e.u.uSun.value.copy(SUN); e.u.uAmb.value = 0.12; e.u.uCloud.value = 0.7; e.lon(15); const o = new THREE.Group(); e.g.rotation.y = -Math.PI / 2; o.add(e.g); o.position.copy(C); g.add(o);
  const S = 0.32, H = 0.665 * S, dir = (a, z = 0) => V(Math.sin(a), Math.cos(a), z).normalize(), UPV = V(0, 1, 0), DOWN = V(0, -1, 0), mk = (d) => { const m = melon(g, false); m.scale.setScalar(S); m.quaternion.setFromUnitVectors(UPV, d); return { m, d }; };
  const M = [0.35, 2.55, 4.0, 5.35].map((a) => mk(dir(a, 0.12))), A = []; for (let k = 0; k < 10; k++) { const d = dir(k * 0.6283 + 0.05), a = forceArrow(g, 0.62); a.quaternion.setFromUnitVectors(DOWN, d.clone().negate()); a.position.copy(C).addScaledVector(d, R0 + 0.82); A.push(a); }
  const far = mk(dir(1.45, 0.1)), fa = forceArrow(g, 1.05); fa.quaternion.setFromUnitVectors(DOWN, far.d.clone().negate()); return { g, set(t) {
    M.forEach((q, k) => { const f = clamp((t - 1.0 - k * 0.7) / 1.3), on = 1 - seg(t, 7.0, 7.7); q.m.visible = on > 0.02; q.m.scale.setScalar(S * Math.max(0.01, on)); q.m.position.copy(C).addScaledVector(q.d, lerp(R0 + 1.05, R0 + H * 0.98, f * f)); });
    A.forEach((a, k) => { const p = seg(t, 4.3 + k * 0.08, 5.1 + k * 0.08) * (1 - seg(t, 6.9, 7.6)); a.visible = p > 0.01; a.scale.setScalar(Math.max(0.01, p)); });
    const on = seg(t, 7.4, 8.0), r = lerp(2.55, 4.15, seg(t, 8.2, 11.4)), w = (2.55 / r) ** 2; far.m.visible = fa.visible = on > 0.01; far.m.scale.setScalar(1.35 * S * Math.max(0.01, on)); far.m.position.copy(C).addScaledVector(far.d, r); fa.position.copy(far.m.position).addScaledVector(far.d, -0.12); fa.position.z += 0.24; fa.scale.setScalar(Math.max(0.01, on * w)); } }; // force: 1 / distance from the centre squared
}

const swing = (t, a, slow = 2.0) => (t < a ? 0 : 1 - Math.exp(-slow * (t - a)) * Math.cos(6.2 * (t - a)));   // how a spring settles
const MAIN = [0, 2.35, 0], PAN = 11;
export default {
  id: "weight", poster: 3, title: { en: "Does a melon weigh the same on the Moon?", vi: "Quả dưa có nặng như nhau trên Mặt Trăng không?" },
  scenes: [
    { name: "Question", dur: 7, en: "Is a melon as heavy on the Moon as on the Earth?", vi: "Mang một quả dưa hấu lên Mặt Trăng. Nó có nặng như ở Trái Đất không?", caps: [[0.8, 7, "Does a melon <b>weigh</b> the same on the Moon?"]],
      cam: [[0, [2.6, 1.0, 5.2], [0.3, 0.95, 0]], [7, [3.4, 2.4, 10.8], [-0.2, 2.35, 0]]] },
    { name: "Gravity", dur: 13.5, flow: true, en: "Gravity pulls everything towards the centre of the Earth, from every side. Further away, the pull is weaker. The melon is drawn much too big.", vi: "Lực hấp dẫn của Trái Đất kéo mọi vật về phía tâm Trái Đất, dù vật ở phía nào. Càng ra xa, lực càng yếu. (Quả dưa vẽ to hơn thật rất nhiều.)", caps: [[0.8, 7.2, "<b class='hi'>Gravity</b> pulls <b>towards the centre</b> of the Earth."], [8.0, 13.5, "Further away, the force is <b class='hi'>weaker</b>."]],
      cam: [[0, [-1.6, 3.2, 9.4], [0, 2.3, 0]], [7.2, [0.4, 2.9, 9.0], [0, 2.3, 0]], [10.5, [1.2, 2.7, 8.8], [1.45, 2.3, 0]], [13.5, [1.6, 2.7, 8.4], [1.5, 2.3, 0]]] },
    { name: "On Earth", dur: 13, en: "Mass is the amount of matter. Weight is the pull of gravity. On Earth, gravity pulls each kilogram with 10 newtons.", vi: "Khối lượng là lượng chất trong vật (kg). Trọng lượng là lực hấp dẫn kéo vật xuống (N). Trên Trái Đất mỗi 1 kg bị kéo với lực 10 N.", caps: [[0.8, 13, "<b class='lo'>Mass</b>: 2 kg"], [5.4, 13, "<b class='hi'>Weight</b> on Earth: 2 × 10 = <b>20 N</b>"]],
      cam: [[0, [-2.4, 2.4, 11.0], MAIN], [5.4, [-1.4, 2.6, 11.0], MAIN], [8.2, [0.3, 4.2, 4.2], [0.05, 3.75, 0]], [10.2, [0.3, 4.2, 4.2], [0.05, 3.75, 0]], [12.4, [1.4, 2.6, 10.8], MAIN], [13, [1.5, 2.6, 10.7], MAIN]] },
    { name: "On the Moon", dur: 19, flow: true, en: "The Moon pulls each kilogram with only 1.6 newtons, so the melon weighs less. But the balance still shows 2 kilograms, because the amount of matter has not changed.", vi: "Mặt Trăng hút yếu hơn: mỗi 1 kg chỉ bị kéo với lực 1.6 N. Nhưng cân thăng bằng cho thấy khối lượng vẫn là 2 kg: lượng chất không đổi.", caps: [[0.8, 10.6, "<b class='hi'>Weight</b> on the Moon: 2 × 1.6 = <b>3.2 N</b>"], [11.6, 19, "<b class='lo'>Mass</b> is still 2 kg."], [14.4, 19, "Only <b class='hi'>weight</b> changed."]],
      cam: [[0, [1.6, 2.5, 10.8], MAIN], [4.0, [0.8, 2.6, 10.6], MAIN], [6.3, [0.3, 4.4, 4.2], [0.05, 3.95, 0]], [7.8, [0.3, 4.4, 4.2], [0.05, 3.95, 0]], [9.8, [-1.2, 2.7, 9.7], [0, 2.5, 0]], [PAN - 0.01, [-1.4, 2.7, 9.6], [0, 2.5, 0]], [PAN, [-2.0, 2.4, 6.7], [-0.2, 1.5, 0]], [15, [0.6, 2.3, 7.3], [0, 1.5, 0]], [19, [1.6, 2.3, 7.0], [0.1, 1.5, 0]]] },
    { name: "Four worlds", dur: 10.5, en: "Jupiter pulls hardest: 25 newtons per kilogram. Sizes are not to scale, and Jupiter really has no solid ground.", vi: "Cùng quả dưa 2 kg ở bốn nơi. Sao Mộc hút mạnh nhất: 25 N/kg. (Kích thước không đúng tỉ lệ; Sao Mộc thật ra không có mặt đất.)", caps: [[0.8, 10.5, "Stronger gravity <i>→</i> more <b>weight</b>"]],
      cam: [[0, [-2.6, 2.9, 9.4], [-1.9, 2.85, 0]], [5.0, [2.2, 2.9, 10.6], [1.6, 2.75, 0]], [7.6, [0.2, 2.8, 13.2], [0, 2.6, 0]], [10.5, [-0.4, 2.8, 13.0], [0, 2.6, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The bag is 3 kilograms. Multiply by the strength of gravity on Mars. What does it weigh?", ans: "Right! It weighs 11.1 newtons.", vi: "Một chiếc cặp sách có khối lượng 3 kg ở trên Sao Hỏa. Nhân khối lượng với cường độ hấp dẫn ở đó.", caps: [[0.6, 10, "3 kg bag on <b>Mars</b>: 3.7 N/kg"], [2.4, 10, "<b class='hi'>Weight</b> in newtons?"], [10.5, 14, "<b class='big'>11.1 N</b> 3 × 3.7"]],
      cam: [[0, [-2.6, 1.7, 6.6], [0, 1.15, 0]], [10, [1.4, 2.0, 6.4], [0, 1.15, 0]], [10.01, [-1.2, 2.6, 11.0], MAIN], [14, [0.4, 2.8, 10.2], [0, 2.4, 0]]] }
  ],
  async build(S) {
    const { scene, hq } = S, P = { earth: place("earth", "wgtSoil", "#5d7a35", null, hq), moon: place("moon", "wgtMoon", "#8d8b87", "#7d7b78", hq), mars: place("mars", "wgtMars", "#a8694a", "#84503a", hq) }; for (const k in P) scene.add(P[k]);
    const rig = new THREE.Group(); scene.add(rig); buildFrame(rig); const top = new THREE.Group(); top.position.y = BAR; rig.add(top); const nm = newtonMeter(top), me = melon(rig), bag = schoolBag(rig), LEN = 1.15 / 20, ar = { earth: forceArrow(rig, 20 * LEN), moon: forceArrow(rig, 3.2 * LEN), mars: forceArrow(rig, 11.1 * LEN) };
    buildBalance(scene); buildRow(scene); const gl = globe(scene), stars = makeStars(700, 60); scene.add(stars); const far = makeEarth(1.5); far.lon(100); far.g.position.set(-7.5, 9.2, -24); far.g.rotation.y = -Math.PI / 2; scene.add(far.g);
    const sky = { earth: backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#5f9fd6"); l.addColorStop(0.62, "#d5e8f0"); l.addColorStop(1, "#8fae6a"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(10px)"; const q = rng(6); for (let k = 0; k < 90; k++) { const x = q() * 1000 - 20; c.fillStyle = ["#4f7a3a", "#6b9148", "#3e6634", "#86a45a"][k % 4]; c.beginPath(); c.arc(x, 350 - q() * 70 * (0.5 + 0.5 * Math.sin(x * 0.012 + 1)), 18 + q() * 32, 0, 7); c.fill(); } }),
      moon: new THREE.Color("#020306"), row: new THREE.Color("#04070f"), mars: backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#b98a63"); l.addColorStop(0.6, "#e6c39b"); l.addColorStop(1, "#c08a5e"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(5px)"; c.fillStyle = "#b27a54"; c.beginPath(); c.moveTo(0, 540); for (let x = 0; x <= 960; x += 20) c.lineTo(x, 335 - 26 * Math.sin(x * 0.009) - 12 * Math.sin(x * 0.031 + 1)); c.lineTo(960, 540); c.fill(); }) };
    const L = { earth: [3.0, "#fff1da", 0.95, 0.6, 0.6], moon: [3.6, "#ffffff", 0.05, 0.12, 0.28], mars: [2.7, "#ffe3c4", 0.7, 0.5, 0.45], row: [2.7, "#fff6ea", 0.25, 0.5, 0.5] };
    return function frame(K, T0) {
      const gv = K === 1, k = K === 0 ? 0 : K === 3 && T0 >= PAN ? 3 : K > 3 ? K : gv ? 4 : K - 1, t = K === 3 ? (k === 3 ? T0 - PAN : T0 * 1.18) : T0; gl.g.visible = gv; if (gv) gl.set(T0); // k, t: the older scenes keep their numbers and times
      const at = ["moon", "earth", "moon", "moon", "row", "mars"][k], l = L[at], W = { 1: 20, 2: 3.2, 5: 11.1 }[k] || 0; for (const q in P) P[q].visible = q === at; scene.background = sky[at]; S.key.intensity = l[0]; S.key.color.set(l[1]); S.hemi.intensity = l[2]; S.fill.intensity = l[3]; scene.environmentIntensity = l[4]; S.rim.intensity = at === "row" ? 1.6 : at === "moon" ? 0.5 : 1.1;
      stars.visible = at === "moon" || at === "row"; far.g.visible = at === "moon"; far.u.uSun.value.set(20, 24, 10); rig.visible = k !== 3 && k !== 4; B.g.visible = k === 3; ROW.g.visible = k === 4 && !gv;
      me.visible = k < 3; bag.visible = k === 5; for (const q in ar) ar[q].visible = false;
      if (rig.visible) {
        const hung = k === 1 || k === 2 || (k === 5 && t >= 10), T = k === 5 ? 10.2 : k === 1 ? 2.6 : 2.0, N = hung ? W * swing(t, T, k === 5 ? 1.7 : 1.5) : 0, hook = BAR + nm.set(N), o = k === 5 ? bag : me, rest = k === 5 ? 1.99 : 1.69; // rest: height of the loop when it stands on the ground
        o.position.set(0, hung ? lerp(rest, hook + 0.055, k === 5 ? 1 : seg(t, 0.5, T - 0.1)) : rest, 0.02); o.rotation.y = k === 5 ? 0.25 : 0.4;
        if (hung) { const p = seg(t, T + 2.2, T + 3.0), a = ar[at]; a.visible = p > 0.01; a.scale.setScalar(Math.max(0.01, p)); a.position.set(0, hook - 0.98, k === 5 ? 0.6 : 0.72); }
      } else if (k === 3) poseBalance(0.13 * Math.exp(-0.75 * t) * Math.cos(2.1 * t));
      else ROW.m.forEach((r, i) => { const y = r.m.set(r.W * swing(t, 0.3 + i * 1.1, 1.6)); r.k.position.set(0, y + 0.055, 0.02); r.k.rotation.y = 0.4 + i; });
    };
  }
};

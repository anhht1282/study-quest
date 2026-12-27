// Film "Which foods contain starch?" - Science 8, topic 7.1 (lab-starch).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop, radial, studio, glass, liquidMat, vessel, bench } from "./core.js";

const v2 = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
export const lathe = (pts, n = 64, soft = 0) => new THREE.LatheGeometry(soft ? new THREE.SplineCurve(v2(pts)).getPoints(soft) : v2(pts), n);
const Q = new THREE.Quaternion(), M = new THREE.Matrix4(), E3 = new THREE.Euler();

// ------------------------------------------------------------------ looks of the foods (q = local position, y up)
LOOKS.starchPotato = "float n = fbm(q * 7.), s = vn(q * 46.); hgt = .004 * s; float r = length(q.xz) + .03 * fbm(q * 5.); float ring = smoothstep(.035, .0, abs(r - .73)); tint = mix(vec3(.93, .90, .80), vec3(1.06, 1.05, 1.02), n * 1.2) * (.95 + .08 * s) * mix(vec3(1.), vec3(.90, .84, .66), ring);";
LOOKS.starchPeel = "float n = fbm(q * 5.), s = vn(q * 34.); float eye = smoothstep(.24, .10, cells(q * 2.3 + 5.).x); hgt = .012 * n + .006 * s - .03 * eye; tint = mix(vec3(.62, .52, .42), vec3(1.12, 1.06, .98), n * 1.35) * mix(.88, 1.06, s) * (1. - .4 * eye);";
LOOKS.starchCrumb = "vec2 c = cells(q * 7.), d = cells(q * 17. + 4.); float a = smoothstep(.36, .12, c.x), b = smoothstep(.42, .16, d.x), n = fbm(q * 4.); hgt = -.05 * a - .02 * b + .008 * vn(q * 50.); tint = mix(vec3(.92, .86, .74), vec3(1.05, 1.03, .98), n * 1.3) * (1. - .30 * a) * (1. - .16 * b);";
LOOKS.starchCrust = "float n = fbm(q * 5.), s = vn(q * 40.); hgt = .012 * n + .004 * s; tint = mix(vec3(.55, .42, .34), vec3(1.2, 1.1, .95), n * 1.35) * (.9 + .15 * s);";
LOOKS.starchCuke = `float r = length(q.xz), a = atan(q.z, q.x); float lobe = .5 + .5 * cos(a * 3.), core = smoothstep(.60, .52, r + .03 * sin(a * 9.));
  float k = a * 21. / 6.28318, id = floor(k), rr = .40 + .10 * h3(vec3(id, 2., 5.)); vec2 e = vec2((fract(k) - .5) * .30 * r, r - rr); float seed = smoothstep(1.1, .75, length(e / vec2(.05, .13))) * step(.12, lobe);
  float jelly = core * (.45 + .55 * fbm(vec3(q.xz * 7., 1.))); float split = core * smoothstep(.028, .0, abs(sin(a * 1.5 + .5)) * r) * step(.03, r);
  hgt = .012 * seed - .006 * jelly + .003 * vn(q * 40.); tint = mix(vec3(1.0, 1.05, .90), vec3(.62, .82, .42), jelly); tint = mix(tint, vec3(1.25, 1.12, 1.12), seed); tint = mix(tint, vec3(.72, .84, .55), split * .7); tint = mix(tint, vec3(.55, .80, .36), smoothstep(.84, 1., r));`;
LOOKS.starchCukeSkin = "float a = atan(q.z, q.x), s = .5 + .5 * sin(a * 11. + 2. * fbm(q * 3.)); hgt = .008 * vn(q * 14.); tint = mix(vec3(.55, .62, .5), vec3(1.25, 1.3, 1.1), s * s) * (.85 + .3 * vn(q * 20.));";
LOOKS.starchCheese = "float n = fbm(q * 3.); hgt = .004 * vn(q * 24.) + .005 * n; tint = mix(vec3(.93, .86, .70), vec3(1.05, 1.04, 1.0), n * 1.3);";
LOOKS.starchGrain = "float d = length(q - vec3(0., .62, 0.)); float s = .5 + .5 * sin(d * 26. + 1.5 * fbm(q * 3.)); hgt = .004 * s; tint = vec3(.93 + .09 * s) * (.85 + .3 * vn(q * 5.));";
LOOKS.starchRice = "float s = vn(q * 22.); hgt = .003 * s; tint = vec3(.93 + .09 * s);";

/** real() material that iodine can soak into: u.uDrop = up to 5 spots (x, z, radius), u.uDark 0 orange-brown .. 1 blue-black */
function soak(look, color, o) {
  const m = real(look, color, o), first = m.onBeforeCompile, u = m.userData.soak = { uDrop: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector3(0, 0, -1)) }, uDark: { value: 0 }, uLow: { value: -9 } };
  m.onBeforeCompile = (s) => {
    first(s); Object.assign(s.uniforms, u); s.fragmentShader = "uniform vec3 uDrop[5]; uniform float uDark, uLow; float gWet = 0.;\n" + s.fragmentShader
      .replace("diffuseColor.rgb *= tint;", `diffuseColor.rgb *= tint; { float w = 0., k = 0., e = .16 * (fbm(q * 5.) - .45) + .05 * (vn(q * 22.) - .5);
        for (int i = 0; i < 5; i++) { float r = uDrop[i].z; if (r > 0.) { float d = length(q.xz - uDrop[i].xy) + e * min(1., r * 3.); w = max(w, smoothstep(r, r - .07, d)); k = max(k, smoothstep(r * 1.05, r * .1, d)); } }
        float dk = smoothstep(1. - uDark * 1.25, 1.25 - uDark * 1.25, .35 * k + .65 * fbm(q * 9.) + .12) * step(.001, uDark); vec3 io = mix(vec3(.60, .19, .018), vec3(.32, .075, .006), k * .8), bb = mix(vec3(.020, .019, .060), vec3(.004, .005, .014), k);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(io, bb, max(dk, smoothstep(.8, 1., uDark))), w * .97 * step(uLow, q.y)); gWet = w * step(uLow, q.y); }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .16, gWet);");
  };
  m.customProgramCacheKey = () => "soak-" + look; return m;
}
/** a flat piece of food: outline(a) gives [x, z]; cut faces and rim have their own material */
function slab(outline, h, cut, rim, bevel = 0.03, n = 90) {
  const sh = new THREE.Shape(); for (let k = 0; k < n; k++) { const p = outline(k / n * Math.PI * 2); k ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]); } sh.closePath();
  const G = new THREE.ExtrudeGeometry(sh, { depth: h - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 4, steps: 2 }); G.rotateX(-Math.PI / 2); G.translate(0, bevel, 0); return mesh(G, [cut, rim]);
}
const wob = (r, a) => (t) => { const k = r * (1 + 0.035 * Math.sin(2 * t + a) + 0.03 * Math.sin(3 * t + 2 * a)); return [k * 1.12 * Math.cos(t), k * 0.92 * Math.sin(t)]; };
const potOut = wob(0.86, 1), loaf = (t) => { const c = Math.cos(t), s = Math.sin(t), p = 0.32, x = Math.sign(c) * Math.pow(Math.abs(c), p * 1.5), y = Math.sign(s) * Math.pow(Math.abs(s), s > 0 ? 0.8 : 0.3); return [x * (0.86 + 0.1 * clamp(y * 1.4)), y * 0.86]; };

function cheese() {   // a wedge whose cut sides have real hollows
  const g = new THREE.Group(), cut = soak("starchCheese", "#f3cd62", { roughness: 0.42, clearcoat: 0.15 }), rind = real("starchCheese", "#d9a441", { roughness: 0.6 }), L = 1.75, H = 0.72, W = 0.62, R = rng(77);
  const A = V(-1.0, 0, 0), B = V(L - 1.0, 0, W), C = V(L - 1.0, 0, -W);
  const side = (P, S, mat, holes, seed) => {
    const len = P.distanceTo(S), nx = holes ? 150 : 12, ny = holes ? 62 : 6, G = new THREE.PlaneGeometry(len, H, nx, ny), p = G.attributes.position, dir = S.clone().sub(P).normalize(), nrm = V(-dir.z, 0, dir.x), hs = []; for (let k = 0; k < holes; k++) hs.push([(-0.36 + 0.8 * ((k + 0.5) / holes)) * len + 0.05 * (R() - 0.5), (k % 2 ? 0.17 : -0.15) * H + (R() - 0.5) * 0.1, 0.07 + 0.09 * R()]);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); let d = 0; hs.forEach(([a, b, r]) => { const q = (x - a) * (x - a) / 1.3 + (y - b) * (y - b); if (q < r * r) d = Math.max(d, Math.sqrt(r * r - q)); }); const e = Math.max(0, Math.abs(y) / (H / 2) - 0.94) / 0.06; const o = P.clone().addScaledVector(dir, x + len / 2).addScaledVector(nrm, -d + 0.012 * e * e); p.setXYZ(i, o.x, y + H / 2, o.z); }
    G.computeVertexNormals(); mat.side = THREE.DoubleSide; mesh(G, mat, g);
  };
  side(A, B, cut, 6); side(C, A, cut, 6); side(B, C, rind, 0);
  for (const y of [0, H]) { const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute([A.x, y, A.z, B.x, y, B.z, C.x, y, C.z], 3)); G.setIndex([0, 1, 2]); G.computeVertexNormals(); mesh(G, cut, g); }
  cut.userData.soak.uLow.value = H - 0.01; return { g, soak: cut.userData.soak, H };
}
/** curling water vapour on a plane that faces the camera */
export function steam(w, h, seed = 0, strength = 0.5, color = "#edf5ff") {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: strength }, sd: { value: seed }, col: { value: new THREE.Color(color) } }, vertexShader: "varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 u; uniform float t, a, sd; uniform vec3 col; float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fb(vec2 p) { return .5 * n(p) + .25 * n(p * 2.1) + .125 * n(p * 4.3) + .06 * n(p * 8.1); }
      void main() { vec2 p = vec2(u.x * 3.2, u.y * 2.2 - t * .55) + sd; float w = fb(p * 1.1); p.x += 1.9 * (w - .45) * (.3 + u.y); float s = pow(smoothstep(.36, .78, fb(p + vec2(0., -t * .12)) * 1.12), 1.4); float x = abs(u.x - .5 - .12 * (n(vec2(u.y * 2. - t * .5, sd)) - .5)) * 2.;
        gl_FragColor = vec4(col, a * s * smoothstep(.75 + .2 * u.y, .1, x) * smoothstep(0., .14, u.y) * smoothstep(1., .35, u.y)); }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.renderOrder = 9; o.set = (time, cam, a = strength) => { m.uniforms.t.value = time; m.uniforms.a.value = a; o.visible = a > 0.01; o.rotation.y = Math.atan2(cam.position.x - o.position.x, cam.position.z - o.position.z); }; return o;
}
const plate = (parent, x, z, r = 1.15) => { const m = mesh(lathe([[0.001, 0.05], [0.62 * r, 0.05], [0.72 * r, 0.09], [0.97 * r, 0.17], [r, 0.19], [r, 0.165], [0.74 * r, 0.05], [0.6 * r, 0], [0.001, 0]], 80), new THREE.MeshPhysicalMaterial({ color: "#e9ecec", roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.1, side: THREE.DoubleSide }), parent, x, 0, z); return m; };
function potato(s, seed) { const G = new THREE.SphereGeometry(1, 72, 54), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.06 * Math.sin(2.3 * x + seed) + 0.05 * Math.cos(2.9 * z + y * 2 + seed) + 0.03 * Math.sin(5 * y + seed); p.setXYZ(i, x * k * 0.98, y * k * 0.62, z * k * 0.7); } G.scale(s, s, s); G.computeVertexNormals(); return mesh(G, real("starchPeel", "#c69a62", { roughness: 0.75 })); }

function bottle(parent) {   // brown glass bottle; the dropper is a separate thing
  const g = new THREE.Group(); parent.add(g); const amber = new THREE.MeshPhysicalMaterial({ color: "#7a3408", roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.86, envMapIntensity: 1.6 });
  mesh(lathe([[0.001, 0], [0.38, 0], [0.43, 0.05], [0.43, 0.88], [0.4, 0.98], [0.22, 1.1], [0.2, 1.14], [0.2, 1.3], [0.23, 1.31], [0.23, 1.36], [0.17, 1.36], [0.16, 1.1]], 64), amber, g);
  mesh(cyl(0.436, 0.436, 0.52, 64), new THREE.MeshStandardMaterial({ color: "#f3efe2", roughness: 0.8, map: labelTex() }), g, 0, 0.46, 0); return g;
}
const labelTex = () => { const c = document.createElement("canvas"); c.width = 1024; c.height = 200; const x = c.getContext("2d"); x.fillStyle = "#f6f1e3"; x.fillRect(0, 0, 1024, 200); x.fillStyle = "#c4631a"; x.fillRect(0, 0, 1024, 22); x.fillRect(0, 178, 1024, 22); x.fillStyle = "#3a2413"; x.font = "bold 84px Arial"; x.textAlign = "center"; for (const k of [0, 512, 1024]) x.fillText("iodine", k, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function dropper(parent) {
  const g = new THREE.Group(); parent.add(g); const pr = [[0.018, 0], [0.022, 0.16], [0.05, 0.34], [0.075, 0.46], [0.075, 1.35]], G = mesh(lathe([...pr, ...pr.map(([r, y]) => [r + 0.016, y]).reverse(), pr[0]], 40), glass("#e8f6fa", 1.5), g); G.castShadow = false; G.renderOrder = 6;
  const liq = mesh(lathe([[0.001, 0.005], ...pr.slice(0, 4), [0.072, 0.98], [0.001, 0.96]], 32), liquidMat("#a8480a", 0.93), g); liq.renderOrder = 3; const rub = new THREE.MeshPhysicalMaterial({ color: "#20242a", roughness: 0.55, clearcoat: 0.2 });
  mesh(cyl(0.13, 0.13, 0.13, 40), rub, g, 0, 1.32, 0); const bulb = mesh(lathe([[0.1, 1.38], [0.115, 1.42], [0.15, 1.52], [0.165, 1.68], [0.15, 1.86], [0.09, 1.97], [0.001, 2.0]], 48, 40), rub, g);
  const drop = mesh(lathe([[0.001, -0.075], [0.045, -0.06], [0.066, -0.015], [0.052, 0.035], [0.02, 0.085], [0.001, 0.12]], 28, 24), liquidMat("#b04c08", 0.95), parent); drop.renderOrder = 4; return { g, bulb, drop };
}

// ------------------------------------------------------------------ inside a potato: cells full of starch grains (model)
function buildCells(scene, hq) {
  const g = new THREE.Group(); scene.add(g); const R = rng(41), at = [[0, 0, 0], [2.05, 0.35, -0.2], [-2.05, -0.25, -0.1], [1.0, 1.85, -0.35], [-1.1, 1.75, -0.2], [0.95, -1.85, -0.25], [-1.15, -1.95, -0.3], [3.05, 2.1, -0.6], [-3.15, 1.6, -0.5], [3.0, -1.6, -0.5], [-3.2, -2.1, -0.5], [4.1, 0.3, -0.6], [-4.15, -0.3, -0.7]], N = hq ? 34 : 20;
  const wall = new THREE.MeshPhysicalMaterial({ color: "#f3e6bf", roughness: 0.3, transparent: true, depthWrite: false, side: THREE.DoubleSide, clearcoat: 0.6 }), wb = { value: 1 };
  wall.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.7); diffuseColor.a = .05 + .8 * fr;\n#include <opaque_fragment>"); };
  const grainMat = real("starchGrain", "#ffffff", { roughness: 0.32, clearcoat: 0.5 }), first = grainMat.onBeforeCompile; grainMat.onBeforeCompile = (s) => { first(s); s.vertexShader = s.vertexShader.replace("vRest = (instanceMatrix * vec4(position, 1.)).xyz;", ""); }; grainMat.customProgramCacheKey = () => "starch-grain";
  const G = new THREE.InstancedMesh(new THREE.SphereGeometry(1, hq ? 16 : 12, hq ? 12 : 9), grainMat, at.length * N); G.castShadow = G.receiveShadow = true; G.frustumCulled = false; g.add(G); const grains = [];
  at.forEach(([x, y, z], c) => {
    const C = new THREE.IcosahedronGeometry(1.12, 12), p = C.attributes.position, a = R() * 6; const near = at.map((b) => V(b[0] - x, b[1] - y, b[2] - z)).filter((d) => d.length() > 0.1 && d.length() < 3);
    for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)); v.multiplyScalar(1.12); near.forEach((d) => { const L = d.length(), n = d.clone().divideScalar(L), over = v.dot(n) - L * 0.485; if (over > 0) v.addScaledVector(n, -over); }); v.multiplyScalar(1 + 0.012 * Math.sin(5 * v.x + a)); p.setXYZ(i, v.x, v.y, v.z); } C.computeVertexNormals();
    const w = mesh(C, wall, g, x, y, z); w.castShadow = false; w.renderOrder = 6; const put = [];
    for (let k = 0, tries = 0; k < N && tries < 3000; tries++) { const s = 0.12 + 0.13 * R() * (1 - k / N * 0.5), q = V(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1); if (q.length() > 0.86) continue; q.multiplyScalar(0.98); if (put.some((o) => o.q.distanceTo(q) < (o.s + s) * 0.92)) continue; put.push({ q, s }); grains.push({ p: q.clone().add(V(x, y, z)), s, r: [R() * 6, R() * 6, R() * 6], d: 0, j: R() }); k++; }
  });
  G.count = grains.length; const a = new THREE.Color(), plain = new THREE.Color("#fbf3dc"), io = new THREE.Color("#c06a1c"), dark = new THREE.Color("#1d1c48");
  grains.forEach((o, k) => { M.compose(o.p, Q.setFromEuler(E3.set(...o.r)), V(o.s * 0.82, o.s * 1.2, o.s * 0.86)); G.setMatrixAt(k, M); G.setColorAt(k, plain); });
  const w0 = new THREE.Color("#f3e6bf"), w1 = new THREE.Color("#e8a552");
  return { g, set(p) { wall.color.copy(w0).lerp(w1, seg(p, 0, 0.35)); grains.forEach((o, k) => { const f = (o.p.x + 5) / 10 * 0.45 + 0.1 * o.j; a.copy(plain).lerp(io, 0.55 * seg(p, f, f + 0.14)).lerp(dark, seg(p, f + 0.08, f + 0.4)); G.setColorAt(k, a); }); G.instanceColor.needsUpdate = true; } };
}

function riceBowl(parent, hq) {
  const g = new THREE.Group(); parent.add(g); const por = new THREE.MeshPhysicalMaterial({ color: "#f4f6f7", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, side: THREE.DoubleSide }), blue = new THREE.MeshPhysicalMaterial({ color: "#1f4f9c", roughness: 0.2, clearcoat: 1 });
  mesh(lathe([[0.001, 0.12], [0.5, 0.12], [0.52, 0], [0.58, 0], [0.6, 0.14], [0.95, 0.42], [1.2, 0.8], [1.3, 1.14], [1.27, 1.16], [1.24, 1.12], [1.12, 0.8], [0.9, 0.48], [0.5, 0.22], [0.001, 0.2]], 96), por, g);
  for (const [r, y, w] of [[1.302, 1.09, 0.02], [1.284, 1.02, 0.009], [0.605, 0.16, 0.012]]) { const t = mesh(new THREE.TorusGeometry(r, w, 10, 96), blue, g, 0, y, 0); t.rotation.x = Math.PI / 2; }
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.2832, fl = new THREE.Group(); g.add(fl); fl.position.set(Math.cos(a) * 1.198, 0.78, Math.sin(a) * 1.198); fl.rotation.y = -a; fl.rotation.z = -0.42; for (let j = 0; j < 5; j++) { const p = mesh(sphere(0.045, 12, 8), blue, fl, 0, Math.sin(j * 1.257) * 0.06, Math.cos(j * 1.257) * 0.06); p.scale.set(0.2, 1, 1); } }
  const n = hq ? 1700 : 900, R = rng(5), G = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.027, 0.13, 2, 7), real("starchRice", "#fbfaf4", { roughness: 0.38, clearcoat: 0.35 }), n); G.castShadow = G.receiveShadow = true; g.add(G);
  const dome = (r) => 1.02 + 0.5 * Math.sqrt(Math.max(0, 1 - r * r / 1.44)); mesh(lathe([[1.17, 0.95], [1.05, 1.16], [0.8, 1.33], [0.4, 1.45], [0.001, 1.49]], 48), std("#e6e3d8", { roughness: 0.9 }), g);
  for (let k = 0; k < n; k++) { const r = Math.sqrt(R()) * 1.16, a = R() * 6.283; M.compose(V(Math.cos(a) * r, dome(r) - 0.02 + 0.03 * R(), Math.sin(a) * r), Q.setFromEuler(E3.set(1.57 + (R() - 0.5) * 1.1, 0, R() * 6.28, "YXZ")), V(1, 0.85 + R() * 0.4, 1)); G.setMatrixAt(k, M); }
  return g;
}

const TOP = 0.16, P3 = [V(-0.3, 0, 0.12), V(0.32, 0, 0.2), V(0.02, 0, -0.26)];
export default {
  id: "lab-starch", title: { en: "Which foods contain starch?", vi: "Thức ăn nào có tinh bột?" },
  scenes: [
    { name: "Question", dur: 8, en: "Starch is a carbohydrate. How can you find out which foods contain it?", vi: "Tinh bột là một loại carbohydrate. Làm sao biết thức ăn nào có tinh bột?", caps: [[0.8, 8, "Which foods contain <b>starch</b>?"]],
      cam: [[0, [-2.6, 3.6, 6.6], [-0.3, 0.2, 0]], [8, [1.8, 3.3, 6.3], [0.15, 0.2, 0.1]]] },
    { name: "Test", dur: 15, en: "Put a few drops of orange-brown iodine solution on a slice of potato. If it turns blue-black, there is starch.", vi: "Nhỏ dung dịch iodine màu nâu cam lên lát khoai tây. Màu xanh đen cho biết có tinh bột.", caps: [[0.8, 15, "Add <b class='hi'>iodine solution</b>: orange-brown."], [8.2, 15, "<b class='lo'>Blue-black</b> means starch."]],
      cam: [[0, [2.6, 2.5, 5.6], [0.15, 0.75, 0]], [5.6, [1.2, 2.9, 5.0], [0.05, 0.55, 0]], [8.4, [0.5, 3.3, 3.6], [0, 0.2, 0]], [15, [-0.5, 3.1, 3.5], [0, 0.2, 0]]] },
    { name: "No starch", dur: 12, en: "Now try cucumber. The iodine stays orange-brown, so the test finds no starch.", vi: "Dưa chuột: iodine vẫn màu nâu cam, vậy không thấy tinh bột.", caps: [[0.8, 12, "Cucumber: iodine <b class='hi'>stays</b> orange-brown."], [7.6, 12, "<b>No starch</b> found."]],
      cam: [[0, [-2.4, 2.5, 5.4], [0, 0.7, 0]], [5.4, [-1.0, 2.9, 4.8], [0, 0.5, 0]], [7.8, [0, 3.3, 3.5], [0, 0.2, 0]], [12, [0.6, 3.1, 3.5], [0, 0.2, 0]]] },
    { name: "Close up", dur: 12, en: "This is a model of potato cells, magnified many times. They are full of starch grains.", vi: "Phóng to rất nhiều lần: tế bào khoai tây chứa đầy hạt tinh bột. Hình là mô hình.", caps: [[0.8, 12, "Potato cells store <b>starch grains</b>."], [4.0, 12, "Iodine turns them <b class='lo'>blue-black</b>."]],
      cam: [[0, [0.4, 0.5, 9.4], [0, 0.0, 0]], [4.0, [-1.0, 0.4, 6.0], [-0.2, -0.05, 0]], [12, [1.3, 0.5, 6.4], [0.1, -0.05, 0]]] },
    { name: "Meals", dur: 10, en: "Rice has lots of starch. Your body breaks it down into glucose to get energy.", vi: "Cơm có nhiều tinh bột. Cơ thể phân giải tinh bột thành glucose để có năng lượng.", caps: [[0.8, 10, "Rice has lots of starch."], [3.8, 10, "It gives you <b>energy</b>."]],
      cam: [[0, [-2.6, 3.0, 6.2], [0.1, 0.72, 0]], [10, [1.6, 2.7, 5.4], [0.05, 0.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Look at the colour of the iodine on the cheese. Is there starch in it?", ans: "No starch! The iodine did not change colour.", vi: "Nhìn màu của iodine trên miếng phô mai.", caps: [[0.6, 10, "Iodine on cheese stays orange-brown."], [2.6, 10, "Does cheese contain <b>starch</b>?"], [10.5, 14, "<b class='big'>No starch!</b>"]],
      cam: [[0, [2.6, 2.6, 5.4], [0, 0.6, 0]], [10, [0.8, 3.0, 4.5], [0, 0.45, 0]], [14, [-0.2, 3.0, 4.1], [0, 0.45, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, bg = studio("#5b6f78", "#2b3d47", "#111b22"), micro = backdrop((c) => radial(c, 480, 250, 640, [[0, "#fffaf0"], [0.55, "#f1dfb8"], [1, "#a8895a"]])), warm = studio("#7d6a55", "#40332a", "#17110d");
    const desk = bench(20, 9.6, "#6f4a31"); scene.add(desk);
    // foods on their own plates
    const all = new THREE.Group(); scene.add(all); const crumb = () => soak("starchCrumb", "#f0dcb4", { roughness: 0.9 }), crust = real("starchCrust", "#b06a2c", { roughness: 0.65 }), pcut = () => soak("starchPotato", "#f4e3a4", { roughness: 0.4, clearcoat: 0.25 }), peel = real("starchPeel", "#c69a62", { roughness: 0.75 }), ccut = () => soak("starchCuke", "#c6dd96", { roughness: 0.25, clearcoat: 0.6 }), cskin = real("starchCukeSkin", "#2f6a2b", { roughness: 0.35, clearcoat: 0.4 });
    const bread = slab(loaf, 0.24, crumb(), crust, 0.05), at = (o, p, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { p.add(o); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); return o; };
    const pl = [[-2.35, -0.65], [-0.85, 0.95], [0.85, -0.95], [2.4, 0.65]]; pl.forEach(([x, z]) => plate(all, x, z, 1.12));
    at(bread, all, -2.4, 0.1, -0.6, 0, 0.3, 0, 0.92); at(bread.clone(), all, -2.3, 0.33, -0.78, 0.16, -0.25, 0.05, 0.92);
    at(potato(0.62, 1), all, -1.1, 0.45, 0.68, 0, 0.5, 0.05); at(slab(potOut, 0.2, pcut(), peel), all, -0.45, 0.24, 1.25, 0.12, 0.4, 0.12, 0.46); at(slab(potOut, 0.2, pcut(), peel), all, -0.92, 0.13, 1.5, -0.1, 1.2, 0, 0.44);
    const cm = ccut(), circ = (t) => [Math.cos(t), Math.sin(t)]; for (let k = 0; k < 6; k++) { const a = k * 1.05; at(slab(circ, 0.24, cm, cskin, 0.035), all, 0.85 + 0.42 * Math.cos(a), 0.15 + 0.012 * k, -0.93 + 0.42 * Math.sin(a), 0.2 * Math.sin(a), a, -0.2 * Math.cos(a), 0.4); }
    const ch0 = cheese(); at(ch0.g, all, 2.4, 0.06, 0.65, 0, 0.6, 0, 0.8);
    // the test: white tile, a piece of food, the dropper
    const lab = new THREE.Group(); scene.add(lab); const tr = (t) => { const p = 0.12, c = Math.cos(t), s = Math.sin(t); return [2.0 * Math.sign(c) * Math.pow(Math.abs(c), p), 1.45 * Math.sign(s) * Math.pow(Math.abs(s), p)]; }, tm = new THREE.MeshPhysicalMaterial({ color: "#eef1f0", roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05 }); lab.add(slab(tr, TOP, tm, tm, 0.04, 200));
    const bot = bottle(lab); bot.position.set(-2.75, 0, -1.0); bot.rotation.y = 0.55; const dr = dropper(lab); dr.g.scale.setScalar(0.66);
    const pot = slab(potOut, 0.3, pcut(), peel, 0.03, 120), cuk = slab(circ, 0.34, ccut(), cskin, 0.04, 120), che = cheese(); lab.add(pot, cuk, che.g); pot.position.y = cuk.position.y = che.g.position.y = TOP; cuk.scale.set(0.86, 0.8, 0.86); che.g.rotation.y = 0.45; che.g.position.x = 0.1;
    const cells = buildCells(scene, hq), meal = new THREE.Group(); scene.add(meal); riceBowl(meal, hq); const vap = steam(2.4, 2.6, 3, 0.85); vap.position.set(0, 2.45, 0); meal.add(vap);
    const cw = new THREE.MeshPhysicalMaterial({ color: "#5c1c16", roughness: 0.3, clearcoat: 0.8 }); for (const s of [0, 1]) { const c = mesh(cyl(0.028, 0.05, 3.4, 20), cw, meal, 1.95 + 0.22 * s, 0.13, 0.35); c.rotation.set(Math.PI / 2 - 0.02, 0, 0.12 - 0.05 * s); }
    const rest = mesh(new THREE.CapsuleGeometry(0.075, 0.5, 6, 20), new THREE.MeshPhysicalMaterial({ color: "#e8eef2", roughness: 0.2, clearcoat: 1 }), meal, 1.9, 0.045, -0.85); rest.rotation.z = Math.PI / 2;

    /** drops fall at times T on the food; returns nothing, sets the dropper, the drop and the stain */
    function drip(t, u, sc, top, spots, T, leave, dark) {
      const tip = top + 0.62, come = seg(t, T[0] - 2.4, T[0] - 0.6), go = seg(t, leave, leave + 1.5), p = spots[0].clone(); for (let i = 1; i < spots.length; i++) p.lerp(spots[i], seg(t, T[i - 1] + 0.25, T[i] - 0.15));
      const away = 1 - come + go; dr.g.position.set(p.x + 2.6 * away, tip + 1.7 * away, p.z - 0.3 * away); dr.g.rotation.set(0.05, 0, -0.16 - 0.25 * away); let sq = 0; dr.drop.visible = false;
      T.forEach((a, i) => { sq = Math.max(sq, seg(t, a - 0.45, a) * (1 - seg(t, a + 0.05, a + 0.4))); const fall = (t - a) / 0.32, grow = seg(t, a - 0.45, a); if (grow > 0 && fall < 1) { dr.drop.visible = true; const f = Math.max(0, fall); dr.drop.position.set(p.x, lerp(tip - 0.05, top + 0.03, f * f), p.z); dr.drop.scale.setScalar(grow); if (f > 0) dr.drop.position.x = spots[i].x, dr.drop.position.z = spots[i].z; }
        u.uDrop.value[i].set(spots[i].x / sc, spots[i].z / sc, t > a + 0.32 ? (0.1 + 0.3 * (1 - Math.exp(-(t - a - 0.32) * 1.1))) / sc : -1); }); for (let i = T.length; i < 5; i++) u.uDrop.value[i].z = -1;
      dr.bulb.scale.set(1 - 0.28 * sq, 1, 1 + 0.06 * sq); u.uDark.value = dark;
    }
    return function frame(k, t, time) {
      all.visible = k === 0; lab.visible = k === 1 || k === 2 || k === 5; cells.g.visible = k === 3; meal.visible = k === 4; desk.visible = k !== 3; pot.visible = k === 1; cuk.visible = k === 2; che.g.visible = k === 5;
      scene.background = k === 3 ? micro : k === 4 ? warm : bg; S.key.intensity = k === 3 ? 2.2 : 2.5; S.key.color.set(k === 4 ? "#ffe6c4" : "#fff3e2"); S.hemi.intensity = k === 3 ? 1.5 : 0.6; S.rim.intensity = k === 3 ? 0.8 : 1.6; S.fill.intensity = k === 3 ? 1.2 : 0.7; scene.environmentIntensity = k === 3 ? 0.9 : 0.65;
      if (k === 1) drip(t, pot.material[0].userData.soak, 1, TOP + 0.3, P3, [3.6, 4.8, 6.0], 6.6, seg(t, 7.4, 10.8));
      else if (k === 2) drip(t, cuk.material[0].userData.soak, 0.86, TOP + 0.272, P3, [3.0, 4.1, 5.2], 5.8, 0);
      else if (k === 3) cells.set(lin(t, 4.2, 10.4));
      else if (k === 4) vap.set(time, camera);
      else if (k === 5) { const c = Math.cos(0.45), s = Math.sin(0.45), u = che.soak; drip(20, u, 1, 0, P3, [0, 1, 2], 3, 0); [[0.35, 0.12], [0.42, -0.22], [-0.12, 0.0]].forEach(([x, z], i) => u.uDrop.value[i].set(x, z, 0.25)); dr.g.position.set(-2.75, 0.12, -1.0); dr.g.rotation.set(0, 0, 0); dr.bulb.scale.set(1.0, 1, 1); }
    };
  }
};

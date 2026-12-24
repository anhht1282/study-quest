// Film "How do you see tiny cells?" - Science 7, topic 1.1 Plant cells (microscope). lab-cheek.js also uses buildScope, eyeView and slide from here.
import { THREE, V, clamp, lerp, seg, rng, real, mesh, cyl, std, studio, bench, LOOKS } from "./core.js";

LOOKS.scopePaint = `hgt = .0012 * fbm(q * 26.); tint = vec3(.97 + .05 * fbm(q * 3.));`;
LOOKS.scopeSkin = `float a = atan(q.z, q.x), s = vn(vec3(a * 26., q.y * 1.5, 2.)), s2 = vn(vec3(a * 90., q.y * 3., 5.)), n = fbm(q * 5.); hgt = .010 * s + .006 * s2 + .012 * n; tint = mix(vec3(.62, .46, .34), vec3(1.18, 1.08, .92), .55 * s + .3 * s2 + .3 * n);`;
const v2 = (a) => a.map((p) => new THREE.Vector2(...p));
export const lathe = (P, m, parent, x = 0, y = 0, z = 0, n = 48) => mesh(new THREE.LatheGeometry(v2(P), n), m, parent, x, y, z);
const PAL = () => ({ cream: real("scopePaint", "#e9e6da", { roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.18 }), black: std("#17191c", { roughness: 0.42, metalness: 0.2 }), chrome: std("#dfe5ea", { metalness: 1, roughness: 0.16 }), steel: std("#9aa3ab", { metalness: 1, roughness: 0.32 }) });

/** glass slide 1.7 x 0.5 with its middle at the origin, long side along z */
export function slide(parent) {
  const g = new THREE.Group(); parent.add(g); const m = new THREE.MeshPhysicalMaterial({ color: "#d9f1f4", transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1, depthWrite: false, envMapIntensity: 1.6 }), b = mesh(new THREE.BoxGeometry(0.52, 0.035, 1.7), m, g); b.renderOrder = 3; b.castShadow = false;
  const e = new THREE.MeshStandardMaterial({ color: "#bfe9e4", emissive: "#6fb7b2", emissiveIntensity: 0.35, transparent: true, opacity: 0.75 }); for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.52, 0.035, 0.008), e, g, 0, 0, s * 0.85); mesh(new THREE.BoxGeometry(0.008, 0.035, 1.7), e, g, s * 0.26, 0, 0); } return g;
}
export function coverSlip(parent) {
  const g = new THREE.Group(); parent.add(g); const b = mesh(new THREE.BoxGeometry(0.42, 0.012, 0.42), new THREE.MeshPhysicalMaterial({ color: "#e6f8fa", transparent: true, opacity: 0.3, roughness: 0.03, clearcoat: 1, depthWrite: false, envMapIntensity: 2 }), g); b.renderOrder = 5; b.castShadow = false;
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), new THREE.LineBasicMaterial({ color: "#e8ffff", transparent: true, opacity: 0.7 })); e.renderOrder = 5; g.add(e); return g;
}

/** school microscope; optical axis x = z = 0, top of the slide at y = SY. set({ lens 0..2, lift, knob, light }) */
export const SY = 1.66;
export function buildScope(parent) {
  const g = new THREE.Group(); parent.add(g); const P = PAL(), sh = new THREE.Shape();
  sh.moveTo(-1.75, -0.45); sh.quadraticCurveTo(-1.8, -0.75, -1.4, -0.8); sh.lineTo(0.75, -0.95); sh.quadraticCurveTo(1.1, -0.95, 1.1, -0.7); sh.quadraticCurveTo(1.1, -0.45, 0.75, -0.45); sh.lineTo(-0.1, -0.42); sh.quadraticCurveTo(-0.45, -0.38, -0.45, 0); sh.quadraticCurveTo(-0.45, 0.38, -0.1, 0.42); sh.lineTo(0.75, 0.45); sh.quadraticCurveTo(1.1, 0.45, 1.1, 0.7); sh.quadraticCurveTo(1.1, 0.95, 0.75, 0.95); sh.lineTo(-1.4, 0.8); sh.quadraticCurveTo(-1.8, 0.75, -1.75, 0.45); sh.closePath();
  const base = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 6, curveSegments: 16 }), P.cream, g, 0, 0.08, 0); base.rotation.x = -Math.PI / 2;
  const ar = new THREE.Shape(); ar.moveTo(-1.55, 0.2); ar.bezierCurveTo(-1.62, 0.9, -1.68, 1.6, -1.66, 2.2); ar.bezierCurveTo(-1.62, 2.95, -1.2, 3.45, -0.32, 3.62); ar.lineTo(-0.32, 3.1); ar.bezierCurveTo(-0.85, 2.98, -1.12, 2.65, -1.16, 2.15); ar.bezierCurveTo(-1.18, 1.75, -1.1, 1.55, -0.95, 1.52); ar.lineTo(-0.95, 1.36); ar.bezierCurveTo(-1.05, 1.0, -0.98, 0.6, -0.85, 0.2); ar.closePath();
  mesh(new THREE.ExtrudeGeometry(ar, { depth: 0.36, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.05, bevelSegments: 6, curveSegments: 24 }), P.cream, g, 0, 0, -0.18);
  // stage with a hole, clips, condenser and mirror
  const st = new THREE.Shape(); st.moveTo(-1.0, -0.8); st.lineTo(0.68, -0.8); st.quadraticCurveTo(0.78, -0.8, 0.78, -0.7); st.lineTo(0.78, 0.7); st.quadraticCurveTo(0.78, 0.8, 0.68, 0.8); st.lineTo(-1.0, 0.8); st.closePath(); const ho = new THREE.Path(); ho.absarc(0, 0, 0.17, 0, 6.2832, true); st.holes.push(ho);
  const stage = mesh(new THREE.ExtrudeGeometry(st, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 30 }), P.black, g, 0, SY - 0.155, 0); stage.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const c = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.72, SY - 0.02, s * 0.5), V(-0.45, SY + 0.1, s * 0.5), V(-0.1, SY + 0.03, s * 0.5), V(0.16, SY + 0.012, s * 0.5), V(0.26, SY + 0.05, s * 0.5)]), 40, 0.024, 8), P.chrome, g); c.scale.y = 1; mesh(cyl(0.055, 0.055, 0.09, 24), P.chrome, g, -0.72, SY - 0.02, s * 0.5); }
  lathe([[0.17, 0], [0.3, 0], [0.32, 0.04], [0.32, 0.22], [0.26, 0.27], [0.17, 0.27]], P.black, g, 0, SY - 0.45, 0); lathe([[0.33, 0], [0.36, 0.02], [0.36, 0.08], [0.33, 0.1]], P.chrome, g, 0, SY - 0.36, 0);
  const mir = new THREE.Group(); mir.position.set(0, 0.62, 0); g.add(mir); const yoke = mesh(new THREE.TorusGeometry(0.36, 0.028, 10, 40, Math.PI), P.steel, mir); yoke.rotation.set(0, Math.PI / 2, 0); yoke.rotation.x = Math.PI; mesh(cyl(0.05, 0.05, 0.12, 20), P.steel, mir, 0, -0.38, 0); const rod = mesh(cyl(0.05, 0.05, 0.95, 20), P.steel, g, -0.5, 0.22, 0); rod.rotation.z = Math.PI / 2;
  const md = new THREE.Group(); md.rotation.z = -0.62; mir.add(md); const mr = lathe([[0.001, -0.05], [0.31, -0.05], [0.34, -0.02], [0.34, 0.03], [0.305, 0.03]], P.black, md); mr.castShadow = true; const mf = mesh(new THREE.CircleGeometry(0.305, 48), new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 1, roughness: 0.04, envMapIntensity: 2.2, emissive: "#fff6df", emissiveIntensity: 0.25 }), md, 0, 0.028, 0); mf.rotation.x = -Math.PI / 2;
  // moving part: tube, nosepiece, eyepiece
  const up = new THREE.Group(); g.add(up); const PY = SY + 1.16;
  lathe([[0.2, 0.12], [0.3, 0.14], [0.31, 0.2], [0.31, 0.5], [0.27, 0.54], [0.27, 1.42], [0.3, 1.46], [0.3, 1.56], [0.24, 1.6], [0.24, 1.72], [0.2, 1.74]], P.cream, up, 0, PY, 0); lathe([[0.275, 0], [0.292, 0.01], [0.292, 0.05], [0.275, 0.06]], P.chrome, up, 0, PY + 0.62, 0); lathe([[0.275, 0], [0.292, 0.01], [0.292, 0.05], [0.275, 0.06]], P.chrome, up, 0, PY + 1.3, 0);
  lathe([[0.19, 1.7], [0.19, 1.92], [0.235, 1.95], [0.245, 2.0], [0.245, 2.16], [0.225, 2.2], [0.14, 2.21], [0.12, 2.18], [0.001, 2.165]], P.black, up, 0, PY, 0); mesh(new THREE.SphereGeometry(0.2, 24, 8, 0, 6.3, 0, 0.62), new THREE.MeshPhysicalMaterial({ color: "#5f7f99", roughness: 0.03, clearcoat: 1, metalness: 0.3 }), up, 0, PY + 2.02, 0);
  mesh(new THREE.BoxGeometry(0.2, 0.62, 0.26), P.steel, up, -0.34, PY + 0.52, 0);
  const TH = 0.46, tilt = new THREE.Group(); tilt.position.y = PY; tilt.rotation.z = TH; up.add(tilt); const nose = new THREE.Group(); tilt.add(nose); lathe([[0.001, 0.2], [0.22, 0.18], [0.36, 0.08], [0.43, -0.08], [0.43, -0.16], [0.36, -0.24], [0.2, -0.3], [0.001, -0.31]], P.chrome, nose); for (let k = 0; k < 40; k++) { const a = k / 40 * 6.2832; mesh(cyl(0.012, 0.012, 0.075, 6), P.steel, nose, Math.cos(a) * 0.432, -0.12, Math.sin(a) * 0.432); }
  const LEN = [0.78, 0.93, 1.12], RING = ["#d8362e", "#f2c12e", "#2f7fd0"];
  LEN.forEach((L, k) => { const o = new THREE.Group(); o.rotation.set(0, k * Math.PI * 2 / 3, 0); nose.add(o); const l = new THREE.Group(); l.rotation.z = -TH; o.add(l); const y = -L; lathe([[0.17, -0.2], [0.17, -0.34], [0.145, -0.36], [0.145, y + 0.26], [0.13, y + 0.2], [0.085, y + 0.06], [0.08, y], [0.05, y]].reverse(), P.chrome, l); lathe([[0.148, y + 0.27], [0.152, y + 0.275], [0.152, y + 0.32], [0.148, y + 0.325]], std(RING[k], { roughness: 0.4 }), l); const f = mesh(new THREE.CircleGeometry(0.052, 24), new THREE.MeshPhysicalMaterial({ color: "#36506a", roughness: 0.02, clearcoat: 1 }), l, 0, y + 0.004, 0); f.rotation.x = Math.PI / 2; });
  // focusing knobs on both sides of the arm: coarse (large) and fine (small)
  const kn = []; const knob = (r, x, y, w) => { const a = new THREE.Group(); a.position.set(x, y, 0); g.add(a); kn.push(a); const s = mesh(cyl(0.06, 0.06, 0.9, 16), P.steel, a); s.rotation.x = Math.PI / 2; for (const z of [-1, 1]) { const b = lathe([[0.001, 0], [r * 0.9, 0], [r, 0.03], [r, w - 0.03], [r * 0.9, w], [r * 0.45, w + 0.02], [0.001, w + 0.02]], P.black, a, 0, 0, z * 0.25, 40); b.rotation.x = z * Math.PI / 2; for (let i = 0; i < 26; i++) { const t = i / 26 * 6.2832; const c = mesh(cyl(0.014, 0.014, w * 0.85, 6), P.black, a, Math.cos(t) * r, Math.sin(t) * r, z * (0.25 + w / 2)); c.rotation.x = Math.PI / 2; } const dot = mesh(cyl(0.022, 0.022, 0.01, 14), std("#f4f4f0"), a, r * 0.66, 0, z * (0.25 + w + 0.012)); dot.rotation.x = Math.PI / 2; } };
  knob(0.3, -1.36, 2.42, 0.2); knob(0.17, -1.4, 1.9, 0.16);
  // light
  const LM = new THREE.MeshBasicMaterial({ color: "#fff0c4", transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), beam = new THREE.Group(); g.add(beam); const bm = (a, b, r1, r2) => { const L = a.distanceTo(b), o = mesh(new THREE.CylinderGeometry(r2, r1, L, 40, 1, true), LM, beam); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.castShadow = o.receiveShadow = false; o.renderOrder = 8; }; bm(V(9, 3.9, 0), V(0, 0.66, 0), 0.24, 0.24); bm(V(0, 0.66, 0), V(0, SY - 0.4, 0), 0.22, 0.16); bm(V(0, SY - 0.05, 0), V(0, SY + 0.42, 0), 0.15, 0.06);
  const spot = mesh(new THREE.CircleGeometry(0.165, 40), new THREE.MeshBasicMaterial({ color: "#fff6dc", transparent: true, opacity: 0.9, toneMapped: false }), g, 0, SY - 0.06, 0); spot.rotation.x = -Math.PI / 2; spot.castShadow = false;
  return { g, up, set({ lens = 0, lift = 0, knob: a = 0, light = 1 }) { up.position.y = lift; nose.rotation.y = -lens * Math.PI * 2 / 3; kn[0].rotation.z = a; kn[1].rotation.z = a * 1.6; LM.opacity = 0.26 * light; beam.visible = light > 0.01; spot.material.opacity = 0.35 + 0.6 * light; } };
}

export const VIEW_NOISE = `
  float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float f2(vec2 p) { return .5 * n2(p) + .25 * n2(p * 2.1) + .125 * n2(p * 4.3) + .0625 * n2(p * 8.7); }
`;
/** the round picture seen in the eyepiece, fixed to the camera. body: GLSL that returns vec3 pic(vec2 p, float b): p in field radii * uF + uO, b = blur */
export function eyeView(S, glsl) {
  const { scene, camera } = S; if (!camera.parent) scene.add(camera); const g = new THREE.Group(); camera.add(g);
  const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, uniforms: { uF: { value: 1 }, uB: { value: 0 }, uL: { value: 1 }, uO: { value: new THREE.Vector2() }, uT: { value: 0 } }, vertexShader: "varying vec2 vU; void main() { vU = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "uniform float uF, uB, uL, uT; uniform vec2 uO; varying vec2 vU;\n" + VIEW_NOISE + glsl + `void main() { float r = length(vU); vec3 c = pic(vU * uF + uO, uB); c *= mix(1., .62, smoothstep(.45, 1., r)) * uL; float a = 1. - smoothstep(.985, 1., r); gl_FragColor = vec4(c, a); }` });
  const rim = mesh(new THREE.CircleGeometry(1.045, 96), new THREE.MeshBasicMaterial({ color: "#050607", depthTest: false, depthWrite: false, transparent: true, toneMapped: false }), g); rim.renderOrder = 60; rim.castShadow = false; const d = mesh(new THREE.PlaneGeometry(2, 2), m, g); d.renderOrder = 61; d.castShadow = false; rim.frustumCulled = d.frustumCulled = false;
  return { g, set({ x = 1.42, y = 0.2, r = 0.95, show = 1, field = 1, blur = 0, light = 1, ox = 0, oy = 0, t = 0 }) { g.visible = show > 0.01; g.position.set(x, y, -5); g.scale.setScalar(Math.max(0.001, r * show)); const u = m.uniforms; u.uF.value = field; u.uB.value = blur; u.uL.value = light; u.uO.value.set(ox, oy); u.uT.value = t; } };
}
export const ONION = `
  vec3 onion(vec2 p, float b) { p += .16 * vec2(f2(p * .9 + 3.) - .45, f2(p * .9 + 9.) - .45); float W = .27, row = floor(p.y / W), L = .85 + .55 * h2(vec2(row, 4.)), x = p.x / L + h2(vec2(row, 1.)) * 7.; float id = floor(x), sl = (fract(p.y / W) - .5) * .10; x += sl; id = floor(x);
    float dx = min(fract(x), 1. - fract(x)) * L, dy = min(fract(p.y / W), 1. - fract(p.y / W)) * W, k = .022, d = -k * log(exp(-dx / k) + exp(-dy / k)); d = max(d, 0.);
    float bl = b * .16 + .004 + uF * .0022, wall = 1. - smoothstep(.003, .009 + bl, d), hal = exp(-pow((d - .018) / (.010 + bl), 2.)); vec2 c = vec2(fract(x) - (.25 + .5 * h2(vec2(id, row))), 0.) * L; c.y = (fract(p.y / W) - .5) * W - (h2(vec2(id, row + 3.)) - .5) * .12;
    float nd = length(c * vec2(.82, 1.)), nu = 1. - smoothstep(.040 - min(bl, .035) * .5, .046 + bl, nd), nc = 1. - smoothstep(.006, .012 + bl, length(c - vec2(.010, .006))), s = 1. - min(1., b * 1.6);
    vec3 col = vec3(.93, .925, .83) + .045 * (h2(vec2(id, row)) - .5) + s * .075 * (f2(p * 34.) - .47) * (1. - .5 * step(3., uF)); col = mix(col, vec3(1., 1., .95), .45 * hal * s); float amt = 1. / (1. + b * 2.6); col = mix(col, vec3(.40, .38, .27), wall * .86 * amt); col = mix(col, vec3(.62, .58, .42) + s * .1 * (f2(p * 60.) - .4), nu * .72 * amt * (1. - wall)); col = mix(col, vec3(.42, .38, .26), nc * .6 * amt * nu); return col; }
  vec3 pixels(vec2 p, float b) { vec2 q = p * 3.2, i = floor(q), f = fract(q); float s = floor(f.x * 3.), u = fract(f.x * 3.); float a = smoothstep(.0, .14, u - .12) * smoothstep(.0, .14, .88 - u) * smoothstep(0., .06, f.y - .1) * smoothstep(0., .06, .9 - f.y); vec3 c = s < .5 ? vec3(1., .16, .12) : s < 1.5 ? vec3(.15, .95, .28) : vec3(.18, .38, 1.); return vec3(.03) + c * a * (.8 + .25 * (1. - abs(u - .5) * 2.)); }
  uniform float uKind; vec3 pic(vec2 p, float b) { return p.y > 900. ? pixels(p - vec2(0., 1000.), b) : onion(p, b); }
`.replace("uniform float uKind; ", "");

function onionBulb(parent) {
  const g = new THREE.Group(); parent.add(g); const P = new THREE.SplineCurve(v2([[0.001, -0.62], [0.12, -0.63], [0.4, -0.58], [0.66, -0.36], [0.75, -0.02], [0.66, 0.32], [0.4, 0.58], [0.17, 0.74], [0.1, 0.92], [0.09, 1.1], [0.05, 1.22], [0.001, 1.23]])).getPoints(70);
  const skin = real("scopeSkin", "#c4793a", { roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.3, side: THREE.DoubleSide }); const whole = new THREE.Group(); g.add(whole); mesh(new THREE.LatheGeometry(P, 72), skin, whole); const R = rng(3), rt = std("#cdb892", { roughness: 0.9 }); for (let k = 0; k < 26; k++) { const a = R() * 6.28, r = R() * 0.1; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(Math.cos(a) * r, -0.6, Math.sin(a) * r), V(Math.cos(a) * r * 2, -0.68, Math.sin(a) * r * 2), V(Math.cos(a + 0.4) * (0.18 + R() * 0.12), -0.66 - R() * 0.06, Math.sin(a + 0.4) * 0.25)]), 10, 0.007, 5), rt, whole); } whole.position.set(0, 0.7, 0); whole.rotation.z = 0.08;
  const half = new THREE.Group(); g.add(half); mesh(new THREE.LatheGeometry(P, 48, Math.PI / 2, Math.PI), skin, half); const pts = [...P, ...P.slice(1, -1).reverse().map((p) => new THREE.Vector2(-p.x, p.y))], c = document.createElement("canvas"); c.width = c.height = 1024; const q = c.getContext("2d"), T = (p, k) => [512 + p.x * k * 500, 1024 - ((p.y + 0.6) * (k * 0.75 + 0.25 * k * k) + 0.05) * 540];
  for (let i = 0; i < 26; i++) { const k = 1 - Math.floor(i / 2) * 0.078 - (i % 2 ? 0.012 : 0); if (k < 0.05) break; q.beginPath(); pts.forEach((p, j) => { const [x, y] = T(p, k); j ? q.lineTo(x, y) : q.moveTo(x, y); }); q.closePath(); q.fillStyle = i === 0 ? "#a8652f" : i % 2 ? (i > 17 ? "#e3e8b4" : "#f4f3e6") : "#b9c398"; q.fill(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const G = new THREE.ShapeGeometry(new THREE.Shape(pts)), gp = G.attributes.position; for (let i = 0; i < gp.count; i++) G.attributes.uv.setXY(i, 0.5 + gp.getX(i) * 500 / 1024, ((gp.getY(i) + 0.6) + 0.05) * 540 / 1024);
  const cut = mesh(G, new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2, side: THREE.DoubleSide }), half, 0, 0, 0.002); cut.castShadow = false; return { g, whole, half };
}
function phone(parent) {
  const g = new THREE.Group(); parent.add(g); const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); return s; };
  const b = mesh(new THREE.ExtrudeGeometry(rr(0.86, 1.8, 0.2), { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 16 }), new THREE.MeshPhysicalMaterial({ color: "#2b3038", metalness: 0.8, roughness: 0.28 }), g); b.position.z = -0.12;
  const c = document.createElement("canvas"); c.width = 512; c.height = 1056; const q = c.getContext("2d"), l = q.createLinearGradient(0, 0, 0, 1056); l.addColorStop(0, "#2d6fb5"); l.addColorStop(0.55, "#8fc7e8"); l.addColorStop(0.62, "#e9d9a8"); l.addColorStop(1, "#c78f4a"); q.fillStyle = l; q.fillRect(0, 0, 512, 1056); const R = rng(12); q.fillStyle = "#3d5c3a"; q.beginPath(); q.moveTo(0, 660); for (let x = 0; x <= 512; x += 8) q.lineTo(x, 600 - 70 * Math.sin(x / 90) - R() * 8); q.lineTo(512, 760); q.lineTo(0, 760); q.fill(); q.fillStyle = "#fff"; q.textAlign = "center"; q.font = "bold 120px Arial"; q.fillText("10:24", 256, 240); q.font = "34px Arial"; q.fillText("Friday", 256, 300);
  ["#f4554a", "#36c26b", "#ffffff", "#f9b233"].forEach((k, i) => { q.fillStyle = k; q.beginPath(); q.roundRect(42 + i * 112, 900, 90, 90, 22); q.fill(); }); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const G = new THREE.ShapeGeometry(rr(0.82, 1.75, 0.17), 16), p = G.attributes.position, uv = G.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.64 + 0.5, p.getY(i) / 3.5 + 0.5); mesh(G, new THREE.MeshPhysicalMaterial({ color: "#000", emissive: "#fff", emissiveMap: tx, emissiveIntensity: 0.95, roughness: 0.08, clearcoat: 1 }), g, 0, 0, 0.034).castShadow = false; return g;
}

const F0 = 7.5, F1 = 3, F2 = 0.75;   // field radius for 40, 100 and 400 times
export default {
  id: "microscope", title: { en: "How do you see tiny cells?", vi: "Làm sao nhìn thấy tế bào nhỏ xíu?" },
  scenes: [
    { name: "Question", dur: 9, vi: "Củ hành được tạo từ các tế bào. Mắt thường không nhìn thấy chúng.", caps: [[0.8, 9, "How do you see an onion's <b>cells</b>?"]], cam: [[0, [2.7, 1.5, 6.2], [1.9, 0.5, 0.8]], [3, [2.4, 1.6, 6.4], [1.9, 0.5, 0.8]], [7.4, [3.4, 3.4, 10.8], [0.7, 1.95, 0]], [9, [3.5, 3.4, 10.8], [0.7, 1.95, 0]]] },
    { name: "Parts", dur: 14, vi: "Gương hắt ánh sáng qua lỗ trên bàn kính (stage), qua lát hành, vật kính (objective lens) rồi thị kính (eyepiece).", stack: true, caps: [[0.8, 14, "<b>Stage</b>: holds the slide."], [5.2, 14, "<b>Objective lenses</b>: magnify."], [10, 14, "<b>Eyepiece</b>: look here."]],
      cam: [[0, [3.6, 3.4, 6.0], [0, 1.15, 0]], [4.4, [3.0, 3.1, 5.3], [0, 1.1, 0]], [6.4, [3.2, 2.0, 4.6], [0.1, 1.55, 0]], [9.4, [2.4, 1.9, 4.8], [0.1, 1.55, 0]], [12.2, [2.6, 5.6, 8.6], [-0.1, 3.2, 0]], [14, [2.2, 5.7, 8.4], [-0.1, 3.2, 0]]] },
    { name: "Focus", dur: 14, vi: "Bắt đầu với vật kính nhỏ nhất. Xoay từ từ núm chỉnh nét để đưa vật kính ra xa tiêu bản đến khi thấy rõ.", stack: true, caps: [[0.8, 14, "Start with the <b>smallest</b> lens."], [5.6, 14, "Turn the knob slowly → <b>sharp</b>."]],
      cam: [[0, [-0.4, 3.0, 9.2], [0.9, 1.75, 0]], [4.5, [-1.4, 2.9, 7.6], [0.75, 1.6, 0]], [14, [-1.9, 2.9, 7.4], [0.75, 1.6, 0]]] },
    { name: "Larger lens", dur: 14, vi: "Xoay sang vật kính lớn hơn: phóng đại 40, 100 rồi 400 lần. Mỗi lần đổi kính, chỉnh nét lại một chút.", caps: [[0.8, 14, "Turn to a <b>larger</b> lens:"], [5.4, 14, "bigger cells, but fewer."]],
      cam: [[0, [1.4, 2.4, 5.8], [0.95, 1.8, 0]], [14, [0.6, 2.3, 5.6], [0.95, 1.8, 0]]] },
    { name: "Phone screen", dur: 10, vi: "Phóng to màn hình điện thoại: mỗi điểm ảnh gồm các vạch sáng đỏ, lục, lam.", caps: [[0.8, 10, "Magnify a phone screen:"], [4.4, 10, "tiny <b>red, green, blue</b> lights."]], cam: [[0, [-0.5, 4.9, 4.6], [0.45, 0.1, 0.35]], [10, [0.2, 4.7, 4.4], [0.45, 0.1, 0.35]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, vi: "Hình trong thị kính bị mờ. Em xoay bộ phận nào?", caps: [[0.6, 10, "The cells look blurred."], [2.4, 10, "Turn the <b>mirror</b> or the <b>knob</b>?"], [10.5, 14, "<b class='big'>The focusing knob!</b>"]],
      cam: [[0, [-1.2, 2.9, 8.2], [0.6, 1.6, 0]], [10, [-1.6, 2.9, 7.8], [0.6, 1.6, 0]], [12.4, [-2.2, 3.0, 6.4], [0.25, 1.75, 0]], [14, [-2.2, 3.0, 6.4], [0.25, 1.75, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.background = studio("#6a8390", "#3a525e", "#18242b"); scene.add(bench(18, 7, "#8a603d")); const SC = buildScope(scene), sl = slide(scene); sl.position.y = SY - 0.018; const film = mesh(new THREE.BoxGeometry(0.3, 0.008, 0.3), new THREE.MeshPhysicalMaterial({ color: "#f6f1d2", transparent: true, opacity: 0.6, roughness: 0.3 }), sl, 0, 0.022, 0); film.castShadow = false; coverSlip(sl).position.y = 0.034;
    const O = onionBulb(scene); O.g.position.set(2.35, 0, 0.6); O.half.position.set(-1.05, 0.33, 1.15); O.half.rotation.set(-0.62, 0.1, 0.0); O.half.rotation.z = -1.25; O.half.position.y = 0.6;
    const PH = phone(scene); PH.position.set(-0.75, 0.15, 0.2); PH.rotation.set(-Math.PI / 2, 0, 0.35); const E = eyeView(S, ONION);
    const TA = new THREE.Group(), ym = std("#ffd43b", { emissive: "#ffd43b", emissiveIntensity: 0.5 }); scene.add(TA); TA.position.set(-1.36, 2.42, 0.52); mesh(new THREE.TorusGeometry(0.46, 0.035, 12, 50, 3.9), ym, TA).castShadow = false; const tip = mesh(cyl(0, 0.1, 0.22, 24), ym, TA, 0.46, -0.08, 0); tip.rotation.z = Math.PI; tip.castShadow = false;
    return function frame(k, t) {
      SC.g.visible = sl.visible = k !== 4; O.g.visible = k === 0; PH.visible = k === 4; S.key.intensity = 2.5; let e = { show: 0 }, turn = 0, m = { light: k === 0 ? 0 : 1 };
      if (k === 1) m.light = seg(t, 1.6, 3.2);
      else if (k === 2) { const f = seg(t, 6.0, 11.6); m = { light: 1, lift: lerp(-0.3, 0, f), knob: -7 * f }; e = { show: seg(t, 3.0, 4.4), field: F0, blur: Math.pow(1 - f, 1.25) * 2.2 }; turn = seg(t, 5.4, 6.2) * (1 - seg(t, 11.8, 12.6)); }
      else if (k === 3) { const a = seg(t, 1.6, 3.8), b = seg(t, 7.6, 9.8), dip = (q) => 1 - Math.pow(Math.sin(Math.PI * q), 0.7); m = { light: 1, lens: a + b, knob: 0.8 * seg(t, 4.2, 5.4) + 0.8 * seg(t, 10.2, 11.4) }; const s2 = t > 8.7, s1 = t > 2.7; e = { field: s2 ? F2 : s1 ? F1 : F0, light: clamp(Math.min(a > 0 && a < 1 ? dip(a) : 1, b > 0 && b < 1 ? dip(b) : 1)), blur: s2 ? 0.35 * (1 - seg(t, 10.2, 11.4)) : s1 ? 0.4 * (1 - seg(t, 4.2, 5.4)) : 0, ox: s2 ? 0.35 : 0, oy: s2 ? 0.05 : 0 }; }
      else if (k === 4) e = { show: seg(t, 2.0, 3.6), field: 0.75, oy: 1000 };
      else if (k === 5) { const f = seg(t, 10.4, 13); m = { light: 1, lens: 1, knob: -5 * f, lift: 0.05 * (f - 1) }; e = { x: 1.12, y: 0.12, r: 0.86, field: F1, blur: 1.5 * (1 - f) }; turn = seg(t, 10.3, 11); }
      TA.visible = turn > 0.01; TA.scale.setScalar(Math.max(0.01, turn)); SC.set(m); E.set(e);
    };
  }
};

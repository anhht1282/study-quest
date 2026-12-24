// Film "What animal is this?" - Science 7, topic 4.4 Using keys (keybuilder). The animals are drawn at different scales.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop, radial } from "./core.js";

LOOKS.keyCrab = `float n = fbm(q * 4.), g = vn(q * 46.), c = cells(q * 26.).x; hgt = .010 * (1. - c) + .012 * n + .003 * g; tint = mix(vec3(.62, .46, .42), vec3(1.2, 1.12, 1.02), n * 1.3) * (.88 + .2 * g); tint = mix(vec3(1.35, 1.75, 1.95), tint, smoothstep(-.34, -.02, q.y + .1 * n));`;
LOOKS.keyWorm = `float n = fbm(q * 5.); hgt = .003 * vn(q * 60.); tint = mix(vec3(.78, .66, .68), vec3(1.15, 1.1, 1.08), n * 1.2) * mix(1.25, .82, smoothstep(-.05, .16, q.y - .16));`;
LOOKS.keySlug = `vec3 p = q * vec3(7., 17., 15.) + 1.3 * fbm(q * 4.); vec2 c = cells(p); float e = smoothstep(.0, .42, c.y - c.x), n = fbm(q * 3.); float m = smoothstep(.0, .06, .30 * .30 - (q.x - .62) * (q.x - .62) * .42 - .0) * step(.0, q.y); float w = vn(vec3(q.x * 3., q.y * 34. + 5. * fbm(q * 5.), q.z * 26.)); hgt = mix(.030 * e, .012 * w, m); tint = mix(vec3(.55, .48, .42), vec3(1.15, 1.05, .95), mix(e * .7 + .3 * n, .45 + .5 * w, m)) * (.75 + .6 * n); if (q.y < .07) tint = mix(vec3(1.7, 1.45, 1.05), tint, smoothstep(.02, .07, q.y));`;
LOOKS.keyFlyT = `float s = smoothstep(.45, .75, .5 + .5 * cos((abs(q.z) - .10) * 34.)) * smoothstep(.30, .22, abs(q.z)) * smoothstep(.55, .75, q.y), n = fbm(q * 9.); hgt = .010 * n + .006 * vn(q * 50.); tint = mix(vec3(.95, .97, 1.) * (.8 + .5 * n), vec3(.16, .16, .17), s);`;
LOOKS.keyFlyA = `float n = fbm(q * 7.), u = fract((q.x + 1.3) * 3.3), j = smoothstep(.12, .0, u), m = smoothstep(.10, .02, abs(q.z) + .05 * n) * step(.4, q.y), ch = smoothstep(.45, .6, vn(vec3(q.x * 6.6, q.z * 5., 2.))); hgt = .008 * n - .012 * j; tint = mix(mix(vec3(1.25, 1.08, .78), vec3(.72, .68, .62), ch), vec3(.14), max(m, j * .7)) * (.8 + .4 * n);`;
LOOKS.keyEye = `vec2 c = cells(q * 34.); float e = smoothstep(.0, .3, c.y - c.x); hgt = .003 * e; tint = vec3(.55 + .6 * e);`;
LOOKS.keyDrT = `float n = fbm(q * 6.), s = smoothstep(.035, .012, abs(fract((q.x + .5 * q.y) * 3.6) - .5) * .28) * step(.05, abs(q.z)), d = smoothstep(.06, .03, abs(q.z)) * step(.8, q.y); hgt = .006 * n - .012 * s; tint = mix(vec3(.75, .9, .7) + .45 * n, vec3(.13, .12, .08), max(s, d));`;
LOOKS.keyDrA = `float u = fract((q.x + 2.02) / .245), j = smoothstep(.13, .03, min(u, 1. - u)), d = smoothstep(.050, .028, abs(q.z) - .030 * smoothstep(.45, 1., u)) * step(.02, q.y - .62), n = fbm(q * 8.); hgt = -.008 * j; tint = mix(vec3(.85, .95, 1.) + .25 * n, vec3(.05, .06, .09), max(d, j * .85));`;
LOOKS.keyLeaf = `float v = smoothstep(.12, .0, abs(fract(vLf.x * 9. - abs(vLf.y) * 2.2) - .5)) * .8, m = smoothstep(.07, .0, abs(vLf.y)), n = fbm(q * 4.), r = vn(q * 40.); hgt = .014 * max(v, m) + .004 * r; tint = mix(vec3(.72, .82, .7) + .5 * n, vec3(1.8, 1.6, 1.3), max(v * .4, m * .8)) * (.9 + .2 * r);`;
LOOKS.keyStone = `float n = fbm(q * 1.4), f = vn(q * 42.), s = vn(q * 17. + 3.); hgt = .006 * f + .010 * n; tint = vec3(.86 + .2 * n) * (.93 + .1 * f); if (s > .88) tint *= .72; if (s < .07) tint *= 1.14;`;

/** picture drawn on a canvas as a texture */
function print(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
// ------------------------------------------------------------------ building tools
/** body swept along points P: rad(u) = [up radius, side radius, optional flat bottom 0..1]; side = fixed side direction for legs */
function sweep(P, rad, m = 20, side) {
  const pos = [], idx = [], n = P.length - 1, T = V(0, 0, 0), S = V(0, 0, 0), N = V(0, 0, 0);
  for (let i = 0; i <= n; i++) {
    T.subVectors(P[Math.min(n, i + 1)], P[Math.max(0, i - 1)]).normalize(); if (side) S.copy(side); else S.crossVectors(T, V(0, 1, 0)).normalize(); N.crossVectors(S, T).normalize(); const [a, b, fl = 0] = rad(i / n);
    for (let j = 0; j <= m; j++) { const f = j / m * Math.PI * 2, c = Math.cos(f), s = Math.sin(f), y = c < 0 ? c * a * (1 - fl) : c * a; pos.push(P[i].x + N.x * y + S.x * s * b, P[i].y + N.y * y + S.y * s * b, P[i].z + N.z * y + S.z * s * b); if (i < n && j < m) { const q = i * (m + 1) + j; idx.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2); } }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals();
  const A = G.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (m + 1), b = a + m; T.set(A.getX(a) + A.getX(b), A.getY(a) + A.getY(b), A.getZ(a) + A.getZ(b)).normalize(); A.setXYZ(a, T.x, T.y, T.z); A.setXYZ(b, T.x, T.y, T.z); } return G;
}
const line = (pts, n = 80) => new THREE.CatmullRomCurve3(pts).getPoints(n);
/** jointed leg: J = joints, R = thickness of each part; thin at every joint */
function leg(J, R, flat = 1, m = 12) {
  const P = [], r = [], k = 12; for (let i = 0; i < J.length - 1; i++) for (let j = i ? 1 : 0; j <= k; j++) { const v = j / k; P.push(J[i].clone().lerp(J[i + 1], v)); const last = i === J.length - 2; r.push(R[i] * (last ? 0.12 + 0.88 * Math.pow(1 - v, 0.7) : 0.62 + 0.42 * Math.pow(Math.sin(Math.PI * clamp(0.04 + v * 0.94)), 0.55) * (1 - 0.25 * v))); }
  const d = J[J.length - 1].clone().sub(J[0]); d.y = 0; const side = V(-d.z, 0, d.x).normalize(), n = P.length - 1; return sweep(P, (u) => { const q = r[Math.round(u * n)]; return [q, q * flat]; }, m, side);
}
const blob = (parent, mat, x, y, z, a, b, c, s = 48) => { const G = sphere(1, s, Math.round(s * 0.7)); G.scale(a, b, c); G.translate(x, y, z); return mesh(G, mat, parent); };   // the pattern follows the animal's own coordinates
/** fine hairs: list of [point, direction, length] */
function hairs(parent, list, r, color) { const G = new THREE.ConeGeometry(r, 1, 5); G.translate(0, 0.5, 0); const I = new THREE.InstancedMesh(G, std(color, { roughness: 0.7 }), list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(); list.forEach(([p, d, l], k) => { M.compose(p, Q.setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, l, 1)); I.setMatrixAt(k, M); }); parent.add(I); return I; }
const legMat = (look, color, o) => { const m = real(look, color, o); m.emissive.set("#ffb300"); m.emissiveIntensity = 0; return m; };

// ------------------------------------------------------------------ the five animals: head towards +x, standing on y = 0
function crab() {
  const g = new THREE.Group(), N = 120, K = 34, shell = real("keyCrab", "#8c4320", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 }), legs = [], dark = std("#1d1613", { roughness: 0.35 }), Y = 0.52; g.userData.legs = legs;
  // broad oval shell with a "pie crust" rim; x = forward, z = sideways
  const rim = (f) => { const c = Math.cos(f), s = Math.sin(f), fr = clamp(c * 1.4 + 0.45), z = 1.22 * Math.sign(s) * Math.pow(Math.abs(s), 0.86), x = c > 0 ? 0.70 * Math.pow(c, 0.8) : -0.72 * Math.pow(-c, 0.95); const k = 1 + 0.035 * fr * Math.pow(Math.abs(Math.sin(f * 10.5)), 0.6) * (Math.abs(s) > 0.2 ? 1 : 0.5); return [x * k, z * k]; };
  for (const up of [1, -1]) { const pos = [], idx = []; for (let i = 0; i <= K; i++) for (let j = 0; j <= N; j++) { const r = i / K, f = j / N * Math.PI * 2, [x, z] = rim(f), h = up > 0 ? 0.44 * Math.pow(1 - Math.pow(r, 2.6), 0.62) + 0.022 * Math.sin(x * r * 7 + 1) * Math.cos(z * r * 5) * (1 - r) : -0.26 * Math.pow(1 - Math.pow(r, 3), 0.7); pos.push(x * r, h, z * r); if (i < K && j < N) { const q = i * (N + 1) + j, t = [q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1]; idx.push(...(up > 0 ? t : t.reverse())); } } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, shell, g, 0, Y, 0); }
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) { // four pairs of walking legs
      const a = lerp(0.42, -0.62, k / 3), l = [1.0, 1.08, 1.02, 0.86][k], d = V(Math.sin(a), 0, Math.cos(a) * s), o = V(0.28 - 0.26 * k, Y - 0.12, s * (0.92 - 0.06 * Math.abs(k - 1))), at = (r, y) => V(o.x + d.x * r * l, y, o.z + d.z * r * l), m = legMat("keyCrab", "#8f4423", { roughness: 0.45, clearcoat: 0.25 });
      mesh(leg([o, at(0.18, 0.46), at(0.62, 0.78), at(0.84, 0.70), at(1.16, 0.34)], [0.1, 0.125, 0.105, 0.1], 0.72), m, g); mesh(leg([at(1.15, 0.35), at(1.34, 0.13), at(1.4, 0.0)], [0.062, 0.05], 0.8), dark, g); legs.push(m);
    }
    const m = legMat("keyCrab", "#8f4422", { roughness: 0.4, clearcoat: 0.35 }), q = (x, y, z) => V(x, y, z * s); legs.push(m); // claw
    mesh(leg([q(0.42, 0.42, 0.78), q(0.62, 0.46, 1.12), q(0.86, 0.46, 1.22)], [0.15, 0.19], 0.9, 16), m, g); blob(g, m, 0.95, 0.46, 1.16 * s, 0.17, 0.17, 0.17, 28);
    const hand = line([q(0.98, 0.45, 1.14), q(1.16, 0.44, 0.98), q(1.3, 0.42, 0.72), q(1.34, 0.4, 0.5)], 40); mesh(sweep(hand, (u) => { const r = 0.27 * Math.pow(Math.sin(Math.PI * clamp(0.12 + 0.7 * u)), 0.7); return [r, r * 0.66]; }, 24), m, g);
    const fing = (p, r, mat, a, b) => mesh(sweep(line(p, 40).slice(a, b), (u) => { const v = (a + u * (b - a - 1)) / 40, w = r * Math.pow(1 - v, 0.55) + 0.006; return [w, w * 0.8]; }, 16), mat, g);
    const low = [q(1.33, 0.32, 0.56), q(1.36, 0.27, 0.36), q(1.32, 0.29, 0.16), q(1.27, 0.35, 0.06)], up = [q(1.32, 0.52, 0.6), q(1.36, 0.62, 0.4), q(1.34, 0.55, 0.18), q(1.28, 0.42, 0.05)]; for (const [p, r] of [[low, 0.115], [up, 0.12]]) { fing(p, r, m, 0, 22); fing(p, r * 1.02, dark, 20, 41); }
    const st = mesh(sweep(line([q(0.62, 0.62, 0.2), q(0.74, 0.72, 0.23)], 10), () => [0.036, 0.036], 12), shell, g); st.castShadow = false; blob(g, new THREE.MeshPhysicalMaterial({ color: "#0c0a0a", roughness: 0.08, clearcoat: 1 }), 0.755, 0.745, 0.234 * s, 0.05, 0.055, 0.05, 20);
    mesh(sweep(line([q(0.66, 0.56, 0.09), q(0.84, 0.66, 0.13), q(1.0, 0.64, 0.24)], 20), (u) => [0.016 * (1 - u) + 0.003, 0.016 * (1 - u) + 0.003], 8), shell, g);
  }
  blob(g, shell, 0.6, 0.42, 0, 0.12, 0.14, 0.24, 24); return g;
}
function worm() {
  const g = new THREE.Group(), P = line([V(2.0, 0.15, 0.42), V(1.62, 0.16, 0.1), V(1.0, 0.17, -0.22), V(0.3, 0.17, 0.02), V(-0.35, 0.17, 0.42), V(-1.1, 0.17, 0.36), V(-1.65, 0.16, -0.08), V(-1.55, 0.15, -0.58), V(-0.95, 0.13, -0.78)], 900), RN = 118;
  const rad = (u) => { const cl = seg(u, 0.215, 0.235) * (1 - seg(u, 0.285, 0.305)), r = 0.165 * Math.pow(clamp(u / 0.10 + 0.02), 0.45) * Math.pow(clamp((1 - u) / 0.12 + 0.03), 0.4), w = Math.abs(Math.sin(u * RN * Math.PI)); const a = r * ((1 - cl) * (0.89 + 0.13 * Math.pow(w, 0.5)) + cl * (1.13 + 0.025 * w)); return [a, a * 1.05, 0.12]; };
  const m = real("keyWorm", "#b06a62", { roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.18 }); mesh(sweep(P, rad, 26), m, g);
  const c = real("keyWorm", "#cf8f78", { roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.2 }), i0 = 204, i1 = 266; mesh(sweep(P.slice(i0, i1), (u) => { const [a, b, f] = rad((i0 + u * (i1 - i0 - 1)) / 900), k = 1.012 - 0.09 * Math.pow(Math.abs(u * 2 - 1), 14); return [a * k, b * k, f]; }, 26), c, g); return g;
}
function slug() {
  const g = new THREE.Group(), N = 220, K = 64, pos = [], idx = [], skin = real("keySlug", "#7a5a3a", { roughness: 0.34, clearcoat: 0.75, clearcoatRoughness: 0.22 });
  const H = (u) => 0.40 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72) * 0.97 + 0.03), 0.62) * (1 - 0.18 * u) * (1 - 0.85 * seg(u, 0.86, 1)) + 0.02 + 0.05 * seg(u, 0.12, 0.2) * (1 - seg(u, 0.42, 0.5)), B = (u) => 0.31 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.62) * 0.985 + 0.012), 0.6) * (1 - 0.7 * seg(u, 0.88, 1)) + 0.012; // u: 0 head, 1 tail
  const C = new THREE.CatmullRomCurve3([V(1.42, 0, 0.12), V(0.8, 0, 0.02), V(0, 0, -0.06), V(-0.8, 0, 0.04), V(-1.55, 0, 0.26)]); const Pt = V(0, 0, 0), T = V(0, 0, 0);
  for (let i = 0; i <= N; i++) { const u = i / N; C.getPointAt(u, Pt); C.getTangentAt(u, T); for (let j = 0; j <= K; j++) { const f = j / K * Math.PI * 2, c = Math.cos(f), s = Math.sin(f), h = H(u), w = B(u); let y, z; if (c > -0.35) { y = h * Math.pow((c + 0.35) / 1.35, 0.82); z = w * s * (1 + 0.1 * (1 - clamp(y / 0.12))); const keel = seg(u, 0.55, 0.8) * Math.exp(-s * s * 30); y += 0.025 * keel * (c > 0 ? 1 : 0); } else { y = 0; z = w * 1.1 * s; } pos.push(Pt.x - T.z * z * -1, y, Pt.z + T.x * z * -1); if (i < N && j < K) { const q = i * (K + 1) + j; idx.push(q, q + 1, q + K + 1, q + 1, q + K + 2, q + K + 1); } } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, skin, g).material.side = THREE.DoubleSide;
  // mantle: the smooth shield behind the head, with the breathing hole on the right
  const M = [], MI = [], mn = 40, mk = 60; for (let i = 0; i <= mn; i++) for (let j = 0; j <= mk; j++) { const r = i / mn, f = j / mk * 6.2832, x = 0.62 + 0.46 * r * Math.cos(f), u = clamp((1.42 - x) / 2.99), a = 1.18 * r * Math.sin(f) * (1 - 0.12 * Math.cos(f)); C.getPointAt(u, Pt); const h = H(u) + 0.028 * Math.pow(1 - Math.pow(r, 6), 0.5) - 0.012, w = B(u) + 0.026 * Math.pow(1 - Math.pow(r, 6), 0.5) - 0.008, cc = Math.cos(a), y = h * Math.pow(Math.max(0, (cc + 0.35) / 1.35), 0.82); M.push(x, y, Pt.z - w * Math.sin(a)); if (i < mn && j < mk) { const q = i * (mk + 1) + j; MI.push(q, q + 1, q + mk + 1, q + 1, q + mk + 2, q + mk + 1); } }
  const MG = new THREE.BufferGeometry(); MG.setAttribute("position", new THREE.Float32BufferAttribute(M, 3)); MG.setIndex(MI); MG.computeVertexNormals(); mesh(MG, real("keySlug", "#8a6643", { roughness: 0.34, clearcoat: 0.75, side: THREE.DoubleSide }), g);
  const horn = real("keySlug", "#6b5140", { roughness: 0.4, clearcoat: 0.6 }); for (const s of [-1, 1]) { mesh(sweep(line([V(1.24, 0.26, 0.1 + 0.07 * s), V(1.42, 0.44, 0.1 + 0.14 * s), V(1.58, 0.6, 0.1 + 0.2 * s)], 24), (u) => { const r = 0.036 * (1 - 0.45 * u) + 0.014 * seg(u, 0.86, 0.95); return [r, r]; }, 14), horn, g); blob(g, std("#120d0a", { roughness: 0.2 }), 1.585, 0.606, 0.1 + 0.2 * s, 0.026, 0.026, 0.026, 16); mesh(sweep(line([V(1.36, 0.13, 0.12 + 0.05 * s), V(1.5, 0.12, 0.12 + 0.1 * s), V(1.57, 0.08, 0.12 + 0.12 * s)], 14), (u) => { const r = 0.024 * (1 - 0.4 * u); return [r, r]; }, 12), horn, g); }
  return g;
}
/** transparent insect wing drawn as a picture; length L, width W; root at the origin, along +z (s = side) */
function wing(parent, tex, L, W, s, sag = 0.06) {
  const G = new THREE.PlaneGeometry(1, 1, 30, 8), P = G.attributes.position, U = G.attributes.uv; for (let i = 0; i < P.count; i++) { const u = U.getX(i), v = U.getY(i); P.setXYZ(i, (v - 0.5) * W, 0.035 * Math.sin(v * 9) * (1 - u) * W - sag * u * u, s * u * L); } G.computeVertexNormals();
  const m = mesh(G, new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.18, clearcoat: 0.6, iridescence: 0.7, iridescenceIOR: 1.4 }), parent); m.castShadow = false; m.renderOrder = 5;
  const sh = mesh(G, new THREE.MeshBasicMaterial({ color: "#2a2420", transparent: true, opacity: 0, depthWrite: false }), parent); sh.visible = false; return m;
}
const wingTex = (kind) => print(1400, 460, (c, w, h) => { // left = root, top = leading edge
  c.clearRect(0, 0, w, h); const R = rng(kind * 7 + 3), out = () => { c.beginPath(); if (kind === 3) { c.moveTo(6, 170); c.bezierCurveTo(250, 40, 760, 10, 1180, 70); c.bezierCurveTo(1360, 110, 1400, 210, 1310, 290); c.bezierCurveTo(1100, 430, 620, 470, 330, 410); c.bezierCurveTo(200, 390, 120, 300, 6, 230); } else { const b = kind === 2 ? 452 : 330; c.moveTo(4, 120); c.bezierCurveTo(200, 62, 800, 40, 1230, 62); c.bezierCurveTo(1370, 78, 1410, 150, 1370, 210); c.bezierCurveTo(1250, 330, 900, b * 0.93, 520, b); c.bezierCurveTo(250, b + 5, 120, b * 0.82, 60, 210); } c.closePath(); };
  out(); c.fillStyle = kind === 3 ? "rgba(150,140,120,.46)" : "rgba(205,218,214,.40)"; c.fill(); c.save(); out(); c.clip(); const L = (p, t, a = 0.9) => { c.strokeStyle = "rgba(38,26,18," + a + ")"; c.lineWidth = t; c.lineJoin = "round"; c.beginPath(); c.moveTo(p[0], p[1]); if (p.length === 4) c.lineTo(p[2], p[3]); else for (let i = 2; i + 5 < p.length; i += 6) c.bezierCurveTo(...p.slice(i, i + 6)); c.stroke(); };
  if (kind === 3) { L([6, 175, 300, 60, 700, 30, 1180, 74], 13); L([10, 185, 300, 110, 620, 60, 860, 40], 8); L([14, 192, 300, 150, 800, 70, 1290, 130], 8); L([14, 196, 360, 190, 860, 150, 1360, 200], 8); L([14, 200, 300, 250, 700, 250, 1010, 262, 1130, 262, 1200, 210, 1330, 175], 8); L([14, 206, 200, 290, 520, 330, 1010, 392], 7); L([14, 212, 120, 300, 260, 340, 420, 415], 7); L([640, 172, 650, 246], 7); L([900, 262, 880, 362], 7); L([250, 238, 240, 290], 6); }
  else { // dragonfly: strong front veins, hundreds of small cells
    for (let y = 0, r = 0; y < h; y += 27, r++) for (let x = (r % 2) * 17; x < w; x += 34) { const j = () => (R() - 0.5) * 9, X = x + j(), Y = y + j(); L([X, Y, X + 17, Y + 9 + j()], 3.6, 0.85); L([X + 17, Y + 9, X + 34, Y + j()], 3.6, 0.85); L([X + 17, Y + 9, X + 17 + j(), Y + 27], 3.6, 0.85); }
    L([4, 122, 260, 66, 800, 44, 1230, 66], 15); L([8, 130, 260, 86, 600, 72, 700, 58], 8); L([8, 136, 300, 100, 800, 84, 1370, 130], 10); L([10, 146, 300, 150, 800, 150, 1360, 210], 7); L([10, 156, 300, 210, 700, 240, 1180, 300], 7); L([10, 170, 200, 260, 420, 300, 700, 390], 7); L([700, 50, 704, 150], 9); c.fillStyle = "#3a2415"; c.fillRect(1085, 62, 96, 30);
  } c.restore(); out(); c.strokeStyle = "rgba(48,32,22,.85)"; c.lineWidth = kind === 3 ? 6 : 5; c.stroke();
});
function dragonfly() {
  const g = new THREE.Group(), legs = [], thor = real("keyDrT", "#4c6b2a", { roughness: 0.42, clearcoat: 0.3 }), abd = real("keyDrA", "#2468a0", { roughness: 0.36, clearcoat: 0.45 }), blk = std("#17130f", { roughness: 0.45 }), eye = real("keyEye", "#1f4f4a", { roughness: 0.12, clearcoat: 1, iridescence: 0.5 }); g.userData.legs = legs;
  const tg = sphere(1, 56, 40); tg.scale(0.45, 0.34, 0.27); tg.rotateZ(0.28); tg.translate(0.58, 0.70, 0); mesh(tg, thor, g); blob(g, thor, 0.96, 0.62, 0, 0.1, 0.16, 0.13, 28);
  mesh(sweep(line([V(0.36, 0.72, 0), V(0.0, 0.76, 0), V(-0.6, 0.74, 0), V(-1.4, 0.68, 0), V(-2.06, 0.62, 0)], 240), (u) => { const f = (u * 2.42) / 0.245 % 1, r = (0.175 - 0.085 * seg(u, 0.02, 0.2) + 0.03 * seg(u, 0.25, 0.6) - 0.045 * seg(u, 0.8, 1)) * (1 - 0.08 * Math.pow(Math.abs(f * 2 - 1), 8)) * (u > 0.985 ? 0.6 : 1); return [r * 0.92, r]; }, 24), abd, g);
  for (const s of [-1, 1]) {
    mesh(sweep(line([V(-2.04, 0.63, 0.035 * s), V(-2.16, 0.64, 0.06 * s), V(-2.28, 0.61, 0.035 * s)], 14), (u) => [0.016, 0.03 * (1 - 0.6 * u)], 10), blk, g);
    const e = sphere(1, 48, 34); e.scale(0.19, 0.22, 0.185); e.rotateX(-0.25 * s); e.translate(1.2, 0.71, 0.15 * s); mesh(e, eye, g);
    mesh(sweep(line([V(1.36, 0.72, 0.06 * s), V(1.47, 0.79, 0.1 * s), V(1.56, 0.83, 0.15 * s)], 10), (u) => [0.009 * (1 - 0.7 * u), 0.009 * (1 - 0.7 * u)], 6), blk, g);
    [[0.98, 1.36, 0.36, 0.42, 1.52], [0.82, 1.06, 0.62, 0.66, 1.18], [0.66, 0.48, 0.74, 0.8, 0.26]].forEach(([x, kx, kz, fz, fx]) => { const m = legMat("coal", "#4a3a30", { roughness: 0.5 }); legs.push(m); mesh(leg([V(x, 0.46, 0.13 * s), V(lerp(x, kx, 0.25), 0.36, 0.2 * s), V(lerp(x, kx, 0.9), 0.44, kz * 0.92 * s), V(kx * 0.55 + fx * 0.45, 0.17, (kz * 0.35 + fz * 0.8) * s), V(fx, 0.012, (fz + 0.16) * s)], [0.045, 0.036, 0.024, 0.02], 1, 10), m, g); });
  }
  blob(g, real("keyDrT", "#8f8a42", { roughness: 0.4 }), 1.35, 0.62, 0, 0.12, 0.15, 0.15, 32); blob(g, blk, 1.33, 0.5, 0, 0.09, 0.06, 0.12, 20);
  const T1 = wingTex(1), T2 = wingTex(2); for (const s of [-1, 1]) { const a = new THREE.Group(), b = new THREE.Group(); a.position.set(0.7, 1.0, 0.1 * s); b.position.set(0.4, 0.99, 0.1 * s); a.rotation.y = 0.14 * s; b.rotation.y = -0.1 * s; g.add(a, b); wing(a, T1, 1.95, 0.5, s, 0.05); wing(b, T2, 1.85, 0.62, s, 0.08); for (const q of [a, b]) blob(q, thor, 0, -0.02, 0.0, 0.09, 0.05, 0.08, 16); } return g;
}
function housefly() {
  const g = new THREE.Group(), legs = [], R = rng(23), th = real("keyFlyT", "#74767a", { roughness: 0.6 }), ab = real("keyFlyA", "#75695a", { roughness: 0.5, clearcoat: 0.2 }), grey = std("#5c5a58", { roughness: 0.65 }), blk = std("#1a1716", { roughness: 0.5 }), H = []; g.userData.legs = legs;
  blob(g, th, 0.2, 0.66, 0, 0.5, 0.40, 0.42, 64); blob(g, th, -0.28, 0.84, 0, 0.17, 0.12, 0.22, 32); const ag = sphere(1, 64, 44); ag.scale(0.62, 0.38, 0.47); ag.rotateZ(0.1); ag.translate(-0.68, 0.56, 0); mesh(ag, ab, g);
  blob(g, grey, 0.80, 0.62, 0, 0.17, 0.29, 0.34, 40); blob(g, std("#b9b4a8", { roughness: 0.6 }), 0.92, 0.6, 0, 0.085, 0.24, 0.115, 32); blob(g, blk, 0.90, 0.78, 0, 0.07, 0.12, 0.055, 24);
  for (const s of [-1, 1]) {
    const e = sphere(1, 56, 40); e.scale(0.165, 0.285, 0.185); e.rotateY(-0.42 * s); e.rotateX(0.12 * s); e.translate(0.855, 0.65, 0.235 * s); mesh(e, real("keyEye", "#5c1a10", { roughness: 0.25, clearcoat: 0.9 }), g);
    mesh(sweep(line([V(0.985, 0.66, 0.035 * s), V(1.03, 0.6, 0.045 * s), V(1.03, 0.5, 0.05 * s)], 14), (u) => { const r = 0.034 * Math.pow(Math.sin(Math.PI * clamp(0.15 + 0.75 * u)), 0.6); return [r, r * 0.8]; }, 12), blk, g); mesh(sweep(line([V(1.03, 0.58, 0.06 * s), V(1.12, 0.62, 0.1 * s), V(1.2, 0.6, 0.17 * s)], 12), (u) => [0.007 * (1 - 0.8 * u) + 0.001, 0.007 * (1 - 0.8 * u) + 0.001], 6), blk, g); for (let k = 0; k < 7; k++) H.push([V(1.05 + 0.02 * k, 0.6 + 0.005 * k, (0.065 + 0.014 * k) * s), V(0.3, 1, 0.1), 0.05]);
    blob(g, std("#b5a67c", { roughness: 0.6 }), -0.2, 0.62, 0.45 * s, 0.026, 0.026, 0.034, 14); // haltere
    [[0.52, 0.8, 0.52, 1.28, 0.72, 1.55, 0.78], [0.22, 0.28, 0.86, 0.34, 1.3, 0.42, 1.62], [-0.08, -0.46, 0.82, -0.98, 1.08, -1.38, 1.3]].forEach(([x, kx, kz, tx, tz, fx, fz]) => {
      const m = legMat("coal", "#3a302b", { roughness: 0.55 }), J = [V(x, 0.36, 0.2 * s), V(lerp(x, kx, 0.2), 0.27, 0.32 * s), V(kx, 0.62, kz * s), V(tx, 0.1, tz * s), V(fx, 0.015, fz * s)]; legs.push(m); mesh(leg(J, [0.07, 0.062, 0.036, 0.021], 1, 10), m, g); blob(g, blk, fx, 0.014, fz * s, 0.03, 0.014, 0.03, 10);
      for (let i = 1; i < 4; i++) for (let k = 0; k < 16; k++) { const v = (k + 0.5) / 16, p = J[i].clone().lerp(J[i + 1], v), a = R() * 6.28; H.push([p, V(Math.cos(a), 0.5 * Math.sin(a) + (i === 3 ? 0.2 : -0.1), Math.sin(a)), (i === 3 ? 0.055 : 0.1) + 0.04 * R()]); }
    });
  }
  mesh(sweep(line([V(0.88, 0.42, 0), V(0.94, 0.26, 0), V(0.93, 0.12, 0)], 14), (u) => { const r = 0.065 - 0.025 * Math.sin(Math.PI * u) + 0.02 * u; return [r, r]; }, 14), grey, g); blob(g, blk, 0.94, 0.09, 0, 0.09, 0.045, 0.1, 20);
  const on = (cx, cy, cz, a, b, c, n, y0, l) => { for (let k = 0; k < n; k++) { const y = lerp(y0, 1, R()), f = R() * 6.28, q = Math.sqrt(1 - y * y), d = V(Math.cos(f) * q, y, Math.sin(f) * q); H.push([V(cx + d.x * a, cy + d.y * b, cz + d.z * c), V(d.x / a - 1.2, d.y / b, d.z / c), l * (0.6 + 0.8 * R())]); } }; on(0.2, 0.66, 0, 0.5, 0.4, 0.42, 130, 0.0, 0.105); on(-0.28, 0.84, 0, 0.17, 0.12, 0.22, 14, 0.1, 0.16); on(-0.68, 0.56, 0, 0.6, 0.38, 0.46, 230, -0.3, 0.07); on(0.8, 0.62, 0, 0.17, 0.29, 0.12, 26, 0.5, 0.1); hairs(g, H, 0.0052, "#15110f");
  const T = wingTex(3); for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(0.1, 0.92, 0.27 * s); w.rotation.set(0.07 * s, -s * 0.80, 0, "YXZ"); g.add(w); wing(w, T, 1.8, 0.78, s, 0.14); blob(w, th, 0, 0, 0, 0.08, 0.045, 0.07, 14); } return g;
}
/** leaf blade: half width w(u), veins from the shared look */
function leafBlade(parent, L, w, color) {
  const N = 220, W = 24, p = [], l = [], idx = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= W; j++) { const u = i / N, v = j / W * 2 - 1; p.push((u - 0.5) * L, 0.07 + 0.09 * Math.sin(u * 3.1) + 0.16 * Math.abs(v) * w(u) + 0.05 * Math.sin(u * 9 + v * 2.5) * Math.abs(v), v * w(u) + 0.08 * Math.sin(u * 2.6)); l.push(u, v * w(u) / (0.3 * L)); if (i < N && j < W) { const q = i * (W + 1) + j; idx.push(q, q + 1, q + W + 1, q + 1, q + W + 2, q + W + 1); } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("aLf", new THREE.Float32BufferAttribute(l, 2)); G.setIndex(idx); G.computeVertexNormals(); const m = real("keyLeaf", color, { side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.2 }), ob = m.onBeforeCompile; m.onBeforeCompile = (s) => { ob(s); s.vertexShader = "attribute vec2 aLf; varying vec2 vLf;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vLf = aLf;"); s.fragmentShader = "varying vec2 vLf;\n" + s.fragmentShader; };
  const g = new THREE.Group(); parent.add(g); mesh(G, m, g); mesh(sweep(line([V(-L / 2 - 0.55, 0.05, -0.1), V(-L / 2 - 0.2, 0.07, -0.02), V(-L / 2 + 0.05, 0.08, 0)], 16), (u) => [0.035 - 0.01 * u, 0.035 - 0.01 * u], 10), std("#8a9a4c", { roughness: 0.6 }), g); return g;
}

export default {
  id: "keybuilder", title: { en: "What animal is this?", vi: "Đây là con vật nào?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Em tìm thấy một con vật nhỏ. Làm sao để biết tên của nó?", caps: [[0.8, 8, "You find this. What <b>animal</b> is it?"]],
      cam: [[0, [4.1, 2.7, 3.3], [0.0, 0.12, 0.1]], [8, [1.4, 3.2, 5.1], [-0.1, 0.1, 0.2]]] },
    { name: "Legs", dur: 14, stack: true, vi: "Khoá phân loại (key) là một chuỗi câu hỏi có hai câu trả lời. Mỗi câu chia các con vật thành hai nhóm. Hình không theo cùng tỉ lệ.", caps: [[0.8, 5.4, "A <b>key</b> is a set of questions."], [5.6, 14, "Does it have <b>legs</b>?"]],
      cam: [[0, [0, 7.0, 8.0], [0, 0, 0.35]], [5, [0, 6.8, 7.7], [0, 0, 0.35]], [9.8, [0, 8.7, 9.3], [0, 0, 0.45]], [14, [0, 8.5, 9.1], [0, 0, 0.45]]] },
    { name: "Six legs", dur: 13, stack: true, vi: "Cua có 10 chân (tính cả hai càng). Ruồi và chuồn chuồn có đúng 6 chân.", caps: [[0.8, 13, "Exactly <b>six legs</b>?"], [5.0, 10.0, "Crab: ten legs. No!"], [10.2, 13, "These have six. Yes!"]],
      cam: [[0, [0, 6.0, 7.2], [0, 0.1, 0.1]], [3.4, [2.7, 3.9, 5.2], [2.5, 0.1, 0.0]], [9.0, [2.3, 4.0, 5.3], [2.5, 0.1, 0.0]], [11.2, [-2.2, 4.9, 5.9], [-2.2, 0.0, 0.0]], [13, [-2.2, 4.8, 5.6], [-2.2, 0.0, 0.0]]] },
    { name: "Wings", dur: 13, stack: true, vi: "Chuồn chuồn có bốn cánh, còn con vật này chỉ có hai cánh: đó là ruồi nhà.", caps: [[0.8, 13, "Does it have <b>four wings</b>?"], [7.0, 13, "Two wings: it's a <b>housefly</b>!"]],
      cam: [[0, [-2.0, 6.5, 6.2], [-1.8, 0, 0.12]], [5.2, [-2.0, 6.3, 5.8], [-1.8, 0, 0.14]], [8.2, [2.7, 5.7, 5.1], [2.2, 0, 0.12]], [13, [3.1, 5.2, 5.1], [2.2, 0, 0.12]]] },
    { name: "Plants", dur: 11, stack: true, vi: "Khoá phân loại cũng dùng được cho cây: lá sồi có mép chia thuỳ, lá kia có mép trơn.", caps: [[0.8, 5.0, "Keys work for <b>plants</b> too."], [5.2, 11, "Lobed edge? Yes: <b>oak</b>."]],
      cam: [[0, [-0.8, 4.6, 5.2], [0, 0, 0.3]], [5, [0, 4.8, 5.0], [0, 0, 0.35]], [8, [-1.1, 3.8, 4.1], [-1.1, 0, 0.3]], [11, [-1.3, 3.7, 3.9], [-1.1, 0, 0.3]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Nhìn kĩ thân của hai con vật: thân nào có các vòng (đốt)?", caps: [[0.6, 10, "No legs. No <b>rings</b> on its body."], [2.6, 10, "Which one?"], [10.5, 14, "<b class='big'>The slug!</b>"]],
      cam: [[0, [-0.8, 4.2, 5.8], [0, 0, 0.1]], [10, [0.8, 3.8, 5.4], [0, 0, 0.1]], [10.01, [2.9, 1.9, 4.4], [1.65, 0.1, 0.1]], [14, [2.3, 1.8, 4.1], [1.6, 0.1, 0.1]]] }
  ],
  async build(S) {
    const { scene } = S; S.hemi.intensity = 0.75; S.rim.intensity = 1.5; scene.environmentIntensity = 0.75; scene.background = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#7d96a0"); l.addColorStop(0.6, "#8fa08e"); l.addColorStop(1, "#5b6a5c"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(18px)"; const q = rng(5); for (let k = 0; k < 60; k++) { c.fillStyle = ["rgba(80,115,70,.45)", "rgba(150,170,130,.4)", "rgba(200,215,205,.35)"][k % 3]; c.beginPath(); c.arc(q() * 960, q() * 420, 18 + q() * 50, 0, 7); c.fill(); } });
    const slab = mesh(new THREE.BoxGeometry(70, 0.4, 60), real("keyStone", "#968f80", { roughness: 0.85 }), scene, 0, -0.2, 0);
    const A = { crab: crab(), worm: worm(), slug: slug(), dragon: dragonfly(), fly: housefly() }; Object.values(A).forEach((g) => scene.add(g));
    const put = (n, x, z, ry, s) => { const g = A[n]; g.visible = true; g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); };
    const ink = std("#1f2c33", { roughness: 0.9 }), fork = [[0, -2.7, 0, 1.1], [-0.75, -1.72, -1.05, 1.75], [0.75, -1.72, 1.05, 1.75]].map(([x, z, r, L]) => { const m = mesh(new THREE.BoxGeometry(0.07, 0.012, L), ink, scene, x, 0.006, z); m.rotation.y = r; m.castShadow = false; return m; });
    const tag = ["Yes", "No"].map((w, k) => { const m = mesh(new THREE.BoxGeometry(1.0, 0.035, 0.5), [0, 1, 2, 3, 4, 5].map((i) => std(i === 2 ? "#fff" : "#e6e1d2", i === 2 ? { roughness: 0.8, map: print(512, 256, (c, W, H) => { c.fillStyle = "#f7f3e6"; c.fillRect(0, 0, W, H); c.fillStyle = k ? "#b5452c" : "#1f6f9c"; c.font = "bold 170px Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(w, W / 2, H / 2 + 8); }) } : {})), scene); return m; });
    const P = new THREE.Group(); scene.add(P); const oak = leafBlade(P, 2.7, (u) => 0.95 * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.35)), 0.6) * (0.42 + 0.58 * Math.pow(Math.abs(Math.sin(u * Math.PI * 5 + 0.35)), 0.55)) * (0.5 + 0.5 * u) + 0.015, "#4f7a2e"), beech = leafBlade(P, 2.3, (u) => 0.62 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.12) + 0.008, "#5d8f38"); oak.position.set(-1.45, 0, 0.1); oak.rotation.y = 0.9; beech.position.set(1.5, 0, 0.1); beech.rotation.y = 0.9;
    const ac = new THREE.Group(); P.add(ac); ac.position.set(-0.25, 0.2, 1.15); ac.rotation.set(0.1, 0.5, -1.45); mesh(new THREE.LatheGeometry(new THREE.SplineCurve([[0.0001, -0.42], [0.03, -0.38], [0.13, -0.3], [0.19, -0.1], [0.19, 0.1], [0.0001, 0.12]].map((q) => new THREE.Vector2(...q))).getPoints(40), 40), new THREE.MeshPhysicalMaterial({ color: "#a9772f", roughness: 0.3, clearcoat: 0.6 }), ac); mesh(new THREE.LatheGeometry(new THREE.SplineCurve([[0.2, 0.0], [0.235, 0.03], [0.22, 0.16], [0.12, 0.26], [0.03, 0.28], [0.022, 0.42], [0.0001, 0.42]].map((q) => new THREE.Vector2(...q))).getPoints(40), 40), real("keyCrab", "#7a5f3c", { roughness: 0.9 }), ac);
    const glow = (n, t, t0, gap) => A[n].userData.legs.forEach((m, i) => { const q = t - t0 - i * gap; m.emissiveIntensity = q > 0 ? 0.4 * seg(q, 0, 0.25) * (1 - 0.55 * seg(q, 0.4, 1.2)) : 0; });
    const ORDER = [4, 9, 0, 5, 1, 6, 2, 7, 3, 8];
    return function frame(k, t, time) {
      Object.values(A).forEach((g) => { g.visible = false; }); P.visible = k === 4; fork.forEach((f) => { f.visible = false; }); tag.forEach((f) => { f.visible = false; }); glow("crab", -1, 0, 1); glow("fly", -1, 0, 1); glow("dragon", -1, 0, 1); slab.visible = true;
      const signs = (p, xa, xb, z) => { tag[0].visible = tag[1].visible = p > 0.01; tag[0].position.set(xa, 0.02, z); tag[1].position.set(xb, 0.02, z); tag.forEach((q) => q.scale.setScalar(Math.max(0.01, p))); };
      if (k === 0) put("fly", 0, 0, -0.15, 1);
      if (k === 1) { const p = seg(t, 7.0, 9.8), q = seg(t, 6.0, 7.2); put("dragon", lerp(-1.7, -3.0, p), lerp(-1.5, -1.2, p), 3.6, 0.72); put("crab", lerp(-3.2, -4.3, p), lerp(1.1, 1.25, p), -1.4, 0.64); put("fly", lerp(-0.1, -1.4, p), lerp(1.25, 1.2, p), -0.85, 0.68); put("worm", lerp(1.7, 3.5, p), lerp(-1.4, -0.9, p), 0.1, 0.8); put("slug", lerp(2.7, 2.9, p), 1.2, -0.5, 0.86); fork.forEach((f) => { f.visible = q > 0.02; f.scale.set(1, 1, Math.max(0.01, q)); }); signs(q, -1.15, 1.15, -0.85); }
      if (k === 2) { const p = seg(t, 1.0, 3.2); put("dragon", lerp(-2.8, -3.3, p), -0.3, 3.7, 0.85); put("fly", lerp(-0.75, -1.2, p), 0.55, -0.85, 0.85); put("crab", lerp(2.5, 2.6, p), 0.0, -1.45, 0.95); A.crab.userData.legs.forEach((m, i) => { const q = t - 3.8 - ORDER.indexOf(i) * 0.28; m.emissiveIntensity = q > 0 ? 0.32 * seg(q, 0, 0.2) * (1 - 0.6 * seg(q, 0.4, 1.4)) : 0; }); glow("fly", t, 10.6, 0.2); glow("dragon", t, 10.6, 0.2); }
      if (k === 3) { put("dragon", -2.1, 0.0, 3.5, 1); put("fly", 2.3, 0.1, lerp(-0.75, -0.6, seg(t, 6, 12)), 1.05); }
      if (k === 5) { if (t < 10) { put("worm", -1.95, 0.1, 0.2, 0.72); put("slug", 1.4, 0.2, -0.45, 0.88); } else put("slug", 1.45, 0.05, -0.4, 1.05); }
    };
  }
};

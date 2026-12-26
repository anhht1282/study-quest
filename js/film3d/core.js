// Shared engine of the 3D explainer films (FILM3D_GUIDE.md). A film is a plain object; this file draws it.
// Everything on screen is a pure function of the time, so the game, the page and the MP4 match frame by frame.
import * as THREE from "../../vendor/three.module.min.js";
export { THREE };

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const smooth = (a, b, x) => { const p = clamp((x - a) / (b - a)); return p * p * (3 - 2 * p); };
export const seg = (t, a, b) => { const p = clamp((t - a) / (b - a)); return p * p * p * (p * (p * 6 - 15) + 10); };   // slow start, slow stop
export const lin = (t, a, b) => clamp((t - a) / (b - a));
export function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

// ------------------------------------------------------------------ how the chest moves (same formula in JS and GLSL)
// r: ribs raised 0..1, d: diaphragm contracted 0..1, w: how far a point follows the diaphragm
export const DROP = 0.55;
export function chestMove(p, w, r, d) {
  const f = smooth(-0.75, 1.05, p.z), l = smooth(0.1, 1.3, Math.abs(p.x)), k = clamp((2.4 - p.y) / 3.8);
  p.x += Math.sign(p.x) * r * 0.13 * l; p.y += r * (0.21 * f + 0.1 * l) * (0.75 + 0.55 * k) - d * DROP * w; p.z += r * 0.17 * f; return p;
}
export const GLSL_MOVE = `
  float sm(float a, float b, float x) { float p = clamp((x - a) / (b - a), 0., 1.); return p * p * (3. - 2. * p); }
  vec3 chestMove(vec3 p, float w, float r, float d) {
    float f = sm(-.75, 1.05, p.z), l = sm(.1, 1.3, abs(p.x)), k = clamp((2.4 - p.y) / 3.8, 0., 1.);
    return p + vec3(sign(p.x) * r * .13 * l, r * (.21 * f + .1 * l) * (.75 + .55 * k) - d * ${DROP} * w, r * .17 * f);
  }
`;
export const move = { r: { value: 0 }, d: { value: 0 } };

// ------------------------------------------------------------------ materials with natural colour and relief, computed in the shader
export const NOISE = `
  float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p) { return .5 * vn(p) + .25 * vn(p * 2.03) + .125 * vn(p * 4.1) + .0625 * vn(p * 8.2); }
  vec2 cells(vec3 x) { vec3 i = floor(x), f = fract(x); float a = 9., b = 9.;
    for (int X = -1; X <= 1; X++) for (int Y = -1; Y <= 1; Y++) for (int Z = -1; Z <= 1; Z++) { vec3 g = vec3(X, Y, Z), c = i + g, o = vec3(h3(c), h3(c + 7.7), h3(c + 3.3)); float q = length(g + o - f); if (q < a) { b = a; a = q; } else if (q < b) b = q; }
    return vec2(a, b); }
`;
// each look sets: float hgt (relief) and vec3 tint (multiplies the colour) from q, the point on the body at rest
const BODY = ["bone", "cartilage", "lung", "muscle", "diaphragm", "heart", "skin"];
export const LOOKS = {
  bone: `float n = fbm(q * 5.); float fine = vn(q * 60.); hgt = .010 * n + .0016 * fine; tint = mix(vec3(.80, .66, .47), vec3(1.05, 1.02, .96), smoothstep(.25, .62, n)) * (.93 + .1 * fine);`,
  cartilage: `hgt = .006 * fbm(q * 7.); tint = vec3(.92 + .12 * fbm(q * 6.));`,
  lung: `vec2 c = cells(q * 13.); float e = smoothstep(.0, .22, c.y - c.x), n = fbm(q * 4.), s = vn(q * 38.); hgt = .006 * e + .003 * s; tint = mix(vec3(.90, .76, .78), vec3(1.), e) * mix(vec3(.86, .74, .80), vec3(1.08, 1.02, 1.), n * 1.1) * (.92 + .13 * s);`,
  muscle: `float u = q.y + .95 * q.z + .06 * fbm(q * 5.); float s = .5 + .5 * sin(u * 85.), s2 = vn(vec3(u * 60., q.x * 5., q.y * 2.)); hgt = .011 * s + .006 * s2; tint = mix(vec3(.52, .36, .34), vec3(1.12, .98, .95), .55 * s + .45 * s2);`,
  diaphragm: `vec2 c = q.xz - vec2(sign(q.x) * .55, -.05); float a = atan(c.y, c.x), s = .5 + .5 * sin(a * 95. + 5. * fbm(q * 4.)), n = vn(vec3(a * 30., q.y * 2.5, 1.)); float ten = smoothstep(.02, .42, q.y + .12 * (fbm(q * 5.) - .4)); hgt = (1. - .7 * ten) * (.010 * s + .008 * n); tint = mix(mix(vec3(.55, .40, .38), vec3(1.12), .5 * s + .5 * n), vec3(1.28, 2.5, 2.25) * (.88 + .16 * n), ten);`,
  heart: `float n = fbm(q * 5.); hgt = .02 * n; tint = mix(vec3(.72, .55, .5), vec3(1.08), n * 1.3); tint = mix(tint, vec3(1.35, 2.7, 1.9), .55 * smoothstep(.52, .66, fbm(q * 3.1 + 4.)));`,
  skin: `diffuseColor.a *= smoothstep(-1.45, -.75, q.y); hgt = .0016 * vn(q * 60.); tint = mix(vec3(.93, .84, .80), vec3(1.05, 1.02, 1.), fbm(q * 3.5) * 1.15);`,
  wood: `float g = fbm(vec3(q.x * .9, q.y * 9., q.z * 9.)), l = vn(vec3(q.x * 2., q.y * 55., q.z * 55.)); float ring = .5 + .5 * sin(g * 34.); hgt = .004 * l + .003 * ring; tint = mix(vec3(.62, .50, .40), vec3(1.1, 1.06, 1.), .5 * ring + .5 * l);`,
  leather: `vec2 c = cells(q * 24.); float e = smoothstep(0., .35, c.y - c.x), n = fbm(q * 3.); hgt = .004 * e; tint = mix(vec3(.82), vec3(1.), e) * (.7 + .6 * n);`,
  clay: `float n = fbm(q * 6.); hgt = .02 * n + .004 * vn(q * 70.); tint = mix(vec3(.55, .48, .45), vec3(1.1), n * 1.3);`,
  coal: `float n = fbm(q * 7.); hgt = .07 * n; tint = vec3(.5 + n);`,
  corn: `float n = fbm(q * 4.5); hgt = 0.; tint = mix(vec3(1.05, 1., .9), vec3(.35, .17, .08), smoothstep(.50, .68, n)) * (.85 + .3 * vn(q * 9.));`,
  brass: `float n = fbm(q * 6.); hgt = .003 * n; tint = vec3(.75 + .4 * n);`
};
export function real(look, color, o = {}) {
  const m = new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const u = m.userData.u = { uFres: { value: 0 } };
  m.onBeforeCompile = (s) => {
    s.uniforms.uR = move.r; s.uniforms.uD = move.d; s.uniforms.uFres = u.uFres;
    const body = BODY.includes(look);
    s.vertexShader = "attribute float aW; uniform float uR, uD; varying vec3 vRest;\n" + GLSL_MOVE + s.vertexShader
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + (look === "diaphragm" ? `{ float p = clamp((position.y + .9) / 1.35, 0., 1.); float c = 1. - uD * ${DROP} * 6. * p * (1. - p) / 1.35; objectNormal = normalize(vec3(objectNormal.x * c, objectNormal.y, objectNormal.z * c)); }` : ""))
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n vRest = position;\n #ifdef USE_INSTANCING\n vRest = (instanceMatrix * vec4(position, 1.)).xyz;\n #endif\n` +
        (look === "skin" ? "{ float m = sm(-2., -.6, position.y) * (1. - sm(1.7, 2.6, position.y)) * (1. - sm(1.45, 1.85, abs(position.x))); transformed = mix(position, chestMove(position, 0., uR, 0.), m); }" : body ? "transformed = chestMove(position, aW, uR, uD);" : ""));
    s.fragmentShader = "varying vec3 vRest; uniform float uFres;\n" + NOISE + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>\n vec3 q = vRest, tint = vec3(1.); float hgt = 0.; ${LOOKS[look]} diffuseColor.rgb *= tint;`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1);
          vec3 g = sign(det) * (dFdx(hgt) * R1 + dFdy(hgt) * R2); normal = normalize(abs(det) * normal - g); }`)
      .replace("#include <opaque_fragment>", "if (uFres > 0.) diffuseColor.a *= mix(1., .35 + 1.9 * pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.), uFres);\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => look; return m;
}
/** opacity of one mesh made with real(); fres 0..1 = clearer edge */
export function fade(o, a, fres = 0) { // opacity with a clearer edge
  const m = o.material, tr = a < 0.995; o.visible = a > 0.004; o.castShadow = a > 0.5;
  if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = a; m.userData.u.uFres.value = tr ? fres : 0; m.depthWrite = o.userData.dw || !tr;
}

// ------------------------------------------------------------------ helpers
export const mesh = (g, m, parent, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; if (parent) parent.add(o); return o; };
export const sphere = (r, a = 32, b = 24) => new THREE.SphereGeometry(r, a, b);
export const cyl = (r1, r2, h, n = 32) => new THREE.CylinderGeometry(r1, r2, h, n);
export const std = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
export const UP = V(0, 1, 0);
// Safari has no canvas "filter": there, what is drawn after filter = "blur(Npx)" goes on its own layer, which is softened
// by drawing it small and large again when the filter changes (or when backdrop() ends).
if (typeof CanvasRenderingContext2D !== "undefined" && !("filter" in CanvasRenderingContext2D.prototype)) {
  const copy = (src, w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(src, 0, 0, c.width, c.height); return c; };
  Object.defineProperty(CanvasRenderingContext2D.prototype, "filter", {
    get() { return this.__f || "none"; },
    set(v) {
      const cv = this.canvas, W = cv.width, H = cv.height, px = parseFloat((/blur\(([\d.]+)px\)/.exec(this.__f || "") || [])[1] || 0);
      if (px && this.__base) {
        let l = copy(cv, W, H), k = 1; const small = Math.max(1, px * 2); while (k * 2 <= small) { k *= 2; l = copy(l, W / k, H / k); } while (k > 1) { k /= 2; l = copy(l, W / k, H / k); }
        const op = this.globalCompositeOperation; this.save(); this.setTransform(1, 0, 0, 1, 0, 0); this.globalAlpha = 1; this.globalCompositeOperation = "copy"; this.drawImage(this.__base, 0, 0); this.globalCompositeOperation = op; this.drawImage(l, 0, 0); this.restore();
      }
      this.__base = null; this.__f = v;
      if (/blur/.test(v)) { this.__base = copy(cv, W, H); this.save(); this.setTransform(1, 0, 0, 1, 0, 0); this.clearRect(0, 0, W, H); this.restore(); }
    }
  });
}
export function backdrop(draw) { const c = document.createElement("canvas"); c.width = 960; c.height = 540; const g = c.getContext("2d"); draw(g); g.filter = "none"; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const radial = (g, x, y, r, stops) => { const l = g.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([p, c]) => l.addColorStop(p, c)); g.fillStyle = l; g.fillRect(0, 0, 960, 540); };

/** soft studio background: centre, middle and edge colours */
export const studio = (a = "#3b5a6c", b = "#1c3140", c = "#0a141c") => backdrop((g) => radial(g, 480, 230, 620, [[0, a], [0.5, b], [1, c]]));
/** arrow from one point to another; show it with showArrow(g, 0..1) */
export function arrow(from, to, color = "#ffd43b") {
  const g = new THREE.Group(), m = std(color, { emissive: color, emissiveIntensity: 0.45, roughness: 0.35 }), L = from.distanceTo(to);
  mesh(cyl(0.05, 0.05, L - 0.22), m, g, 0, (L - 0.22) / 2, 0); mesh(cyl(0, 0.14, 0.26), m, g, 0, L - 0.13, 0);
  g.traverse((o) => { o.castShadow = false; }); g.position.copy(from); g.quaternion.setFromUnitVectors(UP, to.clone().sub(from).normalize()); g.visible = false; return g;
}
export const showArrow = (g, p) => { g.visible = p > 0.01; g.scale.setScalar(Math.max(0.01, p)); };
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S3 = new THREE.Vector3();
/** many small balls (air, particles, bubbles): pts(n, r, material?) then set(k, position, size, color?) and done() */
export function dots(n, r, material) {
  const m = new THREE.InstancedMesh(sphere(r, 14, 10), material || new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false }), n), white = new THREE.Color("#fff"); m.frustumCulled = false;
  for (let k = 0; k < n; k++) m.setColorAt(k, white);
  return { mesh: m, set(k, p, s = 1, c) { M4.compose(p, Q0, S3.set(s, s, s)); m.setMatrixAt(k, M4); if (c) m.setColorAt(k, c); }, done() { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } };
}

/** flat card with sharp text (a sign, a label, a scale number). o = { w: width in units, h, bg, color, size: share of the height, round } */
export function label(text, { w = 1, h = 0.32, bg = "#fffdf5", color = "#1d2a36", size = 0.62, round = 0.2 } = {}) {
  const c = document.createElement("canvas"), H = 256, W = Math.round(H * w / h); c.width = W; c.height = H; const g = c.getContext("2d");
  if (bg) { g.fillStyle = bg; g.beginPath(); const r = H * round; g.moveTo(r, 0); g.arcTo(W, 0, W, H, r); g.arcTo(W, H, 0, H, r); g.arcTo(0, H, 0, 0, r); g.arcTo(0, 0, W, 0, r); g.fill(); }
  let s = H * size; const font = () => { g.font = "700 " + s + "px 'Segoe UI', system-ui, -apple-system, sans-serif"; }; font(); const m = g.measureText(text).width; if (m > W * 0.9) { s *= W * 0.9 / m; font(); }
  g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, H / 2 + s * 0.04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, side: THREE.DoubleSide })); o.receiveShadow = true; return o;
}

// ------------------------------------------------------------------ laboratory glass and liquids
/** clear glass: almost invisible in the middle, bright at the edge */
export function glass(color = "#dff2f7", strength = 1) {
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 1, envMapIntensity: 1.5 });
  m.onBeforeCompile = (s) => { s.uniforms.uK = { value: strength }; s.fragmentShader = "uniform float uK;\n" + s.fragmentShader.replace("#include <opaque_fragment>", "float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2); diffuseColor.a = clamp(uK * (.07 + .75 * fr) + .35 * max(0., max(outgoingLight.r, outgoingLight.g) - .85), 0., .95);\n#include <opaque_fragment>"); };
  m.customProgramCacheKey = () => "film-glass"; return m;
}
/** see-through coloured liquid; opacity 0..1 (milky = 1) */
export const liquidMat = (color, opacity = 0.55) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity, depthWrite: false });
/** a round vessel from its inner profile [[radius, height], ...] bottom to top. Returns { g, glass, fill(level, color?, opacity?) }; level is a height */
export function vessel(profile, { wall = 0.035, liquid = "#cfe8f2", opacity = 0.5, lip = true } = {}) {
  const g = new THREE.Group(), P = profile.map((p) => new THREE.Vector2(p[0], p[1])), top = P[P.length - 1], out = P.map((p, i) => new THREE.Vector2(p.x + wall, i ? p.y : p.y - wall)).reverse();
  const G = mesh(new THREE.LatheGeometry([new THREE.Vector2(0.0001, P[0].y), ...P, ...out, new THREE.Vector2(0.0001, P[0].y - wall)], 72), glass(), g); G.castShadow = false; G.renderOrder = 6;
  if (lip) { const r = mesh(new THREE.TorusGeometry(top.x + wall / 2, wall * 0.75, 12, 72), glass("#eefaff", 1.6), g, 0, top.y, 0); r.rotation.x = Math.PI / 2; r.castShadow = false; r.renderOrder = 6; }
  const rad = (y) => { for (let i = 1; i < P.length; i++) if (y <= P[i].y) return lerp(P[i - 1].x, P[i].x, clamp((y - P[i - 1].y) / Math.max(1e-6, P[i].y - P[i - 1].y))); return top.x; };
  const mat = liquidMat(liquid, opacity), L = mesh(new THREE.BufferGeometry(), mat, g); L.renderOrder = 3; L.castShadow = false; let last = null;
  return { g, glass: G, liquid: L, radius: rad, fill(level, color, op) {
    L.visible = level > P[0].y + 0.002; if (color) mat.color.set(color); if (op != null) { mat.opacity = op; }
    if (!L.visible || last === level) return; last = level; const pts = [new THREE.Vector2(0.0001, P[0].y + 0.004)];
    P.forEach((p) => { if (p.y < level) pts.push(new THREE.Vector2(p.x * 0.985, p.y + 0.004)); }); const r = rad(level) * 0.985; pts.push(new THREE.Vector2(r, level + 0.02), new THREE.Vector2(r * 0.93, level), new THREE.Vector2(0.0001, level)); L.geometry.dispose(); L.geometry = new THREE.LatheGeometry(pts, 64);
  } };
}
export const testTube = (r = 0.22, h = 2.2, o) => vessel([[0.02, 0], [r * 0.5, r * 0.13], [r * 0.87, r * 0.5], [r, r], [r, h]], o);
export const beaker = (r = 0.7, h = 1.7, o) => vessel([[r * 0.93, 0], [r, 0.07], [r, h]], o);
export const flask = (r = 0.8, h = 2, o) => vessel([[r * 0.95, 0], [r, 0.08], [r * 0.93, h * 0.2], [r * 0.32, h * 0.68], [r * 0.3, h]], o);
/** wooden bench whose top is at y = 0 */
export function bench(w = 16, d = 7, color = "#8a5c3a") {
  const g = new THREE.Group(), n = Math.ceil(d / 0.96), c = new THREE.Color(color);
  for (let k = 0; k < n; k++) mesh(new THREE.BoxGeometry(w, 0.16, 0.94), real("wood", c.clone().multiplyScalar([1, 0.9, 1.08][k % 3])), g, (k % 2) * 0.7, -0.08, (k - (n - 1) / 2) * 0.96); return g;
}

// ------------------------------------------------------------------ the film
/** draws a film into a canvas. els = { caps, fade, ring }. Returns { renderAt, resize, total, starts, dispose } */
export async function mountFilm(canvas, els, film, { hq = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(film.fov || 32, 16 / 9, 0.2, 80);
  const hemi = new THREE.HemisphereLight("#dcecff", "#6a5a50", 0.45); scene.add(hemi);
  const key = new THREE.DirectionalLight("#fff3e2", 2.6); key.position.set(5, 8, 8); key.castShadow = true; key.shadow.mapSize.setScalar(hq ? 4096 : 1536); key.shadow.bias = -0.0003; key.shadow.normalBias = 0.02; key.shadow.radius = 4; Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5, near: 1, far: 25 }); scene.add(key);
  const rim = new THREE.DirectionalLight("#8fd0ff", 2.4); rim.position.set(-6, 4, -6); scene.add(rim); const fill = new THREE.DirectionalLight("#ffd8c4", 0.7); fill.position.set(-6, 1, 7); scene.add(fill);
  const es = new THREE.Scene(); es.background = new THREE.Color("#1a222b"); const panel = (c, i, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
  panel("#fff4e6", 7, 5, 6, 5, 5); panel("#cfe6ff", 4, -7, 3, 2, 4); panel("#ffffff", 3, 0, 9, 0, 6); panel("#ffe0c8", 1.5, 2, -6, 4, 8); const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.03).texture; scene.environmentIntensity = 0.6; pm.dispose();
  scene.background = studio();
  let acc = 0; const starts = film.scenes.map((s) => { const a = acc; acc += s.dur; return a; }), total = acc;
  const S = { THREE, renderer, scene, camera, hemi, key, rim, fill, hq }, frame = await film.build(S), A = new THREE.Vector3(), B = new THREE.Vector3();
  function pose(K, t) {
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const p = K.length > 1 ? seg(t, K[i][0], K[i + 1][0]) : 0, n = K[Math.min(i + 1, K.length - 1)];
    camera.position.copy(A.set(...K[i][1]).lerp(B.set(...n[1]), p)); camera.lookAt(A.set(...K[i][2]).lerp(B.set(...n[2]), p));
  }
  function renderAt(time) {
    time = Math.min(total - 1e-4, Math.max(0, time)); let k = 0; while (k < starts.length - 1 && time >= starts[k + 1]) k++;
    const sc = film.scenes[k], t = time - starts[k], q = sc.quiz;   // quiz: [think from, answer at]
    pose(sc.cam, t); frame(k, t, time); pose(sc.cam, t); renderer.render(scene, camera);
    els.caps.className = "film-caps" + (sc.stack ? " stack" : ""); const vis = sc.caps.filter((c) => (t >= c[0] && t < c[1]) || (!q && !sc.flow && t < c[0])), html = vis.map((c) => "<span class='ln'>" + c[2] + "</span>").join(" ");
    if (els.caps.dataset.h !== html) { els.caps.innerHTML = html; els.caps.dataset.h = html; }
    [...els.caps.children].forEach((el, i) => { const p = seg(t, vis[i][0], vis[i][0] + 0.6); el.style.opacity = p; el.style.transform = "translateY(" + (1 - p) * 0.5 + "em)"; });
    let f = Math.max(k ? 1 - lin(t, 0, 0.4) : 0, k < starts.length - 1 ? lin(t, sc.dur - 0.4, sc.dur) : 0); if (q && sc.cutAtAnswer !== false) f = Math.max(f, 1 - Math.min(1, Math.abs(t - q[1]) / 0.35)); els.fade.style.opacity = f;
    const on = q && t > q[0] && t < q[1]; els.ring.style.opacity = on ? Math.min(1, (t - q[0]) * 3, (q[1] - t) * 3) : 0; if (on) els.ring.querySelector(".arc").style.strokeDashoffset = 100 * lin(t, q[0], q[1]); return k;
  }
  function resize(w, h, dpr) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.setViewOffset(w, h, 0, h * 0.075, w, h); camera.updateProjectionMatrix(); }   // the picture sits above the words
  function dispose() { scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach((m) => m.dispose()); if (o.dispose && o.isInstancedMesh) o.dispose(); }); renderer.dispose(); renderer.forceContextLoss(); }
  /** gets the shaders of every scene ready, side by side, without blocking the page */
  async function prepare(alive) {
    renderer.debug.checkShaderErrors = false; const jobs = []; const draw = renderer.render; renderer.render = (s, c) => { jobs.push(renderer.compileAsync(s, c)); };   // a mirror pass: only get its shaders ready; drawing now would make the page wait for one after the other
    for (let k = 0; k < starts.length; k++) for (const p of [0.3, 0.6, 0.8]) { const t = film.scenes[k].dur * p; pose(film.scenes[k].cam, t); frame(k, t, starts[k] + t); jobs.push(renderer.compileAsync(scene, camera)); }
    renderer.render = draw;
    await Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, 12000))]);
    for (let k = 0; k < starts.length && alive(); k++) for (const p of [0.3, 0.8]) { if (!alive()) return; renderAt(starts[k] + film.scenes[k].dur * p); await new Promise((r) => setTimeout(r)); }
  }
  return { renderAt, resize, prepare, total, starts, dispose, S };
}

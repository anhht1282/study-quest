// Film "Why does the Sun go dark?" - Science 7, topic 6.5 Solar and lunar eclipses (eclipse).
// The Earth, the Moon, the stars and the sky noise made here are also used by tides.js.
import { THREE, V, clamp, lerp, seg, lin, rng, mesh, sphere, cyl, std, real, LOOKS } from "./core.js";

// ------------------------------------------------------------------ noise for the planets
export const SKYNOISE = `
  float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * vn(p); p = p * 2.03 + 1.7; a *= .5; } return s; }
`;
// how much of the Sun can be seen from the point p when a ball (centre c, radius r) is in the way: 1 all, 0 none
const SEEN = `
  uniform vec3 uSun; uniform float uRS;
  float seen(vec3 p, vec3 c, float r) { vec3 s = uSun - p, v = c - p; float ds = length(s), dm = length(v); if (dm > ds || r <= 0.) return 1.;
    float as = asin(min(1., uRS / ds)), am = asin(min(1., r / dm)), sep = acos(clamp(dot(s / ds, v / dm), -1., 1.)), lo = abs(am - as);
    return 1. - (1. - smoothstep(0., 1., (sep - lo) / (as + am - lo))) * min(1., am * am / (as * as)); }
`;
const VERT = `varying vec3 vO, vW, vN; void main() { vO = normalize(position); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;

// ------------------------------------------------------------------ the real coastlines, simplified (longitude, latitude)
const LAND = `-6,36 10,37 11,33 20,31 23,33 32,31 34,28 37,22 39,16 43,12 51,12 48,5 42,-2 39,-7 41,-15 35,-20 35,-24 32,-27 30,-31 26,-34 18,-34 15,-27 12,-18 13,-10 9,-1 9,4 4,6 -4,5 -8,4 -13,8 -17,14 -17,21 -13,28 -9,31|49,-12 50,-16 47,-25 44,-25 43,-21 44,-16
-9,37 -6,36 -2,37 0,39 3,42 7,43 10,44 12,42 16,39 16,38 18,40 14,42 12,45 15,45 19,42 21,38 23,36 24,40 27,41 27,37 31,36 36,36 35,32 34,31 32,30 34,28 39,21 43,13 52,16 59,22 56,26 51,25 48,30 51,30 57,27 61,25 67,25 70,21 73,18 75,12 77,8 80,13 82,17 87,21 91,22 94,18 95,16 98,15 98,8 101,3 104,1 103,5 100,9 100,13 103,11 105,8 109,12 108,16 106,20 110,21 117,23 121,29 120,34 122,37 118,39 121,40 125,39 126,35 129,35 129,41 135,44 140,50 139,54 142,59 155,59 156,52 162,56 163,60 170,60 178,63 180,65 180,69 170,70 160,70 140,73 128,73 113,74 104,78 85,74 73,72 68,68 54,69 44,66 38,64 33,67 41,67 30,70 25,71 15,68 6,62 5,59 8,58 11,59 13,55 16,56 19,60 17,61 21,65 25,65 21,61 28,60 23,59 21,56 19,54 14,54 11,54 10,57 8,56 8,53 4,52 1,50 -4,48 -1,46 -1,43 -9,43
-180,65 -170,66 -175,67 -180,69|-5,50 1,51 1,53 -1,55 -2,57 -5,58 -5,55 -3,53 -5,52|-10,52 -6,52 -6,55 -9,54|-24,65 -22,64 -18,63 -14,65 -16,66 -22,66|130,31 132,33 136,33 140,35 142,39 145,43 142,45 140,42 139,38 136,36 131,34|142,46 143,50 142,54 141,50|120,23 121,25 122,24 121,22|80,9 82,7 80,6|120,18 122,18 122,14 125,11 126,7 122,7 123,10 120,14|95,5 100,1 106,-3 105,-6 101,-3 98,2|105,-6 114,-7 114,-9 106,-8|109,1 113,3 117,7 119,5 117,1 116,-4 111,-3|119,0 125,1 121,0 123,-4 120,-5 119,-3|131,-1 138,-2 146,-6 150,-10 144,-8 138,-8 133,-4
114,-22 122,-18 126,-14 130,-12 136,-12 136,-15 140,-17 142,-11 145,-15 150,-22 153,-28 150,-37 146,-39 140,-38 137,-33 134,-33 131,-31 124,-33 118,-35 115,-34|145,-41 148,-41 147,-43|173,-35 178,-38 175,-41 174,-39|173,-41 174,-42 171,-44 169,-46 167,-46 170,-43
-168,66 -162,64 -165,61 -160,58 -158,56 -164,54 -152,59 -146,60 -137,58 -130,54 -124,48 -124,41 -120,34 -117,32 -112,25 -109,23 -112,28 -114,31 -112,30 -106,23 -105,20 -96,15 -92,14 -87,12 -84,9 -80,7 -77,8 -82,9 -83,15 -88,16 -87,21 -90,21 -91,18 -95,18 -98,22 -97,27 -90,29 -84,30 -82,27 -80,25 -81,31 -76,35 -74,40 -70,42 -66,44 -61,46 -65,49 -60,50 -56,52 -62,57 -65,60 -70,61 -78,62 -77,57 -80,52 -82,55 -93,58 -94,62 -87,65 -82,69 -95,71 -108,68 -125,70 -141,70 -156,71 -166,68
-62,66 -72,64 -78,70 -88,73 -78,74 -68,70|-105,69 -117,70 -115,73 -105,73|-90,77 -78,76 -62,82 -85,82 -95,80|-59,47 -53,47 -56,51|-85,22 -80,23 -74,20 -78,20|-74,19 -69,19 -71,18|-45,60 -42,64 -22,70 -18,76 -20,81 -35,83 -60,82 -70,77 -55,71 -53,66
-77,8 -72,12 -62,10 -57,6 -51,4 -50,0 -44,-2 -35,-6 -35,-9 -39,-14 -41,-22 -48,-26 -50,-30 -54,-34 -58,-34 -57,-38 -62,-39 -65,-43 -67,-47 -69,-51 -66,-55 -72,-53 -75,-48 -73,-40 -71,-30 -70,-18 -76,-14 -81,-6 -80,-2 -77,3
-180,-78 -150,-77 -130,-74 -100,-73 -75,-72 -60,-63 -60,-73 -50,-78 -30,-77 -10,-71 30,-69 60,-67 90,-66 130,-66 150,-68 170,-72 165,-78 180,-78 180,-90 -180,-90`;
const SEAS = "28,42 31,41 37,41 41,41 39,44 36,45 33,45 31,46 28,44|49,37 54,37 53,41 51,45 47,44 49,41";
// deserts: lon, lat, half width, half height in degrees
const DRY = [[8, 23, 32, 11], [46, 23, 13, 11], [60, 32, 14, 9], [66, 42, 14, 7], [103, 42, 17, 7], [88, 38, 9, 5], [132, -25, 18, 9], [21, -24, 9, 8], [-110, 33, 10, 9], [-69, -22, 4, 9], [-68, -44, 5, 8], [72, 27, 6, 5]];
const WET = [[-61, -4, 15, 11], [22, 1, 13, 8], [110, 2, 22, 11], [100, 20, 14, 10], [-85, 14, 9, 7], [140, -5, 12, 6], [-80, 38, 13, 9], [128, 32, 14, 9]];
function earthMap() { // red: land, green: dry, blue: wet
  const c = document.createElement("canvas"); c.width = 1536; c.height = 768; const g = c.getContext("2d"), X = (l) => (l + 180) / 360 * 1536, Y = (l) => (90 - l) / 180 * 768;
  const draw = (txt, col) => { g.fillStyle = col; txt.split(/[|\n]/).forEach((p) => { g.beginPath(); p.trim().split(" ").forEach((q) => { const [a, b] = q.split(","); g.lineTo(X(+a), Y(+b)); }); g.closePath(); g.fill(); }); };
  g.fillStyle = "#000"; g.fillRect(0, 0, 1536, 768); g.filter = "blur(5px)"; draw(LAND, "#f00"); draw(SEAS, "#000"); g.filter = "none"; g.globalCompositeOperation = "lighter";
  const blob = (l, col) => l.forEach(([a, b, w, h]) => { g.save(); g.translate(X(a), Y(b)); g.scale(w / 360 * 1536 * 1.35, h / 180 * 768 * 1.35); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, col); r.addColorStop(0.5, col); r.addColorStop(1, "#000"); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); });
  blob(DRY, "#0f0"); blob(WET, "#00f"); return tex(c);
}
const tex = (c) => { const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; return t; };

/** The Earth. u: uSun (position of the Sun), uRS (size of the Sun for shadows), uC, uR (the ball that throws a shadow on it), uT (clouds drift), uCloud 0..1 */
export function makeEarth(r = 1) {
  const u = { uMap: { value: earthMap() }, uSun: { value: V(-30, 0, 0) }, uRS: { value: 1.7 }, uC: { value: V(0, 0, 0) }, uR: { value: 0 }, uT: { value: 0 }, uCloud: { value: 1 }, uAmb: { value: 0.012 }, uSpec: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN; uniform sampler2D uMap; uniform vec3 uC; uniform float uR, uT, uCloud, uAmb, uSpec;` + SKYNOISE + SEEN + `
    float cloud(float n, vec3 o) { float y = abs(o.y);
      return smoothstep(.53, .74, n + .07 * smoothstep(.12, .0, y) + .08 * smoothstep(.5, .75, y) - .09 * smoothstep(.12, .0, abs(y - .4))); }
    void main() { vec3 o = normalize(vO), N = normalize(vN), Vw = normalize(cameraPosition - vW), L = normalize(uSun - vW), lo = normalize(transpose(mat3(modelMatrix)) * L), o2 = normalize(o + lo * .012);
      // all twelve patterns come from ONE call of fbm in a loop: twelve calls take Safari and Windows 12 s to compile
      vec3 qa = o * vec3(2.6, 4.2, 2.6) + vec3(uT * .05, 0., 0.), qb = o2 * vec3(2.6, 4.2, 2.6) + vec3(uT * .05, 0., 0.), wa = vec3(-.5), wb = vec3(-.5); float n = 0., n2 = 0., rel = 0., ca = 0., cb = 0.;
      for (int j = 0; j < 12; j++) { int k = j < 7 ? j - 4 : j - 7; vec3 sh3 = vec3(k == 0 ? 3. : k == 1 ? 11. : 23.), ax = vec3(k == 0, k == 1, k == 2);
        float v = fbm(j == 0 ? o * 9. : j == 1 ? o * 26. + 5. : j == 2 ? o * 20. : j == 3 ? o * 20. + lo * .16 : j < 7 ? qa + sh3 : j < 10 ? qb + sh3 : j == 10 ? qa + wa * 2.3 : qb + wb * 2.3);
        if (j == 0) n = v; else if (j == 1) n2 = v; else if (j == 2) rel += v; else if (j == 3) rel -= v; else if (j < 7) wa += ax * v; else if (j < 10) wb += ax * v; else if (j == 10) ca = v; else cb = v; }
      vec4 t = texture2D(uMap, vec2(atan(-o.z, o.x) / 6.2831853 + .5, asin(o.y) / 3.14159265 + .5));
      float lat = abs(o.y), land = smoothstep(.47, .53, t.r + (n2 - .48) * .55 * smoothstep(0., .25, t.r) * smoothstep(1., .75, t.r)), dry = clamp(t.g * 1.25 + (n - .48) * .9, 0., 1.) * step(.02, t.g), wet = t.b;
      vec3 sea = mix(vec3(.006, .030, .095), vec3(.012, .085, .15), smoothstep(.02, .45, t.r) * .8 + .25 * (n - .4));
      vec3 g = mix(vec3(.105, .135, .045), vec3(.030, .080, .020), clamp(wet + (n - .45) * 1.6, 0., 1.)); g = mix(g, vec3(.045, .075, .035), smoothstep(.68, .80, lat) * .8); g = mix(g, mix(vec3(.46, .30, .15), vec3(.33, .20, .10), n2 * 1.4), smoothstep(.15, .8, dry));
      g *= clamp(1. + 3.2 * rel, .55, 1.6); g = mix(g, vec3(.17, .15, .11), smoothstep(.82, .93, lat + (n - .5) * .15) * .6);
      bool green = o.y > .86 && o.x > 0. && o.x < .5 && o.z > .02 && o.z < .4; float ice = smoothstep(.90, .925, (green || o.y < -.8 ? lat + .07 : lat - .02) + (n2 - .5) * .05); vec3 white = vec3(.78, .84, .90) * (.85 + .3 * rel * 3.);
      vec3 col = mix(mix(sea, g, land), white, max(ice * land, smoothstep(.955, .975, lat + (n2 - .5) * .04)));
      float cl = cloud(ca, o) * uCloud, sh = cloud(cb, o2) * uCloud; col *= 1. - .45 * sh * (1. - cl);
      float nl = dot(N, L), day = smoothstep(-.04, .32, nl) * max(nl, .0) * 1.15 + .05 * smoothstep(-.12, .1, nl), lit = seen(vW, uC, uR);
      float sp = pow(max(0., dot(N, normalize(L + Vw))), 90.) * (1. - land) * (1. - cl) * .55 * uSpec; col = mix(col, vec3(.86, .89, .93), cl * .93);
      float rim = pow(1. - max(0., dot(N, Vw)), 3.2); col = mix(col, vec3(.16, .36, .80), rim * .75); vec3 dusk = mix(vec3(1.25, .55, .28), vec3(1.), smoothstep(-.02, .30, nl));
      gl_FragColor = vec4((col * dusk * 3.1 + vec3(1., .85, .6) * sp * 2.5) * day * mix(.012, 1., lit) + col * uAmb, 1.);` + END + `}` });
  const g = new THREE.Group(), ball = mesh(sphere(r, 96, 64), m, g); ball.castShadow = ball.receiveShadow = false;
  const halo = mesh(sphere(r * 1.12, 64, 48), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN; uniform vec3 uSun; void main() { vec3 c = (modelMatrix * vec4(0., 0., 0., 1.)).xyz, d = normalize(vW - cameraPosition), a = c - cameraPosition; vec3 p = cameraPosition + d * dot(a, d) - c; float b = length(p) / ${r.toFixed(3)}, k = dot(normalize(p), normalize(uSun - c));
    gl_FragColor = vec4(vec3(.22, .48, 1.) * exp(-(b - 1.) / .022) * smoothstep(1.11, 1.06, b) * smoothstep(-.25, .5, k) * .9, 1.);` + END + `}`.replace("modelMatrix", "modelMatrix") }), g); halo.castShadow = halo.receiveShadow = false;
  halo.material.vertexShader = VERT; halo.material.fragmentShader = "uniform mat4 modelMatrix;\n" + halo.material.fragmentShader; m.fragmentShader = "uniform mat4 modelMatrix;\n" + m.fragmentShader;
  return { g, ball, halo, u, lon(deg) { ball.rotation.y = -deg * Math.PI / 180; } };   // lon(d): longitude d looks to +x
}

const MARIA = [[-16, 33, 17], [18, 28, 10], [31, 8, 12], [59, 17, 6], [51, -8, 9], [35, -15, 5], [-17, -21, 10], [-39, -24, 6], [-57, 18, 15], [-48, 2, 13], [-30, -10, 10], [4, 13, 5], [-30, 55, 7], [-10, 57, 6], [10, 56, 6], [28, 55, 5]];
/** The Moon; its near side looks to +x. u as for the Earth */
export function makeMoon(r = 1) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256; const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, 512, 256); g.filter = "blur(4px)"; g.fillStyle = "#f00"; MARIA.forEach(([a, b, s]) => { g.beginPath(); g.ellipse((a + 180) / 360 * 512, (90 - b) / 180 * 256, s * 1.42 / Math.cos(b / 57.3), s * 1.42, 0, 0, 7); g.fill(); }); g.filter = "none";
  const u = { uMap: { value: tex(c) }, uSun: { value: V(-30, 0, 0) }, uRS: { value: 1.7 }, uC: { value: V(0, 0, 0) }, uR: { value: 0 }, uAmb: { value: 0.02 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN; uniform sampler2D uMap; uniform vec3 uC; uniform float uR, uAmb;` + SKYNOISE + SEEN + `
    float pits(vec3 x) { vec3 i = floor(x), f = fract(x); float h = 0.; for (int X = -1; X <= 1; X++) for (int Y = -1; Y <= 1; Y++) for (int Z = -1; Z <= 1; Z++) { vec3 g = vec3(X, Y, Z), c = i + g; float k = h3(c + 5.1); vec3 o = vec3(h3(c), h3(c + 7.7), h3(c + 3.3)); float d = length(g + o - f) / (.16 + .34 * k * k); h += k * (-.8 * smoothstep(.95, .25, d) + .38 * exp(-pow((d - 1.) * 4.5, 2.))); } return h; }
    void main() { vec3 o = normalize(vO), N = normalize(vN), L = normalize(uSun - vW); float n = fbm(o * 5.), n2 = fbm(o * 21.);
      float sea = smoothstep(.30, .72, texture2D(uMap, vec2(atan(-o.z, o.x) / 6.2831853 + .5, asin(o.y) / 3.14159265 + .5)).r + (n - .48) * .8);
      float h = (pits(o * 4.3) * .040 + pits(o * 10.7 + 3.) * .017 + pits(o * 24. + 9.) * .0075) * (1. - .72 * sea) + .012 * n2;
      vec3 ty = normalize(vec3(.718, -.682, .14)); float a = acos(clamp(dot(o, ty), -1., 1.)); vec3 e = normalize(o - ty); float ray = smoothstep(1.1, .05, a) * smoothstep(.52, .8, vn(e * 7. + 2.)) + smoothstep(.10, .05, a);
      vec3 sx = dFdx(vW), sy = dFdy(vW), R1 = cross(sy, N), R2 = cross(N, sx); float det = dot(sx, R1); N = normalize(abs(det) * N - sign(det) * ${r.toFixed(3)} * (dFdx(h) * R1 + dFdy(h) * R2));
      vec3 alb = mix(vec3(.40, .385, .36), vec3(.125, .125, .13), sea * .85) * (.75 + .55 * n) * (.86 + .3 * n2) + ray * .14 * (1. - .5 * sea);
      float nl = max(0., dot(N, L)), lit = seen(vW, uC, uR), day = pow(nl, .72);
      gl_FragColor = vec4(alb * day * 2.6 * lit * vec3(1., .97, .92) + alb * day * vec3(.86, .23, .10) * (1. - lit) * .95 * step(1., uR) + alb * uAmb, 1.);` + END + `}` });
  const o = mesh(sphere(r, 80, 56), m); o.castShadow = o.receiveShadow = false; return { g: o, u };
}
export function makeStars(n = 900, R = 62) {
  const q = rng(5), p = [], c = []; for (let k = 0; k < n; k++) { const z = q() * 2 - 1, a = q() * 6.283, s = Math.sqrt(1 - z * z), b = 0.15 + 0.85 * Math.pow(q(), 5), w = q(); p.push(R * s * Math.cos(a), R * z, R * s * Math.sin(a)); c.push(b * (w > 0.8 ? 1 : 0.85), b * 0.9, b * (w > 0.8 ? 0.75 : 1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }));
}
/** the Sun: a glowing ball with a soft glare */
export function makeSun(r) {
  const g = new THREE.Group(), b = mesh(sphere(r, 64, 48), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN;` + SKYNOISE + `void main() { float m = max(0., dot(normalize(vN), normalize(cameraPosition - vW))), n = fbm(vO * 16.), k = fbm(vO * 3.); float f = fbm(vO * 44.); vec3 c = mix(vec3(1.2, .17, .008), vec3(1.7, .60, .06), pow(m, .7)) * (.62 + .5 * n + .35 * f) * (.75 + .5 * k); gl_FragColor = vec4(c, 1.);` + END + `}` }), g); b.castShadow = false;
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), q = x.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, "rgba(255,214,120,1)"); q.addColorStop(0.36, "rgba(255,170,60,.62)"); q.addColorStop(0.55, "rgba(255,130,40,.2)"); q.addColorStop(1, "rgba(255,110,30,0)"); x.fillStyle = q; x.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: false, opacity: 0.8 })); s.renderOrder = -1; s.scale.setScalar(r * 5.4); g.add(s); return g;
}

// ------------------------------------------------------------------ what a person sees in the sky: uD = how far the Moon is from the middle of the Sun (in Sun radii)
const DISC = `
  vec3 sunMoon(vec2 p, vec2 m, vec3 sky, float cov, float px) { float r = length(p), rm = length(p - m), a = atan(p.y, p.x), tot = smoothstep(.985, 1., cov); vec3 c = sky;
    float st = .55 + .5 * vn(vec3(cos(a) * 2.2, sin(a) * 2.2, 3.)) + .30 * vn(vec3(cos(a) * 7., sin(a) * 7., 1.) + r * .15); c += vec3(.92, .95, 1.) * tot * (1.7 * exp(-(r - 1.) * 3.4) + .40 * st * st * exp(-(r - 1.) * .95)) * step(1., r);
    float g = (1. - tot) * (1. - .75 * cov); c += vec3(1., .80, .48) * g * (.9 * exp(-max(0., r - 1.) * 1.5) + .16 / (1. + r * r * .25));
    vec3 c0 = c; c = mix(c, vec3(3.4, 2.75, 1.55) * (.72 + .28 * sqrt(max(0., 1. - r * r))), smoothstep(1. + px, 1. - px, r)); vec3 moon = mix(mix(c0, sky + vec3(.10, .09, .07) * g, smoothstep(1. + px, 1. - px, r)), vec3(.004, .005, .008), smoothstep(.55, 1., cov)); return mix(c, moon, smoothstep(1.035 + px, 1.035 - px, rm)); }
`;
const cover = (d) => clamp(1 - (Math.max(0, d - 0.035)) / 2.0);   // part of the Sun's width that is hidden

const S3 = V(-12.5, 0, 0), RS = 1.7, RM = 0.5, RE = 1.6, ORB = 3.7;
LOOKS.eclipse_sand = `float n = fbm(q * 1.3), r = sin(q.z * 9. + 5. * fbm(q * .9) + q.x * 1.4), f = vn(q * 70.); hgt = .010 * r * smoothstep(.3, .6, n) + .05 * n + .0035 * f; tint = mix(vec3(.80, .76, .70), vec3(1.08, 1.05, 1.), n * 1.3) * (.86 + .24 * f);`;
LOOKS.eclipse_cloth = `float w = vn(q * 90.); hgt = .0015 * w; float a = atan(q.z, q.x), s = step(0., sin(a * 6.)); tint = mix(vec3(.62, .045, .035), vec3(1., .95, .86), s) * (.92 + .1 * w);`;
LOOKS.eclipse_canvas = `float w = vn(q * 80.); hgt = .0015 * w; tint = mix(vec3(.05, .19, .42), vec3(1., .95, .86), step(0., sin(q.x * 26.))) * (.9 + .12 * w);`;

export default {
  id: "eclipse", title: { en: "Why does the Sun go dark?", vi: "Vì sao Mặt Trời bỗng tối đi?" },
  scenes: [
    { name: "Question", dur: 9, en: "In daytime, the Sun goes dark. Never look straight at the Sun, even during an eclipse.", vi: "Giữa ban ngày, Mặt Trời tối dần rồi biến mất. Vì sao? Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi có nhật thực.", caps: [[0.8, 9, "Why does the <b>Sun</b> go dark in the daytime?"]],
      cam: [[0, [0.5, 1.8, 11.2], [0.9, 3.3, -8]], [1.6, [0.4, 1.8, 10.4], [0.8, 3.4, -8]], [7.0, [0, 5.6, -21], [0, 12.0, -50]], [9, [0, 5.8, -22], [0, 12.0, -50]]] },
    { name: "Solar eclipse", dur: 13, stack: true, en: "The Moon is made of rock, so light cannot pass through it. Sizes and distances in this film are not to scale.", vi: "Mặt Trăng bằng đá, không cho ánh sáng đi qua. Kích thước và khoảng cách trong phim không theo tỉ lệ thật.", caps: [[7.2, 13, "It blocks sunlight: a <b class='hi'>solar eclipse</b>."], [0.8, 6.8, "The <b>Moon</b> comes between the Sun and the Earth."]],
      cam: [[0, [-2.0, 6.4, 13.2], [-5.2, -0.4, 0]], [5.8, [-1.0, 5.6, 11.6], [-4.4, -0.3, 0]], [9.8, [-6.3, 3.2, 6.6], [-1.7, -0.25, 0]], [13, [-6.9, 2.7, 5.9], [-1.4, -0.2, 0]]] },
    { name: "Total and partial", dur: 12, stack: true, en: "In the middle, the Sun is completely covered. Further out, only part is covered. We hide the Moon to show its shadow.", vi: "Ở giữa bóng, Mặt Trời bị che hết: nhật thực toàn phần. Xa giữa bóng, Mặt Trời chỉ bị che một phần. (Mặt Trăng được ẩn đi để thấy rõ bóng.)", caps: [[0.8, 12, "Middle of the shadow: <b>total</b> eclipse."], [6.2, 12, "Further out: <b class='hi'>partial</b> eclipse."]],
      cam: [[0, [-7.6, 1.6, 2.6], [0, -0.2, 0]], [2.6, [-8.7, 0.7, 0.4], [0, -0.22, 0]], [12, [-8.5, 0.6, -0.2], [0, -0.22, 0]]] },
    { name: "Lunar eclipse", dur: 13, stack: true, en: "The Moon turns dark and red. Its orbit is slightly tilted, so an eclipse does not happen every month.", vi: "Trái Đất che ánh sáng Mặt Trời nên Mặt Trăng tối và đỏ đi. Quỹ đạo Mặt Trăng hơi nghiêng nên không phải tháng nào cũng có thực.", caps: [[6.4, 13, "Moon in the Earth's shadow: a <b class='lo'>lunar eclipse</b>."], [0.8, 6.0, "The <b>Earth</b> comes between the Sun and the Moon."]],
      cam: [[0, [0.6, 6.6, 12.6], [-3.4, -0.4, 0]], [4.8, [3.4, 3.6, 8.6], [0.9, -0.3, 0]], [8.0, [1.5, 1.0, 3.7], [3.2, -0.14, 0.2]], [13, [1.9, 0.8, 3.0], [3.5, -0.10, 0]]] },
    { name: "Everyday shadow", dur: 10, en: "A sunshade works like the Moon. It blocks the light rays, so there is a shadow behind it.", vi: "Dù che nắng cũng làm như Mặt Trăng: vật không trong suốt chặn tia sáng, phía sau vật có bóng tối.", caps: [[0.8, 10, "<b>Opaque</b> objects block light. That makes a <b>shadow</b>."]],
      cam: [[0, [-1.7, 3.05, 8.7], [0.8, 1.15, 0.6]], [10, [0.3, 3.3, 8.3], [1.0, 1.05, 0.6]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "The Moon moves behind the Earth, in line with the Sun. Is this eclipse solar or lunar?", ans: "Lunar! The Moon is in the Earth’s shadow.", vi: "Mặt Trăng đi vào phía sau Trái Đất, thẳng hàng với Mặt Trời: nhật thực hay nguyệt thực?", caps: [[0.6, 10, "The Moon moves behind the Earth."], [2.6, 10, "<b>Solar</b> or <b>lunar</b> eclipse?"], [10.5, 14, "<b class='big'>Lunar!</b>"]],
      cam: [[0, [-0.6, 5.6, 13.6], [-3.6, -0.5, 0]], [9.8, [-0.2, 5.2, 13.0], [-3.4, -0.5, 0]], [12.6, [1.8, 0.9, 3.6], [3.4, -0.14, 0.1]], [14, [1.8, 0.9, 3.6], [3.4, -0.14, 0.1]]] }
  ],
  async build(S) {
    const { scene } = S; scene.background = new THREE.Color("#010207");
    // ---- space
    const sp = new THREE.Group(); scene.add(sp); sp.add(makeStars(S.hq ? 1100 : 500)); const sun = makeSun(3.2); sun.position.copy(S3); sp.add(sun);
    const E = makeEarth(RE), M = makeMoon(RM); sp.add(E.g, M.g); E.g.rotation.z = 0.32; E.g.rotation.x = 0.1;
    for (const o of [E, M]) { o.u.uSun.value.copy(S3); o.u.uRS.value = RS; } E.u.uR.value = RM; M.u.uR.value = RE; E.u.uC.value = M.g.position;
    // sunlight made visible on the flat plane through the three bodies: dark where the Moon or the Earth blocks it
    const sheet = mesh(new THREE.PlaneGeometry(26, 13), new THREE.ShaderMaterial({ uniforms: { uSun: { value: S3 }, uRS: { value: RS }, uM: { value: M.g.position }, uK: { value: 1 } }, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: VERT, fragmentShader: `varying vec3 vW; uniform vec3 uM; uniform float uK;` + SKYNOISE + SEEN + `void main() { vec3 d = vW - uSun; float r = length(d), a = atan(d.z, d.x), s = .78 + .44 * vn(vec3(a * 46., 0., 1.)); float e = smoothstep(6.4, 3.2, abs(vW.z)) * smoothstep(7.6, 4.0, vW.x) * smoothstep(2.6, 4.2, r);
      gl_FragColor = vec4(vec3(1., .66, .26) * uK * s * e * (.10 + 1.0 / r) * min(seen(vW, uM, ${RM}), seen(vW, vec3(0.), ${RE})), 1.);` + END + `}` }), sp, -5.4, 0, 0); sheet.rotation.x = -Math.PI / 2; sheet.castShadow = sheet.receiveShadow = false; sheet.renderOrder = -2;   // drawn first (not 'transparent'), so the planets always cover it
   
    const pts = []; for (let k = 0; k <= 160; k++) { const a = k / 160 * 6.2832; pts.push(V(ORB * Math.cos(a), 0, ORB * Math.sin(a))); }
    const orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#7f9cc4", transparent: true, opacity: 0.55 })); sp.add(orbit);
    // two round pictures: the Sun as people see it from the middle of the shadow and from further out
    const view = (d) => { const g = new THREE.Group(), m = new THREE.ShaderMaterial({ uniforms: { uM: { value: V(d * 0.78, d * 0.62, 0) }, uCov: { value: cover(d) } }, vertexShader: "varying vec2 vU; void main() { vU = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec2 vU; uniform vec3 uM; uniform float uCov;" + SKYNOISE + DISC + `void main() { gl_FragColor = vec4(sunMoon(vU * 2.5, uM.xy, mix(vec3(.10, .24, .52), vec3(.010, .016, .045), smoothstep(.5, 1., uCov)), uCov, .02), 1.);` + END + `}` });
      const a = mesh(new THREE.CircleGeometry(1, 72), m, g), b = mesh(new THREE.TorusGeometry(1.01, 0.028, 12, 96), std("#dfe8f2", { emissive: "#dfe8f2", emissiveIntensity: 0.5 }), g); a.castShadow = b.castShadow = false; sp.add(g); return g; };
    const vT = view(0), vP = view(0.95), lineM = new THREE.MeshBasicMaterial({ color: "#dfe8f2" }), link = () => { const o = mesh(cyl(0.012, 0.012, 1, 8), lineM, sp); o.castShadow = false; return o; }, lT = link(), lP = link(), dT = mesh(sphere(0.035, 12, 8), lineM, sp), dP = mesh(sphere(0.035, 12, 8), lineM, sp);
    const join = (o, a, b, p) => { const e = a.clone().lerp(b, Math.max(p, 0.001)); o.position.copy(a).lerp(e, 0.5); o.scale.y = a.distanceTo(e); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
    // ---- beach
    const be = new THREE.Group(); scene.add(be); const sandG = new THREE.PlaneGeometry(44, 22, 160, 90); sandG.rotateX(-Math.PI / 2); { const p = sandG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.10 * Math.sin(x * 0.7 + z * 0.4) * Math.cos(z * 0.8 - x * 0.23) + 0.05 * Math.sin(x * 1.9 + 1) * Math.sin(z * 1.6) - 0.055 * Math.max(0, -1 - z)); } sandG.computeVertexNormals(); }
    const sand = mesh(sandG, real("eclipse_sand", "#d8bd8c", { roughness: 0.95 }), be, 0, 0, 5); sand.castShadow = false;
    const skyU = { uM: { value: V(0, 0, 0) }, uCov: { value: 0 }, uT: { value: 0 }, uHigh: { value: 0 } };
    const SKY = `uniform vec3 uM; uniform float uCov, uT, uHigh;` + SKYNOISE + DISC + `
      vec3 skyAt(vec2 w) { float dk = smoothstep(.45, 1., uCov), h = clamp(w.y / 32., 0., 1.); vec3 s = mix(vec3(.42, .60, .80), vec3(.07, .22, .58), pow(h, .6)), n = mix(vec3(.62, .27, .09), vec3(.022, .032, .085), smoothstep(0., .30, h)); s = mix(s * (1. - .55 * uCov), n, dk);
        float c = smoothstep(.50, .78, fbm(vec3(w.x * .055, w.y * .16, uT * .02 + 4.))) * smoothstep(.0, .12, h) * smoothstep(1., .35, h); return mix(s, mix(vec3(.95), vec3(.10, .07, .08), dk), c * .55); }`;
    const flat = "varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";
    const sky = mesh(new THREE.PlaneGeometry(300, 62), new THREE.ShaderMaterial({ uniforms: skyU, depthWrite: false, vertexShader: flat, fragmentShader: "varying vec3 vW;" + SKY + `void main() { vec3 s = skyAt(vW.xy); gl_FragColor = vec4(uHigh > .5 ? s : sunMoon((vW.xy - vec2(0., 13.)) / 2.1, uM.xy, s, uCov, .02), 1.);` + END + `}` }), be, 0, 28, -50); sky.castShadow = sky.receiveShadow = false; sky.renderOrder = -1;
    const sea = mesh(new THREE.PlaneGeometry(300, 50), new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: flat, fragmentShader: "varying vec3 vW;" + SKY + `void main() { vec3 v = vW - cameraPosition; float D = length(v); v /= D; vec3 q = vec3(vW.x * .9, vW.z * 1.9 + uT * .9, uT * .35); float e = 1. / (1. + D * .035); vec2 g = vec2(vn(q) - .5 + .5 * (vn(q * 2.7) - .5) + .3 * (vn(q * 7.1) - .5), vn(q + 9.) - .5 + .5 * (vn(q * 2.7 + 5.) - .5) + .3 * (vn(q * 7.1 + 5.) - .5)); vec3 n = normalize(vec3(g.x * .5 * e, 1., g.y * .7 * e)), r = reflect(v, n); r.y = abs(r.y);
      float f = .03 + .97 * pow(1. - max(0., dot(-v, n)), 5.), k = (-50. - vW.z) / min(-.02, r.z); vec2 w = vec2(vW.x + r.x * k, r.y * k); vec3 c = mix(vec3(.012, .10, .13) * (1. - .85 * smoothstep(.4, 1., uCov)), skyAt(w), min(1., f + .06)); float s = length((w - vec2(0., 13.)) * vec2(.8, .33)) / 2.1; c += vec3(1., .82, .5) * (1. - uHigh) * (1. - .97 * uCov) * 1.5 * exp(-s * s * .6);
      float sh = vW.z + .35 * sin(vW.x * .5 + 1.) + .2 * sin(vW.x * 1.3) + .3 * sin(uT * .8), foam = smoothstep(-2.5, -1.2, sh) * smoothstep(.42, .60, vn(vec3(vW.x * 2., vW.z * 3., uT * .5)) + .25 * smoothstep(-2.0, -1.3, sh)); c = mix(c, vec3(.75) * (1. - .85 * smoothstep(.4, 1., uCov)), foam * .85); gl_FragColor = vec4(c, 1.);` + END + `}` }), be, 0, -0.085, -25); sea.rotation.x = -Math.PI / 2; sea.castShadow = sea.receiveShadow = false;
    const par = new THREE.Group(); be.add(par); par.position.set(0.9, 0, 1.2); par.rotation.z = -0.10; const pole = real("wood", "#c79a63"); mesh(cyl(0.035, 0.04, 2.9, 20), pole, par, 0, 1.35, 0);
    { const nR = 26, nA = 192, p = [], id = []; for (let i = 0; i <= nR; i++) for (let j = 0; j <= nA; j++) { const u = i / nR, a = j / nA * 6.28319, rib = Math.abs(Math.cos(a * 3)), r = 1.72 * Math.sin(u * 1.12) / Math.sin(1.12) * (1 - 0.055 * u * u * (1 - rib)), y = 2.86 - 0.86 * (1 - Math.cos(u * 1.12)) / (1 - Math.cos(1.12)) - 0.07 * u * u * (1 - rib) - (u > 0.985 ? 0.10 + 0.025 * Math.cos(a * 24) : 0); p.push(r * Math.cos(a), y, r * Math.sin(a)); }
      for (let i = 0; i < nR; i++) for (let j = 0; j < nA; j++) { const q = i * (nA + 1) + j; id.push(q, q + 1, q + nA + 2, q, q + nA + 2, q + nA + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(id); g.computeVertexNormals(); mesh(g, real("eclipse_cloth", "#ffffff", { side: THREE.DoubleSide, roughness: 0.8 }), par); mesh(sphere(0.055, 16, 12), pole, par, 0, 2.9, 0); }
    const ch = new THREE.Group(); be.add(ch); ch.position.set(0.35, 0.05, 2.0); ch.rotation.y = 0.5; const bar = (a, b, r = 0.026) => { const o = mesh(cyl(r, r, a.distanceTo(b), 14), pole, ch); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
    for (const s of [-0.36, 0.36]) { bar(V(s, 0, 0.62), V(s, 1.06, -0.62)); bar(V(s * 0.9, 0, -0.55), V(s * 0.9, 0.60, 0.50)); bar(V(s * 0.9, 0.0, -0.62), V(s * 0.9, 0.62, -0.10)); } bar(V(-0.4, 1.06, -0.62), V(0.4, 1.06, -0.62)); bar(V(-0.38, 0.60, 0.50), V(0.38, 0.60, 0.50)); bar(V(-0.38, 0, 0.62), V(0.38, 0, 0.62)); bar(V(-0.34, 0, -0.6), V(0.34, 0, -0.6));
    { const c = new THREE.CatmullRomCurve3([V(0, 1.075, -0.64), V(0, 0.72, -0.36), V(0, 0.36, -0.02), V(0, 0.36, 0.28), V(0, 0.615, 0.52)]), g = new THREE.PlaneGeometry(0.64, 1, 20, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = c.getPoint(clamp(0.5 - p.getY(i))); p.setXYZ(i, p.getX(i), q.y - 0.03 * (1 - Math.pow(p.getX(i) / 0.32, 2)), q.z); } g.computeVertexNormals(); mesh(g, real("eclipse_canvas", "#ffffff", { side: THREE.DoubleSide, roughness: 0.85 }), ch); }
    const key0 = S.key.position.clone();

    return function frame(k, t, time) {
      const beach = k === 0 || k === 4, dx = k ? 0 : 2.3; par.position.x = 0.9 + dx; ch.position.x = 0.35 + dx; be.visible = beach; sp.visible = !beach; S.key.position.copy(key0); S.key.color.set("#fff3e2"); S.rim.intensity = beach ? 0.6 : 1; S.fill.intensity = 0.4; scene.environmentIntensity = 0.5; sheet.visible = orbit.visible = true; vT.visible = vP.visible = lT.visible = lP.visible = dT.visible = dP.visible = false;
      if (beach) {
        const d = k ? 9 : lerp(2.25, 0, seg(t, 0.6, 7.0)), c = k ? 0 : cover(d), dk = clamp((c - 0.45) / 0.55); skyU.uM.value.set(d * 0.9, d * 0.42, 0); skyU.uCov.value = c; skyU.uT.value = time; skyU.uHigh.value = k ? 1 : 0;
        if (k) { S.key.position.set(lerp(-5.5, -4.0, t / 10), 9, 3.2); S.key.intensity = 4.2; S.hemi.intensity = 0.75; } else { S.key.position.set(0, 7, -12); S.key.intensity = 3.4 * (1 - c * 0.985); S.hemi.intensity = lerp(1.0, 0.10, dk); S.rim.intensity = 0.4 * (1 - dk); S.fill.intensity = lerp(0.6, 0.04, dk); scene.environmentIntensity = lerp(0.5, 0.05, dk); } return;
      }
      S.key.intensity = 0.5; S.hemi.intensity = 0.3; E.lon(200 + time * 1.4); E.u.uT.value = time; sheet.material.uniforms.uK.value = k === 2 ? 0.25 : 1;
      const a = k === 1 ? Math.PI * lerp(1.36, 1, seg(t, 1.0, 6.4)) : k === 2 ? Math.PI : k === 3 ? lerp(-1.3, -0.68, seg(t, 0.6, 5.0)) + 0.68 * seg(t, 6.0, 11.6) : lerp(-1.5, -0.80, lin(t, 0, 10)) + 0.80 * seg(t, 10, 13.2);
      M.g.position.set(ORB * Math.cos(a), 0, ORB * Math.sin(a));
      M.g.rotation.y = Math.PI - Math.atan2(M.g.position.z, M.g.position.x);   // the same side of the Moon always looks at the Earth
      if (k === 2) { orbit.visible = false; const A = V(-RE, 0, 0.02), B = V(-RE * 0.86, RE * 0.42, 0.44), pT = V(-2.2, 0.02, -1.9), pP = V(-2.2, 0.12, 1.86), a1 = seg(t, 1.6, 3.0), a2 = seg(t, 6.2, 7.6); M.g.position.x = -ORB; M.g.visible = false;
        [[vT, lT, dT, A, pT, a1], [vP, lP, dP, B, pP, a2]].forEach(([v, l, d, p, c, q]) => { v.visible = l.visible = d.visible = q > 0.01; v.position.copy(c); v.rotation.y = -Math.PI / 2; v.scale.setScalar(0.66 * Math.max(0.01, q)); d.position.copy(p); join(l, p, c.clone().lerp(p, 0.68 / c.distanceTo(p)), q); }); } else M.g.visible = true;
    };
  }
};

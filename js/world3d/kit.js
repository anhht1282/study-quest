// 🗺️ Building blocks of the 3D map: low-poly shapes made in code (no model files, no image textures).
// Anything that moves carries userData.tick(t, dt); the engine collects those when the object is added.
import { THREE } from "./engine.js";

const mats = new Map();
/** shared flat-shaded material of a colour; o: { glow, opacity, key } */
export function mat(color, o) {
  const k = color + "|" + (o ? (o.glow ? "g" : "") + (o.opacity || "") + (o.key || "") : "");
  if (mats.has(k)) return mats.get(k);
  let m;
  if (o && o.glow) m = new THREE.MeshBasicMaterial({ color: color });
  else m = new THREE.MeshLambertMaterial({ color: color, flatShading: true });
  if (o && o.opacity) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  mats.set(k, m);
  return m;
}
/** materials are disposed with the scene, so the cache must be emptied when a scene is thrown away */
export function resetKit() { mats.clear(); }

/** deterministic pseudo-random numbers (decoration only, so every visit looks the same) */
export function rng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function mesh(geo, color, x, y, z, o) {
  const m = new THREE.Mesh(geo, typeof color === "object" ? color : mat(color, o));
  m.position.set(x || 0, y || 0, z || 0);
  return m;
}
export const box = function (w, h, d, color, x, y, z, o) { return mesh(new THREE.BoxGeometry(w, h, d), color, x, y, z, o); };
export const cyl = function (rt, rb, h, color, x, y, z, seg, o) { return mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 8), color, x, y, z, o); };
export const cone = function (r, h, color, x, y, z, seg, o) { return mesh(new THREE.ConeGeometry(r, h, seg || 6), color, x, y, z, o); };
export const ball = function (r, color, x, y, z, o) { return mesh(new THREE.IcosahedronGeometry(r, o && o.smooth ? 2 : 0), color, x, y, z, o); };
export const gem = function (r, color, x, y, z, o) { return mesh(new THREE.OctahedronGeometry(r, 0), color, x, y, z, o); };
export const torus = function (r, tube, color, x, y, z, o) { return mesh(new THREE.TorusGeometry(r, tube, 6, 20), color, x, y, z, o); };
export function group() {
  const g = new THREE.Group();
  for (let i = 0; i < arguments.length; i++) if (arguments[i]) g.add(arguments[i]);
  return g;
}

/** floating island: grassy top, rocky underside */
export function island(radius, top, side, seed) {
  const r = rng(seed || 7);
  const g = new THREE.Group();
  const cap = new THREE.CylinderGeometry(radius, radius * 0.86, 1.2, 14, 1);
  const p = cap.attributes.position;
  for (let i = 0; i < p.count; i++) {                       // uneven coast
    const k = 1 + (r() - 0.5) * 0.12;
    if (Math.abs(p.getY(i)) > 0.1 && Math.hypot(p.getX(i), p.getZ(i)) > 0.1) { p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  }
  cap.computeVertexNormals();
  g.add(mesh(cap, top, 0, -0.6, 0));
  const under = cone(radius * 0.86, radius * 0.9, side, 0, -1.2 - radius * 0.45, 0, 9);
  under.rotation.x = Math.PI;
  g.add(under);
  return g;
}

export function mountain(r, h, color, snow) {
  const g = group(cone(r, h, color, 0, h / 2, 0, 6));
  if (snow) g.add(cone(r * 0.36, h * 0.36, 0xf4f8ff, 0, h * 0.83, 0, 6));
  return g;
}

export function tree(h, leaf, trunk) {
  return group(cyl(h * 0.07, h * 0.1, h * 0.4, trunk || 0x7a5230, 0, h * 0.2, 0, 5),
    cone(h * 0.34, h * 0.55, leaf, 0, h * 0.6, 0, 6), cone(h * 0.24, h * 0.42, leaf, 0, h * 0.9, 0, 6));
}

/** many small trees as two instanced meshes; spots: [{x, z, s}] */
export function trees(spots, leaf, trunk, y) {
  const g = new THREE.Group();
  if (!spots.length) return g;
  const tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.13, 0.6, 5), mat(trunk || 0x7a5230), spots.length);
  const cr = new THREE.InstancedMesh(new THREE.ConeGeometry(0.5, 1.3, 6), mat(leaf), spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  spots.forEach(function (sp, i) {
    const k = sp.s || 1;
    tr.setMatrixAt(i, m.compose(p.set(sp.x, (y || 0) + 0.3 * k, sp.z), q, s.set(k, k, k)));
    cr.setMatrixAt(i, m.compose(p.set(sp.x, (y || 0) + 1.15 * k, sp.z), q, s.set(k, k, k)));
  });
  g.add(tr, cr);
  return g;
}

/** drifting clouds on a ring between rIn and rOut */
export function clouds(n, rIn, rOut, y, seed, color) {
  const r = rng(seed || 3);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), mat(color || 0xffffff, { opacity: 0.92, key: "cloud" }), n * 3);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = rIn + r() * (rOut - rIn), k = 1 + r() * 1.6, yy = y + (r() - 0.5) * 3;
    for (let j = 0; j < 3; j++) {
      const kk = k * (j === 1 ? 1 : 0.7);
      im.setMatrixAt(i * 3 + j, m.compose(p.set(Math.cos(a) * d + (j - 1) * k * 1.1, yy, Math.sin(a) * d + (r() - 0.5) * k * 0.4), q, s.set(kk * 1.3, kk * 0.6, kk)));
    }
  }
  const speed = 0.012 + r() * 0.01;
  im.userData.tick = function (t) { im.rotation.y = t * speed; };
  return im;
}

/** glowing dots that drift and twinkle */
export function fireflies(n, radius, y, color, size, seed) {
  const r = rng(seed || 11);
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radius;
    pos[i * 3] = Math.cos(a) * d; pos[i * 3 + 1] = y + r() * 5; pos[i * 3 + 2] = Math.sin(a) * d;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: color || 0xfff2a8, size: size || 0.28, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(geo, m);
  pts.userData.optional = true;
  pts.userData.tick = function (t) {
    pts.rotation.y = t * 0.03;
    pts.position.y = Math.sin(t * 0.6) * 0.4;
    m.opacity = 0.55 + 0.4 * Math.sin(t * 2.1);
  };
  return pts;
}

/** stepping stones along a smooth path through the points [{x, z}] at height y */
export function path(points, y, color) {
  if (points.length < 2) return new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points.map(function (p) { return new THREE.Vector3(p.x, y, p.z); }));
  const n = Math.max(8, Math.floor(curve.getLength() / 0.95));
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.34, 0.12, 6), mat(color || 0xffe9a8, { glow: true, key: "path" }), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < n; i++) im.setMatrixAt(i, m.compose(curve.getPointAt(i / (n - 1)), q, s));
  return im;
}

/** soft fog bank hiding a landmark that has not been started; userData.clear(animate) blows it away */
export function fogPuff(radius) {
  const g = new THREE.Group();
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, flatShading: true, depthWrite: false });
  const puffs = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(radius * (i ? 0.5 : 0.62), 1), m);
    b.position.set(i ? Math.cos(a) * radius * 0.62 : 0, radius * (i ? 0.3 : 0.7), i ? Math.sin(a) * radius * 0.62 : 0);
    b.scale.y = 0.55;
    puffs.push(b);
    g.add(b);
  }
  let gone = 0, clearing = false;
  g.userData.tick = function (t, dt) {
    g.rotation.y = t * 0.12;
    puffs.forEach(function (b, i) { b.position.y += Math.sin(t * 0.9 + i) * 0.0025; });
    if (clearing && gone < 1) {
      gone = Math.min(1, gone + dt / 1.4);
      m.opacity = 0.5 * (1 - gone);
      g.scale.setScalar(1 + gone * 0.7);
      g.position.y = gone * 2;
      if (gone >= 1) g.visible = false;
    }
  };
  g.userData.clear = function (animate) { if (animate) clearing = true; else g.visible = false; };
  return g;
}

/** tall soft pillar of light marking a place */
export function beam(color, h) {
  const hh = h || 14;
  const m = new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.5, hh, 12, 1, true), m);
  b.position.y = hh / 2;
  b.userData.tick = function (t) { m.opacity = 0.2 + 0.12 * Math.sin(t * 2.4); b.rotation.y = t * 0.5; };
  return b;
}

/** a soft round spot for sparks */
function spark() {
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const x = c.getContext("2d"), l = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  l.addColorStop(0, "#fff"); l.addColorStop(0.4, "rgba(255,255,255,.7)"); l.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = l; x.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
}

/** an emoji (or short text) drawn on a small canvas, always facing the camera */
export function emojiSprite(text, size) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  x.font = "96px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(text, 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.setScalar(size || 1.6);
  return sp;
}

/** the learner's character (SVG markup) as a sprite; the picture arrives a moment later */
export function svgSprite(svg, size) {
  const m = new THREE.SpriteMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const sp = new THREE.Sprite(m);
  sp.scale.setScalar(size || 3);
  const img = new Image();
  img.onload = function () {
    const c = document.createElement("canvas");
    c.width = c.height = 192;
    c.getContext("2d").drawImage(img, 0, 0, 192, 192);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    m.map = tex; m.opacity = 1; m.needsUpdate = true;
  };
  img.onerror = function () { console.warn("MathQuest: character picture could not be drawn on the map"); };
  // Safari needs an explicit size on an SVG used as an image, and the SVG namespace
  let src = String(svg || "");
  const root = (src.match(/<svg[^>]*>/) || [""])[0];
  let attrs = "";
  if (root.indexOf("xmlns") === -1) attrs += ' xmlns="http://www.w3.org/2000/svg"';
  if (!/\swidth=/.test(root)) attrs += ' width="192" height="192"';
  src = src.replace("<svg", "<svg" + attrs);
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
  return sp;
}

/** a short burst of bright dots (unlock, level-up); removes itself */
export function burst(engine, at, color, n) {
  const count = n || 40;
  const pos = new Float32Array(count * 3), vel = [];
  for (let i = 0; i < count; i++) {
    const a = i / count * Math.PI * 2, up = 2 + (i % 5);
    vel.push([Math.cos(a) * (1.5 + (i % 3)), up, Math.sin(a) * (1.5 + (i % 3))]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: color || 0xffe27a, size: 0.55, map: spark(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(geo, m);
  pts.position.copy(at);
  pts.frustumCulled = false;
  engine.scene.add(pts);
  let age = 0;
  engine.onTick(function (t, dt) {
    if (age > 1.6) return;
    age += dt;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = vel[i][0] * age; pos[i * 3 + 1] = vel[i][1] * age - 3.2 * age * age; pos[i * 3 + 2] = vel[i][2] * age;
    }
    geo.attributes.position.needsUpdate = true;
    m.opacity = Math.max(0, 1 - age / 1.6);
    if (age > 1.6) { engine.scene.remove(pts); geo.dispose(); m.dispose(); }
  });
}

const SKIES = {
  dawn: { bg: 0xf7c9a8, fog: 0xf3d2bd, sun: 0xffd9a0, amb: 0xffe6d0, ground: 0x8a7a9a, k: 1.0 },
  day: { bg: 0x9fd8f0, fog: 0xc9e9f5, sun: 0xffffff, amb: 0xdff3ff, ground: 0x8aa08a, k: 1.15 },
  dusk: { bg: 0xe79a8a, fog: 0xdca59a, sun: 0xffb37a, amb: 0xffd0c0, ground: 0x6a5a8a, k: 0.95 },
  night: { bg: 0x1a2148, fog: 0x232b58, sun: 0xb9c8ff, amb: 0xa9b4f0, ground: 0x3a3a6a, k: 1.15 }
};
/** sky colour, distance haze, lights and (at night) stars for a time of day */
export function sky(engine, time, far) {
  const s = SKIES[time] || SKIES.day;
  engine.scene.background = new THREE.Color(s.bg);
  engine.scene.fog = new THREE.Fog(s.fog, far * 0.55, far * 1.5);
  engine.scene.add(new THREE.HemisphereLight(s.amb, s.ground, 1.5 * s.k));
  const sun = new THREE.DirectionalLight(s.sun, 1.9 * s.k);
  sun.position.set(30, 50, 20);
  engine.scene.add(sun);
  if (time === "night") {
    const st = fireflies(260, far * 1.2, 30, 0xffffff, 0.5, 99);
    st.userData.tick = null;
    st.userData.optional = false;
    st.material.fog = false;
    st.scale.y = 2.2;
    engine.scene.add(st);
  }
  return s;
}

/** today's visitor crossing the sky and today's weather (cosmetic only) */
export function ambienceFx(engine, amb, radius, whale) {
  const R = radius, wh = whale || { r: radius * 1.25, y: 7 };
  if (amb.visitor === "birds") {
    const flock = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const b = group(cone(0.18, 0.7, 0xffffff, -0.3, 0, 0, 3), cone(0.18, 0.7, 0xffffff, 0.3, 0, 0, 3));
      b.children[0].rotation.z = 1.2; b.children[1].rotation.z = -1.2;
      b.position.set((i - 3) * 1.1, Math.abs(i - 3) * -0.2, Math.abs(i - 3) * 1.2);
      b.userData.tick = function (t) { b.children[0].rotation.z = 1.2 + Math.sin(t * 7 + i) * 0.5; b.children[1].rotation.z = -1.2 - Math.sin(t * 7 + i) * 0.5; };
      flock.add(b);
    }
    flock.userData.tick = function (t) { const a = t * 0.12; flock.position.set(Math.cos(a) * R * 0.8, 12 + Math.sin(t * 0.5), Math.sin(a) * R * 0.8); flock.rotation.y = -a; };
    engine.add(flock);
  } else if (amb.visitor === "whale") {
    const w = group(ball(2.2, 0x6f8fd8, 0, 0, 0), cone(1.1, 2.6, 0x6f8fd8, -3, 0.2, 0, 5), box(0.3, 0.1, 2.4, 0x5a78c0, 0.3, -0.6, 0));
    w.children[0].scale.set(1.9, 0.9, 1);
    w.children[1].rotation.z = Math.PI / 2;
    w.userData.tick = function (t) { const a = -t * 0.05 + 2; w.position.set(Math.cos(a) * wh.r, wh.y + Math.sin(t * 0.7) * 1.2, Math.sin(a) * wh.r); w.rotation.y = -a - Math.PI / 2; w.rotation.z = Math.sin(t * 0.7) * 0.12; };
    engine.add(w);
  } else if (amb.visitor === "balloons") {
    [0xe2674f, 0x7a5cc7, 0xe0a526].forEach(function (c, i) {
      const b = group(ball(1.1, c, 0, 1.4, 0, { smooth: true }), box(0.5, 0.4, 0.5, 0x8a5a2b, 0, -0.3, 0), cyl(0.03, 0.03, 1, 0x333333, 0, 0.4, 0, 4));
      b.userData.tick = function (t) { const a = t * 0.04 + i * 2.1; b.position.set(Math.cos(a) * R * (0.6 + i * 0.2), 10 + i * 2 + Math.sin(t * 0.8 + i) * 0.8, Math.sin(a) * R * (0.6 + i * 0.2)); };
      engine.add(b);
    });
  }
  if (amb.weather === "meteors") {
    for (let i = 0; i < 4; i++) {
      const m = cyl(0.04, 0.0, 5, 0xffffff, 0, 0, 0, 4, { glow: true });
      m.rotation.z = 1.1;
      m.userData.optional = true;
      m.userData.tick = function (t) { const k = ((t * 0.35 + i * 0.27) % 1); m.position.set(R * (1 - k * 2.2), 34 - k * 22, -R * 0.9 + i * 7); m.visible = k < 0.45; };
      engine.add(m);
    }
  } else if (amb.weather === "aurora") {
    engine.add(aurora(R * 1.3, 24));
  } else if (amb.weather === "petals") {
    const p = fireflies(120, R, 2, 0xffb7d5, 0.34, 5);
    p.material.blending = THREE.NormalBlending;
    p.userData.tick = function (t) { p.position.y = 8 - ((t * 0.8) % 10); p.rotation.y = t * 0.05; };
    engine.add(p);
  }
}

/** waving ribbons of coloured light in the sky */
export function aurora(radius, y) {
  const g = new THREE.Group();
  [0x6effc0, 0x7ab8ff, 0xc58bff].forEach(function (c, i) {
    const geo = new THREE.PlaneGeometry(radius * 1.4, 7, 24, 1);
    const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const r = new THREE.Mesh(geo, m);
    r.position.set(0, y + i * 2.5, -radius * 0.5 + i * 4);
    const p = geo.attributes.position, base = Float32Array.from(p.array);
    r.userData.tick = function (t) {
      for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(base[k * 3] * 0.18 + t * 0.6 + i) * 2.5);
      p.needsUpdate = true;
      m.opacity = 0.2 + 0.1 * Math.sin(t * 0.8 + i * 2);
    };
    g.add(r);
  });
  g.userData.optional = true;
  return g;
}

// ---- helpers for the 🧊 concept models (js/world3d/models-*.js) ----
/**
 * short text ("y = 2x + 1", "¾", "H₂O") on a rounded plate, always facing the camera.
 * o: { color: text colour (css), bg: plate colour (css) or null for no plate }. size = height in world units.
 */
export function textSprite(text, size, o) {
  const op = o || {}, s = String(text);
  const c = document.createElement("canvas");
  const w = Math.max(128, Math.min(1024, 64 + s.length * 44));
  c.width = w; c.height = 128;
  const x = c.getContext("2d");
  if (op.bg !== null) {
    x.fillStyle = op.bg || "rgba(255,252,240,0.94)";
    if (x.roundRect) { x.beginPath(); x.roundRect(4, 14, w - 8, 100, 28); x.fill(); } else x.fillRect(4, 14, w - 8, 100);
  }
  x.font = "700 68px 'Segoe UI','Helvetica Neue',Arial,'Apple Color Emoji','Segoe UI Emoji',sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = op.color || "#22304a";
  x.fillText(s, w / 2, 68, w - 28);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  const k = size || 0.6;
  sp.scale.set(k * w / 128, k, 1);
  return sp;
}

/** a straight bar from a = [x, y, z] to b = [x, y, z] (axes, edges, rays, bonds) */
export function bar(a, b, thick, color, o) {
  const va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
  const len = Math.max(0.0001, va.distanceTo(vb));
  const m = mesh(new THREE.CylinderGeometry(thick || 0.04, thick || 0.04, len, 6), color, 0, 0, 0, o);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  return m;
}

/** a bar with a cone head at b */
export function arrow(a, b, thick, color, o) {
  const va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = vb.clone().sub(va).normalize(), th = thick || 0.05;
  const neck = vb.clone().addScaledVector(dir, -th * 5);
  const head = mesh(new THREE.ConeGeometry(th * 2.6, th * 6, 8), color, 0, 0, 0, o);
  head.position.copy(vb).addScaledVector(dir, -th * 3);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return group(bar(a, [neck.x, neck.y, neck.z], th, color, o), head);
}

/** 0 → 1 → hold → 0 helper for looping stories: phase(t, period, start, end) is 0 before start, 1 after end (fractions of the period) */
export function phase(t, period, start, end) {
  const k = (t % period) / period;
  return k <= start ? 0 : k >= end ? 1 : (k - start) / (end - start);
}

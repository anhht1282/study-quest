// 🏘️ The realistic places of the map that every book shares: lanterns, flags, birds, balloons and mist of a unit's level;
// the secrets; the buildings in the middle of a land; the lesson houses, the gate, the book and the board of a unit.
// Everything is made in code. A place is a THREE.Group with userData.tick(t, dt) where it moves and userData.top (height).
import { THREE } from "./engine.js";
import { real, std, mesh, rng } from "../film3d/core.js";
import { stone } from "./things/kit.js";

const TAU = Math.PI * 2;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tube = (r1, r2, h, n = 20) => new THREE.CylinderGeometry(r1, r2, h, n);
const ball = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
const lathe = (p, n = 40) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(q[0], q[1])), n);   // points from the bottom to the top
const WOOD = "#6e4a2c", OAK = "#8a6238", IRON = "#34363c", GOLD = "#e8b13a", PALE = "#e9dfcb", GREY = "#a9a093";

/** joins many shapes into one mesh; part: [geometry, colour, x, y, z, turnY, turnX, turnZ] */
const MADE = { brick: 0.9, tile: 0.8, wood: 0.7, plaster: 0.6, block: 0.5, slate: 0.4 };
export function build(parts, o = {}) {
  const pos = [], nor = [], col = [], c = new THREE.Color();
  for (const [g0, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (rz) g.rotateZ(rz); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(x, y, z);
    const p = g.attributes.position, n = g.attributes.normal, k = typeof color === "string" ? color.indexOf(":") : -1, a = k > 0 ? MADE[color.slice(0, k)] : 1; c.set(k > 0 ? color.slice(k + 1) : color);
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(c.r, c.g, c.b, a); }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
  const m = o.metal ? std("#ffffff", { vertexColors: true, metalness: 0.75, roughness: 0.35 }) : real("mapWall", "#ffffff", { vertexColors: true, roughness: o.rough || 0.85 });
  return mesh(G, m);
}
const moving = (g, tick) => { g.userData.tick = tick; return g; };
const flying = (g) => { g.traverse((m) => { m.castShadow = false; }); return g; };   // shadows are drawn once: nothing that flies may cast one
const picture = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let soft = null;                                        // one soft round spot for mist, smoke and light
const spot = () => soft || (soft = picture(64, 64, (g) => { const l = g.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, "rgba(255,255,255,1)"); l.addColorStop(0.45, "rgba(255,255,255,.45)"); l.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = l; g.fillRect(0, 0, 64, 64); }));
export const puff = (color, opacity, size, add) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot(), color, transparent: true, opacity, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.scale.setScalar(size); return s; };
/** forget the shared picture when a scene is left (its renderer is gone) */
export const reset = () => { soft = null; };

// ================= a unit's level =================
/** four street lanterns round a square */
export function lanterns(r) {
  const g = new THREE.Group(), post = [], glass = [], at = [];
  for (let i = 0; i < 4; i++) {
    const a = TAU * (i + 0.5) / 4, x = Math.cos(a) * r, z = Math.sin(a) * r;
    post.push([tube(0.10, 0.14, 0.22, 10), IRON, x, 0.3, z], [tube(0.035, 0.055, 1.75, 8), IRON, x, 1.2, z], [tube(0.12, 0.05, 0.07, 6), IRON, x, 2.08, z], [tube(0.02, 0.17, 0.14, 6), IRON, x, 2.5, z], [ball(0.03, 8, 6), IRON, x, 2.59, z]);
    glass.push([tube(0.13, 0.095, 0.32, 6), "#ffffff", x, 2.27, z]); at.push(x, 2.27, z);
  }
  g.add(build(post)); const lamp = build(glass); lamp.material = std("#fff0cf", { emissive: "#ffb648", emissiveIntensity: 2.2, roughness: 0.3 }); g.add(lamp);
  const P = new THREE.BufferGeometry(); P.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  g.add(new THREE.Points(P, new THREE.PointsMaterial({ map: spot(), color: "#ffc062", size: 1.5, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })));
  return g;
}

/** two silk lanterns at the front of a lesson's house: how well the lesson is remembered. userData.light(v): brightness 0..1 (0: not lit yet) */
export function silk(v, panes) {
  const g = new THREE.Group(), iron = [], body = [], lit = std("#ffffff", { roughness: 0.55, emissive: "#ff8a2a", emissiveIntensity: 0 }), glow = [], X = 1.22, Y = 1.62, Z = 1.42;
  const COLD = new THREE.Color("#8b8f94"), WARM = new THREE.Color("#e8432c"), DAY = new THREE.Color("#4a5a68"), EVE = new THREE.Color("#ffe2a2");
  [-X, X].forEach((x) => {
    iron.push([box(0.035, 0.035, 0.44), IRON, x, Y + 0.33, Z - 0.2], [tube(0.008, 0.008, 0.14, 6), IRON, x, Y + 0.26, Z], [tube(0.08, 0.08, 0.045, 14), GOLD, x, Y + 0.19, Z], [tube(0.08, 0.08, 0.045, 14), GOLD, x, Y - 0.19, Z], [tube(0.012, 0.03, 0.16, 8), GOLD, x, Y - 0.29, Z]);
    body.push([lathe([[0.06, -0.18], [0.14, -0.14], [0.19, -0.06], [0.2, 0], [0.19, 0.06], [0.14, 0.14], [0.06, 0.18]], 18), "#ffffff", x, Y, Z]);
    const s = puff("#ffb04a", 0, 1.3, true); s.position.set(x, Y, Z + 0.1); g.add(s); glow.push(s);
  });
  g.add(build(iron)); const m = build(body); m.material = lit; m.castShadow = false; g.add(m);
  let now = v, goal = v;
  const show = (k, f) => {
    lit.color.copy(COLD).lerp(WARM, Math.min(1, k * 2.2)); lit.emissiveIntensity = 1.5 * k * f; glow.forEach((s) => { s.material.opacity = 0.75 * k * f; s.scale.setScalar(1.3 + 1.5 * k); });
    if (panes) { panes.color.copy(DAY).lerp(EVE, Math.min(1, k * 1.6)); panes.emissive.set("#ffb347"); panes.emissiveIntensity = 1.4 * k; }
  };
  show(v, 1); g.userData.light = (x) => { goal = x; };
  return moving(g, (t, dt) => { now += (goal - now) * Math.min(1, dt * 1.6); show(now, now > 0.02 && now < 0.35 ? 0.82 + 0.18 * Math.sin(t * 2.1) : 1); });
}

/** a flag on a pole; the cloth waves */
export function flag(color, h = 3) {
  const g = new THREE.Group(); g.add(build([[tube(0.03, 0.045, h, 10), "#d8d3c8", 0, h / 2, 0], [ball(0.07), GOLD, 0, h, 0]]));
  const G = new THREE.PlaneGeometry(1.25, 0.8, 14, 4).translate(0.65, 0, 0), p = G.attributes.position, x0 = Float32Array.from(p.array), cloth = mesh(G, std(color, { side: THREE.DoubleSide, roughness: 0.8 }), g, 0, h - 0.5, 0);
  cloth.castShadow = false;
  return moving(g, (t) => { if (!g.visible) return; for (let i = 0; i < p.count; i++) { const x = x0[i * 3]; p.setXYZ(i, x, x0[i * 3 + 1] - 0.05 * x * x, 0.13 * x * Math.sin(x * 4.6 - t * 4.2)); } p.needsUpdate = true; G.computeVertexNormals(); });
}

/** three sea birds that circle over a place (one mesh) */
export function gulls(h, r = 3.4, seed = 0) {
  const N = 3, G = new THREE.BufferGeometry(), A = new Float32Array(N * 24 * 3), C = new Float32Array(N * 24 * 3); G.setAttribute("position", new THREE.BufferAttribute(A, 3)); G.setAttribute("color", new THREE.BufferAttribute(C, 3)); C.fill(0.95);
  const m = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.frustumCulled = false;
  // one bird along +x: body of two triangles, each wing of an inner and an outer part with a dark tip
  const tick = (t) => {
    if (!m.visible) return; let k = 0;
    for (let b = 0; b < N; b++) {
      const a = t * 0.42 + b * 2.1 + seed, R = r + 0.5 * b, y = h + 0.7 * b + 0.3 * Math.sin(t * 0.7 + b), X = Math.cos(a) * R, Z = Math.sin(a) * R, dx = -Math.sin(a), dz = Math.cos(a), glide = 0.5 + 0.5 * Math.sin(t * 0.5 + b * 1.9), f = Math.sin(t * 7 + b * 2) * (0.1 + 0.55 * glide * glide);
      const put = (fw, up, side, dark) => { A[k * 3] = X + dx * fw - dz * side; A[k * 3 + 1] = y + up; A[k * 3 + 2] = Z + dz * fw + dx * side; C[k * 3] = C[k * 3 + 1] = C[k * 3 + 2] = dark ? 0.12 : 0.93; k++; };
      for (const s of [1, -1]) {
        put(0.38, 0, 0); put(-0.36, 0.02, 0); put(0, 0.02, 0.075 * s);
        put(0.12, 0.03, 0.04 * s); put(-0.12, 0.03, 0.04 * s); put(0.10, 0.06 + f * 0.36, 0.42 * s); put(-0.12, 0.03, 0.04 * s); put(-0.10, 0.05 + f * 0.36, 0.42 * s); put(0.10, 0.06 + f * 0.36, 0.42 * s);
        put(0.10, 0.06 + f * 0.36, 0.42 * s); put(-0.10, 0.05 + f * 0.36, 0.42 * s, 0); put(-0.16, 0.02 + f * 0.62, 0.95 * s, 1);
      }
    }
    G.attributes.position.needsUpdate = G.attributes.color.needsUpdate = true;
  };
  return moving(m, tick);
}

/** a hot-air balloon that hangs over a finished unit */
export function balloon(color, seed = 0) {
  const pts = [[0.24, 0], [0.32, 0.12], [0.62, 0.55], [0.95, 1.05], [1.17, 1.6], [1.2, 2.0], [1.05, 2.45], [0.74, 2.78], [0.36, 2.96], [0.01, 3.0]], G = lathe(new THREE.SplineCurve(pts.map((q) => new THREE.Vector2(...q))).getPoints(26).map((v) => [Math.max(0.001, v.x), v.y]), 48), p = G.attributes.position, c = [], A = new THREE.Color(color), B = new THREE.Color("#fdf6e6"), D = A.clone().multiplyScalar(0.55);
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), r = 1 + 0.03 * Math.abs(Math.sin(a * 8)), w = Math.floor((a / TAU + 1) * 16 + 0.01) % 2, q = y > 1.45 && y < 1.75 ? D : w ? A : B; p.setX(i, p.getX(i) * r); p.setZ(i, p.getZ(i) * r); c.push(q.r, q.g, q.b); }
  G.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); G.computeVertexNormals();
  const g = new THREE.Group(); mesh(G, std("#ffffff", { vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), g);
  const rope = [0, 1, 2, 3].map((i) => { const a = TAU * (i + 0.5) / 4; return [tube(0.008, 0.008, 0.66, 5), "#3b2d20", Math.cos(a) * 0.24, -0.3, Math.sin(a) * 0.24]; });
  g.add(build(rope.concat([[box(0.42, 0.3, 0.42), "#8f6a3c", 0, -0.76, 0], [box(0.47, 0.05, 0.47), "#5e4222", 0, -0.6, 0], [tube(0.05, 0.05, 0.14, 8), GREY, 0, -0.32, 0]])));
  const fire = puff("#ffb14a", 0.8, 0.5, true); fire.position.y = -0.12; g.add(fire);
  const o = new THREE.Group(); o.add(g); flying(o); return moving(o, (t) => { if (!o.visible) return; g.position.set(0.5 * Math.sin(t * 0.23 + seed), 0.35 * Math.sin(t * 0.5 + seed * 2), 0.5 * Math.cos(t * 0.19 + seed)); g.rotation.set(0.03 * Math.sin(t * 0.6), t * 0.05 + seed, 0.03 * Math.cos(t * 0.5)); fire.material.opacity = 0.25 + 0.7 * Math.max(0, Math.sin(t * 0.9 + seed)); });
}

/** low mist over a place that waits to be visited; userData.clear(true) lets it blow away */
export function mist(r, light = 1, seed = 0) {
  const g = new THREE.Group(), R = rng(97 + seed * 13), P = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, d = i ? r * (0.35 + 0.65 * R()) : 0, s = puff(new THREE.Color(light, light, light * 1.02), 0.34, r * (1.1 + 0.6 * R())); s.position.set(Math.cos(a) * d, 0.5 + 1.3 * R(), Math.sin(a) * d); P.push([s, s.position.x, s.position.z]); g.add(s); }
  let away = 0; g.userData.clear = (animate) => { if (animate) away = 0.001; else g.visible = false; };
  return moving(g, (t, dt) => { if (!g.visible) return; if (away) { away += dt / 1.6; if (away >= 1) { g.visible = false; return; } } P.forEach(([s, x, z], i) => { s.position.x = x + 0.35 * Math.sin(t * 0.25 + i) + x * away * 1.6; s.position.z = z + 0.35 * Math.cos(t * 0.21 + i * 2) + z * away * 1.6; s.material.opacity = 0.34 * (1 - away); }); });
}

// ================= the secrets =================
const star5 = (r) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: r * 0.16, bevelEnabled: true, bevelSize: r * 0.06, bevelThickness: r * 0.1, bevelSegments: 2 }).translate(0, 0, -r * 0.08); };
/** a golden star */
export const goldStar = (r) => mesh(star5(r), std("#ffc83d", { metalness: 0.85, roughness: 0.25, emissive: "#8a5a00", emissiveIntensity: 0.5 }));

function chest() {
  const g = new THREE.Group(), W = 1.25, D = 0.8, H = 0.55, P = [], L = [], brown = ["#7a5230", "#6c4728", "#835a36"];
  for (let i = 0; i < 4; i++) { const y = 0.07 + i * (H / 4) + H / 8; P.push([box(W, H / 4 - 0.012, D), brown[i % 3], 0, y, 0]); }
  P.push([box(W - 0.04, H, D - 0.04), "#2b1c10", 0, 0.05 + H / 2, 0]); [-0.5, 0, 0.5].forEach((x) => P.push([box(0.09, H + 0.03, D + 0.05), IRON, x, 0.07 + H / 2, 0])); [-1, 1].forEach((s) => P.push([box(0.12, 0.09, 0.12), IRON, s * 0.56, 0.045, 0.34], [box(0.12, 0.09, 0.12), IRON, s * 0.56, 0.045, -0.34]));
  P.push([box(0.24, 0.26, 0.04), GOLD, 0, 0.52, D / 2 + 0.035]); g.add(build(P));
  const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (i + 0.5) / n; L.push([box(W, 0.05, D / 2 * Math.PI / n + 0.01), brown[i % 3], 0, Math.sin(a) * D / 2 * 0.72, Math.cos(a) * D / 2, 0, Math.PI / 2 - a]); for (const x of [-0.5, 0, 0.5]) L.push([box(0.09, 0.075, D / 2 * Math.PI / n + 0.03), IRON, x, Math.sin(a) * D / 2 * 0.72 + 0.004, Math.cos(a) * D / 2 * 1.02, 0, Math.PI / 2 - a]); }
  const lid = new THREE.Group(), lm = build(L); lm.position.z = D / 2; lid.add(lm); lid.position.set(0, 0.07 + H, -D / 2); g.add(lid);
  const gold = build([[ball(0.5, 20, 10).scale(1.05, 0.3, 0.62), "#ffcf4a", 0, 0.55, 0]], { metal: true }), light = puff("#ffd673", 0, 2.6, true); light.position.y = 1; gold.visible = false; g.add(gold, light);
  let to = 0, a = 0; g.userData.open = (animate) => { to = 1; gold.visible = true; if (!animate) a = 1; };
  g.userData.top = 1.6; return moving(g, (t, dt) => { a += (to - a) * Math.min(1, dt * 4); lid.rotation.x = -1.75 * a; light.material.opacity = a * (0.45 + 0.1 * Math.sin(t * 2)) + (1 - a) * (0.16 + 0.1 * Math.sin(t * 2.4)); });
}

/** a great bird with the colour of its strand; it glides round the units of the strand */
function greatBird(color) {
  const g = new THREE.Group(), b = new THREE.Group(), W = "#f6f2ea", dark = new THREE.Color(color).multiplyScalar(0.55).getStyle(); g.add(b);
  b.add(build([[ball(0.34, 20, 14).scale(0.8, 0.75, 2.1), W, 0, 0, 0], [ball(0.17, 16, 12).scale(1, 1, 1.25), W, 0, 0.14, 0.92], [tube(0.13, 0.2, 0.5, 12), W, 0, 0.07, 0.66, 0, 1.4], [new THREE.ConeGeometry(0.06, 0.26, 10), "#e09a2c", 0, 0.1, 1.2, 0, Math.PI / 2], [ball(0.028, 8, 6), "#16120e", 0.12, 0.19, 1.0], [ball(0.028, 8, 6), "#16120e", -0.12, 0.19, 1.0], [box(0.5, 0.03, 0.75), color, 0, 0.02, -0.95], [box(0.8, 0.02, 0.24), dark, 0, 0.02, -1.36]]));
  const wing = (s, len, w0, w1, tips) => { const L = []; const n = 7; for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * len, w = w0 + (w1 - w0) * i / n; L.push([box(len / n * 1.06, 0.035, w), i % 2 ? color : W, s * x, 0, -w * 0.18], [box(len / n * 0.9, 0.025, 0.24), dark, s * x, -0.004, -w * 0.18 - w / 2 - 0.08]); } if (tips) for (let i = 0; i < 5; i++) L.push([box(0.62, 0.02, 0.11), dark, s * (len + 0.2), 0, 0.2 - i * 0.15, s * (0.12 * i - 0.1)]); return build(L); };
  const parts = [1, -1].map((s) => { const a = new THREE.Group(), c = new THREE.Group(); a.position.set(s * 0.2, 0.08, 0.15); a.add(wing(s, 1.05, 0.95, 0.85)); c.position.x = s * 1.05; c.add(wing(s, 0.95, 0.85, 0.5, true)); a.add(c); b.add(a); return [a, c, s]; });
  flying(g); g.userData.orbit = { r: 6, y: 8.5, speed: 0.3, cx: 0, cz: 0 }; g.userData.top = 1.6;
  return moving(g, (t) => { const o = g.userData.orbit, a = t * o.speed; g.position.set(o.cx + Math.cos(a) * o.r, o.y + 0.6 * Math.sin(t * 0.9), o.cz + Math.sin(a) * o.r); g.rotation.y = -a; b.rotation.z = -0.25; const k = 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.55)), f = Math.sin(t * 4.4) * 0.42 * k; parts.forEach(([p, c, s]) => { p.rotation.z = s * (0.12 + f); c.rotation.z = s * (-0.1 + 0.8 * Math.sin(t * 4.4 - 0.9) * 0.42 * k); }); });
}

/** an old stone arch with light in it */
function arch() {
  const g = new THREE.Group(), P = [[box(1.0, 0.25, 1.1), GREY, -1.45, 0.12, 0], [box(1.0, 0.25, 1.1), GREY, 1.45, 0.12, 0]], R = rng(311), tone = () => ["#a39a8b", "#b4ab9b", "#958c7e"][Math.floor(R() * 3)];
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) P.push([box(0.68 + 0.05 * R(), 0.4, 0.74 + 0.06 * R()), tone(), s * 1.45, 0.46 + i * 0.41, 0, 0.05 * (R() - 0.5)]);
  for (let i = 0; i < 11; i++) { const a = Math.PI * (i + 0.5) / 11; P.push([box(i === 5 ? 0.85 : 0.7, 0.405, 0.78), i === 5 ? "#c8bfae" : tone(), Math.cos(a) * 1.45, 2.3 + Math.sin(a) * 1.45, 0, 0, 0, a]); }
  P.push([box(3.6, 0.1, 1.6), "#8f8678", 0, 0.05, 0.5]); g.add(build(P));
  const s = new THREE.Shape(); s.moveTo(-1.12, 0); s.lineTo(1.12, 0); s.lineTo(1.12, 2.1); s.absarc(0, 2.1, 1.12, 0, Math.PI); s.lineTo(-1.12, 0); const uT = { value: 0 };
  const light = new THREE.Mesh(new THREE.ShapeGeometry(s, 24), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT }, vertexShader: "varying vec2 q; void main() { q = position.xy - vec2(0., 1.6); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 q; uniform float uT; void main() { float r = length(q * vec2(1., .72)), a = atan(q.y, q.x), w = .5 + .5 * sin(a * 3. + r * 9. - uT * 2.2), v = .5 + .5 * sin(a * 5. - r * 6. + uT * 1.4); vec3 c = mix(vec3(.10, .22, .62), vec3(.62, .86, 1.), w * .6 + v * .25) + vec3(1., .95, .8) * exp(-r * 3.2); gl_FragColor = vec4(c, .55 + .4 * exp(-r * 1.2)); }" })); light.position.y = 0.12; g.add(light);
  const halo = puff("#8fc4ff", 0.4, 5.5, true); halo.position.y = 1.7; g.add(halo); g.userData.top = 4.2; return moving(g, (t) => { uT.value = t; halo.material.opacity = 0.34 + 0.08 * Math.sin(t * 1.7); });
}

/** the top of the mountain: a cairn, a flag and a golden star that shines over the whole land */
function peak(color) {
  const g = new THREE.Group(), R = rng(91), P = []; for (let i = 0; i < 26; i++) { const k = i / 26, a = i * 2.4, r = 0.75 * (1 - k); P.push([new THREE.DodecahedronGeometry(0.3 - 0.13 * k, 0).scale(1.2, 0.75, 1), ["#8f877c", "#a59c90", "#7d766c"][i % 3], Math.cos(a) * r, 0.1 + 1.25 * k, Math.sin(a) * r, R() * 6]); } g.add(build(P));
  const f = flag(color || "#d8402e", 3); f.position.set(0.9, 0, -0.2); const s = goldStar(0.95), h = puff("#ffd873", 0.55, 6.5, true); s.position.y = h.position.y = 3.1; g.add(f, s, h); g.userData.top = 4.4;
  return moving(g, (t) => { s.rotation.y = t * 0.7; s.position.y = 3.1 + 0.12 * Math.sin(t * 1.3); h.material.opacity = 0.45 + 0.15 * Math.sin(t * 1.9); });
}

/** type: chest | legend | portal | summit. userData.pop() plays its arrival; a chest has userData.open(animate) */
export function secret(type, color) {
  const css = "#" + ("000000" + (color || 0xd8402e).toString(16)).slice(-6), g = type === "chest" ? chest() : type === "legend" ? greatBird(css) : type === "portal" ? arch() : peak(css), inner = g.userData.tick; let p = 1;
  g.userData.pop = () => { p = 0; g.scale.setScalar(0.001); g.visible = true; };
  return moving(g, (t, dt) => { if (inner) inner(t, dt); if (p < 1) { p = Math.min(1, p + dt / 0.8); g.scale.setScalar(p * (1 + 0.3 * Math.sin(p * Math.PI))); } });
}

// ================= textures of buildings =================
const tiles = (css) => { const c = new THREE.Color(css), t = picture(256, 256, (g) => { const R = rng(23), h = {}; c.getHSL(h, THREE.SRGBColorSpace); for (let y = 0; y < 9; y++) for (let x = -1; x < 9; x++) { const X = (x + (y % 2) / 2) * 30, Y = 256 - (y + 1) * 30, l = h.l * (0.55 + 0.38 * R()); g.fillStyle = `hsl(${h.h * 360 + 8 * R() - 4},${h.s * 78}%,${l * 100}%)`; g.beginPath(); g.moveTo(X, Y - 6); g.lineTo(X + 30, Y - 6); g.lineTo(X + 30, Y + 20); g.arc(X + 15, Y + 18, 14.5, 0, Math.PI); g.closePath(); g.fill(); g.strokeStyle = "rgba(0,0,0,.38)"; g.lineWidth = 2; g.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const roofMat = (css) => std("#ffffff", { map: tiles(css), roughness: 0.85, side: THREE.DoubleSide });
/** two sloping sides: width along x, depth, height; the texture runs along the slope */
function gable(w, d, h, mat, over = 0.22) {
  const L = w / 2 + 0.0, D = d / 2 + over, y0 = -over * h / (d / 2), P = [], U = [], N = [], s = Math.hypot(D, h - y0), T = 0.07; const q = (z) => { const a = [[-L - over, y0, z * D], [L + over, y0, z * D], [L + over, h, 0], [-L - over, h, 0]], u = [[0, 0], [w + 2 * over, 0], [w + 2 * over, s], [0, s]], n = new THREE.Vector3(0, D, z * (h - y0)).normalize(); for (const dy of [T, 0]) (z > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).forEach((i) => { P.push(a[i][0], a[i][1] + dy, a[i][2]); U.push(u[i][0] * 0.55, u[i][1] * 0.55); N.push(n.x, n.y, n.z); }); };
  q(1); q(-1); const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); return mesh(G, mat);
}
/** the triangle of wall under a gable roof, both ends */
const gableEnds = (w, d, h, color) => { const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); s.closePath(); return [1, -1].map((k) => [new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }), color, k * w / 2 - (k > 0 ? 0.06 : 0), 0, 0, Math.PI / 2]); };
const smoke = (x, y, z) => { const g = new THREE.Group(), P = [0, 1, 2, 3, 4].map(() => { const s = puff("#e9e6e0", 0.4, 0.5); g.add(s); return s; }); return moving(g, (t) => P.forEach((s, i) => { const k = (t * 0.16 + i / 5) % 1; s.position.set(x + 0.55 * k * k + 0.08 * Math.sin(t + i), y + 1.7 * k, z); s.scale.setScalar(0.25 + 0.8 * k); s.material.opacity = 0.42 * Math.sin(Math.PI * Math.min(1, k * 1.05)); })); };
const fire = (x, y, z, size) => { const g = new THREE.Group(), P = ["#ff7a1c", "#ffb347", "#fff0b8"].map((c, i) => { const s = puff(c, 0.85, 1, true); g.add(s); return [s, size * (1 - i * 0.27)]; }); return moving(g, (t) => P.forEach(([s, w], i) => { const f = 1 + 0.12 * Math.sin(t * 11 + i * 2) + 0.08 * Math.sin(t * 17 + i); s.scale.set(w * 0.75, w * 1.35 * f, 1); s.position.set(x + 0.02 * Math.sin(t * 9 + i), y + w * 0.35 * f, z); })); };

// ================= the buildings in the middle of a land =================
/** the marble temple of the quick review */
function temple() {
  const g = new THREE.Group(), M = "#efe9dc", P = [[box(4.0, 0.2, 3.2), "#d9d1c0", 0, 0.1, 0], [box(3.7, 0.2, 2.9), M, 0, 0.3, 0], [box(3.4, 0.2, 2.6), M, 0, 0.5, 0], [box(3.3, 0.26, 2.5), M, 0, 2.93, 0], [box(3.5, 0.1, 2.7), "#dcd3c2", 0, 3.1, 0]];
  const col = lathe([[0.2, 0], [0.2, 0.08], [0.155, 0.12], [0.15, 0.9], [0.125, 1.95], [0.13, 2.0], [0.2, 2.1], [0.2, 2.2]], 16); for (const x of [-1.4, -0.47, 0.47, 1.4]) for (const z of [-1.02, 1.02]) P.push([col, M, x, 0.6, z]); for (const x of [-1.4, 1.4]) P.push([col, M, x, 0.6, 0]);
  const s = new THREE.Shape(); s.moveTo(-1.75, 0); s.lineTo(1.75, 0); s.lineTo(0, 0.75); s.closePath(); P.push([new THREE.ExtrudeGeometry(s, { depth: 2.5, bevelEnabled: false }), M, 0, 3.15, -1.25]); P.push([tube(0.3, 0.12, 0.3, 16), "#8a5a2b", 0, 1.15, 0.2], [tube(0.09, 0.2, 0.45, 12), "#8a5a2b", 0, 0.8, 0.2]); g.add(build(P));
  const r = gable(3.0, 3.6, 0.8, roofMat("#b0593a"), 0.05); r.rotation.y = Math.PI / 2; r.position.y = 3.17; g.add(r); const f = fire(0, 1.35, 0.2, 0.75); g.add(f); g.userData.top = 4; return g;
}
/** the school with its clock tower: the exam papers */
function school() {
  const g = new THREE.Group(), B = "#a4553c", S = PALE, P = [[box(4.4, 0.18, 2.5), GREY, 0, 0.09, 0], [box(4.0, 1.7, 2.0), B, 0, 1.0, 0], [box(4.08, 0.1, 2.08), S, 0, 1.85, 0], [box(1.15, 3.2, 1.15), B, 0, 1.75, 0.75], [box(1.27, 0.12, 1.27), S, 0, 3.4, 0.75], [box(1.23, 0.1, 1.23), S, 0, 1.95, 0.75], [box(0.62, 0.95, 0.1), "#4a3020", 0, 0.65, 1.33], [box(0.78, 1.08, 0.06), S, 0, 0.68, 1.31], [box(0.9, 0.1, 0.5), S, 0, 0.14, 1.55]], W = [];
  for (const x of [-1.6, -1.0, 1.0, 1.6]) { P.push([box(0.46, 0.84, 0.06), S, x, 1.05, 1.0], [box(0.46, 0.84, 0.06), S, x, 1.05, -1.0]); W.push([box(0.34, 0.72, 0.08), "#ffffff", x, 1.05, 1.0], [box(0.34, 0.72, 0.08), "#ffffff", x, 1.05, -1.0]); } P.push(...gableEnds(4.0, 2.0, 0.95, B).map((q) => { q[3] = 1.9; return q; })); g.add(build(P));
  const glass = build(W); glass.material = std("#31404e", { roughness: 0.12, metalness: 0.4 }); g.add(glass); const r = gable(4.0, 2.0, 0.95, roofMat("#5a4a48")); r.position.y = 1.9; g.add(r);
  const top = mesh(new THREE.ConeGeometry(0.95, 1.15, 4), roofMat("#5a4a48"), g, 0, 4.03, 0.75); top.rotation.y = Math.PI / 4;
  const face = picture(256, 256, (c) => { c.fillStyle = "#fbf7ea"; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = "#3a2c1e"; c.stroke(); c.fillStyle = "#1d1a17"; c.font = "bold 40px Georgia,serif"; c.textAlign = "center"; c.textBaseline = "middle"; for (let i = 1; i <= 12; i++) { const a = i * TAU / 12 - Math.PI / 2; c.fillText(String(i), 128 + Math.cos(a) * 92, 130 + Math.sin(a) * 92); } c.lineCap = "round"; const hand = (a, l, w) => { c.lineWidth = w; c.strokeStyle = "#1d1a17"; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); c.stroke(); }; hand(TAU * 9 / 12, 48, 12); hand(0, 74, 8); });   // nine o'clock: the papers begin
  mesh(new THREE.CircleGeometry(0.44, 40), std("#ffffff", { map: face, roughness: 0.5 }), g, 0, 2.75, 1.335); g.userData.top = 5; return g;
}
/** the fountain of today's review */
function fountain() {
  const g = new THREE.Group(), s = stone(); mesh(lathe([[1.95, 0], [1.95, 0.12], [1.85, 0.16], [1.85, 0.5], [1.95, 0.56], [1.95, 0.66], [1.7, 0.66], [1.7, 0.2], [0.02, 0.2]], 56), s, g); mesh(lathe([[0.45, 0.2], [0.42, 0.35], [0.2, 0.5], [0.17, 1.2], [0.3, 1.32], [0.95, 1.52], [1.0, 1.62], [0.9, 1.6], [0.25, 1.45], [0.12, 1.5], [0.1, 2.05], [0.16, 2.12], [0.48, 2.24], [0.5, 2.3], [0.42, 2.28], [0.06, 2.2], [0.05, 2.45], [0.001, 2.5]], 40), s, g);
  const w = std("#4fa3b8", { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85 }); [[1.7, 0.56], [0.92, 1.585], [0.43, 2.27]].forEach(([r, y]) => { const m = mesh(new THREE.CircleGeometry(r, 40).rotateX(-Math.PI / 2), w, g, 0, y, 0); m.castShadow = false; });
  const n = 260, G = new THREE.BufferGeometry(), A = new Float32Array(n * 3), R = rng(57), Q = Array.from({ length: n }, (_, i) => [i % 3, R() * TAU, R(), 0.9 + 0.2 * R()]); G.setAttribute("position", new THREE.BufferAttribute(A, 3)); const p = new THREE.Points(G, new THREE.PointsMaterial({ map: spot(), color: "#eaf7ff", size: 0.17, transparent: true, opacity: 0.75, depthWrite: false })); p.frustumCulled = false; g.add(p); g.userData.top = 2.9;
  return moving(g, (t) => { Q.forEach(([k, a, f, v], i) => { const q = (t * (k ? 1.15 : 0.9) + f) % 1, a8 = k ? Math.round(a / TAU * 8) / 8 * TAU + 0.02 * v : a; const r = k === 0 ? 0.32 * q : k === 1 ? 0.98 + 0.34 * q * v : 0.49 + 0.18 * q, y = k === 0 ? 2.5 + 2.6 * q - 2.85 * q * q : k === 1 ? 1.62 - 1.05 * q * q : 2.3 - 0.7 * q * q; A[i * 3] = Math.cos(a8) * r; A[i * 3 + 1] = y; A[i * 3 + 2] = Math.sin(a8) * r; }); G.attributes.position.needsUpdate = true; });
}
/** a brass telescope on a wooden tripod: the project of a unit */
export function spyglass() {
  const g = new THREE.Group(), P = [], y = 1.35; for (let i = 0; i < 3; i++) { const a = TAU * i / 3 + 0.5, G = tube(0.028, 0.04, 1.5, 8); G.rotateX(0.38); G.rotateY(-a + Math.PI / 2 + Math.PI); P.push([G, OAK, Math.cos(a) * 0.29, 0.67, Math.sin(a) * 0.29]); } P.push([tube(0.09, 0.09, 0.14, 14), IRON, 0, y, 0]); g.add(build(P));
  const t = build([[tube(0.15, 0.15, 0.95, 24), "#c9983f", 0, 0.28, 0], [tube(0.17, 0.17, 0.07, 24), "#e0b458", 0, 0.76, 0], [tube(0.115, 0.115, 0.5, 20), "#e0b458", 0, -0.4, 0], [tube(0.08, 0.08, 0.35, 18), "#c9983f", 0, -0.8, 0], [tube(0.1, 0.1, 0.05, 18), "#2b2622", 0, -0.98, 0]], { metal: true }); t.position.y = y + 0.2; t.rotation.x = 0.95; g.add(t); g.userData.top = 2.2; return g;
}
const SITE = { cram: temple, exams: school, review: fountain, project: spyglass };
export const site = (kind) => (SITE[kind] || spyglass)();

// ================= the places of a unit =================
/** what every lesson's house has: the sign with its number, a golden star for every star won, a flag for three; returns its height */
export function dress(g, i, css, st, y) {
  let top = y;
  if (st.sign) {                                       // a wooden sign with the number of the lesson, on a post at the door
    const map = picture(256, 128, (x) => { x.fillStyle = "#7b532f"; x.fillRect(0, 0, 256, 128); const R = rng(5 + i); for (let k = 0; k < 26; k++) { x.fillStyle = `rgba(${R() > 0.5 ? "40,22,8" : "190,140,90"},.16)`; x.fillRect(0, R() * 128, 256, 1 + 3 * R()); } x.strokeStyle = "#3f2814"; x.lineWidth = 10; x.strokeRect(5, 5, 246, 118); x.fillStyle = "#fff6e2"; x.font = "800 78px 'Segoe UI',Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(st.sign, 128, 68, 226); });
    const b = mesh(box(1.02, 0.51, 0.06), [WOOD, WOOD, WOOD, WOOD, 0, 0].map((m) => m ? std(m, { roughness: 0.9 }) : std("#ffffff", { map, roughness: 0.8 })), g, 1.75, 1.08, 1.75); b.rotation.y = -0.12; g.add(build([[box(0.08, 1.4, 0.08), "wood:" + WOOD, 1.75, 0.62, 1.68], [box(1.12, 0.05, 0.13), "wood:" + WOOD, 1.75, 1.37, 1.74, -0.12]]));
  }
  for (let s = 0; s < st.stars; s++) { const o = goldStar(0.3), x = (s - (st.stars - 1) / 2) * 0.75; o.position.set(x, (y + 0.7), 0); o.userData.tick = (t) => { o.rotation.y = 0.5 * Math.sin(t * 1.1 + s); o.position.y = (y + 0.7) + 0.07 * Math.sin(t * 2 + s); }; g.add(o); top = y + 1; }
  if (st.stars >= 3) { const f = flag(css, 3.2); f.position.set(-1.85, 0, 0.9); g.add(f); }
  return top;
}
/** a lesson's house. st: { stars: 0..3, started, next, sign }. Dark and quiet until the lesson is started; then light in the windows and smoke */
export function house(i, color, st) {
  const g = new THREE.Group(), css = "#" + ("000000" + color.toString(16)).slice(-6), c = new THREE.Color(css).lerp(new THREE.Color(["#a2492f", "#8a4a34", "#6f4a3c"][i % 3]), 0.45).getStyle(), wall = ["#f1e7d2", "#e6d3b2", "#f4efe6"][i % 3], P = [], W = [], w = 2.7, d = 2.1, h = 1.55, H = 1.2;
  P.push([box(w + 0.16, 0.34, d + 0.16), "#978e80", 0, 0.17, 0], [box(w, h, d), wall, 0, 0.3 + h / 2, 0], ...gableEnds(w, d, H, wall).map((q) => { q[3] = 0.3 + h; return q; }));
  for (const z of [1, -1]) { const y0 = 0.32, Z = z * (d / 2 + 0.01); for (const x of [-w / 2 + 0.06, -0.45, 0.45, w / 2 - 0.06]) P.push([box(0.11, h, 0.05), WOOD, x, y0 + h / 2, Z]); P.push([box(w, 0.11, 0.05), WOOD, 0, y0 + h - 0.05, Z], [box(w, 0.09, 0.05), WOOD, 0, y0 + 0.04, Z]); for (const s of [-1, 1]) P.push([box(0.08, 0.72, 0.045), WOOD, s * 0.87, y0 + 0.36, Z, 0, 0, s * 1.02]); }
  P.push([box(0.72, 1.12, 0.08), "#5a3b22", 0, 0.88, d / 2 + 0.03], [box(0.58, 1.0, 0.1), "#7c5230", 0, 0.84, d / 2 + 0.05], [ball(0.035, 8, 6), GOLD, 0.2, 0.84, d / 2 + 0.12], [box(0.95, 0.12, 0.42), "#a79d8e", 0, 0.1, d / 2 + 0.28]);
  const win = (x, y, z, turn) => { const G = (ww, hh, dd) => box(ww, hh, dd); P.push([G(0.56, 0.6, 0.06), WOOD, x, y, z, turn], [G(0.66, 0.07, 0.14), OAK, x, y - 0.33, z, turn]); W.push([G(0.2, 0.22, 0.085), "#ffffff", x - 0.115 * Math.cos(turn), y + 0.13, z + 0.115 * Math.sin(turn), turn], [G(0.2, 0.22, 0.085), "#ffffff", x + 0.115 * Math.cos(turn), y + 0.13, z - 0.115 * Math.sin(turn), turn], [G(0.2, 0.22, 0.085), "#ffffff", x - 0.115 * Math.cos(turn), y - 0.13, z + 0.115 * Math.sin(turn), turn], [G(0.2, 0.22, 0.085), "#ffffff", x + 0.115 * Math.cos(turn), y - 0.13, z - 0.115 * Math.sin(turn), turn]); };
  win(-0.88, 1.28, d / 2 + 0.02, 0); win(0.88, 1.28, d / 2 + 0.02, 0); win(w / 2 + 0.01, 1.2, 0, Math.PI / 2); win(-w / 2 - 0.01, 1.2, 0, Math.PI / 2); win(w / 2 + 0.01, 2.2, 0, Math.PI / 2); win(-w / 2 - 0.01, 2.2, 0, Math.PI / 2);
  const cx = i % 2 ? -0.75 : 0.75; P.push([box(0.4, 1.35, 0.4), "#8f5a45", cx, 2.75, -0.42], [box(0.5, 0.1, 0.5), "#6f4636", cx, 3.42, -0.42]);
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) P.push([ball(0.075, 8, 6), ["#d8456b", "#f2c33c", "#e8e4f2"][(k + i) % 3], s * 0.88 + (k - 2) * 0.12, 1.02, d / 2 + 0.13], [ball(0.07, 6, 5), "#4f7a35", s * 0.88 + (k - 2) * 0.12, 0.95, d / 2 + 0.12]);
  g.add(build(P)); const glass = build(W); glass.material = st.started ? std("#ffe2a2", { emissive: "#ffb347", emissiveIntensity: 1.3, roughness: 0.3 }) : std("#3b4854", { roughness: 0.12, metalness: 0.3 }); g.add(glass);
  const r = gable(w, d, H, roofMat(c)); r.position.y = 0.3 + h; g.add(r); let top = 3.3;
  if (st.started) { const m = smoke(cx, 3.5, -0.42); m.userData.optional = true; g.add(m); }
  top = dress(g, i, css, st, top);
  g.userData.top = top; return g;
}

/** the gate of the unit's challenge. state: "locked" (the grille is down), "open" (it is up, torches burn), "won" (flags and a golden cup) */
export function gate(state) {
  const g = new THREE.Group(), P = [], R = rng(71), tone = () => ["#8f8779", "#9d9586", "#857d70", "#a8a091"][Math.floor(R() * 4)];
  for (const s of [-1, 1]) { for (let k = 0; k < 9; k++) for (let j = 0; j < 12; j++) { const a = TAU * (j + (k % 2) / 2) / 12; P.push([box(0.47, 0.375, 0.24), tone(), s * 1.75 + Math.cos(a) * 0.82, 0.2 + k * 0.385, Math.sin(a) * 0.82, -a + Math.PI / 2]); } P.push([tube(0.8, 0.8, 3.4, 20), "#7a7266", s * 1.75, 1.7, 0], [tube(1.06, 0.92, 0.2, 24), "#a39a8b", s * 1.75, 3.62, 0]); for (let j = 0; j < 8; j++) { const a = TAU * j / 8; P.push([box(0.42, 0.4, 0.24), tone(), s * 1.75 + Math.cos(a) * 0.88, 3.92, Math.sin(a) * 0.88, -a + Math.PI / 2]); } P.push([box(0.12, 0.5, 0.08), "#241f1a", s * 1.75, 2.4, 0.92]); }
  const S = new THREE.Shape(); S.moveTo(-1.1, 0); S.lineTo(1.1, 0); S.lineTo(1.1, 3.1); S.lineTo(-1.1, 3.1); S.closePath(); const o = new THREE.Path(); o.moveTo(-0.78, 0.001); o.lineTo(0.78, 0.001); o.lineTo(0.78, 1.45); o.absarc(0, 1.45, 0.78, 0, Math.PI); o.lineTo(-0.78, 0.001); S.holes.push(o); P.push([new THREE.ExtrudeGeometry(S, { depth: 0.9, bevelEnabled: false, curveSegments: 16 }), "#948b7d", 0, 0, -0.45]);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9; P.push([box(0.3, 0.27, 0.12), i === 4 ? "#c4bba9" : tone(), Math.cos(a) * 0.93, 1.45 + Math.sin(a) * 0.93, 0.48, 0, 0, a]); } for (const x of [-0.8, 0, 0.8]) P.push([box(0.42, 0.36, 0.8), tone(), x, 3.28, 0]); g.add(build(P));
  const bars = []; for (let i = -3; i <= 3; i++) bars.push([box(0.07, 2.3, 0.07), IRON, i * 0.23, 1.15, 0]); for (let k = 0; k < 6; k++) bars.push([box(1.56, 0.07, 0.05), IRON, 0, 0.25 + k * 0.38, 0]); const grille = build(bars, { rough: 0.5 }); grille.position.set(0, state === "locked" ? 0 : 1.75, 0.05); if (state !== "locked") grille.scale.y = 0.55; g.add(grille);
  g.add(mesh(new THREE.PlaneGeometry(1.56, 2.3), std("#0d0b0a", { roughness: 1 }), null, 0, 1.12, -0.4));
  if (state === "locked") { const lock = build([[box(0.46, 0.4, 0.16), "#c99b3c", 0, 0, 0], [new THREE.TorusGeometry(0.16, 0.04, 10, 20, Math.PI), "#9aa0a8", 0, 0.2, 0], [box(0.07, 0.16, 0.18), "#2a2018", 0, -0.02, 0]], { metal: true }); lock.position.set(0, 1.0, 0.24); g.add(lock); }
  else for (const s of [-1, 1]) { g.add(build([[tube(0.06, 0.03, 0.5, 8), WOOD, s * 0.98, 1.85, 0.66, 0, 0.35]])); g.add(fire(s * 0.98, 2.1, 0.76, 0.55)); }
  if (state === "won") { for (const s of [-1, 1]) { const f = flag("#e0a526", 1.9); f.position.set(s * 1.75, 3.7, 0); g.add(f); } const cup = mesh(lathe([[0.3, 0], [0.3, 0.1], [0.08, 0.16], [0.07, 0.4], [0.2, 0.5], [0.36, 0.75], [0.4, 1.1], [0.36, 1.1], [0.3, 0.78], [0.02, 0.56]], 32), std("#ffc83d", { metalness: 0.9, roughness: 0.22, side: THREE.DoubleSide }), g, 0, 3.48, 0); for (const s of [-1, 1]) { const e = mesh(new THREE.TorusGeometry(0.17, 0.035, 10, 20), cup.material, cup, s * 0.42, 0.82, 0); void e; } }
  g.userData.top = state === "won" ? 5.6 : 4.4; return g;
}

/** the word list of a unit: a big open book on a stone desk */
export function openBook(color) {
  const g = new THREE.Group(), css = "#" + ("000000" + color.toString(16)).slice(-6); g.add(build([[box(1.5, 0.2, 1.1), GREY, 0, 0.1, 0], [box(0.75, 0.95, 0.6), "#b8af9f", 0, 0.65, 0], [box(2.2, 0.14, 1.45), "#a39a8b", 0, 1.35, 0.05, 0, 0.42]]));
  const map = picture(512, 384, (c) => { c.fillStyle = "#fbf5e4"; c.fillRect(0, 0, 512, 384); const l = c.createLinearGradient(0, 0, 512, 0); [[0, 0.10], [0.44, 0.02], [0.5, 0.42], [0.56, 0.02], [1, 0.10]].forEach(([p, a]) => l.addColorStop(p, `rgba(90,60,20,${a})`)); c.fillStyle = l; c.fillRect(0, 0, 512, 384); c.font = "700 58px Georgia,serif"; c.fillStyle = css; c.fillText("Aa", 38, 78); c.fillText("Bb", 292, 78); const R = rng(12); c.fillStyle = "#6a6258"; for (const x of [36, 290]) for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 ? "#8b8274" : "#3a342c"; c.fillRect(x, 108 + i * 28, (i % 3 ? 130 : 70) + 50 * R(), 7); } });
  const G = new THREE.PlaneGeometry(2.5, 1.7, 40, 1), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)) / 1.25; p.setZ(i, 0.05 + 0.20 * Math.sin(Math.PI * Math.pow(x, 0.55)) * (1 - 0.35 * x)); } G.computeVertexNormals();
  const b = new THREE.Group(); mesh(G, std("#ffffff", { map, roughness: 0.8, side: THREE.DoubleSide }), b); mesh(box(2.62, 1.8, 0.07), std(css, { roughness: 0.7 }), b, 0, 0, -0.02); b.position.set(0, 1.5, 0.1); b.rotation.x = -Math.PI / 2 + 0.42; g.add(b); g.userData.top = 2.6; return g;
}

/** a wooden notice board with a little tiled roof; panel = the picture on it (a canvas), w and h in units of the map */
export function notice(panel, w, h, color, lift = 0.8) {
  const g = new THREE.Group(), css = "#" + ("000000" + color.toString(16)).slice(-6), map = new THREE.CanvasTexture(panel); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; const y = lift + h / 2;
  g.add(build([[box(0.2, lift + h + 0.35, 0.2), WOOD, -w / 2 - 0.16, (lift + h + 0.35) / 2, 0], [box(0.2, lift + h + 0.35, 0.2), WOOD, w / 2 + 0.16, (lift + h + 0.35) / 2, 0], [box(w + 0.2, 0.16, 0.16), OAK, 0, lift - 0.06, 0], [box(w + 0.2, 0.16, 0.16), OAK, 0, lift + h + 0.06, 0], [box(w + 0.1, h + 0.05, 0.08), "#5e4025", 0, y, 0], [box(0.5, 0.16, 0.5), GREY, -w / 2 - 0.16, 0.06, 0], [box(0.5, 0.16, 0.5), GREY, w / 2 + 0.16, 0.06, 0]]));
  for (const s of [1, -1]) { const m = mesh(new THREE.PlaneGeometry(w, h), std("#ffffff", { map, roughness: 0.85 }), g, 0, y, s * 0.05); if (s < 0) m.rotation.y = Math.PI; m.castShadow = false; }
  const r = gable(w + 0.6, 0.8, 0.42, roofMat(new THREE.Color(css).lerp(new THREE.Color("#7a4a34"), 0.4).getStyle()), 0.18); r.position.y = lift + h + 0.3; g.add(r); g.userData.top = lift + h + 0.8; g.userData.redraw = () => { map.needsUpdate = true; }; return g;
}

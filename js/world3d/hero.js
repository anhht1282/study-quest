// 🚶 People of the village (animals and the robot of js/avatar.js): the learner's own character, who walks, waves and
// jumps, friends at the doors and the dragon at the castle. About 2.6 units tall, looking towards +z, standing on y = 0.
// Each limb is one mesh with colours in its corners and all share one material: a character costs six draws, a friend two.
import { THREE } from "./engine.js";
import { actors, actor } from "./actor.js";

const INK = 0x2a2d38, WHITE = 0xfffaf0, PINK = 0xf3a6ae;
const S = (r, w) => new THREE.SphereGeometry(r, w || 20, Math.round((w || 20) * 0.7));
const pill = (r, h) => new THREE.CapsuleGeometry(r, h, 5, 14);
const cone = (r, h, n) => new THREE.ConeGeometry(r, h, n || 14);
const cyl = (a, b, h, n) => new THREE.CylinderGeometry(a, b, h, n || 18);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ring = (r, t, arc) => new THREE.TorusGeometry(r, t, 8, 22, arc || Math.PI * 2);
const shade = (hex, k) => new THREE.Color(hex).multiplyScalar(k).getHex();
const tint = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color(WHITE), k).getHex();

/** parts [geometry, colour, [x, y, z], [rx, ry, rz], scale] → one mesh */
export function join(parts, m) {
  const pos = [], nor = [], col = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), one = new THREE.Vector3();
  parts.forEach(([g, c, p = [0, 0, 0], r = [0, 0, 0], s = 1]) => {
    const k = Array.isArray(s) ? s : [s, s, s];
    M.compose(new THREE.Vector3(...p), Q.setFromEuler(new THREE.Euler(...r)), one.set(...k));
    const f = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(M), C = new THREE.Color(c), n = f.attributes.position.count;
    pos.push(f.attributes.position.array); nor.push(f.attributes.normal.array);
    const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) C.toArray(a, i * 3); col.push(a);
  });
  const flat = (list) => { const a = new Float32Array(list.reduce((n, x) => n + x.length, 0)); let i = 0; list.forEach((x) => { a.set(x, i); i += x.length; }); return new THREE.BufferAttribute(a, 3); };
  const g = new THREE.BufferGeometry(); g.setAttribute("position", flat(pos)); g.setAttribute("normal", flat(nor)); g.setAttribute("color", flat(col));
  return new THREE.Mesh(g, m);
}
export const skin = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 });

/** what makes each animal: head and body parts (the head's middle is 0,0,0, its radius 0.66) */
const both = (f) => [-1, 1].flatMap(f);
const eyes = (y = 0.06, x = 0.25, z = 0.57) => both((k) => [[S(0.095, 12), INK, [k * x, y, z]], [S(0.032, 8), 0xffffff, [k * x + 0.03, y + 0.04, z + 0.085]]]);
const cheeks = () => both((k) => [[S(0.1, 10), PINK, [k * 0.42, -0.13, 0.46], [0, 0, 0], [1, 0.7, 0.4]]]);
const snout = (c, w = 0.27) => [[S(w), c, [0, -0.17, 0.52], [0, 0, 0], [1, 0.72, 0.7]], [S(0.075, 10), INK, [0, -0.08, 0.72], [0, 0, 0], [1.2, 0.8, 0.8]]];
const BLENDER = ["cat", "fox", "panda", "bear", "bunny", "penguin", "dino", "robot"];   // vendor/actors/*.bin (tools/blender/actors.py)
const KIND = {
  cat: (c) => ({ head: [...both((k) => [[cone(0.26, 0.5, 4), c, [k * 0.38, 0.62, 0], [0, Math.PI / 4, -k * 0.35]], [cone(0.15, 0.32, 4), PINK, [k * 0.37, 0.6, 0.09], [0, Math.PI / 4, -k * 0.35]]]), ...snout(tint(c, 0.75), 0.22), ...[-0.14, 0, 0.14].map((x) => [box(0.07, 0.26, 0.05), shade(c, 0.62), [x, 0.5, 0.43], [-0.75, 0, 0]])], tail: [[ring(0.42, 0.085, 2.6), c, [0, 0.95, -0.62], [0, Math.PI / 2, 0.5]]] }),
  fox: (c) => ({ head: [...both((k) => [[cone(0.27, 0.62, 4), c, [k * 0.4, 0.66, 0], [0, Math.PI / 4, -k * 0.3]], [cone(0.15, 0.36, 4), INK, [k * 0.39, 0.7, 0.08], [0, Math.PI / 4, -k * 0.3]], [S(0.3), WHITE, [k * 0.3, -0.2, 0.36], [0, 0, 0], [1, 0.8, 0.75]]]), ...snout(WHITE, 0.24)], tail: [[S(0.33), c, [0, 0.85, -0.85], [0.9, 0, 0], [1, 2, 1]], [S(0.2), WHITE, [0, 1.25, -1.28], [0.9, 0, 0], [1, 1.4, 1]]] }),
  panda: (c) => ({ base: WHITE, limb: INK, belly: WHITE, scarf: c, head: [...both((k) => [[S(0.23), INK, [k * 0.47, 0.52, -0.05]], [S(0.19), INK, [k * 0.25, 0.05, 0.46], [0, 0, k * 0.5], [0.95, 1.25, 0.6]]]), ...snout(WHITE, 0.24)], tail: [[S(0.16), INK, [0, 0.72, -0.55]]], light: true }),
  penguin: (c) => ({ head: [[S(0.52), WHITE, [0, -0.05, 0.22], [0, 0, 0], [1, 0.95, 0.85]], [cone(0.15, 0.34, 10), 0xf5a524, [0, -0.1, 0.78], [Math.PI / 2, 0, 0], [1.3, 1, 0.8]]], tail: [[cone(0.2, 0.35), c, [0, 0.62, -0.58], [-2, 0, 0]]], feet: 0xf5a524 }),
  dino: (c) => ({ head: [...snout(tint(c, 0.35), 0.34), ...[0.1, 0.42].map((z, i) => [cone(0.14, 0.32, 4), 0xf5d547, [0, 0.66 - i * 0.12, -z], [-0.5 - i * 0.7, 0, 0]])], tail: [[cone(0.34, 1.25), c, [0, 0.6, -0.95], [-1.9, 0, 0]], ...[0, 1, 2].map((i) => [cone(0.12, 0.26, 4), 0xf5d547, [0, 1.35 - i * 0.36, -0.55 - i * 0.12], [-1.1, 0, 0]])] }),
  bunny: (c) => ({ head: [...both((k) => [[pill(0.14, 0.62), c, [k * 0.24, 0.95, -0.05], [0, 0, -k * 0.16]], [pill(0.075, 0.5), PINK, [k * 0.24, 0.95, 0.06], [0, 0, -k * 0.16]]]), ...snout(WHITE, 0.2), [box(0.14, 0.13, 0.04), 0xffffff, [0, -0.34, 0.63]]], tail: [[S(0.22), WHITE, [0, 0.75, -0.6]]] }),
  bear: (c) => ({ head: [...both((k) => [[S(0.24), c, [k * 0.46, 0.5, 0]], [S(0.14), tint(c, 0.6), [k * 0.45, 0.5, 0.13]]]), ...snout(tint(c, 0.7), 0.28)], tail: [[S(0.15), c, [0, 0.75, -0.56]]] }),
  robot: (c) => ({ robot: true, head: [[box(1.18, 0.95, 0.95), c], [box(0.92, 0.62, 0.06), INK, [0, 0, 0.48]], ...both((k) => [[S(0.1, 12), 0x7df0ff, [k * 0.22, 0.06, 0.5]], [cyl(0.14, 0.14, 0.14), 0x8f9bab, [k * 0.64, 0, 0], [0, 0, Math.PI / 2]]]), [box(0.3, 0.05, 0.05), 0x7df0ff, [0, -0.16, 0.5]], [cyl(0.03, 0.03, 0.36, 8), 0x8f9bab, [0, 0.62, 0]], [S(0.1, 12), 0xff6b6b, [0, 0.84, 0]]], tail: [] })
};
const WEAR = {
  glasses: () => both((k) => [[ring(0.17, 0.03), INK, [k * 0.25, 0.06, 0.68]]]).concat([[box(0.16, 0.035, 0.035), INK, [0, 0.08, 0.7]]]),
  bow: () => both((k) => [[cone(0.17, 0.28, 10), 0xe64980, [k * 0.15 + 0.3, 0.62, 0.25], [0, 0, k * Math.PI / 2]]]).concat([[S(0.08, 10), 0xc2255c, [0.3, 0.62, 0.25]]]),
  headphones: () => [[ring(0.7, 0.05, Math.PI), INK, [0, 0.02, 0]], ...both((k) => [[cyl(0.2, 0.2, 0.16), 0xe03131, [k * 0.7, 0, 0], [0, 0, Math.PI / 2]]])],
  flower: () => [0, 1, 2, 3, 4].map((i) => [S(0.09, 10), 0xffffff, [0.36 + 0.12 * Math.cos(i * 1.257), 0.56 + 0.12 * Math.sin(i * 1.257), 0.32]]).concat([[S(0.07, 10), 0xf5c518, [0.36, 0.56, 0.38]]]),
  party: () => [[cone(0.3, 0.65), 0x5aa9e6, [0, 0.93, 0]], [S(0.1, 10), 0xf5d547, [0, 1.27, 0]]],
  crown: () => [[cyl(0.36, 0.33, 0.2), 0xf2b705, [0, 0.7, 0]], ...[0, 1, 2, 3, 4, 5].map((i) => [cone(0.09, 0.24, 6), 0xf2b705, [0.32 * Math.cos(i * 1.047), 0.88, 0.32 * Math.sin(i * 1.047)]])],
  wizard: () => [[cyl(0.62, 0.62, 0.05), 0x4b3fa8, [0, 0.55, 0]], [cone(0.4, 0.95), 0x4b3fa8, [0, 1.02, 0], [-0.08, 0, 0]], [S(0.08, 8), 0xf5d547, [0.1, 0.95, 0.31]]],
  gradcap: () => [[cyl(0.38, 0.4, 0.2), INK, [0, 0.66, 0]], [box(1, 0.05, 1), INK, [0, 0.79, 0], [0, 0.5, 0]], [cyl(0.02, 0.02, 0.34, 6), 0xf2b705, [0.45, 0.64, 0.3]]]
};

let round = null;
/** a soft dark spot under the feet: the shadows of the land are drawn once and cannot follow anybody */
function under(r) {
  if (!round) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, "rgba(10,20,10,.55)"); g.addColorStop(1, "rgba(10,20,10,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); round = c; }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(round), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.06; return m;
}

function parts(ch) {
  const c = parseInt(String(ch.color || "#f28c38").slice(1), 16), K = (KIND[ch.animal] || KIND.fox)(c), base = K.base || c, limb = K.limb || c, scarf = K.scarf || (c === 0x5aa9e6 ? 0xe8590c : 0x2f80d0);
  const body = K.robot
    ? [[box(0.95, 0.95, 0.72), c, [0, 1.02, 0]], [box(0.55, 0.38, 0.05), INK, [0, 1.08, 0.37]], ...[-1, 0, 1].map((k) => [S(0.06, 10), [0xff6b6b, 0xf5d547, 0x69db7c][k + 1], [k * 0.15, 1.08, 0.4]])]
    : [[S(0.6), base, [0, 1.0, 0], [0, 0, 0], [0.95, 1.12, 0.86]], [S(0.46), K.belly || tint(c, 0.75), [0, 0.95, 0.19], [0, 0, 0], [0.92, 1.1, 0.8]]];
  body.push([ring(0.42, 0.11), scarf, [0, 1.5, 0], [Math.PI / 2, 0, 0]], [box(0.2, 0.42, 0.08), scarf, [0.2, 1.27, 0.48], [-0.15, 0, -0.12]]);
  const head = (K.robot ? [] : [[S(0.66, 26), base, [0, 0, 0], [0, 0, 0], [1.05, 0.95, 0.95]], ...eyes(), ...(K.light || ch.animal === "penguin" ? [] : cheeks())]).concat(K.head, ch.acc && WEAR[ch.acc] ? WEAR[ch.acc]() : []);
  return { body, head, tail: K.tail, arm: [[pill(0.14, 0.42), limb, [0, -0.28, 0]], [S(0.17, 12), K.robot ? 0x8f9bab : tint(limb, 0.15), [0, -0.58, 0]]], leg: [[pill(0.18, 0.3), limb, [0, -0.26, 0]], [S(0.22, 12), K.feet || shade(limb, 0.75), [0, -0.46, 0.09], [0, 0, 0], [0.95, 0.55, 1.35]]], pack: [[box(0.7, 0.72, 0.32), 0xd9480f, [0, 1.08, -0.6]], [box(0.5, 0.3, 0.12), 0xa8380b, [0, 0.95, -0.79]]] };
}
const HEAD = 2.12, HIP = 0.6, ARM = [0.6, 1.36];

/** the learner's character: { g, step(dt, speed), wave(seconds), cheer() }; step() is called at every picture */
export function hero(ch, m) { return lively(ch, simpleHero(ch, m), m, true); }
/** the furry character from Blender takes the place of the simple figure as soon as it is loaded (js/world3d/actor.js) */
function lively(ch, old, m, near) {
  if (!BLENDER.includes(ch.animal)) return old; const g = new THREE.Group(), low = Math.min(window.innerWidth, window.innerHeight) < 700; let now = null; old.g.visible = false; g.add(old.g);
  actors(ch.animal).then((all) => {
    if (!all[ch.animal]) { old.g.visible = true; now = old; return; }
    const wear = ch.acc && WEAR[ch.acc] ? join(WEAR[ch.acc](), m) : null; now = actor(ch, { near, low, bagged: near, wear }); g.remove(old.g); g.add(under(0.95), now.g); now.step(0.016, 0);
  });
  return { g, wave(s) { if (now) now.wave(s); }, cheer() { if (now) now.cheer(); }, step(dt, v) { if (now) now.step(dt, v); } };
}
function simpleHero(ch, m) {
  const p = parts(ch), g = new THREE.Group(), all = new THREE.Group(); g.add(under(1.1), all);
  all.add(join(p.body.concat(p.pack), m));
  const head = join(p.head, m), tail = p.tail.length ? join(p.tail, m) : new THREE.Group(); head.position.y = HEAD; all.add(head, tail);
  const arm = [-1, 1].map((k) => { const a = join(p.arm, m); a.position.set(k * ARM[0], ARM[1], 0); all.add(a); return a; }), leg = [-1, 1].map((k) => { const l = join(p.leg, m); l.position.set(k * 0.27, HIP, 0); all.add(l); return l; });
  let go = 0, phase = 0, t = 0, waving = 0, joy = 0;
  return {
    g,
    wave(s) { waving = s; }, cheer() { joy = 1.2; waving = 1.6; },
    step(dt, speed) {
      t += dt; go += ((speed > 0.05 ? 1 : 0) - go) * Math.min(1, dt * 9); phase += dt * (4 + speed * 1.15); waving = Math.max(0, waving - dt); joy = Math.max(0, joy - dt);
      const s = Math.sin(phase), up = Math.min(1, waving * 4), w = 0.85 * go;
      leg[0].rotation.x = s * w; leg[1].rotation.x = -s * w; arm[0].rotation.set(-s * w * 0.9, 0, -0.32 + 0.05 * Math.sin(t * 2));
      arm[1].rotation.set(s * w * 0.9 * (1 - up), 0, (0.32 - 0.05 * Math.sin(t * 2)) * (1 - up) + up * (2.55 + 0.4 * Math.sin(t * 11)));
      all.position.y = Math.abs(Math.cos(phase)) * 0.13 * go + (joy ? Math.abs(Math.sin(joy * 7.85)) * 0.7 : 0);
      all.scale.y = 1 + 0.012 * Math.sin(t * 2.4) * (1 - go); all.rotation.x = 0.07 * go; head.rotation.set(-0.05 * go, 0.16 * Math.sin(t * 0.9) * (1 - go), 0.05 * s * go); tail.rotation.y = 0.22 * Math.sin(t * 3 + phase * 0.5);
    }
  };
}

/** somebody who stays at one place and waves: { g, tick(t), hello } (hello = true: waves both faster and higher) */
export function friend(ch, m, seed) {
  if (BLENDER.includes(ch.animal)) {                          // waves now and then; hello: waves at once and hops
    const a = lively(Object.assign({ seed }, ch), simpleHero(ch, m), m, false); a.g.scale.setScalar(0.86); let last = null, next = 2 + seed * 1.3, was = false;
    const f = { g: a.g, hello: false, tick(t) { const dt = last === null ? 0.016 : Math.min(0.1, t - last); last = t; if (f.hello && !was) a.cheer(); was = f.hello; if (f.hello) a.wave(0.5); else if ((next -= dt) < 0) { next = 6 + (seed * 2.7) % 5; a.wave(2.2); } a.step(dt, 0); } }; return f;
  }
  const p = parts(ch), g = new THREE.Group(), all = new THREE.Group(), L = p.leg, A = p.arm, off = (list, x, y, r) => list.map(([a, c, q = [0, 0, 0], e = [0, 0, 0], s]) => { const v = new THREE.Vector3(...q).applyEuler(new THREE.Euler(0, 0, r || 0)); return [a, c, [v.x + x, v.y + y, v.z], [e[0], e[1], e[2] + (r || 0)], s]; });
  all.add(join([...p.body, ...p.tail, ...off(p.head, 0, HEAD), ...off(L, -0.27, HIP), ...off(L, 0.27, HIP), ...off(A, -ARM[0], ARM[1], -0.32)], m));
  const arm = join(A, m); arm.position.set(ARM[0], ARM[1], 0); all.add(arm); g.add(under(1), all); g.scale.setScalar(0.86);
  const f = { g, hello: false, tick(t) { const q = t + seed * 1.7, up = f.hello ? 1 : Math.max(0, Math.sin(q * 0.55) * 3 - 2.2); arm.rotation.z = 0.32 + Math.min(1, up) * (2.1 + 0.4 * Math.sin(q * (f.hello ? 11 : 7))); all.position.y = f.hello ? 0.22 * Math.abs(Math.sin(q * 5)) : 0; all.scale.y = 1 + 0.014 * Math.sin(q * 2.2); all.rotation.y = 0.14 * Math.sin(q * 0.7); } };
  return f;
}

/** the dragon of the end-of-unit challenge: sits by the castle, flaps its wings, breathes smoke rings when it is awake */
export function dragon(m, asleep, colour) {
  const c = colour || 0x2f9e44, g = new THREE.Group(), y = 0xf5d547, belly = 0xf3e29a, all = new THREE.Group();
  const body = join([[S(0.95), c, [0, 1.05, 0], [0, 0, 0], [0.95, 1.1, 0.95]], [S(0.72), belly, [0, 0.98, 0.32], [0, 0, 0], [0.9, 1.1, 0.8]], [cone(0.45, 2.1), c, [0.75, 0.32, -1], [-1.75, -0.7, 0]], ...both((k) => [[S(0.42), c, [k * 0.72, 0.4, 0.35], [0, 0, 0], [0.8, 0.9, 1.2]], [S(0.26), shade(c, 0.75), [k * 0.75, 0.16, 0.85], [0, 0, 0], [1, 0.6, 1.4]], [pill(0.15, 0.4), c, [k * 0.72, 1.25, 0.55], [-0.9, 0, k * 0.2]]]), ...[0, 1, 2].map((i) => [cone(0.17, 0.4, 4), y, [0, 1.95 - i * 0.5, -0.62 - i * 0.3], [-0.9, 0, 0]])], m);
  const head = join([[S(0.7), c, [0, 0, 0], [0, 0, 0], [1, 0.9, 0.95]], [S(0.48), tint(c, 0.2), [0, -0.16, 0.6], [0, 0, 0], [1, 0.68, 1]], ...both((k) => [[S(0.06, 8), INK, [k * 0.16, 0.02, 1.02]], [cone(0.12, 0.5), y, [k * 0.32, 0.72, -0.15], [-0.35, 0, -k * 0.25]], ...(asleep ? [[box(0.24, 0.05, 0.05), INK, [k * 0.3, 0.2, 0.6], [0, k * 0.4, k * 0.15]]] : [[S(0.17, 14), 0xffffff, [k * 0.3, 0.22, 0.52]], [S(0.09, 12), INK, [k * 0.31, 0.22, 0.65]]])])], m); head.position.set(0, 2.35, 0.25);
  const wing = [-1, 1].map((k) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.9, 1.5, 2, 1.35); s.quadraticCurveTo(1.55, 0.9, 1.6, 0.35); s.quadraticCurveTo(1.15, 0.5, 0.95, 0); s.quadraticCurveTo(0.5, 0.2, 0, -0.25); const w = join([[new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), 0xe8590c, [0, 0, 0], [0, k > 0 ? 0 : Math.PI, 0]]], m); w.position.set(k * 0.4, 1.5, -0.5); return w; });
  all.add(body, head, ...wing); g.add(under(1.8), all);
  g.userData.tick = (t) => { const f = asleep ? 0.12 : 0.4; wing[0].rotation.y = 0.35 + f * Math.sin(t * (asleep ? 1 : 3)); wing[1].rotation.y = -wing[0].rotation.y; all.scale.y = 1 + 0.02 * Math.sin(t * (asleep ? 1.1 : 2)); head.rotation.set(asleep ? 0.35 + 0.04 * Math.sin(t * 1.1) : 0.05 * Math.sin(t * 1.7), asleep ? 0 : 0.35 * Math.sin(t * 0.6), 0); };
  return g;
}

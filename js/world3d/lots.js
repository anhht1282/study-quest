// 🏘️ Which building every lesson has, and what stands on its roof. LOTS[book][lesson] = [building, object, ...its values]
// (objects: js/world3d/emblems.js). The values are examples of the lesson's topic, never answers to exercises of the book.
import { THREE } from "./engine.js";
import { std, mesh } from "../film3d/core.js";
import { build, dress, house, puff } from "./places.js";
import { emblem } from "./emblems.js";
import { leaves } from "./flora.js";

const up = (x) => x * 0.9, down = (x) => 0.9 - x * 0.8;
const TRIP = [[0, 0], [0.35, 0.6], [0.6, 0.6], [1, 1]], TIME = [[0, 0.3], [0.2, 0.55], [0.4, 0.4], [0.6, 0.8], [0.8, 0.65], [1, 0.95]];
export const LOTS = {
  "7": {
    "1.1": ["works", "thermo", 0.25], "1.2": ["works", "blocks", "−3 × 4"], "1.3": ["works", "stairs", [2, 4, 6]], "1.4": ["works", "share", [6, 6]], "1.5": ["works", "blocks", "1 2 0"], "1.6": ["works", "cubes", 3],
    "2.1": ["works", "blocks", "n + 5"], "2.2": ["works", "machine", "x", "2x + 1", "y"], "2.3": ["works", "blocks", "a a b b a"], "2.4": ["works", "blocks", "3 (x + 2)"], "2.5": ["works", "scales", "x + 3", "8"], "2.6": ["works", "blocks", "x > 4"],
    "3.1": ["works", "blocks", "× 10 100"], "3.2": ["works", "round", "4.78", "4.8"],
    "4.1": ["market", "line", ["0.2", "0.25", "0.3", "0.35"], 1], "4.2": ["market", "blocks", "2.5 + 0.7"], "4.3": ["market", "blocks", "0.6 × 3"], "4.4": ["market", "share", [3, 3, 3]], "4.5": ["market", "tag", "$4.99", "#3fa34d"],
    "5.1": ["studio", "turn360"], "5.2": ["studio", "cross"], "5.3": ["studio", "protractor", 1.05],
    "6.1": ["data", "clip"], "6.2": ["data", "crowd"],
    "7.1": ["market", "bar", [2, 3], [3, 4]], "7.2": ["market", "pie", 3, 4, 1], "7.3": ["market", "area", "⅔ × ½"], "7.4": ["market", "bar", [4, 4], [8, 8]], "7.5": ["market", "pie", 5, 8],
    "8.1": ["studio", "butterfly"], "8.2": ["studio", "circle"], "8.3": ["studio", "twins"], "8.4": ["studio", "solids"],
    "9.1": ["works", "stairs", [1, 2, 3, 4]], "9.2": ["works", "dots", 4], "9.3": ["works", "blocks", "3n + 1"], "9.4": ["works", "machine", "2", "× 3", "6"],
    "10.1": ["market", "grid", 50], "10.2": ["market", "tag", "150%"],
    "11.1": ["data", "machine", "x", "+ 4", "y"], "11.2": ["data", "graph", up], "11.3": ["data", "graph", () => 0.6, [[0.5, 0], [0.5, 1]]], "11.4": ["data", "graph", TRIP],
    "12.1": ["market", "pots", 4, 2], "12.2": ["market", "share", [2, 4]], "12.3": ["market", "cake"],
    "13.1": ["market", "line", ["0", "½", "1"], 1], "13.2": ["market", "spinner", ["#e2503f", "#f2c230", "#2f7fd0", "#3fa34d"]], "13.3": ["market", "dice"],
    "14.1": ["studio", "map"], "14.2": ["studio", "signpost", "3 km", "5 km"], "14.3": ["studio", "shift", "slide"], "14.4": ["studio", "shift", "mirror"], "14.5": ["studio", "shift", "turn"], "14.6": ["studio", "shift", "big"],
    "15.1": ["studio", "area", "1 cm²"], "15.2": ["studio", "area", "1 ha", "#6fae4a"], "15.3": ["studio", "tri"], "15.4": ["studio", "cuboid"], "15.5": ["studio", "net"],
    "16.1": ["data", "clip", "table"], "16.2": ["data", "bars", [[0.9, 1.4], [1.6, 0.8], [0.6, 1.9]], "dual"], "16.3": ["data", "slices", [0.35, 0.25, 0.22, 0.18]], "16.4": ["data", "info"], "16.5": ["data", "bars", [0.7, 1.5, 2, 1.1]], "16.6": ["data", "lens"]
  },
  "8": {
    "1.1": ["works", "tree2"], "1.2": ["works", "blocks", "−6 ÷ 2"], "1.3": ["works", "cubes", 2], "1.4": ["works", "blocks", "2⁵"],
    "2.1": ["works", "blocks", "4n − 1"], "2.2": ["works", "machine", "a", "5a − 3", "p"], "2.3": ["works", "blocks", "x (x + 3)"], "2.4": ["works", "blocks", "2 (3x + 1)"], "2.5": ["works", "scales", "2x + 1", "9"], "2.6": ["works", "blocks", "2 < x ≤ 6"],
    "3.1": ["works", "blocks", "× 0.1 0.01"], "3.2": ["works", "round", "3472", "3500"],
    "4.1": ["market", "line", ["1.2", "1.25", "1.3"], 1], "4.2": ["market", "blocks", "0.4 × 0.7"], "4.3": ["market", "blocks", "6 ÷ 0.2"], "4.4": ["market", "tag", "$9.90"],
    "5.1": ["studio", "parallel"], "5.2": ["studio", "outside"], "5.3": ["studio", "compasses"],
    "6.1": ["data", "clip"], "6.2": ["data", "crowd"],
    "7.1": ["market", "blocks", "0.333…"], "7.2": ["market", "bar", [3, 5], [5, 8]], "7.3": ["market", "pie", 4, 4, 2], "7.4": ["market", "blocks", "3 × 2½"], "7.5": ["market", "blocks", "4 ÷ ⅓"], "7.6": ["market", "pie", 7, 12],
    "8.1": ["studio", "shape", 6, "#8a5bc7", 0], "8.2": ["studio", "circle"], "8.3": ["studio", "solids"],
    "9.1": ["works", "stairs", [1, 3, 5]], "9.2": ["works", "dots", 5], "9.3": ["works", "blocks", "5n − 2"], "9.4": ["works", "machine", "4", "× 2 − 1", "7"],
    "10.1": ["market", "tag", "−20%"], "10.2": ["market", "blocks", "× 1.15"],
    "11.1": ["data", "machine", "x", "3x − 1", "y"], "11.2": ["data", "graph", up, down], "11.3": ["data", "graph", (x) => 0.25 + 0.6 * x], "11.4": ["data", "graph", TRIP],
    "12.1": ["market", "pots", 6, 3], "12.2": ["market", "share", [1, 2, 3]], "12.3": ["market", "cake"],
    "13.1": ["market", "spinner", ["#e2503f", "#e2503f", "#2f7fd0", "#f2c230", "#3fa34d"]], "13.2": ["market", "coin", "50¢"],
    "14.1": ["studio", "rose"], "14.2": ["studio", "segment"], "14.3": ["studio", "shift", "slide"], "14.4": ["studio", "shift", "mirror"], "14.5": ["studio", "shift", "turn"], "14.6": ["studio", "shift", "big"],
    "15.1": ["studio", "signpost", "miles", "km"], "15.2": ["studio", "slant"], "15.3": ["studio", "prism"], "15.4": ["studio", "pnet"],
    "16.1": ["data", "bars", [0.6, 1.4, 2, 1.2, 0.5]], "16.2": ["data", "graph", TIME], "16.3": ["data", "clip", "stem"], "16.4": ["data", "slices", [0.4, 0.3, 0.2, 0.1]], "16.5": ["data", "info"], "16.6": ["data", "lens"]
  },
  s7: {
    "1.1": ["green", "plantcell"], "1.2": ["green", "cell"], "1.3": ["green", "neuron"], "1.4": ["green", "heart"],
    "2.1": ["lab", "particles", "all"], "2.2": ["lab", "ice"], "2.3": ["lab", "particles", "solid"], "2.4": ["station", "rain", "sun"], "2.5": ["lab", "element", "11", "Na"], "2.6": ["lab", "molecule", [["#e2503f", 0, 1.2, 0.5], ["#fbf7ec", -0.7, 0.6, 0.32, 0], ["#fbf7ec", 0.7, 0.6, 0.32, 0]]], "2.7": ["lab", "mix"],
    "3.1": ["power", "weight"], "3.2": ["space", "orbits"], "3.3": ["space", "sunearth"], "3.4": ["space", "tide"], "3.5": ["power", "fire"], "3.6": ["power", "battery", "bulb"], "3.7": ["power", "bulb"],
    "4.1": ["green", "life"], "4.2": ["green", "virus"], "4.3": ["green", "species"], "4.4": ["green", "key"], "4.5": ["green", "tree2"],
    "5.1": ["lab", "compare"], "5.2": ["lab", "bars3"], "5.3": ["lab", "particles", "alloy"], "5.4": ["lab", "funnel"], "5.5": ["lab", "tubes", ["#e2503f", "#f2c230", "#2f7fd0"]], "5.6": ["lab", "ph"],
    "6.1": ["power", "bell"], "6.2": ["power", "echo"], "6.3": ["station", "earthcut"], "6.4": ["station", "volcano"], "6.5": ["space", "eclipse"],
    "7.1": ["green", "microbes"], "7.2": ["green", "chain"], "7.3": ["green", "rot"], "7.4": ["green", "bugs"],
    "8.1": ["lab", "flask", "#8bc34a", 6], "8.2": ["lab", "tubes", ["#e2503f", "#3fa34d", "#8a5bc7"]], "8.3": ["lab", "flask", "#e2503f"], "8.4": ["lab", "flask", "#2f7fd0", 3, 1],
    "9.1": ["power", "battery"], "9.2": ["power", "circuit"], "9.3": ["power", "meter", "A"], "9.4": ["power", "wires"], "9.5": ["power", "bulb", 3]
  },
  s8: {
    "1.1": ["green", "lungs"], "1.2": ["green", "sacs"], "1.3": ["green", "breath"], "1.4": ["green", "power"], "1.5": ["green", "blood"],
    "2.1": ["lab", "cup"], "2.2": ["lab", "crystal"], "2.3": ["lab", "tubes", ["#7cc3f2", "#7cc3f2", "#7cc3f2", "#7cc3f2"]], "2.4": ["lab", "strip"],
    "3.1": ["power", "forces"], "3.2": ["power", "speed"], "3.3": ["power", "graph", TRIP], "3.4": ["power", "lever"], "3.5": ["power", "press"], "3.6": ["power", "depth"], "3.7": ["lab", "spread"],
    "4.1": ["green", "cactus"], "4.2": ["green", "habitats"], "4.3": ["green", "toad"], "4.4": ["green", "fishes"],
    "5.1": ["lab", "atom"], "5.2": ["lab", "coin", "99.9%"], "5.3": ["station", "sunny"], "5.4": ["station", "glacier"], "5.5": ["station", "factory"],
    "6.1": ["power", "mirror"], "6.2": ["power", "bend"], "6.3": ["power", "rainbow", 1], "6.4": ["power", "lights"], "6.5": ["space", "galaxy"], "6.6": ["space", "rock"],
    "7.1": ["green", "plate", "food"], "7.2": ["green", "plate", "groups"], "7.3": ["green", "grow"], "7.4": ["green", "arm"],
    "8.1": ["lab", "fire"], "8.2": ["lab", "cold"], "8.3": ["lab", "fire", "metal"], "8.4": ["lab", "splash"], "8.5": ["lab", "tubes", ["#e2503f", "#e2503f", "#e2503f"], 1],
    "9.1": ["power", "magnet", "bar"], "9.2": ["space", "rose"], "9.3": ["power", "coil"], "9.4": ["power", "magnet"]
  },
  e8: {
    "1.1": ["tale", "cat"], "1.2": ["tale", "figure"], "1.3": ["library", "eagle"], "1.4": ["library", "scroll"], "1.5": ["library", "globe", 1], "1.6": ["library", "wave"],
    "2.1": ["tale", "hut"], "2.2": ["tale", "steps"], "2.3": ["tale", "grow"], "2.4": ["library", "peak"], "2.5": ["library", "elders"], "2.6": ["library", "pair"],
    "3.1": ["library", "isle", "dig"], "3.2": ["library", "isle", "rocks"], "3.3": ["tale", "chest"], "3.4": ["theatre", "stage"], "3.5": ["library", "dune"], "3.6": ["tale", "helix"],
    "4.1": ["library", "screen", "www"], "4.2": ["library", "phone"], "4.3": ["library", "ball8"], "4.4": ["tale", "tower2"], "4.5": ["tale", "maze"], "4.6": ["tale", "door", 0],
    "5.1": ["library", "medal"], "5.2": ["tale", "lens"], "5.3": ["library", "warn"], "5.4": ["library", "hands"], "5.5": ["library", "cape"], "5.6": ["theatre", "clapper"],
    "6.1": ["tale", "monster"], "6.2": ["library", "shadow"], "6.3": ["tale", "giant"], "6.4": ["tale", "boy"], "6.5": ["tale", "monster", "#ee8fb0", 0.7], "6.6": ["tale", "cave"],
    "7.1": ["tale", "pipe"], "7.2": ["tale", "family"], "7.3": ["tale", "talk"], "7.4": ["tale", "bike"], "7.5": ["tale", "boom"], "7.6": ["library", "news"],
    "8.1": ["theatre", "caskets"], "8.2": ["library", "signpost", "A?", "B?"], "8.3": ["library", "scales", "✓", "✗", 0.2], "8.4": ["tale", "signpost", "?", "!"], "8.5": ["library", "glass"], "8.6": ["library", "talk", "#e2503f", "#1f9e97"],
    "9.1": ["tale", "bag"], "9.2": ["tale", "teddy"], "9.3": ["tale", "figure"], "9.4": ["tale", "dawn"], "9.5": ["library", "theend"], "9.6": ["library", "idea"]
  }
};

// ---------------------------------------------------------------- buildings: about 3 wide, 2.2 deep; people are about 1.5 high.
// Walls and roofs are "what:colour" (places.js, build). Every roof ends in a small terrace, where the lesson's object stands.
const PI = Math.PI, box = (w, h, d) => new THREE.BoxGeometry(w, h, d), tube = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n), ball = (r) => new THREE.SphereGeometry(r, 14, 10);
const WOOD = "#6e4a2c", GOLD = "#d9a91f", STEP = "#a79d8e", IRON = "#3b3f46", TRIM = "#f3eee2", EARTH = "#4a3423";
/** a roof with four slopes that ends in a flat top; w, d: at the eaves; in: how far the top lies inside */
function slopes(w, d, h, inn) {
  const a = w / 2, b = d / 2, p = a - inn, q = b - inn * 0.82, V = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b]], T = [[-p, h, q], [p, h, q], [p, h, -q], [-p, h, -q]], P = [];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P.push(...V[i], ...V[j], ...T[j], ...V[i], ...T[j], ...T[i]); } P.push(...V[0], ...V[2], ...V[1], ...V[0], ...V[3], ...V[2]);
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.computeVertexNormals(); return G;
}
/** a thin bar from A to B */
function bar(A, B, r, col) { const a = new THREE.Vector3(...A), b = new THREE.Vector3(...B), g = tube(r, r, a.distanceTo(b), 6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())); const m = a.add(b).multiplyScalar(0.5); return [g, col, m.x, m.y, m.z]; }
const rail = (w, d, y, col) => { const P = [], a = w / 2, b = d / 2, C = [[-a, b], [a, b], [a, -b], [-a, -b]]; C.forEach((p, i) => { const q = C[(i + 1) % 4], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.24)); P.push(bar([p[0], y + 0.24, p[1]], [q[0], y + 0.24, q[1]], 0.018, col)); for (let k = 0; k < n; k++) P.push([tube(k ? 0.009 : 0.022, k ? 0.009 : 0.022, k ? 0.24 : 0.29, 6), col, p[0] + (q[0] - p[0]) * k / n, y + (k ? 0.12 : 0.145), p[1] + (q[1] - p[1]) * k / n]); }); return P; };
/** a hipped roof on a house w × d: eaves, gutter, slopes, ridges, terrace with a railing. Returns [parts, height of the terrace] */
function hip(w, d, y, col, { h = 0.72, inn = 0.72, over = 0.24, edge = TRIM, iron = IRON, floor = "wood:#a98a63" } = {}) {
  const W = w + over * 2, D = d + over * 2, p = W / 2 - inn, q = D / 2 - inn * 0.82, t = y + h;
  return [[[box(W - 0.06, 0.07, D - 0.06), edge, 0, y - 0.03, 0], [slopes(W, D, h, inn), col, 0, y, 0], ...[-1, 1].flatMap((s) => [[box(W + 0.05, 0.05, 0.06), IRON, 0, y - 0.005, s * (D / 2 + 0.02)], [box(0.06, 0.05, D + 0.05), IRON, s * (W / 2 + 0.02), y - 0.005, 0], [tube(0.028, 0.028, y - 0.3, 8), IRON, s * (w / 2 + 0.04), y / 2 + 0.1, d / 2 + 0.03]]),
    ...[-1, 1].flatMap((a) => [-1, 1].map((b) => bar([a * W / 2, y + 0.02, b * D / 2], [a * p, t + 0.01, b * q], 0.035, edge === TRIM ? "#8d5a45" : edge))), [box(p * 2 + 0.1, 0.06, q * 2 + 0.1), edge, 0, t + 0.01, 0], [box(p * 2, 0.02, q * 2), floor, 0, t + 0.05, 0], ...rail(p * 2, q * 2, t + 0.05, iron)], t + 0.06];
}
/** a flat modern roof with a low wall round it */
const flat = (w, d, y, col, cap) => [[[box(w + 0.16, 0.12, d + 0.16), cap, 0, y, 0], [box(w, 0.03, d), "#b9b6ae", 0, y + 0.07, 0], ...[-1, 1].flatMap((s) => [[box(w + 0.1, 0.24, 0.1), col, 0, y + 0.17, s * d / 2], [box(0.1, 0.24, d), col, s * w / 2, y + 0.17, 0], [box(w + 0.16, 0.035, 0.15), cap, 0, y + 0.3, s * d / 2], [box(0.15, 0.035, d + 0.14), cap, s * w / 2, y + 0.3, 0], [tube(0.028, 0.028, y - 0.3, 8), cap, s * (w / 2 + 0.04), y / 2 + 0.1, d / 2 + 0.03]])], y + 0.08];
/** a front door in its frame: panels, handle, light above, steps and a mat */
const door = (col, z, w = 0.62, h = 1.18) => [[box(w + 0.16, h + 0.1, 0.1), TRIM, 0, 0.33 + h / 2, z], [box(w, h, 0.08), "wood:" + col, 0, 0.3 + h / 2, z + 0.03], ...[-1, 1].flatMap((a) => [[box(w * 0.34, h * 0.34, 0.02), col, a * w * 0.22, 0.3 + h * 0.26, z + 0.075], [box(w * 0.34, h * 0.36, 0.02), col, a * w * 0.22, 0.3 + h * 0.70, z + 0.075]]), [ball(0.032), GOLD, w * 0.38, 0.28 + h / 2, z + 0.1],
  [box(w + 0.44, 0.05, 0.34), TRIM, 0, 0.3 + h + 0.13, z + 0.13], [box(w + 0.62, 0.15, 0.36), "block:" + STEP, 0, 0.225, z + 0.2], [box(w + 0.84, 0.15, 0.62), "block:" + STEP, 0, 0.075, z + 0.3], [box(w * 0.85, 0.015, 0.22), "#7a5a3a", 0, 0.306, z + 0.24]];
/** the frame of a window (the glass is in W): w × h, glazing bars, sill and lintel; shut: colour of the shutters; box of flowers below */
const frame = (x, y, z, w, h, { col = TRIM, shut = null, flowers = false, bars = 2, top = STEP } = {}) => [[box(w + 0.1, 0.06, 0.07), col, x, y + h / 2 + 0.03, z + 0.02], [box(w + 0.1, 0.06, 0.07), col, x, y - h / 2 - 0.03, z + 0.02], ...[-1, 1].map((s) => [box(0.06, h + 0.1, 0.07), col, x + s * (w / 2 + 0.03), y, z + 0.02]), ...Array.from({ length: bars - 1 }, (_, i) => [box(0.028, h, 0.05), col, x - w / 2 + w * (i + 1) / bars, y, z + 0.035]), [box(w, 0.028, 0.05), col, x, y + h * 0.12, z + 0.035], [box(w + 0.24, 0.05, 0.15), top, x, y - h / 2 - 0.085, z + 0.05], [box(w + 0.2, 0.1, 0.06), top, x, y + h / 2 + 0.11, z + 0.015],
  ...(shut ? [-1, 1].map((s) => [box(w * 0.36, h + 0.06, 0.035), "wood:" + shut, x + s * (w * 0.68 + 0.08), y, z + 0.03]) : []), ...(flowers ? [[box(w + 0.06, 0.13, 0.15), "wood:#7a5230", x, y - h / 2 - 0.17, z + 0.14], ...Array.from({ length: 9 }, (_, i) => [ball(0.05 + 0.012 * (i % 3)), i % 2 ? ["#e2503f", "#f2c230", "#ee8fb0"][i % 3] : "#4c8a3a", x - w / 2 + 0.03 + w * i / 8.4, y - h / 2 - 0.08 + 0.03 * (i % 2), z + 0.15 + 0.03 * (i % 3 - 1)])] : [])];
const pane = (w, h, x, y, z, ry = 0) => [box(w, h, 0.03), "#ffffff", x, y, z, ry];
const walls = (w, h, d, col, y0 = 0.3, base = "block:#978e80") => [[box(w, h, d), col, 0, y0 + h / 2, 0], [box(w + 0.1, y0, d + 0.1), base, 0, y0 / 2, 0]];
const quoins = (w, h, d, col, y0 = 0.3) => [-1, 1].flatMap((a) => Array.from({ length: Math.round(h / 0.19) }, (_, i) => [box(i % 2 ? 0.2 : 0.13, 0.17, i % 2 ? 0.13 : 0.2), col, a * (w / 2 - (i % 2 ? 0.08 : 0.045)), y0 + 0.095 + i * 0.19, d / 2 - (i % 2 ? 0.045 : 0.08)]));
const chimney = (x, z, y, col = "brick:#a8553f") => [[box(0.34, 1.05, 0.3), col, x, y, z], [box(0.42, 0.07, 0.38), STEP, x, y + 0.53, z], [tube(0.07, 0.09, 0.2, 12), "#b5654a", x, y + 0.66, z]];
const side = (x, w = 0.7, h = 0.66, y = 1.25, z = 0) => [-1, 1].flatMap((s) => [[box(0.06, h + 0.1, w + 0.1), TRIM, s * x, y, z], [box(0.14, 0.05, w + 0.2), STEP, s * (x + 0.03), y - h / 2 - 0.08, z]]), sideW = (x, w = 0.7, h = 0.66, y = 1.25, z = 0) => [-1, 1].map((s) => pane(w, h, s * (x + 0.02), y, z, PI / 2));
const KINDS = {
  // a brick workshop for numbers and algebra
  works: (c) => { const [R, y] = hip(2.9, 2.1, 2.06, "slate:#59626c", { h: 0.62 }); return { P: [...walls(2.9, 1.72, 2.1, "brick:#b4614a"), ...quoins(2.9, 1.72, 2.1, "#dccfb8"), ...door(c, 1.05), ...[-0.98, 0.98].flatMap((x) => frame(x, 1.28, 1.05, 0.66, 0.78, { bars: 3, top: "#d8cfc0" })), ...side(1.45), ...R, ...chimney(-1.1, -0.62, 2.55)], W: [-0.98, 0.98].map((x) => pane(0.66, 0.78, x, 1.28, 1.06)).concat(sideW(1.45)), y, smoke: [-1.1, 3.35, -0.62] }; },
  // a market hall with a striped awning for fractions, decimals, money, ratio and chance
  market: (c) => { const [R, y] = hip(2.9, 1.9, 2.04, "tile:#b5563a", { h: 0.6 }); return { P: [...walls(2.9, 1.7, 1.9, "plaster:#f3e4c2"), ...door("#7c5230", 0.95, 0.6, 1.1), ...[-1, 1].flatMap((s) => Array.from({ length: 7 }, (_, i) => [box(0.135, 0.025, 0.78), i % 2 ? "#fbf7ec" : c, s * 0.93 - 0.405 + i * 0.135, 1.68, 1.28, 0, 0.42])), ...[-1, 1].flatMap((s) => [[box(0.95, 0.02, 0.03), IRON, s * 0.93, 1.52, 1.64], ...[-0.45, 0.45].map((k) => bar([s * 0.93 + k, 1.25, 0.97], [s * 0.93 + k, 1.52, 1.62], 0.012, IRON)), ...[0.44, 0.3].map((h, k) => [box(0.84, 0.16, 0.26), "wood:#8a6238", s * 0.95, h, 1.14 + k * 0.24]), ...Array.from({ length: 18 }, (_, i) => [ball(0.055), ["#d8432f", "#e9b824", "#7fae3c", "#e8842a", "#8c3b6b"][(Math.floor(i / 3) + (s > 0 ? 2 : 0)) % 5], s * 0.95 - 0.34 + Math.floor(i / 3) * 0.135, (i % 3 < 2 ? 0.55 : 0.41) + 0.02 * (i % 2), 1.06 + (i % 3) * 0.14])]), ...[-1, 1].flatMap((s) => frame(s * 0.95, 1.18, 0.95, 0.72, 0.5, { bars: 3 })), ...side(1.45, 0.6, 0.6), ...R], W: [-1, 1].map((s) => pane(0.72, 0.5, s * 0.95, 1.18, 0.96)).concat(sideW(1.45, 0.6, 0.6)), y }; },
  // a white drawing studio with round windows for shapes
  studio: (c) => { const [R, y] = flat(2.9, 2.1, 2.1, "plaster:#f4f1ea", "#5b6470"); return { P: [...walls(2.9, 1.76, 2.1, "plaster:#f4f1ea", 0.28, "#8f979f"), [box(0.9, 1.78, 0.03), "wood:#a9794c", 0, 1.17, 1.06], ...door(c, 1.07, 0.6), ...[-0.95, 0.95].flatMap((x) => [[new THREE.TorusGeometry(0.38, 0.045, 10, 36), "#5b6470", x, 1.28, 1.07], [box(0.72, 0.025, 0.04), "#5b6470", x, 1.28, 1.085], [box(0.025, 0.72, 0.04), "#5b6470", x, 1.28, 1.085]]), ...side(1.45, 0.9, 0.7), ...R], W: [-0.95, 0.95].map((x) => [tube(0.37, 0.37, 0.03, 36), "#ffffff", x, 1.28, 1.06, 0, PI / 2]).concat(sideW(1.45, 0.9, 0.7)), y }; },
  // an office with bands of glass for data and graphs
  data: (c) => { const [R, y] = flat(2.8, 2, 2.18, "#dfe4e8", "#7d858d"); return { P: [...walls(2.8, 1.86, 2, "#dfe4e8", 0.26, "#7d858d"), ...door(c, 1.01, 0.6, 1.02), ...Array.from({ length: 10 }, (_, i) => [box(0.03, 0.44, 0.03), "#7d858d", -1.35 + i * 0.3, 1.78, 1.03]), ...[1.55, 2.01].map((h) => [box(2.9, 0.045, 2.1), "#9aa3ab", 0, h, 0]), ...[-0.95, 0.95].flatMap((x) => frame(x, 0.98, 1.0, 0.72, 0.5, { col: "#7d858d", bars: 2, top: "#9aa3ab" })), [box(0.5, 0.26, 0.36), "#c3c9ce", 1.0, 2.38, -0.68], [tube(0.12, 0.12, 0.03, 16), IRON, 1.0, 2.52, -0.68], ...R], W: [[box(2.83, 0.4, 2.03), "#ffffff", 0, 1.78, 0], ...[-0.95, 0.95].map((x) => pane(0.72, 0.5, x, 0.98, 1.01))], y }; },
  // a laboratory for substances and reactions
  lab: (c) => { const [R, y] = flat(2.9, 2.1, 2.1, "plaster:#f2f5f4", "#1f9e97"); return { P: [...walls(2.9, 1.76, 2.1, "plaster:#f2f5f4", 0.28, "#8f979f"), [box(2.93, 0.12, 2.13), "#1f9e97", 0, 1.86, 0], ...door("#1f9e97", 1.05, 0.6), ...[-0.98, 0.98].flatMap((x, j) => [...frame(x, 1.28, 1.05, 0.74, 0.66, { bars: 2, top: "#c9d1d3" }), [new THREE.ConeGeometry(0.09, 0.18, 16), ["#8a5bc7", "#f08c2e"][j], x - 0.18, 0.99, 1.16], [tube(0.028, 0.028, 0.09, 10), "#e6f0f2", x - 0.18, 1.1, 1.16], [tube(0.045, 0.045, 0.18, 12), ["#3fa34d", "#2f7fd0"][j], x + 0.16, 0.99, 1.16]]), ...side(1.45, 0.9, 0.7), [tube(0.08, 0.08, 1.5, 14), "#aab3b9", 1.16, 2.6, -0.72], [tube(0.15, 0.1, 0.1, 14), "#7d858d", 1.16, 3.36, -0.72], [box(0.5, 0.22, 0.34), "#c3c9ce", 0.66, 2.3, -0.76], ...R], W: [-0.98, 0.98].map((x) => pane(0.74, 0.66, x, 1.28, 1.06)).concat(sideW(1.45, 0.9, 0.7)), y }; },
  // a glasshouse full of plants for living things
  green: (c) => {
    const F = "#f4f5f0", P = [...walls(2.9, 0.42, 2.1, "brick:#b4614a", 0.1, "block:#978e80"), [box(3, 0.05, 2.2), STEP, 0, 0.54, 0], ...door(F, 1.04, 0.6, 1.2)], y = 1.98, h = 0.6, t = y + h, A = 1.5, B = 1.1, p = 0.86, q = 0.56;
    for (let i = 0; i <= 10; i++) { const x = -1.42 + i * 0.284, k = x / 1.42; [-1, 1].forEach((s) => { if (s < 0 || Math.abs(x) > 0.4) P.push([box(0.035, 1.45, 0.045), F, x, 1.27, s * 1.02]); P.push(bar([k * A, y, s * B], [k * p, t, s * q], 0.016, F)); }); }
    for (let i = 1; i < 7; i++) { const z = -1.02 + i * 0.29, k = z / 1.02; [-1, 1].forEach((s) => { P.push([box(0.045, 1.45, 0.035), F, s * 1.42, 1.27, z], bar([s * A, y, k * B], [s * p, t, k * q], 0.016, F)); }); }
    [1.3, 1.98].forEach((h1, j) => P.push(...[-1, 1].flatMap((s) => [[box(j ? 3.04 : 2.9, j ? 0.07 : 0.035, 0.06), j ? c : F, 0, h1, s * (j ? B : 1.02)], [box(0.06, j ? 0.07 : 0.035, j ? 2.24 : 2.08), j ? c : F, s * (j ? A : 1.42), h1, 0]])));
    P.push([box(p * 2 + 0.08, 0.05, q * 2 + 0.08), F, 0, t + 0.01, 0], [box(p * 2, 0.02, q * 2), "wood:#b08f66", 0, t + 0.045, 0], ...rail(p * 2, q * 2, t + 0.05, c));
    [-0.62, 0.5].forEach((z) => P.push([box(2.5, 0.12, 0.34), "wood:#8a6238", 0, 0.62, z], [box(2.44, 0.03, 0.28), EARTH, 0, 0.69, z]));
    Array.from({ length: 12 }, (_, i) => P.push([ball(0.05), ["#d8432f", "#e9b824", "#ee8fb0"][i % 3], -1.1 + i * 0.2, 0.92 + 0.3 * ((i * 5) % 4) / 3, 0.66]));
    const jungle = []; for (let i = 0; i < 9; i++) { const x = -1.12 + i * 0.28; if (Math.abs(x) > 0.2) jungle.push([x, 0.86 + 0.16 * (i % 3), 0.5, 0.17]); jungle.push([x, 0.98 + 0.2 * ((i * 2) % 3), -0.62, 0.23]); }
    return { P, W: [], glass: [slopes(3, 2.2, h, A - p), [0, y, 0]], clear: [2.84, 1.42, 2.04, 1.27], green: [jungle, 12, 0.13], y: t + 0.06 };
  },
  // an engine house for forces, light, sound and electricity
  power: (c) => { const [R, y] = hip(2.9, 2.1, 2.1, "slate:#4b525b", { h: 0.6, edge: "#d9cdb4" }); return { P: [...walls(2.9, 1.78, 2.1, "brick:#8a5f50", 0.28, "block:#6d747c"), ...quoins(2.9, 1.78, 2.1, "#d9cdb4"), ...door("#2d5a4c", 1.05, 0.66, 1.1), ...[-0.98, 0.98].flatMap((x) => [[tube(0.37, 0.37, 0.05, 32), "#d9cdb4", x, 1.42, 1.06, 0, PI / 2], [box(0.74, 0.62, 0.05), "#d9cdb4", x, 1.1, 1.06], [box(0.025, 0.9, 0.03), IRON, x, 1.25, 1.115], [box(0.6, 0.025, 0.03), IRON, x, 1.4, 1.115], [box(0.6, 0.025, 0.03), IRON, x, 1.08, 1.115], [box(0.86, 0.05, 0.14), STEP, x, 0.76, 1.1]]), ...side(1.45, 0.8, 0.8), ...R, ...chimney(1.12, -0.66, 2.75, "brick:#8a5f50"), ...[-1.1, -0.72].flatMap((x) => [[tube(0.02, 0.03, 0.42, 8), IRON, x, 2.5, 1.0], ...[0, 1, 2].map((i) => [tube(0.055, 0.065, 0.035, 14), "#c98a5a", x, 2.52 + i * 0.07, 1.0])])], W: [-0.98, 0.98].flatMap((x) => [[tube(0.29, 0.29, 0.06, 32), "#ffffff", x, 1.42, 1.07, 0, PI / 2], pane(0.58, 0.6, x, 1.12, 1.085)]).concat(sideW(1.45, 0.8, 0.8)), y, smoke: [1.12, 3.55, -0.66] }; },
  // a round observatory for space
  space: (c) => ({ P: [[tube(1.42, 1.42, 1.7, 48), "plaster:#eceff2", 0, 1.13, 0], [tube(1.52, 1.58, 0.28, 48), "block:#7d858d", 0, 0.14, 0], ...door("#27346b", 1.38, 0.62, 1.1), ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI + 0.26; return [box(0.1, 1.7, 0.06), "#dfe4ea", 1.43 * Math.sin(a), 1.13, 1.43 * Math.cos(a), a]; }), [tube(1.62, 1.56, 0.1, 48), "#27346b", 0, 2.02, 0], [tube(0.95, 1.6, 0.62, 48), "slate:#4e7f7a", 0, 2.38, 0], ...Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * PI; return bar([1.6 * Math.sin(a), 2.08, 1.6 * Math.cos(a)], [0.96 * Math.sin(a), 2.7, 0.96 * Math.cos(a)], 0.018, "#6ba39c"); }), [tube(1.0, 1.0, 0.05, 48), "#27346b", 0, 2.7, 0], [tube(0.94, 0.94, 0.02, 48), "#cfd6de", 0, 2.735, 0], [new THREE.TorusGeometry(0.95, 0.018, 8, 48), GOLD, 0, 2.97, 0, 0, PI / 2], ...Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 2 * PI; return [tube(0.01, 0.01, 0.25, 6), GOLD, 0.95 * Math.sin(a), 2.85, 0.95 * Math.cos(a)]; }), ...[-0.85, 0.85, 2.3, -2.3].map((a) => [tube(0.32, 0.32, 0.05, 28), "#8f979f", 1.43 * Math.sin(a), 1.25, 1.43 * Math.cos(a), a, PI / 2])], W: [-0.85, 0.85, 2.3, -2.3].map((a) => [tube(0.26, 0.26, 0.07, 28), "#ffffff", 1.44 * Math.sin(a), 1.25, 1.44 * Math.cos(a), a, PI / 2]), y: 2.75 }),
  // a stone station with instruments for weather and the Earth
  station: (c) => { const [R, y] = flat(2.9, 2.1, 2.08, "block:#b8ad9b", "#6d6558"); return { P: [...walls(2.9, 1.75, 2.1, "block:#b8ad9b", 0.28, "block:#857c6d"), ...door("#2f6fa8", 1.06, 0.62), ...[-0.98, 0.98].flatMap((x) => frame(x, 1.25, 1.05, 0.68, 0.68, { shut: "#2f6fa8", bars: 2, top: "#8d8371" })), ...side(1.45), [tube(0.025, 0.035, 1.5, 8), IRON, -1.18, 2.9, -0.78], [box(0.34, 0.02, 0.02), IRON, -1.18, 3.3, -0.78], [new THREE.ConeGeometry(0.06, 0.16, 4), "#e2503f", -0.96, 3.3, -0.78, 0, 0, -PI / 2], [box(0.26, 0.3, 0.26), "#fbf7ec", 1.14, 2.52, -0.74], ...[0, 1, 2, 3].map((i) => [box(0.3, 0.015, 0.3), "#d8d4c8", 1.14, 2.41 + i * 0.07, -0.74]), ...R], W: [-0.98, 0.98].map((x) => pane(0.68, 0.68, x, 1.25, 1.06)).concat(sideW(1.45)), cups: [-1.18, 3.68, -0.78], y }; },
  // a library with columns for articles, poems and speaking
  library: (c) => { const [R, y] = hip(2.8, 2.05, 2.16, "tile:#9c5a42", { h: 0.56, over: 0.2 }), g = new THREE.Shape([[-1.1, 0], [1.1, 0], [0, 0.5]].map((p) => new THREE.Vector2(...p))); return { P: [[box(2.7, 1.78, 1.7), "plaster:#efe6d3", 0, 1.18, -0.2], [box(3.1, 0.14, 2.4), "block:#cfc4b0", 0, 0.07, 0.05], [box(2.95, 0.15, 2.2), "block:#ddd3c0", 0, 0.215, 0], ...door("#6b3b24", 0.68, 0.7, 1.24), ...[-1.2, -0.62, 0.62, 1.2].flatMap((x) => [[tube(0.085, 0.1, 1.5, 20), "#f6f1e4", x, 1.13, 0.94], ...Array.from({ length: 8 }, (_, i) => [box(0.016, 1.42, 0.016), "#d9d1bf", x + 0.095 * Math.sin(i * 0.785), 1.13, 0.94 + 0.095 * Math.cos(i * 0.785)]), [tube(0.14, 0.15, 0.08, 20), "#f6f1e4", x, 0.35, 0.94], [box(0.3, 0.07, 0.3), "#f6f1e4", x, 1.93, 0.94], [tube(0.14, 0.09, 0.07, 20), "#f6f1e4", x, 1.87, 0.94]]), [box(2.86, 0.16, 0.34), "#e8dfcb", 0, 2.04, 0.94], [new THREE.ExtrudeGeometry(g, { depth: 0.2, bevelEnabled: false }), "plaster:#efe6d3", 0, 2.14, 1.0], ...[-1, 1].map((s) => bar([s * 1.18, 2.14, 1.16], [0, 2.69, 1.16], 0.04, "#d9d1bf")), [tube(0.14, 0.14, 0.03, 24), GOLD, 0, 2.31, 1.21, 0, PI / 2], ...[-0.95, 0.95].flatMap((x) => frame(x, 1.25, 0.65, 0.62, 0.8, { bars: 2 })), ...side(1.35, 0.7, 0.8, 1.25, -0.2), ...R], W: [-0.95, 0.95].map((x) => pane(0.62, 0.8, x, 1.25, 0.66)).concat(sideW(1.35, 0.7, 0.8, 1.25, -0.2)), y }; },
  // a timber house for stories
  tale: (c) => { const [R, y] = hip(2.8, 2.05, 2.04, "tile:#a2492f", { h: 0.84, inn: 0.66, over: 0.3, edge: WOOD }); return { P: [...walls(2.8, 1.74, 2.05, "plaster:#f1e7d2"), ...[1.03, -1.03].flatMap((z) => [...[-1.34, -0.42, 0.42, 1.34].map((x) => [box(0.11, 1.74, 0.05), "wood:" + WOOD, x, 1.17, z]), ...[0.36, 1.97].map((h) => [box(2.8, 0.11, 0.05), "wood:" + WOOD, 0, h, z]), ...[-1, 1].map((s) => [box(0.08, 0.72, 0.045), "wood:" + WOOD, s * 0.88, 0.68, z, 0, 0, s * 1.05])]), ...[-1, 1].flatMap((s) => [-0.95, 0, 0.95].map((z) => [box(0.05, 1.74, 0.11), "wood:" + WOOD, s * 1.41, 1.17, z])), ...door("#7c5230", 1.04), ...[-0.88, 0.88].flatMap((x) => frame(x, 1.42, 1.03, 0.44, 0.54, { col: WOOD, shut: "#3f6b4f", flowers: true, top: WOOD })), ...side(1.41, 0.6, 0.6, 1.35, 0.48), ...R, ...chimney(1.0, -0.66, 2.7)], W: [-0.88, 0.88].map((x) => pane(0.44, 0.54, x, 1.42, 1.045)).concat(sideW(1.41, 0.6, 0.6, 1.35, 0.48)), y, smoke: [1.0, 3.5, -0.66] }; },
  // a theatre for plays and scripts
  theatre: (c) => { const [R, y] = hip(2.9, 2, 2.14, "slate:#6a3a40", { h: 0.6, edge: GOLD, iron: GOLD }); return { P: [...walls(2.9, 1.84, 2, "plaster:#8c2f39", 0.28, "block:#978e80"), ...[-1.3, -0.55, 0.55, 1.3].flatMap((x) => [[tube(0.085, 0.1, 1.55, 20), "#f0e3c0", x, 1.1, 1.12], [box(0.26, 0.08, 0.26), GOLD, x, 1.9, 1.12], [box(0.26, 0.1, 0.26), GOLD, x, 0.33, 1.12]]), ...[-1, 1].flatMap((s) => [[box(0.56, 1.3, 0.03), "#3b1a1e", s * 0.92, 1.1, 1.01], ...[0, 1, 2, 3, 4].map((i) => [tube(0.045, 0.06, 1.24, 10), i % 2 ? "#a61e2a" : "#c92a3a", s * 0.92 - 0.22 + i * 0.11, 1.12, 1.03])]), ...door("#5a2a20", 1.0, 0.66, 1.2), [box(3.0, 0.3, 0.2), "#fbf0cf", 0, 2.02, 1.18], [box(3.06, 0.04, 0.26), GOLD, 0, 2.19, 1.18], [box(3.06, 0.04, 0.26), GOLD, 0, 1.86, 1.18], ...Array.from({ length: 19 }, (_, i) => [ball(0.032), "#ffd34d", -1.42 + i * 0.158, 2.02, 1.3]), ...side(1.45), ...R], W: sideW(1.45), y }; }
};
const SIZE = 0.74;                                       // of the objects on the roofs

/** thin smoke from the chimney */
function smoke([x, y, z], seed) {
  const g = new THREE.Group(), L = [0, 1, 2, 3].map((k) => { const s = puff("#e9ebee", 0, 0.5); g.add(s); return [s, k / 4]; });
  g.userData.tick = (t) => L.forEach(([s, o]) => { const p = (t * 0.16 + o + seed * 0.37) % 1; s.position.set(x + 0.5 * p * p + 0.07 * Math.sin(t + o * 9), y + 1.5 * p, z + 0.1 * p); s.scale.setScalar(0.22 + 0.75 * p); s.material.opacity = 0.34 * Math.min(1, p * 6) * (1 - p); }); g.userData.optional = true; return g;
}
/** the turning cups of a wind meter */
function cups([x, y, z]) { const g = new THREE.Group(); g.add(build([0, 1, 2].flatMap((i) => { const a = i * 2.094; return [bar([0, 0, 0], [0.24 * Math.cos(a), 0, 0.24 * Math.sin(a)], 0.01, IRON), [ball(0.055), "#e2503f", 0.24 * Math.cos(a), 0, 0.24 * Math.sin(a)]]; }))); g.position.set(x, y, z); g.userData.tick = (t) => { g.rotation.y = t * 2.6; }; return g; }

/** the house of a lesson: i = its place in the unit, st = { sign, stars, started } */
export function lot(book, id, i, color, st) {
  const spec = (LOTS[book] || {})[id]; if (!spec) return house(i, color, st);
  const css = "#" + ("000000" + color.toString(16)).slice(-6), K = KINDS[spec[0]](css), g = new THREE.Group(); g.add(build(K.P));
  const lit = st.lamp != null || st.started, glass = () => lit ? std("#ffe2a2", { emissive: "#ffb347", emissiveIntensity: 1.2, roughness: 0.3 }) : std("#4a5a68", { roughness: 0.12, metalness: 0.3 });
  if (K.W.length) { const w = build(K.W); w.material = glass(); g.add(w); if (st.lamp != null) g.userData.panes = w.material; }
  if (K.clear) { const [w, h, d, y] = K.clear, m = mesh(box(w, h, d), std(lit ? "#ffe9b8" : "#d9f0ee", { transparent: true, opacity: 0.28, roughness: 0.08, depthWrite: false }), g, 0, y, 0); m.castShadow = false; }
  if (K.glass) { const m = mesh(K.glass[0], std(lit ? "#ffe9b8" : "#d9f0ee", { transparent: true, opacity: 0.26, roughness: 0.08, depthWrite: false }), g, ...K.glass[1]); m.castShadow = false; }
  if (K.green) { const m = leaves(K.green[0], K.green[1], K.green[2], "#5f9440", 4, 0.1); m.castShadow = false; g.add(m); }
  if (K.smoke) g.add(smoke(K.smoke, i)); if (K.cups) g.add(cups(K.cups));
  const e = emblem(spec.slice(1)); e.scale.multiplyScalar(SIZE); e.position.y = K.y; g.add(e); g.userData.top = dress(g, i, css, st, K.y + 1.55); return g;
}

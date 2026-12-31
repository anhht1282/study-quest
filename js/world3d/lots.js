// 🏘️ Which building every lesson has, and what stands on its roof. LOTS[book][lesson] = [building, object, ...its values]
// (objects: js/world3d/emblems.js). The values are examples of the lesson's topic, never answers to exercises of the book.
import { THREE } from "./engine.js";
import { std, mesh } from "../film3d/core.js";
import { build, dress, house } from "./places.js";
import { emblem } from "./emblems.js";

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

// ---------------------------------------------------------------- buildings: about 3 wide, 2.2 deep, the roof is a flat deck
const PI = Math.PI, box = (w, h, d) => new THREE.BoxGeometry(w, h, d), tube = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n), ball = (r) => new THREE.SphereGeometry(r, 14, 10);
const WOOD = "#6e4a2c", GOLD = "#d9a91f", STEP = "#a79d8e";
const door = (col, z, w = 0.62, h = 1.1) => [[box(w + 0.14, h + 0.1, 0.08), "#4b3423", 0, 0.3 + h / 2, z], [box(w, h, 0.12), col, 0, 0.27 + h / 2, z + 0.02], [ball(0.04), GOLD, w * 0.33, 0.27 + h / 2, z + 0.11], [box(w + 0.4, 0.13, 0.42), STEP, 0, 0.1, z + 0.22]];
const bricks = (w, h, d, col, dark, y0) => { const P = [[box(w, h, d), col, 0, y0 + h / 2, 0]]; for (let r = 0; r < Math.round(h / 0.22); r++) P.push([box(w + 0.012, 0.02, d + 0.012), dark, 0, y0 + 0.11 + r * 0.22, 0]); return P; };
const deck = (w, d, y, col, edge) => [[box(w + 0.3, 0.14, d + 0.3), edge, 0, y, 0], [box(w + 0.12, 0.05, d + 0.12), col, 0, y + 0.09, 0]];
const pane = (w, h, x, y, z, ry = 0) => [box(w, h, 0.06), "#ffffff", x, y, z, ry];
const KINDS = {
  // a brick workshop for numbers and algebra
  works: (c) => ({ P: [...bricks(2.9, 1.75, 2.1, "#b4614a", "#8f4938", 0.28), [box(3.05, 0.3, 2.25), "#8b8378", 0, 0.15, 0], ...door(c, 1.06), ...[-0.98, 0.98].flatMap((x) => [[box(0.72, 0.86, 0.06), WOOD, x, 1.25, 1.06], [box(0.86, 0.09, 0.16), "#d8cfc0", x, 0.79, 1.1]]), ...deck(2.9, 2.1, 2.1, "#c9bda6", c)], W: [-0.98, 0.98].flatMap((x) => [-1, 1].flatMap((a) => [-1, 1].map((b) => pane(0.29, 0.36, x + a * 0.165, 1.25 + b * 0.2, 1.08)))).concat([-1.46, 1.46].map((x) => pane(0.8, 0.7, x, 1.3, 0, PI / 2))), y: 2.22 }),
  // a market hall with a striped awning for fractions, decimals, money, ratio and chance
  market: (c) => ({ P: [[box(2.9, 1.7, 1.9), "#f3e4c2", 0, 1.1, -0.1], [box(3.05, 0.3, 2.1), "#978e80", 0, 0.15, -0.1], ...door("#7c5230", 0.86, 0.6, 1), ...Array.from({ length: 10 }, (_, i) => [box(0.31, 0.06, 0.85), i % 2 ? "#fbf7ec" : c, -1.4 + i * 0.311, 1.72, 1.2, 0, 0.42]), ...[-1, 1].flatMap((s) => [[box(0.85, 0.5, 0.45), WOOD, s * 0.95, 0.5, 1.08], ...Array.from({ length: 6 }, (_, i) => [ball(0.11), ["#e2503f", "#f2c230", "#8bc34a", "#f08c2e"][(i + (s > 0 ? 2 : 0)) % 4], s * 0.95 - 0.27 + (i % 3) * 0.27, 0.82, 0.98 + Math.floor(i / 3) * 0.2])]), ...deck(2.9, 1.9, 2.05, "#d9ccb0", c)].map((q) => q), W: [-1, 1].map((s) => pane(0.75, 0.45, s * 0.95, 1.25, 0.87)).concat([-1.46, 1.46].map((x) => pane(0.7, 0.6, x, 1.3, -0.1, PI / 2))), y: 2.17 }),
  // a white drawing studio with a round window for shapes
  studio: (c) => ({ P: [[box(2.9, 1.8, 2.1), "#f4f1ea", 0, 1.15, 0], [box(3, 0.28, 2.2), "#8f979f", 0, 0.14, 0], ...[-1.42, 1.42].map((x) => [box(0.12, 1.8, 2.16), c, x, 1.15, 0]), ...door(c, 1.06, 0.6), ...[-0.95, 0.95].flatMap((x) => [[new THREE.TorusGeometry(0.37, 0.06, 8, 28), "#5b6470", x, 1.3, 1.07]]), ...deck(2.9, 2.1, 2.12, "#dfe5e8", "#5b6470")], W: [-0.95, 0.95].map((x) => [tube(0.36, 0.36, 0.06, 28), "#ffffff", x, 1.3, 1.06, 0, PI / 2]).concat([-1.49, 1.49].map((x) => pane(0.9, 0.7, x, 1.3, 0, PI / 2))), y: 2.24 }),
  // an office with bands of glass for data and graphs
  data: (c) => ({ P: [[box(2.8, 1.9, 2), "#dfe4e8", 0, 1.2, 0], [box(3, 0.26, 2.2), "#7d858d", 0, 0.13, 0], ...door(c, 1.02, 0.6, 0.95), ...[0.95, 1.5].map((y) => [box(2.86, 0.07, 2.06), "#7d858d", 0, y + 0.26, 0]), ...deck(2.8, 2, 2.2, "#c9d2d8", c)], W: [[box(2.84, 0.4, 2.04), "#ffffff", 0, 1.76, 0], ...[-0.95, 0.95].map((x) => pane(0.8, 0.42, x, 1.0, 1.01))], y: 2.32 }),
  // a laboratory for substances and reactions
  lab: (c) => ({ P: [[box(2.9, 1.8, 2.1), "#f2f5f4", 0, 1.15, 0], [box(3, 0.28, 2.2), "#8f979f", 0, 0.14, 0], [box(2.94, 0.2, 2.14), "#1f9e97", 0, 1.9, 0], ...door("#1f9e97", 1.06, 0.6), ...[-0.98, 0.98].flatMap((x, j) => [[box(0.86, 0.06, 0.2), "#8f979f", x, 0.86, 1.12], [new THREE.ConeGeometry(0.15, 0.3, 14), ["#8a5bc7", "#f08c2e"][j], x - 0.2, 1.04, 1.14], [tube(0.05, 0.05, 0.14, 10), "#e6f0f2", x - 0.2, 1.23, 1.14], [tube(0.08, 0.08, 0.28, 12), ["#3fa34d", "#2f7fd0"][j], x + 0.18, 1.03, 1.14]]), [tube(0.13, 0.13, 1.3, 14), "#aab3b9", -1.62, 1.6, -0.6], [tube(0.2, 0.2, 0.1, 14), "#7d858d", -1.62, 2.28, -0.6], ...deck(2.9, 2.1, 2.12, "#d5dcdd", "#7d858d")], W: [-0.98, 0.98].map((x) => pane(0.82, 0.7, x, 1.28, 1.06)).concat([-1.46, 1.46].map((x) => pane(0.9, 0.7, x, 1.3, 0.1, PI / 2))), y: 2.24 }),
  // a glasshouse full of plants for living things
  green: (c) => ({ P: [[box(2.9, 0.55, 2.1), "#b4614a", 0, 0.3, 0], ...[-1.4, -0.45, 0.45, 1.4].flatMap((x) => [-1.02, 1.02].map((z) => [box(0.09, 1.6, 0.09), "#fbf7ec", x, 1.35, z])), ...[1.4, 2.08].flatMap((y) => [[box(2.9, 0.07, 0.09), "#fbf7ec", 0, y, 1.02], [box(2.9, 0.07, 0.09), "#fbf7ec", 0, y, -1.02], [box(0.09, 0.07, 2.1), "#fbf7ec", 1.42, y, 0], [box(0.09, 0.07, 2.1), "#fbf7ec", -1.42, y, 0]]), ...door("#fbf7ec", 1.04, 0.62, 1.2), ...Array.from({ length: 16 }, (_, i) => [ball(0.27 + 0.05 * (i % 3)), ["#3fa34d", "#6fae4a", "#2f7d3b"][i % 3], -1.12 + (i % 8) * 0.32, 0.85 + 0.35 * ((i * 5) % 4) / 2, i < 8 ? 0.62 : -0.5]), ...Array.from({ length: 6 }, (_, i) => [ball(0.09), ["#e2503f", "#f2c230", "#ee8fb0"][i % 3], -1.1 + i * 0.44, 1.05 + 0.2 * (i % 2), 0.88]), ...deck(2.9, 2.1, 2.12, "#e4eee2", c)], W: [], clear: [2.86, 1.45, 2.06, 1.35], y: 2.24 }),
  // an engine house for forces, light, sound and electricity
  power: (c) => ({ P: [...bricks(2.9, 1.8, 2.1, "#7d6a62", "#5f4f49", 0.26), [box(3.05, 0.28, 2.25), "#6d747c", 0, 0.14, 0], ...door(GOLD, 1.06, 0.66, 1.05), ...[-0.98, 0.98].flatMap((x) => [[tube(0.36, 0.36, 0.07, 24), "#e9dfcb", x, 1.45, 1.06, 0, PI / 2], [box(0.72, 0.62, 0.07), "#e9dfcb", x, 1.12, 1.06]]), ...[-1.25, 1.25].flatMap((x) => [tube(0.05, 0.05, 0.5, 8), 0].slice(0, 1).map((g) => [g, "#4b5058", x, 2.42, -0.85]).concat([0, 1, 2].map((i) => [tube(0.13, 0.13, 0.06, 14), "#c98a5a", x, 2.35 + i * 0.12, -0.85]))), ...deck(2.9, 2.1, 2.12, "#b9b2aa", "#3f454d")], W: [-0.98, 0.98].flatMap((x) => [[tube(0.29, 0.29, 0.1, 24), "#ffffff", x, 1.45, 1.06, 0, PI / 2], pane(0.58, 0.6, x, 1.13, 1.08)]).concat([-1.47, 1.47].map((x) => pane(0.8, 0.8, x, 1.25, 0, PI / 2))), y: 2.24 }),
  // a round observatory for space
  space: (c) => ({ P: [[tube(1.45, 1.5, 1.75, 36), "#eceff2", 0, 1.12, 0], [tube(1.6, 1.65, 0.28, 36), "#7d858d", 0, 0.14, 0], [tube(1.49, 1.49, 0.16, 36), "#27346b", 0, 1.86, 0], ...door("#27346b", 1.42, 0.62, 1.05), ...Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI + 0.35; return [ball(0.055), GOLD, 1.52 * Math.sin(a), 1.86, 1.52 * Math.cos(a)]; }), [tube(1.62, 1.62, 0.14, 36), "#27346b", 0, 2.08, 0], [tube(1.5, 1.5, 0.05, 36), "#cfd6de", 0, 2.17, 0]], W: [-0.85, 0.85, 2.3, -2.3].map((a) => [tube(0.27, 0.27, 0.08, 22), "#ffffff", 1.47 * Math.sin(a), 1.25, 1.47 * Math.cos(a), a, PI / 2]), y: 2.2 }),
  // a stone station with instruments for weather and the Earth
  station: (c) => ({ P: [[box(2.9, 1.75, 2.1), "#b8ad9b", 0, 1.13, 0], ...Array.from({ length: 22 }, (_, i) => [box(0.38, 0.2, 0.06), ["#a2977f", "#c9bfae", "#93897a"][i % 3], -1.2 + ((i * 7) % 9) * 0.3, 0.45 + Math.floor(i / 5) * 0.34, 1.04]), [box(3.05, 0.28, 2.25), "#857c6d", 0, 0.14, 0], ...door("#2f6fa8", 1.07, 0.62), ...[-0.98, 0.98].map((x) => [box(0.8, 0.8, 0.09), "#fbf7ec", x, 1.25, 1.06]), [tube(0.04, 0.05, 1.7, 8), "#4b5058", -1.3, 2.95, -0.85], ...[0, 1, 2].flatMap((i) => { const a = i * 2.1; return [[box(0.42, 0.03, 0.03), "#4b5058", -1.3 + 0.2 * Math.cos(a), 3.8, -0.85 - 0.2 * Math.sin(a), a], [ball(0.1), "#e2503f", -1.3 + 0.42 * Math.cos(a), 3.8, -0.85 - 0.42 * Math.sin(a)]]; }), ...deck(2.9, 2.1, 2.08, "#d6cdbd", "#6d6558")], W: [-0.98, 0.98].flatMap((x) => [-1, 1].map((s) => pane(0.31, 0.66, x + s * 0.18, 1.25, 1.09))).concat([-1.46, 1.46].map((x) => pane(0.8, 0.7, x, 1.25, 0, PI / 2))), y: 2.2 }),
  // a library with columns for articles, poems and speaking
  library: (c) => ({ P: [[box(2.7, 1.75, 1.7), "#efe6d3", 0, 1.17, -0.2], [box(3.1, 0.14, 2.4), "#cfc4b0", 0, 0.07, 0.05], [box(2.95, 0.14, 2.2), "#ddd3c0", 0, 0.21, 0], ...door("#6b3b24", 0.68, 0.72, 1.2), ...[-1.2, -0.62, 0.62, 1.2].flatMap((x) => [[tube(0.11, 0.13, 1.6, 18), "#fbf7ec", x, 1.1, 0.92], [box(0.32, 0.1, 0.32), "#fbf7ec", x, 0.34, 0.92], [box(0.32, 0.1, 0.32), "#fbf7ec", x, 1.94, 0.92]]), ...[-0.95, 0.95].flatMap((x) => [0, 1, 2, 3, 4].map((i) => [box(0.09, 0.42, 0.1), ["#a61e2a", "#2f6fa8", "#3f7d4a", "#c98a2e", "#6a4fb8"][i], x - 0.22 + i * 0.11, 1.12, 0.68])), ...deck(2.75, 2.05, 2.08, "#e6dcc8", c)], W: [-0.95, 0.95].map((x) => pane(0.72, 0.85, x, 1.25, 0.66)).concat([-1.36, 1.36].map((x) => pane(0.8, 0.8, x, 1.25, -0.2, PI / 2))), y: 2.2 }),
  // a timber house for stories
  tale: (c) => ({ P: [[box(2.8, 1.75, 2.05), "#f1e7d2", 0, 1.15, 0], [box(2.95, 0.3, 2.2), "#978e80", 0, 0.15, 0], ...[1.04, -1.04].flatMap((z) => [...[-1.34, -0.45, 0.45, 1.34].map((x) => [box(0.12, 1.75, 0.06), WOOD, x, 1.15, z]), [box(2.8, 0.12, 0.06), WOOD, 0, 1.95, z], ...[-1, 1].map((s) => [box(0.09, 0.8, 0.05), WOOD, s * 0.9, 0.62, z, 0, 0, s * 1])]), ...door("#7c5230", 1.05), ...[-0.9, 0.9].map((x) => [box(0.64, 0.66, 0.07), WOOD, x, 1.42, 1.05]), ...[-1, 1].flatMap((s) => Array.from({ length: 9 }, (_, i) => [box(0.31, 0.08, 0.5), i % 2 ? "#8a4a34" : "#a2492f", -1.28 + i * 0.32, 2.02, s * 1.2, 0, s * 0.5])), ...deck(2.7, 1.9, 2.12, "#a9825a", "#6f4a3c")], W: [-0.9, 0.9].flatMap((x) => [-1, 1].flatMap((a) => [-1, 1].map((b) => pane(0.24, 0.25, x + a * 0.14, 1.42 + b * 0.145, 1.07)))).concat([-1.41, 1.41].map((x) => pane(0.7, 0.6, x, 1.35, 0, PI / 2))), y: 2.24 }),
  // a theatre for plays and scripts
  theatre: (c) => ({ P: [[box(2.9, 1.8, 2), "#8c2f39", 0, 1.15, -0.05], [box(3.1, 0.28, 2.3), "#978e80", 0, 0.14, 0], ...[-1.3, 1.3].flatMap((x) => [[tube(0.13, 0.15, 1.7, 18), GOLD, x, 1.1, 1.02]]), ...[-1, 1].flatMap((s) => [0, 1, 2].map((i) => [tube(0.13, 0.18, 1.5, 12), i % 2 ? "#a61e2a" : "#c92a3a", s * (0.95 - i * 0.22), 1.05, 0.98])), ...door("#3b1a1e", 0.96, 0.7, 1.2), [box(2.95, 0.36, 0.2), "#fbf0cf", 0, 1.9, 1.08], ...Array.from({ length: 11 }, (_, i) => [ball(0.055), "#ffd34d", -1.35 + i * 0.27, 1.9, 1.2]), ...deck(2.9, 2.05, 2.15, "#c9a97a", GOLD)], W: [-1.46, 1.46].map((x) => pane(0.7, 0.7, x, 1.3, 0, PI / 2)), y: 2.27 })
};

/** the house of a lesson: i = its place in the unit, st = { sign, stars, started } */
export function lot(book, id, i, color, st) {
  const spec = (LOTS[book] || {})[id]; if (!spec) return house(i, color, st);
  const css = "#" + ("000000" + color.toString(16)).slice(-6), K = KINDS[spec[0]](css), g = new THREE.Group(); g.add(build(K.P));
  const lit = st.lamp != null || st.started, glass = () => lit ? std("#ffe2a2", { emissive: "#ffb347", emissiveIntensity: 1.2, roughness: 0.3 }) : std("#4a5a68", { roughness: 0.12, metalness: 0.3 });
  if (K.W.length) { const w = build(K.W); w.material = glass(); g.add(w); if (st.lamp != null) g.userData.panes = w.material; }
  if (K.clear) { const [w, h, d, y] = K.clear, m = mesh(box(w, h, d), std(lit ? "#ffe9b8" : "#d9f0ee", { transparent: true, opacity: 0.28, roughness: 0.08, depthWrite: false }), g, 0, y, 0); m.castShadow = false; }
  const e = emblem(spec.slice(1)); e.position.y = K.y; g.add(e); g.userData.top = dress(g, i, css, st, K.y + 2.05); return g;
}

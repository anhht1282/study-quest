// 🧊 Concept models: finds the file a model lives in (by the prefix of its id) and builds it.
// Each group is loaded only when one of its models is shown. Writing models: WORLD_GUIDE.md
import { THREE } from "./engine.js";

const FILES = { ma: "models-math-a.js", mb: "models-math-b.js", sc: "models-sci.js", s8: "models-sci8.js", en: "models-eng.js" };

/** resolves to the model's THREE.Group, or null when it does not exist or cannot be built */
export function loadModel(id) {
  const file = FILES[String(id || "").split("-")[0]];
  if (!file) return Promise.resolve(null);
  return import("./" + file).then(function (mod) {
    const make = mod.MODELS && mod.MODELS[id];
    return make ? fit(make()) : null;
  }).catch(function (e) {
    console.warn("MathQuest: 3D model unavailable", id, e);
    return null;
  });
}

/**
 * Models are written to stay inside radius 3.2 × height 6.5 but many are smaller; this plays one loop quickly,
 * measures the room the model really uses and enlarges it to fill the pedestal (never shrinks, at most ×1.7).
 */
function fit(g) {
  const ticks = [], box = new THREE.Box3();
  g.traverse(function (x) { if (typeof x.userData.tick === "function") ticks.push(x.userData.tick); });
  let r = 0.5, h = 0.5;
  for (let t = 0; t <= 16; t += 0.8) {
    ticks.forEach(function (fn) { fn(t, 0.05); });
    g.updateMatrixWorld(true);
    box.setFromObject(g);
    if (!isFinite(box.max.y)) continue;
    h = Math.max(h, box.max.y);
    r = Math.max(r, Math.abs(box.max.x), Math.abs(box.min.x), Math.abs(box.max.z), Math.abs(box.min.z));
  }
  const k = Math.min(1.7, 3.45 / r, 6.6 / h);
  if (k > 1.04) g.scale.setScalar(k);
  return g;
}

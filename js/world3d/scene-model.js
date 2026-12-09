// 🧊 One concept model on its pedestal, to turn and zoom (opened from a lesson).
// desc: { model, color, ambience, onLost() }
import { createEngine, THREE } from "./engine.js";
import { sky, cyl, torus, fireflies, resetKit } from "./kit.js";
import { loadModel } from "./models.js";

export function pedestal(color) {
  const g = new THREE.Group();
  g.add(cyl(3.7, 4, 0.5, 0xf2ead8, 0, 0.25, 0, 20), cyl(3.3, 3.3, 0.52, color, 0, 0.26, 0, 20));
  const ring = torus(3.75, 0.07, 0xfff2a8, 0, 0.52, 0, { glow: true, key: "pedestal" });
  ring.rotation.x = Math.PI / 2;
  ring.userData.tick = function (t) { ring.scale.setScalar(1 + Math.sin(t * 1.6) * 0.012); };
  g.add(ring);
  return g;
}

export function mount(canvas, labelsEl, desc) {
  resetKit();
  const engine = createEngine(canvas, labelsEl, { dist: 17, minDist: 6, maxDist: 26, polar: 1.12, azimuth: 0.35, onLost: desc.onLost });
  engine.cam.target.set(0, 3.6, 0);
  sky(engine, desc.ambience.time, 90);
  engine.add(pedestal(desc.color || 0x7a5cc7));
  engine.add(fireflies(40, 7, 1, 0xfff2a8, 0.16, 21));
  loadModel(desc.model).then(function (g) {
    if (!g || engine.disposed) return;
    g.position.y = 0.52;
    engine.add(g);
  });
  engine.start();
  return { dispose: engine.dispose };
}

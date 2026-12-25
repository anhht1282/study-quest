// 🧰 Helpers for the real objects on the map (js/world3d/things/<book>.js).
import { THREE } from "../engine.js";
import { real, mesh } from "../../film3d/core.js";
import "../nature.js";                                 // its looks: mapStone, mapLeaf, mapLand

/** scales and moves an object so that it stands on y = 0 in the middle, h high and at most w wide */
export function fit(o, h, w = 5) {
  const g = new THREE.Group(); g.add(o); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), k = Math.min(h / s.y, w / Math.max(s.x, s.z));
  const i = new THREE.Group(); i.add(o); i.scale.setScalar(k); i.position.set(-c.x * k, -b.min.y * k, -c.z * k); g.add(i); return g;
}
export const stone = () => real("mapStone", "#cfc4b0", { roughness: 0.8 });
/** a low round plinth */
export const plinth = (parent, r, h) => { const o = mesh(new THREE.LatheGeometry([[0, h], [r * 0.93, h], [r * 0.97, h - 0.04], [r * 0.97, h - 0.12], [r * 0.9, h - 0.16], [r * 0.9, 0.16], [r, 0.12], [r, 0]].reverse().map((q) => new THREE.Vector2(...q)), 64), stone(), parent); return o; };
/** an object on a plinth: height, radius of the plinth, object */
export const on = (h, r, inner) => { const g = new THREE.Group(); plinth(g, r, h); inner.position.y += h; g.add(inner); return g; };


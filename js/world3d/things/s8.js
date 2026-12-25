// 🫁 Science 8: the real object that stands for each unit. T[unit](u) -> { g, tick(t)?, y? }; u: the light of the scene (u.uSun).
import { THREE } from "../engine.js";
import { real, mesh, cyl, sphere, std, V, beaker } from "../../film3d/core.js";
import { fit, on } from "./kit.js";

export const T = {
  /** lungs */
  async 1() {
    const { loadParts } = await import("../../film3d/body.js"), P = await loadParts("anatomy.bin"), g = new THREE.Group(), lung = () => real("lung", "#e8949a", { roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.28 });
    const pick = (re, m) => Object.keys(P).filter((k) => re.test(k)).forEach((k) => { mesh(P[k], m(), g); });
    pick(/lung/i, lung); pick(/trachea|bronch|airway/i, () => real("cartilage", "#e4e0d2", { roughness: 0.35, clearcoat: 0.4 })); pick(/^heart/i, () => real("heart", "#b5322c", { roughness: 0.35, clearcoat: 0.5 }));
    const f = fit(g, 4.0), o = on(0.7, 1.5, f); return { g: o, tick(t) { const s = 1 + 0.02 * Math.sin(t * 1.5); f.scale.set(s, 1 + 0.008 * Math.sin(t * 1.5), s * s); } };
  },
  /** solution */
  async 2() {
    const g = new THREE.Group(), b = beaker(0.8, 1.9, { liquid: "#0f62d8", opacity: 0.96 }); b.fill(1.35); g.add(b.g); const cu = new THREE.MeshPhysicalMaterial({ color: "#1766c8", roughness: 0.15, clearcoat: 1 });
    [[1.25, 0.5, 0.26], [1.05, 0.9, 0.2], [1.5, 0.85, 0.16], [-1.15, 0.65, 0.22], [-0.95, 0.95, 0.15]].forEach(([x, z, s], i) => { const c = mesh(new THREE.OctahedronGeometry(s, 0), cu, g, x, s * 0.6, z); c.scale.set(1, 0.8, 1.3); c.rotation.set(0.3 * i, i, 0.2); });
    return { g: on(0.5, 2.2, fit(g, 4.3, 5.4)) };
  },
  /** tram */
  async 3() { const { tram } = await import("../../film3d/s8-3-3.js"), o = tram(), g = new THREE.Group(), st = std("#7d8288", { metalness: 0.9, roughness: 0.35 }); g.add(o.g); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.05, 0.05, 3.6), st, g, s * 0.33, -0.025, 0); g.rotation.y = 0.9; const w = new THREE.Group(); w.add(g); return { g: fit(w, 3.4, 5.6), y: 0.22 }; },
  /** pond */
  async 4() {
    const { osprey } = await import("../../film3d/s8-4-4.js"), g = new THREE.Group(), R = 2.3; mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: "#1d5a5c", roughness: 0.06, metalness: 0.1, clearcoat: 1 }), g, 0, 0.32, 0);
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, s = 0.24 + 0.12 * Math.sin(i * 5.1), o = mesh(sphere(s, 14, 10), real("mapStone", "#9c9488", { roughness: 0.9 }), g, Math.cos(a) * R, 0.26, Math.sin(a) * R); o.scale.y = 0.7; }
    const reed = std("#5f7f34"), head = std("#5b3a20", { roughness: 0.9 }); for (let i = 0; i < 34; i++) { const a = 2.4 + (i % 17) * 0.1, r = 1.55 + 0.45 * Math.sin(i * 7.3), h = 1.3 + 0.7 * Math.abs(Math.sin(i * 3.7)), o = mesh(cyl(0.012, 0.035, h, 5), reed, g, Math.cos(a) * r, 0.3 + h / 2, Math.sin(a) * r); o.rotation.set(0.12 * Math.sin(i), 0, 0.14 * Math.cos(i * 2)); if (i % 4 === 0) mesh(cyl(0.06, 0.06, 0.34, 8), head, g, Math.cos(a) * r, 0.3 + h, Math.sin(a) * r); }
    const lp = std("#4e8a3a", { roughness: 0.5, side: THREE.DoubleSide }); [[0.7, 0.9, 0.42], [1.2, 0.1, 0.34], [0.2, 1.5, 0.3], [-0.5, 1.1, 0.36]].forEach(([x, z, r], i) => { const o = mesh(new THREE.CircleGeometry(r, 26, 0.3, 5.8).rotateX(-Math.PI / 2), lp, g, x, 0.335, z); o.rotation.y = i * 2; });
    const post = mesh(cyl(0.13, 0.16, 1.7, 14), real("wood", "#8a6a48", { roughness: 0.9 }), g, 0.1, 1.1, -0.5), b = fit(osprey(), 2.2); b.position.set(0.1, 1.93, -0.5); b.rotation.y = 0.5; g.add(b); return { g };
  },
  /** earth */
  async 5(u) {
    const { makeEarth } = await import("../../film3d/eclipse.js"), g = new THREE.Group(), E = makeEarth(1.75), br = real("brass", "#d3a349", { metalness: 1, roughness: 0.28 }); E.halo.visible = false; E.u.uSun.value.copy(u.uSun.value).multiplyScalar(400); E.u.uAmb.value = 0.16; const ax = new THREE.Group(); ax.position.y = 2.75; ax.rotation.z = -0.41; ax.add(E.g); g.add(ax);
    mesh(new THREE.TorusGeometry(1.95, 0.055, 14, 80, Math.PI), br, ax).rotation.z = Math.PI / 2; for (const s of [-1, 1]) mesh(sphere(0.1), br, ax, 0, 1.93 * s, 0); mesh(new THREE.LatheGeometry([[0, 0], [1.1, 0], [1.1, 0.1], [0.7, 0.2], [0.2, 0.35], [0.12, 0.6], [0.12, 0.92], [0, 0.95]].map((q) => new THREE.Vector2(...q)), 48), br, g, -0.35, 0, 0);
    return { g: on(0.35, 1.7, g), tick(t) { E.ball.rotation.y = t * 0.12; } };
  },
  /** telescope */
  async 6() {
    const g = new THREE.Group(), br = real("brass", "#d3a349", { metalness: 1, roughness: 0.26 }), wd = real("wood", "#7a4a2a", { roughness: 0.5, clearcoat: 0.4 }), tubeG = new THREE.Group(); tubeG.position.set(0, 2.55, 0); tubeG.rotation.z = 0.55; g.add(tubeG);
    const L = (p, m) => { const o = mesh(new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), 48), m, tubeG); o.rotation.z = -Math.PI / 2; return o; };
    L([[0.30, -0.6], [0.32, -0.55], [0.32, 1.7], [0.30, 1.72]], wd); L([[0.27, 1.72], [0.38, 1.72], [0.40, 1.78], [0.40, 2.15], [0.36, 2.17], [0.34, 2.1]], br); L([[0.34, -0.72], [0.34, -0.56], [0.36, -0.54]], br); L([[0, -0.72], [0.34, -0.72]], br); L([[0.18, -1.5], [0.2, -1.48], [0.2, -0.72]], br); L([[0.1, -1.72], [0.15, -1.7], [0.15, -1.5], [0.2, -1.48]], br);
    const lens = L([[0, 2.0], [0.2, 1.98], [0.35, 1.9]], new THREE.MeshPhysicalMaterial({ color: "#9fc4e8", roughness: 0.02, metalness: 0.2, clearcoat: 1 })); lens.castShadow = false;
    mesh(cyl(0.16, 0.2, 0.35, 24), br, g, 0, 2.2, 0); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, A = V(0, 2.15, 0), B = V(Math.cos(a) * 1.15, 0.03, Math.sin(a) * 1.15), o = mesh(cyl(0.075, 0.05, A.distanceTo(B), 14), wd, g); o.position.copy(A).lerp(B, 0.5); o.quaternion.setFromUnitVectors(V(0, -1, 0), B.clone().sub(A).normalize()); mesh(sphere(0.07), br, g, B.x, 0.05, B.z); }
    return { g: on(0.3, 1.8, fit(g, 4.0, 4.6)) };
  },
  /** apple */
  async 7() { const { apple } = await import("../../film3d/s8-7-4.js"), g = new THREE.Group(); apple(g); return { g: on(0.5, 1.7, fit(g, 3.1, 3.6)) }; },
  /** burner */
  async 8() {
    const { burner, tripod, steam } = await import("../../film3d/heating.js"), g = new THREE.Group(), b = burner(), k = beaker(0.55, 1.1, { liquid: "#e88a1a", opacity: 0.95 }), st = steam(18, 0.35, 1.2, 0.5); g.add(b.g, tripod()); k.fill(0.7); k.g.position.y = 1.55; g.add(k.g); st.g.position.y = 2.4; const f = new THREE.Group(); g.add(st.g); b.g.traverse((m) => { if (m.isMesh && m.geometry.type === "TubeGeometry") m.visible = false; }); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.2, 0.27, 0), V(0.5, 0.25, 0.05), V(0.95, 0.08, 0.35), V(0.9, 0.07, 1.0), V(0.2, 0.07, 1.25), V(-0.55, 0.07, 1.1)]), 60, 0.055, 12), std("#e0702a", { roughness: 0.6 }), g); g.scale.setScalar(1.45); f.add(g); return { g: on(0.3, 2.3, f), tick(t) { b.set(t, 1); st.set(t, 0.7); } };
  },
  /** magnet */
  async 9() {
    const g = new THREE.Group(), red = new THREE.MeshPhysicalMaterial({ color: "#c8201c", roughness: 0.32, clearcoat: 0.6 }), st = std("#c9ced4", { metalness: 1, roughness: 0.22 }), s = new THREE.Shape(); s.absarc(0, 0, 1.25, 0, Math.PI); s.lineTo(-1.25, -1.35); s.lineTo(-0.62, -1.35); s.lineTo(-0.62, 0); s.absarc(0, 0, 0.62, Math.PI, 0, true); s.lineTo(0.62, -1.35); s.lineTo(1.25, -1.35); s.closePath();
    const o = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 40 }), red, g, 0, 1.95, -0.3); void o; for (const x of [-0.935, 0.935]) mesh(new THREE.BoxGeometry(0.75, 0.5, 0.72), st, g, x, 0.4, 0);
    const pin = std("#aeb6bd", { metalness: 0.9, roughness: 0.3 }); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.16 + 0.3 * ((i * 0.618) % 1), q = mesh(cyl(0.018, 0.018, 0.34, 6), pin, g, (i % 2 ? 0.935 : -0.935) + Math.cos(a) * r, 0.05 + 0.1 * ((i * 0.37) % 1), Math.sin(a) * r); q.rotation.set(1.2 * Math.sin(i), i, 1.1); }
    const { compass } = await import("../../film3d/s8-9-1.js"), c = compass(g, 0.55, true); c.g.position.set(1.5, 0.05, 1.25); return { g: on(0.45, 2.1, fit(g, 3.7, 4.2)) };
  }
};

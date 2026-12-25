// The real chest for the breathing films. Anatomy: BodyParts3D, (c) 2008 DBCLS, CC BY-SA 2.1 Japan (packed in vendor/anatomy.bin).
import { THREE, V, clamp, lerp, smooth, rng, chestMove, GLSL_MOVE, move, real, fade, mesh, sphere } from "./core.js";

export const B = {};
let AN;
/** real anatomy (BodyParts3D): fetches the meshes and adds them to the scene; the parts are B.ribs, B.lungL, ... */
export async function buildBody(scene) {
  const res = await fetch(new URL("../../vendor/anatomy.bin", import.meta.url)); if (!res.ok) throw new Error("anatomy.bin " + res.status); const bin = await res.arrayBuffer();
  const n = new DataView(bin).getUint32(0, true), base = 4 + n; AN = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, n)));
  const g = B.g = new THREE.Group(); scene.add(g);
  const geo = (k) => {
    const h = AN.meshes[k], G = new THREE.BufferGeometry(), q = new Int16Array(bin, base + h.p, h.nv * 3), p = new Float32Array(q.length);
    for (let i = 0; i < p.length; i++) p[i] = q[i] * 6 / 32767;
    G.setAttribute("position", new THREE.BufferAttribute(p, 3)); G.setAttribute("aW", new THREE.BufferAttribute(new Uint16Array(bin, base + h.w, h.nv), 1, true));
    G.setIndex(new THREE.BufferAttribute(h.big ? new Uint32Array(bin, base + h.i, h.ni) : new Uint16Array(bin, base + h.i, h.ni), 1)); G.computeVertexNormals(); return G;
  };
  const add = (k, m, order = 0, dw = false) => { const o = B[k] = mesh(geo(k), m, g); o.renderOrder = order; o.frustumCulled = false; o.userData.dw = dw; };
  const bone = () => real("bone", "#e9dcc0", { roughness: 0.55, clearcoat: 0.15, clearcoatRoughness: 0.5 }), cart = () => real("cartilage", "#cfdad6", { roughness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const lung = () => real("lung", "#e8949a", { roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.28 });
  add("spine", bone()); add("discs", cart()); add("clavicles", bone(), 5, true); add("ribs", bone(), 5, true); add("sternum", bone(), 5, true); add("cartilage", cart(), 5, true);
  add("muscle", real("muscle", "#a8322b", { roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.35, emissive: "#ff2a10", emissiveIntensity: 0 }), 4, true);
  add("diaphragm", real("diaphragm", "#ad3a30", { roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3, side: THREE.DoubleSide, emissive: "#ff2a10", emissiveIntensity: 0 }));
  add("heart", real("heart", "#9c2f2b", { roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
  add("lungR", lung(), 3); add("lungL", lung(), 3); add("bronchi", real("cartilage", "#f0c9b8", { roughness: 0.4, clearcoat: 0.4 })); add("trachea", cart(), 2); add("larynx", cart());
  add("skin", real("skin", "#d79b78", { roughness: 0.55, sheen: 0.4, sheenColor: "#ff9d7a", sheenRoughness: 0.5 }), 8, true);
  B.glass = mesh(B.skin.geometry, new THREE.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: { uR: move.r, uD: move.d, uA: { value: 1 } },
    vertexShader: "uniform float uR, uD; varying vec3 vN, vE; varying float vY;\n" + GLSL_MOVE + "void main() { float m = sm(-2., -.6, position.y) * (1. - sm(1.7, 2.6, position.y)) * (1. - sm(1.45, 1.85, abs(position.x))); vec3 p = mix(position, chestMove(position, 0., uR, 0.), m); vY = p.y; vec4 e = modelViewMatrix * vec4(p, 1.); vE = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }",
    fragmentShader: "uniform float uA; varying vec3 vN, vE; varying float vY; void main() { float f = pow(1. - abs(dot(normalize(vN), normalize(vE))), 2.4); gl_FragColor = vec4(mix(vec3(.30, .58, .72), vec3(.72, .93, 1.), f), uA * (.045 + .62 * f) * smoothstep(-1.5, -.7, vY)); }" }), g);
  B.glass.renderOrder = 9; B.glass.castShadow = B.glass.receiveShadow = false; B.glass.frustumCulled = false;
}

/** any packed anatomy file as { name: BufferGeometry }. vendor/anatomy-arm.bin = the right arm: humerus radius ulna scapula clavicle hand
 *  biceps triceps brachialis skin (same units and place as the chest; it hangs down; X is negative on the person's right) */
export async function loadParts(file) {
  const res = await fetch(new URL("../../vendor/" + file, import.meta.url)); if (!res.ok) throw new Error(file + " " + res.status); const bin = await res.arrayBuffer(), n = new DataView(bin).getUint32(0, true), base = 4 + n, H = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, n))), out = {};
  Object.keys(H.meshes).forEach((k) => {
    const h = H.meshes[k], G = new THREE.BufferGeometry(), q = new Int16Array(bin, base + h.p, h.nv * 3), p = new Float32Array(q.length); for (let i = 0; i < p.length; i++) p[i] = q[i] * 6 / 32767;
    G.setAttribute("position", new THREE.BufferAttribute(p, 3)); G.setIndex(new THREE.BufferAttribute(h.big ? new Uint32Array(bin, base + h.i, h.ni) : new Uint16Array(bin, base + h.i, h.ni), 1)); G.computeVertexNormals(); out[k] = G;
  }); return out;
}

// ------------------------------------------------------------------ air particles (a model, not to scale)
const REST = 90;
export const air = {};
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion();
export const LOW = new THREE.Color("#1f86ff"), MID = new THREE.Color("#f3fbff"), HIGH = new THREE.Color("#ff7414"), COL = new THREE.Color();
export function buildAir() {
  const R = rng(77); air.mat = new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false });
  air.list = AN.air.map((a) => ({ p: V(a[0], a[1], a[2]), w: a[3], s: a[4], j: R() * 6.28, ox: R() - 0.5, oy: R() - 0.5, oz: R() - 0.5 }));
  air.mesh = new THREE.InstancedMesh(sphere(0.034, 14, 10), air.mat, air.list.length); air.mesh.frustumCulled = false; air.mesh.material = air.mat.clone(); Object.assign(air.mesh.material, { transparent: true, depthTest: false, depthWrite: false }); air.mesh.renderOrder = 7; B.g.add(air.mesh);
  const T = AN.trachea.map((p) => V(...p));
  air.path = [-1, 1].map((s) => new THREE.CatmullRomCurve3([V(0, 3.12, 2.5), V(0, 3.14, 1.7), V(0, 3.14, 1.0), V(0, 3.12, 0.5), V(0, 2.9, 0.16), ...T, V(s * 0.24, 1.36, -0.17), V(s * 0.46, 1.16, -0.18)]));
}
export function poseAir(t, r, d, a, press) { // a: 0 = the moving air is outside, 1 = it is in the lungs
  COL.copy(MID).lerp(press < 0 ? LOW : HIGH, Math.abs(press)); const N = air.list.length - REST;
  air.list.forEach((p, k) => {
    const h = chestMove(p.p.clone(), p.w, r, d); h.x += 0.014 * Math.sin(t * 1.7 + p.j); h.y += 0.014 * Math.cos(t * 1.4 + p.j * 2); let size = 1;
    if (k >= REST) {
      const q = clamp((a - (k - REST) / N * 0.64) / 0.36), P = air.path[p.s < 0 ? 0 : 1]; size = clamp(q * 12);
      if (q < 0.76) { const f = q / 0.76, e = P.getPoint(f), out = 1 - clamp((f - 0.08) / 0.2), w = 0.06 + 0.5 * out; h.set(e.x + p.ox * w, e.y + p.oy * w * out, e.z + p.oz * 0.07); size *= f > 0.3 && f < 0.95 ? 0.85 : 1; }
      else h.lerpVectors(P.getPoint(1), h, smooth(0.76, 1, q));
    }
    M4.compose(h, QI, V(size, size, size)); air.mesh.setMatrixAt(k, M4); air.mesh.setColorAt(k, COL);
  });
  air.mesh.instanceMatrix.needsUpdate = true; air.mesh.instanceColor.needsUpdate = true;
}

/** which parts are solid (1) or see-through: ribs, muscle, lungs, skin, glass body; r = ribs raised, d = diaphragm contracted */
export function poseBody({ r = 0, d = 0, ribs = 1, muscle = 0, lungs = 1, skin = 0, body = 1 - skin, glowR = 0, glowD = 0, airOn = false }) {
  move.r.value = r; move.d.value = d; const inside = skin < 0.995;
  fade(B.skin, Math.min(skin, 0.994)); B.glass.visible = body > 0.01; B.glass.material.uniforms.uA.value = body;
  ["spine", "discs", "bronchi", "larynx", "diaphragm", "heart"].forEach((q) => { B[q].visible = inside; }); ["ribs", "sternum", "cartilage", "clavicles"].forEach((q) => fade(B[q], inside ? ribs : 0, 0.6));
  fade(B.muscle, inside ? muscle : 0); fade(B.lungR, inside ? lungs : 0, 0.62); fade(B.lungL, inside ? lungs : 0, 0.62); fade(B.trachea, inside ? (airOn ? 0.45 : 1) : 0, 0.5);
  B.muscle.material.emissiveIntensity = 0.16 * glowR; B.diaphragm.material.emissiveIntensity = 0.16 * glowD; if (air.mesh) air.mesh.visible = airOn;
}

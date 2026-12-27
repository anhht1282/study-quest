// Film "What bends your arm?" - Science 8, topic 7.4 Moving the body: the elbow, the biceps and the triceps.
import { THREE, V, clamp, lerp, seg, smooth, real, fade, mesh, cyl, std, studio, backdrop, radial, arrow, showArrow, LOOKS } from "./core.js";
import { loadParts } from "./body.js";
import { tag } from "./s8-1-1.js";

// red fibres run along the arm; the ends turn into pale, shiny tendon
const FIB = (ten) => `float s = vn(vec3((q.x + .23 * q.y) * 44., q.y * 1.6, q.z * 44.)), s2 = vn(vec3((q.x + .23 * q.y) * 105., q.y * 4., q.z * 105.)), n = fbm(q * 4.); float ten = clamp(${ten}, 0., 1.); hgt = mix(.020, .008, ten) * s + .006 * s2; tint = mix(mix(vec3(.56, .38, .36), vec3(1.15, 1., .95), .55 * s + .45 * s2) * (.85 + .3 * n), vec3(1.85, 20., 21.) * (.82 + .2 * s2), ten);`;
LOOKS.armBiceps = FIB("smoothstep(1.02, 1.42, q.y + .3 * (s - .5)) + 1. - smoothstep(-.82, -.42, q.y + .35 * (s - .5))");
LOOKS.armTriceps = FIB("smoothstep(1.45, 1.75, q.y + .2 * (s - .5)) + (1. - smoothstep(-.62, -.05, q.y + .5 * (s - .5))) * smoothstep(-.42, -.60, q.z)");
LOOKS.armBone = LOOKS.bone;
LOOKS.armSkin = `hgt = .0022 * vn(q * 55.) + .004 * vn(q * 14.); tint = mix(vec3(.92, .82, .78), vec3(1.05, 1.01, .99), fbm(q * 3.2) * 1.2);`;
LOOKS.armApple = `float a = atan(q.z, q.x), s = vn(vec3(a * 9., q.y * 2., 3.)), n = fbm(q * 7.); float g = smoothstep(.12, .33, q.y) * .75; hgt = .002 * n; tint = mix(vec3(.85 + .35 * s, .5 + .9 * s * s, .55), vec3(1.05, 3.6, 1.3), clamp(g + .25 * (s - .5), 0., 1.)); tint += vec3(.25) * smoothstep(.80, .86, vn(q * 42.));`;

const J = V(-2.1, -0.98, -0.34), AX = V(1, 0.03, 0.06).normalize(), Q = new THREE.Quaternion(), TMP = V(0, 0, 0);   // the elbow and its hinge line
const turn = (p, a) => p.sub(J).applyQuaternion(Q.setFromAxisAngle(AX, -a)).add(J);

/** real() whose pattern stays on the skin or muscle when its points move: the look uses the place at rest */
function restReal(look, color, o) { const m = real(look, color, o), f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.vertexShader = "attribute vec3 aRest;\n" + s.vertexShader.replace("vRest = position;", "vRest = aRest;"); }; m.customProgramCacheKey = () => "rest-" + look; return m; }
const keepRest = (G) => { const r = G.attributes.position.array.slice(); G.setAttribute("aRest", new THREE.BufferAttribute(r, 3)); return r; };
/** middle line of a muscle: mean x and z at each height, smoothed */
function middle(A, y0, y1, n = 24) { const s = Array.from({ length: n + 1 }, () => [0, 0, 0]); for (let i = 0; i < A.length; i += 3) { const u = Math.round((A[i + 1] - y0) / (y1 - y0) * n); if (u >= 0 && u <= n) { s[u][0] += A[i]; s[u][1] += A[i + 2]; s[u][2]++; } } let c = s.map((q, i) => q[2] ? [q[0] / q[2], q[1] / q[2]] : null); c = c.map((q, i) => q || c.slice(i).find(Boolean) || c.slice(0, i).reverse().find(Boolean)); for (let k = 0; k < 3; k++) c = c.map((q, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; }); return (y) => { const u = clamp((y - y0) / (y1 - y0)) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i; return [lerp(c[i][0], c[i + 1][0], f), lerp(c[i][1], c[i + 1][1], f)]; }; }

const arm = {};
async function buildArm(scene) {
  const g = arm.g = new THREE.Group(); scene.add(g); const p = await loadParts("anatomy-arm.bin"), bone = () => real("armBone", "#eadfc6", { roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.45 });
  arm.up = ["humerus", "scapula", "clavicle"].map((k) => mesh(p[k], bone(), g)); const f = arm.f = new THREE.Group(); arm.mv = new THREE.Group(); g.add(arm.mv); arm.mv.add(f, arm.up[0]); /* mv: everything that turns at the shoulder */ arm.low = ["radius", "ulna", "hand"].map((k) => mesh(p[k], bone(), f)); [...arm.up, ...arm.low].forEach((o) => { o.frustumCulled = false; });
  const muscle = (k, look, lo, hi) => { const G = p[k], P = G.attributes.position, I = G.index.array, keep = []; for (let i = 0; i < I.length; i += 3) if ([0, 1, 2].every((j) => { const y = P.getY(I[i + j]); return y > lo && y < hi; })) keep.push(I[i], I[i + 1], I[i + 2]); G.setIndex(keep); const rest = keepRest(G), o = mesh(G, restReal(look, "#a62f28", { roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3, emissive: "#ff2a10", emissiveIntensity: 0 }), g); o.frustumCulled = false; return { o, G, rest, mid: middle(rest, lo, hi) }; };
  arm.bi = muscle("biceps", "armBiceps", -1.42, 2.16); arm.tri = muscle("triceps", "armTriceps", -1.2, 1.75);
  const S = arm.s = { G: p.skin, rest: keepRest(p.skin) }; S.o = mesh(p.skin, restReal("armSkin", "#d59a78", { roughness: 0.55, sheen: 0.4, sheenColor: "#ff9d7a", sheenRoughness: 0.5 }), g); S.o.frustumCulled = false; S.o.renderOrder = 8; S.o.userData.dw = true; S.o.material.side = THREE.DoubleSide;
  const own = new THREE.BufferGeometry(); own.setIndex(p.skin.index); Object.entries(p.skin.attributes).forEach(([k, v]) => own.setAttribute(k, v));   // same points, but three.js refreshes them for each geometry by itself
  S.glass = mesh(own, new THREE.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: { uA: { value: 1 } }, vertexShader: "attribute vec3 aRest; varying vec3 vN, vE; varying float vX; void main() { vX = aRest.x ; vec4 e = modelViewMatrix * vec4(position, 1.); vE = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }",
    fragmentShader: "uniform float uA; varying vec3 vN, vE; varying float vX; void main() { float f = pow(1. - abs(dot(normalize(vN), normalize(vE))), 2.4); gl_FragColor = vec4(mix(vec3(.30, .58, .72), vec3(.72, .93, 1.), f), uA * (.04 + .55 * f) * (1. - smoothstep(-1.62, -1.32, vX))); }" }), g); S.glass.renderOrder = 9; S.glass.castShadow = S.glass.receiveShadow = false; S.glass.frustumCulled = false;
  let z = -9; const c = V(-2.62, -3.95, 0); for (let i = 0; i < S.rest.length; i += 3) if (Math.hypot(S.rest[i] - c.x, S.rest[i + 1] - c.y) < 0.16) z = Math.max(z, S.rest[i + 2]); arm.palm = V(c.x, c.y + 0.06, z + 0.3); arm.key = "";
}
const SH = V(-1.64, 1.72, -0.26), D0 = V(-0.2, -1, 0).normalize(), CONE = V(-0.95, -0.75, 0.45).normalize(), C1 = V(0, 0, 1).addScaledVector(CONE, -CONE.z).normalize(), C2 = V(0, 0, 0).crossVectors(CONE, C1);   // middle of the ball of the humerus; the arm turns round CONE
/** out 0..1: ball pulled out of the socket; lift 0..1: arm raised; f: how far round the circle (radians) */
function shoulder(out, lift, f) {
  const d = CONE.clone().multiplyScalar(Math.cos(0.46)).addScaledVector(C1, Math.sin(0.46) * Math.cos(f)).addScaledVector(C2, Math.sin(0.46) * Math.sin(f)).normalize(); const q = arm.mv.quaternion.identity().slerp(Q.setFromUnitVectors(D0, d), lift);
  arm.mv.position.copy(SH).sub(TMP.copy(SH).applyQuaternion(q)).add(TMP.set(-0.52, -0.1, 0.1).multiplyScalar(out));
}
/** a = elbow angle (0 straight, 1.6 bent); b, t = how hard the biceps / triceps contracts (0..1) */
function bend(a, b, t) {
  const key = a.toFixed(4) + b.toFixed(3) + t.toFixed(3); if (key === arm.key) return; arm.key = key; const b1 = clamp(a / 1.6);
  arm.f.position.copy(J); arm.f.quaternion.setFromAxisAngle(AX, -a); arm.f.position.sub(TMP.copy(J).applyQuaternion(arm.f.quaternion));
  const pull = (m, ins, top, end, fat, front) => { // top: where the belly starts, end: where the lower tendon starts, ins: where it holds the moving bone
    const D = turn(ins.clone(), a).sub(ins), A = m.rest, P = m.G.attributes.position.array;
    if (!m.pre) { m.pre = new Float32Array(A.length / 3 * 4); for (let i = 0; i < A.length; i += 3) { const y = A[i + 1], w = clamp((top - y) / (top - end)); m.pre.set([w * w * (3 - 2 * w) * 0.35 + w * 0.65, Math.sin(Math.PI * clamp((top - y) / (top - end + 0.15))) ** 1.2, ...m.mid(y)], i / 3 * 4); } }
    for (let i = 0, j = 0; i < A.length; i += 3, j += 4) {
      const y = A[i + 1], k = m.pre[j], g = 1 + (fat - 1) * m.pre[j + 1], cx = m.pre[j + 2], cz = m.pre[j + 3];
      P[i] = cx + (A[i] - cx) * g + D.x * k; P[i + 1] = y + D.y * k; P[i + 2] = cz + (A[i + 2] - cz) * g + D.z * k + front * (g - 1) * 0.15;
    }
    m.G.attributes.position.needsUpdate = true; m.G.computeVertexNormals();
  };
  pull(arm.bi, V(-2.27, -1.38, -0.18), 1.45, -0.75, 0.96 + 0.30 * b1 + 0.10 * b, 1); pull(arm.tri, V(-2.07, -0.95, -0.52), 1.6, -0.55, 0.98 - 0.20 * b1 + 0.16 * t, -1);
  const A = arm.s.rest, P = arm.s.G.attributes.position.array, q = V(0, 0, 0), full = new THREE.Quaternion().setFromAxisAngle(AX, -a);
  for (let i = 0; i < A.length; i += 3) {
    q.set(A[i], A[i + 1], A[i + 2]); if (q.y < -1.6) { q.sub(J).applyQuaternion(full).add(J); P[i] = q.x; P[i + 1] = q.y; P[i + 2] = q.z; continue; }
    const back = clamp((J.z - q.z) / 0.45), y = q.y, w = 1 - smooth(-1.42 + 0.12 * back, -0.62 + 0.1 * back, y), e = Math.exp(-(((y - 0.35) / 0.62) ** 2)), up = (0.10 * b1 + 0.05 * b) * e * clamp((q.z + 0.45) / 0.35), dn = 0.06 * t * e * clamp((-0.4 - q.z) / 0.3); q.z += up - dn;
    if (w > 0) { turn(q, a * w); const c = Math.sin(Math.PI * w); q.z -= 0.10 * c * b1 * (1 - back); } P[i] = q.x; P[i + 1] = q.y; P[i + 2] = q.z;
  }
  arm.s.G.attributes.position.needsUpdate = true; arm.s.G.computeVertexNormals();
  arm.bi.o.material.emissiveIntensity = 0.13 * b; arm.tri.o.material.emissiveIntensity = 0.13 * t;
}
/** a red apple, 0.72 wide, centre at 0 */
export function apple(g) {
  const a = new THREE.Group(); g.add(a); mesh(new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, -0.27], [0.08, -0.31], [0.2, -0.28], [0.32, -0.1], [0.36, 0.08], [0.3, 0.25], [0.17, 0.31], [0.07, 0.26], [0.001, 0.19]].map((p) => new THREE.Vector2(...p))).getPoints(60), 64), real("armApple", "#c8242a", { roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 }), a);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0.18, 0), V(0.01, 0.3, 0), V(0.05, 0.42, 0.01)]), 12, 0.014, 8), std("#5b3d22"), a); return a;
}

const T0 = [-2.0, 0.05, 0.75];
export default {
  id: "s8-7-4", book: "s8", poster: 2, sec: "7.4", title: { en: "What bends your arm?", vi: "Cái gì làm cánh tay em gập lại?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 9, en: "You bend your arm hundreds of times a day. What inside it does the work?", vi: "Em gập tay hàng trăm lần mỗi ngày. Bên trong cánh tay có gì làm việc đó?", caps: [[0.8, 9, "What <b>bends</b> your arm?"]],
      cam: [[0, [-15.0, 0.6, 6.8], [-2.1, -1.15, 0.6]], [4.4, [-12.2, 1.0, 6.4], [-2.1, 0, 0.8]], [9, [-11.2, 1.0, 5.4], T0]] },
    { name: "Joint", dur: 19, flow: true, en: "Your elbow is a hinge joint, so it only bends and straightens. In your shoulder, the round end of the bone sits in a socket, so your arm can turn in a full circle.", vi: "Xương không uốn cong được. Khuỷu tay là khớp bản lề: chỉ gập và duỗi theo một hướng. Vai là khớp cầu: đầu xương tròn như quả bóng nằm trong ổ khớp, nên tay xoay được cả vòng tròn.", caps: [[0.8, 5.4, "Bones cannot bend. <b>Joints</b> let them move."], [6.0, 11.8, "The elbow is a <b>hinge joint</b>."], [12.4, 15.2, "The shoulder is a <b>ball-and-socket joint</b>."], [15.5, 19, "It lets the arm move in a complete circle."]],
      cam: [[0, [-9.4, 0.6, 4.8], [-2.1, -0.5, 0.4]], [5, [-6.8, 0.0, 3.4], [-2.1, -0.95, 0.3]], [11.99, [-6.6, -0.1, 2.2], [-2.1, -0.95, 0.35]], [12, [-2.0, 1.95, 3.0], [-1.72, 1.55, -0.2]], [14.4, [-1.8, 1.9, 3.1], [-1.72, 1.55, -0.2]], [16, [-2.7, 1.1, 10.6], [-3.1, 0.2, 0]], [19, [-1.9, 1.0, 10.4], [-3.1, 0.2, 0]]] },
    { name: "Biceps", dur: 13, flow: true, en: "When the biceps contracts, it pulls the tendon, the tough white part. The tendon pulls up the bone in your lower arm.", vi: "Khi cơ nhị đầu co, nó ngắn lại và dày lên. Cơ kéo gân (phần trắng, dai), gân kéo xương cẳng tay lên. Lúc đó cơ tam đầu giãn.", caps: [[0.8, 4.4, "<b>Biceps</b> contracts: shorter and thicker."], [4.8, 8.8, "It pulls the <b>tendon</b>. The tendon pulls the bone."], [9.2, 13, "The arm bends. The <b class='lo'>triceps</b> relaxes."]],
      cam: [[0, [-11.8, 1.0, 4.8], T0], [6, [-11.6, 0.9, 3.8], T0], [13, [-11.4, 0.9, 2.8], T0]] },
    { name: "Triceps", dur: 13, flow: true, en: "A muscle cannot push your arm straight. The triceps, at the back of your arm, has to contract and pull.", vi: "Cơ chỉ kéo được, không đẩy được. Muốn duỗi tay thì cơ tam đầu ở phía sau phải co lại.", caps: [[0.8, 5.0, "Muscles can only <b>pull</b>, never push."], [5.6, 13, "<b class='hi'>Triceps</b> contracts: the arm straightens."]],
      cam: [[0, [-11.4, 0.9, 2.8], T0], [5, [-11.8, 0.8, 0.8], [-2.0, 0.05, 0.6]], [13, [-11.6, 0.7, -0.6], [-2.0, 0.05, 0.4]]] },
    { name: "Apple", dur: 12, flow: true, en: "Your biceps contracts to lift the apple. Two muscles that do opposite jobs are called antagonistic muscles.", vi: "Nâng quả táo: cơ nhị đầu co. Hai cơ làm việc ngược nhau như vậy gọi là cặp cơ đối kháng.", caps: [[0.8, 5.8, "Lift an apple: the <b>biceps</b> contracts."], [6.4, 12, "The pair: <b>antagonistic muscles</b>."]],
      cam: [[0, [-11.0, 1.6, 5.4], [-2.1, 0.1, 0.95]], [6, [-11.0, 1.4, 4.6], [-2.1, 0.1, 0.9]], [12, [-10.9, 1.2, 3.8], [-2.1, 0.1, 0.8]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "This arm is straightening. Which muscle is contracting now?", ans: "The triceps! It pulls the arm straight.", vi: "Cánh tay đang duỗi ra. Cơ nào đang co?", caps: [[0.6, 10, "This arm is straightening."], [2.4, 10, "Which muscle <b>contracts</b>?"], [10.5, 14, "<b class='big'>The triceps!</b>"]],
      cam: [[0, [-17.4, 0.4, 7.4], [-2.1, -1.75, 0.7]], [10, [-17.0, 0.3, 6.8], [-2.1, -1.75, 0.7]], [10.01, [-11.6, 0.7, 0.6], [-2.0, 0.05, 0.5]], [14, [-11.4, 0.7, -0.4], [-2.0, 0.05, 0.4]]] }
  ],
  async build(S) {
    const { scene, camera } = S; await buildArm(scene); arm.apple = apple(scene); scene.background = studio(); S.key.position.set(-7, 8, 6); S.rim.position.set(5, 4, -7); S.fill.position.set(-5, 0, 8);
    const T = {}; ["biceps", "triceps", "humerus", "ulna", "elbow", "ball", "socket", "tendon"].forEach((x) => { T[x] = tag(x, scene); }); const up = arrow(V(-2.35, -0.75, 0.52), V(-2.3, 0.2, 0.48)), down = arrow(V(-2.35, -0.7, -1.02), V(-2.3, 0.25, -1.08), "#ff9b3d"); scene.add(up, down);
    const at = (m, y, z) => { let b = null; const A = m.rest, P = m.G.attributes.position.array; for (let i = 0; i < A.length; i += 3) if (Math.abs(A[i + 1] - y) < 0.06) { const s = A[i] + z * A[i + 2]; if (!b || s < b[0]) b = [s, i]; } return b ? V(P[b[1]], P[b[1] + 1], P[b[1] + 2]) : V(-2, y, 0); };
    return function frame(k, t) {
      Object.values(T).forEach((x) => { x.g.visible = false; }); showArrow(up, 0); showArrow(down, 0); let a = 0, b = 0, c = 0, skin = 0, glass = 1, mus = 1; shoulder(0, 0, 0);
      if (k === 0) { a = 1.45 * seg(t, 1.0, 4.0); b = seg(t, 1, 2.4); skin = 1 - seg(t, 5.0, 7.4); }
      else if (k === 1) { mus = 0; glass = 0.7; a = 1.45 * (1 - seg(t, 1.6, 4.4)) + 1.45 * seg(t, 6.2, 8.8) * (1 - seg(t, 9.4, 11.6)); if (t >= 11.995) { a = 0.35; glass = 0; shoulder(1 - seg(t, 13.6, 14.8), seg(t, 14.6, 15.9), 6.2832 * seg(t, 15.7, 18.7)); } }
      else if (k === 2) { b = seg(t, 1.4, 2.6); a = 1.55 * seg(t, 2.4, 6.0); showArrow(up, seg(t, 2.0, 3.0) * (1 - seg(t, 5.8, 6.6))); }
      else if (k === 3) { b = 1 - seg(t, 4.4, 5.6); c = seg(t, 5.8, 7.0); a = 1.55 * (1 - seg(t, 6.8, 10.4)); showArrow(down, seg(t, 6.2, 7.2) * (1 - seg(t, 10.4, 11.4))); }
      else if (k === 4) { b = 0.5 + 0.5 * seg(t, 1, 2.2); a = 1.3 + 0.62 * seg(t, 1.6, 5.2); }
      else if (t < 10) { mus = 0; a = 1.45 * (1 - seg(t, 0.8, 4.6)); c = seg(t, 0.6, 1.6); }
      else { c = 1; a = 1.45 * (1 - seg(t, 10.3, 13)); }
      bend(a, b, c); const inside = skin < 0.995; [...arm.up, ...arm.low].forEach((o) => { o.visible = inside; }); arm.bi.o.visible = arm.tri.o.visible = inside && mus > 0; fade(arm.s.o, skin); arm.s.glass.visible = inside; arm.s.glass.material.uniforms.uA.value = (1 - skin) * glass;
      arm.apple.visible = k === 4; if (k === 4) { arm.apple.position.copy(turn(arm.palm.clone(), a)); arm.apple.rotation.set(-0.15 - (a - 1.5), 0.4, 0.08); }
      const tri = (p) => T.triceps.show(camera, p, at(arm.tri, 0.4, 0.4), V(-2.3, 1.35, -1.75)), bic = (p) => T.biceps.show(camera, p, at(arm.bi, 0.4, -0.6), V(-2.4, k === 4 ? 1.95 : 1.35, k === 4 ? 1.75 : 1.6));
      if (k === 1) { const p = seg(t, 1.2, 2) * (1 - seg(t, 5, 5.6)); T.humerus.show(camera, p, V(-2.1, 0.05, -0.33), V(-2.2, 0.35, 1.0)); T.ulna.show(camera, p, turn(V(-2.12, -1.5, -0.42), a), V(-2.2, -1.75, -1.2)); T.elbow.show(camera, seg(t, 6.4, 7.2) * (t < 11.995 ? 1 : 0), J.clone().add(V(-0.3, 0, 0)), V(-2.3, -0.35, -1.35)); const w = t < 12 ? 0 : seg(t, 12.2, 12.8) * (1 - seg(t, 14.2, 14.6)); T.ball.show(camera, w, SH.clone().add(arm.mv.position).add(V(0.02, 0, 0.18)), V(-2.75, 2.05, 0)); T.socket.show(camera, w, V(-1.4, 1.68, -0.2), V(-0.8, 1.98, 0)); }
      else if (k === 2) { bic(seg(t, 0.8, 1.6)); tri(seg(t, 9.2, 10)); T.tendon.show(camera, seg(t, 4.8, 5.5) * (1 - seg(t, 8.7, 9.2)), at(arm.bi, -0.95, -0.8), V(-2.3, 0.35, 1.7)); } else if (k === 3) { bic(seg(t, 0.8, 1.6) * (1 - seg(t, 5, 5.6))); tri(seg(t, 5.8, 6.6)); } else if (k === 4) { bic(seg(t, 1, 1.8)); tri(seg(t, 6.6, 7.4)); } else if (k === 5 && t > 10) tri(seg(t, 10.6, 11.2));
    };
  }
};

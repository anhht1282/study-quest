// 📋 Sign boards: what stands on the map. Every board carries words taken from the Learner's Book (unit and
// lesson numbers, titles, pages) and the learner's progress; nothing on it is invented. A board is a panel on
// two posts, readable from both sides, drawn on a small canvas.
import { THREE } from "./engine.js";
import { mat, box, cyl, gem, group, fogPuff } from "./kit.js";

const INK = "#1f2a44", PAPER = "#fffaf0", SOFT = "#5b6478";
const hex = function (c) { return "#" + ("000000" + c.toString(16)).slice(-6); };
const FONT = "'Segoe UI','Helvetica Neue',Arial,'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";

/** draws text wrapped to maxW; returns the y after the last line */
function wrap(x, text, left, y, maxW, lineH, maxLines) {
  const words = String(text || "").split(/\s+/).filter(Boolean), lines = [];
  let line = "";
  words.forEach(function (w) {
    const t = line ? line + " " + w : w;
    if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  });
  if (line) lines.push(line);
  const shown = lines.slice(0, maxLines);
  if (lines.length > maxLines) shown[maxLines - 1] = shown[maxLines - 1].replace(/\s*\S*$/, "") + "…";
  shown.forEach(function (l, i) { x.fillText(l, left, y + i * lineH, maxW); });
  return y + shown.length * lineH;
}

/**
 * a board. spec: { w, h (world units), color, tag (big number or emoji in the corner), kicker, title, sub,
 * foot, right (bottom-right text, e.g. stars), dim (not started), svg (a figure from the book, optional) }
 */
export function board(spec) {
  const w = spec.w || 3.6, hh = spec.h || 2.6, cw = 512, ch = Math.round(512 * hh / w);
  const c = document.createElement("canvas");
  c.width = cw; c.height = ch;
  const x = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const col = hex(spec.color || 0x1f7a8c);
  let picture = null;

  function draw() {
    x.globalAlpha = 1;
    x.fillStyle = PAPER; x.fillRect(0, 0, cw, ch);
    x.fillStyle = col; x.fillRect(0, 0, cw, 96);
    x.textBaseline = "middle"; x.textAlign = "left";
    x.fillStyle = "#fff";
    x.font = "800 64px " + FONT;
    x.fillText(String(spec.tag || ""), 22, 52, 200);
    const tagW = Math.min(200, x.measureText(String(spec.tag || "")).width);
    x.font = "600 30px " + FONT;
    x.fillText(String(spec.kicker || ""), 22 + tagW + 16, 52, cw - tagW - 60);
    const room = picture ? cw * 0.56 : cw - 44;                  // a figure takes the right-hand side
    x.fillStyle = INK; x.textBaseline = "top";
    x.font = "700 " + (picture ? 42 : 50) + "px " + FONT;
    let y = wrap(x, spec.title, 22, 110, room, picture ? 48 : 56, picture ? 3 : 2 + (ch > 360 ? 1 : 0));
    x.fillStyle = SOFT; x.font = "italic 32px " + FONT;
    const left = Math.floor((ch - 64 - (y + 6)) / 38);         // lines of subtitle that still fit above the footer
    if (left > 0) y = wrap(x, spec.sub, 22, y + 6, room, 38, Math.min(2, left));
    if (picture) {
      const pw = cw * 0.38, ph = ch - 96 - 64, k = Math.min(pw / picture.width, ph / picture.height);
      x.drawImage(picture, cw - 16 - pw + (pw - picture.width * k) / 2, 104 + (ph - picture.height * k) / 2, picture.width * k, picture.height * k);
    }
    x.textBaseline = "middle"; x.font = "600 30px " + FONT;
    x.fillStyle = SOFT; x.textAlign = "left"; x.fillText(String(spec.foot || ""), 22, ch - 30, cw * 0.6);
    x.fillStyle = "#c98a12"; x.textAlign = "right"; x.fillText(String(spec.right || ""), cw - 22, ch - 30, cw * 0.4);
    x.strokeStyle = col; x.lineWidth = 8; x.strokeRect(4, 4, cw - 8, ch - 8);
    if (spec.dim) { x.globalAlpha = 0.42; x.fillStyle = "#e9e4da"; x.fillRect(0, 0, cw, ch); x.globalAlpha = 1; }
    tex.needsUpdate = true;
  }
  draw();

  if (spec.svg) {                                               // a figure of the book, drawn when it has loaded
    const img = new Image();
    img.onload = function () { if (img.width && img.height) { picture = img; draw(); } };
    img.onerror = function () { /* the board simply stays without its figure */ };
    let src = String(spec.svg);
    const root = (src.match(/<svg[^>]*>/) || [""])[0];
    let attrs = "";
    if (root.indexOf("xmlns") === -1) attrs += ' xmlns="http://www.w3.org/2000/svg"';
    if (!/\swidth=/.test(root)) { const vb = (root.match(/viewBox="([^"]+)"/) || [])[1]; const p = vb ? vb.split(/[\s,]+/).map(Number) : [0, 0, 300, 200]; attrs += ' width="' + (p[2] || 300) + '" height="' + (p[3] || 200) + '"'; }
    src = src.replace("<svg", "<svg" + attrs);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
  }

  const face = new THREE.MeshBasicMaterial({ map: tex });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), face), back = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), face);
  const lift = spec.lift === undefined ? 0.7 : spec.lift, y = lift + hh / 2;
  front.position.set(0, y, 0.07); back.position.set(0, y, -0.07); back.rotation.y = Math.PI;
  const g = group(box(w + 0.16, hh + 0.16, 0.12, spec.color || 0x1f7a8c, 0, y, 0), front, back,
    cyl(0.08, 0.09, lift + 0.2, 0x7a5230, -w * 0.36, (lift + 0.2) / 2, 0, 6), cyl(0.08, 0.09, lift + 0.2, 0x7a5230, w * 0.36, (lift + 0.2) / 2, 0, 6));
  g.userData.top = lift + hh;
  g.userData.redraw = function (patch) { Object.assign(spec, patch || {}); draw(); };
  return g;
}

const stars = function (n, max) { let s = ""; for (let i = 0; i < max; i++) s += i < n ? "★" : "☆"; return s; };

/**
 * a unit on the map of a book: a round pad in the strand's colour with the unit's board.
 * n: { unitId, color, emoji, title, sub, pages, stars, maxStars, level }. userData.setLevel(level, animate):
 * 0 a low mist and a faded board · 1+ clear · 3+ a flag · 4 a gold star on top.
 */
export function unitBoard(n) {
  const b = board({
    w: 5, h: 3.5, color: n.color, tag: String(n.unitId), kicker: n.emoji || "", title: n.title, sub: n.sub,
    foot: n.pages, right: "★ " + n.stars + "/" + n.maxStars
  });
  const pad = cyl(2.7, 2.9, 0.16, n.color, 0, 0.02, 0, 12);
  const mist = fogPuff(2.6);
  mist.scale.set(0.8, 0.16, 0.8);
  const cloth = box(0.8, 0.5, 0.04, n.color, 0.42, 4.9, 0);
  cloth.userData.tick = function (t) { cloth.rotation.y = Math.sin(t * 3) * 0.35; };
  const flag = group(cyl(0.04, 0.04, 1.2, 0x2b2b3a, 0, 4.6, 0, 4), cloth);
  flag.position.set(2.2, 0, 0);
  const gold = gem(0.3, 0xf2c14e, 0, 4.9, 0, { glow: true });
  gold.userData.tick = function (t) { gold.rotation.y = t * 1.2; gold.position.y = 4.9 + Math.sin(t * 2) * 0.08; };
  const g = group(pad, b, mist, flag, gold);
  let pop = 1;
  g.userData.top = b.userData.top;
  g.userData.level = -1;
  g.userData.setLevel = function (lv, animate) {
    const was = g.userData.level;
    g.userData.level = lv;
    if (lv === 0) mist.visible = true; else if (was === 0 && animate) mist.userData.clear(true); else mist.visible = false;
    flag.visible = lv >= 3; gold.visible = lv >= 4;
    if (animate && was >= 0) pop = 0;
  };
  g.userData.tick = function (t, dt) {
    if (pop < 1) { pop = Math.min(1, pop + dt / 0.7); b.position.y = Math.sin(pop * Math.PI) * 0.5; b.scale.setScalar(1 + Math.sin(pop * Math.PI) * 0.12); }
  };
  g.userData.setLevel(n.level, false);
  return g;
}

/** a lesson inside a unit. s: { sign, title, sub, foot, stars, started, color, svg } */
export function lessonBoard(s) {
  return board({
    w: 3.9, h: 2.9, lift: 0.5, color: s.color, tag: s.sign, kicker: "", title: s.title, sub: s.sub,
    foot: s.foot, right: stars(s.stars, 3), svg: s.svg
  });
}

/** anything else that leads somewhere: papers, mind maps, crash review, glossary, the unit's challenge */
export function signBoard(s) {
  return board({ w: s.w || 4, h: s.h || 2.7, lift: 0.5, color: s.color || 0x1f2a44, tag: s.icon, kicker: s.kicker || "", title: s.title, sub: s.sub, foot: s.foot, right: s.right || "", dim: !!s.locked });
}

export { mat };

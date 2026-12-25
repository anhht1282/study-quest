// 📋 Sign boards: what stands on the map. Every board carries words taken from the Learner's Book (unit and
// lesson numbers, titles, pages) and the learner's progress; nothing on it is invented. This file draws the
// words on a canvas; places.js (notice) builds the wooden board that carries it.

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

/** the words of a board on a canvas. spec: { w, h (size of the board), color, tag (big number or emoji in the corner), kicker, title, sub, foot, right } */
export function panel(spec) {
  const w = spec.w || 3.6, hh = spec.h || 2.6, cw = 512, ch = Math.round(512 * hh / w);
  const c = document.createElement("canvas");
  c.width = cw; c.height = ch;
  const x = c.getContext("2d"), col = hex(spec.color || 0x1f7a8c);
  x.fillStyle = PAPER; x.fillRect(0, 0, cw, ch);
  x.fillStyle = col; x.fillRect(0, 0, cw, 96);
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#fff";
  x.font = "800 64px " + FONT;
  x.fillText(String(spec.tag || ""), 22, 52, 200);
  const tagW = Math.min(200, x.measureText(String(spec.tag || "")).width);
  x.font = "600 30px " + FONT;
  x.fillText(String(spec.kicker || ""), 22 + tagW + 16, 52, cw - tagW - 60);
  const room = cw - 44;
  x.fillStyle = INK; x.textBaseline = "top";
  x.font = "700 50px " + FONT;
  let y = wrap(x, spec.title, 22, 110, room, 56, 2 + (ch > 360 ? 1 : 0));
  x.fillStyle = SOFT; x.font = "italic 32px " + FONT;
  const left = Math.floor((ch - 64 - (y + 6)) / 38);         // lines of subtitle that still fit above the footer
  if (left > 0) y = wrap(x, spec.sub, 22, y + 6, room, 38, Math.min(2, left));
  x.textBaseline = "middle"; x.font = "600 30px " + FONT;
  x.fillStyle = SOFT; x.textAlign = "left"; x.fillText(String(spec.foot || ""), 22, ch - 30, cw * 0.6);
  x.fillStyle = "#c98a12"; x.textAlign = "right"; x.fillText(String(spec.right || ""), cw - 22, ch - 30, cw * 0.4);
  x.strokeStyle = col; x.lineWidth = 8; x.strokeRect(4, 4, cw - 8, ch - 8);
  return c;
}

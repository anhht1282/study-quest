// 📖 Book pages — Unit 9 Electricity (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 288–317; circuit diagrams drawn for this game with the standard symbols.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  var BLUE = "#2a8bd6", RED = "#d9534f", COPPER = "#d9833f", DARK = "#222";
  function r1(n) { return Math.round(n * 10) / 10; }
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" +
      "<text x=\"" + tx + "\" y=\"" + ty + "\" text-anchor=\"" + anchor + "\" fill=\"currentColor\" data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // a plain label (no leader line)
  function T(x, y, en, vi, anchor, color, size) {
    return "<text x=\"" + r1(x) + "\" y=\"" + r1(y) + "\" text-anchor=\"" + (anchor || "middle") + "\" fill=\"" + (color || "currentColor") + "\"" +
      (size ? " font-size=\"" + size + "\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function L(x1, y1, x2, y2, w, color) {
    return "<line x1=\"" + r1(x1) + "\" y1=\"" + r1(y1) + "\" x2=\"" + r1(x2) + "\" y2=\"" + r1(y2) + "\" stroke=\"" + (color || "currentColor") +
      "\" stroke-width=\"" + (w || 1.2) + "\" stroke-linecap=\"square\"/>";
  }
  function C(x, y, r, fill, w, stroke) {
    return "<circle cx=\"" + r1(x) + "\" cy=\"" + r1(y) + "\" r=\"" + r + "\" fill=\"" + (fill || "none") + "\" stroke=\"" + (stroke || "currentColor") +
      "\" stroke-width=\"" + (w || 1.2) + "\"/>";
  }
  function dot(x, y, r, fill) { return "<circle cx=\"" + r1(x) + "\" cy=\"" + r1(y) + "\" r=\"" + r + "\" fill=\"" + fill + "\"/>"; }
  function rect(x, y, w, h, fill, rx, sw) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\"" + (rx ? " rx=\"" + rx + "\"" : "") +
      " fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw || 0.8) + "\"/>";
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 5, c = color || "currentColor";
    var p = [x2, y2, x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5), x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)].map(r1);
    return "<line x1=\"" + r1(x1) + "\" y1=\"" + r1(y1) + "\" x2=\"" + r1(x2) + "\" y2=\"" + r1(y2) + "\" stroke=\"" + c + "\" stroke-width=\"" + (w || 1.2) + "\"/>" +
      "<polygon points=\"" + p[0] + "," + p[1] + " " + p[2] + "," + p[3] + " " + p[4] + "," + p[5] + "\" fill=\"" + c + "\"/>";
  }

  // ---------- circuit symbols on a horizontal wire (cell: short thick line = −, long thin line = +) ----------
  var HALF = { cell: 4, cells2: 13, lamp: 9, amm: 9, swo: 13, swc: 13, buz: 7 };
  function glyph(k, x, y) {
    if (k === "cell") return L(x - 4, y - 6, x - 4, y + 6, 3) + L(x + 4, y - 12, x + 4, y + 12, 1.2);
    if (k === "cells2") return glyph("cell", x - 9, y) + L(x - 5, y, x + 5, y) + glyph("cell", x + 9, y);
    if (k === "lamp") return C(x, y, 9) + L(x - 6.4, y - 6.4, x + 6.4, y + 6.4, 1) + L(x - 6.4, y + 6.4, x + 6.4, y - 6.4, 1);
    if (k === "amm") return C(x, y, 9) + T(x, y + 3.5, "A", "A");
    var ends = C(x - 11, y, 2, "none", 1) + C(x + 11, y, 2, "none", 1);
    if (k === "swo") return ends + L(x - 9.5, y - 1, x + 11, y - 10);
    if (k === "swc") return ends + L(x - 9.5, y - 1.8, x + 9.5, y - 1.8);
    if (k === "buz") return L(x - 7, y, x - 7, y + 10) + L(x + 7, y, x + 7, y + 10) +
      "<path d=\"M" + (x - 13) + " " + (y + 21) + " A13 13 0 0 1 " + (x + 13) + " " + (y + 21) + " Z\" fill=\"none\" " + INK + " stroke-width=\"1.2\"/>";
    return "";
  }
  // a wire from x1 to x2 at height y with components on it: parts = [{ k, x }] from left to right
  function row(y, x1, x2, parts) {
    var s = "", cur = x1;
    (parts || []).forEach(function (p) { s += L(cur, y, p.x - HALF[p.k], y) + glyph(p.k, p.x, y); cur = p.x + HALF[p.k]; });
    return s + L(cur, y, x2, y);
  }
  // a rectangular series circuit: components on the top and bottom wires
  function loop(x1, y1, x2, y2, top, bottom) {
    return row(y1, x1, x2, top) + row(y2, x1, x2, bottom) + L(x1, y1, x1, y2) + L(x2, y1, x2, y2);
  }
  function P(k, x) { return { k: k, x: x }; }

  // ---------- 9.1 ----------
  var figCircuit = svg("0 -6 310 146",
    loop(70, 30, 230, 110, [P("cell", 150)], [P("swc", 110), P("lamp", 190)]) +
    T(140, 22, "−", "−") + T(162, 22, "+", "+") +
    lab(150, 17, 150, 9, "cell", "pin", "above") +
    lab(110, 112, 110, 118, "switch", "công tắc", "below") +
    lab(190, 119, 190, 121, "lamp", "bóng đèn", "below") +
    arrow(122, 22, 88, 22, BLUE, 1.6) + arrow(58, 50, 58, 95, BLUE, 1.6) +
    arrow(132, 98, 165, 98, BLUE, 1.6) + arrow(242, 95, 242, 50, BLUE, 1.6) +
    T(250, 68, "flow of", "dòng", "start", BLUE) + T(250, 80, "electrons", "electron", "start", BLUE));

  function electron(x, y, deg, len) {
    var a = deg * Math.PI / 180;
    return dot(x, y, 2.3, BLUE) + arrow(x, y, x + (len || 9) * Math.cos(a), y + (len || 9) * Math.sin(a), BLUE, 1);
  }
  var figMetal = (function () {
    var s = rect(14, 25, 136, 50, "#d6d6d6") + rect(180, 25, 136, 50, "#d6d6d6");
    var turn = [35, 200, 120, 300, 80, 250, 160, 20, 330, 140, 270, 60, 190, 100, 310, 230, 45, 175];
    for (var i = 0; i < 18; i++) {
      var x = 24 + (i % 6) * 21 + (Math.floor(i / 6) % 2) * 8, y = 36 + Math.floor(i / 6) * 14;
      s += electron(x, y, turn[i]) + electron(x + 166, y, 0);
    }
    return svg("0 0 332 108", s +
      T(8, 54, "−", "−") + T(158, 54, "+", "+") + T(173, 54, "−", "−") + T(324, 54, "+", "+") +
      lab(50, 25, 50, 12, "metal", "kim loại", "above") +
      lab(108, 34, 108, 12, "electrons", "electron", "above") +
      T(82, 92, "on its own: random", "khi đứng riêng: hỗn loạn") +
      T(248, 92, "in a circuit: all towards +", "trong mạch: cùng về phía +"));
  })();

  var figCharges = (function () {
    function q(x, y, sign) { return C(x, y, 10, sign === "+" ? "#f6b9b0" : "#b5d6f3", 0.8) + T(x, y + 4, sign, sign, "middle", DARK, 13); }
    return svg("0 0 290 80",
      q(40, 14, "+") + q(120, 14, "−") + arrow(53, 14, 72, 14) + arrow(107, 14, 88, 14) +
      T(165, 18, "attract (pull together)", "hút (kéo lại gần)", "start") +
      q(40, 40, "+") + q(120, 40, "+") + arrow(28, 40, 10, 40) + arrow(132, 40, 150, 40) +
      T(165, 44, "repel (push apart)", "đẩy (đẩy ra xa)", "start") +
      q(40, 66, "−") + q(120, 66, "−") + arrow(28, 66, 10, 66) + arrow(132, 66, 150, 66) +
      T(165, 70, "repel", "đẩy", "start"));
  })();

  var figString = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 -14 290 150\" font-family=\"sans-serif\" font-size=\"10\"><defs><filter id=\"u9pg-figString-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><linearGradient id=\"u9pg-figString-wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b98a55\"/><stop offset=\"1\" stop-color=\"#9a6d3c\"/></linearGradient><filter id=\"u9pg-figString-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.008 0.3\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0 0.03  1.3 0 0 0 -0.42\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><radialGradient id=\"u9pg-figString-sh\" cx=\"0.35\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.35\"/><stop offset=\"0.6\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0.35\"/></radialGradient><radialGradient id=\"u9pg-figString-hl\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.4\"/><stop offset=\"0.5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0.3\"/></radialGradient><radialGradient id=\"u9pg-figString-light\" gradientUnits=\"userSpaceOnUse\" cx=\"80\" cy=\"20\" r=\"230\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0.3\"/></radialGradient><clipPath id=\"u9pg-figString-clip\"><rect x=\"-8\" y=\"-12\" width=\"286\" height=\"146\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#u9pg-figString-clip)\"><rect x=\"-8\" y=\"-12\" width=\"286\" height=\"146\" fill=\"url(#u9pg-figString-wood)\"/><rect x=\"-8\" y=\"-12\" width=\"286\" height=\"146\" fill=\"#000\" filter=\"url(#u9pg-figString-grain)\"/><line x1=\"-10\" y1=\"8\" x2=\"280\" y2=\"8\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"96\" y1=\"8\" x2=\"96\" y2=\"27\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"27\" x2=\"280\" y2=\"27\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"59\" y1=\"27\" x2=\"59\" y2=\"46\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"46\" x2=\"280\" y2=\"46\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"192\" y1=\"46\" x2=\"192\" y2=\"65\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"65\" x2=\"280\" y2=\"65\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"155\" y1=\"65\" x2=\"155\" y2=\"84\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"84\" x2=\"280\" y2=\"84\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"118\" y1=\"84\" x2=\"118\" y2=\"103\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"103\" x2=\"280\" y2=\"103\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"81\" y1=\"103\" x2=\"81\" y2=\"122\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><line x1=\"-10\" y1=\"122\" x2=\"280\" y2=\"122\" stroke=\"#5e3d1c\" stroke-width=\"0.6\" opacity=\"0.55\"/><line x1=\"44\" y1=\"122\" x2=\"44\" y2=\"141\" stroke=\"#5e3d1c\" stroke-width=\"0.5\" opacity=\"0.45\"/><rect x=\"-8\" y=\"-12\" width=\"286\" height=\"146\" fill=\"url(#u9pg-figString-light)\"/><g fill=\"#000\" opacity=\"0.4\" filter=\"url(#u9pg-figString-b2)\"><g transform=\"translate(112.5 4.5) rotate(180)\"><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"6\"/><path d=\"M-9 -2 L-2.600 -18 M9 -2 L2.600 -18\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g transform=\"translate(170.5 46.6) rotate(252)\"><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"6\"/><path d=\"M-9 -2 L-2.600 -18 M9 -2 L2.600 -18\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g transform=\"translate(148.4 114.9) rotate(324)\"><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"6\"/><path d=\"M-9 -2 L-2.600 -18 M9 -2 L2.600 -18\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g transform=\"translate(76.6 114.9) rotate(396)\"><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"6\"/><path d=\"M-9 -2 L-2.600 -18 M9 -2 L2.600 -18\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g transform=\"translate(54.5 46.6) rotate(468)\"><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"6\"/><path d=\"M-9 -2 L-2.600 -18 M9 -2 L2.600 -18\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><circle cx=\"112\" cy=\"64.500\" r=\"42\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.500\"/></g><circle cx=\"110\" cy=\"62\" r=\"42\" fill=\"none\" stroke=\"#6e5220\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"62\" r=\"42\" fill=\"none\" stroke=\"#e3c98f\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"62\" r=\"42\" fill=\"none\" stroke=\"#a98545\" stroke-width=\"2\" stroke-dasharray=\"1.200 1.800\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(123 22.1) rotate(18)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(144 37.3) rotate(54)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(152 62) rotate(90)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(144 86.7) rotate(126)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(123 101.9) rotate(162)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(97 101.9) rotate(198)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(76 86.7) rotate(234)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(68 62) rotate(270)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(76 37.3) rotate(306)\"/><rect x=\"-2.300\" y=\"-1.900\" width=\"4.600\" height=\"3.800\" rx=\"0.800\" fill=\"#d63a34\" stroke=\"#7d1512\" stroke-width=\"0.4\" transform=\"translate(97 22.1) rotate(342)\"/><g transform=\"translate(110 1) rotate(180)\"><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#b9855c\" stroke-width=\"3.800\" stroke-linecap=\"round\"/><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#f0c9a0\" stroke-width=\"2.800\" stroke-linecap=\"round\"/><path d=\"M-9.500 -1 L-6.600 -8 M9.500 -1 L6.600 -8\" stroke=\"#2f77c9\" stroke-width=\"4.600\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"#2f77c9\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"url(#u9pg-figString-sh)\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"#1d1611\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"url(#u9pg-figString-hl)\"/><ellipse cx=\"0\" cy=\"-6.300\" rx=\"2.200\" ry=\"1\" fill=\"#e9bf96\"/><circle cx=\"-2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/><circle cx=\"2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/></g><g transform=\"translate(168 43.1) rotate(252)\"><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#b9855c\" stroke-width=\"3.800\" stroke-linecap=\"round\"/><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#f0c9a0\" stroke-width=\"2.800\" stroke-linecap=\"round\"/><path d=\"M-9.500 -1 L-6.600 -8 M9.500 -1 L6.600 -8\" stroke=\"#d9534f\" stroke-width=\"4.600\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"#d9534f\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"url(#u9pg-figString-sh)\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"#3b2414\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"url(#u9pg-figString-hl)\"/><ellipse cx=\"0\" cy=\"-6.300\" rx=\"2.200\" ry=\"1\" fill=\"#e9bf96\"/><circle cx=\"-2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/><circle cx=\"2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/></g><g transform=\"translate(145.9 111.4) rotate(324)\"><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#b9855c\" stroke-width=\"3.800\" stroke-linecap=\"round\"/><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#f0c9a0\" stroke-width=\"2.800\" stroke-linecap=\"round\"/><path d=\"M-9.500 -1 L-6.600 -8 M9.500 -1 L6.600 -8\" stroke=\"#3aa35a\" stroke-width=\"4.600\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"#3aa35a\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"url(#u9pg-figString-sh)\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"#15120f\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"url(#u9pg-figString-hl)\"/><ellipse cx=\"0\" cy=\"-6.300\" rx=\"2.200\" ry=\"1\" fill=\"#e9bf96\"/><circle cx=\"-2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/><circle cx=\"2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/></g><g transform=\"translate(74.1 111.4) rotate(396)\"><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#b9855c\" stroke-width=\"3.800\" stroke-linecap=\"round\"/><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#f0c9a0\" stroke-width=\"2.800\" stroke-linecap=\"round\"/><path d=\"M-9.500 -1 L-6.600 -8 M9.500 -1 L6.600 -8\" stroke=\"#e8a623\" stroke-width=\"4.600\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"#e8a623\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"url(#u9pg-figString-sh)\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"#5a3718\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"url(#u9pg-figString-hl)\"/><ellipse cx=\"0\" cy=\"-6.300\" rx=\"2.200\" ry=\"1\" fill=\"#e9bf96\"/><circle cx=\"-2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/><circle cx=\"2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/></g><g transform=\"translate(52 43.1) rotate(468)\"><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#b9855c\" stroke-width=\"3.800\" stroke-linecap=\"round\"/><path d=\"M-9 -2 L-2.600 -17.500 M9 -2 L2.600 -17.500\" stroke=\"#f0c9a0\" stroke-width=\"2.800\" stroke-linecap=\"round\"/><path d=\"M-9.500 -1 L-6.600 -8 M9.500 -1 L6.600 -8\" stroke=\"#8a56c2\" stroke-width=\"4.600\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"#8a56c2\"/><ellipse cx=\"0\" cy=\"0\" rx=\"12\" ry=\"5.800\" fill=\"url(#u9pg-figString-sh)\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"#241a12\"/><circle cx=\"0\" cy=\"-1.500\" r=\"5.400\" fill=\"url(#u9pg-figString-hl)\"/><ellipse cx=\"0\" cy=\"-6.300\" rx=\"2.200\" ry=\"1\" fill=\"#e9bf96\"/><circle cx=\"-2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/><circle cx=\"2.600\" cy=\"-18.600\" r=\"2.500\" fill=\"#f0c9a0\" stroke=\"#a87650\" stroke-width=\"0.5\"/></g><line x1=\"124\" y1=\"2\" x2=\"140\" y2=\"5\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><line x1=\"183\" y1=\"44\" x2=\"188\" y2=\"44\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><line x1=\"161\" y1=\"117\" x2=\"168\" y2=\"119\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><line x1=\"59\" y1=\"117\" x2=\"52\" y2=\"119\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><line x1=\"37\" y1=\"44\" x2=\"31\" y2=\"44\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><line x1=\"154\" y1=\"63\" x2=\"200\" y2=\"78\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.95\"/><text x=\"143\" y=\"9.5\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"'pin' – kéo sợi dây\">'cell' – pulls the string</text><text x=\"190\" y=\"47.5\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"'bóng đèn'\">'lamp'</text><text x=\"170\" y=\"123\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"'chuông'\">'buzzer'</text><text x=\"50\" y=\"123\" text-anchor=\"end\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"'bóng đèn'\">'lamp'</text><text x=\"29\" y=\"47.5\" text-anchor=\"end\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"'bóng đèn'\">'lamp'</text><text x=\"203\" y=\"83.5\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"vạch màu\">coloured mark</text></g></svg>";

  var figFourLamps = svg("0 0 320 100",
    loop(20, 20, 300, 72, [P("lamp", 130), P("cell", 160), P("lamp", 190)], [P("lamp", 90), P("lamp", 230)]) +
    T(152, 9, "−", "−") + T(169, 9, "+", "+") +
    T(130, 43, "1", "1") + T(90, 61, "2", "2") + T(230, 61, "3", "3") + T(190, 43, "4", "4") +
    T(160, 92, "several metres of wire between the lamps", "vài mét dây giữa các đèn"));

  // ---------- 9.2 ----------
  var figDrawing = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 136\" font-family=\"sans-serif\" font-size=\"10\"><defs><linearGradient id=\"u9pg-figDrawing-cb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1b222c\"/><stop offset=\"0.22\" stop-color=\"#6f7f92\"/><stop offset=\"0.4\" stop-color=\"#3a4656\"/><stop offset=\"0.8\" stop-color=\"#1d242e\"/><stop offset=\"1\" stop-color=\"#0d1117\"/></linearGradient><linearGradient id=\"u9pg-figDrawing-co\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7a3d12\"/><stop offset=\"0.22\" stop-color=\"#ffc27a\"/><stop offset=\"0.42\" stop-color=\"#e58a34\"/><stop offset=\"0.8\" stop-color=\"#a9591b\"/><stop offset=\"1\" stop-color=\"#5e2f0b\"/></linearGradient><linearGradient id=\"u9pg-figDrawing-st\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6b7178\"/><stop offset=\"0.25\" stop-color=\"#f4f6f8\"/><stop offset=\"0.5\" stop-color=\"#b9c0c7\"/><stop offset=\"1\" stop-color=\"#5a6067\"/></linearGradient><linearGradient id=\"u9pg-figDrawing-br\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5d4a1c\"/><stop offset=\"0.3\" stop-color=\"#f3dc92\"/><stop offset=\"0.6\" stop-color=\"#b8973f\"/><stop offset=\"1\" stop-color=\"#4f3d15\"/></linearGradient><linearGradient id=\"u9pg-figDrawing-sth\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#5a6067\"/><stop offset=\"0.3\" stop-color=\"#f4f6f8\"/><stop offset=\"0.6\" stop-color=\"#aeb5bc\"/><stop offset=\"1\" stop-color=\"#4b5157\"/></linearGradient><radialGradient id=\"u9pg-figDrawing-gl\" cx=\"0.36\" cy=\"0.32\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#ffffff\" stop-opacity=\"0.95\"/><stop offset=\"0.45\" stop-color=\"#e9f1f6\" stop-opacity=\"0.72\"/><stop offset=\"1\" stop-color=\"#9fb2c0\" stop-opacity=\"0.8\"/></radialGradient><radialGradient id=\"u9pg-figDrawing-gon\" cx=\"0.5\" cy=\"0.5\" r=\"0.6\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#fff3a8\"/><stop offset=\"1\" stop-color=\"#ffc83d\"/></radialGradient><radialGradient id=\"u9pg-figDrawing-glow\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\"0\" stop-color=\"#fff2a0\" stop-opacity=\"0.9\"/><stop offset=\"0.5\" stop-color=\"#ffd75e\" stop-opacity=\"0.35\"/><stop offset=\"1\" stop-color=\"#ffd75e\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"u9pg-figDrawing-wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a63\"/><stop offset=\"1\" stop-color=\"#a97a45\"/></linearGradient><filter id=\"u9pg-figDrawing-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.008 0.3\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.05  1.3 0 0 0 -0.4\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u9pg-figDrawing-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"1.6\"/></filter><clipPath id=\"u9pg-figDrawing-clip\"><rect x=\"3\" y=\"3\" width=\"176\" height=\"110\" rx=\"7\"/></clipPath><linearGradient id=\"u9pg-figDrawing-base\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a5a2c\"/><stop offset=\"1\" stop-color=\"#4e2f14\"/></linearGradient><radialGradient id=\"u9pg-figDrawing-light\" gradientUnits=\"userSpaceOnUse\" cx=\"50\" cy=\"20\" r=\"170\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.28\"/><stop offset=\"0.5\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0.28\"/></radialGradient></defs><g clip-path=\"url(#u9pg-figDrawing-clip)\"><rect x=\"3\" y=\"3\" width=\"176\" height=\"110\" rx=\"0\" fill=\"url(#u9pg-figDrawing-wood)\"/><rect x=\"3\" y=\"3\" width=\"176\" height=\"110\" rx=\"0\" fill=\"#000\" filter=\"url(#u9pg-figDrawing-grain)\"/><rect x=\"3\" y=\"3\" width=\"176\" height=\"110\" fill=\"url(#u9pg-figDrawing-light)\"/><rect x=\"70\" y=\"42\" width=\"54\" height=\"5\" rx=\"2.5\" fill=\"#000\" opacity=\"0.45\" filter=\"url(#u9pg-figDrawing-b2)\"/><ellipse cx=\"46\" cy=\"95\" rx=\"27\" ry=\"4\" fill=\"#000\" opacity=\"0.45\" filter=\"url(#u9pg-figDrawing-b2)\"/><ellipse cx=\"144\" cy=\"94\" rx=\"21\" ry=\"5\" fill=\"#000\" opacity=\"0.45\" filter=\"url(#u9pg-figDrawing-b2)\"/><path d=\"M68 33 C30 30 10 58 27 81\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.35\" filter=\"url(#u9pg-figDrawing-b2)\" transform=\"translate(1.5 2.5)\"/><path d=\"M68 33 C30 30 10 58 27 81\" fill=\"none\" stroke=\"#7d1a17\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M68 33 C30 30 10 58 27 81\" fill=\"none\" stroke=\"#d8443d\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M68 33 C30 30 10 58 27 81\" fill=\"none\" stroke=\"#ff9d94\" stroke-width=\"0.4\" stroke-linecap=\"round\" opacity=\"0.8\" transform=\"translate(-0.3 -0.45)\"/><path d=\"M61 86 C80 102 110 100 127 88\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.35\" filter=\"url(#u9pg-figDrawing-b2)\" transform=\"translate(1.5 2.5)\"/><path d=\"M61 86 C80 102 110 100 127 88\" fill=\"none\" stroke=\"#7d1a17\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M61 86 C80 102 110 100 127 88\" fill=\"none\" stroke=\"#d8443d\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M61 86 C80 102 110 100 127 88\" fill=\"none\" stroke=\"#ff9d94\" stroke-width=\"0.4\" stroke-linecap=\"round\" opacity=\"0.8\" transform=\"translate(-0.3 -0.45)\"/><path d=\"M153 88 C176 78 172 34 124 33\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.35\" filter=\"url(#u9pg-figDrawing-b2)\" transform=\"translate(1.5 2.5)\"/><path d=\"M153 88 C176 78 172 34 124 33\" fill=\"none\" stroke=\"#7d1a17\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M153 88 C176 78 172 34 124 33\" fill=\"none\" stroke=\"#d8443d\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M153 88 C176 78 172 34 124 33\" fill=\"none\" stroke=\"#ff9d94\" stroke-width=\"0.4\" stroke-linecap=\"round\" opacity=\"0.8\" transform=\"translate(-0.3 -0.45)\"/><g><rect x=\"121.5\" y=\"29.6\" width=\"4\" height=\"6.8\" rx=\"1\" fill=\"url(#u9pg-figDrawing-st)\"/><rect x=\"68\" y=\"23\" width=\"54\" height=\"20\" rx=\"3.2\" fill=\"url(#u9pg-figDrawing-cb)\"/><path d=\"M71.2 23 H84.2 V43 H71.2 Q68 43 68 39.8 V26.2 Q68 23 71.2 23Z\" fill=\"url(#u9pg-figDrawing-co)\"/><rect x=\"68.6\" y=\"25\" width=\"1.2\" height=\"16\" rx=\"0.6\" fill=\"#d8dde2\" opacity=\"0.7\"/><rect x=\"119.8\" y=\"24.2\" width=\"1.6\" height=\"17.6\" rx=\"0.8\" fill=\"#c9ced4\" opacity=\"0.75\"/><rect x=\"70\" y=\"26.4\" width=\"49\" height=\"1.8\" rx=\"1\" fill=\"#fff\" opacity=\"0.45\"/><text x=\"115\" y=\"36.6\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f3f5f7\" data-vi=\"+\">+</text><text x=\"76.1\" y=\"36.2\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#3b1c05\" data-vi=\"−\">−</text></g><g><polygon points=\"22,78 70,78 68,86 20,86\" fill=\"#b98550\"/><rect x=\"20\" y=\"86\" width=\"48\" height=\"7\" rx=\"1\" fill=\"url(#u9pg-figDrawing-base)\"/><polygon points=\"22,78 70,78 69.5,80 21.5,80\" fill=\"#e0b684\" opacity=\"0.6\"/><line x1=\"30\" y1=\"83\" x2=\"58\" y2=\"76\" stroke=\"#000\" stroke-width=\"2.5\" opacity=\"0.3\" filter=\"url(#u9pg-figDrawing-b2)\"/><rect x=\"24.5\" y=\"77.5\" width=\"6\" height=\"5\" rx=\"1\" fill=\"url(#u9pg-figDrawing-br)\"/><ellipse cx=\"27.5\" cy=\"77.5\" rx=\"3\" ry=\"1.3\" fill=\"#f3dc92\" stroke=\"#6e5a22\" stroke-width=\"0.4\"/><rect x=\"57.500\" y=\"80\" width=\"6\" height=\"4\" rx=\"1\" fill=\"url(#u9pg-figDrawing-br)\"/><ellipse cx=\"60.500\" cy=\"80\" rx=\"3\" ry=\"1.3\" fill=\"#f3dc92\" stroke=\"#6e5a22\" stroke-width=\"0.4\"/><line x1=\"27.5\" y1=\"77\" x2=\"57\" y2=\"64\" stroke=\"#5a6067\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"27.5\" y1=\"76.6\" x2=\"57\" y2=\"63.600\" stroke=\"#e8ecef\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><circle cx=\"27.5\" cy=\"77\" r=\"1.4\" fill=\"#4b5157\"/><ellipse cx=\"59\" cy=\"62.800\" rx=\"4.6\" ry=\"3.4\" fill=\"#15181c\" transform=\"rotate(-24 59 62.800)\"/><ellipse cx=\"57.800\" cy=\"61.700\" rx=\"1.8\" ry=\"1\" fill=\"#fff\" opacity=\"0.35\" transform=\"rotate(-24 57.800 61.700)\"/></g><g><path d=\"M122.9 88.5 v3.6 a17.1 5.4 0 0 0 34.2 0 v-3.6Z\" fill=\"#1c2026\"/><ellipse cx=\"140\" cy=\"88.5\" rx=\"17.1\" ry=\"5.4\" fill=\"#3d444d\"/><ellipse cx=\"137.3\" cy=\"87.4\" rx=\"10.8\" ry=\"2.7\" fill=\"#6a737d\" opacity=\"0.5\"/><ellipse cx=\"127.9\" cy=\"88.5\" rx=\"2.3\" ry=\"1.4\" fill=\"#e9d48d\" stroke=\"#6e5a22\" stroke-width=\"0.4\"/><ellipse cx=\"152.2\" cy=\"88.5\" rx=\"2.3\" ry=\"1.4\" fill=\"#e9d48d\" stroke=\"#6e5a22\" stroke-width=\"0.4\"/><rect x=\"134.6\" y=\"77.7\" width=\"10.8\" height=\"10.8\" rx=\"0.9\" fill=\"url(#u9pg-figDrawing-br)\"/><path d=\"M134.6 80.4 h10.8 M134.6 83.1 h10.8 M134.6 85.8 h10.8\" stroke=\"#5d4a1c\" stroke-width=\"0.5\" fill=\"none\" opacity=\"0.8\"/><path d=\"M135.5 77.7 C135.5 73.2 129.2 71.4 129.2 64.2 A10.8 10.8 0 1 1 150.8 64.2 C150.8 71.4 144.5 73.2 144.5 77.7Z\" fill=\"url(#u9pg-figDrawing-gl)\" stroke=\"#7f919e\" stroke-width=\"0.5\"/><path d=\"M137.8 77.7 L136.4 66.9 M142.3 77.7 L143.6 66.9\" stroke=\"#5c6770\" stroke-width=\"0.5\" fill=\"none\"/><path d=\"M136.4 66.9 q0.9 -2.7 1.8 0 q0.9 -2.7 1.8 0 q0.9 -2.7 1.8 0 q0.9 -2.7 1.8 0\" stroke=\"#4a535b\" stroke-width=\"0.6\" fill=\"none\"/><path d=\"M132.8 58.8 q2.7 -4.5 7.2 -4.5\" stroke=\"#fff\" stroke-width=\"1.3\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.9\"/></g><text x=\"95\" y=\"16\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"pin\">cell</text><text x=\"44\" y=\"108\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"công tắc\">switch</text><text x=\"140\" y=\"109\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"bóng đèn\">lamp</text></g><rect x=\"3\" y=\"3\" width=\"176\" height=\"110\" rx=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"0.8\"/><g stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.2\" stroke-linecap=\"square\"><line x1=\"210\" y1=\"30\" x2=\"256\" y2=\"30\"/><line x1=\"256\" y1=\"24\" x2=\"256\" y2=\"36\" stroke-width=\"3\"/><line x1=\"264\" y1=\"18\" x2=\"264\" y2=\"42\"/><line x1=\"264\" y1=\"30\" x2=\"310\" y2=\"30\"/><line x1=\"210\" y1=\"95\" x2=\"222\" y2=\"95\"/><circle cx=\"224\" cy=\"95\" r=\"2\" stroke-width=\"1\"/><circle cx=\"246\" cy=\"95\" r=\"2\" stroke-width=\"1\"/><line x1=\"225.5\" y1=\"94\" x2=\"246\" y2=\"85\"/><line x1=\"248\" y1=\"95\" x2=\"276\" y2=\"95\"/><circle cx=\"285\" cy=\"95\" r=\"9\"/><line x1=\"278.6\" y1=\"88.6\" x2=\"291.4\" y2=\"101.4\" stroke-width=\"1\"/><line x1=\"278.6\" y1=\"101.4\" x2=\"291.4\" y2=\"88.6\" stroke-width=\"1\"/><line x1=\"294\" y1=\"95\" x2=\"310\" y2=\"95\"/><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"95\"/><line x1=\"310\" y1=\"30\" x2=\"310\" y2=\"95\"/></g><text x=\"260\" y=\"12\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"pin\">cell</text><text x=\"235\" y=\"113\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"công tắc\">switch</text><text x=\"285\" y=\"113\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"bóng đèn\">lamp</text><text x=\"91\" y=\"129\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"hình vẽ\">a drawing</text><text x=\"260\" y=\"129\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"sơ đồ mạch điện\">a circuit diagram</text></svg>";

  var figSymbols = (function () {
    var rows = [
      ["Ammeter", "Ampe kế", "amm", "measures the current in the circuit", "đo dòng điện trong mạch"],
      ["Cell", "Pin", "cell", "provides energy to make current flow", "cung cấp năng lượng cho dòng điện chạy"],
      ["Lamp", "Bóng đèn", "lamp", "gives out light", "phát ra ánh sáng"],
      ["Switch (open)", "Công tắc (mở)", "swo", "stops the current when it is opened", "ngắt dòng điện khi mở"],
      ["Switch (closed)", "Công tắc (đóng)", "swc", "starts the current when it is closed", "cho dòng điện chạy khi đóng"],
      ["Buzzer", "Chuông điện", "buz", "makes a buzzing sound", "phát ra tiếng chuông"]
    ];
    var s = T(10, 14, "Name", "Tên", "start", null, 11) + T(122, 14, "Symbol", "Kí hiệu", "middle", null, 11) +
      T(165, 14, "Function", "Chức năng", "start", null, 11) + L(5, 20, 385, 20, 0.6);
    rows.forEach(function (r, i) {
      var y = 40 + i * 30, wy = r[2] === "buz" ? y - 10 : y;
      s += T(10, y + 3.5, r[0], r[1], "start") + row(wy, 97, 147, [P(r[2], 122)]) + T(165, y + 3.5, r[3], r[4], "start");
    });
    return svg("0 0 390 205", s);
  })();

  var figCellSym = svg("-70 0 430 64",
    row(45, 80, 220, [P("cell", 150)]) +
    lab(146, 39, 110, 15, "short, thick line: negative (−)", "vạch ngắn, đậm: cực âm (−)", "end") +
    lab(154, 33, 190, 15, "long, thin line: positive (+)", "vạch dài, mảnh: cực dương (+)", "start"));

  var figMistakes = svg("0 0 310 112",
    row(20, 20, 120, [P("cell", 70)]) + row(80, 20, 120, [P("lamp", 70)]) + L(120, 20, 120, 80) + L(20, 31, 20, 80) +
    "<circle cx=\"20\" cy=\"23\" r=\"8\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1.2\" stroke-dasharray=\"2 2\"/>" +
    row(20, 170, 270, [P("cell", 220)]) + L(170, 80, 270, 80) + glyph("lamp", 220, 80) + L(170, 20, 170, 80) + L(270, 20, 270, 80) +
    "<circle cx=\"220\" cy=\"80\" r=\"14\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1.2\" stroke-dasharray=\"2 2\"/>" +
    T(70, 106, "✗ a gap at a corner", "✗ hở ở chỗ góc", "middle", RED) +
    T(220, 106, "✗ a wire drawn through the lamp", "✗ vẽ dây xuyên qua đèn", "middle", RED));

  var figJobs = svg("0 0 330 132",
    loop(20, 25, 140, 85, [P("cell", 80)], [P("swo", 50), P("buz", 110)]) +
    loop(185, 25, 315, 85, [P("cell", 250)], [P("swo", 210), P("lamp", 255), P("amm", 292)]) +
    T(80, 126, "a doorbell", "chuông cửa") + T(250, 126, "a room light with an ammeter", "đèn phòng có ampe kế"));

  var figUses = svg("0 0 230 125",
    loop(30, 25, 170, 90, [P("cell", 70), P("swo", 125)], [P("lamp", 75), P("buz", 130)]) +
    T(70, 8, "cell", "pin") + T(125, 10, "switch", "công tắc") + T(75, 113, "lamp", "bóng đèn") +
    lab(143, 105, 178, 110, "buzzer", "chuông"));

  // ---------- 9.3 ----------
  var figSpeed = (function () {
    var s = rect(10, 8, 170, 26, "#f1dcc4") + rect(10, 50, 170, 26, "#f1dcc4");
    for (var x = 22; x < 170; x += 30) s += electron(x, 21, 0, 8) + electron(x, 63, 0, 18);
    return svg("0 0 330 84", s +
      T(190, 24, "slower → smaller current", "chậm hơn → dòng điện nhỏ hơn", "start") +
      T(190, 66, "faster → larger current", "nhanh hơn → dòng điện lớn hơn", "start"));
  })();

  var figAmmeters = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 129\" font-family=\"sans-serif\" font-size=\"10\"><defs><linearGradient id=\"u9pg-figAmmeters-wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a63\"/><stop offset=\"1\" stop-color=\"#a97a45\"/></linearGradient><filter id=\"u9pg-figAmmeters-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.008 0.3\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.05  1.3 0 0 0 -0.4\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u9pg-figAmmeters-b1\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"1.1\"/></filter><filter id=\"u9pg-figAmmeters-b3\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"3.5\"/></filter><linearGradient id=\"u9pg-figAmmeters-wall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dfe6ea\"/><stop offset=\"1\" stop-color=\"#b9c4cb\"/></linearGradient><linearGradient id=\"u9pg-figAmmeters-case\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4d545d\"/><stop offset=\"0.12\" stop-color=\"#353b43\"/><stop offset=\"1\" stop-color=\"#1b1f24\"/></linearGradient><linearGradient id=\"u9pg-figAmmeters-dial\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e9e6da\"/></linearGradient><linearGradient id=\"u9pg-figAmmeters-lcd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9b79a\"/><stop offset=\"0.15\" stop-color=\"#c9d6b6\"/><stop offset=\"1\" stop-color=\"#b7c6a3\"/></linearGradient><radialGradient id=\"u9pg-figAmmeters-red\" cx=\"0.3\" cy=\"0.32\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#ffb1a8\"/><stop offset=\"0.55\" stop-color=\"#d8322b\"/><stop offset=\"1\" stop-color=\"#6f100d\"/></radialGradient><radialGradient id=\"u9pg-figAmmeters-blk\" cx=\"0.3\" cy=\"0.32\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#8b949e\"/><stop offset=\"0.55\" stop-color=\"#2c3138\"/><stop offset=\"1\" stop-color=\"#050608\"/></radialGradient><filter id=\"u9pg-figAmmeters-pl\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"1.1\" numOctaves=\"2\" seed=\"4\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.5 0 0 0 -0.2\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><clipPath id=\"u9pg-figAmmeters-clip\"><rect x=\"3\" y=\"3\" width=\"284\" height=\"92\" rx=\"7\"/></clipPath><clipPath id=\"u9pg-figAmmeters-dc\"><rect x=\"29\" y=\"18\" width=\"77\" height=\"39\" rx=\"3\"/></clipPath></defs><g clip-path=\"url(#u9pg-figAmmeters-clip)\"><rect x=\"3\" y=\"3\" width=\"284\" height=\"80\" fill=\"url(#u9pg-figAmmeters-wall)\"/><rect x=\"3\" y=\"78\" width=\"284\" height=\"17\" rx=\"0\" fill=\"url(#u9pg-figAmmeters-wood)\"/><rect x=\"3\" y=\"78\" width=\"284\" height=\"17\" rx=\"0\" fill=\"#000\" filter=\"url(#u9pg-figAmmeters-grain)\"/><rect x=\"3\" y=\"78\" width=\"284\" height=\"1.2\" fill=\"#fff\" opacity=\"0.35\"/><polygon points=\"112,22 150,34 150,86 112,86\" fill=\"#000\" opacity=\"0.32\" filter=\"url(#u9pg-figAmmeters-b3)\"/><polygon points=\"262,22 300,34 300,86 262,86\" fill=\"#000\" opacity=\"0.32\" filter=\"url(#u9pg-figAmmeters-b3)\"/><rect x=\"22\" y=\"82\" width=\"98\" height=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><rect x=\"172\" y=\"82\" width=\"98\" height=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><polygon points=\"111,13 118,16 118,84 111,84\" fill=\"#0c0e12\"/><rect x=\"22\" y=\"10\" width=\"91\" height=\"74\" rx=\"5\" fill=\"url(#u9pg-figAmmeters-case)\"/><rect x=\"23.5\" y=\"11.2\" width=\"88\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.22\"/><rect x=\"22\" y=\"10\" width=\"91\" height=\"74\" rx=\"5\" fill=\"#000\" filter=\"url(#u9pg-figAmmeters-pl)\"/><rect x=\"27.5\" y=\"16.5\" width=\"80\" height=\"42\" rx=\"4\" fill=\"#0b0d10\"/><rect x=\"29\" y=\"18\" width=\"77\" height=\"39\" rx=\"3\" fill=\"url(#u9pg-figAmmeters-dial)\"/><g clip-path=\"url(#u9pg-figAmmeters-dc)\"><path d=\"M43.8 44.1 A31 31 0 0 1 91.2 44.1\" fill=\"none\" stroke=\"#222\" stroke-width=\"0.7\"/><path d=\"M43.8 44.1L40.3 41.2M45.6 42.1L43.8 40.3M47.6 40.3L46 38.3M49.7 38.6L48.3 36.6M52 37.2L50.8 35M54.4 35.9L52.5 31.8M56.9 34.9L56 32.5M59.5 34.1L58.8 31.6M62.1 33.5L61.7 31M64.8 33.1L64.6 30.6M67.5 33L67.5 28.5M70.2 33.1L70.4 30.6M72.9 33.5L73.3 31M75.5 34.1L76.2 31.6M78.1 34.9L79 32.5M80.6 35.9L82.5 31.8M83 37.2L84.3 35M85.3 38.6L86.7 36.6M87.4 40.3L89 38.3M89.4 42.1L91.2 40.3M91.2 44.1L94.7 41.2\" stroke=\"#222\" stroke-width=\"0.7\" fill=\"none\"/><text x=\"47.2\" y=\"49.4\" text-anchor=\"middle\" fill=\"#222\" font-size=\"6.5\" data-vi=\"0\">0</text><text x=\"56.3\" y=\"42.4\" text-anchor=\"middle\" fill=\"#222\" font-size=\"6.5\" data-vi=\"5\">5</text><text x=\"67.5\" y=\"39.9\" text-anchor=\"middle\" fill=\"#222\" font-size=\"6.5\" data-vi=\"10\">10</text><text x=\"78.7\" y=\"42.4\" text-anchor=\"middle\" fill=\"#222\" font-size=\"6.5\" data-vi=\"15\">15</text><text x=\"87.8\" y=\"49.4\" text-anchor=\"middle\" fill=\"#222\" font-size=\"6.5\" data-vi=\"20\">20</text><text x=\"67.5\" y=\"52\" text-anchor=\"middle\" fill=\"#222\" font-size=\"9\" font-weight=\"700\" data-vi=\"A\">A</text><line x1=\"68.5\" y1=\"65.2\" x2=\"44.4\" y2=\"42.7\" stroke=\"#000\" stroke-width=\"1\" opacity=\"0.25\"/><line x1=\"67.5\" y1=\"64\" x2=\"43.4\" y2=\"41.5\" stroke=\"#d0312d\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><polygon points=\"29,18 62,18 40,57 29,57\" fill=\"#fff\" opacity=\"0.28\"/></g><rect x=\"52\" y=\"55\" width=\"31\" height=\"6\" rx=\"2\" fill=\"#15181c\"/><ellipse cx=\"50.2\" cy=\"74\" rx=\"5.5\" ry=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><circle cx=\"49\" cy=\"72\" r=\"5.6\" fill=\"#11141a\"/><circle cx=\"49\" cy=\"72\" r=\"4.6\" fill=\"url(#u9pg-figAmmeters-blk)\"/><circle cx=\"49\" cy=\"72\" r=\"1.7\" fill=\"#05070a\"/><circle cx=\"47.4\" cy=\"70.2\" r=\"1.1\" fill=\"#fff\" opacity=\"0.55\"/><ellipse cx=\"87.2\" cy=\"74\" rx=\"5.5\" ry=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><circle cx=\"86\" cy=\"72\" r=\"5.6\" fill=\"#11141a\"/><circle cx=\"86\" cy=\"72\" r=\"4.6\" fill=\"url(#u9pg-figAmmeters-red)\"/><circle cx=\"86\" cy=\"72\" r=\"1.7\" fill=\"#05070a\"/><circle cx=\"84.4\" cy=\"70.2\" r=\"1.1\" fill=\"#fff\" opacity=\"0.55\"/><polygon points=\"261,13 268,16 268,84 261,84\" fill=\"#0c0e12\"/><rect x=\"172\" y=\"10\" width=\"91\" height=\"74\" rx=\"5\" fill=\"url(#u9pg-figAmmeters-case)\"/><rect x=\"173.5\" y=\"11.2\" width=\"88\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.22\"/><rect x=\"172\" y=\"10\" width=\"91\" height=\"74\" rx=\"5\" fill=\"#000\" filter=\"url(#u9pg-figAmmeters-pl)\"/><rect x=\"179.500\" y=\"17.5\" width=\"76\" height=\"33\" rx=\"3\" fill=\"#0b0d10\"/><rect x=\"181\" y=\"19\" width=\"73\" height=\"30\" rx=\"2\" fill=\"url(#u9pg-figAmmeters-lcd)\"/><rect x=\"181\" y=\"19\" width=\"73\" height=\"3\" fill=\"#000\" opacity=\"0.14\"/><text x=\"218.3\" y=\"41.6\" text-anchor=\"middle\" fill=\"#3c4a33\" font-size=\"20\" font-family=\"Consolas, monospace\" opacity=\"0.25\" data-vi=\"00.00\">00.00</text><text x=\"217.5\" y=\"41\" text-anchor=\"middle\" fill=\"#1c2417\" font-size=\"20\" font-family=\"Consolas, monospace\" data-vi=\"00.00\">00.00</text><text x=\"247\" y=\"46\" text-anchor=\"middle\" fill=\"#1c2417\" font-size=\"6\" font-weight=\"700\" data-vi=\"A\">A</text><ellipse cx=\"200.2\" cy=\"70\" rx=\"5.5\" ry=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><circle cx=\"199\" cy=\"68\" r=\"5.6\" fill=\"#11141a\"/><circle cx=\"199\" cy=\"68\" r=\"4.6\" fill=\"url(#u9pg-figAmmeters-blk)\"/><circle cx=\"199\" cy=\"68\" r=\"1.7\" fill=\"#05070a\"/><circle cx=\"197.4\" cy=\"66.2\" r=\"1.1\" fill=\"#fff\" opacity=\"0.55\"/><ellipse cx=\"237.2\" cy=\"70\" rx=\"5.5\" ry=\"5\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figAmmeters-b1)\"/><circle cx=\"236\" cy=\"68\" r=\"5.6\" fill=\"#11141a\"/><circle cx=\"236\" cy=\"68\" r=\"4.6\" fill=\"url(#u9pg-figAmmeters-red)\"/><circle cx=\"236\" cy=\"68\" r=\"1.7\" fill=\"#05070a\"/><circle cx=\"234.4\" cy=\"66.2\" r=\"1.1\" fill=\"#fff\" opacity=\"0.55\"/></g><rect x=\"3\" y=\"3\" width=\"284\" height=\"92\" rx=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"0.8\"/><text x=\"67.5\" y=\"109\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"ampe kế kim\">needle ammeter</text><text x=\"217.5\" y=\"109\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"ampe kế hiện số\">digital ammeter</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"mỗi cái có một chốt đen và một chốt đỏ\">each has a black and a red terminal</text></svg>";

  var figSeries = svg("0 0 380 130",
    loop(40, 25, 220, 95, [P("cell", 130)], [P("swc", 75), P("lamp", 130), P("amm", 185)]) +
    T(121, 11, "−", "−") + T(140, 11, "+", "+") + lab(134, 18, 160, 8, "cell", "pin") +
    T(75, 116, "switch", "công tắc") + T(130, 118, "lamp", "bóng đèn") + T(185, 118, "ammeter", "ampe kế") +
    dot(194, 95, 2.5, RED) + lab(196, 96, 232, 112, "red terminal: on the + side", "chốt đỏ: ở phía cực +"));

  var figScale = (function () {
    var s = L(20, 50, 260, 50, 1);
    for (var i = 0; i <= 20; i++) {
      var x = 20 + i * 12, h = i % 10 === 0 ? 10 : (i % 5 === 0 ? 7 : 4);
      s += L(x, 50, x, 50 - h, 0.8);
      if (i % 10 === 0) s += T(x, 64, String(i / 10), String(i / 10));
    }
    return svg("0 0 290 78", s + L(224, 60, 224, 22, 1.6, RED) + T(224, 16, "1.7 A", "1,7 A", "middle", RED) +
      T(140, 76, "10 divisions between whole numbers: each is 0.1 A", "10 vạch chia giữa hai số nguyên: mỗi vạch 0,1 A", "middle", null, 8));
  })();

  var figXYZ = (function () {
    var s = "";
    [[10, ["amm", "lamp", "lamp"], "X", 18], [120, ["lamp", "amm", "lamp"], "Y", 45], [230, ["lamp", "lamp", "amm"], "Z", 72]].forEach(function (c) {
      var o = c[0];
      s += loop(o, 20, o + 90, 70, [P("swo", o + 35), P("cell", o + 70)], [P(c[1][0], o + 18), P(c[1][1], o + 45), P(c[1][2], o + 72)]) +
        T(o + c[3], 94, c[2], c[2], "middle", null, 12);
    });
    return svg("0 0 330 100", s);
  })();

  // ---------- 9.4 ----------
  var figParticles = (function () {
    var s = rect(10, 8, 140, 82, "#d6d6d6") + rect(180, 8, 140, 82, "#efe3c2");
    for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) {
      var x = 30 + i * 33, y = 24 + j * 25;
      s += dot(x, y, 8, "#8f8f8f") + dot(x + 170, y, 8, "#b99a62") + dot(x + 170 + 8, y - 3, 2.3, BLUE);
    }
    [[46, 36, 20], [80, 62, 160], [112, 36, 250], [63, 12, 0], [96, 86, 300], [130, 60, 110], [18, 62, 70]].forEach(function (e) {
      s += electron(e[0], e[1], e[2], 9);
    });
    return svg("0 0 330 120", s +
      T(80, 104, "conductor", "vật dẫn điện", "middle", null, 11) + T(80, 116, "electrons free to move", "electron tự do chuyển động") +
      T(250, 104, "insulator", "vật cách điện", "middle", null, 11) + T(250, 116, "electrons not free to move", "electron không tự do chuyển động"));
  })();

  var figWire = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 92\" font-family=\"sans-serif\" font-size=\"10\"><defs><filter id=\"u9pg-figWire-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"2\"/></filter><linearGradient id=\"u9pg-figWire-mat\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5d6a75\"/><stop offset=\"1\" stop-color=\"#3f4952\"/></linearGradient><linearGradient id=\"u9pg-figWire-pvc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a6a06\"/><stop offset=\"0.2\" stop-color=\"#fff0a0\"/><stop offset=\"0.42\" stop-color=\"#f0c62d\"/><stop offset=\"0.8\" stop-color=\"#c79a12\"/><stop offset=\"1\" stop-color=\"#6e5304\"/></linearGradient><filter id=\"u9pg-figWire-sp\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"2\" seed=\"9\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.6 0 0 0 -0.18\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><radialGradient id=\"u9pg-figWire-light\" gradientUnits=\"userSpaceOnUse\" cx=\"90\" cy=\"10\" r=\"260\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.6\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0.25\"/></radialGradient><clipPath id=\"u9pg-figWire-clip\"><rect x=\"3\" y=\"3\" width=\"294\" height=\"86\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#u9pg-figWire-clip)\"><rect x=\"3\" y=\"3\" width=\"294\" height=\"86\" fill=\"url(#u9pg-figWire-mat)\"/><rect x=\"3\" y=\"3\" width=\"294\" height=\"86\" fill=\"#000\" filter=\"url(#u9pg-figWire-sp)\"/><rect x=\"3\" y=\"3\" width=\"294\" height=\"86\" fill=\"url(#u9pg-figWire-light)\"/><g fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\"0.4\" filter=\"url(#u9pg-figWire-b2)\"><rect x=\"-6\" y=\"44\" width=\"204\" height=\"17\" rx=\"8\" stroke=\"none\" fill=\"#000\"/><path d=\"M196 39.5 C226 39.5 244 15.5 271 20\" transform=\"translate(2 4)\"/><path d=\"M196 41.7 C226 41.7 244 25 274 28\" transform=\"translate(2 4)\"/><path d=\"M196 43.9 C226 43.9 244 34.5 277 36\" transform=\"translate(2 4)\"/><path d=\"M196 46.1 C226 46.1 244 45 280 45\" transform=\"translate(2 4)\"/><path d=\"M196 48.3 C226 48.3 244 55.5 277 54\" transform=\"translate(2 4)\"/><path d=\"M196 50.5 C226 50.5 244 66 274 63\" transform=\"translate(2 4)\"/><path d=\"M196 52.7 C226 52.7 244 76.5 271 72\" transform=\"translate(2 4)\"/></g><g fill=\"none\" stroke-linecap=\"round\"><path d=\"M196 39.5 C226 39.5 244 15.5 271 20\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 39.5 C226 39.5 244 15.5 271 20\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 39.5 C226 39.5 244 15.5 271 20\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 41.7 C226 41.7 244 25 274 28\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 41.7 C226 41.7 244 25 274 28\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 41.7 C226 41.7 244 25 274 28\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 43.9 C226 43.9 244 34.5 277 36\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 43.9 C226 43.9 244 34.5 277 36\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 43.9 C226 43.9 244 34.5 277 36\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 46.1 C226 46.1 244 45 280 45\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 46.1 C226 46.1 244 45 280 45\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 46.1 C226 46.1 244 45 280 45\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 48.3 C226 48.3 244 55.5 277 54\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 48.3 C226 48.3 244 55.5 277 54\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 48.3 C226 48.3 244 55.5 277 54\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 50.5 C226 50.5 244 66 274 63\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 50.5 C226 50.5 244 66 274 63\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 50.5 C226 50.5 244 66 274 63\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/><path d=\"M196 52.7 C226 52.7 244 76.5 271 72\" stroke=\"#6b3410\" stroke-width=\"2.3\"/><path d=\"M196 52.7 C226 52.7 244 76.5 271 72\" stroke=\"#c9722e\" stroke-width=\"1.6\"/><path d=\"M196 52.7 C226 52.7 244 76.5 271 72\" stroke=\"#ffc48a\" stroke-width=\"0.55\" transform=\"translate(0 -0.45)\"/></g><rect x=\"-10\" y=\"37\" width=\"208\" height=\"18\" rx=\"2\" fill=\"url(#u9pg-figWire-pvc)\"/><ellipse cx=\"198\" cy=\"46\" rx=\"3\" ry=\"9\" fill=\"#b98d10\"/><ellipse cx=\"198.4\" cy=\"46\" rx=\"1.8\" ry=\"6.2\" fill=\"#8a4a1c\"/><line x1=\"70\" y1=\"57\" x2=\"160\" y2=\"57\" stroke=\"#000\" stroke-opacity=\"0\"/><line x1=\"214\" y1=\"17\" x2=\"232\" y2=\"33\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\"/><circle cx=\"232\" cy=\"33\" r=\"1.5\" fill=\"#fff\"/><line x1=\"90\" y1=\"70\" x2=\"90\" y2=\"52\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"52\" r=\"1.5\" fill=\"#fff\"/><text x=\"214\" y=\"14\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"dây đồng: vật dẫn điện\">copper wire: conductor</text><text x=\"90\" y=\"81\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"vỏ nhựa: vật cách điện\">plastic coating: insulator</text></g></svg>";

  var figPylon = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 165\" font-family=\"sans-serif\" font-size=\"10\"><defs><filter id=\"u9pg-figPylon-b3\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"3\"/></filter><linearGradient id=\"u9pg-figPylon-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4f93d6\"/><stop offset=\"0.55\" stop-color=\"#a9d2f0\"/><stop offset=\"1\" stop-color=\"#e6f1f5\"/></linearGradient><linearGradient id=\"u9pg-figPylon-field\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8fb35a\"/><stop offset=\"1\" stop-color=\"#4f7d2e\"/></linearGradient><linearGradient id=\"u9pg-figPylon-cer\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9b08a\"/><stop offset=\"0.4\" stop-color=\"#a8693f\"/><stop offset=\"1\" stop-color=\"#5e3518\"/></linearGradient><filter id=\"u9pg-figPylon-cloud\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.012 0.035\" numOctaves=\"3\" seed=\"14\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -1.15\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u9pg-figPylon-grass\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.5 0.9\" numOctaves=\"2\" seed=\"6\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.05  0 0 0 0 0.18  0 0 0 0 0  1 0 0 0 -0.35\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><clipPath id=\"u9pg-figPylon-clip\"><rect x=\"3\" y=\"3\" width=\"314\" height=\"159\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#u9pg-figPylon-clip)\"><rect x=\"3\" y=\"3\" width=\"314\" height=\"140\" fill=\"url(#u9pg-figPylon-sky)\"/><rect x=\"3\" y=\"3\" width=\"314\" height=\"120\" fill=\"#000\" filter=\"url(#u9pg-figPylon-cloud)\" opacity=\"0.9\"/><path d=\"M3 140 Q60 126 120 136 T230 130 T320 134 V146 H3Z\" fill=\"#7fa0a8\" opacity=\"0.75\"/><path d=\"M3 143 Q80 136 160 142 T320 139 V150 H3Z\" fill=\"#6f9a5a\"/><rect x=\"3\" y=\"146\" width=\"314\" height=\"16\" fill=\"url(#u9pg-figPylon-field)\"/><rect x=\"3\" y=\"146\" width=\"314\" height=\"16\" fill=\"#000\" filter=\"url(#u9pg-figPylon-grass)\"/><g transform=\"translate(296 141)\" stroke=\"#5d6b76\" stroke-width=\"0.6\" fill=\"none\" opacity=\"0.8\"><path d=\"M-2 0 L-0.7 -17 L0 -20 L0.7 -17 L2 0 M-6 -14 H6 M-7 -9 H7 M-2 0 L0.7 -9 M2 0 L-0.7 -9\"/></g><polygon points=\"86,150 130,150 250,160 215,162\" fill=\"#16300f\" opacity=\"0.4\" filter=\"url(#u9pg-figPylon-b3)\"/><path d=\"M64 57 Q20 68.5 -4 66M152 57 Q248 77 324 83M56 87 Q16 98.5 -4 96M160 87 Q252 107 324 113\" fill=\"none\" stroke=\"#2f3a44\" stroke-width=\"1\"/><path d=\"M64 57 Q20 68.5 -4 66M152 57 Q248 77 324 83M56 87 Q16 98.5 -4 96M160 87 Q252 107 324 113\" fill=\"none\" stroke=\"#dfe7ee\" stroke-width=\"0.3\" transform=\"translate(0 -0.400)\"/><path d=\"M102 12 L86 150 M114 12 L130 150M102 12 L116.8 36 M114 12 L99.2 36 M99.2 36 H116.8M99.2 36 L118.4 50 M116.8 36 L97.6 50 M97.6 50 H118.4M97.6 50 L120.3 66 M118.4 50 L95.7 66 M95.7 66 H120.3M95.7 66 L121.9 80 M120.3 66 L94.1 80 M94.1 80 H121.9M94.1 80 L124 98 M121.9 80 L92 98 M92 98 H124M92 98 L126.1 116 M124 98 L89.9 116 M89.9 116 H126.1M89.9 116 L128.1 134 M126.1 116 L87.9 134 M87.9 134 H128.1M87.9 134 L130 150 M128.1 134 L86 150 M86 150 H130M102 12 L108 4 L114 12M99.2 36 L64 38 L98.3 44M87.6 36.7 L87 42 L76 37.4M116.8 36 L152 38 L117.7 44M128.4 36.7 L129 42 L140 37.4M95.7 66 L56 68 L94.7 75M82.6 66.7 L81.9 72.7 L69.5 67.4M120.3 66 L160 68 L121.3 75M133.4 66.7 L134.1 72.7 L146.5 67.4\" fill=\"none\" stroke=\"#46525d\" stroke-width=\"1.500\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M102 12 L86 150 M114 12 L130 150M102 12 L116.8 36 M114 12 L99.2 36 M99.2 36 H116.8M99.2 36 L118.4 50 M116.8 36 L97.6 50 M97.6 50 H118.4M97.6 50 L120.3 66 M118.4 50 L95.7 66 M95.7 66 H120.3M95.7 66 L121.9 80 M120.3 66 L94.1 80 M94.1 80 H121.9M94.1 80 L124 98 M121.9 80 L92 98 M92 98 H124M92 98 L126.1 116 M124 98 L89.9 116 M89.9 116 H126.1M89.9 116 L128.1 134 M126.1 116 L87.9 134 M87.9 134 H128.1M87.9 134 L130 150 M128.1 134 L86 150 M86 150 H130M102 12 L108 4 L114 12M99.2 36 L64 38 L98.3 44M87.6 36.7 L87 42 L76 37.4M116.8 36 L152 38 L117.7 44M128.4 36.7 L129 42 L140 37.4M95.7 66 L56 68 L94.7 75M82.6 66.7 L81.9 72.7 L69.5 67.4M120.3 66 L160 68 L121.3 75M133.4 66.7 L134.1 72.7 L146.5 67.4\" fill=\"none\" stroke=\"#dfe6ec\" stroke-width=\"0.500\" stroke-linejoin=\"round\" stroke-linecap=\"round\" transform=\"translate(-0.450 -0.300)\" opacity=\"0.9\"/><path d=\"M82 150 h8 M126 150 h8\" stroke=\"#8d8f8a\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"38\" x2=\"64\" y2=\"57\" stroke=\"#3f4850\" stroke-width=\"1\"/><ellipse cx=\"64\" cy=\"42\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"64\" cy=\"45\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"64\" cy=\"48\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"64\" cy=\"51\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"64\" cy=\"54\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><circle cx=\"64\" cy=\"57\" r=\"1.200\" fill=\"#30373e\"/><line x1=\"152\" y1=\"38\" x2=\"152\" y2=\"57\" stroke=\"#3f4850\" stroke-width=\"1\"/><ellipse cx=\"152\" cy=\"42\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"152\" cy=\"45\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"152\" cy=\"48\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"152\" cy=\"51\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"152\" cy=\"54\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><circle cx=\"152\" cy=\"57\" r=\"1.200\" fill=\"#30373e\"/><line x1=\"56\" y1=\"68\" x2=\"56\" y2=\"87\" stroke=\"#3f4850\" stroke-width=\"1\"/><ellipse cx=\"56\" cy=\"72\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"56\" cy=\"75\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"56\" cy=\"78\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"56\" cy=\"81\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"56\" cy=\"84\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><circle cx=\"56\" cy=\"87\" r=\"1.200\" fill=\"#30373e\"/><line x1=\"160\" y1=\"68\" x2=\"160\" y2=\"87\" stroke=\"#3f4850\" stroke-width=\"1\"/><ellipse cx=\"160\" cy=\"72\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"160\" cy=\"75\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"160\" cy=\"78\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"160\" cy=\"81\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><ellipse cx=\"160\" cy=\"84\" rx=\"3.600\" ry=\"1.500\" fill=\"url(#u9pg-figPylon-cer)\" stroke=\"#4f3524\" stroke-width=\"0.3\"/><circle cx=\"160\" cy=\"87\" r=\"1.200\" fill=\"#30373e\"/><line x1=\"172\" y1=\"16\" x2=\"114\" y2=\"14\" stroke=\"#fff\" stroke-width=\"2.200\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"172\" y1=\"16\" x2=\"114\" y2=\"14\" stroke=\"#18222c\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"172\" y1=\"36\" x2=\"156\" y2=\"44\" stroke=\"#fff\" stroke-width=\"2.200\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"172\" y1=\"36\" x2=\"156\" y2=\"44\" stroke=\"#18222c\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"238\" y1=\"104\" x2=\"226\" y2=\"93\" stroke=\"#fff\" stroke-width=\"2.200\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"238\" y1=\"104\" x2=\"226\" y2=\"93\" stroke=\"#18222c\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><text x=\"175\" y=\"19.5\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"cột điện bằng kim loại\">metal pylon</text><text x=\"175\" y=\"39.5\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"sứ cách điện\">insulators</text><text x=\"233\" y=\"114\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"dây dẫn điện\">conductor (wire)</text></g><rect x=\"3\" y=\"3\" width=\"314\" height=\"159\" rx=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"0.8\"/></svg>";

  var figPlug = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 112\" font-family=\"sans-serif\" font-size=\"10\"><defs><filter id=\"u9pg-figPlug-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"2.4\"/></filter><linearGradient id=\"u9pg-figPlug-desk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f1ece0\"/><stop offset=\"1\" stop-color=\"#d9d1bf\"/></linearGradient><linearGradient id=\"u9pg-figPlug-body\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#111418\"/><stop offset=\"0.16\" stop-color=\"#5a626c\"/><stop offset=\"0.34\" stop-color=\"#2b3037\"/><stop offset=\"0.85\" stop-color=\"#14171b\"/><stop offset=\"1\" stop-color=\"#050607\"/></linearGradient><linearGradient id=\"u9pg-figPlug-pin\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6f5a22\"/><stop offset=\"0.25\" stop-color=\"#fbeeb9\"/><stop offset=\"0.55\" stop-color=\"#cfae52\"/><stop offset=\"1\" stop-color=\"#6a531b\"/></linearGradient><filter id=\"u9pg-figPlug-sp\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.7\" numOctaves=\"2\" seed=\"3\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.15  0.5 0 0 0 -0.17\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><clipPath id=\"u9pg-figPlug-clip\"><rect x=\"3\" y=\"3\" width=\"324\" height=\"106\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#u9pg-figPlug-clip)\"><rect x=\"3\" y=\"3\" width=\"324\" height=\"106\" fill=\"url(#u9pg-figPlug-desk)\"/><rect x=\"3\" y=\"3\" width=\"324\" height=\"106\" fill=\"#000\" filter=\"url(#u9pg-figPlug-sp)\"/><path d=\"M-6 62 C40 66 70 56 108 61\" fill=\"none\" stroke=\"#000\" stroke-width=\"9\" opacity=\"0.4\" filter=\"url(#u9pg-figPlug-b2)\" transform=\"translate(2 6)\"/><rect x=\"106\" y=\"38\" width=\"86\" height=\"54\" rx=\"12\" fill=\"#000\" opacity=\"0.45\" filter=\"url(#u9pg-figPlug-b2)\"/><rect x=\"188\" y=\"46\" width=\"50\" height=\"7\" rx=\"1.5\" fill=\"#000\" opacity=\"0.4\" filter=\"url(#u9pg-figPlug-b2)\"/><path d=\"M186 43 H233 Q238 43 238 46.5 Q238 50 233 50 H186Z\" fill=\"url(#u9pg-figPlug-pin)\"/><circle cx=\"230\" cy=\"46.5\" r=\"1.7\" fill=\"#3d3a2c\"/><circle cx=\"230.400\" cy=\"46.9\" r=\"1.1\" fill=\"#d9d3bd\"/><rect x=\"188\" y=\"69\" width=\"50\" height=\"7\" rx=\"1.5\" fill=\"#000\" opacity=\"0.4\" filter=\"url(#u9pg-figPlug-b2)\"/><path d=\"M186 66 H233 Q238 66 238 69.5 Q238 73 233 73 H186Z\" fill=\"url(#u9pg-figPlug-pin)\"/><circle cx=\"230\" cy=\"69.5\" r=\"1.7\" fill=\"#3d3a2c\"/><circle cx=\"230.400\" cy=\"69.9\" r=\"1.1\" fill=\"#d9d3bd\"/><path d=\"M-6 58 C40 62 70 52 104 57\" fill=\"none\" stroke=\"#0b0d10\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M-6 58 C40 62 70 52 104 57\" fill=\"none\" stroke=\"#3b4149\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M-6 56 C40 60 70 50 104 55\" fill=\"none\" stroke=\"#8d96a0\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\"0.8\"/><path d=\"M84 50 H108 V66 H84 Q80 58 84 50Z\" fill=\"url(#u9pg-figPlug-body)\"/><path d=\"M88 50.500 V65.500 M93 50.500 V65.500 M98 50.500 V65.500 M103 50.500 V65.500\" stroke=\"#000\" stroke-width=\"1.1\" opacity=\"0.6\"/><path d=\"M118 30 H176 Q190 30 190 44 V72 Q190 86 176 86 H118 Q104 84 104 68 V48 Q104 32 118 30Z\" fill=\"url(#u9pg-figPlug-body)\"/><path d=\"M120 33.500 H176 Q186 34 187 44\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1\" opacity=\"0.3\" stroke-linecap=\"round\"/><path d=\"M126 44 H166 M126 51 H166 M126 58 H166 M126 65 H166 M126 72 H166\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M126 45.200 H166 M126 52.200 H166 M126 59.200 H166 M126 66.200 H166 M126 73.200 H166\" stroke=\"#fff\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.22\"/><rect x=\"186\" y=\"34\" width=\"5\" height=\"48\" rx=\"2\" fill=\"#0a0c0e\"/><line x1=\"105\" y1=\"20\" x2=\"130\" y2=\"36\" stroke=\"#20262c\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><circle cx=\"130\" cy=\"36\" r=\"1.5\" fill=\"#20262c\"/><line x1=\"214\" y1=\"90\" x2=\"222\" y2=\"73\" stroke=\"#20262c\" stroke-width=\"0.9\" stroke-linecap=\"round\"/><circle cx=\"222\" cy=\"73\" r=\"1.5\" fill=\"#20262c\"/><text x=\"105\" y=\"17\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"thân: nhựa (vật cách điện)\">body: plastic (insulator)</text><text x=\"199\" y=\"100\" text-anchor=\"start\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"chốt cắm: kim loại (vật dẫn điện)\">pins: metal (conductor)</text></g><rect x=\"3\" y=\"3\" width=\"324\" height=\"106\" rx=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"0.8\"/></svg>";

  var figTester = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 125\" font-family=\"sans-serif\" font-size=\"10\"><defs><linearGradient id=\"u9pg-figTester-st\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6b7178\"/><stop offset=\"0.25\" stop-color=\"#f4f6f8\"/><stop offset=\"0.5\" stop-color=\"#b9c0c7\"/><stop offset=\"1\" stop-color=\"#5a6067\"/></linearGradient><linearGradient id=\"u9pg-figTester-bootred\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7d1512\"/><stop offset=\"0.25\" stop-color=\"#ff8a80\"/><stop offset=\"0.5\" stop-color=\"#d8322b\"/><stop offset=\"1\" stop-color=\"#6f100d\"/></linearGradient><linearGradient id=\"u9pg-figTester-bootblk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0b0d10\"/><stop offset=\"0.25\" stop-color=\"#7f8892\"/><stop offset=\"0.5\" stop-color=\"#2c3138\"/><stop offset=\"1\" stop-color=\"#050608\"/></linearGradient><filter id=\"u9pg-figTester-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"1.8\"/></filter><linearGradient id=\"u9pg-figTester-bar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a6a3c\"/><stop offset=\"0.2\" stop-color=\"#ecd2a2\"/><stop offset=\"0.5\" stop-color=\"#c8a46e\"/><stop offset=\"1\" stop-color=\"#7d5c30\"/></linearGradient></defs><g stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.2\" stroke-linecap=\"square\"><line x1=\"30\" y1=\"25\" x2=\"136\" y2=\"25\"/><line x1=\"136\" y1=\"19\" x2=\"136\" y2=\"31\" stroke-width=\"3\"/><line x1=\"144\" y1=\"13\" x2=\"144\" y2=\"37\"/><line x1=\"144\" y1=\"25\" x2=\"250\" y2=\"25\"/><line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"95\"/><line x1=\"250\" y1=\"25\" x2=\"250\" y2=\"95\"/><line x1=\"30\" y1=\"95\" x2=\"71\" y2=\"95\"/><circle cx=\"80\" cy=\"95\" r=\"9\"/><line x1=\"73.6\" y1=\"88.6\" x2=\"86.4\" y2=\"101.4\" stroke-width=\"1\"/><line x1=\"73.6\" y1=\"101.4\" x2=\"86.4\" y2=\"88.6\" stroke-width=\"1\"/><line x1=\"89\" y1=\"95\" x2=\"134\" y2=\"95\"/><line x1=\"238\" y1=\"95\" x2=\"250\" y2=\"95\"/></g><g opacity=\"0.300\" filter=\"url(#u9pg-figTester-b2)\" fill=\"#000\"><rect x=\"134\" y=\"101\" width=\"104\" height=\"6\" rx=\"3\"/></g><rect x=\"163\" y=\"89.500\" width=\"46\" height=\"11\" rx=\"1.500\" fill=\"url(#u9pg-figTester-bar)\" stroke=\"#6b4f29\" stroke-width=\"0.4\"/><g transform=\"translate(171 95) scale(1.4 1.4)\"><path d=\"M-27 -4.500 Q-29 0 -27 4.500 H-13 Q-10 0 -13 -4.500Z\" fill=\"url(#u9pg-figTester-bootred)\"/><path d=\"M-24 -4.300 V4.300 M-21 -4.500 V4.500 M-18 -4.500 V4.500\" stroke=\"#000\" stroke-width=\"0.6\" opacity=\"0.35\"/><path d=\"M-25 -3 H-14\" stroke=\"#fff\" stroke-width=\"0.8\" opacity=\"0.4\" stroke-linecap=\"round\"/><path d=\"M-15 -4.800 L-5 -6 L0 -4.600 L0.600 -2.800 L-11 -0.800 L-15 -1Z\" fill=\"url(#u9pg-figTester-st)\" stroke=\"#474d54\" stroke-width=\"0.4\" stroke-linejoin=\"round\"/><path d=\"M-15 4.800 L-5 6 L0 4.600 L0.600 2.800 L-11 0.800 L-15 1Z\" fill=\"#9aa1a8\" stroke=\"#474d54\" stroke-width=\"0.4\" stroke-linejoin=\"round\"/><path d=\"M-9 -1.300 l1.500 1 l1.500 -1.600 l1.500 1 l1.500 -1.500 l1.500 1 l1.500 -1.300\" fill=\"none\" stroke=\"#474d54\" stroke-width=\"0.500\"/><path d=\"M-9 1.300 l1.500 -1 l1.500 1.600 l1.500 -1 l1.500 1.500 l1.500 -1 l1.500 1.300\" fill=\"none\" stroke=\"#474d54\" stroke-width=\"0.500\"/><circle cx=\"-11.500\" cy=\"0\" r=\"1.300\" fill=\"#5a6067\" stroke=\"#2f3439\" stroke-width=\"0.3\"/><path d=\"M-13 -4.300 L-5 -5.300\" stroke=\"#fff\" stroke-width=\"0.600\" opacity=\"0.8\" stroke-linecap=\"round\"/></g><g transform=\"translate(201 95) scale(-1.4 1.4)\"><path d=\"M-27 -4.500 Q-29 0 -27 4.500 H-13 Q-10 0 -13 -4.500Z\" fill=\"url(#u9pg-figTester-bootblk)\"/><path d=\"M-24 -4.300 V4.300 M-21 -4.500 V4.500 M-18 -4.500 V4.500\" stroke=\"#000\" stroke-width=\"0.6\" opacity=\"0.35\"/><path d=\"M-25 -3 H-14\" stroke=\"#fff\" stroke-width=\"0.8\" opacity=\"0.4\" stroke-linecap=\"round\"/><path d=\"M-15 -4.800 L-5 -6 L0 -4.600 L0.600 -2.800 L-11 -0.800 L-15 -1Z\" fill=\"url(#u9pg-figTester-st)\" stroke=\"#474d54\" stroke-width=\"0.4\" stroke-linejoin=\"round\"/><path d=\"M-15 4.800 L-5 6 L0 4.600 L0.600 2.800 L-11 0.800 L-15 1Z\" fill=\"#9aa1a8\" stroke=\"#474d54\" stroke-width=\"0.4\" stroke-linejoin=\"round\"/><path d=\"M-9 -1.300 l1.500 1 l1.500 -1.600 l1.500 1 l1.500 -1.500 l1.500 1 l1.500 -1.300\" fill=\"none\" stroke=\"#474d54\" stroke-width=\"0.500\"/><path d=\"M-9 1.300 l1.500 -1 l1.500 1.600 l1.500 -1 l1.500 1.500 l1.500 -1 l1.500 1.300\" fill=\"none\" stroke=\"#474d54\" stroke-width=\"0.500\"/><circle cx=\"-11.500\" cy=\"0\" r=\"1.300\" fill=\"#5a6067\" stroke=\"#2f3439\" stroke-width=\"0.3\"/><path d=\"M-13 -4.300 L-5 -5.300\" stroke=\"#fff\" stroke-width=\"0.600\" opacity=\"0.8\" stroke-linecap=\"round\"/></g><text x=\"140\" y=\"9\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"pin\">cell</text><text x=\"80\" y=\"117\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"bóng đèn\">lamp</text><line x1=\"222\" y1=\"103\" x2=\"236\" y2=\"114\" stroke=\"currentColor\" stroke-width=\"0.7\"/><text x=\"239\" y=\"117.5\" text-anchor=\"start\" fill=\"currentColor\" data-vi=\"kẹp cá sấu\">crocodile clips</text><line x1=\"186\" y1=\"89\" x2=\"186\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"0.7\"/><text x=\"186\" y=\"57\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"vật liệu cần thử\">material to test</text></svg>";

  // ---------- 9.5 ----------
  var figTrain = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 86\" font-family=\"sans-serif\" font-size=\"10\"><defs><filter id=\"u9pg-figTrain-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"1.6\"/></filter><linearGradient id=\"u9pg-figTrain-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfe6f5\"/><stop offset=\"1\" stop-color=\"#f3f6ee\"/></linearGradient><linearGradient id=\"u9pg-figTrain-body\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f6dd8f\"/><stop offset=\"0.6\" stop-color=\"#e7c463\"/><stop offset=\"1\" stop-color=\"#b98f34\"/></linearGradient><linearGradient id=\"u9pg-figTrain-bal\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a59c8c\"/><stop offset=\"1\" stop-color=\"#6f675a\"/></linearGradient><radialGradient id=\"u9pg-figTrain-el\" cx=\"0.3\" cy=\"0.32\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#bfe3ff\"/><stop offset=\"0.55\" stop-color=\"#2a8bd6\"/><stop offset=\"1\" stop-color=\"#0d4c86\"/></radialGradient><radialGradient id=\"u9pg-figTrain-wh\" cx=\"0.3\" cy=\"0.32\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#8d959d\"/><stop offset=\"0.55\" stop-color=\"#4b5259\"/><stop offset=\"1\" stop-color=\"#1c2025\"/></radialGradient><filter id=\"u9pg-figTrain-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.01 0.4\" numOctaves=\"2\" seed=\"8\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0 0.05  1 0 0 0 -0.35\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u9pg-figTrain-gravel\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"2\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.1  1.3 0 0 0 -0.4\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><clipPath id=\"u9pg-figTrain-clip\"><rect x=\"3\" y=\"3\" width=\"314\" height=\"66\" rx=\"7\"/></clipPath></defs><g clip-path=\"url(#u9pg-figTrain-clip)\"><rect x=\"3\" y=\"3\" width=\"314\" height=\"66\" fill=\"url(#u9pg-figTrain-sky)\"/><path d=\"M3 52 Q70 40 140 49 T320 44 V62 H3Z\" fill=\"#a8c79a\" opacity=\"0.8\"/><rect x=\"3\" y=\"57\" width=\"314\" height=\"12\" fill=\"url(#u9pg-figTrain-bal)\"/><rect x=\"3\" y=\"57\" width=\"314\" height=\"12\" fill=\"#000\" filter=\"url(#u9pg-figTrain-gravel)\"/><rect x=\"8\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"20\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"32\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"44\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"56\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"68\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"80\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"92\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"104\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"116\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"128\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"140\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"152\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"164\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"176\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"188\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"200\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"212\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"224\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"236\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"248\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"260\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"272\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"284\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"296\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"308\" y=\"60\" width=\"6\" height=\"3.500\" rx=\"0.6\" fill=\"#6b4a2c\"/><rect x=\"3\" y=\"58.500\" width=\"314\" height=\"2.200\" fill=\"#565d64\"/><rect x=\"3\" y=\"58.500\" width=\"314\" height=\"0.700\" fill=\"#e3e8ec\"/><rect x=\"22\" y=\"57\" width=\"270\" height=\"3\" fill=\"#000\" opacity=\"0.45\" filter=\"url(#u9pg-figTrain-b2)\"/><path d=\"M80 40 H90 M150 40 H160 M220 40 H230\" stroke=\"#22272d\" stroke-width=\"2.400\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"44\" width=\"52\" height=\"4.500\" rx=\"1\" fill=\"#22272d\"/><rect x=\"20\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"url(#u9pg-figTrain-body)\"/><rect x=\"20\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"#000\" filter=\"url(#u9pg-figTrain-grain)\"/><rect x=\"21\" y=\"20\" width=\"58\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.45\"/><rect x=\"20\" y=\"40\" width=\"60\" height=\"5\" rx=\"2\" fill=\"#000\" opacity=\"0.18\"/><path d=\"M40 19.500 V44.500 M60 19.500 V44.500\" stroke=\"#7a5a20\" stroke-width=\"0.5\" opacity=\"0.6\"/><circle cx=\"40\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"60\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"34\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"34\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"34\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"34\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><circle cx=\"66\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"66\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"66\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"66\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><line x1=\"35\" y1=\"11\" x2=\"61\" y2=\"11\" stroke=\"#1668b8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"65 11 58.3 13.7 58.3 8.3\" fill=\"#1668b8\"/><rect x=\"94\" y=\"44\" width=\"52\" height=\"4.500\" rx=\"1\" fill=\"#22272d\"/><rect x=\"90\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"url(#u9pg-figTrain-body)\"/><rect x=\"90\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"#000\" filter=\"url(#u9pg-figTrain-grain)\"/><rect x=\"91\" y=\"20\" width=\"58\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.45\"/><rect x=\"90\" y=\"40\" width=\"60\" height=\"5\" rx=\"2\" fill=\"#000\" opacity=\"0.18\"/><path d=\"M110 19.500 V44.500 M130 19.500 V44.500\" stroke=\"#7a5a20\" stroke-width=\"0.5\" opacity=\"0.6\"/><circle cx=\"110\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"130\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"104\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"104\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"104\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"104\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><circle cx=\"136\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"136\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"136\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"136\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><line x1=\"105\" y1=\"11\" x2=\"131\" y2=\"11\" stroke=\"#1668b8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"135 11 128.3 13.7 128.3 8.3\" fill=\"#1668b8\"/><rect x=\"164\" y=\"44\" width=\"52\" height=\"4.500\" rx=\"1\" fill=\"#22272d\"/><rect x=\"160\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"url(#u9pg-figTrain-body)\"/><rect x=\"160\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"#000\" filter=\"url(#u9pg-figTrain-grain)\"/><rect x=\"161\" y=\"20\" width=\"58\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.45\"/><rect x=\"160\" y=\"40\" width=\"60\" height=\"5\" rx=\"2\" fill=\"#000\" opacity=\"0.18\"/><path d=\"M180 19.500 V44.500 M200 19.500 V44.500\" stroke=\"#7a5a20\" stroke-width=\"0.5\" opacity=\"0.6\"/><circle cx=\"180\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"200\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"174\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"174\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"174\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"174\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><circle cx=\"206\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"206\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"206\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"206\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><line x1=\"175\" y1=\"11\" x2=\"201\" y2=\"11\" stroke=\"#1668b8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"205 11 198.3 13.7 198.3 8.3\" fill=\"#1668b8\"/><rect x=\"234\" y=\"44\" width=\"52\" height=\"4.500\" rx=\"1\" fill=\"#22272d\"/><rect x=\"230\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"url(#u9pg-figTrain-body)\"/><rect x=\"230\" y=\"19\" width=\"60\" height=\"26\" rx=\"3\" fill=\"#000\" filter=\"url(#u9pg-figTrain-grain)\"/><rect x=\"231\" y=\"20\" width=\"58\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\"0.45\"/><rect x=\"230\" y=\"40\" width=\"60\" height=\"5\" rx=\"2\" fill=\"#000\" opacity=\"0.18\"/><path d=\"M250 19.500 V44.500 M270 19.500 V44.500\" stroke=\"#7a5a20\" stroke-width=\"0.5\" opacity=\"0.6\"/><circle cx=\"250\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"270\" cy=\"33\" r=\"4\" fill=\"url(#u9pg-figTrain-el)\"/><circle cx=\"244\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"244\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"244\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"244\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><circle cx=\"276\" cy=\"53\" r=\"5.500\" fill=\"url(#u9pg-figTrain-wh)\"/><circle cx=\"276\" cy=\"53\" r=\"5.500\" fill=\"none\" stroke=\"#14171b\" stroke-width=\"0.8\"/><circle cx=\"276\" cy=\"53\" r=\"3.300\" fill=\"none\" stroke=\"#6d757d\" stroke-width=\"0.5\"/><circle cx=\"276\" cy=\"53\" r=\"1.300\" fill=\"#c9cfd5\"/><line x1=\"245\" y1=\"11\" x2=\"271\" y2=\"11\" stroke=\"#1668b8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"275 11 268.3 13.7 268.3 8.3\" fill=\"#1668b8\"/></g><rect x=\"3\" y=\"3\" width=\"314\" height=\"66\" rx=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"0.8\"/><text x=\"160\" y=\"81\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"mọi phần chạy cùng một tốc độ\">every part moves at the same speed</text></svg>";

  var figOrder = svg("0 0 330 125",
    loop(15, 25, 150, 80, [P("cell", 45), P("swc", 105)], [P("buz", 40), P("lamp", 85), P("amm", 125)]) +
    loop(180, 25, 315, 80, [P("cell", 205), P("amm", 250), P("swc", 290)], [P("lamp", 220), P("buz", 275)]) +
    T(165, 120, "same components, different order: the same current", "cùng linh kiện, khác thứ tự: dòng điện như nhau"));

  function figPair(right, reading, readingVi, caption, captionVi) {
    return svg("0 0 330 120",
      loop(15, 25, 145, 80, [P("cell", 80)], [P("lamp", 50), P("amm", 110)]) +
      T(110, 100, "1.4 A", "1,4 A", "middle", null, 11) + T(80, 115, "one cell, one lamp", "một pin, một đèn") +
      loop(185, 25, 315, 80, right[0], right[1]) +
      T(right[2], 100, reading, readingVi, "middle", null, 11) + T(250, 115, caption, captionVi));
  }
  var figCells = figPair([[P("cells2", 250)], [P("lamp", 220), P("amm", 280), ], 280], "2.8 A", "2,8 A", "two cells: brighter lamp", "hai pin: đèn sáng hơn");
  var figLamps = figPair([[P("cell", 250)], [P("lamp", 210), P("lamp", 238), P("amm", 285)], 285], "0.7 A", "0,7 A", "two lamps: dimmer lamps", "hai đèn: các đèn mờ hơn");

  var figCards = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 94\" font-family=\"sans-serif\" font-size=\"10\"><defs><linearGradient id=\"u9pg-figCards-wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a63\"/><stop offset=\"1\" stop-color=\"#a97a45\"/></linearGradient><filter id=\"u9pg-figCards-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.008 0.3\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.05  1.3 0 0 0 -0.4\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u9pg-figCards-b2\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"2\"/></filter><linearGradient id=\"u9pg-figCards-paper\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#ece8dc\"/></linearGradient><filter id=\"u9pg-figCards-fib\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.7\" numOctaves=\"2\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.4  0 0 0 0 0.35  0 0 0 0 0.2  0.35 0 0 0 -0.13\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><clipPath id=\"u9pg-figCards-clip\"><rect x=\"3\" y=\"2\" width=\"224\" height=\"74\" rx=\"6\"/></clipPath></defs><g clip-path=\"url(#u9pg-figCards-clip)\"><rect x=\"3\" y=\"2\" width=\"224\" height=\"74\" rx=\"0\" fill=\"url(#u9pg-figCards-wood)\"/><rect x=\"3\" y=\"2\" width=\"224\" height=\"74\" rx=\"0\" fill=\"#000\" filter=\"url(#u9pg-figCards-grain)\"/><rect x=\"11.5\" y=\"12\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figCards-b2)\"/><rect x=\"10\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"url(#u9pg-figCards-paper)\"/><rect x=\"10\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" filter=\"url(#u9pg-figCards-fib)\"/><rect x=\"10\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"none\" stroke=\"#8d8672\" stroke-width=\"0.4\"/><rect x=\"86.5\" y=\"12\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figCards-b2)\"/><rect x=\"85\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"url(#u9pg-figCards-paper)\"/><rect x=\"85\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" filter=\"url(#u9pg-figCards-fib)\"/><rect x=\"85\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"none\" stroke=\"#8d8672\" stroke-width=\"0.4\"/><rect x=\"161.5\" y=\"12\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" opacity=\"0.5\" filter=\"url(#u9pg-figCards-b2)\"/><rect x=\"160\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"url(#u9pg-figCards-paper)\"/><rect x=\"160\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"#000\" filter=\"url(#u9pg-figCards-fib)\"/><rect x=\"160\" y=\"8\" width=\"60\" height=\"60\" rx=\"2\" fill=\"none\" stroke=\"#8d8672\" stroke-width=\"0.4\"/><g stroke=\"#1d2126\" fill=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\"><line x1=\"10\" y1=\"38\" x2=\"36\" y2=\"38\"/><line x1=\"36\" y1=\"32\" x2=\"36\" y2=\"44\" stroke-width=\"3.2\"/><line x1=\"44\" y1=\"26\" x2=\"44\" y2=\"50\"/><line x1=\"44\" y1=\"38\" x2=\"70\" y2=\"38\"/><line x1=\"85\" y1=\"38\" x2=\"106\" y2=\"38\"/><circle cx=\"115\" cy=\"38\" r=\"9\"/><line x1=\"108.6\" y1=\"31.6\" x2=\"121.4\" y2=\"44.4\" stroke-width=\"1.2\"/><line x1=\"108.6\" y1=\"44.4\" x2=\"121.4\" y2=\"31.6\" stroke-width=\"1.2\"/><line x1=\"124\" y1=\"38\" x2=\"145\" y2=\"38\"/><path d=\"M160 38 H190 V68\" stroke-linejoin=\"round\"/></g></g><text x=\"40\" y=\"88\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"thẻ pin\">cell card</text><text x=\"115\" y=\"88\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"thẻ đèn\">lamp card</text><text x=\"190\" y=\"88\" text-anchor=\"middle\" fill=\"currentColor\" data-vi=\"thẻ góc\">corner card</text></svg>";

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 9,
    sections: {
      // ======================= 9.1 Flow of electricity =======================
      "9.1": {
        defs: {
          "cell": { en: "a store of chemical energy with a + and a − terminal; in a circuit its energy is changed to electrical energy", vi: "nơi dự trữ năng lượng hoá học, có cực + và cực −; trong mạch, năng lượng đó được chuyển thành năng lượng điện" },
          "battery": { en: "two or more cells joined together", vi: "hai hay nhiều pin được nối với nhau" },
          "terminals": { en: "the two connections of a cell or other component, marked + (positive) and − (negative)", vi: "hai đầu nối của pin hay linh kiện khác, ghi + (dương) và − (âm)" },
          "components": { en: "the parts that are joined together to make a circuit, such as cells, lamps, switches and buzzers", vi: "các bộ phận được nối với nhau tạo thành mạch điện, như pin, bóng đèn, công tắc, chuông" },
          "electrons": { en: "tiny particles inside atoms; they have a negative charge, and their flow round a circuit is the current", vi: "những hạt rất nhỏ bên trong nguyên tử; chúng mang điện tích âm và dòng chuyển động của chúng quanh mạch là dòng điện" },
          "current": { en: "the flow of electrons around a circuit", vi: "dòng các electron chuyển động quanh mạch điện" },
          "free to move": { en: "able to travel through a material; some of the electrons in a metal are free to move", vi: "có thể di chuyển xuyên qua vật liệu; một số electron trong kim loại tự do chuyển động" },
          "negative charge": { en: "the kind of electric charge an electron has, shown by the − sign", vi: "loại điện tích mà electron mang, kí hiệu bằng dấu −" },
          "attract": { en: "to pull towards each other; opposite charges (+ and −) attract", vi: "kéo lại gần nhau; điện tích trái dấu (+ và −) hút nhau" },
          "repel": { en: "to push away from each other; like charges (+ and +, or − and −) repel", vi: "đẩy ra xa nhau; điện tích cùng dấu (+ và +, hoặc − và −) đẩy nhau" }
        },
        blocks: [
          { h: { en: "Current", vi: "Dòng điện" } },
          { key: { en: "Close the switch and the lamp lights: something is ==flowing all the way round== the circuit.",
                   vi: "Đóng công tắc thì đèn sáng: có một thứ đang ==chạy vòng quanh suốt== mạch điện." }, ideas: [0] },
          { pts: [
            { en: "The circuit in the picture is a cell, a switch and a lamp joined by wires.",
              vi: "Mạch trong hình gồm một pin, một công tắc và một bóng đèn nối với nhau bằng dây." },
            { en: "When the switch is closed, the lamp lights.",
              vi: "Khi đóng công tắc, đèn sáng." }
          ], ideas: [0] },
          { fig: { svg: figCircuit, caption: { en: "Electrons flow from the − terminal, round the circuit, to the + terminal", vi: "Electron chạy từ cực −, đi vòng quanh mạch, về cực +" } } },
          { pts: [
            { en: "A **cell** stores chemical energy; in a circuit it is changed to electrical energy.",
              vi: "**Pin (cell)** dự trữ năng lượng hoá học; trong mạch, năng lượng này được chuyển thành năng lượng điện." },
            { en: "A **battery** is two or more cells joined together. An electric car's battery has ==hundreds of cells==.",
              vi: "**Bộ pin (battery)** là hai hay nhiều pin nối với nhau. Bộ pin của ô tô điện có ==hàng trăm pin==." }
          ], ideas: [1] },
          { pts: [
            { en: "A cell has two connections called **terminals**: ==positive (+) and negative (−)==.",
              vi: "Pin có hai đầu nối gọi là **cực (terminals)**: ==cực dương (+) và cực âm (−)==." },
            { en: "Batteries, power supplies and many other **components** have two terminals too.",
              vi: "Bộ pin, nguồn điện và nhiều **linh kiện (components)** khác cũng có hai cực." },
            { en: "Look for the + and − marks printed on a cell.",
              vi: "Hãy tìm dấu + và − in trên vỏ pin." }
          ], ideas: [2] },
          { pts: [
            { en: "Everything is made of atoms, and atoms contain even smaller particles. One kind is the electron.",
              vi: "Mọi vật đều được cấu tạo từ nguyên tử, và nguyên tử chứa những hạt còn nhỏ hơn. Một loại trong đó là electron." },
            { en: "In a circuit, the negative terminal pushes **electrons** around the wires.",
              vi: "Trong mạch, cực âm đẩy các **electron (electrons)** chạy quanh dây dẫn." }
          ], ideas: [3] },
          { pts: [
            { en: "The flow of electrons around the circuit is called the ==**current**==.",
              vi: "Dòng chuyển động của electron quanh mạch được gọi là ==**dòng điện (current)**==." }
          ], ideas: [4] },
          { q: [
            { en: "Getting started: which of these must be in a complete circuit for a current to flow – a lamp, a cell, a switch, a wire?",
              vi: "Khởi động: thứ nào phải có trong một mạch kín để dòng điện chạy – bóng đèn, pin, công tắc, dây dẫn?" },
            { en: "Which of these flows around a complete circuit: voltage, wires, current or heat?",
              vi: "Thứ nào chạy vòng quanh một mạch kín: hiệu điện thế, dây dẫn, dòng điện hay nhiệt?" }
          ] },

          { h: { en: "More about electrons", vi: "Tìm hiểu thêm về electron" } },
          { key: { en: "Electrons are negative, so they are pushed out of the − terminal and ==pulled round to the + terminal==.",
                   vi: "Electron mang điện âm nên bị đẩy ra khỏi cực − và ==bị kéo vòng về cực +==." }, ideas: [7] },
          { pts: [
            { en: "In a metal, some of the electrons are **free to move**: they can travel through the metal.",
              vi: "Trong kim loại, một số electron **tự do chuyển động (free to move)**: chúng có thể di chuyển xuyên qua kim loại." },
            { en: "In a piece of metal on its own, they move ==randomly, in all directions==.",
              vi: "Trong một miếng kim loại để riêng, chúng chuyển động ==hỗn loạn, theo mọi hướng==." },
            { en: "Put the metal into a circuit and they ==all move the same way==.",
              vi: "Khi mắc kim loại vào mạch, chúng ==cùng chuyển động theo một hướng==." },
            { en: "Electrons are very small: the diagram below is not to scale.",
              vi: "Electron rất nhỏ: hình dưới đây không theo đúng tỉ lệ." }
          ], ideas: [5] },
          { fig: { svg: figMetal, caption: { en: "Free electrons in a metal: random on their own, all one way in a circuit", vi: "Electron tự do trong kim loại: hỗn loạn khi để riêng, cùng một hướng khi ở trong mạch" }, wide: true } },
          { pts: [
            { en: "Electrons have a **negative charge**.",
              vi: "Electron mang **điện tích âm (negative charge)**." },
            { en: "Opposite charges **attract** (pull together); like charges **repel** (push apart).",
              vi: "Điện tích trái dấu thì **hút (attract)** nhau (kéo lại gần); cùng dấu thì **đẩy (repel)** nhau (đẩy ra xa)." },
            { en: "So: + and − attract, + and + repel, − and − repel.",
              vi: "Vậy: + và − hút nhau, + và + đẩy nhau, − và − đẩy nhau." }
          ], ideas: [6] },
          { fig: { svg: figCharges, caption: { en: "Opposite charges attract; like charges repel", vi: "Điện tích trái dấu hút nhau; cùng dấu đẩy nhau" } } },
          { pts: [
            { en: "So electrons are pushed away from the negative terminal and pulled towards the positive terminal.",
              vi: "Vì vậy electron bị cực âm đẩy ra và bị cực dương hút về." },
            { en: "They flow round the circuit ==from − to +==.",
              vi: "Chúng chạy vòng quanh mạch ==từ − đến +==." }
          ], ideas: [7] },
          { pts: [
            { en: "One break anywhere in the circuit and ==all the electrons stop flowing==.",
              vi: "Chỉ cần mạch hở ở một chỗ bất kì là ==mọi electron đều ngừng chạy==." },
            { en: "Electrons can only flow in a complete circuit.",
              vi: "Electron chỉ chạy được trong mạch kín." }
          ], ideas: [8] },
          { q: [
            { en: "Name the particles that move around a circuit when a current flows.",
              vi: "Gọi tên các hạt chuyển động quanh mạch khi có dòng điện." },
            { en: "Fill the gaps with attracted, repelled, positive, negative, electrons or atoms (use a word once, more than once or not at all): Current in a circuit is the movement of … . These particles have a … charge. They are … by the positive terminal of a battery and … by the negative terminal.",
              vi: "Điền vào chỗ trống bằng hút, đẩy, dương, âm, electron hoặc nguyên tử (mỗi từ dùng một lần, nhiều lần hoặc không dùng): Dòng điện trong mạch là sự chuyển động của … . Các hạt này mang điện tích … . Chúng bị cực dương của bộ pin … và bị cực âm … ." }
          ] },

          { h: { en: "Activity 9.1.1: Modelling electron flow", vi: "Hoạt động 9.1.1: Mô hình dòng electron" } },
          { key: { en: "A loop of string can model how electrons move round a circuit.",
                   vi: "Một vòng dây có thể làm mô hình cho cách electron chạy quanh mạch." }, ideas: [9] },
          { pts: [
            { en: "Groups of 4–6. You need a ball of string, scissors and coloured tape or a coloured marker pen.",
              vi: "Nhóm 4–6 bạn. Cần một cuộn dây, kéo và băng dính màu hoặc bút đánh dấu màu." },
            { en: "Tie the string into a loop big enough for everyone to hold, and mark it every 10 cm or so.",
              vi: "Buộc sợi dây thành một vòng đủ lớn để cả nhóm cầm, và đánh dấu khoảng 10 cm một lần." },
            { en: "Stand in a circle facing the centre. Everyone holds the loop in both hands – tight, but able to move.",
              vi: "Đứng thành vòng tròn, quay vào giữa. Mọi người cầm vòng dây bằng hai tay – căng nhưng vẫn trượt được." },
            { en: "One person is the cell and pulls the string through the others' hands; the others are components such as lamps or buzzers.",
              vi: "Một bạn đóng vai pin và kéo dây trượt qua tay các bạn khác; các bạn còn lại là linh kiện như bóng đèn hay chuông." },
            { en: "Watch the coloured marks to see how the string moves.",
              vi: "Quan sát các vạch màu để thấy sợi dây chuyển động thế nào." }
          ], ideas: [9] },
          { fig: { svg: figString, caption: { en: "The string-loop model of a circuit", vi: "Mô hình mạch điện bằng vòng dây" } } },
          { q: [
            { en: "Which part of the 'circuit' made the string move?", vi: "Bộ phận nào của 'mạch' làm sợi dây chuyển động?" },
            { en: "Once the string started to move, was its speed the same all the way round, or different?", vi: "Khi dây bắt đầu chạy, tốc độ của nó có như nhau ở mọi chỗ trên vòng không, hay khác nhau?" },
            { en: "Could the string move in one part of the loop but not in another part?", vi: "Sợi dây có thể chạy ở một phần của vòng mà đứng yên ở phần khác không?" },
            { en: "Which particles do the coloured marks stand for?", vi: "Các vạch màu tượng trưng cho hạt nào?" },
            { en: "In what ways does this model show what happens in a real circuit correctly, and in what ways not?", vi: "Mô hình này thể hiện đúng những gì xảy ra trong mạch thật ở điểm nào, và chưa đúng ở điểm nào?" }
          ] },

          { h: { en: "Think like a scientist: Making predictions about current", vi: "Tư duy như nhà khoa học: Dự đoán về dòng điện" } },
          { key: { en: "Predict, then test: do four lamps placed far apart light ==at the same time==?",
                   vi: "Dự đoán rồi kiểm tra: bốn bóng đèn đặt xa nhau có sáng ==cùng một lúc== không?" }, ideas: [10] },
          { pts: [
            { en: "Whole class. You need a power supply or battery, wires longer than 2 m and 4 identical lamps that can work in series.",
              vi: "Cả lớp. Cần một nguồn điện hoặc bộ pin, dây dài hơn 2 m và 4 bóng đèn giống nhau mắc nối tiếp được." },
            { en: "Put lamp 1 close to the − terminal, lamp 2 several metres along, and lamp 3 a similar distance further.",
              vi: "Đặt đèn 1 sát cực −, đèn 2 cách đó vài mét, và đèn 3 xa thêm một khoảng tương tự." },
            { en: "Put lamp 4 close to the + terminal. Do not switch on yet!",
              vi: "Đặt đèn 4 sát cực +. Chưa bật điện vội!" }
          ], ideas: [10] },
          { fig: { svg: figFourLamps, caption: { en: "Four lamps spread out along a long circuit", vi: "Bốn bóng đèn rải dọc một mạch điện dài" } } },
          { q: [
            { en: "What will happen when the supply is switched on? Will all the lamps light at the same time? If not, in what order?",
              vi: "Điều gì sẽ xảy ra khi bật nguồn? Các đèn có sáng cùng lúc không? Nếu không thì theo thứ tự nào?" },
            { en: "Is this prediction testable? What is a testable prediction called?",
              vi: "Dự đoán này có kiểm tra được không? Một dự đoán kiểm tra được gọi là gì?" },
            { en: "Now switch on. Describe what you see, and try to explain it using the flow of electrons.",
              vi: "Bây giờ bật điện. Mô tả điều em thấy và thử giải thích bằng dòng chuyển động của electron." }
          ] }
        ]
      },

      // ======================= 9.2 Electrical circuits =======================
      "9.2": {
        defs: {
          "circuit diagram": { en: "a drawing of a circuit that uses standard symbols for the components and straight lines for the wires", vi: "hình vẽ mạch điện dùng kí hiệu chuẩn cho linh kiện và nét thẳng cho dây nối" },
          "circuit symbols": { en: "the standard drawings for components (cell, lamp, switch…), the same in every country", vi: "các hình vẽ chuẩn cho linh kiện (pin, đèn, công tắc…), giống nhau ở mọi nước" },
          "ammeter": { en: "a component that measures the current in a circuit; its symbol is a circle with A inside", vi: "linh kiện đo dòng điện trong mạch; kí hiệu là hình tròn có chữ A bên trong" }
        },
        blocks: [
          { h: { en: "Circuit diagrams", vi: "Sơ đồ mạch điện" } },
          { key: { en: "A circuit can be shown as a drawing or as a ==**circuit diagram**==.",
                   vi: "Một mạch điện có thể được thể hiện bằng hình vẽ hoặc bằng ==**sơ đồ mạch điện (circuit diagram)**==." }, ideas: [0] },
          { fig: { svg: figDrawing, caption: { en: "The same circuit as a drawing and as a circuit diagram", vi: "Cùng một mạch điện dưới dạng hình vẽ và sơ đồ mạch điện" }, wide: true } },
          { q: [
            { en: "Getting started: with a partner, discuss what each of these does in a circuit – a cell, a switch, a lamp, a buzzer and an ammeter.",
              vi: "Khởi động: cùng bạn bên cạnh thảo luận vai trò của từng thứ trong mạch – pin, công tắc, bóng đèn, chuông và ampe kế." }
          ] },

          { h: { en: "Advantages of circuit diagrams compared with pictures", vi: "Ưu điểm của sơ đồ mạch điện so với hình vẽ" } },
          { key: { en: "Circuit diagrams are ==quicker to draw and easier to read== than pictures.",
                   vi: "Sơ đồ mạch điện ==vẽ nhanh hơn và dễ đọc hơn== hình vẽ." }, ideas: [1] },
          { pts: [
            { en: "They are easier to draw.", vi: "Chúng dễ vẽ hơn." },
            { en: "Every component has a standard symbol.", vi: "Mỗi linh kiện có một kí hiệu chuẩn." },
            { en: "Wires are drawn as straight lines, so the circuit is easy to follow.", vi: "Dây nối được vẽ bằng nét thẳng nên dễ theo dõi mạch." }
          ], ideas: [1] },

          { h: { en: "Circuit symbols", vi: "Kí hiệu mạch điện" } },
          { key: { en: "Each component has one standard **circuit symbol**, ==the same in every country==.",
                   vi: "Mỗi linh kiện có một **kí hiệu mạch điện (circuit symbol)** chuẩn, ==giống nhau ở mọi nước==." }, ideas: [2] },
          { pts: [
            { en: "Components can look very different – lamps come in many shapes and sizes.",
              vi: "Linh kiện có thể trông rất khác nhau – bóng đèn có đủ hình dạng và kích cỡ." },
            { en: "But every lamp has the same symbol, so nobody is confused by a diagram.",
              vi: "Nhưng mọi bóng đèn đều có cùng một kí hiệu, nên sơ đồ không làm ai nhầm lẫn." }
          ], ideas: [2] },
          { fig: { svg: figSymbols, caption: { en: "Common circuit symbols: name, symbol and job", vi: "Các kí hiệu mạch điện thường gặp: tên, kí hiệu và công dụng" }, wide: true } },
          { pts: [
            { en: "**Ammeter** – a circle with A: measures the current in the circuit.",
              vi: "**Ampe kế (ammeter)** – hình tròn có chữ A: đo dòng điện trong mạch." },
            { en: "Cell – two parallel lines: gives the energy that makes the current flow.",
              vi: "Pin – hai vạch song song: cung cấp năng lượng làm dòng điện chạy." }
          ], ideas: [3] },
          { pts: [
            { en: "Lamp – a circle with a cross: gives out light.",
              vi: "Bóng đèn – hình tròn có dấu nhân: phát ra ánh sáng." },
            { en: "Buzzer – a half-round shape: makes a buzzing sound.",
              vi: "Chuông điện – hình nửa tròn: phát ra tiếng chuông." }
          ], ideas: [4] },
          { pts: [
            { en: "Open switch – the lever is lifted and misses the other contact: ==the current stops==.",
              vi: "Công tắc mở – cần gạt nhấc lên, không chạm tiếp điểm kia: ==dòng điện ngừng==." },
            { en: "Closed switch – the lever lies flat and joins both contacts: ==the current flows==.",
              vi: "Công tắc đóng – cần gạt nằm phẳng, nối hai tiếp điểm: ==dòng điện chạy==." }
          ], ideas: [5] },
          { fig: { svg: figCellSym, caption: { en: "The cell symbol", vi: "Kí hiệu của pin" } } },
          { pts: [
            { en: "In the cell symbol the ==longer line is positive (+)== and the shorter line is negative (−).",
              vi: "Trong kí hiệu pin, ==vạch dài hơn là cực dương (+)==, vạch ngắn hơn là cực âm (−)." }
          ], ideas: [3] },
          { pts: [
            { en: "Draw carefully: ==no gaps in the lines==, especially at corners and where wires meet components.",
              vi: "Vẽ cẩn thận: ==không để hở nét==, nhất là ở góc và chỗ dây nối vào linh kiện." },
            { en: "Never draw a wire through a component.",
              vi: "Không bao giờ vẽ dây xuyên qua linh kiện." }
          ], ideas: [6] },
          { fig: { svg: figMistakes, caption: { en: "Two mistakes to avoid", vi: "Hai lỗi cần tránh" } } },

          { h: { en: "Comparing circuit diagrams", vi: "So sánh các sơ đồ mạch điện" } },
          { key: { en: "Different circuits are used for ==different jobs==.",
                   vi: "Các mạch khác nhau được dùng cho ==những việc khác nhau==." }, ideas: [7] },
          { pts: [
            { en: "A cell, a switch and a buzzer can make a doorbell.",
              vi: "Một pin, một công tắc và một chuông có thể làm thành chuông cửa." },
            { en: "Press the switch outside the door and the buzzer sounds inside to get attention.",
              vi: "Bấm công tắc ngoài cửa thì chuông kêu bên trong để báo cho người trong nhà." }
          ], ideas: [7] },
          { fig: { svg: figJobs, caption: { en: "Two circuits, two jobs", vi: "Hai mạch, hai công việc" }, wide: true } },
          { pts: [
            { en: "A cell, a switch, a lamp and an ammeter can light a room and measure the current.",
              vi: "Một pin, một công tắc, một bóng đèn và một ampe kế có thể thắp sáng căn phòng và đo dòng điện." },
            { en: "A smaller current shows that the cell is ==low on stored energy== and needs replacing.",
              vi: "Dòng điện nhỏ đi cho thấy pin ==sắp hết năng lượng dự trữ== và cần thay." },
            { en: "The lamp also gets dimmer – but you might not notice until you are sitting in the dark!",
              vi: "Đèn cũng mờ dần – nhưng có khi em chỉ nhận ra khi đã ngồi trong bóng tối!" }
          ], ideas: [8] },
          { q: [
            { en: "Draw the circuit symbol for: a) a lamp, b) a cell, c) a buzzer, d) a closed switch.",
              vi: "Vẽ kí hiệu mạch điện của: a) bóng đèn, b) pin, c) chuông, d) công tắc đóng." },
            { en: "Arun drew a circuit diagram of a cell, a switch and a lamp. A wire is drawn through the lamp, one wire stops short of a corner, and a wire crosses one of the cell's lines. Describe the three mistakes.",
              vi: "Arun vẽ sơ đồ mạch gồm pin, công tắc và bóng đèn. Có dây vẽ xuyên qua đèn, một dây không nối tới góc, và một dây cắt qua một vạch của pin. Mô tả ba lỗi đó." },
            { en: "Which circuit could measure the current in a buzzer? A: cell, switch and buzzer. B: cell, switch, buzzer and lamp. C: cell, switch, buzzer and ammeter. D: cell, switch and ammeter, with no buzzer.",
              vi: "Mạch nào đo được dòng điện qua chuông? A: pin, công tắc và chuông. B: pin, công tắc, chuông và đèn. C: pin, công tắc, chuông và ampe kế. D: pin, công tắc và ampe kế, không có chuông." }
          ] },

          { h: { en: "Think like a scientist: Drawing circuit diagrams", vi: "Tư duy như nhà khoa học: Vẽ sơ đồ mạch điện" } },
          { key: { en: "Draw a circuit diagram for each job, then compare yours with someone else's.",
                   vi: "Vẽ sơ đồ mạch điện cho từng việc, rồi so sánh với sơ đồ của bạn khác." }, ideas: [9] },
          { pts: [
            { en: "Work on your own. A: two lamps in a car that switch on and off together.",
              vi: "Làm một mình. A: hai đèn trên ô tô cùng bật và tắt một lúc." },
            { en: "B: a buzzer on a front door, with a lamp that comes on at the same time.",
              vi: "B: chuông ở cửa trước, kèm một đèn sáng cùng lúc với chuông." },
            { en: "C: three lamps that are on all the time, with a way to measure the current in them.",
              vi: "C: ba đèn luôn sáng, có cách đo dòng điện qua chúng." },
            { en: "Rate yourself from 1 to 5: remembering the symbols, drawing accurately, telling what a circuit is for.",
              vi: "Tự chấm từ 1 đến 5: nhớ kí hiệu, vẽ chính xác, nhận ra mạch dùng để làm gì." }
          ], ideas: [9] },
          { q: [
            { en: "Swap your circuit diagrams with someone else. Are they the same?", vi: "Đổi sơ đồ với một bạn khác. Chúng có giống nhau không?" },
            { en: "Can two circuit diagrams be different and both be correct? Explain your answer.", vi: "Hai sơ đồ có thể khác nhau mà đều đúng không? Giải thích." }
          ] },

          { h: { en: "Activity 9.2.1: Circuit uses", vi: "Hoạt động 9.2.1: Công dụng của mạch" } },
          { key: { en: "A circuit diagram tells you what a circuit ==could be used for==.",
                   vi: "Sơ đồ mạch điện cho biết mạch đó ==có thể dùng để làm gì==." }, ideas: [10] },
          { fig: { svg: figUses, caption: { en: "What could this circuit be used for?", vi: "Mạch này có thể dùng để làm gì?" } } },
          { pts: [
            { en: "Groups of 3–4. This circuit has a cell, a switch, a buzzer and a lamp in one loop.",
              vi: "Nhóm 3–4 bạn. Mạch này có một pin, một công tắc, một chuông và một đèn trong cùng một vòng." },
            { en: "Discuss what it could be used for, and list all the possible uses.",
              vi: "Thảo luận xem nó có thể dùng làm gì, và liệt kê mọi công dụng có thể." }
          ], ideas: [10] }
        ]
      },

      // ======================= 9.3 Measuring the flow of current =======================
      "9.3": {
        defs: {
          "amps": { en: "the unit of current; its symbol is A", vi: "đơn vị đo dòng điện (ampe); kí hiệu là A" },
          "in series": { en: "joined end-to-end, one after another, with no branches in the circuit", vi: "nối liền đầu nối đuôi, cái này tiếp cái kia, mạch không có nhánh rẽ" }
        },
        blocks: [
          { h: { en: "Measuring current", vi: "Đo dòng điện" } },
          { key: { en: "Faster electrons mean ==a bigger current==; slower electrons mean a smaller current.",
                   vi: "Electron chạy nhanh hơn thì ==dòng điện lớn hơn==; chạy chậm hơn thì dòng điện nhỏ hơn." }, ideas: [0] },
          { fig: { svg: figSpeed, caption: { en: "The speed of the electrons sets the size of the current", vi: "Tốc độ của electron quyết định độ lớn dòng điện" } } },
          { q: [
            { en: "Getting started: which particles move in wires when a current flows? Which component measures current, and what is its symbol?",
              vi: "Khởi động: hạt nào chuyển động trong dây khi có dòng điện? Linh kiện nào đo dòng điện, và kí hiệu của nó là gì?" }
          ] },
          { pts: [
            { en: "An ammeter measures current (Topic 9.2).",
              vi: "Ampe kế dùng để đo dòng điện (Bài 9.2)." },
            { en: "Current is measured in units called **amps**; the symbol for amps is ==A==.",
              vi: "Dòng điện được đo bằng đơn vị **ampe (amps)**; kí hiệu của ampe là ==A==." }
          ], ideas: [1] },
          { fig: { svg: figAmmeters, photo: {"src": "img/s7/p9-ammeter.webp", "w": 900, "h": 1125, "by": "Jeremyida002 (handwriting removed)", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:An_Ammeter.jpg", "labels": [{"en": "needle", "vi": "kim chỉ", "at": [31, 28.5], "to": [24, 44]}, {"en": "scale in amperes", "vi": "thang đo (ampe)", "at": [50, 13], "to": [72, 27]}, {"en": "black terminal (−)", "vi": "chốt đen (−)", "at": [20, 72], "to": [28, 61]}, {"en": "red terminal (+)", "vi": "chốt đỏ (+)", "at": [79, 72], "to": [68, 90]}]}, caption: { en: "Two types of ammeter that do the same job", vi: "Hai loại ampe kế cùng làm một việc" } } },
          { pts: [
            { en: "Some ammeters have a needle, others a digital display, but they ==all do the same job==.",
              vi: "Có ampe kế dùng kim, có cái hiện số, nhưng ==tất cả đều làm cùng một việc==." }
          ], ideas: [2] },
          { pts: [
            { en: "Every ammeter has two terminals for wires: one red, one black.",
              vi: "Ampe kế nào cũng có hai chốt để nối dây: một chốt đỏ, một chốt đen." },
            { en: "The ==red terminal goes to the + side== of the power supply – directly or through other components.",
              vi: "==Chốt đỏ nối về phía cực +== của nguồn – nối thẳng hoặc qua các linh kiện khác." }
          ], ideas: [3] },
          { pts: [
            { en: "In a circuit diagram the ammeter is just a circle with A. Both ends look the same, so red and black are not shown.",
              vi: "Trong sơ đồ, ampe kế chỉ là hình tròn có chữ A. Hai đầu giống nhau nên không vẽ chốt đỏ, chốt đen." }
          ], ideas: [4] },
          { pts: [
            { en: "Ammeters are always connected **in series** with the other components.",
              vi: "Ampe kế luôn được **mắc nối tiếp (in series)** với các linh kiện khác." },
            { en: "In series means end-to-end, one after another, with ==no branches== in the circuit.",
              vi: "Mắc nối tiếp nghĩa là nối đầu nối đuôi, cái này tiếp cái kia, ==không có nhánh rẽ== trong mạch." }
          ], ideas: [5] },
          { fig: { svg: figSeries, caption: { en: "An ammeter in series with a cell, a switch and a lamp", vi: "Ampe kế mắc nối tiếp với pin, công tắc và bóng đèn" } } },
          { pts: [
            { en: "When you write down an ammeter reading, ==always include the unit==: 2.5 A, not just 2.5.",
              vi: "Khi ghi số chỉ của ampe kế, ==luôn ghi kèm đơn vị==: 2,5 A, không chỉ 2,5." }
          ], ideas: [6] },
          { q: [
            { en: "Name the unit used to measure current.",
              vi: "Gọi tên đơn vị dùng để đo dòng điện." },
            { en: "The book shows four ammeters: one digital and three needle meters with different scales. Write down the current on each – include the unit.",
              vi: "Sách cho bốn ampe kế: một cái hiện số và ba cái kim có thang đo khác nhau. Ghi số chỉ của từng cái – kèm đơn vị." },
            { en: "Fill the gaps with slower, faster, electrons or atoms: The greater the current in a circuit, the … the flow of … .",
              vi: "Điền vào chỗ trống bằng chậm hơn, nhanh hơn, electron hoặc nguyên tử: Dòng điện trong mạch càng lớn thì dòng … chạy càng … ." },
            { en: "Marcus has a circuit with a cell, a lamp and a buzzer and wants to measure its current. The book shows four ways (A–D) to draw it. Which connects the ammeter correctly?",
              vi: "Marcus có mạch gồm pin, bóng đèn và chuông, và muốn đo dòng điện. Sách vẽ bốn cách (A–D). Cách nào mắc ampe kế đúng?" }
          ] },

          { h: { en: "Activity 9.3.1: Drawing ammeter scales", vi: "Hoạt động 9.3.1: Vẽ thang đo của ampe kế" } },
          { key: { en: "Practise reading scales: draw one, and let a partner add the pointer.",
                   vi: "Luyện đọc thang đo: em vẽ thang, bạn em vẽ kim chỉ." }, ideas: [7] },
          { pts: [
            { en: "Work in pairs. Draw an ammeter scale with numbers and divisions – but no pointer.",
              vi: "Làm theo cặp. Vẽ thang đo ampe kế có số và vạch chia – nhưng không vẽ kim." },
            { en: "Write a current that fits on your scale. Start with whole numbers such as 4 A or 2.0 A.",
              vi: "Ghi một giá trị dòng điện nằm trong thang. Bắt đầu với số nguyên như 4 A hay 2,0 A." },
            { en: "Swap: your partner draws the pointer. Swap back and check it is in the right place.",
              vi: "Đổi bài: bạn em vẽ kim. Đổi lại và kiểm tra kim đặt đúng chỗ chưa." },
            { en: "Then try decimals such as 1.7 A – the scale needs the ==right number of divisions== between whole numbers.",
              vi: "Sau đó thử số thập phân như 1,7 A – thang cần có ==đúng số vạch chia== giữa các số nguyên." }
          ], ideas: [7] },
          { fig: { svg: figScale, caption: { en: "Reading a scale: the pointer shows 1.7 A", vi: "Đọc thang đo: kim chỉ 1,7 A" } } },
          { q: [
            { en: "Which was more difficult: drawing the scale correctly, or putting the pointer in the correct place?",
              vi: "Việc nào khó hơn: vẽ thang đo cho đúng, hay đặt kim vào đúng chỗ?" }
          ] },

          { h: { en: "Think like a scientist: Making predictions about current", vi: "Tư duy như nhà khoa học: Dự đoán về dòng điện" } },
          { key: { en: "Is the current the same ==everywhere== in a series circuit? Predict, then measure.",
                   vi: "Dòng điện có như nhau ==ở mọi chỗ== trong mạch nối tiếp không? Dự đoán rồi đo." }, ideas: [9] },
          { pts: [
            { en: "Groups. You need cells that can light two lamps in series, a switch, lamps, an ammeter, wires and connectors.",
              vi: "Làm theo nhóm. Cần pin đủ thắp hai đèn mắc nối tiếp, công tắc, bóng đèn, ampe kế, dây nối và đầu nối." },
            { en: "Part 1: join two lamps and the switch in series with the cell. Leave out the ammeter for now.",
              vi: "Phần 1: mắc hai đèn và công tắc nối tiếp với pin. Chưa mắc ampe kế." },
            { en: "Copy the circuit diagram and add arrows to show which way the electrons flow.",
              vi: "Chép sơ đồ mạch và thêm mũi tên chỉ chiều electron chạy." }
          ], ideas: [8] },
          { fig: { svg: figXYZ, caption: { en: "The ammeter at three positions: X, Y and Z", vi: "Ampe kế ở ba vị trí: X, Y và Z" }, wide: true } },
          { pts: [
            { en: "You will put the ammeter at X (before the lamps), Y (between them) and Z (after them).",
              vi: "Em sẽ đặt ampe kế ở X (trước hai đèn), Y (giữa hai đèn) và Z (sau hai đèn)." },
            { en: "Choose a prediction. A: the current stays the same all the way round. B: it decreases. C: it increases.",
              vi: "Chọn một dự đoán. A: dòng điện giữ nguyên suốt vòng mạch. B: nó giảm dần. C: nó tăng dần." },
            { en: "Explain your prediction.", vi: "Giải thích dự đoán của em." }
          ], ideas: [9] },
          { pts: [
            { en: "Part 2: connect the ammeter at X, close the switch and record the reading.",
              vi: "Phần 2: mắc ampe kế ở X, đóng công tắc và ghi số chỉ." },
            { en: "Repeat with the ammeter at Y, then at Z – ==open the switch before each change==.",
              vi: "Làm lại với ampe kế ở Y, rồi ở Z – ==mở công tắc trước mỗi lần thay đổi==." },
            { en: "Copy the three diagrams and write each reading beside its diagram.",
              vi: "Chép ba sơ đồ và ghi số chỉ bên cạnh từng sơ đồ." }
          ], ideas: [10] },
          { q: [
            { en: "Describe the trend in your results.", vi: "Mô tả xu hướng trong kết quả của em." },
            { en: "Was your prediction correct?", vi: "Dự đoán của em có đúng không?" },
            { en: "Explain your results using ideas about how electrons move in wires.", vi: "Giải thích kết quả bằng cách electron chuyển động trong dây dẫn." }
          ] }
        ]
      },

      // ======================= 9.4 Conductors and insulators =======================
      "9.4": {
        defs: {
          "conduct electricity": { en: "to let an electric current pass through", vi: "cho dòng điện đi qua" },
          "allow current to flow": { en: "to let electrons move through a material, so a current passes", vi: "để electron di chuyển qua vật liệu, nhờ đó dòng điện đi qua" },
          "conductor": { en: "a material in which electrons are free to move, so current can flow through it; all metals are conductors", vi: "vật liệu trong đó electron tự do chuyển động nên dòng điện chạy qua được; mọi kim loại đều là vật dẫn điện" },
          "insulator": { en: "a material that does not let current flow, because its electrons are not free to move", vi: "vật liệu không cho dòng điện chạy qua, vì electron trong nó không tự do chuyển động" },
          "inhibit": { en: "to hold back or stop something; insulators inhibit the flow of electrons", vi: "kìm hãm hoặc ngăn cản; vật cách điện ngăn cản dòng electron" }
        },
        blocks: [
          { h: { en: "Conductors", vi: "Vật dẫn điện" } },
          { key: { en: "Conductors are materials that **conduct electricity**: they ==**allow current to flow**== through them.",
                   vi: "Vật dẫn điện là vật liệu **dẫn điện (conduct electricity)**: chúng ==**cho dòng điện chạy qua (allow current to flow)**==." }, ideas: [0] },
          { q: [
            { en: "Getting started: complete the sentences. When a current flows, particles called … move. In metals, these particles … .",
              vi: "Khởi động: hoàn thành câu. Khi có dòng điện, các hạt gọi là … chuyển động. Trong kim loại, các hạt này … ." }
          ] },
          { pts: [
            { en: "Electrons move when a current flows (Topic 9.1).",
              vi: "Khi có dòng điện thì electron chuyển động (Bài 9.1)." },
            { en: "So a **conductor** is a material in which ==electrons are free to move==; it lets electrons flow.",
              vi: "Vì vậy **vật dẫn điện (conductor)** là vật liệu trong đó ==electron tự do chuyển động==; nó cho electron chạy qua." }
          ], ideas: [1] },
          { pts: [
            { en: "==All metals are conductors==, so wires that carry current are made of metal.",
              vi: "==Mọi kim loại đều dẫn điện==, nên dây dẫn điện được làm bằng kim loại." }
          ], ideas: [2] },
          { fig: { svg: figWire, photo: {"src": "img/s7/p9-wire.webp", "w": 661, "h": 664, "by": "Scott Ehardt", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Stranded_lamp_wire.jpg", "labels": [{"en": "copper wire: conductor", "vi": "dây đồng: vật dẫn điện", "at": [75, 65], "to": [58, 90]}, {"en": "plastic: insulator", "vi": "vỏ nhựa: vật cách điện", "at": [20, 72], "to": [26, 46]}]}, caption: { en: "A copper wire with a plastic coating", vi: "Dây đồng có vỏ bọc nhựa" } } },
          { pts: [
            { en: "Most wires in houses and schools are copper with a plastic coating.",
              vi: "Phần lớn dây điện trong nhà và trường học là dây đồng bọc nhựa." },
            { en: "Wires over long distances – some are hundreds of km long – are usually aluminium or steel, which are ==cheaper than copper==.",
              vi: "Dây đi đường dài – có dây dài hàng trăm km – thường bằng nhôm hoặc thép, vì ==rẻ hơn đồng==." }
          ], ideas: [3] },
          { pts: [
            { en: "Phones and laptops use printed circuits, with ==copper tracks instead of wires==.",
              vi: "Điện thoại và máy tính xách tay dùng mạch in, với ==đường đồng thay cho dây nối==." },
            { en: "The tracks look green because the copper is coated with another material.",
              vi: "Các đường mạch trông màu xanh vì đồng được phủ một lớp vật liệu khác." }
          ], ideas: [4] },

          { h: { en: "Insulators", vi: "Vật cách điện" } },
          { key: { en: "Electrical **insulators** are materials that ==do not allow current to flow== through them.",
                   vi: "**Vật cách điện (insulators)** là vật liệu ==không cho dòng điện chạy qua==." }, ideas: [5] },
          { pts: [
            { en: "Most non-metals are insulators – for example plastic, wood, air and cotton.",
              vi: "Phần lớn phi kim là vật cách điện – ví dụ nhựa, gỗ, không khí và vải bông." }
          ], ideas: [5] },
          { fig: { svg: figParticles, caption: { en: "Free electrons in a conductor; trapped electrons in an insulator", vi: "Electron tự do trong vật dẫn; electron bị giữ chặt trong vật cách điện" } } },
          { pts: [
            { en: "In an insulator the electrons are ==not free to move==, so a current cannot flow.",
              vi: "Trong vật cách điện, electron ==không tự do chuyển động== nên dòng điện không chạy được." },
            { en: "Insulators **inhibit** (hold back) the flow of electrons.",
              vi: "Vật cách điện **ngăn cản (inhibit)** dòng chuyển động của electron." }
          ], ideas: [6] },
          { pts: [
            { en: "Insulators are used to keep people safe from electricity.",
              vi: "Vật cách điện được dùng để giữ an toàn cho con người khỏi điện." },
            { en: "A plug is made of plastic so you can touch it; its wire is plastic-coated to ==protect you from electric shocks==.",
              vi: "Phích cắm làm bằng nhựa để có thể cầm; dây của nó được bọc nhựa để ==bảo vệ em khỏi bị điện giật==." },
            { en: "Plastic coatings can be different colours, so each wire is easy to identify.",
              vi: "Vỏ nhựa có thể có màu khác nhau nên dễ nhận ra từng dây." }
          ], ideas: [7] },
          { pts: [
            { en: "On power lines, insulators stop the current flowing from the wires into the metal pylon.",
              vi: "Trên đường dây điện, sứ cách điện ngăn dòng điện chạy từ dây vào cột điện bằng kim loại." },
            { en: "Otherwise electrical energy would be wasted into the ground, and people or animals touching the pylon ==would get electric shocks==.",
              vi: "Nếu không, năng lượng điện sẽ thoát xuống đất, và người hay động vật chạm vào cột ==sẽ bị điện giật==." }
          ], ideas: [8] },
          { fig: { svg: figPylon, photo: {"src": "img/s7/p9-pylon.webp", "w": 480, "h": 640, "by": "Keith Evans", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Insulators_-_geograph.org.uk_-_1159975.jpg", "labels": [{"en": "insulator", "vi": "sứ cách điện", "at": [50, 45], "to": [24, 52]}, {"en": "metal pylon", "vi": "cột điện bằng kim loại", "at": [70, 40], "to": [78, 22]}, {"en": "conductor (wire)", "vi": "dây dẫn điện", "at": [25, 79.5], "to": [26, 92]}]}, caption: { en: "Insulators between the conductors and the metal pylon", vi: "Sứ cách điện nằm giữa dây dẫn và cột điện kim loại" } } },
          { pts: [
            { en: "Silver conducts electricity even better than copper.",
              vi: "Bạc dẫn điện còn tốt hơn đồng." },
            { en: "Plugs in different countries look different, but each has a plastic body and metal pins.",
              vi: "Phích cắm ở các nước trông khác nhau, nhưng đều có thân nhựa và chốt cắm kim loại." }
          ], ideas: [9] },
          { fig: { svg: figPlug, photo: {"src": "img/s7/p9-plug.webp", "w": 610, "h": 906, "by": "C.Löser", "lic": "CC BY-SA 2.0 de", "page": "https://commons.wikimedia.org/wiki/File:AC_Power_Plug_BS_1363.jpg", "labels": [{"en": "metal pin (conductor)", "vi": "chốt kim loại (dẫn điện)", "at": [49, 31], "to": [72, 10]}, {"en": "plastic body (insulator)", "vi": "thân nhựa (cách điện)", "at": [82, 47], "to": [44, 57]}, {"en": "cable", "vi": "dây cáp", "at": [52, 88], "to": [78, 86]}]}, caption: { en: "A plug: plastic body, metal pins", vi: "Phích cắm: thân nhựa, chốt cắm kim loại" } } },
          { q: [
            { en: "Fill the gaps with plastic, steel, aluminium or wood: Examples of electrical conductors include … and … . Examples of electrical insulators include … and … .",
              vi: "Điền vào chỗ trống bằng nhựa, thép, nhôm hoặc gỗ: Ví dụ về vật dẫn điện là … và … . Ví dụ về vật cách điện là … và … ." },
            { en: "Copper is a good conductor and is used for wires at home. Silver is a better conductor. Suggest why home wires are not made of silver.",
              vi: "Đồng dẫn điện tốt và được dùng làm dây điện trong nhà. Bạc dẫn điện còn tốt hơn. Thử giải thích vì sao dây điện trong nhà không làm bằng bạc." },
            { en: "Explain why the bodies of plugs are made of plastic, and why the pins are made of metal.",
              vi: "Giải thích vì sao thân phích cắm làm bằng nhựa, còn chốt cắm làm bằng kim loại." },
            { en: "Explain, in terms of particles, the difference between conductors and insulators.",
              vi: "Dựa vào các hạt, giải thích sự khác nhau giữa vật dẫn điện và vật cách điện." }
          ] },

          { h: { en: "Activity 9.4.1: Conduct or insulate?", vi: "Hoạt động 9.4.1: Dẫn điện hay cách điện?" } },
          { key: { en: "Sort everyday objects into conductors and insulators – and ==give a reason== for each.",
                   vi: "Xếp các đồ vật quen thuộc vào nhóm dẫn điện hay cách điện – và ==nêu lí do== cho từng thứ." }, ideas: [10] },
          { pts: [
            { en: "Groups. Use a ruler to draw a big table with three columns: Object | Conductor or insulator | Reason.",
              vi: "Làm theo nhóm. Dùng thước kẻ một bảng lớn có ba cột: Đồ vật | Dẫn điện hay cách điện | Lí do." },
            { en: "Objects: a cloth shirt, a glass, a plastic comb, a pencil, a wooden ruler, a key, a ring, a copper pipe, a glass tube and a metal spoon.",
              vi: "Đồ vật: áo vải, cốc thuỷ tinh, lược nhựa, bút chì, thước gỗ, chìa khoá, nhẫn, ống đồng, ống thuỷ tinh và thìa kim loại." },
            { en: "Check yourself: how many objects did you sort correctly, and were your reasons right?",
              vi: "Tự kiểm tra: em xếp đúng bao nhiêu đồ vật, và lí do có đúng không?" }
          ], ideas: [10] },

          { h: { en: "Think like a scientist: Conductor or insulator?", vi: "Tư duy như nhà khoa học: Dẫn điện hay cách điện?" } },
          { key: { en: "Put a material into a gap in a circuit: ==if the lamp lights, it conducts==.",
                   vi: "Đặt vật liệu vào chỗ hở của mạch: ==nếu đèn sáng thì nó dẫn điện==." }, ideas: [11] },
          { pts: [
            { en: "Pairs or groups of three. You need a battery or cell, a lamp, crocodile clips, wires and some materials to test, such as things from the classroom.",
              vi: "Cặp hoặc nhóm ba. Cần một bộ pin hoặc pin, một đèn, kẹp cá sấu, dây nối và vài vật liệu để thử, như đồ trong lớp." },
            { en: "1. Set up the circuit in the drawing.", vi: "1. Lắp mạch như hình vẽ." },
            { en: "2. Touch the crocodile clips together and watch the lamp.", vi: "2. Chạm hai kẹp cá sấu vào nhau và quan sát đèn." },
            { en: "3. Test each material by clipping it between the crocodile clips.", vi: "3. Thử từng vật liệu bằng cách kẹp nó giữa hai kẹp cá sấu." }
          ], ideas: [11] },
          { fig: { svg: figTester, photo: {"src": "img/s7/p9-clip.webp", "w": 800, "h": 600, "by": "Benjamint", "lic": "CC BY-SA 3.0", "licUrl": "http://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Alligator_clip_442.jpg", "labels": [{"en": "metal jaws", "vi": "hàm kẹp bằng kim loại", "at": [27, 64], "to": [38, 88]}, {"en": "plastic cover", "vi": "vỏ nhựa", "at": [74, 40], "to": [66, 16]}]}, caption: { en: "A circuit for testing materials", vi: "Mạch để thử vật liệu" } } },
          { q: [
            { en: "Explain why you touched the crocodile clips together before you started.", vi: "Giải thích vì sao em chạm hai kẹp vào nhau trước khi bắt đầu." },
            { en: "Explain how the test works.", vi: "Giải thích phép thử hoạt động thế nào." },
            { en: "Present your results and describe any patterns you see.", vi: "Trình bày kết quả và mô tả quy luật em thấy." },
            { en: "Some metal objects may seem to be insulators in this test. Why? How could you show that they really are conductors?", vi: "Một số đồ kim loại có vẻ cách điện trong phép thử này. Vì sao? Làm sao chứng tỏ chúng thật ra dẫn điện?" }
          ] }
        ]
      },

      // ======================= 9.5 Adding or removing components =======================
      "9.5": {
        defs: {
          "position": { en: "a place in a circuit, for example where an ammeter is connected", vi: "một chỗ trong mạch, ví dụ chỗ mắc ampe kế" },
          "adding components": { en: "putting more parts, such as cells or lamps, into a circuit", vi: "lắp thêm bộ phận, như pin hay bóng đèn, vào mạch" },
          "removing components": { en: "taking parts, such as cells or lamps, out of a circuit", vi: "tháo bớt bộ phận, như pin hay bóng đèn, khỏi mạch" },
          "dimmer": { en: "not shining as brightly", vi: "không sáng bằng, sáng yếu hơn" }
        },
        blocks: [
          { h: { en: "Current in a series circuit", vi: "Dòng điện trong mạch nối tiếp" } },
          { key: { en: "In a series circuit the current is ==the same all the way round==.",
                   vi: "Trong mạch nối tiếp, dòng điện ==như nhau ở mọi chỗ trên vòng mạch==." }, ideas: [0] },
          { pts: [
            { en: "You may remember this from the task 'Making predictions about current' in Topic 9.3.",
              vi: "Có thể em đã thấy điều này trong bài 'Dự đoán về dòng điện' ở Bài 9.3." }
          ], ideas: [0] },
          { q: [
            { en: "Getting started: what is the name and the symbol of the unit of current? Which particles flow as a current? What happens to their flow when the current increases?",
              vi: "Khởi động: đơn vị dòng điện tên là gì, kí hiệu là gì? Hạt nào chạy tạo thành dòng điện? Dòng chuyển động của chúng thay đổi thế nào khi dòng điện tăng?" }
          ] },
          { fig: { svg: figTrain, caption: { en: "The train model: all the electrons move together", vi: "Mô hình đoàn tàu: mọi electron chuyển động cùng nhau" } } },
          { pts: [
            { en: "Think of the electrons as a train: every part moves at the same speed, and the back cannot go faster than the front.",
              vi: "Hãy coi các electron như một đoàn tàu: mọi phần chạy cùng tốc độ, đuôi tàu không thể nhanh hơn đầu tàu." },
            { en: "As soon as one part of the train moves, ==the whole train moves==.",
              vi: "Chỉ cần một phần của tàu chuyển động là ==cả đoàn tàu chuyển động==." },
            { en: "In the same way, electrons flow at one speed in all the wires, and they all start flowing together.",
              vi: "Cũng vậy, electron chạy cùng một tốc độ trong mọi đoạn dây, và cùng bắt đầu chạy một lúc." }
          ], ideas: [1] },
          { pts: [
            { en: "So an ammeter at any **position** in a series circuit gives ==the same reading==.",
              vi: "Vì vậy ampe kế đặt ở bất kì **vị trí (position)** nào trong mạch nối tiếp cũng cho ==cùng một số chỉ==." },
            { en: "You can also put the same components in a different order: the current stays the same.",
              vi: "Em cũng có thể đổi thứ tự các linh kiện: dòng điện vẫn như cũ." }
          ], ideas: [2] },
          { fig: { svg: figOrder, caption: { en: "With identical components, the ammeter reads the same in both circuits", vi: "Với các linh kiện giống hệt nhau, ampe kế chỉ cùng một số ở cả hai mạch" }, wide: true } },
          { pts: [
            { en: "**Adding components** or **removing components** ==does change the current==.",
              vi: "**Thêm linh kiện (adding components)** hay **bớt linh kiện (removing components)** thì ==dòng điện thay đổi==." },
            { en: "How it changes depends on which components you change – cells or lamps.",
              vi: "Thay đổi thế nào là tuỳ em thay linh kiện nào – pin hay bóng đèn." }
          ], ideas: [3] },

          { h: { en: "Adding or removing cells", vi: "Thêm hoặc bớt pin" } },
          { key: { en: "More cells give ==more energy and a bigger current==; fewer cells, a smaller current.",
                   vi: "Thêm pin thì ==nhiều năng lượng hơn và dòng điện lớn hơn==; bớt pin thì dòng điện nhỏ hơn." }, ideas: [6] },
          { pts: [
            { en: "Cells and batteries store chemical energy (Topic 3.5). In a complete circuit it changes to electrical energy.",
              vi: "Pin và bộ pin dự trữ năng lượng hoá học (Bài 3.5). Trong mạch kín, nó chuyển thành năng lượng điện." },
            { en: "Add more cells and there is more chemical energy to change into electrical energy.",
              vi: "Thêm pin thì có nhiều năng lượng hoá học hơn để chuyển thành năng lượng điện." }
          ], ideas: [4] },
          { fig: { svg: figCells, caption: { en: "Adding a cell doubles the current", vi: "Thêm một pin thì dòng điện tăng gấp đôi" }, wide: true } },
          { pts: [
            { en: "In these two circuits every component is identical except the number of cells.",
              vi: "Trong hai mạch này mọi linh kiện giống hệt nhau, chỉ khác số pin." },
            { en: "Two cells give double the electrical energy: the lamp is brighter and the current ==doubles from 1.4 A to 2.8 A==.",
              vi: "Hai pin cho gấp đôi năng lượng điện: đèn sáng hơn và dòng điện ==tăng gấp đôi, từ 1,4 A lên 2,8 A==." }
          ], ideas: [5] },
          { pts: [
            { en: "Take care adding cells: the lamps can be damaged and the wires can get hot.",
              vi: "Cẩn thận khi thêm pin: đèn có thể hỏng và dây có thể nóng lên." },
            { en: "Adding cells increases the current; removing cells decreases it – ==if the other components stay the same==.",
              vi: "Thêm pin làm tăng dòng điện; bớt pin làm giảm dòng điện – ==nếu các linh kiện khác giữ nguyên==." }
          ], ideas: [6] },

          { h: { en: "Adding or removing lamps", vi: "Thêm hoặc bớt bóng đèn" } },
          { key: { en: "An extra lamp slows the electrons everywhere: the current falls and the lamps are ==**dimmer**==.",
                   vi: "Thêm đèn làm electron chậm lại ở mọi chỗ: dòng điện giảm và các đèn ==**mờ hơn (dimmer)**==." }, ideas: [8] },
          { pts: [
            { en: "Electrons carry electrical energy around a circuit.",
              vi: "Electron mang năng lượng điện đi quanh mạch." },
            { en: "Passing through a lamp, they give it some of their energy. The lamp changes it into ==light energy and thermal energy== (Topic 3.5).",
              vi: "Khi đi qua đèn, chúng truyền cho đèn một phần năng lượng. Đèn chuyển nó thành ==quang năng và nhiệt năng== (Bài 3.5)." }
          ], ideas: [7] },
          { pts: [
            { en: "A second lamp makes the electrons move more slowly – ==the whole way round==, not only at the lamps.",
              vi: "Thêm một đèn làm electron chạy chậm lại – ==trên suốt vòng mạch==, không chỉ ở chỗ đèn." },
            { en: "They move at half the speed, so the ammeter reading halves: 1.4 A becomes 0.7 A.",
              vi: "Chúng chạy với tốc độ bằng một nửa, nên số chỉ ampe kế giảm một nửa: 1,4 A còn 0,7 A." },
            { en: "The energy from the cell is shared by two lamps, so they do not shine as brightly.",
              vi: "Năng lượng từ pin được chia cho hai đèn, nên chúng không sáng bằng trước." }
          ], ideas: [8] },
          { fig: { svg: figLamps, caption: { en: "Adding a lamp halves the current", vi: "Thêm một đèn thì dòng điện giảm một nửa" }, wide: true } },
          { pts: [
            { en: "Adding lamps decreases the current; removing lamps increases it – if the other components stay the same.",
              vi: "Thêm đèn làm giảm dòng điện; bớt đèn làm tăng dòng điện – nếu các linh kiện khác giữ nguyên." }
          ], ideas: [9] },
          { q: [
            { en: "Which statement is true about the current in any series circuit? A: it decreases around the circuit. B: it increases. C: it stays the same. D: it increases and decreases.",
              vi: "Câu nào đúng về dòng điện trong mọi mạch nối tiếp? A: giảm dần quanh mạch. B: tăng dần. C: giữ nguyên. D: lúc tăng lúc giảm." },
            { en: "Circuits A and B are identical except that A has one cell and B has two. Which has the larger current? Explain your answer.",
              vi: "Mạch A và B giống hệt nhau, chỉ khác là A có một pin còn B có hai pin. Mạch nào có dòng điện lớn hơn? Giải thích." },
            { en: "Circuits C and D are identical except that C has one lamp and D has two. Which has the larger current? Explain your answer.",
              vi: "Mạch C và D giống hệt nhau, chỉ khác là C có một đèn còn D có hai đèn. Mạch nào có dòng điện lớn hơn? Giải thích." },
            { en: "A circuit has two cells, a switch, two lamps and an ammeter in series. Describe two ways to increase the current and two ways to decrease it.",
              vi: "Một mạch gồm hai pin, một công tắc, hai đèn và một ampe kế mắc nối tiếp. Nêu hai cách làm tăng và hai cách làm giảm dòng điện." }
          ] },

          { h: { en: "Activity 9.5.1: Model circuits", vi: "Hoạt động 9.5.1: Mô hình mạch điện" } },
          { key: { en: "Build model series circuits from cards to test your ideas about current.",
                   vi: "Ghép mô hình mạch nối tiếp bằng thẻ giấy để kiểm tra hiểu biết về dòng điện." }, ideas: [10] },
          { pts: [
            { en: "Groups. You need paper or card, scissors and a pen or pencil.",
              vi: "Làm theo nhóm. Cần giấy hoặc bìa, kéo và bút mực hoặc bút chì." },
            { en: "Cut out 10 equal squares about 4–5 cm wide.",
              vi: "Cắt 10 hình vuông bằng nhau, cạnh khoảng 4–5 cm." },
            { en: "Draw a symbol on each, with wires to the card's edges so the cards fit together: 3 cells, 3 lamps and 4 corners.",
              vi: "Vẽ kí hiệu lên mỗi thẻ, có dây chạy ra mép để các thẻ ghép được: 3 thẻ pin, 3 thẻ đèn và 4 thẻ góc." },
            { en: "Work on a large sheet of paper so you can draw extra wire if needed.",
              vi: "Làm trên một tờ giấy lớn để có thể vẽ thêm dây khi cần." }
          ], ideas: [10] },
          { fig: { svg: figCards, caption: { en: "Cards for model circuits", vi: "Các thẻ để ghép mô hình mạch" } } },
          { pts: [
            { en: "Build a series circuit with three cells and three lamps.",
              vi: "Ghép một mạch nối tiếp có ba pin và ba đèn." },
            { en: "Make ==one change that increases the current== and discuss why; rebuild, then make one change that decreases it.",
              vi: "Làm ==một thay đổi làm tăng dòng điện== và thảo luận vì sao; ghép lại, rồi làm một thay đổi làm giảm dòng điện." },
            { en: "Make a different series circuit. Will its current be different? Why? Did everyone in the group agree?",
              vi: "Ghép một mạch nối tiếp khác. Dòng điện của nó có khác không? Vì sao? Cả nhóm có đồng ý không?" }
          ], ideas: [10] },

          { h: { en: "Think like a scientist: Measuring current", vi: "Tư duy như nhà khoa học: Đo dòng điện" } },
          { key: { en: "Measure how the current changes as you ==add lamps, then add cells==.",
                   vi: "Đo xem dòng điện thay đổi thế nào khi ==thêm đèn, rồi thêm pin==." }, ideas: [11] },
          { pts: [
            { en: "Groups. Each group needs 3 cells, 3 lamps, an ammeter, wires and a switch.",
              vi: "Làm theo nhóm. Mỗi nhóm cần 3 pin, 3 đèn, một ampe kế, dây nối và một công tắc." },
            { en: "Safety: never take out all the lamps leaving only cells, and never connect an ammeter straight to cells without lamps.",
              vi: "An toàn: không bao giờ tháo hết đèn chỉ để lại pin, và không nối ampe kế thẳng vào pin mà không có đèn." },
            { en: "If a lamp looks too bright, ==switch off at once==.",
              vi: "Nếu đèn sáng quá mức, ==tắt công tắc ngay==." }
          ], ideas: [11] },
          { pts: [
            { en: "Part 1: build one cell, a switch, one lamp and an ammeter in series. Close the switch and record the current.",
              vi: "Phần 1: mắc nối tiếp một pin, công tắc, một đèn và ampe kế. Đóng công tắc và ghi dòng điện." },
            { en: "Add a second lamp, then a third, recording the current each time.",
              vi: "Thêm đèn thứ hai, rồi đèn thứ ba, mỗi lần đều ghi dòng điện." },
            { en: "Part 2: start with three lamps and one cell. Record the current with one, two and then three cells.",
              vi: "Phần 2: bắt đầu với ba đèn và một pin. Ghi dòng điện khi có một, hai rồi ba pin." }
          ], ideas: [11] },
          { q: [
            { en: "Discuss the best way to display your results, then display them that way.", vi: "Thảo luận cách tốt nhất để trình bày kết quả, rồi trình bày theo cách đó." },
            { en: "What conclusions can you make? What are their limitations?", vi: "Em rút ra được kết luận gì? Kết luận đó có hạn chế gì?" },
            { en: "Is it easy or difficult for you to build circuits from circuit diagrams?", vi: "Với em, lắp mạch theo sơ đồ là dễ hay khó?" }
          ] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  var s = pg.sections;
  s["9.1"].extend = [
    { src: 0, icon: "🧭", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Which way does current flow in Vietnamese science books?", vi: "Trong sách Khoa học Việt Nam, dòng điện chạy theo chiều nào?" },
      a: { en: "They use the 'conventional current': from + through the wires to − – ==the opposite way to the electrons==. It was chosen before electrons were discovered.",
           vi: "Sách dùng 'chiều dòng điện quy ước': từ + qua dây dẫn tới − – ==ngược chiều chuyển động của electron==. Quy ước này có từ trước khi người ta tìm ra electron." } },
    { src: 1, icon: "💡", tag: { en: "Experiment", vi: "Thí nghiệm" },
      q: { en: "Do lamps far apart light one after another?", vi: "Các đèn đặt xa nhau có sáng lần lượt không?" },
      a: { en: "No – they light almost together. There are electrons all along the wire, so when some start to move ==they all start to move==. A testable prediction is called a hypothesis.",
           vi: "Không – chúng sáng gần như cùng lúc. Dọc dây đã có sẵn electron, nên khi một số bắt đầu chạy thì tất cả cùng chạy. Một dự đoán kiểm tra được gọi là giả thuyết." } },
    { src: 2, icon: "🐢", tag: { en: "Speed", vi: "Tốc độ" },
      q: { en: "How fast do electrons really move in a wire?", vi: "Electron thật ra chạy trong dây nhanh cỡ nào?" },
      a: { en: "Very slowly – often less than 1 mm per second! A lamp still lights almost at once because ==electrons all round the circuit start moving together==.",
           vi: "Rất chậm – thường chưa tới 1 mm mỗi giây! Đèn vẫn sáng gần như ngay vì electron trên khắp mạch cùng bắt đầu chuyển động." } },
    { src: 3, icon: "🔋", tag: { en: "Cells", vi: "Pin" },
      q: { en: "When a cell goes 'flat', has it run out of electrons?", vi: "Pin 'hết' là hết electron phải không?" },
      a: { en: "No – it has run out of ==chemical energy==. An AA cell is usually marked 1.5 V, and an electric scooter's battery is made of very many small cells.",
           vi: "Không – pin đã hết năng lượng hoá học. Pin AA thường ghi 1,5 V, còn bộ pin của xe máy điện gồm rất nhiều pin nhỏ." } },
    { src: 4, icon: "🧵", tag: { en: "Lamps", vi: "Bóng đèn" },
      q: { en: "Why does a broken lamp stop the whole circuit?", vi: "Vì sao một bóng đèn hỏng làm cả mạch ngừng?" },
      a: { en: "A lamp has a very thin wire inside, the filament. If it breaks, the lamp becomes a gap, so ==no current flows== even with the switch closed. Paper between a switch's contacts does the same.",
           vi: "Trong đèn có một sợi dây rất mảnh là dây tóc. Nếu nó đứt, đèn thành chỗ hở nên không có dòng điện dù đã đóng công tắc. Kẹp tờ giấy giữa hai tiếp điểm công tắc cũng vậy." } }
  ];
  s["9.2"].extend = [
    { src: 0, icon: "🌍", tag: { en: "Symbols", vi: "Kí hiệu" },
      q: { en: "Are circuit symbols the same everywhere?", vi: "Kí hiệu mạch điện có giống nhau ở mọi nơi không?" },
      a: { en: "Yes – they follow an international standard (IEC). Vietnamese science books use ==similar symbols== for cells, lamps, switches and ammeters.",
           vi: "Có – chúng theo một tiêu chuẩn quốc tế (IEC). Sách Khoa học Việt Nam dùng kí hiệu tương tự cho pin, đèn, công tắc và ampe kế." } },
    { src: 1, icon: "🔀", tag: { en: "Diagrams", vi: "Sơ đồ" },
      q: { en: "Can two different-looking diagrams both be right?", vi: "Hai sơ đồ trông khác nhau có thể cùng đúng không?" },
      a: { en: "Yes – the components can sit on different sides, as long as they are ==connected in the same way==.",
           vi: "Có – linh kiện có thể nằm ở các cạnh khác nhau, miễn là chúng được nối với nhau giống nhau." } },
    { src: 2, icon: "🔔", tag: { en: "Uses", vi: "Ứng dụng" },
      q: { en: "What could a buzzer-and-lamp circuit be for?", vi: "Mạch có chuông và đèn có thể dùng làm gì?" },
      a: { en: "A doorbell with a light – it ==helps a deaf person know a visitor is there== – or a burglar alarm.",
           vi: "Chuông cửa có đèn – giúp người khiếm thính biết có khách – hoặc chuông báo trộm." } },
    { src: 3, icon: "⚠️", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Can I experiment with the sockets at home?", vi: "Em có được thí nghiệm với ổ cắm trong nhà không?" },
      a: { en: "No! Only experiment with cells. Mains electricity in Vietnamese homes is 220 V and ==very dangerous==: never push wires or metal objects into a socket.",
           vi: "Không! Chỉ thí nghiệm với pin. Điện lưới trong nhà ở Việt Nam là 220 V và rất nguy hiểm: không bao giờ chọc dây hay vật kim loại vào ổ cắm." } },
    { src: 4, icon: "🔣", tag: { en: "Symbols", vi: "Kí hiệu" },
      q: { en: "What other circuit symbols are there?", vi: "Còn những kí hiệu mạch điện nào khác?" },
      a: { en: "A battery is a few cell symbols side by side; a motor is a circle with M inside; a buzzer is a half-circle. In a cell, ==long line = +==, short line = −.",
           vi: "Bộ pin là vài kí hiệu pin đặt cạnh nhau; động cơ là hình tròn có chữ M; chuông là hình nửa tròn. Ở pin, vạch dài là +, vạch ngắn là −." } },
    { src: 5, icon: "🪜", tag: { en: "Your home", vi: "Nhà em" },
      q: { en: "How can a stair light have a switch at each end?", vi: "Sao đèn cầu thang lại có công tắc ở cả hai đầu?" },
      a: { en: "Each is a two-way switch: it joins its common contact to one of two wires, never both. The two switches are linked by two wires, and the lamp is on ==only when both pick the same wire==.",
           vi: "Mỗi cái là công tắc hai chiều: nối chân chung với một trong hai dây, không bao giờ cả hai. Hai công tắc nối với nhau bằng hai dây, và đèn chỉ sáng khi cả hai cùng chọn một dây." } }
  ];
  s["9.3"].extend = [
    { src: 0, icon: "📏", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How do you read a needle scale quickly?", vi: "Đọc thang đo kim nhanh bằng cách nào?" },
      a: { en: "One division = (gap between two neighbouring numbers) ÷ (number of divisions between them). With ==10 divisions between 0 and 1, each is 0.1 A==. Then count on from the nearest number.",
           vi: "Giá trị một vạch = (hiệu hai số liền nhau) ÷ (số vạch chia giữa chúng). Có 10 vạch giữa 0 và 1 thì mỗi vạch là 0,1 A. Rồi đếm tiếp từ số gần nhất." } },
    { src: 1, icon: "🔬", tag: { en: "Units", vi: "Đơn vị" },
      q: { en: "How are very small currents measured?", vi: "Dòng điện rất nhỏ được đo thế nào?" },
      a: { en: "In milliamps: ==1 A = 1000 mA==. The current in many electronic devices is only a few tens of mA.",
           vi: "Bằng miliampe: 1 A = 1000 mA. Dòng điện trong nhiều thiết bị điện tử chỉ vài chục mA." } },
    { src: 2, icon: "👨‍🔬", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Who is the amp named after?", vi: "Đơn vị ampe được đặt theo tên ai?" },
      a: { en: "The French scientist ==André-Marie Ampère== (1775–1836).",
           vi: "Nhà khoa học người Pháp André-Marie Ampère (1775–1836)." } },
    { src: 3, icon: "↩️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "What if an ammeter is connected the wrong way round?", vi: "Nếu mắc ngược ampe kế thì sao?" },
      a: { en: "A needle ammeter swings ==below zero==, and a digital one usually shows a minus sign. Swap the wires so the red terminal is on the + side.",
           vi: "Kim của ampe kế lệch về dưới số 0, còn ampe kế số thường hiện dấu trừ. Đổi dây để chốt đỏ nằm ở phía cực +." } }
  ];
  s["9.4"].extend = [
    { src: 0, icon: "🔦", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "How does the clip test tell conductors from insulators?", vi: "Phép thử bằng kẹp phân biệt vật dẫn và vật cách điện thế nào?" },
      a: { en: "A conductor ==completes the circuit==, so the lamp lights; an insulator leaves a gap and the lamp stays off. Touching the clips together first checks that the cell, lamp and wires work.",
           vi: "Vật dẫn điện làm mạch kín nên đèn sáng; vật cách điện để lại chỗ hở nên đèn tắt. Chạm hai kẹp vào nhau trước là để kiểm tra pin, đèn và dây còn tốt." } },
    { src: 1, icon: "✏️", tag: { en: "Materials", vi: "Vật liệu" },
      q: { en: "Are all non-metals insulators?", vi: "Mọi phi kim đều cách điện à?" },
      a: { en: "No – that is why the book says 'most'. ==Graphite== (pencil 'lead') is a non-metal that conducts. Rubber, glass and porcelain are other familiar insulators.",
           vi: "Không – vì thế sách nói 'phần lớn'. Than chì (ruột bút chì) là phi kim nhưng dẫn điện. Cao su, thuỷ tinh và sứ là những vật cách điện quen thuộc khác." } },
    { src: 2, icon: "🥈", tag: { en: "Materials", vi: "Vật liệu" },
      q: { en: "Why is home wiring copper, not silver?", vi: "Vì sao dây điện trong nhà làm bằng đồng, không bằng bạc?" },
      a: { en: "Silver conducts better but ==costs far more==. A metal object can seem to insulate if it is painted, plastic-coated or rusty: scrape it so the clips touch bare metal, then test again.",
           vi: "Bạc dẫn điện tốt hơn nhưng đắt hơn rất nhiều. Đồ kim loại có thể trông như cách điện nếu bị sơn, bọc nhựa hay gỉ: cạo đi để kẹp chạm vào kim loại trần rồi thử lại." } },
    { src: 3, icon: "💧", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Does water conduct electricity?", vi: "Nước có dẫn điện không?" },
      a: { en: "Ordinary water, with substances dissolved in it, ==does conduct==. Never touch switches or sockets with wet hands, and in the storm season keep away from broken power lines.",
           vi: "Nước thường (có chất tan) có dẫn điện. Đừng chạm công tắc hay ổ cắm khi tay ướt, và mùa mưa bão hãy tránh xa dây điện đứt trên đường." } },
    { src: 4, icon: "🏆", tag: { en: "Experiment", vi: "Thí nghiệm" },
      q: { en: "How can you find which material conducts best?", vi: "Làm sao tìm vật liệu dẫn điện tốt nhất?" },
      a: { en: "Add an ammeter in series and clip in each sample in turn. A better conductor lets current through more easily, so ==the biggest reading is the best conductor==. Use samples of the same size.",
           vi: "Mắc thêm ampe kế nối tiếp rồi lần lượt kẹp từng mẫu. Vật dẫn tốt hơn cho dòng điện qua dễ hơn, nên số chỉ lớn nhất là vật dẫn tốt nhất. Các mẫu phải cùng kích thước." } }
  ];
  s["9.5"].extend = [
    { src: 0, icon: "🧮", tag: { en: "Real circuits", vi: "Mạch thật" },
      q: { en: "Does a second lamp halve the current exactly?", vi: "Thêm đèn thứ hai có làm dòng điện giảm đúng một nửa không?" },
      a: { en: "'Doubling' and 'halving' are a simple model. In real circuits two lamps have cooler filaments, so the current is usually ==a little more than half==.",
           vi: "'Gấp đôi' và 'một nửa' là mô hình đơn giản. Trong mạch thật, hai đèn có dây tóc nguội hơn nên dòng điện thường hơn một nửa một chút." } },
    { src: 1, icon: "🔧", tag: { en: "Answer", vi: "Đáp án" },
      q: { en: "How can you raise or lower the current in a series circuit?", vi: "Làm sao tăng hay giảm dòng điện trong mạch nối tiếp?" },
      a: { en: "Increase it: ==add a cell or remove a lamp==. Decrease it: remove a cell or add a lamp. (The book only asks this; the answer follows the rules of the topic.)",
           vi: "Tăng: thêm pin hoặc bớt đèn. Giảm: bớt pin hoặc thêm đèn. (Sách chỉ hỏi; đáp án này theo đúng quy tắc của bài.)" } },
    { src: 2, icon: "🏠", tag: { en: "Your home", vi: "Nhà em" },
      q: { en: "Why don't my home lamps dim when I switch more on?", vi: "Sao đèn trong nhà không mờ đi khi bật thêm đèn?" },
      a: { en: "Lamps at home are connected ==in parallel==, not in series (you will learn this later), so switching on another lamp does not make the others dimmer.",
           vi: "Đèn trong nhà được mắc song song, không nối tiếp (em sẽ học sau), nên bật thêm đèn không làm các đèn khác mờ đi." } },
    { src: 3, icon: "🏮", tag: { en: "Tết", vi: "Ngày Tết" },
      q: { en: "Why does a whole string of Tết lights go out?", vi: "Vì sao cả dây đèn Tết cùng tắt?" },
      a: { en: "Some cheap decorative light strings are wired in series: if one bulb breaks, ==the circuit is broken== and the whole string goes out.",
           vi: "Một số dây đèn trang trí loại rẻ mắc nối tiếp: chỉ một bóng hỏng là mạch hở và cả dây tắt." } },
    { src: 4, icon: "🔋", tag: { en: "Cells", vi: "Pin" },
      q: { en: "What if one cell is put in the wrong way round?", vi: "Nếu lắp ngược một pin thì sao?" },
      a: { en: "Cells must face the same way: + of one to − of the next. Turn one round and the two push electrons in opposite directions: with two identical cells ==there is no current== and the lamp stays off.",
           vi: "Các pin phải cùng chiều: cực + của pin này nối cực − của pin kia. Lắp ngược một pin thì hai pin đẩy electron ngược nhau: với hai pin giống nhau, không có dòng điện và đèn không sáng." } },
    { src: 5, icon: "🌿", tag: { en: "Next steps", vi: "Học tiếp" },
      q: { en: "What is a parallel circuit?", vi: "Mạch song song là gì?" },
      a: { en: "It has branches, each a separate path from the cell and back. If one branch breaks, ==the others keep working==; a break in the shared wire through the cell stops them all. Parts on one unbranched path share one current.",
           vi: "Nó có nhiều nhánh, mỗi nhánh là một đường riêng từ pin rồi quay về. Một nhánh hở thì các nhánh khác vẫn chạy; hở ở đoạn dây chung qua pin thì tất cả tắt. Linh kiện trên cùng một đường không rẽ nhánh có cùng dòng điện." } },
    { src: 6, icon: "⚡", tag: { en: "Short circuit", vi: "Đoản mạch" },
      q: { en: "What happens if a wire joins the two ends of a lamp?", vi: "Nếu nối một dây vào hai đầu bóng đèn thì sao?" },
      a: { en: "The current takes the ==easier path through the wire== and bypasses the lamp, so that lamp goes off while the other lamps in the loop stay on. This is short-circuiting the lamp.",
           vi: "Dòng điện đi theo đường dễ hơn qua dây và bỏ qua đèn, nên đèn đó tắt còn các đèn khác trong vòng vẫn sáng. Đó là làm đoản mạch bóng đèn." } },
    { src: 7, icon: "⚙️", tag: { en: "Motors", vi: "Động cơ" },
      q: { en: "Does the current change how fast a motor turns?", vi: "Dòng điện có làm động cơ quay nhanh chậm khác nhau không?" },
      a: { en: "Yes. A motor changes electrical energy into turning movement, wasting some as heat and sound. Like a lamp, ==a smaller current makes it turn more slowly==; a bigger current, faster.",
           vi: "Có. Động cơ đổi điện năng thành chuyển động quay, hao phí một phần thành nhiệt và âm thanh. Giống đèn, dòng điện nhỏ hơn làm nó quay chậm hơn; dòng lớn hơn thì nhanh hơn." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 9; }));

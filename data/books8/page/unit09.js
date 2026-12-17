// 📖 Book pages — Unit 9 Magnetism (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 293–320; every diagram redrawn for this game (no scans).
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var RED = "#d9534f", BLUE = "#2a7bd6", GREY = "#8a8f98", COPPER = "#c8742f", DARK = "#222", BROWN = "#a8773f";
  function r1(n) { return Math.round(n * 10) / 10; }
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  function T(x, y, en, vi, anchor, color, size, weight) {
    return "<text x=\"" + r1(x) + "\" y=\"" + r1(y) + "\" text-anchor=\"" + (anchor || "middle") + "\" fill=\"" + (color || "currentColor") + "\"" +
      (size ? " font-size=\"" + size + "\"" : "") + (weight ? " font-weight=\"bold\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function L(x1, y1, x2, y2, w, color, dash) {
    return "<line x1=\"" + r1(x1) + "\" y1=\"" + r1(y1) + "\" x2=\"" + r1(x2) + "\" y2=\"" + r1(y2) + "\" stroke=\"" + (color || "currentColor") +
      "\" stroke-width=\"" + (w || 1.2) + "\"" + (dash ? " stroke-dasharray=\"" + dash + "\"" : "") + "/>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 10; }
    return L(x1, y1, x2, y2, 0.6) + T(tx, ty, en, vi, anchor);
  }
  function R(x, y, w, h, fill, stroke, sw, rx) {
    return "<rect x=\"" + r1(x) + "\" y=\"" + r1(y) + "\" width=\"" + r1(w) + "\" height=\"" + r1(h) + "\"" + (rx ? " rx=\"" + rx + "\"" : "") +
      " fill=\"" + (fill || "none") + "\" stroke=\"" + (stroke || "currentColor") + "\" stroke-width=\"" + (sw == null ? 0.8 : sw) + "\"/>";
  }
  function C(x, y, r, fill, stroke, sw) {
    return "<circle cx=\"" + r1(x) + "\" cy=\"" + r1(y) + "\" r=\"" + r + "\" fill=\"" + (fill || "none") + "\" stroke=\"" + (stroke || "currentColor") +
      "\" stroke-width=\"" + (sw || 1) + "\"/>";
  }
  function head(x, y, a, color, s) {
    s = s || 4.5;
    var p = [x + s * Math.cos(a), y + s * Math.sin(a), x - s * Math.cos(a) + s * 0.8 * Math.sin(a), y - s * Math.sin(a) - s * 0.8 * Math.cos(a),
      x - s * Math.cos(a) - s * 0.8 * Math.sin(a), y - s * Math.sin(a) + s * 0.8 * Math.cos(a)].map(r1);
    return "<polygon points=\"" + p[0] + "," + p[1] + " " + p[2] + "," + p[3] + " " + p[4] + "," + p[5] + "\" fill=\"" + (color || "currentColor") + "\"/>";
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    return L(x1, y1, x2 - 3 * Math.cos(a), y2 - 3 * Math.sin(a), w || 1.2, color) + head(x2 - 3 * Math.cos(a), y2 - 3 * Math.sin(a), a, color);
  }
  // a field line: cubic Bézier p0→p3 with an arrowhead half-way (pointing from p0 towards p3)
  function bz(p, t) {
    var u = 1 - t;
    return [0, 1].map(function (k) { return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; });
  }
  function bzd(p, t) {
    var u = 1 - t;
    return [0, 1].map(function (k) { return 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]); });
  }
  function FL(p, color, t) {
    t = t == null ? 0.5 : t;
    var m = bz(p, t), d = bzd(p, t), c = color || "currentColor";
    return "<path d=\"M" + p.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join(" ").replace(/^(\S+ \S+) /, "$1 C") + "\" fill=\"none\" stroke=\"" + c + "\" stroke-width=\"1\"/>" +
      head(m[0], m[1], Math.atan2(d[1], d[0]), c, 3.6);
  }
  // a straight field line with its arrow in the middle
  function SL(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), c = color || "currentColor";
    return L(x1, y1, x2, y2, 1, c) + head((x1 + x2) / 2, (y1 + y2) / 2, a, c, 3.6);
  }
  // a bar magnet lying flat: left pole and right pole ("N" red, "S" blue)
  function magnet(x, y, w, h, left, size) {
    var right = left === "N" ? "S" : "N", col = function (p) { return p === "N" ? RED : BLUE; };
    return R(x, y, w / 2, h, col(left), DARK, 0.6) + R(x + w / 2, y, w / 2, h, col(right), DARK, 0.6) +
      T(x + w * 0.2, y + h / 2 + 3.6, left, left, "middle", "#fff", size || 10, true) + T(x + w * 0.8, y + h / 2 + 3.6, right, right, "middle", "#fff", size || 10, true);
  }
  // a bar magnet standing up: top pole and bottom pole
  function magnetV(x, y, w, h, top) {
    var bot = top === "N" ? "S" : "N", col = function (p) { return p === "N" ? RED : BLUE; };
    return R(x, y, w, h / 2, col(top), DARK, 0.6) + R(x, y + h / 2, w, h / 2, col(bot), DARK, 0.6) +
      T(x + w / 2, y + h * 0.22 + 3.5, top, top, "middle", "#fff", 10, true) + T(x + w / 2, y + h * 0.82 + 3.5, bot, bot, "middle", "#fff", 10, true);
  }
  function clip(x, y, rot) {
    return "<g transform=\"translate(" + r1(x) + " " + r1(y) + ") rotate(" + (rot || 0) + ")\">" + R(-8, -3, 16, 6, "none", GREY, 1.1, 3) + R(-5, -1.5, 10, 3, "none", GREY, 0.9, 1.5) + "</g>";
  }
  // field lines of a bar magnet lying flat between xL (N face) and xR (S face), centre line cy, half height hh
  function barLines(xL, xR, cy, hh, n, spread, rise, nRight) {
    var s = "", mid = (xL + xR) / 2;
    for (var k = 1; k <= n; k++) {
      var a0 = mid - 4 - (mid - xL - 14) * k / n, a3 = mid + 4 + (xR - mid - 14) * k / n;
      [-1, 1].forEach(function (sg) {
        var y0 = cy + sg * hh;
        var p = [[a0, y0], [a0 - spread * k, y0 + sg * rise * k], [a3 + spread * k, y0 + sg * rise * k], [a3, y0]];
        s += FL(nRight ? p.reverse() : p);
      });
    }
    return s;
  }
  function endLines(xF, cy, dir, len, inward) {
    // three lines leave (or, inward, enter) the end face at xF; dir = -1 puts them to the left of the face
    var s = "";
    [0, -1, 1].forEach(function (k) {
      var y0 = cy + 5 * k, x1 = xF + dir * len, y1 = y0 + k * len * 0.55;
      s += inward ? SL(x1, y1, xF, y0) : SL(xF, y0, x1, y1);
    });
    return s;
  }

  // ======================= 9.1 =======================
  var figClips = (function () {
    var s = magnet(90, 30, 120, 30, "S", 12), rots = [-20, 10, -5, 25, -30, 15, 0];
    for (var i = 0; i < 7; i++) {
      s += clip(80 - (i % 3) * 9, 26 + i * 6, rots[i]);
      s += clip(220 + (i % 3) * 9, 26 + i * 6, -rots[i]);
    }
    return svg("0 0 300 100", s + T(150, 92, "most paperclips stick at the two ends (the poles)", "ghim bám nhiều nhất ở hai đầu (hai cực)"));
  })();

  var figOutside = svg("0 0 300 92",
    magnet(35, 25, 90, 24, "S", 11) + T(80, 63, "magnet", "nam châm") +
    "<ellipse cx=\"80\" cy=\"40\" rx=\"74\" ry=\"36\" fill=\"none\" stroke=\"" + BLUE + "\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>" +
    T(80, 89, "magnetic field", "từ trường", "middle", BLUE, 9) +
    clip(250, 38) + T(250, 56, "paperclip", "ghim giấy") + T(250, 68, "outside the field:", "ở ngoài từ trường:", "middle", RED, 8.5) +
    T(250, 78, "not attracted", "không bị hút", "middle", RED, 8.5));

  var figBar = svg("0 0 300 170",
    barLines(110, 190, 85, 10, 3, 17, 24) + endLines(110, 85, -1, 62, false) + endLines(190, 85, 1, 62, true) +
    magnet(110, 75, 80, 20, "N"));

  var figHorse = (function () {
    var s = "<path d=\"M105 130 V68 A45 45 0 0 1 195 68 V130 H170 V68 A20 20 0 0 0 130 68 V130 Z\" fill=\"" + GREY + "\" stroke=\"" + DARK + "\" stroke-width=\"0.6\"/>" +
      R(105, 98, 25, 32, RED, DARK, 0.6) + R(170, 98, 25, 32, BLUE, DARK, 0.6) +
      T(117.5, 123, "N", "N", "middle", "#fff", 11, true) + T(182.5, 123, "S", "S", "middle", "#fff", 11, true);
    [102, 109, 116, 123].forEach(function (y) { s += SL(130, y, 170, y); });
    for (var k = 1; k <= 3; k++) s += FL([[126 - 6 * k, 130], [118 - 14 * k, 130 + 22 * k], [182 + 14 * k, 130 + 22 * k], [174 + 6 * k, 130]]);
    s += SL(105, 112, 50, 112) + SL(105, 104, 55, 78) + SL(105, 122, 58, 150);
    s += SL(250, 112, 195, 112) + SL(245, 78, 195, 104) + SL(242, 150, 195, 122);
    return svg("0 0 300 205", s);
  })();

  var figCompass = (function () {
    var s = "", n = 3, pts = [];
    for (var k = 1; k <= n; k++) {
      var p = [[150 - 22 * k, 118], [150 - 22 * k - 14 * k, 118 - 30 * k], [150 + 22 * k + 14 * k, 118 - 30 * k], [150 + 22 * k, 118]];
      s += FL(p);
      if (k === n) pts = p;
    }
    [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (t) {
      var m = bz(pts, t), d = bzd(pts, t), a = Math.atan2(d[1], d[0]), cx = m[0], cy = m[1];
      s += C(cx, cy, 11, "#fff", DARK, 0.9) +
        L(cx - 8 * Math.cos(a), cy - 8 * Math.sin(a), cx, cy, 2, DARK) + L(cx, cy, cx + 7 * Math.cos(a), cy + 7 * Math.sin(a), 2, RED) +
        head(cx + 7 * Math.cos(a), cy + 7 * Math.sin(a), a, RED, 3);
    });
    return svg("0 0 300 160", s + magnet(70, 118, 160, 26, "N", 13) + T(150, 157, "compass needles point along the field lines", "kim la bàn chỉ dọc theo đường sức"));
  })();

  var figAttract = (function () {
    var s = "";
    [20, 220].forEach(function (x) { s += barLines(x, x + 90, 60, 10, 2, 10, 20, true); });
    s += SL(110, 60, 220, 60) + FL([[110, 54], [140, 40], [190, 40], [220, 54]]) + FL([[110, 66], [140, 80], [190, 80], [220, 66]]);
    s += endLines(20, 60, -1, 26, true) + endLines(310, 60, 1, 26, false);
    s += magnet(20, 50, 90, 20, "S") + magnet(220, 50, 90, 20, "S");
    return svg("-12 0 354 124", s + T(165, 120, "opposite poles facing: lines between point the same way – attract", "hai cực khác tên đối diện: đường sức ở giữa cùng chiều – hút nhau", "middle", "currentColor", 9));
  })();

  var figRepel = (function () {
    var s = "";
    s += barLines(20, 110, 60, 10, 2, 10, 20, true);
    s += barLines(220, 310, 60, 10, 2, 10, 20);
    // field lines leaving the two north poles turn up and down, away from each other
    s += SL(110, 60, 158, 60) + SL(220, 60, 172, 60);
    s += FL([[110, 54], [140, 50], [152, 30], [154, 8]]) + FL([[110, 66], [140, 70], [152, 90], [154, 104]]);
    s += FL([[220, 54], [190, 50], [178, 30], [176, 8]]) + FL([[220, 66], [190, 70], [178, 90], [176, 104]]);
    s += endLines(20, 60, -1, 26, true) + endLines(310, 60, 1, 26, true);
    s += magnet(20, 50, 90, 20, "S") + magnet(220, 50, 90, 20, "N");
    return svg("-12 0 354 124", s + T(165, 119, "like poles facing: lines between point opposite ways – repel", "hai cực cùng tên đối diện: đường sức ở giữa ngược chiều – đẩy nhau", "middle", "currentColor", 9));
  })();

  var figFilings = (function () {
    var s = R(30, 62, 240, 14, "#d8b98a", DARK, 0.6) + R(120, 62, 60, 14, "#fff", DARK, 0.4) + magnet(121, 63, 58, 12, "N", 8) +
      L(24, 59, 276, 59, 1.6, "#9aa5b1");
    var xs = [40, 52, 63, 71, 84, 95, 104, 112, 118, 124, 129, 134, 140, 146, 151, 157, 163, 168, 173, 179, 185, 193, 204, 216, 229, 240, 252, 262];
    xs.forEach(function (x, i) { s += L(x, 56 - (i % 3), x + 3, 56 - (i % 3) - (i % 2 ? 1.5 : -1), 1.2, "#555"); });
    s += lab(60, 55, 70, 30, "iron filings", "mạt sắt", "above") + lab(250, 58, 240, 30, "A4 paper", "giấy A4", "above") +
      lab(80, 76, 72, 100, "thick card with a hole", "bìa dày có khoét lỗ", "below") + lab(150, 76, 175, 100, "bar magnet in the hole", "nam châm thẳng trong lỗ", "below");
    return svg("0 0 300 118", s);
  })();

  var figRuler = (function () {
    var s = magnet(10, 58, 100, 20, "S") + R(110, 26, 196, 20, "#f4f0e6", DARK, 0.7) + T(303, 44, "cm", "cm", "end", "currentColor", 6);
    for (var i = 0; i <= 15; i++) {
      var x = 115 + i * 11.5;
      s += L(x, 46, x, 40, 0.7) + T(x, 38.5, String(i), String(i), "middle", "currentColor", 6.5);
    }
    s += clip(292, 68) + lab(60, 58, 50, 14, "bar magnet", "nam châm thẳng", "above") + lab(208, 26, 208, 14, "ruler", "thước kẻ", "above") +
      lab(292, 65, 296, 14, "paperclip", "ghim giấy", "above");
    s += arrow(282, 82, 240, 82, RED) + T(262, 94, "move slowly", "đẩy thật chậm", "middle", RED, 8.5);
    return svg("0 0 320 100", s);
  })();

  // ======================= 9.2 =======================
  function earthLines(cx, cy, top, bottom, w) {
    // loops leave the bottom half and return to the top half (arrows point up, towards the top)
    var s = "";
    [1, 2].forEach(function (k) {
      [-1, 1].forEach(function (sg) {
        var x0 = cx + sg * w;
        s += FL([[x0, bottom], [x0 + sg * 40 * k, bottom + 26 * k], [x0 + sg * 40 * k, top - 26 * k], [x0, top]]);
      });
    });
    return s;
  }
  var figEarth = (function () {
    var s = earthLines(90, 105, 72, 138, 16);
    s += SL(78, 26, 85, 67) + SL(102, 26, 95, 67) + SL(85, 143, 78, 184) + SL(95, 143, 102, 184);
    s += C(90, 105, 38, "#3d7fc4", DARK, 0.8) +
      "<path d=\"M70 88 q10 -8 18 0 q6 10 -2 18 q-8 6 -14 -2 z M96 100 q10 -6 14 4 q2 12 -8 16 q-8 -4 -6 -20 z\" fill=\"#6aa84f\"/>";
    s += L(90, 12, 90, 196, 1, DARK, "3 2") + T(90, 9, "geographic north", "cực Bắc địa lí", "middle", "currentColor", 8.5) +
      T(90, 206, "geographic south", "cực Nam địa lí", "middle", "currentColor", 8.5) + lab(90, 40, 116, 32, "spin axis", "trục quay", "start");
    s += earthLines(250, 105, 75, 135, 8) + SL(244, 26, 247, 74) + SL(256, 26, 253, 74) + SL(247, 136, 244, 184) + SL(253, 136, 256, 184);
    s += magnetV(240, 75, 20, 60, "S");
    return svg("0 0 330 212", s);
  })();

  var figRunway = (function () {
    var cx = 110, cy = 92, b = 230 * Math.PI / 180, ex = cx + 78 * Math.sin(b), ey = cy - 78 * Math.cos(b);
    var s = L(cx, cy, ex, ey, 14, "#556070") + L(cx, cy, ex, ey, 1, "#fff", "6 4") +
      arrow(cx, cy, cx, 16, BLUE, 1.6) + T(cx, 11, "magnetic north", "bắc từ", "middle", BLUE, 9) +
      "<path d=\"M" + cx + " " + (cy - 30) + " A30 30 0 1 1 " + r1(cx + 30 * Math.sin(b)) + " " + r1(cy - 30 * Math.cos(b)) + "\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1.4\"/>" +
      T(cx + 44, cy + 22, "230°", "230°", "middle", RED, 11, true) +
      T(ex + 4, ey + 18, "runway '23'", "đường băng '23'", "middle", "currentColor", 9);
    return svg("0 0 220 180", s);
  })();

  var figHang = svg("0 0 236 172",
    R(20, 152, 130, 10, BROWN, DARK, 0.6) + R(28, 22, 6, 130, BROWN, DARK, 0.6) + R(28, 22, 112, 7, BROWN, DARK, 0.6) +
    L(118, 29, 118, 90, 0.9) + L(118, 90, 104, 102, 0.8) + L(118, 90, 132, 102, 0.8) + magnet(96, 100, 50, 12, "N", 8) +
    lab(60, 25, 60, 12, "wooden clamp stand", "giá kẹp bằng gỗ", "above") + lab(118, 60, 140, 60, "light string", "dây nhẹ", "start") +
    lab(126, 96, 150, 84, "paper support", "giá đỡ bằng giấy", "start") + lab(121, 112, 128, 132, "bar magnet", "nam châm thẳng", "below"));

  var figStroke = svg("0 0 220 100",
    L(25, 70, 185, 70, 2.2, GREY) + "<polygon points=\"185,68.9 195,70 185,71.1\" fill=\"" + GREY + "\"/>" +
    magnet(40, 48, 40, 14, "S", 8) + arrow(90, 52, 160, 52, RED, 1.4) +
    "<path d=\"M165 44 Q170 18 120 18 Q70 18 52 40\" fill=\"none\" stroke=\"" + BLUE + "\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/>" + head(52, 40, 2.3, BLUE, 3.5) +
    T(110, 13, "lift the magnet away, go back to the start", "nhấc nam châm ra, quay về đầu kim", "middle", BLUE, 8.5) +
    T(125, 62, "stroke one way", "vuốt theo một chiều", "middle", RED, 8.5) + lab(150, 70, 150, 88, "needle (or thin iron nail)", "kim khâu (hoặc đinh sắt mảnh)", "below"));

  var figFloat = svg("-40 0 300 122",
    "<path d=\"M20 40 Q110 140 200 40\" fill=\"#e3f0fb\" stroke=\"currentColor\" stroke-width=\"1\"/>" + "<ellipse cx=\"110\" cy=\"40\" rx=\"90\" ry=\"10\" fill=\"#cfe5f7\" stroke=\"currentColor\" stroke-width=\"0.8\"/>" +
    "<ellipse cx=\"110\" cy=\"42\" rx=\"26\" ry=\"7\" fill=\"#c9a26b\" stroke=\"" + DARK + "\" stroke-width=\"0.6\"/>" + L(78, 40, 142, 38, 2, GREY) +
    lab(140, 38, 160, 14, "magnetised needle", "kim đã nhiễm từ", "start") + lab(96, 46, 70, 14, "cork or polystyrene", "nút bần hoặc xốp", "end") +
    lab(110, 88, 110, 104, "non-magnetic bowl of water", "bát nước không có từ tính", "below"));

  // ======================= 9.3 =======================
  var figNail = (function () {
    var s = R(38, 16, 6, 30, GREY, DARK, 0.6) + R(44, 28, 196, 6, "#b9bec6", DARK, 0.6) + "<polygon points=\"240,28 262,31 240,34\" fill=\"#b9bec6\" stroke=\"" + DARK + "\" stroke-width=\"0.6\"/>";
    for (var i = 0; i < 22; i++) { var x = 58 + i * 7.6; s += L(x - 3, 24, x + 3, 38, 1.6, COPPER); }
    s += L(55, 38, 55, 118, 1.2, COPPER) + L(55, 118, 96, 118, 1.2, COPPER) + L(222, 38, 222, 118, 1.2, COPPER) + L(222, 118, 186, 118, 1.2, COPPER);
    s += R(96, 104, 76, 28, "#5fae5b", DARK, 0.6, 3) + R(172, 104, 14, 28, BLUE, DARK, 0.6, 2) + T(112, 122, "−", "−", "middle", "#fff", 12, true) + T(179, 122, "+", "+", "middle", "#fff", 12, true);
    s += lab(256, 31, 274, 12, "iron nail (core)", "đinh sắt (lõi)", "end") + lab(100, 38, 100, 60, "wire coil", "cuộn dây", "below") +
      lab(150, 104, 150, 90, "cell", "pin", "above") + lab(222, 80, 240, 80, "wire", "dây dẫn", "start");
    return svg("0 0 300 140", s);
  })();

  var figActivity = (function () {
    var s = R(56, 16, 30, 4, GREY, DARK, 0.6) + R(69, 20, 4, 130, "#b9bec6", DARK, 0.5) + "<polygon points=\"69,150 71,162 73,150\" fill=\"#b9bec6\" stroke=\"" + DARK + "\" stroke-width=\"0.5\"/>";
    for (var y = 34; y <= 138; y += 5) s += L(64, y + 2, 78, y - 1, 1.3, COPPER);
    s += L(78, 32, 150, 32) + L(150, 24, 150, 40, 1.2) + L(156, 28, 156, 36, 3) + L(156, 32, 222, 32) + L(222, 32, 222, 140) +
      L(222, 140, 186, 140) + C(184, 140, 2) + L(182, 139, 166, 131, 1.2) + C(164, 140, 2) + L(162, 140, 78, 140);
    s += lab(85, 18, 105, 12, "iron nail", "đinh sắt", "start") + lab(64, 90, 40, 90, "coil of", "cuộn dây", "end") + T(37, 104, "insulated wire", "bọc cách điện", "end") +
      T(153, 54, "cell", "pin") + T(174, 156, "switch", "công tắc");
    return svg("-36 0 286 170", s);
  })();

  var figScrap = (function () {
    var s = L(130, 2, 130, 26, 1.5, DARK) + R(90, 26, 80, 16, "#4a4f57", DARK, 0.6, 3);
    for (var i = 0; i < 9; i++) s += L(96 + i * 8, 28, 96 + i * 8, 40, 1.4, COPPER);
    [[100, 48, 20], [112, 52, -15], [126, 47, 5], [140, 54, 30], [154, 49, -10], [118, 60, 40], [146, 62, -25]].forEach(function (p) {
      s += "<rect x=\"" + (p[0] - 7) + "\" y=\"" + (p[1] - 2.5) + "\" width=\"14\" height=\"5\" fill=\"#7d838c\" transform=\"rotate(" + p[2] + " " + p[0] + " " + p[1] + ")\"/>";
    });
    s += L(20, 124, 240, 124, 1, BROWN);
    [[50, 118, "#d07a35"], [66, 120, "#cfd4da"], [80, 118, "#9aa0a6"], [190, 119, "#d07a35"], [206, 117, "#cfd4da"], [222, 120, "#b7a27a"]].forEach(function (p) {
      s += R(p[0] - 7, p[1] - 3, 14, 6, p[2], DARK, 0.4, 1);
    });
    s += lab(170, 34, 196, 22, "electromagnet (on)", "nam châm điện (đang bật)", "start") + lab(154, 56, 196, 66, "iron and steel lifted", "sắt và thép bị nhấc lên", "start") +
      T(130, 138, "copper, aluminium, zinc: left behind", "đồng, nhôm, kẽm: ở lại", "middle", "currentColor", 9);
    return svg("0 0 316 144", s);
  })();

  // ======================= 9.4 =======================
  // a small circuit: cell(s) on top, open switch on the right, coil on a core at the bottom
  function circ(x, y, cells, turns, coreText, topText) {
    var cx = x + 60, s = "";
    if (cells === 1) s += L(x, y, cx - 3, y) + L(cx - 3, y - 4, cx - 3, y + 4, 2.6) + L(cx + 3, y - 8, cx + 3, y + 8, 1.1) + L(cx + 3, y, x + 120, y);
    else s += L(x, y, cx - 9, y) + L(cx - 9, y - 4, cx - 9, y + 4, 2.6) + L(cx - 3, y - 8, cx - 3, y + 8, 1.1) + L(cx - 3, y, cx + 3, y) +
      L(cx + 3, y - 4, cx + 3, y + 4, 2.6) + L(cx + 9, y - 8, cx + 9, y + 8, 1.1) + L(cx + 9, y, x + 120, y);
    s += L(x + 120, y, x + 120, y + 16) + C(x + 120, y + 18, 1.8) + L(x + 121, y + 19.5, x + 127, y + 32, 1.1) + C(x + 120, y + 34, 1.8) + L(x + 120, y + 36, x + 120, y + 50);
    s += L(x, y, x, y + 50) + L(x, y + 50, x + 30, y + 50) + R(x + 30, y + 44, 60, 12, "none", "currentColor", 0.8) + L(x + 90, y + 50, x + 120, y + 50);
    for (var i = 0; i < turns; i++) { var tx = x + 36 + i * 48 / (turns - 1); s += L(tx - 1, y + 42, tx + 1, y + 58, 0.9); }
    if (topText) s += T(cx, y + 36, topText[0], topText[1], "middle", "currentColor", 8);
    if (coreText) s += T(x + 60, y + 69, coreText[0], coreText[1], "middle", "currentColor", 8);
    return s;
  }
  var T15 = ["15 turns of wire", "15 vòng dây"], T20 = ["20 turns of wire", "20 vòng dây"];
  var figThree = svg("0 0 330 300",
    T(4, 12, "1  more turns", "1  nhiều vòng dây hơn", "start", RED, 9, true) + circ(20, 26, 1, 15, null, T15) + circ(185, 26, 1, 20, null, T20) +
    T(4, 106, "2  more cells (more current)", "2  nhiều pin hơn (dòng điện lớn hơn)", "start", RED, 9, true) + circ(20, 120, 1, 15, null, T15) + circ(185, 120, 2, 15, null, T15) +
    T(4, 200, "3  a soft iron core in place of steel", "3  lõi sắt non thay cho lõi thép", "start", RED, 9, true) +
    circ(20, 214, 1, 15, ["steel core", "lõi thép"], T15) + circ(185, 214, 1, 15, ["soft iron core", "lõi sắt non"], T15));

  var figCores = svg("0 0 330 190",
    circ(20, 14, 1, 13, null, ["rubber", "cao su"]) + T(80, 88, "A", "A", "middle", RED, 10, true) +
    circ(185, 14, 1, 13, null, ["wood", "gỗ"]) + T(245, 88, "B", "B", "middle", RED, 10, true) +
    circ(20, 106, 1, 13, null, ["nickel", "nickel"]) + T(80, 180, "C", "C", "middle", RED, 10, true) +
    circ(185, 106, 1, 13, null, ["aluminium", "nhôm"]) + T(245, 180, "D", "D", "middle", RED, 10, true));

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 9,
    sections: {
      // ======================= 9.1 Magnetic fields =======================
      "9.1": {
        defs: {
          "magnet": { en: "an object that attracts magnetic materials; it has a north pole (N) and a south pole (S)", vi: "vật hút các vật liệu có từ tính; có một cực Bắc (N) và một cực Nam (S)" },
          "magnetic": { en: "attracted by a magnet; iron, steel, nickel and cobalt are magnetic", vi: "bị nam châm hút; sắt, thép, nickel và cobalt là các vật liệu có từ tính" },
          "magnetic field": { en: "the area around a magnet where the effects of the magnet can be detected", vi: "vùng quanh nam châm, nơi phát hiện được tác dụng của nam châm" },
          "compass": { en: "an instrument with a magnetised needle that is free to turn; the needle points in the direction of a magnetic field", vi: "dụng cụ có kim đã nhiễm từ quay tự do; kim chỉ theo hướng của từ trường" },
          "magnetic field lines": { en: "lines drawn around a magnet to show its magnetic field; they go from N to S and never touch or cross", vi: "các đường vẽ quanh nam châm để biểu diễn từ trường; đi từ N sang S, không chạm và không cắt nhau" },
          "like poles": { en: "two poles of the same kind: two north poles or two south poles; like poles repel", vi: "hai cực cùng loại: hai cực Bắc hoặc hai cực Nam; các cực cùng tên đẩy nhau" }
        },
        blocks: [
          { h: { en: "The magnetic field", vi: "Từ trường" } },
          { key: { en: "A magnet attracts magnetic materials, and its effect reaches ==only a certain distance== around it.",
                   vi: "Nam châm hút các vật liệu có từ tính, và tác dụng của nó chỉ ==vươn tới một khoảng nhất định== quanh nó." }, ideas: [0, 2] },
          { pts: [
            { en: "A **magnet** pulls (attracts) materials that are **magnetic**.", vi: "**Nam châm (magnet)** kéo (hút) những vật liệu **có từ tính (magnetic)**." },
            { en: "The magnetic metals are ==iron, steel, nickel and cobalt==.", vi: "Các kim loại có từ tính là ==sắt, thép, nickel và cobalt==." },
            { en: "Paperclips are made of steel, so a magnet picks them up – most of them cling to the two ends.", vi: "Ghim giấy làm bằng thép nên nam châm hút được chúng – phần lớn ghim bám ở hai đầu." }
          ], ideas: [0] },
          { fig: { svg: figClips, caption: { en: "Steel paperclips gather at the two poles of a bar magnet", vi: "Ghim giấy bằng thép tụ lại ở hai cực của nam châm thẳng" } } },
          { pts: [
            { en: "Every magnet has ==two poles==: a north pole and a south pole.", vi: "Mỗi nam châm có ==hai cực==: một cực Bắc và một cực Nam." },
            { en: "In diagrams they are marked with the letters N and S.", vi: "Trên hình vẽ, hai cực được ghi bằng chữ N và S." }
          ], ideas: [1] },
          { pts: [
            { en: "Hold a paperclip near a pole and it is pulled in; move it further away and the pull stops.", vi: "Đặt ghim gần một cực thì ghim bị kéo vào; dịch ghim ra xa dần thì lực kéo không còn." },
            { en: "The clip is attracted only while it is inside the **magnetic field** of the magnet.", vi: "Ghim chỉ bị hút khi nó nằm trong **từ trường (magnetic field)** của nam châm." },
            { en: "A magnetic field is ==the area around a magnet where its effects can be detected==.", vi: "Từ trường là ==vùng quanh nam châm, nơi phát hiện được tác dụng của nam châm==." },
            { en: "Every magnet has a field around it, and the field is ==strongest at the poles==.", vi: "Nam châm nào cũng có từ trường bao quanh, và từ trường ==mạnh nhất ở hai cực==." }
          ], ideas: [2] },
          { fig: { svg: figOutside, caption: { en: "This paperclip is outside the magnetic field, so it is not attracted", vi: "Chiếc ghim này nằm ngoài từ trường nên không bị hút" } } },
          { pts: [
            { en: "There are two ways to detect a magnetic field:", vi: "Có hai cách phát hiện từ trường:" },
            { en: "1) watch whether a magnetic object moves because it is attracted;", vi: "1) xem một vật có từ tính có dịch chuyển vì bị hút không;" },
            { en: "2) use a **compass**.", vi: "2) dùng **la bàn (compass)**." },
            { en: "A compass has a magnetised needle that can turn freely; it swings round to ==point in the direction of the field==.", vi: "La bàn có một kim đã nhiễm từ quay tự do; kim quay để ==chỉ theo hướng của từ trường==." },
            { en: "Many phones have a compass app.", vi: "Nhiều điện thoại có ứng dụng la bàn." }
          ], ideas: [3] },
          { q: [
            { en: "Getting started: with a partner, list as many places as you can where magnets are used.", vi: "Khởi động: cùng bạn, liệt kê càng nhiều càng tốt những nơi có dùng nam châm." }
          ] },

          { h: { en: "Magnetic field lines", vi: "Đường sức từ" } },
          { key: { en: "We show a magnetic field by drawing field lines that ==follow four rules==.",
                   vi: "Ta biểu diễn từ trường bằng cách vẽ các đường sức theo ==bốn quy tắc==." }, ideas: [4] },
          { pts: [
            { en: "Lines drawn around a magnet to show its field are called **magnetic field lines**.", vi: "Những đường vẽ quanh nam châm để biểu diễn từ trường gọi là **đường sức từ (magnetic field lines)**." },
            { en: "Rule 1: they join ==opposite poles==.", vi: "Quy tắc 1: chúng nối ==hai cực khác tên==." },
            { en: "Rule 2: their arrows point ==from N to S==.", vi: "Quy tắc 2: mũi tên trên đường sức chỉ ==từ N sang S==." },
            { en: "Rule 3: they must not touch each other.", vi: "Quy tắc 3: các đường sức không được chạm nhau." },
            { en: "Rule 4: they must not cross each other.", vi: "Quy tắc 4: các đường sức không được cắt nhau." }
          ], ideas: [4] },
          { pts: [
            { en: "Bar magnet: the lines come out of N, curve round both sides and go into S; at each end some lines run straight out.", vi: "Nam châm thẳng: đường sức đi ra từ N, vòng qua hai bên rồi vào S; ở mỗi đầu có vài đường chạy thẳng ra xa." }
          ], ideas: [5] },
          { fig: { svg: figBar, caption: { en: "Magnetic field lines around a bar magnet", vi: "Đường sức từ quanh một nam châm thẳng" } } },
          { pts: [
            { en: "Horseshoe magnet: in the gap between the poles the lines are ==almost straight and parallel==, from N to S.", vi: "Nam châm chữ U: ở khe giữa hai cực, đường sức ==gần như thẳng và song song==, đi từ N sang S." },
            { en: "Outside the gap the lines curve round from one pole to the other.", vi: "Bên ngoài khe, đường sức uốn cong từ cực này sang cực kia." }
          ], ideas: [5] },
          { fig: { svg: figHorse, caption: { en: "Magnetic field lines around a horseshoe magnet", vi: "Đường sức từ quanh một nam châm chữ U" } } },
          { pts: [
            { en: "Field lines show where the field is strongest: ==where the lines are closest together==.", vi: "Đường sức cho biết từ trường mạnh nhất ở đâu: ==chỗ các đường sít nhau nhất==." },
            { en: "A stronger magnet has a field that differs in two ways: its lines are closer together…", vi: "Nam châm mạnh hơn có từ trường khác ở hai điểm: các đường sức sít nhau hơn…" },
            { en: "…and its lines reach further out from the magnet.", vi: "…và các đường sức lan ra xa nam châm hơn." }
          ], ideas: [6] },
          { pts: [
            { en: "Field lines also tell you which way a compass will point.", vi: "Đường sức còn cho biết la bàn sẽ chỉ hướng nào." },
            { en: "Inside a magnetic field, a compass points ==along the field lines==.", vi: "Trong từ trường, la bàn chỉ ==dọc theo đường sức==." }
          ], ideas: [7] },
          { fig: { svg: figCompass, caption: { en: "Five small compasses around a bar magnet, each lined up with a field line", vi: "Năm la bàn nhỏ quanh một nam châm thẳng, mỗi kim nằm dọc theo một đường sức" } } },

          { h: { en: "Magnetic fields interacting", vi: "Các từ trường tương tác với nhau" } },
          { key: { en: "Opposite poles attract and ==like poles repel== – because of the fields of the two magnets.",
                   vi: "Hai cực khác tên hút nhau, ==hai cực cùng tên đẩy nhau== – do từ trường của hai nam châm." }, ideas: [8] },
          { pts: [
            { en: "Two north poles push each other away (repel).", vi: "Hai cực Bắc đẩy nhau." },
            { en: "Two south poles repel too.", vi: "Hai cực Nam cũng đẩy nhau." },
            { en: "A north pole and a south pole pull together (attract).", vi: "Một cực Bắc và một cực Nam thì hút nhau." },
            { en: "These forces come from the magnetic fields of the two magnets.", vi: "Các lực này sinh ra do từ trường của hai nam châm." }
          ], ideas: [8] },
          { pts: [
            { en: "Opposite poles facing: the field lines in the gap ==all point the same way==, so the magnets attract.", vi: "Hai cực khác tên đối diện: đường sức ở khoảng giữa ==cùng chỉ một chiều==, nên hai nam châm hút nhau." }
          ], ideas: [8] },
          { fig: { svg: figAttract, caption: { en: "The field between a north pole and a south pole", vi: "Từ trường giữa một cực Bắc và một cực Nam" }, wide: true } },
          { pts: [
            { en: "**Like poles** facing: the lines straight between them ==point in opposite directions==, so the magnets repel – they try to move apart.", vi: "**Các cực cùng tên (like poles)** đối diện: đường sức ngay giữa chúng ==ngược chiều nhau==, nên hai nam châm đẩy nhau – cố đi xa nhau." }
          ], ideas: [8] },
          { fig: { svg: figRepel, caption: { en: "The field between two north poles", vi: "Từ trường giữa hai cực Bắc" }, wide: true } },
          { q: [
            { en: "In your own words, say what a magnetic field is.", vi: "Dùng lời của em, nói từ trường là gì." },
            { en: "The field of magnet A reaches further than the field of magnet B. What does this tell you about how strong the two magnets are?", vi: "Từ trường của nam châm A lan xa hơn từ trường của nam châm B. Điều đó cho em biết gì về độ mạnh của hai nam châm?" },
            { en: "Draw a bar magnet with S on the left and N on the right. Add its field lines, with an arrow on every line.", vi: "Vẽ một nam châm thẳng, S bên trái, N bên phải. Vẽ thêm đường sức, mỗi đường có một mũi tên." },
            { en: "Draw field lines to show a north pole and a south pole attracting, then two south poles repelling.", vi: "Vẽ đường sức để thể hiện một cực Bắc và một cực Nam hút nhau, rồi hai cực Nam đẩy nhau." }
          ] },

          { h: { en: "Activity 9.1.1: Showing a magnetic field pattern", vi: "Hoạt động 9.1.1: Làm hiện hình ảnh từ trường" } },
          { key: { en: "Iron filings sprinkled on paper over a magnet line up to ==show the shape of its field==.",
                   vi: "Mạt sắt rắc lên tờ giấy đặt trên nam châm sẽ tự xếp lại, ==cho thấy hình dạng từ trường==." }, ideas: [9] },
          { pts: [
            { en: "Pairs. You need a bar magnet (a horseshoe magnet too if you have one), A4 paper, thick card no thicker than the magnet, and iron filings.", vi: "Làm theo cặp. Cần nam châm thẳng (thêm nam châm chữ U nếu có), giấy A4, bìa dày không dày hơn nam châm, và mạt sắt." },
            { en: "Safety: keep filings off your skin – they are sharp and can stick in it.", vi: "An toàn: đừng để mạt sắt dính lên da – chúng sắc và có thể đâm vào da." },
            { en: "Safety: keep filings off the magnet – they are very hard to remove and others would get them on their skin.", vi: "An toàn: đừng để mạt sắt dính vào nam châm – rất khó gỡ ra và người khác sẽ bị dính lên da." }
          ], ideas: [9] },
          { pts: [
            { en: "Cut a hole in the middle of the card that the magnet just fits, and lay the magnet flat in it; the card keeps the paper level.", vi: "Khoét một lỗ giữa tấm bìa vừa khít nam châm, đặt nam châm nằm phẳng trong lỗ; tấm bìa giữ cho tờ giấy phẳng." },
            { en: "Lay the paper on top with the magnet under its centre.", vi: "Đặt tờ giấy lên trên sao cho nam châm nằm dưới chính giữa." },
            { en: "Sprinkle the filings gently and evenly, then tap the paper so they can move into place.", vi: "Rắc mạt sắt nhẹ và đều, rồi gõ nhẹ tờ giấy để mạt sắt dịch vào vị trí." },
            { en: "To tidy up, lift the paper straight up, bend it into a gentle U and pour the filings back into their pot.", vi: "Dọn dẹp: nhấc tờ giấy thẳng lên, uốn thành hình chữ U nhẹ rồi đổ mạt sắt về hộp." }
          ], ideas: [9] },
          { fig: { svg: figFilings, caption: { en: "Side view of the set-up: magnet in the card, paper on top, filings on the paper", vi: "Nhìn ngang bộ dụng cụ: nam châm trong bìa, giấy ở trên, mạt sắt trên giấy" } } },
          { q: [
            { en: "Where is the field strongest? How does the pattern of filings show this?", vi: "Từ trường mạnh nhất ở đâu? Hình mạt sắt cho thấy điều đó như thế nào?" },
            { en: "Can the pattern of filings tell you which pole is N and which is S? Explain.", vi: "Nhìn hình mạt sắt, em có biết cực nào là N, cực nào là S không? Giải thích." },
            { en: "Look closely at the filings right on top of the poles. What do you notice?", vi: "Quan sát kĩ mạt sắt ngay trên hai cực. Em thấy gì?" },
            { en: "Extension: try two magnets, first with like poles facing, then with opposite poles facing, and explain each pattern.", vi: "Mở rộng: dùng hai nam châm, lần lượt đặt cực cùng tên rồi cực khác tên đối diện, và giải thích mỗi hình." }
          ] },

          { h: { en: "Think like a scientist: Detecting a magnetic field", vi: "Tư duy như nhà khoa học: Phát hiện từ trường" } },
          { key: { en: "Measure the distance d at which a paperclip ==starts to be pulled== towards each pole.",
                   vi: "Đo khoảng cách d tại đó ghim ==bắt đầu bị kéo== về phía mỗi cực." }, ideas: [10] },
          { pts: [
            { en: "Pairs or threes. Put a bar magnet, a ruler and a paperclip on a smooth surface as in the diagram.", vi: "Làm theo cặp hoặc nhóm ba. Đặt nam châm thẳng, thước kẻ và ghim giấy trên một mặt nhẵn như hình." },
            { en: "Note whether the N or the S pole faces the clip.", vi: "Ghi lại cực N hay cực S đang hướng về phía ghim." },
            { en: "Push the clip very slowly towards the pole. If the poles are not marked, think of a way to find out which is which.", vi: "Đẩy ghim thật chậm về phía cực. Nếu nam châm không ghi cực, hãy nghĩ cách nhận ra cực nào là cực nào." },
            { en: "Record the distance from the pole when the clip becomes attracted: call it d. Do this three times in all.", vi: "Ghi khoảng cách từ cực tới ghim lúc ghim bắt đầu bị hút: gọi là d. Làm tất cả ba lần." },
            { en: "Turn the magnet round so the other pole faces the clip and repeat. If there is time, test other magnets too.", vi: "Xoay nam châm cho cực kia hướng về ghim rồi làm lại. Nếu còn thời gian, thử thêm nam châm khác." }
          ], ideas: [10] },
          { fig: { svg: figRuler, caption: { en: "Bar magnet, ruler (cm) and paperclip on a smooth table", vi: "Nam châm thẳng, thước kẻ (cm) và ghim giấy trên mặt bàn nhẵn" }, wide: true } },
          { q: [
            { en: "Work out the mean value of d for each pole of each magnet you tried.", vi: "Tính giá trị trung bình của d cho mỗi cực của mỗi nam châm em đã thử." },
            { en: "How is the value of d linked to the strength of the field?", vi: "Giá trị d liên quan thế nào tới độ mạnh của từ trường?" },
            { en: "What do your results show about the strength of the field at the N and S poles of the same magnet?", vi: "Kết quả cho thấy gì về độ mạnh của từ trường ở cực N và cực S của cùng một nam châm?" },
            { en: "Why should the surface be as smooth as possible, and the paperclip as small as possible?", vi: "Vì sao mặt bàn cần nhẵn nhất có thể, và ghim cần nhỏ nhất có thể?" },
            { en: "How could you improve the investigation to measure d more accurately?", vi: "Em có thể cải tiến thí nghiệm thế nào để đo d chính xác hơn?" }
          ] }
        ]
      },

      // ======================= 9.2 The Earth as a giant magnet =======================
      "9.2": {
        defs: {
          "naturally occurring": { en: "found in nature, not made by people", vi: "có sẵn trong tự nhiên, không do con người làm ra" },
          "geographic north": { en: "the North Pole of the Earth, where the Earth's spin axis passes through", vi: "cực Bắc của Trái Đất, nơi trục quay của Trái Đất đi qua" },
          "magnetic north": { en: "the point near the geographic North Pole that a compass needle points to; it moves slowly", vi: "điểm gần cực Bắc địa lí mà kim la bàn chỉ về; điểm này dịch chuyển chậm" },
          "navigate": { en: "to find your way from one place to another, for example across an ocean or a desert", vi: "tìm đường đi từ nơi này tới nơi khác, ví dụ băng qua đại dương hay sa mạc" }
        },
        blocks: [
          { h: { en: "The Earth's magnetic field", vi: "Từ trường của Trái Đất" } },
          { key: { en: "Magnetism was first noticed in ==a rock called lodestone==, a magnet found in nature.",
                   vi: "Từ tính được phát hiện lần đầu ở ==một loại đá gọi là đá nam châm (lodestone)==, một nam châm có sẵn trong tự nhiên." }, ideas: [0] },
          { pts: [
            { en: "About 4000 years ago, the story goes, the iron nails in the shoes of a Greek shepherd called Magnes stuck to a rock.", vi: "Chuyện kể rằng khoảng 4000 năm trước, đinh sắt ở giày của một người chăn cừu Hy Lạp tên Magnes bị dính vào một tảng đá." },
            { en: "The rock was lodestone. It contains a substance later named magnetite – a **naturally occurring** magnet.", vi: "Đó là đá nam châm. Nó chứa một chất sau này gọi là magnetite – một nam châm **có sẵn trong tự nhiên (naturally occurring)**." },
            { en: "Naturally occurring means ==not made by people==.", vi: "Có sẵn trong tự nhiên nghĩa là ==không do con người làm ra==." },
            { en: "The Greeks and the Chinese both began to study magnetic properties.", vi: "Cả người Hy Lạp và người Trung Quốc đều bắt đầu tìm hiểu các tính chất từ." }
          ], ideas: [0] },
          { pts: [
            { en: "The Chinese found that a thin needle split off lodestone could float on water.", vi: "Người Trung Quốc thấy một chiếc kim mảnh tách ra từ đá nam châm có thể nổi trên mặt nước." },
            { en: "Floating freely, it always turned to point the same way: one end north, the other south.", vi: "Khi nổi tự do, kim luôn quay về cùng một hướng: một đầu chỉ bắc, đầu kia chỉ nam." },
            { en: "That was the invention of the ==magnetic compass==. The first ones (200 BCE) were a lodestone spoon on a marked base.", vi: "Đó là phát minh ra ==la bàn từ==. Những chiếc đầu tiên (năm 200 TCN) là một chiếc thìa đá nam châm đặt trên một mặt đế có khắc hướng." }
          ], ideas: [1] },
          { pts: [
            { en: "Soon people saw that the needle points close to the Earth's North Pole, but ==not exactly to== **geographic north**.", vi: "Người ta sớm nhận ra kim chỉ gần cực Bắc của Trái Đất, nhưng ==không đúng vào== **cực Bắc địa lí (geographic north)**." },
            { en: "The point it does point to is called **magnetic north**.", vi: "Điểm mà kim thật sự chỉ về gọi là **cực Bắc từ (magnetic north)**." },
            { en: "Magnetic north moves very slowly. Today it is in the Arctic Ocean, north of Alaska.", vi: "Cực Bắc từ dịch chuyển rất chậm. Hiện nay nó ở Bắc Băng Dương, phía bắc bang Alaska." }
          ], ideas: [2] },
          { pts: [
            { en: "With a compass you always know which way you are facing.", vi: "Có la bàn, em luôn biết mình đang quay mặt về hướng nào." },
            { en: "So people could **navigate** across oceans and deserts with ==less chance of getting lost==.", vi: "Nhờ vậy con người có thể **định hướng (navigate)** khi vượt đại dương, sa mạc mà ==ít bị lạc hơn==." },
            { en: "Ships and aircraft still carry magnetic compasses, even with satellite navigation (satnav).", vi: "Tàu thủy và máy bay vẫn mang la bàn từ, dù đã có định vị vệ tinh (satnav)." },
            { en: "Satnav does not use the Earth's magnetic field. On a modern ship the compass is a bowl-shaped object on the bridge.", vi: "Satnav không dùng từ trường Trái Đất. Trên tàu hiện đại, la bàn là một vật hình cái bát trong buồng lái." }
          ], ideas: [3] },
          { pts: [
            { en: "Some animals use the Earth's magnetic field to ==find their way over long distances== – for example, some birds.", vi: "Một số động vật dùng từ trường Trái Đất để ==tìm đường trên những quãng đường dài== – ví dụ một số loài chim." }
          ], ideas: [4] },
          { q: [
            { en: "Getting started: 'north pole' and 'south pole' are used for magnets. Where else do we use these words?", vi: "Khởi động: 'cực bắc' và 'cực nam' được dùng cho nam châm. Ta còn dùng các từ này ở đâu nữa?" },
            { en: "Apart from school experiments, what is a magnetic compass used for?", vi: "Ngoài thí nghiệm ở trường, la bàn từ còn được dùng để làm gì?" }
          ] },

          { h: { en: "The Earth's field and a bar magnet", vi: "Từ trường Trái Đất và nam châm thẳng" } },
          { key: { en: "The Earth's field has the same shape as a bar magnet's; ==near geographic north there is a magnetic south pole==.",
                   vi: "Từ trường Trái Đất có hình dạng giống của nam châm thẳng; ==gần cực Bắc địa lí là một cực Nam từ==." }, ideas: [5] },
          { pts: [
            { en: "In the diagram, the Earth's field lines point towards its north pole.", vi: "Trong hình, đường sức quanh Trái Đất chỉ về phía cực bắc của nó." },
            { en: "Field lines always point from N to S (Topic 9.1).", vi: "Đường sức luôn chỉ từ N sang S (bài 9.1)." },
            { en: "So the Earth's north pole is really a ==magnetic south pole==.", vi: "Vậy cực bắc của Trái Đất thực ra là một ==cực Nam từ==." }
          ], ideas: [5] },
          { fig: { svg: figEarth, caption: { en: "The Earth's magnetic field is like the field of a bar magnet", vi: "Từ trường Trái Đất giống từ trường của một nam châm thẳng" }, wide: true } },
          { pts: [
            { en: "When we talk about the Earth and navigation, magnetic north means the magnetic pole ==close to geographic north==.", vi: "Khi nói về Trái Đất và việc định hướng, bắc từ là cực từ ==gần cực Bắc địa lí==." },
            { en: "In the same way, magnetic south is the magnetic pole close to the geographic South Pole.", vi: "Tương tự, nam từ là cực từ gần cực Nam địa lí." },
            { en: "The geographic poles are where the spin axis passes through: the imaginary line the Earth turns around.", vi: "Hai cực địa lí là nơi trục quay đi qua: đường tưởng tượng mà Trái Đất quay quanh." }
          ], ideas: [6] },
          { pts: [
            { en: "The Earth's field makes natural lights appear in the night sky near the north and south poles.", vi: "Từ trường Trái Đất làm xuất hiện những dải ánh sáng tự nhiên trên bầu trời đêm gần hai cực." },
            { en: "They happen when ==particles from the Sun== arrive in the stronger parts of the field.", vi: "Chúng xuất hiện khi ==các hạt đến từ Mặt Trời== đi vào những vùng từ trường mạnh hơn." }
          ], ideas: [7] },

          { h: { en: "Origin of the Earth's magnetic field", vi: "Nguồn gốc từ trường Trái Đất" } },
          { key: { en: "The Earth's field comes from its ==iron-rich core==, not from magnetic rocks.",
                   vi: "Từ trường Trái Đất sinh ra từ ==lõi giàu sắt== của nó, không phải từ đá có từ tính." }, ideas: [8] },
          { pts: [
            { en: "People once thought the Earth was made almost entirely of magnetic rock.", vi: "Trước đây người ta nghĩ Trái Đất gần như toàn bộ là đá có từ tính." },
            { en: "But the great heat deep inside the Earth would make rocks lose any magnetism they had.", vi: "Nhưng nhiệt độ rất cao sâu trong lòng Trái Đất sẽ làm đá mất hết từ tính." },
            { en: "The core is the source. It is mostly iron, with some nickel – another magnetic metal.", vi: "Lõi mới là nguồn gốc. Lõi chủ yếu là sắt, có một ít nickel – một kim loại có từ tính khác." },
            { en: "Scientists think the heat in the core keeps it making a field, but the exact reason is still being studied.", vi: "Các nhà khoa học cho rằng nhiệt trong lõi làm lõi liên tục tạo ra từ trường, nhưng lí do chính xác vẫn đang được tìm hiểu." }
          ], ideas: [8] },
          { pts: [
            { en: "The field has ==reversed== in the past. The last time was about 500 000 years ago – then north really was north!", vi: "Từ trường từng ==đảo chiều==. Lần gần nhất cách đây khoảng 500 000 năm – khi đó bắc mới đúng là bắc!" },
            { en: "Movement in the liquid outer core could explain why the magnetic poles drift and sometimes swap.", vi: "Chuyển động trong lõi ngoài lỏng có thể giải thích vì sao các cực từ trôi dần và đôi khi đổi chỗ." },
            { en: "Magnetic north moves about ==60 km per year==.", vi: "Cực Bắc từ dịch chuyển khoảng ==60 km mỗi năm==." },
            { en: "Runway numbers give the direction from magnetic north: '23' means 230°. They are changed now and then as magnetic north moves.", vi: "Số đường băng cho biết hướng so với bắc từ: '23' nghĩa là 230°. Thỉnh thoảng phải đổi số vì bắc từ dịch chuyển." }
          ], ideas: [9] },
          { fig: { svg: figRunway, caption: { en: "Runway 23 points 230° round from magnetic north", vi: "Đường băng 23 chỉ hướng lệch 230° so với bắc từ" } } },
          { q: [
            { en: "Name the instrument that uses the Earth's magnetic field to help people navigate.", vi: "Gọi tên dụng cụ dùng từ trường Trái Đất để giúp con người định hướng." },
            { en: "A bar magnet can turn freely. Which of its poles will point to geographic north? Explain.", vi: "Một nam châm thẳng có thể quay tự do. Cực nào của nó sẽ chỉ về cực Bắc địa lí? Giải thích." },
            { en: "Magnetic north moves about 60 km a year. Why can it still be used to navigate on a 12-hour journey?", vi: "Bắc từ dịch chuyển khoảng 60 km mỗi năm. Vì sao vẫn dùng nó để định hướng được trong một chuyến đi 12 giờ?" },
            { en: "Which part of the Earth produces its magnetic field, and which magnetic metal is it mostly made of?", vi: "Phần nào của Trái Đất tạo ra từ trường, và phần đó chủ yếu làm bằng kim loại có từ tính nào?" },
            { en: "Draw a circle for the Earth with geographic north at the top. Add the field lines with arrows. How does a compass's direction relate to the lines?", vi: "Vẽ một vòng tròn làm Trái Đất, cực Bắc địa lí ở trên. Vẽ đường sức có mũi tên. Hướng của la bàn liên quan thế nào tới đường sức?" }
          ] },

          { h: { en: "Think like a scientist: Detecting the Earth's magnetic field", vi: "Tư duy như nhà khoa học: Phát hiện từ trường Trái Đất" } },
          { key: { en: "A magnet that is ==free to turn== lines up with the Earth's field.",
                   vi: "Một nam châm ==quay tự do được== sẽ nằm theo từ trường Trái Đất." }, ideas: [10, 11] },
          { pts: [
            { en: "Groups of 2–3. You need: a needle or thin iron nail, a bar magnet, light string, paper, scissors, tape.", vi: "Nhóm 2–3 bạn. Cần: kim khâu hoặc đinh sắt mảnh, nam châm thẳng, dây nhẹ, giấy, kéo, băng dính." },
            { en: "Also: a non-magnetic bowl of water, a wooden (non-magnetic) clamp stand, and cork or polystyrene that floats the needle.", vi: "Thêm: bát nước không có từ tính, giá kẹp bằng gỗ (không có từ tính), và nút bần hoặc xốp nổi được kim." }
          ], ideas: [10, 11] },
          { pts: [
            { en: "Part 1: make a paper cradle so the bar magnet hangs level, and hang it on light string from the clamp stand.", vi: "Phần 1: làm một giá đỡ bằng giấy để nam châm treo nằm ngang, rồi treo nó bằng dây nhẹ lên giá kẹp." },
            { en: "Keep other magnets and large magnetic objects away.", vi: "Để các nam châm khác và vật lớn có từ tính ở xa." },
            { en: "When the magnet is still, record the way it points. Move to another part of the room and record again.", vi: "Khi nam châm đứng yên, ghi lại hướng nó chỉ. Chuyển sang chỗ khác trong phòng và ghi lại lần nữa." }
          ], ideas: [10] },
          { fig: { svg: figHang, caption: { en: "Part 1: a bar magnet hanging level, free to turn", vi: "Phần 1: nam châm thẳng treo nằm ngang, quay tự do" } } },
          { pts: [
            { en: "Part 2: stroke the bar magnet gently along the needle several times; record which pole touched it and which way you stroked.", vi: "Phần 2: vuốt nhẹ nam châm dọc theo kim nhiều lần; ghi lại cực nào chạm kim và vuốt theo chiều nào." },
            { en: "Put the magnet well away. Set the needle on a cork or polystyrene disc floating in the bowl.", vi: "Cất nam châm ra xa. Đặt kim lên một miếng nút bần hoặc xốp tròn nổi trong bát nước." },
            { en: "When the needle is still, record its direction; then carefully move everything elsewhere and record again.", vi: "Khi kim đứng yên, ghi hướng của nó; rồi cẩn thận chuyển cả bộ sang chỗ khác và ghi lại." }
          ], ideas: [11] },
          { fig: { svg: figStroke, caption: { en: "Part 2: magnetising a needle by stroking it with a magnet", vi: "Phần 2: làm kim nhiễm từ bằng cách vuốt nam châm" } } },
          { fig: { svg: figFloat, caption: { en: "The magnetised needle floating on a disc: a home-made compass", vi: "Kim nhiễm từ nổi trên miếng xốp: một chiếc la bàn tự làm" } } },
          { q: [
            { en: "Why is each part done in two different places in the room?", vi: "Vì sao mỗi phần đều làm ở hai chỗ khác nhau trong phòng?" },
            { en: "In Part 1, which pole of the magnet pointed north? What does this tell you about the poles of the Earth's field?", vi: "Ở phần 1, cực nào của nam châm chỉ hướng bắc? Điều đó cho biết gì về các cực của từ trường Trái Đất?" },
            { en: "In Part 2, which end of the needle pointed north, and so which pole of the needle was it?", vi: "Ở phần 2, đầu nào của kim chỉ hướng bắc, và vậy đó là cực nào của kim?" },
            { en: "Which pole did you stroke with, and which end of the needle did the magnet leave from? How are the two linked?", vi: "Em vuốt bằng cực nào, và nam châm rời khỏi kim ở đầu nào? Hai điều đó liên quan thế nào?" },
            { en: "You made two compasses. Why would they not be practical for finding your way on a journey?", vi: "Em đã làm hai chiếc la bàn. Vì sao chúng không tiện dùng để tìm đường khi đi xa?" }
          ] }
        ]
      },

      // ======================= 9.3 Electromagnets =======================
      "9.3": {
        defs: {
          "magnetised": { en: "turned into a magnet", vi: "đã được biến thành nam châm" },
          "permanent magnet": { en: "a magnet whose magnetic field is always there; it cannot be switched off and on", vi: "nam châm có từ trường lúc nào cũng có; không thể tắt rồi bật lại" },
          "electromagnet": { en: "a magnet made by passing an electric current through a coil of wire around a magnetic core; it can be switched on and off", vi: "nam châm tạo ra khi cho dòng điện chạy qua cuộn dây quấn quanh lõi có từ tính; có thể bật và tắt" },
          "coil": { en: "a wire wound round and round, for example around an iron nail", vi: "dây dẫn quấn nhiều vòng, ví dụ quanh một chiếc đinh sắt" },
          "core": { en: "the material in the middle of a coil, for example an iron nail", vi: "vật liệu nằm giữa cuộn dây, ví dụ một chiếc đinh sắt" }
        },
        blocks: [
          { h: { en: "Properties of magnetic materials", vi: "Tính chất của vật liệu có từ tính" } },
          { key: { en: "Magnetic materials can be ==turned into magnets==; one way is to use electricity.",
                   vi: "Vật liệu có từ tính có thể ==biến thành nam châm==; một cách là dùng điện." }, ideas: [0, 1] },
          { pts: [
            { en: "A material is magnetic if a magnet attracts it: iron, nickel and cobalt.", vi: "Một vật liệu có từ tính nếu bị nam châm hút: sắt, nickel và cobalt." },
            { en: "Steel is another common magnetic metal – it is a mixture that is ==mostly iron==.", vi: "Thép là một kim loại có từ tính thông dụng khác – nó là hỗn hợp ==chủ yếu là sắt==." }
          ], ideas: [0] },
          { pts: [
            { en: "Magnetic materials can be **magnetised**: turned into a magnet.", vi: "Vật liệu có từ tính có thể bị **nhiễm từ (magnetised)**: biến thành nam châm." },
            { en: "All the magnets you have used were made by magnetising magnetic materials.", vi: "Mọi nam châm em từng dùng đều được làm bằng cách cho vật liệu có từ tính nhiễm từ." }
          ], ideas: [1] },
          { pts: [
            { en: "They are **permanent magnets**: their field is ==always there== and cannot be switched off and on again.", vi: "Chúng là **nam châm vĩnh cửu (permanent magnet)**: từ trường ==lúc nào cũng có==, không thể tắt rồi bật lại." }
          ], ideas: [2] },
          { pts: [
            { en: "Using an electric current to magnetise a magnetic material makes an **electromagnet**.", vi: "Dùng dòng điện để làm vật liệu có từ tính nhiễm từ thì được một **nam châm điện (electromagnet)**." }
          ], ideas: [3] },
          { q: [
            { en: "Getting started: in groups, think of jobs where a magnet that can be switched on and off would be useful.", vi: "Khởi động: theo nhóm, nghĩ về những việc mà một nam châm bật – tắt được sẽ có ích." }
          ] },

          { h: { en: "Electromagnets", vi: "Nam châm điện" } },
          { key: { en: "Electromagnet = a ==coil of wire around a magnetic core== + an electric current.",
                   vi: "Nam châm điện = ==cuộn dây quấn quanh lõi có từ tính== + dòng điện." }, ideas: [4] },
          { pts: [
            { en: "Wrap a wire around a magnetic material such as iron. The wrapped wire is the **coil**.", vi: "Quấn một sợi dây quanh một vật liệu có từ tính như sắt. Phần dây quấn là **cuộn dây (coil)**." },
            { en: "The material in the middle of the coil is the **core**.", vi: "Vật liệu nằm giữa cuộn dây là **lõi (core)**." },
            { en: "Current flowing in the coil ==magnetises the core==.", vi: "Dòng điện chạy trong cuộn dây ==làm lõi nhiễm từ==." },
            { en: "Switch the current off and the core loses ==most of its magnetism==.", vi: "Ngắt dòng điện thì lõi mất ==gần hết từ tính==." },
            { en: "The simplest electromagnet: an iron nail (core), a coil of wire around it, and the wire ends joined to a cell.", vi: "Nam châm điện đơn giản nhất: một đinh sắt (lõi), cuộn dây quấn quanh, hai đầu dây nối với một pin." }
          ], ideas: [4] },
          { fig: { svg: figNail, caption: { en: "The simplest electromagnet: a coil on an iron nail, joined to a cell", vi: "Nam châm điện đơn giản nhất: cuộn dây trên đinh sắt, nối với một pin" }, wide: true } },

          { h: { en: "Poles of an electromagnet", vi: "Các cực của nam châm điện" } },
          { key: { en: "An electromagnet has ==an N pole and an S pole==, just like a bar magnet.",
                   vi: "Nam châm điện có ==một cực N và một cực S==, giống như nam châm thẳng." }, ideas: [5] },
          { pts: [
            { en: "Way 1 to find the poles: a compass. It points along the field lines, so it points ==towards the south pole==.", vi: "Cách 1 tìm cực: dùng la bàn. La bàn chỉ dọc đường sức nên chỉ ==về phía cực Nam==." },
            { en: "Way 2: a bar magnet with known poles. Opposite poles attract and like poles repel, so bring it close and watch.", vi: "Cách 2: dùng nam châm thẳng đã biết cực. Khác tên hút, cùng tên đẩy, nên đưa nó lại gần và quan sát." }
          ], ideas: [5] },
          { pts: [
            { en: "To swap the poles round: wind the coil ==the opposite way==…", vi: "Muốn đảo hai cực: quấn cuộn dây ==theo chiều ngược lại==…" },
            { en: "…or ==reverse the connections== on the cell or power supply.", vi: "…hoặc ==đảo hai đầu nối== vào pin hay nguồn điện." }
          ], ideas: [6] },

          { h: { en: "Applications of electromagnets", vi: "Ứng dụng của nam châm điện" } },
          { key: { en: "Electromagnets are used ==where a permanent magnet would not work== – because they can be switched off.",
                   vi: "Nam châm điện được dùng ==ở những chỗ nam châm vĩnh cửu không dùng được== – vì nó tắt được." }, ideas: [7] },
          { pts: [
            { en: "Fire door: an electromagnet linked to the fire alarm holds it open. Alarm on → magnet off → ==the door closes==.", vi: "Cửa chống cháy: nam châm điện nối với chuông báo cháy giữ cửa mở. Chuông bật → nam châm tắt → ==cửa đóng lại==." },
            { en: "Hospitals: MRI (magnetic resonance imaging) scanners use very strong electromagnets to make pictures of the inside of the body.", vi: "Bệnh viện: máy MRI (chụp cộng hưởng từ) dùng nam châm điện rất mạnh để tạo hình ảnh bên trong cơ thể." }
          ], ideas: [7] },
          { pts: [
            { en: "Scrap metal: an electromagnet lifts ==iron and steel== and leaves non-magnetic metals such as copper, aluminium and zinc.", vi: "Sắt vụn: nam châm điện nhấc ==sắt và thép== lên, để lại kim loại không có từ tính như đồng, nhôm, kẽm." },
            { en: "The metal is moved away, then dropped by switching the magnet off.", vi: "Kim loại được chuyển đi, rồi thả xuống bằng cách tắt nam châm." }
          ], ideas: [8] },
          { fig: { svg: figScrap, caption: { en: "Sorting scrap metal with an electromagnet", vi: "Phân loại sắt vụn bằng nam châm điện" } } },
          { pts: [
            { en: "Toaster: push the handle down and an electromagnet holds the bread basket; a timer switches it off and the toast pops up.", vi: "Máy nướng bánh mì: ấn tay cầm xuống, nam châm điện giữ giỏ bánh; bộ hẹn giờ tắt nó và bánh bật lên." },
            { en: "Electric bell: magnet on → hammer hits the bell → circuit breaks → hammer springs back → circuit closes… until switched off.", vi: "Chuông điện: nam châm bật → búa gõ chuông → mạch hở → búa bật ra → mạch kín lại… cho tới khi tắt nguồn." },
            { en: "Bells are used in schools, as fire alarms and as doorbells.", vi: "Chuông điện dùng ở trường học, làm chuông báo cháy và chuông cửa." },
            { en: "Electric motors use electromagnets to change electrical energy into ==kinetic energy==.", vi: "Động cơ điện dùng nam châm điện để chuyển năng lượng điện thành ==động năng==." }
          ], ideas: [9] },
          { q: [
            { en: "From copper, iron, aluminium, steel, silver and tin, choose the two metals that can be magnetised.", vi: "Trong đồng, sắt, nhôm, thép, bạc và thiếc, chọn hai kim loại có thể bị nhiễm từ." },
            { en: "How is 'magnetic' different from 'magnetised'?", vi: "'Có từ tính' khác 'nhiễm từ' ở điểm nào?" },
            { en: "Give one difference between an electromagnet and a permanent magnet.", vi: "Nêu một điểm khác nhau giữa nam châm điện và nam châm vĩnh cửu." },
            { en: "Draw how a cell, a switch, a coil of wire and an iron nail could make an electromagnet. Use circuit symbols for the cell and switch.", vi: "Vẽ cách dùng một pin, một công tắc, một cuộn dây và một đinh sắt để làm nam châm điện. Dùng kí hiệu mạch cho pin và công tắc." },
            { en: "List three uses of electromagnets. For one of them, explain why a permanent magnet would not do.", vi: "Liệt kê ba ứng dụng của nam châm điện. Với một ứng dụng, giải thích vì sao nam châm vĩnh cửu không dùng được." }
          ] },

          { h: { en: "Activity 9.3.1: Making an electromagnet", vi: "Hoạt động 9.3.1: Làm nam châm điện" } },
          { key: { en: "Wind insulated wire tightly round an iron nail, connect a cell and a switch, and ==test it with paperclips==.",
                   vi: "Quấn chặt dây bọc cách điện quanh đinh sắt, nối pin và công tắc, rồi ==thử bằng ghim giấy==." }, ideas: [10] },
          { pts: [
            { en: "Groups of 2–3. You need: a cell and holder (or tape), about 1 m of plastic-coated wire with 1 cm bared at each end…", vi: "Nhóm 2–3 bạn. Cần: một pin và đế pin (hoặc băng dính), khoảng 1 m dây bọc nhựa đã bóc 1 cm vỏ ở mỗi đầu…" },
            { en: "…leads, a switch, a large iron nail and paperclips.", vi: "…dây nối, công tắc, một đinh sắt lớn và ghim giấy." },
            { en: "Wind the wire tightly round the nail, along as much of it as you can. Leave enough wire at each end to reach the cell.", vi: "Quấn chặt dây quanh đinh, dài hết mức có thể. Chừa đủ dây ở hai đầu để nối tới pin." },
            { en: "Only the plastic coating should touch the nail.", vi: "Chỉ có lớp vỏ nhựa được chạm vào đinh." },
            { en: "Connect it as in the diagram and see if the pointed end picks up paperclips.", vi: "Nối mạch như hình và thử xem đầu nhọn của đinh có hút được ghim không." },
            { en: "Switch on for ==as short a time as possible==, or the cell soon runs flat.", vi: "Chỉ bật điện ==trong thời gian ngắn nhất có thể==, nếu không pin sẽ nhanh hết." }
          ], ideas: [10] },
          { fig: { svg: figActivity, caption: { en: "The electromagnet circuit: coil on an iron nail, cell and switch", vi: "Mạch nam châm điện: cuộn dây trên đinh sắt, pin và công tắc" } } },
          { q: [
            { en: "Why is it important that only the plastic coating of the wire touches the nail?", vi: "Vì sao chỉ lớp vỏ nhựa của dây được chạm vào đinh?" },
            { en: "The whole nail becomes magnetised. Why test with paperclips at the end and not in the middle?", vi: "Cả chiếc đinh đều nhiễm từ. Vì sao thử ghim ở đầu đinh mà không thử ở giữa?" },
            { en: "How could you find out if the pointed end is a north or a south pole? What happens to it if the cell is turned round?", vi: "Làm thế nào biết đầu nhọn là cực Bắc hay cực Nam? Điều gì xảy ra với cực đó nếu đảo ngược pin?" }
          ] }
        ]
      },

      // ======================= 9.4 Investigating electromagnets =======================
      "9.4": {
        defs: {
          "factors": { en: "things (variables) that can change a result; here, the things that change the strength of an electromagnet", vi: "những thứ (biến số) có thể làm thay đổi kết quả; ở đây là những thứ làm thay đổi độ mạnh của nam châm điện" },
          "soft iron": { en: "iron that is easily magnetised and also easily demagnetised; it is not soft like modelling clay", vi: "sắt dễ nhiễm từ và cũng dễ bị khử từ; nó không mềm như đất nặn" },
          "demagnetised": { en: "having lost its magnetism", vi: "đã mất từ tính" }
        },
        blocks: [
          { h: { en: "Strength of electromagnets", vi: "Độ mạnh của nam châm điện" } },
          { key: { en: "Three things make an electromagnet, so ==three factors== decide how strong it is.",
                   vi: "Ba thứ tạo nên nam châm điện, nên có ==ba yếu tố== quyết định nó mạnh đến đâu." }, ideas: [0, 1] },
          { pts: [
            { en: "An electromagnet needs: a coil of wire, a magnetic core inside the coil, and a current in the coil (Topic 9.3).", vi: "Nam châm điện cần: một cuộn dây, một lõi có từ tính bên trong cuộn dây, và dòng điện trong cuộn dây (bài 9.3)." }
          ], ideas: [0] },
          { pts: [
            { en: "These give the **factors** that change its strength. A factor is another word for a ==variable that affects something==.", vi: "Từ đó có các **yếu tố (factors)** làm thay đổi độ mạnh. Yếu tố là cách gọi khác của ==biến số ảnh hưởng tới một điều gì đó==." },
            { en: "The three factors: the number of turns in the coil, the material of the core, the current in the coil.", vi: "Ba yếu tố: số vòng dây của cuộn, vật liệu làm lõi, dòng điện trong cuộn dây." }
          ], ideas: [1] },
          { pts: [
            { en: "More turns in the coil → a ==stronger== electromagnet.", vi: "Cuộn dây nhiều vòng hơn → nam châm điện ==mạnh hơn==." },
            { en: "To show it: go from 15 turns to 20 turns, keeping the current and core the same.", vi: "Cách thể hiện: tăng từ 15 vòng lên 20 vòng, giữ nguyên dòng điện và lõi." }
          ], ideas: [2] },
          { pts: [
            { en: "A bigger current in the coil → a ==stronger== electromagnet.", vi: "Dòng điện trong cuộn dây lớn hơn → nam châm điện ==mạnh hơn==." },
            { en: "To show it: add cells to increase the current, keeping the turns and core the same.", vi: "Cách thể hiện: thêm pin để tăng dòng điện, giữ nguyên số vòng và lõi." }
          ], ideas: [3] },
          { pts: [
            { en: "The core material: ==iron and some kinds of steel== make the strongest electromagnets.", vi: "Vật liệu làm lõi: ==sắt và một số loại thép== cho nam châm điện mạnh nhất." },
            { en: "To show it: use a soft iron core instead of a steel core, keeping the turns and current the same.", vi: "Cách thể hiện: dùng lõi sắt non thay cho lõi thép, giữ nguyên số vòng và dòng điện." }
          ], ideas: [4] },
          { fig: { svg: figThree, caption: { en: "Three ways to make an electromagnet stronger – change one factor, keep the other two the same", vi: "Ba cách làm nam châm điện mạnh hơn – thay đổi một yếu tố, giữ nguyên hai yếu tố kia" }, wide: true } },
          { pts: [
            { en: "**Soft iron** is not soft like modelling clay.", vi: "**Sắt non (soft iron)** không mềm như đất nặn." },
            { en: "It is iron that is ==easily magnetised and easily demagnetised==.", vi: "Đó là sắt ==dễ nhiễm từ và cũng dễ khử từ==." },
            { en: "**Demagnetised** means it has lost its magnetism.", vi: "**Bị khử từ (demagnetised)** nghĩa là đã mất từ tính." }
          ], ideas: [5] },
          { pts: [
            { en: "In 2019 scientists set a new record for the strongest electromagnet.", vi: "Năm 2019, các nhà khoa học lập kỉ lục mới về nam châm điện mạnh nhất." },
            { en: "It was ==4500 times stronger== than a school bar magnet, and it uses more electricity than three million lamps!", vi: "Nó mạnh ==gấp 4500 lần== một nam châm thẳng ở trường, và dùng nhiều điện hơn ba triệu bóng đèn!" }
          ], ideas: [6] },
          { pts: [
            { en: "Strength is measured by the force the electromagnet puts on a magnetic material.", vi: "Độ mạnh được đo bằng lực mà nam châm điện tác dụng lên một vật liệu có từ tính." },
            { en: "Easiest way: count ==how many magnetic objects it can lift and hold==, such as paperclips.", vi: "Cách dễ nhất: đếm ==số vật có từ tính nó nhấc và giữ được==, ví dụ ghim giấy." }
          ], ideas: [7] },
          { q: [
            { en: "Getting started: how are the electromagnets for sorting scrap metal and for a toaster different? And for a fire door and an electric bell?", vi: "Khởi động: nam châm điện để phân loại sắt vụn và trong máy nướng bánh khác nhau thế nào? Còn ở cửa chống cháy và chuông điện?" },
            { en: "Why must an electromagnet that sorts scrap metal be stronger than the one holding a toaster handle down?", vi: "Vì sao nam châm điện phân loại sắt vụn phải mạnh hơn nam châm giữ tay cầm máy nướng bánh?" },
            { en: "Name the three factors that affect how strong an electromagnet is.", vi: "Kể tên ba yếu tố ảnh hưởng tới độ mạnh của nam châm điện." },
            { en: "Four electromagnets have the same current and turns; only the core differs (rubber A, wood B, nickel C, aluminium D). Which is strongest? Give one letter.", vi: "Bốn nam châm điện có cùng dòng điện và số vòng; chỉ lõi khác nhau (cao su A, gỗ B, nickel C, nhôm D). Cái nào mạnh nhất? Ghi một chữ cái." },
            { en: "CERN in Switzerland uses many very strong electromagnets and as much electricity as a small city. Suggest why.", vi: "CERN ở Thụy Sĩ dùng nhiều nam châm điện rất mạnh và tốn điện như một thành phố nhỏ. Gợi ý vì sao." }
          ] },
          { fig: { svg: figCores, caption: { en: "The four electromagnets of the question: only the core material changes", vi: "Bốn nam châm điện trong câu hỏi: chỉ vật liệu lõi thay đổi" }, wide: true } },

          { h: { en: "Think like a scientist: Investigating electromagnet strength", vi: "Tư duy như nhà khoa học: Tìm hiểu độ mạnh của nam châm điện" } },
          { key: { en: "Change ==one factor at a time== and count the paperclips the electromagnet holds.",
                   vi: "Mỗi lần chỉ ==thay đổi một yếu tố== và đếm số ghim nam châm điện giữ được." }, ideas: [8, 9, 10] },
          { pts: [
            { en: "Groups of 2–3. You need three 1.5 V cells or an adjustable d.c. power supply with a safety cut-out.", vi: "Nhóm 2–3 bạn. Cần ba pin 1.5 V hoặc một nguồn điện một chiều (d.c.) điều chỉnh được, có bộ ngắt an toàn." },
            { en: "d.c. means the current flows one way, as from cells; a safety cut-out stops the current getting too large.", vi: "d.c. nghĩa là dòng điện chạy một chiều như từ pin; bộ ngắt an toàn ngăn dòng điện trở nên quá lớn." },
            { en: "Also: leads, a switch, an ammeter, an iron nail, paperclips of different sizes, and at least 1 m of plastic-coated wire.", vi: "Thêm: dây nối, công tắc, ampe kế, đinh sắt, ghim giấy nhiều cỡ, và ít nhất 1 m dây bọc nhựa." },
            { en: "Plus cores the same size as the nail: a wooden pencil, a roll of paper, a plastic pen and at least one other metal.", vi: "Và các lõi cùng cỡ với đinh: bút chì gỗ, cuộn giấy, bút nhựa và ít nhất một kim loại khác." },
            { en: "Safety: switch on only briefly. If the coil gets hot, ==switch off at once== and tell your teacher.", vi: "An toàn: chỉ bật điện thật ngắn. Nếu cuộn dây nóng lên, ==tắt ngay== và báo giáo viên." }
          ], ideas: [8] },
          { pts: [
            { en: "Part 1 – turns: iron nail core, 5 turns, cells as your teacher says. Switch on and count the paperclips held.", vi: "Phần 1 – số vòng: lõi đinh sắt, 5 vòng, số pin theo hướng dẫn của giáo viên. Bật điện và đếm số ghim giữ được." },
            { en: "Switch off, add 5 more turns, switch on and count again. Carry on until no more turns fit.", vi: "Tắt điện, quấn thêm 5 vòng, bật lại và đếm. Làm tiếp tới khi không quấn thêm được nữa." },
            { en: "Repeat the whole thing; if results differ, do it a third time. Then table, averages, a line graph (turns across), the trend.", vi: "Làm lại toàn bộ; nếu kết quả khác nhau thì làm lần ba. Rồi lập bảng, tính trung bình, vẽ đồ thị đường (số vòng ở trục ngang), nêu xu hướng." }
          ], ideas: [8] },
          { pts: [
            { en: "Part 2 – core: the iron nail with as many turns as fit; count the paperclips held.", vi: "Phần 2 – lõi: đinh sắt quấn tối đa số vòng; đếm số ghim giữ được." },
            { en: "Repeat with the other cores. Same diameter, so the coil need not be rewound. Repeat each reading.", vi: "Làm lại với các lõi khác. Cùng đường kính nên khỏi quấn lại cuộn dây. Lặp lại mỗi phép đo." },
            { en: "Then a table, averages, a bar chart (core materials across), and the trend.", vi: "Rồi lập bảng, tính trung bình, vẽ biểu đồ cột (vật liệu lõi ở trục ngang), và nêu xu hướng." }
          ], ideas: [9] },
          { pts: [
            { en: "Part 3 – current: plan it yourself. Aim: find how the current in the coil affects the strength.", vi: "Phần 3 – dòng điện: tự lập kế hoạch. Mục đích: tìm hiểu dòng điện trong cuộn dây ảnh hưởng thế nào tới độ mạnh." },
            { en: "Decide what to change and how, and what to keep the same. Draw the circuit diagram and make a prediction.", vi: "Quyết định thay đổi gì và thay đổi thế nào, giữ nguyên những gì. Vẽ sơ đồ mạch và đưa ra dự đoán." },
            { en: "Choose large or small paperclips and say why. If there is time, do it and record the results in a table.", vi: "Chọn ghim lớn hay ghim nhỏ và giải thích. Nếu còn thời gian, làm thí nghiệm và ghi kết quả vào bảng." }
          ], ideas: [10] },
          { q: [
            { en: "Part 1: record your results, find the average for each number of turns, draw a line graph and describe the trend.", vi: "Phần 1: ghi kết quả, tính trung bình cho mỗi số vòng, vẽ đồ thị đường và mô tả xu hướng." },
            { en: "Part 2: record your results, find the average for each core, draw a bar chart and describe any trends.", vi: "Phần 2: ghi kết quả, tính trung bình cho mỗi loại lõi, vẽ biểu đồ cột và mô tả xu hướng." },
            { en: "Why is a line graph right for Part 1 but not for Part 2?", vi: "Vì sao dùng đồ thị đường cho phần 1 nhưng không dùng cho phần 2?" },
            { en: "Part 3: is a line graph or a bar chart better for your results? Draw it. Was your prediction right?", vi: "Phần 3: đồ thị đường hay biểu đồ cột hợp hơn với kết quả của em? Vẽ nó. Dự đoán của em có đúng không?" }
          ] },

          { h: { en: "Project: Investigating magnetism", vi: "Dự án: Tìm hiểu về từ học" } },
          { key: { en: "Find out more about magnetism and ==tell it as a story==.",
                   vi: "Tìm hiểu thêm về từ học và ==kể lại thành một câu chuyện==." }, ideas: [11] },
          { pts: [
            { en: "Groups of 3–4. Magnetism is everywhere: fridge magnets, computer hard disc drives, electric motors, headphones.", vi: "Nhóm 3–4 bạn. Từ học có ở khắp nơi: nam châm dán tủ lạnh, ổ đĩa cứng máy tính, động cơ điện, tai nghe." },
            { en: "Ideas: early discoveries; how animals use magnetism; how the Earth's field protects us; fields of other planets.", vi: "Gợi ý: những khám phá đầu tiên; động vật dùng từ tính thế nào; từ trường Trái Đất bảo vệ ta ra sao; từ trường các hành tinh khác." },
            { en: "More ideas: the strongest natural magnets in the Universe; the many uses of magnets. You need not do them all.", vi: "Thêm gợi ý: những nam châm tự nhiên mạnh nhất vũ trụ; các công dụng của nam châm. Không cần làm hết." },
            { en: "Present your story your way – a picture storyboard, a poem, a play or a song – with a part for everyone.", vi: "Trình bày câu chuyện theo cách của nhóm – tranh truyện, bài thơ, vở kịch hay bài hát – ai cũng có vai trò." },
            { en: "Say how you decided whether each ==source of information was reliable==.", vi: "Nói rõ nhóm đã đánh giá ==độ tin cậy của mỗi nguồn thông tin== thế nào." }
          ], ideas: [11] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  var s = pg.sections;
  s["9.1"].extend = [
    { src: 0, icon: "✂️", tag: { en: "Experiment", vi: "Thí nghiệm" },
      q: { en: "Cut a bar magnet in half – do you get a lone N and a lone S?", vi: "Cắt đôi một thanh nam châm – có được một cực N riêng và một cực S riêng không?" },
      a: { en: "No! Each half becomes ==a new magnet with both an N and an S pole==. Nobody has ever managed to get a single pole on its own.",
           vi: "Không! Mỗi nửa lại thành ==một nam châm mới có đủ cực N và cực S==. Chưa ai tách được một cực đứng riêng." } },
    { src: 1, icon: "🎧", tag: { en: "Technology", vi: "Công nghệ" },
      q: { en: "What is the strongest kind of permanent magnet?", vi: "Loại nam châm vĩnh cửu nào mạnh nhất?" },
      a: { en: "Neodymium (NdFeB) magnets, found in earphones, phone speakers and hard drives. Two small ones snap together so hard they ==can pinch your fingers==.",
           vi: "Nam châm đất hiếm neodymium (NdFeB), có trong tai nghe, loa điện thoại và ổ cứng. Hai viên nhỏ hút nhau mạnh đến mức ==có thể kẹp đau tay==." } },
    { src: 2, icon: "🧊", tag: { en: "At home", vi: "Ở nhà" },
      q: { en: "How does a fridge door stay tightly shut?", vi: "Vì sao cửa tủ lạnh luôn đóng khít?" },
      a: { en: "The rubber seal hides ==a bendy magnetic strip== that clings to the steel body of the fridge.",
           vi: "Gioăng cao su có ==một dải nam châm dẻo== bên trong, hút vào vỏ thép của tủ." } },
    { src: 3, icon: "🧭", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Can iron filings show which way the field lines point?", vi: "Mạt sắt có cho biết đường sức chỉ chiều nào không?" },
      a: { en: "No – filings show only the ==shape== of the field. To find the direction of the lines you need a compass.",
           vi: "Không – mạt sắt chỉ cho thấy ==hình dạng== của từ trường. Muốn biết chiều của đường sức phải dùng la bàn." } }
  ];
  s["9.2"].extend = [
    { src: 0, icon: "🥄", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "What did the Chinese call the first lodestone compass?", vi: "Người Trung Quốc gọi chiếc la bàn đá nam châm đầu tiên là gì?" },
      a: { en: "'Si nan' (司南), 'the south-pointer': its handle swung to the south. The Vietnamese saying 'kim chỉ nam' (a guiding needle) also comes from the compass.",
           vi: "'Tư nam' (司南 – 'chỉ về phương nam'): cán thìa quay về hướng nam. Thành ngữ 'kim chỉ nam' trong tiếng Việt cũng bắt nguồn từ la bàn." } },
    { src: 1, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Does a compass in Vietnam point to true north?", vi: "Ở Việt Nam, la bàn có chỉ đúng hướng bắc thật không?" },
      a: { en: "Almost. In Vietnam magnetic north and geographic north differ by ==less than about 1°==, so a compass is very nearly right.",
           vi: "Gần như vậy. Ở Việt Nam, hướng bắc từ và bắc địa lí lệch nhau ==dưới khoảng 1°==, nên la bàn chỉ gần như đúng." } },
    { src: 2, icon: "🐢", tag: { en: "Animals", vi: "Động vật" },
      q: { en: "How do sea turtles find the beach where they hatched?", vi: "Rùa biển làm sao tìm về bãi biển nơi chúng nở ra?" },
      a: { en: "Turtles from Côn Đảo swim thousands of kilometres. Scientists think they ==read the Earth's magnetic field== to come back years later.",
           vi: "Rùa nở ở Côn Đảo bơi hàng nghìn kilômét. Các nhà khoa học cho rằng chúng =='đọc' từ trường Trái Đất== để nhiều năm sau quay về." } },
    { src: 3, icon: "🌌", tag: { en: "Sky", vi: "Bầu trời" },
      q: { en: "Can we see the polar lights from Vietnam?", vi: "Ở Việt Nam có ngắm được cực quang không?" },
      a: { en: "Hardly ever – Vietnam is near the equator, far from the poles. To see them you go near the Arctic Circle, to Norway or Finland.",
           vi: "Hầu như không – Việt Nam gần xích đạo, xa hai cực. Muốn ngắm phải tới gần vòng Bắc Cực như Na Uy, Phần Lan." } },
    { src: 4, icon: "🛡️", tag: { en: "Earth", vi: "Trái Đất" },
      q: { en: "How does the Earth's magnetic field protect life?", vi: "Từ trường Trái Đất bảo vệ sự sống thế nào?" },
      a: { en: "Like an invisible shield, it ==turns aside most charged particles from the Sun==, which helps protect the atmosphere and living things.",
           vi: "Như một tấm khiên vô hình, nó ==làm lệch phần lớn hạt mang điện từ Mặt Trời==, giúp bảo vệ khí quyển và sự sống." } }
  ];
  s["9.3"].extend = [
    { src: 0, icon: "🏗️", tag: { en: "Industry", vi: "Công nghiệp" },
      q: { en: "How much scrap can a crane electromagnet lift?", vi: "Nam châm điện trên cần cẩu nhấc được bao nhiêu sắt vụn?" },
      a: { en: "In scrapyards and steelworks, a crane electromagnet can lift ==several tonnes of iron and steel== in one go.",
           vi: "Ở bãi phế liệu và nhà máy thép, nam châm điện trên cần cẩu có thể nhấc ==hàng tấn sắt thép== trong một lần." } },
    { src: 1, icon: "🏥", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Why must you take off hairclips and watches before an MRI scan?", vi: "Vì sao phải tháo kẹp tóc, đồng hồ trước khi chụp MRI?" },
      a: { en: "The MRI electromagnet is ==tens of thousands of times stronger== than the Earth's field, so metal objects would be pulled hard.",
           vi: "Nam châm điện của máy MRI ==mạnh gấp hàng chục nghìn lần== từ trường Trái Đất, nên đồ kim loại sẽ bị hút rất mạnh." } },
    { src: 2, icon: "🚄", tag: { en: "Transport", vi: "Giao thông" },
      q: { en: "Can electromagnets make a train float?", vi: "Nam châm điện có làm tàu hỏa bay lơ lửng được không?" },
      a: { en: "Yes – the Shanghai maglev uses electromagnets to lift the train above the track. Less friction lets it go ==over 400 km/h==.",
           vi: "Có – tàu đệm từ Thượng Hải dùng nam châm điện nâng tàu lên khỏi đường ray. Ít ma sát nên tàu chạy ==hơn 400 km/h==." } },
    { src: 3, icon: "🔊", tag: { en: "Technology", vi: "Công nghệ" },
      q: { en: "Where is the electromagnet inside a speaker?", vi: "Nam châm điện nằm ở đâu trong loa?" },
      a: { en: "A small coil sits next to a magnet. The changing current ==makes the coil vibrate==, and the vibration makes the sound.",
           vi: "Một cuộn dây nhỏ đặt cạnh nam châm. Dòng điện thay đổi ==làm cuộn dây rung==, và sự rung đó phát ra âm thanh." } }
  ];
  s["9.4"].extend = [
    { src: 0, icon: "🔔", tag: { en: "Materials", vi: "Vật liệu" },
      q: { en: "Why is soft iron used in bells and cranes, but steel in permanent magnets?", vi: "Vì sao chuông điện, cần cẩu dùng sắt non, còn nam châm vĩnh cửu dùng thép?" },
      a: { en: "Steel keeps its magnetism long after the current stops. Soft iron ==loses it almost at once==, so it can let go at the right moment.",
           vi: "Thép giữ từ tính lâu sau khi ngắt điện. Sắt non ==mất từ tính gần như ngay==, nên thả vật ra đúng lúc được." } },
    { src: 1, icon: "🔋", tag: { en: "Circuits", vi: "Mạch điện" },
      q: { en: "Why do three cells make a stronger electromagnet than one?", vi: "Vì sao ba pin làm nam châm điện mạnh hơn một pin?" },
      a: { en: "Three 1.5 V cells in series give 1.5 × 3 = 4.5 V, so ==more current flows== in the coil and the electromagnet is stronger.",
           vi: "Ba pin 1.5 V mắc nối tiếp cho 1.5 × 3 = 4.5 V, nên ==dòng điện qua cuộn dây lớn hơn== và nam châm điện mạnh hơn." } },
    { src: 2, icon: "🔥", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Why can a coil get hot?", vi: "Vì sao cuộn dây có thể nóng lên?" },
      a: { en: "A large current changes electrical energy into ==heat== in the wire. That is why a safety cut-out is used and you switch on only briefly.",
           vi: "Dòng điện lớn chuyển năng lượng điện thành ==nhiệt== trong dây. Vì vậy cần bộ ngắt an toàn và chỉ bật điện thật ngắn." } },
    { src: 3, icon: "⭐", tag: { en: "Space", vi: "Vũ trụ" },
      q: { en: "What is the strongest natural magnet known?", vi: "Nam châm tự nhiên mạnh nhất được biết là gì?" },
      a: { en: "A kind of neutron star called a magnetar – its field is ==millions of billions of times== stronger than the Earth's.",
           vi: "Một loại sao neutron gọi là 'magnetar' – từ trường của nó ==mạnh gấp hàng triệu tỉ lần== từ trường Trái Đất." } }
  ];
})(window.GAME_PAGE[window.GAME_PAGE.length - 1]);

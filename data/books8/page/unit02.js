// 📖 Book pages — Unit 2 Properties of materials (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 40–67; diagrams drawn for this game after the book's labelled diagrams.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a, size) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.6\" opacity=\"0.75\"/>" +
      "<circle cx=\"" + x1 + "\" cy=\"" + y1 + "\" r=\"1\" fill=\"currentColor\" opacity=\"0.75\"/>" +
      "<text x=\"" + tx + "\" y=\"" + ty + "\" text-anchor=\"" + anchor + "\" fill=\"currentColor\"" + (size ? " font-size=\"" + size + "\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // a free label: o = { a: anchor, fill, size, bold, rot }
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + (o.fill || "currentColor") + "\"" +
      (o.size ? " font-size=\"" + o.size + "\"" : "") + (o.bold ? " font-weight=\"bold\"" : "") +
      (o.rot ? " transform=\"rotate(" + o.rot + " " + x + " " + y + ")\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function R(x, y, w, h, fill, sw, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\" " + INK +
      " stroke-width=\"" + (sw == null ? 0.7 : sw) + "\"" + (extra || "") + "/>";
  }
  function C(cx, cy, r, fill, sw, stroke) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" stroke=\"" + (stroke || "currentColor") + "\" stroke-width=\"" + (sw == null ? 0.6 : sw) + "\"/>";
  }
  function E(cx, cy, rx, ry, fill, sw, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw == null ? 0.7 : sw) + "\"" + (extra || "") + "/>";
  }
  function P(d, fill, sw, extra) {
    return "<path d=\"" + d + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw == null ? 0.8 : sw) + "\" stroke-linejoin=\"round\"" + (extra || "") + "/>";
  }
  function L(x1, y1, x2, y2, w, color, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (color || "currentColor") +
      "\" stroke-width=\"" + (w || 1) + "\" stroke-linecap=\"round\"" + (extra || "") + "/>";
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 6, c = color || "currentColor";
    return L(x1, y1, r1(x2 - 4 * Math.cos(a)), r1(y2 - 4 * Math.sin(a)), w || 1.6, c) + "<polygon points=\"" + x2 + "," + y2 + " " +
      r1(x2 - s * Math.cos(a - 0.45)) + "," + r1(y2 - s * Math.sin(a - 0.45)) + " " +
      r1(x2 - s * Math.cos(a + 0.45)) + "," + r1(y2 - s * Math.sin(a + 0.45)) + "\" fill=\"" + c + "\"/>";
  }
  var WATER = "#cfe6f7", BLUE = "#3d8fe0", SUGAR = "#f07a45", GREEN = "#3f9b4b", GLASS = "#eef6fb";
  // a beaker: top-left corner (x, y), width w, height h, liquid lvl high (0 = empty)
  function beaker(x, y, w, h, lvl, fill, op) {
    var s = "", b = y + h;
    if (lvl) {
      var top = b - lvl;
      s += "<path d=\"M" + (x + 0.8) + " " + top + " L" + (x + 0.8) + " " + (b - 4) + " Q" + (x + 0.8) + " " + (b - 0.8) + " " + (x + 4) + " " + (b - 0.8) +
        " L" + (x + w - 4) + " " + (b - 0.8) + " Q" + (x + w - 0.8) + " " + (b - 0.8) + " " + (x + w - 0.8) + " " + (b - 4) + " L" + (x + w - 0.8) + " " + top +
        " Z\" fill=\"" + fill + "\"" + (op != null ? " fill-opacity=\"" + op + "\"" : "") + "/>" +
        L(x + 0.8, top, x + w - 0.8, top, 0.7, "#5b8db8");
    }
    s += "<path d=\"M" + (x - 4) + " " + (y - 3) + " L" + x + " " + (y + 3) + " L" + x + " " + (b - 4) + " Q" + x + " " + b + " " + (x + 4) + " " + b +
      " L" + (x + w - 4) + " " + b + " Q" + (x + w) + " " + b + " " + (x + w) + " " + (b - 4) + " L" + (x + w) + " " + y +
      "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>";
    return s;
  }
  // a box of particles: cols × rows of water particles; `odd` lists "row,col" cells that hold a sugar particle
  function particles(ox, oy, cols, rows, gap, r, odd, oddFill, oddR) {
    var s = "";
    for (var row = 0; row < rows; row++) {
      for (var c = 0; c < cols; c++) {
        var x = ox + gap / 2 + c * gap + (row % 2 ? 1.2 : -1.2), y = oy + gap / 2 + row * gap;
        if (odd.indexOf(row + "," + c) >= 0) s += C(r1(x), r1(y), oddR || r, oddFill || SUGAR, 0.6, "#8a3b16");
        else s += C(r1(x), r1(y), r, "#7fa8e8", 0.5, "#2f5fa8");
      }
    }
    return s;
  }
  // a thermometer standing in a beaker: bulb at (x, y), red column up to top
  function thermo(x, y, len, top) {
    return R(x - 2.2, y - len, 4.4, len, "#fbfbfb", 0.6, " rx=\"2.2\"") + L(x, y - 2, x, top, 1.6, "#d8322a") + C(x, y, 3.4, "#d8322a", 0.6);
  }

  // ---------- 2.1 Dissolving ----------
  var figSugar = svg("0 0 360 150",
    E(36, 104, 26, 6, "#f3f3f3") + R(30, 92, 12, 11, "#ffffff", 0.8) + P("M30 92 L34 88 L46 88 L42 92 Z M42 92 L46 88 L46 99 L42 103 Z", "#e9e9e9", 0.6) +
    beaker(82, 40, 52, 70, 46, WATER, 0.8) +
    arrow(142, 76, 162, 76) +
    beaker(170, 40, 52, 70, 46, WATER, 0.8) + R(192, 100, 8, 8, "#ffffff", 0.7) +
    "<g fill=\"#ffffff\" stroke=\"#999\" stroke-width=\"0.4\"><circle cx=\"188\" cy=\"101\" r=\"1.3\"/><circle cx=\"205\" cy=\"97\" r=\"1.1\"/><circle cx=\"197\" cy=\"94\" r=\"1\"/><circle cx=\"184\" cy=\"106\" r=\"1\"/></g>" +
    arrow(230, 76, 250, 76) +
    beaker(258, 40, 52, 70, 46, "#e3f1fb", 0.8) +
    t(36, 124, "sugar:", "đường:", { size: 9 }) + t(36, 135, "the solute", "chất tan", { size: 9, bold: 1 }) +
    t(108, 124, "water:", "nước:", { size: 9 }) + t(108, 135, "the solvent", "dung môi", { size: 9, bold: 1 }) +
    t(196, 124, "the sugar starts", "đường bắt đầu", { size: 9 }) + t(196, 135, "to dissolve", "hòa tan", { size: 9 }) +
    t(284, 124, "all dissolved:", "tan hết:", { size: 9 }) + t(284, 135, "a colourless solution", "dung dịch không màu", { size: 9, bold: 1 }));

  var figParticles = (function () {
    var s = "", boxes = [
      { x: 10, odd: ["6,2", "6,3", "6,4", "6,5", "7,2", "7,3", "7,4", "7,5"], l1: ["a sugar crystal:", "một tinh thể đường:"], l2: ["tightly packed groups", "các nhóm hạt xếp khít"] },
      { x: 130, odd: ["7,3", "7,4", "7,5", "6,3", "6,4", "2,5", "4,2", "5,6"], l1: ["water particles bump", "hạt nước va vào"], l2: ["into it and separate it", "và tách các hạt đường"] },
      { x: 250, odd: ["0,5", "1,1", "2,6", "2,3", "3,5", "5,2", "5,6", "6,4"], l1: ["sugar particles spread", "hạt đường phân tán"], l2: ["out: too small to see", "đều: quá nhỏ để thấy"] }
    ];
    boxes.forEach(function (b, i) {
      s += R(b.x, 8, 100, 100, "#ffffff", 0.9) + particles(b.x + 2, 10, 8, 8, 12, 4.8, b.odd);
      s += t(b.x + 50, 120, b.l1[0], b.l1[1], { size: 8.5 }) + t(b.x + 50, 131, b.l2[0], b.l2[1], { size: 8.5 });
      if (i < 2) s += arrow(b.x + 102, 58, b.x + 118, 58, "currentColor", 1.3);
    });
    s += C(118, 146, 4, "#7fa8e8", 0.5, "#2f5fa8") + t(126, 149, "water particle", "hạt nước", { a: "start", size: 8.5 }) +
      C(212, 146, 4, SUGAR, 0.6, "#8a3b16") + t(220, 149, "sugar particle", "hạt đường", { a: "start", size: 8.5 });
    return svg("0 0 360 156", s);
  })();

  var figClear = (function () {
    var stripes = "";
    for (var k = 0; k < 9; k++) stripes += L(18 + k * 13, 112, 30 + k * 13, 60, 2.2, "#444", " opacity=\"0.8\"");
    var stripes2 = "";
    for (var k2 = 0; k2 < 9; k2++) stripes2 += L(170 + k2 * 13, 112, 182 + k2 * 13, 60, 2.2, "#444", " opacity=\"0.8\"");
    return svg("0 0 300 150",
      R(14, 58, 122, 56, "#fff8d6", 0.5) + stripes + R(166, 58, 122, 56, "#fff8d6", 0.5) + stripes2 +
      // conical flask of copper sulfate solution: the stripes show through
      P("M68 16 L82 16 L82 50 L112 118 Q113 122 108 122 L42 122 Q37 122 38 118 L68 50 Z", GLASS, 1.1, " fill-opacity=\"0.25\"") +
      P("M58.5 72 L91.5 72 L111 117 Q112 121 108 121 L42 121 Q38 121 39 117 Z", BLUE, 0, " fill-opacity=\"0.5\" stroke=\"none\"") +
      L(58.5, 72, 91.5, 72, 0.8, "#1d5fa8") + L(66, 16, 84, 16, 1.4) +
      // glass of milk: nothing shows through
      P("M200 30 L254 30 L249 122 L205 122 Z", "#ffffff", 1.1) + P("M201.3 52 L252.7 52 L248.9 120.5 L205.1 120.5 Z", "#fdfcf7", 0, " stroke=\"none\"") +
      L(201.3, 52, 252.7, 52, 0.7, "#c9c2a8") +
      t(75, 136, "copper sulfate solution:", "dung dịch copper sulfate:", { size: 9 }) + t(75, 147, "transparent, but blue", "trong suốt nhưng có màu xanh", { size: 9, bold: 1 }) +
      t(227, 136, "milk:", "sữa:", { size: 9 }) + t(227, 147, "opaque, not a solution", "đục, không phải dung dịch", { size: 9, bold: 1 }));
  })();

  var figBalance = svg("0 0 330 160",
    // beaker of water with a stirring rod
    beaker(40, 62, 72, 80, 48, WATER, 0.85) + L(64, 134, 120, 46, 2.2, "#8d969e") +
    // filter paper tipping salt into the beaker
    E(98, 38, 22, 9, "#fbfbfb", 0.8, " transform=\"rotate(-22 98 38)\"") +
    "<g fill=\"#ffffff\" stroke=\"#9a9a9a\" stroke-width=\"0.4\"><circle cx=\"90\" cy=\"44\" r=\"1.6\"/><circle cx=\"94\" cy=\"41\" r=\"1.6\"/><circle cx=\"98\" cy=\"43\" r=\"1.6\"/><circle cx=\"93\" cy=\"46\" r=\"1.5\"/><circle cx=\"87\" cy=\"48\" r=\"1.4\"/><circle cx=\"85\" cy=\"54\" r=\"1.2\"/><circle cx=\"83\" cy=\"60\" r=\"1.2\"/><circle cx=\"86\" cy=\"66\" r=\"1.1\"/></g>" +
    // top pan balance
    R(205, 112, 112, 28, "#e3e6ea", 0.9, " rx=\"3\"") + R(220, 118, 46, 13, "#d4ecd2", 0.6) +
    t(243, 128, "00.00 g", "00.00 g", { size: 8.5 }) + R(256, 100, 8, 12, "#b5bcc3", 0.6) + E(260, 99, 42, 5, "#cfd4d9", 0.8) +
    lab(260, 94, 260, 76, "top pan balance", "cân điện tử", "above", 9) +
    lab(112, 31, 140, 20, "filter paper", "giấy lọc", "start", 9) +
    lab(97, 44, 140, 40, "salt (the solute)", "muối (chất tan)", "start", 9) +
    lab(105, 66, 140, 62, "stirring rod", "đũa khuấy", "start", 9) +
    t(20, 156, "beaker with at least 100 cm³ of water (the solvent)", "cốc có mỏ chứa ít nhất 100 cm³ nước (dung môi)", { size: 9, a: "start" }));

  // ---------- 2.2 Solutions and solubility ----------
  var figConc = (function () {
    var big = function (pts) { return pts.map(function (p) { return C(p[0], p[1], 7.5, GREEN, 0.7, "#1e5a27"); }).join(""); };
    function jar(x) {
      return particles(x + 2, 24, 9, 9, 10.6, 4.2, []) + "<path d=\"M" + x + " 18 L" + x + " 118 Q" + x + " 122 " + (x + 4) + " 122 L" + (x + 96) + " 122 Q" + (x + 100) + " 122 " + (x + 100) + " 118 L" + (x + 100) + " 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/>";
    }
    return svg("0 0 300 160",
      jar(20) + big([[36, 40], [62, 34], [92, 48], [44, 72], [76, 70], [104, 84], [54, 102], [88, 108]]) +
      jar(180) + big([[246, 52], [206, 92]]) +
      lab(110, 48, 132, 40, "sugar", "đường", "start", 9) + lab(116, 66, 132, 62, "water", "nước", "start", 9) +
      t(70, 138, "concentrated:", "đậm đặc:", { size: 9, bold: 1 }) + t(70, 150, "a lot of sugar particles", "nhiều hạt đường", { size: 9 }) +
      t(230, 138, "dilute:", "loãng:", { size: 9, bold: 1 }) + t(230, 150, "fewer sugar particles", "ít hạt đường hơn", { size: 9 }));
  })();

  var figTubes = (function () {
    var s = "", dye = [10, 8, 6, 4, 2], names = ["A", "B", "C", "D", "E"];
    dye.forEach(function (d, i) {
      var x = 34 + i * 56, top = 24, k = 9;            // 9 px for each cm³
      var w = 10 - d;
      s += "<path d=\"M" + x + " " + (top + 90) + " L" + x + " " + (top + 90 - d * k) + " L" + (x + 22) + " " + (top + 90 - d * k) + " L" + (x + 22) + " " + (top + 90) + " Z\" fill=\"#c2185b\" fill-opacity=\"0.75\"/>";
      if (w) s += "<path d=\"M" + x + " " + (top + 90 - d * k) + " L" + x + " " + (top) + " L" + (x + 22) + " " + top + " L" + (x + 22) + " " + (top + 90 - d * k) + " Z\" fill=\"" + WATER + "\"/>";
      s += "<path d=\"M" + x + " " + (top - 6) + " L" + x + " " + (top + 90) + " Q" + x + " " + (top + 101) + " " + (x + 11) + " " + (top + 101) + " Q" + (x + 22) + " " + (top + 101) + " " + (x + 22) + " " + (top + 90) + " L" + (x + 22) + " " + (top - 6) + "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\"/>";
      s += "<path d=\"M" + x + " " + (top + 90) + " Q" + x + " " + (top + 100) + " " + (x + 11) + " " + (top + 100) + " Q" + (x + 22) + " " + (top + 100) + " " + (x + 22) + " " + (top + 90) + " Z\" fill=\"#c2185b\" fill-opacity=\"0.75\" stroke=\"none\"/>";
      s += t(x + 11, 14, names[i], names[i], { bold: 1, size: 11 });
      s += t(x + 11, 140, d + " + " + w, d + " + " + w, { size: 9 });
    });
    s += R(14, 148, 9, 7, "#c2185b", 0.4, " fill-opacity=\"0.75\"") + t(26, 154.5, "concentrated dye (cm³)", "phẩm màu đậm đặc (cm³)", { a: "start", size: 8.5 }) +
      R(160, 148, 9, 7, WATER, 0.4) + t(172, 154.5, "water (cm³) – total 10 cm³", "nước (cm³) – tổng 10 cm³", { a: "start", size: 8.5 });
    return svg("0 0 310 160", s);
  })();

  var figCurves = (function () {
    var X0 = 44, Y0 = 170, W = 250, H = 156, xs = [0, 10, 20, 30, 40, 50, 60, 70, 80];
    var px = function (T) { return r1(X0 + T / 80 * W); }, py = function (m) { return r1(Y0 - m / 170 * H); };
    var s = "";
    for (var g = 0; g <= 170; g += 10) s += L(X0, py(g), X0 + W, py(g), 0.4, "#9bb", g % 50 ? " opacity=\"0.35\"" : " opacity=\"0.7\"");
    for (var T = 0; T <= 80; T += 10) s += L(px(T), Y0, px(T), Y0 - H, 0.4, "#9bb", " opacity=\"0.5\"");
    s += L(X0, Y0, X0 + W, Y0, 1.1) + L(X0, Y0, X0, Y0 - H, 1.1);
    for (var T2 = 0; T2 <= 80; T2 += 20) s += t(px(T2), Y0 + 11, String(T2), String(T2), { size: 8 });
    for (var g2 = 0; g2 <= 150; g2 += 50) s += t(X0 - 4, py(g2) + 3, String(g2), String(g2), { size: 8, a: "end" });
    var sets = [
      { m: [14, 21, 32, 45, 63, 84, 108, 136, 168], c: "#d9483b", en: "potassium nitrate", vi: "kali nitrat (potassium nitrate)", at: [216, 112], a: "start" },
      { m: [73, 81, 88, 96, 105, 114, 124, 134, 148], c: "#2f9e44", en: "sodium nitrate", vi: "natri nitrat (sodium nitrate)", at: [100, 78] },
      { m: [13, 15, 17, 20, 30, 35, 40, 47, 56], c: "#1c7ed6", en: "copper sulfate", vi: "đồng sunfat (copper sulfate)", at: [246, 148], a: "start" }
    ];
    sets.forEach(function (d) {
      s += "<polyline points=\"" + d.m.map(function (m, i) { return px(xs[i]) + "," + py(m); }).join(" ") + "\" fill=\"none\" stroke=\"" + d.c + "\" stroke-width=\"1.6\"/>";
      d.m.forEach(function (m, i) { s += C(px(xs[i]), py(m), 1.6, d.c, 0); });
      s += t(d.at[0], d.at[1], d.en, d.vi, { size: 8.5, fill: d.c, bold: 1, a: d.a });
    });
    s += t(X0 + W / 2, 196, "Temperature in °C", "Nhiệt độ (°C)", { size: 9 }) +
      t(12, Y0 - H / 2, "Mass of salt dissolved in 100 g water in g", "Khối lượng muối tan trong 100 g nước (g)", { size: 8.5, rot: -90 });
    return svg("0 0 310 200", s);
  })();

  // ---------- 2.3 Planning a solubility investigation ----------
  var figVars = svg("0 0 342 150",
    // the same volume of water: measuring cylinder → beaker
    R(14, 22, 14, 82, GLASS, 0.9) + R(14.8, 52, 12.4, 51.2, WATER, 0, " stroke=\"none\"") + L(10, 22, 32, 22, 1.2) +
    "<g stroke=\"currentColor\" stroke-width=\"0.5\">" + [32, 42, 52, 62, 72, 82, 92].map(function (y) { return "<line x1=\"14\" y1=\"" + y + "\" x2=\"19\" y2=\"" + y + "\"/>"; }).join("") + "</g>" +
    "<path d=\"M30 30 Q52 12 66 50\" fill=\"none\" stroke=\"" + BLUE + "\" stroke-width=\"1.4\"/><polygon points=\"66,56 62.5,48.5 69.5,49.5\" fill=\"" + BLUE + "\"/>" +
    beaker(52, 62, 42, 42, 20, WATER, 0.8) + t(73, 98, "50 cm³", "50 cm³", { size: 8 }) +
    t(55, 124, "the same volume", "cùng một thể tích", { size: 9 }) + t(55, 135, "of water each time", "nước ở mỗi lần thử", { size: 9 }) +
    // the temperature is changed: two beakers, two thermometers
    beaker(124, 62, 38, 42, 20, WATER, 0.8) + thermo(140, 98, 72, 86) + beaker(172, 62, 38, 42, 20, WATER, 0.8) + thermo(188, 98, 72, 44) +
    t(166, 124, "the water temperature", "nhiệt độ của nước", { size: 9 }) + t(166, 135, "is changed", "được thay đổi", { size: 9 }) +
    // the number of spatulas is counted
    beaker(260, 62, 44, 42, 20, WATER, 0.8) + thermo(290, 98, 72, 70) +
    "<g transform=\"rotate(24 262 40)\">" + R(222, 38, 40, 3, "#9aa3ab", 0.5, " rx=\"1.2\"") + E(266, 39.5, 7, 3.2, "#c5ccd2", 0.6) + "</g>" +
    "<g fill=\"#ffffff\" stroke=\"#999\" stroke-width=\"0.4\"><circle cx=\"263\" cy=\"42\" r=\"1.4\"/><circle cx=\"266\" cy=\"43\" r=\"1.4\"/><circle cx=\"269\" cy=\"44\" r=\"1.4\"/><circle cx=\"266\" cy=\"52\" r=\"1.1\"/><circle cx=\"268\" cy=\"58\" r=\"1.1\"/></g>" +
    lab(244, 33, 236, 20, "spatula", "thìa (spatula)", "above", 8.5) + lab(269, 44, 300, 28, "salt", "muối", "start", 8.5) +
    t(282, 124, "count the spatulas", "đếm số thìa muối", { size: 9 }) + t(282, 135, "of salt that dissolve", "hòa tan được", { size: 9 }));

  var figAxes = svg("0 0 240 150",
    arrow(46, 120, 226, 120, "currentColor", 1.3) + arrow(46, 120, 46, 12, "currentColor", 1.3) +
    t(136, 136, "independent variable", "biến độc lập", { size: 9.5, bold: 1, fill: "#c2410c" }) + t(136, 147, "(the one you change) – horizontal axis", "(biến em thay đổi) – trục ngang", { size: 8.5 }) +
    t(22, 66, "dependent variable", "biến phụ thuộc", { size: 9.5, bold: 1, fill: "#1971c2", rot: -90 }) + t(34, 66, "(the one you measure)", "(biến em đo)", { size: 8.5, rot: -90 }) +
    "<g fill=\"#868e96\"><circle cx=\"80\" cy=\"104\" r=\"2.2\"/><circle cx=\"112\" cy=\"92\" r=\"2.2\"/><circle cx=\"144\" cy=\"76\" r=\"2.2\"/><circle cx=\"176\" cy=\"58\" r=\"2.2\"/><circle cx=\"208\" cy=\"36\" r=\"2.2\"/></g>");

  // ---------- 2.4 Paper chromatography ----------
  var figChrom = svg("0 0 384 172",
    beaker(100, 50, 100, 100, 24, WATER, 0.85) + L(84, 46, 214, 46, 3, "#9aa3ab") +
    R(138, 40, 24, 8, "#ffffff", 0.7) + R(138, 48, 24, 99, "#ffffff", 0.7) + R(138.4, 112, 23.2, 34.6, WATER, 0, " stroke=\"none\" fill-opacity=\"0.9\"") +
    L(138, 118, 162, 118, 0.8, "#666") + C(150, 118, 2.6, "#222", 0) +
    arrow(172, 132, 172, 96, BLUE, 1.2) + t(178, 112, "water moves up", "nước thấm lên", { a: "start", size: 8.5, fill: BLUE }) +
    lab(138, 118, 92, 112, "pencil line", "vạch bút chì", "end", 9) +
    lab(149, 117, 92, 96, "small ink spot", "chấm mực nhỏ", "end", 9) +
    lab(116, 140, 92, 140, "water (the solvent)", "nước (dung môi)", "end", 9) +
    lab(206, 46, 222, 30, "glass rod", "đũa thủy tinh", "start", 9) +
    lab(162, 70, 222, 64, "chromatography paper", "giấy sắc ký", "start", 9) +
    // the dried chromatogram
    R(330, 30, 24, 118, "#ffffff", 0.7) + L(330, 136, 354, 136, 0.8, "#666") +
    E(342, 120, 4, 5, "#7048e8", 0, " fill-opacity=\"0.75\"") + E(342, 98, 5, 7, "#1c7ed6", 0, " fill-opacity=\"0.7\"") +
    E(342, 74, 5, 6, "#e64980", 0, " fill-opacity=\"0.7\"") + E(342, 52, 5, 6, "#fab005", 0, " fill-opacity=\"0.8\"") +
    t(342, 162, "chromatogram", "sắc ký đồ", { size: 9, bold: 1 }));

  var figDyes = svg("0 0 230 150",
    R(10, 8, 210, 132, "#ffffff", 0.9) + L(18, 116, 212, 116, 0.6, "#888") +
    E(60, 36, 6, 8, "#4c6ef5", 0, " fill-opacity=\"0.85\"") +
    E(115, 36, 6, 8, "#4c6ef5", 0, " fill-opacity=\"0.85\"") + E(115, 84, 5.5, 7, "#fcc419", 0) + E(115, 100, 5.5, 7, "#e8590c", 0, " fill-opacity=\"0.85\"") +
    E(170, 82, 5.5, 7, "#fcc419", 0) +
    t(60, 130, "blue", "xanh lam", { size: 9 }) + t(115, 130, "brown", "nâu", { size: 9 }) + t(170, 130, "yellow", "vàng", { size: 9 }));

  var figLeaf = svg("0 0 358 160",
    // mortar and pestle with crushed spinach in ethanol
    P("M14 66 Q16 112 58 114 Q100 112 102 66 Z", "#f1f3f5", 1) + E(58, 66, 44, 8, "#e9ecef", 0.9) +
    E(58, 68, 34, 5, "#5c9e3a", 0, " fill-opacity=\"0.85\"") +
    "<g transform=\"rotate(-38 70 40)\">" + R(64, 6, 12, 58, "#f8f9fa", 0.9, " rx=\"6\"") + "</g>" +
    lab(84, 28, 104, 18, "pestle", "chày", "start", 9) + lab(100, 84, 118, 92, "mortar", "cối", "start", 9) +
    t(58, 132, "spinach + ethanol,", "rau bina + ethanol,", { size: 9 }) + t(58, 143, "crushed together", "nghiền cùng nhau", { size: 9 }) +
    arrow(132, 66, 156, 66) +
    // the paper hanging in ethanol
    beaker(178, 46, 84, 100, 22, "#f3f0ff", 0.9) + L(164, 42, 276, 42, 3, "#9aa3ab") +
    R(208, 36, 24, 8, "#ffffff", 0.7) + R(208, 44, 24, 99, "#ffffff", 0.7) +
    R(208.4, 74, 23.2, 68.6, "#e5dbff", 0, " stroke=\"none\" fill-opacity=\"0.8\"") +
    L(208, 74, 232, 74, 1, "#7048e8", " stroke-dasharray=\"3 2\"") +
    L(208, 120, 232, 120, 0.8, "#666") + "<path d=\"M217 117 L223 123 M223 117 L217 123\" stroke=\"#2b8a3e\" stroke-width=\"1.6\"/>" +
    lab(232, 74, 268, 66, "solvent front", "tuyến dung môi", "start", 9) +
    lab(232, 120, 268, 112, "pencil line and ×", "vạch chì và dấu ×", "start", 9) +
    lab(250, 136, 268, 134, "ethanol", "ethanol", "start", 9));

  // ---------- the page ----------
  var S = {};
  // ======================= 2.1 Dissolving =======================
  S["2.1"] = {
    defs: {
      "dissolving": { en: "the mixing of a substance into a liquid so well that its particles spread out and it can no longer be seen", vi: "chất trộn vào chất lỏng đến mức các hạt của nó phân tán đều và không còn nhìn thấy được nữa" },
      "solution": { en: "the transparent mixture made when a solute dissolves in a solvent", vi: "hỗn hợp trong suốt tạo thành khi chất tan hòa tan trong dung môi" },
      "solute": { en: "the substance that dissolves, e.g. the sugar in sugar water", vi: "chất bị hòa tan, ví dụ đường trong nước đường" },
      "solvent": { en: "the substance the solute dissolves into, e.g. the water in sugar water", vi: "chất mà chất tan hòa tan vào, ví dụ nước trong nước đường" },
      "transparent": { en: "you can see through it; it may still be coloured", vi: "nhìn xuyên qua được; vẫn có thể có màu" },
      "opaque": { en: "you cannot see through it", vi: "không nhìn xuyên qua được" },
      "conserved": { en: "kept the same: none of it is lost or gained", vi: "được giữ nguyên: không mất đi cũng không thêm vào" }
    },
    blocks: [
      { h: { en: "What is a solution?", vi: "Dung dịch là gì?" } },
      { key: { en: "Sugar in water is **dissolving**: it makes a **solution**, a mixture of ==sugar and water==.",
               vi: "Đường trong nước đang **hòa tan (dissolving)**: nó tạo ra một **dung dịch (solution)**, hỗn hợp của ==đường và nước==." }, ideas: [0] },
      { pts: [
        { en: "In this topic: use the words about dissolving correctly, find out how solutions behave, and practise measuring mass and volume.", vi: "Bài này: dùng đúng các từ về sự hòa tan, tìm hiểu tính chất của dung dịch và tập đo khối lượng, thể tích." },
        { en: "Getting started: with a partner, say how an element, a compound and a mixture differ, and draw the particles in a liquid.", vi: "Khởi động: cùng bạn nói nguyên tố, hợp chất và hỗn hợp khác nhau thế nào, rồi vẽ các hạt trong chất lỏng." },
        { en: "Drop a lump of sugar into water: little by little it seems to vanish. What is left is a colourless solution.", vi: "Thả một viên đường vào nước: đường như biến mất dần. Còn lại là một dung dịch không màu." }
      ], ideas: [0] },
      { pts: [
        { en: "The substance that dissolves is the **solute**: here, the sugar.", vi: "Chất bị hòa tan là **chất tan (solute)**: ở đây là đường." },
        { en: "The substance it dissolves into is the **solvent**: here, the water.", vi: "Chất mà nó tan vào là **dung môi (solvent)**: ở đây là nước." },
        { en: "Order: sugar cube into the water → it starts to dissolve → when it has all dissolved, the mixture is the colourless solution.", vi: "Thứ tự: thả viên đường vào nước → đường bắt đầu tan → khi tan hết, hỗn hợp là dung dịch không màu." }
      ], ideas: [1] },
      { fig: { svg: figSugar, wide: true, caption: { en: "Sugar (the solute) dissolves in water (the solvent) and makes a colourless solution", vi: "Đường (chất tan) hòa tan trong nước (dung môi) tạo thành dung dịch không màu" } } },
      { pts: [
        { en: "A solution is a mixture: this colourless solution is a mixture of sugar and water.", vi: "Dung dịch là một hỗn hợp: dung dịch không màu này là hỗn hợp của đường và nước." },
        { en: "The sugar only ==seems to disappear==. It is still there: its particles have just spread out among the water particles.", vi: "Đường chỉ ==dường như biến mất==. Nó vẫn còn đó: các hạt của nó chỉ phân tán giữa các hạt nước." }
      ], ideas: [2] },
      { h: { en: "Dissolving in particle theory", vi: "Sự hòa tan theo thuyết hạt" } },
      { key: { en: "Moving water particles knock the sugar particles apart until they are ==spread out and too small to see==.",
               vi: "Các hạt nước chuyển động tách rời các hạt đường cho đến khi chúng ==phân tán đều và quá nhỏ để nhìn thấy==." }, ideas: [3] },
      { pts: [
        { en: "You can see a sugar crystal because it is made of many groups of vibrating particles packed tightly together.", vi: "Em nhìn thấy tinh thể đường vì nó gồm rất nhiều nhóm hạt dao động xếp khít nhau." },
        { en: "Water particles vibrate and slide past each other; they bump into the vibrating sugar particles.", vi: "Các hạt nước dao động và trượt qua nhau; chúng va vào các hạt đường đang dao động." },
        { en: "This movement helps to pull the sugar particles apart, and they mix in among the water particles.", vi: "Chuyển động này giúp tách các hạt đường ra, và chúng trộn lẫn vào giữa các hạt nước." },
        { en: "In the end every sugar particle is separated: no groups are left, and single particles are too small to be seen.", vi: "Cuối cùng mọi hạt đường đều bị tách rời: không còn nhóm nào, và từng hạt riêng lẻ quá nhỏ để nhìn thấy." }
      ], ideas: [3] },
      { fig: { svg: figParticles, wide: true, caption: { en: "What happens to the sugar particles as the cube dissolves", vi: "Điều gì xảy ra với các hạt đường khi viên đường hòa tan" } } },
      { h: { en: "Transparent or opaque?", vi: "Trong suốt hay đục?" } },
      { key: { en: "Every solution is **transparent** – but ==transparent does not mean colourless==.",
               vi: "Mọi dung dịch đều **trong suốt (transparent)** – nhưng ==trong suốt không có nghĩa là không màu==." }, ideas: [4] },
      { pts: [
        { en: "Transparent means you can see through it.", vi: "Trong suốt nghĩa là nhìn xuyên qua được." },
        { en: "Dissolve a coloured salt such as copper sulfate and the solution is blue – yet you can still see through it, so it is transparent.", vi: "Hòa tan một muối có màu như copper sulfate thì dung dịch có màu xanh – nhưng vẫn nhìn xuyên qua được, nên nó trong suốt." }
      ], ideas: [4] },
      { pts: [
        { en: "You cannot see through milk: it is **opaque**.", vi: "Em không nhìn xuyên qua được sữa: sữa **đục (opaque)**." },
        { en: "Because milk is opaque, ==milk is not a solution==.", vi: "Vì sữa đục nên ==sữa không phải là dung dịch==." }
      ], ideas: [5] },
      { fig: { svg: figClear, caption: { en: "Stripes behind a copper sulfate solution show through; behind milk they do not", vi: "Các sọc phía sau dung dịch copper sulfate vẫn nhìn thấy; phía sau sữa thì không" } } },
      { h: { en: "Dissolving is not melting", vi: "Hòa tan không phải là nóng chảy" } },
      { key: { en: "Dissolving needs ==two substances==, a solute and a solvent; melting needs only one.",
               vi: "Hòa tan cần ==hai chất==, chất tan và dung môi; nóng chảy chỉ cần một chất." }, ideas: [6] },
      { pts: [
        { en: "Melting and dissolving are easy to mix up.", vi: "Nóng chảy và hòa tan rất dễ nhầm với nhau." },
        { en: "Dissolving: sugar (solute) in black tea (solvent); instant coffee (solute) in hot water (solvent); nail polish (solute) in nail polish remover (solvent).", vi: "Hòa tan: đường (chất tan) trong trà đen (dung môi); cà phê hòa tan (chất tan) trong nước nóng (dung môi); sơn móng (chất tan) trong nước rửa sơn móng (dung môi)." },
        { en: "Melting: butter in a hot frying pan; ice cream on a warm day; candle wax while the candle burns.", vi: "Nóng chảy: bơ trong chảo nóng; kem trong ngày ấm; sáp nến khi nến cháy." }
      ], ideas: [6] },
      { q: [
        { en: "In a solution of sugar and water, which substance is the solvent and which is the solute?", vi: "Trong dung dịch đường và nước, chất nào là dung môi, chất nào là chất tan?" },
        { en: "How is dissolving different from melting?", vi: "Hòa tan khác nóng chảy ở điểm nào?" }
      ] },
      { h: { en: "Think like a scientist: Dissolving and mass", vi: "Tư duy như nhà khoa học: Hòa tan và khối lượng" } },
      { key: { en: "Weigh the salt, weigh the beaker of water, then weigh the solution: compare the masses.",
               vi: "Cân muối, cân cốc nước, rồi cân dung dịch: so sánh các khối lượng." }, ideas: [7] },
      { pts: [
        { en: "You need: a top pan balance, filter paper, salt, a stirring rod and a beaker of water.", vi: "Cần: cân điện tử, giấy lọc, muối, đũa khuấy và một cốc nước." },
        { en: "1. Put the filter paper on the balance; measure and write down its mass.", vi: "1. Đặt giấy lọc lên cân; đo và ghi lại khối lượng của nó." },
        { en: "2. Add about 20–25 g of salt (the solute); find and record the mass of the salt. 3. Take the paper and salt off.", vi: "2. Cho khoảng 20–25 g muối (chất tan); tìm và ghi khối lượng muối. 3. Lấy giấy và muối ra khỏi cân." },
        { en: "4. Put a beaker with at least 100 cm³ of water (the solvent) on the balance; record the mass of water and beaker together.", vi: "4. Đặt cốc có ít nhất 100 cm³ nước (dung môi) lên cân; ghi khối lượng nước và cốc cùng nhau." },
        { en: "5. Tip in the salt and stir until it has all dissolved. Measure the mass of the beaker and salt solution.", vi: "5. Đổ muối vào và khuấy đến khi tan hết. Đo khối lượng cốc và dung dịch muối." }
      ], ideas: [7] },
      { fig: { svg: figBalance, caption: { en: "Dissolving and mass: the salt is tipped into the water, which is weighed on the balance", vi: "Hòa tan và khối lượng: đổ muối vào nước, cân bằng cân điện tử" } } },
      { q: [
        { en: "What mass of salt did you use?", vi: "Em đã dùng bao nhiêu gam muối?" },
        { en: "What was the mass of the water and beaker? And of the solution and beaker?", vi: "Khối lượng nước và cốc là bao nhiêu? Còn dung dịch và cốc?" },
        { en: "What do your results tell you about the salt solution?", vi: "Kết quả cho em biết gì về dung dịch muối?" }
      ] },
      { key: { en: "mass of solute + mass of solvent = mass of solution: the mass is **conserved**.",
               vi: "khối lượng chất tan + khối lượng dung môi = khối lượng dung dịch: khối lượng được **bảo toàn (conserved)**." }, ideas: [8] },
      { pts: [
        { en: "Dissolved salt has not gone: its particles are still in the water.", vi: "Muối đã tan không mất đi: các hạt của nó vẫn ở trong nước." },
        { en: "The mass of the solution is the total of the solute's mass and the solvent's mass. ==This is true for every solution.==", vi: "Khối lượng dung dịch bằng tổng khối lượng chất tan và dung môi. ==Điều này đúng với mọi dung dịch.==" },
        { en: "No mass is lost.", vi: "Không có khối lượng nào bị mất." }
      ], ideas: [8] },
      { q: [
        { en: "9 g of salt is dissolved in 50 g of water. What mass of salt solution is made? Show how you worked it out.", vi: "Hòa tan 9 g muối vào 50 g nước. Tạo được bao nhiêu gam dung dịch muối? Trình bày cách em tính." },
        { en: "A green powder is stirred into a beaker of water. The water looks cloudy and lumps of powder can still be seen. Is this a solution? Explain.", vi: "Khuấy một chất bột màu xanh lục vào cốc nước. Nước trông đục và vẫn thấy cục bột. Đây có phải dung dịch không? Giải thích." },
        { en: "What should you do to measure the volume of a liquid as accurately as you can?", vi: "Em nên làm gì để đo thể tích chất lỏng chính xác nhất có thể?" }
      ] }
    ]
  };

  // ======================= 2.2 Solutions and solubility =======================
  S["2.2"] = {
    defs: {
      "concentrated": { en: "a solution with a lot of solute particles dissolved in it", vi: "dung dịch có nhiều hạt chất tan hòa tan trong đó" },
      "dilute": { en: "a solution with only a few solute particles dissolved in it", vi: "dung dịch chỉ có ít hạt chất tan hòa tan trong đó" },
      "soluble": { en: "able to dissolve in a solvent such as water", vi: "có thể hòa tan trong một dung môi như nước" },
      "insoluble": { en: "not able to dissolve in a solvent such as water", vi: "không thể hòa tan trong một dung môi như nước" },
      "saturated": { en: "a solution in which no more solute will dissolve", vi: "dung dịch không thể hòa tan thêm chất tan được nữa" },
      "solubility": { en: "how much of a solute will dissolve in a known amount of solvent, e.g. grams per 100 g of water at 20 °C", vi: "lượng chất tan có thể hòa tan trong một lượng dung môi đã biết, ví dụ số gam trong 100 g nước ở 20 °C" }
    },
    blocks: [
      { h: { en: "Solutions", vi: "Dung dịch" } },
      { key: { en: "A **concentrated** solution has ==more solute particles== than a **dilute** one.",
               vi: "Dung dịch **đậm đặc (concentrated)** có ==nhiều hạt chất tan hơn== dung dịch **loãng (dilute)**." }, ideas: [0] },
      { pts: [
        { en: "In this topic: make solutions of different concentrations, compare their solute particles, and investigate and compare solubility.", vi: "Bài này: pha dung dịch có nồng độ khác nhau, so sánh số hạt chất tan, tìm hiểu và so sánh độ tan." },
        { en: "Getting started: take one minute to think what solvent, solute and solution mean, one minute to discuss, then write and share them.", vi: "Khởi động: một phút nghĩ nghĩa của dung môi, chất tan, dung dịch, một phút thảo luận, rồi viết ra và chia sẻ." },
        { en: "A solution forms when a solute dissolves in a solvent.", vi: "Dung dịch hình thành khi chất tan hòa tan trong dung môi." },
        { en: "A concentrated sugar solution holds a lot of sugar particles; a dilute one holds fewer.", vi: "Dung dịch đường đậm đặc chứa nhiều hạt đường; dung dịch loãng chứa ít hơn." }
      ], ideas: [0] },
      { fig: { svg: figConc, caption: { en: "Concentrated and dilute sugar solutions", vi: "Dung dịch đường đậm đặc và loãng" } } },
      { h: { en: "Think like a scientist: Making different concentrations of a solution", vi: "Tư duy như nhà khoa học: Pha dung dịch có nồng độ khác nhau" } },
      { key: { en: "Add water to a concentrated food dye to make ==five solutions, A to E==.",
               vi: "Thêm nước vào phẩm màu đậm đặc để pha ==năm dung dịch, từ A đến E==." }, ideas: [1] },
      { pts: [
        { en: "You need: safety glasses, test tubes and a rack, a pipette, two 10 cm³ measuring cylinders, concentrated food dye solution, a beaker of water.", vi: "Cần: kính bảo hộ, ống nghiệm và giá, ống nhỏ giọt, hai ống đong 10 cm³, dung dịch phẩm màu đậm đặc, một cốc nước." },
        { en: "1. Measure 10 cm³ of the concentrated dye. Near the mark, use the pipette to add or take away the last drops. Put it in a tube: solution A.", vi: "1. Đong 10 cm³ phẩm màu đậm đặc. Gần tới vạch, dùng ống nhỏ giọt thêm hoặc bớt những giọt cuối. Cho vào ống nghiệm: dung dịch A." },
        { en: "2. Measure another 8 cm³ of the dye into a tube. 3. Add 2 cm³ of water to it: solution B.", vi: "2. Đong thêm 8 cm³ phẩm màu vào một ống nghiệm. 3. Thêm 2 cm³ nước vào: dung dịch B." }
      ], ideas: [1] },
      { pts: [
        { en: "4. Make C, D and E the same way: 6, 4 and 2 cm³ of dye with 4, 6 and 8 cm³ of water. Stand the tubes in order, A to E.", vi: "4. Pha C, D và E tương tự: 6, 4 và 2 cm³ phẩm màu với 4, 6 và 8 cm³ nước. Xếp các ống theo thứ tự từ A đến E." },
        { en: "Every solution has a total volume of ==10 cm³==; only the share of concentrated dye goes down.", vi: "Mọi dung dịch đều có tổng thể tích ==10 cm³==; chỉ phần phẩm màu đậm đặc giảm dần." },
        { en: "5. Look carefully at the five solutions you have made.", vi: "5. Quan sát kĩ năm dung dịch em vừa pha." }
      ], ideas: [2] },
      { fig: { svg: figTubes, caption: { en: "The volumes in solutions A–E (from the book's table)", vi: "Thể tích trong các dung dịch A–E (theo bảng trong sách)" } } },
      { q: [
        { en: "What do you notice about the solutions? How can you tell which one is the least concentrated?", vi: "Em nhận thấy gì về các dung dịch? Làm sao biết dung dịch nào loãng nhất?" },
        { en: "With salt or sugar solutions instead, could you pick out the most and least concentrated? Explain.", vi: "Nếu dùng dung dịch muối hoặc đường thì em có nhận ra dung dịch đậm nhất và loãng nhất không? Giải thích." },
        { en: "Why must the dye and the water be measured accurately?", vi: "Vì sao phải đong phẩm màu và nước thật chính xác?" },
        { en: "Would a measuring cylinder that holds up to 100 cm³ be accurate for these volumes?", vi: "Một ống đong đo được tới 100 cm³ có chính xác cho những thể tích này không?" },
        { en: "Compare the number of dye particles in the most concentrated and the most dilute solutions.", vi: "So sánh số hạt phẩm màu trong dung dịch đậm đặc nhất và loãng nhất." }
      ] },
      { h: { en: "Solubility", vi: "Độ tan" } },
      { key: { en: "A solid that dissolves in water is **soluble**; one that does not is **insoluble**.",
               vi: "Chất rắn tan được trong nước là chất **tan được (soluble)**; chất không tan là chất **không tan (insoluble)**." }, ideas: [3] },
      { pts: [
        { en: "Sodium chloride (common salt) and sugar are soluble in water.", vi: "Sodium chloride (muối ăn) và đường tan được trong nước." },
        { en: "Iron filings are insoluble in water.", vi: "Mạt sắt không tan trong nước." }
      ], ideas: [3] },
      { pts: [
        { en: "Keep adding a soluble solid to water and in the end ==no more will dissolve==.", vi: "Cứ thêm mãi chất rắn tan được vào nước thì cuối cùng ==không tan thêm được nữa==." },
        { en: "The solution is then **saturated**.", vi: "Khi đó dung dịch đã **bão hòa (saturated)**." }
      ], ideas: [4] },
      { pts: [
        { en: "Some soluble substances dissolve far more than others.", vi: "Có chất tan được nhiều hơn hẳn chất khác." },
        { en: "100 cm³ of water takes a lot of sodium chloride but only a tiny bit of lead chloride: sodium chloride has the greater **solubility**.", vi: "100 cm³ nước hòa tan được nhiều sodium chloride nhưng chỉ một chút lead chloride: sodium chloride có **độ tan (solubility)** lớn hơn." }
      ], ideas: [5] },
      { h: { en: "Think like a scientist: Solubility in water", vi: "Tư duy như nhà khoa học: Độ tan trong nước" } },
      { key: { en: "Count how many ==spatulas of each solute== dissolve in the same volume of water.",
               vi: "Đếm xem bao nhiêu ==thìa của mỗi chất tan== hòa tan được trong cùng một thể tích nước." }, ideas: [6] },
      { pts: [
        { en: "You need: test tubes and a rack, safety glasses, a measuring cylinder, a spatula, and solutes such as sodium chloride, potassium sulfate and sugar.", vi: "Cần: ống nghiệm và giá, kính bảo hộ, ống đong, thìa, và các chất tan như sodium chloride, potassium sulfate và đường." },
        { en: "Use water at room temperature. 1. Put a measured volume of water in several tubes – one tube for each solute.", vi: "Dùng nước ở nhiệt độ phòng. 1. Cho một thể tích nước đã đong vào nhiều ống nghiệm – mỗi chất tan một ống." },
        { en: "2. Add the first solute one spatula at a time, shaking or stirring after each, and count the spatulas until no more dissolves.", vi: "2. Thêm chất tan thứ nhất từng thìa một, lắc hoặc khuấy sau mỗi thìa, và đếm số thìa cho đến khi không tan thêm." },
        { en: "3. Do the same for the other solutes. 4. Record your results in a table.", vi: "3. Làm tương tự với các chất tan khác. 4. Ghi kết quả vào bảng." }
      ], ideas: [6] },
      { q: [
        { en: "Which of your solutes was the most soluble, and which the least?", vi: "Chất tan nào của em tan nhiều nhất, chất nào ít nhất?" },
        { en: "Counting spatulas measures the amount of solute. Suggest a better way to measure it, to make the results more accurate.", vi: "Đếm thìa là cách đo lượng chất tan. Hãy đề xuất cách đo tốt hơn để kết quả chính xác hơn." }
      ] },
      { h: { en: "Comparing solubility", vi: "So sánh độ tan" } },
      { key: { en: "To compare solubility, find how much solute dissolves in a ==known amount of solvent==.",
               vi: "Để so sánh độ tan, tìm lượng chất tan hòa tan được trong ==một lượng dung môi đã biết==." }, ideas: [7] },
      { pts: [
        { en: "The book's table: grams of each salt that dissolve in 100 g of water at 20 °C.", vi: "Bảng trong sách: số gam mỗi muối hòa tan được trong 100 g nước ở 20 °C." },
        { en: "sodium chloride 36 · copper sulfate 32 · calcium chloride 74 · potassium chlorate 7 · lead chloride 1", vi: "sodium chloride 36 · copper sulfate 32 · calcium chloride 74 · potassium chlorate 7 · lead chloride 1" }
      ], ideas: [7] },
      { q: [
        { en: "What is a saturated solution?", vi: "Dung dịch bão hòa là gì?" },
        { en: "How much copper sulfate dissolves in 100 g of water at 20 °C?", vi: "Bao nhiêu copper sulfate hòa tan được trong 100 g nước ở 20 °C?" },
        { en: "How much potassium chlorate dissolves in 200 g of water at 20 °C? How much sodium chloride in 50 g?", vi: "Bao nhiêu potassium chlorate tan trong 200 g nước ở 20 °C? Bao nhiêu sodium chloride tan trong 50 g nước?" },
        { en: "Draw a bar chart of the solubility of these salts in 100 g of water at 20 °C.", vi: "Vẽ biểu đồ cột độ tan của các muối này trong 100 g nước ở 20 °C." }
      ] },
      { h: { en: "Temperature and solubility", vi: "Nhiệt độ và độ tan" } },
      { key: { en: "For most solutes, ==the hotter the water, the greater the solubility==.",
               vi: "Với hầu hết chất tan, ==nước càng nóng thì độ tan càng lớn==." }, ideas: [8] },
      { pts: [
        { en: "Most solutes dissolve faster and more easily in hot water than in cold water.", vi: "Hầu hết chất tan hòa tan nhanh và dễ hơn trong nước nóng so với nước lạnh." },
        { en: "Particles with more energy vibrate and move more.", vi: "Các hạt có nhiều năng lượng hơn thì dao động và chuyển động nhiều hơn." },
        { en: "A bigger mass of solute dissolves in hot water than in the same volume of cold water.", vi: "Khối lượng chất tan hòa tan trong nước nóng lớn hơn trong cùng thể tích nước lạnh." },
        { en: "Sugar: 100 g of water dissolves 204 g at 20 °C, but 362 g at 80 °C.", vi: "Đường: 100 g nước hòa tan 204 g ở 20 °C, nhưng tới 362 g ở 80 °C." }
      ], ideas: [8] },
      { h: { en: "Worked example", vi: "Ví dụ mẫu" } },
      { key: { en: "The mass that dissolves goes up ==in proportion to the mass of water==: find it for 1 g, then multiply.",
               vi: "Khối lượng chất tan ==tỉ lệ với khối lượng nước==: tính cho 1 g nước rồi nhân lên." }, ideas: [9] },
      { pts: [
        { en: "204 g of sugar dissolves in 100 g of water at 20 °C.", vi: "204 g đường hòa tan trong 100 g nước ở 20 °C." },
        { en: "a) 200 g of water is twice 100 g, so twice the sugar dissolves: 204 × 2 = 408 g.", vi: "a) 200 g nước gấp đôi 100 g, nên lượng đường tan gấp đôi: 204 × 2 = 408 g." },
        { en: "b) In 1 g of water: 204 ÷ 100 = 2.04 g. In 50 g of water: 2.04 × 50 = 102 g.", vi: "b) Trong 1 g nước: 204 ÷ 100 = 2.04 g. Trong 50 g nước: 2.04 × 50 = 102 g." }
      ], ideas: [9] },
      { q: [
        { en: "How much sugar can dissolve in 250 g of water at 20 °C?", vi: "250 g nước ở 20 °C hòa tan được bao nhiêu đường?" },
        { en: "How much more sugar dissolves if the 250 g of water is at 80 °C?", vi: "Nếu 250 g nước ở 80 °C thì hòa tan được thêm bao nhiêu đường?" }
      ] },
      { h: { en: "Comparing the solubility of different salts", vi: "So sánh độ tan của các muối khác nhau" } },
      { key: { en: "A table and a graph show three salts' solubility from ==0 °C to 80 °C==.",
               vi: "Một bảng và một đồ thị cho thấy độ tan của ba muối từ ==0 °C đến 80 °C==." }, ideas: [10] },
      { pts: [
        { en: "Grams per 100 g of water at 0, 10, 20 … 80 °C. Potassium nitrate: 14, 21, 32, 45, 63, 84, 108, 136, 168.", vi: "Số gam trong 100 g nước ở 0, 10, 20 … 80 °C. Potassium nitrate: 14, 21, 32, 45, 63, 84, 108, 136, 168." },
        { en: "Sodium nitrate: 73, 81, 88, 96, 105, 114, 124, 134, 148.", vi: "Sodium nitrate: 73, 81, 88, 96, 105, 114, 124, 134, 148." },
        { en: "Copper sulfate: 13, 15, 17, 20, 30, 35, 40, 47, 56.", vi: "Copper sulfate: 13, 15, 17, 20, 30, 35, 40, 47, 56." },
        { en: "On the graph, temperature in °C runs along the bottom; the mass of salt dissolved in 100 g of water (g) goes up the side.", vi: "Trên đồ thị, nhiệt độ (°C) nằm ở trục ngang; khối lượng muối tan trong 100 g nước (g) nằm ở trục đứng." }
      ], ideas: [10] },
      { fig: { svg: figCurves, wide: true, caption: { en: "The solubility of three salts from 0 °C to 80 °C (the book's numbers)", vi: "Độ tan của ba muối từ 0 °C đến 80 °C (số liệu của sách)" } } },
      { q: [
        { en: "What general trend do all three salts show?", vi: "Cả ba muối có xu hướng chung nào?" },
        { en: "Read off the solubility of potassium nitrate at 45 °C.", vi: "Đọc độ tan của potassium nitrate ở 45 °C." },
        { en: "Which of the three salts is the most soluble at 10 °C? Which at 80 °C?", vi: "Muối nào trong ba muối tan nhiều nhất ở 10 °C? Ở 80 °C?" }
      ] },
      { h: { en: "Other solvents", vi: "Các dung môi khác" } },
      { key: { en: "Water is not the only solvent: something insoluble in water may ==dissolve in another solvent==.",
               vi: "Nước không phải dung môi duy nhất: chất không tan trong nước có thể ==tan trong dung môi khác==." }, ideas: [11] },
      { pts: [
        { en: "Some oil paints do not dissolve in water. Brushes are cleaned in a solvent the paint dissolves in, such as methanol (methylated spirits).", vi: "Một số loại sơn dầu không tan trong nước. Cọ được rửa trong dung môi hòa tan sơn, như methanol (cồn công nghiệp)." },
        { en: "Nail polish does not dissolve in water, but it dissolves in nail polish remover – usually the solvent propanone (acetone).", vi: "Sơn móng không tan trong nước nhưng tan trong nước rửa sơn móng – thường là dung môi propanone (acetone)." }
      ], ideas: [11] }
    ]
  };

  // ======================= 2.3 Planning a solubility investigation =======================
  S["2.3"] = {
    defs: {
      "variables": { en: "all the things that could change and affect the results of an investigation", vi: "tất cả những yếu tố có thể thay đổi và ảnh hưởng đến kết quả thí nghiệm" },
      "independent variable": { en: "the variable you change on purpose; it goes along the horizontal axis of a graph", vi: "biến em chủ động thay đổi; đặt ở trục ngang của đồ thị" },
      "dependent variable": { en: "the variable you measure; it goes up the vertical axis of a graph", vi: "biến em đo; đặt ở trục đứng của đồ thị" },
      "control variables": { en: "the variables you keep the same so that the test is fair", vi: "các biến em giữ nguyên để phép thử công bằng" },
      "range": { en: "from the lowest to the highest value you will use, e.g. 20 °C to 80 °C", vi: "từ giá trị nhỏ nhất đến lớn nhất em sẽ dùng, ví dụ 20 °C đến 80 °C" },
      "interval": { en: "the gap between one value you test and the next, e.g. every 10 °C", vi: "khoảng cách giữa giá trị này và giá trị tiếp theo em thử, ví dụ cứ 10 °C" }
    },
    blocks: [
      { h: { en: "Planning an investigation", vi: "Lập kế hoạch thí nghiệm" } },
      { key: { en: "Plan an investigation that thinks about ==all the variables==, then carry it out.",
               vi: "Lập kế hoạch thí nghiệm có tính đến ==mọi biến==, rồi tiến hành nó." }, ideas: [0] },
      { pts: [
        { en: "Getting started: with a partner, talk about how accurate results differ from reliable results, then share with the class.", vi: "Khởi động: cùng bạn bàn xem kết quả chính xác khác kết quả đáng tin cậy thế nào, rồi chia sẻ với lớp." }
      ], ideas: [0] },
      { h: { en: "Dissolving salt in water", vi: "Hòa tan muối trong nước" } },
      { key: { en: "Everything that could change the results is one of the **variables**.",
               vi: "Mọi thứ có thể làm thay đổi kết quả là một trong các **biến (variables)**." }, ideas: [1] },
      { pts: [
        { en: "Some students plan to find out how temperature changes the amount of salt that dissolves in water.", vi: "Vài bạn học sinh lên kế hoạch tìm hiểu nhiệt độ làm thay đổi lượng muối hòa tan trong nước thế nào." },
        { en: "Their ideas: salt dissolves faster in hot water; the volume of water matters; count the spatulas of salt; change only the water temperature.", vi: "Ý của các bạn: muối tan nhanh hơn trong nước nóng; thể tích nước có ảnh hưởng; đếm số thìa muối; chỉ thay đổi nhiệt độ nước." }
      ], ideas: [1] },
      { q: [
        { en: "Which variables have the students found?", vi: "Các bạn đã tìm ra những biến nào?" },
        { en: "If the volume of water is not kept the same, how could it change the results? Explain.", vi: "Nếu thể tích nước không giữ nguyên, kết quả có thể thay đổi thế nào? Giải thích." }
      ] },
      { pts: [
        { en: "The plan: count how many spatulas of salt (sodium chloride) dissolve in ==50 cm³ of water==, at temperatures from 20 °C to 80 °C.", vi: "Kế hoạch: đếm số thìa muối (sodium chloride) tan được trong ==50 cm³ nước==, ở các nhiệt độ từ 20 °C đến 80 °C." },
        { en: "They change the water temperature, and count the spatulas that dissolve – that number depends on the temperature.", vi: "Các bạn thay đổi nhiệt độ nước và đếm số thìa muối tan – con số này phụ thuộc vào nhiệt độ." },
        { en: "They keep the volume of water the same, so the test is fair.", vi: "Các bạn giữ nguyên thể tích nước để phép thử công bằng." }
      ], ideas: [2] },
      { fig: { svg: figVars, wide: true, caption: { en: "Three parts of the students' plan", vi: "Ba phần trong kế hoạch của các bạn" } } },
      { h: { en: "Three kinds of variable", vi: "Ba loại biến" } },
      { key: { en: "Change one, measure one, keep the rest the same.", vi: "Thay đổi một biến, đo một biến, giữ nguyên các biến còn lại." }, ideas: [3] },
      { pts: [
        { en: "The variable you change is the **independent variable**.", vi: "Biến em thay đổi là **biến độc lập (independent variable)**." },
        { en: "The variable you measure is the **dependent variable**.", vi: "Biến em đo là **biến phụ thuộc (dependent variable)**." },
        { en: "The variables you keep the same are the **control variables**.", vi: "Các biến em giữ nguyên là **biến kiểm soát (control variables)**." }
      ], ideas: [3] },
      { pts: [
        { en: "On a graph, the independent variable ==always goes along the horizontal axis==.", vi: "Trên đồ thị, biến độc lập ==luôn nằm trên trục ngang==." },
        { en: "The dependent variable ==always goes up the vertical axis==.", vi: "Biến phụ thuộc ==luôn nằm trên trục đứng==." }
      ], ideas: [4] },
      { fig: { svg: figAxes, caption: { en: "Which variable goes on which axis", vi: "Biến nào đặt trên trục nào" } } },
      { q: [
        { en: "In the students' investigation, which variable is the independent variable?", vi: "Trong thí nghiệm của các bạn, biến nào là biến độc lập?" },
        { en: "Which is a control variable? Should another variable be controlled too? (Hint: think about the spatula.)", vi: "Biến nào là biến kiểm soát? Có cần kiểm soát thêm biến nào không? (Gợi ý: nghĩ về cái thìa.)" },
        { en: "Which is the dependent variable?", vi: "Biến nào là biến phụ thuộc?" },
        { en: "What label would go on the vertical axis of a graph of their results?", vi: "Nhãn trên trục đứng của đồ thị kết quả sẽ là gì?" }
      ] },
      { h: { en: "Think like a scientist: Part 1 – planning", vi: "Tư duy như nhà khoa học: Phần 1 – lập kế hoạch" } },
      { key: { en: "Plan how water temperature affects ==how much sodium chloride dissolves==.",
               vi: "Lập kế hoạch tìm hiểu nhiệt độ nước ảnh hưởng thế nào đến ==lượng sodium chloride hòa tan==." }, ideas: [5] },
      { pts: [
        { en: "Work in a group of two or three. Think about the variables, the risks, the equipment and the method.", vi: "Làm theo nhóm hai hoặc ba bạn. Nghĩ về các biến, rủi ro, dụng cụ và phương pháp." },
        { en: "Decide what volume of water to use, how to heat the water and how to keep it at that temperature while you add salt.", vi: "Chọn thể tích nước, cách làm nóng nước và cách giữ nhiệt độ đó trong lúc thêm muối." },
        { en: "Choose the **range** of temperatures: the lowest and the highest you will use. Keep it practical.", vi: "Chọn **khoảng giá trị (range)** nhiệt độ: thấp nhất và cao nhất em sẽ dùng. Phải làm được trong thực tế." },
        { en: "Choose the **interval**: the gap between temperatures – every 10 °C, or every 5 °C?", vi: "Chọn **bước nhảy (interval)**: khoảng cách giữa các nhiệt độ – cứ 10 °C hay cứ 5 °C?" }
      ], ideas: [5] },
      { pts: [
        { en: "Plan how you will stay safe, list the equipment, and write the method step by step.", vi: "Lên kế hoạch giữ an toàn, liệt kê dụng cụ và viết phương pháp từng bước." },
        { en: "Prepare a results table: how many columns, which headings and units, how many readings, and will you repeat the tests?", vi: "Chuẩn bị bảng kết quả: bao nhiêu cột, tiêu đề và đơn vị nào, bao nhiêu lần đo, có lặp lại phép thử không?" },
        { en: "Talk your plan over with your teacher, change what is needed, and write the full plan ==before you start==.", vi: "Trao đổi kế hoạch với thầy cô, sửa những gì cần, và viết kế hoạch đầy đủ ==trước khi bắt đầu==." },
        { en: "Ask yourself: have you thought of everything? How could your planning be better?", vi: "Tự hỏi: em đã nghĩ đến mọi thứ chưa? Kế hoạch có thể tốt hơn thế nào?" }
      ], ideas: [6] },
      { h: { en: "Think like a scientist: Part 2 – carrying out the investigation", vi: "Tư duy như nhà khoa học: Phần 2 – tiến hành thí nghiệm" } },
      { key: { en: "Follow your plan, then ==plot a graph and explain== what you found.",
               vi: "Làm theo kế hoạch, rồi ==vẽ đồ thị và giải thích== điều em tìm ra." }, ideas: [7] },
      { pts: [
        { en: "Collect the equipment from your plan and follow your step-by-step method.", vi: "Lấy dụng cụ theo kế hoạch và làm theo phương pháp từng bước." },
        { en: "Afterwards: how accurate were your results, and how could you make them more accurate?", vi: "Sau đó: kết quả của em chính xác đến đâu, và làm sao để chính xác hơn?" }
      ], ideas: [7] },
      { q: [
        { en: "Plot a suitable graph of your results.", vi: "Vẽ một đồ thị phù hợp cho kết quả của em." },
        { en: "Explain what you have found out.", vi: "Giải thích điều em đã tìm ra." },
        { en: "Would you expect similar results with another salt, such as copper sulfate or lead chloride?", vi: "Em có nghĩ sẽ có kết quả tương tự với muối khác, như copper sulfate hay lead chloride không?" }
      ] }
    ]
  };

  // ======================= 2.4 Paper chromatography =======================
  S["2.4"] = {
    skip: [8],                 // Activity 2.4.1: make a card game of easily confused words (class activity)
    defs: {
      "paper chromatography": { en: "a way to separate the dissolved substances in a mixture: a solvent soaks up the paper and carries them different distances", vi: "cách tách các chất đã hòa tan trong hỗn hợp: dung môi thấm lên giấy và kéo chúng đi những quãng khác nhau" },
      "chromatogram": { en: "the pattern of separated spots left on the paper after chromatography", vi: "hình các vết màu đã tách ra còn lại trên giấy sau khi chạy sắc ký" },
      "permanent": { en: "ink that does not dissolve in water, so it does not wash off", vi: "mực không tan trong nước nên không bị rửa trôi" },
      "solvent front": { en: "the furthest point the solvent reaches as it moves up the chromatography paper", vi: "điểm xa nhất mà dung môi thấm tới trên giấy sắc ký" }
    },
    blocks: [
      { h: { en: "Colours in ink", vi: "Các màu trong mực" } },
      { key: { en: "Black ink is a ==mixture of coloured inks==; **paper chromatography** separates them.",
               vi: "Mực đen là ==hỗn hợp nhiều mực màu==; **sắc ký giấy (paper chromatography)** tách chúng ra." }, ideas: [0] },
      { pts: [
        { en: "In this topic: separate dissolved substances by paper chromatography, read chromatograms and use the scientific words exactly.", vi: "Bài này: tách các chất đã hòa tan bằng sắc ký giấy, đọc sắc ký đồ và dùng đúng từ khoa học." },
        { en: "Getting started: draw ways of separating mixtures that contain solutions, and check them with a partner.", vi: "Khởi động: vẽ các cách tách hỗn hợp có chứa dung dịch, rồi kiểm tra cùng bạn." },
        { en: "Black ink looks like one colour, but it is really a mix of several coloured inks.", vi: "Mực đen trông như một màu, nhưng thật ra là hỗn hợp của nhiều mực màu." },
        { en: "The technique uses special paper, a bit like filter paper.", vi: "Cách này dùng loại giấy đặc biệt, hơi giống giấy lọc." }
      ], ideas: [0] },
      { pts: [
        { en: "Put a tiny drop of black ink on the paper and dip the end in a beaker of water: the water soaks up into the paper.", vi: "Chấm một giọt mực đen nhỏ lên giấy và nhúng đầu giấy vào cốc nước: nước thấm dần lên giấy." },
        { en: "As the water climbs, the coloured inks in the black ink spread apart.", vi: "Khi nước thấm lên, các mực màu trong mực đen tách xa nhau ra." },
        { en: "The picture left on the paper is called a **chromatogram**.", vi: "Hình còn lại trên giấy gọi là **sắc ký đồ (chromatogram)**." }
      ], ideas: [1] },
      { fig: { svg: figChrom, wide: true, caption: { en: "Paper chromatography of ink, and a dried chromatogram", vi: "Sắc ký giấy với mực, và một sắc ký đồ đã khô" } } },
      { h: { en: "Why the colours separate", vi: "Vì sao các màu tách ra" } },
      { key: { en: "The inks have different solubilities: ==the more soluble the ink, the further it is carried==.",
               vi: "Các mực có độ tan khác nhau: ==mực càng dễ tan thì bị kéo đi càng xa==." }, ideas: [2] },
      { pts: [
        { en: "Water is the solvent: it dissolves the coloured inks and carries their particles along as it moves up.", vi: "Nước là dung môi: nó hòa tan các mực màu và mang các hạt mực đi theo khi thấm lên." },
        { en: "Each kind of ink particle travels a different distance before it is left behind on the paper, because their solubilities differ.", vi: "Mỗi loại hạt mực đi một quãng khác nhau trước khi bị bỏ lại trên giấy, vì độ tan của chúng khác nhau." },
        { en: "The book's photo shows the inks inside three pens: green, black and red.", vi: "Ảnh trong sách cho thấy các mực bên trong ba chiếc bút: xanh lá, đen và đỏ." }
      ], ideas: [2] },
      { pts: [
        { en: "The ink in **permanent** marker pens does not dissolve in water.", vi: "Mực của bút dạ **không tan trong nước (permanent)**." },
        { en: "To separate its colours you need ==a different solvent, such as alcohol==.", vi: "Muốn tách các màu của nó, em cần ==một dung môi khác, như cồn==." }
      ], ideas: [3] },
      { h: { en: "Think like a scientist: Separating the colours in ink", vi: "Tư duy như nhà khoa học: Tách các màu trong mực" } },
      { key: { en: "Pencil line, tiny ink spot, hang the strip in water – take it out ==before the water reaches the top==.",
               vi: "Vạch bút chì, chấm mực nhỏ, treo dải giấy vào nước – lấy ra ==trước khi nước lên tới đỉnh==." }, ideas: [4] },
      { pts: [
        { en: "You need: chromatography (or filter) paper, a beaker, water, a pencil and ruler, a glass rod or wooden spill, inks or pens, a pipette for liquid ink.", vi: "Cần: giấy sắc ký (hoặc giấy lọc), cốc có mỏ, nước, bút chì và thước, đũa thủy tinh hoặc que gỗ, mực hoặc bút, ống nhỏ giọt nếu dùng mực nước." },
        { en: "1. Draw a pencil line about 1 cm from one end of a paper strip. 2. Put a spot of ink on the line – as small as you can.", vi: "1. Kẻ một vạch bút chì cách một đầu dải giấy khoảng 1 cm. 2. Chấm một chấm mực trên vạch – càng nhỏ càng tốt." },
        { en: "3. Let the spot dry, then add a little more ink. 4. Pour water about 2 cm deep into a beaker.", vi: "3. Để chấm mực khô rồi chấm thêm một chút. 4. Rót nước vào cốc sâu khoảng 2 cm." },
        { en: "5. Hang the strip over a glass rod, pencil or spill so its end just dips in the water and the ink spot ==stays above the water==.", vi: "5. Treo dải giấy qua đũa thủy tinh, bút chì hoặc que để đầu giấy vừa chạm nước và chấm mực ==nằm trên mặt nước==." },
        { en: "6. Watch the water climb the strip. 7. Lift the strip out before the water reaches the top – gently, as wet paper tears.", vi: "6. Quan sát nước thấm lên dải giấy. 7. Nhấc dải giấy ra trước khi nước lên tới đỉnh – nhẹ tay vì giấy ướt dễ rách." },
        { en: "8. Let it dry and stick it in your book: this is your chromatogram. Try other inks, food dyes from sweets or fruit syrup, and permanent markers too.", vi: "8. Để khô rồi dán vào vở: đây là sắc ký đồ của em. Thử thêm các loại mực, phẩm màu từ kẹo hay siro trái cây, và cả bút dạ." }
      ], ideas: [4] },
      { q: [
        { en: "Why was the line on the paper drawn in pencil?", vi: "Vì sao vạch trên giấy được kẻ bằng bút chì?" },
        { en: "Why must the ink spot not go under the water?", vi: "Vì sao chấm mực không được ngập dưới nước?" },
        { en: "Why take the strip out before the water reaches the end?", vi: "Vì sao phải lấy dải giấy ra trước khi nước lên tới đầu kia?" },
        { en: "Describe your results.", vi: "Mô tả kết quả của em." }
      ] },
      { h: { en: "Comparing substances", vi: "So sánh các chất" } },
      { key: { en: "Put spots of several samples ==side by side on one big sheet== and run the solvent through them all at once.",
               vi: "Chấm nhiều mẫu ==cạnh nhau trên một tờ giấy lớn== và cho dung môi chạy qua tất cả cùng lúc." }, ideas: [5] },
      { pts: [
        { en: "The large sheet stands in a big chromatography tank.", vi: "Tờ giấy lớn được đặt trong một bể sắc ký lớn." },
        { en: "The book shows a chromatogram made like this of the colours in several felt-tip pens.", vi: "Sách cho xem một sắc ký đồ làm theo cách này, gồm màu của nhiều bút dạ màu." },
        { en: "Ask yourself: what was hard in this practical, how did you deal with it, and how could you do it better?", vi: "Tự hỏi: phần nào trong thực hành này khó, em xử lý thế nào, và có thể làm tốt hơn ra sao?" }
      ], ideas: [5] },
      { h: { en: "Checking food dyes", vi: "Kiểm tra phẩm màu thực phẩm" } },
      { key: { en: "Some food dyes are ==one pure substance==, others are mixtures – we must know which.",
               vi: "Có phẩm màu là ==một chất tinh khiết==, có loại là hỗn hợp – ta cần biết là loại nào." }, ideas: [6] },
      { pts: [
        { en: "Scientists use chromatography to study the dyes used in food.", vi: "Các nhà khoa học dùng sắc ký để nghiên cứu phẩm màu dùng trong thực phẩm." },
        { en: "We need to know exactly what goes into processed food, in case a substance is a health risk – toxic, or causing allergic reactions.", vi: "Ta cần biết chính xác những gì có trong thực phẩm chế biến, phòng khi có chất gây hại – độc, hoặc gây dị ứng." }
      ], ideas: [6] },
      { fig: { svg: figDyes, caption: { en: "The book's drawing of a chromatogram of three food dyes", vi: "Hình vẽ trong sách: sắc ký đồ của ba phẩm màu thực phẩm" } } },
      { q: [
        { en: "Which of the food dyes are pure substances? Which is not?", vi: "Phẩm màu nào là chất tinh khiết? Phẩm màu nào không?" },
        { en: "Which coloured substance in the food dyes is the most soluble? Which is the least soluble?", vi: "Chất màu nào trong các phẩm màu tan nhiều nhất? Chất nào tan ít nhất?" }
      ] },
      { pts: [
        { en: "Public health scientists also check that colourings in products such as hair dye or pen ink are not harmful.", vi: "Các nhà khoa học y tế công cộng cũng kiểm tra để chất màu trong sản phẩm như thuốc nhuộm tóc hay mực bút không gây hại." },
        { en: "They compare a chromatogram of the food, hair dye or ink with ==chromatograms of the permitted colourings==.", vi: "Họ so sánh sắc ký đồ của thực phẩm, thuốc nhuộm tóc hay mực với ==sắc ký đồ của các chất màu được phép==." },
        { en: "The book's example: a hair dye called 'Sunny Red' gives four spots, A, B, C and D.", vi: "Ví dụ trong sách: thuốc nhuộm tóc tên 'Sunny Red' cho bốn vết A, B, C và D." }
      ], ideas: [7] },
      { q: [
        { en: "Are any of the four substances in Sunny Red not permitted? If so, which?", vi: "Có chất nào trong bốn chất của Sunny Red không được phép không? Nếu có, là chất nào?" },
        { en: "The scientist runs the test again. Why?", vi: "Nhà khoa học làm lại phép thử. Vì sao?" },
        { en: "Which substance in Sunny Red is the most soluble? Give a reason.", vi: "Chất nào trong Sunny Red tan nhiều nhất? Nêu lí do." }
      ] },
      { h: { en: "Think like a scientist: Is the green colour in plant leaves pure?", vi: "Tư duy như nhà khoa học: Màu xanh của lá cây có tinh khiết không?" } },
      { key: { en: "Ethanol is the solvent; the highest point it reaches is the **solvent front**.",
               vi: "Ethanol là dung môi; điểm cao nhất nó thấm tới là **tuyến dung môi (solvent front)**." }, ideas: [9] },
      { pts: [
        { en: "You need: fresh leaves such as spinach, a pestle and mortar, ethanol, a pipette, chromatography paper, a beaker, a pencil, a glass rod or spill.", vi: "Cần: lá tươi như rau bina, chày và cối, ethanol, ống nhỏ giọt, giấy sắc ký, cốc có mỏ, bút chì, đũa thủy tinh hoặc que." },
        { en: "Safety: use ethanol only in a ==well-ventilated room with no heat sources nearby==.", vi: "An toàn: chỉ dùng ethanol trong ==phòng thoáng khí, không có nguồn nhiệt ở gần==." },
        { en: "1. Crush a handful of spinach with a few drops of ethanol; leave it about 10 minutes so the green pigment dissolves.", vi: "1. Nghiền một nắm rau bina với vài giọt ethanol; để khoảng 10 phút cho sắc tố xanh hòa tan." },
        { en: "2. Draw a pencil line and a cross about 1 cm from the end of the paper. 3. Pipette green liquid onto the cross; let it dry before adding more.", vi: "2. Kẻ vạch bút chì và dấu × cách đầu giấy khoảng 1 cm. 3. Nhỏ dịch xanh lên dấu ×; để khô rồi mới nhỏ thêm." },
        { en: "4. Hang the paper in a beaker of ethanol with the pencil line just above it. 5. Take it out before the ethanol reaches the top; let it dry.", vi: "4. Treo giấy trong cốc ethanol, vạch bút chì ngay trên mặt ethanol. 5. Lấy ra trước khi ethanol lên tới đỉnh; để khô." }
      ], ideas: [9] },
      { fig: { svg: figLeaf, wide: true, caption: { en: "Getting the green pigment from spinach and running it with ethanol", vi: "Lấy sắc tố xanh từ rau bina và chạy sắc ký bằng ethanol" } } },
      { q: [
        { en: "Why was ethanol used in this investigation instead of water?", vi: "Vì sao thí nghiệm này dùng ethanol mà không dùng nước?" },
        { en: "Is the green pigment in plants pure? What is your evidence?", vi: "Sắc tố xanh trong cây có tinh khiết không? Bằng chứng của em là gì?" }
      ] },
      { h: { en: "Project: The secret formula", vi: "Dự án: Công thức bí mật" } },
      { key: { en: "Use chromatography, like a detective, to find ==which pen wrote a fake note==.",
               vi: "Dùng sắc ký như một thám tử để tìm ==chiếc bút đã viết mẩu giấy giả==." }, ideas: [10] },
      { pts: [
        { en: "Professor Sneeze has made a medicine against coughs and colds. Some people want to steal the formula and sell it.", vi: "Giáo sư Sneeze đã chế ra thuốc chống ho và cảm lạnh. Có người muốn đánh cắp công thức để bán." },
        { en: "A note signed 'Professor Clean' invites him to her laboratory at 11.00 am – but she never sent it. Back in his lab, the formula is gone.", vi: "Một mẩu giấy kí tên 'Giáo sư Clean' mời ông tới phòng thí nghiệm của bà lúc 11.00 – nhưng bà không hề gửi. Về tới phòng, công thức đã mất." },
        { en: "The note's ink is given to you as a solution. Make chromatograms of it and of four suspects' pens: A (Dr Price), B (Dr May), C (Dr Burns), D (Prof. Green).", vi: "Mực của mẩu giấy được đưa cho em dưới dạng dung dịch. Chạy sắc ký đồ của nó và bút của bốn nghi phạm: A (TS Price), B (TS May), C (TS Burns), D (GS Green)." },
        { en: "Discuss: who wrote the note and why, how you made the chromatogram, your precautions, whether it is enough evidence, and what else you would look for.", vi: "Thảo luận: ai viết mẩu giấy và vì sao, em chạy sắc ký đồ thế nào, cần cẩn thận gì, đã đủ bằng chứng chưa, và cần tìm thêm gì." }
      ], ideas: [10] }
    ]
  };

  // 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
  S["2.1"].extend = [
    { src: 0, icon: "💧", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "Is the saline water from a pharmacy a solution?", vi: "Nước muối sinh lý ở hiệu thuốc có phải dung dịch không?" },
      a: { en: "Yes – it is salt dissolved in water. It is clear and colourless, but it tastes salty: ==the salt is still there==.", vi: "Có – đó là muối hòa tan trong nước. Nó trong suốt, không màu nhưng nếm thấy mặn: ==muối vẫn còn trong đó==." } },
    { src: 1, icon: "🥛", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "Why are milk and soy milk cloudy?", vi: "Vì sao sữa và sữa đậu nành lại đục?" },
      a: { en: "They hold tiny drops or bits that do not dissolve and float in the water. These ==block and scatter the light==, so you cannot see through.", vi: "Chúng chứa những giọt hoặc hạt rất nhỏ không tan, lơ lửng trong nước. Chúng ==chặn và tán xạ ánh sáng== nên không nhìn xuyên qua được." } },
    { src: 2, icon: "🥤", tag: { en: "Chemistry", vi: "Hóa học" },
      q: { en: "Can a gas or a liquid be a solute?", vi: "Chất khí hay chất lỏng có thể là chất tan không?" },
      a: { en: "Yes. Fizzy water is carbon dioxide gas dissolved in water, and vinegar is acetic acid (a liquid) dissolved in water.", vi: "Có. Nước có ga là khí carbon dioxide hòa tan trong nước, còn giấm ăn là acetic acid (chất lỏng) hòa tan trong nước." } },
    { src: 3, icon: "📏", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "How do you read a measuring cylinder correctly?", vi: "Đọc ống đong thế nào cho đúng?" },
      a: { en: "Stand it on a flat bench and look ==level with the bottom of the curved surface== (the meniscus).", vi: "Đặt ống trên mặt bàn phẳng và nhìn ==ngang tầm đáy của mặt cong chất lỏng== (meniscus)." } }
  ];
  S["2.2"].extend = [
    { src: 0, icon: "🥄", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Does stirring let more salt dissolve?", vi: "Khuấy có làm muối tan được nhiều hơn không?" },
      a: { en: "No. Stirring or crushing only makes it dissolve faster. To dissolve more in a saturated solution, ==heat it or add more solvent==.", vi: "Không. Khuấy hay nghiền chỉ làm tan nhanh hơn. Muốn hòa tan thêm vào dung dịch bão hòa, ==đun nóng hoặc thêm dung môi==." } },
    { src: 1, icon: "🍬", tag: { en: "Everyday", vi: "Đời sống" },
      q: { en: "How is rock sugar made?", vi: "Đường phèn được làm thế nào?" },
      a: { en: "A hot saturated sugar solution is cooled. Less sugar can stay dissolved, so ==the extra comes out as crystals== – also a way to purify salt.", vi: "Làm nguội một dung dịch đường bão hòa nóng. Đường tan được ít đi nên ==phần dư tách ra thành tinh thể== – cũng là cách tinh chế muối." } },
    { src: 2, icon: "🐟", tag: { en: "Nature", vi: "Tự nhiên" },
      q: { en: "Why can fish struggle to breathe on hot afternoons?", vi: "Vì sao cá dễ ngạt vào trưa hè oi bức?" },
      a: { en: "Gases work the other way round: ==warmer water dissolves less oxygen==, so a pond holds less oxygen for the fish.", vi: "Chất khí thì ngược lại: ==nước càng ấm càng hòa tan ít oxygen==, nên ao có ít oxygen cho cá hơn." } },
    { src: 3, icon: "👕", tag: { en: "Everyday", vi: "Đời sống" },
      q: { en: "Why will an oil stain not wash out with water alone?", vi: "Vì sao vết dầu mỡ không giặt sạch bằng nước?" },
      a: { en: "Grease is insoluble in water, but it dissolves in soap or in solvents such as petrol, kerosene or alcohol.", vi: "Dầu mỡ không tan trong nước, nhưng tan trong xà phòng hoặc dung môi như xăng, dầu hỏa hay cồn." } }
  ];
  S["2.3"].extend = [
    { src: 0, icon: "🎯", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Accurate or reliable – what is the difference?", vi: "Chính xác và đáng tin cậy khác nhau thế nào?" },
      a: { en: "Accurate means close to the true value. Reliable means you get almost the same result each time. ==Repeat and take the mean== to make results more reliable.", vi: "Chính xác là gần giá trị thật. Đáng tin cậy là mỗi lần làm đều ra gần như nhau. ==Lặp lại và lấy trung bình== để kết quả đáng tin cậy hơn." } },
    { src: 1, icon: "🍼", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "How can you keep the water at one temperature?", vi: "Làm sao giữ nước ở một nhiệt độ?" },
      a: { en: "Stand the test tube in a pan of warm water – a water bath – just like warming a baby's bottle of milk.", vi: "Đặt ống nghiệm trong một nồi nước ấm – bể ổn nhiệt – giống như hâm bình sữa cho em bé." } },
    { src: 2, icon: "⚖️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why weigh the solute instead of counting spatulas?", vi: "Vì sao nên cân chất tan thay vì đếm thìa?" },
      a: { en: "Each spatula can be more full or less full. A balance in grams ==measures the amount more accurately==.", vi: "Mỗi thìa có thể đầy hoặc vơi khác nhau. Cân theo gam ==đo lượng chất chính xác hơn==." } }
  ];
  S["2.4"].extend = [
    { src: 0, icon: "🌶️", tag: { en: "Health", vi: "Sức khỏe" },
      q: { en: "Is chromatography used to check food in Viet Nam?", vi: "Ở Việt Nam có dùng sắc ký để kiểm tra thực phẩm không?" },
      a: { en: "Yes – it can find ==industrial dyes that are not allowed== in foods such as chilli powder, bamboo shoots or cheap sweets.", vi: "Có – nó giúp phát hiện ==phẩm màu công nghiệp không được phép== trong thực phẩm như ớt bột, măng hay kẹo trôi nổi." } },
    { src: 1, icon: "🍂", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Why do some leaves turn yellow and orange in autumn?", vi: "Vì sao mùa thu lá chuyển vàng, cam?" },
      a: { en: "Leaves hold several pigments: chlorophyll a and b (green) and carotenoids (yellow, orange). In autumn ==the chlorophyll breaks down==, so the other colours show.", vi: "Lá có nhiều sắc tố: diệp lục a, b (xanh lục) và carotenoid (vàng, cam). Mùa thu ==diệp lục bị phân hủy== nên các màu kia lộ ra." } },
    { src: 2, icon: "📐", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "How do scientists put a number on a spot?", vi: "Các nhà khoa học gắn con số cho một vết màu thế nào?" },
      a: { en: "Rf = distance moved by the spot ÷ distance moved by the solvent front. With the same paper and solvent, ==a substance always has the same Rf==.", vi: "Rf = quãng đường vết màu đi ÷ quãng đường tuyến dung môi đi. Cùng giấy và dung môi, ==một chất luôn có cùng Rf==." } }
  ];

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s8", unit: 2, sections: S });
})();

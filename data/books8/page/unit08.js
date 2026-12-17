// 📖 Book pages — Unit 8 Chemical reactions (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 263–292; diagrams drawn for this game after the book's particle models,
// apparatus drawings and tables (labels in English, Vietnamese in data-vi).
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: o.a = anchor (middle by default), o.w = bold, o.s = font size, o.c = colour, o.r = rotate (deg)
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + (o.c || "currentColor") + "\"" +
      (o.w ? " font-weight=\"bold\"" : "") + (o.s ? " font-size=\"" + o.s + "\"" : "") +
      (o.r ? " transform=\"rotate(" + o.r + " " + x + " " + y + ")\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" +
      t(tx, ty, en, vi, { a: anchor });
  }
  function line(x1, y1, x2, y2, col, w, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (col || "currentColor") + "\" stroke-width=\"" + (w || 1) + "\"" + (extra || "") + "/>";
  }
  function rect(x, y, w, h, fill, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + (fill || "none") + "\" " + INK + " stroke-width=\"0.8\"" + (extra || "") + "/>";
  }
  function path(d, fill, extra) { return "<path d=\"" + d + "\" fill=\"" + (fill || "none") + "\" " + INK + " stroke-width=\"0.8\"" + (extra || "") + "/>"; }
  function circ(cx, cy, r, fill, extra) { return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>"; }
  // an arrow with a filled head
  function arr(x1, y1, x2, y2, col, w) {
    col = col || "currentColor";
    var a = Math.atan2(y2 - y1, x2 - x1), L = 6, s = 0.45;
    var p1 = [x2 - L * Math.cos(a - s), y2 - L * Math.sin(a - s)], p2 = [x2 - L * Math.cos(a + s), y2 - L * Math.sin(a + s)];
    return line(x1, y1, x2 - 3 * Math.cos(a), y2 - 3 * Math.sin(a), col, w || 1.2) +
      "<polygon points=\"" + x2 + "," + y2 + " " + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " " + p2[0].toFixed(1) + "," + p2[1].toFixed(1) + "\" fill=\"" + col + "\"/>";
  }
  // atoms: colour by element; sym = show the chemical symbol inside (as on p. 266)
  var COL = { C: "#9aa0a6", O: "#e0533f", H: "#f4f4f4", Mg: "#4caf6a", K: "#9b6fc9", Cl: "#b9d340" };
  function atom(cx, cy, el, r, sym) {
    return circ(cx, cy, r, COL[el]) + (sym ? t(cx, cy + 3, el, el, { s: el.length > 1 ? 7.5 : 8.5, c: "#222" }) : "");
  }
  // a particle: atoms in a row, touching, centred on (cx, cy)
  function mol(cx, cy, els, r, sym) {
    var d = 1.75 * r, x0 = cx - d * (els.length - 1) / 2, s = "";
    els.forEach(function (e, i) { s += atom(x0 + i * d, cy, e, r, sym); });
    return s;
  }
  var RED = "#d9483b", BLUE = "#2f7fc1";
  // glass parts
  var GLASS = "#eaf4fb", WATER = "#bfe0f5";
  function tube(x, top, bot, w, fill) {   // an open test tube, round bottom
    var r = w / 2;
    return path("M" + x + " " + top + " V" + (bot - r) + " A" + r + " " + r + " 0 0 0 " + (x + w) + " " + (bot - r) + " V" + top, fill || "none");
  }
  function thermo(x1, y1, x2, y2) {     // a thermometer from top (x1,y1) to bulb (x2,y2)
    return line(x1, y1, x2, y2, "currentColor", 4.2, " stroke-linecap=\"round\"") + line(x1, y1, x2, y2, "#ffffff", 2.6, " stroke-linecap=\"round\"") +
      line(x1 + (x2 - x1) * 0.55, y1 + (y2 - y1) * 0.55, x2, y2, RED, 1.2) + circ(x2, y2, 2.6, RED);
  }
  function beaker(x, y, w, h, lvl, fill) { // open beaker with a spout; lvl = height of the liquid
    return (lvl ? "<rect x=\"" + (x + 0.5) + "\" y=\"" + (y + h - lvl) + "\" width=\"" + (w - 1) + "\" height=\"" + lvl + "\" fill=\"" + (fill || WATER) + "\"/>" : "") +
      path("M" + (x - 4) + " " + (y - 3) + " L" + x + " " + y + " V" + (y + h) + " H" + (x + w) + " V" + y);
  }

  // ---------- 8.1 Exothermic reactions ----------
  var figCarbon = svg("0 0 300 82",
    atom(60, 32, "C", 11) + t(100, 36, "+", "+", { s: 14 }) + mol(140, 32, ["O", "O"], 11) +
    arr(178, 32, 214, 32) + mol(255, 32, ["O", "C", "O"], 11) +
    t(60, 66, "carbon", "carbon") + t(100, 66, "+", "+") + t(140, 66, "oxygen", "oxygen") + t(196, 66, "→", "→") + t(255, 66, "carbon dioxide", "carbon dioxide"));

  var figTriangle = svg("0 0 210 175",
    "<polygon points=\"105,14 16,150 194,150\" fill=\"#fdf3c8\" stroke=\"none\"/>" +
    line(105, 14, 16, 150, BLUE, 14) + line(105, 14, 194, 150, "#e07b35", 14) + line(16, 150, 194, 150, "#8a5a35", 14) +
    "<text x=\"60.5\" y=\"85.5\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" transform=\"rotate(-57 60.5 82)\" data-vi=\"oxygen\">oxygen</text>" +
    "<text x=\"149.5\" y=\"85.5\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" transform=\"rotate(57 149.5 82)\" data-vi=\"nhiệt\">heat</text>" +
    t(105, 154, "fuel", "nhiên liệu", { c: "#ffffff", w: 1 }) +
    path("M105 132 C80 130 78 105 92 92 C92 102 98 104 100 100 C96 86 104 70 112 64 C110 78 122 84 126 98 C132 112 126 130 105 132 Z", "#f08a24", " stroke=\"none\"") +
    path("M105 130 C94 128 94 114 102 106 C104 114 110 112 110 108 C116 116 116 128 105 130 Z", "#ffd34d", " stroke=\"none\"") +
    t(105, 170, "burning needs all three", "sự cháy cần đủ cả ba", { s: 9 }));

  var figHydrogen = svg("0 0 300 100",
    mol(60, 26, ["H", "H"], 10) + mol(60, 56, ["H", "H"], 10) + t(100, 45, "+", "+", { s: 14 }) +
    mol(140, 41, ["O", "O"], 11) + arr(178, 41, 214, 41) +
    mol(255, 26, ["H", "O", "H"], 10) + mol(255, 56, ["H", "O", "H"], 10) +
    t(60, 88, "hydrogen", "hydrogen") + t(100, 88, "+", "+") + t(140, 88, "oxygen", "oxygen") + t(196, 88, "→", "→") + t(255, 88, "water", "nước"));

  var figRocket = svg("0 0 360 160",
    line(14, 34, 346, 30, "#777", 0.8) +
    rect(112, 34, 190, 7, "#c8964f") +
    path("M122 42 H292 Q304 42 304 54 V90 Q304 102 292 102 H130 Q122 102 118 92 L112 80 H98 V64 H112 L118 52 Q122 42 130 42 Z", GLASS) +
    rect(84, 62, 14, 20, "#d98b5a") +
    path("M160 41 C150 60 150 90 160 102 M220 41 C210 60 210 90 220 102 M270 41 C262 60 262 90 270 102", "none", " stroke-width=\"0.6\"") +
    path("M84 68 C60 72 50 90 30 108", "none", " stroke=\"" + RED + "\" stroke-width=\"1.4\"") +
    path("M84 76 C64 82 56 100 38 122", "none", " stroke-width=\"1.4\"") +
    path("M100 62 L106 46 M104 62 L114 44", "none", " stroke-width=\"0.8\"") +
    lab(108, 46, 110, 14, "bent paperclips", "kẹp giấy uốn cong", "above") +
    lab(205, 32, 205, 14, "string", "sợi dây", "above") +
    lab(86, 64, 56, 50, "stopper", "nút", "end") +
    lab(46, 104, 66, 134, "to spark generator", "nối máy tạo tia lửa", "start") +
    lab(190, 102, 190, 128, "plastic bottle", "chai nhựa", "below") +
    lab(286, 96, 306, 128, "mixture of", "hỗn hợp", "below") + t(306, 150, "hydrogen and air", "hydrogen và không khí"));

  var figMg = svg("0 0 320 100",
    atom(45, 42, "Mg", 12, 1) + atom(78, 42, "Mg", 12, 1) + t(108, 46, "+", "+", { s: 14 }) +
    mol(146, 42, ["O", "O"], 12, 1) + arr(186, 42, 220, 42) +
    mol(266, 26, ["Mg", "O"], 12, 1) + mol(266, 58, ["Mg", "O"], 12, 1) +
    t(62, 90, "magnesium", "magnesium") + t(108, 90, "+", "+") + t(146, 90, "oxygen", "oxygen") + t(203, 90, "→", "→") + t(266, 90, "magnesium oxide", "magnesium oxide"));

  var figK = svg("0 0 420 100",
    atom(34, 26, "K", 11, 1) + atom(34, 56, "K", 11, 1) + t(72, 45, "+", "+", { s: 14 }) +
    mol(118, 26, ["H", "O", "H"], 10, 1) + mol(118, 56, ["H", "O", "H"], 10, 1) + arr(160, 41, 196, 41) +
    mol(248, 26, ["K", "O", "H"], 10, 1) + mol(248, 56, ["K", "O", "H"], 10, 1) + t(312, 45, "+", "+", { s: 14 }) +
    mol(364, 41, ["H", "H"], 10, 1) +
    t(34, 88, "potassium", "potassium") + t(72, 88, "+", "+") + t(118, 88, "water", "nước") + t(178, 88, "→", "→") +
    t(248, 88, "potassium hydroxide", "potassium hydroxide") + t(312, 88, "+", "+") + t(364, 88, "hydrogen", "hydrogen"));

  var figMgHCl = svg("0 0 440 100",
    atom(36, 44, "Mg", 12, 1) + t(76, 48, "+", "+", { s: 14 }) +
    mol(126, 28, ["H", "Cl"], 11, 1) + mol(126, 60, ["H", "Cl"], 11, 1) + arr(176, 44, 208, 44) +
    mol(262, 44, ["Cl", "Mg", "Cl"], 11, 1) + t(326, 48, "+", "+", { s: 14 }) + mol(378, 44, ["H", "H"], 10, 1) +
    t(36, 90, "magnesium", "magnesium") + t(76, 90, "+", "+") + t(126, 90, "hydrochloric acid", "hydrochloric acid") + t(192, 90, "→", "→") +
    t(262, 90, "magnesium chloride", "magnesium chloride") + t(326, 90, "+", "+") + t(378, 90, "hydrogen", "hydrogen"));

  function resTable(x, name, nameVi, a, b) {
    var H = "#cfe6f2";
    return rect(x, 6, 160, 18, H) + t(x + 80, 19, name, nameVi, { w: 1, c: "#222" }) +
      rect(x, 24, 80, 26, H) + rect(x + 80, 24, 80, 26, H) +
      t(x + 40, 35, "Start temperature", "Nhiệt độ đầu", { s: 9, c: "#222" }) + t(x + 40, 46, "in °C", "tính bằng °C", { s: 9, c: "#222" }) +
      t(x + 120, 35, "End temperature", "Nhiệt độ cuối", { s: 9, c: "#222" }) + t(x + 120, 46, "in °C", "tính bằng °C", { s: 9, c: "#222" }) +
      rect(x, 50, 80, 18) + rect(x + 80, 50, 80, 18) + t(x + 40, 63, a, a) + t(x + 120, 63, b, b);
  }
  var figResults = svg("0 0 344 74", resTable(4, "Sofia's results", "Kết quả của Sofia", "18", "42") + resTable(180, "Marcus's results", "Kết quả của Marcus", "21", "45"));

  // ---------- 8.2 Endothermic reactions ----------
  function target(cx, cy, letter, hits) {
    var s = circ(cx, cy, 46, "#ffffff") + circ(cx, cy, 37, "#4a4f55") + circ(cx, cy, 28, "#3a8fd6") + circ(cx, cy, 19, "#e04a3a") + circ(cx, cy, 10, "#f3d23a") +
      t(cx - 48, cy - 42, letter, letter, { w: 1, a: "start", s: 11 });
    hits.forEach(function (h) { s += circ(cx + h[0], cy + h[1], 3.2, "#111111", " stroke=\"#ffffff\" stroke-width=\"1\""); });
    return s;
  }
  var figTargets = svg("0 0 330 112",
    target(58, 58, "A", [[26, -34], [-18, -6], [24, 28]]) + target(166, 58, "B", [[3, -3], [-4, 3], [5, 4]]) + target(274, 58, "C", [[-34, -26], [-29, -31], [-36, -20]]));

  var figTube = svg("0 0 320 200",
    "<rect x=\"141\" y=\"120\" width=\"28\" height=\"52\" fill=\"" + WATER + "\"/>" + "<path d=\"M141 172 A14 14 0 0 0 169 172 Z\" fill=\"" + WATER + "\"/>" +
    tube(140, 70, 186, 30) + thermo(162, 18, 152, 176) +
    path("M214 40 L174 98", "none", " stroke-width=\"2.4\"") + "<ellipse cx=\"171\" cy=\"101\" rx=\"8\" ry=\"4\" fill=\"#f1f1f1\" " + INK + " stroke-width=\"0.7\"/>" +
    lab(159, 40, 200, 22, "thermometer", "nhiệt kế", "start") + lab(200, 60, 222, 72, "spatula", "thìa xúc hóa chất", "start") +
    lab(166, 100, 132, 80, "sodium hydrogencarbonate", "sodium hydrogencarbonate", "end") +
    lab(144, 150, 112, 150, "citric acid", "citric acid", "end"));

  var figKCl = svg("0 0 240 190",
    beaker(120, 80, 80, 92, 40) + thermo(140, 30, 150, 166) + line(196, 26, 168, 168, "currentColor", 2) +
    path("M96 22 L148 70", "none", " stroke-width=\"2.4\"") + "<ellipse cx=\"150\" cy=\"72\" rx=\"7\" ry=\"3.5\" fill=\"#f1f1f1\" " + INK + " stroke-width=\"0.7\"/>" +
    lab(146, 72, 96, 72, "potassium chloride", "potassium chloride", "end") +
    lab(144, 110, 96, 106, "thermometer", "nhiệt kế", "end") +
    lab(177, 125, 96, 136, "glass rod", "đũa thủy tinh", "end") +
    lab(130, 158, 96, 162, "water", "nước", "end"));

  function iceCube() {
    var s = "";
    for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) s += circ(46 + c * 9, 34 + r * 9, 4.2, "#5b8fd9");
    return s;
  }
  var figIce = svg("0 0 300 110",
    iceCube() + arr(64, 6, 64, 24, RED) + arr(14, 22, 34, 34, RED) + arr(114, 22, 94, 34, RED) +
    t(70, 12, "energy taken in", "nhận năng lượng", { a: "start", s: 9 }) + t(64, 90, "ice", "nước đá") +
    arr(130, 52, 170, 52) +
    [[190, 70], [198, 63], [207, 70], [216, 64], [224, 71], [233, 64], [242, 70], [251, 63], [260, 70], [269, 66], [203, 78], [212, 77], [221, 78], [230, 76], [239, 78], [248, 77], [257, 78], [194, 79], [266, 78]]
      .map(function (p) { return circ(p[0], p[1], 4.2, "#5b8fd9"); }).join("") +
    t(230, 98, "water", "nước (lỏng)"));

  var figExoEndo = svg("-24 0 432 180",
    // exothermic: boiling water cooling, heat given out
    path("M56 66 C40 64 36 46 52 40 C50 24 70 18 80 28 C88 12 112 14 116 30 C132 26 142 44 130 54 C138 66 120 74 110 66", "#ffffff") +
    beaker(68, 90, 52, 58, 26) + thermo(98, 34, 92, 144) +
    arr(84, 86, 70, 56, RED) + arr(104, 86, 116, 56, RED) + arr(62, 112, 34, 100, RED) + arr(126, 112, 154, 100, RED) +
    arr(62, 138, 34, 144, RED) + arr(126, 138, 154, 144, RED) +
    lab(118, 100, 150, 82, "heat given out", "nhiệt tỏa ra", "start") + lab(76, 130, 40, 122, "boiling water", "nước sôi", "end") + t(37, 134, "cooling", "đang nguội", { a: "end" }) +
    t(94, 172, "Exothermic process", "Quá trình tỏa nhiệt", { w: 1 }) +
    // endothermic: ice melting, heat taken in
    beaker(262, 90, 52, 58, 30) + thermo(292, 30, 286, 144) +
    [[270, 126], [280, 134], [298, 124], [306, 136], [274, 140], [302, 142]].map(function (p) { return rect(p[0] - 4, p[1] - 4, 8, 8, "#ffffff"); }).join("") +
    arr(270, 54, 280, 84, RED) + arr(318, 54, 304, 84, RED) + arr(226, 98, 256, 108, RED) + arr(350, 98, 320, 108, RED) +
    arr(226, 136, 256, 134, RED) + arr(350, 136, 320, 134, RED) +
    lab(326, 76, 336, 66, "heat taken in", "nhiệt thu vào", "start") + lab(266, 120, 236, 116, "ice melting", "nước đá tan", "end") +
    t(288, 172, "Endothermic process", "Quá trình thu nhiệt", { w: 1 }));

  var figCup = svg("-40 0 290 170",
    path("M40 96 L52 160 H104 L116 96 Z", "#f6f6f2") + "<ellipse cx=\"78\" cy=\"96\" rx=\"38\" ry=\"7\" fill=\"#ffffff\" " + INK + " stroke-width=\"0.8\"/>" +
    thermo(96, 14, 82, 140) +
    lab(91, 50, 130, 50, "thermometer", "nhiệt kế", "start") + lab(110, 126, 130, 126, "polystyrene cup", "cốc xốp", "start") +
    t(133, 141, "containing liquid", "đựng chất lỏng", { a: "start" }));

  var figCan = svg("0 0 260 200",
    path("M96 30 Q96 18 108 18 H152 Q164 18 164 30 V168 Q164 182 150 182 H110 Q96 182 96 168 Z", "#c9cdd2") +
    path("M102 30 H158 V166 Q158 176 148 176 H112 Q102 176 102 166 Z", "#b8835a") +
    path("M114 158 C114 128 122 114 130 114 C138 114 146 128 146 158 Z", "#fbf3d0") +
    path("M102 158 H158 V166 Q158 176 148 176 H112 Q102 176 102 166 Z", "#bfe0f5") +
    path("M124 176 V168 Q130 162 136 168 V176", "#333333") +
    path("M114 158 L146 158", "none", " stroke-width=\"1.2\"") + rect(110, 12, 40, 6, "#c9cdd2") +
    lab(140, 15, 196, 8, "Ring pull", "Khoen kéo", "start") +
    lab(104, 50, 60, 50, "Coffee", "Cà phê", "end") +
    lab(161, 60, 196, 60, "Insulation", "Lớp cách nhiệt", "start") +
    lab(124, 140, 60, 126, "Calcium", "Calcium", "end") + t(57, 140, "oxide", "oxide", { a: "end" }) +
    lab(144, 158, 196, 140, "Foil", "Lá nhôm", "start") + t(199, 153, "separator", "ngăn cách", { a: "start" }) +
    lab(104, 168, 60, 168, "Water", "Nước", "end") +
    lab(130, 176, 130, 192, "Button", "Nút bấm", "start"));

  // ---------- 8.3 Reactions of metals with oxygen ----------
  var figBunsen = svg("-60 0 340 160",
    rect(50, 146, 120, 8, "#d8d1c4") + path("M86 146 Q86 138 110 138 Q134 138 134 146 Z", "#9aa3ab") + rect(104, 82, 12, 56, "#b7bec5") +
    path("M116 128 C140 128 150 132 176 132", "none", " stroke=\"#e0702f\" stroke-width=\"4\"") +
    path("M110 80 C100 66 104 50 110 38 C116 50 120 66 110 80 Z", "#7fb3e8", " stroke=\"none\"") +
    path("M110 78 C106 70 107 60 110 54 C113 60 114 70 110 78 Z", "#2f7fc1", " stroke=\"none\"") +
    path("M30 26 L104 46 M30 34 L104 50", "none", " stroke-width=\"1.4\"") + rect(104, 44, 10, 8, "#9aa0a6") +
    lab(60, 30, 60, 12, "tongs", "kẹp", "above") + lab(112, 46, 150, 30, "small piece of metal", "mẩu kim loại nhỏ", "start") +
    lab(116, 104, 150, 104, "Bunsen burner", "đèn Bunsen", "start") + lab(70, 150, 40, 136, "heatproof mat", "tấm lót chịu nhiệt", "end"));

  function nail(x, top, len, rusty) {
    var c = rusty ? "#b0532b" : "#6b7279";
    return line(x - 7, top, x + 7, top, c, 2.6) + line(x, top, x - 2, top + len, c, 2.2);
  }
  function rustTube(x, kind) {
    // kind 1: air; 2: water and air; 3: calcium chloride, stoppered; 4: boiled water + oil, stoppered
    var s = "", top = 26, bot = 150, w = 30;
    if (kind === 2) s += "<rect x=\"" + (x + 0.5) + "\" y=\"100\" width=\"" + (w - 1) + "\" height=\"" + (bot - 15 - 100) + "\" fill=\"" + WATER + "\"/><path d=\"M" + (x + 0.5) + " " + (bot - 15) + " A14.5 14.5 0 0 0 " + (x + w - 0.5) + " " + (bot - 15) + " Z\" fill=\"" + WATER + "\"/>";
    if (kind === 4) s += "<rect x=\"" + (x + 0.5) + "\" y=\"54\" width=\"" + (w - 1) + "\" height=\"" + (bot - 15 - 54) + "\" fill=\"" + WATER + "\"/><path d=\"M" + (x + 0.5) + " " + (bot - 15) + " A14.5 14.5 0 0 0 " + (x + w - 0.5) + " " + (bot - 15) + " Z\" fill=\"" + WATER + "\"/>" +
      "<rect x=\"" + (x + 0.5) + "\" y=\"46\" width=\"" + (w - 1) + "\" height=\"8\" fill=\"#f3dc7a\"/>";
    if (kind === 3) [[8, 142], [16, 143], [23, 141], [11, 134], [19, 134], [15, 127]].forEach(function (p) { s += circ(x + p[0], p[1], 4, "#ffffff"); });
    s += tube(x, top, bot, w) + nail(x + 15, kind === 3 ? 74 : 66, kind === 3 ? 48 : 72, false);
    if (kind >= 3) s += rect(x - 3, 14, w + 6, 16, "#e3a57a");
    return s;
  }
  var figRust = svg("0 0 360 196",
    rustTube(30, 1) + rustTube(110, 2) + rustTube(190, 3) + rustTube(270, 4) +
    t(45, 166, "tube 1", "ống 1") + t(125, 166, "tube 2", "ống 2") + t(205, 166, "tube 3", "ống 3") + t(285, 166, "tube 4", "ống 4") +
    lab(132, 120, 160, 120, "water", "nước", "start") +
    lab(214, 138, 236, 180, "calcium chloride", "calcium chloride", "start") +
    lab(296, 50, 322, 50, "oil", "dầu", "start") + lab(296, 100, 322, 100, "boiled", "nước", "start") + t(325, 113, "water", "đã đun sôi", { a: "start" }) +
    lab(210, 22, 236, 8, "stopper", "nút", "start"));

  var figRustTable = svg("0 0 360 104", (function () {
    var rows = [["Tube number", "Contains", "Result"], ["1", "moist air", "nail is rusted"], ["2", "water and air", "nail is very rusty"], ["3", "dry air", "no rust"], ["4", "boiled water covered with oil, no air", "small amount of rust"]];
    var vi = [["Số ống", "Chứa", "Kết quả"], ["1", "không khí ẩm", "đinh bị gỉ"], ["2", "nước và không khí", "đinh gỉ rất nhiều"], ["3", "không khí khô", "không gỉ"], ["4", "nước đã đun sôi phủ dầu, không có không khí", "gỉ một chút"]];
    var xs = [4, 74, 244, 356], s = "";
    rows.forEach(function (r, i) {
      var y = 4 + i * 19;
      for (var c = 0; c < 3; c++) {
        s += rect(xs[c], y, xs[c + 1] - xs[c], 19, i === 0 ? "#cfe6f2" : "none") +
          t(c === 0 ? (xs[0] + xs[1]) / 2 : xs[c] + 5, y + 13, r[c], vi[i][c], { a: c === 0 ? "middle" : "start", w: i === 0 ? 1 : 0, s: 9, c: i === 0 ? "#222" : 0 });
      }
    });
    return s;
  })());

  // ---------- 8.4 Reactions of metals with water ----------
  var figCalcium = svg("0 0 260 200",
    beaker(30, 64, 130, 126, 96) +
    "<rect x=\"86\" y=\"14\" width=\"18\" height=\"110\" fill=\"" + WATER + "\"/>" +
    path("M86 124 V18 A9 9 0 0 1 104 18 V124", "none") +
    path("M58 186 L90 144 V112 H100 V144 L132 186", GLASS) +
    rect(88, 180, 14, 6, "#d9d9d9") +
    [[95, 168], [95, 152], [95, 132], [96, 108], [94, 84], [95, 60], [96, 40]].map(function (p) { return circ(p[0], p[1], 2.4, "#ffffff"); }).join("") +
    lab(97, 40, 176, 40, "bubbles of gas", "bọt khí", "start") +
    lab(140, 120, 176, 120, "water", "nước", "start") +
    lab(102, 183, 176, 178, "metal (calcium)", "kim loại (calcium)", "start"));

  var figSteam = svg("0 0 360 120",
    path("M96 44 H300 A10 10 0 0 1 300 64 H96 Z", GLASS) + rect(80, 42, 16, 24, "#d98b5a") +
    line(40, 54, 80, 54, "currentColor", 3.2) + line(40, 54, 80, 54, "#ffffff", 1.6) +
    path("M38 54 C26 46 18 50 10 54 C18 58 26 62 38 54 Z", "#ffd34d", " stroke=\"#e0702f\"") +
    rect(184, 58, 18, 4, "#c0c4c8") +
    path("M282 50 C276 46 290 42 292 48 C300 46 302 56 296 58 C298 64 284 64 284 60 C276 62 276 52 282 50 Z", "#ffffff") +
    arr(193, 102, 193, 70, RED, 1.6) +
    line(24, 50, 30, 24, "currentColor", 0.7) + t(4, 20, "hydrogen gas burning", "khí hydrogen đang cháy", { a: "start" }) +
    lab(193, 58, 193, 22, "magnesium ribbon", "dải magnesium", "above") +
    lab(292, 46, 312, 22, "ceramic wool", "bông gốm (thấm nước)", "above") +
    t(193, 114, "heat", "đun nóng", { c: RED }));

  // ---------- 8.5 Reactions of metals with dilute acids ----------
  var figRack = svg("0 0 300 150", (function () {
    var s = rect(30, 40, 240, 8, "#e9d7a8") + rect(20, 128, 260, 10, "#e9d7a8") + rect(36, 48, 6, 80, "#e9d7a8") + rect(258, 48, 6, 80, "#e9d7a8");
    var n = [1, 4, 7, 16, 22];
    ["A", "B", "C", "D", "E"].forEach(function (L, i) {
      var x = 58 + i * 40;
      s += "<rect x=\"" + (x + 0.5) + "\" y=\"60\" width=\"21\" height=\"56\" fill=\"" + WATER + "\"/>" + tube(x, 18, 126, 22) + rect(x - 1, 2, 24, 14, "#ffffff") + t(x + 11, 13, L, L, { w: 1 });
      for (var k = 0; k < n[i]; k++) s += circ(x + 5 + (k * 7) % 13, 112 - (k * 11) % 48, 1.6, "#ffffff");
    });
    return s;
  })());

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 8,
    sections: {
      // ======================= 8.1 Exothermic reactions =======================
      "8.1": {
        defs: {
          "fuel": { en: "a substance that reacts with oxygen when it burns; it has a store of chemical energy", vi: "chất phản ứng với oxygen khi cháy; nó dự trữ năng lượng hóa học" },
          "dissipate": { en: "to spread out into the surroundings (said of energy)", vi: "lan tỏa ra môi trường xung quanh (nói về năng lượng)" },
          "combustion": { en: "another word for burning: a substance combining with oxygen", vi: "một tên khác của sự cháy: một chất kết hợp với oxygen" },
          "exothermic reaction": { en: "a chemical reaction that gives out thermal energy, so the temperature rises", vi: "phản ứng hóa học giải phóng nhiệt năng, nên nhiệt độ tăng" },
          "oxidation reaction": { en: "any reaction in which a substance combines with oxygen", vi: "bất kì phản ứng nào trong đó một chất kết hợp với oxygen" },
          "preliminary work": { en: "trying out an experiment first, before you write the final plan", vi: "làm thử thí nghiệm trước khi viết kế hoạch chính thức" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "When carbon burns, carbon atoms and oxygen join to make ==carbon dioxide==.",
                   vi: "Khi carbon cháy, các nguyên tử carbon và oxygen kết hợp tạo thành ==carbon dioxide==." }, ideas: [0] },
          { fig: { svg: figCarbon, caption: { en: "The word equation for carbon burning, with a particle model", vi: "Phương trình chữ của carbon cháy, kèm mô hình hạt" } } },
          { q: [
            { en: "Name one reactant and one product of this reaction.", vi: "Kể tên một chất phản ứng và một sản phẩm của phản ứng này." },
            { en: "How many atoms make up one particle of carbon dioxide? How many of them are carbon?", vi: "Một hạt carbon dioxide gồm bao nhiêu nguyên tử? Bao nhiêu nguyên tử trong đó là carbon?" },
            { en: "How do you know that burning gives energy to the environment? Compare with a partner.", vi: "Làm sao em biết sự cháy giải phóng năng lượng ra môi trường? So sánh với bạn." }
          ] },

          { h: { en: "Burning", vi: "Sự cháy" } },
          { key: { en: "Burning is a chemical reaction in which a substance ==combines with oxygen==.",
                   vi: "Sự cháy là phản ứng hóa học trong đó một chất ==kết hợp với oxygen==." }, ideas: [1] },
          { pts: [
            { en: "When something burns, a chemical reaction happens and there are energy changes.", vi: "Khi một vật cháy, có phản ứng hóa học xảy ra và có sự chuyển hóa năng lượng." },
            { en: "The substance that reacts with oxygen is called the **fuel**. A fuel has a ==store of chemical energy==.", vi: "Chất phản ứng với oxygen gọi là **nhiên liệu (fuel)**. Nhiên liệu ==dự trữ năng lượng hóa học==." },
            { en: "Examples of fuels: charcoal, wood, coal, natural gas and oil.", vi: "Ví dụ nhiên liệu: than củi, gỗ, than đá, khí thiên nhiên và dầu." }
          ], ideas: [1] },
          { fig: { svg: figTriangle, caption: { en: "Burning needs oxygen, fuel and heat (thermal energy)", vi: "Sự cháy cần oxygen, nhiên liệu và nhiệt (nhiệt năng)" } } },
          { pts: [
            { en: "As the fuel burns, its chemical energy changes to ==thermal, light and sound energy==.", vi: "Khi nhiên liệu cháy, năng lượng hóa học chuyển thành ==nhiệt năng, quang năng và năng lượng âm thanh==." },
            { en: "This thermal, light and sound energy **dissipate** (spread out) into the surroundings.", vi: "Nhiệt năng, quang năng và năng lượng âm thanh này **tiêu tán (dissipate)** (lan tỏa) ra xung quanh." }
          ], ideas: [2] },
          { pts: [
            { en: "**Combustion** is another word for burning.", vi: "**Sự đốt cháy (combustion)** là một tên gọi khác của sự cháy." }
          ], ideas: [3] },
          { pts: [
            { en: "In the carbon equation, the atoms of carbon and oxygen join together in new ways.", vi: "Trong phương trình của carbon, các nguyên tử carbon và oxygen kết hợp với nhau theo cách mới." },
            { en: "As they do, chemical energy becomes thermal energy and ==the temperature rises==.", vi: "Khi đó, năng lượng hóa học chuyển thành nhiệt năng và ==nhiệt độ tăng lên==." },
            { en: "A chemical reaction that gives out thermal energy is an **exothermic reaction**.", vi: "Phản ứng hóa học giải phóng nhiệt năng là **phản ứng tỏa nhiệt (exothermic reaction)**." }
          ], ideas: [4] },
          { q: [
            { en: "1 What does combustion need to take place?", vi: "1 Sự đốt cháy cần những gì để xảy ra?" },
            { en: "2 What is an exothermic reaction?", vi: "2 Phản ứng tỏa nhiệt là gì?" },
            { en: "3 How can you tell that burning is an exothermic reaction?", vi: "3 Làm sao em biết sự cháy là phản ứng tỏa nhiệt?" }
          ] },

          { h: { en: "Burning other substances", vi: "Đốt cháy các chất khác" } },
          { key: { en: "Hydrogen is a fuel too: it burns in oxygen to make ==water==, and the reaction is exothermic.",
                   vi: "Hydrogen cũng là nhiên liệu: nó cháy trong oxygen tạo thành ==nước==, và phản ứng này tỏa nhiệt." }, ideas: [5] },
          { fig: { svg: figHydrogen, caption: { en: "hydrogen + oxygen → water", vi: "hydrogen + oxygen → nước" } } },
          { pts: [
            { en: "Hydrogen can be the fuel of a model rocket.", vi: "Hydrogen có thể làm nhiên liệu cho tên lửa mô hình." },
            { en: "As the hydrogen and oxygen atoms rearrange and join, energy is given out.", vi: "Khi các nguyên tử hydrogen và oxygen sắp xếp lại và kết hợp, năng lượng được giải phóng." },
            { en: "The chemical energy becomes ==kinetic, thermal, sound and light energy==.", vi: "Năng lượng hóa học chuyển thành ==động năng, nhiệt năng, năng lượng âm thanh và quang năng==." }
          ], ideas: [5] },
          { fig: { svg: figRocket, wide: true, caption: { en: "Burning hydrogen can push a plastic bottle along like a rocket", vi: "Đốt hydrogen có thể đẩy chai nhựa bay đi như tên lửa" } } },
          { pts: [
            { en: "A large plastic soda bottle full of hydrogen and air hangs from a string across the room.", vi: "Một chai nước ngọt bằng nhựa cỡ lớn chứa đầy hydrogen và không khí được treo vào một sợi dây căng ngang phòng." },
            { en: "Wires in the stopper make a spark. The hot spark gives the energy to ==start the reaction==.", vi: "Dây điện gắn trong nút tạo ra tia lửa. Tia lửa nóng cung cấp năng lượng để ==khơi mào phản ứng==." },
            { en: "So much energy is given out that the stopper is pushed out and the bottle shoots (moves very fast) along the string.", vi: "Năng lượng tỏa ra nhiều đến mức nút bật ra và chai lao vút (chuyển động rất nhanh) dọc sợi dây." }
          ], ideas: [5] },
          { pts: [
            { en: "Other substances burning in air give exothermic reactions too, e.g. magnesium makes magnesium oxide.", vi: "Các chất khác cháy trong không khí cũng là phản ứng tỏa nhiệt, ví dụ magnesium tạo ra magnesium oxide." },
            { en: "As the magnesium and oxygen atoms rearrange, energy is given out as ==heat and light==.", vi: "Khi các nguyên tử magnesium và oxygen sắp xếp lại, năng lượng tỏa ra dưới dạng ==nhiệt và ánh sáng==." }
          ], ideas: [6] },
          { fig: { svg: figMg, caption: { en: "Burning magnesium ribbon: magnesium + oxygen → magnesium oxide", vi: "Đốt dải magnesium: magnesium + oxygen → magnesium oxide" } } },
          { pts: [
            { en: "When a substance burns, it combines with oxygen and a new substance called an ==oxide== forms.", vi: "Khi một chất cháy, nó kết hợp với oxygen và tạo ra một chất mới gọi là ==oxide==." },
            { en: "Any reaction in which a substance combines with oxygen is an **oxidation reaction**.", vi: "Mọi phản ứng trong đó một chất kết hợp với oxygen đều là **phản ứng oxi hóa (oxidation reaction)**." }
          ], ideas: [6] },

          { h: { en: "Other exothermic reactions", vi: "Các phản ứng tỏa nhiệt khác" } },
          { key: { en: "Burning is not the only one: metals with ==water== or with ==acid== also give out heat.",
                   vi: "Không chỉ sự cháy: kim loại tác dụng với ==nước== hoặc với ==acid== cũng tỏa nhiệt." }, ideas: [7] },
          { pts: [
            { en: "With water: water particles contain atoms of hydrogen and oxygen.", vi: "Với nước: hạt nước chứa các nguyên tử hydrogen và oxygen." },
            { en: "When potassium reacts with water, the bonds between the oxygen and hydrogen atoms in water ==break==.", vi: "Khi potassium phản ứng với nước, liên kết giữa nguyên tử oxygen và hydrogen trong nước ==bị phá vỡ==." },
            { en: "The atoms rearrange into potassium hydroxide and hydrogen; stored chemical energy becomes thermal energy, which dissipates.", vi: "Các nguyên tử sắp xếp lại thành potassium hydroxide và hydrogen; năng lượng hóa học dự trữ chuyển thành nhiệt năng rồi tiêu tán." }
          ], ideas: [7] },
          { fig: { svg: figK, wide: true, caption: { en: "potassium + water → potassium hydroxide + hydrogen", vi: "potassium + nước → potassium hydroxide + hydrogen" } } },
          { pts: [
            { en: "With acid: add magnesium to dilute hydrochloric acid and the test tube ==gets hot== – an exothermic reaction.", vi: "Với acid: cho magnesium vào hydrochloric acid loãng thì ống nghiệm ==nóng lên== – một phản ứng tỏa nhiệt." }
          ], ideas: [7] },
          { fig: { svg: figMgHCl, wide: true, caption: { en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen", vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" } } },

          { h: { en: "Measuring temperature rise during a reaction", vi: "Đo độ tăng nhiệt độ trong một phản ứng" } },
          { key: { en: "To see the heat a reaction gives out, measure the temperature ==before and after== it.",
                   vi: "Để thấy nhiệt mà phản ứng tỏa ra, hãy đo nhiệt độ ==trước và sau== phản ứng." }, ideas: [8] },
          { pts: [
            { en: "Sofia and Marcus each measured 10 cm³ of dilute hydrochloric acid into a test tube and took its temperature.", vi: "Sofia và Marcus mỗi bạn đong 10 cm³ hydrochloric acid loãng vào ống nghiệm rồi đo nhiệt độ." },
            { en: "Then each added an ==identical piece== of magnesium ribbon to the acid.", vi: "Sau đó mỗi bạn cho một mẩu dải magnesium ==giống hệt nhau== vào acid." },
            { en: "When the reaction stopped, they measured the temperature again.", vi: "Khi phản ứng dừng lại, các bạn đo nhiệt độ một lần nữa." }
          ], ideas: [8] },
          { fig: { svg: figResults, wide: true, caption: { en: "Sofia's and Marcus's results", vi: "Kết quả của Sofia và Marcus" } } },
          { q: [
            { en: "4 What are the products when magnesium and hydrochloric acid react?", vi: "4 Sản phẩm của phản ứng giữa magnesium và hydrochloric acid là gì?" },
            { en: "5 How could Sofia and Marcus tell that the reaction had finished?", vi: "5 Làm sao Sofia và Marcus biết phản ứng đã kết thúc?" },
            { en: "6 Marcus's end temperature was higher, so he thinks his reaction turned more chemical energy into thermal energy. Sofia thinks both turned the same amount. Who is right? Why?", vi: "6 Nhiệt độ cuối của Marcus cao hơn nên bạn ấy cho rằng phản ứng của mình chuyển nhiều năng lượng hóa học thành nhiệt năng hơn. Sofia cho rằng cả hai chuyển như nhau. Ai đúng? Vì sao?" },
            { en: "7 Why is it a good idea to wear safety glasses in this investigation?", vi: "7 Vì sao nên đeo kính bảo hộ khi làm thí nghiệm này?" },
            { en: "8 For a bigger temperature change they thought of: more magnesium, a different metal, a different acid. Write each idea as a scientific question to investigate.", vi: "8 Để nhiệt độ thay đổi nhiều hơn, các bạn nghĩ tới: thêm magnesium, dùng kim loại khác, dùng acid khác. Viết mỗi ý thành một câu hỏi khoa học để điều tra." }
          ] },

          { h: { en: "Think like a scientist: planning an investigation of acid and magnesium", vi: "Tư duy như nhà khoa học: lập kế hoạch điều tra phản ứng giữa acid và magnesium" } },
          { key: { en: "Before writing the plan, do some **preliminary work**: ==try the reaction out first==.",
                   vi: "Trước khi viết kế hoạch, hãy làm **thí nghiệm thăm dò (preliminary work)**: ==làm thử phản ứng trước==." }, ideas: [9] },
          { pts: [
            { en: "Choose one scientific question from question 8 (or write your own) and write a plan for it.", vi: "Chọn một câu hỏi khoa học ở câu 8 (hoặc tự đặt) và viết kế hoạch cho nó." },
            { en: "In the preliminary work, practise measuring the temperature change of magnesium with an acid.", vi: "Trong thí nghiệm thăm dò, luyện cách đo sự thay đổi nhiệt độ khi cho magnesium vào acid." },
            { en: "Decide what equipment you need and list it.", vi: "Quyết định cần những dụng cụ gì và lập danh sách." },
            { en: "Find how big a change in the variable (e.g. the ==length of magnesium ribbon==) gives a temperature change you can measure.", vi: "Tìm xem biến (ví dụ ==chiều dài dải magnesium==) cần thay đổi bao nhiêu thì nhiệt độ thay đổi đủ để đo được." },
            { en: "Thermal energy dissipates into the surroundings: is your temperature change accurate? How could you cut this heat loss?", vi: "Nhiệt năng tiêu tán ra xung quanh: phép đo thay đổi nhiệt độ có chính xác không? Làm sao giảm sự mất nhiệt này?" },
            { en: "Decide how to record and present your results, and carry out a risk assessment.", vi: "Quyết định cách ghi và trình bày kết quả, và đánh giá rủi ro." },
            { en: "Ask your teacher to check the plan, then carry it out. Write down any changes you make and why.", vi: "Nhờ giáo viên kiểm tra kế hoạch rồi tiến hành. Ghi lại mọi thay đổi em thực hiện và lí do." }
          ], ideas: [9] },
          { q: [
            { en: "What can you conclude from your results?", vi: "Em rút ra kết luận gì từ kết quả?" },
            { en: "Do your results agree with others in the class who did the same investigation?", vi: "Kết quả của em có khớp với các bạn làm cùng thí nghiệm không?" },
            { en: "How could you improve your investigation? How can preliminary work help you improve it?", vi: "Em có thể cải tiến thí nghiệm thế nào? Thí nghiệm thăm dò giúp em cải tiến ra sao?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🔥", tag: { en: "Safety", vi: "An toàn" },
            q: { en: "How do you put out a fire?", vi: "Dập lửa bằng cách nào?" },
            a: { en: "Take away one side of the fire triangle: a fire blanket ==cuts off oxygen==, water removes heat, and a firebreak in a melaleuca forest removes the fuel.",
                 vi: "Bỏ đi một cạnh của tam giác lửa: chăn chống cháy ==làm mất oxygen==, nước làm mất nhiệt, đường băng cản lửa trong rừng tràm làm mất nhiên liệu." } },
          { src: 1, icon: "✨", tag: { en: "Lab tip", vi: "Mẹo phòng thí nghiệm" },
            q: { en: "Why not stare at burning magnesium?", vi: "Vì sao không nhìn thẳng vào magnesium đang cháy?" },
            a: { en: "Its white light is so bright it can ==hurt your eyes==. That bright light is why magnesium powder is used in flares.",
                 vi: "Ánh sáng trắng của nó chói đến mức có thể ==hại mắt==. Cũng vì ánh sáng mạnh này mà bột magnesium được dùng trong pháo sáng." } },
          { src: 2, icon: "🏠", tag: { en: "Health", vi: "Sức khỏe" },
            q: { en: "Why never keep a charcoal stove in a closed bedroom?", vi: "Vì sao không bao giờ để bếp than trong phòng ngủ đóng kín?" },
            a: { en: "Coal and gas stoves use exothermic reactions. With too little oxygen, coal makes ==carbon monoxide (CO)==, a very poisonous gas.",
                 vi: "Bếp than và bếp gas dùng phản ứng tỏa nhiệt. Khi thiếu oxygen, than sinh ra ==khí carbon monoxide (CO)== rất độc." } },
          { src: 3, icon: "🫁", tag: { en: "Your body", vi: "Cơ thể em" },
            q: { en: "Is there an exothermic reaction inside you?", vi: "Trong cơ thể em có phản ứng tỏa nhiệt không?" },
            a: { en: "Yes: in respiration glucose combines with oxygen and ==releases energy== that keeps you warm – slowly and with no flame.",
                 vi: "Có: trong hô hấp tế bào, glucose kết hợp với oxygen và ==giải phóng năng lượng== giữ ấm cơ thể – diễn ra từ từ và không có ngọn lửa." } }
        ]
      },

      // ======================= 8.2 Endothermic reactions =======================
      "8.2": {
        defs: {
          "endothermic reaction": { en: "a chemical reaction that takes in thermal energy from the surroundings, so the temperature falls", vi: "phản ứng hóa học lấy nhiệt năng từ môi trường, nên nhiệt độ giảm" },
          "endothermic process": { en: "a change with no new substances (e.g. dissolving, melting) that takes in thermal energy", vi: "sự biến đổi không tạo chất mới (như hòa tan, nóng chảy) có lấy vào nhiệt năng" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "In science you are asked to be ==accurate== and ==precise== when you measure. What do they mean?",
                   vi: "Trong khoa học em cần đo ==chính xác (accurate)== và ==chụm (precise)==. Hai từ này nghĩa là gì?" }, ideas: [0] },
          { fig: { svg: figTargets, wide: true, caption: { en: "Three archery targets, A, B and C", vi: "Ba bia bắn cung A, B và C" } } },
          { q: [
            { en: "What do you think 'accurate' and 'precise' mean? Discuss with your partner.", vi: "Theo em 'accurate' và 'precise' nghĩa là gì? Thảo luận với bạn." },
            { en: "If you are accurate, where should your arrows hit? If you are precise, are your arrows close together or spread out?", vi: "Nếu chính xác, mũi tên phải trúng đâu? Nếu chụm, các mũi tên gần nhau hay tản ra?" },
            { en: "Which archer, A, B or C, is precise but not accurate? Which is neither? Which is both?", vi: "Cung thủ nào (A, B, C) chụm nhưng không chính xác? Ai không chụm cũng không chính xác? Ai vừa chụm vừa chính xác?" }
          ] },

          { h: { en: "Endothermic reactions", vi: "Phản ứng thu nhiệt" } },
          { key: { en: "An **endothermic reaction** takes in thermal energy and ==stores it in chemical bonds==.",
                   vi: "**Phản ứng thu nhiệt (endothermic reaction)** lấy nhiệt năng vào và ==dự trữ nó trong liên kết hóa học==." }, ideas: [1] },
          { pts: [
            { en: "Some reactions absorb thermal energy from their surroundings and change it to chemical energy.", vi: "Một số phản ứng hấp thụ nhiệt năng từ môi trường và chuyển nó thành năng lượng hóa học." },
            { en: "So the temperature at the end is ==lower than at the start==.", vi: "Vì vậy nhiệt độ lúc kết thúc ==thấp hơn lúc bắt đầu==." }
          ], ideas: [1] },

          { h: { en: "Think like a scientist: carrying out an endothermic reaction", vi: "Tư duy như nhà khoa học: tiến hành một phản ứng thu nhiệt" } },
          { key: { en: "Mix sodium hydrogencarbonate with citric acid and ==watch the thermometer==.",
                   vi: "Trộn sodium hydrogencarbonate với citric acid và ==theo dõi nhiệt kế==." }, ideas: [2] },
          { pts: [
            { en: "You need: test tube and rack, stirring rod, thermometer, spatula, lemon juice or citric acid, sodium hydrogencarbonate, safety glasses.", vi: "Cần: ống nghiệm và giá, đũa khuấy, nhiệt kế, thìa xúc, nước chanh hoặc citric acid, sodium hydrogencarbonate, kính bảo hộ." },
            { en: "1 Fill a test tube about half full of citric acid or lemon juice. 2 Measure and record the temperature.", vi: "1 Cho citric acid hoặc nước chanh vào ống nghiệm khoảng một nửa. 2 Đo và ghi nhiệt độ." },
            { en: "3 Add three spatulas of sodium hydrogencarbonate and stir – ==not with the thermometer==. 4 Measure and record the temperature.", vi: "3 Thêm ba thìa sodium hydrogencarbonate và khuấy – ==không khuấy bằng nhiệt kế==. 4 Đo và ghi nhiệt độ." }
          ], ideas: [2] },
          { fig: { svg: figTube, caption: { en: "Adding sodium hydrogencarbonate to citric acid", vi: "Cho sodium hydrogencarbonate vào citric acid" } } },
          { q: [
            { en: "What was the difference between the start and end temperatures?", vi: "Nhiệt độ đầu và cuối chênh nhau bao nhiêu?" },
            { en: "Was thermal energy given out to the surroundings or taken in from them?", vi: "Nhiệt năng được tỏa ra môi trường hay được lấy vào từ môi trường?" }
          ] },

          { h: { en: "Looking at endothermic reactions", vi: "Tìm hiểu phản ứng thu nhiệt" } },
          { key: { en: "sodium hydrogencarbonate + citric acid → sodium citrate + water + carbon dioxide",
                   vi: "sodium hydrogencarbonate + citric acid → sodium citrate + nước + carbon dioxide" }, ideas: [3] },
          { pts: [
            { en: "In this reaction, thermal energy is absorbed from the surroundings and stored as chemical bonds.", vi: "Trong phản ứng này, nhiệt năng được hấp thụ từ môi trường và dự trữ dưới dạng liên kết hóa học." },
            { en: "So the surroundings get colder: the test tube ==feels cooler==.", vi: "Vì vậy môi trường lạnh đi: ống nghiệm ==sờ thấy mát hơn==." }
          ], ideas: [3] },
          { pts: [
            { en: "Sherbet sweets are a mix of dry citric acid and sodium hydrogencarbonate.", vi: "Kẹo sherbet là hỗn hợp citric acid khô và sodium hydrogencarbonate." },
            { en: "In your mouth they dissolve in saliva and react, giving a ==cool, fizzy feeling== (your mouth is the surroundings).", vi: "Trong miệng chúng tan trong nước bọt và phản ứng, cho ==cảm giác mát và sủi bọt== (miệng em là môi trường xung quanh)." }
          ], ideas: [4] },
          { q: [
            { en: "1 In the word equation, which substances are the reactants and which are the products?", vi: "1 Trong phương trình chữ, chất nào là chất phản ứng, chất nào là sản phẩm?" },
            { en: "2 What is an endothermic reaction?", vi: "2 Phản ứng thu nhiệt là gì?" },
            { en: "3 Explain why sherbet makes your mouth feel cooler. 4 Why does it also feel fizzy?", vi: "3 Giải thích vì sao kẹo sherbet làm miệng mát hơn. 4 Vì sao còn có cảm giác sủi bọt?" }
          ] },

          { h: { en: "Endothermic processes", vi: "Quá trình thu nhiệt" } },
          { key: { en: "Some changes take in heat ==without making new substances==: this is an **endothermic process**.",
                   vi: "Có những biến đổi lấy nhiệt vào ==mà không tạo chất mới==: đó là **quá trình thu nhiệt (endothermic process)**." }, ideas: [5] },
          { pts: [
            { en: "Stir three spatulas of potassium chloride into about 25 cm³ of water: the beaker gets cold.", vi: "Khuấy ba thìa potassium chloride vào khoảng 25 cm³ nước: cốc trở nên lạnh." },
            { en: "No chemical reaction happened and no new products formed: the potassium chloride has ==just dissolved==.", vi: "Không có phản ứng hóa học, không tạo sản phẩm mới: potassium chloride ==chỉ hòa tan==." },
            { en: "It makes a solution: potassium chloride is the solute and water is the solvent.", vi: "Nó tạo thành dung dịch: potassium chloride là chất tan, nước là dung môi." },
            { en: "Dissolving it absorbs thermal energy from the surroundings, so the beaker feels cold.", vi: "Sự hòa tan này hấp thụ nhiệt năng từ môi trường nên cốc sờ thấy lạnh." }
          ], ideas: [5] },
          { fig: { svg: figKCl, caption: { en: "Dissolving potassium chloride in water", vi: "Hòa tan potassium chloride trong nước" } } },
          { pts: [
            { en: "Ice melting is another endothermic process: thermal energy is absorbed as solid ice becomes liquid water.", vi: "Nước đá tan là một quá trình thu nhiệt khác: nhiệt năng được hấp thụ khi nước đá rắn thành nước lỏng." },
            { en: "In ice the particles are in rows and only ==vibrate about fixed positions==; the forces between them are strong.", vi: "Trong nước đá, các hạt xếp thành hàng và chỉ ==dao động quanh vị trí cố định==; lực giữa chúng mạnh." },
            { en: "Taking in energy, they vibrate more and more and the ice begins to melt.", vi: "Khi nhận năng lượng, chúng dao động ngày càng mạnh và nước đá bắt đầu tan." },
            { en: "With enough energy they overcome the forces holding them and ==slide past one another==: the water is liquid.", vi: "Khi đủ năng lượng, chúng thắng lực giữ chúng lại và ==trượt qua nhau==: nước ở thể lỏng." }
          ], ideas: [6] },
          { fig: { svg: figIce, caption: { en: "Ice takes in energy and melts", vi: "Nước đá nhận năng lượng và tan chảy" } } },
          { q: [
            { en: "5 Why is ice melting called an endothermic process and not an endothermic reaction?", vi: "5 Vì sao nước đá tan gọi là quá trình thu nhiệt mà không phải phản ứng thu nhiệt?" },
            { en: "6 Suggest another change of state that is an endothermic process.", vi: "6 Nêu một sự chuyển thể khác là quá trình thu nhiệt." },
            { en: "7 You often feel cold when you get out of a swimming pool. Use endothermic processes to explain why.", vi: "7 Ra khỏi bể bơi em thường thấy lạnh. Dùng kiến thức về quá trình thu nhiệt để giải thích." },
            { en: "8 Is water freezing endothermic or exothermic? Explain your idea.", vi: "8 Nước đông đặc là thu nhiệt hay tỏa nhiệt? Giải thích ý kiến của em." }
          ] },

          { h: { en: "Endothermic or exothermic?", vi: "Thu nhiệt hay tỏa nhiệt?" } },
          { key: { en: "Exothermic reactions and processes ==give out== thermal energy; endothermic ones ==take it in==.",
                   vi: "Phản ứng và quá trình tỏa nhiệt ==giải phóng== nhiệt năng; phản ứng và quá trình thu nhiệt ==lấy nhiệt năng vào==." }, ideas: [7] },
          { fig: { svg: figExoEndo, wide: true, caption: { en: "Heat given out (left) and heat taken in (right)", vi: "Nhiệt tỏa ra (trái) và nhiệt thu vào (phải)" } } },

          { h: { en: "Think like a scientist: endothermic or exothermic?", vi: "Tư duy như nhà khoa học: thu nhiệt hay tỏa nhiệt?" } },
          { key: { en: "Try several reactions and processes: does each ==give out or take in== energy?",
                   vi: "Thử nhiều phản ứng và quá trình: mỗi cái ==tỏa ra hay lấy vào== năng lượng?" }, ideas: [8] },
          { pts: [
            { en: "You need: beakers or polystyrene cups (insulated), a stirring rod, a thermometer (never stir with it), the chemicals, safety glasses.", vi: "Cần: cốc thủy tinh hoặc cốc xốp (cách nhiệt), đũa khuấy, nhiệt kế (không bao giờ khuấy bằng nó), hóa chất, kính bảo hộ." },
            { en: "Try: sodium hydroxide + dilute hydrochloric acid; potassium chloride + water; melting ice cubes.", vi: "Thử: sodium hydroxide + hydrochloric acid loãng; potassium chloride + nước; nước đá viên tan." },
            { en: "Copper sulfate solution + magnesium powder; ammonium nitrate + water; boiling water until steam comes off.", vi: "Dung dịch copper sulfate + bột magnesium; ammonium nitrate + nước; đun nước tới khi bốc hơi." },
            { en: "Steam from a kettle aimed at a cold surface; dilute hydrochloric acid + magnesium ribbon; sodium hydrogencarbonate + citric acid.", vi: "Hơi nước từ ấm hướng vào bề mặt lạnh; hydrochloric acid loãng + dải magnesium; sodium hydrogencarbonate + citric acid." },
            { en: "Do a risk assessment for every test, and adapt the method for changes that use only one substance.", vi: "Đánh giá rủi ro cho từng thí nghiệm, và điều chỉnh cách làm với biến đổi chỉ dùng một chất." },
            { en: "Method: make a results table; put one solution in the cup; ==measure and record the temperature==.", vi: "Cách làm: lập bảng kết quả; cho một dung dịch vào cốc; ==đo và ghi nhiệt độ==." },
            { en: "Add the other substance and stir; let it react, dissolve or change; measure and record the temperature again.", vi: "Thêm chất còn lại và khuấy; để nó phản ứng, hòa tan hay biến đổi; đo và ghi nhiệt độ lần nữa." },
            { en: "Clean the thermometer and rod before the next test. Say if each is endothermic or exothermic, a reaction or a process.", vi: "Rửa sạch nhiệt kế và đũa trước lần thử sau. Cho biết mỗi cái là thu hay tỏa nhiệt, là phản ứng hay quá trình." }
          ], ideas: [8] },
          { fig: { svg: figCup, caption: { en: "A polystyrene cup and a thermometer", vi: "Cốc xốp và nhiệt kế" } } },
          { q: [
            { en: "1 Why is a polystyrene cup better than a glass beaker here?", vi: "1 Vì sao ở đây dùng cốc xốp tốt hơn cốc thủy tinh?" },
            { en: "2 Which reaction gave out the most energy to the surroundings? 3 Which took in the most from them?", vi: "2 Phản ứng nào tỏa nhiều năng lượng ra môi trường nhất? 3 Phản ứng nào lấy vào nhiều nhất?" },
            { en: "4 Was any temperature hard to measure? Without a thermometer, how could you decide exothermic or endothermic?", vi: "4 Có nhiệt độ nào khó đo không? Không có nhiệt kế, em quyết định tỏa hay thu nhiệt bằng cách nào?" }
          ] },

          { h: { en: "Using exothermic reactions", vi: "Ứng dụng phản ứng tỏa nhiệt" } },
          { key: { en: "A self-heating can warms food or drink with the reaction of ==calcium oxide and water==.",
                   vi: "Lon tự làm nóng hâm thức ăn, đồ uống nhờ phản ứng giữa ==calcium oxide và nước==." }, ideas: [9] },
          { pts: [
            { en: "At the bottom of a can of self-heating coffee is a small compartment in two parts, separated by foil.", vi: "Đáy lon cà phê tự làm nóng có một ngăn nhỏ chia hai phần, ngăn cách bằng lá nhôm." },
            { en: "One part holds calcium oxide, the other water. Pressing a button breaks the foil and they mix.", vi: "Một phần chứa calcium oxide, phần kia chứa nước. Ấn nút làm rách lá nhôm và hai chất trộn vào nhau." },
            { en: "They react and give off heat, which is transferred to the coffee: calcium oxide + water → calcium hydroxide.", vi: "Chúng phản ứng và tỏa nhiệt, nhiệt truyền sang cà phê: calcium oxide + nước → calcium hydroxide." },
            { en: "Useful in a remote place, in an emergency with no power, or when camping.", vi: "Hữu ích ở nơi hẻo lánh, khi mất điện khẩn cấp, hoặc khi cắm trại." },
            { en: "They cost a lot to make: the compartments must be sealed from each other and from the food so it is ==not contaminated==.", vi: "Chúng đắt vì các ngăn phải kín với nhau và với thức ăn để thức ăn ==không bị nhiễm bẩn==." },
            { en: "Also, the food has sometimes not been heated evenly.", vi: "Ngoài ra, thức ăn đôi khi không được làm nóng đều." }
          ], ideas: [9] },
          { fig: { svg: figCan, caption: { en: "A self-heating can", vi: "Lon tự làm nóng" } } },

          { h: { en: "Using endothermic reactions", vi: "Ứng dụng phản ứng thu nhiệt" } },
          { key: { en: "Ice packs and instant cold packs cool an injury by ==taking in heat==.",
                   vi: "Túi đá và túi chườm lạnh tức thì làm mát chỗ bị thương nhờ ==lấy nhiệt vào==." }, ideas: [10] },
          { pts: [
            { en: "An ice pack is kept in a fridge or freezer. On the injury, heat moves into the pack and the ice melts.", vi: "Túi đá được giữ trong tủ lạnh hay ngăn đá. Đặt lên chỗ bị thương, nhiệt truyền vào túi và nước đá tan." },
            { en: "That is an endothermic process, not a reaction: no new substances form.", vi: "Đó là quá trình thu nhiệt, không phải phản ứng: không có chất mới tạo thành." },
            { en: "Cooling the injured area ==stops it swelling==; afterwards the pack goes back in the freezer to use again.", vi: "Làm mát chỗ bị thương ==giúp không bị sưng==; dùng xong, túi được cho lại vào ngăn đá để dùng tiếp." },
            { en: "Instant packs need no fridge: they have two compartments, usually ammonium nitrate and water.", vi: "Túi chườm tức thì không cần tủ lạnh: có hai ngăn, thường là ammonium nitrate và nước." },
            { en: "Push the pack to break the ammonium nitrate compartment; it dissolves in the water – an endothermic process, so the temperature drops.", vi: "Ấn túi làm vỡ ngăn ammonium nitrate; nó hòa tan vào nước – quá trình thu nhiệt, nên nhiệt độ giảm." }
          ], ideas: [10] },
          { q: [
            { en: "9 Explain why self-heating cans are very expensive. 10 Why can a self-heating food container be used only once?", vi: "9 Giải thích vì sao lon tự làm nóng rất đắt. 10 Vì sao hộp thức ăn tự làm nóng chỉ dùng được một lần?" },
            { en: "11 Give one advantage and one disadvantage of each of the two types of ice pack.", vi: "11 Nêu một ưu điểm và một nhược điểm của mỗi loại túi chườm." },
            { en: "Which exothermic and endothermic reactions do you use in your everyday life?", vi: "Em dùng những phản ứng tỏa nhiệt và thu nhiệt nào trong cuộc sống hằng ngày?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🍨", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "How can salt and ice make ice cream?", vi: "Muối và đá làm kem thế nào?" },
            a: { en: "Salt makes the ice melt, which takes in lots of heat. The mix drops ==below 0 °C==, cold enough to freeze the ice cream in a box in the middle.",
                 vi: "Muối làm đá tan, quá trình này hút nhiều nhiệt. Hỗn hợp lạnh xuống ==dưới 0 °C==, đủ để kem trong hộp đặt giữa đông lại." } },
          { src: 1, icon: "💊", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "Why does a vitamin C tablet fizz in water?", vi: "Vì sao viên sủi vitamin C sủi bọt trong nước?" },
            a: { en: "It holds citric acid and sodium hydrogencarbonate. In water they react and give off ==carbon dioxide== – just like sherbet.",
                 vi: "Nó chứa citric acid và sodium hydrogencarbonate. Trong nước chúng phản ứng tạo ra ==carbon dioxide== – giống như kẹo sherbet." } },
          { src: 2, icon: "🌿", tag: { en: "Plants", vi: "Thực vật" },
            q: { en: "Is photosynthesis exothermic or endothermic?", vi: "Quang hợp tỏa hay thu năng lượng?" },
            a: { en: "It takes energy in: plants use ==light energy== to make glucose. Respiration does the opposite and releases energy.",
                 vi: "Nó lấy năng lượng vào: cây dùng ==năng lượng ánh sáng== để tạo glucose. Hô hấp tế bào thì ngược lại, giải phóng năng lượng." } },
          { src: 3, icon: "🧤", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "How does a hand warmer stay hot for hours?", vi: "Túi sưởi tay giữ nóng hàng giờ thế nào?" },
            a: { en: "Many hold iron powder. When opened, the iron reacts with oxygen in the air (it ==rusts very fast==) and gives out heat for hours.",
                 vi: "Nhiều túi chứa bột sắt. Khi bóc ra, sắt phản ứng với oxygen trong không khí (==gỉ rất nhanh==) và tỏa nhiệt hàng giờ." } }
        ]
      },

      // ======================= 8.3 Reactions of metals with oxygen =======================
      "8.3": {
        defs: {
          "reactive": { en: "reacts easily and quickly; a more reactive metal reacts faster", vi: "dễ phản ứng và phản ứng nhanh; kim loại hoạt động mạnh hơn phản ứng nhanh hơn" },
          "prevent": { en: "to stop something from happening", vi: "ngăn không cho một việc xảy ra" },
          "inert": { en: "does not react; generally unreactive, like gold", vi: "không phản ứng; nói chung không hoạt động, như vàng" },
          "rusts": { en: "iron reacts with oxygen in damp air and becomes orange-brown iron oxide (rust)", vi: "sắt phản ứng với oxygen trong không khí ẩm thành iron oxide màu nâu cam (gỉ sắt)" },
          "collapses": { en: "falls down or falls apart suddenly", vi: "đổ sập hay vỡ vụn đột ngột" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "In one minute, list ==every property of metals== you can remember.",
                   vi: "Trong một phút, liệt kê ==mọi tính chất của kim loại== mà em nhớ." }, ideas: [0] },
          { pts: [
            { en: "Compare with a partner and add new ones; then compare with another pair. Share the list with the class.", vi: "So sánh với bạn và thêm ý mới; rồi so với một cặp khác. Chia sẻ danh sách với cả lớp." }
          ], ideas: [0] },

          { h: { en: "Think like a scientist: heating metals in air", vi: "Tư duy như nhà khoa học: nung kim loại trong không khí" } },
          { key: { en: "Air contains oxygen, and ==some metals react with it== when they are heated.",
                   vi: "Không khí chứa oxygen, và ==một số kim loại phản ứng với nó== khi được nung nóng." }, ideas: [1] },
          { pts: [
            { en: "Read the instructions first and agree on the safety precautions in your group and with the class.", vi: "Đọc hướng dẫn trước và thống nhất các biện pháp an toàn trong nhóm và cả lớp." },
            { en: "You need: safety glasses, Bunsen burner, heatproof mat, tongs, small pieces of magnesium, zinc, iron and copper.", vi: "Cần: kính bảo hộ, đèn Bunsen, tấm lót chịu nhiệt, kẹp, các mẩu nhỏ magnesium, zinc, sắt và đồng." },
            { en: "Hold a small piece of metal in the tongs and heat it in the Bunsen flame.", vi: "Dùng kẹp giữ một mẩu kim loại nhỏ và hơ trong ngọn lửa đèn Bunsen." },
            { en: "Record what you see in a table and explain it. Repeat for each metal.", vi: "Ghi điều quan sát được vào bảng và giải thích. Lặp lại với từng kim loại." }
          ], ideas: [1] },
          { fig: { svg: figBunsen, caption: { en: "Heating a metal in a Bunsen flame", vi: "Nung kim loại trong ngọn lửa đèn Bunsen" } } },
          { q: [
            { en: "1 Which metal was the most reactive? What is your evidence? 2 What safety precautions did you take?", vi: "1 Kim loại nào hoạt động mạnh nhất? Bằng chứng là gì? 2 Em đã thực hiện những biện pháp an toàn nào?" },
            { en: "3 Why were you not given sodium or potassium to heat? 4 Why not gold or silver?", vi: "3 Vì sao em không được phát sodium hay potassium để nung? 4 Vì sao không phát vàng hay bạc?" }
          ] },

          { h: { en: "Looking at the reactions of metals with oxygen", vi: "Tìm hiểu phản ứng của kim loại với oxygen" } },
          { key: { en: "Many metals react with oxygen if hot enough; the one that reacts faster is more **reactive**.",
                   vi: "Nhiều kim loại phản ứng với oxygen khi đủ nóng; kim loại phản ứng nhanh hơn thì **hoạt động hóa học mạnh hơn (reactive)**." }, ideas: [2] },
          { pts: [
            { en: "Magnesium is more reactive than iron because magnesium ==reacts more quickly==.", vi: "Magnesium hoạt động mạnh hơn sắt vì magnesium ==phản ứng nhanh hơn==." },
            { en: "The reaction between a metal and oxygen is an oxidation reaction.", vi: "Phản ứng giữa kim loại và oxygen là phản ứng oxi hóa." }
          ], ideas: [2] },
          { pts: [
            { en: "Sodium, potassium and calcium react with oxygen very quickly, even without heating.", vi: "Sodium, potassium và calcium phản ứng với oxygen rất nhanh, dù không đun nóng." },
            { en: "Taken from their containers they look dull; a cut surface is shiny but soon goes dull.", vi: "Lấy ra khỏi lọ chúng trông xỉn; mặt vừa cắt sáng bóng nhưng nhanh chóng xỉn lại." },
            { en: "The metal reacts with oxygen in the air and gets covered with a new substance – the ==metal oxide==.", vi: "Kim loại phản ứng với oxygen trong không khí và bị phủ một chất mới – ==oxide của kim loại==." },
            { en: "They are kept under oil to **prevent** them reacting with water vapour in the air.", vi: "Chúng được ngâm trong dầu để **ngăn cản (prevent)** chúng phản ứng với hơi nước trong không khí." },
            { en: "The oxide layer on the surface stops more of the metal reacting with the air or water vapour.", vi: "Lớp oxide trên bề mặt ngăn phần kim loại bên trong phản ứng tiếp với không khí hay hơi nước." }
          ], ideas: [3] },
          { pts: [
            { en: "The general word equation: ==metal + oxygen → metal oxide==.", vi: "Phương trình chữ chung: ==kim loại + oxygen → oxide của kim loại==." }
          ], ideas: [4] },
          { pts: [
            { en: "Some metals, such as gold, do not react with oxygen. They are generally unreactive: they are **inert**.", vi: "Một số kim loại, như vàng, không phản ứng với oxygen. Chúng nói chung không hoạt động: chúng **trơ (inert)**." },
            { en: "Silver reacts slowly with the air: an uncleaned silver object goes ==black over time==.", vi: "Bạc phản ứng chậm với không khí: đồ bạc không được lau chùi sẽ ==đen dần theo thời gian==." }
          ], ideas: [5] },
          { q: [
            { en: "1 Which property of sodium and potassium is not typical of a metal?", vi: "1 Tính chất nào của sodium và potassium không điển hình cho kim loại?" },
            { en: "2 Why does the scientist wear gloves to cut sodium?", vi: "2 Vì sao nhà khoa học đeo găng tay khi cắt sodium?" },
            { en: "3 Write a word equation for sodium reacting with oxygen.", vi: "3 Viết phương trình chữ cho phản ứng của sodium với oxygen." }
          ] },

          { h: { en: "The reaction between iron and oxygen", vi: "Phản ứng giữa sắt và oxygen" } },
          { key: { en: "Iron left in damp air **rusts**: iron + oxygen → ==iron oxide==, an orange-brown solid.",
                   vi: "Sắt để trong không khí ẩm thì **bị gỉ (rusts)**: sắt + oxygen → ==iron oxide==, chất rắn màu nâu cam." }, ideas: [6] },
          { pts: [
            { en: "This orange-brown iron oxide is known as rust.", vi: "Iron oxide màu nâu cam này gọi là gỉ sắt." },
            { en: "Rusting is not useful: the iron changes and ==loses its properties==.", vi: "Sự gỉ không có ích: sắt bị biến đổi và ==mất các tính chất ban đầu==." },
            { en: "A strong iron girder can rust and fall apart, so a building **collapses**.", vi: "Một dầm sắt chắc chắn có thể gỉ và vỡ vụn, khiến tòa nhà **sụp đổ (collapses)**." },
            { en: "Iron reacts with oxygen only when ==both water and oxygen== are there.", vi: "Sắt chỉ phản ứng với oxygen khi có ==cả nước và oxygen==." },
            { en: "Water is not in the equation, but the reaction needs it. Rusting is slow: iron is not very reactive with oxygen.", vi: "Nước không có trong phương trình nhưng phản ứng cần nó. Sự gỉ diễn ra chậm: sắt không hoạt động mạnh với oxygen." }
          ], ideas: [7] },

          { h: { en: "What causes iron to rust?", vi: "Điều gì làm sắt bị gỉ?" } },
          { key: { en: "Four tubes, four conditions: each holds a ==new iron nail==.",
                   vi: "Bốn ống nghiệm, bốn điều kiện: mỗi ống có ==một chiếc đinh sắt mới==." }, ideas: [8] },
          { pts: [
            { en: "Tube 1: only the nail, open to the air.", vi: "Ống 1: chỉ có đinh, để hở với không khí." },
            { en: "Tube 2: water, with the nail half in it, open to the air – so air and water.", vi: "Ống 2: có nước, đinh ngập một nửa, để hở – nên có không khí và nước." },
            { en: "Tube 3: calcium chloride at the bottom absorbs water, so the air is ==dry==; the tube is stoppered.", vi: "Ống 3: calcium chloride ở đáy hút nước nên không khí ==khô==; ống được đậy nút." },
            { en: "Tube 4: boiled water (most dissolved gas removed) under a layer of oil that keeps air out; stoppered.", vi: "Ống 4: nước đã đun sôi (đuổi gần hết khí hòa tan) phủ một lớp dầu ngăn không khí; đậy nút." }
          ], ideas: [8] },
          { fig: { svg: figRust, wide: true, caption: { en: "The four test tubes at the start", vi: "Bốn ống nghiệm lúc bắt đầu" } } },
          { fig: { svg: figRustTable, wide: true, caption: { en: "The results after a few weeks", vi: "Kết quả sau vài tuần" } } },
          { q: [
            { en: "4 What conditions prevent iron from rusting? 5 Which tube and conditions made the iron rust fastest?", vi: "4 Điều kiện nào ngăn sắt bị gỉ? 5 Ống nào, điều kiện nào làm sắt gỉ nhanh nhất?" },
            { en: "6 Why is the same type of nail used in every tube?", vi: "6 Vì sao dùng cùng một loại đinh ở mọi ống?" },
            { en: "7 How is the air in tube 3 dried? 8 How is air kept away from the nail in tube 4?", vi: "7 Không khí trong ống 3 được làm khô thế nào? 8 Không khí được giữ tránh xa đinh trong ống 4 thế nào?" }
          ] },

          { h: { en: "How can iron be protected?", vi: "Bảo vệ sắt bằng cách nào?" } },
          { key: { en: "Stop ==oxygen reaching the iron== and it will not rust.",
                   vi: "Ngăn ==oxygen tiếp xúc với sắt== thì sắt không bị gỉ." }, ideas: [9] },
          { pts: [
            { en: "Painting: the paint stops oxygen in the air reaching the iron (e.g. iron gates).", vi: "Sơn: lớp sơn ngăn oxygen trong không khí tiếp xúc với sắt (ví dụ cổng sắt)." },
            { en: "Galvanising: covering the iron with a ==layer of zinc==, which keeps the oxygen off (e.g. fences).", vi: "Mạ kẽm: phủ lên sắt ==một lớp zinc== để oxygen không tới được (ví dụ hàng rào)." }
          ], ideas: [9] },
          { q: [
            { en: "Why do we need to reduce the rusting of iron?", vi: "Vì sao chúng ta cần hạn chế sự gỉ của sắt?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🎆", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "Where do the colours of fireworks come from?", vi: "Màu của pháo hoa đến từ đâu?" },
            a: { en: "From metals and their compounds: magnesium and aluminium burn ==bright white==, strontium compounds give red, sodium compounds give yellow.",
                 vi: "Từ kim loại và hợp chất của chúng: magnesium, aluminium cháy cho ==ánh sáng trắng chói==, hợp chất strontium cho màu đỏ, hợp chất sodium cho màu vàng." } },
          { src: 1, icon: "🥄", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "What is the black layer on old silver?", vi: "Lớp đen trên đồ bạc cũ là gì?" },
            a: { en: "Mostly ==silver sulfide==: silver reacts slowly with compounds containing sulfur in the air.",
                 vi: "Phần lớn là ==silver sulfide==: bạc phản ứng chậm với các hợp chất chứa lưu huỳnh trong không khí." } },
          { src: 2, icon: "🌊", tag: { en: "Vietnam", vi: "Việt Nam" },
            q: { en: "Why does iron rust faster by the sea?", vi: "Vì sao sắt gỉ nhanh hơn ở gần biển?" },
            a: { en: "==Salt speeds up rusting==. Docks, boats and metal roofs in Hải Phòng or Vũng Tàu rust much faster than in dry places.",
                 vi: "==Muối làm sắt gỉ nhanh hơn==. Cầu cảng, tàu thuyền, mái tôn ở Hải Phòng, Vũng Tàu gỉ nhanh hơn nhiều so với nơi khô ráo." } },
          { src: 3, icon: "🚲", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "What else stops iron rusting besides paint and zinc?", vi: "Ngoài sơn và mạ kẽm, còn cách nào chống gỉ?" },
            a: { en: "Oil or grease (bicycle chains), chromium plating, a plastic coating, or ==stainless steel== with chromium mixed in.",
                 vi: "Tra dầu mỡ (xích xe đạp), mạ chromium, bọc nhựa, hoặc dùng ==thép không gỉ (inox)== có pha chromium." } },
          { src: 4, icon: "🍳", tag: { en: "Everyday life", vi: "Đời sống" },
            q: { en: "Why do aluminium pots not rust away like iron?", vi: "Vì sao nồi nhôm không bị gỉ lở loét như sắt?" },
            a: { en: "Aluminium is quite reactive, but a thin, tough layer of ==aluminium oxide== sticks to its surface and protects the metal underneath.",
                 vi: "Nhôm khá hoạt động, nhưng lớp ==aluminium oxide== mỏng, bền bám chặt trên bề mặt bảo vệ phần nhôm bên dưới." } }
        ]
      },

      // ======================= 8.4 Reactions of metals with water =======================
      "8.4": {
        defs: {
          "sandpaper": { en: "rough paper used to rub off the oxide layer so a metal's clean surface shows", vi: "giấy ráp dùng để chà bỏ lớp oxide cho lộ ra bề mặt sạch của kim loại" },
          "reactivity": { en: "how easily and quickly a substance reacts", vi: "mức độ dễ dàng và nhanh chóng mà một chất phản ứng" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Name the ==most reactive metal== from Topic 8.3 and put the others in order.",
                   vi: "Gọi tên ==kim loại hoạt động mạnh nhất== ở chủ đề 8.3 và xếp các kim loại khác theo thứ tự." }, ideas: [0] },
          { pts: [
            { en: "Compare your list with a partner and make one list to share with the class.", vi: "So sánh danh sách với bạn và làm chung một danh sách để chia sẻ với lớp." }
          ], ideas: [0] },

          { h: { en: "Think like a scientist: reactions of metals with water", vi: "Tư duy như nhà khoa học: phản ứng của kim loại với nước" } },
          { key: { en: "Clean each metal with **sandpaper** first so the metal ==touches the water directly==.",
                   vi: "Chà sạch kim loại bằng **giấy nhám (sandpaper)** trước để kim loại ==tiếp xúc trực tiếp với nước==." }, ideas: [1] },
          { pts: [
            { en: "A metal may have a surface layer of oxide from reacting with oxygen in the air, which hides how it reacts with water.", vi: "Kim loại có thể có lớp oxide trên bề mặt do phản ứng với oxygen trong không khí, che mất cách nó phản ứng với nước." },
            { en: "You need: test tubes and a rack, sandpaper, forceps, small pieces of magnesium, zinc, iron and copper.", vi: "Cần: ống nghiệm và giá, giấy nhám, kẹp gắp, các mẩu nhỏ magnesium, zinc, sắt và đồng." },
            { en: "Clean a piece of metal with sandpaper and put it into a test tube of water.", vi: "Chà sạch một mẩu kim loại bằng giấy nhám và cho vào ống nghiệm chứa nước." },
            { en: "Record and explain what happens; leave it a while. If nothing happens, try ==hot water==. Repeat for each metal.", vi: "Ghi lại và giải thích điều xảy ra; để một lúc. Nếu không có gì xảy ra, thử ==nước nóng==. Lặp lại với từng kim loại." }
          ], ideas: [1] },
          { pts: [
            { en: "Use your results to put the metals in order of **reactivity**, the most reactive first.", vi: "Dùng kết quả để xếp các kim loại theo **khả năng phản ứng (reactivity)**, mạnh nhất trước." }
          ], ideas: [2] },
          { q: [
            { en: "1 Which metal was the most reactive? What is your evidence?", vi: "1 Kim loại nào hoạt động mạnh nhất? Bằng chứng là gì?" },
            { en: "2 Arrange the metals in order of reactivity, starting with the most reactive.", vi: "2 Xếp các kim loại theo khả năng phản ứng, bắt đầu từ mạnh nhất." },
            { en: "3 Suggest why some metals react with hot water but not with cold water.", vi: "3 Gợi ý vì sao một số kim loại phản ứng với nước nóng mà không phản ứng với nước lạnh." }
          ] },

          { h: { en: "Reactions of sodium and potassium with water", vi: "Phản ứng của sodium và potassium với nước" } },
          { key: { en: "Sodium and potassium react with water so ==vigorously== that you must not test them in class.",
                   vi: "Sodium và potassium phản ứng với nước ==mãnh liệt== đến mức không được thử ở lớp." }, ideas: [3] },
          { pts: [
            { en: "They are stored under oil so they cannot react with the water vapour in the air.", vi: "Chúng được ngâm trong dầu để không phản ứng với hơi nước trong không khí." },
            { en: "With potassium so much thermal energy is made that the hydrogen produced ==catches fire==.", vi: "Với potassium, nhiệt năng sinh ra nhiều đến mức hydrogen tạo thành ==bốc cháy==." }
          ], ideas: [3] },
          { pts: [
            { en: "The metal reacts with water to make hydrogen and the metal hydroxide.", vi: "Kim loại phản ứng với nước tạo ra hydrogen và hydroxide của kim loại." },
            { en: "General equation: ==metal + water → metal hydroxide + hydrogen==.", vi: "Phương trình chung: ==kim loại + nước → hydroxide của kim loại + hydrogen==." }
          ], ideas: [4] },
          { q: [
            { en: "1 Write the word equation for sodium and water. 2 What safety precautions are needed for these reactions?", vi: "1 Viết phương trình chữ cho sodium và nước. 2 Cần những biện pháp an toàn nào với các phản ứng này?" },
            { en: "3 Explain why these metals are stored under oil.", vi: "3 Giải thích vì sao các kim loại này được ngâm trong dầu." }
          ] },

          { h: { en: "Reactions of other metals with water", vi: "Phản ứng của các kim loại khác với nước" } },
          { key: { en: "Calcium and magnesium react with water ==less vigorously==; the gas can be collected.",
                   vi: "Calcium và magnesium phản ứng với nước ==kém mãnh liệt hơn==; có thể thu khí sinh ra." }, ideas: [5] },
          { pts: [
            { en: "A piece of calcium lies at the bottom of a beaker under water, with a filter funnel upside down over it.", vi: "Một mẩu calcium nằm ở đáy cốc ngập nước, có phễu lọc úp ngược phía trên." },
            { en: "The gas given off is collected in a test tube ==by the displacement of water==.", vi: "Khí sinh ra được thu vào ống nghiệm ==bằng cách đẩy nước==." }
          ], ideas: [5] },
          { fig: { svg: figCalcium, caption: { en: "Collecting the gas from calcium and water", vi: "Thu khí từ phản ứng của calcium với nước" } } },
          { q: [
            { en: "4 Which gas is given off, and how would you test for it?", vi: "4 Khí sinh ra là khí gì, và em thử nó bằng cách nào?" },
            { en: "5 How could you tell whether calcium or magnesium is more reactive? 6 What makes it a fair test?", vi: "5 Làm sao biết calcium hay magnesium hoạt động mạnh hơn? 6 Cần chú ý gì để thí nghiệm công bằng?" },
            { en: "7 Write the word equation for calcium and water.", vi: "7 Viết phương trình chữ cho calcium và nước." }
          ] },
          { pts: [
            { en: "Some metals that do not react with water may react with steam; even magnesium reacts ==faster with steam==.", vi: "Một số kim loại không phản ứng với nước lại có thể phản ứng với hơi nước nóng; ngay cả magnesium cũng phản ứng ==nhanh hơn với hơi nước==." },
            { en: "Magnesium is heated; now and then the heat is turned to wet ceramic wool, which makes steam.", vi: "Đun nóng magnesium; thỉnh thoảng hướng lửa vào bông gốm thấm nước để tạo hơi nước." },
            { en: "Magnesium oxide and hydrogen form, and the hydrogen given off can be burnt.", vi: "Magnesium oxide và hydrogen tạo thành, và khí hydrogen thoát ra có thể đốt cháy." }
          ], ideas: [6] },
          { fig: { svg: figSteam, wide: true, caption: { en: "Heating magnesium in steam", vi: "Nung magnesium trong hơi nước" } } },
          { pts: [
            { en: "magnesium + water (g) → magnesium oxide + hydrogen", vi: "magnesium + nước (g) → magnesium oxide + hydrogen" },
            { en: "(g) means water as a gas, here steam. Steam comes from boiling water and is ==very hot==.", vi: "(g) nghĩa là nước ở thể khí, ở đây là hơi nước nóng. Hơi nước tạo ra khi đun sôi và ==rất nóng==." },
            { en: "Water vapour is water particles in the air at lower temperatures. Some metals, such as gold, do not react with water at all.", vi: "Hơi nước trong không khí là các hạt nước ở nhiệt độ thấp hơn. Một số kim loại, như vàng, hoàn toàn không phản ứng với nước." }
          ], ideas: [7] },
          { q: [
            { en: "8 Use particle theory to explain why magnesium reacts more vigorously with steam than with water.", vi: "8 Dùng thuyết hạt giải thích vì sao magnesium phản ứng với hơi nước mạnh hơn với nước." },
            { en: "9 Name three metals that do not react with water. 10 What does it mean if an element is inert?", vi: "9 Kể tên ba kim loại không phản ứng với nước. 10 Một nguyên tố 'trơ' nghĩa là gì?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🩷", tag: { en: "Lab tip", vi: "Mẹo phòng thí nghiệm" },
            q: { en: "How can you show the solution left is alkaline?", vi: "Làm sao cho thấy dung dịch còn lại có tính kiềm?" },
            a: { en: "Sodium, potassium or calcium with water make a base. A few drops of phenolphthalein turn it ==pink==; litmus paper turns blue.",
                 vi: "Sodium, potassium hay calcium với nước tạo dung dịch base. Vài giọt phenolphthalein làm nó ==chuyển hồng==; giấy quỳ chuyển xanh." } },
          { src: 1, icon: "🧠", tag: { en: "Memory trick", vi: "Mẹo ghi nhớ" },
            q: { en: "How do Vietnamese students remember the reactivity series?", vi: "Học sinh Việt Nam nhớ dãy hoạt động hóa học thế nào?" },
            a: { en: "With a sentence whose first letters give K, Ba, Ca, Na, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Pt, Au – from ==most reactive to least==.",
                 vi: "Bằng câu ‘Khi Bà Con Nào May Áo Giáp Sắt Phải Hỏi Cửa Hàng Á Phi Âu’: K, Ba, Ca, Na, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Pt, Au – từ mạnh nhất đến yếu nhất." } },
          { src: 2, icon: "🧯", tag: { en: "Safety", vi: "An toàn" },
            q: { en: "Why never use water on a burning metal fire?", vi: "Vì sao không dùng nước dập đám cháy kim loại?" },
            a: { en: "Water makes sodium, potassium or magnesium react harder and gives more ==flammable hydrogen==. Use dry sand or a special extinguisher.",
                 vi: "Nước làm sodium, potassium hay magnesium phản ứng mạnh hơn và sinh thêm ==hydrogen dễ cháy==. Phải dùng cát khô hoặc bình chữa cháy chuyên dụng." } }
        ]
      },

      // ======================= 8.5 Reactions of metals with dilute acids =======================
      "8.5": {
        defs: {
          "salt": { en: "a compound made when a metal reacts with an acid, e.g. magnesium chloride", vi: "hợp chất tạo thành khi kim loại phản ứng với acid, ví dụ magnesium chloride" },
          "reagents": { en: "the chemicals (substances) you use in a reaction or a test", vi: "các hóa chất dùng trong một phản ứng hay một phép thử" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "In 2 minutes, complete as many ==word equations== as you can.",
                   vi: "Trong 2 phút, hoàn thành càng nhiều ==phương trình chữ== càng tốt." }, ideas: [0] },
          { pts: [
            { en: "oxygen + sodium →   oxygen + magnesium →   oxygen + iron →", vi: "oxygen + sodium →   oxygen + magnesium →   oxygen + sắt →" },
            { en: "water + potassium →   water + calcium →   magnesium + steam →", vi: "nước + potassium →   nước + calcium →   magnesium + hơi nước →" },
            { en: "Check your partner's work and be ready to share answers with the class.", vi: "Kiểm tra bài của bạn và sẵn sàng chia sẻ với lớp." }
          ], ideas: [0] },

          { h: { en: "A familiar reaction", vi: "Một phản ứng quen thuộc" } },
          { key: { en: "A metal and an acid make a **salt** and hydrogen: ==metal + acid → salt + hydrogen==.",
                   vi: "Kim loại và acid tạo ra **muối (salt)** và hydrogen: ==kim loại + acid → muối + hydrogen==." }, ideas: [2] },
          { pts: [
            { en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen", vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" },
            { en: "Magnesium chloride is an example of a salt.", vi: "Magnesium chloride là một ví dụ về muối." }
          ], ideas: [1] },
          { pts: [
            { en: "Whenever a metal reacts with an acid, the products are a salt and hydrogen.", vi: "Mỗi khi kim loại phản ứng với acid, sản phẩm là một muối và hydrogen." }
          ], ideas: [2] },
          { q: [
            { en: "1 Write the word equation for magnesium and sulfuric acid. 2 Which salt is made?", vi: "1 Viết phương trình chữ cho magnesium và sulfuric acid. 2 Muối nào được tạo ra?" },
            { en: "3 What would you see if this reaction happened in a test tube?", vi: "3 Em sẽ quan sát thấy gì nếu phản ứng này xảy ra trong ống nghiệm?" },
            { en: "4 Write the word equation for zinc and nitric acid.", vi: "4 Viết phương trình chữ cho zinc và nitric acid." }
          ] },

          { h: { en: "Think like a scientist: metals in acid", vi: "Tư duy như nhà khoa học: kim loại trong acid" } },
          { key: { en: "To compare metals in acid, Sofia and Marcus must choose the right equipment and **reagents**.",
                   vi: "Để so sánh các kim loại trong acid, Sofia và Marcus phải chọn đúng dụng cụ và **thuốc thử (reagents)**." }, ideas: [3] },
          { pts: [
            { en: "Equipment to choose from: beakers, a thermometer, test tubes in a rack, a balance, a large and a small measuring cylinder.", vi: "Dụng cụ để chọn: cốc thủy tinh, nhiệt kế, ống nghiệm trên giá, cân, ống đong lớn và nhỏ." },
            { en: "Safety items: safety screen, gloves, safety glasses, face protector.", vi: "Đồ bảo hộ: tấm chắn an toàn, găng tay, kính bảo hộ, tấm che mặt." },
            { en: "Acids: concentrated and dilute sulfuric acid, concentrated and dilute hydrochloric acid.", vi: "Acid: sulfuric acid đặc và loãng, hydrochloric acid đặc và loãng." },
            { en: "Metals: sodium, potassium, magnesium, calcium, zinc, copper and iron, as blocks, filings or powder.", vi: "Kim loại: sodium, potassium, magnesium, calcium, zinc, đồng và sắt, ở dạng khối, mạt hoặc bột." }
          ], ideas: [3] },
          { pts: [
            { en: "Part 1: plan it. Some items are ==not suitable==: choose only what they need.", vi: "Phần 1: lập kế hoạch. Một số thứ ==không phù hợp==: chỉ chọn thứ cần dùng." },
            { en: "Decide: what to change, what to keep the same, how to measure reactivity and pick the most and least reactive metal.", vi: "Quyết định: thay đổi gì, giữ nguyên gì, đo khả năng phản ứng thế nào để chọn kim loại mạnh nhất và yếu nhất." },
            { en: "Decide how to keep safe and which equipment to use; include a results table and what to look for.", vi: "Quyết định cách giữ an toàn và dụng cụ dùng; có bảng kết quả và dấu hiệu cần quan sát." },
            { en: "Write the plan and show it to your teacher.", vi: "Viết kế hoạch và đưa giáo viên xem." }
          ], ideas: [4] },
          { q: [
            { en: "1 Which of the metals shown should they not use? Why?", vi: "1 Kim loại nào trong số đó không nên dùng? Vì sao?" },
            { en: "2 Which measuring cylinder should they use to measure enough acid? Explain.", vi: "2 Nên dùng ống đong nào để đong đủ acid? Giải thích." }
          ] },
          { pts: [
            { en: "Part 2: carry it out. Find the ==order of reactivity== of the metals you are given.", vi: "Phần 2: tiến hành. Tìm ==thứ tự khả năng phản ứng== của các kim loại được phát." },
            { en: "Follow your checked plan, choose the right equipment, work methodically and record results accurately.", vi: "Làm theo kế hoạch đã được duyệt, chọn đúng dụng cụ, làm có phương pháp và ghi kết quả chính xác." }
          ], ideas: [5] },
          { fig: { svg: figRack, caption: { en: "Five metals, A to E, in dilute acid", vi: "Năm kim loại, A đến E, trong acid loãng" } } },
          { q: [
            { en: "3 Which metal was the most reactive in dilute acid? 4 Which was the least reactive?", vi: "3 Kim loại nào hoạt động mạnh nhất trong acid loãng? 4 Kim loại nào yếu nhất?" }
          ] },

          { h: { en: "Activity 8.5.1: reactivity order", vi: "Hoạt động 8.5.1: thứ tự khả năng phản ứng" } },
          { key: { en: "Put the metals in order, ==most reactive at the top==.",
                   vi: "Xếp các kim loại theo thứ tự, ==mạnh nhất ở trên cùng==." }, ideas: [6] },
          { pts: [
            { en: "Write each metal you used on its own sticky note and stick them in order of reactivity.", vi: "Viết mỗi kim loại đã dùng lên một tờ giấy dán và dán theo thứ tự khả năng phản ứng." },
            { en: "Compare with other groups and agree a class order. Does it match the oxygen and water results?", vi: "So sánh với các nhóm khác và thống nhất thứ tự của lớp. Nó có khớp kết quả với oxygen và nước không?" },
            { en: "Add notes for the metals you could not use (sodium, gold, silver, calcium, potassium).", vi: "Thêm giấy cho các kim loại không được dùng (sodium, vàng, bạc, calcium, potassium)." },
            { en: "Make a poster of your list with diagrams of the reactions with oxygen, water and/or dilute acids.", vi: "Làm áp phích danh sách của em, kèm hình vẽ các phản ứng với oxygen, nước và/hoặc acid loãng." }
          ], ideas: [6] },
          { q: [
            { en: "1 Which was the most reactive metal you used? 2 How did you decide which metal was least reactive?", vi: "1 Kim loại nào em dùng hoạt động mạnh nhất? 2 Em quyết định kim loại yếu nhất thế nào?" },
            { en: "How did the three investigations help you put the metals in order?", vi: "Ba thí nghiệm đã giúp em xếp thứ tự các kim loại thế nào?" }
          ] },

          { h: { en: "Project: working with chemicals safely", vi: "Dự án: làm việc an toàn với hóa chất" } },
          { key: { en: "In the laboratory there are hazards and ==rules that keep you safe==.",
                   vi: "Trong phòng thí nghiệm có nhiều mối nguy và ==quy tắc giữ an toàn cho em==." }, ideas: [7] },
          { pts: [
            { en: "Every day you do quick risk assessments – crossing a street, making a hot drink, cutting vegetables.", vi: "Hằng ngày em vẫn đánh giá rủi ro nhanh – khi qua đường, pha đồ uống nóng, thái rau." },
            { en: "In groups of three or four, find all the unsafe things in the book's laboratory picture and say why each is unsafe.", vi: "Theo nhóm 3–4 bạn, tìm mọi việc làm không an toàn trong tranh phòng thí nghiệm của sách và nói vì sao." },
            { en: "Then guide new learners: a poem or song, a guide book, a short play or a poster – try an original idea.", vi: "Sau đó hướng dẫn các bạn mới: bài thơ hay bài hát, sổ tay, vở kịch ngắn hay áp phích – hãy thử ý tưởng độc đáo." }
          ], ideas: [7] }
        ],
        extend: [
          { src: 0, icon: "🧂", tag: { en: "Words", vi: "Từ ngữ" },
            q: { en: "Is 'salt' only the salt we eat?", vi: "‘Muối’ chỉ là muối ăn thôi sao?" },
            a: { en: "No – in chemistry salts are a whole group: magnesium chloride, zinc chloride, calcium chloride… Table salt is ==sodium chloride==.",
                 vi: "Không – trong hóa học, muối là cả một nhóm chất: magnesium chloride, zinc chloride, calcium chloride… Muối ăn là ==sodium chloride==." } },
          { src: 1, icon: "🥒", tag: { en: "Health", vi: "Sức khỏe" },
            q: { en: "Why not keep pickles in an aluminium pot?", vi: "Vì sao không để dưa muối trong nồi nhôm?" },
            a: { en: "Acid in vinegar, lemon juice or pickles ==reacts with the metal==: it damages the pot and puts metal into the food.",
                 vi: "Acid trong giấm, nước chanh hay dưa muối ==phản ứng với kim loại==: làm hỏng nồi và đưa kim loại vào thức ăn." } },
          { src: 2, icon: "🌧️", tag: { en: "Environment", vi: "Môi trường" },
            q: { en: "What does acid rain do to metal?", vi: "Mưa acid làm gì kim loại?" },
            a: { en: "Near industrial areas, acid rain makes metal roofs, iron railings and statues ==corrode faster==, because metals react with acid.",
                 vi: "Gần khu công nghiệp, mưa acid làm mái tôn, lan can sắt và tượng kim loại ==bị ăn mòn nhanh hơn==, vì kim loại phản ứng với acid." } },
          { src: 3, icon: "🧪", tag: { en: "Lab tip", vi: "Mẹo phòng thí nghiệm" },
            q: { en: "Why use dilute acid, not concentrated?", vi: "Vì sao dùng acid loãng chứ không dùng acid đặc?" },
            a: { en: "Concentrated acid is far more corrosive: the reaction could be too violent and ==cause bad burns==.",
                 vi: "Acid đặc ăn mòn mạnh hơn nhiều: phản ứng có thể quá mãnh liệt và ==gây bỏng nặng==." } }
        ]
      }
    }
  });
})();

// 📖 Book pages — Unit 5 Materials and cycles on Earth (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 152–189; diagrams drawn for this game after the book's labelled diagrams, tables and graphs.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: o.a = anchor (middle by default), o.w = bold, o.s = font size, o.c = colour, o.tr = transform
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + (o.c || "currentColor") + "\"" +
      (o.w ? " font-weight=\"bold\"" : "") + (o.s ? " font-size=\"" + o.s + "\"" : "") + (o.tr ? " transform=\"" + o.tr + "\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" + t(tx, ty, en, vi, { a: anchor });
  }
  function line(x1, y1, x2, y2, c, w, dash) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (c || "currentColor") + "\" stroke-width=\"" + (w || 1) + "\"" + (dash ? " stroke-dasharray=\"" + dash + "\"" : "") + "/>";
  }
  function rect(x, y, w, h, fill, o) {
    o = o || {};
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\"" + (o.rx ? " rx=\"" + o.rx + "\"" : "") + " fill=\"" + fill + "\" stroke=\"" + (o.s || "currentColor") + "\" stroke-width=\"" + (o.sw || 0.7) + "\"/>";
  }
  function circ(cx, cy, r, fill, o) {
    o = o || {};
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" stroke=\"" + (o.s || "currentColor") + "\" stroke-width=\"" + (o.sw || 0.7) + "\"" + (o.dash ? " stroke-dasharray=\"" + o.dash + "\"" : "") + "/>";
  }
  function path(d, fill, o) {
    o = o || {};
    return "<path d=\"" + d + "\" fill=\"" + fill + "\" stroke=\"" + (o.s || "currentColor") + "\" stroke-width=\"" + (o.sw || 0.7) + "\"" + (o.op ? " opacity=\"" + o.op + "\"" : "") + "/>";
  }
  // an arrow from (x1,y1) to (x2,y2) with a filled head
  function arrow(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 6, col = c || "currentColor";
    var p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + " " + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + " " + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return line(x1, y1, x2, y2, col, w || 1.2) + "<path d=\"M" + x2 + " " + y2 + " L" + p1 + " L" + p2 + " Z\" fill=\"" + col + "\"/>";
  }
  // a slice of a pie chart from percent p0 to p1, starting at the top and going clockwise
  function pie(cx, cy, r, p0, p1, fill) {
    function pt(p) { var a = (p * 3.6 - 90) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); }
    return path("M" + cx + " " + cy + " L" + pt(p0) + " A" + r + " " + r + " 0 " + (p1 - p0 > 50 ? 1 : 0) + " 1 " + pt(p1) + " Z", fill, { s: "#555" });
  }
  var RED = "#e2463c", BLUE = "#3b82f6", GREY = "#a3abb8", GOLD = "#e0b63a";
  // a particle with a sign on it
  function particle(x, y, r, fill, sign) { return circ(x, y, r, fill, { s: "#444" }) + (sign ? t(x, y + 3, sign, sign, { c: "#fff", w: 1, s: r * 1.3 }) : ""); }

  // ---------- 5.1 ----------
  var figHelium = svg("0 0 300 175",
    circ(150, 88, 60, "none", { dash: "3 3", s: "#8a94a6" }) +
    particle(143, 80, 8, GREY) + particle(157, 82, 8, GREY) + particle(141, 95, 8, RED, "+") + particle(155, 97, 8, RED, "+") +
    particle(150, 28, 5, BLUE) + particle(108, 131, 5, BLUE) +
    lab(135, 78, 62, 58, "neutron", "neutron", "end") + lab(133, 96, 62, 100, "proton", "proton", "end") + lab(103, 133, 62, 148, "electron", "electron", "end") +
    line(168, 72, 172, 72, "currentColor", 0.8) + line(172, 72, 172, 106, "currentColor", 0.8) + line(168, 106, 172, 106, "currentColor", 0.8) + lab(172, 89, 238, 89, "nucleus", "hạt nhân") +
    t(150, 170, "A helium atom: 2 protons, 2 neutrons, 2 electrons", "Nguyên tử helium: 2 proton, 2 neutron, 2 electron", { s: 9 }));

  var e = "";
  [[80, 50], [125, 40], [65, 90], [105, 75], [150, 85], [85, 125], [120, 110], [140, 135], [100, 150], [160, 60]].forEach(function (p) { e += particle(p[0], p[1], 7, BLUE, "−"); });
  var figPudding = svg("0 0 280 170",
    circ(110, 88, 72, "#f28b7d", { s: "#c0392b", sw: 1.2 }) + e +
    lab(160, 36, 190, 26, "positively", "vật chất", "start") + t(193, 40, "charged matter", "mang điện dương", { a: "start" }) +
    lab(166, 86, 192, 100, "electrons", "các electron", "start") + lab(147, 134, 192, 100, "", "", "start").replace(/<text[^>]*><\/text>/, ""));

  var figGoldFoil = svg("0 0 420 150",
    rect(10, 55, 45, 40, "#7a5cc7", { s: "#4b3590" }) + t(32, 47, "particle source", "nguồn phát hạt") +
    line(55, 68, 345, 68, "#d6408f", 1.4) + line(55, 75, 345, 75, "#d6408f", 1.4) + line(55, 82, 345, 82, "#d6408f", 1.4) +
    rect(170, 40, 8, 70, GOLD, { s: "#8a6d1a" }) + t(174, 32, "gold foil", "lá vàng") +
    rect(345, 40, 14, 70, "#e5e7eb", { s: "#555" }) + t(352, 126, "particle detector", "tấm đầu dò hạt") +
    t(282, 96, "most pass straight through", "phần lớn đi thẳng qua", { c: "#b02f73" }) +
    arrow(178, 72, 245, 22, "#b4532f") + arrow(178, 79, 238, 122, "#b4532f") + t(300, 18, "a few deflected (about 1 in 8000)", "vài hạt bị lệch (khoảng 1 trên 8000)", { c: "#b4532f" }) +
    arrow(170, 77, 108, 118, RED) + t(95, 134, "a rare particle bounces back", "hiếm hoi có hạt bật ngược lại", { c: RED }));

  var ee = "";
  [[110, 22], [160, 45], [52, 80], [175, 100], [130, 118], [80, 140]].forEach(function (p) { ee += particle(p[0], p[1], 5, BLUE); });
  var figRutherford = svg("0 0 260 170",
    circ(110, 82, 72, "none", { dash: "3 3", s: "#8a94a6" }) + circ(110, 82, 13, RED, { s: "#9a2a20" }) +
    t(104, 80, "+", "+", { c: "#fff", w: 1 }) + t(116, 80, "+", "+", { c: "#fff", w: 1 }) + t(110, 92, "+", "+", { c: "#fff", w: 1 }) + ee +
    lab(123, 82, 192, 70, "dense nucleus", "hạt nhân đặc", "start") + lab(180, 100, 196, 112, "electrons", "các electron", "start") +
    t(205, 20, "mostly empty space", "phần lớn là khoảng trống", { c: "#8a94a6" }) +
    t(110, 166, "Rutherford's model of the atom", "Mô hình nguyên tử của Rutherford", { s: 9 }));

  // ---------- 5.2 ----------
  var figCarat = svg("0 0 420 104",
    rect(15, 10, 90, 50, "#c9a08f") + rect(115, 10, 90, 50, "#d3a98a") + rect(215, 10, 90, 50, "#c9a75a") + rect(315, 10, 90, 50, "#e8c34a") +
    t(60, 74, "8 carat", "8 cara", { w: 1 }) + t(160, 74, "14 carat", "14 cara", { w: 1 }) + t(260, 74, "18 carat", "18 cara", { w: 1 }) + t(360, 74, "24 carat (pure gold)", "24 cara (vàng nguyên chất)", { w: 1 }) +
    arrow(60, 99, 360, 99, "#8a6d1a", 1) + t(210, 91, "slightly coppery → yellow-gold", "hơi ánh đồng → vàng óng", { s: 9, c: "#8a6d1a" }));

  function gem(x, fill, en, vi) {
    return path("M" + (x - 26) + " 32 L" + (x - 16) + " 18 L" + (x + 16) + " 18 L" + (x + 26) + " 32 L" + x + " 70 Z", fill, { s: "#555", sw: 1 }) +
      line(x - 26, 32, x + 26, 32, "#555", 0.7) + line(x - 8, 32, x, 70, "#555", 0.5) + line(x + 8, 32, x, 70, "#555", 0.5) + t(x, 90, en, vi);
  }
  var figDiamonds = svg("0 0 360 100",
    gem(50, "#f4f9ff", "pure diamond", "kim cương tinh khiết") + gem(140, "#f5e663", "yellow diamond", "kim cương vàng") +
    gem(230, "#5b8def", "blue diamond", "kim cương xanh lam") + gem(320, "#57b86a", "green diamond", "kim cương xanh lục"));

  var figSeaPies = svg("0 0 420 190",
    t(70, 22, "seawater", "nước biển", { w: 1 }) + pie(70, 100, 55, 3.5, 100, "#7fb6ee") + pie(70, 100, 55, 0, 3.5, "#ffffff") +
    t(70, 118, "water 96.5%", "nước 96.5%", { c: "#0b2f5c" }) + lab(75, 52, 118, 40, "salts 3.5%", "muối 3.5%", "start") +
    line(76, 47, 172, 70, "#8a94a6", 0.8, "3 3") +
    t(205, 178, "salts from seawater", "muối từ nước biển", { w: 1 }) +
    pie(205, 110, 50, 0, 68, "#eef4ff") + pie(205, 110, 50, 68, 82.6, "#e8a6d6") + pie(205, 110, 50, 82.6, 94, "#5bb38a") + pie(205, 110, 50, 94, 97.1, "#c9b6e6") + pie(205, 110, 50, 97.1, 100, "#f08a5d") +
    t(198, 136, "sodium chloride", "sodium chloride") + t(198, 148, "68%", "68%") +
    rect(272, 70, 9, 9, "#e8a6d6") + t(285, 78, "magnesium chloride 14.6%", "magnesium chloride 14.6%", { a: "start" }) +
    rect(272, 90, 9, 9, "#5bb38a") + t(285, 98, "sodium sulfate 11.4%", "sodium sulfate 11.4%", { a: "start" }) +
    rect(272, 110, 9, 9, "#c9b6e6") + t(285, 118, "calcium chloride 3.1%", "calcium chloride 3.1%", { a: "start" }) +
    rect(272, 130, 9, 9, "#f08a5d") + t(285, 138, "other salts 2.9%", "các muối khác 2.9%", { a: "start" }) +
    t(340, 162, "68/100 × 35 = 23.8 g", "68/100 × 35 = 23.8 g", { w: 1, c: "#b4532f" }));

  var figEvap = svg("0 0 300 190",
    path("M20 166 L140 166 L130 141 L30 141 Z", "#e5e7eb") + rect(55, 148, 50, 12, "#fff") + t(80, 157, "250 g", "250 g", { s: 9 }) + rect(40, 135, 80, 6, "#9aa3b2") +
    path("M50 112 L110 112 L100 134 L60 134 Z", "#fff") + path("M55 120 L105 120 L100 134 L60 134 Z", "#9fd0f0", { s: "#3b82c4" }) +
    t(80, 182, "top pan balance", "cân điện tử") + lab(100, 116, 100, 100, "evaporating basin", "bát sứ bay hơi", "above") +
    line(175, 72, 275, 72, "#5b6475", 2.5) + line(186, 72, 178, 170, "#5b6475", 2.5) + line(264, 72, 272, 170, "#5b6475", 2.5) +
    path("M205 52 L255 52 L246 70 L214 70 Z", "#fff") + path("M209 60 L251 60 L246 70 L214 70 Z", "#9fd0f0", { s: "#3b82c4" }) + path("M200 70 L260 70 L230 78 Z", "none", { s: "#b08d57", sw: 1.4 }) +
    rect(224, 112, 12, 52, "#9aa3b2", { s: "#5b6475" }) + rect(208, 164, 44, 6, "#9aa3b2", { s: "#5b6475" }) + path("M223 112 L230 84 L237 112 Z", "#5aa9e6", { s: "#3b82c4" }) +
    lab(212, 74, 168, 40, "pipe-clay triangle", "tam giác sứ", "end") + t(230, 184, "Bunsen burner", "đèn Bunsen") + lab(266, 74, 280, 60, "tripod", "kiềng ba chân", "above"));

  var figBurette = svg("0 0 260 210",
    rect(20, 192, 110, 8, "#cfd5dd") + rect(35, 18, 5, 174, "#cfd5dd") + line(40, 70, 85, 70, "#5b6475", 3) +
    rect(85, 12, 8, 124, "#fff") + rect(86, 40, 6, 94, "#e0f2fe", { s: "#e0f2fe" }) + rect(83, 136, 12, 5, "#5b6475", { s: "#5b6475" }) + line(89, 141, 89, 152, "currentColor", 1) +
    path("M82 154 L96 154 L96 164 L113 191 L65 191 L82 164 Z", "#fff") + path("M74 178 L104 178 L113 191 L65 191 Z", "#3b82f6", { s: "#1d4ed8" }) +
    lab(93, 28, 132, 28, "burette", "burette (ống chia độ)") + lab(92, 85, 132, 85, "sulfuric acid", "sulfuric acid") +
    lab(100, 166, 132, 160, "conical flask", "bình tam giác") + lab(106, 184, 132, 180, "sodium hydroxide and", "sodium hydroxide và") + t(135, 194, "universal indicator", "chất chỉ thị vạn năng", { a: "start" }));

  var figLimewater = svg("0 0 300 200",
    rect(120, 72, 20, 112, "#fff", { rx: 8 }) + rect(121, 112, 18, 70, "#dbeafe", { rx: 7, s: "#dbeafe" }) + rect(124, 170, 12, 10, "#10b981", { s: "#047857" }) +
    circ(126, 130, 1.5, "#fff", { s: "#8a94a6" }) + circ(133, 145, 1.5, "#fff", { s: "#8a94a6" }) + circ(128, 158, 1.5, "#fff", { s: "#8a94a6" }) +
    rect(117, 58, 26, 15, "#d97706", { s: "#92400e" }) +
    path("M130 58 V34 H212 V150", "none", { sw: 3 }) +
    rect(202, 90, 20, 92, "#fff", { rx: 8 }) + rect(203, 136, 18, 44, "#e0f2fe", { rx: 7, s: "#e0f2fe" }) +
    lab(117, 64, 108, 64, "rubber bung", "nút cao su", "end") + lab(120, 92, 108, 92, "boiling tube", "ống nghiệm lớn", "end") +
    lab(121, 128, 108, 128, "hydrochloric acid", "hydrochloric acid", "end") + lab(124, 176, 108, 176, "copper carbonate", "copper carbonate", "end") +
    lab(212, 50, 228, 50, "delivery tube", "ống dẫn khí") + lab(222, 104, 232, 104, "test tube", "ống nghiệm") + lab(221, 158, 232, 158, "limewater", "nước vôi trong"));

  // ---------- 5.3 ----------
  function cloud(x, y, fill) { return path("M" + (x - 20) + " " + (y + 8) + " a10 10 0 0 1 4 -16 a13 13 0 0 1 24 -4 a10 10 0 0 1 12 20 Z", fill || "#e5e7eb", { s: "#8a94a6" }); }
  var figWeather = svg("0 0 420 100",
    rect(30, 12, 10, 42, "#fff", { rx: 5 }) + circ(35, 58, 8, RED, { s: "#9a2a20" }) + rect(33, 30, 4, 28, RED, { s: RED }) + t(35, 88, "temperature", "nhiệt độ") +
    path("M98 20 q-9 14 0 18 q9 -4 0 -18 Z", "#5aa9e6", { s: "#3b82c4" }) + path("M112 34 q-9 14 0 18 q9 -4 0 -18 Z", "#5aa9e6", { s: "#3b82c4" }) + t(105, 88, "humidity", "độ ẩm") +
    cloud(175, 30, "#cbd5e1") + line(165, 46, 161, 58, "#3b82c4", 1.5) + line(175, 46, 171, 58, "#3b82c4", 1.5) + line(185, 46, 181, 58, "#3b82c4", 1.5) + t(175, 88, "precipitation", "lượng mưa") +
    cloud(240, 32) + cloud(256, 44, "#f1f5f9") + t(245, 88, "cloudiness", "mây") +
    path("M295 40 Q315 22 335 40 Q315 58 295 40 Z", "#fff") + circ(315, 40, 6, "#5b6475", { s: "#5b6475" }) + line(292, 60, 338, 60, "#8a94a6", 2, "6 4") + line(296, 66, 334, 66, "#8a94a6", 2, "6 4") + t(315, 88, "visibility", "tầm nhìn xa") +
    path("M365 28 H395 q10 0 8 -9", "none", { sw: 1.6 }) + path("M360 40 H405", "none", { sw: 1.6 }) + path("M365 52 H392 q10 0 8 9", "none", { sw: 1.6 }) + t(385, 88, "wind", "gió"));

  var figTimescale = svg("0 0 420 100",
    t(10, 18, "weather", "thời tiết", { a: "start", w: 1, c: "#2a8a8a" }) + rect(80, 8, 60, 14, "#9ee0d6", { s: "#2a8a8a" }) +
    t(150, 19, "changes in minutes, hours, days or weeks", "đổi trong vài phút, vài giờ, vài ngày hay vài tuần", { a: "start" }) +
    t(10, 58, "climate", "khí hậu", { a: "start", w: 1, c: "#b4532f" }) + rect(80, 48, 320, 14, "#f6c9b4", { s: "#b4532f" }) +
    t(240, 59, "average weather over more than 30 years", "thời tiết trung bình trong hơn 30 năm") +
    arrow(80, 84, 405, 84, "currentColor", 1) + t(80, 97, "now", "bây giờ", { s: 9 }) + t(400, 97, "30+ years", "hơn 30 năm", { s: 9, a: "end" }));

  var zones = [["#ffffff", "Polar", "Cực", "very cold and dry all year", "rất lạnh và khô quanh năm"],
    ["#4caf50", "Temperate", "Ôn đới", "cold winters and mild summers", "đông lạnh, hè ôn hòa"],
    ["#f2e33a", "Arid", "Khô hạn", "hot and dry all year", "nóng và khô quanh năm"],
    ["#e8457a", "Tropical", "Nhiệt đới", "hot and wet all year", "nóng và ẩm ướt quanh năm"],
    ["#f08c2e", "Mediterranean", "Địa Trung Hải", "mild winters and hot, dry summers", "đông ôn hòa, hè nóng và khô"],
    ["#a89f86", "Mountains/tundra/taiga", "Núi cao/đài nguyên/rừng taiga", "very cold all year", "rất lạnh quanh năm"]];
  var zb = t(40, 14, "Climate zone", "Đới khí hậu", { a: "start", w: 1 }) + t(200, 14, "Description of climate", "Mô tả khí hậu", { a: "start", w: 1 }) + line(10, 20, 410, 20, "currentColor", 0.8);
  zones.forEach(function (z, i) {
    var y = 26 + i * 24;
    zb += rect(14, y + 3, 14, 14, z[0], { s: "#555" }) + (z[1] === "Mountains/tundra/taiga" ? rect(14, y + 3, 7, 14, "#5b4bb5", { s: "#555" }) : "") +
      t(40, y + 14, z[1], z[2], { a: "start" }) + t(200, y + 14, z[3], z[4], { a: "start" }) + line(10, y + 21, 410, y + 21, "#cbd5e1", 0.6);
  });
  var figZones = svg("0 0 420 172", zb);

  // ---------- 5.4 ----------
  function cap(cx, cy, r, h, top) {
    var w = Math.sqrt(r * r - (r - h) * (r - h)).toFixed(1), y = top ? cy - r + h : cy + r - h;
    return path("M" + (cx - w) + " " + y + " A" + r + " " + r + " 0 0 " + (top ? 1 : 0) + " " + (cx + +w) + " " + y + " Z", "#ffffff", { s: "#8fb3d1" });
  }
  var figPoles = svg("0 0 320 150",
    circ(80, 70, 52, "#9fd0f0", { s: "#3b82c4" }) + cap(80, 70, 52, 9, true) + cap(80, 70, 52, 11, false) +
    circ(240, 70, 52, "#9fd0f0", { s: "#3b82c4" }) + cap(240, 70, 52, 30, true) + cap(240, 70, 52, 24, false) +
    t(80, 13, "North Pole", "Cực Bắc", { s: 9 }) + t(80, 133, "South Pole", "Cực Nam", { s: 9 }) +
    t(80, 147, "interglacial period", "thời kì gian băng", { w: 1, c: "#b4532f" }) + t(240, 147, "glacial period", "thời kì băng hà", { w: 1, c: "#3b82c4" }) +
    t(80, 74, "ice only near the Poles", "băng chỉ ở gần hai cực", { s: 8.5 }) + t(240, 74, "ice spreads further", "băng lan rộng hơn", { s: 8.5 }));

  // average global temperature over the last 2500 million years, after the book's graph
  function GX(m) { return (50 + (2500 - m) * 0.14).toFixed(1); }
  function GY(T) { return (185 - (T - 5) * 8).toFixed(1); }
  var gpts = [[2400, 10.8], [2300, 10.2], [2200, 10], [2100, 10.4], [1900, 11.5], [1700, 12.2], [1500, 12.4], [1300, 12.2], [1100, 11.3], [900, 10.4], [800, 10], [700, 10.2],
    [620, 11], [580, 18], [550, 23.2], [520, 23.4], [490, 20], [470, 12], [455, 10.3], [445, 12], [430, 20], [415, 23], [395, 23], [375, 20], [360, 12], [340, 10.3], [300, 10],
    [270, 10.5], [255, 20], [245, 24], [225, 23.3], [205, 20], [190, 16.5], [175, 20], [160, 23.3], [100, 23.5], [60, 23], [30, 18], [15, 12.5], [0, 13]];
  var gb = line(50, 185, 405, 185, "currentColor", 1.2) + line(50, 185, 50, 20, "currentColor", 1.2);
  [2500, 2000, 1500, 1000, 500, 0].forEach(function (m) { gb += line(GX(m), 185, GX(m), 189, "currentColor", 1) + t(GX(m), 198, String(m), String(m), { s: 9 }); });
  [5, 10, 15, 20, 25].forEach(function (T) { gb += line(46, GY(T), 50, GY(T), "currentColor", 1) + t(43, +GY(T) + 3, String(T), String(T), { s: 9, a: "end" }); });
  gb += path("M" + gpts.map(function (p) { return GX(p[0]) + " " + GY(p[1]); }).join(" L"), "none", { s: BLUE, sw: 1.6 });
  [[2200, 19, "middle", 140], [800, 19, "middle", 140], [460, 8, "end", 128], [320, 19, "start", 118], [12, 8, "end", 120]].forEach(function (a) {
    var x = +GX(a[0]); gb += arrow(x, 24, x, a[3], BLUE, 1.2) + t(a[2] === "end" ? x + 4 : a[2] === "start" ? x - 4 : x, a[1], "ice age", "kỉ băng hà", { s: 9, a: a[2], c: "#1d4ed8" });
  });
  gb += t(228, 209, "Millions of years ago", "Triệu năm trước", { s: 9 }) + t(405, 209, "today", "ngày nay", { s: 9, a: "end" }) +
    t(12, 102, "Average global temperature in °C", "Nhiệt độ trung bình toàn cầu (°C)", { s: 9, tr: "rotate(-90 12 102)" });
  var figIceAges = svg("0 0 420 214", gb);

  var figGlacier = svg("0 0 420 150",
    path("M10 30 L190 125 L190 140 L10 140 Z", "#d6c7a8", { s: "#8a6a3a" }) + path("M10 18 Q60 30 110 70 Q150 100 175 118 L190 125 L10 30 Z", "#e6f3fb", { s: "#7fb8de" }) +
    circ(95, 58, 9, "#8a94a6", { s: "#555" }) + arrow(40, 22, 120, 66, "#3b82c4", 1.4) +
    t(60, 12, "glacier: a river of ice", "sông băng: dòng sông băng", { c: "#1d4ed8" }) + lab(100, 66, 118, 100, "rock carried along", "đá bị mang theo", "below") +
    arrow(198, 75, 228, 75, "currentColor", 1.4) + t(213, 66, "ice melts", "băng tan", { s: 9 }) +
    path("M235 30 L415 125 L415 140 L235 140 Z", "#d6c7a8", { s: "#8a6a3a" }) + circ(350, 85, 10, "#8a94a6", { s: "#555" }) +
    line(285, 58, 300, 68, "#555", 0.8) + line(290, 56, 305, 66, "#555", 0.8) + line(296, 54, 311, 64, "#555", 0.8) +
    lab(354, 76, 360, 50, "boulder left behind", "tảng đá bị bỏ lại", "above") + lab(298, 62, 270, 44, "scratches", "vết xước", "above"));

  function PY(d) { return Math.round((20 + d * 0.19) * 10) / 10; }
  var pb = line(30, PY(0), 30, PY(1000), "currentColor", 1);
  [0, 200, 400, 600, 800, 1000].forEach(function (d) { pb += line(26, PY(d), 30, PY(d), "currentColor", 1) + t(23, +PY(d) + 3, String(d), String(d), { s: 8, a: "end" }); });
  [[0, 290, "#e7c9c3", "#f4b6a6", "interglacial: mainly lowland forest", "gian băng: chủ yếu rừng đồng bằng"],
    [290, 545, "#6f8ea8", "#a9d3ee", "glacial: cold, subalpine plants", "băng hà: lạnh, cây cận núi cao"],
    [545, 880, "#a8322c", "#f4b6a6", "interglacial: warm climate forest", "gian băng: rừng khí hậu ấm"],
    [880, 1000, "#6f8ea8", "#a9d3ee", "glacial: cold, glacier nearby", "băng hà: lạnh, gần sông băng"]].forEach(function (b) {
    pb += rect(110, PY(b[0]), 185, PY(b[1]) - PY(b[0]), b[3], { s: "none" }) + rect(40, PY(b[0]), 20, PY(b[1]) - PY(b[0]), b[2], { s: "#555" }) +
      t(116, (+PY(b[0]) + +PY(b[1])) / 2 + 3, b[4], b[5], { a: "start", s: 9 });
  });
  [[285, "14 500"], [545, "75 000"], [880, "127 000"]].forEach(function (y) { pb += lab(60, PY(y[0]), 66, PY(y[0]), y[1], y[1]); });
  pb += t(0, 12, "Depth (cm)", "Độ sâu (cm)", { a: "start", s: 6.5 }) + t(50, 12, "Core", "Lõi", { s: 8 }) + t(68, 12, "Years ago", "Năm trước", { a: "start", s: 8 }) + t(200, 12, "Climate cycle", "Chu kì khí hậu", { s: 8 });
  var figPeat = svg("0 0 300 216", pb);

  // ---------- 5.5 ----------
  var figAtmos = svg("0 0 420 185",
    pie(100, 90, 55, 0, 1, "#2e8b57") + pie(100, 90, 55, 1, 5, "#9fd0f0") + pie(100, 90, 55, 5, 100, "#f2c6b8") +
    t(95, 100, "95%", "95%") + t(95, 112, "carbon dioxide", "carbon dioxide") +
    lab(108, 38, 150, 22, "4% water vapour", "4% hơi nước", "start") + lab(101, 36, 62, 22, "traces", "lượng rất nhỏ", "end") +
    t(100, 160, "Earth's early atmosphere", "Khí quyển ban đầu của Trái Đất", { w: 1 }) + t(100, 175, "surface: above 400 °C", "bề mặt: trên 400 °C", { s: 9, c: "#b4532f" }) +
    pie(310, 90, 55, 0, 1, "#2e8b57") + pie(310, 90, 55, 1, 22, "#eeeaf7") + pie(310, 90, 55, 22, 100, "#fbf1b0") +
    t(330, 62, "21%", "21%") + t(330, 74, "oxygen", "oxygen") + t(292, 112, "78%", "78%") + t(292, 124, "nitrogen", "nitrogen") +
    lab(311, 36, 360, 22, "traces", "lượng rất nhỏ", "start") +
    t(310, 160, "Earth's atmosphere today", "Khí quyển ngày nay", { w: 1 }) + t(310, 175, "surface: 20 °C", "bề mặt: 20 °C", { s: 9, c: "#2a8a8a" }));

  function box(x, y, w, en, vi, fill) { return rect(x, y, w, 24, fill || "#eef6fb", { rx: 4 }) + t(x + w / 2, y + 15.5, en, vi, { s: 9 }); }
  var figCarbon = svg("0 0 420 180",
    box(150, 8, 120, "carbon dioxide in the air", "carbon dioxide trong không khí", "#e5e7eb") +
    box(20, 70, 120, "living things", "sinh vật", "#dcfce7") + box(150, 70, 120, "dead organisms rot", "sinh vật chết thối rữa") +
    rect(282, 70, 134, 24, "#fde2d4", { rx: 4 }) + t(349, 85, "burning fuels, making cement", "đốt nhiên liệu, làm xi măng", { s: 8 }) +
    box(20, 136, 120, "shells → limestone", "vỏ → đá vôi", "#f5f0e1") + box(150, 136, 120, "fossil fuels: coal, oil", "nhiên liệu hóa thạch: than, dầu", "#f5f0e1") +
    arrow(160, 32, 95, 68, "#2e8b57", 1.3) + t(102, 44, "photosynthesis", "quang hợp", { s: 9, c: "#2e8b57", a: "end" }) +
    arrow(140, 82, 148, 82, "currentColor", 1.2) + arrow(225, 70, 225, 34, "#2a8a8a", 1.3) + t(230, 54, "recycled", "quay vòng", { s: 9, c: "#2a8a8a", a: "start" }) +
    arrow(80, 94, 80, 134, "currentColor", 1.2) + arrow(110, 94, 180, 134, "currentColor", 1.2) +
    arrow(255, 136, 320, 96, "currentColor", 1.2) + arrow(350, 70, 272, 26, RED, 1.3) + t(340, 40, "released", "giải phóng", { s: 9, c: RED, a: "start" }) +
    t(145, 174, "carbon locked up", "carbon bị giữ lại", { s: 9, w: 1, c: "#8a6d1a" }));

  var figGreenhouse = svg("0 0 420 200",
    circ(-40, 100, 175, "#9fd0f0", { s: "#7fb8de" }) + circ(-40, 100, 150, "#b9905a", { s: "#8a6a3a" }) + circ(400, 172, 34, "#ffd84a", { s: "#f59e0b" }) +
    arrow(370, 162, 110, 118, RED, 1.3) + line(370, 156, 135, 92, RED, 1.3) + arrow(135, 92, 182, 32, RED, 1.3) +
    arrow(109, 108, 132, 70, RED, 1.3) + arrow(132, 70, 104, 56, RED, 1.3) + arrow(132, 70, 150, 10, RED, 1.3) +
    t(250, 148, "1", "1", { w: 1, c: RED, s: 12 }) + t(190, 30, "2", "2", { w: 1, c: RED, s: 12 }) + t(112, 88, "3", "3", { w: 1, c: RED, s: 12 }) +
    t(112, 54, "4", "4", { w: 1, c: RED, s: 12 }) + t(158, 14, "5", "5", { w: 1, c: RED, s: 12 }) +
    t(40, 110, "Earth", "Trái Đất", { w: 1 }) + lab(122, 160, 160, 186, "atmosphere", "khí quyển", "start") + t(400, 128, "Sun", "Mặt Trời", { w: 1 }));

  function bottle(x) {
    return path("M" + (x - 22) + " 150 V95 L" + (x - 9) + " 70 V60 H" + (x + 9) + " V70 L" + (x + 22) + " 95 V150 Z", "#eef6fb", { s: "#5b6475" }) +
      rect(x - 10, 50, 20, 11, RED, { s: "#9a2a20" }) + line(x, 10, x + 3, 140, "#5b6475", 2) + rect(x + 1, 122, 4, 18, RED, { s: RED });
  }
  var figBottles = svg("0 0 300 185",
    bottle(120) + bottle(190) + rect(169, 142, 42, 7, "#9fd0f0", { s: "#9fd0f0" }) + bottle(260) +
    lab(120, 16, 92, 16, "thermometer", "nhiệt kế", "end") + lab(112, 52, 92, 44, "modelling clay", "đất nặn", "end") + lab(98, 110, 92, 110, "plastic bottle", "chai nhựa", "end") +
    t(120, 166, "extra", "thêm", { s: 9 }) + t(120, 178, "carbon dioxide", "carbon dioxide", { s: 9 }) + t(190, 166, "extra water", "thêm nước", { s: 9 }) + t(260, 166, "normal air", "không khí thường", { s: 9 }));

  var figRenew = svg("0 0 420 120",
    line(70, 75, 70, 20, "currentColor", 2) + path("M70 20 L66 -6 L74 -6 Z", "#e5e7eb").replace("-6 L74 -6", "0 L74 0") + path("M70 20 L94 30 L92 36 Z", "#e5e7eb") + path("M70 20 L46 30 L48 36 Z", "#e5e7eb") + circ(70, 20, 3, "#fff") +
    rect(150, 40, 120, 35, "#9fd0f0", { s: "#3b82c4" }) + rect(205, 25, 10, 50, "#9aa3b2", { s: "#5b6475" }) + arrow(180, 55, 240, 55, "#1d4ed8", 1.2) +
    path("M310 70 L330 40 L390 40 L370 70 Z", "#1e3a8a", { s: "#0f172a" }) + line(320, 55, 380, 55, "#93c5fd", 0.6) + line(350, 40, 350, 70, "#93c5fd", 0.6) + circ(400, 15, 9, "#ffd84a", { s: "#f59e0b" }) +
    t(70, 94, "wind", "gió", { w: 1 }) + t(70, 108, "only when the wind blows", "chỉ khi có gió", { s: 9 }) +
    t(210, 94, "tidal", "thủy triều", { w: 1 }) + t(210, 108, "only at certain times", "chỉ vào một số giờ", { s: 9 }) +
    t(350, 94, "solar", "mặt trời", { w: 1 }) + t(350, 108, "only when the Sun shines", "chỉ khi trời nắng", { s: 9 }));

  var S = {};
  // ======================= 5.1 =======================
  S["5.1"] = {
    defs: {
      "atoms": { en: "the tiny particles that every substance is made of; far too small to see without the strongest microscopes", vi: "những hạt cực nhỏ tạo nên mọi chất; nhỏ đến mức chỉ thấy được bằng kính hiển vi mạnh nhất" },
      "sub-atomic particles": { en: "the even smaller particles an atom is made of: protons, neutrons and electrons", vi: "những hạt còn nhỏ hơn tạo nên nguyên tử: proton, neutron và electron" },
      "protons": { en: "particles in the nucleus with a positive electrical charge", vi: "hạt trong hạt nhân, mang điện tích dương" },
      "neutrons": { en: "particles in the nucleus with no electrical charge; same mass as a proton", vi: "hạt trong hạt nhân, không mang điện; khối lượng bằng proton" },
      "electrons": { en: "tiny particles with a negative charge that move around the nucleus; they have almost no mass", vi: "hạt rất nhỏ mang điện âm, chuyển động quanh hạt nhân; hầu như không có khối lượng" },
      "nucleus": { en: "the centre of an atom, where the protons and neutrons are packed together", vi: "phần trung tâm của nguyên tử, nơi proton và neutron dồn sát vào nhau" },
      "electrical charge": { en: "a property of a particle: positive (+), negative (−) or none", vi: "một tính chất của hạt: dương (+), âm (−) hoặc không mang điện" },
      "electrostatic attraction": { en: "the pull between a positive charge and a negative charge", vi: "lực hút giữa điện tích dương và điện tích âm" },
      "deflected": { en: "pushed off course: the direction of a moving particle has changed", vi: "bị lệch hướng: hướng đi của hạt đang chuyển động bị thay đổi" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "Three cups of different sizes are full of water. Would their masses be exactly the same, nearly the same or very different?", vi: "Ba cốc to nhỏ khác nhau đều đựng đầy nước. Khối lượng của chúng giống hệt nhau, gần bằng nhau hay khác hẳn nhau?" }, ideas: [0] },
      { pts: [{ en: "Talk about it with a partner and give reasons for your choice.", vi: "Thảo luận với bạn và nêu lí do cho lựa chọn của em." }], ideas: [0] },
      { h: { en: "Atoms", vi: "Nguyên tử" } },
      { key: { en: "**Atoms** are so small that only the most powerful microscopes ever made can show them.", vi: "**Nguyên tử (atoms)** nhỏ đến mức chỉ những kính hiển vi mạnh nhất từng được chế tạo mới thấy được." }, ideas: [0] },
      { pts: [
        { en: "'Atom' comes from a Greek word meaning 'cannot be split'.", vi: "Từ «atom» bắt nguồn từ một từ Hy Lạp nghĩa là «không thể chia cắt»." },
        { en: "All the atoms of one element are the same; ==different elements have different atoms==.", vi: "Mọi nguyên tử của một nguyên tố đều giống nhau; ==các nguyên tố khác nhau có nguyên tử khác nhau==." }], ideas: [0] },
      { h: { en: "What is an atom like?", vi: "Nguyên tử trông như thế nào?" } },
      { key: { en: "An atom is built from even smaller **sub-atomic particles**: **protons**, **neutrons** and **electrons**.", vi: "Nguyên tử được tạo từ các **hạt dưới nguyên tử (sub-atomic particles)** nhỏ hơn nữa: **proton (protons)**, **neutron (neutrons)** và **electron (electrons)**." }, ideas: [1] },
      { pts: [{ en: "These particles are arranged in a similar way in every atom.", vi: "Các hạt này được sắp xếp theo cách tương tự nhau trong mọi nguyên tử." }], ideas: [1] },
      { pts: [
        { en: "The protons and neutrons are packed closely together in the centre: they form the **nucleus** of the atom.", vi: "Proton và neutron dồn sát nhau ở tâm: chúng tạo thành **hạt nhân (nucleus)** của nguyên tử." },
        { en: "Careful: the nucleus of an atom is not the nucleus of a cell!", vi: "Cẩn thận: hạt nhân của nguyên tử không phải là nhân của tế bào!" },
        { en: "The electrons ==move around the nucleus==.", vi: "Các electron ==chuyển động quanh hạt nhân==." }], ideas: [2] },
      { fig: { svg: figHelium, caption: { en: "A helium atom", vi: "Một nguyên tử helium" } } },
      { pts: [
        { en: "The three kinds of particle have different properties.", vi: "Ba loại hạt có tính chất khác nhau." },
        { en: "Protons and neutrons have the same mass, much more than electrons. Electrons have ==almost no mass==.", vi: "Proton và neutron có khối lượng bằng nhau, lớn hơn electron rất nhiều. Electron ==hầu như không có khối lượng==." }], ideas: [3] },
      { pts: [
        { en: "Protons have a positive **electrical charge**, neutrons have no charge and electrons have a negative charge.", vi: "Proton mang **điện tích (electrical charge)** dương, neutron không mang điện, electron mang điện tích âm." },
        { en: "The negative charge of one electron is exactly as big as the positive charge of one proton.", vi: "Điện tích âm của một electron có độ lớn đúng bằng điện tích dương của một proton." }], ideas: [4] },
      { pts: [{ en: "There is a lot of empty space between the parts of an atom – ==truly empty, with nothing in it at all==.", vi: "Giữa các phần của nguyên tử có rất nhiều khoảng trống – ==trống thật sự, hoàn toàn không có gì==." }], ideas: [5] },
      { p: { en: "Positive and negative charges pull on each other. This **electrostatic attraction** between the positive protons and the negative electrons is what holds each atom together.", vi: "Điện tích dương và điện tích âm hút nhau. **Lực hút tĩnh điện (electrostatic attraction)** giữa proton mang điện dương và electron mang điện âm chính là thứ giữ mỗi nguyên tử lại với nhau." }, ideas: [6] },
      { q: [
        { en: "Which sub-atomic particle has a positive electrical charge?", vi: "Hạt dưới nguyên tử nào mang điện tích dương?" },
        { en: "Which sub-atomic particle has the least mass?", vi: "Hạt dưới nguyên tử nào có khối lượng nhỏ nhất?" },
        { en: "Which sub-atomic particles make up the nucleus?", vi: "Những hạt dưới nguyên tử nào tạo nên hạt nhân?" },
        { en: "An electron's charge is exactly as big as a proton's, but negative. What is the overall charge of the helium atom in the diagram?", vi: "Điện tích của electron có độ lớn bằng của proton nhưng âm. Điện tích tổng của nguyên tử helium trong hình là bao nhiêu?" },
        { en: "How are individual atoms held together?", vi: "Từng nguyên tử được giữ lại với nhau bằng cách nào?" }] },
      { h: { en: "How did scientists come up with this model of the structure of the atom?", vi: "Các nhà khoa học đã xây dựng mô hình cấu tạo nguyên tử này như thế nào?" } },
      { key: { en: "Today's model of the atom grew from the ideas of many scientists all over the world.", vi: "Mô hình nguyên tử ngày nay hình thành từ ý tưởng của nhiều nhà khoa học trên khắp thế giới." }, ideas: [7] },
      { pts: [
        { en: "In the late 1890s the British scientist J. J. Thompson discovered the electron.", vi: "Cuối thập niên 1890, nhà khoa học người Anh J. J. Thompson tìm ra electron." },
        { en: "In his model, electrons were scattered all through a ball of positively charged matter.", vi: "Trong mô hình của ông, các electron nằm rải rác khắp một khối vật chất mang điện dương." },
        { en: "It is called the 'plum pudding model': the particles are spread at random, like fruit in a cake or pudding.", vi: "Nó được gọi là «mô hình bánh pudding mận»: các hạt nằm ngẫu nhiên, như trái cây trong bánh." }], ideas: [7] },
      { fig: { svg: figPudding, caption: { en: "J. J. Thompson's model of the atom", vi: "Mô hình nguyên tử của J. J. Thompson" } } },
      { pts: [
        { en: "Ernest Rutherford, one of Thompson's students, came from New Zealand. He discovered the proton in 1909 and the nucleus in 1911.", vi: "Ernest Rutherford, một học trò của Thompson, quê ở New Zealand. Ông tìm ra proton năm 1909 và hạt nhân năm 1911." },
        { en: "In his famous gold foil experiment he fired fast particles, smaller than an atom, at very thin gold foil.", vi: "Trong thí nghiệm lá vàng nổi tiếng, ông bắn những hạt chuyển động nhanh, nhỏ hơn nguyên tử, vào một lá vàng rất mỏng." },
        { en: "Most went straight through. Only about 1 in 8000 were **deflected** (their direction changed), and a rare one bounced back.", vi: "Phần lớn đi thẳng qua. Chỉ khoảng 1 trên 8000 hạt **bị lệch hướng (deflected)** (hướng đi bị đổi), và hiếm hoi có hạt bật ngược lại." }], ideas: [8] },
      { fig: { svg: figGoldFoil, wide: true, caption: { en: "Rutherford's gold foil experiment", vi: "Thí nghiệm lá vàng của Rutherford" } } },
      { pts: [
        { en: "From this, Rutherford decided gold atoms are ==mostly empty space==, with their particles packed into a dense nucleus at the centre.", vi: "Từ đó Rutherford cho rằng nguyên tử vàng ==phần lớn là khoảng trống==, các hạt dồn vào một hạt nhân đặc ở tâm." },
        { en: "James Chadwick also worked with Rutherford and Thompson. In 1932 he proved that neutrons exist.", vi: "James Chadwick cũng làm việc cùng Rutherford và Thompson. Năm 1932 ông chứng minh neutron tồn tại." }], ideas: [9] },
      { fig: { svg: figRutherford, caption: { en: "Rutherford's model of the atom", vi: "Mô hình nguyên tử của Rutherford" } } },
      { pts: [
        { en: "After a discovery, scientists write about what they did and what they think it means.", vi: "Sau một phát hiện, các nhà khoa học viết về điều họ đã làm và ý nghĩa của nó." },
        { en: "Complicated work may need many scientists, often in different countries, working together: this is collaboration.", vi: "Công trình phức tạp có thể cần nhiều nhà khoa học, thường ở nhiều nước, cùng làm: đó là hợp tác." },
        { en: "Other scientists check the findings, try to repeat the experiments and look for mistakes or wrong conclusions: this is peer review.", vi: "Các nhà khoa học khác kiểm tra kết quả, thử lặp lại thí nghiệm, tìm lỗi sai hay kết luận sai: đó là bình duyệt." },
        { en: "Fair peer review: more than one reviewer, enough observations to support the conclusions, and reviewers not influenced by the authors.", vi: "Bình duyệt công bằng: nhiều hơn một người duyệt, đủ quan sát để ủng hộ kết luận, và người duyệt không bị tác giả gây ảnh hưởng." }], ideas: [10] },
      { pts: [
        { en: "Each scientist builds on the ideas and discoveries of others. Thompson, Rutherford and Chadwick all won Nobel prizes.", vi: "Mỗi nhà khoa học xây dựng trên ý tưởng và phát hiện của người khác. Thompson, Rutherford và Chadwick đều đoạt giải Nobel." },
        { en: "There is still a lot we do not know: scientists worldwide use the Large Hadron Collider in Switzerland to learn more about matter.", vi: "Vẫn còn nhiều điều chưa biết: các nhà khoa học khắp thế giới dùng Máy va chạm Hadron Lớn ở Thụy Sĩ để tìm hiểu thêm về vật chất." }], ideas: [11] },
      { q: [
        { en: "How is Thompson's model different from the one scientists use today?", vi: "Mô hình của Thompson khác mô hình các nhà khoa học dùng ngày nay ở điểm nào?" },
        { en: "Who discovered the electron, and when?", vi: "Ai tìm ra electron, vào lúc nào?" },
        { en: "Who proved that the neutron exists, and when?", vi: "Ai chứng minh neutron tồn tại, vào lúc nào?" },
        { en: "What two things did Rutherford discover about the structure of the atom?", vi: "Rutherford đã phát hiện hai điều gì về cấu tạo nguyên tử?" },
        { en: "How is Rutherford's model different from today's model?", vi: "Mô hình của Rutherford khác mô hình ngày nay ở điểm nào?" }] },
      { h: { en: "Activity 5.1.1: An atomic timeline", vi: "Hoạt động 5.1.1: Đường thời gian về nguyên tử" } },
      { key: { en: "In a group of three, make a time line of the discoveries that led to today's model of the atom.", vi: "Theo nhóm ba người, làm một đường thời gian các phát hiện dẫn tới mô hình nguyên tử ngày nay." }, ideas: [11] },
      { pts: [
        { en: "Research J. J. Thompson, Ernest Rutherford and James Chadwick: where and when they worked, and some personal details.", vi: "Tìm hiểu J. J. Thompson, Ernest Rutherford và James Chadwick: họ làm việc ở đâu, khi nào, và vài thông tin cá nhân." },
        { en: "Think: how does using a model help you to understand the structure of the atom?", vi: "Suy nghĩ: dùng mô hình giúp em hiểu cấu tạo nguyên tử như thế nào?" }], ideas: [11] }
    ],
    extend: [
      { src: 0, icon: "🔬", tag: { en: "Inside a proton", vi: "Bên trong proton" }, q: { en: "Are protons and neutrons made of anything smaller?", vi: "Proton và neutron có được tạo từ thứ gì nhỏ hơn không?" }, a: { en: "Yes – each is made of ==3 even tinier particles called quarks==. Quarks were found with particle accelerators like the Large Hadron Collider.", vi: "Có – mỗi hạt gồm ==3 hạt còn nhỏ hơn gọi là quark==. Quark được tìm ra nhờ các máy gia tốc như Máy va chạm Hadron Lớn." } },
      { src: 1, icon: "🏅", tag: { en: "History", vi: "Lịch sử" }, q: { en: "Was his name really 'Thompson'?", vi: "Tên ông thật sự là «Thompson» à?" }, a: { en: "His real name was Joseph John ==Thomson, with no 'p'==. He won the Nobel Prize in Physics in 1906; Rutherford won it for Chemistry in 1908 and Chadwick for Physics in 1935.", vi: "Tên thật của ông là Joseph John ==Thomson, không có chữ «p»==. Ông nhận Nobel Vật lí năm 1906; Rutherford nhận Nobel Hóa học năm 1908, Chadwick nhận Nobel Vật lí năm 1935." } },
      { src: 2, icon: "🏟️", tag: { en: "Size", vi: "Kích thước" }, q: { en: "How empty is an atom, really?", vi: "Nguyên tử trống rỗng đến mức nào?" }, a: { en: "If the nucleus were a football, the atom would be as big as ==a whole stadium==. An electron is about 1840 times lighter than a proton. In Vietnamese books: p, n and e.", vi: "Nếu hạt nhân to bằng quả bóng đá thì nguyên tử to cỡ ==cả một sân vận động==. Electron nhẹ hơn proton khoảng 1840 lần. Trong SGK KHTN kí hiệu là p, n, e." } },
      { src: 3, icon: "🎯", tag: { en: "Experiment", vi: "Thí nghiệm" }, q: { en: "Why did some particles bounce back from the gold?", vi: "Vì sao có hạt bật ngược lại khỏi lá vàng?" }, a: { en: "They were positive alpha particles that came very close to the ==tiny, dense, positive nucleus== and were pushed away. In 1913 Niels Bohr improved the model: electrons move in shells around the nucleus.", vi: "Đó là hạt alpha mang điện dương, bay đến rất gần ==hạt nhân nhỏ, đặc, mang điện dương== nên bị đẩy ra. Năm 1913 Niels Bohr cải tiến mô hình: electron chuyển động trên các lớp quanh hạt nhân." } }
    ]
  };

  // ======================= 5.2 =======================
  S["5.2"] = {
    defs: {
      "carat": { en: "the measure of how pure gold is: the number of parts of gold out of 24; 24 carat is pure gold", vi: "đơn vị đo độ tinh khiết của vàng: số phần vàng trên 24 phần; 24 cara là vàng nguyên chất" },
      "translucent": { en: "lets light pass through it", vi: "cho ánh sáng đi qua" },
      "suggest": { en: "to put forward an idea that might work, using what you know", vi: "đưa ra một ý tưởng có thể đúng, dựa trên điều em biết" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "What does it mean when a substance is pure?", vi: "Một chất tinh khiết nghĩa là gì?" }, ideas: [0] },
      { pts: [
        { en: "Which are pure substances: sodium chloride, oxygen, seawater, gold, orange juice, copper oxide, silver nitrate, soil, black ink, potassium?", vi: "Chất nào tinh khiết: sodium chloride, oxygen, nước biển, vàng, nước cam, copper oxide, silver nitrate, đất, mực đen, potassium?" },
        { en: "Which of them are elements, which are mixtures and which are compounds? Answer alone, then check with a partner.", vi: "Trong đó, chất nào là nguyên tố, hỗn hợp, hợp chất? Tự trả lời trước rồi kiểm tra với bạn." }], ideas: [0] },
      { h: { en: "Pure elements", vi: "Nguyên tố tinh khiết" } },
      { key: { en: "In a pure element ==every atom is exactly the same==, just one type of atom: pure gold is only gold atoms.", vi: "Trong một nguyên tố tinh khiết ==mọi nguyên tử giống hệt nhau==, chỉ một loại nguyên tử: vàng nguyên chất chỉ có nguyên tử vàng." }, ideas: [0] },
      { pts: [
        { en: "Gold is usually marked when you buy it: 24 **carat** means pure gold, while 18 or 9 carat gold is an alloy.", vi: "Vàng khi mua thường có ghi dấu: 24 **cara (carat)** là vàng nguyên chất, còn vàng 18 hay 9 cara là hợp kim." },
        { en: "The carat number is a measure of purity: ==the more gold, the higher the purity==.", vi: "Số cara là thước đo độ tinh khiết: ==càng nhiều vàng, độ tinh khiết càng cao==." }], ideas: [1] },
      { pts: [
        { en: "18 carat gold has 18 parts of gold out of 24; the other 6 parts are metals such as silver or copper.", vi: "Vàng 18 cara có 18 phần vàng trên 24 phần; 6 phần còn lại là kim loại khác như bạc hoặc đồng." },
        { en: "Percentage purity = 18/24 × 100 = 75%, so 18 carat gold is 75% gold.", vi: "Phần trăm độ tinh khiết = 18/24 × 100 = 75%, vậy vàng 18 cara có 75% là vàng." },
        { en: "Samples of 8, 14, 18 and 24 carat gold change colour from slightly coppery to yellow-gold.", vi: "Các mẫu vàng 8, 14, 18 và 24 cara đổi màu từ hơi ánh đồng sang vàng óng." }], ideas: [2] },
      { fig: { svg: figCarat, wide: true, caption: { en: "Gold of different carats", vi: "Vàng với số cara khác nhau" } } },
      { pts: [
        { en: "Silver is marked with the number of parts per thousand that are silver: a 925 ring has 925 silver atoms in 1000, and 75 of another metal.", vi: "Bạc được ghi số phần bạc trên một nghìn phần: nhẫn ghi 925 có 925 nguyên tử bạc trên 1000, và 75 nguyên tử kim loại khác." },
        { en: "925/1000 × 100 = 92.5%, so the ring is 92.5% pure silver.", vi: "925/1000 × 100 = 92.5%, vậy chiếc nhẫn là bạc tinh khiết 92.5%." },
        { en: "Silver marked 900 is of lower purity than silver marked 925.", vi: "Bạc ghi 900 có độ tinh khiết thấp hơn bạc ghi 925." }], ideas: [3] },
      { pts: [
        { en: "Diamonds are made of the element carbon, with the carbon atoms arranged in a particular way.", vi: "Kim cương được tạo từ nguyên tố carbon, các nguyên tử carbon xếp theo một cách đặc biệt." },
        { en: "A pure diamond contains no other elements. It is colourless and **translucent** – it lets light through.", vi: "Kim cương tinh khiết không chứa nguyên tố nào khác. Nó không màu và **trong mờ (translucent)** – cho ánh sáng đi qua." }], ideas: [4] },
      { pts: [
        { en: "When atoms of other elements take the place of some carbon atoms, the diamond becomes coloured.", vi: "Khi nguyên tử của nguyên tố khác thay chỗ một số nguyên tử carbon, kim cương sẽ có màu." },
        { en: "A few carbon atoms per million replaced by nitrogen give a yellow diamond; some replaced by boron give a blue one.", vi: "Vài nguyên tử carbon trong một triệu bị thay bằng nitrogen cho kim cương vàng; một số bị thay bằng boron cho kim cương xanh lam." },
        { en: "Rarest of all is green: one carbon atom in every 1000 replaced by nitrogen, nickel or hydrogen.", vi: "Hiếm nhất là kim cương xanh lục: cứ 1000 nguyên tử carbon có một nguyên tử bị thay bằng nitrogen, nickel hoặc hydrogen." }], ideas: [5] },
      { fig: { svg: figDiamonds, caption: { en: "Diamonds of different colours", vi: "Kim cương với các màu khác nhau" } } },
      { q: [
        { en: "What percentage of 9 carat gold is gold?", vi: "Vàng 9 cara có bao nhiêu phần trăm là vàng?" },
        { en: "What percentage of silver is in silver marked 900?", vi: "Bạc ghi 900 chứa bao nhiêu phần trăm bạc?" },
        { en: "Which element mixed with carbon in diamonds makes them blue?", vi: "Nguyên tố nào lẫn với carbon làm kim cương có màu xanh lam?" },
        { en: "Which elements may make a diamond green?", vi: "Những nguyên tố nào có thể làm kim cương có màu xanh lục?" }] },
      { h: { en: "Seawater", vi: "Nước biển" } },
      { key: { en: "Seawater is water with various salts in it, such as sodium chloride.", vi: "Nước biển là nước có hòa tan nhiều loại muối, như sodium chloride." }, ideas: [6] },
      { pts: [
        { en: "To get sodium chloride from seawater, you can evaporate off the water.", vi: "Muốn lấy sodium chloride từ nước biển, có thể làm bay hơi hết nước." },
        { en: "In some countries seawater fills flat, shallow areas called beds and the Sun's heat evaporates it – like the salt fields of Nha Trang, Vietnam.", vi: "Ở một số nước, nước biển được cho tràn vào các ô phẳng, nông gọi là ruộng muối và nhiệt Mặt Trời làm nước bay hơi – như ruộng muối ở Nha Trang, Việt Nam." }], ideas: [6] },
      { pts: [
        { en: "1000 g of seawater contains about 35 g (3.5%) of salts.", vi: "1000 g nước biển chứa khoảng 35 g (3.5%) muối." },
        { en: "About 68% of those salts is sodium chloride; the rest is magnesium chloride, sodium sulfate, calcium chloride and other salts.", vi: "Khoảng 68% số muối đó là sodium chloride; phần còn lại là magnesium chloride, sodium sulfate, calcium chloride và các muối khác." },
        { en: "Mass of sodium chloride in 1000 g of seawater = 68/100 × 35 = 23.8 g.", vi: "Khối lượng sodium chloride trong 1000 g nước biển = 68/100 × 35 = 23.8 g." },
        { en: "So the salt you get is only ==68% sodium chloride==; to make it pure, the other salts must be removed.", vi: "Vậy muối thu được chỉ có ==68% là sodium chloride==; muốn tinh khiết phải loại bỏ các muối khác." }], ideas: [7] },
      { fig: { svg: figSeaPies, wide: true, caption: { en: "The salts in 1000 g of seawater", vi: "Các muối trong 1000 g nước biển" } } },
      { pts: [{ en: "Salts are compounds made from acids, and the name shows which acid: sodium chloride comes from hydrochloric acid, sodium sulfate from sulfuric acid.", vi: "Muối là hợp chất tạo từ acid, tên muối cho biết acid nào: sodium chloride tạo từ hydrochloric acid, sodium sulfate từ sulfuric acid." }], ideas: [8] },
      { q: [
        { en: "Make a table showing the percentages of the salts found in seawater.", vi: "Lập bảng phần trăm các muối có trong nước biển." },
        { en: "What mass of magnesium chloride would you expect in the seawater sample?", vi: "Em dự đoán trong mẫu nước biển có bao nhiêu gam magnesium chloride?" }] },
      { h: { en: "Think like a scientist: Finding the mass of salts in seawater", vi: "Tư duy như nhà khoa học: Tìm khối lượng muối trong nước biển" } },
      { key: { en: "Weigh some seawater, evaporate the water, then weigh the salts that are left.", vi: "Cân một lượng nước biển, làm bay hơi nước, rồi cân phần muối còn lại." }, ideas: [9] },
      { pts: [
        { en: "You need: evaporating basin, tongs, Bunsen burner, tripod, pipe-clay triangle, safety glasses, top pan balance and a seawater sample.", vi: "Dụng cụ: bát sứ bay hơi, kẹp, đèn Bunsen, kiềng ba chân, tam giác sứ, kính bảo hộ, cân điện tử và mẫu nước biển." },
        { en: "1 Read the method, think about the risks and write a risk assessment. 2 Find the mass of the evaporating basin on the balance.", vi: "1 Đọc kĩ cách làm, nghĩ về các nguy cơ và viết bản đánh giá rủi ro. 2 Cân bát sứ trên cân điện tử." },
        { en: "3 Add some seawater and find its mass. 4 Heat it until it starts to spit, then take it off the heat and let the rest evaporate.", vi: "3 Cho nước biển vào và tìm khối lượng của nó. 4 Đun đến khi bắt đầu bắn tóe, nhấc ra khỏi lửa để phần nước còn lại tự bay hơi." },
        { en: "5 When no water is left and the basin is cool, find the mass of the salts.", vi: "5 Khi không còn nước và bát đã nguội, cân để tìm khối lượng muối." }], ideas: [9] },
      { fig: { svg: figEvap, caption: { en: "Weighing, then evaporating the seawater", vi: "Cân, rồi làm bay hơi nước biển" } } },
      { q: [
        { en: "What mass of salts did you get, and what percentage of the seawater is that?", vi: "Em thu được bao nhiêu gam muối, và đó là bao nhiêu phần trăm của nước biển?" },
        { en: "About 68% of sea salt is sodium chloride: estimate the mass of sodium chloride in your sample. Is it what you expected? If not, why not?", vi: "Khoảng 68% muối biển là sodium chloride: ước tính khối lượng sodium chloride trong mẫu. Có như em dự đoán không? Nếu không, vì sao?" },
        { en: "What difficulties did you have and how did you deal with them? What safety measures did you use?", vi: "Em gặp khó khăn gì và xử lí thế nào? Em đã dùng biện pháp an toàn nào?" }] },
      { h: { en: "Pure products", vi: "Sản phẩm tinh khiết" } },
      { key: { en: "Scientists often need a ==pure product==: impurities in a medicine could stop it working or harm the patient.", vi: "Các nhà khoa học thường cần ==sản phẩm tinh khiết==: tạp chất trong thuốc có thể làm thuốc mất tác dụng hoặc gây hại cho người bệnh." }, ideas: [10] },
      { pts: [
        { en: "Some simple reactions make just one product: magnesium + oxygen → magnesium oxide.", vi: "Một số phản ứng đơn giản chỉ tạo một sản phẩm: magnesium + oxygen → magnesium oxide." },
        { en: "Others make more than one: silver nitrate + sodium chloride → sodium nitrate + silver chloride.", vi: "Có phản ứng tạo nhiều sản phẩm: silver nitrate + sodium chloride → sodium nitrate + silver chloride." },
        { en: "sulfuric acid + sodium hydroxide → sodium sulfate + water; barium chloride + sodium sulfate → barium sulfate + sodium chloride", vi: "sulfuric acid + sodium hydroxide → sodium sulfate + water; barium chloride + sodium sulfate → barium sulfate + sodium chloride" },
        { en: "lead nitrate + potassium iodide → potassium nitrate + lead iodide", vi: "lead nitrate + potassium iodide → potassium nitrate + lead iodide" },
        { en: "copper carbonate + hydrochloric acid → copper chloride + water + carbon dioxide", vi: "copper carbonate + hydrochloric acid → copper chloride + water + carbon dioxide" },
        { en: "With more than one product they are mixed together, maybe with unused reactants too, so they must be separated and purified.", vi: "Khi có nhiều sản phẩm, chúng bị trộn lẫn, có khi lẫn cả chất phản ứng chưa dùng hết, nên phải tách và làm tinh khiết." }], ideas: [10] },
      { h: { en: "Think like a scientist: Reactions with more than one product", vi: "Tư duy như nhà khoa học: Phản ứng tạo nhiều sản phẩm" } },
      { key: { en: "Carry out some of these reactions, record what you see and **suggest** how the products could be separated.", vi: "Tiến hành một số phản ứng trên, ghi lại quan sát và **đề xuất (suggest)** cách tách các sản phẩm." }, ideas: [11] },
      { pts: [
        { en: "Wear safety glasses for every reaction, wash your hands after using chemicals and do a risk assessment for each reaction.", vi: "Luôn đeo kính bảo hộ, rửa tay sau khi dùng hóa chất và đánh giá rủi ro cho từng phản ứng." },
        { en: "Reaction 1: half fill a test tube with silver nitrate solution (an irritant) and slowly add sodium chloride solution.", vi: "Phản ứng 1: cho dung dịch silver nitrate (chất gây kích ứng) vào nửa ống nghiệm, thêm từ từ dung dịch sodium chloride." },
        { en: "Reaction 2: 20 cm³ of sodium hydroxide and a few drops of universal indicator in a conical flask; add sulfuric acid from a burette until neutralised.", vi: "Phản ứng 2: 20 cm³ sodium hydroxide và vài giọt chỉ thị vạn năng trong bình tam giác; nhỏ sulfuric acid từ burette đến khi trung hòa." },
        { en: "A burette is tricky: fill it carefully with a small funnel and ask for help – your teacher may demonstrate. Measure the reactants carefully.", vi: "Burette khó dùng: rót acid vào cẩn thận bằng phễu nhỏ và nhờ giúp đỡ – giáo viên có thể làm mẫu. Đo các chất phản ứng cẩn thận." }], ideas: [11] },
      { fig: { svg: figBurette, caption: { en: "Reaction 2: neutralising an alkali", vi: "Phản ứng 2: trung hòa một chất kiềm" } } },
      { pts: [
        { en: "Reaction 3: barium chloride solution (harmful if swallowed) with sodium sulfate solution.", vi: "Phản ứng 3: dung dịch barium chloride (có hại nếu nuốt) với dung dịch sodium sulfate." },
        { en: "Reaction 4: lead nitrate with potassium iodide; wash your hands after handling lead compounds.", vi: "Phản ứng 4: lead nitrate với potassium iodide; rửa tay sau khi dùng hợp chất chì." },
        { en: "Reaction 5: a few spatulas of copper carbonate (harmful) and hydrochloric acid in a boiling tube; pass the gas through a delivery tube into limewater.", vi: "Phản ứng 5: vài thìa copper carbonate (có hại) với hydrochloric acid trong ống nghiệm lớn; dẫn khí qua ống dẫn vào nước vôi trong." }], ideas: [11] },
      { fig: { svg: figLimewater, caption: { en: "Reaction 5: passing the gas into limewater", vi: "Phản ứng 5: dẫn khí vào nước vôi trong" } } },
      { q: [
        { en: "Record each reaction: write its word equation and your observations.", vi: "Ghi lại mỗi phản ứng: viết phương trình chữ và quan sát của em." },
        { en: "For each reaction, suggest how the products could be separated and purified.", vi: "Với mỗi phản ứng, hãy đề xuất cách tách và làm tinh khiết các sản phẩm." },
        { en: "What safety measures did you use? What does 'pure' mean, and how can you be sure a product is pure?", vi: "Em đã dùng biện pháp an toàn nào? «Tinh khiết» là gì, và làm sao chắc chắn sản phẩm tinh khiết?" }] }
    ],
    extend: [
      { src: 0, icon: "💍", tag: { en: "In Vietnam", vi: "Ở Việt Nam" }, q: { en: "What does 'vàng 9999' mean in a gold shop?", vi: "«Vàng 9999» ở tiệm vàng nghĩa là gì?" }, a: { en: "It is ==99.99% gold==. '18K' is 18 carat (75%). One chỉ of gold is 3.75 g, and one lượng (cây) is 10 chỉ = 37.5 g.", vi: "Đó là ==vàng 99.99%==. «18K» là 18 cara (75%). Một chỉ vàng nặng 3.75 g, một lượng (cây) bằng 10 chỉ = 37.5 g." } },
      { src: 1, icon: "💊", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "How pure must a medicine be?", vi: "Thuốc phải tinh khiết đến mức nào?" }, a: { en: "Very pure: a pharmacopoeia (the book of medicine standards) sets the ==most impurity allowed==. Diamonds can also be made in labs at very high pressure and temperature – adding boron makes blue ones.", vi: "Rất tinh khiết: Dược điển (sách tiêu chuẩn thuốc) quy định ==lượng tạp chất tối đa==. Kim cương cũng được chế tạo trong phòng thí nghiệm ở áp suất, nhiệt độ rất cao – thêm boron cho kim cương xanh." } },
      { src: 2, icon: "🧂", tag: { en: "In Vietnam", vi: "Ở Việt Nam" }, q: { en: "Where does Vietnam make sea salt?", vi: "Việt Nam làm muối biển ở đâu?" }, a: { en: "Famous salt fields are Sa Huỳnh (Quảng Ngãi), Hòn Khói (Khánh Hòa) and Bạc Liêu. Table salt is purified further: ==dissolved, filtered and crystallised again==.", vi: "Các ruộng muối nổi tiếng: Sa Huỳnh (Quảng Ngãi), Hòn Khói (Khánh Hòa), Bạc Liêu. Muối ăn được tinh chế thêm: ==hòa tan, lọc rồi kết tinh lại==." } }
    ]
  };

  // ======================= 5.3 =======================
  S["5.3"] = {
    defs: {
      "weather": { en: "the state of the atmosphere at a place and time, and how it changes over minutes, hours, days or weeks", vi: "trạng thái của khí quyển ở một nơi, một lúc, và sự thay đổi của nó qua từng phút, giờ, ngày hay tuần" },
      "atmosphere": { en: "the layer of gases around the Earth, above its surface", vi: "lớp khí bao quanh Trái Đất, phía trên bề mặt" },
      "humidity": { en: "how much water vapour there is in the air", vi: "lượng hơi nước có trong không khí" },
      "visibility": { en: "how far you can see clearly through the air", vi: "khoảng cách xa nhất có thể nhìn rõ qua không khí" },
      "climate": { en: "the average weather of a place over a long time, usually more than 30 years", vi: "thời tiết trung bình của một nơi trong thời gian dài, thường hơn 30 năm" },
      "statistics": { en: "numbers collected and summed up to show what is normal and what the range is", vi: "các số liệu được thu thập và tổng hợp để cho biết điều bình thường và khoảng biến đổi" },
      "meteorology": { en: "the study of weather", vi: "ngành học về thời tiết" },
      "climatology": { en: "the study of climate", vi: "ngành học về khí hậu" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "With a partner, write down as many weather words as you can – and be ready to explain what each one means.", vi: "Cùng bạn, viết càng nhiều từ về thời tiết càng tốt – và sẵn sàng giải thích nghĩa của từng từ." }, ideas: [0] },
      { h: { en: "What is weather?", vi: "Thời tiết là gì?" } },
      { key: { en: "**Weather** is the state of the **atmosphere** and how it changes from minute to minute, hour to hour, day to day or week to week.", vi: "**Thời tiết (weather)** là trạng thái của **khí quyển (atmosphere)** và sự thay đổi của nó từng phút, từng giờ, từng ngày hay từng tuần." }, ideas: [0] },
      { pts: [
        { en: "In some places the weather is much the same every day; in others it changes often.", vi: "Có nơi thời tiết gần như giống nhau mỗi ngày; có nơi thời tiết thay đổi thường xuyên." },
        { en: "'What is the weather like today?', 'How hot is it?', 'Will it rain tomorrow?' – weather questions think in the short term.", vi: "«Hôm nay trời thế nào?», «Nóng cỡ nào?», «Mai có mưa không?» – câu hỏi về thời tiết nghĩ trong thời gian ngắn." }], ideas: [0] },
      { pts: [
        { en: "We think of weather as a mix of temperature, **humidity**, precipitation, cloudiness, **visibility** and wind.", vi: "Thời tiết là sự kết hợp của nhiệt độ, **độ ẩm (humidity)**, lượng mưa, mây, **tầm nhìn xa (visibility)** và gió." },
        { en: "The book's photos: snow in Scotland, desert in Namibia, rain in New Zealand, cloud in Canada, a rainbow in Ireland, a storm in Bangladesh.", vi: "Ảnh trong sách: tuyết ở Scotland, sa mạc ở Namibia, mưa ở New Zealand, mây ở Canada, cầu vồng ở Ireland, bão ở Bangladesh." }], ideas: [1] },
      { fig: { svg: figWeather, wide: true, caption: { en: "What makes up the weather", vi: "Những yếu tố tạo nên thời tiết" } } },
      { pts: [
        { en: "Countries all over the world measure the weather carefully to predict what comes next, to see patterns and to keep records over time.", vi: "Các nước trên thế giới đo thời tiết cẩn thận để dự báo, tìm quy luật và lưu thông tin theo thời gian." },
        { en: "Snowstorms and heat waves affect transport, food production, the power homes need – and even what people buy in the shops.", vi: "Bão tuyết và nắng nóng ảnh hưởng tới giao thông, sản xuất lương thực, lượng điện các gia đình cần – và cả những thứ người ta mua." }], ideas: [2] },
      { q: [
        { en: "Describe the weather in each photograph, using as many words from Getting started as you can.", vi: "Mô tả thời tiết trong từng ảnh, dùng càng nhiều từ ở phần Khởi động càng tốt." },
        { en: "Why do scientists measure the weather so carefully?", vi: "Vì sao các nhà khoa học đo thời tiết cẩn thận như vậy?" }] },
      { h: { en: "Activity 5.3.1: Recording the weather", vi: "Hoạt động 5.3.1: Ghi lại thời tiết" } },
      { key: { en: "In a group, record the weather for at least a week.", vi: "Theo nhóm, ghi lại thời tiết trong ít nhất một tuần." }, ideas: [3] },
      { pts: [
        { en: "Discuss which weather features you can measure or observe, share them with the class, then list them.", vi: "Thảo luận những yếu tố thời tiết có thể đo hoặc quan sát, chia sẻ với lớp, rồi lập danh sách." },
        { en: "Decide how to collect the data and what equipment you need – perhaps lab equipment, or a camera to record cloud cover.", vi: "Quyết định cách thu thập số liệu và dụng cụ cần dùng – có thể là dụng cụ phòng thí nghiệm, hoặc máy ảnh để ghi lại lượng mây." },
        { en: "Prepare a results table and record your findings every day.", vi: "Chuẩn bị bảng kết quả và ghi lại mỗi ngày." }], ideas: [3] },
      { pts: [
        { en: "Take your readings at the ==same time each day==.", vi: "Đo vào ==cùng một giờ mỗi ngày==." },
        { en: "Measure the temperature in the shade, not in full Sun, with the thermometer bulb touching nothing but air.", vi: "Đo nhiệt độ trong bóng râm, không đo dưới nắng gắt; bầu nhiệt kế chỉ được chạm vào không khí." }], ideas: [4] },
      { q: [
        { en: "Why should readings be taken at the same time each day? Why is temperature measured in the shade?", vi: "Vì sao phải đo cùng một giờ mỗi ngày? Vì sao đo nhiệt độ trong bóng râm?" },
        { en: "Write a report on the week's weather and draw a line graph of the temperature.", vi: "Viết báo cáo về thời tiết trong tuần và vẽ đồ thị đường cho nhiệt độ." },
        { en: "Compare your readings with a classmate's and with national records. Are they different? Why? Is the comparison fair?", vi: "So sánh số đo với bạn cùng lớp và với số liệu quốc gia. Có khác không? Vì sao? So sánh như vậy có công bằng không?" }] },
      { h: { en: "Activity 5.3.2: Finding out about the weather", vi: "Hoạt động 5.3.2: Tìm hiểu về thời tiết" } },
      { key: { en: "Find weather information about one place from several sources, then judge how far you can trust each one.", vi: "Tìm thông tin thời tiết của một nơi từ nhiều nguồn, rồi đánh giá mức độ tin cậy của từng nguồn." }, ideas: [5] },
      { pts: [
        { en: "With a partner, choose a place anywhere in the world – a beach, mountains for skiing or somewhere to sail.", vi: "Cùng bạn chọn một nơi bất kì trên thế giới – bãi biển, núi trượt tuyết hay nơi chèo thuyền." },
        { en: "Find its sunshine hours, rain, wind and snow from travel websites, the national weather service, local weather watchers and past records.", vi: "Tìm số giờ nắng, lượng mưa, gió, tuyết từ trang web du lịch, cơ quan khí tượng quốc gia, người quan sát thời tiết địa phương và số liệu cũ." },
        { en: "Do all sources agree? Why not? Which is more reliable? Could one be biased, to make you want to visit?", vi: "Các nguồn có giống nhau không? Vì sao? Nguồn nào đáng tin hơn? Có nguồn nào thiên lệch, để em muốn đến đó?" },
        { en: "Present a poster or talk with the best time of year to visit, and say how much you trust each source.", vi: "Trình bày bằng áp phích hoặc bài nói, đề xuất thời điểm đẹp nhất để đến và cho biết em tin mỗi nguồn đến mức nào." }], ideas: [5] },
      { h: { en: "Weather or climate?", vi: "Thời tiết hay khí hậu?" } },
      { key: { en: "**Climate** is the weather of a place over a much longer time, usually more than 30 years.", vi: "**Khí hậu (climate)** là thời tiết của một nơi trong thời gian dài hơn nhiều, thường hơn 30 năm." }, ideas: [6] },
      { pts: [
        { en: "Weather can change in a few hours, or even minutes.", vi: "Thời tiết có thể thay đổi trong vài giờ, thậm chí vài phút." },
        { en: "Climate is the ==average weather== in an area, and it takes several years to change.", vi: "Khí hậu là ==thời tiết trung bình== của một vùng và phải nhiều năm mới thay đổi." }], ideas: [6] },
      { fig: { svg: figTimescale, wide: true, caption: { en: "Weather and climate: short time and long time", vi: "Thời tiết và khí hậu: thời gian ngắn và thời gian dài" } } },
      { pts: [{ en: "Climate information includes **statistics** of the weather: the normal weather of a place and the range of extreme weather there.", vi: "Thông tin khí hậu gồm **số liệu thống kê (statistics)** về thời tiết: thời tiết bình thường ở một nơi và khoảng thời tiết cực đoan ở đó." }], ideas: [7] },
      { pts: [
        { en: "Weather is affected by temperature, humidity, cloudiness and precipitation.", vi: "Thời tiết chịu ảnh hưởng của nhiệt độ, độ ẩm, mây và lượng mưa." },
        { en: "Climate is affected by two key factors: ==temperature and precipitation==.", vi: "Khí hậu chịu ảnh hưởng của hai yếu tố chính: ==nhiệt độ và lượng mưa==." }], ideas: [8] },
      { pts: [
        { en: "The study of weather is called **meteorology**.", vi: "Ngành nghiên cứu thời tiết gọi là **khí tượng học (meteorology)**." },
        { en: "The study of climate is called **climatology**.", vi: "Ngành nghiên cứu khí hậu gọi là **khí hậu học (climatology)**." }], ideas: [9] },
      { h: { en: "Climate zones", vi: "Các đới khí hậu" } },
      { key: { en: "The Earth has a few main climate zones, and each zone has its own characteristic climate.", vi: "Trái Đất có một số đới khí hậu chính, mỗi đới có khí hậu đặc trưng riêng." }, ideas: [10] },
      { pts: [
        { en: "The book's map colours the zones: polar, tundra, mountains, temperate, mediterranean, arid and tropical.", vi: "Bản đồ trong sách tô màu các đới: cực, đài nguyên, núi cao, ôn đới, Địa Trung Hải, khô hạn và nhiệt đới." },
        { en: "Polar: very cold and dry all year. Temperate: cold winters, mild summers. Arid: hot and dry all year.", vi: "Cực: rất lạnh và khô quanh năm. Ôn đới: đông lạnh, hè ôn hòa. Khô hạn: nóng và khô quanh năm." },
        { en: "Tropical: hot and wet all year. Mediterranean: mild winters, hot dry summers. Mountains/tundra/taiga: very cold all year.", vi: "Nhiệt đới: nóng và ẩm ướt quanh năm. Địa Trung Hải: đông ôn hòa, hè nóng khô. Núi cao/đài nguyên/rừng taiga: rất lạnh quanh năm." }], ideas: [10] },
      { fig: { svg: figZones, wide: true, caption: { en: "The climate zones and their climates", vi: "Các đới khí hậu và khí hậu của chúng" } } },
      { q: [
        { en: "Which climate zone do you live in?", vi: "Em sống ở đới khí hậu nào?" },
        { en: "Name two countries in the arid zone. (An atlas may help.)", vi: "Kể tên hai nước ở đới khô hạn. (Có thể dùng tập bản đồ.)" },
        { en: "Name two countries with areas of Mediterranean climate that are not near the Mediterranean Sea.", vi: "Kể tên hai nước có vùng khí hậu Địa Trung Hải nhưng không ở gần biển Địa Trung Hải." },
        { en: "Name three countries in the tropical zone.", vi: "Kể tên ba nước ở đới nhiệt đới." },
        { en: "How does the arid climate differ from the tropical one? And the temperate from the Mediterranean?", vi: "Khí hậu khô hạn khác khí hậu nhiệt đới thế nào? Ôn đới khác Địa Trung Hải thế nào?" },
        { en: "What do you notice about where the climate zones are found?", vi: "Em nhận thấy gì về sự phân bố của các đới khí hậu?" }] }
    ],
    extend: [
      { src: 0, icon: "🌡️", tag: { en: "Lab tip", vi: "Mẹo đo" }, q: { en: "Where do weather stations keep their thermometers?", vi: "Trạm khí tượng đặt nhiệt kế ở đâu?" }, a: { en: "In a ==white wooden box with slatted sides==, about 1.5–2 m above the ground, so the Sun never shines on them directly and they touch nothing hot.", vi: "Trong một ==hộp gỗ sơn trắng có khe thông gió== (lều khí tượng), cao khoảng 1.5–2 m so với mặt đất, để nắng không chiếu thẳng và nhiệt kế không chạm vật nóng." } },
      { src: 1, icon: "🌬️", tag: { en: "Instruments", vi: "Dụng cụ" }, q: { en: "Which instruments measure the weather?", vi: "Những dụng cụ nào đo thời tiết?" }, a: { en: "Thermometer (temperature), hygrometer (humidity), rain gauge (rainfall), anemometer and wind vane (wind speed and direction), barometer (air pressure).", vi: "Nhiệt kế (nhiệt độ), ẩm kế (độ ẩm), vũ kế (lượng mưa), phong kế và chong chóng gió (tốc độ, hướng gió), khí áp kế (áp suất không khí)." } },
      { src: 2, icon: "🇻🇳", tag: { en: "In Vietnam", vi: "Ở Việt Nam" }, q: { en: "What is Vietnam's climate?", vi: "Khí hậu Việt Nam thế nào?" }, a: { en: "Mostly a ==tropical monsoon climate==. The north has a cold winter, and Đà Lạt is cool all year because it is high up. Official forecasts come from the National Centre for Hydro-Meteorological Forecasting.", vi: "Chủ yếu là ==khí hậu nhiệt đới gió mùa==. Miền Bắc có mùa đông lạnh, Đà Lạt mát quanh năm vì ở trên cao. Dự báo chính thức do Trung tâm Dự báo Khí tượng Thủy văn Quốc gia đưa ra." } },
      { src: 3, icon: "💧", tag: { en: "Everyday", vi: "Đời sống" }, q: { en: "Why do walls 'sweat' in the north of Vietnam in spring?", vi: "Vì sao nhà cửa ở miền Bắc «đổ mồ hôi» vào mùa xuân?" }, a: { en: "Humidity is often given as relative humidity (%): the water vapour in the air compared with the most it can hold. In 'nồm' weather it is ==nearly 100%==, so water condenses on cool walls.", vi: "Độ ẩm thường đo bằng độ ẩm tương đối (%): lượng hơi nước so với lượng tối đa không khí chứa được. Khi trời nồm, độ ẩm ==gần 100%==, nên hơi nước ngưng tụ trên tường mát." } }
    ]
  };

  // ======================= 5.4 =======================
  S["5.4"] = {
    defs: {
      "glacial period": { en: "a very cold time when ice spreads far from the Poles and much of the Earth is frozen", vi: "thời kì rất lạnh khi băng lan xa khỏi hai cực và phần lớn Trái Đất bị đóng băng" },
      "interglacial period": { en: "a warmer time between two glacial periods, with permanent ice only near the Poles", vi: "thời kì ấm hơn nằm giữa hai thời kì băng hà, băng vĩnh cửu chỉ còn gần hai cực" },
      "cycle": { en: "a set of changes that happens again and again in the same order", vi: "một chuỗi thay đổi lặp đi lặp lại theo cùng một thứ tự" },
      "ice ages": { en: "long cold periods in Earth's history, each with glacial and interglacial periods", vi: "những thời kì lạnh dài trong lịch sử Trái Đất, mỗi thời kì gồm các thời kì băng hà và gian băng" },
      "boulder": { en: "a very big rock", vi: "tảng đá rất lớn" },
      "glaciers": { en: "rivers of ice that move slowly downhill, formed from snow pressed into ice over many years", vi: "những dòng băng chảy chậm xuống dốc, hình thành từ tuyết bị nén thành băng qua nhiều năm" },
      "peat bog": { en: "wet ground where dead plants decay very slowly and build up in layers of peat", vi: "vùng đất ẩm nơi xác thực vật phân hủy rất chậm và tích tụ thành các lớp than bùn" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "Yuka, a baby mammoth, was found frozen in eastern Siberia in 1977. She lived and died about 39 000 years ago.", vi: "Yuka, một con voi ma mút con, được tìm thấy đông cứng ở đông Siberia năm 1977. Nó sống và chết khoảng 39 000 năm trước." }, ideas: [0] },
      { pts: [
        { en: "There it is so cold that the lower layers of the soil stay frozen solid all year round.", vi: "Ở đó lạnh đến mức các lớp đất phía dưới đóng băng cứng quanh năm." },
        { en: "When Yuka lived it was even colder than now. With a partner, discuss why her body has lasted so long.", vi: "Khi Yuka còn sống, trời còn lạnh hơn bây giờ. Cùng bạn thảo luận: vì sao xác nó được giữ lâu như vậy?" }], ideas: [0] },
      { h: { en: "Ice sheets", vi: "Các khối băng lớn" } },
      { key: { en: "25 000 years ago, ice sheets covered far more of the world than they do today.", vi: "25 000 năm trước, các khối băng lớn phủ nhiều vùng trên thế giới hơn bây giờ rất nhiều." }, ideas: [1] },
      { pts: [
        { en: "While Yuka was alive, and for thousands of years after, the Earth was much colder than it is now.", vi: "Khi Yuka còn sống và hàng nghìn năm sau đó, Trái Đất lạnh hơn bây giờ rất nhiều." },
        { en: "The book's map shows ice over much of North America, northern Europe, Greenland, Antarctica and the south of the Andes.", vi: "Bản đồ trong sách cho thấy băng phủ phần lớn Bắc Mĩ, Bắc Âu, Greenland, Nam Cực và phía nam dãy Andes." },
        { en: "Activity 5.4.1: in a group of three or four, use an atlas to find where there is ice today and compare it with 25 000 years ago.", vi: "Hoạt động 5.4.1: theo nhóm 3–4 người, dùng tập bản đồ tìm nơi có băng ngày nay và so sánh với 25 000 năm trước." }], ideas: [1] },
      { q: [
        { en: "Name a part of the Earth that was covered with ice 25 000 years ago but is not covered now.", vi: "Kể tên một nơi từng bị băng phủ 25 000 năm trước nhưng nay không còn." },
        { en: "What do the parts of the Earth covered with ice today have in common?", vi: "Những nơi có băng phủ ngày nay có điểm gì chung?" }] },
      { h: { en: "Glacial and interglacial periods", vi: "Thời kì băng hà và thời kì gian băng" } },
      { key: { en: "Earth's climate swings between ==cold glacial periods== and ==warmer interglacial periods==.", vi: "Khí hậu Trái Đất dao động giữa ==thời kì băng hà lạnh== và ==thời kì gian băng ấm hơn==." }, ideas: [2, 3] },
      { pts: [
        { en: "The very cold period when Yuka lived lasted until about 10 000 years ago.", vi: "Thời kì rất lạnh khi Yuka sống kéo dài đến khoảng 10 000 năm trước." },
        { en: "So much of the Earth was frozen that it is called a **glacial period** – 'glacial' means 'frozen'.", vi: "Rất nhiều phần Trái Đất bị đóng băng nên nó được gọi là **thời kì băng hà (glacial period)** – «glacial» nghĩa là «đóng băng»." }], ideas: [2] },
      { pts: [
        { en: "Today the Earth is in an **interglacial period** – 'inter' means 'between'.", vi: "Ngày nay Trái Đất đang ở **thời kì gian băng (interglacial period)** – «inter» nghĩa là «ở giữa»." },
        { en: "Over the last 450 000 years the Earth's climate has cycled, or swung, between glacial and interglacial periods.", vi: "Trong 450 000 năm qua, khí hậu Trái Đất đã dao động qua lại giữa thời kì băng hà và gian băng." }], ideas: [3] },
      { pts: [
        { en: "In an interglacial period there is permanent ice only close to the North and South Poles.", vi: "Trong thời kì gian băng, băng vĩnh cửu chỉ có ở gần cực Bắc và cực Nam." },
        { en: "In a glacial period the ice spreads much further south from the North Pole and further north from the South Pole.", vi: "Trong thời kì băng hà, băng lan xa hơn nhiều về phía nam từ cực Bắc và về phía bắc từ cực Nam." }], ideas: [4] },
      { fig: { svg: figPoles, caption: { en: "Ice in an interglacial and a glacial period", vi: "Băng trong thời kì gian băng và thời kì băng hà" } } },
      { h: { en: "Ice ages", vi: "Kỉ băng hà" } },
      { key: { en: "This **cycle** of glacial and interglacial periods has not always happened.", vi: "**Chu kì (cycle)** băng hà – gian băng này không phải lúc nào cũng có." }, ideas: [5] },
      { pts: [{ en: "Further back in time there were long periods when the Earth was so warm that there was no permanent ice at all – not even at the Poles.", vi: "Xa hơn về quá khứ, có những thời gian dài Trái Đất ấm đến mức không có băng vĩnh cửu nào – kể cả ở hai cực." }], ideas: [5] },
      { pts: [
        { en: "Between these warm times came cold periods with glacials and interglacials. These cold periods are called **ice ages**.", vi: "Xen giữa các thời kì ấm là những thời kì lạnh gồm băng hà và gian băng. Các thời kì lạnh đó gọi là **kỉ băng hà (ice ages)**." },
        { en: "The graph shows when scientists think the ice ages happened. The second, which began about 850 million years ago, was the coldest.", vi: "Đồ thị cho thấy các nhà khoa học nghĩ kỉ băng hà xảy ra khi nào. Kỉ thứ hai, bắt đầu khoảng 850 triệu năm trước, lạnh nhất." },
        { en: "Some scientists think the whole Earth was then covered in ice and snow, like ==a giant snowball==.", vi: "Một số nhà khoa học cho rằng khi đó cả Trái Đất bị băng tuyết phủ kín, như ==một quả cầu tuyết khổng lồ==." }], ideas: [6] },
      { fig: { svg: figIceAges, wide: true, caption: { en: "Average global temperature and the ice ages", vi: "Nhiệt độ trung bình toàn cầu và các kỉ băng hà" } } },
      { q: [
        { en: "How many ice ages do scientists think there have been on Earth?", vi: "Các nhà khoa học cho rằng Trái Đất đã trải qua bao nhiêu kỉ băng hà?" },
        { en: "Is the Earth in an ice age now? Explain why you think so.", vi: "Hiện nay Trái Đất có đang ở kỉ băng hà không? Giải thích vì sao em nghĩ vậy." },
        { en: "Explain the difference between a glacial period and an ice age.", vi: "Giải thích sự khác nhau giữa thời kì băng hà và kỉ băng hà." },
        { en: "Is the Earth in a glacial period now?", vi: "Hiện nay Trái Đất có đang ở thời kì băng hà không?" }] },
      { h: { en: "How do scientists know the Earth was colder in the past?", vi: "Làm sao các nhà khoa học biết Trái Đất từng lạnh hơn?" } },
      { key: { en: "Big rocks in strange places were carried there by ancient ice.", vi: "Những tảng đá lớn ở vị trí kì lạ đã được băng thời xưa mang tới." }, ideas: [7] },
      { pts: [
        { en: "The book shows **boulders** (big rocks) in Yosemite National Park, California. People long wondered how they got into such odd positions.", vi: "Sách có ảnh những **tảng đá lớn (boulder)** ở công viên quốc gia Yosemite, California. Người ta từng thắc mắc sao chúng nằm ở chỗ lạ như vậy." },
        { en: "The best explanation: ancient **glaciers** carried them there and left them behind when the ice melted, thousands of years ago.", vi: "Giải thích tốt nhất: các **sông băng (glaciers)** cổ đã mang chúng tới và bỏ lại khi băng tan, hàng nghìn năm trước." }], ideas: [7] },
      { pts: [
        { en: "Glaciers are ==rivers of ice that move slowly downhill==. They form from snow pressed into thick ice over many years.", vi: "Sông băng là ==dòng băng chảy chậm xuống dốc==. Chúng hình thành từ tuyết bị nén thành lớp băng dày qua nhiều năm." },
        { en: "Glaciers carry rocks along. When a glacier melts, the rocks are left behind.", vi: "Sông băng mang đá theo. Khi sông băng tan, đá bị bỏ lại." },
        { en: "Sometimes rock surfaces have scratches where the moving ice dragged other rocks across them.", vi: "Đôi khi trên mặt đá có vết xước, nơi băng di chuyển kéo lê những tảng đá khác qua." }], ideas: [8] },
      { fig: { svg: figGlacier, wide: true, caption: { en: "How a glacier leaves a boulder behind", vi: "Sông băng để lại tảng đá như thế nào" } } },
      { pts: [
        { en: "Boulders like these were the first clue that there were once glaciers in places that are much warmer now.", vi: "Những tảng đá như vậy là manh mối đầu tiên cho thấy từng có sông băng ở những nơi nay ấm hơn nhiều." },
        { en: "Later evidence agrees: places that are now quite warm have fossils of animals and plants adapted to very cold places.", vi: "Bằng chứng về sau cũng ủng hộ: ở những nơi nay khá ấm có hóa thạch động vật, thực vật thích nghi với nơi rất lạnh." }], ideas: [9] },
      { q: [
        { en: "Use an atlas or the internet to find and list the glaciers nearest to where you live.", vi: "Dùng tập bản đồ hoặc internet, tìm và liệt kê các sông băng gần nơi em sống nhất." },
        { en: "Rivers wear rock away and can make deep valleys like the Grand Canyon. Find out what effect glaciers had on the land, and describe it.", vi: "Sông bào mòn đá và có thể tạo hẻm vực sâu như Grand Canyon. Hãy tìm hiểu và mô tả sông băng đã tác động lên mặt đất thế nào." }] },
      { h: { en: "Pollen evidence for glacial and interglacial periods", vi: "Bằng chứng phấn hoa về thời kì băng hà và gian băng" } },
      { key: { en: "The layers of a **peat bog** are a record of the past: ==the deeper the peat, the older it is==.", vi: "Các lớp của **đầm than bùn (peat bog)** lưu lại quá khứ: ==than bùn càng sâu càng cổ==." }, ideas: [10] },
      { pts: [
        { en: "Dead plants decay. Without oxygen and in slightly acid conditions, decay is very slow and a peat bog may form.", vi: "Thực vật chết sẽ phân hủy. Khi thiếu oxygen và hơi acid, sự phân hủy rất chậm và có thể hình thành đầm than bùn." },
        { en: "Scientists take a core of the bog with a tool called an auger.", vi: "Các nhà khoa học lấy một lõi của đầm bằng dụng cụ khoan gọi là auger." },
        { en: "They remove the core carefully and keep it in the right order, so they know which part is oldest.", vi: "Họ rút lõi ra cẩn thận và giữ đúng thứ tự, để biết phần nào cổ nhất." }], ideas: [10] },
      { pts: [
        { en: "In New Zealand a scientist took a core of soil from a peat bog. Its deepest level formed 127 000 years ago.", vi: "Ở New Zealand, một nhà khoa học lấy lõi đất từ một đầm than bùn. Lớp sâu nhất hình thành 127 000 năm trước." },
        { en: "He collected pollen from different parts of the core and identified the plants it came from.", vi: "Ông thu phấn hoa ở các phần khác nhau của lõi và xác định cây đã tạo ra nó." },
        { en: "Knowing the climate each plant can live in, he worked out the climate from 127 000 years ago until now.", vi: "Vì biết mỗi loại cây sống được ở khí hậu nào, ông suy ra khí hậu từ 127 000 năm trước đến nay." }], ideas: [11] },
      { fig: { svg: figPeat, caption: { en: "The peat core: going up, glacial and interglacial take turns", vi: "Lõi than bùn: đi lên trên, băng hà và gian băng thay nhau" } } }
    ],
    extend: [
      { src: 0, icon: "🌍", tag: { en: "Why?", vi: "Vì sao?" }, q: { en: "Why does the climate swing between glacial and interglacial?", vi: "Vì sao khí hậu dao động giữa băng hà và gian băng?" }, a: { en: "Scientists think the main cause is that ==Earth's orbit and tilt change very slowly== in cycles of tens of thousands of years (Milankovitch cycles), changing how much sunlight each region gets.", vi: "Các nhà khoa học cho rằng nguyên nhân chính là ==quỹ đạo và trục quay của Trái Đất thay đổi rất chậm== theo chu kì hàng chục nghìn năm (chu kì Milankovitch), làm lượng nắng tới mỗi vùng thay đổi." } },
      { src: 1, icon: "🌊", tag: { en: "In Vietnam", vi: "Ở Việt Nam" }, q: { en: "Could you walk across the Gulf of Tonkin 20 000 years ago?", vi: "20 000 năm trước có thể đi bộ qua vịnh Bắc Bộ không?" }, a: { en: "Yes! So much water was locked in ice that the sea was about ==120 m lower== than now. The Gulf of Tonkin and much of the shelf south of Vietnam were dry land.", vi: "Có! Rất nhiều nước bị giữ trong băng nên mực nước biển thấp hơn bây giờ khoảng ==120 m==. Vịnh Bắc Bộ và phần lớn thềm lục địa phía nam Việt Nam khi đó là đất liền." } },
      { src: 2, icon: "🧊", tag: { en: "Evidence", vi: "Bằng chứng" }, q: { en: "How far back can ice cores see?", vi: "Lõi băng cho biết quá khứ xa đến đâu?" }, a: { en: "Ice cores drilled in Antarctica give climate clues for about the last ==800 000 years==. Rocks carried far away by glaciers, sitting on a different kind of rock, are called erratics.", vi: "Lõi băng khoan ở Nam Cực cho thông tin khí hậu khoảng ==800 000 năm== qua. Những tảng đá bị sông băng mang đi xa, nằm trên nền đá khác loại, gọi là đá lạc (erratic)." } }
    ]
  };

  // ======================= 5.5 =======================
  S["5.5"] = {
    defs: {
      "photosynthesis": { en: "how plants and some micro-organisms make glucose from carbon dioxide and water, giving out oxygen", vi: "quá trình thực vật và một số vi sinh vật tạo glucose từ carbon dioxide và nước, thải ra oxygen" },
      "recycled": { en: "used again: the carbon in dead living things goes back into the environment when they rot", vi: "được dùng lại: carbon trong sinh vật chết trở lại môi trường khi chúng thối rữa" },
      "fossil fuels": { en: "fuels such as coal, oil and natural gas, formed from organisms that died millions of years ago and did not rot", vi: "nhiên liệu như than, dầu, khí tự nhiên, hình thành từ sinh vật chết hàng triệu năm trước mà không thối rữa" },
      "locked up": { en: "stored away for a very long time, as carbon is in fossil fuels and limestone", vi: "bị cất giữ trong thời gian rất dài, như carbon trong nhiên liệu hóa thạch và đá vôi" },
      "emissions": { en: "gases sent out into the air, for example carbon dioxide from burning fuel", vi: "các khí thải ra không khí, ví dụ carbon dioxide khi đốt nhiên liệu" },
      "deforestation": { en: "cutting down large areas of forest", vi: "chặt phá những vùng rừng rộng lớn" },
      "greenhouse effect": { en: "gases in the atmosphere trap heat energy and keep the Earth warm, like the glass of a greenhouse", vi: "các khí trong khí quyển giữ nhiệt và giữ cho Trái Đất ấm, như kính của nhà kính" },
      "global warming": { en: "the Earth's climate getting warmer because more greenhouse gases let less heat escape", vi: "khí hậu Trái Đất ấm lên vì nhiều khí nhà kính hơn khiến ít nhiệt thoát ra hơn" },
      "renewable resources": { en: "resources that do not run out, or can be replaced within a human lifetime: wind, tides, sunlight", vi: "tài nguyên không cạn kiệt hoặc được bù lại trong một đời người: gió, thủy triều, ánh nắng" },
      "bioplastics": { en: "plastics that break down naturally, made from renewable sources such as vegetable oil, sawdust or food waste", vi: "nhựa tự phân hủy, làm từ nguồn tái tạo như dầu thực vật, mùn cưa hay rác thực phẩm" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "What is an ice age? What evidence shows Earth's climate was different in the past?", vi: "Kỉ băng hà là gì? Có bằng chứng nào cho thấy khí hậu Trái Đất trước đây khác bây giờ?" }, ideas: [0] },
      { pts: [{ en: "Write down your ideas, sort them out with a partner and be ready to share them with the class.", vi: "Ghi lại ý tưởng, cùng bạn sắp xếp lại và sẵn sàng chia sẻ với lớp." }], ideas: [0] },
      { h: { en: "The atmosphere", vi: "Khí quyển" } },
      { key: { en: "The atmosphere is a layer of gas above the Earth's surface – and it is very different today from when the Earth formed.", vi: "Khí quyển là lớp khí phía trên bề mặt Trái Đất – và ngày nay nó rất khác so với lúc Trái Đất mới hình thành." }, ideas: [0] },
      { pts: [
        { en: "The Earth formed about 4600 million years ago. It was very hot and stayed molten for millions of years.", vi: "Trái Đất hình thành khoảng 4600 triệu năm trước. Nó rất nóng và ở dạng nóng chảy trong hàng triệu năm." },
        { en: "As it cooled a solid crust formed. Volcanoes were far more active than now, and ==their gases made the early atmosphere==.", vi: "Khi nguội đi, một lớp vỏ rắn hình thành. Núi lửa hoạt động mạnh hơn bây giờ rất nhiều và ==khí của chúng tạo nên khí quyển ban đầu==." },
        { en: "Volcanoes also gave out water vapour. As the Earth cooled it condensed, fell as rain and formed the first lakes and oceans.", vi: "Núi lửa cũng thải ra hơi nước. Khi Trái Đất nguội, hơi nước ngưng tụ, rơi thành mưa và tạo nên các hồ, đại dương đầu tiên." }], ideas: [0] },
      { pts: [
        { en: "About 4000 million years ago the air was mainly carbon dioxide, with ==little or no oxygen==, some methane, ammonia and water vapour.", vi: "Khoảng 4000 triệu năm trước, không khí chủ yếu là carbon dioxide, ==hầu như không có oxygen==, một ít methane, ammonia và hơi nước." },
        { en: "That early atmosphere was like Venus's today. The surface of Venus is 467 °C – hot enough to melt lead.", vi: "Khí quyển ban đầu đó giống khí quyển Sao Kim ngày nay. Bề mặt Sao Kim nóng 467 °C – đủ để làm chảy chì." },
        { en: "Early atmosphere: about 95% carbon dioxide, 4% water vapour, traces of other gases; average surface temperature above 400 °C.", vi: "Khí quyển ban đầu: khoảng 95% carbon dioxide, 4% hơi nước, một lượng rất nhỏ khí khác; nhiệt độ bề mặt trung bình trên 400 °C." },
        { en: "Today: 78% nitrogen, 21% oxygen and only traces of other gases; average surface temperature 20 °C.", vi: "Ngày nay: 78% nitrogen, 21% oxygen và một lượng rất nhỏ khí khác; nhiệt độ bề mặt trung bình 20 °C." }], ideas: [1] },
      { fig: { svg: figAtmos, wide: true, caption: { en: "Earth's early atmosphere and the atmosphere today", vi: "Khí quyển ban đầu và khí quyển ngày nay" } } },
      { q: [
        { en: "Where did Earth's early atmosphere come from?", vi: "Khí quyển ban đầu của Trái Đất từ đâu mà có?" },
        { en: "Give at least two differences between Earth's early atmosphere and today's.", vi: "Nêu ít nhất hai điểm khác nhau giữa khí quyển ban đầu và khí quyển ngày nay." },
        { en: "Explain why the early atmosphere was not suitable for humans or any other animals.", vi: "Giải thích vì sao khí quyển ban đầu không phù hợp cho con người và động vật." }] },
      { h: { en: "Changes to the atmosphere", vi: "Những thay đổi của khí quyển" } },
      { key: { en: "Living things that make food by **photosynthesis** took carbon dioxide out of the air and added oxygen.", vi: "Sinh vật tạo thức ăn bằng **quang hợp (photosynthesis)** đã lấy carbon dioxide khỏi không khí và thêm oxygen vào." }, ideas: [2] },
      { pts: [
        { en: "About 3500 million years ago micro-organisms appeared in the oceans. They used carbon dioxide to make food and gave out oxygen as waste.", vi: "Khoảng 3500 triệu năm trước, vi sinh vật xuất hiện trong đại dương. Chúng dùng carbon dioxide để tạo thức ăn và thải oxygen." },
        { en: "Over millions of years plants developed and grew on land. They use carbon dioxide to make glucose, a sugar:", vi: "Qua hàng triệu năm, thực vật phát triển và mọc trên cạn. Chúng dùng carbon dioxide để tạo glucose, một loại đường:" },
        { en: "carbon dioxide + water → glucose + oxygen", vi: "carbon dioxide + nước → glucose + oxygen" },
        { en: "Oxygen kept rising: enough joined with iron in rocks to make iron oxide, like the red bands in 2.1 to 2.0 billion-year-old rocks in Dallo, Ethiopia.", vi: "Oxygen tiếp tục tăng: đủ để kết hợp với sắt trong đá tạo iron oxide, như các dải đỏ trong đá 2.1 – 2.0 tỉ năm tuổi ở Dallo, Ethiopia." }], ideas: [2] },
      { pts: [
        { en: "By 200 million years ago there was very little carbon dioxide left: most of the carbon had gone into the chemicals of living things.", vi: "Đến 200 triệu năm trước, khí quyển chỉ còn rất ít carbon dioxide: phần lớn carbon đã đi vào các chất của sinh vật." },
        { en: "When living things die and rot, their carbon goes back into the environment – it is **recycled**.", vi: "Khi sinh vật chết và thối rữa, carbon của chúng trở lại môi trường – carbon được **quay vòng (recycled)**." }], ideas: [3] },
      { pts: [
        { en: "Some dead organisms do not rot. They become **fossil fuels** such as coal and oil, and their carbon is **locked up** until the fuel is burned.", vi: "Một số sinh vật chết không thối rữa. Chúng thành **nhiên liệu hóa thạch (fossil fuels)** như than, dầu, và carbon bị **giữ lại (locked up)** đến khi bị đốt." },
        { en: "Many animals with shells appeared 600 to 400 million years ago. Their shells are calcium carbonate, CaCO₃.", vi: "Nhiều động vật có vỏ xuất hiện khoảng 600 đến 400 triệu năm trước. Vỏ của chúng là calcium carbonate, CaCO₃." },
        { en: "The shells sank to the ocean floor as sediment; layers pressing on layers made rocks such as limestone – locking up carbon too.", vi: "Vỏ chìm xuống đáy đại dương thành trầm tích; nhiều lớp đè lên nhau tạo đá như đá vôi – carbon cũng bị giữ lại trong đó." },
        { en: "Air pockets trapped in ice cores from deep, very old polar ice show scientists what the atmosphere was like in the past.", vi: "Bọt khí bị giữ trong lõi băng lấy từ các lớp băng sâu, rất cổ ở vùng cực cho các nhà khoa học biết khí quyển xưa thế nào." }], ideas: [4] },
      { fig: { svg: figCarbon, wide: true, caption: { en: "Where the carbon goes", vi: "Carbon đi đâu" } } },
      { q: [
        { en: "What are fossil fuels?", vi: "Nhiên liệu hóa thạch là gì?" },
        { en: "How did the carbon dioxide in the atmosphere get used up? What evidence shows that oxygen levels rose?", vi: "Carbon dioxide trong khí quyển bị dùng hết như thế nào? Bằng chứng nào cho thấy oxygen đã tăng?" },
        { en: "Which two elements are in carbon dioxide? Which three are in calcium carbonate?", vi: "Carbon dioxide gồm hai nguyên tố nào? Calcium carbonate gồm ba nguyên tố nào?" },
        { en: "Limestone is a sedimentary rock: how does it form? When did carbon first start to be locked up?", vi: "Đá vôi là đá trầm tích: nó hình thành thế nào? Carbon bắt đầu bị giữ lại từ khi nào?" }] },
      { h: { en: "Atmospheric changes today", vi: "Khí quyển thay đổi ngày nay" } },
      { key: { en: "Carbon dioxide levels fell until about 200 years ago – then began to rise again because of humans.", vi: "Lượng carbon dioxide giảm cho tới khoảng 200 năm trước – rồi tăng trở lại vì con người." }, ideas: [5] },
      { pts: [
        { en: "Humans release carbon that was locked up for millions of years when they burn coal and oil to keep warm: carbon + oxygen → carbon dioxide.", vi: "Con người giải phóng carbon bị giữ hàng triệu năm khi đốt than, dầu để sưởi ấm: carbon + oxygen → carbon dioxide." },
        { en: "With industry and transport, ever more oil and coal is burned – in ships, factories, cars and power stations – so there are greater **emissions** of carbon dioxide.", vi: "Khi công nghiệp và giao thông phát triển, ngày càng nhiều dầu, than bị đốt – ở tàu, nhà máy, ô tô, nhà máy điện – nên **khí thải (emissions)** carbon dioxide tăng." }], ideas: [5] },
      { pts: [
        { en: "**Deforestation** – cutting down big forests that use a lot of carbon dioxide – leaves less carbon dioxide used up, so its level rises.", vi: "**Phá rừng (deforestation)** – chặt những khu rừng lớn dùng nhiều carbon dioxide – khiến ít carbon dioxide được dùng hơn, nên lượng của nó tăng." },
        { en: "Forests are cut for wood, to reach minerals for mining, for profit crops like palm oil, for more food crops or for cattle pasture.", vi: "Rừng bị chặt để lấy gỗ, khai thác khoáng sản, trồng cây lấy lợi nhuận như cọ dầu, trồng thêm lương thực hay làm đồng cỏ nuôi bò." },
        { en: "Cattle eat grass and make carbon dioxide and methane in their intestines, which also changes the atmosphere.", vi: "Gia súc ăn cỏ và tạo ra carbon dioxide, methane trong ruột – cũng làm khí quyển thay đổi." },
        { en: "Making cement from limestone releases its carbon: calcium carbonate → calcium oxide + carbon dioxide.", vi: "Làm xi măng từ đá vôi giải phóng carbon: calcium carbonate → calcium oxide + carbon dioxide." }], ideas: [6] },
      { h: { en: "Atmospheric changes and climate", vi: "Khí quyển thay đổi và khí hậu" } },
      { key: { en: "Carbon dioxide and methane act ==like a blanket around the Earth==, keeping it warm.", vi: "Carbon dioxide và methane hoạt động ==như một tấm chăn quanh Trái Đất==, giữ cho nó ấm." }, ideas: [7] },
      { pts: [
        { en: "The blanket is an analogy: it stands for the gases that keep the Earth warm.", vi: "Tấm chăn là một phép so sánh (analogy): nó đại diện cho các khí giữ ấm Trái Đất." },
        { en: "Another analogy is a greenhouse: it lets in light and heat from the Sun, but heat energy is trapped inside.", vi: "Một phép so sánh khác là nhà kính: nó cho ánh sáng và nhiệt từ Mặt Trời đi vào nhưng giữ nhiệt bên trong." },
        { en: "These gases produce the **greenhouse effect**. It is natural: without it the Earth would be much colder.", vi: "Các khí này tạo ra **hiệu ứng nhà kính (greenhouse effect)**. Đó là hiện tượng tự nhiên: không có nó Trái Đất sẽ lạnh hơn nhiều." }], ideas: [7] },
      { pts: [
        { en: "More greenhouse gases (carbon dioxide, methane, water vapour) mean less heat escapes, so the climate gets warmer: **global warming**.", vi: "Nhiều khí nhà kính hơn (carbon dioxide, methane, hơi nước) thì ít nhiệt thoát ra hơn, nên khí hậu ấm lên: **sự ấm lên toàn cầu (global warming)**." },
        { en: "(1) Energy from the Sun warms the Earth. (2) Some of it does not get through the atmosphere and is reflected back into space.", vi: "(1) Năng lượng Mặt Trời làm Trái Đất ấm lên. (2) Một phần không xuyên qua khí quyển mà bị phản xạ ra không gian." },
        { en: "(3) Energy leaves the Earth into the atmosphere. (4) Much is reflected back by greenhouse gases. (5) Some passes out into space.", vi: "(3) Năng lượng rời Trái Đất vào khí quyển. (4) Phần lớn bị khí nhà kính phản xạ trở lại. (5) Một phần đi ra không gian." }], ideas: [8] },
      { fig: { svg: figGreenhouse, wide: true, caption: { en: "The greenhouse effect", vi: "Hiệu ứng nhà kính" } } },
      { h: { en: "Think like a scientist: The greenhouse effect", vi: "Tư duy như nhà khoa học: Hiệu ứng nhà kính" } },
      { key: { en: "Model the greenhouse effect with three bottles: extra carbon dioxide, extra water and normal air.", vi: "Làm mô hình hiệu ứng nhà kính với ba chai: thêm carbon dioxide, thêm nước và không khí thường." }, ideas: [9] },
      { pts: [
        { en: "You need three large plastic bottles with a hole in each lid, three thermometers, modelling clay to fix them and a carbon dioxide supply.", vi: "Cần ba chai nhựa lớn có nắp khoét lỗ, ba nhiệt kế, đất nặn để giữ nhiệt kế và nguồn carbon dioxide." },
        { en: "Fix a thermometer in each bottle so that its bulb does not touch the bottle at all.", vi: "Gắn nhiệt kế vào mỗi chai sao cho bầu nhiệt kế hoàn toàn không chạm vào chai." },
        { en: "Add some carbon dioxide to one bottle and about 5 cm³ of water to another; leave normal air in the third. Label them.", vi: "Thêm một ít carbon dioxide vào một chai, khoảng 5 cm³ nước vào chai khác; chai thứ ba để không khí thường. Dán nhãn." },
        { en: "Stand them side by side outside, or near a window. Take the temperatures at the start, then over the next few days.", vi: "Đặt các chai cạnh nhau ngoài trời hoặc gần cửa sổ. Đo nhiệt độ lúc đầu, rồi trong vài ngày tiếp theo." }], ideas: [9] },
      { fig: { svg: figBottles, caption: { en: "Three bottles to model the greenhouse effect", vi: "Ba chai làm mô hình hiệu ứng nhà kính" } } },
      { q: [
        { en: "What did you think about when deciding when and how often to take readings?", vi: "Em đã cân nhắc gì khi chọn thời điểm và tần suất đo?" },
        { en: "Present your results in a table. What do they show, and can you explain them?", vi: "Trình bày kết quả thành bảng. Kết quả cho thấy gì, em có giải thích được không?" },
        { en: "Why was one bottle left with normal air? How could you improve the investigation?", vi: "Vì sao có một chai để không khí thường? Có thể cải tiến thí nghiệm thế nào?" }] },
      { h: { en: "Reducing global warming", vi: "Giảm sự ấm lên toàn cầu" } },
      { key: { en: "Using **renewable resources** instead of burning fossil fuels is one way to reduce global warming.", vi: "Dùng **tài nguyên tái tạo (renewable resources)** thay vì đốt nhiên liệu hóa thạch là một cách giảm ấm lên toàn cầu." }, ideas: [10] },
      { pts: [
        { en: "A renewable resource does not run out, or can be replaced within a human lifetime: wind, tidal and solar power.", vi: "Tài nguyên tái tạo không cạn kiệt hoặc được bù lại trong một đời người: năng lượng gió, thủy triều, mặt trời." },
        { en: "A non-renewable resource cannot be replaced once it is used: coal, petroleum and natural gas.", vi: "Tài nguyên không tái tạo không thể thay thế sau khi dùng: than đá, dầu mỏ và khí tự nhiên." },
        { en: "Burning fossil fuels for electricity makes carbon dioxide: the more electricity, the more carbon dioxide.", vi: "Đốt nhiên liệu hóa thạch để phát điện sinh ra carbon dioxide: càng nhiều điện, càng nhiều carbon dioxide." }], ideas: [10] },
      { pts: [
        { en: "Wind: windmills ground wheat and pumped water for centuries. Now wind farms of turbines make electricity with no carbon dioxide.", vi: "Gió: cối xay gió xay lúa mì, bơm nước hàng trăm năm. Nay các trang trại tua-bin gió phát điện mà không thải carbon dioxide." },
        { en: "But wind turbines only make electricity when the wind blows, and you need a lot of them to match one power station.", vi: "Nhưng tua-bin gió chỉ phát điện khi có gió, và cần rất nhiều tua-bin mới bằng một nhà máy điện." },
        { en: "Tidal: tides rise and fall twice a day as the Earth spins and the Moon pulls. Water held behind a barrier flows out through turbines.", vi: "Thủy triều: nước lên xuống hai lần mỗi ngày do lực hút của Mặt Trăng khi Trái Đất quay. Nước giữ sau đập chắn chảy ra qua tua-bin." },
        { en: "Tidal power works only at certain times of day, and the barrier may harm wildlife habitats.", vi: "Điện thủy triều chỉ có vào một số giờ trong ngày, và đập chắn có thể ảnh hưởng nơi sống của sinh vật." },
        { en: "Solar: photovoltaic cells change the Sun's energy into electrical energy – but only while the Sun is shining.", vi: "Mặt trời: pin quang điện đổi năng lượng mặt trời thành năng lượng điện – nhưng chỉ khi trời nắng." },
        { en: "These resources will matter more and more as supplies of fossil fuels run out.", vi: "Các nguồn này sẽ ngày càng quan trọng khi nhiên liệu hóa thạch cạn dần." }], ideas: [10] },
      { fig: { svg: figRenew, wide: true, caption: { en: "Three renewable energy resources and their problems", vi: "Ba nguồn năng lượng tái tạo và hạn chế của chúng" } } },
      { h: { en: "Bioplastics", vi: "Nhựa sinh học" } },
      { key: { en: "**Bioplastics** break down naturally and come from renewable sources, so they cut fossil fuel use and ==plastic waste==.", vi: "**Nhựa sinh học (bioplastics)** tự phân hủy và làm từ nguồn tái tạo, nên giảm dùng nhiên liệu hóa thạch và ==rác nhựa==." }, ideas: [11] },
      { pts: [
        { en: "Plastics have been used for about a hundred years. They are useful but do not break down easily.", vi: "Nhựa được dùng khoảng một trăm năm nay. Nhựa hữu ích nhưng khó phân hủy." },
        { en: "Thrown-away plastic harms wildlife and builds up on land and in the oceans – especially plastic that is used only once.", vi: "Nhựa bị vứt bỏ gây hại cho động vật hoang dã và tích tụ trên đất liền, đại dương – nhất là nhựa chỉ dùng một lần." },
        { en: "Bioplastic is made from biomass such as vegetable oils, sawdust or food waste; ordinary plastics are made from petroleum.", vi: "Nhựa sinh học làm từ sinh khối như dầu thực vật, mùn cưa, rác thực phẩm; nhựa thông thường làm từ dầu mỏ." },
        { en: "Think: what can you do to use fewer single-use plastics?", vi: "Suy nghĩ: em có thể làm gì để dùng ít đồ nhựa dùng một lần hơn?" }], ideas: [11] },
      { h: { en: "Project: Global warming and climate change debate", vi: "Dự án: Tranh luận về ấm lên toàn cầu và biến đổi khí hậu" } },
      { key: { en: "In June 2019 the average world temperature was 16.6 °C – 1.1 °C above the average for the whole twentieth century.", vi: "Tháng 6 năm 2019, nhiệt độ trung bình thế giới là 16.6 °C – cao hơn 1.1 °C so với trung bình cả thế kỉ 20." }, ideas: [12] },
      { pts: [
        { en: "In that heat wave, Arctic wildfires burned millions of hectares in northern Russia and India had severe water shortages.", vi: "Trong đợt nắng nóng đó, cháy rừng Bắc Cực thiêu rụi hàng triệu hecta ở miền bắc nước Nga và Ấn Độ thiếu nước nghiêm trọng." },
        { en: "More than 5000 people in Japan went to hospital because of the heat, and the growth of crops suffered badly.", vi: "Hơn 5000 người ở Nhật Bản phải vào viện vì nóng, và mùa màng bị ảnh hưởng nặng." },
        { en: "July 2019 was Europe's hottest on record: people died of heat stroke, power cables expanded and failed, crops were damaged.", vi: "Tháng 7 năm 2019 nóng nhất từng ghi nhận ở châu Âu: có người chết vì sốc nhiệt, dây điện giãn nở và hỏng, mùa màng thiệt hại." },
        { en: "Nearly all scientists think human carbon dioxide emissions are changing the temperature; some people say it is just Earth's normal cycle.", vi: "Hầu hết các nhà khoa học cho rằng khí thải carbon dioxide của con người đang làm nhiệt độ thay đổi; một số người lại cho đó chỉ là chu kì tự nhiên." },
        { en: "Task: in groups of 2–4, list evidence for and against humans causing climate change, then debate the side your teacher gives you.", vi: "Nhiệm vụ: nhóm 2–4 người lập danh sách bằng chứng ủng hộ và phản đối việc con người gây biến đổi khí hậu, rồi tranh luận theo quan điểm giáo viên giao." }], ideas: [12] }
    ],
    extend: [
      { src: 0, icon: "🥶", tag: { en: "Planets", vi: "Hành tinh" }, q: { en: "How cold would the Earth be without the greenhouse effect?", vi: "Không có hiệu ứng nhà kính, Trái Đất lạnh cỡ nào?" }, a: { en: "The average surface temperature would be only about ==−18 °C==. Venus has a thick carbon dioxide atmosphere, so its greenhouse effect is so strong it is hotter than Mercury, though further from the Sun.", vi: "Nhiệt độ bề mặt trung bình chỉ khoảng ==−18 °C==. Sao Kim có khí quyển dày đặc carbon dioxide nên hiệu ứng nhà kính rất mạnh: nóng hơn cả Sao Thủy dù xa Mặt Trời hơn." } },
      { src: 1, icon: "⚠️", tag: { en: "Mistake", vi: "Nhầm lẫn" }, q: { en: "Does the 'ozone hole' cause the greenhouse effect?", vi: "«Lỗ thủng tầng ozone» có gây hiệu ứng nhà kính không?" }, a: { en: "No – that is a ==different problem==: a thinner ozone layer lets more ultraviolet rays reach the ground.", vi: "Không – đó là ==một vấn đề khác==: tầng ozone mỏng đi làm nhiều tia tử ngoại xuống mặt đất hơn." } },
      { src: 2, icon: "☀️", tag: { en: "In Vietnam", vi: "Ở Việt Nam" }, q: { en: "What is Vietnam doing about greenhouse gases?", vi: "Việt Nam làm gì với khí nhà kính?" }, a: { en: "Solar farms in Ninh Thuận and wind farms in Bạc Liêu make renewable electricity, and the Cần Giờ mangroves take in lots of carbon dioxide. Vietnam aims for ==net zero emissions by 2050==.", vi: "Điện mặt trời ở Ninh Thuận, điện gió ở Bạc Liêu là năng lượng tái tạo; rừng ngập mặn Cần Giờ hấp thụ nhiều carbon dioxide. Việt Nam cam kết ==phát thải ròng bằng 0 vào năm 2050==." } }
    ]
  };

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s8", unit: 5, sections: S });
})();

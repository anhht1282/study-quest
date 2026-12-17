// 📖 Book pages — Unit 7 Diet and growth (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 233–258; diagrams drawn for this game after the book's diagrams and photos.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  function S(w, h, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + w + " " + h + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label; o: { a: anchor, s: size, b: bold, ink: dark text on a light shape, c: colour, rot: rotate angle }
  function T(x, y, en, vi, o) {
    o = o || {};
    var fill = o.c || (o.ink ? "#101820" : "currentColor");
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + fill + "\"" +
      (o.s ? " font-size=\"" + o.s + "\"" : "") + (o.b ? " font-weight=\"700\"" : "") +
      (o.rot ? " transform=\"rotate(" + o.rot + " " + x + " " + y + ")\"" : "") +
      " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function L(x1, y1, x2, y2, c, w, dash) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (c || "currentColor") + "\" stroke-width=\"" + (w || 0.7) + "\"" +
      (dash ? " stroke-dasharray=\"3 2\"" : "") + " stroke-linecap=\"round\"/>";
  }
  function R(x, y, w, h, f, s, rx, sw) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"" + (rx || 0) + "\" fill=\"" + (f || "none") + "\" stroke=\"" + (s || "none") + "\" stroke-width=\"" + (sw || 1) + "\"/>";
  }
  function C(cx, cy, r, f, s, sw) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + (f || "none") + "\" stroke=\"" + (s || "none") + "\" stroke-width=\"" + (sw || 1) + "\"/>";
  }
  function E(cx, cy, rx, ry, f, s, sw) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + (f || "none") + "\" stroke=\"" + (s || "none") + "\" stroke-width=\"" + (sw || 1) + "\"/>";
  }
  function P(d, f, s, sw, dash) {
    return "<path d=\"" + d + "\" fill=\"" + (f || "none") + "\" stroke=\"" + (s || "none") + "\" stroke-width=\"" + (sw || 1) + "\"" + (dash ? " stroke-dasharray=\"3 2\"" : "") + " stroke-linejoin=\"round\"/>";
  }
  // an arrow from (x1,y1) to (x2,y2)
  function A(x1, y1, x2, y2, c, w) {
    c = c || "currentColor"; w = w || 1.4;
    var a = Math.atan2(y2 - y1, x2 - x1), s = 6.5, r = function (n) { return Math.round(n * 10) / 10; };
    var p1 = r(x2 - s * Math.cos(a - 0.45)) + "," + r(y2 - s * Math.sin(a - 0.45));
    var p2 = r(x2 - s * Math.cos(a + 0.45)) + "," + r(y2 - s * Math.sin(a + 0.45));
    return L(x1, y1, r(x2 - 4 * Math.cos(a)), r(y2 - 4 * Math.sin(a)), c, w) + "<polygon points=\"" + x2 + "," + y2 + " " + p1 + " " + p2 + "\" fill=\"" + c + "\"/>";
  }
  // a bone: a thick light line with a darker edge
  function bone(x1, y1, x2, y2, w) {
    return L(x1, y1, x2, y2, "#a89a7c", (w || 5) + 1.6) + L(x1, y1, x2, y2, "#f6f1e4", w || 5);
  }
  var BONE = "#f6f1e4", BONE_E = "#a89a7c", MUS = "#e27a5f", MUS_E = "#b4532f";

  // ================= 7.1 Nutrients =================
  var figPlate = S(360, 190,
    C(110, 95, 84, "#2f4a7a") + C(110, 95, 75, "#f3efe6") +
    E(86, 62, 34, 23, "#fbfaf3", "#cfc8b4") + E(76, 58, 3, 1.6, "#e8e2d0") + E(92, 66, 3, 1.6, "#e8e2d0") + E(84, 72, 3, 1.6, "#e8e2d0") +
    P("M118 32 L172 50 L162 96 L110 80 Z", "#c98a4b", "#8a5a2b") + L(130, 38, 122, 84, "#8a5a2b", 1.4) + L(146, 43, 138, 89, "#8a5a2b", 1.4) + L(160, 47, 152, 93, "#8a5a2b", 1.4) +
    C(52, 92, 4, "#f2c230") + C(60, 100, 4, "#f2c230") + C(68, 93, 4, "#f2c230") + C(55, 106, 4, "#f2c230") + C(66, 108, 4, "#f2c230") + C(74, 101, 4, "#f2c230") +
    R(56, 118, 13, 12, "#8cc152", "#5a8f2e", 2) + R(72, 126, 13, 12, "#8cc152", "#5a8f2e", 2) + R(62, 138, 13, 12, "#8cc152", "#5a8f2e", 2) + R(80, 140, 13, 12, "#8cc152", "#5a8f2e", 2) +
    C(112, 124, 5.5, "#3b2140") + C(124, 131, 5.5, "#3b2140") + C(105, 135, 5.5, "#3b2140") + C(120, 143, 5.5, "#3b2140") + C(132, 121, 5.5, "#3b2140") +
    R(150, 106, 10, 10, "#e0443a", "none", 2) + R(163, 116, 10, 10, "#e0443a", "none", 2) + R(152, 128, 10, 10, "#e0443a", "none", 2) + R(166, 100, 10, 10, "#e0443a", "none", 2) + R(168, 132, 10, 10, "#e0443a", "none", 2) +
    L(207, 36, 100, 58) + T(212, 36, "rice: a lot of starch", "cơm: nhiều tinh bột", { a: "start" }) + T(212, 48, "(a carbohydrate)", "(một loại carbohydrate)", { a: "start" }) +
    L(207, 92, 150, 68) + L(207, 96, 126, 128) + T(212, 94, "chicken and beans:", "thịt gà và đậu:", { a: "start" }) + T(212, 106, "a lot of protein", "nhiều protein", { a: "start" }) +
    L(207, 163, 96, 163) + L(96, 163, 84, 152) + T(212, 160, "avocado:", "quả bơ:", { a: "start" }) + T(212, 172, "fats and oils", "chất béo và dầu", { a: "start" }));

  var figGlucose = S(360, 70,
    R(4, 26, 60, 32, "#f6d38c", "#b8862b", 6) + T(34, 46, "starch", "tinh bột", { ink: 1, b: 1 }) +
    A(66, 42, 98, 42) + T(82, 18, "broken down", "phân giải", { s: 8 }) +
    R(100, 26, 60, 32, "#bfe3c4", "#2e8b57", 6) + T(130, 46, "glucose", "glucose", { ink: 1, b: 1 }) +
    A(162, 42, 194, 42) + T(178, 18, "fuel for", "nhiên liệu cho", { s: 8 }) +
    R(196, 26, 64, 32, "#bfe1e6", "#2a8a8a", 6) + T(228, 40, "respiration", "hô hấp tế bào", { ink: 1, b: 1, s: 9 }) + T(228, 51, "in cells", "trong tế bào", { ink: 1, s: 8 }) +
    A(262, 42, 294, 42) + T(278, 18, "releases", "giải phóng", { s: 8 }) +
    R(296, 26, 60, 32, "#ffe08a", "#d99a1e", 6) + T(326, 46, "energy", "năng lượng", { ink: 1, b: 1 }));

  function foodCol(x, head, headVi, col, lines) {
    var out = R(x, 6, 112, 22, col, "none", 5) + T(x + 56, 21, head, headVi, { ink: 1, b: 1 });
    lines.forEach(function (l, i) { out += T(x + 56, 44 + i * 14, l[0], l[1], { s: 9 }); });
    return out + R(x, 6, 112, 96, "none", col, 5, 1.4);
  }
  var figSources = S(360, 108,
    foodCol(4, "protein", "protein", "#f4a582", [["meat, fish", "thịt, cá"], ["eggs", "trứng"], ["beans", "các loại đậu"]]) +
    foodCol(124, "starch", "tinh bột", "#f6d38c", [["maize, sweet potato", "ngô, khoai lang"], ["bread, pasta", "bánh mì, mì ống"], ["potatoes, rice", "khoai tây, gạo"]]) +
    foodCol(244, "fat", "chất béo", "#fbe7a1", [["butter", "bơ"], ["cream", "kem"], ["cheese", "phô mai"]]));

  var fatCells = "";
  for (var fx = 24; fx <= 196; fx += 22) fatCells += C(fx, 56, 9, "#fff3c4", "#d9b54a");
  var figStores = S(345, 140,
    R(10, 20, 200, 16, "#f2c2a8", "#c98a6b") + R(10, 36, 200, 40, "#fbe7a1") + fatCells +
    R(10, 76, 200, 40, "#d9786a") + L(16, 86, 204, 86, "#b4532f", 0.8) + L(16, 96, 204, 96, "#b4532f", 0.8) + L(16, 106, 204, 106, "#b4532f", 0.8) +
    L(206, 28, 216, 28) + T(220, 31, "skin", "da", { a: "start" }) +
    L(206, 56, 216, 56) + T(220, 53, "fat stored under the skin:", "mỡ dự trữ dưới da:", { a: "start", s: 9 }) + T(220, 65, "long-term, keeps heat in", "dài hạn, giữ nhiệt", { a: "start", s: 9 }) +
    L(206, 96, 216, 96) + T(220, 93, "muscle: a little", "cơ: một ít", { a: "start", s: 9 }) + T(220, 105, "carbohydrate (short-term)", "carbohydrate (ngắn hạn)", { a: "start", s: 9 }) +
    T(110, 133, "carbohydrate is also stored in the liver", "carbohydrate cũng được dự trữ ở gan", { s: 9 }));

  var figIodine = S(340, 150,
    R(20, 90, 200, 40, "#ffffff", "#9aa5b1", 4) +
    R(50, 96, 44, 24, "#f5deb3", "#c9a66b", 4) + E(72, 106, 12, 7, "#1b1f3a") +
    R(140, 98, 44, 22, "#fff1a8", "#d4b84a", 4) + E(162, 108, 12, 7, "#c8771e") +
    E(72, 15, 8, 8, "#555555") + R(66, 21, 12, 38, "#e9eef5", "#8a94a6", 3) + P("M68 59 L76 59 L72 70 Z", "#e9eef5", "#8a94a6") + C(72, 78, 3, "#c8771e") +
    T(90, 30, "dropper with iodine solution", "ống nhỏ giọt chứa dung dịch iodine", { a: "start", s: 9 }) + T(90, 42, "(orange-brown)", "(màu nâu cam)", { a: "start", s: 9 }) +
    L(228, 84, 84, 104) + T(232, 81, "blue-black:", "xanh đen:", { a: "start", s: 9 }) + T(232, 92, "starch present", "có tinh bột", { a: "start", s: 9 }) +
    L(228, 108, 174, 108) + T(232, 105, "stays orange-brown:", "vẫn nâu cam:", { a: "start", s: 9 }) + T(232, 116, "no starch", "không có tinh bột", { a: "start", s: 9 }) +
    L(228, 136, 216, 128) + T(232, 140, "white tile", "đĩa sứ trắng", { a: "start", s: 9 }) +
    T(72, 144, "food A", "thức ăn A", { s: 9 }) + T(162, 144, "food B", "thức ăn B", { s: 9 }));

  function vitCard(x, head, headVi, col, icon, lines) {
    var out = R(x, 4, 112, 132, "none", col, 6, 1.4) + R(x, 4, 112, 20, col, "none", 6) + T(x + 56, 18, head, headVi, { ink: 1, b: 1 }) + icon;
    lines.forEach(function (l, i) { out += T(x + 56, 84 + i * 12, l[0], l[1], { s: 8.5 }); });
    return out;
  }
  var sunRays = "";
  for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; sunRays += L(Math.round((300 + 14 * Math.cos(an)) * 10) / 10, Math.round((44 + 14 * Math.sin(an)) * 10) / 10, Math.round((300 + 20 * Math.cos(an)) * 10) / 10, Math.round((44 + 20 * Math.sin(an)) * 10) / 10, "#d99a1e", 2); }
  var figVitamins = S(360, 140,
    vitCard(4, "vitamin A", "vitamin A", "#f6a04d", E(60, 48, 24, 12, "#ffffff", "#555555", 1.2) + C(60, 48, 8, "#3b6ea5") + C(60, 48, 3, "#101820"), [["good vision,", "nhìn rõ,"], ["especially in dim light;", "nhất là khi trời tối;"], ["helps white blood", "giúp bạch cầu"], ["cells fight pathogens", "chống mầm bệnh"]]) +
    vitCard(124, "vitamin C", "vitamin C", "#f4c430", C(180, 48, 18, "#f6a04d", "#d9731e", 1.4) + C(180, 48, 13, "#ffd49a") + L(180, 35, 180, 61, "#f6a04d", 1.2) + L(167, 48, 193, 48, "#f6a04d", 1.2) + L(171, 39, 189, 57, "#f6a04d", 1.2) + L(189, 39, 171, 57, "#f6a04d", 1.2), [["strong skin that", "da chắc khỏe,"], ["heals quickly;", "mau lành;"], ["healthy blood vessels", "mạch máu và xương khỏe"], ["lack: scurvy", "thiếu: bệnh scorbut"]]) +
    vitCard(244, "vitamin D", "vitamin D", "#7fb3e0", C(300, 44, 11, "#f4c430") + sunRays, [["strong bones and teeth;", "xương, răng chắc;"], ["helps absorb calcium;", "giúp hấp thụ calcium;"], ["made in skin in sunlight", "tạo ở da khi có nắng"], ["lack: rickets", "thiếu: còi xương"]]));

  var figMinerals = S(340, 116,
    R(36, 40, 48, 10, BONE, BONE_E, 5) + C(36, 40, 7, BONE, BONE_E) + C(36, 50, 7, BONE, BONE_E) + C(84, 40, 7, BONE, BONE_E) + C(84, 50, 7, BONE, BONE_E) + R(34, 41, 52, 8, BONE) +
    T(60, 80, "calcium", "calcium", { b: 1 }) + T(60, 93, "bones and teeth", "xương và răng", { s: 9 }) +
    C(150, 42, 14, "#d9483b") + C(150, 42, 6, "#b23a30") + C(180, 34, 14, "#d9483b") + C(180, 34, 6, "#b23a30") + C(178, 62, 14, "#d9483b") + C(178, 62, 6, "#b23a30") +
    T(168, 92, "iron → haemoglobin", "sắt → hemoglobin", { b: 1, s: 9.5 }) + T(168, 105, "red blood cells carry oxygen", "hồng cầu vận chuyển oxygen", { s: 9 }) +
    A(240, 60, 256, 60) + T(298, 48, "too little iron:", "thiếu sắt:", { s: 9 }) + T(298, 62, "anaemia", "thiếu máu", { b: 1, c: "#d9483b" }) + T(298, 76, "feels very tired", "rất mệt mỏi", { s: 9 }));

  var figWater = S(330, 104,
    T(120, 22, "almost 60% of body mass is water", "gần 60% khối lượng cơ thể là nước", { s: 9.5, b: 1 }) +
    R(20, 30, 200, 22, "#e8eef5", "#8a94a6", 4) + R(20, 30, 120, 22, "#4a90d9", "none", 4) + T(80, 45, "water", "nước", { c: "#ffffff", b: 1 }) +
    L(20, 52, 20, 58) + L(140, 52, 140, 58) + L(220, 52, 220, 58) +
    T(20, 68, "0%", "0%", { s: 8.5 }) + T(140, 68, "60%", "60%", { s: 8.5 }) + T(220, 68, "100%", "100%", { s: 8.5 }) +
    T(236, 30, "in cells:", "trong tế bào:", { a: "start", b: 1, s: 9 }) + T(236, 42, "chemicals dissolve", "các chất hòa tan", { a: "start", s: 9 }) + T(236, 54, "and react", "và phản ứng", { a: "start", s: 9 }) +
    T(236, 76, "in blood:", "trong máu:", { a: "start", b: 1, s: 9 }) + T(236, 88, "flows easily,", "chảy dễ dàng,", { a: "start", s: 9 }) + T(236, 100, "carries substances", "vận chuyển các chất", { a: "start", s: 9 }));

  // ================= 7.2 A balanced diet =================
  var figBalance = S(330, 140,
    T(165, 20, "about equal each day", "xấp xỉ bằng nhau mỗi ngày", { b: 1 }) + T(165, 44, "≈", "≈", { s: 18, b: 1 }) +
    L(60, 60, 270, 60, "#6b5b45", 4) + P("M165 62 L150 96 L180 96 Z", "#8a94a6", "#5a6474") +
    L(75, 60, 50, 84, "#6b5b45", 1) + L(75, 60, 100, 84, "#6b5b45", 1) + L(255, 60, 230, 84, "#6b5b45", 1) + L(255, 60, 280, 84, "#6b5b45", 1) +
    P("M44 84 Q75 102 106 84 Z", "#f6d38c", "#b8862b") + P("M224 84 Q255 102 286 84 Z", "#bfe1e6", "#2a8a8a") +
    C(64, 80, 6, "#e0443a") + C(78, 78, 7, "#f2c230") + R(86, 74, 12, 9, "#c98a4b", "none", 2) +
    A(240, 80, 270, 80, "#2a8a8a", 1.4) + A(240, 74, 262, 70, "#2a8a8a", 1.2) +
    T(75, 116, "energy in the food", "năng lượng trong thức ăn", { s: 9 }) + T(75, 128, "you eat", "em ăn vào", { s: 9 }) +
    T(255, 116, "energy you", "năng lượng em", { s: 9 }) + T(255, 128, "use up", "sử dụng hết", { s: 9 }));

  function dietRow(y, head, headVi, col, l1, l2) {
    return R(4, y, 120, 36, col, "none", 6) + T(64, y + 22, head, headVi, { ink: 1, b: 1, s: 9 }) +
      T(134, y + 15, l1[0], l1[1], { a: "start", s: 9 }) + T(134, y + 28, l2[0], l2[1], { a: "start", s: 9 });
  }
  var figDiets = S(330, 126,
    dietRow(4, "growing young people", "người trẻ đang lớn", "#bfe3c4", ["lots of protein (new cells);", "nhiều protein (tế bào mới);"], ["carbohydrate, a little fat", "carbohydrate, một ít chất béo"]) +
    dietRow(46, "people who sit a lot", "người ngồi nhiều", "#e8eef5", ["less carbohydrate and fat", "ít carbohydrate và chất béo hơn"], ["(they use less energy)", "(họ dùng ít năng lượng hơn)"]) +
    dietRow(88, "pregnant woman", "phụ nữ mang thai", "#f6c6d6", ["plenty of protein, iron", "nhiều protein, sắt"], ["and calcium for the baby", "và calcium cho em bé"]));

  // bar chart drawn on a grid: opts { w, h, x0, x1, y0, y1, max, step, bars: [[value, en1, vi1, en2, vi2]], col, edge, yTitle: [[en, vi]], xTitle: [en, vi] }
  function barChart(o) {
    var out = "", per = (o.y0 - o.y1) / o.max, n = o.bars.length, gap = (o.x1 - o.x0) / n;
    for (var v = 0; v <= o.max; v += o.minor) out += L(o.x0, Math.round((o.y0 - v * per) * 10) / 10, o.x1, Math.round((o.y0 - v * per) * 10) / 10, "#bfe3ee", v % o.step === 0 ? 0.9 : 0.4);
    for (var v2 = 0; v2 <= o.max; v2 += o.step) out += T(o.x0 - 5, Math.round((o.y0 - v2 * per + 3) * 10) / 10, String(v2), String(v2), { a: "end", s: 8.5 });
    o.bars.forEach(function (b, i) {
      var cx = o.x0 + gap * (i + 0.5), bw = gap * 0.42;
      out += R(Math.round((cx - bw / 2) * 10) / 10, Math.round((o.y0 - b[0] * per) * 10) / 10, Math.round(bw * 10) / 10, Math.round(b[0] * per * 10) / 10, o.col, o.edge, 0, 1);
      out += T(Math.round(cx * 10) / 10, o.y0 + 12, b[1], b[2], { s: 8 });
      if (b[3]) out += T(Math.round(cx * 10) / 10, o.y0 + 22, b[3], b[4], { s: 8 });
    });
    out += L(o.x0, o.y0, o.x1, o.y0, "currentColor", 1.2) + L(o.x0, o.y0, o.x0, o.y1, "currentColor", 1.2);
    o.yTitle.forEach(function (t, i) { out += T(10 + i * 10, Math.round((o.y0 + o.y1) / 2), t[0], t[1], { rot: -90, s: 8.5 }); });
    out += T(Math.round((o.x0 + o.x1) / 2), o.h - 4, o.xTitle[0], o.xTitle[1], { s: 8.5 });
    return S(o.w, o.h, out);
  }
  var figMJ = barChart({ w: 360, h: 214, x0: 50, x1: 352, y0: 172, y1: 22, max: 12, step: 2, minor: 1, col: "#f4a582", edge: "#b4532f",
    bars: [[2, "baby aged", "em bé", "3 months", "3 tháng"], [8, "child aged", "trẻ", "8 years", "8 tuổi"], [11, "boy aged", "nam", "15 years", "15 tuổi"],
      [9, "girl aged", "nữ", "15 years", "15 tuổi"], [10, "man aged", "nam", "50 years", "50 tuổi"], [8, "woman aged", "nữ", "50 years", "50 tuổi"]],
    yTitle: [["megajoules of energy", "số megajoule năng lượng"], ["needed each day", "cần mỗi ngày"]], xTitle: ["Person", "Người"] });

  var figFibre = S(340, 150,
    P("M30 40 C 90 40, 90 100, 150 100 S 230 40, 300 92", "none", "#e8a598", 15) + P("M30 40 C 90 40, 90 100, 150 100 S 230 40, 300 92", "none", "#fbe3dc", 9) +
    L(58, 40, 64, 44, "#2e8b57", 2.2) + L(98, 74, 101, 80, "#2e8b57", 2.2) + L(146, 99, 153, 100, "#2e8b57", 2.2) + L(205, 66, 211, 62, "#2e8b57", 2.2) + L(262, 66, 267, 72, "#2e8b57", 2.2) + L(288, 82, 292, 88, "#2e8b57", 2.2) +
    T(26, 24, "mouth", "miệng", { s: 9 }) + T(200, 30, "digestive system", "hệ tiêu hóa", { s: 9 }) + T(298, 116, "out as faeces", "ra ngoài theo phân", { s: 9 }) +
    L(118, 72, 98, 77, "#2e8b57", 0.8) + T(122, 70, "fibre (not digested)", "chất xơ (không tiêu hóa)", { a: "start", s: 9, c: "#2e8b57" }) +
    R(90, 128, 130, 9, "#d9483b", "none", 4) + T(155, 146, "blood: fibre does not go in", "máu: chất xơ không vào", { s: 9 }) +
    A(150, 108, 150, 126, "#8a94a6", 1.2) + L(144, 113, 156, 121, "#d9483b", 2) + L(156, 113, 144, 121, "#d9483b", 2));

  var figTriangle = S(360, 200,
    P("M110 10 L135 55 L85 55 Z", "#f4a3a3", "#ffffff", 2) + P("M85 55 L135 55 L160 100 L60 100 Z", "#a7d3f2", "#ffffff", 2) +
    P("M60 100 L160 100 L185 145 L35 145 Z", "#a8dba8", "#ffffff", 2) + P("M35 145 L185 145 L210 190 L10 190 Z", "#f6d38c", "#ffffff", 2) +
    T(110, 84, "protein", "protein", { ink: 1, s: 8.5 }) + T(110, 128, "fruit and vegetables", "trái cây và rau", { ink: 1, s: 8.5 }) + T(110, 172, "rice, bread, pasta", "cơm, bánh mì, mì ống", { ink: 1, s: 8.5 }) +
    L(124, 36, 218, 36) + T(222, 33, "not too many sweets", "không quá nhiều đồ ngọt", { a: "start", s: 8.5 }) + T(222, 44, "or fried foods", "hay đồ chiên rán", { a: "start", s: 8.5 }) +
    L(148, 78, 218, 78) + T(222, 75, "meat, fish, eggs, pulses,", "thịt, cá, trứng, đậu đỗ,", { a: "start", s: 8.5 }) + T(222, 86, "dairy: quite a lot – protein", "sữa: khá nhiều – protein", { a: "start", s: 8.5 }) +
    L(172, 122, 218, 122) + T(222, 112, "lots of fresh fruit and", "nhiều trái cây và rau", { a: "start", s: 8.5 }) + T(222, 123, "vegetables: minerals,", "tươi: chất khoáng,", { a: "start", s: 8.5 }) + T(222, 134, "vitamins and fibre", "vitamin và chất xơ", { a: "start", s: 8.5 }) +
    L(198, 168, 218, 168) + T(222, 164, "plenty of rice, bread, pasta", "nhiều cơm, bánh mì, mì ống", { a: "start", s: 8.5 }) + T(222, 175, "(whole grain): starch, fibre", "(nguyên hạt): tinh bột, chất xơ", { a: "start", s: 8.5 }));

  // ================= 7.3 Growth, development and health =================
  function cellR(x, y, w, h) { return R(x, y, w, h, "#eef3fb", "#555555", 7, 1) + C(x + w / 2, y + h / 2, 3.2, "#5b6abf"); }
  var figDivide = S(360, 96,
    C(22, 40, 18, "#eef3fb", "#555555") + C(22, 40, 4, "#5b6abf") +
    cellR(74, 24, 28, 15) + cellR(74, 40, 28, 15) +
    cellR(140, 14, 36, 25) + cellR(140, 40, 36, 25) +
    cellR(210, 14, 18, 25) + cellR(229, 14, 18, 25) + cellR(210, 40, 18, 25) + cellR(229, 40, 18, 25) +
    cellR(290, 10, 26, 30) + cellR(317, 10, 26, 30) + cellR(290, 41, 26, 30) + cellR(317, 41, 26, 30) +
    A(44, 40, 68, 40) + A(106, 40, 134, 40) + A(180, 40, 204, 40) + A(252, 40, 284, 40) +
    T(56, 80, "divides", "phân chia", { s: 8 }) + T(56, 90, "into two", "thành hai", { s: 8 }) +
    T(120, 80, "each cell", "mỗi tế bào", { s: 8 }) + T(120, 90, "grows", "lớn lên", { s: 8 }) +
    T(192, 80, "the cells", "các tế bào", { s: 8 }) + T(192, 90, "divide again", "lại phân chia", { s: 8 }) +
    T(268, 80, "each cell", "mỗi tế bào", { s: 8 }) + T(268, 90, "grows", "lớn lên", { s: 8 }));

  var ages = "", bw = 310 / 21;
  for (var ag = 0; ag <= 20; ag++) {
    var ax = Math.round((40 + ag * bw) * 10) / 10;
    ages += R(ax, 34, Math.round(bw * 10) / 10, 18, "none", "currentColor", 0, 0.6) + T(Math.round((ax + bw / 2) * 10) / 10, 46, String(ag), String(ag), { s: 7.5 });
  }
  var figStages = S(360, 60,
    "<defs><linearGradient id=\"s8u7-stages\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#7fb6f0\"/><stop offset=\"0.2\" stop-color=\"#9cb8e8\"/><stop offset=\"0.3\" stop-color=\"#f4a582\"/><stop offset=\"0.55\" stop-color=\"#f6c98a\"/><stop offset=\"0.7\" stop-color=\"#f7e26b\"/><stop offset=\"0.85\" stop-color=\"#f3b0a0\"/><stop offset=\"1\" stop-color=\"#e86f8f\"/></linearGradient></defs>" +
    R(40, 8, 310, 24, "url(#s8u7-stages)") +
    T(47, 24, "baby", "sơ sinh", { ink: 1, s: 8.5 }) + T(85, 24, "toddler", "tập đi", { ink: 1, s: 8.5 }) + T(158, 24, "child", "trẻ em", { ink: 1, s: 8.5 }) +
    T(266, 24, "adolescent", "vị thành niên", { ink: 1, s: 8.5 }) + T(328, 24, "adult", "trưởng thành", { ink: 1, s: 8.5 }) +
    ages + T(20, 41, "age in", "tuổi", { s: 8 }) + T(20, 51, "years", "(năm)", { s: 8 }));

  function exBox(x, head, headVi, col, lines) {
    var out = R(x, 6, 106, 78, "none", col, 6, 1.4) + R(x, 6, 106, 20, col, "none", 6) + T(x + 53, 20, head, headVi, { ink: 1, b: 1, s: 9 });
    lines.forEach(function (l, i) { out += T(x + 53, 42 + i * 13, l[0], l[1], { s: 9 }); });
    return out;
  }
  var figExercise = S(340, 90,
    exBox(4, "energy", "năng lượng", "#f6d38c", [["uses energy from", "dùng năng lượng"], ["food, so less is", "từ thức ăn, nên ít"], ["stored as fat", "bị tích thành mỡ"]]) +
    exBox(118, "heart and muscles", "tim và cơ", "#f4a582", [["work hard", "làm việc nặng"], ["and become", "và trở nên"], ["strong", "khỏe mạnh"]]) +
    exBox(232, "feelings", "tinh thần", "#bfe3c4", [["more cheerful", "vui vẻ hơn"], ["and positive", "và lạc quan"], ["about life", "về cuộc sống"]]));

  function smokeBox(y, head, headVi, col, l1, l2) {
    return R(122, y, 232, 36, "none", col, 6, 1.4) + R(122, y, 84, 36, col, "none", 6) + T(164, y + 22, head, headVi, { ink: 1, b: 1, s: 9 }) +
      T(214, y + 15, l1[0], l1[1], { a: "start", s: 9 }) + T(214, y + 28, l2[0], l2[1], { a: "start", s: 9 });
  }
  var figSmoke = S(360, 172,
    R(14, 80, 56, 10, "#ffffff", "#8a94a6") + R(70, 80, 16, 10, "#e3a25b", "#b4532f") + C(14, 85, 4, "#d9483b") +
    P("M12 78 C 4 66, 20 60, 12 48 S 18 30, 10 20", "none", "#8a94a6", 2) +
    A(90, 85, 120, 22, "#8a94a6", 1) + A(90, 85, 120, 64, "#8a94a6", 1) + A(90, 85, 120, 106, "#8a94a6", 1) + A(90, 85, 120, 148, "#8a94a6", 1) +
    smokeBox(4, "nicotine", "nicotine", "#f6d38c", ["addictive; narrows", "gây nghiện; làm hẹp"], ["blood vessels", "mạch máu"]) +
    smokeBox(46, "tar", "hắc ín", "#c9b9a6", ["dark and sticky;", "sẫm màu, dính;"], ["causes cancer", "gây ung thư"]) +
    smokeBox(88, "carbon monoxide", "carbon monoxide", "#cfd6de", ["joins haemoglobin, so", "kết hợp hemoglobin, nên"], ["less oxygen is carried", "ít oxygen được vận chuyển"]) +
    smokeBox(130, "particulates", "hạt bụi mịn", "#e8b4a0", ["trapped in the lungs;", "mắc lại trong phổi;"], ["alveoli walls break", "thành phế nang bị vỡ"]));

  function rbc(cx, badges) {
    var out = C(cx, 60, 38, "#d9483b") + C(cx, 60, 15, "#c23b2f");
    [[-24, -26], [24, -26], [-24, 26], [24, 26]].forEach(function (d, i) {
      var co = badges[i] === "CO";
      out += C(cx + d[0], 60 + d[1], 11, co ? "#6b7280" : "#3b82f6", "#ffffff", 1.4) + T(cx + d[0], 60 + d[1] + 3.5, co ? "CO" : "O₂", co ? "CO" : "O₂", { c: "#ffffff", b: 1, s: 8.5 });
    });
    return out;
  }
  var figCO = S(340, 122,
    T(80, 12, "non-smoker", "người không hút thuốc", { b: 1, s: 9.5 }) + rbc(80, ["O", "O", "O", "O"]) +
    T(80, 114, "haemoglobin carries oxygen", "hemoglobin mang oxygen", { s: 9 }) +
    T(255, 12, "smoker", "người hút thuốc", { b: 1, s: 9.5 }) + rbc(255, ["CO", "CO", "CO", "O"]) +
    T(255, 114, "carbon monoxide takes its place", "carbon monoxide chiếm chỗ", { s: 9 }));

  var alv = "";
  for (var ay2 = 30; ay2 <= 90; ay2 += 12) for (var ax2 = 44; ax2 <= 116; ax2 += 12) {
    var dx = ax2 - 80, dy = ay2 - 60;
    if (dx * dx + dy * dy <= 38 * 38) alv += C(ax2 + (ay2 % 24 ? 6 : 0), ay2, 6, "#f7c6c0", "#c96a5f", 0.9);
  }
  var figAlveoli = S(340, 122,
    T(80, 12, "healthy lung tissue", "mô phổi khỏe mạnh", { b: 1, s: 9.5 }) + alv + T(80, 114, "millions of tiny alveoli", "hàng triệu phế nang nhỏ li ti", { s: 9 }) +
    T(255, 12, "after particulates", "sau khi có hạt bụi mịn", { b: 1, s: 9.5 }) +
    C(236, 50, 20, "#f7c6c0", "#c96a5f", 0.9) + C(274, 46, 17, "#f7c6c0", "#c96a5f", 0.9) + C(248, 84, 18, "#f7c6c0", "#c96a5f", 0.9) + C(282, 80, 14, "#f7c6c0", "#c96a5f", 0.9) +
    C(232, 50, 1.6, "#333333") + C(276, 48, 1.6, "#333333") + C(250, 86, 1.6, "#333333") + C(244, 80, 1.6, "#333333") + C(280, 78, 1.6, "#333333") +
    T(255, 114, "fewer, bigger spaces", "ít khoang hơn, khoang to hơn", { s: 9 }));

  var figBirth = barChart({ w: 320, h: 200, x0: 56, x1: 312, y0: 160, y1: 20, max: 10, step: 2, minor: 0.5, col: "#f7e26b", edge: "#b59a1e",
    bars: [[3.5, "none", "không hút"], [8, "less than 15", "dưới 15"], [9, "15 or more", "từ 15 trở lên"]],
    yTitle: [["percentage of babies born", "phần trăm trẻ sinh ra"], ["with low birthweight", "nhẹ cân hơn bình thường"]], xTitle: ["cigarettes per day smoked by mother during pregnancy", "số điếu thuốc mẹ hút mỗi ngày khi mang thai"] });

  // ================= 7.4 Moving the body =================
  function half(m) { // one side of the skeleton; m = -1 left side of the picture, +1 right side
    var X = function (x) { return 170 + m * (170 - x); };
    var out = "";
    out += bone(X(168), 62, X(140), 66, 3.5);                                    // clavicle
    out += P("M" + X(142) + " 66 L" + X(158) + " 70 L" + X(150) + " 100 Z", "#efe6d2", BONE_E);   // scapula
    for (var i = 0; i < 7; i++) { var y = 74 + i * 7; out += P("M" + X(168) + " " + y + " C " + X(150) + " " + (y - 2) + ", " + X(142) + " " + (y + 4) + ", " + X(147) + " " + (y + 13), "none", "#c9bd9f", 2.2); }
    out += bone(X(141), 70, X(132), 138, 5);                                     // humerus
    out += bone(X(133), 142, X(130), 205, 3.5) + bone(X(127), 142, X(120), 204, 3.5);  // ulna (inner), radius (outer)
    out += C(X(122), 210, 2.6, BONE, BONE_E) + C(X(127), 211, 2.6, BONE, BONE_E) + C(X(132), 210, 2.6, BONE, BONE_E);
    [114, 120, 126, 132, 137].forEach(function (fx) { out += L(X(126), 214, X(fx), 236, BONE_E, 1.6); });
    out += bone(X(160), 198, X(156), 262, 6) + C(X(156), 266, 3.2, BONE, BONE_E);  // femur, knee cap
    out += bone(X(159), 270, X(158), 316, 4.5) + bone(X(151), 270, X(152), 314, 2.8); // tibia (inner), fibula (outer)
    out += P("M" + X(150) + " 318 L" + X(162) + " 318 L" + X(164) + " 326 L" + X(140) + " 326 Z", BONE, BONE_E);
    return out;
  }
  var spine = "";
  for (var sy = 52; sy <= 180; sy += 7) spine += R(166.5, sy, 7, 5, "#e6dcc4", BONE_E, 1.5, 0.6);
  var figSkeleton = S(340, 332,
    half(-1) + half(1) + spine +
    R(166, 68, 8, 40, "#efe6d2", BONE_E, 3) +
    P("M150 176 C 138 170, 136 192, 152 199 L 170 191 L 188 199 C 204 192, 202 170, 190 176 L 170 184 Z", "#efe6d2", BONE_E) +
    E(170, 30, 17, 20, BONE, BONE_E) + E(163, 30, 4, 5, "#c9bd9f") + E(177, 30, 4, 5, "#c9bd9f") + P("M160 44 L180 44 L176 54 L164 54 Z", BONE, BONE_E) +
    L(106, 26, 153, 28) + T(102, 29, "cranium", "hộp sọ", { a: "end", s: 9 }) +
    L(106, 62, 152, 64) + T(102, 65, "clavicle", "xương đòn", { a: "end", s: 9 }) +
    L(106, 88, 166, 88) + T(102, 91, "sternum", "xương ức", { a: "end", s: 9 }) +
    L(106, 108, 136, 108) + T(102, 111, "humerus", "xương cánh tay", { a: "end", s: 9 }) +
    L(106, 172, 132, 172) + T(102, 175, "ulna", "xương trụ", { a: "end", s: 9 }) +
    L(106, 190, 123, 190) + T(102, 193, "radius", "xương quay", { a: "end", s: 9 }) +
    L(106, 212, 120, 211) + T(102, 215, "carpals", "xương cổ tay", { a: "end", s: 9 }) +
    L(106, 232, 158, 232) + T(102, 235, "femur", "xương đùi", { a: "end", s: 9 }) +
    L(106, 290, 158, 290) + T(102, 293, "tibia", "xương chày", { a: "end", s: 9 }) +
    L(106, 306, 152, 306) + T(102, 309, "fibula", "xương mác", { a: "end", s: 9 }) +
    L(234, 48, 172, 58) + T(238, 51, "vertebral column", "cột sống", { a: "start", s: 9 }) +
    L(234, 84, 191, 84) + T(238, 87, "scapula", "xương bả vai", { a: "start", s: 9 }) +
    L(234, 104, 192, 102) + T(238, 107, "rib", "xương sườn", { a: "start", s: 9 }) +
    L(234, 186, 196, 184) + T(238, 189, "pelvic girdle", "đai hông", { a: "start", s: 9 }));

  var legs = "";
  [[60, 46, 30], [76, 52, 54], [88, 52, 80]].forEach(function (l) { legs += P("M" + (80 - 18) + " " + l[0] + " L" + (80 - l[1]) + " " + (l[0] + 6) + " L" + (80 - l[1] - 6) + " " + (l[0] + 16), "none", "#3a2a14", 2) + P("M" + (80 + 18) + " " + l[0] + " L" + (80 + l[1]) + " " + (l[0] + 6) + " L" + (80 + l[1] + 6) + " " + (l[0] + 16), "none", "#3a2a14", 2); });
  var figExo = S(330, 124,
    legs + E(80, 66, 24, 34, "#7a5a32", "#3a2a14", 2) + L(80, 36, 80, 100, "#3a2a14", 1.4) + C(80, 28, 10, "#7a5a32", "#3a2a14", 2) +
    L(74, 20, 66, 8, "#3a2a14", 1.4) + L(86, 20, 94, 8, "#3a2a14", 1.4) +
    T(80, 114, "insect: exoskeleton on the outside", "côn trùng: bộ xương ngoài", { s: 9 }) +
    C(250, 18, 11, "#f2d6c4", "#c99a7e") + P("M232 32 L268 32 L272 70 L262 70 L262 104 L238 104 L238 70 L228 70 Z", "#f2d6c4", "#c99a7e") +
    L(250, 34, 250, 74, BONE_E, 2) + L(240, 36, 260, 36, BONE_E, 2) + L(243, 76, 243, 102, BONE_E, 2) + L(257, 76, 257, 102, BONE_E, 2) + L(240, 74, 260, 74, BONE_E, 2) +
    L(232, 38, 230, 68, BONE_E, 1.6) + L(268, 38, 270, 68, BONE_E, 1.6) + C(250, 18, 6, "none", BONE_E, 1.4) +
    T(250, 114, "human: skeleton inside", "người: bộ xương bên trong", { s: 9 }));

  var figJoints = S(340, 150,
    bone(60, 16, 60, 70, 9) + bone(64, 76, 118, 76, 9) + C(60, 74, 7, BONE, BONE_E) + C(60, 74, 2, BONE_E) +
    P("M118 64 A 54 54 0 0 0 76 26", "none", "#d9483b", 1.4, true) + "<polygon points=\"76,26 84,24 80,32\" fill=\"#d9483b\"/>" +
    T(70, 108, "hinge joint", "khớp bản lề", { b: 1 }) + T(70, 121, "back and forth in one direction,", "qua lại theo một hướng,", { s: 8.5 }) + T(70, 133, "like a door hinge", "như bản lề cửa", { s: 8.5 }) +
    P("M196 40 L240 40 L240 44 A 20 20 0 0 0 240 80 L240 84 L196 84 Z", BONE, BONE_E) +
    bone(256, 62, 312, 62, 10) + C(240, 62, 17, BONE, BONE_E) +
    E(290, 62, 14, 30, "none", "#d9483b", 1.4) + "<polygon points=\"296,33 287,30 292,38\" fill=\"#d9483b\"/>" +
    T(210, 30, "socket", "ổ khớp", { s: 8.5 }) + L(226, 98, 236, 78) + T(222, 104, "ball", "chỏm cầu", { s: 8.5 }) +
    T(262, 120, "ball-and-socket joint", "khớp cầu", { b: 1 }) + T(262, 133, "moves in a complete circle", "chuyển động cả vòng tròn", { s: 8.5 }));

  var hand = "";
  [[128, 120], [133, 128], [138, 137], [143, 146], [147, 154]].forEach(function (h, i) {
    var y0 = h[0] + 4, y1 = h[1];
    hand += L(208, y0, 236, y1, BONE_E, 2.4) + L(240, y1 - i * 0.5, 258, y1 - 2 + i, BONE_E, 2) + C(238, y1, 1.6, BONE_E) + C(260, y1 - 2 + i, 1.4, BONE_E) + (i > 0 ? L(262, y1 - 2 + i, 276, y1 - 3 + 2 * i, BONE_E, 1.8) : "");
  });
  var figArm = S(360, 178,
    P("M20 12 L80 8 L96 30 L80 44 L58 46 L40 72 L26 74 Z", "#efe6d2", BONE_E) + C(86, 46, 9, BONE, BONE_E) +
    bone(86, 54, 84, 130, 7) + bone(80, 142, 192, 142, 5) + bone(92, 133, 192, 133, 4) + C(84, 136, 7, BONE, BONE_E) +
    C(197, 131, 3.4, BONE, BONE_E) + C(204, 131, 3.4, BONE, BONE_E) + C(197, 140, 3.4, BONE, BONE_E) + C(204, 140, 3.4, BONE, BONE_E) + C(200, 148, 3.4, BONE, BONE_E) + hand +
    L(118, 12, 70, 14) + T(122, 15, "scapula (shoulder blade)", "xương bả vai", { a: "start", s: 9 }) +
    L(118, 38, 94, 44) + T(122, 41, "ball-and-socket joint", "khớp cầu", { a: "start", s: 9 }) +
    L(118, 88, 89, 88) + T(122, 91, "humerus", "xương cánh tay", { a: "start", s: 9 }) +
    L(40, 152, 78, 141) + T(6, 162, "hinge joint at elbow", "khớp bản lề ở khuỷu", { a: "start", s: 9 }) +
    L(140, 120, 140, 131) + T(140, 116, "radius", "xương quay", { s: 9 }) +
    L(140, 156, 140, 145) + T(140, 166, "ulna", "xương trụ", { s: 9 }) +
    L(200, 114, 200, 127) + T(200, 110, "wrist bones, many joints", "xương cổ tay, nhiều khớp", { s: 8.5 }) +
    L(304, 116, 268, 128) + T(306, 112, "hinge joints in fingers", "khớp bản lề ở ngón tay", { s: 8.5 }) +
    L(222, 160, 224, 150) + T(222, 170, "hand bones", "xương bàn tay", { s: 8.5 }) +
    L(296, 160, 272, 152) + T(300, 170, "finger bones", "xương ngón tay", { s: 8.5 }));

  var figMuscles = S(340, 192,
    P("M30 20 L100 14 L118 36 L104 56 L84 58 L62 96 L46 98 Z", "#efe6d2", BONE_E) + C(112, 46, 9, BONE, BONE_E) +
    bone(112, 54, 112, 150, 7) + bone(104, 160, 262, 150, 5) + bone(120, 150, 262, 140, 4) + C(112, 154, 8, BONE, BONE_E) +
    L(124, 40, 112, 30, "#c9a27a", 2) + L(124, 40, 120, 26, "#c9a27a", 2) +
    P("M124 40 C 158 66, 158 120, 132 146 C 134 118, 132 72, 124 40 Z", MUS, MUS_E) + L(132, 146, 142, 146, "#c9a27a", 2.4) +
    P("M100 52 C 86 82, 86 130, 102 160 C 97 130, 96 82, 100 52 Z", MUS, MUS_E) + L(100, 52, 92, 42, "#c9a27a", 2) + L(100, 52, 106, 44, "#c9a27a", 2) +
    L(178, 22, 121, 30) + T(182, 25, "two tendons", "hai gân", { a: "start", s: 9 }) +
    L(178, 82, 152, 90) + T(182, 85, "biceps muscle", "cơ hai đầu", { a: "start", s: 9 }) +
    L(264, 120, 236, 141) + T(268, 120, "radius", "xương quay", { a: "start", s: 9 }) +
    L(264, 172, 236, 155) + T(268, 175, "ulna", "xương trụ", { a: "start", s: 9 }) +
    L(48, 116, 58, 84) + T(46, 128, "scapula", "xương bả vai", { s: 9 }) +
    L(60, 150, 90, 122) + T(46, 160, "triceps muscle", "cơ ba đầu", { s: 9 }) +
    L(86, 178, 112, 136) + T(86, 188, "humerus", "xương cánh tay", { s: 9 }) +
    L(44, 44, 92, 44) + T(4, 47, "tendons", "gân", { a: "start", s: 9 }));

  function armPanel(ox, bent) {
    var o = function (x) { return x + ox; };
    var out = P("M" + o(20) + " 22 L" + o(66) + " 18 L" + o(76) + " 32 L" + o(48) + " 58 Z", "#efe6d2", BONE_E) + C(o(64), 28, 7, BONE, BONE_E) + bone(o(64), 32, o(64), 132, 6) + C(o(64), 136, 6, BONE, BONE_E);
    if (bent) {
      out += bone(o(58), 140, o(170), 104, 5) + bone(o(68), 132, o(170), 97, 4);
      out += P("M" + o(70) + " 30 C" + o(106) + " 58, " + o(106) + " 106, " + o(78) + " 126 C" + o(82) + " 100, " + o(80) + " 60, " + o(70) + " 30 Z", MUS, MUS_E);
      out += P("M" + o(58) + " 36 C" + o(51) + " 70, " + o(51) + " 112, " + o(57) + " 138 C" + o(55) + " 112, " + o(55) + " 70, " + o(58) + " 36 Z", MUS, MUS_E);
      out += A(o(92), 98, o(92), 70, "#3b82f6", 1.6) + A(o(84), 42, o(84), 62, "#3b82f6", 1.2) + A(o(132), 112, o(132), 86, "#3b82f6", 2);
    } else {
      out += bone(o(58), 140, o(78), 194, 5) + bone(o(68), 134, o(88), 192, 4);
      out += P("M" + o(70) + " 30 C" + o(80) + " 70, " + o(80) + " 110, " + o(72) + " 134 C" + o(74) + " 110, " + o(74) + " 70, " + o(70) + " 30 Z", MUS, MUS_E);
      out += P("M" + o(58) + " 36 C" + o(32) + " 70, " + o(32) + " 112, " + o(54) + " 140 C" + o(50) + " 112, " + o(50) + " 70, " + o(58) + " 36 Z", MUS, MUS_E);
      out += A(o(38), 60, o(38), 84, "#3b82f6", 1.2) + A(o(38), 124, o(38), 100, "#3b82f6", 1.2) + A(o(48), 160, o(56), 188, "#3b82f6", 2);
    }
    return out;
  }
  var figBend = S(360, 200,
    armPanel(0, true) + T(90, 12, "bending the arm", "gập tay", { b: 1, s: 9.5 }) +
    T(136, 80, "radius moves up", "xương quay đi lên", { a: "start", s: 8.5 }) +
    T(96, 166, "biceps contracts (shorter)", "cơ hai đầu co (ngắn lại)", { s: 9 }) + T(96, 179, "triceps relaxes", "cơ ba đầu dãn", { s: 9 }) +
    armPanel(180, false) + T(270, 12, "straightening the arm", "duỗi tay", { b: 1, s: 9.5 }) +
    T(310, 150, "triceps contracts", "cơ ba đầu co", { s: 9 }) + T(310, 163, "biceps relaxes", "cơ hai đầu dãn", { s: 9 }) + T(310, 186, "ulna moves down", "xương trụ đi xuống", { s: 8.5 }));

  var hooks = "";
  [[200, "1"], [160, "2"], [120, "3"], [80, "4"]].forEach(function (h) {
    hooks += P("M" + h[0] + " 138 L" + h[0] + " 130 A 4 4 0 1 1 " + (h[0] + 4) + " 126", "none", "#555555", 1.4) + T(h[0] + 2, 118, h[1], h[1], { s: 8.5, b: 1, ink: 1 });
  });
  var figModelArm = S(360, 204,
    R(70, 10, 180, 150, "#efe3b5", "#b59a5a") + R(210, 22, 18, 130, "#8b6a43", "none", 6) + C(219, 32, 4, "#ffffff", "#333333") +
    R(40, 138, 188, 18, "#8b6a43", "none", 6) + C(219, 147, 4, "#ffffff", "#333333") + hooks +
    C(200, 40, 5, "none", "#555555", 1.4) + R(194, 48, 12, 52, "#e9eef5", "#555555", 3) + L(197, 58, 203, 58, "#555555") + L(197, 68, 203, 68, "#555555") + L(197, 78, 203, 78, "#555555") + L(197, 88, 203, 88, "#555555") + L(200, 100, 200, 124, "#555555", 1.2) +
    L(44, 147, 44, 166, "#555555", 1.2) + R(32, 166, 24, 6, "#6b7280") + R(32, 173, 24, 6, "#6b7280") + R(32, 180, 24, 6, "#6b7280") +
    L(40, 17, 72, 17) + T(8, 20, "support", "tấm đỡ", { a: "start", s: 9 }) +
    L(238, 32, 228, 32) + T(242, 29, "'humerus' firmly", "«xương cánh tay» gắn", { a: "start", s: 8.5 }) + T(242, 40, "fixed to support", "chặt vào tấm đỡ", { a: "start", s: 8.5 }) +
    L(238, 66, 228, 66) + T(242, 63, "wood or card for", "gỗ hoặc bìa cứng", { a: "start", s: 8.5 }) + T(242, 74, "the 'humerus'", "làm «xương cánh tay»", { a: "start", s: 8.5 }) +
    L(238, 92, 206, 80) + T(242, 95, "forcemeter", "lực kế", { a: "start", s: 8.5 }) +
    L(238, 147, 224, 147) + T(242, 144, "'radius' on a freely", "«xương quay» nối bằng", { a: "start", s: 8.5 }) + T(242, 155, "moving pivot", "chốt quay tự do", { a: "start", s: 8.5 }) +
    L(140, 166, 140, 157) + T(140, 176, "'radius' (wood or card)", "«xương quay» (gỗ hoặc bìa)", { s: 8.5 }) +
    T(140, 190, "hooks at 10 cm intervals", "các móc cách nhau 10 cm", { s: 8.5 }) +
    T(44, 198, "masses", "quả nặng", { s: 8.5 }));

  // ================= the page =================
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 7,
    sections: {
      "7.1": {
        blocks: [
          { q: [
            { en: "Getting started: which kinds of food are best for giving you energy?", vi: "Khởi động: loại thức ăn nào cho em nhiều năng lượng nhất?" },
            { en: "What happens to your food after you swallow it, before it gives you energy?", vi: "Thức ăn đi đâu, biến đổi ra sao sau khi em nuốt và trước khi nó cho em năng lượng?" }
          ] },
          { h: { en: "Carbohydrates, fats and proteins", vi: "Carbohydrate, chất béo và protein" } },
          { key: { en: "Each food on a plate has a job: some give you ==energy==, some help you ==grow and repair==.", vi: "Mỗi món trên đĩa có một nhiệm vụ: có món cho em ==năng lượng==, có món giúp em ==lớn lên và tự sửa chữa==." }, ideas: [0, 1, 2] },
          { fig: { svg: figPlate, caption: { en: "One plate, different foods, different nutrients", vi: "Một đĩa ăn, nhiều món, nhiều chất dinh dưỡng khác nhau" } } },
          { pts: [
            { en: "Rice contains a lot of **starch**. Starch is one kind of **carbohydrate**.", vi: "Cơm chứa nhiều **tinh bột (starch)**. Tinh bột là một loại **chất bột đường (carbohydrate)**." },
            { en: "After you eat starch, your body breaks it down into a sugar called ==glucose==.", vi: "Sau khi em ăn tinh bột, cơ thể phân giải nó thành một loại đường gọi là ==glucose==." },
            { en: "Your cells use glucose as the fuel for respiration, which releases energy.", vi: "Tế bào dùng glucose làm nhiên liệu cho hô hấp tế bào, quá trình giải phóng năng lượng." },
            { en: "So starch, sugar and the other carbohydrates are needed to give you energy.", vi: "Vì vậy tinh bột, đường và các carbohydrate khác cần để cho em năng lượng." }
          ], ideas: [0] },
          { fig: { svg: figGlucose, caption: { en: "From starch to energy", vi: "Từ tinh bột đến năng lượng" }, wide: true } },
          { pts: [
            { en: "Chicken and beans are rich in **protein**.", vi: "Thịt gà và đậu giàu **protein (protein)**." },
            { en: "Protein is used to build new cells, so you need it to ==grow and to repair damage==.", vi: "Protein dùng để tạo tế bào mới, nên em cần nó để ==lớn lên và sửa chữa chỗ bị tổn thương==." },
            { en: "Your body also needs protein to make haemoglobin and antibodies.", vi: "Cơ thể cũng cần protein để tạo hemoglobin và kháng thể." }
          ], ideas: [1] },
          { pts: [
            { en: "Avocado contains **fat** and **oil**.", vi: "Quả bơ chứa **chất béo (fat)** và **dầu (oil)**." },
            { en: "The two are very alike, but at normal temperatures ==fat is solid and oil is liquid==.", vi: "Hai chất rất giống nhau, nhưng ở nhiệt độ thường ==chất béo ở thể rắn, còn dầu ở thể lỏng==." },
            { en: "Fat and oil give you energy, and your body needs them to build cell membranes.", vi: "Chất béo và dầu cho em năng lượng, và cơ thể cần chúng để tạo màng tế bào." }
          ], ideas: [2] },
          { key: { en: "Protein, carbohydrate and fat are **nutrients**: substances in food that you need to ==stay healthy==.", vi: "Protein, carbohydrate và chất béo là **chất dinh dưỡng (nutrients)**: các chất có trong thức ăn mà em cần để ==giữ sức khỏe==." }, ideas: [3] },
          { fig: { svg: figSources, caption: { en: "Good sources of protein, starch and fat", vi: "Nguồn protein, tinh bột và chất béo tốt" } } },
          { pts: [
            { en: "Good sources of protein: meat, fish, eggs and beans.", vi: "Nguồn protein tốt: thịt, cá, trứng và các loại đậu." },
            { en: "Good sources of starch: maize, sweet potato, bread, pasta, potatoes and rice.", vi: "Nguồn tinh bột tốt: ngô, khoai lang, bánh mì, mì ống, khoai tây và gạo." },
            { en: "Foods that contain a lot of fat: butter, cream and cheese.", vi: "Thức ăn chứa nhiều chất béo: bơ, kem và phô mai." }
          ], ideas: [3] },
          { pts: [
            { en: "Activity 7.1.1 (with a partner): list everything you both have eaten today. Circle protein-rich foods in green and carbohydrate-rich foods in blue.", vi: "Hoạt động 7.1.1 (theo cặp): liệt kê mọi thứ hai bạn đã ăn hôm nay. Khoanh xanh lá món nhiều protein, khoanh xanh dương món nhiều carbohydrate." },
            { en: "Check your list with the internet or a reference book, and correct anything you got wrong.", vi: "Kiểm tra danh sách bằng internet hoặc sách tham khảo, và sửa chỗ sai." }
          ], ideas: [3] },
          { h: { en: "Energy stores", vi: "Kho dự trữ năng lượng" } },
          { key: { en: "You need energy all the time, even when you are not eating, so the body ==keeps energy stores==.", vi: "Em cần năng lượng mọi lúc, cả khi không ăn, nên cơ thể ==có những kho dự trữ năng lượng==." }, ideas: [4] },
          { pts: [
            { en: "Almost all your energy comes from the carbohydrates and fats you eat. Protein is used for energy if those run out.", vi: "Gần như toàn bộ năng lượng đến từ carbohydrate và chất béo em ăn. Khi chúng hết, cơ thể mới lấy năng lượng từ protein." },
            { en: "A little carbohydrate is stored in cells, mostly in the liver and muscles: a ==short-term store==.", vi: "Một ít carbohydrate được dự trữ trong tế bào, chủ yếu ở gan và cơ: ==kho ngắn hạn==." },
            { en: "Fat is the ==long-term store==, kept in special cells under the skin and around some organs.", vi: "Chất béo là ==kho dài hạn==, nằm trong các tế bào đặc biệt dưới da và quanh một số cơ quan." },
            { en: "Fat under the skin also insulates the body. Seals in icy seas have a thick layer of it, so they lose less heat.", vi: "Mỡ dưới da còn cách nhiệt cho cơ thể. Hải cẩu ở vùng biển băng giá có lớp mỡ dày nên ít mất nhiệt." }
          ], ideas: [4] },
          { fig: { svg: figStores, caption: { en: "Energy stores in the body", vi: "Các kho năng lượng trong cơ thể" } } },
          { h: { en: "Think like a scientist: testing foods for starch", vi: "Suy nghĩ như nhà khoa học: thử tinh bột trong thức ăn" } },
          { key: { en: "Iodine solution is orange-brown; when it mixes with starch it turns ==very dark blue-black==.", vi: "Dung dịch iodine màu nâu cam; khi gặp tinh bột nó chuyển ==xanh đen rất đậm==." }, ideas: [5] },
          { pts: [
            { en: "This extension activity finds out which kinds of food contain starch.", vi: "Hoạt động mở rộng này tìm xem loại thức ăn nào chứa tinh bột." },
            { en: "You need: at least six different foods, plates to keep the pieces apart, a white tile, and iodine solution with a dropper.", vi: "Cần: ít nhất sáu loại thức ăn, đĩa để các mẩu thức ăn tách riêng, một đĩa sứ trắng, và lọ dung dịch iodine có ống nhỏ giọt." }
          ], ideas: [5] },
          { pts: [
            { en: "1. Collect six foods – some from plants, some from animals – and keep them ==completely separate==.", vi: "1. Lấy sáu loại thức ăn – có loại từ thực vật, có loại từ động vật – và giữ chúng ==hoàn toàn tách riêng==." },
            { en: "2. Draw a results table: food · colour of the iodine solution after adding it · does the food contain starch?", vi: "2. Kẻ bảng kết quả: thức ăn · màu dung dịch iodine sau khi nhỏ · thức ăn có chứa tinh bột không?" },
            { en: "3. Put a small piece of the first food on the white tile.", vi: "3. Đặt một mẩu nhỏ của thức ăn thứ nhất lên đĩa sứ trắng." },
            { en: "4. Add a few drops of iodine solution and record the colour in your table.", vi: "4. Nhỏ vài giọt dung dịch iodine và ghi màu vào bảng." },
            { en: "5. Clean the tile, then repeat steps 3 and 4 for each other food, cleaning the tile every time.", vi: "5. Rửa sạch đĩa, rồi lặp lại bước 3 và 4 với từng thức ăn còn lại, lần nào cũng rửa đĩa." },
            { en: "6. Fill in the last column of your table.", vi: "6. Điền cột cuối cùng của bảng." }
          ], ideas: [5] },
          { fig: { svg: figIodine, caption: { en: "Testing pieces of food with iodine solution", vi: "Thử các mẩu thức ăn bằng dung dịch iodine" } } },
          { q: [
            { en: "Why was it important to keep all the foods apart from one another?", vi: "Vì sao cần giữ các thức ăn tách riêng nhau?" },
            { en: "Suggest why a white tile is a good choice for this experiment.", vi: "Thử giải thích vì sao nên dùng đĩa sứ trắng trong thí nghiệm này." },
            { en: "Which column of your table shows your results, and which shows your conclusions?", vi: "Cột nào trong bảng là kết quả, cột nào là kết luận?" },
            { en: "Did any of the foods from plants contain starch?", vi: "Có thức ăn nào từ thực vật chứa tinh bột không?" },
            { en: "Did any of the foods from animals contain starch?", vi: "Có thức ăn nào từ động vật chứa tinh bột không?" }
          ] },
          { q: [
            { en: "Make a three-column table – nutrient · foods with a lot of it · why the body needs it – and fill it in for protein, carbohydrate and fat.", vi: "Kẻ bảng ba cột – chất dinh dưỡng · thức ăn giàu chất đó · vì sao cơ thể cần – rồi điền cho protein, carbohydrate và chất béo." },
            { en: "Explain how the meaning of the word 'food' differs from the meaning of 'nutrient'.", vi: "Giải thích nghĩa của từ «thức ăn» khác nghĩa của từ «chất dinh dưỡng» như thế nào." }
          ] },
          { h: { en: "Vitamins", vi: "Vitamin" } },
          { key: { en: "**Vitamins** are nutrients needed in ==only small amounts==, but without them you can become ill.", vi: "**Vitamin (vitamins)** là chất dinh dưỡng chỉ cần ==một lượng nhỏ==, nhưng thiếu chúng em có thể bị bệnh." }, ideas: [6] },
          { pts: [
            { en: "There are many kinds of vitamin, and each kind is named with a letter.", vi: "Có nhiều loại vitamin, mỗi loại được đặt tên bằng một chữ cái." }
          ], ideas: [6] },
          { h: { en: "Vitamin A", vi: "Vitamin A" } },
          { pts: [
            { en: "**Vitamin A** helps your eyes work well – it matters most for ==seeing when it is quite dark==.", vi: "**Vitamin A (vitamin A)** giúp mắt hoạt động tốt – quan trọng nhất là để ==nhìn khi trời khá tối==." },
            { en: "People who get too little vitamin A may not be able to see anything at night.", vi: "Người thiếu vitamin A có thể không nhìn thấy gì vào ban đêm." },
            { en: "It also helps your white blood cells to fight pathogens.", vi: "Nó cũng giúp bạch cầu chống lại mầm bệnh." },
            { en: "Sources: green vegetables, carrots, squash such as pumpkin, fruit, foods made from milk such as cheese, and some fish.", vi: "Nguồn: rau xanh, cà rốt, các loại bí như bí đỏ, trái cây, thức ăn làm từ sữa như phô mai, và một số loại cá." }
          ], ideas: [6] },
          { h: { en: "Vitamin C", vi: "Vitamin C" } },
          { pts: [
            { en: "**Vitamin C** keeps skin strong and helps it ==heal quickly==; it also keeps blood vessels and bones healthy.", vi: "**Vitamin C (vitamin C)** giữ da chắc khỏe và giúp da ==mau lành==; nó cũng giữ mạch máu và xương khỏe mạnh." },
            { en: "Too little vitamin C causes ==scurvy==: the person feels weak and the gums may swell and bleed.", vi: "Thiếu vitamin C gây ==bệnh scorbut (scurvy)==: người bệnh thấy yếu, lợi có thể sưng và chảy máu." },
            { en: "Sources: fresh fruit and vegetables – citrus fruits are especially rich – plus potatoes and colourful berries.", vi: "Nguồn: trái cây và rau tươi – quả họ cam quýt đặc biệt giàu – cùng khoai tây và các loại quả mọng nhiều màu." },
            { en: "Long ago, sailors on long voyages often got scurvy, because they had no fresh fruit or vegetables.", vi: "Ngày xưa, thủy thủ đi biển dài ngày thường bị scorbut vì không có trái cây, rau tươi để ăn." }
          ], ideas: [7] },
          { h: { en: "Vitamin D", vi: "Vitamin D" } },
          { pts: [
            { en: "**Vitamin D** is needed for strong bones and teeth: it helps the body ==absorb calcium== from food.", vi: "**Vitamin D (vitamin D)** cần cho xương và răng chắc: nó giúp cơ thể ==hấp thụ calcium== từ thức ăn." },
            { en: "Few foods contain it – oily fish is probably the best. Most people make most of it ==in their skin, in sunlight==.", vi: "Ít thức ăn chứa vitamin D – cá béo có lẽ là nguồn tốt nhất. Phần lớn người ta tự tạo ra nó ==ở da, khi có nắng==." },
            { en: "People who never get sunlight on their skin may lack it – more likely far from the equator, or where there is little sunshine.", vi: "Người không bao giờ được nắng chiếu vào da có thể thiếu nó – dễ xảy ra ở nơi xa xích đạo hoặc ít nắng." },
            { en: "In children, too little vitamin D stops bones growing normally: an illness called ==rickets==.", vi: "Ở trẻ em, thiếu vitamin D làm xương không phát triển bình thường: bệnh ==còi xương (rickets)==." }
          ], ideas: [8] },
          { fig: { svg: figVitamins, caption: { en: "Vitamins A, C and D", vi: "Vitamin A, C và D" }, wide: true } },
          { pts: [
            { en: "Activity 7.1.2 (groups of three): divide a big sheet of paper into three equal parts – Vitamin A, Vitamin C, Vitamin D.", vi: "Hoạt động 7.1.2 (nhóm ba): chia một tờ giấy lớn thành ba phần bằng nhau – Vitamin A, Vitamin C, Vitamin D." },
            { en: "Find out which foods are rich in each vitamin, then draw them, or stick on pictures from packets or magazines.", vi: "Tìm xem thức ăn nào giàu mỗi vitamin, rồi vẽ chúng, hoặc dán hình cắt từ bao bì hay tạp chí." }
          ], ideas: [8] },
          { h: { en: "Minerals", vi: "Chất khoáng" } },
          { key: { en: "You need several kinds of **minerals**; two of the most important are ==calcium and iron==.", vi: "Em cần nhiều loại **chất khoáng (minerals)**; hai loại quan trọng nhất là ==calcium và sắt==." }, ideas: [9] },
          { pts: [
            { en: "Calcium: bones and teeth contain it, so you need plenty to make them strong.", vi: "Calcium: xương và răng chứa calcium, nên em cần nhiều để chúng chắc khỏe." },
            { en: "Foods made from milk are excellent sources; seeds and some nuts, such as almonds, also contain a lot.", vi: "Thức ăn làm từ sữa là nguồn tuyệt vời; hạt và một số loại quả hạch, như hạnh nhân, cũng chứa nhiều." }
          ], ideas: [9] },
          { pts: [
            { en: "Iron is needed to make haemoglobin.", vi: "Sắt cần để tạo hemoglobin." },
            { en: "Too little iron → too little haemoglobin → ==not enough oxygen== is carried around the body.", vi: "Thiếu sắt → thiếu hemoglobin → ==không đủ oxygen== được vận chuyển đi khắp cơ thể." },
            { en: "This causes an illness called **anaemia**, which makes a person feel ==very tired==.", vi: "Điều đó gây ra bệnh **thiếu máu (anaemia)**, khiến người bệnh ==rất mệt mỏi==." },
            { en: "Good sources of iron: meat (especially red meat), dark green vegetables, many fish and shellfish, some nuts and seeds.", vi: "Nguồn sắt tốt: thịt (nhất là thịt đỏ), rau xanh đậm, nhiều loại cá và hải sản có vỏ, một số quả hạch và hạt." }
          ], ideas: [10] },
          { fig: { svg: figMinerals, caption: { en: "Calcium and iron", vi: "Calcium và sắt" } } },
          { q: [
            { en: "Draw a table like the one in question 1, but for vitamin A, vitamin C, vitamin D, calcium and iron. Then complete it.", vi: "Kẻ một bảng như ở câu 1, nhưng cho vitamin A, vitamin C, vitamin D, calcium và sắt. Rồi hoàn thành bảng." },
            { en: "Use what you know about respiration to explain why a person with anaemia does not have much energy.", vi: "Dùng hiểu biết về hô hấp tế bào để giải thích vì sao người bị thiếu máu không có nhiều năng lượng." },
            { en: "Bell peppers stuffed with lentils and vegetables and topped with cheese contain a lot of iron and calcium. Which other nutrients might they contain? Explain.", vi: "Ớt chuông nhồi đậu lăng, rau và phủ phô mai chứa nhiều sắt và calcium. Món này có thể còn chứa chất dinh dưỡng nào khác? Giải thích." }
          ] },
          { h: { en: "Water", vi: "Nước" } },
          { key: { en: "One more nutrient must go into your body every day: ==water==.", vi: "Còn một chất dinh dưỡng nữa phải đưa vào cơ thể mỗi ngày: ==nước==." }, ideas: [11] },
          { pts: [
            { en: "Cells and blood contain a lot of water: ==almost 60%== of a person's body mass is water.", vi: "Tế bào và máu chứa rất nhiều nước: ==gần 60%== khối lượng cơ thể một người là nước." },
            { en: "Water in cells lets the chemicals inside dissolve, so they can react together – and these reactions keep us alive.", vi: "Nước trong tế bào giúp các chất bên trong hòa tan để phản ứng với nhau – và những phản ứng này giữ cho ta sống." },
            { en: "Water in blood lets it flow easily, carrying substances all over the body.", vi: "Nước trong máu giúp máu chảy dễ dàng, vận chuyển các chất đi khắp cơ thể." },
            { en: "Check yourself: can you list the six types of nutrient, say why you need each one, and name foods that contain them?", vi: "Tự kiểm tra: em có kể được sáu loại chất dinh dưỡng, nói vì sao cần từng loại và kể thức ăn chứa chúng không?" }
          ], ideas: [11] },
          { fig: { svg: figWater, caption: { en: "Water in the body", vi: "Nước trong cơ thể" } } }
        ],
        defs: {
          "starch": { en: "a carbohydrate that plants store, found in rice, bread and potatoes; the body breaks it down into glucose", vi: "một loại carbohydrate thực vật dự trữ, có trong cơm, bánh mì, khoai; cơ thể phân giải nó thành glucose" },
          "carbohydrate": { en: "a nutrient, such as starch or sugar, that gives you energy", vi: "chất dinh dưỡng như tinh bột hay đường, cho em năng lượng" },
          "protein": { en: "a nutrient used to make new cells, so the body can grow and repair itself", vi: "chất dinh dưỡng dùng để tạo tế bào mới, giúp cơ thể lớn lên và tự sửa chữa" },
          "fat": { en: "a nutrient that gives energy and is used to make cell membranes; solid at normal temperatures", vi: "chất dinh dưỡng cho năng lượng và dùng để tạo màng tế bào; ở thể rắn ở nhiệt độ thường" },
          "oil": { en: "very like fat, but liquid at normal temperatures", vi: "rất giống chất béo, nhưng ở thể lỏng ở nhiệt độ thường" },
          "nutrients": { en: "substances in food that you need to stay healthy", vi: "các chất có trong thức ăn mà em cần để giữ sức khỏe" },
          "vitamins": { en: "nutrients needed in only small amounts; each kind is named with a letter", vi: "chất dinh dưỡng chỉ cần một lượng nhỏ; mỗi loại được đặt tên bằng một chữ cái" },
          "vitamin A": { en: "a vitamin needed for good vision, especially in dim light", vi: "vitamin cần cho mắt nhìn tốt, nhất là khi trời tối" },
          "vitamin C": { en: "a vitamin that keeps skin, blood vessels and bones healthy; too little causes scurvy", vi: "vitamin giữ da, mạch máu và xương khỏe; thiếu sẽ bị scorbut" },
          "vitamin D": { en: "a vitamin that helps the body absorb calcium, for strong bones and teeth", vi: "vitamin giúp cơ thể hấp thụ calcium, cho xương và răng chắc" },
          "minerals": { en: "nutrients such as calcium and iron that the body needs in small amounts", vi: "chất dinh dưỡng như calcium và sắt mà cơ thể cần một lượng nhỏ" },
          "anaemia": { en: "an illness caused by too little iron, so too little haemoglobin; the person feels very tired", vi: "bệnh do thiếu sắt nên thiếu hemoglobin; người bệnh rất mệt mỏi" }
        },
        extend: [
          { src: 0, icon: "🍚", tag: { en: "Vietnam", vi: "Việt Nam" }, q: { en: "What do Vietnamese textbooks call these nutrients?", vi: "SGK Việt Nam gọi các chất dinh dưỡng này là gì?" }, a: { en: "Carbohydrate is 'chất bột đường', protein is 'chất đạm' and fat is 'lipid'. Rice, maize, potatoes and cassava are our ==main sources of starch==.", vi: "Carbohydrate là «chất bột đường», protein là «chất đạm», chất béo là «lipid». Gạo, ngô, khoai, sắn là ==nguồn tinh bột chính== của bữa ăn Việt." } },
          { src: 1, icon: "⚡", tag: { en: "Energy", vi: "Năng lượng" }, q: { en: "Which nutrient packs the most energy into each gram?", vi: "Chất dinh dưỡng nào chứa nhiều năng lượng nhất trong mỗi gam?" }, a: { en: "Fat: about 37 kJ per gram, while carbohydrate and protein give about 17 kJ – so fat is a ==compact energy store==.", vi: "Chất béo: khoảng 37 kJ mỗi gam, còn carbohydrate và protein chỉ khoảng 17 kJ – nên chất béo là ==kho năng lượng gọn nhẹ==." } },
          { src: 2, icon: "⛵", tag: { en: "History", vi: "Lịch sử" }, q: { en: "How was scurvy first cured?", vi: "Bệnh scorbut được chữa lần đầu thế nào?" }, a: { en: "In 1747 the navy doctor James Lind gave sailors with scurvy oranges and lemons, and they soon got better – one of the ==first controlled experiments==.", vi: "Năm 1747, bác sĩ hải quân James Lind cho thủy thủ bị scorbut ăn cam, chanh và họ khỏi nhanh – một trong những ==thí nghiệm có đối chứng đầu tiên==." } },
          { src: 3, icon: "☀️", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "How does sunshine help your bones?", vi: "Ánh nắng giúp xương em thế nào?" }, a: { en: "Ultraviolet light from the Sun lets your skin ==make vitamin D==. A few minutes of early-morning sun each day helps children avoid rickets.", vi: "Tia cực tím của Mặt Trời giúp da ==tạo ra vitamin D==. Tắm nắng sáng sớm vài phút mỗi ngày giúp trẻ phòng còi xương." } }
        ]
      },

      "7.2": {
        blocks: [
          { q: [
            { en: "Getting started: can you name the six nutrients that you need to eat?", vi: "Khởi động: em có kể được sáu chất dinh dưỡng cần ăn không?" },
            { en: "Which three nutrients can give you energy?", vi: "Ba chất dinh dưỡng nào có thể cho em năng lượng?" },
            { en: "Which two groups of nutrients are needed in only small amounts?", vi: "Hai nhóm chất dinh dưỡng nào chỉ cần lượng nhỏ?" }
          ] },
          { h: { en: "Diet", vi: "Chế độ ăn" } },
          { key: { en: "A **balanced diet** gives you ==every kind of nutrient== and ==the right amount of energy==.", vi: "**Chế độ ăn cân bằng (balanced diet)** cho em ==đủ mọi loại chất dinh dưỡng== và ==đúng lượng năng lượng==." }, ideas: [0] },
          { pts: [
            { en: "Your diet is the food that you eat each day.", vi: "Chế độ ăn là thức ăn em ăn mỗi ngày." },
            { en: "It should give you some of every kind of nutrient, and the right amount of energy.", vi: "Nó nên cho em một ít của mọi loại chất dinh dưỡng, và đúng lượng năng lượng." }
          ], ideas: [0] },
          { h: { en: "How much energy?", vi: "Cần bao nhiêu năng lượng?" } },
          { key: { en: "Each day, the energy in your food should be ==about equal to== the energy you use up.", vi: "Mỗi ngày, năng lượng trong thức ăn nên ==xấp xỉ bằng== năng lượng em sử dụng hết." }, ideas: [1] },
          { pts: [
            { en: "Most of your energy comes from the carbohydrates and fat that you eat.", vi: "Phần lớn năng lượng đến từ carbohydrate và chất béo em ăn." }
          ], ideas: [1] },
          { fig: { svg: figBalance, caption: { en: "Energy in and energy used", vi: "Năng lượng ăn vào và năng lượng sử dụng" } } },
          { pts: [
            { en: "Different people use different amounts of energy:", vi: "Mỗi người dùng lượng năng lượng khác nhau:" },
            { en: "lots of sport, or walking and running a lot each day → you use ==more energy==;", vi: "chơi thể thao nhiều, đi bộ hay chạy nhiều mỗi ngày → em dùng ==nhiều năng lượng hơn==;" },
            { en: "not moving around much → you use less energy;", vi: "ít di chuyển → em dùng ít năng lượng hơn;" },
            { en: "some people's genes make their body use energy faster than other people doing the same thing;", vi: "gen của một số người làm cơ thể họ dùng năng lượng nhanh hơn người khác khi làm cùng một việc;" },
            { en: "growing fast → you need extra energy to help your cells divide;", vi: "đang lớn nhanh → em cần thêm năng lượng để tế bào phân chia;" },
            { en: "tall people use more energy to move their body around than small people.", vi: "người cao dùng nhiều năng lượng để di chuyển cơ thể hơn người nhỏ bé." }
          ], ideas: [2] },
          { h: { en: "Different diets", vi: "Những chế độ ăn khác nhau" } },
          { key: { en: "Everyone needs plenty of minerals and vitamins, but people ==need different amounts== of protein and carbohydrate.", vi: "Ai cũng cần nhiều chất khoáng và vitamin, nhưng mỗi người ==cần lượng protein và carbohydrate khác nhau==." }, ideas: [3] },
          { pts: [
            { en: "Young people who are still growing need ==a lot of protein== to make new cells.", vi: "Người trẻ còn đang lớn cần ==nhiều protein== để tạo tế bào mới." },
            { en: "If they use a lot of energy, they must eat enough carbohydrate to give them plenty of energy.", vi: "Nếu dùng nhiều năng lượng, họ phải ăn đủ carbohydrate để có nhiều năng lượng." },
            { en: "They need a little fat too, for energy and for the membranes of their new cells.", vi: "Họ cũng cần một ít chất béo, để có năng lượng và tạo màng cho các tế bào mới." }
          ], ideas: [3] },
          { pts: [
            { en: "People who sit down for much of the day use less energy than very active people, so they need less carbohydrate and fat.", vi: "Người phải ngồi nhiều trong ngày dùng ít năng lượng hơn người rất năng động, nên cần ít carbohydrate và chất béo hơn." },
            { en: "A pregnant woman needs plenty of protein to help build her growing baby's new cells.", vi: "Phụ nữ mang thai cần nhiều protein để xây dựng tế bào mới cho em bé đang lớn." },
            { en: "She also needs lots of iron, to make haemoglobin for her own blood and her baby's, and plenty of calcium for the baby's bones.", vi: "Họ cũng cần nhiều sắt để tạo hemoglobin cho máu của mình và của em bé, và nhiều calcium để xây xương cho em bé." }
          ], ideas: [4] },
          { fig: { svg: figDiets, caption: { en: "Different people, different diets", vi: "Mỗi người một chế độ ăn" } } },
          { pts: [
            { en: "The bar chart shows the energy that some different people need each day.", vi: "Biểu đồ cột cho thấy năng lượng mà một số người khác nhau cần mỗi ngày." },
            { en: "The energy is in megajoules: ==1 MJ is one million joules==.", vi: "Năng lượng tính bằng megajoule: ==1 MJ là một triệu joule==." }
          ], ideas: [5] },
          { fig: { svg: figMJ, caption: { en: "Energy that different people need each day", vi: "Năng lượng những người khác nhau cần mỗi ngày" }, wide: true } },
          { q: [
            { en: "On average, how many MJ of energy does an 8-year-old child need?", vi: "Trung bình một trẻ 8 tuổi cần bao nhiêu MJ năng lượng?" },
            { en: "Explain why some 8-year-old children might need more energy than this.", vi: "Giải thích vì sao có trẻ 8 tuổi có thể cần nhiều năng lượng hơn mức này." },
            { en: "Explain why some 8-year-old children might need less energy than this.", vi: "Giải thích vì sao có trẻ 8 tuổi có thể cần ít năng lượng hơn mức này." },
            { en: "Suggest why a man of 50 needs less energy from his diet than a 15-year-old boy.", vi: "Thử giải thích vì sao người đàn ông 50 tuổi cần ít năng lượng hơn cậu bé 15 tuổi." },
            { en: "Suggest why most 15-year-old girls need less energy than most 15-year-old boys.", vi: "Thử giải thích vì sao phần lớn nữ 15 tuổi cần ít năng lượng hơn phần lớn nam 15 tuổi." }
          ] },
          { h: { en: "Fibre", vi: "Chất xơ" } },
          { key: { en: "As well as the six nutrients, you need plenty of **fibre** – yet fibre is ==not a nutrient==.", vi: "Ngoài sáu chất dinh dưỡng, em cần nhiều **chất xơ (fibre)** – thế nhưng chất xơ ==không phải chất dinh dưỡng==." }, ideas: [6] },
          { pts: [
            { en: "You cannot digest fibre, so it never goes into your blood or your cells.", vi: "Em không tiêu hóa được chất xơ, nên nó không bao giờ vào máu hay vào tế bào." },
            { en: "It just travels all the way through the digestive system and leaves the body as faeces.", vi: "Nó chỉ đi suốt dọc hệ tiêu hóa rồi ra khỏi cơ thể theo phân." }
          ], ideas: [6] },
          { fig: { svg: figFibre, caption: { en: "Fibre passes straight through", vi: "Chất xơ đi thẳng qua ống tiêu hóa" } } },
          { pts: [
            { en: "Even so, fibre is very important to ==keep the digestive system healthy==.", vi: "Dù vậy, chất xơ rất quan trọng để ==giữ hệ tiêu hóa khỏe mạnh==." },
            { en: "It helps to prevent **constipation**: the digestive system slows down and faeces collect inside instead of being passed out.", vi: "Nó giúp phòng **táo bón (constipation)**: hệ tiêu hóa chậm lại và phân bị ứ bên trong thay vì được thải ra." },
            { en: "Fibre is mostly cellulose, the material of plant cell walls – so ==foods from plants== are good sources.", vi: "Chất xơ chủ yếu là cellulose, chất tạo nên thành tế bào thực vật – nên ==thức ăn từ thực vật== là nguồn tốt." },
            { en: "Cereal grains, seeds and fresh fruit and vegetables are excellent sources, and usually bring many minerals and vitamins too.", vi: "Ngũ cốc, hạt, trái cây và rau tươi là nguồn tuyệt vời, và thường còn có nhiều chất khoáng và vitamin." }
          ], ideas: [7] },
          { q: [
            { en: "Choose the correct word in each sentence: (a) I need protein for growth / energy. (b) Sugar / fish contains a lot of protein.", vi: "Chọn từ đúng trong mỗi câu: (a) Em cần protein để lớn lên / có năng lượng. (b) Đường / cá chứa nhiều protein." },
            { en: "(c) Starch and sugar / fat are carbohydrates. (d) I get energy from carbohydrate and calcium / fat.", vi: "(c) Tinh bột và đường / chất béo là carbohydrate. (d) Em lấy năng lượng từ carbohydrate và calcium / chất béo." }
          ] },
          { h: { en: "Food groups", vi: "Các nhóm thực phẩm" } },
          { key: { en: "In the food triangle, ==the bigger the area==, the bigger the share of your diet that food should make up.", vi: "Trong tháp thực phẩm, ==diện tích càng lớn== thì loại thức ăn đó càng nên chiếm phần lớn trong khẩu phần." }, ideas: [8] },
          { pts: [
            { en: "Remembering the nutrients in every food is hard, so it helps to think about food groups.", vi: "Nhớ chất dinh dưỡng trong từng món rất khó, nên nghĩ theo nhóm thực phẩm sẽ dễ hơn." },
            { en: "Bottom (biggest): plenty of rice, bread and pasta – ideally ==whole grain== – for starch and fibre.", vi: "Đáy (lớn nhất): nhiều cơm, bánh mì, mì ống – tốt nhất là ==nguyên hạt== – cho tinh bột và chất xơ." },
            { en: "Next: lots of fresh fruit and vegetables, for minerals, vitamins and fibre.", vi: "Tầng tiếp: nhiều trái cây và rau tươi, cho chất khoáng, vitamin và chất xơ." },
            { en: "Next: quite a lot of meat, fish, eggs, pulses or dairy products, for protein.", vi: "Tầng tiếp: khá nhiều thịt, cá, trứng, các loại đậu hoặc sữa và chế phẩm từ sữa, cho protein." },
            { en: "Top (smallest): ==not too many== sweets or fried foods.", vi: "Đỉnh (nhỏ nhất): ==không quá nhiều== đồ ngọt hay đồ chiên rán." }
          ], ideas: [8] },
          { fig: { svg: figTriangle, caption: { en: "The food triangle", vi: "Tháp thực phẩm" }, wide: true } },
          { h: { en: "Not too much", vi: "Đừng ăn quá nhiều" } },
          { key: { en: "Include every kind of nutrient – but there are some things you should ==not eat too much of==.", vi: "Hãy ăn đủ mọi chất dinh dưỡng – nhưng có những thứ ==không nên ăn quá nhiều==." }, ideas: [9] },
          { pts: [
            { en: "Too much sugar (a kind of carbohydrate) can make your teeth decay, and raises the risk of diabetes.", vi: "Quá nhiều đường (một loại carbohydrate) có thể làm sâu răng và tăng nguy cơ mắc bệnh tiểu đường." },
            { en: "Too much fat, oil or carbohydrate can make you put on weight, which strains your joints, heart and other organs.", vi: "Quá nhiều chất béo, dầu hoặc carbohydrate có thể làm tăng cân, gây áp lực lên khớp, tim và các cơ quan khác." },
            { en: "Eating too many fats from animals ==raises the risk of heart disease==.", vi: "Ăn quá nhiều chất béo từ động vật ==làm tăng nguy cơ bệnh tim==." }
          ], ideas: [9] },
          { h: { en: "Activity 7.2.1: Advice on a healthy diet", vi: "Hoạt động 7.2.1: Lời khuyên về ăn uống lành mạnh" } },
          { pts: [
            { en: "With a partner, match each piece of good advice from five learners with one of the five reasons.", vi: "Theo cặp, ghép mỗi lời khuyên đúng của năm bạn với một trong năm lí do." },
            { en: "Advice: eat enough to stay strong and fit · don't eat too much fast food · eat plenty of fresh fruit and vegetables.", vi: "Lời khuyên: ăn đủ để khỏe mạnh, cân đối · đừng ăn quá nhiều đồ ăn nhanh · ăn nhiều trái cây và rau tươi." },
            { en: "Advice: eat a wide variety, with something from every food group each day · don't eat too much fatty, sugary food.", vi: "Lời khuyên: ăn đa dạng, mỗi ngày có món từ mọi nhóm thực phẩm · đừng ăn quá nhiều đồ nhiều chất béo và đường." },
            { en: "Reasons: you get every nutrient, all vitamins and minerals too · they contain fibre and lots of vitamins.", vi: "Lí do: em có đủ mọi chất dinh dưỡng, cả vitamin và chất khoáng · chúng chứa chất xơ và nhiều vitamin." },
            { en: "Reasons: often lots of animal fat, few vitamins or minerals · too little food leaves cells short of energy · higher heart disease risk later.", vi: "Lí do: thường nhiều mỡ động vật, ít vitamin, chất khoáng · ăn quá ít thì tế bào thiếu năng lượng · tăng nguy cơ bệnh tim về sau." }
          ], ideas: [10] },
          { q: [
            { en: "Look at the food triangle. (a) Why are sweets and fried foods at the top? (b) Why is whole-grain bread or brown rice better than white bread or white rice?", vi: "Nhìn tháp thực phẩm. (a) Vì sao đồ ngọt, đồ chiên ở đỉnh? (b) Vì sao bánh mì nguyên cám, gạo lứt tốt hơn bánh mì trắng, gạo trắng?" },
            { en: "(c) How could you get enough protein if you do not like eating meat or fish?", vi: "(c) Làm sao có đủ protein nếu em không thích ăn thịt hay cá?" },
            { en: "Your little brother loves a lamb burger and fries with a sweet milky drink. (a) Which nutrients does he get? (b) What else should his diet include? (c) Why should he not have it too often?", vi: "Em trai em thích burger thịt cừu, khoai chiên và sữa ngọt. (a) Bữa ăn cho em ấy chất dinh dưỡng gì? (b) Khẩu phần còn cần thêm gì? (c) Vì sao không nên ăn thường xuyên?" }
          ] }
        ],
        defs: {
          "balanced diet": { en: "a diet that gives all the different kinds of nutrient and the right amount of energy", vi: "chế độ ăn cung cấp đủ mọi loại chất dinh dưỡng và đúng lượng năng lượng" },
          "fibre": { en: "material from plants, mostly cellulose, that you cannot digest; it keeps the digestive system healthy", vi: "chất từ thực vật, chủ yếu là cellulose, không tiêu hóa được; giữ hệ tiêu hóa khỏe" },
          "constipation": { en: "when the digestive system slows down and faeces collect inside instead of being passed out", vi: "khi hệ tiêu hóa chậm lại và phân bị ứ bên trong thay vì được thải ra" }
        },
        extend: [
          { src: 0, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" }, q: { en: "Does Vietnam have its own food pyramid?", vi: "Việt Nam có tháp dinh dưỡng riêng không?" }, a: { en: "Yes – the Ministry of Health's healthy nutrition pyramid. It advises about ==400 g of fruit and vegetables a day==, and less salt, sugar and fizzy drinks.", vi: "Có – «Tháp dinh dưỡng hợp lý» của Bộ Y tế. Tháp khuyên ăn khoảng ==400 g rau quả mỗi ngày==, hạn chế muối, đường và nước ngọt có ga." } },
          { src: 1, icon: "🏷️", tag: { en: "Labels", vi: "Nhãn thực phẩm" }, q: { en: "What do kJ and kcal on food labels mean?", vi: "kJ và kcal trên nhãn thực phẩm nghĩa là gì?" }, a: { en: "Both are units of energy. 1 kcal ≈ 4.2 kJ, so ==1 MJ = 1000 kJ ≈ 240 kcal==.", vi: "Cả hai là đơn vị năng lượng. 1 kcal ≈ 4.2 kJ, nên ==1 MJ = 1000 kJ ≈ 240 kcal==." } },
          { src: 2, icon: "🥤", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "How much sugar is in one can of fizzy drink?", vi: "Một lon nước ngọt có bao nhiêu đường?" }, a: { en: "About 35 g in a 330 mL can. The WHO advises keeping free sugars ==below 10%== of the energy you take in each day.", vi: "Khoảng 35 g trong một lon 330 mL. WHO khuyên đường tự do nên ==dưới 10%== năng lượng ăn vào mỗi ngày." } }
        ]
      },

      "7.3": {
        blocks: [
          { q: [
            { en: "Getting started (with a partner): how does doing plenty of exercise help to keep you healthy?", vi: "Khởi động (theo cặp): tập thể dục nhiều giúp em khỏe mạnh như thế nào?" },
            { en: "How does not smoking help to keep you healthy?", vi: "Không hút thuốc giúp em khỏe mạnh như thế nào?" }
          ] },
          { h: { en: "Growth", vi: "Sinh trưởng" } },
          { key: { en: "Every person began life as ==one single cell==, which divided again and again.", vi: "Mỗi người bắt đầu cuộc đời là ==một tế bào duy nhất==, tế bào này phân chia hết lần này đến lần khác." }, ideas: [0] },
          { pts: [
            { en: "That first cell divided to make two cells.", vi: "Tế bào đầu tiên phân chia tạo ra hai tế bào." },
            { en: "Each new cell got bigger, then divided again.", vi: "Mỗi tế bào mới lớn lên, rồi lại phân chia." },
            { en: "At first all the cells are the same. They make a little ball of cells called an **embryo**, which later becomes a baby.", vi: "Lúc đầu các tế bào đều giống nhau. Chúng tạo thành một khối cầu nhỏ gọi là **phôi (embryo)**, sau này thành em bé." }
          ], ideas: [0] },
          { fig: { svg: figDivide, caption: { en: "Cells divide, then grow", vi: "Tế bào phân chia, rồi lớn lên" }, wide: true } },
          { pts: [
            { en: "All of this happens inside the mother's body.", vi: "Tất cả diễn ra bên trong cơ thể mẹ." },
            { en: "At birth the baby is a ==miniature human being==, and it keeps growing until it is about 18–20 years old.", vi: "Khi chào đời, em bé là một ==con người thu nhỏ==, và tiếp tục lớn đến khoảng 18–20 tuổi." }
          ], ideas: [1] },
          { pts: [
            { en: "Cells contain a lot of protein, and energy is needed to make cells divide.", vi: "Tế bào chứa nhiều protein, và cần năng lượng để tế bào phân chia." },
            { en: "So a pregnant woman and a growing child need ==plenty of protein==, and enough energy for cells to divide.", vi: "Vì vậy phụ nữ mang thai và trẻ đang lớn cần ==nhiều protein==, và đủ năng lượng để tế bào phân chia." }
          ], ideas: [2] },
          { h: { en: "Development", vi: "Phát triển" } },
          { key: { en: "Changing from one cell into an adult is more than growing: these changes are called **development**.", vi: "Biến đổi từ một tế bào thành người trưởng thành không chỉ là lớn lên: những biến đổi đó gọi là **sự phát triển (development)**." }, ideas: [3] },
          { pts: [
            { en: "As the tiny embryo grows into a baby, all its different tissues and organs form.", vi: "Khi phôi nhỏ lớn thành em bé, mọi mô và cơ quan khác nhau được hình thành." },
            { en: "As the baby grows into a child, its leg muscles and bones get stronger, so it can walk and then run.", vi: "Khi em bé lớn thành trẻ, cơ chân và xương chắc hơn để bé đi rồi chạy được." },
            { en: "Its brain develops as it learns to talk and to play with toys.", vi: "Não phát triển khi bé học nói và chơi đồ chơi." }
          ], ideas: [3] },
          { pts: [
            { en: "Each person is an individual: everyone grows and develops at their own rate, in slightly different ways.", vi: "Mỗi người là một cá thể: ai cũng lớn và phát triển với tốc độ riêng, theo cách hơi khác nhau." },
            { en: "But everyone goes through ==the same stages==: baby, toddler, child, adolescent, adult.", vi: "Nhưng ai cũng trải qua ==cùng các giai đoạn==: sơ sinh, tập đi, trẻ em, vị thành niên, trưởng thành." },
            { en: "Each stage ==blends gradually== into the next – there are no sharp divisions between them.", vi: "Mỗi giai đoạn ==chuyển dần== sang giai đoạn sau – không có ranh giới rõ rệt." }
          ], ideas: [4] },
          { fig: { svg: figStages, caption: { en: "Stages of development from 0 to 20 years", vi: "Các giai đoạn phát triển từ 0 đến 20 tuổi" }, wide: true } },
          { q: [
            { en: "Growth means getting bigger. Explain what happens as a person grows, to make their body bigger.", vi: "Sinh trưởng là to ra. Giải thích điều gì diễn ra khi một người lớn lên, làm cơ thể to ra." },
            { en: "Some young children do not get enough protein or energy in their diet. Explain why they may not grow very tall.", vi: "Một số trẻ nhỏ không được ăn đủ protein hoặc năng lượng. Giải thích vì sao các em có thể không cao lắm." }
          ] },
          { h: { en: "Exercise and health", vi: "Tập thể dục và sức khỏe" } },
          { key: { en: "Topic 7.2 showed how diet affects health; other lifestyle choices do too – and ==regular exercise== is a really good one.", vi: "Bài 7.2 cho thấy chế độ ăn ảnh hưởng sức khỏe; những lựa chọn lối sống khác cũng vậy – và ==tập thể dục đều đặn== là lựa chọn rất tốt." }, ideas: [5] },
          { pts: [
            { en: "Exercise uses some of the energy in your daily food, so you ==store less of it as fat==.", vi: "Tập thể dục dùng một phần năng lượng trong thức ăn mỗi ngày, nên em ==ít tích trữ thành mỡ==." },
            { en: "It makes the heart and muscles work hard, so that they become strong.", vi: "Nó làm tim và cơ làm việc nặng, nhờ đó trở nên khỏe mạnh." },
            { en: "It can also make people feel more cheerful and positive about life.", vi: "Nó còn giúp con người vui vẻ, lạc quan hơn về cuộc sống." }
          ], ideas: [5] },
          { fig: { svg: figExercise, caption: { en: "Three ways regular exercise helps", vi: "Ba cách tập thể dục đều đặn giúp em" } } },
          { h: { en: "Smoking", vi: "Hút thuốc lá" } },
          { key: { en: "Smoking damages the health of ==the smoker and the people around them== who breathe in the smoke.", vi: "Hút thuốc làm hại sức khỏe ==người hút và những người xung quanh== hít phải khói." }, ideas: [6] },
          { pts: [
            { en: "People nearby breathe in cigarette smoke by accident, so they are harmed too.", vi: "Người ở gần vô tình hít phải khói thuốc, nên cũng bị hại." },
            { en: "Tobacco contains many different harmful substances.", vi: "Thuốc lá chứa nhiều chất độc hại khác nhau." }
          ], ideas: [6] },
          { fig: { svg: figSmoke, caption: { en: "Four harmful substances in tobacco smoke", vi: "Bốn chất độc hại trong khói thuốc lá" } } },
          { h: { en: "Nicotine", vi: "Nicotine" } },
          { pts: [
            { en: "Tobacco smoke contains **nicotine**, which can help someone to stay alert.", vi: "Khói thuốc lá chứa **nicotine (nicotine)**, chất có thể giúp người ta tỉnh táo." },
            { en: "Nicotine is ==addictive==: once you are used to smoking, it is hard to manage without it – so smokers find it very hard to stop.", vi: "Nicotine ==gây nghiện==: khi đã quen hút thì rất khó sống thiếu nó – vì thế người hút rất khó bỏ thuốc." },
            { en: "It damages blood vessels and makes them narrower, so blood gets through less easily: smokers are more likely to get heart disease.", vi: "Nó làm hỏng mạch máu, làm mạch hẹp lại nên máu khó đi qua: người hút thuốc dễ mắc bệnh tim hơn." }
          ], ideas: [7] },
          { h: { en: "Tar", vi: "Hắc ín" } },
          { pts: [
            { en: "**Tar** is a mixture of dark, sticky substances in tobacco smoke.", vi: "**Hắc ín (tar)** là hỗn hợp các chất sẫm màu, dính có trong khói thuốc." },
            { en: "Some of the chemicals in tar ==cause cancer==.", vi: "Một số hóa chất trong hắc ín ==gây ung thư==." },
            { en: "Cancer is when cells start dividing out of control and spread to other parts of the body.", vi: "Ung thư là khi tế bào phân chia mất kiểm soát và lan sang các bộ phận khác của cơ thể." },
            { en: "Smoking raises the risk of many different kinds of cancer, including lung cancer.", vi: "Hút thuốc làm tăng nguy cơ mắc nhiều loại ung thư, trong đó có ung thư phổi." }
          ], ideas: [8] },
          { h: { en: "Carbon monoxide", vi: "Carbon monoxide" } },
          { pts: [
            { en: "**Carbon monoxide** is a poisonous gas. In the body it combines with haemoglobin inside red blood cells.", vi: "**Carbon monoxide (carbon monoxide)** là khí độc. Vào cơ thể, nó kết hợp với hemoglobin trong hồng cầu." },
            { en: "Then haemoglobin cannot do its normal job: ==combining with oxygen== and carrying it to all the cells that need it.", vi: "Khi đó hemoglobin không làm được việc bình thường: ==kết hợp với oxygen== và mang nó đến mọi tế bào cần nó." },
            { en: "So a smoker's cells get too little oxygen, cannot carry out enough respiration, and do not have enough energy.", vi: "Vì vậy tế bào người hút nhận quá ít oxygen, không hô hấp đủ, nên không có đủ năng lượng." }
          ], ideas: [9] },
          { fig: { svg: figCO, caption: { en: "Carbon monoxide on haemoglobin", vi: "Carbon monoxide bám vào hemoglobin" } } },
          { h: { en: "Particulates", vi: "Hạt bụi mịn" } },
          { pts: [
            { en: "Tobacco smoke contains tiny particles of carbon and other materials, called **particulates**.", vi: "Khói thuốc chứa những hạt rất nhỏ của carbon và các chất khác, gọi là **hạt bụi mịn (particulates)**." },
            { en: "They get trapped in the smoker's lungs and make the walls of the alveoli ==break down==.", vi: "Chúng bị giữ lại trong phổi người hút và làm thành phế nang ==bị vỡ==." },
            { en: "Instead of millions of tiny alveoli, the lungs have lots of big spaces, so it is hard to get enough oxygen into the blood.", vi: "Thay vì hàng triệu phế nang nhỏ li ti, phổi có nhiều khoảng trống lớn, nên khó đưa đủ oxygen vào máu." }
          ], ideas: [10] },
          { fig: { svg: figAlveoli, caption: { en: "Alveoli before and after damage", vi: "Phế nang trước và sau khi bị tổn thương" } } },
          { h: { en: "Activity 7.3.1: Why do people smoke?", vi: "Hoạt động 7.3.1: Vì sao người ta hút thuốc?" } },
          { pts: [
            { en: "Until the 1960s nobody realised that smoking was bad for health; today everyone knows how harmful it is.", vi: "Đến những năm 1960 mới có người nhận ra hút thuốc có hại; ngày nay ai cũng biết nó nguy hại thế nào." },
            { en: "In groups of three, discuss: why do people choose to smoke? Are the reasons different for older and younger people?", vi: "Theo nhóm ba, thảo luận: vì sao người ta chọn hút thuốc? Lí do của người lớn tuổi và người trẻ có khác nhau không?" },
            { en: "Why is it hard to give up smoking, once you have started?", vi: "Vì sao bỏ thuốc lại khó, một khi đã bắt đầu hút?" },
            { en: "In the 1940s–50s some cigarettes were advertised as medically approved. Find 1950s data: where did it come from, and was some of it biased?", vi: "Thập niên 1940–1950 có thuốc lá được quảng cáo là «được y khoa chứng nhận». Tìm dữ liệu thập niên 1950: nguồn từ đâu, có thiên lệch không?" },
            { en: "Why might tobacco companies have hidden the dangers? Is your government trying to reduce smoking – and how?", vi: "Vì sao công ty thuốc lá có thể đã che giấu nguy hại? Chính phủ nước em có đang tìm cách giảm hút thuốc không – bằng cách nào?" }
          ], ideas: [11] },
          { pts: [
            { en: "The bar chart shows the percentage of babies born with a ==low birthweight==, for mothers who smoked different numbers of cigarettes a day while pregnant.", vi: "Biểu đồ cột cho thấy phần trăm trẻ sinh ra ==nhẹ cân hơn bình thường==, theo số điếu thuốc mẹ hút mỗi ngày khi mang thai." }
          ], ideas: [11] },
          { fig: { svg: figBirth, caption: { en: "Smoking in pregnancy and low birthweight", vi: "Hút thuốc khi mang thai và trẻ sinh nhẹ cân" } } },
          { q: [
            { en: "What percentage of babies born to mothers who do not smoke have a low birthweight?", vi: "Bao nhiêu phần trăm trẻ có mẹ không hút thuốc bị nhẹ cân khi sinh?" },
            { en: "Work out the percentage of babies born to non-smoking mothers that do not have a low birthweight.", vi: "Tính phần trăm trẻ có mẹ không hút thuốc mà không bị nhẹ cân khi sinh." },
            { en: "Describe how smoking during pregnancy affects the chance of having a baby with a low birthweight.", vi: "Mô tả việc hút thuốc khi mang thai ảnh hưởng thế nào đến khả năng sinh con nhẹ cân." }
          ] }
        ],
        defs: {
          "embryo": { en: "a little ball of cells that forms after the first cell divides many times; it grows into a baby", vi: "khối cầu nhỏ gồm nhiều tế bào, tạo thành sau khi tế bào đầu tiên phân chia nhiều lần; nó lớn thành em bé" },
          "development": { en: "the changes, beyond growing bigger, as tissues and organs form and the body learns new skills", vi: "những biến đổi, ngoài việc to ra, khi mô và cơ quan hình thành và cơ thể học kĩ năng mới" },
          "nicotine": { en: "an addictive substance in tobacco smoke that narrows blood vessels", vi: "chất gây nghiện trong khói thuốc lá, làm hẹp mạch máu" },
          "tar": { en: "a dark, sticky mixture in tobacco smoke; some of its chemicals cause cancer", vi: "hỗn hợp sẫm màu, dính trong khói thuốc; một số chất trong đó gây ung thư" },
          "carbon monoxide": { en: "a poisonous gas that combines with haemoglobin, so less oxygen is carried", vi: "khí độc kết hợp với hemoglobin, làm máu mang ít oxygen hơn" },
          "particulates": { en: "tiny particles of carbon and other materials in smoke that damage the alveoli", vi: "những hạt rất nhỏ của carbon và các chất khác trong khói, làm hỏng phế nang" }
        },
        extend: [
          { src: 0, icon: "🔬", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "How many cells make up an adult?", vi: "Cơ thể người trưởng thành có bao nhiêu tế bào?" }, a: { en: "About 30–37 ==trillion== – and every one of them came from a single first cell, by dividing again and again.", vi: "Khoảng 30–37 ==nghìn tỉ== – và tất cả đều bắt nguồn từ một tế bào đầu tiên, qua rất nhiều lần phân chia." } },
          { src: 1, icon: "🚭", tag: { en: "Vietnam", vi: "Việt Nam" }, q: { en: "Where is smoking banned in Vietnam?", vi: "Ở Việt Nam, cấm hút thuốc ở đâu?" }, a: { en: "A 2012 law bans smoking in schools, hospitals and many public places. From 2025 Vietnam also ==bans e-cigarettes and heated tobacco==.", vi: "Luật năm 2012 cấm hút thuốc ở trường học, bệnh viện và nhiều nơi công cộng. Từ năm 2025, Việt Nam còn ==cấm thuốc lá điện tử và thuốc lá nung nóng==." } },
          { src: 2, icon: "👶", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "Can someone else's smoke harm you?", vi: "Khói thuốc của người khác có hại cho em không?" }, a: { en: "Yes – this is ==passive smoking==. Children who live with smokers get pneumonia and asthma more often.", vi: "Có – đó là ==hút thuốc thụ động==. Trẻ sống cùng người hút thuốc dễ bị viêm phổi, hen suyễn hơn." } },
          { src: 3, icon: "🏃", tag: { en: "Exercise", vi: "Vận động" }, q: { en: "How much exercise should teenagers get?", vi: "Thanh thiếu niên nên vận động bao nhiêu?" }, a: { en: "The WHO advises at least ==60 minutes a day== of moderate to vigorous activity.", vi: "WHO khuyên vận động vừa đến mạnh ít nhất ==60 phút mỗi ngày==." } }
        ]
      },

      "7.4": {
        blocks: [
          { q: [
            { en: "Getting started: look at the skeleton diagram. Which bones do you think protect parts of the body, and what do they protect?", vi: "Khởi động: nhìn hình bộ xương. Theo em, xương nào bảo vệ các bộ phận cơ thể, và bảo vệ cái gì?" },
            { en: "Which bones do you think are important for movement?", vi: "Theo em, xương nào quan trọng cho vận động?" }
          ] },
          { h: { en: "The skeleton", vi: "Bộ xương" } },
          { key: { en: "Animals' bodies are supported by a **skeleton**; insects wear theirs ==on the outside==.", vi: "Cơ thể động vật được nâng đỡ bởi **bộ xương (skeleton)**; côn trùng có bộ xương ==ở bên ngoài==." }, ideas: [0] },
          { pts: [
            { en: "Insects and other arthropods have a skeleton on the outside of the body, called an **exoskeleton**.", vi: "Côn trùng và các động vật chân khớp khác có bộ xương ở ngoài cơ thể, gọi là **bộ xương ngoài (exoskeleton)**." },
            { en: "Your skeleton is ==inside== your body, and it is made of bones.", vi: "Bộ xương của em ở ==bên trong== cơ thể, và được tạo bởi các xương." }
          ], ideas: [0] },
          { fig: { svg: figExo, caption: { en: "Skeleton outside or inside", vi: "Bộ xương ở ngoài hay ở trong" } } },
          { pts: [
            { en: "You do not need to remember the names of all the bones, but you may know some of them already.", vi: "Em không cần nhớ tên mọi xương, nhưng có thể đã biết một vài xương." },
            { en: "Bones are hard and strong and contain ==a lot of calcium==: with too little calcium in your diet, bones may not grow properly.", vi: "Xương cứng, chắc và chứa ==nhiều calcium==: nếu khẩu phần thiếu calcium, xương có thể không phát triển bình thường." },
            { en: "Bones contain living cells, so you also need protein in your diet to build strong bones.", vi: "Xương chứa tế bào sống, nên em cũng cần protein trong khẩu phần để xây xương chắc khỏe." }
          ], ideas: [1] },
          { fig: { svg: figSkeleton, caption: { en: "The human skeleton", vi: "Bộ xương người" }, wide: true } },
          { h: { en: "Joints", vi: "Khớp" } },
          { key: { en: "Bones cannot bend: movement happens only ==where two bones meet== – at **joints**.", vi: "Xương không uốn cong được: cử động chỉ xảy ra ==ở nơi hai xương gặp nhau== – tại các **khớp (joints)**." }, ideas: [2] },
          { pts: [
            { en: "**Hinge joints** work like the hinges on a door: the bones move ==back and forth in one direction==, as a door opens and closes.", vi: "**Khớp bản lề (hinge joints)** hoạt động như bản lề cửa: xương chuyển động ==qua lại theo một hướng==, như cửa mở và đóng." },
            { en: "At **ball-and-socket joints**, one bone has an end shaped like a ball, which fits into a cup, or socket, in the other bone.", vi: "Ở **khớp cầu (ball-and-socket joints)**, một xương có đầu hình quả cầu, khớp vào một hõm như cái chén (ổ khớp) trên xương kia." },
            { en: "These joints let the bones move ==in a complete circle==.", vi: "Những khớp này cho xương chuyển động ==cả một vòng tròn==." }
          ], ideas: [3] },
          { fig: { svg: figJoints, caption: { en: "Two kinds of joint", vi: "Hai loại khớp" } } },
          { pts: [
            { en: "Activity 7.4.1 (with a partner): on the skeleton diagram, or a model, find at least two hinge joints and two ball-and-socket joints.", vi: "Hoạt động 7.4.1 (theo cặp): trên hình hoặc mô hình bộ xương, tìm ít nhất hai khớp bản lề và hai khớp cầu." },
            { en: "Try moving your own joints in those places, and write down which bones meet at each joint.", vi: "Thử cử động các khớp đó trên cơ thể mình, và ghi lại những xương nào gặp nhau ở mỗi khớp." }
          ], ideas: [3] },
          { q: [
            { en: "Explain what a joint is.", vi: "Giải thích khớp là gì." },
            { en: "Photos show a man hitting a golf ball. (a) Which hinge joints is he moving? (b) Which ball-and-socket joints is he moving?", vi: "Ảnh chụp một người đánh golf. (a) Người đó đang cử động những khớp bản lề nào? (b) Những khớp cầu nào?" }
          ] },
          { h: { en: "Joints in the arm", vi: "Các khớp ở cánh tay" } },
          { key: { en: "Each arm has many joints: ==shoulder, elbow, wrist== and all the joints in the fingers.", vi: "Mỗi cánh tay có nhiều khớp: ==vai, khuỷu, cổ tay== và mọi khớp ở các ngón tay." }, ideas: [4] },
          { pts: [
            { en: "The upper arm bone is the humerus; the forearm has two bones, the radius and the ulna.", vi: "Xương cánh tay trên là xương cánh tay (humerus); cẳng tay có hai xương: xương quay (radius) và xương trụ (ulna)." },
            { en: "The elbow is a hinge joint, and the shoulder is a ball-and-socket joint.", vi: "Khuỷu tay là khớp bản lề, còn vai là khớp cầu." },
            { en: "The wrist bones have many joints between them, and the fingers have hinge joints.", vi: "Các xương cổ tay có nhiều khớp giữa chúng, còn các ngón tay có khớp bản lề." },
            { en: "On an X-ray of an arm, try to pick out the humerus, radius and ulna, and the joints at the elbow and shoulder.", vi: "Trên ảnh X-quang cánh tay, thử tìm xương cánh tay, xương quay, xương trụ, cùng khớp ở khuỷu và ở vai." }
          ], ideas: [4] },
          { fig: { svg: figArm, caption: { en: "Bones and joints of the arm", vi: "Xương và khớp của cánh tay" }, wide: true } },
          { h: { en: "Muscles", vi: "Cơ" } },
          { key: { en: "Bones and joints cannot move by themselves: you use **muscles** to move bones at joints.", vi: "Xương và khớp không tự cử động được: em dùng **cơ (muscles)** để làm xương chuyển động ở khớp." }, ideas: [5] },
          { pts: [
            { en: "Muscles are made of specialised cells that can make themselves shorter. This is called **contraction**.", vi: "Cơ được tạo bởi các tế bào chuyên hóa có thể tự làm mình ngắn lại. Điều đó gọi là **sự co cơ (contraction)**." },
            { en: "Muscles use energy to contract. Like all cells, they get it from nutrients – especially glucose – by respiration.", vi: "Cơ dùng năng lượng để co. Như mọi tế bào, chúng lấy năng lượng từ chất dinh dưỡng – nhất là glucose – nhờ hô hấp." },
            { en: "==The more your muscles contract, the more energy and glucose they use.==", vi: "==Cơ càng co nhiều thì càng dùng nhiều năng lượng và glucose.==" }
          ], ideas: [5] },
          { pts: [
            { en: "When a muscle contracts it can make ==a strong pulling force==.", vi: "Khi co, cơ có thể tạo ra ==một lực kéo mạnh==." },
            { en: "Many muscles are joined to bones by tough cords called **tendons**.", vi: "Nhiều cơ gắn vào xương bằng những dây dai, chắc gọi là **gân (tendons)**." },
            { en: "The contracting muscle pulls on the tendon, the tendon pulls on the bone, and the bone moves at a joint.", vi: "Cơ co kéo gân, gân kéo xương, và xương chuyển động ở khớp." }
          ], ideas: [6] },
          { pts: [
            { en: "The biggest muscle in the drawing, at the front of the upper arm, is the **biceps**. It ends in s even for one: one biceps, two biceps.", vi: "Cơ lớn nhất trong hình, ở mặt trước cánh tay trên, là **cơ hai đầu (biceps)**. Từ này tận cùng bằng s dù là số ít: one biceps, two biceps." },
            { en: "'Bi-' means two: the biceps has ==two tendons== joining it to the scapula.", vi: "«Bi-» nghĩa là hai: cơ hai đầu có ==hai gân== gắn nó vào xương bả vai." },
            { en: "The longer, thinner muscle at the back is the **triceps**.", vi: "Cơ dài hơn, mảnh hơn ở mặt sau là **cơ ba đầu (triceps)**." }
          ], ideas: [7] },
          { fig: { svg: figMuscles, caption: { en: "Muscles that move the arm at the elbow", vi: "Các cơ làm cánh tay cử động ở khuỷu" } } },
          { q: [
            { en: "One end of the biceps is joined to the scapula. Which bone is its other end joined to?", vi: "Một đầu cơ hai đầu gắn vào xương bả vai. Đầu kia gắn vào xương nào?" },
            { en: "Which bones is the triceps joined to?", vi: "Cơ ba đầu gắn vào những xương nào?" },
            { en: "'Tri-' means three. Suggest why the triceps has this name.", vi: "«Tri-» nghĩa là ba. Thử giải thích vì sao cơ ba đầu có tên này." },
            { en: "Tendons do not stretch. Suggest why not.", vi: "Gân không co giãn. Thử giải thích vì sao." }
          ] },
          { h: { en: "Bending the elbow joint", vi: "Gập khớp khuỷu tay" } },
          { key: { en: "To bend your arm, the ==biceps contracts== and the triceps relaxes.", vi: "Để gập tay, ==cơ hai đầu co== và cơ ba đầu dãn." }, ideas: [8] },
          { pts: [
            { en: "When you decide to bend your arm, your brain sends an electrical impulse along a neurone to your biceps.", vi: "Khi em quyết định gập tay, não gửi một xung điện dọc theo một nơron đến cơ hai đầu." },
            { en: "The biceps cells respond by contracting, so the whole muscle gets shorter.", vi: "Các tế bào cơ hai đầu đáp lại bằng cách co lại, nên cả bắp cơ ngắn lại." },
            { en: "The biceps is fixed to the scapula at one end and the radius at the other, so these bones are pulled together and ==the elbow bends==.", vi: "Cơ hai đầu gắn chắc vào xương bả vai ở một đầu và xương quay ở đầu kia, nên hai xương bị kéo lại gần và ==khuỷu tay gập lại==." }
          ], ideas: [8] },
          { pts: [
            { en: "Activity 7.4.2: rest your arm straight on a table and put the fingers of your other hand on your biceps.", vi: "Hoạt động 7.4.2: đặt cánh tay thẳng trên bàn, đặt các ngón tay của tay kia lên cơ hai đầu." },
            { en: "Slowly and steadily bend your arm up, several times. What do you feel happening in your upper arm?", vi: "Từ từ, đều tay gập cánh tay lên vài lần. Em cảm thấy gì ở cánh tay trên?" }
          ], ideas: [8] },
          { h: { en: "Straightening the elbow joint", vi: "Duỗi khớp khuỷu tay" } },
          { key: { en: "Muscles ==can only pull – they cannot push==, so a second muscle is needed to straighten the arm.", vi: "Cơ ==chỉ có thể kéo – không thể đẩy==, nên cần một cơ thứ hai để duỗi tay." }, ideas: [9] },
          { pts: [
            { en: "A muscle makes a force by getting shorter (contracting), never by getting longer.", vi: "Cơ tạo lực khi ngắn lại (co), không bao giờ tạo lực khi dài ra." },
            { en: "So the biceps cannot push the arm straight again; the triceps contracts and ==pulls the ulna down==, while the biceps relaxes.", vi: "Vì vậy cơ hai đầu không thể đẩy tay thẳng lại; cơ ba đầu co và ==kéo xương trụ xuống==, trong khi cơ hai đầu dãn." },
            { en: "When a muscle is not contracting, it relaxes. Contract or relax – that is all a muscle can do.", vi: "Khi không co, cơ dãn ra. Co hoặc dãn – cơ chỉ làm được hai việc đó." }
          ], ideas: [9] },
          { fig: { svg: figBend, caption: { en: "Bending and straightening the arm", vi: "Gập tay và duỗi tay" }, wide: true } },
          { h: { en: "Antagonistic muscles", vi: "Cặp cơ đối kháng" } },
          { key: { en: "The biceps and triceps ==work as a team==: when one contracts, the other relaxes.", vi: "Cơ hai đầu và cơ ba đầu ==làm việc như một đội==: cơ này co thì cơ kia dãn." }, ideas: [10] },
          { pts: [
            { en: "To bend the arm, the biceps contracts and the triceps relaxes.", vi: "Để gập tay, cơ hai đầu co và cơ ba đầu dãn." },
            { en: "To straighten the arm, the triceps contracts and the biceps relaxes.", vi: "Để duỗi tay, cơ ba đầu co và cơ hai đầu dãn." },
            { en: "Two muscles working together like this are **antagonistic muscles**: each one moves the bones at a joint in ==the opposite direction==.", vi: "Hai cơ phối hợp như vậy là **cặp cơ đối kháng (antagonistic muscles)**: mỗi cơ làm xương ở khớp chuyển động theo ==hướng ngược nhau==." }
          ], ideas: [10] },
          { h: { en: "Think like a scientist: a model arm", vi: "Suy nghĩ như nhà khoa học: mô hình cánh tay" } },
          { key: { en: "Investigate how the biceps' force changes when it is attached ==at different places on the radius==.", vi: "Tìm hiểu lực của cơ hai đầu thay đổi thế nào khi nó gắn ==ở các vị trí khác nhau trên xương quay==." }, ideas: [11] },
          { pts: [
            { en: "Topic 3.4 showed that the arm acts as a lever. You attach the 'biceps' at different points along the 'radius' and find the force needed to lift a weight.", vi: "Bài 3.4 cho thấy cánh tay hoạt động như một đòn bẩy. Em gắn «cơ hai đầu» ở các điểm khác nhau dọc «xương quay» và tìm lực cần để nâng một vật." },
            { en: "You need: a model arm, some masses on a hanger, and a forcemeter.", vi: "Cần: mô hình cánh tay, các quả nặng trên giá treo, và một lực kế." },
            { en: "Model: a wooden or card 'humerus' fixed to a support, and a 'radius' joined to it by a freely moving pivot, with hooks every 10 cm.", vi: "Mô hình: «xương cánh tay» bằng gỗ hoặc bìa gắn chặt vào tấm đỡ, và «xương quay» nối với nó bằng chốt quay tự do, có móc cách nhau 10 cm." }
          ], ideas: [11] },
          { fig: { svg: figModelArm, caption: { en: "Setting up the model arm", vi: "Lắp mô hình cánh tay" }, wide: true } },
          { pts: [
            { en: "1. Read the whole method first, then make a chart for your results.", vi: "1. Đọc hết cách làm trước, rồi kẻ bảng ghi kết quả." },
            { en: "2. Put one or two masses on the hanger, and record these masses in your chart.", vi: "2. Treo một hoặc hai quả nặng lên giá, và ghi khối lượng vào bảng." },
            { en: "3. Attach the forcemeter to hook 1. Pull gently, steadily and straight up until the 'radius' is ==at right angles== to the 'humerus'.", vi: "3. Móc lực kế vào móc 1. Kéo nhẹ, đều tay, thẳng đứng lên cho đến khi «xương quay» ==vuông góc== với «xương cánh tay»." },
            { en: "Record the forcemeter reading while you hold the 'radius' there.", vi: "Ghi số chỉ lực kế trong khi giữ «xương quay» ở vị trí đó." },
            { en: "4–5. Repeat with the forcemeter on hook 2, then hook 3, then hook 4.", vi: "4–5. Lặp lại với lực kế ở móc 2, rồi móc 3, rồi móc 4." },
            { en: "6. Put more masses on the hanger and repeat steps 3 to 5.", vi: "6. Treo thêm quả nặng và lặp lại bước 3 đến 5." }
          ], ideas: [11] },
          { q: [
            { en: "What does the forcemeter stand for in this model?", vi: "Trong mô hình này, lực kế đại diện cho gì?" },
            { en: "What happened to the force needed to keep the 'radius' level as you moved the forcemeter further from the elbow?", vi: "Lực cần để giữ «xương quay» nằm ngang thay đổi thế nào khi em dời lực kế xa khuỷu hơn?" },
            { en: "Use what you know about turning forces (moments) to explain your answer to question 2.", vi: "Dùng kiến thức về moment lực để giải thích câu trả lời ở câu 2." },
            { en: "What happened to the force needed to move the 'radius' when you added more masses?", vi: "Lực cần để nâng «xương quay» thay đổi thế nào khi em thêm quả nặng?" },
            { en: "Use turning forces (moments) to explain your answer to question 4.", vi: "Dùng moment lực để giải thích câu trả lời ở câu 4." },
            { en: "Which hook – 1, 2, 3 or 4 – matches where the real biceps is attached to the real radius?", vi: "Móc nào – 1, 2, 3 hay 4 – giống vị trí cơ hai đầu thật gắn vào xương quay thật?" },
            { en: "Muscles pull strongly but cannot shorten very much. Suggest why the real biceps is attached in that position.", vi: "Cơ kéo rất mạnh nhưng không thể ngắn đi nhiều. Thử giải thích vì sao cơ hai đầu thật gắn ở vị trí đó." }
          ] }
        ],
        defs: {
          "skeleton": { en: "the framework of bones (or a hard case) that supports an animal's body", vi: "khung xương (hoặc lớp vỏ cứng) nâng đỡ cơ thể động vật" },
          "exoskeleton": { en: "a skeleton on the outside of the body, as in insects and other arthropods", vi: "bộ xương ở bên ngoài cơ thể, như ở côn trùng và các động vật chân khớp khác" },
          "joints": { en: "places where two bones meet, where the skeleton can move", vi: "nơi hai xương gặp nhau, nơi bộ xương có thể cử động" },
          "hinge joints": { en: "joints that let bones move back and forth in one direction, like a door hinge", vi: "khớp cho xương chuyển động qua lại theo một hướng, như bản lề cửa" },
          "ball-and-socket joints": { en: "joints where a ball-shaped bone end fits in a socket, so the bone can move in a full circle", vi: "khớp có đầu xương hình cầu nằm trong ổ khớp, nên xương chuyển động được cả vòng tròn" },
          "muscles": { en: "organs made of cells that can contract, used to move bones at joints", vi: "cơ quan gồm các tế bào có thể co, dùng để làm xương chuyển động ở khớp" },
          "contraction": { en: "when muscle cells make themselves shorter, producing a pulling force", vi: "khi tế bào cơ tự ngắn lại, tạo ra lực kéo" },
          "tendons": { en: "tough cords that join muscles to bones and do not stretch", vi: "những dây dai, chắc nối cơ với xương và không co giãn" },
          "biceps": { en: "the big muscle at the front of the upper arm; it contracts to bend the arm", vi: "cơ lớn ở mặt trước cánh tay trên; co lại để gập tay" },
          "triceps": { en: "the muscle at the back of the upper arm; it contracts to straighten the arm", vi: "cơ ở mặt sau cánh tay trên; co lại để duỗi tay" },
          "antagonistic muscles": { en: "a pair of muscles that move a bone in opposite directions: when one contracts, the other relaxes", vi: "cặp cơ làm xương chuyển động theo hai hướng ngược nhau: cơ này co thì cơ kia dãn" }
        },
        extend: [
          { src: 0, icon: "🦴", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "How many bones does a person have?", vi: "Người có bao nhiêu xương?" }, a: { en: "An adult has ==206 bones==. A newborn baby has nearly 300, and many of them join together as the child grows.", vi: "Người trưởng thành có ==206 xương==. Trẻ sơ sinh có gần 300 xương, nhiều xương dần dính liền khi lớn." } },
          { src: 1, icon: "📘", tag: { en: "Vietnam", vi: "Việt Nam" }, q: { en: "How do Vietnamese textbooks group joints?", vi: "SGK Việt Nam chia khớp thành những loại nào?" }, a: { en: "KHTN 8 sorts them into ==movable joints== (elbow, shoulder), partly movable joints (between vertebrae) and fixed joints (between skull bones).", vi: "KHTN 8 chia thành ==khớp động== (khuỷu, vai), khớp bán động (giữa các đốt sống) và khớp bất động (giữa các xương hộp sọ)." } },
          { src: 2, icon: "🦶", tag: { en: "Record", vi: "Kỉ lục" }, q: { en: "Which is the biggest, strongest tendon in your body?", vi: "Gân nào lớn và khỏe nhất cơ thể?" }, a: { en: "The ==Achilles tendon== at the back of your heel. It joins the calf muscle to the heel bone.", vi: "==Gân Achilles== ở sau gót chân. Nó nối cơ bắp chân với xương gót." } },
          { src: 3, icon: "🦀", tag: { en: "Animals", vi: "Động vật" }, q: { en: "How can crabs and grasshoppers grow inside a hard exoskeleton?", vi: "Cua và châu chấu lớn lên thế nào trong bộ xương ngoài cứng?" }, a: { en: "They ==moult==: they shed the old exoskeleton, then grow a new, bigger one.", vi: "Chúng ==lột xác==: bỏ bộ xương ngoài cũ rồi tạo bộ mới lớn hơn." } }
        ]
      }
    }
  });
})();

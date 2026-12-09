// 📖 Book pages — Unit 5 Properties of materials (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 146–179; diagrams drawn for this game after the book's labelled diagrams.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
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
  // a free label: o = { a: anchor, fill, size, bold }
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + (o.fill || "currentColor") + "\"" +
      (o.size ? " font-size=\"" + o.size + "\"" : "") + (o.bold ? " font-weight=\"bold\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function R(x, y, w, h, fill, sw, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\" " + INK +
      " stroke-width=\"" + (sw == null ? 0.7 : sw) + "\"" + (extra || "") + "/>";
  }
  function C(cx, cy, r, fill, sw) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw == null ? 0.7 : sw) + "\"/>";
  }
  function E(cx, cy, rx, ry, fill, sw) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw == null ? 0.7 : sw) + "\"/>";
  }
  function P(d, fill, sw) {
    return "<path d=\"" + d + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"" + (sw == null ? 0.8 : sw) + "\"/>";
  }
  function L(x1, y1, x2, y2, w, color, cap) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (color || "currentColor") +
      "\" stroke-width=\"" + (w || 1) + "\"" + (cap ? " stroke-linecap=\"round\"" : "") + "/>";
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 6, c = color || "currentColor";
    return L(x1, y1, x2, y2, 1.6, c) + "<polygon points=\"" + x2 + "," + y2 + " " +
      r1(x2 - s * Math.cos(a - 0.45)) + "," + r1(y2 - s * Math.sin(a - 0.45)) + " " +
      r1(x2 - s * Math.cos(a + 0.45)) + "," + r1(y2 - s * Math.sin(a + 0.45)) + "\" fill=\"" + c + "\"/>";
  }
  var METAL = "#b8bec4", COPPER = "#c9782a", GOLD = "#e6b422", WATER = "#dbeaf7", RED = "#e03131", BLUE = "#2f86d6";

  // ---------- 5.1 ----------
  var figMalleDuct = svg("0 0 330 140",
    t(85, 12, "malleable", "dễ dát mỏng", { bold: 1 }) +
    R(53, 18, 8, 30, "#a0703c") + R(35, 46, 44, 16, "#888") +
    arrow(57, 64, 57, 74, RED) + R(30, 76, 54, 26, METAL) +
    arrow(90, 89, 108, 89) + R(112, 92, 62, 10, METAL) +
    lab(79, 54, 100, 40, "hammer", "búa") +
    lab(40, 102, 40, 108, "metal block", "khối kim loại", "below") +
    lab(143, 102, 143, 108, "thin sheet", "tấm mỏng", "below") +
    L(190, 20, 190, 130, 0.6, "currentColor") +
    t(262, 12, "ductile", "dễ kéo sợi", { bold: 1 }) +
    R(200, 62, 36, 16, COPPER) + R(238, 44, 10, 24, "#999") + R(238, 72, 10, 24, "#999") +
    L(243, 70, 325, 70, 3, COPPER) +
    arrow(280, 55, 315, 55, RED) + t(297, 48, "pull", "kéo", { size: 9 }) +
    lab(216, 78, 216, 100, "copper rod", "thanh đồng", "below") +
    lab(248, 90, 262, 104, "die", "khuôn kéo") +
    lab(290, 70, 290, 95, "long thin wire", "dây dài, mảnh", "below"));

  var figMagnet = svg("0 0 300 160",
    t(150, 10, "iron, steel, nickel and cobalt are magnetic", "sắt, thép, niken và coban có từ tính") +
    P("M40 122 L40 72 A40 40 0 0 1 120 72 L120 122", "none", 0) +
    "<path d=\"M40 122 L40 72 A40 40 0 0 1 120 72 L120 122\" fill=\"none\" stroke=\"#d33\" stroke-width=\"16\"/>" +
    R(32, 114, 16, 10, "#ccc") + R(112, 114, 16, 10, "#ccc") +
    L(36, 124, 30, 148, 2, "#555") + L(44, 124, 48, 150, 2, "#555") + L(116, 124, 110, 148, 2, "#555") + L(124, 124, 130, 150, 2, "#555") +
    C(220, 105, 12, COPPER) + "<circle cx=\"275\" cy=\"105\" r=\"10\" fill=\"none\" stroke=\"#d4a017\" stroke-width=\"4\"/>" +
    lab(118, 50, 150, 40, "magnet", "nam châm") +
    lab(130, 140, 145, 140, "steel nails", "đinh thép") +
    t(220, 128, "copper coin", "xu bằng đồng") + t(275, 128, "gold ring", "nhẫn vàng") +
    t(248, 144, "not attracted", "không bị hút", { bold: 1 }));

  var figCable = svg("0 0 300 110",
    R(186, 49, 60, 16, COPPER) +
    L(190, 53, 244, 53, 0.6, "#8a4b10") + L(190, 57, 244, 57, 0.6, "#8a4b10") + L(190, 61, 244, 61, 0.6, "#8a4b10") +
    R(20, 42, 170, 30, "#4a7fd0", 0.7, " rx=\"15\"") +
    lab(100, 42, 100, 22, "plastic covering: an insulator", "vỏ nhựa: chất cách điện", "above") +
    lab(230, 65, 230, 90, "copper core: conducts and bends easily", "lõi đồng: dẫn điện, dễ uốn", "end"));

  var figShatter = svg("0 0 300 130",
    L(10, 100, 290, 100, 1) +
    t(80, 22, "metal", "kim loại", { bold: 1 }) + arrow(80, 32, 80, 74) +
    R(40, 84, 80, 14, "#c0c6cc", 0.7, " rx=\"3\"") + L(46, 88, 110, 88, 1.5, "#fff") +
    t(80, 118, "shiny – does not shatter", "sáng bóng – không vỡ") +
    t(215, 22, "solid non-metal (sulfur)", "phi kim rắn (lưu huỳnh)", { bold: 1 }) + arrow(215, 32, 215, 68) +
    P("M180 98 L190 84 L200 98 Z", "#e8d44d") + P("M205 98 L212 88 L222 92 L224 98 Z", "#e8d44d") +
    P("M230 98 L236 90 L246 98 Z", "#e8d44d") + P("M196 80 L204 74 L208 82 Z", "#e8d44d") +
    t(215, 118, "dull and brittle – it shatters", "xỉn, giòn – vỡ vụn"));

  // ---------- 5.2 ----------
  var figCircuit = svg("0 0 300 160",
    P("M120 30 L60 30 L60 82", "none", 1.2) + C(60, 92, 10, "#fff6c0") + P("M55 92 Q60 86 65 92", "none", 0.7) +
    P("M60 102 L60 125 L128 125", "none", 1.2) +
    R(128, 121, 16, 8, "#333") + R(146, 119, 52, 12, "#c0c6cc") + R(200, 121, 16, 8, "#333") +
    P("M216 125 L250 125 L250 30 L166 30", "none", 1.2) +
    R(120, 22, 42, 16, "#d33") + R(162, 26, 4, 8, "#999") +
    lab(141, 22, 141, 14, "cell (battery)", "pin", "above") +
    lab(70, 92, 90, 80, "lamp", "bóng đèn") +
    lab(136, 129, 120, 145, "crocodile clips", "kẹp cá sấu", "end") + L(208, 129, 120, 145, 0.7, "currentColor") +
    lab(172, 119, 172, 104, "material to test", "vật liệu cần thử", "above") +
    lab(250, 80, 265, 80, "wire", "dây điện"));

  // ---------- 5.3 ----------
  function atoms(ox, oy, offs, skip) {
    var s = "";
    offs.forEach(function (o, row) {
      for (var i = 0; i < 5; i++) {
        if (skip && skip[0] === row && skip[1] === i) continue;
        s += C(ox + o + i * 17, oy + row * 15, 8, "#cfd4d8");
      }
    });
    return s;
  }
  var figLayers = svg("0 0 330 120",
    arrow(10, 52, 40, 52, RED) + t(22, 44, "force", "lực", { size: 9 }) +
    atoms(50, 30, [0, 8.5, 0, 8.5]) +
    arrow(150, 52, 175, 52) +
    atoms(190, 30, [17, 25.5, 0, 8.5]) +
    t(95, 108, "pure metal: same-sized atoms in rows", "kim loại nguyên chất: nguyên tử cùng cỡ, xếp hàng", { size: 9 }) +
    t(255, 108, "the layers slide over one another", "các lớp trượt lên nhau", { size: 9 }));

  var figAlloy = svg("0 0 300 130",
    arrow(5, 52, 28, 52, RED) + t(16, 44, "force", "lực", { size: 9 }) +
    atoms(40, 30, [0, 8.5, 0, 8.5], [1, 2]) + C(82.5, 45, 13, GOLD) +
    lab(95, 45, 150, 30, "a different-sized atom", "nguyên tử khác cỡ") +
    t(153, 46, "disrupts the regular pattern", "phá vỡ trật tự đều", { a: "start" }) +
    lab(130, 75, 150, 80, "layers get stuck:", "các lớp bị kẹt:") +
    t(153, 95, "atoms cannot slip past easily", "nguyên tử khó trượt qua nhau", { a: "start", size: 9 }) +
    t(150, 122, "an alloy is harder and stronger", "hợp kim cứng và bền hơn", { bold: 1 }));

  var figBubble = (function () {
    var s = P("M35 95 L35 110 A95 22 0 0 0 225 110 L225 95", WATER) + E(130, 95, 95, 22, "#e8f3fb");
    for (var r = 0; r < 3; r++) for (var i = 0; i < 7; i++) s += C(60 + i * 7 + (r % 2) * 3.5, 88 + r * 6, 3, "#fff", 0.4);
    s += "<g transform=\"rotate(-31 145 52)\">" + R(100, 47, 90, 10, "#eee") + R(190, 49, 25, 6, "#999") + R(94, 50, 6, 4, "#999") + "</g>";
    return svg("0 0 320 150", s +
      lab(175, 40, 200, 22, "syringe", "xi lanh") +
      lab(170, 100, 228, 78, "washing-up liquid", "nước rửa bát pha loãng") +
      lab(225, 105, 240, 105, "Petri dish", "đĩa Petri") +
      lab(75, 95, 60, 128, "bubble raft", "bè bong bóng", "below"));
  })();

  var figCarat = (function () {
    var s = "";
    for (var i = 0; i < 24; i++) {
      s += R(70 + i * 9, 20, 9, 16, GOLD, 0.4);
      s += R(70 + i * 9, 56, 9, 16, i < 18 ? GOLD : COPPER, 0.4);
    }
    return svg("0 0 300 100", s +
      t(64, 32, "24 carat", "24 carat", { a: "end", bold: 1 }) + t(64, 68, "18 carat", "18 carat", { a: "end", bold: 1 }) +
      t(178, 49, "24 of 24 parts are gold", "24 trên 24 phần là vàng", { size: 9 }) +
      t(178, 88, "18 parts gold + 6 parts copper, silver or zinc", "18 phần vàng + 6 phần đồng, bạc hoặc kẽm", { size: 9 }));
  })();

  var figMelt = (function () {
    var x0 = 95, k = 0.18;
    function bar(y, a, b, fill) { return R(r1(x0 + a * k), y, r1((b - a) * k), 14, fill); }
    return svg("0 0 330 160",
      t(90, 31, "copper", "đồng", { a: "end" }) + bar(20, 0, 1085, COPPER) + t(100, 31, "1085 °C", "1085 °C", { a: "start", size: 9, fill: "#fff" }) +
      t(90, 53, "zinc", "kẽm", { a: "end" }) + bar(42, 0, 419.5, "#a9b4bd") + t(173, 53, "419.5 °C", "419,5 °C", { a: "start", size: 9 }) +
      t(90, 75, "tin", "thiếc", { a: "end" }) + bar(64, 0, 232, "#d7dde2") + t(140, 75, "232 °C", "232 °C", { a: "start", size: 9 }) +
      t(90, 97, "brass", "đồng thau", { a: "end" }) + bar(86, 900, 1000, GOLD) + t(254, 97, "900–1000 °C", "900–1000 °C", { a: "end", size: 9 }) +
      t(90, 119, "bronze", "đồng thanh", { a: "end" }) + bar(108, 860, 1150, "#a8672e") + t(247, 119, "860–1150 °C", "860–1150 °C", { a: "end", size: 9 }) +
      L(95, 128, 311, 128, 1) + L(95, 128, 95, 132, 1) + L(203, 128, 203, 132, 1) + L(311, 128, 311, 132, 1) +
      t(95, 141, "0 °C", "0 °C", { size: 8 }) + t(203, 141, "600 °C", "600 °C", { size: 8 }) + t(311, 141, "1200 °C", "1200 °C", { size: 8 }) +
      t(180, 155, "element: one melting point · alloy: a range", "nguyên tố: một nhiệt độ nóng chảy · hợp kim: một khoảng", { size: 9 }));
  })();

  // ---------- 5.4 ----------
  function dish(cx, cy, liquid) {
    return P("M" + (cx - 35) + " " + cy + " Q" + cx + " " + (cy + 45) + " " + (cx + 35) + " " + cy + " Z", "#f4f4f4") +
      (liquid ? P("M" + (cx - 30) + " " + (cy + 6) + " Q" + cx + " " + (cy + 33) + " " + (cx + 30) + " " + (cy + 6) + " Z", liquid, 0.4) : "");
  }
  var figEvap = svg("0 0 230 150",
    dish(60, 25, "#5aa9e6") + arrow(60, 62, 60, 88) + dish(60, 95) +
    R(50, 108, 5, 4, "#2f6fc0", 0.3) + R(58, 111, 5, 4, "#2f6fc0", 0.3) + R(66, 108, 5, 4, "#2f6fc0", 0.3) +
    lab(85, 35, 110, 30, "water + copper sulfate", "nước + đồng sulfate") +
    lab(64, 75, 110, 75, "water evaporates", "nước bay hơi") +
    lab(68, 112, 110, 118, "copper sulfate is left", "đồng sulfate ở lại"));

  var figCondenser = svg("0 0 350 180",
    "<line x1=\"98\" y1=\"73\" x2=\"262\" y2=\"126\" stroke=\"#bfe0f5\" stroke-width=\"18\" stroke-linecap=\"round\"/>" +
    L(77, 66, 276, 131, 3) +
    C(70, 120, 30, "none", 1) + P("M42.5 132 A30 30 0 0 0 97.5 132 Z", "#f4a3a3", 0.5) +
    R(63, 58, 14, 34, "none", 1) + R(61, 50, 18, 10, "#c9483b") +
    L(70, 22, 70, 80, 2) + C(70, 82, 3, RED) +
    R(266, 140, 40, 32, "none", 1) + R(267, 158, 38, 13, "#cfe7f7", 0) + C(280, 137, 1.5, "#5aa9e6") +
    arrow(60, 176, 60, 156, RED) + arrow(80, 176, 80, 156, RED) + t(100, 172, "heat", "đun nóng", { a: "start", size: 9 }) +
    arrow(118, 72, 128, 52, BLUE) + t(131, 50, "water out", "nước ra", { a: "start", size: 9 }) +
    arrow(250, 145, 243, 126, BLUE) + t(247, 154, "cold water in", "nước lạnh vào", { a: "end", size: 9 }) +
    lab(72, 30, 95, 22, "thermometer reads 100 °C", "nhiệt kế chỉ 100 °C") +
    lab(78, 100, 135, 100, "steam", "hơi nước") +
    lab(185, 101, 195, 78, "condenser", "ống sinh hàn") +
    lab(232, 107, 240, 92, "steam condenses", "hơi nước ngưng tụ") +
    lab(300, 158, 322, 138, "pure water", "nước tinh khiết", "above") +
    lab(90, 135, 130, 168, "water + red food dye", "nước + phẩm màu đỏ"));

  var figFilter = svg("-40 0 340 175",
    P("M90 40 L170 40 L136 80 L136 105 L124 105 L124 80 Z", "none", 1) +
    P("M96 43 L164 43 L130 80 Z", "#fff") + P("M108 56 L152 56 L130 80 Z", "#d9c7a0", 0.4) +
    C(126, 72, 2, "#a07a3c", 0.3) + C(132, 74, 2, "#a07a3c", 0.3) + C(129, 68, 2, "#a07a3c", 0.3) +
    P("M100 170 L160 170 L140 118 L140 96 L120 96 L120 118 Z", "none", 1) +
    P("M104 160 L156 160 L160 170 L100 170 Z", WATER, 0.4) + C(130, 112, 1.5, "#5aa9e6", 0.3) +
    lab(165, 42, 185, 30, "filter funnel", "phễu lọc") +
    lab(150, 50, 185, 52, "filter paper", "giấy lọc") +
    lab(132, 74, 185, 74, "the sand stays here", "cát bị giữ lại") +
    lab(142, 135, 185, 120, "conical flask", "bình tam giác") +
    lab(150, 165, 185, 160, "clear salty water", "nước muối trong") +
    lab(112, 60, 80, 60, "sandy, salty water", "nước có cát và muối", "end"));

  var figHeat = svg("0 0 280 175",
    t(130, 14, "Heat gently – stop when it starts to spit", "Đun nhẹ – ngừng khi chất lỏng bắt đầu bắn", { size: 9 }) +
    L(95, 95, 80, 165, 2) + L(165, 95, 180, 165, 2) + L(90, 95, 170, 95, 3) +
    P("M108 94 L152 94 L130 89 Z", "#e8d9c8") +
    P("M100 70 Q130 105 160 70 Z", "#f4f4f4") + P("M106 74 Q130 98 154 74 Z", WATER, 0.4) +
    P("M130 100 Q122 115 126 128 L134 128 Q138 115 130 100 Z", "#5aa9e6", 0.4) +
    R(124, 128, 12, 32, "#999") + R(112, 160, 36, 6, "#777") +
    lab(155, 72, 190, 58, "evaporating dish", "bát bay hơi") +
    lab(145, 78, 190, 76, "clear liquid", "chất lỏng trong") +
    lab(150, 92, 190, 94, "clay pipe triangle", "tam giác sứ") +
    lab(172, 130, 190, 130, "tripod", "kiềng ba chân") +
    lab(136, 148, 190, 150, "Bunsen burner", "đèn Bunsen"));

  // ---------- 5.5 hazard symbols ----------
  var K = "#111";
  function diamond(cx, cy) {
    return "<polygon points=\"" + cx + "," + (cy - 28) + " " + (cx + 28) + "," + cy + " " + cx + "," + (cy + 28) + " " + (cx - 28) + "," + cy +
      "\" fill=\"#fff\" stroke=\"#e03131\" stroke-width=\"4\"/>";
  }
  function flame(cx, cy, s) {
    s = s || 1;
    function X(d) { return r1(cx + d * s); } function Y(d) { return r1(cy + d * s); }
    return "<path d=\"M" + X(-8) + " " + Y(10) + " Q" + X(-12) + " " + Y(-2) + " " + X(-3) + " " + Y(-14) + " Q" + X(-1) + " " + Y(-4) + " " + X(3) + " " + Y(-8) +
      " Q" + X(12) + " " + Y(1) + " " + X(8) + " " + Y(10) + " Z\" fill=\"" + K + "\"/>";
  }
  var SYM = {
    explosive: function (x, y) {
      var s = "<circle cx=\"" + x + "\" cy=\"" + (y + 2) + "\" r=\"4\" fill=\"" + K + "\"/>";
      for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += L(r1(x + 7 * Math.cos(a)), r1(y + 2 + 7 * Math.sin(a)), r1(x + 15 * Math.cos(a)), r1(y + 2 + 15 * Math.sin(a)), 1.5, K); }
      return s;
    },
    flammable: function (x, y) { return flame(x, y - 2) + "<rect x=\"" + (x - 10) + "\" y=\"" + (y + 11) + "\" width=\"20\" height=\"3\" fill=\"" + K + "\"/>"; },
    oxidising: function (x, y) {
      return flame(x, y - 6, 0.7) + "<circle cx=\"" + x + "\" cy=\"" + (y + 5) + "\" r=\"6\" fill=\"none\" stroke=\"" + K + "\" stroke-width=\"3\"/>" +
        "<rect x=\"" + (x - 10) + "\" y=\"" + (y + 13) + "\" width=\"20\" height=\"3\" fill=\"" + K + "\"/>";
    },
    corrosive: function (x, y) {
      return L(x - 14, y - 12, x - 4, y - 6, 3, K) + L(x + 4, y - 6, x + 14, y - 12, 3, K) +
        "<circle cx=\"" + (x - 6) + "\" cy=\"" + (y - 1) + "\" r=\"1.5\" fill=\"" + K + "\"/><circle cx=\"" + (x + 6) + "\" cy=\"" + (y - 1) + "\" r=\"1.5\" fill=\"" + K + "\"/>" +
        "<rect x=\"" + (x - 16) + "\" y=\"" + (y + 6) + "\" width=\"12\" height=\"4\" fill=\"" + K + "\"/><rect x=\"" + (x + 3) + "\" y=\"" + (y + 6) + "\" width=\"12\" height=\"4\" rx=\"2\" fill=\"" + K + "\"/>";
    },
    toxic: function (x, y) {
      return "<circle cx=\"" + x + "\" cy=\"" + (y - 5) + "\" r=\"7\" fill=\"" + K + "\"/>" +
        "<circle cx=\"" + (x - 3) + "\" cy=\"" + (y - 6) + "\" r=\"1.8\" fill=\"#fff\"/><circle cx=\"" + (x + 3) + "\" cy=\"" + (y - 6) + "\" r=\"1.8\" fill=\"#fff\"/>" +
        L(x - 11, y + 3, x + 11, y + 13, 2.5, K) + L(x + 11, y + 3, x - 11, y + 13, 2.5, K);
    },
    environment: function (x, y) {
      return L(x - 8, y + 10, x - 8, y - 12, 2, K) + L(x - 8, y - 4, x - 14, y - 10, 1.5, K) + L(x - 8, y - 2, x - 2, y - 9, 1.5, K) +
        "<ellipse cx=\"" + (x + 6) + "\" cy=\"" + (y + 7) + "\" rx=\"7\" ry=\"3\" fill=\"" + K + "\"/>" +
        "<path d=\"M" + (x + 12) + " " + (y + 7) + " L" + (x + 17) + " " + (y + 3) + " L" + (x + 17) + " " + (y + 11) + " Z\" fill=\"" + K + "\"/>" +
        L(x - 16, y + 12, x + 16, y + 12, 1.5, K);
    },
    health: function (x, y) {
      return "<rect x=\"" + (x - 2.5) + "\" y=\"" + (y - 14) + "\" width=\"5\" height=\"17\" rx=\"2\" fill=\"" + K + "\"/>" +
        "<circle cx=\"" + x + "\" cy=\"" + (y + 9) + "\" r=\"2.8\" fill=\"" + K + "\"/>";
    },
    serious: function (x, y) {
      return "<circle cx=\"" + x + "\" cy=\"" + (y - 11) + "\" r=\"4.5\" fill=\"" + K + "\"/>" +
        "<path d=\"M" + (x - 11) + " " + (y + 14) + " Q" + (x - 11) + " " + (y - 5) + " " + x + " " + (y - 5) + " Q" + (x + 11) + " " + (y - 5) + " " + (x + 11) + " " + (y + 14) + " Z\" fill=\"" + K + "\"/>" +
        L(x, y - 1, x, y + 10, 1.2, "#fff") + L(x - 5, y + 4, x + 5, y + 4, 1.2, "#fff") + L(x - 4, y, x + 4, y + 8, 1.2, "#fff") + L(x + 4, y, x - 4, y + 8, 1.2, "#fff");
    }
  };
  // one hazard: [symbol, name lines [en, vi]…, meaning lines [en, vi]…]
  function hazards(list) {
    var s = "";
    list.forEach(function (h, i) {
      var x = 40 + i * 80, y = 36, ty = 80;
      s += diamond(x, y) + SYM[h[0]](x, y);
      h[1].forEach(function (n) { s += t(x, ty, n[0], n[1], { bold: 1, size: 9 }); ty += 10; });
      ty += 2;
      h[2].forEach(function (m) { s += t(x, ty, m[0], m[1], { size: 8 }); ty += 10; });
    });
    return svg("0 0 320 120", s);
  }
  var figHazards1 = hazards([
    ["explosive", [["explosive", "dễ nổ"]], [["can explode near", "có thể nổ khi gặp"], ["a flame or heat", "lửa hoặc nhiệt"]]],
    ["flammable", [["flammable", "dễ cháy"]], [["catches fire easily", "dễ bắt lửa"]]],
    ["oxidising", [["oxidising", "oxi hoá"]], [["gives off much heat", "toả nhiều nhiệt khi"], ["with other substances", "gặp chất khác"]]],
    ["corrosive", [["corrosive", "ăn mòn"]], [["destroys living", "phá huỷ mô sống,"], ["tissue; burns", "gây bỏng"]]]
  ]);
  var figHazards2 = hazards([
    ["toxic", [["toxic", "độc"]], [["can poison you", "có thể gây ngộ độc"]]],
    ["environment", [["hazardous to the", "nguy hại cho"], ["environment", "môi trường"]], [["harms living things", "hại sinh vật"]]],
    ["health", [["health hazard", "nguy hại sức khoẻ"]], [["irritates skin", "kích ứng da"], ["and eyes", "và mắt"]]],
    ["serious", [["serious health", "nguy hại nghiêm trọng"], ["hazard", "cho sức khoẻ"]], [["serious harm", "gây hại nghiêm"], ["to your health", "trọng cho sức khoẻ"]]]
  ]);

  // ---------- 5.6 ----------
  function beaker(x, fill) {
    return R(x + 1, 62, 48, 43, fill, 0) +
      P("M" + x + " 40 L" + x + " 100 Q" + x + " 106 " + (x + 6) + " 106 L" + (x + 44) + " 106 Q" + (x + 50) + " 106 " + (x + 50) + " 100 L" + (x + 50) + " 40", "none", 1);
  }
  var figCabbage = svg("0 0 300 130",
    beaker(25, "#e8585a") + beaker(125, "#7f9be0") + beaker(225, "#e6d43c") +
    L(50, 12, 50, 30, 3, "#8b1e3f") + C(50, 9, 5, "#c0392b") + C(50, 35, 2, "#8b1e3f", 0.3) +
    lab(55, 18, 80, 14, "red cabbage juice", "nước bắp cải tím") +
    t(50, 88, "red", "đỏ", { fill: "#fff", bold: 1 }) + t(150, 88, "blue", "xanh lam", { fill: "#fff", bold: 1 }) + t(250, 88, "yellow", "vàng", { fill: "#333", bold: 1 }) +
    t(50, 120, "hydrochloric acid", "hydrochloric acid", { size: 9 }) + t(150, 120, "water", "nước", { size: 9 }) + t(250, 120, "sodium hydroxide", "sodium hydroxide", { size: 9 }));

  var figLitmus = svg("0 0 260 120",
    t(130, 12, "litmus paper", "giấy quỳ", { bold: 1 }) +
    R(40, 20, 24, 30, "#f2f2f2") + R(40, 50, 24, 40, "#e8585a") +
    R(118, 20, 24, 30, "#f2f2f2") + R(118, 50, 24, 40, "#8e5bb5") +
    R(196, 20, 24, 30, "#f2f2f2") + R(196, 50, 24, 40, "#3f6fd1") +
    t(52, 105, "acid → red", "acid → đỏ") + t(130, 105, "neutral → purple", "trung tính → tím") + t(208, 105, "alkali → blue", "kiềm → xanh lam"));

  var figMortar = svg("-30 0 330 140",
    P("M30 70 Q30 115 80 115 Q130 115 130 70 Z", "#f4f1ea") + E(80, 74, 44, 6, "#8e3b8e", 0.4) +
    R(55, 66, 8, 5, "#7a2a6e", 0.3) + R(72, 63, 7, 5, "#7a2a6e", 0.3) +
    L(95, 72, 135, 25, 10, "#d8d1c4", 1) +
    L(170, 20, 160, 62, 2.5) + C(171, 16, 5, "#c0392b") + C(158, 68, 1.6, "#999", 0.3) +
    arrow(185, 15, 240, 25, BLUE) +
    P("M250 30 L250 102 A7 7 0 0 0 264 102 L264 30", "none", 1) + P("M250 80 L250 102 A7 7 0 0 0 264 102 L264 80 Z", "#8e3b8e", 0.3) +
    lab(60, 66, 40, 40, "plant pieces", "mẩu cây", "end") +
    lab(118, 50, 150, 62, "pestle", "chày") +
    lab(120, 100, 150, 100, "mortar", "cối") +
    lab(163, 48, 190, 48, "pipette", "ống nhỏ giọt") +
    lab(158, 68, 190, 76, "ethanol", "ethanol") +
    lab(257, 110, 257, 115, "test tube", "ống nghiệm", "below"));

  var PHC = ["#d7191c", "#e8412c", "#f06a2a", "#f4a63a", "#f7d23e", "#c9d93a", "#8cc63f", "#2eb04b", "#1fa58f", "#1c9cc4", "#1f78c8", "#2a55b5", "#3b3f9e", "#4b2f8f", "#5c2483"];
  var figPH = (function () {
    var s = "";
    PHC.forEach(function (c, i) {
      s += R(15 + i * 20, 40, 20, 20, c, 0.3) + t(25 + i * 20, 54, String(i), String(i), { size: 9, fill: i >= 3 && i <= 6 ? "#222" : "#fff" });
    });
    [[1, "strong acid", "acid mạnh"], [4, "weak acid", "acid yếu"], [7, "neutral", "trung tính"], [10, "weak alkali", "kiềm yếu"], [13, "strong alkali", "kiềm mạnh"]].forEach(function (e) {
      var x = 25 + e[0] * 20;
      s += t(x, 16, e[1], e[2], { size: 8 }) + t(x, 28, "pH " + e[0], "pH " + e[0], { size: 8, bold: 1 }) + L(x, 31, x, 40, 0.7);
    });
    return svg("0 0 330 105", s +
      arrow(150, 74, 20, 74) + arrow(180, 74, 310, 74) + t(165, 77, "7", "7", { size: 8, bold: 1 }) +
      t(85, 92, "more acidic", "càng acid", { size: 9 }) + t(165, 92, "neutral", "trung tính", { size: 9 }) + t(245, 92, "more alkaline", "càng kiềm", { size: 9 }));
  })();

  var S = {};
  // ======================= 5.1 Metals and non-metals =======================
  S["5.1"] = {
    defs: {
      "materials": { en: "the substances that objects are made from", vi: "các chất dùng để làm ra đồ vật" },
      "shiny": { en: "reflecting light well, so the surface gleams; metals are shiny when freshly cut or polished", vi: "phản xạ ánh sáng tốt nên bề mặt sáng lấp lánh; kim loại sáng bóng khi mới cắt hoặc đánh bóng" },
      "sonorous": { en: "making a ringing sound, like a bell, when hit", vi: "phát ra tiếng ngân như tiếng chuông khi bị gõ" },
      "malleable": { en: "able to be hammered or bent into a new shape without cracking", vi: "có thể dùng búa đập hoặc uốn thành hình mới mà không bị nứt" },
      "ductile": { en: "able to be drawn out (pulled) into a long, thin wire", vi: "có thể kéo dài thành sợi dây dài, mảnh" },
      "conduct": { en: "to let heat or electricity pass through", vi: "cho nhiệt hoặc điện truyền qua" },
      "magnetic": { en: "attracted by a magnet; iron, steel, nickel and cobalt are magnetic", vi: "bị nam châm hút; sắt, thép, niken và coban có từ tính" },
      "brittle": { en: "hard but breaks into pieces easily when hit or dropped", vi: "cứng nhưng dễ vỡ thành mảnh khi bị gõ hoặc rơi" },
      "shatter": { en: "to break suddenly into many small pieces", vi: "vỡ đột ngột thành nhiều mảnh nhỏ" },
      "insulators": { en: "substances that do not conduct heat or electricity", vi: "những chất không dẫn nhiệt hoặc không dẫn điện" }
    },
    blocks: [
      { h: { en: "Metals", vi: "Kim loại" } },
      { key: { en: "Metals are very useful **materials**: ==strong and tough==.",
               vi: "Kim loại là những **vật liệu (materials)** rất hữu ích: ==bền và dai==." }, ideas: [0] },
      { pts: [
        { en: "Materials are the substances that objects are made from.", vi: "Vật liệu là các chất dùng để làm ra đồ vật." },
        { en: "There are many different metals, and each one is used for different jobs.", vi: "Có rất nhiều kim loại khác nhau, mỗi loại được dùng cho những việc khác nhau." },
        { en: "Strong and tough: metals do not shatter when dropped, do not crack easily and hold big weights without breaking.", vi: "Bền và dai: kim loại không vỡ vụn khi rơi, không dễ nứt và chịu được vật nặng mà không gãy." },
        { en: "Iron is strong, so it is used to build bridges.", vi: "Sắt bền nên được dùng để xây cầu." }
      ], ideas: [0] },
      { pts: [
        { en: "Metals are **shiny** when they have just been cut or polished – gold is used for jewellery because it is shiny.", vi: "Kim loại **sáng bóng (shiny)** khi vừa được cắt hoặc đánh bóng – vàng dùng làm trang sức vì sáng bóng." },
        { en: "Hit a metal and it rings like a bell: it is **sonorous**. Cymbals ring when they are struck.", vi: "Gõ vào kim loại, nó ngân như tiếng chuông: kim loại **kêu vang (sonorous)**. Chũm chọe ngân vang khi đánh vào nhau." }
      ], ideas: [1] },
      { pts: [
        { en: "Metals can be bent into shape.", vi: "Kim loại có thể uốn cong để tạo hình." },
        { en: "**Malleable**: can be ==hammered into shape== – a blacksmith hammers hot iron on an anvil.", vi: "**Dễ dát mỏng (malleable)**: ==dùng búa đập thành hình== được – thợ rèn đập sắt nóng trên đe." },
        { en: "**Ductile**: can be ==drawn out into wires== – for example copper.", vi: "**Dễ kéo sợi (ductile)**: ==kéo dài thành dây== được – ví dụ đồng." }
      ], ideas: [2] },
      { fig: { svg: figMalleDuct, wide: true, caption: { en: "Malleable: hammering changes the shape without cracking. Ductile: the metal is pulled through a die into a wire.", vi: "Dễ dát mỏng: búa đập đổi hình dạng mà không nứt. Dễ kéo sợi: kim loại được kéo qua khuôn thành dây." } } },
      { pts: [
        { en: "Most metals do not melt easily: they have ==high melting points and high boiling points==.", vi: "Phần lớn kim loại không dễ nóng chảy: chúng có ==nhiệt độ nóng chảy và nhiệt độ sôi cao==." },
        { en: "A lot of heat is needed to melt a metal.", vi: "Cần rất nhiều nhiệt để nấu chảy kim loại." },
        { en: "Mercury is the only metal that is a liquid at room temperature.", vi: "Thuỷ ngân là kim loại duy nhất ở thể lỏng ở nhiệt độ phòng." }
      ], ideas: [3] },
      { pts: [
        { en: "Metals are good conductors of heat.", vi: "Kim loại dẫn nhiệt tốt." },
        { en: "When you touch a metal it ==**conducts** heat away from your hand==, so it feels cold.", vi: "Khi em chạm vào kim loại, nó ==**dẫn (conduct)** nhiệt ra khỏi tay em==, nên em thấy lạnh." },
        { en: "Steel conducts heat well, which is useful for cooking pans.", vi: "Thép dẫn nhiệt tốt nên rất hợp để làm chảo nấu ăn." }
      ], ideas: [4] },
      { pts: [
        { en: "Some metals are **magnetic**: ==iron, steel, nickel and cobalt==.", vi: "Một số kim loại có **từ tính (magnetic)**: ==sắt, thép, niken và coban==." },
        { en: "A magnet attracts objects made of these metals, such as steel nails. Most other metals are not attracted.", vi: "Nam châm hút các vật làm bằng những kim loại này, như đinh thép. Phần lớn kim loại khác không bị hút." }
      ], ideas: [5] },
      { fig: { svg: figMagnet, caption: { en: "Only some metals are magnetic", vi: "Chỉ một số kim loại có từ tính" } } },
      { pts: [
        { en: "Metals are good conductors of electricity: an ==electric current can flow through them==.", vi: "Kim loại dẫn điện tốt: ==dòng điện có thể chạy qua chúng==." },
        { en: "Copper is used for electrical wiring: it conducts electricity well and is flexible.", vi: "Đồng được dùng làm dây điện: nó dẫn điện tốt và mềm dẻo." }
      ], ideas: [6] },
      { fig: { svg: figCable, photo: {"src": "img/s7/p5-cable.webp", "w": 900, "h": 1005, "by": "Votpuske", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Cross-cut_of_an_electric_vehicle_charging_cable.jpg", "labels": [{"en": "copper core", "vi": "lõi đồng", "at": [43, 48], "to": [30, 12]}, {"en": "plastic around each core", "vi": "nhựa bọc từng lõi", "at": [59, 42], "to": [72, 25]}, {"en": "plastic covering", "vi": "vỏ nhựa", "at": [28, 58], "to": [22, 85]}]}, caption: { en: "An electric cable", vi: "Một sợi dây cáp điện" } } },
      { pts: [
        { en: "Remember: the surface of most metals goes dull after a while.", vi: "Nhớ rằng: bề mặt phần lớn kim loại sẽ xỉn dần sau một thời gian." },
        { en: "Big lumps of metal are hard to bend, so it is hard to test whether they are flexible.", vi: "Cục kim loại to rất khó uốn, nên khó thử xem nó có mềm dẻo không." },
        { en: "Bottles and cups also 'ring' when hit, but they are not made of metal.", vi: "Chai, cốc cũng “ngân” khi bị gõ, nhưng chúng không làm bằng kim loại." }
      ], ideas: [6] },
      { q: [
        { en: "List **ten** metals.", vi: "Kể tên **mười** kim loại." },
        { en: "Why are gold and silver used to make jewellery?", vi: "Vì sao vàng và bạc được dùng làm trang sức?" },
        { en: "Why is copper such a useful metal?", vi: "Vì sao đồng là kim loại rất hữu ích?" },
        { en: "Explain what 'malleable' and 'ductile' mean.", vi: "Giải thích nghĩa của “malleable” và “ductile”." },
        { en: "What are Olympic medals made from?", vi: "Huy chương Olympic được làm bằng gì?" },
        { en: "Where are the metals in the Periodic Table?", vi: "Kim loại nằm ở đâu trong bảng tuần hoàn?" }
      ] },

      { h: { en: "Think like a scientist: Properties of materials", vi: "Tư duy như nhà khoa học: Tính chất của vật liệu" } },
      { key: { en: "Each metal object is made of a metal whose ==properties suit its job==.",
               vi: "Mỗi đồ vật bằng kim loại được làm từ kim loại có ==tính chất hợp với công việc của nó==." }, ideas: [7] },
      { pts: [
        { en: "Look at metal items such as electrical wire, scissors and a hammer, and describe each one.", vi: "Quan sát các đồ vật bằng kim loại như dây điện, cái kéo và cái búa, rồi mô tả từng thứ." },
        { en: "Name the metal it is made from; if you do not know, find out.", vi: "Gọi tên kim loại làm ra nó; nếu chưa biết thì tìm hiểu." },
        { en: "Suggest which property of the metal matters most for what the item does.", vi: "Đề xuất tính chất nào của kim loại quan trọng nhất cho công dụng của đồ vật." },
        { en: "Record it in a table: Item | Metal | Useful property – e.g. electrical wire | copper | conducts electricity, ductile.", vi: "Ghi vào bảng: Đồ vật | Kim loại | Tính chất hữu ích – ví dụ dây điện | đồng | dẫn điện, dễ kéo sợi." }
      ], ideas: [7] },

      { h: { en: "Non-metals", vi: "Phi kim" } },
      { key: { en: "Non-metals are very different from one another; many are useful because of their ==chemical reactions==.",
               vi: "Các phi kim rất khác nhau; nhiều phi kim hữu ích nhờ ==các phản ứng hoá học== của chúng." }, ideas: [8] },
      { pts: [
        { en: "Each non-metal has its own uses, because of its properties.", vi: "Mỗi phi kim có công dụng riêng, nhờ tính chất của nó." },
        { en: "Sulfur is added to rubber to make it hard.", vi: "Lưu huỳnh được thêm vào cao su để làm cao su cứng." },
        { en: "Pure oxygen helps hospital patients who find it hard to breathe; helium fills balloons.", vi: "Oxygen tinh khiết giúp bệnh nhân khó thở trong bệnh viện; heli được bơm vào bóng bay." },
        { en: "Chlorine kills bacteria: it is dissolved in water and added to swimming pools.", vi: "Chlorine diệt vi khuẩn: nó được hoà tan trong nước rồi cho vào bể bơi." },
        { en: "Carbon cleans (purifies) water and treats indigestion; silicon is used to make computer chips.", vi: "Carbon làm sạch nước và chữa khó tiêu; silicon dùng để làm chip máy tính." }
      ], ideas: [11] },

      { h: { en: "Properties shared by almost all non-metals", vi: "Tính chất của gần như mọi phi kim" } },
      { key: { en: "Non-metals are ==dull==, the solid ones are **brittle**, and most are **insulators**.",
               vi: "Phi kim ==xỉn màu==, phi kim rắn thì **giòn (brittle)**, và phần lớn là **chất cách điện, cách nhiệt (insulators)**." }, ideas: [8, 9] },
      { pts: [
        { en: "Dull: they do not reflect light well and their surface is not as smooth as a metal's.", vi: "Xỉn màu: chúng phản xạ ánh sáng kém và bề mặt không nhẵn như kim loại." },
        { en: "Solid non-metals are brittle: drop one and it may **shatter**.", vi: "Phi kim rắn thì giòn: đánh rơi, nó có thể **vỡ vụn (shatter)**." }
      ], ideas: [8] },
      { fig: { svg: figShatter, caption: { en: "Dropped: a metal stays whole, a solid non-metal shatters", vi: "Khi rơi: kim loại vẫn nguyên, phi kim rắn vỡ vụn" } } },
      { pts: [
        { en: "Most non-metals do not conduct heat well, so some make good handles for cooking pans.", vi: "Phần lớn phi kim dẫn nhiệt kém, nên một số được dùng làm tay cầm chảo." },
        { en: "Most do not conduct electricity, so some are used to cover electric plugs and cables.", vi: "Phần lớn không dẫn điện, nên một số được dùng làm vỏ phích cắm và dây cáp điện." },
        { en: "Insulators are substances that ==do not conduct heat or electricity==.", vi: "Chất cách điện, cách nhiệt là những chất ==không dẫn nhiệt hoặc không dẫn điện==." }
      ], ideas: [9] },

      { h: { en: "Properties shared by many non-metals", vi: "Tính chất của nhiều phi kim" } },
      { key: { en: "Many non-metals are ==gases==, and none are as hardwearing as metals.",
               vi: "Nhiều phi kim là ==chất khí==, và không phi kim nào bền chắc bằng kim loại." }, ideas: [10] },
      { pts: [
        { en: "Non-metals are not as hardwearing as metals: they wear away more easily.", vi: "Phi kim không chịu mài mòn tốt bằng kim loại: chúng dễ mòn hơn." },
        { en: "Many non-metals are gases at room temperature.", vi: "Nhiều phi kim là chất khí ở nhiệt độ phòng." },
        { en: "The non-metals that are not gases have ==low melting points and low boiling points==.", vi: "Các phi kim không phải chất khí có ==nhiệt độ nóng chảy và nhiệt độ sôi thấp==." }
      ], ideas: [10] },
      { q: [
        { en: "Name **five** non-metals other than sulfur and helium.", vi: "Kể tên **năm** phi kim, ngoài lưu huỳnh và heli." },
        { en: "What is sulfur used for?", vi: "Lưu huỳnh được dùng để làm gì?" },
        { en: "Which property of helium makes it useful for balloons?", vi: "Tính chất nào của heli làm nó hữu ích cho bóng bay?" },
        { en: "Where would you find the non-metals in the Periodic Table?", vi: "Em tìm phi kim ở đâu trong bảng tuần hoàn?" }
      ] }
    ]
  };

  // ======================= 5.2 Comparing metals and non-metals =======================
  S["5.2"] = {
    skip: [6],                 // Activity 5.2.1: research one metal and one non-metal, make a report or poster (class activity)
    defs: {
      "examine": { en: "to look at something very closely and carefully", vi: "nhìn thật kĩ, thật cẩn thận" },
      "distinguish": { en: "to tell things apart; to identify which is which", vi: "nhận ra sự khác nhau; xác định cái nào là cái nào" },
      "contact": { en: "touching; good contact means the parts touch firmly so a current can flow", vi: "sự chạm vào nhau; tiếp xúc tốt là chạm chặt để dòng điện chạy qua được" }
    },
    blocks: [
      { h: { en: "Comparing metals and non-metals", vi: "So sánh kim loại và phi kim" } },
      { key: { en: "Metals and non-metals have ==different properties==, so the properties help you tell them apart.",
               vi: "Kim loại và phi kim có ==tính chất khác nhau==, nên các tính chất giúp em phân biệt chúng." }, ideas: [0] },
      { pts: [
        { en: "Metals: most are solid at room temperature; shiny; they do not shatter.", vi: "Kim loại: phần lớn ở thể rắn ở nhiệt độ phòng; sáng bóng; không vỡ vụn." },
        { en: "Metals: conduct heat well and conduct electricity.", vi: "Kim loại: dẫn nhiệt tốt và dẫn điện." },
        { en: "Metals: malleable, ductile and sonorous.", vi: "Kim loại: dễ dát mỏng, dễ kéo sợi và kêu vang." }
      ], ideas: [0] },
      { pts: [
        { en: "Non-metals: many are gases at room temperature; dull; brittle.", vi: "Phi kim: nhiều chất ở thể khí ở nhiệt độ phòng; xỉn màu; giòn." },
        { en: "Non-metals: do not conduct heat well, and ==most do not conduct electricity==.", vi: "Phi kim: dẫn nhiệt kém, và ==phần lớn không dẫn điện==." }
      ], ideas: [0] },
      { pts: [
        { en: "Use the properties like clues: dull + brittle + no electricity → ==a non-metal==.", vi: "Dùng các tính chất như manh mối: xỉn + giòn + không dẫn điện → ==phi kim==." },
        { en: "The book shows a busy market: pots, buckets, baskets and bowls made of many materials.", vi: "Sách cho ảnh một khu chợ đông vui: nồi, xô, rổ, bát làm từ nhiều vật liệu." }
      ], ideas: [1] },
      { q: [
        { en: "In the photo of the market, find **five** objects made of metal and **five** made of non-metals.", vi: "Trong ảnh khu chợ, tìm **năm** đồ vật bằng kim loại và **năm** đồ vật bằng phi kim." },
        { en: "A material is dull and brittle and does not conduct electricity. Is it a metal or a non-metal?", vi: "Một vật liệu xỉn, giòn và không dẫn điện. Đó là kim loại hay phi kim?" },
        { en: "Mercury is a metal. What is unusual about it?", vi: "Thuỷ ngân là kim loại. Nó có điểm gì khác thường?" },
        { en: "Write down two things a metal can do better than a non-metal.", vi: "Viết ra hai việc kim loại làm tốt hơn phi kim." }
      ] },

      { h: { en: "Think like a scientist: Investigating materials", vi: "Tư duy như nhà khoa học: Khảo sát vật liệu" } },
      { key: { en: "**Examine** each material and test it, to ==**distinguish** metals from non-metals==.",
               vi: "**Quan sát kĩ (examine)** từng vật liệu và thử nó, để ==**phân biệt (distinguish)** kim loại với phi kim==." }, ideas: [2] },
      { pts: [
        { en: "Each group is given several different materials to investigate.", vi: "Mỗi nhóm được phát một số vật liệu khác nhau để khảo sát." },
        { en: "You need: the materials, electrical wires, a lamp, a cell (battery) and crocodile clips.", vi: "Cần: các vật liệu, dây điện, bóng đèn, pin và kẹp cá sấu." }
      ], ideas: [2] },
      { pts: [
        { en: "Ask questions about each material: what does it look like – shiny or dull?", vi: "Đặt câu hỏi về từng vật liệu: trông nó thế nào – sáng bóng hay xỉn?" },
        { en: "Does it ring when you hit it? Is it brittle? Can you bend it?", vi: "Gõ vào có ngân không? Có giòn không? Có uốn cong được không?" },
        { en: "Does it feel hot or cold? Does it conduct electricity?", vi: "Sờ vào thấy nóng hay lạnh? Có dẫn điện không?" }
      ], ideas: [3] },
      { fig: { svg: figCircuit, caption: { en: "Testing whether a material conducts electricity", vi: "Thử xem vật liệu có dẫn điện không" } } },
      { pts: [
        { en: "To test for electricity, clip the material between the two crocodile clips: ==if the lamp lights, it conducts==.", vi: "Để thử dẫn điện, kẹp vật liệu giữa hai kẹp cá sấu: ==đèn sáng là vật liệu dẫn điện==." },
        { en: "First touch the two clips together with nothing between them, to check that the lamp works.", vi: "Trước hết chạm hai kẹp vào nhau, chưa kẹp vật liệu, để chắc rằng bóng đèn hoạt động." },
        { en: "Make sure the clips have good **contact** with the material.", vi: "Kẹp cá sấu phải **tiếp xúc (contact)** thật tốt với vật liệu." }
      ], ideas: [4] },
      { pts: [
        { en: "Draw a table for the results of every test on every material.", vi: "Vẽ bảng ghi kết quả các phép thử của từng vật liệu." },
        { en: "Then decide whether each material is a metal or a non-metal.", vi: "Rồi quyết định mỗi vật liệu là kim loại hay phi kim." }
      ], ideas: [5] },
      { q: [
        { en: "Were any materials hard to put in the metals or the non-metals group? Explain.", vi: "Có vật liệu nào khó xếp vào nhóm kim loại hay phi kim không? Giải thích." },
        { en: "Which test do you think was the most useful for telling metals and non-metals apart?", vi: "Theo em, phép thử nào hữu ích nhất để phân biệt kim loại và phi kim?" }
      ] },

      { h: { en: "Activity 5.2.1: Researching metals and non-metals", vi: "Hoạt động 5.2.1: Tìm hiểu kim loại và phi kim" } },
      { key: { en: "When you compare, ==join the two ideas== with a comparing word – do not just write two lists.",
               vi: "Khi so sánh, hãy ==nối hai ý== bằng một từ so sánh – đừng chỉ viết hai danh sách." }, ideas: [7] },
      { pts: [
        { en: "Useful words: 'whereas', 'lighter than', 'higher melting point than', 'compared with'.", vi: "Từ hữu ích: “whereas” (trong khi), “lighter than” (nhẹ hơn), “higher melting point than” (nóng chảy ở nhiệt độ cao hơn), “compared with” (so với)." },
        { en: "Example: Metals have shiny surfaces ==whereas== non-metals have dull surfaces.", vi: "Ví dụ: Kim loại có bề mặt sáng bóng ==trong khi== phi kim có bề mặt xỉn." }
      ], ideas: [7] }
    ]
  };

  // ======================= 5.3 Metal mixtures =======================
  S["5.3"] = {
    defs: {
      "alloy": { en: "a mixture of metals (or a metal with a little of another element), made by melting them together", vi: "hỗn hợp các kim loại (hoặc kim loại với một ít nguyên tố khác), làm bằng cách nấu chảy chúng cùng nhau" },
      "bronze": { en: "an alloy of copper and tin; harder than either of them", vi: "hợp kim của đồng và thiếc; cứng hơn cả đồng lẫn thiếc" },
      "steel": { en: "an alloy of iron and carbon; much harder than pure iron", vi: "hợp kim của sắt và carbon; cứng hơn sắt nguyên chất rất nhiều" },
      "disrupt": { en: "to break up a regular pattern or order", vi: "làm rối, phá vỡ một trật tự đều đặn" }
    },
    blocks: [
      { h: { en: "Alloys", vi: "Hợp kim" } },
      { key: { en: "Mixtures of metals are **alloys**; an alloy has ==different properties from the metals in it==.",
               vi: "Hỗn hợp kim loại là **hợp kim (alloys)**; hợp kim có ==tính chất khác với các kim loại tạo nên nó==." }, ideas: [0] },
      { pts: [
        { en: "To make an alloy, different metals are mixed together and melted.", vi: "Để làm hợp kim, người ta trộn các kim loại khác nhau rồi nấu chảy." },
        { en: "The atoms of the metals ==mix but do not bond together==.", vi: "Nguyên tử của các kim loại ==trộn lẫn nhưng không liên kết với nhau==." }
      ], ideas: [0] },
      { pts: [
        { en: "**Bronze** = copper + tin. It is ==harder than copper or tin==.", vi: "**Đồng thanh (bronze)** = đồng + thiếc. Nó ==cứng hơn cả đồng và thiếc==." },
        { en: "People learnt to make bronze long ago: a bronze head from what is now Iraq is over 4000 years old.", vi: "Con người biết làm đồng thanh từ rất lâu: một đầu tượng đồng thanh ở vùng nay là Iraq đã hơn 4000 năm tuổi." },
        { en: "A bronze statue from Greece is about 2500 years old.", vi: "Một bức tượng đồng thanh ở Hy Lạp có tuổi khoảng 2500 năm." }
      ], ideas: [1] },
      { pts: [
        { en: "**Steel** is an unusual alloy: one of its elements is a non-metal. It is ==iron mixed with carbon==.", vi: "**Thép (steel)** là hợp kim đặc biệt: một nguyên tố trong nó là phi kim. Thép là ==sắt trộn với carbon==." },
        { en: "Pure iron is not hard enough to be very useful; as steel it is much harder.", vi: "Sắt nguyên chất không đủ cứng để thật hữu ích; thành thép thì cứng hơn nhiều." },
        { en: "Add chromium and nickel too, and the steel does not rust: it is used for cutlery.", vi: "Thêm cả crom và niken thì thép không gỉ: loại này dùng làm dao, thìa, dĩa." }
      ], ideas: [2] },
      { pts: [
        { en: "Alloys behave differently because of how their particles are arranged.", vi: "Hợp kim có tính chất khác là do cách sắp xếp các hạt của nó." },
        { en: "In a pure metal the atoms are all the same size, in regular rows.", vi: "Trong kim loại nguyên chất, các nguyên tử cùng kích thước, xếp thành hàng đều." },
        { en: "Hit it with a hammer and the ==layers slide over one another== – the metal is malleable.", vi: "Dùng búa đập thì ==các lớp trượt lên nhau== – kim loại dễ dát mỏng." },
        { en: "The same happens when the metal is stretched out – it is ductile.", vi: "Điều đó cũng xảy ra khi kéo dãn kim loại – kim loại dễ kéo sợi." }
      ], ideas: [3] },
      { fig: { svg: figLayers, wide: true, caption: { en: "A force makes the layers of a pure metal slide easily", vi: "Lực làm các lớp của kim loại nguyên chất trượt dễ dàng" } } },
      { pts: [
        { en: "In an alloy, an atom of a different size **disrupts** the regular pattern.", vi: "Trong hợp kim, một nguyên tử khác kích thước **phá vỡ (disrupts)** trật tự đều." },
        { en: "The layers get stuck and cannot slide easily, so the alloy is ==much harder and stronger== than the pure metal.", vi: "Các lớp bị kẹt, khó trượt, nên hợp kim ==cứng và bền hơn nhiều== so với kim loại nguyên chất." }
      ], ideas: [4] },
      { fig: { svg: figAlloy, caption: { en: "An alloy: the layers cannot slide past easily", vi: "Hợp kim: các lớp khó trượt qua nhau" } } },

      { h: { en: "Think like a scientist: Modelling a metal and an alloy", vi: "Tư duy như nhà khoa học: Mô hình kim loại và hợp kim" } },
      { key: { en: "A raft of bubbles models a metal; ==one bigger bubble models an alloy==.",
               vi: "Bè bong bóng là mô hình kim loại; ==thêm một bong bóng to là mô hình hợp kim==." }, ideas: [5] },
      { fig: { svg: figBubble, caption: { en: "A Petri dish of diluted washing-up liquid", vi: "Đĩa Petri chứa nước rửa bát pha loãng" } } },
      { pts: [
        { en: "1. Push the syringe plunger slowly and steadily to make rows of small bubbles, all the same size.", vi: "1. Ấn pít-tông xi lanh chậm và đều để tạo các hàng bong bóng nhỏ, cùng cỡ." },
        { en: "The bubbles stand for the atoms of a metal.", vi: "Bong bóng tượng trưng cho nguyên tử của một kim loại." },
        { en: "2. Fill the dish, to model how closely the atoms are packed.", vi: "2. Phủ kín đĩa để mô hình cách các nguyên tử xếp khít nhau." },
        { en: "3. Push harder and longer to put a bigger bubble in the middle (it takes practice): ==a model of an alloy==.", vi: "3. Ấn mạnh và lâu hơn để đưa một bong bóng to vào giữa (cần tập vài lần): ==mô hình hợp kim==." }
      ], ideas: [5] },
      { q: [
        { en: "Do the bubbles line up in rows?", vi: "Các bong bóng có xếp thành hàng không?" },
        { en: "What happens when a bubble bursts?", vi: "Điều gì xảy ra khi một bong bóng vỡ?" },
        { en: "How easily do the rows of bubbles slide past each other? Describe what you see.", vi: "Các hàng bong bóng trượt qua nhau dễ đến mức nào? Mô tả điều em thấy." },
        { en: "How does the big bubble disrupt the regular pattern? Describe it.", vi: "Bong bóng to làm rối trật tự đều thế nào? Hãy mô tả." },
        { en: "How good was this model of the particles in an alloy? Did it help you understand?", vi: "Mô hình này thể hiện các hạt trong hợp kim tốt đến đâu? Nó có giúp em hiểu không?" }
      ] },

      { h: { en: "Alloys in everyday life: coins", vi: "Hợp kim trong đời sống: tiền xu" } },
      { key: { en: "Coins are alloys, because ==pure metals are too soft== for all that wear.",
               vi: "Tiền xu làm bằng hợp kim, vì ==kim loại nguyên chất quá mềm== để chịu mài mòn." }, ideas: [6] },
      { pts: [
        { en: "Silver-coloured coins are not silver (too soft and far too expensive): they are alloys of copper and nickel.", vi: "Xu màu bạc không làm bằng bạc (quá mềm và quá đắt): chúng là hợp kim của đồng và niken." },
        { en: "Copper-coloured coins contain copper, zinc and tin.", vi: "Xu màu đồng chứa đồng, kẽm và thiếc." },
        { en: "Coins must be hardwearing, but malleable enough to be stamped with detailed patterns.", vi: "Xu phải chịu mài mòn tốt, nhưng đủ dễ dát mỏng để dập được hoa văn chi tiết." }
      ], ideas: [6] },

      { h: { en: "Jewellery", vi: "Trang sức" } },
      { key: { en: "Most gold jewellery is an alloy of gold and copper; ==pure gold is 24 carat==.",
               vi: "Phần lớn trang sức vàng là hợp kim vàng và đồng; ==vàng nguyên chất là vàng 24 carat==." }, ideas: [7] },
      { pts: [
        { en: "Pure gold is soft: a wedding ring of pure gold gets a lot of wear and would wear away.", vi: "Vàng nguyên chất mềm: nhẫn cưới bằng vàng nguyên chất bị cọ xát nhiều nên sẽ mòn dần." },
        { en: "24 carat: 24 parts out of 24 are gold.", vi: "24 carat: 24 phần trên 24 phần là vàng." },
        { en: "18 carat: 18 parts out of 24 are gold, and 6 parts are other metals – copper, silver or zinc.", vi: "18 carat: 18 phần trên 24 là vàng, 6 phần là kim loại khác – đồng, bạc hoặc kẽm." }
      ], ideas: [7] },
      { fig: { svg: figCarat, caption: { en: "The carat tells you how many parts out of 24 are gold", vi: "Số carat cho biết bao nhiêu phần trong 24 phần là vàng" } } },

      { h: { en: "Aeroplanes", vi: "Máy bay" } },
      { key: { en: "Planes need a metal that is ==light but very strong==: the alloy duralumin.",
               vi: "Máy bay cần kim loại ==nhẹ nhưng rất bền==: hợp kim duralumin." }, ideas: [8] },
      { pts: [
        { en: "Planes are made mainly of aluminium, but pure aluminium is not strong enough.", vi: "Máy bay làm chủ yếu từ nhôm, nhưng nhôm nguyên chất không đủ bền." },
        { en: "Great stress on the wings during flight would make them fall off.", vi: "Lực rất lớn tác dụng lên cánh khi bay sẽ làm cánh gãy rời." },
        { en: "Aluminium + magnesium + copper = duralumin, ==about five times stronger== than pure aluminium.", vi: "Nhôm + magie + đồng = duralumin, ==bền gấp khoảng năm lần== nhôm nguyên chất." }
      ], ideas: [8] },

      { h: { en: "Artificial joints", vi: "Khớp nhân tạo" } },
      { key: { en: "Worn or diseased joints can be replaced with joints made of ==plastic and titanium alloys==.",
               vi: "Khớp bị mòn hay bị bệnh có thể được thay bằng khớp làm từ ==nhựa và hợp kim titan==." }, ideas: [9] },
      { pts: [
        { en: "Our joints get a lot of wear and tear.", vi: "Các khớp của chúng ta chịu nhiều hao mòn." },
        { en: "Sometimes arthritis attacks them – a very painful disease that can leave people unable to move well.", vi: "Đôi khi khớp bị viêm khớp – một bệnh rất đau, có thể khiến người bệnh khó cử động." },
        { en: "The book shows a titanium hip joint and an X-ray of a hip replacement.", vi: "Sách có ảnh một khớp háng bằng titan và phim X-quang khớp háng đã thay." }
      ], ideas: [9] },

      { h: { en: "Modern alloys", vi: "Hợp kim hiện đại" } },
      { key: { en: "Modern alloys have very useful new properties.",
               vi: "Các hợp kim hiện đại có những tính chất mới rất hữu ích." }, ideas: [9] },
      { pts: [
        { en: "Some glasses frames are made of a ==shape memory alloy== called Nitinol.", vi: "Một số gọng kính làm bằng ==hợp kim nhớ hình== tên là Nitinol." },
        { en: "Nitinol is made of nickel and titanium.", vi: "Nitinol gồm niken và titan." }
      ], ideas: [9] },
      { q: [
        { en: "What is an alloy?", vi: "Hợp kim là gì?" },
        { en: "Which properties of aluminium make it useful for building planes?", vi: "Những tính chất nào của nhôm làm nó hữu ích để chế tạo máy bay?" },
        { en: "Why are planes made from an aluminium alloy, not pure aluminium?", vi: "Vì sao máy bay làm bằng hợp kim nhôm chứ không bằng nhôm nguyên chất?" },
        { en: "Pure gold is 24 carat gold. What does that mean?", vi: "Vàng nguyên chất là vàng 24 carat. Điều đó nghĩa là gì?" },
        { en: "Explain how 18 carat gold and 24 carat gold differ in purity.", vi: "Giải thích độ tinh khiết của vàng 18 carat và vàng 24 carat khác nhau thế nào." },
        { en: "Why are our coins not made of pure silver?", vi: "Vì sao tiền xu không làm bằng bạc nguyên chất?" },
        { en: "Copper-coloured coins: why are they not made of pure copper?", vi: "Xu màu đồng: vì sao chúng không làm bằng đồng nguyên chất?" },
        { en: "What properties must an alloy used inside the body have?", vi: "Hợp kim dùng bên trong cơ thể cần có những tính chất gì?" },
        { en: "Why are some glasses frames made of shape memory alloy?", vi: "Vì sao một số gọng kính làm bằng hợp kim nhớ hình?" }
      ] },

      { h: { en: "Brass and bronze", vi: "Đồng thau và đồng thanh" } },
      { key: { en: "An element melts at one temperature; an alloy such as brass or bronze ==melts over a range==.",
               vi: "Nguyên tố nóng chảy ở một nhiệt độ; hợp kim như đồng thau, đồng thanh ==nóng chảy trong một khoảng==." }, ideas: [10, 11] },
      { pts: [
        { en: "Brass = copper + zinc. Different amounts make different types; lead, aluminium, manganese or silicon may be added.", vi: "Đồng thau = đồng + kẽm. Lượng khác nhau tạo ra các loại khác nhau; có thể thêm chì, nhôm, mangan hoặc silicon." },
        { en: "Copper (element): reddish-brown, soft, melts at 1085 °C; very ductile and malleable; conducts heat and electricity well.", vi: "Đồng (nguyên tố): nâu đỏ, mềm, nóng chảy ở 1085 °C; rất dễ kéo sợi và dát mỏng; dẫn nhiệt, dẫn điện tốt." },
        { en: "Copper is used for electrical wiring and central heating pipes.", vi: "Đồng dùng làm dây điện và ống dẫn nước sưởi." },
        { en: "Zinc (element): silvery-grey, soft, melts at 419.5 °C; less ductile, malleable and conductive than copper.", vi: "Kẽm (nguyên tố): xám bạc, mềm, nóng chảy ở 419,5 °C; kém dẻo, kém dát mỏng và dẫn kém hơn đồng." },
        { en: "A thin layer of zinc on iron stops the iron rusting.", vi: "Một lớp kẽm mỏng phủ lên sắt giúp sắt không bị gỉ." }
      ], ideas: [10] },
      { pts: [
        { en: "Brass (mixture): golden yellow, reddish gold or silver soft alloy; melts at 900–1000 °C.", vi: "Đồng thau (hỗn hợp): hợp kim mềm màu vàng óng, vàng đỏ hoặc bạc; nóng chảy ở 900–1000 °C." },
        { en: "Brass is less ductile than copper but more malleable than zinc and copper; it conducts less well than zinc.", vi: "Đồng thau kém dẻo hơn đồng nhưng dễ dát mỏng hơn kẽm và đồng; dẫn kém hơn kẽm." },
        { en: "Brass resists corrosion: it is used for musical instruments and plumbing.", vi: "Đồng thau chống ăn mòn: dùng làm nhạc cụ và ống nước." },
        { en: "Brass has no single melting point: it ==depends on how much copper and zinc== it contains.", vi: "Đồng thau không có một nhiệt độ nóng chảy xác định: nó ==phụ thuộc lượng đồng và kẽm== trong đó." }
      ], ideas: [10] },
      { fig: { svg: figMelt, wide: true, caption: { en: "Melting points from the book's tables", vi: "Nhiệt độ nóng chảy theo các bảng của sách" } } },
      { pts: [
        { en: "Bronze is another copper alloy: copper + tin, sometimes with manganese, phosphorus, aluminium or silicon.", vi: "Đồng thanh là một hợp kim khác của đồng: đồng + thiếc, đôi khi thêm mangan, phốt pho, nhôm hoặc silicon." },
        { en: "Different amounts of copper and tin make different bronzes, ==each with its own melting point==.", vi: "Lượng đồng và thiếc khác nhau tạo ra các loại đồng thanh khác nhau, ==mỗi loại có nhiệt độ nóng chảy riêng==." },
        { en: "Tin (element): white, soft, ductile, malleable; melts at 232 °C; conducts less well than copper; hardly corrodes.", vi: "Thiếc (nguyên tố): trắng, mềm, dễ kéo sợi, dễ dát mỏng; nóng chảy ở 232 °C; dẫn điện kém hơn đồng; khó bị ăn mòn." },
        { en: "Tin coats the inside of food cans and is in many alloys.", vi: "Thiếc tráng mặt trong hộp thực phẩm và có trong nhiều hợp kim." }
      ], ideas: [11] },
      { pts: [
        { en: "Bronze (mixture): reddish-brown, not as bright as brass; melts at 860–1150 °C.", vi: "Đồng thanh (hỗn hợp): nâu đỏ, không sáng bằng đồng thau; nóng chảy ở 860–1150 °C." },
        { en: "Bronze is less ductile than copper, hard and brittle; it conducts electricity well and resists corrosion.", vi: "Đồng thanh kém dẻo hơn đồng, cứng và giòn; dẫn điện tốt và chống ăn mòn." },
        { en: "Uses: sculptures, bells and cymbals, ship parts (especially under water), electrical connectors.", vi: "Công dụng: tượng, chuông và chũm chọe, phụ kiện tàu (nhất là phần dưới nước), đầu nối điện." }
      ], ideas: [11] },
      { q: [
        { en: "Why is the melting point of bronze given as a range of temperatures?", vi: "Vì sao nhiệt độ nóng chảy của đồng thanh được ghi là một khoảng?" },
        { en: "Give one property that brass and bronze share.", vi: "Nêu một tính chất chung của đồng thau và đồng thanh." },
        { en: "Give one property that copper and zinc share.", vi: "Nêu một tính chất chung của đồng và kẽm." },
        { en: "Give one difference between the properties of copper and tin.", vi: "Nêu một điểm khác nhau về tính chất giữa đồng và thiếc." }
      ] }
    ]
  };

  // ======================= 5.4 Separating mixtures =======================
  S["5.4"] = {
    defs: {
      "condenser": { en: "a tube cooled by cold water flowing around it; it turns a gas (such as steam) back into a liquid", vi: "ống được làm lạnh bằng nước lạnh chảy quanh; nó biến chất khí (như hơi nước) trở lại thành chất lỏng" },
      "filter paper": { en: "paper with tiny holes: liquid and dissolved substances pass through, solid bits are trapped", vi: "giấy có lỗ rất nhỏ: chất lỏng và chất đã hoà tan đi qua, hạt rắn bị giữ lại" },
      "filter funnel": { en: "a cone-shaped funnel that holds the filter paper", vi: "phễu hình nón để đặt giấy lọc" },
      "conical flask": { en: "a glass flask with a wide, flat bottom and a narrow neck", vi: "bình thuỷ tinh có đáy rộng, phẳng và cổ hẹp" }
    },
    blocks: [
      { h: { en: "Making mixtures", vi: "Tạo hỗn hợp" } },
      { key: { en: "The substances in a mixture are not joined chemically, so ==differences in their properties== can separate them.",
               vi: "Các chất trong hỗn hợp không kết hợp hoá học, nên ==sự khác nhau về tính chất== giúp tách chúng ra." }, ideas: [0] },
      { pts: [
        { en: "In topic 2.7 you mixed iron filings and sulfur.", vi: "Ở bài 2.7 em đã trộn mạt sắt với lưu huỳnh." },
        { en: "A magnet separated them: ==iron is magnetic; sulfur is not==.", vi: "Nam châm đã tách chúng: ==sắt có từ tính; lưu huỳnh thì không==." }
      ], ideas: [0] },

      { h: { en: "Separating mixtures: copper sulfate and water", vi: "Tách hỗn hợp: đồng sulfate và nước" } },
      { key: { en: "Let the water ==evaporate== and the copper sulfate is left behind.",
               vi: "Để nước ==bay hơi==, đồng sulfate sẽ ở lại." }, ideas: [1] },
      { pts: [
        { en: "An evaporating dish holds a mixture of water and copper sulfate.", vi: "Bát bay hơi chứa hỗn hợp nước và đồng sulfate." },
        { en: "In a warm room the water evaporates, leaving the copper sulfate in the dish.", vi: "Ở phòng ấm, nước bay hơi, để lại đồng sulfate trong bát." }
      ], ideas: [1] },
      { fig: { svg: figEvap, photo: {"src": "img/s7/p5-cuso4.webp", "w": 900, "h": 666, "by": "Crystal Titan", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Copper_Sulfate_Crystals.jpg", "labels": [{"en": "copper sulfate is left", "vi": "đồng sulfate ở lại", "at": [45, 45], "to": [50, 12]}, {"en": "blue crystals", "vi": "tinh thể xanh lam", "at": [70, 72], "to": [72, 88]}]}, caption: { en: "The water evaporates; the copper sulfate stays in the dish", vi: "Nước bay hơi; đồng sulfate ở lại trong bát" } } },

      { h: { en: "Food dye and water", vi: "Phẩm màu và nước" } },
      { key: { en: "A **condenser** separates water from food dye because they have ==different boiling points==.",
               vi: "**Ống sinh hàn (condenser)** tách nước khỏi phẩm màu vì chúng có ==nhiệt độ sôi khác nhau==." }, ideas: [2, 4] },
      { pts: [
        { en: "A condenser is apparatus used to separate a mixture of two liquids.", vi: "Ống sinh hàn là dụng cụ dùng để tách hỗn hợp hai chất lỏng." },
        { en: "Heat the mixture: it boils, and the water turns into a gas (the thermometer reads 100 °C).", vi: "Đun hỗn hợp: nó sôi, nước chuyển thành chất khí (nhiệt kế chỉ 100 °C)." },
        { en: "Water in the gas state, made by boiling, is called steam. It travels along the tube into the condenser.", vi: "Nước ở thể khí tạo ra khi đun sôi gọi là hơi nước. Hơi nước đi theo ống vào ống sinh hàn." }
      ], ideas: [2] },
      { fig: { svg: figCondenser, wide: true, caption: { en: "Separating water from a mixture of food dye and water", vi: "Tách nước ra khỏi hỗn hợp phẩm màu và nước" } } },
      { pts: [
        { en: "Cold water flows around the outside of the condenser – in at the lower end, out at the upper end.", vi: "Nước lạnh chảy quanh bên ngoài ống sinh hàn – vào ở đầu dưới, ra ở đầu trên." },
        { en: "It cools the steam, which ==condenses back into liquid water==.", vi: "Nó làm hơi nước nguội đi và ==ngưng tụ trở lại thành nước lỏng==." },
        { en: "The pure water collects in the beaker; the food dye stays in the heated flask.", vi: "Nước tinh khiết được hứng trong cốc; phẩm màu ở lại trong bình đun." }
      ], ideas: [3] },
      { pts: [
        { en: "This works because water and food dye have different properties: different boiling points.", vi: "Cách này dùng được vì nước và phẩm màu có tính chất khác nhau: nhiệt độ sôi khác nhau." }
      ], ideas: [4] },
      { q: [
        { en: "Explain how the water in the flask turns into a gas.", vi: "Giải thích nước trong bình chuyển thành khí như thế nào." },
        { en: "Explain how the steam turns back into a liquid in the condenser.", vi: "Giải thích hơi nước trở lại thành chất lỏng trong ống sinh hàn như thế nào." },
        { en: "Which different properties of water and food dye are used to separate them?", vi: "Những tính chất khác nhau nào của nước và phẩm màu được dùng để tách chúng?" }
      ] },

      { h: { en: "Think like a scientist: Separating sandy, salty water", vi: "Tư duy như nhà khoa học: Tách nước có cát và muối" } },
      { key: { en: "==Filter== to keep the sand, then ==evaporate== the clear liquid to get the salt.",
               vi: "==Lọc== để giữ lại cát, rồi ==làm bay hơi== chất lỏng trong để thu muối." }, ideas: [5] },
      { pts: [
        { en: "You need: a beaker of sandy, salty water, a **filter funnel**, filter paper and a **conical flask**.", vi: "Cần: cốc nước có cát và muối, **phễu lọc (filter funnel)**, giấy lọc và **bình tam giác (conical flask)**." },
        { en: "Also: an evaporating dish, a tripod, a clay pipe triangle, a Bunsen burner, tongs and safety glasses.", vi: "Thêm: bát bay hơi, kiềng ba chân, tam giác sứ, đèn Bunsen, kẹp và kính bảo hộ." }
      ], ideas: [5] },
      { fig: { svg: figFilter, photo: {"src": "img/s7/p5-filter.webp", "w": 540, "h": 806, "by": "Suman6395", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Gravity_Filtration.jpg", "labels": [{"en": "filter paper", "vi": "giấy lọc", "at": [38, 42], "to": [22, 20]}, {"en": "filter funnel", "vi": "phễu lọc", "at": [38, 47], "to": [72, 45]}, {"en": "conical flask", "vi": "bình tam giác", "at": [28, 72], "to": [72, 66]}, {"en": "clear liquid", "vi": "chất lỏng trong", "at": [40, 84], "to": [65, 91]}]}, caption: { en: "Filtering: the sand stays on the filter paper", vi: "Lọc: cát ở lại trên giấy lọc" } } },
      { pts: [
        { en: "1. Fold a **filter paper**, put it in the filter funnel and stand the funnel in the conical flask.", vi: "1. Gấp **giấy lọc (filter paper)**, đặt vào phễu lọc rồi đặt phễu lên bình tam giác." },
        { en: "2. Pour the mixture in slowly, so none runs down the outside of the paper.", vi: "2. Rót hỗn hợp vào thật từ từ để không chảy xuống phía ngoài giấy." },
        { en: "Do not touch the wet filter paper – ==it tears easily==.", vi: "Đừng động vào giấy lọc ướt – ==nó rất dễ rách==." },
        { en: "3. When all of it has been filtered, leave the filter paper (with the sand) somewhere warm to dry.", vi: "3. Lọc hết xong, để giấy lọc (có cát) ở chỗ ấm cho khô." }
      ], ideas: [6] },
      { fig: { svg: figHeat, photo: {"src": "img/s7/p5-tripod.webp", "w": 525, "h": 868, "by": "NagayaS", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Laboratory_tripod_with_other_lab_equipments.jpg", "labels": [{"en": "beaker", "vi": "cốc", "at": [45, 15], "to": [20, 12]}, {"en": "gauze", "vi": "lưới", "at": [87, 37], "to": [80, 50]}, {"en": "tripod", "vi": "kiềng ba chân", "at": [30, 62], "to": [20, 50]}, {"en": "Bunsen burner", "vi": "đèn Bunsen", "at": [55, 73], "to": [40, 91]}]}, caption: { en: "Evaporating the clear liquid", vi: "Làm bay hơi chất lỏng trong" } } },
      { pts: [
        { en: "4. Pour the clear liquid from the flask into an evaporating basin. Wear safety glasses.", vi: "4. Đổ chất lỏng trong từ bình vào bát bay hơi. Đeo kính bảo hộ." },
        { en: "Heat it gently; ==when the liquid starts to spit, take it off the heat==.", vi: "Đun nhẹ; ==khi chất lỏng bắt đầu bắn thì lấy ra khỏi nguồn nhiệt==." },
        { en: "5. Leave the liquid somewhere warm to finish evaporating.", vi: "5. Để chất lỏng ở chỗ ấm cho bay hơi hết." }
      ], ideas: [7] },
      { q: [
        { en: "Suggest why the sand stays in the filter paper.", vi: "Thử giải thích vì sao cát ở lại trên giấy lọc." },
        { en: "Some students stirred the mixture in the filter paper with a pencil to speed it up. Why is this not a good idea?", vi: "Một nhóm học sinh dùng bút chì khuấy hỗn hợp trong giấy lọc cho nhanh. Vì sao làm vậy không tốt?" },
        { en: "What safety precautions should you take when heating the salty water?", vi: "Cần biện pháp an toàn nào khi đun nước muối?" },
        { en: "How could you get the water back from your mixture?", vi: "Làm thế nào để thu lại nước từ hỗn hợp?" },
        { en: "The salt left in the basin is a little dirty. How could you get cleaner salt?", vi: "Muối còn lại trong bát hơi bẩn. Làm thế nào để có muối sạch hơn?" },
        { en: "How carefully did you work, and how well did you think about safety? What would you improve next time?", vi: "Em đã làm cẩn thận đến đâu, nghĩ về an toàn tốt chưa? Lần sau em sẽ cải thiện điều gì?" }
      ] },

      { h: { en: "Think like a scientist: Separating two solids", vi: "Tư duy như nhà khoa học: Tách hai chất rắn" } },
      { key: { en: "Plan your own way to separate black carbon powder from table salt, ==using their properties==.",
               vi: "Tự lập kế hoạch tách bột carbon đen khỏi muối ăn, ==dựa vào tính chất của chúng==." }, ideas: [8] },
      { pts: [
        { en: "Mixing powdered black carbon with table salt gives a mixture of two solids.", vi: "Trộn bột carbon đen với muối ăn được một hỗn hợp hai chất rắn." },
        { en: "Think: which properties of carbon powder and salt could help?", vi: "Suy nghĩ: tính chất nào của bột carbon và muối có thể giúp tách?" },
        { en: "Make a plan, think about safety and list the equipment. Discuss it in your group, then with the class.", vi: "Lập kế hoạch, nghĩ về an toàn và liệt kê dụng cụ. Thảo luận trong nhóm, rồi với cả lớp." },
        { en: "Carry out the plan ==only after it has been checked for safety==.", vi: "Chỉ thực hiện kế hoạch ==sau khi đã được kiểm tra an toàn==." }
      ], ideas: [8] },
      { q: [
        { en: "Which properties of the two solids did you use to separate them?", vi: "Em đã dùng những tính chất nào của hai chất rắn để tách chúng?" },
        { en: "Write your final list of equipment.", vi: "Viết danh sách dụng cụ cuối cùng." },
        { en: "Outline your final plan and explain how each step separates the solids. Diagrams can help.", vi: "Tóm tắt kế hoạch cuối cùng và giải thích mỗi bước giúp tách hai chất thế nào. Có thể vẽ sơ đồ." },
        { en: "What safety precautions should you take?", vi: "Em cần những biện pháp an toàn nào?" },
        { en: "How well did you separate the two solids? How could you improve your results?", vi: "Em tách hai chất rắn tốt đến đâu? Làm sao cải thiện kết quả?" }
      ] }
    ]
  };

  // ======================= 5.5 Acids and alkalis =======================
  S["5.5"] = {
    skip: [9],                 // Activity 5.5.1: make a card game of the hazard symbols and peer-assess it (class activity)
    defs: {
      "acid": { en: "a substance with a sour taste in food; strong acids are corrosive; acids are the chemical opposite of alkalis", vi: "chất có vị chua trong thực phẩm; acid mạnh có tính ăn mòn; acid là chất đối nghịch hoá học của kiềm" },
      "corrosive": { en: "able to destroy living tissue, such as skin, and cause burns", vi: "có thể phá huỷ mô sống, như da, và gây bỏng" },
      "harmful": { en: "able to hurt you or damage your health", vi: "có thể làm em bị thương hoặc hại sức khoẻ" },
      "irritate": { en: "to make skin or eyes sore, red or itchy", vi: "làm da hoặc mắt đau rát, đỏ hay ngứa" },
      "alkalis": { en: "substances that are the chemical opposite of acids; many cleaning products contain them", vi: "những chất đối nghịch hoá học với acid; nhiều chất tẩy rửa có chứa chúng" },
      "flammable": { en: "catching fire easily", vi: "dễ bắt lửa" },
      "oxidising": { en: "giving off a lot of heat when it touches other substances", vi: "toả ra rất nhiều nhiệt khi tiếp xúc với chất khác" },
      "toxic": { en: "poisonous: able to poison you", vi: "độc: có thể làm em bị ngộ độc" }
    },
    blocks: [
      { h: { en: "Acids are everywhere", vi: "Acid có ở khắp nơi" } },
      { key: { en: "Many things contain **acid**; acid in food gives it a ==sour, sharp, tangy taste==.",
               vi: "Nhiều thứ chứa **acid (acid)**; acid trong thực phẩm cho ==vị chua, gắt==." }, ideas: [0] },
      { pts: [
        { en: "Lemons and limes taste sour: they contain citric acid, a weak acid.", vi: "Chanh vàng và chanh xanh có vị chua: chúng chứa citric acid, một acid yếu." },
        { en: "Foods made with fruit often contain acids – vinegar, orange juice, tomato ketchup, cola…", vi: "Thực phẩm có trái cây thường chứa acid – giấm, nước cam, sốt cà chua, nước cola…" },
        { en: "Common laboratory acids: hydrochloric acid, sulfuric acid and nitric acid.", vi: "Acid thường gặp trong phòng thí nghiệm: hydrochloric acid, sulfuric acid và nitric acid." }
      ], ideas: [0] },

      { h: { en: "Some acids are dangerous", vi: "Một số acid nguy hiểm" } },
      { key: { en: "Strong acids are **corrosive**; ==water dilutes an acid== and makes it less dangerous.",
               vi: "Acid mạnh có tính **ăn mòn (corrosive)**; ==nước pha loãng acid== và làm nó bớt nguy hiểm." }, ideas: [1, 2] },
      { pts: [
        { en: "Bottles of strong acid carry a hazard warning label.", vi: "Chai acid mạnh có nhãn cảnh báo nguy hiểm." },
        { en: "Strong acid on your skin dissolves the skin: you get a ==chemical burn==.", vi: "Acid mạnh dính vào da sẽ hoà tan da: em bị ==bỏng hoá chất==." },
        { en: "Always protect your eyes when you use acids.", vi: "Luôn bảo vệ mắt khi dùng acid." }
      ], ideas: [1] },
      { pts: [
        { en: "Dilute acids are still **harmful**: they can **irritate** your skin and eyes, and their bottles have warning labels too.", vi: "Acid loãng vẫn **có hại (harmful)**: chúng có thể **gây kích ứng (irritate)** da và mắt, chai cũng có nhãn cảnh báo." },
        { en: "Spilt acid? ==Wash the area with lots of water== – the water dilutes the acid.", vi: "Làm đổ acid? ==Rửa chỗ đó bằng thật nhiều nước== – nước pha loãng acid." }
      ], ideas: [2] },
      { q: [
        { en: "Name a food that contains acid.", vi: "Kể tên một thực phẩm chứa acid." },
        { en: "Describe the taste of lemons and limes.", vi: "Tả vị của chanh vàng và chanh xanh." },
        { en: "What does 'corrosive' mean?", vi: "“Corrosive” (ăn mòn) nghĩa là gì?" },
        { en: "What should you do if you spill acid?", vi: "Em nên làm gì nếu làm đổ acid?" }
      ] },

      { h: { en: "Alkalis are everywhere", vi: "Kiềm có ở khắp nơi" } },
      { key: { en: "Many cleaning products contain **alkalis**; acids and alkalis are ==chemical opposites==.",
               vi: "Nhiều chất tẩy rửa chứa **kiềm (alkalis)**; acid và kiềm là ==hai chất đối nghịch về hoá học==." }, ideas: [3, 5] },
      { pts: [
        { en: "Sodium hydroxide is a compound of sodium, hydrogen and oxygen. It is a strong alkali.", vi: "Sodium hydroxide là hợp chất của natri, hydro và oxygen. Nó là một kiềm mạnh." },
        { en: "Products with alkalis: bicarbonate of soda, washing soda, toothpaste, soap, bleach, cleaners.", vi: "Sản phẩm chứa kiềm: baking soda, soda giặt, kem đánh răng, xà phòng, nước tẩy, chất tẩy rửa." },
        { en: "Common laboratory alkalis: sodium hydroxide, potassium hydroxide and calcium hydroxide.", vi: "Kiềm thường gặp trong phòng thí nghiệm: sodium hydroxide, potassium hydroxide và calcium hydroxide." }
      ], ideas: [3] },
      { pts: [
        { en: "Strong alkalis are dangerous and corrosive.", vi: "Kiềm mạnh nguy hiểm và có tính ăn mòn." },
        { en: "Strong alkali on your skin dissolves it: the skin ==feels soapy== and you get a chemical burn.", vi: "Kiềm mạnh dính vào da sẽ hoà tan da: da ==có cảm giác trơn như xà phòng== và em bị bỏng hoá chất." },
        { en: "Alkalis are harmful in your eyes – always wear eye protection.", vi: "Kiềm vào mắt rất có hại – luôn đeo kính bảo vệ mắt." },
        { en: "Diluting an alkali with water makes it less dangerous.", vi: "Pha loãng kiềm bằng nước làm nó bớt nguy hiểm." }
      ], ideas: [4] },
      { pts: [
        { en: "Mixed together, acids and alkalis ==cancel each other out==.", vi: "Trộn vào nhau, acid và kiềm ==triệt tiêu nhau==." },
        { en: "How acidic or alkaline a substance is, is one of its chemical properties.", vi: "Một chất có tính acid hay tính kiềm là một tính chất hoá học của chất đó." }
      ], ideas: [5] },

      { h: { en: "Working safely with acids and alkalis", vi: "Làm việc an toàn với acid và kiềm" } },
      { key: { en: "Four habits keep you safe whenever you handle chemicals.",
               vi: "Bốn thói quen giữ an toàn cho em mỗi khi dùng hoá chất." }, ideas: [6] },
      { pts: [
        { en: "==Stand up to work==, so a spill does not land on you.", vi: "==Đứng khi làm việc==, để hoá chất đổ không rơi vào người." },
        { en: "Wear safety glasses, so nothing gets into your eyes.", vi: "Đeo kính bảo hộ để không có gì bắn vào mắt." },
        { en: "Put the bottle top upside down on the bench: no acid on the bench, no dirt in the acid.", vi: "Đặt nắp chai úp ngược trên bàn: acid không dính ra bàn, bụi bẩn không lọt vào acid." },
        { en: "Put the top back as soon as you finish: no spills, and no mixing up tops between bottles.", vi: "Đậy nắp ngay khi dùng xong: tránh đổ, và không đậy nhầm nắp sang chai khác." }
      ], ideas: [6] },

      { h: { en: "Hazard warning labels", vi: "Nhãn cảnh báo nguy hiểm" } },
      { key: { en: "Hazardous chemicals carry ==hazard symbols==, so you know to handle them with care.",
               vi: "Hoá chất nguy hiểm có ==kí hiệu cảnh báo==, để em biết phải dùng thật cẩn thận." }, ideas: [7, 8] },
      { fig: { svg: figHazards1, wide: true, caption: { en: "Explosive, flammable, oxidising, corrosive", vi: "Dễ nổ, dễ cháy, oxi hoá, ăn mòn" } } },
      { pts: [
        { en: "Explosive: can explode if it meets a flame or heat.", vi: "Dễ nổ: có thể nổ khi gặp lửa hoặc nhiệt." },
        { en: "**Flammable**: catches fire easily.", vi: "**Dễ cháy (flammable)**: dễ bắt lửa." },
        { en: "**Oxidising**: gives off a large amount of heat when it touches other substances.", vi: "**Oxi hoá (oxidising)**: toả ra rất nhiều nhiệt khi tiếp xúc với chất khác." },
        { en: "Corrosive: can destroy living tissue and cause burns.", vi: "Ăn mòn: có thể phá huỷ mô sống và gây bỏng." }
      ], ideas: [7] },
      { fig: { svg: figHazards2, wide: true, caption: { en: "Toxic, hazardous to the environment, health hazard, serious health hazard", vi: "Độc, nguy hại cho môi trường, nguy hại sức khoẻ, nguy hại nghiêm trọng cho sức khoẻ" } } },
      { pts: [
        { en: "**Toxic**: can poison you.", vi: "**Độc (toxic)**: có thể làm em bị ngộ độc." },
        { en: "Hazardous to the environment: can kill or damage living things around us.", vi: "Nguy hại cho môi trường: có thể giết hoặc làm hại sinh vật xung quanh." },
        { en: "Health hazard: can cause harm such as irritating skin and eyes. Serious health hazard: can seriously harm your health.", vi: "Nguy hại sức khoẻ: gây hại như kích ứng da, mắt. Nguy hại nghiêm trọng: gây hại nặng cho sức khoẻ." },
        { en: "In the lab, ==read the hazard symbols== and listen to advice on using each chemical safely.", vi: "Trong phòng thí nghiệm, ==đọc các kí hiệu cảnh báo== và nghe hướng dẫn dùng mỗi hoá chất an toàn." }
      ], ideas: [8] }
    ]
  };

  // ======================= 5.6 Indicators and the pH scale =======================
  S["5.6"] = {
    skip: [9],                 // Activity 5.6.1: make and decorate your own pH colour chart (class activity)
    defs: {
      "indicator": { en: "a substance that turns one colour in an acid and a different colour in an alkali", vi: "chất đổi sang một màu trong acid và một màu khác trong kiềm" },
      "litmus": { en: "a common indicator dye: red in acids, blue in alkalis, purple in neutral substances", vi: "thuốc nhuộm chỉ thị phổ biến: đỏ trong acid, xanh lam trong kiềm, tím trong chất trung tính" },
      "neutral": { en: "neither an acid nor an alkali; pH 7 – water is neutral", vi: "không phải acid cũng không phải kiềm; pH 7 – nước là chất trung tính" },
      "universal indicator": { en: "a mixture of indicators that changes to many colours and shows how acidic or alkaline something is", vi: "hỗn hợp nhiều chất chỉ thị, đổi được nhiều màu, cho biết một chất acid hay kiềm đến mức nào" },
      "pH scale": { en: "the scale from 0 to 14 that measures the strength of acids and alkalis; 7 is neutral", vi: "thang từ 0 đến 14 đo độ mạnh của acid và kiềm; 7 là trung tính" }
    },
    blocks: [
      { h: { en: "Which is which?", vi: "Cốc nào chứa gì?" } },
      { key: { en: "Water, acid and alkali can look the same; a few drops of an **indicator** ==tell them apart==.",
               vi: "Nước, acid và kiềm có thể trông giống nhau; vài giọt **chất chỉ thị (indicator)** ==giúp phân biệt chúng==." }, ideas: [0] },
      { pts: [
        { en: "Three beakers look exactly alike: one holds water, one acid and one alkali.", vi: "Ba cốc trông giống hệt nhau: một cốc nước, một cốc acid, một cốc kiềm." },
        { en: "An indicator turns one colour in an acid and ==a different colour in an alkali==.", vi: "Chất chỉ thị đổi sang một màu trong acid và ==một màu khác trong kiềm==." }
      ], ideas: [0] },
      { fig: { svg: figCabbage, photo: {"src": "img/s7/p5-cabbage.webp", "w": 1000, "h": 931, "by": "Alessandro e Damiano", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Extract_of_red_cabbage_in_the_beacker_(pH_indicator).jpg", "labels": [{"en": "red cabbage juice", "vi": "nước bắp cải tím", "at": [14, 80], "to": [22, 92]}, {"en": "acid → red", "vi": "acid → đỏ", "at": [40, 50], "to": [36, 80]}, {"en": "neutral → purple", "vi": "trung tính → tím", "at": [61, 52], "to": [60, 91]}, {"en": "alkali → yellow", "vi": "kiềm → vàng", "at": [94, 52], "to": [80, 80]}]}, caption: { en: "Red cabbage juice shows which beaker holds which liquid", vi: "Nước bắp cải tím cho biết cốc nào chứa chất gì" } } },
      { pts: [
        { en: "Red cabbage juice is an indicator: ==red in acids, blue in water, yellow in alkalis==.", vi: "Nước bắp cải tím là chất chỉ thị: ==đỏ trong acid, xanh lam trong nước, vàng trong kiềm==." },
        { en: "Hydrochloric acid turns red, water stays blue and sodium hydroxide turns yellow.", vi: "Hydrochloric acid hoá đỏ, nước vẫn xanh lam, sodium hydroxide hoá vàng." },
        { en: "Indicators can be made from brightly coloured berries, flowers and other plant parts: red cabbage, blackcurrant, beetroot.", vi: "Có thể làm chất chỉ thị từ quả mọng, hoa và các bộ phận có màu sặc sỡ của cây: bắp cải tím, lý chua đen, củ dền." }
      ], ideas: [1] },
      { q: [
        { en: "How does an indicator show whether a substance is an acid or an alkali?", vi: "Chất chỉ thị cho biết một chất là acid hay kiềm bằng cách nào?" },
        { en: "What colour change do you see when red cabbage juice is added to lemon juice?", vi: "Nhỏ nước bắp cải tím vào nước chanh thì màu đổi thế nào?" }
      ] },

      { h: { en: "Litmus", vi: "Quỳ" } },
      { key: { en: "**Litmus** is ==red in acids, blue in alkalis and purple in a **neutral** substance==.",
               vi: "**Quỳ (litmus)** ==đỏ trong acid, xanh lam trong kiềm và tím trong chất **trung tính (neutral)**==." }, ideas: [2] },
      { pts: [
        { en: "Litmus is a very common indicator. It is a dye.", vi: "Quỳ là chất chỉ thị rất phổ biến. Nó là một thuốc nhuộm." },
        { en: "We usually use litmus paper: absorbent paper soaked in litmus solution.", vi: "Ta thường dùng giấy quỳ: giấy thấm được ngâm trong dung dịch quỳ." },
        { en: "A neutral substance is neither an acid nor an alkali. Litmus is purple in water, so ==water is neutral==.", vi: "Chất trung tính không phải acid cũng không phải kiềm. Quỳ có màu tím trong nước, nên ==nước là chất trung tính==." }
      ], ideas: [2] },
      { fig: { svg: figLitmus, photo: {"src": "img/s7/p5-litmus.webp", "w": 900, "h": 873, "by": "Meganbeckett27", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Blue_and_red_litmus_paper.JPG", "labels": [{"en": "blue litmus paper", "vi": "giấy quỳ xanh", "at": [52, 40], "to": [28, 50]}, {"en": "red litmus paper", "vi": "giấy quỳ đỏ", "at": [60, 80], "to": [40, 92]}]}, caption: { en: "The three colours of litmus", vi: "Ba màu của quỳ" } } },
      { pts: [
        { en: "Hydrochloric acid: red – acid. Lemon juice: red – acid.", vi: "Hydrochloric acid: đỏ – acid. Nước chanh: đỏ – acid." },
        { en: "Sodium hydroxide: blue – alkali. Calcium hydroxide: blue – alkali.", vi: "Sodium hydroxide: xanh lam – kiềm. Calcium hydroxide: xanh lam – kiềm." },
        { en: "Water: purple – neutral.", vi: "Nước: tím – trung tính." }
      ], ideas: [3] },
      { q: [
        { en: "What happens to litmus when it is added to sodium hydroxide?", vi: "Quỳ thay đổi thế nào khi cho vào sodium hydroxide?" },
        { en: "What colour does litmus turn in an acid?", vi: "Quỳ đổi sang màu gì trong acid?" },
        { en: "Is water an acid, an alkali or neutral? Give your reason.", vi: "Nước là acid, kiềm hay trung tính? Nêu lí do." }
      ] },

      { h: { en: "Think like a scientist: Making and using your own indicator solution", vi: "Tư duy như nhà khoa học: Tự làm và dùng dung dịch chỉ thị" } },
      { key: { en: "Crush coloured plant material with a little ethanol to make ==your own indicator==.",
               vi: "Nghiền nguyên liệu thực vật có màu với một ít ethanol để làm ==chất chỉ thị của riêng em==." }, ideas: [4] },
      { pts: [
        { en: "You need: red cabbage or beetroot, a knife and cutting board, a pestle and mortar, two dropper pipettes.", vi: "Cần: bắp cải tím hoặc củ dền, dao và thớt, chày cối, hai ống nhỏ giọt." },
        { en: "Also: test tubes and a rack, safety glasses, some laboratory chemicals and ethanol.", vi: "Thêm: ống nghiệm và giá, kính bảo hộ, một số hoá chất phòng thí nghiệm và ethanol." },
        { en: "Safety: work carefully and read every hazard label – ==ethanol is flammable==.", vi: "An toàn: làm cẩn thận và đọc mọi nhãn cảnh báo – ==ethanol dễ cháy==." }
      ], ideas: [4] },
      { fig: { svg: figMortar, photo: {"src": "img/s7/p5-mortar.webp", "w": 900, "h": 600, "by": "Nadina Wiórkiewicz (Nadine90)", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Mortar_and_pestle-laboratory.jpg", "labels": [{"en": "pestle", "vi": "chày", "at": [61, 30], "to": [40, 14]}, {"en": "mortar", "vi": "cối", "at": [30, 75], "to": [18, 90]}]}, caption: { en: "Crush, add ethanol, crush again, then move the liquid to a test tube", vi: "Nghiền, thêm ethanol, nghiền tiếp, rồi chuyển chất lỏng sang ống nghiệm" } } },
      { pts: [
        { en: "1–2. Cut up the plant material; crush some of it in the mortar with the pestle.", vi: "1–2. Cắt nhỏ nguyên liệu; cho một ít vào cối và nghiền bằng chày." },
        { en: "3–4. Add a little ethanol with a pipette and crush again ==until the colour comes out==.", vi: "3–4. Dùng ống nhỏ giọt thêm ít ethanol và nghiền tiếp ==cho đến khi màu tiết ra==." },
        { en: "5. With a different pipette, move some of the liquid into a test tube.", vi: "5. Dùng một ống nhỏ giọt khác chuyển một ít chất lỏng sang ống nghiệm." },
        { en: "6–7. Test everyday liquids and lab chemicals with it; record the chemicals and colours in a table.", vi: "6–7. Dùng nó thử các chất lỏng hằng ngày và hoá chất; ghi tên chất và màu vào bảng." }
      ], ideas: [5] },
      { q: [
        { en: "Does your indicator turn the same colours as litmus? Does it clearly show which liquid is an acid and which an alkali?", vi: "Chất chỉ thị của em có đổi màu giống quỳ không? Nó có cho thấy rõ chất nào là acid, chất nào là kiềm không?" }
      ] },

      { h: { en: "Other indicators", vi: "Các chất chỉ thị khác" } },
      { key: { en: "**Universal indicator** shows ==how acidic or alkaline== a substance is, on the **pH scale**.",
               vi: "**Chất chỉ thị vạn năng (universal indicator)** cho biết một chất ==acid hay kiềm đến mức nào==, trên **thang pH (pH scale)**." }, ideas: [6, 7] },
      { pts: [
        { en: "Litmus and other simple indicators only show IF a substance is an acid or an alkali.", vi: "Quỳ và các chất chỉ thị đơn giản khác chỉ cho biết một chất CÓ PHẢI acid hay kiềm." },
        { en: "Universal indicator is a mixture of indicators, so it can turn many different colours.", vi: "Chất chỉ thị vạn năng là hỗn hợp nhiều chất chỉ thị, nên đổi được nhiều màu khác nhau." },
        { en: "Strongly acid: red. Weakly acid: yellow. Neutral: green. Weakly alkaline: blue. Strongly alkaline: purple.", vi: "Acid mạnh: đỏ. Acid yếu: vàng. Trung tính: xanh lục. Kiềm yếu: xanh lam. Kiềm mạnh: tím." },
        { en: "Paper strips soaked in universal indicator and dried can be dipped into liquids to test them.", vi: "Các dải giấy ngâm chỉ thị vạn năng rồi phơi khô có thể nhúng vào chất lỏng để thử." },
        { en: "How acidic or alkaline a substance is, is one of its chemical properties.", vi: "Độ acid hay độ kiềm của một chất là một tính chất hoá học của nó." }
      ], ideas: [6] },
      { pts: [
        { en: "The strength of acids and alkalis is measured on the pH scale, ==from 0 to 14==.", vi: "Độ mạnh của acid và kiềm được đo trên thang pH, ==từ 0 đến 14==." },
        { en: "Universal indicator changes colour to show the pH. The pH is a chemical property of the substance.", vi: "Chất chỉ thị vạn năng đổi màu để cho biết pH. pH là một tính chất hoá học của chất." },
        { en: "pH 7 is neutral. ==The lower the pH, the more acidic; the higher, the more alkaline.==", vi: "pH 7 là trung tính. ==pH càng nhỏ càng acid; càng lớn càng kiềm.==" },
        { en: "Examples: strongly acidic pH 1, weakly acidic pH 4, neutral pH 7, weakly alkaline pH 10, strongly alkaline pH 13.", vi: "Ví dụ: acid mạnh pH 1, acid yếu pH 4, trung tính pH 7, kiềm yếu pH 10, kiềm mạnh pH 13." }
      ], ideas: [7] },
      { fig: { svg: figPH, wide: true, caption: { en: "A colour chart for universal indicator: the pH scale", vi: "Bảng màu chất chỉ thị vạn năng: thang pH" } } },
      { q: [
        { en: "What does the pH scale measure?", vi: "Thang pH đo gì?" },
        { en: "What is the pH of a neutral solution?", vi: "Dung dịch trung tính có pH bằng bao nhiêu?" },
        { en: "A liquid has a pH of 1. What type of liquid is it?", vi: "Một chất lỏng có pH 1. Đó là loại chất lỏng gì?" },
        { en: "What range of pH do strong alkalis have?", vi: "Kiềm mạnh có pH trong khoảng nào?" },
        { en: "What colour is universal indicator in a liquid of pH 9?", vi: "Chất chỉ thị vạn năng có màu gì trong chất lỏng pH 9?" },
        { en: "Which colours does universal indicator turn in acids?", vi: "Chất chỉ thị vạn năng đổi sang những màu nào trong acid?" }
      ] },

      { h: { en: "Think like a scientist: Investigating the pH of different substances", vi: "Tư duy như nhà khoa học: Đo pH của các chất" } },
      { key: { en: "Test liquids with universal indicator to find their ==pH and type==.",
               vi: "Thử các chất lỏng bằng chỉ thị vạn năng để tìm ==pH và loại chất==." }, ideas: [8] },
      { pts: [
        { en: "You need: universal indicator papers, a range of liquids, test tubes and a rack, safety glasses.", vi: "Cần: giấy chỉ thị vạn năng, một số chất lỏng, ống nghiệm và giá, kính bảo hộ." },
        { en: "Safety: read the hazard labels, do not spill on your skin, and ==know what to do if you spill==.", vi: "An toàn: đọc nhãn cảnh báo, không làm đổ lên da, và ==biết phải làm gì nếu làm đổ==." },
        { en: "1. Put on safety glasses. 2. Pour a little liquid into a clean test tube. 3. Test it with universal indicator.", vi: "1. Đeo kính bảo hộ. 2. Rót một ít chất lỏng vào ống nghiệm sạch. 3. Thử bằng chỉ thị vạn năng." },
        { en: "4. Record the colour and the pH. 5. Record the type: strongly or weakly acidic, neutral, weakly or strongly alkaline.", vi: "4. Ghi màu và pH. 5. Ghi loại: acid mạnh hay yếu, trung tính, kiềm yếu hay mạnh." },
        { en: "Sample results: lemon juice pH 2, strongly acidic; salt water green; soap solution pH 9, weakly alkaline; soda water yellow, pH 4.", vi: "Kết quả mẫu: nước chanh pH 2, acid mạnh; nước muối xanh lục; nước xà phòng pH 9, kiềm yếu; nước soda vàng, pH 4." }
      ], ideas: [8] },
      { q: [
        { en: "Fill in the gaps in the sample table: which colour, pH or type is missing for each liquid?", vi: "Điền chỗ trống trong bảng mẫu: mỗi chất lỏng còn thiếu màu, pH hay loại gì?" },
        { en: "How well could you decide the pH? Were the colours easy to match to the numbers? Which safety rules did you follow?", vi: "Em xác định pH tốt đến đâu? Màu có dễ khớp với số không? Em đã tuân theo những quy tắc an toàn nào?" }
      ] }
    ]
  };

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s7", unit: 5, sections: S });

  // 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
  S["5.1"].extend = [
    { src: 0, icon: "🗺️", tag: { en: "Chemistry", vi: "Hoá học" },
      q: { en: "Where are metals and non-metals in the Periodic Table?", vi: "Kim loại và phi kim nằm ở đâu trong bảng tuần hoàn?" },
      a: { en: "Metals fill the left side and the middle. Non-metals are on the right – ==mostly in the top right corner==.", vi: "Kim loại chiếm bên trái và phần giữa. Phi kim ở bên phải – ==chủ yếu ở góc trên bên phải==." } },
    { src: 1, icon: "🎈", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "Why do helium balloons float up?", vi: "Vì sao bóng bay bơm heli bay lên?" },
      a: { en: "Helium is ==much lighter than air==, so a balloon full of it rises.", vi: "Heli ==nhẹ hơn không khí rất nhiều==, nên bóng chứa đầy heli bay lên." } },
    { src: 2, icon: "🔌", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "What is inside the electric wires in your home?", vi: "Bên trong dây điện nhà em có gì?" },
      a: { en: "Usually a copper core in a plastic cover. The metal core conducts electricity; the plastic ==insulates, so you do not get a shock==.", vi: "Thường là lõi đồng bọc vỏ nhựa. Lõi kim loại dẫn điện; vỏ nhựa ==cách điện để em không bị giật==." } },
    { src: 3, icon: "🌡️", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Is the mercury in an old thermometer dangerous?", vi: "Thuỷ ngân trong nhiệt kế kiểu cũ có nguy hiểm không?" },
      a: { en: "Yes – it is very poisonous. If a thermometer breaks, ==do not touch it== and tell an adult straight away.", vi: "Có – nó rất độc. Nếu nhiệt kế vỡ, ==đừng chạm vào== và báo ngay cho người lớn." } },
    { src: 4, icon: "💨", tag: { en: "Chemistry", vi: "Hoá học" },
      q: { en: "Why are so many non-metals gases?", vi: "Vì sao nhiều phi kim là chất khí?" },
      a: { en: "Most non-metals have ==low melting and boiling points==, so many are gases at room temperature, like oxygen and nitrogen. Most metals melt and boil only when very hot.", vi: "Phần lớn phi kim có ==nhiệt độ nóng chảy và sôi thấp==, nên nhiều chất là khí ở nhiệt độ phòng, như oxygen và nitrogen. Phần lớn kim loại chỉ nóng chảy và sôi khi rất nóng." } },
    { src: 5, icon: "⚖️", tag: { en: "Density", vi: "Khối lượng riêng" },
      q: { en: "Why is a metal block heavier than a non-metal block the same size?", vi: "Vì sao khối kim loại nặng hơn khối phi kim cùng cỡ?" },
      a: { en: "Most metals have a ==high density==, so the same size weighs more. Most non-metals have a low density – many are very light gases.", vi: "Phần lớn kim loại có ==khối lượng riêng lớn==, nên cùng cỡ thì nặng hơn. Phần lớn phi kim có khối lượng riêng nhỏ – nhiều chất là khí rất nhẹ." } }
  ];
  S["5.2"].extend = [
    { src: 0, icon: "✏️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Can a non-metal make the lamp light up?", vi: "Phi kim có làm đèn sáng được không?" },
      a: { en: "Yes – graphite, the carbon in pencil 'lead', conducts electricity. One test can mislead you, so ==use several tests== before you decide.", vi: "Có – than chì (graphite), dạng carbon trong ruột bút chì, dẫn điện. Một phép thử có thể đánh lừa, nên ==dùng nhiều phép thử== rồi mới kết luận." } },
    { src: 1, icon: "🧩", tag: { en: "Chemistry", vi: "Hoá học" },
      q: { en: "Is every element a metal or a non-metal?", vi: "Nguyên tố nào cũng là kim loại hoặc phi kim sao?" },
      a: { en: "Not quite. Some, such as silicon, are 'in between': a little shiny but brittle. They are called ==metalloids==.", vi: "Không hẳn. Một số, như silicon, ở “lưng chừng”: hơi có ánh kim nhưng giòn. Chúng được gọi là ==á kim==." } },
    { src: 2, icon: "🥄", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "Why does a metal spoon feel colder than a plastic one?", vi: "Vì sao thìa kim loại thấy lạnh hơn thìa nhựa?" },
      a: { en: "Both are at room temperature! The metal ==takes heat from your hand faster==, so it feels colder.", vi: "Cả hai đều ở nhiệt độ phòng! Kim loại ==lấy nhiệt khỏi tay em nhanh hơn==, nên thấy lạnh hơn." } }
  ];
  S["5.3"].extend = [
    { src: 0, icon: "🥁", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "What were the Dong Son drums made of?", vi: "Trống đồng Đông Sơn làm bằng gì?" },
      a: { en: "The ancient Vietnamese cast them in ==bronze==: an alloy of copper and tin, often with some lead.", vi: "Người Việt cổ đúc chúng bằng ==đồng thanh==: hợp kim đồng và thiếc, thường có thêm chì." } },
    { src: 1, icon: "👓", tag: { en: "Modern alloys", vi: "Hợp kim mới" },
      q: { en: "Why are Nitinol glasses frames so hard to bend out of shape?", vi: "Vì sao gọng kính Nitinol khó bị méo?" },
      a: { en: "Nitinol is a shape memory alloy: bend it and, when it is warmed, it ==goes back to its original shape==.", vi: "Nitinol là hợp kim nhớ hình: bị uốn cong, khi được làm ấm nó ==trở lại hình dạng ban đầu==." } },
    { src: 2, icon: "💍", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "How is '9999 gold' different from 'vàng tây'?", vi: "Vàng 9999 khác vàng tây thế nào?" },
      a: { en: "'9999 gold' is almost pure, about 24 carat. 'Vàng tây' is usually 10–18 carat gold: ==harder==, so it is often used for rings and chains.", vi: "Vàng 9999 gần như nguyên chất, khoảng 24 carat. Vàng tây thường là vàng 10–18 carat: ==cứng hơn==, nên hay dùng làm nhẫn, dây chuyền." } },
    { src: 3, icon: "🌉", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why is Long Bien Bridge made of steel, not pure iron?", vi: "Vì sao cầu Long Biên làm bằng thép chứ không bằng sắt nguyên chất?" },
      a: { en: "Steel is ==much stronger than pure iron==. This steel bridge in Hanoi is more than 100 years old.", vi: "Thép ==bền hơn sắt nguyên chất rất nhiều==. Cây cầu thép này ở Hà Nội đã hơn 100 năm tuổi." } }
  ];
  S["5.4"].extend = [
    { src: 0, icon: "⏳", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why does salt pass through filter paper but sand does not?", vi: "Vì sao muối qua được giấy lọc còn cát thì không?" },
      a: { en: "Salt dissolves, so it goes through with the water. Sand does not dissolve and its grains are ==bigger than the holes== in the paper, so they are trapped.", vi: "Muối tan nên đi qua cùng nước. Cát không tan và hạt cát ==to hơn lỗ giấy lọc==, nên bị giữ lại." } },
    { src: 1, icon: "⚫", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "How can you separate carbon powder from salt?", vi: "Làm sao tách bột carbon khỏi muối?" },
      a: { en: "Add water: the salt dissolves, the carbon does not. Filter off the carbon, then ==evaporate the liquid== to get the salt.", vi: "Cho nước vào: muối tan, carbon không tan. Lọc lấy carbon, rồi ==cho nước lọc bay hơi== để thu muối." } },
    { src: 2, icon: "🧂", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "How do Vietnamese salt makers get salt from the sea?", vi: "Diêm dân Việt Nam lấy muối từ biển thế nào?" },
      a: { en: "In Sa Huynh, Bac Lieu and Hon Khoi, ==sun and wind evaporate the seawater== – the same idea as the evaporating dish.", vi: "Ở Sa Huỳnh, Bạc Liêu, Hòn Khói, ==nắng và gió làm nước biển bay hơi== – cùng nguyên tắc với bát bay hơi." } },
    { src: 3, icon: "💧", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Where does distilled water come from?", vi: "Nước cất từ đâu ra?" },
      a: { en: "Labs and hospitals make it by ==distillation==, just like the condenser experiment.", vi: "Phòng thí nghiệm và y tế làm nó bằng cách ==chưng cất==, giống thí nghiệm ống sinh hàn." } },
    { src: 4, icon: "🖍️", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "How can you find out which dyes are in an ink?", vi: "Làm sao biết trong mực có những chất màu nào?" },
      a: { en: "Paper chromatography: dot ink near the bottom of a paper strip and dip its edge in water. Each dye travels a different distance, so they ==split into spots==. One spot = one dye; same colour at the same height = the same dye.", vi: "Sắc kí giấy: chấm mực gần đáy dải giấy rồi nhúng mép vào nước. Mỗi chất màu đi một quãng khác nhau nên ==tách thành các vết==. Một vết = một chất màu; cùng màu, cùng độ cao = cùng chất màu." } },
    { src: 5, icon: "📖", tag: { en: "Words", vi: "Từ ngữ" },
      q: { en: "What do soluble, solvent, residue and filtrate mean?", vi: "Soluble, solvent, residue, filtrate nghĩa là gì?" },
      a: { en: "Soluble: dissolves (insoluble: does not). The solvent does the dissolving and makes a solution. Trapped on the filter: residue; through it: filtrate. ==Hot water dissolves more, faster.==", vi: "Soluble: tan được (insoluble: không tan). Dung môi (solvent) hoà tan chất khác tạo dung dịch. Bị giữ trên giấy lọc: cặn; chảy qua: dịch lọc. ==Nước nóng hoà tan nhiều hơn, nhanh hơn.==" } },
    { src: 6, icon: "🌡️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why does the cold water in a condenser come out warm?", vi: "Vì sao nước lạnh ra khỏi ống sinh hàn lại ấm?" },
      a: { en: "Distillation is evaporation, then condensation. The flowing water ==takes heat from the steam== (about 100 °C), so the steam condenses into pure water. Flowing water cools better than a still beaker, which warms up.", vi: "Chưng cất là bay hơi rồi ngưng tụ. Dòng nước ==nhận nhiệt từ hơi nước== (khoảng 100 °C), nên hơi ngưng tụ thành nước tinh khiết. Nước chảy làm lạnh tốt hơn cốc nước đứng yên, vì cốc sẽ ấm dần." } },
    { src: 7, icon: "🌸", tag: { en: "Science", vi: "Khoa học" },
      q: { en: "How do people collect the oil from flowers?", vi: "Người ta lấy tinh dầu hoa thế nào?" },
      a: { en: "Steam is passed through flowers in a sealed container with a release valve. Oil and water vapour condense together; liquids that do not mix form layers, so the less dense oil ==floats on the water==.", vi: "Cho hơi nước qua hoa trong bình kín có van xả. Hơi tinh dầu và hơi nước cùng ngưng tụ; chất lỏng không hoà vào nhau tách lớp, nên tinh dầu nhẹ hơn ==nổi trên mặt nước==." } },
    { src: 8, icon: "🚰", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How is drinking water made safe?", vi: "Nước uống được làm cho an toàn thế nào?" },
      a: { en: "Filter it to remove soil and sand, then add a little chlorine to ==kill bacteria==. Sea water has too much salt – it would need distilling first.", vi: "Lọc bỏ đất cát, rồi cho ít chlorine để ==diệt vi khuẩn==. Nước biển quá mặn – phải chưng cất mới uống được." } }
  ];
  S["5.5"].extend = [
    { src: 0, icon: "🍋", tag: { en: "Food", vi: "Thực phẩm" },
      q: { en: "Why do tamarind, star fruit and ambarella taste sour?", vi: "Vì sao me, khế, cóc có vị chua?" },
      a: { en: "They contain acids. Vinegar is sour too: it contains ==acetic acid==, a weak acid.", vi: "Chúng chứa acid. Giấm cũng chua: nó chứa ==acetic acid==, một acid yếu." } },
    { src: 1, icon: "🧱", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Is the lime used to paint walls an alkali?", vi: "Vôi quét tường có phải là kiềm không?" },
      a: { en: "Yes – slaked lime is ==calcium hydroxide==, an alkali. Wear gloves and glasses when you paint with lime.", vi: "Có – vôi tôi là ==calcium hydroxide==, một kiềm. Đeo găng tay và kính khi quét vôi." } },
    { src: 2, icon: "👃", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Can you taste or sniff a chemical to see if it is an acid?", vi: "Có thể nếm hay ngửi hoá chất để biết là acid không?" },
      a: { en: "Never! Use an ==indicator== instead – you will meet them in topic 5.6.", vi: "Không bao giờ! Hãy dùng ==chất chỉ thị== – em sẽ học ở bài 5.6." } },
    { src: 3, icon: "⚖️", tag: { en: "Chemistry", vi: "Hoá học" },
      q: { en: "What is it called when an acid and an alkali cancel out?", vi: "Acid và kiềm triệt tiêu nhau gọi là gì?" },
      a: { en: "==Neutralisation== – you will learn about it in Unit 8.", vi: "==Phản ứng trung hoà== – em sẽ học ở Chủ đề 8." } }
  ];
  S["5.6"].extend = [
    { src: 0, icon: "🌺", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Can flowers be used as indicators?", vi: "Hoa có dùng làm chất chỉ thị được không?" },
      a: { en: "Yes – butterfly pea and hibiscus. Butterfly pea tea is blue and ==turns purple== when you squeeze lemon into it.", vi: "Được – hoa đậu biếc và hoa dâm bụt. Nước hoa đậu biếc màu xanh lam, ==chuyển tím== khi vắt chanh vào." } },
    { src: 1, icon: "🫄", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "How acidic is your stomach?", vi: "Dạ dày em acid đến mức nào?" },
      a: { en: "Stomach juice contains dilute hydrochloric acid, ==pH about 1–2==. Your blood is about pH 7.4 – slightly alkaline.", vi: "Dịch vị chứa hydrochloric acid loãng, ==pH khoảng 1–2==. Máu em có pH khoảng 7,4 – hơi kiềm." } },
    { src: 2, icon: "🌾", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why do Mekong Delta farmers spread lime on their fields?", vi: "Vì sao nông dân đồng bằng sông Cửu Long bón vôi?" },
      a: { en: "Many acid sulfate soils there have a ==low pH==. Lime makes the soil less acidic.", vi: "Nhiều vùng đất phèn ở đó có ==pH thấp==. Vôi làm đất bớt chua." } },
    { src: 3, icon: "📟", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "How do scientists measure pH exactly?", vi: "Nhà khoa học đo pH chính xác bằng gì?" },
      a: { en: "With a ==pH meter== – more precise than matching colours.", vi: "Bằng ==máy đo pH== – chính xác hơn so màu." } },
    { src: 4, icon: "🔵", tag: { en: "Indicators", vi: "Chất chỉ thị" },
      q: { en: "What does blue litmus paper do?", vi: "Giấy quỳ xanh hoạt động thế nào?" },
      a: { en: "It ==turns red in acids==, and stays blue in neutral substances and in alkalis.", vi: "Nó ==hoá đỏ trong acid==, và giữ màu xanh trong chất trung tính và trong kiềm." } },
    { src: 5, icon: "🟠", tag: { en: "Indicators", vi: "Chất chỉ thị" },
      q: { en: "Are there other indicators in the lab?", vi: "Phòng thí nghiệm còn chất chỉ thị nào khác?" },
      a: { en: "Methyl orange: red in acids, yellow in neutral substances and alkalis. Thymolphthalein: colourless in acids and neutral substances, ==blue in alkalis==.", vi: "Methyl da cam: đỏ trong acid, vàng trong chất trung tính và kiềm. Thymolphthalein: không màu trong acid và chất trung tính, ==xanh lam trong kiềm==." } },
    { src: 6, icon: "🧩", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why use more than one indicator?", vi: "Vì sao nên dùng nhiều chất chỉ thị?" },
      a: { en: "Together they give a sure answer: blue litmus red and methyl orange red → acid; thymolphthalein blue → alkali; neither → neutral. ==One unchanged indicator is not enough.==", vi: "Cùng nhau chúng cho kết luận chắc: quỳ xanh hoá đỏ và methyl da cam đỏ → acid; thymolphthalein xanh → kiềm; không chất nào báo → trung tính. ==Một chất chỉ thị không đổi màu chưa đủ.==" } },
    { src: 7, icon: "📏", tag: { en: "pH scale", vi: "Thang pH" },
      q: { en: "How do you read the pH scale?", vi: "Đọc thang pH thế nào?" },
      a: { en: "Below 7 is acidic – ==the closer to 0, the stronger==. 7 is neutral. Above 7 is alkaline – the closer to 14, the stronger.", vi: "Dưới 7 là acid – ==càng gần 0 càng mạnh==. 7 là trung tính. Trên 7 là kiềm – càng gần 14 càng mạnh." } }
  ];
})();

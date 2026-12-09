// 📖 Book pages — Unit 6 Earth physics (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 186–223; diagrams drawn for this game after the book's labelled diagrams.
// Note (6.3): the book calls the mantle "molten (hot liquid) rock" and says the plates move on "liquid rock called magma".
// That is a simplification – the mantle is mostly solid rock that flows very slowly – so this page avoids calling it liquid.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function r(n) { return Math.round(n * 10) / 10; }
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
  // a plain label
  function t(x, y, en, vi, a, extra) {
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (a || "start") + "\" fill=\"currentColor\" data-vi=\"" + vi + "\"" + (extra || "") + ">" + en + "</text>";
  }
  function sw(w) { return " " + INK + " stroke-width=\"" + (w == null ? 0.8 : w) + "\""; }
  function ln(x1, y1, x2, y2, w, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\"" + sw(w || 1) + (extra || "") + "/>";
  }
  function cline(x1, y1, x2, y2, col, w, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + col + "\" stroke-width=\"" + w + "\"" + (extra || "") + "/>";
  }
  function rect(x, y, w, h, fill, s, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\"" + sw(s) + (extra || "") + "/>";
  }
  function circ(cx, cy, rad, fill, s, extra) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + rad + "\" fill=\"" + fill + "\"" + sw(s) + (extra || "") + "/>";
  }
  function el(cx, cy, rx, ry, fill, s, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\"" + sw(s) + (extra || "") + "/>";
  }
  function pth(d, fill, s, extra) { return "<path d=\"" + d + "\" fill=\"" + fill + "\"" + sw(s) + (extra || "") + "/>"; }
  function cpath(d, col, w, extra) { return "<path d=\"" + d + "\" fill=\"none\" stroke=\"" + col + "\" stroke-width=\"" + w + "\"" + (extra || "") + "/>"; }
  function arrow(x1, y1, x2, y2, col, w) {
    col = col || "currentColor"; w = w || 1.2;
    var a = Math.atan2(y2 - y1, x2 - x1), L = 6;
    var p = [x2, y2, x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45), x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)].map(r);
    return cline(x1, y1, r(x2 - 4 * Math.cos(a)), r(y2 - 4 * Math.sin(a)), col, w) +
      "<polygon points=\"" + p.join(",") + "\" fill=\"" + col + "\"/>";
  }
  function arc(cx, cy, rad, a1, a2, col, w, extra) {
    var d = Math.PI / 180;
    return cpath("M" + r(cx + rad * Math.cos(a1 * d)) + " " + r(cy + rad * Math.sin(a1 * d)) + " A" + rad + " " + rad + " 0 0 1 " +
      r(cx + rad * Math.cos(a2 * d)) + " " + r(cy + rad * Math.sin(a2 * d)), col || "currentColor", w || 1, extra);
  }
  function tube(x1, y1, x2, y2, w, fill) {
    var a = Math.atan2(y2 - y1, x2 - x1), dx = -Math.sin(a) * w / 2, dy = Math.cos(a) * w / 2;
    return "<polygon points=\"" + [x1 + dx, y1 + dy, x2 + dx, y2 + dy, x2 - dx, y2 - dy, x1 - dx, y1 - dy].map(r).join(",") + "\" fill=\"" + fill + "\"" + sw(0.8) + "/>";
  }
  var BLUE = "#1f8dd6", WATER = "#cfe6f5", ROCK = "#c9a878", MANTLE = "#f3b07a", LAVA = "#e4572e", LAND = "#e9e2c9", SUN = "#f7c948";

  // ---------- 6.1 ----------
  var figSoundWave = (function () {
    var s = rect(14, 52, 14, 26, "#d9a441") + pth("M28 58 L52 34 L52 96 L28 72 Z", "#d6d6d6") + ln(4, 66, 14, 66, 1.2);
    s += arc(40, 65, 30, -72, -48, "#d9534f", 1) + arc(40, 65, 36, -72, -48, "#d9534f", 1) +
      arc(40, 65, 30, 48, 72, "#d9534f", 1) + arc(40, 65, 36, 48, 72, "#d9534f", 1);
    for (var k = 0; k < 50; k++) {
      var x = 62 + k * 4.3 + 4 * Math.sin(k * Math.PI / 6);
      for (var j = 0; j < 8; j++) s += "<circle cx=\"" + r(x) + "\" cy=\"" + (40 + j * 7 + ((k * 3 + j * 5) % 4)) + "\" r=\"1.2\" fill=\"#888\"/>";
    }
    s += pth("M288 48 Q312 44 310 70 Q308 92 292 96 Q300 82 296 72 Q292 60 288 48 Z", "#e8b08a");
    return svg("0 0 340 125", s +
      lab(46, 42, 40, 14, "vibrating cone", "nón loa dao động", "above") +
      arrow(130, 22, 250, 22, BLUE, 1.6) + t(190, 14, "direction of sound wave", "hướng truyền của sóng âm", "middle") +
      arrow(140, 110, 172, 110, BLUE, 1.4) + arrow(172, 110, 140, 110, BLUE, 1.4) +
      t(180, 113, "vibration of air particles", "dao động của các hạt không khí") +
      t(300, 108, "ear", "tai", "middle"));
  })();

  var figMedia = (function () {
    var s = "", boxes = [
      ["gas", "chất khí", "air", "không khí", 7],
      ["liquid", "chất lỏng", "water", "nước", 16],
      ["solid", "chất rắn", "a table", "mặt bàn", 0],
      ["vacuum", "chân không", "space", "vũ trụ", 0]];
    boxes.forEach(function (b, i) {
      var x0 = 6 + i * 82, n, rr, c;
      s += rect(x0, 18, 70, 46, i === 3 ? "#f4f4f4" : "#eef6fb");
      if (i === 2) {
        for (rr = 0; rr < 5; rr++) for (c = 0; c < 8; c++) s += circ(r(x0 + 6 + c * 8.3), 23 + rr * 9, 3, "#8a8a8a", 0);
      } else {
        for (n = 0; n < b[4]; n++) s += circ(x0 + 6 + (n * 37) % 58, 24 + (n * 23) % 34, 2.5, "#8a8a8a", 0);
      }
      s += t(x0 + 35, 12, b[0], b[1], "middle", " font-weight=\"bold\"") + t(x0 + 35, 76, b[2], b[3], "middle") +
        t(x0 + 35, 89, i === 3 ? "✗ no sound" : "✓ sound travels", i === 3 ? "✗ không truyền" : "✓ truyền được", "middle");
    });
    return svg("0 0 336 96", s);
  })();

  var figBellJar = svg("-70 0 330 165",
    rect(20, 125, 170, 9, "#d9d9d9") +
    pth("M45 125 V62 Q45 22 105 22 Q165 22 165 62 V125", "#eef6fb", 0.9) +
    pth("M105 22 V10 Q110 2 118 6", "none", 1) + ln(105, 22, 105, 70, 0.8) +
    rect(92, 70, 26, 14, "#9a9a9a") + circ(105, 96, 9, "#7d7d7d") +
    arc(105, 96, 15, -30, 30, "currentColor", 0.8) + arc(105, 96, 15, 150, 210, "currentColor", 0.8) +
    rect(-55, 127, 75, 5, "#bdbdbd", 0.6) +
    arrow(15, 145, -55, 145) + t(-55, 158, "to vacuum pump", "tới bơm chân không") +
    lab(118, 76, 178, 40, "electric bell", "chuông điện") +
    lab(47, 50, 20, 40, "bell jar", "bình thuỷ tinh", "end") +
    lab(70, 108, 20, 100, "vacuum", "chân không", "end"));

  var figSlinky = (function () {
    var s = "", x = 50, k = 0, xs = [];
    while (x < 300) { xs.push(x); x += 4.6 + 2.6 * Math.sin(k * 2 * Math.PI / 12); k++; }
    xs.forEach(function (xx) { s += el(r(xx), 40, 1.6, 13, "none", 1); });
    s += pth("M20 30 Q34 26 46 32 L50 48 Q36 54 22 50 Z", "#f0c8a0");
    [xs[8], xs[30]].forEach(function (xx) { s += arrow(r(xx), 14, r(xx), 25, "currentColor", 1.2) + circ(r(xx), 28, 2.2, LAVA, 0); });
    return svg("0 0 330 82", s +
      t(r((xs[8] + xs[30]) / 2), 12, "chalk marks (= particles)", "dấu phấn (= các hạt)", "middle") +
      t(310, 64, "end held still", "đầu giữ yên", "end") +
      arrow(20, 70, 58, 70) + arrow(58, 70, 20, 70) + t(64, 73, "direction of hand movement", "hướng chuyển động của tay"));
  })();

  var figPhone = svg("0 0 320 90",
    circ(30, 40, 12, "#f0c8a0") + pth("M42 32 L56 36 L56 44 L42 48 Z", "#ffffff") +
    ln(56, 40, 264, 40, 0.8) +
    pth("M264 36 L278 32 L278 48 L264 44 Z", "#ffffff") + circ(290, 40, 12, "#f0c8a0") +
    lab(48, 48, 48, 66, "cup over the mouth", "cốc úp vào miệng", "below") +
    lab(272, 48, 272, 66, "cup over the ear", "cốc áp vào tai", "below") +
    lab(160, 40, 160, 22, "string pulled tight", "dây kéo căng", "above"));

  // ---------- 6.2 ----------
  var figBat = (function () {
    var s = "";
    [40, 80, 120, 160].forEach(function (rad) { s += arc(250, 70, rad, 155, 205, "#777", 0.8); });
    [30, 60, 90].forEach(function (rad) { s += arc(80, 70, rad, -25, 25, "#999", 2.6); });
    s += pth("M255 66 L215 40 L228 62 L210 70 L232 76 L215 98 Z", "#777", 0.6) +
      pth("M269 66 L309 40 L296 62 L314 70 L292 76 L309 98 Z", "#777", 0.6) + el(262, 70, 7, 12, "#555", 0.6) +
      el(66, 62, 6, 9, "#e5e5e5", 0.6) + el(74, 62, 6, 9, "#e5e5e5", 0.6) + el(70, 70, 8, 4, "#444", 0.6);
    return svg("0 0 330 132", s +
      lab(137, 111, 180, 122, "sound waves from the bat", "sóng âm do dơi phát ra") +
      lab(136, 50, 150, 10, "reflected sound waves (echo)", "sóng âm phản xạ (tiếng vang)") +
      t(262, 110, "bat", "dơi", "middle") + t(70, 92, "insect", "côn trùng", "middle"));
  })();

  var figBoat = svg("-40 0 400 150",
    rect(20, 42, 200, 88, WATER, 0) + ln(20, 42, 220, 42, 0.8) +
    pth("M20 130 Q70 122 120 130 T220 128 V145 H20 Z", ROCK) +
    pth("M50 30 H190 L178 46 H62 Z", "#7a7a7a") + rect(100, 18, 40, 12, "#e5e5e5") + ln(130, 18, 130, 4, 1) +
    arrow(112, 48, 112, 124, "#555", 2) + arrow(126, 124, 126, 48, "#999", 3) +
    lab(112, 85, 228, 70, "sound waves from the ship", "sóng âm từ tàu") +
    lab(126, 100, 228, 98, "reflected sound waves", "sóng âm phản xạ") +
    ln(10, 42, 10, 130, 0.8) + ln(6, 42, 14, 42, 0.8) + ln(6, 130, 14, 130, 0.8) + t(6, 90, "depth", "độ sâu", "end") +
    t(170, 141, "solid ground", "nền đất rắn", "middle"));

  var figMirror = svg("0 0 450 125",
    pth("M60 60 L250 60 L290 100 L20 100 Z", "#d9d9d9") + rect(20, 100, 270, 8, "#9a9a9a") +
    ln(102, 72, 102, 86, 3) + ln(208, 72, 208, 86, 3) +
    pth("M140 80 L165 76 L165 88 L140 92 Z", "none", 0.8, " stroke-dasharray=\"3 2\"") +
    pth("M110 55 L200 55 L215 72 L95 72 Z", "#ffffff", 0.9) +
    arrow(155, 18, 155, 50) + t(155, 12, "light from flashlight or ray box", "ánh sáng từ đèn pin hoặc hộp tạo tia", "middle") +
    cpath("M100 40 Q55 60 80 96", "currentColor", 1.2) + arrow(76, 90, 81, 97) +
    t(0, 22, "light source moved", "nguồn sáng di chuyển") + t(0, 34, "to find the mirror", "để tìm gương") +
    lab(205, 62, 300, 40, "sheet of card", "tấm bìa") +
    lab(165, 84, 300, 80, "mirror hidden under the card", "gương giấu dưới tấm bìa"));

  var figTubes = svg("-70 0 450 162",
    rect(40, 20, 220, 125, "#ffffff") + rect(120, 6, 60, 18, "#bcd3e0") + rect(147, 50, 6, 95, ROCK, 0.6) +
    tube(70, 135, 140, 32, 14, "#d9b98a") + tube(230, 135, 160, 32, 14, "#d9b98a") + rect(58, 136, 14, 9, "#555") +
    lab(180, 15, 270, 12, "reflecting surface", "bề mặt phản xạ") +
    lab(153, 110, 270, 110, "barrier", "vách ngăn") +
    lab(40, 60, 15, 60, "paper", "giấy", "end") +
    lab(60, 141, 15, 150, "mobile phone", "điện thoại", "end") +
    ln(100, 93, 140, 150, 0.7) + ln(200, 93, 160, 150, 0.7) + t(150, 159, "cardboard tubes", "ống bìa cứng", "middle") +
    lab(232, 136, 270, 136, "turn until loudest", "xoay tới khi to nhất"));

  // ---------- 6.3 ----------
  var figLayers = svg("0 0 400 165",
    circ(80, 82, 76, "#8b6b4a") + circ(80, 82, 72, MANTLE, 0.5) + circ(80, 82, 40, "#f6c25b", 0.5) + circ(80, 82, 20, "#fde7a0", 0.5) +
    lab(132, 30, 170, 18, "crust", "vỏ Trái Đất") + t(173, 30, "(solid rock)", "(đá rắn)") +
    lab(134, 67, 170, 52, "mantle", "lớp manti") + t(173, 64, "(very hot rock that flows very slowly)", "(đá rất nóng, chảy rất chậm)") +
    lab(109, 90, 170, 90, "outer core", "lõi ngoài") + t(173, 102, "(molten metals – mostly iron and nickel)", "(kim loại nóng chảy – chủ yếu sắt và niken)") +
    lab(88, 88, 170, 128, "inner core", "lõi trong") + t(173, 140, "(solid metals – mostly iron and nickel)", "(kim loại rắn – chủ yếu sắt và niken)"));

  var figPie = (function () {
    var parts = [["oxygen, O", "oxygen, O", 46, "#7fb3d5"], ["silicon, Si", "silicon, Si", 28, "#a9cce3"], ["aluminium, Al", "nhôm, Al", 8, "#f5b041"],
      ["iron, Fe", "sắt, Fe", 5, "#dc7633"], ["calcium, Ca", "calcium, Ca", 4, "#f8c471"], ["others", "các nguyên tố khác", 9, "#e5e5e5"]];
    var cx = 150, cy = 80, R = 60, a = -90, d = Math.PI / 180, s = "", labs = "";
    parts.forEach(function (p) {
      var a2 = a + p[2] * 3.6, mid = (a + a2) / 2;
      s += "<path d=\"M" + cx + " " + cy + " L" + r(cx + R * Math.cos(a * d)) + " " + r(cy + R * Math.sin(a * d)) + " A" + R + " " + R + " 0 " +
        (p[2] > 50 ? 1 : 0) + " 1 " + r(cx + R * Math.cos(a2 * d)) + " " + r(cy + R * Math.sin(a2 * d)) + " Z\" fill=\"" + p[3] + "\"" + sw(0.7) + "/>";
      labs += lab(r(cx + (R - 8) * Math.cos(mid * d)), r(cy + (R - 8) * Math.sin(mid * d)), r(cx + (R + 14) * Math.cos(mid * d)),
        r(cy + (R + 14) * Math.sin(mid * d)), p[0], p[1], Math.cos(mid * d) >= 0 ? "start" : "end");
      a = a2;
    });
    return svg("0 0 300 160", s + labs);
  })();

  var figDrift = (function () {
    function panel(dx, dy, en, vi, lands, labels) {
      var s = "<g transform=\"translate(" + dx + "," + dy + ")\">" + el(70, 35, 66, 30, WATER);
      lands.forEach(function (d) { s += pth(d, LAND, 0.6); });
      labels.forEach(function (l) { s += t(l[0], l[1], l[2], l[3], "middle", " font-size=\"8\""); });
      return s + t(70, 78, en, vi, "middle") + "</g>";
    }
    return svg("0 0 290 176",
      panel(0, 0, "225 million years ago", "225 triệu năm trước",
        ["M40 18 Q70 5 95 15 Q110 30 92 45 Q85 60 65 62 Q45 55 50 42 Q30 35 40 18 Z"], [[70, 36, "Pangea", "Pangea"]]) +
      panel(150, 0, "150 million years ago", "150 triệu năm trước",
        ["M35 15 Q70 5 105 14 Q108 26 80 28 Q50 30 35 15 Z", "M45 36 Q75 32 100 40 Q95 58 70 60 Q50 55 45 36 Z"],
        [[70, 22, "Laurasia", "Laurasia"], [72, 50, "Gondwana", "Gondwana"]]) +
      panel(0, 88, "100 million years ago", "100 triệu năm trước",
        ["M25 15 Q45 10 50 25 Q40 32 28 28 Z", "M60 12 Q95 8 115 20 Q100 30 70 26 Z", "M35 35 Q45 33 47 45 Q42 58 36 50 Z",
          "M60 32 Q75 30 78 42 Q72 55 63 48 Z", "M86 38 Q94 35 96 44 Q90 49 86 38 Z", "M100 46 Q112 44 112 52 Q103 56 100 46 Z", "M45 60 Q70 56 95 60 Q70 64 45 60 Z"],
        [[69, 43, "Africa", "châu Phi"], [92, 33, "India", "Ấn Độ"]]) +
      panel(150, 88, "Earth today", "Trái Đất ngày nay",
        ["M15 12 Q40 8 45 22 Q35 30 25 26 Z", "M35 33 Q45 32 46 42 Q40 58 35 46 Z", "M62 10 Q100 6 122 18 Q110 30 85 26 Q70 24 62 10 Z",
          "M62 28 Q75 27 78 38 Q72 52 64 44 Z", "M102 42 Q115 40 116 48 Q106 52 102 42 Z", "M45 62 Q70 58 95 62 Q70 65 45 62 Z"],
        [[69, 40, "Africa", "châu Phi"], [96, 18, "Asia", "châu Á"], [30, 20, "N. America", "Bắc Mỹ"]]));
  })();

  var figPlates = svg("0 0 340 125",
    rect(0, 62, 340, 63, MANTLE, 0) + rect(0, 30, 170, 18, WATER, 0) + rect(0, 48, 170, 14, "#9c8a74") +
    pth("M172 40 Q200 28 240 34 Q290 26 340 38 V62 H172 Z", "#8b6b4a") +
    ln(171, 28, 171, 62, 1.2, " stroke-dasharray=\"3 2\"") +
    arrow(120, 55, 80, 55, "#ffffff", 1.6) + arrow(250, 50, 290, 50, "#ffffff", 1.6) +
    lab(40, 50, 40, 22, "oceanic plate", "mảng đại dương", "above") +
    lab(171, 30, 171, 22, "plate boundary", "ranh giới mảng", "above") +
    lab(290, 32, 290, 22, "continental plate", "mảng lục địa", "above") +
    t(170, 92, "mantle: very hot rock that flows very slowly", "lớp manti: đá rất nóng, chảy rất chậm", "middle") +
    t(170, 110, "the plates move only about 4 cm a year", "các mảng chỉ di chuyển khoảng 4 cm mỗi năm", "middle"));

  var figDish = svg("0 0 330 120",
    rect(50, 78, 170, 30, "#e0e0e0") + circ(200, 96, 5, "#777", 0.6) + circ(185, 96, 2, "#555", 0) +
    rect(65, 45, 140, 33, "#ffffff", 1.2, " rx=\"5\"") + rect(70, 52, 130, 24, WATER, 0) +
    rect(90, 48, 18, 8, "#ffffff") + rect(120, 47, 16, 8, "#ffffff") + rect(150, 49, 20, 8, "#ffffff") +
    lab(110, 48, 120, 16, "polystyrene pieces", "các mẩu polystyrene", "above") +
    lab(205, 55, 230, 40, "heat-proof dish", "đĩa chịu nhiệt") +
    lab(190, 68, 230, 62, "water", "nước") +
    lab(220, 90, 230, 90, "electric hot plate", "bếp điện"));

  // ---------- 6.4 ----------
  var figRing = (function () {
    var s = rect(0, 0, 260, 170, WATER, 0.6) +
      pth("M0 0 H90 Q80 30 70 60 Q60 80 40 85 Q20 70 0 75 Z", LAND, 0.6) +
      pth("M30 120 Q60 112 75 125 Q70 150 45 150 Q25 140 30 120 Z", LAND, 0.6) +
      pth("M150 0 H260 V70 Q240 75 225 85 Q205 70 200 50 Q180 30 150 0 Z", LAND, 0.6) +
      pth("M225 100 Q250 95 260 105 V170 H238 Q225 140 225 100 Z", LAND, 0.6);
    var ring = "M85 160 Q65 110 80 70 Q95 30 140 22 Q180 18 200 45 Q215 75 222 100 Q232 135 236 165";
    s += cpath(ring, "#f5b7a0", 6) + cpath(ring, "currentColor", 0.8);
    function tri(x, y) { return "<polygon points=\"" + [x, y - 4, x - 3.5, y + 3, x + 3.5, y + 3].join(",") + "\" fill=\"#c0392b\"/>"; }
    [[84, 150], [75, 120], [78, 95], [85, 70], [100, 45], [125, 28], [160, 20], [190, 32], [205, 55], [214, 78], [223, 100], [230, 125], [234, 150]]
      .forEach(function (p) { s += tri(p[0], p[1]); });
    var f = " font-size=\"8\"";
    return svg("0 0 345 170", s +
      t(150, 95, "Pacific plate", "mảng Thái Bình Dương", "middle", f) + t(32, 30, "Eurasian plate", "mảng Á – Âu", "middle", f) +
      t(52, 108, "Indo-Australian plate", "mảng Ấn – Úc", "middle", f) + t(222, 12, "North American plate", "mảng Bắc Mỹ", "middle", f) +
      t(258, 165, "South American plate", "mảng Nam Mỹ", "end", f) + t(190, 132, "Nazca plate", "mảng Nazca", "middle", f) +
      tri(270, 20) + t(278, 23, "volcano", "núi lửa") +
      cline(264, 40, 276, 40, "#f5b7a0", 6) + ln(264, 40, 276, 40, 0.8) + t(280, 43, "ring of fire", "vành đai lửa"));
  })();

  var figTogether = svg("0 0 330 120",
    rect(0, 60, 330, 60, MANTLE, 0) + rect(0, 30, 150, 14, WATER, 0) +
    pth("M0 44 H150 Q170 46 230 112 L214 118 Q160 62 140 58 H0 Z", "#9c8a74") +
    pth("M150 40 Q190 18 240 26 Q280 22 330 30 V60 H185 Q165 52 150 44 Z", "#8b6b4a") +
    arrow(30, 51, 75, 51, "#ffffff", 1.6) + arrow(300, 45, 255, 45, "#ffffff", 1.6) +
    lab(60, 46, 60, 20, "plate under the ocean", "mảng dưới đại dương", "above") +
    lab(270, 30, 270, 12, "plate carrying land", "mảng mang lục địa", "above") +
    lab(205, 95, 238, 88, "subduction", "sự hút chìm (subduction)") +
    t(241, 101, "the rock melts and", "đá nóng chảy và") + t(241, 112, "joins the mantle", "thành một phần lớp manti") +
    t(60, 95, "mantle", "lớp manti", "middle"));

  var figApart = svg("-50 0 410 115",
    rect(0, 62, 320, 53, MANTLE, 0) +
    pth("M0 40 H150 L154 62 H0 Z", "#8b6b4a") + pth("M166 40 H320 V62 H162 Z", "#8b6b4a") +
    pth("M130 115 Q155 80 156 50 L164 50 Q165 80 190 115 Z", LAVA, 0) +
    pth("M140 40 L160 24 L180 40 Z", "#7a5a3c") + circ(160, 25, 3, LAVA, 0) +
    arrow(100, 51, 60, 51, "#ffffff", 1.6) + arrow(220, 51, 260, 51, "#ffffff", 1.6) +
    lab(170, 30, 210, 14, "volcano", "núi lửa") +
    lab(163, 75, 215, 80, "lava rises from the mantle", "dung nham trào lên từ lớp manti") +
    lab(152, 46, 110, 22, "plates crack: new crust forms", "mảng nứt ra: vỏ mới hình thành", "end") +
    t(60, 92, "mantle", "lớp manti", "middle"));

  var figSlide = (function () {
    function panel(dx, off, en, vi, en2, vi2) {
      return rect(dx + 10, 20, 130, 40, "#c9b48f") + rect(dx + 10, 60, 130, 40, "#b59f78") +
        rect(dx + 72, 20, 6, 40, "#444", 0) + rect(dx + 72 + off, 60, 6, 40, "#444", 0) +
        arrow(dx + 30, 40, dx + 62, 40, "#222", 1.4) + arrow(dx + 120, 80, dx + 92, 80, "#222", 1.4) +
        t(dx + 75, 12, en, vi, "middle") + t(dx + 75, 113, en2, vi2, "middle");
    }
    return svg("0 0 320 120",
      panel(0, 0, "1. Friction: the plates stick", "1. Ma sát: hai mảng dính lại", "pressure builds up for years", "áp suất tăng dần qua nhiều năm") +
      panel(165, -22, "2. A sudden, violent slip", "2. Trượt đột ngột, dữ dội", "= an earthquake (the road breaks)", "= động đất (con đường bị lệch)"));
  })();

  var figFold = (function () {
    var cols = ["#d4a373", "#b5835a", "#8d6346"], s = "";
    function y(x, base) {
      var env = Math.exp(-Math.pow((x - 165) / 80, 2));
      return r(base - 22 * env + 8 * env * Math.sin((x - 20) / 9));
    }
    cols.forEach(function (c, b) {
      var up = [], down = [], x;
      for (x = 20; x <= 310; x += 5) up.push(x + " " + y(x, 50 + b * 12));
      for (x = 310; x >= 20; x -= 5) down.push(x + " " + y(x, 62 + b * 12));
      s += pth("M" + up.join(" L") + " L" + down.join(" L") + " Z", c, 0.6);
    });
    return svg("-25 0 395 130", s +
      arrow(-20, 68, 15, 68, "currentColor", 2) + arrow(350, 68, 315, 68, "currentColor", 2) +
      lab(170, 24, 215, 8, "rock layers pushed into folds", "các lớp đá bị đẩy uốn nếp") +
      t(165, 118, "compression from tectonic plate movement", "bị nén do chuyển động của các mảng kiến tạo", "middle"));
  })();

  var figVolcano = svg("-75 0 420 175",
    rect(0, 120, 340, 55, ROCK, 0.6) + el(170, 160, 45, 10, LAVA, 0.6) +
    pth("M60 120 L160 42 Q170 50 180 42 L280 120 Z", "#8d6e57") +
    ln(90, 120, 163, 63, 0.6, " stroke-dasharray=\"4 3\"") + ln(250, 120, 177, 63, 0.6, " stroke-dasharray=\"4 3\"") +
    ln(115, 120, 165, 82, 0.6, " stroke-dasharray=\"4 3\"") + ln(225, 120, 175, 82, 0.6, " stroke-dasharray=\"4 3\"") +
    rect(166, 46, 8, 114, LAVA, 0) + cline(174, 95, 215, 70, LAVA, 4) +
    cpath("M160 46 Q140 70 120 92 Q112 100 108 112", LAVA, 3) +
    circ(150, 25, 10, "#9a9a9a", 0) + circ(166, 18, 12, "#9a9a9a", 0) + circ(183, 23, 10, "#9a9a9a", 0) + circ(196, 30, 7, "#9a9a9a", 0) +
    lab(188, 18, 225, 10, "ash cloud", "đám mây tro") +
    lab(178, 45, 225, 36, "crater", "miệng núi lửa") +
    lab(215, 70, 240, 62, "secondary vent", "ống phun phụ") +
    lab(174, 108, 240, 100, "main vent", "ống phun chính") +
    lab(118, 92, 70, 70, "lava flow", "dòng dung nham", "end") +
    lab(102, 108, 60, 100, "layers of ash and lava", "các lớp tro và dung nham", "end") +
    lab(128, 158, 100, 150, "magma (liquid rock underground)", "magma (đá lỏng dưới lòng đất)", "end"));

  // ---------- 6.5 ----------
  var figPlane = (function () {
    function plane(fill) {
      return el(200, 45, 40, 6, fill, 0.6) +
        "<polygon points=\"195,45 175,22 185,22 210,45\" fill=\"" + fill + "\"" + sw(0.6) + "/>" +
        "<polygon points=\"195,45 175,68 185,68 210,45\" fill=\"" + fill + "\"" + sw(0.6) + "/>" +
        "<polygon points=\"165,45 158,36 164,36 172,45\" fill=\"" + fill + "\"" + sw(0.6) + "/>" +
        "<polygon points=\"165,45 158,54 164,54 172,45\" fill=\"" + fill + "\"" + sw(0.6) + "/>";
    }
    var Y = "#e0a000";
    return svg("-60 0 440 150",
      arrow(185, 0, 115, 128, Y, 1) + arrow(265, 0, 195, 128, Y, 1) +
      arrow(215, 0, 205, 18, Y, 1) + arrow(240, 0, 226, 28, Y, 1) +
      plane("#f2f2f2") + ln(-60, 136, 380, 136, 0.8) +
      "<g transform=\"translate(154,131) scale(1,0.4) translate(-200,-45)\">" + plane("#333") + "</g>" +
      lab(240, 45, 262, 60, "aeroplane in the air", "máy bay trên không") +
      lab(146, 70, 80, 60, "rays of light from the Sun", "tia sáng từ Mặt Trời", "end") +
      lab(180, 132, 230, 142, "shadow on the ground", "bóng trên mặt đất"));
  })();

  var figSolar = svg("0 0 360 130",
    circ(-20, 65, 70, SUN) +
    "<polygon points=\"240,58 290,46 290,84 240,72\" fill=\"#888\" fill-opacity=\"0.35\"/>" +
    cline(40, 25, 290, 66, "#999", 0.7) + cline(40, 105, 290, 64, "#999", 0.7) + cline(40, 25, 290, 84, "#999", 0.7) + cline(40, 105, 290, 46, "#999", 0.7) +
    circ(310, 65, 28, "#5d9bd5") +
    "<polygon points=\"240,58 283,65 240,72\" fill=\"#222\" fill-opacity=\"0.75\"/>" + circ(240, 65, 7, "#777", 0.6) +
    t(6, 68, "Sun", "Mặt Trời") + lab(237, 60, 210, 48, "Moon", "Mặt Trăng", "end") + t(318, 108, "Earth", "Trái Đất", "middle") +
    lab(120, 38, 90, 10, "rays of light from the Sun", "tia sáng từ Mặt Trời", "above") +
    lab(283, 64, 265, 18, "total eclipse seen here", "thấy nhật thực toàn phần ở đây", "end") +
    lab(289, 80, 300, 118, "partial eclipse seen here", "thấy nhật thực một phần ở đây", "end"));

  var figPhases = (function () {
    var s = "";
    [-26, -16, -8, 0, 8, 16, 26].forEach(function (d, i) {
      var x = 25 + i * 46;
      s += circ(x, 24, 16, SUN, 0.6) + circ(x + d, 24, i === 3 ? 16 : 15.5, "#333", 0) + (i === 3 ? circ(x, 24, 19, "none", 1, " stroke-dasharray=\"2 2\"") : "");
    });
    return svg("0 0 330 62", s +
      t(71, 56, "partial", "một phần", "middle") + t(163, 56, "total", "toàn phần", "middle") + t(255, 56, "partial", "một phần", "middle"));
  })();

  var figLunar = svg("0 0 440 140",
    circ(-20, 65, 70, SUN) +
    "<polygon points=\"200,41 320,-7 320,137 200,89\" fill=\"#888\" fill-opacity=\"0.3\"/>" +
    "<polygon points=\"200,41 320,53 320,77 200,89\" fill=\"#222\" fill-opacity=\"0.6\"/>" +
    cline(40, 25, 320, 53, "#999", 0.7) + cline(40, 105, 320, 77, "#999", 0.7) +
    circ(200, 65, 24, "#5d9bd5") +
    arc(200, 65, 90, -45, 45, "currentColor", 0.8, " stroke-dasharray=\"3 3\"") +
    circ(290, 65, 7, "#8a3b2a", 0.6) + circ(278, 20, 7, "none", 0.6, " stroke-dasharray=\"2 2\"") + circ(278, 110, 7, "none", 0.6, " stroke-dasharray=\"2 2\"") +
    t(6, 68, "Sun", "Mặt Trời") + t(200, 102, "Earth", "Trái Đất", "middle") +
    lab(100, 35, 100, 14, "rays of light from the Sun", "tia sáng từ Mặt Trời", "above") +
    lab(297, 65, 330, 65, "total lunar eclipse", "nguyệt thực toàn phần") +
    lab(285, 20, 330, 20, "partial lunar eclipse", "nguyệt thực một phần") +
    lab(285, 110, 330, 110, "partial lunar eclipse", "nguyệt thực một phần") +
    lab(263, 129, 240, 136, "orbit of the Moon", "quỹ đạo Mặt Trăng", "end"));

  var figModel = svg("0 0 450 140",
    ln(0, 110, 340, 110, 0.8) +
    circ(30, 60, 14, "#fde68a") + rect(24, 74, 12, 36, "#999", 0.6) +
    circ(240, 62, 26, "#ffffff", 0.9) + pth("M240 36 A26 26 0 0 1 240 88 Z", "#bbb", 0) +
    pth("M226 88 L254 88 L250 110 L230 110 Z", "#e8e8e8") +
    ln(150, 0, 150, 54, 0.6) + circ(150, 60, 6, "#d4e157", 0.7) +
    ln(305, 0, 305, 54, 0.6, " stroke-dasharray=\"2 2\"") + circ(305, 60, 6, "#d4e157", 0.7) +
    arrow(30, 122, 240, 122) + arrow(240, 122, 30, 122) + t(135, 134, "about 50 cm", "khoảng 50 cm", "middle") +
    lab(30, 46, 30, 30, "lamp = Sun", "đèn = Mặt Trời", "above") +
    t(158, 30, "Moon, position 1", "Mặt Trăng, vị trí 1") + t(300, 30, "position 2", "vị trí 2", "end") +
    lab(262, 75, 300, 92, "soccer ball on a cup = Earth", "bóng đá đặt trên cốc = Trái Đất"));

  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 6,
    sections: {
      // ======================= 6.1 Sound waves =======================
      "6.1": {
        defs: {
          "backwards and forwards": { en: "moving one way, then back the other way, again and again – this is what a vibrating object does", vi: "chuyển động về một phía rồi quay lại phía kia, lặp đi lặp lại – đó là điều một vật dao động làm" },
          "loudness": { en: "how loud or quiet a sound is; a bigger vibration makes a louder sound", vi: "âm to hay nhỏ đến mức nào; dao động càng mạnh thì âm càng to" },
          "pitch": { en: "how high or low a sound is: thunder has a low pitch, a crying baby a high pitch", vi: "âm cao (bổng) hay thấp (trầm): tiếng sấm có độ cao thấp, tiếng em bé khóc có độ cao cao" },
          "sound wave": { en: "the way sound travels from a vibrating object to your ears: particles vibrate and pass the vibration on", vi: "cách âm truyền từ vật dao động tới tai: các hạt dao động và truyền dao động cho nhau" },
          "particles": { en: "the tiny pieces that every solid, liquid and gas is made of", vi: "những phần tử rất nhỏ cấu tạo nên mọi chất rắn, lỏng và khí" },
          "speed of sound": { en: "how fast sound travels; in air it is about 343 metres every second", vi: "âm truyền nhanh đến mức nào; trong không khí khoảng 343 mét mỗi giây" },
          "medium": { en: "the substance – a solid, a liquid or a gas – that a sound wave travels through", vi: "chất – rắn, lỏng hoặc khí – mà sóng âm truyền qua" },
          "vacuum": { en: "a space with no particles at all, such as outer space", vi: "khoảng không hoàn toàn không có hạt nào, như vũ trụ" }
        },
        blocks: [
          { h: { en: "Where does sound come from?", vi: "Âm thanh từ đâu mà có?" } },
          { key: { en: "Sound is made when something ==vibrates==: it moves **backwards and forwards** very quickly.",
                   vi: "Âm được tạo ra khi một vật ==dao động==: nó chuyển động **tiến – lùi (backwards and forwards)** rất nhanh." }, ideas: [0] },
          { pts: [
            { en: "Hitting a drum makes it vibrate, and the vibrating drum makes a sound.",
              vi: "Gõ trống làm trống dao động, và trống dao động thì phát ra âm." },
            { en: "Touch the front of your neck while you speak: you feel your vocal cords vibrating – they make your voice.",
              vi: "Đặt tay lên phía trước cổ khi nói: em thấy dây thanh quản rung – chúng tạo ra giọng nói của em." },
            { en: "Loudspeakers in TVs, radios and music players vibrate too: small balls dropped into the paper cone bounce about.",
              vi: "Loa trong ti vi, radio, máy nghe nhạc cũng dao động: thả hạt nhỏ vào nón giấy của loa, chúng nảy lên." }
          ], ideas: [0] },
          { pts: [
            { en: "Not all sounds are the same: they can differ in **loudness** and in **pitch**.",
              vi: "Không phải âm nào cũng giống nhau: chúng khác nhau về **độ to (loudness)** và **độ cao (pitch)**." },
            { en: "Hit a drum with more force and it vibrates more, so the sound is ==louder==.",
              vi: "Gõ trống mạnh hơn thì trống dao động nhiều hơn, nên âm ==to hơn==." },
            { en: "Thunder makes a sound with a low pitch; a baby crying makes a sound with a high pitch.",
              vi: "Tiếng sấm có độ cao thấp (trầm); tiếng em bé khóc có độ cao cao (bổng)." }
          ], ideas: [1] },
          { q: [
            { en: "A guitar has strings. Which one is needed to make a sound from it? A it is made of wood; B its strings vibrate; C there is air inside it; D it has metal parts.",
              vi: "Đàn guitar có dây. Điều nào cần để đàn phát ra âm? A đàn làm bằng gỗ; B dây đàn dao động; C có không khí bên trong đàn; D đàn có bộ phận kim loại." },
            { en: "Zara plucks a guitar string. How can she make the sound louder? A pluck with more force; B pluck with less force; C tighten the string; D loosen the string.",
              vi: "Zara gảy một dây đàn. Làm sao để âm to hơn? A gảy mạnh hơn; B gảy nhẹ hơn; C căng dây hơn; D làm dây chùng hơn." },
            { en: "Some flying insects make a buzzing sound. Describe what causes it.",
              vi: "Một số côn trùng khi bay phát ra tiếng vo ve. Mô tả điều gì gây ra tiếng đó." }
          ] },

          { h: { en: "Sound waves", vi: "Sóng âm" } },
          { key: { en: "Sound travels from a vibrating object to your ears as a **sound wave**.",
                   vi: "Âm truyền từ vật dao động tới tai em dưới dạng **sóng âm (sound wave)**." }, ideas: [2] },

          { h: { en: "What is a sound wave?", vi: "Sóng âm là gì?" } },
          { key: { en: "In a sound wave the air **particles** vibrate backwards and forwards ==in time with the vibrating object==.",
                   vi: "Trong sóng âm, các **hạt (particles)** không khí dao động tiến – lùi ==cùng nhịp với vật dao động==." }, ideas: [3] },
          { pts: [
            { en: "Each time the object moves forward, it pushes the air in front of it forward.",
              vi: "Mỗi lần vật dịch về phía trước, nó đẩy không khí phía trước nó tiến lên." },
            { en: "Those particles vibrate and make the particles in front of them vibrate – this passes the sound wave on.",
              vi: "Các hạt đó dao động và làm các hạt phía trước chúng dao động – nhờ vậy sóng âm được truyền đi." },
            { en: "The particles move backwards and forwards along the direction the sound travels.",
              vi: "Các hạt dao động tiến – lùi dọc theo hướng âm truyền đi." }
          ], ideas: [2, 3] },
          { fig: { svg: figSoundWave, caption: { en: "A loudspeaker cone makes a sound wave that travels to your ear", vi: "Nón loa tạo ra sóng âm truyền tới tai em" }, wide: true } },
          { pts: [
            { en: "The **speed of sound** in air is about ==343 metres per second==: in one second, sound crosses about 343 m of air.",
              vi: "**Tốc độ truyền âm (speed of sound)** trong không khí khoảng ==343 mét mỗi giây==: trong một giây, âm đi được khoảng 343 m." }
          ], ideas: [4] },
          { pts: [
            { en: "The vibrations of very loud sounds can damage your ears – people working near aeroplanes wear ear protection.",
              vi: "Dao động của âm rất to có thể làm hại tai – người làm việc gần máy bay phải đeo thiết bị bảo vệ tai." },
            { en: "Very quiet sounds, like feathers landing on the floor, make vibrations too small for your ears to detect.",
              vi: "Âm rất nhỏ, như lông vũ rơi xuống sàn, tạo dao động quá nhỏ nên tai không nhận ra." },
            { en: "A sound of a certain pitch can cause damaging vibrations, even when it is not very loud.",
              vi: "Âm ở một độ cao nhất định có thể gây dao động có hại, kể cả khi nó không to lắm." }
          ], ideas: [6] },
          { pts: [
            { en: "Sound is a way of transferring energy (Topic 3.5): sound waves carry ==sound energy==.",
              vi: "Âm là một cách truyền năng lượng (Chủ đề 3.5): sóng âm mang ==năng lượng âm==." },
            { en: "When the vibration of the air reaches another object, that object starts to vibrate too.",
              vi: "Khi dao động của không khí tới một vật khác, vật đó cũng bắt đầu dao động." },
            { en: "The vibrations of a high-pitched sound can even break a glass.",
              vi: "Dao động của một âm cao (bổng) thậm chí có thể làm vỡ cốc thuỷ tinh." }
          ], ideas: [5] },
          { q: [
            { en: "Complete the sentence with current, wind, wave or stream: Sound travels through air as a sound … .",
              vi: "Hoàn thành câu với current, wind, wave hoặc stream: Âm truyền qua không khí dưới dạng sound … ." },
            { en: "Sofia watches TV; the sound crosses the room towards her. Which arrow shows how the air particles vibrate: up–down, round in a circle, back and forth along the sound's direction, or in a wavy line?",
              vi: "Sofia xem ti vi; âm truyền qua phòng tới chỗ bạn. Mũi tên nào chỉ cách các hạt không khí dao động: lên – xuống, quay tròn, tiến – lùi dọc hướng truyền âm, hay theo đường lượn sóng?" },
            { en: "Thunder can make objects in a room vibrate. Explain what causes this.",
              vi: "Tiếng sấm có thể làm đồ vật trong phòng rung. Giải thích vì sao." },
            { en: "A fly walking up a window makes vibrations with its feet. Explain why people cannot hear it.",
              vi: "Con ruồi bò lên cửa kính, chân nó tạo ra dao động. Giải thích vì sao người ta không nghe thấy." }
          ] },

          { h: { en: "Sound waves on the move", vi: "Sóng âm truyền đi" } },
          { key: { en: "Sound travels through anything that has particles: ==a gas, a liquid or a solid==.",
                   vi: "Âm truyền qua mọi thứ có hạt: ==chất khí, chất lỏng hoặc chất rắn==." }, ideas: [7] },
          { pts: [
            { en: "Tap a table while a partner listens: the sound reaches them through the air, a gas.",
              vi: "Gõ lên bàn trong khi bạn em lắng nghe: âm tới tai bạn qua không khí – một chất khí." },
            { en: "Then they put an ear on the table: now the sound comes through the table, a solid. Solids carry sound vibrations easily.",
              vi: "Rồi bạn áp tai lên bàn: lúc này âm truyền qua mặt bàn – một chất rắn. Chất rắn truyền dao động âm rất dễ." },
            { en: "Sound travels through liquids too: whales and dolphins communicate with sounds under water.",
              vi: "Âm cũng truyền qua chất lỏng: cá voi và cá heo giao tiếp với nhau bằng âm thanh dưới nước." },
            { en: "In all three, the wave moves the same way: it makes the particles vibrate backwards and forwards.",
              vi: "Ở cả ba loại chất, sóng truyền theo cùng một cách: làm các hạt dao động tiến – lùi." }
          ], ideas: [7] },
          { pts: [
            { en: "The substance a sound wave travels through is its **medium**. Solids, liquids and gases can all be a medium for sound.",
              vi: "Chất mà sóng âm truyền qua là **môi trường (medium)** của nó. Chất rắn, lỏng và khí đều có thể là môi trường truyền âm." }
          ], ideas: [8] },
          { fig: { svg: figMedia, caption: { en: "Sound travels through gases, liquids and solids – but not through a vacuum", vi: "Âm truyền qua chất khí, lỏng, rắn – nhưng không truyền qua chân không" }, wide: true } },

          { h: { en: "Vibrations in a vacuum", vi: "Dao động trong chân không" } },
          { key: { en: "Sound ==cannot travel in a **vacuum**==, because there are no particles there to vibrate.",
                   vi: "Âm ==không truyền được trong **chân không (vacuum)**==, vì ở đó không có hạt nào để dao động." }, ideas: [9] },
          { pts: [
            { en: "To hear a sound you need two things: a vibration to make it, and a medium with particles for the wave to travel through.",
              vi: "Muốn nghe được âm cần hai điều: một dao động tạo ra âm, và một môi trường có hạt để sóng truyền qua." }
          ], ideas: [8] },
          { pts: [
            { en: "A vacuum is a space with no particles (Topic 3.3), so nothing can vibrate to make a sound wave.",
              vi: "Chân không là khoảng không không có hạt (Chủ đề 3.3), nên chẳng có gì dao động để tạo sóng âm." },
            { en: "Space is a vacuum. If sound could cross it we would hear the Sun – scientists think as a high hum with louder, low sounds now and then.",
              vi: "Vũ trụ là chân không. Nếu âm truyền qua được, ta sẽ nghe thấy Mặt Trời – các nhà khoa học nghĩ đó là tiếng ù cao, thỉnh thoảng có tiếng trầm to hơn." }
          ], ideas: [9] },
          { fig: { svg: figBellJar, caption: { en: "With the air pumped out, the bell is seen vibrating but cannot be heard", vi: "Hút hết không khí: vẫn thấy chuông rung nhưng không nghe tiếng" } } },
          { pts: [
            { en: "Put an electric bell in a glass jar: you can see it vibrate and hear it ring.",
              vi: "Đặt một chuông điện trong bình thuỷ tinh: em thấy chuông rung và nghe tiếng chuông." },
            { en: "Pump the air out to make a vacuum: you still see the bell vibrating, but ==you cannot hear it==.",
              vi: "Hút không khí ra để tạo chân không: em vẫn thấy chuông rung, nhưng ==không nghe thấy tiếng==." }
          ], ideas: [9] },
          { q: [
            { en: "Which of these can sound travel through? Choose all the right answers: A solid; B liquid; C gas; D vacuum.",
              vi: "Âm truyền được qua những gì? Chọn tất cả đáp án đúng: A chất rắn; B chất lỏng; C chất khí; D chân không." },
            { en: "The Moon has no atmosphere. Astronauts there wore suits filled with air and worked close together, hammering and digging. Explain why they could NOT hear the work.",
              vi: "Mặt Trăng không có khí quyển. Các nhà du hành mặc bộ đồ chứa không khí, làm việc sát nhau, đóng búa và đào đất. Giải thích vì sao họ KHÔNG nghe thấy tiếng làm việc." },
            { en: "Science fiction films often show loud bangs when things explode in space. Would you really hear an explosion in space? Explain.",
              vi: "Phim khoa học viễn tưởng thường có tiếng nổ lớn khi có vụ nổ ngoài vũ trụ. Em có thật sự nghe được vụ nổ trong vũ trụ không? Giải thích." }
          ] },

          { h: { en: "Modelling sound waves", vi: "Mô hình sóng âm" } },
          { key: { en: "A slinky spring shows a sound wave: the wave runs along the spring, but ==each mark only moves back and forth==.",
                   vi: "Lò xo slinky mô phỏng sóng âm: sóng chạy dọc lò xo, nhưng ==mỗi dấu chỉ dao động tiến – lùi==." }, ideas: [10] },
          { pts: [
            { en: "Work in groups or as a class. You need a slinky spring (metal works better than plastic) and chalk or bits of paper.",
              vi: "Làm theo nhóm hoặc cả lớp. Cần một lò xo slinky (loại kim loại tốt hơn loại nhựa) và phấn hoặc mẩu giấy nhỏ." },
            { en: "1. Stretch the spring across a smooth, flat surface, such as a long bench or the floor.",
              vi: "1. Kéo dãn lò xo trên một mặt phẳng, nhẵn như ghế dài hoặc sàn nhà." },
            { en: "2. Mark some places on the spring with chalk or paper: each mark stands for a particle.",
              vi: "2. Đánh dấu vài chỗ trên lò xo bằng phấn hoặc giấy: mỗi dấu đại diện cho một hạt." },
            { en: "3. One person holds one end still. 4. Another moves the other end backwards and forwards to make a wave.",
              vi: "3. Một người giữ yên một đầu. 4. Người khác đẩy – kéo đầu kia tiến – lùi để tạo sóng trong lò xo." }
          ], ideas: [10] },
          { fig: { svg: figSlinky, caption: { en: "A slinky spring modelling a sound wave; the arrows point to chalk marks", vi: "Lò xo slinky mô phỏng sóng âm; các mũi tên chỉ vào dấu phấn" }, wide: true } },
          { q: [
            { en: "Which way does the wave in the spring move? Does the whole spring move that way?", vi: "Sóng trong lò xo truyền theo hướng nào? Cả lò xo có chuyển động theo hướng đó không?" },
            { en: "Which way do the marks (the particles) move?", vi: "Các dấu (các hạt) chuyển động theo hướng nào?" },
            { en: "What did the person holding the fixed end feel from the spring?", vi: "Người giữ đầu cố định cảm thấy gì từ lò xo?" }
          ] },

          { h: { en: "Sound and vibration", vi: "Âm và dao động" } },
          { key: { en: "A string telephone tests whether sound ==needs vibrations to travel==.",
                   vi: "Điện thoại dây giúp kiểm tra xem âm có ==cần dao động để truyền đi== hay không." }, ideas: [11] },
          { pts: [
            { en: "Work in threes. You need 2 paper cups, a sharp object, a string long enough to cross the room, and scissors.",
              vi: "Làm theo nhóm ba. Cần 2 cốc giấy, một vật nhọn, sợi dây đủ dài để đi qua lớp học, và kéo." },
            { en: "Safety: take care making a small hole in the bottom of each cup with the sharp object.",
              vi: "An toàn: cẩn thận khi dùng vật nhọn chọc một lỗ nhỏ ở đáy mỗi cốc." },
            { en: "1–2. Thread the string through the holes, open ends of the cups facing away from each other; tie a knot inside each cup.",
              vi: "1–2. Luồn dây qua các lỗ, miệng hai cốc quay ra xa nhau; thắt nút bên trong mỗi cốc." }
          ], ideas: [11] },
          { fig: { svg: figPhone, photo: {"src": "img/s7/p6-phone.webp", "w": 1000, "h": 468, "by": "DAIMANdald", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:HKMH_香港玩具傳奇_Legend_of_Hong_Kong_Toys_香港歷史博物館_HK_Museum_of_History_March_2017_IX1_paper_cup_telephone.jpg", "labels": [{"en": "paper cup", "vi": "cốc giấy", "at": [12, 55], "to": [12, 86]}, {"en": "paper cup", "vi": "cốc giấy", "at": [40, 50], "to": [40, 86]}, {"en": "string", "vi": "sợi dây", "at": [75, 60], "to": [80, 24]}]}, caption: { en: "A string telephone", vi: "Điện thoại dây" }, wide: true } },
          { pts: [
            { en: "3–6. Pull the string tight. The speaker holds a cup over the mouth, the listener a cup over the ear.",
              vi: "3–6. Kéo căng dây. Người nói úp cốc vào miệng, người nghe áp cốc vào tai." },
            { en: "7. Speak as quietly as you can, so the listener hears you through the string.",
              vi: "7. Nói thật nhỏ, để người nghe nghe được tiếng em qua sợi dây." },
            { en: "8. Let the string go slack and say the same thing ==with the same loudness==.",
              vi: "8. Để dây chùng rồi nói lại đúng câu đó ==với cùng độ to==." },
            { en: "9–10. Pull it tight again while the third person grips it, in the middle and then in other places; say it again.",
              vi: "9–10. Kéo căng lại trong khi người thứ ba nắm dây, ở giữa rồi ở các chỗ khác; nói lại câu đó." }
          ], ideas: [11] },
          { q: [
            { en: "What does the sound wave pass through between the cups?", vi: "Sóng âm truyền qua cái gì giữa hai cốc?" },
            { en: "What was different when the string was tight and when it was slack?", vi: "Khi dây căng và khi dây chùng, em nghe khác nhau thế nào?" },
            { en: "What happened when the string was gripped in the middle? Did the place it was gripped make any difference?", vi: "Điều gì xảy ra khi dây bị nắm ở giữa? Vị trí nắm có làm âm khác đi không?" },
            { en: "What can you conclude from your observations?", vi: "Em rút ra kết luận gì từ những quan sát này?" },
            { en: "It is very hard to speak with the same loudness every time. Suggest an improvement to make this a fair test.", vi: "Rất khó nói với cùng độ to mỗi lần. Đề xuất một cải tiến để thí nghiệm công bằng." }
          ] }
        ]
      },

      // ======================= 6.2 Reflections of sound =======================
      "6.2": {
        defs: {
          "property": { en: "something that a thing (or every thing of one kind) always has or does; being reflected is a property of all waves", vi: "đặc điểm mà một vật (hoặc mọi vật cùng loại) luôn có; bị phản xạ là một tính chất của mọi loại sóng" },
          "reflected": { en: "bounced back off a surface, like a ball off a wall", vi: "bị bật trở lại khi gặp một bề mặt, như quả bóng nảy lại khi gặp tường" },
          "effect on the sound": { en: "a change to a sound – for example an echo makes a clap seem to last longer", vi: "sự thay đổi của âm – ví dụ tiếng vang làm tiếng vỗ tay như kéo dài hơn" },
          "echo": { en: "a sound wave that has been reflected from a surface and is heard after the first sound", vi: "sóng âm bị phản xạ từ một bề mặt và được nghe thấy sau âm ban đầu" },
          "unwanted": { en: "not wanted, because it causes a problem – like echoes that spoil a music recording", vi: "không ai muốn có, vì gây rắc rối – như tiếng vang làm hỏng bản thu âm nhạc" }
        },
        blocks: [
          { h: { en: "Reflections", vi: "Sự phản xạ" } },
          { key: { en: "Every wave has the **property** that it can be **reflected** from surfaces – so ==sound waves bounce back== too.",
                   vi: "Mọi sóng đều có **tính chất (property)** là có thể **bị phản xạ (reflected)** trên bề mặt – nên ==sóng âm cũng bật trở lại==." }, ideas: [0] },
          { pts: [
            { en: "Reflection is like bouncing a ball off a wall: the wave comes back, just as the ball does.",
              vi: "Phản xạ giống như ném quả bóng vào tường: sóng quay trở lại, giống quả bóng." },
            { en: "The only difference: gravity pulls a ball, but ==a wave is not affected by gravity==.",
              vi: "Khác biệt duy nhất: trọng lực kéo quả bóng, còn ==sóng không chịu ảnh hưởng của trọng lực==." },
            { en: "So a sound wave travelling towards a wall hits it and comes back.",
              vi: "Vì vậy sóng âm đi tới bức tường sẽ đập vào tường rồi quay trở lại." }
          ], ideas: [0] },
          { pts: [
            { en: "Sound waves reflect best from large, smooth, flat surfaces.",
              vi: "Sóng âm phản xạ tốt nhất trên các bề mặt lớn, nhẵn và phẳng." },
            { en: "Glass, tiles, flat metal and smooth concrete reflect sound well – and so does an empty room with flat walls.",
              vi: "Kính, gạch men, kim loại phẳng và bê tông nhẵn phản xạ âm tốt – một căn phòng trống có tường phẳng cũng vậy." }
          ], ideas: [1] },
          { pts: [
            { en: "Stand between two flat walls (an empty room works) and clap your hands once.",
              vi: "Đứng giữa hai bức tường phẳng (trong phòng trống cũng được) và vỗ tay một lần." },
            { en: "You hear a strange **effect on the sound** – the sound is changed: the clap seems to last longer, then fades away.",
              vi: "Em nghe thấy một **tác động lên âm (effect on the sound)** lạ – âm bị thay đổi: tiếng vỗ như kéo dài hơn rồi tắt dần." },
            { en: "The clap makes a sound wave that spreads out from your hands in all directions; at each wall it is reflected back.",
              vi: "Tiếng vỗ tay tạo sóng âm lan ra từ hai bàn tay theo mọi hướng; tới mỗi bức tường, nó bị phản xạ trở lại." },
            { en: "A reflected sound wave is called an **echo**.",
              vi: "Sóng âm bị phản xạ gọi là **tiếng vang (echo)**." }
          ], ideas: [2] },

          { h: { en: "Useful echoes", vi: "Tiếng vang có ích" } },
          { key: { en: "Echoes can be useful: from ==how long an echo takes to return==, you can find where things are.",
                   vi: "Tiếng vang có thể có ích: từ ==thời gian tiếng vang quay về==, ta tìm được vị trí của các vật." }, ideas: [3, 4] },
          { pts: [
            { en: "A bat hunting insects makes a sound; the sound wave reflects off an insect – there is an echo.",
              vi: "Con dơi săn côn trùng phát ra âm; sóng âm phản xạ khi gặp một con côn trùng – tạo ra tiếng vang." },
            { en: "From the time the echo takes to reach it, and the direction it comes from, the bat works out where the insect is.",
              vi: "Từ thời gian tiếng vang quay về và hướng tiếng vang tới, dơi xác định được con côn trùng ở đâu." }
          ], ideas: [3] },
          { fig: { svg: figBat, caption: { en: "The bat's sound (thin lines) echoes off the insect (thick lines)", vi: "Âm của dơi (nét mảnh) phản xạ từ côn trùng (nét đậm)" } } },
          { pts: [
            { en: "A boat sends a sound from its bottom; it travels through the water and reflects off the solid ground.",
              vi: "Con tàu phát âm từ đáy tàu; âm truyền qua nước rồi phản xạ khi gặp nền đất rắn." },
            { en: "The echo comes back to the boat; the time it takes is used to work out ==the depth of the water==.",
              vi: "Tiếng vang quay về tàu; thời gian nó đi được dùng để tính ==độ sâu của nước==." }
          ], ideas: [4] },
          { fig: { svg: figBoat, caption: { en: "A boat using an echo to find the depth of the water", vi: "Con tàu dùng tiếng vang để đo độ sâu của nước" } } },
          { pts: [
            { en: "Notice: the sound goes from the object to the reflecting surface and back, so it travels ==double the distance== between them.",
              vi: "Chú ý: âm đi từ vật tới bề mặt phản xạ rồi quay lại, nên quãng đường âm đi ==gấp đôi khoảng cách== giữa chúng." },
            { en: "You can see this in the pictures of the bat and of the boat.",
              vi: "Em có thể thấy điều này trong hình con dơi và hình con tàu." }
          ], ideas: [5] },
          { pts: [
            { en: "Echoes can also make pictures inside the body: sounds sent into a mother's body echo back out to make an image of her unborn baby.",
              vi: "Tiếng vang còn giúp tạo hình ảnh bên trong cơ thể: âm truyền vào cơ thể người mẹ phản xạ ra ngoài, tạo hình ảnh em bé trong bụng." }
          ], ideas: [4] },

          { h: { en: "Unwanted echoes", vi: "Tiếng vang không mong muốn" } },
          { key: { en: "Sometimes echoes are **unwanted**: they spoil recordings and make voices unclear.",
                   vi: "Đôi khi tiếng vang là **không mong muốn (unwanted)**: chúng làm hỏng bản thu và làm giọng nói không rõ." }, ideas: [6, 7] },
          { pts: [
            { en: "When music is recorded, a note played once repeats with an echo – that spoils the recording.",
              vi: "Khi thu âm nhạc, một nốt chỉ chơi một lần lại lặp lại do tiếng vang – làm hỏng bản thu." },
            { en: "A room with large flat walls gives many echoes.",
              vi: "Căn phòng có tường phẳng, rộng sẽ có nhiều tiếng vang." },
            { en: "Covering the walls with shapes stops the echoes, so music can be recorded ==without echoes==.",
              vi: "Gắn các khối hình lên tường sẽ ngăn tiếng vang, nhờ vậy có thể thu âm nhạc ==không bị vang==." }
          ], ideas: [6] },
          { pts: [
            { en: "In a theatre the audience must hear the voices on the stage; echoes would make them unclear.",
              vi: "Trong nhà hát, khán giả cần nghe rõ giọng nói trên sân khấu; tiếng vang sẽ làm giọng nói không rõ." },
            { en: "So theatres are designed to stop echoes: they usually have no large flat surfaces.",
              vi: "Vì vậy nhà hát được thiết kế để ngăn tiếng vang: thường không có bề mặt phẳng lớn." }
          ], ideas: [7] },
          { q: [
            { en: "Which describes what happens to a sound to make an echo? A its pitch goes up; B its pitch goes down; C it is reflected; D it gets louder.",
              vi: "Câu nào mô tả điều xảy ra với âm để tạo tiếng vang? A độ cao tăng; B độ cao giảm; C âm bị phản xạ; D âm to hơn." },
            { en: "Which gives the best echo in a room (all the same area)? A soft curtains; B a glass window; C thick carpet; D a wool blanket.",
              vi: "Thứ nào (cùng diện tích) tạo tiếng vang rõ nhất trong phòng? A rèm mềm; B cửa kính; C thảm dày; D chăn len." },
            { en: "Arun hears the same concert in two theatres: A is a plain hall with flat walls, B has curved balconies and many shapes. He says B sounded better. Use the pictures to explain why.",
              vi: "Arun nghe cùng một buổi hoà nhạc ở hai nhà hát: A là hội trường tường phẳng, B có ban công cong và nhiều khối hình. Bạn nói B nghe hay hơn. Dựa vào hình, giải thích vì sao." },
            { en: "Zara practises drums in an empty room. What could she put on the walls to stop echoes? A flat wood sheets; B shiny metal sheets; C soft thick curtains; D large flat mirrors.",
              vi: "Zara tập trống trong một phòng trống. Bạn có thể gắn gì lên tường để ngăn tiếng vang? A tấm gỗ phẳng; B tấm kim loại bóng; C rèm dày, mềm; D gương phẳng lớn." }
          ] },
          { pts: [
            { en: "Extension (you meet this formula in Stage 8): distance = speed × time.",
              vi: "Mở rộng (em sẽ học công thức này ở lớp 8): quãng đường = tốc độ × thời gian." },
            { en: "A fishing boat sends a sound to some fish; the echo returns after 0.2 s. Sound travels at 1500 m/s in water.",
              vi: "Một tàu cá phát âm tới đàn cá; tiếng vang quay về sau 0,2 s. Âm truyền trong nước với tốc độ 1500 m/s." }
          ], ideas: [8] },
          { q: [
            { en: "Calculate the distance from the boat to the fish. Remember: in 0.2 s the sound goes to the fish ==and back again==.",
              vi: "Tính khoảng cách từ tàu tới đàn cá. Nhớ rằng: trong 0,2 s âm đi tới đàn cá ==rồi quay lại==." }
          ] },

          { h: { en: "Modelling echo location", vi: "Mô hình định vị bằng tiếng vang" } },
          { key: { en: "Bats and dolphins use echo location to find food; here ==light and a hidden mirror== model it.",
                   vi: "Dơi và cá heo dùng tiếng vang để tìm thức ăn; ở đây ==ánh sáng và một chiếc gương giấu kín== mô phỏng điều đó." }, ideas: [9] },
          { pts: [
            { en: "You need: a small flat mirror that can stand upright, a flashlight or ray box, a card that covers the mirror, and four supports.",
              vi: "Cần: một gương phẳng nhỏ dựng đứng được, đèn pin hoặc hộp tạo tia, một tấm bìa che được gương, và bốn vật kê." },
            { en: "Learner A: stand the mirror up on a desk without your partner seeing, then support the card over it so it is hidden.",
              vi: "Bạn A: dựng gương trên bàn mà không để bạn kia thấy, rồi kê tấm bìa che kín gương." },
            { en: "Learner B: look from above and use the light to find where the mirror is, and which way it faces. Then swap roles.",
              vi: "Bạn B: nhìn từ trên xuống, dùng đèn để tìm vị trí của gương và hướng gương quay. Sau đó đổi vai." }
          ], ideas: [9] },
          { fig: { svg: figMirror, caption: { en: "Modelling echo location: the light stands for the sound of the bat or dolphin", vi: "Mô hình định vị bằng tiếng vang: ánh sáng thay cho âm của dơi hay cá heo" }, wide: true } },
          { q: [
            { en: "In this model the light stands for the sound made by the dolphin or bat. What does the mirror stand for?", vi: "Trong mô hình, ánh sáng thay cho âm do cá heo hay dơi phát ra. Chiếc gương thay cho cái gì?" },
            { en: "List the strengths and the limitations of this model of echo location.", vi: "Liệt kê điểm mạnh và hạn chế của mô hình định vị bằng tiếng vang này." }
          ] },

          { h: { en: "How is sound reflected?", vi: "Âm phản xạ như thế nào?" } },
          { key: { en: "Investigate reflection with two tubes: find where the second tube ==hears the sound loudest==.",
                   vi: "Khảo sát sự phản xạ bằng hai ống: tìm vị trí ống thứ hai ==nghe âm to nhất==." }, ideas: [10, 11] },
          { pts: [
            { en: "Groups of two or three. You need 2 tubes, a mobile phone, a large sheet of paper and a hard reflecting surface (plastic, metal or a tile).",
              vi: "Nhóm 2–3 bạn. Cần 2 ống, một điện thoại, một tờ giấy lớn và một bề mặt phản xạ cứng (nhựa, kim loại hoặc gạch men)." },
            { en: "Also a piece of wood as a barrier, and something soft (foam or polystyrene) as a second reflecting surface.",
              vi: "Thêm một miếng gỗ làm vách ngăn, và một vật mềm (xốp hoặc polystyrene) làm bề mặt phản xạ thứ hai." },
            { en: "1–3. Set the phone to a quiet sound, put it at one end of a tube, point the tube at the surface and mark its position.",
              vi: "1–3. Cho điện thoại phát âm nhỏ, đặt ở một đầu ống, hướng ống vào bề mặt phản xạ và đánh dấu vị trí ống." },
            { en: "4. Put the second tube with one end close to the reflecting surface and close to the first tube.",
              vi: "4. Đặt ống thứ hai sao cho một đầu sát bề mặt phản xạ và sát ống thứ nhất." }
          ], ideas: [10] },
          { fig: { svg: figTubes, caption: { en: "The two-tube investigation, seen from above", vi: "Thí nghiệm hai ống, nhìn từ trên xuống" }, wide: true } },
          { pts: [
            { en: "5–6. Listen at the end of the second tube; turn it until the phone sounds loudest, and mark its position.",
              vi: "5–6. Áp tai vào đầu ống thứ hai; xoay ống tới khi nghe điện thoại to nhất, rồi đánh dấu vị trí." },
            { en: "7–8. Repeat with the first tube in a different position. If there is time, change the reflecting surface.",
              vi: "7–8. Làm lại với ống thứ nhất ở vị trí khác. Nếu còn thời gian, thay bề mặt phản xạ." }
          ], ideas: [11] },
          { q: [
            { en: "Describe any trend or pattern in the positions of the tubes.", vi: "Mô tả xu hướng hay quy luật em nhận thấy ở vị trí của hai ống." },
            { en: "What did you observe when you changed the reflecting surface? If you had no time, suggest one surface good and one bad for reflecting sound.", vi: "Em quan sát được gì khi thay bề mặt phản xạ? Nếu không kịp, hãy nêu một bề mặt phản xạ âm tốt và một bề mặt phản xạ âm kém." },
            { en: "This investigation can be difficult. What did you find hard? Suggest improvements to make it easier and the results better.", vi: "Thí nghiệm này có thể khó. Em thấy khó ở đâu? Đề xuất cải tiến để làm dễ hơn và kết quả tốt hơn." }
          ] }
        ]
      },

      // ======================= 6.3 Structure of the Earth =======================
      "6.3": {
        defs: {
          "crust": { en: "the thin outer layer of the Earth, made of solid rock", vi: "lớp ngoài cùng, mỏng của Trái Đất, làm bằng đá rắn" },
          "mantle": { en: "the thick layer under the crust: very hot rock that can flow very slowly", vi: "lớp dày nằm dưới vỏ Trái Đất: đá rất nóng, có thể chảy rất chậm" },
          "molten": { en: "melted: turned into a liquid by great heat", vi: "nóng chảy: bị nhiệt độ rất cao làm thành chất lỏng" },
          "core": { en: "the centre of the Earth, made of iron and nickel: a molten outer core and a solid inner core", vi: "phần trung tâm Trái Đất, bằng sắt và niken: lõi ngoài nóng chảy và lõi trong rắn" },
          "continental": { en: "to do with the continents, the large areas of land on the Earth", vi: "thuộc về lục địa – những vùng đất rộng lớn trên Trái Đất" },
          "drift": { en: "to move slowly from one place to another", vi: "di chuyển chậm từ chỗ này sang chỗ khác" },
          "continental drift": { en: "the idea that the continents were once joined and have slowly moved apart over millions of years", vi: "ý tưởng rằng các lục địa từng nối liền và đã dần trôi xa nhau qua hàng triệu năm" },
          "tectonic plates": { en: "the huge pieces that the Earth's crust is broken into; they move very slowly", vi: "những mảng khổng lồ mà vỏ Trái Đất bị chia thành; chúng di chuyển rất chậm" },
          "magma": { en: "molten (melted) rock underground", vi: "đá nóng chảy ở dưới lòng đất" }
        },
        blocks: [
          { h: { en: "What do we know about the Earth?", vi: "Chúng ta biết gì về Trái Đất?" } },
          { key: { en: "The Earth has layers – crust, mantle and core – and its continents have ==slowly drifted apart==.",
                   vi: "Trái Đất có nhiều lớp – vỏ, manti và lõi – và các lục địa của nó đã ==dần trôi xa nhau==." }, ideas: [0] },
          { pts: [
            { en: "Scientists have worked out that the Earth is about ==4500 million years old== (4.5 billion years).",
              vi: "Các nhà khoa học đã tính ra Trái Đất khoảng ==4500 triệu năm tuổi== (4,5 tỉ năm)." },
            { en: "They have also worked out what is inside it.",
              vi: "Họ cũng đã tìm ra bên trong Trái Đất có gì." }
          ], ideas: [0] },
          { pts: [
            { en: "**Crust**: the outer layer of solid rock.",
              vi: "**Vỏ Trái Đất (crust)**: lớp đá rắn ở ngoài cùng." },
            { en: "**Mantle**: just under the crust – very hot rock that can flow.",
              vi: "**Lớp manti (mantle)**: ngay dưới vỏ – đá rất nóng, có thể chảy." },
            { en: "The book calls the mantle molten rock. In fact it is ==mostly solid rock that flows very, very slowly==.",
              vi: "Sách gọi lớp manti là đá nóng chảy. Thực ra nó ==chủ yếu là đá rắn, chảy cực kì chậm==." }
          ], ideas: [1, 2] },
          { pts: [
            { en: "**Core**: the centre of the Earth, made of the metals iron and nickel.",
              vi: "**Lõi (core)**: phần trung tâm Trái Đất, làm bằng kim loại sắt và niken." },
            { en: "The outer core is **molten** (melted metal); the inner core is solid.",
              vi: "Lõi ngoài **nóng chảy (molten)** (kim loại lỏng); lõi trong ở thể rắn." }
          ], ideas: [3] },
          { fig: { svg: figLayers, caption: { en: "Inside the Earth (the layers are not drawn to scale)", vi: "Bên trong Trái Đất (độ dày các lớp không đúng tỉ lệ)" }, wide: true } },
          { pts: [
            { en: "The rocks of the crust contain both metals and non-metals.",
              vi: "Đá của vỏ Trái Đất chứa cả kim loại và phi kim." },
            { en: "The most common elements are oxygen (nearly half), then silicon, aluminium, iron and calcium.",
              vi: "Các nguyên tố phổ biến nhất là oxygen (gần một nửa), rồi đến silicon, nhôm, sắt và calcium." }
          ], ideas: [4] },
          { fig: { svg: figPie, caption: { en: "The most common elements in the Earth's crust (approximate)", vi: "Các nguyên tố phổ biến nhất trong vỏ Trái Đất (gần đúng)" } } },
          { q: [
            { en: "Name the part of the Earth that forms its centre.", vi: "Nêu tên phần tạo nên trung tâm Trái Đất." },
            { en: "Name the metals found in this part.", vi: "Nêu tên các kim loại có trong phần đó." },
            { en: "Name the most common non-metal in the Earth's crust.", vi: "Nêu tên phi kim phổ biến nhất trong vỏ Trái Đất." },
            { en: "Name the most common metal in the Earth's crust.", vi: "Nêu tên kim loại phổ biến nhất trong vỏ Trái Đất." }
          ] },
          { pts: [
            { en: "People used to think the Earth was only a few thousand years old and had never changed.",
              vi: "Ngày xưa người ta nghĩ Trái Đất chỉ mới vài nghìn năm tuổi và chưa bao giờ thay đổi." },
            { en: "In 1912 a German scientist, Alfred Wegener, suggested that millions of years ago all the land was one big continent.",
              vi: "Năm 1912, nhà khoa học người Đức Alfred Wegener cho rằng hàng triệu năm trước, toàn bộ đất liền là một lục địa lớn." },
            { en: "Over millions of years it broke up and the pieces moved slowly apart. This idea is called **continental** **drift**.",
              vi: "Qua hàng triệu năm, nó vỡ ra và các mảnh dần rời xa nhau. Ý tưởng này gọi là **trôi dạt lục địa (continental drift)**." }
          ], ideas: [0, 5] },
          { pts: [
            { en: "Wegener's evidence 1: the shapes of the continents fit together like puzzle pieces.",
              vi: "Bằng chứng 1 của Wegener: hình dạng các lục địa khớp với nhau như các mảnh ghép." },
            { en: "Evidence 2: the types of rock on different continents match up where they fit together.",
              vi: "Bằng chứng 2: các loại đá trên những lục địa khác nhau khớp nhau ở chỗ ghép." },
            { en: "Evidence 3: the fossils on different continents match up where they fit together.",
              vi: "Bằng chứng 3: hoá thạch trên những lục địa khác nhau khớp nhau ở chỗ ghép." },
            { en: "But Wegener ==could not explain how continents could move==, so not everyone believed him.",
              vi: "Nhưng Wegener ==không giải thích được vì sao lục địa di chuyển==, nên không phải ai cũng tin ông." }
          ], ideas: [6, 7] },
          { pts: [
            { en: "225 million years ago: one continent, called Pangea.",
              vi: "225 triệu năm trước: một lục địa duy nhất, gọi là Pangea." },
            { en: "150 million years ago: two large land masses – Laurasia in the north, Gondwana in the south.",
              vi: "150 triệu năm trước: hai khối đất lớn – Laurasia ở phía bắc, Gondwana ở phía nam." },
            { en: "100 million years ago: North and South America, Africa, Europe, Asia, India, Australia and Antarctica are moving apart.",
              vi: "100 triệu năm trước: Bắc Mỹ, Nam Mỹ, châu Phi, châu Âu, châu Á, Ấn Độ, Úc và Nam Cực đang tách xa nhau." },
            { en: "Today: the continents are where we see them on a world map.",
              vi: "Ngày nay: các lục địa nằm ở vị trí như trên bản đồ thế giới." }
          ], ideas: [8] },
          { fig: { svg: figDrift, caption: { en: "The continents have drifted apart over a very long time (simplified)", vi: "Các lục địa đã trôi xa nhau qua thời gian rất dài (giản lược)" }, wide: true } },
          { pts: [
            { en: "We now know that the Earth's crust is made of large **tectonic plates**.",
              vi: "Ngày nay ta biết vỏ Trái Đất gồm những **mảng kiến tạo (tectonic plates)** lớn." },
            { en: "Plates under the oceans are oceanic plates; plates that form the continents are continental plates.",
              vi: "Mảng nằm dưới đại dương là mảng đại dương; mảng tạo nên lục địa là mảng lục địa." },
            { en: "A plate map shows their edges: the Pacific, Eurasian, African, North and South American, Indo-Australian, Antarctic plates and more.",
              vi: "Bản đồ các mảng cho thấy ranh giới của chúng: mảng Thái Bình Dương, Á – Âu, châu Phi, Bắc Mỹ, Nam Mỹ, Ấn – Úc, Nam Cực và các mảng khác." }
          ], ideas: [9] },
          { pts: [
            { en: "The plates move slowly over the hot rock beneath them – ==this is how continental drift happens==.",
              vi: "Các mảng di chuyển chậm trên lớp đá nóng bên dưới – ==đó là cách các lục địa trôi dạt==." },
            { en: "The book calls the rock under the plates **magma**, liquid rock. Really, magma is rock that has melted; most of the mantle is solid.",
              vi: "Sách gọi lớp đá dưới các mảng là **magma (magma)**, đá lỏng. Thực ra magma là đá đã nóng chảy; phần lớn lớp manti ở thể rắn." },
            { en: "The plates move only about ==4 cm a year== – about as fast as your fingernails grow.",
              vi: "Các mảng chỉ di chuyển khoảng ==4 cm mỗi năm== – gần bằng tốc độ móng tay em mọc." }
          ], ideas: [10] },
          { fig: { svg: figPlates, caption: { en: "Tectonic plates move very slowly on the mantle", vi: "Các mảng kiến tạo di chuyển rất chậm trên lớp manti" }, wide: true } },
          { q: [
            { en: "What evidence did Wegener have for his idea of continental drift?", vi: "Wegener có những bằng chứng nào cho ý tưởng trôi dạt lục địa?" },
            { en: "Why did some people reject his idea?", vi: "Vì sao một số người bác bỏ ý tưởng của ông?" },
            { en: "Which tectonic plate do you live on?", vi: "Em sống trên mảng kiến tạo nào?" },
            { en: "What causes the tectonic plates to move?", vi: "Điều gì làm các mảng kiến tạo di chuyển?" }
          ] },

          { h: { en: "Drifting plates", vi: "Các mảng trôi dạt" } },
          { key: { en: "Model continental drift with ==pieces of polystyrene on gently heated water==.",
                   vi: "Mô phỏng sự trôi dạt lục địa bằng ==các mẩu polystyrene trên nước được đun nóng nhẹ==." }, ideas: [11] },
          { pts: [
            { en: "You need: pieces of polystyrene, water, a large heat-proof dish, and something to heat the water, such as a Bunsen burner or hot plate.",
              vi: "Cần: vài mẩu polystyrene, nước, một đĩa lớn chịu nhiệt, và dụng cụ đun nước như đèn Bunsen hoặc bếp điện." },
            { en: "Safety: take care when heating the water – ==the dish may get very hot==.",
              vi: "An toàn: cẩn thận khi đun nước – ==đĩa có thể rất nóng==." },
            { en: "1. Pour some water into the dish. 2. Put the polystyrene pieces on it and wait until they stop moving.",
              vi: "1. Đổ ít nước vào đĩa. 2. Thả các mẩu polystyrene lên và chờ tới khi chúng đứng yên." },
            { en: "3. Heat the water gently. 4. Watch what happens.",
              vi: "3. Đun nóng nước từ từ. 4. Quan sát điều xảy ra." }
          ], ideas: [11] },
          { fig: { svg: figDish, caption: { en: "Drifting plates: polystyrene on water over a hot plate", vi: "Các mảng trôi dạt: polystyrene trên nước, đặt trên bếp điện" } } },
          { q: [
            { en: "In your model, what is represented by a) the polystyrene, b) the heat source, c) the water?", vi: "Trong mô hình của em, cái gì được thể hiện bởi a) mẩu polystyrene, b) nguồn nhiệt, c) nước?" },
            { en: "Explain the strengths and weaknesses of this model of continental drift.", vi: "Giải thích điểm mạnh và điểm yếu của mô hình trôi dạt lục địa này." }
          ] }
        ]
      },

      // ======================= 6.4 Changes in the Earth =======================
      "6.4": {
        defs: {
          "plate boundaries": { en: "the places where tectonic plates meet", vi: "những nơi các mảng kiến tạo gặp nhau" },
          "geological change": { en: "a change to the Earth's rocks and land, such as new mountains, volcanoes or earthquakes; it can be very slow or sudden", vi: "sự thay đổi của đá và mặt đất, như núi mới, núi lửa hay động đất; có thể rất chậm hoặc đột ngột" },
          "subduction": { en: "when two plates move together and one slides underneath the other, down into the mantle", vi: "khi hai mảng xô vào nhau và một mảng trượt xuống dưới mảng kia, chìm vào lớp manti" },
          "lava": { en: "liquid rock that has come out on the Earth's surface", vi: "đá lỏng đã trào lên mặt đất" },
          "volcano": { en: "an opening in the Earth's crust where lava, ash and gas come out; layers of lava and ash build it into a mountain", vi: "chỗ mở trên vỏ Trái Đất, nơi dung nham, tro và khí phun ra; các lớp dung nham và tro bồi thành núi" },
          "earthquake": { en: "a sudden, violent shaking of the ground when stuck plates suddenly slip", vi: "sự rung chuyển mạnh, đột ngột của mặt đất khi các mảng đang dính nhau bỗng trượt đi" },
          "fold mountains": { en: "mountains made when plates push together and rock layers crumple and fold upwards", vi: "núi hình thành khi các mảng xô vào nhau làm các lớp đá nhăn lại và uốn nếp lên cao" },
          "active": { en: "an active volcano may erupt at any time", vi: "núi lửa đang hoạt động có thể phun trào bất cứ lúc nào" },
          "inactive": { en: "an inactive volcano has not erupted for a very long time (also called dormant)", vi: "núi lửa không hoạt động đã rất lâu không phun trào (còn gọi là núi lửa ngủ)" },
          "dormant": { en: "'sleeping': a dormant volcano has not erupted for a very long time, but it could again", vi: "“đang ngủ”: núi lửa ngủ đã rất lâu không phun, nhưng vẫn có thể phun lại" },
          "extinct": { en: "an extinct volcano will not erupt again", vi: "núi lửa đã tắt sẽ không phun trào nữa" },
          "magnitude": { en: "the size or strength of an earthquake", vi: "độ lớn hay cường độ của một trận động đất" }
        },
        blocks: [
          { h: { en: "Geological change", vi: "Biến đổi địa chất" } },
          { key: { en: "Where tectonic plates meet – at **plate boundaries** – the land keeps changing, because ==the plates are always moving==.",
                   vi: "Nơi các mảng kiến tạo gặp nhau – ở **ranh giới mảng (plate boundaries)** – mặt đất luôn thay đổi, vì ==các mảng luôn di chuyển==." }, ideas: [0] },
          { pts: [
            { en: "This **geological change** can be very slow, taking millions of years.",
              vi: "**Biến đổi địa chất (geological change)** này có thể rất chậm, kéo dài hàng triệu năm." },
            { en: "Or it can be very sudden and violent.",
              vi: "Hoặc có thể rất đột ngột và dữ dội." }
          ], ideas: [0] },
          { pts: [
            { en: "Around the edge of the Pacific Ocean there are many plate boundaries.",
              vi: "Quanh rìa Thái Bình Dương có rất nhiều ranh giới mảng." },
            { en: "Many volcanoes erupt and many earthquakes happen there, so the area is called the ==Pacific Ring of Fire==.",
              vi: "Ở đó có nhiều núi lửa phun trào và nhiều trận động đất, nên vùng này được gọi là ==Vành đai lửa Thái Bình Dương==." }
          ], ideas: [1] },
          { fig: { svg: figRing, caption: { en: "The Pacific Ring of Fire (simplified)", vi: "Vành đai lửa Thái Bình Dương (giản lược)" }, wide: true } },

          { h: { en: "Movement of plates", vi: "Sự chuyển động của các mảng" } },
          { key: { en: "Moving plates make ==three types of plate boundary==: moving together, moving apart and sliding past.",
                   vi: "Các mảng chuyển động tạo nên ==ba kiểu ranh giới mảng==: xô vào nhau, tách xa nhau và trượt qua nhau." }, ideas: [2] },
          { pts: [
            { en: "Plates moving together: one plate may slide underneath the other. This is called **subduction**.",
              vi: "Mảng xô vào nhau: một mảng có thể trượt xuống dưới mảng kia. Hiện tượng này gọi là **sự hút chìm (subduction)**." },
            { en: "The rocks of the crust melt as they go down into the mantle, and become part of the mantle.",
              vi: "Đá của vỏ Trái Đất nóng chảy khi đi xuống lớp manti, và trở thành một phần của lớp manti." }
          ], ideas: [3] },
          { fig: { svg: figTogether, caption: { en: "Plates moving together", vi: "Mảng xô vào nhau" } } },
          { pts: [
            { en: "Plates moving apart: as they drift away from each other they become too thin, then break and crack.",
              vi: "Mảng tách xa nhau: khi trôi ra xa nhau, chúng mỏng dần, rồi vỡ và nứt ra." },
            { en: "**Lava** (liquid rock) erupts from the mantle and hardens into ==new crust with new rocks==. This makes a **volcano**.",
              vi: "**Dung nham (lava)** (đá lỏng) phun lên từ lớp manti và đông cứng thành ==vỏ mới với đá mới==. Điều này tạo nên **núi lửa (volcano)**." }
          ], ideas: [4] },
          { fig: { svg: figApart, photo: {"src": "img/s7/p6-rift.webp", "w": 1000, "h": 534, "by": "Olga Ernst", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Almannagjá_rift_at_Þingvellir_National_Park.jpg", "labels": [{"en": "crack: plates move apart", "vi": "vết nứt: hai mảng tách ra", "at": [50, 66], "to": [42, 90]}, {"en": "lava rock (basalt)", "vi": "đá dung nham (bazan)", "at": [20, 55], "to": [20, 38]}]}, caption: { en: "Plates moving apart", vi: "Mảng tách xa nhau" } } },
          { pts: [
            { en: "Plates sliding past: the plates are huge and heavy, so there is a lot of friction between them.",
              vi: "Mảng trượt qua nhau: các mảng rất lớn và nặng, nên giữa chúng có rất nhiều ma sát." },
            { en: "Over the years the friction makes them stick, but forces keep pushing them, so ==pressure builds up==.",
              vi: "Qua nhiều năm, ma sát làm chúng dính lại, nhưng lực vẫn luôn đẩy, nên ==áp suất tăng dần==." },
            { en: "In the end the pressure causes a sudden, violent movement: an **earthquake**.",
              vi: "Cuối cùng, áp suất gây ra một chuyển động đột ngột, dữ dội: **động đất (earthquake)**." }
          ], ideas: [5] },
          { fig: { svg: figSlide, photo: {"src": "img/s7/p6-fault.webp", "w": 829, "h": 768, "by": "John Wiley", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Aerial-SanAndreas-CarrizoPlain.jpg", "labels": [{"en": "fault (plate boundary)", "vi": "đứt gãy (ranh giới mảng)", "at": [79, 51], "to": [80, 30]}, {"en": "Pacific plate", "vi": "mảng Thái Bình Dương", "at": [30, 58], "to": [24, 44]}, {"en": "North American plate", "vi": "mảng Bắc Mỹ", "at": [90, 42], "to": [78, 10]}]}, caption: { en: "Plates sliding past, seen from above (the dark strip is a road)", vi: "Mảng trượt qua nhau, nhìn từ trên xuống (dải sẫm là một con đường)" }, wide: true } },

          { h: { en: "Fold mountains", vi: "Núi uốn nếp" } },
          { key: { en: "When plates push together, rock layers can crumple and fold upwards into **fold mountains**.",
                   vi: "Khi các mảng xô vào nhau, các lớp đá có thể nhăn lại và uốn nếp lên cao thành **núi uốn nếp (fold mountains)**." }, ideas: [6] },
          { fig: { svg: figFold, photo: {"src": "img/s7/p6-folds.webp", "w": 1000, "h": 416, "by": "Jean-Marie Hullot", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Folded_Himalayan_Rock_Layers_at_Kali_Gandaki_in_Nepal_2014.jpg", "labels": [{"en": "folded rock layers", "vi": "các lớp đá bị uốn nếp", "at": [45, 45], "to": [30, 12]}, {"en": "rock layers", "vi": "các lớp đá", "at": [88, 52], "to": [86, 24]}]}, caption: { en: "Rock layers pushed into folds", vi: "Các lớp đá bị đẩy uốn nếp" } } },
          { pts: [
            { en: "This can happen under the ocean or on land.",
              vi: "Điều này có thể xảy ra dưới đáy đại dương hoặc trên đất liền." },
            { en: "The newest fold mountains are 10–25 million years old: the Himalayas in Asia and the Rocky Mountains in North America.",
              vi: "Những dãy núi uốn nếp trẻ nhất có tuổi 10–25 triệu năm: dãy Himalaya ở châu Á và dãy Rocky ở Bắc Mỹ." },
            { en: "The oldest are more than 200 million years old, such as the Ural Mountains in Russia.",
              vi: "Những dãy già nhất hơn 200 triệu năm tuổi, như dãy Ural ở Nga." },
            { en: "All of them formed when ==tectonic plates pushed against each other==.",
              vi: "Tất cả đều hình thành khi ==các mảng kiến tạo xô ép vào nhau==." }
          ], ideas: [6] },

          { h: { en: "Volcanoes", vi: "Núi lửa" } },
          { key: { en: "Volcanoes usually form at plate boundaries, where ==magma from the mantle rises through cracks== in the crust.",
                   vi: "Núi lửa thường hình thành ở ranh giới mảng, nơi ==magma từ lớp manti trồi lên qua các khe nứt== của vỏ Trái Đất." }, ideas: [7] },
          { pts: [
            { en: "At the surface the magma erupts, making lava flows and ash.",
              vi: "Trên mặt đất, magma phun trào, tạo thành dòng dung nham và tro." },
            { en: "Magma is liquid rock ==underground==; lava is liquid rock ==on the surface==.",
              vi: "Magma là đá lỏng ==dưới lòng đất==; dung nham là đá lỏng ==trên mặt đất==." },
            { en: "Lava and ash cool and harden into new rock, so each eruption makes the volcano bigger.",
              vi: "Dung nham và tro nguội đi, đông cứng thành đá mới, nên mỗi lần phun trào núi lửa lại to thêm." }
          ], ideas: [7] },
          { fig: { svg: figVolcano, photo: {"src": "img/s7/p6-volcano.webp", "w": 1000, "h": 666, "by": "Darkimages08", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Mayon_Volcano_Eruption_4.jpg", "labels": [{"en": "ash cloud", "vi": "đám mây tro", "at": [30, 30], "to": [16, 12]}, {"en": "red-hot lava", "vi": "dung nham nóng đỏ", "at": [54, 40], "to": [78, 28]}, {"en": "crater", "vi": "miệng núi lửa", "at": [58, 59], "to": [82, 52]}]}, caption: { en: "The parts of a volcano", vi: "Các bộ phận của núi lửa" }, wide: true } },
          { pts: [
            { en: "If the magma is very thick and has gas dissolved in it, pressure builds up and the eruption is violent.",
              vi: "Nếu magma rất đặc và có khí hoà tan, áp suất tăng lên và núi lửa phun trào dữ dội." },
            { en: "Gas and rock shoot up through the opening. Violent eruptions can cause avalanches, earthquakes – and tsunamis near the sea.",
              vi: "Khí và đá bắn vọt lên qua miệng núi lửa. Phun trào dữ dội có thể gây lở tuyết, động đất – và sóng thần nếu ở gần biển." },
            { en: "At Anak Krakatau, Indonesia, an eruption blew part of the volcano into the sea and caused a tsunami.",
              vi: "Ở núi lửa Anak Krakatau (Indonesia), một vụ phun trào đã thổi bay một phần núi xuống biển và gây sóng thần." }
          ], ideas: [8] },
          { pts: [
            { en: "**Active** volcanoes may erupt at any time.",
              vi: "Núi lửa **đang hoạt động (active)** có thể phun trào bất cứ lúc nào." },
            { en: "**Inactive** or **dormant** volcanoes have not erupted for a very long time.",
              vi: "Núi lửa **không hoạt động (inactive)** hay **ngủ (dormant)** đã rất lâu không phun trào." },
            { en: "**Extinct** volcanoes ==will not erupt again==.",
              vi: "Núi lửa **đã tắt (extinct)** ==sẽ không phun trào nữa==." }
          ], ideas: [9] },

          { h: { en: "Earthquakes", vi: "Động đất" } },
          { key: { en: "The **magnitude** (size) of an earthquake depends on ==how big the faults are and how far the rocks move==.",
                   vi: "**Độ lớn (magnitude)** của trận động đất phụ thuộc vào ==đứt gãy lớn cỡ nào và đá dịch chuyển bao xa==." }, ideas: [10] },
          { pts: [
            { en: "Some earthquakes are extremely violent and badly damage roads and buildings.",
              vi: "Một số trận động đất cực kì dữ dội, phá hỏng nặng đường sá và nhà cửa." },
            { en: "Others are so slight that only scientific instruments detect them.",
              vi: "Một số khác nhẹ đến mức chỉ thiết bị khoa học mới ghi nhận được." },
            { en: "The faults are the breaks at the plate boundaries. In the biggest earthquakes, rocks can move tens of metres in seconds.",
              vi: "Đứt gãy là những chỗ nứt vỡ ở ranh giới mảng. Trong các trận động đất lớn nhất, đá có thể dịch chuyển hàng chục mét trong vài giây." }
          ], ideas: [10] },
          { q: [
            { en: "Which is true about tectonic plates? A they never move; B they move in different ways; C they always move towards each other; D they always move away from each other.",
              vi: "Câu nào đúng về các mảng kiến tạo? A chúng không bao giờ di chuyển; B chúng di chuyển theo nhiều cách khác nhau; C chúng luôn xô vào nhau; D chúng luôn tách xa nhau." },
            { en: "Explain how tectonic plates can cause fold mountains to form.", vi: "Giải thích các mảng kiến tạo có thể làm núi uốn nếp hình thành như thế nào." },
            { en: "Which word describes the strength of an earthquake? A force; B energy; C magnitude; D destruction.", vi: "Từ nào mô tả cường độ của trận động đất? A lực; B năng lượng; C độ lớn (magnitude); D sự tàn phá." },
            { en: "Explain what causes an earthquake.", vi: "Giải thích nguyên nhân gây ra động đất." }
          ] },

          { h: { en: "Model for moving tectonic plates", vi: "Mô hình các mảng kiến tạo chuyển động" } },
          { key: { en: "Try four simple models to see ==what happens where tectonic plates meet==.",
                   vi: "Thử bốn mô hình đơn giản để thấy ==điều xảy ra nơi các mảng kiến tạo gặp nhau==." }, ideas: [11] },
          { pts: [
            { en: "You need: a large cloth, 2 pieces of paper, modelling clay, and 2 chocolate bars with soft centres (not solid chocolate).",
              vi: "Cần: một tấm vải lớn, 2 tờ giấy, đất nặn, và 2 thanh sô-cô-la có nhân mềm (không phải sô-cô-la đặc)." },
            { en: "Model A: lay the cloth on the table, put your hands flat on it about 30 cm apart and push them together.",
              vi: "Mô hình A: trải vải lên bàn, đặt hai bàn tay phẳng trên vải cách nhau khoảng 30 cm rồi đẩy lại gần nhau." },
            { en: "Model B: push two touching sheets of paper together. Can one slide over the other, like one plate over another? Can they make mountains?",
              vi: "Mô hình B: đẩy hai tờ giấy chạm nhau vào nhau. Một tờ có trượt lên tờ kia như mảng này trượt lên mảng kia không? Chúng có tạo thành núi không?" },
            { en: "Model C: push two flat pieces of modelling clay together. Model D: push the two chocolate bars together. What happens?",
              vi: "Mô hình C: đẩy hai miếng đất nặn dẹt vào nhau. Mô hình D: đẩy hai thanh sô-cô-la vào nhau. Điều gì xảy ra?" }
          ], ideas: [11] },
          { q: [
            { en: "For each model: describe what happened, and explain what it was modelling.", vi: "Với mỗi mô hình: mô tả điều đã xảy ra và giải thích nó mô phỏng điều gì." },
            { en: "Discuss the strengths and limitations of each model. Could you improve it?", vi: "Thảo luận điểm mạnh và hạn chế của từng mô hình. Em có thể cải tiến nó không?" },
            { en: "Which model do you think was best? Why?", vi: "Theo em mô hình nào tốt nhất? Vì sao?" }
          ] }
        ]
      },

      // ======================= 6.5 Solar and lunar eclipses =======================
      "6.5": {
        defs: {
          "opaque": { en: "not letting any light pass through, like metal, rock or wood", vi: "không cho ánh sáng đi qua, như kim loại, đá hay gỗ" },
          "shadow": { en: "a dark area behind an opaque object, where its light is blocked", vi: "vùng tối phía sau một vật không trong suốt, nơi ánh sáng bị chặn lại" },
          "ray": { en: "a straight line along which light travels", vi: "đường thẳng mà ánh sáng truyền theo" },
          "solar eclipse": { en: "when the Moon comes between the Sun and the Earth, and the Moon's shadow falls on the Earth", vi: "khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất, bóng Mặt Trăng in lên Trái Đất" },
          "total": { en: "complete: in a total eclipse, all of the Sun (or the Moon) is covered", vi: "hoàn toàn: trong thực toàn phần, toàn bộ Mặt Trời (hay Mặt Trăng) bị che" },
          "partial": { en: "only in part: in a partial eclipse, only part of the Sun (or the Moon) is covered", vi: "chỉ một phần: trong thực một phần, chỉ một phần Mặt Trời (hay Mặt Trăng) bị che" },
          "lunar eclipse": { en: "when the Earth comes between the Sun and the Moon, and the Earth's shadow falls on the Moon", vi: "khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng, bóng Trái Đất in lên Mặt Trăng" }
        },
        blocks: [
          { h: { en: "Shadows", vi: "Bóng tối" } },
          { key: { en: "An **opaque** object does not let light through, so when it is in front of a light source ==it makes a **shadow**==.",
                   vi: "Vật **không trong suốt (opaque)** không cho ánh sáng đi qua, nên khi nó ở trước nguồn sáng ==nó tạo ra **bóng tối (shadow)**==." }, ideas: [0, 1] },
          { pts: [
            { en: "An aeroplane is made of metal, which is opaque.",
              vi: "Máy bay làm bằng kim loại – một vật liệu không trong suốt." },
            { en: "Its shadow on the ground looks dark because the Sun's light is blocked from reaching it.",
              vi: "Bóng của nó trên mặt đất trông tối vì ánh sáng Mặt Trời bị chặn, không tới được chỗ đó." },
            { en: "The grass around the shadow looks brighter, because sunlight is reaching it.",
              vi: "Cỏ xung quanh bóng trông sáng hơn, vì ánh sáng Mặt Trời chiếu tới đó." }
          ], ideas: [0, 1] },
          { fig: { svg: figPlane, caption: { en: "How the aeroplane's shadow forms", vi: "Bóng của máy bay hình thành như thế nào" }, wide: true } },
          { pts: [
            { en: "Light travels in straight lines; each line is a **ray**.",
              vi: "Ánh sáng truyền theo đường thẳng; mỗi đường như vậy là một **tia sáng (ray)**." },
            { en: "Rays from the Sun cannot pass through the aeroplane, so the rays that reach it ==cannot reach the ground==.",
              vi: "Tia sáng Mặt Trời không xuyên qua máy bay, nên các tia chiếu tới máy bay ==không tới được mặt đất==." },
            { en: "Standing on the grass, it would seem to go dark as the shadow passed you, then bright again once it had gone.",
              vi: "Nếu em đứng trên bãi cỏ, trời sẽ như tối lại khi bóng đi qua, rồi sáng lại khi bóng đã đi khỏi." }
          ], ideas: [2] },

          { h: { en: "Solar eclipse", vi: "Nhật thực" } },
          { key: { en: "A **solar eclipse** happens when ==the Moon comes between the Sun and the Earth==.",
                   vi: "**Nhật thực (solar eclipse)** xảy ra khi ==Mặt Trăng nằm giữa Mặt Trời và Trái Đất==." }, ideas: [3] },
          { pts: [
            { en: "The Moon is made of rock, so it is opaque: it blocks the rays of light from the Sun.",
              vi: "Mặt Trăng làm bằng đá nên không trong suốt: nó chặn các tia sáng từ Mặt Trời." },
            { en: "The shadow of the Moon falls on the Earth.",
              vi: "Bóng của Mặt Trăng in lên Trái Đất." }
          ], ideas: [3] },
          { fig: { svg: figSolar, photo: {"src": "img/s7/p6-solar.webp", "w": 800, "h": 788, "by": "Luc Viatour", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Solar_eclipse_1999_4.jpg", "labels": [{"en": "Moon covers the Sun", "vi": "Mặt Trăng che Mặt Trời", "at": [50, 42], "to": [50, 60]}, {"en": "Sun's glow (corona)", "vi": "vành nhật hoa", "at": [22, 28], "to": [22, 10]}]}, caption: { en: "A solar eclipse: the Moon comes between the Sun and the Earth (not to scale)", vi: "Nhật thực: Mặt Trăng nằm giữa Mặt Trời và Trái Đất (không theo tỉ lệ)" }, wide: true } },
          { pts: [
            { en: "In the middle of the shadow all the Sun's rays are blocked: people there see a **total** solar eclipse – the whole Sun is covered.",
              vi: "Ở giữa vùng bóng, mọi tia sáng Mặt Trời bị chặn: người ở đó thấy nhật thực **toàn phần (total)** – cả Mặt Trời bị che." },
            { en: "Away from the middle some rays get through: people see a **partial** solar eclipse – only part of the Sun is covered.",
              vi: "Xa phần giữa, một số tia vẫn tới được: người ta thấy nhật thực **một phần (partial)** – chỉ một phần Mặt Trời bị che." },
            { en: "Photos taken as the Moon passes show the Sun covered more and more, to a thin crescent, then fully, then uncovered again.",
              vi: "Ảnh chụp khi Mặt Trăng đi qua cho thấy Mặt Trời bị che dần, còn lưỡi liềm mỏng, rồi bị che hết, rồi lộ ra trở lại." },
            { en: "From space, the dark patch on the Earth is the Moon's shadow: total in its centre, partial further away.",
              vi: "Nhìn từ vũ trụ, mảng tối trên Trái Đất là bóng Mặt Trăng: ở tâm là toàn phần, xa hơn là một phần." }
          ], ideas: [4] },
          { fig: { svg: figPhases, photo: {"src": "img/s7/p6-eclipseseq.webp", "w": 588, "h": 408, "by": "Kalan", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:2008-08-01_Solar_eclipse_progression.jpg", "labels": [{"en": "partial", "vi": "một phần", "at": [33, 40], "to": [20, 60]}, {"en": "total", "vi": "toàn phần", "at": [48, 50], "to": [48, 24]}, {"en": "partial", "vi": "một phần", "at": [64, 60], "to": [80, 40]}]}, caption: { en: "The Moon passing between the Sun and the Earth", vi: "Mặt Trăng đi qua giữa Mặt Trời và Trái Đất" }, wide: true } },
          { pts: [
            { en: "==Never look straight at the Sun==, even during an eclipse: its light is so bright it can damage your eyes for ever.",
              vi: "==Không bao giờ nhìn thẳng vào Mặt Trời==, kể cả khi có nhật thực: ánh sáng của nó rất mạnh, có thể làm hỏng mắt vĩnh viễn." }
          ], ideas: [5] },

          { h: { en: "Lunar eclipse", vi: "Nguyệt thực" } },
          { key: { en: "A **lunar eclipse** happens when ==the Earth comes between the Sun and the Moon==.",
                   vi: "**Nguyệt thực (lunar eclipse)** xảy ra khi ==Trái Đất nằm giữa Mặt Trời và Mặt Trăng==." }, ideas: [6] },
          { pts: [
            { en: "The Earth is opaque too: it blocks the Sun's light, and its shadow falls on the Moon.",
              vi: "Trái Đất cũng không trong suốt: nó chặn ánh sáng Mặt Trời, và bóng của nó in lên Mặt Trăng." },
            { en: "With the Moon in the middle of the shadow there is a total lunar eclipse; at the edge, a partial lunar eclipse.",
              vi: "Khi Mặt Trăng ở giữa vùng bóng thì có nguyệt thực toàn phần; ở rìa vùng bóng thì có nguyệt thực một phần." },
            { en: "A series of photos shows the Earth's shadow passing across the Moon.",
              vi: "Một loạt ảnh cho thấy bóng Trái Đất lướt qua Mặt Trăng." }
          ], ideas: [6] },
          { fig: { svg: figLunar, photo: {"src": "img/s7/p6-lunar.webp", "w": 768, "h": 764, "by": "Jakub Fryš", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Total_Lunar_Eclipse_2019_-_Banff.jpg", "labels": [{"en": "Moon in Earth's shadow", "vi": "Mặt Trăng ở bóng Trái Đất", "at": [62, 40], "to": [40, 10]}, {"en": "looks dark red", "vi": "trông đỏ sẫm", "at": [75, 70], "to": [70, 90]}]}, caption: { en: "A lunar eclipse: the Earth comes between the Sun and the Moon (not to scale)", vi: "Nguyệt thực: Trái Đất nằm giữa Mặt Trời và Mặt Trăng (không theo tỉ lệ)" }, wide: true } },
          { pts: [
            { en: "The Moon takes 28 days to orbit the Earth – so why is there not an eclipse every month?",
              vi: "Mặt Trăng mất 28 ngày để quay quanh Trái Đất – vậy sao không tháng nào cũng có nhật thực, nguyệt thực?" },
            { en: "Because the Moon's orbit is tilted slightly: it is not in exactly the same plane as the Earth's orbit around the Sun.",
              vi: "Vì quỹ đạo Mặt Trăng hơi nghiêng: nó không nằm đúng cùng mặt phẳng với quỹ đạo của Trái Đất quanh Mặt Trời." },
            { en: "Eclipses only happen when ==the Sun, the Earth and the Moon are in one straight line==.",
              vi: "Thực chỉ xảy ra khi ==Mặt Trời, Trái Đất và Mặt Trăng thẳng hàng==." }
          ], ideas: [7] },
          { q: [
            { en: "Which describes how a solar eclipse happens? A the Sun comes between the Moon and the Earth; B the Earth comes between the Moon and the Sun; C the Moon comes between the Earth and the Sun.",
              vi: "Câu nào mô tả cách nhật thực xảy ra? A Mặt Trời nằm giữa Mặt Trăng và Trái Đất; B Trái Đất nằm giữa Mặt Trăng và Mặt Trời; C Mặt Trăng nằm giữa Trái Đất và Mặt Trời." },
            { en: "Which of the same three describes how a lunar eclipse happens?",
              vi: "Trong ba câu trên, câu nào mô tả cách nguyệt thực xảy ra?" },
            { en: "Explain why a solar eclipse can only ever be seen in the daytime.", vi: "Giải thích vì sao nhật thực chỉ có thể nhìn thấy vào ban ngày." },
            { en: "True or false: ‘A total lunar eclipse can only ever be seen in the daytime.’ Explain your answer.", vi: "Đúng hay sai: “Nguyệt thực toàn phần chỉ có thể thấy vào ban ngày.” Giải thích câu trả lời." }
          ] },

          { h: { en: "Classroom eclipses", vi: "Nhật thực, nguyệt thực trong lớp học" } },
          { key: { en: "Model eclipses: ==a lamp is the Sun, a soccer ball the Earth and a tennis ball the Moon==.",
                   vi: "Mô phỏng thực: ==đèn là Mặt Trời, bóng đá là Trái Đất và bóng tennis là Mặt Trăng==." }, ideas: [8, 9] },
          { pts: [
            { en: "Groups of four or five. Each needs a lamp and power supply (12 V lamps work well), a white soccer ball, a tennis ball, a paper cup, thread and tape.",
              vi: "Nhóm 4–5 bạn. Mỗi nhóm cần một đèn và nguồn điện (đèn 12 V dùng tốt), một bóng đá trắng, một bóng tennis, một cốc giấy, chỉ và băng dính." },
            { en: "Safety: do not touch the lamp – ==it will be hot==.",
              vi: "An toàn: không chạm vào đèn – ==đèn sẽ rất nóng==." },
            { en: "Work in a shaded part of the room: switch the lights off and close any blinds or curtains.",
              vi: "Làm ở chỗ tối trong phòng: tắt đèn lớp và kéo rèm hoặc mành nếu có." }
          ], ideas: [8] },
          { pts: [
            { en: "1. Tape the thread to the tennis ball. 2. Stand the soccer ball on the cup, to lift it and stop it rolling.",
              vi: "1. Dán sợi chỉ vào bóng tennis. 2. Đặt bóng đá lên cốc để nâng bóng lên và giữ cho nó không lăn." },
            { en: "3–4. Put the lamp about 50 cm from the soccer ball and switch it on: one side of the ball is lit, the other is in shade.",
              vi: "3–4. Đặt đèn cách bóng đá khoảng 50 cm rồi bật đèn: một nửa quả bóng được chiếu sáng, nửa kia trong bóng tối." },
            { en: "Hang the tennis ball between the lamp and the soccer ball: its shadow falls on the soccer ball.",
              vi: "Treo bóng tennis vào giữa đèn và bóng đá: bóng của nó in lên quả bóng đá." },
            { en: "Then move the tennis ball to the far side of the soccer ball, into its shade.",
              vi: "Sau đó đưa bóng tennis sang phía bên kia quả bóng đá, vào vùng tối của nó." }
          ], ideas: [9] },
          { fig: { svg: figModel, caption: { en: "Classroom eclipses: two positions of the tennis ball", vi: "Thực trong lớp học: hai vị trí của bóng tennis" }, wide: true } },
          { q: [
            { en: "In your model, which side of the Earth is in day and which is in night?", vi: "Trong mô hình, phía nào của Trái Đất là ban ngày, phía nào là ban đêm?" },
            { en: "With the tennis ball between the lamp and the soccer ball, what type of eclipse is the model showing? Point out where it is total and where it is partial.", vi: "Khi bóng tennis ở giữa đèn và bóng đá, mô hình đang thể hiện loại thực nào? Chỉ ra chỗ nào là toàn phần, chỗ nào là một phần." },
            { en: "With the tennis ball in the soccer ball's shade, what type of eclipse is it showing now?", vi: "Khi bóng tennis ở trong vùng tối của bóng đá, mô hình đang thể hiện loại thực nào?" },
            { en: "Rate yourself 1–5: do you understand why a lamp was the Sun, why the Earth model was bigger than the Moon model, and how the model showed each eclipse?", vi: "Tự chấm 1–5: em có hiểu vì sao dùng đèn làm Mặt Trời, vì sao mô hình Trái Đất lớn hơn mô hình Mặt Trăng, và mô hình thể hiện từng loại thực như thế nào không?" }
          ] },

          { h: { en: "Making predictions about eclipses", vi: "Dự đoán nhật thực, nguyệt thực" } },
          { key: { en: "Patterns in observations let people ==predict eclipses== – and even date events in the past.",
                   vi: "Quy luật trong các quan sát giúp con người ==dự đoán thực== – và cả xác định ngày tháng của sự kiện trong quá khứ." }, ideas: [10, 11] },
          { pts: [
            { en: "About 3000 years ago, astronomers in the Middle East made the earliest known predictions of eclipses.",
              vi: "Khoảng 3000 năm trước, các nhà thiên văn ở Trung Đông đã đưa ra những dự đoán thực sớm nhất được biết đến." },
            { en: "They knew the pattern of solar eclipses repeats every ==223 lunar months==; one lunar month is 29.5 days.",
              vi: "Họ biết quy luật nhật thực lặp lại sau mỗi ==223 tháng âm lịch==; một tháng âm lịch dài 29,5 ngày." }
          ], ideas: [10] },
          { pts: [
            { en: "Today scientists have predicted eclipses far into the future – they think accurately until 17 April 3009.",
              vi: "Ngày nay các nhà khoa học đã dự đoán thực tới rất xa trong tương lai – họ cho rằng chính xác tới ngày 17 tháng 4 năm 3009." },
            { en: "They can also work backwards: an eclipse recorded during a battle in Greece shows it was fought on 28 May 585 BCE.",
              vi: "Họ còn tính ngược về quá khứ: một lần thực được ghi lại trong một trận đánh ở Hy Lạp cho biết trận đó diễn ra ngày 28/5/585 TCN." }
          ], ideas: [11] },
          { q: [
            { en: "List the facts that must be given when you predict an eclipse.", vi: "Liệt kê những thông tin cần nêu khi dự đoán một lần thực." },
            { en: "Calculate the number of days in 223 lunar months.", vi: "Tính số ngày trong 223 tháng âm lịch." },
            { en: "Suggest what must happen to the Sun, the Moon and the Earth every 223 lunar months.", vi: "Thử nêu điều gì phải xảy ra với Mặt Trời, Mặt Trăng và Trái Đất sau mỗi 223 tháng âm lịch." },
            { en: "Explain how a pattern of observations can be used to make predictions.", vi: "Giải thích cách dùng quy luật từ các quan sát để đưa ra dự đoán." },
            { en: "Describe how the accuracy of an eclipse prediction can be tested. Why does it get less accurate the further into the future it goes?", vi: "Mô tả cách kiểm tra độ chính xác của một dự đoán thực. Vì sao dự đoán càng xa trong tương lai càng kém chính xác?" },
            { en: "Explain how scientists used the eclipse to find the exact date of the battle. What type of eclipse is in the book's photo – a dark disc ringed by glowing light?", vi: "Giải thích cách các nhà khoa học dùng lần thực đó để tìm ra ngày chính xác của trận đánh. Ảnh trong sách – một đĩa tối viền ánh sáng rực – là loại thực nào?" }
          ] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["6.1"].extend = [
    { src: 0, icon: "🚀", tag: { en: "Speed", vi: "Tốc độ" },
      q: { en: "Is sound faster in air, water or steel?", vi: "Âm truyền nhanh nhất trong không khí, nước hay thép?" },
      a: { en: "Steel! Sound goes about 343 m/s in air, about 1500 m/s in water and ==about 5000 m/s in steel==.",
           vi: "Thép! Âm đi khoảng 343 m/s trong không khí, khoảng 1500 m/s trong nước và ==khoảng 5000 m/s trong thép==." } },
    { src: 1, icon: "⚡", tag: { en: "Weather", vi: "Thời tiết" },
      q: { en: "How can thunder tell you how far away a storm is?", vi: "Tiếng sấm cho biết cơn bão cách bao xa bằng cách nào?" },
      a: { en: "You see the lightning first, because light is much faster than sound. Count the seconds until the thunder and multiply by 343 m: ==about 3 seconds ≈ 1 km==.",
           vi: "Em thấy chớp trước vì ánh sáng nhanh hơn âm rất nhiều. Đếm số giây tới khi nghe sấm rồi nhân với 343 m: ==khoảng 3 giây ≈ 1 km==." } },
    { src: 2, icon: "🦇", tag: { en: "Animals", vi: "Động vật" },
      q: { en: "Can some animals hear sounds that we cannot?", vi: "Có loài vật nghe được âm mà ta không nghe được không?" },
      a: { en: "Yes. We hear from about 20 Hz to 20 000 Hz. Higher sounds are ultrasound – ==bats and dogs hear them==. Lower sounds are infrasound – elephants use them to communicate.",
           vi: "Có. Người nghe được từ khoảng 20 Hz tới 20 000 Hz. Âm cao hơn là siêu âm – ==dơi và chó nghe được==. Âm thấp hơn là hạ âm – voi dùng nó để giao tiếp." } },
    { src: 3, icon: "📞", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why does a slack string telephone go quiet?", vi: "Vì sao điện thoại dây bị chùng thì gần như không nghe được?" },
      a: { en: "A tight string vibrates and carries the sound well; a slack or gripped string can hardly vibrate. For a fair test, ==play the same phone recording at the same volume== instead of speaking.",
           vi: "Dây căng dao động và truyền âm tốt; dây chùng hoặc bị nắm thì gần như không dao động được. Để thí nghiệm công bằng, ==phát cùng một đoạn ghi âm với cùng âm lượng== thay vì tự nói." } },
    { src: 4, icon: "🎧", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Can loud music harm your hearing for good?", vi: "Nhạc to có thể làm hỏng thính lực vĩnh viễn không?" },
      a: { en: "Yes. Long times in loud noise – very loud karaoke, earphones at full volume, building sites – can ==permanently reduce hearing==. Keep the volume moderate and rest your ears.",
           vi: "Có. Ở lâu trong tiếng ồn lớn – karaoke quá to, tai nghe mở hết cỡ, công trường – có thể ==làm giảm thính lực vĩnh viễn==. Hãy để âm lượng vừa phải và cho tai nghỉ." } },
    { src: 5, icon: "🌀", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "What are the squashed and stretched parts of a slinky wave?", vi: "Những đoạn bị nén và bị giãn trên sóng lò xo là gì?" },
      a: { en: "The hand is the vibrating source. Where the coils (particles) are squashed together is a ==compression==; where they are spread apart is a rarefaction. A sound wave is a series of both.",
           vi: "Bàn tay là nguồn dao động. Chỗ các vòng (hạt) bị dồn lại là ==chỗ nén==; chỗ chúng giãn ra là chỗ giãn. Sóng âm là một chuỗi các chỗ nén và chỗ giãn." } },
    { src: 6, icon: "🧱", tag: { en: "Particles", vi: "Hạt" },
      q: { en: "Why is sound fastest in solids?", vi: "Vì sao âm truyền nhanh nhất trong chất rắn?" },
      a: { en: "In a solid the particles are very close together, so each one passes the vibration on quickly. In a gas they are far apart, so ==sound is slowest in gases==; liquids are in between.",
           vi: "Trong chất rắn các hạt ở rất gần nhau nên truyền dao động cho nhau rất nhanh. Trong chất khí chúng ở xa nhau nên ==âm truyền chậm nhất trong chất khí==; chất lỏng ở giữa." } },
    { src: 7, icon: "📈", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Can you see a sound wave on a screen?", vi: "Có thể nhìn thấy sóng âm trên màn hình không?" },
      a: { en: "An oscilloscope draws it as a wavy line. ==Taller waves (bigger amplitude) = louder==; waves closer together (higher frequency) = higher pitch. Frequency is measured in hertz (Hz): vibrations per second.",
           vi: "Máy hiện sóng vẽ nó thành đường lượn sóng. ==Sóng cao hơn (biên độ lớn hơn) = to hơn==; sóng sít nhau hơn (tần số cao hơn) = cao hơn. Tần số đo bằng hertz (Hz): số dao động mỗi giây." } },
    { src: 8, icon: "👂", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "How does your ear turn vibrations into hearing?", vi: "Tai biến dao động thành tiếng nghe như thế nào?" },
      a: { en: "Sound makes the eardrum – a thin skin across the end of the ear canal – vibrate. Tiny bones pass this to the inner ear and nerves carry the message to the brain. Louder: ==bigger vibrations==; higher pitch: faster ones.",
           vi: "Âm làm màng nhĩ – lớp da mỏng căng ở cuối ống tai – dao động. Các xương nhỏ truyền dao động vào tai trong, dây thần kinh đưa tín hiệu lên não. Âm to hơn: ==dao động mạnh hơn==; âm cao hơn: dao động nhanh hơn." } },
    { src: 8, icon: "🔊", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How loud is too loud?", vi: "To đến mức nào là quá to?" },
      a: { en: "Loudness is measured in decibels (dB). Up to about 80 dB does no harm however long you listen; ==the louder the sound, the shorter the safe time== each day. Very loud sounds can burst the eardrum. Ear wax against the eardrum stops it vibrating well.",
           vi: "Độ to đo bằng decibel (dB). Tới khoảng 80 dB thì nghe bao lâu cũng không hại; ==âm càng to, thời gian nghe an toàn mỗi ngày càng ngắn==. Âm rất to có thể làm thủng màng nhĩ. Ráy tai bám vào màng nhĩ làm nó khó dao động." } },
    { src: 9, icon: "🎸", tag: { en: "Music", vi: "Âm nhạc" },
      q: { en: "How does a string change its loudness and pitch?", vi: "Dây đàn thay đổi độ to và độ cao như thế nào?" },
      a: { en: "Pluck harder → bigger vibrations → louder. A ==tighter, thinner or shorter string vibrates faster== → higher pitch; a thick string vibrates more slowly → lower pitch.",
           vi: "Gảy mạnh hơn → dao động mạnh hơn → to hơn. Dây ==căng hơn, mảnh hơn hoặc ngắn hơn dao động nhanh hơn== → cao hơn; dây to dao động chậm hơn → trầm hơn." } },
    { src: 9, icon: "🩺", tag: { en: "Uses", vi: "Ứng dụng" },
      q: { en: "Why does sound fade with distance – and what is ultrasound used for?", vi: "Vì sao âm nhỏ dần khi đi xa – và siêu âm dùng để làm gì?" },
      a: { en: "Its energy spreads over a bigger and bigger area, and some is absorbed by the air. Ultrasound scans unborn babies, breaks up kidney stones and cleans jewellery: the liquid's particles ==vibrate hard and knock the dirt off==.",
           vi: "Năng lượng của nó trải ra trên vùng ngày càng rộng và một phần bị không khí hấp thụ. Siêu âm dùng để chụp thai nhi, phá sỏi thận và làm sạch trang sức: các hạt chất lỏng ==dao động mạnh, đánh bật chất bẩn==." } }
  ];
  s["6.2"].extend = [
    { src: 0, icon: "📐", tag: { en: "Light link", vi: "Liên hệ ánh sáng" },
      q: { en: "Does sound bounce off a wall by the same rule as light?", vi: "Âm có phản xạ trên tường theo cùng quy luật với ánh sáng không?" },
      a: { en: "Yes – ==the angle of reflection equals the angle of incidence==. You will learn this law of reflection in a later year.",
           vi: "Có – ==góc phản xạ bằng góc tới==. Em sẽ học định luật phản xạ này ở lớp trên." } },
    { src: 1, icon: "⏱️", tag: { en: "Your ears", vi: "Đôi tai" },
      q: { en: "Why don't you hear a separate echo in a small room?", vi: "Vì sao trong phòng nhỏ không nghe được tiếng vang tách riêng?" },
      a: { en: "Your ear only separates an echo that arrives at least about 0.1 s later, so the wall must be ==about 17 m or more away==. Closer than that, the sound just seems to last longer (reverberation).",
           vi: "Tai chỉ tách được tiếng vang tới chậm hơn ít nhất khoảng 0,1 s, nên bức tường phải ==cách khoảng 17 m trở lên==. Gần hơn, âm chỉ như kéo dài ra (sự vang âm)." } },
    { src: 2, icon: "🎣", tag: { en: "Viet Nam", vi: "Việt Nam" },
      q: { en: "How do fishing boats find shoals of fish?", vi: "Tàu cá tìm đàn cá bằng cách nào?" },
      a: { en: "Many Vietnamese fishing boats carry a fish finder (sonar). It sends ultrasound into the water and ==times the echoes== to find shoals of fish and the depth.",
           vi: "Nhiều tàu cá Việt Nam có máy dò cá (sonar). Máy phát siêu âm xuống nước và ==đo thời gian tiếng vang== để tìm đàn cá và độ sâu." } },
    { src: 3, icon: "🎤", tag: { en: "Daily life", vi: "Đời sống" },
      q: { en: "Why do karaoke rooms have foam and thick curtains?", vi: "Vì sao phòng karaoke có mút xốp và rèm dày?" },
      a: { en: "Foam panels, carpets and thick curtains ==absorb sound== instead of reflecting it, so there are fewer echoes.",
           vi: "Tấm mút, thảm và rèm dày ==hấp thụ âm== thay vì phản xạ, nên ít tiếng vang hơn." } },
    { src: 4, icon: "🧮", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How far away were the fish in the extension question?", vi: "Trong câu hỏi mở rộng, đàn cá cách tàu bao xa?" },
      a: { en: "The sound travels 1500 × 0.2 = 300 m there and back, so the fish are ==300 ÷ 2 = 150 m== from the boat.",
           vi: "Âm đi 1500 × 0,2 = 300 m cả đi lẫn về, nên đàn cá cách tàu ==300 ÷ 2 = 150 m==." } },
    { src: 5, icon: "🔦", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "What does the hidden mirror stand for?", vi: "Chiếc gương giấu kín thay cho cái gì?" },
      a: { en: "The prey – the insect or fish. A limitation: light is not sound, and you ==see the beam instead of timing the echo== as a bat does.",
           vi: "Con mồi – côn trùng hay cá. Một hạn chế: ánh sáng không phải âm, và em ==nhìn tia sáng thay vì đo thời gian tiếng vang== như dơi." } },
    { src: 6, icon: "📊", tag: { en: "Skills", vi: "Kĩ năng" },
      q: { en: "How should you draw a graph of echo results?", vi: "Nên vẽ đồ thị kết quả tiếng vang thế nào?" },
      a: { en: "Put distance (m) on the horizontal axis and time (s) on the vertical axis. Choose an even scale so the points ==fill more than half the grid==, and label each axis with the quantity and its unit.",
           vi: "Đặt quãng đường (m) trên trục ngang, thời gian (s) trên trục dọc. Chọn thang chia đều để các điểm ==chiếm hơn nửa lưới==, và ghi tên đại lượng cùng đơn vị trên mỗi trục." } },
    { src: 6, icon: "📏", tag: { en: "Skills", vi: "Kĩ năng" },
      q: { en: "What does a straight line through the origin tell you?", vi: "Đường thẳng đi qua gốc toạ độ cho em biết gì?" },
      a: { en: "Draw one ruled line of best fit, about as many points each side, ignoring the anomalous point – not dot to dot. A straight line through the origin means ==time is proportional to distance==: double one, double the other.",
           vi: "Kẻ một đường thẳng phù hợp nhất bằng thước, số điểm hai bên gần bằng nhau, bỏ qua điểm bất thường – không nối từng điểm. Đường thẳng qua gốc nghĩa là ==thời gian tỉ lệ thuận với quãng đường==: cái này gấp đôi thì cái kia gấp đôi." } },
    { src: 7, icon: "🦇", tag: { en: "Animals", vi: "Động vật" },
      q: { en: "How does a bat know its prey is getting closer?", vi: "Làm sao dơi biết con mồi đang tới gần?" },
      a: { en: "The closer the prey, the ==sooner the echo comes back== and the louder it is. When each echo arrives sooner than the last, the prey is getting nearer.",
           vi: "Con mồi càng gần, ==tiếng vang quay về càng sớm== và càng to. Khi mỗi tiếng vang tới sớm hơn lần trước, con mồi đang lại gần." } }
  ];
  s["6.3"].extend = [
    { src: 0, icon: "🔥", tag: { en: "Inside Earth", vi: "Lòng Trái Đất" },
      q: { en: "Is the mantle really a liquid?", vi: "Lớp manti có thật là chất lỏng không?" },
      a: { en: "No – most of the mantle is ==solid rock that is very hot and soft==, flowing extremely slowly (a few cm a year). Only a small part is really molten.",
           vi: "Không – phần lớn lớp manti là ==đá rắn rất nóng và mềm==, chảy cực kì chậm (vài cm mỗi năm). Chỉ một phần nhỏ thật sự nóng chảy." } },
    { src: 1, icon: "🍎", tag: { en: "Size", vi: "Kích thước" },
      q: { en: "How thin is the Earth's crust?", vi: "Vỏ Trái Đất mỏng đến mức nào?" },
      a: { en: "The Earth's radius is about 6370 km, but the crust is only about 5–70 km thick – ==as thin as an apple's skin== compared with the apple. The centre is about 5000–6000 °C.",
           vi: "Bán kính Trái Đất khoảng 6370 km, nhưng vỏ chỉ dày khoảng 5–70 km – ==mỏng như vỏ quả táo== so với cả quả. Tâm Trái Đất nóng khoảng 5000–6000 °C." } },
    { src: 2, icon: "🌊", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "When did scientists finally accept the plates idea?", vi: "Khi nào các nhà khoa học mới chấp nhận ý tưởng về các mảng?" },
      a: { en: "In the 1960s, when surveys of the ocean floor showed ==new crust constantly forming== in the middle of the oceans.",
           vi: "Vào những năm 1960, khi khảo sát đáy đại dương cho thấy ==vỏ mới liên tục hình thành== ở giữa các đại dương." } },
    { src: 3, icon: "🗺️", tag: { en: "Viet Nam", vi: "Việt Nam" },
      q: { en: "Which tectonic plate is Viet Nam on?", vi: "Việt Nam nằm trên mảng kiến tạo nào?" },
      a: { en: "Viet Nam lies on the ==Eurasian plate==.",
           vi: "Việt Nam nằm trên ==mảng Á – Âu==." } },
    { src: 4, icon: "🥧", tag: { en: "Elements", vi: "Nguyên tố" },
      q: { en: "Exactly how much oxygen is in the crust?", vi: "Vỏ Trái Đất có chính xác bao nhiêu oxygen?" },
      a: { en: "By mass the crust is about 46% oxygen, 28% silicon, 8% aluminium, 5% iron and 4% calcium – so ==oxygen is the commonest non-metal and aluminium the commonest metal==.",
           vi: "Theo khối lượng, vỏ gồm khoảng 46% oxygen, 28% silicon, 8% nhôm, 5% sắt và 4% calcium – nên ==oxygen là phi kim phổ biến nhất, nhôm là kim loại phổ biến nhất==." } },
    { src: 5, icon: "🧪", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "What does each part of the polystyrene model stand for?", vi: "Mỗi phần của mô hình polystyrene thay cho cái gì?" },
      a: { en: "The polystyrene pieces are the tectonic plates, the water is the hot rock beneath them (the book calls it magma), and the heat source is ==the heat from inside the Earth== that makes it move.",
           vi: "Các mẩu polystyrene là các mảng kiến tạo, nước là lớp đá nóng bên dưới (sách gọi là magma), còn nguồn nhiệt là ==nhiệt từ lòng Trái Đất== làm nó chuyển động." } },
    { src: 6, icon: "🟠", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "Can a ball of modelling clay show the Earth's layers?", vi: "Một quả bóng đất nặn có thể thể hiện các lớp của Trái Đất không?" },
      a: { en: "Yes – cut in half, it ==clearly shows the layers and their order==, roughly how thick each one is, and it is easy to handle and look at.",
           vi: "Có – cắt đôi ra, nó ==cho thấy rõ các lớp và thứ tự của chúng==, độ dày gần đúng của mỗi lớp, lại dễ cầm và dễ quan sát." } },
    { src: 7, icon: "⚠️", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "What can the clay model NOT show?", vi: "Mô hình đất nặn KHÔNG thể hiện được điều gì?" },
      a: { en: "It is not the real size or scale, it has the wrong materials and temperatures, ==solid clay cannot flow== like the mantle or the molten outer core, and it shows no tectonic plates or their movement.",
           vi: "Nó không đúng kích thước hay tỉ lệ, sai vật liệu và nhiệt độ, ==đất nặn rắn không chảy được== như lớp manti hay lõi ngoài nóng chảy, và không thể hiện các mảng kiến tạo hay sự chuyển động của chúng." } },
    { src: 8, icon: "🪨", tag: { en: "Rocks", vi: "Đá" },
      q: { en: "How does igneous rock form?", vi: "Đá magma (đá lửa) hình thành thế nào?" },
      a: { en: "Magma or lava cools and becomes solid, making hard rock of crystals. Cooling slowly underground gives ==big crystals==, as in granite; cooling quickly in the air gives small crystals.",
           vi: "Magma hoặc dung nham nguội đi và đông đặc, tạo đá cứng gồm các tinh thể. Nguội chậm dưới lòng đất cho ==tinh thể lớn==, như đá granite; nguội nhanh ngoài không khí cho tinh thể nhỏ." } },
    { src: 8, icon: "🐚", tag: { en: "Rocks", vi: "Đá" },
      q: { en: "What are sedimentary and metamorphic rocks?", vi: "Đá trầm tích và đá biến chất là gì?" },
      a: { en: "Sedimentary: sand, pebbles, mud and shells settle in layers and are pressed together over a very long time – chalk, limestone, sandstone. Metamorphic: a rock ==changed by heat and pressure without melting== – limestone becomes marble.",
           vi: "Trầm tích: cát, sỏi, bùn và vỏ sò lắng thành lớp, bị nén chặt qua thời gian rất dài – đá phấn, đá vôi, sa thạch. Biến chất: đá ==bị nhiệt độ và áp suất biến đổi mà không nóng chảy== – đá vôi thành đá hoa." } },
    { src: 9, icon: "🦴", tag: { en: "Fossils", vi: "Hoá thạch" },
      q: { en: "What is a fossil?", vi: "Hoá thạch là gì?" },
      a: { en: "The remains or trace of a living thing from long ago, kept in rock – usually hard parts like bones, shells or teeth. The body is buried in mud or sand and slowly turns to stone, so fossils are found in ==sedimentary rock==.",
           vi: "Di tích hay dấu vết của sinh vật từ rất lâu, còn giữ trong đá – thường là phần cứng như xương, vỏ hay răng. Xác bị vùi trong bùn, cát rồi dần hoá đá, nên hoá thạch có trong ==đá trầm tích==." } },
    { src: 9, icon: "⭐", tag: { en: "Fossils", vi: "Hoá thạch" },
      q: { en: "Why are there no fossils in igneous rock?", vi: "Vì sao đá magma không có hoá thạch?" },
      a: { en: "Melted rock is so hot that it ==burns and destroys any remains==, and nothing can live in it. Comparing a fossil's shape with living things today (five arms, like a starfish) shows what it is related to.",
           vi: "Đá nóng chảy nóng đến mức ==thiêu huỷ mọi di tích==, và không gì sống được trong đó. So hình dạng hoá thạch với sinh vật ngày nay (năm cánh, như sao biển) cho biết nó họ hàng với loài nào." } },
    { src: 10, icon: "♨️", tag: { en: "Inside Earth", vi: "Lòng Trái Đất" },
      q: { en: "What really makes tectonic plates move?", vi: "Điều gì thật sự làm các mảng kiến tạo di chuyển?" },
      a: { en: "Heat from the core warms mantle rock: it expands, becomes less dense and slowly rises; near the crust it cools, becomes denser and sinks. This slow loop is a ==convection current==, dragging the plates a few cm a year.",
           vi: "Nhiệt từ lõi làm nóng đá manti: đá nở ra, nhẹ hơn và từ từ dâng lên; gần vỏ nó nguội đi, nặng hơn và chìm xuống. Vòng chảy chậm này là ==dòng đối lưu==, kéo các mảng đi vài cm mỗi năm." } }
  ];
  s["6.4"].extend = [
    { src: 0, icon: "📏", tag: { en: "Earthquakes", vi: "Động đất" },
      q: { en: "How much stronger is a magnitude 7 earthquake than a 6?", vi: "Động đất 7 độ mạnh hơn 6 độ bao nhiêu?" },
      a: { en: "On a magnitude scale (for example the Richter scale) ==each step of 1 means about 32 times more energy==.",
           vi: "Trên thang độ lớn (ví dụ thang Richter) ==mỗi bậc tăng 1 nghĩa là năng lượng lớn hơn khoảng 32 lần==." } },
    { src: 1, icon: "🌏", tag: { en: "Viet Nam", vi: "Việt Nam" },
      q: { en: "Does Viet Nam have earthquakes?", vi: "Việt Nam có động đất không?" },
      a: { en: "Strong ones are rare: Viet Nam is inside the Eurasian plate, far from the main boundaries. But the north-west has many faults – ==a magnitude 6.8 earthquake struck Dien Bien in 1935==.",
           vi: "Động đất mạnh rất hiếm: Việt Nam nằm trong mảng Á – Âu, xa các ranh giới chính. Nhưng vùng Tây Bắc có nhiều đứt gãy – ==năm 1935 Điện Biên có trận động đất 6,8 độ==." } },
    { src: 2, icon: "🌋", tag: { en: "Viet Nam", vi: "Việt Nam" },
      q: { en: "Are there volcanoes in Viet Nam?", vi: "Việt Nam có núi lửa không?" },
      a: { en: "Yes, many extinct ones: Bien Ho lake (Pleiku, Gia Lai) sits in an old crater. The underwater volcano Hon Tro near Phu Quy island ==erupted in 1923==.",
           vi: "Có, nhiều núi lửa đã tắt: Biển Hồ (Pleiku, Gia Lai) nằm trong một miệng núi lửa cũ. Núi lửa dưới biển Hòn Tro gần đảo Phú Quý ==phun trào năm 1923==." } },
    { src: 3, icon: "🏔️", tag: { en: "Mountains", vi: "Núi" },
      q: { en: "Are the Himalayas still growing?", vi: "Dãy Himalaya vẫn đang cao lên ư?" },
      a: { en: "Yes – a few millimetres a year, because the Indian plate ==keeps pushing into the Eurasian plate==.",
           vi: "Đúng – vài milimét mỗi năm, vì mảng Ấn Độ ==vẫn liên tục xô vào mảng Á – Âu==." } },
    { src: 4, icon: "🍫", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "What did each model in the activity show?", vi: "Mỗi mô hình trong hoạt động thể hiện điều gì?" },
      a: { en: "Cloth and clay crumple and bulge like fold mountains; one paper sliding over the other is like subduction; the chocolate cracks and its soft centre squeezes out, ==like hard crust on a softer mantle==.",
           vi: "Vải và đất nặn nhăn, phồng lên như núi uốn nếp; tờ giấy trượt lên tờ kia giống sự hút chìm; sô-cô-la nứt ra và nhân mềm trào ra, ==giống lớp vỏ cứng trên lớp manti mềm hơn==." } },
    { src: 5, icon: "🧊", tag: { en: "Weathering", vi: "Phong hoá" },
      q: { en: "How can ice split a rock?", vi: "Băng có thể làm nứt vỡ đá như thế nào?" },
      a: { en: "This is physical weathering – rock broken down slowly by the weather, where it is. Water gets into cracks; below freezing it turns to ice and ==expands, forcing the cracks open==. After many times the rock splits (freeze-thaw).",
           vi: "Đây là phong hoá vật lí – đá bị thời tiết phá vụn dần ngay tại chỗ. Nước len vào khe nứt; dưới điểm đông nó thành băng và ==nở ra, banh rộng khe nứt==. Lặp lại nhiều lần, đá vỡ ra (đóng băng – tan băng)." } },
    { src: 5, icon: "🌧️", tag: { en: "Weathering", vi: "Phong hoá" },
      q: { en: "How can rain dissolve rock?", vi: "Nước mưa có thể hoà tan đá như thế nào?" },
      a: { en: "Chemical weathering: rainwater is slightly acidic (acid rain even more) and ==slowly dissolves limestone and chalk== (calcium carbonate) – water in cracks can hollow out caves. Hard granite changes very slowly; soft chalk wears away faster.",
           vi: "Phong hoá hoá học: nước mưa hơi có tính axit (mưa axit càng mạnh hơn) và ==từ từ hoà tan đá vôi, đá phấn== (calcium carbonate) – nước chảy trong khe có thể khoét thành hang. Đá granite cứng biến đổi rất chậm; đá phấn mềm mòn nhanh hơn." } },
    { src: 6, icon: "🏭", tag: { en: "Environment", vi: "Môi trường" },
      q: { en: "Where does acid rain come from?", vi: "Mưa axit từ đâu mà có?" },
      a: { en: "From burning fossil fuels – coal, oil and natural gas, formed from ancient living things and stores of chemical energy. Acid rain weathers limestone and ==corrodes metals==; paint, grease, wax or plastic stops it reaching a metal.",
           vi: "Từ việc đốt nhiên liệu hoá thạch – than, dầu, khí tự nhiên, hình thành từ sinh vật cổ và là kho năng lượng hoá học. Mưa axit làm phong hoá đá vôi và ==ăn mòn kim loại==; sơn, mỡ, sáp hoặc nhựa ngăn nó tiếp xúc kim loại." } }
  ];
  s["6.5"].extend = [
    { src: 0, icon: "🌕", tag: { en: "Moon", vi: "Mặt Trăng" },
      q: { en: "Does the Moon make its own light?", vi: "Mặt Trăng có tự phát ra ánh sáng không?" },
      a: { en: "No – we see the Moon because it ==reflects sunlight==. Only the Sun, a star, gives out its own light.",
           vi: "Không – ta thấy Mặt Trăng vì nó ==phản chiếu ánh sáng Mặt Trời==. Chỉ Mặt Trời, một ngôi sao, tự phát sáng." } },
    { src: 1, icon: "📅", tag: { en: "Calendar", vi: "Lịch" },
      q: { en: "On which days of the lunar month can eclipses happen?", vi: "Thực có thể xảy ra vào ngày nào của tháng âm lịch?" },
      a: { en: "A solar eclipse only around the ==1st day== (no Moon to be seen), and a lunar eclipse only around the ==15th== (full Moon).",
           vi: "Nhật thực chỉ vào khoảng ==mùng 1== (không thấy trăng), còn nguyệt thực chỉ vào khoảng ==ngày rằm 15== (trăng tròn)." } },
    { src: 2, icon: "🔴", tag: { en: "Moon", vi: "Mặt Trăng" },
      q: { en: "Why does the Moon turn red in a total lunar eclipse?", vi: "Vì sao Mặt Trăng chuyển đỏ khi nguyệt thực toàn phần?" },
      a: { en: "The Earth's atmosphere ==bends a little red light into the shadow==, so the Moon looks coppery red – a 'blood moon'.",
           vi: "Khí quyển Trái Đất ==bẻ cong một ít ánh sáng đỏ vào vùng bóng==, nên Mặt Trăng có màu đỏ đồng – gọi là “trăng máu”." } },
    { src: 3, icon: "🕶️", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "How can you watch a solar eclipse safely?", vi: "Xem nhật thực thế nào cho an toàn?" },
      a: { en: "Use special eclipse glasses, or shine the Sun's image through a pinhole onto white paper. ==Ordinary sunglasses do not protect your eyes enough==.",
           vi: "Dùng kính chuyên dụng xem nhật thực, hoặc chiếu ảnh Mặt Trời qua một lỗ kim lên giấy trắng. ==Kính râm thông thường không đủ bảo vệ mắt==." } },
    { src: 4, icon: "🌑", tag: { en: "Shadows", vi: "Bóng tối" },
      q: { en: "What are the umbra and the penumbra?", vi: "Vùng bóng tối và vùng bóng nửa tối là gì?" },
      a: { en: "The umbra (vùng bóng tối) is the middle of a shadow, which gets no light; the penumbra (vùng bóng nửa tối) is the edge, which gets some. ==A total eclipse is seen in the umbra==, a partial one in the penumbra.",
           vi: "Vùng bóng tối (umbra) là phần giữa của bóng, không nhận được ánh sáng; vùng bóng nửa tối (penumbra) là phần rìa, nhận một ít ánh sáng. ==Thực toàn phần thấy ở vùng bóng tối==, thực một phần thấy ở vùng nửa tối." } },
    { src: 5, icon: "🧮", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How long is 223 lunar months?", vi: "223 tháng âm lịch dài bao lâu?" },
      a: { en: "223 × 29.5 days = ==6578.5 days==, about 18 years – the Saros cycle. A solar eclipse is only seen in daytime, from the side of the Earth facing the Sun; a lunar eclipse is seen from the night side.",
           vi: "223 × 29,5 ngày = ==6578,5 ngày==, khoảng 18 năm – chu kì Saros. Nhật thực chỉ thấy ban ngày, từ phía Trái Đất hướng về Mặt Trời; nguyệt thực thấy từ phía ban đêm." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 6; }));
